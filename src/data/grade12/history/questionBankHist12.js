// NGÂN HÀNG CÂU HỎI LỊCH SỬ 12 LỚP 12 - CHUẨN TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN HỌC - 350 CÂU HỎI ĐẶC SẮC CÓ ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT

export const STAGES_HIST12 = [
  {
    "id": 1,
    "title": "Chặng 1: Quan Hệ Quốc Tế & Cách Mạng Việt Nam 1919-1945",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Trật tự 2 cực Ianta, Liên Hợp Quốc, Nguyễn Ái Quốc và CMT8 1945",
    "icon": "BookOpen",
    "color": "from-amber-600 to-orange-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Kháng Chiến Chống Thực Dân Pháp (1945 - 1954)",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Việt Bắc 1947, Biên Giới 1950 và Chiến thắng Điện Biên Phủ 1954",
    "icon": "Compass",
    "color": "from-red-600 to-rose-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Kháng Chiến Chống Mỹ & Thống Nhất Đất Nước (1954 - 1975)",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Đồng khởi, Mậu Thân 1968, Điện Biên Phủ trên không và 1975",
    "icon": "Award",
    "color": "from-purple-600 to-indigo-700"
  },
  {
    "id": 4,
    "title": "Chặng 4: Công Cuộc Đổi Mới 1986 & Luyện Đề Tốt Nghiệp THPT",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Đổi mới đất nước, hội nhập quốc tế và luyện đề Quốc gia 2026",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_HIST12 = [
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

export const WEEKS_METADATA_HIST12 = {
  "1": {
    "title": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn hội nghị Ianta, Pốtxđam, đặc điểm trật tự hai cực, mục đích, nguyên tắc hoạt động và vai trò của Liên hợp quốc sau Chiến tranh thế giới thứ hai."
  },
  "2": {
    "title": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn công cuộc khôi phục và xây dựng chủ nghĩa xã hội ở Liên Xô, Đông Âu sau 1945, Hội đồng tương trợ kinh tế, Vácsava và sự sụp đổ năm 1991."
  },
  "3": {
    "title": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn phong trào giải phóng dân tộc ở Á, Phi, Mỹ Latinh sau 1945: Ấn Độ, Inđônêxia, Cuba, sự sụp đổ chủ nghĩa thực dân và chế độ phân biệt chủng tộc."
  },
  "4": {
    "title": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn quá trình thành lập, mục tiêu, nguyên tắc, các giai đoạn mở rộng thành viên và Cộng đồng ASEAN, cùng vai trò của Việt Nam trong tổ chức này."
  },
  "5": {
    "title": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn chính sách đối nội, đối ngoại và thành tựu kinh tế của Mỹ, Tây Âu, Nhật Bản giai đoạn 1945 - 2000, liên minh NATO, EU và học thuyết Phucưđa."
  },
  "6": {
    "title": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn các giai đoạn Chiến tranh lạnh, chạy đua vũ trang, chiến tranh Triều Tiên, hòa hoãn Đông - Tây, Hiệp ước INF và trật tự thế giới sau năm 1991."
  },
  "7": {
    "title": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn nguồn gốc, đặc điểm, thành tựu và tác động của cách mạng khoa học - công nghệ, xu thế toàn cầu hóa, vai trò của WTO, IMF và cơ hội, thách thức với Việt Nam."
  },
  "8": {
    "title": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn chính sách khai thác thuộc địa lần hai của Pháp, các giai cấp xã hội Việt Nam, phong trào yêu nước dân chủ công khai và bãi công Ba Son 1925."
  },
  "9": {
    "title": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "stageId": 1,
    "category": "theory",
    "desc": "Ôn hoạt động của Nguyễn Ái Quốc ở nước ngoài, Hội Việt Nam Cách mạng Thanh niên, Tân Việt, Việt Nam Quốc dân đảng và ba tổ chức cộng sản năm 1929."
  },
  "10": {
    "title": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn Hội nghị hợp nhất đầu năm 1930, Cương lĩnh chính trị đầu tiên, Luận cương tháng 10-1930, ý nghĩa lịch sử việc Đảng Cộng sản Việt Nam ra đời."
  },
  "11": {
    "title": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn nguyên nhân, diễn biến, đỉnh cao Xô viết Nghệ - Tĩnh, kết quả, ý nghĩa và bài học của phong trào cách mạng 1930 - 1931 do Đảng lãnh đạo."
  },
  "12": {
    "title": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn bối cảnh, chủ trương của Đảng, Mặt trận Dân chủ Đông Dương, các hình thức đấu tranh công khai và ý nghĩa phong trào dân chủ 1936 - 1939."
  },
  "13": {
    "title": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn chuyển hướng chỉ đạo chiến lược của Đảng, các cuộc khởi nghĩa 1940, Hội nghị Trung ương 8, Mặt trận Việt Minh và lực lượng vũ trang đến năm 1945."
  },
  "14": {
    "title": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn thời cơ Nhật đầu hàng, Hội nghị toàn quốc Tân Trào, Tổng khởi nghĩa tháng Tám, Tuyên ngôn Độc lập 2-9-1945 và ý nghĩa, bài học của cách mạng."
  },
  "15": {
    "title": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn tập tổng hợp học kì I: trật tự thế giới sau 1945, các khối quân sự, phong trào giải phóng dân tộc và tiến trình cách mạng Việt Nam đến năm 1945."
  },
  "16": {
    "title": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn tình thế hiểm nghèo sau Cách mạng tháng Tám, chống giặc đói, giặc dốt, giặc ngoại xâm, Tổng tuyển cử 1946, Hiệp định Sơ bộ và Tạm ước."
  },
  "17": {
    "title": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn xung đột Hải Phòng, Lạng Sơn, tối hậu thư của Pháp, Lời kêu gọi toàn quốc kháng chiến 19-12-1946, đường lối kháng chiến và cuộc chiến đấu ở Hà Nội."
  },
  "18": {
    "title": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "stageId": 2,
    "category": "theory",
    "desc": "Ôn kế hoạch tiến công Việt Bắc của Pháp, diễn biến trận Bông Lau, Đoan Hùng, vì sao Việt Bắc được chọn làm căn cứ và ý nghĩa thắng lợi thu - đông 1947."
  },
  "19": {
    "title": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn kế hoạch Rơve, chiến thuật đánh điểm diệt viện ở Đông Khê, kết quả giải phóng biên giới và ý nghĩa chiến dịch Biên giới thu - đông 1950."
  },
  "20": {
    "title": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn Đại hội II năm 1951, Đảng Lao động Việt Nam, Chính cương, liên minh Việt - Miên - Lào, thi đua ái quốc, giảm tô và cải cách ruộng đất ở hậu phương."
  },
  "21": {
    "title": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn kế hoạch Nava, chủ trương chiến lược của Bộ Chính trị, các cuộc tiến công Tây Bắc, Thượng Lào, Tây Nguyên và việc Pháp chiếm đóng Điện Biên Phủ."
  },
  "22": {
    "title": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn tổ chức tập đoàn cứ điểm Điện Biên Phủ, ba đợt chiến dịch, anh hùng Phan Đình Giót, nội dung và ý nghĩa Hiệp định Giơnevơ năm 1954."
  },
  "23": {
    "title": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn khôi phục miền Bắc, cải cách ruộng đất, Nghị quyết 15, Luật 10/59, phong trào Đồng khởi, Đại hội III và vai trò đường Trường Sơn."
  },
  "24": {
    "title": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn chiến lược Chiến tranh đặc biệt, ấp chiến lược, chiến thắng Ấp Bắc, Bình Giã, sự kiện Vịnh Bắc Bộ và sự phá sản của chiến lược năm 1965."
  },
  "25": {
    "title": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn chiến lược Chiến tranh cục bộ, chiến thắng Vạn Tường, hai mùa khô, cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 cùng kết quả của nó."
  },
  "26": {
    "title": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn chiến lược Việt Nam hóa chiến tranh, học thuyết Níchxơn, Đường 9 - Nam Lào, tiến công chiến lược 1972 và trận Điện Biên Phủ trên không tháng 12-1972."
  },
  "27": {
    "title": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "stageId": 3,
    "category": "theory",
    "desc": "Ôn Hội nghị Pari bốn bên, sáng kiến ngày 8-10-1972, nội dung và ý nghĩa Hiệp định Pari 1973, tình hình miền Nam sau hiệp định và bài học ngoại giao."
  },
  "28": {
    "title": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "stageId": 4,
    "category": "theory",
    "desc": "Ôn Hội nghị Bộ Chính trị, chiến thắng Phước Long, Buôn Ma Thuột, chiến dịch Hồ Chí Minh, ý nghĩa và nguyên nhân thắng lợi kháng chiến chống Mỹ."
  },
  "29": {
    "title": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "stageId": 4,
    "category": "theory",
    "desc": "Ôn hiệp thương thống nhất đất nước, Quốc hội khóa VI, Đại hội IV, chiến tranh biên giới, khủng hoảng kinh tế - xã hội và Chỉ thị 100 trước Đổi mới."
  },
  "30": {
    "title": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "stageId": 4,
    "category": "theory",
    "desc": "Ôn bối cảnh, nội dung đổi mới của Đại hội VI năm 1986, ba chương trình kinh tế, Khoán 10, Luật Đầu tư nước ngoài, thành tựu và thách thức của Đổi mới."
  },
  "31": {
    "title": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện đề lịch sử thế giới: chiến tranh Triều Tiên, Nhật Bản, Mỹ Latinh, hòa hoãn Đông - Tây, Brétton Út, trật tự Ianta và trật tự thế giới mới."
  },
  "32": {
    "title": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện đề lịch sử Việt Nam: Quốc hội khóa I, chính sách với quân Tưởng, cải cách ruộng đất, so sánh Giơnevơ - Pari, bài học hai cuộc kháng chiến."
  },
  "33": {
    "title": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "stageId": 4,
    "category": "theory",
    "desc": "Đề thi thử số 1 tổng hợp cả thế giới và Việt Nam: học thuyết Truman, ECSC, Hiệp định Pari về Campuchia, đường lối đối ngoại, vai trò của Hồ Chí Minh."
  },
  "34": {
    "title": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "stageId": 4,
    "category": "theory",
    "desc": "Đề thi thử số 2 tổng hợp: Hiệp ước INF, Hội nghị Têhêran, khởi nghĩa Ba Tơ, Quốc hội khóa I, phong trào Ba đảm đang, hậu phương lớn, vừa kháng chiến vừa kiến quốc."
  },
  "35": {
    "title": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "stageId": 4,
    "category": "theory",
    "desc": "Mốc thời gian lịch sử và bí quyết điểm 10: tính khoảng cách năm, sắp xếp sự kiện, nhóm sự kiện cùng tháng và số thứ tự thành viên Việt Nam trong tổ chức quốc tế."
  }
};

export const QUESTION_BANK_HIST12 = [
  {
    "id": "HIST12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thời gian Hội nghị Ianta",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị quốc tế Ianta (Crưm, Liên Xô) của ba cường quốc Liên Xô, Mỹ, Anh diễn ra vào thời gian nào?",
    "options": [
      "Từ ngày 17-7 đến ngày 2-8-1945",
      "Từ ngày 4 đến ngày 11-2-1945",
      "Từ ngày 25-4 đến ngày 26-6-1945",
      "Từ ngày 28-11 đến ngày 1-12-1943"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị diễn ra khi chiến tranh ở châu Âu sắp kết thúc, trước khi Đức đầu hàng (8-5-1945).",
    "explanation": "Hội nghị Ianta họp từ 4 đến 11-2-1945 tại Crưm (Liên Xô) với sự tham dự của Xta-lin, Rudơven và Sớcsin.\n- Phương án 17-7 đến 2-8-1945 là Hội nghị Pốtxđam (bàn về việc xử lí nước Đức bại trận).\n- Phương án 25-4 đến 26-6-1945 là Hội nghị Xan Phranxixcô, nơi thông qua Hiến chương Liên hợp quốc.\n- Phương án 28-11 đến 1-12-1943 là Hội nghị Têhêran.\nMẹo nhớ: Ianta (2-1945) → Xan Phranxixcô (4 đến 6-1945) → Pốtxđam (7 đến 8-1945)."
  },
  {
    "id": "HIST12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên thủ ba cường quốc dự Ianta",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên thủ ba cường quốc nào dự Hội nghị Ianta (2-1945)?",
    "options": [
      "Xta-lin (Liên Xô), Rudơven (Mỹ), Sớcsin (Anh)",
      "Xta-lin (Liên Xô), Rudơven (Mỹ), Tưởng Giới Thạch (Trung Quốc)",
      "Rudơven (Mỹ), Sớcsin (Anh), Đờ Gôn (Pháp)",
      "Xta-lin (Liên Xô), Truman (Mỹ), Átli (Anh)"
    ],
    "correctIndex": 0,
    "hint": "Đây là ba nước đóng vai trò chủ chốt trong phe Đồng minh chống phát xít ở châu Âu vào đầu năm 1945.",
    "explanation": "Ba nguyên thủ dự Hội nghị Ianta là I. Xta-lin (Liên Xô), Ph. Rudơven (Mỹ) và U. Sớcsin (Anh).\n- Truman và Átli xuất hiện ở Hội nghị Pốtxđam (7-1945) vì Rudơven qua đời tháng 4-1945 còn Sớcsin thất cử, Átli lên thay giữa hội nghị.\n- Pháp và Trung Quốc không được mời dự Ianta, dù sau này đều là ủy viên thường trực Hội đồng Bảo an.\nCần phân biệt rõ thành phần tham dự của Ianta và Pốtxđam để tránh nhầm."
  },
  {
    "id": "HIST12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Quyết định về Liên Xô tham chiến chống Nhật",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo thỏa thuận tại Hội nghị Ianta, Liên Xô sẽ tham gia chiến đấu chống Nhật ở châu Á sau khi Đức đầu hàng trong khoảng thời gian nào?",
    "options": [
      "Khoảng 2 đến 3 tháng",
      "Khoảng 1 tháng",
      "Khoảng 6 tháng",
      "Ngay trong tháng Đức đầu hàng"
    ],
    "correctIndex": 0,
    "hint": "Đức đầu hàng ngày 8-5-1945; Liên Xô tuyên chiến với Nhật ngày 8-8-1945.",
    "explanation": "Tại Ianta, các cường quốc thống nhất mục tiêu tiêu diệt tận gốc chủ nghĩa phát xít Đức và chủ nghĩa quân phiệt Nhật. Liên Xô đồng ý tham chiến chống Nhật sau khi đánh bại Đức khoảng 2 đến 3 tháng.\nThực tế: Đức đầu hàng 8-5-1945, Liên Xô tuyên chiến với Nhật ngày 8-8-1945, đúng 3 tháng sau, và tiêu diệt đạo quân Quan Đông ở Đông Bắc Trung Quốc.\nCác mốc 1 tháng, 6 tháng hay ngay lập tức đều không đúng với văn kiện thỏa thuận. Đổi lại, Liên Xô được phục hồi phần nam đảo Xakhalin và quần đảo Cu-rin."
  },
  {
    "id": "HIST12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Phân chia phạm vi ảnh hưởng tại châu Âu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo thỏa thuận tại Hội nghị Ianta, vùng nào thuộc phạm vi ảnh hưởng của Liên Xô?",
    "options": [
      "Đông Âu (cùng khu vực chiếm đóng ở phía đông nước Đức)",
      "Tây Âu cùng toàn bộ khu vực chiếm đóng ở phía tây nước Đức và Tây Béc-lin",
      "Đông Âu và toàn bộ nước Đức, kể cả các khu chiếm đóng của Mỹ, Anh, Pháp",
      "Toàn bộ châu Âu, trừ nước Anh và các thuộc địa của Pháp ở châu Phi"
    ],
    "correctIndex": 0,
    "hint": "Hồng quân Liên Xô giải phóng và tiến quân đến đâu thì có ảnh hưởng ở đó; các nước Tây Âu thuộc phạm vi của Mỹ - Anh.",
    "explanation": "Ianta phân chia phạm vi ảnh hưởng ở châu Âu: Liên Xô chiếm đóng Đông Đức và có ảnh hưởng ở Đông Âu; Mỹ, Anh, Pháp chiếm đóng Tây Đức, Tây Béc-lin và Tây Âu nằm trong phạm vi ảnh hưởng của Mỹ - Anh.\nĐức bị chia làm 4 khu vực chiếm đóng (Liên Xô, Mỹ, Anh, Pháp), Béc-lin cũng bị chia như vậy. Vì thế phương án “toàn bộ nước Đức” hoặc “Tây Béc-lin” là sai.\nChính sự phân chia này đặt nền móng cho trật tự hai cực và sự chia cắt nước Đức sau 1949."
  },
  {
    "id": "HIST12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc trưng của trật tự hai cực Ianta",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng nổi bật nhất của trật tự thế giới hai cực Ianta là gì?",
    "options": [
      "Các nước đang phát triển ở châu Á, châu Phi, Mỹ Latinh trở thành lực lượng quyết định trật tự thế giới",
      "Mỹ giữ vai trò siêu cường duy nhất, chi phối mọi vấn đề quốc tế mà không có đối trọng nào",
      "Thế giới có nhiều trung tâm quyền lực ngang nhau như Mỹ, Liên Xô, Nhật Bản và Tây Âu cùng chi phối quan hệ quốc tế",
      "Thế giới chia thành hai phe đối lập: TBCN do Mỹ đứng đầu và XHCN do Liên Xô đứng đầu"
    ],
    "correctIndex": 3,
    "hint": "Hai cực là hai siêu cường có sức mạnh vượt trội; hãy nhớ đến thuật ngữ Chiến tranh lạnh.",
    "explanation": "Trật tự Ianta là trật tự thế giới hình thành sau CTTG II với hai cực là Mỹ và Liên Xô; thế giới chia thành hai phe, quan hệ giữa hai phe là đối đầu (Chiến tranh lạnh) nhưng tránh xung đột trực tiếp.\n- Phương án “nhiều trung tâm” phản ánh xu thế đa cực sau Chiến tranh lạnh.\n- Phương án “Mỹ là siêu cường duy nhất” là cách nhìn về thế giới “nhất siêu đa cường” đầu thập niên 1990.\nTrật tự hai cực kết thúc cùng với sự tan rã của Liên Xô năm 1991."
  },
  {
    "id": "HIST12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ngày thành lập Liên hợp quốc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Liên hợp quốc chính thức được thành lập vào ngày nào?",
    "options": [
      "24-10-1945, khi Hiến chương có hiệu lực",
      "26-6-1945, khi 50 nước ký Hiến chương",
      "25-4-1945, khi Hội nghị Xan Phranxixcô khai mạc",
      "10-12-1948, khi thông qua Tuyên ngôn quốc tế Nhân quyền"
    ],
    "correctIndex": 0,
    "hint": "Hiến chương được ký trước, nhưng tổ chức chỉ chính thức ra đời khi Hiến chương được đa số nước phê chuẩn và có hiệu lực.",
    "explanation": "Hội nghị Xan Phranxixcô (Mỹ) khai mạc 25-4-1945 và ngày 26-6-1945 đại diện 50 nước ký Hiến chương Liên hợp quốc. Sau khi Hiến chương được các nước ký kết, trong đó có 5 nước lớn, phê chuẩn, ngày 24-10-1945 Hiến chương có hiệu lực và Liên hợp quốc chính thức ra đời (ngày này nay là Ngày Liên hợp quốc).\nNgày 10-12-1948 là ngày thông qua Tuyên ngôn quốc tế Nhân quyền, không phải ngày thành lập. Trụ sở đặt tại Niu Ioóc (Mỹ)."
  },
  {
    "id": "HIST12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ủy viên thường trực Hội đồng Bảo an",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năm ủy viên thường trực của Hội đồng Bảo an Liên hợp quốc là những nước nào?",
    "options": [
      "Mỹ, Liên Xô (nay là Nga), Anh, Đức, Nhật Bản",
      "Mỹ, Anh, Pháp, Đức, Trung Quốc (không có Liên Xô)",
      "Mỹ, Liên Xô (nay là Nga), Anh, Pháp, Ấn Độ",
      "Mỹ, Liên Xô (nay là Nga), Anh, Pháp, Trung Quốc"
    ],
    "correctIndex": 3,
    "hint": "Đây là các cường quốc thắng trận trong CTTG II, có quyền phủ quyết.",
    "explanation": "Năm ủy viên thường trực gồm Mỹ, Liên Xô (nay là Liên bang Nga), Anh, Pháp, Trung Quốc. Đây là các nước đóng vai trò chủ chốt trong chiến thắng chủ nghĩa phát xít.\nNguyên tắc nhất trí giữa 5 nước lớn: một nghị quyết quan trọng chỉ được thông qua khi không có ủy viên thường trực nào bỏ phiếu phủ quyết. Đức, Nhật là các nước bại trận nên không thể là ủy viên thường trực; Ấn Độ chưa là ủy viên thường trực.\nHội đồng Bảo an có 15 thành viên: 5 thường trực và 10 không thường trực (nhiệm kỳ 2 năm)."
  },
  {
    "id": "HIST12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận xét về Hội nghị Ianta",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây đánh giá đúng nhất về những thỏa thuận của Hội nghị Ianta (2-1945)?",
    "options": [
      "Vừa tạo điều kiện kết thúc chiến tranh, vừa phân chia phạm vi ảnh hưởng, hình thành trật tự hai cực",
      "Chỉ có ý nghĩa về mặt quân sự trong giai đoạn cuối chiến tranh, không ảnh hưởng đến quan hệ quốc tế sau 1945",
      "Xóa bỏ hệ thống thuộc địa của chủ nghĩa thực dân, trao độc lập ngay cho các dân tộc bị áp bức",
      "Chấm dứt hoàn toàn sự chia rẽ giữa các nước lớn, mở ra thời kì hòa bình vĩnh viễn trên toàn thế giới"
    ],
    "correctIndex": 0,
    "hint": "Hãy xét cả hai mặt: mục tiêu trước mắt (đánh bại phát xít) và hệ quả lâu dài (phân chia phạm vi ảnh hưởng).",
    "explanation": "Các quyết định của Ianta gồm: tiêu diệt phát xít Đức - Nhật, thành lập Liên hợp quốc, phân chia khu vực chiếm đóng và phạm vi ảnh hưởng ở châu Âu, châu Á (Mông Cổ giữ nguyên hiện trạng, Liên Xô được khôi phục quyền lợi ở Viễn Đông, Trung Quốc phải thống nhất và dân chủ hóa…).\n- Mặt tích cực: rút ngắn chiến tranh, tạo khuôn khổ cho tổ chức an ninh toàn cầu.\n- Mặt hạn chế: chia phạm vi ảnh hưởng, đặt nền móng cho trật tự hai cực và Chiến tranh lạnh.\nCác phương án còn lại sai vì Ianta không xóa bỏ thuộc địa, không đem lại hòa bình vĩnh viễn, cũng không chỉ mang ý nghĩa quân sự."
  },
  {
    "id": "HIST12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Việt Nam gia nhập Liên hợp quốc",
    "category": "application",
    "difficulty": "hard",
    "question": "Việt Nam trở thành thành viên chính thức của Liên hợp quốc vào thời điểm nào?",
    "options": [
      "Ngày 28-7-1995, cùng lúc gia nhập ASEAN",
      "Ngày 12-7-1995, khi bình thường hóa quan hệ với Mỹ",
      "Ngày 20-9-1977, là thành viên thứ 149",
      "Ngày 2-9-1975, sau khi giải phóng miền Nam"
    ],
    "correctIndex": 2,
    "hint": "Việt Nam gia nhập sau khi đất nước thống nhất (1976) và trước khi có quan hệ chính thức với ASEAN.",
    "explanation": "Ngày 20-9-1977 Việt Nam được kết nạp là thành viên thứ 149 của Liên hợp quốc, sau khi nước CHXHCN Việt Nam ra đời (7-1976) và Mỹ không còn phủ quyết.\n- 28-7-1995 là ngày Việt Nam gia nhập ASEAN.\n- 12-7-1995 là ngày Mỹ và Việt Nam thiết lập quan hệ ngoại giao.\nVề sau, Việt Nam hai lần làm ủy viên không thường trực Hội đồng Bảo an (2008-2009 và 2020-2021), thể hiện vị thế ngày càng cao của đất nước."
  },
  {
    "id": "HIST12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vận dụng nguyên tắc Liên hợp quốc vào tranh chấp Biển Đông",
    "category": "application",
    "difficulty": "hard",
    "question": "Việt Nam kiên trì giải quyết tranh chấp ở Biển Đông bằng biện pháp hòa bình, dựa trên luật pháp quốc tế (đặc biệt là Công ước Liên hợp quốc về Luật Biển 1982). Lập trường này phù hợp trực tiếp với nguyên tắc nào của Liên hợp quốc?",
    "options": [
      "Giải quyết tranh chấp quốc tế bằng biện pháp hòa bình; không dùng hoặc đe dọa dùng vũ lực",
      "Quyền can thiệp nhân đạo vào công việc nội bộ của các quốc gia khi có xung đột kéo dài",
      "Nhất trí giữa 5 nước lớn là ủy viên thường trực trong Hội đồng Bảo an khi thông qua nghị quyết quan trọng",
      "Chung sống hòa bình giữa các chế độ chính trị khác nhau trong cùng một khối quân sự"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ nguyên tắc về phương thức xử lí tranh chấp trong Hiến chương Liên hợp quốc.",
    "explanation": "Hiến chương Liên hợp quốc quy định các nguyên tắc: bình đẳng chủ quyền và quyền tự quyết của các dân tộc; tôn trọng toàn vẹn lãnh thổ và độc lập chính trị; không can thiệp vào công việc nội bộ; giải quyết tranh chấp bằng biện pháp hòa bình; không dùng hoặc đe dọa dùng vũ lực.\nLập trường của Việt Nam ở Biển Đông (đàm phán, dựa trên UNCLOS 1982, thực hiện DOC, hướng tới COC) bám sát nguyên tắc về biện pháp hòa bình.\n“Nhất trí 5 nước lớn” là cơ chế của Hội đồng Bảo an, còn “can thiệp nhân đạo” trái với nguyên tắc không can thiệp nội bộ."
  },
  {
    "id": "HIST12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ tinh nhân tạo đầu tiên của Liên Xô",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện nào của Liên Xô năm 1957 mở đầu kỷ nguyên chinh phục vũ trụ của loài người?",
    "options": [
      "Đưa con người đầu tiên bay vào vũ trụ trên tàu Phương Đông ngày 12-4-1957",
      "Phóng vệ tinh nhân tạo đầu tiên (Xpút-nhích 1) ngày 4-10-1957",
      "Chế tạo thành công bom nguyên tử, phá thế độc quyền của Mỹ ngày 29-8-1957",
      "Đưa tàu thăm dò hạ cánh xuống Mặt Trăng và truyền ảnh về Trái Đất ngày 4-10-1957"
    ],
    "correctIndex": 1,
    "hint": "Tên vệ tinh có nghĩa là “người bạn đồng hành”.",
    "explanation": "Ngày 4-10-1957 Liên Xô phóng thành công vệ tinh nhân tạo đầu tiên của Trái Đất (Xpút-nhích 1), mở đầu kỷ nguyên chinh phục vũ trụ.\n- Việc đưa con người đầu tiên bay vào vũ trụ do Y. Gagarin thực hiện ngày 12-4-1961 (không phải 1957).\n- Bom nguyên tử Liên Xô chế tạo thành công năm 1949, phá thế độc quyền của Mỹ.\n- Năm 1957 chưa có tàu hạ cánh lên Mặt Trăng.\nCần nhớ bộ ba mốc: 1949 (bom nguyên tử) - 1957 (vệ tinh) - 1961 (Gagarin)."
  },
  {
    "id": "HIST12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Gagarin bay vào vũ trụ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhà du hành vũ trụ Y. Gagarin của Liên Xô trở thành người đầu tiên bay vòng quanh Trái Đất trên tàu Phương Đông vào năm nào?",
    "options": [
      "1961",
      "1969",
      "1949",
      "1957"
    ],
    "correctIndex": 0,
    "hint": "Mốc này sau vệ tinh nhân tạo đầu tiên 4 năm.",
    "explanation": "Ngày 12-4-1961 Y. Gagarin bay một vòng quanh Trái Đất (khoảng 108 phút) trên tàu Phương Đông (Vostok 1), mở ra kỷ nguyên con người bay vào vũ trụ.\n- 1957: Liên Xô phóng vệ tinh nhân tạo đầu tiên.\n- 1949: Liên Xô chế tạo thành công bom nguyên tử.\n- 1969: Mỹ đưa người đầu tiên (Amstrong) lên Mặt Trăng trên tàu Apollo 11.\nCác thành tựu này chứng tỏ Liên Xô trở thành cường quốc khoa học - kĩ thuật hàng đầu, đối trọng với Mỹ."
  },
  {
    "id": "HIST12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thành tựu 1949 của Liên Xô",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năm 1949, thành tựu nào của Liên Xô có ý nghĩa phá vỡ thế độc quyền vũ khí hạt nhân của Mỹ?",
    "options": [
      "Chế tạo thành công bom khinh khí",
      "Chế tạo thành công bom nguyên tử",
      "Xây dựng xong nhà máy điện nguyên tử đầu tiên",
      "Phóng thành công vệ tinh nhân tạo"
    ],
    "correctIndex": 1,
    "hint": "Mỹ ném hai quả bom này xuống Nhật Bản tháng 8-1945.",
    "explanation": "Năm 1949 Liên Xô thử thành công bom nguyên tử, chấm dứt thế độc quyền vũ khí nguyên tử của Mỹ (Mỹ ném bom xuống Hirôsima và Nagasaki tháng 8-1945), góp phần tạo thế cân bằng chiến lược Xô - Mỹ.\nBom khinh khí của Liên Xô thử thành công năm 1953; vệ tinh nhân tạo năm 1957; nhà máy điện nguyên tử đầu tiên trên thế giới bắt đầu hoạt động năm 1954 ở Liên Xô nhưng không phải thành tựu mốc 1949.\nTa cần đặt thành tựu này trong bối cảnh khôi phục kinh tế nhanh chóng sau chiến tranh."
  },
  {
    "id": "HIST12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Hội đồng tương trợ kinh tế (SEV)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội đồng tương trợ kinh tế (SEV) được thành lập năm 1949 chủ yếu nhằm mục đích gì?",
    "options": [
      "Tạo liên minh quân sự - chính trị của các nước XHCN nhằm chống lại khối NATO của phương Tây",
      "Điều phối hoạt động của Liên hợp quốc trong lĩnh vực kinh tế - xã hội ở các nước Đông Âu",
      "Thúc đẩy hợp tác, giúp đỡ kinh tế giữa Liên Xô và các nước XHCN ở Đông Âu",
      "Thực hiện Kế hoạch Mácsan nhằm phục hồi kinh tế các nước châu Âu bị chiến tranh tàn phá"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức này ra đời năm 1949 để đối phó với sự bao vây về kinh tế của Mỹ và Tây Âu.",
    "explanation": "Ngày 8-1-1949, SEV được thành lập nhằm đẩy mạnh sự hợp tác kinh tế, khoa học - kĩ thuật giữa Liên Xô và các nước XHCN ở Đông Âu, đối phó với việc Mỹ thực hiện Kế hoạch Mácsan và bao vây, cấm vận kinh tế.\nTổ chức liên minh quân sự - chính trị của các nước XHCN là Tổ chức Hiệp ước Vácsava, thành lập 14-5-1955 nhằm đối trọng với NATO (1949).\nKế hoạch Mácsan là chương trình viện trợ của Mỹ cho Tây Âu từ 1948. SEV tồn tại đến ngày 28-6-1991 thì giải thể."
  },
  {
    "id": "HIST12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cách mạng dân chủ nhân dân ở Đông Âu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố bên ngoài quan trọng giúp các nước Đông Âu hoàn thành cuộc cách mạng dân chủ nhân dân (1944 - 1949) là gì?",
    "options": [
      "Sự can thiệp trực tiếp của quân đội Anh - Mỹ vào khu vực để hỗ trợ các lực lượng cách mạng",
      "Hồng quân Liên Xô truy kích phát xít, giúp nhân dân Đông Âu giành chính quyền",
      "Sự ủng hộ về chính trị và quân sự của Hội đồng Bảo an Liên hợp quốc đối với các nước này",
      "Viện trợ kinh tế khổng lồ của Mỹ thông qua Kế hoạch Mácsan dành cho các nước Đông Âu"
    ],
    "correctIndex": 1,
    "hint": "Hồng quân tiến theo hướng đông - tây trong giai đoạn cuối chiến tranh.",
    "explanation": "Trong quá trình truy kích phát xít Đức, Hồng quân Liên Xô đã giúp nhân dân các nước Đông Âu (Ba Lan, Tiệp Khắc, Hunggari, Rumani, Bungari, Nam Tư, Anbani…) giải phóng đất nước. Kết hợp với phong trào đấu tranh của quần chúng do các Đảng cộng sản và công nhân lãnh đạo, các nhà nước dân chủ nhân dân lần lượt ra đời (1944-1949).\nKế hoạch Mácsan chỉ dành cho Tây Âu, các nước Đông Âu từ chối. Quân Anh - Mỹ chủ yếu giải phóng Tây Âu theo thỏa thuận phạm vi ảnh hưởng."
  },
  {
    "id": "HIST12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cải tổ ở Liên Xô",
    "category": "theory",
    "difficulty": "medium",
    "question": "Công cuộc cải tổ ở Liên Xô được khởi xướng từ năm nào, do ai lãnh đạo?",
    "options": [
      "Tháng 3-1985, do Goócbachốp",
      "Năm 1979, do Brênhnép",
      "Năm 1991, do Enxin sau khi lên làm Tổng thống Nga",
      "Năm 1953, do Khơrútxốp"
    ],
    "correctIndex": 0,
    "hint": "Người này giữ chức Tổng bí thư Đảng Cộng sản Liên Xô từ tháng 3-1985.",
    "explanation": "Tháng 3-1985, M. Goócbachốp lên làm Tổng bí thư Đảng Cộng sản Liên Xô và khởi xướng công cuộc cải tổ nhằm đưa đất nước thoát khỏi khủng hoảng kinh tế - xã hội kéo dài từ những năm 70.\nKhơrútxốp (1953-1964) lãnh đạo giai đoạn trước đó với những cải cách bước đầu; Brênhnép (1964-1982) kéo dài tình trạng trì trệ; Enxin là Tổng thống Liên bang Nga, người cùng Goócbachốp chứng kiến Liên Xô giải thể.\nMốc 1985 cần nhớ để so sánh với Đổi mới của Việt Nam (1986)."
  },
  {
    "id": "HIST12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sai lầm của công cuộc cải tổ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sai lầm cơ bản trong công cuộc cải tổ ở Liên Xô (từ 1985) là gì?",
    "options": [
      "Chỉ tập trung đổi mới kinh tế theo hướng thị trường mà giữ nguyên hoàn toàn hệ thống chính trị cũ",
      "Cải tổ chính trị trước, đa nguyên đa đảng, làm suy yếu vai trò lãnh đạo của Đảng khi kinh tế chưa ổn định",
      "Mở cửa quan hệ với Mỹ và Tây Âu quá sớm, làm lệ thuộc hoàn toàn vào nguồn viện trợ phương Tây",
      "Khôi phục cơ chế kế hoạch hóa tập trung bao cấp như thời Brênhnép để ổn định đời sống nhân dân"
    ],
    "correctIndex": 1,
    "hint": "Nhìn vào thứ tự ưu tiên: đổi mới kinh tế hay đổi mới chính trị.",
    "explanation": "Cải tổ ở Liên Xô lấy cải cách chính trị làm trọng tâm: thực hiện đa nguyên chính trị, đa đảng, sửa Hiến pháp (bỏ Điều 6 năm 3-1990 về vai trò lãnh đạo của Đảng), buông lỏng quản lí xã hội trong khi kinh tế chưa ổn định, đời sống nhân dân khó khăn, nên khủng hoảng chính trị - xã hội trầm trọng.\nCuộc đảo chính tháng 8-1991 thất bại, Đảng Cộng sản bị đình chỉ hoạt động; ngày 21-12-1991 11 nước lập Cộng đồng các quốc gia độc lập (SNG) và ngày 25-12-1991 Liên Xô chính thức chấm dứt tồn tại.\nPhương án “chỉ đổi mới kinh tế” là mô hình của Việt Nam, không phải Liên Xô."
  },
  {
    "id": "HIST12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sự kiện Liên Xô tan rã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Liên bang Cộng hòa xã hội chủ nghĩa Xô viết chính thức chấm dứt sự tồn tại vào ngày nào?",
    "options": [
      "19-8-1991",
      "25-12-1991",
      "9-11-1989",
      "21-12-1991"
    ],
    "correctIndex": 1,
    "hint": "Hôm đó Goócbachốp từ chức Tổng thống và lá cờ Liên Xô trên điện Cremlin được hạ xuống.",
    "explanation": "Ngày 25-12-1991, Goócbachốp từ chức Tổng thống Liên Xô, cờ búa liềm trên điện Crêmlin được hạ xuống, Liên Xô chấm dứt tồn tại sau gần 69 năm (thành lập 30-12-1922).\n- 21-12-1991: 11 nước cộng hòa ký Hiệp định Alma-Ata thành lập SNG.\n- 19-8-1991: cuộc đảo chính thất bại ở Mátxcơva.\n- 9-11-1989: Bức tường Béc-lin bị phá bỏ.\nDễ nhầm 21-12 với 25-12, cần nhớ 25-12 là mốc chấm dứt chính thức."
  },
  {
    "id": "HIST12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sự sụp đổ của Bức tường Béc-lin",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sự kiện Bức tường Béc-lin bị phá bỏ (9-11-1989) và nước Đức thống nhất (3-10-1990) phản ánh điều gì ở châu Âu?",
    "options": [
      "Sự thành lập Liên minh châu Âu (EU) trên cơ sở Hiệp ước Maxtrich",
      "Sự ra đời của Cộng hòa Dân chủ Đức và sự chia cắt nước Đức thành hai nhà nước",
      "Sự ra đời của Tổ chức Hiệp ước Vácsava nhằm đối trọng với NATO",
      "Sự sụp đổ của chế độ XHCN ở Đông Âu và sự kết thúc sự chia cắt nước Đức"
    ],
    "correctIndex": 3,
    "hint": "Nước Đức bị chia cắt từ năm 1949 thành hai nhà nước.",
    "explanation": "Năm 1949 nước Đức bị chia thành CHLB Đức (Tây Đức, 23-5-1949) và CHDC Đức (Đông Đức, 7-10-1949). Cuối 1988-1989 khủng hoảng chính trị lan rộng ở Đông Âu; ngày 9-11-1989 Bức tường Béc-lin bị phá bỏ, ngày 3-10-1990 nước Đức thống nhất theo hướng CHLB Đức.\nSự ra đời của CHDC Đức diễn ra năm 1949. EU thành lập theo Hiệp ước Maxtrich (1992, có hiệu lực 1-11-1993). Hiệp ước Vácsava thành lập 1955 và giải thể 1-7-1991.\nĐây là biểu tượng cho sự sụp đổ trật tự hai cực."
  },
  {
    "id": "HIST12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Bài học từ sự sụp đổ của Liên Xô và Đông Âu",
    "category": "application",
    "difficulty": "hard",
    "question": "Từ sự sụp đổ của chế độ XHCN ở Liên Xô và Đông Âu, Việt Nam rút ra bài học nào quan trọng cho công cuộc Đổi mới?",
    "options": [
      "Đóng cửa nền kinh tế, hạn chế hợp tác quốc tế để tránh ảnh hưởng từ bên ngoài",
      "Chỉ đổi mới chính trị, đa nguyên đa đảng, còn cơ chế kinh tế kế hoạch hóa tập trung giữ nguyên",
      "Đổi mới toàn diện, lấy kinh tế làm trọng tâm, giữ vững ổn định chính trị và vai trò lãnh đạo của Đảng",
      "Từ bỏ định hướng XHCN và vai trò của Đảng để hội nhập nhanh vào nền kinh tế thế giới"
    ],
    "correctIndex": 2,
    "hint": "Hãy đối chiếu với đường lối Đổi mới từ Đại hội VI (1986): đổi mới kinh tế trước, đổi mới chính trị từng bước thận trọng.",
    "explanation": "Nguyên nhân sụp đổ: mô hình xây dựng CNXH chủ quan, duy ý chí, quan liêu bao cấp; chậm sửa chữa sai lầm; cải tổ sai lầm về chính trị; sự chống phá của các thế lực thù địch.\nBài học cho Việt Nam: (1) đổi mới phải toàn diện, đồng bộ, lấy kinh tế làm trọng tâm; (2) giữ vững sự lãnh đạo của Đảng và định hướng XHCN; (3) ổn định chính trị - xã hội; (4) kết hợp độc lập tự chủ với hội nhập.\nCác phương án còn lại đi ngược với thực tiễn Đổi mới: không bỏ định hướng XHCN, không đóng cửa, không chỉ đổi mới chính trị."
  },
  {
    "id": "HIST12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Indonesia tuyên bố độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước nào ở Đông Nam Á tuyên bố độc lập ngày 17-8-1945?",
    "options": [
      "Philíppin",
      "Việt Nam",
      "Lào",
      "Inđônêxia"
    ],
    "correctIndex": 3,
    "hint": "Lãnh tụ Xucácnô đọc bản Tuyên ngôn độc lập ở Giacácta.",
    "explanation": "Ngày 17-8-1945, Xucácnô đọc Tuyên ngôn độc lập, thành lập nước Cộng hòa Inđônêxia, sau khi Nhật đầu hàng Đồng minh.\n- Việt Nam tuyên bố độc lập ngày 2-9-1945.\n- Lào tuyên bố độc lập ngày 12-10-1945.\n- Philíppin được Mỹ trao trả độc lập ngày 4-7-1946.\nCả ba nước Inđônêxia, Việt Nam, Lào đều giành chính quyền trong năm 1945 nhờ tranh thủ thời cơ Nhật đầu hàng."
  },
  {
    "id": "HIST12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sự ra đời nước CHND Trung Hoa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước Cộng hòa Nhân dân Trung Hoa được thành lập vào ngày nào?",
    "options": [
      "26-1-1950",
      "1-1-1949",
      "15-8-1947",
      "1-10-1949"
    ],
    "correctIndex": 3,
    "hint": "Mao Trạch Đông đọc lời tuyên bố tại quảng trường Thiên An Môn.",
    "explanation": "Sau thắng lợi của cuộc nội chiến chống Quốc dân đảng, ngày 1-10-1949 Mao Trạch Đông tuyên bố thành lập nước CHND Trung Hoa tại Thiên An Môn (Bắc Kinh).\n- 15-8-1947: Ấn Độ được Anh trao quyền tự trị.\n- 26-1-1950: Ấn Độ tuyên bố là nước Cộng hòa.\nSự kiện năm 1949 là mốc lớn: XHCN từ một nước Liên Xô trở thành hệ thống thế giới, đồng thời mở ra cho nhân dân Trung Hoa kỉ nguyên độc lập, tự do."
  },
  {
    "id": "HIST12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Năm châu Phi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Năm nào được gọi là “Năm châu Phi” với 17 nước giành độc lập?",
    "options": [
      "1945",
      "1955",
      "1960",
      "1975"
    ],
    "correctIndex": 2,
    "hint": "Đây là năm mở đầu thập niên 60 của thế kỷ XX, khi thuộc địa của Pháp, Anh ở châu Phi lần lượt sụp đổ.",
    "explanation": "Năm 1960, 17 nước châu Phi giành được độc lập (Camơrun, Tôgô, Mali, Xênêgan, Nigiêria, Mauritani…), nên được gọi là “Năm châu Phi”. Sự kiện đánh dấu hệ thống thuộc địa của chủ nghĩa thực dân cũ ở châu Phi sụp đổ về cơ bản.\nNăm 1945 mở đầu cao trào giải phóng dân tộc ở châu Á; 1955 là Hội nghị Băngđung; 1975 là năm thuộc địa của Bồ Đào Nha (Môdămbích, Ănggôla…) giành độc lập.\nĐể nhớ: 1960 ↔ 17 nước ↔ châu Phi."
  },
  {
    "id": "HIST12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Cách mạng Cuba",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cách mạng Cuba thắng lợi (1-1-1959) dưới sự lãnh đạo của ai, lật đổ chế độ độc tài nào?",
    "options": [
      "Phiđen Caxtơrô; lật đổ chế độ độc tài Xômôza ở Nicaragoa",
      "Chê Ghêvara; lật đổ chế độ độc tài Pinôchê ở Chilê",
      "Hồ Chí Minh; lật đổ chế độ thực dân Pháp ở Đông Dương",
      "Phiđen Caxtơrô; lật đổ chế độ độc tài thân Mỹ Batixta"
    ],
    "correctIndex": 3,
    "hint": "Cuộc tấn công pháo đài Môncađa ngày 26-7-1953 mở đầu cuộc đấu tranh.",
    "explanation": "Ngày 26-7-1953, Phiđen Caxtơrô dẫn đầu cuộc tấn công pháo đài Môncađa, mở đầu cuộc đấu tranh vũ trang. Sau nhiều năm đấu tranh du kích, ngày 1-1-1959 cách mạng thắng lợi, lật đổ chế độ độc tài Batixta thân Mỹ.\nPinôchê là nhà độc tài ở Chilê (sau 1973); Xômôza là nhà độc tài ở Nicaragoa bị lật đổ năm 1979 bởi phong trào Xanđinô. Cách mạng Cuba là thắng lợi đầu tiên của cuộc đấu tranh vũ trang ở khu vực Mỹ Latinh, sau đó Cuba tiến lên CNXH (1961)."
  },
  {
    "id": "HIST12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hội nghị Băngđung 1955",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội nghị Băngđung (Inđônêxia, 4-1955) có ý nghĩa gì đối với phong trào giải phóng dân tộc?",
    "options": [
      "Quyết định trao độc lập ngay cho các thuộc địa của Pháp và Anh ở châu Á, châu Phi",
      "Tuyên bố thành lập tổ chức Liên hợp quốc châu Á - Phi nhằm thay thế Liên hợp quốc",
      "Thành lập chính thức Phong trào Không liên kết gồm các nước không tham gia khối quân sự nào",
      "Hội nghị quốc tế đầu tiên của các nước Á - Phi, đoàn kết chống chủ nghĩa thực dân, đề ra 10 nguyên tắc hợp tác hòa bình"
    ],
    "correctIndex": 3,
    "hint": "Hội nghị có 29 nước Á - Phi tham dự, diễn ra trước Hội nghị Bengrát (1961).",
    "explanation": "Hội nghị Băngđung (18 đến 24-4-1955) là hội nghị quốc tế đầu tiên của các nước Á - Phi (29 nước) không có sự tham dự của các nước đế quốc, thông qua Tuyên bố về hòa bình và hợp tác với 10 nguyên tắc (tôn trọng chủ quyền, toàn vẹn lãnh thổ, không can thiệp nội bộ, bình đẳng, không dùng vũ lực…).\nPhong trào Không liên kết ra đời tại Hội nghị Bengrát (1961). Hội nghị Băngđung không có quyền “trao độc lập” mà chỉ có ý nghĩa tinh thần và chính trị."
  },
  {
    "id": "HIST12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phong trào Không liên kết",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phong trào Không liên kết được thành lập năm 1961 với mục tiêu và nguyên tắc nổi bật nào?",
    "options": [
      "Không tham gia các khối quân sự, đấu tranh vì hòa bình, độc lập dân tộc và chống chủ nghĩa thực dân",
      "Tập hợp các nước theo một hệ tư tưởng duy nhất là chủ nghĩa xã hội khoa học",
      "Thành lập liên minh kinh tế chống lại cả Mỹ và Liên Xô, đối đầu với hai phe",
      "Gia nhập khối quân sự NATO để bảo vệ an ninh của các nước mới giành độc lập"
    ],
    "correctIndex": 0,
    "hint": "Hội nghị thành lập diễn ra ở thủ đô Bengrát (Nam Tư), có 25 nước dự.",
    "explanation": "Phong trào Không liên kết hình thành tại Hội nghị Bengrát (1-6/9/1961) với 25 nước thành viên, do các lãnh tụ như Nêru (Ấn Độ), Titô (Nam Tư), Nátxe (Ai Cập), Xucácnô (Inđônêxia) khởi xướng.\nNguyên tắc: không tham gia các khối quân sự, không cho nước ngoài đặt căn cứ quân sự, đấu tranh chống chủ nghĩa thực dân, vì hòa bình, độc lập dân tộc.\nPhong trào không đứng về phe Mỹ hay Liên Xô, không đồng nhất với tư tưởng nào. Việt Nam là thành viên từ 1976."
  },
  {
    "id": "HIST12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ấn Độ giành độc lập",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ấn Độ tuyên bố là nước Cộng hòa vào thời điểm nào?",
    "options": [
      "1-10-1949",
      "15-8-1945",
      "15-8-1947",
      "26-1-1950"
    ],
    "correctIndex": 3,
    "hint": "Ấn Độ được Anh trao quyền tự trị năm 1947 nhưng sau đó ban hành Hiến pháp mới.",
    "explanation": "Ngày 15-8-1947, Anh phải trao quyền tự trị cho Ấn Độ nhưng chia thành hai nước theo tôn giáo: Ấn Độ (đa số theo Ấn Độ giáo) và Pakistan (đa số theo Hồi giáo). Sau cuộc đấu tranh tiếp tục của nhân dân, ngày 26-1-1950 Ấn Độ ban hành Hiến pháp và tuyên bố là nước Cộng hòa.\nNgày 1-10-1949 là ngày thành lập nước CHND Trung Hoa. Phương án 15-8-1945 là ngày Nhật đầu hàng Đồng minh, không liên quan trực tiếp đến độc lập của Ấn Độ."
  },
  {
    "id": "HIST12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Chấm dứt chế độ Apartheid ở Nam Phi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự kiện Nenxơn Manđêla được bầu làm tổng thống da đen đầu tiên của Cộng hòa Nam Phi (1994) có ý nghĩa gì?",
    "options": [
      "Mở đầu cuộc đấu tranh đòi độc lập của các nước Tây Phi thuộc địa của Pháp, Anh",
      "Đánh dấu chủ nghĩa thực dân kiểu mới đã bị xóa bỏ hoàn toàn ở châu Phi và thế giới",
      "Là một cuộc đảo chính quân sự của người da đen lật đổ chính quyền người da trắng",
      "Chấm dứt chế độ phân biệt chủng tộc Apácthai, hoàn thành cuộc đấu tranh giải phóng dân tộc ở châu Phi"
    ],
    "correctIndex": 3,
    "hint": "Sự kiện diễn ra năm 1994, sau khi chế độ phân biệt chủng tộc bị xóa bỏ về mặt pháp lí (1993).",
    "explanation": "Chế độ Apácthai là chính sách phân biệt chủng tộc cực kì tàn bạo của chính quyền người da trắng ở Nam Phi. Dưới áp lực đấu tranh trong và ngoài nước của Đại hội dân tộc Phi (ANC) và Manđêla (bị giam 27 năm), chế độ này bị xóa bỏ về pháp lí năm 1993. Tháng 4-1994, Manđêla trở thành tổng thống da đen đầu tiên.\nSự kiện đánh dấu thắng lợi căn bản của cuộc đấu tranh giải phóng dân tộc ở châu Phi, nhưng chưa phải là “xóa bỏ hoàn toàn mọi hình thức thực dân kiểu mới”.\nĐây không phải đảo chính mà là kết quả bầu cử dân chủ."
  },
  {
    "id": "HIST12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm cách mạng Cuba",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt nổi bật của cách mạng Cuba (1959) so với phong trào giải phóng dân tộc ở châu Á, châu Phi là gì?",
    "options": [
      "Giành độc lập từ tay thực dân Pháp sau chiến thắng quân sự tương tự như ở Việt Nam",
      "Chỉ dùng biện pháp thương lượng hòa bình để giành độc lập từ tay thực dân Tây Ban Nha",
      "Nổ ra ở “sân sau” của Mỹ, lật đổ chế độ độc tài thân Mỹ, sớm tiến lên CNXH, là nước XHCN đầu tiên ở Tây bán cầu",
      "Giành độc lập từ thực dân Anh nhưng vẫn giữ nguyên chế độ chính trị cũ"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý vị trí địa lí của Cuba và đối thủ mà cách mạng phải đối đầu.",
    "explanation": "Cuba nằm sát nước Mỹ, thuộc khu vực mà Mỹ coi là “sân sau”. Cách mạng Cuba không chống thực dân cũ mà chống chế độ độc tài thân Mỹ (Batixta), sau đó tiến hành cải cách ruộng đất, quốc hữu hóa tài sản của các công ty Mỹ và năm 1961 tuyên bố tiến lên CNXH, trở thành nước XHCN đầu tiên ở Tây bán cầu.\nCác nước châu Á, châu Phi chủ yếu chống thực dân cũ (Anh, Pháp, Hà Lan…). Cuba dùng đấu tranh vũ trang chứ không chỉ thương lượng.\nVì vậy các phương án liên quan Anh, Pháp hay thương lượng hòa bình đều sai."
  },
  {
    "id": "HIST12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ý nghĩa của phong trào giải phóng dân tộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lớn nhất của phong trào giải phóng dân tộc ở Á, Phi, Mỹ Latinh sau năm 1945 đối với thế giới là gì?",
    "options": [
      "Giúp các nước đế quốc phát triển kinh tế nhanh chóng hơn nhờ nguồn nguyên liệu giá rẻ",
      "Thành lập một liên minh quân sự thống nhất của các nước thuộc địa cũ để đối đầu với phương Tây",
      "Chấm dứt hoàn toàn Chiến tranh lạnh giữa Mỹ và Liên Xô, mở ra thời kì hòa bình vĩnh viễn",
      "Sụp đổ hệ thống thuộc địa của chủ nghĩa thực dân, thay đổi bản đồ chính trị thế giới, hình thành hơn 100 quốc gia độc lập"
    ],
    "correctIndex": 3,
    "hint": "Hãy nghĩ đến hệ quả về mặt chính trị - lãnh thổ: số lượng quốc gia độc lập trước và sau 1945.",
    "explanation": "Thắng lợi của phong trào giải phóng dân tộc làm sụp đổ hệ thống thuộc địa của chủ nghĩa thực dân cũ và mới, hơn 100 quốc gia giành độc lập, làm thay đổi cục diện chính trị thế giới, đưa các dân tộc trở thành chủ thể trong quan hệ quốc tế, góp phần làm suy yếu chủ nghĩa đế quốc.\nPhong trào không chấm dứt Chiến tranh lạnh (kết thúc 1989-1991), cũng không nhằm thành lập liên minh quân sự thống nhất; trái lại, nhiều nước theo đường lối không liên kết.\nVì vậy phương án nêu đúng là hệ quả chính trị - lãnh thổ."
  },
  {
    "id": "HIST12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thời gian, địa điểm thành lập ASEAN",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập vào thời gian và địa điểm nào?",
    "options": [
      "Ngày 23-2-1976 tại Bali (Inđônêxia)",
      "Ngày 28-7-1995 tại Banđa Xơri Bagaoan (Brunây)",
      "Ngày 8-8-1967 tại Giacácta (Inđônêxia)",
      "Ngày 8-8-1967 tại Băng Cốc (Thái Lan)"
    ],
    "correctIndex": 3,
    "hint": "Văn kiện thành lập mang tên địa điểm ký kết, một thủ đô thuộc Đông Nam Á lục địa; năm thành lập là 1967.",
    "explanation": "Ngày 8-8-1967, đại diện 5 nước Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan họp tại Băng Cốc (Thái Lan) và ký Tuyên bố Băng Cốc, chính thức thành lập ASEAN. Ngày 8-8 hằng năm là Ngày ASEAN.\n- Phương án Giacácta nhầm với nơi đặt Ban Thư ký ASEAN (trụ sở ở Giacácta).\n- 23-2-1976 là Hội nghị cấp cao lần thứ nhất ở Bali, ký Hiệp ước thân thiện và hợp tác (Hiệp ước Bali).\n- 28-7-1995 là ngày Việt Nam gia nhập ASEAN."
  },
  {
    "id": "HIST12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các nước sáng lập ASEAN",
    "category": "theory",
    "difficulty": "easy",
    "question": "Năm nước sáng lập ASEAN năm 1967 là những nước nào?",
    "options": [
      "Thái Lan, Philíppin, Lào, Campuchia, Xingapo",
      "Inđônêxia, Malaixia, Philíppin, Brunây, Việt Nam",
      "Inđônêxia, Mianma, Thái Lan, Xingapo, Brunây",
      "Inđônêxia, Malaixia, Philíppin, Xingapo, Thái Lan"
    ],
    "correctIndex": 3,
    "hint": "Đây đều là các nước chưa theo con đường XHCN và không phải là Đông Dương.",
    "explanation": "Năm thành viên sáng lập ASEAN (1967) là Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan.\n- Brunây gia nhập ngày 7-1-1984 (thành viên thứ sáu).\n- Việt Nam gia nhập ngày 28-7-1995 (thành viên thứ bảy).\n- Lào và Mianma gia nhập ngày 23-7-1997.\n- Campuchia gia nhập ngày 30-4-1999, hoàn thành mục tiêu ASEAN-10.\nCác phương án còn lại lẫn các nước gia nhập sau vào nhóm sáng lập."
  },
  {
    "id": "HIST12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mục tiêu của ASEAN",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo Tuyên bố Băng Cốc (1967), mục tiêu chính của ASEAN là gì?",
    "options": [
      "Chỉ phối hợp lập trường đối ngoại của các nước thành viên tại Liên hợp quốc và các diễn đàn lớn",
      "Hình thành một nhà nước liên bang thống nhất của các nước Đông Nam Á như Liên minh châu Âu",
      "Thành lập liên minh quân sự chặt chẽ nhằm chống lại các nước XHCN trong khu vực",
      "Phát triển kinh tế, văn hóa thông qua hợp tác chung và duy trì hòa bình, ổn định khu vực"
    ],
    "correctIndex": 3,
    "hint": "Tuyên bố Băng Cốc nhấn mạnh hợp tác kinh tế - văn hóa trước, không phải liên minh quân sự.",
    "explanation": "Mục tiêu của ASEAN theo Tuyên bố Băng Cốc là phát triển kinh tế và văn hóa thông qua những nỗ lực hợp tác chung giữa các nước thành viên, trên tinh thần duy trì hòa bình và ổn định khu vực.\nASEAN không phải liên minh quân sự (khác với SEATO, thành lập năm 1954) và cũng không phải một nhà nước liên bang. Điều này giải thích vì sao sau này ASEAN có thể kết nạp các nước có chế độ chính trị khác nhau như Việt Nam, Lào, Campuchia.\nLưu ý: về sau, ASEAN còn mở rộng hợp tác sang chính trị - an ninh."
  },
  {
    "id": "HIST12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Việt Nam gia nhập ASEAN",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việt Nam gia nhập ASEAN vào ngày nào và là thành viên thứ mấy?",
    "options": [
      "Ngày 28-7-1995, thành viên thứ sáu",
      "Ngày 23-7-1997, thành viên thứ tám",
      "Ngày 28-7-1995, thành viên thứ bảy",
      "Ngày 30-4-1999, thành viên thứ mười"
    ],
    "correctIndex": 2,
    "hint": "Việt Nam gia nhập sau Brunây (1984) và trước Lào, Mianma (1997).",
    "explanation": "Ngày 28-7-1995, tại Hội nghị Bộ trưởng Ngoại giao ASEAN ở Banđa Xơri Bagaoan (Brunây), Việt Nam được kết nạp là thành viên thứ bảy.\nThứ tự gia nhập: Brunây (1984) - thứ 6; Việt Nam (1995) - thứ 7; Lào, Mianma (1997) - thứ 8, 9; Campuchia (1999) - thứ 10.\nCần nhớ Việt Nam gia nhập năm 1995, cùng năm bình thường hóa quan hệ với Mỹ (12-7-1995); đây là bước ngoặt trong hội nhập khu vực và quốc tế."
  },
  {
    "id": "HIST12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân tố thúc đẩy ASEAN mở rộng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhân tố quan trọng nào tạo điều kiện để ASEAN mở rộng thành 10 thành viên vào cuối thập niên 90 của thế kỉ XX?",
    "options": [
      "Việc Liên Xô trực tiếp giúp đỡ và bảo trợ ASEAN kết nạp thêm các thành viên mới",
      "Chiến tranh lạnh chấm dứt và vấn đề Campuchia được giải quyết (Hiệp định Pari 1991)",
      "Sự sụp đổ của Tổ chức Hiệp ước Đông Nam Á (SEATO), vốn thành lập năm 1954",
      "Liên minh quân sự chính thức giữa ASEAN và Mỹ sau khi Chiến tranh lạnh kết thúc"
    ],
    "correctIndex": 1,
    "hint": "Quan hệ giữa các nước Đông Dương và ASEAN từng đối đầu vì vấn đề Campuchia.",
    "explanation": "Từ cuối thập niên 80, Chiến tranh lạnh chấm dứt, vấn đề Campuchia được giải quyết bằng Hiệp định Pari (23-10-1991). Quan hệ giữa các nước Đông Dương và ASEAN chuyển từ đối đầu sang đối thoại, hợp tác, nhờ đó Việt Nam (1995), Lào, Mianma (1997) và Campuchia (1999) lần lượt gia nhập.\nSEATO giải thể năm 1977 chứ không có vai trò kết nạp ASEAN, ASEAN cũng không phải đồng minh quân sự của Mỹ hay Liên Xô. Đây là ví dụ nêu bật vai trò của bối cảnh quốc tế đối với quá trình mở rộng của ASEAN."
  },
  {
    "id": "HIST12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệp ước Bali 1976",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hiệp ước thân thiện và hợp tác ở Đông Nam Á (Hiệp ước Bali, 2-1976) xác định nguyên tắc cơ bản nào trong quan hệ giữa các nước?",
    "options": [
      "Thành lập quân đội chung của các nước thành viên để bảo vệ an ninh toàn khu vực",
      "Các nước thành viên thống nhất đường lối đối ngoại duy nhất và cùng một lập trường quốc tế",
      "Thực hiện thị trường chung và đồng tiền chung như Liên minh châu Âu ngay từ năm 1976",
      "Tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ; không can thiệp nội bộ; giải quyết bất đồng bằng hòa bình"
    ],
    "correctIndex": 3,
    "hint": "Các nguyên tắc này khá giống với nguyên tắc trong Hiến chương Liên hợp quốc.",
    "explanation": "Hiệp ước Bali (TAC) được ký tại Hội nghị cấp cao ASEAN lần thứ nhất ở Bali (23 đến 24-2-1976). Hiệp ước nêu các nguyên tắc: tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ; không can thiệp công việc nội bộ của nhau; không đe dọa hoặc sử dụng vũ lực; giải quyết bất đồng và tranh chấp bằng biện pháp hòa bình; hợp tác phát triển có hiệu quả.\nKhông có chuyện quân đội chung, đối ngoại thống nhất hay đồng tiền chung như EU. Hiệp ước này mở rộng cho cả các nước ngoài khu vực tham gia (Việt Nam tham gia năm 1992)."
  },
  {
    "id": "HIST12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Cộng đồng ASEAN",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cộng đồng ASEAN (chính thức thành lập ngày 31-12-2015) gồm ba trụ cột nào?",
    "options": [
      "Cộng đồng Chính trị - An ninh, Cộng đồng Kinh tế, Cộng đồng Văn hóa - Xã hội",
      "Cộng đồng Quân sự chung, Cộng đồng Kinh tế, Cộng đồng Tài chính - Tiền tệ",
      "Cộng đồng An ninh, Cộng đồng Tiền tệ, Cộng đồng Khoa học - Công nghệ",
      "Cộng đồng Chính trị, Cộng đồng Thương mại - Đầu tư, Cộng đồng Giáo dục - Khoa học"
    ],
    "correctIndex": 0,
    "hint": "Ba trụ cột viết tắt là APSC, AEC, ASCC.",
    "explanation": "Cộng đồng ASEAN gồm 3 trụ cột: Cộng đồng Chính trị - An ninh ASEAN (APSC), Cộng đồng Kinh tế ASEAN (AEC) và Cộng đồng Văn hóa - Xã hội ASEAN (ASCC). Cộng đồng chính thức hình thành ngày 31-12-2015 với tầm nhìn “một tầm nhìn, một bản sắc, một cộng đồng”.\nASEAN không có cộng đồng quân sự chung và chưa có đồng tiền chung. Mốc 2015 đạt được sau khi Hiến chương ASEAN (ký 11-2007, có hiệu lực 15-12-2008) tạo cơ sở pháp lí và thể chế."
  },
  {
    "id": "HIST12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hiến chương ASEAN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc Hiến chương ASEAN có hiệu lực (15-12-2008) có ý nghĩa quan trọng nhất là gì?",
    "options": [
      "Biến ASEAN thành một nhà nước liên bang với chính phủ chung như Liên minh châu Âu",
      "Xóa bỏ nguyên tắc không can thiệp công việc nội bộ và nguyên tắc đồng thuận của ASEAN",
      "Thay thế hoàn toàn Hiệp ước Bali và Tuyên bố Băng Cốc, chấm dứt hiệu lực các văn kiện này",
      "Tạo khuôn khổ pháp lí, thể chế; ASEAN trở thành tổ chức hoạt động theo luật lệ, có tư cách pháp nhân"
    ],
    "correctIndex": 3,
    "hint": "Trước đó ASEAN hoạt động dựa chủ yếu vào các tuyên bố, thỏa thuận mang tính chính trị.",
    "explanation": "Hiến chương ASEAN được các nhà lãnh đạo ký tại Xingapo tháng 11-2007 và có hiệu lực ngày 15-12-2008. Đây là văn kiện pháp lí và thể chế cao nhất của ASEAN, khẳng định ASEAN là tổ chức liên chính phủ có tư cách pháp nhân; xác lập mục tiêu, nguyên tắc, cơ cấu tổ chức và cơ chế ra quyết định.\nHiến chương vẫn duy trì nguyên tắc không can thiệp nội bộ và đồng thuận, nên ASEAN không phải liên bang. Hiệp ước Bali vẫn có hiệu lực, không bị thay thế.\nĐây là bước chuyển từ hợp tác lỏng lẻo sang hợp tác dựa trên luật lệ."
  },
  {
    "id": "HIST12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lợi ích của Việt Nam khi gia nhập ASEAN",
    "category": "application",
    "difficulty": "hard",
    "question": "Việc gia nhập ASEAN (1995) mang lại ý nghĩa lớn nhất nào cho Việt Nam trong quá trình Đổi mới?",
    "options": [
      "Được miễn toàn bộ thuế quan trong thương mại với mọi nước trên thế giới",
      "Được Mỹ viện trợ quân sự thông qua ASEAN để bảo vệ chủ quyền lãnh thổ của Việt Nam",
      "Mở rộng thị trường, tranh thủ vốn và công nghệ, có môi trường hòa bình để hội nhập khu vực, quốc tế",
      "Chấm dứt mọi tranh chấp chủ quyền trên Biển Đông trong khu vực Đông Nam Á"
    ],
    "correctIndex": 2,
    "hint": "Hãy liên hệ chủ trương “đa phương hóa, đa dạng hóa quan hệ đối ngoại” của Đảng.",
    "explanation": "Gia nhập ASEAN giúp Việt Nam phá thế bị bao vây cấm vận, mở rộng thị trường, thu hút vốn đầu tư và công nghệ, tham gia các cơ chế hợp tác như AFTA, ARF, đồng thời nâng cao vị thế quốc tế. Đây là bước đi quan trọng trong đường lối đối ngoại đa phương hóa, đa dạng hóa quan hệ.\nNhưng ASEAN không phải liên minh quân sự cung cấp viện trợ quân sự, không miễn thuế với tất cả các nước và cũng không làm chấm dứt mọi tranh chấp (còn vấn đề Biển Đông).\nNhận định cần lưu ý: hội nhập vừa là cơ hội, vừa là thách thức."
  },
  {
    "id": "HIST12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên tắc đồng thuận và Biển Đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên tắc ra quyết định bằng đồng thuận của ASEAN có hạn chế gì khi giải quyết các vấn đề nhạy cảm như tranh chấp ở Biển Đông?",
    "options": [
      "Khiến ASEAN trở thành một liên minh quân sự nên dễ dàng can thiệp vào nội bộ các nước",
      "Cần sự nhất trí của tất cả thành viên nên khó đạt lập trường chung nhanh chóng và mạnh mẽ",
      "Cho phép quyết định theo đa số phiếu nên các nước nhỏ thường bị các nước lớn áp đặt",
      "Làm cho ASEAN không bao giờ ra được một văn kiện nào về vấn đề Biển Đông"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ xem điều gì xảy ra khi một thành viên có lợi ích khác biệt so với các nước còn lại.",
    "explanation": "ASEAN hoạt động theo nguyên tắc đồng thuận và không can thiệp nội bộ. Ưu điểm: tôn trọng chủ quyền, giữ đoàn kết. Hạn chế: khi các thành viên có lợi ích khác nhau (nhất là các vấn đề nhạy cảm như Biển Đông), việc đạt được lập trường chung nhanh và mạnh khó khăn.\nASEAN đã đạt được một số văn kiện như Tuyên bố về ứng xử của các bên ở Biển Đông (DOC, 4-11-2002) và đang thúc đẩy Bộ quy tắc ứng xử (COC).\nPhương án “theo đa số” sai vì ASEAN không bỏ phiếu theo đa số; phương án “không có văn kiện nào” cũng sai vì ASEAN đã có nhiều văn kiện quan trọng."
  },
  {
    "id": "HIST12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên nhân Mỹ giàu mạnh sau chiến tranh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân chủ yếu giúp nước Mỹ trở thành nước tư bản giàu mạnh nhất thế giới sau Chiến tranh thế giới thứ hai là gì?",
    "options": [
      "Chiếm được nhiều thuộc địa mới của Đức và Nhật Bản, khai thác nguồn tài nguyên khổng lồ",
      "Khai thác kho vàng và khoản bồi thường chiến tranh khổng lồ của Liên Xô",
      "Ở xa chiến trường, không bị tàn phá, thu lợi lớn nhờ bán vũ khí, hàng hóa và có tài nguyên phong phú",
      "Được các nước Tây Âu viện trợ vốn và công nghệ để phục hồi kinh tế sau chiến tranh"
    ],
    "correctIndex": 2,
    "hint": "Vị trí địa lí và việc tham chiến muộn là yếu tố nền tảng.",
    "explanation": "Mỹ có lãnh thổ rộng lớn, tài nguyên phong phú, lực lượng lao động dồi dào, trình độ kĩ thuật cao, nằm xa chiến trường nên không bị chiến tranh tàn phá; lại thu lợi lớn từ việc bán vũ khí và hàng hóa cho các nước tham chiến. Năm 1945 Mỹ nắm hơn một nửa sản lượng công nghiệp thế giới và khoảng ba phần tư dự trữ vàng.\nMỹ không chiếm thuộc địa mới của Đức - Nhật, không nhận bồi thường từ Liên Xô; ngược lại chính Mỹ viện trợ cho Tây Âu qua Kế hoạch Mácsan.\nĐây là cơ sở cho tham vọng bá chủ thế giới của Mỹ."
  },
  {
    "id": "HIST12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kế hoạch Mácsan",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kế hoạch Mácsan (1948) của Mỹ có nội dung chính là gì?",
    "options": [
      "Viện trợ kinh tế để phục hồi các nước Tây Âu, đồng thời lôi kéo, khống chế các nước này",
      "Viện trợ quân sự cho các nước Đông Âu để chống lại ảnh hưởng của Liên Xô",
      "Xóa nợ chiến tranh và viện trợ không hoàn lại cho các nước thuộc địa cũ ở châu Á",
      "Thành lập khối quân sự NATO nhằm bảo vệ các nước Tây Âu trước nguy cơ từ Liên Xô"
    ],
    "correctIndex": 0,
    "hint": "Kế hoạch được đề xuất tháng 6-1947 bởi Ngoại trưởng Mỹ Giooc Mácsan.",
    "explanation": "Kế hoạch Mácsan (chính thức triển khai từ 1948) là chương trình viện trợ của Mỹ cho 16 nước Tây Âu (hơn 17 tỉ USD trong 4 năm) nhằm phục hồi kinh tế, đồng thời tạo điều kiện cho Mỹ khống chế Tây Âu về kinh tế - chính trị và đối trọng với Liên Xô. Liên Xô và các nước Đông Âu từ chối tham gia.\nNATO là liên minh quân sự thành lập 4-4-1949, tách biệt với Kế hoạch Mácsan. Kế hoạch này không dành cho Đông Âu hay các thuộc địa cũ.\nMẹo nhớ: Mácsan - kinh tế - Tây Âu."
  },
  {
    "id": "HIST12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO) do Mỹ cầm đầu được thành lập vào thời gian nào?",
    "options": [
      "Ngày 4-4-1949",
      "Ngày 14-5-1955",
      "Ngày 8-1-1949",
      "Ngày 12-3-1947"
    ],
    "correctIndex": 0,
    "hint": "Tổ chức này ra đời trong cùng năm với SEV và nước CHND Trung Hoa.",
    "explanation": "Ngày 4-4-1949, tại Oasinhtơn, Mỹ cùng 11 nước Tây Âu và Bắc Mỹ ký Hiệp ước Bắc Đại Tây Dương, thành lập NATO - liên minh quân sự lớn nhất của các nước TBCN, nhằm chống Liên Xô và các nước XHCN.\n- 14-5-1955: thành lập Tổ chức Hiệp ước Vácsava (phe XHCN).\n- 8-1-1949: thành lập SEV.\n- 12-3-1947: Tổng thống Truman đưa ra Học thuyết Truman.\nChú ý phân biệt NATO (quân sự, Mỹ) và SEV (kinh tế, Liên Xô)."
  },
  {
    "id": "HIST12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chiến lược toàn cầu của Mỹ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nội dung nào dưới đây không nằm trong các mục tiêu của “chiến lược toàn cầu” mà Mỹ theo đuổi sau Chiến tranh thế giới thứ hai?",
    "options": [
      "Ngăn chặn, đẩy lùi và tiến tới tiêu diệt chủ nghĩa xã hội trên phạm vi toàn thế giới",
      "Khống chế, chi phối các nước tư bản đồng minh để thiết lập sự bá chủ thế giới",
      "Giúp đỡ phong trào giải phóng dân tộc để phá vỡ hệ thống thuộc địa của châu Âu",
      "Đàn áp phong trào giải phóng dân tộc, phong trào công nhân và phong trào cách mạng thế giới"
    ],
    "correctIndex": 2,
    "hint": "Chiến lược này nhằm thiết lập sự bá chủ thế giới của Mỹ; đọc kĩ chữ “không”.",
    "explanation": "Chiến lược toàn cầu của Mỹ có ba mục tiêu chính: (1) ngăn chặn, đẩy lùi và tiến tới tiêu diệt chủ nghĩa xã hội; (2) đàn áp phong trào giải phóng dân tộc, phong trào công nhân và cộng sản quốc tế, phong trào hòa bình, dân chủ thế giới; (3) khống chế, nô dịch các nước tư bản đồng minh.\nMỹ không ủng hộ phong trào giải phóng dân tộc mà trái lại còn đàn áp (ví dụ can thiệp ở Triều Tiên, Việt Nam). Vì vậy phương án “giúp đỡ phong trào giải phóng dân tộc” là nội dung không thuộc chiến lược toàn cầu."
  },
  {
    "id": "HIST12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sự ra đời của Liên minh châu Âu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Liên minh châu Âu (EU) chính thức ra đời trên cơ sở Hiệp ước nào và có hiệu lực từ thời điểm nào?",
    "options": [
      "Hiệp ước Pari (ký 1951), có hiệu lực năm 1952",
      "Hiệp ước Lixbon (ký 1992), có hiệu lực năm 1999",
      "Hiệp ước Rôma (ký 1957), có hiệu lực ngày 1-1-1958",
      "Hiệp ước Maxtrich (ký 1992), có hiệu lực ngày 1-11-1993"
    ],
    "correctIndex": 3,
    "hint": "Hiệp ước ký tại một thành phố của Hà Lan vào tháng 2-1992.",
    "explanation": "Hiệp ước Maxtrich (Hà Lan) ký ngày 7-2-1992, có hiệu lực từ 1-11-1993, đổi tên Cộng đồng châu Âu (EC) thành Liên minh châu Âu (EU), mở rộng hợp tác sang chính trị, đối ngoại và an ninh, thông qua đồng tiền chung.\n- Hiệp ước Pari (1951): thành lập Cộng đồng Than - Thép châu Âu.\n- Hiệp ước Rôma (1957): thành lập Cộng đồng kinh tế châu Âu (EEC) và Cộng đồng nguyên tử châu Âu.\nĐồng euro được đưa vào giao dịch từ 1-1-1999 và lưu hành tiền mặt từ 1-1-2002."
  },
  {
    "id": "HIST12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Cộng đồng Kinh tế châu Âu (EEC)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sáu nước sáng lập Cộng đồng Kinh tế châu Âu (EEC) năm 1957 gồm những nước nào?",
    "options": [
      "Pháp, Tây Đức, Ý, Bỉ, Hà Lan, Lúcxămbua",
      "Pháp, Anh, Ý, Hà Lan, Đan Mạch, Ai-len",
      "Đức, Pháp, Ý, Thụy Sĩ, Áo, Bỉ",
      "Anh, Pháp, Đức, Ý, Tây Ban Nha, Bồ Đào Nha"
    ],
    "correctIndex": 0,
    "hint": "Đây là sáu nước đã thành lập Cộng đồng Than - Thép châu Âu từ năm 1951.",
    "explanation": "Ngày 25-3-1957, sáu nước Pháp, Tây Đức, Ý, Bỉ, Hà Lan, Lúcxămbua ký Hiệp ước Rôma thành lập Cộng đồng Kinh tế châu Âu (EEC), có hiệu lực từ 1-1-1958. Đến năm 1967, ba tổ chức (Than - Thép, EEC, Nguyên tử) hợp nhất thành Cộng đồng châu Âu (EC).\nAnh chỉ gia nhập cùng Ai-len, Đan Mạch năm 1973; Tây Ban Nha, Bồ Đào Nha gia nhập năm 1986; Thụy Sĩ vẫn không là thành viên EU.\nBài học: EEC là bước đầu của tiến trình nhất thể hóa châu Âu."
  },
  {
    "id": "HIST12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hiến pháp Nhật Bản 1946",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điều khoản nổi bật của Hiến pháp Nhật Bản năm 1946 (có hiệu lực 1947) là gì?",
    "options": [
      "Cho phép Nhật Bản phát triển vũ khí hạt nhân để bảo vệ an ninh quốc gia",
      "Từ bỏ quyền tuyên chiến và không duy trì lực lượng vũ trang nhằm gây chiến (Điều 9)",
      "Quy định Nhật Bản là thuộc địa của Mỹ và chịu sự cai trị của quân Mỹ vĩnh viễn",
      "Trao toàn quyền quyết định mọi công việc quốc gia cho Nhật hoàng như trước chiến tranh"
    ],
    "correctIndex": 1,
    "hint": "Điều khoản này thường được gọi là điều khoản hòa bình của Hiến pháp Nhật Bản.",
    "explanation": "Dưới sự chiếm đóng của quân Mỹ (1945-1952), Nhật Bản tiến hành cải cách dân chủ: cải cách ruộng đất, giải thể các tập đoàn tài phiệt (zaibatsu), thanh lọc quân phiệt, ban hành Hiến pháp 1946 (có hiệu lực 3-5-1947). Điều 9 từ bỏ quyền tuyên chiến, không duy trì quân đội để tiến hành chiến tranh.\nNhật hoàng chỉ còn là biểu tượng quốc gia, quyền lực thuộc nhân dân. Nhật Bản là nước độc lập sau 1952, không phải thuộc địa của Mỹ, và theo ba nguyên tắc phi hạt nhân."
  },
  {
    "id": "HIST12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Nhật Bản vươn lên cường quốc kinh tế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ năm 1968, Nhật Bản vươn lên đứng thứ mấy trong thế giới tư bản về tổng sản phẩm quốc dân?",
    "options": [
      "Thứ hai, sau Mỹ",
      "Thứ nhất, vượt qua Mỹ",
      "Thứ tư, sau Mỹ, Anh, Pháp",
      "Thứ ba, sau Mỹ và Đức"
    ],
    "correctIndex": 0,
    "hint": "Giai đoạn 1960-1973 được gọi là giai đoạn phát triển “thần kì” của Nhật Bản.",
    "explanation": "Nhật Bản từ 1960 đến 1973 tăng trưởng “thần kì” với tốc độ trung bình khoảng 10% mỗi năm; năm 1968 trở thành cường quốc kinh tế đứng thứ hai thế giới tư bản (sau Mỹ). Đến thập niên 70 Nhật Bản là một trong ba trung tâm kinh tế - tài chính của thế giới.\nNhật chưa bao giờ vượt Mỹ về tổng sản phẩm quốc dân trong giai đoạn này; Đức không vượt Nhật tại thời điểm đó.\nCần phân biệt thứ hạng trong thế giới tư bản với toàn thế giới (khi đó Liên Xô cũng là cường quốc công nghiệp lớn)."
  },
  {
    "id": "HIST12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Ba trung tâm kinh tế - tài chính thế giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ đầu thập niên 70 của thế kỉ XX, thế giới hình thành “ba trung tâm kinh tế - tài chính” là:",
    "options": [
      "Mỹ, Liên Xô, Trung Quốc",
      "Liên Xô, Tây Âu, Nhật Bản",
      "Mỹ, Tây Âu, Nhật Bản",
      "Mỹ, Nhật Bản, Hàn Quốc"
    ],
    "correctIndex": 2,
    "hint": "Đây là ba trung tâm của thế giới tư bản đang cạnh tranh gay gắt với nhau.",
    "explanation": "Sau thời kỳ phục hồi, Tây Âu và Nhật Bản vươn lên mạnh mẽ cạnh tranh với Mỹ. Từ đầu những năm 70, thế giới tư bản hình thành ba trung tâm kinh tế - tài chính lớn: Mỹ, Tây Âu (EC), Nhật Bản. Sự suy giảm tương đối của Mỹ do cạnh tranh và do cuộc khủng hoảng dầu mỏ 1973 là một trong những nhân tố thúc đẩy xu thế đa cực.\nLiên Xô thuộc phe XHCN, Trung Quốc và Hàn Quốc chưa là trung tâm kinh tế - tài chính toàn cầu vào lúc đó."
  },
  {
    "id": "HIST12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân tố chung giúp Tây Âu và Nhật Bản phát triển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhân tố chung nào giúp Tây Âu và Nhật Bản phục hồi và phát triển nhanh chóng sau Chiến tranh thế giới thứ hai?",
    "options": [
      "Thu khoản bồi thường chiến tranh khổng lồ từ Liên Xô để tái thiết đất nước",
      "Khai thác nguồn tài nguyên và thị trường ở các thuộc địa mới ở châu Phi và Mỹ Latinh",
      "Dành phần lớn ngân sách quốc gia để phát triển quân sự và chạy đua vũ trang",
      "Nhận viện trợ của Mỹ, nhà nước điều tiết kinh tế và ứng dụng thành tựu khoa học - kĩ thuật"
    ],
    "correctIndex": 3,
    "hint": "Hãy tìm điểm chung giữa Kế hoạch Mácsan ở Tây Âu và vai trò của Mỹ ở Nhật Bản.",
    "explanation": "Tây Âu nhận viện trợ qua Kế hoạch Mácsan (1948), Nhật Bản nhận viện trợ và cải cách dưới sự chiếm đóng của Mỹ; cả hai đều có vai trò điều tiết của nhà nước (kế hoạch hóa, hỗ trợ doanh nghiệp), nhanh chóng ứng dụng thành tựu của cuộc cách mạng khoa học - kĩ thuật, và chi tiêu quân sự thấp (nhất là Nhật Bản).\nHọ không còn thuộc địa lớn để khai thác (hệ thống thuộc địa đang tan rã), không nhận bồi thường từ Liên Xô, không phát triển quân sự là chính.\nĐây là câu vận dụng so sánh điểm chung giữa hai khu vực."
  },
  {
    "id": "HIST12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Học thuyết Truman",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện nào được coi là mở đầu cho cuộc Chiến tranh lạnh?",
    "options": [
      "Học thuyết Truman (12-3-1947)",
      "Thành lập NATO (4-1949)",
      "Hội nghị Ianta (2-1945)",
      "Cuộc khủng hoảng tên lửa Cuba (10-1962)"
    ],
    "correctIndex": 0,
    "hint": "Một diễn văn trước Quốc hội Mỹ đầu năm 1947 đề ra chính sách “ngăn chặn” sự bành trướng của Liên Xô, kèm viện trợ cho Hy Lạp và Thổ Nhĩ Kì.",
    "explanation": "Ngày 12-3-1947, Tổng thống Mỹ Truman đọc diễn văn trước Quốc hội, đưa ra Học thuyết Truman, tuyên bố chính sách ngăn chặn chủ nghĩa cộng sản, viện trợ Hy Lạp, Thổ Nhĩ Kì. Đây được coi là văn kiện mở đầu Chiến tranh lạnh, một cuộc đối đầu toàn diện (chính trị, kinh tế, quân sự, tư tưởng) giữa hai phe nhưng không trực tiếp nổ ra chiến tranh.\nIanta (1945) là hội nghị phân chia phạm vi ảnh hưởng, NATO (1949) và khủng hoảng tên lửa Cuba (1962) là các sự kiện thể hiện sự phát triển, cao trào của đối đầu."
  },
  {
    "id": "HIST12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hội nghị Manta 1989",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến tranh lạnh được tuyên bố chấm dứt tại cuộc gặp nào giữa Goócbachốp và Busơ (cha)?",
    "options": [
      "Hội nghị Henxinki ở Phần Lan, tháng 8-1975",
      "Cuộc gặp ở đảo Manta (Địa Trung Hải), tháng 12-1989",
      "Cuộc gặp ở Giơnevơ (Thụy Sĩ) giữa Goócbachốp và Rigân, tháng 11-1985",
      "Hội nghị Ianta ở Crưm (Liên Xô), tháng 2-1945"
    ],
    "correctIndex": 1,
    "hint": "Cuộc gặp diễn ra ngay sau khi Bức tường Béc-lin bị phá bỏ.",
    "explanation": "Ngày 2 đến 3-12-1989, tại đảo Manta (Địa Trung Hải), Tổng bí thư Goócbachốp (Liên Xô) và Tổng thống Busơ (Mỹ) tuyên bố chấm dứt Chiến tranh lạnh. Trước đó, Bức tường Béc-lin bị phá bỏ (9-11-1989).\n- Hội nghị Henxinki (1975) là văn kiện hòa hoãn Đông - Tây ở châu Âu.\n- Hội nghị Giơnevơ (11-1985) là cuộc gặp đầu tiên giữa Goócbachốp và Rigân, chưa tuyên bố chấm dứt Chiến tranh lạnh.\nNhớ: Manta 1989 là mốc chấm dứt chính thức."
  },
  {
    "id": "HIST12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Khủng hoảng tên lửa Cuba 1962",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc khủng hoảng tên lửa Cuba (10-1962) được giải quyết bằng thỏa thuận nào giữa Liên Xô và Mỹ?",
    "options": [
      "Hai nước cùng sử dụng vũ khí hạt nhân ngăn chặn Cuba",
      "Liên Xô rút tên lửa khỏi Cuba, Mỹ cam kết không xâm lược Cuba",
      "Liên Xô xóa bỏ khối Vácsava",
      "Mỹ rút toàn bộ quân khỏi châu Âu"
    ],
    "correctIndex": 1,
    "hint": "Hai nhà lãnh đạo lúc đó là Kennơđi (Mỹ) và Khơrútxốp (Liên Xô).",
    "explanation": "Tháng 10-1962, Liên Xô bí mật đặt tên lửa hạt nhân ở Cuba, Mỹ phong tỏa hải quân Cuba, thế giới đứng bên bờ chiến tranh hạt nhân. Sau 13 ngày căng thẳng, hai bên thỏa thuận: Liên Xô rút tên lửa khỏi Cuba, Mỹ cam kết không xâm lược Cuba (và bí mật rút tên lửa khỏi Thổ Nhĩ Kì).\nCác phương án còn lại đều không phải kết quả của cuộc khủng hoảng này. Sự kiện cho thấy giới hạn của đối đầu hạt nhân và thúc đẩy xu thế đối thoại."
  },
  {
    "id": "HIST12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bức tường Béc-lin",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bức tường Béc-lin được xây dựng năm 1961 chia thành phố Béc-lin thành hai phần, biểu tượng của sự đối đầu nào?",
    "options": [
      "Giữa Liên Xô và Trung Quốc về bất đồng đường lối trong phong trào cộng sản",
      "Giữa Mỹ và Nhật Bản về quyền kiểm soát khu vực châu Á - Thái Bình Dương",
      "Giữa Anh và Pháp trong cuộc tranh giành thuộc địa ở châu Phi",
      "Giữa phe TBCN do Mỹ đứng đầu và phe XHCN do Liên Xô đứng đầu"
    ],
    "correctIndex": 3,
    "hint": "Thành phố bị chia thành khu vực Đông Béc-lin và Tây Béc-lin.",
    "explanation": "Bức tường Béc-lin do chính quyền CHDC Đức xây từ ngày 13-8-1961 chia cắt Đông Béc-lin (thuộc CHDC Đức) và Tây Béc-lin (do Mỹ, Anh, Pháp kiểm soát), trở thành biểu tượng cụ thể của Chiến tranh lạnh và sự chia cắt châu Âu thành hai phe.\nBức tường bị phá bỏ ngày 9-11-1989, rồi nước Đức thống nhất 3-10-1990. Ba phương án còn lại không có liên quan trực tiếp với tình trạng chia cắt Béc-lin thời kì này."
  },
  {
    "id": "HIST12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Định ước Henxinki 1975",
    "category": "theory",
    "difficulty": "medium",
    "question": "Định ước Henxinki (1-8-1975) có ý nghĩa như thế nào đối với quan hệ quốc tế ở châu Âu?",
    "options": [
      "Thành lập Liên minh châu Âu (EU) với đồng tiền chung và thị trường chung",
      "Giải thể NATO và Tổ chức Hiệp ước Vácsava, chấm dứt hoàn toàn sự đối đầu giữa hai khối quân sự",
      "Xác định lại biên giới nước Đức mới và chính thức thống nhất hai nhà nước Đức",
      "Khẳng định các nguyên tắc quan hệ giữa các quốc gia (tôn trọng chủ quyền, biên giới, không dùng vũ lực) và mở ra hòa hoãn Đông - Tây"
    ],
    "correctIndex": 3,
    "hint": "Có 33 nước châu Âu cùng Mỹ và Canada ký văn kiện này.",
    "explanation": "Ngày 1-8-1975, 33 nước châu Âu cùng Mỹ và Canada ký Định ước Henxinki. Nội dung khẳng định các nguyên tắc: tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ, biên giới bất khả xâm phạm, không dùng hoặc đe dọa dùng vũ lực, giải quyết tranh chấp bằng hòa bình, hợp tác kinh tế, khoa học - kĩ thuật. Đây là dấu mốc quan trọng của xu thế hòa hoãn Đông - Tây.\nNATO và Vácsava không bị giải thể ở thời điểm này; EU ra đời năm 1993."
  },
  {
    "id": "HIST12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Xu thế thế giới sau Chiến tranh lạnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xu thế chủ yếu của thế giới sau Chiến tranh lạnh là gì?",
    "options": [
      "Chiến tranh thế giới thứ ba sắp nổ ra giữa các siêu cường mới nổi lên",
      "Thế giới trở lại thế giằng co hai cực Xô - Mỹ như trong thời kì Chiến tranh lạnh",
      "Hòa bình, hợp tác phát triển; trật tự mới hình thành theo hướng đa cực, các nước lấy kinh tế làm trọng tâm",
      "Các nước không còn quan tâm đến phát triển kinh tế mà chỉ tập trung chạy đua vũ trang"
    ],
    "correctIndex": 2,
    "hint": "Sau 1991 Liên Xô không còn, Mỹ chưa thể bá chủ hoàn toàn, nhiều trung tâm quyền lực nổi lên.",
    "explanation": "Sau Chiến tranh lạnh, trật tự hai cực Ianta sụp đổ, thế giới chuyển sang trật tự mới theo xu hướng đa cực với sự vươn lên của Mỹ, EU, Nhật Bản, Nga, Trung Quốc… Các nước điều chỉnh chiến lược, tập trung phát triển kinh tế. Hòa bình, hợp tác là xu thế chủ đạo, dù xung đột cục bộ, khủng bố, chạy đua vũ trang vẫn xảy ra (Nam Tư, Trung Đông, Apganixtan…).\nPhương án “trở lại hai cực” sai vì Liên Xô đã tan rã; “chiến tranh thế giới thứ ba” không phải xu thế chủ đạo."
  },
  {
    "id": "HIST12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên nhân chấm dứt Chiến tranh lạnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân quan trọng khiến Mỹ và Liên Xô phải chấm dứt Chiến tranh lạnh là gì?",
    "options": [
      "Hai nước đã hoàn toàn thống nhất về tư tưởng và mục tiêu chính trị trên phạm vi thế giới",
      "Liên hợp quốc áp đặt lệnh cấm hai nước sử dụng và sản xuất vũ khí hạt nhân",
      "Mỹ đã giành thắng lợi trước Liên Xô bằng một cuộc chiến tranh trực tiếp quy mô lớn",
      "Chạy đua vũ trang kéo dài gây tốn kém, suy giảm so với Nhật Bản, Tây Âu; Liên Xô lâm vào khủng hoảng toàn diện"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ điều kiện kinh tế - xã hội của Liên Xô cuối thập niên 80.",
    "explanation": "Chạy đua vũ trang làm cả Mỹ và Liên Xô tốn kém khổng lồ, suy giảm vị thế so với Nhật Bản và Tây Âu. Liên Xô lâm vào khủng hoảng kinh tế - xã hội sâu sắc cuối thập niên 80, buộc phải cải tổ và giảm đối đầu; các nước cũng phải tập trung phát triển kinh tế.\nCuộc đối đầu chưa bao giờ diễn ra thành chiến tranh trực tiếp Xô - Mỹ. Liên hợp quốc không ban hành lệnh cấm như vậy, và hai phe không hề thống nhất tư tưởng. Việc kết thúc Chiến tranh lạnh là sự điều chỉnh chiến lược do nhu cầu thực tế."
  },
  {
    "id": "HIST12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bối cảnh Chiến tranh lạnh và cuộc kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao nói cuộc kháng chiến chống Mỹ cứu nước của nhân dân Việt Nam gắn chặt với bối cảnh Chiến tranh lạnh?",
    "options": [
      "Mỹ coi Việt Nam là tuyến đầu ngăn chặn CNXH lan rộng ở Đông Nam Á (thuyết domino), còn Việt Nam được phe XHCN ủng hộ",
      "Vì Liên hợp quốc trực tiếp can thiệp bằng lực lượng gìn giữ hòa bình vào chiến tranh Việt Nam",
      "Vì Việt Nam là thành viên của khối NATO và nhận viện trợ từ khối này",
      "Vì Liên Xô và Mỹ cùng gửi quân đến Việt Nam để trực tiếp đối đầu với nhau"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ thuyết domino và vai trò của hệ thống XHCN trong việc ủng hộ Việt Nam.",
    "explanation": "Trong chiến lược toàn cầu chống cộng, Mỹ xem miền Nam Việt Nam là mắt xích quan trọng để ngăn chặn “hiệu ứng domino” ở Đông Nam Á, nên đã tiến hành các chiến lược chiến tranh ở miền Nam và chiến tranh phá hoại miền Bắc. Ngược lại, Việt Nam nhận sự giúp đỡ về vật chất, tinh thần của Liên Xô, Trung Quốc và các nước XHCN.\nLiên Xô không đưa quân trực tiếp tham chiến; Việt Nam không thuộc NATO; Liên hợp quốc không can thiệp trực tiếp.\nNhờ đường lối độc lập tự chủ, Việt Nam tranh thủ được sự ủng hộ rộng rãi."
  },
  {
    "id": "HIST12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệp định SALT-1 (1972)",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc Liên Xô và Mỹ ký Hiệp định hạn chế vũ khí tiến công chiến lược (SALT-1) vào ngày 26-5-1972 phản ánh xu hướng nào trong quan hệ quốc tế?",
    "options": [
      "Chiến tranh lạnh leo thang đến đỉnh điểm, hai siêu cường chạy đua vũ trang gay gắt hơn",
      "Hòa hoãn Đông - Tây, hai siêu cường hạn chế đối đầu hạt nhân",
      "Sự chấm dứt hoàn toàn Chiến tranh lạnh giữa hai phe",
      "Liên Xô nhượng bộ Mỹ vô điều kiện về vũ khí hạt nhân"
    ],
    "correctIndex": 1,
    "hint": "Hiệp định ký ở Mátxcơva trong chuyến thăm của Tổng thống Níchxơn, đầu thập niên 70.",
    "explanation": "Ngày 26-5-1972, Xô - Mỹ ký Hiệp định SALT-1 (hạn chế vũ khí tiến công chiến lược) và Hiệp ước hạn chế hệ thống phòng thủ tên lửa (ABM) trong chuyến thăm Liên Xô của Tổng thống Níchxơn. Đây là một biểu hiện rõ rệt của xu thế hòa hoãn Đông - Tây thập niên 70, cùng với Hiệp ước về quan hệ giữa hai nước Đức (1972) và Định ước Henxinki (1975).\nChiến tranh lạnh khi đó vẫn chưa chấm dứt (đến 1989) và Liên Xô không nhượng bộ vô điều kiện, hai bên cùng hạn chế để giảm rủi ro và chi phí quân sự."
  },
  {
    "id": "HIST12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bình thường hóa quan hệ Việt Nam - Hoa Kỳ",
    "category": "application",
    "difficulty": "hard",
    "question": "Việt Nam và Hoa Kỳ chính thức thiết lập quan hệ ngoại giao vào ngày nào?",
    "options": [
      "Ngày 12-7-1995",
      "Ngày 10-9-2023",
      "Ngày 13-7-2000",
      "Ngày 28-7-1995"
    ],
    "correctIndex": 0,
    "hint": "Sự kiện diễn ra trước khi Việt Nam gia nhập ASEAN vài tuần.",
    "explanation": "Ngày 12-7-1995 (sau tuyên bố của Tổng thống Clintơn ngày 11-7-1995), Việt Nam và Hoa Kỳ chính thức thiết lập quan hệ ngoại giao, chấm dứt thế đối đầu kéo dài.\n- 28-7-1995: Việt Nam gia nhập ASEAN.\n- 13-7-2000: hai nước ký Hiệp định Thương mại song phương.\n- 10-9-2023: nâng cấp lên Đối tác chiến lược toàn diện.\nSự kiện này là biểu hiện cụ thể của xu thế hòa bình, hợp tác sau Chiến tranh lạnh."
  },
  {
    "id": "HIST12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thời điểm bắt đầu cách mạng khoa học - công nghệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc cách mạng khoa học - công nghệ hiện đại bắt đầu từ khoảng thời gian nào?",
    "options": [
      "Thập niên 90 của thế kỉ XX",
      "Những năm 40 của thế kỉ XX",
      "Cuối thế kỉ XVIII",
      "Cuối thế kỉ XIX"
    ],
    "correctIndex": 1,
    "hint": "Cuộc cách mạng này gắn với bối cảnh trong và sau Chiến tranh thế giới thứ hai.",
    "explanation": "Cuộc cách mạng khoa học - kĩ thuật hiện đại bắt đầu từ những năm 40 của thế kỉ XX, đạt nhiều thành tựu về khoa học cơ bản, công cụ sản xuất mới, năng lượng mới, vật liệu mới, công nghệ sinh học, thông tin, giao thông vận tải, chinh phục vũ trụ. Từ những năm 70, cách mạng chuyển sang giai đoạn mới với trọng tâm là cách mạng công nghệ (khoa học - công nghệ).\nCuối thế kỉ XVIII là cách mạng công nghiệp lần thứ nhất (máy hơi nước), cuối thế kỉ XIX là cách mạng công nghiệp lần thứ hai (điện). Thập niên 90 là thời kỳ Internet bùng nổ."
  },
  {
    "id": "HIST12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cừu Đôli",
    "category": "theory",
    "difficulty": "easy",
    "question": "Năm 1997, các nhà khoa học Scotland (Anh) công bố thành tựu nào của công nghệ sinh học?",
    "options": [
      "Chế tạo vắc xin phòng bệnh bại liệt",
      "Công bố bản đồ gen người hoàn chỉnh",
      "Nhân bản vô tính thành công cừu Đôli",
      "Phát hiện cấu trúc ADN"
    ],
    "correctIndex": 2,
    "hint": "Đây là động vật có vú đầu tiên được nhân bản từ tế bào trưởng thành.",
    "explanation": "Năm 1997 nhóm nghiên cứu ở Viện Roslin (Scotland) công bố nhân bản vô tính thành công cừu Đôli từ tế bào tuyến vú của cừu mẹ, mở ra triển vọng nhân bản mô, cơ quan.\n- Bản đồ gen người: công bố bản thảo năm 2000, hoàn chỉnh năm 2003.\n- Cấu trúc xoắn kép ADN được Oatxơn và Cric phát hiện năm 1953.\n- Vắc xin bại liệt do Xan Xalk (1955) chế tạo.\nCần phân biệt rõ các mốc của công nghệ sinh học."
  },
  {
    "id": "HIST12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Chinh phục Mặt Trăng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỹ đưa con người đầu tiên lên Mặt Trăng bằng tàu vũ trụ nào, vào năm nào?",
    "options": [
      "Tàu Phương Đông, năm 1961",
      "Tàu Apollo 11, năm 1969",
      "Tàu con thoi, năm 1981",
      "Tàu Xpút-nhích, năm 1957"
    ],
    "correctIndex": 1,
    "hint": "Nhà du hành Nin Amstrong bước những bước đầu tiên trên Mặt Trăng.",
    "explanation": "Ngày 20-7-1969, tàu Apollo 11 của Mỹ đưa Nin Amstrong và Buzz Aldrin hạ cánh xuống Mặt Trăng, Amstrong là người đầu tiên đặt chân lên Mặt Trăng, đánh dấu đỉnh cao của cuộc chạy đua chinh phục vũ trụ giữa Mỹ và Liên Xô.\n- 1957: Liên Xô phóng vệ tinh nhân tạo đầu tiên.\n- 1961: Gagarin bay vào vũ trụ trên tàu Phương Đông.\n- 1981: tàu con thoi Columbia của Mỹ bay lần đầu.\nCần sắp xếp đúng trật tự thời gian các thành tựu."
  },
  {
    "id": "HIST12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Công cụ sản xuất mới",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thành tựu nào sau đây thuộc loại “công cụ sản xuất mới” trong cuộc cách mạng khoa học - kĩ thuật?",
    "options": [
      "Vật liệu pôlime, vật liệu siêu dẫn, siêu bền và siêu nhẹ trong chế tạo",
      "Công nghệ nhân bản vô tính và công nghệ di truyền trong lĩnh vực sinh học",
      "Năng lượng nguyên tử, năng lượng mặt trời và các nguồn năng lượng mới khác",
      "Máy tính điện tử, máy tự động, hệ thống máy tự động và người máy (rôbốt)"
    ],
    "correctIndex": 3,
    "hint": "Công cụ sản xuất mới thay thế hoặc hỗ trợ sức lao động của con người trong sản xuất.",
    "explanation": "Công cụ sản xuất mới gồm máy tính điện tử (ENIAC ra đời 1946), máy tự động, hệ thống máy tự động, người máy (rôbốt)…\n- Năng lượng nguyên tử, mặt trời, gió, thủy triều là nguồn năng lượng mới.\n- Pôlime, vật liệu siêu dẫn, siêu bền, siêu nhẹ là vật liệu mới.\n- Nhân bản vô tính thuộc công nghệ sinh học.\nCách phân loại này giúp tránh nhầm giữa năng lượng - vật liệu - công cụ sản xuất."
  },
  {
    "id": "HIST12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm của cách mạng khoa học - công nghệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đặc điểm nổi bật nhất của cách mạng khoa học - công nghệ hiện đại là gì?",
    "options": [
      "Khoa học trở thành lực lượng sản xuất trực tiếp",
      "Công nghệ phát triển độc lập với khoa học",
      "Chỉ diễn ra trong lĩnh vực quân sự",
      "Chỉ diễn ra ở các nước phương Tây"
    ],
    "correctIndex": 0,
    "hint": "Khoa học không chỉ nghiên cứu lí thuyết mà còn nhanh chóng được đưa vào sản xuất.",
    "explanation": "Điểm khác biệt của cách mạng khoa học - công nghệ so với các cuộc cách mạng công nghiệp trước là khoa học trở thành lực lượng sản xuất trực tiếp: mọi phát minh khoa học nhanh chóng được ứng dụng vào sản xuất, khoảng cách từ phát minh đến ứng dụng ngày càng rút ngắn; khoa học gắn liền với kĩ thuật và công nghệ.\nCách mạng này diễn ra ở nhiều lĩnh vực (không chỉ quân sự), phạm vi toàn cầu (không chỉ phương Tây), và khoa học - công nghệ gắn bó chặt chẽ chứ không độc lập."
  },
  {
    "id": "HIST12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tổ chức Thương mại thế giới (WTO)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tổ chức Thương mại thế giới (WTO) bắt đầu hoạt động từ thời điểm nào, kế thừa tổ chức nào?",
    "options": [
      "Ngày 1-1-1995, kế thừa Hiệp định chung về thuế quan và thương mại (GATT)",
      "Năm 1989, kế thừa Diễn đàn hợp tác kinh tế châu Á - Thái Bình Dương (APEC)",
      "Năm 1944, kế thừa Quỹ Tiền tệ quốc tế (IMF) sau Hội nghị Brétton Út",
      "Năm 2001, kế thừa Liên minh châu Âu (EU) khi đồng euro ra đời"
    ],
    "correctIndex": 0,
    "hint": "WTO ra đời cùng thời gian Việt Nam gia nhập ASEAN.",
    "explanation": "WTO chính thức hoạt động từ ngày 1-1-1995 trên cơ sở kế thừa GATT (ký năm 1947), trụ sở ở Giơnevơ (Thụy Sĩ), là tổ chức thương mại lớn nhất toàn cầu, đặt ra các quy tắc về thương mại hàng hóa, dịch vụ, sở hữu trí tuệ.\nIMF và Ngân hàng Thế giới ra đời sau Hội nghị Brétton Út năm 1944. APEC thành lập 1989; EU hình thành từ Hiệp ước Maxtrich (1993). Việc đưa ra mốc 1-1-1995 là điểm nhấn của toàn cầu hóa kinh tế."
  },
  {
    "id": "HIST12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Việt Nam gia nhập WTO",
    "category": "application",
    "difficulty": "medium",
    "question": "Việt Nam trở thành thành viên chính thức thứ 150 của Tổ chức Thương mại thế giới (WTO) vào ngày nào?",
    "options": [
      "Ngày 7-11-2006",
      "Ngày 11-1-2007",
      "Ngày 13-7-2000",
      "Ngày 28-7-1995"
    ],
    "correctIndex": 1,
    "hint": "Việt Nam gia nhập sau khi hoàn tất đàm phán song phương, đa phương và Quốc hội phê chuẩn cuối năm 2006.",
    "explanation": "Ngày 7-11-2006, WTO chính thức thông qua việc kết nạp Việt Nam; sau 30 ngày kể từ khi Việt Nam phê chuẩn, ngày 11-1-2007 Việt Nam chính thức là thành viên thứ 150.\n- 28-7-1995: gia nhập ASEAN.\n- 13-7-2000: ký Hiệp định Thương mại Việt - Mỹ.\n- 7-11-2006: ngày WTO thông qua việc kết nạp (chưa phải thành viên chính thức).\nViệc gia nhập WTO là mốc quan trọng của hội nhập kinh tế quốc tế."
  },
  {
    "id": "HIST12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu hiện của toàn cầu hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biểu hiện nào sau đây thể hiện xu thế toàn cầu hóa về kinh tế?",
    "options": [
      "Sự ra đời của các tổ chức liên kết kinh tế, tài chính quốc tế và khu vực như WTO, IMF, EU, ASEAN",
      "Sự chia cắt thị trường thế giới thành hai hệ thống kinh tế đối lập, ít liên hệ với nhau",
      "Các nước chỉ buôn bán trong nội bộ khu vực, không giao dịch với các khu vực khác",
      "Nhiều nước dựng hàng rào thuế quan cao để tự cấp tự túc, hạn chế buôn bán với bên ngoài"
    ],
    "correctIndex": 0,
    "hint": "Toàn cầu hóa là quá trình tăng lên mạnh mẽ những mối liên hệ, ảnh hưởng, phụ thuộc lẫn nhau giữa các quốc gia.",
    "explanation": "Biểu hiện của toàn cầu hóa: thương mại thế giới tăng nhanh; vai trò ngày càng lớn của các công ty xuyên quốc gia; sáp nhập và hợp nhất các công ty thành tập đoàn lớn; ra đời các tổ chức liên kết kinh tế, tài chính quốc tế và khu vực (WTO, IMF, WB, EU, NAFTA, ASEAN, APEC…).\nChia cắt thị trường thành hai hệ thống là đặc điểm thời kì Chiến tranh lạnh; hàng rào thuế quan hay tự cấp tự túc đi ngược lại xu thế mở cửa, liên kết."
  },
  {
    "id": "HIST12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tác động hai mặt của toàn cầu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây phản ánh đúng tác động của toàn cầu hóa đối với các nước đang phát triển?",
    "options": [
      "Chỉ có lợi cho các nước phát triển, còn các nước đang phát triển hoàn toàn bất lợi",
      "Chỉ gây khó khăn và nguy cơ, vì vậy các nước cần đóng cửa nền kinh tế để tự bảo vệ",
      "Chỉ mang lại lợi ích về vốn, công nghệ và thị trường, hoàn toàn không có mặt tiêu cực",
      "Vừa là thời cơ (vốn, công nghệ, thị trường) vừa là thách thức (cạnh tranh, phân hóa giàu nghèo, nguy cơ mất bản sắc)"
    ],
    "correctIndex": 3,
    "hint": "Hãy xét hai mặt: cơ hội và nguy cơ khi nền kinh tế hội nhập sâu.",
    "explanation": "Toàn cầu hóa thúc đẩy sản xuất, chuyển giao công nghệ, mở rộng thị trường, tăng trưởng kinh tế, tăng cường hợp tác. Tuy nhiên, nó cũng làm gia tăng cạnh tranh gay gắt, phân hóa giàu nghèo, nguy cơ phụ thuộc, ô nhiễm môi trường, xâm nhập văn hóa, đe dọa bản sắc dân tộc.\nPhương án chỉ nói về lợi ích hay chỉ về khó khăn đều phiến diện; đóng cửa là trái xu thế; các nước đang phát triển vẫn nắm được thời cơ nếu có chính sách phù hợp.\nBài học: tận dụng thời cơ, vượt qua thách thức bằng nội lực."
  },
  {
    "id": "HIST12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Việt Nam trước toàn cầu hóa",
    "category": "application",
    "difficulty": "hard",
    "question": "Để tận dụng thời cơ và hạn chế thách thức của toàn cầu hóa, Việt Nam cần chú trọng nhất điều gì?",
    "options": [
      "Nâng cao nội lực, chất lượng nguồn nhân lực, năng lực cạnh tranh; giữ vững độc lập tự chủ và bản sắc dân tộc",
      "Phụ thuộc hoàn toàn vào vốn và công nghệ nước ngoài để tăng trưởng kinh tế nhanh chóng",
      "Hạn chế quan hệ quốc tế, đóng cửa từng phần để bảo vệ bản sắc văn hóa dân tộc",
      "Chỉ phát triển nông nghiệp truyền thống, không phát triển công nghiệp và dịch vụ hiện đại"
    ],
    "correctIndex": 0,
    "hint": "Hội nhập hiệu quả phải dựa trên sức mạnh nội tại của đất nước.",
    "explanation": "Đường lối của Đảng: chủ động và tích cực hội nhập quốc tế trên cơ sở giữ vững độc lập, tự chủ, đồng thời nâng cao chất lượng nguồn nhân lực, đổi mới khoa học - công nghệ, cải thiện năng lực cạnh tranh, bảo tồn bản sắc văn hóa.\nPhụ thuộc hoàn toàn vào nước ngoài làm mất tự chủ; hạn chế quan hệ quốc tế đi ngược xu thế; chỉ giữ nông nghiệp truyền thống không đáp ứng yêu cầu công nghiệp hóa, hiện đại hóa.\nĐây là bài học thực tế cho học sinh: học tập tốt, rèn kĩ năng, ngoại ngữ để hội nhập."
  },
  {
    "id": "HIST12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Chương trình khai thác thuộc địa lần hai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong cuộc khai thác thuộc địa lần thứ hai ở Đông Dương (1919 - 1929), thực dân Pháp tập trung đầu tư vào những ngành nào nhiều nhất?",
    "options": [
      "Công nghiệp nặng, chế tạo máy và sản xuất thiết bị cơ khí",
      "Nông nghiệp (đồn điền cao su) và khai thác mỏ (than)",
      "Công nghiệp điện tử và sản xuất hàng tiêu dùng cao cấp",
      "Dịch vụ du lịch và giải trí cho người Pháp ở Đông Dương"
    ],
    "correctIndex": 1,
    "hint": "Pháp cần nguyên liệu và cao su cho công nghiệp chính quốc.",
    "explanation": "Sau chiến tranh thế giới thứ nhất, Pháp tăng cường đầu tư với tốc độ và quy mô lớn vào Đông Dương, nhất là nông nghiệp (đồn điền cao su ở Nam Kỳ, Tây Nguyên) và khai thác mỏ (than ở Quảng Ninh). Ngoài ra Pháp phát triển giao thông, ngân hàng Đông Dương độc quyền tiền tệ.\nPháp không phát triển công nghiệp nặng, chế tạo máy hoặc điện tử ở thuộc địa, vì kìm hãm sự phát triển công nghiệp để giữ thị trường Đông Dương cho hàng hóa Pháp.\nHệ quả: xã hội Việt Nam phân hóa sâu sắc, hình thành các giai cấp, tầng lớp mới."
  },
  {
    "id": "HIST12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm giai cấp công nhân Việt Nam",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đặc điểm nổi bật nào của giai cấp công nhân Việt Nam giúp họ nhanh chóng trở thành lực lượng nòng cốt của phong trào cách mạng?",
    "options": [
      "Ra đời sau giai cấp tư sản dân tộc và chịu ảnh hưởng của họ",
      "Được thực dân Pháp ưu đãi về chính trị và đời sống so với các tầng lớp khác",
      "Ra đời trước tư sản dân tộc, chịu ba tầng áp bức, gắn bó với nông dân, kế thừa truyền thống yêu nước",
      "Số lượng rất đông, phần lớn làm việc trong các ngành công nghiệp nặng hiện đại"
    ],
    "correctIndex": 2,
    "hint": "So sánh thời điểm ra đời và quan hệ của công nhân với nông dân.",
    "explanation": "Giai cấp công nhân Việt Nam ra đời từ cuộc khai thác thuộc địa lần thứ nhất, trước giai cấp tư sản dân tộc, bị đế quốc, phong kiến và tư sản bóc lột (ba tầng áp bức), phần lớn xuất thân từ nông dân nên có quan hệ tự nhiên gắn bó với nông dân và kế thừa truyền thống yêu nước.\nSố lượng công nhân còn ít (khoảng hơn 20 vạn năm 1929), tập trung chủ yếu ở khai mỏ, đồn điền; họ không được ưu đãi chính trị.\nChính vì vậy giai cấp công nhân sớm trở thành lực lượng nòng cốt lãnh đạo cách mạng khi có Đảng."
  },
  {
    "id": "HIST12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phong trào đòi thả Phan Bội Châu và để tang Phan Châu Trinh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phong trào đòi thả Phan Bội Châu (1925) và để tang Phan Châu Trinh (1926) có ý nghĩa gì?",
    "options": [
      "Thể hiện tinh thần yêu nước, thu hút học sinh, sinh viên, tiểu tư sản trí thức và công nhân",
      "Chỉ có ý nghĩa về mặt tôn giáo, tín ngưỡng trong cộng đồng người Việt",
      "Mở đầu phong trào công nhân ở Việt Nam với các cuộc bãi công lớn",
      "Đánh dấu sự ra đời của Đảng Cộng sản Việt Nam và Cương lĩnh chính trị đầu tiên"
    ],
    "correctIndex": 0,
    "hint": "Hai nhà yêu nước này thuộc thế hệ trước, cùng thời với phong trào Đông Du và Duy Tân.",
    "explanation": "Tháng 6-1925, Phan Bội Châu bị Pháp bắt ở Thượng Hải, đưa về nước xét xử; phong trào đòi thả cụ lan rộng. Ngày 24-3-1926, Phan Châu Trinh qua đời, lễ truy điệu và để tang trên toàn quốc thu hút hàng chục vạn người, đặc biệt là học sinh, sinh viên, tiểu tư sản. Phong trào thể hiện tinh thần yêu nước và khơi dậy phong trào đấu tranh chính trị mới.\nPhong trào công nhân mở đầu từ trước (công hội 1920), Đảng Cộng sản chưa ra đời (1930), và ý nghĩa của các phong trào này không phải tôn giáo."
  },
  {
    "id": "HIST12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bãi công Ba Son",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc bãi công của công nhân Ba Son (Sài Gòn, 8-1925) đánh dấu bước tiến mới nào của phong trào công nhân?",
    "options": [
      "Là cuộc bãi công đầu tiên của công nhân Việt Nam kể từ khi có giai cấp công nhân",
      "Là cuộc bãi công đòi tăng lương duy nhất trong năm 1925 ở Sài Gòn",
      "Công nhân đấu tranh có mục tiêu chính trị (ủng hộ cách mạng Trung Quốc), bước đầu chuyển từ tự phát sang tự giác",
      "Đánh bại hoàn toàn chính quyền thực dân và buộc Pháp phải nhượng bộ"
    ],
    "correctIndex": 2,
    "hint": "Công nhân từ chối sửa chữa tàu chiến Pháp chở lính sang đàn áp phong trào cách mạng Trung Quốc.",
    "explanation": "Tháng 8-1925, công nhân Ba Son do Tôn Đức Thắng tổ chức đã bãi công, không sửa chữa chiếc tàu chiến Misơlê (Michelet) của Pháp sắp chở lính sang Trung Quốc. Cuộc đấu tranh có mục tiêu chính trị, mang tính quốc tế, đánh dấu bước tiến mới: công nhân bắt đầu chuyển từ đấu tranh tự phát (kinh tế) sang đấu tranh tự giác.\nĐây không phải cuộc bãi công đầu tiên (trước đó có nhiều cuộc, như bãi công thợ nhuộm Chợ Lớn 1922, công nhân Bắc Kỳ…) và cũng chưa đánh bại hoàn toàn chính quyền thực dân."
  },
  {
    "id": "HIST12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tư sản dân tộc và Đảng Lập hiến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặc điểm chính trị của tư sản dân tộc Việt Nam trong giai đoạn 1919 - 1925 thể hiện qua hoạt động của Đảng Lập hiến (1923) là gì?",
    "options": [
      "Đi theo đường lối cách mạng vô sản dưới sự lãnh đạo của giai cấp công nhân",
      "Có tính chất cải lương, thỏa hiệp với Pháp, dễ dao động",
      "Kiên quyết đấu tranh vũ trang để chống lại thực dân Pháp",
      "Hoàn toàn đứng về phía chủ nghĩa thực dân, chống lại phong trào yêu nước"
    ],
    "correctIndex": 1,
    "hint": "Họ chỉ đòi các quyền lợi kinh tế - chính trị hạn chế, không đòi độc lập hoàn toàn.",
    "explanation": "Giai cấp tư sản dân tộc bị tư bản Pháp chèn ép, nên có phong trào “Chấn hưng nội hóa, bài trừ ngoại hóa” (1919), đấu tranh chống độc quyền cảng Sài Gòn (1923). Năm 1923, Bùi Quang Chiêu lập Đảng Lập hiến với những yêu sách cải lương: đòi tự do báo chí, tự do cư trú, tham gia chính quyền, nhưng nhanh chóng thỏa hiệp.\nHọ không đấu tranh vũ trang, không theo đường lối vô sản, nhưng cũng không hoàn toàn đứng về chủ nghĩa thực dân. Tư sản dân tộc có hai mặt: yêu nước ở mức độ nhất định và dễ dao động."
  },
  {
    "id": "HIST12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Yêu sách của nhân dân An Nam 1919",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày 18-6-1919, Nguyễn Ái Quốc gửi tới Hội nghị Vécxai bản yêu sách nào của nhân dân Việt Nam?",
    "options": [
      "“Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa”",
      "“Đường Kách mệnh”",
      "Bản “Yêu sách của nhân dân An Nam” (8 điểm)",
      "“Bản án chế độ thực dân Pháp”"
    ],
    "correctIndex": 2,
    "hint": "Bản yêu sách đòi các quyền tự do dân chủ tối thiểu và ký tên Nguyễn Ái Quốc lần đầu tiên.",
    "explanation": "Thay mặt những người Việt Nam yêu nước ở Pháp, Nguyễn Ái Quốc gửi tới Hội nghị Vécxai (18-6-1919) bản “Yêu sách của nhân dân An Nam” gồm 8 điểm đòi quyền tự do, dân chủ, bình đẳng, ân xá chính trị. Dù không được chấp nhận, bản yêu sách gây tiếng vang lớn và giúp Người rút ra kết luận: muốn giải phóng dân tộc phải dựa vào sức mình.\n- “Bản án chế độ thực dân Pháp” là tác phẩm xuất bản năm 1925.\n- “Đường Kách mệnh” in năm 1927.\n- “Luận cương” của Lênin Người đọc năm 1920."
  },
  {
    "id": "HIST12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đại hội Tua 1920",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự kiện tháng 12-1920 tại Đại hội Tua (Pháp) có ý nghĩa như thế nào đối với Nguyễn Ái Quốc?",
    "options": [
      "Bắt đầu viết báo Người cùng khổ (Le Paria) để tố cáo chế độ thực dân",
      "Thành lập Hội Liên hiệp các dân tộc thuộc địa để đoàn kết các dân tộc bị áp bức",
      "Bỏ phiếu tán thành Quốc tế thứ ba, tham gia sáng lập Đảng Cộng sản Pháp, thành người cộng sản Việt Nam đầu tiên",
      "Lần đầu tiên đọc Sơ thảo luận cương về vấn đề dân tộc và thuộc địa của Lênin"
    ],
    "correctIndex": 2,
    "hint": "Đây là bước ngoặt từ chủ nghĩa yêu nước đến chủ nghĩa cộng sản.",
    "explanation": "Tháng 7-1920, Nguyễn Ái Quốc đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa của Lênin, tìm thấy con đường cứu nước. Tháng 12-1920 tại Đại hội Tua, Người bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, từ người yêu nước trở thành người cộng sản; đây là bước ngoặt trong tư tưởng.\nNăm 1921 mới lập Hội Liên hiệp các dân tộc thuộc địa; năm 1922 báo Le Paria; đọc Luận cương diễn ra trước (7-1920) nên không phải sự kiện của Đại hội Tua."
  },
  {
    "id": "HIST12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Điểm mới của phong trào dân tộc dân chủ 1919 - 1925",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm mới của phong trào dân tộc dân chủ ở Việt Nam sau Chiến tranh thế giới thứ nhất so với trước chiến tranh là gì?",
    "options": [
      "Chỉ có giai cấp nông dân tham gia và là lực lượng lãnh đạo duy nhất của phong trào",
      "Chỉ đấu tranh bằng vũ trang, không sử dụng báo chí, bãi công hay mít tinh",
      "Có sự tham gia của nhiều giai cấp, tầng lớp mới (tư sản, tiểu tư sản, công nhân) với các khuynh hướng chính trị khác nhau",
      "Hoàn toàn do Đảng Cộng sản Việt Nam lãnh đạo ngay từ đầu những năm 1920"
    ],
    "correctIndex": 2,
    "hint": "Cuộc khai thác thuộc địa lần hai làm xã hội phân hóa sâu sắc.",
    "explanation": "Sau chiến tranh, do tác động của khai thác thuộc địa lần hai và ảnh hưởng của Cách mạng tháng Mười Nga, xã hội phân hóa: tư sản, tiểu tư sản trí thức, công nhân đều tham gia phong trào với lập trường, khuynh hướng riêng (cải lương, dân chủ tư sản, vô sản). Hình thức đấu tranh phong phú: báo chí, bãi công, mít tinh, bãi khóa, đòi thả nhà yêu nước.\nPhong trào không chỉ có nông dân hay chỉ đấu vũ trang; Đảng Cộng sản chưa ra đời (1930), nên chưa có chính đảng vô sản lãnh đạo.\nĐiểm mới này chuẩn bị tiền đề cho sự thành lập Đảng."
  },
  {
    "id": "HIST12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyễn An Ninh và báo Tiếng chuông rè",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguyễn An Ninh ra tờ báo La Cloche fêlée (Tiếng chuông rè, 1923) ở Sài Gòn nhằm mục đích chủ yếu nào?",
    "options": [
      "Quảng cáo hàng hóa của tư sản dân tộc và cổ động cho phong trào Chấn hưng nội hóa",
      "Tuyên truyền ủng hộ chính sách khai thác thuộc địa của toàn quyền Đông Dương",
      "Vận động công nhân thành lập công hội bí mật ở Sài Gòn - Chợ Lớn",
      "Truyền bá tư tưởng dân chủ, tố cáo chế độ thực dân, thức tỉnh thanh niên, trí thức"
    ],
    "correctIndex": 3,
    "hint": "Nguyễn An Ninh là nhà báo, trí thức tiêu biểu của tầng lớp tiểu tư sản trí thức ở Nam Kỳ thời kì này.",
    "explanation": "Nguyễn An Ninh, người tốt nghiệp ngành luật ở Pháp, về nước năm 1922, ra tờ báo La Cloche fêlée (Tiếng chuông rè) tại Sài Gòn (12-1923) để truyền bá tư tưởng dân chủ, tố cáo chính sách của thực dân Pháp, kêu gọi thanh niên trí thức yêu nước đấu tranh. Ông bị bắt nhiều lần.\nTờ báo không phải để quảng cáo cho tư sản, càng không ủng hộ chính quyền thực dân. Công hội bí mật ở Sài Gòn - Chợ Lớn do Tôn Đức Thắng thành lập năm 1920, không liên quan đến báo này.\nĐây là biểu hiện hoạt động của tầng lớp tiểu tư sản trí thức."
  },
  {
    "id": "HIST12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tiếng bom Sa Diện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày 19-6-1924, Phạm Hồng Thái ném bom tại Sa Diện (Quảng Châu) nhằm mục đích gì?",
    "options": [
      "Tấn công Tòa Công sứ Pháp ở Hà Nội để giải phóng các tù nhân chính trị",
      "Phá hủy kho vũ khí của Quốc dân đảng Trung Quốc ở Quảng Châu",
      "Ủng hộ cuộc bãi công của công nhân Ba Son ở Sài Gòn",
      "Ám sát toàn quyền Đông Dương Méclanh khi y đi công cán ở Quảng Châu"
    ],
    "correctIndex": 3,
    "hint": "Người thực hiện sau đó nhảy xuống sông Châu Giang để tránh bị bắt.",
    "explanation": "Phạm Hồng Thái, thành viên Tâm tâm xã, ném bom ám sát toàn quyền Đông Dương Méclanh (Merlin) khi y dự tiệc ở Sa Diện (Quảng Châu) ngày 19-6-1924. Việc không thành công nhưng gây tiếng vang lớn, cổ vũ tinh thần yêu nước. Phạm Hồng Thái hi sinh, được chôn tại Hoàng Hoa Cương (Quảng Châu).\nSự kiện này không phải bãi công Ba Son (8-1925), không nhằm ủng hộ kho vũ khí hay tấn công ở Hà Nội. Nó cũng thể hiện hạn chế của khuynh hướng bạo động cá nhân."
  },
  {
    "id": "HIST12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyễn Ái Quốc về Quảng Châu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguyễn Ái Quốc về Quảng Châu (Trung Quốc) tháng 11-1924 chủ yếu nhằm mục đích gì?",
    "options": [
      "Dự Đại hội V Quốc tế Cộng sản và báo cáo tình hình cách mạng Việt Nam",
      "Gia nhập Quốc dân đảng Trung Quốc để học tập kinh nghiệm cách mạng",
      "Dự Hội nghị Vécxai để gửi bản yêu sách của nhân dân An Nam",
      "Trực tiếp truyền bá lí luận, đào tạo cán bộ, thành lập tổ chức cách mạng cho Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Quảng Châu gần Việt Nam và có đông người Việt yêu nước hoạt động.",
    "explanation": "Cuối 1924, sau khi dự Đại hội V Quốc tế Cộng sản (6-7/1924) ở Mátxcơva, Nguyễn Ái Quốc về Quảng Châu (Trung Quốc). Quảng Châu gần Việt Nam, có nhiều nhà yêu nước Việt Nam và có chính quyền Quốc - Cộng hợp tác thuận lợi, nên Người có thể trực tiếp truyền bá lí luận, đào tạo cán bộ và thành lập tổ chức cách mạng.\nĐại hội V Quốc tế Cộng sản diễn ra trước khi Người về Quảng Châu; Hội nghị Vécxai là năm 1919; Người không tham gia Quốc dân đảng Trung Quốc."
  },
  {
    "id": "HIST12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Hội Việt Nam Cách mạng Thanh niên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội Việt Nam Cách mạng Thanh niên được Nguyễn Ái Quốc thành lập vào thời gian và địa điểm nào?",
    "options": [
      "Tháng 2-1930 tại Hương Cảng (Trung Quốc) khi hợp nhất",
      "Tháng 12-1920 tại Tua (Pháp) sau Đại hội Đảng Xã hội Pháp",
      "Tháng 6-1925 tại Quảng Châu (Trung Quốc)",
      "Tháng 6-1925 tại Pari (Pháp), trong phong trào Việt kiều"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức này xuất bản tờ báo Thanh niên ngày 21-6-1925.",
    "explanation": "Tháng 6-1925, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu, trên cơ sở nhóm Cộng sản đoàn (2-1925). Hội xuất bản báo Thanh niên (21-6-1925), mở lớp huấn luyện chính trị đào tạo cán bộ, gửi về nước hoạt động.\nHương Cảng (Hồng Kông) là nơi họp Hội nghị hợp nhất các tổ chức cộng sản đầu 1930; Tua (Pháp) là nơi Nguyễn Ái Quốc tham gia sáng lập Đảng Cộng sản Pháp (12-1920). Hội được xem là bước chuẩn bị về tổ chức cho sự ra đời của Đảng."
  },
  {
    "id": "HIST12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tác phẩm Đường Kách mệnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm “Đường Kách mệnh” (1927) tập hợp nội dung nào?",
    "options": [
      "Các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị ở Quảng Châu",
      "Các bài thơ bằng chữ Hán viết trong thời gian bị giam giữ ở các nhà tù của chính quyền Tưởng Giới Thạch",
      "Cương lĩnh chính trị đầu tiên của Đảng thông qua đầu năm 1930",
      "Bản yêu sách của nhân dân An Nam gửi tới Hội nghị Vécxai (1919)"
    ],
    "correctIndex": 0,
    "hint": "Tác phẩm in năm 1927, gắn với hoạt động của Nguyễn Ái Quốc ở Quảng Châu; hãy nghĩ nguồn gốc nội dung của nó.",
    "explanation": "“Đường Kách mệnh” tập hợp các bài giảng của Nguyễn Ái Quốc tại lớp huấn luyện cán bộ ở Quảng Châu (1925-1927), được Bộ tuyên truyền của Hội Liên hiệp các dân tộc bị áp bức xuất bản năm 1927. Tác phẩm nêu rõ cách mạng trước hết phải có đảng cách mệnh, đường lối giải phóng dân tộc gắn với cách mạng vô sản, và cách mạng là sự nghiệp của quần chúng.\nThơ viết ở Trung Quốc là Nhật kí trong tù (1942-1943). Cương lĩnh chính trị đầu tiên của Đảng soạn thảo năm 1930."
  },
  {
    "id": "HIST12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đại hội I của Hội Việt Nam Cách mạng Thanh niên",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đại hội lần thứ nhất của Hội Việt Nam Cách mạng Thanh niên (5-1929, Hương Cảng) diễn ra trong bối cảnh nào?",
    "options": [
      "Hội quyết định tự giải thể để các hội viên gia nhập Việt Nam Quốc dân đảng",
      "Hội hợp nhất với Việt Nam Quốc dân đảng thành một tổ chức duy nhất",
      "Hội thông qua Cương lĩnh chính trị đầu tiên của Đảng và bầu Ban Chấp hành mới",
      "Đoàn đại biểu Bắc Kỳ đề nghị thành lập Đảng ngay nhưng không được chấp nhận nên bỏ về nước"
    ],
    "correctIndex": 3,
    "hint": "Hội không còn đủ sức lãnh đạo phong trào, trong nội bộ có xu hướng thành lập đảng.",
    "explanation": "Đầu 1929, phong trào cách mạng phát triển mạnh, Hội không còn đủ sức lãnh đạo. Tại Đại hội lần thứ nhất của Hội ở Hương Cảng (5-1929), đoàn đại biểu Bắc Kỳ đề nghị thành lập ngay Đảng Cộng sản, nhưng không được chấp nhận nên bỏ về nước, tiến hành thành lập Đông Dương Cộng sản Đảng (6-1929).\nHội không tự giải thể, Cương lĩnh chính trị đầu tiên được thông qua ở Hội nghị hợp nhất tháng 2-1930, và Hội cũng không hợp nhất với Việt Nam Quốc dân đảng (hai khuynh hướng khác nhau)."
  },
  {
    "id": "HIST12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Việt Nam Quốc dân đảng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việt Nam Quốc dân đảng thành lập năm 1927 và phát động khởi nghĩa Yên Bái (9-2-1930) có đặc điểm gì?",
    "options": [
      "Là chính đảng của tiểu tư sản trí thức theo khuynh hướng dân chủ tư sản; khởi nghĩa nhanh chóng thất bại",
      "Là tổ chức của công nhân mỏ than ở Quảng Ninh, chủ trương bãi công và khởi nghĩa",
      "Là chính đảng vô sản lãnh đạo công nhân và nông dân, khởi nghĩa giành thắng lợi",
      "Là tổ chức của giai cấp tư sản mại bản thân Pháp, chống lại phong trào yêu nước"
    ],
    "correctIndex": 0,
    "hint": "Lãnh tụ là Nguyễn Thái Học; tổ chức tiền thân là Nam Đồng thư xã.",
    "explanation": "Việt Nam Quốc dân đảng thành lập ngày 25-12-1927, do Nguyễn Thái Học lãnh đạo, tiền thân là Nam Đồng thư xã; đại diện cho khuynh hướng dân chủ tư sản, theo mô hình Quốc dân đảng Trung Quốc. Ngày 9-2-1930, Đảng phát động khởi nghĩa Yên Bái nhưng chuẩn bị chưa chu đáo, bị thực dân Pháp đàn áp, thất bại.\nĐây không phải đảng vô sản, không phải tổ chức công nhân mỏ than hay tư sản mại bản. Sự thất bại của khởi nghĩa Yên Bái cho thấy khuynh hướng dân chủ tư sản không đủ khả năng lãnh đạo."
  },
  {
    "id": "HIST12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Chi bộ cộng sản đầu tiên",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chi bộ cộng sản đầu tiên ở Việt Nam được thành lập vào thời gian, địa điểm nào?",
    "options": [
      "Tháng 6-1925, tại Quảng Châu (Trung Quốc) khi thành lập Hội",
      "Tháng 2-1930, tại Cửu Long (Hương Cảng) trong Hội nghị hợp nhất",
      "Tháng 3-1929, tại số nhà 5D phố Hàm Long (Hà Nội)",
      "Tháng 10-1930, tại Hương Cảng trong Hội nghị Trung ương lần thứ nhất"
    ],
    "correctIndex": 2,
    "hint": "Chi bộ ra đời trước khi Đông Dương Cộng sản Đảng được thành lập (6-1929).",
    "explanation": "Tháng 3-1929, những hội viên tiên tiến của Hội Việt Nam Cách mạng Thanh niên ở Bắc Kỳ (Trần Văn Cung, Ngô Gia Tự, Nguyễn Phong Sắc, Trịnh Đình Cửu…) họp tại số nhà 5D phố Hàm Long (Hà Nội), thành lập chi bộ cộng sản đầu tiên và lập ban chấp hành lâm thời. Đây là hạt nhân dẫn tới sự ra đời Đông Dương Cộng sản Đảng (17-6-1929).\nTháng 6-1925 là thời điểm thành lập Hội VNCMTN; đầu 1930 (Hương Cảng) là Hội nghị hợp nhất ba tổ chức cộng sản; tháng 10-1930 là Hội nghị Trung ương lần thứ nhất ở Hương Cảng, đổi tên Đảng."
  },
  {
    "id": "HIST12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tân Việt cách mạng đảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự phân hóa của Tân Việt cách mạng đảng (1928 - 1929) cho thấy điều gì?",
    "options": [
      "Tổ chức hợp nhất hoàn toàn với Việt Nam Quốc dân đảng để cùng chuẩn bị bạo động vũ trang",
      "Tổ chức bị giai cấp tư sản mại bản kiểm soát và đổi tên thành Đảng Lập hiến của Bùi Quang Chiêu",
      "Một bộ phận đảng viên tiên tiến chuyển sang lập trường vô sản, gia nhập Hội VNCMTN hoặc lập Đông Dương Cộng sản Liên đoàn",
      "Toàn bộ đảng viên chuyển sang đường lối cải lương, thỏa hiệp với thực dân Pháp và từ bỏ hoạt động bí mật"
    ],
    "correctIndex": 2,
    "hint": "Tân Việt có nhiều đảng viên trí thức trẻ chịu ảnh hưởng tư tưởng vô sản.",
    "explanation": "Tân Việt cách mạng đảng (7-1928), tiền thân là Hội Phục Việt (7-1925), ban đầu là tổ chức yêu nước của tiểu tư sản trí thức. Do ảnh hưởng của Hội Việt Nam Cách mạng Thanh niên và sự phát triển của cách mạng, trong nội bộ Tân Việt có sự phân hóa: những đảng viên tiên tiến chuyển sang lập trường cách mạng vô sản, một số gia nhập Hội, số khác lập Đông Dương Cộng sản Liên đoàn (9-1929).\nTân Việt không chuyển sang cải lương toàn bộ, không hợp nhất với Việt Nam Quốc dân đảng.\nSự phân hóa này là biểu hiện thắng thế của khuynh hướng vô sản."
  },
  {
    "id": "HIST12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ba tổ chức cộng sản năm 1929",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự ra đời của ba tổ chức cộng sản ở Việt Nam trong năm 1929 (Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn) phản ánh điều gì?",
    "options": [
      "Cách mạng Việt Nam không cần có một chính đảng vô sản lãnh đạo để giành thắng lợi",
      "Các tổ chức cộng sản đã hợp nhất xong thành một đảng duy nhất ngay trong năm 1929",
      "Sự thất bại hoàn toàn của chủ nghĩa Mác - Lênin khi truyền bá vào Việt Nam",
      "Xu thế khách quan phải có chính đảng vô sản, nhưng hoạt động riêng rẽ gây nguy cơ chia rẽ, đòi hỏi phải thống nhất"
    ],
    "correctIndex": 3,
    "hint": "Ba tổ chức ra đời lần lượt ở Bắc Kỳ (6-1929), Nam Kỳ (7-1929) và Trung Kỳ (9-1929).",
    "explanation": "Năm 1929: Đông Dương Cộng sản Đảng (17-6-1929, Bắc Kỳ), An Nam Cộng sản Đảng (7-1929, Nam Kỳ), Đông Dương Cộng sản Liên đoàn (9-1929, Trung Kỳ). Sự ra đời của ba tổ chức cho thấy yêu cầu cấp thiết phải có một chính đảng vô sản lãnh đạo cách mạng, khuynh hướng vô sản đã giành ưu thế. Tuy nhiên, các tổ chức hoạt động riêng rẽ, tranh giành ảnh hưởng, nguy cơ chia rẽ lực lượng, nên cần một đảng thống nhất.\nHợp nhất mới diễn ra ở Hội nghị thành lập Đảng (đầu năm 1930) do Nguyễn Ái Quốc chủ trì."
  },
  {
    "id": "HIST12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh Hội Việt Nam Cách mạng Thanh niên và Việt Nam Quốc dân đảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt căn bản giữa Hội Việt Nam Cách mạng Thanh niên (1925) và Việt Nam Quốc dân đảng (1927) là gì?",
    "options": [
      "Cả hai tổ chức đều theo khuynh hướng cải lương thỏa hiệp, chỉ đòi một số quyền tự do trong khuôn khổ thuộc địa",
      "Hội chủ trương cải lương, thỏa hiệp với Pháp, còn Việt Nam Quốc dân đảng chủ trương làm cách mạng vô sản theo Quốc tế Cộng sản",
      "Hội theo khuynh hướng vô sản, tổ chức chặt chẽ, tuyên truyền vận động quần chúng; Quốc dân đảng theo khuynh hướng dân chủ tư sản, chủ yếu bạo động",
      "Cả hai tổ chức đều do Nguyễn Ái Quốc sáng lập tại Quảng Châu và cùng theo khuynh hướng cách mạng vô sản"
    ],
    "correctIndex": 2,
    "hint": "Hãy xét lập trường giai cấp, phương pháp đấu tranh và cách tổ chức.",
    "explanation": "Hội Việt Nam Cách mạng Thanh niên do Nguyễn Ái Quốc thành lập (6-1925), theo khuynh hướng cách mạng vô sản, có hệ thống tổ chức từ Trung ương đến cơ sở, chú trọng tuyên truyền lí luận, huấn luyện cán bộ, vận động công nhân, nông dân. Việt Nam Quốc dân đảng do Nguyễn Thái Học (12-1927) lãnh đạo, theo khuynh hướng dân chủ tư sản, tổ chức lỏng lẻo, chủ trương bạo động vũ trang, khởi nghĩa Yên Bái thất bại.\nHội không cải lương, Quốc dân đảng không chủ trương cách mạng vô sản, và chỉ có Hội do Nguyễn Ái Quốc thành lập."
  },
  {
    "id": "HIST12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Vai trò của Nguyễn Ái Quốc trong chuẩn bị thành lập Đảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Công lao lớn nhất của Nguyễn Ái Quốc trong giai đoạn 1925 - 1929 đối với cách mạng Việt Nam là gì?",
    "options": [
      "Trực tiếp chỉ huy các cuộc khởi nghĩa vũ trang chống thực dân Pháp trong nước",
      "Chuẩn bị về tư tưởng, chính trị, tổ chức cho việc thành lập chính đảng vô sản ở Việt Nam",
      "Thành lập Việt Nam Quốc dân đảng và lãnh đạo khởi nghĩa Yên Bái năm 1930",
      "Soạn thảo Luận cương chính trị của Đảng được thông qua tháng 10-1930"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ các hoạt động: lớp huấn luyện, báo Thanh niên, Đường Kách mệnh, Hội Việt Nam Cách mạng Thanh niên.",
    "explanation": "Giai đoạn 1925-1929, Nguyễn Ái Quốc truyền bá chủ nghĩa Mác - Lênin vào Việt Nam qua báo Thanh niên và Đường Kách mệnh; đào tạo đội ngũ cán bộ qua các lớp huấn luyện ở Quảng Châu; thành lập Hội Việt Nam Cách mạng Thanh niên. Đây là sự chuẩn bị về tư tưởng, chính trị và tổ chức cho việc thành lập Đảng Cộng sản.\nNgười không thành lập Việt Nam Quốc dân đảng (do Nguyễn Thái Học), không chỉ huy khởi nghĩa vũ trang thời kì này, và Luận cương chính trị 10-1930 do Trần Phú soạn thảo."
  },
  {
    "id": "HIST12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị hợp nhất các tổ chức cộng sản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam diễn ra ở đâu, do ai chủ trì?",
    "options": [
      "Cửu Long (Hương Cảng, Trung Quốc), do Nguyễn Ái Quốc chủ trì",
      "Mátxcơva (Liên Xô), do Lê Hồng Phong chủ trì",
      "Quảng Châu (Trung Quốc), do Nguyễn Ái Quốc chủ trì",
      "Hương Cảng (Trung Quốc), do Trần Phú chủ trì với sự tham dự của đại biểu các tổ chức"
    ],
    "correctIndex": 0,
    "hint": "Hội nghị diễn ra từ ngày 6-1 đến ngày 7-2-1930 ở nơi có chính quyền Anh quản lí.",
    "explanation": "Từ 6-1 đến 7-2-1930, Nguyễn Ái Quốc với tư cách phái viên Quốc tế Cộng sản triệu tập và chủ trì Hội nghị hợp nhất tại Cửu Long (Hương Cảng, Trung Quốc). Dự hội nghị có đại biểu của Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng. Hội nghị nhất trí hợp nhất thành một đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam và thông qua Chánh cương vắn tắt, Sách lược vắn tắt do Nguyễn Ái Quốc soạn thảo.\nTrần Phú và Lê Hồng Phong chủ trì các hội nghị khác về sau; Hội nghị không diễn ra ở Hà Nội hay Mátxcơva."
  },
  {
    "id": "HIST12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Ngày thành lập Đảng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày thành lập Đảng Cộng sản Việt Nam (ngày kỉ niệm hằng năm) là ngày nào?",
    "options": [
      "6-1-1930",
      "17-6-1929",
      "3-2-1930",
      "7-2-1930"
    ],
    "correctIndex": 2,
    "hint": "Ngày kỉ niệm được lấy vào đầu tháng 2, cuối thời gian diễn ra Hội nghị hợp nhất.",
    "explanation": "Hội nghị hợp nhất diễn ra từ 6-1 đến 7-2-1930. Về sau, Đảng quyết định lấy ngày 3-2-1930 làm ngày kỉ niệm thành lập Đảng, vì đây là ngày Hội nghị thống nhất các tổ chức cộng sản và thông qua các văn kiện quan trọng.\n- 6-1-1930: ngày khai mạc Hội nghị.\n- 7-2-1930: ngày bế mạc.\n- 17-6-1929: ngày thành lập Đông Dương Cộng sản Đảng (một trong ba tổ chức được hợp nhất).\nCần phân biệt rõ để tránh nhầm với thời gian diễn ra hội nghị."
  },
  {
    "id": "HIST12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tên gọi của Đảng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tên gọi “Đảng Cộng sản Đông Dương” được thay cho tên “Đảng Cộng sản Việt Nam” tại hội nghị nào?",
    "options": [
      "Hội nghị Trung ương lần thứ tám (5-1941)",
      "Hội nghị Ban Chấp hành Trung ương lần thứ nhất (10-1930)",
      "Hội nghị hợp nhất các tổ chức cộng sản ở Hương Cảng do Nguyễn Ái Quốc chủ trì (2-1930)",
      "Đại hội đại biểu lần thứ nhất của Đảng (3-1935)"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị này cũng bầu Trần Phú làm Tổng bí thư.",
    "explanation": "Hội nghị hợp nhất (đầu năm 1930) đặt tên Đảng là Đảng Cộng sản Việt Nam. Tháng 10-1930, tại Hội nghị Ban Chấp hành Trung ương lần thứ nhất ở Hương Cảng, theo chỉ thị của Quốc tế Cộng sản, Đảng đổi tên thành Đảng Cộng sản Đông Dương, thông qua Luận cương chính trị do Trần Phú soạn thảo và bầu Trần Phú làm Tổng bí thư.\nĐại hội I của Đảng (3-1935) họp ở Ma Cao; Hội nghị Trung ương 8 (5-1941) do Nguyễn Ái Quốc chủ trì, thành lập Mặt trận Việt Minh."
  },
  {
    "id": "HIST12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Văn kiện của Cương lĩnh chính trị đầu tiên",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cương lĩnh chính trị đầu tiên của Đảng (2-1930) gồm những văn kiện nào?",
    "options": [
      "Tuyên ngôn thành lập Đảng, Cương lĩnh cách mạng ruộng đất, Điều lệ",
      "Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt",
      "Đường Kách mệnh, Bản án chế độ thực dân Pháp, Điều lệ Hội",
      "Luận cương chính trị, Điều lệ Đảng, Chương trình hành động và Sách lược của Đảng Cộng sản"
    ],
    "correctIndex": 1,
    "hint": "Tên các văn kiện đều có từ “vắn tắt” hoặc “tóm tắt”.",
    "explanation": "Cương lĩnh chính trị đầu tiên do Nguyễn Ái Quốc soạn thảo, được thông qua tại Hội nghị hợp nhất gồm: Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt và Điều lệ vắn tắt của Đảng. Cương lĩnh xác định đường lối cơ bản của cách mạng Việt Nam.\nLuận cương chính trị là văn kiện của Hội nghị Trung ương 10-1930 do Trần Phú soạn thảo. Tuyên ngôn độc lập (2-9-1945) và Hiến pháp (1946) ra đời sau. Đường Kách mệnh (1927), Bản án chế độ thực dân Pháp (1925) là tác phẩm của Nguyễn Ái Quốc nhưng không phải Cương lĩnh."
  },
  {
    "id": "HIST12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương hướng chiến lược của cách mạng theo Cương lĩnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo Cương lĩnh chính trị đầu tiên, phương hướng chiến lược của cách mạng Việt Nam là gì?",
    "options": [
      "Làm cách mạng dân chủ tư sản kiểu cũ, đi theo con đường tư bản chủ nghĩa",
      "Làm cách mạng xã hội chủ nghĩa ngay lập tức, không qua giai đoạn dân tộc dân chủ nhân dân",
      "Chỉ làm cách mạng dân tộc dân chủ mà không đề cập tới ruộng đất",
      "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản"
    ],
    "correctIndex": 3,
    "hint": "Cương lĩnh kết hợp nhiệm vụ dân tộc, dân chủ và triển vọng chủ nghĩa cộng sản.",
    "explanation": "Chánh cương vắn tắt xác định: “làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”. Nghĩa là phải trải qua cách mạng dân tộc dân chủ (đánh đổ đế quốc, phong kiến, chia ruộng đất cho dân cày), sau đó tiến lên chủ nghĩa xã hội, bỏ qua giai đoạn phát triển tư bản chủ nghĩa.\nPhương án “làm cách mạng XHCN ngay” sai vì chưa đủ điều kiện; “không đề cập ruộng đất” trái với nội dung thổ địa cách mạng; “đi theo tư bản chủ nghĩa” trái hẳn với mục tiêu."
  },
  {
    "id": "HIST12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệm vụ của cách mạng theo Cương lĩnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhiệm vụ chủ yếu trước mắt của cách mạng theo Cương lĩnh chính trị đầu tiên của Đảng là gì?",
    "options": [
      "Đánh đổ đế quốc Pháp, phong kiến, tư sản phản cách mạng; làm cho nước Nam hoàn toàn độc lập; lập chính phủ công nông binh",
      "Đánh đổ đế quốc Pháp và phong kiến phản động, thành lập chính phủ liên hiệp dân chủ gồm mọi giai cấp, tầng lớp và các đảng phái yêu nước",
      "Chỉ đòi cải cách dân chủ, tự do báo chí và hội họp trong khuôn khổ thuộc địa",
      "Đánh đổ phát xít Nhật và tay sai, thành lập chính phủ cộng hòa dân chủ nhân dân"
    ],
    "correctIndex": 0,
    "hint": "Cương lĩnh nêu rõ mục tiêu độc lập dân tộc và ruộng đất cho dân cày.",
    "explanation": "Chánh cương vắn tắt, Sách lược vắn tắt xác định: đánh đổ đế quốc Pháp và phong kiến, tư sản phản cách mạng; làm cho nước Nam hoàn toàn độc lập; lập chính phủ công nông binh; tịch thu ruộng đất của đế quốc chia cho dân cày nghèo; thực hiện ngày làm 8 giờ; bỏ sưu thuế cho dân cày nghèo.\nNhiệm vụ đánh phát xít Nhật là chủ trương của Hội nghị Trung ương 8 (1941). Đòi cải cách trong khuôn khổ thuộc địa là mục tiêu phong trào dân chủ 1936-1939."
  },
  {
    "id": "HIST12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng bí thư đầu tiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Người được bầu làm Tổng bí thư đầu tiên của Đảng tại Hội nghị Trung ương lần thứ nhất (10-1930) là ai?",
    "options": [
      "Trần Phú",
      "Nguyễn Văn Cừ",
      "Lê Hồng Phong",
      "Hà Huy Tập"
    ],
    "correctIndex": 0,
    "hint": "Ông soạn thảo bản Luận cương chính trị của Đảng.",
    "explanation": "Hội nghị Trung ương lần thứ nhất (14 đến 30-10-1930) bầu Ban Chấp hành Trung ương chính thức, Trần Phú làm Tổng bí thư. Ông cũng là người soạn thảo Luận cương chính trị. Trần Phú bị thực dân Pháp bắt tháng 4-1931 và hi sinh ngày 6-9-1931 tại Sài Gòn.\nLê Hồng Phong là Tổng bí thư từ Đại hội I (3-1935); Hà Huy Tập từ 1936; Nguyễn Văn Cừ từ 3-1938. Cần ghi nhớ thứ tự: Trần Phú → Lê Hồng Phong → Hà Huy Tập → Nguyễn Văn Cừ."
  },
  {
    "id": "HIST12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hạn chế của Luận cương chính trị 10-1930",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm hạn chế chủ yếu của Luận cương chính trị (10-1930) so với Cương lĩnh chính trị đầu tiên là gì?",
    "options": [
      "Chỉ chống đế quốc, không đề cập đến nhiệm vụ chống phong kiến và ruộng đất",
      "Chủ trương làm ngay cách mạng xã hội chủ nghĩa, bỏ qua giai đoạn dân tộc dân chủ nhân dân, quốc hữu hóa toàn bộ ruộng đất và tư liệu sản xuất ngay từ đầu",
      "Chưa nêu mâu thuẫn chủ yếu của xã hội thuộc địa, nặng đấu tranh giai cấp và ruộng đất, chưa đánh giá đúng tiểu tư sản, tư sản dân tộc",
      "Không nêu vai trò lãnh đạo của Đảng và liên minh công nông trong cách mạng"
    ],
    "correctIndex": 2,
    "hint": "Hãy so sánh việc xác định kẻ thù và lực lượng cách mạng của hai văn kiện.",
    "explanation": "Luận cương 10-1930 của Trần Phú xác định đúng tính chất cách mạng là cách mạng tư sản dân quyền và thổ địa, nhưng hạn chế: chưa nêu được mâu thuẫn chủ yếu giữa dân tộc Việt Nam với đế quốc, nên chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; đặt nặng đấu tranh giai cấp; không đánh giá đúng khả năng tham gia cách mạng của tiểu tư sản, tư sản dân tộc, địa chủ vừa và nhỏ.\nLuận cương vẫn nêu vai trò lãnh đạo của Đảng, chống cả đế quốc và phong kiến, và không chủ trương làm cách mạng XHCN ngay. Hạn chế này sau được Hội nghị Trung ương 8 (1941) khắc phục."
  },
  {
    "id": "HIST12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đông Dương Cộng sản Liên đoàn gia nhập Đảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc Đông Dương Cộng sản Liên đoàn gia nhập Đảng Cộng sản Việt Nam (24-2-1930) có ý nghĩa như thế nào?",
    "options": [
      "Là bước đầu hình thành Mặt trận Dân tộc thống nhất rộng rãi chống phát xít",
      "Là sự kiện thành lập Hội Việt Nam Cách mạng Thanh niên ở Quảng Châu do Nguyễn Ái Quốc sáng lập",
      "Hoàn tất việc thống nhất các tổ chức cộng sản trong nước thành một đảng duy nhất",
      "Là sự kiện mở đầu phong trào Xô viết Nghệ - Tĩnh và các cuộc đấu tranh nông dân"
    ],
    "correctIndex": 2,
    "hint": "Trong ba tổ chức cộng sản năm 1929, tổ chức này chưa dự Hội nghị hợp nhất đầu năm 1930.",
    "explanation": "Do điều kiện liên lạc, đại biểu của Đông Dương Cộng sản Liên đoàn không kịp dự Hội nghị hợp nhất. Sau đó, ngày 24-2-1930, Đông Dương Cộng sản Liên đoàn xin gia nhập Đảng Cộng sản Việt Nam và được chấp nhận. Từ đó, các tổ chức cộng sản ở Việt Nam đã thống nhất thành một đảng duy nhất, chấm dứt tình trạng chia rẽ năm 1929.\nMặt trận Việt Minh thành lập tháng 5-1941; Xô viết Nghệ - Tĩnh nổ ra từ tháng 9-1930; Hội Việt Nam Cách mạng Thanh niên thành lập tháng 6-1925."
  },
  {
    "id": "HIST12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa của sự ra đời của Đảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lịch sử quan trọng nhất của sự ra đời Đảng Cộng sản Việt Nam (đầu năm 1930) là gì?",
    "options": [
      "Đánh bại hoàn toàn chủ nghĩa thực dân Pháp, mở ra thời kì độc lập tự do",
      "Chấm dứt khủng hoảng về đường lối và giai cấp lãnh đạo; cách mạng có đường lối đúng và một đảng tiên phong lãnh đạo",
      "Đưa Việt Nam tiến thẳng lên chủ nghĩa xã hội, xóa bỏ chế độ phong kiến",
      "Hoàn thành nhiệm vụ giải phóng dân tộc, đưa đất nước thoát khỏi ách đô hộ của thực dân Pháp và phát xít Nhật, giành độc lập hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ đến tình trạng khủng hoảng đường lối cứu nước trước năm 1930.",
    "explanation": "Trước năm 1930, các phong trào yêu nước theo khuynh hướng phong kiến và dân chủ tư sản đều thất bại, cách mạng Việt Nam khủng hoảng về đường lối và giai cấp lãnh đạo. Sự ra đời của Đảng là kết quả của sự kết hợp chủ nghĩa Mác - Lênin, phong trào công nhân và phong trào yêu nước, chấm dứt khủng hoảng, đưa cách mạng sang giai đoạn mới với đường lối đúng đắn, độc lập dân tộc gắn với chủ nghĩa xã hội.\nGiải phóng dân tộc phải đến 1945-1975 mới hoàn thành; Pháp bị đánh bại năm 1954; Việt Nam tiến lên CNXH từ 1954 (miền Bắc), 1975 (cả nước)."
  },
  {
    "id": "HIST12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên nhân phong trào cách mạng 1930 - 1931",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân trực tiếp thúc đẩy phong trào cách mạng 1930 - 1931 bùng nổ là gì?",
    "options": [
      "Cuộc cải cách ruộng đất do chính quyền thực dân Pháp tiến hành ở Nam Kỳ",
      "Tác động của khủng hoảng kinh tế 1929-1933 và khủng bố trắng của Pháp, cùng sự lãnh đạo của Đảng",
      "Cuộc Chiến tranh thế giới thứ hai bùng nổ ở châu Âu, Nhật Bản tiến vào Đông Dương và ép Pháp nhượng bộ",
      "Nhật Bản đảo chính Pháp ở Đông Dương, tạo ra khoảng trống quyền lực"
    ],
    "correctIndex": 1,
    "hint": "Kinh tế thế giới lâm vào đại suy thoái từ 1929.",
    "explanation": "Cuộc khủng hoảng kinh tế thế giới 1929-1933 ảnh hưởng nặng nề đến Việt Nam: giá nông sản giảm mạnh, nông dân phá sản, công nhân thất nghiệp, thuế khóa tăng; thực dân Pháp lại khủng bố dã man sau khởi nghĩa Yên Bái (2-1930). Trong bối cảnh đó, Đảng Cộng sản vừa ra đời (2-1930) kịp thời lãnh đạo quần chúng đấu tranh.\nCTTG II bùng nổ năm 1939; Nhật đảo chính Pháp ngày 9-3-1945; Pháp không thực hiện cải cách ruộng đất."
  },
  {
    "id": "HIST12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bãi công Phú Riềng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc đấu tranh nào của công nhân cao su được xem là mở đầu cho phong trào 1930 - 1931, diễn ra ngày 3-2-1930?",
    "options": [
      "Bãi công của thợ nhuộm ở Chợ Lớn đòi cải thiện điều kiện làm việc",
      "Bãi công của công nhân nhà máy sợi Nam Định đòi tăng lương",
      "Bãi công của công nhân nhà máy Ba Son ở Sài Gòn, hơn 1.000 người chống chở vũ khí sang Trung Quốc",
      "Bãi công của khoảng 5.000 công nhân đồn điền cao su Phú Riềng"
    ],
    "correctIndex": 3,
    "hint": "Cuộc đấu tranh diễn ra ngay sau khi Đảng ra đời, ở vùng đất đỏ miền Đông Nam Bộ.",
    "explanation": "Ngày 3-2-1930, ngay sau khi Đảng thành lập, khoảng 5.000 công nhân đồn điền cao su Phú Riềng (Bình Phước) bãi công đòi cải thiện đời sống, chống đánh đập, phản đối chủ tư bản Pháp, do chi bộ Đảng ở Phú Riềng lãnh đạo, mở đầu cho cao trào 1930-1931 và trở thành biểu tượng “Phú Riềng đỏ”.\nBa Son bãi công tháng 8-1925; thợ nhuộm Chợ Lớn bãi công 1922; nhà máy sợi Nam Định bãi công tháng 3-1930 (cũng là phong trào thời kì này nhưng không phải cuộc bãi công mở đầu)."
  },
  {
    "id": "HIST12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Ngày Quốc tế Lao động 1-5-1930",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày 1-5-1930 có ý nghĩa gì đối với phong trào công nhân Việt Nam?",
    "options": [
      "Lần đầu tiên công nhân và nhân dân lao động kỉ niệm Quốc tế Lao động; nhiều cuộc đấu tranh nổ ra khắp nơi",
      "Ngày bùng nổ khởi nghĩa Yên Bái do Việt Nam Quốc dân đảng lãnh đạo nhằm lật đổ chính quyền thực dân Pháp ở Bắc Kỳ",
      "Ngày thành lập Hội Việt Nam Cách mạng Thanh niên ở Quảng Châu do Nguyễn Ái Quốc sáng lập",
      "Ngày thành lập Đảng Cộng sản Việt Nam tại Hội nghị hợp nhất ở Hương Cảng"
    ],
    "correctIndex": 0,
    "hint": "Đây là ngày lao động quốc tế được tổ chức lần đầu tiên dưới sự lãnh đạo của Đảng.",
    "explanation": "Dưới sự lãnh đạo của Đảng, ngày 1-5-1930, lần đầu tiên công nhân và nhân dân lao động Việt Nam kỉ niệm ngày Quốc tế Lao động, có nhiều cuộc mít tinh, rải truyền đơn, bãi công ở Hà Nội, Sài Gòn, Vinh - Bến Thủy, Nam Định… Đây là bước đầu của cao trào 1930-1931.\nNgày thành lập Đảng là 3-2-1930; khởi nghĩa Yên Bái 9-2-1930; Hội Việt Nam Cách mạng Thanh niên thành lập tháng 6-1925."
  },
  {
    "id": "HIST12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Biểu tình Hưng Nguyên 12-9-1930",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngày 12-9-1930, cuộc biểu tình của nông dân Hưng Nguyên (Nghệ An) bị thực dân Pháp đàn áp như thế nào?",
    "options": [
      "Pháp ân xá toàn bộ người biểu tình và cho phép thành lập nghiệp đoàn nông dân",
      "Pháp thương lượng với đại diện nông dân, hứa giảm thuế thân và thuế chợ cho nhân dân Nghệ - Tĩnh",
      "Máy bay Pháp ném bom vào đoàn biểu tình, làm 217 người chết và 125 người bị thương",
      "Pháp cho lính nổ súng vào đoàn biểu tình ở Vinh rồi bắt giam hàng loạt người"
    ],
    "correctIndex": 2,
    "hint": "Đây là vụ thảm sát tàn bạo, khiến phong trào lan rộng và chuyển sang đấu tranh vũ trang tự vệ.",
    "explanation": "Ngày 12-9-1930, hơn 8.000 nông dân Hưng Nguyên kéo về Vinh đòi giảm sưu thuế, thực dân Pháp đã cho máy bay ném bom vào đoàn biểu tình làm 217 người chết, 125 người bị thương. Sự kiện khiến quần chúng căm phẫn, phong trào càng lan rộng; chính quyền địa phương ở nhiều nơi tan rã, nhân dân tự thành lập chính quyền Xô viết.\nPháp không ân xá, không thương lượng, không cho lập nghiệp đoàn nông dân. Ngày 12-9 được lấy làm ngày kỉ niệm Xô viết Nghệ - Tĩnh."
  },
  {
    "id": "HIST12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chính quyền Xô viết Nghệ - Tĩnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chính quyền Xô viết ở Nghệ - Tĩnh (9-1930) có tính chất như thế nào?",
    "options": [
      "Chính quyền của địa chủ phong kiến, bảo vệ ruộng đất, quyền lợi của tầng lớp trên và duy trì tô thuế cũ",
      "Chính quyền tay sai do thực dân Pháp lập ra để đàn áp phong trào nông dân",
      "Chính quyền của dân, do dân, vì dân, mang tính chất công - nông, thực hiện quyền làm chủ của nhân dân lao động",
      "Chính quyền của tư sản dân tộc, ủng hộ buôn bán, công nghiệp trong nước và hợp tác với chính quyền thực dân Pháp ở địa phương"
    ],
    "correctIndex": 2,
    "hint": "Chính quyền do các Ban chấp hành nông hội và các tổ chức của Đảng lãnh đạo thành lập ở thôn xã.",
    "explanation": "Từ tháng 9-1930, khi chính quyền địa phương của thực dân tan rã ở nhiều nơi, các Xô viết (thôn xã) do Đảng lãnh đạo ra đời ở Nghệ An, Hà Tĩnh. Đây là chính quyền của dân, do dân, vì dân đầu tiên: có Ban chấp hành nông hội, đội tự vệ đỏ, tòa án nhân dân, thực hiện các biện pháp chính trị - kinh tế - văn hóa - xã hội thiết thực.\nKhông phải chính quyền của địa chủ, tư sản hay tay sai Pháp. Xô viết bị đàn áp tới đầu 1931."
  },
  {
    "id": "HIST12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chính sách của Xô viết Nghệ - Tĩnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các chính sách nào dưới đây do chính quyền Xô viết Nghệ - Tĩnh thực hiện?",
    "options": [
      "Tăng thuế ruộng và thuế thân để xây dựng quân đội thường trực, bảo vệ chính quyền non trẻ khỏi kẻ thù",
      "Bảo hộ ruộng đất của địa chủ, buộc nông dân nộp tô như cũ để ổn định xã hội",
      "Chia ruộng đất công cho dân cày nghèo, giảm tô, xóa nợ; bãi bỏ thuế thân, thuế chợ; xóa bỏ mê tín dị đoan",
      "Lập ngân hàng tư nhân cho vay nặng lãi và khuyến khích buôn bán tự do"
    ],
    "correctIndex": 2,
    "hint": "Chính sách tập trung quyền lợi cho nông dân và nhân dân lao động.",
    "explanation": "Chính quyền Xô viết thực hiện nhiều chính sách tiến bộ: chia ruộng đất công cho dân cày nghèo, giảm tô, xóa nợ, bãi bỏ thuế thân, thuế chợ, thuế đò; bảo đảm trật tự trị an (đội tự vệ đỏ), mở lớp học chữ quốc ngữ, bài trừ mê tín dị đoan, xóa bỏ các tập tục lạc hậu, xây dựng đời sống mới.\nCác phương án còn lại (tăng thuế, bảo hộ địa chủ, ngân hàng tư nhân) đều đi ngược lại tính chất của chính quyền Xô viết."
  },
  {
    "id": "HIST12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quốc tế Cộng sản công nhận Đảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tháng 4-1931, sự kiện nào có ý nghĩa quan trọng đối với Đảng Cộng sản Đông Dương trên trường quốc tế?",
    "options": [
      "Đảng được Quốc tế Cộng sản công nhận là phân bộ độc lập trực thuộc Quốc tế Cộng sản",
      "Đảng tổ chức Đại hội đại biểu toàn quốc lần thứ hai ở Tuyên Quang để bầu Ban Chấp hành Trung ương mới",
      "Đảng thành lập Mặt trận Việt Minh để tập hợp mọi lực lượng yêu nước chống Nhật",
      "Đảng ra tuyên bố giải thể, chuyển sang hoạt động hợp pháp trong Quốc tế Cộng sản"
    ],
    "correctIndex": 0,
    "hint": "Sự công nhận này đến sau khi cao trào 1930-1931 chứng tỏ năng lực lãnh đạo của Đảng.",
    "explanation": "Tháng 4-1931, Quốc tế Cộng sản công nhận Đảng Cộng sản Đông Dương là phân bộ độc lập trực thuộc Quốc tế Cộng sản, đánh giá cao vai trò của Đảng trong phong trào 1930-1931. Điều này nâng cao uy tín quốc tế của Đảng.\nMặt trận Việt Minh thành lập tháng 5-1941; Đại hội II của Đảng diễn ra tháng 2-1951; Đảng không giải thể, dù bị khủng bố nặng nề (Tổng bí thư Trần Phú bị bắt tháng 4-1931, Nguyễn Ái Quốc bị bắt ở Hồng Kông 6-1931)."
  },
  {
    "id": "HIST12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên nhân thất bại của phong trào 1930 - 1931",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu dẫn đến thất bại của phong trào cách mạng 1930 - 1931 là gì?",
    "options": [
      "Đảng không có đường lối rõ ràng, không có Cương lĩnh chính trị để lãnh đạo",
      "Kẻ thù còn mạnh, đàn áp khốc liệt; lực lượng cách mạng mới ra đời, Đảng còn non trẻ, chưa nhiều kinh nghiệm",
      "Nhân dân không ủng hộ phong trào và không tham gia các cuộc đấu tranh của Đảng",
      "Phong trào bị Nhật Bản đàn áp ngay từ đầu và bị Quốc tế Cộng sản phản đối, rút lại sự ủng hộ về đường lối"
    ],
    "correctIndex": 1,
    "hint": "Hãy so sánh tương quan lực lượng và tuổi đời của Đảng lúc đó.",
    "explanation": "Phong trào bị thực dân Pháp đàn áp bằng máy bay, quân đội, khủng bố trắng; tương quan lực lượng chênh lệch, Đảng mới ra đời (2-1930), cơ sở còn mỏng, thiếu kinh nghiệm lãnh đạo, thêm điều kiện bí mật; nhiều cán bộ bị bắt (Trần Phú bị bắt tháng 4-1931).\nNhân dân vẫn ủng hộ mạnh mẽ (phong trào lan khắp nước), Đảng đã có Cương lĩnh và Luận cương; Nhật Bản chưa đàn áp ở Việt Nam thời kì này (1940 mới vào Đông Dương).\nPhong trào dù thất bại vẫn để lại nhiều bài học quý."
  },
  {
    "id": "HIST12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa của phong trào 1930 - 1931",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao phong trào cách mạng 1930 - 1931 được coi là “cuộc tập dượt đầu tiên” của Đảng và quần chúng cho Cách mạng tháng Tám 1945?",
    "options": [
      "Khẳng định đường lối đúng đắn, để lại bài học về liên minh công nông, xây dựng chính quyền, lực lượng cách mạng và rèn luyện cán bộ",
      "Đã đánh bại hoàn toàn thực dân Pháp, buộc Pháp phải trao trả độc lập",
      "Đã giành được chính quyền trên phạm vi cả nước và thành lập nhà nước công nông",
      "Do Mặt trận Việt Minh lãnh đạo, trực tiếp chuẩn bị lực lượng và phát động khởi nghĩa vũ trang giành chính quyền trên phạm vi toàn quốc"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến những kinh nghiệm quý báu về tổ chức, lực lượng mà phong trào để lại.",
    "explanation": "Phong trào 1930-1931 khẳng định đường lối cách mạng đúng đắn của Đảng, quyền lãnh đạo của giai cấp công nhân; khối liên minh công - nông được hình thành; quần chúng được rèn luyện, Đảng tích lũy kinh nghiệm về xây dựng chính quyền, xây dựng lực lượng, tuyên truyền, vận động; Quốc tế Cộng sản công nhận Đảng. Vì thế, đây là cuộc tập dượt đầu tiên cho Cách mạng tháng Tám.\nPhong trào không giành được chính quyền trên cả nước, không do Việt Minh (1941) lãnh đạo và cũng không đánh bại hoàn toàn Pháp."
  },
  {
    "id": "HIST12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bài học liên minh công nông",
    "category": "application",
    "difficulty": "hard",
    "question": "Một trong những bài học quan trọng nhất mà Đảng rút ra từ phong trào 1930 - 1931 là gì?",
    "options": [
      "Chỉ dựa vào viện trợ nước ngoài và lực lượng quân sự bên ngoài để chống Pháp",
      "Chỉ cần đấu tranh kinh tế, đòi tăng lương giảm thuế và cải thiện đời sống là đủ để giành thắng lợi hoàn toàn",
      "Chỉ cần thương lượng, đấu tranh nghị trường với thực dân Pháp là đủ",
      "Xây dựng khối liên minh công nông vững chắc, phát huy vai trò lãnh đạo của Đảng và sức mạnh quần chúng"
    ],
    "correctIndex": 3,
    "hint": "Lực lượng chủ yếu của phong trào 1930-1931 là công nhân và nông dân.",
    "explanation": "Phong trào 1930-1931 cho thấy công nhân và nông dân là lực lượng chủ yếu, nên Đảng rút bài học xây dựng khối liên minh công - nông, nâng cao vai trò lãnh đạo, sức mạnh của quần chúng; đồng thời cần sáng tạo hình thức tổ chức và đấu tranh, chuẩn bị lực lượng chính trị và vũ trang.\nChỉ đấu tranh kinh tế không đủ giành độc lập; chỉ dựa vào nước ngoài trái với nguyên tắc độc lập tự chủ; thương lượng với thực dân chỉ dẫn tới cải lương, không đưa tới thắng lợi."
  },
  {
    "id": "HIST12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đại hội VII Quốc tế Cộng sản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đại hội VII của Quốc tế Cộng sản (7-1935) có chủ trương quan trọng nào?",
    "options": [
      "Phát động cách mạng vô sản đồng loạt ở tất cả các nước tư bản, giành chính quyền bằng khởi nghĩa vũ trang",
      "Chủ trương đấu tranh vũ trang chống chủ nghĩa đế quốc ở các nước thuộc địa",
      "Thành lập Mặt trận nhân dân rộng rãi chống chủ nghĩa phát xít và nguy cơ chiến tranh",
      "Chủ trương giải thể Quốc tế Cộng sản để các đảng hoạt động độc lập"
    ],
    "correctIndex": 2,
    "hint": "Lúc này chủ nghĩa phát xít lên cầm quyền ở Đức, Ý và Nhật.",
    "explanation": "Đại hội VII Quốc tế Cộng sản họp ở Mátxcơva (25-7 đến 20-8-1935) xác định kẻ thù trước mắt của nhân dân thế giới là chủ nghĩa phát xít, chủ trương thành lập Mặt trận nhân dân rộng rãi chống phát xít và chiến tranh, đòi dân sinh dân chủ. Đây là cơ sở để Đảng Cộng sản Đông Dương điều chỉnh chiến lược 1936-1939.\nQuốc tế Cộng sản chỉ giải thể năm 1943; Đại hội không chủ trương phát động cách mạng vô sản đồng loạt như trước."
  },
  {
    "id": "HIST12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt trận nhân dân Pháp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc Mặt trận nhân dân lên cầm quyền ở Pháp (6-1936) đã tác động như thế nào tới Đông Dương?",
    "options": [
      "Pháp chấm dứt hoàn toàn chế độ thuộc địa, rút quân khỏi Đông Dương và công nhận quyền tự trị của người bản xứ",
      "Pháp tăng cường khủng bố, cấm mọi hoạt động báo chí và lập hội ở Đông Dương",
      "Chính phủ Pháp nới lỏng chính sách ở thuộc địa: ân xá tù chính trị, cho phép một số quyền tự do báo chí, lập hội",
      "Pháp trao trả độc lập cho Việt Nam, công nhận chính phủ Việt Nam và rút toàn bộ quân đội, quan chức khỏi Đông Dương"
    ],
    "correctIndex": 2,
    "hint": "Mặt trận nhân dân Pháp gồm đảng Cộng sản, đảng Xã hội và đảng Cấp tiến.",
    "explanation": "Tháng 6-1936, Mặt trận nhân dân do Lêông Blum đứng đầu lên cầm quyền ở Pháp, ban hành một số cải cách tiến bộ ở thuộc địa: thả một phần tù chính trị, nới lỏng báo chí, cho phép lập hội và hoạt động hợp pháp trong chừng mực nhất định. Nhờ vậy Đảng ta có điều kiện tổ chức đấu tranh công khai và nửa công khai.\nChế độ thuộc địa vẫn tồn tại; Việt Nam chưa được trao trả độc lập; chính sách khủng bố không phải xu hướng chủ đạo giai đoạn này."
  },
  {
    "id": "HIST12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị Trung ương 7-1936",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội nghị Ban Chấp hành Trung ương Đảng (7-1936) do Lê Hồng Phong chủ trì xác định kẻ thù trước mắt của cách mạng Đông Dương là:",
    "options": [
      "Phát xít Đức và Ý",
      "Toàn bộ thực dân Pháp và phong kiến",
      "Bọn phản động thuộc địa Pháp và tay sai",
      "Phát xít Nhật"
    ],
    "correctIndex": 2,
    "hint": "Lúc này Đảng thay đổi cách xác định kẻ thù để tập hợp lực lượng rộng rãi.",
    "explanation": "Hội nghị Trung ương họp ở Thượng Hải (7-1936) xác định: nhiệm vụ trước mắt là chống chế độ phản động thuộc địa, chống phát xít, chống chiến tranh, đòi tự do, dân sinh, dân chủ, cơm áo và hòa bình; kẻ thù trước mắt là bọn phản động thuộc địa Pháp và tay sai; đồng thời chủ trương thành lập Mặt trận thống nhất nhân dân phản đế Đông Dương (sau đổi thành Mặt trận Dân chủ Đông Dương, 3-1938).\nPhát xít Nhật là kẻ thù từ Hội nghị Trung ương 8 (1941), không phải thời kì này."
  },
  {
    "id": "HIST12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt trận Dân chủ Đông Dương",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tháng 3-1938, Mặt trận thống nhất nhân dân phản đế Đông Dương được đổi tên thành gì?",
    "options": [
      "Mặt trận Dân chủ Đông Dương",
      "Mặt trận Tổ quốc Việt Nam",
      "Mặt trận Việt Minh",
      "Mặt trận Liên Việt"
    ],
    "correctIndex": 0,
    "hint": "Tên mới nhấn mạnh nhiệm vụ đấu tranh đòi tự do, dân chủ giai đoạn này.",
    "explanation": "Hội nghị Trung ương Đảng (3-1938) do Tổng bí thư Nguyễn Văn Cừ chủ trì quyết định đổi tên Mặt trận thống nhất nhân dân phản đế Đông Dương thành Mặt trận Dân chủ Đông Dương, phù hợp với nhiệm vụ trước mắt là đòi tự do, dân sinh, dân chủ, cơm áo và hòa bình, tập hợp rộng rãi các giai cấp, tầng lớp, đảng phái, tôn giáo.\nMặt trận Việt Minh thành lập 19-5-1941; Mặt trận Liên Việt (1951) và Mặt trận Tổ quốc Việt Nam (1955) ra đời trong thời kì sau."
  },
  {
    "id": "HIST12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hình thức đấu tranh 1936 - 1939",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phương pháp đấu tranh đặc trưng của Đảng trong phong trào dân chủ 1936 - 1939 là gì?",
    "options": [
      "Kết hợp hình thức công khai, nửa công khai với bí mật, hợp pháp với bất hợp pháp",
      "Chỉ dùng đấu tranh vũ trang, khởi nghĩa từng phần ở nông thôn và miền núi",
      "Chỉ đấu tranh trong nghị trường, qua Viện Dân biểu và Hội đồng thành phố",
      "Hoạt động hoàn toàn bí mật, tránh mọi hình thức đấu tranh công khai, hợp pháp để bảo toàn lực lượng"
    ],
    "correctIndex": 0,
    "hint": "Đảng tận dụng điều kiện nới lỏng của chính sách Pháp để mở rộng quần chúng.",
    "explanation": "Trong phong trào dân chủ 1936-1939, Đảng chủ trương kết hợp các hình thức đấu tranh công khai, nửa công khai và bí mật, hợp pháp và bất hợp pháp: lập các hội ái hữu, hội tế, hội học nghề; xuất bản báo chí công khai (Tin tức, Dân chúng, Lao động, Tiền phong); đấu tranh nghị trường (Viện dân biểu); tổ chức mít tinh, biểu tình, đón phái viên.\nPhương án chỉ bí mật, chỉ vũ trang hay chỉ nghị trường đều phiến diện, không phản ánh đúng chủ trương."
  },
  {
    "id": "HIST12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phong trào Đông Dương Đại hội",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phong trào Đông Dương Đại hội (1936) nhằm mục đích gì?",
    "options": [
      "Chuẩn bị lực lượng, vũ khí và căn cứ địa cho cuộc khởi nghĩa vũ trang nhằm giành chính quyền trên cả nước",
      "Thu thập nguyện vọng nhân dân, tiến tới triệu tập Đông Dương Đại hội, gửi yêu sách đến Chính phủ Pháp",
      "Tổ chức bầu cử Quốc hội và thành lập chính phủ liên hiệp ở Đông Dương",
      "Thành lập Mặt trận Việt Minh để lãnh đạo toàn dân đánh Pháp, đuổi Nhật"
    ],
    "correctIndex": 1,
    "hint": "Phong trào diễn ra khi Pháp cử phái đoàn điều tra sang Đông Dương.",
    "explanation": "Giữa năm 1936, Đảng phát động phong trào Đông Dương Đại hội: lập các ủy ban hành động, thu thập nguyện vọng của nhân dân để gửi tới phái đoàn Chính phủ Pháp sang điều tra, tiến tới triệu tập Đông Dương Đại hội. Phong trào lan rộng, đánh dấu bước phát triển của đấu tranh công khai hợp pháp, dù bị chính quyền Pháp cấm.\nChưa phải khởi nghĩa vũ trang; Mặt trận Việt Minh thành lập năm 1941; bầu cử Quốc hội diễn ra ngày 6-1-1946."
  },
  {
    "id": "HIST12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Báo chí công khai và tác phẩm Vấn đề dân cày",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tác phẩm “Vấn đề dân cày” (1937 - 1938) của Qua Ninh và Vân Đình là của các tác giả nào, được viết trong hoạt động nào?",
    "options": [
      "Trường Chinh và Võ Nguyên Giáp; viết trên báo chí công khai để tuyên truyền đường lối ruộng đất của Đảng",
      "Hoàng Văn Thụ và Lê Hồng Phong; viết trong thời gian bị giam ở Côn Đảo",
      "Phan Bội Châu và Phan Châu Trinh; viết trong phong trào Đông Du và Duy Tân",
      "Nguyễn Ái Quốc và Trần Phú; viết ở nước ngoài để truyền bá chủ nghĩa Mác - Lênin vào phong trào công nhân Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Hai tác giả dùng bút danh khi viết sách.",
    "explanation": "“Vấn đề dân cày” là cuốn sách của Qua Ninh (Trường Chinh) và Vân Đình (Võ Nguyên Giáp) xuất bản năm 1938, trình bày tình cảnh nông dân và đường lối của Đảng về vấn đề ruộng đất trong thời kì Mặt trận dân chủ. Các tác giả còn viết nhiều bài trên báo Tin tức, Dân chúng, Tiền phong.\nPhan Bội Châu, Phan Châu Trinh là các nhà yêu nước đầu thế kỉ XX; Nguyễn Ái Quốc và Trần Phú viết văn kiện khác; thời Điện Biên Phủ không liên quan đến tác phẩm này."
  },
  {
    "id": "HIST12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mít tinh 1-5-1938",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộc mít tinh ngày 1-5-1938 ở Hà Nội thể hiện điều gì về sức mạnh của phong trào dân chủ?",
    "options": [
      "Sự thay đổi chủ trương của Đảng sang chuẩn bị khởi nghĩa vũ trang giành chính quyền",
      "Khả năng tập hợp đông đảo quần chúng của Đảng và Mặt trận Dân chủ Đông Dương trong điều kiện đấu tranh công khai",
      "Thắng lợi hoàn toàn của phong trào dân chủ, buộc Pháp phải trao trả quyền tự trị",
      "Sự thất bại của hình thức đấu tranh công khai, buộc Đảng phải rút vào hoạt động bí mật hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Cuộc mít tinh thu hút hàng vạn người ở Quảng trường Nhà Đấu Xảo.",
    "explanation": "Ngày 1-5-1938, hàng vạn người dự mít tinh ở Hà Nội đòi tự do, dân sinh, dân chủ, hòa bình, thể hiện sức mạnh của Mặt trận Dân chủ Đông Dương và khả năng tập hợp quần chúng của Đảng bằng đấu tranh công khai, hợp pháp.\nĐây không phải thất bại; thời điểm này Đảng chưa chuyển sang khởi nghĩa vũ trang (phải đến Hội nghị Trung ương 6, 11-1939); cuộc đấu tranh cũng không thể đánh bại hoàn toàn Pháp, mà chỉ buộc chúng phải nhượng bộ một số yêu sách."
  },
  {
    "id": "HIST12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "So sánh phong trào 1930 - 1931 và 1936 - 1939",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt cơ bản giữa phong trào cách mạng 1930 - 1931 và phong trào dân chủ 1936 - 1939 là gì?",
    "options": [
      "Phong trào 1930-1931 chủ yếu công - nông, bí mật, bạo lực, khẩu hiệu độc lập - ruộng đất; phong trào 1936-1939 rộng rãi, công khai, đòi dân chủ, cơm áo, hòa bình",
      "Cả hai phong trào đều lấy đấu tranh nghị trường và xuất bản báo chí làm hình thức chủ yếu",
      "Cả hai phong trào đều do Mặt trận Việt Minh lãnh đạo với khẩu hiệu giải phóng dân tộc",
      "Phong trào 1930-1931 đòi dân chủ, hòa bình, chủ yếu đấu tranh công khai; phong trào 1936-1939 đòi độc lập, chia ruộng đất, chủ yếu đấu tranh vũ trang bí mật ở nông thôn"
    ],
    "correctIndex": 0,
    "hint": "Hãy so sánh về mục tiêu, lực lượng và hình thức đấu tranh.",
    "explanation": "1930-1931: mục tiêu độc lập dân tộc, ruộng đất cho dân cày; lực lượng chủ yếu công - nông; hình thức đấu tranh bí mật, bất hợp pháp, bạo lực (biểu tình, đấu tranh vũ trang tự vệ, Xô viết).\n1936-1939: mục tiêu trước mắt đòi tự do dân sinh, dân chủ, cơm áo, hòa bình; lực lượng rộng rãi (công nhân, nông dân, tiểu tư sản, tư sản dân tộc, cả một số địa chủ yêu nước); hình thức công khai, nửa công khai, hợp pháp.\nViệt Minh ra đời 1941; đấu tranh nghị trường chỉ là một hình thức; giành chính quyền ngay là mục tiêu của 1945."
  },
  {
    "id": "HIST12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa của phong trào dân chủ 1936 - 1939",
    "category": "application",
    "difficulty": "hard",
    "question": "Ý nghĩa quan trọng nhất của phong trào dân chủ 1936 - 1939 đối với cách mạng Việt Nam là gì?",
    "options": [
      "Là cuộc tập dượt lần thứ hai, rèn luyện cán bộ, tổ chức quần chúng, chuẩn bị lực lượng chính trị cho Cách mạng tháng Tám",
      "Xóa bỏ hoàn toàn chế độ phong kiến và chia ruộng đất cho toàn bộ nông dân",
      "Thành lập chính phủ cách mạng lâm thời trên phạm vi cả nước",
      "Giành được độc lập hoàn toàn, buộc Pháp công nhận chủ quyền và thành lập chính phủ liên hiệp lâm thời toàn quốc do các đảng phái cùng tham gia"
    ],
    "correctIndex": 0,
    "hint": "Phong trào 1930 - 1931 là cuộc tập dượt đầu tiên cho Cách mạng tháng Tám; hãy xác định thứ tự của phong trào tiếp theo.",
    "explanation": "Phong trào dân chủ 1936-1939 là cuộc tập dượt lần thứ hai: Đảng trưởng thành về chính trị, tổ chức, kinh nghiệm công tác quần chúng; hàng triệu quần chúng được giác ngộ, tổ chức; tư tưởng dân chủ, chủ nghĩa Mác - Lênin được truyền bá rộng rãi; khối đoàn kết toàn dân được hình thành, chuẩn bị lực lượng cho Cách mạng tháng Tám.\nPhong trào không giành độc lập hoàn toàn, không thành lập chính phủ lâm thời (1945 mới có chính phủ lâm thời) và không xóa bỏ phong kiến."
  },
  {
    "id": "HIST12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị Trung ương 6 (11-1939)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hội nghị Ban Chấp hành Trung ương Đảng (6 đến 8-11-1939) họp ở Bà Điểm (Hóc Môn, Gia Định) có bước chuyển hướng chỉ đạo chiến lược nào?",
    "options": [
      "Tập trung chống phát xít Nhật và phát xít Đức, đòi tự do báo chí, hội họp và thành lập Mặt trận Việt Minh toàn quốc ngay trong năm 1939",
      "Phát động ngay Tổng khởi nghĩa giành chính quyền trong cả nước, thành lập Chính phủ lâm thời và Quân giải phóng",
      "Đặt giải phóng dân tộc lên hàng đầu, tạm gác khẩu hiệu cách mạng ruộng đất, lập Mặt trận dân tộc thống nhất phản đế Đông Dương",
      "Chuyển sang đấu tranh đòi tự do dân chủ, cơm áo và hòa bình, lập Mặt trận Dân chủ Đông Dương, kết hợp công khai và bí mật"
    ],
    "correctIndex": 2,
    "hint": "Chiến tranh thế giới thứ hai bùng nổ tháng 9-1939, Pháp thi hành chính sách thời chiến, đàn áp Đảng.",
    "explanation": "Chiến tranh thế giới thứ hai bùng nổ (9-1939), thực dân Pháp thi hành chính sách thời chiến, đàn áp các lực lượng tiến bộ. Hội nghị Trung ương 6 (11-1939) chủ trương: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất, thay bằng chủ trương tịch thu ruộng đất của bọn đế quốc và địa chủ phản bội quyền lợi dân tộc; thành lập Mặt trận dân tộc thống nhất phản đế Đông Dương; chuyển từ đấu tranh đòi dân sinh dân chủ sang đánh đổ chính quyền đế quốc và tay sai.\nTổng khởi nghĩa chỉ được tiến hành sau tháng 8-1945; chống Nhật là chủ trương từ Hội nghị Trung ương 8."
  },
  {
    "id": "HIST12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Khởi nghĩa Bắc Sơn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khởi nghĩa Bắc Sơn (27-9-1940) nổ ra trong hoàn cảnh nào?",
    "options": [
      "Quân Pháp thất bại ở Điện Biên Phủ, tháo chạy qua Bắc Sơn và nhân dân địa phương nổi dậy giành chính quyền",
      "Quân Nhật đảo chính Pháp ở Đông Dương, quân Pháp bị tước vũ khí và nhân dân Bắc Sơn nổi dậy giành chính quyền",
      "Quân Anh vào Bắc Kỳ giải giáp quân Nhật, quân Pháp quay lại và nhân dân Bắc Sơn nổi dậy đòi độc lập",
      "Quân Nhật tiến vào Lạng Sơn, quân Pháp đầu hàng và tháo chạy qua Bắc Sơn, nhân dân nổi dậy giành chính quyền"
    ],
    "correctIndex": 3,
    "hint": "Sự kiện diễn ra sau khi Nhật vào Đông Dương tháng 9-1940.",
    "explanation": "Ngày 22-9-1940, Nhật tấn công Lạng Sơn, quân Pháp đầu hàng và rút chạy qua châu Bắc Sơn. Đảng bộ địa phương lãnh đạo nhân dân nổi dậy, tước vũ khí quân Pháp, giải tán chính quyền địch, thành lập chính quyền cách mạng, thành lập Đội du kích Bắc Sơn. Sau đó khởi nghĩa bị Pháp đàn áp, nhưng lực lượng được bảo toàn và phát triển.\nNhật đảo chính Pháp ngày 9-3-1945; Điện Biên Phủ là năm 1954; quân Anh vào Nam Việt Nam tháng 9-1945."
  },
  {
    "id": "HIST12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Khởi nghĩa Nam Kỳ 1940",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc khởi nghĩa Nam Kỳ (23-11-1940) có điểm gì đặc biệt?",
    "options": [
      "Nổ ra ngay sau khi Nhật đảo chính Pháp, giành chính quyền ở Sài Gòn - Chợ Lớn",
      "Diễn ra ở Bắc Sơn, Lạng Sơn, do binh lính và đồng bào dân tộc thiểu số tiến hành",
      "Do Mặt trận Việt Minh lãnh đạo và có sự tham gia của Đội Cứu quốc quân",
      "Lá cờ đỏ sao vàng lần đầu tiên xuất hiện trong cuộc khởi nghĩa"
    ],
    "correctIndex": 3,
    "hint": "Lá cờ này sau trở thành quốc kì của nước Việt Nam.",
    "explanation": "Ngày 23-11-1940, khởi nghĩa Nam Kỳ nổ ra ở nhiều tỉnh Nam Kỳ (Mỹ Tho, Sa Đéc, Cần Thơ, Gia Định…), thành lập chính quyền cách mạng ở một số nơi, lá cờ đỏ sao vàng lần đầu tiên xuất hiện. Khởi nghĩa bị Pháp đàn áp khốc liệt, nhiều cán bộ như Nguyễn Văn Cừ, Võ Văn Tần bị bắt và hi sinh.\nViệt Minh chưa ra đời (5-1941); khởi nghĩa Bắc Sơn là tháng 9-1940; Nhật đảo chính Pháp là tháng 3-1945."
  },
  {
    "id": "HIST12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Binh biến Đô Lương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc binh biến Đô Lương (13-1-1941) do ai lãnh đạo và diễn ra ở đâu?",
    "options": [
      "Do Phan Đình Phùng lãnh đạo, ở Hương Khê",
      "Do Đội Cung lãnh đạo, ở Đô Lương (Nghệ An)",
      "Do Nguyễn Thái Học lãnh đạo, ở Yên Bái",
      "Do Tôn Đức Thắng lãnh đạo, ở Ba Son"
    ],
    "correctIndex": 1,
    "hint": "Sự kiện diễn ra ở Nghệ An, khi binh lính người Việt bị Pháp đưa sang Lào.",
    "explanation": "Ngày 13-1-1941, binh lính người Việt ở đồn Chợ Rạng (Đô Lương, Nghệ An) do Đội Cung (Nguyễn Văn Cung) chỉ huy nổi dậy chống Pháp. Cuộc binh biến bị dập tắt nhưng gây tiếng vang lớn, góp phần thúc đẩy phong trào cách mạng.\nNguyễn Thái Học lãnh đạo khởi nghĩa Yên Bái (1930); Phan Đình Phùng lãnh đạo khởi nghĩa Hương Khê (cuối thế kỉ XIX); Tôn Đức Thắng tổ chức bãi công Ba Son (1925). Cần phân biệt các phong trào theo thời gian."
  },
  {
    "id": "HIST12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyễn Ái Quốc về nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng Việt Nam vào thời gian, địa điểm nào?",
    "options": [
      "Ngày 3-2-1930, từ Xiêm về Hương Cảng để chủ trì Hội nghị hợp nhất các tổ chức cộng sản",
      "Ngày 28-1-1941, qua cột mốc 108 biên giới Việt - Trung, về Pác Bó (Cao Bằng)",
      "Ngày 19-8-1945, từ Pác Bó về Hà Nội để trực tiếp chỉ đạo cuộc khởi nghĩa giành chính quyền",
      "Ngày 11-11-1924, từ Mátxcơva về Quảng Châu để thành lập Hội Việt Nam Cách mạng Thanh niên"
    ],
    "correctIndex": 1,
    "hint": "Sau hơn 30 năm bôn ba hải ngoại, Người trở về đất nước tại vùng biên giới Cao Bằng.",
    "explanation": "Ngày 28-1-1941, sau hơn 30 năm hoạt động ở nước ngoài, Nguyễn Ái Quốc về nước qua cột mốc 108 (nay là mốc 675) biên giới Việt - Trung ở Cao Bằng, về Pác Bó (Hà Quảng) xây dựng căn cứ địa cách mạng, tiếp đó triệu tập Hội nghị Trung ương 8 (5-1941).\n- 11-11-1924: Người đến Quảng Châu (Trung Quốc).\n- 3-2-1930: ngày thành lập Đảng.\n- 19-8-1945: khởi nghĩa giành chính quyền ở Hà Nội; thời gian đó Người ở Tân Trào."
  },
  {
    "id": "HIST12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị Trung ương 8 (5-1941)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nội dung nổi bật nhất của Hội nghị Trung ương 8 (10 đến 19-5-1941) do Nguyễn Ái Quốc chủ trì ở Pác Bó (Cao Bằng) là gì?",
    "options": [
      "Chuyển ngay sang khởi nghĩa vũ trang giành chính quyền trong cả nước, thành lập Chính phủ lâm thời",
      "Xác định cách mạng ruộng đất là nhiệm vụ trung tâm; thành lập Mặt trận Phản đế; chuẩn bị đấu tranh nghị trường",
      "Chủ trương đấu tranh đòi tự do dân chủ, cơm áo, hòa bình; thành lập Mặt trận Dân chủ Đông Dương",
      "Giải phóng dân tộc là nhiệm vụ hàng đầu; thành lập Mặt trận Việt Minh; chuẩn bị khởi nghĩa vũ trang"
    ],
    "correctIndex": 3,
    "hint": "Hội nghị khắc phục hạn chế của Luận cương 10-1930 về vấn đề dân tộc và giai cấp.",
    "explanation": "Hội nghị Trung ương 8 xác định mâu thuẫn chủ yếu là giữa dân tộc Việt Nam với đế quốc phát xít Pháp - Nhật, nên giải phóng dân tộc là nhiệm vụ hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất (chỉ tịch thu ruộng đất của đế quốc và Việt gian, giảm tô, giảm tức); thành lập Mặt trận Việt Minh; chủ trương thành lập nước Việt Nam Dân chủ Cộng hòa sau khởi nghĩa; coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm.\nCác phương án còn lại là nội dung của giai đoạn 1936-1939 hoặc của Luận cương 10-1930."
  },
  {
    "id": "HIST12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt trận Việt Minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt trận Việt Nam độc lập đồng minh (Việt Minh) được thành lập vào ngày nào?",
    "options": [
      "19-5-1941",
      "28-1-1941",
      "22-12-1944",
      "9-3-1945"
    ],
    "correctIndex": 0,
    "hint": "Mặt trận ra đời ở Pác Bó (Cao Bằng) ngay sau Hội nghị Trung ương 8.",
    "explanation": "Ngày 19-5-1941, Mặt trận Việt Nam độc lập đồng minh (gọi tắt là Việt Minh) thành lập, tập hợp mọi lực lượng yêu nước trong một mặt trận dân tộc thống nhất để cứu nước, với cơ quan ngôn luận là báo Việt Nam độc lập. Việt Minh đã xây dựng được các hội cứu quốc và cơ sở rộng rãi, trở thành lực lượng nòng cốt của Cách mạng tháng Tám.\n- 28-1-1941: Nguyễn Ái Quốc về nước.\n- 22-12-1944: thành lập Đội Việt Nam tuyên truyền giải phóng quân.\n- 9-3-1945: Nhật đảo chính Pháp."
  },
  {
    "id": "HIST12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vì sao tạm gác khẩu hiệu cách mạng ruộng đất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Hội nghị Trung ương 8 (1941) chủ trương tạm gác khẩu hiệu cách mạng ruộng đất?",
    "options": [
      "Để đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tập hợp rộng rãi mọi lực lượng yêu nước, kể cả một bộ phận địa chủ",
      "Vì nông dân đã có đủ ruộng đất canh tác nên Đảng không còn cần đặt vấn đề ruộng đất nữa",
      "Vì Đảng từ bỏ mục tiêu giải phóng nông dân, chuyển sang tập trung bảo vệ quyền lợi của địa chủ và tư sản",
      "Vì thực dân Pháp đã chia ruộng đất cho nông dân nghèo ở Bắc Kỳ, Trung Kỳ từ năm 1940 nên cách mạng ruộng đất không còn cần thiết"
    ],
    "correctIndex": 0,
    "hint": "Mâu thuẫn chủ yếu lúc này là giữa dân tộc Việt Nam với phát xít Pháp - Nhật.",
    "explanation": "Trong hoàn cảnh Pháp - Nhật cùng thống trị, mâu thuẫn dân tộc trở thành chủ yếu. Để tập hợp rộng rãi lực lượng yêu nước, kể cả địa chủ vừa và nhỏ, tư sản dân tộc, Đảng chỉ chủ trương tịch thu ruộng đất của đế quốc và Việt gian chia cho dân cày nghèo, giảm tô, giảm tức; tạm gác khẩu hiệu “đánh đổ địa chủ, chia ruộng đất cho dân cày”.\nNông dân chưa có đủ ruộng đất, Đảng không từ bỏ mục tiêu ruộng đất mà chỉ điều chỉnh, và Pháp không chia ruộng cho nông dân.\nĐây là sự điều chỉnh chiến lược khắc phục hạn chế của Luận cương 10-1930."
  },
  {
    "id": "HIST12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đội Việt Nam tuyên truyền giải phóng quân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đội Việt Nam tuyên truyền giải phóng quân được thành lập ngày 22-12-1944 có nhiệm vụ và đặc điểm gì?",
    "options": [
      "Gồm 1.000 chiến sĩ, do Hồ Chí Minh trực tiếp chỉ huy, hoạt động ở vùng căn cứ Bắc Sơn - Vũ Nhai",
      "Là lực lượng vũ trang đầu tiên của Mặt trận Việt Minh ở Nam Kỳ, thành lập sau khởi nghĩa 1940",
      "Gồm 34 chiến sĩ, do Võ Nguyên Giáp chỉ huy, đặt nền móng cho Quân đội nhân dân Việt Nam",
      "Được thành lập sau khi giành chính quyền ở Hà Nội, làm nhiệm vụ bảo vệ chính phủ lâm thời"
    ],
    "correctIndex": 2,
    "hint": "Đội thành lập ở khu rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng).",
    "explanation": "Ngày 22-12-1944, theo chỉ thị của Hồ Chí Minh, Đội Việt Nam tuyên truyền giải phóng quân thành lập ở rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng) gồm 34 người do Võ Nguyên Giáp chỉ huy; phương châm: “chính trị trọng hơn quân sự, tuyên truyền trọng hơn chiến đấu”. Đây là tiền thân của Quân đội nhân dân Việt Nam.\nĐội không phải lực lượng 1.000 người; không hoạt động ở Nam Kỳ; được thành lập trước Cách mạng tháng Tám chứ không sau."
  },
  {
    "id": "HIST12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Chỉ thị Nhật - Pháp bắn nhau và hành động của chúng ta",
    "category": "application",
    "difficulty": "hard",
    "question": "Chỉ thị “Nhật - Pháp bắn nhau và hành động của chúng ta” (12-3-1945) xác định kẻ thù cụ thể, trước mắt của nhân dân Đông Dương là ai?",
    "options": [
      "Thực dân Pháp",
      "Địa chủ phong kiến",
      "Phát xít Nhật",
      "Phát xít Đức và Ý"
    ],
    "correctIndex": 2,
    "hint": "Nhật vừa đảo chính Pháp ngày 9-3-1945 và trở thành lực lượng thống trị.",
    "explanation": "Ngày 9-3-1945, Nhật đảo chính Pháp ở Đông Dương, độc chiếm Đông Dương. Ngày 12-3-1945, Ban Thường vụ Trung ương Đảng ra Chỉ thị “Nhật - Pháp bắn nhau và hành động của chúng ta”, xác định kẻ thù chính, cụ thể, trước mắt của nhân dân Đông Dương là phát xít Nhật; thay khẩu hiệu “đánh đuổi Pháp - Nhật” bằng “đánh đuổi phát xít Nhật”; phát động cao trào kháng Nhật cứu nước làm tiền đề cho Tổng khởi nghĩa.\nĐịa chủ phong kiến, thực dân Pháp, phát xít Đức, Ý không phải kẻ thù trước mắt trong chỉ thị này."
  },
  {
    "id": "HIST12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thời cơ Cách mạng tháng Tám",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện quốc tế nào tạo thời cơ “ngàn năm có một” cho Tổng khởi nghĩa tháng Tám 1945 ở Việt Nam?",
    "options": [
      "Mỹ ném bom nguyên tử xuống Hirôsima và Nagasaki (đầu tháng 8-1945)",
      "Hội nghị Ianta của ba cường quốc kết thúc, phân chia phạm vi ảnh hưởng ở châu Á (2-1945)",
      "Đức đầu hàng Đồng minh không điều kiện, kết thúc chiến tranh ở châu Âu (8-5-1945)",
      "Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện (15-8-1945)"
    ],
    "correctIndex": 3,
    "hint": "Sau sự kiện này quân Nhật ở Đông Dương mất tinh thần, chính quyền tay sai rệu rã.",
    "explanation": "Ngày 15-8-1945, Nhật hoàng tuyên bố đầu hàng Đồng minh không điều kiện. Quân Nhật ở Đông Dương rệu rã, chính quyền Trần Trọng Kim hoang mang, quân Đồng minh chưa vào Việt Nam: đó là thời cơ “ngàn năm có một” để nhân dân ta giành chính quyền.\nĐức đầu hàng 8-5-1945 chưa ảnh hưởng trực tiếp đến Đông Dương; Hội nghị Ianta kết thúc 11-2-1945; Mỹ ném bom nguyên tử xuống Hirôsima ngày 6-8-1945 góp phần thúc ép Nhật nhưng chưa tạo ngay thời cơ ở Việt Nam."
  },
  {
    "id": "HIST12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị toàn quốc của Đảng ở Tân Trào",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị toàn quốc của Đảng họp ở Tân Trào (Tuyên Quang) ngày 14 đến 15-8-1945 đã quyết định gì?",
    "options": [
      "Thành lập Mặt trận Việt Minh",
      "Phát động Tổng khởi nghĩa giành chính quyền trong cả nước",
      "Tuyên bố độc lập",
      "Thành lập Đội Việt Nam tuyên truyền giải phóng quân"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị họp ngay sau khi nhận được tin Nhật sắp đầu hàng.",
    "explanation": "Hội nghị toàn quốc của Đảng (14 đến 15-8-1945) tại Tân Trào quyết định phát động Tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh vào Đông Dương, xác định nguyên tắc: tập trung, thống nhất, kịp thời; đề ra chính sách đối nội, đối ngoại; thành lập Ủy ban khởi nghĩa toàn quốc.\nMặt trận Việt Minh thành lập từ 19-5-1941; Đội Việt Nam tuyên truyền giải phóng quân từ 22-12-1944; Tuyên ngôn độc lập đọc ngày 2-9-1945."
  },
  {
    "id": "HIST12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đại hội Quốc dân Tân Trào",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đại hội Quốc dân Tân Trào (16 đến 17-8-1945) có quyết định quan trọng nào?",
    "options": [
      "Tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh, cử Ủy ban Dân tộc giải phóng do Hồ Chí Minh làm Chủ tịch",
      "Tuyên bố độc lập, thành lập nước Việt Nam Dân chủ Cộng hòa và công bố quốc kì, quốc ca, Chính phủ lâm thời",
      "Quyết định thành lập Mặt trận Việt Minh, thông qua Cương lĩnh cứu nước, cử Ban Chấp hành Trung ương mới do Trường Chinh làm Tổng Bí thư",
      "Cử Quốc hội đầu tiên của nước Việt Nam Dân chủ Cộng hòa, thông qua Hiến pháp và bầu Chủ tịch nước, Chính phủ chính thức"
    ],
    "correctIndex": 0,
    "hint": "Đại hội này cử ra cơ quan được coi là Chính phủ lâm thời.",
    "explanation": "Đại hội Quốc dân (16 đến 17-8-1945) họp ở Tân Trào gồm đại biểu các giới, các dân tộc, tôn giáo, đảng phái trong cả nước. Đại hội tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh, quy định quốc kì cờ đỏ sao vàng, quốc ca Tiến quân ca, cử Ủy ban Dân tộc giải phóng Việt Nam (tức Chính phủ lâm thời) do Hồ Chí Minh làm Chủ tịch.\nViệt Minh thành lập từ 1941; tuyên bố độc lập và thành lập nhà nước vào 2-9-1945; Quốc hội đầu tiên được bầu ngày 6-1-1946."
  },
  {
    "id": "HIST12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Khởi nghĩa giành chính quyền ở Hà Nội",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc khởi nghĩa giành chính quyền ở Hà Nội ngày 19-8-1945 có ý nghĩa như thế nào?",
    "options": [
      "Có ý nghĩa quyết định, cổ vũ nhân dân cả nước nổi dậy giành chính quyền",
      "Chỉ diễn ra ở nội thành, không có lực lượng quần chúng từ các vùng ngoại thành tham gia",
      "Là cuộc khởi nghĩa giành chính quyền đầu tiên của cả nước, mở đầu Tổng khởi nghĩa",
      "Đánh dấu thắng lợi hoàn toàn của Cách mạng tháng Tám trên phạm vi cả nước"
    ],
    "correctIndex": 0,
    "hint": "Hà Nội là trung tâm chính trị của cả nước và là nơi đặt chính quyền bù nhìn.",
    "explanation": "Ngày 19-8-1945, hàng chục vạn nhân dân Hà Nội biểu tình, chiếm Phủ Khâm sai, Tòa thị chính, Sở Cảnh sát,… giành chính quyền. Thắng lợi ở thủ đô có ý nghĩa quyết định, cổ vũ nhân dân Huế (23-8), Sài Gòn (25-8) và các tỉnh nổi dậy, đến ngày 28-8-1945 cuộc Tổng khởi nghĩa về cơ bản thành công trong cả nước; ngày 30-8, vua Bảo Đại thoái vị.\nHà Nội không phải nơi nổ ra khởi nghĩa đầu tiên (nhiều nơi khởi nghĩa từng phần trước đó), và cuộc khởi nghĩa có sự tham gia đông đảo quần chúng."
  },
  {
    "id": "HIST12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Giành chính quyền ở Huế, Sài Gòn và Bảo Đại thoái vị",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sắp xếp đúng thứ tự thời gian các sự kiện trong Tổng khởi nghĩa tháng Tám 1945.",
    "options": [
      "Hà Nội (19-8) → Sài Gòn (23-8) → Huế (25-8) → Bảo Đại thoái vị (30-8)",
      "Sài Gòn (19-8) → Hà Nội (23-8) → Huế (25-8) → Bảo Đại thoái vị (2-9)",
      "Hà Nội (19-8) → Huế (23-8) → Sài Gòn (25-8) → Bảo Đại thoái vị (30-8)",
      "Huế (19-8) → Hà Nội (23-8) → Sài Gòn (25-8) → Bảo Đại thoái vị (30-8)"
    ],
    "correctIndex": 2,
    "hint": "Thủ đô khởi nghĩa trước, sau đó lần lượt miền Trung rồi miền Nam; vua Bảo Đại thoái vị vào cuối tháng.",
    "explanation": "Ngày 19-8-1945 nhân dân Hà Nội giành chính quyền; ngày 23-8 ở Huế; ngày 25-8 ở Sài Gòn (nhân dân Sài Gòn biểu tình khổng lồ, giành chính quyền); ngày 28-8 cuộc Tổng khởi nghĩa về cơ bản thành công trong cả nước; ngày 30-8-1945 vua Bảo Đại thoái vị, trao ấn kiếm cho đại diện Chính phủ lâm thời tại Ngọ Môn (Huế), chấm dứt chế độ quân chủ hơn nghìn năm.\nCác phương án khác đảo thứ tự Hà Nội - Huế - Sài Gòn hoặc ghi sai ngày Bảo Đại thoái vị (2-9 là ngày đọc Tuyên ngôn Độc lập)."
  },
  {
    "id": "HIST12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tuyên ngôn độc lập 2-9-1945",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày 2-9-1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc văn kiện nào, khai sinh nước nào?",
    "options": [
      "Lời kêu gọi toàn quốc kháng chiến, khai sinh nước Việt Nam Cộng hòa",
      "Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa",
      "Chỉ thị Kháng chiến kiến quốc, khai sinh Chính phủ liên hiệp",
      "Hiến pháp 1946, khai sinh nước Cộng hòa xã hội chủ nghĩa Việt Nam"
    ],
    "correctIndex": 1,
    "hint": "Cả nước chào đón sự ra đời của nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á.",
    "explanation": "Ngày 2-9-1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, tuyên bố sự ra đời của nước Việt Nam Dân chủ Cộng hòa, nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á.\n- Lời kêu gọi toàn quốc kháng chiến phát đi ngày 20-12-1946.\n- Hiến pháp đầu tiên thông qua ngày 9-11-1946.\n- Tên nước CHXHCN Việt Nam từ 2-7-1976.\nCần đọc kĩ năm tháng để phân biệt các văn kiện của Chủ tịch Hồ Chí Minh."
  },
  {
    "id": "HIST12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ sở pháp lí của Tuyên ngôn độc lập",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong phần mở đầu Tuyên ngôn Độc lập (2-9-1945), Chủ tịch Hồ Chí Minh dẫn lại những văn kiện nào để làm cơ sở pháp lí?",
    "options": [
      "Tuyên ngôn của Quốc tế Cộng sản và Cương lĩnh của Đảng Cộng sản Đông Dương năm 1930",
      "Hiến chương Liên hợp quốc (1945) và Tuyên ngôn Quốc tế Nhân quyền của Đại hội đồng Liên hợp quốc",
      "Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp",
      "Hiệp ước Vécxai (1919) và Hiệp ước Oasinhtơn (1922) về trật tự thế giới sau chiến tranh"
    ],
    "correctIndex": 2,
    "hint": "Người trích dẫn hai bản tuyên ngôn nổi tiếng thế kỉ XVIII về quyền con người và quyền công dân.",
    "explanation": "Phần mở đầu, Hồ Chí Minh trích Tuyên ngôn Độc lập của Mỹ (1776): “Tất cả mọi người sinh ra đều có quyền bình đẳng…” và Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp để khẳng định quyền con người, quyền dân tộc là chân lí không ai chối cãi được; từ đó suy rộng ra quyền tự do, độc lập của các dân tộc.\nHiến chương Liên hợp quốc (1945) và Tuyên ngôn Quốc tế Nhân quyền (1948) chưa tồn tại tại thời điểm viết Tuyên ngôn; hai hiệp ước kia không phải cơ sở pháp lí nêu trong văn kiện."
  },
  {
    "id": "HIST12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên nhân quyết định thắng lợi Cách mạng tháng Tám",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ quan quyết định nhất đến thắng lợi của Cách mạng tháng Tám 1945 là gì?",
    "options": [
      "Sự lãnh đạo sáng suốt của Đảng đứng đầu là Hồ Chí Minh, với đường lối đúng đắn và sự chuẩn bị chu đáo lâu dài",
      "Việc Nhật Bản đầu hàng Đồng minh, làm quân Nhật ở Đông Dương mất tinh thần và tan rã hoàn toàn",
      "Sự giúp đỡ trực tiếp của quân Đồng minh Liên Xô, Mỹ, Anh đã giải phóng Việt Nam khỏi ách phát xít Nhật và thực dân Pháp trên cả nước",
      "Sự viện trợ lớn về vũ khí và lương thực của Liên Xô cho lực lượng vũ trang cách mạng trong nước"
    ],
    "correctIndex": 0,
    "hint": "Hãy phân biệt nguyên nhân khách quan (hoàn cảnh quốc tế) và nguyên nhân chủ quan (lực lượng bên trong).",
    "explanation": "Nguyên nhân chủ quan quyết định thắng lợi là sự lãnh đạo của Đảng với đường lối giải phóng dân tộc đúng đắn, sự chuẩn bị chu đáo trong 15 năm (qua các cuộc tập dượt 1930-1931, 1936-1939 và cao trào kháng Nhật cứu nước 1945), truyền thống yêu nước, tinh thần đoàn kết của nhân dân, Mặt trận Việt Minh.\nNhật đầu hàng là nguyên nhân khách quan tạo thời cơ. Quân Đồng minh chưa trực tiếp giúp ta giành chính quyền (họ vào để giải giáp Nhật), Liên Xô không viện trợ trực tiếp cho cuộc khởi nghĩa."
  },
  {
    "id": "HIST12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa Cách mạng tháng Tám",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lịch sử quan trọng nhất của Cách mạng tháng Tám 1945 đối với dân tộc Việt Nam là gì?",
    "options": [
      "Phá tan ách thực dân gần 100 năm và chế độ phong kiến hàng nghìn năm, mở ra kỉ nguyên độc lập, tự do cho dân tộc",
      "Xóa bỏ hoàn toàn mọi tàn dư phong kiến và thực dân, thiết lập ngay chế độ sở hữu xã hội chủ nghĩa",
      "Giải phóng hoàn toàn miền Nam và thống nhất đất nước, kết thúc chiến tranh chống đế quốc Mỹ",
      "Hoàn thành mọi nhiệm vụ cách mạng dân tộc dân chủ nhân dân trên phạm vi cả nước, chuẩn bị ngay cho việc tiến lên chủ nghĩa xã hội"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ tới sự kiện ra đời nước VNDCCH ngày 2-9-1945.",
    "explanation": "Cách mạng tháng Tám đã đập tan ách thống trị của thực dân Pháp gần một thế kỉ và phát xít Nhật, lật đổ chế độ quân chủ hàng nghìn năm, lập nên nước Việt Nam Dân chủ Cộng hòa; đưa dân tộc ta bước vào kỉ nguyên độc lập, tự do; đồng thời cổ vũ phong trào giải phóng dân tộc trên thế giới.\nTuy vậy, nhiệm vụ giải phóng dân tộc chưa hoàn thành (còn kháng chiến chống Pháp - Mỹ); miền Nam được giải phóng năm 1975; tàn dư phong kiến và nghèo nàn lạc hậu vẫn còn lâu dài."
  },
  {
    "id": "HIST12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bài học kinh nghiệm của Cách mạng tháng Tám",
    "category": "application",
    "difficulty": "hard",
    "question": "Bài học kinh nghiệm nào của Cách mạng tháng Tám vẫn còn giá trị trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
    "options": [
      "Kết hợp chuẩn bị lực lượng lâu dài với nắm bắt thời cơ, phát huy sức mạnh đại đoàn kết dân tộc dưới sự lãnh đạo của Đảng",
      "Chỉ dựa vào sự giúp đỡ của nước ngoài, chờ các nước lớn giải quyết vấn đề độc lập cho dân tộc ta",
      "Chờ đợi thời cơ thuận lợi từ bên ngoài rồi mới bắt đầu xây dựng lực lượng, vì thời cơ quyết định hoàn toàn mọi thắng lợi của cách mạng",
      "Chỉ sử dụng đấu tranh vũ trang, không kết hợp với đấu tranh chính trị và xây dựng lực lượng quần chúng rộng rãi"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ tới ba cuộc tập dượt và Mặt trận Việt Minh.",
    "explanation": "Cách mạng tháng Tám thành công nhờ Đảng chuẩn bị lực lượng chính trị và vũ trang suốt 15 năm, xây dựng căn cứ địa, mặt trận Việt Minh; khi Nhật đầu hàng, Đảng nhanh chóng nắm bắt thời cơ phát động Tổng khởi nghĩa trước khi quân Đồng minh vào. Đó là bài học quý về chuẩn bị chu đáo, nắm thời cơ, xây dựng khối đại đoàn kết dân tộc.\nChỉ dựa vào nước ngoài là sai; chờ thời cơ mà không chuẩn bị không thể thắng; chỉ dùng vũ trang là phiến diện vì khởi nghĩa kết hợp lực lượng chính trị và vũ trang."
  },
  {
    "id": "HIST12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Sắp xếp sự kiện lịch sử thế giới",
    "category": "exam",
    "difficulty": "easy",
    "question": "Sắp xếp các sự kiện sau theo thứ tự thời gian: (1) Học thuyết Truman; (2) Hội nghị Ianta; (3) Thành lập NATO; (4) Liên hợp quốc chính thức ra đời.",
    "options": [
      "(2), (4), (1), (3)",
      "(2), (1), (4), (3)",
      "(4), (2), (1), (3)",
      "(1), (2), (3), (4)"
    ],
    "correctIndex": 0,
    "hint": "Gán mốc năm cho từng sự kiện; chú ý Ianta và Liên hợp quốc cùng năm 1945 nhưng khác tháng.",
    "explanation": "Hội nghị Ianta (4 đến 11-2-1945) → Liên hợp quốc chính thức ra đời (24-10-1945) → Học thuyết Truman (12-3-1947) → NATO thành lập (4-4-1949). Thứ tự đúng là (2), (4), (1), (3).\nLỗi thường gặp: đặt Học thuyết Truman trước Liên hợp quốc, hoặc đặt Liên hợp quốc trước Ianta (vì Hiến chương ký 26-6-1945 nhưng chính thức có hiệu lực 24-10-1945). Ianta là hội nghị quyết định việc thành lập Liên hợp quốc nên phải diễn ra trước."
  },
  {
    "id": "HIST12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tổ chức Hiệp ước Vácsava",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tổ chức Hiệp ước Vácsava (14-5-1955) được thành lập nhằm mục đích gì?",
    "options": [
      "Tổ chức phối hợp lập trường của các nước Á - Phi chống chủ nghĩa thực dân, đế quốc và phân biệt chủng tộc",
      "Tổ chức hợp tác kinh tế, thương mại và khoa học - kĩ thuật giữa Liên Xô và các nước Đông Âu",
      "Liên minh phòng thủ chính trị - quân sự của Liên Xô và các nước XHCN Đông Âu, đối trọng với NATO",
      "Tổ chức thực hiện Kế hoạch Mácsan nhằm khôi phục kinh tế các nước Đông Âu sau chiến tranh"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức ra đời sau khi Tây Đức gia nhập NATO (1955).",
    "explanation": "Ngày 14-5-1955, Liên Xô và 7 nước Đông Âu (Anbani, Ba Lan, Bungari, CHDC Đức, Hunggari, Rumani, Tiệp Khắc) ký Hiệp ước Vácsava thành lập liên minh phòng thủ chính trị - quân sự, đối trọng với NATO, nhằm bảo vệ an ninh các nước XHCN.\nHợp tác kinh tế là chức năng của SEV (1949); Á - Phi hợp tác ở Hội nghị Băngđung (1955) và Phong trào Không liên kết (1961); Kế hoạch Mácsan là chương trình viện trợ Tây Âu của Mỹ."
  },
  {
    "id": "HIST12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc trưng của Chiến tranh lạnh",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đặc trưng cơ bản của Chiến tranh lạnh là gì?",
    "options": [
      "Cạnh tranh hòa bình giữa hai phe chỉ trên lĩnh vực thể thao, văn hóa, khoa học - kĩ thuật, không đối đầu chính trị, quân sự",
      "Hợp tác toàn diện giữa hai phe trong mọi lĩnh vực chính trị, kinh tế, quân sự nhằm duy trì hòa bình",
      "Đối đầu toàn diện giữa hai phe (chính trị, kinh tế, quân sự, tư tưởng) nhưng tránh xung đột trực tiếp giữa Mỹ và Liên Xô",
      "Chiến tranh trực tiếp giữa quân đội Mỹ và quân đội Liên Xô trên chiến trường châu Âu và châu Á"
    ],
    "correctIndex": 2,
    "hint": "Chữ “lạnh” hàm ý không có chiến tranh nổ súng trực tiếp giữa hai siêu cường.",
    "explanation": "Chiến tranh lạnh là chính sách thù địch của Mỹ và các nước đế quốc chống Liên Xô và các nước XHCN: chạy đua vũ trang, thành lập các khối quân sự, đối đầu về chính trị, kinh tế, tư tưởng, ủng hộ các bên trong chiến tranh cục bộ (Triều Tiên, Việt Nam), nhưng tránh xung đột quân sự trực tiếp Xô - Mỹ.\nNếu có chiến tranh trực tiếp thì đã là chiến tranh thế giới. Hai phe không hợp tác toàn diện và cuộc đối đầu không chỉ dừng ở thể thao, văn hóa."
  },
  {
    "id": "HIST12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Các mốc hội nhập quốc tế của Việt Nam",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sắp xếp các mốc hội nhập quốc tế của Việt Nam theo thứ tự thời gian: (1) Gia nhập WTO; (2) Gia nhập ASEAN; (3) Gia nhập Liên hợp quốc; (4) Thiết lập quan hệ ngoại giao với Mỹ.",
    "options": [
      "(3), (4), (2), (1)",
      "(3), (2), (4), (1)",
      "(2), (3), (4), (1)",
      "(4), (3), (2), (1)"
    ],
    "correctIndex": 0,
    "hint": "Các mốc trải từ thập niên 70 đến thập niên 2000; chú ý hai sự kiện cùng năm 1995 cách nhau chỉ vài tuần.",
    "explanation": "Việt Nam gia nhập Liên hợp quốc ngày 20-9-1977 → thiết lập quan hệ ngoại giao với Mỹ ngày 12-7-1995 → gia nhập ASEAN ngày 28-7-1995 → gia nhập WTO ngày 11-1-2007. Do đó thứ tự đúng là (3), (4), (2), (1).\nLưu ý: Mỹ - Việt Nam thiết lập quan hệ ngoại giao trước khi Việt Nam gia nhập ASEAN chỉ 16 ngày; nhiều học sinh nhầm thứ tự này. Mỗi mốc đều phản ánh chủ trương đa phương hóa, đa dạng hóa quan hệ đối ngoại."
  },
  {
    "id": "HIST12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ba cuộc tập dượt cho Cách mạng tháng Tám",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ba cuộc tập dượt của Đảng và quần chúng trong quá trình chuẩn bị cho Cách mạng tháng Tám theo thứ tự thời gian là:",
    "options": [
      "Khởi nghĩa Yên Bái 1930; Bắc Sơn 1940; Ba Tơ 1945",
      "Phong trào 1930 - 1931; cao trào kháng Nhật cứu nước 1945; phong trào dân chủ 1936 - 1939",
      "Phong trào 1930 - 1931; phong trào dân chủ 1936 - 1939; cao trào kháng Nhật cứu nước 1945",
      "Phong trào dân chủ 1936 - 1939; phong trào 1930 - 1931; cao trào kháng Nhật cứu nước 1945"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ: Xô viết Nghệ - Tĩnh → Mặt trận dân chủ → cao trào kháng Nhật.",
    "explanation": "Ba cuộc tập dượt: (1) phong trào cách mạng 1930-1931 với đỉnh cao Xô viết Nghệ - Tĩnh (tập dượt đầu tiên); (2) phong trào dân chủ 1936-1939 (tập dượt lần hai); (3) cao trào kháng Nhật cứu nước (3 đến 8-1945) là cuộc tổng diễn tập trực tiếp trước Tổng khởi nghĩa.\nCác khởi nghĩa Yên Bái (1930), Bắc Sơn (1940), Ba Tơ (1945) là những sự kiện cụ thể nhưng không đồng nhất với “ba cuộc tập dượt” của Đảng."
  },
  {
    "id": "HIST12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển hướng chỉ đạo chiến lược 1936 - 1941",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm khác biệt trong chủ trương của Đảng giai đoạn 1939 - 1945 so với 1936 - 1939 là gì?",
    "options": [
      "Tập trung đấu tranh nghị trường, lợi dụng các cơ quan hợp pháp để đòi quyền tự do dân chủ cho nhân dân Đông Dương, tránh bạo động vũ trang",
      "Chuyển sang xây dựng chủ nghĩa xã hội ở miền núi, đặt nhiệm vụ cách mạng ruộng đất lên vị trí hàng đầu",
      "Đặt giải phóng dân tộc lên hàng đầu, chuyển từ đấu tranh đòi dân sinh dân chủ sang chuẩn bị đánh đổ chính quyền đế quốc, tay sai",
      "Chủ trương đòi cải cách trong khuôn khổ thuộc địa, hợp tác với chính phủ Pháp để chống phát xít"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý tới hoàn cảnh Chiến tranh thế giới thứ hai và Nhật vào Đông Dương.",
    "explanation": "1936-1939: Đảng đòi tự do dân chủ, cơm áo, hòa bình, hoạt động công khai, hợp pháp, thành lập Mặt trận Dân chủ Đông Dương. Từ 11-1939 đến 5-1941: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tạm gác cách mạng ruộng đất, thành lập Việt Minh, chuẩn bị khởi nghĩa vũ trang để giành chính quyền.\nĐấu tranh nghị trường và đòi cải cách là đặc điểm của 1936-1939; xây dựng chủ nghĩa xã hội chưa phải nhiệm vụ lúc này."
  },
  {
    "id": "HIST12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị Trung ương 8 khắc phục hạn chế Luận cương",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hội nghị Trung ương 8 (5-1941) khắc phục hạn chế của Luận cương chính trị 10-1930 ở điểm nào?",
    "options": [
      "Không còn nêu vai trò lãnh đạo của Đảng, chuyển quyền lãnh đạo cho Mặt trận Việt Minh",
      "Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và tập hợp rộng rãi mọi lực lượng yêu nước trong Mặt trận Việt Minh",
      "Chủ trương làm cách mạng xã hội chủ nghĩa ngay, nên không còn tập hợp rộng rãi các giai cấp, tầng lớp",
      "Không coi trọng lực lượng công - nông, chủ yếu dựa vào tư sản dân tộc, địa chủ yêu nước và binh lính người Việt trong quân đội Pháp"
    ],
    "correctIndex": 1,
    "hint": "Luận cương 1930 chưa đặt nhiệm vụ dân tộc lên hàng đầu và chưa tập hợp rộng rãi các giai tầng.",
    "explanation": "Luận cương 10-1930 hạn chế ở chỗ chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, đặt nặng đấu tranh giai cấp và ruộng đất, chưa tập hợp rộng rãi lực lượng. Hội nghị Trung ương 8 (5-1941) khắc phục: giải phóng dân tộc là nhiệm vụ hàng đầu, lập Việt Minh tập hợp mọi lực lượng yêu nước kể cả một bộ phận địa chủ, tư sản dân tộc.\nVai trò lãnh đạo của Đảng vẫn được khẳng định; công nông vẫn là lực lượng nòng cốt; không chủ trương làm cách mạng XHCN ngay."
  },
  {
    "id": "HIST12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thỏa thuận Pốtxđam về giải giáp quân Nhật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Việc quân Trung Hoa Dân quốc (từ vĩ tuyến 16 trở ra Bắc) và quân Anh (từ vĩ tuyến 16 trở vào Nam) vào Việt Nam năm 1945 dựa trên thỏa thuận nào của các cường quốc Đồng minh?",
    "options": [
      "Hội nghị Pốtxđam (7 đến 8-1945)",
      "Hội nghị Têhêran (11-1943)",
      "Hội nghị Xan Phranxixcô (4 đến 6-1945)",
      "Hội nghị Ianta (2-1945)"
    ],
    "correctIndex": 0,
    "hint": "Đây là hội nghị cuối cùng của ba cường quốc, diễn ra ở nước Đức bại trận, sau khi Đức đầu hàng.",
    "explanation": "Hội nghị Pốtxđam (17-7 đến 2-8-1945) của Liên Xô, Mỹ, Anh quyết định về việc giải giáp quân đội Nhật ở Đông Dương: quân Trung Hoa Dân quốc vào miền Bắc (từ vĩ tuyến 16 trở ra), quân Anh vào miền Nam (từ vĩ tuyến 16 trở vào). Do đó, sau Cách mạng tháng Tám, nước ta phải đối phó với quân Tưởng ở phía Bắc và quân Anh - Pháp ở phía Nam.\nIanta (2-1945) quyết định việc tham chiến chống Nhật của Liên Xô, Têhêran (1943) bàn về mở mặt trận thứ hai, Xan Phranxixcô (1945) thông qua Hiến chương Liên hợp quốc."
  },
  {
    "id": "HIST12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc chuẩn bị 15 năm cho Cách mạng tháng Tám",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định “Cách mạng tháng Tám là kết quả của quá trình chuẩn bị lâu dài của Đảng” được chứng minh rõ nhất bằng căn cứ nào?",
    "options": [
      "Việc Nhật đầu hàng Đồng minh, tạo ra khoảng trống quyền lực mà lực lượng cách mạng nhanh chóng lấp đầy, không cần chuẩn bị gì từ trước",
      "Ba cuộc tập dượt (1930-1931, 1936-1939, cao trào kháng Nhật cứu nước 1945), Mặt trận Việt Minh, lực lượng vũ trang, căn cứ địa",
      "Việc thực dân Pháp tự rút khỏi Đông Dương sau khi bị Nhật lật đổ, nên cách mạng không gặp kháng cự",
      "Sự giúp đỡ của quân Đồng minh vào giải giáp quân Nhật, trao chính quyền cho Việt Minh"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn căn cứ thuộc về lực lượng bên trong của cách mạng Việt Nam.",
    "explanation": "Ba cao trào cách mạng liên tiếp đã rèn luyện lực lượng chính trị quần chúng; Mặt trận Việt Minh (1941) tập hợp mọi lực lượng yêu nước; lực lượng vũ trang (Đội Việt Nam tuyên truyền giải phóng quân 1944, Cứu quốc quân…) và căn cứ địa Cao Bằng, Bắc Sơn - Võ Nhai, Khu giải phóng Việt Bắc được xây dựng. Tất cả chứng minh sự chuẩn bị chu đáo trong khoảng 15 năm (1930-1945).\nNhật đầu hàng là điều kiện khách quan; quân Đồng minh không giúp ta giành chính quyền; Pháp không tự rút khỏi Đông Dương."
  },
  {
    "id": "HIST12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhận diện mốc lịch sử không chính xác",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cặp sự kiện - thời gian nào sau đây KHÔNG chính xác?",
    "options": [
      "Việt Nam gia nhập ASEAN - 28-7-1995",
      "Khởi nghĩa Bắc Sơn - 23-11-1940",
      "Bức tường Béc-lin bị phá bỏ - 9-11-1989",
      "Hiến chương Liên hợp quốc có hiệu lực - 24-10-1945"
    ],
    "correctIndex": 1,
    "hint": "Hãy kiểm tra từng cặp; chú ý hai cuộc khởi nghĩa năm 1940 ở hai miền Bắc và Nam.",
    "explanation": "Khởi nghĩa Bắc Sơn nổ ra ngày 27-9-1940; ngày 23-11-1940 là ngày nổ ra khởi nghĩa Nam Kỳ, nên cặp thứ nhất không chính xác.\nCác cặp còn lại đều đúng: Hiến chương Liên hợp quốc có hiệu lực 24-10-1945; Bức tường Béc-lin bị phá bỏ 9-11-1989; Việt Nam gia nhập ASEAN 28-7-1995.\nMẹo nhớ: hai khởi nghĩa 1940: Bắc Sơn (9/1940, miền Bắc) và Nam Kỳ (11/1940, miền Nam)."
  },
  {
    "id": "HIST12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khó khăn của nước VNDCCH sau Cách mạng tháng Tám",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau Cách mạng tháng Tám 1945, chính quyền cách mạng non trẻ phải đồng thời đối phó với những khó khăn lớn nào?",
    "options": [
      "Thiên tai, dịch bệnh và khủng hoảng kinh tế thế giới",
      "Mâu thuẫn giữa các dân tộc và tôn giáo",
      "Chiến tranh lạnh và chạy đua vũ trang",
      "Giặc đói, giặc dốt và giặc ngoại xâm"
    ],
    "correctIndex": 3,
    "hint": "Hồ Chí Minh gọi đó là “ba thứ giặc” đe dọa nền độc lập.",
    "explanation": "Ngay sau khi giành độc lập, nước VNDCCH ở trong tình thế “ngàn cân treo sợi tóc”: nạn đói cuối 1944 đầu 1945 làm hơn 2 triệu người chết, hơn 90% dân số mù chữ (giặc dốt), ngân khố trống rỗng, và giặc ngoại xâm đe dọa: quân Trung Hoa Dân quốc (khoảng 20 vạn) ở miền Bắc, quân Anh và quân Pháp ở miền Nam, cùng quân Nhật còn chờ giải giáp. Ngoài ra còn lực lượng phản động trong nước như Việt Quốc, Việt Cách.\nThiên tai, Chiến tranh lạnh hay mâu thuẫn dân tộc không phải khó khăn chủ yếu thời điểm này."
  },
  {
    "id": "HIST12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quân Trung Hoa Dân quốc ở miền Bắc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Quân Trung Hoa Dân quốc vào miền Bắc Việt Nam (9-1945) với nhiệm vụ chính thức và âm mưu thực sự là gì?",
    "options": [
      "Nhiệm vụ giải giáp quân Nhật; âm mưu cùng bọn tay sai lật đổ chính quyền cách mạng, lập chính phủ thân Trung Hoa Dân quốc",
      "Nhiệm vụ bảo vệ chính quyền cách mạng mới thành lập; âm mưu chiếm Hà Nội làm căn cứ đánh quân Anh",
      "Nhiệm vụ viện trợ lương thực, thuốc men cho Việt Nam; âm mưu giúp thực dân Pháp quay lại chiếm miền Bắc và bắt Chủ tịch Hồ Chí Minh",
      "Nhiệm vụ buôn bán, trao đổi hàng hóa; âm mưu kiểm soát tiền tệ, thị trường và tài chính của chính phủ ta"
    ],
    "correctIndex": 0,
    "hint": "Quân Tưởng đi theo thỏa thuận của Đồng minh (Pốtxđam), dựa vào Việt Quốc, Việt Cách.",
    "explanation": "Theo thỏa thuận của Đồng minh, khoảng 20 vạn quân Trung Hoa Dân quốc vào miền Bắc (từ vĩ tuyến 16 trở ra) giải giáp quân Nhật. Nhưng chúng còn có âm mưu “Hoa quân nhập Việt”, cùng các tổ chức phản động Việt Quốc, Việt Cách lật đổ chính quyền cách mạng, lập chính phủ tay sai. Chúng còn phá hoại kinh tế (tung tiền Quan kim, Quốc tệ), cướp bóc nhân dân.\nChúng không viện trợ cho Việt Nam hay giúp Pháp trở lại (thực tế sau đó thỏa thuận với Pháp trong Hiệp ước Hoa - Pháp 28-2-1946)."
  },
  {
    "id": "HIST12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tuần lễ vàng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp nào được Chính phủ phát động tháng 9-1945 để giải quyết khó khăn về tài chính?",
    "options": [
      "Tuần lễ vàng và Quỹ độc lập",
      "Tăng thuế thân",
      "Vay tiền của nước ngoài",
      "Phát hành tiền giấy mới thay đồng bạc Đông Dương ngay trong tháng 9-1945"
    ],
    "correctIndex": 0,
    "hint": "Nhân dân tự nguyện quyên góp vàng bạc, tiền để ủng hộ chính quyền.",
    "explanation": "Để giải quyết khó khăn tài chính, Chính phủ phát động “Quỹ độc lập” (4-9-1945) và “Tuần lễ vàng” (17 đến 24-9-1945), nhân dân tự nguyện ủng hộ vàng, bạc, tiền; số vàng thu được hàng trăm kilôgam. Sau đó phát hành tiền Việt Nam (23-11-1946) và công phiếu kháng chiến.\nChính phủ không tăng thuế thân (đã xóa bỏ thuế thân, thuế chợ, thuế đò), cũng chưa vay nước ngoài. Biện pháp này thể hiện tinh thần đoàn kết, “nhường cơm sẻ áo”."
  },
  {
    "id": "HIST12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Giặc dốt và Nha Bình dân học vụ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chính phủ thành lập Nha Bình dân học vụ (8-9-1945) nhằm mục tiêu gì?",
    "options": [
      "Phát triển công nghiệp nặng",
      "Cải cách ruộng đất",
      "Đào tạo sĩ quan quân đội",
      "Xóa nạn mù chữ cho nhân dân"
    ],
    "correctIndex": 3,
    "hint": "Hồ Chí Minh gọi nạn dốt là một thứ giặc cần diệt trừ.",
    "explanation": "Ngày 8-9-1945, Chủ tịch Hồ Chí Minh kí sắc lệnh thành lập Nha Bình dân học vụ và kêu gọi toàn dân xóa nạn mù chữ; mở các lớp học bình dân khắp nơi, vận động nhân dân học chữ quốc ngữ (thời điểm đó hơn 90% dân số mù chữ). Đây là biện pháp giải quyết “giặc dốt”.\nCải cách ruộng đất tiến hành mạnh từ 1953-1956; đào tạo sĩ quan, phát triển công nghiệp nặng không phải mục tiêu của Nha Bình dân học vụ. Sau một năm, hàng triệu người biết đọc, biết viết."
  },
  {
    "id": "HIST12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng tuyển cử 6-1-1946",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc Tổng tuyển cử bầu Quốc hội đầu tiên (6-1-1946) có ý nghĩa như thế nào?",
    "options": [
      "Là cuộc bầu cử chỉ dành cho công nhân và nông dân, các giai cấp khác không được tham gia bỏ phiếu",
      "Đánh dấu việc thành lập Đảng Cộng sản Đông Dương, thông qua Hiến pháp đầu tiên của nước ta và bầu ra Chủ tịch nước, Chính phủ chính thức",
      "Thể hiện ý chí đoàn kết, quyền làm chủ của nhân dân và tạo cơ sở pháp lí vững chắc cho chính quyền cách mạng trong và ngoài nước",
      "Chỉ diễn ra ở miền Bắc vì miền Nam đã bị thực dân Pháp chiếm đóng, không thể tổ chức bầu cử"
    ],
    "correctIndex": 2,
    "hint": "Cuộc bầu cử diễn ra trong điều kiện đất nước còn nhiều khó khăn, kể cả chiến sự ở Nam Bộ.",
    "explanation": "Ngày 6-1-1946, cử tri cả nước (cả nam lẫn nữ từ 18 tuổi trở lên) đi bỏ phiếu bầu Quốc hội đầu tiên. Cuộc Tổng tuyển cử thể hiện quyền làm chủ của nhân dân, tạo cơ sở pháp lí vững chắc cho chính quyền cách mạng, củng cố khối đoàn kết toàn dân và nâng cao uy tín của Việt Nam trên trường quốc tế.\nCuộc bầu cử diễn ra trong toàn quốc, không chỉ một giai cấp, kể cả ở Nam Bộ dù đang chiến tranh. Đảng Cộng sản thành lập năm 1930."
  },
  {
    "id": "HIST12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hiến pháp 1946",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa được Quốc hội thông qua vào ngày nào?",
    "options": [
      "19-12-1946",
      "2-9-1945",
      "6-1-1946",
      "9-11-1946"
    ],
    "correctIndex": 3,
    "hint": "Hiến pháp được thông qua tại kì họp thứ hai của Quốc hội khóa I, trước ngày Toàn quốc kháng chiến.",
    "explanation": "Ngày 9-11-1946, Quốc hội khóa I (kì họp thứ hai) thông qua bản Hiến pháp đầu tiên của nước VNDCCH, khẳng định nước Việt Nam là một nước dân chủ cộng hòa, mọi quyền bính trong nước là của toàn thể nhân dân, bảo đảm quyền bình đẳng, tự do dân chủ.\n- 2-9-1945: Tuyên ngôn Độc lập.\n- 6-1-1946: Tổng tuyển cử.\n- 19-12-1946: Hà Nội nổ súng mở đầu cuộc kháng chiến toàn quốc.\nHiến pháp 1946 là cơ sở pháp lí vững chắc cho chính quyền cách mạng."
  },
  {
    "id": "HIST12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chỉ thị Kháng chiến kiến quốc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chỉ thị Kháng chiến kiến quốc (25-11-1945) của Ban Thường vụ Trung ương Đảng xác định kẻ thù chính của cách mạng Việt Nam lúc đó là ai?",
    "options": [
      "Phát xít Nhật",
      "Thực dân Pháp xâm lược",
      "Quân Trung Hoa Dân quốc",
      "Địa chủ phong kiến"
    ],
    "correctIndex": 1,
    "hint": "Chỉ thị nêu rõ phương hướng và nhiệm vụ cách mạng sau Cách mạng tháng Tám.",
    "explanation": "Chỉ thị Kháng chiến kiến quốc (25-11-1945) xác định kẻ thù chính là thực dân Pháp xâm lược; mục tiêu: “dân tộc giải phóng”; khẩu hiệu “Dân tộc trên hết, Tổ quốc trên hết”; nhiệm vụ: củng cố chính quyền, chống thực dân Pháp xâm lược, bài trừ nội phản, cải thiện đời sống nhân dân. Đảng chủ trương “hòa với Tưởng” ở miền Bắc để tập trung chống Pháp ở miền Nam.\nPhát xít Nhật đã đầu hàng; quân Tưởng không phải kẻ thù chính (chủ trương nhân nhượng); địa chủ phong kiến không phải kẻ thù chủ yếu thời điểm này."
  },
  {
    "id": "HIST12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hiệp định Sơ bộ 6-3-1946",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nội dung chính của Hiệp định Sơ bộ (6-3-1946) giữa Chính phủ Việt Nam và Pháp là gì?",
    "options": [
      "Việt Nam chấp nhận sáp nhập hoàn toàn vào Liên hiệp Pháp, giao quyền ngoại giao, quốc phòng và tài chính cho chính phủ Pháp quản lí",
      "Hai bên thống nhất không có quân đội nước ngoài nào đóng ở Việt Nam, Pháp cam kết ngừng bắn ở Nam Bộ và tổ chức trưng cầu dân ý toàn quốc ngay lập tức; hai bên ngừng bắn trên toàn Đông Dương",
      "Pháp công nhận Việt Nam là quốc gia tự do trong Liên bang Đông Dương và khối Liên hiệp Pháp; ta đồng ý cho quân Pháp ra miền Bắc thay quân Trung Hoa",
      "Pháp công nhận nền độc lập hoàn toàn và chủ quyền của Việt Nam, rút toàn bộ quân đội Pháp khỏi Bắc Kỳ, Trung Kỳ và Nam Kỳ trong vòng một năm"
    ],
    "correctIndex": 2,
    "hint": "Hiệp định ký ngày 6-3-1946 giữa Hồ Chí Minh, Vũ Hồng Khanh (đại diện Chính phủ) và Xanhtơni (đại diện Pháp).",
    "explanation": "Hiệp định Sơ bộ (6-3-1946) quy định: Pháp công nhận Việt Nam là một quốc gia tự do (không phải độc lập hoàn toàn), có chính phủ, nghị viện, quân đội và tài chính riêng, nằm trong Liên bang Đông Dương, thuộc khối Liên hiệp Pháp. Việt Nam đồng ý cho 15.000 quân Pháp ra miền Bắc thay quân Trung Hoa làm nhiệm vụ giải giáp quân Nhật, và rút dần trong 5 năm. Hai bên ngừng bắn ở Nam Bộ.\nPháp chưa công nhận độc lập hoàn toàn; Việt Nam không sáp nhập; vẫn còn quân Pháp tại Việt Nam."
  },
  {
    "id": "HIST12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vì sao ký Hiệp định Sơ bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Chủ tịch Hồ Chí Minh và Chính phủ quyết định ký Hiệp định Sơ bộ (6-3-1946) với Pháp?",
    "options": [
      "Vì Liên hợp quốc và các nước lớn ép buộc Việt Nam phải đàm phán và nhượng bộ Pháp ở miền Bắc, nếu không sẽ bị can thiệp quân sự trực tiếp và bị cắt toàn bộ viện trợ lương thực",
      "Vì Việt Nam đã bị thua trận trước quân Pháp ở Nam Bộ nên buộc phải chấp nhận mọi điều kiện của Pháp",
      "Để đẩy quân Trung Hoa Dân quốc ra khỏi miền Bắc, tránh cùng lúc đối phó nhiều kẻ thù, tranh thủ thời gian hòa bình chuẩn bị kháng chiến lâu dài",
      "Vì Chính phủ muốn Việt Nam trở lại làm thuộc địa của Pháp để nhận viện trợ kinh tế, tài chính của Pháp"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ chủ trương “hòa để tiến” trong hoàn cảnh nước ta phải đối phó nhiều kẻ thù.",
    "explanation": "Ngày 28-2-1946, Pháp và Trung Hoa Dân quốc ký Hiệp ước Hoa - Pháp để Pháp thay quân Tưởng ở miền Bắc. Nếu ta không ký với Pháp, nguy cơ cùng lúc phải chống cả quân Tưởng và quân Pháp, nên Đảng và Chính phủ chủ trương hòa với Pháp để buộc 20 vạn quân Tưởng rút về nước, giữ vững chính quyền cách mạng, chuẩn bị lực lượng kháng chiến lâu dài (“hòa để tiến”).\nViệt Nam không bị thua trận, càng không muốn làm thuộc địa; Liên hợp quốc không có vai trò ép buộc."
  },
  {
    "id": "HIST12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tạm ước 14-9-1946",
    "category": "application",
    "difficulty": "hard",
    "question": "Việc Chủ tịch Hồ Chí Minh kí Tạm ước 14-9-1946 với Pháp chứng tỏ điều gì?",
    "options": [
      "Chiến tranh Việt - Pháp đã chấm dứt hoàn toàn và hai nước bước vào thời kì hợp tác lâu dài, ổn định",
      "Thiện chí hòa bình và sự nhân nhượng có nguyên tắc để kéo dài thời gian hòa hoãn, chuẩn bị kháng chiến",
      "Việt Nam từ bỏ mục tiêu độc lập dân tộc, chấp nhận trở thành thành viên phụ thuộc trong Liên hiệp Pháp",
      "Việt Nam chấp nhận vị trí bình đẳng với Pháp trong Liên bang Đông Dương và nhường quyền quản lí kinh tế ở Nam Bộ"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị Phôngtennơblô (7-9/1946) thất bại, Hồ Chí Minh phải ký thêm một văn kiện tại Pari.",
    "explanation": "Hội nghị Phôngtennơblô (7 đến 9-1946) thất bại do Pháp ngoan cố. Ngày 14-9-1946, trước khi về nước, Chủ tịch Hồ Chí Minh kí với Bộ trưởng Pháp Mutê bản Tạm ước, nhượng bộ thêm Pháp một số quyền lợi kinh tế, văn hóa ở Việt Nam để kéo dài thời gian hòa hoãn, tranh thủ chuẩn bị kháng chiến. Sự nhân nhượng này có nguyên tắc: giữ vững độc lập, chủ quyền.\nViệt Nam không bao giờ từ bỏ mục tiêu độc lập; Tạm ước không chấm dứt chiến tranh, vì Pháp tiếp tục lấn tới, đến 12-1946 chiến tranh bùng nổ."
  },
  {
    "id": "HIST12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Pháp gây hấn ở Hải Phòng, Lạng Sơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuối năm 1946, thực dân Pháp gây xung đột ở những thành phố nào, mở đầu cho nguy cơ chiến tranh toàn quốc?",
    "options": [
      "Hải Phòng (20-11-1946) và Lạng Sơn (22-11-1946)",
      "Vinh và Thanh Hóa (đầu tháng 12-1946) rồi lan ra Hà Nội",
      "Huế và Đà Nẵng (cuối tháng 11-1946), sau đó lan ra Quảng Ngãi",
      "Cần Thơ và Mỹ Tho (cuối năm 1946), mở đầu chiến sự ở Nam Bộ"
    ],
    "correctIndex": 0,
    "hint": "Hai thành phố này nằm ở phía Bắc, nơi Pháp đã có quân theo Hiệp định Sơ bộ.",
    "explanation": "Ngày 20-11-1946, Pháp đánh chiếm Hải Phòng, ngày 22-11 đánh chiếm Lạng Sơn, rồi đổ bộ lên Đà Nẵng, gây xung đột ở Hà Nội, vi phạm Hiệp định Sơ bộ và Tạm ước. Pháp còn gửi tối hậu thư đòi Chính phủ ta giải tán lực lượng tự vệ, trao quyền kiểm soát Hà Nội.\nHuế, Đà Nẵng, Vinh, Thanh Hóa, Cần Thơ, Mỹ Tho không phải những nơi Pháp gây xung đột đầu tiên trong tháng 11-1946. Nam Bộ đã kháng chiến từ 23-9-1945."
  },
  {
    "id": "HIST12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tối hậu thư của Pháp 12-1946",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tối hậu thư của thực dân Pháp (18 đến 19-12-1946) đòi Chính phủ Việt Nam điều gì?",
    "options": [
      "Tổ chức trưng cầu dân ý ở Nam Bộ, cho Pháp quản lí hải quan và thuế ở toàn Đông Dương",
      "Giải tán lực lượng tự vệ chiến đấu, trao quyền kiểm soát thủ đô Hà Nội cho Pháp",
      "Công nhận độc lập hoàn toàn của Việt Nam và rút toàn bộ quân Pháp khỏi miền Bắc ngay lập tức",
      "Rút quân đội Việt Nam khỏi miền Bắc, giao lại quyền kiểm soát đường sắt Hà Nội - Hải Phòng"
    ],
    "correctIndex": 1,
    "hint": "Pháp muốn chiếm Hà Nội và loại bỏ lực lượng vũ trang của ta.",
    "explanation": "Trước ngày 19-12-1946, Pháp gửi tối hậu thư đòi: giải tán lực lượng tự vệ chiến đấu, trao quyền kiểm soát thủ đô Hà Nội cho Pháp. Tối hậu thư thể hiện rõ ý đồ xâm lược; nếu chấp nhận, nhân dân ta sẽ mất độc lập.\nPháp không công nhận độc lập hoàn toàn, không rút quân khỏi miền Bắc (còn quân đóng ở Hải Phòng, Hà Nội) và không thực hiện trưng cầu dân ý ở Nam Bộ như đã cam kết trong Hiệp định Sơ bộ."
  },
  {
    "id": "HIST12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hội nghị Vạn Phúc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị Ban Thường vụ Trung ương Đảng mở rộng (18 đến 19-12-1946) ở Vạn Phúc (Hà Đông) quyết định điều gì?",
    "options": [
      "Thành lập Mặt trận Liên Việt để đoàn kết các đảng phái, đoàn thể yêu nước",
      "Tổ chức Tổng tuyển cử bầu Quốc hội khóa đầu tiên của nước Việt Nam mới",
      "Phát động toàn quốc kháng chiến chống thực dân Pháp",
      "Ký thêm một hiệp định với Pháp để kéo dài thời gian hòa hoãn ở miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Hội nghị họp ngay sau khi Pháp gửi tối hậu thư.",
    "explanation": "Hội nghị Ban Thường vụ Trung ương Đảng mở rộng ở Vạn Phúc (Hà Đông), do Hồ Chí Minh chủ trì (đêm 18 đến 19-12-1946), quyết định phát động toàn quốc kháng chiến chống thực dân Pháp, vì ta đã nhân nhượng hết mức nhưng Pháp vẫn lấn tới. Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh được phát đi trên Đài Tiếng nói Việt Nam ngày 20-12-1946.\nHiệp định Sơ bộ đã ký ngày 6-3-1946; Mặt trận Liên Việt thành lập 3-1951; Tổng tuyển cử là 6-1-1946."
  },
  {
    "id": "HIST12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Pháp nổ súng xâm lược lần hai ở Nam Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày 23-9-1945, thực dân Pháp nổ súng đánh chiếm Sài Gòn, mở đầu cho điều gì?",
    "options": [
      "Cuộc xâm lược trở lại Việt Nam lần thứ hai của thực dân Pháp, nhân dân Nam Bộ sớm bước vào kháng chiến",
      "Cuộc kháng chiến toàn quốc chống thực dân Pháp trên cả nước do Chính phủ phát động",
      "Việc thực dân Pháp rút khỏi Việt Nam theo thỏa thuận với quân Anh và chính phủ Hồ Chí Minh",
      "Cuộc Tổng khởi nghĩa của nhân dân Sài Gòn - Chợ Lớn, giành chính quyền từ tay Nhật vào cuối tháng 8-1945 và thành lập Ủy ban nhân dân"
    ],
    "correctIndex": 0,
    "hint": "Sự kiện diễn ra sau khi quân Anh vào miền Nam giải giáp quân Nhật (9-1945), lâu trước tháng 12-1946.",
    "explanation": "Sau khi quân Anh vào miền Nam (đầu 9-1945) giải giáp quân Nhật, được quân Anh tạo điều kiện, thực dân Pháp nổ súng đánh chiếm Sài Gòn - Chợ Lớn ngày 23-9-1945, mở đầu cuộc xâm lược Việt Nam lần thứ hai. Nhân dân Nam Bộ sớm bước vào kháng chiến, sau đó quân Pháp mở rộng đánh chiếm nhiều nơi ở Nam Bộ, Nam Trung Bộ.\nCuộc Tổng khởi nghĩa diễn ra tháng 8-1945; kháng chiến toàn quốc bắt đầu từ 19-12-1946; Pháp không rút khỏi Việt Nam cho tới sau Hiệp định Giơnevơ (1954)."
  },
  {
    "id": "HIST12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Giờ phát lệnh kháng chiến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc kháng chiến toàn quốc chống thực dân Pháp bắt đầu bằng hiệu lệnh nào ở Hà Nội?",
    "options": [
      "Tiếng súng ở pháo đài Láng, nhà máy điện Yên Phụ phá cầu chì lúc 20 giờ ngày 19-12-1946",
      "Tiếng súng ở Bắc Sơn nổ ngày 27-9-1940 do đồng bào dân tộc thiểu số tiến hành",
      "Tiếng pháo hiệu ở Điện Biên Phủ vang lên lúc 17 giờ ngày 13-3-1954, mở đầu đợt tiến công",
      "Tiếng chuông đền Ngọc Sơn vang lên lúc 12 giờ trưa ngày 2-9-1945 tại Quảng trường Ba Đình, trong lễ Tuyên ngôn Độc lập"
    ],
    "correctIndex": 0,
    "hint": "Đêm 19-12-1946, thủ đô chìm trong bóng tối khi nhà máy điện bị phá.",
    "explanation": "Đúng 20 giờ ngày 19-12-1946, theo lệnh của Ủy ban kháng chiến Hà Nội, công nhân nhà máy điện Yên Phụ phá cầu chì, cả thành phố mất điện; tiếng súng nổ ở pháo đài Láng báo hiệu cuộc kháng chiến toàn quốc bắt đầu. Quân dân Hà Nội đồng loạt chiến đấu chống Pháp.\nCác phương án còn lại là sự kiện khác: 2-9-1945 (Tuyên ngôn Độc lập), 13-3-1954 (mở màn chiến dịch Điện Biên Phủ), 27-9-1940 (khởi nghĩa Bắc Sơn)."
  },
  {
    "id": "HIST12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đường lối kháng chiến chống Pháp",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đường lối kháng chiến chống thực dân Pháp của Đảng (1946) được tóm tắt là:",
    "options": [
      "Chỉ dựa vào quân đội chính quy, dựa vào viện trợ của Liên Xô và Trung Quốc",
      "Tổng tiến công chớp nhoáng, kết thúc chiến tranh nhanh chóng trong vài tháng",
      "Chủ yếu tranh thủ viện trợ nước ngoài, kết hợp đấu tranh ngoại giao với Pháp",
      "Toàn dân, toàn diện, trường kì, dựa vào sức mình là chính"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ tác phẩm Kháng chiến nhất định thắng lợi của Trường Chinh (1947).",
    "explanation": "Đường lối kháng chiến thể hiện trong Lời kêu gọi toàn quốc kháng chiến, Chỉ thị Toàn dân kháng chiến (22-12-1946) và tác phẩm Kháng chiến nhất định thắng lợi của Trường Chinh: kháng chiến toàn dân (mọi người dân đều đánh giặc), toàn diện (chính trị, quân sự, kinh tế, văn hóa, ngoại giao), trường kì (lâu dài vì ta yếu hơn địch lúc đầu), tự lực cánh sinh (dựa vào sức mình là chính, đồng thời tranh thủ sự giúp đỡ bên ngoài).\nChỉ dựa vào quân chính quy hay vào nước ngoài đều chưa đúng, chiến lược “đánh nhanh thắng nhanh” là của thực dân Pháp."
  },
  {
    "id": "HIST12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Lời kêu gọi toàn quốc kháng chiến",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong Lời kêu gọi toàn quốc kháng chiến, Hồ Chí Minh nêu lí do nào buộc nhân dân ta phải cầm vũ khí chống Pháp?",
    "options": [
      "Ta muốn thể hiện sức mạnh quân sự và giành lại toàn bộ lãnh thổ bị Pháp chiếm đóng từ lâu",
      "Ta đã nhân nhượng nhưng thực dân Pháp càng lấn tới, quyết cướp nước ta một lần nữa",
      "Các nước Đồng minh yêu cầu Việt Nam phải kháng chiến để giải phóng Đông Dương khỏi phát xít",
      "Pháp đã tấn công miền Nam từ trước nên ta phải mở rộng chiến tranh ra toàn quốc"
    ],
    "correctIndex": 1,
    "hint": "“Chúng ta muốn hòa bình, chúng ta phải nhân nhượng…”",
    "explanation": "Lời kêu gọi (viết 19-12-1946, phát 20-12-1946) khẳng định: “Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta một lần nữa!” Người kêu gọi: “Bất kì đàn ông, đàn bà, bất kì người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc, hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc”.\nVì vậy, lí do chính là Pháp lấn tới, không phải ý muốn phô trương, nhiệm vụ Đồng minh, hay chỉ vì miền Nam."
  },
  {
    "id": "HIST12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc chiến đấu ở các đô thị phía Bắc vĩ tuyến 16",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộc chiến đấu 60 ngày đêm của quân dân Hà Nội (19-12-1946 đến 17-2-1947) có ý nghĩa quan trọng nhất gì?",
    "options": [
      "Giải phóng hoàn toàn thủ đô Hà Nội, tiêu diệt toàn bộ quân Pháp và bảo vệ được toàn bộ cơ sở công nghiệp trong thành phố, tạo ra bước ngoặt của chiến tranh",
      "Buộc Pháp phải ký hiệp định đình chiến và công nhận nền độc lập của Việt Nam trong khối Liên hiệp Pháp",
      "Giam chân địch trong thành phố, bảo vệ cơ quan đầu não và chủ lực rút lên Việt Bắc, tạo điều kiện chuẩn bị kháng chiến lâu dài",
      "Đánh bại hoàn toàn quân Pháp ở Hà Nội, buộc chúng rút khỏi thủ đô và các thành phố lớn ở miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Mục tiêu chiến đấu ở đô thị không phải để giữ thành phố mãi mãi mà để chuyển quân.",
    "explanation": "Cuộc chiến đấu 60 ngày đêm ở Hà Nội và các đô thị phía Bắc vĩ tuyến 16 (Nam Định, Hải Phòng, Huế, Đà Nẵng, Vinh…) đã giam chân địch trong thành phố, tiêu hao sinh lực địch, bảo vệ cơ quan đầu não và lực lượng chủ lực của ta rút an toàn lên Việt Bắc, đồng thời chuyển nhiều nhà máy, cơ quan, nhân dân ra vùng tự do, tạo điều kiện chuẩn bị cho cuộc kháng chiến lâu dài.\nTa không đánh bại hoàn toàn Pháp ở Hà Nội (phải rút lui có tổ chức), Pháp không buộc phải đình chiến và thủ đô được giải phóng vào tháng 10-1954."
  },
  {
    "id": "HIST12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất cuộc kháng chiến chống Pháp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính chất của cuộc kháng chiến toàn quốc chống thực dân Pháp (từ 19-12-1946) là gì?",
    "options": [
      "Cuộc chiến tranh chính nghĩa, mang tính chất giải phóng dân tộc và dân chủ mới",
      "Cuộc chiến tranh giữa hai phe Đông - Tây, do Liên Xô và Mỹ đứng sau chỉ huy ngay từ đầu",
      "Cuộc nội chiến giữa các lực lượng chính trị trong nước, có sự can thiệp của nước ngoài",
      "Cuộc chiến tranh xâm lược của Việt Nam đối với Pháp nhằm giành lại quyền lợi kinh tế"
    ],
    "correctIndex": 0,
    "hint": "Hãy xét ai là kẻ xâm lược và mục tiêu của cuộc chiến tranh.",
    "explanation": "Cuộc kháng chiến chống Pháp là cuộc chiến tranh chính nghĩa, nhằm bảo vệ độc lập, chủ quyền dân tộc, mang tính chất giải phóng dân tộc; đồng thời mang tính chất dân chủ mới vì phục vụ quyền lợi của nhân dân lao động, bảo vệ chính quyền dân chủ nhân dân. Thực dân Pháp là bên xâm lược.\nNó không phải nội chiến hay chiến tranh xâm lược của Việt Nam; ta chiến đấu để tự vệ. Dù trong bối cảnh Chiến tranh lạnh, mục tiêu chính vẫn là giải phóng dân tộc."
  },
  {
    "id": "HIST12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "So sánh lực lượng ta - địch và tính chất trường kì",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao Đảng xác định cuộc kháng chiến chống Pháp phải là cuộc kháng chiến lâu dài (trường kì)?",
    "options": [
      "Vì ta muốn kéo dài chiến tranh để tiêu hao viện trợ của Mỹ dành cho Pháp trong thời gian dài",
      "Vì lúc đầu so sánh lực lượng ta yếu hơn địch về trang bị, vũ khí; cần thời gian xây dựng, phát triển lực lượng",
      "Vì thực dân Pháp muốn kết thúc chiến tranh nhanh nên ta phải làm ngược lại để chiếm ưu thế",
      "Vì Liên Xô và Trung Quốc yêu cầu ta kéo dài chiến tranh để củng cố sức mạnh ở châu Á và đối phó với phương Tây"
    ],
    "correctIndex": 1,
    "hint": "Hãy so sánh về vũ khí, kinh nghiệm và quân số giữa ta và địch lúc 12-1946.",
    "explanation": "Cuối năm 1946, so sánh lực lượng: Pháp có quân đội hiện đại, vũ khí tối tân, kinh nghiệm, lại chiếm các thành phố; ta mới thành lập, vũ khí thô sơ, chưa có hậu phương vững. Tuy vậy ta có chính nghĩa, đồng bào đoàn kết, địa bàn quen thuộc. Vì thế, Đảng xác định kháng chiến lâu dài để chuyển hóa từ yếu thành mạnh qua từng giai đoạn: phòng ngự, cầm cự, tổng phản công.\nKhông phải do ý muốn tiêu hao viện trợ hay yêu cầu của nước ngoài; Pháp thì muốn “đánh nhanh thắng nhanh”."
  },
  {
    "id": "HIST12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Âm mưu của Pháp ở Việt Bắc 1947",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục tiêu của kế hoạch tiến công lên Việt Bắc thu - đông 1947 của thực dân Pháp là gì?",
    "options": [
      "Thương lượng hòa bình với Chính phủ Việt Nam sau khi đã chiếm được một số thị xã",
      "Tiêu diệt cơ quan đầu não và bộ đội chủ lực của ta, kết thúc chiến tranh nhanh chóng",
      "Giải phóng các vùng bị Nhật chiếm đóng trước đây và giao lại cho chính quyền Bảo Đại quản lí",
      "Mở rộng thị trường tiêu thụ hàng hóa của Pháp và khai thác tài nguyên khoáng sản vùng Việt Bắc"
    ],
    "correctIndex": 1,
    "hint": "Chiến lược “đánh nhanh thắng nhanh” của Pháp đã thất bại ở Hà Nội và các đô thị.",
    "explanation": "Sau khi chiếm các đô thị, Pháp muốn nhanh chóng kết thúc chiến tranh. Thu - đông 1947, thực dân Pháp mở cuộc tiến công lên Việt Bắc (kế hoạch Lê-a) nhằm tiêu diệt cơ quan đầu não, bộ đội chủ lực của ta và nhanh chóng kết thúc chiến tranh, đồng thời phong tỏa biên giới Việt - Trung.\nPháp không nhằm mở rộng thị trường hay thương lượng; quân Nhật đã đầu hàng từ tháng 8-1945."
  },
  {
    "id": "HIST12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ba hướng tiến công của Pháp",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngày 7-10-1947, thực dân Pháp tiến công lên Việt Bắc theo hướng nào?",
    "options": [
      "Tiến công từ Lào sang theo đường số 7 và đường số 8, sau đó dùng nhảy dù xuống Điện Biên và Sơn La",
      "Chỉ tiến công theo đường thủy, dùng tàu chiến ngược sông Hồng và sông Lô, không dùng bộ binh hay không quân, nhằm bao vây hoàn toàn căn cứ Việt Bắc từ phía nam",
      "Chỉ đổ bộ đường biển ở Quảng Ninh rồi tiến theo đường số 18 thẳng lên Thái Nguyên và Tuyên Quang",
      "Nhảy dù xuống Bắc Cạn, Chợ Mới, Chợ Đồn; theo đường số 4 từ Lạng Sơn lên Cao Bằng; theo sông Hồng - sông Lô từ Hà Nội lên"
    ],
    "correctIndex": 3,
    "hint": "Pháp phối hợp lực lượng nhảy dù, bộ binh và thủy quân, theo kế hoạch gọng kìm.",
    "explanation": "Ngày 7-10-1947, Pháp huy động khoảng 12.000 quân, thực hiện kế hoạch tiến công gọng kìm: nhảy dù xuống Bắc Cạn, Chợ Mới, Chợ Đồn; cánh quân bộ binh tiến theo đường số 4 từ Lạng Sơn lên Cao Bằng để khép gọng kìm phía đông; cánh quân thủy bộ tiến theo sông Hồng, sông Lô theo hướng Tuyên Quang, Chiêm Hóa để khép gọng kìm phía tây.\nPháp không chỉ dùng đường thủy hay đổ bộ ở Quảng Ninh, và không tấn công từ Lào sang."
  },
  {
    "id": "HIST12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Chỉ thị của Đảng ngày 15-10-1947",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chỉ thị của Ban Thường vụ Trung ương Đảng ngày 15-10-1947 có nội dung chủ yếu gì?",
    "options": [
      "Mở chiến dịch phản công trên toàn quốc để giành thắng lợi quyết định",
      "Phải phá tan cuộc tấn công mùa đông của giặc Pháp",
      "Chuẩn bị Tổng khởi nghĩa giành chính quyền ở các thành phố lớn",
      "Thương lượng hòa bình với Pháp để chấm dứt chiến tranh ở Bắc Bộ"
    ],
    "correctIndex": 1,
    "hint": "Chỉ thị ra khi quân Pháp vừa nhảy dù xuống Việt Bắc.",
    "explanation": "Ngày 15-10-1947, Ban Thường vụ Trung ương Đảng ra chỉ thị “Phải phá tan cuộc tấn công mùa đông của giặc Pháp”, xác định: chủ trương đánh lâu dài, đánh địch bằng du kích và vận động chiến, phân tán lực lượng, phối hợp ba mặt trận (Việt Bắc, vùng sau lưng địch, các chiến trường khác), giữ vững thế chủ động.\nKháng chiến lúc này đang ở giai đoạn chống chiến lược “đánh nhanh thắng nhanh”, chưa tổng phản công hay Tổng khởi nghĩa; thương lượng chỉ tiến hành khi có điều kiện."
  },
  {
    "id": "HIST12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Chiến thắng Bông Lau và Đoan Hùng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong chiến dịch Việt Bắc thu - đông 1947, quân dân ta giành những thắng lợi nào trên các hướng tiến công của Pháp?",
    "options": [
      "Phục kích diệt đoàn xe địch ở đèo Bông Lau (30-10-1947) và đánh đoàn tàu chiến Pháp trên sông Lô ở Đoan Hùng (24-10-1947)",
      "Thắng lợi ở Điện Biên Phủ (1954) với việc diệt tập đoàn cứ điểm mạnh nhất Đông Dương của Pháp",
      "Thắng lợi ở Vĩnh Yên (1951) và đường số 18 (1951) trong cuộc phản công của quân đội Pháp tại trung du",
      "Thắng lợi ở đường số 4 năm 1950, diệt cụm cứ điểm Đông Khê, Thất Khê và giải phóng Cao Bằng, Lạng Sơn, phá vỡ hoàn toàn hệ thống phòng ngự của Pháp trên biên giới"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ các địa danh thuộc đường số 4 và sông Lô.",
    "explanation": "Ta tổ chức phục kích, tiêu diệt đoàn xe cơ giới địch ở đèo Bông Lau (30-10-1947) trên đường số 4 và đánh thiệt hại nặng đoàn tàu chiến Pháp trên sông Lô (Đoan Hùng, 24-10-1947). Ở hướng nhảy dù, các đơn vị bộ đội, du kích vây đánh địch ở Bắc Cạn, Chợ Mới, Chợ Đồn.\nThắng lợi ở Điện Biên Phủ (1954), đường số 18 (3-1951), Vĩnh Yên (1-1951) thuộc những giai đoạn sau của cuộc kháng chiến chống Pháp."
  },
  {
    "id": "HIST12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vì sao Việt Bắc là căn cứ địa kháng chiến",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao Việt Bắc được chọn làm căn cứ địa và nơi đóng cơ quan đầu não của cuộc kháng chiến chống Pháp?",
    "options": [
      "Vì nằm sát biển, thuận lợi nhận viện trợ đường biển từ Liên Xô và các nước xã hội chủ nghĩa",
      "Vì đây là vùng đồng bằng đông dân nhất, có nhiều đường giao thông thuận lợi cho việc di chuyển cơ quan, liên lạc với Hà Nội và Hải Phòng",
      "Địa hình rừng núi hiểm trở, gần biên giới Việt - Trung, có truyền thống cách mạng và cơ sở quần chúng vững chắc",
      "Vì là nơi tập trung nhiều thành phố lớn, nhà máy và cảng biển quan trọng của cả nước"
    ],
    "correctIndex": 2,
    "hint": "Căn cứ địa cần địa thế hiểm trở, thuận lợi cho phòng thủ và liên lạc quốc tế.",
    "explanation": "Việt Bắc gồm các tỉnh Cao Bằng, Bắc Kạn, Lạng Sơn, Thái Nguyên, Tuyên Quang… Đây là vùng rừng núi hiểm trở, thuận lợi cho phòng thủ và tác chiến du kích, giáp biên giới Việt - Trung nên thuận lợi liên lạc quốc tế, có truyền thống cách mạng từ Bắc Sơn - Võ Nhai, Cao Bằng, Khu giải phóng Việt Bắc (1945), nhân dân đồng bào các dân tộc một lòng theo Đảng.\nVùng đồng bằng, thành phố lớn dễ bị địch tấn công; Việt Bắc cũng không sát biển nên không phải điều kiện của việc chọn."
  },
  {
    "id": "HIST12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phối hợp các chiến trường trong chiến dịch Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngoài chiến đấu trực tiếp ở Việt Bắc, chủ trương nào của Đảng góp phần làm thất bại cuộc tiến công của Pháp thu - đông 1947?",
    "options": [
      "Tạm ngừng chiến đấu để thương lượng với Pháp, mong đạt được hiệp định đình chiến trước mùa đông",
      "Rút toàn bộ bộ đội chủ lực ra nước ngoài để củng cố, huấn luyện rồi mới quay về tiến công địch vào mùa xuân",
      "Đẩy mạnh hoạt động ở vùng sau lưng địch và các chiến trường toàn quốc để phân tán, giam chân quân Pháp",
      "Chuyển toàn bộ lực lượng vũ trang vào Nam Bộ để lập căn cứ địa mới, bỏ lại Việt Bắc cho địch"
    ],
    "correctIndex": 2,
    "hint": "Chỉ thị 15-10-1947 yêu cầu phối hợp trên các mặt trận.",
    "explanation": "Chỉ thị 15-10-1947 yêu cầu các chiến trường toàn quốc phối hợp với Việt Bắc: đẩy mạnh hoạt động ở vùng sau lưng địch (đồng bằng Bắc Bộ, Khu 4, Nam Bộ…), đánh vào đường giao thông, đồn bốt, phá kế hoạch chi viện, giam chân và phân tán quân địch. Nhờ đó địch không thể dồn toàn lực cho cuộc tấn công lên Việt Bắc.\nTa không chuyển toàn bộ lực lượng vào Nam, không ngừng chiến đấu để thương lượng, càng không rút chủ lực ra nước ngoài, vì làm vậy sẽ bỏ ngỏ căn cứ địa."
  },
  {
    "id": "HIST12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kết quả chiến dịch Việt Bắc 1947",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quân Pháp buộc phải rút khỏi Việt Bắc vào thời gian nào, với kết quả nổi bật gì?",
    "options": [
      "Ngày 7-5-1954, sau khi bị loại khỏi vòng chiến đấu hơn 10.000 tên tại tập đoàn cứ điểm",
      "Ngày 19-12-1947, sau khi bị loại khỏi vòng chiến đấu hơn 6.000 tên, nhiều máy bay, tàu chiến và xe cơ giới",
      "Ngày 22-12-1944, sau khi bị Đội Việt Nam tuyên truyền giải phóng quân tập kích hai đồn Phai Khắt, Nà Ngần ở Cao Bằng",
      "Ngày 7-10-1947, sau khi hoàn thành kế hoạch chiếm đóng Việt Bắc, bắt được cơ quan đầu não của ta"
    ],
    "correctIndex": 1,
    "hint": "Chiến dịch kéo dài hơn hai tháng, từ 7-10 đến cuối năm 1947.",
    "explanation": "Sau hơn hai tháng bị đánh liên tiếp, đến ngày 19-12-1947 quân Pháp buộc phải rút khỏi Việt Bắc, ta loại khỏi vòng chiến đấu hơn 6.000 tên địch, bắn rơi 16 máy bay, phá hủy nhiều tàu chiến, ca nô và hàng trăm xe cơ giới.\n- 7-5-1954: ngày kết thúc chiến dịch Điện Biên Phủ.\n- 7-10-1947: ngày Pháp mở đầu cuộc tiến công.\n- 22-12-1944: ngày thành lập Đội Việt Nam tuyên truyền giải phóng quân."
  },
  {
    "id": "HIST12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa chiến thắng Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lớn nhất của chiến thắng Việt Bắc thu - đông 1947 là gì?",
    "options": [
      "Giải phóng hoàn toàn miền Bắc Việt Nam, buộc Pháp phải rút quân khỏi Đông Dương trong năm đó",
      "Đánh bại kế hoạch “đánh nhanh thắng nhanh” của Pháp, buộc chúng chuyển sang đánh lâu dài; bảo vệ cơ quan đầu não, củng cố căn cứ địa",
      "Chấm dứt chiến tranh Đông Dương, buộc thực dân Pháp phải ký hiệp định đình chiến và rút toàn bộ quân đội về nước, mở ra thời kì hòa bình lâu dài ở Bắc Bộ",
      "Buộc Pháp ký hiệp định công nhận nền độc lập của Việt Nam, mở ra thời kì xây dựng đất nước trong hòa bình"
    ],
    "correctIndex": 1,
    "hint": "Hãy chú ý tới sự thay đổi chiến lược của Pháp sau khi thất bại ở Việt Bắc.",
    "explanation": "Thắng lợi Việt Bắc thu - đông 1947 làm phá sản kế hoạch “đánh nhanh thắng nhanh” của Pháp, bảo vệ cơ quan đầu não và bộ đội chủ lực, củng cố căn cứ địa Việt Bắc, buộc Pháp phải chuyển sang đánh lâu dài, thực hiện chính sách “dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh”. Cuộc kháng chiến của ta chuyển sang giai đoạn cầm cự.\nMiền Bắc chỉ giải phóng năm 1954; chiến tranh Đông Dương chưa chấm dứt; Pháp chưa ký hiệp định công nhận độc lập, mãi đến Hiệp định Giơnevơ (1954)."
  },
  {
    "id": "HIST12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên nhân thắng lợi ở Việt Bắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu nào giúp ta đánh bại cuộc tiến công Việt Bắc thu - đông 1947?",
    "options": [
      "Quân Pháp thiếu vũ khí, đạn dược và lương thực nên không đủ sức tiến công sâu vào căn cứ địa",
      "Đường lối kháng chiến đúng đắn của Đảng, sự chuẩn bị căn cứ địa, sự kết hợp chặt chẽ giữa bộ đội chủ lực, dân quân du kích và nhân dân",
      "Sự giúp đỡ trực tiếp bằng quân đội và vũ khí hiện đại của Liên Xô và Trung Quốc trên chiến trường Việt Bắc, cùng sự phối hợp của quân Trung Quốc đánh vào hậu phương địch",
      "Pháp bị khủng hoảng nội bộ nghiêm trọng, chính phủ Pháp phải lệnh cho quân đội ngừng tiến công ngay lập tức"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ phương châm “toàn dân, toàn diện” và vai trò của hậu phương.",
    "explanation": "Ta chủ động phát hiện kế hoạch của Pháp, chuẩn bị chu đáo (sơ tán cơ quan, cất giấu lương thực, phân tán lực lượng), kết hợp chiến đấu của bộ đội chủ lực, dân quân du kích với sự ủng hộ của nhân dân Việt Bắc; thực hiện đường lối kháng chiến toàn dân, toàn diện, lâu dài của Đảng; tận dụng địa hình rừng núi hiểm trở.\nLiên Xô chưa đưa quân trực tiếp giúp ta; Pháp không thiếu vũ khí, mà hạn chế là sai lầm chiến lược và bị đánh mạnh."
  },
  {
    "id": "HIST12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương thức tác chiến trong chiến dịch Việt Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương thức tác chiến chủ yếu của ta trong chiến dịch Việt Bắc thu - đông 1947 là gì?",
    "options": [
      "Chiến tranh chính quy quy mô lớn, dùng pháo binh và xe tăng đối đầu trực diện với quân đội Pháp",
      "Tổng tiến công đồng loạt trên toàn chiến trường, tập trung binh lực đánh tiêu diệt lớn các tập đoàn cứ điểm",
      "Vận động chiến kết hợp chiến tranh du kích, phục kích, bao vây, tiêu hao sinh lực địch",
      "Phòng thủ cố định ở các thành phố và thị xã, xây dựng công sự kiên cố để giữ đất, giữ dân"
    ],
    "correctIndex": 2,
    "hint": "Ta còn yếu hơn địch về trang bị nên chọn cách đánh chủ động, linh hoạt.",
    "explanation": "Theo chỉ thị 15-10-1947, ta chủ trương đánh lâu dài, dùng vận động chiến kết hợp du kích: phục kích, đánh vào các đoàn xe, tàu chiến, bao vây, tiêu hao sinh lực, tiêu diệt từng bộ phận địch, phối hợp với hoạt động ở các chiến trường khác để phân tán địch.\nChưa phải thời điểm Tổng tiến công, ta chưa đủ điều kiện đánh chính quy quy mô lớn; phòng thủ cố định ở các thành phố đã bỏ lại sau chiến đấu 60 ngày đêm."
  },
  {
    "id": "HIST12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bối cảnh quốc tế đầu năm 1950",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đầu năm 1950, sự kiện quốc tế nào thuận lợi cho cuộc kháng chiến chống Pháp của Việt Nam?",
    "options": [
      "Trung Quốc (18-1-1950) và Liên Xô (30-1-1950) công nhận và đặt quan hệ ngoại giao với Việt Nam Dân chủ Cộng hòa",
      "Mỹ và Anh (đầu năm 1950) công nhận Việt Nam Dân chủ Cộng hòa, đồng thời cam kết viện trợ vũ khí cho kháng chiến",
      "Liên hợp quốc công nhận Việt Nam Dân chủ Cộng hòa và yêu cầu Pháp rút quân khỏi Đông Dương",
      "Pháp ký hiệp định công nhận độc lập, thống nhất của Việt Nam trong khối Liên hiệp Pháp"
    ],
    "correctIndex": 0,
    "hint": "Cách mạng Trung Quốc thành công (10-1949) tạo điều kiện nối liền Việt Nam với các nước xã hội chủ nghĩa.",
    "explanation": "Sau khi nước CHND Trung Hoa ra đời (1-10-1949), ngày 18-1-1950 Trung Quốc và ngày 30-1-1950 Liên Xô công nhận và đặt quan hệ ngoại giao với Việt Nam Dân chủ Cộng hòa, sau đó các nước XHCN khác ở Đông Âu cũng công nhận. Cuộc kháng chiến của ta thoát khỏi thế bị bao vây, có điều kiện nhận viện trợ.\nMỹ không công nhận mà viện trợ cho Pháp; Việt Nam chưa gia nhập Liên hợp quốc (1977); Pháp chỉ công nhận độc lập sau Hiệp định Giơnevơ (1954)."
  },
  {
    "id": "HIST12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Âm mưu của Pháp - Mỹ năm 1949 - 1950",
    "category": "theory",
    "difficulty": "medium",
    "question": "Kế hoạch Rơve (Revers, 1949) của thực dân Pháp nhằm mục đích gì?",
    "options": [
      "Thương lượng hòa bình với Việt Nam để chấm dứt chiến tranh trước khi Trung Quốc can thiệp",
      "Rút toàn bộ quân Pháp khỏi Đông Dương, trao quyền cho quân đội quốc gia Việt Nam do Bảo Đại đứng đầu",
      "Khóa chặt biên giới Việt - Trung, thiết lập hành lang Đông - Tây để cô lập căn cứ Việt Bắc",
      "Tấn công Nam Bộ để lập chính quyền bù nhìn, cô lập Nam Bộ khỏi chiến trường chính Bắc Bộ"
    ],
    "correctIndex": 2,
    "hint": "Pháp lo ngại viện trợ từ Trung Quốc nên muốn chặn đường tiếp tế vào Việt Bắc.",
    "explanation": "Từ 1949, Pháp được Mỹ viện trợ ngày càng nhiều. Kế hoạch Rơve (năm 1949) chủ trương: tăng cường phòng thủ đường số 4 (Cao Bằng - Lạng Sơn) và dải biên giới Việt - Trung để khóa chặt biên giới, thiết lập hành lang Đông - Tây (Hải Phòng - Hà Nội - Hòa Bình - Sơn La) cô lập căn cứ Việt Bắc, tiến tới đánh chiếm Việt Bắc.\nĐây không phải kế hoạch rút quân hay thương lượng, cũng không tập trung tiến công Nam Bộ."
  },
  {
    "id": "HIST12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Mở màn chiến dịch Biên giới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến dịch Biên giới thu - đông 1950 được mở màn bằng trận đánh nào, vào ngày nào?",
    "options": [
      "Trận đánh Thất Khê, ngày 7-10-1950",
      "Trận đánh cứ điểm Đông Khê, ngày 16-9-1950",
      "Trận đánh Điện Biên Phủ, ngày 13-3-1954",
      "Trận đánh Vĩnh Yên, ngày 13-1-1951"
    ],
    "correctIndex": 1,
    "hint": "Đông Khê là cứ điểm nằm giữa Cao Bằng và Thất Khê trên đường số 4.",
    "explanation": "Ngày 16-9-1950, Bộ đội ta mở màn chiến dịch Biên giới bằng trận tiến công cứ điểm Đông Khê (đường số 4). Sau hai ngày đêm chiến đấu, ngày 18-9-1950 ta tiêu diệt cứ điểm Đông Khê, Cao Bằng bị cô lập, Thất Khê bị uy hiếp.\nThất Khê là mục tiêu về sau; Điện Biên Phủ bắt đầu ngày 13-3-1954; Vĩnh Yên (13-1-1951) là trận mở đầu chiến dịch Trung du, diễn ra sau chiến dịch Biên giới."
  },
  {
    "id": "HIST12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiến thuật đánh điểm diệt viện",
    "category": "application",
    "difficulty": "medium",
    "question": "Chiến thuật “đánh điểm, diệt viện” của ta trong chiến dịch Biên giới 1950 được thể hiện như thế nào?",
    "options": [
      "Bao vây Hà Nội để cắt đứt đường tiếp tế, buộc địch phải rút quân từ Cao Bằng và Thất Khê về cứu thủ đô",
      "Đóng quân cố thủ trong rừng núi, chờ địch tiến vào căn cứ rồi mới mở trận quyết chiến tiêu diệt",
      "Đánh Đông Khê để buộc địch từ Cao Bằng và Thất Khê đưa quân ứng cứu, rồi chặn đánh tiêu diệt quân viện",
      "Phân tán lực lượng thành nhiều mũi nhỏ để tránh giao chiến, chỉ đánh du kích ở vùng biên giới"
    ],
    "correctIndex": 2,
    "hint": "Điểm bị đánh là “mồi”, viện binh là mục tiêu tiêu diệt chính.",
    "explanation": "Ta chọn cứ điểm Đông Khê (biệt lập, yếu) làm “mồi nhử”. Sau khi hạ Đông Khê, địch buộc phải đưa hai cánh quân từ Thất Khê tiến lên và từ Cao Bằng rút xuống để ứng cứu; ta bố trí lực lượng chặn đánh, tiêu diệt hai binh đoàn Lơpagiơ và Sáckhăng ở khu vực Đông Khê, Thất Khê (từ 3 đến 22-10-1950).\nĐây không phải bao vây Hà Nội hay phân tán lực lượng, càng không phải cố thủ. Chiến thuật này chứng tỏ sự sáng tạo trong nghệ thuật chỉ đạo chiến dịch."
  },
  {
    "id": "HIST12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Kết quả chiến dịch Biên giới",
    "category": "theory",
    "difficulty": "medium",
    "question": "Kết quả nổi bật của chiến dịch Biên giới thu - đông 1950 là gì?",
    "options": [
      "Buộc Pháp ký hiệp định đình chiến, công nhận nền độc lập và thống nhất của Việt Nam",
      "Loại khỏi vòng chiến đấu hơn 8.000 tên địch, giải phóng dải biên giới Việt - Trung dài khoảng 750 km",
      "Giải phóng hoàn toàn miền Bắc Việt Nam, đẩy quân Pháp vào cố thủ ở Hà Nội và Hải Phòng",
      "Tiêu diệt toàn bộ quân Pháp ở Đông Dương, kết thúc cuộc kháng chiến chống thực dân Pháp thắng lợi hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Kết quả này mở thông đường liên lạc của ta với Trung Quốc và các nước xã hội chủ nghĩa.",
    "explanation": "Chiến dịch Biên giới (16-9 đến 22-10-1950): ta loại khỏi vòng chiến đấu hơn 8.000 tên địch, giải phóng dải biên giới Việt - Trung dài khoảng 750 km (Cao Bằng đến Đình Lập), với 35 vạn dân, mở thông đường liên lạc với Trung Quốc và các nước XHCN; địa bàn căn cứ Việt Bắc được củng cố.\nMiền Bắc chỉ giải phóng hoàn toàn năm 1954; ngừng bắn chỉ có khi ký Hiệp định Giơnevơ; Pháp còn nhiều quân ở Đông Dương."
  },
  {
    "id": "HIST12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa chiến dịch Biên giới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ý nghĩa quan trọng nhất của chiến thắng Biên giới thu - đông 1950 là gì?",
    "options": [
      "Ta giành được quyền chủ động trên chiến trường chính Bắc Bộ, kế hoạch Rơve bị phá sản",
      "Mỹ rút khỏi Đông Dương, từ bỏ viện trợ cho Pháp và công nhận Việt Nam Dân chủ Cộng hòa",
      "Ta kết thúc cuộc kháng chiến và buộc Pháp công nhận độc lập, thống nhất của Việt Nam",
      "Pháp bị đánh bại hoàn toàn ở Bắc Bộ, buộc phải rút quân khỏi Hà Nội và Hải Phòng"
    ],
    "correctIndex": 0,
    "hint": "Từ chiến dịch này, ta nắm quyền chủ động và mở rộng tiến công.",
    "explanation": "Chiến thắng Biên giới 1950 đánh dấu bước trưởng thành của quân đội ta; kế hoạch Rơve bị phá sản, quân Pháp rơi vào thế bị động, phải phòng ngự trên chiến trường chính Bắc Bộ; ta giành quyền chủ động chiến lược trên chiến trường chính và mở thông đường liên lạc với các nước XHCN.\nPháp chưa bị đánh bại hoàn toàn (đến 1954); cuộc kháng chiến chưa kết thúc; Mỹ chưa rút khỏi Đông Dương mà còn tăng viện trợ cho Pháp."
  },
  {
    "id": "HIST12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Pháp rút khỏi Cao Bằng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao sau khi mất Đông Khê, Pháp phải rút khỏi Cao Bằng (3-10-1950)?",
    "options": [
      "Vì quân Pháp phải rút về nước theo lệnh của chính phủ Pháp để đối phó khủng hoảng",
      "Vì hai bên đã thỏa thuận ngừng bắn và Pháp đồng ý rút khỏi vùng biên giới",
      "Vì Cao Bằng bị cô lập, đường số 4 bị cắt, nếu ở lại sẽ bị tiêu diệt",
      "Vì Pháp muốn nhường Cao Bằng cho ta để đổi lấy hiệp định ngừng bắn ở miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Đông Khê là mắt xích nối Cao Bằng với Thất Khê.",
    "explanation": "Sau khi Đông Khê bị tiêu diệt (18-9-1950), Cao Bằng bị cô lập, đường số 4 bị cắt. Ngày 3-10-1950, Pháp phải rút quân khỏi Cao Bằng, đồng thời đưa quân từ Thất Khê lên đón; hai cánh quân bị ta chặn đánh, tiêu diệt. Sau đó địch rút khỏi Thất Khê, Na Sầm, Lạng Sơn, Đồng Đăng.\nPháp không tự nguyện nhường đất, cũng không có thỏa thuận ngừng bắn hay phải rút về nước ở thời điểm này."
  },
  {
    "id": "HIST12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí chiến lược của Đông Khê",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao ta chọn Đông Khê làm mục tiêu mở màn chiến dịch Biên giới?",
    "options": [
      "Đông Khê là cứ điểm biệt lập, yếu, nằm giữa Cao Bằng và Thất Khê trên đường số 4; đánh Đông Khê cắt tuyến phòng thủ, buộc địch ứng cứu",
      "Đông Khê là trụ sở chỉ huy cao nhất của Pháp ở Đông Dương, đánh chiếm sẽ làm tê liệt toàn bộ bộ máy chiến tranh",
      "Đông Khê gần Hà Nội nhất nên đánh chiếm sẽ uy hiếp trực tiếp thủ đô và buộc Pháp phải rút quân ở đồng bằng, giải phóng toàn bộ biên giới ngay lập tức",
      "Đông Khê là nơi tập trung chủ lực địch nhiều nhất, tiêu diệt được sẽ kết thúc ngay cuộc chiến ở Bắc Bộ"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ vị trí địa lí của Đông Khê trên đường số 4 và đặc điểm của cứ điểm.",
    "explanation": "Đông Khê là cứ điểm trên đường số 4, ở giữa Cao Bằng và Thất Khê, nằm biệt lập, địch phòng thủ tương đối yếu, giữ vai trò “bản lề” nối hai nơi. Hạ Đông Khê sẽ cắt đứt đường số 4, cô lập Cao Bằng, buộc địch rút lui hoặc ứng cứu và bị tiêu diệt ngoài công sự.\nĐông Khê không phải trung tâm của Pháp ở Đông Dương, không tập trung chủ lực địch nhiều nhất và cũng nằm xa Hà Nội, thuộc vùng biên giới."
  },
  {
    "id": "HIST12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa quốc tế của thắng lợi Biên giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc giải phóng dải biên giới Việt - Trung sau chiến dịch Biên giới 1950 có tác dụng gì đối với cuộc kháng chiến?",
    "options": [
      "Giúp Pháp rút quân an toàn khỏi biên giới và giữ được hành lang Đông - Tây để tiếp tế cho các đồn bốt",
      "Cô lập hoàn toàn miền Bắc khỏi thế giới, khiến ta phải tự lực sản xuất vũ khí, lương thực và thuốc men trong suốt những năm kháng chiến còn lại",
      "Chấm dứt hoàn toàn viện trợ của Mỹ cho Pháp, làm cho Pháp không còn khả năng tiếp tục chiến tranh",
      "Nối liền căn cứ địa Việt Bắc với Trung Quốc, Liên Xô và các nước XHCN, tạo điều kiện nhận viện trợ phát triển lực lượng"
    ],
    "correctIndex": 3,
    "hint": "Hãy nghĩ tới viện trợ vũ khí, lương thực từ các nước bạn.",
    "explanation": "Biên giới được giải phóng giúp ta nối liền căn cứ địa Việt Bắc với Trung Quốc, Liên Xô và các nước dân chủ nhân dân; từ đây ta nhận viện trợ vũ khí, trang bị, lương thực, thuốc men và cử cán bộ sang đào tạo, tạo điều kiện nâng cao sức mạnh chiến đấu, mở rộng tiến công.\nSự kiện không giúp Pháp rút quân an toàn; viện trợ của Mỹ cho Pháp vẫn tiếp tục; và càng không cô lập miền Bắc với thế giới."
  },
  {
    "id": "HIST12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh Việt Bắc 1947 và Biên giới 1950",
    "category": "application",
    "difficulty": "hard",
    "question": "Điểm khác nhau cơ bản giữa chiến dịch Việt Bắc thu - đông 1947 và chiến dịch Biên giới thu - đông 1950 là gì?",
    "options": [
      "Cả hai chiến dịch đều do ta chủ động mở màn, tiến công vào các cứ điểm biên giới của địch",
      "Cả hai chiến dịch đều do địch chủ động mở màn, ta chỉ phòng ngự và phản công sau khi bị tấn công",
      "Việt Bắc 1947 diễn ra sau Biên giới 1950, với quy mô lớn hơn và có sự tham gia trực tiếp của quân đội Trung Quốc và Liên Xô, tiêu diệt nhiều sinh lực hơn",
      "Việt Bắc 1947 là chiến dịch phản công đánh bại cuộc tiến công của địch; Biên giới 1950 do ta chủ động mở, tiến công địch"
    ],
    "correctIndex": 3,
    "hint": "Hãy xem ai là người chủ động mở chiến dịch trong từng trường hợp.",
    "explanation": "Ở Việt Bắc 1947, Pháp chủ động mở cuộc tiến công lên căn cứ địa; ta đánh bại bằng phòng ngự, phản công, bảo vệ căn cứ. Chiến dịch Biên giới 1950 do Đảng và Chính phủ chủ động mở, tiến công địch, giành thế chủ động trên chiến trường chính.\nLưu ý: Việt Bắc 1947 diễn ra trước Biên giới 1950; chỉ một trong hai chiến dịch (Biên giới) do ta mở màn, nên các phương án “cả hai” đều sai."
  },
  {
    "id": "HIST12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Đại hội đại biểu toàn quốc lần II của Đảng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đại hội đại biểu toàn quốc lần thứ II của Đảng được tổ chức vào thời gian và địa điểm nào?",
    "options": [
      "Tháng 5-1941 tại Pác Bó (Cao Bằng), do Nguyễn Ái Quốc chủ trì",
      "Tháng 12-1976 tại Hà Nội, sau khi đất nước đã thống nhất hoàn toàn",
      "Tháng 3-1935 tại Ma Cao (Trung Quốc), do Lê Hồng Phong làm Tổng Bí thư",
      "Tháng 2-1951 tại xã Vinh Quang (Chiêm Hóa, Tuyên Quang)"
    ],
    "correctIndex": 3,
    "hint": "Đại hội diễn ra khi kháng chiến chống Pháp đang ở giai đoạn phát triển mới, sau chiến thắng Biên giới 1950.",
    "explanation": "Đại hội đại biểu toàn quốc lần II của Đảng họp từ 11 đến 19-2-1951 tại xã Vinh Quang, huyện Chiêm Hóa (Tuyên Quang). Đại hội đề ra nhiệm vụ đưa kháng chiến đến thắng lợi, quyết định đưa Đảng ra hoạt động công khai với tên Đảng Lao động Việt Nam.\nĐại hội I họp tháng 3-1935 ở Ma Cao; Đại hội IV (12-1976) ở Hà Nội; Hội nghị Trung ương 8 họp tháng 5-1941 ở Pác Bó."
  },
  {
    "id": "HIST12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Đảng Lao động Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tại Đại hội II (2-1951), Đảng Cộng sản Đông Dương quyết định điều gì?",
    "options": [
      "Giải thể Đảng Cộng sản Đông Dương để lập mặt trận chung của ba nước với tên gọi Mặt trận Liên Việt",
      "Đổi tên thành Đảng Cộng sản Việt Nam, hoạt động bí mật hoàn toàn và chuyển giao tổ chức ở Lào, Campuchia cho Quốc tế Cộng sản",
      "Hợp nhất với Đảng Cộng sản Pháp để cùng lãnh đạo cách mạng ở các thuộc địa Đông Dương",
      "Tách thành ba đảng ở ba nước; ở Việt Nam ra hoạt động công khai với tên Đảng Lao động Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Chủ tịch Hồ Chí Minh được bầu làm Chủ tịch Đảng, Trường Chinh làm Tổng bí thư.",
    "explanation": "Đại hội II quyết định tách Đảng Cộng sản Đông Dương thành ba đảng cách mạng ở ba nước Việt Nam, Lào, Campuchia để phù hợp với điều kiện mỗi nước. Ở Việt Nam, Đảng ra hoạt động công khai với tên gọi Đảng Lao động Việt Nam, Chủ tịch Hồ Chí Minh, Tổng bí thư Trường Chinh; thông qua Chính cương và Điều lệ.\nĐảng không giải thể, không hợp nhất với Đảng Cộng sản Pháp; tên Đảng Cộng sản Việt Nam được dùng lại từ Đại hội IV (12-1976)."
  },
  {
    "id": "HIST12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Mặt trận Liên Việt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mặt trận Liên Việt được thành lập (3-1951) trên cơ sở nào?",
    "options": [
      "Hợp nhất Việt Minh và Việt Nam Quốc dân đảng",
      "Hợp nhất Mặt trận Việt Minh và Hội Liên Việt",
      "Hợp nhất Việt Minh và Việt Cách",
      "Hợp nhất Đảng Dân chủ và Đảng Xã hội"
    ],
    "correctIndex": 1,
    "hint": "Mặt trận được lập để mở rộng khối đoàn kết toàn dân, chuẩn bị chuyển sang giai đoạn phản công.",
    "explanation": "Tháng 3-1951, Đại hội đại biểu toàn quốc thống nhất Việt Minh và Hội Liên Việt, thành lập Mặt trận Liên hiệp quốc dân Việt Nam (Mặt trận Liên Việt), do Tôn Đức Thắng làm Chủ tịch, tập hợp rộng rãi mọi lực lượng yêu nước.\nViệt Quốc, Việt Cách là các tổ chức phản động theo quân Tưởng vào Việt Nam năm 1945, không hợp nhất với Việt Minh. Đảng Dân chủ và Đảng Xã hội là các tổ chức tham gia Mặt trận nhưng không phải sự hợp nhất tạo ra Liên Việt."
  },
  {
    "id": "HIST12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Liên minh Việt - Miên - Lào",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội nghị liên minh nhân dân Việt - Miên - Lào (3-1951) có ý nghĩa gì?",
    "options": [
      "Thành lập quốc gia liên bang Đông Dương gồm ba nước Việt Nam, Lào, Campuchia dưới sự lãnh đạo chung của Chính phủ Việt Nam Dân chủ Cộng hòa",
      "Tăng cường đoàn kết chiến đấu giữa nhân dân ba nước Đông Dương chống kẻ thù chung là thực dân Pháp và can thiệp Mỹ",
      "Quy định biên giới và phân chia vùng giải phóng giữa ba nước, thành lập chính phủ liên hiệp",
      "Thành lập khối quân sự chống Trung Quốc và Liên Xô dưới sự bảo trợ của Mỹ và Anh ở Đông Nam Á"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị diễn ra sau khi ba đảng cách mạng riêng biệt ở Đông Dương được thành lập.",
    "explanation": "Từ 3-1951, ba dân tộc Việt Nam, Lào, Campuchia lập Liên minh nhân dân, thể hiện tinh thần đoàn kết chiến đấu chống thực dân Pháp và can thiệp Mỹ, trên cơ sở tôn trọng độc lập chủ quyền của mỗi dân tộc. Liên minh tạo thế liên hoàn cho chiến trường Đông Dương.\nKhông thành lập liên bang, không quy định biên giới và cũng không phải khối quân sự chống Trung Quốc; Việt Nam, Lào, Campuchia vẫn giữ độc lập chủ quyền."
  },
  {
    "id": "HIST12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chính cương Đảng Lao động Việt Nam",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chính cương của Đảng Lao động Việt Nam (2-1951) xác định nhiệm vụ cơ bản của cách mạng Việt Nam là gì?",
    "options": [
      "Đánh đuổi đế quốc xâm lược, giành độc lập thống nhất, xóa bỏ tàn tích phong kiến, thực hiện người cày có ruộng, tiến lên chủ nghĩa xã hội",
      "Chống phát xít Nhật và tay sai, thành lập chính phủ liên hiệp dân chủ gồm mọi giai cấp, tầng lớp",
      "Ngay lập tức xây dựng chủ nghĩa xã hội trên toàn quốc, quốc hữu hóa mọi ruộng đất và cơ sở sản xuất, xóa bỏ ngay mọi hình thức tư hữu và các giai cấp bóc lột",
      "Chỉ đòi tự do dân chủ, cải thiện dân sinh trong khuôn khổ thuộc địa, hợp tác với chính quyền Pháp"
    ],
    "correctIndex": 0,
    "hint": "Chính cương xác định tính chất xã hội Việt Nam lúc đó là dân chủ nhân dân, một phần thuộc địa và nửa phong kiến.",
    "explanation": "Chính cương Đảng Lao động Việt Nam xác định nhiệm vụ cơ bản: đánh đuổi bọn đế quốc xâm lược, giành độc lập và thống nhất hoàn toàn cho dân tộc; xóa bỏ những tàn tích phong kiến và nửa phong kiến, thực hiện người cày có ruộng; phát triển chế độ dân chủ nhân dân, gây điều kiện tiến lên chủ nghĩa xã hội.\nChưa chủ trương xây dựng ngay CNXH; mục tiêu đòi dân chủ trong khuôn khổ thuộc địa là đặc điểm 1936-1939; chống phát xít Nhật là nhiệm vụ 1941-1945."
  },
  {
    "id": "HIST12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Giảm tô và chính sách ruộng đất",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sắc lệnh giảm tô (14-7-1949) của Chính phủ Việt Nam Dân chủ Cộng hòa quy định điều gì?",
    "options": [
      "Tăng thuế nông nghiệp để phục vụ kháng chiến, giảm thuế cho thương nhân và công nghiệp",
      "Xóa bỏ toàn bộ chế độ tư hữu ruộng đất, đưa nông dân vào hợp tác xã nông nghiệp",
      "Giảm 25% mức tô so với mức tô trước Cách mạng tháng Tám, xóa các khoản tô phụ, hoãn nợ cho nông dân",
      "Chia toàn bộ ruộng đất của địa chủ và đồn điền cho nông dân nghèo, mỗi hộ nhận số ruộng bằng nhau, không phải nộp tô"
    ],
    "correctIndex": 2,
    "hint": "Đây là chính sách điều hòa quyền lợi giữa nông dân và địa chủ trong kháng chiến.",
    "explanation": "Ngày 14-7-1949, Chính phủ ban hành sắc lệnh giảm tô: giảm 25% mức tô so với mức trước Cách mạng tháng Tám, xóa bỏ các khoản tô phụ, hoãn nợ,… nhằm cải thiện đời sống nông dân, củng cố khối liên minh công nông, tăng sức đóng góp cho kháng chiến.\nĐây chưa phải là chia toàn bộ ruộng đất (cải cách ruộng đất tiến hành mạnh từ 1953), không xóa bỏ tư hữu, và càng không tăng thuế nông nghiệp."
  },
  {
    "id": "HIST12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thi đua ái quốc",
    "category": "application",
    "difficulty": "medium",
    "question": "Phong trào Thi đua ái quốc được phát động theo Lời kêu gọi của Chủ tịch Hồ Chí Minh vào thời gian nào, và có tác dụng gì?",
    "options": [
      "Ngày 7-5-1954; kết thúc Điện Biên Phủ, động viên mọi tầng lớp thi đua xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh thống nhất đất nước",
      "Ngày 2-9-1945; chuẩn bị Tổng khởi nghĩa, động viên toàn dân tham gia các tổ chức cứu quốc",
      "Ngày 11-6-1948; động viên mọi tầng lớp thi đua “diệt giặc đói, giặc dốt, giặc ngoại xâm”, tăng sức mạnh kháng chiến",
      "Ngày 19-12-1946; mở đầu kháng chiến toàn quốc, động viên toàn dân hi sinh tất cả vì Tổ quốc"
    ],
    "correctIndex": 2,
    "hint": "Phong trào thi đua yêu nước nổi lên sau thắng lợi Việt Bắc 1947, tiến tới Đại hội chiến sĩ thi đua toàn quốc (5-1952).",
    "explanation": "Ngày 11-6-1948, Chủ tịch Hồ Chí Minh ra Lời kêu gọi thi đua ái quốc: “Diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm”, thi đua sản xuất, chiến đấu. Phong trào thu hút mọi tầng lớp nhân dân, nhiều tấm gương điển hình xuất hiện; tháng 5-1952 diễn ra Đại hội chiến sĩ thi đua và cán bộ gương mẫu toàn quốc lần thứ nhất.\nCác mốc 2-9-1945, 19-12-1946, 7-5-1954 là các sự kiện khác không phải ngày phát động phong trào."
  },
  {
    "id": "HIST12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Luật Cải cách ruộng đất 1953",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc Quốc hội thông qua Luật Cải cách ruộng đất (4-12-1953) có tác dụng gì đối với kháng chiến chống Pháp?",
    "options": [
      "Phục vụ cho việc thành lập hợp tác xã nông nghiệp ngay lập tức, tập thể hóa toàn bộ tư liệu sản xuất",
      "Làm giảm nguồn cung lương thực và tạo ra mâu thuẫn trong nội bộ nông dân, gây khó khăn lớn cho hậu phương kháng chiến và làm suy yếu khối liên minh công nông",
      "Chấm dứt hoàn toàn chế độ tư hữu về ruộng đất, đưa toàn bộ nông dân vào các hợp tác xã nông nghiệp",
      "Giải phóng sức sản xuất ở nông thôn, phát huy tinh thần hăng hái của nông dân, góp thêm sức người sức của cho kháng chiến"
    ],
    "correctIndex": 3,
    "hint": "Khẩu hiệu “người cày có ruộng” đã gắn nông dân với kháng chiến.",
    "explanation": "Từ cuối 1953, Đảng và Chính phủ chủ trương đẩy mạnh cải cách ruộng đất, tịch thu ruộng đất của thực dân Pháp và địa chủ phản động chia cho nông dân nghèo; Luật Cải cách ruộng đất (4-12-1953) có tác dụng phát huy tinh thần hăng hái của nông dân, tạo thêm sức người, sức của, củng cố khối liên minh công - nông, góp phần vào thắng lợi Điện Biên Phủ.\nChính sách không xóa bỏ hoàn toàn tư hữu, không nhằm lập hợp tác xã ngay (về sau mới tiến hành cải tạo XHCN) và không làm giảm nguồn cung lương thực."
  },
  {
    "id": "HIST12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Lí do tách Đảng Cộng sản Đông Dương thành ba đảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Đại hội II (1951) quyết định tách Đảng Cộng sản Đông Dương thành ba đảng riêng ở ba nước?",
    "options": [
      "Do thực dân Pháp ép buộc, đòi tách ba đảng để dễ chia rẽ phong trào cách mạng của ba nước Đông Dương",
      "Do mâu thuẫn nội bộ giữa ba nước về biên giới và quyền lãnh đạo, dẫn tới chia tách để tránh xung đột",
      "Do Quốc tế Cộng sản yêu cầu giải thể Đảng Cộng sản Đông Dương và lập các đảng độc lập theo mô hình các đảng cộng sản ở châu Âu và nhằm tránh sự can thiệp của Mỹ vào Đông Dương",
      "Do cách mạng ba nước phát triển không đều, mỗi nước có điều kiện, nhiệm vụ riêng, cần đảng lãnh đạo phù hợp, tăng cường đoàn kết ba dân tộc"
    ],
    "correctIndex": 3,
    "hint": "Cuộc kháng chiến ở mỗi nước khác nhau về trình độ phát triển và điều kiện cụ thể.",
    "explanation": "Cuộc kháng chiến ở Việt Nam đã phát triển vượt bậc, trong khi ở Lào và Campuchia còn ở giai đoạn đầu, điều kiện mỗi nước khác nhau, nên cần có một chính đảng riêng của mỗi nước lãnh đạo cách mạng phù hợp, đồng thời giữ tình đoàn kết chiến đấu với nhau (Liên minh Việt - Miên - Lào).\nKhông phải do mâu thuẫn nội bộ; Quốc tế Cộng sản đã giải thể từ năm 1943; thực dân Pháp càng không thể ép buộc ta thực hiện điều đó."
  },
  {
    "id": "HIST12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa Đại hội II của Đảng",
    "category": "application",
    "difficulty": "hard",
    "question": "Ý nghĩa lớn nhất của Đại hội đại biểu toàn quốc lần II (2-1951) đối với cuộc kháng chiến chống Pháp là gì?",
    "options": [
      "Đưa miền Bắc tiến lên chủ nghĩa xã hội ngay sau khi đại hội kết thúc, đồng thời giải phóng miền Nam",
      "Đánh dấu bước trưởng thành của Đảng, đề ra đường lối đưa kháng chiến đến thắng lợi, củng cố khối đại đoàn kết và hậu phương",
      "Buộc Pháp phải thương lượng ngay tại bàn đàm phán và công nhận độc lập, chủ quyền của ba nước Đông Dương, rút quân khỏi toàn bộ Đông Dương trong năm 1951",
      "Kết thúc cuộc kháng chiến chống Pháp và mở ra thời kì xây dựng đất nước trong hòa bình"
    ],
    "correctIndex": 1,
    "hint": "Đại hội thông qua Chính cương và Điều lệ, thành lập mặt trận mới.",
    "explanation": "Đại hội II thông qua Báo cáo chính trị, Chính cương, Điều lệ; đưa Đảng ra hoạt động công khai, củng cố khối đại đoàn kết toàn dân qua Mặt trận Liên Việt và liên minh Việt - Miên - Lào, đề ra nhiệm vụ đưa kháng chiến đến thắng lợi hoàn toàn. Đây là bước trưởng thành, thúc đẩy kháng chiến sang giai đoạn mới.\nCuộc kháng chiến vẫn tiếp tục đến 1954; việc xây dựng CNXH ở miền Bắc chỉ bắt đầu sau năm 1954; Pháp chưa thương lượng ngay."
  },
  {
    "id": "HIST12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bối cảnh ra đời kế hoạch Nava",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kế hoạch Nava (7-1953) của thực dân Pháp ra đời trong hoàn cảnh nào?",
    "options": [
      "Pháp đã giành thắng lợi hoàn toàn ở miền Bắc, Nava được cử sang để tiến công hoàn thành việc bình định",
      "Pháp bị sa lầy, ngày càng lệ thuộc vào viện trợ Mỹ, Nava được cử làm Tổng chỉ huy quân Pháp ở Đông Dương (5-1953)",
      "Pháp bị Liên hợp quốc buộc phải rút khỏi Đông Dương, Nava được cử sang để tổ chức cuộc rút quân",
      "Pháp được Liên Xô viện trợ vũ khí hiện đại, Nava được cử làm Tổng chỉ huy để thực hiện kế hoạch tiến công lớn nhằm tiêu diệt chủ lực ta"
    ],
    "correctIndex": 1,
    "hint": "Sau các thất bại năm 1950-1952, Pháp cần một kế hoạch mới để thoát khỏi cuộc chiến.",
    "explanation": "Đến 1953, Pháp ngày càng sa lầy trong cuộc chiến tranh Đông Dương, phụ thuộc vào viện trợ quân sự, tài chính của Mỹ (Mỹ gánh phần lớn chi phí chiến tranh). Tháng 5-1953, tướng Nava được cử làm Tổng chỉ huy; tháng 7-1953, Nava đề ra kế hoạch quân sự mới nhằm tìm lối thoát “trong danh dự”.\nPháp chưa giành thắng lợi hoàn toàn, chưa phải rút khỏi Đông Dương (phải sau Hiệp định Giơnevơ 1954), và không nhận viện trợ của Liên Xô."
  },
  {
    "id": "HIST12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hai bước của kế hoạch Nava",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kế hoạch Nava dự định tiến hành qua hai bước như thế nào?",
    "options": [
      "Bước 1 (thu - đông 1953 - xuân 1954): phòng ngự ở Bắc, tiến công ở Trung và Nam; bước 2 (từ thu - đông 1954): đưa quân ra Bắc, tiến công chiến lược giành thắng lợi quyết định",
      "Bước 1: tiến công ồ ạt ở miền Bắc nhằm tiêu diệt chủ lực ta; bước 2: rút bớt quân ở Đông Dương, chuyển giao nhiệm vụ cho quân đội Mỹ và Anh để Pháp rút lui an toàn về nước trong năm 1955",
      "Bước 1: bình định miền Bắc bằng chiến thuật bắn phá; bước 2: bình định miền Nam, kết thúc chiến tranh vào năm 1955 bằng thương lượng",
      "Bước 1: thương lượng với Chính phủ Việt Nam để ngừng bắn; bước 2: nếu thất bại thì mở cuộc tiến công vào Việt Bắc"
    ],
    "correctIndex": 0,
    "hint": "Nava dự định giữ miền Bắc rồi chuyển lực lượng khi đã bình định miền Trung - Nam.",
    "explanation": "Kế hoạch Nava gồm 2 bước, thực hiện trong 18 tháng: Bước 1 (thu - đông 1953 và xuân 1954): giữ thế phòng ngự chiến lược ở miền Bắc, thực hiện tiến công chiến lược ở miền Trung và miền Nam, bình định các vùng Nam Bộ, Liên khu V; Bước 2 (từ thu - đông 1954): chuyển quân ra Bắc tiến công chiến lược, giành thắng lợi quyết định, kết thúc chiến tranh “trong danh dự”.\nCác phương án khác đảo ngược trật tự hoặc không đúng mục tiêu của kế hoạch."
  },
  {
    "id": "HIST12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Mục tiêu của kế hoạch Nava",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục tiêu của kế hoạch Nava là:",
    "options": [
      "Trong 12 tháng, trao trả độc lập cho Việt Nam theo thỏa thuận Giơnevơ và rút quân khỏi Đông Dương trong hòa bình",
      "Giữ nguyên thế phòng ngự lâu dài, chờ viện trợ Mỹ tăng lên rồi mới tiến công, không đặt mốc thời gian kết thúc chiến tranh",
      "Trong 24 tháng, mở rộng chiến tranh sang Trung Quốc, chiếm lại Việt Bắc và giành lại quyền kiểm soát Đông Dương",
      "Trong 18 tháng, kết thúc chiến tranh Đông Dương bằng một thắng lợi quân sự quyết định để rút lui “trong danh dự”"
    ],
    "correctIndex": 3,
    "hint": "Pháp muốn ngồi vào bàn đàm phán với vị thế của kẻ chiến thắng.",
    "explanation": "Nava hy vọng trong vòng 18 tháng có thể giành thắng lợi quân sự quyết định để tạo thế có lợi trên bàn đàm phán, kết thúc chiến tranh “trong danh dự”. Kế hoạch được Mỹ ủng hộ, tăng viện trợ cho Pháp.\nPháp không có ý định mở rộng chiến tranh sang Trung Quốc, càng không muốn trao độc lập, và cũng không rút quân ngay."
  },
  {
    "id": "HIST12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chủ trương chiến lược Đông - Xuân 1953 - 1954",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chủ trương chiến lược của Bộ Chính trị Trung ương Đảng (9-1953) cho cuộc tiến công Đông - Xuân 1953 - 1954 là gì?",
    "options": [
      "Phòng ngự ở tất cả các hướng, giữ vững căn cứ địa Việt Bắc và chờ viện trợ để phản công vào năm 1955",
      "Tập trung toàn lực tiến công vào Hà Nội và Hải Phòng để giành thắng lợi quyết định trong thời gian ngắn",
      "Tập trung lực lượng tiến công vào các hướng quan trọng về chiến lược mà địch tương đối yếu, buộc chúng phải phân tán lực lượng",
      "Đàm phán với Pháp trước khi đánh, đồng thời tranh thủ sự ủng hộ của Liên Xô và Trung Quốc để làm áp lực ngoại giao và kéo dài thời gian chuẩn bị"
    ],
    "correctIndex": 2,
    "hint": "Nava tập trung lực lượng ở đồng bằng Bắc Bộ; ta buộc địch phải phân tán.",
    "explanation": "Tháng 9-1953, Bộ Chính trị họp, chủ trương: sử dụng bộ đội chủ lực mở các cuộc tiến công vào những hướng quan trọng về chiến lược mà địch tương đối yếu, nhằm buộc chúng phải bị động phân tán lực lượng đối phó, làm phá sản bước đầu kế hoạch Nava, đồng thời tạo điều kiện giải phóng đất đai, tiêu diệt sinh lực địch.\nTa không dồn toàn lực đánh Hà Nội (nơi địch mạnh), không phòng ngự mọi hướng, và không đàm phán trước khi tạo thế mạnh."
  },
  {
    "id": "HIST12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tiến công Tây Bắc và Điện Biên Phủ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc tiến công của ta ở Tây Bắc (cuối 1953) đã buộc Nava phản ứng như thế nào?",
    "options": [
      "Phải tăng cường lực lượng cho Điện Biên Phủ, biến nơi này thành tập đoàn cứ điểm mạnh ở Đông Dương",
      "Rút hết quân khỏi Tây Bắc về cố thủ ở đồng bằng Bắc Bộ, bỏ Điện Biên Phủ cho lực lượng Việt Minh làm chủ hoàn toàn Tây Bắc",
      "Chuyển toàn bộ lực lượng vào Nam Bộ để bảo vệ Sài Gòn và các vùng kinh tế quan trọng ở miền Nam",
      "Đầu hàng quân Việt Minh, đề nghị đàm phán và rút quân khỏi Lai Châu, Sơn La, Nghĩa Lộ"
    ],
    "correctIndex": 0,
    "hint": "Ngày 20-11-1953, Pháp nhảy dù chiếm Điện Biên Phủ.",
    "explanation": "Cuối năm 1953, chủ lực ta tiến lên Tây Bắc, Pháp lo giữ Lai Châu và Thượng Lào nên ngày 20-11-1953 nhảy dù xuống Điện Biên Phủ, sau đó dồn thêm lực lượng, xây dựng Điện Biên Phủ thành tập đoàn cứ điểm mạnh nhất Đông Dương. Điều này đi ngược ý đồ ban đầu của Nava là “giữ thế phòng ngự ở miền Bắc”, buộc Pháp phải phân tán và tạo điều kiện cho trận quyết chiến chiến lược.\nPháp không rút quân, không đầu hàng và không chuyển hết vào Nam Bộ."
  },
  {
    "id": "HIST12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tiến công Trung Lào và Thượng Lào",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc tiến công của liên quân Việt - Lào ở Trung Lào (12-1953) và Thượng Lào (1-1954) đã buộc Pháp làm gì?",
    "options": [
      "Tập trung toàn bộ lực lượng về Hà Nội, bỏ mặc Lào, bảo vệ đồng bằng Bắc Bộ làm căn cứ chính, tạo thế phòng thủ vững chắc để chờ viện trợ tăng thêm từ Mỹ, Anh",
      "Đưa thêm lực lượng tăng cường cho Xênô (Trung Lào) và Luông Phabang, Mường Sài (Thượng Lào), phân tán thêm binh lực",
      "Thương lượng ngừng bắn với liên quân Việt - Lào và công nhận chính phủ kháng chiến Lào",
      "Rút toàn bộ quân khỏi Lào để tập trung lực lượng bảo vệ đồng bằng Bắc Bộ và đường số 4"
    ],
    "correctIndex": 1,
    "hint": "Mỗi cuộc tiến công của ta buộc Pháp phải điều thêm quân tới nơi bị uy hiếp.",
    "explanation": "Cuối 12-1953, liên quân Việt - Lào tiến công Trung Lào, giải phóng Thà Khẹt, uy hiếp Xênô (Xavannakhét); Pháp phải tăng cường quân cho Xênô. Đầu 1954, tiến công Thượng Lào, giải phóng Phongxalì, uy hiếp Luông Phabang; Pháp lại phải tăng quân bảo vệ Luông Phabang và Mường Sài. Binh lực Pháp bị phân tán trên nhiều địa bàn.\nPháp không rút khỏi Lào hay thương lượng ngừng bắn, và cũng không tập trung toàn bộ về Hà Nội."
  },
  {
    "id": "HIST12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tiến công Tây Nguyên 1954",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộc tiến công của ta ở Tây Nguyên (đầu 1954) có tác dụng như thế nào đối với kế hoạch Nava?",
    "options": [
      "Buộc Pháp tập trung hết lực lượng ra Bắc, từ bỏ Tây Nguyên và toàn bộ vùng Liên khu V cho ta",
      "Chấm dứt viện trợ của Mỹ cho Pháp, buộc Pháp phải rút lực lượng khỏi Tây Nguyên và Nam Trung Bộ, đồng thời công nhận quyền tự trị của đồng bào Tây Nguyên",
      "Giải phóng Kon Tum, uy hiếp Plây Cu, buộc Pháp tăng quân và phân tán thêm lực lượng, làm chậm kế hoạch bình định Liên khu V",
      "Giúp Pháp củng cố Tây Nguyên, hoàn thành việc bình định Liên khu V và rảnh tay đưa quân ra Bắc"
    ],
    "correctIndex": 2,
    "hint": "Hãy xét Tây Nguyên trong thế liên hoàn của các chiến trường Đông Dương.",
    "explanation": "Đầu 1954, bộ đội ta mở cuộc tiến công ở Tây Nguyên (Kon Tum, Plây Cu), giải phóng Kon Tum, uy hiếp Plây Cu; địch phải tăng cường quân bảo vệ Plây Cu, kìm hãm kế hoạch tiến công Liên khu V (kế hoạch Átlăng). Nhờ đó binh lực địch càng bị phân tán.\nTa không giúp Pháp củng cố Tây Nguyên; viện trợ Mỹ vẫn tiếp tục; Pháp cũng không thể tập trung hết quân ra Bắc, vì bị uy hiếp trên nhiều hướng."
  },
  {
    "id": "HIST12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kết quả Đông - Xuân 1953 - 1954",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả tổng hợp của các cuộc tiến công chiến lược Đông - Xuân 1953 - 1954 là gì?",
    "options": [
      "Pháp tập trung toàn bộ lực lượng cơ động ở đồng bằng Bắc Bộ, từ bỏ Tây Bắc, Thượng Lào và Tây Nguyên",
      "Pháp đã hoàn thành bước 1 của kế hoạch Nava, chuẩn bị đưa quân ra Bắc tiến công chiến lược thu - đông 1954, mở màn cuộc tiến công quy mô lớn vào căn cứ địa Việt Bắc",
      "Quân Pháp rút khỏi miền Bắc về cố thủ ở Nam Bộ, bỏ lại toàn bộ vùng Tây Bắc và Thượng Lào cho ta",
      "Kế hoạch Nava bước đầu bị phá sản, quân Pháp bị phân tán ở 5 nơi: đồng bằng Bắc Bộ, Điện Biên Phủ, Xênô, Luông Phabang, Plây Cu"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ cụm từ “Pháp bị phân tán ở 5 nơi”.",
    "explanation": "Đông - Xuân 1953-1954, ta liên tục tiến công trên nhiều hướng: Tây Bắc (Lai Châu), Trung Lào, Thượng Lào, Tây Nguyên, Hạ Lào - Đông Campuchia. Pháp buộc phải phân tán binh lực ở 5 nơi: đồng bằng Bắc Bộ, Điện Biên Phủ, Xênô, Luông Phabang và Plây Cu. Kế hoạch Nava bước đầu bị phá sản, ta giành thế chủ động.\nPháp không tập trung toàn bộ lực lượng ở đồng bằng, không hoàn thành bước 1 và cũng chưa rút khỏi miền Bắc."
  },
  {
    "id": "HIST12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vì sao Nava chọn Điện Biên Phủ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao Nava quyết định cho quân nhảy dù chiếm đóng Điện Biên Phủ (20-11-1953)?",
    "options": [
      "Vì Pháp muốn mở đường rút quân qua Điện Biên Phủ sang Lào, chuẩn bị rút về nước trong danh dự",
      "Vì đây là trung tâm kinh tế, chính trị lớn nhất Đông Dương, kiểm soát được sẽ khống chế toàn bộ Tây Bắc, Thượng Lào và cắt đứt hoàn toàn đường tiếp tế từ Trung Quốc sang Việt Bắc",
      "Vì Điện Biên Phủ là nơi Pháp có nhiều thuộc địa và đồn điền nhất, cần bảo vệ nguồn lợi kinh tế lâu dài",
      "Điện Biên Phủ là vị trí chiến lược ở Tây Bắc, gần biên giới Việt - Lào, nhằm ngăn ta tiến lên Thượng Lào, bảo vệ Luông Phabang, thu hút chủ lực ta"
    ],
    "correctIndex": 3,
    "hint": "Điện Biên Phủ là lòng chảo rộng ở vùng Tây Bắc, nằm trên con đường nối Việt Nam với Thượng Lào.",
    "explanation": "Điện Biên Phủ là cánh đồng Mường Thanh lớn thứ hai ở miền Tây Bắc, nằm gần biên giới Việt - Lào, là cửa ngõ đi Thượng Lào. Pháp muốn biến nơi này thành “cái bẫy” thu hút chủ lực của ta để tiêu diệt, đồng thời ngăn quân ta tiến sang Thượng Lào, bảo vệ Luông Phabang, giữ Tây Bắc và thế liên hoàn ở Đông Dương.\nĐiện Biên Phủ không phải trung tâm kinh tế lớn, cũng không phải đường rút quân. Về sau tập đoàn cứ điểm này trở thành “cái bẫy” chính Pháp tự giăng."
  },
  {
    "id": "HIST12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Quyết định mở chiến dịch Điện Biên Phủ",
    "category": "application",
    "difficulty": "hard",
    "question": "Việc Bộ Chính trị quyết định mở chiến dịch Điện Biên Phủ (12-1953 - 1-1954) thể hiện điều gì về nghệ thuật chỉ đạo chiến lược của Đảng?",
    "options": [
      "Chỉ muốn tiêu hao lực lượng địch trong thời gian dài bằng chiến tranh du kích, không nhằm kết thúc chiến tranh bằng trận quyết chiến chiến lược",
      "Tránh giao chiến với địch, giữ gìn lực lượng để chờ kết quả đàm phán ở Hội nghị Giơnevơ",
      "Phục vụ ý đồ của quân đội nước ngoài, chấp nhận để Trung Quốc và Liên Xô chỉ huy trực tiếp chiến dịch",
      "Chủ động nắm thời cơ, chọn đúng nơi địch dồn chủ lực để mở trận quyết chiến chiến lược, tạo bước ngoặt cho kháng chiến"
    ],
    "correctIndex": 3,
    "hint": "Điện Biên Phủ là nơi Nava dồn một lực lượng lớn, tinh nhuệ nhất ở Đông Dương.",
    "explanation": "Khi Pháp tập trung ở Điện Biên Phủ một lực lượng lớn, Bộ Chính trị (12-1953) quyết định mở chiến dịch Điện Biên Phủ nhằm tiêu diệt tập đoàn cứ điểm, giải phóng Tây Bắc, tạo bước ngoặt cho cuộc kháng chiến. Quyết định thể hiện khả năng chọn đúng thời cơ, đúng địa điểm quyết chiến chiến lược, dựa trên sự phân tích tương quan lực lượng và sức mạnh hậu phương.\nĐây không phải là né tránh giao chiến hay tiêu hao kéo dài, và cũng không do bất kỳ lực lượng nước ngoài nào quyết định."
  },
  {
    "id": "HIST12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tập đoàn cứ điểm Điện Biên Phủ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tập đoàn cứ điểm Điện Biên Phủ của Pháp được tổ chức như thế nào?",
    "options": [
      "Chỉ có một sân bay và vài lô cốt nhỏ, do một đại tá Pháp chỉ huy với vài trăm lính dù",
      "Gồm 100 cứ điểm chia thành 5 phân khu, do tướng Nava trực tiếp chỉ huy và có hàng rào điện bao quanh",
      "Gồm 49 cứ điểm chia thành 3 phân khu (Bắc, Trung tâm, Nam), do tướng Đờ Cátxtơri chỉ huy",
      "Gồm 10 cứ điểm tập trung trên một ngọn đồi, do tướng Nava trực tiếp chỉ huy từ Hà Nội, có hệ thống hầm ngầm"
    ],
    "correctIndex": 2,
    "hint": "Pháp coi đây là “pháo đài bất khả xâm phạm” với hệ thống công sự kiên cố.",
    "explanation": "Tập đoàn cứ điểm Điện Biên Phủ gồm 49 cứ điểm tạo thành 3 phân khu: phân khu Bắc (Him Lam, Độc Lập, Bản Kéo), phân khu Trung tâm (có sở chỉ huy của tướng Đờ Cátxtơri và sân bay Mường Thanh) và phân khu Nam (Hồng Cúm). Lực lượng Pháp lên tới trên 16.000 quân, được coi là “pháo đài bất khả xâm phạm”.\nCác phương án còn lại quá nhỏ, sai số cứ điểm hoặc sai người chỉ huy (Nava chỉ huy chung ở Sài Gòn, không trực tiếp chỉ huy ở lòng chảo)."
  },
  {
    "id": "HIST12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Mở màn chiến dịch Điện Biên Phủ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến dịch Điện Biên Phủ bắt đầu bằng trận đánh nào, vào thời gian nào?",
    "options": [
      "Trận đánh sân bay Mường Thanh, ngày 7-5-1954",
      "Trận đánh đồi A1, ngày 30-3-1954",
      "Trận đánh cứ điểm Him Lam, chiều ngày 13-3-1954",
      "Trận đánh Đông Khê, ngày 16-9-1950"
    ],
    "correctIndex": 2,
    "hint": "Đây là cứ điểm ở phía Bắc, mở đầu đợt tiến công thứ nhất.",
    "explanation": "Đúng 17 giờ ngày 13-3-1954, quân ta nổ súng tiến công cứ điểm Him Lam, mở màn chiến dịch Điện Biên Phủ; sau đó chiếm Độc Lập, Bản Kéo, kết thúc đợt 1 (17-3-1954) với việc tiêu diệt phân khu Bắc.\n- Đồi A1 là trận chiến ác liệt của đợt 2 (30-3 đến 26-4-1954).\n- 7-5-1954 là ngày kết thúc chiến dịch.\n- Đông Khê (16-9-1950) mở màn chiến dịch Biên giới."
  },
  {
    "id": "HIST12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Đánh chắc tiến chắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngày 26-1-1954, Đại tướng Võ Nguyên Giáp quyết định thay đổi phương châm tác chiến thành “đánh chắc, tiến chắc” vì lí do chủ yếu nào?",
    "options": [
      "Địch củng cố tập đoàn cứ điểm rất mạnh, nên “đánh nhanh, giải quyết nhanh” không còn bảo đảm thắng lợi",
      "Vì Liên Xô và Trung Quốc yêu cầu thay đổi phương châm để chờ kết quả Hội nghị Giơnevơ, tránh mạo hiểm",
      "Vì quân ta thiếu lương thực, đạn dược và không thể tiến hành chiến dịch kéo dài, nên phải thay đổi cách đánh để rút ngắn thời gian",
      "Vì Pháp xin đình chiến, đề nghị đàm phán nên ta phải chuyển sang phương châm tiến công thận trọng"
    ],
    "correctIndex": 0,
    "hint": "Hãy chú ý tới sự thay đổi của so sánh lực lượng và địa hình ở Điện Biên Phủ.",
    "explanation": "Ban đầu kế hoạch là “đánh nhanh, giải quyết nhanh”, nhưng khi ta tới nơi, Pháp đã tăng viện, củng cố công sự, tập đoàn cứ điểm mạnh, nếu đánh nhanh sẽ chịu tổn thất lớn, khó thắng. Sau khi cân nhắc kĩ, Tổng tư lệnh Võ Nguyên Giáp quyết định chuyển sang “đánh chắc, tiến chắc” (26-1-1954), kéo pháo ra, củng cố hậu cần, chuẩn bị chu đáo.\nKhông phải do thiếu lương thực, Pháp xin đình chiến hay yêu cầu của Liên Xô; đây là quyết định chủ động của Đảng dựa vào phân tích thực tế chiến trường."
  },
  {
    "id": "HIST12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Anh hùng Phan Đình Giót",
    "category": "theory",
    "difficulty": "easy",
    "question": "Anh hùng Phan Đình Giót đã có hành động nổi bật nào trong chiến dịch Điện Biên Phủ?",
    "options": [
      "Cắm cờ “Quyết chiến quyết thắng” trên nóc hầm chỉ huy của tướng Đờ Cátxtơri",
      "Bắt sống tướng Đờ Cátxtơri tại hầm chỉ huy ở Mường Thanh ngày 7-5-1954",
      "Lấy thân mình chèn pháo để cứu pháo khỏi lăn xuống vực ở đồi Độc Lập",
      "Lấy thân mình lấp lỗ châu mai của địch ở cứ điểm Him Lam"
    ],
    "correctIndex": 3,
    "hint": "Hành động diễn ra ngày 13-3-1954, ngày mở màn chiến dịch.",
    "explanation": "Phan Đình Giót là chiến sĩ trong đợt 1 của chiến dịch, trong trận đánh Him Lam (13-3-1954), anh đã lấy thân mình lấp lỗ châu mai của địch, tạo điều kiện cho đồng đội xông lên chiếm cứ điểm; được truy tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân.\nTô Vĩnh Diện lấy thân mình chèn pháo (1-1954) khi kéo pháo vào trận địa; Đờ Cátxtơri bị bắt sống ngày 7-5-1954 trong hầm chỉ huy ở phân khu Trung tâm, không phải do anh Giót."
  },
  {
    "id": "HIST12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Đợt 2 của chiến dịch Điện Biên Phủ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đợt 2 của chiến dịch Điện Biên Phủ (30-3 đến 26-4-1954) có đặc điểm gì?",
    "options": [
      "Ta tạm ngừng chiến đấu để chờ kết quả đàm phán ở Hội nghị Giơnevơ và củng cố lực lượng",
      "Ta đồng loạt tiến công các cứ điểm phía Đông phân khu Trung tâm (đồi A1, C1, D1, E1), cuộc chiến ác liệt, giành giật từng tấc đất",
      "Ta chiếm ngay sở chỉ huy của địch ở phân khu Trung tâm trước khi quân địch kịp củng cố lại tuyến phòng thủ, chỉ trong vòng một ngày đêm, nhờ pháo binh và xe tăng hỗ trợ",
      "Ta chiến đấu yểm trợ cho việc rút quân an toàn của chủ lực khỏi lòng chảo Điện Biên Phủ về Việt Bắc"
    ],
    "correctIndex": 1,
    "hint": "Đồi A1 là cứ điểm quan trọng nhất của phân khu Trung tâm.",
    "explanation": "Đợt 2 diễn ra từ 30-3 đến 26-4-1954: ta đồng loạt tiến công vào các cứ điểm phía Đông phân khu Trung tâm (đồi A1, C1, D1, E1), cuộc chiến diễn ra rất ác liệt, đặc biệt ở đồi A1 kéo dài hơn một tháng; ta siết chặt vòng vây, khống chế sân bay Mường Thanh, đẩy địch vào thế quẫn bách.\nTa không chiếm ngay sở chỉ huy (phải đến 7-5), không tạm ngừng hay rút quân; đây là giai đoạn then chốt của chiến dịch."
  },
  {
    "id": "HIST12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Kết thúc chiến dịch Điện Biên Phủ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến dịch Điện Biên Phủ kết thúc vào thời điểm nào, với sự kiện nào?",
    "options": [
      "30-3-1954, ta mở đợt 2 và chiếm được toàn bộ phân khu Trung tâm của địch",
      "17 giờ ngày 13-3-1954, ta nổ súng mở màn tiến công vào cứ điểm Him Lam và Độc Lập",
      "17 giờ 30 ngày 7-5-1954, tướng Đờ Cátxtơri cùng toàn bộ ban tham mưu bị bắt",
      "21-7-1954, ký Hiệp định Giơnevơ chấm dứt chiến tranh, Pháp rút quân khỏi miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Cờ quyết chiến quyết thắng tung bay trên nóc hầm Đờ Cátxtơri.",
    "explanation": "Chiều ngày 7-5-1954, quân ta tiến công vào sở chỉ huy của địch; lúc 17 giờ 30 phút, tướng Đờ Cátxtơri cùng toàn bộ Bộ tham mưu tập đoàn cứ điểm bị bắt sống, Điện Biên Phủ hoàn toàn thất thủ. Ta loại khỏi vòng chiến đấu hơn 16.200 tên địch, bắn rơi 62 máy bay.\nCác mốc 13-3-1954 và 30-3-1954 là thời điểm bắt đầu đợt 1 và đợt 2; 21-7-1954 là ngày ký Hiệp định Giơnevơ."
  },
  {
    "id": "HIST12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa của chiến thắng Điện Biên Phủ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa quan trọng nhất của chiến thắng Điện Biên Phủ (1954) là gì?",
    "options": [
      "Buộc Mỹ rút khỏi Đông Dương và chấm dứt viện trợ cho Pháp, kết thúc sự can thiệp của Mỹ",
      "Đập tan kế hoạch Nava, làm phá sản ý chí xâm lược của Pháp, tạo điều kiện cho đàm phán Giơnevơ, cổ vũ phong trào giải phóng dân tộc",
      "Chấm dứt hoàn toàn sự hiện diện của quân đội nước ngoài ở Việt Nam và mở ra thời kì xây dựng chủ nghĩa xã hội trên cả nước, đồng thời kết thúc hoàn toàn mọi sự can thiệp của các nước lớn",
      "Hoàn thành thống nhất đất nước, chấm dứt sự chia cắt hai miền Nam - Bắc và kết thúc chiến tranh"
    ],
    "correctIndex": 1,
    "hint": "Hãy gắn thắng lợi quân sự với kết quả ngoại giao tại Giơnevơ.",
    "explanation": "Thắng lợi Điện Biên Phủ đập tan hoàn toàn kế hoạch Nava, làm lung lay ý chí xâm lược của thực dân Pháp, tạo điều kiện thuận lợi cho cuộc đấu tranh ngoại giao tại Hội nghị Giơnevơ; đồng thời cổ vũ mạnh mẽ phong trào giải phóng dân tộc ở châu Á, châu Phi, Mỹ Latinh.\nĐất nước chưa thống nhất (phải đến 1975); Mỹ chưa rút khỏi Đông Dương (mà còn can thiệp sâu hơn); quân đội nước ngoài chưa hoàn toàn rời khỏi Việt Nam (Pháp rút dần sau Giơnevơ, Mỹ can thiệp)."
  },
  {
    "id": "HIST12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thời gian ký Hiệp định Giơnevơ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hiệp định Giơnevơ về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương được ký kết vào ngày nào?",
    "options": [
      "8-5-1954",
      "21-7-1954",
      "7-5-1954",
      "27-1-1973"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị khai mạc ngày 26-4-1954 và bàn về Đông Dương từ ngày 8-5-1954.",
    "explanation": "Hội nghị Giơnevơ khai mạc ngày 26-4-1954 và bắt đầu bàn về Đông Dương từ 8-5-1954 (một ngày sau chiến thắng Điện Biên Phủ); sau hơn 70 ngày thương lượng căng thẳng, các nước ký Hiệp định vào đêm 20 rạng sáng 21-7-1954, chấm dứt chiến tranh ở Đông Dương.\n- 7-5-1954: chiến thắng Điện Biên Phủ.\n- 27-1-1973: ký Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.\nCần phân biệt hai hiệp định này."
  },
  {
    "id": "HIST12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nội dung Hiệp định Giơnevơ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nội dung nào dưới đây thuộc Hiệp định Giơnevơ về Đông Dương (1954)?",
    "options": [
      "Mỹ công nhận miền Nam là quốc gia độc lập, có chính phủ và quân đội riêng, ngăn cách bởi vĩ tuyến 17",
      "Việt Nam chia thành hai quốc gia vĩnh viễn, miền Nam thuộc ảnh hưởng Mỹ và miền Bắc thuộc ảnh hưởng Liên Xô, không tổ chức tổng tuyển cử, các lực lượng quân sự hai bên đóng yên tại chỗ",
      "Các nước tôn trọng độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia; vĩ tuyến 17 là giới tuyến quân sự tạm thời; tổng tuyển cử vào 7-1956",
      "Quân đội Pháp tiếp tục đóng ở miền Bắc trong hai năm và được phép giữ lại các căn cứ quân sự chiến lược"
    ],
    "correctIndex": 2,
    "hint": "Sông Bến Hải là giới tuyến quân sự tạm thời, không phải biên giới quốc gia.",
    "explanation": "Hiệp định Giơnevơ (21-7-1954) quy định: các nước tham dự cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia; ngừng bắn, tập kết quân đội hai bên ở hai miền Bắc - Nam lấy vĩ tuyến 17 (sông Bến Hải) làm giới tuyến quân sự tạm thời; cấm đưa quân đội, vũ khí nước ngoài vào; tổng tuyển cử tự do thống nhất Việt Nam vào tháng 7-1956; Ủy ban quốc tế (Ấn Độ, Ba Lan, Canada) giám sát.\nMỹ không kí văn bản, quân Pháp phải rút khỏi miền Bắc, Việt Nam chỉ tạm thời bị chia cắt."
  },
  {
    "id": "HIST12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa và hạn chế của Hiệp định Giơnevơ",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhận xét nào sau đây về Hiệp định Giơnevơ (1954) là đúng?",
    "options": [
      "Không có ý nghĩa pháp lí quốc tế vì Mỹ và chính quyền Bảo Đại không kí, nên không ràng buộc các bên tham gia hội nghị",
      "Là thất bại của ta vì phải chia cắt đất nước, chứng tỏ ta chưa đủ sức giành thắng lợi hoàn toàn trên chiến trường",
      "Là văn bản pháp lí quốc tế công nhận các quyền dân tộc cơ bản của Việt Nam, chấm dứt chiến tranh, giải phóng miền Bắc, nhưng đất nước còn tạm thời bị chia cắt",
      "Là thắng lợi hoàn toàn, chấm dứt mọi âm mưu xâm lược của đế quốc và mở ra thời kì thống nhất đất nước ngay lập tức, buộc Mỹ phải rút khỏi toàn bộ Đông Dương và công nhận chính phủ Việt Nam Dân chủ Cộng hòa là đại diện duy nhất"
    ],
    "correctIndex": 2,
    "hint": "Hãy xem xét cả mặt thắng lợi lẫn hạn chế của kết quả đàm phán.",
    "explanation": "Hiệp định Giơnevơ công nhận độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia; chấm dứt chiến tranh, miền Bắc hoàn toàn giải phóng. Tuy nhiên do tương quan lực lượng và sự thỏa hiệp của các nước lớn, đất nước tạm thời bị chia cắt ở vĩ tuyến 17; Mỹ không kí, tìm cách thay chân Pháp can thiệp ở miền Nam.\nNhận định “thắng lợi hoàn toàn” hoặc “thất bại” đều phiến diện; Hiệp định có giá trị pháp lí quốc tế quan trọng."
  },
  {
    "id": "HIST12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đại hội III của Đảng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9-1960) xác định nhiệm vụ chiến lược nào của cách mạng Việt Nam?",
    "options": [
      "Chỉ tập trung xây dựng chủ nghĩa xã hội ở miền Bắc, chưa đặt vấn đề giải phóng miền Nam trong giai đoạn này, chờ kết quả tổng tuyển cử thống nhất đất nước",
      "Xây dựng chủ nghĩa xã hội ở miền Bắc, đồng thời giải phóng miền Nam, thực hiện hòa bình thống nhất đất nước",
      "Chỉ tập trung giải phóng miền Nam bằng con đường quân sự, tạm gác nhiệm vụ xây dựng miền Bắc",
      "Tiến hành công nghiệp hóa xã hội chủ nghĩa trên cả nước ngay lập tức, thống nhất hai miền về kinh tế"
    ],
    "correctIndex": 1,
    "hint": "Hai nhiệm vụ chiến lược ở hai miền có quan hệ mật thiết với nhau.",
    "explanation": "Đại hội III (5 đến 10-9-1960, Hà Nội) xác định: cách mạng Việt Nam có hai nhiệm vụ chiến lược: cách mạng XHCN ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam, cùng mục tiêu hòa bình thống nhất Tổ quốc; thông qua kế hoạch 5 năm lần thứ nhất (1961-1965); bầu Hồ Chí Minh là Chủ tịch Đảng, Lê Duẩn làm Bí thư thứ nhất.\nCác phương án khác phiến diện, không phản ánh đúng quan hệ biện chứng giữa hai miền."
  },
  {
    "id": "HIST12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải phóng thủ đô Hà Nội",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngày 10-10-1954 có sự kiện gì quan trọng?",
    "options": [
      "Bộ đội ta tiếp quản thủ đô Hà Nội",
      "Mở đầu phong trào Đồng khởi ở Bến Tre",
      "Ký Hiệp định Giơnevơ về Đông Dương tại Thụy Sĩ",
      "Giải phóng Hải Phòng, quân Pháp rút khỏi cảng cuối cùng"
    ],
    "correctIndex": 0,
    "hint": "Sau Hiệp định Giơnevơ, quân Pháp rút dần khỏi miền Bắc.",
    "explanation": "Theo Hiệp định Giơnevơ, quân Pháp rút khỏi miền Bắc; ngày 10-10-1954, bộ đội ta tiếp quản thủ đô Hà Nội trong niềm vui của nhân dân. Đến giữa tháng 5-1955, quân Pháp rút khỏi Hải Phòng và đảo Cát Bà, miền Bắc hoàn toàn giải phóng.\nHiệp định Giơnevơ ký ngày 21-7-1954; Đồng khởi Bến Tre là 17-1-1960. Sự kiện tiếp quản Thủ đô đánh dấu bước ngoặt: miền Bắc bước vào thời kì khôi phục kinh tế, tiến lên xây dựng chủ nghĩa xã hội."
  },
  {
    "id": "HIST12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khôi phục kinh tế 1954 - 1957 ở miền Bắc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhiệm vụ trung tâm của miền Bắc trong giai đoạn 1954 - 1957 là gì?",
    "options": [
      "Hoàn thành cải cách ruộng đất, khôi phục kinh tế, hàn gắn vết thương chiến tranh",
      "Công nghiệp hóa xã hội chủ nghĩa trên cả nước, ưu tiên phát triển công nghiệp nặng",
      "Thực hiện kế hoạch 5 năm lần thứ nhất nhằm xây dựng cơ sở vật chất - kĩ thuật của chủ nghĩa xã hội",
      "Hoàn thành cải tạo xã hội chủ nghĩa đối với nông nghiệp, thủ công nghiệp và công thương nghiệp tư bản tư doanh"
    ],
    "correctIndex": 0,
    "hint": "Giai đoạn này tập trung giải quyết hậu quả của chiến tranh và đưa nông dân có ruộng đất.",
    "explanation": "Giai đoạn 1954-1957: miền Bắc hoàn thành cải cách ruộng đất (có sai lầm được sửa chữa), khôi phục kinh tế (sản xuất nông nghiệp, công nghiệp, thủ công nghiệp, giao thông), hàn gắn vết thương chiến tranh, ổn định đời sống. Giai đoạn 1958-1960 là cải tạo XHCN (hợp tác hóa nông nghiệp, cải tạo công thương nghiệp tư bản tư doanh) và phát triển văn hóa. Từ 1961 là kế hoạch 5 năm lần thứ nhất (1961-1965).\nCông nghiệp hóa trên cả nước chỉ có sau thống nhất đất nước."
  },
  {
    "id": "HIST12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị quyết 15 (1-1959)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nghị quyết Hội nghị Trung ương lần thứ 15 (1-1959) xác định con đường cách mạng cơ bản ở miền Nam là gì?",
    "options": [
      "Chờ tổng tuyển cử năm 1956 thống nhất đất nước, đồng thời xây dựng lực lượng ở miền Bắc, tạm gác đấu tranh ở miền Nam",
      "Chỉ dùng đấu tranh hòa bình, nghị trường, đòi tổng tuyển cử và thực hiện Hiệp định Giơnevơ, tránh dùng vũ lực",
      "Chỉ dùng đấu tranh vũ trang, tiến hành chiến tranh du kích kéo dài, không kết hợp đấu tranh chính trị của quần chúng ở các đô thị và nông thôn, chờ viện trợ quân sự lớn từ miền Bắc",
      "Khởi nghĩa giành chính quyền về tay nhân dân, bằng lực lượng chính trị của quần chúng là chủ yếu, kết hợp lực lượng vũ trang tùy tình hình"
    ],
    "correctIndex": 3,
    "hint": "Nghị quyết ra đời khi Mỹ - Diệm thi hành Luật 10/59, đàn áp cách mạng khốc liệt.",
    "explanation": "Hội nghị Trung ương lần thứ 15 (1-1959) xác định: con đường cơ bản của cách mạng miền Nam là khởi nghĩa giành chính quyền về tay nhân dân, bằng lực lượng chính trị của quần chúng là chủ yếu, kết hợp với lực lượng vũ trang tùy tình hình cụ thể; đây là cơ sở cho phong trào Đồng khởi.\nChỉ dùng đấu tranh hòa bình hoặc chỉ dùng vũ trang đều chưa đúng; tổng tuyển cử 1956 không diễn ra vì Mỹ - Diệm phá hoại."
  },
  {
    "id": "HIST12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Luật 10/59",
    "category": "theory",
    "difficulty": "medium",
    "question": "Luật 10/59 do chính quyền Ngô Đình Diệm ban hành (6-5-1959) có nội dung chủ yếu gì?",
    "options": [
      "Thực hiện cải cách ruộng đất, chia ruộng cho nông dân nghèo và hạn chế mức sở hữu của địa chủ ở miền Nam",
      "Lê máy chém khắp miền Nam, đặt cộng sản và những người yêu nước ngoài vòng pháp luật, xử tử hình hoặc tù chung thân",
      "Thương lượng với lực lượng yêu nước để tổ chức tổng tuyển cử, hòa hợp dân tộc",
      "Cho phép hoạt động chính trị tự do, thả tù chính trị và thừa nhận quyền tham gia chính quyền của các đảng đối lập, như quy định ở Hiệp định Giơnevơ"
    ],
    "correctIndex": 1,
    "hint": "Đây là đạo luật phát xít hóa chính quyền miền Nam, “tố cộng, diệt cộng”.",
    "explanation": "Ngày 6-5-1959, Ngô Đình Diệm ban hành Luật 10/59, đặt cộng sản ngoài vòng pháp luật, lê máy chém khắp miền Nam, xử tử hoặc tù chung thân những người bị buộc tội “chống chính phủ”. Đây là biểu hiện của chính sách “tố cộng, diệt cộng”, khiến phong trào cách mạng miền Nam bị đàn áp nặng nề.\nChính quyền Diệm không cho tự do chính trị, không cải cách ruộng đất thực sự, và không thương lượng với Mặt trận (Mặt trận chưa thành lập năm 1959)."
  },
  {
    "id": "HIST12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đồng khởi Bến Tre",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phong trào “Đồng khởi” bùng nổ và lan rộng từ cuộc nổi dậy nào?",
    "options": [
      "Khởi nghĩa Hương Khê ở Hà Tĩnh, do Phan Đình Phùng lãnh đạo cuối thế kỉ XIX",
      "Khởi nghĩa Bắc Sơn ở Lạng Sơn, ngày 27-9-1940, do Đảng lãnh đạo",
      "Khởi nghĩa Yên Bái ở Bắc Kỳ, ngày 9-2-1930, do Quốc dân đảng lãnh đạo",
      "Cuộc nổi dậy ở Mỏ Cày (Bến Tre), ngày 17-1-1960"
    ],
    "correctIndex": 3,
    "hint": "Cuộc nổi dậy bắt đầu ở ba xã Định Thủy, Phước Hiệp, Bình Khánh.",
    "explanation": "Từ khởi nghĩa Trà Bồng (8-1959) và Tây Nguyên, phong trào bùng lên mạnh nhất ở Bến Tre. Ngày 17-1-1960, nhân dân huyện Mỏ Cày (Bến Tre) nổi dậy ở ba xã Định Thủy, Phước Hiệp, Bình Khánh, phá vỡ từng mảng chính quyền, rồi lan ra toàn tỉnh và khắp Nam Bộ, Tây Nguyên, Trung Trung Bộ, tạo thành phong trào “Đồng khởi”.\nBắc Sơn (1940), Yên Bái (1930) và Hương Khê (cuối thế kỉ XIX) là các cuộc khởi nghĩa thuộc giai đoạn khác."
  },
  {
    "id": "HIST12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mặt trận Dân tộc giải phóng miền Nam Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt trận Dân tộc giải phóng miền Nam Việt Nam được thành lập vào ngày nào?",
    "options": [
      "20-12-1960",
      "15-2-1961",
      "20-7-1954",
      "8-8-1967"
    ],
    "correctIndex": 0,
    "hint": "Mặt trận ra đời ngay sau phong trào Đồng khởi, ở xã Tân Lập (Tây Ninh).",
    "explanation": "Ngày 20-12-1960, tại xã Tân Lập (Tân Biên, Tây Ninh), Mặt trận Dân tộc giải phóng miền Nam Việt Nam được thành lập, tập hợp mọi lực lượng yêu nước, đấu tranh chống Mỹ - Diệm, giải phóng miền Nam, hòa bình thống nhất đất nước; năm 1962 luật sư Nguyễn Hữu Thọ được bầu làm Chủ tịch.\n- 20-7-1954: ngày ký Hiệp định Giơnevơ (đêm 20 rạng 21-7).\n- 15-2-1961: Quân giải phóng miền Nam Việt Nam thành lập.\n- 8-8-1967: ngày thành lập ASEAN."
  },
  {
    "id": "HIST12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa phong trào Đồng khởi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa quan trọng nhất của phong trào Đồng khởi (1959 - 1960) là gì?",
    "options": [
      "Buộc Mỹ ngừng ném bom miền Bắc, kí hiệp định đình chiến và thừa nhận Mặt trận Dân tộc giải phóng",
      "Giáng đòn nặng vào chính sách thực dân mới của Mỹ; cách mạng miền Nam chuyển từ thế giữ gìn lực lượng sang thế tiến công",
      "Giải phóng hoàn toàn miền Nam, đánh đuổi quân Mỹ và lật đổ chính quyền Sài Gòn trên phạm vi cả nước",
      "Chấm dứt sự có mặt của quân đội Mỹ ở Việt Nam, mở ra thời kì hòa bình và xây dựng chủ nghĩa xã hội cả nước, đồng thời làm phá sản hoàn toàn chiến lược toàn cầu của Mỹ"
    ],
    "correctIndex": 1,
    "hint": "Sau Đồng khởi, Mặt trận Dân tộc giải phóng và Quân giải phóng ra đời.",
    "explanation": "Phong trào Đồng khởi phá vỡ từng mảng lớn chính quyền địch ở nông thôn, giáng đòn nặng nề vào chính sách thực dân mới của Mỹ ở miền Nam, đưa cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công; dẫn đến sự ra đời của Mặt trận Dân tộc giải phóng (12-1960) và Quân giải phóng (2-1961).\nMiền Nam chỉ được giải phóng hoàn toàn năm 1975; chiến tranh phá hoại miền Bắc bắt đầu từ 1964-1965; quân Mỹ chưa trực tiếp tham chiến thời điểm đó."
  },
  {
    "id": "HIST12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đường Trường Sơn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngày 19-5-1959, Trung ương Đảng quyết định thành lập Đoàn 559 nhằm mục đích gì?",
    "options": [
      "Xây dựng khu công nghiệp ở miền Bắc để cung cấp máy móc, thiết bị cho nông nghiệp",
      "Tổ chức thực hiện cải cách ruộng đất ở các tỉnh miền núi phía Bắc và Tây Bắc",
      "Mở đường vận tải chiến lược Trường Sơn để chi viện cho cách mạng miền Nam",
      "Bảo vệ biên giới Việt - Trung và vùng biển Quảng Ninh trước sự đe dọa của quân Mỹ"
    ],
    "correctIndex": 2,
    "hint": "Đây là mốc khởi đầu của đường Hồ Chí Minh trên bộ.",
    "explanation": "Ngày 19-5-1959 (nhân dịp sinh nhật Bác), Đoàn 559 được thành lập để mở đường vận tải qua Trường Sơn, chuyển người và vật chất vào chi viện cho miền Nam; sau đó có thêm Đoàn 759 vận chuyển theo đường biển (23-10-1961). Đường Hồ Chí Minh là con đường huyết mạch nối hậu phương lớn miền Bắc với tiền tuyến lớn miền Nam.\nCác phương án còn lại không liên quan nhiệm vụ của Đoàn 559."
  },
  {
    "id": "HIST12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mục đích can thiệp của Mỹ vào miền Nam",
    "category": "application",
    "difficulty": "hard",
    "question": "Sau Hiệp định Giơnevơ, vì sao Mỹ thay chân Pháp ở miền Nam Việt Nam?",
    "options": [
      "Vì Pháp yêu cầu Mỹ thay chân để Pháp rút lui an toàn, đổi lại Mỹ được hưởng toàn bộ tài nguyên thuộc địa cũ của Pháp ở Đông Dương, theo một hiệp ước bí mật",
      "Nhằm biến miền Nam thành thuộc địa kiểu mới, căn cứ quân sự của Mỹ, tiền đồn ngăn chặn chủ nghĩa xã hội ở Đông Nam Á",
      "Vì Mỹ muốn giúp Việt Nam thống nhất đất nước bằng tổng tuyển cử và xây dựng nền kinh tế độc lập",
      "Vì Mỹ muốn rút khỏi Đông Dương nên giao lại quyền kiểm soát cho chính quyền Bảo Đại tự quản lí"
    ],
    "correctIndex": 1,
    "hint": "Hãy gắn với chiến lược toàn cầu chống cộng của Mỹ và thuyết domino.",
    "explanation": "Mỹ có chiến lược toàn cầu chống cộng, coi miền Nam Việt Nam là mắt xích quan trọng để ngăn chặn sự lan rộng của CNXH ở Đông Nam Á (thuyết domino). Vì vậy, sau 1954, Mỹ thay chân Pháp, dựng chính quyền Ngô Đình Diệm, viện trợ kinh tế - quân sự, xây dựng căn cứ quân sự, biến miền Nam thành thuộc địa kiểu mới.\nMỹ không muốn giúp thống nhất đất nước hay rút khỏi Đông Dương; Pháp không yêu cầu Mỹ rút mà dần mất ảnh hưởng."
  },
  {
    "id": "HIST12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm Chiến tranh đặc biệt",
    "category": "theory",
    "difficulty": "easy",
    "question": "“Chiến tranh đặc biệt” (1961 - 1965) của Mỹ ở miền Nam Việt Nam là hình thức chiến tranh nào?",
    "options": [
      "Chiến tranh thông thường giữa hai nhà nước có chủ quyền, dùng quân chính quy và vũ khí hạt nhân chiến thuật, có tuyên chiến chính thức giữa hai nhà nước",
      "Chiến tranh do quân đội Mỹ trực tiếp chiến đấu là chủ yếu, quân đội Sài Gòn chỉ đóng vai trò hỗ trợ",
      "Chiến tranh xâm lược thực dân mới, dùng quân đội Sài Gòn là chủ yếu, do cố vấn Mỹ chỉ huy, bằng vũ khí, trang bị của Mỹ",
      "Chiến tranh do quân đội các nước đồng minh của Mỹ làm nòng cốt, quân Mỹ chỉ làm nhiệm vụ cố vấn"
    ],
    "correctIndex": 2,
    "hint": "Chữ “đặc biệt” chỉ vai trò của quân đội Sài Gòn dưới sự cố vấn Mỹ.",
    "explanation": "Chiến tranh đặc biệt là hình thức chiến tranh xâm lược thực dân mới của Mỹ, sử dụng quân đội Sài Gòn là chủ yếu, dưới sự chỉ huy của hệ thống cố vấn Mỹ, dựa vào vũ khí, phương tiện kĩ thuật và viện trợ của Mỹ nhằm chống lại cách mạng miền Nam.\nChiến tranh cục bộ (1965-1968) mới là chiến tranh do quân Mỹ và quân đồng minh trực tiếp tham chiến là chủ yếu; Việt Nam hóa chiến tranh (1969-1973) dùng người Việt đánh người Việt với sự yểm trợ của Mỹ."
  },
  {
    "id": "HIST12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Kế hoạch Xtalây - Taylo",
    "category": "theory",
    "difficulty": "medium",
    "question": "Kế hoạch Xtalây - Taylo (1961) được Mỹ đề ra với mục tiêu gì?",
    "options": [
      "Đánh chiếm miền Bắc trong 2 năm",
      "Bình định miền Nam trong vòng 18 tháng",
      "Giữ nguyên hiện trạng ở miền Nam",
      "Rút cố vấn Mỹ khỏi miền Nam"
    ],
    "correctIndex": 1,
    "hint": "Kế hoạch tập trung vào “bình định” bằng ấp chiến lược.",
    "explanation": "Kế hoạch Xtalây - Taylo (1961) nhằm bình định miền Nam Việt Nam trong vòng 18 tháng, bằng việc tăng cường quân đội Sài Gòn, lập ấp chiến lược, dồn dân, dùng trực thăng vận, thiết xa vận để tiêu diệt lực lượng cách mạng. Mỹ thành lập Bộ chỉ huy quân sự Mỹ ở Sài Gòn (MACV) vào 8-2-1962 để thực hiện kế hoạch.\nMỹ không tấn công miền Bắc trong chiến tranh đặc biệt (đến 1964-1965 mới mở rộng), cũng không giữ nguyên hiện trạng hay rút cố vấn."
  },
  {
    "id": "HIST12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Ấp chiến lược",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chủ yếu của việc lập “ấp chiến lược” của Mỹ - Diệm là gì?",
    "options": [
      "Dồn dân, tách dân khỏi lực lượng cách mạng, “tát nước bắt cá”, kiểm soát nông thôn",
      "Cải thiện đời sống nông dân, chia ruộng đất cho dân nghèo theo chính sách “người cày có ruộng”",
      "Phát triển kinh tế nông thôn, cải thiện giao thông và thủy lợi, nâng cao đời sống người dân",
      "Xây dựng khu công nghiệp và các cơ sở sản xuất hàng tiêu dùng ở vùng nông thôn Nam Bộ"
    ],
    "correctIndex": 0,
    "hint": "Ấp chiến lược là “xương sống” của chiến tranh đặc biệt.",
    "explanation": "Ấp chiến lược là biện pháp then chốt của Chiến tranh đặc biệt: dồn dân vào các khu rào kín, kiểm soát chặt chẽ nhằm tách dân khỏi lực lượng cách mạng (“tát nước bắt cá”), cô lập, tiêu diệt Quân giải phóng. Nhân dân miền Nam đã nổi dậy phá ấp chiến lược bằng đấu tranh chính trị và vũ trang, nhiều nơi giành lại quyền làm chủ.\nÝ đồ không phải để phát triển kinh tế, cải thiện đời sống hay xây dựng khu công nghiệp."
  },
  {
    "id": "HIST12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Chiến thắng Ấp Bắc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chiến thắng Ấp Bắc (Mỹ Tho, 2-1-1963) có ý nghĩa như thế nào?",
    "options": [
      "Chấm dứt Chiến tranh đặc biệt, buộc Mỹ chuyển sang chiến lược Chiến tranh cục bộ bằng lực lượng quân Mỹ trực tiếp",
      "Giải phóng hoàn toàn thị xã Mỹ Tho và toàn bộ tỉnh Định Tường, chấm dứt sự kiểm soát của chính quyền Sài Gòn và làm sụp đổ toàn bộ hệ thống ấp chiến lược ở Nam Bộ",
      "Buộc Mỹ rút quân khỏi miền Nam và tuyên bố ngừng ném bom, thừa nhận thất bại của chiến lược Chiến tranh đặc biệt",
      "Mở ra phong trào “thi đua Ấp Bắc, giết giặc lập công”, chứng tỏ ta có thể đánh bại chiến thuật “trực thăng vận”, “thiết xa vận” của Mỹ - Ngụy"
    ],
    "correctIndex": 3,
    "hint": "Đây là trận thắng đầu tiên của quân dân miền Nam trước chiến thuật mới của Mỹ.",
    "explanation": "Ngày 2-1-1963, quân dân ta ở Ấp Bắc (Tân Phú, Cai Lậy, Mỹ Tho) đánh bại cuộc càn quét của quân Sài Gòn có cố vấn Mỹ, với hơn 2.000 quân, nhiều trực thăng, xe bọc thép M113; ta loại khỏi vòng chiến đấu hàng trăm tên, bắn rơi nhiều máy bay trực thăng. Chiến thắng chứng minh cách đánh “trực thăng vận”, “thiết xa vận” có thể bị đánh bại, mở ra phong trào “Thi đua Ấp Bắc, giết giặc lập công”.\nTrận Ấp Bắc chưa giải phóng Mỹ Tho, không buộc Mỹ rút quân hay chấm dứt Chiến tranh đặc biệt."
  },
  {
    "id": "HIST12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Đảo chính Ngô Đình Diệm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cuộc đảo chính lật đổ Ngô Đình Diệm (1-11-1963) phản ánh điều gì?",
    "options": [
      "Thắng lợi của quân đội Mỹ, vì quân đội Mỹ đã giành thắng lợi hoàn toàn trên chiến trường nên giao lại cho Dương Văn Minh toàn quyền điều hành chiến tranh",
      "Chiến thắng quân sự quyết định của Mặt trận Dân tộc giải phóng, buộc Mỹ phải thay Diệm bằng chính phủ mới thân Mỹ",
      "Sự khủng hoảng chính trị - xã hội sâu sắc của chính quyền Sài Gòn trước phong trào đấu tranh của nhân dân; Mỹ thay Diệm để cứu vãn tình thế",
      "Sự thống nhất cao trong nội bộ chính quyền Sài Gòn và sự ủng hộ rộng rãi của nhân dân miền Nam"
    ],
    "correctIndex": 2,
    "hint": "Phong trào Phật giáo và phong trào đô thị 1963 làm chính quyền Diệm suy yếu.",
    "explanation": "Năm 1963, phong trào đấu tranh của tăng ni, Phật tử, học sinh, sinh viên, nhân dân đô thị phát triển; chính quyền Diệm mất dần uy tín. Mỹ ủng hộ nhóm tướng lĩnh làm cuộc đảo chính lật đổ và giết hại anh em Diệm - Nhu (1-11-1963) hòng cứu vãn tình thế, nhưng chính quyền Sài Gòn càng rối loạn, hết đảo chính này đến đảo chính khác.\nĐây không phải chiến thắng quân sự của Mỹ, không phản ánh sự thống nhất nội bộ, và cũng không phải thắng lợi trực tiếp của Mặt trận."
  },
  {
    "id": "HIST12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Chiến thắng Bình Giã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chiến thắng Bình Giã (Bà Rịa, 12-1964 đến 1-1965) có ý nghĩa gì?",
    "options": [
      "Chứng tỏ Quân giải phóng đủ sức đánh bại quân chủ lực Sài Gòn trong những trận lớn, góp phần làm phá sản “Chiến tranh đặc biệt”",
      "Là trận đánh đầu tiên của quân Mỹ trực tiếp tham chiến ở Việt Nam, mở màn chiến lược Chiến tranh cục bộ",
      "Kết thúc chiến tranh ở miền Nam và buộc chính quyền Sài Gòn phải đàm phán với Mặt trận Dân tộc giải phóng, lập chính phủ liên hiệp ba thành phần",
      "Giải phóng thành phố Sài Gòn và toàn bộ miền Đông Nam Bộ, buộc quân đội Mỹ phải rút lui khỏi Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Ta đánh vào chủ lực quân Sài Gòn, loại khỏi vòng chiến nhiều tiểu đoàn.",
    "explanation": "Từ cuối tháng 12-1964, Quân giải phóng mở chiến dịch Bình Giã (Bà Rịa), tiêu diệt gọn nhiều tiểu đoàn bảo an, thủy quân lục chiến, biệt động quân của Sài Gòn, thể hiện khả năng đánh trận lớn, mở đầu thời kì ta có thể đánh bại quân chủ lực của địch. Sau đó, các thắng lợi ở An Lão, Ba Gia (5-1965), Đồng Xoài (6-1965) làm phá sản về cơ bản chiến lược Chiến tranh đặc biệt.\nĐây không phải trận đầu tiên của quân Mỹ (Mỹ đổ bộ Đà Nẵng 3-1965), không kết thúc chiến tranh hay giải phóng Sài Gòn (1975)."
  },
  {
    "id": "HIST12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Quân giải phóng miền Nam Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quân giải phóng miền Nam Việt Nam được thành lập vào ngày nào, trên cơ sở nào?",
    "options": [
      "Ngày 19-5-1959, từ Đoàn 559",
      "Ngày 20-12-1960, thống nhất các tổ chức chính trị ở miền Nam",
      "Ngày 22-12-1944, từ Đội Việt Nam tuyên truyền giải phóng quân",
      "Ngày 15-2-1961, thống nhất các lực lượng vũ trang cách mạng ở miền Nam"
    ],
    "correctIndex": 3,
    "hint": "Quân giải phóng ra đời sau Mặt trận Dân tộc giải phóng khoảng hai tháng.",
    "explanation": "Ngày 15-2-1961, các lực lượng vũ trang cách mạng ở miền Nam (các đội du kích, bộ đội địa phương, chủ lực) được thống nhất thành Quân giải phóng miền Nam Việt Nam, đặt dưới sự lãnh đạo của Đảng, là lực lượng vũ trang của Mặt trận Dân tộc giải phóng, có nhiệm vụ đánh bại chiến lược Chiến tranh đặc biệt.\n- 20-12-1960: thành lập Mặt trận Dân tộc giải phóng.\n- 22-12-1944: thành lập Đội Việt Nam tuyên truyền giải phóng quân.\n- 19-5-1959: thành lập Đoàn 559 mở đường Trường Sơn."
  },
  {
    "id": "HIST12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Sự kiện Vịnh Bắc Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỹ lấy cớ “sự kiện Vịnh Bắc Bộ” (8-1964) để làm gì?",
    "options": [
      "Chuyển sang đàm phán với Việt Nam, công nhận Mặt trận Dân tộc giải phóng miền Nam",
      "Cho máy bay ném bom trả đũa miền Bắc, mở rộng chiến tranh ra miền Bắc",
      "Rút quân khỏi miền Nam và chuyển giao trách nhiệm cho Liên hợp quốc để tránh xung đột",
      "Ký hiệp định hòa bình với Việt Nam Dân chủ Cộng hòa để chấm dứt xung đột ở Vịnh Bắc Bộ"
    ],
    "correctIndex": 1,
    "hint": "Mỹ dựng lên sự kiện giả để biện minh cho hành động mở rộng chiến tranh.",
    "explanation": "Mỹ dựng lên “sự kiện Vịnh Bắc Bộ” (ngày 2 và 4-8-1964) vu cáo tàu Việt Nam tấn công tàu khu trục Mỹ để lấy cớ cho máy bay ném bom miền Bắc (5-8-1964), thông qua Nghị quyết Vịnh Bắc Bộ trong Quốc hội. Sau đó từ 7-2-1965, Mỹ mở cuộc chiến tranh phá hoại bằng không quân và hải quân với quy mô lớn.\nMỹ không rút quân hay đàm phán; ngược lại đẩy mạnh can thiệp quân sự sau sự kiện này."
  },
  {
    "id": "HIST12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phá sản của Chiến tranh đặc biệt",
    "category": "application",
    "difficulty": "medium",
    "question": "Dấu hiệu nào cho thấy chiến lược “Chiến tranh đặc biệt” của Mỹ về cơ bản bị phá sản (giữa năm 1965)?",
    "options": [
      "Mỹ giảm viện trợ cho Sài Gòn, rút dần cố vấn Mỹ và chuyển sang chính sách hòa hoãn với miền Bắc",
      "Chính quyền Sài Gòn ổn định, các cuộc đảo chính chấm dứt, ấp chiến lược mở rộng đến khắp nông thôn miền Nam, quân giải phóng bị đẩy lùi khỏi các vùng căn cứ",
      "Quân đội Sài Gòn bị tiêu hao nặng ở Ba Gia, Đồng Xoài; quân Mỹ buộc phải trực tiếp đưa quân vào miền Nam",
      "Quân Sài Gòn giành chiến thắng liên tiếp ở Ba Gia, Đồng Xoài, Mỹ chỉ cần tăng viện trợ vũ khí"
    ],
    "correctIndex": 2,
    "hint": "Mỹ phải chuyển sang một chiến lược khác vào cuối năm 1965.",
    "explanation": "Các thắng lợi của ta ở Ba Gia (Quảng Ngãi, 5-1965) và Đồng Xoài (Bình Phước, 6-1965) làm quân đội Sài Gòn - chỗ dựa chủ yếu của Chiến tranh đặc biệt - bị tiêu hao, tan rã nặng nề. Chiến lược “Chiến tranh đặc biệt” bị phá sản về cơ bản, buộc Mỹ phải chuyển sang “Chiến tranh cục bộ”, trực tiếp đưa quân Mỹ và đồng minh vào miền Nam (từ 3-1965 đổ bộ Đà Nẵng).\nQuân Sài Gòn không thắng, Mỹ không giảm viện trợ mà còn tăng, chính quyền Sài Gòn không ổn định."
  },
  {
    "id": "HIST12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh Chiến tranh đặc biệt với chính sách trước đó",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác nhau căn bản giữa “Chiến tranh đặc biệt” (1961 - 1965) và chính sách “chiến tranh đơn phương” của Mỹ - Diệm (1954 - 1960) là gì?",
    "options": [
      "Cả hai đều không có sự tham gia của cố vấn Mỹ, hoàn toàn do chính quyền Sài Gòn tiến hành bằng lực lượng và vũ khí riêng",
      "Chiến tranh đặc biệt là chiến tranh xâm lược thực dân mới quy mô lớn, cố vấn Mỹ chỉ huy quân đội Sài Gòn, dùng trực thăng vận, thiết xa vận, ấp chiến lược",
      "Chiến tranh đặc biệt chỉ diễn ra ở miền Bắc, còn chiến tranh đơn phương diễn ra ở miền Nam bằng lực lượng của quân đội Mỹ và đồng minh, sử dụng không quân chiến lược B52 và hải quân",
      "Chiến tranh đơn phương có sự tham gia trực tiếp của quân Mỹ, còn Chiến tranh đặc biệt do quân Sài Gòn thực hiện"
    ],
    "correctIndex": 1,
    "hint": "Hãy so sánh về quy mô, lực lượng và thủ đoạn.",
    "explanation": "Giai đoạn 1954-1960, Mỹ chủ yếu dựa vào chính quyền, quân đội Diệm với sự hỗ trợ về kinh tế, quân sự; chủ yếu dùng thủ đoạn đàn áp (tố cộng, Luật 10/59) nhưng chưa phải chiến tranh xâm lược quy mô lớn. Từ 1961, Chiến tranh đặc biệt là cuộc chiến tranh quy mô lớn, có sự chỉ huy của hệ thống cố vấn Mỹ, tăng cường quân Sài Gòn, dùng ấp chiến lược, trực thăng vận, thiết xa vận.\nCả hai giai đoạn đều có sự tham gia của Mỹ (cố vấn, viện trợ), không có chuyện quân Mỹ trực tiếp tham chiến thời đầu, và Chiến tranh đặc biệt diễn ra chủ yếu ở miền Nam."
  },
  {
    "id": "HIST12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm Chiến tranh cục bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "“Chiến tranh cục bộ” (1965 - 1968) của Mỹ ở miền Nam Việt Nam có đặc điểm cơ bản nào?",
    "options": [
      "Chỉ dùng quân đội Sài Gòn dưới sự chỉ huy của cố vấn Mỹ, quân Mỹ giữ vai trò cố vấn và yểm trợ hậu cần",
      "Quân Mỹ đứng ngoài chiến sự, chỉ viện trợ vũ khí, tiền bạc cho quân đội Sài Gòn",
      "Chỉ dùng không quân và hải quân đánh phá miền Bắc, quân Mỹ không tham chiến trên bộ ở miền Nam",
      "Quân Mỹ và quân đồng minh của Mỹ trực tiếp tham chiến là lực lượng chủ yếu, kết hợp quân đội Sài Gòn"
    ],
    "correctIndex": 3,
    "hint": "Chiến lược này xuất hiện khi Chiến tranh đặc biệt bị phá sản vào giữa năm 1965.",
    "explanation": "Chiến tranh cục bộ là loại hình chiến tranh xâm lược thực dân mới, trong đó quân Mỹ và quân các nước đồng minh (Hàn Quốc, Thái Lan, Ôxtrâylia, Niu Dilân, Philíppin) trực tiếp tham chiến là lực lượng chủ yếu, kết hợp với quân đội Sài Gòn; số quân Mỹ lúc cao nhất lên tới hơn 50 vạn người, cùng với phương tiện chiến tranh hiện đại.\nPhương án chỉ dùng quân Sài Gòn là Chiến tranh đặc biệt; đánh phá miền Bắc là chiến tranh phá hoại kèm theo; quân Mỹ đứng ngoài không đúng với thực tế."
  },
  {
    "id": "HIST12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Lính thủy đánh bộ Mỹ đổ bộ Đà Nẵng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện nào đánh dấu việc Mỹ bắt đầu đưa quân chiến đấu trực tiếp vào miền Nam Việt Nam?",
    "options": [
      "Ngày 8-3-1965, lính thủy đánh bộ Mỹ đổ bộ lên Đà Nẵng",
      "Ngày 2-1-1963, trận Ấp Bắc ở Mỹ Tho, quân Mỹ tham chiến lần đầu",
      "Ngày 5-8-1964, Mỹ ném bom miền Bắc sau sự kiện Vịnh Bắc Bộ",
      "Ngày 7-2-1965, Mỹ ném bom Đồng Hới và Vĩnh Linh để trả đũa vụ Plâyku"
    ],
    "correctIndex": 0,
    "hint": "Đây là bước chuyển từ Chiến tranh đặc biệt sang Chiến tranh cục bộ.",
    "explanation": "Ngày 8-3-1965, 3.500 lính thủy đánh bộ Mỹ đổ bộ lên Đà Nẵng, đánh dấu việc Mỹ bắt đầu đưa quân chiến đấu vào miền Nam, chuyển sang “Chiến tranh cục bộ”. Sau đó số quân Mỹ và đồng minh tăng nhanh chóng.\n- 7-2-1965: Mỹ bắt đầu chiến tranh phá hoại bằng không quân và hải quân ở miền Bắc (từ Đồng Hới).\n- 5-8-1964: Mỹ ném bom trả đũa sau “sự kiện Vịnh Bắc Bộ”.\n- 2-1-1963: trận Ấp Bắc (thuộc thời kì Chiến tranh đặc biệt)."
  },
  {
    "id": "HIST12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chiến thắng Vạn Tường",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chiến thắng Vạn Tường (Quảng Ngãi, 8-1965) có ý nghĩa gì?",
    "options": [
      "Là trận thắng đầu tiên của quân dân miền Nam trong cuộc đối đầu trực tiếp với quân Mỹ, chứng minh ta có thể đánh bại “Chiến tranh cục bộ”",
      "Là trận thắng buộc Mỹ phải ngừng ném bom miền Bắc và chấp nhận đàm phán với ta tại Pari, mở đầu giai đoạn Mỹ phải rút quân về nước trong vòng hai năm",
      "Là trận đánh phá hoại Sài Gòn, diệt gọn bộ chỉ huy quân Mỹ và buộc Mỹ rút khỏi Quảng Ngãi",
      "Là trận thắng quân Pháp ở Quảng Ngãi, mở đầu cuộc kháng chiến chống Pháp ở Nam Trung Bộ"
    ],
    "correctIndex": 0,
    "hint": "Người ta thường gọi đây là “Ấp Bắc” đối với quân Mỹ.",
    "explanation": "Từ 18 đến 26-8-1965, quân Mỹ mở cuộc hành quân tại Vạn Tường (Quảng Ngãi) với hàng nghìn quân cùng nhiều xe tăng, máy bay, tàu chiến; quân giải phóng và nhân dân địa phương đã đánh bại, diệt hơn 900 tên Mỹ. Đây là chiến thắng đầu tiên chứng tỏ quân dân miền Nam có thể đánh thắng quân Mỹ trong “Chiến tranh cục bộ”.\nTrận thắng không buộc Mỹ ký Hiệp định Pari ngay (27-1-1973), không phải trận phá hoại Sài Gòn và cũng không liên quan đến Pháp."
  },
  {
    "id": "HIST12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai cuộc phản công mùa khô",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai cuộc phản công chiến lược mùa khô (1965 - 1966 và 1966 - 1967) của Mỹ có kết quả như thế nào?",
    "options": [
      "Mỹ kết thúc chiến tranh, rút toàn bộ quân về nước và công nhận chính quyền cách mạng ở Nam Bộ, Trung Bộ sau hai mùa khô",
      "Mỹ thương lượng được với ta, buộc ta rút khỏi các vùng căn cứ để đổi lấy việc Mỹ ngừng ném bom",
      "Mỹ thắng hoàn toàn, chiếm các căn cứ cách mạng và đẩy lực lượng ta ra khỏi miền Đông Nam Bộ",
      "Đều thất bại, quân Mỹ và quân Sài Gòn bị tiêu hao nặng, không thực hiện được mục tiêu “tìm diệt” và “bình định”"
    ],
    "correctIndex": 3,
    "hint": "Hai cuộc phản công này mở các cuộc hành quân lớn như Gianxơn Xity.",
    "explanation": "Mùa khô 1965-1966 và 1966-1967, Mỹ mở hai cuộc phản công chiến lược lớn (với các cuộc hành quân “tìm diệt”, “bình định” như Xetđa Phôn, Gianxơn Xity…), nhằm tiêu diệt chủ lực của ta, nhưng đều thất bại, tiêu hao nặng quân Mỹ và quân Sài Gòn, buộc Mỹ phải chuyển sang thế phòng ngự.\nMỹ không thắng hoàn toàn, không có thương lượng nào thành công vào lúc đó và chiến tranh vẫn tiếp diễn cho tới 1973."
  },
  {
    "id": "HIST12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Thời điểm Tổng tiến công Mậu Thân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 bắt đầu vào thời điểm nào?",
    "options": [
      "Đêm 30 rạng sáng 31-1-1968 (đêm giao thừa)",
      "Ngày 2-9-1945, khi Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập",
      "Ngày 30-4-1975, khi xe tăng tiến vào Dinh Độc Lập",
      "Ngày 30-3-1972, khi quân ta mở cuộc tiến công chiến lược"
    ],
    "correctIndex": 0,
    "hint": "Ta tận dụng thời điểm Tết Nguyên đán để tạo bất ngờ.",
    "explanation": "Đêm 30 rạng sáng 31-1-1968 (đêm giao thừa Tết Mậu Thân), quân và dân miền Nam đồng loạt tiến công và nổi dậy ở hầu khắp các thành phố, thị xã (hơn 100 đô thị), trong đó có Sài Gòn, Huế, Đà Nẵng. Cuộc tổng tiến công kéo dài ba đợt (31-1 đến 25-3; 5-5 đến 15-6; 17-8 đến 30-9-1968).\n30-4-1975 là ngày kết thúc chiến tranh; 2-9-1945 là ngày Quốc khánh; 30-3-1972 là ngày mở cuộc tiến công chiến lược 1972."
  },
  {
    "id": "HIST12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mục tiêu của Tổng tiến công Mậu Thân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mục tiêu chiến lược của cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 là gì?",
    "options": [
      "Xóa bỏ toàn bộ quân đội Mỹ ở Việt Nam trong một đêm, buộc Mỹ rút ngay khỏi Đông Nam Á",
      "Giáng đòn mạnh vào ý chí xâm lược của Mỹ, buộc chúng xuống thang chiến tranh, chấp nhận đàm phán, tạo chuyển biến mới cho cách mạng",
      "Giải phóng hoàn toàn miền Nam ngay lập tức, tiêu diệt toàn bộ quân Mỹ và quân đồng minh trong vài ngày, đồng thời buộc chính quyền Sài Gòn đầu hàng và Chính phủ Mỹ phải từ chức",
      "Mở rộng chiến tranh ra miền Bắc và Lào, Campuchia nhằm chiếm đóng toàn bộ Đông Dương trong năm 1968"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị Trung ương xác định đây là cuộc quyết chiến chiến lược để tạo bước ngoặt.",
    "explanation": "Cuộc Tổng tiến công Mậu Thân nhằm giáng đòn mạnh vào ý chí xâm lược của Mỹ, làm lung lay quyết tâm tiếp tục chiến tranh, buộc Mỹ phải xuống thang, chấp nhận đàm phán, đồng thời đánh đổ chính quyền Sài Gòn, tạo bước chuyển cho cuộc kháng chiến. Ta không đặt ra mục tiêu giải phóng hoàn toàn miền Nam ngay sau đó.\nChiếm miền Bắc hay xóa bỏ quân Mỹ trong một đêm không phải mục tiêu của ta."
  },
  {
    "id": "HIST12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa của Tổng tiến công Mậu Thân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả chính trị - ngoại giao quan trọng nhất của cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 là gì?",
    "options": [
      "Mỹ ký ngay Hiệp định Pari, công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam",
      "Mỹ tuyên bố phi Mỹ hóa chiến tranh, ngừng ném bom miền Bắc từ vĩ tuyến 20 trở ra (31-3-1968) và chấp nhận đàm phán ở Pari",
      "Chính quyền Sài Gòn sụp đổ hoàn toàn, Nguyễn Văn Thiệu bỏ chạy sang nước ngoài và Mỹ rút quân",
      "Mỹ rút toàn bộ quân khỏi miền Nam và công nhận Mặt trận Dân tộc giải phóng là đại diện duy nhất của nhân dân miền Nam, chấm dứt ném bom toàn bộ miền Bắc"
    ],
    "correctIndex": 1,
    "hint": "Ngày 31-3-1968, Tổng thống Giônxơn có bài phát biểu quan trọng.",
    "explanation": "Thất bại của Mỹ ở Mậu Thân làm nước Mỹ chấn động: ngày 31-3-1968, Tổng thống Giônxơn tuyên bố ngừng ném bom miền Bắc từ vĩ tuyến 20 trở ra, chấp nhận đàm phán với Việt Nam Dân chủ Cộng hòa, không ra tranh cử nhiệm kì mới; Mỹ chuyển sang “phi Mỹ hóa” chiến tranh. Ngày 13-5-1968, Hội nghị Pari khai mạc.\nMỹ chưa rút hết quân (đến 3-1973), Hiệp định Pari chỉ ký năm 1973 và chính quyền Sài Gòn chỉ sụp đổ năm 1975."
  },
  {
    "id": "HIST12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Diễn biến ở Sài Gòn trong Tết Mậu Thân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong cuộc Tổng tiến công Mậu Thân, ở Sài Gòn lực lượng ta đã tấn công những mục tiêu nào?",
    "options": [
      "Chỉ tấn công các khu dân cư và chợ Bến Thành nhằm gây hoảng loạn cho người dân thành phố",
      "Chỉ tấn công cầu cảng, nhà máy điện và kho xăng dầu để làm tê liệt giao thông, đời sống thành phố",
      "Toà Đại sứ Mỹ, Dinh Độc Lập, Đài phát thanh Sài Gòn, Bộ Tổng tham mưu quân đội Sài Gòn",
      "Chỉ tấn công sân bay Tân Sơn Nhất và các kho đạn lớn ở ngoại thành Sài Gòn, không đánh vào nội đô"
    ],
    "correctIndex": 2,
    "hint": "Các mục tiêu đều là trung tâm đầu não của Mỹ và chính quyền Sài Gòn.",
    "explanation": "Rạng sáng 31-1-1968, các lực lượng của ta tấn công đồng loạt vào các cơ quan đầu não của địch ở Sài Gòn: Tòa Đại sứ Mỹ, Dinh Độc Lập, Bộ Tổng tham mưu quân đội Sài Gòn, Đài phát thanh Sài Gòn, Tổng nha Cảnh sát, Bộ tư lệnh Hải quân… Cuộc chiến gây tiếng vang và chấn động toàn cầu.\nTa không chỉ đánh sân bay hoặc khu dân cư; cũng không chỉ tập trung vào một cầu cảng nào."
  },
  {
    "id": "HIST12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hạn chế của Tổng tiến công Mậu Thân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào dưới đây phản ánh đúng đánh giá toàn diện về cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968?",
    "options": [
      "Đạt toàn bộ mục tiêu đề ra, giải phóng hoàn toàn miền Nam và buộc Mỹ rút quân ngay trong năm 1968",
      "Là một thất bại hoàn toàn về chiến lược vì không giữ được các đô thị và không buộc được Mỹ đàm phán, đồng thời làm suy yếu nghiêm trọng khả năng chiến đấu của quân giải phóng ở nông thôn",
      "Không có tác động đến chính sách của Mỹ, Mỹ vẫn tiếp tục leo thang chiến tranh và tăng quân ở miền Nam",
      "Có ý nghĩa chiến lược to lớn, buộc Mỹ xuống thang, nhưng ta cũng tổn thất nặng ở đô thị, chưa duy trì được thế nổi dậy lâu dài"
    ],
    "correctIndex": 3,
    "hint": "Hãy xét cả thành công về chiến lược lẫn thiệt hại về lực lượng.",
    "explanation": "Tổng tiến công và nổi dậy Mậu Thân là bước ngoặt chiến lược: làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ xuống thang, chấp nhận đàm phán. Tuy nhiên, vì tương quan lực lượng ở đô thị, ta chưa giữ được các thành phố lâu dài và chịu tổn thất đáng kể về lực lượng, sau đó cách mạng gặp khó khăn nhất thời ở nông thôn.\nPhương án “đạt toàn bộ mục tiêu” hay “thất bại hoàn toàn” đều phiến diện; cuộc tiến công rõ ràng có tác động lớn đến chính sách của Mỹ."
  },
  {
    "id": "HIST12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chuyển chiến lược của Mỹ sau Mậu Thân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sau thất bại của Chiến tranh cục bộ, Mỹ chuyển sang chiến lược nào ở miền Nam Việt Nam?",
    "options": [
      "Chiến tranh tổng lực, huy động toàn bộ lực lượng Mỹ và đồng minh tấn công cả hai miền Nam - Bắc",
      "Chiến tranh đặc biệt, dùng quân đội Sài Gòn là chủ yếu với vũ khí và cố vấn Mỹ, khởi đầu từ năm 1961",
      "Đàm phán rút quân vô điều kiện, chấm dứt viện trợ và công nhận Chính phủ Cách mạng lâm thời",
      "Việt Nam hóa chiến tranh (từ 1969), kết hợp rút dần quân Mỹ và tăng cường quân đội Sài Gòn"
    ],
    "correctIndex": 3,
    "hint": "Tổng thống mới của Mỹ năm 1969 là Níchxơn.",
    "explanation": "Sau thất bại ở Mậu Thân và hai cuộc phản công mùa khô, từ 1969 chính quyền Níchxơn chuyển sang “Việt Nam hóa chiến tranh”: rút dần quân Mỹ, tăng cường vũ trang, mở rộng quân đội Sài Gòn thay thế vai trò quân Mỹ, đồng thời mở rộng chiến tranh sang Campuchia, Lào; kết hợp với thương lượng từ thế mạnh ở Pari.\nChiến tranh đặc biệt là chiến lược trước đó (1961-1965); chiến tranh tổng lực và rút quân vô điều kiện không phải hướng chủ trương của Mỹ lúc này."
  },
  {
    "id": "HIST12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nội dung Việt Nam hóa chiến tranh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nội dung cơ bản của chiến lược “Việt Nam hóa chiến tranh” (1969 - 1973) là gì?",
    "options": [
      "Chấm dứt hoàn toàn viện trợ cho Sài Gòn, rút toàn bộ quân Mỹ ngay trong năm 1969",
      "Chuyển sang thương lượng hòa bình vô điều kiện với phía Việt Nam Dân chủ Cộng hòa và Mặt trận",
      "Tăng cường quân đội Mỹ lên mức tối đa, mở rộng chiến tranh ra miền Bắc, Lào và Campuchia",
      "Rút dần quân Mỹ, tăng cường quân đội Sài Gòn đảm nhận vai trò chủ yếu, có sự yểm trợ của Mỹ"
    ],
    "correctIndex": 3,
    "hint": "“Dùng người Việt đánh người Việt” là cách nói quen thuộc.",
    "explanation": "Việt Nam hóa chiến tranh là chiến lược chiến tranh xâm lược thực dân mới của Mỹ thời kì Níchxơn: dựa vào quân đội Sài Gòn là chủ lực, được trang bị vũ khí hiện đại của Mỹ, dưới sự chỉ huy của cố vấn và yểm trợ không quân, hải quân Mỹ; đồng thời rút dần quân Mỹ và quân đồng minh về nước, mở rộng chiến tranh sang Campuchia, Lào.\nMỹ không tăng quân tối đa (ngược lại rút dần), không chấm dứt viện trợ và không thương lượng vô điều kiện."
  },
  {
    "id": "HIST12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết Níchxơn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Học thuyết Níchxơn (7-1969) có mục tiêu cơ bản nào đối với châu Á?",
    "options": [
      "Để người châu Á đánh người châu Á, Mỹ giảm trực tiếp tham chiến nhưng vẫn giữ ảnh hưởng thông qua viện trợ",
      "Mỹ rút hoàn toàn khỏi châu Á, chấm dứt mọi viện trợ kinh tế, quân sự cho các đồng minh ở khu vực",
      "Mỹ giao quyền chỉ huy các lực lượng ở châu Á cho Liên hợp quốc và ASEAN để giảm chi phí chiến tranh",
      "Mỹ tăng quân đội trực tiếp ở châu Á để ngăn chặn ảnh hưởng của Liên Xô và Trung Quốc ở Đông Nam Á, đồng thời thiết lập các căn cứ quân sự mới ở Thái Lan và Philíppin"
    ],
    "correctIndex": 0,
    "hint": "Học thuyết được công bố ở đảo Guam, gắn với chiến lược Việt Nam hóa chiến tranh.",
    "explanation": "Tháng 7-1969, Tổng thống Níchxơn tuyên bố học thuyết mang tên ông tại đảo Guam: Mỹ sẽ giảm bớt dính líu quân sự trực tiếp, để các nước châu Á tự chiến đấu với sự viện trợ vũ khí, kinh tế của Mỹ (“dùng người châu Á đánh người châu Á”). Ở Việt Nam, học thuyết này được cụ thể hóa bằng chiến lược “Việt Nam hóa chiến tranh”.\nMỹ không tăng quân trực tiếp, không rút hoàn toàn khỏi châu Á và không giao quyền chỉ huy cho Liên hợp quốc."
  },
  {
    "id": "HIST12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam được thành lập vào ngày nào?",
    "options": [
      "30-4-1975",
      "27-1-1973",
      "20-12-1960",
      "6-6-1969"
    ],
    "correctIndex": 3,
    "hint": "Chính phủ ra đời trong thời kì Việt Nam hóa chiến tranh và Hội nghị Pari bốn bên.",
    "explanation": "Ngày 6-6-1969, Đại hội đại biểu quốc dân miền Nam họp, thành lập Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam do Huỳnh Tấn Phát làm Chủ tịch; chính phủ nhanh chóng được nhiều nước công nhận, tham gia Hội nghị Pari bốn bên, nâng cao vị thế của cách mạng miền Nam.\n- 20-12-1960: thành lập Mặt trận Dân tộc giải phóng miền Nam Việt Nam.\n- 27-1-1973: ký Hiệp định Pari.\n- 30-4-1975: giải phóng miền Nam."
  },
  {
    "id": "HIST12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hội nghị cấp cao ba nước Đông Dương",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội nghị cấp cao nhân dân ba nước Đông Dương (24 đến 25-4-1970) có ý nghĩa gì?",
    "options": [
      "Thể hiện quyết tâm đoàn kết chiến đấu của nhân dân ba nước chống Mỹ, đối phó với việc Mỹ mở rộng chiến tranh sang Campuchia",
      "Quyết định ký hiệp định hòa bình với Mỹ thay mặt cho cả ba nước và tuyên bố ngừng bắn trên toàn Đông Dương, rút toàn bộ quân tình nguyện Việt Nam về nước",
      "Thành lập khối quân sự chống Trung Quốc, liên minh với Mỹ để bảo vệ ba nước trước sự đe dọa từ phương Bắc",
      "Thành lập liên bang Đông Dương thống nhất, do Việt Nam Dân chủ Cộng hòa đứng đầu và có chính phủ chung"
    ],
    "correctIndex": 0,
    "hint": "Hội nghị họp sau cuộc đảo chính Lon Nol (18-3-1970).",
    "explanation": "Sau cuộc đảo chính Lon Nol - Xirích Matắc (18-3-1970) ở Campuchia, Mỹ - Sài Gòn mở rộng chiến tranh ra Campuchia. Hội nghị cấp cao nhân dân Đông Dương (24 đến 25-4-1970) khẳng định quyết tâm đoàn kết chiến đấu chống kẻ thù chung, tôn trọng độc lập chủ quyền mỗi nước; cùng nhau đánh bại Việt Nam hóa chiến tranh và chiến tranh mở rộng.\nKhông thành lập liên bang, không ký hiệp định hòa bình, không lập khối quân sự chống nước nào."
  },
  {
    "id": "HIST12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chiến thắng Đường 9 - Nam Lào",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chiến thắng Đường 9 - Nam Lào (2 đến 3-1971) có ý nghĩa gì?",
    "options": [
      "Buộc Mỹ ký Hiệp định Pari và rút toàn bộ quân khỏi Đông Dương, chấm dứt chiến tranh ở Lào",
      "Đánh bại cuộc hành quân Lam Sơn 719 của quân Sài Gòn có Mỹ yểm trợ, giáng đòn nặng vào chiến lược Việt Nam hóa chiến tranh",
      "Đánh dấu chấm dứt Chiến tranh cục bộ của Mỹ, mở đầu giai đoạn Mỹ phải thương lượng với ta ở Pari và buộc chính quyền Sài Gòn công nhận Chính phủ Cách mạng lâm thời",
      "Giải phóng hoàn toàn Lào và Campuchia, thành lập chính phủ liên hiệp ba nước Đông Dương"
    ],
    "correctIndex": 1,
    "hint": "Đây là cuộc thử nghiệm quan trọng của chiến lược Việt Nam hóa chiến tranh.",
    "explanation": "Từ 30-1 đến 23-3-1971, quân Sài Gòn với sự yểm trợ của không quân Mỹ mở cuộc hành quân Lam Sơn 719 trên Đường 9 - Nam Lào nhằm cắt đường Hồ Chí Minh. Liên quân Việt - Lào đã đánh bại hoàn toàn, loại khỏi vòng chiến hơn 20.000 tên địch, giáng đòn nặng vào chiến lược Việt Nam hóa chiến tranh.\nChiến thắng chưa buộc Mỹ ký Hiệp định Pari (1973), không giải phóng hoàn toàn Lào, và Chiến tranh cục bộ đã kết thúc từ trước (1968)."
  },
  {
    "id": "HIST12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tiến công chiến lược 1972",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc tiến công chiến lược của quân dân ta năm 1972 bắt đầu từ đâu, vào ngày nào?",
    "options": [
      "Từ Tây Ninh, ngày 30-4-1975",
      "Từ Huế, ngày 31-1-1968",
      "Từ Hà Nội, ngày 18-12-1972",
      "Từ Quảng Trị, ngày 30-3-1972"
    ],
    "correctIndex": 3,
    "hint": "Cuộc tiến công mở màn ở vùng giới tuyến quân sự tạm thời.",
    "explanation": "Ngày 30-3-1972, quân ta mở cuộc tiến công chiến lược, đột phá ở Quảng Trị, sau đó mở rộng ra Tây Nguyên (Kon Tum), Đông Nam Bộ (Lộc Ninh), đồng bằng sông Cửu Long. Ta giải phóng toàn tỉnh Quảng Trị (cuối tháng 4 đến 1-5-1972), Lộc Ninh, v.v., đẩy chiến lược Việt Nam hóa chiến tranh vào thế khó khăn.\nTết Mậu Thân là 31-1-1968; 30-4-1975 là ngày giải phóng miền Nam; 18-12-1972 là ngày Mỹ mở cuộc tập kích bằng B-52 vào Hà Nội."
  },
  {
    "id": "HIST12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tác động của tiến công chiến lược 1972",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộc tiến công chiến lược 1972 đã gây tác động lớn nào đối với Mỹ?",
    "options": [
      "Giúp Mỹ thắng lợi, vì quân Sài Gòn đã đẩy lùi hoàn toàn cuộc tiến công, chứng tỏ Việt Nam hóa chiến tranh thành công, nên Mỹ tiếp tục rút quân và giảm ném bom miền Bắc",
      "Chấm dứt viện trợ cho Sài Gòn, buộc Mỹ rút hết quân khỏi Đông Dương ngay trong năm 1972",
      "Giáng đòn nặng vào Việt Nam hóa chiến tranh, buộc Mỹ phải “Mỹ hóa” trở lại chiến tranh bằng không quân, hải quân đánh phá miền Bắc",
      "Buộc Mỹ rút hết quân ngay và công nhận chính quyền cách mạng ở các vùng đã giải phóng"
    ],
    "correctIndex": 2,
    "hint": "Mỹ đáp trả bằng cách ném bom trở lại miền Bắc từ 6-4-1972.",
    "explanation": "Cuộc tiến công chiến lược 1972 làm quân đội Sài Gòn thiệt hại nặng, chiến lược Việt Nam hóa chiến tranh suy yếu. Để cứu vãn tình thế, Mỹ tăng viện trợ, ném bom trở lại miền Bắc (từ 6-4-1972), phong tỏa cảng Hải Phòng bằng thủy lôi (8-5-1972), tức là “Mỹ hóa” chiến tranh trở lại.\nMỹ không chấm dứt viện trợ, không rút quân ngay lập tức, và đó không phải thắng lợi của Mỹ."
  },
  {
    "id": "HIST12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mục đích của cuộc tập kích B-52",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mục đích của Mỹ trong cuộc tập kích chiến lược bằng B-52 vào Hà Nội, Hải Phòng (18 đến 29-12-1972) là gì?",
    "options": [
      "Chấm dứt viện trợ cho Việt Nam Dân chủ Cộng hòa của Liên Xô và Trung Quốc, cô lập hoàn toàn miền Bắc",
      "Hỗ trợ kế hoạch Việt Nam hóa chiến tranh bằng cách phá hủy các căn cứ hậu cần ở miền Bắc trong thời gian ngắn",
      "Giải phóng Hà Nội và Hải Phòng khỏi sự kiểm soát của Việt Nam Dân chủ Cộng hòa, lật đổ chính phủ ta",
      "Gây sức ép buộc ta ký Hiệp định Pari theo điều kiện có lợi cho Mỹ và giành thế mạnh trên bàn đàm phán"
    ],
    "correctIndex": 3,
    "hint": "Cuộc tập kích diễn ra sau khi ta và Mỹ gần như thống nhất dự thảo Hiệp định tháng 10-1972.",
    "explanation": "Cuối năm 1972, thấy không thể thắng bằng quân sự, Tổng thống Níchxơn mở cuộc tập kích bằng máy bay chiến lược B-52 vào Hà Nội, Hải Phòng (18 đến 29-12-1972), với hi vọng đưa miền Bắc “trở về thời kì đồ đá”, buộc ta nhượng bộ trên bàn đàm phán ở Pari và ký Hiệp định theo điều kiện có lợi cho Mỹ.\nMỹ không có ý định “giải phóng” Hà Nội; kế hoạch Nava là của Pháp (1953); cũng không chấm dứt viện trợ cho Việt Nam."
  },
  {
    "id": "HIST12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Kết quả trận Điện Biên Phủ trên không",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong 12 ngày đêm (18 đến 29-12-1972), quân dân miền Bắc đã đạt kết quả nổi bật nào?",
    "options": [
      "Bắn rơi toàn bộ số máy bay B-52 của Mỹ ở Đông Nam Á, chấm dứt hoàn toàn khả năng không kích",
      "Bắn rơi 81 máy bay Mỹ, trong đó có 34 máy bay B-52 và 5 máy bay F-111",
      "Buộc toàn bộ phi công Mỹ tham gia tập kích phải đầu hàng và Mỹ phải tuyên bố chấm dứt chiến tranh ngay trong tháng 12-1972",
      "Phá hủy hoàn toàn Hạm đội 7 của Mỹ ở Biển Đông, bắt sống nhiều phi công và thủy thủ"
    ],
    "correctIndex": 1,
    "hint": "Máy bay chiến lược B-52 được coi là “pháo đài bay” của Mỹ.",
    "explanation": "Với hệ thống phòng không nhiều tầng (tên lửa SAM-2, cao xạ, không quân tiêm kích), quân dân ta đã bắn rơi 81 máy bay Mỹ, trong đó có 34 chiếc B-52 và 5 chiếc F-111, bắt sống nhiều phi công. Thắng lợi này được gọi là “Điện Biên Phủ trên không”.\nTa không bắn rơi toàn bộ máy bay Mỹ, không phá hủy Hạm đội 7 và càng không bắt sống Tổng thống Mỹ."
  },
  {
    "id": "HIST12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa Điện Biên Phủ trên không",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lớn nhất của chiến thắng “Điện Biên Phủ trên không” (12-1972) là gì?",
    "options": [
      "Làm phá sản cuộc tập kích chiến lược của Mỹ, buộc Mỹ ngừng ném bom miền Bắc và ký Hiệp định Pari (1-1973)",
      "Kết thúc chiến tranh ở Đông Dương, thống nhất đất nước và đưa cả nước tiến lên chủ nghĩa xã hội",
      "Buộc Mỹ công nhận chính quyền Sài Gòn là đại diện hợp pháp duy nhất và ngừng viện trợ cho miền Bắc",
      "Giải phóng hoàn toàn miền Nam, buộc chính quyền Sài Gòn đầu hàng và Mỹ rút quân ngay trong tháng 12-1972, chấm dứt mọi hoạt động chiến tranh ở Đông Dương"
    ],
    "correctIndex": 0,
    "hint": "Thắng lợi này mở đường cho văn bản hiệp định được ký sau chưa đầy một tháng.",
    "explanation": "Thất bại ở Hà Nội, Hải Phòng buộc Mỹ phải tuyên bố ngừng ném bom miền Bắc từ 30-12-1972 và quay lại bàn đàm phán; ngày 27-1-1973, Hiệp định Pari được ký kết, chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam. Thắng lợi là đỉnh cao của cuộc chiến đấu bảo vệ miền Bắc, mở đường cho thắng lợi cuối cùng.\nChiến thắng không trực tiếp giải phóng miền Nam (1975), không kết thúc chiến tranh Đông Dương và không dẫn tới việc Mỹ công nhận chính quyền Sài Gòn."
  },
  {
    "id": "HIST12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Khai mạc Hội nghị Pari",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị Pari về Việt Nam khai mạc (giữa Việt Nam Dân chủ Cộng hòa và Mỹ) vào ngày nào?",
    "options": [
      "25-1-1969",
      "13-5-1968",
      "27-1-1973",
      "31-1-1968"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị mở sau khi Mỹ tuyên bố ngừng ném bom từ vĩ tuyến 20 trở ra (31-3-1968).",
    "explanation": "Ngày 13-5-1968, Hội nghị Pari khai mạc giữa đại diện Việt Nam Dân chủ Cộng hòa và Mỹ. Ngày 25-1-1969, hội nghị mở rộng thành hội nghị bốn bên (VNDCCH, Chính phủ Cách mạng lâm thời CHMNVN, Mỹ, chính quyền Sài Gòn), kéo dài gần 5 năm.\n- 31-1-1968: Tết Mậu Thân (đêm 30 rạng 31-1).\n- 27-1-1973: ký Hiệp định Pari.\nMốc 1968 liên quan trực tiếp đến thắng lợi của Tổng tiến công Mậu Thân."
  },
  {
    "id": "HIST12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hội nghị bốn bên",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bốn bên tham gia Hội nghị Pari về Việt Nam (từ 25-1-1969) gồm những bên nào?",
    "options": [
      "Việt Nam Dân chủ Cộng hòa, Mặt trận Dân tộc giải phóng (sau là Chính phủ Cách mạng lâm thời), Mỹ, chính quyền Sài Gòn",
      "Việt Nam Dân chủ Cộng hòa, Mỹ, Trung Quốc, Anh, do Liên hợp quốc đứng ra làm trung gian hòa giải và Pháp giữ vai trò chủ tọa hội nghị",
      "Việt Nam Dân chủ Cộng hòa, Pháp, Mỹ, Liên Xô, tham gia với tư cách các bên đàm phán chính thức",
      "Việt Nam, Lào, Campuchia, Mỹ, nhằm giải quyết vấn đề chiến tranh trên toàn bán đảo Đông Dương"
    ],
    "correctIndex": 0,
    "hint": "Hai bên phía Việt Nam và hai bên phía Mỹ - Sài Gòn.",
    "explanation": "Từ 25-1-1969, Hội nghị Pari mở rộng thành hội nghị bốn bên gồm: đoàn đại biểu Việt Nam Dân chủ Cộng hòa (Xuân Thủy), Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam, Mỹ, chính quyền Sài Gòn. Đồng thời có các cuộc gặp riêng bí mật giữa Lê Đức Thọ và Kítxinhgiơ.\nCác phương án còn lại có các nước thứ ba (Pháp, Liên Xô, Trung Quốc, Anh, Lào, Campuchia) không phải là các bên đàm phán chính thức."
  },
  {
    "id": "HIST12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ký Hiệp định Pari",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký chính thức vào ngày nào?",
    "options": [
      "13-5-1968",
      "30-4-1975",
      "21-7-1954",
      "27-1-1973"
    ],
    "correctIndex": 3,
    "hint": "Hiệp định được ký sau chiến thắng “Điện Biên Phủ trên không” (12-1972).",
    "explanation": "Ngày 27-1-1973, Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được các bên ký kết tại Pari (Bộ trưởng Ngoại giao Nguyễn Duy Trinh ký đại diện Việt Nam Dân chủ Cộng hòa), có hiệu lực từ 28-1-1973.\n- 21-7-1954: Hiệp định Giơnevơ.\n- 13-5-1968: Hội nghị Pari khai mạc.\n- 30-4-1975: giải phóng miền Nam, thống nhất đất nước."
  },
  {
    "id": "HIST12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nội dung cam kết về độc lập, chủ quyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều khoản nào sau đây thuộc Hiệp định Pari năm 1973?",
    "options": [
      "Việt Nam chia thành hai quốc gia, lấy vĩ tuyến 17 làm biên giới quốc gia vĩnh viễn giữa hai miền, mỗi miền có chủ quyền riêng",
      "Mỹ tiếp tục duy trì quân đội và căn cứ quân sự ở miền Nam để bảo vệ chính quyền Sài Gòn",
      "Việt Nam từ bỏ chủ quyền ở Biển Đông và nhượng lại một số đảo cho các nước đồng minh của Mỹ",
      "Hoa Kỳ và các nước cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Đây là cam kết quan trọng nhất về mặt pháp lí quốc tế.",
    "explanation": "Hiệp định Pari khẳng định: Hoa Kỳ và các nước cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam như Hiệp định Giơnevơ 1954 đã công nhận. Đây là cơ sở pháp lí quan trọng để nhân dân ta tiếp tục đấu tranh thống nhất đất nước.\nHiệp định không chia Việt Nam thành hai quốc gia, không cho Mỹ duy trì quân đội ở miền Nam, và không nói về việc từ bỏ chủ quyền biển đảo."
  },
  {
    "id": "HIST12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nội dung về rút quân Mỹ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo Hiệp định Pari 1973, quân Mỹ và quân đồng minh phải thực hiện nghĩa vụ nào?",
    "options": [
      "Rút một nửa quân trong 5 năm",
      "Rút hết quân về nước trong vòng 60 ngày, hủy bỏ các căn cứ quân sự",
      "Chuyển giao toàn bộ vũ khí cho Việt Nam Dân chủ Cộng hòa",
      "Ở lại miền Nam đến khi tổng tuyển cử xong"
    ],
    "correctIndex": 1,
    "hint": "Toán lính Mỹ cuối cùng rút khỏi miền Nam ngày 29-3-1973.",
    "explanation": "Hiệp định quy định: ngừng bắn ở miền Nam từ 27-1-1973; Hoa Kỳ rút hết quân đội và quân các nước đồng minh về nước trong 60 ngày, hủy bỏ các căn cứ quân sự Mỹ, chấm dứt mọi hoạt động quân sự chống miền Bắc; trao trả tù binh. Ngày 29-3-1973, toán lính Mỹ cuối cùng rút khỏi Việt Nam.\nQuân Mỹ không được ở lại đến khi tổng tuyển cử; không rút dần trong 5 năm; không phải giao vũ khí cho VNDCCH."
  },
  {
    "id": "HIST12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tình hình ở miền Nam sau Hiệp định Pari",
    "category": "application",
    "difficulty": "medium",
    "question": "Tình hình chính trị - quân sự ở miền Nam sau Hiệp định Pari có đặc điểm gì?",
    "options": [
      "Chỉ có một chính quyền thống nhất do chính phủ liên hiệp ba thành phần lãnh đạo",
      "Chính quyền Sài Gòn bị giải thể, quân đội hai bên sáp nhập thành một quân đội",
      "Tồn tại hai chính quyền, hai quân đội, ba lực lượng chính trị",
      "Quân đội Mỹ tiếp tục chiến đấu trực tiếp, chính quyền Sài Gòn chỉ là bù nhìn"
    ],
    "correctIndex": 2,
    "hint": "Hiệp định chưa giải quyết triệt để vấn đề thống nhất đất nước.",
    "explanation": "Sau Hiệp định Pari, miền Nam có hai chính quyền (chính quyền Cách mạng và chính quyền Sài Gòn), hai quân đội (Quân giải phóng và quân Sài Gòn), ba lực lượng chính trị (Chính phủ Cách mạng lâm thời, chính quyền Sài Gòn, và lực lượng thứ ba). Chính quyền Sài Gòn tiếp tục nhận viện trợ Mỹ và vi phạm Hiệp định, tạo điều kiện cho nhân dân ta tiếp tục đấu tranh.\nChính quyền Sài Gòn không bị giải thể, quân đội Mỹ đã rút khỏi miền Nam theo Hiệp định."
  },
  {
    "id": "HIST12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Dự thảo Hiệp định tháng 10-1972",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngày 8-10-1972, phái đoàn Việt Nam Dân chủ Cộng hòa tại Pari đưa ra sáng kiến quan trọng nào, và vì sao sau đó đàm phán lại bị Mỹ làm gián đoạn?",
    "options": [
      "Từ chối mọi thương lượng với Mỹ; Mỹ phải ném bom miền Bắc để buộc ta quay lại bàn đàm phán sau khi bị tổn thất nặng nề trên chiến trường và mất hết viện trợ của Liên Xô, Trung Quốc",
      "Đưa ra bản dự thảo Hiệp định chấm dứt chiến tranh, lập lại hòa bình; Mỹ trì hoãn, đòi sửa đổi, rồi tập kích B-52 để gây sức ép",
      "Đề nghị ngừng bắn vô điều kiện ngay lập tức; Mỹ chấp nhận nhưng chính quyền Sài Gòn phản đối nên đàm phán đổ vỡ",
      "Đề nghị Mỹ tiếp tục duy trì quân đội ở Việt Nam; Mỹ từ chối vì muốn rút quân nhanh để chấm dứt chiến tranh"
    ],
    "correctIndex": 1,
    "hint": "Hai bên thỏa thuận về cơ bản vào tháng 10-1972 nhưng Mỹ lật lọng vì chính quyền Sài Gòn phản đối.",
    "explanation": "Ngày 8-10-1972, ta đưa ra bản dự thảo Hiệp định và được hai bên thỏa thuận về cơ bản vào cuối tháng 10 (dự định ký ngày 31-10-1972). Nhưng Mỹ, do sự phản đối của chính quyền Sài Gòn (Thiệu) và tính toán chính trị, trì hoãn, đòi sửa đổi nhiều điều khoản, rồi mở cuộc tập kích bằng B-52 vào Hà Nội, Hải Phòng (18 đến 29-12-1972) để gây sức ép.\nTa không đề nghị Mỹ ở lại, không ngừng bắn vô điều kiện, và cũng không hề từ chối thương lượng."
  },
  {
    "id": "HIST12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa của Hiệp định Pari",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lịch sử to lớn của Hiệp định Pari (1973) là gì?",
    "options": [
      "Xóa bỏ chính quyền Sài Gòn ngay lập tức, đồng thời buộc Mỹ bồi thường chiến tranh và rút khỏi Thái Lan",
      "Chấm dứt hoàn toàn chiến tranh, thống nhất đất nước và xóa bỏ ngay chính quyền Sài Gòn trên toàn miền Nam, mở ra thời kì xây dựng chủ nghĩa xã hội trong cả nước ngay từ năm 1973",
      "Thành lập chính phủ liên hiệp ba thành phần ở miền Nam, do Mặt trận và chính quyền Sài Gòn cùng đứng đầu",
      "Mỹ phải rút quân và công nhận các quyền dân tộc cơ bản của Việt Nam, tạo điều kiện thuận lợi để ta tiến lên giải phóng miền Nam"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ lời Hồ Chí Minh: “đánh cho Mỹ cút, đánh cho ngụy nhào”.",
    "explanation": "Hiệp định Pari là thắng lợi to lớn của nhân dân ta: buộc Mỹ cam kết tôn trọng các quyền dân tộc cơ bản, rút hết quân, chấm dứt chiến tranh phá hoại; hoàn thành mục tiêu “đánh cho Mỹ cút”, tạo thời cơ thuận lợi để tiến tới “đánh cho ngụy nhào”, giải phóng hoàn toàn miền Nam.\nChiến tranh chưa hoàn toàn chấm dứt (đến 1975); không có chính phủ liên hiệp ba thành phần; chính quyền Sài Gòn còn tồn tại và phải đến 30-4-1975 mới sụp đổ."
  },
  {
    "id": "HIST12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Vì sao Mỹ phải ký Hiệp định Pari",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu buộc Mỹ phải ký Hiệp định Pari (1973) là gì?",
    "options": [
      "Liên Xô và Trung Quốc gây sức ép ngoại giao, đe dọa can thiệp quân sự trực tiếp vào Việt Nam nếu Mỹ không ký hiệp định, và Quốc hội Mỹ yêu cầu rút quân ngay lập tức",
      "Thất bại liên tiếp trên chiến trường (Mậu Thân, tiến công 1972, Điện Biên Phủ trên không), phong trào phản chiến trong và ngoài nước Mỹ ngày càng mạnh",
      "Liên hợp quốc ra nghị quyết buộc Mỹ phải ký hiệp định, nếu không sẽ bị trừng phạt kinh tế",
      "Mỹ đã thắng hoàn toàn trên chiến trường nên chủ động ký hiệp định để rút quân trong danh dự"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ tới chuỗi thất bại của Mỹ trên cả chiến trường và bàn đàm phán.",
    "explanation": "Sau nhiều thất bại quân sự (Mậu Thân 1968, tiến công chiến lược 1972, đặc biệt là “Điện Biên Phủ trên không” 12-1972), Mỹ bị tiêu hao nặng về người và của, ngân sách khổng lồ; phong trào phản chiến mạnh mẽ trong nước Mỹ và thế giới; Mỹ bị cô lập quốc tế, Níchxơn cần kết thúc chiến tranh để rút quân và điều chỉnh chiến lược toàn cầu (hòa hoãn với Liên Xô, Trung Quốc).\nMỹ không thắng hoàn toàn, Liên hợp quốc không ép buộc, và viện trợ của các nước XHCN cho Việt Nam vẫn tiếp tục."
  },
  {
    "id": "HIST12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bài học ngoại giao",
    "category": "application",
    "difficulty": "hard",
    "question": "Bài học quan trọng nhất về ngoại giao rút ra từ cuộc đàm phán Pari (1968 - 1973) là gì?",
    "options": [
      "Chỉ dựa vào sự giúp đỡ của nước ngoài, giao toàn bộ việc đàm phán cho các nước lớn thay mặt Việt Nam",
      "Kết hợp chặt chẽ đấu tranh quân sự, chính trị và ngoại giao, “vừa đánh vừa đàm”, kiên định mục tiêu nhưng linh hoạt về sách lược",
      "Nhượng bộ tối đa về mọi vấn đề để sớm kết thúc chiến tranh, kể cả vấn đề độc lập, thống nhất và chủ quyền, nhằm đổi lấy sự ủng hộ rộng rãi của cộng đồng quốc tế và các nước lớn",
      "Chỉ cần đàm phán ngoại giao, không cần đấu tranh quân sự, vì sức mạnh nằm ở bàn đàm phán"
    ],
    "correctIndex": 1,
    "hint": "Thế trên bàn đàm phán phụ thuộc vào thắng lợi trên chiến trường.",
    "explanation": "Thắng lợi ngoại giao tại Pari được xây dựng trên thắng lợi trên chiến trường (Mậu Thân, 1972, Điện Biên Phủ trên không) và sự ủng hộ của nhân dân thế giới. Bài học: kết hợp đấu tranh quân sự, chính trị, ngoại giao; kiên định mục tiêu độc lập, thống nhất nhưng linh hoạt về sách lược; tranh thủ đoàn kết quốc tế.\nChỉ đàm phán không đấu tranh quân sự hay chỉ dựa vào nước ngoài đều sai; nhượng bộ tối đa trái với nguyên tắc độc lập tự chủ."
  },
  {
    "id": "HIST12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thắng Phước Long",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chiến thắng Phước Long (6-1-1975) có ý nghĩa gì đối với quyết tâm giải phóng miền Nam?",
    "options": [
      "Buộc Mỹ ném bom trở lại miền Bắc và đưa quân Mỹ quay lại miền Nam để cứu chính quyền Sài Gòn",
      "Giải phóng hoàn toàn Đông Nam Bộ, mở đường tiến thẳng vào Sài Gòn và kết thúc chiến tranh",
      "Thăm dò khả năng can thiệp của Mỹ, chứng tỏ quân Sài Gòn suy yếu, củng cố quyết tâm giải phóng miền Nam",
      "Chấm dứt chiến tranh ở miền Nam, buộc chính quyền Sài Gòn ký hiệp định ngừng bắn với Chính phủ Cách mạng lâm thời"
    ],
    "correctIndex": 2,
    "hint": "Đây là chiến dịch đầu tiên của ta ở Đông Nam Bộ đầu năm 1975, sau khi Mỹ đã rút quân (1973).",
    "explanation": "Đầu năm 1975, quân ta mở chiến dịch Phước Long (13-12-1974 đến 6-1-1975), giải phóng toàn tỉnh Phước Long, thăm dò phản ứng của Mỹ và chính quyền Sài Gòn. Mỹ không dám can thiệp quân sự trở lại; quân Sài Gòn lộ rõ sự suy yếu, củng cố quyết tâm của Bộ Chính trị trong việc hoàn thành giải phóng miền Nam sớm hơn dự kiến.\nTrận Phước Long không phải chấm dứt chiến tranh hay giải phóng hoàn toàn Đông Nam Bộ, và Mỹ không ném bom lại miền Bắc."
  },
  {
    "id": "HIST12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Kế hoạch giải phóng miền Nam của Bộ Chính trị",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hội nghị Bộ Chính trị (12-1974 đến 1-1975) đề ra kế hoạch chiến lược nào để giải phóng miền Nam?",
    "options": [
      "Chỉ xây dựng miền Bắc, tạm ngừng đấu tranh vũ trang ở miền Nam để thực hiện Hiệp định Pari",
      "Chỉ giải phóng miền Nam vào năm 1980, sau khi hoàn thành kế hoạch 5 năm xây dựng miền Bắc",
      "Chờ Mỹ tái can thiệp bằng quân sự mới tiến công, đồng thời tranh thủ đàm phán với chính quyền Sài Gòn",
      "Giải phóng miền Nam trong hai năm 1975 - 1976; nếu thời cơ đến thì giải phóng ngay trong năm 1975"
    ],
    "correctIndex": 3,
    "hint": "Kế hoạch có hai phương án thời gian: hai năm, hoặc nhanh hơn nếu thời cơ đến.",
    "explanation": "Hội nghị Bộ Chính trị mở rộng (18-12-1974 đến 8-1-1975) xác định kế hoạch giải phóng miền Nam trong hai năm 1975-1976; nếu thời cơ đến vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam trong năm 1975. Sau thắng lợi Phước Long và Buôn Ma Thuột, Bộ Chính trị đã quyết định giải phóng miền Nam ngay trong mùa xuân 1975.\nPhương án 1980 không có trong nghị quyết; Đảng không tạm ngừng đấu tranh miền Nam, cũng không chờ Mỹ tái can thiệp."
  },
  {
    "id": "HIST12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Mở màn chiến dịch Tây Nguyên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến dịch Tây Nguyên (mở màn Tổng tiến công Xuân 1975) bắt đầu bằng trận đánh nào, vào ngày nào?",
    "options": [
      "Trận Huế - Thừa Thiên, ngày 26-3-1975",
      "Trận Buôn Ma Thuột, ngày 10-3-1975",
      "Trận Xuân Lộc (Đồng Nai), ngày 9-4-1975",
      "Trận Đà Nẵng, ngày 29-3-1975, giải phóng thành phố"
    ],
    "correctIndex": 1,
    "hint": "Ta chọn đánh vào thị xã nằm ở trung tâm Tây Nguyên mà địch sơ hở.",
    "explanation": "Ngày 10-3-1975, quân ta nổ súng tiến công thị xã Buôn Ma Thuột (Đắk Lắk), mở màn chiến dịch Tây Nguyên và cuộc Tổng tiến công và nổi dậy Xuân 1975; ngày 11-3, ta làm chủ hoàn toàn thị xã.\n- Xuân Lộc: 9 đến 21-4-1975.\n- Huế được giải phóng ngày 26-3-1975.\n- Đà Nẵng được giải phóng ngày 29-3-1975.\nDo vậy trận mở màn là Buôn Ma Thuột (10-3-1975)."
  },
  {
    "id": "HIST12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vì sao chọn Buôn Ma Thuột",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Bộ Chính trị và Bộ chỉ huy chiến dịch chọn Buôn Ma Thuột làm đột phá điểm của chiến dịch Tây Nguyên?",
    "options": [
      "Vì đây là nơi tập trung chủ lực mạnh nhất của quân Sài Gòn ở Tây Nguyên, tiêu diệt được sẽ làm sụp đổ cả miền Nam",
      "Vì gần Sài Gòn nhất nên từ đó có thể tiến thẳng đến Sài Gòn chỉ trong vài ngày",
      "Vị trí chiến lược quan trọng, lực lượng địch mỏng và sơ hở; ta nghi binh ở Plây Cu, Kon Tum để thu hút địch",
      "Vì có nhiều căn cứ quân sự của Mỹ nên đánh chiếm sẽ buộc Mỹ trở lại can thiệp, tạo điều kiện cho ta"
    ],
    "correctIndex": 2,
    "hint": "Ta dùng nghệ thuật nghi binh, tạo bất ngờ về hướng tiến công.",
    "explanation": "Buôn Ma Thuột là trung tâm chiến lược của Tây Nguyên, hệ thống phòng thủ yếu, lực lượng địch mỏng (chủ lực đóng ở Plây Cu, Kon Tum). Ta tung tin đánh Plây Cu, Kon Tum để địch tập trung ở đó, rồi bất ngờ tiến công Buôn Ma Thuột, đánh vào chỗ yếu, hiểm của địch, tạo nên thắng lợi quyết định, dẫn đến sự tan rã của quân địch ở Tây Nguyên.\nBuôn Ma Thuột không phải nơi địch mạnh nhất, không phải nơi gần Sài Gòn nhất và Mỹ đã rút quân từ 1973."
  },
  {
    "id": "HIST12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Giải phóng Huế và Đà Nẵng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Huế và Đà Nẵng được giải phóng vào ngày nào trong Tổng tiến công Xuân 1975?",
    "options": [
      "Huế ngày 1-4-1975, Đà Nẵng ngày 3-4-1975",
      "Huế ngày 30-4-1975, Đà Nẵng ngày 2-5-1975",
      "Huế ngày 10-3-1975, Đà Nẵng ngày 11-3-1975",
      "Huế ngày 26-3-1975, Đà Nẵng ngày 29-3-1975"
    ],
    "correctIndex": 3,
    "hint": "Sau Tây Nguyên, ta mở chiến dịch Huế - Đà Nẵng từ 21-3-1975.",
    "explanation": "Sau thắng lợi Tây Nguyên, quân ta mở chiến dịch Huế - Đà Nẵng (21-3-1975). Quân ta giải phóng Huế ngày 26-3-1975, giải phóng Đà Nẵng ngày 29-3-1975, tiêu diệt và làm tan rã khoảng 100.000 quân địch trong vùng. Đến đầu tháng 4-1975, các tỉnh duyên hải miền Trung như Quy Nhơn, Nha Trang, Cam Ranh lần lượt được giải phóng.\nNgày 10-3-1975 là ngày mở màn Buôn Ma Thuột; 30-4-1975 là ngày giải phóng Sài Gòn; 2-5-1975 miền Nam hoàn toàn giải phóng sau khi quân ta giải phóng các đảo cuối cùng."
  },
  {
    "id": "HIST12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến dịch Hồ Chí Minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiến dịch Hồ Chí Minh bắt đầu vào thời gian nào?",
    "options": [
      "Ngày 30-4-1975, lúc 11 giờ 30 phút",
      "Ngày 21-3-1975, mở màn chiến dịch Huế - Đà Nẵng",
      "17 giờ ngày 26-4-1975",
      "Ngày 10-3-1975, mở màn chiến dịch Tây Nguyên"
    ],
    "correctIndex": 2,
    "hint": "Chiến dịch được đặt tên Hồ Chí Minh nhân dịp 85 năm ngày sinh của Người.",
    "explanation": "Chiến dịch giải phóng Sài Gòn - Gia Định, mang tên Chiến dịch Hồ Chí Minh, nổ súng lúc 17 giờ ngày 26-4-1975. Năm cánh quân (Quân đoàn 1, 2, 3, 4 và Đoàn 232) tiến vào Sài Gòn từ nhiều hướng, đánh chiếm các mục tiêu quan trọng.\n- 30-4-1975: ngày chiến dịch kết thúc thắng lợi.\n- 10-3-1975: mở màn chiến dịch Tây Nguyên.\n- 21-3-1975: mở chiến dịch Huế - Đà Nẵng."
  },
  {
    "id": "HIST12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày 30-4-1975",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự kiện nào đánh dấu sự kết thúc cuộc kháng chiến chống Mỹ, cứu nước vào ngày 30-4-1975?",
    "options": [
      "Giải phóng Huế và Đà Nẵng, quân đội Sài Gòn tan rã hoàn toàn ở Quân khu I và Quân khu II",
      "Xe tăng giải phóng húc đổ cổng Dinh Độc Lập, cờ giải phóng tung bay trên nóc dinh lúc 11 giờ 30 phút, Dương Văn Minh đầu hàng vô điều kiện",
      "Quân Mỹ hoàn tất việc rút khỏi Việt Nam và ký văn bản bàn giao toàn bộ căn cứ quân sự cho chính quyền Sài Gòn, kết thúc sự hiện diện quân sự của Mỹ ở Đông Nam Á, đồng thời Quốc hội Mỹ chính thức tuyên bố chấm dứt chiến tranh",
      "Ký Hiệp định Pari tại Pari, chấm dứt chiến tranh và lập lại hòa bình ở Việt Nam, Mỹ rút hết quân"
    ],
    "correctIndex": 1,
    "hint": "Tổng thống cuối cùng của chính quyền Sài Gòn phải tuyên bố đầu hàng.",
    "explanation": "Sáng 30-4-1975, các cánh quân tiến vào trung tâm Sài Gòn; xe tăng húc đổ cổng Dinh Độc Lập, lá cờ cách mạng được cắm trên nóc dinh lúc 11 giờ 30 phút; Tổng thống Dương Văn Minh tuyên bố đầu hàng vô điều kiện, chính quyền Sài Gòn sụp đổ hoàn toàn. Sau đó ta giải phóng các đảo, đến 2-5-1975 miền Nam hoàn toàn giải phóng.\nQuân Mỹ rút khỏi Việt Nam ngày 29-3-1973; Hiệp định Pari ký ngày 27-1-1973; Huế giải phóng ngày 26-3-1975."
  },
  {
    "id": "HIST12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phương châm Thần tốc, táo bạo, bất ngờ, chắc thắng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phương châm hành động của chiến dịch Hồ Chí Minh là gì?",
    "options": [
      "Thần tốc, táo bạo, bất ngờ, chắc thắng",
      "Đánh chắc, tiến chắc, tiêu diệt từng cụm cứ điểm",
      "Vây lấn, tiến công từ từ, tránh tổn thất lực lượng",
      "Đánh nhanh, giải quyết nhanh, kết thúc trong vài tuần"
    ],
    "correctIndex": 0,
    "hint": "Bộ Chính trị ra lệnh tranh thủ từng giờ, từng phút, xốc tới giải phóng miền Nam trước khi địch kịp củng cố.",
    "explanation": "Phương châm của chiến dịch Hồ Chí Minh là “thần tốc, táo bạo, bất ngờ, chắc thắng”, thể hiện quyết tâm tận dụng thời cơ, giành thắng lợi nhanh nhất trước khi địch kịp củng cố, hạn chế thiệt hại cho nhân dân. Bộ Chính trị chỉ đạo: “Một ngày bằng 20 năm”.\n“Đánh chắc, tiến chắc” là phương châm ở chiến dịch Điện Biên Phủ (1954); “Đánh nhanh, giải quyết nhanh” là phương châm ban đầu của Điện Biên Phủ trước khi thay đổi; phương án vây lấn không phù hợp với thời cơ."
  },
  {
    "id": "HIST12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ý nghĩa lịch sử của cuộc kháng chiến chống Mỹ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lịch sử to lớn nhất của cuộc kháng chiến chống Mỹ, cứu nước (1954 - 1975) là gì?",
    "options": [
      "Giúp Mỹ thay đổi đường lối đối ngoại ngay lập tức, từ bỏ chiến lược toàn cầu chống cộng sản trên thế giới",
      "Chấm dứt hoàn toàn Chiến tranh lạnh, mở ra trật tự thế giới đa cực và xóa bỏ chủ nghĩa đế quốc trên toàn thế giới",
      "Kết thúc 21 năm kháng chiến chống Mỹ, hoàn thành cách mạng dân tộc dân chủ nhân dân, thống nhất đất nước, mở ra kỉ nguyên độc lập, thống nhất, cả nước đi lên chủ nghĩa xã hội",
      "Đưa Việt Nam trở thành một cường quốc quân sự và kinh tế trong khu vực, kết thúc mọi tranh chấp biên giới, hải đảo với các nước láng giềng, đồng thời xóa bỏ hoàn toàn mọi tàn dư của chiến tranh trên toàn đất nước"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ tới tuyên bố thống nhất đất nước năm 1976.",
    "explanation": "Thắng lợi kháng chiến chống Mỹ kết thúc 21 năm kháng chiến, chấm dứt ách thống trị của chủ nghĩa thực dân cũ và mới ở nước ta, hoàn thành cách mạng dân tộc dân chủ nhân dân trong cả nước, thống nhất đất nước, mở ra kỉ nguyên độc lập, thống nhất, cả nước đi lên chủ nghĩa xã hội; cổ vũ phong trào giải phóng dân tộc thế giới và làm suy yếu chủ nghĩa đế quốc.\nChiến tranh lạnh kết thúc 1989-1991 và Việt Nam chưa phải siêu cường; Mỹ cũng không thay đổi chính sách ngay."
  },
  {
    "id": "HIST12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên nhân thắng lợi của kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguyên nhân quyết định nhất đưa tới thắng lợi của cuộc kháng chiến chống Mỹ, cứu nước là gì?",
    "options": [
      "Sự lãnh đạo đúng đắn của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh, với đường lối chính trị, quân sự độc lập, tự chủ, sáng tạo",
      "Sự giúp đỡ trực tiếp bằng quân đội và vũ khí hiện đại của Liên Xô và Trung Quốc ngay trên chiến trường miền Nam, quyết định kết thúc chiến tranh",
      "Hiệp định Pari năm 1973, vì buộc Mỹ rút quân và cam kết không can thiệp trở lại vào công việc nội bộ của Việt Nam",
      "Sự suy yếu của chính quyền Mỹ do mâu thuẫn nội bộ và khủng hoảng kinh tế, buộc Mỹ phải rút khỏi Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Các nguyên nhân khách quan chỉ là điều kiện; nguyên nhân chủ quan là then chốt.",
    "explanation": "Nguyên nhân quyết định là sự lãnh đạo của Đảng với đường lối đúng đắn, độc lập, tự chủ, sáng tạo; kết hợp sức mạnh của miền Bắc (hậu phương lớn) và miền Nam (tiền tuyến lớn), tinh thần yêu nước của nhân dân, tình đoàn kết ba nước Đông Dương và sự ủng hộ, giúp đỡ của các nước XHCN và nhân dân thế giới.\nLiên Xô không đưa quân trực tiếp; sự suy yếu của Mỹ là điều kiện thuận lợi; Hiệp định Pari là kết quả chứ không phải nguyên nhân quyết định."
  },
  {
    "id": "HIST12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hội nghị Hiệp thương chính trị 1975",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội nghị hiệp thương chính trị của đại biểu hai miền Nam - Bắc (15 đến 21-11-1975) ở Sài Gòn quyết định điều gì?",
    "options": [
      "Giải thể Đảng Lao động Việt Nam và Mặt trận Dân tộc giải phóng, sáp nhập thành một chính đảng mới",
      "Nhất trí về chủ trương, biện pháp thống nhất đất nước về mặt nhà nước, tổ chức tổng tuyển cử bầu Quốc hội chung",
      "Quyết định đổi tên nước thành Cộng hòa nhân dân Việt Nam và chuyển thủ đô vào Sài Gòn, thành lập chính phủ liên bang",
      "Thành lập hai nhà nước riêng biệt, tồn tại song song và hợp tác lâu dài trong khuôn khổ liên bang"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị chuẩn bị cho việc thống nhất nước về mặt nhà nước.",
    "explanation": "Từ 15 đến 21-11-1975, Hội nghị hiệp thương chính trị của đại biểu hai miền họp ở Sài Gòn, nhất trí hoàn toàn về chủ trương, biện pháp thống nhất đất nước về mặt nhà nước, đồng thời thống nhất tổ chức tổng tuyển cử bầu Quốc hội chung của cả nước.\nHội nghị không chủ trương thành lập hai nhà nước riêng, không giải thể Đảng; tên nước được quyết định tại kì họp Quốc hội khóa VI (7-1976)."
  },
  {
    "id": "HIST12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng tuyển cử 25-4-1976",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộc tổng tuyển cử bầu Quốc hội chung của cả nước được tiến hành vào ngày nào?",
    "options": [
      "6-1-1946",
      "25-4-1976",
      "30-4-1975",
      "2-7-1976"
    ],
    "correctIndex": 1,
    "hint": "Cuộc bầu cử diễn ra đúng một năm sau chiến thắng giải phóng miền Nam (gần ngày 30-4).",
    "explanation": "Ngày 25-4-1976, hơn 23 triệu cử tri cả nước đi bầu Quốc hội chung (khóa VI), thực hiện quyền làm chủ, hoàn thành thống nhất đất nước về mặt nhà nước; Quốc hội khóa VI họp kì đầu (24-6 đến 3-7-1976).\n- 6-1-1946: Tổng tuyển cử bầu Quốc hội đầu tiên.\n- 30-4-1975: giải phóng hoàn toàn miền Nam.\n- 2-7-1976: Quốc hội quyết định tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam."
  },
  {
    "id": "HIST12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tên nước CHXHCN Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quốc hội khóa VI (kì họp 24-6 đến 3-7-1976) đã quyết định điều gì quan trọng?",
    "options": [
      "Thành lập Đảng Cộng sản Việt Nam, thông qua Cương lĩnh chính trị đầu tiên và bầu Ban Chấp hành Trung ương, chọn Tổng Bí thư của Đảng và thông qua Hiến pháp mới của nước Việt Nam thống nhất",
      "Chuyển thủ đô vào Sài Gòn, đổi tên thành Thành phố Hồ Chí Minh, đặt quốc kì mới và quốc ca mới cho nước thống nhất",
      "Đặt tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam, thủ đô Hà Nội, quốc kì cờ đỏ sao vàng, quốc ca Tiến quân ca; đổi tên Sài Gòn - Gia Định thành Thành phố Hồ Chí Minh",
      "Đổi tên nước thành Cộng hòa dân chủ nhân dân Việt Nam, giữ nguyên quốc kì, thủ đô và quốc ca của nước Việt Nam Dân chủ Cộng hòa"
    ],
    "correctIndex": 2,
    "hint": "Tên nước mới thể hiện mục tiêu chủ nghĩa xã hội của cả nước.",
    "explanation": "Ngày 2-7-1976, Quốc hội khóa VI quyết định đặt tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam, quy định quốc kì (cờ đỏ sao vàng), quốc ca (Tiến quân ca), quốc huy, thủ đô là Hà Nội, và đổi tên thành phố Sài Gòn - Gia Định thành Thành phố Hồ Chí Minh. Việc đặt tên nước hoàn thành thống nhất đất nước về mặt nhà nước.\nĐảng Cộng sản Việt Nam đổi tên từ Đảng Lao động Việt Nam tại Đại hội IV (12-1976); thủ đô vẫn là Hà Nội."
  },
  {
    "id": "HIST12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đại hội IV của Đảng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đại hội đại biểu toàn quốc lần thứ IV của Đảng (12-1976) có những quyết định nổi bật nào?",
    "options": [
      "Thông qua Cương lĩnh xây dựng đất nước trong thời kì quá độ lên CNXH và tổng kết 5 năm xây dựng",
      "Đổi tên Đảng thành Đảng Cộng sản Việt Nam; đề ra đường lối xây dựng CNXH trong cả nước và kế hoạch 5 năm 1976-1980",
      "Quyết định đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước gắn với phát triển kinh tế tri thức",
      "Chủ trương đổi mới toàn diện đất nước, chuyển sang kinh tế thị trường, mở rộng hợp tác quốc tế và khoán sản phẩm trong nông nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Đại hội họp sau khi hoàn thành thống nhất đất nước về mặt nhà nước.",
    "explanation": "Đại hội IV (14 đến 20-12-1976) họp ở Hà Nội, quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam, đề ra đường lối xây dựng chủ nghĩa xã hội trong cả nước, kế hoạch 5 năm lần thứ hai (1976-1980). Kế hoạch này không đạt mục tiêu, kinh tế - xã hội lâm vào khó khăn.\nĐổi mới toàn diện thuộc Đại hội VI (12-1986); Cương lĩnh quá độ lên CNXH thuộc Đại hội VII (6-1991); đẩy mạnh CNH, HĐH thuộc Đại hội VIII (6-1996)."
  },
  {
    "id": "HIST12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến tranh biên giới Tây Nam",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năm 1978 - 1979, việc quân tình nguyện Việt Nam phối hợp với lực lượng cách mạng Campuchia tiến công lật đổ chế độ Pôn Pốt có kết quả như thế nào?",
    "options": [
      "Chiếm đóng Campuchia vĩnh viễn, sáp nhập lãnh thổ Campuchia vào Việt Nam để thành lập liên bang Đông Dương, đặt Campuchia dưới sự cai quản trực tiếp của chính phủ Việt Nam",
      "Ngày 7-1-1979, giải phóng Phnôm Pênh, lật đổ chế độ diệt chủng Pôn Pốt - Iêng Xary, cứu nhân dân Campuchia khỏi họa diệt chủng",
      "Kết thúc chiến tranh biên giới phía Bắc, buộc Trung Quốc rút quân khỏi sáu tỉnh biên giới Việt Nam",
      "Gây ra chiến tranh với Thái Lan, buộc Việt Nam phải rút quân khỏi Campuchia ngay trong năm 1979"
    ],
    "correctIndex": 1,
    "hint": "Việt Nam phải tự vệ trước các cuộc tấn công của lực lượng Khơ-me Đỏ vào biên giới Tây Nam từ 1977.",
    "explanation": "Từ 1977, tập đoàn Khơ-me Đỏ do Pôn Pốt cầm đầu tiến hành cuộc chiến tranh xâm lấn biên giới Tây Nam của Việt Nam, đồng thời thi hành chính sách diệt chủng ở Campuchia. Việt Nam đã phản công tự vệ, phối hợp lực lượng cách mạng Campuchia, giải phóng Phnôm Pênh ngày 7-1-1979, lật đổ chế độ Pôn Pốt, cứu nhân dân Campuchia khỏi họa diệt chủng.\nViệt Nam không chiếm đóng vĩnh viễn (rút quân vào 1989), không gây chiến với Thái Lan; chiến tranh biên giới phía Bắc nổ ra ngày 17-2-1979 là sự kiện khác."
  },
  {
    "id": "HIST12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến tranh biên giới phía Bắc 1979",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngày 17-2-1979, sự kiện nào xảy ra ở biên giới phía Bắc của Việt Nam?",
    "options": [
      "Trung Quốc viện trợ vũ khí và lương thực cho Việt Nam sau khi Việt Nam giải phóng Campuchia",
      "Hai nước ký hiệp định biên giới Việt - Trung, kết thúc chiến tranh biên giới lâu dài",
      "Trung Quốc huy động hàng chục vạn quân tiến công sáu tỉnh biên giới Việt Nam",
      "Việt Nam tiến công sang lãnh thổ Trung Quốc nhằm giải phóng các đảo ở Biển Đông thuộc Trung Quốc"
    ],
    "correctIndex": 2,
    "hint": "Cuộc xung đột diễn ra sau khi Việt Nam giúp Campuchia lật đổ chế độ Pôn Pốt.",
    "explanation": "Ngày 17-2-1979, Trung Quốc huy động hàng chục vạn quân tiến công sáu tỉnh biên giới phía Bắc nước ta (Lạng Sơn, Cao Bằng, Lào Cai, Hà Tuyên, Lai Châu, Quảng Ninh…), gây thiệt hại nặng nề. Quân dân ta chiến đấu anh dũng bảo vệ biên giới; ngày 5-3-1979 Trung Quốc tuyên bố rút quân, đến 18-3 hoàn thành rút.\nViệt Nam không tiến công Trung Quốc, không có viện trợ, và chưa ký hiệp định biên giới (hiệp ước biên giới trên đất liền Việt - Trung ký năm 1999)."
  },
  {
    "id": "HIST12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Việt Nam gia nhập Hội đồng tương trợ kinh tế",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong hoạt động đối ngoại những năm 1976 - 1978, Việt Nam gia nhập Hội đồng tương trợ kinh tế (SEV) vào thời gian nào?",
    "options": [
      "Tháng 6-1978",
      "Năm 1949",
      "Tháng 7-1995",
      "Năm 1991"
    ],
    "correctIndex": 0,
    "hint": "Việt Nam gia nhập Liên hợp quốc năm 1977 và ký Hiệp ước hữu nghị với Liên Xô tháng 11-1978.",
    "explanation": "Sau thống nhất, Việt Nam đẩy mạnh quan hệ với các nước XHCN và tổ chức quốc tế: gia nhập Liên hợp quốc (20-9-1977), gia nhập Hội đồng tương trợ kinh tế - SEV (tháng 6-1978), ký Hiệp ước hữu nghị và hợp tác với Liên Xô (3-11-1978). Điều này giúp nhận viện trợ trong thời kì khó khăn nhưng cũng làm Việt Nam phụ thuộc vào khối XHCN.\nSEV thành lập năm 1949 (không phải thời điểm VN gia nhập), giải thể năm 1991; tháng 7-1995 Việt Nam gia nhập ASEAN."
  },
  {
    "id": "HIST12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên nhân khó khăn kinh tế - xã hội 1976 - 1985",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ quan chủ yếu dẫn tới tình trạng khủng hoảng kinh tế - xã hội ở Việt Nam sau 1975 là gì?",
    "options": [
      "Thiên tai liên tục xảy ra trên cả nước nhiều năm liền và các nước bạn cắt viện trợ, không có sự điều tiết của Nhà nước nên mùa màng thất bát",
      "Sự giúp đỡ quá nhiều của nước ngoài làm cho nền kinh tế phụ thuộc, mất tính tự lực tự cường",
      "Dân số quá ít, thiếu lao động trầm trọng cho công nghiệp và nông nghiệp, nên không đủ sức sản xuất",
      "Sai lầm chủ quan, duy ý chí, duy trì cơ chế quan liêu bao cấp, nóng vội trong xây dựng chủ nghĩa xã hội"
    ],
    "correctIndex": 3,
    "hint": "Đại hội VI (1986) đã thẳng thắn nêu ra nguyên nhân chủ quan.",
    "explanation": "Kinh tế - xã hội sau 1975 gặp khó khăn do hậu quả chiến tranh, bị bao vây, cấm vận; nhưng nguyên nhân chủ quan quan trọng nhất là những sai lầm trong chủ trương và chính sách lớn: duy trì cơ chế tập trung quan liêu bao cấp, nóng vội xây dựng CNXH, mắc bệnh chủ quan duy ý chí; công tác quản lí yếu kém. Đại hội VI (12-1986) đã thẳng thắn đánh giá như vậy.\nThiên tai, viện trợ nước ngoài hay dân số quá ít đều không phải nguyên nhân chủ yếu được nêu."
  },
  {
    "id": "HIST12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Chỉ thị 100 về khoán sản phẩm (1981)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chỉ thị 100 của Ban Bí thư (1-1981) về khoán sản phẩm đến nhóm và người lao động trong hợp tác xã có ý nghĩa gì?",
    "options": [
      "Là bước đột phá ban đầu của đổi mới nông nghiệp, tạo động lực cho sản xuất, phá vỡ phần nào cơ chế quan liêu bao cấp",
      "Xóa bỏ hoàn toàn hợp tác xã, giao toàn bộ ruộng đất và tư liệu sản xuất cho tư nhân sở hữu",
      "Thực hiện thị trường tự do hoàn toàn trong nông nghiệp, bãi bỏ mọi sự quản lí của Nhà nước về giá cả, thu mua và xuất khẩu nông sản, giải thể toàn bộ hợp tác xã trong cả nước",
      "Đánh dấu mở đầu công cuộc Đổi mới toàn diện, chuyển sang kinh tế thị trường nhiều thành phần"
    ],
    "correctIndex": 0,
    "hint": "Đây là mầm mống của Khoán 10 sau này.",
    "explanation": "Chỉ thị 100-CT/TW (13-1-1981) của Ban Bí thư thực hiện khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp, gắn lợi ích của nông dân với sản phẩm cuối cùng, kích thích sản xuất, đạt mức tăng lương thực nhất định. Đây là bước đột phá ban đầu của đổi mới trong nông nghiệp, tiền đề của Khoán 10 (1988).\nChỉ thị không xóa bỏ hợp tác xã, chưa phải Đổi mới toàn diện (từ Đại hội VI 1986) và chưa phải thị trường tự do hoàn toàn."
  },
  {
    "id": "HIST12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cải cách giá - lương - tiền 1985",
    "category": "application",
    "difficulty": "hard",
    "question": "Cuộc cải cách giá - lương - tiền (9-1985) có kết quả như thế nào và đem lại bài học gì?",
    "options": [
      "Giúp đất nước thoát khỏi khủng hoảng kinh tế - xã hội, tạo tiền đề cho Đại hội VI thông qua đường lối Đổi mới, đồng thời xóa bỏ hoàn toàn chế độ tem phiếu và cơ chế bao cấp trong cả nước",
      "Chỉ ảnh hưởng đến một vài địa phương, không tác động đến nền kinh tế quốc dân, nên không rút ra bài học gì",
      "Thất bại, gây lạm phát cao, rối loạn thị trường; cho thấy cần chuyển đổi cơ chế quản lí kinh tế một cách toàn diện, đồng bộ",
      "Thành công hoàn toàn, kiềm chế được lạm phát và ổn định đời sống nhân dân từ đầu năm 1986"
    ],
    "correctIndex": 2,
    "hint": "Cuộc cải cách này được tiến hành không đồng bộ và thiếu chuẩn bị.",
    "explanation": "Cuối năm 1985, Nhà nước tiến hành cải cách giá - lương - tiền (đổi tiền ngày 14-9-1985), nhưng thực hiện nóng vội, thiếu đồng bộ, không dựa trên thực tế; hậu quả là lạm phát phi mã, thị trường rối loạn, đời sống nhân dân khó khăn. Điều này cho thấy tính tất yếu của việc đổi mới tư duy và cơ chế quản lí kinh tế một cách toàn diện, đồng bộ - bài học dẫn tới Đại hội VI (12-1986).\nCác phương án thành công hoặc chỉ ảnh hưởng cục bộ đều không đúng với thực tế."
  },
  {
    "id": "HIST12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đại hội VI của Đảng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đại hội đại biểu toàn quốc lần thứ VI của Đảng (12-1986) có quyết định nào đặc biệt quan trọng?",
    "options": [
      "Quyết định thống nhất đất nước về mặt nhà nước",
      "Chủ trương kháng chiến chống Pháp",
      "Khởi xướng công cuộc Đổi mới toàn diện đất nước",
      "Thành lập Đảng Lao động Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Đại hội diễn ra từ 15 đến 18-12-1986 và bầu Nguyễn Văn Linh làm Tổng bí thư.",
    "explanation": "Đại hội VI (15 đến 18-12-1986) thẳng thắn nhìn nhận những sai lầm, khởi xướng công cuộc Đổi mới toàn diện đất nước, lấy đổi mới kinh tế làm trọng tâm, đổi mới tư duy, đặc biệt tư duy kinh tế; bầu Nguyễn Văn Linh làm Tổng bí thư.\n- Đảng Lao động Việt Nam thành lập từ Đại hội II (1951).\n- Kháng chiến chống Pháp phát động 19-12-1946.\n- Thống nhất đất nước về mặt nhà nước hoàn thành năm 1976."
  },
  {
    "id": "HIST12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên nhân của Đổi mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân quan trọng nhất dẫn đến công cuộc Đổi mới ở Việt Nam (từ 1986) là gì?",
    "options": [
      "Việt Nam đã trở thành nước công nghiệp phát triển, nên cần đổi mới để hội nhập kinh tế thế giới",
      "Đất nước lâm vào khủng hoảng kinh tế - xã hội trầm trọng do sai lầm trong chủ trương, chính sách, cùng tình hình thế giới có nhiều biến động",
      "Mỹ yêu cầu Việt Nam thay đổi cơ chế kinh tế để đổi lấy việc bãi bỏ cấm vận và bình thường hóa quan hệ, đồng thời Liên Xô và các nước Đông Âu cắt toàn bộ viện trợ kinh tế cho Việt Nam",
      "Liên hợp quốc áp đặt cải cách kinh tế - chính trị đối với Việt Nam thông qua nghị quyết của Đại hội đồng"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ tới tình hình 1976-1985: lạm phát cao, thiếu lương thực, đời sống khó khăn.",
    "explanation": "Sau 1975, đất nước gặp nhiều khó khăn do hậu quả chiến tranh, bao vây cấm vận và những sai lầm chủ quan duy ý chí, cơ chế quản lí tập trung quan liêu bao cấp; lạm phát phi mã, thiếu thốn nghiêm trọng; trong khi thế giới có cuộc cách mạng khoa học - công nghệ, xu thế hòa bình, hợp tác, và các nước XHCN lâm vào khủng hoảng. Do vậy, Đổi mới là yêu cầu bức thiết, tất yếu.\nMỹ, Liên hợp quốc không áp đặt Đổi mới; Việt Nam lúc đó là một nước nghèo."
  },
  {
    "id": "HIST12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nội dung đổi mới kinh tế",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nội dung cốt lõi của đổi mới kinh tế theo Đại hội VI (1986) là gì?",
    "options": [
      "Xóa bỏ hoàn toàn kinh tế nhà nước, chỉ phát triển kinh tế tư nhân và vận hành hoàn toàn theo cơ chế thị trường tự do, không còn sự quản lí của Nhà nước và không có kế hoạch hóa phát triển kinh tế",
      "Đóng cửa nền kinh tế, ngừng quan hệ kinh tế đối ngoại để tự lực cánh sinh, tập trung phát triển công nghiệp nặng",
      "Chuyển nền kinh tế kế hoạch hóa tập trung quan liêu bao cấp sang kinh tế hàng hóa nhiều thành phần, vận hành theo cơ chế thị trường có sự quản lí của Nhà nước",
      "Chỉ phát triển kinh tế tập thể, quốc hữu hóa toàn bộ các cơ sở kinh tế tư nhân và nâng cao vai trò của kế hoạch hóa"
    ],
    "correctIndex": 2,
    "hint": "Cơ chế mới là cơ chế thị trường nhưng có sự quản lí của Nhà nước.",
    "explanation": "Đại hội VI quyết định chuyển từ cơ chế kế hoạch hóa tập trung quan liêu bao cấp sang cơ chế hạch toán kinh doanh, nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước theo định hướng XHCN; điều chỉnh cơ cấu kinh tế, thực hiện ba chương trình kinh tế lớn.\nKhông xóa bỏ kinh tế nhà nước, không chỉ phát triển kinh tế tập thể, càng không đóng cửa, mà chủ trương mở cửa, hợp tác với bên ngoài."
  },
  {
    "id": "HIST12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ba chương trình kinh tế",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ba chương trình kinh tế lớn được Đại hội VI (1986) xác định là gì?",
    "options": [
      "Du lịch, ngân hàng, bảo hiểm và các ngành dịch vụ tài chính",
      "Lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu",
      "Công nghiệp nặng, quốc phòng, giáo dục - đào tạo nhân lực",
      "Năng lượng, giao thông vận tải, thông tin liên lạc và xây dựng"
    ],
    "correctIndex": 1,
    "hint": "Ba chương trình này nhằm giải quyết đời sống nhân dân và tăng nguồn ngoại tệ.",
    "explanation": "Đại hội VI xác định phải thực hiện bằng được ba chương trình kinh tế: lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu, vì đây là những lĩnh vực cấp thiết đối với đời sống nhân dân, đồng thời tạo tích lũy cho công nghiệp hóa.\nCác phương án còn lại (công nghiệp nặng - quốc phòng - giáo dục; du lịch - ngân hàng - bảo hiểm; năng lượng - giao thông - thông tin) không phải ba chương trình kinh tế được nêu trong Văn kiện Đại hội VI."
  },
  {
    "id": "HIST12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luật Đầu tư nước ngoài 1987",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việc Quốc hội thông qua Luật Đầu tư nước ngoài tại Việt Nam (12-1987) có ý nghĩa gì?",
    "options": [
      "Đóng cửa nền kinh tế với bên ngoài, hạn chế tối đa vốn và công nghệ nước ngoài để bảo vệ sản xuất trong nước, tập trung quan hệ với các nước xã hội chủ nghĩa",
      "Chấm dứt quan hệ kinh tế với các nước xã hội chủ nghĩa để chuyển hướng hoàn toàn sang các nước tư bản",
      "Quốc hữu hóa toàn bộ doanh nghiệp nước ngoài để tăng sở hữu nhà nước đối với các cơ sở sản xuất lớn",
      "Mở cửa thu hút vốn, công nghệ, kinh nghiệm quản lí từ nước ngoài, là bước quan trọng của chính sách đối ngoại mở cửa"
    ],
    "correctIndex": 3,
    "hint": "Luật ra đời một năm sau Đại hội VI, nhằm thực hiện đường lối mở cửa.",
    "explanation": "Ngày 29-12-1987, Quốc hội thông qua Luật Đầu tư nước ngoài tại Việt Nam, tạo hành lang pháp lí thu hút vốn, công nghệ và kinh nghiệm quản lí của nước ngoài, góp phần phát triển kinh tế, thể hiện chủ trương đa phương hóa, đa dạng hóa quan hệ đối ngoại, mở cửa hội nhập.\nLuật không nhằm đóng cửa, quốc hữu hóa hay cắt đứt quan hệ với các nước XHCN; ngược lại, Việt Nam mở rộng quan hệ với mọi nước."
  },
  {
    "id": "HIST12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Khoán 10",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nghị quyết 10 của Bộ Chính trị (4-1988), còn gọi là “Khoán 10”, có nội dung nổi bật nào?",
    "options": [
      "Xóa bỏ hoàn toàn quyền sở hữu toàn dân về đất đai, cho phép tư nhân mua bán ruộng đất tự do",
      "Tăng thuế nông nghiệp, thu mua nông sản theo giá nhà nước quy định để bảo đảm lương thực cho thành thị và các lực lượng vũ trang, bãi bỏ chế độ khoán sản phẩm",
      "Tập trung ruộng đất vào hợp tác xã, xóa bỏ kinh tế hộ gia đình và thu hồi ruộng đã giao cho nông dân",
      "Giao ruộng đất ổn định lâu dài (15 năm) cho hộ nông dân, thừa nhận hộ nông dân là đơn vị kinh tế tự chủ"
    ],
    "correctIndex": 3,
    "hint": "Chính sách này giúp Việt Nam từ thiếu lương thực thành nước xuất khẩu gạo.",
    "explanation": "Tháng 4-1988, Bộ Chính trị ra Nghị quyết 10 (Khoán 10): thừa nhận hộ nông dân là đơn vị kinh tế tự chủ, giao ruộng đất ổn định lâu dài (đến 15 năm) cho hộ nông dân, khoán sản phẩm đến hộ; nhờ đó giải phóng sức sản xuất nông nghiệp.\nChính sách không xóa quyền sở hữu toàn dân về đất đai, không tăng thuế mà còn khuyến khích sản xuất, và cũng không tập trung ruộng đất vào hợp tác xã."
  },
  {
    "id": "HIST12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thành tựu nông nghiệp thời Đổi mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Thành tựu nổi bật của nông nghiệp Việt Nam sau Khoán 10 (cuối thập niên 1980) là gì?",
    "options": [
      "Từ nước thiếu lương thực, năm 1989 Việt Nam trở thành nước xuất khẩu gạo",
      "Dừng sản xuất lúa gạo để chuyển sang trồng cây công nghiệp xuất khẩu như cà phê, cao su",
      "Phải nhập khẩu toàn bộ gạo và lương thực từ Liên Xô, Thái Lan để đảm bảo nhu cầu trong nước",
      "Đứng đầu thế giới về công nghiệp nặng, xuất khẩu máy móc và thiết bị cho các nước Đông Nam Á"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến mặt hàng nông sản chủ lực mà nước ta từng thiếu rồi có dư để bán ra nước ngoài.",
    "explanation": "Nhờ đổi mới cơ chế quản lí nông nghiệp (Khoán 10), sản lượng lương thực tăng nhanh; năm 1989 Việt Nam lần đầu xuất khẩu khoảng 1,4 triệu tấn gạo, từ một nước thiếu lương thực trở thành nước xuất khẩu gạo, và về sau nằm trong nhóm các nước xuất khẩu gạo hàng đầu.\nViệt Nam khi đó chưa đứng đầu về công nghiệp nặng, không dừng sản xuất lúa và không phải nhập khẩu toàn bộ gạo."
  },
  {
    "id": "HIST12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đổi mới là tất yếu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao nói Đổi mới là sự lựa chọn tất yếu của Việt Nam từ giữa thập niên 1980?",
    "options": [
      "Vì Liên Xô yêu cầu Việt Nam thay đổi theo mô hình cải tổ của Goócbachốp để tiếp tục được nhận viện trợ, nếu không sẽ bị cắt toàn bộ viện trợ quân sự và kinh tế",
      "Vì Việt Nam đã giàu có, kinh tế phát triển nhanh nên cần thay đổi cơ chế để hội nhập hoàn toàn với thế giới",
      "Vì mô hình cũ bộc lộ hạn chế, kinh tế - xã hội khủng hoảng, thế giới thay đổi nhanh (khoa học - công nghệ, toàn cầu hóa); không đổi mới sẽ tụt hậu",
      "Vì Mỹ hứa viện trợ lớn nếu Việt Nam đổi mới và dỡ bỏ ngay lệnh cấm vận từ năm 1986"
    ],
    "correctIndex": 2,
    "hint": "Hãy kết hợp cả nguyên nhân trong nước và bối cảnh quốc tế.",
    "explanation": "Trong nước, cơ chế quản lí tập trung quan liêu bao cấp bộc lộ hạn chế, dẫn tới khủng hoảng kinh tế - xã hội; quốc tế, cách mạng khoa học - công nghệ và xu thế toàn cầu hóa phát triển, các nước XHCN khủng hoảng; nếu không đổi mới Việt Nam sẽ tụt hậu xa hơn. Đổi mới do Đảng chủ động khởi xướng, dựa trên thực tế đất nước, nhằm tìm ra con đường phát triển phù hợp.\nCác lí do “bị yêu cầu” hay “được hứa viện trợ” không đúng; Việt Nam thời điểm đó là nước nghèo."
  },
  {
    "id": "HIST12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh cải tổ Liên Xô và Đổi mới của Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác nhau cơ bản giữa công cuộc cải tổ của Liên Xô (1985) và Đổi mới của Việt Nam (1986) là gì?",
    "options": [
      "Việt Nam đổi mới nhưng đóng cửa với thế giới, không hội nhập; Liên Xô cải tổ nhưng mở cửa hoàn toàn",
      "Liên Xô đổi mới kinh tế trước rồi mới đổi mới chính trị theo từng bước thận trọng, còn Việt Nam đổi mới chính trị trước, rồi mới đổi mới kinh tế sau khi đã đa nguyên hóa chính trị",
      "Việt Nam đổi mới từ kinh tế, giữ vững sự lãnh đạo của Đảng và định hướng XHCN; Liên Xô cải tổ chính trị trước, làm suy yếu vai trò của Đảng, dẫn tới khủng hoảng, sụp đổ",
      "Cả hai nước đều từ bỏ mô hình xã hội chủ nghĩa và chuyển sang chế độ đa đảng, kinh tế tư bản chủ nghĩa"
    ],
    "correctIndex": 2,
    "hint": "Hãy xét thứ tự ưu tiên: kinh tế hay chính trị, và vai trò của Đảng.",
    "explanation": "Việt Nam đổi mới toàn diện nhưng lấy đổi mới kinh tế làm trọng tâm, đổi mới chính trị từng bước thận trọng, giữ vững ổn định chính trị và vai trò lãnh đạo của Đảng, kiên định mục tiêu CNXH, đồng thời mở cửa hội nhập. Liên Xô cải tổ chính trị trước, thực hiện đa nguyên, đa đảng, làm suy yếu Đảng Cộng sản, kinh tế chưa ổn định, dẫn đến khủng hoảng và tan rã (1991).\nNhận định “cả hai đều bỏ mô hình XHCN” hay “Liên Xô đổi kinh tế trước” là sai, Việt Nam cũng không đóng cửa mà ngày càng hội nhập."
  },
  {
    "id": "HIST12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thành tựu và thách thức của Đổi mới",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhận xét nào sau đây phản ánh đúng thành tựu và thách thức của công cuộc Đổi mới ở Việt Nam?",
    "options": [
      "Không đạt thành tựu nào đáng kể, nền kinh tế vẫn khủng hoảng và đời sống nhân dân không được cải thiện, đồng thời Việt Nam chưa gia nhập ASEAN, WTO và bị cô lập hoàn toàn về kinh tế so với các nước trong khu vực",
      "Chỉ phát triển nông nghiệp, còn công nghiệp, dịch vụ đình trệ và hội nhập quốc tế bị hạn chế",
      "Đạt thành tựu to lớn: tăng trưởng cao, đời sống nâng cao, hội nhập sâu rộng (ASEAN 1995, WTO 2007); vẫn còn thách thức như chênh lệch giàu nghèo, tham nhũng, ô nhiễm môi trường",
      "Đã giải quyết xong mọi thách thức, nền kinh tế phát triển ổn định và không còn chênh lệch giàu nghèo"
    ],
    "correctIndex": 2,
    "hint": "Hãy chọn nhận xét có cân nhắc cả hai mặt.",
    "explanation": "Sau hơn ba thập kỉ Đổi mới, Việt Nam thoát khỏi khủng hoảng, GDP tăng trưởng cao, đời sống nhân dân cải thiện, trở thành nước có thu nhập trung bình, hội nhập quốc tế sâu rộng (ASEAN 1995, Hiệp định Thương mại Việt - Mỹ 2000, WTO 2007, CPTPP, EVFTA…). Tuy vậy vẫn còn thách thức: chênh lệch giàu nghèo, tham nhũng, ô nhiễm môi trường, năng suất lao động và năng lực cạnh tranh còn hạn chế.\nPhương án phủ nhận thành tựu, cho rằng đã giải quyết hết thách thức hoặc chỉ phát triển một ngành đều sai thực tế."
  },
  {
    "id": "HIST12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên tắc hoạt động của Liên hợp quốc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nguyên tắc nào sau đây KHÔNG thuộc các nguyên tắc hoạt động của Liên hợp quốc?",
    "options": [
      "Sử dụng sức mạnh quân sự để bảo vệ lợi ích riêng của từng quốc gia",
      "Bình đẳng chủ quyền giữa các quốc gia và quyền tự quyết của các dân tộc",
      "Giải quyết tranh chấp quốc tế bằng biện pháp hòa bình",
      "Không can thiệp vào công việc nội bộ của bất kì nước nào"
    ],
    "correctIndex": 0,
    "hint": "Hiến chương Liên hợp quốc cấm dùng hoặc đe dọa dùng vũ lực trong quan hệ quốc tế.",
    "explanation": "Các nguyên tắc cơ bản của Liên hợp quốc gồm: bình đẳng chủ quyền giữa các quốc gia và quyền tự quyết của các dân tộc; tôn trọng toàn vẹn lãnh thổ và độc lập chính trị; không can thiệp vào công việc nội bộ; giải quyết tranh chấp bằng biện pháp hòa bình; không dùng hoặc đe dọa dùng vũ lực; nhất trí giữa 5 nước lớn trong Hội đồng Bảo an.\nVì vậy phương án “dùng sức mạnh quân sự bảo vệ lợi ích riêng” trái với Hiến chương và là đáp án cần chọn trong câu hỏi dạng “KHÔNG thuộc”. Đọc kĩ từ phủ định trong đề."
  },
  {
    "id": "HIST12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thành lập Liên Xô",
    "category": "exam",
    "difficulty": "easy",
    "question": "Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (Liên Xô) được thành lập vào ngày nào?",
    "options": [
      "25-12-1991",
      "30-12-1922",
      "8-1-1949",
      "7-11-1917"
    ],
    "correctIndex": 1,
    "hint": "Liên Xô tồn tại gần 69 năm trước khi chấm dứt vào cuối năm 1991.",
    "explanation": "Ngày 30-12-1922, Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (Liên Xô) được thành lập trên cơ sở liên minh tự nguyện giữa các nước cộng hòa Xô viết. Liên Xô tồn tại đến ngày 25-12-1991, tức khoảng 69 năm.\n- 7-11-1917: Cách mạng tháng Mười Nga thắng lợi.\n- 25-12-1991: Liên Xô chính thức chấm dứt tồn tại.\n- 8-1-1949: thành lập Hội đồng tương trợ kinh tế (SEV)."
  },
  {
    "id": "HIST12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến tranh Triều Tiên",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cuộc chiến tranh Triều Tiên (1950 - 1953) kết thúc bằng sự kiện nào, và để lại hệ quả gì?",
    "options": [
      "Liên Xô và Mỹ ký hiệp ước thân thiện, chia sẻ ảnh hưởng đồng đều trên bán đảo Triều Tiên sau chiến tranh",
      "Hiệp định đình chiến ký ngày 27-7-1953, bán đảo Triều Tiên vẫn bị chia cắt gần vĩ tuyến 38",
      "Bán đảo Triều Tiên được thống nhất dưới sự lãnh đạo của miền Nam, quân Mỹ rút khỏi khu vực hoàn toàn",
      "Triều Tiên trở thành thuộc địa của Mỹ, miền Bắc bị Mỹ chiếm đóng và đặt chính quyền quân sự"
    ],
    "correctIndex": 1,
    "hint": "Hai miền vẫn chia cắt đến ngày nay, ngăn cách bởi khu phi quân sự.",
    "explanation": "Chiến tranh Triều Tiên bùng nổ ngày 25-6-1950 giữa miền Bắc (CHDCND Triều Tiên) và miền Nam (Đại Hàn Dân Quốc) với sự can thiệp của Mỹ (lực lượng Liên hợp quốc) và Trung Quốc. Ngày 27-7-1953, hiệp định đình chiến ký tại Bàn Môn Điếm; hai miền vẫn bị chia cắt quanh vĩ tuyến 38, chiến tranh được coi là điển hình “chiến tranh cục bộ” của thời Chiến tranh lạnh.\nBán đảo không được thống nhất, Mỹ - Liên Xô không ký hiệp ước thân thiện, và Triều Tiên không bị biến thành thuộc địa."
  },
  {
    "id": "HIST12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Việt Nam làm Chủ tịch ASEAN",
    "category": "exam",
    "difficulty": "easy",
    "question": "Việt Nam đã đảm nhiệm cương vị Chủ tịch ASEAN vào những năm nào?",
    "options": [
      "Năm 1967 và năm 1976",
      "Năm 2010 và năm 2020",
      "Năm 1995 và năm 2000",
      "Năm 2007 và năm 2016"
    ],
    "correctIndex": 1,
    "hint": "Việt Nam đảm nhiệm vai trò này hai lần trong thế kỉ XXI, cách nhau đúng một thập kỉ.",
    "explanation": "Việt Nam đảm nhiệm cương vị Chủ tịch ASEAN năm 2010 (Chủ đề: Hướng tới Cộng đồng ASEAN: từ tầm nhìn tới hành động) và năm 2020 (Chủ đề: Gắn kết và Chủ động thích ứng), thể hiện vai trò thành viên có trách nhiệm.\nNăm 1995 Việt Nam mới gia nhập ASEAN; 1967 là năm thành lập ASEAN; 1976 là Hội nghị cấp cao Bali lần thứ nhất; 2007 là năm ký Hiến chương ASEAN và Việt Nam gia nhập WTO."
  },
  {
    "id": "HIST12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Học thuyết Phucưđa",
    "category": "exam",
    "difficulty": "medium",
    "question": "Học thuyết Phucưđa (8-1977) trong chính sách đối ngoại của Nhật Bản nhấn mạnh nội dung nào?",
    "options": [
      "Nhật Bản không trở thành cường quốc quân sự, xây dựng quan hệ bình đẳng, hợp tác với các nước Đông Nam Á",
      "Nhật Bản tăng cường lực lượng quân sự để bảo vệ Đông Nam Á, thiết lập các căn cứ quân sự ở khu vực, đồng thời thu hẹp quan hệ kinh tế với ASEAN",
      "Nhật Bản gia nhập NATO và liên minh quân sự với Mỹ, Tây Âu để chống Liên Xô ở châu Á",
      "Nhật Bản đóng cửa nền kinh tế với bên ngoài, ngừng đầu tư và viện trợ cho các nước Đông Nam Á"
    ],
    "correctIndex": 0,
    "hint": "Học thuyết ra đời khi Nhật Bản trở thành cường quốc kinh tế và muốn mở rộng ảnh hưởng ở Đông Nam Á bằng kinh tế.",
    "explanation": "Năm 1977, Thủ tướng Nhật Bản Phucưđa đưa ra học thuyết nêu rõ: Nhật không trở thành cường quốc quân sự, xây dựng quan hệ bình đẳng, hợp tác (“tâm giao”) với các nước Đông Nam Á, đối thoại với ASEAN; về sau (1991) học thuyết Kaiphu và học thuyết Miyazawa (1993) tiếp tục chính sách này.\nNhật không tăng cường quân sự theo nghĩa đe dọa, không gia nhập NATO (tổ chức Bắc Đại Tây Dương) và không đóng cửa kinh tế mà đẩy mạnh viện trợ, đầu tư."
  },
  {
    "id": "HIST12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Brexit",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự kiện nào đánh dấu sự thay đổi lớn trong quá trình phát triển của Liên minh châu Âu năm 2020?",
    "options": [
      "Vương quốc Anh chính thức rời khỏi EU ngày 31-1-2020",
      "EU giải thể",
      "EU mở rộng thành 27 thành viên khi Anh gia nhập",
      "Thành lập đồng tiền chung châu Âu"
    ],
    "correctIndex": 0,
    "hint": "Cuộc trưng cầu dân ý năm 2016 ở nước này đã quyết định hướng đi.",
    "explanation": "Sau cuộc trưng cầu dân ý tháng 6-2016, Vương quốc Anh chính thức rời khỏi EU vào ngày 31-1-2020 (Brexit); EU còn 27 thành viên. Đây là lần đầu tiên một nước thành viên rời khỏi EU, cho thấy những thách thức trong tiến trình liên kết khu vực.\nĐồng euro đã được đưa vào lưu hành từ 1-1-1999 (giao dịch) và 1-1-2002 (tiền mặt); Anh rời chứ không gia nhập; EU không giải thể."
  },
  {
    "id": "HIST12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Mỹ Latinh - lục địa bùng cháy",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao khu vực Mỹ Latinh thời kì sau Cách mạng Cuba (1959) được gọi là “lục địa bùng cháy”?",
    "options": [
      "Vì khu vực này nằm gần xích đạo nên khí hậu nóng bức, thường xuyên xảy ra núi lửa và động đất",
      "Vì nhiều đám cháy rừng lớn xảy ra ở khu vực rừng Amazon, thiêu rụi hàng triệu hécta đất canh tác",
      "Vì chiến tranh giữa các nước Mỹ Latinh với nhau về biên giới, tài nguyên và lãnh thổ xảy ra liên miên suốt nhiều thập niên và Mỹ phải can thiệp",
      "Phong trào đấu tranh chống chế độ độc tài thân Mỹ, giành độc lập chủ quyền bùng nổ mạnh mẽ ở nhiều nước"
    ],
    "correctIndex": 3,
    "hint": "Sau khi Cuba thắng lợi, phong trào lan rộng khắp châu lục.",
    "explanation": "Sau thắng lợi của Cách mạng Cuba (1959), phong trào đấu tranh vũ trang và chính trị chống chế độ độc tài thân Mỹ lan rộng ở nhiều nước Mỹ Latinh (Vênêxuêla, Cô-lôm-bi-a, Bôlivia, Chilê…), nên được gọi là “lục địa bùng cháy”, nhiều nước giành được độc lập chủ quyền và đi theo hướng mới.\nCách gọi này mang tính hình ảnh về phong trào cách mạng, không phải do cháy rừng, chiến tranh nội khối hay vị trí địa lí."
  },
  {
    "id": "HIST12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhân tố tạo hòa hoãn Đông - Tây thập niên 1970",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhân tố nào góp phần quan trọng đưa Mỹ và Liên Xô tới xu thế hòa hoãn Đông - Tây trong thập niên 1970?",
    "options": [
      "Sự thống nhất tư tưởng giữa hai phe, hai bên cùng chấp nhận mô hình kinh tế hỗn hợp, xóa bỏ khác biệt",
      "Chạy đua vũ trang tốn kém, kinh tế Mỹ suy giảm do chiến tranh Việt Nam và khủng hoảng 1973, Tây Âu - Nhật Bản vươn lên",
      "Liên Xô giải thể và Mỹ trở thành siêu cường duy nhất, nên không cần đối đầu với phe xã hội chủ nghĩa",
      "Mỹ hoàn toàn giành thắng lợi ở Việt Nam, nên Mỹ chủ động chuyển sang hòa hoãn với Liên Xô và Trung Quốc, vì không còn lo ngại ảnh hưởng của phe xã hội chủ nghĩa"
    ],
    "correctIndex": 1,
    "hint": "Hãy xét tình hình kinh tế - chính trị của Mỹ và Liên Xô vào khoảng 1970.",
    "explanation": "Thập niên 1970, Mỹ bị suy giảm tương đối về kinh tế do sa lầy ở Việt Nam và khủng hoảng năng lượng 1973, phải đối đầu với sự cạnh tranh của Tây Âu - Nhật Bản; Liên Xô cũng gặp khó khăn do chạy đua vũ trang tốn kém. Hai bên cần giảm căng thẳng, thương lượng hạn chế vũ khí (SALT-1, 1972), thiết lập quan hệ thuận lợi hơn (Định ước Henxinki, 1975).\nLiên Xô khi đó chưa giải thể (1991), Mỹ không thắng ở Việt Nam, và hai phe không thống nhất tư tưởng."
  },
  {
    "id": "HIST12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ thống Brétton Út",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hội nghị Brétton Út (7-1944) đặt nền móng cho sự ra đời của những thiết chế kinh tế - tài chính quốc tế nào?",
    "options": [
      "Quỹ Tiền tệ quốc tế (IMF) và Ngân hàng Thế giới (WB)",
      "ASEAN và Diễn đàn hợp tác kinh tế châu Á - Thái Bình Dương (APEC)",
      "Tổ chức Thương mại thế giới (WTO) và Liên minh châu Âu (EU)",
      "Liên hợp quốc và Tổ chức Hiệp ước Bắc Đại Tây Dương (NATO)"
    ],
    "correctIndex": 0,
    "hint": "Hai thiết chế này ra đời trước khi Liên hợp quốc chính thức thành lập, nhằm ổn định tiền tệ và tái thiết sau chiến tranh.",
    "explanation": "Hội nghị Brétton Út (Mỹ, 7-1944) quyết định thành lập Quỹ Tiền tệ quốc tế (IMF) và Ngân hàng Tái thiết và Phát triển quốc tế (nay là Ngân hàng Thế giới - WB) nhằm ổn định hệ thống tiền tệ và tài chính quốc tế sau chiến tranh. Về sau thêm GATT (1947), đến 1995 GATT được thay bằng WTO.\nWTO ra đời 1-1-1995; EU 1993; ASEAN 1967; APEC 1989; Liên hợp quốc 10-1945; NATO 4-1949."
  },
  {
    "id": "HIST12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trật tự Ianta và trật tự thế giới sau Chiến tranh lạnh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm khác biệt căn bản giữa trật tự Ianta (1945 - 1991) và trật tự thế giới sau Chiến tranh lạnh là gì?",
    "options": [
      "Trật tự Ianta không có sự đối đầu giữa các nước lớn, còn sau Chiến tranh lạnh có đối đầu quân sự trực tiếp",
      "Trật tự Ianta có nhiều cực quyền lực, còn sau Chiến tranh lạnh chỉ còn hai cực Mỹ - Trung đối đầu nhau, tương tự như trật tự hai cực Xô - Mỹ trước đây, với các khối quân sự đối lập",
      "Trật tự Ianta là trật tự hai cực Xô - Mỹ; sau Chiến tranh lạnh là trật tự đang hình thành theo xu hướng đa cực, nhiều trung tâm quyền lực",
      "Cả hai đều là trật tự một cực do Mỹ chi phối hoàn toàn, các nước khác không có vai trò đáng kể"
    ],
    "correctIndex": 2,
    "hint": "Hãy xét số lượng và vai trò của các trung tâm quyền lực trong từng giai đoạn.",
    "explanation": "Trật tự Ianta là trật tự hai cực với Mỹ và Liên Xô đứng đầu hai phe đối đầu (1945-1991). Sau khi Liên Xô tan rã, trật tự hai cực sụp đổ, thế giới vận động theo xu hướng đa cực với sự vươn lên của Mỹ, EU, Nhật Bản, Nga, Trung Quốc, Ấn Độ… và nhiều quốc gia vừa hợp tác vừa cạnh tranh.\nCác phương án đảo ngược hoặc nói cả hai là một cực đều sai; trật tự Ianta có sự đối đầu căng thẳng (Chiến tranh lạnh)."
  },
  {
    "id": "HIST12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thời gian chiến dịch Điện Biên Phủ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Chiến dịch Điện Biên Phủ (13-3 đến 7-5-1954) kéo dài bao nhiêu ngày đêm?",
    "options": [
      "12 ngày đêm",
      "60 ngày đêm",
      "75 ngày đêm",
      "56 ngày đêm"
    ],
    "correctIndex": 3,
    "hint": "Hãy tính từ 13-3 đến hết 7-5-1954.",
    "explanation": "Chiến dịch Điện Biên Phủ diễn ra từ 17 giờ ngày 13-3-1954 đến 17 giờ 30 phút ngày 7-5-1954, kéo dài 56 ngày đêm; chia làm ba đợt (13-17/3; 30/3-26/4; 1-7/5).\n- 60 ngày đêm là thời gian chiến đấu ở Hà Nội (19-12-1946 đến 17-2-1947).\n- 12 ngày đêm là thời gian “Điện Biên Phủ trên không” (18-29/12/1972).\n- 75 ngày là thời gian họp Hội nghị Giơnevơ về Đông Dương (8-5 đến 21-7-1954).\nCần ghi nhớ bộ số 56 - 60 - 12 - 75."
  },
  {
    "id": "HIST12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thời gian kháng chiến chống Mỹ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cuộc kháng chiến chống Mỹ, cứu nước của nhân dân Việt Nam kéo dài bao nhiêu năm (tính từ 1954 đến 1975)?",
    "options": [
      "9 năm",
      "30 năm",
      "15 năm",
      "21 năm"
    ],
    "correctIndex": 3,
    "hint": "Tính từ khi Hiệp định Giơnevơ được ký đến ngày giải phóng miền Nam.",
    "explanation": "Cuộc kháng chiến chống Mỹ, cứu nước kéo dài từ 1954 đến 30-4-1975, tức 21 năm; còn cuộc kháng chiến chống thực dân Pháp (nhân dân Nam Bộ bắt đầu từ 23-9-1945, toàn quốc từ 19-12-1946, kết thúc 21-7-1954) thường được gọi là chín năm kháng chiến; tính chung hai cuộc kháng chiến khoảng 30 năm.\nPhương án 15 năm là khoảng thời gian chuẩn bị từ khi Đảng ra đời (1930) đến Cách mạng tháng Tám (1945). Cần nhớ rõ các mốc thời gian để làm bài."
  },
  {
    "id": "HIST12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Quốc hội khóa I",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quốc hội khóa I (6-1-1946) có điểm nổi bật nào?",
    "options": [
      "Do cử tri cả nước bầu, 333 đại biểu thuộc nhiều thành phần dân tộc, tôn giáo, đảng phái; sau đó bổ sung thêm đại biểu các đảng đối lập",
      "Do Chính phủ lâm thời chỉ định, gồm các đại diện của Mặt trận Việt Minh, quân đội và các đoàn thể, không qua bầu cử trực tiếp của nhân dân cả nước",
      "Gồm đại biểu chỉ ở miền Bắc vì Nam Bộ đang bị Pháp chiếm đóng nên không tổ chức được bầu cử",
      "Chỉ gồm đại biểu của Đảng Cộng sản Đông Dương, các đảng phái khác không được tham gia ứng cử"
    ],
    "correctIndex": 0,
    "hint": "Cuộc Tổng tuyển cử được tiến hành bằng phổ thông đầu phiếu, trực tiếp, bỏ phiếu kín.",
    "explanation": "Cuộc Tổng tuyển cử ngày 6-1-1946 bầu 333 đại biểu Quốc hội khóa I trên cơ sở phổ thông đầu phiếu, trực tiếp, bỏ phiếu kín; đại biểu gồm nhiều thành phần xã hội. Để thực hiện chủ trương đoàn kết, Chính phủ đã nhường 70 ghế cho Việt Quốc, Việt Cách không qua bầu cử, mở rộng Quốc hội thành 403 đại biểu.\nQuốc hội không chỉ gồm Đảng Cộng sản, không do chỉ định và bao gồm đại biểu từ nhiều vùng trong cả nước."
  },
  {
    "id": "HIST12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Chính sách hòa Tưởng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chính sách nhân nhượng với quân Tưởng và các tổ chức tay sai của chúng (1945 - 1946) của Đảng và Chính phủ thể hiện qua việc làm nào?",
    "options": [
      "Nhường cho Việt Quốc, Việt Cách 70 ghế trong Quốc hội không qua bầu cử, cung cấp một phần lương thực, chấp nhận tiền Quan kim, Quốc tệ",
      "Tuyên chiến với quân Tưởng ngay, huy động toàn bộ lực lượng vũ trang để đuổi chúng ra khỏi miền Bắc, bất chấp mọi hậu quả về kinh tế, chính trị và ngoại giao đối với chính quyền non trẻ",
      "Giao quyền cai quản miền Bắc cho quân Tưởng, rút Chính phủ lên Việt Bắc và giải tán Quốc hội",
      "Từ chối mọi liên hệ với quân Tưởng và các tổ chức tay sai, cấm lưu hành mọi loại tiền của chúng"
    ],
    "correctIndex": 0,
    "hint": "Đảng chủ trương “hòa Tưởng” để tập trung chống Pháp ở miền Nam và tránh cùng lúc đối phó nhiều kẻ thù.",
    "explanation": "Để tránh cùng lúc chống nhiều kẻ thù, Đảng, Chính phủ thực hiện nhân nhượng có nguyên tắc: nhường 70 ghế Quốc hội cho Việt Quốc, Việt Cách (không qua bầu cử), cho phép lưu hành tiền Quan kim và Quốc tệ của quân Tưởng, đáp ứng một phần yêu cầu về lương thực, thực phẩm; Đảng tuyên bố “tự giải tán” (11-11-1945) rút vào hoạt động bí mật nhưng vẫn lãnh đạo chính quyền.\nTa không tuyên chiến, không từ chối liên hệ, càng không giao quyền cai quản miền Bắc cho quân Tưởng."
  },
  {
    "id": "HIST12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp các chiến dịch lớn trong kháng chiến chống Pháp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sắp xếp theo thứ tự thời gian: (1) Chiến dịch Biên giới; (2) Chiến dịch Việt Bắc thu - đông 1947; (3) Chiến dịch Điện Biên Phủ; (4) Cuộc tiến công chiến lược Đông - Xuân 1953 - 1954.",
    "options": [
      "(3), (4), (1), (2)",
      "(1), (2), (3), (4)",
      "(2), (1), (4), (3)",
      "(2), (4), (1), (3)"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ mỗi chiến dịch thuộc năm nào; hai sự kiện sau cùng diễn ra liên tiếp nhau trong giai đoạn 1953 - 1954.",
    "explanation": "Thứ tự đúng: (2) Việt Bắc thu - đông 1947 → (1) Biên giới thu - đông 1950 → (4) Tiến công chiến lược Đông - Xuân 1953-1954 → (3) Điện Biên Phủ (13-3 đến 7-5-1954). Mỗi chiến dịch đánh dấu một bước phát triển: bảo vệ căn cứ địa, giành thế chủ động trên chiến trường chính, buộc địch phân tán lực lượng, tiêu diệt tập đoàn cứ điểm.\nLưu ý: Điện Biên Phủ vừa là kết quả của tiến công Đông - Xuân (Nava dồn lực lượng đến Điện Biên Phủ), vừa là chiến dịch kết thúc cuộc kháng chiến."
  },
  {
    "id": "HIST12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp các sự kiện trong kháng chiến chống Mỹ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sắp xếp theo thứ tự thời gian: (1) Hiệp định Pari; (2) Đồng khởi; (3) Tổng tiến công Mậu Thân; (4) Chiến thắng Ấp Bắc; (5) Chiến dịch Hồ Chí Minh.",
    "options": [
      "(2), (4), (3), (1), (5)",
      "(2), (3), (4), (1), (5)",
      "(2), (4), (1), (3), (5)",
      "(4), (2), (3), (1), (5)"
    ],
    "correctIndex": 0,
    "hint": "Hãy gán năm cho từng sự kiện rồi xếp từ sớm đến muộn; chú ý hai sự kiện thuộc thập niên 1960.",
    "explanation": "Thứ tự đúng: Đồng khởi (1959-1960) → Ấp Bắc (2-1-1963) → Tổng tiến công Mậu Thân (1968) → Hiệp định Pari (27-1-1973) → Chiến dịch Hồ Chí Minh (26 đến 30-4-1975). Chuỗi này tương ứng với các giai đoạn: Chiến tranh đơn phương, Chiến tranh đặc biệt, Chiến tranh cục bộ, Việt Nam hóa chiến tranh, rồi giải phóng hoàn toàn miền Nam.\nCác phương án khác nhầm thứ tự giữa Đồng khởi và Ấp Bắc, hoặc giữa Mậu Thân và Hiệp định Pari."
  },
  {
    "id": "HIST12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Sai lầm trong cải cách ruộng đất 1953 - 1956",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận xét nào dưới đây đúng về cuộc cải cách ruộng đất ở miền Bắc (1953 - 1956)?",
    "options": [
      "Chỉ diễn ra ở miền Nam nhằm thực hiện chính sách người cày có ruộng của chính quyền Sài Gòn",
      "Có ý nghĩa lớn (người cày có ruộng, củng cố khối liên minh công - nông) nhưng mắc sai lầm (đấu tố tràn lan, quy sai thành phần); Đảng nhận khuyết điểm, sửa sai",
      "Hoàn toàn thành công, không có sai lầm nào, đã giải quyết triệt để vấn đề ruộng đất và đời sống nông dân, nên Đảng không cần sửa sai và không phải chỉnh đốn tổ chức, kết quả được nhân dân hoan nghênh hoàn toàn",
      "Thất bại hoàn toàn, không đem lại lợi ích gì cho nông dân và làm suy yếu khối liên minh công - nông"
    ],
    "correctIndex": 1,
    "hint": "Đảng và Chính phủ đã công khai thừa nhận khuyết điểm và tiến hành sửa sai từ 1956.",
    "explanation": "Cải cách ruộng đất (1953-1956) thực hiện khẩu hiệu “người cày có ruộng”, xóa bỏ giai cấp địa chủ phong kiến, củng cố khối liên minh công - nông. Tuy nhiên, trong quá trình thực hiện có nhiều sai lầm nghiêm trọng (đấu tố tràn lan, quy sai thành phần, xử lí oan nhiều người). Hội nghị Trung ương 10 (9 đến 10-1956) thẳng thắn nhận khuyết điểm, sửa chữa sai lầm, thi hành kỉ luật cán bộ có trách nhiệm; Đảng, Chính phủ và Chủ tịch Hồ Chí Minh công khai nhận khuyết điểm trước nhân dân.\nPhương án “hoàn toàn thành công” hay “thất bại hoàn toàn” đều phiến diện; cải cách ruộng đất tiến hành ở miền Bắc chứ không phải miền Nam."
  },
  {
    "id": "HIST12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh Hiệp định Giơnevơ 1954 và Hiệp định Pari 1973",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm khác nhau cơ bản giữa Hiệp định Giơnevơ (1954) và Hiệp định Pari (1973) là gì?",
    "options": [
      "Giơnevơ chấm dứt chiến tranh Đông Dương, miền Bắc giải phóng, đất nước tạm chia cắt; Pari buộc Mỹ rút quân nhưng miền Nam còn hai chính quyền, tạo thời cơ giải phóng miền Nam",
      "Cả hai hiệp định đều quy định tổng tuyển cử thống nhất ngay sau khi ký, không có giới tuyến quân sự, các lực lượng vũ trang hai bên sáp nhập thành một quân đội quốc gia thống nhất do Liên hợp quốc giám sát chặt chẽ",
      "Cả hai hiệp định đều do Pháp và Việt Nam ký kết, không có sự tham gia của Mỹ và các nước lớn",
      "Pari chia cắt đất nước theo vĩ tuyến 17, còn Giơnevơ thống nhất đất nước và buộc Mỹ rút quân"
    ],
    "correctIndex": 0,
    "hint": "Hãy xác định đối tượng đối phương (Pháp hay Mỹ) và kết quả chính trị trên thực địa.",
    "explanation": "Hiệp định Giơnevơ (21-7-1954) kết thúc kháng chiến chống Pháp, đất nước tạm chia cắt ở vĩ tuyến 17, miền Bắc hoàn toàn giải phóng. Hiệp định Pari (27-1-1973) kết thúc chiến tranh chống Mỹ trên danh nghĩa, Mỹ phải rút hết quân, nhưng tại miền Nam còn hai chính quyền, hai quân đội; ta tận dụng để tiến tới giải phóng hoàn toàn miền Nam (1975).\nPháp ký ở Giơnevơ, còn Mỹ ký ở Pari; Giơnevơ không thống nhất ngay; Pari không chia cắt mà tạo điều kiện thống nhất."
  },
  {
    "id": "HIST12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Bài học kinh nghiệm chung của hai cuộc kháng chiến",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bài học kinh nghiệm chung nhất rút ra từ hai cuộc kháng chiến chống Pháp và chống Mỹ là gì?",
    "options": [
      "Tránh đối đầu với mọi cường quốc, chấp nhận nhượng bộ tối đa để giữ gìn hòa bình lâu dài cho đất nước, kể cả việc từ bỏ một phần chủ quyền lãnh thổ và độc lập chính trị",
      "Chỉ cần đàm phán ngoại giao, không cần đấu tranh vũ trang, vì sức mạnh đàm phán quyết định tất cả",
      "Kiên định độc lập dân tộc gắn liền với chủ nghĩa xã hội, phát huy sức mạnh đại đoàn kết toàn dân, kết hợp sức mạnh dân tộc với sức mạnh thời đại",
      "Chỉ dựa vào viện trợ nước ngoài, giao cho các nước lớn quyết định kết cục chiến tranh thay Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Hãy tìm điểm chung về đường lối và lực lượng của hai cuộc kháng chiến.",
    "explanation": "Hai cuộc kháng chiến thắng lợi nhờ đường lối đúng đắn của Đảng: kiên định độc lập dân tộc gắn với chủ nghĩa xã hội, phát huy sức mạnh đại đoàn kết toàn dân (Mặt trận Việt Minh, Liên Việt, Mặt trận Dân tộc giải phóng), kết hợp đấu tranh quân sự, chính trị, ngoại giao, kết hợp sức mạnh dân tộc với sức mạnh thời đại (ủng hộ của các nước XHCN và nhân dân thế giới).\nChỉ dựa vào nước ngoài, chỉ đàm phán hoặc tránh đối đầu đều đi ngược lại kinh nghiệm lịch sử."
  },
  {
    "id": "HIST12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trận B-52 rơi ở Hà Nội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong “Điện Biên Phủ trên không” (12-1972), chiếc máy bay B-52 bị bắn rơi đêm 27-12-1972 tại đâu, trở thành biểu tượng của chiến thắng?",
    "options": [
      "Hồ Gươm (Hà Nội), gần đền Ngọc Sơn",
      "Cảng Hải Phòng (Hải Phòng)",
      "Hồ Hữu Tiệp (Hà Nội)",
      "Sân bay Nội Bài (Hà Nội)"
    ],
    "correctIndex": 2,
    "hint": "Xác chiếc máy bay hiện được trưng bày tại Bảo tàng Chiến thắng B-52, Hà Nội.",
    "explanation": "Đêm 27-12-1972, quân dân Hà Nội bắn rơi máy bay B-52 rơi xuống hồ Hữu Tiệp (khu vực Ngọc Hà, Hà Nội), trở thành một biểu tượng của chiến thắng “Điện Biên Phủ trên không”. Xác máy bay hiện vẫn còn trong hồ Hữu Tiệp và được trưng bày tại Bảo tàng Chiến thắng B-52.\nCác địa điểm khác (Hồ Gươm, cảng Hải Phòng, sân bay Nội Bài) không phải nơi chiếc B-52 nổi tiếng này rơi, dù Hà Nội và Hải Phòng đều bị ném bom."
  },
  {
    "id": "HIST12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết văn kiện qua đoạn trích",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đoạn trích: “Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta một lần nữa!” thuộc văn kiện nào?",
    "options": [
      "Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh (12-1946)",
      "Tuyên ngôn Độc lập của Chủ tịch Hồ Chí Minh đọc tại Quảng trường Ba Đình (9-1945)",
      "Hiệp định Sơ bộ giữa Chính phủ Việt Nam và Pháp được ký ngày 6-3-1946",
      "Chỉ thị Kháng chiến kiến quốc của Ban Thường vụ Trung ương Đảng (11-1945)"
    ],
    "correctIndex": 0,
    "hint": "Văn kiện này được phát đi ngày 20-12-1946 sau khi Pháp gây hấn ở Hà Nội.",
    "explanation": "Đoạn trích nằm trong Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh (viết ngày 19-12-1946, phát trên Đài Tiếng nói Việt Nam ngày 20-12-1946), nêu lí do cuộc kháng chiến: ta đã nhân nhượng hết mức nhưng Pháp vẫn lấn tới.\n- Tuyên ngôn Độc lập (2-9-1945) khẳng định quyền độc lập.\n- Chỉ thị Kháng chiến kiến quốc (25-11-1945) do Ban Thường vụ Trung ương Đảng soạn.\n- Hiệp định Sơ bộ (6-3-1946) là văn bản ngoại giao."
  },
  {
    "id": "HIST12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Học thuyết Truman",
    "category": "exam",
    "difficulty": "easy",
    "question": "Học thuyết Truman (12-3-1947) đề ra việc làm cụ thể nào của Mỹ?",
    "options": [
      "Viện trợ kinh tế rộng rãi cho các nước Đông Âu để phục hồi kinh tế sau chiến tranh, bắt đầu từ năm 1947",
      "Thành lập Tổ chức Hiệp ước Vácsava để đối phó với khối NATO do Mỹ đứng đầu ở châu Âu",
      "Rút toàn bộ quân Mỹ khỏi châu Âu và giao quyền phòng thủ cho các nước Tây Âu theo Kế hoạch Mácsan",
      "Viện trợ 400 triệu USD cho Hy Lạp và Thổ Nhĩ Kì nhằm ngăn chặn ảnh hưởng của Liên Xô"
    ],
    "correctIndex": 3,
    "hint": "Học thuyết mở đầu Chiến tranh lạnh, với chính sách “ngăn chặn”.",
    "explanation": "Ngày 12-3-1947, Tổng thống Truman đề nghị Quốc hội Mỹ viện trợ 400 triệu USD cho chính phủ Hy Lạp và Thổ Nhĩ Kì để ngăn chặn sự “bành trướng của chủ nghĩa cộng sản”. Học thuyết Truman được coi là sự mở đầu của Chiến tranh lạnh.\nKế hoạch Mácsan (1948) là chương trình viện trợ Tây Âu; Hiệp ước Vácsava (1955) do Liên Xô và các nước Đông Âu lập; Mỹ không rút khỏi châu Âu mà còn thành lập NATO (1949)."
  },
  {
    "id": "HIST12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệp định Pari về Campuchia 1991",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hiệp định Pari về Campuchia được ký ngày 23-10-1991 có ý nghĩa như thế nào?",
    "options": [
      "Chấm dứt chiến tranh Việt Nam, mở ra thời kì Mỹ và Việt Nam bình thường hóa quan hệ ngoại giao ngay năm 1991, đồng thời dỡ bỏ hoàn toàn lệnh cấm vận",
      "Thành lập khối quân sự mới ở Đông Nam Á gồm Campuchia, Thái Lan và Việt Nam chống lại Trung Quốc",
      "Chấm dứt xung đột kéo dài ở Campuchia, tạo điều kiện bình thường hóa quan hệ giữa các nước Đông Dương và ASEAN",
      "Giải thể ASEAN và thành lập tổ chức hợp tác mới giữa các nước Đông Dương, Thái Lan và Mianma"
    ],
    "correctIndex": 2,
    "hint": "Hiệp định khép lại “vấn đề Campuchia” - trở ngại quan hệ Đông Dương - ASEAN suốt thập niên 80.",
    "explanation": "Ngày 23-10-1991, các bên Campuchia và 18 nước, tổ chức quốc tế ký Hiệp định Pari về Campuchia, công nhận chủ quyền, độc lập, thống nhất của Campuchia, chấm dứt xung đột kéo dài, mở đường cho bình thường hóa quan hệ giữa các nước Đông Dương và ASEAN; sau đó Việt Nam (1995), Lào, Mianma (1997), Campuchia (1999) gia nhập ASEAN.\nHiệp định không liên quan đến chiến tranh Việt Nam (đã kết thúc 1975), không lập khối quân sự và không giải thể ASEAN."
  },
  {
    "id": "HIST12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng đồng Than - Thép châu Âu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cộng đồng Than - Thép châu Âu (ECSC) được thành lập năm 1951 với mục đích gì?",
    "options": [
      "Kiểm soát chung sản xuất than, thép giữa các nước, tạo bước đầu cho hợp tác kinh tế và hòa giải Pháp - Đức",
      "Thành lập liên minh quân sự chung của Pháp, Đức, Italia, Bỉ, Hà Lan, Lúcxămbua để chống Liên Xô và ngăn chặn sự trỗi dậy của phe xã hội chủ nghĩa ở Đông Âu",
      "Xây dựng đồng tiền chung châu Âu và ngân hàng trung ương chung để thống nhất thị trường tài chính",
      "Khai thác thuộc địa châu Phi bằng việc các nước thành viên cùng đầu tư chung vào mỏ than, mỏ thép"
    ],
    "correctIndex": 0,
    "hint": "Sáu nước sáng lập sau này cũng lập EEC năm 1957.",
    "explanation": "Ngày 18-4-1951, sáu nước (Pháp, Tây Đức, Ý, Bỉ, Hà Lan, Lúcxămbua) ký Hiệp ước Pari thành lập Cộng đồng Than - Thép châu Âu, đặt sản xuất than, thép dưới sự quản lí chung, tạo cơ sở cho hợp tác kinh tế, hòa giải Pháp - Đức, và là bước đầu của liên kết châu Âu (sau đó EEC 1957, EC 1967, EU 1993).\nĐây không phải liên minh quân sự (NATO), không phải đồng tiền chung (euro 1999-2002), cũng không nhằm khai thác thuộc địa."
  },
  {
    "id": "HIST12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Chính sách đối ngoại thời Đổi mới",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đường lối đối ngoại của Đảng từ Đại hội VII (6-1991) được thể hiện như thế nào?",
    "options": [
      "Từ chối quan hệ với các nước lớn, tập trung xây dựng nội lực và giữ vững chính sách đóng cửa",
      "Việt Nam muốn là bạn của tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển",
      "Chỉ quan hệ với các nước ASEAN, tập trung cho khu vực Đông Nam Á, tạm gác quan hệ với các nước khác",
      "Chỉ quan hệ với các nước xã hội chủ nghĩa, tăng cường hợp tác trong khuôn khổ Hội đồng tương trợ kinh tế, không mở rộng quan hệ với các nước tư bản chủ nghĩa"
    ],
    "correctIndex": 1,
    "hint": "Đây là chủ trương đa phương hóa, đa dạng hóa quan hệ đối ngoại.",
    "explanation": "Từ Đại hội VII (6-1991), Đảng chủ trương “Việt Nam muốn là bạn của tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển”, đa phương hóa, đa dạng hóa quan hệ đối ngoại, mở rộng quan hệ với các nước thuộc mọi chế độ chính trị. Từ đó Việt Nam bình thường hóa quan hệ với Trung Quốc (11-1991), Mỹ (1995), gia nhập ASEAN (1995), WTO (2007).\nChủ trương không giới hạn ở các nước XHCN hay ASEAN, và không từ chối quan hệ với các nước lớn."
  },
  {
    "id": "HIST12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hậu phương trong chiến dịch Điện Biên Phủ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hậu phương đã đóng góp như thế nào cho chiến dịch Điện Biên Phủ?",
    "options": [
      "Chỉ cung cấp thông tin tình báo, còn lương thực, đạn dược do bộ đội tự sản xuất ngay tại mặt trận",
      "Huy động hàng chục vạn dân công, hàng chục nghìn tấn lương thực, đạn dược ra mặt trận, có xe đạp thồ, bộ đội kéo pháo vượt núi",
      "Chỉ có viện trợ bằng tiền và vũ khí hiện đại của nước ngoài, nhân dân trong nước không tham gia trực tiếp",
      "Không có đóng góp gì đáng kể, vì chiến dịch chủ yếu dựa vào lực lượng bộ đội chủ lực và vũ khí thu của địch và sự chi viện trực tiếp bằng đường hàng không từ các nước xã hội chủ nghĩa"
    ],
    "correctIndex": 1,
    "hint": "Khẩu hiệu “Tất cả cho tiền tuyến, tất cả để chiến thắng”.",
    "explanation": "Để phục vụ chiến dịch, nhân dân ta đã huy động gần 26 vạn dân công hỏa tuyến, hàng chục nghìn tấn lương thực, vũ khí, đạn dược; sử dụng nhiều phương tiện thô sơ như xe đạp thồ, thuyền, bè, sức người; bộ đội kéo pháo vượt núi cao, kéo ra rồi kéo vào để thực hiện phương châm “đánh chắc, tiến chắc”. Đây là sức mạnh của chiến tranh nhân dân.\nHậu phương không chỉ viện trợ bằng tiền hay tình báo; ngược lại, đóng góp rất to lớn."
  },
  {
    "id": "HIST12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điểm chung của các chiến lược chiến tranh của Mỹ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm chung của các chiến lược “Chiến tranh đặc biệt”, “Chiến tranh cục bộ” và “Việt Nam hóa chiến tranh” là gì?",
    "options": [
      "Đều do quân Mỹ trực tiếp chiến đấu là chủ yếu, quân đội Sài Gòn chỉ làm nhiệm vụ phụ trợ và hậu cần cho Mỹ",
      "Đều là chiến tranh xâm lược thực dân mới của Mỹ ở miền Nam Việt Nam và đều bị quân dân ta đánh bại",
      "Đều do quân đội Sài Gòn tự chủ hoàn toàn, không có sự chỉ huy hay viện trợ của Mỹ",
      "Đều kết thúc bằng thắng lợi của Mỹ và buộc ta phải chấp nhận ngừng bắn ở miền Nam"
    ],
    "correctIndex": 1,
    "hint": "Hãy tìm điểm giống về bản chất và kết quả của ba chiến lược.",
    "explanation": "Cả ba chiến lược đều là hình thức của chiến tranh xâm lược thực dân mới do Mỹ tiến hành ở miền Nam nhằm biến miền Nam thành thuộc địa kiểu mới, căn cứ quân sự của Mỹ, chống phá cách mạng; cả ba đều bị quân dân ta đánh bại (Ấp Bắc, Bình Giã, Ba Gia, Đồng Xoài; Mậu Thân và hai cuộc phản công mùa khô; tiến công chiến lược 1972).\nChỉ “Chiến tranh cục bộ” do quân Mỹ trực tiếp chiến đấu là chủ yếu; “Chiến tranh đặc biệt” và “Việt Nam hóa” dùng quân Sài Gòn là chủ yếu nhưng không tự chủ hoàn toàn, và cả ba đều thất bại."
  },
  {
    "id": "HIST12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh hai chiến thắng Điện Biên Phủ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm tương đồng giữa chiến thắng Điện Biên Phủ (1954) và chiến thắng “Điện Biên Phủ trên không” (12-1972) là gì?",
    "options": [
      "Cả hai đều chấm dứt hoàn toàn chiến tranh và thống nhất đất nước, đưa cả nước lên chủ nghĩa xã hội",
      "Cả hai đều giáng đòn quyết định vào ý chí xâm lược, buộc đối phương kí hiệp định chấm dứt chiến tranh (Giơnevơ 1954, Pari 1973)",
      "Cả hai đều là chiến thắng trước quân Pháp, buộc Pháp phải rút quân khỏi Đông Dương trong cùng một năm",
      "Cả hai đều diễn ra ở miền Nam Việt Nam, nhằm vào các căn cứ quân sự quan trọng của Mỹ ở Đông Nam Á, do Quân giải phóng miền Nam tiến hành bằng không quân"
    ],
    "correctIndex": 1,
    "hint": "Hãy xem hệ quả ngoại giao của mỗi chiến thắng.",
    "explanation": "Điện Biên Phủ (1954) buộc Pháp ký Hiệp định Giơnevơ; “Điện Biên Phủ trên không” (12-1972) làm phá sản cuộc tập kích chiến lược của Mỹ, buộc Mỹ ký Hiệp định Pari (27-1-1973). Cả hai đều là những thắng lợi quyết định làm thay đổi tương quan lực lượng và tạo thế cho ngoại giao.\nHai chiến thắng này nhằm vào hai kẻ thù khác nhau (Pháp, Mỹ), đều diễn ra ở miền Bắc (Điện Biên Phủ - Tây Bắc; Hà Nội, Hải Phòng), và cả hai chưa kết thúc hoàn toàn chiến tranh hay thống nhất đất nước."
  },
  {
    "id": "HIST12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các mốc hội nhập quốc tế của Việt Nam thời Đổi mới",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sắp xếp đúng thứ tự thời gian các sự kiện: (1) Việt Nam gia nhập ASEAN; (2) Việt Nam gia nhập APEC; (3) Việt Nam gia nhập WTO; (4) Việt Nam - Hoa Kỳ ký Hiệp định Thương mại song phương.",
    "options": [
      "(1), (2), (4), (3)",
      "(1), (2), (3), (4)",
      "(2), (1), (4), (3)",
      "(1), (4), (2), (3)"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ năm của từng sự kiện; chú ý sự kiện nào thuộc thập niên 1990, sự kiện nào thuộc thập niên 2000.",
    "explanation": "Việt Nam gia nhập ASEAN (28-7-1995) → gia nhập APEC (11-1998) → ký Hiệp định Thương mại Việt - Mỹ (13-7-2000) → gia nhập WTO (11-1-2007). Chuỗi mốc này thể hiện chủ trương chủ động, tích cực hội nhập quốc tế, từ khu vực đến toàn cầu.\nCác phương án khác nhầm thứ tự giữa APEC (1998) và Hiệp định thương mại với Mỹ (2000), hoặc đặt WTO không đúng vị trí cuối."
  },
  {
    "id": "HIST12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò của Nguyễn Ái Quốc - Hồ Chí Minh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào đánh giá đúng nhất vai trò của Nguyễn Ái Quốc - Hồ Chí Minh đối với cách mạng Việt Nam?",
    "options": [
      "Chỉ có vai trò về văn hóa, tư tưởng, không liên quan đến chính trị và lãnh đạo cách mạng Việt Nam",
      "Chỉ hoạt động ở nước ngoài, không trực tiếp lãnh đạo cách mạng trong nước và không tham gia kháng chiến, cũng không tham gia soạn thảo các văn kiện của Đảng và Nhà nước",
      "Chỉ có vai trò trong thời kì kháng chiến chống Mỹ, còn trước đó Người chỉ hoạt động ở nước ngoài",
      "Tìm ra con đường cứu nước đúng đắn, sáng lập và rèn luyện Đảng, lãnh đạo Cách mạng tháng Tám và hai cuộc kháng chiến"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ các mốc: 1911, 1920, 1930, 1941, 1945, 1946 - 1954 và 1954 - 1969.",
    "explanation": "Nguyễn Ái Quốc ra đi tìm đường cứu nước (1911), đến với chủ nghĩa Lênin (1920), chuẩn bị tư tưởng, chính trị, tổ chức, sáng lập Đảng (1930), trở về nước lãnh đạo Hội nghị TW8 (1941), Cách mạng tháng Tám, đọc Tuyên ngôn Độc lập (2-9-1945), lãnh đạo kháng chiến chống Pháp và chống Mỹ cho đến khi qua đời (2-9-1969).\nPhương án “chỉ chống Mỹ”, “chỉ văn hóa” hay “chỉ ở nước ngoài” đều phiến diện, không phản ánh đầy đủ vai trò lịch sử của Người."
  },
  {
    "id": "HIST12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Bom nguyên tử ở Nhật Bản 1945",
    "category": "exam",
    "difficulty": "easy",
    "question": "Mỹ ném hai quả bom nguyên tử xuống Nhật Bản vào ngày nào?",
    "options": [
      "Ngày 15-8-1945 xuống Hirôsima và ngày 2-9-1945 xuống Nagasaki",
      "Ngày 8-5-1945 xuống Tôkyô",
      "Ngày 7-12-1941 xuống Hirôsima và Nagasaki",
      "Ngày 6-8-1945 xuống Hirôsima và ngày 9-8-1945 xuống Nagasaki"
    ],
    "correctIndex": 3,
    "hint": "Hai sự kiện cách nhau ba ngày, ngay trước khi Nhật tuyên bố đầu hàng ngày 15-8-1945.",
    "explanation": "Ngày 6-8-1945 Mỹ ném quả bom nguyên tử đầu tiên xuống Hirôsima, ngày 9-8-1945 ném quả thứ hai xuống Nagasaki, giết hại hàng trăm nghìn dân thường. Cùng với việc Liên Xô tuyên chiến và tiến công đạo quân Quan Đông (8-1945), các sự kiện này buộc Nhật tuyên bố đầu hàng Đồng minh ngày 15-8-1945.\nNgày 15-8 là ngày Nhật đầu hàng; 2-9-1945 là ngày Nhật kí văn bản đầu hàng chính thức; 7-12-1941 là ngày Nhật tấn công Trân Châu Cảng; 8-5-1945 là ngày Đức đầu hàng."
  },
  {
    "id": "HIST12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệp ước INF 1987",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hiệp ước INF (8-12-1987) giữa Liên Xô và Mỹ có nội dung chủ yếu nào?",
    "options": [
      "Xóa bỏ toàn bộ vũ khí hạt nhân chiến lược của hai nước trong vòng mười năm",
      "Giải thể NATO và Tổ chức Hiệp ước Vácsava, rút quân đội khỏi châu Âu",
      "Thành lập khối quân sự chung của hai nước để chống khủng bố quốc tế",
      "Loại bỏ toàn bộ tên lửa tầm trung và tầm ngắn của hai nước"
    ],
    "correctIndex": 3,
    "hint": "Hiệp ước được Rigân và Goócbachốp ký ở Oasinhtơn, trong thời kì hòa hoãn cuối Chiến tranh lạnh.",
    "explanation": "Ngày 8-12-1987, Tổng thống Mỹ Rigân và Tổng bí thư Liên Xô Goócbachốp ký Hiệp ước Xóa bỏ các tên lửa tầm trung và tầm ngắn (INF) ở Oasinhtơn, lần đầu tiên hai nước cam kết loại bỏ hoàn toàn một loại vũ khí hạt nhân. Hiệp ước là bước tiến lớn của quá trình hạn chế chạy đua vũ trang, dẫn tới chấm dứt Chiến tranh lạnh.\nHiệp ước không xóa bỏ toàn bộ vũ khí hạt nhân, không lập khối quân sự chung và không giải thể NATO hay Vácsava (Vácsava giải thể 1-7-1991)."
  },
  {
    "id": "HIST12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Hội nghị Têhêran 1943",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hội nghị Têhêran (28-11 đến 1-12-1943) của ba cường quốc Liên Xô, Mỹ, Anh có quyết định quan trọng nào?",
    "options": [
      "Mở mặt trận thứ hai ở Tây Âu (chậm nhất vào tháng 5-1944) để đánh bại phát xít Đức",
      "Phân chia khu vực chiếm đóng nước Đức và Béclin giữa ba cường quốc sau chiến tranh",
      "Giải giáp quân Nhật ở Đông Dương, quân Trung Hoa Dân quốc vào miền Bắc, quân Anh vào miền Nam",
      "Thành lập Liên hợp quốc và thông qua Hiến chương Liên hợp quốc, quyết định họp hội nghị ở Xan Phranxixcô"
    ],
    "correctIndex": 0,
    "hint": "Quyết định này dẫn đến cuộc đổ bộ Noócmăngđi (6-6-1944).",
    "explanation": "Hội nghị Têhêran (Iran) họp từ 28-11 đến 1-12-1943 với sự tham gia của Xta-lin, Rudơven và Sớcsin, nhất trí mở mặt trận thứ hai ở Tây Âu (thực hiện bằng cuộc đổ bộ Noócmăngđi ngày 6-6-1944), phối hợp với Hồng quân Liên Xô đánh bại phát xít Đức.\nViệc thành lập Liên hợp quốc, phân chia khu vực chiếm đóng nước Đức được bàn tại Ianta (2-1945); giải giáp quân Nhật ở Đông Dương được quyết định tại Pốtxđam (7-1945)."
  },
  {
    "id": "HIST12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Việt Nam trong Phong trào Không liên kết",
    "category": "exam",
    "difficulty": "medium",
    "question": "Việt Nam trở thành thành viên chính thức của Phong trào Không liên kết vào thời gian nào?",
    "options": [
      "Năm 1961",
      "Năm 2007",
      "Năm 1976",
      "Năm 1995"
    ],
    "correctIndex": 2,
    "hint": "Việt Nam gia nhập sau khi đất nước thống nhất, ngay trước khi vào Liên hợp quốc (1977).",
    "explanation": "Phong trào Không liên kết thành lập năm 1961 (Hội nghị Bengrát); Việt Nam trở thành thành viên chính thức năm 1976 (Hội nghị cấp cao tại Côlômbô, 8-1976), thể hiện đường lối đối ngoại hòa bình, độc lập, tự chủ sau khi đất nước thống nhất, đồng thời mở rộng quan hệ với các nước đang phát triển.\n1961 là năm Phong trào ra đời (Việt Nam chưa là thành viên); 1995 là năm gia nhập ASEAN; 2007 là năm gia nhập WTO."
  },
  {
    "id": "HIST12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Khởi nghĩa Ba Tơ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khởi nghĩa Ba Tơ (Quảng Ngãi) nổ ra ngày 11-3-1945 trong hoàn cảnh nào?",
    "options": [
      "Ngay sau khi Nhật đảo chính Pháp (9-3-1945), nhân dân Ba Tơ nổi dậy giành chính quyền, lập Đội du kích Ba Tơ",
      "Sau khi ký Hiệp định Sơ bộ, nhân dân Ba Tơ nổi dậy chống quân Pháp trở lại Quảng Ngãi và Nam Trung Bộ",
      "Trước khi Nhật vào Đông Dương, nhân dân Ba Tơ nổi dậy chống thực dân Pháp, thành lập Đội cứu quốc quân",
      "Sau khi Nhật đầu hàng Đồng minh, nhân dân Ba Tơ nổi dậy giành chính quyền khi quân Nhật đang tháo chạy khỏi Đông Dương và quân Đồng minh sắp vào Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Cuộc khởi nghĩa diễn ra chỉ hai ngày sau cuộc đảo chính của Nhật.",
    "explanation": "Ngày 9-3-1945 Nhật đảo chính Pháp; hai ngày sau, ngày 11-3-1945, nhân dân Ba Tơ (Quảng Ngãi) dưới sự lãnh đạo của tổ chức Đảng địa phương nổi dậy, phá nhà tù, giành chính quyền; ngày 14-3-1945, Đội du kích Ba Tơ ra đời, là một trong những lực lượng vũ trang đầu tiên của cách mạng ở miền Trung. Đây là cuộc khởi nghĩa từng phần tiêu biểu của cao trào kháng Nhật cứu nước.\nNhật đầu hàng ngày 15-8-1945, Hiệp định Sơ bộ kí ngày 6-3-1946, và Nhật vào Đông Dương từ 9-1940."
  },
  {
    "id": "HIST12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chính phủ liên hiệp kháng chiến",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ngày 2-3-1946, Quốc hội khóa I họp kì đầu tiên và quyết định điều gì quan trọng?",
    "options": [
      "Thông qua Hiến pháp 1946, quy định thể chế dân chủ cộng hòa, quyền lợi của công dân và thành lập Tòa án tối cao",
      "Bầu Chính phủ liên hiệp kháng chiến do Chủ tịch Hồ Chí Minh đứng đầu, gồm đại biểu nhiều thành phần",
      "Phê chuẩn Hiệp định Giơnevơ về Đông Dương và quyết định chia cắt đất nước theo vĩ tuyến 17",
      "Tuyên bố độc lập và thành lập nước Việt Nam Dân chủ Cộng hòa, công bố Chính phủ lâm thời"
    ],
    "correctIndex": 1,
    "hint": "Chính phủ này được thành lập trong lúc đất nước phải đối phó với nhiều kẻ thù.",
    "explanation": "Ngày 2-3-1946, Quốc hội khóa I họp kì đầu tiên, bầu Chính phủ liên hiệp kháng chiến do Chủ tịch Hồ Chí Minh đứng đầu, gồm đại biểu của nhiều đảng phái, tôn giáo, dân tộc; quyết định lập Kháng chiến ủy viên hội, thể hiện tinh thần đại đoàn kết toàn dân trong bối cảnh khó khăn.\nHiến pháp 1946 được thông qua ngày 9-11-1946 (kì họp thứ hai); độc lập tuyên bố 2-9-1945; Hiệp định Giơnevơ kí ngày 21-7-1954."
  },
  {
    "id": "HIST12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Phong trào Ba sẵn sàng và Ba đảm đang",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phong trào “Ba đảm đang” trong những năm kháng chiến chống Mỹ là phong trào của lực lượng nào ở miền Bắc?",
    "options": [
      "Thanh niên miền Bắc (sẵn sàng đi bất cứ đâu, làm bất cứ việc gì khi Tổ quốc cần)",
      "Phụ nữ miền Bắc (đảm đang sản xuất, công tác, chiến đấu và phục vụ chiến đấu)",
      "Công nhân miền Bắc (thi đua sản xuất công nghiệp, bảo vệ nhà máy, hầm mỏ trong chiến tranh phá hoại)",
      "Nông dân miền Bắc (thi đua sản xuất lương thực, thực phẩm, chi viện cho miền Nam)"
    ],
    "correctIndex": 1,
    "hint": "Phong trào dành cho phụ nữ phát động tháng 3-1965, còn phong trào “Ba sẵn sàng” dành cho thanh niên.",
    "explanation": "Ở miền Bắc, phong trào “Ba sẵn sàng” (sẵn sàng nhập ngũ, sẵn sàng đi bất cứ đâu, sẵn sàng làm bất cứ việc gì) do thanh niên phát động năm 1964; phong trào “Ba đảm đang” (đảm đang sản xuất và công tác, đảm đang gia đình, đảm đang phục vụ chiến đấu và chiến đấu) do phụ nữ phát động tháng 3-1965. Hai phong trào góp phần quan trọng bảo vệ miền Bắc và chi viện cho miền Nam.\nNông dân, công nhân có các phong trào thi đua khác (Hợp tác xã, Gió Đại Phong, Sóng Duyên Hải…)."
  },
  {
    "id": "HIST12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Hậu phương lớn - tiền tuyến lớn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao miền Bắc được gọi là “hậu phương lớn”, miền Nam là “tiền tuyến lớn” trong kháng chiến chống Mỹ?",
    "options": [
      "Vì miền Bắc không bị Mỹ ném bom nên có thể tập trung sản xuất và viện trợ vũ khí cho miền Nam",
      "Vì miền Nam không tham gia chiến đấu mà chỉ cung cấp lương thực cho miền Bắc trong thời gian chiến tranh, còn miền Bắc trực tiếp đánh Mỹ trên chiến trường",
      "Vì miền Bắc có diện tích và dân số lớn hơn miền Nam nên đảm nhiệm toàn bộ việc sản xuất cho cả nước",
      "Miền Bắc xây dựng CNXH, chi viện sức người sức của cho miền Nam; miền Nam trực tiếp chiến đấu chống Mỹ, ngụy"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ khẩu hiệu “Tất cả cho tiền tuyến, tất cả để chiến thắng”.",
    "explanation": "Từ 1954, miền Bắc hoàn toàn giải phóng, tiến lên xây dựng CNXH, trở thành hậu phương lớn, vừa chiến đấu chống chiến tranh phá hoại vừa chi viện sức người, sức của qua đường Trường Sơn và đường biển cho miền Nam (khẩu hiệu “Thóc không thiếu một cân, quân không thiếu một người”). Miền Nam là tiền tuyến lớn, trực tiếp đối đầu với Mỹ và chính quyền Sài Gòn.\nKhông phải do diện tích; miền Bắc bị ném bom ác liệt (1964-1973); miền Nam vẫn chiến đấu kiên cường."
  },
  {
    "id": "HIST12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh chiến dịch Biên giới và Điện Biên Phủ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sự khác nhau về ý nghĩa giữa chiến dịch Biên giới thu - đông 1950 và chiến dịch Điện Biên Phủ (1954) là gì?",
    "options": [
      "Biên giới 1950 giúp ta giành thế chủ động ở chiến trường chính Bắc Bộ; Điện Biên Phủ là trận quyết chiến chiến lược, buộc Pháp ký Hiệp định Giơnevơ",
      "Cả hai đều do Pháp chủ động mở màn, buộc ta phải chuyển sang phòng ngự và kết thúc bằng hiệp định đình chiến",
      "Biên giới 1950 kết thúc cuộc kháng chiến chống Pháp; Điện Biên Phủ mở đầu cuộc kháng chiến toàn quốc ở miền Bắc, buộc Pháp phải ký Hiệp định Sơ bộ và rút quân khỏi Đông Dương ngay sau đó",
      "Cả hai chiến dịch đều ở Nam Bộ và đều do quân Pháp mở màn, kết thúc bằng thắng lợi của Pháp"
    ],
    "correctIndex": 0,
    "hint": "Hãy xếp hai chiến dịch vào hai mốc: giành thế chủ động và quyết chiến chiến lược.",
    "explanation": "Chiến dịch Biên giới (1950) là chiến dịch lớn đầu tiên ta chủ động mở, giành thế chủ động trên chiến trường chính Bắc Bộ, mở thông biên giới với các nước XHCN. Chiến dịch Điện Biên Phủ (1954) là trận quyết chiến chiến lược, đập tan kế hoạch Nava, buộc Pháp phải đàm phán và ký Hiệp định Giơnevơ.\nBiên giới không kết thúc kháng chiến (diễn ra giữa chừng), Điện Biên Phủ không mở đầu kháng chiến (mở đầu là 19-12-1946), hai chiến dịch đều ở miền Bắc và do ta chủ động tiến công."
  },
  {
    "id": "HIST12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Vừa kháng chiến vừa kiến quốc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phương châm “vừa kháng chiến, vừa kiến quốc” trong kháng chiến chống Pháp được thể hiện qua việc làm nào?",
    "options": [
      "Ngừng kháng chiến để xây dựng kinh tế, tạm hòa hoãn với Pháp nhằm khôi phục sản xuất nông nghiệp",
      "Vừa đánh Pháp vừa xây dựng hậu phương: thi đua ái quốc, giảm tô, cải cách ruộng đất, cải cách giáo dục, củng cố Mặt trận Liên Việt, xây dựng Đảng",
      "Chỉ tập trung chiến đấu quân sự, không quan tâm đời sống nhân dân và xây dựng hậu phương",
      "Chỉ xây dựng kinh tế, văn hóa, giáo dục mà không chiến đấu, giao nhiệm vụ đánh Pháp cho quân đội các nước bạn, đồng thời tập trung phát triển công nghiệp nặng ở miền Bắc và xây dựng chủ nghĩa xã hội"
    ],
    "correctIndex": 1,
    "hint": "Kháng chiến là đánh giặc; kiến quốc là xây dựng chế độ mới ở hậu phương.",
    "explanation": "Trong kháng chiến chống Pháp, Đảng chủ trương “vừa kháng chiến, vừa kiến quốc”: vừa chiến đấu chống thực dân Pháp, vừa xây dựng hậu phương: phát động Thi đua ái quốc (1948), giảm tô (1949), cải cách giáo dục (1950), thành lập Mặt trận Liên Việt (1951), Đại hội II (1951), cải cách ruộng đất (1953); đều nhằm tăng sức mạnh hậu phương cho tiền tuyến.\nCác phương án chỉ chiến đấu, ngừng chiến hoặc chỉ làm kinh tế đều trái với phương châm này."
  },
  {
    "id": "HIST12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Những sự kiện lớn của năm 1949",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhóm sự kiện nào sau đây đều diễn ra vào năm 1949?",
    "options": [
      "Thành lập SEV (1-1949), Học thuyết Truman (3-1947), thành lập nước CHND Trung Hoa (10-1949)",
      "Thành lập SEV (1-1949), thành lập NATO (4-1949), thành lập nước CHND Trung Hoa (10-1949)",
      "Thành lập SEV (1-1949), thành lập NATO (4-1949), thành lập Tổ chức Hiệp ước Vácsava (5-1955)",
      "Thành lập NATO (4-1949), Kế hoạch Mácsan (1948), thành lập nước CHND Trung Hoa (10-1949)"
    ],
    "correctIndex": 1,
    "hint": "Hãy rà từng mốc: Vácsava là 1955, Học thuyết Truman là 1947, Kế hoạch Mácsan là 1948.",
    "explanation": "Năm 1949 có ba sự kiện lớn: SEV thành lập ngày 8-1-1949; NATO thành lập ngày 4-4-1949; nước CHND Trung Hoa thành lập ngày 1-10-1949 (ngoài ra Liên Xô thử thành công bom nguyên tử 8-1949, CHLB Đức và CHDC Đức ra đời).\nTổ chức Hiệp ước Vácsava thành lập năm 1955; Học thuyết Truman là năm 1947; Kế hoạch Mácsan được thực hiện từ 1948. Mẹo nhớ: 1949 là “năm bản lề” của Chiến tranh lạnh."
  },
  {
    "id": "HIST12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Những sự kiện lớn của năm 1975",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhóm sự kiện nào đều diễn ra vào năm 1975?",
    "options": [
      "Giải phóng hoàn toàn miền Nam Việt Nam (30-4), Định ước Henxinki (1-8), Môdămbích và Ănggôla giành độc lập",
      "Hiệp định Pari về Việt Nam (1-1973), Định ước Henxinki (1975), Ănggôla giành độc lập (1975)",
      "Hội nghị Băngđung (1955), giải phóng miền Nam (1975), ASEAN thành lập (1967)",
      "Hội nghị Manta (1989), giải phóng miền Nam (1975), Liên Xô tan rã (1991)"
    ],
    "correctIndex": 0,
    "hint": "Năm 1975 là năm kết thúc chiến tranh ở Việt Nam và hòa hoãn Đông - Tây ở châu Âu.",
    "explanation": "Năm 1975: ngày 30-4 miền Nam Việt Nam được giải phóng; ngày 1-8 các nước châu Âu cùng Mỹ và Canada kí Định ước Henxinki; các thuộc địa của Bồ Đào Nha ở châu Phi như Môdămbích (6-1975) và Ănggôla (11-1975) giành độc lập.\nHiệp định Pari về Việt Nam kí tháng 1-1973; Hội nghị Băngđung năm 1955; ASEAN thành lập năm 1967; Hội nghị Manta năm 1989; Liên Xô tan rã năm 1991."
  },
  {
    "id": "HIST12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Khoảng thời gian chuẩn bị cho Cách mạng tháng Tám",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ khi Đảng Cộng sản Việt Nam ra đời (1930) đến thắng lợi của Cách mạng tháng Tám (1945) là khoảng bao nhiêu năm chuẩn bị?",
    "options": [
      "15 năm",
      "9 năm",
      "21 năm",
      "30 năm"
    ],
    "correctIndex": 0,
    "hint": "Lấy 1945 trừ 1930.",
    "explanation": "Từ ngày 3-2-1930 (thành lập Đảng) đến tháng 8-1945 (Cách mạng tháng Tám thắng lợi) là 15 năm: thời gian Đảng chuẩn bị về đường lối, tổ chức, lực lượng, qua ba cuộc tập dượt (phong trào 1930-1931, phong trào dân chủ 1936-1939 và cao trào kháng Nhật cứu nước 1945).\nMốc 9 năm là thời gian kháng chiến chống Pháp (1945-1954); 21 năm là kháng chiến chống Mỹ (1954-1975); 30 năm là tổng thời gian hai cuộc kháng chiến (1945-1975). Cần phân biệt các khoảng thời gian."
  },
  {
    "id": "HIST12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp sự kiện 1940 - 1945",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sắp xếp theo thứ tự thời gian: (1) Khởi nghĩa Nam Kỳ; (2) Hội nghị Trung ương 8; (3) Thành lập Đội Việt Nam tuyên truyền giải phóng quân; (4) Nhật đảo chính Pháp.",
    "options": [
      "(1), (3), (2), (4)",
      "(1), (2), (4), (3)",
      "(1), (2), (3), (4)",
      "(2), (1), (3), (4)"
    ],
    "correctIndex": 2,
    "hint": "Mỗi sự kiện thuộc một năm khác nhau trong khoảng 1940 - 1945; hãy xác định năm của từng sự kiện rồi xếp từ sớm đến muộn.",
    "explanation": "Khởi nghĩa Nam Kỳ (23-11-1940) → Hội nghị Trung ương 8 (5-1941) → Thành lập Đội Việt Nam tuyên truyền giải phóng quân (22-12-1944) → Nhật đảo chính Pháp (9-3-1945). Đó là thứ tự của giai đoạn chuẩn bị trực tiếp cho Tổng khởi nghĩa tháng Tám.\nCác thứ tự còn lại đảo ngược các mốc 1941 - 1944 - 1945; lỗi thường gặp là đặt đội VNTTGPQ (12-1944) trước Hội nghị TW8 (5-1941), hoặc đặt cuộc đảo chính Nhật (3-1945) trước tháng 12-1944."
  },
  {
    "id": "HIST12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Những sự kiện lớn diễn ra vào tháng 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhóm sự kiện nào đều diễn ra vào tháng 10 (các năm khác nhau)?",
    "options": [
      "Liên hợp quốc chính thức thành lập (1945), Hội nghị Trung ương lần thứ nhất của Đảng (1930), tiếp quản Thủ đô Hà Nội (1954)",
      "Liên hợp quốc chính thức thành lập (1945), khởi nghĩa Bắc Sơn (1940), tiếp quản Thủ đô Hà Nội (1954)",
      "Hội nghị Ianta (1945), Hội nghị Trung ương lần thứ nhất của Đảng (1930), tiếp quản Thủ đô Hà Nội (1954)",
      "Liên hợp quốc chính thức thành lập (1945), Hội nghị Trung ương lần thứ nhất của Đảng (1930), Hiệp định Giơnevơ (1954)"
    ],
    "correctIndex": 0,
    "hint": "Các nhóm chỉ khác nhau ở một sự kiện; hãy kiểm tra tháng diễn ra của sự kiện khác biệt đó.",
    "explanation": "Ba sự kiện đều ở tháng 10: Liên hợp quốc chính thức ra đời (24-10-1945); Hội nghị Trung ương lần thứ nhất (14 đến 30-10-1930) đổi tên Đảng, thông qua Luận cương, bầu Trần Phú làm Tổng bí thư; bộ đội ta tiếp quản Thủ đô Hà Nội (10-10-1954).\nHội nghị Ianta họp tháng 2-1945; khởi nghĩa Bắc Sơn tháng 9-1940; Hiệp định Giơnevơ kí tháng 7-1954, nên các nhóm còn lại có một sự kiện không thuộc tháng 10."
  },
  {
    "id": "HIST12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Sự kiện không thuộc tháng 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự kiện nào sau đây KHÔNG diễn ra vào tháng 12?",
    "options": [
      "Liên Xô chấm dứt tồn tại (25-12-1991)",
      "Thành lập Đội Việt Nam tuyên truyền giải phóng quân (22-12-1944)",
      "Toàn quốc kháng chiến bùng nổ (19-12-1946)",
      "Khởi nghĩa Bắc Sơn (27-9-1940)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu ngày - tháng của từng sự kiện với tháng 12; sự kiện lệch tháng chính là đáp án.",
    "explanation": "Khởi nghĩa Bắc Sơn nổ ra ngày 27-9-1940 (tháng 9), nên đây là sự kiện KHÔNG diễn ra vào tháng 12. Các sự kiện còn lại đều ở tháng 12: Toàn quốc kháng chiến (19-12-1946), Đội Việt Nam tuyên truyền giải phóng quân (22-12-1944) và Liên Xô chấm dứt tồn tại (25-12-1991). Ngoài ra, “Điện Biên Phủ trên không” (12-1972), Đại hội IV (12-1976) và Đại hội VI (12-1986) cũng diễn ra tháng 12.\nMẹo nhớ: ngoài ba sự kiện trên, nhiều Đại hội của Đảng họp vào tháng 12."
  },
  {
    "id": "HIST12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp sự kiện năm 1930",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sắp xếp theo thứ tự thời gian các sự kiện năm 1930: (1) Khởi nghĩa Yên Bái; (2) Biểu tình của nông dân Hưng Nguyên (Nghệ An); (3) Hội nghị Trung ương lần thứ nhất của Đảng; (4) Ngày Quốc tế Lao động đầu tiên có sự lãnh đạo của Đảng.",
    "options": [
      "(4), (1), (2), (3)",
      "(1), (2), (4), (3)",
      "(1), (4), (3), (2)",
      "(1), (4), (2), (3)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ ngày tháng cụ thể của mỗi sự kiện; hai sự kiện thuộc nửa đầu năm 1930 và hai sự kiện thuộc nửa cuối năm.",
    "explanation": "Thứ tự đúng: Khởi nghĩa Yên Bái (9-2-1930) → Ngày Quốc tế Lao động 1-5-1930 → Biểu tình Hưng Nguyên (12-9-1930) → Hội nghị Trung ương lần thứ nhất (14 đến 30-10-1930). Các sự kiện này nằm trong cao trào cách mạng 1930-1931.\nLỗi thường gặp: đặt 1-5-1930 trước khởi nghĩa Yên Bái, hoặc đặt Hội nghị Trung ương tháng 10 trước biểu tình Hưng Nguyên tháng 9."
  },
  {
    "id": "HIST12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ghép cặp từ khóa - sự kiện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong các cặp “từ khóa - sự kiện” sau, cặp nào KHÔNG chính xác?",
    "options": [
      "“Thần tốc, táo bạo, bất ngờ, chắc thắng” - chiến dịch Điện Biên Phủ",
      "“Đồng khởi” - phong trào nổi dậy 1959 - 1960 ở miền Nam, mở đầu từ Bến Tre",
      "“Tuần lễ vàng” - phong trào quyên góp vàng, tháng 9-1945",
      "“Điện Biên Phủ trên không” - cuộc tập kích B-52 vào Hà Nội, tháng 12-1972"
    ],
    "correctIndex": 0,
    "hint": "Hãy đối chiếu từng từ khóa với đúng chiến dịch mang phương châm đó; chú ý các phương châm quân sự dễ nhầm giữa năm 1954 và năm 1975.",
    "explanation": "Phương châm “thần tốc, táo bạo, bất ngờ, chắc thắng” thuộc chiến dịch Hồ Chí Minh (4-1975), còn phương châm của Điện Biên Phủ là “đánh chắc, tiến chắc” (từ 26-1-1954). Vì vậy cặp đầu tiên không chính xác.\nCác cặp còn lại đúng: “Điện Biên Phủ trên không” là chiến thắng 18 đến 29-12-1972; “Đồng khởi” là phong trào nổi dậy 1959-1960; “Tuần lễ vàng” diễn ra 17 đến 24-9-1945."
  },
  {
    "id": "HIST12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chuỗi nhân quả Nava - Điện Biên Phủ - Giơnevơ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chuỗi sự kiện nào phản ánh đúng quan hệ nhân - quả và thứ tự thời gian trong giai đoạn cuối kháng chiến chống Pháp?",
    "options": [
      "Chiến dịch Điện Biên Phủ (3 đến 5-1954) → kế hoạch Nava (7-1953) → Hiệp định Giơnevơ (21-7-1954)",
      "Hiệp định Giơnevơ (21-7-1954) → chiến dịch Điện Biên Phủ (3 đến 5-1954) → kế hoạch Nava (7-1953)",
      "Kế hoạch Nava (7-1953) → Hiệp định Giơnevơ (21-7-1954) → chiến dịch Điện Biên Phủ (3 đến 5-1954)",
      "Kế hoạch Nava (7-1953) → chiến dịch Điện Biên Phủ (3 đến 5-1954) → Hiệp định Giơnevơ (21-7-1954)"
    ],
    "correctIndex": 3,
    "hint": "Nava dồn lực lượng vào Điện Biên Phủ; thất bại ở đây buộc Pháp phải ngồi vào đàm phán.",
    "explanation": "Kế hoạch Nava (7-1953) khiến Pháp tập trung lực lượng ở Điện Biên Phủ; quân ta mở chiến dịch Điện Biên Phủ (13-3 đến 7-5-1954), tiêu diệt toàn bộ tập đoàn cứ điểm; thất bại ấy buộc Pháp ký Hiệp định Giơnevơ ngày 21-7-1954.\nCác chuỗi còn lại đảo ngược thứ tự: không thể có Giơnevơ trước Điện Biên Phủ, cũng không thể có chiến dịch Điện Biên Phủ trước khi Nava đề ra kế hoạch."
  },
  {
    "id": "HIST12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Số thứ tự thành viên Việt Nam trong các tổ chức",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách ghi nhớ nào dưới đây đúng về vị trí của Việt Nam khi gia nhập các tổ chức quốc tế?",
    "options": [
      "Thành viên thứ 150 của Liên hợp quốc (1977), thứ 7 của ASEAN (1995), thứ 149 của Tổ chức WTO (2007)",
      "Thành viên thứ 149 của Liên hợp quốc (1977), thứ 6 của ASEAN (1995), thứ 150 của WTO (2007)",
      "Thành viên thứ 149 của Liên hợp quốc (1977), thứ 7 của ASEAN (1995), thứ 150 của WTO (2007)",
      "Thành viên thứ 7 của Liên hợp quốc (1977), thứ 149 của ASEAN (1995), thứ 150 của WTO (2007)"
    ],
    "correctIndex": 2,
    "hint": "Chỉ có Liên hợp quốc và WTO có số thứ tự gần 150, còn ASEAN chỉ có 10 thành viên.",
    "explanation": "Việt Nam là thành viên thứ 149 của Liên hợp quốc (20-9-1977), thành viên thứ 7 của ASEAN (28-7-1995) và thành viên thứ 150 của WTO (11-1-2007). Nhớ: số 149 gắn với năm 1977, số 7 gắn với năm 1995, số 150 gắn với năm 2007.\nCác phương án khác đảo vị trí số thứ tự, hoặc sai số thứ tự ASEAN (thành viên thứ 6 là Brunây, 1984), hoặc cho rằng ASEAN có tới 149 thành viên (vô lí vì ASEAN chỉ có 10 nước vào năm 1999)."
  }
];

export const getQuestionsByWeekHist12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_HIST12.filter(q => q.week === num);
};

export const getFilteredQuestionsHist12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_HIST12];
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
