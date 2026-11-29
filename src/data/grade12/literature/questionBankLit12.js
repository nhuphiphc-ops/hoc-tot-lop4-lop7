// NGÂN HÀNG CÂU HỎI NGỮ VĂN 12 LỚP 12 - CHUẨN TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN HỌC - 350 CÂU HỎI ĐẶC SẮC CÓ ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT

export const STAGES_LIT12 = [
  {
    "id": 1,
    "title": "Chặng 1: Văn Bản Thông Tin & Văn Nghị Luận Xã Hội",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Phương pháp đọc hiểu và kỹ năng viết đoạn văn nghị luận 200 chữ",
    "icon": "BookOpen",
    "color": "from-rose-600 to-purple-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Kiệt Tác Văn Xuôi Hiện Đại Việt Nam",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Vợ nhặt, Vợ chồng A Phủ, Chiếc thuyền ngoài xa, Hồn Trương Ba",
    "icon": "Feather",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Thơ Ca Kháng Chiến & Tiếng Việt Thực Hành",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Đất Nước, Tây Tiến, Việt Bắc, Sóng và phong cách ngôn ngữ",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Tổng Ôn Kỹ Năng & Luyện Đề Tốt Nghiệp THPT 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Luyện đề tổng hợp chuẩn cấu trúc Bộ GD&ĐT",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_LIT12 = [
  {
    "id": "theory",
    "name": "Nhận Biết & Lý Thuyết",
    "color": "bg-blue-100 text-blue-800"
  },
  {
    "id": "application",
    "name": "Thông Hiểu & Vận Dụng",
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

export const WEEKS_METADATA_LIT12 = {
  "1": {
    "title": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 1 môn Ngữ Văn 12."
  },
  "2": {
    "title": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 2 môn Ngữ Văn 12."
  },
  "3": {
    "title": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 3 môn Ngữ Văn 12."
  },
  "4": {
    "title": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 4 môn Ngữ Văn 12."
  },
  "5": {
    "title": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 5 môn Ngữ Văn 12."
  },
  "6": {
    "title": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 6 môn Ngữ Văn 12."
  },
  "7": {
    "title": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 7 môn Ngữ Văn 12."
  },
  "8": {
    "title": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 8 môn Ngữ Văn 12."
  },
  "9": {
    "title": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 9 môn Ngữ Văn 12."
  },
  "10": {
    "title": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 10 môn Ngữ Văn 12."
  },
  "11": {
    "title": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 11 môn Ngữ Văn 12."
  },
  "12": {
    "title": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 12 môn Ngữ Văn 12."
  },
  "13": {
    "title": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 13 môn Ngữ Văn 12."
  },
  "14": {
    "title": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 14 môn Ngữ Văn 12."
  },
  "15": {
    "title": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 15 môn Ngữ Văn 12."
  },
  "16": {
    "title": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 16 môn Ngữ Văn 12."
  },
  "17": {
    "title": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 17 môn Ngữ Văn 12."
  },
  "18": {
    "title": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 18 môn Ngữ Văn 12."
  },
  "19": {
    "title": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 19 môn Ngữ Văn 12."
  },
  "20": {
    "title": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 20 môn Ngữ Văn 12."
  },
  "21": {
    "title": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 21 môn Ngữ Văn 12."
  },
  "22": {
    "title": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 22 môn Ngữ Văn 12."
  },
  "23": {
    "title": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 23 môn Ngữ Văn 12."
  },
  "24": {
    "title": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 24 môn Ngữ Văn 12."
  },
  "25": {
    "title": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 25 môn Ngữ Văn 12."
  },
  "26": {
    "title": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 26 môn Ngữ Văn 12."
  },
  "27": {
    "title": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 27 môn Ngữ Văn 12."
  },
  "28": {
    "title": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 28 môn Ngữ Văn 12."
  },
  "29": {
    "title": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 29 môn Ngữ Văn 12."
  },
  "30": {
    "title": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 30 môn Ngữ Văn 12."
  },
  "31": {
    "title": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 31 môn Ngữ Văn 12."
  },
  "32": {
    "title": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 32 môn Ngữ Văn 12."
  },
  "33": {
    "title": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 33 môn Ngữ Văn 12."
  },
  "34": {
    "title": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 34 môn Ngữ Văn 12."
  },
  "35": {
    "title": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 35 môn Ngữ Văn 12."
  }
};

export const QUESTION_BANK_LIT12 = [
  {
    "id": "L12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chính của văn bản thông tin là gì?",
    "options": [
      "Xây dựng cốt truyện hư cấu với nhân vật tưởng tượng",
      "Cung cấp thông tin khách quan, chính xác, đáng tin cậy về sự vật, hiện tượng, sự kiện",
      "Tạo tiếng cười châm biếm bằng ngôn ngữ trào phúng",
      "Bộc lộ cảm xúc trữ tình cá nhân của nhà thơ"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt văn bản thông tin với văn bản văn học (thơ, truyện).",
    "explanation": "Văn bản thông tin hướng tới việc truyền đạt tri thức, dữ liệu, sự kiện khách quan đến người đọc."
  },
  {
    "id": "L12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các phương tiện phi ngôn ngữ thường được sử dụng trong văn bản thông tin hiện đại (văn bản đa phương thức) là:",
    "options": [
      "Các biện pháp ẩn dụ, hoán dụ",
      "Đối thoại kịch trên sân khấu",
      "Vần, nhịp và thanh điệu",
      "Hình ảnh, biểu đồ, bảng số liệu, sơ đồ, bản đồ"
    ],
    "correctIndex": 3,
    "hint": "Giúp thông tin trở nên trực quan, dễ hiểu.",
    "explanation": "Văn bản thông tin hiện đại kết hợp kênh chữ với kênh hình (sơ đồ, biểu đồ, ảnh chụp, infographic)."
  },
  {
    "id": "L12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cấu trúc một văn bản thông tin báo chí hoặc khoa học phổ thông, phần sa-pô (sapo) nằm ngay dưới nhan đề có vai trò gì?",
    "options": [
      "Ghi chú tiểu sử của nhà xuất bản",
      "Liệt kê tài liệu tham khảo ở cuối bài",
      "Tóm tắt nội dung cốt lõi, thu hút sự chú ý và dẫn dắt người đọc vào bài viết",
      "Thay thế hoàn toàn cho phần kết luận"
    ],
    "correctIndex": 2,
    "hint": "Đoạn văn ngắn in đậm ngay sau tiêu đề bài báo.",
    "explanation": "Sapo khái quát thông tin trọng tâm nhất để người đọc nắm nhanh vấn đề trước khi đọc chi tiết."
  },
  {
    "id": "L12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Để đảm bảo tính tin cậy của thông tin trong văn bản thuyết minh/thông tin, tác giả cần làm gì?",
    "options": [
      "Tự bịa đặt các con số cho ấn tượng",
      "Trích dẫn nguồn số liệu, nghiên cứu rõ ràng, chính xác và kiểm chứng được",
      "Chỉ dựa vào lời đồn đại chưa xác thực",
      "Dùng nhiều từ ngữ cảm thán chủ quan"
    ],
    "correctIndex": 1,
    "hint": "Tính xác thực là tiêu chuẩn hàng đầu của văn bản thông tin.",
    "explanation": "Nguồn trích dẫn uy tín và số liệu kiểm chứng được tạo nên độ tin cậy cho văn bản thông tin."
  },
  {
    "id": "L12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách trình bày thông tin theo trật tự 'nguyên nhân – kết quả' thường sử dụng nhóm từ nối nào?",
    "options": [
      "Do đó, bởi vì, dẫn đến, hệ quả là",
      "Bên cạnh đó, mặt khác, trái lại",
      "Ở phía Bắc, ở phía Nam",
      "Trước hết, tiếp theo, sau cùng"
    ],
    "correctIndex": 0,
    "hint": "Các quan hệ từ chỉ lý do và kết quả.",
    "explanation": "'Do đó, bởi vì, dẫn đến, hệ quả là' liên kết nguyên nhân với tác động hoặc kết quả."
  },
  {
    "id": "L12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngôn ngữ của văn bản thông tin cần đạt yêu cầu nào?",
    "options": [
      "Càng cầu kỳ, khó hiểu càng tốt",
      "Sáng rõ, chính xác, khách quan, phổ thông, hạn chế từ ngữ mơ hồ",
      "Sử dụng nhiều tiếng lóng trên mạng xã hội",
      "Giàu tính ước lệ tượng trưng và đa nghĩa"
    ],
    "correctIndex": 1,
    "hint": "Giúp mọi đối tượng độc giả tiếp nhận đúng một cách hiểu.",
    "explanation": "Tính chính xác, đơn nghĩa và khách quan là đặc trưng ngôn ngữ của văn bản thông tin."
  },
  {
    "id": "L12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự kết hợp giữa 'thông tin' và 'quan điểm/thái độ của người viết' trong văn bản thông tin hiện đại thường biểu hiện thế nào?",
    "options": [
      "Tác giả đưa dữ liệu khách quan làm nền tảng, đồng thời lồng ghép bình luận, đánh giá có chừng mực để định hướng nhận thức",
      "Tác giả bỏ hết số liệu và chỉ chửi mắng đối tượng",
      "Tác giả không được phép nêu bất kỳ nhận xét nào",
      "Văn bản biến thành truyện cổ tích"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ các bài phóng sự, bình luận xã hội hoặc bài viết về di sản, môi trường.",
    "explanation": "Văn bản thông tin hiện đại thường vừa cung cấp dữ liệu xác thực vừa gợi mở thông điệp nhân văn sâu sắc."
  },
  {
    "id": "L12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đánh giá một văn bản thông tin trên Internet, kỹ năng 'kiểm chứng chéo' (fact-checking) có nghĩa là:",
    "options": [
      "Đối chiếu thông tin với nhiều nguồn chính thống, uy tín khác nhau trước khi tin hoặc chia sẻ",
      "Chỉ đọc phần bình luận của người lạ",
      "Đọc thật nhanh phần tiêu đề rồi chia sẻ ngay",
      "Tin tuyệt đối vào mọi hình ảnh đã qua chỉnh sửa"
    ],
    "correctIndex": 0,
    "hint": "Chống tin giả (fake news) trong kỷ nguyên số.",
    "explanation": "Kiểm chứng chéo giúp nhận diện thông tin sai lệch, cắt ghép hoặc thiếu ngữ cảnh."
  },
  {
    "id": "L12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách tổ chức văn bản theo kiểu 'so sánh – đối chiếu' mang lại hiệu quả gì?",
    "options": [
      "Làm nổi bật điểm giống và khác nhau giữa hai sự vật, hiện tượng, giúp người đọc dễ phân biệt và lựa chọn",
      "Liệt kê ngẫu nhiên các ý không liên quan",
      "Gây nhầm lẫn giữa các khái niệm",
      "Kể lại sự việc theo thứ tự thời gian từ quá khứ đến hiện tại"
    ],
    "correctIndex": 0,
    "hint": "Thường dùng từ khóa 'tương tự', 'trong khi đó', 'khác với'.",
    "explanation": "So sánh – đối chiếu làm rõ bản chất và giá trị riêng của từng đối tượng được thuyết minh."
  },
  {
    "id": "L12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản thông tin và nghệ thuật lập luận hiện đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đề thi đọc hiểu Ngữ văn 12 theo chương trình mới, câu hỏi yêu cầu 'nêu tác dụng của việc sử dụng biểu đồ/số liệu trong văn bản' cần trả lời theo hướng nào?",
    "options": [
      "Chỉ để trang trí cho đẹp mắt",
      "Thay thế hoàn toàn nội dung chữ viết",
      "Tăng tính trực quan, sinh động; làm bằng chứng cụ thể, xác thực cho luận điểm; giúp người đọc dễ hình dung và tin tưởng",
      "Làm cho văn bản dài hơn để đủ trang"
    ],
    "correctIndex": 2,
    "hint": "Trả lời đủ 2 khía cạnh: hình thức (trực quan, sinh động) và nội dung (xác thực, thuyết phục).",
    "explanation": "Số liệu và biểu đồ vừa giúp hình dung trực quan vừa tăng sức thuyết phục khách quan cho văn bản."
  },
  {
    "id": "L12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba yếu tố cốt lõi tạo nên một văn bản nghị luận gồm:",
    "options": [
      "Nhân vật, cốt truyện, người kể chuyện",
      "Luận đề, luận điểm, lí lẽ và bằng chứng (dẫn chứng)",
      "Lời thoại, hành động kịch, chỉ dẫn sân khấu",
      "Vần, nhịp, hình ảnh thơ"
    ],
    "correctIndex": 1,
    "hint": "Nghị luận dùng lập luận logic để thuyết phục người đọc.",
    "explanation": "Một bài văn nghị luận chặt chẽ cần luận đề rõ ràng, hệ thống luận điểm mạch lạc và lí lẽ, bằng chứng xác đáng."
  },
  {
    "id": "L12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Luận điểm' trong bài văn nghị luận là gì?",
    "options": [
      "Những ý kiến, tư tưởng chính mà người viết nêu ra để làm sáng tỏ luận đề",
      "Những câu chuyện cười kể thêm cho vui",
      "Phần tóm tắt cốt truyện",
      "Danh sách tên tác giả"
    ],
    "correctIndex": 0,
    "hint": "Mỗi đoạn thân bài thường triển khai một luận điểm chính.",
    "explanation": "Luận điểm là các ý kiến khái quát trả lời trực tiếp cho vấn đề nghị luận (luận đề)."
  },
  {
    "id": "L12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Thao tác lập luận 'bác bỏ' có tác dụng gì trong văn bản nghị luận?",
    "options": [
      "Đồng tình vô điều kiện với mọi ý kiến sai lầm",
      "Kể lại một kỷ niệm buồn của tác giả",
      "Miêu tả cảnh đẹp thiên nhiên",
      "Dùng lí lẽ và dẫn chứng để chỉ ra chỗ sai trái, phiến diện của một ý kiến khác, từ đó khẳng định quan điểm đúng đắn"
    ],
    "correctIndex": 3,
    "hint": "Phản biện lại quan điểm trái chiều.",
    "explanation": "Bác bỏ giúp bài nghị luận sắc bén, toàn diện và có tính đối thoại cao."
  },
  {
    "id": "L12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Yêu cầu quan trọng nhất đối với dẫn chứng (bằng chứng) trong bài nghị luận xã hội là:",
    "options": [
      "Càng dài dòng, kể lể chi tiết vụn vặt càng tốt",
      "Chỉ nêu tên nhân vật mà không phân tích",
      "Lấy dẫn chứng hư cấu từ phim ảnh viễn tưởng để chứng minh thực tế xã hội",
      "Chân thực, tiêu biểu, chính xác và gắn trực tiếp với luận điểm đang bàn"
    ],
    "correctIndex": 3,
    "hint": "Dẫn chứng phải có thật, được nhiều người biết đến và phục vụ đúng luận điểm.",
    "explanation": "Dẫn chứng tiêu biểu, xác thực kết hợp phân tích ngắn gọn sẽ tăng sức thuyết phục mạnh mẽ."
  },
  {
    "id": "L12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Lập luận theo lối 'diễn dịch' có đặc điểm là:",
    "options": [
      "Nêu câu chủ đề ở cả đầu và cuối đoạn",
      "Đưa dẫn chứng trước rồi mới rút ra câu chủ đề ở cuối đoạn",
      "Không có câu chủ đề trong đoạn văn",
      "Nêu câu chủ đề (luận điểm) ở đầu đoạn, các câu sau triển khai lí lẽ và dẫn chứng làm rõ"
    ],
    "correctIndex": 3,
    "hint": "Đi từ cái chung (luận điểm) đến cái riêng (lí lẽ, dẫn chứng).",
    "explanation": "Đoạn văn diễn dịch đặt câu chủ đề ở vị trí đầu đoạn, rất thuận tiện cho người chấm dễ theo dõi ý."
  },
  {
    "id": "L12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết văn bản nghị luận về một hiện tượng đời sống, người viết cần tránh lỗi lập luận nào sau đây?",
    "options": [
      "Nhìn nhận vấn đề từ nhiều góc độ",
      "Ngụy biện khái quát hóa vội vã (lấy một vài trường hợp cá biệt để kết luận cho cả cộng đồng)",
      "Đề xuất giải pháp khả thi",
      "Phân tích nguyên nhân khách quan và chủ quan"
    ],
    "correctIndex": 1,
    "hint": "Lỗi suy diễn phiến diện, thiếu căn cứ.",
    "explanation": "Khái quát hóa vội vã hoặc công kích cá nhân làm giảm tính khách quan và logic của bài nghị luận."
  },
  {
    "id": "L12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khác nhau giữa 'lí lẽ' và 'bằng chứng' là gì?",
    "options": [
      "Lí lẽ và bằng chứng là hai tên gọi của cùng một thứ",
      "Lí lẽ là những phân tích, suy luận logic giải thích 'tại sao'; còn bằng chứng là sự kiện, số liệu, nhân vật thực tế chứng minh 'điều đó có thật'",
      "Lí lẽ chỉ dùng trong văn thơ, bằng chứng chỉ dùng trong toán học",
      "Bằng chứng là ý kiến chủ quan không cần kiểm chứng"
    ],
    "correctIndex": 1,
    "hint": "Lí lẽ trả lời câu hỏi 'Vì sao?', bằng chứng trả lời 'Có thật không?'.",
    "explanation": "Kết hợp nhuần nhuyễn giữa lí lẽ sắc bén và bằng chứng xác thực là bí quyết viết nghị luận thuyết phục."
  },
  {
    "id": "L12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn nghị luận cổ điển như 'Tuyên ngôn Độc lập' (Hồ Chí Minh), cách mở đầu trích dẫn Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền Pháp (1791) sử dụng nghệ thuật lập luận gì?",
    "options": [
      "Kể chuyện ngụ ngôn dân gian",
      "'Gậy ông đập lưng ông' – lấy chân lí phổ quát mà chính đối phương thừa nhận làm cơ sở pháp lí vững chắc",
      "Liệt kê các trận đánh lịch sử",
      "Dùng lối nói vòng vo tránh né vấn đề"
    ],
    "correctIndex": 1,
    "hint": "Vừa khẳng định quyền dân tộc, vừa dùng lý lẽ của chính Pháp – Mỹ để bác bỏ luận điệu xâm lược.",
    "explanation": "Đây là nghệ thuật lập luận mẫu mực, khôn khéo và đầy sức thuyết phục của Chủ tịch Hồ Chí Minh."
  },
  {
    "id": "L12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thế nào là đoạn văn trình bày theo cấu trúc 'tổng – phân – hợp'?",
    "options": [
      "Câu đầu nêu luận điểm khái quát, các câu giữa phân tích chứng minh, câu cuối chốt lại và nâng cao ý nghĩa",
      "Nêu dẫn chứng ở đầu và bỏ lửng ở cuối",
      "Không cần câu kết đoạn",
      "Chỉ có duy nhất 1 câu dài"
    ],
    "correctIndex": 0,
    "hint": "Tổng hợp ưu điểm của cả diễn dịch và quy nạp.",
    "explanation": "Đoạn tổng – phân – hợp tạo kết cấu chặt chẽ, trọn vẹn và sâu sắc."
  },
  {
    "id": "L12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Văn bản nghị luận: Cách xây dựng luận điểm và dẫn chứng thuyết phục",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mở bài trực tiếp trong bài văn nghị luận có ưu điểm gì khi đi thi?",
    "options": [
      "Không cần nhắc đến vấn đề nghị luận",
      "Bắt buộc phải trích 5 bài thơ khác nhau",
      "Ngắn gọn, đi thẳng vào luận đề, tiết kiệm thời gian và tránh lan man lạc đề",
      "Dài tới 2 trang giấy"
    ],
    "correctIndex": 2,
    "hint": "Gọn, rõ, trúng đề ngay từ những dòng đầu tiên.",
    "explanation": "Mở bài ngắn gọn, đúng trọng tâm giúp bạn dành nhiều thời gian cho phần thân bài."
  },
  {
    "id": "L12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Về mặt hình thức, một 'đoạn văn' 200 chữ đúng quy chuẩn phải đảm bảo yêu cầu nào?",
    "options": [
      "Bắt đầu từ chữ viết hoa lùi đầu dòng và kết thúc bằng dấu chấm xuống dòng, không ngắt thành nhiều đoạn",
      "Không cần dấu chấm câu",
      "Viết thành một bài thơ lục bát",
      "Chia thành 3 phần mở bài, thân bài, kết bài riêng biệt xuống dòng nhiều lần"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt 'đoạn văn' (1 khối thống nhất) với 'bài văn' (nhiều đoạn).",
    "explanation": "Nếu xuống dòng tách đoạn trong bài yêu cầu viết đoạn văn 200 chữ sẽ bị trừ điểm hình thức."
  },
  {
    "id": "L12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dung lượng hợp lí nhất trên giấy thi cho đoạn văn nghị luận xã hội khoảng 200 chữ là:",
    "options": [
      "Viết 1.000 chữ",
      "Khoảng 3 trang giấy thi",
      "Khoảng 2/3 trang giấy thi (từ 18 đến 25 dòng, dao động 180–250 chữ)",
      "Chỉ viết 3 dòng"
    ],
    "correctIndex": 2,
    "hint": "Không quá ngắn (thiếu ý) và không quá dài (mất thời gian cho câu sau).",
    "explanation": "Độ dài khoảng 20 dòng (~200 chữ) vừa đảm bảo triển khai đủ ý theo barem, vừa tối ưu thời gian làm bài."
  },
  {
    "id": "L12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trình tự 4 bước chuẩn để triển khai đoạn văn nghị luận xã hội về một tư tưởng đạo lí (hoặc một khía cạnh của vấn đề) là:",
    "options": [
      "Chỉ viết mỗi phần bài học hành động",
      "Kể tiểu sử cá nhân → Chép lại ngữ liệu đọc hiểu → Kết đoạn",
      "Chỉ nêu 5 dẫn chứng liên tiếp không giải thích",
      "Mở đoạn nêu vấn đề & giải thích ngắn gọn → Bàn luận (ý nghĩa/vai trò) + Dẫn chứng → Phản đề/Mở rộng → Bài học nhận thức và hành động"
    ],
    "correctIndex": 3,
    "hint": "Đảm bảo đủ 4 mảnh ghép: Giải thích – Bàn luận & Dẫn chứng – Phản đề – Bài học.",
    "explanation": "Bốn bước này khớp với cấu trúc chấm điểm (barem) của Bộ GD&ĐT."
  },
  {
    "id": "L12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đề bài chỉ hỏi một khía cạnh cụ thể (ví dụ: 'Viết đoạn văn trình bày suy nghĩ về ý nghĩa của sự tử tế'), ta nên dành nhiều dung lượng nhất cho phần nào?",
    "options": [
      "Giải thích từ điển dài 10 dòng",
      "Kể về một tác phẩm văn học không liên quan",
      "Phân tích ý nghĩa/giá trị của sự tử tế và nêu dẫn chứng chứng minh",
      "Viết phần mở đoạn thật dài"
    ],
    "correctIndex": 2,
    "hint": "Trọng tâm đề hỏi 'ý nghĩa' thì phải xoáy sâu vào ý nghĩa.",
    "explanation": "Tập trung khoảng 50–60% dung lượng đoạn văn vào đúng trọng tâm yêu cầu của đề bài."
  },
  {
    "id": "L12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần 'phản đề / lật ngược vấn đề' trong đoạn văn 200 chữ có tác dụng gì?",
    "options": [
      "Không có tác dụng gì",
      "Làm cho đoạn văn mâu thuẫn tự phủ nhận chính mình",
      "Thể hiện tư duy biện chứng, đa chiều bằng cách phê phán biểu hiện trái ngược hoặc chỉ ra giới hạn của vấn đề",
      "Dùng để kéo dài số chữ"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: ca ngợi sự tự tin nhưng cũng nhắc nhở ranh giới với sự tự phụ.",
    "explanation": "Phản đề ngắn gọn (1–2 câu) giúp lập luận chặt chẽ, sâu sắc và tránh cái nhìn phiến diện."
  },
  {
    "id": "L12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "application",
    "difficulty": "medium",
    "question": "Dẫn chứng nào sau đây phù hợp nhất cho đoạn văn nghị luận về 'Tinh thần vượt khó và khát vọng cống hiến của tuổi trẻ'?",
    "options": [
      "Nhân vật Chí Phèo trong tác phẩm của Nam Cao",
      "Tấm gương thầy giáo Nguyễn Ngọc Ký hoặc các vận động viên khuyết tật như Lê Văn Công vượt nghịch cảnh giành huy chương Paralympic",
      "Một người bạn hàng xóm không ai biết tên",
      "Một nhân vật siêu anh hùng trong truyện tranh viễn tưởng"
    ],
    "correctIndex": 1,
    "hint": "Nghị luận xã hội nên dùng người thật, việc thật ngoài đời thực.",
    "explanation": "Dẫn chứng người thật việc thật có sức truyền cảm hứng và độ tin cậy cao trong nghị luận xã hội."
  },
  {
    "id": "L12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu kết của đoạn văn 200 chữ nên viết như thế nào để tạo dư âm và ăn điểm sáng tạo?",
    "options": [
      "Gắn với bài học nhận thức và hành động cụ thể của bản thân, diễn đạt giàu hình ảnh hoặc trích dẫn danh ngôn cô đọng",
      "Đặt một câu hỏi vô nghĩa không liên quan",
      "Lặp lại nguyên văn câu đầu tiên",
      "Kết thúc đột ngột bằng 'Hết rồi!'"
    ],
    "correctIndex": 0,
    "hint": "Thông điệp hành động thiết thực cho thế hệ trẻ.",
    "explanation": "Kết đoạn bằng lời nhắn nhủ hành động chân thành, sâu sắc giúp đoạn văn trọn vẹn."
  },
  {
    "id": "L12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lỗi 'sa đà kể lể dẫn chứng' trong đoạn văn 200 chữ là gì?",
    "options": [
      "Dẫn chứng chỉ dài 2–3 dòng",
      "Không dùng dẫn chứng giả",
      "Nêu tên nhân vật kèm thành tựu nổi bật rồi bình luận ngay",
      "Dành tới 8–10 dòng chỉ để kể tiểu sử của một nhân vật mà quên phân tích lí lẽ gắn với luận điểm"
    ],
    "correctIndex": 3,
    "hint": "Dẫn chứng trong đoạn 200 chữ chỉ nên gói gọn trong 2–3 câu.",
    "explanation": "Cần chắt lọc chi tiết đắt giá nhất của dẫn chứng thay vì kể dài dòng."
  },
  {
    "id": "L12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để bài học nhận thức và hành động không bị sáo rỗng ('em hứa sẽ cố gắng học giỏi...'), học sinh nên viết theo hướng nào?",
    "options": [
      "Đổ lỗi cho hoàn cảnh xã hội",
      "Viết các khẩu hiệu chung chung lặp đi lặp lại",
      "Bỏ qua phần liên hệ bản thân",
      "Nêu hành động cụ thể, gắn với lứa tuổi và bối cảnh hiện đại (rèn kỹ năng, lan tỏa việc tốt, biết lắng nghe, hành động mỗi ngày)"
    ],
    "correctIndex": 3,
    "hint": "Cụ thể hóa thành việc làm nhỏ nhưng thiết thực.",
    "explanation": "Bài học hành động chân thành, thực tế luôn được đánh giá cao hơn những lời hứa suông."
  },
  {
    "id": "L12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ chuẩn barem điểm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong barem chấm đoạn văn 200 chữ (2,0 điểm), điểm thành phần thường được chia cho những tiêu chí nào?",
    "options": [
      "Chỉ chấm mỗi chữ viết đẹp",
      "Chỉ chấm phần mở đoạn",
      "Đảm bảo yêu cầu hình thức đoạn văn; Xác định đúng vấn đề nghị luận; Triển khai vấn đề mạch lạc với lí lẽ & dẫn chứng; Chính tả, ngữ pháp; Sáng tạo",
      "Chỉ đếm đúng 200 chữ, thừa 1 chữ là 0 điểm"
    ],
    "correctIndex": 2,
    "hint": "5 tiêu chí cơ bản trong hướng dẫn chấm thi THPT môn Ngữ văn.",
    "explanation": "Nắm rõ 5 tiêu chí trong barem giúp học sinh không bị mất điểm ở các mục hình thức, chính tả và sáng tạo."
  },
  {
    "id": "L12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Vợ nhặt' của nhà văn Kim Lân có tiền thân từ tác phẩm nào?",
    "options": [
      "Tiểu thuyết 'Xóm ngụ cư' (viết ngay sau Cách mạng tháng Tám nhưng bị mất bản thảo)",
      "Tập truyện 'Vang bóng một thời'",
      "Truyện ngắn 'Chí Phèo'",
      "Tập ký 'Tùy bút Sông Đà'"
    ],
    "correctIndex": 0,
    "hint": "Sau hòa bình lập lại (1954), Kim Lân dựa vào một phần cốt truyện cũ để viết lại thành 'Vợ nhặt'.",
    "explanation": "'Vợ nhặt' được viết lại từ phần đầu tiểu thuyết dang dở 'Xóm ngụ cư', in trong tập 'Con chó xấu xí' (1962)."
  },
  {
    "id": "L12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bối cảnh không gian và thời gian bao trùm toàn bộ truyện ngắn 'Vợ nhặt' là:",
    "options": [
      "Xóm ngụ cư nghèo xơ xác trong nạn đói khủng khiếp năm Ất Dậu 1945",
      "Vùng núi Tây Bắc thời kỳ chống Pháp",
      "Hà Nội những ngày toàn quốc kháng chiến 1946",
      "Miền Nam sau năm 1975"
    ],
    "correctIndex": 0,
    "hint": "Nạn đói lịch sử cướp đi sinh mạng của hơn hai triệu đồng bào ta.",
    "explanation": "Tác phẩm mở đầu bằng bức tranh nạn đói thê thảm năm 1945 ở xóm ngụ cư."
  },
  {
    "id": "L12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhan đề 'Vợ nhặt' có ý nghĩa nghệ thuật đặc sắc gì?",
    "options": [
      "Vừa tố cáo giá trị rẻ rúng của con người trong nạn đói (vợ mà 'nhặt' được dễ dàng), vừa làm nổi bật tình người ấm áp và khát vọng hạnh phúc",
      "Không có ý nghĩa gì đặc biệt",
      "Thể hiện sự coi thường phụ nữ của nhân vật Tràng",
      "Chỉ mang nghĩa miêu tả việc nhặt thóc rơi trên đường"
    ],
    "correctIndex": 0,
    "hint": "Nhan đề gồm hai từ tưởng như đối lập nhau: 'vợ' (thiêng liêng) và 'nhặt' (rẻ rúng).",
    "explanation": "Sự kết hợp 'Vợ nhặt' tạo nên tình huống truyện éo le, vừa xót xa vừa giàu giá trị nhân đạo."
  },
  {
    "id": "L12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết âm thanh tiếng quạ kêu thê thiết, mùi khét của rác rưởi và người chết đói nằm ngổn ngang đầu tác phẩm có tác dụng gì?",
    "options": [
      "Để chứng minh xóm ngụ cư rất giàu có",
      "Tạo không khí u ám, thê lương, làm nổi bật ranh giới mong manh giữa sự sống và cái chết, làm nền tôn lên ánh sáng của tình người",
      "Để giới thiệu nghề nghiệp của bà cụ Tứ",
      "Để tạo không khí lễ hội rộn ràng"
    ],
    "correctIndex": 1,
    "hint": "Lấy bóng tối của cái chết để tôn vinh ánh sáng của sự sống.",
    "explanation": "Bức tranh hiện thực tàn khốc của nạn đói làm điểm tựa tương phản để ngời sáng tình yêu thương."
  },
  {
    "id": "L12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao người dân xóm ngụ cư ban đầu lại ngạc nhiên khi thấy Tràng dẫn một người đàn bà về nhà?",
    "options": [
      "Vì người đàn bà đó là người nước ngoài",
      "Vì trong cảnh đói khát thân mình còn chưa lo nổi mà anh Tràng thô kệch, nghèo khổ lại 'nhặt' được vợ",
      "Vì Tràng vốn là người giàu nhất làng",
      "Vì Tràng đã có vợ từ trước"
    ],
    "correctIndex": 1,
    "hint": "'Ô hay, thế ra hắn cũng có vợ rồi đấy ư?'.",
    "explanation": "Giữa lúc cái đói đe dọa từng ngày, việc lấy thêm một miệng ăn là điều vô cùng lạ lùng."
  },
  {
    "id": "L12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết Tràng mua hai hào dầu thắp sáng căn nhà tăm tối trong đêm tân hôn mang ý nghĩa biểu tượng gì?",
    "options": [
      "Ánh sáng của niềm vui, sự trân trọng hạnh phúc gia đình và niềm tin vào sự đổi đời",
      "Chỉ để soi đường bắt trộm",
      "Thể hiện Tràng là người phung phí tiền bạc",
      "Không mang ý nghĩa biểu tượng nào"
    ],
    "correctIndex": 0,
    "hint": "Đêm tân hôn giữa nạn đói vẫn có ngọn đèn tỏa sáng.",
    "explanation": "Ngọn đèn dầu tuy nhỏ nhưng xua tan bóng tối thê lương, thắp lên hơi ấm mái ấm gia đình."
  },
  {
    "id": "L12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh 'lá cờ đỏ sao vàng' và đoàn người đi phá kho thóc Nhật xuất hiện ở cuối truyện 'Vợ nhặt' có giá trị gì?",
    "options": [
      "Làm cho kết thúc truyện trở nên bế tắc, tuyệt vọng hơn",
      "Cho thấy Tràng không quan tâm đến cuộc sống mới",
      "Mở ra con đường cách mạng, thể hiện niềm tin vào tương lai tươi sáng và quy luật 'tức nước vỡ bờ' của nhân dân",
      "Chỉ là chi tiết miêu tả cảnh đẹp buổi sáng"
    ],
    "correctIndex": 2,
    "hint": "Nét mới trong giá trị nhân đạo của văn học sau Cách mạng so với văn học 1930–1945.",
    "explanation": "Ánh sáng cách mạng mở lối thoát thực sự cho những người nông dân nghèo khổ, thoát khỏi cảnh chết đói."
  },
  {
    "id": "L12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bữa cơm ngày đói đón nàng dâu mới của gia đình bà cụ Tứ có món gì đặc biệt gây xúc động mạnh cho người đọc?",
    "options": [
      "Bánh chưng và giò lụa",
      "Nồi chè khoán nấu bằng cám chát xít nhưng được bà cụ Tứ giới thiệu vui vẻ để gắn kết tình thân",
      "Mâm cỗ đầy thịt gà, xôi gấc",
      "Cơm trắng với cá kho tộ"
    ],
    "correctIndex": 1,
    "hint": "Món ăn đắng chát của ngày đói nhưng chan chứa tình mẫu tử.",
    "explanation": "Nồi 'chè khoán' bằng cám vừa tố cáo tội ác của thực dân phát xít, vừa làm sáng lên tấm lòng nhân hậu của bà cụ Tứ."
  },
  {
    "id": "L12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tình huống truyện trong 'Vợ nhặt' thuộc kiểu tình huống nào?",
    "options": [
      "Tình huống nhận thức về nghệ thuật",
      "Tình huống trinh thám ly kỳ",
      "Tình huống độc đáo, éo le, vừa bi vừa hài (cưới vợ trong nạn đói)",
      "Tình huống phi lý trên sân khấu kịch"
    ],
    "correctIndex": 2,
    "hint": "Chuyện vui (cưới vợ) lại diễn ra trong hoàn cảnh bi thảm (nạn đói).",
    "explanation": "Tình huống éo le này là đòn bẩy bộc lộ toàn bộ vẻ đẹp tâm hồn của Tràng, người vợ nhặt và bà cụ Tứ."
  },
  {
    "id": "L12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Bối cảnh nạn đói 1945 và vẻ đẹp tình người",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị nhân đạo sâu sắc nhất của truyện ngắn 'Vợ nhặt' là gì?",
    "options": [
      "Khẳng định dù trong tình cảnh đói khát, cận kề cái chết, con người vẫn khao khát sống, khao khát hạnh phúc, yêu thương và hướng về tương lai",
      "Ca ngợi cuộc sống sung túc ở nông thôn trước 1945",
      "Chỉ trích người nông dân thiếu tính toán",
      "Khuyên con người nên chấp nhận số phận bi đát"
    ],
    "correctIndex": 0,
    "hint": "Niềm tin bất diệt vào bản chất lương thiện của con người lao động.",
    "explanation": "Kim Lân phát hiện và ngợi ca sức sống mãnh liệt, tình người ấm áp của người lao động giữa thảm họa."
  },
  {
    "id": "L12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật Tràng trong 'Vợ nhặt' làm nghề gì?",
    "options": [
      "Thầy đồ dạy chữ Nho",
      "Lái đò trên sông Đà",
      "Thợ rèn ở phố huyện",
      "Kéo xe bò thuê chở thóc cho Liên đoàn"
    ],
    "correctIndex": 3,
    "hint": "Nghề lao động chân tay nặng nhọc ở tỉnh.",
    "explanation": "Tràng là anh cu ngụ cư làm nghề kéo xe bò thuê kiếm sống qua ngày."
  },
  {
    "id": "L12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tràng đã nói câu hò nào khiến người đàn bà sau này theo về làm vợ?",
    "options": [
      "'Muốn ăn cơm trắng mấy giò này! Lại đây mà đẩy xe bò với anh, nì!'",
      "'Hôm nay trời nhẹ lên cao!'",
      "'Nhà tôi giàu lắm, cô về ở với tôi!'",
      "'Cô kia đi đâu mà vội thế?'"
    ],
    "correctIndex": 0,
    "hint": "Câu nói đùa bông phèng của người lao động khi đẩy xe thóc lên dốc.",
    "explanation": "Câu hò đùa vô tư ấy lại trở thành cái cớ để người đàn bà tìm đến Tràng trong lần gặp thứ hai."
  },
  {
    "id": "L12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi người đàn bà đồng ý theo mình về làm vợ một cách bất ngờ, tâm trạng ban đầu của Tràng là:",
    "options": [
      "Vui mừng nhảy cẫng lên ngay lập tức",
      "Hoảng sợ bỏ chạy trốn khỏi làng",
      "Tức giận đuổi người đàn bà đi",
      "'Chợn' (lo lắng vì thóc gạo đắt đỏ, thân mình còn khó nuôi) nhưng rồi 'tặc lưỡi một cái: Chặc, kệ!'"
    ],
    "correctIndex": 3,
    "hint": "Hai chữ 'Chặc, kệ!' thể hiện sự liều lĩnh nhưng đằng sau là lòng nhân ái và khao khát hạnh phúc.",
    "explanation": "Tràng ý thức rõ cái đói nhưng tình thương người và khát vọng tổ ấm đã chiến thắng nỗi lo cơm áo."
  },
  {
    "id": "L12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên đường dẫn người vợ nhặt về xóm ngụ cư, diện mạo và tâm trạng của Tràng thay đổi như thế nào?",
    "options": [
      "Vừa đi vừa than khóc thảm thiết",
      "Mặt hắn có một vẻ gì phớn phở khác thường, tủm tỉm cười một mình, mắt sáng lên lấp lánh, bước đi tự hào",
      "Mặt ủ rũ, cúi gằm xuống đất vì xấu hổ",
      "Tỏ ra lạnh nhạt, đi cách xa người vợ"
    ],
    "correctIndex": 1,
    "hint": "Hạnh phúc giản dị làm người đàn ông cục mịch trở nên rạng rỡ.",
    "explanation": "Tràng quên đi mọi lời bàn tán xì xào, ngập tràn niềm hạnh phúc lứa đôi lần đầu trong đời."
  },
  {
    "id": "L12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động Tràng đãi người đàn bà ăn bốn bát bánh đúc liền một lúc dù mình cũng nghèo đói thể hiện phẩm chất gì?",
    "options": [
      "Tấm lòng nhân hậu, hào phóng và sự đồng cảm sâu sắc với người cùng cảnh ngộ",
      "Sự lãng phí thức ăn",
      "Ý đồ lợi dụng người khác",
      "Tính khoe khoang giàu có"
    ],
    "correctIndex": 0,
    "hint": "Một miếng khi đói bằng một gói khi no.",
    "explanation": "Bốn bát bánh đúc là biểu hiện chân thực của tình thương người mộc mạc ở anh nông dân nghèo."
  },
  {
    "id": "L12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "application",
    "difficulty": "medium",
    "question": "Sáng hôm sau thức dậy, sự thay đổi sâu sắc nhất trong nhận thức của Tràng là gì?",
    "options": [
      "Cảm thấy mình 'nên người', có trách nhiệm với gia đình, yêu thương gắn bó với ngôi nhà và muốn góp sức xây dựng tổ ấm",
      "Trở nên lười biếng, ỷ lại hoàn toàn vào mẹ",
      "Cảm thấy hối hận vì đã lấy vợ",
      "Quyết định bỏ nhà đi phiêu bạt"
    ],
    "correctIndex": 0,
    "hint": "Nhìn thấy sân vườn sạch sẽ, mẹ và vợ quét tước nhà cửa.",
    "explanation": "Hạnh phúc gia đình đánh thức ý thức trách nhiệm và tình yêu thương sâu sắc trong Tràng."
  },
  {
    "id": "L12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết Tràng cảm thấy 'một nguồn vui sướng, phấn chấn đột ngột tràn ngập trong lòng... Hắn thấy hắn thương yêu và gắn bó với cái nhà của hắn lạ lùng' cho thấy:",
    "options": [
      "Tràng vừa nhặt được một túi tiền lớn",
      "Sức mạnh cảm hóa kì diệu của tình cảm gia đình đối với con người lao động",
      "Tràng không còn nhớ đến mẹ mình",
      "Nạn đói đã kết thúc hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Sự trưởng thành về tâm hồn từ một anh chàng vô tư, thô kệch.",
    "explanation": "Mái ấm gia đình đã biến đổi hoàn toàn thế giới nội tâm của Tràng."
  },
  {
    "id": "L12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đoạn kết tác phẩm, khi nghe tiếng trống thúc thuế và nhìn thấy hình ảnh trong óc (đoàn người đi phá kho thóc Nhật và lá cờ đỏ), Tràng có cảm xúc gì?",
    "options": [
      "Sợ hãi đóng chặt cửa trốn trong nhà",
      "Thấy 'ân hận, tiếc rẻ vơ vẩn' vì đã không tham gia hôm trước và hướng ánh nhìn về phía lá cờ cách mạng",
      "Thờ ơ không quan tâm",
      "Tức giận mắng nhiếc người vợ"
    ],
    "correctIndex": 1,
    "hint": "Chi tiết mở đường cho sự giác ngộ cách mạng của Tràng.",
    "explanation": "Tâm trạng tiếc rẻ ấy báo hiệu Tràng sẽ đi theo con đường cách mạng để giành lại sự sống."
  },
  {
    "id": "L12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật miêu tả tâm lý nhân vật Tràng của Kim Lân nổi bật ở điểm nào?",
    "options": [
      "Miêu tả tinh tế qua từng cử chỉ, lời nói mộc mạc, độc thoại nội tâm tự nhiên, chân thực đậm chất nông dân Bắc Bộ",
      "Chỉ kể tóm tắt qua lời người khác",
      "Sử dụng toàn bộ thuật ngữ triết học trừu tượng",
      "Dùng giọng văn châm biếm cay độc"
    ],
    "correctIndex": 0,
    "hint": "Ngôn ngữ đời thường giản dị nhưng giàu sức gợi.",
    "explanation": "Kim Lân rất am hiểu tâm lý người nông dân, khắc họa Tràng sinh động qua từng biến chuyển nhỏ nhất."
  },
  {
    "id": "L12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Nhân vật Tràng và sự đổi thay tâm lý",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nét đẹp cốt lõi trong tính cách nhân vật Tràng là:",
    "options": [
      "Vẻ ngoài thô kệch, cục mịch nhưng bên trong giàu lòng nhân ái, vị tha và khát vọng hạnh phúc mãnh liệt",
      "Lạnh lùng, vô cảm trước nỗi đau của người khác",
      "Khôn ngoan, thực dụng và tính toán chi li",
      "Yếu đuối, dễ đầu hàng số phận"
    ],
    "correctIndex": 0,
    "hint": "Vẻ đẹp khuất lấp sau ngoại hình xấu xí, nghèo khổ.",
    "explanation": "Tràng là hiện thân của vẻ đẹp tình người bình dị nhưng cao quý."
  },
  {
    "id": "L12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật người vợ nhặt trong truyện ngắn của Kim Lân có tên riêng là gì?",
    "options": [
      "Tên là Tấm",
      "Không có tên riêng (được gọi là 'thị', 'người đàn bà', 'nhà tôi')",
      "Tên là Mị",
      "Tên là Liên"
    ],
    "correctIndex": 1,
    "hint": "Việc không có tên riêng tượng trưng cho hàng vạn số phận phụ nữ nghèo trong nạn đói 1945.",
    "explanation": "Nhân vật không tên thể hiện tính khái quát cao về thân phận người phụ nữ bị nạn đói đẩy đến bước đường cùng."
  },
  {
    "id": "L12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bà cụ Tứ là người như thế nào trong gia đình Tràng?",
    "options": [
      "Người hàng xóm giàu có",
      "Mẹ của Tràng – một người mẹ nông dân nghèo khổ, già nua nhưng vô cùng nhân hậu, bao dung và giàu đức hi sinh",
      "Chị gái của Tràng",
      "Bà chủ kho thóc"
    ],
    "correctIndex": 1,
    "hint": "Người mẹ thấu hiểu nỗi khổ của con trai và con dâu.",
    "explanation": "Bà cụ Tứ là điểm tựa tinh thần ấm áp nhất của gia đình."
  },
  {
    "id": "L12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thay đổi của người vợ nhặt từ lúc ở chợ tỉnh đến sáng hôm sau về làm dâu nhà Tràng là:",
    "options": [
      "Từ vẻ chao chát, chỏng lỏn, liều lĩnh vì cái đói trở thành người phụ nữ hiền hậu, e thẹn, đảm đang và biết vun vén gia đình",
      "Chê bai gia cảnh nghèo khó của Tràng",
      "Bỏ trốn ngay trong đêm đầu tiên",
      "Trở nên hung dữ và lười biếng hơn"
    ],
    "correctIndex": 0,
    "hint": "Tình thương của Tràng và bà cụ Tứ đã trả lại cho thị nét nữ tính vốn có.",
    "explanation": "Cái đói làm biến dạng nhân cách bề ngoài, nhưng tình người đã đánh thức bản chất hiền thảo, chịu thương chịu khó của thị."
  },
  {
    "id": "L12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi hiểu ra Tràng vừa 'nhặt' được vợ giữa nạn đói, tâm trạng của bà cụ Tứ diễn biến phức tạp như thế nào?",
    "options": [
      "Thờ ơ coi như không có chuyện gì",
      "Tức giận đuổi ngay người đàn bà ra khỏi nhà",
      "Vô cùng sung sướng vì nhà có thêm người làm thuê",
      "Từ ngạc nhiên đến xót xa, tủi phận, lo lắng cho tương lai các con nhưng rồi nén nỗi buồn để bao dung, mở lòng đón nhận nàng dâu"
    ],
    "correctIndex": 3,
    "hint": "'Trong kẽ mắt kèm nhèm của bà rỉ xuống hai dòng nước mắt... Biết rằng chúng nó có nuôi nổi nhau sống qua được cơn đói khát này không?'.",
    "explanation": "Tâm lý bà cụ Tứ là sự hòa quyện giữa tình thương con sâu sắc và nỗi lo âu trước thực tại tàn khốc."
  },
  {
    "id": "L12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết bà cụ Tứ nói với các con: 'Rồi ra may mà ông giời cho khá... Ai giàu ba họ, ai khó ba đời?' thể hiện phẩm chất gì?",
    "options": [
      "Sự oán trách số phận",
      "Sự khoác lác thiếu thực tế",
      "Niềm lạc quan, tin tưởng vào tương lai và tấm lòng động viên con cái vượt qua nghịch cảnh",
      "Sự mê tín dị đoan"
    ],
    "correctIndex": 2,
    "hint": "Người mẹ luôn truyền hy vọng cho con cái ngay cả trong lúc khốn cùng nhất.",
    "explanation": "Dù lòng ngổn ngang lo âu, bà cụ Tứ vẫn cố tạo không khí ấm áp, gieo niềm tin cho đôi vợ chồng trẻ."
  },
  {
    "id": "L12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "application",
    "difficulty": "medium",
    "question": "Thái độ của người vợ nhặt khi đón nhận bát cháo cám từ tay bà cụ Tứ là:",
    "options": [
      "Cười nhạo sự nghèo khổ của nhà chồng",
      "Khóc lóc đòi bỏ về nhà mẹ đẻ",
      "Mắt tối sầm lại nhưng vẫn điềm nhiên và vào miệng, giữ thể diện và tấm lòng cho mẹ chồng",
      "Hất đổ bát cháo xuống đất vì chê dở"
    ],
    "correctIndex": 2,
    "hint": "Thái độ 'điềm nhiên và vào miệng' thể hiện sự thấu hiểu và nết na.",
    "explanation": "Người vợ nhặt hiểu nỗi lòng bà cụ Tứ nên lặng lẽ đón nhận, chia sẻ gian khổ cùng gia đình."
  },
  {
    "id": "L12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Người vợ nhặt chính là người đầu tiên mang thông tin gì về cho gia đình Tràng ở cuối truyện?",
    "options": [
      "Tin chiến thắng Điện Biên Phủ",
      "Tin về Việt Minh phá kho thóc Nhật chia cho người đói ở trên mạn Thái Nguyên, Bắc Giang",
      "Tin mùa màng năm nay bội thu",
      "Tin gia đình được chia ruộng đất"
    ],
    "correctIndex": 1,
    "hint": "Chính câu chuyện của thị đã khơi gợi luồng suy nghĩ mới mẻ trong Tràng.",
    "explanation": "Người vợ nhặt không chỉ vun vén gia đình mà còn mang đến tia sáng của phong trào cách mạng."
  },
  {
    "id": "L12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết bà cụ Tứ 'hấp háy cặp mắt cho đỡ nhoèn' khi nhìn hai con dọn dẹp nhà cửa sáng hôm sau gợi cảm xúc gì?",
    "options": [
      "Sự tức giận với con dâu",
      "Sự khó chịu vì bụi bặm",
      "Cơn buồn ngủ do thức khuya",
      "Niềm xúc động nghẹn ngào, hạnh phúc xen lẫn xót thương của người mẹ"
    ],
    "correctIndex": 3,
    "hint": "Cử chỉ nhỏ nhưng chứa đựng tình mẫu tử mênh mông.",
    "explanation": "Bà cụ Tứ vui mừng vì thấy ngôi nhà có sinh khí mới và con trai đã có người bầu bạn, sẻ chia."
  },
  {
    "id": "L12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua hình tượng người vợ nhặt, Kim Lân muốn gửi gắm thông điệp gì về người phụ nữ nông dân?",
    "options": [
      "Ẩn sau vẻ ngoài lam lũ, thậm chí liều lĩnh vì sinh tồn là khát vọng sống mãnh liệt và phẩm hạnh đảm đang, nhân hậu",
      "Họ không có khả năng thích nghi với hoàn cảnh",
      "Họ là những người dễ dàng từ bỏ danh dự",
      "Họ chỉ quan tâm đến vật chất"
    ],
    "correctIndex": 0,
    "hint": "Cái nhìn nhân ái, trân trọng của nhà văn đối với phụ nữ nghèo.",
    "explanation": "Thị theo Tràng về làm vợ thực chất là một cách bám víu vào sự sống và khát khao một mái ấm bình yên."
  },
  {
    "id": "L12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ nhặt\" (Kim Lân): Hình tượng người vợ nhặt và bà cụ Tứ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng nhất về nghệ thuật xây dựng nhân vật bà cụ Tứ?",
    "options": [
      "Kim Lân miêu tả bà cụ Tứ bằng giọng văn giễu nhại",
      "Bà cụ Tứ chỉ là nhân vật phụ mờ nhạt không có lời thoại",
      "Bà cụ Tứ là đại diện cho tầng lớp địa chủ phong kiến",
      "Bà cụ Tứ xuất hiện ở nửa sau tác phẩm nhưng là linh hồn của câu chuyện, được khắc họa sâu sắc qua ngoại hình, ngôn ngữ và độc thoại nội tâm"
    ],
    "correctIndex": 3,
    "hint": "Nhân vật người mẹ tiêu biểu cho vẻ đẹp truyền thống của người phụ nữ Việt Nam.",
    "explanation": "Bà cụ Tứ góp phần hoàn thiện bức thông điệp nhân đạo cao đẹp của 'Vợ nhặt'."
  },
  {
    "id": "L12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ chế chuyển nghĩa của biện pháp tu từ **ẩn dụ** là dựa trên quan hệ gì?",
    "options": [
      "Quan hệ trái ngược nhau",
      "Quan hệ tương đồng (giống nhau) giữa hai sự vật, hiện tượng",
      "Quan hệ nguyên nhân – kết quả",
      "Quan hệ tương cận (gần gũi, đi liền nhau)"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt ẩn dụ (tương đồng) và hoán dụ (tương cận).",
    "explanation": "Ẩn dụ gọi tên sự vật này bằng tên sự vật khác có nét tương đồng (như so sánh ngầm)."
  },
  {
    "id": "L12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ chế chuyển nghĩa của biện pháp tu từ **hoán dụ** là dựa trên quan hệ gì?",
    "options": [
      "Quan hệ giống nhau về hình thức",
      "Quan hệ tương cận (gần gũi, gắn bó thực tế như bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật)",
      "Quan hệ đối lập hoàn toàn",
      "Quan hệ đồng âm khác nghĩa"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: 'Áo chàm đưa buổi phân ly' (áo chàm chỉ người dân Việt Bắc).",
    "explanation": "Hoán dụ dựa trên mối liên hệ gần gũi có thực giữa các sự vật."
  },
  {
    "id": "L12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu thơ của Tố Hữu: 'Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên', 'áo nâu' và 'áo xanh' là biện pháp tu từ gì?",
    "options": [
      "Nói quá",
      "Hoán dụ (lấy trang phục đặc trưng để chỉ giai cấp nông dân và công nhân)",
      "Ẩn dụ",
      "So sánh"
    ],
    "correctIndex": 1,
    "hint": "Mối quan hệ gắn bó giữa trang phục và người mặc.",
    "explanation": "'Áo nâu' chỉ người nông dân, 'áo xanh' chỉ người công nhân – đây là hoán dụ lấy dấu hiệu của sự vật để gọi sự vật."
  },
  {
    "id": "L12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ: 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ' (Viễn Phương), từ 'mặt trời' thứ hai sử dụng biện pháp gì?",
    "options": [
      "Hoán dụ",
      "Điệp ngữ",
      "Ẩn dụ (ví Bác Hồ như mặt trời soi sáng và sưởi ấm cho dân tộc)",
      "Chơi chữ"
    ],
    "correctIndex": 2,
    "hint": "Mặt trời tự nhiên và hình ảnh ẩn dụ cao đẹp về Bác Hồ.",
    "explanation": "Hình ảnh 'mặt trời trong lăng' là ẩn dụ ca ngợi công lao vĩ đại, ánh sáng tư tưởng và trái tim ấm áp của Bác Hồ."
  },
  {
    "id": "L12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "application",
    "difficulty": "medium",
    "question": "Thành phần **chêm xen** trong câu thường được đánh dấu bằng dấu câu nào?",
    "options": [
      "Dấu gạch ngang, dấu ngoặc đơn hoặc dấu phẩy ở hai đầu",
      "Dấu chấm than ở đầu câu",
      "Không cần bất kỳ dấu hiệu ngăn cách nào",
      "Dấu chấm hỏi"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: 'Cô bé nhà bên (có ai ngờ) / Cũng vào du kích!'",
    "explanation": "Thành phần chêm xen thường nằm trong ngoặc đơn, giữa hai dấu gạch ngang hoặc hai dấu phẩy."
  },
  {
    "id": "L12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu: 'Thị Nở – người đàn bà xấu xí nhưng giàu tình thương – đã nấu cho Chí Phèo bát cháo hành', cụm từ giữa hai dấu gạch ngang là thành phần gì?",
    "options": [
      "Trạng ngữ chỉ thời gian",
      "Chủ ngữ chính của câu",
      "Thành phần chêm xen (bổ sung thông tin, làm rõ đặc điểm nhân vật Thị Nở)",
      "Vị ngữ"
    ],
    "correctIndex": 2,
    "hint": "Nếu lược bỏ cụm giữa hai dấu gạch ngang, cấu trúc nòng cốt câu vẫn nguyên vẹn.",
    "explanation": "Thành phần chêm xen cung cấp thêm thông tin giải thích và bộc lộ thái độ đánh giá của người viết."
  },
  {
    "id": "L12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ 'Nghe xao động nắng trưa / Nghe bàn chân đỡ mỏi' (Xuân Quỳnh) sử dụng kiểu ẩn dụ đặc biệt nào?",
    "options": [
      "Nói giảm nói tránh",
      "Hoán dụ lấy bộ phận chỉ toàn thể",
      "Ẩn dụ chuyển đổi cảm giác (lấy thính giác 'nghe' để cảm nhận thị giác 'nắng trưa')",
      "Ẩn dụ cách thức"
    ],
    "correctIndex": 2,
    "hint": "Nắng thường nhìn bằng mắt, nhưng ở đây lại 'nghe' thấy sự xao động.",
    "explanation": "Chuyển đổi từ cảm giác thị giác sang thính giác làm tăng tính biểu cảm tinh tế cho câu thơ."
  },
  {
    "id": "L12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu: 'Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm' (Hoàng Trung Thông), 'Bàn tay' là biện pháp tu từ gì?",
    "options": [
      "Nhân hóa",
      "Ẩn dụ",
      "Điệp từ",
      "Hoán dụ (lấy bộ phận 'bàn tay' để chỉ toàn thể con người lao động)"
    ],
    "correctIndex": 3,
    "hint": "Bộ phận cơ thể gắn liền với hành động lao động của con người.",
    "explanation": "'Bàn tay' chỉ người lao động – phép hoán dụ lấy bộ phận gọi toàn thể."
  },
  {
    "id": "L12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tác dụng tu từ nổi bật của thành phần chêm xen trong câu thơ 'Cô bé nhà bên (có ai ngờ) / Cũng vào du kích!' (Giang Nam) là:",
    "options": [
      "Tạo vần điệu cho câu thơ",
      "Bộc lộ trực tiếp cảm xúc ngạc nhiên, xúc động, thán phục của nhân vật trữ tình trước sự trưởng thành của cô bé",
      "Chỉ rõ thời gian diễn ra sự việc",
      "Giải thích nghĩa từ điển của từ 'du kích'"
    ],
    "correctIndex": 1,
    "hint": "Lời bình cảm thán chen vào mạch tự sự.",
    "explanation": "Cụm '(có ai ngờ)' bộc lộ sự ngỡ ngàng đầy tự hào của tác giả."
  },
  {
    "id": "L12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ ẩn dụ, hoán dụ và chêm xen",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi trả lời câu hỏi đọc hiểu về 'hiệu quả nghệ thuật của biện pháp tu từ ẩn dụ/hoán dụ', cần trình bày đủ mấy ý?",
    "options": [
      "3 ý: Gọi đúng tên và chỉ ra từ ngữ chứa biện pháp; Nêu tác dụng hình thức (tăng sức gợi hình, gợi cảm, sinh động); Nêu tác dụng nội dung (nhấn mạnh ý gì, thái độ gì)",
      "Chỉ cần ghi đúng tên biện pháp tu từ là đủ điểm tối đa",
      "Chỉ cần chép lại cả đoạn thơ",
      "Không cần nêu từ ngữ chứa biện pháp"
    ],
    "correctIndex": 0,
    "hint": "Công thức 3 bước trả lời câu hỏi tu từ chuẩn barem.",
    "explanation": "Trình bày đủ Gọi tên + Chỉ ra biểu hiện + Tác dụng nghệ thuật & nội dung sẽ đạt trọn điểm câu hỏi tu từ."
  },
  {
    "id": "L12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Vợ chồng A Phủ' được nhà văn Tô Hoài sáng tác năm 1952 là kết quả của sự kiện nào?",
    "options": [
      "Những năm tháng sống ở Hà Nội trước 1945",
      "Chuyến đi thực tế dài ngày cùng bộ đội giải phóng Tây Bắc năm 1952",
      "Chuyến đi thăm nước ngoài",
      "Chuyến công tác tại Đồng bằng sông Cửu Long"
    ],
    "correctIndex": 1,
    "hint": "In trong tập 'Truyện Tây Bắc' (1953).",
    "explanation": "Chuyến đi cùng bộ đội vào giải phóng Tây Bắc giúp Tô Hoài thấu hiểu đời sống đồng bào các dân tộc miền núi."
  },
  {
    "id": "L12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao Mị bị bắt về làm dâu gạt nợ cho nhà thống lí Pá Tra?",
    "options": [
      "Vì món nợ truyền kiếp từ đời bố mẹ Mị vay tiền nhà thống lí để cưới nhau nhưng không trả hết",
      "Vì Mị phạm tội trộm cắp",
      "Vì Mị tự nguyện muốn sống giàu sang",
      "Vì bố Mị bán Mị để lấy vàng"
    ],
    "correctIndex": 0,
    "hint": "Món nợ 'con trâu, con ngựa' trả mãi không hết lãi.",
    "explanation": "Hủ tục cho vay nặng lãi của bọn chúa đất phong kiến miền núi đã đẩy Mị vào kiếp nô lệ."
  },
  {
    "id": "L12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết mở đầu 'Ai ở xa về, có việc vào nhà thống lí Pá Tra thường trông thấy có một cô con gái ngồi quay sợi gai bên tảng đá trước cửa, cạnh tàu ngựa' gợi ấn tượng gì?",
    "options": [
      "Sự tự do, phóng khoáng của người con gái Mèo",
      "Cuộc sống an nhàn, sung sướng của con dâu nhà giàu",
      "Vị thế quyền lực của Mị trong gia đình",
      "Số phận nhỏ bé, cô độc, lầm lũi, bị giam hãm trong không gian tăm tối, ngang hàng với con vật"
    ],
    "correctIndex": 3,
    "hint": "Chú ý nghệ thuật đối lập giữa sự giàu có của nhà thống lí và dáng ngồi lủi thủi của Mị.",
    "explanation": "Tô Hoài tạo ấn tượng mạnh về thân phận trâu ngựa, câm lặng của Mị trong địa ngục trần gian."
  },
  {
    "id": "L12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "application",
    "difficulty": "medium",
    "question": "Trước khi làm dâu nhà Pá Tra, Mị là cô gái như thế nào?",
    "options": [
      "Xinh đẹp, tài hoa (thổi sáo, thổi lá hay), hiếu thảo, yêu tự do và có nhiều chàng trai theo đuổi",
      "Thích sống cô độc trong rừng",
      "Xấu xí, lười biếng và ích kỷ",
      "Trầm cảm, không biết giao tiếp với ai"
    ],
    "correctIndex": 0,
    "hint": "Mị từng bảo bố: 'Con nay đã biết cuốc nương làm ngô, con phải làm nương ngô giả nợ thay cho bố. Bố đừng bán con cho nhà giàu'.",
    "explanation": "Mị hội tụ đầy đủ vẻ đẹp tuổi trẻ, tài hoa và lòng hiếu thảo."
  },
  {
    "id": "L12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'căn buồng Mị nằm, kín mít, có một chiếc cửa sổ một lỗ vuông bằng bàn tay. Lúc nào trông ra cũng chỉ thấy trăng trắng, không biết là sương hay là nắng' mang ý nghĩa tượng trưng gì?",
    "options": [
      "Thể hiện sự mát mẻ vào mùa hè",
      "Tượng trưng cho sự giàu có của A Sử",
      "Miêu tả kiến trúc nhà ở hiện đại vùng cao",
      "Biểu tượng cho ngục tù giam hãm tuổi xuân, tự do và tâm hồn của Mị trong sự tăm tối, tê liệt ý thức thời gian"
    ],
    "correctIndex": 3,
    "hint": "Căn buồng như một nấm mồ chôn sống tuổi thanh xuân.",
    "explanation": "Không gian tù túng ấy cho thấy sự đày đọa cả thể xác lẫn tinh thần mà nhà thống lí áp đặt lên Mị."
  },
  {
    "id": "L12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự tê liệt tinh thần của Mị sau những năm tháng làm dâu gạt nợ được diễn tả qua chi tiết nào?",
    "options": [
      "Mị bỏ đi du lịch khắp Tây Bắc",
      "'Ở lâu trong cái khổ, Mị quen khổ rồi', 'bây giờ thì Mị tưởng mình cũng là con trâu, mình cũng là con ngựa', 'lùi lũi như con rùa nuôi trong xó cửa'",
      "Mị hàng ngày ca hát vui vẻ với mọi người",
      "Mị liên tục đánh trả lại A Sử"
    ],
    "correctIndex": 1,
    "hint": "Nỗi khổ lớn nhất không chỉ là đòn roi mà là sự tê liệt ý thức sống.",
    "explanation": "Thậm chí khi bố mất, Mị cũng không còn muốn ăn lá ngón tự tử nữa vì đã sống như một cái bóng vô hồn."
  },
  {
    "id": "L12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thần quyền và cường quyền ở Hồng Ngài đã cấu kết trói buộc cuộc đời Mị bằng cách nào?",
    "options": [
      "Chỉ dùng lời khuyên bảo nhẹ nhàng",
      "Dùng tiền bạc mua chuộc tình cảm của Mị",
      "Không có sự xuất hiện của hủ tục tôn giáo",
      "Cường quyền dùng món nợ và đòn roi của A Sử; thần quyền dùng lễ 'trình ma' khẳng định Mị đã là người nhà Pá Tra, sống làm con dâu, chết làm ma nhà nó"
    ],
    "correctIndex": 3,
    "hint": "Lễ cúng trình ma khiến Mị tin rằng dù chết cũng không thoát khỏi nhà thống lí.",
    "explanation": "Sự kết hợp giữa cường quyền tàn bạo và thần quyền mê tín đã trói chặt thân phận người phụ nữ Mèo."
  },
  {
    "id": "L12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hành động Mị định ăn lá ngón tự tử trong những tháng đầu về làm dâu thể hiện điều gì?",
    "options": [
      "Sự phản kháng đầu tiên tuy tiêu cực nhưng cho thấy Mị vẫn còn ý thức về nhân phẩm và khát vọng tự do",
      "Sự ham muốn quyền lực",
      "Sự thiếu hiếu thảo với cha già",
      "Sự hèn nhát không dám lao động"
    ],
    "correctIndex": 0,
    "hint": "Thà chết còn hơn sống kiếp nô lệ, nhưng vì thương bố già nên Mị lại ném nắm lá ngón xuống đất.",
    "explanation": "Đó là phản ứng tự vệ quyết liệt của một tâm hồn từng tự do, đồng thời cho thấy tấm lòng hiếu thảo của Mị."
  },
  {
    "id": "L12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vẻ đẹp thiên nhiên Tây Bắc ở đầu truyện được Tô Hoài khắc họa qua những chi tiết nào?",
    "options": [
      "Biển xanh cát trắng và những rặng dừa",
      "Váy hoa phơi trên mỏm đá xòe như con bướm sặc sỡ, tiếng sáo gọi bạn yêu, cảnh trai gái đi chơi Tết trên núi",
      "Phố phường sầm uất với ánh đèn neon",
      "Những cánh đồng cò bay thẳng cánh ở miền Tây"
    ],
    "correctIndex": 1,
    "hint": "Bức tranh mùa xuân Hồng Ngài rực rỡ sắc màu và âm thanh.",
    "explanation": "Thiên nhiên và phong tục mùa xuân Tây Bắc rực rỡ làm nổi bật hơn nữa bi kịch của kiếp người bị đọa đày."
  },
  {
    "id": "L12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Bức tranh Tây Bắc và số phận Mị",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị hiện thực nổi bật ở phần đầu truyện ngắn 'Vợ chồng A Phủ' là:",
    "options": [
      "Miêu tả cuộc sống giàu sang của tầng lớp thống trị để ca ngợi",
      "Ca ngợi lễ cúng trình ma",
      "Kể về sự phát triển công nghiệp ở miền núi",
      "Phản ánh chân thực cuộc sống tăm tối, bị áp bức bóc lột nặng nề của người dân lao động miền núi dưới ách thống trị của bọn chúa đất phong kiến"
    ],
    "correctIndex": 3,
    "hint": "Tố cáo tội ác của cha con thống lí Pá Tra.",
    "explanation": "Tô Hoài phơi bày bản chất tàn bạo của chế độ phong kiến miền núi trước khi cách mạng về."
  },
  {
    "id": "L12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những tác nhân bên ngoài nào đã đánh thức sức sống tiềm tàng trong tâm hồn Mị vào đêm tình mùa xuân ở Hồng Ngài?",
    "options": [
      "Ánh sáng của ngọn đèn dầu",
      "Cuộc gặp gỡ với A Phủ",
      "Lời mắng nhiếc của thống lí Pá Tra",
      "Không khí mùa xuân rực rỡ, tiếng sáo gọi bạn yêu văng vẳng và hơi men rượu ngày Tết"
    ],
    "correctIndex": 3,
    "hint": "Đặc biệt là tiếng sáo – biểu tượng cho tình yêu và khát vọng tự do.",
    "explanation": "Sắc xuân, men rượu và tiếng sáo thiết tha đã làm sống dậy ký ức tuổi trẻ trong Mị."
  },
  {
    "id": "L12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Âm thanh tiếng sáo trong đêm tình mùa xuân có diễn biến như thế nào trong tâm trí Mị?",
    "options": [
      "Từ ngoài đầu núi vọng vào → lửng lơ ngoài đường → rập rờn trong đầu Mị, thôi thúc Mị đi chơi xuân",
      "Là tiếng sáo buồn bã trong đám tang",
      "Chỉ vang lên một lần rồi tắt hẳn",
      "Do chính A Sử thổi để gọi Mị về làm việc"
    ],
    "correctIndex": 0,
    "hint": "Tiếng sáo đi từ thực tại bên ngoài vào sâu trong tâm tưởng.",
    "explanation": "Tiếng sáo trở thành tiếng gọi thiết tha của tự do và tình yêu tuổi trẻ."
  },
  {
    "id": "L12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách uống rượu của Mị trong ngày Tết ('cứ ực từng bát') thể hiện tâm trạng gì?",
    "options": [
      "Uống vì thói quen nghiện rượu",
      "Uống để chiều lòng A Sử",
      "Uống để ăn mừng cuộc sống sung sướng",
      "Uống để nuốt vào trong lòng nỗi uất ức, tủi hờn và sự phản kháng âm ỉ sau bao năm bị đọa đày"
    ],
    "correctIndex": 3,
    "hint": "Người ta uống rượu nhấm nháp, còn Mị uống 'ực từng bát' như nuốt hận.",
    "explanation": "Men rượu đưa Mị thoát khỏi thực tại tăm tối để sống lại những ngày tháng tươi đẹp xưa."
  },
  {
    "id": "L12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩ 'Nếu có nắm lá ngón trong tay lúc này, Mị sẽ ăn cho chết ngay, chứ không buồn nhớ lại nữa' cho thấy điều gì?",
    "options": [
      "Mị sợ hãi cái chết",
      "Mị muốn đầu độc A Sử",
      "Mị vẫn hoàn toàn vô cảm như con rùa trong xó cửa",
      "Mị đã thoát khỏi trạng thái tê liệt, ý thức được nỗi đau khổ hiện tại và khao khát thay đổi số phận"
    ],
    "correctIndex": 3,
    "hint": "Nhận ra mình đang khổ là dấu hiệu của sự hồi sinh ý thức.",
    "explanation": "Khi còn tê liệt thì Mị không buồn chết; nay ý thức sống trỗi dậy khiến nỗi đau thực tại trở nên không thể chịu nổi."
  },
  {
    "id": "L12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Các hành động liên tiếp của Mị trong đêm tình mùa xuân trước khi bị A Sử trói gồm:",
    "options": [
      "Xắn một miếng mỡ bỏ vào đĩa đèn cho sáng, quấn lại tóc, với tay lấy cái váy hoa vắt ở phía trong vách",
      "Ngồi yên một chỗ khóc thầm rồi đi ngủ",
      "Thu dọn hành lý bỏ về nhà bố đẻ",
      "Mở cửa chạy thẳng ra rừng cùng A Phủ"
    ],
    "correctIndex": 0,
    "hint": "Thắp sáng căn buồng tối và chuẩn bị trang phục đi chơi Tết.",
    "explanation": "Hành động thắp đèn và lấy váy hoa chứng tỏ khát vọng sống, làm đẹp và đi chơi xuân đã chiến thắng nỗi sợ."
  },
  {
    "id": "L12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bị A Sử trói đứng vào cột nhà bằng cả một thúng sợi đay, thái độ của Mị như thế nào?",
    "options": [
      "Mị gào khóc van xin A Sử tha thứ",
      "Mị lập tức đầu hàng và quên hết tiếng sáo",
      "Mị ngất xỉu hoàn toàn không cảm nhận được gì",
      "Trong bóng tối, Mị đứng im lặng, 'không biết mình đang bị trói', tâm hồn vẫn bay bổng theo tiếng sáo rập rờn"
    ],
    "correctIndex": 3,
    "hint": "Thể xác bị trói nhưng tâm hồn tự do không gì trói buộc nổi.",
    "explanation": "A Sử chỉ trói được thân xác Mị chứ không thể dập tắt sức sống mãnh liệt đang bùng cháy trong tâm hồn cô."
  },
  {
    "id": "L12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao khi vùng bước đi trong dây trói, 'tay chân đau không cựa được' và không nghe tiếng sáo nữa, Mị 'thổn thức nghĩ mình không bằng con ngựa'?",
    "options": [
      "Vì Mị nhớ lại lời bố dặn",
      "Vì Mị ghen tị với sắc đẹp của người khác",
      "Vì Mị muốn làm công việc chăn ngựa",
      "Vì nỗi đau thể xác đã kéo Mị về thực tại phũ phàng, nhận ra thân phận nô lệ còn thua cả con ngựa đang đứng ăn cỏ"
    ],
    "correctIndex": 3,
    "hint": "Con ngựa đứng gãi chân ăn cỏ còn Mị bị trói đứng thâu đêm.",
    "explanation": "Tiếng thổn thức ấy chất chứa nỗi tủi nhục và căm phẫn tột độ trước sự chà đạp nhân phẩm."
  },
  {
    "id": "L12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa của chi tiết 'Mị trẻ lắm. Mị vẫn còn trẻ. Mị muốn đi chơi' là:",
    "options": [
      "Cho thấy Mị đã quên tuổi thật của mình",
      "Chỉ là lời nói đùa của A Sử",
      "Khẳng định sự thức tỉnh mạnh mẽ của ý thức tuổi trẻ và quyền được hưởng hạnh phúc chính đáng",
      "Thể hiện tính ham chơi, thiếu trách nhiệm của Mị"
    ],
    "correctIndex": 2,
    "hint": "Câu văn ngắn, nhịp nhanh, điệp lại chữ 'Mị' đầy quả quyết.",
    "explanation": "Đó là tiếng nói của bản năng sống và khát vọng tuổi trẻ đòi quyền được sống đúng nghĩa."
  },
  {
    "id": "L12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự hồi sinh tâm hồn Mị trong đêm tình mùa xuân có ý nghĩa gì đối với kết cấu tác phẩm?",
    "options": [
      "Là bước đệm tâm lý tất yếu, chuẩn bị cho hành động táo bạo cắt dây trói cứu A Phủ và tự giải phóng ở phần sau",
      "Là kết thúc hoàn toàn cuộc đời nhân vật Mị",
      "Làm cho Mị ngoan ngoãn phục tùng nhà Pá Tra hơn",
      "Không liên quan đến các sự kiện phía sau"
    ],
    "correctIndex": 0,
    "hint": "Ngọn lửa đã nhen nhóm trong đêm tình mùa xuân chỉ chờ cơ hội bùng lên.",
    "explanation": "Không có sự trỗi dậy ở đêm tình mùa xuân thì hành động cứu A Phủ sau này sẽ thiếu cơ sở tâm lý."
  },
  {
    "id": "L12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Sức sống tiềm tàng đêm tình mùa xuân",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nghệ thuật miêu tả tâm lý đặc sắc nhất của Tô Hoài trong đoạn trích đêm tình mùa xuân là:",
    "options": [
      "Lược bỏ toàn bộ diễn biến nội tâm",
      "Ngòi bút phân tích tâm lý sắc sảo, tinh tế, kết hợp nhuần nhuyễn giữa ngoại cảnh (tiếng sáo, hơi rượu) với dòng hồi tưởng nội tâm",
      "Sử dụng bút pháp trào phúng, phóng đại",
      "Chỉ dùng đối thoại trực tiếp giữa các nhân vật"
    ],
    "correctIndex": 1,
    "hint": "Mị hầu như không nói thành lời nhưng thế giới nội tâm vô cùng sôi động.",
    "explanation": "Tô Hoài đã đi sâu vào từng rung động tinh vi trong tâm hồn người phụ nữ miền núi."
  },
  {
    "id": "L12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao A Phủ bị thống lí Pá Tra bắt trói đứng và bỏ đói chờ chết?",
    "options": [
      "Vì A Phủ đánh nhau với lính Pháp",
      "Vì A Phủ để hổ vồ mất một con bò trong lúc đi chăn bò cho nhà thống lí",
      "Vì A Phủ không chịu đi làm thuê",
      "Vì A Phủ trộm tiền của A Sử"
    ],
    "correctIndex": 1,
    "hint": "Thống lí Pá Tra coi mạng người rẻ hơn một con bò.",
    "explanation": "Mạng sống của A Phủ bị đem ra đánh đổi ngang bằng một con bò bị hổ vồ."
  },
  {
    "id": "L12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chi tiết nào đã tác động trực tiếp làm thay đổi thái độ thản nhiên của Mị khi nhìn thấy A Phủ bị trói?",
    "options": [
      "Một dòng nước mắt lấp lánh bò xuống hai hõm má đã xám đen lại của A Phủ",
      "Lời ra lệnh của thống lí Pá Tra",
      "Ánh lửa bập bùng từ bếp củi",
      "Tiếng gào thét cầu cứu của A Phủ"
    ],
    "correctIndex": 0,
    "hint": "Giọt nước mắt tuyệt vọng của người đàn ông gan góc.",
    "explanation": "Dòng nước mắt của A Phủ đã đánh thức lòng trắc ẩn và sự đồng cảm sâu sắc trong Mị."
  },
  {
    "id": "L12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhìn thấy dòng nước mắt của A Phủ, Mị nhớ lại chuyện gì của chính mình?",
    "options": [
      "Nhớ lại món nợ của bố mẹ",
      "Nhớ lại ngày cưới vui vẻ",
      "Nhớ lại tiếng sáo hồi còn trẻ",
      "Nhớ lại đêm năm trước Mị cũng bị A Sử trói đứng như thế, nước mắt chảy xuống miệng không lau đi được"
    ],
    "correctIndex": 3,
    "hint": "Từ thương người cùng cảnh ngộ, Mị nhận ra bản chất tàn ác của cha con thống lí.",
    "explanation": "Sự đồng cảm giai cấp khiến Mị nhận ra: 'Người kia việc gì mà phải chết thế. Chúng nó thật độc ác'."
  },
  {
    "id": "L12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi cắt dây trói cho A Phủ, Mị có suy nghĩ gì cho thấy sự vượt thoát khỏi nỗi sợ thần quyền?",
    "options": [
      "Mị chắc chắn mình sẽ không bị phát hiện",
      "Mị run rẩy sợ ma nhà thống lí trừng phạt",
      "Mị làm theo lệnh của A Sử",
      "Mị tưởng tượng nếu A Phủ trốn được thì Mị sẽ phải chết thay, nhưng 'làm sao Mị cũng không thấy sợ'"
    ],
    "correctIndex": 3,
    "hint": "Tình thương người và lòng căm thù tội ác đã chiến thắng nỗi sợ cái chết.",
    "explanation": "Lòng nhân ái và sự thức tỉnh khiến Mị vượt qua nỗi sợ hãi bấy lâu."
  },
  {
    "id": "L12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động Mị chạy theo A Phủ và nói 'A Phủ cho tôi đi... Ở đây thì chết mất!' mang ý nghĩa gì?",
    "options": [
      "Lời nói đùa lúc hoảng loạn",
      "Sự phụ thuộc hoàn toàn vào A Phủ",
      "Bước ngoặt tự giải phóng mình khỏi ngục tù phong kiến, chuyển từ phản kháng tự phát sang hành động quyết liệt giành lấy sự sống",
      "Sự hèn nhát bỏ chạy trốn tránh trách nhiệm"
    ],
    "correctIndex": 2,
    "hint": "Cởi trói cho A Phủ cũng chính là Mị tự cởi trói cho cuộc đời mình.",
    "explanation": "Tô Hoài khẳng định quy luật: có áp bức, có đấu tranh và con người tự cứu lấy mình."
  },
  {
    "id": "L12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi trốn khỏi Hồng Ngài, Mị và A Phủ đã đến đâu và có cuộc sống mới như thế nào?",
    "options": [
      "Quay về Hồng Ngài xin lỗi thống lí Pá Tra",
      "Di cư xuống đồng bằng Bắc Bộ",
      "Đến Phiềng Sa, nên duyên vợ chồng, được giác ngộ cách mạng bởi cán bộ A Châu và tham gia du kích bảo vệ bản làng",
      "Sống ẩn dật trong rừng sâu không gặp ai"
    ],
    "correctIndex": 2,
    "hint": "Phần kết mở ra tương lai tươi sáng dưới ánh sáng cách mạng.",
    "explanation": "Tại Phiềng Sa, A Phủ trở thành tiểu đội trưởng du kích, cùng Mị chiến đấu giải phóng quê hương."
  },
  {
    "id": "L12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nét đẹp tính cách nổi bật của nhân vật A Phủ trước khi về làm người ở gạt nợ là:",
    "options": [
      "Gian xảo, tham lam",
      "Lười biếng, thích dựa dẫm",
      "Gan góc, khỏe mạnh, yêu tự do, giỏi lao động (biết đúc lưỡi cày, cày giỏi, săn bò tót) và dám chống lại cường quyền (đánh A Sử)",
      "Yếu đuối, sợ sệt trước con nhà giàu"
    ],
    "correctIndex": 2,
    "hint": "Chàng trai Mèo tự do, hào phóng dù mồ côi nghèo khổ.",
    "explanation": "A Phủ đại diện cho sức sống hoang dã, bất khuất của người dân lao động Tây Bắc."
  },
  {
    "id": "L12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết ngọn lửa sưởi đêm đông trong nhà thống lí Pá Tra có vai trò nghệ thuật gì?",
    "options": [
      "Gây ra đám cháy lớn thiêu rụi nhà thống lí",
      "Không có vai trò gì",
      "Chỉ để miêu tả thời tiết mùa đông lạnh giá",
      "Vừa là ngọn lửa thực xua tan giá lạnh, vừa là ánh sáng giúp Mị nhìn thấy giọt nước mắt A Phủ và thắp lên ngọn lửa tình người, tự do"
    ],
    "correctIndex": 3,
    "hint": "Nếu không có bếp lửa bập bùng, Mị đã không thấy giọt nước mắt của A Phủ.",
    "explanation": "Ánh lửa mang ý nghĩa kép: ánh sáng vật lý và ánh sáng nhân văn sưởi ấm những kiếp người."
  },
  {
    "id": "L12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh với các tác phẩm văn học hiện thực phê phán trước 1945 (như 'Chí Phèo', 'Tắt đèn'), điểm mới trong tư tưởng nhân đạo của 'Vợ chồng A Phủ' là:",
    "options": [
      "Không chỉ tố cáo tội ác và thương cảm số phận bi thảm, mà còn chỉ ra con đường tự giải phóng gắn với cách mạng",
      "Chỉ viết về tầng lớp trí thức tiểu tư sản",
      "Không miêu tả nỗi khổ của người nông dân",
      "Kết thúc bằng cái chết bi thảm của nhân vật chính"
    ],
    "correctIndex": 0,
    "hint": "Ánh sáng cách mạng giải phóng con người khỏi vòng nô lệ.",
    "explanation": "Nhân vật không còn bế tắc trong vòng luẩn quẩn mà tìm thấy tương lai tươi sáng nhờ cách mạng."
  },
  {
    "id": "L12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Vợ chồng A Phủ\" (Tô Hoài): Hành động cởi trói cứu A Phủ và tự giải phóng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đặc sắc nghệ thuật nổi bật nhất của truyện ngắn 'Vợ chồng A Phủ' là:",
    "options": [
      "Kết cấu truyện lồng truyện phức tạp",
      "Nghệ thuật miêu tả tâm lý nhân vật tinh tế, ngôn ngữ kể chuyện đậm màu sắc phong tục Tây Bắc và cốt truyện giàu kịch tính",
      "Sử dụng toàn bộ thể thơ tự do",
      "Giọng văn châm biếm trào phúng"
    ],
    "correctIndex": 1,
    "hint": "Tô Hoài là bậc thầy về phong tục và tâm lý nhân vật.",
    "explanation": "Sự am hiểu sâu sắc văn hóa miền núi và ngòi bút tâm lý sắc sảo tạo nên sức sống lâu bền cho tác phẩm."
  },
  {
    "id": "L12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Chiếc thuyền ngoài xa' (1983) của Nguyễn Minh Châu thuộc giai đoạn văn học nào?",
    "options": [
      "Văn học lãng mạn 1930–1945",
      "Văn học Việt Nam thời kỳ đổi mới (sau 1975), tiêu biểu cho khuynh hướng nhận thức lại hiện thực đời sống",
      "Văn học trung đại",
      "Văn học sử thi chống Pháp"
    ],
    "correctIndex": 1,
    "hint": "Nguyễn Minh Châu là 'người mở đường tinh anh và tài năng' của văn học thời kỳ đổi mới.",
    "explanation": "Tác phẩm mang đậm cảm hứng thế sự – nhân sinh sâu sắc sau chiến tranh."
  },
  {
    "id": "L12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghệ sĩ nhiếp ảnh Phùng đi đến vùng biển miền Trung để làm gì?",
    "options": [
      "Chụp một bức ảnh cảnh biển buổi sáng có sương mù để bổ sung cho bộ lịch năm mới theo yêu cầu của trưởng phòng",
      "Đi nghỉ mát cùng gia đình",
      "Đi điều tra một vụ án hình sự",
      "Đi buôn bán hải sản"
    ],
    "correctIndex": 0,
    "hint": "Anh cần một bức ảnh nghệ thuật tĩnh vật/phong cảnh hoàn mỹ.",
    "explanation": "Nhiệm vụ của Phùng là chụp cảnh biển sớm tuyệt đẹp cho tờ lịch nghệ thuật."
  },
  {
    "id": "L12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Phát hiện thứ nhất của nghệ sĩ Phùng trên bãi biển buổi sớm là gì?",
    "options": [
      "Cảnh phiên chợ cá ồn ào",
      "Cảnh chiếc thuyền bị chìm trong bão",
      "Cảnh chiếc thuyền ngoài xa ẩn hiện trong biển sương mù pha chút màu hồng của ánh bình minh – một vẻ đẹp 'trời cho' toàn bích như bức tranh mực tàu",
      "Cảnh người đàn ông đánh vợ dã man"
    ],
    "correctIndex": 2,
    "hint": "'Đứng trước nó tôi trở nên bối rối, trong trái tim như có cái gì bóp thắt vào' – vẻ đẹp của cái Thiện.",
    "explanation": "Phùng thu vào ống kính một kiệt tác nghệ thuật hoàn mỹ của thiên nhiên."
  },
  {
    "id": "L12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Phát hiện thứ hai khiến Phùng 'kinh ngạc đến mức đứng ngây người ra' khi chiếc thuyền tiến vào bờ là:",
    "options": [
      "Trên thuyền chở đầy vàng bạc châu báu",
      "Gia đình ngư dân đang tổ chức tiệc cưới vui vẻ",
      "Từ chiếc thuyền đẹp như mơ ấy bước ra một người đàn bà thô kệch và gã đàn ông cục súc dùng thắt lưng quật tới tấp vào lưng vợ, còn đứa con chạy tới đánh lại bố",
      "Trên thuyền toàn bộ là lính địch"
    ],
    "correctIndex": 2,
    "hint": "Sự thật đời sống trần trụi, phi lý và tàn nhẫn ngay sau bức màn sương đẹp đẽ.",
    "explanation": "Bạo lực gia đình và bi kịch đói nghèo hiện ra phũ phàng đối lập hoàn toàn với vẻ đẹp bên ngoài."
  },
  {
    "id": "L12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự tương phản giữa hai phát hiện của nghệ sĩ Phùng đặt ra nghịch lí sâu sắc gì về nghệ thuật và cuộc đời?",
    "options": [
      "Nghệ thuật có thể rất đẹp từ khoảng cách xa, nhưng cuộc đời thực tế gần gũi lại chứa đựng nhiều ngang trái, khổ đau; nghệ thuật không thể tách rời cuộc đời",
      "Nhiếp ảnh chỉ nên chụp phong cảnh, không nên quan tâm đến con người",
      "Cuộc đời con người lúc nào cũng đẹp như tranh vẽ",
      "Nghệ thuật luôn giả dối và không có giá trị"
    ],
    "correctIndex": 0,
    "hint": "Thông điệp về mối quan hệ giữa nghệ thuật và hiện thực.",
    "explanation": "Người nghệ sĩ không thể chỉ đứng từ xa ngắm cái đẹp hình thức mà phải nhìn sâu vào bản chất phức tạp của đời sống."
  },
  {
    "id": "L12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động đầu tiên của Phùng khi chứng kiến cảnh người đàn ông đánh vợ là gì?",
    "options": [
      "Quay lưng bỏ đi về khách sạn",
      "Vứt chiếc máy ảnh xuống đất, chạy nhào tới can ngăn",
      "Cổ vũ người đàn ông",
      "Đứng yên tiếp tục bấm máy chụp cảnh đánh nhau"
    ],
    "correctIndex": 1,
    "hint": "Thái độ phản ứng bản năng của một cựu chiến binh giàu lòng trắc ẩn.",
    "explanation": "Phùng hành động theo tiếng gọi của lương tri, đặt tính mạng và nhân phẩm con người lên trên chiếc máy ảnh."
  },
  {
    "id": "L12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết thằng bé Phác lao ra giằng chiếc thắt lưng và đánh lại cha để bênh mẹ gợi lên bi kịch gì?",
    "options": [
      "Sự gắn kết hạnh phúc của gia đình hàng chài",
      "Sự hiếu thảo bình thường không đáng lo ngại",
      "Tính cách nghịch ngợm của trẻ con vùng biển",
      "Bi kịch bạo lực gia đình làm tổn thương nặng nề tâm hồn trẻ thơ, gieo mầm bạo lực và hận thù trong thế hệ sau"
    ],
    "correctIndex": 3,
    "hint": "Nỗi đau của người mẹ khi chứng kiến đứa con yêu quý bị vấy bẩn tâm hồn.",
    "explanation": "Thằng Phác vừa đáng thương vừa đáng lo vì cách phản kháng bản năng bằng bạo lực sẽ làm hỏng tương lai đứa trẻ."
  },
  {
    "id": "L12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa của chi tiết Phùng nhìn thấy 'tấm ảnh được treo ở nhiều nơi, nhất là trong các gia đình sành nghệ thuật' nhưng mỗi lần ngắm kĩ lại thấy 'hiện lên cái màu hồng hồng của ánh sương mai' và 'người đàn bà bước ra từ tấm ảnh' là:",
    "options": [
      "Tấm ảnh bị hỏng màu khi in",
      "Phùng bị ảo giác do làm việc quá sức",
      "Phùng hối hận vì đã chụp bức ảnh đó",
      "Nghệ thuật chân chính luôn gắn bó máu thịt với cuộc đời; đằng sau vẻ đẹp hoàn mỹ là nỗi ám ảnh khôn nguôi về thân phận con người"
    ],
    "correctIndex": 3,
    "hint": "Chi tiết kết thúc giàu tính triết lý của tác phẩm.",
    "explanation": "Bức ảnh đẹp nhưng luôn nhắc nhở người nghệ sĩ về trách nhiệm với nỗi đau của nhân dân."
  },
  {
    "id": "L12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Nguyễn Minh Châu lại chọn người kể chuyện xưng 'tôi' là một nghệ sĩ nhiếp ảnh (Phùng)?",
    "options": [
      "Vì tác giả không biết viết ngôi thứ ba",
      "Để tạo điểm nhìn nghệ thuật tinh tế (nhạy cảm với cái đẹp) và giúp câu chuyện tự sự trở nên chân thực, giàu tính chiêm nghiệm",
      "Vì Phùng là thẩm phán tòa án",
      "Để quảng cáo nghề nhiếp ảnh"
    ],
    "correctIndex": 1,
    "hint": "Điểm nhìn trần thuật ngôi thứ nhất qua lăng kính người nghệ sĩ.",
    "explanation": "Nhân vật Phùng vừa là người trong cuộc chứng kiến, vừa là người suy ngẫm về mối quan hệ nghệ thuật – đời sống."
  },
  {
    "id": "L12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Hai phát hiện của người nghệ sĩ nhiếp ảnh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tình huống truyện trong 'Chiếc thuyền ngoài xa' thuộc kiểu tình huống nào?",
    "options": [
      "Tình huống kì ảo",
      "Tình huống nhận thức (giúp nhân vật Phùng và Đẩu nhận ra sự thật đa chiều, phức tạp của cuộc sống)",
      "Tình huống hành động phiêu lưu",
      "Tình huống hài hước châm biếm"
    ],
    "correctIndex": 1,
    "hint": "Phá vỡ cái nhìn đơn giản, một chiều ban đầu.",
    "explanation": "Tình huống nhận thức là sở trường của Nguyễn Minh Châu trong văn xuôi sau 1975."
  },
  {
    "id": "L12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tại tòa án huyện, chánh án Đẩu đã khuyên người đàn bà hàng chài điều gì?",
    "options": [
      "Khuyên chị đưa chồng đi tù chung thân",
      "Khuyên chị nhẫn nhục chịu đựng suốt đời",
      "Khuyên chị bỏ lên thành phố kiếm sống",
      "Khuyên chị ly hôn với người chồng vũ phu để giải thoát khỏi cảnh bị đánh đập"
    ],
    "correctIndex": 3,
    "hint": "Đẩu đứng trên góc độ pháp luật và thiện chí bảo vệ phụ nữ.",
    "explanation": "Cả Đẩu và Phùng ban đầu đều nghĩ ly hôn là giải pháp tốt nhất cho người đàn bà."
  },
  {
    "id": "L12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phản ứng bất ngờ của người đàn bà hàng chài trước lời khuyên của Đẩu là gì?",
    "options": [
      "Vui mừng ký ngay đơn ly hôn",
      "Đòi chia tài sản chiếc thuyền",
      "Tức giận bỏ ra khỏi phòng xử án",
      "Chắp tay vái lạy và van xin: 'Quý tòa bắt tội con cũng được, phạt tù con cũng được, đừng bắt con bỏ nó!'"
    ],
    "correctIndex": 3,
    "hint": "Sự từ chối quyết liệt khiến Phùng và Đẩu hoàn toàn sững sờ.",
    "explanation": "Chị thà chịu đòn roi chứ kiên quyết không bỏ chồng."
  },
  {
    "id": "L12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "application",
    "difficulty": "medium",
    "question": "Lý do sâu xa khiến người đàn bà hàng chài nhất quyết không chịu bỏ chồng là gì?",
    "options": [
      "Vì chị rất thích bị chồng đánh",
      "Vì chị sợ dư luận làng xóm chê cười",
      "Vì gã chồng là người giàu có nhất vùng",
      "Vì cuộc sống mưu sinh bấp bênh trên biển cần một người đàn ông khỏe mạnh chèo chống lúc phong ba bão táp và để cùng nuôi dạy đàn con đông đúc"
    ],
    "correctIndex": 3,
    "hint": "'Đám đàn bà hàng chài ở thuyền chúng tôi cần phải có người đàn ông để chèo chống khi phong ba, để cùng làm ăn nuôi nấng đặng một sắp con nhà nào cũng trên dưới chục đứa'.",
    "explanation": "Đó là sự lựa chọn đau đớn nhưng đầy tỉnh táo và giàu đức hi sinh của người mẹ vì sự sinh tồn của cả đàn con."
  },
  {
    "id": "L12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo lời kể của người đàn bà, bản chất thực sự của người chồng trước khi trở nên vũ phu là:",
    "options": [
      "Một anh con trai cục tính nhưng hiền lành, chưa bao giờ đánh đập vợ; chính cái nghèo đói, đông con và sự bế tắc đã biến anh ta thành kẻ tàn nhẫn",
      "Một người đàn ông gia trưởng giàu có",
      "Một tên cướp biển hung ác bẩm sinh",
      "Một kẻ lười biếng nghiện ngập từ nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Chị nhìn chồng bằng con mắt thấu hiểu và bao dung, nhận ra gốc rễ của bi kịch là đói nghèo.",
    "explanation": "Người đàn bà vừa là nạn nhân, vừa nhìn thấy chồng mình cũng là nạn nhân của đói nghèo và thất học."
  },
  {
    "id": "L12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao người đàn bà lại xin chồng đưa lên bờ mà đánh chứ không đánh dưới thuyền?",
    "options": [
      "Vì không muốn các con phải chứng kiến cảnh bố đánh mẹ, giữ gìn tâm hồn trong sáng cho đàn con",
      "Vì trên bờ có nhiều người xem hơn",
      "Vì sợ làm hỏng chiếc thuyền",
      "Vì dưới thuyền không có chỗ đứng"
    ],
    "correctIndex": 0,
    "hint": "Tình mẫu tử vĩ đại giấu kín sau vẻ ngoài lam lũ.",
    "explanation": "Chị chấp nhận nỗi đau thể xác một mình để bảo vệ tuổi thơ của những đứa con."
  },
  {
    "id": "L12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "application",
    "difficulty": "medium",
    "question": "Niềm vui hiếm hoi, 'hạnh phúc' lớn nhất trong cuộc đời người đàn bà hàng chài mà chị kể lại ở tòa án là gì?",
    "options": [
      "Lúc được đi mua sắm ở phố huyện",
      "Lúc được chánh án Đẩu mời uống nước",
      "Lúc ngồi nhìn đàn con chúng nó được ăn no",
      "Lúc chồng đi biển xa"
    ],
    "correctIndex": 2,
    "hint": "Hạnh phúc giản dị nhưng thiêng liêng của người mẹ nghèo.",
    "explanation": "Mọi chịu đựng, hi sinh của chị đều chỉ hướng về một mục đích duy nhất: cho đàn con được no ấm và lớn khôn."
  },
  {
    "id": "L12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nói của người đàn bà với Đẩu và Phùng: 'Các chú đâu có phải là người làm ăn... cho nên các chú đâu có hiểu được cái việc của các người làm ăn lam lũ, khó nhọc' mang hàm ý gì?",
    "options": [
      "Nhắc nhở người cán bộ và người nghệ sĩ không thể áp dụng lý thuyết sách vở một cách đơn giản, máy móc vào đời sống thực tế đầy phức tạp của nhân dân",
      "Thể hiện thái độ coi thường cán bộ nhà nước",
      "Khuyên mọi người không nên nhờ đến pháp luật",
      "Chê trách Đẩu và Phùng lười lao động"
    ],
    "correctIndex": 0,
    "hint": "Khoảng cách giữa lý tưởng thiện chí trên giấy tờ và thực tế mưu sinh khắc nghiệt.",
    "explanation": "Lời nói mộc mạc mà sâu sắc như một bài học thức tỉnh cho cả người làm luật lẫn người làm nghệ thuật."
  },
  {
    "id": "L12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sau khi nghe câu chuyện của người đàn bà hàng chài, chánh án Đẩu và nghệ sĩ Phùng đã có sự 'vỡ lẽ' nào?",
    "options": [
      "Cho rằng bạo lực gia đình là chuyện bình thường",
      "Nhận ra lòng tốt thôi chưa đủ, luật pháp không thể tách rời thực tế đời sống; muốn giúp dân phải giải quyết tận gốc cái đói nghèo, lạc hậu",
      "Thấy người đàn bà thật ngu ngốc và bảo thủ",
      "Quyết định từ bỏ nghề nghiệp hiện tại"
    ],
    "correctIndex": 1,
    "hint": "Trong đầu Đẩu và Phùng 'có cái gì mới vừa vỡ ra'.",
    "explanation": "Họ nhìn đời đa chiều, sâu sắc và bao dung hơn, hiểu rằng không thể phán xét con người chỉ qua vẻ bề ngoài."
  },
  {
    "id": "L12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vẻ đẹp tâm hồn của nhân vật người đàn bà hàng chài là sự kết tinh của những phẩm chất nào?",
    "options": [
      "Tình mẫu tử bao la, lòng vị tha, sự thấu hiểu lẽ đời sâu sắc và đức hi sinh thầm lặng",
      "Tính cách đanh đá, chua ngoa",
      "Sự cam chịu mù quáng không biết suy nghĩ",
      "Sự ích kỷ chỉ lo cho bản thân"
    ],
    "correctIndex": 0,
    "hint": "Vẻ đẹp 'hạt ngọc ẩn giấu' trong tâm hồn người lao động lam lũ.",
    "explanation": "Dưới ngoại hình thô kệch, cam chịu là một trái tim người mẹ vĩ đại và cái nhìn đời rất từng trải."
  },
  {
    "id": "L12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tác phẩm \"Chiếc thuyền ngoài xa\" (Nguyễn Minh Châu): Câu chuyện của người đàn bà hàng chài ở tòa án",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thông điệp nhân sinh lớn nhất mà Nguyễn Minh Châu gửi gắm qua toàn bộ truyện ngắn 'Chiếc thuyền ngoài xa' là:",
    "options": [
      "Phụ nữ nên chấp nhận bạo lực gia đình",
      "Nghệ thuật nhiếp ảnh chỉ nên chụp thiên nhiên",
      "Pháp luật không có tác dụng trong cuộc sống",
      "Cần có cái nhìn đa diện, nhiều chiều, sâu sắc về cuộc sống và con người; đừng vội đánh giá sự vật qua vẻ ngoài hào nhoáng hay phiến diện"
    ],
    "correctIndex": 3,
    "hint": "Tư tưởng đổi mới về cách nhìn nhận con người và nghệ thuật.",
    "explanation": "Tác phẩm kêu gọi sự thấu cảm sâu sắc với số phận con người và cái nhìn đa chiều về hiện thực."
  },
  {
    "id": "L12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vở kịch 'Hồn Trương Ba, da hàng thịt' của Lưu Quang Vũ được sáng tác dựa trên chất liệu nào?",
    "options": [
      "Một tiểu thuyết phương Tây",
      "Một truyện cổ tích dân gian Việt Nam cùng tên",
      "Một vở kịch cổ điển Hy Lạp",
      "Một sự kiện lịch sử thời nhà Trần"
    ],
    "correctIndex": 1,
    "hint": "Lưu Quang Vũ mượn cốt truyện dân gian để gửi gắm triết lý nhân sinh hiện đại.",
    "explanation": "Từ tích truyện dân gian, tác giả nâng tầm thành bi kịch triết lý sâu sắc về lẽ sống của con người."
  },
  {
    "id": "L12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân nào dẫn đến cảnh trớ trêu 'hồn Trương Ba phải nhập vào xác anh hàng thịt'?",
    "options": [
      "Do Nam Tào gạch nhầm tên khiến Trương Ba chết oan; Đế Thích sửa sai bằng cách cho hồn Trương Ba sống nhờ trong xác anh hàng thịt vừa mới chết",
      "Do anh hàng thịt muốn đi tu",
      "Do Trương Ba tự nguyện đổi xác với anh hàng thịt",
      "Do vợ Trương Ba cầu xin Diêm Vương"
    ],
    "correctIndex": 0,
    "hint": "Sự tắc trách của Nam Tào và cách sửa sai vội vàng của Đế Thích.",
    "explanation": "Tình huống kịch bắt đầu từ việc sống nhờ thân xác người khác đầy bi hài."
  },
  {
    "id": "L12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau vài tháng sống trong thân xác anh hàng thịt, hồn Trương Ba bị biến đổi như thế nào?",
    "options": [
      "Vẫn giữ nguyên hoàn toàn sự thanh cao, nho nhã như xưa",
      "Quên hết tên tuổi của mình",
      "Trở thành người giỏi đánh cờ hơn trước",
      "Trở nên thô lỗ, cục cằn, thèm ăn thịt, uống rượu, thậm chí tát con trai và xao xuyến trước vợ hàng thịt"
    ],
    "correctIndex": 3,
    "hint": "Sự tha hóa dần dần khi linh hồn thanh cao phải nương tựa thể xác thô phàm.",
    "explanation": "Thể xác hàng thịt với những nhu cầu bản năng đã dần chi phối và làm vẩn đục tâm hồn Trương Ba."
  },
  {
    "id": "L12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong màn đối thoại giữa Hồn Trương Ba và Xác hàng thịt, Xác hàng thịt đã đưa ra lí lẽ sắc bén nào để phản bác Hồn?",
    "options": [
      "Xác bảo rằng mình không có cảm giác gì",
      "Xác khuyên Hồn nên đi tu trên núi",
      "Xác khẳng định mình có tiếng nói, sức mạnh bản năng tự nhiên và chính Hồn đã thỏa hiệp, đồng lõa với những ham muốn của Xác",
      "Xác nhận lỗi và xin hứa sẽ nghe lời Hồn tuyệt đối"
    ],
    "correctIndex": 2,
    "hint": "'Ta là cái bình để chứa đựng linh hồn... Ông đã làm gì để chống lại ta?'.",
    "explanation": "Cuộc đối thoại là sự tự đấu tranh nội tâm gay gắt, vạch trần sự tự huyễn hoặc của linh hồn khi tách rời thể xác."
  },
  {
    "id": "L12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "application",
    "difficulty": "medium",
    "question": "Phản ứng của vợ Trương Ba, cái Gái (cháu nội) và chị con dâu trước sự thay đổi của Trương Ba như thế nào?",
    "options": [
      "Vợ buồn bã đòi bỏ đi; cái Gái giận dữ chối bỏ ('Ông nội tôi chết rồi!'); chỉ có chị con dâu thấu hiểu nhưng cũng đầy xót xa",
      "Không ai nhận ra sự khác lạ",
      "Mọi người đều khen Trương Ba khỏe mạnh hơn",
      "Cả nhà vui mừng chào đón"
    ],
    "correctIndex": 0,
    "hint": "Người thân nhận ra sự xa lạ đáng sợ từ chính người thân yêu nhất của mình.",
    "explanation": "Nỗi đau lớn nhất của Trương Ba là bị chính những người thân yêu xa lánh, ghê sợ."
  },
  {
    "id": "L12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghịch lí đau đớn nhất mà Trương Ba phải đối mặt là gì?",
    "options": [
      "Bị hàng xóm kiện ra tòa",
      "Bị mất hết tài sản ruộng vườn",
      "Không còn bạn để đánh cờ",
      "Bên trong một đằng, bên ngoài một nẻo – muốn sống thanh cao nhưng buộc phải tồn tại trong hình hài và bản năng thô lỗ của kẻ khác"
    ],
    "correctIndex": 3,
    "hint": "Sự vênh lệch giữa hồn và xác tạo nên bi kịch tha hóa.",
    "explanation": "'Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn'."
  },
  {
    "id": "L12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua hình tượng Xác hàng thịt, Lưu Quang Vũ muốn khẳng định điều gì về phần thể xác của con người?",
    "options": [
      "Linh hồn có thể tồn tại độc lập hoàn toàn không cần thể xác",
      "Con người chỉ cần thỏa mãn nhu cầu ăn uống",
      "Thể xác là thứ hoàn toàn xấu xa cần tiêu diệt",
      "Thể xác và nhu cầu vật chất bản năng có vai trò quan trọng, không thể coi thường hay phủ nhận; nhưng nếu để thể xác lấn át lý trí sẽ dẫn đến dung tục, tha hóa"
    ],
    "correctIndex": 3,
    "hint": "Cần sự hài hòa giữa đời sống tinh thần và vật chất.",
    "explanation": "Tác giả nhìn nhận biện chứng mối quan hệ giữa hồn và xác: phải thống nhất và cân bằng."
  },
  {
    "id": "L12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết Trương Ba bàn tay to bè làm gãy chồi non cây na khi chăm vườn mang ý nghĩa gì?",
    "options": [
      "Sự thô bạo của thân xác hàng thịt đã phá hủy những gì tinh tế, đẹp đẽ mà tâm hồn Trương Ba nâng niu",
      "Thể hiện sức khỏe phi thường",
      "Trương Ba không biết cách làm vườn",
      "Cây na đã quá già cỗi"
    ],
    "correctIndex": 0,
    "hint": "Sự đối lập giữa bàn tay đồ tể và tâm hồn người làm vườn tinh tế.",
    "explanation": "Bàn tay giết lợn vô tình bẻ gãy chồi non như biểu tượng cho sự xung đột gay gắt giữa hồn và xác."
  },
  {
    "id": "L12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong kịch, xung đột kịch được đẩy lên đỉnh điểm ở lớp kịch nào?",
    "options": [
      "Sau cuộc đối thoại với xác hàng thịt và sự phản ứng dữ dội của người thân, Trương Ba châm hương gọi Đế Thích để đòi trả lại xác",
      "Lúc Nam Tào gạch nhầm tên trên sổ",
      "Lúc cu Tị chưa bị ốm",
      "Lúc Trương Ba mới bắt đầu đánh cờ với Đế Thích"
    ],
    "correctIndex": 0,
    "hint": "Cao trào dẫn đến quyết định mang tính bước ngoặt của nhân vật.",
    "explanation": "Khi nhận ra mình đang đánh mất chính mình và làm khổ người thân, Trương Ba quyết định đối mặt với Đế Thích."
  },
  {
    "id": "L12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Mâu thuẫn giữa thể xác và linh hồn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đặc trưng cơ bản của thể loại kịch được thể hiện rõ nhất qua đoạn đối thoại Hồn – Xác là:",
    "options": [
      "Xung đột kịch căng thẳng, gay gắt được bộc lộ trực tiếp qua ngôn ngữ đối thoại sắc bén và hành động kịch",
      "Sử dụng nhiều vần điệu trữ tình",
      "Lời kể chuyện gián tiếp của người dẫn chuyện",
      "Miêu tả phong cảnh thiên nhiên dài dòng"
    ],
    "correctIndex": 0,
    "hint": "Xung đột là linh hồn của kịch.",
    "explanation": "Màn đối thoại Hồn – Xác là đỉnh cao của xung đột nội tâm được sân khấu hóa đầy kịch tính."
  },
  {
    "id": "L12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi Đế Thích đề nghị cho hồn Trương Ba nhập vào xác bé cu Tị (vừa mới mất), Trương Ba đã quyết định như thế nào?",
    "options": [
      "Kiên quyết từ chối, xin Đế Thích cứu sống bé cu Tị và chấp nhận cái chết thanh thản cho bản thân",
      "Vui vẻ đồng ý ngay để được trẻ lại",
      "Xin tiếp tục sống trong xác hàng thịt",
      "Đòi nhập vào xác một vị quan giàu có"
    ],
    "correctIndex": 0,
    "hint": "Trương Ba không muốn lặp lại bi kịch vay mượn thân xác và cướp đi tuổi thơ của cu Tị.",
    "explanation": "Quyết định cao thượng ấy đưa Trương Ba trở về với bản chất nhân hậu, thanh cao vốn có."
  },
  {
    "id": "L12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu nói nổi tiếng của Trương Ba với Đế Thích thể hiện tuyên ngôn sống của nhân vật là:",
    "options": [
      "'Sống thế nào cũng được miễn là còn thở.'",
      "'Thể xác chẳng có ý nghĩa gì cả.'",
      "'Con người phải biết phục tùng số phận.'",
      "'Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn.'"
    ],
    "correctIndex": 3,
    "hint": "Khát vọng thống nhất giữa tâm hồn và thể xác.",
    "explanation": "Câu thoại chứa đựng tư tưởng cốt lõi của toàn bộ vở kịch."
  },
  {
    "id": "L12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi Trương Ba từ chối sống nhờ xác cu Tị, Đế Thích đã có quan niệm sống hời hợt nào?",
    "options": [
      "Đế Thích cho rằng 'trên đời này làm gì có ai được toàn vẹn', sống là chấp nhận vá víu, chắp nối",
      "Đế Thích ủng hộ Trương Ba chết đi",
      "Đế Thích khuyên Trương Ba nên sống giả dối",
      "Đế Thích không quan tâm đến sự sống"
    ],
    "correctIndex": 0,
    "hint": "Quan điểm sống dễ dãi của vị tiên trên trời đối lập với triết lý sống có nhân cách của người trần.",
    "explanation": "Trương Ba đã phê phán lối sống buông xuôi, chấp nhận sự giả tạo của Đế Thích."
  },
  {
    "id": "L12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuối vở kịch, sau khi Trương Ba chọn cái chết, hình ảnh nào xuất hiện mang ý nghĩa bất tử hóa tâm hồn nhân vật?",
    "options": [
      "Gia đình Trương Ba rời bỏ làng quê",
      "Khu vườn bị héo úa tàn lụi hoàn toàn",
      "Anh hàng thịt sống lại và đánh đuổi mọi người",
      "Hồn Trương Ba hiện lên chập chờn trong khu vườn xanh tươi, bên cây na trĩu quả và lời nói: 'Tôi vẫn ở liền ngay bên bà đây...'"
    ],
    "correctIndex": 3,
    "hint": "Chết về thể xác nhưng sống mãi trong kí ức yêu thương của người thân.",
    "explanation": "Cái kết đầy chất thơ khẳng định giá trị sống đích thực sẽ trường tồn mãi mãi."
  },
  {
    "id": "L12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động cái Gái (cháu nội Trương Ba) lấy hạt na vùi xuống đất ở màn kết tượng trưng cho điều gì?",
    "options": [
      "Sự tiếp nối của sự sống thanh sạch, cái đẹp và những giá trị tốt đẹp của ông nội sẽ đâm chồi nảy lộc ở thế hệ mai sau",
      "Sự lãng quên ông nội",
      "Cái Gái thích trồng cây bán lấy tiền",
      "Nỗi buồn tuyệt vọng không lối thoát"
    ],
    "correctIndex": 0,
    "hint": "'Cây na sẽ lớn lên...'.",
    "explanation": "Mầm xanh cây na là biểu tượng của niềm tin vào sự chiến thắng của cái Thiện và cái Đẹp."
  },
  {
    "id": "L12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Thông điệp phê phán xã hội mà Lưu Quang Vũ gửi gắm qua bi kịch sống nhờ của Trương Ba là:",
    "options": [
      "Phê phán trò chơi đánh cờ tướng",
      "Phê phán nghề làm vườn và nghề bán thịt",
      "Phê phán tình cảm gia đình",
      "Phê phán lối sống giả tạo, chắp vá, đánh mất bản sắc cá nhân và chạy theo dục vọng vật chất tầm thường"
    ],
    "correctIndex": 3,
    "hint": "Tính thời sự nóng hổi của kịch Lưu Quang Vũ trong bối cảnh xã hội hiện đại.",
    "explanation": "Vở kịch cảnh tỉnh con người trước nguy cơ tha hóa khi sống trái với bản chất thật của mình."
  },
  {
    "id": "L12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nói 'Sống nhờ vào đồ đạc, của cải người khác đã là chuyện không nên, đằng này đến cái thân tôi cũng phải sống nhờ anh hàng thịt' có ý nghĩa gì?",
    "options": [
      "Chê bai nghề đồ tể của anh hàng thịt",
      "Khẳng định lòng tự trọng và ý thức độc lập tự chủ: con người phải sống bằng chính giá trị và bản thể của mình",
      "Khuyên mọi người không nên đi mượn đồ",
      "Thể hiện sự ghen tị với người giàu"
    ],
    "correctIndex": 1,
    "hint": "Nâng tầm từ chuyện vay mượn vật chất lên triết lý về nhân cách sống.",
    "explanation": "Sống vay mượn, phụ thuộc là đánh mất tự do và phẩm giá con người."
  },
  {
    "id": "L12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa triết lý của câu thoại: 'Có những cái sai không thể sửa được. Chắp vá gượng ép chỉ càng làm sai thêm. Chỉ có cách là đừng bao giờ sai nữa, hoặc phải bù lại bằng một việc đúng khác' là:",
    "options": [
      "Không nên sửa chữa sai lầm bằng những giải pháp chắp vá, dối trá; phải dũng cảm đối diện sự thật và hành động đúng đắn",
      "Mọi sai lầm đều có thể che giấu",
      "Nếu đã sai thì cứ tiếp tục sai",
      "Con người không bao giờ được phép mắc lỗi"
    ],
    "correctIndex": 0,
    "hint": "Bài học về trách nhiệm và tính trung thực trong cuộc sống.",
    "explanation": "Lời thoại mang tính cảnh tỉnh sâu sắc đối với cách làm việc quan liêu, sửa sai qua loa."
  },
  {
    "id": "L12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao cái chết của Trương Ba ở cuối vở kịch không mang lại cảm giác bi lụy mà lại có vẻ đẹp bi tráng, thanh thản?",
    "options": [
      "Vì Đế Thích ép buộc Trương Ba phải chết",
      "Vì đó là cái chết tự nguyện để bảo toàn nhân phẩm, trả lại sự sống cho cu Tị và giữ trọn vẹn linh hồn cao đẹp",
      "Vì Trương Ba đã quá già không muốn sống nữa",
      "Vì Trương Ba không còn yêu thương gia đình"
    ],
    "correctIndex": 1,
    "hint": "Cái chết để bảo vệ lẽ sống cao đẹp – 'chết vinh còn hơn sống nhục'.",
    "explanation": "Sự lựa chọn cái chết của Trương Ba là chiến thắng của nhân cách trước cám dỗ sống bằng mọi giá."
  },
  {
    "id": "L12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ): Khát vọng sống là chính mình và bài học nhân sinh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bài học nhân sinh sâu sắc nhất cho thế hệ trẻ hôm nay từ vở kịch 'Hồn Trương Ba, da hàng thịt' là:",
    "options": [
      "Biết sống trung thực là chính mình, hài hòa giữa nhu cầu vật chất và giá trị tinh thần, không ngừng đấu tranh chống lại sự tầm thường hóa bản thân",
      "Chỉ cần chăm lo cho đời sống vật chất đầy đủ là đủ",
      "Tin vào phép màu của thần tiên",
      "Tránh xa mọi giao tiếp với xã hội"
    ],
    "correctIndex": 0,
    "hint": "Sống có bản lĩnh, có nhân cách toàn vẹn.",
    "explanation": "Vở kịch nhắc nhở mỗi người trẻ giữ vững bản sắc, lý tưởng sống đẹp và sự thống nhất giữa lời nói với việc làm."
  },
  {
    "id": "L12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp tác phẩm nào sau đây đều phản ánh số phận bi thảm và vẻ đẹp tâm hồn của người phụ nữ Việt Nam?",
    "options": [
      "'Vợ nhặt' (Kim Lân) và 'Vợ chồng A Phủ' (Tô Hoài)",
      "'Tây Tiến' và 'Người lái đò Sông Đà'",
      "'Tuyên ngôn Độc lập' và 'Hồn Trương Ba, da hàng thịt'",
      "'Đất Nước' và 'Ai đã đặt tên cho dòng sông?'"
    ],
    "correctIndex": 0,
    "hint": "Hình tượng người vợ nhặt và nhân vật Mị.",
    "explanation": "Cả hai tác phẩm đều ca ngợi sức sống mãnh liệt và khát vọng hạnh phúc của người phụ nữ lao động."
  },
  {
    "id": "L12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác giả của truyện ngắn 'Chiếc thuyền ngoài xa' là ai?",
    "options": [
      "Kim Lân",
      "Tô Hoài",
      "Nguyễn Minh Châu",
      "Lưu Quang Vũ"
    ],
    "correctIndex": 2,
    "hint": "Nhà văn quân đội tiên phong đổi mới văn học sau 1975.",
    "explanation": "Nguyễn Minh Châu sáng tác 'Chiếc thuyền ngoài xa' năm 1983."
  },
  {
    "id": "L12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong 'Vợ nhặt', câu nói của bà cụ Tứ 'Chúng mày lấy nhau lúc này, u thương quá...' thể hiện tâm trạng gì?",
    "options": [
      "Sự giận dữ với người vợ nhặt",
      "Sự vô tâm trước tương lai gia đình",
      "Sự phản đối gay gắt cuộc hôn nhân của Tràng",
      "Tình thương con sâu sắc, sự xót xa trước cảnh ngộ éo le ngày đói nhưng vẫn bao dung tác thành cho con"
    ],
    "correctIndex": 3,
    "hint": "Ba chữ 'u thương quá' chan chứa nước mắt và tình mẫu tử.",
    "explanation": "Bà cụ Tứ thương cho cảnh nghèo của các con nhưng vẫn mở rộng vòng tay đón nhận."
  },
  {
    "id": "L12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Biện pháp tu từ nào được sử dụng trong câu: 'Thôn Đoài ngồi nhớ thôn Đông / Cau thôn Đoài nhớ giầu không thôn nào' (Nguyễn Bính)?",
    "options": [
      "Chơi chữ đồng âm",
      "Nói quá",
      "Hoán dụ (lấy tên địa danh 'thôn Đoài', 'thôn Đông' chỉ người dân sống ở đó)",
      "Liệt kê"
    ],
    "correctIndex": 2,
    "hint": "Quan hệ tương cận giữa vật chứa (nơi chốn) và vật bị chứa (con người).",
    "explanation": "'Thôn Đoài', 'thôn Đông' hoán dụ chỉ chàng trai thôn Đoài và cô gái thôn Đông."
  },
  {
    "id": "L12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm giống nhau trong cách kết thúc hai truyện ngắn 'Vợ nhặt' và 'Vợ chồng A Phủ' là:",
    "options": [
      "Đều kết thúc bằng cái chết của nhân vật chính",
      "Đều mang màu sắc bi quan tuyệt vọng",
      "Đều quay trở về cuộc sống nô lệ cũ",
      "Đều mở ra ánh sáng cách mạng và niềm tin vào tương lai tươi sáng cho các nhân vật lao động nghèo"
    ],
    "correctIndex": 3,
    "hint": "Hình ảnh lá cờ đỏ sao vàng ở 'Vợ nhặt' và khu du kích Phiềng Sa ở 'Vợ chồng A Phủ'.",
    "explanation": "Cả hai đều mang cảm hứng lãng mạn cách mạng và niềm tin vào sự đổi đời."
  },
  {
    "id": "L12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong văn bản nghị luận, đoạn văn trình bày theo cách 'quy nạp' đặt câu chủ đề ở vị trí nào?",
    "options": [
      "Ở cuối đoạn văn",
      "Ở giữa đoạn văn",
      "Không có câu chủ đề",
      "Ở đầu đoạn văn"
    ],
    "correctIndex": 0,
    "hint": "Đi từ các lí lẽ, dẫn chứng cụ thể rồi rút ra kết luận khái quát ở cuối.",
    "explanation": "Đoạn văn quy nạp đặt câu chốt ý khái quát ở câu cuối cùng."
  },
  {
    "id": "L12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "So sánh nhân vật người vợ nhặt ('Vợ nhặt') và người đàn bà hàng chài ('Chiếc thuyền ngoài xa'), nét chung đáng quý nhất của họ là:",
    "options": [
      "Cả hai đều chọn cách bỏ rơi gia đình",
      "Ẩn sau vẻ ngoài thô kệch, lam lũ vì mưu sinh là tấm lòng nhân hậu, đức hi sinh và khát vọng giữ gìn mái ấm gia đình",
      "Cả hai đều có tên riêng rất đẹp",
      "Cả hai đều có học thức cao và giàu có"
    ],
    "correctIndex": 1,
    "hint": "Vẻ đẹp khuất lấp bên trong của người phụ nữ lao động Việt Nam.",
    "explanation": "Dù ở hai hoàn cảnh khác nhau, cả hai người phụ nữ đều ngời sáng tình yêu thương và nghị lực sống."
  },
  {
    "id": "L12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi viết bài văn nghị luận phân tích một tác phẩm kịch (như 'Hồn Trương Ba, da hàng thịt'), cần chú ý khai thác đặc trưng thể loại nào?",
    "options": [
      "Tình huống kịch, xung đột kịch, hành động kịch và ngôn ngữ đối thoại – độc thoại của nhân vật",
      "Chỉ tóm tắt cốt truyện từ đầu đến cuối",
      "Chỉ phân tích vần điệu như phân tích thơ",
      "Bỏ qua các lời chỉ dẫn sân khấu"
    ],
    "correctIndex": 0,
    "hint": "Kịch khác với truyện ngắn và thơ ở tính sân khấu và xung đột trực tiếp.",
    "explanation": "Phân tích đúng đặc trưng kịch bản văn học sẽ làm nổi bật chiều sâu tư tưởng của tác phẩm."
  },
  {
    "id": "L12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thành phần chêm xen trong câu: 'Nguyễn Minh Châu – người mở đường tinh anh của văn học Việt Nam thời kỳ đổi mới – đã để lại nhiều kiệt tác' có tác dụng gì?",
    "options": [
      "Thay thế cho vị ngữ",
      "Làm câu văn trở nên rườm rà",
      "Nêu thời gian sáng tác tác phẩm",
      "Bổ sung thông tin đánh giá, tôn vinh vị thế và đóng góp văn học của nhà văn Nguyễn Minh Châu"
    ],
    "correctIndex": 3,
    "hint": "Cụm nằm giữa hai dấu gạch ngang.",
    "explanation": "Cụm chêm xen vừa cung cấp tri thức nền vừa thể hiện sự trân trọng đối với tác giả."
  },
  {
    "id": "L12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Ngữ Văn 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong cấu trúc đề thi Ngữ văn THPT mới (2025–2026), ngữ liệu phần Đọc hiểu và phần Viết có điểm gì đáng lưu ý?",
    "options": [
      "Chỉ lấy nguyên văn các bài trong sách giáo khoa",
      "Sử dụng ngữ liệu hoàn toàn mới ngoài sách giáo khoa để đánh giá đúng năng lực đọc – viết thực chất, tránh học vẹt văn mẫu",
      "Chỉ thi trắc nghiệm 100%",
      "Không có phần Đọc hiểu"
    ],
    "correctIndex": 1,
    "hint": "Đổi mới kiểm tra đánh giá theo Chương trình GDPT 2018.",
    "explanation": "Học sinh cần nắm chắc phương pháp đọc hiểu thể loại và kỹ năng viết thay vì học thuộc văn mẫu."
  },
  {
    "id": "L12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Đất Nước' của Nguyễn Khoa Điềm nằm trong chương thứ mấy của trường ca 'Mặt đường khát vọng'?",
    "options": [
      "Chương III",
      "Chương I",
      "Chương V",
      "Chương X"
    ],
    "correctIndex": 2,
    "hint": "Sáng tác năm 1971 tại chiến khu Trị – Thiên.",
    "explanation": "Đoạn trích thuộc phần đầu chương V của trường ca 'Mặt đường khát vọng'."
  },
  {
    "id": "L12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngay ở câu thơ mở đầu 'Khi ta lớn lên Đất Nước đã có rồi', tác giả khẳng định điều gì?",
    "options": [
      "Đất Nước có tự bao giờ, trường tồn lâu đời trước khi mỗi cá nhân sinh ra",
      "Đất Nước là khái niệm trừu tượng xa vời",
      "Đất Nước mới được thành lập gần đây",
      "Đất Nước chỉ tồn tại trong sách vở"
    ],
    "correctIndex": 0,
    "hint": "Chữ 'Đất Nước' được viết hoa trang trọng.",
    "explanation": "Đất Nước là một thực thể thiêng liêng, có lịch sử lâu đời gắn bó từ thuở ấu thơ của mỗi người."
  },
  {
    "id": "L12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong những câu thơ: 'Đất Nước có trong những cái 'ngày xửa ngày xưa...' mẹ thường hay kể / Đất Nước bắt đầu với miếng trầu bây giờ bà ăn', tác giả cảm nhận Đất Nước từ góc độ nào?",
    "options": [
      "Từ những chiến công quân sự lẫy lừng",
      "Từ bản đồ địa lí khô khan",
      "Từ tên các triều đại phong kiến",
      "Từ những điều bình dị, thân thuộc trong đời sống sinh hoạt, phong tục tập quán và văn hóa dân gian"
    ],
    "correctIndex": 3,
    "hint": "Truyện cổ tích, tục ăn trầu (Sự tích trầu cau), truyền thuyết Thánh Gióng, tục búi tóc...",
    "explanation": "Nguyễn Khoa Điềm phát hiện Đất Nước hiện hữu ngay trong văn hóa đời thường gần gũi của nhân dân."
  },
  {
    "id": "L12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ: 'Đất Nước lớn lên khi dân mình biết trồng tre mà đánh giặc' gợi nhắc đến truyền thuyết nào của dân tộc?",
    "options": [
      "Truyền thuyết An Dương Vương",
      "Truyền thuyết Sơn Tinh – Thủy Tinh",
      "Truyền thuyết Thánh Gióng (nhổ tre ngà đánh giặc Ân)",
      "Sự tích Hồ Gươm"
    ],
    "correctIndex": 2,
    "hint": "Cây tre Việt Nam gắn với tinh thần quật khởi chống giặc ngoại xâm.",
    "explanation": "Hình ảnh gợi nhắc truyền thống yêu nước bất khuất từ thuở dựng nước và giữ nước."
  },
  {
    "id": "L12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi chiết tự hai từ 'Đất' và 'Nước' ('Đất là nơi anh đến trường / Nước là nơi em tắm / Đất Nước là nơi ta hò hẹn'), tác giả muốn nhấn mạnh điều gì?",
    "options": [
      "Đất Nước gắn bó mật thiết với không gian sinh tồn, kỷ niệm tuổi trẻ và tình yêu đôi lứa",
      "Đất và Nước là hai yếu tố tách rời không liên quan",
      "Đất Nước chỉ dành riêng cho học sinh",
      "Chỉ giải thích nghĩa tự nhiên của đất đai và sông biển"
    ],
    "correctIndex": 0,
    "hint": "Hòa quyện giữa không gian riêng tư ('anh', 'em') và không gian chung ('ta').",
    "explanation": "Đất Nước trở nên gần gũi, ấm áp như chính tình yêu đôi lứa và mái nhà gia đình."
  },
  {
    "id": "L12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Đất là nơi Chim về / Nước là nơi Rồng ở' gợi nhắc truyền thuyết cội nguồn nào?",
    "options": [
      "Mai An Tiêm",
      "Con Rồng cháu Tiên (Lạc Long Quân và Âu Cơ)",
      "Bánh chưng bánh dày",
      "Tấm Cám"
    ],
    "correctIndex": 1,
    "hint": "Chim (Âu Cơ – dòng dõi Tiên) và Rồng (Lạc Long Quân – dòng dõi Rồng).",
    "explanation": "Khẳng định cội nguồn cao quý và ý thức đoàn kết 'đồng bào' của dân tộc Việt Nam."
  },
  {
    "id": "L12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thông điệp trách nhiệm đối với thế hệ trẻ trong đoạn: 'Trong anh và em hôm nay / Đều có một phần Đất Nước... Em ơi em Đất Nước là máu xương của mình / Phải biết gắn bó và san sẻ / Phải biết hóa thân cho dáng hình xứ sở' là:",
    "options": [
      "Đất Nước chỉ tồn tại trong quá khứ",
      "Đất Nước là tài sản riêng của thế hệ đi trước",
      "Đất Nước không ở đâu xa mà nằm ngay trong mỗi con người; tuổi trẻ phải biết yêu thương, gắn bó, cống hiến và sẵn sàng hi sinh vì Tổ quốc",
      "Tuổi trẻ chỉ cần lo phát triển bản thân"
    ],
    "correctIndex": 2,
    "hint": "Ba động từ mạnh mẽ: 'gắn bó', 'san sẻ', 'hóa thân'.",
    "explanation": "Đoạn thơ chuyển từ nhận thức sâu sắc sang lời nhắn nhủ đầy trách nhiệm với Tổ quốc."
  },
  {
    "id": "L12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ 'Cha mẹ thương nhau bằng gừng cay muối mặn' vận dụng chất liệu ca dao nào để nói về truyền thống dân tộc?",
    "options": [
      "Ca dao về tình nghĩa vợ chồng thủy chung son sắt ('Tay nâng chén muối đĩa gừng / Gừng cay muối mặn xin đừng quên nhau')",
      "Ca dao than thân",
      "Ca dao châm biếm thói hư tật xấu",
      "Đồng dao trẻ em"
    ],
    "correctIndex": 0,
    "hint": "Hương vị mặn nồng của gừng và muối tượng trưng cho tình nghĩa bền chặt.",
    "explanation": "Đất Nước được kết tinh từ đạo lý thủy chung, tình nghĩa sâu nặng của gia đình Việt Nam."
  },
  {
    "id": "L12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giọng điệu chủ đạo của đoạn trích 'Đất Nước' (Nguyễn Khoa Điềm) là:",
    "options": [
      "Hùng tráng, gân guốc kiểu hô khẩu hiệu",
      "Trữ tình chính luận sâu lắng, thiết tha như lời tâm tình thủ thỉ giữa 'anh' và 'em' nhưng giàu sức suy tưởng triết lý",
      "Châm biếm, mỉa mai",
      "Bi lụy, sầu thảm"
    ],
    "correctIndex": 1,
    "hint": "Sự hòa quyện giữa chất chính luận (suy tư) và chất trữ tình (cảm xúc).",
    "explanation": "Thể thơ tự do cùng lời thủ thỉ tâm tình giúp những triết lý lớn trở nên mềm mại, thấm sâu."
  },
  {
    "id": "L12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Cội nguồn Đất Nước trong văn hóa dân gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ý nghĩa của câu thơ: 'Hằng năm ăn đâu làm đâu / Cũng biết cúi đầu nhớ ngày giỗ Tổ' là:",
    "options": [
      "Khuyên mọi người chỉ nên ở yên một chỗ",
      "Kể về phong tục ăn uống ngày Tết",
      "Ca ngợi truyền thống uống nước nhớ nguồn, hướng về cội nguồn dân tộc của người Việt ở mọi miền",
      "Chỉ nhắc đến một địa phương cụ thể"
    ],
    "correctIndex": 2,
    "hint": "Dù ai đi ngược về xuôi / Nhớ ngày giỗ Tổ mùng Mười tháng Ba.",
    "explanation": "Ý thức cội nguồn là sợi dây gắn kết bền chặt cộng đồng dân tộc Việt Nam."
  },
  {
    "id": "L12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tư tưởng cốt lõi bao trùm phần hai đoạn trích 'Đất Nước' của Nguyễn Khoa Điềm được gói gọn trong câu thơ nào?",
    "options": [
      "'Để Đất Nước này là Đất Nước Nhân dân / Đất Nước của Nhân dân, Đất Nước của ca dao thần thoại'",
      "'Cái hạt gạo phải một nắng hai sương'",
      "'Tóc mẹ thì bới sau đầu'",
      "'Khi ta lớn lên Đất Nước đã có rồi'"
    ],
    "correctIndex": 0,
    "hint": "Câu thơ khẳng định chủ nhân đích thực tạo nên và gìn giữ Đất Nước.",
    "explanation": "Tư tưởng 'Đất Nước của Nhân dân' là phát hiện nghệ thuật độc đáo, sâu sắc nhất của Nguyễn Khoa Điềm."
  },
  {
    "id": "L12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong cách nhìn của Nguyễn Khoa Điềm, những địa danh như Hòn Vọng Phu, Hòn Trống Mái, Núi Bút Non Nghiên, Đầm Vực, Sông Cửu Long... có được vẻ đẹp và tên gọi nhờ ai?",
    "options": [
      "Nhờ cuộc đời, tình cảm, khát vọng và công lao hóa thân của chính những người dân bình dị",
      "Do các vị vua chúa đặt tên",
      "Do các nhà địa lí học phương Tây",
      "Do thiên nhiên tự nhiên ngẫu nhiên tạo thành mà không gắn với con người"
    ],
    "correctIndex": 0,
    "hint": "Chính nhân dân đã thổi hồn vào từng ngọn núi, dòng sông.",
    "explanation": "Mỗi thắng cảnh quê hương đều gắn với một câu chuyện tình yêu, lòng thủy chung hay tinh thần hiếu học của nhân dân."
  },
  {
    "id": "L12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn thơ 'Những người vợ nhớ chồng còn góp cho Đất Nước những núi Vọng Phu / Cặp vợ chồng yêu nhau góp nên hòn Trống Mái / Gót ngựa của Thánh Gióng đi qua còn trăm ao đầm để lại...' nhấn mạnh phương diện nào của tư tưởng Đất Nước của Nhân dân?",
    "options": [
      "Nhân dân chỉ biết đi du lịch ngắm cảnh",
      "Thiên nhiên Việt Nam chỉ có núi và ao đầm",
      "Nhân dân là người làm nên dáng hình địa lí và tâm hồn văn hóa cho Đất Nước",
      "Các truyền thuyết đều không có thật"
    ],
    "correctIndex": 2,
    "hint": "Không gian địa lí được nhìn qua lăng kính văn hóa nhân dân.",
    "explanation": "Từ tình yêu, nỗi nhớ, ý chí đánh giặc của nhân dân đã kết tinh thành danh lam thắng cảnh."
  },
  {
    "id": "L12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết về lịch sử 4000 năm của Đất Nước ('Em ơi em / Hãy nhìn rất xa / Vào bốn nghìn năm Đất Nước'), Nguyễn Khoa Điềm đặc biệt trân trọng ai?",
    "options": [
      "Chỉ nhắc đến tên tuổi các vị tướng lĩnh lừng danh",
      "Chỉ nhắc đến các bậc đế vương",
      "Không nhắc đến sự hi sinh của con người",
      "'Có biết bao người con gái, con trai... Họ đã sống và chết / Giản dị và bình tâm / Không ai nhớ mặt đặt tên / Nhưng họ đã làm ra Đất Nước'"
    ],
    "correctIndex": 3,
    "hint": "Những anh hùng vô danh bình dị đã hóa thân thành Đất Nước.",
    "explanation": "Tác giả khẳng định chính những con người vô danh, giản dị và bình tâm đã viết nên lịch sử bốn nghìn năm."
  },
  {
    "id": "L12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "application",
    "difficulty": "medium",
    "question": "Bốn câu thơ: 'Họ giữ và truyền cho ta hạt lúa ta trồng / Họ chuyền lửa qua mỗi nhà, từ hòn than qua con cúi / Họ truyền giọng điệu mình cho con tập nói / Họ gánh theo tên xã, tên làng trong mỗi chuyến di dân' ca ngợi vai trò gì của nhân dân?",
    "options": [
      "Nhân dân hay di cư bỏ quê hương",
      "Nhân dân chỉ làm công việc trồng lúa",
      "Nhân dân chỉ biết truyền lửa nấu ăn",
      "Nhân dân là người sáng tạo, giữ gìn và trao truyền các giá trị vật chất (hạt lúa, ngọn lửa) và văn hóa tinh thần (tiếng nói, tên làng)"
    ],
    "correctIndex": 3,
    "hint": "Điệp từ 'Họ giữ và truyền...', 'Họ chuyền...', 'Họ gánh...'.",
    "explanation": "Nhân dân bảo tồn toàn bộ nền văn minh lúa nước, ngôn ngữ dân tộc và bản sắc văn hóa qua ngàn đời."
  },
  {
    "id": "L12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba câu thơ 'Dạy anh biết yêu em từ thuở trong nôi / Biết quý công cầm vàng những ngày lặn lội / Biết trồng tre đợi ngày thành gậy / Đi trả thù mà không sợ dài lâu' gợi nhắc đến 3 phương diện nào của tâm hồn Việt?",
    "options": [
      "Thói quen trồng tre bán lấy tiền",
      "Tình yêu thủy chung, sự trân trọng công lao nghĩa tình và lòng căm thù giặc sâu sắc, bền bỉ",
      "Sự sợ hãi trước kẻ thù",
      "Sự ham mê vàng bạc châu báu"
    ],
    "correctIndex": 1,
    "hint": "'Yêu em từ thuở trong nôi', 'Cầm vàng mà lội qua sông...', 'Thù này ắt hẳn còn lâu...'.",
    "explanation": "Ba câu thơ cô đúc vẻ đẹp tình nghĩa và ý chí kiên cường từ kho tàng ca dao dân tộc."
  },
  {
    "id": "L12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biện pháp tu từ nào được sử dụng nổi bật trong đoạn 'Đất Nước của Nhân dân' để tạo âm hưởng hào sảng, khẳng định mạnh mẽ?",
    "options": [
      "Điệp ngữ ('Đất Nước của...', 'Họ...', 'Biết...'), liệt kê và vận dụng sáng tạo chất liệu văn hóa dân gian (ca dao, cổ tích, truyền thuyết)",
      "Chơi chữ đồng âm",
      "Câu hỏi tu từ liên hoàn không có câu trả lời",
      "Nói giảm nói tránh"
    ],
    "correctIndex": 0,
    "hint": "Sự lặp lại có chủ ý cấu trúc câu tạo nhịp điệu dồn dập, tự hào.",
    "explanation": "Phép điệp và liệt kê kết hợp ca dao tạo nên sức thuyết phục và cảm xúc dâng trào."
  },
  {
    "id": "L12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Động từ 'hóa thân' trong 'Hóa thân cho dáng hình xứ sở' và 'Và ở đâu trên khắp ruộng đồng gò bãi / Chẳng mang một dáng hình, một ao ước, một lối sống ông cha' mang ý nghĩa gì?",
    "options": [
      "Sự cống hiến trọn vẹn, tự nguyện hòa nhập cuộc đời cá nhân vào sự trường tồn của Tổ quốc",
      "Sự thay đổi nghề nghiệp",
      "Phép biến hình trong truyện cổ tích",
      "Sự biến mất không để lại dấu vết"
    ],
    "correctIndex": 0,
    "hint": "Cao hơn cả sự hi sinh thầm lặng, đó là sự bất tử cùng non sông.",
    "explanation": "Mỗi thế hệ ngã xuống hay cống hiến đều trở thành một phần máu thịt của dáng hình Đất Nước."
  },
  {
    "id": "L12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nét độc đáo trong tư tưởng 'Đất Nước' của Nguyễn Khoa Điềm so với nhiều nhà thơ cùng thời chống Mỹ là:",
    "options": [
      "Chỉ ca ngợi chiến công quân sự trên chiến trường",
      "Viết bằng thể thơ thất ngôn bát cú Đường luật",
      "Không sử dụng chất liệu dân gian",
      "Lý giải Đất Nước một cách toàn diện trên các bình diện địa lí, lịch sử, văn hóa, phong tục tập trung vào vai trò sáng tạo của Nhân dân với giọng điệu thủ thỉ tâm tình"
    ],
    "correctIndex": 3,
    "hint": "Chiều sâu văn hóa và chất triết luận trữ tình.",
    "explanation": "Nguyễn Khoa Điềm đã tạo nên một định nghĩa mới mẻ, gần gũi mà sâu sắc về Đất Nước."
  },
  {
    "id": "L12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đoạn trích \"Đất Nước\" (Nguyễn Khoa Điềm): Tư tưởng \"Đất Nước của Nhân Dân\"",
    "category": "exam",
    "difficulty": "hard",
    "question": "Câu thơ kết đoạn trích 'Ôi Đất Nước sau bốn nghìn năm đi đâu ta cũng thấy / Những cuộc đời đã hóa núi sông ta...' khơi gợi cảm xúc gì ở người đọc?",
    "options": [
      "Nỗi buồn man mác về sự trôi qua của thời gian",
      "Sự mệt mỏi trước lịch sử",
      "Cảm giác xa lạ với quê hương",
      "Niềm tự hào sâu sắc, lòng biết ơn vô hạn đối với các thế hệ cha ông và ý thức trách nhiệm tiếp bước xây dựng, bảo vệ Tổ quốc"
    ],
    "correctIndex": 3,
    "hint": "Lời cảm thán 'Ôi Đất Nước...' đầy xúc động và tự hào.",
    "explanation": "Khép lại đoạn trích bằng âm hưởng thiêng liêng, khắc sâu chân lý Đất Nước là kết tinh của triệu triệu cuộc đời nhân dân."
  },
  {
    "id": "L12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Tây Tiến' được Quang Dũng sáng tác vào năm nào và trong hoàn cảnh nào?",
    "options": [
      "Năm 1975 khi đất nước thống nhất",
      "Năm 1954 sau chiến thắng Điện Biên Phủ",
      "Năm 1945 trước Cách mạng tháng Tám",
      "Năm 1948 tại Phù Lưu Chanh, khi nhà thơ vừa rời đơn vị Tây Tiến chuyển sang nhận công tác khác"
    ],
    "correctIndex": 3,
    "hint": "Ban đầu bài thơ có tên là 'Nhớ Tây Tiến'.",
    "explanation": "Nỗi nhớ da diết về đồng đội và núi rừng miền Tây đã thôi thúc Quang Dũng viết 'Tây Tiến' cuối năm 1948."
  },
  {
    "id": "L12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoàn quân Tây Tiến (thành lập đầu năm 1947) có nhiệm vụ phối hợp với bộ đội Lào bảo vệ vùng biên giới Việt – Lào. Thành phần chiến sĩ chủ yếu là ai?",
    "options": [
      "Công nhân vùng mỏ Quảng Ninh",
      "Các cụ già ở miền núi",
      "Thanh niên, học sinh, sinh viên Hà Nội trí thức, hào hoa",
      "Nông dân Đồng bằng sông Cửu Long"
    ],
    "correctIndex": 2,
    "hint": "Chính xuất thân này tạo nên nét 'hào hoa' rất riêng của người lính Tây Tiến.",
    "explanation": "Phần đông chiến sĩ Tây Tiến là thanh niên trí thức Hà Nội ra đi chiến đấu giữa rừng núi hoang sơ."
  },
  {
    "id": "L12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ mở đầu 'Sông Mã xa rồi Tây Tiến ơi! / Nhớ về rừng núi nhớ chơi vơi' sử dụng từ láy 'chơi vơi' có giá trị biểu cảm gì?",
    "options": [
      "Gợi nỗi nhớ mênh mang, sâu lắng, không định hình, lơ lửng bao trùm cả không gian và thời gian",
      "Miêu tả cảm giác sợ độ cao khi leo núi",
      "Chỉ trạng thái vui chơi giải trí",
      "Thể hiện sự quên lãng nhanh chóng"
    ],
    "correctIndex": 0,
    "hint": "Hiệp vần 'ơi' tạo âm hưởng ngân vang tha thiết.",
    "explanation": "'Nhớ chơi vơi' là sáng tạo ngôn từ độc đáo của Quang Dũng để đo chiều sâu nỗi nhớ."
  },
  {
    "id": "L12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc liệt kê hàng loạt địa danh miền Tây ('Sài Khao', 'Mường Lát', 'Pha Luông', 'Mường Hịch', 'Mai Châu') mang lại hiệu quả nghệ thuật gì?",
    "options": [
      "Chứng minh nơi đây rất sầm uất",
      "Để kéo dài số câu thơ",
      "Để dạy môn Địa lí cho người đọc",
      "Gợi cảm giác về vùng đất xa xôi, heo hút, hoang sơ và ghi dấu ấn kỷ niệm không thể phai mờ trên chặng đường hành quân"
    ],
    "correctIndex": 3,
    "hint": "Những địa danh lạ tai gợi nét kỳ vĩ của núi rừng biên viễn.",
    "explanation": "Các địa danh gắn với từng kỷ niệm gian khổ mà ấm tình quân dân của đoàn quân Tây Tiến."
  },
  {
    "id": "L12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi trời' sử dụng những biện pháp nghệ thuật đặc sắc nào?",
    "options": [
      "Chỉ miêu tả bằng số liệu đo đạc",
      "Sử dụng phép nói giảm nói tránh",
      "Từ láy giàu tính tạo hình ('khúc khuỷu', 'thăm thẳm', 'heo hút'), điệp từ 'dốc', nhân hóa táo bạo ('súng ngửi trời') và thanh trắc liên tiếp",
      "Chỉ sử dụng toàn thanh bằng êm ái"
    ],
    "correctIndex": 2,
    "hint": "Vẽ nên độ cao chót vót, hiểm trở đến nghẹt thở của dốc núi Tây Bắc.",
    "explanation": "'Súng ngửi trời' vừa tả độ cao đỉnh núi chạm mây, vừa thể hiện nét tinh nghịch, lạc quan của người lính trẻ."
  },
  {
    "id": "L12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ toàn thanh bằng 'Nhà ai Pha Luông mưa xa khơi' đặt ngay sau ba câu thơ nhiều thanh trắc gập ghềnh có tác dụng gì?",
    "options": [
      "Miêu tả cảnh bão lũ tàn phá",
      "Tăng thêm sự dữ dội của dốc núi",
      "Tạo khoảng lặng thư thái, dịu êm, mở ra không gian mênh mông bảng lảng sương mưa sau chặng leo dốc mệt nhoài",
      "Làm câu thơ bị lạc nhịp"
    ],
    "correctIndex": 2,
    "hint": "Sự phối hợp tài tình giữa thanh trắc (gập ghềnh) và thanh bằng (êm ả).",
    "explanation": "Đây là 'nhãn tự' về thanh điệu, giúp người lính như được thả lỏng tâm hồn ngắm nhìn biển mưa mờ xa."
  },
  {
    "id": "L12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khốc liệt của cái chết và thú dữ rừng thiêng nước độc được Quang Dũng miêu tả qua hai cặp câu nào?",
    "options": [
      "'Người đi Châu Mộc chiều sương ấy'",
      "'Doanh trại bừng lên hội đuốc hoa'",
      "'Anh bạn dãi dầu không bước nữa / Gục lên súng mũ bỏ quên đời' và 'Chiều chiều oai linh thác gầm thét / Đêm đêm Mường Hịch cọp trêu người'",
      "'Nhớ ôi Tây Tiến cơm lên khói / Mai Châu mùa em thơm nếp xôi'"
    ],
    "correctIndex": 2,
    "hint": "Vừa nói giảm nói tránh cái chết, vừa nhân hóa sự đe dọa của thác dữ, cọp rình.",
    "explanation": "Hiện thực chiến tranh gian khổ không hề bị né tránh mà hiện lên rất chân thực nhưng vẫn mang vẻ bi tráng."
  },
  {
    "id": "L12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai câu cuối khổ 1 'Nhớ ôi Tây Tiến cơm lên khói / Mai Châu mùa em thơm nếp xôi' khép lại chặng hành quân gian khổ bằng cảm xúc gì?",
    "options": [
      "Sự chán nản muốn bỏ cuộc",
      "Nỗi sợ hãi trước rừng sâu",
      "Hơi ấm tình quân dân thắm thiết, hương thơm nếp xôi Mai Châu làm dịu đi mọi nhọc nhằn, giá lạnh",
      "Cơn đói cồn cào không có thức ăn"
    ],
    "correctIndex": 2,
    "hint": "Chuyển từ lạnh lẽo dữ dội sang ấm áp tình người.",
    "explanation": "Cụm từ 'mùa em' đầy sáng tạo, gợi sự gắn bó thân thương như người một nhà giữa bộ đội và đồng bào."
  },
  {
    "id": "L12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cụm từ 'cọp trêu người' trong câu 'Đêm đêm Mường Hịch cọp trêu người' cho thấy thái độ gì của người lính Tây Tiến trước hiểm nguy?",
    "options": [
      "Không biết rừng Tây Bắc có cọp",
      "Co cụm sợ hãi trước thú dữ",
      "Nhìn cái nguy hiểm chết người bằng ánh nhìn bình thản, pha chút hóm hỉnh, ngang tàng của tuổi trẻ",
      "Coi thường tính mạng một cách liều lĩnh vô ích"
    ],
    "correctIndex": 2,
    "hint": "Dùng chữ 'trêu' nhẹ tênh cho con vật dữ tợn chốn rừng thiêng.",
    "explanation": "Cách nói 'cọp trêu người' giảm nhẹ nỗi kinh hoàng, tô đậm bản lĩnh vững vàng của người chiến sĩ."
  },
  {
    "id": "L12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Bức tranh thiên nhiên miền Tây hùng vĩ và dữ dội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bút pháp nghệ thuật chủ đạo tạo nên vẻ đẹp đặc trưng của thiên nhiên miền Tây trong khổ 1 'Tây Tiến' là:",
    "options": [
      "Bút pháp tượng trưng siêu thực khó hiểu",
      "Chỉ sử dụng bút pháp hiện thực phê phán",
      "Chỉ miêu tả thiên nhiên êm đềm như bức tranh thủy mặc",
      "Sự kết hợp hài hòa giữa bút pháp hiện thực (khắc nghiệt, dữ dội) và bút pháp lãng mạn (hùng vĩ, thơ mộng, trữ tình)"
    ],
    "correctIndex": 3,
    "hint": "Thiên nhiên Tây Tiến vừa dữ dội oai linh, vừa thơ mộng trữ tình.",
    "explanation": "Cảm hứng lãng mạn và tinh thần bi tráng là linh hồn nghệ thuật của bài thơ 'Tây Tiến'."
  },
  {
    "id": "L12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngoại hình khắc khổ, tiều tụy nhưng vẫn toát lên khí phách hiên ngang của người lính Tây Tiến được khắc họa qua hai câu thơ nào?",
    "options": [
      "'Mai Châu mùa em thơm nếp xôi'",
      "'Sông Mã xa rồi Tây Tiến ơi'",
      "'Tây Tiến đoàn binh không mọc tóc / Quân xanh màu lá dữ oai hùm'",
      "'Châu Mộc chiều sương ấy'"
    ],
    "correctIndex": 2,
    "hint": "Sốt rét rừng khiến đầu trọc và da xanh xao nhưng khí thế vẫn oai phong như hổ dữ chốn sơn lâm.",
    "explanation": "Quang Dũng không giấu giếm gian khổ mà biến nó thành nét kiêu hùng đầy bản lĩnh."
  },
  {
    "id": "L12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu thơ 'Mắt trừng gửi mộng qua biên giới / Đêm mơ Hà Nội dáng kiều thơm' thể hiện nét đẹp nào của người lính Tây Tiến?",
    "options": [
      "Sự yếu đuối chỉ muốn trốn về thành phố",
      "Sự thù ghét cuộc sống nơi rừng núi",
      "Nỗi sợ hãi khi nhìn thấy kẻ thù",
      "Vừa có khát vọng chiến đấu bảo vệ biên cương ('mắt trừng gửi mộng'), vừa có tâm hồn lãng mạn, hào hoa, đa tình ('dáng kiều thơm')"
    ],
    "correctIndex": 3,
    "hint": "Sự kết hợp hài hòa giữa chất 'anh hùng' và chất 'tài tử' Hà thành.",
    "explanation": "Tâm hồn mơ mộng về Hà Nội không làm nhụt chí mà càng tiếp thêm sức mạnh chiến đấu cho người lính."
  },
  {
    "id": "L12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ Hán Việt trang trọng ('biên cương', 'viễn xứ', 'chiến trường', 'áo bào', 'độc hành') trong đoạn thơ viết về sự hi sinh của người lính có tác dụng gì?",
    "options": [
      "Tạo không khí cổ kính, trang nghiêm, nâng tầm sự hi sinh của người lính thành bức tượng đài bất tử",
      "Miêu tả cuộc sống xa hoa của tầng lớp quý tộc",
      "Tạo tiếng cười hài hước",
      "Làm cho bài thơ trở nên khó hiểu, xa lạ"
    ],
    "correctIndex": 0,
    "hint": "Các chiến sĩ nằm xuống thiếu thốn đến nỗi không có nổi manh chiếu, nhưng nhà thơ gọi đó là 'áo bào thay chiếu'.",
    "explanation": "Từ Hán Việt mang sắc thái trang trọng biến cái chết bi thương thành vẻ đẹp bi tráng."
  },
  {
    "id": "L12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "application",
    "difficulty": "medium",
    "question": "Lí tưởng sống cao đẹp của thế hệ thanh niên Tây Tiến được gói gọn trong câu thơ nào?",
    "options": [
      "'Tây Tiến người đi không hẹn ước'",
      "'Hồn về Sầm Nứa chẳng về xuôi'",
      "'Chiến trường đi chẳng tiếc đời xanh'",
      "'Áo bào thay chiếu anh về đất'"
    ],
    "correctIndex": 2,
    "hint": "'Đời xanh' = tuổi thanh xuân tươi đẹp nhất.",
    "explanation": "Sẵn sàng dâng hiến trọn vẹn tuổi xuân cho Tổ quốc mà không hề hối tiếc."
  },
  {
    "id": "L12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách nói 'Áo bào thay chiếu anh về đất' sử dụng biện pháp nghệ thuật gì?",
    "options": [
      "Nói quá để phóng đại sự giàu có",
      "Chơi chữ đồng âm",
      "Câu hỏi tu từ",
      "Nói giảm nói tránh ('về đất') kết hợp hình ảnh mỹ lệ hóa ('áo bào thay chiếu'), xoa dịu nỗi đau mất mát và tôn vinh người liệt sĩ"
    ],
    "correctIndex": 3,
    "hint": "Tấm áo sờn rách bọc thi hài người lính được nâng lên thành tấm áo bào vinh quang.",
    "explanation": "Cái chết không bi lụy mà nhẹ nhàng như trở về với đất mẹ thiêng liêng."
  },
  {
    "id": "L12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ 'Sông Mã gầm lên khúc độc hành' có ý nghĩa nghệ thuật gì?",
    "options": [
      "Nhân hóa dòng sông Mã như người bạn tri âm cất lên bản hùng ca tiễn đưa linh hồn người chiến sĩ, biến cái chết trở nên hào hùng",
      "Thể hiện sự lạnh lùng của thiên nhiên trước cái chết",
      "Kể lại trận đánh thủy chiến trên sông",
      "Miêu tả tiếng lũ quét gây sạt lở"
    ],
    "correctIndex": 0,
    "hint": "Thiên nhiên đồng cảm và hòa nhịp cùng khí phách anh hùng.",
    "explanation": "Khúc độc hành của sông Mã át đi tiếng khóc bi thương, tạo âm hưởng bi tráng vang vọng."
  },
  {
    "id": "L12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khái niệm 'bi tráng' trong bài thơ 'Tây Tiến' được hiểu chính xác là gì?",
    "options": [
      "Chiến thắng dễ dàng không có tổn thất nào",
      "Chỉ toàn nỗi buồn thê thảm tuyệt vọng",
      "Sự giận dữ mất kiểm soát",
      "Có mất mát, đau thương, hi sinh (bi) nhưng không hề bi lụy, yếu đuối mà vẫn ngời sáng khí phách anh hùng, lạc quan, hào hùng (tráng)"
    ],
    "correctIndex": 3,
    "hint": "Kết hợp giữa 'bi' (nỗi đau hiện thực) và 'tráng' (hào khí lãng mạn).",
    "explanation": "Đây là vẻ đẹp thẩm mĩ tiêu biểu của thơ ca kháng chiến chống Pháp thời kỳ đầu."
  },
  {
    "id": "L12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đêm liên hoan văn nghệ 'Doanh trại bừng lên hội đuốc hoa' ở khổ 2 góp phần làm nổi bật nét đẹp nào của người lính?",
    "options": [
      "Cuộc sống xa hoa thừa thãi ở chiến khu",
      "Sự lơ là mất cảnh giác trong chiến đấu",
      "Tâm hồn trẻ trung, yêu đời, lãng mạn, biết tạo niềm vui và hòa nhập sâu sắc với văn hóa bản địa",
      "Nỗi buồn nhớ nhà không nguôi"
    ],
    "correctIndex": 2,
    "hint": "'Kìa em xiêm áo tự bao giờ / Khèn lên man điệu nàng e ấp...'.",
    "explanation": "Chất lính hào hoa tỏa sáng ngay giữa núi rừng gian khổ."
  },
  {
    "id": "L12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời thề sắt son ở khổ cuối 'Tây Tiến người đi không hẹn ước / Đường lên thăm thẳm một chia phôi / Ai lên Tây Tiến mùa xuân ấy / Hồn về Sầm Nứa chẳng về xuôi' khẳng định điều gì?",
    "options": [
      "Quyết tâm ra đi chiến đấu không hẹn ngày về khi đất nước chưa độc lập, tinh thần gắn bó máu thịt với miền Tây và đồng đội",
      "Lời trách móc đơn vị cũ",
      "Sự chán nản không muốn quay lại Hà Nội",
      "Nỗi sợ lạc đường trong rừng sâu"
    ],
    "correctIndex": 0,
    "hint": "'Một đi không trở lại' nhưng tâm hồn vẫn hướng về chiến trường xưa.",
    "explanation": "Lời khẳng định một thời tuổi trẻ rực rỡ, oanh liệt không thể nào quên."
  },
  {
    "id": "L12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Tây Tiến\" (Quang Dũng): Hình tượng người lính Tây Tiến hào hoa, bi tráng",
    "category": "exam",
    "difficulty": "hard",
    "question": "So sánh hình tượng người lính trong 'Tây Tiến' (Quang Dũng) và 'Đồng chí' (Chính Hữu), điểm khác biệt nổi bật về phong cách là:",
    "options": [
      "'Đồng chí' bình dị, chân thực từ hình ảnh anh vệ quốc quân nông dân; 'Tây Tiến' hào hoa, lãng mạn, bi tráng mang đậm khí chất thanh niên trí thức Hà thành",
      "Hai bài thơ viết về hai cuộc chiến tranh khác nhau",
      "Người lính trong 'Đồng chí' không biết yêu nước",
      "Người lính trong 'Tây Tiến' không phải chịu gian khổ"
    ],
    "correctIndex": 0,
    "hint": "Cùng viết năm 1948 về bộ đội chống Pháp nhưng từ hai góc nhìn nghệ thuật khác nhau.",
    "explanation": "Hai bài thơ bổ sung cho nhau tạo nên bức tượng đài hoàn chỉnh về anh bộ đội Cụ Hồ thời kháng chiến chống Pháp."
  },
  {
    "id": "L12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Việt Bắc' của Tố Hữu được sáng tác vào tháng 10 năm 1954 nhân sự kiện lịch sử nào?",
    "options": [
      "Ngày toàn quốc kháng chiến bùng nổ (1946)",
      "Ngày giải phóng hoàn toàn miền Nam (1975)",
      "Trung ương Đảng, Chính phủ và Bác Hồ rời chiến khu Việt Bắc trở về Thủ đô Hà Nội sau thắng lợi Điện Biên Phủ và Hiệp định Giơ-ne-vơ",
      "Chiến dịch Biên giới Thu – Đông 1950"
    ],
    "correctIndex": 2,
    "hint": "Cuộc chia tay lịch sử đầy lưu luyến giữa người đi (cán bộ kháng chiến) và người ở lại (đồng bào Việt Bắc).",
    "explanation": "Bài thơ là đỉnh cao của thơ Tố Hữu và thơ ca kháng chiến chống Pháp."
  },
  {
    "id": "L12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tố Hữu đã sử dụng thể thơ và lối kết cấu truyền thống nào trong 'Việt Bắc'?",
    "options": [
      "Thể thơ thất ngôn tứ tuyệt Đường luật",
      "Thể thơ lục bát truyền thống kết hợp lối đối đáp giao duyên 'mình – ta' của ca dao dân ca",
      "Thể thơ song thất lục bát",
      "Thể thơ tự do hiện đại"
    ],
    "correctIndex": 1,
    "hint": "Âm điệu ngọt ngào, quen thuộc như lời hát ru và ca dao tình nghĩa.",
    "explanation": "Thể lục bát và đại từ 'mình – ta' biến chuyện chính trị cách mạng thành tâm tình riêng tư sâu lắng."
  },
  {
    "id": "L12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bốn câu thơ mở đầu: 'Mình về mình có nhớ ta / Mười lăm năm ấy thiết tha mặn nồng / Mình về mình có nhớ không / Nhìn cây nhớ núi, nhìn sông nhớ nguồn?', 'mình' và 'ta' lần lượt chỉ ai?",
    "options": [
      "'Mình' chỉ thiên nhiên, 'ta' chỉ con sông",
      "'Mình' là đồng bào Việt Bắc; 'ta' là cán bộ về xuôi",
      "'Mình' là cán bộ kháng chiến về xuôi; 'ta' là đồng bào Việt Bắc ở lại",
      "'Mình' và 'ta' chỉ hai người bạn học cũ"
    ],
    "correctIndex": 2,
    "hint": "Người ở lại cất tiếng hỏi người ra đi trước khi chia tay.",
    "explanation": "Khoảng thời gian 'mười lăm năm ấy' (1940–1954) gắn bó keo sơn giữa nhân dân Việt Bắc và cách mạng."
  },
  {
    "id": "L12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hỏi tu từ 'Nhìn cây nhớ núi, nhìn sông nhớ nguồn' của người ở lại nhắc nhở điều gì?",
    "options": [
      "Đạo lí 'uống nước nhớ nguồn', thủy chung son sắt, đừng quên cội nguồn cách mạng khi trở về chốn phồn hoa",
      "Nhắc cán bộ nhớ tên các loại cây và sông ở Việt Bắc",
      "Khuyên cán bộ không nên về Hà Nội",
      "Trách móc cán bộ đã quên quá khứ"
    ],
    "correctIndex": 0,
    "hint": "Cây có cội, sông có nguồn.",
    "explanation": "Câu thơ nhẹ nhàng mà thấm thía, nhắc nhớ nghĩa tình sâu nặng giữa quân với dân."
  },
  {
    "id": "L12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lời đáp đầu tiên của người ra đi: 'Tiếng ai tha thiết bên cồn / Bâng khuâng trong dạ, bồn chồn bước đi / Áo chàm đưa buổi phân ly / Cầm tay nhau biết nói gì hôm nay...', hình ảnh 'áo chàm' có ý nghĩa gì?",
    "options": [
      "Chỉ một loại cây rừng",
      "Hoán dụ chỉ đồng bào các dân tộc Việt Bắc giản dị, thủy chung, mộc mạc",
      "Miêu tả màu nước sông mùa lũ",
      "Ẩn dụ chỉ bộ quân phục của bộ đội"
    ],
    "correctIndex": 1,
    "hint": "Trang phục nhuộm chàm truyền thống của đồng bào Tày, Nùng, Dao ở Việt Bắc.",
    "explanation": "Cử chỉ 'cầm tay nhau biết nói gì hôm nay' diễn tả sự xúc động nghẹn ngào không nói nên lời."
  },
  {
    "id": "L12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự chuyển hóa linh hoạt của cặp đại từ 'mình – ta' trong bài thơ ('Ta đi ta nhớ những ngày / Mình đây ta đó đắng cay ngọt bùi') có tác dụng gì?",
    "options": [
      "Cho thấy hai người đang cãi nhau",
      "Tách biệt hoàn toàn hai đối tượng",
      "Xóa nhòa ranh giới người đi – người ở, hòa quyện thành một khối thống nhất chung tình cảm, chung nỗi nhớ",
      "Gây nhầm lẫn về ngôi kể cho người đọc"
    ],
    "correctIndex": 2,
    "hint": "Có lúc 'ta' là người đi, có lúc 'ta' bao gồm cả hai người.",
    "explanation": "Cách dùng đại từ 'mình – ta' biến hóa tài tình thể hiện sự gắn bó không thể tách rời."
  },
  {
    "id": "L12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh 'Thương nhau, chia củ sắn lùi / Bát cơm sẻ nửa, chăn sui đắp cùng' ca ngợi vẻ đẹp gì của tình quân dân Việt Bắc?",
    "options": [
      "Kỹ thuật nấu nướng của đồng bào vùng cao",
      "Sự giàu có sung túc ở chiến khu",
      "Tình cảm đồng cam cộng khổ, sẻ chia gian khó vật chất nhưng vô cùng ấm áp, keo sơn trong những năm kháng chiến thiếu thốn",
      "Cuộc sống nhàn hạ ngày hòa bình"
    ],
    "correctIndex": 2,
    "hint": "Những chi tiết đời thường mộc mạc nhưng chan chứa nghĩa tình.",
    "explanation": "Chính sự đùm bọc, chia ngọt sẻ bùi ấy đã làm nên sức mạnh chiến thắng của cuộc kháng chiến."
  },
  {
    "id": "L12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ 'Mình về thành thị xa xôi / Nhà cao còn thấy núi đồi nữa chăng? / Phố đông còn nhớ bản làng / Sáng đèn còn nhớ mảnh trăng giữa rừng?', người ở lại băn khoăn điều gì?",
    "options": [
      "Nỗi lo âu rất chân thật rằng ánh sáng phồn hoa nơi đô thị có thể làm người ra đi quên đi chiến khu nghèo khó",
      "Chê bai cuộc sống hiện đại ở Hà Nội",
      "Muốn cán bộ ở lại Việt Bắc mãi mãi",
      "Lo cán bộ bị lạc đường ở thành phố"
    ],
    "correctIndex": 0,
    "hint": "Đối lập: thành thị – núi đồi; phố đông – bản làng; sáng đèn – mảnh trăng.",
    "explanation": "Phép đối lập tinh tế vừa thể hiện nỗi lo ân tình, vừa là lời nhắn nhủ sâu sắc về lòng chung thủy."
  },
  {
    "id": "L12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính dân tộc đậm đà trong nghệ thuật bài thơ 'Việt Bắc' được thể hiện ở những phương diện nào?",
    "options": [
      "Thể thơ lục bát, kết cấu đối đáp giao duyên, đại từ 'mình – ta', ngôn ngữ bình dị giàu nhạc điệu và vận dụng sáng tạo ca dao",
      "Viết theo cấu trúc thơ Haiku Nhật Bản",
      "Sử dụng nhiều từ ngữ vay mượn phương Tây",
      "Dùng toàn bộ điển cố Trung Hoa cổ"
    ],
    "correctIndex": 0,
    "hint": "'Việt Bắc' là đỉnh cao của phong cách thơ trữ tình chính trị mang đậm tính dân tộc của Tố Hữu.",
    "explanation": "Tố Hữu kế thừa xuất sắc truyền thống thơ ca dân gian để biểu đạt tình cảm cách mạng hiện đại."
  },
  {
    "id": "L12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Nghệ thuật đối đáp và khúc ca ân tình cách mạng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nỗi nhớ của người cán bộ về xuôi trong 'Việt Bắc' hướng tới những đối tượng chính nào?",
    "options": [
      "Chỉ nhớ món ăn ngon ở thành phố",
      "Chỉ nhớ gia đình riêng của mình",
      "Nhớ thiên nhiên núi rừng Việt Bắc bốn mùa tươi đẹp, nhớ con người cần cù nghĩa tình, nhớ cuộc sống kháng chiến gian khổ và khí thế ra trận hào hùng",
      "Không có nỗi nhớ cụ thể nào"
    ],
    "correctIndex": 2,
    "hint": "Khái quát nội dung 90 câu thơ của đoạn trích 'Việt Bắc'.",
    "explanation": "Tất cả hòa quyện tạo thành khúc ca ân tình cách mạng và lòng tự hào dân tộc."
  },
  {
    "id": "L12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn thơ 10 câu 'Ta về, mình có nhớ ta / Ta về, ta nhớ những hoa cùng người...' được gọi là 'bức tranh tứ bình' vì:",
    "options": [
      "Miêu tả 4 trận đánh lớn",
      "Kể tên 4 vị anh hùng dân tộc",
      "Chỉ vẽ 4 loài hoa quý",
      "Tái hiện vẻ đẹp hài hòa giữa thiên nhiên và con người lao động Việt Bắc qua bốn mùa: Đông, Xuân, Hạ, Thu"
    ],
    "correctIndex": 3,
    "hint": "Mỗi mùa hiện lên với một cặp câu lục bát: câu lục tả cảnh, câu bát tả người.",
    "explanation": "Thứ tự bốn mùa trong đoạn thơ đặc biệt bắt đầu từ mùa Đông – Xuân – Hạ – Thu."
  },
  {
    "id": "L12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu mở đầu bức tranh tứ bình 'Ta về, mình có nhớ ta / Ta về, ta nhớ những hoa cùng người' khẳng định mối quan hệ gì?",
    "options": [
      "Sự đối lập giữa thiên nhiên và con người",
      "'Hoa' (thiên nhiên) và 'người' (con người Việt Bắc) luôn gắn bó khăng khít, hòa quyện làm đẹp cho nhau",
      "Chỉ nhớ hoa mà quên người",
      "Chỉ nhớ người mà không để ý thiên nhiên"
    ],
    "correctIndex": 1,
    "hint": "'Hoa' tượng trưng cho vẻ đẹp thiên nhiên, 'người' là trung tâm làm sáng bừng bức tranh.",
    "explanation": "Con người không chỉ hòa hợp với thiên nhiên mà còn làm chủ và tô điểm cho núi rừng."
  },
  {
    "id": "L12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bức tranh mùa đông: 'Rừng xanh hoa chuối đỏ tươi / Đèo cao nắng ánh dao gài thắt lưng', gam màu chủ đạo và hình ảnh con người hiện lên như thế nào?",
    "options": [
      "Mùa đông xám xịt, lạnh lẽo, tiêu điều",
      "Cảnh đêm tối mịt mù không ánh sáng",
      "Nền rừng xanh thẫm điểm xuyết hoa chuối đỏ tươi ấm áp; con người lao động hiện lên ở tư thế cao lớn, khỏe khoắn, làm chủ núi rừng",
      "Con người co ro trốn rét trong nhà"
    ],
    "correctIndex": 2,
    "hint": "Mùa đông không ảm đạm mà rực rỡ sắc đỏ hoa chuối và ánh nắng trên lưỡi dao.",
    "explanation": "Tố Hữu phát hiện vẻ đẹp ấm áp, đầy sức sống của mùa đông Việt Bắc."
  },
  {
    "id": "L12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh mùa xuân trong 'Ngày xuân mơ nở trắng rừng / Nhớ người đan nón chuốt từng sợi giang' tôn vinh phẩm chất nào của người Việt Bắc?",
    "options": [
      "Sự vội vã, cẩu thả trong công việc",
      "Cuộc sống nhàn rỗi đi dạo chơi",
      "Sự khéo léo, cần mẫn, tỉ mỉ trong lao động thủ công giữa rừng hoa mơ trắng tinh khôi",
      "Nỗi buồn cô đơn ngày xuân"
    ],
    "correctIndex": 2,
    "hint": "Động từ 'chuốt từng sợi giang' gợi bàn tay tài hoa, chăm chút.",
    "explanation": "Sắc trắng tinh khiết của hoa mơ làm nền cho vẻ đẹp lao động cần mẫn, khéo léo."
  },
  {
    "id": "L12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp câu tả mùa hạ 'Ve kêu rừng phách đổ vàng / Nhớ cô em gái hái măng một mình' có sáng tạo nghệ thuật đặc sắc nào?",
    "options": [
      "Phê phán việc phá rừng lấy măng",
      "Không có sự kết hợp giữa âm thanh và màu sắc",
      "Chỉ miêu tả cái nắng gay gắt khô cằn",
      "Âm thanh tiếng ve như làm chuyển sắc cả rừng phách sang màu vàng rực rỡ ('đổ vàng'), gắn với hình ảnh cô gái chăm chỉ chịu khó"
    ],
    "correctIndex": 3,
    "hint": "Chữ 'đổ' gợi sự chuyển màu nhanh chóng, tràn ngập cả không gian.",
    "explanation": "Âm thanh tiếng ve gọi mùa hạ và sắc vàng rừng phách tạo nên khung cảnh vừa rộn rã vừa thơ mộng."
  },
  {
    "id": "L12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Bức tranh mùa thu 'Rừng thu trăng rọi hòa bình / Nhớ ai tiếng hát ân tình thủy chung' khép lại bộ tứ bình với ý nghĩa gì?",
    "options": [
      "Nỗi buồn chia ly sầu thảm của mùa thu cổ điển",
      "Sự kết thúc của tình cảm quân dân",
      "Cảnh rừng thu tàn úa lá rụng",
      "Ánh trăng hòa bình tỏa sáng cùng tiếng hát ân tình thủy chung, khẳng định niềm vui chiến thắng và nghĩa tình cách mạng bất diệt"
    ],
    "correctIndex": 3,
    "hint": "Mùa thu năm 1954 là mùa thu đầu tiên của hòa bình lập lại ở miền Bắc.",
    "explanation": "Ánh trăng hòa bình và tiếng hát ân tình nâng cảm xúc toàn đoạn lên tầm cao mới."
  },
  {
    "id": "L12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Tố Hữu không bắt đầu bức tranh tứ bình từ mùa xuân như truyền thống mà lại bắt đầu từ mùa đông ('Rừng xanh hoa chuối đỏ tươi')?",
    "options": [
      "Để vần thơ dễ gieo hơn",
      "Vì tác giả quên thứ tự các mùa trong năm",
      "Vì ở Việt Bắc không có mùa xuân",
      "Vì phù hợp với thực tế nỗi nhớ từ những ngày đầu kháng chiến gian khổ mùa đông năm 1946–1947 và kết thúc ở mùa thu 1954 hòa bình trọn vẹn"
    ],
    "correctIndex": 3,
    "hint": "Mùa đông khởi đầu kháng chiến toàn quốc (12/1946) và mùa thu hòa bình (10/1954).",
    "explanation": "Trình tự Đông – Xuân – Hạ – Thu vừa là vòng tuần hoàn thời gian vừa khớp tiến trình lịch sử kháng chiến."
  },
  {
    "id": "L12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ 'Nhớ ai tiếng hát ân tình thủy chung', đại từ phiếm chỉ 'ai' mang lại giá trị biểu cảm gì?",
    "options": [
      "Vừa chỉ chung tất cả đồng bào Việt Bắc, vừa gợi cảm giác thân thương, da diết như hướng về một người tri kỷ",
      "Thể hiện thái độ xa lánh người dân",
      "Chỉ một người lạ mặt tình cờ gặp",
      "Cho thấy tác giả không nhớ tên người hát"
    ],
    "correctIndex": 0,
    "hint": "Cách dùng đại từ 'ai' quen thuộc trong ca dao trữ tình.",
    "explanation": "Chữ 'ai' làm câu thơ ngân vang tình cảm mênh mông, sâu lắng."
  },
  {
    "id": "L12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bốn bức tranh mùa trong 'Việt Bắc' có điểm chung nổi bật về màu sắc là:",
    "options": [
      "Màu sắc u tối, ảm đạm",
      "Chỉ dùng hai màu đen trắng",
      "Màu sắc tươi sáng, hài hòa, trong trẻo (đỏ tươi, trắng rừng, đổ vàng, ánh trăng) gắn với nhịp sống lao động bình yên",
      "Không có từ ngữ chỉ màu sắc"
    ],
    "correctIndex": 2,
    "hint": "Bảng màu hội họa rực rỡ sức sống của núi rừng Tây Bắc – Việt Bắc.",
    "explanation": "Tố Hữu sử dụng màu sắc rất tinh tế để truyền tải tình yêu thiết tha với quê hương cách mạng."
  },
  {
    "id": "L12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Việt Bắc\" (Tố Hữu): Bức tranh tứ bình thiên nhiên và con người Việt Bắc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi phân tích đoạn thơ Tứ bình trong bài nghị luận văn học, luận điểm chính xác nhất cần làm rõ là:",
    "options": [
      "Sự hòa quyện tuyệt đẹp giữa bức tranh thiên nhiên bốn mùa tươi sáng và vẻ đẹp con người Việt Bắc cần cù, tài hoa, ân tình thủy chung",
      "Chỉ phân tích vẻ đẹp của các loài cây",
      "Chỉ phân tích kỹ thuật đan nón của người dân",
      "Phê phán sự khắc nghiệt của khí hậu miền núi"
    ],
    "correctIndex": 0,
    "hint": "Bám sát câu mở đầu: 'nhớ những hoa cùng người'.",
    "explanation": "Vẻ đẹp thiên nhiên và con người song hành, tôn vinh lẫn nhau tạo nên linh hồn bức tranh tứ bình."
  },
  {
    "id": "L12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Sóng' của Xuân Quỳnh được sáng tác năm 1967, in trong tập thơ nào?",
    "options": [
      "Tập 'Từ ấy'",
      "Tập 'Tự hát' (1984)",
      "Tập 'Gió Lào cát trắng'",
      "Tập 'Hoa dọc chiến hào' (1968)"
    ],
    "correctIndex": 3,
    "hint": "Sáng tác nhân chuyến đi thực tế ở vùng biển Diêm Điền (Thái Bình).",
    "explanation": "'Sóng' viết năm 1967 tại biển Diêm Điền, in trong tập 'Hoa dọc chiến hào'."
  },
  {
    "id": "L12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể thơ ngũ ngôn (5 chữ) kết hợp cách ngắt nhịp linh hoạt trong bài thơ 'Sóng' có tác dụng gì?",
    "options": [
      "Tạo cảm giác khô khan, cứng nhắc",
      "Giống hệt thể thơ Đường luật",
      "Mô phỏng nhịp điệu dạt dào, bất tận của sóng biển và nhịp đập bồi hồi, xao xuyến của trái tim người phụ nữ khi yêu",
      "Phù hợp để kể chuyện lịch sử dài"
    ],
    "correctIndex": 2,
    "hint": "Âm hưởng sóng vỗ triền miên xuyên suốt 9 khổ thơ.",
    "explanation": "Thể thơ 5 chữ liền mạch, không tách dòng cứng nhắc tạo nên dòng chảy cảm xúc tự nhiên."
  },
  {
    "id": "L12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ mở đầu 'Dữ dội và dịu êm / Ồn ào và lặng lẽ / Sông không hiểu nổi mình / Sóng tìm ra tận bể', hai cặp tính từ đối lập gợi lên điều gì?",
    "options": [
      "Sự tức giận của dòng sông",
      "Sự yếu đuối không dám yêu",
      "Sự thất thường đáng ghét của thời tiết",
      "Những cung bậc cảm xúc phong phú, phức tạp, mâu thuẫn nhưng thống nhất của sóng biển và tâm trạng người phụ nữ khi yêu"
    ],
    "correctIndex": 3,
    "hint": "Tình yêu vừa mãnh liệt cuồng nhiệt ('dữ dội, ồn ào'), vừa đằm thắm thiết tha ('dịu êm, lặng lẽ').",
    "explanation": "Cấu trúc song hành đối lập khắc họa chân thực thế giới nội tâm đầy biến động của tình yêu."
  },
  {
    "id": "L12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ 'Sông không hiểu nổi mình / Sóng tìm ra tận bể' thể hiện quan niệm tình yêu mới mẻ nào của Xuân Quỳnh?",
    "options": [
      "Khát vọng vươn tới tình yêu lớn lao, bao dung, chủ động tìm kiếm hạnh phúc đích thực thay vì cam chịu trong khuôn khổ chật hẹp",
      "Khuyên con người nên bỏ quê hương ra đi",
      "Sự thụ động chờ đợi duyên phận như ca dao xưa",
      "Sóng biển không thích nước ngọt"
    ],
    "correctIndex": 0,
    "hint": "So sánh với tâm thế chủ động của người phụ nữ hiện đại.",
    "explanation": "Nếu ca dao xưa ví 'Thân em như hạt mưa sa', thì Xuân Quỳnh để sóng chủ động 'tìm ra tận bể' mênh mông."
  },
  {
    "id": "L12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi lí giải cội nguồn tình yêu ('Sóng bắt đầu từ gió / Gió bắt đầu từ đâu? / Em cũng không biết nữa / Khi nào ta yêu nhau'), Xuân Quỳnh đã bộc lộ vẻ đẹp gì?",
    "options": [
      "Sự thiếu hiểu biết về hiện tượng tự nhiên",
      "Sự hồn nhiên, chân thành, nữ tính khi nhận ra tình yêu là điều kì diệu, bí ẩn không thể lí giải rạch ròi bằng lí trí",
      "Sự hờ hững không quan tâm đến tình yêu",
      "Thái độ nghi ngờ tình cảm của người yêu"
    ],
    "correctIndex": 1,
    "hint": "Cái lắc đầu 'Em cũng không biết nữa' đầy duyên dáng, đáng yêu.",
    "explanation": "Tình yêu đến tự nhiên như gió và sóng, mang vẻ đẹp bí ẩn đầy sức hút."
  },
  {
    "id": "L12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nỗi nhớ trong tình yêu ở khổ 5 ('Con sóng dưới lòng sâu / Con sóng trên mặt nước / Ôi con sóng nhớ bờ / Ngày đêm không ngủ được / Lòng em nhớ đến anh / Cả trong mơ còn thức') có đặc điểm gì?",
    "options": [
      "Nỗi nhớ mang tính chất hờn dỗi",
      "Nỗi nhớ bao trùm cả không gian (dưới sâu, trên mặt nước), xuyên suốt thời gian (ngày đêm) và thấm sâu vào cả tiềm thức (trong mơ)",
      "Nỗi nhớ thoáng qua nhanh chóng",
      "Chỉ nhớ vào ban ngày khi thức"
    ],
    "correctIndex": 1,
    "hint": "Khổ thơ duy nhất có 6 câu thay vì 4 câu như toàn bài để diễn tả nỗi nhớ tràn bờ.",
    "explanation": "Sự phá cách về số dòng ở khổ 5 làm nổi bật cường độ mãnh liệt, da diết của nỗi nhớ."
  },
  {
    "id": "L12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa của khổ thơ khẳng định lòng thủy chung: 'Dẫu xuôi về phương bắc / Dẫu ngược về phương nam / Nơi nào em cũng nghĩ / Hướng về anh – một phương' là:",
    "options": [
      "Sự thay đổi tình cảm theo không gian",
      "Sự mất phương hướng khi đi trên biển",
      "Dù cuộc đời có muôn vàn ngả rẽ, thử thách thì trái tim người phụ nữ vẫn son sắt hướng về một người duy nhất",
      "Người phụ nữ thích đi du lịch khắp bốn phương"
    ],
    "correctIndex": 2,
    "hint": "Cách nói 'xuôi bắc – ngược nam' nhấn mạnh nghịch cảnh nhưng tình yêu vẫn vẹn nguyên.",
    "explanation": "Điệp từ 'Dẫu' khẳng định bản lĩnh thủy chung son sắt trong tình yêu."
  },
  {
    "id": "L12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong khổ 8 ('Cuộc đời tuy dài thế / Năm tháng vẫn đi qua / Như biển kia dẫu rộng / Mây vẫn bay về xa'), Xuân Quỳnh thể hiện nỗi âu lo gì?",
    "options": [
      "Nỗi sợ hãi trước bão biển",
      "Sự chán ghét cuộc sống trần thế",
      "Nỗi âu lo đầy nhân bản về sự hữu hạn của đời người và sự mong manh của hạnh phúc trước quy luật khắc nghiệt của thời gian",
      "Sự thờ ơ với tuổi thanh xuân"
    ],
    "correctIndex": 2,
    "hint": "Suy tư mang tính triết lý của Xuân Quỳnh trước dòng chảy thời gian.",
    "explanation": "Chính nhận thức sâu sắc về sự trôi chảy của năm tháng khiến khát vọng bất tử hóa tình yêu trở nên tha thiết hơn."
  },
  {
    "id": "L12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khát vọng ở khổ thơ cuối 'Làm sao được tan ra / Thành trăm con sóng nhỏ / Giữa biển lớn tình yêu / Để ngàn năm còn vỗ' mang ý nghĩa gì?",
    "options": [
      "Khát vọng hòa nhập tình yêu cá nhân vào tình yêu lớn lao của cuộc đời để tình yêu trở nên vĩnh cửu, bất diệt cùng thời gian",
      "Sự tuyệt vọng muốn quyên sinh ngoài biển",
      "Mong muốn quên đi người yêu",
      "Mong muốn được biến thành nước biển"
    ],
    "correctIndex": 0,
    "hint": "'Tan ra' không phải là biến mất mà là hóa thân vào biển lớn để sống mãi ngàn năm.",
    "explanation": "Khổ kết nâng tình yêu lứa đôi lên tầm vóc vĩnh hằng, giàu tính nhân văn."
  },
  {
    "id": "L12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài thơ \"Sóng\" (Xuân Quỳnh): Hình tượng sóng và vẻ đẹp tâm hồn người phụ nữ trong tình yêu",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mối quan hệ giữa hai hình tượng 'sóng' và 'em' xuyên suốt bài thơ là:",
    "options": [
      "'Em' là người quan sát sóng từ xa một cách lạnh lùng",
      "'Sóng' chỉ là cảnh nền mờ nhạt không liên quan đến 'em'",
      "Đối lập hoàn toàn và loại trừ lẫn nhau",
      "Song hành, soi chiếu và hòa nhập: lúc tách đôi để đối thoại, lúc hòa làm một để biểu đạt trọn vẹn tâm hồn người phụ nữ đang yêu"
    ],
    "correctIndex": 3,
    "hint": "Sóng là ẩn dụ, là hóa thân của 'em'.",
    "explanation": "Cấu trúc song hành 'sóng' và 'em' là thành công nghệ thuật tiêu biểu của Xuân Quỳnh."
  },
  {
    "id": "L12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tùy bút 'Người lái đò Sông Đà' rút từ tập tùy bút nào của Nguyễn Tuân (xuất bản năm 1960)?",
    "options": [
      "Tập 'Hà Nội ta đánh Mỹ giỏi'",
      "Tập 'Thiếu quê hương'",
      "Tập truyện 'Vang bóng một thời'",
      "Tập tùy bút 'Sông Đà'"
    ],
    "correctIndex": 3,
    "hint": "Kết quả của chuyến đi thực tế lên Tây Bắc năm 1958.",
    "explanation": "Tác phẩm in trong tập 'Sông Đà' (1960), đánh dấu bước chuyển mình xuất sắc của Nguyễn Tuân sau Cách mạng."
  },
  {
    "id": "L12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lời đề từ 'Đẹp vậy thay, tiếng hát trên dòng sông' được Nguyễn Tuân trích dẫn từ tác phẩm của nhà văn nào?",
    "options": [
      "Xuân Diệu",
      "Kim Lân",
      "Tô Hoài",
      "Nhà văn Ba Lan Va-lê-ri Rô-dê-xki (hoặc một lời đề từ của nhà văn Ba Lan) cùng câu thơ Nguyễn Quang Bích 'Chúng thủy giai đông tẩu / Đà giang độc bắc lưu'"
    ],
    "correctIndex": 3,
    "hint": "Hai lời đề từ ở đầu thiên tùy bút nói lên vẻ đẹp độc đáo và tiếng hát chiến thắng thiên nhiên.",
    "explanation": "Câu thơ của Nguyễn Quang Bích nhấn mạnh cá tính 'độc bắc lưu' (mọi sông đều chảy hướng Đông, riêng sông Đà chảy hướng Bắc)."
  },
  {
    "id": "L12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảnh 'đá bờ sông, dựng vách thành, mặt sông chỗ ấy chỉ lúc đúng ngọ mới có mặt trời' miêu tả đặc điểm gì của sông Đà?",
    "options": [
      "Sự ô nhiễm của nước sông",
      "Sự rộng lớn mênh mông như biển cả",
      "Độ hẹp, độ sâu hun hút và sự lạnh lẽo, hiểm trở của những vách đá dựng đứng hai bên bờ",
      "Vẻ đẹp êm ả, hiền hòa của sông vùng đồng bằng"
    ],
    "correctIndex": 2,
    "hint": "Có chỗ hẹp đến mức 'con nai con hổ có lần vọt từ bờ này sang bờ kia'.",
    "explanation": "Nguyễn Tuân dùng cảm giác thị giác, xúc giác ('đang mùa hè mà cũng thấy lạnh') để tô đậm sự hiểm trở."
  },
  {
    "id": "L12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở đoạn mặt ghềnh Hát Loóng, sự hung bạo của sông Đà được tạo nên từ sự kết hợp nào?",
    "options": [
      "'Nước xô đá, đá xô sóng, sóng xô gió, cuồn cuộn luồng gió gùn ghè suốt năm như lúc nào cũng đòi nợ xuýt'",
      "Sự xuất hiện của tàu thủy lớn",
      "Những cơn mưa phùn nhẹ nhàng",
      "Nước sông đứng yên phẳng lặng"
    ],
    "correctIndex": 0,
    "hint": "Cấu trúc câu văn nối tiếp liên hoàn tạo cảm giác sức mạnh cộng hưởng dữ dội.",
    "explanation": "Điệp từ 'xô', 'nước – đá – sóng – gió' tạo thành trận địa thiên nhiên đầy đe dọa."
  },
  {
    "id": "L12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "application",
    "difficulty": "medium",
    "question": "Những 'cái hút nước' ở quãng Tà Mường Vát được Nguyễn Tuân so sánh với hình ảnh nào để làm nổi bật sự đáng sợ?",
    "options": [
      "Như những chiếc gương soi phẳng lặng",
      "Như những 'cái giếng bê tông thả xuống sông để chuẩn bị làm móng cầu', nước thở và kêu 'như cửa cống cái bị sặc', 'ặc ặc lên như vừa rót dầu sôi vào'",
      "Như những bông hoa nở trên mặt nước",
      "Như những đàn cá đang bơi lội"
    ],
    "correctIndex": 1,
    "hint": "Liên tưởng độc đáo từ lĩnh vực xây dựng, âm thanh rùng rợn.",
    "explanation": "Nguyễn Tuân còn giả định một anh quay phim táo tợn ngồi vào thuyền thúng quay từ đáy hút nước lên để tăng tính điện ảnh."
  },
  {
    "id": "L12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng thác nước sông Đà được miêu tả qua những liên tưởng bất ngờ nào?",
    "options": [
      "Khi thì 'nghe như oán trách gì, rồi lại như van xin, rồi lại như khiêu khích, giọng gằn mà chế nhạo'; lúc lại 'rống lên như tiếng một ngàn con trâu mộng đang lồng lộn'",
      "Im lặng tuyệt đối không có tiếng động",
      "Chỉ nghe êm dịu như tiếng sáo trúc",
      "Như tiếng thì thầm của gió xuân"
    ],
    "correctIndex": 0,
    "hint": "Nhân hóa âm thanh thác nước với đủ cung bậc cảm xúc hung hãn.",
    "explanation": "Khả năng vận dụng tri thức đa ngành (âm nhạc, điêu khắc, điện ảnh) làm câu văn Nguyễn Tuân sống động lạ thường."
  },
  {
    "id": "L12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong trận địa đá trên sông Đà, Nguyễn Tuân đã nhân hóa hàng ngàn hòn đá như một đội quân có tổ chức gồm:",
    "options": [
      "Những bức tượng phật bằng đá",
      "Những viên sỏi nhỏ hiền lành nằm ngủ dưới đáy sông",
      "Những khối băng trôi",
      "Đá 'bệ vệ oai phong lẫm liệt', đá 'nhổm cả dậy', chia thành 3 trùng vi thạch trận với đủ 'boong-ke chìm, pháo đài đá nổi', 'tuyến tiền vệ, hậu vệ'"
    ],
    "correctIndex": 3,
    "hint": "Vận dụng vốn từ vựng quân sự, binh pháp Tôn Tử.",
    "explanation": "Đá sông Đà hiện lên như một 'loài thủy quái' xảo quyệt, hiếu chiến dàn trận mai phục thuyền bè."
  },
  {
    "id": "L12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mục đích nghệ thuật sâu xa của việc Nguyễn Tuân dồn bút lực miêu tả sông Đà vô cùng hung bạo, nham hiểm là gì?",
    "options": [
      "Để dọa người dân không dám đi lại trên sông",
      "Chỉ để khoe vốn từ vựng phong phú",
      "Để chứng minh con người bất lực trước thiên nhiên",
      "Tạo bối cảnh thử thách khắc nghiệt để làm nổi bật bản lĩnh phi thường, tài hoa nghệ sĩ của ông lái đò bình dị"
    ],
    "correctIndex": 3,
    "hint": "Thiên nhiên càng dữ dội bao nhiêu, tầm vóc người lao động chinh phục nó càng vĩ đại bấy nhiêu.",
    "explanation": "Đây là thủ pháp đòn bẩy kinh điển tôn vinh 'chất vàng mười' của nhân dân Tây Bắc."
  },
  {
    "id": "L12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phong cách nghệ thuật độc đáo của Nguyễn Tuân thể hiện qua đoạn miêu tả sự hung bạo của sông Đà là:",
    "options": [
      "Giản dị, mộc mạc, ít dùng từ ngữ tu từ",
      "Ngông, tài hoa, uyên bác; luôn nhìn sự vật ở phương diện thẩm mĩ và huy động kiến thức nhiều ngành (quân sự, võ thuật, điện ảnh, hội họa)",
      "Thiên về tự sự kể chuyện cổ tích",
      "Khô khan, mang tính hành chính công vụ"
    ],
    "correctIndex": 1,
    "hint": "Ba từ khóa phong cách Nguyễn Tuân: Tài hoa, Uyên bác, Ngông.",
    "explanation": "Mỗi trang viết của Nguyễn Tuân đều là một công trình nghệ thuật ngôn từ công phu."
  },
  {
    "id": "L12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp hung bạo của dòng sông Đà",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính cách nổi bật của con sông Đà được Nguyễn Tuân khái quát qua hai đặc điểm đối lập nhưng thống nhất là:",
    "options": [
      "Nhỏ bé và khô cạn",
      "Ồn ào và ô nhiễm",
      "Hung bạo và trữ tình",
      "Lạnh lẽo và tẻ nhạt"
    ],
    "correctIndex": 2,
    "hint": "'Hung bạo' như một kẻ thù số một nhưng cũng 'trữ tình' như một cố nhân.",
    "explanation": "Sông Đà mang vẻ đẹp đa diện vừa dữ dội oai linh vừa thơ mộng quyến rũ."
  },
  {
    "id": "L12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình ảnh so sánh nào nổi tiếng nhất khi Nguyễn Tuân miêu tả dáng vẻ con sông Đà nhìn từ trên tàu bay xuống?",
    "options": [
      "'Con sông Đà tuôn dài tuôn dài như một áng tóc trữ tình, đầu tóc chân tóc ẩn hiện trong mây trời Tây Bắc bung nở hoa ban hoa gạo tháng hai'",
      "'Con sông như một con rắn khổng lồ đang giận dữ'",
      "'Con sông như một thanh kiếm sắc nhọn'",
      "'Con sông như một dải lụa đen tối tăm'"
    ],
    "correctIndex": 0,
    "hint": "Vẻ đẹp mềm mại, duyên dáng như mái tóc người thiếu nữ.",
    "explanation": "Điệp ngữ 'tuôn dài tuôn dài' cùng hình ảnh 'áng tóc trữ tình' mở ra vẻ đẹp dịu dàng bất ngờ của sông Đà."
  },
  {
    "id": "L12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "theory",
    "difficulty": "easy",
    "question": "Màu nước sông Đà biến đổi theo hai mùa xuân – thu được Nguyễn Tuân miêu tả như thế nào?",
    "options": [
      "Mùa xuân nước xanh ngọc bích; mùa thu nước lừ lừ chín đỏ như da mặt một người bầm đi vì rượu bữa",
      "Mùa xuân nước đỏ, mùa thu nước xanh",
      "Nước sông luôn trong suốt không màu",
      "Quanh năm nước đục ngầu một màu vàng"
    ],
    "correctIndex": 0,
    "hint": "Tác giả khẳng định nước sông Đà không hề có màu đen như thực dân Pháp từng gọi sai là 'Sông Đen'.",
    "explanation": "Màu xanh ngọc bích mùa xuân và sắc đỏ phù sa mùa thu thể hiện sự quan sát tinh tế và tình yêu quê hương của tác giả."
  },
  {
    "id": "L12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảm giác của Nguyễn Tuân khi đi thuyền trên quãng sông Đà lặng tờ, êm ả ở hạ lưu gợi nhớ điều gì?",
    "options": [
      "Cảnh ven sông hoang dại như bờ tiền sử, hồn nhiên như một nỗi niềm cổ tích tuổi xưa, với con hươu thơ ngộ ngẩng đầu nhung khỏi áng cỏ sương",
      "Cảnh chiến trường khốc liệt",
      "Nỗi sợ hãi trước đá ngầm",
      "Cảnh đô thị náo nhiệt ồn ào"
    ],
    "correctIndex": 0,
    "hint": "'Bờ sông hoang dại như một bờ tiền sử...'.",
    "explanation": "Vẻ đẹp thanh bình, nguyên sơ khiến dòng sông như một 'cố nhân' dịu hiền."
  },
  {
    "id": "L12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngoại hình của ông lái đò Lai Châu ở tuổi bảy mươi hiện lên qua những chi tiết ấn tượng nào?",
    "options": [
      "Lưng còng, bước đi run rẩy yếu ớt",
      "Tay dài lêu nghêu, chân khuỳnh khuỳnh như kẹp lấy cuống lái, giọng nói ào ào như tiếng nước trước mặt ghềnh, trên ngực có những vết sẹo 'thứ huân chương lao động siêu hạng'",
      "Thân hình mảnh khảnh, da trắng như thư sinh",
      "Ăn mặc sang trọng như quý tộc"
    ],
    "correctIndex": 1,
    "hint": "Dấu ấn của hơn 10 năm vật lộn với hơn trăm lần qua thác dữ sông Đà.",
    "explanation": "Ngoại hình gân guốc mang đậm dấu ấn nghề nghiệp và khí phách anh hùng lao động."
  },
  {
    "id": "L12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở trùng vi thứ nhất khi bị sóng thác đánh miếng đòn hiểm độc nhất vào hạ bộ, ông lái đò đã phản ứng như thế nào?",
    "options": [
      "Cố nén vết thương, hai chân vẫn kẹp chặt lấy cuống lái, mặt méo bệch đi nhưng tiếng chỉ huy vẫn ngắn gọn tỉnh táo",
      "Ngất xỉu ngay trên khoang thuyền",
      "Buông tay chèo kêu cứu",
      "Nhảy xuống sông bơi vào bờ"
    ],
    "correctIndex": 0,
    "hint": "Bản lĩnh phi thường, bình tĩnh tuyệt đối trong giây phút sinh tử.",
    "explanation": "Ông đò nén nỗi đau thể xác để giữ vững tay lái, làm chủ hoàn toàn con thuyền."
  },
  {
    "id": "L12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở trùng vi thứ hai và thứ ba, tài nghệ lái đò điêu luyện của ông đò được thể hiện qua hình ảnh nào?",
    "options": [
      "Nắm chắc binh pháp thần sông thần đá, 'cưỡi lên thác sông Đà như cưỡi hổ', 'lái miết một đường chéo về phía cửa đá ấy', 'phóng thẳng thuyền chọc thủng cửa giữa'",
      "Nhờ máy nổ kéo thuyền qua thác",
      "Chờ nước cạn mới dám đi",
      "Đi thật chậm né tránh mọi con thác"
    ],
    "correctIndex": 0,
    "hint": "Những động từ mạnh mẽ: 'nắm chặt bờm sóng', 'rảo bơi chèo', 'vút qua cổng đá'.",
    "explanation": "Ông lái đò thực sự là một nghệ sĩ tài hoa trong nghề vượt thác."
  },
  {
    "id": "L12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết sau khi vượt qua thác dữ nguy hiểm chết người, 'đêm ấy nhà đò đốt lửa trong hang đá, nướng ống cơm lam và toàn bàn tán về cá anh vũ, cá dầm xanh...' nói lên điều gì về ông lái đò?",
    "options": [
      "Phong thái ung dung, bình dị, coi thường hiểm nguy; sau phút giây sinh tử lại trở về cuộc sống thanh thản như chưa hề có cuộc vượt thác nào",
      "Sự sợ hãi nên phải đốt lửa trốn trong hang",
      "Ông đò chỉ thích ăn uống không lo làm việc",
      "Ông đò đã quên mất đường đi"
    ],
    "correctIndex": 0,
    "hint": "Chính sự bình thản ấy làm nên 'chất vàng mười' của người lao động mới.",
    "explanation": "Không khoe khoang chiến tích, ông đò xem việc vượt thác là lẽ thường của cuộc đời lao động."
  },
  {
    "id": "L12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "advanced",
    "difficulty": "hard",
    "question": "'Chất vàng mười' mà Nguyễn Tuân đi tìm và phát hiện ở Tây Bắc thực chất là gì?",
    "options": [
      "Những mỏ vàng thật nằm dưới lòng sông Đà",
      "Tài nguyên gỗ quý trong rừng",
      "Vẻ đẹp tâm hồn, trí tuệ, tài hoa và bản lĩnh anh hùng của những người lao động bình dị trong công cuộc xây dựng đất nước",
      "Những món đồ cổ quý giá thời xưa"
    ],
    "correctIndex": 2,
    "hint": "Lời tựa của tập tùy bút: 'Đi tìm thứ vàng của màu sắc sông núi Tây Bắc, và nhất là thứ vàng mười mang sẵn trong tâm trí tất cả những con người...'",
    "explanation": "Nguyễn Tuân đã tìm thấy chủ nghĩa anh hùng ngay trong những người lao động thầm lặng bình thường."
  },
  {
    "id": "L12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự thay đổi trong quan niệm về 'người anh hùng' và 'nghệ sĩ' của Nguyễn Tuân qua nhân vật ông lái đò so với Huấn Cao ('Chữ người tử tù') trước 1945 là:",
    "options": [
      "Trước 1945, nghệ sĩ là những bậc tài hoa bất đắc chí thuộc tầng lớp nho sĩ xưa; sau 1945, nghệ sĩ chính là người lao động bình thường làm chủ thiên nhiên",
      "Nguyễn Tuân không còn quan tâm đến cái Đẹp",
      "Hai nhân vật hoàn toàn giống nhau về xuất thân",
      "Ông lái đò không có tài hoa bằng Huấn Cao"
    ],
    "correctIndex": 0,
    "hint": "Bước chuyển biến sâu sắc trong tư tưởng nghệ thuật của Nguyễn Tuân.",
    "explanation": "Tài hoa không chỉ nằm ở thú chơi tao nhã xưa mà tỏa sáng ngay trong lao động sản xuất."
  },
  {
    "id": "L12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tùy bút \"Người lái đò Sông Đà\" (Nguyễn Tuân): Vẻ đẹp trữ tình và chất vàng mười nơi ông lái đò",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đặc trưng của thể loại tùy bút thể hiện rõ nhất qua 'Người lái đò Sông Đà' là:",
    "options": [
      "Kết hợp nhuần nhuyễn giữa ghi chép sự thật với cái tôi tài hoa uyên bác giàu cảm xúc, phóng túng và ngôn ngữ giàu chất tạo hình",
      "Chỉ liệt kê số liệu khô khan",
      "Viết bằng thơ vần trắc",
      "Cốt truyện có mở đầu, thắt nút, cao trào, giải quyết chặt chẽ theo màn kịch"
    ],
    "correctIndex": 0,
    "hint": "'Cái tôi' tác giả hiện diện trực tiếp, dẫn dắt mạch liên tưởng phong phú.",
    "explanation": "Tùy bút cho phép Nguyễn Tuân tự do bộc lộ cá tính sáng tạo và tri thức uyên thâm."
  },
  {
    "id": "L12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bút ký 'Ai đã đặt tên cho dòng sông?' được Hoàng Phủ Ngọc Tường viết năm nào và tại đâu?",
    "options": [
      "Năm 1948 tại Việt Bắc",
      "Năm 1975 tại Sài Gòn",
      "Năm 1981 tại Huế",
      "Năm 1960 tại Hà Nội"
    ],
    "correctIndex": 2,
    "hint": "In trong tập bút ký cùng tên xuất bản năm 1986.",
    "explanation": "Tác phẩm kết tinh tình yêu sâu nặng của nhà văn gắn bó cả đời với xứ Huế."
  },
  {
    "id": "L12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở nơi thượng nguồn (trong lòng dãy Trường Sơn), sông Hương được ví như hình ảnh nào đầy ấn tượng?",
    "options": [
      "'Một người phụ nữ già nua buồn bã'",
      "'Một dòng suối nhỏ yếu ớt khô cạn'",
      "'Một bản trường ca của rừng già', 'cô gái Di-gan phóng khoáng và man dại' với tâm hồn tự do và trong sáng",
      "'Một con đường nhựa thẳng tắp'"
    ],
    "correctIndex": 2,
    "hint": "Rầm rộ giữa bóng cây đại ngàn, mãnh liệt qua những ghềnh thác, cuộn xoáy như cơn lốc...",
    "explanation": "Nơi thượng nguồn, sông Hương mang vẻ đẹp hùng vĩ, hoang dại và đầy sức sống mãnh liệt."
  },
  {
    "id": "L12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ra khỏi vùng núi Trường Sơn, sông Hương đã biến đổi tính cách như thế nào?",
    "options": [
      "Bị mất hết nước",
      "Chảy thẳng một mạch không uốn lượn",
      "Vẫn giữ nguyên sự hung dữ cuốn trôi mọi thứ",
      "Trở nên dịu dàng và trí tuệ, trở thành 'người mẹ phù sa của một vùng văn hóa xứ sở'"
    ],
    "correctIndex": 3,
    "hint": "Sông Hương chế ngự sức mạnh bản năng để khoác lên vẻ đẹp đằm thắm.",
    "explanation": "Tác giả phát hiện hai mặt tính cách hài hòa của sông Hương: vừa man dại thượng nguồn vừa dịu dàng đồng bằng."
  },
  {
    "id": "L12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành trình tìm về thành phố Huế của sông Hương qua các địa danh (ngã ba Tuần, điện Hòn Chén, đồi Thiên Mụ...) được ví như điều gì?",
    "options": [
      "Như cuộc chạy trốn vội vã",
      "Không có sự liên tưởng nhân hóa nào",
      "Như chuyến tàu hỏa công nghiệp",
      "Như cuộc tìm kiếm có ý thức của 'người gái đẹp nằm ngủ mơ màng giữa cánh đồng Châu Hóa đầy hoa dại' chờ người tình mong đợi đến đánh thức"
    ],
    "correctIndex": 3,
    "hint": "Sông Hương đổi dòng liên tục, uốn những đường cong thật mềm như tìm đường về với người tình (thành phố Huế).",
    "explanation": "Bút pháp nhân hóa biến dòng chảy địa lí thành một câu chuyện tình yêu lãng mạn đầy chất thơ."
  },
  {
    "id": "L12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết 'Sớm xanh, trưa vàng, chiều tím' miêu tả điều gì về sông Hương ở vùng đồng bằng ngoại vi thành phố?",
    "options": [
      "Sự biến ảo kỳ diệu của sắc nước sông Hương phản chiếu ánh sáng bầu trời qua từng thời khắc trong ngày",
      "Màu sắc trang phục của người dân",
      "Màu sắc của những chiếc thuyền đánh cá",
      "Sự ô nhiễm của nước sông"
    ],
    "correctIndex": 0,
    "hint": "Những 'tấm lụa' đa sắc màu của dòng sông xứ Huế.",
    "explanation": "Mặt nước sông Hương thay áo đổi màu theo ánh nắng từ bình minh đến hoàng hôn."
  },
  {
    "id": "L12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "application",
    "difficulty": "medium",
    "question": "Vẻ đẹp trầm mặc của sông Hương khi đi qua vùng lăng tẩm (lăng Minh Mạng, Tự Đức...) được cảm nhận như thế nào?",
    "options": [
      "Buồn chán và tẻ nhạt",
      "Hung dữ và đe dọa",
      "Mang vẻ đẹp cổ kính như triết lí, như cổ thi kéo dài mãi đến lúc mặt nước phẳng lặng của nó gặp tiếng chuông chùa Thiên Mụ ngân nga",
      "Ồn ào, náo nhiệt và hiện đại"
    ],
    "correctIndex": 2,
    "hint": "Không gian tâm linh và lịch sử hòa quyện với dòng chảy êm đềm.",
    "explanation": "Sông Hương lắng đọng chiều sâu văn hóa, lịch sử của cố đô nghìn năm."
  },
  {
    "id": "L12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao Hoàng Phủ Ngọc Tường lại dành nhiều trang miêu tả thủy trình sông Hương nơi thượng nguồn dù người đọc thường chỉ biết sông Hương êm đềm giữa lòng Huế?",
    "options": [
      "Vì tác giả chỉ thích đi rừng",
      "Để kể lại một truyền thuyết sai lệch",
      "Để khẳng định vẻ đẹp toàn vẹn của sông Hương: đằng sau nét dịu dàng, trầm mặc là một cội nguồn giàu nội lực, phóng khoáng và mạnh mẽ",
      "Vì sông Hương ở Huế không có gì để viết"
    ],
    "correctIndex": 2,
    "hint": "Khám phá chiều sâu tính cách ẩn giấu của dòng sông cũng như tâm hồn con người Huế.",
    "explanation": "Cách tiếp cận từ cội nguồn giúp lý giải bản lĩnh kiên cường tiềm ẩn sau vẻ ngoài dịu dàng của xứ Huế."
  },
  {
    "id": "L12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh với sông Đà của Nguyễn Tuân, điểm khác biệt cơ bản trong vẻ đẹp của sông Hương qua ngòi bút Hoàng Phủ Ngọc Tường là:",
    "options": [
      "Sông Đà nổi bật ở sự hung bạo dữ dội đối lập với trữ tình; còn sông Hương thiên về vẻ đẹp nữ tính, dịu dàng, trầm mặc, thấm đẫm chiều sâu văn hóa và lịch sử cố đô",
      "Sông Đà chảy qua thành phố Huế",
      "Hoàng Phủ Ngọc Tường không dùng biện pháp tu từ",
      "Sông Hương hung bạo hơn sông Đà gấp nhiều lần"
    ],
    "correctIndex": 0,
    "hint": "Hai kiệt tác viết về hai dòng sông ở hai miền đất nước với phong cách riêng biệt.",
    "explanation": "Nếu Nguyễn Tuân góc cạnh, tài hoa uyên bác thì Hoàng Phủ Ngọc Tường hướng nội, tinh tế, đằm thắm chất thơ."
  },
  {
    "id": "L12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu văn nào thể hiện sự uyên bác về địa lí – văn hóa của Hoàng Phủ Ngọc Tường khi viết về sông Hương?",
    "options": [
      "Chỉ kể chuyện cười dân gian",
      "Không nhắc đến bất kỳ địa danh nào của Huế",
      "Nắm chắc từng khúc quanh địa danh (ngã ba Tuần, Hòn Chén, Ngọc Trản, Nguyệt Biều, Lương Quán...), kiến thức hội họa lập thể, âm nhạc và lịch sử",
      "Chỉ dùng những câu ngắn 3–4 chữ đơn giản"
    ],
    "correctIndex": 2,
    "hint": "Chất trí tuệ kết hợp chất trữ tình mê đắm.",
    "explanation": "Vốn tri thức sâu rộng về Huế làm cho từng con chữ trong bài bút ký trở nên có hồn và thuyết phục."
  },
  {
    "id": "L12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương nơi thượng nguồn và đồng bằng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thể loại 'bút ký' của 'Ai đã đặt tên cho dòng sông?' có đặc trưng gì?",
    "options": [
      "Là văn bản hành chính công vụ",
      "Là kịch bản sân khấu",
      "Là truyện ngắn hư cấu hoàn toàn không có địa danh thật",
      "Ghi chép sự thật về cảnh vật, con người, lịch sử kết hợp với suy tưởng triết lý sâu sắc và cảm xúc trữ tình nồng nàn của tác giả"
    ],
    "correctIndex": 3,
    "hint": "Bám sát hiện thực khách quan nhưng thấm đẫm cái tôi trữ tình trí tuệ.",
    "explanation": "Bút ký Hoàng Phủ Ngọc Tường giàu chất thơ và chiều sâu văn hóa."
  },
  {
    "id": "L12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi chảy vào giữa lòng thành phố Huế, sông Hương được Hoàng Phủ Ngọc Tường so sánh với điều gì trong âm nhạc?",
    "options": [
      "'Như tiếng trống trận thúc quân'",
      "'Như tiếng còi tàu hỏa'",
      "'Như một bản nhạc rock sôi động ồn ào'",
      "'Như một điệu slow tình cảm dành riêng cho Huế' (chảy rất chậm, thực chậm, cơ hồ chỉ còn là mặt hồ yên tĩnh)"
    ],
    "correctIndex": 3,
    "hint": "Nhịp điệu chậm rãi, êm đềm lưu luyến bên cây cầu Tràng Tiền và những hàng cây xanh.",
    "explanation": "Tác giả lý giải độ chậm của dòng chảy bằng hai chi tiết: những chi lưu tỏa đi khắp phố thị và hai hòn đảo nhỏ trên sông."
  },
  {
    "id": "L12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi rời thành phố Huế ra hướng biển, sông Hương đột ngột rẽ ngoặt ở góc phố Bao Vinh khiến tác giả liên tưởng đến điều gì?",
    "options": [
      "Sự cản trở của tàu thuyền đánh cá",
      "Sự vô tình bỏ đi không ngoái lại",
      "'Như một nỗi vương vấn, cả một chút lẳng lơ kín đáo của tình yêu' – giống nàng Kiều chí tình quay lại tìm Kim Trọng",
      "Sự thay đổi dòng chảy do động đất"
    ],
    "correctIndex": 2,
    "hint": "Liên tưởng vô cùng lãng mạn và tinh tế về khúc quanh ôm lấy thị trấn cổ Bao Vinh.",
    "explanation": "Sông Hương như người tình lưu luyến chẳng muốn rời xa thành phố thân yêu."
  },
  {
    "id": "L12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Hoàng Phủ Ngọc Tường khẳng định: 'Sông Hương là dòng sông của âm nhạc'?",
    "options": [
      "Vì trên sông đặt nhiều loa phát thanh",
      "Vì các nhạc sĩ chỉ sống trên thuyền",
      "Vì nước sông chảy phát ra tiếng đàn piano",
      "Vì toàn bộ nền âm nhạc cổ điển Huế (nhã nhạc cung đình, ca Huế, điệu hò...) đã được sinh thành trên mặt nước dòng sông này"
    ],
    "correctIndex": 3,
    "hint": "Nhắc đến kỷ niệm Nguyễn Du từng nghe tiếng ca Huế trên sông Hương để viết nên những câu thơ Truyện Kiều.",
    "explanation": "Sông Hương nuôi dưỡng tâm hồn nghệ thuật và âm nhạc bác học lẫn dân gian của xứ Huế."
  },
  {
    "id": "L12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong chiều sâu lịch sử, sông Hương được tác giả nhìn nhận là dòng sông như thế nào?",
    "options": [
      "Là dòng sông anh hùng, chứng nhân lịch sử của nhiều chiến công oanh liệt từ thời Vua Hùng, Đại Việt, Quang Trung đến hai cuộc kháng chiến chống Pháp – Mỹ",
      "Là dòng sông chưa từng trải qua chiến tranh",
      "Là dòng sông mới hình thành gần đây",
      "Là dòng sông chỉ gắn với các bài thơ tình"
    ],
    "correctIndex": 0,
    "hint": "'Dòng sông của những bản hùng ca ghi dấu máu xương dân tộc'.",
    "explanation": "Khi Tổ quốc lâm nguy, dòng sông dịu dàng ấy tự hiến mình làm chiến công oanh liệt."
  },
  {
    "id": "L12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lĩnh vực thi ca, câu nhận xét 'Có một dòng thi ca về sông Hương... dòng sông ấy không bao giờ tự lặp lại mình trong cảm hứng của các nghệ sĩ' có nghĩa là:",
    "options": [
      "Mỗi nhà thơ (Tản Đà, Cao Bá Quát, Bà Huyện Thanh Quan, Tố Hữu, Thu Bồn...) đều tìm thấy ở sông Hương một vẻ đẹp riêng mới mẻ không trùng lặp",
      "Không ai có thể làm thơ hay về Huế",
      "Các nhà thơ không thích viết về sông Hương",
      "Sông Hương chỉ có một vẻ đẹp đơn điệu"
    ],
    "correctIndex": 0,
    "hint": "'Từ xanh biếc thường ngày, nó bỗng thay màu thực bất ngờ, dòng sông trắng lá cây xanh trong cái nhìn tinh khôi của Tản Đà...'.",
    "explanation": "Sông Hương là nguồn cảm hứng bất tận, đa dạng cho thi ca Việt Nam qua nhiều thế kỷ."
  },
  {
    "id": "L12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải thích cho nhan đề 'Ai đã đặt tên cho dòng sông?', huyền thoại dân gian ở làng Thành Trung kể rằng tên 'Sông Hương' bắt nguồn từ đâu?",
    "options": [
      "Do tên một loại gỗ quý",
      "Do trên sông có nhiều nhà máy nước hoa",
      "Vì yêu quý con sông xinh đẹp, nhân dân hai bờ đã nấu nước của trăm loài hoa đổ xuống dòng sông cho làn nước thơm tho mãi mãi",
      "Do một vị vua nước ngoài đặt tên"
    ],
    "correctIndex": 2,
    "hint": "Huyền thoại đậm chất thơ ca ngợi tấm lòng thủy chung, trân trọng cái Đẹp của nhân dân xứ Huế.",
    "explanation": "Nhan đề mang hình thức câu hỏi tu từ khơi gợi tình yêu và sự trân trọng đối với cội nguồn văn hóa."
  },
  {
    "id": "L12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh 'trăm nghìn ánh hoa đăng bồng bềnh vào những đêm hội rằm tháng Bảy từ điện Hòn Chén trôi về' trên sông Hương gợi nét văn hóa gì?",
    "options": [
      "Hoạt động đánh bắt cá ban đêm",
      "Cảnh đèn đường đô thị hiện đại",
      "Sự lãng phí tài nguyên",
      "Nét đẹp tâm linh, lễ hội truyền thống đầy huyền ảo, thơ mộng gắn bó với đời sống tinh thần người dân Huế"
    ],
    "correctIndex": 3,
    "hint": "Sông Hương như một dải ngân hà lung linh ánh nến.",
    "explanation": "Lễ hội hoa đăng hòa quyện vẻ đẹp thiên nhiên với chiều sâu văn hóa tâm linh cố đô."
  },
  {
    "id": "L12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét về người dân Huế qua cách ví von: 'người Huế dịu dàng nhưng cũng rất kiên cường, có lúc bỗng bừng lên sức mạnh phi thường', tác giả đã liên hệ với đặc điểm nào của sông Hương?",
    "options": [
      "Liên hệ với bản chất sông Hương: bình thường êm đềm, chậm rãi nhưng khi cần lại mãnh liệt như bản trường ca rừng già và anh dũng trong lịch sử",
      "Cho rằng người Huế thụ động, yếu đuối",
      "Không có sự liên hệ nào giữa sông Hương và con người Huế",
      "Chỉ dựa vào lời đồn đại"
    ],
    "correctIndex": 0,
    "hint": "Dòng sông là tấm gương phản chiếu tâm hồn và tính cách con người xứ Huế.",
    "explanation": "Viết về sông Hương cũng chính là ca ngợi vẻ đẹp văn hóa và khí phách con người Huế."
  },
  {
    "id": "L12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặc sắc nổi bật trong ngôn ngữ văn xuôi của Hoàng Phủ Ngọc Tường ở tác phẩm này là:",
    "options": [
      "Câu văn dài giàu nhịp điệu, giàu chất thơ, uyển chuyển như dòng sông; kết hợp hài hòa chất trí tuệ và chất trữ tình đắm say",
      "Không dùng bất kỳ phép so sánh hay nhân hóa nào",
      "Câu văn ngắn cộc lốc, khô khan",
      "Sử dụng nhiều khẩu ngữ suồng sã"
    ],
    "correctIndex": 0,
    "hint": "Phong cách văn xuôi hướng nội, mê đắm và tinh tế.",
    "explanation": "Ngôn ngữ giàu nhạc tính và hình ảnh tạo nên sức quyến rũ khó cưỡng của trang viết."
  },
  {
    "id": "L12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bút ký \"Ai đã đặt tên cho dòng sông?\" (Hoàng Phủ Ngọc Tường): Sông Hương trong lòng thành phố Huế cổ kính",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thông điệp sâu sắc nhất mà Hoàng Phủ Ngọc Tường gửi gắm qua bài bút ký 'Ai đã đặt tên cho dòng sông?' là:",
    "options": [
      "Chỉ giới thiệu một địa điểm du lịch giải trí",
      "Tình yêu quê hương đất nước sâu nặng, niềm tự hào về di sản văn hóa – lịch sử dân tộc và ý thức gìn giữ vẻ đẹp thiên nhiên xứ sở",
      "Khuyên mọi người rời bỏ cố đô",
      "Kêu gọi xây dựng thật nhiều nhà máy công nghiệp ven sông Hương"
    ],
    "correctIndex": 1,
    "hint": "Khơi dậy tình yêu và trách nhiệm với di sản văn hóa quê hương.",
    "explanation": "Tác phẩm là khúc ca bất hủ về dòng sông Hương và tâm hồn Việt Nam."
  },
  {
    "id": "L12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biểu hiện nào sau đây là chuẩn mực của 'sự trong sáng của tiếng Việt'?",
    "options": [
      "Sử dụng từ ngữ đúng nghĩa, đúng ngữ pháp, phù hợp phong cách và hoàn cảnh giao tiếp, tránh lạm dụng tiếng nước ngoài bừa bãi",
      "Dùng từ ngữ thô tục, thiếu văn hóa",
      "Viết tắt theo ngôn ngữ tin nhắn trong bài thi",
      "Pha trộn tiếng Anh vào mọi câu nói tiếng Việt dù đã có từ thuần Việt tương đương"
    ],
    "correctIndex": 0,
    "hint": "Chuẩn mực, giàu đẹp, văn hóa và lịch sự trong lời nói, chữ viết.",
    "explanation": "Giữ gìn sự trong sáng của tiếng Việt là nói và viết đúng chuẩn, có văn hóa và phát huy vẻ đẹp ngôn ngữ dân tộc."
  },
  {
    "id": "L12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu văn: 'Qua tác phẩm Vợ nhặt đã phản ánh chân thực nạn đói năm 1945' mắc lỗi ngữ pháp nào?",
    "options": [
      "Lỗi thiếu chủ ngữ (vì 'Qua tác phẩm Vợ nhặt' là trạng ngữ mở đầu bằng giới từ 'Qua')",
      "Câu hoàn toàn đúng ngữ pháp",
      "Lỗi sai chính tả",
      "Lỗi thiếu vị ngữ"
    ],
    "correctIndex": 0,
    "hint": "Cách sửa: bỏ từ 'Qua' (Tác phẩm Vợ nhặt đã phản ánh...) hoặc thêm chủ ngữ (Qua tác phẩm Vợ nhặt, Kim Lân đã phản ánh...).",
    "explanation": "Đây là lỗi ngữ pháp phổ biến nhất trong bài văn của học sinh THPT."
  },
  {
    "id": "L12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu: 'Kim Lân, nhà văn gắn bó sâu sắc với nông thôn và người nông dân Việt Nam.' mắc lỗi gì?",
    "options": [
      "Lỗi sai logic",
      "Lỗi thiếu vị ngữ (chỉ có chủ ngữ 'Kim Lân' và thành phần phụ chú giải thích)",
      "Lỗi lặp từ",
      "Lỗi thiếu chủ ngữ"
    ],
    "correctIndex": 1,
    "hint": "Cụm sau dấu phẩy chỉ là phần giải thích cho 'Kim Lân', chưa có động từ/tính từ làm vị ngữ chính.",
    "explanation": "Cách sửa: thay dấu phẩy bằng chữ 'là' ('Kim Lân là nhà văn...') hoặc thêm vị ngữ ở cuối câu."
  },
  {
    "id": "L12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu: 'Anh ấy là một người rất khiêm tốn, giản dị và không bao giờ khoe khoang tự hào về bản thân', từ nào bị dùng sai nghĩa hoặc thiếu chính xác?",
    "options": [
      "Từ 'khoe khoang'",
      "Từ 'khiêm tốn'",
      "Từ 'tự hào' (vì 'tự hào' mang nghĩa tích cực, ở đây phải dùng 'tự kiêu' hoặc 'tự phụ')",
      "Từ 'giản dị'"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt 'tự hào' (tích cực) với 'tự cao/tự phụ' (tiêu cực).",
    "explanation": "Dùng sai sắc thái nghĩa của từ là lỗi dùng từ phổ biến cần tránh."
  },
  {
    "id": "L12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu: 'Cô ấy có một gương mặt rất sáng lạn và nụ cười tươi tắn' mắc lỗi dùng từ nào?",
    "options": [
      "Dùng sai từ 'tươi tắn'",
      "Dùng sai từ 'gương mặt'",
      "Dùng sai từ 'nụ cười'",
      "Dùng sai từ 'sáng lạn' (vốn chỉ dùng cho tương lai, tiền đồ) thay cho 'sáng sủa' hoặc 'rạng rỡ'"
    ],
    "correctIndex": 3,
    "hint": "Lỗi dùng từ gần âm nhưng sai kết hợp ngữ nghĩa.",
    "explanation": "Nói 'tương lai xán lạn / sáng lạn', không nói 'gương mặt sáng lạn'."
  },
  {
    "id": "L12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu: 'Bởi vì trời mưa to nên đường rất trơn trượt, và vì thế cho nên chúng tôi phải đi chậm lại' mắc lỗi gì?",
    "options": [
      "Lỗi thiếu dấu câu",
      "Lỗi thừa từ, rườm rà, trùng lặp quan hệ từ ('vì thế cho nên')",
      "Lỗi sai chính tả",
      "Lỗi thiếu chủ ngữ"
    ],
    "correctIndex": 1,
    "hint": "Cần viết ngắn gọn, súc tích: 'Vì trời mưa to nên đường trơn trượt, chúng tôi phải đi chậm lại'.",
    "explanation": "Lặp quan hệ từ gây nặng nề, rườm rà cho câu văn."
  },
  {
    "id": "L12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu: 'Chị Dậu rất thương chồng con, nhưng chị lại là người phụ nữ nông dân nghèo khổ' mắc lỗi gì?",
    "options": [
      "Lỗi thiếu vị ngữ",
      "Lỗi sai dấu chấm câu",
      "Lỗi sai logic ngữ nghĩa (hai vế dùng quan hệ từ tương phản 'nhưng' không đối lập nhau về mặt ý nghĩa)",
      "Lỗi thiếu chủ ngữ"
    ],
    "correctIndex": 2,
    "hint": "Thương chồng con và nghèo khổ không phải hai tính chất đối lập để nối bằng 'nhưng'.",
    "explanation": "Quan hệ từ phải phản ánh đúng mối quan hệ logic giữa các vế câu."
  },
  {
    "id": "L12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trường hợp nào sau đây chấp nhận việc sử dụng từ mượn tiếng nước ngoài mà không làm mất đi sự trong sáng của tiếng Việt?",
    "options": [
      "Khi viết sai chính tả tiếng Việt để tạo sự khác biệt",
      "Khi chen các từ tiếng Anh thông dụng như 'sorry', 'happy', 'meeting' tùy tiện vào văn bản tiếng Việt trang trọng",
      "Khi dùng từ lóng khó hiểu trong bài thi",
      "Khi dùng các thuật ngữ khoa học, công nghệ quốc tế chưa có từ thuần Việt tương đương (như Internet, AI, chip bán dẫn, email)"
    ],
    "correctIndex": 3,
    "hint": "Tiếng Việt luôn cởi mở tiếp thu tinh hoa nhân loại một cách có chọn lọc.",
    "explanation": "Chỉ dùng từ mượn khi thực sự cần thiết về mặt thuật ngữ chuyên môn, tránh lạm dụng phô trương."
  },
  {
    "id": "L12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu: 'Nam Cao đã sáng tác ra những tác phẩm văn học có giá trị nhân đạo sâu sắc như Chí Phèo, Lão Hạc, Đời thừa, v.v...' mắc lỗi nào nếu xét về chuẩn mực văn bản?",
    "options": [
      "Dùng thừa 'v.v...' sau chữ 'như' (khi đã liệt kê ví dụ tiêu biểu bằng 'như' hoặc kết thúc bằng '...')",
      "Lỗi dùng sai từ 'nhân đạo'",
      "Lỗi thiếu chủ ngữ",
      "Lỗi sai tên tác giả"
    ],
    "correctIndex": 0,
    "hint": "Tránh kết hợp vừa 'như' vừa 'v.v.' hoặc vừa 'v.v.' vừa dấu ba chấm '...'.",
    "explanation": "'v.v.' đã hàm ý 'còn nữa', không đi kèm dấu '...' ngay phía sau."
  },
  {
    "id": "L12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành Tiếng Việt: Giữ gìn sự trong sáng của tiếng Việt và lỗi ngữ pháp thường gặp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cách sửa chuẩn nhất cho câu sai 'Qua việc phân tích bài thơ Tây Tiến cho thấy vẻ đẹp hào hoa của người lính' là:",
    "options": [
      "Giữ nguyên câu gốc vì đã đúng",
      "'Qua việc phân tích bài thơ Tây Tiến nên cho thấy vẻ đẹp...'",
      "'Vì qua việc phân tích bài thơ Tây Tiến cho thấy...'",
      "'Việc phân tích bài thơ Tây Tiến cho thấy vẻ đẹp hào hoa của người lính.' (hoặc thêm chủ ngữ: 'Qua việc phân tích..., ta thấy...')"
    ],
    "correctIndex": 3,
    "hint": "Khôi phục chủ ngữ bị mất do chữ 'Qua'.",
    "explanation": "Bỏ 'Qua' để 'Việc phân tích bài thơ Tây Tiến' trở thành chủ ngữ chính của động từ 'cho thấy'."
  },
  {
    "id": "L12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "easy",
    "question": "Theo cấu trúc đề thi Ngữ văn THPT mới (từ 2025–2026), phần Đọc hiểu chiếm bao nhiêu điểm trên thang điểm 10?",
    "options": [
      "3,0 điểm",
      "2,0 điểm",
      "5,0 điểm",
      "4,0 điểm (gồm 5 câu hỏi theo các mức độ Nhận biết, Thông hiểu, Vận dụng)"
    ],
    "correctIndex": 3,
    "hint": "Đọc hiểu 4,0 điểm + Viết 6,0 điểm (2,0 điểm đoạn văn + 4,0 điểm bài văn).",
    "explanation": "Cấu trúc mới nâng tỉ trọng phần Đọc hiểu lên 4,0 điểm, đòi hỏi kỹ năng xử lý văn bản ngoài SGK thật chắc."
  },
  {
    "id": "L12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi gặp câu hỏi Nhận biết: 'Xác định thể thơ của đoạn trích trên', cách xác định nhanh và chính xác nhất là:",
    "options": [
      "Đọc lướt phần tiêu đề",
      "Đếm số tiếng trong các dòng thơ và kiểm tra cách gieo vần, ngắt nhịp (lục bát 6–8, thất ngôn 7 chữ, năm chữ, tự do nếu số tiếng không đều)",
      "Đoán theo tên tác giả",
      "Đếm số dấu chấm trong bài"
    ],
    "correctIndex": 1,
    "hint": "Nếu các dòng có số tiếng dài ngắn khác nhau không theo quy luật thì là thể thơ tự do.",
    "explanation": "Đếm số tiếng trên từng dòng là cách đơn giản và chính xác tuyệt đối."
  },
  {
    "id": "L12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi câu hỏi đọc hiểu yêu cầu: 'Theo đoạn trích, tác giả đã chỉ ra những nguyên nhân nào dẫn đến...?', thí sinh cần làm gì?",
    "options": [
      "Tự nghĩ ra nguyên nhân theo ý hiểu cá nhân",
      "Tìm và trích dẫn chính xác, đầy đủ các chi tiết/từ khóa có sẵn trong văn bản, không tự suy diễn thêm ngoài bài",
      "Chép lại toàn bộ đoạn văn từ đầu đến cuối",
      "Viết một đoạn văn bình luận dài 1 trang"
    ],
    "correctIndex": 1,
    "hint": "Cụm từ 'Theo đoạn trích / Theo tác giả' là dấu hiệu câu hỏi tìm thông tin trực tiếp trong ngữ liệu.",
    "explanation": "Trả lời trúng từ khóa trong ngữ liệu, gạch đầu dòng rõ ràng để không sót ý."
  },
  {
    "id": "L12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để trả lời câu hỏi Thông hiểu: 'Anh/chị hiểu thế nào về câu nói/câu thơ sau?', cách viết đạt điểm tối đa là:",
    "options": [
      "Giải thích nghĩa đen (nghĩa bề mặt của từ ngữ) → Giải thích nghĩa bóng/nghĩa hàm ẩn (thông điệp sâu xa mà tác giả gửi gắm)",
      "Chỉ nêu cảm xúc 'em thấy câu này rất hay'",
      "Chép lại nguyên văn câu nói đó một lần nữa",
      "Bỏ qua việc giải thích từ khóa"
    ],
    "correctIndex": 0,
    "hint": "Bóc tách từng vế, từng hình ảnh từ nghĩa trực tiếp đến nghĩa khái quát.",
    "explanation": "Trình bày rõ 2 tầng nghĩa (nghĩa trực tiếp + nghĩa sâu xa) giúp bài làm chặt chẽ và thuyết phục."
  },
  {
    "id": "L12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ngôi kể thứ nhất (xưng 'tôi') trong một đoạn trích truyện ngoài SGK có tác dụng nghệ thuật phổ biến là:",
    "options": [
      "Thay thế hoàn toàn cốt truyện",
      "Tạo tính chân thực, đáng tin cậy cho câu chuyện và giúp nhân vật bộc lộ trực tiếp thế giới nội tâm, cảm xúc cá nhân",
      "Giúp người kể biết hết suy nghĩ của tất cả mọi người cùng lúc",
      "Tạo cảm giác khách quan lạnh lùng tuyệt đối"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt ngôi thứ nhất (chân thực, giàu cảm xúc chủ quan) và ngôi thứ ba toàn tri (bao quát, khách quan).",
    "explanation": "Nắm vững tác dụng của ngôi kể và điểm nhìn giúp giải quyết tốt các câu hỏi về truyện hiện đại."
  },
  {
    "id": "L12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi câu hỏi Vận dụng yêu cầu: 'Anh/chị có đồng tình với quan điểm ... không? Vì sao?', nguyên tắc trả lời an toàn và thuyết phục nhất là:",
    "options": [
      "Chỉ viết 'Em đồng tình' rồi dừng lại",
      "Nêu rõ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần) rồi đưa ra 2–3 lí lẽ phù hợp chuẩn mực đạo đức, pháp luật và thực tế đời sống",
      "Phản đối cực đoan mọi giá trị đạo đức tốt đẹp",
      "Viết lan man sang chuyện khác"
    ],
    "correctIndex": 1,
    "hint": "Quan điểm phải rõ ràng và lí giải có tình, có lí (khoảng 4–6 dòng).",
    "explanation": "Có điểm cho việc bày tỏ thái độ rõ ràng và phần lớn điểm nằm ở lí lẽ giải thích hợp lý."
  },
  {
    "id": "L12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "hard",
    "question": "Dấu hiệu nhận biết phong cách ngôn ngữ chính luận trong một văn bản nghị luận ngoài SGK là:",
    "options": [
      "Dùng nhiều từ ngữ địa phương, khẩu ngữ hàng ngày",
      "Chỉ dùng các con số thống kê phòng thí nghiệm",
      "Viết theo thể thơ lục bát",
      "Lập luận chặt chẽ, sử dụng từ ngữ chính trị – xã hội, có luận điểm rõ ràng nhằm thuyết phục người đọc về một vấn đề tư tưởng, chính trị, đạo đức"
    ],
    "correctIndex": 3,
    "hint": "Bàn luận trực diện các vấn đề xã hội với thái độ, lập trường dứt khoát.",
    "explanation": "Nhận diện đúng loại văn bản (thơ, truyện, kí, nghị luận, thông tin) giúp định hướng cách trả lời toàn bộ phần Đọc hiểu."
  },
  {
    "id": "L12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong một văn bản truyện, chi tiết 'đắt' (chi tiết nghệ thuật tiêu biểu) thường có vai trò gì?",
    "options": [
      "Thể hiện tập trung tính cách nhân vật, bước ngoặt số phận hoặc gói ghém tư tưởng chủ đề của tác phẩm",
      "Làm chậm tiến trình câu chuyện",
      "Là chi tiết thừa thãi có thể lược bỏ",
      "Chỉ để miêu tả thời tiết cho vui"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: bát cháo hành trong 'Chí Phèo', dòng nước mắt A Phủ trong 'Vợ chồng A Phủ'.",
    "explanation": "Phân tích ý nghĩa chi tiết nghệ thuật cần gắn với số phận nhân vật và thông điệp của nhà văn."
  },
  {
    "id": "L12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi trả lời câu hỏi về 'thông điệp có ý nghĩa nhất' rút ra từ đoạn trích, bạn nên chọn thông điệp như thế nào?",
    "options": [
      "Thông điệp sát với nội dung cốt lõi của văn bản, mang ý nghĩa nhân văn tích cực, có giá trị định hướng nhận thức và hành động cho bản thân",
      "Một thông điệp tiêu cực, bi quan",
      "Một câu tục ngữ không liên quan đến đoạn trích",
      "Liệt kê 10 thông điệp nhưng không giải thích thông điệp nào"
    ],
    "correctIndex": 0,
    "hint": "Chọn 1 thông điệp đắt giá nhất + giải thích vì sao thông điệp đó ý nghĩa (3–4 câu).",
    "explanation": "Nêu rõ thông điệp (dạng câu cầu khiến hoặc khẳng định) và lí giải sâu sắc vì sao nó quan trọng."
  },
  {
    "id": "L12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Kỹ năng đọc hiểu văn bản ngoài SGK",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thời gian hợp lí nhất để hoàn thành trọn vẹn phần Đọc hiểu (4,0 điểm) trong bài thi 120 phút là:",
    "options": [
      "Khoảng 5 phút",
      "Khoảng 90 phút",
      "Khoảng 20–25 phút",
      "Khoảng 60 phút"
    ],
    "correctIndex": 2,
    "hint": "Cần chừa khoảng 90–95 phút cho phần Viết (6,0 điểm).",
    "explanation": "Phân bổ 20–25 phút cho Đọc hiểu giúp đảm bảo kịp thời gian viết đoạn văn và bài văn nghị luận."
  },
  {
    "id": "L12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đề bài yêu cầu: 'Viết đoạn văn nghị luận (khoảng 200 chữ) trình bày suy nghĩ về vai trò của lòng biết ơn trong cuộc sống'. Câu mở đoạn trực tiếp nào đạt yêu cầu?",
    "options": [
      "Trong cuộc sống có rất nhiều phẩm chất tốt đẹp như trung thực, dũng cảm, yêu thương...",
      "Tôi rất thích câu chuyện về lòng biết ơn mà cô giáo kể hôm qua.",
      "Từ xưa đến nay, ông cha ta có rất nhiều câu ca dao tục ngữ hay.",
      "Lòng biết ơn là một phẩm chất cao đẹp, giữ vai trò nền tảng trong việc nuôi dưỡng nhân cách và gắn kết con người trong xã hội."
    ],
    "correctIndex": 3,
    "hint": "Mở đoạn trực tiếp nêu đúng từ khóa 'lòng biết ơn' và 'vai trò'.",
    "explanation": "Câu chủ đề ngắn gọn, đi thẳng vào trọng tâm vấn đề cần nghị luận."
  },
  {
    "id": "L12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với đề bài về 'tác hại của thói quen trì hoãn ở người trẻ', phần trọng tâm của đoạn văn cần tập trung vào nội dung nào?",
    "options": [
      "Phân tích những hậu quả cụ thể của sự trì hoãn (lãng phí thời gian, bỏ lỡ cơ hội, suy giảm năng lực và niềm tin) kèm dẫn chứng thực tế",
      "Ca ngợi lợi ích của việc ngủ nướng",
      "Kể lại toàn bộ câu chuyện Rùa và Thỏ dài 15 dòng",
      "Chỉ giải thích khái niệm thời gian là gì"
    ],
    "correctIndex": 0,
    "hint": "Đề hỏi 'tác hại' thì phải xoáy sâu phân tích tác hại ở nhiều phương diện (bản thân, công việc, tương lai).",
    "explanation": "Trả lời trúng trọng tâm câu hỏi giúp bài viết đạt điểm tối đa phần triển khai."
  },
  {
    "id": "L12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cách đưa dẫn chứng nào sau đây giúp đoạn văn 200 chữ vừa gọn vừa thuyết phục?",
    "options": [
      "Chọn 1 dẫn chứng tiêu biểu, mới mẻ, giàu sức nặng và phân tích ngắn gọn trong 2–3 câu gắn với luận điểm",
      "Liệt kê 7–8 cái tên liên tiếp mà không nói rõ họ làm gì",
      "Dùng dẫn chứng không có thật do tự nghĩ ra",
      "Không cần dẫn chứng nào"
    ],
    "correctIndex": 0,
    "hint": "Chất lượng hơn số lượng – 1 dẫn chứng phân tích sâu tốt hơn 5 dẫn chứng liệt kê suông.",
    "explanation": "Nêu dẫn chứng chính xác kèm lời bình súc tích làm sáng rõ vấn đề nghị luận."
  },
  {
    "id": "L12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với đề bài mang tính hiện đại như 'Tuổi trẻ và cách ứng xử văn minh trên không gian mạng', giải pháp nào nên được nhấn mạnh?",
    "options": [
      "Khuyên mọi người đập bỏ điện thoại không dùng Internet nữa",
      "Tỉnh táo chọn lọc thông tin, tôn trọng sự khác biệt, nói không với bạo lực ngôn từ và lan tỏa giá trị tích cực",
      "Chia sẻ mọi tin đồn chưa kiểm chứng",
      "Tự do bình luận xúc phạm người khác vì là tài khoản ẩn danh"
    ],
    "correctIndex": 1,
    "hint": "Gắn với kỹ năng công dân số có trách nhiệm.",
    "explanation": "Lập luận sát với đời sống giới trẻ hiện đại sẽ tạo ấn tượng tốt với người chấm."
  },
  {
    "id": "L12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong cấu trúc đề thi mới, đoạn văn 200 chữ có thể yêu cầu nghị luận xã hội hoặc nghị luận văn học (phân tích một khía cạnh của đoạn trích đọc hiểu). Nếu gặp đoạn văn nghị luận văn học 200 chữ, ta cần lưu ý gì?",
    "options": [
      "Kể tiểu sử nhà văn dài 15 dòng",
      "Bỏ qua ngữ liệu và viết về một tác phẩm khác",
      "Chỉ chép lại đoạn thơ đó",
      "Bám sát ngữ liệu đọc hiểu, chỉ ra và phân tích cả đặc sắc nội dung lẫn nghệ thuật của khía cạnh đề yêu cầu"
    ],
    "correctIndex": 3,
    "hint": "Kết hợp nhuần nhuyễn giữa phân tích tín hiệu nghệ thuật (từ ngữ, hình ảnh, tu từ) và ý nghĩa nội dung.",
    "explanation": "Đoạn văn NLVH 200 chữ yêu cầu viết cô đọng, trúng đích và có dẫn chứng trích từ ngữ liệu."
  },
  {
    "id": "L12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để tạo 'tính sáng tạo' (0,25–0,5 điểm) trong đoạn văn 200 chữ, học sinh có thể áp dụng cách nào?",
    "options": [
      "Mở/kết đoạn ấn tượng, dùng từ ngữ tinh tế giàu hình ảnh, có góc nhìn phản đề sắc sảo hoặc liên hệ thực tế sâu sắc",
      "Dùng mực nhiều màu sắc khác nhau",
      "Bịa ra một câu danh ngôn của người nổi tiếng",
      "Viết chữ thật to để tốn nhiều giấy"
    ],
    "correctIndex": 0,
    "hint": "Sáng tạo nằm ở chiều sâu tư duy và cách diễn đạt mới mẻ, có cảm xúc.",
    "explanation": "Sự sâu sắc trong lập luận và ngôn từ giàu sức gợi chính là điểm cộng sáng tạo."
  },
  {
    "id": "L12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi bàn luận về 'ý nghĩa của sự thất bại', góc nhìn phản đề hợp lí nhất là:",
    "options": [
      "Người thất bại là người vô dụng",
      "Thất bại chỉ có ý nghĩa khi ta biết rút ra bài học để đứng dậy; ngược lại, nếu nản chí buông xuôi hoặc lặp lại sai lầm cũ thì thất bại chỉ là sự lãng phí",
      "Thành công không cần nỗ lực",
      "Thất bại lúc nào cũng tốt nên cứ cố tình làm hỏng mọi việc"
    ],
    "correctIndex": 1,
    "hint": "Nhìn nhận hai mặt của vấn đề để lập luận không bị một chiều.",
    "explanation": "Phản đề sắc sảo nâng cao trình độ tư duy phản biện của người viết."
  },
  {
    "id": "L12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Các từ chuyển ý mượt mà giữa các phần trong đoạn văn 200 chữ gồm:",
    "options": [
      "À mà quên..., Nhân tiện...",
      "Thứ nhất là..., Hai là..., Ba là..., Hết.",
      "Nói tóm lại là..., Nói chung là...",
      "Trước hết, Bên cạnh đó, Không chỉ vậy, Tuy nhiên, Chính vì thế..."
    ],
    "correctIndex": 3,
    "hint": "Liên kết câu mượt mà giúp đoạn văn trôi chảy, logic.",
    "explanation": "Sử dụng linh hoạt các phép nối, phép thế giúp đoạn văn đạt tính liên kết cao."
  },
  {
    "id": "L12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thời gian tối ưu để viết xong đoạn văn 200 chữ (2,0 điểm) trong phòng thi là:",
    "options": [
      "Khoảng 5 phút",
      "Khoảng 60 phút",
      "Khoảng 20–25 phút",
      "Khoảng 80 phút"
    ],
    "correctIndex": 2,
    "hint": "Dành phần thời gian lớn nhất (khoảng 60–70 phút) cho bài văn 4,0 điểm.",
    "explanation": "Quản lý thời gian chặt chẽ giúp không bị thiếu giờ ở câu cuối."
  },
  {
    "id": "L12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu đề bài cho một câu danh ngôn (ví dụ: 'Đừng cố gắng trở thành người thành công, hãy cố gắng trở thành người có giá trị' – Albert Einstein), bước đầu tiên trong đoạn văn cần làm là:",
    "options": [
      "Bỏ qua câu danh ngôn, viết về chủ đề khác",
      "Phê phán tác giả câu danh ngôn",
      "Chép lại câu danh ngôn 3 lần",
      "Giải thích ngắn gọn ý nghĩa của câu danh ngôn (thế nào là 'người thành công' và 'người có giá trị') rồi đi vào bàn luận"
    ],
    "correctIndex": 3,
    "hint": "Giải mã từ khóa ẩn dụ/khái niệm trong câu trích dẫn.",
    "explanation": "Giải thích đúng thông điệp câu nói là chìa khóa để triển khai đúng hướng."
  },
  {
    "id": "L12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một bài văn nghị luận văn học hoàn chỉnh luôn phải đảm bảo bố cục mấy phần?",
    "options": [
      "Chỉ liệt kê gạch đầu dòng",
      "3 phần rõ ràng: Mở bài, Thân bài (chia nhiều đoạn theo luận điểm), Kết bài",
      "1 đoạn văn duy nhất",
      "2 phần: Mở bài và Kết bài"
    ],
    "correctIndex": 1,
    "hint": "Đảm bảo kết cấu bài văn nghị luận 600 chữ (4,0 điểm).",
    "explanation": "Bố cục 3 phần rõ ràng, thân bài tách đoạn hợp lí là tiêu chuẩn bắt buộc."
  },
  {
    "id": "L12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài văn nghị luận so sánh hai đoạn trích/tác phẩm văn học, cấu trúc thân bài mạch lạc nhất thường đi theo trình tự nào?",
    "options": [
      "Giới thiệu khái quát 2 đối tượng → Phân tích đối tượng 1 → Phân tích đối tượng 2 → So sánh điểm giống, điểm khác và lí giải nguyên nhân sự giống/khác đó",
      "Viết lẫn lộn hai tác phẩm không theo trật tự nào",
      "Chỉ chép lại tiểu sử hai tác giả",
      "Chỉ phân tích tác phẩm 1 rồi kết bài"
    ],
    "correctIndex": 0,
    "hint": "Phân tích từng đối tượng làm nền rồi mới đối chiếu điểm tương đồng và khác biệt.",
    "explanation": "Lộ trình 'Phân tích từng đối tượng → So sánh tương đồng & khác biệt → Lí giải' giúp bài viết cực kỳ khoa học."
  },
  {
    "id": "L12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi lí giải nguyên nhân tạo nên sự KHÁC BIỆT giữa hai tác phẩm cùng viết về một đề tài, ta nên dựa vào các yếu tố nào?",
    "options": [
      "Do ngẫu nhiên không có nguyên nhân",
      "Do số lượng trang giấy khác nhau",
      "Bối cảnh lịch sử – xã hội khác nhau, phong cách nghệ thuật riêng của mỗi tác giả và đặc trưng thể loại",
      "Do hai tác giả sống ở hai tỉnh khác nhau"
    ],
    "correctIndex": 2,
    "hint": "Văn học là tấm gương phản ánh thời đại và mang dấu ấn cá tính sáng tạo của nhà văn.",
    "explanation": "Lí giải từ hoàn cảnh ra đời và phong cách nghệ thuật giúp bài so sánh đạt chiều sâu lý luận."
  },
  {
    "id": "L12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong phần phân tích tác phẩm truyện ngắn ngoài SGK, những yếu tố nghệ thuật nào cần chú ý khai thác?",
    "options": [
      "Tình huống truyện, ngôi kể – điểm nhìn, nhân vật (hành động, lời nói, nội tâm), chi tiết tiêu biểu và ngôn ngữ trần thuật",
      "Chỉ đếm số câu trong truyện",
      "Chỉ tóm tắt cốt truyện mà không bình luận",
      "Chỉ phân tích vần và nhịp như thơ"
    ],
    "correctIndex": 0,
    "hint": "Không biến bài phân tích truyện thành bài kể lại chuyện.",
    "explanation": "Cần đi từ các tín hiệu nghệ thuật tự sự để làm bật lên tư tưởng, thông điệp của nhà văn."
  },
  {
    "id": "L12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong phần phân tích một bài thơ/đoạn thơ ngoài SGK, thao tác nào là quan trọng nhất để tránh viết chung chung?",
    "options": [
      "Bám sát câu chữ, hình ảnh, thanh điệu, nhịp điệu và biện pháp tu từ trong từng khổ thơ để 'giải mã' mạch cảm xúc của nhân vật trữ tình",
      "Diễn xuôi lại toàn bộ bài thơ mà không bình giá nghệ thuật",
      "Chép nguyên cả bài thơ vào thân bài một lần",
      "Chỉ nói chung chung rằng 'bài thơ rất hay và ý nghĩa'"
    ],
    "correctIndex": 0,
    "hint": "Phân tích thơ là 'nương theo con chữ mà tìm ra hồn thơ'.",
    "explanation": "Bình giảng từ từ ngữ, hình ảnh, tu từ cụ thể giúp bài viết thuyết phục và có hồn."
  },
  {
    "id": "L12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Luận điểm 'đánh giá, mở rộng' ở cuối thân bài nghị luận văn học có vai trò gì?",
    "options": [
      "Tóm tắt lại cốt truyện một lần nữa",
      "Kể tên các giải thưởng của học sinh",
      "Thay thế cho Kết bài",
      "Khái quát giá trị tư tưởng – nghệ thuật của tác phẩm, khẳng định đóng góp riêng của tác giả đối với dòng văn học và liên hệ với một tác phẩm cùng đề tài"
    ],
    "correctIndex": 3,
    "hint": "Đây là đoạn nâng tầm bài viết lên mức 8,5–9+.",
    "explanation": "Đoạn đánh giá – mở rộng chứng tỏ năng lực cảm thụ và vốn kiến thức văn học phong phú của thí sinh."
  },
  {
    "id": "L12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi liên hệ mở rộng với một câu lý luận văn học ngắn gọn (như nhận định về thiên chức nhà văn hoặc sức sống của thơ ca), cần lưu ý gì?",
    "options": [
      "Đặt câu lý luận ở ngay giữa phần tóm tắt",
      "Nhét thật nhiều câu lý luận dài dòng không liên quan đến đề bài",
      "Tự bịa tên tác giả cho câu nói",
      "Trích dẫn chính xác câu nói/tác giả và phân tích kết nối tự nhiên với tác phẩm đang làm, tránh ghép gượng gạo"
    ],
    "correctIndex": 3,
    "hint": "Lý luận văn học chỉ phát huy tác dụng khi soi chiếu làm sáng rõ tác phẩm.",
    "explanation": "Ví dụ: ý kiến của Nam Cao 'Văn chương không cần đến những người thợ khéo tay...' rất hợp khi bàn về tính sáng tạo."
  },
  {
    "id": "L12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Lỗi 'diễn xuôi thơ' trong bài nghị luận văn học là gì và cách khắc phục ra sao?",
    "options": [
      "Là đọc thuộc lòng bài thơ",
      "Là chia thân bài thành nhiều đoạn",
      "Là trích dẫn câu thơ vào bài viết",
      "Là chỉ dịch lại ý thơ bằng văn xuôi mà không chỉ ra cái hay của từ ngữ, nhịp điệu, tu từ; khắc phục bằng cách luôn đặt câu hỏi 'tại sao tác giả dùng từ/hình ảnh này?'"
    ],
    "correctIndex": 3,
    "hint": "Phải phân tích nghệ thuật song song với nội dung.",
    "explanation": "Luôn gọi tên tín hiệu nghệ thuật (điệp từ, ẩn dụ, thanh điệu...) rồi mới suy ra giá trị biểu cảm."
  },
  {
    "id": "L12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi đề bài ra một bài văn nghị luận xã hội 600 chữ (4,0 điểm) theo cấu trúc đề mới (khi câu 2 điểm là NLVH), ta cần triển khai thân bài như thế nào?",
    "options": [
      "Bỏ qua phần giải pháp và phản đề",
      "Triển khai hệ thống luận điểm rõ ràng: Giải thích → Phân tích thực trạng/nguyên nhân hoặc ý nghĩa (2–3 luận điểm tách đoạn) → Dẫn chứng đa dạng → Phản đề/Đối thoại → Giải pháp & Bài học",
      "Viết thành 1 đoạn văn ngắn 15 dòng",
      "Chỉ kể 1 câu chuyện cá nhân từ đầu đến cuối"
    ],
    "correctIndex": 1,
    "hint": "Trong cấu trúc đề 2025–2026, bài văn 4,0 điểm có thể hoán đổi giữa NLVH và NLXH.",
    "explanation": "Dù là NLVH hay NLXH ở câu 4 điểm, đều cần lập luận nhiều đoạn mạch lạc, sâu sắc với độ dài khoảng 600 chữ."
  },
  {
    "id": "L12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Viết bài văn nghị luận văn học so sánh, mở rộng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Dung lượng và thời gian hợp lí cho bài văn 4,0 điểm (khoảng 600 chữ) trong kỳ thi 120 phút là:",
    "options": [
      "Khoảng 10 trang giấy trong 110 phút",
      "Khoảng 2,5 đến 3,5 trang giấy thi trong thời gian 60–70 phút",
      "Khoảng nửa trang giấy trong 10 phút",
      "Chỉ viết 10 dòng"
    ],
    "correctIndex": 1,
    "hint": "Đảm bảo đủ ý sâu sắc nhưng vẫn kịp thời gian rà soát toàn bài.",
    "explanation": "Viết khoảng 600–800 chữ trong 65 phút là nhịp độ tối ưu."
  },
  {
    "id": "L12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc câu thơ: 'Dưới trăng quyên đã gọi hè / Đầu tường lửa lựu lập lòe đơm bông' (Nguyễn Du). Từ 'lửa lựu' sử dụng biện pháp tu từ nào?",
    "options": [
      "Ẩn dụ (ví hoa lựu đỏ rực như ngọn lửa mùa hè)",
      "Chơi chữ",
      "Nói giảm nói tránh",
      "Hoán dụ"
    ],
    "correctIndex": 0,
    "hint": "Sự tương đồng về màu sắc đỏ rực và sức sống bừng nở.",
    "explanation": "'Lửa lựu' là ẩn dụ gợi sắc đỏ chói chang của hoa lựu đang nở rộ."
  },
  {
    "id": "L12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác giả của đoạn trích 'Đất Nước' (trích trường ca 'Mặt đường khát vọng') là ai?",
    "options": [
      "Quang Dũng",
      "Nguyễn Khoa Điềm",
      "Hoàng Phủ Ngọc Tường",
      "Tố Hữu"
    ],
    "correctIndex": 1,
    "hint": "Nhà thơ trưởng thành trong kháng chiến chống Mỹ ở chiến khu Trị – Thiên.",
    "explanation": "Nguyễn Khoa Điềm viết trường ca 'Mặt đường khát vọng' năm 1971."
  },
  {
    "id": "L12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong 'Vợ chồng A Phủ', chi tiết nào đánh dấu bước chuyển biến từ cam chịu sang hành động phản kháng quyết liệt của Mị?",
    "options": [
      "Mị vào buồng nằm im sau lễ trình ma",
      "Mị ngồi quay sợi gai bên tảng đá",
      "Mị cầm dao cắt dây mây cởi trói cho A Phủ rồi chạy theo A Phủ thoát khỏi Hồng Ngài",
      "Mị nghe bố nói về món nợ truyền kiếp"
    ],
    "correctIndex": 2,
    "hint": "Hành động diễn ra trong đêm đông bên bếp lửa nhà thống lí.",
    "explanation": "Cắt dây trói cứu A Phủ là đỉnh cao của quá trình hồi sinh sức sống tiềm tàng ở Mị."
  },
  {
    "id": "L12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc hai câu thơ: 'Tây Tiến đoàn binh không mọc tóc / Quân xanh màu lá dữ oai hùm'. Phép đối lập tương phản trong hai câu thơ nhằm làm nổi bật điều gì?",
    "options": [
      "Sự sợ hãi của người lính trước rừng xanh",
      "Tính cách hung dữ tàn bạo với nhân dân",
      "Vẻ ngoài tiều tụy vì sốt rét rừng nhưng nội lực tinh thần vô cùng mạnh mẽ, hiên ngang của người lính Tây Tiến",
      "Cuộc sống nhàn hạ của bộ đội"
    ],
    "correctIndex": 2,
    "hint": "Giữa 'không mọc tóc, xanh màu lá' và 'dữ oai hùm'.",
    "explanation": "Chất bi và chất tráng hòa quyện tạo nên tượng đài người chiến sĩ kiêu hùng."
  },
  {
    "id": "L12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu văn: 'Mặc dù thời tiết rất khắc nghiệt nhưng các chiến sĩ vẫn hoàn thành xuất sắc nhiệm vụ' sử dụng phép liên kết/quan hệ từ nào?",
    "options": [
      "Cặp quan hệ từ tương phản – nhượng bộ 'Mặc dù ... nhưng ...'",
      "Cặp quan hệ từ nguyên nhân – kết quả",
      "Cặp quan hệ từ điều kiện – kết quả",
      "Cặp quan hệ từ tăng tiến"
    ],
    "correctIndex": 0,
    "hint": "Hai vế có ý nghĩa đối lập nhau.",
    "explanation": "Cặp 'Mặc dù ... nhưng ...' nhấn mạnh nghị lực vượt lên hoàn cảnh khó khăn."
  },
  {
    "id": "L12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong 'Chiếc thuyền ngoài xa', vì sao bức ảnh chiếc thuyền trong sương sớm được chọn in lịch nghệ thuật lại khiến Phùng day dứt mỗi khi ngắm nhìn?",
    "options": [
      "Vì tấm ảnh chụp bị mờ nét",
      "Vì anh nhìn thấy đằng sau vẻ đẹp toàn bích ấy là hiện thực nhọc nhằn, đẫm nước mắt của người đàn bà hàng chài bước ra từ tấm ảnh",
      "Vì Phùng không thích chụp ảnh biển",
      "Vì trưởng phòng không trả tiền nhuận bút"
    ],
    "correctIndex": 1,
    "hint": "Nỗi trăn trở của người nghệ sĩ chân chính về mối quan hệ giữa Nghệ thuật và Cuộc đời.",
    "explanation": "Phùng không thể quên sự thật cuộc sống khắc nghiệt ẩn sau bức ảnh đẹp."
  },
  {
    "id": "L12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây đúng nhất về phong cách nghệ thuật của Nguyễn Tuân trong 'Người lái đò Sông Đà'?",
    "options": [
      "Tài hoa, uyên bác; ưa miêu tả cái phi thường, dữ dội, góc cạnh và luôn phát hiện chất nghệ sĩ ở người lao động",
      "Nhẹ nhàng, thủ thỉ, thiên về tâm tình đời thường",
      "Châm biếm, đả kích thói hư tật xấu của quan lại",
      "Viết ngắn gọn, tối giản câu chữ"
    ],
    "correctIndex": 0,
    "hint": "Nguyễn Tuân luôn tìm kiếm 'cái Đẹp' ở mức độ tuyệt đỉnh.",
    "explanation": "Ngôn từ giàu sáng tạo và kiến thức uyên thâm đa ngành là dấu ấn riêng của Nguyễn Tuân."
  },
  {
    "id": "L12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong 'Việt Bắc', cặp câu 'Nhớ người mẹ nắng cháy lưng / Địu con lên rẫy bẻ từng bắp ngô' khắc họa vẻ đẹp nào?",
    "options": [
      "Sự giàu có của nông thôn miền núi",
      "Cảnh du ngoạn ngắm núi rừng mùa hạ",
      "Vẻ đẹp tần tảo, chịu thương chịu khó và tấm lòng yêu con, hi sinh thầm lặng của người mẹ Việt Bắc trong kháng chiến",
      "Nỗi buồn cô đơn"
    ],
    "correctIndex": 2,
    "hint": "Hình ảnh 'nắng cháy lưng' và 'bẻ từng bắp ngô' đầy xúc động.",
    "explanation": "Người mẹ Việt Bắc vừa lao động nuôi quân vừa chăm lo cho thế hệ tương lai."
  },
  {
    "id": "L12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu gặp đề nghị luận xã hội: 'Bàn về bản lĩnh giữ gìn bản sắc cá nhân giữa đám đông', dẫn chứng văn học nào có thể liên hệ mở rộng một cách đắt giá?",
    "options": [
      "Cảnh thiên nhiên mùa thu trong 'Việt Bắc'",
      "Nhân vật Trương Ba trong 'Hồn Trương Ba, da hàng thịt' với khát vọng 'Tôi muốn được là tôi toàn vẹn'",
      "Hình ảnh chiếc thuyền ngoài xa trong sương sớm",
      "Con sông Đà hung bạo"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ ngắn gọn vấn đề sống thật với bản chất mình.",
    "explanation": "Tư tưởng sống là chính mình trong vở kịch của Lưu Quang Vũ rất phù hợp để liên hệ."
  },
  {
    "id": "L12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Câu nào sau đây KHÔNG mắc lỗi ngữ pháp hay dùng từ?",
    "options": [
      "Bằng ngòi bút tinh tế đã giúp Kim Lân khắc họa thành công vẻ đẹp tình người.",
      "Kim Lân – nhà văn tài năng của văn học hiện đại Việt Nam với tác phẩm Vợ nhặt.",
      "Trong tác phẩm Vợ nhặt của Kim Lân đã phản ánh nạn đói.",
      "Bằng ngòi bút tinh tế, Kim Lân đã khắc họa thành công vẻ đẹp tình người trong nạn đói 1945."
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra thành phần nòng cốt Chủ ngữ – Vị ngữ của từng câu.",
    "explanation": "Câu A có đủ Trạng ngữ ('Bằng ngòi bút tinh tế'), Chủ ngữ ('Kim Lân') và Vị ngữ ('đã khắc họa...'). Ba câu còn lại đều thiếu chủ ngữ hoặc thiếu vị ngữ."
  },
  {
    "id": "L12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hình tượng trung tâm xuyên suốt bài thơ 'Sóng' của Xuân Quỳnh là:",
    "options": [
      "Hình tượng cây tre Việt Nam",
      "Hình tượng sóng và nhân vật trữ tình 'em' song hành với nhau",
      "Hình tượng người lính Tây Tiến",
      "Hình tượng con đò trên sông Đà"
    ],
    "correctIndex": 1,
    "hint": "Bài thơ của nữ sĩ Xuân Quỳnh viết về tình yêu.",
    "explanation": "'Sóng' vừa là hình tượng thiên nhiên, vừa là ẩn dụ cho tâm hồn người phụ nữ đang yêu."
  },
  {
    "id": "L12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong vở kịch 'Hồn Trương Ba, da hàng thịt', hai nhân vật thần tiên nào đã gây ra sự nhầm lẫn dẫn đến bi kịch của Trương Ba?",
    "options": [
      "Ngọc Hoàng và Thần Sét",
      "Táo Quân và Thổ Công",
      "Sơn Tinh và Thủy Tinh",
      "Nam Tào và Đế Thích"
    ],
    "correctIndex": 3,
    "hint": "Nam Tào gạch nhầm sổ sinh tử, Đế Thích sửa sai bằng cách ghép hồn – xác.",
    "explanation": "Sự tắc trách của Nam Tào và cách giải quyết tùy tiện của Đế Thích đẩy Trương Ba vào cảnh sống nhờ."
  },
  {
    "id": "L12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn thơ: 'Những đường Việt Bắc của ta / Đêm đêm rầm rập như là đất rung / Quân đi điệp điệp trùng trùng / Ánh sao đầu súng bạn cùng mũ nan' (Tố Hữu). Bút pháp chủ đạo ở đoạn thơ này là:",
    "options": [
      "Bút pháp sử thi hào hùng với âm hưởng mạnh mẽ, từ láy gợi hình ('rầm rập', 'điệp điệp trùng trùng') và hình ảnh lãng mạn ('ánh sao đầu súng')",
      "Bút pháp tối giản",
      "Bút pháp tự sự miêu tả cảnh buồn thương",
      "Bút pháp trào phúng giễu nhại"
    ],
    "correctIndex": 0,
    "hint": "Tái hiện khí thế ra quân tổng phản công chiến thắng Điện Biên Phủ.",
    "explanation": "Đoạn thơ mang âm hưởng anh hùng ca hoành tráng, tràn đầy niềm tự hào dân tộc."
  },
  {
    "id": "L12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong 'Ai đã đặt tên cho dòng sông?', chi tiết sông Hương 'uốn một cánh cung rất nhẹ sang đến Cồn Hến; đường cong ấy làm cho dòng sông mềm hẳn đi, như một tiếng 'vâng' không nói ra của tình yêu' sử dụng biện pháp tu từ nào?",
    "options": [
      "Nói quá và chơi chữ",
      "Nhân hóa và so sánh đầy chất thơ, biến khúc quanh địa lí thành cử chỉ e ấp, dịu dàng của người con gái Huế trong tình yêu",
      "Điệp ngữ vòng tròn",
      "Hoán dụ lấy bộ phận chỉ toàn thể"
    ],
    "correctIndex": 1,
    "hint": "'Như một tiếng vâng không nói ra của tình yêu'.",
    "explanation": "Hình ảnh so sánh cực kỳ tinh tế làm nổi bật nét duyên dáng, nữ tính của sông Hương."
  },
  {
    "id": "L12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chi tiết Tràng trong 'Vợ nhặt' mua thúng dầu và một cái chổi xể mới trên đường dẫn vợ về nhà mang ý nghĩa gì?",
    "options": [
      "Thể hiện Tràng rất thích dọn dẹp nhà cửa để bán nhà",
      "Thể hiện sự chu đáo, trân trọng cuộc sống mới và mong muốn sửa sang, thắp sáng tổ ấm gia đình",
      "Là thói quen mua sắm vô bổ",
      "Cho thấy Tràng không hiểu tình hình nạn đói"
    ],
    "correctIndex": 1,
    "hint": "Người đàn ông thô kệch bỗng trở nên biết lo toan cho mái ấm.",
    "explanation": "Hành động nhỏ nhưng chứa đựng khát vọng về một cuộc sống gia đình đàng hoàng, tươi sáng."
  },
  {
    "id": "L12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi viết văn bản thông tin giới thiệu một di tích lịch sử hoặc lễ hội văn hóa, yêu cầu nào KHÔNG phù hợp?",
    "options": [
      "Kết hợp hình ảnh minh họa chân thực",
      "Cung cấp thông tin chính xác về thời gian, địa điểm, nguồn gốc",
      "Tự bịa đặt thêm các nhân vật hư cấu và lời thoại tưởng tượng làm sai lệch lịch sử",
      "Sắp xếp nội dung theo trình tự logic (không gian hoặc thời gian)"
    ],
    "correctIndex": 2,
    "hint": "Văn bản thông tin đòi hỏi tính chính xác, khách quan.",
    "explanation": "Không được hư cấu làm sai lệch sự thật lịch sử – văn hóa trong văn bản thông tin."
  },
  {
    "id": "L12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về tư tưởng nghệ thuật giữa 'Chiếc thuyền ngoài xa' (Nguyễn Minh Châu) và 'Hồn Trương Ba, da hàng thịt' (Lưu Quang Vũ) là:",
    "options": [
      "Cùng sử dụng thể thơ lục bát",
      "Cùng hướng về những vấn đề thế sự – nhân sinh sâu sắc thời hậu chiến: kêu gọi cái nhìn đa chiều về con người và đấu tranh bảo vệ nhân phẩm, chống lại sự tha hóa",
      "Cùng ca ngợi vẻ đẹp của dòng sông quê hương",
      "Cùng viết về chiến trường Tây Bắc thời chống Pháp"
    ],
    "correctIndex": 1,
    "hint": "Cả hai tác phẩm đều ra đời trong giai đoạn văn học Việt Nam đổi mới (thập niên 1980).",
    "explanation": "Cả Nguyễn Minh Châu và Lưu Quang Vũ đều trăn trở sâu sắc về số phận và nhân cách con người."
  },
  {
    "id": "L12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong bài thơ 'Sóng', vì sao ở khổ 7 tác giả viết: 'Ở ngoài kia đại dương / Trăm nghìn con sóng đó / Con nào chẳng tới bờ / Dù muôn vời cách trở'?",
    "options": [
      "Miêu tả hiện tượng thủy triều lên xuống",
      "Khẳng định sóng biển không bao giờ vào bờ",
      "Thể hiện niềm tin mãnh liệt vào sức mạnh của tình yêu chân chính: dù vượt qua bao thử thách, cách trở, tình yêu đích thực nhất định sẽ cập bến hạnh phúc",
      "Thể hiện sự bi quan trước khoảng cách địa lí"
    ],
    "correctIndex": 2,
    "hint": "Câu hỏi tu từ 'Con nào chẳng tới bờ?' mang ý nghĩa khẳng định đầy lạc quan.",
    "explanation": "Niềm tin son sắt vào hạnh phúc làm nên vẻ đẹp nhân văn của hồn thơ Xuân Quỳnh."
  },
  {
    "id": "L12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hiệu quả của phép điệp cấu trúc 'Cần phải...' hoặc 'Hãy...' ở cuối đoạn văn nghị luận xã hội là:",
    "options": [
      "Thay thế cho phần giải thích khái niệm",
      "Làm cho đoạn văn bị lặp từ nhàm chán",
      "Tạo âm hưởng thúc giục mạnh mẽ, nhấn mạnh trách nhiệm và lời kêu gọi hành động thiết thực đối với người đọc",
      "Thể hiện sự do dự, thiếu quyết đoán"
    ],
    "correctIndex": 2,
    "hint": "Điệp cấu trúc có chủ đích tạo nhịp điệu hùng biện.",
    "explanation": "Khi dùng đúng chỗ ở phần bài học hành động, điệp cấu trúc giúp câu kết giàu sức truyền cảm."
  },
  {
    "id": "L12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong 'Vợ chồng A Phủ', chi tiết Mị 'lùi lũi như con rùa nuôi trong xó cửa' là biện pháp tu từ gì và diễn tả điều gì?",
    "options": [
      "Hoán dụ – chỉ tốc độ làm việc nhanh nhẹn",
      "Ẩn dụ – ca ngợi sự trường thọ của Mị",
      "Nói quá – phóng đại sự giàu có",
      "So sánh – khắc họa thân phận tù túng, câm lặng, thu mình và bị tước đoạt mọi sinh khí của Mị trong nhà thống lí"
    ],
    "correctIndex": 3,
    "hint": "Từ 'như' là dấu hiệu của phép so sánh.",
    "explanation": "Hình ảnh so sánh đầy xót xa về sự đọa đày con người xuống ngang kiếp vật."
  },
  {
    "id": "L12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác phẩm nào sau đây thuộc thể loại Tùy bút?",
    "options": [
      "'Người lái đò Sông Đà' (Nguyễn Tuân)",
      "'Chiếc thuyền ngoài xa' (Nguyễn Minh Châu)",
      "'Vợ nhặt' (Kim Lân)",
      "'Vợ chồng A Phủ' (Tô Hoài)"
    ],
    "correctIndex": 0,
    "hint": "Thể ký văn học đậm dấu ấn cái tôi tài hoa của tác giả.",
    "explanation": "'Người lái đò Sông Đà' là thiên tùy bút kiệt xuất của Nguyễn Tuân."
  },
  {
    "id": "L12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong bài thơ 'Tây Tiến', câu thơ 'Người đi Châu Mộc chiều sương ấy / Có thấy hồn lau nẻo bến bờ' gợi nhắc vùng đất nào?",
    "options": [
      "Châu Mộc (Mộc Châu – Sơn La) với vẻ đẹp mờ ảo, bâng khuâng của lau sậy bên dòng sông",
      "Đồng bằng sông Cửu Long",
      "Vùng biển Hạ Long",
      "Cố đô Huế"
    ],
    "correctIndex": 0,
    "hint": "Nằm trong khổ 2 về những kỷ niệm miền Tây thơ mộng.",
    "explanation": "Cụm từ 'hồn lau' thổi linh hồn vào cỏ cây hoang dại nơi bến bờ sông núi Tây Bắc."
  },
  {
    "id": "L12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ý nghĩa của chi tiết người vợ nhặt 'cầm lấy mấy đồng bạc cắc' hay 'cắp cái thúng con, đầu hơi cúi xuống' khi theo Tràng về là:",
    "options": [
      "Thể hiện tâm trạng vừa ngượng ngùng, e thẹn vừa tủi phận của người phụ nữ mất đi lễ nghi cưới hỏi tối thiểu vì nạn đói",
      "Thể hiện sự kiêu ngạo coi thường nhà chồng",
      "Cho thấy thị đang đi buôn bán ngoài chợ",
      "Thể hiện sự tức giận"
    ],
    "correctIndex": 0,
    "hint": "'Con mắt thì cứ nhìn xuống đất, nét mặt có vẻ thẹn thẹn hay sao ấy'.",
    "explanation": "Chi tiết tinh tế cho thấy ý thức về nhân phẩm vẫn còn nguyên vẹn trong người đàn bà nghèo khổ."
  },
  {
    "id": "L12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong đoạn trích 'Đất Nước', khi viết 'Cái kèo cái cột thành tên / Hạt gạo phải một nắng hai sương xay, giã, giần, sàng', tác giả nhấn mạnh điều gì?",
    "options": [
      "Hướng dẫn kỹ thuật xây nhà và xay xát gạo",
      "Phê phán sự vất vả của nghề nông",
      "Kể về sự giàu có của địa chủ",
      "Đất Nước kết tinh từ lao động cần cù, nhọc nhằn và nếp sống văn hóa lâu đời của người dân Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Tác giả tách động từ liên tiếp 'xay, giã, giần, sàng' gợi công sức làm ra hạt gạo.",
    "explanation": "Mỗi vật dụng quen thuộc và hạt gạo hàng ngày đều mang dấu ấn mồ hôi và tâm hồn dân tộc."
  },
  {
    "id": "L12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thao tác lập luận 'bình luận' trong văn nghị luận có mục đích gì?",
    "options": [
      "Chỉ giải thích nghĩa đen của từ ngữ",
      "Đề xuất và thuyết phục người đọc tán đồng với nhận xét, đánh giá, bàn bạc của mình về một hiện tượng/vấn đề",
      "Kể lại cốt truyện",
      "Chỉ liệt kê số liệu thống kê"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt Giải thích (làm rõ là gì), Chứng minh (lấy dẫn chứng), Bình luận (đánh giá đúng/sai, hay/dở).",
    "explanation": "Bình luận thể hiện rõ chính kiến, thái độ và tầm nhìn sâu rộng của người viết."
  },
  {
    "id": "L12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi xác định 'phương thức biểu đạt chính' của một bài báo phóng sự hoặc bài viết khoa học cung cấp tri thức về biến đổi khí hậu, ta chọn:",
    "options": [
      "Tự sự",
      "Biểu cảm",
      "Hành chính – công vụ",
      "Thuyết minh (hoặc Nghị luận nếu chủ yếu nêu quan điểm bàn luận)"
    ],
    "correctIndex": 3,
    "hint": "Cung cấp tri thức khách quan là Thuyết minh; bộc lộ cảm xúc là Biểu cảm; kể chuyện là Tự sự.",
    "explanation": "Xác định đúng phương thức biểu đạt chính dựa vào mục đích chủ đạo của văn bản."
  },
  {
    "id": "L12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm chung trong nghệ thuật miêu tả thiên nhiên giữa 'Người lái đò Sông Đà' (Nguyễn Tuân) và 'Ai đã đặt tên cho dòng sông?' (Hoàng Phủ Ngọc Tường) là:",
    "options": [
      "Đều miêu tả sông chảy qua vùng đồng bằng Bắc Bộ",
      "Đều chỉ miêu tả vẻ đẹp hung bạo đáng sợ",
      "Đều sử dụng phép nhân hóa, so sánh giàu liên tưởng, huy động kiến thức văn hóa – nghệ thuật đa dạng để thổi hồn vào dòng sông quê hương",
      "Đều viết bằng thể thơ tự do"
    ],
    "correctIndex": 2,
    "hint": "Hai thiên ký xuất sắc nhất viết về những dòng sông Việt Nam.",
    "explanation": "Cả hai tác phẩm đều biến dòng sông địa lí thành một sinh thể sống động có cá tính và tâm hồn."
  },
  {
    "id": "L12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong 'Việt Bắc', đoạn thơ 12 câu 'Nhớ khi giặc đến giặc lùng / Rừng cây núi đá ta cùng đánh Tây...' thể hiện tư tưởng gì?",
    "options": [
      "Sự đơn độc của bộ đội chủ lực",
      "Thiên nhiên và con người Việt Bắc đồng lòng, đoàn kết tạo thành thế trận chiến tranh nhân dân bất khả chiến bại",
      "Nỗi sợ hãi khi giặc Pháp tấn công",
      "Cảnh thiên nhiên bị tàn phá hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "'Núi giăng thành lũy sắt dày / Rừng che bộ đội rừng vây quân thù'.",
    "explanation": "Thiên nhiên Việt Bắc trở thành người bạn chiến đấu kiên trung bảo vệ bộ đội và bao vây kẻ thù."
  },
  {
    "id": "L12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong phần Viết, khi trích dẫn thơ vào bài văn nghị luận văn học cần tuân thủ quy tắc hình thức nào?",
    "options": [
      "Viết liền các câu thơ thành văn xuôi không cần dấu gạch chéo hay ngoặc kép",
      "Tự ý sửa chữ của nhà thơ cho hợp ý mình",
      "Trích dẫn chính xác từng chữ, viết đúng dòng thơ, đặt trong dấu ngoặc kép (hoặc tách dòng căn lề đối với đoạn thơ dài)",
      "Không cần trích dẫn câu thơ nào"
    ],
    "correctIndex": 2,
    "hint": "Tôn trọng nguyên văn tác phẩm và trình bày sạch đẹp.",
    "explanation": "Trích thơ chuẩn xác và trình bày thoáng mắt giúp bài làm tạo thiện cảm lớn với giám khảo."
  },
  {
    "id": "L12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Ngữ Văn 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Lời khuyên đúng nhất khi gặp một đoạn trích văn xuôi hoặc thơ hoàn toàn mới ngoài SGK trong kỳ thi THPT 2026 là:",
    "options": [
      "Phân tích một tác phẩm khác trong SGK không liên quan",
      "Chép lại phần văn bản trong đề cho hết giờ",
      "Bình tĩnh đọc kĩ 2–3 lần để nắm chủ đề, cảm xúc, nhân vật/hình tượng và áp dụng đúng phương pháp phân tích theo đặc trưng thể loại đã học",
      "Hoảng loạn vì chưa từng học thuộc bài văn mẫu của đoạn trích đó"
    ],
    "correctIndex": 2,
    "hint": "Tư duy theo đặc trưng thể loại (Thơ / Truyện / Kí / Kịch / Nghị luận) là chìa khóa giải mọi ngữ liệu mới.",
    "explanation": "Nắm chắc công cụ đọc – viết theo thể loại giúp tự tin chinh phục bất kỳ đề thi mở nào."
  },
  {
    "id": "L12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Tại sao cần dành 5 phút lập dàn ý ra giấy nháp trước khi viết bài văn 4,0 điểm?",
    "options": [
      "Để chép lại nguyên văn vào bài thi",
      "Để định hình rõ hệ thống luận điểm, sắp xếp ý logic, tránh lặp ý, sót ý hoặc lạc đề giữa chừng",
      "Vì giám thị bắt buộc nộp giấy nháp",
      "Để mất bớt thời gian viết bài"
    ],
    "correctIndex": 1,
    "hint": "Dàn ý giống như bản thiết kế trước khi xây nhà.",
    "explanation": "Lập dàn ý nhanh giúp bài viết mạch lạc, đủ ý barem và giữ vững tốc độ viết ổn định."
  },
  {
    "id": "L12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cách mở bài gián tiếp nào sau đây tạo ấn tượng sâu sắc và tự nhiên cho bài nghị luận văn học?",
    "options": [
      "Viết mở bài dài hơn cả thân bài",
      "Kể chuyện đi mua sách từ hồi lớp 1 dài nửa trang giấy",
      "Dùng một công thức sáo rỗng gắn gượng cho mọi đề tài",
      "Đi từ một nhận định lý luận văn học ngắn gọn hoặc đề tài chung (quê hương, thân phận con người, tình yêu...) rồi dẫn dắt mượt mà vào tác giả, tác phẩm và vấn đề đề bài yêu cầu"
    ],
    "correctIndex": 3,
    "hint": "Mở bài hay cần ngắn gọn (khoảng 5–7 dòng), giàu cảm xúc và nêu trúng vấn đề nghị luận.",
    "explanation": "Đi từ đề tài hoặc quy luật nghệ thuật vào tác phẩm là cách mở bài sang trọng và hiệu quả."
  },
  {
    "id": "L12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một Kết bài đạt điểm cao cho bài văn nghị luận cần đảm bảo hai nhiệm vụ nào?",
    "options": [
      "Chỉ ghi 'Em rất yêu thích tác phẩm này' rồi hết",
      "Tóm tắt lại cốt truyện từ đầu",
      "Khái quát, khẳng định lại giá trị nội dung – nghệ thuật của vấn đề đã phân tích và mở ra dư âm sâu lắng (thông điệp vượt thời gian, sức sống tác phẩm)",
      "Đưa thêm một luận điểm mới hoàn toàn chưa phân tích ở thân bài"
    ],
    "correctIndex": 2,
    "hint": "Kết bài theo kiểu 'mở rộng, nâng cao' tạo dư ba cho người đọc.",
    "explanation": "Đừng biến kết bài thành nơi kể lể thêm ý mới, hãy chốt gọn và lan tỏa giá trị tư tưởng."
  },
  {
    "id": "L12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong thân bài nghị luận xã hội 600 chữ, cách mở đầu mỗi đoạn văn luận điểm bằng 'câu chủ đề rõ ràng' có lợi ích gì?",
    "options": [
      "Làm bài văn bị khô cứng",
      "Không có lợi ích gì",
      "Giúp người chấm nhận diện ngay lập tức ý chính của đoạn, đảm bảo tính mạch lạc và không bị sót điểm ý",
      "Làm giảm số lượng chữ"
    ],
    "correctIndex": 2,
    "hint": "Giám khảo chấm hàng trăm bài nên câu chủ đề sáng rõ ở đầu đoạn là điểm cộng rất lớn.",
    "explanation": "Cấu trúc diễn dịch hoặc tổng – phân – hợp ở từng đoạn thân bài giúp bài văn cực kỳ sáng sủa."
  },
  {
    "id": "L12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách mở bài bằng phương pháp 'tương phản' trong bài nghị luận xã hội về 'Sự kiên trì' có thể bắt đầu như thế nào?",
    "options": [
      "Hỏi giám khảo xem có kiên trì không",
      "Kể tên 10 nhà khoa học",
      "Chỉ định nghĩa từ 'kiên trì' theo từ điển",
      "Nêu thực tế nhiều người trẻ dễ bỏ cuộc trước khó khăn đầu tiên, từ đó khẳng định sức mạnh quyết định của lòng kiên trì để chạm tới thành công"
    ],
    "correctIndex": 3,
    "hint": "Đặt vấn đề từ thực trạng trái ngược để làm nổi bật giá trị cần bàn.",
    "explanation": "Mở bài bằng sự đối lập tạo tính thời sự và sự lôi cuốn ngay từ dòng đầu."
  },
  {
    "id": "L12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để bài văn đạt mức điểm 8,5+, yếu tố 'sáng tạo trong diễn đạt' thể hiện rõ nhất ở điểm nào?",
    "options": [
      "Văn phong giàu hình ảnh, có sự chuyển ý mượt mà, kết hợp câu ngắn – câu dài linh hoạt và thể hiện được cảm nhận tinh tế, riêng biệt của cá nhân",
      "Sử dụng thật nhiều dấu chấm than '!!!'",
      "Gạch chân tô đậm toàn bộ bài viết",
      "Chép thuộc lòng một bài văn mẫu trên mạng"
    ],
    "correctIndex": 0,
    "hint": "Giọng văn có cảm xúc chân thật và tư duy độc lập.",
    "explanation": "Nhịp điệu câu văn linh hoạt và cách cảm thụ sâu sắc tạo nên bản sắc riêng cho bài viết."
  },
  {
    "id": "L12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu còn 5 phút cuối giờ mà bài văn đang viết đến phần cuối thân bài, cách xử lý thông minh nhất là:",
    "options": [
      "Gạch bỏ toàn bộ bài viết lại từ đầu",
      "Cứ viết tiếp thân bài thật dài và bỏ luôn Kết bài",
      "Ngồi yên chờ hết giờ",
      "Khẩn trương chốt gọn ý thân bài đang dở và viết ngay một Kết bài hoàn chỉnh, súc tích để bài viết trọn vẹn bố cục 3 phần"
    ],
    "correctIndex": 3,
    "hint": "Bài thiếu Kết bài sẽ bị mất điểm bố cục và không trọn vẹn.",
    "explanation": "Một Kết bài ngắn gọn 4–5 dòng giúp bảo toàn cấu trúc hoàn chỉnh của bài văn."
  },
  {
    "id": "L12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi trình bày bài thi tự luận môn Ngữ văn, hình thức trình bày nào giúp tối ưu thiện cảm của người chấm?",
    "options": [
      "Viết tắt các từ thông dụng",
      "Viết dính liền cả 3 trang không xuống dòng lần nào",
      "Tẩy xóa bằng bút xóa trắng dày đặc",
      "Chữ viết rõ ràng, sạch sẽ; tách đoạn hợp lí (lùi đầu dòng 1–2 cm); hạn chế gạch xóa lem luốc (nếu sai chỉ gạch ngang 1 nét mảnh)"
    ],
    "correctIndex": 3,
    "hint": "Hình thức sạch đẹp thể hiện sự chỉn chu và tôn trọng người đọc.",
    "explanation": "Không cần chữ quá đẹp như viết thư pháp, chỉ cần rõ chữ, thoáng dòng và tách đoạn mạch lạc."
  },
  {
    "id": "L12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định văn học nào của Chế Lan Viên rất phù hợp để làm dẫn mở hoặc kết bài khi phân tích thơ ca kháng chiến?",
    "options": [
      "'Văn chương là một thứ khí giới thanh cao và đắc lực'",
      "'Khi ta ở, chỉ là nơi đất ở / Khi ta đi, đất đã hóa tâm hồn!'",
      "'Nghệ thuật không phải là ánh trăng lừa dối'",
      "'Chữ người tử tù'"
    ],
    "correctIndex": 1,
    "hint": "Hai câu thơ nổi tiếng trong 'Tiếng hát con tàu' về sự gắn bó sâu nặng với mảnh đất quê hương.",
    "explanation": "Rất phù hợp khi viết về 'Việt Bắc', 'Tây Tiến' hay 'Đất Nước'."
  },
  {
    "id": "L12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng lập dàn ý nhanh và cách mở bài, kết bài ấn tượng 8.5+",
    "category": "exam",
    "difficulty": "hard",
    "question": "Câu nói nổi tiếng của Thạch Lam: 'Văn chương là một thứ khí giới thanh cao và đắc lực mà chúng ta có, để vừa tố cáo và thay đổi một thế giới giả dối và tàn ác, vừa làm cho lòng người được thêm trong sạch và phong phú hơn' thích hợp nhất để mở/kết bài cho tác phẩm nào?",
    "options": [
      "Một bảng thống kê dân số",
      "'Vợ nhặt', 'Vợ chồng A Phủ', 'Chiếc thuyền ngoài xa' hoặc 'Hồn Trương Ba, da hàng thịt'",
      "Một văn bản hướng dẫn sử dụng máy móc",
      "Một bài thơ chỉ tả hoa lá"
    ],
    "correctIndex": 1,
    "hint": "Nói về hai chức năng của văn học: tố cáo cái ác và bồi đắp tâm hồn nhân ái.",
    "explanation": "Nhận định của Thạch Lam khái quát trọn vẹn giá trị hiện thực và giá trị nhân đạo của văn học."
  },
  {
    "id": "L12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tổng thời gian làm bài thi môn Ngữ văn trong kỳ thi Tốt nghiệp THPT là bao nhiêu phút?",
    "options": [
      "90 phút (trắc nghiệm)",
      "150 phút",
      "120 phút (hình thức tự luận)",
      "60 phút"
    ],
    "correctIndex": 2,
    "hint": "Đây là môn thi tự luận duy nhất trong kỳ thi Tốt nghiệp THPT.",
    "explanation": "Thí sinh có 120 phút để hoàn thành phần Đọc hiểu (4,0 điểm) và phần Viết (6,0 điểm)."
  },
  {
    "id": "L12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "easy",
    "question": "Kỹ năng cốt lõi cần trang bị để làm tốt phần Đọc hiểu 4,0 điểm trên ngữ liệu ngoài SGK là:",
    "options": [
      "Viết thật dài cho mỗi câu hỏi nhận biết",
      "Nắm chắc kiến thức Tiếng Việt (tu từ, liên kết, lỗi câu), đặc trưng các thể loại (thơ, truyện, kí, kịch, nghị luận, thông tin) và cách trả lời trực diện vào từ khóa câu hỏi",
      "Học thuộc lòng toàn bộ các bài thơ trong sách cũ",
      "Chỉ đoán bừa theo cảm tính"
    ],
    "correctIndex": 1,
    "hint": "Đọc hiểu kiểm tra năng lực thực sự chứ không kiểm tra trí nhớ thuộc lòng.",
    "explanation": "Trả lời ngắn gọn, trúng đích, đúng từ khóa giúp ăn trọn 4,0 điểm Đọc hiểu."
  },
  {
    "id": "L12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi ôn tập các tác phẩm văn học hiện đại Việt Nam lớp 12, cách học hệ thống hiệu quả nhất là:",
    "options": [
      "Chỉ đọc tên tác phẩm",
      "Bỏ qua hoàn cảnh sáng tác",
      "Học thuộc lòng từng trang sách giáo khoa",
      "Lập bảng tổng hợp theo: Tác giả – Hoàn cảnh sáng tác – Thể loại – Tình huống/Cảm hứng chủ đạo – Giá trị nội dung & nghệ thuật đặc sắc"
    ],
    "correctIndex": 3,
    "hint": "Sơ đồ tư duy giúp ghi nhớ nhanh và dễ dàng so sánh giữa các tác phẩm.",
    "explanation": "Hệ thống hóa kiến thức bằng bảng hoặc sơ đồ tư duy giúp kích hoạt trí nhớ nhanh khi cần liên hệ mở rộng."
  },
  {
    "id": "L12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bí quyết phân bổ thời gian vàng trong 120 phút thi môn Ngữ văn để không bao giờ bị 'cháy giờ' là:",
    "options": [
      "Không cần xem đồng hồ khi làm bài",
      "60 phút cho Đọc hiểu, 60 phút cho Đoạn văn, bỏ Bài văn",
      "Viết bài văn trước hết 100 phút rồi làm Đọc hiểu trong 20 phút",
      "20–25 phút cho Đọc hiểu → 20–25 phút cho Đoạn văn 200 chữ → 60–65 phút cho Bài văn 600 chữ → 5–10 phút cuối đọc soát lại toàn bài"
    ],
    "correctIndex": 3,
    "hint": "Kiểm soát đồng hồ chặt chẽ sau mỗi phần.",
    "explanation": "Chiến thuật phân bổ thời gian chuẩn giúp hoàn thành đầy đủ cả 3 phần với chất lượng đồng đều."
  },
  {
    "id": "L12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sai lầm lớn nhất khiến nhiều thí sinh mất điểm đáng tiếc ở phần Viết 6,0 điểm là:",
    "options": [
      "Dùng dẫn chứng thực tế xác đáng",
      "Viết đúng chính tả và ngữ pháp",
      "Đọc lướt đề dẫn đến lạc trọng tâm yêu cầu (ví dụ đề chỉ hỏi 'ý nghĩa' lại viết lan man sang 'thực trạng, giải pháp'), hoặc nhầm lẫn giữa 'đoạn văn' và 'bài văn'",
      "Lập dàn ý trước khi viết"
    ],
    "correctIndex": 2,
    "hint": "Gạch chân từ khóa giới hạn phạm vi vấn đề trong đề bài.",
    "explanation": "Đọc kỹ yêu cầu đề (hình thức đoạn/bài + khía cạnh nội dung) là bước sống còn trước khi đặt bút."
  },
  {
    "id": "L12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong kỳ thi hiện đại, kho dẫn chứng nghị luận xã hội chất lượng cao nên được chuẩn bị theo hướng nào?",
    "options": [
      "Dùng các tin đồn trên mạng xã hội",
      "Chuẩn bị 10–15 dẫn chứng tiêu biểu, mới mẻ (về khoa học, thể thao, thiện nguyện, văn hóa, công nghệ, người trẻ...) có thể xoay chuyển linh hoạt cho nhiều chủ đề",
      "Không cần chuẩn bị dẫn chứng trước",
      "Chỉ học đúng 1 dẫn chứng về một nhân vật cổ tích"
    ],
    "correctIndex": 1,
    "hint": "Một dẫn chứng hay (ví dụ về các nhà khoa học, tình nguyện viên, người trẻ khởi nghiệp) có thể dùng cho nhiều chủ đề.",
    "explanation": "Kho dẫn chứng đa dạng, chính xác giúp bài NLXH giàu hơi thở thời đại."
  },
  {
    "id": "L12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để tránh lặp ý và cạn ý khi viết bài văn nghị luận văn học về một nhân vật hoặc bài thơ mới, phương pháp tư duy hiệu quả là:",
    "options": [
      "Chia tách thành các luận điểm nhỏ theo trình tự cốt truyện/khổ thơ hoặc theo các khía cạnh vẻ đẹp của đối tượng, luôn kết hợp phân tích nghệ thuật đi kèm nội dung",
      "Viết theo cảm hứng ngẫu nhiên nghĩ gì viết nấy",
      "Bỏ qua yếu tố nghệ thuật",
      "Chỉ nhắc lại một ý duy nhất bằng nhiều câu khác nhau"
    ],
    "correctIndex": 0,
    "hint": "Bám sát bố cục văn bản (từng khổ thơ hoặc từng chặng tâm lý nhân vật).",
    "explanation": "Triển khai theo tiến trình văn bản hoặc hệ thống khía cạnh giúp bài viết vừa đầy đủ vừa không bị trùng lặp."
  },
  {
    "id": "L12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi rà soát bài thi trong 5 phút cuối, ta nên kiểm tra điều gì đầu tiên?",
    "options": [
      "Xóa hết phần Kết bài",
      "Đếm xem có bao nhiêu dấu phẩy",
      "Viết lại toàn bộ bài bằng bút khác",
      "Kiểm tra xem đã trả lời đủ tất cả các câu hỏi Đọc hiểu chưa, có câu nào viết sai chính tả, thiếu chủ/vị ngữ hay nhầm tên tác giả – tác phẩm không"
    ],
    "correctIndex": 3,
    "hint": "Sửa kịp thời một lỗi tên tác giả hoặc bổ sung một ý thiếu có thể cứu được 0,5–1,0 điểm.",
    "explanation": "Khâu kiểm tra cuối giờ giúp bài thi hoàn thiện và sạch sẽ nhất."
  },
  {
    "id": "L12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị nhân văn chung kết nối toàn bộ chương trình Ngữ Văn 12 (từ văn học kháng chiến đến văn học đổi mới và nghị luận xã hội) là:",
    "options": [
      "Tình yêu quê hương đất nước sâu nặng, lòng trân trọng vẻ đẹp và phẩm giá con người cùng khát vọng sống chân thật, cống hiến và hướng thiện",
      "Sự bi quan, chán nản trước cuộc đời",
      "Sự tách rời giữa văn học và đời sống",
      "Chủ nghĩa cá nhân ích kỷ"
    ],
    "correctIndex": 0,
    "hint": "'Văn học là nhân học' (M. Gorki).",
    "explanation": "Học Ngữ văn 12 không chỉ để thi đạt điểm cao mà còn bồi đắp tâm hồn, nhân cách và năng lực ngôn ngữ."
  },
  {
    "id": "L12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Ngữ Văn 12 & Bí quyết bứt phá điểm thi Quốc gia",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tâm thế tốt nhất khi bước vào phòng thi môn Ngữ văn kỳ thi Tốt nghiệp THPT 2026 là:",
    "options": [
      "Lo lắng tìm kiếm văn mẫu để chép nguyên văn",
      "Thức trắng đêm trước ngày thi",
      "Làm bài vội vàng rồi nộp sớm",
      "Bình tĩnh, tự tin vào năng lực đọc – viết đã rèn luyện, viết bằng tư duy mạch lạc và cảm xúc chân thành của chính mình"
    ],
    "correctIndex": 3,
    "hint": "Sự chân thành và tư duy sắc sảo luôn chạm tới trái tim người chấm.",
    "explanation": "Chúc các em vững vàng bản lĩnh, bứt phá điểm 9+ môn Ngữ văn trong kỳ thi Tốt nghiệp THPT!"
  }
];

export const getQuestionsByWeekLit12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_LIT12.filter(q => q.week === num);
};

export const getFilteredQuestionsLit12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_LIT12];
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
