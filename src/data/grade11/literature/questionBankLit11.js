// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH NGỮ VĂN 11 LỚP 11
// CHUẨN CHƯƠNG TRÌNH GDPT 2026 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_LIT11 = [
  {
    "id": 1,
    "title": "Chặng 1: Truyện Thơ Nôm & Truyện Ngắn Lãng Mạn",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Chữ người tử tù, Chí Phèo, Hai đứa trẻ và phong cách ngôn ngữ hiện đại",
    "icon": "BookOpen",
    "color": "from-rose-600 to-purple-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Thơ Mới 1932 - 1945 & Văn Học Hiện Thực",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Vội vàng (Xuân Diệu), Tràng giang (Huy Cận), Đây thôn Vĩ Dạ (Hàn Mặc Tử)",
    "icon": "Feather",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Văn Nghị Luận Xã Hội & Học Thuật",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Văn tế nghĩa sĩ Cần Giuộc, Chiếu cầu hiền và phương pháp viết tiểu luận",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Kỹ Năng Đọc Hiểu & Ôn Tập Tổng Hợp 11",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Tổng kết văn học Việt Nam và chuẩn bị bước vào giai đoạn ôn thi Tốt nghiệp",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_LIT11 = [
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

export const WEEKS_METADATA_LIT11 = {
  "1": {
    "title": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "stageId": 1,
    "category": "theory",
    "desc": "Tìm hiểu đoạn trích Trao duyên, diễn biến tâm lí Thúy Kiều và nghệ thuật miêu tả nội tâm trong Truyện Kiều"
  },
  "2": {
    "title": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "stageId": 1,
    "category": "application",
    "desc": "Phân tích hình tượng Từ Hải qua đoạn trích Chí khí anh hùng, bút pháp ước lệ và cảm hứng nhân đạo"
  },
  "3": {
    "title": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "stageId": 1,
    "category": "theory",
    "desc": "Đạo lí làm người, tinh thần nghĩa hiệp và ngôn ngữ mộc mạc Nam Bộ qua đoạn trích Lục Vân Tiên cứu Kiều Nguyệt Nga"
  },
  "4": {
    "title": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "stageId": 1,
    "category": "application",
    "desc": "Khát vọng tình yêu tự do, lòng thủy chung son sắt và nghệ thuật so sánh trùng điệp của dân tộc Thái"
  },
  "5": {
    "title": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "stageId": 1,
    "category": "theory",
    "desc": "Hình tượng Huấn Cao, quản ngục và cảnh cho chữ xưa nay chưa từng có trong truyện ngắn lãng mạn"
  },
  "6": {
    "title": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "stageId": 1,
    "category": "application",
    "desc": "Quá trình tha hóa, sự thức tỉnh nhân tính qua bát cháo hành của Thị Nở và bi kịch bị cự tuyệt quyền làm người"
  },
  "7": {
    "title": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "stageId": 1,
    "category": "application",
    "desc": "Cảm hứng nhân đạo nhẹ nhàng, tâm trạng nhân vật Liên và ý nghĩa biểu tượng của chuyến tàu đêm"
  },
  "8": {
    "title": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "stageId": 1,
    "category": "advanced",
    "desc": "Đoạn trích Hạnh phúc của một tang gia, tiếng cười phê phán xã hội thượng lưu rởm đời thời thực dân"
  },
  "9": {
    "title": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Xung đột bi kịch giữa nghệ thuật và quyền lực, tổng hợp kiến thức truyện thơ Nôm và truyện ngắn giai đoạn đầu"
  },
  "10": {
    "title": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "stageId": 2,
    "category": "theory",
    "desc": "Bước ngoặt cái tôi trữ tình trong Thơ Mới qua Nhớ rừng (Thế Lữ), Ông đồ (Vũ Đình Liên)"
  },
  "11": {
    "title": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "stageId": 2,
    "category": "application",
    "desc": "Cái tôi khát khao giao cảm với đời, quan niệm thời gian tuyến tính và nghệ thuật ngôn từ táo bạo"
  },
  "12": {
    "title": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "stageId": 2,
    "category": "application",
    "desc": "Bức tranh sông nước mênh mông, nỗi cô đơn trước không gian vô tận và lòng yêu nước thầm kín"
  },
  "13": {
    "title": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "stageId": 2,
    "category": "advanced",
    "desc": "Sự chuyển hóa từ cảnh thực sang mộng ảo, bút pháp tượng trưng siêu thực và khát vọng tình người"
  },
  "14": {
    "title": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "stageId": 2,
    "category": "application",
    "desc": "Sự giao hòa giữa âm nhạc, hội họa và thi ca trong Thơ Mới qua tương giao cảm giác và bức tranh quê"
  },
  "15": {
    "title": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "stageId": 2,
    "category": "theory",
    "desc": "Khí phách người ra đi mang chí lớn và niềm vui lí tưởng cách mạng của người thanh niên cộng sản"
  },
  "16": {
    "title": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "stageId": 2,
    "category": "application",
    "desc": "Sự vận động hướng về sự sống, chất thép và chất tình cùng giọng điệu châm biếm sâu cay"
  },
  "17": {
    "title": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "stageId": 2,
    "category": "advanced",
    "desc": "Số phận người nông dân dưới ách sưu thuế và nghệ thuật khắc họa tính cách điển hình"
  },
  "18": {
    "title": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "stageId": 2,
    "category": "exam",
    "desc": "Hệ thống hóa đặc điểm Thơ Mới và văn xuôi hiện thực phê phán giai đoạn 1930 - 1945"
  },
  "19": {
    "title": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "stageId": 3,
    "category": "theory",
    "desc": "Nghệ thuật lập luận chặt chẽ, thấu tình đạt lí của văn chính luận trung đại thời Tây Sơn"
  },
  "20": {
    "title": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "stageId": 3,
    "category": "application",
    "desc": "Tượng đài bất tử về người nông dân nghĩa sĩ chống Pháp và âm hưởng bi tráng của thể văn tế"
  },
  "21": {
    "title": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "stageId": 3,
    "category": "theory",
    "desc": "Bối cảnh lịch sử, vốn sống phong phú và giá trị tư tưởng - nghệ thuật trong sáng tác chữ Hán, chữ Nôm"
  },
  "22": {
    "title": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "stageId": 3,
    "category": "application",
    "desc": "Phương pháp triển khai luận điểm về cốt truyện, tình huống, nhân vật và nghệ thuật tự sự"
  },
  "23": {
    "title": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "stageId": 3,
    "category": "application",
    "desc": "Kĩ năng cảm thụ tứ thơ, mạch cảm xúc, hình ảnh, nhịp điệu và biện pháp tu từ trong bài viết"
  },
  "24": {
    "title": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "stageId": 3,
    "category": "advanced",
    "desc": "Cách xây dựng hệ thống lí lẽ, bằng chứng xác thực và phản đề sắc bén trong bài văn nghị luận"
  },
  "25": {
    "title": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "stageId": 3,
    "category": "advanced",
    "desc": "Phân tích nguyên nhân, hậu quả và đề xuất giải pháp cho các vấn đề đương đại như môi trường, công nghệ"
  },
  "26": {
    "title": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "stageId": 3,
    "category": "theory",
    "desc": "Quy trình đặt câu hỏi nghiên cứu, thu thập tư liệu, trích dẫn khoa học và trình bày kết quả"
  },
  "27": {
    "title": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "stageId": 3,
    "category": "exam",
    "desc": "Tổng hợp kiến thức văn chính luận trung đại và kĩ năng làm bài nghị luận văn học, nghị luận xã hội"
  },
  "28": {
    "title": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "stageId": 4,
    "category": "theory",
    "desc": "Nhận diện thể thơ, vần nhịp, nhân vật trữ tình, cảm hứng chủ đạo và thông điệp của văn bản thơ"
  },
  "29": {
    "title": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "stageId": 4,
    "category": "application",
    "desc": "Phân tích vai trò của người kể chuyện, sự dịch chuyển điểm nhìn và ý nghĩa chi tiết tiêu biểu"
  },
  "30": {
    "title": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "stageId": 4,
    "category": "application",
    "desc": "Xác định luận đề, luận điểm, lí lẽ, bằng chứng và vai trò của phương tiện phi ngôn ngữ"
  },
  "31": {
    "title": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "stageId": 4,
    "category": "application",
    "desc": "Phân tích tác dụng của ẩn dụ, hoán dụ, điệp ngữ, đối, nói mỉa và nghịch ngữ trong ngữ cảnh"
  },
  "32": {
    "title": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "stageId": 4,
    "category": "advanced",
    "desc": "Nhận biết và khắc phục lỗi lặp từ, dùng từ sai nghĩa, lỗi thiếu thành phần nòng cốt và sai quy chiếu"
  },
  "33": {
    "title": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "stageId": 4,
    "category": "theory",
    "desc": "Đặc trưng của các phong cách ngôn ngữ nghệ thuật, chính luận, báo chí, khoa học và cách diễn đạt chuẩn mực"
  },
  "34": {
    "title": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "stageId": 4,
    "category": "exam",
    "desc": "Luyện giải các câu hỏi đọc hiểu đa dạng ngữ liệu kết hợp kĩ năng tạo lập văn bản nghị luận"
  },
  "35": {
    "title": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "stageId": 4,
    "category": "exam",
    "desc": "Hệ thống hóa toàn bộ kiến thức văn học, tiếng Việt và làm văn lớp 11 chuẩn bị cho lớp 12"
  }
};

export const QUESTION_BANK_LIT11 = [
  {
    "id": "L11_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Trao duyên' nằm ở phần nào trong tác phẩm 'Truyện Kiều' của Nguyễn Du?",
    "options": [
      "Phần mở đầu giới thiệu gia thế họ Vương",
      "Phần thứ ba: Đoàn tụ",
      "Phần thứ hai: Gia biến và lưu lạc",
      "Phần thứ nhất: Gặp gỡ và đính ước"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại hoàn cảnh Thúy Kiều phải bán mình chuộc cha trước khi nhờ Thúy Vân thay mình trả nghĩa Kim Trọng.",
    "explanation": "Đoạn trích 'Trao duyên' (từ câu 723 đến câu 756) thuộc phần thứ hai 'Gia biến và lưu lạc', diễn ra vào đêm trước khi Kiều theo Mã Giám Sinh."
  },
  {
    "id": "L11_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hai câu mở đầu đoạn trích 'Trao duyên': 'Cậy em em có chịu lời / Ngồi lên cho chị lạy rồi sẽ thưa', vì sao tác giả dùng từ 'cậy' và 'chịu' thay cho 'nhờ' và 'nhận'?",
    "options": [
      "Thể hiện sự gửi gắm tha thiết, tin cậy tuyệt đối và đặt em vào thế khó lòng từ chối",
      "Để giữ khoảng cách lễ nghi phong kiến lạnh nhạt giữa hai chị em",
      "Thể hiện thái độ bề trên, ra lệnh của người chị đối với em gái",
      "Do yêu cầu bắt buộc về vần trắc trong thể thơ lục bát truyền thống"
    ],
    "correctIndex": 0,
    "hint": "Chú ý sắc thái nghĩa của 'cậy' (tin cậy, gửi gắm) và 'chịu' (nể vì mà nhận lấy điều khó xử).",
    "explanation": "Từ 'cậy' mang thanh trắc và sắc thái gửi gắm thiết tha, tin tưởng; từ 'chịu' gợi sự nể vì, chấp nhận thiệt thòi. Cách dùng từ này đặt Thúy Vân vào tình thế không thể chối từ."
  },
  {
    "id": "L11_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những kỉ vật nào được Thúy Kiều trao lại cho Thúy Vân trong đoạn trích 'Trao duyên'?",
    "options": [
      "Khăn hồng, túi thơm và tập thơ xướng họa",
      "Chiếc trâm cài đầu, bức tranh tố nữ và thanh kiếm",
      "Chiếc vành với bức tờ mây, phím đàn và mảnh hương nguyền",
      "Đôi hoa tai ngọc, cây sáo trúc và lá thư hẹn ước"
    ],
    "correctIndex": 2,
    "hint": "Kiều nhắc đến 'Chiếc vành với bức tờ mây' cùng vật gắn bó với buổi thề nguyền.",
    "explanation": "Kiều trao cho Vân chiếc vành (vòng tay), bức tờ mây (tờ giấy có vẽ mây ghi lời thề), phím đàn và mảnh hương nguyền ngày trước."
  },
  {
    "id": "L11_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi trao kỉ vật cho Thúy Vân, vì sao Thúy Kiều lại nói 'Duyên này thì giữ vật này của chung'?",
    "options": [
      "Vì Kiều trao duyên cho em nhưng tình cảm sâu nặng với Kim Trọng thì không thể dứt bỏ hoàn toàn",
      "Vì Kiều muốn đòi lại kỉ vật sau khi chuộc cha xong và quay về đoàn tụ",
      "Vì Kiều nghi ngờ Thúy Vân sẽ không biết cách gìn giữ những món đồ quý giá",
      "Vì kỉ vật này vốn do cả hai chị em cùng mua trước khi gặp Kim Trọng"
    ],
    "correctIndex": 0,
    "hint": "Phân tích mâu thuẫn giữa lí trí (trao duyên) và tình cảm (luyến tiếc tình yêu).",
    "explanation": "Cụm từ 'của chung' bộc lộ sự giằng xé nội tâm dữ dội: lí trí buộc Kiều trao duyên cho em, nhưng trái tim vẫn khắc khoải giữ lại phần hồn của mối tình đầu."
  },
  {
    "id": "L11_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'Mai sau dù có bao giờ / Đốt lò hương ấy so tơ phím này / Trông ra ngọn cỏ lá cây / Thấy hiu hiu gió thì hay chị về' thể hiện tâm trạng gì của Thúy Kiều?",
    "options": [
      "Niềm tin chắc chắn rằng mình sẽ sớm trở về sum họp cùng gia đình",
      "Sự thanh thản khi đã giải quyết trọn vẹn chữ hiếu và chữ tình",
      "Nỗi đau đớn tột cùng đến mức tự coi mình như người đã chết, hồn vẫn vương vấn tình xưa",
      "Nỗi oán trách Thúy Vân không thấu hiểu cho hoàn cảnh éo le của mình"
    ],
    "correctIndex": 2,
    "hint": "Các hình ảnh 'lò hương', 'hiu hiu gió', 'chị về' gợi không khí âm dương cách biệt.",
    "explanation": "Kiều tự hình dung mình như một linh hồn oan khuất trở về trong làn gió hiu hiu khi Vân và Kim sống hạnh phúc, qua đó cho thấy nỗi đau đớn và bi kịch tan vỡ sâu sắc."
  },
  {
    "id": "L11_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần cuối đoạn trích 'Trao duyên', lời độc thoại nội tâm của Thúy Kiều chuyển từ hướng về Thúy Vân sang hướng về ai?",
    "options": [
      "Hướng về Mã Giám Sinh để cầu xin sự thương xót",
      "Hướng về vầng trăng để giãi bày nỗi cô đơn",
      "Hướng về Kim Trọng với tiếng gọi 'Ôi Kim Lang! Hỡi Kim Lang!' đầy xót xa",
      "Hướng về cha mẹ để tạ lỗi vì không thể phụng dưỡng tuổi già"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hai câu cuối của đoạn trích: 'Thôi thôi thiếp đã phụ chàng từ đây!'.",
    "explanation": "Kiều quên hẳn sự có mặt của Thúy Vân, chìm vào độc thoại nội tâm hướng thẳng tới Kim Trọng ('Ôi Kim Lang! Hỡi Kim Lang! / Thôi thôi thiếp đã phụ chàng từ đây!')."
  },
  {
    "id": "L11_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp nghệ thuật nổi bật nhất giúp Nguyễn Du khắc họa thành công bi kịch nội tâm của Thúy Kiều trong 'Trao duyên' là gì?",
    "options": [
      "Dùng lối kể chuyện ngôi thứ nhất theo trình tự hồi tưởng ngắt quãng",
      "Sử dụng bút pháp phóng đại, khoa trương và giọng điệu trào phúng châm biếm",
      "Tả cảnh thiên nhiên hùng vĩ để làm nền cho hành động anh hùng",
      "Kết hợp ngôn ngữ đối thoại với độc thoại nội tâm, sử dụng thành ngữ dân gian và điển cố tinh tế"
    ],
    "correctIndex": 3,
    "hint": "Xem cách Kiều nói với Vân rồi tự nói với chính mình và với Kim Trọng.",
    "explanation": "Nguyễn Du đã sử dụng tài tình ngôn ngữ nửa trực tiếp, kết hợp đối thoại và độc thoại nội tâm cùng các thành ngữ ('nát ngọc tan vàng', 'nước chảy hoa trôi') để lột tả sự giằng xé."
  },
  {
    "id": "L11_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua hành động trao duyên, vẻ đẹp nhân cách nào của Thúy Kiều được thể hiện rõ nét nhất?",
    "options": [
      "Bản lĩnh chính trị sắc sảo và khả năng ứng biến trước mọi thế lực",
      "Lòng hiếu thảo, đức hi sinh cao cả và sự vị tha, luôn nghĩ đến hạnh phúc của người khác",
      "Sự cam chịu nhẫn nhục, hoàn toàn chấp nhận số phận an bài",
      "Khát vọng làm giàu và mong muốn đổi đời nơi chốn phồn hoa"
    ],
    "correctIndex": 1,
    "hint": "Vì sao Kiều bán mình và vì sao Kiều lo cho Kim Trọng, Thúy Vân?",
    "explanation": "Kiều sẵn sàng hi sinh hạnh phúc cá nhân để cứu cha (hiếu), đồng thời lo lắng để Kim Trọng không bị bội ước và Thúy Vân có chỗ nương tựa (nghĩa, tình)."
  },
  {
    "id": "L11_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ 'Trăm năm tính cuộc vuông tròn / Phải dò cho đến ngọn nguồn lạch sông' trong lời Kiều nói với Vân sử dụng biện pháp tu từ nào?",
    "options": [
      "Nhân hóa và nói quá nhằm ca ngợi cảnh đẹp quê hương",
      "Chơi chữ và nói mỉa nhằm châm biếm thói đời bạc bẽo",
      "Hoán dụ và điệp ngữ vòng nhằm tạo nhịp điệu dồn dập",
      "Ẩn dụ và thành ngữ dân gian nhằm diễn tả sự gắn bó trọn vẹn, thấu đáo"
    ],
    "correctIndex": 3,
    "hint": "'Vuông tròn' là hình ảnh chỉ điều gì trong cuộc sống vợ chồng?",
    "explanation": "'Vuông tròn' ẩn dụ cho cuộc sống hôn nhân êm ấm, viên mãn; 'ngọn nguồn lạch sông' gợi sự tìm hiểu thấu đáo, tường tận mọi lẽ."
  },
  {
    "id": "L11_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Trao duyên & Bi kịch tình yêu",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây khái quát đúng nhất bi kịch của Thúy Kiều trong đoạn trích 'Trao duyên'?",
    "options": [
      "Bi kịch mâu thuẫn thế hệ giữa cha mẹ bảo thủ và con cái cấp tiến",
      "Bi kịch mất niềm tin vào lí tưởng đấu tranh chống ngoại xâm",
      "Bi kịch giữa khát vọng tình yêu tự do, thủy chung với hoàn cảnh gia biến buộc phải hi sinh bản thân",
      "Bi kịch của người nghệ sĩ tài hoa nhưng không được triều đình trọng dụng"
    ],
    "correctIndex": 2,
    "hint": "Đặt đoạn trích trong mối quan hệ giữa chữ Hiếu và chữ Tình.",
    "explanation": "Trong xã hội phong kiến đồng tiền ngự trị, Kiều rơi vào bi kịch éo le: phải bán mình chuộc cha, tự tay trao đi mối tình đầu sâu nặng nhất của đời mình."
  },
  {
    "id": "L11_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Chí khí anh hùng' (từ câu 2213 đến 2230 trong Truyện Kiều) khắc họa cuộc chia tay giữa những nhân vật nào?",
    "options": [
      "Từ Hải và Thúy Kiều",
      "Kim Trọng và Thúy Kiều",
      "Thúc Sinh và Thúy Kiều",
      "Hồ Tôn Hiến và Từ Hải"
    ],
    "correctIndex": 0,
    "hint": "Nhân vật nam trong đoạn trích mang dáng dấp 'anh hùng' tung hoành bốn phương.",
    "explanation": "Đoạn trích 'Chí khí anh hùng' kể về cuộc chia tay sau nửa năm chung sống êm ấm, Từ Hải quyết chí lên đường lập công danh sự nghiệp."
  },
  {
    "id": "L11_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu thơ 'Trượng phu thoắt đã động lòng bốn phương / Trông vời trời bể mênh mang' miêu tả đặc điểm gì của nhân vật Từ Hải?",
    "options": [
      "Nỗi buồn nhớ quê hương da diết khi phải sống nơi đất khách",
      "Thái độ khinh thường quyền lực và muốn lui về ở ẩn",
      "Sự do dự, lưu luyến không nỡ rời xa cuộc sống nhàn hạ",
      "Khát vọng lớn lao, tầm vóc phi thường sánh ngang với trời đất vũ trụ"
    ],
    "correctIndex": 3,
    "hint": "Chú ý từ 'thoắt' (dứt khoát, nhanh chóng) và 'lòng bốn phương' (chí nam nhi).",
    "explanation": "'Động lòng bốn phương' chỉ chí lớn tung hoành ngang dọc của bậc trượng phu; hình ảnh 'trời bể mênh mang' nâng tầm vóc Từ Hải ngang tầm vũ trụ."
  },
  {
    "id": "L11_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi Thúy Kiều ngỏ ý muốn đi theo Từ Hải ('Phận dầu như tơ liễu / Xin theo chân ngựa cùng chàng'), Từ Hải đã phản ứng như thế nào?",
    "options": [
      "Im lặng bỏ đi ngay trong đêm mà không nói một lời từ biệt",
      "Đồng ý ngay lập tức để cả hai cùng nhau xông pha trận mạc",
      "Nổi giận trách mắng Kiều vì làm vướng bận chí lớn của mình",
      "Từ chối khéo léo, khuyên Kiều vượt lên tình cảm nữ nhi thường tình và hẹn ngày thành công sẽ đón rước"
    ],
    "correctIndex": 3,
    "hint": "Từ Hải nhắc đến 'Mười vạn tinh binh' và hẹn thời gian 'Chầy chăng là một năm sau'.",
    "explanation": "Từ Hải khẳng định 'Tâm phúc tương tri' và hẹn chỉ trong một năm khi có 'mười vạn tinh binh' trong tay sẽ rước Kiều về vinh hiển."
  },
  {
    "id": "L11_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'Quyết lời dứt áo ra đi / Gió mây bằng đã đến kì dặm khơi' sử dụng điển cố nào để ca ngợi Từ Hải?",
    "options": [
      "Điển cố chim bằng (Trang Tử) tượng trưng cho bậc anh hùng có chí lớn, bay cao vượt ngàn dặm",
      "Điển cố Bá Nha - Tử Kỳ tượng trưng cho tình bạn tri âm tri kỉ",
      "Điển cố Ngu Công dời núi tượng trưng cho sự kiên trì nhẫn nại",
      "Điển cố Tô Vũ chăn dê tượng trưng cho lòng trung thành với quê hương"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chữ 'bằng' trong 'Gió mây bằng đã đến kì dặm khơi'.",
    "explanation": "Chim bằng trong sách Trang Tử mỗi lần vỗ cánh bay chín vạn dặm; Nguyễn Du dùng hình ảnh này để lí tưởng hóa sức mạnh và khát vọng tự do của Từ Hải."
  },
  {
    "id": "L11_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Chí khí anh hùng', Thúy Kiều được khắc họa với phẩm chất nổi bật nào khi đối diện với Từ Hải?",
    "options": [
      "Là người phụ nữ ghen tuông, nghi ngờ lòng chung thủy của Từ Hải",
      "Là người phụ nữ toan tính, chỉ quan tâm đến danh phận và tiền bạc",
      "Là người phụ nữ yếu đuối, chỉ biết khóc lóc níu kéo giữ chồng ở lại",
      "Là người phụ nữ tri âm, thấu hiểu và trân trọng lí tưởng anh hùng của chồng"
    ],
    "correctIndex": 3,
    "hint": "Từ Hải gọi Kiều là 'tâm phúc tương tri' (người hiểu thấu lòng mình).",
    "explanation": "Dù lưu luyến, Kiều vẫn hiểu và ủng hộ chí lớn của Từ Hải, xứng đáng là người tri kỉ tâm phúc của bậc anh hùng."
  },
  {
    "id": "L11_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Bút pháp chủ đạo được Nguyễn Du sử dụng khi xây dựng nhân vật Từ Hải khác biệt thế nào so với cách khắc họa các nhân vật phản diện như Mã Giám Sinh, Tú Bà?",
    "options": [
      "Chỉ tập trung miêu tả ngoại hình thô kệch và ngôn ngữ chợ búa",
      "Sử dụng bút pháp lí tưởng hóa, ước lệ tượng trưng mang tầm vóc vũ trụ thay cho bút pháp hiện thực tả thực sắc lạnh",
      "Sử dụng hoàn toàn lời kể gián tiếp mà không có đối thoại",
      "Sử dụng bút pháp trào phúng, châm biếm để hạ thấp uy tín nhân vật"
    ],
    "correctIndex": 1,
    "hint": "So sánh cách tả Mã Giám Sinh ('Quá niên trạc ngoại tứ tuần...') với Từ Hải ('Râu hùm hàm én mày ngài...').",
    "explanation": "Với Từ Hải, Nguyễn Du dùng bút pháp lí tưởng hóa và hình ảnh vũ trụ kì vĩ (trời bể, gió mây, chim bằng) để gửi gắm ước mơ về người anh hùng công lí."
  },
  {
    "id": "L11_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Lời hẹn 'Bao giờ mười vạn tinh binh / Tiếng chiêng dậy đất bóng tinh rợp đường' thể hiện điều gì ở Từ Hải?",
    "options": [
      "Sự khoác lác, phô trương thanh thế nhằm trấn an Thúy Kiều",
      "Mong muốn được triều đình phong kiến ban thưởng tước vị cao sang",
      "Niềm tin sắt đá vào tài năng, bản lĩnh và tương lai tất thắng của bản thân",
      "Nỗi lo sợ trước thế lực hùng mạnh của quân triều đình"
    ],
    "correctIndex": 2,
    "hint": "Từ Hải là nhân vật tượng trưng cho khát vọng tự do và công lí.",
    "explanation": "Câu thơ vang lên hào sảng, thể hiện sự tự tin tuyệt đối của Từ Hải vào sự nghiệp lẫy lừng mà chàng sắp tạo dựng."
  },
  {
    "id": "L11_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị nhân đạo sâu sắc của việc Nguyễn Du xây dựng hình tượng Từ Hải trong 'Truyện Kiều' là gì?",
    "options": [
      "Khuyên con người nên từ bỏ tình yêu lứa đôi để theo đuổi chiến tranh",
      "Ca ngợi trật tự đẳng cấp nghiêm ngặt của chế độ phong kiến đương thời",
      "Phủ nhận hoàn toàn vai trò của gia đình trong đời sống xã hội",
      "Gửi gắm khát vọng về tự do, công lí và người anh hùng giải phóng cho những kiếp người bị áp bức"
    ],
    "correctIndex": 3,
    "hint": "Ai là người đã giúp Thúy Kiều báo ân, báo oán sau 15 năm lưu lạc?",
    "explanation": "Từ Hải là hiện thân cho giấc mơ công lí của Nguyễn Du và nhân dân: một người anh hùng dám đứng lên chống lại cường quyền, đem lại công bằng cho người lương thiện."
  },
  {
    "id": "L11_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với nguyên tác 'Kim Vân Kiều truyện' của Thanh Tâm Tài Nhân, đóng góp sáng tạo lớn nhất của Nguyễn Du trong 'Truyện Kiều' là gì?",
    "options": [
      "Lược bỏ hoàn toàn các yếu tố tâm lí để tập trung vào các trận đánh lớn",
      "Thay đổi toàn bộ cốt truyện để Từ Hải đánh thắng triều đình và lên ngôi vua",
      "Viết lại tác phẩm bằng văn xuôi chữ Hán để phổ biến trong giới nho sĩ",
      "Nâng tầm tác phẩm thành kiệt tác trữ tình - nhân đạo sâu sắc với nghệ thuật miêu tả nội tâm và ngôn ngữ dân tộc điêu luyện"
    ],
    "correctIndex": 3,
    "hint": "Nguyễn Du chuyển thể từ tiểu thuyết chương hồi văn xuôi chữ Hán sang truyện thơ Nôm lục bát.",
    "explanation": "Nguyễn Du không chỉ chuyển thể sang lục bát chữ Nôm mà còn thổi hồn nhân đạo sâu sắc, đào sâu tâm lí nhân vật và đưa tiếng Việt đạt tới đỉnh cao nghệ thuật."
  },
  {
    "id": "L11_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều (Nguyễn Du) - Chí khí anh hùng & Giá trị nhân đạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cảm hứng nhân đạo trong 'Truyện Kiều' của Nguyễn Du được thể hiện tập trung qua những phương diện nào?",
    "options": [
      "Miêu tả thuần túy các phong tục tập quán sinh hoạt của làng quê Bắc Bộ",
      "Chỉ ca ngợi vẻ đẹp ngoại hình của giai cấp quý tộc cung đình",
      "Khuyên con người cam chịu số phận và tìm sự giải thoát nơi cửa Phật",
      "Thương cảm sâu sắc trước bi kịch con người, trân trọng vẻ đẹp tài hoa, phẩm giá và tố cáo thế lực tàn bạo"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại 3-4 biểu hiện cơ bản của chủ nghĩa nhân đạo trong văn học trung đại.",
    "explanation": "Chủ nghĩa nhân đạo trong 'Truyện Kiều' hội tụ đủ: lòng thương người, sự ngợi ca tài sắc và khát vọng tự do công lí, cùng tiếng nói tố cáo xã hội đồng tiền tàn nhẫn."
  },
  {
    "id": "L11_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm 'Truyện Lục Vân Tiên' của Nguyễn Đình Chiểu được sáng tác theo thể thơ nào?",
    "options": [
      "Thể thơ thất ngôn bát cú Đường luật",
      "Thể thơ tự do",
      "Thể thơ song thất lục bát",
      "Thể thơ lục bát"
    ],
    "correctIndex": 3,
    "hint": "Đây là thể thơ truyền thống phổ biến nhất của truyện thơ Nôm Việt Nam.",
    "explanation": "'Truyện Lục Vân Tiên' gồm 2082 câu thơ lục bát chữ Nôm, mang đậm sắc thái ngôn ngữ dân gian Nam Bộ."
  },
  {
    "id": "L11_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đoạn trích 'Lục Vân Tiên cứu Kiều Nguyệt Nga', Lục Vân Tiên đã làm gì khi gặp toán cướp Phong Lai?",
    "options": [
      "Bẻ cây làm gậy, xông vào đánh tan bọn cướp để cứu Kiều Nguyệt Nga",
      "Ẩn nấp chờ bọn cướp bỏ đi rồi mới ra an ủi Kiều Nguyệt Nga",
      "Chạy về làng gọi quan quân triều đình đến giải vây",
      "Dùng tiền bạc thương lượng với Phong Lai để chuộc Kiều Nguyệt Nga"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu thơ: 'Vân Tiên ghé lại bên đàng / Bẻ cây làm gậy nhằm làng xông vô'.",
    "explanation": "Dù chỉ có tay không, Lục Vân Tiên vẫn dũng cảm bẻ cây làm gậy xông vào đánh tan toán cướp hung dữ, thể hiện tinh thần trượng nghĩa."
  },
  {
    "id": "L11_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi được cứu, Kiều Nguyệt Nga muốn đền ơn Lục Vân Tiên bằng cách nào và thái độ của Vân Tiên ra sao?",
    "options": [
      "Nguyệt Nga không nói gì, chỉ lặng lẽ rời đi ngay sau khi bọn cướp chạy",
      "Nguyệt Nga mời Vân Tiên về phủ làm gia sư và Vân Tiên đồng ý",
      "Nguyệt Nga tặng cây trâm vàng và Vân Tiên vui vẻ nhận ngay làm tin",
      "Nguyệt Nga xin được hậu tạ vàng bạc, nhưng Vân Tiên từ chối thẳng thắn vì coi việc nghĩa là bổn phận"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu nói nổi tiếng của Vân Tiên: 'Làm ơn há dễ trông người trả ơn'.",
    "explanation": "Vân Tiên từ chối lễ vật hậu tạ với quan niệm cao đẹp: 'Nhớ câu kiến ngãi bất vi / Làm người thế ấy cũng phi anh hùng'."
  },
  {
    "id": "L11_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ 'Nhớ câu kiến ngãi bất vi / Làm người thế ấy cũng phi anh hùng' thể hiện quan niệm đạo đức nào?",
    "options": [
      "Thấy việc nghĩa mà không làm thì không xứng đáng là bậc anh hùng trượng nghĩa",
      "Việc nghĩa chỉ cần thực hiện khi có người thân quen gặp nạn",
      "Người anh hùng phải biết tính toán lợi ích trước khi hành động",
      "Chỉ những người đỗ đạt làm quan mới có tư cách làm việc nghĩa"
    ],
    "correctIndex": 0,
    "hint": "'Kiến ngãi bất vi' có nghĩa đen là thấy việc nghĩa không làm.",
    "explanation": "Đây là tuyên ngôn đạo lí sáng ngời của Lục Vân Tiên cũng như nhân dân Nam Bộ: trọng nghĩa khinh tài, sẵn sàng cứu giúp người gặp nạn vô tư."
  },
  {
    "id": "L11_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách xưng hô và lời nói của Kiều Nguyệt Nga với Lục Vân Tiên ('Làm chi cho bận lòng hiền / Tấm lòng thương kẻ nữ nhi yếu hèn...') cho thấy nét tính cách gì của nàng?",
    "options": [
      "Lỗ mãng, thiếu lễ nghi phong kiến",
      "Thực dụng, chỉ muốn dùng tiền bạc để giải quyết mọi chuyện",
      "Dịu dàng, khiêm nhường, có học thức và trọng ân nghĩa",
      "Kiêu kì, lạnh lùng và khinh thường người xuất thân bình dân"
    ],
    "correctIndex": 2,
    "hint": "Chú ý lời lẽ xưng 'tiện thiếp', gọi 'quân tử' đầy mực thước của Nguyệt Nga.",
    "explanation": "Kiều Nguyệt Nga hiện lên là cô gái khuê các đoan trang, ăn nói nhã nhặn, biết trước biết sau và nặng lòng biết ơn."
  },
  {
    "id": "L11_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Lục Vân Tiên không cho Kiều Nguyệt Nga bước ra khỏi xe để lạy tạ mình?",
    "options": [
      "Vì Vân Tiên đang vội lên kinh ứng thí, sợ trễ giờ thi",
      "Vì Vân Tiên không muốn kết giao với con gái nhà quan",
      "Vì Vân Tiên bị thương nặng sau trận đánh, không muốn nàng nhìn thấy",
      "Vì tuân thủ lễ giáo 'nam nữ thụ thụ bất thân' và muốn giữ gìn danh tiết cho nàng"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu: 'Khoan khoan ngồi đó chớ ra / Nàng là phận gái ta là phận trai'.",
    "explanation": "Vân Tiên giữ đúng lễ nghĩa phong kiến, tôn trọng sự kín đáo và danh dự của người phụ nữ nên bảo nàng cứ ngồi trong xe."
  },
  {
    "id": "L11_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm nổi bật về ngôn ngữ của 'Truyện Lục Vân Tiên' so với 'Truyện Kiều' là gì?",
    "options": [
      "Ngôn ngữ triết lí trừu tượng, khó hiểu đối với người bình dân",
      "Ngôn ngữ châm biếm, giễu nhại pha trộn nhiều từ ngữ phương Tây",
      "Ngôn ngữ mộc mạc, bình dị, gần gũi với lời ăn tiếng nói của nhân dân Nam Bộ, thiên về kể chuyện",
      "Ngôn ngữ hoa mĩ, trau chuốt, dùng dày đặc điển cố bác học Trung Hoa"
    ],
    "correctIndex": 2,
    "hint": "Nguyễn Đình Chiểu viết Lục Vân Tiên để truyền bá đạo lí cho đông đảo người dân.",
    "explanation": "Khác với vẻ đẹp điêu luyện bác học của 'Truyện Kiều', 'Truyện Lục Vân Tiên' có ngôn ngữ giản dị, khỏe khoắn, đậm chất Nam Bộ ('xông vô', 'bên đàng', 'hỏi rằng')."
  },
  {
    "id": "L11_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong 'Truyện Lục Vân Tiên', kết cấu cốt truyện thường vận động theo mô hình truyền thống nào của truyện thơ Nôm bình dân?",
    "options": [
      "Mơ mộng - Tỉnh ngộ - Bi kịch tan vỡ không lối thoát",
      "Hồi tưởng đan xen hiện tại theo dòng ý thức phức tạp",
      "Gặp gỡ - Tai biến (thử thách) - Đoàn tụ (ở hiền gặp lành, cái thiện thắng cái ác)",
      "Khởi đầu bằng chiến tranh và kết thúc bằng sự sụp đổ của triều đại"
    ],
    "correctIndex": 2,
    "hint": "Kết thúc của Lục Vân Tiên và Kiều Nguyệt Nga như thế nào?",
    "explanation": "Truyện thơ Nôm bình dân thường có kết cấu 3 phần Gặp gỡ - Tai biến - Đoàn tụ, phản ánh ước mơ công lí 'ở hiền gặp lành, ác giả ác báo' của nhân dân."
  },
  {
    "id": "L11_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh đối lập giữa Lục Vân Tiên và Phong Lai trong trận đánh đầu đoạn trích nhằm làm nổi bật điều gì?",
    "options": [
      "Sự chênh lệch về vũ khí hiện đại giữa triều đình và quân cướp",
      "Sức mạnh chính nghĩa của người anh hùng bình dị áp đảo thế lực hung bạo, phi nghĩa",
      "Sự tàn khốc của chiến tranh phong kiến tranh giành lãnh thổ",
      "Tài năng mưu lược quân sự được đào tạo bài bản trong trường võ"
    ],
    "correctIndex": 1,
    "hint": "Vân Tiên chỉ có 'gậy cây' còn Phong Lai có 'bốn phía vây', 'gươm đao'.",
    "explanation": "Sự đối lập giữa một người tay không bẻ cây với cả toán cướp hung hãn làm nổi bật khí phách hiên ngang và sức mạnh của chính nghĩa."
  },
  {
    "id": "L11_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ Nôm: Lục Vân Tiên (Nguyễn Đình Chiểu)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị tư tưởng cốt lõi mà Nguyễn Đình Chiểu gửi gắm qua nhân vật Lục Vân Tiên là gì?",
    "options": [
      "Ca ngợi cuộc sống ẩn dật lánh đời nơi núi rừng",
      "Khuyến khích thanh niên từ bỏ khoa cử để đi làm nghề buôn bán",
      "Đề cao đạo lí nhân nghĩa, tinh thần vị nghĩa vong thân và khát vọng cái thiện chiến thắng cái ác",
      "Phê phán gay gắt toàn bộ hệ thống đạo đức Nho giáo truyền thống"
    ],
    "correctIndex": 2,
    "hint": "Nguyễn Đình Chiểu là nhà thơ luôn lấy văn chương để 'chở đạo'.",
    "explanation": "Với quan niệm 'Chở bao nhiêu đạo thuyền không khẳm', Nguyễn Đình Chiểu xây dựng Lục Vân Tiên làm hình mẫu lí tưởng về lòng nhân nghĩa, hiếu trung và dũng cảm."
  },
  {
    "id": "L11_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Tiễn dặn người yêu' (Xống chụ xon xao) là truyện thơ nổi tiếng của dân tộc nào ở Việt Nam?",
    "options": [
      "Dân tộc Tày",
      "Dân tộc Mường",
      "Dân tộc Ê-đê",
      "Dân tộc Thái"
    ],
    "correctIndex": 3,
    "hint": "Tác phẩm lưu truyền rộng rãi ở vùng Tây Bắc với tên tiếng dân tộc là 'Xống chụ xon xao'.",
    "explanation": "'Tiễn dặn người yêu' (Xống chụ xon xao) là kiệt tác truyện thơ dân gian của dân tộc Thái vùng Tây Bắc."
  },
  {
    "id": "L11_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nội dung chính của đoạn trích 'Tiễn dặn người yêu' (tâm trạng chàng trai tiễn cô gái về nhà chồng) là gì?",
    "options": [
      "Nỗi đau xót, sự lưu luyến và lời thề thủy chung son sắt của đôi trai gái bị chia lìa bởi hôn nhân ép buộc",
      "Lời chúc phúc của dân bản dành cho đám cưới linh đình giữa núi rừng",
      "Niềm vui mừng của chàng trai khi thấy người yêu tìm được gia đình giàu có",
      "Cuộc chiến đấu bảo vệ bản mường của chàng trai trước kẻ thù xâm lược"
    ],
    "correctIndex": 0,
    "hint": "Cô gái bị cha mẹ ép gả cho người giàu, chàng trai tiễn nàng trên đường về nhà chồng.",
    "explanation": "Đoạn trích diễn tả nỗi đau đớn tột cùng nhưng cũng đầy tình nghĩa thủy chung của chàng trai khi tiễn người mình yêu về làm dâu nhà khác."
  },
  {
    "id": "L11_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chi tiết 'Đứa con nhỏ' xuất hiện trong đoạn trích 'Tiễn dặn người yêu' có ý nghĩa gì?",
    "options": [
      "Chứng minh cuộc sống của cô gái ở nhà chồng vô cùng sung sướng",
      "Thể hiện tình yêu sâu nặng, bao dung của chàng trai: yêu cả những gì thuộc về người mình yêu",
      "Là nguyên nhân khiến chàng trai quyết định cắt đứt mọi liên hệ với cô gái",
      "Cho thấy chàng trai muốn bắt cóc đứa bé để trả thù nhà chồng cô gái"
    ],
    "correctIndex": 1,
    "hint": "Chàng trai đã 'nựng con' của cô gái với tâm trạng rất đỗi nâng niu.",
    "explanation": "Hành động nâng niu, âu yếm đứa con của người yêu cũ cho thấy tấm lòng vị tha, tình yêu thương chân thành và sâu sắc của chàng trai Thái."
  },
  {
    "id": "L11_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'Chết thành sông, vục nước uống mát lòng / Chết thành đất, mọc dây trầu xanh thắm / Chết thành bèo, ta trôi nổi theo nhau' sử dụng biện pháp nghệ thuật gì?",
    "options": [
      "Tương phản đối lập gay gắt giữa thiên nhiên và con người",
      "Điệp cấu trúc kết hợp với lối ví von, ẩn dụ mang đậm sắc thái dân gian",
      "Nhân hóa kết hợp với câu hỏi tu từ",
      "Nói mỉa kết hợp với chơi chữ trào phúng"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự lặp lại của cụm từ 'Chết thành...' qua nhiều dòng thơ liên tiếp.",
    "explanation": "Điệp cấu trúc 'Chết thành...' cùng các hình ảnh gần gũi của núi rừng (sông, đất, dây trầu, bèo) khẳng định khát vọng gắn bó bất tử vượt qua cả cái chết."
  },
  {
    "id": "L11_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lời dặn 'Không lấy được nhau mùa hạ, ta sẽ lấy nhau mùa đông / Không lấy được nhau thời trẻ, ta sẽ lấy nhau khi goá bụa về già' thể hiện điều gì?",
    "options": [
      "Mong muốn trốn chạy khỏi bản mường đến một vùng đất mới",
      "Khát vọng tình yêu mãnh liệt, ý chí bền bỉ không gì lay chuyển nổi của đôi lứa",
      "Sự tính toán thực tế về mặt kinh tế trước khi kết hôn",
      "Thái độ phó mặc cho thời gian trôi qua một cách thụ động"
    ],
    "correctIndex": 1,
    "hint": "Thời gian 'mùa hạ - mùa đông', 'thời trẻ - về già' cho thấy sự chờ đợi thế nào?",
    "explanation": "Dù hoàn cảnh hiện tại chia lìa, chàng trai vẫn kiên định chờ đợi suốt cả cuộc đời, thể hiện sức sống mãnh liệt của tình yêu tự do."
  },
  {
    "id": "L11_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cử chỉ 'Cởi áo gửi lại', 'Chờ anh vắt áo lên vai', 'Ngoảnh đi ngoảnh lại' của cô gái trên đường về nhà chồng bộc lộ tâm trạng nào?",
    "options": [
      "Sự tức giận vì chàng trai đi theo làm phiền trên đường đi",
      "Sự vội vã muốn nhanh chóng bước chân vào nhà chồng",
      "Sự dùng dằng, quyến luyến không nỡ rời xa và nỗi đau thắt lòng khi phải chia lìa",
      "Sự thản nhiên chấp nhận cuộc hôn nhân sắp đặt của cha mẹ"
    ],
    "correctIndex": 2,
    "hint": "Những bước chân chậm chạp, ánh mắt ngoảnh lại nói lên điều gì?",
    "explanation": "Chuỗi hành động dùng dằng, lưu luyến khắc họa sinh động nỗi giằng xé nội tâm của cô gái: bước chân đi theo lễ giáo nhưng trái tim ở lại với người yêu."
  },
  {
    "id": "L11_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Tiễn dặn người yêu', thiên nhiên Tây Bắc (rừng ớt, rừng cà, suối nước, cây lanh...) có vai trò gì?",
    "options": [
      "Là thế lực thiên nhiên khắc nghiệt đe dọa tính mạng của đôi trai gái",
      "Chỉ là phông nền trang trí thuần túy, tách rời hoàn toàn tâm trạng nhân vật",
      "Là không gian gắn bó mật thiết với đời sống và trở thành phương tiện biểu đạt tình cảm con người",
      "Tượng trưng cho sự giàu có, xa hoa của tầng lớp thống trị miền núi"
    ],
    "correctIndex": 2,
    "hint": "Người Thái thường mượn cây cỏ, suối rừng xung quanh để ví von tình yêu.",
    "explanation": "Thiên nhiên vừa tạo nên bản sắc văn hóa miền núi Tây Bắc, vừa là chất liệu so sánh, ẩn dụ tinh tế để nhân vật bộc lộ nỗi nhớ thương."
  },
  {
    "id": "L11_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị hiện thực và nhân đạo của truyện thơ 'Tiễn dặn người yêu' phản ánh vấn đề xã hội nào?",
    "options": [
      "Ca ngợi chế độ đa thê trong xã hội phong kiến miền núi",
      "Phản ánh cuộc đấu tranh giai cấp gay gắt ở các đô thị công nghiệp",
      "Phê phán lối sống thực dụng của giới trí thức thành thị",
      "Lên án tập tục hôn nhân mua bán, ép gả và khẳng định quyền được yêu thương, sống thủy chung của con người"
    ],
    "correctIndex": 3,
    "hint": "Vì sao đôi trai gái yêu nhau tha thiết mà vẫn phải chia lìa?",
    "explanation": "Tác phẩm tố cáo hủ tục gả bán vì tiền bạc, đồng thời ngợi ca khát vọng tự do yêu đương và lòng thủy chung son sắt của người lao động dân tộc Thái."
  },
  {
    "id": "L11_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về tư tưởng giữa 'Tiễn dặn người yêu' và 'Truyện Kiều' (đoạn Trao duyên) là gì?",
    "options": [
      "Cùng đề cao tình yêu chân thành, thủy chung và xót thương cho số phận con người bị lễ giáo, tiền bạc chia cắt",
      "Cùng miêu tả cuộc sống xa hoa nơi cung đình phong kiến",
      "Cùng kết thúc bằng việc nhân vật nữ tự vẫn để bảo toàn danh tiết",
      "Cùng sử dụng thể thơ lục bát bác học với nhiều điển cố Trung Hoa"
    ],
    "correctIndex": 0,
    "hint": "So sánh bi kịch tình yêu của cô gái Thái và Thúy Kiều.",
    "explanation": "Cả hai tác phẩm đều cất lên tiếng nói nhân đạo sâu sắc, trân trọng khát vọng tình yêu tự do và lên án những thế lực chà đạp lên hạnh phúc con người."
  },
  {
    "id": "L11_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện thơ dân tộc: Tiễn dặn người yêu (Xống chụ xon xao)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng nhất về đặc trưng thể loại truyện thơ dân tộc thiểu số qua 'Tiễn dặn người yêu'?",
    "options": [
      "Tuân thủ nghiêm ngặt luật bằng trắc và đối ngẫu của thơ Đường luật",
      "Kết hợp hài hòa giữa yếu tố tự sự (kể chuyện) và trữ tình (bộc lộ cảm xúc) với lối ví von giàu hình ảnh",
      "Viết bằng chữ Quốc ngữ theo cấu trúc tiểu thuyết phương Tây hiện đại",
      "Chỉ thuần túy là những bài vè kể chuyện lịch sử không có yếu tố cảm xúc"
    ],
    "correctIndex": 1,
    "hint": "Truyện thơ là thể loại vừa có cốt truyện vừa giàu chất thơ.",
    "explanation": "Truyện thơ dân tộc kết hợp nhuần nhuyễn tự sự và trữ tình, giàu nhạc điệu và các hình ảnh so sánh, ẩn dụ lấy từ đời sống lao động, thiên nhiên."
  },
  {
    "id": "L11_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Chữ người tử tù' của Nguyễn Tuân được in trong tập truyện nào xuất bản năm 1940?",
    "options": [
      "Thiếu quê hương",
      "Sông Đà",
      "Chiếc lư đồng mắt cua",
      "Vang bóng một thời"
    ],
    "correctIndex": 3,
    "hint": "Tập truyện viết về những vẻ đẹp văn hóa cổ truyền đang dần lùi vào quá khứ.",
    "explanation": "'Chữ người tử tù' (tên ban đầu là 'Dòng chữ cuối cùng') là tác phẩm xuất sắc nhất trong tập 'Vang bóng một thời' (1940) của Nguyễn Tuân."
  },
  {
    "id": "L11_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tình huống truyện độc đáo trong 'Chữ người tử tù' được xây dựng dựa trên mối quan hệ nào?",
    "options": [
      "Mối tình trắc trở giữa con gái viên quản ngục và người tù chính trị",
      "Cuộc vượt ngục ngoạn mục của Huấn Cao với sự giúp đỡ của quân khởi nghĩa",
      "Cuộc gặp gỡ éo le giữa hai tâm hồn tri âm nghệ thuật (Huấn Cao và viên quản ngục) trên cương vị đối nghịch nhau ở nhà tù",
      "Cuộc tranh luận triết học giữa hai nhà nho về con đường cứu nước"
    ],
    "correctIndex": 2,
    "hint": "Trên bình diện xã hội họ là kẻ thù (tử tù - cai ngục), nhưng trên bình diện nghệ thuật họ là gì?",
    "explanation": "Nguyễn Tuân đặt hai con người có chung tình yêu cái đẹp vào vị thế đối lập: một người là tử tù sắp bị chém, một người là cai ngục đại diện cho trật tự tàn bạo."
  },
  {
    "id": "L11_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba phương diện vẻ đẹp kết tinh ở nhân vật Huấn Cao trong 'Chữ người tử tù' là gì?",
    "options": [
      "Tài hoa nghệ sĩ (viết chữ đẹp), khí phách hiên ngang bất khuất và thiên lương trong sáng",
      "Sức khỏe phi thường, tài kinh doanh giỏi và lòng trung thành với triều đình",
      "Vẻ đẹp ngoại hình tuấn tú, giọng hát hay và tính cách ôn hòa nhẫn nhục",
      "Trí tuệ khoa học uyên bác, sự giàu có và lối sống thực dụng"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cụm từ: Tài - Khí - Thiên lương.",
    "explanation": "Huấn Cao là hình tượng lí tưởng của Nguyễn Tuân, hội tụ đủ Tài hoa (chữ viết vuông tươi), Khí phách (coi nhẹ cái chết) và Thiên lương (chỉ cho chữ người tri kỉ)."
  },
  {
    "id": "L11_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động 'rũ tù' (đập gông xuống nền đá) và thái độ 'thản nhiên nhận rượu thịt' của Huấn Cao trong những ngày cuối đời thể hiện phẩm chất gì?",
    "options": [
      "Khí phách hiên ngang, bất khuất, đứng cao hơn quyền lực bạo tàn và cái chết",
      "Sự tuyệt vọng, mất kiểm soát tâm lí trước ngày ra pháp trường",
      "Mong muốn được viên quản ngục giảm nhẹ hình phạt",
      "Thái độ ngạo mạn, khinh thường tất cả những người xung quanh"
    ],
    "correctIndex": 0,
    "hint": "Trước sự đe dọa của viên quản ngục, Huấn Cao trả lời: 'Ngươi hỏi ta muốn gì? Ta chỉ muốn có một điều. Là nhà ngươi đừng đặt chân vào đây'.",
    "explanation": "Huấn Cao không hề run sợ trước gông cùm hay cái chết, giữ trọn phong thái ung dung, tự do tuyệt đối về tinh thần."
  },
  {
    "id": "L11_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao ban đầu Huấn Cao khinh bạc viên quản ngục, nhưng sau đó lại đồng ý cho chữ?",
    "options": [
      "Vì Huấn Cao nhận ra 'tấm lòng biệt nhỡn liên tài' và bản chất lương thiện bị vùi lấp của viên quản ngục",
      "Vì thầy thơ lại đã năn nỉ Huấn Cao suốt nhiều đêm liền",
      "Vì Huấn Cao sợ bị quản ngục trả thù và hành hạ trước khi chết",
      "Vì viên quản ngục đã hối lộ rất nhiều vàng bạc cho Huấn Cao"
    ],
    "correctIndex": 0,
    "hint": "Huấn Cao nói: 'Ta cảm cái tấm lòng biệt nhỡn liên tài của các ngươi... Thiếu chút nữa, ta đã phụ mất một tấm lòng trong thiên hạ'.",
    "explanation": "Khi biết quản ngục hết lòng yêu quý cái đẹp và trọng người tài bất chấp nguy hiểm, Huấn Cao cảm động trước 'thiên lương' ấy và quyết định cho chữ."
  },
  {
    "id": "L11_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cảnh cho chữ 'xưa nay chưa từng có', chi tiết ánh sáng 'bó đuốc tẩm dầu rọi lên tấm lụa trắng tinh' có ý nghĩa nghệ thuật gì?",
    "options": [
      "Tạo không khí ma quái, rùng rợn cho câu chuyện trinh thám",
      "Làm nổi bật sự chiến thắng của ánh sáng, cái đẹp và thiên lương trước bóng tối, cái ác của nhà tù",
      "Báo hiệu một vụ hỏa hoạn sắp xảy ra trong phòng giam",
      "Miêu tả điều kiện sinh hoạt thiếu thốn điện nước của nhà tù phong kiến"
    ],
    "correctIndex": 1,
    "hint": "Đối lập giữa 'buồng tối chật hẹp, ẩm ướt, tường đầy mạng nhện' và 'ánh sáng rực lửa, tấm lụa trắng tinh'.",
    "explanation": "Ánh sáng và màu trắng của tấm lụa giữa đêm tối nhà ngục tạo nên sự tương phản mạnh mẽ, tôn vinh cái đẹp và cái thiện bất tử."
  },
  {
    "id": "L11_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự đảo ngược trật tự trong cảnh cho chữ (tử tù đĩnh đạc viết chữ, quản ngục và thầy thơ lại khúm núm) mang thông điệp gì?",
    "options": [
      "Sự lỏng lẻo, mất kỉ cương trong hệ thống quản lí nhà tù đương thời",
      "Quyền uy của cái đẹp và nhân cách cao thượng có sức mạnh cảm hóa, chiến thắng mọi quyền lực thế tục",
      "Cho thấy viên quản ngục là người yếu đuối, không đủ bản lĩnh làm quan",
      "Khuyên con người nên từ bỏ pháp luật để sống theo bản năng"
    ],
    "correctIndex": 1,
    "hint": "Ai là người ban phát và ai là người quỳ lạy đón nhận?",
    "explanation": "Trong khoảnh khắc sáng tạo nghệ thuật, người tử tù trở thành chủ nhân uy nghi, còn kẻ đại diện cho pháp luật lại cúi đầu trước cái đẹp và thiên lương."
  },
  {
    "id": "L11_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời khuyên của Huấn Cao dành cho viên quản ngục: 'Ở đây khó giữ thiên lương cho lành vững và rồi cũng đến nhem nhuốc mất cái đời lương thiện đi' có ý nghĩa gì?",
    "options": [
      "Khẳng định cái đẹp đích thực không thể sống chung với cái xấu, cái ác; muốn giữ tâm hồn trong sạch phải thay đổi môi trường sống",
      "Báo trước về một cuộc nổi dậy mới sắp diễn ra tại nhà tù tỉnh Sơn",
      "Khuyên viên quản ngục tiếp tục làm cai ngục để giúp đỡ các tù nhân khác",
      "Chê trách viên quản ngục là kẻ đạo đức giả, không xứng đáng chơi chữ"
    ],
    "correctIndex": 0,
    "hint": "Huấn Cao khuyên quản ngục 'hãy thoát khỏi cái nghề này đi rồi hãy nghĩ đến chuyện chơi chữ'.",
    "explanation": "Nguyễn Tuân nêu lên quan niệm thẩm mĩ tiến bộ: cái Đẹp luôn gắn liền với cái Thiện (Thiên lương), không thể tồn tại bền vững trong môi trường tàn bạo."
  },
  {
    "id": "L11_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hành động 'vái người tù một vái, chắp tay nói một câu mà dòng nước mắt rỉ vào kẽ miệng: Kẻ mê muội này xin bái lĩnh' của viên quản ngục cho thấy điều gì?",
    "options": [
      "Sự hối hận muộn màng vì đã không nhận hối lộ của gia đình Huấn Cao",
      "Thói quen lễ nghi cứng nhắc của một viên quan nho học",
      "Sự giác ngộ hoàn toàn và sức mạnh cảm hóa kì diệu của cái đẹp, cái thiện đối với con người",
      "Nỗi sợ hãi trước lời nguyền rủa của một người sắp chết"
    ],
    "correctIndex": 2,
    "hint": "Từ 'bái lĩnh' và giọt nước mắt của quản ngục thể hiện sự rung động sâu xa nào?",
    "explanation": "Cái cúi đầu và giọt nước mắt của quản ngục là minh chứng cho sự thức tỉnh thiên lương, khẳng định chiến thắng tuyệt đối của nhân cách và nghệ thuật."
  },
  {
    "id": "L11_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ người tử tù (Nguyễn Tuân) - Vẻ đẹp tài hoa, khí phách",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phong cách nghệ thuật độc đáo của Nguyễn Tuân qua truyện ngắn 'Chữ người tử tù' được thể hiện rõ nhất ở điểm nào?",
    "options": [
      "Tìm kiếm vẻ đẹp 'vang bóng một thời', sử dụng ngôn ngữ giàu tính tạo hình, cổ kính và đặt nhân vật vào tình huống phi thường",
      "Viết theo lối văn xuôi hiện đại tối giản, ít dùng tính từ miêu tả",
      "Sử dụng giọng điệu trào phúng cay độc để châm biếm xã hội tư sản",
      "Miêu tả tỉ mỉ đời sống sinh hoạt tầm thường, nhỏ nhặt của người nông dân nghèo"
    ],
    "correctIndex": 0,
    "hint": "Nhớ đặc trưng 'ngông', tài hoa, uyên bác của phong cách Nguyễn Tuân trước Cách mạng.",
    "explanation": "Nguyễn Tuân luôn tiếp cận con người ở phương diện tài hoa nghệ sĩ, ưa chuộng những tình huống đặc biệt và ngôn ngữ giàu chất điện ảnh, hội họa."
  },
  {
    "id": "L11_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trước khi bị đẩy vào tù oan bởi Bá Kiến, bản chất của Chí Phèo là người như thế nào?",
    "options": [
      "Một kẻ lười biếng, nghiện ngập từ nhỏ đến lớn",
      "Một tay anh chị hung hãn chuyên đi cướp bóc của dân làng Vũ Đại",
      "Người nông dân lương thiện, hiền lành như đất, có lòng tự trọng và ước mơ giản dị",
      "Một người trí thức thất nghiệp bất mãn với thời cuộc"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại thời Chí Phèo đi ở cho nhà lí Kiến và ước mơ có một gia đình nho nhỏ.",
    "explanation": "Chí Phèo vốn là đứa trẻ mồ côi lớn lên trong sự đùm bọc của dân làng, hiền lành, chăm chỉ, biết tự trọng khi bị bà ba gọi lên bóp chân."
  },
  {
    "id": "L11_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng chửi của Chí Phèo ở phần mở đầu tác phẩm ('Hắn vừa đi vừa chửi...') có ý nghĩa nghệ thuật và tâm lí gì?",
    "options": [
      "Chỉ là thói quen vô nghĩa của một người mất trí nhớ hoàn toàn",
      "Là tiếng kêu cứu tuyệt vọng của một con người bị xã hội gạt ra bên lề, khát khao được giao tiếp nhưng không ai đáp lại",
      "Thể hiện sự vui sướng, tự hào của Chí Phèo về sức mạnh của mình ở làng Vũ Đại",
      "Là lời tuyên chiến chính thức với chính quyền thực dân Pháp"
    ],
    "correctIndex": 1,
    "hint": "Chí chửi trời, chửi đời, chửi cả làng Vũ Đại, chửi đứa không chửi nhau với mình — nhưng tất cả đều im lặng.",
    "explanation": "Tiếng chửi cho thấy sự cô độc cùng cực: Chí Phèo muốn dùng tiếng chửi để giao tiếp với đồng loại, nhưng cả làng đều loại trừ hắn ra khỏi thế giới con người."
  },
  {
    "id": "L11_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chi tiết nào đã đánh thức phần nhân tính lương thiện còn sót lại trong tâm hồn Chí Phèo sau nhiều năm làm 'con quỷ dữ'?",
    "options": [
      "Số tiền năm đồng mà Bá Kiến ném cho khi hắn đến ăn vạ",
      "Ánh trăng sáng vằng vặc trên dòng sông đêm",
      "Lời khuyên nhủ của ông giáo Thứ về đạo lí làm người",
      "Bát cháo hành nóng hổi và sự chăm sóc mộc mạc, chân thành của Thị Nở"
    ],
    "correctIndex": 3,
    "hint": "Món ăn giản dị mà Chí Phèo lần đầu tiên được một người phụ nữ nấu cho lúc ốm.",
    "explanation": "Bát cháo hành của Thị Nở là biểu tượng của tình người ấm áp, khiến Chí Phèo ngạc nhiên, xúc động đến trào nước mắt và thèm được làm người lương thiện."
  },
  {
    "id": "L11_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi tỉnh rượu sau đêm gặp Thị Nở, Chí Phèo nghe thấy những âm thanh quen thuộc nào của cuộc sống đời thường?",
    "options": [
      "Tiếng trống thúc thuế, tiếng còi tàu và tiếng chó sủa vang xóm",
      "Tiếng chuông chùa ngân vang và tiếng sáo diều vi vu",
      "Tiếng chim hót ngoài kia, tiếng cười nói của người đi chợ và tiếng anh thuyền chài gõ mái chèo",
      "Tiếng gào thét của đám đông và tiếng súng của lính lệ"
    ],
    "correctIndex": 2,
    "hint": "Những âm thanh bình dị của buổi sáng làng quê mà lâu nay Chí sống triền miên trong cơn say nên không nghe thấy.",
    "explanation": "Những âm thanh đời thường ấy báo hiệu sự hồi sinh của tâm hồn Chí Phèo, giúp hắn nhận ra tuổi trẻ đã qua đi và nỗi sợ cô độc tuổi già."
  },
  {
    "id": "L11_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao bà cô Thị Nở kịch liệt ngăn cản không cho Thị Nở lấy Chí Phèo?",
    "options": [
      "Vì định kiến xã hội nặng nề đối với 'thằng không cha' chuyên rạch mặt ăn vạ, coi Chí không còn là người",
      "Vì Chí Phèo không chịu nộp đủ tiền sính lễ theo tục lệ",
      "Vì bà cô muốn gả Thị Nở cho con trai nhà Bá Kiến",
      "Vì Thị Nở còn quá trẻ và chưa biết làm việc nhà"
    ],
    "correctIndex": 0,
    "hint": "Bà cô nói: 'Đàn ông đã chết hết cả rồi hay sao, mà lại đâm đầu đi lấy một thằng không cha... chỉ có một nghề là rạch mặt ăn vạ'.",
    "explanation": "Lời phản đối của bà cô Thị Nở đại diện cho thành kiến khắt khe của xã hội làng Vũ Đại, thẳng tay đóng sập cánh cửa hoàn lương của Chí Phèo."
  },
  {
    "id": "L11_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động Chí Phèo cầm dao đến nhà Bá Kiến giết chết Bá Kiến rồi tự sát mang ý nghĩa gì?",
    "options": [
      "Chiến thắng hoàn toàn của cuộc khởi nghĩa nông dân làng Vũ Đại",
      "Hành động mù quáng do uống quá nhiều rượu nên không làm chủ được bản thân",
      "Bi kịch bị cự tuyệt quyền làm người: khi đã thức tỉnh nhân tính, Chí không thể quay lại làm quỷ dữ nhưng cũng không được sống làm người",
      "Sự trả thù cá nhân tầm thường vì Bá Kiến không cho đủ tiền uống rượu"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu nói tuyệt vọng của Chí Phèo: 'Ai cho tao lương thiện? Làm thế nào cho mất được những vết mảnh chai trên mặt này?'.",
    "explanation": "Cái chết của Chí Phèo là lời tố cáo đanh thép xã hội thực dân phong kiến đã cướp đi cả nhân hình lẫn nhân tính và quyền làm người của người nông dân."
  },
  {
    "id": "L11_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết 'cái lò gạch cũ' xuất hiện ở phần đầu và cuối truyện 'Chí Phèo' tạo nên kết cấu nghệ thuật gì?",
    "options": [
      "Kết cấu đầu cuối tương ứng (vòng tròn), gợi vòng luẩn quẩn bế tắc của thân phận người nông dân dưới ách áp bức",
      "Chỉ là chi tiết tả thực không gian làng quê, không mang ý nghĩa biểu tượng",
      "Kết cấu truyện lồng truyện theo phong cách nghìn lẻ một đêm",
      "Kết cấu mở theo hướng lạc quan, báo hiệu tương lai tươi sáng của thế hệ sau"
    ],
    "correctIndex": 0,
    "hint": "Cuối truyện, Thị Nở nhìn xuống bụng mình và thoáng nghĩ đến cái lò gạch cũ bỏ không.",
    "explanation": "Hình ảnh cái lò gạch cũ lặp lại ở cuối truyện dự báo sự ra đời của một 'Chí Phèo con', tố cáo hiện thực xã hội tàn bạo vẫn tiếp tục sản sinh ra bi kịch."
  },
  {
    "id": "L11_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật trần thuật của Nam Cao trong 'Chí Phèo' có điểm gì đặc sắc?",
    "options": [
      "Chỉ miêu tả hành động bên ngoài, tuyệt đối không đi sâu vào tâm lí nhân vật",
      "Kể chuyện hoàn toàn theo trình tự thời gian từ lúc Chí sinh ra đến lúc chết",
      "Sử dụng toàn bộ ngôn ngữ trang trọng, cổ kính của văn học trung đại",
      "Kết hợp ngôn ngữ người kể chuyện với lời nửa trực tiếp, điểm nhìn linh hoạt, phá vỡ trật tự thời gian tuyến tính"
    ],
    "correctIndex": 3,
    "hint": "Truyện bắt đầu bằng tiếng chửi lúc Chí đã tha hóa, sau đó mới hồi tưởng lại quá khứ.",
    "explanation": "Nam Cao mở đầu bằng hiện tại gây ấn tượng mạnh, đan xen hồi tưởng và đặc biệt thành công với lời nửa trực tiếp để diễn tả dòng tâm trạng phức tạp."
  },
  {
    "id": "L11_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhân vật Bá Kiến trong 'Chí Phèo' là điển hình cho kiểu nhân vật nào?",
    "options": [
      "Viên quan thanh liêm luôn bảo vệ lẽ phải cho dân làng",
      "Kẻ ngu dốt, thô lỗ nhưng lại có tấm lòng nhân hậu",
      "Người trí thức nghèo bất lực trước thời cuộc",
      "Tên địa chủ cường hào xảo quyệt, thâm độc, dùng thủ đoạn 'mềm nắn rắn buông' để bóc lột và tha hóa nông dân"
    ],
    "correctIndex": 3,
    "hint": "Nhớ triết lí thống trị của Bá Kiến: 'Trị không được thì dùng', 'mềm nắn rắn buông'.",
    "explanation": "Bá Kiến tiêu biểu cho giai cấp thống trị nông thôn trước 1945 với giọng cười Tào Tháo, biết lợi dụng những kẻ liều lĩnh như Chí Phèo để áp bức người khác."
  },
  {
    "id": "L11_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chí Phèo (Nam Cao) - Bi kịch tha hóa và khát vọng hoàn lương",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị nhân đạo mới mẻ, sâu sắc của Nam Cao trong 'Chí Phèo' so với các tác phẩm cùng đề tài nông dân là gì?",
    "options": [
      "Ca ngợi vẻ đẹp cổ truyền của các lễ hội đình làng",
      "Chỉ dừng lại ở việc miêu tả cảnh đói khổ vật chất của người nông dân",
      "Kêu gọi người nông dân quyên góp tiền bạc để xây dựng trường học",
      "Phát hiện và khẳng định bản chất lương thiện, khát vọng làm người ngay cả ở những kẻ bị tha hóa thành 'quỷ dữ'"
    ],
    "correctIndex": 3,
    "hint": "Nam Cao không chỉ thương cảm cho cái đói mà còn đau đớn trước bi kịch tinh thần (mất nhân tính).",
    "explanation": "Nam Cao nâng tầm chủ nghĩa nhân đạo khi nhìn thấu khát vọng lương thiện ẩn sâu dưới lớp vỏ quỷ dữ và đòi quyền được làm người cho nông dân."
  },
  {
    "id": "L11_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Hai đứa trẻ' của Thạch Lam được in trong tập truyện nào?",
    "options": [
      "Nắng trong vườn (1938)",
      "Gió đầu mùa (1937)",
      "Hà Nội băm sáu phố phường (1943)",
      "Sợi tóc (1942)"
    ],
    "correctIndex": 0,
    "hint": "Tập truyện xuất bản năm 1938 với nhiều trang viết tinh tế về đời sống phố huyện.",
    "explanation": "'Hai đứa trẻ' là truyện ngắn tiêu biểu nhất của Thạch Lam, được in trong tập 'Nắng trong vườn' (1938)."
  },
  {
    "id": "L11_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bức tranh phố huyện lúc chiều tàn trong 'Hai đứa trẻ' được mở đầu bằng những âm thanh và hình ảnh nào?",
    "options": [
      "Tiếng trống thu không, phương tây đỏ rực, tiếng ếch nhái kêu ran và đàn muỗi bay vo ve",
      "Tiếng nhạc đám cưới rộn ràng cùng dòng người đi lại tấp nập",
      "Tiếng còi tàu hỏa rền vang và ánh đèn điện sáng rực khắp phố phường",
      "Tiếng sấm sét dữ dội của cơn bão mùa hè ập xuống mái nhà"
    ],
    "correctIndex": 0,
    "hint": "Chú ý câu văn mở đầu: 'Tiếng trống thu không trên cái chòi của huyện nhỏ...'.",
    "explanation": "Thạch Lam mở đầu bằng bức tranh chiều quê êm ả nhưng đượm buồn: tiếng trống thu không, mây ánh hồng, tiếng ếch nhái và bóng tối dần buông."
  },
  {
    "id": "L11_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những kiếp người nghèo khổ nào xuất hiện ở phố huyện lúc đêm xuống trong 'Hai đứa trẻ'?",
    "options": [
      "Những thương nhân giàu có từ Hà Nội về buôn bán tơ lụa",
      "Chị em Liên - An, mẹ con chị Tí, bà cụ Thi hơi điên, bác phở Siêu và gia đình bác Xẩm",
      "Các vị quan huyện, lính lệ và đám địa chủ đi thu tô",
      "Những người công nhân mỏ than và thủy thủ tàu viễn dương"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại các gánh hàng nhỏ nhoi bên đường phố huyện lúc tối trời.",
    "explanation": "Đó là những kiếp người nhỏ bé, tàn tạ: mẹ con chị Tí bán nước chè tươi, bác Siêu bán phở gánh, gia đình bác Xẩm hát rong, bà cụ Thi mua rượu."
  },
  {
    "id": "L11_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Hai đứa trẻ', chi tiết những đứa trẻ con nhà nghèo ở ven chợ đi 'nhặt nhạnh thanh nứa, thanh tre hay bất cứ thứ gì có thể dùng được' gợi cảm xúc gì?",
    "options": [
      "Nỗi xót thương sâu sắc trước cuộc sống nghèo đói, quẩn quanh của những mảnh đời thơ ấu",
      "Sự ngạc nhiên trước trò chơi dân gian độc đáo của phố huyện",
      "Niềm vui trước sự chăm chỉ, tiết kiệm của trẻ em vùng quê",
      "Sự phê phán thói quen vứt rác bừa bãi của người họp chợ"
    ],
    "correctIndex": 0,
    "hint": "Liên trông thấy chúng mà 'động lòng thương nhưng chính chị cũng không có tiền mà cho chúng nó'.",
    "explanation": "Chợ đã tàn, trên đất chỉ còn rác rưởi, vậy mà lũ trẻ vẫn cố tìm nhặt những thứ bỏ đi; chi tiết gợi nỗi buồn thấm thía về kiếp sống nghèo khổ."
  },
  {
    "id": "L11_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Ánh sáng trong bức tranh phố huyện ban đêm được Thạch Lam miêu tả chủ yếu qua hình ảnh nào?",
    "options": [
      "Ánh đèn pha ô tô chiếu sáng rực cả một vùng trời",
      "Ánh lửa trại bập bùng của đoàn người đi săn đêm",
      "Ánh trăng rằm vằng vặc soi rõ từng ngọn cây, mái ngói",
      "Những khe sáng, hột sáng, quầng sáng nhỏ nhoi từ ngọn đèn dầu và đom đóm giữa màn đêm dày đặc"
    ],
    "correctIndex": 3,
    "hint": "Chú ý sự đối lập giữa bóng tối mênh mông và 'hột sáng', 'vệt sáng' yếu ớt.",
    "explanation": "Ánh sáng nhỏ bé, leo lét (ngọn đèn chị Tí, bếp lửa bác Siêu, khe sáng cửa hàng) càng tô đậm sự tù đọng, tối tăm của cuộc sống phố huyện."
  },
  {
    "id": "L11_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao hai chị em Liên và An cố thức khuya mỗi đêm để chờ chuyến tàu từ Hà Nội đi qua?",
    "options": [
      "Vì mẹ dặn bắt buộc phải bán hết hàng mới được phép đi ngủ",
      "Không chỉ để bán hàng mà vì muốn nhìn thấy một thế giới khác rực rỡ, sôi động, gợi nhớ kỉ niệm Hà Nội và thắp lên hy vọng",
      "Vì Liên sợ bóng tối và chờ người quen trên tàu gửi tiền về",
      "Vì tiếng tàu chạy giúp hai chị em dễ ngủ hơn trong đêm hè oi bức"
    ],
    "correctIndex": 1,
    "hint": "Chuyến tàu mang theo ánh sáng rực rỡ và âm thanh náo nhiệt từ Hà Nội — nơi gắn với tuổi thơ êm ấm của Liên.",
    "explanation": "Chuyến tàu đêm là biểu tượng của sự sống tươi sáng, hiện đại; chờ tàu là cách Liên và An nuôi dưỡng ước mơ thoát khỏi cuộc sống tù đọng."
  },
  {
    "id": "L11_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tâm trạng của Liên khi đoàn tàu vụt qua và khuất dần vào bóng đêm là gì?",
    "options": [
      "Hoàn toàn thất vọng và quyết định bỏ nhà ra ga theo chuyến tàu hôm sau",
      "Vừa vui sướng chốc lát trước ánh sáng rực rỡ, vừa bâng khuâng nuối tiếc khi phố huyện lại chìm vào tĩnh mịch",
      "Lo sợ tiếng còi tàu làm thức giấc bà cụ Thi và mẹ con chị Tí",
      "Thờ ơ, không có bất kì cảm xúc nào vì đã quá quen thuộc"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu cuối truyện: 'Đêm tối vẫn bao bọc chung quanh, đêm của đất quê, và ngoài kia, đồng ruộng mênh mang và yên lặng'.",
    "explanation": "Chuyến tàu đi qua để lại những đốm than đỏ bay tung rồi tắt hẳn, khiến Liên càng thấm thía thực tại buồn tẻ, tĩnh lặng của phố huyện."
  },
  {
    "id": "L11_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặc điểm nổi bật trong nghệ thuật kể chuyện của Thạch Lam qua 'Hai đứa trẻ' là gì?",
    "options": [
      "Kết hợp yếu tố kì ảo, hoang đường mang màu sắc thần thoại",
      "Sử dụng giọng điệu trào phúng mỉa mai, cường điệu hóa các thói tật của nhân vật",
      "Xây dựng nhiều tình huống hành động nghẹt thở và những nút thắt bất ngờ",
      "Truyện hầu như không có cốt truyện kịch tính, đi sâu khai thác những rung động tâm lí tinh tế như một bài thơ trữ tình"
    ],
    "correctIndex": 3,
    "hint": "Người ta thường gọi truyện ngắn Thạch Lam là 'truyện không có truyện'.",
    "explanation": "Thạch Lam tạo nên một 'bài thơ trữ tình đượm buồn' bằng giọng văn nhẹ nhàng, tinh tế, tập trung vào dòng cảm xúc nội tâm của nhân vật Liên."
  },
  {
    "id": "L11_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua truyện ngắn 'Hai đứa trẻ', Thạch Lam muốn gửi gắm thông điệp nhân văn sâu sắc nào?",
    "options": [
      "Phê phán sự phát triển của giao thông đường sắt làm phá vỡ cảnh quan làng quê",
      "Khuyên người dân nông thôn nên từ bỏ quê hương để lên thành phố kiếm sống",
      "Ca ngợi vẻ đẹp bình yên tuyệt đối của xã hội phong kiến xưa",
      "Trân trọng những khát vọng sống hướng về ánh sáng, tương lai dù nhỏ bé của những kiếp người nơi phố huyện tù đọng"
    ],
    "correctIndex": 3,
    "hint": "Đoạn cuối truyện nhắc đến 'hàng trăm nghìn người' trong bóng tối mong đợi một cái gì tươi sáng.",
    "explanation": "Tác phẩm lay động lòng trắc ẩn trước những kiếp sống mòn mỏi, đồng thời nâng niu khát vọng hướng tới một cuộc sống tươi sáng, có ý nghĩa hơn."
  },
  {
    "id": "L11_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đứa trẻ (Thạch Lam) - Bức tranh phố huyện và ánh sáng hy vọng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vị trí của truyện ngắn 'Hai đứa trẻ' trong văn học Việt Nam giai đoạn 1930 - 1945 là gì?",
    "options": [
      "Là bản anh hùng ca ca ngợi cuộc khởi nghĩa vũ trang chống Pháp",
      "Là sự giao thoa tinh tế giữa bút pháp lãng mạn (chất thơ, tâm lí) và tinh thần hiện thực nhân đạo sâu sắc",
      "Là tiểu thuyết chương hồi dài kì đầu tiên viết bằng chữ Quốc ngữ",
      "Là tác phẩm mở đầu cho dòng văn học trào phúng đô thị"
    ],
    "correctIndex": 1,
    "hint": "Thạch Lam thuộc nhóm Tự lực văn đoàn (lãng mạn) nhưng lại viết rất chân thực về người nghèo.",
    "explanation": "'Hai đứa trẻ' tiêu biểu cho phong cách Thạch Lam: vừa giàu chất thơ lãng mạn vừa thấm đẫm tinh thần hiện thực và lòng nhân ái."
  },
  {
    "id": "L11_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Hạnh phúc của một tang gia' nằm trong chương nào của tiểu thuyết trào phúng 'Số đỏ' (Vũ Trọng Phụng)?",
    "options": [
      "Chương XX",
      "Chương XV",
      "Chương V",
      "Chương I"
    ],
    "correctIndex": 1,
    "hint": "Đây là chương viết về đám tang cụ cố Tổ.",
    "explanation": "Đoạn trích 'Hạnh phúc của một tang gia' thuộc chương XV của tiểu thuyết 'Số đỏ' (đăng báo năm 1936)."
  },
  {
    "id": "L11_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao tác giả đặt nhan đề chương truyện là 'Hạnh phúc của một tang gia'?",
    "options": [
      "Vì toàn bộ gia đình đều đau buồn nhưng cảm thấy hạnh phúc khi có đông người đến viếng",
      "Vì cụ cố Tổ để lại một bức thư chúc phúc rất cảm động cho gia đình",
      "Để tạo nghịch lí châm biếm sâu cay: cái chết của cụ cố Tổ lại mang đến niềm vui sướng, cơ hội phô trương cho tất cả con cháu",
      "Vì Xuân Tóc Đỏ đã chữa khỏi bệnh cho cụ cố Tổ vào phút chót"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự đối lập giữa hai từ 'hạnh phúc' (niềm vui) và 'tang gia' (gia đình có người chết).",
    "explanation": "Nhan đề mang tính trào phúng cao độ, phơi bày sự băng hoại đạo đức của gia đình tư sản rởm đời khi ai cũng mong cụ cố Tổ chết để chia gia tài và khoe mẽ."
  },
  {
    "id": "L11_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong 'Hạnh phúc của một tang gia', cụ cố Hồng vui sướng nhất vì điều gì khi cha mình qua đời?",
    "options": [
      "Được thừa kế toàn bộ khu biệt thự và đồn điền rộng lớn",
      "Được mời các nhà báo nước ngoài đến phỏng vấn về gia phả",
      "Được mặc bộ đồ xô gai, lụ khụ ho khạc để mọi người khen mình là 'cụ già' đạo mạo",
      "Được giải thoát khỏi gánh nặng chăm sóc người bệnh lâu năm"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu nói quen miệng của cụ cố Hồng: 'Biết rồi, khổ lắm, nói mãi!'.",
    "explanation": "Cụ cố Hồng nhắm mắt mơ màng đến lúc được mặc đồ tang lụ khụ chống gậy, ho khạc cho thiên hạ khen 'Úi kìa, con giai nhớn đã già đến thế kia kìa!'."
  },
  {
    "id": "L11_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "application",
    "difficulty": "medium",
    "question": "Niềm vui của cô Tuyết (em gái Xuân Tóc Đỏ 'với' với nhau) trong đám tang ông nội được thể hiện qua chi tiết nào?",
    "options": [
      "Mặc bộ đồ 'Ngây thơ' hở hang đi mời trầu để chứng tỏ mình chưa đánh mất chữ trinh và mong gặp Xuân Tóc Đỏ",
      "Tặng toàn bộ số tiền phúng điếu cho người nghèo trong thành phố",
      "Lo lắng sắp xếp lễ nghi truyền thống đúng theo sách cổ",
      "Khóc lóc thảm thiết suốt dọc đường đưa tang khiến ai cũng cảm động"
    ],
    "correctIndex": 0,
    "hint": "Chú ý trang phục 'Ngây thơ' và vẻ mặt 'buồn lãng mạn rất đúng mốt nhà có đám'.",
    "explanation": "Tuyết biến đám tang thành sàn diễn thời trang và nơi hò hẹn với Xuân Tóc Đỏ, thể hiện lối sống lố lăng, giả tạo của thanh niên Âu hóa rởm."
  },
  {
    "id": "L11_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "application",
    "difficulty": "medium",
    "question": "Cậu tú Tân (anh trai Tuyết) sung sướng vì cái chết của ông nội bởi lẽ gì?",
    "options": [
      "Có cơ hội bán đấu giá những bức tranh cổ trong nhà",
      "Được miễn thi tốt nghiệp để ở nhà chịu tang ông nội",
      "Được mời viết điếu văn bằng chữ Hán đọc trước linh cữu",
      "Có dịp được dùng chiếc máy ảnh mới mua để chụp ảnh đám ma, bắt mọi người tạo dáng như diễn kịch"
    ],
    "correctIndex": 3,
    "hint": "Tú Tân đã chuẩn bị sẵn máy ảnh từ lâu chỉ chờ dịp này.",
    "explanation": "Tú Tân chỉ háo hức chụp ảnh, bắt cả nhà đóng kịch khóc lóc, cúi gập người để ghi lại những tấm hình 'làm kỉ niệm'."
  },
  {
    "id": "L11_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự xuất hiện của Xuân Tóc Đỏ cùng 'hai vòng hoa đồ sộ' trong đám tang mang lại cho hắn kết quả gì?",
    "options": [
      "Nâng cao uy tín của Xuân Tóc Đỏ và khiến cụ cố Hồng vô cùng cảm kích, xóa bỏ mọi hiềm khích trước đó",
      "Làm cả gia đình cụ cố Hồng nổi giận và đuổi thẳng cổ ra khỏi đám tang",
      "Khiến Xuân Tóc Đỏ bị cảnh sát bắt giữ vì tội gây rối trật tự",
      "Khiến đám tang phải hủy bỏ giữa chừng vì quá lộn xộn"
    ],
    "correctIndex": 0,
    "hint": "Trước đó Xuân Tóc Đỏ vô tình làm cụ cố Tổ tức chết, nhưng nay lại đến viếng rất long trọng.",
    "explanation": "Với tài cơ hội và sự ngu muội của gia đình tư sản, Xuân Tóc Đỏ biến thành ân nhân danh giá chỉ nhờ hai vòng hoa và mấy chiếc xe kéo."
  },
  {
    "id": "L11_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảnh đám tang cụ cố Tổ đi qua phố được Vũ Trọng Phụng miêu tả như thế nào?",
    "options": [
      "Đám tang sơ sài, vắng vẻ chỉ có vài người thân thích đi đưa",
      "Đám ma gương mẫu to tát, pha tạp đủ kiểu Ta - Tàu - Tây, ồn ào như một hội chợ náo nhiệt",
      "Đám tang trang nghiêm, lặng lẽ, thấm đẫm không khí tiếc thương vô hạn",
      "Một cuộc biểu tình chính trị đòi quyền lợi cho người lao động"
    ],
    "correctIndex": 1,
    "hint": "Có cả kèn Tây, kèn Ta, lợn quay đi lọng, sư cụ, hàng trăm người đi đưa nhưng lại chuyện trò vui vẻ.",
    "explanation": "Đám tang là bức tranh biếm họa đỉnh cao về sự lố lăng: người đi đưa tang thì bình phẩm vợ con nhau, chim nhau, cười nói râm ran."
  },
  {
    "id": "L11_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết hạ huyệt cuối đoạn trích ('Cụ cố Hồng ho khạc mếu máo ngất đi... Tú Tân chụp ảnh... Phán mọc sừng dúi cho Xuân giấy bạc năm đồng') có tác dụng gì?",
    "options": [
      "Thể hiện sự hối hận chân thành của ông Phán mọc sừng đối với cụ cố Tổ",
      "Khép lại câu chuyện bằng một bi kịch cảm động lấy nước mắt người đọc",
      "Đẩy màn kịch giả dối lên đến đỉnh điểm, phơi bày trọn vẹn bản chất vụ lợi và vô đạo đức của xã hội thượng lưu",
      "Chứng minh tình cảm gia đình cuối cùng vẫn chiến thắng sự giả tạo"
    ],
    "correctIndex": 2,
    "hint": "Ông Phán vừa khóc 'Hứt!... Hứt!...' vừa lén dúi tiền trả công cho Xuân.",
    "explanation": "Sự kết hợp giữa tiếng khóc giả tạo 'Hứt!... Hứt!' và hành động trả công năm đồng của Phán mọc sừng lột tả trần trụi sự thối nát của xã hội đồng tiền."
  },
  {
    "id": "L11_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thủ pháp nghệ thuật trào phúng chủ đạo nào được Vũ Trọng Phụng sử dụng xuyên suốt 'Hạnh phúc của một tang gia'?",
    "options": [
      "Nghệ thuật tương phản, phóng đại, sử dụng ngôn ngữ nghịch lí và xây dựng chân dung biếm họa sắc nét",
      "Sử dụng dày đặc các điển cố lịch sử để răn dạy đạo đức",
      "Kể chuyện theo dòng hồi ức lãng mạn, hoài niệm quá khứ",
      "Bút pháp ước lệ tượng trưng và ngôn ngữ trữ tình êm dịu"
    ],
    "correctIndex": 0,
    "hint": "Đặt những thứ đối lập cạnh nhau: đám tang - hạnh phúc, khóc lóc - dúi tiền, ngây thơ - hở hang.",
    "explanation": "Vũ Trọng Phụng bậc thầy về mỉa mai, nghịch ngữ ('hạnh phúc', 'đám ma gương mẫu') và cường điệu hóa để bóc trần sự giả dối."
  },
  {
    "id": "L11_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số đỏ (Vũ Trọng Phụng) - Nghệ thuật trào phúng sắc bén",
    "category": "exam",
    "difficulty": "hard",
    "question": "Qua tiểu thuyết 'Số đỏ' và đoạn trích 'Hạnh phúc của một tang gia', Vũ Trọng Phụng được mệnh danh là gì trong văn học Việt Nam hiện đại?",
    "options": [
      "Nhà thơ lãng mạn tiêu biểu nhất của phong trào Thơ Mới",
      "Nhà nghiên cứu văn hóa dân gian miền núi Tây Bắc",
      "Ông vua phóng sự đất Bắc và bậc thầy của nghệ thuật tiểu thuyết trào phúng hiện thực phê phán",
      "Người đặt nền móng cho thể loại kịch nói cách mạng Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Ông nổi tiếng với cả phóng sự ('Cơm thầy cơm cô', 'Kỹ nghệ lấy Tây') và tiểu thuyết trào phúng ('Số đỏ').",
    "explanation": "Vũ Trọng Phụng có đóng góp to lớn cho dòng văn học hiện thực phê phán 1930-1945 với ngòi bút trào phúng sắc bén hiếm có."
  },
  {
    "id": "L11_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Vĩnh biệt Cửu Trùng Đài' thuộc hồi nào của vở bi kịch lịch sử 'Vũ Như Tô' (Nguyễn Huy Tưởng)?",
    "options": [
      "Hồi III",
      "Hồi I (hồi mở đầu)",
      "Hồi II",
      "Hồi V (hồi cuối cùng)"
    ],
    "correctIndex": 3,
    "hint": "Từ 'Vĩnh biệt' cho thấy đây là hồi kết thúc bi thảm của vở kịch.",
    "explanation": "'Vĩnh biệt Cửu Trùng Đài' là hồi V - hồi kết đầy bi tráng của vở kịch 5 hồi 'Vũ Như Tô' (1941)."
  },
  {
    "id": "L11_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong 'Vĩnh biệt Cửu Trùng Đài', hai nhân vật trung tâm đối thoại và cùng chung bi kịch khi quân phản loạn kéo vào hoàng thành là ai?",
    "options": [
      "Vũ Như Tô và Lê Chiêu Tông",
      "Vũ Như Tô và Đan Thiềm",
      "Trịnh Duy Sản và Kim Phượng",
      "Lê Tương Dực và Nguyễn Vũ"
    ],
    "correctIndex": 1,
    "hint": "Một người là kiến trúc sư tài ba xây Cửu Trùng Đài, một người là cung nữ tri âm.",
    "explanation": "Vũ Như Tô (người nghệ sĩ say mê cái đẹp) và Đan Thiềm (người tri kỉ hiểu tài năng của Vũ Như Tô) đối mặt với cái chết khi đài bị đốt."
  },
  {
    "id": "L11_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mâu thuẫn kịch cơ bản nhất được đẩy lên đỉnh điểm trong 'Vĩnh biệt Cửu Trùng Đài' là gì?",
    "options": [
      "Mâu thuẫn tranh giành quyền bính giữa các nước láng giềng",
      "Mâu thuẫn giữa khát vọng nghệ thuật thuần túy cao siêu của Vũ Như Tô với lợi ích thiết thực của nhân dân lao động",
      "Mâu thuẫn tình cảm tay ba giữa các cung nữ trong triều đình nhà Lê",
      "Mâu thuẫn giữa phong tục cổ truyền và lối sống hiện đại phương Tây"
    ],
    "correctIndex": 1,
    "hint": "Để xây Cửu Trùng Đài tráng lệ, triều đình đã vơ vét sức dân, khiến dân oán thán.",
    "explanation": "Vũ Như Tô mượn tay hôn quân Lê Tương Dực để xây công trình nghệ thuật vĩ đại, vô tình đẩy nhân dân vào cảnh lầm than, dẫn đến bi kịch."
  },
  {
    "id": "L11_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Đan Thiềm hết lời khuyên Vũ Như Tô chạy trốn khỏi kinh thành khi quân khởi loạn nổi lên?",
    "options": [
      "Vì nàng không còn tin tưởng vào giá trị nghệ thuật của Cửu Trùng Đài",
      "Vì nàng trân trọng tài năng hiếm có của Vũ Như Tô, muốn bảo toàn tính mạng cho người nghệ sĩ thiên tài",
      "Vì nàng muốn cùng Vũ Như Tô mang theo kho báu của triều đình bỏ trốn",
      "Vì nàng sợ Vũ Như Tô sẽ khai ra bí mật của mình với quân phản loạn"
    ],
    "correctIndex": 1,
    "hint": "Đan Thiềm nói: 'Ông Cả ơi! Ông trốn đi!... Nước mất, nhà tan, ông còn ở lại làm gì?'.",
    "explanation": "Đan Thiềm là người tri kỉ hiểu rõ giá trị của Cửu Trùng Đài và tài năng Vũ Như Tô nên sẵn sàng hi sinh để cứu ông."
  },
  {
    "id": "L11_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Thái độ kiên quyết ở lại của Vũ Như Tô ('Tôi sống với Cửu Trùng Đài, chết cũng với Cửu Trùng Đài. Tôi không thể xa Cửu Trùng Đài một bước') thể hiện điều gì?",
    "options": [
      "Sự thiếu dũng cảm, không dám đối mặt với cuộc sống bên ngoài hoàng cung",
      "Sự gắn bó máu thịt với lí tưởng nghệ thuật, lòng tự trọng và bi kịch ảo tưởng của người nghệ sĩ",
      "Lòng trung thành tuyệt đối với tên vua ăn chơi trác táng Lê Tương Dực",
      "Sự ngoan cố, háo danh muốn được phong chức tước cao hơn nữa"
    ],
    "correctIndex": 1,
    "hint": "Vũ Như Tô tin rằng mình vô tội, rằng Cửu Trùng Đài là niềm tự hào của đất nước.",
    "explanation": "Vũ Như Tô sống chết cùng đứa con tinh thần của mình; điều đó vừa đáng trân trọng về nhân cách nghệ sĩ vừa cho thấy sự ngây thơ chính trị của ông."
  },
  {
    "id": "L11_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng kêu cuối cùng của Vũ Như Tô khi thấy Cửu Trùng Đài bốc cháy: 'Đốt thực rồi! Ôi mộng lớn! Ôi Đan Thiềm! Ôi Cửu Trùng Đài!' bộc lộ nỗi đau gì?",
    "options": [
      "Sự nhẹ nhõm khi trút bỏ được gánh nặng công việc nặng nhọc",
      "Nỗi đau đớn tột cùng khi lí tưởng nghệ thuật suốt đời bị thiêu rụi và nhận ra bi kịch không lối thoát",
      "Sự tức giận vì quân lính không tuân theo lệnh bảo vệ tài sản của mình",
      "Niềm hối hận vì đã không nghe lời khuyên của Trịnh Duy Sản"
    ],
    "correctIndex": 1,
    "hint": "Cả công trình nghệ thuật và người tri âm duy nhất đều không còn.",
    "explanation": "Tiếng kêu xé lòng khép lại vở bi kịch: giấc mộng nghệ thuật vĩ đại sụp đổ trong biển lửa cùng sự ra đi của Đan Thiềm."
  },
  {
    "id": "L11_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Qua lời đề tựa vở kịch 'Vũ Như Tô': 'Cửu Trùng Đài không thành nên mừng hay nên tiếc? Tôi không biết, chỉ biết rằng...', Nguyễn Huy Tưởng thể hiện thái độ gì?",
    "options": [
      "Sự ủng hộ tuyệt đối cho hành động phá hủy mọi công trình văn hóa",
      "Sự phủ định sạch trơn mọi giá trị của kiến trúc và nghệ thuật cung đình",
      "Thái độ bàng quan, vô cảm trước số phận của các nhân vật lịch sử",
      "Sự trăn trở, day dứt sâu sắc trước mối quan hệ phức tạp giữa nghệ thuật và đời sống nhân dân"
    ],
    "correctIndex": 3,
    "hint": "Tác giả không kết luận giản đơn mà đặt ra câu hỏi lớn cho muôn đời.",
    "explanation": "Nguyễn Huy Tưởng vừa xót thương cho bi kịch của người nghệ sĩ tài hoa, vừa thấu hiểu nỗi khổ của nhân dân, đặt ra bài học về nghệ thuật vị nhân sinh."
  },
  {
    "id": "L11_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm chung nổi bật về số phận nhân vật chính trong các tác phẩm Chặng 1 (Thúy Kiều, Chí Phèo, Vũ Như Tô) là gì?",
    "options": [
      "Đều chọn cách rời bỏ quê hương sang phương Tây sinh sống",
      "Đều dễ dàng đạt được hạnh phúc viên mãn ngay từ phần mở đầu",
      "Đều mang vẻ đẹp phẩm chất hoặc khát vọng cao đẹp nhưng rơi vào bi kịch xung đột với hoàn cảnh xã hội khắc nghiệt",
      "Đều xuất thân từ tầng lớp quý tộc giàu có và sống cuộc đời nhàn hạ"
    ],
    "correctIndex": 2,
    "hint": "Tổng kết lại bi kịch tình yêu, bi kịch tha hóa và bi kịch nghệ sĩ.",
    "explanation": "Các nhân vật đều có khát vọng chân chính (tình yêu, lương thiện, cái đẹp) nhưng bị thực tại tàn nhẫn hoặc giới hạn lịch sử đẩy vào bi kịch."
  },
  {
    "id": "L11_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh ngôn ngữ và kết cấu giữa truyện thơ Nôm (Truyện Kiều, Lục Vân Tiên) và truyện ngắn hiện đại (Chữ người tử tù, Chí Phèo, Hai đứa trẻ) cho thấy sự phát triển nào của văn học Việt Nam?",
    "options": [
      "Sự quay trở lại sử dụng hoàn toàn chữ Hán và các thể văn cổ trung đại",
      "Sự chuyển mình từ tự sự bằng thơ lục bát truyền thống sang văn xuôi hiện đại sắc sảo, đi sâu phân tích tâm lí cá nhân",
      "Sự biến mất hoàn toàn của cảm hứng nhân đạo trong sáng tác văn chương",
      "Sự đồng nhất tuyệt đối về phong cách viết giữa mọi nhà văn"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự thay đổi về thể loại, chữ viết và cách miêu tả nội tâm.",
    "explanation": "Văn học hiện đại đầu thế kỉ XX đã hiện đại hóa mạnh mẽ bằng văn xuôi chữ Quốc ngữ, cá thể hóa phong cách và đào sâu thế giới nội tâm."
  },
  {
    "id": "L11_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vĩnh biệt Cửu Trùng Đài (Nguyễn Huy Tưởng) & Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi viết bài phân tích một đoạn trích kịch như 'Vĩnh biệt Cửu Trùng Đài', yếu tố nào cần được ưu tiên hàng đầu để làm nổi bật đặc trưng thể loại?",
    "options": [
      "Xung đột kịch, hành động kịch, lời thoại (đối thoại, độc thoại) và sự biến chuyển tâm lí nhân vật",
      "Phân tích vần, nhịp và luật bằng trắc như đối với một bài thơ Đường luật",
      "Chú trọng đánh giá độ chính xác tuyệt đối của từng ngày tháng lịch sử",
      "Chỉ tóm tắt lại toàn bộ lịch sử triều đại nhà Lê Sơ"
    ],
    "correctIndex": 0,
    "hint": "Đặc trưng cốt lõi của kịch là xung đột và ngôn ngữ đối thoại.",
    "explanation": "Phân tích kịch phải bám sát xung đột kịch (Vũ Như Tô - nhân dân, nghệ thuật - cuộc sống) qua hệ thống lời thoại và chỉ dẫn sân khấu."
  },
  {
    "id": "L11_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện nào thường được xem là cột mốc mở đầu cho phong trào Thơ Mới (1932 - 1945) ở Việt Nam?",
    "options": [
      "Tập thơ 'Thơ thơ' của Xuân Diệu xuất bản năm 1938",
      "Bài thơ 'Tình già' của Phan Khôi đăng trên báo Phụ nữ tân văn năm 1932",
      "Bài thơ 'Ông đồ' của Vũ Đình Liên đăng trên báo Tinh hoa năm 1936",
      "Tập 'Thi nhân Việt Nam' của Hoài Thanh và Hoài Chân ra đời năm 1942"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tên bài thơ của Phan Khôi đăng năm 1932.",
    "explanation": "Năm 1932, Phan Khôi đăng bài thơ 'Tình già' kèm bài viết cổ vũ lối thơ tự do, mở đầu cuộc tranh luận thơ mới - thơ cũ."
  },
  {
    "id": "L11_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bước ngoặt lớn nhất về mặt nội dung và ý thức nghệ thuật của phong trào Thơ Mới so với thơ trung đại là gì?",
    "options": [
      "Sự quay trở lại sử dụng nghiêm ngặt niêm luật Đường thi và điển cố bác học",
      "Loại bỏ hoàn toàn yếu tố cảm xúc để viết văn vần khoa học",
      "Chỉ tập trung ca ngợi công đức của các vị vua chúa phong kiến",
      "Sự giải phóng cái 'tôi' cá nhân với những cảm xúc riêng tư, khát vọng tự do và ý thức bản thể sâu sắc"
    ],
    "correctIndex": 3,
    "hint": "Hoài Thanh từng đúc kết tinh thần Thơ Mới bằng một chữ: 'chữ Tôi'.",
    "explanation": "Thơ Mới đánh dấu sự lên ngôi của cái 'tôi' cá nhân với thế giới nội tâm phong phú, thoát khỏi tính quy phạm ước lệ của thơ trung đại."
  },
  {
    "id": "L11_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài thơ 'Nhớ rừng' của Thế Lữ, tác giả đã mượn lời nhân vật nào để gửi gắm nỗi u uất và khát vọng tự do?",
    "options": [
      "Con hổ bị nhốt trong cũi sắt ở vườn bách thú",
      "Con thuyền cô độc trôi trên dòng sông vắng",
      "Con chim ưng sải cánh trên đỉnh núi cao",
      "Con ngựa chiến già bị bỏ rơi bên đường"
    ],
    "correctIndex": 0,
    "hint": "Bài thơ mở đầu bằng câu: 'Gậm một khối căm hờn trong cũi sắt...'.",
    "explanation": "Thế Lữ mượn tâm sự của chúa sơn lâm bị giam cầm để diễn tả nỗi đau mất nước, chán ghét thực tại tầm thường và khao khát tự do."
  },
  {
    "id": "L11_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Than ôi! Thời oanh liệt nay còn đâu?' trong bài 'Nhớ rừng' (Thế Lữ) bộc lộ cảm xúc chủ đạo nào?",
    "options": [
      "Sự chấp nhận thanh thản cuộc sống bình yên trong cũi sắt",
      "Lời chúc mừng dành cho những con vật khác sống ở chốn phồn hoa",
      "Niềm tự hào vì vườn bách thú đã bảo tồn được loài thú quý hiếm",
      "Nỗi tiếc nuối khôn nguôi quá khứ tự do, hào hùng và sự bất lực trước thực tại tù túng"
    ],
    "correctIndex": 3,
    "hint": "Đây là câu hỏi tu từ kết thúc đoạn hồi tưởng quá khứ vàng son nơi rừng thiêng.",
    "explanation": "Câu cảm thán vang lên đầy bi phẫn, thể hiện tâm sự yêu nước thầm kín của người dân mất nước nhớ về thời oanh liệt xưa."
  },
  {
    "id": "L11_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ 'Ông đồ' của Vũ Đình Liên, hình ảnh 'Mỗi năm hoa đào nở / Lại thấy ông đồ già' ở khổ đầu và khổ cuối có sự thay đổi như thế nào?",
    "options": [
      "Khổ đầu ông đồ vắng khách; khổ cuối ông đồ trở nên giàu có và nổi tiếng",
      "Khổ đầu ông đồ đông khách tấp nập; khổ cuối hoa đào vẫn nở nhưng 'không thấy ông đồ xưa'",
      "Khổ đầu viết vào mùa đông; khổ cuối viết vào mùa thu lá rụng",
      "Không có sự thay đổi nào, ông đồ vẫn ngồi viết chữ ở góc phố cũ"
    ],
    "correctIndex": 1,
    "hint": "So sánh khổ 1 và khổ 5 ('Năm nay đào lại nở / Không thấy ông đồ xưa').",
    "explanation": "Kết cấu đầu cuối tương phản làm nổi bật bi kịch lụi tàn của chữ Nho và nỗi niềm hoài cổ, thương tiếc những giá trị văn hóa xưa."
  },
  {
    "id": "L11_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Giấy đỏ buồn không thắm / Mực đọng trong nghiên sầu' trong bài 'Ông đồ' sử dụng biện pháp tu từ nào?",
    "options": [
      "Nói quá và chơi chữ",
      "Hoán dụ và điệp ngữ vòng",
      "So sánh ngang bằng",
      "Nhân hóa (lấy vật vô tri để biểu đạt nỗi buồn của con người)"
    ],
    "correctIndex": 3,
    "hint": "Giấy đỏ và mực vốn là vật vô tri nhưng lại biết 'buồn', biết 'sầu'.",
    "explanation": "Bằng nghệ thuật nhân hóa, Vũ Đình Liên đã thổi hồn vào trang giấy, nghiên mực, khiến cảnh vật cũng thấm đẫm nỗi cô đơn, lạc lõng của ông đồ."
  },
  {
    "id": "L11_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu kết bài 'Ông đồ': 'Những người muôn năm cũ / Hồn ở đâu bây giờ?' mang ý nghĩa nhân văn sâu sắc nào?",
    "options": [
      "Mong muốn khôi phục lại chế độ thi cử phong kiến",
      "Sự chê trách thế hệ trẻ hoàn toàn bất hiếu với ông cha",
      "Lời khẳng định chữ Quốc ngữ không có giá trị bằng chữ Hán",
      "Nỗi xót thương cho số phận những nhà nho tàn tạ và lòng trân trọng đối với di sản văn hóa dân tộc đang mai một"
    ],
    "correctIndex": 3,
    "hint": "Vũ Đình Liên từng nói ông viết bài thơ vì 'lòng thương người và niềm hoài cổ'.",
    "explanation": "Câu hỏi tu từ khép lại bài thơ như một tiếng thở dài đầy nhân ái, gợi nhắc sự trân trọng quá khứ và những con người từng giữ hồn văn hóa."
  },
  {
    "id": "L11_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Về mặt hình thức nghệ thuật, phong trào Thơ Mới (1932 - 1945) đã tạo ra cuộc cách mạng thi ca như thế nào?",
    "options": [
      "Phá vỡ tính quy phạm cứng nhắc của thơ Đường luật, sáng tạo thể thơ tự do, thơ 7 chữ, 8 chữ với nhạc điệu mới mẻ",
      "Bắt buộc mọi bài thơ phải có đối ngẫu chặt chẽ ở các cặp câu giữa",
      "Chỉ sử dụng duy nhất thể thơ lục bát truyền thống của ca dao",
      "Loại bỏ hoàn toàn yếu tố vần và nhịp điệu ra khỏi thơ ca"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại thể thơ của 'Nhớ rừng' (8 chữ), 'Ông đồ' (ngũ ngôn), 'Vội vàng' (tự do/8 chữ).",
    "explanation": "Thơ Mới giải phóng câu thơ khỏi niêm luật gò bó, phát triển mạnh các thể 5 chữ, 7 chữ, 8 chữ và thơ tự do, mở rộng khả năng biểu cảm của tiếng Việt."
  },
  {
    "id": "L11_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong cuốn 'Thi nhân Việt Nam', Hoài Thanh nhận xét: 'Đời chúng ta nằm trong vòng chữ Tôi. Mất bề rộng ta đi tìm bề sâu'. Nhận xét này lí giải điều gì về Thơ Mới?",
    "options": [
      "Khi không tìm được lối thoát ngoài xã hội, các nhà Thơ Mới hướng vào khai thác thế giới nội tâm sâu kín, cô đơn của cá nhân",
      "Cái tôi trong Thơ Mới luôn vui tươi, lạc quan tuyệt đối",
      "Các nhà Thơ Mới chỉ viết về những người có địa vị cao trong xã hội",
      "Thơ Mới hoàn toàn không quan tâm đến nghệ thuật ngôn từ"
    ],
    "correctIndex": 0,
    "hint": "Giải thích ý nghĩa của 'mất bề rộng' (không gian hoạt động xã hội bị thu hẹp) và 'tìm bề sâu' (nội tâm).",
    "explanation": "Trong hoàn cảnh đất nước mất tự do, cái tôi cá nhân thu mình vào thế giới tâm hồn để khám phá những cung bậc cảm xúc tinh vi nhất."
  },
  {
    "id": "L11_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Thơ Mới (1932 - 1945) & Cảm hứng lãng mạn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đặc điểm chung của các bài thơ tiêu biểu giai đoạn đầu Thơ Mới như 'Nhớ rừng' (Thế Lữ) và 'Ông đồ' (Vũ Đình Liên) là gì?",
    "options": [
      "Sử dụng bút pháp siêu thực bí hiểm, khó hiểu",
      "Trực tiếp kêu gọi quần chúng nhân dân đứng lên khởi nghĩa vũ trang",
      "Mượn hình tượng con vật hoặc con người của quá khứ để bộc lộ nỗi buồn thời thế và khát vọng tự do, hoài niệm",
      "Miêu tả cuộc sống xa hoa, trụy lạc nơi vũ trường đô thị"
    ],
    "correctIndex": 2,
    "hint": "So sánh hình tượng con hổ nhớ rừng và ông đồ bên phố đông.",
    "explanation": "Cả hai tác phẩm đều thấm đẫm cảm hứng lãng mạn và nỗi buồn trước thực tại, gián tiếp thể hiện tình yêu quê hương đất nước."
  },
  {
    "id": "L11_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Vội vàng' của Xuân Diệu được rút từ tập thơ nào xuất bản năm 1938?",
    "options": [
      "Thơ thơ",
      "Gửi hương cho gió",
      "Riêng chung",
      "Mũi Cà Mau - Cầm tay"
    ],
    "correctIndex": 0,
    "hint": "Đây là tập thơ đầu tay làm nên tên tuổi của 'ông hoàng thơ tình' Xuân Diệu.",
    "explanation": "'Vội vàng' là bài thơ xuất sắc nhất trong tập 'Thơ thơ' (1938) của Xuân Diệu."
  },
  {
    "id": "L11_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bốn câu thơ mở đầu bài 'Vội vàng' ('Tôi muốn tắt nắng đi / Cho màu đừng nhạt mất / Tôi muốn buộc gió lại / Cho hương đừng bay đi') thể hiện ước muốn gì?",
    "options": [
      "Ước muốn táo bạo, phi thường nhằm níu giữ vẻ đẹp tươi nguyên của thiên nhiên và sự sống",
      "Nỗi sợ hãi trước sự khắc nghiệt của nắng gió mùa hè",
      "Mong muốn làm chủ thời tiết để phục vụ sản xuất nông nghiệp",
      "Ý định trốn tránh cuộc đời để tìm sự tĩnh lặng tuyệt đối"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai động từ mạnh 'tắt nắng' và 'buộc gió' cùng điệp ngữ 'Tôi muốn'.",
    "explanation": "Đó là ước muốn ngông nghênh nhưng đầy say đắm của một tâm hồn yêu đời mãnh liệt, muốn đoạt quyền tạo hóa để giữ mãi hương sắc trần gian."
  },
  {
    "id": "L11_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đoạn thơ miêu tả khu vườn trần thế ('Của ong bướm này đây tuần tháng mật...'), Xuân Diệu đã so sánh ánh sáng ban mai với hình ảnh độc đáo nào?",
    "options": [
      "Tháng giêng ngon như một cặp môi gần",
      "Ánh sáng rực rỡ như ngọn đuốc thiêng",
      "Nắng sớm trong veo như giọt sương mai",
      "Bình minh dịu dàng như dải lụa đào"
    ],
    "correctIndex": 0,
    "hint": "Câu thơ nổi tiếng gây sửng sốt cho văn đàn đương thời bởi vẻ đẹp nhục cảm, trẻ trung.",
    "explanation": "Xuân Diệu viết 'Và này đây ánh sáng chớp hàng mi / Mỗi buổi sớm, thần Vui hằng gõ cửa / Tháng giêng ngon như một cặp môi gần' — lấy chuẩn mực vẻ đẹp con người để đo thiên nhiên."
  },
  {
    "id": "L11_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "application",
    "difficulty": "medium",
    "question": "Quan niệm về thời gian của Xuân Diệu trong 'Vội vàng' có điểm gì mới mẻ so với quan niệm thời gian tuần hoàn trong thơ trung đại?",
    "options": [
      "Thời gian đứng yên bất động, không tác động đến đời người",
      "Thời gian tuần hoàn khép kín, mùa xuân hết rồi sẽ quay trở lại nguyên vẹn như cũ",
      "Thời gian chỉ là ảo giác của con người khi chìm trong giấc mộng",
      "Thời gian mang tính tuyến tính, một đi không trở lại, gắn liền với sự phôi pha của tuổi trẻ"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu: 'Xuân đương tới, nghĩa là xuân đương qua / Xuân còn non, nghĩa là xuân sẽ già'.",
    "explanation": "Xuân Diệu nhìn thời gian bằng thước đo đời người hữu hạn: tuổi trẻ và mùa xuân một khi trôi qua sẽ mất đi vĩnh viễn ('Nói làm chi rằng xuân vẫn tuần hoàn / Nếu tuổi trẻ chẳng hai lần thắm lại')."
  },
  {
    "id": "L11_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp câu thơ 'Còn trời đất, nhưng chẳng còn tôi mãi / Nên bâng khuâng tôi tiếc cả đất trời' thể hiện triết lí nhân sinh nào?",
    "options": [
      "Nỗi ganh tị với sự trường tồn của núi sông, cây cỏ",
      "Ý thức sâu sắc về sự hữu hạn của kiếp người trước thiên nhiên vĩnh hằng, từ đó càng thêm trân trọng sự sống",
      "Sự tuyệt vọng hoàn toàn dẫn đến thái độ buông xuôi, bi quan",
      "Niềm tin vào sự bất tử của linh hồn sau khi lìa đời"
    ],
    "correctIndex": 1,
    "hint": "Thiên nhiên 'còn mãi' nhưng 'tôi' thì không, nên nảy sinh tâm trạng gì?",
    "explanation": "Xuân Diệu ý thức rõ sự ngắn ngủi của đời người nên càng khát khao tận hưởng từng giây phút hiện tại."
  },
  {
    "id": "L11_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ 'Mau đi thôi! Mùa chưa ngả chiều hôm / Ta muốn ôm...', nhịp thơ và động từ biến đổi như thế nào để diễn tả tâm trạng?",
    "options": [
      "Sử dụng hoàn toàn câu hỏi tu từ mang giọng điệu hoài nghi",
      "Nhịp thơ ngắt quãng, đứt đoạn thể hiện sự do dự, chần chừ",
      "Nhịp thơ chậm rãi, đều đặn với các tính từ tĩnh tại, êm ả",
      "Nhịp thơ dồn dập, hối hả với chuỗi động từ tăng tiến: ôm, riết, say, thâu, cắn"
    ],
    "correctIndex": 3,
    "hint": "Chú ý các động từ mạnh: 'Ta muốn ôm / Cả sự sống mới bắt đầu mơn mởn / Ta muốn riết... Ta muốn say... Ta muốn thâu... Hỡi xuân hồng, ta muốn cắn vào ngươi!'.",
    "explanation": "Chuỗi động từ tăng cấp từ 'ôm', 'riết', 'say', 'thâu' đến 'cắn' thể hiện đỉnh điểm của khát vọng giao cảm cuồng nhiệt với cuộc đời."
  },
  {
    "id": "L11_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "application",
    "difficulty": "medium",
    "question": "Điệp ngữ 'Này đây' kết hợp với cách ngắt nhịp linh hoạt ở đoạn đầu bức tranh mùa xuân có tác dụng gì?",
    "options": [
      "Thể hiện sự nuối tiếc về một khu vườn đã bị tàn phá",
      "Tạo cảm giác đơn điệu, nhàm chán của cảnh vật lặp đi lặp lại",
      "Gợi cảm giác dồi dào, phơi phới, như bày ra trước mắt một bữa tiệc trần gian đầy ắp hương sắc",
      "Kể lể tỉ mỉ các công việc nhà nông vào dịp đầu năm"
    ],
    "correctIndex": 2,
    "hint": "'Của ong bướm này đây tuần tháng mật / Này đây hoa của đồng nội xanh rì / Này đây lá của cành tơ phơ phất...'.",
    "explanation": "Điệp ngữ 'Này đây' tạo nhịp điệu tươi vui, mở ra không gian tràn đầy sức sống và mời gọi con người tận hưởng."
  },
  {
    "id": "L11_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao nhà phê bình Hoài Thanh nhận xét Xuân Diệu là nhà thơ 'mới nhất trong các nhà Thơ Mới'?",
    "options": [
      "Vì ông chỉ sử dụng thể thơ lục bát nhưng thay đổi cách gieo vần",
      "Vì ông là người đầu tiên sáng tác thơ bằng tiếng Pháp rồi dịch sang tiếng Việt",
      "Vì ông mang đến một cái tôi cá nhân bạo liệt, quan niệm thẩm mĩ lấy con người trẻ trung làm chuẩn mực và cách tân ngôn ngữ táo bạo",
      "Vì ông viết thơ sớm nhất trước cả Phan Khôi và Thế Lữ"
    ],
    "correctIndex": 2,
    "hint": "Xem xét sự mới mẻ từ tư tưởng sống vội vàng đến cách kết hợp từ ngữ như 'mùi tháng năm', 'rớm vị chia phôi'.",
    "explanation": "Xuân Diệu mới cả trong tư tưởng nhân sinh (yêu đời trần thế, sống hết mình trong hiện tại) lẫn nghệ thuật ngôn từ chịu ảnh hưởng tinh tế của thơ tượng trưng Pháp."
  },
  {
    "id": "L11_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ 'Mùi tháng năm đều rớm vị chia phôi / Khắp sông núi vẫn than thầm tiễn biệt' sử dụng nghệ thuật chuyển đổi cảm giác như thế nào?",
    "options": [
      "So sánh dòng sông với con đường hành quân gian khổ",
      "Biến thời gian trừu tượng thành thứ có 'mùi' (khứu giác) và 'vị' (vị giác), hòa quyện cùng nỗi buồn chia li",
      "Miêu tả mùi hương của các loài hoa nở vào mùa thu",
      "Dùng âm thanh tiếng sáo để gợi tả ánh sáng ban mai"
    ],
    "correctIndex": 1,
    "hint": "'Tháng năm' (thời gian) lại có 'mùi' và 'rớm vị'.",
    "explanation": "Đây là thủ pháp tương giao (chuyển đổi cảm giác) đặc trưng của Xuân Diệu, khiến cảm giác trôi chảy và phôi pha của thời gian trở nên hữu hình, nhức nhối."
  },
  {
    "id": "L11_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vội vàng (Xuân Diệu) - Tình yêu cuộc sống trần thế",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thông điệp sống tích cực nhất mà bài thơ 'Vội vàng' của Xuân Diệu gửi gắm đến bạn đọc trẻ hôm nay là gì?",
    "options": [
      "Hãy sống hết mình, trân trọng từng khoảnh khắc tuổi trẻ và cống hiến cho cuộc đời thay vì để thời gian trôi qua lãng phí",
      "Hãy bi quan trước quy luật sinh lão bệnh tử của tự nhiên",
      "Hãy tìm cách trốn tránh thực tại để giữ gìn vẻ đẹp thanh xuân",
      "Hãy sống gấp gáp, hưởng thụ vật chất bất chấp mọi chuẩn mực đạo đức"
    ],
    "correctIndex": 0,
    "hint": "'Vội vàng' của Xuân Diệu không phải là sống cẩu thả, mà là sống mãnh liệt, sâu sắc.",
    "explanation": "Quan niệm sống vội vàng của Xuân Diệu thực chất là thái độ sống tích cực, yêu đời tha thiết và biết quý trọng giá trị của hiện tại."
  },
  {
    "id": "L11_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Tràng giang' của Huy Cận được in trong tập thơ nào xuất bản năm 1940?",
    "options": [
      "Đất nở hoa",
      "Vũ trụ ca",
      "Lửa thiêng",
      "Trời mỗi ngày lại sáng"
    ],
    "correctIndex": 2,
    "hint": "Đây là tập thơ đầu tay nổi tiếng nhất của Huy Cận trước Cách mạng tháng Tám.",
    "explanation": "'Tràng giang' (sáng tác năm 1939) là bài thơ tiêu biểu nhất trong tập 'Lửa thiêng' (1940) của Huy Cận."
  },
  {
    "id": "L11_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lời đề từ 'Bâng khuâng trời rộng nhớ sông dài' trong bài thơ 'Tràng giang' có tác dụng gì?",
    "options": [
      "Thể hiện niềm vui hân hoan khi được đi du ngoạn trên sông nước",
      "Giới thiệu địa danh cụ thể nơi tác giả đứng ngắm cảnh sông Hồng",
      "Tóm tắt cốt truyện lịch sử về một trận thủy chiến thời xưa",
      "Thâu tóm toàn bộ cảm hứng chủ đạo của bài thơ: nỗi buồn man mác trước không gian vũ trụ rộng lớn, chia lìa"
    ],
    "correctIndex": 3,
    "hint": "Chú ý các từ 'bâng khuâng', 'nhớ', 'trời rộng', 'sông dài'.",
    "explanation": "Lời đề từ vừa gợi không gian mênh mông của trời - sông, vừa mở ra mạch cảm xúc bâng khuâng, cô đơn xuyên suốt tác phẩm."
  },
  {
    "id": "L11_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao tác giả đặt nhan đề là 'Tràng giang' (âm Hán Việt) chứ không phải 'Trường giang' hay 'Sông dài'?",
    "options": [
      "Vì 'tràng giang' là thuật ngữ địa lí chỉ các con sông chảy ra biển Đông",
      "Vì tác giả muốn đặt tên theo một con sông có thật ở tỉnh Hà Tĩnh",
      "Vì âm 'ang' tạo độ ngân vang, mênh mang, gợi sự rộng dài vô tận và mang sắc thái cổ kính, trang trọng",
      "Vì thời điểm đó từ 'trường giang' chưa xuất hiện trong từ điển tiếng Việt"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hai vần 'ang' kết hợp trong 'Tràng giang'.",
    "explanation": "Hiệp vần 'ang' mở rộng âm lượng, gợi cảm giác trải dài bất tận, đồng thời âm Hán Việt đem lại vẻ trang trọng, cổ điển."
  },
  {
    "id": "L11_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'Sóng gợn tràng giang buồn điệp điệp / Con thuyền xuôi mái nước song song / Thuyền về nước lại, sầu trăm ngả / Củi một cành khô lạc mấy dòng' gợi nỗi niềm gì?",
    "options": [
      "Sự bình yên thanh thản của tâm hồn hòa quyện với thiên nhiên",
      "Niềm thích thú khi ngắm nhìn cảnh lao động tấp nập của ngư dân",
      "Nỗi buồn sầu nhân thế, sự chia lìa và thân phận nhỏ bé, bơ vơ, trôi nổi của kiếp người",
      "Khí thế hào hùng của đoàn thuyền ra khơi đánh cá"
    ],
    "correctIndex": 2,
    "hint": "Chú ý chi tiết 'củi một cành khô lạc mấy dòng' và 'thuyền về nước lại'.",
    "explanation": "Từ con thuyền xuôi mái hờ hững đến cành củi khô trôi dạt, Huy Cận khắc họa nỗi cô đơn, chia phôi và thân phận lạc loài giữa dòng đời."
  },
  {
    "id": "L11_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ thứ hai ('Lơ thơ cồn nhỏ gió đìu hiu / Đâu tiếng làng xa vãn chợ chiều...'), âm thanh 'tiếng làng xa vãn chợ chiều' có tác dụng gì?",
    "options": [
      "Gợi sự vắng lặng, tiêu điều; lấy chút âm thanh mơ hồ để tô đậm cái tĩnh mịch, cô quạnh của không gian",
      "Miêu tả sự ồn ào, náo nhiệt của phiên chợ quê vào buổi tối",
      "Báo hiệu một lễ hội truyền thống sắp diễn ra bên bờ sông",
      "Thể hiện niềm vui của tác giả khi tìm thấy nơi trú chân ấm áp"
    ],
    "correctIndex": 0,
    "hint": "Chữ 'Đâu' có thể hiểu là 'đâu đây vẳng lại' hoặc 'đâu có' — đều gợi sự thưa thớt, tàn lụi.",
    "explanation": "Âm thanh chợ chiều đã vãn cùng từ láy 'lơ thơ', 'đìu hiu' càng nhấn mạnh sự hiu hắt, thiếu vắng hơi ấm sự sống con người."
  },
  {
    "id": "L11_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Nắng xuống, trời lên sâu chót vót / Sông dài, trời rộng, bến cô liêu' mở ra một không gian như thế nào?",
    "options": [
      "Không gian ba chiều mênh mông, rợn ngợp, đẩy sự cô đơn của con người lên đến tột độ",
      "Không gian kì ảo, rực rỡ sắc màu cổ tích",
      "Không gian ấm cúng, gần gũi của mái ấm gia đình",
      "Không gian chật hẹp, tù túng trong một căn phòng tối"
    ],
    "correctIndex": 0,
    "hint": "Chú ý các cặp từ đối lập chiều hướng: xuống - lên, dài - rộng, và tính từ 'sâu chót vót'.",
    "explanation": "Huy Cận sáng tạo cụm từ 'sâu chót vót' để đo chiều cao thăm thẳm của bầu trời, tạo nên không gian bát ngát khiến bến sông càng thêm 'cô liêu'."
  },
  {
    "id": "L11_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ cuối, hai câu 'Lòng quê dợn dợn vời con nước / Không khói hoàng hôn cũng nhớ nhà' thể hiện tình cảm gì?",
    "options": [
      "Nỗi nhớ quê hương, đất nước da diết thường trực trong tâm khảm dù không cần ngoại cảnh gợi nhắc",
      "Nỗi sợ hãi trước cảnh hoàng hôn buông xuống trên bến vắng",
      "Sự chán ghét cảnh sông nước và muốn nhanh chóng trở về thành phố",
      "Lời trách móc những người bạn đã quên lời hẹn ước"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ với hai câu thơ Đường của Thôi Hiệu: 'Nhật mộ hương quan hà xứ thị / Yên ba giang thượng sử nhân sầu'.",
    "explanation": "Khác với Thôi Hiệu nhìn khói sóng hoàng hôn mới nhớ nhà, Huy Cận 'không khói hoàng hôn cũng nhớ nhà' — nỗi nhớ nước thương nhà luôn thường trực."
  },
  {
    "id": "L11_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự kết hợp hài hòa giữa yếu tố cổ điển và yếu tố hiện đại trong bài thơ 'Tràng giang' được thể hiện ở điểm nào?",
    "options": [
      "Cổ điển ở nội dung ca ngợi vua chúa; hiện đại ở hình ảnh máy móc công nghiệp",
      "Cổ điển ở ngôn ngữ chữ Hán hoàn toàn; hiện đại ở thể thơ tự do không vần",
      "Không có yếu tố cổ điển nào, toàn bộ bài thơ mang phong cách siêu thực",
      "Cổ điển ở thi đề, thi liệu (cô liêu, hoàng hôn, cánh chim, bến vắng) và thể thơ 7 chữ trang trọng; hiện đại ở cái tôi cô đơn và chi tiết đời thường (cành củi khô, bèo dạt, chợ chiều)"
    ],
    "correctIndex": 3,
    "hint": "So sánh thi liệu Đường thi truyền thống với những hình ảnh rất thật của làng quê Việt Nam.",
    "explanation": "'Tràng giang' là bài thơ tiêu biểu cho sự gặp gỡ giữa hồn thơ Đường thi trang nhã và cái tôi lãng mạn hiện đại giàu tình quê."
  },
  {
    "id": "L11_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh 'Lớp lớp mây cao đùn núi bạc / Chim nghiêng cánh nhỏ: bóng chiều sa' gợi liên tưởng đến điều gì?",
    "options": [
      "Vẻ đẹp hùng vĩ, tráng lệ của thiên nhiên làm đối trọng với cánh chim nhỏ bé mang nặng bóng chiều",
      "Cảnh sinh hoạt bình dị của đàn chim bay về tổ ấm",
      "Sự tàn phá của chiến tranh đối với bầu trời quê hương",
      "Một cơn bão lớn sắp đổ bộ vào đất liền"
    ],
    "correctIndex": 0,
    "hint": "Chú ý nghệ thuật lấy cái lớn lao (mây cao, núi bạc) đối lập với cái nhỏ bé (chim nghiêng cánh nhỏ).",
    "explanation": "Cảnh thiên nhiên vừa kì vĩ (nhắc nhớ thơ Đỗ Phủ) vừa đượm buồn: cánh chim nhỏ dường như chở nặng cả hoàng hôn buông xuống."
  },
  {
    "id": "L11_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tràng giang (Huy Cận) - Nỗi sầu vũ trụ và hồn thơ cổ điển",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào đúng nhất về giá trị tư tưởng của bài thơ 'Tràng giang' (Huy Cận)?",
    "options": [
      "Thể hiện thái độ trốn tránh hiện thực, quay lưng lại với cuộc sống nhân dân",
      "Ca ngợi công cuộc công nghiệp hóa, hiện đại hóa đất nước",
      "Đằng sau nỗi sầu vũ trụ của cái tôi cá nhân cô đơn là tình yêu thiên nhiên đất nước và nỗi nhớ quê hương sâu nặng",
      "Khuyên con người nên từ bỏ quê hương để đi tìm vùng đất mới"
    ],
    "correctIndex": 2,
    "hint": "Chú ý dòng cảm xúc kết đọng ở khổ thơ thứ tư.",
    "explanation": "Nỗi buồn trong 'Tràng giang' không phải là nỗi buồn vị kỉ tầm thường mà lắng sâu tình yêu quê hương đất nước thầm kín của người trí thức trước Cách mạng."
  },
  {
    "id": "L11_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Đây thôn Vĩ Dạ' của Hàn Mặc Tử được sáng tác vào năm 1938, in trong tập thơ nào?",
    "options": [
      "Đau thương (Thơ điên)",
      "Gái quê",
      "Xuân như ý",
      "Thượng thanh khí"
    ],
    "correctIndex": 0,
    "hint": "Tập thơ thể hiện rõ nhất thế giới tâm hồn đau đớn và tài hoa của Hàn Mặc Tử.",
    "explanation": "'Đây thôn Vĩ Dạ' nằm trong phần 'Hương thơm' của tập 'Đau thương' (tên ban đầu là 'Thơ điên')."
  },
  {
    "id": "L11_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu thơ mở đầu bài 'Đây thôn Vĩ Dạ': 'Sao anh không về chơi thôn Vĩ?' có thể hiểu theo những sắc thái giọng điệu nào?",
    "options": [
      "Là lời từ chối phũ phàng không muốn gặp lại nhau",
      "Là lời mệnh lệnh gay gắt bắt buộc tác giả phải quay về",
      "Là câu hỏi thăm đường của một người khách lạ mới đến Huế",
      "Vừa là lời mời mọc thân tình, trách nhẹ của cô gái Huế, vừa là lời tự hỏi đầy khát khao, nuối tiếc của chính nhà thơ"
    ],
    "correctIndex": 3,
    "hint": "Câu hỏi tu từ này có thể là tiếng lòng phân thân của Hàn Mặc Tử khi nhận tấm bưu ảnh từ Hoàng Cúc.",
    "explanation": "Câu hỏi mang nhiều tầng nghĩa: tiếng mời dịu dàng của người xưa, lời trách móc nhẹ nhàng và khát vọng cháy bỏng được trở về với cuộc đời của tác giả."
  },
  {
    "id": "L11_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cảnh sắc thiên nhiên thôn Vĩ vào buổi sớm mai ở khổ thơ thứ nhất hiện lên với những hình ảnh nào?",
    "options": [
      "Cánh đồng lúa chín vàng rực dưới ánh nắng chói chang buổi trưa",
      "Mưa phùn giăng kín lối và những mái nhà cổ rêu phong",
      "Nắng mới lên hàng cau, vườn mướt xanh như ngọc và khuôn mặt chữ điền sau lá trúc",
      "Dòng sông Hương lấp lánh ánh trăng và tiếng chuông chùa Thiên Mụ"
    ],
    "correctIndex": 2,
    "hint": "Nhớ 3 câu: 'Nhìn nắng hàng cau nắng mới lên / Vườn ai mướt quá xanh như ngọc / Lá trúc che ngang mặt chữ điền'.",
    "explanation": "Bức tranh thôn Vĩ buổi sớm tinh khôi, tràn đầy sức sống với ánh nắng tinh khiết, màu xanh mướt như ngọc và vẻ đẹp phúc hậu của con người."
  },
  {
    "id": "L11_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ 'Gió theo lối gió, mây đường mây / Dòng nước buồn thiu, hoa bắp lay', tác giả đã sử dụng thủ pháp nghệ thuật gì để diễn tả tâm trạng?",
    "options": [
      "Ngắt nhịp 4/3 kết hợp với hình ảnh chia lìa (gió - mây) và nhân hóa (dòng nước buồn thiu)",
      "Sử dụng điệp ngữ liên hoàn để tạo không khí vui tươi, phấn khởi",
      "Miêu tả trực tiếp nỗi đau thể xác bằng những từ ngữ ghê rợn",
      "Dùng lối nói mỉa mai châm biếm cảnh vật thiên nhiên"
    ],
    "correctIndex": 0,
    "hint": "Thông thường gió thổi mây bay cùng chiều, nhưng ở đây lại 'gió theo lối gió, mây đường mây'.",
    "explanation": "Sự chia lìa phi lí của gió và mây cùng dòng nước 'buồn thiu' là ngoại cảnh được tâm trạng hóa, phản chiếu nỗi cô đơn, mặc cảm chia lìa."
  },
  {
    "id": "L11_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hỏi tu từ 'Thuyền ai đậu bến sông trăng đó / Có chở trăng về kịp tối nay?' ở cuối khổ 2 thể hiện tâm trạng gì?",
    "options": [
      "Niềm vui sướng khi được đi thuyền ngắm trăng cùng bạn bè",
      "Nỗi khắc khoải, lo âu và khát khao giao cảm mãnh liệt với cuộc đời trong sự chạy đua với thời gian",
      "Sự tức giận vì người lái đò đến muộn giờ hẹn",
      "Sự thờ ơ trước vẻ đẹp huyền ảo của dòng sông Hương"
    ],
    "correctIndex": 1,
    "hint": "Chú ý chữ 'kịp' trong 'Có chở trăng về kịp tối nay?'.",
    "explanation": "Trong cảnh sông trăng mộng ảo, chữ 'kịp' vang lên đầy gấp gáp, lo âu của một người bệnh nặng đang chạy đua với quỹ thời gian ít ỏi."
  },
  {
    "id": "L11_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ thứ ba ('Mơ khách đường xa, khách đường xa / Áo em trắng quá nhìn không ra...'), hình ảnh 'Áo em trắng quá nhìn không ra' gợi cảm giác gì?",
    "options": [
      "Chiếc áo quá bẩn nên không thể nhận ra màu sắc thật",
      "Sự chê bai trang phục quá đơn điệu của người con gái Huế",
      "Vẻ đẹp tinh khôi đến mức nhòa đi trong sương khói mộng ảo, gợi sự xa cách vô vọng",
      "Thị lực của tác giả bị suy giảm do ánh nắng ban trưa quá chói"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp với câu tiếp theo: 'Ở đây sương khói mờ nhân ảnh'.",
    "explanation": "Sắc trắng tinh khiết hòa vào sương khói tạo nên không gian hư thực, vừa tha thiết hướng về người thương vừa ngậm ngùi vì khoảng cách xa vời."
  },
  {
    "id": "L11_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ kết 'Ai biết tình ai có đậm đà?' khép lại bài thơ 'Đây thôn Vĩ Dạ' bằng trạng thái cảm xúc nào?",
    "options": [
      "Thái độ lạnh nhạt, dứt khoát quên đi mọi kỉ niệm xưa",
      "Nỗi hoài nghi, cô đơn và khát khao tình người tha thiết đến khắc khoải",
      "Sự hờn dỗi trẻ con vì không nhận được thư hồi âm",
      "Lời khẳng định chắc chắn về một tình yêu trọn vẹn, bền vững"
    ],
    "correctIndex": 1,
    "hint": "Đại từ phiếm chỉ 'ai' được lặp lại hai lần trong câu hỏi tu từ.",
    "explanation": "Hai chữ 'ai' phiếm chỉ khiến câu hỏi vừa hướng về người thôn Vĩ, vừa hướng về cuộc đời, bộc lộ nỗi cô đơn và lòng yêu đời da diết."
  },
  {
    "id": "L11_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch vận động của không gian và thời gian qua 3 khổ thơ trong 'Đây thôn Vĩ Dạ' diễn ra theo trình tự nào?",
    "options": [
      "Từ cảnh thực buổi sớm mai tươi sáng (khổ 1) chuyển sang đêm trăng mộng ảo (khổ 2) rồi chìm vào sương khói tâm tưởng (khổ 3)",
      "Diễn ra hoàn toàn tại một địa điểm cố định vào buổi trưa hè",
      "Từ đêm khuya lạnh lẽo chuyển dần sang bình minh rực rỡ ở khổ cuối",
      "Từ quá khứ chiến tranh chuyển sang hiện tại hòa bình"
    ],
    "correctIndex": 0,
    "hint": "Chú ý ánh sáng và tính chất thực - ảo qua từng khổ thơ.",
    "explanation": "Bài thơ đi từ thực tại tươi tắn (nắng hàng cau) sang không gian huyền ảo (sông trăng) và kết thúc ở cõi mộng sương khói, tương ứng với nỗi cô đơn tăng dần."
  },
  {
    "id": "L11_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bút pháp nghệ thuật đặc trưng của Hàn Mặc Tử được thể hiện rõ nét trong 'Đây thôn Vĩ Dạ' là gì?",
    "options": [
      "Bút pháp tả thực chi tiết theo phong cách văn xuôi hiện thực phê phán",
      "Bút pháp trào phúng, giễu nhại bằng ngôn ngữ bình dân",
      "Bút pháp sử thi hào hùng với giọng điệu ngợi ca chiến công",
      "Sự kết hợp giữa bút pháp lãng mạn, tượng trưng và những liên tưởng siêu thực táo bạo"
    ],
    "correctIndex": 3,
    "hint": "Những hình ảnh như 'sông trăng', 'chở trăng', 'áo em trắng quá nhìn không ra' mang màu sắc gì?",
    "explanation": "Hàn Mặc Tử đưa vào thơ những hình ảnh vừa tinh khiết vừa huyền ảo, biến hóa không gian thực thành không gian tâm tưởng đầy ám ảnh."
  },
  {
    "id": "L11_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đây thôn Vĩ Dạ (Hàn Mặc Tử) - Bức tranh Huế và nỗi niềm cô đơn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị nhân bản sâu sắc đằng sau bài thơ 'Đây thôn Vĩ Dạ' là gì?",
    "options": [
      "Lời khuyên con người nên sống ẩn dật giữa thiên nhiên để tránh xa thị phi",
      "Thái độ phủ nhận giá trị của tình yêu trong cuộc sống",
      "Sự ca ngợi vẻ đẹp sang trọng của giới quý tộc kinh thành Huế",
      "Tình yêu thiên nhiên, quê hương và khát vọng sống, khát vọng giao cảm với con người của một tâm hồn bất hạnh"
    ],
    "correctIndex": 3,
    "hint": "Hoàn cảnh sáng tác: Hàn Mặc Tử viết bài thơ khi đang phải chịu nỗi đau bệnh tật hiểm nghèo.",
    "explanation": "Dù bị bệnh tật giam cầm trong cô độc, trái tim Hàn Mặc Tử vẫn hướng về vẻ đẹp trần thế và khao khát tình người cháy bỏng."
  },
  {
    "id": "L11_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Nguyệt cầm' của Xuân Diệu được in trong tập thơ nào (1945)?",
    "options": [
      "Thơ thơ",
      "Dưới sao vàng",
      "Gửi hương cho gió",
      "Hồn tôi đôi cánh"
    ],
    "correctIndex": 2,
    "hint": "Tập thơ thứ hai của Xuân Diệu trước Cách mạng tháng Tám.",
    "explanation": "'Nguyệt cầm' (tiếng đàn dưới trăng) là kiệt tác tượng trưng trong tập 'Gửi hương cho gió' (1945) của Xuân Diệu."
  },
  {
    "id": "L11_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ý nghĩa của nhan đề 'Nguyệt cầm' (Xuân Diệu) và cảm hứng chủ đạo của bài thơ là gì?",
    "options": [
      "Cuộc thi đấu âm nhạc của các nghệ nhân cung đình xưa",
      "Đàn dưới ánh trăng — diễn tả sự giao hòa kì diệu giữa ánh trăng và tiếng đàn cùng nỗi sầu cô đơn lạnh lẽo",
      "Niềm vui náo nhiệt của lễ hội mùa thu vùng đồng bằng",
      "Cây đàn bị đánh rơi xuống mặt hồ vào đêm rằm"
    ],
    "correctIndex": 1,
    "hint": "'Nguyệt' là trăng, 'cầm' là đàn.",
    "explanation": "'Nguyệt cầm' không chỉ là đàn trăng mà còn là bản hòa tấu của ánh sáng, âm thanh và nỗi buồn tê tái thấm vào vũ trụ."
  },
  {
    "id": "L11_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Chiều xuân' của nữ sĩ Anh Thơ (rút từ tập 'Bức tranh quê', 1941) miêu tả khung cảnh nào?",
    "options": [
      "Cảnh phố thị đông đúc người qua lại trong ngày Tết Nguyên đán",
      "Bức tranh làng quê Bắc Bộ vào một buổi chiều mưa xuân êm ả, vắng lặng mà giàu sức sống ngầm",
      "Cảnh biển cả dữ dội trong cơn dông bão đầu mùa",
      "Cảnh núi rừng Tây Bắc hoang sơ với tiếng suối reo ầm ĩ"
    ],
    "correctIndex": 1,
    "hint": "Nhớ các hình ảnh: 'Mưa đổ bụi êm êm trên bến vắng / Đò biếng lười nằm mặc nước sông trôi...'.",
    "explanation": "Anh Thơ khắc họa bức tranh chiều xuân đồng bằng Bắc Bộ thanh bình, tĩnh lặng với bến vắng, quán tranh, đường đê và đồng lúa."
  },
  {
    "id": "L11_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Trăng nhập vào dây cung nguyệt lạnh / Trăng thương, trăng nhớ, hỡi trăng ngần' trong 'Nguyệt cầm' sử dụng nghệ thuật gì?",
    "options": [
      "Sử dụng điển cố lịch sử Trung Hoa",
      "Đối ngẫu chặt chẽ theo luật thơ Đường",
      "Tương giao (chuyển đổi cảm giác) kết hợp với nhân hóa và điệp từ 'trăng'",
      "Chơi chữ và nói quá theo phong cách trào phúng"
    ],
    "correctIndex": 2,
    "hint": "Ánh trăng (thị giác) 'nhập vào' dây đàn (âm thanh, xúc giác) và biết 'thương', biết 'nhớ'.",
    "explanation": "Xuân Diệu hòa trộn ánh sáng và âm thanh thành một thực thể có linh hồn, gợi cảm giác lạnh lẽo, mộng ảo và xót xa."
  },
  {
    "id": "L11_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'Thu lạnh càng thêm nguyệt tỏ ngời / Đàn ghê như nước, lạnh, trời ơi!' trong 'Nguyệt cầm' tạo ấn tượng nghệ thuật gì?",
    "options": [
      "Cảnh tượng một trận lũ lụt lớn nhấn chìm cả làng quê",
      "Lời khen ngợi chất lượng gỗ làm cây đàn rất bền",
      "Cảm giác lạnh buốt, run rẩy thấm từ âm thanh tiếng đàn sang không gian trời đất và lòng người",
      "Sự sung sướng tột độ khi thưởng thức bản nhạc vui tươi"
    ],
    "correctIndex": 2,
    "hint": "Xuân Diệu so sánh tiếng đàn 'ghê như nước' và thốt lên 'lạnh, trời ơi!'.",
    "explanation": "Sự kết hợp thị giác - thính giác - xúc giác đẩy nỗi cô đơn lạnh lẽo lên thành cảm giác rùng mình, tê buốt trước vũ trụ."
  },
  {
    "id": "L11_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài 'Chiều xuân' của Anh Thơ, các chi tiết 'Đò biếng lười nằm mặc nước sông trôi', 'Quán tranh đứng im lìm trong vắng lặng', 'Con trâu đứng vờ dim hai mắt ngủ' thể hiện nhịp sống như thế nào?",
    "options": [
      "Nhịp sống chậm rãi, êm đềm, tĩnh lặng đến mức như ngừng trôi của làng quê xưa",
      "Nhịp sống khẩn trương, hối hả của công cuộc lao động mùa vụ",
      "Không khí căng thẳng, lo âu trước giờ ra trận",
      "Sự hoang tàn, đổ nát do thiên tai tàn phá"
    ],
    "correctIndex": 0,
    "hint": "Chú ý các từ ngữ: 'biếng lười', 'im lìm', 'vắng lặng', 'vờ dim hai mắt ngủ'.",
    "explanation": "Bằng ngòi bút chấm phá tinh tế và nhân hóa nhẹ nhàng, Anh Thơ tái hiện đúng cái hồn tĩnh tại, êm ả của chiều xuân thôn dã."
  },
  {
    "id": "L11_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên nền tĩnh lặng của bức tranh 'Chiều xuân', sự sống cựa quậy ở khổ cuối hiện lên qua những chi tiết nào?",
    "options": [
      "Đám trẻ con hò reo thả diều trên bãi cỏ rộng",
      "Tiếng trống hội làng vang dội khắp một vùng",
      "Đàn sáo đen sà xuống mổ vu vơ, cánh bướm rập rờn trôi theo gió và cô gái yếm thắm cuốc cào cỏ ruộng",
      "Tiếng còi tàu hỏa rền vang và đoàn xe cơ giới chạy qua đường đê"
    ],
    "correctIndex": 2,
    "hint": "Chú ý màu sắc 'yếm thắm' và chuyển động nhẹ nhàng của sinh vật.",
    "explanation": "Chấm phá một chút sắc thắm của cô gái làm cỏ ruộng và cánh bướm rập rờn giúp bức tranh quê không bị chết lặng mà vẫn ấm áp sức xuân."
  },
  {
    "id": "L11_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh cách cảm nhận thiên nhiên trong 'Nguyệt cầm' (Xuân Diệu) và 'Chiều xuân' (Anh Thơ) cho thấy điểm khác biệt nào?",
    "options": [
      "Cả hai tác phẩm đều mang giọng điệu châm biếm, đả kích xã hội",
      "Xuân Diệu cảm nhận thiên nhiên bằng sự tương giao giác quan huyền ảo, nồng nàn; Anh Thơ quan sát tỉ mỉ, tinh tế như bức tranh thủy mặc đồng quê",
      "Xuân Diệu dùng thể thơ 5 chữ; Anh Thơ dùng thể thơ lục bát",
      "Xuân Diệu chỉ tả cảnh ban ngày; Anh Thơ chỉ tả cảnh ban đêm"
    ],
    "correctIndex": 1,
    "hint": "Một bên là 'nhạc điệu tượng trưng' đầy ám ảnh, một bên là 'thi trung hữu họa' bình dị.",
    "explanation": "Sự đối chiếu này cho thấy sự đa dạng của phong trào Thơ Mới: từ thơ tượng trưng giàu nhạc tính của Xuân Diệu đến thơ tả cảnh quê tinh tế của Anh Thơ."
  },
  {
    "id": "L11_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhạc điệu trong bài thơ 'Nguyệt cầm' được Xuân Diệu tạo nên chủ yếu bằng những phương tiện nào?",
    "options": [
      "Lặp lại một câu thơ duy nhất ở tất cả các khổ",
      "Sử dụng hoàn toàn thanh trắc để tạo âm hưởng gập ghềnh, trúc trắc",
      "Hệ thống thanh bằng - trắc hài hòa, điệp âm, điệp từ ('trăng', 'nước', 'lạnh') và nghệ thuật liên tưởng âm thanh - ánh sáng",
      "Kể lại các nốt nhạc theo kí âm phương Tây"
    ],
    "correctIndex": 2,
    "hint": "Đọc thành tiếng hai câu: 'Long lanh tiếng sỏi vang vang hận / Trăng nhớ Tầm Dương, nhạc nhớ người'.",
    "explanation": "Xuân Diệu phối hợp tài tình các từ láy tượng thanh, thanh điệu trầm bổng và sự lặp lại các âm tiết giàu nhạc tính để biến bài thơ thành bản đàn."
  },
  {
    "id": "L11_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyệt cầm (Xuân Diệu) & Chiều xuân (Anh Thơ) - Nhạc điệu Thơ Mới",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đóng góp của các nữ sĩ như Anh Thơ trong phong trào Thơ Mới là gì?",
    "options": [
      "Góp phần làm phong phú Thơ Mới bằng những bức tranh đồng quê chân thực, dung dị, giàu nữ tính và tinh tế",
      "Sáng tác các trường ca sử thi đồ sộ về đề tài chiến tranh",
      "Chỉ viết thơ trào phúng đả kích thói hư tật xấu",
      "Khởi xướng trường phái thơ siêu thực phương Tây tại Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Nhớ tên tập thơ nổi tiếng của Anh Thơ: 'Bức tranh quê'.",
    "explanation": "Anh Thơ cùng với Vân Đài, Mộng Tuyết, Hằng Phương đã mang đến cho Thơ Mới góc nhìn tinh tế, đằm thắm về cảnh sắc và đời sống thôn quê Việt Nam."
  },
  {
    "id": "L11_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Tống biệt hành' của Thâm Tâm viết về đề tài gì?",
    "options": [
      "Nỗi buồn của người lính thú thời phong kiến bị bắt đi đồn xa",
      "Cuộc tiễn đưa người tráng sĩ ra đi vì lí tưởng lớn, mang âm hưởng bi tráng và khí phách hào hùng",
      "Lễ tiễn đưa các sĩ tử lên kinh đô dự thi Hội",
      "Cuộc chia tay êm đềm của đôi bạn thân sau kì nghỉ hè"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hình ảnh 'Đưa người, ta không đưa qua sông / Sao có tiếng sóng ở trong lòng?'.",
    "explanation": "'Tống biệt hành' khắc họa hình tượng người ra đi mang chí lớn trong không khí chia li đầy kiêu hãnh nhưng cũng thấm đẫm lưu luyến."
  },
  {
    "id": "L11_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Từ ấy' của Tố Hữu được sáng tác vào tháng 7 năm 1938 nhân sự kiện trọng đại nào trong cuộc đời nhà thơ?",
    "options": [
      "Cách mạng tháng Tám năm 1945 giành thắng lợi hoàn toàn",
      "Tác giả được trả tự do sau những năm tháng bị giam cầm ở nhà lao",
      "Tác giả đỗ thủ khoa kì thi Tú tài toàn phần tại Huế",
      "Tác giả vinh dự được kết nạp vào Đảng Cộng sản Đông Dương"
    ],
    "correctIndex": 3,
    "hint": "Sự kiện được ví như 'nắng hạ' bừng sáng trong tâm hồn người thanh niên 18 tuổi.",
    "explanation": "Tháng 7/1938, Tố Hữu được kết nạp vào Đảng; niềm vui sướng, tự hào đó kết tinh thành bài thơ tuyên ngôn 'Từ ấy'."
  },
  {
    "id": "L11_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong khổ thơ mở đầu 'Từ ấy': 'Từ ấy trong tôi bừng nắng hạ / Mặt trời chân lí chói qua tim', hình ảnh 'mặt trời chân lí' ẩn dụ cho điều gì?",
    "options": [
      "Ánh nắng gay gắt của mùa hè miền Trung gây khó khăn cho đời sống",
      "Lí tưởng cách mạng của Đảng (chủ nghĩa Mác - Lênin) chiếu rọi, soi đường cho tâm hồn nhà thơ",
      "Vẻ đẹp rực rỡ của thiên nhiên buổi bình minh trên quê hương",
      "Sự nổi tiếng và danh vọng trong sự nghiệp văn chương"
    ],
    "correctIndex": 1,
    "hint": "Động từ 'bừng', 'chói' cho thấy sức mạnh chiếu sáng và cảm hóa tức thì của lí tưởng.",
    "explanation": "'Mặt trời chân lí' là ẩn dụ nghệ thuật đặc sắc chỉ lí tưởng cộng sản, đem lại nguồn sáng ấm áp và sức sống mới cho tâm hồn Tố Hữu."
  },
  {
    "id": "L11_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu đầu 'Đưa người, ta không đưa qua sông / Sao có tiếng sóng ở trong lòng?' trong 'Tống biệt hành' sử dụng nghệ thuật gì?",
    "options": [
      "Sử dụng câu trần thuật đơn giản để liệt kê sự việc",
      "Nghệ thuật tả thực cảnh sóng gió dữ dội trên dòng sông Hồng",
      "Nghệ thuật đối lập nghịch lí giữa ngoại cảnh (không qua sông) và nội tâm (sóng dậy trong lòng) qua câu hỏi tu từ",
      "Nghệ thuật phóng đại nhằm gây cười châm biếm"
    ],
    "correctIndex": 2,
    "hint": "Không có sông thực nhưng lại có 'tiếng sóng ở trong lòng' — sóng của tâm trạng nào?",
    "explanation": "'Tiếng sóng ở trong lòng' ẩn dụ cho nỗi xúc động, xao xuyến, nghẹn ngào dâng trào của người ở lại khi tiễn người ra đi."
  },
  {
    "id": "L11_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lí giải về sự quyết tâm của người ra đi trong 'Tống biệt hành': 'Li khách! Li khách! Con đường nhỏ / Chí lớn chưa về bàn tay không / Thì không bao giờ nói trở lại!', ta thấy nhân vật mang vẻ đẹp gì?",
    "options": [
      "Sự liều lĩnh mù quáng, bất chấp hậu quả",
      "Thái độ thù hận, cắt đứt mọi tình cảm với gia đình và mẹ già",
      "Khí phách kiên định, dứt khoát, coi trọng sự nghiệp lớn hơn tình cảm riêng tư",
      "Sự chán nản, bỏ nhà đi lang thang không mục đích"
    ],
    "correctIndex": 2,
    "hint": "Chí lớn chưa thành thì nhất quyết không quay về với 'bàn tay không'.",
    "explanation": "Người ra đi mang phong thái tráng sĩ cổ điển kết hợp tâm trạng thời đại mới: dẫu trong lòng vẫn nặng tình mẹ hiền, chị gái nhưng vẫn dứt áo ra đi."
  },
  {
    "id": "L11_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ thứ hai của 'Từ ấy': 'Tôi buộc lòng tôi với mọi người / Để tình trang trải với trăm nơi / Để hồn tôi với bao hồn khổ / Gần gũi nhau thêm mạnh khối đời', nhà thơ đã xác định lẽ sống nào?",
    "options": [
      "Gắn bó cái 'tôi' cá nhân với cái 'ta' chung của quần chúng nhân dân lao khổ",
      "Chỉ kết giao với những người có cùng địa vị trí thức tiểu tư sản",
      "Tách biệt cái 'tôi' cá nhân để giữ sự thanh cao, thuần khiết của nghệ sĩ",
      "Từ bỏ quê hương để đi du lịch khắp trăm nơi trên thế giới"
    ],
    "correctIndex": 0,
    "hint": "Chú ý các động từ 'buộc lòng', 'trang trải' và hình ảnh 'khối đời'.",
    "explanation": "Tố Hữu tự nguyện hòa nhập cái tôi nhỏ bé vào đại gia đình quần chúng cần lao, tạo nên sức mạnh đoàn kết ('khối đời')."
  },
  {
    "id": "L11_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở khổ thơ cuối 'Từ ấy', tác giả tự nhận mình là 'con của vạn nhà', 'em của vạn kiếp phôi pha', 'anh của vạn đầu em nhỏ' nhằm khẳng định điều gì?",
    "options": [
      "Mong muốn được nhận làm con nuôi của nhiều gia đình giàu có",
      "Hoàn cảnh gia đình tác giả có rất nhiều anh chị em đông đúc",
      "Sự tự hào về dòng dõi gia thế danh giá của bản thân",
      "Tình cảm gia đình rộng lớn, ruột thịt đối với tất cả những kiếp người nghèo khổ, bất hạnh"
    ],
    "correctIndex": 3,
    "hint": "Số từ ước lệ 'vạn' lặp lại ba lần đi cùng các danh từ thân tộc (con, em, anh).",
    "explanation": "Nhà thơ vượt qua tình cảm giai cấp tiểu tư sản chật hẹp để tìm thấy tình cảm ruột thịt thiêng liêng với toàn thể nhân dân lao khổ."
  },
  {
    "id": "L11_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh cái 'tôi' trong 'Tống biệt hành' (Thâm Tâm) và 'Từ ấy' (Tố Hữu) cho thấy sự khác biệt cơ bản nào?",
    "options": [
      "Thâm Tâm hoàn toàn không có tình cảm gia đình; Tố Hữu chỉ viết về tình yêu đôi lứa",
      "Cả hai bài thơ đều mang nỗi buồn tuyệt vọng, bế tắc trước cuộc đời",
      "Thâm Tâm viết theo thể thơ lục bát; Tố Hữu viết theo thể thơ tự do",
      "Thâm Tâm mang cái tôi bi tráng, cô đơn trên con đường tìm lí tưởng chưa rõ hình hài; Tố Hữu mang cái tôi hân hoan, tìm thấy ánh sáng lí tưởng cách mạng rõ ràng"
    ],
    "correctIndex": 3,
    "hint": "Đặt hai bài thơ trong bối cảnh tâm trạng thanh niên trí thức giai đoạn 1938 - 1940.",
    "explanation": "Dù cùng viết về người thanh niên lên đường, Thâm Tâm vẫn nặng nỗi buồn li biệt kiểu tráng sĩ xưa, còn Tố Hữu bừng lên niềm tin và sức mạnh tập thể mới."
  },
  {
    "id": "L11_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự chuyển đổi cảm xúc qua ba khổ thơ của 'Từ ấy' diễn ra theo trình tự logic nào?",
    "options": [
      "Nỗi buồn cô đơn (khổ 1) -> Sự tức giận bất mãn (khổ 2) -> Thái độ buông xuôi (khổ 3)",
      "Niềm vui sướng khi bắt gặp lí tưởng (khổ 1) -> Nhận thức mới về lẽ sống gắn bó với nhân dân (khổ 2) -> Sự chuyển biến sâu sắc trong tình cảm ruột thịt (khổ 3)",
      "Miêu tả cảnh thiên nhiên mùa hạ (khổ 1) -> Cảnh mùa thu (khổ 2) -> Cảnh mùa đông (khổ 3)",
      "Kể lại tuổi thơ (khổ 1) -> Quá trình học tập (khổ 2) -> Ngày trở về quê hương (khổ 3)"
    ],
    "correctIndex": 1,
    "hint": "Từ nhận thức lí tưởng đến hành động gắn kết và tình cảm hóa.",
    "explanation": "Mạch thơ chặt chẽ đi từ ánh sáng chân lí làm bừng tỉnh tâm hồn, dẫn tới ý thức tự nguyện hòa nhập và tình yêu thương giai cấp sâu nặng."
  },
  {
    "id": "L11_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tống biệt hành (Thâm Tâm) & Từ ấy (Tố Hữu)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vị trí của bài thơ 'Từ ấy' trong sự nghiệp sáng tác của Tố Hữu và văn học Việt Nam hiện đại là gì?",
    "options": [
      "Là khúc hát ru dân gian được sưu tầm ở vùng đồng bằng sông Cửu Long",
      "Là tác phẩm cuối cùng khép lại sự nghiệp thơ ca của Tố Hữu",
      "Là tuyên ngôn nghệ thuật và lẽ sống của người chiến sĩ cách mạng, đánh dấu bước chuyển từ cái tôi cô đơn sang cái ta cộng đồng",
      "Là bài thơ tiêu biểu cho khuynh hướng thơ tượng trưng siêu thực phương Tây"
    ],
    "correctIndex": 2,
    "hint": "Đây là bài thơ mở đầu phần 'Máu lửa' trong tập thơ đầu tay 'Từ ấy'.",
    "explanation": "'Từ ấy' là mốc son mở đầu dòng thơ ca cách mạng hiện đại, nơi cái tôi trữ tình hòa quyện máu thịt với lí tưởng Đảng và nhân dân."
  },
  {
    "id": "L11_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai bài thơ 'Chiều tối' (Mộ) và 'Lai Tân' của Hồ Chí Minh được trích từ tập thơ nào?",
    "options": [
      "Nhật ký ở rừng",
      "Việt Bắc",
      "Thơ Hồ Chí Minh (1945 - 1969)",
      "Nhật ký trong tù (Ngục trung nhật ký)"
    ],
    "correctIndex": 3,
    "hint": "Tập thơ gồm 133 bài thơ chữ Hán viết trong thời gian Bác bị chính quyền Tưởng Giới Thạch giam giữ (1942 - 1943).",
    "explanation": "'Chiều tối' và 'Lai Tân' thuộc tập 'Nhật ký trong tù' viết bằng chữ Hán trong những ngày bị giải qua các nhà lao tỉnh Quảng Tây."
  },
  {
    "id": "L11_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Chiều tối' (Mộ) được sáng tác theo thể thơ nào?",
    "options": [
      "Ngũ ngôn tứ tuyệt",
      "Thất ngôn tứ tuyệt Đường luật",
      "Thất ngôn bát cú Đường luật",
      "Lục bát"
    ],
    "correctIndex": 1,
    "hint": "Bài thơ gồm 4 câu, mỗi câu 7 chữ Hán.",
    "explanation": "'Chiều tối' viết theo thể thất ngôn tứ tuyệt Đường luật chuẩn mực, hàm súc, ý tại ngôn ngoại."
  },
  {
    "id": "L11_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu đầu bài 'Chiều tối': 'Quyện điểu quy lâm tầm túc thụ / Cô vân mạn mạn độ thiên không' (Chim mỏi về rừng tìm chốn ngủ / Chòm mây trôi nhẹ giữa tầng không) miêu tả cảnh vật lúc nào?",
    "options": [
      "Buổi bình minh rực rỡ trên biển cả",
      "Đêm khuya thanh vắng dưới ánh trăng rằm",
      "Buổi chiều muộn nơi núi rừng hoang vắng",
      "Buổi trưa hè nắng gắt ở vùng đồng bằng"
    ],
    "correctIndex": 2,
    "hint": "Chim bay về rừng tìm cây ngủ, chòm mây lẻ loi trôi chậm trên bầu trời.",
    "explanation": "Bằng vài nét chấm phá cổ điển, Bác gợi ra không gian núi rừng chiều tà tĩnh lặng, mang nét buồn nhẹ nhưng vẫn ung dung tự tại."
  },
  {
    "id": "L11_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu cuối bài 'Chiều tối': 'Sơn thôn thiếu nữ ma bao túc / Bao túc ma hoàn, lô dĩ hồng' (Cô em xóm núi xay ngô tối / Xay hết, lò than đã rực hồng), từ nào được xem là 'nhãn tự' (chữ thần) của toàn bài?",
    "options": [
      "Chữ 'nhẹ' ở câu thứ hai",
      "Chữ 'hồng' ở cuối câu thứ tư",
      "Chữ 'mỏi' ở câu thứ nhất",
      "Chữ 'tối' ở cuối câu thứ ba"
    ],
    "correctIndex": 1,
    "hint": "Chữ này làm bừng sáng toàn bộ bức tranh chiều tối và xua tan cái lạnh lẽo, mệt nhọc.",
    "explanation": "Chữ 'hồng' tạo sự vận động mạnh mẽ từ tối sang sáng, từ lạnh lẽo sang ấm áp, thể hiện tinh thần lạc quan của người chiến sĩ cách mạng."
  },
  {
    "id": "L11_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'cô em xóm núi xay ngô tối' trong 'Chiều tối' thể hiện phẩm chất nào ở tâm hồn Hồ Chí Minh?",
    "options": [
      "Mong muốn được ở lại xóm núi làm nghề xay ngô sinh sống",
      "Tình yêu thương, sự đồng cảm sâu sắc với cuộc sống lao động bình dị của nhân dân dù bản thân đang bị đọa đày",
      "Thái độ thờ ơ trước nỗi vất vả của người phụ nữ lao động",
      "Sự ngạc nhiên vì chưa từng thấy người dân miền núi xay ngô bao giờ"
    ],
    "correctIndex": 1,
    "hint": "Đang là người tù bị giải đi đầy nhọc nhằn nhưng ánh mắt Bác lại hướng về ai?",
    "explanation": "Bác quên đi nỗi khổ tù đày của bản thân để rung động trước vẻ đẹp khỏe khoắn của người lao động và ấm lòng khi thấy ánh lửa hồng."
  },
  {
    "id": "L11_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "application",
    "difficulty": "medium",
    "question": "Bài thơ 'Lai Tân' phê phán trực tiếp thực trạng gì ở nhà tù và xã hội Quốc dân đảng Trung Quốc lúc bấy giờ?",
    "options": [
      "Sự thiếu thốn lương thực thực phẩm do thiên tai hạn hán kéo dài",
      "Sự thối nát, vô trách nhiệm, tham nhũng của bộ máy quan lại từ ban trưởng, cảnh trưởng đến huyện trưởng",
      "Sự xâm lăng tàn bạo của quân đội phát xít Nhật",
      "Trình độ văn hóa lạc hậu của người dân thị trấn Lai Tân"
    ],
    "correctIndex": 1,
    "hint": "Ban trưởng đánh bạc, cảnh trưởng ăn hối lộ, huyện trưởng chong đèn làm việc... nhưng việc gì?",
    "explanation": "Ba câu đầu phơi bày chân dung các quan chức: kẻ đánh bạc, kẻ ăn tiền phạm nhân, kẻ hút thuốc phiện (chong đèn làm việc công)."
  },
  {
    "id": "L11_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu kết bài 'Lai Tân': 'Thiên hạ thái bình!' (Trời đất Lai Tân vẫn thái bình!) sử dụng thủ pháp nghệ thuật nào?",
    "options": [
      "Ẩn dụ cho khát vọng hòa bình trên toàn thế giới",
      "Nói mỉa (trào phúng, châm biếm sâu cay) tạo tiếng cười phê phán thấm thía",
      "Ca ngợi chân thành sự bình yên, thịnh vượng của huyện Lai Tân",
      "Nói quá để phóng đại công lao trị vì của huyện trưởng"
    ],
    "correctIndex": 1,
    "hint": "Quan lại đều thối nát như vậy mà kết luận lại là 'thái bình' — đây là lối nói ngược nghĩa.",
    "explanation": "Câu kết tưởng như lời khen khách quan nhưng thực chất là cú đấm trào phúng sắc lạnh: khi mọi cái xấu trở thành bình thường thì xã hội ấy đã mục nát tận gốc."
  },
  {
    "id": "L11_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự vận động trong bài thơ 'Chiều tối' diễn ra theo những phương diện nào?",
    "options": [
      "Vận động từ niềm vui sang nỗi buồn bi quan, tuyệt vọng",
      "Vận động của thời gian (chiều sang tối), của không gian (núi rừng hoang vắng về xóm núi ấm áp) và của tâm trạng (hướng về sự sống, ánh sáng)",
      "Chỉ là sự vận động đơn thuần của thời tiết từ nắng sang mưa",
      "Không có sự vận động nào, toàn bài là bức tranh tĩnh vật"
    ],
    "correctIndex": 1,
    "hint": "Quy luật vận động quen thuộc trong thơ Hồ Chí Minh: luôn hướng về ánh sáng và tương lai.",
    "explanation": "Cấu trúc 'từ bóng tối đến ánh sáng' trong 'Chiều tối' phản ánh bản lĩnh kiên cường và tinh thần lạc quan cách mạng của Hồ Chí Minh."
  },
  {
    "id": "L11_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai chữ 'chất thép' và 'chất tình' trong tập thơ 'Nhật ký trong tù' được thể hiện qua 'Chiều tối' như thế nào?",
    "options": [
      "Chất thép là việc miêu tả chi tiết các loại vũ khí sắt thép; chất tình là nỗi nhớ gia đình riêng tư",
      "Chỉ có chất tình trong thơ tả cảnh, không hề có chất thép",
      "Chất thép là giọng điệu quát mắng kẻ thù gay gắt",
      "Chất tình là sự rung động tinh tế trước thiên nhiên và con người lao động; chất thép là bản lĩnh ung dung, vượt lên hoàn cảnh tù đày để hướng về ánh sáng"
    ],
    "correctIndex": 3,
    "hint": "Nhà thơ Hoàng Trung Thông từng viết: 'Vần thơ của Bác vần thơ thép / Mà vẫn mênh mông bát ngát tình'.",
    "explanation": "Sự hòa quyện giữa tâm hồn nghệ sĩ nhạy cảm (tình) và ý chí cách mạng kiên định, lạc quan (thép) tạo nên phong cách thơ Hồ Chí Minh."
  },
  {
    "id": "L11_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chiều tối & Lai Tân (Hồ Chí Minh) - Nhật ký trong tù",
    "category": "exam",
    "difficulty": "hard",
    "question": "Qua 'Chiều tối' và 'Lai Tân', nhận xét nào khái quát đúng nhất về sự đa dạng trong phong cách thơ Hồ Chí Minh?",
    "options": [
      "Vừa cổ điển trang nhã, giàu tình yêu thiên nhiên con người, vừa hiện đại sắc sảo với tiếng cười trào phúng chiến đấu",
      "Hoàn toàn tuân theo lối viết bi lụy của văn học lãng mạn đương thời",
      "Thiên về triết lí trừu tượng, tách rời hoàn toàn thực tế đời sống",
      "Chỉ sử dụng ngôn ngữ khẩu ngữ dân gian, không dùng điển cố hay thể thơ Đường"
    ],
    "correctIndex": 0,
    "hint": "So sánh vẻ đẹp trữ tình của 'Chiều tối' và giọng điệu châm biếm của 'Lai Tân'.",
    "explanation": "'Nhật ký trong tù' cho thấy tài năng đa dạng của Hồ Chí Minh: từ tứ thơ Đường thanh tao, sâu lắng đến bút pháp châm biếm sắc bén."
  },
  {
    "id": "L11_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Tức nước vỡ bờ' (trích tiểu thuyết 'Tắt đèn' của Ngô Tất Tố) kể về cuộc đối đầu trực diện giữa những nhân vật nào?",
    "options": [
      "Chị Dậu với Nghị Quế và mụ Nghị",
      "Chị Dậu với cai lệ và người nhà lí trưởng",
      "Cái Tí với bà hàng xóm",
      "Anh Dậu với bá hộ và quan huyện"
    ],
    "correctIndex": 1,
    "hint": "Nhân vật phản diện hung hãn xông vào nhà đòi trói anh Dậu đang ốm để thúc sưu.",
    "explanation": "Đoạn trích khắc họa sức phản kháng mãnh liệt của chị Dậu trước sự tàn bạo của tên cai lệ và người nhà lí trưởng."
  },
  {
    "id": "L11_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm 'Bước đường cùng' (1938) là tiểu thuyết hiện thực phê phán xuất sắc của nhà văn nào?",
    "options": [
      "Vũ Trọng Phụng",
      "Nam Cao",
      "Ngô Tất Tố",
      "Nguyễn Công Hoan"
    ],
    "correctIndex": 3,
    "hint": "Tác giả nổi tiếng với những truyện ngắn châm biếm và tiểu thuyết viết về nông dân như anh Pha.",
    "explanation": "Nguyễn Công Hoan là tác giả của 'Bước đường cùng' — tác phẩm tố cáo thủ đoạn bóc lột tàn nhẫn của địa chủ Nghị Lại đối với nông dân anh Pha."
  },
  {
    "id": "L11_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đoạn trích 'Tức nước vỡ bờ', vì sao chị Dậu ban đầu phải nhẫn nhục van xin tên cai lệ?",
    "options": [
      "Vì gia đình chị Dậu thực sự có rất nhiều tiền nhưng cố tình giấu không nộp",
      "Vì chị thương chồng đang ốm nặng sắp chết, muốn xin khất sưu để giữ tính mạng cho anh Dậu",
      "Vì chị Dậu muốn chờ quan trên về giải quyết công bằng",
      "Vì chị Dậu là người nhút nhát, sợ hãi trước mọi thế lực"
    ],
    "correctIndex": 1,
    "hint": "Anh Dậu vừa bị đánh trói ngoài đình về, uống bát cháo chưa kịp tỉnh thì bọn tay sai lại kéo tới.",
    "explanation": "Chị Dậu nhẫn nhịn gọi 'ông - cháu' để cầu xin lòng thương hại cho người chồng thập tử nhất sinh."
  },
  {
    "id": "L11_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thay đổi cách xưng hô của chị Dậu với tên cai lệ từ 'cháu - ông' sang 'tôi - ông' rồi 'mày - bà' có ý nghĩa gì?",
    "options": [
      "Đánh dấu quá trình chuyển biến tâm lí từ nhẫn nhục chịu đựng sang phẫn nộ tột độ và vùng lên phản kháng",
      "Thể hiện sự thân thiết dần lên giữa chị Dậu và người nhà lí trưởng",
      "Do chị Dậu bị mất bình tĩnh vì quá đói khát",
      "Cho thấy chị Dậu là người thiếu văn hóa, hay thay đổi lời nói"
    ],
    "correctIndex": 0,
    "hint": "Khi tên cai lệ đánh vào ngực chị và sấn đến trói anh Dậu, giọt nước đã tràn li.",
    "explanation": "Mỗi bước thay đổi đại từ xưng hô là một nấc thang của sự căm phẫn, khẳng định vị thế ngang hàng rồi áp đảo kẻ thù của người phụ nữ nông dân."
  },
  {
    "id": "L11_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói nổi tiếng của chị Dậu: 'Chồng tôi đau ốm, ông không được phép hành hạ!' và 'Thà ngồi tù. Để cho chúng nó làm tình làm tội mãi thế, tôi không chịu được...' thể hiện điều gì?",
    "options": [
      "Ý thức phản kháng tự phát nhưng mạnh mẽ bảo vệ phẩm giá và người thân trước áp bức bất công",
      "Mong muốn được vào tù để có cơm ăn áo mặc miễn phí",
      "Thái độ coi thường pháp luật và trật tự làng xã một cách vô cớ",
      "Sự am hiểu sâu sắc về luật pháp của chính quyền thực dân Pháp"
    ],
    "correctIndex": 0,
    "hint": "Chị Dậu không chịu khuất phục dù biết đánh lại người nhà nước có thể bị tù tội.",
    "explanation": "Sức mạnh tình yêu thương chồng đã tiếp thêm cho người phụ nữ yếu đuối bản lĩnh quật khởi phi thường."
  },
  {
    "id": "L11_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Bước đường cùng' (Nguyễn Công Hoan), chi tiết anh Pha bị địa chủ Nghị Lại dùng mưu mô cho vay nặng lãi và cướp đoạt ruộng đất phản ánh quy luật gì?",
    "options": [
      "Quá trình bần cùng hóa, phá sản không lối thoát của người nông dân dưới ách cấu kết của địa chủ và thực dân",
      "Thói lười biếng, ham cờ bạc dẫn đến mất nhà mất cửa của người nông dân",
      "Sự công bằng của tòa án phong kiến trong việc giải quyết tranh chấp đất đai",
      "Sự phát triển thịnh vượng của kinh tế nông thôn nhờ tín dụng tư nhân"
    ],
    "correctIndex": 0,
    "hint": "Nhan đề 'Bước đường cùng' đã nói lên tình cảnh bế tắc của nhân vật anh Pha.",
    "explanation": "Nguyễn Công Hoan vạch trần bộ mặt tàn bạo, xảo quyệt của tầng lớp cường hào địa chủ đẩy người nông dân lương thiện vào bước đường cùng."
  },
  {
    "id": "L11_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm giống nhau trong bức tranh hiện thực nông thôn giữa 'Tắt đèn' (Ngô Tất Tố) và 'Bước đường cùng' (Nguyễn Công Hoan) là gì?",
    "options": [
      "Đều tố cáo sâu sắc chế độ sưu thuế, tô tức nặng nề và sự tàn ác của bọn địa chủ, tay sai đối với người nông dân",
      "Đều sử dụng bút pháp lãng mạn, mộng mơ để thi vị hóa cái nghèo",
      "Đều kết thúc bằng việc nhân vật chính được đổi đời nhờ trúng số độc đắc",
      "Đều viết về cuộc sống của tầng lớp tư sản thành thị"
    ],
    "correctIndex": 0,
    "hint": "Cả hai tác phẩm đều ra đời giai đoạn 1936 - 1939 trong dòng văn học hiện thực phê phán.",
    "explanation": "Hai kiệt tác cùng phơi bày cảnh đời khốn cùng của nông dân Việt Nam trước Cách mạng và dự báo quy luật 'tức nước vỡ bờ'."
  },
  {
    "id": "L11_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật xây dựng nhân vật của Ngô Tất Tố trong 'Tắt đèn' có ưu điểm nổi bật nào?",
    "options": [
      "Khắc họa tính cách nhân vật sinh động qua hành động, ngôn ngữ đối thoại sắc sảo và tình huống kịch tính",
      "Xây dựng nhân vật theo khuôn mẫu tĩnh tại, không có sự phát triển tâm lí",
      "Chỉ dùng lời bình luận dài dòng của tác giả thay cho hành động nhân vật",
      "Sử dụng nhiều yếu tố thần kì, ma quái để giải quyết xung đột"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cách Ngô Tất Tố miêu tả chị Dậu túm cổ tên cai lệ 'ấn dúi ra cửa' và quật ngã người nhà lí trưởng.",
    "explanation": "Ngô Tất Tố miêu tả nhân vật rất chân thực, góc cạnh, lời thoại tự nhiên đậm chất khẩu ngữ nông thôn Bắc Bộ."
  },
  {
    "id": "L11_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tên gọi tiểu thuyết 'Tắt đèn' mang ý nghĩa biểu tượng sâu sắc nào?",
    "options": [
      "Phản ánh tình trạng thiếu dầu hỏa thắp sáng tại các vùng quê",
      "Tượng trưng cho cuộc đời tối tăm, bế tắc không lối thoát của người nông dân trước Cách mạng (cụ thể là cảnh chị Dậu chạy ra giữa đêm tối như mực)",
      "Khuyên người dân nên tiết kiệm nhiên liệu vào ban đêm",
      "Báo hiệu giờ đi ngủ yên bình của người dân làng Đông Xá"
    ],
    "correctIndex": 1,
    "hint": "Nhớ hình ảnh kết thúc tác phẩm: chị Dậu vùng chạy ra ngoài trời tối đen như tiền đồ của chị.",
    "explanation": "'Tắt đèn' gợi lên bóng đêm dày đặc của chế độ thực dân phong kiến đè nặng lên số phận người phụ nữ nông dân nghèo khổ."
  },
  {
    "id": "L11_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Văn học hiện thực phê phán: Tắt đèn & Bước đường cùng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao văn học hiện thực phê phán giai đoạn 1930 - 1945 (như Tắt đèn, Chí Phèo, Bước đường cùng) lại có giá trị lịch sử và nhân đạo to lớn?",
    "options": [
      "Vì đã cung cấp những chỉ dẫn kĩ thuật canh tác nông nghiệp hiện đại",
      "Vì đã giúp người đọc giải trí bằng những câu chuyện hài hước nhẹ nhàng",
      "Vì đã phản ánh chân thực nỗi khổ của quần chúng lao khổ, vạch trần bản chất bất công của xã hội cũ và đặt ra yêu cầu bức thiết phải thay đổi xã hội",
      "Vì đã ca ngợi công lao khai hóa văn minh của chính quyền bảo hộ"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ về mối liên hệ giữa văn học hiện thực phê phán và khát vọng giải phóng dân tộc, giai cấp.",
    "explanation": "Văn học hiện thực phê phán là bản cáo trạng đanh thép chế độ cũ, đồng thời thức tỉnh lòng yêu thương con người và ý thức đấu tranh."
  },
  {
    "id": "L11_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm văn học nào đại diện tiêu biểu cho khuynh hướng lãng mạn trong văn xuôi Việt Nam giai đoạn 1930 - 1945?",
    "options": [
      "Nhóm Hàn Thuyên",
      "Nhóm Đông Dương tạp chí",
      "Nhóm Xuân Thu nhã tập",
      "Tự lực văn đoàn (Nhất Linh, Khái Hưng, Hoàng Đạo, Thạch Lam...)"
    ],
    "correctIndex": 3,
    "hint": "Thạch Lam là một thành viên xuất sắc của tổ chức văn học này.",
    "explanation": "Tự lực văn đoàn là tổ chức văn học có vai trò quan trọng trong việc hiện đại hóa tiểu thuyết, truyện ngắn lãng mạn Việt Nam."
  },
  {
    "id": "L11_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả nào được mệnh danh là 'nhà thơ của quê hương làng cảnh Việt Nam' với phong cách thơ chân thực, tinh tế trong phong trào Thơ Mới?",
    "options": [
      "Hàn Mặc Tử",
      "Nguyễn Bính (hoặc Anh Thơ)",
      "Chế Lan Viên",
      "Xuân Diệu"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hai gương mặt tiêu biểu gắn với hồn quê mộc mạc hoặc bức tranh quê.",
    "explanation": "Nguyễn Bính và Anh Thơ đều gắn bó sâu sắc với làng quê Bắc Bộ; trong đó Nguyễn Bính mang hồn quê ca dao, còn Anh Thơ nổi tiếng với tập 'Bức tranh quê'."
  },
  {
    "id": "L11_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các cặp tác giả - tác phẩm sau, cặp nào KHÔNG đúng?",
    "options": [
      "Huy Cận - Đây thôn Vĩ Dạ",
      "Thế Lữ - Nhớ rừng",
      "Ngô Tất Tố - Tắt đèn",
      "Xuân Diệu - Vội vàng"
    ],
    "correctIndex": 0,
    "hint": "Ai mới là tác giả của kiệt tác 'Đây thôn Vĩ Dạ'?",
    "explanation": "'Đây thôn Vĩ Dạ' là sáng tác nổi tiếng của Hàn Mặc Tử, không phải Huy Cận (tác giả 'Tràng giang')."
  },
  {
    "id": "L11_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau căn bản về cái tôi trữ tình giữa 'Vội vàng' (Xuân Diệu) và 'Tràng giang' (Huy Cận) là gì?",
    "options": [
      "Cái tôi Xuân Diệu hướng về quá khứ cổ xưa; cái tôi Huy Cận hướng về tương lai công nghiệp",
      "Cái tôi Xuân Diệu buồn bã tuyệt vọng; cái tôi Huy Cận vui tươi phấn khởi",
      "Cả hai nhà thơ đều tuyệt đối không bộc lộ cái tôi cá nhân trong thơ",
      "Cái tôi Xuân Diệu sôi nổi, khát khao giao cảm cuồng nhiệt với cuộc đời hiện tại; cái tôi Huy Cận trầm lắng, mang nỗi sầu vũ trụ và nỗi nhớ quê hương"
    ],
    "correctIndex": 3,
    "hint": "Nhớ phong cách riêng của hai người bạn thơ thân thiết này.",
    "explanation": "Xuân Diệu rạo rực sức sống trần thế, còn Huy Cận lắng sâu nỗi sầu nhân thế và tình quê man mác."
  },
  {
    "id": "L11_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm gặp gỡ về tư tưởng của các tác phẩm văn học hiện thực phê phán như 'Chí Phèo', 'Số đỏ', 'Tắt đèn' là gì?",
    "options": [
      "Đề cao lối sống Âu hóa rởm đời nơi thành thị",
      "Khuyên con người nên tìm sự an ủi trong thế giới mộng ảo",
      "Ca ngợi vẻ đẹp của tầng lớp địa chủ cường hào ở nông thôn",
      "Phơi bày thực trạng xã hội thực dân nửa phong kiến thối nát, bất công và bảo vệ phẩm giá con người"
    ],
    "correctIndex": 3,
    "hint": "Nhớ đặc trưng cốt lõi của chủ nghĩa hiện thực phê phán.",
    "explanation": "Các tác phẩm hiện thực phê phán đều dùng ngòi bút sắc lạnh bóc trần mặt trái xã hội đồng tiền và bênh vực những kiếp người bị áp bức."
  },
  {
    "id": "L11_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc hiểu một bài Thơ Mới (1932 - 1945), yếu tố hình thức nào cần đặc biệt chú ý để cảm nhận đúng nhạc điệu và cảm xúc?",
    "options": [
      "Quy tắc đối thanh, đối ý bắt buộc ở câu 3-4 và câu 5-6",
      "Cốt truyện lịch sử có mở đầu, cao trào và kết thúc rõ ràng",
      "Số lượng điển cố Hán học được trích dẫn từ Tứ thư Ngũ kinh",
      "Cách ngắt nhịp linh hoạt, vắt dòng, hệ thống từ láy, thanh điệu và các biện pháp tương giao cảm giác"
    ],
    "correctIndex": 3,
    "hint": "Thơ Mới đã thoát khỏi niêm luật gò bó của thơ Đường luật.",
    "explanation": "Thơ Mới sáng tạo rất nhiều ở cách ngắt nhịp tự do, câu thơ vắt dòng (như Xuân Diệu) và sự phối hợp âm thanh giàu nhạc tính."
  },
  {
    "id": "L11_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao giai đoạn 1930 - 1945 được xem là thời kì phát triển rực rỡ nhất của quá trình hiện đại hóa văn học Việt Nam?",
    "options": [
      "Vì đây là giai đoạn duy nhất không có sự kiểm duyệt báo chí của chính quyền",
      "Vì toàn bộ tác phẩm đều được viết bằng tiếng Pháp để xuất bản ở châu Âu",
      "Vì các nhà văn đều có cuộc sống vật chất vô cùng sung túc, giàu có",
      "Chỉ trong 15 năm, văn học chữ Quốc ngữ đã đổi mới toàn diện về thể loại, ngôn ngữ, tư duy nghệ thuật và xuất hiện hàng loạt đỉnh cao"
    ],
    "correctIndex": 3,
    "hint": "Xem xét sự nở rộ đồng thời của Thơ Mới, tiểu thuyết Tự lực văn đoàn, văn học hiện thực phê phán và thơ ca cách mạng.",
    "explanation": "Giai đoạn 1930 - 1945 hội tụ nhiều trào lưu văn học phong phú, đưa văn học Việt Nam hội nhập với văn học hiện đại thế giới."
  },
  {
    "id": "L11_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng về mối quan hệ giữa dòng văn học lãng mạn và dòng văn học hiện thực phê phán giai đoạn 1930 - 1945?",
    "options": [
      "Tuy khác nhau về phương pháp sáng tác nhưng cùng tồn tại song song, tác động qua lại và đều mang tinh thần nhân văn, yêu tiếng Việt",
      "Dòng văn học lãng mạn ra đời sau khi dòng văn học hiện thực đã kết thúc",
      "Cả hai dòng văn học đều chỉ phục vụ cho mục đích tuyên truyền chiến tranh",
      "Hai dòng văn học này hoàn toàn triệt tiêu lẫn nhau, không có bất kì điểm chung nào"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ như Thạch Lam vừa lãng mạn vừa giàu chất hiện thực, hay Nam Cao đi từ lãng mạn sang hiện thực.",
    "explanation": "Hai trào lưu tuy có những cuộc tranh luận ('Nghệ thuật vị nghệ thuật' và 'Nghệ thuật vị nhân sinh') nhưng cùng thúc đẩy văn học dân tộc phát triển."
  },
  {
    "id": "L11_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi so sánh hình tượng người nông dân trong 'Chí Phèo' (Nam Cao) và 'Tắt đèn' (Ngô Tất Tố), điểm khác biệt nổi bật là gì?",
    "options": [
      "Ngô Tất Tố tập trung vào bi kịch sưu thuế và sức phản kháng tự phát (chị Dậu); Nam Cao đi sâu vào bi kịch tha hóa nhân tính và khát vọng làm người (Chí Phèo)",
      "Chị Dậu là nhân vật phản diện còn Chí Phèo là anh hùng cách mạng",
      "Cả hai nhân vật đều có cuộc sống giàu sang vào cuối tác phẩm",
      "Ngô Tất Tố viết bằng thơ lục bát còn Nam Cao viết bằng kịch nói"
    ],
    "correctIndex": 0,
    "hint": "So sánh trọng tâm khai thác hiện thực của hai nhà văn.",
    "explanation": "Mỗi nhà văn có một phát hiện riêng sâu sắc: Ngô Tất Tố lên án sưu thuế và ngợi ca sức mạnh vùng lên; Nam Cao xót thương bi kịch bị tước đoạt nhân tính."
  },
  {
    "id": "L11_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2: Thơ Mới 1932 - 1945 & Văn học hiện thực",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đề thi học kì 1 môn Ngữ Văn 11, khi phân tích hai đoạn thơ cùng chủ đề thiên nhiên trong Thơ Mới (ví dụ 'Vội vàng' và 'Tràng giang'), hướng tiếp cận nào hiệu quả nhất?",
    "options": [
      "Chỉ đếm số lượng chữ cái và dấu câu trong mỗi đoạn thơ",
      "Khen bài này và chê bai hoàn toàn giá trị nghệ thuật của bài kia",
      "Phân tích nét đặc sắc riêng về hình ảnh, giọng điệu của từng đoạn, sau đó chỉ ra điểm tương đồng và khác biệt về cái tôi trữ tình",
      "Chỉ chép lại tiểu sử cuộc đời của hai nhà thơ mà không cần trích dẫn thơ"
    ],
    "correctIndex": 2,
    "hint": "Kĩ năng so sánh văn học: tìm điểm chung (cùng phong trào Thơ Mới) và nét độc đáo riêng (phong cách tác giả).",
    "explanation": "Cách làm bài so sánh chuẩn mực là phân tích sâu từng văn bản trên cơ sở bám sát ngôn từ, rồi đối chiếu để làm nổi bật phong cách cá nhân."
  },
  {
    "id": "L11_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm 'Chiếu cầu hiền' được Ngô Thì Nhậm viết thay cho vị vua nào vào khoảng năm 1788 - 1789?",
    "options": [
      "Vua Gia Long (Nguyễn Ánh)",
      "Vua Lý Công Uẩn (Lý Thái Tổ)",
      "Vua Lê Lợi (Lê Thái Tổ)",
      "Vua Quang Trung (Nguyễn Huệ)"
    ],
    "correctIndex": 3,
    "hint": "Đây là vị anh hùng áo vải triều Tây Sơn sau khi dẹp tan quân Thanh và khôi phục Bắc Hà.",
    "explanation": "Ngô Thì Nhậm vâng lệnh vua Quang Trung soạn 'Chiếu cầu hiền' để chiêu mộ các sĩ phu Bắc Hà ra giúp nước xây dựng triều đại mới."
  },
  {
    "id": "L11_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể loại 'Chiếu' trong văn học trung đại có chức năng và đặc điểm gì?",
    "options": [
      "Thơ trữ tình viết theo thể lục bát dùng để ngâm vịnh lúc nhàn rỗi",
      "Truyện kể dân gian lưu truyền bằng miệng trong các dịp lễ hội",
      "Bài văn tế đọc trong tang lễ để thương tiếc người đã khuất",
      "Văn bản hành chính - chính luận do vua ban bố để truyền đạt mệnh lệnh, chủ trương lớn tới thần dân, lời lẽ trang trọng, uy nghiêm"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại 'Chiếu dời đô' của Lý Công Uẩn đã học ở lớp 8.",
    "explanation": "'Chiếu' là thể văn nghị luận chính trị - xã hội thời phong kiến do nhà vua ban hành, đòi hỏi lập luận sắc bén, sức thuyết phục cao."
  },
  {
    "id": "L11_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích cốt lõi của 'Chiếu cầu hiền' là gì?",
    "options": [
      "Ra lệnh trừng phạt những quan lại cũ từng phục vụ cho triều đại nhà Lê",
      "Kêu gọi, thuyết phục các bậc hiền tài (nho sĩ Bắc Hà cũ) bỏ qua mặc cảm, ra gánh vác việc nước cùng triều Tây Sơn",
      "Tuyên bố chiến thắng giặc ngoại xâm và giải tán quân đội",
      "Thông báo việc dời kinh đô từ Phú Xuân ra Thăng Long"
    ],
    "correctIndex": 1,
    "hint": "'Cầu hiền' có nghĩa là tìm kiếm và mời gọi người hiền tài.",
    "explanation": "Triều Tây Sơn mới thành lập rất cần nhân tài trị nước, nên chiếu thư thể hiện thái độ cầu thị, trân trọng hiền tài."
  },
  {
    "id": "L11_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở phần mở đầu 'Chiếu cầu hiền', tác giả đã dẫn lời Khổng Tử và hình ảnh 'sao Bắc Thần' để khẳng định chân lí gì?",
    "options": [
      "Thiên văn học là môn khoa học quan trọng nhất của triều đình",
      "Chỉ có vua mới là ngôi sao sáng nhất, không cần đến sự giúp đỡ của bề tôi",
      "Người hiền tài sinh ra là để giúp đời, giúp nước; nếu giấu tài ở ẩn là trái với đạo lí của trời đất và thánh hiền",
      "Người hiền nên tìm nơi núi sâu rừng thẳm để tu hành, tránh xa chính sự"
    ],
    "correctIndex": 2,
    "hint": "'Từng nghe nói rằng: Người hiền xuất hiện ở đời, thì như ngôi sao sáng trên trời cao...'.",
    "explanation": "Ngô Thì Nhậm dùng chính kinh điển Nho gia để thuyết phục các nho sĩ: làm người hiền mà ở ẩn là phụ lòng trời và thánh hiền."
  },
  {
    "id": "L11_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "application",
    "difficulty": "medium",
    "question": "Tác giả đã chỉ ra thực trạng nào của các sĩ phu Bắc Hà khi triều Tây Sơn mới thiết lập?",
    "options": [
      "Nhiều người có tài nhưng né tránh, đi ở ẩn chốn núi rừng, hoặc ra làm quan nhưng giữ thái độ e dè, cầm chừng không dám nói thẳng",
      "Tất cả sĩ phu đều hăng hái tham gia bộ máy chính quyền mới ngay lập tức",
      "Họ không có đủ trình độ học vấn để đảm nhận công việc triều chính",
      "Các sĩ phu đồng loạt bỏ sang nước ngoài sinh sống"
    ],
    "correctIndex": 0,
    "hint": "Chiếu viết về những người 'đang lẩn trốn trong bụi rậm', 'nấp bóng nơi cửa Khổng sân Trình'.",
    "explanation": "Tác giả thấu hiểu tâm lí hoài nghi, e ngại của sĩ phu Bắc Hà trước biến động lịch sử nên chỉ ra thái độ né tránh của họ một cách tế nhị."
  },
  {
    "id": "L11_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "application",
    "difficulty": "medium",
    "question": "Thái độ của vua Quang Trung thể hiện qua câu hỏi tự vấn: 'Hay trẫm ít đức không đáng để phò tá chăng? Hay đang thời đổ nát chưa thể ra phụng sự vương hầu chăng?' có tác dụng gì?",
    "options": [
      "Thể hiện sự yếu đuối, thiếu tự tin của một vị vua mới lên ngôi",
      "Là lời trách móc gay gắt sự vô ơn của giới trí thức Bắc Hà",
      "Thể hiện sự khiêm nhường, chân thành tự xét mình, từ đó xóa bỏ khoảng cách và tạo niềm tin cho kẻ sĩ",
      "Nhằm thoái thác trách nhiệm lãnh đạo đất nước"
    ],
    "correctIndex": 2,
    "hint": "Một bậc đế vương chiến thắng lẫy lừng nhưng lại hạ mình tự hỏi đầy thiện chí.",
    "explanation": "Câu hỏi tu từ giàu sức cảm hóa: vua không lấy uy quyền ép buộc mà dùng tấm lòng thành khẩn, khiêm tốn để chiêu hiền đãi sĩ."
  },
  {
    "id": "L11_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần cuối 'Chiếu cầu hiền', vua Quang Trung đã mở ra những con đường tiến cử rộng rãi nào cho người tài?",
    "options": [
      "Chỉ tiếp nhận những người có tài sản lớn đóng góp cho ngân khố",
      "Chỉ tuyển chọn con cháu của các công thần khai quốc triều Tây Sơn",
      "Bắt buộc mọi người phải vượt qua ba kì thi Hương, Hội, Đình mới được dâng kế sách",
      "Cho phép dâng sớ tấu trình bày kế sách, hoặc tự tiến cử, hoặc do quan văn võ tiến cử bất kể xuất thân"
    ],
    "correctIndex": 3,
    "hint": "Chú ý chính sách 'chiếu thư ban xuống, ai có tài năng học thuật...' không phân biệt sang hèn.",
    "explanation": "Chính sách trọng dụng nhân tài hết sức cởi mở, dân chủ và thiết thực, đặt hiệu quả cứu nước giúp dân lên hàng đầu."
  },
  {
    "id": "L11_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật lập luận đặc sắc nhất của Ngô Thì Nhậm trong 'Chiếu cầu hiền' là gì?",
    "options": [
      "Kể lại các câu chuyện thần thoại hoang đường để gây sợ hãi",
      "Kết hợp chặt chẽ giữa lí lẽ sắc bén (trên cơ sở đạo Nho và thực tiễn đất nước) với tình cảm chân thành, thái độ khiêm tốn mà vẫn uy nghiêm",
      "Dùng lối văn biền ngẫu cầu kì, sáo rỗng, ít nội dung thực tế",
      "Sử dụng giọng điệu đe dọa, áp đặt bằng mệnh lệnh quân sự tuyệt đối"
    ],
    "correctIndex": 1,
    "hint": "Lập luận vừa 'thấu tình' vừa 'đạt lí' đối với đối tượng đặc thù là sĩ phu Bắc Hà.",
    "explanation": "Ngô Thì Nhậm nắm bắt chuẩn xác tâm lí trí thức phong kiến, dùng lí lẽ Nho gia thuyết phục họ và dùng tấm lòng rộng mở của Quang Trung để cảm hóa."
  },
  {
    "id": "L11_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tư tưởng 'trọng dụng nhân tài' trong 'Chiếu cầu hiền' có ý nghĩa như thế nào đối với xã hội ngày nay?",
    "options": [
      "Chỉ có giá trị lịch sử trong thời kì phong kiến, không còn phù hợp với thời đại công nghệ",
      "Khuyên người trẻ chỉ nên học thuộc lòng kinh sách cổ điển",
      "Khẳng định hiền tài là nguyên khí quốc gia; muốn đất nước phát triển phải biết trọng người tài, tạo cơ hội công bằng để họ cống hiến",
      "Đề cao vai trò độc tôn của một cá nhân lãnh đạo, không cần ý kiến đóng góp"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ với quan điểm 'Hiền tài là nguyên khí của quốc gia' (Thân Nhân Trung).",
    "explanation": "Bài học về tầm nhìn chiến lược, sự cầu thị và cơ chế trọng dụng nhân tài vẫn giữ nguyên giá trị thời sự sâu sắc."
  },
  {
    "id": "L11_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu cầu hiền (Ngô Thì Nhậm) - Tư tưởng trọng dụng nhân tài",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi phân tích văn bản chính luận trung đại như 'Chiếu cầu hiền', người đọc cần xác định những yếu tố cốt lõi nào?",
    "options": [
      "Phân tích cách gieo vần lục bát của tác giả",
      "Hoàn cảnh lịch sử, đối tượng thuyết phục, mục đích nghị luận, hệ thống luận điểm - lí lẽ và thái độ của người viết",
      "Chỉ cần phân tích tính cách và ngoại hình của các nhân vật hư cấu",
      "Chỉ tập trung tìm kiếm các yếu tố kì ảo, hoang đường trong văn bản"
    ],
    "correctIndex": 1,
    "hint": "Văn chính luận hướng tới việc thuyết phục người nghe về một vấn đề chính trị - xã hội.",
    "explanation": "Đọc hiểu văn chính luận cần nắm rõ bối cảnh ban hành, đối tượng hướng tới và nghệ thuật lập luận (lí lẽ, dẫn chứng, giọng điệu)."
  },
  {
    "id": "L11_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Văn tế nghĩa sĩ Cần Giuộc' được Nguyễn Đình Chiểu sáng tác nhân sự kiện lịch sử nào?",
    "options": [
      "Chiến thắng Ngọc Hồi - Đống Đa năm 1789 của nghĩa quân Tây Sơn",
      "Trận nghĩa quân nông dân Cần Giuộc tập kích đồn quân Pháp đêm 16/12/1861 và nhiều nghĩa sĩ đã anh dũng hi sinh",
      "Ngày Pháp nổ súng tấn công cửa biển Đà Nẵng năm 1858",
      "Cuộc khởi nghĩa Yên Thế do Hoàng Hoa Thám lãnh đạo"
    ],
    "correctIndex": 1,
    "hint": "Bài văn tế được viết theo yêu cầu của tuần phủ Gia Định Đỗ Quang để tế các nghĩa sĩ hi sinh ở Cần Giuộc.",
    "explanation": "Tháng 12/1861, nghĩa quân nông dân Cần Giuộc đánh đồn Pháp và hi sinh anh dũng; Nguyễn Đình Chiểu xúc động viết bài văn tế bất hủ này."
  },
  {
    "id": "L11_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể loại của 'Văn tế nghĩa sĩ Cần Giuộc' và hình thức văn thể chủ yếu của bài là gì?",
    "options": [
      "Thể truyện kí viết bằng văn xuôi tự do",
      "Thể văn tế (tế người đã khuất), viết theo lối văn biền ngẫu có vần, đối ngẫu nhịp nhàng",
      "Thể thơ thất ngôn bát cú Đường luật",
      "Thể hịch kêu gọi tướng sĩ trước khi ra trận"
    ],
    "correctIndex": 1,
    "hint": "Nhan đề bài văn đã nêu rõ thể loại và câu văn thường có các cặp vế đối xứng nhau.",
    "explanation": "Bài văn tế gồm 4 phần truyền thống (Lung khởi, Thích thực, Ai vãn, Kết) viết bằng văn biền ngẫu chữ Nôm giàu nhạc điệu bi tráng."
  },
  {
    "id": "L11_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Xuất thân của những người nghĩa sĩ trong 'Văn tế nghĩa sĩ Cần Giuộc' là gì?",
    "options": [
      "Những võ quan triều đình được đào tạo bài bản về binh pháp",
      "Những học giả nho sĩ chuyên nghiên cứu kinh sách",
      "Những thương nhân giàu có ở các đô thị lớn",
      "Những người nông dân hiền lành, chất phác, quanh năm 'côi cút làm ăn', chỉ quen 'cuốc cày bừa cấy'"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu: 'Ngoài cật có một manh áo vải...'.",
    "explanation": "Lần đầu tiên trong văn học Việt Nam, người nông dân lao động nghèo khổ bước vào trung tâm tác phẩm với tư cách người anh hùng dân tộc."
  },
  {
    "id": "L11_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn miêu tả lòng căm thù giặc của người nông dân: 'Bữa thấy bòng bong che trắng lốp, muốn tới ăn gan; ngày xem ống khói chạy đen sì, muốn ra cắn cổ' sử dụng ngôn ngữ như thế nào?",
    "options": [
      "Ngôn ngữ lạnh lùng, khách quan theo kiểu báo chí hiện đại",
      "Ngôn ngữ hoa mĩ, bác học với nhiều điển cố cung đình",
      "Ngôn ngữ bình dị, mộc mạc, đậm chất khẩu ngữ Nam Bộ nhưng diễn tả sinh động lòng yêu nước và căm thù giặc sục sôi",
      "Ngôn ngữ hài hước nhằm gây tiếng cười giải trí"
    ],
    "correctIndex": 2,
    "hint": "'Bòng bong' là cánh buồm, 'ống khói' là tàu chiến chạy hơi nước của Pháp.",
    "explanation": "Nguyễn Đình Chiểu dùng lời ăn tiếng nói mộc mạc của người dân Nam Bộ ('ăn gan', 'cắn cổ') để khắc họa tình cảm yêu nước tự nhiên, chân thật."
  },
  {
    "id": "L11_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trang bị chiến đấu và tinh thần ra trận của nghĩa sĩ Cần Giuộc được khắc họa qua chi tiết nào?",
    "options": [
      "Chờ đợi viện binh từ các tỉnh khác đến rồi mới tấn công",
      "Mặc áo giáp sắt kiên cố, sử dụng súng trường hiện đại do triều đình cấp phát",
      "Ngoài cật một manh áo vải, tay cầm ngọn tầm vông, hỏa mai đánh bằng rơm con cúi nhưng xông thẳng vào đạn lửa quân thù",
      "Cưỡi ngựa chiến thiện nghệ và dùng cung tên bắn từ xa"
    ],
    "correctIndex": 2,
    "hint": "'Chi nhọc quan quản gióng trống kì trống giục, đạp rào lướt tới, coi giặc cũng như không...'.",
    "explanation": "Sự tương phản giữa vũ khí thô sơ (tầm vông, rơm con cúi, dao phay) với súng đạn tối tân của giặc làm nổi bật lòng dũng cảm phi thường."
  },
  {
    "id": "L11_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu văn 'Đốt xong nhà dạy đạo, chém rớt đầu quan hai; tuy là thua nhưng tiếng thơm còn mãi' (ý của đoạn miêu tả trận đánh) nói lên điều gì?",
    "options": [
      "Khẳng định quân Pháp đã hoàn toàn rút lui khỏi Nam Bộ",
      "Lời chê trách chiến thuật quân sự thiếu kinh nghiệm của nghĩa quân",
      "Sự hối tiếc vì đã tham gia trận đánh không cân sức",
      "Chiến công oanh liệt và ý nghĩa bất tử của sự hi sinh vì nghĩa lớn dù trận đánh không thành công trọn vẹn"
    ],
    "correctIndex": 3,
    "hint": "Nghĩa sĩ đã đốt nhà dạy đạo, chém đầu viên quan hai Pháp bằng chính lòng quả cảm.",
    "explanation": "Dù thất bại về mặt quân sự trước vũ khí hiện đại, nghĩa sĩ Cần Giuộc đã chiến thắng về tinh thần, làm kẻ thù kinh hãi."
  },
  {
    "id": "L11_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần 'Ai vãn' (tiếng khóc thương), nỗi đau mất mát hiện lên qua những hình ảnh gần gũi nào?",
    "options": [
      "Sự thờ ơ của dân làng trước cái chết của các nghĩa sĩ",
      "Cảnh lễ hội tưng bừng ở kinh thành Huế",
      "Mẹ già ngồi khóc ngọn đèn khuya, vợ yếu chạy tìm chồng, bóng trăng trên sông Cần Giuộc và tiếng trống trường Bình",
      "Cung điện nguy nga đổ nát và kho báu triều đình bị cướp sạch"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu: 'Đoái sông Cần Giuộc, cỏ cây mấy dặm sầu giăng; nhìn chợ Trường Bình, già trẻ hai hàng lụy nhỏ'.",
    "explanation": "Tiếng khóc không bi lụy mà thấm đẫm tình người: thương cho gia đình mất trụ cột, thương cho đất nước mất đi những người con trung nghĩa."
  },
  {
    "id": "L11_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Âm hưởng 'bi tráng' của bài 'Văn tế nghĩa sĩ Cần Giuộc' được tạo nên từ sự kết hợp của hai yếu tố nào?",
    "options": [
      "Nỗi đau thương mất mát vô hạn (bi) hòa quyện với niềm tự hào, ngợi ca khí phách anh hùng bất tử (tráng)",
      "Sự sợ hãi trước cái chết kết hợp với thái độ đầu hàng thỏa hiệp",
      "Niềm vui chiến thắng trọn vẹn không có bất kì sự hi sinh nào",
      "Tiếng cười châm biếm (hài) kết hợp với nỗi buồn cá nhân (sầu)"
    ],
    "correctIndex": 0,
    "hint": "Chú ý câu kết: 'Thác mà trả nước non rồi nợ, danh thơm đồn sáu tỉnh chúng đều khen; thác mà ưng đình miếu để thờ, tiếng ngay trải muôn đời ai cũng mộ'.",
    "explanation": "Khác với văn tế thông thường chỉ có bi thương, Nguyễn Đình Chiểu nâng tiếng khóc thành khúc tráng ca bất tử về người nông dân yêu nước."
  },
  {
    "id": "L11_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quan niệm về cái chết và lẽ sống của Nguyễn Đình Chiểu qua câu 'Thà thác mà đặng câu địch khái, về theo tổ phụ cũng vinh; hơn còn mà chịu chữ đầu Tây, ở với man di rất khổ' là gì?",
    "options": [
      "Thà chết vinh còn hơn sống nhục làm nô lệ cho giặc ngoại xâm",
      "Chỉ những người làm quan mới cần giữ tiết tháo",
      "Coi nhẹ giá trị của cuộc sống hòa bình",
      "Khuyên mọi người nên tìm cách sống sót bằng mọi giá dù phải đầu hàng"
    ],
    "correctIndex": 0,
    "hint": "'Địch khái' là lòng căm thù giặc và chiến đấu bảo vệ đất nước.",
    "explanation": "Đây là tuyên ngôn khí tiết sáng ngời của sĩ phu và nhân dân Nam Bộ trong buổi đầu chống Pháp xâm lược."
  },
  {
    "id": "L11_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đóng góp lịch sử to lớn nhất của 'Văn tế nghĩa sĩ Cần Giuộc' đối với tiến trình văn học Việt Nam là gì?",
    "options": [
      "Mở đầu cho phong trào Thơ Mới lãng mạn đầu thế kỉ XX",
      "Lần đầu tiên dựng nên tượng đài nghệ thuật hoành tráng, chân thực về người nông dân nghĩa sĩ trong văn học viết",
      "Là tác phẩm văn xuôi chữ Quốc ngữ đầu tiên ở Nam Bộ",
      "Tổng kết toàn bộ lịch sử chống ngoại xâm của triều đại nhà Trần"
    ],
    "correctIndex": 1,
    "hint": "Trước Nguyễn Đình Chiểu, văn học viết trung đại thường chỉ ngợi ca vua chúa, tướng lĩnh quý tộc.",
    "explanation": "Nguyễn Đình Chiểu đã đưa người nông dân áo vải trở thành nhân vật trung tâm mang tầm vóc anh hùng bi tráng của thời đại."
  },
  {
    "id": "L11_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyễn Du (1765 - 1820), tên chữ là Tố Như, hiệu Thanh Hiên, quê gốc ở đâu?",
    "options": [
      "Làng Kim Liên, huyện Nam Đàn, tỉnh Nghệ An",
      "Làng Đông Ngạc, huyện Từ Liêm, Hà Nội",
      "Làng Hành Thiện, huyện Xuân Trường, tỉnh Nam Định",
      "Làng Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh"
    ],
    "correctIndex": 3,
    "hint": "Ông thường được gọi là cụ Tiên Điền.",
    "explanation": "Nguyễn Du sinh ra ở kinh thành Thăng Long nhưng quê cha đất tổ ở làng Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh."
  },
  {
    "id": "L11_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba tập thơ chữ Hán nổi tiếng của Nguyễn Du gồm những tập nào?",
    "options": [
      "Bạch Vân am thi tập, Ngư tiều y thuật vấn đáp, Dương Từ - Hà Mậu",
      "Thanh Hiên thi tập, Nam trung tạp ngâm, Bắc hành tạp lục",
      "Nhật ký trong tù, Từ ấy, Lửa thiêng",
      "Ức Trai thi tập, Quốc âm thi tập, Hồng Đức quốc âm thi tập"
    ],
    "correctIndex": 1,
    "hint": "Tên ba tập thơ gắn với hiệu Thanh Hiên, quãng thời gian ở miền Trung (Nam trung) và chuyến đi sứ phương Bắc (Bắc hành).",
    "explanation": "Sự nghiệp chữ Hán của Nguyễn Du kết tinh ở 3 tập thơ lớn: Thanh Hiên thi tập, Nam trung tạp ngâm và Bắc hành tạp lục."
  },
  {
    "id": "L11_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngoài kiệt tác 'Truyện Kiều' (Đoạn trường tân thanh), sáng tác chữ Nôm tiêu biểu nào khác cũng là của Nguyễn Du?",
    "options": [
      "Truyện Lục Vân Tiên",
      "Văn tế thập loại chúng sinh (Văn chiêu hồn)",
      "Chinh phụ ngâm khúc",
      "Cung oán ngâm khúc"
    ],
    "correctIndex": 1,
    "hint": "Tác phẩm viết bằng thể song thất lục bát thương xót cho tất cả các linh hồn cô đơn, bất hạnh.",
    "explanation": "'Văn tế thập loại chúng sinh' là tác phẩm chữ Nôm xuất sắc khác của Nguyễn Du, thể hiện tấm lòng nhân đạo bao la."
  },
  {
    "id": "L11_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "application",
    "difficulty": "medium",
    "question": "Bối cảnh thời đại đầy biến động cuối thế kỉ XVIII - đầu thế kỉ XIX đã tác động như thế nào đến tư tưởng và sáng tác của Nguyễn Du?",
    "options": [
      "Làm ông hoàn toàn xa rời thực tế đời sống để viết truyện thần tiên",
      "Giúp ông thấu hiểu sâu sắc nỗi thống khổ của nhân dân, sự tàn bạo của xã hội phong kiến suy tàn và có cái nhìn nhân đạo rộng mở",
      "Khiến ông từ bỏ tiếng mẹ đẻ, chỉ viết văn bằng tiếng Pháp",
      "Khiến ông chỉ viết thơ ca ngợi cuộc sống thái bình thịnh trị"
    ],
    "correctIndex": 1,
    "hint": "Nguyễn Du trải qua cuộc sống 'mười năm gió bụi', chứng kiến cảnh Lê mạt, Tây Sơn và triều Nguyễn.",
    "explanation": "Những thăng trầm lịch sử và quãng đời lưu lạc giúp Nguyễn Du tích lũy vốn sống phong phú và hình thành 'trái tim lớn' biết đau cùng nỗi đau nhân thế."
  },
  {
    "id": "L11_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhận định nổi tiếng của Mộng Liên Đường chủ nhân về Nguyễn Du: 'Lời văn tả ra hình như có máu chảy ở đầu ngọn bút, nước mắt thấm ở trên tờ giấy' ca ngợi điều gì?",
    "options": [
      "Kĩ thuật viết chữ thư pháp bằng mực đỏ rất điêu luyện của Nguyễn Du",
      "Sự tàn khốc của các cảnh chiến tranh đẫm máu trong thơ chữ Hán",
      "Tài năng viết văn hài hước châm biếm của tác giả",
      "Tấm lòng đồng cảm sâu sắc, nỗi đau đớn chân thành đến tận cùng của Nguyễn Du đối với số phận con người"
    ],
    "correctIndex": 3,
    "hint": "Đó là lời bình trong bài tựa 'Truyện Kiều' nói về chữ Tâm của nhà thơ.",
    "explanation": "Câu bình khẳng định sức lay động mãnh liệt của văn chương Nguyễn Du bắt nguồn từ tình thương yêu con người máu thịt."
  },
  {
    "id": "L11_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Đọc Tiểu Thanh kí' (Độc Tiểu Thanh kí), hai câu kết 'Bất tri tam bách dư niên hậu / Thiên hạ hà nhân khấp Tố Như?' thể hiện tâm trạng gì của Nguyễn Du?",
    "options": [
      "Sự hối hận vì đã đọc truyện của nàng Tiểu Thanh",
      "Sự tò mò về trình độ khoa học kĩ thuật của nhân loại 300 năm sau",
      "Niềm tự mãn cho rằng không ai có thể viết thơ hay hơn mình",
      "Nỗi cô đơn sâu thẳm và khao khát tìm kiếm sự tri âm của hậu thế dành cho những tâm hồn tài hoa mà bạc mệnh"
    ],
    "correctIndex": 3,
    "hint": "Khóc người xưa (Tiểu Thanh) rồi tự hỏi 300 năm sau ai sẽ khóc mình (Tố Như).",
    "explanation": "Nguyễn Du đồng cảm với bi kịch 'tài mệnh tương đố' của Tiểu Thanh, đồng thời tự thương cho chính kiếp nghệ sĩ cô đơn của mình."
  },
  {
    "id": "L11_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "application",
    "difficulty": "medium",
    "question": "Nét đặc sắc trong nghệ thuật sử dụng ngôn ngữ dân tộc của Nguyễn Du qua 'Truyện Kiều' là gì?",
    "options": [
      "Loại bỏ hoàn toàn từ Hán Việt để chỉ dùng từ thuần Việt",
      "Chỉ sử dụng phương ngữ Nghệ Tĩnh khó hiểu đối với các vùng khác",
      "Dùng văn xuôi xen lẫn thơ tự do không vần",
      "Kết hợp nhuần nhuyễn giữa ngôn ngữ bác học (điển cố, từ Hán Việt) và ngôn ngữ bình dân (ca dao, tục ngữ, thành ngữ)"
    ],
    "correctIndex": 3,
    "hint": "Nhờ Nguyễn Du, tiếng Việt văn học đạt tới độ trong sáng, giàu đẹp và biểu cảm tuyệt vời.",
    "explanation": "Nguyễn Du đã Việt hóa các điển cố tinh tế và nâng ngôn ngữ đời sống của nhân dân lên tầm cổ điển mẫu mực."
  },
  {
    "id": "L11_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chủ nghĩa nhân đạo trong sáng tác của Nguyễn Du có bước phát triển mới mẻ nào so với văn học giai đoạn trước?",
    "options": [
      "Chỉ tập trung kêu gọi trung quân ái quốc theo khuôn mẫu Nho giáo bảo thủ",
      "Chỉ viết về các vị anh hùng nam nhi chốn sa trường",
      "Hoàn toàn phủ nhận vai trò của đạo đức truyền thống",
      "Không chỉ thương cảm cho số phận người nghèo mà còn đề cao quyền sống, khát vọng tình yêu tự do và trân trọng giá trị tài hoa của người phụ nữ"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ về nhân vật Thúy Kiều dám vượt rào lễ giáo 'xăm xăm băng lối vườn khuya một mình'.",
    "explanation": "Nguyễn Du là đại thi hào đặt con người cá nhân, đặc biệt là người phụ nữ tài sắc bất hạnh, vào vị trí trung tâm của sự trân trọng và bênh vực."
  },
  {
    "id": "L11_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao UNESCO đã vinh danh Nguyễn Du là Danh nhân văn hóa thế giới (năm 2013 - 2015)?",
    "options": [
      "Vì những đóng góp kiệt xuất của ông cho văn học Việt Nam và nhân loại với tư tưởng nhân văn sâu sắc, nghệ thuật đỉnh cao",
      "Vì ông là người soạn thảo bộ luật Hồng Đức",
      "Vì ông đã phát minh ra máy in chữ Quốc ngữ đầu tiên",
      "Vì ông là vị đại sứ thương mại đầu tiên của Việt Nam tại châu Âu"
    ],
    "correctIndex": 0,
    "hint": "Kỉ niệm 250 năm ngày sinh Đại thi hào Nguyễn Du (1765 - 2015).",
    "explanation": "Tư tưởng nhân đạo vượt thời đại và tài năng nghệ thuật kiệt xuất trong 'Truyện Kiều' cùng các tập thơ chữ Hán đã đưa tên tuổi Nguyễn Du ra tầm thế giới."
  },
  {
    "id": "L11_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Du - Cuộc đời, thời đại và sự nghiệp văn chương",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để viết một bài nghị luận về giá trị nhân đạo trong sáng tác của Nguyễn Du, hệ thống luận điểm hợp lí nhất là gì?",
    "options": [
      "Chứng minh Nguyễn Du là nhà văn hiện thực phê phán thế kỉ XX",
      "1. Tiếng khóc thương cảm cho thân phận con người; 2. Sự trân trọng, ngợi ca vẻ đẹp tài hoa và khát vọng tự do; 3. Tiếng nói tố cáo thế lực tàn bạo chà đạp con người",
      "Chỉ phân tích duy nhất một câu thơ mở đầu Truyện Kiều",
      "1. Kể lại gia phả dòng họ Nguyễn; 2. Liệt kê tất cả các chức quan ông từng làm; 3. Tóm tắt lịch sử nhà Thanh"
    ],
    "correctIndex": 1,
    "hint": "Ba khía cạnh kinh điển của chủ nghĩa nhân đạo: Thương người - Trân trọng người - Tố cáo cái ác.",
    "explanation": "Hệ thống luận điểm này bao quát trọn vẹn chiều sâu tư tưởng nhân đạo của Nguyễn Du và dễ dàng lấy dẫn chứng từ Truyện Kiều, Văn chiêu hồn, thơ chữ Hán."
  },
  {
    "id": "L11_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chính của bài văn nghị luận phân tích, đánh giá một tác phẩm truyện là gì?",
    "options": [
      "Làm rõ giá trị nội dung (chủ đề, tư tưởng) và nét đặc sắc về nghệ thuật (cốt truyện, nhân vật, người kể chuyện...) của tác phẩm",
      "Sáng tác một phần tiếp theo cho câu chuyện theo trí tưởng tượng của người viết",
      "Kể lại chi tiết toàn bộ nội dung câu chuyện từ đầu đến cuối như một bản tóm tắt",
      "Chỉ trích những điểm không hợp lí về mặt lịch sử của tác phẩm"
    ],
    "correctIndex": 0,
    "hint": "Nghị luận văn học đòi hỏi vừa phân tích (chia tách các yếu tố) vừa đánh giá (nêu nhận xét về giá trị).",
    "explanation": "Bài viết cần chỉ ra cái hay, cái đẹp về nội dung và hình thức nghệ thuật thông qua hệ thống luận điểm, lí lẽ và bằng chứng từ văn bản."
  },
  {
    "id": "L11_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những yếu tố hình thức nghệ thuật đặc trưng nào cần được chú ý khi phân tích một tác phẩm truyện?",
    "options": [
      "Các chỉ dẫn sân khấu, màn, hồi và xung đột đối thoại trực tiếp trên sân khấu",
      "Biểu đồ thống kê, bảng số liệu và chú thích hình ảnh báo chí",
      "Cốt truyện, tình huống truyện, ngôi kể, điểm nhìn, nhân vật và chi tiết nghệ thuật",
      "Số lượng câu thơ, cách gieo vần chân, vần lưng và luật bằng trắc"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt đặc trưng thể loại truyện (tự sự) với thơ (trữ tình) và kịch.",
    "explanation": "Truyện ngắn hay tiểu thuyết được cấu tạo bởi cốt truyện, tình huống, người kể chuyện (ngôi kể, điểm nhìn), hệ thống nhân vật và ngôn ngữ trần thuật."
  },
  {
    "id": "L11_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài văn nghị luận phân tích tác phẩm truyện, phần Mở bài cần đảm bảo những nội dung cơ bản nào?",
    "options": [
      "Chép lại nguyên văn một đoạn dài trong sách giáo khoa",
      "Giới thiệu tác giả, tác phẩm (tên truyện, hoàn cảnh ra đời nếu cần) và nêu khái quát vấn đề/luận đề cần phân tích, đánh giá",
      "Phân tích ngay chi tiết kết thúc của truyện để gây bất ngờ",
      "Nêu cảm nghĩ chung chung về vai trò của sách đối với đời sống"
    ],
    "correctIndex": 1,
    "hint": "Mở bài trực tiếp hoặc gián tiếp đều phải gọi tên đúng tác phẩm và định hướng trọng tâm bài viết.",
    "explanation": "Mở bài ngắn gọn, dẫn dắt tự nhiên để giới thiệu đúng tác phẩm và vấn đề nghị luận (chủ đề, nhân vật hoặc nét đặc sắc nghệ thuật)."
  },
  {
    "id": "L11_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "application",
    "difficulty": "medium",
    "question": "Lỗi phổ biến nhất mà học sinh thường mắc phải khi viết bài phân tích một tác phẩm truyện là gì?",
    "options": [
      "Chia thân bài thành nhiều đoạn văn theo từng luận điểm",
      "Sử dụng ngôi thứ ba khi viết bài nghị luận",
      "Sa vào kể lể, tóm tắt lại cốt truyện một cách dài dòng mà thiếu đi sự phân tích nghệ thuật và bình giá ý nghĩa",
      "Trích dẫn quá ít tên nhân vật trong tác phẩm"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt giữa 'kể lại chuyện' và 'bình luận, lí giải vì sao truyện hay'.",
    "explanation": "Tóm tắt chỉ nên gói gọn trong 1 đoạn ngắn ở đầu thân bài; phần chính phải phân tích chi tiết nghệ thuật, tâm lí nhân vật và thông điệp."
  },
  {
    "id": "L11_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích nhân vật trong truyện ngắn (ví dụ: Huấn Cao, Chí Phèo, Liên), người viết nên dựa vào những phương diện nào?",
    "options": [
      "Chỉ dựa vào lời khen chê của bạn đọc trên mạng xã hội",
      "Tưởng tượng thêm các chi tiết không có trong văn bản để nhân vật hấp dẫn hơn",
      "Chỉ cần miêu tả lại trang phục và tuổi tác của nhân vật",
      "Hoàn cảnh sống, ngoại hình, hành động, lời nói, diễn biến nội tâm và mối quan hệ với các nhân vật khác"
    ],
    "correctIndex": 3,
    "hint": "Mọi nhận xét về nhân vật phải có bằng chứng bám sát văn bản.",
    "explanation": "Nhân vật văn học được khắc họa qua tổng hòa các chi tiết ngoại hình, cử chỉ, ngôn ngữ, thế giới nội tâm và cách ứng xử trong tình huống truyện."
  },
  {
    "id": "L11_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của 'tình huống truyện' khi phân tích một truyện ngắn là gì?",
    "options": [
      "Chỉ là sự kiện mở đầu để giới thiệu tên tuổi các nhân vật",
      "Là đoạn văn miêu tả phong cảnh thiên nhiên ở phần kết thúc",
      "Là phần giải thích ý nghĩa từ khó ở cuối văn bản",
      "Là 'cái hạt nhân' của truyện ngắn, giúp bộc lộ rõ nét nhất bản chất tính cách nhân vật và tư tưởng chủ đề của tác giả"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: tình huống gặp gỡ giữa tử tù Huấn Cao và viên quản ngục, hay tình huống Chí Phèo gặp Thị Nở.",
    "explanation": "Phân tích đúng tình huống truyện là nắm được chìa khóa để giải mã toàn bộ giá trị nội dung và nghệ thuật của truyện ngắn."
  },
  {
    "id": "L11_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "application",
    "difficulty": "medium",
    "question": "Để đánh giá giá trị của 'điểm nhìn trần thuật' trong một tác phẩm truyện, ta cần trả lời câu hỏi nào?",
    "options": [
      "Câu chuyện được kể qua cái nhìn, nhận thức và giọng điệu của ai (người kể chuyện toàn tri, hạn tri hay nhân vật), điều đó tạo ra hiệu quả gì?",
      "Độ dài của tác phẩm có bao nhiêu trang in?",
      "Tác giả ngồi ở vị trí địa lí nào khi đặt bút viết tác phẩm?",
      "Tác phẩm được xuất bản lần đầu tiên ở nhà xuất bản nào?"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ trong 'Hai đứa trẻ', câu chuyện chủ yếu được nhìn qua đôi mắt và tâm hồn nhạy cảm của nhân vật Liên.",
    "explanation": "Việc lựa chọn và dịch chuyển điểm nhìn quyết định cách người đọc tiếp nhận sự việc và chiều sâu tâm lí nhân vật."
  },
  {
    "id": "L11_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi trích dẫn bằng chứng trong bài nghị luận phân tích truyện, cách làm nào hiệu quả và học thuật nhất?",
    "options": [
      "Chép nguyên cả một trang sách giáo khoa vào giữa bài viết",
      "Không cần trích dẫn bất kì chi tiết nào, chỉ viết cảm nhận chung chung",
      "Thay đổi lời thoại của nhân vật cho phù hợp với ngôn ngữ hiện đại",
      "Chọn lọc những chi tiết, câu thoại đắt giá, trích dẫn chính xác và kết hợp ngay với lời bình, lí giải ý nghĩa"
    ],
    "correctIndex": 3,
    "hint": "Bằng chứng phải phục vụ trực tiếp cho luận điểm đang chứng minh.",
    "explanation": "Trích dẫn tinh gọn, đúng chỗ và phân tích sâu sắc chi tiết đó giúp bài viết thuyết phục, tránh lan man."
  },
  {
    "id": "L11_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khác nhau giữa 'phân tích' và 'đánh giá' trong yêu cầu đề bài 'Phân tích, đánh giá một tác phẩm truyện' là gì?",
    "options": [
      "Phân tích là mổ xẻ các yếu tố nội dung và nghệ thuật; đánh giá là nhận xét về tầm vóc giá trị, vị trí và sức sống của tác phẩm",
      "Phân tích viết ở mở bài; đánh giá viết ở kết bài",
      "Phân tích là khen ngợi; đánh giá là chê bai tác phẩm",
      "Hai khái niệm này hoàn toàn đồng nhất, không có sự khác biệt"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai thao tác tư duy bổ trợ cho nhau trong nghị luận văn học.",
    "explanation": "Trên cơ sở phân tích cụ thể từng phương diện, người viết đưa ra những nhận định khái quát về đóng góp riêng của tác giả và giá trị lâu bền của tác phẩm."
  },
  {
    "id": "L11_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm truyện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bố cục chuẩn mực phần Thân bài của một bài nghị luận phân tích, đánh giá tác phẩm truyện gồm trình tự nào?",
    "options": [
      "Đánh giá chung -> Kể lại toàn bộ truyện -> Giới thiệu tên tác giả",
      "Phân tích nghệ thuật -> Chép lại nguyên văn truyện -> Kết luận",
      "Liệt kê các tác phẩm khác của tác giả -> So sánh với văn học nước ngoài -> Kết bài",
      "Khái quát chung (tác giả, hoàn cảnh, tóm tắt ngắn) -> Phân tích nội dung (chủ đề, nhân vật) -> Phân tích nghệ thuật (tình huống, ngôi kể, ngôn ngữ) -> Đánh giá chung"
    ],
    "correctIndex": 3,
    "hint": "Đi từ khái quát đến cụ thể (nội dung và nghệ thuật) rồi nâng lên đánh giá.",
    "explanation": "Bố cục logic, mạch lạc giúp bài viết triển khai đầy đủ các tiêu chí của một bài nghị luận văn học chuẩn GDPT 2018."
  },
  {
    "id": "L11_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khác với phân tích truyện, khi phân tích một tác phẩm thơ trữ tình, trọng tâm hàng đầu cần khai thác là gì?",
    "options": [
      "Mạch cảm xúc của chủ thể trữ tình, hệ thống hình ảnh, tứ thơ, nhạc điệu và các biện pháp tu từ",
      "Cốt truyện phức tạp với nhiều biến cố và xung đột giai cấp",
      "Tính chính xác của các số liệu thống kê trong bài thơ",
      "Lời đối thoại trực tiếp giữa các nhân vật phụ"
    ],
    "correctIndex": 0,
    "hint": "Thơ là tiếng nói của tình cảm, cảm xúc được tổ chức bằng ngôn ngữ hàm súc, giàu nhạc điệu.",
    "explanation": "Phân tích thơ phải đi từ tín hiệu ngôn từ, hình ảnh, nhịp điệu để chạm tới thế giới cảm xúc và tư tưởng của chủ thể trữ tình."
  },
  {
    "id": "L11_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Tứ thơ' trong một bài thơ được hiểu là gì?",
    "options": [
      "Bốn câu thơ đầu tiên của một bài thơ thất ngôn bát cú",
      "Ý tưởng nghệ thuật bao trùm, cách tổ chức hình ảnh và mạch cảm xúc độc đáo xuyên suốt toàn bộ bài thơ",
      "Tên gọi khác của bốn thanh trắc trong luật thơ cổ điển",
      "Số lượng bốn khổ thơ bắt buộc phải có trong một bài Thơ Mới"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ tứ thơ của 'Tràng giang' là nỗi sầu vũ trụ và lòng quê trước dòng sông dài; tứ thơ 'Đây thôn Vĩ Dạ' là hành trình từ thực đến mộng.",
    "explanation": "Tứ thơ là linh hồn, là cấu trúc nghệ thuật độc đáo gắn kết các hình ảnh và cảm xúc thành một chỉnh thể thống nhất."
  },
  {
    "id": "L11_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chủ thể trữ tình (nhân vật trữ tình) trong bài thơ là ai?",
    "options": [
      "Người trực tiếp bộc lộ cảm xúc, suy tư trong bài thơ (có thể xưng 'tôi', 'ta', 'chúng ta' hoặc ẩn mình sau cảnh vật)",
      "Là người đọc đang thưởng thức bài thơ đó",
      "Là nhà phê bình viết lời giới thiệu cho tập thơ",
      "Luôn luôn là một nhân vật lịch sử có thật được ghi trong sử sách"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt tác giả ngoài đời thực với hình tượng người phát ngôn cảm xúc trong văn bản thơ.",
    "explanation": "Chủ thể trữ tình là hình tượng mang tiếng nói cảm xúc của tác phẩm, có thể là 'tôi' trực tiếp hoặc ẩn danh."
  },
  {
    "id": "L11_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích bài thơ theo cấu trúc 'bổ dọc' (theo luận điểm) và 'bổ ngang' (theo từng khổ thơ), phương pháp 'bổ ngang' thường phù hợp nhất với trường hợp nào?",
    "options": [
      "Khi người viết không nhớ nội dung các khổ thơ",
      "Bài thơ có sự vận động rõ rệt của mạch cảm xúc, không gian, thời gian qua từng khổ (như 'Vội vàng', 'Đây thôn Vĩ Dạ', 'Từ ấy')",
      "Khi đề bài chỉ yêu cầu viết một đoạn văn 5 dòng",
      "Bài thơ chỉ có một câu duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Theo sát trình tự khổ 1 -> khổ 2 -> khổ 3 giúp không bỏ sót diễn biến tâm trạng.",
    "explanation": "Phân tích theo mạch vận động từng khổ thơ giữ nguyên được dòng chảy tự nhiên của cảm xúc và kết cấu tác phẩm."
  },
  {
    "id": "L11_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích một biện pháp tu từ trong thơ (ví dụ ẩn dụ, nhân hóa, điệp ngữ), bước nào sau đây thường bị học sinh bỏ quên nhất?",
    "options": [
      "Chép lại nguyên văn câu thơ chứa biện pháp tu từ",
      "Nêu tác dụng biểu đạt cụ thể (gợi hình, gợi cảm, thể hiện tâm trạng gì) gắn với ngữ cảnh bài thơ thay vì chỉ gọi tên biện pháp",
      "Gạch chân các từ ngữ có trong câu thơ",
      "Đếm số chữ trong dòng thơ"
    ],
    "correctIndex": 1,
    "hint": "Chỉ gọi tên 'câu thơ dùng ẩn dụ' là chưa đủ; phải trả lời 'ẩn dụ cho cái gì và gợi cảm xúc gì?'.",
    "explanation": "Giá trị của phép phân tích nằm ở việc giải mã hiệu quả thẩm mĩ và ý nghĩa cảm xúc mà biện pháp tu từ mang lại."
  },
  {
    "id": "L11_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Lỗi 'diễn xuôi thơ' khi làm bài nghị luận về một tác phẩm thơ biểu hiện như thế nào?",
    "options": [
      "Liên hệ so sánh với các bài thơ cùng đề tài",
      "Chỉ chuyển các câu thơ thành văn xuôi kể lại cảnh vật mà không khai thác được nét độc đáo về từ ngữ, hình ảnh, nhạc điệu và ý nghĩa sâu xa",
      "Trích dẫn thơ vào trong bài văn nghị luận",
      "Sử dụng các câu văn xuôi có nhịp điệu mượt mà để bình thơ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: 'Sóng gợn tràng giang buồn điệp điệp' chỉ viết thành 'Trên sông có những con sóng gợn rất buồn' là diễn xuôi.",
    "explanation": "Để tránh diễn xuôi thơ, cần 'bám vào chữ' (từ láy, động từ, thanh điệu, phép tu từ) để khám phá tầng nghĩa hàm ẩn."
  },
  {
    "id": "L11_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao khi phân tích thơ cần chú ý đến thanh điệu (bằng/trắc) và cách ngắt nhịp?",
    "options": [
      "Để phân biệt thơ với văn bản hành chính công vụ",
      "Để kiểm tra xem nhà thơ có viết đúng chính tả hay không",
      "Vì âm thanh và nhịp điệu trực tiếp góp phần tạo nên nhạc tính, gợi tả trạng thái cảm xúc (hào hùng, dồn dập hay trầm lắng, xót xa)",
      "Vì đó là quy định bắt buộc để bài viết đủ số chữ"
    ],
    "correctIndex": 2,
    "hint": "Thử so sánh nhịp dồn dập trong 'Vội vàng' với nhịp 4/3 ngắt đôi chia lìa trong 'Đây thôn Vĩ Dạ'.",
    "explanation": "Trong thơ, hình thức âm thanh và nhịp điệu chính là phương tiện biểu đạt cảm xúc trực tiếp và tinh tế nhất."
  },
  {
    "id": "L11_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đánh giá một bài thơ ở phần cuối Thân bài, người viết nên hướng tới những tiêu chí nào?",
    "options": [
      "Chấm điểm bài thơ theo thang điểm 10",
      "Kể lại toàn bộ cuộc đời tác giả từ lúc nhỏ đến lúc mất",
      "Đề xuất sửa lại một vài từ ngữ trong bài thơ cho vần hơn",
      "Khái quát nét độc đáo về tứ thơ, phong cách nghệ thuật tác giả, thông điệp nhân văn và vị trí của bài thơ trong nền văn học"
    ],
    "correctIndex": 3,
    "hint": "Đánh giá là bước nâng cao tầm nhìn từ văn bản cụ thể lên giá trị nghệ thuật và tư tưởng.",
    "explanation": "Phần đánh giá giúp bài nghị luận có chiều sâu học thuật, khẳng định tài năng sáng tạo riêng của nhà thơ."
  },
  {
    "id": "L11_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách sử dụng thao tác 'so sánh, liên hệ' trong bài phân tích thơ sao cho tinh tế và hiệu quả?",
    "options": [
      "Đưa vào càng nhiều tên tác phẩm không liên quan càng tốt để khoe kiến thức",
      "Dành 2/3 dung lượng bài viết để phân tích bài thơ liên hệ, bỏ quên bài thơ chính",
      "Liên hệ ngắn gọn với một câu thơ/tác phẩm cùng đề tài hoặc cùng tác giả để làm nổi bật nét riêng độc đáo của bài thơ đang phân tích",
      "Chỉ so sánh độ dài ngắn của hai bài thơ"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: liên hệ 'Không khói hoàng hôn cũng nhớ nhà' (Huy Cận) với thơ Thôi Hiệu để thấy nét mới của Huy Cận.",
    "explanation": "Liên hệ đúng lúc, đúng chỗ như một nét chấm phá giúp làm sáng rõ phong cách riêng của tác phẩm chính."
  },
  {
    "id": "L11_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học: Phân tích, đánh giá một tác phẩm thơ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đề thi Ngữ Văn theo chương trình GDPT 2018, khi gặp một bài thơ mới ngoài sách giáo khoa, học sinh cần dựa vào đâu để phân tích chính xác?",
    "options": [
      "Chỉ phân tích hai câu đầu rồi tự suy diễn phần còn lại",
      "Học thuộc lòng một bài văn mẫu bất kì rồi chép vào bài thi",
      "Đoán mò ý nghĩa dựa trên tên tác giả mà không cần đọc kĩ bài thơ",
      "Bám sát các tín hiệu nghệ thuật trực tiếp trong văn bản (nhan đề, thể thơ, từ ngữ, hình ảnh, biện pháp tu từ, mạch cảm xúc) kết hợp tri thức thể loại"
    ],
    "correctIndex": 3,
    "hint": "Chương trình GDPT 2018 chú trọng đánh giá năng lực đọc hiểu văn bản mới qua kĩ năng thể loại.",
    "explanation": "Nắm vững đặc trưng thể loại thơ và kĩ năng đọc hiểu ngôn từ nghệ thuật giúp học sinh tự tin giải mã mọi văn bản thơ mới."
  },
  {
    "id": "L11_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài văn nghị luận về một vấn đề tư tưởng, đạo lí và lối sống thường bàn luận về nội dung nào?",
    "options": [
      "Các tác phẩm thơ ca trung đại và hiện đại",
      "Tường thuật chi tiết một trận đấu thể thao quốc tế",
      "Quy trình kĩ thuật lắp ráp một thiết bị điện tử",
      "Những quan niệm sống, phẩm chất đạo đức, lí tưởng, thái độ ứng xử của con người trong cuộc sống (ví dụ: lòng biết ơn, bản lĩnh, sự tử tế...)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt với nghị luận văn học (bàn về tác phẩm nghệ thuật).",
    "explanation": "Nghị luận về tư tưởng, đạo lí hướng tới việc làm sáng tỏ tính đúng đắn hoặc sai lầm của một quan niệm sống, rút ra bài học nhận thức và hành động."
  },
  {
    "id": "L11_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cấu trúc triển khai mạch lạc cho một bài văn nghị luận về vấn đề tư tưởng, đạo lí gồm những bước cơ bản nào?",
    "options": [
      "Nêu bài học hành động -> Giải thích từ ngữ -> Không cần dẫn chứng",
      "Chỉ liệt kê 10 câu danh ngôn liên tiếp nhau",
      "Giải thích khái niệm -> Phân tích, chứng minh biểu hiện và ý nghĩa -> Bàn luận mở rộng (phản đề) -> Bài học nhận thức và hành động",
      "Kể chuyện cổ tích -> Tóm tắt tin tức thời sự -> Kết thúc"
    ],
    "correctIndex": 2,
    "hint": "Đi từ 'Là gì?' -> 'Tại sao / Ý nghĩa thế nào?' -> 'Mở rộng / Lật ngược vấn đề' -> 'Làm gì?'.",
    "explanation": "Cấu trúc 4 bước này đảm bảo tính logic, chặt chẽ và thuyết phục cao cho bài nghị luận xã hội."
  },
  {
    "id": "L11_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bằng chứng (dẫn chứng) đưa vào bài nghị luận xã hội cần đáp ứng những yêu cầu nào?",
    "options": [
      "Chân thực, tiêu biểu, được nhiều người biết đến và gắn kết chặt chẽ với lí lẽ đang chứng minh",
      "Tự bịa đặt ra các nhân vật không có thật để câu chuyện thêm kịch tính",
      "Dẫn chứng càng dài dòng, kể lể chi tiết tiểu sử càng tốt",
      "Sử dụng các nhân vật hư cấu trong truyện cổ tích thần kì làm bằng chứng thực tế"
    ],
    "correctIndex": 0,
    "hint": "Bằng chứng đời sống thực tế tạo niềm tin cho người đọc.",
    "explanation": "Dẫn chứng xác thực, chọn lọc tinh gọn và phân tích ngắn gọn tác dụng sẽ làm tăng sức nặng cho lập luận."
  },
  {
    "id": "L11_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Mục đích của thao tác 'giải thích' trong bài nghị luận về một câu danh ngôn hoặc khái niệm đạo lí (ví dụ: 'Lòng trắc ẩn', 'Khát vọng cống hiến') là gì?",
    "options": [
      "Để chứng minh người viết thuộc lòng từ điển tiếng Việt",
      "Để kéo dài dung lượng bài viết cho đủ số trang quy định",
      "Để thay thế hoàn toàn cho phần phân tích và chứng minh",
      "Làm rõ nghĩa đen, nghĩa bóng (nếu có) và nội dung cốt lõi của vấn đề để tạo cơ sở thống nhất cho việc bàn luận phía sau"
    ],
    "correctIndex": 3,
    "hint": "Trước khi bàn luận đúng/sai, người đọc và người viết cần hiểu cùng một cách về khái niệm.",
    "explanation": "Giải thích ngắn gọn, trúng đích giúp định hướng toàn bộ hệ thống luận điểm của bài viết."
  },
  {
    "id": "L11_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Thao tác 'phản đề' (bàn luận mở rộng, lật ngược vấn đề) trong bài nghị luận xã hội có tác dụng gì?",
    "options": [
      "Chỉ để phê phán gay gắt tất cả mọi người xung quanh",
      "Nhằm phủ nhận sạch trơn tất cả những gì mình vừa viết ở đoạn trước",
      "Giúp cái nhìn trở nên toàn diện, khách quan, sâu sắc hơn; tránh suy nghĩ phiến diện, cực đoan một chiều",
      "Là phần không bắt buộc và thường làm giảm tính thuyết phục của bài viết"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: bàn về 'sự tự tin' thì cần phân biệt với 'tự cao, tự đại'; bàn về 'lòng tốt' cần tránh 'sự cả tin mù quáng'.",
    "explanation": "Phản đề và mở rộng giúp lập luận sắc bén, thể hiện tư duy phản biện chín chắn của người viết."
  },
  {
    "id": "L11_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết bài nghị luận về thái độ sống trước thất bại, nếu chỉ đưa ra lời khuyên chung chung 'Chúng ta cần phải cố gắng', bài viết sẽ mắc nhược điểm gì?",
    "options": [
      "Vi phạm quy tắc chính tả tiếng Việt",
      "Sử dụng quá nhiều số liệu khoa học phức tạp",
      "Thiếu chiều sâu lí lẽ, sáo rỗng, mang tính giáo điều hô hào khẩu hiệu mà thiếu sức thuyết phục",
      "Quá chú trọng vào phân tích tâm lí nhân vật văn học"
    ],
    "correctIndex": 2,
    "hint": "Người đọc cần biết 'vì sao thất bại lại có giá trị' và 'vượt qua bằng cách nào'.",
    "explanation": "Nghị luận xã hội cần lập luận sâu sắc, chân thành, gắn với trải nghiệm thực tế của giới trẻ thay vì sáo rỗng."
  },
  {
    "id": "L11_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Để chuyển ý mượt mà giữa các đoạn văn trong bài nghị luận xã hội, người viết nên sử dụng phương tiện nào?",
    "options": [
      "Các từ ngữ chuyển tiếp logic (Tuy nhiên, Bên cạnh đó, Không chỉ vậy, Ngược lại...) và câu chủ đề rõ ràng ở đầu đoạn",
      "Bỏ qua việc liên kết, mỗi đoạn viết một ý hoàn toàn rời rạc",
      "Lặp lại y nguyên câu cuối của đoạn trước làm câu đầu của đoạn sau",
      "Đánh số thứ tự 1, 2, 3 gạch đầu dòng thay cho đoạn văn"
    ],
    "correctIndex": 0,
    "hint": "Mạch lạc và liên kết là tiêu chuẩn quan trọng của văn bản nghị luận.",
    "explanation": "Sử dụng câu chủ đề và phương tiện liên kết giúp dòng chảy tư tưởng thông suốt, dễ theo dõi."
  },
  {
    "id": "L11_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với đề bài bàn về một nhận định có hai vế đối lập hoặc bổ sung (ví dụ: 'Học đi đôi với hành', 'Sống chậm lại để yêu thương nhiều hơn'), cách xử lí luận điểm tốt nhất là gì?",
    "options": [
      "Khẳng định hai vế đó hoàn toàn mâu thuẫn, loại trừ lẫn nhau",
      "Chỉ chọn một vế mà mình thích để phân tích, bỏ qua vế còn lại",
      "Chép lại định nghĩa của từng từ đơn lẻ trong câu",
      "Giải thích từng vế, phân tích mối quan hệ biện chứng tác động qua lại giữa hai vế, không thiên lệch bên nào"
    ],
    "correctIndex": 3,
    "hint": "Hai vế trong một chân lí thường gắn bó hữu cơ với nhau.",
    "explanation": "Làm rõ vai trò của từng vế và mối liên hệ mật thiết giữa chúng thể hiện tư duy biện chứng sắc sảo."
  },
  {
    "id": "L11_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Yếu tố nào giúp bài nghị luận xã hội mang đậm 'dấu ấn cá nhân' và chạm đến cảm xúc người đọc?",
    "options": [
      "Viết càng dài càng tốt bất chấp việc lặp ý",
      "Góc nhìn độc đáo, chân thành, cách diễn đạt giàu hình ảnh kết hợp với suy ngẫm sâu sắc từ trải nghiệm sống",
      "Sử dụng thật nhiều từ ngữ địa phương khó hiểu",
      "Sao chép nguyên văn các bài viết mẫu nổi tiếng trên internet"
    ],
    "correctIndex": 1,
    "hint": "Văn nghị luận không khô khan nếu có sự kết hợp hài hòa giữa lí trí (lí lẽ) và cảm xúc (tâm huyết).",
    "explanation": "Sự chân thành, tư duy độc lập và giọng văn truyền cảm giúp bài nghị luận có sức lay động mạnh mẽ."
  },
  {
    "id": "L11_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề tư tưởng, đạo lí và lối sống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phần 'Bài học nhận thức và hành động' ở cuối bài nghị luận xã hội nên được viết như thế nào để đạt hiệu quả cao nhất?",
    "options": [
      "Chỉ trích thế hệ đi trước và phủ nhận giá trị truyền thống",
      "Rút ra nhận thức đúng đắn và đề xuất những hành động cụ thể, thiết thực, phù hợp với lứa tuổi học sinh/người trẻ",
      "Đưa ra những khẩu hiệu vĩ mô, xa rời thực tế cuộc sống hàng ngày",
      "Tóm tắt lại một tác phẩm văn học đã học ở lớp 10"
    ],
    "correctIndex": 1,
    "hint": "Hành động càng cụ thể, gần gũi với bản thân người viết thì càng chân thật.",
    "explanation": "Liên hệ bản thân thiết thực giúp bài viết khép lại tự nhiên, có giá trị định hướng lối sống rõ ràng."
  },
  {
    "id": "L11_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đề tài nào sau đây thuộc dạng 'nghị luận về một hiện tượng/vấn đề xã hội hiện đại'?",
    "options": [
      "Nguồn gốc ra đời của thể thơ lục bát dân gian",
      "Ảnh hưởng của trí tuệ nhân tạo (AI) và mạng xã hội đối với việc học tập, giao tiếp của giới trẻ",
      "Nghệ thuật miêu tả thiên nhiên trong Thơ Mới",
      "Giá trị nhân đạo trong Truyện Kiều của Nguyễn Du"
    ],
    "correctIndex": 1,
    "hint": "Chú ý những vấn đề thời sự đang diễn ra trong đời sống kinh tế, văn hóa, công nghệ, môi trường.",
    "explanation": "Nghị luận về vấn đề xã hội hiện đại tập trung vào các hiện tượng đời sống đương đại mang tính thời sự và tác động cộng đồng."
  },
  {
    "id": "L11_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nghị luận về một vấn đề xã hội (tích cực hoặc tiêu cực), hai nội dung trọng tâm cần phân tích kĩ là gì?",
    "options": [
      "Nguyên nhân (chủ quan, khách quan) và Hậu quả / Tác động, từ đó đề xuất giải pháp khả thi",
      "Kể lại một giấc mơ cá nhân không liên quan đến thực tế",
      "Phân tích vần nhịp và biện pháp tu từ trong câu văn",
      "Tiểu sử tác giả và hoàn cảnh sáng tác tác phẩm"
    ],
    "correctIndex": 0,
    "hint": "Với một hiện tượng xã hội, cần trả lời: Thực trạng ra sao? Vì sao có? Ảnh hưởng thế nào? Giải quyết ra sao?",
    "explanation": "Nắm vững chuỗi Thực trạng - Nguyên nhân - Tác động - Giải pháp là chìa khóa cho bài nghị luận về hiện tượng đời sống."
  },
  {
    "id": "L11_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thái độ cần có của người viết khi bàn luận về một hiện tượng tiêu cực trong xã hội (ví dụ: bạo lực mạng, rác thải nhựa, lối sống vô cảm) là gì?",
    "options": [
      "Sử dụng ngôn từ thô tục, công kích cá nhân một cách cực đoan",
      "Bàng quan, thờ ơ coi đó là chuyện của người khác",
      "Khách quan, thẳng thắn phê phán trên tinh thần xây dựng, hướng tới giải pháp tích cực và trách nhiệm công dân",
      "Cổ súy cho hiện tượng tiêu cực đó phát triển mạnh hơn"
    ],
    "correctIndex": 2,
    "hint": "Mục đích của nghị luận xã hội là cải thiện nhận thức và làm xã hội tốt đẹp hơn.",
    "explanation": "Thái độ xây dựng, văn minh và tinh thần trách nhiệm tạo nên sức thuyết phục và giá trị nhân văn cho bài viết."
  },
  {
    "id": "L11_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bàn về tác động của mạng xã hội, cách tiếp cận nào thể hiện tư duy toàn diện và công bằng nhất?",
    "options": [
      "Nhìn nhận cả mặt tích cực (kết nối, tri thức, cơ hội) lẫn mặt trái (tin giả, nghiện mạng, áp lực đồng trang lứa) để đề xuất cách sử dụng thông minh",
      "Khẳng định mạng xã hội hoàn toàn độc hại và cần cấm tuyệt đối",
      "Chỉ kể lại một câu chuyện giải trí mình xem được trên mạng",
      "Cho rằng mạng xã hội chỉ toàn lợi ích, không có bất kì rủi ro nào"
    ],
    "correctIndex": 0,
    "hint": "Mọi công cụ công nghệ đều là con dao hai lưỡi tùy thuộc vào cách sử dụng của con người.",
    "explanation": "Đánh giá đa chiều giúp tránh phiến diện và dẫn tới giải pháp sử dụng công nghệ có trách nhiệm."
  },
  {
    "id": "L11_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài nghị luận về 'Bảo vệ môi trường và ứng phó biến đổi khí hậu', giải pháp nào mang tính khả thi và phù hợp nhất với vai trò công dân trẻ?",
    "options": [
      "Chờ đợi các nhà khoa học chế tạo hành tinh mới để di cư",
      "Thay đổi thói quen tiêu dùng xanh (giảm nhựa dùng một lần, tiết kiệm điện nước), phân loại rác và lan tỏa ý thức cộng đồng",
      "Cho rằng việc bảo vệ môi trường chỉ là trách nhiệm riêng của chính phủ",
      "Đề nghị đóng cửa toàn bộ các nhà máy sản xuất trên thế giới ngay lập tức"
    ],
    "correctIndex": 1,
    "hint": "Giải pháp cần đi từ nhận thức, hành động cá nhân đến sự phối hợp với gia đình, nhà trường, xã hội.",
    "explanation": "Giải pháp thiết thực, bắt đầu từ những hành động nhỏ hàng ngày nhưng bền bỉ luôn có giá trị thuyết phục cao."
  },
  {
    "id": "L11_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi sử dụng số liệu thống kê làm bằng chứng cho bài nghị luận về vấn đề xã hội, cần lưu ý điều gì?",
    "options": [
      "Tuyệt đối không bao giờ được nhắc đến số liệu trong văn nghị luận",
      "Liệt kê hàng loạt bảng số liệu dài dòng mà không cần phân tích ý nghĩa",
      "Tự nghĩ ra những con số phần trăm thật ấn tượng để tăng tính kịch tính",
      "Số liệu phải chính xác, có nguồn gốc đáng tin cậy (nếu nhớ chính xác) hoặc diễn đạt ước lượng trung thực, không tự bịa số liệu"
    ],
    "correctIndex": 3,
    "hint": "Tính trung thực khoa học là nguyên tắc hàng đầu của người viết nghị luận.",
    "explanation": "Bằng chứng chính xác tạo uy tín; nếu không nhớ chính xác con số tuyệt đối trong phòng thi, nên nêu xu hướng thực tế rõ ràng thay vì bịa đặt."
  },
  {
    "id": "L11_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hỏi 'Tuổi trẻ cần chuẩn bị hành trang gì trước làn sóng phát triển của Trí tuệ nhân tạo (AI)?' hướng người viết tới luận điểm trọng tâm nào?",
    "options": [
      "Tẩy chay hoàn toàn các thiết bị điện tử và internet",
      "Chỉ tập trung học thuộc lòng kiến thức sách vở cũ mà không tiếp cận công nghệ",
      "Nâng cao năng lực tự học, tư duy phản biện, sáng tạo, đạo đức công nghệ và làm chủ công cụ thay vì phụ thuộc thụ động",
      "Từ bỏ việc học tập vì máy móc sẽ làm thay con người mọi thứ"
    ],
    "correctIndex": 2,
    "hint": "Điều gì làm nên giá trị khác biệt của con người so với máy móc?",
    "explanation": "Con người cần phát huy trí tuệ cảm xúc, năng lực sáng tạo và khả năng làm chủ công nghệ."
  },
  {
    "id": "L11_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi bàn về 'trách nhiệm công dân của thế hệ trẻ trong kỉ nguyên hội nhập', sự kết hợp hài hòa nào cần được nhấn mạnh?",
    "options": [
      "Chỉ quan tâm đến lợi ích kinh tế cá nhân, không cần quan tâm đến cộng đồng",
      "Đóng cửa bảo thủ, từ chối mọi giao lưu văn hóa và công nghệ với thế giới",
      "Hòa tan hoàn toàn vào văn hóa nước ngoài và quên đi tiếng mẹ đẻ",
      "Hội nhập quốc tế, tiếp thu tinh hoa văn hóa - khoa học nhân loại nhưng vẫn giữ gìn, phát huy bản sắc văn hóa dân tộc"
    ],
    "correctIndex": 3,
    "hint": "Nhớ phương châm: 'Hòa nhập chứ không hòa tan'.",
    "explanation": "Công dân toàn cầu bản lĩnh là người vừa có tri thức hiện đại vừa có gốc rễ văn hóa dân tộc vững chắc."
  },
  {
    "id": "L11_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để đề xuất giải pháp trong bài nghị luận xã hội không bị chung chung, người viết nên phân chia giải pháp theo hướng nào?",
    "options": [
      "Theo các cấp độ chủ thể hành động: Từ nhận thức và hành động cá nhân -> Gia đình, nhà trường -> Cơ quan chức năng, xã hội",
      "Chỉ viết một câu duy nhất kêu gọi mọi người cùng cố gắng",
      "Lặp lại phần nguyên nhân dưới dạng câu mệnh lệnh",
      "Đổ toàn bộ trách nhiệm giải quyết lên một cá nhân cụ thể"
    ],
    "correctIndex": 0,
    "hint": "Phân tầng chủ thể giúp giải pháp rõ ràng, đồng bộ và có tính khả thi.",
    "explanation": "Khi xác định rõ ai làm gì (cá nhân - cộng đồng - pháp luật), hệ thống giải pháp trở nên chuyên nghiệp và thuyết phục."
  },
  {
    "id": "L11_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội: Vấn đề xã hội hiện đại và trách nhiệm công dân",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm khác biệt lớn nhất về định hướng viết bài văn nghị luận xã hội ở bậc THPT (GDPT 2018) so với bậc THCS là gì?",
    "options": [
      "Được phép bỏ qua hoàn toàn quy tắc chính tả và ngữ pháp",
      "Chỉ cần viết một đoạn văn ngắn khoảng 5 đến 7 câu",
      "Không cần phải viết phần Mở bài và Kết bài",
      "Đòi hỏi tư duy phản biện sắc bén hơn, biết đối thoại với các góc nhìn trái chiều và lập luận dựa trên bằng chứng đa dạng, xác thực"
    ],
    "correctIndex": 3,
    "hint": "Học sinh lớp 11 cần thể hiện bản lĩnh tư duy độc lập và lập luận đa chiều.",
    "explanation": "Ở lớp 11, bài nghị luận xã hội yêu cầu chiều sâu tư tưởng, khả năng phân tích nguyên nhân gốc rễ và đối thoại quan điểm thuyết phục."
  },
  {
    "id": "L11_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bước đầu tiên và quan trọng nhất khi thực hiện một báo cáo nghiên cứu về một vấn đề văn học là gì?",
    "options": [
      "Viết ngay phần kết luận trước khi đọc tài liệu",
      "Thiết kế trang bìa thật nhiều màu sắc và hình ảnh trang trí",
      "In ấn báo cáo thành nhiều bản để phát cho mọi người",
      "Xác định đề tài, vấn đề nghiên cứu cụ thể và đặt ra các câu hỏi nghiên cứu rõ ràng"
    ],
    "correctIndex": 3,
    "hint": "Muốn nghiên cứu tốt phải biết mình đang đi tìm câu trả lời cho vấn đề gì.",
    "explanation": "Đề tài hẹp, rõ ràng và câu hỏi nghiên cứu định hướng giúp quá trình thu thập tư liệu và triển khai không bị lan man."
  },
  {
    "id": "L11_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cấu trúc cơ bản của một bản báo cáo nghiên cứu văn học gồm những phần chính nào?",
    "options": [
      "Lời cảm ơn -> Mục lục -> Phụ lục tranh ảnh",
      "Chỉ gồm một đoạn văn tóm tắt tác phẩm",
      "Đặt vấn đề (Mở đầu) -> Giải quyết vấn đề (Nội dung nghiên cứu chính) -> Kết luận -> Tài liệu tham khảo",
      "Mở bài -> Kể chuyện vui -> Kết bài"
    ],
    "correctIndex": 2,
    "hint": "Tương tự cấu trúc bài nghiên cứu khoa học thu nhỏ.",
    "explanation": "Một báo cáo nghiên cứu chuẩn gồm: Lí do chọn đề tài/Câu hỏi nghiên cứu, Kết quả nghiên cứu theo các luận điểm, Kết luận và Danh mục tài liệu tham khảo."
  },
  {
    "id": "L11_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc ghi chú nguồn trích dẫn và lập danh mục 'Tài liệu tham khảo' trong báo cáo nghiên cứu có ý nghĩa gì?",
    "options": [
      "Chỉ áp dụng cho các môn khoa học tự nhiên, không cần thiết trong văn học",
      "Đảm bảo tính trung thực khoa học, tôn trọng bản quyền trí tuệ (tránh đạo văn) và giúp người đọc kiểm chứng thông tin",
      "Để làm cho báo cáo dài hơn và trông chuyên nghiệp hơn về hình thức",
      "Là phần phụ không quan trọng, có thể tự bịa tên sách và tác giả"
    ],
    "correctIndex": 1,
    "hint": "Đây là nguyên tắc liêm chính học thuật cơ bản.",
    "explanation": "Trích dẫn nguồn minh bạch là yêu cầu bắt buộc trong nghiên cứu khoa học để tôn trọng tác giả trước và tăng độ tin cậy."
  },
  {
    "id": "L11_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Đề tài nghiên cứu nào sau đây có phạm vi phù hợp nhất cho một báo cáo nghiên cứu văn học của học sinh lớp 11?",
    "options": [
      "Tìm hiểu tất cả các tác phẩm thơ ca của châu Á thế kỉ XX",
      "Đặc điểm không gian và thời gian nghệ thuật trong bài thơ 'Tràng giang' của Huy Cận",
      "Cuộc đời và sự nghiệp của mọi nhà văn trong sách giáo khoa",
      "Lịch sử toàn bộ nền văn học Việt Nam và thế giới từ cổ đại đến nay"
    ],
    "correctIndex": 1,
    "hint": "Đề tài nghiên cứu cần vừa sức, cụ thể, có thể giải quyết sâu sắc trong khuôn khổ một báo cáo.",
    "explanation": "Đề tài thu hẹp vào một phương diện nghệ thuật của một tác phẩm cụ thể giúp học sinh đào sâu phân tích thay vì viết hời hợt."
  },
  {
    "id": "L11_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thu thập tư liệu cho báo cáo nghiên cứu văn học, nguồn tài liệu nào có độ tin cậy học thuật cao nhất?",
    "options": [
      "Các trang web giải trí tổng hợp không có tên tác giả",
      "Lời kể truyền miệng chưa được kiểm chứng của bạn bè",
      "Văn bản tác phẩm chuẩn xác, sách chuyên khảo, tạp chí nghiên cứu văn học uy tín và bài viết của các học giả có tên tuổi",
      "Các bài đăng ẩn danh không rõ nguồn gốc trên mạng xã hội"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt nguồn học thuật đáng tin cậy và nguồn trôi nổi.",
    "explanation": "Sử dụng tư liệu gốc và công trình nghiên cứu uy tín giúp các luận điểm trong báo cáo có cơ sở khoa học vững chắc."
  },
  {
    "id": "L11_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong báo cáo nghiên cứu, 'cước chú' (chú thích ở chân trang) thường được dùng để làm gì?",
    "options": [
      "Lặp lại tiêu đề của báo cáo ở mỗi trang",
      "Viết lời nhắn gửi riêng cho giáo viên chấm bài",
      "Giải thích thuật ngữ, điển cố hoặc ghi rõ nguồn gốc của một ý kiến, câu thơ vừa trích dẫn trong trang đó",
      "Kể thêm một câu chuyện ngoài lề cho vui"
    ],
    "correctIndex": 2,
    "hint": "Chú ý phần chữ nhỏ nằm dưới đường kẻ ngang ở cuối trang sách nghiên cứu.",
    "explanation": "Cước chú giúp cung cấp thông tin bổ trợ và dẫn nguồn chính xác mà không làm ngắt mạch văn chính."
  },
  {
    "id": "L11_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thuyết trình (trình bày) kết quả báo cáo nghiên cứu trước lớp, người nói cần chú ý điều gì để thu hút người nghe?",
    "options": [
      "Tóm tắt các ý chính rõ ràng, kết hợp trình chiếu (slide) trực quan, làm chủ giọng nói, ánh mắt và sẵn sàng trao đổi phản biện",
      "Nói thật nhanh để kết thúc sớm nhất có thể, không trả lời câu hỏi",
      "Cúi đầu đọc nguyên văn toàn bộ bản báo cáo giấy từ đầu đến cuối với giọng đều đều",
      "Đưa toàn bộ chữ lên màn hình chiếu với cỡ chữ thật nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Thuyết trình học thuật khác với đọc thuộc lòng văn bản viết.",
    "explanation": "Ngôn ngữ nói linh hoạt, slide cô đọng (từ khóa, sơ đồ, hình ảnh) và sự tương tác với người nghe làm buổi thuyết trình hiệu quả."
  },
  {
    "id": "L11_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phân biệt sự khác nhau cơ bản giữa một 'bài văn nghị luận văn học thông thường' và một 'báo cáo nghiên cứu văn học'?",
    "options": [
      "Báo cáo nghiên cứu không cần có luận điểm và bằng chứng",
      "Báo cáo nghiên cứu đòi hỏi tính khách quan khoa học cao hơn, có câu hỏi nghiên cứu, phương pháp khảo sát/thống kê tư liệu và hệ thống trích dẫn chuẩn mực",
      "Bài nghị luận văn học không được phép phân tích tác phẩm",
      "Báo cáo nghiên cứu chỉ viết bằng thơ, không viết bằng văn xuôi"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ về tính chất 'khoa học' (khảo sát, thống kê, tổng hợp tài liệu) của báo cáo nghiên cứu.",
    "explanation": "Báo cáo nghiên cứu nhấn mạnh quy trình tìm tòi, khảo sát tư liệu có hệ thống và ngôn ngữ khoa học khách quan."
  },
  {
    "id": "L11_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu thực hiện đề tài 'Khảo sát việc sử dụng từ láy trong bài thơ Tràng giang của Huy Cận', phương pháp nghiên cứu phù hợp nhất là gì?",
    "options": [
      "Phương pháp thực nghiệm hóa học trong phòng thí nghiệm",
      "Phương pháp thống kê, phân loại các từ láy xuất hiện trong văn bản kết hợp với phân tích ngữ nghĩa và giá trị biểu cảm trong ngữ cảnh",
      "Phương pháp phỏng vấn người dân địa phương sống ven sông Hồng",
      "Chỉ đọc cảm nhận cá nhân mà không cần đếm số lượng từ láy"
    ],
    "correctIndex": 1,
    "hint": "Từ khóa của đề tài là 'khảo sát việc sử dụng từ láy'.",
    "explanation": "Kết hợp thống kê định lượng (bao nhiêu từ láy, thuộc loại nào) với phân tích định tính (tác dụng nghệ thuật) tạo nên tính thuyết phục khoa học."
  },
  {
    "id": "L11_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Viết báo cáo nghiên cứu văn học & Thuyết trình học thuật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong phần thảo luận sau khi thuyết trình báo cáo nghiên cứu, nếu gặp một câu hỏi phản biện khó từ bạn học, thái độ ứng xử học thuật chuẩn mực là gì?",
    "options": [
      "Tức giận, cho rằng người hỏi cố tình gây khó dễ và từ chối trả lời",
      "Lắng nghe tôn trọng, cảm ơn người hỏi, trả lời bình tĩnh dựa trên tư liệu đã nghiên cứu và thẳng thắn tiếp thu nếu vấn đề cần tìm hiểu thêm",
      "Bịa ra thông tin sai sự thật để bảo vệ quan điểm bằng mọi giá",
      "Im lặng bỏ về chỗ ngồi ngay lập tức"
    ],
    "correctIndex": 1,
    "hint": "Tranh luận học thuật nhằm tìm kiếm chân lí và hoàn thiện tri thức.",
    "explanation": "Thái độ cầu thị, tôn trọng đối thoại và trung thực trước tri thức là phẩm chất cốt lõi của người nghiên cứu."
  },
  {
    "id": "L11_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm chung nổi bật giữa 'Chiếu cầu hiền' (Ngô Thì Nhậm) và 'Văn tế nghĩa sĩ Cần Giuộc' (Nguyễn Đình Chiểu) là gì?",
    "options": [
      "Đều là những kiệt tác văn nghị luận/chính luận - trữ tình trung đại thấm đẫm tinh thần yêu nước, vì nghĩa lớn và sức thuyết phục lay động lòng người",
      "Đều mang giọng điệu trào phúng, châm biếm xã hội tư sản",
      "Đều do vua Quang Trung trực tiếp sáng tác",
      "Đều được viết bằng thể thơ lục bát dân gian"
    ],
    "correctIndex": 0,
    "hint": "Cả hai tác phẩm đều gắn với vận mệnh đất nước ở những bước ngoặt lịch sử quan trọng.",
    "explanation": "Hai tác phẩm thể hiện trách nhiệm công dân, lòng yêu nước sâu nặng và tài năng nghệ thuật ngôn từ bậc thầy của hai tác giả."
  },
  {
    "id": "L11_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba yếu tố nền tảng cấu thành sức thuyết phục của bất kì văn bản nghị luận nào là gì?",
    "options": [
      "Cốt truyện, nhân vật và lời thoại sân khấu",
      "Luận điểm (rõ ràng, đúng đắn), Lí lẽ (chặt chẽ, logic) và Bằng chứng (chân thực, tiêu biểu)",
      "Vần, nhịp và luật bằng trắc",
      "Hình ảnh minh họa, màu sắc và phông chữ"
    ],
    "correctIndex": 1,
    "hint": "Đây là ba thành tố cốt lõi của văn nghị luận.",
    "explanation": "Luận điểm là ý kiến cần chứng minh; lí lẽ giải thích 'tại sao'; bằng chứng làm sáng tỏ luận điểm bằng thực tế hoặc văn bản."
  },
  {
    "id": "L11_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hai kiểu bài: Nghị luận văn học (NLVH) và Nghị luận xã hội (NLXH), nguồn bằng chứng chủ yếu khác nhau như thế nào?",
    "options": [
      "NLVH lấy bằng chứng từ văn bản nghệ thuật (chi tiết, câu thơ, nhân vật); NLXH lấy bằng chứng từ đời sống thực tế, lịch sử, xã hội",
      "NLVH lấy bằng chứng từ báo chí thời sự; NLXH lấy bằng chứng từ truyện cổ tích",
      "NLVH chỉ lấy dẫn chứng từ toán học; NLXH chỉ lấy dẫn chứng từ thơ ca",
      "Cả hai kiểu bài đều không cần sử dụng bằng chứng"
    ],
    "correctIndex": 0,
    "hint": "Đối tượng bàn luận khác nhau nên nguồn tư liệu chứng minh cũng khác nhau.",
    "explanation": "NLVH bám sát văn bản ngôn từ nghệ thuật; NLXH gắn chặt với thực tiễn đời sống con người và xã hội."
  },
  {
    "id": "L11_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết đoạn văn nghị luận (khoảng 200 chữ), vì sao việc đảm bảo đúng dung lượng và cấu trúc đoạn (diễn dịch, quy nạp hoặc tổng - phân - hợp) lại rất quan trọng?",
    "options": [
      "Giúp ý tưởng cô đọng, tập trung đúng trọng tâm yêu cầu đề bài và giữ cho bài làm cân đối thời gian",
      "Vì nếu viết dài hơn sẽ bị trừ toàn bộ điểm bài thi",
      "Để người viết không cần phải đưa ra lí lẽ và dẫn chứng",
      "Chỉ để trang giấy trông đẹp mắt hơn"
    ],
    "correctIndex": 0,
    "hint": "Đoạn văn 200 chữ chỉ có 1 đoạn duy nhất (không xuống dòng ngắt đoạn giữa chừng).",
    "explanation": "Viết đoạn văn đúng cấu trúc giúp giải quyết dứt điểm một khía cạnh vấn đề một cách sắc sảo, tránh lan man."
  },
  {
    "id": "L11_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Lỗi 'lạc đề' hoặc 'lệch trọng tâm' khi làm bài nghị luận thường xuất phát từ nguyên nhân nào?",
    "options": [
      "Viết chữ quá đẹp và trình bày sạch sẽ",
      "Sử dụng các từ nối chuyển đoạn hợp lí",
      "Không phân tích kĩ yêu cầu đề bài (từ khóa, phạm vi tư liệu, thao tác chính) trước khi lập dàn ý",
      "Dành 5 phút để lập dàn ý sơ lược trước khi viết"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ đề chỉ hỏi 'phân tích diễn biến tâm trạng Thúy Kiều trong 12 câu đầu Trao duyên' nhưng lại phân tích cả tác phẩm Truyện Kiều.",
    "explanation": "Đọc kĩ đề, gạch chân từ khóa và lập dàn ý nhanh là cách tốt nhất để bám sát trọng tâm."
  },
  {
    "id": "L11_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong văn nghị luận, câu văn 'Có người cho rằng mạng xã hội chỉ gây hại, nhưng thực tế cho thấy nếu biết chọn lọc, nó là kho tri thức vô giá' thể hiện thao tác lập luận nào?",
    "options": [
      "Thao tác liệt kê thuần túy",
      "Thao tác so sánh tu từ",
      "Thao tác miêu tả cảnh vật",
      "Thao tác bác bỏ kết hợp bình luận (đối thoại với ý kiến trái chiều)"
    ],
    "correctIndex": 3,
    "hint": "Nêu ra một quan điểm phiến diện rồi dùng thực tế để điều chỉnh lại.",
    "explanation": "Thao tác bác bỏ giúp làm rõ tính đúng đắn của quan điểm mình bảo vệ bằng cách chỉ ra chỗ chưa hợp lí của ý kiến khác."
  },
  {
    "id": "L11_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi trích dẫn một câu danh ngôn trong bài nghị luận xã hội mà không nhớ chính xác từng chữ hoặc tên tác giả, cách xử lí trung thực nhất là gì?",
    "options": [
      "Tự bịa ra một cái tên nhà triết học nước ngoài nghe cho hay",
      "Bỏ trắng phần thân bài không viết nữa",
      "Vẫn đặt trong dấu ngoặc kép dù biết mình viết sai hoàn toàn",
      "Diễn đạt lại ý nghĩa của câu nói đó bằng lời văn gián tiếp (không đặt trong ngoặc kép) và không tự gán tên tác giả sai"
    ],
    "correctIndex": 3,
    "hint": "Dấu ngoặc kép chỉ dùng cho trích dẫn nguyên văn chính xác.",
    "explanation": "Diễn đạt gián tiếp đảm bảo giữ được ý hay mà không mắc lỗi sai kiến thức hay thiếu trung thực."
  },
  {
    "id": "L11_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Làm thế nào để nâng cao tính 'học thuật' và 'thuyết phục' trong bài viết nghị luận lớp 11?",
    "options": [
      "Chỉ dựa vào cảm xúc nhất thời, không cần lập luận logic",
      "Sử dụng thuật ngữ chuyên môn chính xác, lập luận có cơ sở lí luận và thực tiễn rõ ràng, tránh cảm tính chủ quan",
      "Viết theo văn phong trò chuyện suồng sã hàng ngày",
      "Dùng thật nhiều từ cảm thán và dấu chấm than ở cuối mỗi câu"
    ],
    "correctIndex": 1,
    "hint": "Giọng văn nghị luận cần chuẩn mực, khách quan, sắc sảo mà vẫn truyền cảm.",
    "explanation": "Ngôn ngữ chuẩn mực, thuật ngữ chính xác (như điểm nhìn, tứ thơ, phản đề, luận điểm) giúp bài viết có chiều sâu."
  },
  {
    "id": "L11_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một bài nghị luận văn học so sánh hai tác phẩm (ví dụ: hình tượng người phụ nữ trong 'Truyện Kiều' và 'Tiễn dặn người yêu'), lỗi cấu trúc cần tránh là gì?",
    "options": [
      "Giới thiệu cả hai tác giả, tác phẩm ở phần Mở bài",
      "Có đoạn văn riêng chỉ ra điểm tương đồng và khác biệt về nghệ thuật, nội dung",
      "Đánh giá đóng góp riêng của mỗi tác phẩm ở phần Kết luận",
      "Chỉ phân tích lần lượt hai tác phẩm một cách tách rời mà quên không có đoạn/ý đối chiếu chỉ ra điểm giống, khác và lí giải nguyên nhân"
    ],
    "correctIndex": 3,
    "hint": "Mục tiêu của bài so sánh là thấy được sự gặp gỡ và nét độc đáo riêng chứ không phải ghép hai bài văn đơn lẻ.",
    "explanation": "Phần đối chiếu (tương đồng - khác biệt - lí giải từ bối cảnh, phong cách, thể loại) là linh hồn của bài nghị luận so sánh."
  },
  {
    "id": "L11_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Văn nghị luận & Phương pháp viết bài học thuật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi lập dàn ý cho một đề bài nghị luận tổng hợp trong kì thi, việc phân bổ thời gian và dung lượng hợp lí nhất là gì?",
    "options": [
      "Mở bài và Kết bài ngắn gọn (khoảng 10-15% dung lượng mỗi phần); dồn 70-80% thời gian và dung lượng cho phần Thân bài giải quyết trọng tâm",
      "Bỏ qua phần Kết bài để tiết kiệm thời gian",
      "Viết Mở bài thật dài chiếm một nửa bài thi",
      "Dành toàn bộ thời gian để giải thích một từ khóa đơn giản"
    ],
    "correctIndex": 0,
    "hint": "Trọng tâm điểm số của bài nghị luận nằm ở hệ thống luận điểm và phân tích trong Thân bài.",
    "explanation": "Phân bổ dung lượng cân đối giúp bài viết hoàn chỉnh về bố cục và đào sâu được vấn đề cốt lõi."
  },
  {
    "id": "L11_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu hiệu cơ bản nhất để nhận biết thể thơ tự do trong các câu hỏi Đọc hiểu văn bản thơ là gì?",
    "options": [
      "Số tiếng (chữ) trong mỗi dòng thơ không đều nhau, không bị gò bó bởi số câu hay niêm luật cố định",
      "Các dòng thơ luân phiên 6 tiếng và 8 tiếng nối tiếp nhau",
      "Bắt buộc phải gieo vần ở tiếng thứ 6 của dòng chẵn",
      "Mỗi dòng thơ luôn có đúng 7 tiếng và bài thơ chỉ có 8 dòng"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt thơ tự do với thơ lục bát (6-8), thơ Đường luật (5 chữ, 7 chữ cố định).",
    "explanation": "Thơ tự do không quy định số tiếng mỗi dòng, số dòng mỗi khổ hay cách gieo vần cố định, giúp nhà thơ biểu đạt cảm xúc phóng khoáng."
  },
  {
    "id": "L11_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một văn bản thơ, 'cảm hứng chủ đạo' được hiểu là gì?",
    "options": [
      "Hoàn cảnh địa lí nơi bài thơ được xuất bản lần đầu",
      "Trạng thái tình cảm mãnh liệt, tư tưởng xuyên suốt gắn liền với đánh giá của tác giả chi phối toàn bộ bài thơ",
      "Tên riêng của nhân vật lịch sử được nhắc đến trong nhan đề",
      "Số lượng các biện pháp tu từ so sánh có trong bài thơ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ cảm hứng chủ đạo của 'Vội vàng' là niềm say mê cuộc sống trần thế; của 'Tràng giang' là nỗi sầu vũ trụ và tình quê.",
    "explanation": "Cảm hứng chủ đạo là mạch tình cảm - thái độ sâu sắc nhất mà tác giả gửi gắm xuyên suốt tác phẩm."
  },
  {
    "id": "L11_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế nào là 'vắt dòng' (enjambement) trong thơ hiện đại?",
    "options": [
      "Việc lặp lại nguyên vẹn khổ thơ đầu ở cuối bài thơ",
      "Cách gieo vần chân liên tiếp ở tất cả các dòng thơ",
      "Hiện tượng câu văn pháp chưa kết thúc trọn vẹn về nghĩa ở cuối dòng thơ mà tràn xuống dòng thơ tiếp theo",
      "Cách viết hai câu thơ đối xứng hoàn toàn về từ loại và thanh điệu"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ trong 'Vội vàng': 'Tôi muốn ôm / Cả sự sống mới bắt đầu mơn mởn'.",
    "explanation": "Kĩ thuật vắt dòng tạo sự liền mạch gấp gáp của cảm xúc hoặc gây bất ngờ, nhấn mạnh hình ảnh ở dòng tiếp theo."
  },
  {
    "id": "L11_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi câu hỏi Đọc hiểu yêu cầu 'Xác định hình ảnh trung tâm/biểu tượng trong đoạn thơ', học sinh cần dựa vào đâu?",
    "options": [
      "Hình ảnh xuất hiện nhiều lần, mang sức gợi đa nghĩa, gắn kết chặt chẽ với tư tưởng và cảm xúc của chủ thể trữ tình",
      "Bất kì danh từ chỉ đồ vật nào xuất hiện một lần trong bài",
      "Từ ngữ đứng ở vị trí cuối cùng của dòng thơ cuối",
      "Tên tác giả ghi ở cuối văn bản"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: 'con tàu' trong 'Hai đứa trẻ', 'cành củi khô' trong 'Tràng giang', 'mặt trời chân lí' trong 'Từ ấy'.",
    "explanation": "Hình ảnh biểu tượng vừa có nghĩa thực vừa hàm chứa tầng nghĩa tinh thần sâu xa đại diện cho tư tưởng bài thơ."
  },
  {
    "id": "L11_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn thơ: 'Quê hương là con diều biếc / Tuổi thơ con thả trên đồng / Quê hương là con đò nhỏ / Êm đềm khua nước ven sông' (Đỗ Trung Quân), từ 'là' và cấu trúc lặp lại tạo hiệu quả gì?",
    "options": [
      "Liệt kê các phương tiện giao thông đường thủy và đường hàng không",
      "Thể hiện thái độ chê bai cuộc sống nghèo khó ở nông thôn",
      "Định nghĩa quê hương bằng những hình ảnh bình dị, thân thuộc của tuổi thơ, gợi tình yêu quê tha thiết",
      "Nhấn mạnh sự xa cách, lạnh lẽo giữa con người với thiên nhiên"
    ],
    "correctIndex": 2,
    "hint": "Chú ý biện pháp so sánh kết hợp điệp ngữ 'Quê hương là...'.",
    "explanation": "Phép so sánh và điệp ngữ biến khái niệm trừu tượng 'quê hương' thành những kỉ niệm cụ thể, ngọt ngào và thiêng liêng."
  },
  {
    "id": "L11_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau giữa 'chủ thể trữ tình trực tiếp' và 'chủ thể trữ tình ẩn' trong văn bản thơ là gì?",
    "options": [
      "Chủ thể trực tiếp chỉ có trong thơ trung đại; chủ thể ẩn chỉ có trong thơ hiện đại",
      "Chủ thể trực tiếp xưng 'tôi', 'ta', 'anh', 'em'...; chủ thể ẩn không xuất hiện đại từ xưng hô mà bộc lộ cảm xúc qua cách nhìn, miêu tả cảnh vật",
      "Chủ thể trực tiếp luôn là nhân vật phản diện; chủ thể ẩn luôn là anh hùng",
      "Không có sự khác nhau nào, mọi bài thơ đều bắt buộc phải có chữ 'tôi'"
    ],
    "correctIndex": 1,
    "hint": "So sánh 'Vội vàng' ('Tôi muốn tắt nắng đi...') với 'Chiều xuân' của Anh Thơ.",
    "explanation": "Nhận diện đúng hình thức xuất hiện của chủ thể trữ tình giúp xác định chính xác điểm tựa cảm xúc của bài thơ."
  },
  {
    "id": "L11_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi trả lời câu hỏi Đọc hiểu mức độ thông hiểu: 'Anh/chị hiểu như thế nào về nội dung hai dòng thơ sau?', cách trả lời đầy đủ nhất là gì?",
    "options": [
      "Chỉ chép lại nguyên văn hai dòng thơ đó vào bài làm",
      "Giải thích nghĩa tường minh (nghĩa đen) của câu thơ rồi suy ra nghĩa hàm ẩn (thông điệp, tình cảm tác giả gửi gắm)",
      "Kể lại tiểu sử của tác giả từ khi mới sinh ra",
      "Trả lời ngắn gọn bằng một từ 'Hay' hoặc 'Rất cảm động'"
    ],
    "correctIndex": 1,
    "hint": "Luôn đi từ lớp nghĩa bề mặt của ngôn từ đến tầng ý nghĩa sâu xa.",
    "explanation": "Cách trả lời hai lớp nghĩa (nghĩa trực tiếp + nghĩa biểu tượng/thông điệp) đảm bảo không sót ý trong biểu điểm Đọc hiểu."
  },
  {
    "id": "L11_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Yếu tố 'tượng trưng' trong một bài thơ (như thơ Hàn Mặc Tử, Xuân Diệu, Bích Khê...) thường có đặc điểm nhận diện nào?",
    "options": [
      "Hoàn toàn không sử dụng bất kì hình ảnh thiên nhiên nào",
      "Sử dụng hình ảnh giàu tính gợi, sự tương giao giác quan và những liên tưởng bất ngờ để diễn đạt thế giới tâm linh, vô hình",
      "Chỉ dùng các con số thống kê chính xác",
      "Kể chuyện theo trình tự thời gian rõ ràng, dễ hiểu như văn xuôi"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại 'ánh sáng chớp hàng mi', 'trăng nhập vào dây cung nguyệt lạnh'.",
    "explanation": "Thơ tượng trưng coi trọng nhạc điệu và sự gợi cảm huyền ảo của biểu tượng hơn là miêu tả hiện thực trực tiếp."
  },
  {
    "id": "L11_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với câu hỏi vận dụng trong Đọc hiểu thơ: 'Thông điệp nào của đoạn thơ có ý nghĩa nhất đối với anh/chị? Vì sao?', tiêu chí chấm điểm quan trọng nhất là gì?",
    "options": [
      "Viết một bài văn dài 3 trang giấy cho câu hỏi 1 điểm",
      "Thông điệp rút ra phải phù hợp với nội dung văn bản, tích cực, nhân văn và có lí giải thuyết phục bằng 2-3 câu văn mạch lạc",
      "Chỉ cần nêu tên thông điệp mà không cần giải thích lí do",
      "Nêu một thông điệp hoàn toàn trái ngược với tinh thần bài thơ"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hai vế của câu hỏi: 'Thông điệp gì?' và 'Vì sao?'.",
    "explanation": "Câu trả lời cần súc tích, đúng trọng tâm đạo đức - nhân văn và giải thích rõ tác động của thông điệp đến nhận thức bản thân."
  },
  {
    "id": "L11_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản thơ - Thể thơ, hình ảnh và chủ thể trữ tình",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi xác định 'giọng điệu' của một bài thơ trong phần Đọc hiểu, ta cần căn cứ vào những dấu hiệu nào?",
    "options": [
      "Năm xuất bản của tập thơ",
      "Hệ thống từ ngữ cảm thán, câu hỏi tu từ, nhịp điệu nhanh hay chậm, cách dùng thanh bằng/trắc và thái độ của chủ thể trữ tình",
      "Cỡ chữ in đậm hay in nghiêng trong đề thi",
      "Số lượng khổ thơ chẵn hay lẻ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: giọng điệu sôi nổi, thiết tha ('Vội vàng'); giọng trầm lắng, man mác ('Tràng giang'); giọng mỉa mai ('Lai Tân').",
    "explanation": "Giọng điệu là thái độ tình cảm toát ra từ toàn bộ tổ chức ngôn từ và nhịp điệu của bài thơ."
  },
  {
    "id": "L11_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự khác nhau cơ bản giữa người kể chuyện ngôi thứ nhất và người kể chuyện ngôi thứ ba là gì?",
    "options": [
      "Ngôi thứ nhất xưng 'tôi' (tham gia hoặc chứng kiến trực tiếp câu chuyện); ngôi thứ ba giấu mình, gọi nhân vật bằng tên riêng hoặc 'hắn', 'y', 'nàng'...",
      "Ngôi thứ nhất chỉ dùng trong truyện cổ tích; ngôi thứ ba chỉ dùng trong nhật kí",
      "Ngôi thứ nhất biết hết mọi suy nghĩ thầm kín của tất cả nhân vật; ngôi thứ ba không biết gì",
      "Ngôi thứ nhất luôn viết bằng thơ; ngôi thứ ba luôn viết bằng kịch"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: 'Chí Phèo' kể ở ngôi thứ ba, còn 'Chí Phèo' nếu do nhân vật xưng 'tôi' kể lại thì là ngôi thứ nhất.",
    "explanation": "Ngôi kể xác định vị trí giao tiếp của người kể chuyện đối với câu chuyện và người đọc."
  },
  {
    "id": "L11_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Điểm nhìn' trong văn bản tự sự là gì?",
    "options": [
      "Kết thúc có hậu hay bi thảm của tác phẩm",
      "Vị trí, góc độ mà từ đó người kể chuyện quan sát, cảm nhận, đánh giá sự việc và nhân vật",
      "Khoảng cách địa lí từ nhà tác giả đến bối cảnh câu chuyện",
      "Số chương mục được chia trong một cuốn tiểu thuyết"
    ],
    "correctIndex": 1,
    "hint": "Có thể là điểm nhìn bên ngoài (chỉ thấy hành động) hoặc điểm nhìn bên trong (thấu suốt tâm lí nhân vật).",
    "explanation": "Điểm nhìn trần thuật giúp định hướng cách người đọc nhìn nhận thế giới nghệ thuật trong truyện."
  },
  {
    "id": "L11_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế nào là 'chi tiết nghệ thuật tiêu biểu' (chi tiết đắt) trong một truyện ngắn?",
    "options": [
      "Tất cả mọi đồ vật được liệt kê trong căn phòng của nhân vật",
      "Những tiểu tiết nhỏ nhưng mang sức chứa lớn về tư tưởng, cảm xúc, có khả năng soi sáng tính cách nhân vật hoặc chủ đề tác phẩm",
      "Những đoạn văn dài miêu tả thời tiết không liên quan đến cốt truyện",
      "Phần lời giới thiệu tên nhà xuất bản ở bìa sách"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: 'bát cháo hành' trong Chí Phèo, 'dòng nước mắt rỉ vào kẽ miệng' của viên quản ngục trong Chữ người tử tù.",
    "explanation": "Chi tiết đắt giá là điểm hội tụ của nghệ thuật kể chuyện, tạo nên dư ba sâu sắc cho người đọc."
  },
  {
    "id": "L11_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc sử dụng ngôi kể thứ ba nhưng lại đặt điểm nhìn gắn với tâm trạng của một nhân vật (điểm nhìn bên trong, lời nửa trực tiếp) mang lại hiệu quả nghệ thuật gì?",
    "options": [
      "Vừa giữ được tính khách quan của người kể chuyện ngôi thứ ba, vừa đào sâu tinh tế thế giới nội tâm phức tạp của nhân vật",
      "Khiến người đọc không thể biết tên của nhân vật chính",
      "Rút ngắn câu chuyện xuống chỉ còn một câu văn",
      "Làm cho câu chuyện trở nên khô khan, thiếu cảm xúc"
    ],
    "correctIndex": 0,
    "hint": "Nam Cao và Thạch Lam sử dụng rất thành công kĩ thuật này trong 'Chí Phèo' và 'Hai đứa trẻ'.",
    "explanation": "Đây là kĩ thuật trần thuật hiện đại giúp người đọc vừa quan sát bao quát vừa đồng cảm sâu sắc với nỗi niềm nhân vật."
  },
  {
    "id": "L11_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi một truyện ngắn có 'sự dịch chuyển điểm nhìn' (ví dụ: từ cái nhìn khinh bỉ của người làng sang cái nhìn đồng cảm của tác giả và nhân vật), tác dụng chính là gì?",
    "options": [
      "Giúp nhìn nhận con người và sự việc một cách đa chiều, sâu sắc hơn, tránh cái nhìn phiến diện một chiều",
      "Chứng tỏ tác giả quên mất mình đang kể ở ngôi nào",
      "Để kéo dài số trang in của tác phẩm",
      "Làm rối loạn cốt truyện khiến người đọc không hiểu nhân vật là ai"
    ],
    "correctIndex": 0,
    "hint": "Nhìn một con người từ nhiều góc độ sẽ thấy được bản chất thật ẩn sau vẻ bề ngoài.",
    "explanation": "Sự thay đổi điểm nhìn tạo tính đối thoại, mở rộng chiều sâu nhân đạo cho tác phẩm tự sự."
  },
  {
    "id": "L11_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Dấu hiệu nào giúp nhận biết 'lời người kể chuyện' và 'lời nhân vật' trong một đoạn trích truyện?",
    "options": [
      "Lời người kể chuyện luôn viết bằng chữ in hoa toàn bộ",
      "Cả hai loại lời này luôn giống hệt nhau về ngôi xưng",
      "Lời nhân vật thường đặt trong dấu ngoặc kép hoặc sau gạch đầu dòng (đối thoại) hoặc mang sắc thái khẩu ngữ, cảm xúc riêng; lời người kể chuyện dùng để dẫn dắt, miêu tả, bình luận",
      "Lời nhân vật không bao giờ có dấu chấm câu"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt lời của người dẫn chuyện với lời nói trực tiếp/độc thoại của nhân vật.",
    "explanation": "Nhận diện đúng ranh giới và sự giao thoa giữa lời người kể chuyện và lời nhân vật là kĩ năng đọc hiểu truyện cơ bản."
  },
  {
    "id": "L11_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu hỏi Đọc hiểu truyện: 'Nêu ý nghĩa của chi tiết X trong đoạn trích', người học cần trả lời theo hướng nào?",
    "options": [
      "Chỉ cần chép lại câu văn có chứa chi tiết X",
      "Đoán giá tiền của đồ vật được nhắc đến trong chi tiết X",
      "Chỉ ra chi tiết đó góp phần thể hiện đặc điểm tính cách/tâm lí nào của nhân vật, thúc đẩy cốt truyện ra sao và gửi gắm tư tưởng gì của tác giả",
      "Phủ nhận sự tồn tại của chi tiết X trong thực tế"
    ],
    "correctIndex": 2,
    "hint": "Một chi tiết nghệ thuật luôn phục vụ cho nhân vật, cốt truyện hoặc chủ đề.",
    "explanation": "Phân tích ý nghĩa chi tiết phải gắn kết với chỉnh thể tác phẩm để thấy dụng ý nghệ thuật của nhà văn."
  },
  {
    "id": "L11_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thế nào là 'truyện lồng truyện' (hoặc kết cấu đa tầng) trong nghệ thuật tự sự?",
    "options": [
      "Truyện có hai nhân vật chính cùng tên gọi",
      "Truyện được viết song ngữ Việt - Anh",
      "Một cuốn sách in gộp hai tác phẩm của hai tác giả khác nhau",
      "Trong một câu chuyện khung bên ngoài có chứa đựng một hoặc nhiều câu chuyện khác được nhân vật kể lại"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ cấu trúc một nhân vật ngồi nghe người khác kể lại một câu chuyện quá khứ đầy ý nghĩa.",
    "explanation": "Kết cấu truyện lồng truyện tạo độ lùi thời gian, tăng tính khách quan hoặc tạo sự đối chiếu soi sáng giữa quá khứ và hiện tại."
  },
  {
    "id": "L11_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặc trưng của 'kết thúc mở' trong nhiều truyện ngắn hiện đại là gì?",
    "options": [
      "Không giải quyết triệt để mọi số phận theo khuôn mẫu có hậu hay bi kịch khép kín mà để ngỏ cho người đọc tự suy ngẫm, đồng sáng tạo",
      "Tác giả bỏ dở bản thảo vì không đủ thời gian viết tiếp",
      "Trang cuối cùng của cuốn sách bị in thiếu chữ",
      "Nhân vật chính chắc chắn kết hôn và sống hạnh phúc mãi mãi"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ về cái kết của 'Chí Phèo' (hình ảnh cái lò gạch cũ) hay 'Hai đứa trẻ' (đêm tối bao bọc chung quanh).",
    "explanation": "Kết thúc mở tạo dư âm trăn trở, mời gọi người đọc tiếp tục đối thoại với những vấn đề xã hội mà tác phẩm đặt ra."
  },
  {
    "id": "L11_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản truyện - Ngôi kể, điểm nhìn và chi tiết nghệ thuật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi tóm tắt một đoạn trích truyện mới trong đề thi Đọc hiểu, nguyên tắc nào cần tuân thủ?",
    "options": [
      "Ngắn gọn, khách quan, giữ đúng trình tự các sự kiện chính và nhân vật trung tâm, không thêm thắt bình luận chủ quan",
      "Thay đổi toàn bộ tên nhân vật trong đề bài",
      "Viết dài hơn cả đoạn trích gốc và thêm nhiều chi tiết tưởng tượng",
      "Chỉ chép lại các câu đối thoại mà bỏ qua lời dẫn chuyện"
    ],
    "correctIndex": 0,
    "hint": "Tóm tắt khác với phân tích bình luận.",
    "explanation": "Bản tóm tắt tốt chỉ giữ lại cốt lõi sự việc, đảm bảo tính chính xác và cô đọng."
  },
  {
    "id": "L11_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản nghị luận, 'luận đề' khác với 'luận điểm' ở điểm nào?",
    "options": [
      "Luận đề dùng cho văn xuôi; luận điểm chỉ dùng cho thơ ca",
      "Hai khái niệm này hoàn toàn giống nhau, có thể thay thế cho nhau mọi lúc",
      "Luận đề là vấn đề trung tâm bao trùm toàn bộ văn bản; luận điểm là các ý kiến nhỏ triển khai từng khía cạnh để làm sáng tỏ luận đề",
      "Luận đề nằm ở cuối bài; luận điểm luôn nằm ở nhan đề"
    ],
    "correctIndex": 2,
    "hint": "Một văn bản nghị luận thường chỉ có một luận đề nhưng có nhiều luận điểm.",
    "explanation": "Luận đề là vấn đề cốt lõi toàn bài; hệ thống luận điểm đóng vai trò như các trụ cột chứng minh cho luận đề đó."
  },
  {
    "id": "L11_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chính của 'văn bản thông tin' (theo chương trình GDPT 2018) là gì?",
    "options": [
      "Xây dựng các nhân vật hư cấu để giải trí",
      "Thuyết phục người đọc nghe theo một quan điểm triết học trừu tượng",
      "Cung cấp thông tin chính xác, khách quan, tin cậy về sự vật, hiện tượng, quy trình hoặc vấn đề đời sống cho người đọc",
      "Bộc lộ cảm xúc trữ tình lãng mạn của cái tôi cá nhân"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: bản tin báo chí, bài viết khoa học phổ thông, hướng dẫn sử dụng, infographic...",
    "explanation": "Văn bản thông tin đặt tính chính xác, khách quan, rõ ràng và cập nhật lên hàng đầu."
  },
  {
    "id": "L11_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các 'phương tiện phi ngôn ngữ' thường xuất hiện trong văn bản thông tin gồm những gì?",
    "options": [
      "Các biện pháp tu từ ẩn dụ, hoán dụ, nhân hóa",
      "Lời độc thoại nội tâm của nhân vật",
      "Cách gieo vần lục bát và ngắt nhịp thơ",
      "Hình ảnh, biểu đồ, bảng số liệu, sơ đồ, bản đồ, kí hiệu màu sắc"
    ],
    "correctIndex": 3,
    "hint": "Những yếu tố không phải là chữ viết (ngôn ngữ) nhưng truyền tải thông tin trực quan.",
    "explanation": "Phương tiện phi ngôn ngữ giúp cụ thể hóa số liệu, trực quan hóa thông tin và tăng sức hấp dẫn cho văn bản."
  },
  {
    "id": "L11_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc hiểu văn bản thông tin, phần 'sa-pô' (chapeau - đoạn văn ngắn in đậm ngay dưới nhan đề bài báo) có vai trò gì?",
    "options": [
      "Là lời kết thúc bài viết và cảm ơn độc giả",
      "Là phần giải thích nghĩa các từ Hán Việt khó",
      "Tóm tắt nội dung cốt lõi, khơi gợi sự tò mò và định hướng thông tin chính của toàn bài viết",
      "Ghi tên nhà in và giá bán của tờ báo"
    ],
    "correctIndex": 2,
    "hint": "Quan sát cấu trúc một bài báo điện tử hoặc báo in thông thường.",
    "explanation": "Sa-pô giúp người đọc nắm bắt nhanh thông điệp trọng tâm trước khi đọc chi tiết toàn văn bản."
  },
  {
    "id": "L11_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong văn bản nghị luận, việc kết hợp yếu tố 'tự sự' hoặc 'miêu tả' vào bài viết có tác dụng gì?",
    "options": [
      "Làm cho lí lẽ bớt khô khan, tăng tính sinh động, gợi cảm và sức thuyết phục cho bằng chứng",
      "Biến văn bản nghị luận thành một truyện ngắn hư cấu hoàn toàn",
      "Che giấu sự thiếu hụt luận điểm của người viết",
      "Làm loãng trọng tâm vấn đề đang bàn luận"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ kể lại một câu chuyện ngắn có thật hoặc miêu tả một hình ảnh ấn tượng để minh họa cho lí lẽ.",
    "explanation": "Các yếu tố biểu cảm, tự sự, miêu tả khi dùng tiết chế sẽ bổ trợ đắc lực cho mạch lập luận chính."
  },
  {
    "id": "L11_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "application",
    "difficulty": "medium",
    "question": "Để đánh giá độ tin cậy của một văn bản thông tin trên internet, người đọc cần kiểm tra tiêu chí nào?",
    "options": [
      "Tiêu đề giật gân, gây sốc và sử dụng nhiều dấu chấm than",
      "Số lượng lượt thích (like) và bình luận trên mạng xã hội",
      "Bài viết có chứa nhiều màu sắc rực rỡ hay không",
      "Nguồn gốc xuất bản uy tín, tên tác giả rõ ràng, thời gian cập nhật, số liệu có trích dẫn nguồn kiểm chứng và thái độ khách quan"
    ],
    "correctIndex": 3,
    "hint": "Kĩ năng phân biệt tin thật và tin giả (fake news) trong thời đại số.",
    "explanation": "Kiểm chứng nguồn tin, tác giả và bằng chứng khách quan là kĩ năng thiết yếu khi đọc văn bản thông tin."
  },
  {
    "id": "L11_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách tổ chức thông tin phổ biến theo 'mối quan hệ nhân - quả' trong văn bản thông tin thường trả lời những câu hỏi nào?",
    "options": [
      "Hai sự vật này có điểm gì giống và khác nhau?",
      "Hiện tượng này xảy ra do những nguyên nhân nào và dẫn đến những hệ quả gì?",
      "Quy trình thực hiện gồm mấy bước?",
      "Sự kiện diễn ra theo thứ tự thời gian từ sáng đến tối ra sao?"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hai vế 'Nguyên nhân' và 'Kết quả'.",
    "explanation": "Cấu trúc nhân - quả thường dùng trong các bài viết phân tích hiện tượng tự nhiên, môi trường, kinh tế, xã hội."
  },
  {
    "id": "L11_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi một văn bản thông tin kết hợp sử dụng biểu đồ thống kê bên cạnh lời văn thuyết minh, tác dụng phối hợp này là gì?",
    "options": [
      "Khiến người đọc mất tập trung vào nội dung chính",
      "Biểu đồ chỉ dùng để trang trí cho trang giấy đỡ trống trải",
      "Lời văn giải thích nguyên nhân, xu hướng; biểu đồ trực quan hóa số liệu giúp người đọc so sánh nhanh, tăng tính khách quan và thuyết phục",
      "Nhằm thay thế hoàn toàn chữ viết trong văn bản"
    ],
    "correctIndex": 2,
    "hint": "Sự bổ trợ giữa kênh chữ (ngôn ngữ) và kênh hình (phi ngôn ngữ).",
    "explanation": "Văn bản đa phương thức kết hợp ngôn ngữ và phi ngôn ngữ giúp truyền tải lượng thông tin lớn một cách hiệu quả nhất."
  },
  {
    "id": "L11_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn bản nghị luận, nếu người viết sử dụng 'bằng chứng chủ quan' (chỉ là suy đoán cá nhân, chưa kiểm chứng) thay cho bằng chứng khách quan, hệ quả là gì?",
    "options": [
      "Không ảnh hưởng gì đến chất lượng bài nghị luận",
      "Thể hiện bản lĩnh sáng tạo nghệ thuật độc đáo",
      "Giúp bài viết trở nên sâu sắc và khoa học hơn",
      "Làm giảm tính thuyết phục, khiến lập luận trở nên phiến diện và dễ bị người đọc phản bác"
    ],
    "correctIndex": 3,
    "hint": "Nghị luận đòi hỏi bằng chứng có thật, được thừa nhận rộng rãi.",
    "explanation": "Bằng chứng thiếu kiểm chứng làm suy yếu toàn bộ chuỗi lí lẽ và uy tín của người viết."
  },
  {
    "id": "L11_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu văn bản nghị luận & Văn bản thông tin",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi trả lời câu hỏi Đọc hiểu: 'Nêu thái độ, quan điểm của tác giả thể hiện trong văn bản nghị luận trên', học sinh cần căn cứ vào đâu?",
    "options": [
      "Tên nhà xuất bản và năm in của cuốn sách",
      "Các từ ngữ biểu lộ đánh giá (tán thành, phản đối, trân trọng, phê phán), giọng điệu lập luận và luận điểm kết luận của văn bản",
      "Ý kiến cá nhân của riêng học sinh mà không cần đọc văn bản",
      "Số lượng từ ngữ trong văn bản"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt 'quan điểm của tác giả trong văn bản' với 'quan điểm riêng của bản thân em'.",
    "explanation": "Bám sát từ ngữ đánh giá và giọng điệu giúp xác định chính xác lập trường tư tưởng của tác giả."
  },
  {
    "id": "L11_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp tu từ 'nói mỉa' (châm biếm bằng cách nói ngược lại ý thật) có đặc điểm nhận diện nào?",
    "options": [
      "Lặp lại một từ hoặc cụm từ ở đầu nhiều dòng thơ liên tiếp",
      "So sánh trực tiếp hai sự vật có nét tương đồng bằng từ 'như'",
      "Dùng từ ngữ mang nghĩa tích cực bề mặt (khen ngợi, tán dương) nhưng trong ngữ cảnh lại hàm ý chê bai, giễu cợt sâu cay",
      "Gọi tên sự vật này bằng tên sự vật khác dựa trên quan hệ gần gũi"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu kết bài 'Lai Tân': 'Thiên hạ thái bình!' hoặc cụm từ 'đám ma gương mẫu' trong 'Số đỏ'.",
    "explanation": "Nói mỉa tạo ra sự đối lập giữa nghĩa đen và hàm ý mỉa mai của người nói nhằm phê phán đối tượng."
  },
  {
    "id": "L11_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp tu từ 'nghịch ngữ' là gì?",
    "options": [
      "Kết hợp các từ ngữ có nghĩa đối chọi, mâu thuẫn nhau trên bề mặt trong cùng một cụm từ hoặc câu để tạo ấn tượng bất ngờ và bộc lộ bản chất sâu xa",
      "Sử dụng các từ ngữ đồng nghĩa liên tiếp nhau trong một câu",
      "Đảo trật tự các từ trong câu để nhấn mạnh hành động",
      "Thay thế tên gọi của sự vật bằng một bộ phận của nó"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ nhan đề 'Hạnh phúc của một tang gia' hay 'tiếng khóc vui sướng', 'chết mà sống mãi'.",
    "explanation": "Nghịch ngữ là sự kết hợp các yếu tố tưởng chừng phi lí nhưng lại diễn đạt rất trúng nghịch lí của đời sống hoặc tâm lí."
  },
  {
    "id": "L11_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự khác nhau cơ bản giữa 'ẩn dụ' và 'hoán dụ' là gì?",
    "options": [
      "Hai biện pháp này hoàn toàn giống nhau về cơ chế chuyển nghĩa",
      "Ẩn dụ bắt buộc có từ 'như'; hoán dụ không có từ 'như'",
      "Ẩn dụ dựa trên quan hệ tương đồng (giống nhau); hoán dụ dựa trên quan hệ tương cận (gần gũi, đi liền với nhau)",
      "Ẩn dụ chỉ dùng cho người; hoán dụ chỉ dùng cho đồ vật"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: 'Thuyền về có nhớ bến chăng' (ẩn dụ - giống nhau về hoàn cảnh); 'Áo chàm đưa buổi phân li' (hoán dụ - trang phục gắn với người Việt Bắc).",
    "explanation": "Nắm chắc cơ chế 'tương đồng' (ẩn dụ) và 'tương cận' (hoán dụ) giúp phân biệt chính xác hai biện pháp này."
  },
  {
    "id": "L11_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu thơ: 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ' (Viễn Phương), hình ảnh 'mặt trời' thứ hai sử dụng biện pháp tu từ nào?",
    "options": [
      "Ẩn dụ (ví Bác Hồ như vầng mặt trời soi sáng, sưởi ấm cho dân tộc)",
      "Nói mỉa",
      "Hoán dụ (lấy bộ phận chỉ toàn thể)",
      "Nói quá (phóng đại kích thước)"
    ],
    "correctIndex": 0,
    "hint": "Mặt trời tự nhiên và 'mặt trời trong lăng' có nét tương đồng về ánh sáng, sức sống và sự vĩnh hằng.",
    "explanation": "Đây là ẩn dụ đẹp và trang trọng ca ngợi công lao to lớn, vĩ đại của Chủ tịch Hồ Chí Minh."
  },
  {
    "id": "L11_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ 'Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên' (Tố Hữu) sử dụng biện pháp tu từ nào?",
    "options": [
      "Nhân hóa",
      "Nghịch ngữ",
      "Câu hỏi tu từ",
      "Hoán dụ (dùng màu áo đặc trưng để chỉ giai cấp nông dân và công nhân)"
    ],
    "correctIndex": 3,
    "hint": "'Áo nâu' gắn với nông dân, 'áo xanh' gắn với công nhân — mối quan hệ gần gũi giữa trang phục và con người.",
    "explanation": "Hoán dụ lấy dấu hiệu của sự vật (màu áo) để gọi tên đối tượng (người nông dân, công nhân), tạo hình ảnh cô đọng, giàu sức gợi."
  },
  {
    "id": "L11_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu văn của Vũ Trọng Phụng: 'Cụ cố Hồng nhắm nghiền mắt lại để mơ màng đến cái lúc cụ được mặc đồ xô gai, lụ khụ chống gậy, vừa ho khạc vừa khóc mếu...', giọng điệu và biện pháp nổi bật là gì?",
    "options": [
      "Nói mỉa và phóng đại trào phúng, phơi bày sự giả dối, háo danh của nhân vật",
      "Cảm hứng ngợi ca chân thành tấm lòng hiếu thảo của cụ cố Hồng",
      "Nghệ thuật tượng trưng siêu thực",
      "Biện pháp đối ngẫu trang trọng của văn chính luận"
    ],
    "correctIndex": 0,
    "hint": "Mơ màng hạnh phúc khi... được mặc đồ tang cha mình.",
    "explanation": "Vũ Trọng Phụng dùng ngòi bút châm biếm sắc bén để lột tả tâm lí lố lăng, vô đạo đức của tầng lớp tư sản rởm đời."
  },
  {
    "id": "L11_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Phép 'đối' trong hai câu thơ 'Sông dài, trời rộng, bến cô liêu' hoặc 'Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà' có tác dụng gì?",
    "options": [
      "Thể hiện sự thiếu vốn từ của tác giả",
      "Dùng để liệt kê các con số thống kê",
      "Tạo sự cân xứng, nhịp nhàng cho câu thơ và làm nổi bật vẻ đẹp hài hòa hoặc sự tương phản của cảnh vật, tâm trạng",
      "Làm câu thơ trở nên lủng củng, khó đọc"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự cân đối về từ loại và thanh điệu giữa các vế câu.",
    "explanation": "Phép đối tạo nên nhạc tính cổ điển, tăng sức biểu đạt cho hình ảnh nghệ thuật."
  },
  {
    "id": "L11_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ 'Mùi tháng năm đều rớm vị chia phôi' (Xuân Diệu), ngoài nghệ thuật ẩn dụ chuyển đổi cảm giác, cách diễn đạt này còn tạo hiệu quả gì?",
    "options": [
      "Cụ thể hóa bước đi vô hình của thời gian thành cảm giác hữu hình đầy xót xa, nhức nhối",
      "Khẳng định thời gian là thứ không bao giờ thay đổi",
      "Miêu tả mùi hương của các món ăn ngày Tết",
      "Tạo tiếng cười hài hước cho người đọc"
    ],
    "correctIndex": 0,
    "hint": "Thời gian vốn trừu tượng nhưng lại có 'mùi' và 'vị'.",
    "explanation": "Ẩn dụ chuyển đổi cảm giác là sáng tạo ngôn ngữ độc đáo giúp cảm xúc trừu tượng trở nên sống động, chạm vào nhiều giác quan."
  },
  {
    "id": "L11_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi phân tích tác dụng của biện pháp 'điệp cấu trúc' trong một đoạn văn nghị luận (ví dụ 'Tôi yêu... Tôi tin... Tôi khao khát...'), hai tác dụng chính cần nêu là gì?",
    "options": [
      "Thể hiện lỗi lặp từ cần phải sửa chữa",
      "Làm giảm tính thuyết phục của lập luận",
      "Giúp bài văn dài ra nhanh chóng và dễ thuộc lòng",
      "Tạo nhịp điệu hùng hồn, tăng tính nhạc (về hình thức) và nhấn mạnh, khẳng định sâu sắc tư tưởng, cảm xúc (về nội dung)"
    ],
    "correctIndex": 3,
    "hint": "Mọi biện pháp tu từ đều phải phân tích đủ 2 mặt: hiệu quả nghệ thuật (hình thức) và hiệu quả biểu đạt (nội dung).",
    "explanation": "Cách trả lời chuẩn mực luôn gồm: tăng nhịp điệu/sức gợi hình biểu cảm + nhấn mạnh nội dung cụ thể gì."
  },
  {
    "id": "L11_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ và hiệu quả nghệ thuật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong câu 'Những kẻ giết người ấy lại tự xưng là sứ giả của hòa bình', cụm từ 'sứ giả của hòa bình' mang sắc thái tu từ gì?",
    "options": [
      "Điệp ngữ vòng",
      "Hoán dụ",
      "Nói mỉa (mỉa mai, vạch trần sự giả dối trơ trẽn)",
      "Nhân hóa"
    ],
    "correctIndex": 2,
    "hint": "Hành động là 'giết người' nhưng lại tự nhận là 'sứ giả hòa bình'.",
    "explanation": "Việc đặt danh hiệu cao đẹp 'sứ giả của hòa bình' cạnh hành vi tàn bạo tạo sự mỉa mai sâu sắc."
  },
  {
    "id": "L11_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu văn: 'Qua tác phẩm Truyện Kiều của Nguyễn Du đã cho thấy thân phận bi kịch của người phụ nữ' mắc lỗi ngữ pháp gì?",
    "options": [
      "Lỗi thiếu thành phần chủ ngữ (do dùng quan hệ từ 'Qua... đã...' biến chủ ngữ thành trạng ngữ)",
      "Lỗi thiếu thành phần vị ngữ",
      "Lỗi dùng sai dấu chấm hỏi",
      "Lỗi sai chính tả"
    ],
    "correctIndex": 0,
    "hint": "Bỏ chữ 'Qua' hoặc chữ 'đã' đi sẽ thấy câu có đủ chủ ngữ và vị ngữ.",
    "explanation": "Cụm 'Qua tác phẩm Truyện Kiều của Nguyễn Du' là trạng ngữ; từ 'đã' nối thẳng vào vị ngữ khiến câu mất chủ ngữ."
  },
  {
    "id": "L11_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lỗi 'dùng từ không đúng nghĩa' thể hiện trong câu nào sau đây?",
    "options": [
      "Chúng ta cần giữ gìn sự trong sáng của tiếng Việt",
      "Mùa thu về, lá vàng rơi rụng khắp sân trường",
      "Anh ấy có nhiều yếu điểm cần khắc phục để tiến bộ hơn (nhầm 'yếu điểm' với 'điểm yếu')",
      "Phong trào đọc sách đang lan tỏa mạnh mẽ trong nhà trường"
    ],
    "correctIndex": 2,
    "hint": "'Yếu điểm' nghĩa là điểm quan trọng, cốt yếu; còn nhược điểm phải gọi là 'điểm yếu'.",
    "explanation": "Nhầm lẫn giữa các từ Hán Việt gần âm hoặc đảo trật tự yếu tố ('yếu điểm' vs 'điểm yếu', 'cứu cánh' vs 'mục đích') là lỗi dùng từ phổ biến."
  },
  {
    "id": "L11_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu văn: 'Bạn Nam rất thích đọc sách, nhất là sách văn học, sách lịch sử, sách khoa học và những quyển sách viết về cuộc sống' mắc lỗi gì?",
    "options": [
      "Lỗi mơ hồ về nghĩa",
      "Lỗi thiếu vị ngữ",
      "Lỗi sai trật tự từ",
      "Lỗi lặp từ (lặp từ 'sách' quá nhiều lần không có giá trị tu từ, gây nặng nề)"
    ],
    "correctIndex": 3,
    "hint": "Đếm số lần xuất hiện của từ 'sách' trong một câu đơn ngắn.",
    "explanation": "Lặp từ không chủ ý làm câu văn rườm rà; có thể sửa bằng cách lược bỏ hoặc thay thế bằng từ ngữ khác."
  },
  {
    "id": "L11_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách sửa nào đúng và hay nhất cho câu sai ngữ pháp: 'Với sự nỗ lực không ngừng của bản thân đã giúp cô ấy vượt qua mọi khó khăn'?",
    "options": [
      "Bỏ từ 'Với' ở đầu câu để 'sự nỗ lực không ngừng của bản thân' làm chủ ngữ",
      "Bỏ cụm từ 'vượt qua mọi khó khăn'",
      "Thêm dấu phẩy vào cuối câu",
      "Thay từ 'cô ấy' bằng từ 'nó'"
    ],
    "correctIndex": 0,
    "hint": "Cũng tương tự lỗi 'Qua...' biến chủ ngữ thành trạng ngữ.",
    "explanation": "Khi bỏ quan hệ từ 'Với' (hoặc bỏ 'đã giúp' và thêm dấu phẩy), câu sẽ khôi phục cấu trúc Chủ ngữ - Vị ngữ chuẩn xác."
  },
  {
    "id": "L11_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu: 'Chị Dậu đánh ngã tên cai lệ, rồi chị chạy ra ngoài trời tối như mực. Nó làm cho người đọc vô cùng xúc động', từ 'Nó' mắc lỗi gì?",
    "options": [
      "Lỗi thừa thành phần trạng ngữ",
      "Lỗi sai chính tả",
      "Lỗi dùng từ địa phương",
      "Lỗi sai quy chiếu (dùng đại từ 'Nó' không rõ thay thế cho sự việc nào hay nhân vật nào, gây mơ hồ)"
    ],
    "correctIndex": 3,
    "hint": "'Nó' ở đây chỉ chị Dậu, tên cai lệ, hay hành động đánh ngã?",
    "explanation": "Cần thay 'Nó' bằng danh từ cụ thể như 'Hành động quật khởi ấy' hoặc 'Chi tiết đó' để đảm bảo liên kết mạch lạc."
  },
  {
    "id": "L11_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu văn: 'Thạch Lam là một nhà văn có phong cách nghệ thuật độc đáo, tài năng và rất thích ăn phở Hà Nội' mắc lỗi gì?",
    "options": [
      "Lỗi kết hợp các thành phần không đồng nhất về logic ngữ nghĩa (gộp chung đặc điểm văn chương với sở thích ăn uống)",
      "Lỗi thiếu chủ ngữ",
      "Lỗi đảo ngữ quá mức",
      "Lỗi dùng sai từ Hán Việt"
    ],
    "correctIndex": 0,
    "hint": "Trong phép liệt kê, các vế đẳng lập phải cùng một trường nghĩa hoặc phạm trù.",
    "explanation": "Sự pha trộn khập khiễng giữa đánh giá tài năng nghệ thuật và sở thích cá nhân làm câu văn mất tính trang trọng và logic."
  },
  {
    "id": "L11_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu sau thiếu sự liên kết logic: 'Hôm nay trời mưa rất to. Vì vậy, tôi rất thích học môn Ngữ Văn'. Lỗi liên kết ở đây là gì?",
    "options": [
      "Dùng sai quan hệ từ kết nối ('Vì vậy' biểu thị quan hệ nhân - quả nhưng hai sự việc hoàn toàn không có quan hệ nhân - quả)",
      "Lỗi thiếu vị ngữ ở câu thứ nhất",
      "Thiếu dấu chấm kết thúc câu",
      "Lỗi lặp từ 'rất'"
    ],
    "correctIndex": 0,
    "hint": "Trời mưa to không phải là nguyên nhân khiến tôi thích học môn Ngữ Văn.",
    "explanation": "Phép nối giữa các câu chỉ có giá trị khi phản ánh đúng mối quan hệ ngữ nghĩa logic giữa các sự việc."
  },
  {
    "id": "L11_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu văn: 'Là một học sinh lớp 11, chúng ta cần có ý thức tự học và rèn luyện kĩ năng sống' mắc lỗi gì về ngữ pháp và logic?",
    "options": [
      "Lỗi sai logic quy chiếu giữa thành phần đề ngữ/trạng ngữ ('Là một học sinh...' - số ít) với chủ ngữ ('chúng ta' - số nhiều)",
      "Lỗi thiếu vị ngữ",
      "Lỗi dùng từ cổ",
      "Không mắc bất kì lỗi nào"
    ],
    "correctIndex": 0,
    "hint": "Chú ý sự tương ứng số ít ('một học sinh') và số nhiều ('chúng ta').",
    "explanation": "Cần sửa thành 'Là những học sinh lớp 11, chúng ta...' hoặc 'Là một học sinh lớp 11, mỗi bạn cần...' để đồng nhất về số."
  },
  {
    "id": "L11_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các câu sau, câu nào diễn đạt chuẩn xác về nghĩa của từ Hán Việt?",
    "options": [
      "Đó là một tác phẩm văn học vô cùng tinh túy và thô thiển",
      "Nhân dịp khai trương, cửa hàng xin trân trọng yếu điểm giảm giá 50%",
      "Sự hi sinh thầm lặng của các bác sĩ nơi tuyến đầu thật đáng trân trọng",
      "Anh ấy luôn giữ thái độ bàng quan, nhiệt tình giúp đỡ bạn bè"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra nghĩa của 'bàng quan' (thờ ơ đứng ngoài cuộc), 'thô thiển' (tầm thường, thô kệch).",
    "explanation": "Câu 1 dùng từ chuẩn xác; các câu còn lại đều mắc lỗi dùng từ sai nghĩa hoặc mâu thuẫn ngữ nghĩa."
  },
  {
    "id": "L11_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Sửa lỗi dùng từ, lỗi câu và liên kết văn bản",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thao tác nào giúp hạn chế tối đa lỗi dùng từ, lỗi câu và lỗi liên kết trong bài viết nghị luận?",
    "options": [
      "Viết thật nhanh cho hết giờ mà không cần đọc lại",
      "Dành 3-5 phút cuối giờ đọc lại toàn bộ bài viết, kiểm tra cấu trúc Chủ - Vị từng câu và tính logic giữa các câu chuyển đoạn",
      "Chỉ viết các câu thật dài gồm nhiều mệnh đề chồng chéo lên nhau",
      "Không bao giờ sử dụng dấu phẩy hay dấu chấm"
    ],
    "correctIndex": 1,
    "hint": "Việc rà soát lại văn bản (hiệu đính) là bước cuối cùng không thể thiếu trong quy trình viết.",
    "explanation": "Đọc lại bài giúp phát hiện kịp thời các lỗi thiếu chủ ngữ, lặp từ hoặc sai chính tả đáng tiếc."
  },
  {
    "id": "L11_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản nghệ thuật (thơ, truyện, kịch) thuộc phong cách ngôn ngữ nào?",
    "options": [
      "Phong cách ngôn ngữ hành chính",
      "Phong cách ngôn ngữ sinh hoạt",
      "Phong cách ngôn ngữ nghệ thuật",
      "Phong cách ngôn ngữ khoa học"
    ],
    "correctIndex": 2,
    "hint": "Đặc trưng của phong cách này là tính hình tượng, tính truyền cảm và tính cá thể hóa.",
    "explanation": "Ngôn ngữ nghệ thuật dùng trong các tác phẩm văn chương nhằm xây dựng hình tượng thẩm mĩ và truyền cảm xúc."
  },
  {
    "id": "L11_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba đặc trưng cơ bản của 'phong cách ngôn ngữ chính luận' (như trong Chiếu cầu hiền, Tuyên ngôn Độc lập, bài bình luận thời sự) là gì?",
    "options": [
      "Tính mơ hồ, đa nghĩa và hoàn toàn phi logic",
      "Tính công khai về quan điểm chính trị, tính chặt chẽ trong diễn đạt và suy luận, tính truyền cảm thuyết phục",
      "Tính khuôn mẫu hành chính cứng nhắc không có cảm xúc",
      "Tính khẩu ngữ suồng sã, tính cá thể và tính ngẫu hứng"
    ],
    "correctIndex": 1,
    "hint": "Văn chính luận nhằm bày tỏ chính kiến công khai và thuyết phục người nghe về vấn đề chính trị - xã hội.",
    "explanation": "Phong cách chính luận kết hợp hài hòa giữa lập luận logic sắc bén và cảm xúc nhiệt huyết, công khai."
  },
  {
    "id": "L11_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phong cách ngôn ngữ báo chí có đặc trưng nổi bật nào?",
    "options": [
      "Chỉ dùng các công thức toán học trừu tượng",
      "Tính thông tin thời sự, tính ngắn gọn và tính sinh động, hấp dẫn",
      "Sử dụng dày đặc các điển cố cổ xưa khó hiểu",
      "Tính hư cấu tưởng tượng bay bổng như truyện cổ tích"
    ],
    "correctIndex": 1,
    "hint": "Báo chí cần đưa tin nhanh, chính xác, dễ hiểu và thu hút bạn đọc.",
    "explanation": "Tính thời sự, cô đọng và sinh động giúp bản tin báo chí truyền tải thông tin hiệu quả đến đại chúng."
  },
  {
    "id": "L11_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các tình huống giao tiếp sau, tình huống nào đòi hỏi phải sử dụng 'ngôn ngữ trang trọng'?",
    "options": [
      "Nhắn tin trò chuyện vui đùa với bạn thân cùng lớp",
      "Ghi chú nhanh danh sách đồ cần mua khi đi siêu thị",
      "Viết đơn xin việc, phát biểu trong lễ khai giảng hoặc viết báo cáo nghiên cứu khoa học",
      "Kể chuyện phiếm trong bữa cơm gia đình"
    ],
    "correctIndex": 2,
    "hint": "Ngôn ngữ trang trọng dùng trong môi trường công việc, học thuật, nghi lễ chính thức.",
    "explanation": "Lựa chọn ngôn ngữ trang trọng hay thân mật phụ thuộc vào hoàn cảnh giao tiếp, đối tượng và mục đích nói/viết."
  },
  {
    "id": "L11_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm nào KHÔNG phù hợp với ngôn ngữ trang trọng trong bài văn nghị luận hoặc báo cáo học thuật?",
    "options": [
      "Dùng đại từ xưng hô lịch sự, khách quan (như 'chúng ta', 'người viết', 'tác giả')",
      "Trình bày luận điểm rõ ràng, tôn trọng người đọc",
      "Dùng tiếng lóng, từ ngữ suồng sã trên mạng xã hội (như 'cực kì xịn sò', 'toang rồi', 'chất lừ')",
      "Sử dụng từ ngữ chuẩn mực, câu văn đầy đủ thành phần ngữ pháp"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt ngôn ngữ nói thân mật hàng ngày với ngôn ngữ viết học thuật.",
    "explanation": "Tiếng lóng và cách nói suồng sã làm mất đi tính nghiêm túc, chuẩn mực của văn bản nghị luận và khoa học."
  },
  {
    "id": "L11_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính 'chính xác - khách quan' và tính 'khái quát - trừu tượng' là đặc trưng tiêu biểu của phong cách ngôn ngữ nào?",
    "options": [
      "Phong cách ngôn ngữ dân gian",
      "Phong cách ngôn ngữ nghệ thuật",
      "Phong cách ngôn ngữ sinh hoạt",
      "Phong cách ngôn ngữ khoa học"
    ],
    "correctIndex": 3,
    "hint": "Phong cách dùng trong sách giáo khoa, luận văn, bài báo nghiên cứu.",
    "explanation": "Ngôn ngữ khoa học dùng hệ thống thuật ngữ chính xác, đơn nghĩa và lập luận logic khách quan."
  },
  {
    "id": "L11_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi trích dẫn lời nói của một nhân vật trong bản tin báo chí, việc giữ nguyên dấu ngoặc kép nhằm mục đích gì?",
    "options": [
      "Đảm bảo tính chân thực, khách quan của thông tin và tôn trọng nguyên văn phát ngôn của người được phỏng vấn",
      "Nhằm thể hiện sự nghi ngờ của nhà báo đối với lời nói đó",
      "Để tăng số lượng kí tự của bài báo",
      "Để biến bài báo thành tác phẩm kịch nói"
    ],
    "correctIndex": 0,
    "hint": "Đây là nguyên tắc đưa tin trung thực của báo chí.",
    "explanation": "Trích dẫn nguyên văn trong ngoặc kép giúp phân biệt rõ thông tin từ nhân chứng với lời bình của phóng viên."
  },
  {
    "id": "L11_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khác nhau giữa 'tính truyền cảm' trong phong cách ngôn ngữ nghệ thuật và 'tính truyền cảm' trong phong cách ngôn ngữ chính luận là gì?",
    "options": [
      "Hoàn toàn không có sự khác nhau nào",
      "Chính luận dùng thơ lục bát để truyền cảm; nghệ thuật dùng số liệu thống kê",
      "Nghệ thuật truyền cảm qua hình tượng thẩm mĩ đa nghĩa; chính luận truyền cảm qua nhiệt huyết tư tưởng, lí lẽ đanh thép và giọng điệu hùng biện",
      "Nghệ thuật không có tính truyền cảm; chỉ chính luận mới có"
    ],
    "correctIndex": 2,
    "hint": "So sánh cách lay động lòng người của một bài thơ với một bài diễn văn chính trị.",
    "explanation": "Ngôn ngữ nghệ thuật gợi cảm qua cái đẹp của hình tượng, còn ngôn ngữ chính luận thuyết phục bằng chân lí và sức nóng tư tưởng."
  },
  {
    "id": "L11_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu một đơn xin nghỉ học viết: 'Thưa cô, hôm nay em bị ốm quá trời luôn nên cho em nghỉ bữa nha cô', lỗi phong cách nào đã xảy ra?",
    "options": [
      "Dùng quá nhiều biện pháp tu từ ẩn dụ",
      "Dùng phong cách ngôn ngữ khoa học quá khô khan",
      "Viết sai tên người nhận",
      "Dùng phong cách ngôn ngữ sinh hoạt thân mật (khẩu ngữ) vào văn bản hành chính đòi hỏi tính trang trọng, khuôn mẫu"
    ],
    "correctIndex": 3,
    "hint": "Đơn từ thuộc phong cách ngôn ngữ hành chính - công vụ.",
    "explanation": "Văn bản hành chính yêu cầu sự nghiêm túc, rõ ràng, đúng thể thức và từ ngữ chuẩn mực toàn dân."
  },
  {
    "id": "L11_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Phong cách ngôn ngữ & Ngôn ngữ trang trọng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đề thi Đọc hiểu, khi gặp câu hỏi 'Xác định phong cách ngôn ngữ của văn bản trên', học sinh cần căn cứ vào yếu tố nào để trả lời chính xác nhất?",
    "options": [
      "Số lượng đoạn văn có trong đề thi",
      "Độ dài ngắn của văn bản",
      "Thể loại/xuất xứ văn bản (trích từ tập thơ, báo điện tử, sách khoa học hay văn kiện chính trị), mục đích giao tiếp và đặc điểm từ ngữ",
      "Thời gian làm bài thi"
    ],
    "correctIndex": 2,
    "hint": "Thường nguồn trích dẫn ở cuối văn bản Đọc hiểu sẽ cho gợi ý rất rõ (ví dụ: báo Tuổi trẻ -> báo chí; tập thơ -> nghệ thuật).",
    "explanation": "Kết hợp xem xét nguồn trích dẫn, mục đích truyền đạt và hệ thống từ ngữ đặc trưng giúp xác định chính xác 100% phong cách ngôn ngữ."
  },
  {
    "id": "L11_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo cấu trúc đề thi môn Ngữ Văn định hướng GDPT 2018 (áp dụng từ 2025), ngữ liệu dùng cho phần Đọc hiểu có đặc điểm gì?",
    "options": [
      "Chỉ lấy nguyên văn các bài đã học thuộc lòng trong sách giáo khoa",
      "Chỉ sử dụng văn bản dịch từ tiếng nước ngoài",
      "Không có phần Đọc hiểu, chỉ có phần Làm văn",
      "Sử dụng ngữ liệu hoàn toàn mới ngoài sách giáo khoa để đánh giá đúng năng lực đọc hiểu thực chất của học sinh"
    ],
    "correctIndex": 3,
    "hint": "Mục tiêu của GDPT 2018 là chống học tủ, học vẹt văn mẫu.",
    "explanation": "Đề thi dùng ngữ liệu mới thuộc các thể loại đã học (thơ, truyện, kí, nghị luận, văn bản thông tin) để kiểm tra kĩ năng thực tế."
  },
  {
    "id": "L11_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các mức độ câu hỏi trong phần Đọc hiểu của đề thi Ngữ Văn 11 thường được sắp xếp theo trình tự nào?",
    "options": [
      "Từ Nhận biết (xác định thể thơ, ngôi kể, chi tiết...) -> Thông hiểu (giải thích nghĩa, tác dụng tu từ...) -> Vận dụng (rút ra thông điệp, liên hệ bản thân)",
      "Sắp xếp ngẫu nhiên không theo cấp độ tư duy",
      "Chỉ toàn câu hỏi Nhận biết",
      "Từ Vận dụng -> Nhận biết -> Thông hiểu"
    ],
    "correctIndex": 0,
    "hint": "Theo thang nhận thức từ dễ đến khó, từ bề mặt văn bản đến suy ngẫm sâu sắc.",
    "explanation": "Cấu trúc 3 mức độ Nhận biết - Thông hiểu - Vận dụng giúp phân hóa chính xác năng lực đọc hiểu của thí sinh."
  },
  {
    "id": "L11_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đề thi Ngữ Văn tổng hợp có cả phần Đọc hiểu (4 điểm) và Làm văn (6 điểm: 1 câu viết đoạn 200 chữ + 1 câu viết bài văn 600 chữ), việc phân bổ thời gian cho đề 120 phút hợp lí nhất là gì?",
    "options": [
      "Đọc hiểu: khoảng 25-30 phút; Viết đoạn 200 chữ: khoảng 25-30 phút; Viết bài 600 chữ: khoảng 55-60 phút; Kiểm tra lại: 5 phút",
      "Dành 90 phút cho Đọc hiểu và 30 phút cho toàn bộ phần Làm văn",
      "Bỏ qua phần viết đoạn 200 chữ để viết bài 600 chữ thật dài",
      "Làm câu 600 chữ trước rồi mới đọc ngữ liệu Đọc hiểu"
    ],
    "correctIndex": 0,
    "hint": "Phân bổ thời gian tỉ lệ thuận với số điểm của từng phần.",
    "explanation": "Quản lí thời gian khoa học giúp hoàn thành trọn vẹn cả 3 phần bài thi với chất lượng ổn định."
  },
  {
    "id": "L11_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi gặp câu hỏi Nhận biết trong phần Đọc hiểu (ví dụ: 'Xác định thể thơ / ngôi kể / luận đề của văn bản'), cách trình bày câu trả lời tốt nhất là gì?",
    "options": [
      "Viết một đoạn văn 15 dòng kể về cảm xúc của em",
      "Chép lại cả đoạn văn bản vào phần trả lời",
      "Nêu nhiều đáp án dự phòng để giám khảo tự chọn",
      "Trả lời trực tiếp, ngắn gọn, chính xác vào trọng tâm câu hỏi, không lan man dài dòng"
    ],
    "correctIndex": 3,
    "hint": "Câu hỏi Nhận biết thường chỉ chiếm 0.5 điểm và cần sự chính xác tuyệt đối.",
    "explanation": "Trả lời thẳng vào vấn đề giúp tiết kiệm thời gian cho các câu hỏi vận dụng và làm văn phía sau."
  },
  {
    "id": "L11_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu phần Đọc hiểu cho một đoạn trích truyện, câu hỏi viết đoạn văn nghị luận văn học (200 chữ) thường yêu cầu gì?",
    "options": [
      "Viết một bài thơ lục bát về tác giả",
      "Phân tích một khía cạnh nổi bật của đoạn trích (như tâm trạng nhân vật, ý nghĩa chi tiết, nghệ thuật trần thuật...)",
      "Giải thích các quy tắc ngữ pháp tiếng Việt",
      "Tóm tắt toàn bộ lịch sử văn học Việt Nam"
    ],
    "correctIndex": 1,
    "hint": "Đoạn văn 200 chữ đi sâu vào một vấn đề cụ thể thay vì dàn trải cả tác phẩm.",
    "explanation": "Tập trung phân tích sâu 1-2 luận điểm cốt lõi gắn với dẫn chứng từ ngữ liệu sẽ giúp đoạn văn 200 chữ đạt điểm tối đa."
  },
  {
    "id": "L11_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ngữ liệu Đọc hiểu là một văn bản nghị luận hoặc văn bản thông tin về vấn đề đời sống, phần Làm văn (bài văn 600 chữ) thường gắn kết với phần Đọc hiểu như thế nào?",
    "options": [
      "Yêu cầu học sinh dịch văn bản Đọc hiểu sang tiếng Anh",
      "Hoàn toàn tách rời, không có bất kì sự liên hệ chủ đề nào",
      "Đặt ra một vấn đề xã hội có liên quan đến chủ đề của ngữ liệu Đọc hiểu để học sinh trình bày quan điểm, giải pháp bằng bài nghị luận xã hội",
      "Yêu cầu học sinh chép lại toàn bộ văn bản Đọc hiểu"
    ],
    "correctIndex": 2,
    "hint": "Xu hướng ra đề tích hợp giữa Đọc hiểu và Viết cùng chủ đề.",
    "explanation": "Tuy cùng chủ đề nhưng học sinh cần viết bài nghị luận bằng tư duy và dẫn chứng mới của mình, không lặp lại máy móc ý của văn bản Đọc hiểu."
  },
  {
    "id": "L11_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "application",
    "difficulty": "medium",
    "question": "Độ dài phù hợp của một 'đoạn văn khoảng 200 chữ' trong bài thi Ngữ Văn là bao nhiêu?",
    "options": [
      "Viết dưới dạng các gạch đầu dòng rời rạc",
      "Viết dài 3 trang giấy và chia thành 5 đoạn nhỏ",
      "Khoảng 15 đến 25 dòng giấy thi (tương đương 150 - 250 chữ), viết liền một đoạn không xuống dòng",
      "Chỉ viết đúng 3 dòng"
    ],
    "correctIndex": 2,
    "hint": "Đảm bảo hình thức 'một đoạn văn' (viết hoa lùi đầu dòng một lần và kết thúc bằng dấu chấm).",
    "explanation": "Tuân thủ đúng hình thức đoạn văn và dung lượng ước lượng thể hiện kĩ năng kiểm soát bài viết tốt."
  },
  {
    "id": "L11_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đề bài yêu cầu 'Phân tích, đánh giá nét đặc sắc về nội dung và nghệ thuật của bài thơ X' (bài văn 600 chữ), làm thế nào để tránh viết bị sơ sài ở phần nghệ thuật?",
    "options": [
      "Chỉ liệt kê tên các biện pháp tu từ mà không phân tích tác dụng",
      "Kết hợp phân tích nghệ thuật (thể thơ, hình ảnh, từ ngữ, biện pháp tu từ, nhịp điệu) song song với nội dung trong từng khổ/luận điểm, sau đó khái quát lại một đoạn riêng",
      "Chỉ viết một câu cuối cùng: 'Bài thơ có nghệ thuật rất đặc sắc, ngôn từ giản dị'",
      "Bỏ hẳn phần nghệ thuật để tập trung kể nội dung"
    ],
    "correctIndex": 1,
    "hint": "Nội dung và nghệ thuật trong tác phẩm văn học luôn gắn bó như hai mặt của một tờ giấy.",
    "explanation": "Phân tích nghệ thuật xuyên suốt quá trình giải mã nội dung giúp bài văn sâu sắc, thuyết phục."
  },
  {
    "id": "L11_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Yếu tố 'sáng tạo' trong biểu điểm chấm bài văn nghị luận THPT thường được đánh giá dựa trên tiêu chí nào?",
    "options": [
      "Viết trái ngược hoàn toàn với chuẩn mực đạo đức xã hội",
      "Tự bịa ra các sự kiện lịch sử không có thật",
      "Sử dụng mực nhiều màu để vẽ hoa văn trang trí",
      "Có suy nghĩ sâu sắc, góc nhìn mới mẻ, cách diễn đạt giàu hình ảnh, giàu sức thuyết phục và biết liên hệ mở rộng tinh tế"
    ],
    "correctIndex": 3,
    "hint": "Sáng tạo trong khuôn khổ học thuật và giá trị nhân văn.",
    "explanation": "Bài viết có cá tính văn phong, tư duy sắc bén và chiều sâu cảm xúc sẽ luôn được đánh giá cao ở điểm sáng tạo."
  },
  {
    "id": "L11_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề tổng hợp Đọc hiểu & Làm văn theo định hướng GDPT 2018",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trước một đề thi Ngữ Văn có ngữ liệu hoàn toàn mới lạ, tâm thế làm bài hiệu quả nhất là gì?",
    "options": [
      "Bỏ trống phần Đọc hiểu để làm phần khác",
      "Hoảng loạn vì không trúng tủ bài đã học thuộc",
      "Bình tĩnh đọc kĩ văn bản 2-3 lần, gạch chân từ khóa quan trọng, vận dụng chắc chắn tri thức thể loại và kĩ năng làm bài đã rèn luyện",
      "Đoán mò nội dung mà không đọc kĩ văn bản"
    ],
    "correctIndex": 2,
    "hint": "Đọc kĩ văn bản là chìa khóa mở ra mọi câu trả lời.",
    "explanation": "Khi nắm vững phương pháp đọc hiểu theo thể loại, ngữ liệu mới chính là cơ hội để học sinh thể hiện tư duy độc lập."
  },
  {
    "id": "L11_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chương trình Ngữ Văn 11 (GDPT 2018) giúp học sinh hệ thống hóa những mạch thể loại văn học chính nào?",
    "options": [
      "Chỉ học duy nhất ca dao và truyện cổ tích dân gian",
      "Truyện thơ (Nôm và dân tộc), Truyện ngắn hiện đại, Thơ trữ tình (Thơ Mới, thơ có yếu tố tượng trưng), Bi kịch, Văn chính luận trung đại và Văn bản thông tin",
      "Chỉ học văn học dịch phương Tây thế kỉ XXI",
      "Chỉ học các quy tắc chính tả và tập viết chữ đẹp"
    ],
    "correctIndex": 1,
    "hint": "Nhìn lại hành trình 4 chặng học tập từ tuần 1 đến tuần 34.",
    "explanation": "Ngữ Văn 11 mở rộng biên độ từ văn học trung đại, dân gian dân tộc đến đỉnh cao văn học hiện đại 1930 - 1945 và các thể loại nghị luận, thông tin."
  },
  {
    "id": "L11_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm nào sau đây KHÔNG thuộc giai đoạn văn học Việt Nam 1930 - 1945?",
    "options": [
      "Chí Phèo (Nam Cao)",
      "Chữ người tử tù (Nguyễn Tuân)",
      "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
      "Số đỏ (Vũ Trọng Phụng)"
    ],
    "correctIndex": 2,
    "hint": "Nguyễn Đình Chiểu sống và sáng tác ở thế kỉ XIX (văn học trung đại giai đoạn chống Pháp).",
    "explanation": "'Văn tế nghĩa sĩ Cần Giuộc' sáng tác năm 1861 thuộc văn học trung đại thế kỉ XIX."
  },
  {
    "id": "L11_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tác phẩm sau, tác phẩm nào thuộc thể loại kịch (bi kịch lịch sử)?",
    "options": [
      "Chiếu cầu hiền (Ngô Thì Nhậm)",
      "Hai đứa trẻ (Thạch Lam)",
      "Vĩnh biệt Cửu Trùng Đài (trích Vũ Như Tô - Nguyễn Huy Tưởng)",
      "Tiễn dặn người yêu (Truyện thơ dân tộc Thái)"
    ],
    "correctIndex": 2,
    "hint": "Tác phẩm khắc họa xung đột giữa Vũ Như Tô và Đan Thiềm khi Cửu Trùng Đài bị đốt.",
    "explanation": "'Vũ Như Tô' là vở bi kịch lịch sử xuất sắc của Nguyễn Huy Tưởng."
  },
  {
    "id": "L11_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm gặp gỡ lớn nhất về tư tưởng nhân đạo xuyên suốt các tác phẩm Ngữ Văn 11 từ 'Truyện Kiều' đến 'Chí Phèo', 'Hai đứa trẻ' là gì?",
    "options": [
      "Sự ca ngợi cuộc sống giàu sang phú quý của tầng lớp thống trị",
      "Khuyên con người cam chịu nhẫn nhục trước mọi bất công",
      "Lòng yêu thương, trân trọng phẩm giá, khát vọng sống và hạnh phúc của con người, đồng thời lên án những thế lực chà đạp lên quyền sống ấy",
      "Chỉ tập trung miêu tả vẻ đẹp thiên nhiên tách rời con người"
    ],
    "correctIndex": 2,
    "hint": "Giá trị nhân đạo là sợi chỉ đỏ xuyên suốt nền văn học dân tộc.",
    "explanation": "Dù ở thời đại nào, văn học chân chính luôn hướng về con người, bảo vệ quyền sống và khát vọng lương thiện."
  },
  {
    "id": "L11_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong Thơ Mới (1932 - 1945), ba nhà thơ Xuân Diệu, Huy Cận, Hàn Mặc Tử thể hiện ba sắc thái cái tôi trữ tình khác nhau như thế nào?",
    "options": [
      "Cả ba nhà thơ đều viết giống hệt nhau về đề tài chiến tranh",
      "Cả ba đều chỉ sáng tác bằng chữ Hán theo luật Đường",
      "Xuân Diệu buồn bã tuyệt vọng; Huy Cận vui tươi yêu đời; Hàn Mặc Tử viết thơ trào phúng",
      "Xuân Diệu sôi nổi, khát khao giao cảm với đời; Huy Cận trầm lắng, mang nỗi sầu vũ trụ và tình quê; Hàn Mặc Tử đau thương, mãnh liệt và mộng ảo siêu thực"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại 'Vội vàng', 'Tràng giang' và 'Đây thôn Vĩ Dạ'.",
    "explanation": "Mỗi nhà thơ tạo nên một thế giới nghệ thuật riêng biệt, góp phần làm nên diện mạo rực rỡ của phong trào Thơ Mới."
  },
  {
    "id": "L11_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "application",
    "difficulty": "medium",
    "question": "Kĩ năng tiếng Việt trọng tâm được rèn luyện trong chương trình Ngữ Văn 11 giúp ích trực tiếp nhất cho việc viết văn bản học thuật là gì?",
    "options": [
      "Sử dụng thật nhiều từ ngữ địa phương và tiếng lóng",
      "Viết câu văn càng dài, càng thiếu dấu chấm càng tốt",
      "Nhận diện và sửa lỗi dùng từ, lỗi cấu tạo câu, lỗi liên kết văn bản và sử dụng ngôn ngữ trang trọng, biện pháp tu từ đúng ngữ cảnh",
      "Học thuộc lòng bảng chữ cái tiếng Hán cổ"
    ],
    "correctIndex": 2,
    "hint": "Tiếng Việt thực hành luôn gắn với mục tiêu nâng cao năng lực tạo lập và tiếp nhận văn bản.",
    "explanation": "Viết đúng ngữ pháp, dùng từ chuẩn xác và diễn đạt mạch lạc là nền tảng của mọi bài văn nghị luận và nghiên cứu."
  },
  {
    "id": "L11_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bước vào kì thi cuối năm Ngữ Văn 11, nếu gặp đề bài yêu cầu viết bài văn nghị luận về một vấn đề xã hội đặt ra từ tác phẩm văn học (hoặc ngữ liệu mới), bước đầu tiên cần làm là gì?",
    "options": [
      "Kể lại một câu chuyện cổ tích không liên quan",
      "Chép lại phần Đọc hiểu vào phần Làm văn",
      "Phân tích toàn bộ nghệ thuật câu chữ của tác phẩm văn học đó suốt cả bài viết",
      "Xác định chính xác vấn đề xã hội cốt lõi mà đề bài yêu cầu bàn luận và lập dàn ý theo cấu trúc nghị luận xã hội"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt rõ yêu cầu 'nghị luận xã hội' với 'nghị luận văn học'.",
    "explanation": "Khi đề yêu cầu bàn luận về vấn đề đời sống, trọng tâm bài viết phải là lí lẽ và bằng chứng xã hội thực tế."
  },
  {
    "id": "L11_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự chuẩn bị tốt nhất từ nền tảng Ngữ Văn 11 để bước vào giai đoạn ôn thi Tốt nghiệp THPT lớp 12 là gì?",
    "options": [
      "Nắm vững phương pháp đọc hiểu theo từng loại văn bản (thơ, truyện, kịch, nghị luận, thông tin) và thành thạo kĩ năng viết đoạn/bài nghị luận độc lập",
      "Học thuộc lòng tất cả các bài văn mẫu trên mạng",
      "Chỉ tập trung học một thể loại thơ duy nhất",
      "Bỏ qua phần Tiếng Việt và văn bản thông tin"
    ],
    "correctIndex": 0,
    "hint": "Chương trình lớp 11 và lớp 12 cùng chung định hướng phát triển năng lực đọc - viết - nói - nghe.",
    "explanation": "Làm chủ phương pháp tư duy và kĩ năng tạo lập văn bản ở lớp 11 là bước đệm vững chắc để chinh phục kì thi Tốt nghiệp THPT."
  },
  {
    "id": "L11_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào khái quát đúng nhất giá trị của văn học đối với sự trưởng thành của người học sinh lớp 11?",
    "options": [
      "Văn học chỉ dành riêng cho những người muốn trở thành nhà thơ",
      "Văn học bồi đắp tâm hồn nhân ái, khả năng thấu cảm với thân phận con người, đồng thời rèn luyện tư duy phản biện và năng lực ngôn ngữ sắc bén",
      "Văn học chỉ dùng để giải trí nhất thời khi rảnh rỗi",
      "Văn học không có mối liên hệ nào với cuộc sống thực tại"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu nói nổi tiếng: 'Văn học là nhân học' (M. Gorki).",
    "explanation": "Học văn là học làm người: biết rung động trước cái đẹp, đau cùng nỗi đau đồng loại và biết diễn đạt tư tưởng một cách văn minh."
  },
  {
    "id": "L11_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Ngữ Văn 11 & Đề ôn thi cuối năm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong một đề thi tổng kết Ngữ Văn 11 hoàn chỉnh, yếu tố nào quyết định giúp bài làm của học sinh đạt điểm giỏi (từ 8.5 trở lên)?",
    "options": [
      "Dùng toàn bộ các câu văn mẫu có sẵn dù không khớp đề",
      "Đọc hiểu chính xác, sâu sắc; bài viết nghị luận đúng trọng tâm, lập luận chặt chẽ, bằng chứng chọn lọc, diễn đạt trong sáng giàu cảm xúc và không mắc lỗi chính tả, ngữ pháp",
      "Chỉ làm tốt phần Đọc hiểu và bỏ phần Làm văn",
      "Viết thật dài bất kể nội dung có lạc đề hay không"
    ],
    "correctIndex": 1,
    "hint": "Sự cân bằng toàn diện giữa kĩ năng Đọc hiểu, tư duy Nghị luận và năng lực diễn đạt Tiếng Việt.",
    "explanation": "Điểm cao đến từ sự chuẩn xác ở Đọc hiểu, chiều sâu tư duy ở Làm văn và sự chỉn chu trong từng câu chữ."
  }
];

export const getQuestionsByWeekLit11 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_LIT11.filter(q => q.week === num);
};

export const getFilteredQuestionsLit11 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_LIT11];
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
