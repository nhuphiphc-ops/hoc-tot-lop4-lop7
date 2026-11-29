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
    "desc": "Luyện tập chuyên sâu bài học Tuần 1 môn Lịch Sử 12."
  },
  "2": {
    "title": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 2 môn Lịch Sử 12."
  },
  "3": {
    "title": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 3 môn Lịch Sử 12."
  },
  "4": {
    "title": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 4 môn Lịch Sử 12."
  },
  "5": {
    "title": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 5 môn Lịch Sử 12."
  },
  "6": {
    "title": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 6 môn Lịch Sử 12."
  },
  "7": {
    "title": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 7 môn Lịch Sử 12."
  },
  "8": {
    "title": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 8 môn Lịch Sử 12."
  },
  "9": {
    "title": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "stageId": 1,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 9 môn Lịch Sử 12."
  },
  "10": {
    "title": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 10 môn Lịch Sử 12."
  },
  "11": {
    "title": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 11 môn Lịch Sử 12."
  },
  "12": {
    "title": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 12 môn Lịch Sử 12."
  },
  "13": {
    "title": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 13 môn Lịch Sử 12."
  },
  "14": {
    "title": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 14 môn Lịch Sử 12."
  },
  "15": {
    "title": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 15 môn Lịch Sử 12."
  },
  "16": {
    "title": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 16 môn Lịch Sử 12."
  },
  "17": {
    "title": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 17 môn Lịch Sử 12."
  },
  "18": {
    "title": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "stageId": 2,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 18 môn Lịch Sử 12."
  },
  "19": {
    "title": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 19 môn Lịch Sử 12."
  },
  "20": {
    "title": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 20 môn Lịch Sử 12."
  },
  "21": {
    "title": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 21 môn Lịch Sử 12."
  },
  "22": {
    "title": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 22 môn Lịch Sử 12."
  },
  "23": {
    "title": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 23 môn Lịch Sử 12."
  },
  "24": {
    "title": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 24 môn Lịch Sử 12."
  },
  "25": {
    "title": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 25 môn Lịch Sử 12."
  },
  "26": {
    "title": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 26 môn Lịch Sử 12."
  },
  "27": {
    "title": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "stageId": 3,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 27 môn Lịch Sử 12."
  },
  "28": {
    "title": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 28 môn Lịch Sử 12."
  },
  "29": {
    "title": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 29 môn Lịch Sử 12."
  },
  "30": {
    "title": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 30 môn Lịch Sử 12."
  },
  "31": {
    "title": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 31 môn Lịch Sử 12."
  },
  "32": {
    "title": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 32 môn Lịch Sử 12."
  },
  "33": {
    "title": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 33 môn Lịch Sử 12."
  },
  "34": {
    "title": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 34 môn Lịch Sử 12."
  },
  "35": {
    "title": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện tập chuyên sâu bài học Tuần 35 môn Lịch Sử 12."
  }
};

export const QUESTION_BANK_HIST12 = [
  {
    "id": "hist12_w1_q1",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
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
    "id": "hist12_w1_q2",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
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
    "id": "hist12_w1_q3",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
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
    "id": "hist12_w1_q4",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "question": "Theo thỏa thuận tại Hội nghị Ianta, vùng nào thuộc phạm vi ảnh hưởng của Liên Xô?",
    "options": [
      "Đông Âu (cùng khu vực chiếm đóng ở phía đông nước Đức)",
      "Tây Âu và Tây Béc-lin",
      "Đông Âu và toàn bộ nước Đức",
      "Toàn bộ châu Âu trừ Anh"
    ],
    "correctIndex": 0,
    "hint": "Hồng quân Liên Xô giải phóng và tiến quân đến đâu thì có ảnh hưởng ở đó; các nước Tây Âu thuộc phạm vi của Mỹ - Anh.",
    "explanation": "Ianta phân chia phạm vi ảnh hưởng ở châu Âu: Liên Xô chiếm đóng Đông Đức và có ảnh hưởng ở Đông Âu; Mỹ, Anh, Pháp chiếm đóng Tây Đức, Tây Béc-lin và Tây Âu nằm trong phạm vi ảnh hưởng của Mỹ - Anh.\nĐức bị chia làm 4 khu vực chiếm đóng (Liên Xô, Mỹ, Anh, Pháp), Béc-lin cũng bị chia như vậy. Vì thế phương án “toàn bộ nước Đức” hoặc “Tây Béc-lin” là sai.\nChính sự phân chia này đặt nền móng cho trật tự hai cực và sự chia cắt nước Đức sau 1949."
  },
  {
    "id": "hist12_w1_q5",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "question": "Đặc trưng nổi bật nhất của trật tự thế giới hai cực Ianta là gì?",
    "options": [
      "Các nước đang phát triển thành lực lượng quyết định trật tự thế giới",
      "Mỹ giữ vai trò siêu cường duy nhất chi phối mọi vấn đề quốc tế",
      "Thế giới có nhiều trung tâm quyền lực ngang nhau như Mỹ, Liên Xô, Nhật Bản, Tây Âu",
      "Thế giới chia thành hai phe đối lập: TBCN do Mỹ đứng đầu và XHCN do Liên Xô đứng đầu"
    ],
    "correctIndex": 3,
    "hint": "Hai cực là hai siêu cường có sức mạnh vượt trội; hãy nhớ đến thuật ngữ Chiến tranh lạnh.",
    "explanation": "Trật tự Ianta là trật tự thế giới hình thành sau CTTG II với hai cực là Mỹ và Liên Xô; thế giới chia thành hai phe, quan hệ giữa hai phe là đối đầu (Chiến tranh lạnh) nhưng tránh xung đột trực tiếp.\n- Phương án “nhiều trung tâm” phản ánh xu thế đa cực sau Chiến tranh lạnh.\n- Phương án “Mỹ là siêu cường duy nhất” là cách nhìn về thế giới “nhất siêu đa cường” đầu thập niên 1990.\nTrật tự hai cực kết thúc cùng với sự tan rã của Liên Xô năm 1991."
  },
  {
    "id": "hist12_w1_q6",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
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
    "id": "hist12_w1_q7",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "question": "Năm ủy viên thường trực của Hội đồng Bảo an Liên hợp quốc là những nước nào?",
    "options": [
      "Mỹ, Liên Xô (nay là Nga), Anh, Đức, Nhật Bản",
      "Mỹ, Anh, Pháp, Đức, Trung Quốc",
      "Mỹ, Liên Xô (nay là Nga), Anh, Pháp, Ấn Độ",
      "Mỹ, Liên Xô (nay là Nga), Anh, Pháp, Trung Quốc"
    ],
    "correctIndex": 3,
    "hint": "Đây là các cường quốc thắng trận trong CTTG II, có quyền phủ quyết.",
    "explanation": "Năm ủy viên thường trực gồm Mỹ, Liên Xô (nay là Liên bang Nga), Anh, Pháp, Trung Quốc. Đây là các nước đóng vai trò chủ chốt trong chiến thắng chủ nghĩa phát xít.\nNguyên tắc nhất trí giữa 5 nước lớn: một nghị quyết quan trọng chỉ được thông qua khi không có ủy viên thường trực nào bỏ phiếu phủ quyết. Đức, Nhật là các nước bại trận nên không thể là ủy viên thường trực; Ấn Độ chưa là ủy viên thường trực.\nHội đồng Bảo an có 15 thành viên: 5 thường trực và 10 không thường trực (nhiệm kỳ 2 năm)."
  },
  {
    "id": "hist12_w1_q8",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "question": "Nhận định nào sau đây đánh giá đúng nhất về những thỏa thuận của Hội nghị Ianta (2-1945)?",
    "options": [
      "Vừa tạo điều kiện kết thúc chiến tranh nhanh chóng, vừa phân chia phạm vi ảnh hưởng giữa các cường quốc, hình thành trật tự hai cực",
      "Chỉ có ý nghĩa quân sự, không ảnh hưởng đến quan hệ quốc tế sau chiến tranh",
      "Xóa bỏ hệ thống thuộc địa, trao độc lập cho các dân tộc bị áp bức",
      "Chấm dứt hoàn toàn sự chia rẽ giữa các nước lớn, mở ra thời kỳ hòa bình vĩnh viễn"
    ],
    "correctIndex": 0,
    "hint": "Hãy xét cả hai mặt: mục tiêu trước mắt (đánh bại phát xít) và hệ quả lâu dài (phân chia phạm vi ảnh hưởng).",
    "explanation": "Các quyết định của Ianta gồm: tiêu diệt phát xít Đức - Nhật, thành lập Liên hợp quốc, phân chia khu vực chiếm đóng và phạm vi ảnh hưởng ở châu Âu, châu Á (vĩ tuyến 38 ở Triều Tiên, Mông Cổ giữ nguyên hiện trạng…).\n- Mặt tích cực: rút ngắn chiến tranh, tạo khuôn khổ cho tổ chức an ninh toàn cầu.\n- Mặt hạn chế: chia phạm vi ảnh hưởng, đặt nền móng cho trật tự hai cực và Chiến tranh lạnh.\nCác phương án còn lại sai vì Ianta không xóa bỏ thuộc địa, không đem lại hòa bình vĩnh viễn, cũng không chỉ mang ý nghĩa quân sự."
  },
  {
    "id": "hist12_w1_q9",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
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
    "id": "hist12_w1_q10",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Trật tự thế giới hai cực Ianta và sự thành lập Liên Hợp Quốc",
    "question": "Việt Nam kiên trì giải quyết tranh chấp ở Biển Đông bằng biện pháp hòa bình, dựa trên luật pháp quốc tế (đặc biệt là Công ước Liên hợp quốc về Luật Biển 1982). Lập trường này phù hợp trực tiếp với nguyên tắc nào của Liên hợp quốc?",
    "options": [
      "Giải quyết tranh chấp quốc tế bằng biện pháp hòa bình; không dùng hoặc đe dọa dùng vũ lực",
      "Quyền can thiệp nhân đạo vào công việc nội bộ của các quốc gia",
      "Nhất trí giữa 5 nước lớn trong Hội đồng Bảo an",
      "Chung sống hòa bình giữa các chế độ chính trị khác nhau trong cùng một khối quân sự"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ nguyên tắc về phương thức xử lí tranh chấp trong Hiến chương Liên hợp quốc.",
    "explanation": "Hiến chương Liên hợp quốc quy định các nguyên tắc: bình đẳng chủ quyền và quyền tự quyết của các dân tộc; tôn trọng toàn vẹn lãnh thổ và độc lập chính trị; không can thiệp vào công việc nội bộ; giải quyết tranh chấp bằng biện pháp hòa bình; không dùng hoặc đe dọa dùng vũ lực.\nLập trường của Việt Nam ở Biển Đông (đàm phán, dựa trên UNCLOS 1982, thực hiện DOC, hướng tới COC) bám sát nguyên tắc về biện pháp hòa bình.\n“Nhất trí 5 nước lớn” là cơ chế của Hội đồng Bảo an, còn “can thiệp nhân đạo” trái với nguyên tắc không can thiệp nội bộ."
  },
  {
    "id": "hist12_w2_q1",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Sự kiện nào của Liên Xô năm 1957 mở đầu kỷ nguyên chinh phục vũ trụ của loài người?",
    "options": [
      "Đưa con người đầu tiên bay vào vũ trụ ngày 12-4-1957",
      "Phóng vệ tinh nhân tạo đầu tiên (Xpút-nhích 1) ngày 4-10-1957",
      "Chế tạo thành công bom nguyên tử ngày 29-8-1957",
      "Đưa tàu thăm dò hạ cánh lên Mặt Trăng ngày 4-10-1957"
    ],
    "correctIndex": 1,
    "hint": "Tên vệ tinh có nghĩa là “người bạn đồng hành”.",
    "explanation": "Ngày 4-10-1957 Liên Xô phóng thành công vệ tinh nhân tạo đầu tiên của Trái Đất (Xpút-nhích 1), mở đầu kỷ nguyên chinh phục vũ trụ.\n- Việc đưa con người đầu tiên bay vào vũ trụ do Y. Gagarin thực hiện ngày 12-4-1961 (không phải 1957).\n- Bom nguyên tử Liên Xô chế tạo thành công năm 1949, phá thế độc quyền của Mỹ.\n- Năm 1957 chưa có tàu hạ cánh lên Mặt Trăng.\nCần nhớ bộ ba mốc: 1949 (bom nguyên tử) - 1957 (vệ tinh) - 1961 (Gagarin)."
  },
  {
    "id": "hist12_w2_q2",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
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
    "id": "hist12_w2_q3",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Năm 1949, thành tựu nào của Liên Xô có ý nghĩa phá vỡ thế độc quyền vũ khí hạt nhân của Mỹ?",
    "options": [
      "Chế tạo thành công bom khinh khí",
      "Chế tạo thành công bom nguyên tử",
      "Xây dựng xong nhà máy điện nguyên tử đầu tiên",
      "Phóng thành công vệ tinh nhân tạo"
    ],
    "correctIndex": 1,
    "hint": "Mỹ ném hai quả bom này xuống Nhật Bản tháng 8-1945.",
    "explanation": "Năm 1949 Liên Xô thử thành công bom nguyên tử, chấm dứt thế độc quyền vũ khí nguyên tử của Mỹ (Mỹ ném bom xuống Hirôsima và Nagadaki tháng 8-1945), góp phần tạo thế cân bằng chiến lược Xô - Mỹ.\nBom khinh khí của Liên Xô thử thành công năm 1953; vệ tinh nhân tạo năm 1957; nhà máy điện nguyên tử đầu tiên trên thế giới bắt đầu hoạt động năm 1954 ở Liên Xô nhưng không phải thành tựu mốc 1949.\nTa cần đặt thành tựu này trong bối cảnh khôi phục kinh tế nhanh chóng sau chiến tranh."
  },
  {
    "id": "hist12_w2_q4",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Hội đồng tương trợ kinh tế (SEV) được thành lập năm 1949 chủ yếu nhằm mục đích gì?",
    "options": [
      "Tạo liên minh quân sự chống lại NATO",
      "Điều phối hoạt động của Liên hợp quốc trong lĩnh vực kinh tế",
      "Thúc đẩy hợp tác, giúp đỡ kinh tế giữa Liên Xô và các nước XHCN ở Đông Âu",
      "Thực hiện Kế hoạch Mácsan để phục hồi châu Âu"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức này ra đời năm 1949 để đối phó với sự bao vây về kinh tế của Mỹ và Tây Âu.",
    "explanation": "Ngày 8-1-1949, SEV được thành lập nhằm đẩy mạnh sự hợp tác kinh tế, khoa học - kĩ thuật giữa Liên Xô và các nước XHCN ở Đông Âu, đối phó với việc Mỹ thực hiện Kế hoạch Mácsan và bao vây, cấm vận kinh tế.\nTổ chức liên minh quân sự - chính trị của các nước XHCN là Tổ chức Hiệp ước Vácsava, thành lập 14-5-1955 nhằm đối trọng với NATO (1949).\nKế hoạch Mácsan là chương trình viện trợ của Mỹ cho Tây Âu từ 1948. SEV tồn tại đến ngày 28-6-1991 thì giải thể."
  },
  {
    "id": "hist12_w2_q5",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Nhân tố bên ngoài quan trọng giúp các nước Đông Âu hoàn thành cuộc cách mạng dân chủ nhân dân (1944 - 1949) là gì?",
    "options": [
      "Sự can thiệp của quân đội Anh - Mỹ vào khu vực",
      "Hồng quân Liên Xô truy kích phát xít, giúp nhân dân Đông Âu giải phóng và giành chính quyền",
      "Sự ủng hộ của Hội đồng Bảo an Liên hợp quốc",
      "Viện trợ kinh tế của Mỹ qua Kế hoạch Mácsan"
    ],
    "correctIndex": 1,
    "hint": "Hồng quân tiến theo hướng đông - tây trong giai đoạn cuối chiến tranh.",
    "explanation": "Trong quá trình truy kích phát xít Đức, Hồng quân Liên Xô đã giúp nhân dân các nước Đông Âu (Ba Lan, Tiệp Khắc, Hunggari, Rumani, Bungari, Nam Tư, Anbani…) giải phóng đất nước. Kết hợp với phong trào đấu tranh của quần chúng do các Đảng cộng sản và công nhân lãnh đạo, các nhà nước dân chủ nhân dân lần lượt ra đời (1944-1949).\nKế hoạch Mácsan chỉ dành cho Tây Âu, các nước Đông Âu từ chối. Quân Anh - Mỹ chủ yếu giải phóng Tây Âu theo thỏa thuận phạm vi ảnh hưởng."
  },
  {
    "id": "hist12_w2_q6",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Công cuộc cải tổ ở Liên Xô được khởi xướng từ năm nào, do ai lãnh đạo?",
    "options": [
      "Tháng 3-1985, do Goócbachốp",
      "Năm 1979, do Brênhnép",
      "Năm 1991, do Enxin",
      "Năm 1953, do Khơrútxốp"
    ],
    "correctIndex": 0,
    "hint": "Người này giữ chức Tổng bí thư Đảng Cộng sản Liên Xô từ tháng 3-1985.",
    "explanation": "Tháng 3-1985, M. Goócbachốp lên làm Tổng bí thư Đảng Cộng sản Liên Xô và khởi xướng công cuộc cải tổ nhằm đưa đất nước thoát khỏi khủng hoảng kinh tế - xã hội kéo dài từ những năm 70.\nKhơrútxốp (1953-1964) lãnh đạo giai đoạn trước đó với những cải cách bước đầu; Brênhnép (1964-1982) kéo dài tình trạng trì trệ; Enxin là Tổng thống Liên bang Nga, người cùng Goócbachốp chứng kiến Liên Xô giải thể.\nMốc 1985 cần nhớ để so sánh với Đổi mới của Việt Nam (1986)."
  },
  {
    "id": "hist12_w2_q7",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Sai lầm cơ bản trong công cuộc cải tổ ở Liên Xô (từ 1985) là gì?",
    "options": [
      "Tập trung đổi mới kinh tế mà giữ nguyên hệ thống chính trị",
      "Cải tổ chính trị trước, thực hiện đa nguyên, đa đảng, làm suy yếu vai trò lãnh đạo của Đảng Cộng sản mà chưa ổn định kinh tế",
      "Mở cửa quan hệ với Mỹ và Tây Âu quá sớm",
      "Không dám xây dựng nền kinh tế thị trường"
    ],
    "correctIndex": 1,
    "hint": "Nhìn vào thứ tự ưu tiên: đổi mới kinh tế hay đổi mới chính trị.",
    "explanation": "Cải tổ ở Liên Xô lấy cải cách chính trị làm trọng tâm: thực hiện đa nguyên chính trị, đa đảng, sửa Hiến pháp (bỏ Điều 6 năm 3-1990 về vai trò lãnh đạo của Đảng), buông lỏng quản lí xã hội trong khi kinh tế chưa ổn định, đời sống nhân dân khó khăn, nên khủng hoảng chính trị - xã hội trầm trọng.\nCuộc đảo chính tháng 8-1991 thất bại, Đảng Cộng sản bị đình chỉ hoạt động; ngày 21-12-1991 11 nước lập Cộng đồng các quốc gia độc lập (SNG) và ngày 25-12-1991 Liên Xô chính thức chấm dứt tồn tại.\nPhương án “chỉ đổi mới kinh tế” là mô hình của Việt Nam, không phải Liên Xô."
  },
  {
    "id": "hist12_w2_q8",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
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
    "id": "hist12_w2_q9",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Sự kiện Bức tường Béc-lin bị phá bỏ (9-11-1989) và nước Đức thống nhất (3-10-1990) phản ánh điều gì ở châu Âu?",
    "options": [
      "Sự thành lập Liên minh châu Âu (EU)",
      "Sự ra đời của Cộng hòa Dân chủ Đức",
      "Sự ra đời của Tổ chức Hiệp ước Vácsava",
      "Sự sụp đổ của chế độ XHCN ở Đông Âu và sự kết thúc sự chia cắt nước Đức"
    ],
    "correctIndex": 3,
    "hint": "Nước Đức bị chia cắt từ năm 1949 thành hai nhà nước.",
    "explanation": "Năm 1949 nước Đức bị chia thành CHLB Đức (Tây Đức, 23-5-1949) và CHDC Đức (Đông Đức, 7-10-1949). Cuối 1988-1989 khủng hoảng chính trị lan rộng ở Đông Âu; ngày 9-11-1989 Bức tường Béc-lin bị phá bỏ, ngày 3-10-1990 nước Đức thống nhất theo hướng CHLB Đức.\nSự ra đời của CHDC Đức diễn ra năm 1949. EU thành lập theo Hiệp ước Maxtrich (1992, có hiệu lực 1-11-1993). Hiệp ước Vácsava thành lập 1955 và giải thể 1-7-1991.\nĐây là biểu tượng cho sự sụp đổ trật tự hai cực."
  },
  {
    "id": "hist12_w2_q10",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Liên Xô và các nước Đông Âu sau Chiến tranh thế giới thứ hai",
    "question": "Từ sự sụp đổ của chế độ XHCN ở Liên Xô và Đông Âu, Việt Nam rút ra bài học nào quan trọng cho công cuộc Đổi mới?",
    "options": [
      "Đóng cửa nền kinh tế để tránh ảnh hưởng của bên ngoài",
      "Chỉ đổi mới chính trị, giữ nguyên cơ chế kinh tế kế hoạch hóa tập trung",
      "Đổi mới toàn diện, lấy phát triển kinh tế làm trọng tâm, giữ vững ổn định chính trị và vai trò lãnh đạo của Đảng",
      "Từ bỏ định hướng XHCN để hội nhập nhanh vào kinh tế thế giới"
    ],
    "correctIndex": 2,
    "hint": "Hãy đối chiếu với đường lối Đổi mới từ Đại hội VI (1986): đổi mới kinh tế trước, đổi mới chính trị từng bước thận trọng.",
    "explanation": "Nguyên nhân sụp đổ: mô hình xây dựng CNXH chủ quan, duy ý chí, quan liêu bao cấp; chậm sửa chữa sai lầm; cải tổ sai lầm về chính trị; sự chống phá của các thế lực thù địch.\nBài học cho Việt Nam: (1) đổi mới phải toàn diện, đồng bộ, lấy kinh tế làm trọng tâm; (2) giữ vững sự lãnh đạo của Đảng và định hướng XHCN; (3) ổn định chính trị - xã hội; (4) kết hợp độc lập tự chủ với hội nhập.\nCác phương án còn lại đi ngược với thực tiễn Đổi mới: không bỏ định hướng XHCN, không đóng cửa, không chỉ đổi mới chính trị."
  },
  {
    "id": "hist12_w3_q1",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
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
    "id": "hist12_w3_q2",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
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
    "id": "hist12_w3_q3",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Năm nào được gọi là “Năm châu Phi” với 17 nước giành độc lập?",
    "options": [
      "1945",
      "1955",
      "1960",
      "1975"
    ],
    "correctIndex": 2,
    "hint": "Mốc này nằm giữa giai đoạn thập niên 60 của thế kỷ XX.",
    "explanation": "Năm 1960, 17 nước châu Phi giành được độc lập (Camơrun, Tôgô, Mali, Xênêgan, Nigiêria, Mauritani…), nên được gọi là “Năm châu Phi”. Sự kiện đánh dấu hệ thống thuộc địa của chủ nghĩa thực dân cũ ở châu Phi sụp đổ về cơ bản.\nNăm 1945 mở đầu cao trào giải phóng dân tộc ở châu Á; 1955 là Hội nghị Băngđung; 1975 là năm thuộc địa của Bồ Đào Nha (Môdămbích, Ănggôla…) giành độc lập.\nĐể nhớ: 1960 ↔ 17 nước ↔ châu Phi."
  },
  {
    "id": "hist12_w3_q4",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Cách mạng Cuba thắng lợi (1-1-1959) dưới sự lãnh đạo của ai, lật đổ chế độ độc tài nào?",
    "options": [
      "Phiđen Caxtơrô; lật đổ chế độ độc tài Xômôza",
      "Chê Ghêvara; lật đổ chế độ độc tài Pinôchê",
      "Hô Chí Minh; lật đổ chế độ thực dân Pháp",
      "Phiđen Caxtơrô; lật đổ chế độ độc tài thân Mỹ Batixta"
    ],
    "correctIndex": 3,
    "hint": "Cuộc tấn công pháo đài Môncađa ngày 26-7-1953 mở đầu cuộc đấu tranh.",
    "explanation": "Ngày 26-7-1953, Phiđen Caxtơrô dẫn đầu cuộc tấn công pháo đài Môncađa, mở đầu cuộc đấu tranh vũ trang. Sau nhiều năm đấu tranh du kích, ngày 1-1-1959 cách mạng thắng lợi, lật đổ chế độ độc tài Batixta thân Mỹ.\nPinôchê là nhà độc tài ở Chilê (sau 1973); Xômôza là nhà độc tài ở Nicaragoa bị lật đổ năm 1979 bởi phong trào Xanđinô. Cách mạng Cuba là thắng lợi đầu tiên của cuộc đấu tranh vũ trang ở khu vực Mỹ Latinh, sau đó Cuba tiến lên CNXH (1961)."
  },
  {
    "id": "hist12_w3_q5",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Hội nghị Băngđung (Inđônêxia, 4-1955) có ý nghĩa gì đối với phong trào giải phóng dân tộc?",
    "options": [
      "Quyết định trao độc lập cho các thuộc địa của Pháp",
      "Tuyên bố thành lập Liên hợp quốc châu Á - Phi",
      "Thành lập chính thức Phong trào Không liên kết",
      "Là hội nghị đầu tiên của các nước Á - Phi, nêu cao tinh thần đoàn kết chống chủ nghĩa thực dân và đề ra 10 nguyên tắc hợp tác, hòa bình"
    ],
    "correctIndex": 3,
    "hint": "Hội nghị có 29 nước Á - Phi tham dự, diễn ra trước Hội nghị Bengrát (1961).",
    "explanation": "Hội nghị Băngđung (18 đến 24-4-1955) là hội nghị quốc tế đầu tiên của các nước Á - Phi (29 nước) không có sự tham dự của các nước đế quốc, thông qua Tuyên bố về hòa bình và hợp tác với 10 nguyên tắc (tôn trọng chủ quyền, toàn vẹn lãnh thổ, không can thiệp nội bộ, bình đẳng, không dùng vũ lực…).\nPhong trào Không liên kết ra đời tại Hội nghị Bengrát (1961). Hội nghị Băngđung không có quyền “trao độc lập” mà chỉ có ý nghĩa tinh thần và chính trị."
  },
  {
    "id": "hist12_w3_q6",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Phong trào Không liên kết được thành lập năm 1961 với mục tiêu và nguyên tắc nổi bật nào?",
    "options": [
      "Không tham gia các khối quân sự, đấu tranh vì hòa bình, độc lập dân tộc và chống chủ nghĩa thực dân",
      "Tập hợp các nước theo một hệ tư tưởng duy nhất",
      "Thành lập liên minh kinh tế chống Mỹ và Liên Xô",
      "Gia nhập khối NATO để bảo vệ an ninh"
    ],
    "correctIndex": 0,
    "hint": "Hội nghị thành lập diễn ra ở thủ đô Bengrát (Nam Tư), có 25 nước dự.",
    "explanation": "Phong trào Không liên kết hình thành tại Hội nghị Bengrát (1-6/9/1961) với 25 nước thành viên, do các lãnh tụ như Nêru (Ấn Độ), Titô (Nam Tư), Nátxe (Ai Cập), Xucácnô (Inđônêxia) khởi xướng.\nNguyên tắc: không tham gia các khối quân sự, không cho nước ngoài đặt căn cứ quân sự, đấu tranh chống chủ nghĩa thực dân, vì hòa bình, độc lập dân tộc.\nPhong trào không đứng về phe Mỹ hay Liên Xô, không đồng nhất với tư tưởng nào. Việt Nam là thành viên từ 1976."
  },
  {
    "id": "hist12_w3_q7",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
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
    "id": "hist12_w3_q8",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Sự kiện Nenxơn Manđêla được bầu làm tổng thống da đen đầu tiên của Cộng hòa Nam Phi (1994) có ý nghĩa gì?",
    "options": [
      "Mở đầu cuộc đấu tranh đòi độc lập của các nước Tây Phi",
      "Đánh dấu chủ nghĩa thực dân kiểu mới hoàn toàn bị xóa bỏ ở châu Phi",
      "Là cuộc đảo chính quân sự của người da đen",
      "Đánh dấu sự chấm dứt chế độ phân biệt chủng tộc Apácthai, hoàn thành cuộc đấu tranh giải phóng dân tộc ở châu Phi"
    ],
    "correctIndex": 3,
    "hint": "Sự kiện diễn ra năm 1994, sau khi chế độ phân biệt chủng tộc bị xóa bỏ về mặt pháp lí (1993).",
    "explanation": "Chế độ Apácthai là chính sách phân biệt chủng tộc cực kì tàn bạo của chính quyền người da trắng ở Nam Phi. Dưới áp lực đấu tranh trong và ngoài nước của Đại hội dân tộc Phi (ANC) và Manđêla (bị giam 27 năm), chế độ này bị xóa bỏ về pháp lí năm 1993. Tháng 4-1994, Manđêla trở thành tổng thống da đen đầu tiên.\nSự kiện đánh dấu thắng lợi căn bản của cuộc đấu tranh giải phóng dân tộc ở châu Phi, nhưng chưa phải là “xóa bỏ hoàn toàn mọi hình thức thực dân kiểu mới”.\nĐây không phải đảo chính mà là kết quả bầu cử dân chủ."
  },
  {
    "id": "hist12_w3_q9",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Điểm khác biệt nổi bật của cách mạng Cuba (1959) so với phong trào giải phóng dân tộc ở châu Á, châu Phi là gì?",
    "options": [
      "Giành độc lập từ tay thực dân Pháp",
      "Chỉ dùng biện pháp thương lượng hòa bình để giành độc lập",
      "Nổ ra ngay trong “sân sau” của Mỹ, lật đổ chế độ độc tài thân Mỹ và sớm tiến lên CNXH, là nước XHCN đầu tiên ở Tây bán cầu",
      "Giành độc lập từ thực dân Anh, giữ nguyên chế độ cũ"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý vị trí địa lí của Cuba và đối thủ mà cách mạng phải đối đầu.",
    "explanation": "Cuba nằm sát nước Mỹ, thuộc khu vực mà Mỹ coi là “sân sau”. Cách mạng Cuba không chống thực dân cũ mà chống chế độ độc tài thân Mỹ (Batixta), sau đó tiến hành cải cách ruộng đất, quốc hữu hóa tài sản của các công ty Mỹ và năm 1961 tuyên bố tiến lên CNXH, trở thành nước XHCN đầu tiên ở Tây bán cầu.\nCác nước châu Á, châu Phi chủ yếu chống thực dân cũ (Anh, Pháp, Hà Lan…). Cuba dùng đấu tranh vũ trang chứ không chỉ thương lượng.\nVì vậy các phương án liên quan Anh, Pháp hay thương lượng hòa bình đều sai."
  },
  {
    "id": "hist12_w3_q10",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc ở châu Á, châu Phi và khu vực Mỹ Latinh",
    "question": "Ý nghĩa lớn nhất của phong trào giải phóng dân tộc ở Á, Phi, Mỹ Latinh sau năm 1945 đối với thế giới là gì?",
    "options": [
      "Giúp các nước đế quốc phát triển kinh tế nhanh chóng hơn",
      "Thành lập một liên minh quân sự thống nhất của các nước thuộc địa cũ",
      "Chấm dứt hoàn toàn Chiến tranh lạnh giữa Mỹ và Liên Xô",
      "Làm sụp đổ hệ thống thuộc địa của chủ nghĩa thực dân, làm thay đổi bản đồ chính trị thế giới và hình thành hơn 100 quốc gia độc lập"
    ],
    "correctIndex": 3,
    "hint": "Hãy nghĩ đến hệ quả về mặt chính trị - lãnh thổ: số lượng quốc gia độc lập trước và sau 1945.",
    "explanation": "Thắng lợi của phong trào giải phóng dân tộc làm sụp đổ hệ thống thuộc địa của chủ nghĩa thực dân cũ và mới, hơn 100 quốc gia giành độc lập, làm thay đổi cục diện chính trị thế giới, đưa các dân tộc trở thành chủ thể trong quan hệ quốc tế, góp phần làm suy yếu chủ nghĩa đế quốc.\nPhong trào không chấm dứt Chiến tranh lạnh (kết thúc 1989-1991), cũng không nhằm thành lập liên minh quân sự thống nhất; trái lại, nhiều nước theo đường lối không liên kết.\nVì vậy phương án nêu đúng là hệ quả chính trị - lãnh thổ."
  },
  {
    "id": "hist12_w4_q1",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập vào thời gian và địa điểm nào?",
    "options": [
      "Ngày 23-2-1976 tại Bali (Inđônêxia)",
      "Ngày 28-7-1995 tại Banđa Xơri Bagaoan (Brunây)",
      "Ngày 8-8-1967 tại Giacácta (Inđônêxia)",
      "Ngày 8-8-1967 tại Băng Cốc (Thái Lan)"
    ],
    "correctIndex": 3,
    "hint": "Văn kiện thành lập mang tên thủ đô của nước chủ nhà, nay được gọi là Tuyên bố Băng Cốc.",
    "explanation": "Ngày 8-8-1967, đại diện 5 nước Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan họp tại Băng Cốc (Thái Lan) và ký Tuyên bố Băng Cốc, chính thức thành lập ASEAN. Ngày 8-8 hằng năm là Ngày ASEAN.\n- Phương án Giacácta nhầm với nơi đặt Ban Thư ký ASEAN (trụ sở ở Giacácta).\n- 23-2-1976 là Hội nghị cấp cao lần thứ nhất ở Bali, ký Hiệp ước thân thiện và hợp tác (Hiệp ước Bali).\n- 28-7-1995 là ngày Việt Nam gia nhập ASEAN."
  },
  {
    "id": "hist12_w4_q2",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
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
    "id": "hist12_w4_q3",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Theo Tuyên bố Băng Cốc (1967), mục tiêu chính của ASEAN là gì?",
    "options": [
      "Chỉ phối hợp lập trường đối ngoại tại Liên hợp quốc",
      "Hình thành một nhà nước liên bang của các nước Đông Nam Á",
      "Thành lập liên minh quân sự chống lại các nước XHCN",
      "Phát triển kinh tế, văn hóa thông qua hợp tác chung và duy trì hòa bình, ổn định khu vực"
    ],
    "correctIndex": 3,
    "hint": "Tuyên bố Băng Cốc nhấn mạnh hợp tác kinh tế - văn hóa trước, không phải liên minh quân sự.",
    "explanation": "Mục tiêu của ASEAN theo Tuyên bố Băng Cốc là phát triển kinh tế và văn hóa thông qua những nỗ lực hợp tác chung giữa các nước thành viên, trên tinh thần duy trì hòa bình và ổn định khu vực.\nASEAN không phải liên minh quân sự (khác với SEATO, thành lập năm 1954) và cũng không phải một nhà nước liên bang. Điều này giải thích vì sao sau này ASEAN có thể kết nạp các nước có chế độ chính trị khác nhau như Việt Nam, Lào, Campuchia.\nLưu ý: về sau, ASEAN còn mở rộng hợp tác sang chính trị - an ninh."
  },
  {
    "id": "hist12_w4_q4",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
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
    "id": "hist12_w4_q5",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Nhân tố quan trọng nào tạo điều kiện để ASEAN mở rộng thành 10 thành viên vào cuối thập niên 90 của thế kỉ XX?",
    "options": [
      "Việc Liên Xô trực tiếp giúp ASEAN kết nạp thành viên mới",
      "Chiến tranh lạnh chấm dứt và vấn đề Campuchia được giải quyết (Hiệp định Pari 1991)",
      "Sự sụp đổ của Tổ chức Hiệp ước Đông Nam Á (SEATO) năm 1954",
      "Liên minh quân sự giữa ASEAN và Mỹ"
    ],
    "correctIndex": 1,
    "hint": "Quan hệ giữa các nước Đông Dương và ASEAN từng đối đầu vì vấn đề Campuchia.",
    "explanation": "Từ cuối thập niên 80, Chiến tranh lạnh chấm dứt, vấn đề Campuchia được giải quyết bằng Hiệp định Pari (23-10-1991). Quan hệ giữa các nước Đông Dương và ASEAN chuyển từ đối đầu sang đối thoại, hợp tác, nhờ đó Việt Nam (1995), Lào, Mianma (1997) và Campuchia (1999) lần lượt gia nhập.\nSEATO giải thể năm 1977 chứ không có vai trò kết nạp ASEAN, ASEAN cũng không phải đồng minh quân sự của Mỹ hay Liên Xô. Đây là ví dụ nêu bật vai trò của bối cảnh quốc tế đối với quá trình mở rộng của ASEAN."
  },
  {
    "id": "hist12_w4_q6",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Hiệp ước thân thiện và hợp tác ở Đông Nam Á (Hiệp ước Bali, 2-1976) xác định nguyên tắc cơ bản nào trong quan hệ giữa các nước?",
    "options": [
      "Thành lập quân đội chung của các nước thành viên",
      "Các nước thành viên thống nhất đường lối đối ngoại duy nhất",
      "Thực hiện thị trường chung và đồng tiền chung",
      "Tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ; không can thiệp công việc nội bộ; giải quyết bất đồng bằng biện pháp hòa bình"
    ],
    "correctIndex": 3,
    "hint": "Các nguyên tắc này khá giống với nguyên tắc trong Hiến chương Liên hợp quốc.",
    "explanation": "Hiệp ước Bali (TAC) được ký tại Hội nghị cấp cao ASEAN lần thứ nhất ở Bali (23 đến 24-2-1976). Hiệp ước nêu các nguyên tắc: tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ; không can thiệp công việc nội bộ của nhau; không đe dọa hoặc sử dụng vũ lực; giải quyết bất đồng và tranh chấp bằng biện pháp hòa bình; hợp tác phát triển có hiệu quả.\nKhông có chuyện quân đội chung, đối ngoại thống nhất hay đồng tiền chung như EU. Hiệp ước này mở rộng cho cả các nước ngoài khu vực tham gia (Việt Nam tham gia năm 1992)."
  },
  {
    "id": "hist12_w4_q7",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Cộng đồng ASEAN (chính thức thành lập ngày 31-12-2015) gồm ba trụ cột nào?",
    "options": [
      "Cộng đồng Chính trị - An ninh, Cộng đồng Kinh tế, Cộng đồng Văn hóa - Xã hội",
      "Cộng đồng Quân sự, Cộng đồng Kinh tế, Cộng đồng Tài chính",
      "Cộng đồng An ninh, Cộng đồng Tiền tệ, Cộng đồng Khoa học",
      "Cộng đồng Chính trị, Cộng đồng Thương mại, Cộng đồng Giáo dục"
    ],
    "correctIndex": 0,
    "hint": "Ba trụ cột viết tắt là APSC, AEC, ASCC.",
    "explanation": "Cộng đồng ASEAN gồm 3 trụ cột: Cộng đồng Chính trị - An ninh ASEAN (APSC), Cộng đồng Kinh tế ASEAN (AEC) và Cộng đồng Văn hóa - Xã hội ASEAN (ASCC). Cộng đồng chính thức hình thành ngày 31-12-2015 với tầm nhìn “một tầm nhìn, một bản sắc, một cộng đồng”.\nASEAN không có cộng đồng quân sự chung và chưa có đồng tiền chung. Mốc 2015 đạt được sau khi Hiến chương ASEAN (ký 11-2007, có hiệu lực 15-12-2008) tạo cơ sở pháp lí và thể chế."
  },
  {
    "id": "hist12_w4_q8",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Việc Hiến chương ASEAN có hiệu lực (15-12-2008) có ý nghĩa quan trọng nhất là gì?",
    "options": [
      "Biến ASEAN thành liên bang như Liên minh châu Âu",
      "Xóa bỏ nguyên tắc không can thiệp công việc nội bộ",
      "Thay thế hoàn toàn Hiệp ước Bali",
      "Tạo khuôn khổ pháp lí và thể chế, đưa ASEAN thành tổ chức hoạt động theo luật lệ có tư cách pháp nhân"
    ],
    "correctIndex": 3,
    "hint": "Trước đó ASEAN hoạt động dựa chủ yếu vào các tuyên bố, thỏa thuận mang tính chính trị.",
    "explanation": "Hiến chương ASEAN được các nhà lãnh đạo ký tại Xingapo tháng 11-2007 và có hiệu lực ngày 15-12-2008. Đây là văn kiện pháp lí và thể chế cao nhất của ASEAN, khẳng định ASEAN là tổ chức liên chính phủ có tư cách pháp nhân; xác lập mục tiêu, nguyên tắc, cơ cấu tổ chức và cơ chế ra quyết định.\nHiến chương vẫn duy trì nguyên tắc không can thiệp nội bộ và đồng thuận, nên ASEAN không phải liên bang. Hiệp ước Bali vẫn có hiệu lực, không bị thay thế.\nĐây là bước chuyển từ hợp tác lỏng lẻo sang hợp tác dựa trên luật lệ."
  },
  {
    "id": "hist12_w4_q9",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Việc gia nhập ASEAN (1995) mang lại ý nghĩa lớn nhất nào cho Việt Nam trong quá trình Đổi mới?",
    "options": [
      "Được miễn toàn bộ thuế quan trong thương mại với mọi nước",
      "Được Mỹ viện trợ quân sự để bảo vệ lãnh thổ",
      "Mở rộng thị trường, tranh thủ vốn - công nghệ, tạo môi trường hòa bình để hội nhập khu vực và quốc tế",
      "Chấm dứt mọi tranh chấp chủ quyền trong khu vực"
    ],
    "correctIndex": 2,
    "hint": "Hãy liên hệ chủ trương “đa phương hóa, đa dạng hóa quan hệ đối ngoại” của Đảng.",
    "explanation": "Gia nhập ASEAN giúp Việt Nam phá thế bị bao vây cấm vận, mở rộng thị trường, thu hút vốn đầu tư và công nghệ, tham gia các cơ chế hợp tác như AFTA, ARF, đồng thời nâng cao vị thế quốc tế. Đây là bước đi quan trọng trong đường lối đối ngoại đa phương hóa, đa dạng hóa quan hệ.\nNhưng ASEAN không phải liên minh quân sự cung cấp viện trợ quân sự, không miễn thuế với tất cả các nước và cũng không làm chấm dứt mọi tranh chấp (còn vấn đề Biển Đông).\nNhận định cần lưu ý: hội nhập vừa là cơ hội, vừa là thách thức."
  },
  {
    "id": "hist12_w4_q10",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Sự thành lập và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
    "question": "Nguyên tắc ra quyết định bằng đồng thuận của ASEAN có hạn chế gì khi giải quyết các vấn đề nhạy cảm như tranh chấp ở Biển Đông?",
    "options": [
      "Khiến ASEAN trở thành liên minh quân sự dễ dàng can thiệp",
      "Cần sự nhất trí của tất cả thành viên nên khó đạt lập trường chung nhanh chóng và mạnh mẽ",
      "Cho phép quyết định theo đa số nên các nước nhỏ bị áp đặt",
      "Làm cho ASEAN không bao giờ ra được văn kiện nào"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ xem điều gì xảy ra khi một thành viên có lợi ích khác biệt so với các nước còn lại.",
    "explanation": "ASEAN hoạt động theo nguyên tắc đồng thuận và không can thiệp nội bộ. Ưu điểm: tôn trọng chủ quyền, giữ đoàn kết. Hạn chế: khi các thành viên có lợi ích khác nhau (nhất là các vấn đề nhạy cảm như Biển Đông), việc đạt được lập trường chung nhanh và mạnh khó khăn.\nASEAN đã đạt được một số văn kiện như Tuyên bố về ứng xử của các bên ở Biển Đông (DOC, 4-11-2002) và đang thúc đẩy Bộ quy tắc ứng xử (COC).\nPhương án “theo đa số” sai vì ASEAN không bỏ phiếu theo đa số; phương án “không có văn kiện nào” cũng sai vì ASEAN đã có nhiều văn kiện quan trọng."
  },
  {
    "id": "hist12_w5_q1",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "question": "Nguyên nhân chủ yếu giúp nước Mỹ trở thành nước tư bản giàu mạnh nhất thế giới sau Chiến tranh thế giới thứ hai là gì?",
    "options": [
      "Nhờ chiếm được nhiều thuộc địa mới của Đức và Nhật",
      "Nhờ khai thác kho vàng bồi thường chiến tranh của Liên Xô",
      "Ở xa chiến trường, không bị chiến tranh tàn phá, thu lợi lớn nhờ buôn bán vũ khí và có tài nguyên phong phú",
      "Nhờ được các nước Tây Âu viện trợ phục hồi kinh tế"
    ],
    "correctIndex": 2,
    "hint": "Vị trí địa lí và việc tham chiến muộn là yếu tố nền tảng.",
    "explanation": "Mỹ có lãnh thổ rộng lớn, tài nguyên phong phú, lực lượng lao động dồi dào, trình độ kĩ thuật cao, nằm xa chiến trường nên không bị chiến tranh tàn phá; lại thu lợi lớn từ việc bán vũ khí và hàng hóa cho các nước tham chiến. Năm 1945 Mỹ nắm hơn một nửa sản lượng công nghiệp thế giới và khoảng ba phần tư dự trữ vàng.\nMỹ không chiếm thuộc địa mới của Đức - Nhật, không nhận bồi thường từ Liên Xô; ngược lại chính Mỹ viện trợ cho Tây Âu qua Kế hoạch Mácsan.\nĐây là cơ sở cho tham vọng bá chủ thế giới của Mỹ."
  },
  {
    "id": "hist12_w5_q2",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "question": "Kế hoạch Mácsan (1948) của Mỹ có nội dung chính là gì?",
    "options": [
      "Viện trợ kinh tế để phục hồi các nước Tây Âu, đồng thời lôi kéo, khống chế các nước này",
      "Viện trợ quân sự cho các nước Đông Âu chống Liên Xô",
      "Xóa nợ cho các nước thuộc địa cũ ở châu Á",
      "Thành lập khối quân sự NATO"
    ],
    "correctIndex": 0,
    "hint": "Kế hoạch được đề xuất tháng 6-1947 bởi Ngoại trưởng Mỹ Giooc Mácsan.",
    "explanation": "Kế hoạch Mácsan (chính thức triển khai từ 1948) là chương trình viện trợ của Mỹ cho 16 nước Tây Âu (hơn 17 tỉ USD trong 4 năm) nhằm phục hồi kinh tế, đồng thời tạo điều kiện cho Mỹ khống chế Tây Âu về kinh tế - chính trị và đối trọng với Liên Xô. Liên Xô và các nước Đông Âu từ chối tham gia.\nNATO là liên minh quân sự thành lập 4-4-1949, tách biệt với Kế hoạch Mácsan. Kế hoạch này không dành cho Đông Âu hay các thuộc địa cũ.\nMẹo nhớ: Mácsan - kinh tế - Tây Âu."
  },
  {
    "id": "hist12_w5_q3",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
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
    "id": "hist12_w5_q4",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "question": "Nội dung nào dưới đây không nằm trong các mục tiêu của “chiến lược toàn cầu” mà Mỹ theo đuổi sau Chiến tranh thế giới thứ hai?",
    "options": [
      "Ngăn chặn, đẩy lùi và tiến tới tiêu diệt chủ nghĩa xã hội",
      "Khống chế, chi phối các nước tư bản đồng minh",
      "Giúp đỡ phong trào giải phóng dân tộc để phá vỡ hệ thống thuộc địa của các nước châu Âu",
      "Đàn áp phong trào cách mạng thế giới"
    ],
    "correctIndex": 2,
    "hint": "Chiến lược này nhằm thiết lập sự bá chủ thế giới của Mỹ; đọc kĩ chữ “không”.",
    "explanation": "Chiến lược toàn cầu của Mỹ có ba mục tiêu chính: (1) ngăn chặn, đẩy lùi và tiến tới tiêu diệt chủ nghĩa xã hội; (2) đàn áp phong trào giải phóng dân tộc, phong trào công nhân và cộng sản quốc tế, phong trào hòa bình, dân chủ thế giới; (3) khống chế, nô dịch các nước tư bản đồng minh.\nMỹ không ủng hộ phong trào giải phóng dân tộc mà trái lại còn đàn áp (ví dụ can thiệp ở Triều Tiên, Việt Nam). Vì vậy phương án “giúp đỡ phong trào giải phóng dân tộc” là nội dung không thuộc chiến lược toàn cầu."
  },
  {
    "id": "hist12_w5_q5",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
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
    "id": "hist12_w5_q6",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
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
    "id": "hist12_w5_q7",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "question": "Điều khoản nổi bật của Hiến pháp Nhật Bản năm 1946 (có hiệu lực 1947) là gì?",
    "options": [
      "Cho phép phát triển vũ khí hạt nhân",
      "Từ bỏ quyền tuyên chiến và không duy trì lực lượng vũ trang nhằm gây chiến (Điều 9)",
      "Quy định Nhật Bản là thuộc địa của Mỹ",
      "Trao toàn quyền quyết định cho Nhật hoàng"
    ],
    "correctIndex": 1,
    "hint": "Điều khoản này thường được gọi là điều khoản hòa bình của Hiến pháp Nhật Bản.",
    "explanation": "Dưới sự chiếm đóng của quân Mỹ (1945-1952), Nhật Bản tiến hành cải cách dân chủ: cải cách ruộng đất, giải thể các tập đoàn tài phiệt (zaibatsu), thanh lọc quân phiệt, ban hành Hiến pháp 1946 (có hiệu lực 3-5-1947). Điều 9 từ bỏ quyền tuyên chiến, không duy trì quân đội để tiến hành chiến tranh.\nNhật hoàng chỉ còn là biểu tượng quốc gia, quyền lực thuộc nhân dân. Nhật Bản là nước độc lập sau 1952, không phải thuộc địa của Mỹ, và theo ba nguyên tắc phi hạt nhân."
  },
  {
    "id": "hist12_w5_q8",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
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
    "id": "hist12_w5_q9",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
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
    "id": "hist12_w5_q10",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Mỹ, Tây Âu và Nhật Bản từ năm 1945 đến năm 2000",
    "question": "Nhân tố chung nào giúp Tây Âu và Nhật Bản phục hồi và phát triển nhanh chóng sau Chiến tranh thế giới thứ hai?",
    "options": [
      "Thu bồi thường chiến tranh từ Liên Xô",
      "Khai thác thuộc địa mới ở châu Phi và Mỹ Latinh",
      "Dành phần lớn ngân sách để phát triển quân sự",
      "Nhận viện trợ của Mỹ, kết hợp vai trò điều tiết của nhà nước và ứng dụng thành tựu khoa học - kĩ thuật"
    ],
    "correctIndex": 3,
    "hint": "Hãy tìm điểm chung giữa Kế hoạch Mácsan ở Tây Âu và vai trò của Mỹ ở Nhật Bản.",
    "explanation": "Tây Âu nhận viện trợ qua Kế hoạch Mácsan (1948), Nhật Bản nhận viện trợ và cải cách dưới sự chiếm đóng của Mỹ; cả hai đều có vai trò điều tiết của nhà nước (kế hoạch hóa, hỗ trợ doanh nghiệp), nhanh chóng ứng dụng thành tựu của cuộc cách mạng khoa học - kĩ thuật, và chi tiêu quân sự thấp (nhất là Nhật Bản).\nHọ không còn thuộc địa lớn để khai thác (hệ thống thuộc địa đang tan rã), không nhận bồi thường từ Liên Xô, không phát triển quân sự là chính.\nĐây là câu vận dụng so sánh điểm chung giữa hai khu vực."
  },
  {
    "id": "hist12_w6_q1",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Sự kiện nào được coi là mở đầu cho cuộc Chiến tranh lạnh?",
    "options": [
      "Học thuyết Truman (12-3-1947)",
      "Thành lập NATO (4-1949)",
      "Hội nghị Ianta (2-1945)",
      "Cuộc khủng hoảng tên lửa Cuba (10-1962)"
    ],
    "correctIndex": 0,
    "hint": "Tổng thống Mỹ tuyên bố “ngăn chặn” sự bành trướng của Liên Xô trước Quốc hội ngày 12-3-1947.",
    "explanation": "Ngày 12-3-1947, Tổng thống Mỹ Truman đọc diễn văn trước Quốc hội, đưa ra Học thuyết Truman, tuyên bố chính sách ngăn chặn chủ nghĩa cộng sản, viện trợ Hy Lạp, Thổ Nhĩ Kì. Đây được coi là văn kiện mở đầu Chiến tranh lạnh, một cuộc đối đầu toàn diện (chính trị, kinh tế, quân sự, tư tưởng) giữa hai phe nhưng không trực tiếp nổ ra chiến tranh.\nIanta (1945) là hội nghị phân chia phạm vi ảnh hưởng, NATO (1949) và khủng hoảng tên lửa Cuba (1962) là các sự kiện thể hiện sự phát triển, cao trào của đối đầu."
  },
  {
    "id": "hist12_w6_q2",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Chiến tranh lạnh được tuyên bố chấm dứt tại cuộc gặp nào giữa Goócbachốp và Busơ (cha)?",
    "options": [
      "Hội nghị Henxinki, tháng 8-1975",
      "Cuộc gặp ở đảo Manta (Địa Trung Hải), tháng 12-1989",
      "Cuộc gặp ở Gionevơ, tháng 11-1985",
      "Hội nghị Ianta, tháng 2-1945"
    ],
    "correctIndex": 1,
    "hint": "Cuộc gặp diễn ra ngay sau khi Bức tường Béc-lin bị phá bỏ.",
    "explanation": "Ngày 2 đến 3-12-1989, tại đảo Manta (Địa Trung Hải), Tổng bí thư Goócbachốp (Liên Xô) và Tổng thống Busơ (Mỹ) tuyên bố chấm dứt Chiến tranh lạnh. Trước đó, Bức tường Béc-lin bị phá bỏ (9-11-1989).\n- Hội nghị Henxinki (1975) là văn kiện hòa hoãn Đông - Tây ở châu Âu.\n- Hội nghị Gionevơ (11-1985) là cuộc gặp đầu tiên giữa Goócbachốp và Rigân, chưa tuyên bố chấm dứt Chiến tranh lạnh.\nNhớ: Manta 1989 là mốc chấm dứt chính thức."
  },
  {
    "id": "hist12_w6_q3",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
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
    "id": "hist12_w6_q4",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Bức tường Béc-lin được xây dựng năm 1961 chia thành phố Béc-lin thành hai phần, biểu tượng của sự đối đầu nào?",
    "options": [
      "Giữa Liên Xô và Trung Quốc",
      "Giữa Mỹ và Nhật Bản",
      "Giữa Anh và Pháp",
      "Giữa phe TBCN do Mỹ đứng đầu và phe XHCN do Liên Xô đứng đầu"
    ],
    "correctIndex": 3,
    "hint": "Thành phố bị chia thành khu vực Đông Béc-lin và Tây Béc-lin.",
    "explanation": "Bức tường Béc-lin do chính quyền CHDC Đức xây từ ngày 13-8-1961 chia cắt Đông Béc-lin (thuộc CHDC Đức) và Tây Béc-lin (do Mỹ, Anh, Pháp kiểm soát), trở thành biểu tượng cụ thể của Chiến tranh lạnh và sự chia cắt châu Âu thành hai phe.\nBức tường bị phá bỏ ngày 9-11-1989, rồi nước Đức thống nhất 3-10-1990. Ba phương án còn lại không có liên quan trực tiếp với tình trạng chia cắt Béc-lin thời kì này."
  },
  {
    "id": "hist12_w6_q5",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Định ước Henxinki (1-8-1975) có ý nghĩa như thế nào đối với quan hệ quốc tế ở châu Âu?",
    "options": [
      "Thành lập Liên minh châu Âu",
      "Giải thể NATO và Tổ chức Hiệp ước Vácsava",
      "Xác định biên giới nước Đức mới",
      "Khẳng định các nguyên tắc quan hệ giữa các quốc gia (tôn trọng chủ quyền, biên giới, không dùng vũ lực…) và mở ra thời kì hòa hoãn Đông - Tây"
    ],
    "correctIndex": 3,
    "hint": "Có 33 nước châu Âu cùng Mỹ và Canada ký văn kiện này.",
    "explanation": "Ngày 1-8-1975, 33 nước châu Âu cùng Mỹ và Canada ký Định ước Henxinki. Nội dung khẳng định các nguyên tắc: tôn trọng độc lập, chủ quyền, toàn vẹn lãnh thổ, biên giới bất khả xâm phạm, không dùng hoặc đe dọa dùng vũ lực, giải quyết tranh chấp bằng hòa bình, hợp tác kinh tế, khoa học - kĩ thuật. Đây là dấu mốc quan trọng của xu thế hòa hoãn Đông - Tây.\nNATO và Vácsava không bị giải thể ở thời điểm này; EU ra đời năm 1993."
  },
  {
    "id": "hist12_w6_q6",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Xu thế chủ yếu của thế giới sau Chiến tranh lạnh là gì?",
    "options": [
      "Chiến tranh thế giới thứ ba sắp nổ ra",
      "Thế giới trở lại thế giằng co hai cực Xô - Mỹ",
      "Hòa bình, hợp tác phát triển; trật tự thế giới mới đang hình thành theo hướng đa cực, các nước điều chỉnh chiến lược lấy kinh tế làm trọng tâm",
      "Các nước không còn quan tâm đến phát triển kinh tế"
    ],
    "correctIndex": 2,
    "hint": "Sau 1991 Liên Xô không còn, Mỹ chưa thể bá chủ hoàn toàn, nhiều trung tâm quyền lực nổi lên.",
    "explanation": "Sau Chiến tranh lạnh, trật tự hai cực Ianta sụp đổ, thế giới chuyển sang trật tự mới theo xu hướng đa cực với sự vươn lên của Mỹ, EU, Nhật Bản, Nga, Trung Quốc… Các nước điều chỉnh chiến lược, tập trung phát triển kinh tế. Hòa bình, hợp tác là xu thế chủ đạo, dù xung đột cục bộ, khủng bố, chạy đua vũ trang vẫn xảy ra (Nam Tư, Trung Đông, Apganixtan…).\nPhương án “trở lại hai cực” sai vì Liên Xô đã tan rã; “chiến tranh thế giới thứ ba” không phải xu thế chủ đạo."
  },
  {
    "id": "hist12_w6_q7",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Nguyên nhân quan trọng khiến Mỹ và Liên Xô phải chấm dứt Chiến tranh lạnh là gì?",
    "options": [
      "Hai nước hoàn toàn thống nhất tư tưởng",
      "Liên hợp quốc áp đặt lệnh cấm hai nước sử dụng vũ khí",
      "Mỹ thắng Liên Xô bằng một cuộc chiến tranh trực tiếp",
      "Cuộc chạy đua vũ trang kéo dài làm hai nước tốn kém, suy giảm so với Nhật Bản, Tây Âu; Liên Xô lại lâm vào khủng hoảng toàn diện"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ điều kiện kinh tế - xã hội của Liên Xô cuối thập niên 80.",
    "explanation": "Chạy đua vũ trang làm cả Mỹ và Liên Xô tốn kém khổng lồ, suy giảm vị thế so với Nhật Bản và Tây Âu. Liên Xô lâm vào khủng hoảng kinh tế - xã hội sâu sắc cuối thập niên 80, buộc phải cải tổ và giảm đối đầu; các nước cũng phải tập trung phát triển kinh tế.\nCuộc đối đầu chưa bao giờ diễn ra thành chiến tranh trực tiếp Xô - Mỹ. Liên hợp quốc không ban hành lệnh cấm như vậy, và hai phe không hề thống nhất tư tưởng. Việc kết thúc Chiến tranh lạnh là sự điều chỉnh chiến lược do nhu cầu thực tế."
  },
  {
    "id": "hist12_w6_q8",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Vì sao nói cuộc kháng chiến chống Mỹ cứu nước của nhân dân Việt Nam gắn chặt với bối cảnh Chiến tranh lạnh?",
    "options": [
      "Mỹ coi Việt Nam là tuyến đầu ngăn chặn sự lan rộng của chủ nghĩa xã hội ở Đông Nam Á (thuyết domino), còn Việt Nam được phe XHCN ủng hộ",
      "Vì Liên hợp quốc trực tiếp can thiệp vào chiến tranh Việt Nam",
      "Vì Việt Nam là thành viên của NATO",
      "Vì Liên Xô và Mỹ cùng gửi quân đến Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ thuyết domino và vai trò của hệ thống XHCN trong việc ủng hộ Việt Nam.",
    "explanation": "Trong chiến lược toàn cầu chống cộng, Mỹ xem miền Nam Việt Nam là mắt xích quan trọng để ngăn chặn “hiệu ứng domino” ở Đông Nam Á, nên đã tiến hành các chiến lược chiến tranh ở miền Nam và chiến tranh phá hoại miền Bắc. Ngược lại, Việt Nam nhận sự giúp đỡ về vật chất, tinh thần của Liên Xô, Trung Quốc và các nước XHCN.\nLiên Xô không đưa quân trực tiếp tham chiến; Việt Nam không thuộc NATO; Liên hợp quốc không can thiệp trực tiếp.\nNhờ đường lối độc lập tự chủ, Việt Nam tranh thủ được sự ủng hộ rộng rãi."
  },
  {
    "id": "hist12_w6_q9",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
    "question": "Việc Liên Xô và Mỹ ký Hiệp định hạn chế vũ khí tiến công chiến lược (SALT-1) vào ngày 26-5-1972 phản ánh xu hướng nào trong quan hệ quốc tế?",
    "options": [
      "Chiến tranh lạnh leo thang đến đỉnh điểm",
      "Hòa hoãn Đông - Tây, hai siêu cường hạn chế đối đầu hạt nhân",
      "Sự chấm dứt hoàn toàn Chiến tranh lạnh",
      "Liên Xô nhượng bộ Mỹ vô điều kiện"
    ],
    "correctIndex": 1,
    "hint": "Hiệp định ký ở Mátxcơva trong chuyến thăm của Tổng thống Níchxơn, đầu thập niên 70.",
    "explanation": "Ngày 26-5-1972, Xô - Mỹ ký Hiệp định SALT-1 (hạn chế vũ khí tiến công chiến lược) và Hiệp ước hạn chế hệ thống phòng thủ tên lửa (ABM) trong chuyến thăm Liên Xô của Tổng thống Níchxơn. Đây là một biểu hiện rõ rệt của xu thế hòa hoãn Đông - Tây thập niên 70, cùng với Hiệp ước về quan hệ giữa hai nước Đức (1972) và Định ước Henxinki (1975).\nChiến tranh lạnh khi đó vẫn chưa chấm dứt (đến 1989) và Liên Xô không nhượng bộ vô điều kiện, hai bên cùng hạn chế để giảm rủi ro và chi phí quân sự."
  },
  {
    "id": "hist12_w6_q10",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Quan hệ quốc tế trong và sau thời kỳ Chiến tranh Lạnh",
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
    "id": "hist12_w7_q1",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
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
    "id": "hist12_w7_q2",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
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
    "id": "hist12_w7_q3",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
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
    "id": "hist12_w7_q4",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "question": "Thành tựu nào sau đây thuộc loại “công cụ sản xuất mới” trong cuộc cách mạng khoa học - kĩ thuật?",
    "options": [
      "Vật liệu pôlime và vật liệu siêu dẫn",
      "Công nghệ nhân bản vô tính",
      "Năng lượng nguyên tử và năng lượng mặt trời",
      "Máy tính điện tử, máy tự động, hệ thống máy tự động và người máy (rôbốt)"
    ],
    "correctIndex": 3,
    "hint": "Công cụ sản xuất mới thay thế hoặc hỗ trợ sức lao động của con người trong sản xuất.",
    "explanation": "Công cụ sản xuất mới gồm máy tính điện tử (ENIAC ra đời 1946), máy tự động, hệ thống máy tự động, người máy (rôbốt)…\n- Năng lượng nguyên tử, mặt trời, gió, thủy triều là nguồn năng lượng mới.\n- Pôlime, vật liệu siêu dẫn, siêu bền, siêu nhẹ là vật liệu mới.\n- Nhân bản vô tính thuộc công nghệ sinh học.\nCách phân loại này giúp tránh nhầm giữa năng lượng - vật liệu - công cụ sản xuất."
  },
  {
    "id": "hist12_w7_q5",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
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
    "id": "hist12_w7_q6",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "question": "Tổ chức Thương mại thế giới (WTO) bắt đầu hoạt động từ thời điểm nào, kế thừa tổ chức nào?",
    "options": [
      "Ngày 1-1-1995, kế thừa Hiệp định chung về thuế quan và thương mại (GATT)",
      "Năm 1989, kế thừa Diễn đàn APEC",
      "Năm 1944, kế thừa Quỹ Tiền tệ quốc tế (IMF)",
      "Năm 2001, kế thừa Liên minh châu Âu (EU)"
    ],
    "correctIndex": 0,
    "hint": "WTO ra đời cùng thời gian Việt Nam gia nhập ASEAN.",
    "explanation": "WTO chính thức hoạt động từ ngày 1-1-1995 trên cơ sở kế thừa GATT (ký năm 1947), trụ sở ở Giơnevơ (Thụy Sĩ), là tổ chức thương mại lớn nhất toàn cầu, đặt ra các quy tắc về thương mại hàng hóa, dịch vụ, sở hữu trí tuệ.\nIMF và Ngân hàng Thế giới ra đời sau Hội nghị Brétton Út năm 1944. APEC thành lập 1989; EU hình thành từ Hiệp ước Maxtrich (1993). Việc đưa ra mốc 1-1-1995 là điểm nhấn của toàn cầu hóa kinh tế."
  },
  {
    "id": "hist12_w7_q7",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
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
    "id": "hist12_w7_q8",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "question": "Biểu hiện nào sau đây thể hiện xu thế toàn cầu hóa về kinh tế?",
    "options": [
      "Sự ra đời của các tổ chức liên kết kinh tế, tài chính quốc tế và khu vực như WTO, IMF, EU, ASEAN",
      "Sự chia cắt thị trường thế giới thành hai hệ thống đối lập",
      "Các nước chỉ buôn bán trong nội bộ khu vực",
      "Nhiều nước dựng hàng rào thuế quan để tự cấp tự túc"
    ],
    "correctIndex": 0,
    "hint": "Toàn cầu hóa là quá trình tăng lên mạnh mẽ những mối liên hệ, ảnh hưởng, phụ thuộc lẫn nhau giữa các quốc gia.",
    "explanation": "Biểu hiện của toàn cầu hóa: thương mại thế giới tăng nhanh; vai trò ngày càng lớn của các công ty xuyên quốc gia; sáp nhập và hợp nhất các công ty thành tập đoàn lớn; ra đời các tổ chức liên kết kinh tế, tài chính quốc tế và khu vực (WTO, IMF, WB, EU, NAFTA, ASEAN, APEC…).\nChia cắt thị trường thành hai hệ thống là đặc điểm thời kì Chiến tranh lạnh; hàng rào thuế quan hay tự cấp tự túc đi ngược lại xu thế mở cửa, liên kết."
  },
  {
    "id": "hist12_w7_q9",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "question": "Nhận định nào sau đây phản ánh đúng tác động của toàn cầu hóa đối với các nước đang phát triển?",
    "options": [
      "Chỉ có lợi cho các nước phát triển, các nước đang phát triển hoàn toàn bất lợi",
      "Chỉ gây khó khăn, nên các nước cần đóng cửa nền kinh tế",
      "Chỉ mang lại lợi ích, không có mặt tiêu cực",
      "Vừa là thời cơ (vốn, công nghệ, thị trường) vừa là thách thức (cạnh tranh gay gắt, phân hóa giàu nghèo, nguy cơ mất bản sắc)"
    ],
    "correctIndex": 3,
    "hint": "Hãy xét hai mặt: cơ hội và nguy cơ khi nền kinh tế hội nhập sâu.",
    "explanation": "Toàn cầu hóa thúc đẩy sản xuất, chuyển giao công nghệ, mở rộng thị trường, tăng trưởng kinh tế, tăng cường hợp tác. Tuy nhiên, nó cũng làm gia tăng cạnh tranh gay gắt, phân hóa giàu nghèo, nguy cơ phụ thuộc, ô nhiễm môi trường, xâm nhập văn hóa, đe dọa bản sắc dân tộc.\nPhương án chỉ nói về lợi ích hay chỉ về khó khăn đều phiến diện; đóng cửa là trái xu thế; các nước đang phát triển vẫn nắm được thời cơ nếu có chính sách phù hợp.\nBài học: tận dụng thời cơ, vượt qua thách thức bằng nội lực."
  },
  {
    "id": "hist12_w7_q10",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Cuộc cách mạng khoa học - công nghệ và xu thế toàn cầu hóa nửa sau thế kỷ XX",
    "question": "Để tận dụng thời cơ và hạn chế thách thức của toàn cầu hóa, Việt Nam cần chú trọng nhất điều gì?",
    "options": [
      "Nâng cao nội lực, chất lượng nguồn nhân lực và năng lực cạnh tranh; giữ vững độc lập tự chủ và bản sắc văn hóa dân tộc",
      "Phụ thuộc hoàn toàn vào vốn và công nghệ nước ngoài",
      "Hạn chế quan hệ quốc tế để bảo vệ bản sắc",
      "Chỉ phát triển nông nghiệp truyền thống"
    ],
    "correctIndex": 0,
    "hint": "Hội nhập hiệu quả phải dựa trên sức mạnh nội tại của đất nước.",
    "explanation": "Đường lối của Đảng: chủ động và tích cực hội nhập quốc tế trên cơ sở giữ vững độc lập, tự chủ, đồng thời nâng cao chất lượng nguồn nhân lực, đổi mới khoa học - công nghệ, cải thiện năng lực cạnh tranh, bảo tồn bản sắc văn hóa.\nPhụ thuộc hoàn toàn vào nước ngoài làm mất tự chủ; hạn chế quan hệ quốc tế đi ngược xu thế; chỉ giữ nông nghiệp truyền thống không đáp ứng yêu cầu công nghiệp hóa, hiện đại hóa.\nĐây là bài học thực tế cho học sinh: học tập tốt, rèn kĩ năng, ngoại ngữ để hội nhập."
  },
  {
    "id": "hist12_w8_q1",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Trong cuộc khai thác thuộc địa lần thứ hai ở Đông Dương (1919 - 1929), thực dân Pháp tập trung đầu tư vào những ngành nào nhiều nhất?",
    "options": [
      "Công nghiệp nặng, chế tạo máy",
      "Nông nghiệp (đồn điền cao su) và khai thác mỏ (than)",
      "Công nghiệp điện tử",
      "Dịch vụ du lịch"
    ],
    "correctIndex": 1,
    "hint": "Pháp cần nguyên liệu và cao su cho công nghiệp chính quốc.",
    "explanation": "Sau chiến tranh thế giới thứ nhất, Pháp tăng cường đầu tư với tốc độ và quy mô lớn vào Đông Dương, nhất là nông nghiệp (đồn điền cao su ở Nam Kỳ, Tây Nguyên) và khai thác mỏ (than ở Quảng Ninh). Ngoài ra Pháp phát triển giao thông, ngân hàng Đông Dương độc quyền tiền tệ.\nPháp không phát triển công nghiệp nặng, chế tạo máy hoặc điện tử ở thuộc địa, vì kìm hãm sự phát triển công nghiệp để giữ thị trường Đông Dương cho hàng hóa Pháp.\nHệ quả: xã hội Việt Nam phân hóa sâu sắc, hình thành các giai cấp, tầng lớp mới."
  },
  {
    "id": "hist12_w8_q2",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Đặc điểm nổi bật nào của giai cấp công nhân Việt Nam giúp họ nhanh chóng trở thành lực lượng nòng cốt của phong trào cách mạng?",
    "options": [
      "Ra đời sau giai cấp tư sản dân tộc",
      "Được thực dân Pháp ưu đãi về chính trị",
      "Ra đời trước giai cấp tư sản, chịu ba tầng áp bức, gắn bó với nông dân và kế thừa truyền thống yêu nước",
      "Số lượng rất đông, đa số làm trong công nghiệp nặng"
    ],
    "correctIndex": 2,
    "hint": "So sánh thời điểm ra đời và quan hệ của công nhân với nông dân.",
    "explanation": "Giai cấp công nhân Việt Nam ra đời từ cuộc khai thác thuộc địa lần thứ nhất, trước giai cấp tư sản dân tộc, bị đế quốc, phong kiến và tư sản bóc lột (ba tầng áp bức), phần lớn xuất thân từ nông dân nên có quan hệ tự nhiên gắn bó với nông dân và kế thừa truyền thống yêu nước.\nSố lượng công nhân còn ít (khoảng hơn 20 vạn năm 1929), tập trung chủ yếu ở khai mỏ, đồn điền; họ không được ưu đãi chính trị.\nChính vì vậy giai cấp công nhân sớm trở thành lực lượng nòng cốt lãnh đạo cách mạng khi có Đảng."
  },
  {
    "id": "hist12_w8_q3",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Phong trào đòi thả Phan Bội Châu (1925) và để tang Phan Châu Trinh (1926) có ý nghĩa gì?",
    "options": [
      "Thể hiện tinh thần yêu nước của quần chúng, thu hút đông đảo học sinh, sinh viên, tiểu tư sản trí thức và công nhân",
      "Chỉ có ý nghĩa tôn giáo",
      "Mở đầu phong trào công nhân ở Việt Nam",
      "Đánh dấu sự ra đời của Đảng Cộng sản"
    ],
    "correctIndex": 0,
    "hint": "Hai nhà yêu nước này thuộc thế hệ trước, cùng thời với phong trào Đông Du và Duy Tân.",
    "explanation": "Tháng 6-1925, Phan Bội Châu bị Pháp bắt ở Thượng Hải, đưa về nước xét xử; phong trào đòi thả cụ lan rộng. Ngày 24-3-1926, Phan Châu Trinh qua đời, lễ truy điệu và để tang trên toàn quốc thu hút hàng chục vạn người, đặc biệt là học sinh, sinh viên, tiểu tư sản. Phong trào thể hiện tinh thần yêu nước và khơi dậy phong trào đấu tranh chính trị mới.\nPhong trào công nhân mở đầu từ trước (công hội 1920), Đảng Cộng sản chưa ra đời (1930), và ý nghĩa của các phong trào này không phải tôn giáo."
  },
  {
    "id": "hist12_w8_q4",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Cuộc bãi công của công nhân Ba Son (Sài Gòn, 8-1925) đánh dấu bước tiến mới nào của phong trào công nhân?",
    "options": [
      "Là cuộc bãi công đầu tiên của công nhân Việt Nam",
      "Là cuộc bãi công đòi tăng lương duy nhất trong năm 1925",
      "Công nhân đấu tranh có mục tiêu chính trị (ủng hộ cách mạng Trung Quốc), đánh dấu bước đầu chuyển từ tự phát sang tự giác",
      "Đánh bại hoàn toàn chính quyền thực dân"
    ],
    "correctIndex": 2,
    "hint": "Công nhân từ chối sửa chữa tàu chiến Pháp chở lính sang đàn áp phong trào cách mạng Trung Quốc.",
    "explanation": "Tháng 8-1925, công nhân Ba Son do Tôn Đức Thắng tổ chức đã bãi công, không sửa chữa chiếc tàu chiến Misơlê (Michelet) của Pháp sắp chở lính sang Trung Quốc. Cuộc đấu tranh có mục tiêu chính trị, mang tính quốc tế, đánh dấu bước tiến mới: công nhân bắt đầu chuyển từ đấu tranh tự phát (kinh tế) sang đấu tranh tự giác.\nĐây không phải cuộc bãi công đầu tiên (trước đó có nhiều cuộc, như bãi công thợ nhuộm Chợ Lớn 1922, công nhân Bắc Kỳ…) và cũng chưa đánh bại hoàn toàn chính quyền thực dân."
  },
  {
    "id": "hist12_w8_q5",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Đặc điểm chính trị của tư sản dân tộc Việt Nam trong giai đoạn 1919 - 1925 thể hiện qua hoạt động của Đảng Lập hiến (1923) là gì?",
    "options": [
      "Đi theo đường lối cách mạng vô sản",
      "Có tính chất cải lương, thỏa hiệp với Pháp, dễ dao động",
      "Kiên quyết đấu tranh vũ trang chống Pháp",
      "Hoàn toàn đứng về phía chủ nghĩa thực dân"
    ],
    "correctIndex": 1,
    "hint": "Họ chỉ đòi các quyền lợi kinh tế - chính trị hạn chế, không đòi độc lập hoàn toàn.",
    "explanation": "Giai cấp tư sản dân tộc bị tư bản Pháp chèn ép, nên có phong trào “Chấn hưng nội hóa, bài trừ ngoại hóa” (1919), đấu tranh chống độc quyền cảng Sài Gòn (1923). Năm 1923, Bùi Quang Chiêu lập Đảng Lập hiến với những yêu sách cải lương: đòi tự do báo chí, tự do cư trú, tham gia chính quyền, nhưng nhanh chóng thỏa hiệp.\nHọ không đấu tranh vũ trang, không theo đường lối vô sản, nhưng cũng không hoàn toàn đứng về chủ nghĩa thực dân. Tư sản dân tộc có hai mặt: yêu nước ở mức độ nhất định và dễ dao động."
  },
  {
    "id": "hist12_w8_q6",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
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
    "id": "hist12_w8_q7",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Sự kiện tháng 12-1920 tại Đại hội Tua (Pháp) có ý nghĩa như thế nào đối với Nguyễn Ái Quốc?",
    "options": [
      "Bắt đầu viết báo Người cùng khổ",
      "Thành lập Hội Liên hiệp các dân tộc thuộc địa",
      "Bỏ phiếu tán thành Quốc tế thứ ba, tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên",
      "Đọc Luận cương của Lênin lần đầu tiên"
    ],
    "correctIndex": 2,
    "hint": "Đây là bước ngoặt từ chủ nghĩa yêu nước đến chủ nghĩa cộng sản.",
    "explanation": "Tháng 7-1920, Nguyễn Ái Quốc đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa của Lênin, tìm thấy con đường cứu nước. Tháng 12-1920 tại Đại hội Tua, Người bỏ phiếu tán thành Quốc tế Cộng sản, tham gia sáng lập Đảng Cộng sản Pháp, từ người yêu nước trở thành người cộng sản; đây là bước ngoặt trong tư tưởng.\nNăm 1921 mới lập Hội Liên hiệp các dân tộc thuộc địa; năm 1922 báo Le Paria; đọc Luận cương diễn ra trước (7-1920) nên không phải sự kiện của Đại hội Tua."
  },
  {
    "id": "hist12_w8_q8",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Điểm mới của phong trào dân tộc dân chủ ở Việt Nam sau Chiến tranh thế giới thứ nhất so với trước chiến tranh là gì?",
    "options": [
      "Chỉ có nông dân tham gia",
      "Chỉ đấu tranh bằng vũ trang",
      "Có sự tham gia của nhiều giai cấp, tầng lớp mới (tư sản, tiểu tư sản, công nhân) với những khuynh hướng chính trị khác nhau",
      "Hoàn toàn do Đảng Cộng sản lãnh đạo"
    ],
    "correctIndex": 2,
    "hint": "Cuộc khai thác thuộc địa lần hai làm xã hội phân hóa sâu sắc.",
    "explanation": "Sau chiến tranh, do tác động của khai thác thuộc địa lần hai và ảnh hưởng của Cách mạng tháng Mười Nga, xã hội phân hóa: tư sản, tiểu tư sản trí thức, công nhân đều tham gia phong trào với lập trường, khuynh hướng riêng (cải lương, dân chủ tư sản, vô sản). Hình thức đấu tranh phong phú: báo chí, bãi công, mít tinh, bãi khóa, đòi thả nhà yêu nước.\nPhong trào không chỉ có nông dân hay chỉ đấu vũ trang; Đảng Cộng sản chưa ra đời (1930), nên chưa có chính đảng vô sản lãnh đạo.\nĐiểm mới này chuẩn bị tiền đề cho sự thành lập Đảng."
  },
  {
    "id": "hist12_w8_q9",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Nguyễn An Ninh ra tờ báo La Cloche fêlée (Tiếng chuông rè, 1923) ở Sài Gòn nhằm mục đích chủ yếu nào?",
    "options": [
      "Quảng cáo hàng hóa cho tư sản dân tộc",
      "Tuyên truyền ủng hộ chính sách của toàn quyền Đông Dương",
      "Vận động công nhân thành lập công hội bí mật",
      "Truyền bá tư tưởng dân chủ, tố cáo chế độ thực dân và thức tỉnh thanh niên, trí thức"
    ],
    "correctIndex": 3,
    "hint": "Nguyễn An Ninh là nhà báo, trí thức tiêu biểu của tầng lớp tiểu tư sản trí thức ở Nam Kỳ thời kì này.",
    "explanation": "Nguyễn An Ninh, người tốt nghiệp ngành luật ở Pháp, về nước năm 1922, ra tờ báo La Cloche fêlée (Tiếng chuông rè) tại Sài Gòn (12-1923) để truyền bá tư tưởng dân chủ, tố cáo chính sách của thực dân Pháp, kêu gọi thanh niên trí thức yêu nước đấu tranh. Ông bị bắt nhiều lần.\nTờ báo không phải để quảng cáo cho tư sản, càng không ủng hộ chính quyền thực dân. Công hội bí mật ở Sài Gòn - Chợ Lớn do Tôn Đức Thắng thành lập năm 1920, không liên quan đến báo này.\nĐây là biểu hiện hoạt động của tầng lớp tiểu tư sản trí thức."
  },
  {
    "id": "hist12_w8_q10",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào dân tộc dân chủ ở Việt Nam từ năm 1919 đến năm 1925",
    "question": "Ngày 19-6-1924, Phạm Hồng Thái ném bom tại Sa Diện (Quảng Châu) nhằm mục đích gì?",
    "options": [
      "Tấn công Tòa Công sứ Pháp ở Hà Nội",
      "Phá hủy kho vũ khí của Quốc dân đảng Trung Quốc",
      "Ủng hộ cuộc bãi công của công nhân Ba Son",
      "Ám sát toàn quyền Đông Dương Méclanh khi y đi công cán ở Quảng Châu"
    ],
    "correctIndex": 3,
    "hint": "Người thực hiện sau đó nhảy xuống sông Châu Giang để tránh bị bắt.",
    "explanation": "Phạm Hồng Thái, thành viên Tâm tâm xã, ném bom ám sát toàn quyền Đông Dương Méclanh (Merlin) khi y dự tiệc ở Sa Diện (Quảng Châu) ngày 19-6-1924. Việc không thành công nhưng gây tiếng vang lớn, cổ vũ tinh thần yêu nước. Phạm Hồng Thái hi sinh, được chôn tại Hoàng Hoa Cương (Quảng Châu).\nSự kiện này không phải bãi công Ba Son (8-1925), không nhằm ủng hộ kho vũ khí hay tấn công ở Hà Nội. Nó cũng thể hiện hạn chế của khuynh hướng bạo động cá nhân."
  },
  {
    "id": "hist12_w9_q1",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Nguyễn Ái Quốc về Quảng Châu (Trung Quốc) tháng 11-1924 chủ yếu nhằm mục đích gì?",
    "options": [
      "Dự Đại hội V Quốc tế Cộng sản",
      "Tham gia Quốc dân đảng Trung Quốc",
      "Dự Hội nghị Vécxai",
      "Trực tiếp truyền bá lí luận, đào tạo cán bộ và thành lập tổ chức cách mạng cho Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Quảng Châu gần Việt Nam và có đông người Việt yêu nước hoạt động.",
    "explanation": "Cuối 1924, sau khi dự Đại hội V Quốc tế Cộng sản (6-7/1924) ở Mátxcơva, Nguyễn Ái Quốc về Quảng Châu (Trung Quốc). Quảng Châu gần Việt Nam, có nhiều nhà yêu nước Việt Nam và có chính quyền Quốc - Cộng hợp tác thuận lợi, nên Người có thể trực tiếp truyền bá lí luận, đào tạo cán bộ và thành lập tổ chức cách mạng.\nĐại hội V Quốc tế Cộng sản diễn ra trước khi Người về Quảng Châu; Hội nghị Vécxai là năm 1919; Người không tham gia Quốc dân đảng Trung Quốc."
  },
  {
    "id": "hist12_w9_q2",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Hội Việt Nam Cách mạng Thanh niên được Nguyễn Ái Quốc thành lập vào thời gian và địa điểm nào?",
    "options": [
      "Tháng 2-1930 tại Hương Cảng",
      "Tháng 12-1920 tại Tua",
      "Tháng 6-1925 tại Quảng Châu (Trung Quốc)",
      "Tháng 6-1925 tại Pari (Pháp)"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức này xuất bản tờ báo Thanh niên ngày 21-6-1925.",
    "explanation": "Tháng 6-1925, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu, trên cơ sở nhóm Cộng sản đoàn (2-1925). Hội xuất bản báo Thanh niên (21-6-1925), mở lớp huấn luyện chính trị đào tạo cán bộ, gửi về nước hoạt động.\nHương Cảng (Hồng Kông) là nơi họp Hội nghị hợp nhất các tổ chức cộng sản đầu 1930; Tua (Pháp) là nơi Nguyễn Ái Quốc tham gia sáng lập Đảng Cộng sản Pháp (12-1920). Hội được xem là bước chuẩn bị về tổ chức cho sự ra đời của Đảng."
  },
  {
    "id": "hist12_w9_q3",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Tác phẩm “Đường Kách mệnh” (1927) tập hợp nội dung nào?",
    "options": [
      "Các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị ở Quảng Châu",
      "Các bài thơ viết trong thời gian bị giam ở Trung Quốc",
      "Cương lĩnh chính trị đầu tiên của Đảng",
      "Bản yêu sách gửi Hội nghị Vécxai"
    ],
    "correctIndex": 0,
    "hint": "Tác phẩm được in năm 1927, là tài liệu huấn luyện cán bộ.",
    "explanation": "“Đường Kách mệnh” tập hợp các bài giảng của Nguyễn Ái Quốc tại lớp huấn luyện cán bộ ở Quảng Châu (1925-1927), được Bộ tuyên truyền của Hội Liên hiệp các dân tộc bị áp bức xuất bản năm 1927. Tác phẩm nêu rõ cách mạng trước hết phải có đảng cách mệnh, đường lối giải phóng dân tộc gắn với cách mạng vô sản, và cách mạng là sự nghiệp của quần chúng.\nThơ viết ở Trung Quốc là Nhật kí trong tù (1942-1943). Cương lĩnh chính trị đầu tiên của Đảng soạn thảo năm 1930."
  },
  {
    "id": "hist12_w9_q4",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Đại hội lần thứ nhất của Hội Việt Nam Cách mạng Thanh niên (5-1929, Hương Cảng) diễn ra trong bối cảnh nào?",
    "options": [
      "Hội quyết định tự giải thể",
      "Hội hợp nhất với Việt Nam Quốc dân đảng",
      "Hội thông qua Cương lĩnh chính trị đầu tiên của Đảng",
      "Đoàn đại biểu Bắc Kỳ đề nghị thành lập Đảng Cộng sản ngay nhưng không được chấp nhận nên bỏ về nước"
    ],
    "correctIndex": 3,
    "hint": "Hội không còn đủ sức lãnh đạo phong trào, trong nội bộ có xu hướng thành lập đảng.",
    "explanation": "Đầu 1929, phong trào cách mạng phát triển mạnh, Hội không còn đủ sức lãnh đạo. Tại Đại hội lần thứ nhất của Hội ở Hương Cảng (5-1929), đoàn đại biểu Bắc Kỳ đề nghị thành lập ngay Đảng Cộng sản, nhưng không được chấp nhận nên bỏ về nước, tiến hành thành lập Đông Dương Cộng sản Đảng (6-1929).\nHội không tự giải thể, Cương lĩnh chính trị đầu tiên được thông qua ở Hội nghị hợp nhất tháng 2-1930, và Hội cũng không hợp nhất với Việt Nam Quốc dân đảng (hai khuynh hướng khác nhau)."
  },
  {
    "id": "hist12_w9_q5",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Việt Nam Quốc dân đảng thành lập năm 1927 và phát động khởi nghĩa Yên Bái (9-2-1930) có đặc điểm gì?",
    "options": [
      "Là chính đảng của tiểu tư sản trí thức theo khuynh hướng dân chủ tư sản; khởi nghĩa thất bại nhanh chóng",
      "Là tổ chức của công nhân mỏ than",
      "Là chính đảng vô sản lãnh đạo khởi nghĩa thắng lợi",
      "Là tổ chức của tư sản mại bản"
    ],
    "correctIndex": 0,
    "hint": "Lãnh tụ là Nguyễn Thái Học; tổ chức tiền thân là Nam Đồng thư xã.",
    "explanation": "Việt Nam Quốc dân đảng thành lập ngày 25-12-1927, do Nguyễn Thái Học lãnh đạo, tiền thân là Nam Đồng thư xã; đại diện cho khuynh hướng dân chủ tư sản, theo mô hình Quốc dân đảng Trung Quốc. Ngày 9-2-1930, Đảng phát động khởi nghĩa Yên Bái nhưng chuẩn bị chưa chu đáo, bị thực dân Pháp đàn áp, thất bại.\nĐây không phải đảng vô sản, không phải tổ chức công nhân mỏ than hay tư sản mại bản. Sự thất bại của khởi nghĩa Yên Bái cho thấy khuynh hướng dân chủ tư sản không đủ khả năng lãnh đạo."
  },
  {
    "id": "hist12_w9_q6",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Chi bộ cộng sản đầu tiên ở Việt Nam được thành lập vào thời gian, địa điểm nào?",
    "options": [
      "Tháng 6-1925, tại Quảng Châu",
      "Tháng 2-1930, tại Cửu Long (Hương Cảng)",
      "Tháng 3-1929, tại số nhà 5D phố Hàm Long (Hà Nội)",
      "Tháng 10-1930, tại Hương Cảng"
    ],
    "correctIndex": 2,
    "hint": "Chi bộ ra đời trước khi Đông Dương Cộng sản Đảng được thành lập (6-1929).",
    "explanation": "Tháng 3-1929, những hội viên tiên tiến của Hội Việt Nam Cách mạng Thanh niên ở Bắc Kỳ (Trần Văn Cung, Ngô Gia Tự, Nguyễn Phong Sắc, Trịnh Đình Cửu…) họp tại số nhà 5D phố Hàm Long (Hà Nội), thành lập chi bộ cộng sản đầu tiên và lập ban chấp hành lâm thời. Đây là hạt nhân dẫn tới sự ra đời Đông Dương Cộng sản Đảng (17-6-1929).\nTháng 6-1925 là thời điểm thành lập Hội VNCMTN; đầu 1930 (Hương Cảng) là Hội nghị hợp nhất ba tổ chức cộng sản; tháng 10-1930 là Hội nghị Trung ương lần thứ nhất ở Hương Cảng, đổi tên Đảng."
  },
  {
    "id": "hist12_w9_q7",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Sự phân hóa của Tân Việt cách mạng đảng (1928 - 1929) cho thấy điều gì?",
    "options": [
      "Tổ chức hợp nhất hoàn toàn với Việt Nam Quốc dân đảng",
      "Tổ chức bị tư sản mại bản kiểm soát",
      "Một bộ phận đảng viên tiên tiến chuyển sang lập trường vô sản, gia nhập Hội Việt Nam Cách mạng Thanh niên hoặc lập Đông Dương Cộng sản Liên đoàn",
      "Cả đảng chuyển sang theo đường lối cải lương"
    ],
    "correctIndex": 2,
    "hint": "Tân Việt có nhiều đảng viên trí thức trẻ chịu ảnh hưởng tư tưởng vô sản.",
    "explanation": "Tân Việt cách mạng đảng (7-1928), tiền thân là Hội Phục Việt (7-1925), ban đầu là tổ chức yêu nước của tiểu tư sản trí thức. Do ảnh hưởng của Hội Việt Nam Cách mạng Thanh niên và sự phát triển của cách mạng, trong nội bộ Tân Việt có sự phân hóa: những đảng viên tiên tiến chuyển sang lập trường cách mạng vô sản, một số gia nhập Hội, số khác lập Đông Dương Cộng sản Liên đoàn (9-1929).\nTân Việt không chuyển sang cải lương toàn bộ, không hợp nhất với Việt Nam Quốc dân đảng.\nSự phân hóa này là biểu hiện thắng thế của khuynh hướng vô sản."
  },
  {
    "id": "hist12_w9_q8",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Sự ra đời của ba tổ chức cộng sản ở Việt Nam trong năm 1929 (Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn) phản ánh điều gì?",
    "options": [
      "Cách mạng Việt Nam không cần chính đảng vô sản",
      "Các tổ chức cộng sản đã hợp nhất xong trong năm 1929",
      "Sự thất bại hoàn toàn của chủ nghĩa Mác - Lênin ở Việt Nam",
      "Xu thế khách quan phải có chính đảng vô sản, nhưng sự hoạt động riêng rẽ gây nguy cơ chia rẽ, đòi hỏi phải thống nhất"
    ],
    "correctIndex": 3,
    "hint": "Ba tổ chức ra đời lần lượt ở Bắc Kỳ (6-1929), Nam Kỳ (7-1929) và Trung Kỳ (9-1929).",
    "explanation": "Năm 1929: Đông Dương Cộng sản Đảng (17-6-1929, Bắc Kỳ), An Nam Cộng sản Đảng (7-1929, Nam Kỳ), Đông Dương Cộng sản Liên đoàn (9-1929, Trung Kỳ). Sự ra đời của ba tổ chức cho thấy yêu cầu cấp thiết phải có một chính đảng vô sản lãnh đạo cách mạng, khuynh hướng vô sản đã giành ưu thế. Tuy nhiên, các tổ chức hoạt động riêng rẽ, tranh giành ảnh hưởng, nguy cơ chia rẽ lực lượng, nên cần một đảng thống nhất.\nHợp nhất mới diễn ra ở Hội nghị thành lập Đảng (đầu năm 1930) do Nguyễn Ái Quốc chủ trì."
  },
  {
    "id": "hist12_w9_q9",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Điểm khác biệt căn bản giữa Hội Việt Nam Cách mạng Thanh niên (1925) và Việt Nam Quốc dân đảng (1927) là gì?",
    "options": [
      "Cả hai đều theo khuynh hướng cải lương thỏa hiệp",
      "Hội chủ trương cải lương, Việt Nam Quốc dân đảng chủ trương cách mạng vô sản",
      "Hội theo khuynh hướng cách mạng vô sản, có tổ chức chặt chẽ, tuyên truyền và vận động quần chúng; Việt Nam Quốc dân đảng theo khuynh hướng dân chủ tư sản, dựa chủ yếu vào bạo động",
      "Cả hai đều do Nguyễn Ái Quốc thành lập"
    ],
    "correctIndex": 2,
    "hint": "Hãy xét lập trường giai cấp, phương pháp đấu tranh và cách tổ chức.",
    "explanation": "Hội Việt Nam Cách mạng Thanh niên do Nguyễn Ái Quốc thành lập (6-1925), theo khuynh hướng cách mạng vô sản, có hệ thống tổ chức từ Trung ương đến cơ sở, chú trọng tuyên truyền lí luận, huấn luyện cán bộ, vận động công nhân, nông dân. Việt Nam Quốc dân đảng do Nguyễn Thái Học (12-1927) lãnh đạo, theo khuynh hướng dân chủ tư sản, tổ chức lỏng lẻo, chủ trương bạo động vũ trang, khởi nghĩa Yên Bái thất bại.\nHội không cải lương, Quốc dân đảng không chủ trương cách mạng vô sản, và chỉ có Hội do Nguyễn Ái Quốc thành lập."
  },
  {
    "id": "hist12_w9_q10",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hoạt động của Nguyễn Ái Quốc và các tổ chức cách mạng (1925 - 1929)",
    "question": "Công lao lớn nhất của Nguyễn Ái Quốc trong giai đoạn 1925 - 1929 đối với cách mạng Việt Nam là gì?",
    "options": [
      "Trực tiếp chỉ huy các cuộc khởi nghĩa vũ trang",
      "Chuẩn bị về tư tưởng, chính trị và tổ chức cho việc thành lập một chính đảng vô sản ở Việt Nam",
      "Thành lập Việt Nam Quốc dân đảng",
      "Soạn thảo Luận cương chính trị tháng 10-1930"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ các hoạt động: lớp huấn luyện, báo Thanh niên, Đường Kách mệnh, Hội Việt Nam Cách mạng Thanh niên.",
    "explanation": "Giai đoạn 1925-1929, Nguyễn Ái Quốc truyền bá chủ nghĩa Mác - Lênin vào Việt Nam qua báo Thanh niên và Đường Kách mệnh; đào tạo đội ngũ cán bộ qua các lớp huấn luyện ở Quảng Châu; thành lập Hội Việt Nam Cách mạng Thanh niên. Đây là sự chuẩn bị về tư tưởng, chính trị và tổ chức cho việc thành lập Đảng Cộng sản.\nNgười không thành lập Việt Nam Quốc dân đảng (do Nguyễn Thái Học), không chỉ huy khởi nghĩa vũ trang thời kì này, và Luận cương chính trị 10-1930 do Trần Phú soạn thảo."
  },
  {
    "id": "hist12_w10_q1",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Hội nghị hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam diễn ra ở đâu, do ai chủ trì?",
    "options": [
      "Cửu Long (Hương Cảng, Trung Quốc), do Nguyễn Ái Quốc chủ trì",
      "Mátxcơva (Liên Xô), do Nguyễn Ái Quốc chủ trì",
      "Quảng Châu (Trung Quốc), do Trần Phú chủ trì",
      "Hà Nội (Việt Nam), do Lê Hồng Phong chủ trì"
    ],
    "correctIndex": 0,
    "hint": "Hội nghị diễn ra từ ngày 6-1 đến ngày 7-2-1930 ở nơi có chính quyền Anh quản lí.",
    "explanation": "Từ 6-1 đến 7-2-1930, Nguyễn Ái Quốc với tư cách phái viên Quốc tế Cộng sản triệu tập và chủ trì Hội nghị hợp nhất tại Cửu Long (Hương Cảng, Trung Quốc). Dự hội nghị có đại biểu của Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng. Hội nghị nhất trí hợp nhất thành một đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam và thông qua Chánh cương vắn tắt, Sách lược vắn tắt do Nguyễn Ái Quốc soạn thảo.\nTrần Phú và Lê Hồng Phong chủ trì các hội nghị khác về sau; Hội nghị không diễn ra ở Hà Nội hay Mátxcơva."
  },
  {
    "id": "hist12_w10_q2",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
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
    "id": "hist12_w10_q3",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Tên gọi “Đảng Cộng sản Đông Dương” được thay cho tên “Đảng Cộng sản Việt Nam” tại hội nghị nào?",
    "options": [
      "Hội nghị Trung ương 8 (5-1941)",
      "Hội nghị Ban Chấp hành Trung ương lần thứ nhất (10-1930)",
      "Hội nghị hợp nhất (2-1930)",
      "Đại hội I của Đảng (3-1935)"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị này cũng bầu Trần Phú làm Tổng bí thư.",
    "explanation": "Hội nghị hợp nhất (đầu năm 1930) đặt tên Đảng là Đảng Cộng sản Việt Nam. Tháng 10-1930, tại Hội nghị Ban Chấp hành Trung ương lần thứ nhất ở Hương Cảng, theo chỉ thị của Quốc tế Cộng sản, Đảng đổi tên thành Đảng Cộng sản Đông Dương, thông qua Luận cương chính trị do Trần Phú soạn thảo và bầu Trần Phú làm Tổng bí thư.\nĐại hội I của Đảng (3-1935) họp ở Ma Cao; Hội nghị Trung ương 8 (5-1941) do Nguyễn Ái Quốc chủ trì, thành lập Mặt trận Việt Minh."
  },
  {
    "id": "hist12_w10_q4",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Cương lĩnh chính trị đầu tiên của Đảng (2-1930) gồm những văn kiện nào?",
    "options": [
      "Tuyên ngôn độc lập, Hiến pháp, Cương lĩnh",
      "Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt",
      "Đường Kách mệnh, Bản án chế độ thực dân Pháp",
      "Luận cương chính trị, Điều lệ Đảng, Chương trình hành động"
    ],
    "correctIndex": 1,
    "hint": "Tên các văn kiện đều có từ “vắn tắt” hoặc “tóm tắt”.",
    "explanation": "Cương lĩnh chính trị đầu tiên do Nguyễn Ái Quốc soạn thảo, được thông qua tại Hội nghị hợp nhất gồm: Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt và Điều lệ vắn tắt của Đảng. Cương lĩnh xác định đường lối cơ bản của cách mạng Việt Nam.\nLuận cương chính trị là văn kiện của Hội nghị Trung ương 10-1930 do Trần Phú soạn thảo. Tuyên ngôn độc lập (2-9-1945) và Hiến pháp (1946) ra đời sau. Đường Kách mệnh (1927), Bản án chế độ thực dân Pháp (1925) là tác phẩm của Nguyễn Ái Quốc nhưng không phải Cương lĩnh."
  },
  {
    "id": "hist12_w10_q5",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Theo Cương lĩnh chính trị đầu tiên, phương hướng chiến lược của cách mạng Việt Nam là gì?",
    "options": [
      "Làm cách mạng dân chủ tư sản kiểu cũ, đi theo con đường tư bản chủ nghĩa",
      "Làm cách mạng xã hội chủ nghĩa ngay lập tức",
      "Chỉ làm cách mạng dân tộc dân chủ mà không đề cập tới ruộng đất",
      "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản"
    ],
    "correctIndex": 3,
    "hint": "Cương lĩnh kết hợp nhiệm vụ dân tộc, dân chủ và triển vọng chủ nghĩa cộng sản.",
    "explanation": "Chánh cương vắn tắt xác định: “làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”. Nghĩa là phải trải qua cách mạng dân tộc dân chủ (đánh đổ đế quốc, phong kiến, chia ruộng đất cho dân cày), sau đó tiến lên chủ nghĩa xã hội, bỏ qua giai đoạn phát triển tư bản chủ nghĩa.\nPhương án “làm cách mạng XHCN ngay” sai vì chưa đủ điều kiện; “không đề cập ruộng đất” trái với nội dung thổ địa cách mạng; “đi theo tư bản chủ nghĩa” trái hẳn với mục tiêu."
  },
  {
    "id": "hist12_w10_q6",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Nhiệm vụ chủ yếu trước mắt của cách mạng theo Cương lĩnh chính trị đầu tiên của Đảng là gì?",
    "options": [
      "Đánh đổ đế quốc Pháp, phong kiến, tư sản phản cách mạng; làm cho nước Nam được hoàn toàn độc lập; lập chính phủ công nông binh",
      "Đánh đổ phát xít Nhật và tay sai",
      "Chỉ đòi cải cách dân chủ trong khuôn khổ thuộc địa",
      "Thành lập chính phủ liên hiệp của mọi giai cấp"
    ],
    "correctIndex": 0,
    "hint": "Cương lĩnh nêu rõ mục tiêu độc lập dân tộc và ruộng đất cho dân cày.",
    "explanation": "Chánh cương vắn tắt, Sách lược vắn tắt xác định: đánh đổ đế quốc Pháp và phong kiến, tư sản phản cách mạng; làm cho nước Nam hoàn toàn độc lập; lập chính phủ công nông binh; tịch thu ruộng đất của đế quốc chia cho dân cày nghèo; thực hiện ngày làm 8 giờ; bỏ sưu thuế cho dân cày nghèo.\nNhiệm vụ đánh phát xít Nhật là chủ trương của Hội nghị Trung ương 8 (1941). Đòi cải cách trong khuôn khổ thuộc địa là mục tiêu phong trào dân chủ 1936-1939."
  },
  {
    "id": "hist12_w10_q7",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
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
    "id": "hist12_w10_q8",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Điểm hạn chế chủ yếu của Luận cương chính trị (10-1930) so với Cương lĩnh chính trị đầu tiên là gì?",
    "options": [
      "Chỉ chống đế quốc, không chống phong kiến",
      "Chủ trương làm cách mạng xã hội chủ nghĩa ngay",
      "Chưa nêu được mâu thuẫn chủ yếu của xã hội thuộc địa, đặt nặng vấn đề đấu tranh giai cấp và ruộng đất, chưa đánh giá đúng vai trò của tiểu tư sản, tư sản dân tộc",
      "Không nêu vai trò lãnh đạo của Đảng"
    ],
    "correctIndex": 2,
    "hint": "Hãy so sánh việc xác định kẻ thù và lực lượng cách mạng của hai văn kiện.",
    "explanation": "Luận cương 10-1930 của Trần Phú xác định đúng tính chất cách mạng là cách mạng tư sản dân quyền và thổ địa, nhưng hạn chế: chưa nêu được mâu thuẫn chủ yếu giữa dân tộc Việt Nam với đế quốc, nên chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; đặt nặng đấu tranh giai cấp; không đánh giá đúng khả năng tham gia cách mạng của tiểu tư sản, tư sản dân tộc, địa chủ vừa và nhỏ.\nLuận cương vẫn nêu vai trò lãnh đạo của Đảng, chống cả đế quốc và phong kiến, và không chủ trương làm cách mạng XHCN ngay. Hạn chế này sau được Hội nghị Trung ương 8 (1941) khắc phục."
  },
  {
    "id": "hist12_w10_q9",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Việc Đông Dương Cộng sản Liên đoàn gia nhập Đảng Cộng sản Việt Nam (24-2-1930) có ý nghĩa như thế nào?",
    "options": [
      "Là bước đầu hình thành Mặt trận Việt Minh",
      "Là sự kiện thành lập Hội Việt Nam Cách mạng Thanh niên",
      "Hoàn tất việc thống nhất các tổ chức cộng sản trong nước thành một đảng duy nhất",
      "Là sự kiện mở đầu phong trào Xô viết Nghệ - Tĩnh"
    ],
    "correctIndex": 2,
    "hint": "Trong ba tổ chức cộng sản năm 1929, tổ chức này chưa dự Hội nghị hợp nhất đầu năm 1930.",
    "explanation": "Do điều kiện liên lạc, đại biểu của Đông Dương Cộng sản Liên đoàn không kịp dự Hội nghị hợp nhất. Sau đó, ngày 24-2-1930, Đông Dương Cộng sản Liên đoàn xin gia nhập Đảng Cộng sản Việt Nam và được chấp nhận. Từ đó, các tổ chức cộng sản ở Việt Nam đã thống nhất thành một đảng duy nhất, chấm dứt tình trạng chia rẽ năm 1929.\nMặt trận Việt Minh thành lập tháng 5-1941; Xô viết Nghệ - Tĩnh nổ ra từ tháng 9-1930; Hội Việt Nam Cách mạng Thanh niên thành lập tháng 6-1925."
  },
  {
    "id": "hist12_w10_q10",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Đảng Cộng sản Việt Nam ra đời: Hội nghị thành lập Đảng và Cương lĩnh chính trị",
    "question": "Ý nghĩa lịch sử quan trọng nhất của sự ra đời Đảng Cộng sản Việt Nam (đầu năm 1930) là gì?",
    "options": [
      "Đánh bại hoàn toàn chủ nghĩa thực dân Pháp",
      "Chấm dứt thời kì khủng hoảng về đường lối và giai cấp lãnh đạo, mở ra bước ngoặt vĩ đại: cách mạng Việt Nam có đường lối đúng đắn và một đảng tiên phong lãnh đạo",
      "Đưa Việt Nam trở thành nước xã hội chủ nghĩa",
      "Hoàn thành nhiệm vụ giải phóng dân tộc"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ đến tình trạng khủng hoảng đường lối cứu nước trước năm 1930.",
    "explanation": "Trước năm 1930, các phong trào yêu nước theo khuynh hướng phong kiến và dân chủ tư sản đều thất bại, cách mạng Việt Nam khủng hoảng về đường lối và giai cấp lãnh đạo. Sự ra đời của Đảng là kết quả của sự kết hợp chủ nghĩa Mác - Lênin, phong trào công nhân và phong trào yêu nước, chấm dứt khủng hoảng, đưa cách mạng sang giai đoạn mới với đường lối đúng đắn, độc lập dân tộc gắn với chủ nghĩa xã hội.\nGiải phóng dân tộc phải đến 1945-1975 mới hoàn thành; Pháp bị đánh bại năm 1954; Việt Nam tiến lên CNXH từ 1954 (miền Bắc), 1975 (cả nước)."
  },
  {
    "id": "hist12_w11_q1",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Nguyên nhân trực tiếp thúc đẩy phong trào cách mạng 1930 - 1931 bùng nổ là gì?",
    "options": [
      "Cuộc cải cách ruộng đất của chính quyền Pháp",
      "Tác động của khủng hoảng kinh tế thế giới 1929-1933 và chính sách khủng bố trắng của Pháp, cùng sự ra đời và lãnh đạo của Đảng",
      "Cuộc Chiến tranh thế giới thứ hai bùng nổ",
      "Nhật Bản đảo chính Pháp"
    ],
    "correctIndex": 1,
    "hint": "Kinh tế thế giới lâm vào đại suy thoái từ 1929.",
    "explanation": "Cuộc khủng hoảng kinh tế thế giới 1929-1933 ảnh hưởng nặng nề đến Việt Nam: giá nông sản giảm mạnh, nông dân phá sản, công nhân thất nghiệp, thuế khóa tăng; thực dân Pháp lại khủng bố dã man sau khởi nghĩa Yên Bái (2-1930). Trong bối cảnh đó, Đảng Cộng sản vừa ra đời (2-1930) kịp thời lãnh đạo quần chúng đấu tranh.\nCTTG II bùng nổ năm 1939; Nhật đảo chính Pháp ngày 9-3-1945; Pháp không thực hiện cải cách ruộng đất."
  },
  {
    "id": "hist12_w11_q2",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Cuộc đấu tranh nào của công nhân cao su được xem là mở đầu cho phong trào 1930 - 1931, diễn ra ngày 3-2-1930?",
    "options": [
      "Bãi công của thợ nhuộm Chợ Lớn",
      "Bãi công của công nhân nhà máy sợi Nam Định",
      "Bãi công của công nhân Ba Son",
      "Bãi công của khoảng 5.000 công nhân đồn điền cao su Phú Riềng"
    ],
    "correctIndex": 3,
    "hint": "Cuộc đấu tranh diễn ra ngay sau khi Đảng ra đời, ở vùng đất đỏ miền Đông Nam Bộ.",
    "explanation": "Ngày 3-2-1930, ngay sau khi Đảng thành lập, khoảng 5.000 công nhân đồn điền cao su Phú Riềng (Bình Phước) bãi công đòi cải thiện đời sống, chống đánh đập, phản đối chủ tư bản Pháp, do chi bộ Đảng ở Phú Riềng lãnh đạo, mở đầu cho cao trào 1930-1931 và trở thành biểu tượng “Phú Riềng đỏ”.\nBa Son bãi công tháng 8-1925; thợ nhuộm Chợ Lớn bãi công 1922; nhà máy sợi Nam Định bãi công tháng 3-1930 (cũng là phong trào thời kì này nhưng không phải cuộc bãi công mở đầu)."
  },
  {
    "id": "hist12_w11_q3",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Ngày 1-5-1930 có ý nghĩa gì đối với phong trào công nhân Việt Nam?",
    "options": [
      "Lần đầu tiên công nhân và nhân dân lao động Việt Nam kỉ niệm Quốc tế Lao động; nhiều cuộc đấu tranh ở nhiều nơi trong cả nước",
      "Ngày bùng nổ khởi nghĩa Yên Bái",
      "Ngày thành lập Hội Việt Nam Cách mạng Thanh niên",
      "Ngày thành lập Đảng Cộng sản Việt Nam"
    ],
    "correctIndex": 0,
    "hint": "Đây là ngày lao động quốc tế được tổ chức lần đầu tiên dưới sự lãnh đạo của Đảng.",
    "explanation": "Dưới sự lãnh đạo của Đảng, ngày 1-5-1930, lần đầu tiên công nhân và nhân dân lao động Việt Nam kỉ niệm ngày Quốc tế Lao động, có nhiều cuộc mít tinh, rải truyền đơn, bãi công ở Hà Nội, Sài Gòn, Vinh - Bến Thủy, Nam Định… Đây là bước đầu của cao trào 1930-1931.\nNgày thành lập Đảng là 3-2-1930; khởi nghĩa Yên Bái 9-2-1930; Hội Việt Nam Cách mạng Thanh niên thành lập tháng 6-1925."
  },
  {
    "id": "hist12_w11_q4",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Ngày 12-9-1930, cuộc biểu tình của nông dân Hưng Nguyên (Nghệ An) bị thực dân Pháp đàn áp như thế nào?",
    "options": [
      "Pháp cho phép thành lập nghiệp đoàn nông dân",
      "Pháp thương lượng và chấp nhận giảm thuế",
      "Máy bay Pháp ném bom vào đoàn biểu tình, làm 217 người chết và 125 người bị thương",
      "Pháp ân xá toàn bộ người biểu tình"
    ],
    "correctIndex": 2,
    "hint": "Đây là vụ thảm sát tàn bạo, khiến phong trào lan rộng và chuyển sang đấu tranh vũ trang tự vệ.",
    "explanation": "Ngày 12-9-1930, hơn 8.000 nông dân Hưng Nguyên kéo về Vinh đòi giảm sưu thuế, thực dân Pháp đã cho máy bay ném bom vào đoàn biểu tình làm 217 người chết, 125 người bị thương. Sự kiện khiến quần chúng căm phẫn, phong trào càng lan rộng; chính quyền địa phương ở nhiều nơi tan rã, nhân dân tự thành lập chính quyền Xô viết.\nPháp không ân xá, không thương lượng, không cho lập nghiệp đoàn nông dân. Ngày 12-9 được lấy làm ngày kỉ niệm Xô viết Nghệ - Tĩnh."
  },
  {
    "id": "hist12_w11_q5",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Chính quyền Xô viết ở Nghệ - Tĩnh (9-1930) có tính chất như thế nào?",
    "options": [
      "Là chính quyền của địa chủ phong kiến",
      "Là chính quyền tay sai của thực dân Pháp",
      "Là chính quyền của dân, do dân, vì dân, mang tính chất công - nông, thực hiện quyền làm chủ của nhân dân lao động",
      "Là chính quyền của tư sản dân tộc"
    ],
    "correctIndex": 2,
    "hint": "Chính quyền do các Ban chấp hành nông hội và các tổ chức của Đảng lãnh đạo thành lập ở thôn xã.",
    "explanation": "Từ tháng 9-1930, khi chính quyền địa phương của thực dân tan rã ở nhiều nơi, các Xô viết (thôn xã) do Đảng lãnh đạo ra đời ở Nghệ An, Hà Tĩnh. Đây là chính quyền của dân, do dân, vì dân đầu tiên: có Ban chấp hành nông hội, đội tự vệ đỏ, tòa án nhân dân, thực hiện các biện pháp chính trị - kinh tế - văn hóa - xã hội thiết thực.\nKhông phải chính quyền của địa chủ, tư sản hay tay sai Pháp. Xô viết bị đàn áp tới đầu 1931."
  },
  {
    "id": "hist12_w11_q6",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Các chính sách nào dưới đây do chính quyền Xô viết Nghệ - Tĩnh thực hiện?",
    "options": [
      "Tăng thuế để xây dựng quân đội",
      "Bảo hộ đất đai của địa chủ",
      "Chia ruộng đất công cho dân cày nghèo, giảm tô, xóa nợ; bãi bỏ thuế thân, thuế chợ, thuế đò; xóa bỏ tệ nạn mê tín dị đoan",
      "Thành lập ngân hàng tư nhân"
    ],
    "correctIndex": 2,
    "hint": "Chính sách tập trung quyền lợi cho nông dân và nhân dân lao động.",
    "explanation": "Chính quyền Xô viết thực hiện nhiều chính sách tiến bộ: chia ruộng đất công cho dân cày nghèo, giảm tô, xóa nợ, bãi bỏ thuế thân, thuế chợ, thuế đò; bảo đảm trật tự trị an (đội tự vệ đỏ), mở lớp học chữ quốc ngữ, bài trừ mê tín dị đoan, xóa bỏ các tập tục lạc hậu, xây dựng đời sống mới.\nCác phương án còn lại (tăng thuế, bảo hộ địa chủ, ngân hàng tư nhân) đều đi ngược lại tính chất của chính quyền Xô viết."
  },
  {
    "id": "hist12_w11_q7",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Tháng 4-1931, sự kiện nào có ý nghĩa quan trọng đối với Đảng Cộng sản Đông Dương trên trường quốc tế?",
    "options": [
      "Đảng được Quốc tế Cộng sản công nhận là phân bộ độc lập trực thuộc Quốc tế Cộng sản",
      "Đảng tổ chức Đại hội đại biểu toàn quốc lần thứ II",
      "Đảng thành lập Mặt trận Việt Minh",
      "Đảng tuyên bố giải thể"
    ],
    "correctIndex": 0,
    "hint": "Sự công nhận này đến sau khi cao trào 1930-1931 chứng tỏ năng lực lãnh đạo của Đảng.",
    "explanation": "Tháng 4-1931, Quốc tế Cộng sản công nhận Đảng Cộng sản Đông Dương là phân bộ độc lập trực thuộc Quốc tế Cộng sản, đánh giá cao vai trò của Đảng trong phong trào 1930-1931. Điều này nâng cao uy tín quốc tế của Đảng.\nMặt trận Việt Minh thành lập tháng 5-1941; Đại hội II của Đảng diễn ra tháng 2-1951; Đảng không giải thể, dù bị khủng bố nặng nề (Tổng bí thư Trần Phú bị bắt tháng 4-1931, Nguyễn Ái Quốc bị bắt ở Hồng Kông 6-1931)."
  },
  {
    "id": "hist12_w11_q8",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Nguyên nhân chủ yếu dẫn đến thất bại của phong trào cách mạng 1930 - 1931 là gì?",
    "options": [
      "Đảng không có đường lối rõ ràng",
      "Kẻ thù còn mạnh, đàn áp khốc liệt; lực lượng cách mạng mới ra đời, Đảng còn non trẻ, chưa có nhiều kinh nghiệm",
      "Nhân dân không ủng hộ phong trào",
      "Phong trào bị Nhật Bản đàn áp"
    ],
    "correctIndex": 1,
    "hint": "Hãy so sánh tương quan lực lượng và tuổi đời của Đảng lúc đó.",
    "explanation": "Phong trào bị thực dân Pháp đàn áp bằng máy bay, quân đội, khủng bố trắng; tương quan lực lượng chênh lệch, Đảng mới ra đời (2-1930), cơ sở còn mỏng, thiếu kinh nghiệm lãnh đạo, thêm điều kiện bí mật; nhiều cán bộ bị bắt (Trần Phú bị bắt tháng 4-1931).\nNhân dân vẫn ủng hộ mạnh mẽ (phong trào lan khắp nước), Đảng đã có Cương lĩnh và Luận cương; Nhật Bản chưa đàn áp ở Việt Nam thời kì này (1940 mới vào Đông Dương).\nPhong trào dù thất bại vẫn để lại nhiều bài học quý."
  },
  {
    "id": "hist12_w11_q9",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Vì sao phong trào cách mạng 1930 - 1931 được coi là “cuộc tập dượt đầu tiên” của Đảng và quần chúng cho Cách mạng tháng Tám 1945?",
    "options": [
      "Vì phong trào khẳng định đường lối đúng đắn, đưa lại bài học về liên minh công nông, xây dựng chính quyền, lực lượng cách mạng và rèn luyện cán bộ, quần chúng",
      "Vì phong trào đã đánh bại hoàn toàn thực dân Pháp",
      "Vì phong trào đã giành được chính quyền trên cả nước",
      "Vì phong trào do Mặt trận Việt Minh lãnh đạo"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến những kinh nghiệm quý báu về tổ chức, lực lượng mà phong trào để lại.",
    "explanation": "Phong trào 1930-1931 khẳng định đường lối cách mạng đúng đắn của Đảng, quyền lãnh đạo của giai cấp công nhân; khối liên minh công - nông được hình thành; quần chúng được rèn luyện, Đảng tích lũy kinh nghiệm về xây dựng chính quyền, xây dựng lực lượng, tuyên truyền, vận động; Quốc tế Cộng sản công nhận Đảng. Vì thế, đây là cuộc tập dượt đầu tiên cho Cách mạng tháng Tám.\nPhong trào không giành được chính quyền trên cả nước, không do Việt Minh (1941) lãnh đạo và cũng không đánh bại hoàn toàn Pháp."
  },
  {
    "id": "hist12_w11_q10",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Phong trào cách mạng 1930 - 1931 với đỉnh cao Xô viết Nghệ - Tĩnh",
    "question": "Một trong những bài học quan trọng nhất mà Đảng rút ra từ phong trào 1930 - 1931 là gì?",
    "options": [
      "Chỉ dựa vào viện trợ nước ngoài để chống Pháp",
      "Chỉ cần đấu tranh kinh tế là đủ giành thắng lợi",
      "Chỉ cần thương lượng với thực dân Pháp",
      "Phải xây dựng khối liên minh công nông vững chắc, phát huy vai trò lãnh đạo của Đảng và sức mạnh quần chúng"
    ],
    "correctIndex": 3,
    "hint": "Lực lượng chủ yếu của phong trào 1930-1931 là công nhân và nông dân.",
    "explanation": "Phong trào 1930-1931 cho thấy công nhân và nông dân là lực lượng chủ yếu, nên Đảng rút bài học xây dựng khối liên minh công - nông, nâng cao vai trò lãnh đạo, sức mạnh của quần chúng; đồng thời cần sáng tạo hình thức tổ chức và đấu tranh, chuẩn bị lực lượng chính trị và vũ trang.\nChỉ đấu tranh kinh tế không đủ giành độc lập; chỉ dựa vào nước ngoài trái với nguyên tắc độc lập tự chủ; thương lượng với thực dân chỉ dẫn tới cải lương, không đưa tới thắng lợi."
  },
  {
    "id": "hist12_w12_q1",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Đại hội VII của Quốc tế Cộng sản (7-1935) có chủ trương quan trọng nào?",
    "options": [
      "Phát động cách mạng vô sản ở tất cả các nước",
      "Chống chủ nghĩa đế quốc bằng đấu tranh vũ trang ở thuộc địa",
      "Thành lập Mặt trận nhân dân rộng rãi chống chủ nghĩa phát xít và nguy cơ chiến tranh",
      "Giải thể Quốc tế Cộng sản"
    ],
    "correctIndex": 2,
    "hint": "Lúc này chủ nghĩa phát xít lên cầm quyền ở Đức, Ý và Nhật.",
    "explanation": "Đại hội VII Quốc tế Cộng sản họp ở Mátxcơva (25-7 đến 20-8-1935) xác định kẻ thù trước mắt của nhân dân thế giới là chủ nghĩa phát xít, chủ trương thành lập Mặt trận nhân dân rộng rãi chống phát xít và chiến tranh, đòi dân sinh dân chủ. Đây là cơ sở để Đảng Cộng sản Đông Dương điều chỉnh chiến lược 1936-1939.\nQuốc tế Cộng sản chỉ giải thể năm 1943; Đại hội không chủ trương phát động cách mạng vô sản đồng loạt như trước."
  },
  {
    "id": "hist12_w12_q2",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Việc Mặt trận nhân dân lên cầm quyền ở Pháp (6-1936) đã tác động như thế nào tới Đông Dương?",
    "options": [
      "Chấm dứt hoàn toàn chế độ thuộc địa ở Đông Dương",
      "Pháp tăng cường khủng bố các hoạt động cách mạng",
      "Chính phủ Pháp nới lỏng chính sách ở thuộc địa: ân xá tù chính trị, cho phép một số quyền tự do báo chí, lập hội",
      "Trao trả độc lập cho Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Mặt trận nhân dân Pháp gồm đảng Cộng sản, đảng Xã hội và đảng Cấp tiến.",
    "explanation": "Tháng 6-1936, Mặt trận nhân dân do Lêông Blum đứng đầu lên cầm quyền ở Pháp, ban hành một số cải cách tiến bộ ở thuộc địa: thả một phần tù chính trị, nới lỏng báo chí, cho phép lập hội và hoạt động hợp pháp trong chừng mực nhất định. Nhờ vậy Đảng ta có điều kiện tổ chức đấu tranh công khai và nửa công khai.\nChế độ thuộc địa vẫn tồn tại; Việt Nam chưa được trao trả độc lập; chính sách khủng bố không phải xu hướng chủ đạo giai đoạn này."
  },
  {
    "id": "hist12_w12_q3",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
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
    "id": "hist12_w12_q4",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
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
    "id": "hist12_w12_q5",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Phương pháp đấu tranh đặc trưng của Đảng trong phong trào dân chủ 1936 - 1939 là gì?",
    "options": [
      "Kết hợp hình thức công khai, nửa công khai với bí mật, hợp pháp với bất hợp pháp",
      "Chỉ đấu tranh vũ trang",
      "Chỉ đấu tranh trong nghị trường",
      "Chỉ hoạt động bí mật hoàn toàn"
    ],
    "correctIndex": 0,
    "hint": "Đảng tận dụng điều kiện nới lỏng của chính sách Pháp để mở rộng quần chúng.",
    "explanation": "Trong phong trào dân chủ 1936-1939, Đảng chủ trương kết hợp các hình thức đấu tranh công khai, nửa công khai và bí mật, hợp pháp và bất hợp pháp: lập các hội ái hữu, hội tế, hội học nghề; xuất bản báo chí công khai (Tin tức, Dân chúng, Lao động, Tiền phong); đấu tranh nghị trường (Viện dân biểu); tổ chức mít tinh, biểu tình, đón phái viên.\nPhương án chỉ bí mật, chỉ vũ trang hay chỉ nghị trường đều phiến diện, không phản ánh đúng chủ trương."
  },
  {
    "id": "hist12_w12_q6",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Phong trào Đông Dương Đại hội (1936) nhằm mục đích gì?",
    "options": [
      "Chuẩn bị khởi nghĩa vũ trang",
      "Thu thập nguyện vọng của nhân dân, tiến tới triệu tập Đông Dương Đại hội, gửi yêu sách đến Chính phủ Pháp",
      "Tổ chức bầu cử Quốc hội",
      "Thành lập Mặt trận Việt Minh"
    ],
    "correctIndex": 1,
    "hint": "Phong trào diễn ra khi Pháp cử phái đoàn điều tra sang Đông Dương.",
    "explanation": "Giữa năm 1936, Đảng phát động phong trào Đông Dương Đại hội: lập các ủy ban hành động, thu thập nguyện vọng của nhân dân để gửi tới phái đoàn Chính phủ Pháp sang điều tra, tiến tới triệu tập Đông Dương Đại hội. Phong trào lan rộng, đánh dấu bước phát triển của đấu tranh công khai hợp pháp, dù bị chính quyền Pháp cấm.\nChưa phải khởi nghĩa vũ trang; Mặt trận Việt Minh thành lập năm 1941; bầu cử Quốc hội diễn ra ngày 6-1-1946."
  },
  {
    "id": "hist12_w12_q7",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Tác phẩm “Vấn đề dân cày” (1937 - 1938) của Qua Ninh và Vân Đình là của các tác giả nào, được viết trong hoạt động nào?",
    "options": [
      "Trường Chinh và Võ Nguyên Giáp; viết trên báo chí công khai để tuyên truyền đường lối của Đảng về vấn đề ruộng đất",
      "Hồ Chí Minh và Phạm Văn Đồng; viết trong chiến dịch Điện Biên Phủ",
      "Phan Bội Châu và Phan Châu Trinh; viết trong thời kì Duy Tân",
      "Nguyễn Ái Quốc và Trần Phú; viết ở nước ngoài"
    ],
    "correctIndex": 0,
    "hint": "Hai tác giả dùng bút danh khi viết sách.",
    "explanation": "“Vấn đề dân cày” là cuốn sách của Qua Ninh (Trường Chinh) và Vân Đình (Võ Nguyên Giáp) xuất bản năm 1938, trình bày tình cảnh nông dân và đường lối của Đảng về vấn đề ruộng đất trong thời kì Mặt trận dân chủ. Các tác giả còn viết nhiều bài trên báo Tin tức, Dân chúng, Tiền phong.\nPhan Bội Châu, Phan Châu Trinh là các nhà yêu nước đầu thế kỉ XX; Nguyễn Ái Quốc và Trần Phú viết văn kiện khác; thời Điện Biên Phủ không liên quan đến tác phẩm này."
  },
  {
    "id": "hist12_w12_q8",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Cuộc mít tinh ngày 1-5-1938 ở Hà Nội thể hiện điều gì về sức mạnh của phong trào dân chủ?",
    "options": [
      "Sự thay đổi chủ trương của Đảng sang khởi nghĩa vũ trang",
      "Khả năng tập hợp đông đảo quần chúng của Đảng và Mặt trận Dân chủ Đông Dương trong điều kiện đấu tranh công khai",
      "Cuộc đấu tranh đã đánh bại hoàn toàn thực dân Pháp",
      "Sự thất bại của đấu tranh công khai"
    ],
    "correctIndex": 1,
    "hint": "Cuộc mít tinh thu hút hàng vạn người ở Quảng trường Nhà Đấu Xảo.",
    "explanation": "Ngày 1-5-1938, hơn hai vạn người dự mít tinh ở Hà Nội đòi tự do, dân sinh, dân chủ, hòa bình, thể hiện sức mạnh của Mặt trận Dân chủ Đông Dương và khả năng tập hợp quần chúng của Đảng bằng đấu tranh công khai, hợp pháp.\nĐây không phải thất bại; thời điểm này Đảng chưa chuyển sang khởi nghĩa vũ trang (phải đến Hội nghị Trung ương 6, 11-1939); cuộc đấu tranh cũng không thể đánh bại hoàn toàn Pháp, mà chỉ buộc chúng phải nhượng bộ một số yêu sách."
  },
  {
    "id": "hist12_w12_q9",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Điểm khác biệt cơ bản giữa phong trào cách mạng 1930 - 1931 và phong trào dân chủ 1936 - 1939 là gì?",
    "options": [
      "Phong trào 1930-1931 chủ yếu do công - nông, đấu tranh bí mật, bạo lực với khẩu hiệu độc lập - ruộng đất; phong trào 1936-1939 tập hợp rộng rãi, đấu tranh công khai, đòi tự do dân chủ, cơm áo, hòa bình",
      "Cả hai đều chủ yếu đấu tranh nghị trường",
      "Cả hai phong trào đều do Mặt trận Việt Minh lãnh đạo",
      "Phong trào 1936-1939 có mục tiêu giành chính quyền ngay lập tức"
    ],
    "correctIndex": 0,
    "hint": "Hãy so sánh về mục tiêu, lực lượng và hình thức đấu tranh.",
    "explanation": "1930-1931: mục tiêu độc lập dân tộc, ruộng đất cho dân cày; lực lượng chủ yếu công - nông; hình thức đấu tranh bí mật, bất hợp pháp, bạo lực (biểu tình, đấu tranh vũ trang tự vệ, Xô viết).\n1936-1939: mục tiêu trước mắt đòi tự do dân sinh, dân chủ, cơm áo, hòa bình; lực lượng rộng rãi (công nhân, nông dân, tiểu tư sản, tư sản dân tộc, cả một số địa chủ yêu nước); hình thức công khai, nửa công khai, hợp pháp.\nViệt Minh ra đời 1941; đấu tranh nghị trường chỉ là một hình thức; giành chính quyền ngay là mục tiêu của 1945."
  },
  {
    "id": "hist12_w12_q10",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Phong trào dân chủ 1936 - 1939: Đấu tranh công khai và tập hợp quần chúng",
    "question": "Ý nghĩa quan trọng nhất của phong trào dân chủ 1936 - 1939 đối với cách mạng Việt Nam là gì?",
    "options": [
      "Là cuộc tập dượt lần thứ hai, rèn luyện đội ngũ cán bộ, tổ chức quần chúng, chuẩn bị lực lượng chính trị cho Cách mạng tháng Tám",
      "Xóa bỏ hoàn toàn chế độ phong kiến",
      "Thành lập chính phủ cách mạng lâm thời",
      "Giành được độc lập hoàn toàn"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ khái niệm “tổng diễn tập” cho Cách mạng tháng Tám.",
    "explanation": "Phong trào dân chủ 1936-1939 là cuộc tập dượt lần thứ hai: Đảng trưởng thành về chính trị, tổ chức, kinh nghiệm công tác quần chúng; hàng triệu quần chúng được giác ngộ, tổ chức; tư tưởng dân chủ, chủ nghĩa Mác - Lênin được truyền bá rộng rãi; khối đoàn kết toàn dân được hình thành, chuẩn bị lực lượng cho Cách mạng tháng Tám.\nPhong trào không giành độc lập hoàn toàn, không thành lập chính phủ lâm thời (1945 mới có chính phủ lâm thời) và không xóa bỏ phong kiến."
  },
  {
    "id": "hist12_w13_q1",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Hội nghị Ban Chấp hành Trung ương Đảng (6 đến 8-11-1939) họp ở Bà Điểm (Hóc Môn, Gia Định) có bước chuyển hướng chỉ đạo chiến lược nào?",
    "options": [
      "Tập trung chống phát xít Nhật và phát xít Đức",
      "Phát động ngay Tổng khởi nghĩa giành chính quyền trong cả nước",
      "Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tạm gác khẩu hiệu cách mạng ruộng đất, lập Mặt trận dân tộc thống nhất phản đế Đông Dương",
      "Chuyển sang đấu tranh đòi tự do dân chủ, cơm áo và hòa bình"
    ],
    "correctIndex": 2,
    "hint": "Chiến tranh thế giới thứ hai bùng nổ tháng 9-1939, Pháp thi hành chính sách thời chiến, đàn áp Đảng.",
    "explanation": "Chiến tranh thế giới thứ hai bùng nổ (9-1939), thực dân Pháp thi hành chính sách thời chiến, đàn áp các lực lượng tiến bộ. Hội nghị Trung ương 6 (11-1939) chủ trương: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất, thay bằng chủ trương tịch thu ruộng đất của bọn đế quốc và địa chủ phản bội quyền lợi dân tộc; thành lập Mặt trận dân tộc thống nhất phản đế Đông Dương; chuyển từ đấu tranh đòi dân sinh dân chủ sang đánh đổ chính quyền đế quốc và tay sai.\nTổng khởi nghĩa chỉ được tiến hành sau tháng 8-1945; chống Nhật là chủ trương từ Hội nghị Trung ương 8."
  },
  {
    "id": "hist12_w13_q2",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Khởi nghĩa Bắc Sơn (27-9-1940) nổ ra trong hoàn cảnh nào?",
    "options": [
      "Quân Anh vào giải giáp quân Nhật",
      "Quân Nhật đảo chính Pháp ở Đông Dương",
      "Quân Pháp bị thất bại ở Điện Biên Phủ",
      "Quân Nhật tiến vào Lạng Sơn, quân Pháp đầu hàng và tháo chạy qua Bắc Sơn, nhân dân nổi dậy giành chính quyền"
    ],
    "correctIndex": 3,
    "hint": "Sự kiện diễn ra sau khi Nhật vào Đông Dương tháng 9-1940.",
    "explanation": "Ngày 22-9-1940, Nhật tấn công Lạng Sơn, quân Pháp đầu hàng và rút chạy qua châu Bắc Sơn. Đảng bộ địa phương lãnh đạo nhân dân nổi dậy, tước vũ khí quân Pháp, giải tán chính quyền địch, thành lập chính quyền cách mạng, thành lập Đội du kích Bắc Sơn. Sau đó khởi nghĩa bị Pháp đàn áp, nhưng lực lượng được bảo toàn và phát triển.\nNhật đảo chính Pháp ngày 9-3-1945; Điện Biên Phủ là năm 1954; quân Anh vào Nam Việt Nam tháng 9-1945."
  },
  {
    "id": "hist12_w13_q3",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Cuộc khởi nghĩa Nam Kỳ (23-11-1940) có điểm gì đặc biệt?",
    "options": [
      "Nổ ra khi Nhật đảo chính Pháp",
      "Diễn ra ở Bắc Sơn, Lạng Sơn",
      "Do Mặt trận Việt Minh lãnh đạo",
      "Lá cờ đỏ sao vàng lần đầu tiên xuất hiện trong cuộc khởi nghĩa"
    ],
    "correctIndex": 3,
    "hint": "Lá cờ này sau trở thành quốc kì của nước Việt Nam.",
    "explanation": "Ngày 23-11-1940, khởi nghĩa Nam Kỳ nổ ra ở nhiều tỉnh Nam Kỳ (Mỹ Tho, Sa Đéc, Cần Thơ, Gia Định…), thành lập chính quyền cách mạng ở một số nơi, lá cờ đỏ sao vàng lần đầu tiên xuất hiện. Khởi nghĩa bị Pháp đàn áp khốc liệt, nhiều cán bộ như Nguyễn Văn Cừ, Võ Văn Tần bị bắt và hi sinh.\nViệt Minh chưa ra đời (5-1941); khởi nghĩa Bắc Sơn là tháng 9-1940; Nhật đảo chính Pháp là tháng 3-1945."
  },
  {
    "id": "hist12_w13_q4",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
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
    "id": "hist12_w13_q5",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng Việt Nam vào thời gian, địa điểm nào?",
    "options": [
      "Ngày 3-2-1930, về Hương Cảng",
      "Ngày 28-1-1941, qua cột mốc 108 biên giới Việt - Trung, về Pác Bó (Cao Bằng)",
      "Ngày 19-8-1945, về Hà Nội",
      "Ngày 11-11-1924, về Quảng Châu"
    ],
    "correctIndex": 1,
    "hint": "Sau hơn 30 năm bôn ba hải ngoại, Người trở về đất nước tại vùng biên giới Cao Bằng.",
    "explanation": "Ngày 28-1-1941, sau hơn 30 năm hoạt động ở nước ngoài, Nguyễn Ái Quốc về nước qua cột mốc 108 (nay là mốc 675) biên giới Việt - Trung ở Cao Bằng, về Pác Bó (Hà Quảng) xây dựng căn cứ địa cách mạng, tiếp đó triệu tập Hội nghị Trung ương 8 (5-1941).\n- 11-11-1924: Người đến Quảng Châu (Trung Quốc).\n- 3-2-1930: ngày thành lập Đảng.\n- 19-8-1945: khởi nghĩa giành chính quyền ở Hà Nội; thời gian đó Người ở Tân Trào."
  },
  {
    "id": "hist12_w13_q6",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Nội dung nổi bật nhất của Hội nghị Trung ương 8 (10 đến 19-5-1941) do Nguyễn Ái Quốc chủ trì ở Pác Bó (Cao Bằng) là gì?",
    "options": [
      "Chuyển sang khởi nghĩa vũ trang giành chính quyền ngay",
      "Xác định cách mạng ruộng đất là nhiệm vụ trung tâm",
      "Chủ trương đấu tranh đòi tự do dân chủ, cơm áo, hòa bình",
      "Giải phóng dân tộc là nhiệm vụ hàng đầu; thành lập Mặt trận Việt Minh; chuẩn bị khởi nghĩa vũ trang"
    ],
    "correctIndex": 3,
    "hint": "Hội nghị khắc phục hạn chế của Luận cương 10-1930 về vấn đề dân tộc và giai cấp.",
    "explanation": "Hội nghị Trung ương 8 xác định mâu thuẫn chủ yếu là giữa dân tộc Việt Nam với đế quốc phát xít Pháp - Nhật, nên giải phóng dân tộc là nhiệm vụ hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất (chỉ tịch thu ruộng đất của đế quốc và Việt gian, giảm tô, giảm tức); thành lập Mặt trận Việt Minh; chủ trương thành lập nước Việt Nam Dân chủ Cộng hòa sau khởi nghĩa; coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm.\nCác phương án còn lại là nội dung của giai đoạn 1936-1939 hoặc của Luận cương 10-1930."
  },
  {
    "id": "hist12_w13_q7",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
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
    "id": "hist12_w13_q8",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Vì sao Hội nghị Trung ương 8 (1941) chủ trương tạm gác khẩu hiệu cách mạng ruộng đất?",
    "options": [
      "Để đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và tập hợp rộng rãi mọi lực lượng yêu nước, kể cả một bộ phận địa chủ",
      "Vì nông dân đã có đủ ruộng đất",
      "Vì Đảng từ bỏ mục tiêu giải phóng nông dân",
      "Vì thực dân Pháp đã chia ruộng cho nông dân"
    ],
    "correctIndex": 0,
    "hint": "Mâu thuẫn chủ yếu lúc này là giữa dân tộc Việt Nam với phát xít Pháp - Nhật.",
    "explanation": "Trong hoàn cảnh Pháp - Nhật cùng thống trị, mâu thuẫn dân tộc trở thành chủ yếu. Để tập hợp rộng rãi lực lượng yêu nước, kể cả địa chủ vừa và nhỏ, tư sản dân tộc, Đảng chỉ chủ trương tịch thu ruộng đất của đế quốc và Việt gian chia cho dân cày nghèo, giảm tô, giảm tức; tạm gác khẩu hiệu “đánh đổ địa chủ, chia ruộng đất cho dân cày”.\nNông dân chưa có đủ ruộng đất, Đảng không từ bỏ mục tiêu ruộng đất mà chỉ điều chỉnh, và Pháp không chia ruộng cho nông dân.\nĐây là sự điều chỉnh chiến lược khắc phục hạn chế của Luận cương 10-1930."
  },
  {
    "id": "hist12_w13_q9",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
    "question": "Đội Việt Nam tuyên truyền giải phóng quân được thành lập ngày 22-12-1944 có nhiệm vụ và đặc điểm gì?",
    "options": [
      "Gồm 1.000 chiến sĩ, do Hồ Chí Minh chỉ huy",
      "Là lực lượng vũ trang của Mặt trận Việt Minh ở Nam Kỳ",
      "Gồm 34 chiến sĩ, do Võ Nguyên Giáp chỉ huy, đặt nền móng cho Quân đội nhân dân Việt Nam",
      "Được thành lập sau khi giành chính quyền ở Hà Nội"
    ],
    "correctIndex": 2,
    "hint": "Đội thành lập ở khu rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng).",
    "explanation": "Ngày 22-12-1944, theo chỉ thị của Hồ Chí Minh, Đội Việt Nam tuyên truyền giải phóng quân thành lập ở rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng) gồm 34 người do Võ Nguyên Giáp chỉ huy; phương châm: “chính trị trọng hơn quân sự, tuyên truyền trọng hơn chiến đấu”. Đây là tiền thân của Quân đội nhân dân Việt Nam.\nĐội không phải lực lượng 1.000 người; không hoạt động ở Nam Kỳ; được thành lập trước Cách mạng tháng Tám chứ không sau."
  },
  {
    "id": "hist12_w13_q10",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Phong trào giải phóng dân tộc 1939 - 1945 và thành lập Mặt trận Việt Minh",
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
    "id": "hist12_w14_q1",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Sự kiện quốc tế nào tạo thời cơ “ngàn năm có một” cho Tổng khởi nghĩa tháng Tám 1945 ở Việt Nam?",
    "options": [
      "Mỹ ném bom nguyên tử xuống Hirôsima",
      "Hội nghị Ianta kết thúc",
      "Đức đầu hàng Đồng minh (8-5-1945)",
      "Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện (15-8-1945)"
    ],
    "correctIndex": 3,
    "hint": "Sau sự kiện này quân Nhật ở Đông Dương mất tinh thần, chính quyền tay sai rệu rã.",
    "explanation": "Ngày 15-8-1945, Nhật hoàng tuyên bố đầu hàng Đồng minh không điều kiện. Quân Nhật ở Đông Dương rệu rã, chính quyền Trần Trọng Kim hoang mang, quân Đồng minh chưa vào Việt Nam: đó là thời cơ “ngàn năm có một” để nhân dân ta giành chính quyền.\nĐức đầu hàng 8-5-1945 chưa ảnh hưởng trực tiếp đến Đông Dương; Hội nghị Ianta kết thúc 11-2-1945; Mỹ ném bom nguyên tử xuống Hirôsima ngày 6-8-1945 góp phần thúc ép Nhật nhưng chưa tạo ngay thời cơ ở Việt Nam."
  },
  {
    "id": "hist12_w14_q2",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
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
    "id": "hist12_w14_q3",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Đại hội Quốc dân Tân Trào (16 đến 17-8-1945) có quyết định quan trọng nào?",
    "options": [
      "Tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh và cử Ủy ban Dân tộc giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch",
      "Tuyên bố độc lập và thành lập nhà nước",
      "Quyết định thành lập Mặt trận Việt Minh",
      "Cử Quốc hội đầu tiên"
    ],
    "correctIndex": 0,
    "hint": "Đại hội này cử ra cơ quan được coi là Chính phủ lâm thời.",
    "explanation": "Đại hội Quốc dân (16 đến 17-8-1945) họp ở Tân Trào gồm đại biểu các giới, các dân tộc, tôn giáo, đảng phái trong cả nước. Đại hội tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh, quy định quốc kì cờ đỏ sao vàng, quốc ca Tiến quân ca, cử Ủy ban Dân tộc giải phóng Việt Nam (tức Chính phủ lâm thời) do Hồ Chí Minh làm Chủ tịch.\nViệt Minh thành lập từ 1941; tuyên bố độc lập và thành lập nhà nước vào 2-9-1945; Quốc hội đầu tiên được bầu ngày 6-1-1946."
  },
  {
    "id": "hist12_w14_q4",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Cuộc khởi nghĩa giành chính quyền ở Hà Nội ngày 19-8-1945 có ý nghĩa như thế nào?",
    "options": [
      "Có ý nghĩa quyết định, cổ vũ nhân dân cả nước nổi dậy giành chính quyền",
      "Chỉ diễn ra ở nội thành mà không có lực lượng quần chúng",
      "Là cuộc khởi nghĩa đầu tiên của cả nước",
      "Đánh dấu thắng lợi hoàn toàn của Cách mạng tháng Tám"
    ],
    "correctIndex": 0,
    "hint": "Hà Nội là trung tâm chính trị của cả nước và là nơi đặt chính quyền bù nhìn.",
    "explanation": "Ngày 19-8-1945, hàng chục vạn nhân dân Hà Nội biểu tình, chiếm Phủ Khâm sai, Tòa thị chính, Sở Cảnh sát,… giành chính quyền. Thắng lợi ở thủ đô có ý nghĩa quyết định, cổ vũ nhân dân Huế (23-8), Sài Gòn (25-8) và các tỉnh nổi dậy, đến ngày 28-8-1945 cuộc Tổng khởi nghĩa về cơ bản thành công trong cả nước; ngày 30-8, vua Bảo Đại thoái vị.\nHà Nội không phải nơi nổ ra khởi nghĩa đầu tiên (nhiều nơi khởi nghĩa từng phần trước đó), và cuộc khởi nghĩa có sự tham gia đông đảo quần chúng."
  },
  {
    "id": "hist12_w14_q5",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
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
    "id": "hist12_w14_q6",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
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
    "id": "hist12_w14_q7",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Trong phần mở đầu Tuyên ngôn Độc lập (2-9-1945), Chủ tịch Hồ Chí Minh dẫn lại những văn kiện nào để làm cơ sở pháp lí?",
    "options": [
      "Tuyên ngôn của Quốc tế Cộng sản",
      "Hiến chương Liên hợp quốc và Tuyên ngôn Quốc tế Nhân quyền",
      "Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp",
      "Hiệp ước Vécxai và Hiệp ước Oasinhtơn"
    ],
    "correctIndex": 2,
    "hint": "Người dùng chính lời lẽ của các nước thực dân để làm cơ sở lí luận.",
    "explanation": "Phần mở đầu, Hồ Chí Minh trích Tuyên ngôn Độc lập của Mỹ (1776): “Tất cả mọi người sinh ra đều có quyền bình đẳng…” và Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp để khẳng định quyền con người, quyền dân tộc là chân lí không ai chối cãi được; từ đó suy rộng ra quyền tự do, độc lập của các dân tộc.\nHiến chương Liên hợp quốc (1945) và Tuyên ngôn Quốc tế Nhân quyền (1948) chưa tồn tại tại thời điểm viết Tuyên ngôn; hai hiệp ước kia không phải cơ sở pháp lí nêu trong văn kiện."
  },
  {
    "id": "hist12_w14_q8",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Nguyên nhân chủ quan quyết định nhất đến thắng lợi của Cách mạng tháng Tám 1945 là gì?",
    "options": [
      "Sự lãnh đạo sáng suốt của Đảng đứng đầu là Nguyễn Ái Quốc với đường lối đúng đắn và sự chuẩn bị chu đáo lâu dài",
      "Nhật Bản đầu hàng",
      "Sự giúp đỡ trực tiếp của quân Đồng minh",
      "Sự viện trợ của Liên Xô"
    ],
    "correctIndex": 0,
    "hint": "Hãy phân biệt nguyên nhân khách quan (hoàn cảnh quốc tế) và nguyên nhân chủ quan (lực lượng bên trong).",
    "explanation": "Nguyên nhân chủ quan quyết định thắng lợi là sự lãnh đạo của Đảng với đường lối giải phóng dân tộc đúng đắn, sự chuẩn bị chu đáo trong 15 năm (qua ba cuộc tập dượt 1930-1931, 1936-1939, 1939-1945), truyền thống yêu nước, tinh thần đoàn kết của nhân dân, Mặt trận Việt Minh.\nNhật đầu hàng là nguyên nhân khách quan tạo thời cơ. Quân Đồng minh chưa trực tiếp giúp ta giành chính quyền (họ vào để giải giáp Nhật), Liên Xô không viện trợ trực tiếp cho cuộc khởi nghĩa."
  },
  {
    "id": "hist12_w14_q9",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Ý nghĩa lịch sử quan trọng nhất của Cách mạng tháng Tám 1945 đối với dân tộc Việt Nam là gì?",
    "options": [
      "Phá tan xiềng xích thực dân gần 100 năm và chế độ phong kiến hàng nghìn năm, mở ra kỉ nguyên độc lập, tự do, nhân dân làm chủ vận mệnh đất nước",
      "Xóa bỏ hoàn toàn mọi tàn dư phong kiến",
      "Giải phóng hoàn toàn miền Nam",
      "Hoàn thành mọi nhiệm vụ cách mạng dân tộc dân chủ"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ tới sự kiện ra đời nước VNDCCH ngày 2-9-1945.",
    "explanation": "Cách mạng tháng Tám đã đập tan ách thống trị của thực dân Pháp gần một thế kỉ và phát xít Nhật, lật đổ chế độ quân chủ hàng nghìn năm, lập nên nước Việt Nam Dân chủ Cộng hòa; đưa dân tộc ta bước vào kỉ nguyên độc lập, tự do; đồng thời cổ vũ phong trào giải phóng dân tộc trên thế giới.\nTuy vậy, nhiệm vụ giải phóng dân tộc chưa hoàn thành (còn kháng chiến chống Pháp - Mỹ); miền Nam được giải phóng năm 1975; tàn dư phong kiến và nghèo nàn lạc hậu vẫn còn lâu dài."
  },
  {
    "id": "hist12_w14_q10",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Cách mạng tháng Tám năm 1945 và sự ra đời của nước VNDCCH",
    "question": "Bài học kinh nghiệm nào của Cách mạng tháng Tám vẫn còn giá trị trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
    "options": [
      "Kết hợp chuẩn bị lực lượng lâu dài với nắm bắt thời cơ, phát huy sức mạnh đại đoàn kết dân tộc dưới sự lãnh đạo của Đảng",
      "Chỉ dựa vào sự giúp đỡ của nước ngoài",
      "Chờ thời cơ mà không cần chuẩn bị",
      "Chỉ sử dụng đấu tranh vũ trang"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ tới ba cuộc tập dượt và Mặt trận Việt Minh.",
    "explanation": "Cách mạng tháng Tám thành công nhờ Đảng chuẩn bị lực lượng chính trị và vũ trang suốt 15 năm, xây dựng căn cứ địa, mặt trận Việt Minh; khi Nhật đầu hàng, Đảng nhanh chóng nắm bắt thời cơ phát động Tổng khởi nghĩa trước khi quân Đồng minh vào. Đó là bài học quý về chuẩn bị chu đáo, nắm thời cơ, xây dựng khối đại đoàn kết dân tộc.\nChỉ dựa vào nước ngoài là sai; chờ thời cơ mà không chuẩn bị không thể thắng; chỉ dùng vũ trang là phiến diện vì khởi nghĩa kết hợp lực lượng chính trị và vũ trang."
  },
  {
    "id": "hist12_w15_q1",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Sắp xếp các sự kiện sau theo thứ tự thời gian: (1) Học thuyết Truman; (2) Hội nghị Ianta; (3) Thành lập NATO; (4) Liên hợp quốc chính thức ra đời.",
    "options": [
      "(2), (4), (1), (3)",
      "(2), (1), (4), (3)",
      "(4), (2), (1), (3)",
      "(1), (2), (3), (4)"
    ],
    "correctIndex": 0,
    "hint": "Các mốc: 2-1945, 10-1945, 3-1947, 4-1949.",
    "explanation": "Hội nghị Ianta (4 đến 11-2-1945) → Liên hợp quốc chính thức ra đời (24-10-1945) → Học thuyết Truman (12-3-1947) → NATO thành lập (4-4-1949). Thứ tự đúng là (2), (4), (1), (3).\nLỗi thường gặp: đặt Học thuyết Truman trước Liên hợp quốc, hoặc đặt Liên hợp quốc trước Ianta (vì Hiến chương ký 26-6-1945 nhưng chính thức có hiệu lực 24-10-1945). Ianta là hội nghị quyết định việc thành lập Liên hợp quốc nên phải diễn ra trước."
  },
  {
    "id": "hist12_w15_q2",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Tổ chức Hiệp ước Vácsava (14-5-1955) được thành lập nhằm mục đích gì?",
    "options": [
      "Phối hợp lập trường của các nước Á - Phi",
      "Hợp tác kinh tế giữa Liên Xô và các nước Đông Âu",
      "Liên minh phòng thủ chính trị - quân sự của Liên Xô và các nước XHCN Đông Âu, đối trọng với NATO",
      "Thực hiện Kế hoạch Mácsan ở Đông Âu"
    ],
    "correctIndex": 2,
    "hint": "Tổ chức ra đời sau khi Tây Đức gia nhập NATO (1955).",
    "explanation": "Ngày 14-5-1955, Liên Xô và 7 nước Đông Âu (Anbani, Ba Lan, Bungari, CHDC Đức, Hunggari, Rumani, Tiệp Khắc) ký Hiệp ước Vácsava thành lập liên minh phòng thủ chính trị - quân sự, đối trọng với NATO, nhằm bảo vệ an ninh các nước XHCN.\nHợp tác kinh tế là chức năng của SEV (1949); Á - Phi hợp tác ở Hội nghị Băngđung (1955) và Phong trào Không liên kết (1961); Kế hoạch Mácsan là chương trình viện trợ Tây Âu của Mỹ."
  },
  {
    "id": "hist12_w15_q3",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Đặc trưng cơ bản của Chiến tranh lạnh là gì?",
    "options": [
      "Chỉ cạnh tranh về thể thao, văn hóa",
      "Hợp tác toàn diện giữa hai phe",
      "Đối đầu toàn diện giữa hai phe (chính trị, kinh tế, quân sự, tư tưởng) nhưng tránh xung đột trực tiếp giữa Mỹ và Liên Xô",
      "Chiến tranh trực tiếp giữa Mỹ và Liên Xô"
    ],
    "correctIndex": 2,
    "hint": "Chữ “lạnh” hàm ý không có chiến tranh nổ súng trực tiếp giữa hai siêu cường.",
    "explanation": "Chiến tranh lạnh là chính sách thù địch của Mỹ và các nước đế quốc chống Liên Xô và các nước XHCN: chạy đua vũ trang, thành lập các khối quân sự, đối đầu về chính trị, kinh tế, tư tưởng, ủng hộ các bên trong chiến tranh cục bộ (Triều Tiên, Việt Nam), nhưng tránh xung đột quân sự trực tiếp Xô - Mỹ.\nNếu có chiến tranh trực tiếp thì đã là chiến tranh thế giới. Hai phe không hợp tác toàn diện và cuộc đối đầu không chỉ dừng ở thể thao, văn hóa."
  },
  {
    "id": "hist12_w15_q4",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Sắp xếp các mốc hội nhập quốc tế của Việt Nam theo thứ tự thời gian: (1) Gia nhập WTO; (2) Gia nhập ASEAN; (3) Gia nhập Liên hợp quốc; (4) Thiết lập quan hệ ngoại giao với Mỹ.",
    "options": [
      "(3), (4), (2), (1)",
      "(3), (2), (4), (1)",
      "(2), (3), (4), (1)",
      "(4), (3), (2), (1)"
    ],
    "correctIndex": 0,
    "hint": "1977, 12-7-1995, 28-7-1995, 11-1-2007.",
    "explanation": "Việt Nam gia nhập Liên hợp quốc ngày 20-9-1977 → thiết lập quan hệ ngoại giao với Mỹ ngày 12-7-1995 → gia nhập ASEAN ngày 28-7-1995 → gia nhập WTO ngày 11-1-2007. Do đó thứ tự đúng là (3), (4), (2), (1).\nLưu ý: Mỹ - Việt Nam thiết lập quan hệ ngoại giao trước khi Việt Nam gia nhập ASEAN chỉ 16 ngày; nhiều học sinh nhầm thứ tự này. Mỗi mốc đều phản ánh chủ trương đa phương hóa, đa dạng hóa quan hệ đối ngoại."
  },
  {
    "id": "hist12_w15_q5",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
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
    "id": "hist12_w15_q6",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Điểm khác biệt trong chủ trương của Đảng giai đoạn 1939 - 1945 so với 1936 - 1939 là gì?",
    "options": [
      "Tập trung đấu tranh nghị trường",
      "Chuyển sang xây dựng chủ nghĩa xã hội",
      "Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, chuyển từ đấu tranh đòi dân sinh dân chủ sang chuẩn bị đánh đổ chính quyền đế quốc, tay sai",
      "Chủ trương đòi cải cách trong khuôn khổ thuộc địa"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý tới hoàn cảnh Chiến tranh thế giới thứ hai và Nhật vào Đông Dương.",
    "explanation": "1936-1939: Đảng đòi tự do dân chủ, cơm áo, hòa bình, hoạt động công khai, hợp pháp, thành lập Mặt trận Dân chủ Đông Dương. Từ 11-1939 đến 5-1941: đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, tạm gác cách mạng ruộng đất, thành lập Việt Minh, chuẩn bị khởi nghĩa vũ trang để giành chính quyền.\nĐấu tranh nghị trường và đòi cải cách là đặc điểm của 1936-1939; xây dựng chủ nghĩa xã hội chưa phải nhiệm vụ lúc này."
  },
  {
    "id": "hist12_w15_q7",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Hội nghị Trung ương 8 (5-1941) khắc phục hạn chế của Luận cương chính trị 10-1930 ở điểm nào?",
    "options": [
      "Không còn nêu vai trò lãnh đạo của Đảng",
      "Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và tập hợp rộng rãi mọi lực lượng yêu nước trong Mặt trận Việt Minh",
      "Chủ trương làm cách mạng xã hội chủ nghĩa ngay",
      "Không coi trọng lực lượng công - nông"
    ],
    "correctIndex": 1,
    "hint": "Luận cương 1930 chưa đặt nhiệm vụ dân tộc lên hàng đầu và chưa tập hợp rộng rãi các giai tầng.",
    "explanation": "Luận cương 10-1930 hạn chế ở chỗ chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, đặt nặng đấu tranh giai cấp và ruộng đất, chưa tập hợp rộng rãi lực lượng. Hội nghị Trung ương 8 (5-1941) khắc phục: giải phóng dân tộc là nhiệm vụ hàng đầu, lập Việt Minh tập hợp mọi lực lượng yêu nước kể cả một bộ phận địa chủ, tư sản dân tộc.\nVai trò lãnh đạo của Đảng vẫn được khẳng định; công nông vẫn là lực lượng nòng cốt; không chủ trương làm cách mạng XHCN ngay."
  },
  {
    "id": "hist12_w15_q8",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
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
    "id": "hist12_w15_q9",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Nhận định “Cách mạng tháng Tám là kết quả của quá trình chuẩn bị lâu dài của Đảng” được chứng minh rõ nhất bằng căn cứ nào?",
    "options": [
      "Việc Nhật đầu hàng Đồng minh",
      "Ba cuộc tập dượt (1930-1931, 1936-1939, 1939-1945), Mặt trận Việt Minh, lực lượng vũ trang và căn cứ địa cách mạng",
      "Việc thực dân Pháp tự rút khỏi Đông Dương",
      "Sự giúp đỡ của quân Đồng minh"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn căn cứ thuộc về lực lượng bên trong của cách mạng Việt Nam.",
    "explanation": "Ba cao trào cách mạng liên tiếp đã rèn luyện lực lượng chính trị quần chúng; Mặt trận Việt Minh (1941) tập hợp mọi lực lượng yêu nước; lực lượng vũ trang (Đội Việt Nam tuyên truyền giải phóng quân 1944, Cứu quốc quân…) và căn cứ địa Cao Bằng, Bắc Sơn - Võ Nhai, Khu giải phóng Việt Bắc được xây dựng. Tất cả chứng minh sự chuẩn bị chu đáo trong khoảng 15 năm (1930-1945).\nNhật đầu hàng là điều kiện khách quan; quân Đồng minh không giúp ta giành chính quyền; Pháp không tự rút khỏi Đông Dương."
  },
  {
    "id": "hist12_w15_q10",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Lịch Sử 12",
    "question": "Cặp sự kiện - thời gian nào sau đây KHÔNG chính xác?",
    "options": [
      "Việt Nam gia nhập ASEAN - 28-7-1995",
      "Khởi nghĩa Bắc Sơn - 23-11-1940",
      "Bức tường Béc-lin bị phá bỏ - 9-11-1989",
      "Hiến chương Liên hợp quốc có hiệu lực - 24-10-1945"
    ],
    "correctIndex": 1,
    "hint": "Hãy đối chiếu ngày 23-11-1940 với cuộc khởi nghĩa ở Nam Kỳ.",
    "explanation": "Khởi nghĩa Bắc Sơn nổ ra ngày 27-9-1940; ngày 23-11-1940 là ngày nổ ra khởi nghĩa Nam Kỳ, nên cặp thứ nhất không chính xác.\nCác cặp còn lại đều đúng: Hiến chương Liên hợp quốc có hiệu lực 24-10-1945; Bức tường Béc-lin bị phá bỏ 9-11-1989; Việt Nam gia nhập ASEAN 28-7-1995.\nMẹo nhớ: hai khởi nghĩa 1940: Bắc Sơn (9/1940, miền Bắc) và Nam Kỳ (11/1940, miền Nam)."
  },
  {
    "id": "hist12_w16_q1",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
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
    "id": "hist12_w16_q2",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Quân Trung Hoa Dân quốc vào miền Bắc Việt Nam (9-1945) với nhiệm vụ chính thức và âm mưu thực sự là gì?",
    "options": [
      "Nhiệm vụ giải giáp quân Nhật; âm mưu cùng bọn tay sai lật đổ chính quyền cách mạng, lập chính phủ thân Trung Hoa Dân quốc",
      "Nhiệm vụ bảo vệ chính quyền cách mạng; âm mưu chiếm Hà Nội",
      "Nhiệm vụ viện trợ Việt Nam; âm mưu giúp Pháp trở lại",
      "Nhiệm vụ buôn bán; âm mưu kiểm soát tiền tệ"
    ],
    "correctIndex": 0,
    "hint": "Quân Tưởng đi theo thỏa thuận của Đồng minh (Pốtxđam), dựa vào Việt Quốc, Việt Cách.",
    "explanation": "Theo thỏa thuận của Đồng minh, khoảng 20 vạn quân Trung Hoa Dân quốc vào miền Bắc (từ vĩ tuyến 16 trở ra) giải giáp quân Nhật. Nhưng chúng còn có âm mưu “Hoa quân nhập Việt”, cùng các tổ chức phản động Việt Quốc, Việt Cách lật đổ chính quyền cách mạng, lập chính phủ tay sai. Chúng còn phá hoại kinh tế (tung tiền Quan kim, Quốc tệ), cướp bóc nhân dân.\nChúng không viện trợ cho Việt Nam hay giúp Pháp trở lại (thực tế sau đó thỏa thuận với Pháp trong Hiệp ước Hoa - Pháp 28-2-1946)."
  },
  {
    "id": "hist12_w16_q3",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Biện pháp nào được Chính phủ phát động tháng 9-1945 để giải quyết khó khăn về tài chính?",
    "options": [
      "Tuần lễ vàng và Quỹ độc lập",
      "Tăng thuế thân",
      "Vay tiền của nước ngoài",
      "Phát hành công trái quốc gia"
    ],
    "correctIndex": 0,
    "hint": "Nhân dân tự nguyện quyên góp vàng bạc, tiền để ủng hộ chính quyền.",
    "explanation": "Để giải quyết khó khăn tài chính, Chính phủ phát động “Quỹ độc lập” (4-9-1945) và “Tuần lễ vàng” (17 đến 24-9-1945), nhân dân tự nguyện ủng hộ vàng, bạc, tiền; số vàng thu được hàng trăm kilôgam. Sau đó phát hành tiền Việt Nam (23-11-1946) và công phiếu kháng chiến.\nChính phủ không tăng thuế thân (đã xóa bỏ thuế thân, thuế chợ, thuế đò), cũng chưa vay nước ngoài. Biện pháp này thể hiện tinh thần đoàn kết, “nhường cơm sẻ áo”."
  },
  {
    "id": "hist12_w16_q4",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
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
    "id": "hist12_w16_q5",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Cuộc Tổng tuyển cử bầu Quốc hội đầu tiên (6-1-1946) có ý nghĩa như thế nào?",
    "options": [
      "Là cuộc bầu cử của riêng một giai cấp",
      "Đánh dấu việc thành lập Đảng Cộng sản",
      "Thể hiện ý chí đoàn kết, quyền làm chủ của nhân dân và giúp chính quyền cách mạng có cơ sở pháp lí vững chắc trong nước và quốc tế",
      "Chỉ diễn ra ở miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Cuộc bầu cử diễn ra trong điều kiện đất nước còn nhiều khó khăn, kể cả chiến sự ở Nam Bộ.",
    "explanation": "Ngày 6-1-1946, cử tri cả nước (cả nam lẫn nữ từ 18 tuổi trở lên) đi bỏ phiếu bầu Quốc hội đầu tiên. Cuộc Tổng tuyển cử thể hiện quyền làm chủ của nhân dân, tạo cơ sở pháp lí vững chắc cho chính quyền cách mạng, củng cố khối đoàn kết toàn dân và nâng cao uy tín của Việt Nam trên trường quốc tế.\nCuộc bầu cử diễn ra trong toàn quốc, không chỉ một giai cấp, kể cả ở Nam Bộ dù đang chiến tranh. Đảng Cộng sản thành lập năm 1930."
  },
  {
    "id": "hist12_w16_q6",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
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
    "id": "hist12_w16_q7",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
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
    "id": "hist12_w16_q8",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Nội dung chính của Hiệp định Sơ bộ (6-3-1946) giữa Chính phủ Việt Nam và Pháp là gì?",
    "options": [
      "Việt Nam chấp nhận sáp nhập hoàn toàn vào Liên hiệp Pháp",
      "Hai bên thống nhất không có quân đội nước ngoài nào ở Việt Nam",
      "Pháp công nhận Việt Nam là một quốc gia tự do, có chính phủ, nghị viện, quân đội, tài chính riêng, nằm trong Liên bang Đông Dương và khối Liên hiệp Pháp; Việt Nam cho 15.000 quân Pháp ra miền Bắc thay quân Trung Hoa",
      "Pháp công nhận nền độc lập hoàn toàn và chủ quyền của Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Hiệp định ký ngày 6-3-1946 giữa Hồ Chí Minh, Vũ Hồng Khanh (đại diện Chính phủ) và Xanhtơni (đại diện Pháp).",
    "explanation": "Hiệp định Sơ bộ (6-3-1946) quy định: Pháp công nhận Việt Nam là một quốc gia tự do (không phải độc lập hoàn toàn), có chính phủ, nghị viện, quân đội và tài chính riêng, nằm trong Liên bang Đông Dương, thuộc khối Liên hiệp Pháp. Việt Nam đồng ý cho 15.000 quân Pháp ra miền Bắc thay quân Trung Hoa làm nhiệm vụ giải giáp quân Nhật, và rút dần trong 5 năm. Hai bên ngừng bắn ở Nam Bộ.\nPháp chưa công nhận độc lập hoàn toàn; Việt Nam không sáp nhập; vẫn còn quân Pháp tại Việt Nam."
  },
  {
    "id": "hist12_w16_q9",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Vì sao Chủ tịch Hồ Chí Minh và Chính phủ quyết định ký Hiệp định Sơ bộ (6-3-1946) với Pháp?",
    "options": [
      "Vì Liên hợp quốc ép buộc",
      "Vì Việt Nam đã thua Pháp trong chiến tranh",
      "Để đẩy nhanh 20 vạn quân Trung Hoa Dân quốc ra khỏi miền Bắc, tránh cùng lúc đối phó với nhiều kẻ thù, tranh thủ thời gian hòa bình để chuẩn bị kháng chiến lâu dài",
      "Vì Việt Nam muốn trở thành thuộc địa của Pháp"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ chủ trương “hòa để tiến” trong hoàn cảnh nước ta phải đối phó nhiều kẻ thù.",
    "explanation": "Ngày 28-2-1946, Pháp và Trung Hoa Dân quốc ký Hiệp ước Hoa - Pháp để Pháp thay quân Tưởng ở miền Bắc. Nếu ta không ký với Pháp, nguy cơ cùng lúc phải chống cả quân Tưởng và quân Pháp, nên Đảng và Chính phủ chủ trương hòa với Pháp để buộc 20 vạn quân Tưởng rút về nước, giữ vững chính quyền cách mạng, chuẩn bị lực lượng kháng chiến lâu dài (“hòa để tiến”).\nViệt Nam không bị thua trận, càng không muốn làm thuộc địa; Liên hợp quốc không có vai trò ép buộc."
  },
  {
    "id": "hist12_w16_q10",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nước Việt Nam Dân chủ Cộng hòa trong năm đầu sau CMT8 (1945 - 1946)",
    "question": "Việc Chủ tịch Hồ Chí Minh kí Tạm ước 14-9-1946 với Pháp chứng tỏ điều gì?",
    "options": [
      "Chiến tranh Việt - Pháp đã chấm dứt hoàn toàn",
      "Thiện chí hòa bình và sự nhân nhượng có nguyên tắc để kéo dài thời gian hòa hoãn, chuẩn bị kháng chiến",
      "Việt Nam từ bỏ mục tiêu độc lập",
      "Việt Nam chấp nhận vị trí bình đẳng với Pháp trong Liên bang Đông Dương"
    ],
    "correctIndex": 1,
    "hint": "Hội nghị Phôngtennơblô (7-9/1946) thất bại, Hồ Chí Minh phải ký thêm một văn kiện tại Pari.",
    "explanation": "Hội nghị Phôngtennơblô (7 đến 9-1946) thất bại do Pháp ngoan cố. Ngày 14-9-1946, trước khi về nước, Chủ tịch Hồ Chí Minh kí với Bộ trưởng Pháp Mutê bản Tạm ước, nhượng bộ thêm Pháp một số quyền lợi kinh tế, văn hóa ở Việt Nam để kéo dài thời gian hòa hoãn, tranh thủ chuẩn bị kháng chiến. Sự nhân nhượng này có nguyên tắc: giữ vững độc lập, chủ quyền.\nViệt Nam không bao giờ từ bỏ mục tiêu độc lập; Tạm ước không chấm dứt chiến tranh, vì Pháp tiếp tục lấn tới, đến 12-1946 chiến tranh bùng nổ."
  },
  {
    "id": "hist12_w17_q1",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Sự kiện trực tiếp làm bùng nổ cuộc Toàn quốc kháng chiến chống thực dân Pháp vào đêm 19-12-1946 là:",
    "options": [
      "Thực dân Pháp gửi tối hậu thư đòi Chính phủ Việt Nam giải tán lực lượng tự vệ chiến đấu và giao quyền kiểm soát Hà Nội",
      "Quân Tưởng Giới Thạch kéo vào miền Bắc Việt Nam",
      "Mỹ bắt đầu can thiệp trực tiếp vào chiến tranh Đông Dương",
      "Pháp mở cuộc tiến công lên căn cứ địa Việt Bắc"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 18-12-1946, thực dân Pháp gửi tối hậu thư đòi tước vũ khí tự vệ Hà Nội; trước thái độ ngoan cố đó, Ban Thường vụ Trung ương Đảng quyết định phát động Toàn quốc kháng chiến đêm 19-12-1946."
  },
  {
    "id": "hist12_w17_q2",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Ai là người ra 'Lời kêu gọi toàn quốc kháng chiến' vào đêm 19-12-1946?",
    "options": [
      "Đại tướng Võ Nguyên Giáp",
      "Chủ tịch Hồ Chí Minh",
      "Tổng Bí thư Trường Chinh",
      "Phó Thủ tướng Phạm Văn Đồng"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đêm 19-12-1946, Chủ tịch Hồ Chí Minh thay mặt Trung ương Đảng và Chính phủ ra Lời kêu gọi toàn quốc kháng chiến."
  },
  {
    "id": "hist12_w17_q3",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Câu nói bất hủ trong 'Lời kêu gọi toàn quốc kháng chiến': 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ' khẳng định điều gì?",
    "options": [
      "Chủ trương chỉ dựa vào viện trợ quân sự bên ngoài",
      "Sự cầu hòa có điều kiện với thực dân Pháp",
      "Quyết tâm sắt đá bảo vệ độc lập, tự do của toàn thể dân tộc Việt Nam",
      "Kế hoạch rút lui hoàn toàn ra nước ngoài"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Lời kêu gọi thể hiện ý chí quật cường, tinh thần yêu nước nồng nàn và quyết tâm chiến đấu đến cùng để giữ vững nền độc lập dân tộc."
  },
  {
    "id": "hist12_w17_q4",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Tác phẩm 'Kháng chiến nhất định thắng lợi' (1947) giải thích rõ đường lối kháng chiến của Đảng do ai soạn thảo?",
    "options": [
      "Trường Chinh",
      "Lê Duẩn",
      "Hồ Chí Minh",
      "Võ Nguyên Giáp"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tổng Bí thư Trường Chinh viết tác phẩm 'Kháng chiến nhất định thắng lợi' (9-1947), làm sáng tỏ đường lối kháng chiến toàn dân, toàn diện, trường kỳ, tự lực cánh sinh."
  },
  {
    "id": "hist12_w17_q5",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Nội dung cốt lõi của đường lối kháng chiến chống thực dân Pháp (1945 - 1954) của Đảng ta là:",
    "options": [
      "Chỉ đấu tranh ngoại giao tại các hội nghị quốc tế",
      "Toàn dân, toàn diện, trường kỳ, tự lực cánh sinh và tranh thủ sự ủng hộ quốc tế",
      "Đánh nhanh thắng nhanh dựa vào ưu thế vũ khí hiện đại",
      "Dựa hoàn toàn vào lực lượng quân đội chính quy ở các đô thị lớn"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đường lối kháng chiến chống Pháp là cuộc chiến tranh nhân dân: toàn dân, toàn diện, lâu dài (trường kỳ), tự lực cánh sinh và tranh thủ ủng hộ quốc tế."
  },
  {
    "id": "hist12_w17_q6",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Vì sao Đảng ta xác định cuộc kháng chiến chống thực dân Pháp phải là cuộc kháng chiến 'trường kỳ' (lâu dài)?",
    "options": [
      "Vì nhân dân ta không muốn chiến đấu quyết liệt ngay từ đầu",
      "Do tương quan lực lượng ban đầu chênh lệch, địch mạnh hơn ta về vũ khí; ta cần thời gian để vừa đánh vừa xây dựng, chuyển hóa lực lượng",
      "Vì Việt Nam muốn kéo dài chiến tranh để chờ Mỹ vào giúp đỡ",
      "Vì quân Pháp không có mặt ở miền Bắc Việt Nam"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đánh lâu dài giúp ta tiêu hao sinh lực địch, bồi dưỡng và phát triển lực lượng ta, từng bước làm thay đổi tương quan so sánh lực lượng có lợi cho cách mạng."
  },
  {
    "id": "hist12_w17_q7",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Cuộc chiến đấu ở các đô thị phía Bắc vĩ tuyến 16 (tiêu biểu là Hà Nội) từ tháng 12-1946 đến tháng 2-1947 đã đạt được kết quả quan trọng nào?",
    "options": [
      "Buộc Chính phủ Pháp phải ký Hiệp định Giơnevơ ngay đầu năm 1947",
      "Tiêu diệt toàn bộ quân đội viễn chinh Pháp ở Đông Dương",
      "Giải phóng hoàn toàn các tỉnh đồng bằng Bắc Bộ",
      "Giam chân quân Pháp trong thành phố suốt gần 2 tháng, bảo vệ cơ quan đầu não rút về căn cứ an toàn và làm thất bại bước đầu kế hoạch 'đánh nhanh thắng nhanh'"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cuộc chiến đấu của Trung đoàn Thủ đô và quân dân các đô thị đã kìm chân địch, tạo điều kiện cho cả nước chuyển sang thời chiến và đưa cơ quan đầu não lên Việt Bắc an toàn."
  },
  {
    "id": "hist12_w17_q8",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Đơn vị quân đội nào đã chiến đấu anh dũng suốt 60 ngày đêm bảo vệ Thủ đô Hà Nội và rút quân an toàn qua sông Hồng đêm 17-2-1947?",
    "options": [
      "Trung đoàn Thủ đô",
      "Sư đoàn 312",
      "Đoàn Thanh niên Cứu quốc",
      "Đại đoàn 308 (Quân Tiên Phong)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trung đoàn Thủ đô thành lập ngày 6-1-1947 với tinh thần 'Quyết tử cho Tổ quốc quyết sinh' đã hoàn thành xuất sắc nhiệm vụ giam chân địch tại Hà Nội."
  },
  {
    "id": "hist12_w17_q9",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Khẩu hiệu 'Mỗi người dân là một chiến sĩ, mỗi làng xã là một pháo đài' phản ánh rõ nhất tính chất nào trong đường lối kháng chiến chống Pháp?",
    "options": [
      "Tính chất toàn dân",
      "Tính chất thỏa hiệp",
      "Tính chất trường kỳ",
      "Tính chất ngoại giao"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Khẩu hiệu thể hiện sự tham gia rộng rãi của mọi tầng lớp nhân dân trên khắp cả nước — đặc trưng của chiến tranh toàn dân."
  },
  {
    "id": "hist12_w17_q10",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Toàn quốc kháng chiến chống thực dân Pháp bùng nổ (19-12-1946)",
    "question": "Trong năm 1946, trước khi Toàn quốc kháng chiến bùng nổ, Chính phủ Việt Nam Dân chủ Cộng hòa đã ký với đại diện Pháp văn kiện nào để tạm hòa hoãn, đuổi 20 vạn quân Tưởng về nước?",
    "options": [
      "Hiệp định Sơ bộ (6-3-1946)",
      "Hiệp định Giơnevơ (21-7-1954)",
      "Tạm ước 14-9-1946",
      "Hiệp định Pari (27-1-1973)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hiệp định Sơ bộ 6-3-1946 giúp Việt Nam gạt nhanh 20 vạn quân Tưởng ra khỏi miền Bắc, tranh thủ thời gian chuẩn bị lực lượng."
  },
  {
    "id": "hist12_w18_q1",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Âm mưu chủ yếu của thực dân Pháp khi mở cuộc tiến công lên căn cứ địa Việt Bắc vào thu - đông năm 1947 là:",
    "options": [
      "Xây dựng tập đoàn cứ điểm phòng ngự ở Điện Biên Phủ",
      "Mở rộng quan hệ thương mại với vùng núi phía Bắc",
      "Rút toàn bộ quân đội về nước theo lộ trình hòa bình",
      "Phá hủy cơ quan đầu não kháng chiến, tiêu diệt bộ đội chủ lực và khóa chặt biên giới Việt - Trung nhằm kết thúc nhanh chiến tranh"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Pháp huy động 12.000 quân tiến công Việt Bắc nhằm tiêu diệt cơ quan đầu não kháng chiến và bộ đội chủ lực của ta, thực hiện 'đánh nhanh thắng nhanh'."
  },
  {
    "id": "hist12_w18_q2",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Khi Pháp tiến công lên Việt Bắc (10-1947), Ban Thường vụ Trung ương Đảng đã ra chỉ thị nào?",
    "options": [
      "Chỉ thị 'Phải phá tan cuộc tiến công mùa đông của giặc Pháp'",
      "Chỉ thị 'Sửa soạn khởi nghĩa'",
      "Chỉ thị 'Nhật - Pháp bắn nhau và hành động của chúng ta'",
      "Chỉ thị 'Kháng chiến kiến quốc'"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 15-10-1947, Ban Thường vụ Trung ương Đảng ra chỉ thị 'Phải phá tan cuộc tiến công mùa đông của giặc Pháp'."
  },
  {
    "id": "hist12_w18_q3",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Trong Chiến dịch Việt Bắc thu - đông 1947, quân dân ta đã lập chiến công vang dội đánh chìm nhiều tàu chiến và canô của Pháp trên tuyến sông nào?",
    "options": [
      "Sông Bạch Đằng",
      "Sông Lô (tiêu biểu là trận Đoan Hùng, Khe Lau)",
      "Sông Tiền",
      "Sông Hồng"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trên mặt trận sông Lô, quân dân ta đã bẻ gãy gọng kìm đường thủy của Pháp tại Đoan Hùng, Khe Lau."
  },
  {
    "id": "hist12_w18_q4",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Trận phục kích tiêu diệt lớn quân cơ động Pháp trên đường số 4 trong Chiến dịch Việt Bắc thu - đông 1947 diễn ra tại:",
    "options": [
      "Đông Khê",
      "Đèo Bông Lau",
      "Him Lam",
      "Thất Khê"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trên mặt trận đường số 4, quân ta liên tiếp phục kích địch, tiêu biểu là trận Đèo Bông Lau (30-10-1947), biến đường số 4 thành 'con đường chết' với quân Pháp."
  },
  {
    "id": "hist12_w18_q5",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Ý nghĩa lịch sử to lớn nhất của Chiến thắng Việt Bắc thu - đông năm 1947 là:",
    "options": [
      "Chấm dứt hoàn toàn cuộc chiến tranh xâm lược của Pháp",
      "Bảo vệ vững chắc cơ quan đầu não kháng chiến, làm phá sản hoàn toàn chiến lược 'đánh nhanh thắng nhanh' của Pháp",
      "Khai thông biên giới Việt - Trung và mở rộng hậu phương quốc tế",
      "Giải phóng hoàn toàn miền Bắc Việt Nam khỏi ách đô hộ"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Việt Bắc 1947 buộc Pháp phải chuyển từ 'đánh nhanh thắng nhanh' sang 'đánh lâu dài', thực hiện chính sách 'dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh'."
  },
  {
    "id": "hist12_w18_q6",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Sau thất bại ở Việt Bắc thu - đông 1947, thực dân Pháp buộc phải chuyển sang chiến lược quân sự mới nào?",
    "options": [
      "Chuyển sang đánh lâu dài, thực hiện chính sách 'dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh'",
      "Chấm dứt mọi cuộc hành quân càn quét ở đồng bằng Bắc Bộ",
      "Chuyển sang phòng ngự thụ động toàn bộ ở miền Nam",
      "Nhờ quân đội Anh quay trở lại giải giáp quân đội ta"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thất bại ở Việt Bắc làm phá sản âm mưu đánh nhanh thắng nhanh, buộc Pháp phải chuyển sang đánh lâu dài và tăng cường vơ vét, lập chính quyền tay sai."
  },
  {
    "id": "hist12_w18_q7",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Chiến dịch Việt Bắc thu - đông 1947 thuộc loại hình chiến dịch nào đầu tiên của quân đội ta trong kháng chiến chống Pháp?",
    "options": [
      "Chiến dịch tiến công quy mô lớn đầu tiên",
      "Chiến dịch phòng ngự đô thị",
      "Chiến dịch tổng tiến công chiến lược",
      "Chiến dịch phản công lớn đầu tiên"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Việt Bắc thu - đông 1947 là chiến dịch phản công lớn đầu tiên của quân và dân ta giành thắng lợi giòn giã."
  },
  {
    "id": "hist12_w18_q8",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Từ năm 1948 đến giữa năm 1950, trên mặt trận hậu phương, Chính phủ ta đã thực hiện biện pháp nào để đẩy mạnh công cuộc kháng chiến kiến quốc?",
    "options": [
      "Ngừng toàn bộ sản xuất nông nghiệp để tập trung quân số",
      "Thực hiện chế độ bao cấp nhập khẩu từ phương Tây",
      "Phát động phong trào Thi đua ái quốc (1948), cải cách giáo dục và xây dựng nền kinh tế tự túc, tự cấp",
      "Mở cửa thị trường tự do với chính quyền Bảo Đại"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 6-1948, Chủ tịch Hồ Chí Minh ra Lời kêu gọi thi đua ái quốc, tạo động lực mạnh mẽ trên mọi lĩnh vực hậu phương."
  },
  {
    "id": "hist12_w18_q9",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "Sự kiện ngoại giao thuận lợi cho cuộc kháng chiến của nhân dân ta diễn ra vào ngày 1-10-1949 là:",
    "options": [
      "Nước Cộng hòa Nhân dân Trung Hoa ra đời, mở ra triển vọng nối liền căn cứ địa Việt Nam với phe XHCN",
      "Chiến tranh thế giới thứ hai chính thức kết thúc",
      "Mỹ rút khỏi châu Á - Thái Bình Dương",
      "Pháp ký hiệp ước hòa bình với các nước thuộc địa"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cách mạng Trung Quốc thắng lợi (10-1949) và việc Liên Xô, Trung Quốc thiết lập quan hệ ngoại giao với Việt Nam (1-1950) tạo điều kiện quốc tế thuận lợi cho ta."
  },
  {
    "id": "hist12_w18_q10",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Việt Bắc thu - đông 1947: Đánh bại chiến lược \"đánh nhanh thắng nhanh\"",
    "question": "So sánh kết quả của cuộc chiến đấu ở các đô thị phía Bắc vĩ tuyến 16 (1946-1947) và Chiến dịch Việt Bắc thu - đông (1947), điểm giống nhau nổi bật là:",
    "options": [
      "Đều buộc Pháp phải ngồi vào bàn đàm phán Giơnevơ",
      "Đều mở rộng được biên giới Việt - Trung",
      "Đều giáng đòn nặng nề vào âm mưu 'đánh nhanh thắng nhanh' của thực dân Pháp và bảo toàn được lực lượng kháng chiến",
      "Đều là những chiến dịch chủ động tiến công quy mô lớn vào sào huyệt địch"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cuộc chiến đấu đô thị bước đầu làm chậm kế hoạch đánh nhanh thắng nhanh, còn Chiến thắng Việt Bắc 1947 đánh bại hoàn toàn kế hoạch đó."
  },
  {
    "id": "hist12_w19_q1",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Tháng 6-1950, Trung ương Đảng và Chính phủ quyết định mở Chiến dịch Biên giới thu - đông 1950 nhằm mục tiêu nào sau đây?",
    "options": [
      "Phòng ngự bị động tại đồng bằng sông Hồng",
      "Tiêu diệt một bộ phận quan trọng sinh lực địch, khai thông đường sang Trung Quốc và thế giới, mở rộng và củng cố căn cứ địa Việt Bắc",
      "Đánh chiếm toàn bộ hệ thống đồn bốt của Pháp ở Nam Bộ",
      "Giải phóng ngay Thủ đô Hà Nội trong mùa đông 1950"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến dịch Biên giới 1950 nhằm 3 mục tiêu chiến lược: tiêu diệt sinh lực địch, khai thông biên giới Việt - Trung, mở rộng củng cố căn cứ Việt Bắc."
  },
  {
    "id": "hist12_w19_q2",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Kế hoạch của thực dân Pháp được đề ra từ tháng 5-1949 với sự giúp đỡ của Mỹ nhằm khóa chặt biên giới Việt - Trung và bao vây căn cứ Việt Bắc là:",
    "options": [
      "Kế hoạch Bô-la-éc",
      "Kế hoạch Rơve",
      "Kế hoạch Nava",
      "Kế hoạch Đờ Lát đơ Tát-xi-nhi"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Kế hoạch Rơve (5-1949) tăng cường hệ thống phòng ngự trên đường số 4 nhằm khóa chặt biên giới Việt - Trung và thiết lập 'Hành lang Đông - Tây'."
  },
  {
    "id": "hist12_w19_q3",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Trong Chiến dịch Biên giới thu - đông 1950, quân ta chọn cụm cứ điểm nào làm mục tiêu mở màn đột phá (thay vì đánh Cao Bằng trước)?",
    "options": [
      "Đông Khê",
      "Đình Lập",
      "Thất Khê",
      "Na Sầm"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đông Khê là vị trí quan trọng nhưng yếu hơn Cao Bằng; đánh Đông Khê buộc Pháp phải đem quân ứng cứu (đánh điểm diệt viện), tạo bước ngoặt chiến dịch."
  },
  {
    "id": "hist12_w19_q4",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Chiến dịch Biên giới thu - đông 1950 là chiến dịch đầu tiên có sự tham gia trực tiếp chỉ đạo ngoài mặt trận của:",
    "options": [
      "Chủ tịch Hồ Chí Minh",
      "Phó Chủ tịch Tôn Đức Thắng",
      "Cố vấn Lê Đức Thọ",
      "Tổng Bí thư Nguyễn Văn Cừ"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hình ảnh Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận quan sát và chỉ đạo Chiến dịch Biên giới 1950 là nguồn cổ vũ tinh thần to lớn cho toàn quân."
  },
  {
    "id": "hist12_w19_q5",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Kết quả nổi bật nhất của Chiến dịch Biên giới thu - đông 1950 đối với cục diện chiến trường chính Bắc Bộ là:",
    "options": [
      "Mỹ chấm dứt viện trợ quân sự cho thực dân Pháp",
      "Pháp buộc phải ký Hiệp định Giơnevơ chấm dứt chiến tranh",
      "Quân đội ta làm chủ hoàn toàn vùng đồng bằng sông Cửu Long",
      "Quân ta giành được thế chủ động chiến lược trên chiến trường chính Bắc Bộ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Biên giới 1950 là bước ngoặt lớn, đưa cuộc kháng chiến chuyển từ thế phòng ngự sang thế tiến công, giành thế chủ động trên chiến trường chính Bắc Bộ."
  },
  {
    "id": "hist12_w19_q6",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Nghệ thuật quân sự đặc sắc được Bộ Chỉ huy chiến dịch vận dụng thành công trong trận đánh Đông Khê (9-1950) là:",
    "options": [
      "Đánh du kích nhỏ lẻ không tập trung chủ lực",
      "Đánh điểm, diệt viện",
      "Vây lấn, tấn công đồng loạt vào thành phố lớn",
      "Chiến tranh hầm hào phòng ngự cố định"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ta đánh chiếm cứ điểm Đông Khê ('đánh điểm') để dụ hai binh đoàn Lơ Pa-giơ và Sác-tông đến ứng cứu rồi tiêu diệt gọn trên đường hành quân ('diệt viện')."
  },
  {
    "id": "hist12_w19_q7",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Tuyến biên giới Việt - Trung được khai thông sau Chiến dịch Biên giới 1950 kéo dài từ:",
    "options": [
      "Lào Cai đến Móng Cái",
      "Sơn La đến Thanh Hóa",
      "Hà Giang đến Quảng Trị",
      "Cao Bằng đến Đình Lập (dài 750 km)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sau khi tiêu diệt 2 binh đoàn địch và giải phóng Đông Khê, Thất Khê, Cao Bằng, Lạng Sơn..., dải biên giới Việt - Trung dài 750 km từ Cao Bằng đến Đình Lập được khai thông."
  },
  {
    "id": "hist12_w19_q8",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Điểm khác biệt cơ bản về tính chất giữa Chiến dịch Biên giới (1950) so với Chiến dịch Việt Bắc (1947) là:",
    "options": [
      "Biên giới 1950 là chiến dịch chủ động tiến công quy mô lớn đầu tiên của quân ta, còn Việt Bắc 1947 là chiến dịch phản công",
      "Biên giới 1950 diễn ra chủ yếu trên mặt trận đường thủy",
      "Việt Bắc 1947 có sự tham gia của quân đội Mỹ",
      "Biên giới 1950 chỉ có bộ đội địa phương tham gia"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Năm 1947 ta bị động đối phó và phản công thắng lợi; đến năm 1950 ta chủ động mở chiến dịch tiến công lớn."
  },
  {
    "id": "hist12_w19_q9",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Đầu năm 1950, trước khi Chiến dịch Biên giới diễn ra, những quốc gia nào đã chính thức công nhận và đặt quan hệ ngoại giao với Chính phủ Việt Nam Dân chủ Cộng hòa?",
    "options": [
      "Trung Quốc, Liên Xô và các nước dân chủ nhân dân Đông Âu",
      "Mỹ, Anh và Pháp",
      "Ấn Độ và Indonesia",
      "Nhật Bản và Thái Lan"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 1-1950, Trung Quốc, Liên Xô và các nước XHCN Đông Âu lần lượt công nhận và thiết lập quan hệ ngoại giao với nước ta, phá thế bao vây cô lập."
  },
  {
    "id": "hist12_w19_q10",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch Biên giới thu - đông 1950: Giành thế chủ động trên chiến trường chính",
    "question": "Trong Chiến dịch Biên giới 1950, những tấm gương anh hùng tiêu biểu như La Văn Cầu (nhờ đồng đội chặt cánh tay bị thương để tiếp tục đánh bộc phá), Phan Đình Giót (lấy thân mình lấp lỗ châu mai thuộc chiến dịch nào?) — hỏi riêng gương La Văn Cầu gắn với trận nào?",
    "options": [
      "Trận Him Lam trong Chiến dịch Điện Biên Phủ 1954",
      "Trận Đông Khê trong Chiến dịch Biên giới 1950",
      "Trận Đoan Hùng trong Chiến dịch Việt Bắc 1947",
      "Cuộc chiến đấu tại Hà Nội năm 1946"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Anh hùng La Văn Cầu lập chiến công phi thường trong trận đánh đồn Đông Khê (9-1950); còn Phan Đình Giót và Tô Vĩnh Diện là anh hùng trong Chiến dịch Điện Biên Phủ 1954."
  },
  {
    "id": "hist12_w20_q1",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Đại hội đại biểu toàn quốc lần thứ II của Đảng (tháng 2-1951) được tổ chức tại địa điểm nào?",
    "options": [
      "Cửu Long, Hương Cảng (Trung Quốc)",
      "Tân Trào, Tuyên Quang",
      "Xã Vinh Quang, huyện Chiêm Hóa, tỉnh Tuyên Quang",
      "Pác Bó, Cao Bằng"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội II của Đảng họp tại Chiêm Hóa (Tuyên Quang) từ ngày 11 đến 19-2-1951 — Đại hội đầu tiên của Đảng tổ chức ở trong nước."
  },
  {
    "id": "hist12_w20_q2",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Tại Đại hội đại biểu toàn quốc lần thứ II (2-1951), Đảng quyết định đưa Đảng ra hoạt động công khai ở Việt Nam với tên gọi mới là:",
    "options": [
      "Đảng Cộng sản Đông Dương",
      "Đảng Cộng sản Việt Nam",
      "Đảng Lao động Việt Nam",
      "Mặt trận Liên Việt"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội II quyết định tách Đảng Cộng sản Đông Dương thành 3 đảng riêng ở 3 nước; ở Việt Nam lấy tên là Đảng Lao động Việt Nam."
  },
  {
    "id": "hist12_w20_q3",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Ai được bầu làm Tổng Bí thư Ban Chấp hành Trung ương Đảng tại Đại hội đại biểu lần thứ II (2-1951)?",
    "options": [
      "Hồ Chí Minh",
      "Nguyễn Văn Linh",
      "Lê Duẩn",
      "Trường Chinh"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội II bầu Hồ Chí Minh làm Chủ tịch Đảng và Trường Chinh làm Tổng Bí thư của Đảng Lao động Việt Nam."
  },
  {
    "id": "hist12_w20_q4",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Tháng 3-1951, hai tổ chức mặt trận nào đã hợp nhất thành Mặt trận Liên hiệp quốc dân Việt Nam (Mặt trận Liên Việt)?",
    "options": [
      "Mặt trận Việt Minh và Hội Liên hiệp quốc dân Việt Nam (Liên Việt)",
      "Mặt trận Dân chủ Đông Dương và Hội Phản đế Đồng minh",
      "Mặt trận Tổ quốc Việt Nam và Mặt trận Dân tộc Giải phóng miền Nam",
      "Mặt trận Liên minh Việt - Miên - Lào và Việt Minh"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 3-1951, Mặt trận Việt Minh hợp nhất với Hội Liên Việt thành Mặt trận Liên Việt nhằm tăng cường khối đại đoàn kết toàn dân."
  },
  {
    "id": "hist12_w20_q5",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Đại hội II của Đảng (2-1951) được lịch sử đánh giá là:",
    "options": [
      "'Đại hội kháng chiến thắng lợi'",
      "'Đại hội thống nhất đất nước'",
      "'Đại hội xây dựng chủ nghĩa xã hội trên cả nước'",
      "'Đại hội Đổi mới'"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội II đã hoàn chỉnh đường lối cách mạng dân tộc dân chủ nhân dân, đẩy mạnh kháng chiến đến thắng lợi nên được gọi là 'Đại hội kháng chiến thắng lợi'."
  },
  {
    "id": "hist12_w20_q6",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Từ năm 1951 đến 1953, để củng cố hậu phương kháng chiến và bồi dưỡng sức dân (nhất là nông dân), Chính phủ ta đã thực hiện chủ trương nào sau đây?",
    "options": [
      "Bãi bỏ hoàn toàn thuế nông nghiệp cho địa chủ",
      "Thu hồi toàn bộ ruộng đất của nông dân để lập nông trường",
      "Ngừng sản xuất lương thực để tập trung nhập khẩu",
      "Đẩy mạnh giảm tô, giảm tức và đến năm 1953 phát động quần chúng triệt để giảm tô và cải cách ruộng đất ở một số vùng tự do"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chính sách giảm tô, giảm tức và Luật Cải cách ruộng đất (12-1953) đáp ứng khát vọng 'người cày có ruộng', cổ vũ tinh thần hăng hái của nông dân và bộ đội."
  },
  {
    "id": "hist12_w20_q7",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Đại hội Chiến sĩ thi đua và Cán bộ gương mẫu toàn quốc lần thứ nhất (5-1952) đã tuyên dương 7 Anh hùng đầu tiên của nước ta, trong đó có những tấm gương tiêu biểu nào?",
    "options": [
      "Cù Chính Lan, La Văn Cầu, Nguyễn Quốc Trị, Nguyễn Thị Chiên, Ngô Gia Khảm, Trần Đại Nghĩa, Hoàng Hanh",
      "Phan Đình Giót, Tô Vĩnh Diện, Bế Văn Đàn",
      "Phạm Tuân, Vũ Xuân Thiều",
      "Nguyễn Văn Trỗi, Võ Thị Sáu, Kim Đồng"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội 5-1952 tuyên dương 7 Anh hùng đầu tiên gồm 4 anh hùng quân đội (Cù Chính Lan, La Văn Cầu, Nguyễn Quốc Trị, Nguyễn Thị Chiên) và 3 anh hùng lao động (Ngô Gia Khảm, Trần Đại Nghĩa, Hoàng Hanh)."
  },
  {
    "id": "hist12_w20_q8",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Việc thành lập Liên minh nhân dân Việt - Miên - Lào (3-1951) có ý nghĩa chiến lược gì đối với cuộc kháng chiến?",
    "options": [
      "Tăng cường tình đoàn kết chiến đấu chống kẻ thù chung của nhân dân ba nước Đông Dương",
      "Ký kết hiệp ước quân sự với các nước Tây Âu",
      "Thay thế hoàn toàn vai trò của lực lượng vũ trang trong nước",
      "Sáp nhập ba nước thành một quốc gia liên bang duy nhất"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Liên minh nhân dân Việt - Miên - Lào giúp phối hợp chiến đấu giữa ba dân tộc Đông Dương chống thực dân Pháp và can thiệp Mỹ."
  },
  {
    "id": "hist12_w20_q9",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Trên mặt trận văn hóa - giáo dục vùng tự do giai đoạn 1951 - 1953, thành tựu quan trọng nào đã được thực hiện?",
    "options": [
      "Áp dụng hệ thống giáo dục phổ thông 12 năm thống nhất cả nước",
      "Cuộc cải cách giáo dục lần thứ nhất (từ 1950) với hệ thống phổ thông 9 năm, gắn nhà trường với đời sống kháng chiến",
      "Đóng cửa toàn bộ trường học phổ thông để tập trung sản xuất",
      "Chuyển toàn bộ việc giảng dạy sang tiếng Pháp"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cải cách giáo dục năm 1950 xây dựng hệ thống giáo dục phổ thông 9 năm theo phương châm phục vụ kháng chiến và kiến quốc."
  },
  {
    "id": "hist12_w20_q10",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đại hội đại biểu lần thứ II của Đảng (1951) và củng cố hậu phương kháng chiến",
    "question": "Cuối năm 1950, đầu năm 1951, thực dân Pháp đề ra Kế hoạch Đờ Lát đơ Tát-xi-nhi nhằm mục đích gì?",
    "options": [
      "Rút quân khỏi miền Bắc Việt Nam",
      "Mở cuộc đàm phán hòa bình tại Paris",
      "Tập trung xây dựng tập đoàn cứ điểm Điện Biên Phủ",
      "Gấp rút tập trung quân Âu - Phi, xây dựng phòng tuyến boong-ke bao quanh đồng bằng Bắc Bộ và bình định vùng tạm chiếm nhằm giành lại thế chủ động"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trước thế chủ động của ta sau Biên giới 1950, Pháp - Mỹ đề ra kế hoạch Đờ Lát đơ Tát-xi-nhi nhằm củng cố lực lượng, lập phòng tuyến boong-ke và tiến hành chiến tranh tổng lực."
  },
  {
    "id": "hist12_w21_q1",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Mục tiêu chiến lược cao nhất của Kế hoạch Nava (5-1953) do Pháp đề ra với sự viện trợ của Mỹ là:",
    "options": [
      "Rút toàn bộ quân Pháp về nước ngay trong năm 1953",
      "Chia cắt lâu dài nước Việt Nam ở vĩ tuyến 17",
      "Đánh chiếm toàn bộ khu vực Đông Nam Á",
      "Trong vòng 18 tháng giành lấy một thắng lợi quân sự quyết định để 'kết thúc chiến tranh trong danh dự'"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tướng H. Nava vạch ra kế hoạch gồm 2 bước nhằm xoay chuyển cục diện chiến tranh, giành thắng lợi quân sự quyết định trong 18 tháng."
  },
  {
    "id": "hist12_w21_q2",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Theo Kế hoạch Nava, trong thu - đông 1953 và xuân 1954, quân Pháp thực hiện chủ trương chiến lược nào?",
    "options": [
      "Rút bỏ toàn bộ miền Nam để dồn quân ra Bắc",
      "Xây dựng Điện Biên Phủ ngay từ bước đầu của kế hoạch tháng 5-1953",
      "Tổng tiến công lên căn cứ Việt Bắc ngay lập tức",
      "Giữ thế phòng ngự chiến lược ở Bắc Bộ, thực hiện tiến công chiến lược để bình định Trung Bộ và Nam Đông Dương, đồng thời tập trung quân cơ động ở đồng bằng Bắc Bộ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Bước 1 của Kế hoạch Nava giữ thế phòng ngự ở Bắc Bộ, tiến công bình định miền Trung/Nam và xây dựng đội quân cơ động mạnh; sang bước 2 (thu-đông 1954) mới chuyển lực lượng ra Bắc."
  },
  {
    "id": "hist12_w21_q3",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Phương hướng chiến lược của ta trong Đông - Xuân 1953 - 1954 (do Bộ Chính trị Trung ương Đảng thông qua tháng 9-1953) là:",
    "options": [
      "Tập trung lực lượng mở những cuộc tiến công vào những hướng quan trọng về chiến lược mà địch tương đối yếu nhằm tiêu diệt sinh lực địch và buộc chúng phải phân tán lực lượng",
      "Phòng ngự cố định tại Việt Bắc chờ địch tiến công",
      "Tập trung toàn bộ chủ lực đánh thẳng vào Hà Nội và Hải Phòng",
      "Chỉ hoạt động du kích nhỏ lẻ ở vùng rừng núi"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phương châm chiến lược của ta là 'tích cực, chủ động, cơ động, linh hoạt', 'đánh ăn chắc, tiến ăn chắc', tiến công vào các hướng chiến lược địch sơ hở để xé lẻ khối quân cơ động của Nava."
  },
  {
    "id": "hist12_w21_q4",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Kết quả trực tiếp của các đòn tiến công chiến lược của quân ta trong Đông - Xuân 1953 - 1954 (Lai Châu, Trung Lào, Hạ Lào, Bắc Tây Nguyên) đối với Kế hoạch Nava là:",
    "options": [
      "Giúp Nava tập trung được 100% lực lượng tại một điểm duy nhất",
      "Buộc Pháp phải rút hết quân về nước ngay đầu năm 1954",
      "Buộc khối quân cơ động của Nava từ chỗ tập trung ở đồng bằng Bắc Bộ phải bị động phân tán ra 5 nơi (Đồng bằng Bắc Bộ, Điện Biên Phủ, Sê-nô, Luông Pha-băng, Tây Nguyên)",
      "Không làm thay đổi cách bố trí lực lượng của quân Pháp"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Những đòn tiến công ở nhiều hướng chiến lược khiến Nava phải điều quân đối phó khắp nơi, làm Kế hoạch Nava bước đầu bị phá sản về mặt tập trung binh lực."
  },
  {
    "id": "hist12_w21_q5",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Trước nguy cơ bị quân ta tiến công lên Tây Bắc và Thượng Lào (11-1953), tướng Nava đã vội vã cho quân nhảy dù xuống xây dựng nơi nào thành một tập đoàn cứ điểm mạnh nhất Đông Dương?",
    "options": [
      "Điện Biên Phủ",
      "Sầm Nưa",
      "Nà Sản",
      "Kon Tum"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 20-11-1953, Nava cho quân nhảy dù chiếm Điện Biên Phủ và biến nơi đây thành tập đoàn cứ điểm khổng lồ với 49 cứ điểm, được coi là 'pháo đài bất khả xâm phạm'."
  },
  {
    "id": "hist12_w21_q6",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Trong Đông - Xuân 1953 - 1954, ở mặt trận Bắc Tây Nguyên, quân ta đã giải phóng được tỉnh lỵ nào?",
    "options": [
      "Buôn Ma Thuột",
      "Kon Tum",
      "Nha Trang",
      "Đà Lạt"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 1-1954, quân ta tiến công Bắc Tây Nguyên, tiêu diệt nhiều sinh lực địch và giải phóng thị xã Kon Tum, uy hiếp Plây-cu."
  },
  {
    "id": "hist12_w21_q7",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Khẩu hiệu chiến lược thể hiện nghệ thuật chỉ đạo tài tình của ta nhằm đối phó với âm mưu tập trung binh lực của Kế hoạch Nava là:",
    "options": [
      "'Lấy ít địch nhiều tại nơi địch mạnh nhất ở đồng bằng'",
      "'Tích cực, chủ động, cơ động, linh hoạt; đánh vào nơi địch sơ hở, buộc địch phải phân tán lực lượng'",
      "'Không đánh ở miền núi, chỉ đánh ở đô thị'",
      "'Dựa vào hỏa lực không quân để áp đảo địch'"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Bằng cách đánh vào những hướng chiến lược quan trọng nhưng địch yếu, ta buộc Pháp phải phân tán khối quân cơ động chiến lược."
  },
  {
    "id": "hist12_w21_q8",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Trong cuộc tiến công Đông - Xuân 1953 - 1954, việc liên quân Việt - Lào giải phóng tỉnh Thà Khẹt và uy hiếp Sê-nô diễn ra ở hướng nào?",
    "options": [
      "Thượng Lào",
      "Tây Bắc Việt Nam",
      "Trung Lào",
      "Nam Bộ"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 12-1953, liên quân Việt - Lào mở chiến dịch tiến công Trung Lào, giải phóng Thà Khẹt và uy hiếp căn cứ Sê-nô."
  },
  {
    "id": "hist12_w21_q9",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Vì sao Kế hoạch Nava coi việc tập trung một lực lượng cơ động chiến lược mạnh ở đồng bằng Bắc Bộ là 'quả đấm thép' quyết định thắng lợi?",
    "options": [
      "Vì Pháp muốn dùng lực lượng đó để rút quân nhanh qua cảng Hải Phòng",
      "Vì Pháp muốn dùng lực lượng cơ động lớn đó để mở các cuộc tiến công tiêu diệt chủ lực ta ở Bắc Bộ vào bước 2",
      "Vì Mỹ yêu cầu Pháp chỉ đóng quân ở vùng đồng bằng",
      "Vì đồng bằng Bắc Bộ không có lực lượng du kích của ta"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nava muốn tập trung binh lực cơ động để chủ động mở đòn quyết chiến tiêu diệt chủ lực Việt Minh, nhưng bị ta xé lẻ ngay từ Đông - Xuân 1953-1954."
  },
  {
    "id": "hist12_w21_q10",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tiến công chiến lược Đông - Xuân 1953 - 1954 và Kế hoạch Nava",
    "question": "Song song với cuộc tiến công của bộ đội chủ lực ở các hướng chiến lược, phong trào chiến tranh du kích vùng sau lưng địch trong Đông - Xuân 1953 - 1954 phát triển mạnh ở những địa bàn nào?",
    "options": [
      "Đồng bằng Bắc Bộ, Bình - Trị - Thiên, cực Nam Trung Bộ và Nam Bộ",
      "Tạm lắng xuống để chờ kết quả từ Điện Biên Phủ",
      "Chỉ diễn ra trên biển Đông",
      "Chỉ diễn ra tại vùng núi Cao Bằng"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến tranh du kích phát triển rộng khắp vùng sau lưng địch (tiêu biểu là tập kích sân bay Gia Lâm, Cát Bi...), kìm chân và tiêu hao nặng quân Pháp."
  },
  {
    "id": "hist12_w22_q1",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Bộ Chính trị Trung ương Đảng họp đầu tháng 12-1953 đã quyết định mở Chiến dịch Điện Biên Phủ và giao cho ai làm Tư lệnh kiêm Bí thư Đảng ủy chiến dịch?",
    "options": [
      "Đại tướng Võ Nguyên Giáp",
      "Thủ tướng Phạm Văn Đồng",
      "Đồng chí Lê Đức Thọ",
      "Tổng Tham mưu trưởng Hoàng Văn Thái"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại tướng Võ Nguyên Giáp trực tiếp làm Tư lệnh kiêm Bí thư Đảng ủy Mặt trận Điện Biên Phủ."
  },
  {
    "id": "hist12_w22_q2",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Trong quá trình chuẩn bị Chiến dịch Điện Biên Phủ, quyết định mang tính bước ngoặt của Đại tướng Võ Nguyên Giáp (26-1-1954) là chuyển từ phương châm nào sang phương châm nào?",
    "options": [
      "Từ 'phòng ngự' sang 'rút lui chiến lược'",
      "Từ 'đánh chắc, tiến chắc' sang 'đánh nhanh, thắng nhanh'",
      "Từ 'đánh nhanh, thắng nhanh' sang 'đánh chắc, tiến chắc'",
      "Từ 'vây lấn' sang 'đánh du kích'"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nhận thấy địch tăng cường phòng thủ vững chắc ở Điện Biên Phủ, Đại tướng Võ Nguyên Giáp đã đưa ra quyết định 'khó khăn nhất trong cuộc đời chỉ huy': chuyển sang 'đánh chắc, tiến chắc'."
  },
  {
    "id": "hist12_w22_q3",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Chiến dịch Điện Biên Phủ năm 1954 diễn ra trong 56 ngày đêm, chia làm 3 đợt tiến công, bắt đầu và kết thúc vào thời gian nào?",
    "options": [
      "Từ ngày 30-4-1954 đến ngày 2-9-1954",
      "Từ ngày 1-1-1954 đến ngày 21-7-1954",
      "Từ ngày 13-3-1954 đến ngày 7-5-1954",
      "Từ ngày 19-12-1946 đến ngày 7-5-1954"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiều 13-3-1954, quân ta nổ súng mở màn (đánh cụm cứ điểm Him Lam); chiều 7-5-1954, tướng Đờ Cát-xtơ-ri cùng toàn bộ Bộ Tham mưu địch đầu hàng."
  },
  {
    "id": "hist12_w22_q4",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Trong Chiến dịch Điện Biên Phủ, những tấm gương anh hùng tiêu biểu như Phan Đình Giót (lấy thân mình lấp lỗ châu mai), Tô Vĩnh Diện (lấy thân chèn pháo), Bế Văn Đàn (lấy vai làm giá súng) thể hiện:",
    "options": [
      "Chủ nghĩa anh hùng cách mạng và tinh thần quyết chiến quyết thắng của Quân đội nhân dân Việt Nam",
      "Sự thiếu thốn hoàn toàn ý chí chiến đấu của bộ đội",
      "Sự hỗ trợ trực tiếp của quân đội đồng minh phương Tây",
      "Chiến thuật tác chiến bằng không quân hiện đại"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Những tấm gương hy sinh anh dũng trong Chiến dịch Điện Biên Phủ trở thành biểu tượng bất tử của chủ nghĩa anh hùng cách mạng Việt Nam."
  },
  {
    "id": "hist12_w22_q5",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Chiến thắng lịch sử Điện Biên Phủ (7-5-1954) có ý nghĩa quyết định như thế nào đối với cuộc kháng chiến chống Pháp?",
    "options": [
      "Chấm dứt hoàn toàn sự can thiệp của Mỹ ở Đông Dương",
      "Giải phóng hoàn toàn cả hai miền Nam - Bắc nước ta ngay trong năm 1954",
      "Buộc Pháp phải công nhận độc lập của tất cả các nước châu Phi ngay trong năm 1954",
      "Đập tan hoàn toàn Kế hoạch Nava, giáng đòn quyết định vào ý chí xâm lược của thực dân Pháp, xoay chuyển cục diện chiến tranh và tạo cơ sở quyết định thắng lợi tại Hội nghị Giơnevơ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Điện Biên Phủ 'lừng lẫy năm châu, chấn động địa cầu' quyết định thắng lợi tại bàn đàm phán Giơnevơ, buộc Pháp chấm dứt chiến tranh xâm lược."
  },
  {
    "id": "hist12_w22_q6",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Hiệp định Giơnevơ về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương được ký kết vào ngày nào?",
    "options": [
      "7-5-1954",
      "21-7-1954",
      "6-3-1946",
      "27-1-1973"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 21-7-1954, Hiệp định Giơnevơ được ký kết, công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia."
  },
  {
    "id": "hist12_w22_q7",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Theo Hiệp định Giơnevơ năm 1954, giới tuyến quân sự tạm thời chia cắt hai miền Việt Nam được quy định tại:",
    "options": [
      "Vĩ tuyến 17 (dọc theo sông Bến Hải, tỉnh Quảng Trị)",
      "Vĩ tuyến 18",
      "Vĩ tuyến 16",
      "Vĩ tuyến 20"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Vĩ tuyến 17 là giới tuyến quân sự tạm thời (chứ không phải biên giới quốc gia hay chính trị), dự kiến tổng tuyển cử thống nhất đất nước vào tháng 7-1956."
  },
  {
    "id": "hist12_w22_q8",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Vì sao Hiệp định Giơnevơ năm 1954 quy định thời hạn tổng tuyển cử tự do trong cả nước vào tháng 7-1956 nhưng cuộc tổng tuyển cử đó không diễn ra?",
    "options": [
      "Do Mỹ và chính quyền tay sai Ngô Đình Diệm ở miền Nam phá hoại Hiệp định, âm mưu chia cắt lâu dài Việt Nam",
      "Do nhân dân miền Bắc không đồng ý thống nhất đất nước",
      "Do Pháp tiếp tục giữ nguyên quân đội ở Hà Nội đến năm 1960",
      "Do Liên Hợp Quốc cấm tổ chức bầu cử ở Đông Nam Á"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ thay chân Pháp dựng lên chính quyền Ngô Đình Diệm, phá hoại Hiệp định Giơnevơ, biến miền Nam thành thuộc địa kiểu mới và căn cứ quân sự."
  },
  {
    "id": "hist12_w22_q9",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Thủ đô Hà Nội được hoàn toàn giải phóng, bộ đội ta tiến vào tiếp quản Thủ đô trong ngày lịch sử nào sau Hiệp định Giơnevơ?",
    "options": [
      "21-7-1954",
      "10-10-1954",
      "19-8-1945",
      "16-5-1955"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 10-10-1954, quân dân ta tiếp quản Thủ đô Hà Nội; đến ngày 16-5-1955, tên lính Pháp cuối cùng rút khỏi đảo Cát Bà (Hải Phòng), miền Bắc hoàn toàn giải phóng."
  },
  {
    "id": "hist12_w22_q10",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chiến dịch lịch sử Điện Biên Phủ năm 1954 và Hiệp định Giơnevơ",
    "question": "Thắng lợi của cuộc kháng chiến chống thực dân Pháp (1945 - 1954) có ý nghĩa quốc tế to lớn nào?",
    "options": [
      "Cổ vũ mạnh mẽ phong trào giải phóng dân tộc trên thế giới, mở đầu sự sụp đổ của chủ nghĩa thực dân cũ",
      "Đưa Việt Nam trở thành nước công nghiệp phát triển hàng đầu châu Á",
      "Giải thể hoàn toàn khối quân sự NATO",
      "Chấm dứt hoàn toàn Chiến tranh lạnh giữa Liên Xô và Mỹ"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Điện Biên Phủ và kháng chiến chống Pháp đã cổ vũ mạnh mẽ các dân tộc thuộc địa ở châu Á, châu Phi, Mỹ Latinh đứng lên đấu tranh giành độc lập."
  },
  {
    "id": "hist12_w23_q1",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Sau năm 1954, đặc điểm lớn nhất của cách mạng Việt Nam là:",
    "options": [
      "Cả nước đã hoàn toàn độc lập và cùng tiến lên chủ nghĩa xã hội",
      "Mỹ trực tiếp đưa quân viễn chinh vào chiếm đóng miền Bắc",
      "Đất nước tạm thời bị chia làm hai miền với hai chế độ chính trị - xã hội khác nhau (miền Bắc đi lên CNXH, miền Nam tiếp tục cách mạng dân tộc dân chủ nhân dân)",
      "Thực dân Pháp tiếp tục cai trị cả hai miền Nam - Bắc"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sau Hiệp định Giơnevơ, miền Bắc hoàn toàn giải phóng tiến hành cách mạng XHCN, còn miền Nam bị Mỹ - Diệm thống trị nên phải tiếp tục cách mạng dân tộc dân chủ nhân dân."
  },
  {
    "id": "hist12_w23_q2",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Từ năm 1954 đến 1957, nhiệm vụ trọng tâm của miền Bắc sau giải phóng là:",
    "options": [
      "Thực hiện kế hoạch 5 năm lần thứ nhất",
      "Tổng tiến công giải phóng miền Nam",
      "Chống chiến tranh phá hoại bằng không quân của Mỹ",
      "Hoàn thành cải cách ruộng đất, khôi phục kinh tế, hàn gắn vết thương chiến tranh"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Giai đoạn 1954-1957, miền Bắc tập trung hoàn thành cải cách ruộng đất (1954-1956), khôi phục kinh tế và ổn định đời sống nhân dân."
  },
  {
    "id": "hist12_w23_q3",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Trong giai đoạn 1958 - 1960, miền Bắc thực hiện nhiệm vụ chủ yếu nào?",
    "options": [
      "Chống chiến lược Chiến tranh đặc biệt ở miền Bắc",
      "Ký kết Hiệp định Pari",
      "Cải tạo quan hệ sản xuất, bước đầu phát triển kinh tế - xã hội theo định hướng XHCN",
      "Thực hiện công cuộc Đổi mới kinh tế thị trường"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Kế hoạch 3 năm (1958-1960) ở miền Bắc nhằm cải tạo XHCN đối với nông nghiệp, thủ công nghiệp, thương nghiệp tư bản tư doanh và phát triển kinh tế quốc doanh."
  },
  {
    "id": "hist12_w23_q4",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 15 (1-1959) đã xác định con đường phát triển cơ bản của cách mạng miền Nam là:",
    "options": [
      "Sử dụng bạo lực cách mạng để đánh đổ chính quyền Mỹ - Diệm (kết hợp đấu tranh chính trị với đấu tranh vũ trang)",
      "Chỉ đấu tranh chính trị hòa bình, tuyệt đối không dùng vũ trang",
      "Đưa toàn bộ lực lượng miền Nam rút ra miền Bắc",
      "Chờ đợi cuộc tổng tuyển cử do Mỹ - Diệm tổ chức"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nghị quyết Hội nghị Trung ương 15 (1-1959) khẳng định ngoài con đường dùng bạo lực cách mạng, nhân dân miền Nam không có con đường nào khác để tự cứu mình."
  },
  {
    "id": "hist12_w23_q5",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Phong trào 'Đồng khởi' (1959 - 1960) bùng nổ mạnh mẽ và tiêu biểu nhất ở tỉnh nào của Nam Bộ?",
    "options": [
      "Cà Mau",
      "Đồng Nai",
      "Tây Ninh",
      "Bến Tre (với 'Đội quân tóc dài')"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 17-1-1960, cuộc Đồng khởi nổ ra ở 3 xã Định Thủy, Phước Hiệp, Bình Khánh (huyện Mỏ Cày, Bến Tre), sau đó lan nhanh khắp Nam Bộ, Tây Nguyên và Trung Trung Bộ."
  },
  {
    "id": "hist12_w23_q6",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Kết quả chính trị quan trọng nhất nảy sinh từ thắng lợi của phong trào 'Đồng khởi' là sự ra đời của tổ chức nào vào ngày 20-12-1960?",
    "options": [
      "Liên minh các lực lượng dân tộc, dân chủ và hòa bình Việt Nam",
      "Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam",
      "Mặt trận Dân tộc Giải phóng miền Nam Việt Nam",
      "Mặt trận Tổ quốc Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 20-12-1960, tại xã Tân Lập (Tây Ninh), Mặt trận Dân tộc Giải phóng miền Nam Việt Nam được thành lập, do luật sư Nguyễn Hữu Thọ làm Chủ tịch."
  },
  {
    "id": "hist12_w23_q7",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Ý nghĩa lịch sử to lớn của phong trào 'Đồng khởi' (1959 - 1960) là:",
    "options": [
      "Đánh bại hoàn toàn chiến lược Chiến tranh cục bộ của Mỹ",
      "Giáng đòn nặng nề vào chính sách thực dân mới của Mỹ, làm lung lay tận gốc chính quyền Ngô Đình Diệm, chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công",
      "Giải phóng hoàn toàn Sài Gòn - Gia Định",
      "Buộc Mỹ phải ngừng ném bom miền Bắc"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phong trào Đồng khởi đánh dấu bước ngoặt nhảy vọt của cách mạng miền Nam: chuyển từ thế giữ gìn lực lượng sang thế tiến công."
  },
  {
    "id": "hist12_w23_q8",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9-1960) tại Hà Nội đã xác định vai trò của cách mạng miền Bắc đối với cách mạng cả nước là:",
    "options": [
      "Giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam",
      "Không liên quan đến nhiệm vụ giải phóng miền Nam",
      "Chỉ làm nhiệm vụ ngoại giao quốc tế",
      "Giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội III xác định: Cách mạng XHCN ở miền Bắc giữ vai trò quyết định nhất đối với sự phát triển của cách mạng cả nước; cách mạng miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam."
  },
  {
    "id": "hist12_w23_q9",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Chính sách nào của chính quyền Ngô Đình Diệm ở miền Nam (như Luật 10/59 lê máy chém đi khắp miền Nam, tố cộng - diệt cộng) đã trực tiếp đẩy nhân dân miền Nam tới phong trào Đồng khởi?",
    "options": [
      "Chính sách tổ chức tổng tuyển cử tự do năm 1956",
      "Chính sách hòa hợp dân tộc với Mặt trận Giải phóng",
      "Chính sách khủng bố trắng, tàn sát dã man những người yêu nước và cựu kháng chiến",
      "Chính sách cải cách ruộng đất triệt để cho nông dân"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sự đàn áp khốc liệt của Mỹ - Diệm (đỉnh cao là Luật 10/59) làm mâu thuẫn lên tới cực độ, khiến nhân dân buộc phải vùng lên khởi nghĩa."
  },
  {
    "id": "hist12_w23_q10",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Xây dựng CNXH ở miền Bắc và phong trào \"Đồng khởi\" ở miền Nam (1954 - 1960)",
    "question": "Để chi viện sức người, sức của cho chiến trường miền Nam, tuyến đường vận tải chiến lược nào được mở từ năm 1959?",
    "options": [
      "Đường Trường Sơn (Đường Hồ Chí Minh trên bộ) và Đường Hồ Chí Minh trên biển",
      "Kênh đào xuyên Đông Dương",
      "Đường sắt Bắc - Nam hiện đại",
      "Đường hàng không dân dụng trực tiếp"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 5-1959, Đoàn 559 được thành lập mở đường Trường Sơn trên bộ; tiếp đó là Đoàn 759 mở đường Hồ Chí Minh trên biển."
  },
  {
    "id": "hist12_w24_q1",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Chiến lược 'Chiến tranh đặc biệt' (1961 - 1965) của Mỹ ở miền Nam Việt Nam được tiến hành bằng lực lượng nào là chủ yếu?",
    "options": [
      "Quân đội các nước đồng minh của Mỹ như Hàn Quốc, Úc",
      "Lực lượng không quân chiến lược B-52 đánh phá miền Bắc",
      "Quân đội viễn chinh Mỹ trực tiếp tham chiến làm nòng cốt",
      "Quân đội tay sai (quân đội Sài Gòn) do hệ thống cố vấn Mỹ chỉ huy, dựa vào vũ khí, trang bị kỹ thuật và phương tiện chiến tranh của Mỹ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "'Chiến tranh đặc biệt' là hình thức chiến tranh xâm lược thực dân mới tiến hành bằng quân đội Sài Gòn dưới sự chỉ huy của cố vấn Mỹ và trang bị kỹ thuật của Mỹ."
  },
  {
    "id": "hist12_w24_q2",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Xương sống của chiến lược 'Chiến tranh đặc biệt' mà Mỹ và chính quyền Sài Gòn ra sức thực hiện nhằm tách dân ra khỏi cách mạng là:",
    "options": [
      "Lập hệ thống 'Ấp chiến lược' (Kế hoạch Xta-lây - Tay-lo)",
      "Mở cuộc hành quân càn quét vào Hà Nội",
      "Dùng bom nguyên tử chiến thuật",
      "Rút toàn bộ quân ra khỏi vùng nông thôn"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ - Diệm coi việc dồn dân lập 17.000 'Ấp chiến lược' là xương sống của 'Chiến tranh đặc biệt' nhằm bình định miền Nam trong 18 tháng."
  },
  {
    "id": "hist12_w24_q3",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Chiến thắng quân sự vang dội nào đầu năm 1963 đã mở ra khả năng đánh bại chiến thuật 'trực thăng vận' và 'thiết xa vận' của Mỹ trong 'Chiến tranh đặc biệt'?",
    "options": [
      "Chiến thắng Ấp Bắc (Mỹ Tho, 2-1-1963)",
      "Chiến thắng Vạn Tường (Quảng Ngãi, 1965)",
      "Chiến thắng Bình Giã (1964)",
      "Chiến thắng Đồng Xoài (1965)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trận Ấp Bắc (2-1-1963) lần đầu tiên quân giải phóng đánh bại cuộc hành quân quy mô lớn có trực thăng và xe thiết giáp M113 yểm trợ, dấy lên phong trào 'Thi đua Ấp Bắc, giết giặc lập công'."
  },
  {
    "id": "hist12_w24_q4",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Chiến thắng nào vào cuối năm 1964 - đầu năm 1965 đánh dấu bước phát triển mới của quân chủ lực miền Nam, làm phá sản cơ bản chiến lược 'Chiến tranh đặc biệt'?",
    "options": [
      "Chiến thắng Bình Giã (Bà Rịa, 12-1964), tiếp theo là Ba Gia và Đồng Xoài (1965)",
      "Chiến thắng Đường 9 - Nam Lào (1971)",
      "Chiến thắng Buôn Ma Thuột (1975)",
      "Chiến thắng Núi Thành (1965)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Bình Giã (12-1964), Ba Gia (5-1965), Đồng Xoài (6-1965) tiêu diệt nhiều đơn vị chủ lực Sài Gòn, làm phá sản hoàn toàn 'Chiến tranh đặc biệt'."
  },
  {
    "id": "hist12_w24_q5",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Để đối phó với chiến lược 'Chiến tranh đặc biệt', quân và dân miền Nam đã vận dụng phương châm đấu tranh kết hợp trên ba vùng chiến lược là:",
    "options": [
      "Tập trung toàn bộ dân cư vào đô thị",
      "Chỉ đấu tranh ngoại giao ở nước ngoài",
      "Rừng núi, nông thôn đồng bằng và đô thị; kết hợp ba mũi giáp công (chính trị, quân sự, binh vận)",
      "Chỉ đánh ở rừng núi, bỏ qua vùng đô thị"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phương châm 'hai chân' (chính trị - quân sự), 'ba mũi giáp công' (chính trị, quân sự, binh vận) trên cả ba vùng chiến lược tạo nên sức mạnh tổng hợp đánh bại 'Chiến tranh đặc biệt'."
  },
  {
    "id": "hist12_w24_q6",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Trên mặt trận đấu tranh chính trị ở các đô thị miền Nam năm 1963, phong trào nào đã làm rung chuyển và góp phần dẫn đến sự sụp đổ của chế độ Ngô Đình Diệm?",
    "options": [
      "Cuộc khởi nghĩa Nam Kỳ",
      "Cuộc tổng bãi công của công nhân mỏ Hòn Gai",
      "Phong trào Xô viết Nghệ - Tĩnh",
      "Phong trào đấu tranh của Phật tử, học sinh, sinh viên và các tầng lớp nhân dân (tiêu biểu là sự kiện Hòa thượng Thích Quảng Đức tự thiêu)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cuộc đấu tranh của tăng ni, Phật tử (6-1963), học sinh, sinh viên làm chính quyền Ngô Đình Diệm khủng hoảng trầm trọng và bị đảo chính lật đổ ngày 1-11-1963."
  },
  {
    "id": "hist12_w24_q7",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Trong giai đoạn 1961 - 1965, ở miền Bắc nhân dân ta thực hiện nhiệm vụ trọng tâm nào?",
    "options": [
      "Tiến hành công cuộc Đổi mới toàn diện",
      "Thực hiện Kế hoạch Nhà nước 5 năm lần thứ nhất (1961 - 1965) xây dựng cơ sở vật chất - kỹ thuật bước đầu của CNXH",
      "Ký kết Hiệp định Giơnevơ",
      "Thực hiện cải cách ruộng đất đợt 1"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thực hiện Nghị quyết Đại hội III, miền Bắc tiến hành Kế hoạch 5 năm lần thứ nhất (1961-1965) với các phong trào thi đua 'Duyên Hải', 'Đại Phong', 'Ba Nhất'."
  },
  {
    "id": "hist12_w24_q8",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Tháng 8-1964, Mỹ dựng lên 'Sự kiện Vịnh Bắc Bộ' nhằm mục đích gì?",
    "options": [
      "Yêu cầu Liên Hợp Quốc giải giáp quân đội Sài Gòn",
      "Tạo cớ leo thang đánh phá miền Bắc Việt Nam bằng không quân và hải quân",
      "Rút toàn bộ cố vấn quân sự khỏi miền Nam",
      "Ký kết hiệp ước thương mại với Việt Nam"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 5-8-1964, Mỹ dựng lên 'Sự kiện Vịnh Bắc Bộ' cho máy bay ném bom một số nơi ở miền Bắc, mở đầu cuộc chiến tranh phá hoại miền Bắc lần thứ nhất."
  },
  {
    "id": "hist12_w24_q9",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Biện pháp 'quốc sách Ấp chiến lược' của Mỹ - Diệm bị thất bại hoàn toàn chủ yếu là do:",
    "options": [
      "Nhân dân miền Nam kiên quyết bám đất, bám làng đấu tranh phá ấp chiến lược dưới nhiều hình thức",
      "Chính quyền Sài Gòn hết kinh phí mua dây thép gai",
      "Thiên tai làm sụp đổ toàn bộ hệ thống ấp",
      "Quân đội Mỹ rút hết về nước năm 1962"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Với tinh thần 'một tấc không đi, một li không rời', quần chúng nhân dân đã phá rã hàng nghìn ấp chiến lược, biến ấp chiến lược thành làng chiến đấu."
  },
  {
    "id": "hist12_w24_q10",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh đặc biệt\" của Mỹ ở miền Nam (1961 - 1965)",
    "question": "Trong chiến lược 'Chiến tranh đặc biệt', hai chiến thuật mới nào được Mỹ sử dụng rộng rãi hòng cơ động nhanh lực lượng Sài Gòn?",
    "options": [
      "'Trực thăng vận' và 'Thiết xa vận'",
      "'Đánh nhanh thắng nhanh' và 'Vườn không nhà trống'",
      "'Vây lấn' bằng pháo binh hạng nặng",
      "'Chiến tranh chớp nhoáng' bằng tàu ngầm"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ trang bị hàng trăm máy bay trực thăng và xe bọc thép M113 để thực hiện chiến thuật 'trực thăng vận' và 'thiết xa vận', nhưng đã bị đánh bại từ trận Ấp Bắc."
  },
  {
    "id": "hist12_w25_q1",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Điểm khác biệt căn bản nhất của chiến lược 'Chiến tranh cục bộ' (1965 - 1968) so với 'Chiến tranh đặc biệt' (1961 - 1965) của Mỹ là:",
    "options": [
      "Chấm dứt ném bom miền Bắc để đàm phán hòa bình ngay từ năm 1965",
      "Đưa quân viễn chinh Mỹ và quân các nước đồng minh trực tiếp vào tham chiến làm lực lượng nòng cốt, kết hợp mở rộng chiến tranh phá hoại miền Bắc",
      "Chỉ sử dụng cố vấn Mỹ và quân đội Sài Gòn",
      "Mỹ rút toàn bộ quân đội về nước và chỉ viện trợ kinh tế"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "'Chiến tranh cục bộ' được tiến hành bằng quân Mỹ (lúc cao nhất hơn 50 vạn), quân chư hầu và quân Sài Gòn, đồng thời mở rộng chiến tranh phá hoại miền Bắc."
  },
  {
    "id": "hist12_w25_q2",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Chiến thắng mở đầu chứng minh quân dân miền Nam hoàn toàn có khả năng đánh thắng quân viễn chinh Mỹ trong 'Chiến tranh cục bộ' là:",
    "options": [
      "Chiến thắng Điện Biên Phủ (1954)",
      "Chiến thắng Vạn Tường (Quảng Ngãi, 8-1965)",
      "Chiến thắng Xuân Lộc (1975)",
      "Chiến thắng Ấp Bắc (1963)"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trận Vạn Tường (18-8-1965) được coi là 'Ấp Bắc' đối với quân Mỹ, mở đầu cao trào 'Tìm Mỹ mà đánh, lùng ngụy mà diệt'."
  },
  {
    "id": "hist12_w25_q3",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Trong hai mùa khô 1965 - 1966 và 1966 - 1967, quân Mỹ mở hai cuộc phản công chiến lược quy mô lớn (tiêu biểu là cuộc hành quân Gian-xơn Xi-ty đánh vào chiến khu Dương Minh Châu) nhằm mục tiêu:",
    "options": [
      "'Tìm diệt' quân chủ lực và cơ quan đầu não cách mạng miền Nam, kết hợp 'bình định' nông thôn",
      "Rút quân an toàn qua cảng Sài Gòn",
      "Bảo vệ tuyến biên giới Lào - Thái Lan",
      "Đánh chiếm Thủ đô Hà Nội"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Âm mưu chiến lược 'hai gọng kìm' của Mỹ là 'tìm diệt' chủ lực giải phóng và 'bình định' vùng nông thôn, nhưng đều bị quân dân miền Nam đánh bại."
  },
  {
    "id": "hist12_w25_q4",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968 của quân dân miền Nam tập trung đánh vào đâu?",
    "options": [
      "Đánh sang lãnh thổ Thái Lan",
      "Chỉ đánh vào các đồn biên phòng vùng núi xa xôi",
      "Chỉ đánh trên mặt trận biển Đông",
      "Hầu hết các đô thị lớn nhỏ ở miền Nam, đánh thẳng vào cơ quan đầu não của Mỹ - Sài Gòn (như Tòa Đại sứ Mỹ, Dinh Độc Lập, Bộ Tổng tham mưu)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đêm 30 rạng sáng 31-1-1968 (Tết Mậu Thân), quân giải phóng đồng loạt tiến công vào 4/6 thành phố lớn và hàng loạt thị xã, đánh trúng các cơ quan đầu não địch."
  },
  {
    "id": "hist12_w25_q5",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Ý nghĩa lịch sử quan trọng nhất của Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 là:",
    "options": [
      "Kết thúc hoàn toàn sự tồn tại của chính quyền Sài Gòn",
      "Làm lung lay tận gốc ý chí xâm lược của đế quốc Mỹ, buộc Mỹ phải tuyên bố 'phi Mỹ hóa' chiến tranh, ngừng ném bom miền Bắc không điều kiện và chấp nhận đàm phán ở Pari",
      "Giải phóng hoàn toàn miền Nam Việt Nam trong năm 1968",
      "Buộc Mỹ phải ký ngay Hiệp định Pari năm 1968"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tết Mậu Thân 1968 làm phá sản chiến lược 'Chiến tranh cục bộ', buộc Tổng thống Mỹ Giôn-xơn tuyên bố ngừng ném bom miền Bắc từ vĩ tuyến 20 trở ra (3-1968), ngừng hoàn toàn (11-1968) và ngồi vào bàn đàm phán Pari."
  },
  {
    "id": "hist12_w25_q6",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Ở miền Bắc (1965 - 1968), trong cuộc chiến đấu chống chiến tranh phá hoại lần thứ nhất của Mỹ, khẩu hiệu thể hiện quyết tâm bảo đảm mạch máu giao thông chi viện miền Nam là:",
    "options": [
      "'Xe chưa qua, nhà không tiếc' và 'Nhằm thẳng quân thù mà bắn'",
      "'Đoàn kết, đoàn kết, đại đoàn kết'",
      "'Người cày có ruộng'",
      "'Toàn dân kháng chiến, toàn diện kháng chiến'"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thanh niên xung phong, công nhân giao thông và nhân dân miền Bắc với tinh thần 'Xe chưa qua, nhà không tiếc' giữ vững tuyến chi viện vào Nam."
  },
  {
    "id": "hist12_w25_q7",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Hai phong trào thi đua nổi tiếng của thanh niên và phụ nữ miền Bắc trong thời kỳ chống Mỹ cứu nước là:",
    "options": [
      "'Hai tốt' và 'Đại Phong'",
      "'Thanh niên lập nghiệp'",
      "'Ba sẵn sàng' (thanh niên) và 'Ba đảm đang' (phụ nữ)",
      "'Ba nhất' và 'Duyên Hải'"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phong trào 'Ba sẵn sàng' của thanh niên và 'Ba đảm đang' của phụ nữ đã huy động sức mạnh to lớn cho tiền tuyến và bảo vệ hậu phương."
  },
  {
    "id": "hist12_w25_q8",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Vì sao chiến thắng Vạn Tường (8-1965) được coi là sự kiện có ý nghĩa tương tự trận Ấp Bắc (1963)?",
    "options": [
      "Vì cả hai trận đều diễn ra sau Hiệp định Pari",
      "Vì cả hai trận đều diễn ra ở tỉnh Bến Tre",
      "Vì Vạn Tường chứng minh quân dân miền Nam đủ sức đánh bại quân viễn chinh Mỹ ngay từ trận đầu, cũng như Ấp Bắc chứng minh đánh bại được chiến thuật mới của quân Sài Gòn",
      "Vì cả hai trận đều sử dụng không quân chiến lược"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ấp Bắc (1963) mở đầu khả năng thắng 'Chiến tranh đặc biệt', còn Vạn Tường (1965) mở đầu khả năng thắng quân Mỹ trong 'Chiến tranh cục bộ'."
  },
  {
    "id": "hist12_w25_q9",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Tháng 5-1968, cuộc đàm phán chính thức giữa đại diện Chính phủ Việt Nam Dân chủ Cộng hòa và đại diện Chính phủ Mỹ bắt đầu diễn ra tại:",
    "options": [
      "Pari (Pháp)",
      "Giơnevơ (Thụy Sĩ)",
      "Băng Cốc (Thái Lan)",
      "Bắc Kinh (Trung Quốc)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 13-5-1968, Hội nghị hai bên (sau mở rộng thành 4 bên năm 1969) chính thức khai mạc tại Pari."
  },
  {
    "id": "hist12_w25_q10",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đánh bại chiến lược \"Chiến tranh cục bộ\" và Cuộc Tổng tiến công Mậu Thân 1968",
    "question": "Trong hai cuộc phản công mùa khô (1965-1966 và 1966-1967), lực lượng vũ trang giải phóng miền Nam đã:",
    "options": [
      "Rút toàn bộ về phòng ngự ở miền Bắc",
      "Mất toàn bộ vùng giải phóng ở Tây Nguyên",
      "Bẻ gãy cả hai cuộc phản công chiến lược của Mỹ, bảo toàn cơ quan đầu não và giữ vững thế chủ động trên chiến trường",
      "Chỉ đấu tranh bằng con đường ngoại giao"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Quân và dân miền Nam đã đánh bại hoàn toàn hai cuộc phản công mùa khô với hàng loạt chiến dịch càn quét lớn của Mỹ - Sài Gòn."
  },
  {
    "id": "hist12_w26_q1",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Từ năm 1969, Tổng thống Mỹ R. Ních-xơn thực hiện chiến lược 'Việt Nam hóa chiến tranh' với âm mưu cốt lõi nào?",
    "options": [
      "Công nhận Chính phủ Cách mạng lâm thời miền Nam ngay năm 1969",
      "Chấm dứt hoàn toàn viện trợ cho chính quyền Sài Gòn",
      "Đưa thêm 50 vạn quân Mỹ sang miền Nam",
      "'Dùng người Việt đánh người Việt' bằng cách rút dần quân Mỹ, tăng cường quân đội Sài Gòn làm lực lượng nòng cốt với hỏa lực và cố vấn Mỹ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "'Việt Nam hóa chiến tranh' là chiến lược thay đổi màu da trên xác chết, giảm xương máu người Mỹ nhưng vẫn duy trì sự thống trị thực dân mới qua quân đội Sài Gòn."
  },
  {
    "id": "hist12_w26_q2",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Tháng 6-1969, sự kiện chính trị trọng đại nào đã diễn ra tại miền Nam Việt Nam?",
    "options": [
      "Quân Mỹ rút hết hoàn toàn khỏi miền Nam",
      "Tổng tuyển cử thống nhất đất nước được tổ chức",
      "Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam được thành lập",
      "Mặt trận Việt Minh được thành lập"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 6-6-1969, Đại hội đại biểu quốc dân miền Nam bầu ra Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam do kiến trúc sư Huỳnh Tấn Phát làm Chủ tịch."
  },
  {
    "id": "hist12_w26_q3",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Trong chiến đấu chống chiến lược 'Việt Nam hóa chiến tranh' (1969 - 1972), chiến thắng nào năm 1971 đã bẻ gãy cuộc hành quân 'Lam Sơn 719' của Mỹ - Sài Gòn nhằm cắt đứt đường Hồ Chí Minh?",
    "options": [
      "Chiến thắng Đường 9 - Nam Lào (1971)",
      "Chiến thắng Tây Nguyên (1975)",
      "Chiến thắng Biên giới (1950)",
      "Chiến thắng Vạn Tường (1965)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đầu năm 1971, liên quân Việt - Lào đập tan cuộc hành quân 'Lam Sơn 719' tại Đường 9 - Nam Lào, giữ vững tuyến chi viện chiến lược Trường Sơn."
  },
  {
    "id": "hist12_w26_q4",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Cuộc Tiến công chiến lược năm 1972 của quân ta diễn ra từ ngày 30-3-1972, chọc thủng 3 phòng tuyến mạnh nhất của địch ở:",
    "options": [
      "Hà Nội, Hải Phòng và Quảng Ninh",
      "Quảng Trị, Tây Nguyên và Đông Nam Bộ",
      "Huế, Đà Nẵng và Nha Trang",
      "Cần Thơ, Cà Mau và Phú Quốc"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Quân ta mở cuộc Tiến công chiến lược năm 1972 trên 3 hướng chính: Quảng Trị (làm hướng chủ yếu), Tây Nguyên và Đông Nam Bộ, chọc thủng các phòng tuyến kiên cố của địch."
  },
  {
    "id": "hist12_w26_q5",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Cuộc Tiến công chiến lược năm 1972 thắng lợi to lớn đã buộc Mỹ phải thực hiện hành động nào?",
    "options": [
      "Ký ngay Hiệp định Pari vào tháng 4-1972",
      "Ngừng toàn bộ viện trợ cho chính quyền Nguyễn Văn Thiệu",
      "Thừa nhận sự thất bại của chiến lược 'Việt Nam hóa chiến tranh', nhưng lại tiến hành chiến tranh phá hoại miền Bắc lần thứ hai",
      "Đưa quân bộ binh Mỹ đổ bộ ra miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng 1972 giáng đòn quyết định vào 'Việt Nam hóa chiến tranh', buộc Mỹ phải quay lại đàm phán nhưng ngoan cố ném bom phá hoại miền Bắc lần hai để gây sức ép."
  },
  {
    "id": "hist12_w26_q6",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Trận 'Điện Biên Phủ trên không' diễn ra trong 12 ngày đêm lịch sử từ ngày 18 đến 29-12-1972 chủ yếu trên bầu trời:",
    "options": [
      "Đà Nẵng và Huế",
      "Vùng biên giới Tây Nam",
      "Sài Gòn và Cần Thơ",
      "Hà Nội, Hải Phòng và một số địa phương lân cận ở miền Bắc"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ mở cuộc tập kích đường không chiến lược bằng siêu pháo đài bay B-52 (chiến dịch Linebacker II) vào Hà Nội, Hải Phòng trong 12 ngày đêm cuối tháng 12-1972."
  },
  {
    "id": "hist12_w26_q7",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Trong 12 ngày đêm cuối năm 1972 ('Điện Biên Phủ trên không'), quân dân miền Bắc đã lập chiến công vang dội bắn rơi tổng cộng bao nhiêu máy bay Mỹ (trong đó có bao nhiêu B-52)?",
    "options": [
      "81 máy bay, trong đó có 34 chiếc B-52",
      "10 máy bay, trong đó có 2 chiếc B-52",
      "50 máy bay, không có chiếc B-52 nào",
      "200 máy bay, trong đó có 100 chiếc B-52"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Quân dân miền Bắc bắn rơi 81 máy bay hiện đại của Mỹ (có 34 B-52 và 5 F-111), đập tan uy thế không quân chiến lược Hoa Kỳ."
  },
  {
    "id": "hist12_w26_q8",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Ý nghĩa quyết định trực tiếp của chiến thắng 'Điện Biên Phủ trên không' (12-1972) là:",
    "options": [
      "Lật đổ ngay chính quyền Nguyễn Văn Thiệu ở Sài Gòn",
      "Chấm dứt hoàn toàn Chiến tranh lạnh trên thế giới",
      "Buộc Mỹ phải tuyên bố ngừng hẳn các hoạt động chống phá miền Bắc và ký Hiệp định Pari ngày 27-1-1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
      "Giải phóng hoàn toàn miền Nam ngay trong tháng 1-1973"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thắng lợi của 12 ngày đêm 'Điện Biên Phủ trên không' là đòn quyết định buộc Mỹ phải trở lại bàn đàm phán và ký Hiệp định Pari (27-1-1973)."
  },
  {
    "id": "hist12_w26_q9",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Vì sao trận thắng 12 ngày đêm tháng 12-1972 được gọi là trận 'Điện Biên Phủ trên không'?",
    "options": [
      "Vì có sự tham gia của không quân Pháp",
      "Vì trận đánh diễn ra trên bầu trời thung lũng Điện Biên Phủ",
      "Vì diễn ra đúng vào ngày 7-5-1972",
      "Vì tính chất quyết chiến chiến lược trên mặt trận phòng không, đập tan con bài chủ lực B-52 của Mỹ và buộc địch phải ký Hiệp định Pari giống như Điện Biên Phủ 1954 buộc Pháp ký Hiệp định Giơnevơ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cả hai chiến thắng đều mang tính chất quyết chiến chiến lược, đánh bại ý chí ngoan cố cuối cùng của kẻ thù trên bàn đàm phán."
  },
  {
    "id": "hist12_w26_q10",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đánh bại chiến lược \"Việt Nam hóa chiến tranh\" và trận \"Điện Biên Phủ trên không\" 1972",
    "question": "Nhận thấy Mỹ mở rộng chiến tranh sang Campuchia và Lào (1970) nhằm thực hiện 'Đông Dương hóa chiến tranh', Hội nghị cấp cao ba nước Đông Dương (4-1970) đã khẳng định:",
    "options": [
      "Mỗi nước tự đàm phán riêng rẽ không liên quan nhau",
      "Quyết tâm đoàn kết chiến đấu chống kẻ thù chung là đế quốc Mỹ và tay sai",
      "Thành lập liên minh quân sự với Mỹ",
      "Ngừng mọi hoạt động quân sự ở vùng biên giới"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hội nghị cấp cao ba nước Đông Dương (4-1970) thắt chặt tình đoàn kết chiến đấu của nhân dân Việt Nam - Lào - Campuchia."
  },
  {
    "id": "hist12_w27_q1",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Hiệp định Pari về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký kết chính thức vào ngày nào?",
    "options": [
      "21-7-1954",
      "30-4-1975",
      "27-1-1973",
      "18-12-1972"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 27-1-1973, Hiệp định Pari được ký kết chính thức giữa 4 bên (Việt Nam Dân chủ Cộng hòa, Chính phủ Cách mạng lâm thời CHMNVN, Hoa Kỳ và Việt Nam Cộng hòa)."
  },
  {
    "id": "hist12_w27_q2",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Nội dung nào sau đây là thắng lợi quan trọng hàng đầu về mặt chính trị và chủ quyền quốc gia trong Hiệp định Pari năm 1973?",
    "options": [
      "Chia đôi vĩnh viễn đất nước Việt Nam làm hai quốc gia riêng biệt",
      "Hoa Kỳ và các nước khác tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam",
      "Quân đội Mỹ tiếp tục được đóng căn cứ lâu dài tại Đà Nẵng và Cam Ranh",
      "Giải tán lực lượng vũ trang giải phóng miền Nam"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Điều 1 của Hiệp định Pari khẳng định Hoa Kỳ và các nước tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam."
  },
  {
    "id": "hist12_w27_q3",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Theo điều khoản quân sự của Hiệp định Pari năm 1973, Hoa Kỳ cam kết thực hiện điều gì trong vòng 60 ngày kể từ khi ký Hiệp định?",
    "options": [
      "Chấm dứt mọi hoạt động quân sự chống miền Bắc, rút hết quân đội Mỹ và quân đồng minh ra khỏi miền Nam Việt Nam, tháo gỡ mìn ở vùng biển miền Bắc",
      "Tăng thêm 10 vạn cố vấn quân sự tại Sài Gòn",
      "Chuyển toàn bộ quân đội Mỹ từ miền Nam ra đóng ở miền Bắc",
      "Tổ chức tổng tuyển cử ngay trong vòng 30 ngày"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ phải chấm dứt dính líu quân sự, rút hết quân viễn chinh và chư hầu (đến 29-3-1973 người lính Mỹ cuối cùng rút khỏi miền Nam)."
  },
  {
    "id": "hist12_w27_q4",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Theo Hiệp định Pari 1973, ở miền Nam Việt Nam công nhận thực tế tồn tại của:",
    "options": [
      "Chỉ một chính quyền duy nhất là Việt Nam Cộng hòa",
      "Chính quyền quân quản do Pháp lãnh đạo",
      "Hai chính quyền, hai quân đội, hai vùng kiểm soát và ba lực lượng chính trị",
      "Quân đội Liên Hợp Quốc tiếp quản toàn bộ miền Nam"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hiệp định Pari thừa nhận thực tế ở miền Nam có hai chính quyền (Chính phủ Cách mạng lâm thời CHMNVN và chính quyền Sài Gòn), hai quân đội, hai vùng kiểm soát và ba lực lượng chính trị."
  },
  {
    "id": "hist12_w27_q5",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Ý nghĩa lịch sử to lớn nhất của Hiệp định Pari năm 1973 đối với sự nghiệp kháng chiến chống Mỹ, cứu nước của nhân dân ta là:",
    "options": [
      "Thống nhất hai miền Nam - Bắc ngay đầu năm 1973",
      "Là thắng lợi lịch sử của sự kết hợp đấu tranh quân sự, chính trị, ngoại giao; tạo ra bước ngoặt mới làm thay đổi so sánh lực lượng có lợi cho cách mạng ('đánh cho Mỹ cút'), mở ra thời cơ tiến lên giải phóng hoàn toàn miền Nam",
      "Hoàn thành trọn vẹn mục tiêu 'đánh cho Mỹ cút, đánh cho ngụy nhào'",
      "Chấm dứt hoàn toàn chiến tranh trên thực địa ngay trong năm 1973"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hiệp định Pari đánh dấu thắng lợi mục tiêu 'đánh cho Mỹ cút', làm chỗ dựa của chính quyền Sài Gòn sụp đổ, tạo thế và lực thuận lợi để ta tiến lên 'đánh cho ngụy nhào'."
  },
  {
    "id": "hist12_w27_q6",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Điểm giống nhau cơ bản giữa Hiệp định Giơnevơ (1954) và Hiệp định Pari (1973) là:",
    "options": [
      "Đều được ký kết sau những thắng lợi quân sự quyết định trên chiến trường và buộc đối phương phải công nhận các quyền dân tộc cơ bản của nhân dân Việt Nam",
      "Đều buộc quân đội ta phải tập kết chuyển quân ra miền Bắc",
      "Đều quy định chia cắt đất nước tại vĩ tuyến 17",
      "Đều không có sự tham gia đàm phán của đại diện miền Nam"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cả hai hiệp định đều là văn bản pháp lý quốc tế công nhận các quyền dân tộc cơ bản của Việt Nam, giành được nhờ thắng lợi quyết định trên chiến trường."
  },
  {
    "id": "hist12_w27_q7",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Điểm khác biệt quan trọng và thuận lợi hơn của Hiệp định Pari (1973) so với Hiệp định Giơnevơ (1954) đối với lực lượng cách mạng ở miền Nam là:",
    "options": [
      "Không có sự tham gia của chính quyền miền Nam tại bàn đàm phán",
      "Mỹ được phép giữ lại 10 vạn quân ở miền Nam trong 2 năm",
      "Lực lượng vũ trang giải phóng miền Nam vẫn được giữ nguyên tại chỗ (không phải tập kết ra Bắc) cùng vùng giải phóng rộng lớn",
      "Hiệp định Pari do Liên Xô và Trung Quốc ký thay Việt Nam"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tại Hiệp định Pari 1973, quân giải phóng ở lại tại chỗ, giữ vững vùng giải phóng và thế trận cài răng lược, tạo bàn đạp trực tiếp cho Tổng tiến công 1975."
  },
  {
    "id": "hist12_w27_q8",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Ngay sau khi Hiệp định Pari được ký kết, thái độ và hành động của Mỹ và chính quyền Nguyễn Văn Thiệu là:",
    "options": [
      "Tổ chức tổng tuyển cử tự do cùng Chính phủ Cách mạng lâm thời",
      "Nghiêm chỉnh thi hành mọi điều khoản hòa giải dân tộc",
      "Trắng trợn phá hoại Hiệp định, tiếp tục thực hiện chiến dịch 'tràn ngập lãnh thổ', mở các cuộc hành quân bình định lấn chiếm vùng giải phóng",
      "Tự nguyện giải tán quân đội Sài Gòn"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỹ vẫn giữ lại hơn 2 vạn cố vấn quân sự trá hình và viện trợ cho Nguyễn Văn Thiệu hô hào '4 không', mở chiến dịch lấn chiếm vùng giải phóng."
  },
  {
    "id": "hist12_w27_q9",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Trước hành động phá hoại Hiệp định Pari của chính quyền Sài Gòn, Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 21 (7-1973) đã khẳng định:",
    "options": [
      "Kẻ thù vẫn là đế quốc Mỹ và chính quyền Sài Gòn; con đường cách mạng miền Nam vẫn là con đường bạo lực cách mạng, kiên quyết phản công và tiến công",
      "Tạm ngừng đấu tranh vũ trang để chờ chính quyền Sài Gòn tự sụp đổ",
      "Chỉ đấu tranh ngoại giao tại Hội đồng Bảo an Liên Hợp Quốc",
      "Chấp nhận chia cắt lâu dài hai miền Nam - Bắc"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nghị quyết Hội nghị Trung ương 21 (7-1973) kịp thời uốn nắm tư tưởng, khẳng định tiếp tục con đường bạo lực cách mạng, giành thế chủ động tiến công."
  },
  {
    "id": "hist12_w27_q10",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiệp định Pari năm 1973 về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
    "question": "Nhà ngoại giao xuất sắc giữ vai trò Cố vấn đặc biệt của đoàn Việt Nam Dân chủ Cộng hòa tại Hội nghị Pari (trực tiếp đàm phán bí mật với H. Kít-xin-giơ) là:",
    "options": [
      "Nguyễn Duy Trinh",
      "Nguyễn Thị Bình",
      "Xuân Thủy",
      "Lê Đức Thọ"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đồng chí Lê Đức Thọ (Cố vấn đặc biệt) cùng Bộ trưởng Xuân Thủy và Bộ trưởng Nguyễn Thị Bình (trưởng đoàn Chính phủ Cách mạng lâm thời) đã đấu tranh kiên cường tại Hội nghị Pari."
  },
  {
    "id": "hist12_w28_q1",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Cuối năm 1974 - đầu năm 1975, chiến thắng nào ở miền Đông Nam Bộ đã thể hiện rõ sự suy yếu của quân đội Sài Gòn và khả năng can thiệp trở lại rất hạn chế của Mỹ, góp phần củng cố quyết tâm giải phóng miền Nam của Bộ Chính trị?",
    "options": [
      "Chiến thắng Bình Giã (1964)",
      "Chiến thắng Ấp Bắc (1963)",
      "Chiến thắng Đường 14 - Phước Long (1-1975)",
      "Chiến thắng Vạn Tường (1965)"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Đường 14 - Phước Long (6-1-1975) giải phóng hoàn toàn một tỉnh đầu tiên ở miền Nam; Mỹ chỉ phản ứng yếu ớt, chứng tỏ thế và lực ta đã vượt trội."
  },
  {
    "id": "hist12_w28_q2",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Hội nghị Bộ Chính trị Trung ương Đảng (cuối 1974 - đầu 1975) đề ra kế hoạch giải phóng hoàn toàn miền Nam trong 2 năm (1975 - 1976), nhưng đồng thời nhấn mạnh điều gì nếu thời cơ đến?",
    "options": [
      "'Nếu thời cơ đến vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam trong năm 1975'",
      "'Chờ quân đội Liên Hợp Quốc hỗ trợ mới tổng tiến công'",
      "'Chỉ giải phóng khu vực Tây Nguyên rồi dừng lại đàm phán'",
      "'Dù thời cơ có đến cũng kiên quyết chờ đến hết năm 1976'"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Kế hoạch chiến lược thể hiện sự nhạy bén, linh hoạt tuyệt vời của Bộ Chính trị: sẵn sàng chớp thời cơ để rút ngắn thời gian giải phóng hoàn toàn miền Nam ngay trong năm 1975."
  },
  {
    "id": "hist12_w28_q3",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Cuộc Tổng tiến công và nổi dậy Xuân 1975 mở đầu bằng chiến dịch nào và bằng trận đánh then chốt mở màn ở đâu?",
    "options": [
      "Chiến dịch Hồ Chí Minh với trận đánh vào Dinh Độc Lập",
      "Chiến dịch Tây Nguyên với trận then chốt mở màn đánh chiếm thị xã Buôn Ma Thuột (10-3-1975)",
      "Chiến dịch Đường 9 - Nam Lào",
      "Chiến dịch Huế - Đà Nẵng với trận đánh vào cố đô Huế"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến dịch Tây Nguyên (4-3 đến 24-3-1975) mở đầu Tổng tiến công Xuân 1975; trận đánh Buôn Ma Thuột (10-3-1975) thắng lợi tạo phản ứng dây chuyền làm tan rã hệ thống phòng thủ địch."
  },
  {
    "id": "hist12_w28_q4",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Sau thắng lợi của Chiến dịch Tây Nguyên và Chiến dịch Huế - Đà Nẵng (3-1975), Bộ Chính trị đã nhận định thời cơ chiến lược mới và quyết định:",
    "options": [
      "Giải phóng hoàn toàn miền Nam trước mùa mưa (trước tháng 5-1975), với chiến dịch quyết định mang tên Chiến dịch Hồ Chí Minh",
      "Chỉ bao vây kinh tế thành phố Sài Gòn",
      "Kéo dài kế hoạch giải phóng sang năm 1977",
      "Tạm dừng tiến công ở đèo Hải Vân để củng cố lực lượng"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 14-4-1975, Bộ Chính trị đồng ý đặt tên chiến dịch giải phóng Sài Gòn - Gia Định là Chiến dịch Hồ Chí Minh với phương châm 'Thần tốc, táo bạo, bất ngờ, chắc thắng'."
  },
  {
    "id": "hist12_w28_q5",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Chiến dịch Hồ Chí Minh lịch sử diễn ra trong thời gian nào?",
    "options": [
      "Từ ngày 26-4-1975 đến ngày 30-4-1975",
      "Từ ngày 4-3-1975 đến ngày 24-3-1975",
      "Từ ngày 13-3-1954 đến ngày 7-5-1954",
      "Từ ngày 21-3-1975 đến ngày 29-3-1975"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "17 giờ ngày 26-4-1975, 5 cánh quân ta nổ súng mở màn Chiến dịch Hồ Chí Minh; đến 11 giờ 30 phút ngày 30-4-1975, lá cờ cách mạng tung bay trên nóc Dinh Độc Lập."
  },
  {
    "id": "hist12_w28_q6",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Tỉnh cuối cùng ở đất liền miền Nam được giải phóng vào ngày 2-5-1975 là tỉnh nào?",
    "options": [
      "Châu Đốc (An Giang ngày nay)",
      "Cần Thơ",
      "Cà Mau",
      "Tây Ninh"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 2-5-1975, Châu Đốc (tỉnh cuối cùng ở đất liền miền Nam) được giải phóng; trước đó và ngay sau đó các đảo, quần đảo (trong đó có Trường Sa) cũng được giải phóng."
  },
  {
    "id": "hist12_w28_q7",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Chiến thắng của cuộc kháng chiến chống Mỹ, cứu nước (1954 - 1975) có ý nghĩa lịch sử vĩ đại như thế nào đối với dân tộc Việt Nam?",
    "options": [
      "Mở đầu cuộc kháng chiến chống thực dân Pháp",
      "Kết thúc 21 năm chống Mỹ và 30 năm chiến tranh giải phóng dân tộc, chấm dứt vĩnh viễn ách thống trị của chủ nghĩa đế quốc, hoàn thành cách mạng dân tộc dân chủ nhân dân, thống nhất đất nước và đưa cả nước đi lên CNXH",
      "Đưa Việt Nam trở thành nước thuộc địa kiểu mới",
      "Chỉ giải phóng được khu vực miền Trung và Tây Nguyên"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại thắng mùa Xuân 1975 kết thúc thắng lợi trọn vẹn cuộc kháng chiến chống Mỹ, cứu nước, mở ra kỷ nguyên mới: kỷ nguyên độc lập, thống nhất, đi lên CNXH."
  },
  {
    "id": "hist12_w28_q8",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Trên mặt trận Xuân Lộc (cửa ngõ phía Đông vào Sài Gòn, từ 9 đến 21-4-1975), quân dân ta đã đập tan tuyến phòng thủ được Mỹ - Sài Gòn mệnh danh là:",
    "options": [
      "'Tập đoàn cứ điểm bất khả xâm phạm'",
      "'Cánh cửa thép' bảo vệ Sài Gòn",
      "'Hành lang Đông - Tây'",
      "'Phòng tuyến MacNamara'"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Xuân Lộc đập tan 'cánh cửa thép' phía Đông Bắc Sài Gòn, mở toang đường cho đại quân ta tiến vào giải phóng Sài Gòn."
  },
  {
    "id": "hist12_w28_q9",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Nguyên nhân quan trọng nhất mang tính quyết định mọi thắng lợi của nhân dân ta trong kháng chiến chống Mỹ, cứu nước là:",
    "options": [
      "Sự rút lui tự nguyện của chính quyền Sài Gòn",
      "Viện trợ tài chính từ các nước Tây Âu",
      "Sự lãnh đạo sáng suốt của Đảng Cộng sản Việt Nam đứng đầu là Chủ tịch Hồ Chí Minh với đường lối chính trị, quân sự đúng đắn, độc lập, tự chủ",
      "Điều kiện địa hình rừng núi hiểm trở ở miền Nam"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sự lãnh đạo tài tình của Đảng và Chủ tịch Hồ Chí Minh, kết hợp sức mạnh dân tộc với sức mạnh thời đại là nhân tố quyết định hàng đầu."
  },
  {
    "id": "hist12_w28_q10",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cuộc Tổng tiến công và nổi dậy Xuân 1975: Chiến dịch Hồ Chí Minh lịch sử",
    "question": "Tháng 4-1975, cùng với Chiến dịch Hồ Chí Minh trên đất liền, Hải quân nhân dân Việt Nam đã phối hợp giải phóng quần đảo nào trên Biển Đông?",
    "options": [
      "Quần đảo Hoàng Sa",
      "Quần đảo Hawaii",
      "Đảo Guam",
      "Quần đảo Trường Sa (các đảo Song Tử Tây, Sơn Ca, Nam Yết, Sinh Tồn, Trường Sa...)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Từ ngày 14 đến 29-4-1975, lực lượng Hải quân và quân khu 5 đã giải phóng các đảo thuộc quần đảo Trường Sa, khẳng định chủ quyền thiêng liêng của Tổ quốc."
  },
  {
    "id": "hist12_w29_q1",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Sau Đại thắng mùa Xuân 1975, nhiệm vụ cấp bách hàng đầu đặt ra cho cả nước trên lĩnh vực chính trị - nhà nước là:",
    "options": [
      "Gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
      "Hoàn thành thống nhất đất nước về mặt nhà nước",
      "Xóa bỏ hoàn toàn khu vực kinh tế quốc doanh",
      "Tiến hành công cuộc Đổi mới cơ chế thị trường"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Dù đất nước đã thống nhất về mặt lãnh thổ, nhưng về mặt nhà nước vẫn còn tồn tại hai chính quyền ở hai miền nên cần khẩn trương thống nhất về mặt nhà nước."
  },
  {
    "id": "hist12_w29_q2",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Cuộc Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam thống nhất (Quốc hội khóa VI) được tổ chức trên phạm vi cả nước vào ngày nào?",
    "options": [
      "25-4-1976",
      "2-7-1976",
      "30-4-1975",
      "15-11-1975"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 25-4-1976, hơn 23 triệu cử tri cả nước đi bỏ phiếu bầu Quốc hội chung (khóa VI) — biểu tượng của ý chí thống nhất dân tộc."
  },
  {
    "id": "hist12_w29_q3",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Tại kỳ họp thứ nhất Quốc hội khóa VI (tháng 6 - 7/1976), Quốc hội đã quyết định đổi tên nước ta thành gì và chọn thủ đô là thành phố nào?",
    "options": [
      "Nước Cộng hòa xã hội chủ nghĩa Việt Nam, Thủ đô là Hà Nội (Sài Gòn - Gia Định đổi tên thành Thành phố Hồ Chí Minh)",
      "Nước Việt Nam Dân chủ Cộng hòa, Thủ đô là Huế",
      "Cộng hòa miền Nam Việt Nam, Thủ đô là Sài Gòn",
      "Liên bang Đông Dương, Thủ đô là Hà Nội"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 2-7-1976, Quốc hội khóa VI thông qua tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam, Quốc kỳ, Quốc huy, Quốc ca, Thủ đô Hà Nội và đổi tên Sài Gòn - Gia Định thành TP. Hồ Chí Minh."
  },
  {
    "id": "hist12_w29_q4",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Đại hội đại biểu toàn quốc lần thứ IV của Đảng (12-1976) đã quyết định đổi tên Đảng Lao động Việt Nam thành:",
    "options": [
      "Đảng Dân chủ Việt Nam",
      "Đảng Cộng sản Việt Nam",
      "Đảng Xã hội Việt Nam",
      "Đảng Cộng sản Đông Dương"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội IV (12-1976) đổi tên Đảng thành Đảng Cộng sản Việt Nam, bầu đồng chí Lê Duẩn làm Tổng Bí thư và đề ra đường lối xây dựng CNXH trên phạm vi cả nước."
  },
  {
    "id": "hist12_w29_q5",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Trong giai đoạn 1975 - 1979, nhân dân Việt Nam đã phải tiến hành hai cuộc chiến tranh bảo vệ Tổ quốc ở hai đầu đất nước chống lại:",
    "options": [
      "Quân đội Mỹ quay trở lại tái chiếm miền Nam",
      "Tập đoàn Pôn Pốt ở biên giới Tây Nam và quân xâm lược ở biên giới phía Bắc (2-1979)",
      "Quân đội Anh và quân Tưởng Giới Thạch",
      "Thực dân Pháp và phát xít Nhật"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Từ 1975-1979, quân dân ta chiến đấu bảo vệ biên giới Tây Nam (cùng nhân dân Campuchia lật đổ chế độ diệt chủng Khmer Đỏ ngày 7-1-1979) và bảo vệ biên giới phía Bắc (2-1979)."
  },
  {
    "id": "hist12_w29_q6",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Nguyên nhân chủ yếu dẫn đến tình trạng khủng hoảng kinh tế - xã hội nghiêm trọng ở nước ta vào cuối thập niên 1970 - đầu thập niên 1980 là:",
    "options": [
      "Do thiếu nguồn lao động trẻ trong độ tuổi làm việc",
      "Do tốc độ đô thị hóa diễn ra quá nhanh ở nông thôn",
      "Hậu quả nặng nề của chiến tranh, bị bao vây cấm vận, cộng với những sai lầm chủ quan duy ý chí trong duy trì cơ chế tập trung quan liêu bao cấp quá lâu",
      "Do Việt Nam tham gia quá sớm vào Tổ chức Thương mại Thế giới (WTO)"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngoài hậu quả chiến tranh và bao vây cấm vận, việc duy trì cơ chế kế hoạch hóa tập trung quan liêu bao cấp, cải tạo nóng vội đã kìm hãm sản xuất."
  },
  {
    "id": "hist12_w29_q7",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Những 'bước đột phá' đầu tiên tháo gỡ khó khăn cho sản xuất nông nghiệp và công nghiệp trước Đại hội VI (giai đoạn 1979 - 1985) thể hiện tiêu biểu qua văn kiện nào?",
    "options": [
      "Hiến pháp năm 1946",
      "Nghị quyết 10 (Khoán 10) năm 1988",
      "Chỉ thị 100-CT/TW (1981) về khoán sản phẩm đến nhóm và người lao động trong nông nghiệp; Quyết định 25-CP (1981) về quyền chủ động sản xuất của xí nghiệp quốc doanh",
      "Luật Đầu tư nước ngoài năm 1987"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chỉ thị 100 (Khoán 100 năm 1981) và Quyết định 25-CP (1981) là những tìm tòi, thử nghiệm quan trọng mở đường cho công cuộc Đổi mới."
  },
  {
    "id": "hist12_w29_q8",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Ngày 20-9-1977 đánh dấu sự kiện đối ngoại quan trọng nào của nước Cộng hòa xã hội chủ nghĩa Việt Nam?",
    "options": [
      "Việt Nam chính thức trở thành thành viên thứ 149 của Liên Hợp Quốc",
      "Việt Nam gia nhập ASEAN",
      "Việt Nam gia nhập WTO",
      "Việt Nam bình thường hóa quan hệ với Hoa Kỳ"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 20-9-1977, Việt Nam gia nhập Liên Hợp Quốc (thành viên thứ 149), khẳng định vị thế hợp pháp của nước Việt Nam thống nhất trên trường quốc tế."
  },
  {
    "id": "hist12_w29_q9",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Ý nghĩa của việc hoàn thành thống nhất đất nước về mặt nhà nước năm 1976 là:",
    "options": [
      "Chấm dứt ngay lập tức tình trạng bao vây cấm vận của Mỹ",
      "Phát huy sức mạnh toàn diện của đất nước, tạo điều kiện chính trị cơ bản để cả nước đi lên CNXH và mở rộng quan hệ quốc tế",
      "Thay đổi hoàn toàn vị trí địa lý của Việt Nam",
      "Giải quyết dứt điểm mọi khó khăn của nền kinh tế bao cấp"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thống nhất đất nước về mặt nhà nước đáp ứng nguyện vọng tha thiết của toàn dân tộc và tạo cơ sở pháp lý vững chắc cho công cuộc xây dựng và bảo vệ Tổ quốc."
  },
  {
    "id": "hist12_w29_q10",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Việt Nam trong những năm đầu sau thống nhất đất nước (1975 - 1985)",
    "question": "Trong hai kế hoạch 5 năm (1976 - 1980 và 1981 - 1985), thành tựu nổi bật về cơ sở hạ tầng công nghiệp - giao thông mà nhân dân ta đạt được với sự giúp đỡ của Liên Xô là:",
    "options": [
      "Phóng vệ tinh viễn thông VINASAT-1",
      "Hoàn thành tuyến đường sắt cao tốc Bắc - Nam",
      "Xây dựng thành công nhà máy điện hạt nhân Ninh Thuận",
      "Khởi công và xây dựng nhiều công trình lớn như Nhà máy thủy điện Hòa Bình, cầu Thăng Long, khu dầu khí Vũng Tàu"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Giai đoạn này nhiều công trình thế kỷ như Thủy điện Hòa Bình, Thủy điện Trị An, cầu Thăng Long, cầu Chương Dương, Xí nghiệp liên doanh Vietsovpetro được triển khai xây dựng."
  },
  {
    "id": "hist12_w30_q1",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Công cuộc Đổi mới toàn diện đất nước ở Việt Nam được chính thức khởi xướng tại Đại hội nào của Đảng Cộng sản Việt Nam?",
    "options": [
      "Đại hội lần thứ V (3-1982)",
      "Đại hội lần thứ IV (12-1976)",
      "Đại hội lần thứ VII (6-1991)",
      "Đại hội đại biểu toàn quốc lần thứ VI (12-1986)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội VI của Đảng (12-1986) đề ra đường lối Đổi mới toàn diện đất nước, đánh dấu bước ngoặt lịch sử vĩ đại của cách mạng Việt Nam thời kỳ hiện đại."
  },
  {
    "id": "hist12_w30_q2",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Trọng tâm trong đường lối Đổi mới của Đảng đề ra tại Đại hội VI (1986) là:",
    "options": [
      "Đóng cửa nền kinh tế để tự sản xuất mọi mặt hàng",
      "Thay đổi mục tiêu chủ nghĩa xã hội và chế độ chính trị",
      "Chỉ đổi mới văn hóa giáo dục, giữ nguyên cơ chế kinh tế bao cấp",
      "Đổi mới về kinh tế (xóa bỏ cơ chế tập trung quan liêu bao cấp, phát triển kinh tế hàng hóa nhiều thành phần theo định hướng XHCN), gắn liền với từng bước đổi mới chính trị"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội VI xác định đổi mới toàn diện, đồng bộ nhưng trọng tâm là đổi mới kinh tế, lấy đổi mới kinh tế làm nền tảng để từng bước đổi mới chính trị."
  },
  {
    "id": "hist12_w30_q3",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Trong nông nghiệp, chính sách nào năm 1988 đã giải phóng mạnh mẽ sức sản xuất, giúp Việt Nam từ nước thiếu ăn trở thành nước xuất khẩu gạo hàng đầu thế giới từ năm 1989?",
    "options": [
      "Luật Cải cách ruộng đất năm 1953",
      "Chỉ thị 100 năm 1981",
      "Nghị quyết 10 của Bộ Chính trị (Khoán 10 - giao quyền sử dụng ruộng đất ổn định lâu dài cho hộ nông dân)",
      "Chính sách hợp tác xã bậc cao tập trung"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nghị quyết 10 (Khoán 10, tháng 4-1988) thừa nhận hộ nông dân là đơn vị kinh tế tự chủ, tạo bước nhảy vọt về sản lượng lương thực."
  },
  {
    "id": "hist12_w30_q4",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Ba chương trình kinh tế lớn được Đại hội VI (1986) xác định tập trung thực hiện trong giai đoạn đầu Đổi mới là:",
    "options": [
      "Công nghiệp nặng, công nghiệp quốc phòng và hàng không vũ trụ",
      "Lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu",
      "Du lịch biển, tài chính ngân hàng và trí tuệ nhân tạo",
      "Khai thác khoáng sản, đóng tàu biển và luyện kim"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ba chương trình kinh tế lớn nhằm nhanh chóng ổn định đời sống nhân dân, giải quyết nhu cầu thiết yếu và tăng nguồn thu ngoại tệ."
  },
  {
    "id": "hist12_w30_q5",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Trong đường lối đối ngoại thời kỳ Đổi mới, Việt Nam thực hiện phương châm:",
    "options": [
      "'Việt Nam muốn là bạn với tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển' (đa phương hóa, đa dạng hóa)",
      "Thực hiện chính sách biệt lập không tham gia các tổ chức quốc tế",
      "Chỉ thiết lập quan hệ ngoại giao với các nước trong khối XHCN",
      "Từ chối bình thường hóa quan hệ với các nước phương Tây"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đường lối đối ngoại mở rộng, đa phương hóa, đa dạng hóa đã giúp Việt Nam phá thế bao vây cấm vận và hội nhập sâu rộng."
  },
  {
    "id": "hist12_w30_q6",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Những dấu mốc hội nhập quốc tế nổi bật của Việt Nam trong thập niên 1990 và đầu thế kỷ XXI là:",
    "options": [
      "Sử dụng đồng tiền chung châu Âu Euro từ năm 2000",
      "Gia nhập ASEAN (7-1995), bình thường hóa quan hệ với Hoa Kỳ (7-1995) và gia nhập Tổ chức Thương mại Thế giới WTO (2007)",
      "Gia nhập khối quân sự NATO năm 1995",
      "Rút khỏi Liên Hợp Quốc năm 1991"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Năm 1995 Việt Nam gia nhập ASEAN và bình thường hóa quan hệ với Mỹ; năm 2007 chính thức trở thành thành viên thứ 150 của WTO."
  },
  {
    "id": "hist12_w30_q7",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Bài học kinh nghiệm hàng đầu được rút ra từ gần 40 năm thực hiện công cuộc Đổi mới ở Việt Nam (từ 1986 đến nay) là:",
    "options": [
      "Buông lỏng vai trò quản lý của Nhà nước pháp quyền",
      "Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội, đổi mới phải xuất phát từ thực tiễn, tôn trọng quy luật khách quan và lấy nhân dân làm trung tâm",
      "Đổi mới chỉ cần chú trọng tăng trưởng GDP mà bỏ qua an sinh xã hội",
      "Sao chép nguyên xi mô hình phát triển của các nước phương Tây"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đổi mới sáng tạo trên nền tảng độc lập tự chủ, gắn với thực tiễn Việt Nam và vì lợi ích của nhân dân là bí quyết thành công của công cuộc Đổi mới."
  },
  {
    "id": "hist12_w30_q8",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Tại Đại hội đại biểu toàn quốc lần thứ VII (1991), Đảng ta đã thông qua văn kiện lý luận quan trọng nào định hướng con đường đi lên CNXH ở nước ta?",
    "options": [
      "Chính cương vắn tắt tháng 2-1930",
      "Bản Tuyên ngôn Độc lập",
      "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (Cương lĩnh năm 1991)",
      "Luận cương chính trị tháng 10-1930"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đại hội VII (6-1991) thông qua Cương lĩnh 1991 (được bổ sung, phát triển tại Đại hội XI năm 2011) và Chiến lược ổn định, phát triển kinh tế - xã hội đến năm 2000."
  },
  {
    "id": "hist12_w30_q9",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Thành tựu nổi bật nhất về kinh tế của Việt Nam giai đoạn 1986 - 1995 là:",
    "options": [
      "Không còn hộ nghèo nào trên cả nước vào năm 1990",
      "Hoàn thành công nghiệp hóa hiện đại hóa 100% vào năm 1995",
      "Kiềm chế và đẩy lùi được lạm phát phi mã (từ 774,7% năm 1986 xuống còn 12,7% năm 1995), đưa đất nước ra khỏi khủng hoảng kinh tế - xã hội",
      "Trở thành nước có GDP bình quân đầu người cao nhất châu Á"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đến năm 1995, Việt Nam đã vượt qua cuộc khủng hoảng kinh tế - xã hội kéo dài, kiểm soát được lạm phát và tạo đà tăng trưởng nhanh."
  },
  {
    "id": "hist12_w30_q10",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Đường lối Đổi mới của Đảng (từ Đại hội VI năm 1986) và thành tựu kinh tế - xã hội",
    "question": "Tổng Bí thư Ban Chấp hành Trung ương Đảng được bầu tại Đại hội VI (12-1986) — người gắn liền với tư duy 'nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật' là:",
    "options": [
      "Trường Chinh",
      "Nguyễn Văn Linh",
      "Đỗ Mười",
      "Lê Duẩn"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tổng Bí thư Nguyễn Văn Linh (bầu tại Đại hội VI năm 1986) là nhà lãnh đạo kiên quyết của công cuộc Đổi mới."
  },
  {
    "id": "hist12_w31_q1",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Hội nghị Ianta (tháng 2-1945) với sự tham dự của nguyên thủ 3 cường quốc (Liên Xô, Mỹ, Anh) đã dẫn đến sự hình thành trật tự thế giới nào sau Chiến tranh thế giới thứ hai?",
    "options": [
      "Trật tự Vécxai - Oasinhtơn",
      "Trật tự đơn cực do Anh lãnh đạo",
      "Trật tự hai cực Ianta",
      "Trật tự đa cực, nhiều trung tâm"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hội nghị Ianta phân chia phạm vi ảnh hưởng giữa Mỹ và Liên Xô, tạo khuôn khổ cho Trật tự thế giới hai cực Ianta (1945 - 1991)."
  },
  {
    "id": "hist12_w31_q2",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Tổ chức Liên Hợp Quốc được thành lập năm 1945 với mục tiêu cao nhất được nêu trong Hiến chương là:",
    "options": [
      "Thành lập một liên minh quân sự chung để can thiệp vào nội bộ các nước nhỏ",
      "Áp đặt một thể chế chính trị duy nhất cho toàn cầu",
      "Duy trì hòa bình và an ninh thế giới, phát triển mối quan hệ hữu nghị giữa các dân tộc trên cơ sở tôn trọng quyền bình đẳng và tự quyết",
      "Phân chia lại thuộc địa cho các nước thắng trận"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mục tiêu hàng đầu của Liên Hợp Quốc là duy trì hòa bình, an ninh quốc tế và thúc đẩy hợp tác phát triển bền vững giữa các quốc gia."
  },
  {
    "id": "hist12_w31_q3",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Nguyên tắc hoạt động quan trọng nhất bảo đảm sự cân bằng quyền lực giữa 5 nước Ủy viên thường trực Hội đồng Bảo an Liên Hợp Quốc (Mỹ, Nga, Trung Quốc, Anh, Pháp) là:",
    "options": [
      "Biểu quyết theo đa số quá bán không phân biệt nước lớn nhỏ",
      "Luân phiên quyền quyết định theo thứ tự bảng chữ cái",
      "Sự nhất trí giữa 5 nước lớn (quyền phủ quyết - Veto)",
      "Tổng Thư ký Liên Hợp Quốc có quyền phủ quyết mọi nghị quyết"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mọi nghị quyết thực chất của Hội đồng Bảo an chỉ được thông qua khi có sự nhất trí (không có phiếu phủ quyết) của cả 5 nước Ủy viên thường trực."
  },
  {
    "id": "hist12_w31_q4",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Sự kiện nào đánh dấu sự chấm dứt tồn tại của Trật tự thế giới hai cực Ianta (1991)?",
    "options": [
      "Sự thành lập Cộng đồng châu Âu (EC) năm 1967",
      "Sự tan rã của Liên bang Xô viết (12-1991) và sự sụp đổ của hệ thống XHCN ở Đông Âu",
      "Cuộc khủng hoảng tên lửa Cuba năm 1962",
      "Hiệp định Pari được ký kết năm 1973"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Năm 1991, Liên Xô tan rã làm một cực của Trật tự Ianta sụp đổ, thế giới chuyển dần sang xu thế đa cực, nhiều trung tâm."
  },
  {
    "id": "hist12_w31_q5",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập ngày 8-8-1967 tại Băng Cốc (Thái Lan) ban đầu gồm 5 quốc gia sáng lập nào?",
    "options": [
      "Malaysia, Philippines, Myanmar, Lào, Timor-Leste",
      "Việt Nam, Lào, Campuchia, Thái Lan, Myanmar",
      "Indonesia, Brunei, Việt Nam, Singapore, Thái Lan",
      "Indonesia, Malaysia, Philippines, Singapore, Thái Lan"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Năm nước sáng lập ASEAN năm 1967 là Indonesia, Malaysia, Philippines, Singapore và Thái Lan."
  },
  {
    "id": "hist12_w31_q6",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Văn kiện nào xác định các nguyên tắc cơ bản trong quan hệ giữa các nước thành viên ASEAN (tôn trọng độc lập chủ quyền, không can thiệp công việc nội bộ, giải quyết tranh chấp bằng hòa bình)?",
    "options": [
      "Tuyên bố về khu vực mậu dịch tự do AFTA (1992)",
      "Hiệp định Giơnevơ (1954)",
      "Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á (Hiệp ước Bali, 2-1976)",
      "Hiến chương Liên Hợp Quốc (1945)"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hiệp ước Bali (2-1976) đặt nền móng cho nguyên tắc ứng xử và sự hợp tác phát triển ổn định của ASEAN."
  },
  {
    "id": "hist12_w31_q7",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Cộng đồng ASEAN được chính thức thành lập vào cuối năm 2015 dựa trên 3 trụ cột chính nào?",
    "options": [
      "Cộng đồng Công nghiệp, Cộng đồng Giáo dục và Cộng đồng Thể thao",
      "Cộng đồng Quân sự, Cộng đồng Tiền tệ chung và Cộng đồng Nông nghiệp",
      "Cộng đồng Chính trị - An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa - Xã hội (ASCC)",
      "Cộng đồng Hàng hải, Cộng đồng Hàng không và Cộng đồng Du lịch"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cộng đồng ASEAN thành lập ngày 31-12-2015 với 3 trụ cột: Chính trị - An ninh, Kinh tế và Văn hóa - Xã hội."
  },
  {
    "id": "hist12_w31_q8",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Đặc trưng nổi bật của xu thế phát triển thế giới sau Chiến tranh lạnh (từ năm 1991 đến nay) là:",
    "options": [
      "Chạy đua vũ trang hạt nhân công khai giữa hai khối quân sự lớn",
      "Xu thế đa cực, nhiều trung tâm; lấy phát triển kinh tế làm trọng điểm; đối thoại, hợp tác và hội nhập toàn cầu",
      "Khép kín kinh tế theo từng khu vực biệt lập",
      "Chủ nghĩa thực dân cũ quay trở lại thống trị châu Á và châu Phi"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sau Chiến tranh lạnh, hòa bình, hợp tác và phát triển kinh tế trở thành xu thế chủ đạo, dù vẫn còn những xung đột cục bộ."
  },
  {
    "id": "hist12_w31_q9",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Sự phát triển thần kỳ của nền kinh tế Nhật Bản giai đoạn 1952 - 1973 bắt nguồn từ nhiều nguyên nhân, trong đó nhân tố được coi là 'quý giá nhất' mang tính quyết định là:",
    "options": [
      "Con người Nhật Bản được đào tạo chu đáo, có ý chí vươn lên, kỷ luật lao động và tinh thần trách nhiệm cao",
      "Nguồn tài nguyên khoáng sản và dầu mỏ phong phú bậc nhất thế giới",
      "Diện tích lãnh thổ rộng lớn ở Đông Bắc Á",
      "Không phải chịu bất kỳ thiệt hại nào trong Chiến tranh thế giới thứ hai"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nhật Bản nghèo tài nguyên thiên nhiên nhưng có nguồn nhân lực chất lượng cao, biết áp dụng khoa học kỹ thuật và vai trò điều tiết hiệu quả của Nhà nước."
  },
  {
    "id": "hist12_w31_q10",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử thế giới",
    "question": "Năm 1960 được đi vào lịch sử thế giới với tên gọi 'Năm châu Phi' vì sự kiện nào?",
    "options": [
      "Liên minh châu Phi (AU) chuyển trụ sở sang châu Á",
      "Châu Phi trở thành châu lục có nền kinh tế phát triển nhất thế giới",
      "Chế độ phân biệt chủng tộc Apartheid bị xóa bỏ hoàn toàn ở Nam Phi",
      "17 nước ở châu Phi đồng loạt tuyên bố giành được độc lập từ chủ nghĩa thực dân"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Năm 1960 có 17 quốc gia châu Phi giành được độc lập, giáng đòn mạnh vào hệ thống thuộc địa của chủ nghĩa đế quốc."
  },
  {
    "id": "hist12_w32_q1",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Sự kiện đánh dấu bước ngoặt chấm dứt cuộc khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo của cách mạng Việt Nam đầu thế kỷ XX là:",
    "options": [
      "Cuộc khởi nghĩa Yên Bái của Việt Nam Quốc dân Đảng (2-1930)",
      "Phong trào Đông Du do Phan Bội Châu khởi xướng (1905)",
      "Đảng Cộng sản Việt Nam ra đời đầu năm 1930 với Cương lĩnh chính trị đầu tiên do Nguyễn Ái Quốc soạn thảo",
      "Cuộc vận động Duy tân của Phan Châu Trinh (1906)"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đảng Cộng sản Việt Nam ra đời (đầu 1930) là bước ngoặt vĩ đại, mở ra thời kỳ cách mạng Việt Nam dưới sự lãnh đạo duy nhất của Đảng vô sản."
  },
  {
    "id": "hist12_w32_q2",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 8 (5-1941) do Nguyễn Ái Quốc chủ trì tại Pác Bó (Cao Bằng) đã đặt nhiệm vụ nào lên hàng đầu?",
    "options": [
      "Giải phóng dân tộc (tạm gác khẩu hiệu cách mạng ruộng đất, thành lập Mặt trận Việt Minh)",
      "Cách mạng ruộng đất triệt để ngay trong năm 1941",
      "Đấu tranh nghị trường đòi quyền tự do dân chủ với thực dân Pháp",
      "Tổng khởi nghĩa giành chính quyền vào tháng 6-1941"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hội nghị Trung ương 8 (5-1941) hoàn chỉnh chủ trương chuyển hướng chỉ đạo chiến lược, giương cao ngọn cờ giải phóng dân tộc lên hàng đầu."
  },
  {
    "id": "hist12_w32_q3",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Tính chất và ý nghĩa của Cách mạng tháng Tám năm 1945 ở Việt Nam là:",
    "options": [
      "Cuộc cách mạng tư sản dân quyền kiểu cũ",
      "Cuộc cách mạng chỉ giải phóng được khu vực nông thôn miền Bắc",
      "Cuộc đảo chính quân sự chỉ diễn ra tại Hà Nội",
      "Cuộc cách mạng giải phóng dân tộc điển hình, lật đổ ách thống trị của thực dân Pháp, phát xít Nhật và chế độ phong kiến, khai sinh nước Việt Nam Dân chủ Cộng hòa"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Cách mạng tháng Tám 1945 thành công nhanh chóng, ít đổ máu, mở ra kỷ nguyên độc lập tự do và nhân dân làm chủ đất nước."
  },
  {
    "id": "hist12_w32_q4",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Trong năm đầu sau Cách mạng tháng Tám (1945 - 1946), đối mặt với 'thù trong, giặc ngoài' và nạn đói, nạn dốt, tài chính kiệt quệ ('ngàn cân treo sợi tóc'), Chính phủ ta đã giải quyết nạn dốt bằng biện pháp cấp bách nào?",
    "options": [
      "Thành lập Nha Bình dân học vụ (8-9-1945), phát động phong trào toàn dân học chữ Quốc ngữ",
      "Gửi toàn bộ học sinh ra nước ngoài học tập",
      "Chỉ dạy học cho con em công chức nhà nước",
      "Đóng cửa các trường tiểu học để dạy tiếng Pháp"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phong trào Bình dân học vụ thu hút hàng triệu người tham gia xóa mù chữ, thể hiện tính ưu việt của chính quyền cách mạng mới."
  },
  {
    "id": "hist12_w32_q5",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Trong lịch sử chống ngoại xâm của dân tộc từ năm 1945 đến năm 1975, thắng lợi nào đã mở ra bước ngoặt chuyển cuộc kháng chiến chống Pháp từ thế phòng ngự sang thế tiến công chiến lược?",
    "options": [
      "Chiến thắng Ấp Bắc 1963",
      "Chiến thắng Việt Bắc thu - đông 1947",
      "Chiến thắng Phước Long 1975",
      "Chiến thắng Biên giới thu - đông 1950"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến thắng Biên giới 1950 giúp quân ta giành quyền chủ động chiến lược trên chiến trường chính Bắc Bộ."
  },
  {
    "id": "hist12_w32_q6",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Trong cuộc kháng chiến chống Mỹ, cứu nước (1954 - 1975), thắng lợi nào đã buộc Mỹ phải tuyên bố 'phi Mỹ hóa' chiến tranh và chấm dứt ném bom miền Bắc không điều kiện (1968)?",
    "options": [
      "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968",
      "Phong trào Đồng khởi 1959 - 1960",
      "Chiến dịch Tây Nguyên 1975",
      "Chiến thắng Vạn Tường 1965"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tết Mậu Thân 1968 giáng đòn bất ngờ vào ý chí xâm lược của Mỹ, làm phá sản 'Chiến tranh cục bộ' và mở đầu đàm phán Pari."
  },
  {
    "id": "hist12_w32_q7",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Hình thức mặt trận dân tộc thống nhất của nhân dân Việt Nam qua các giai đoạn lịch sử được sắp xếp theo đúng trình tự thời gian nào sau đây?",
    "options": [
      "Mặt trận Tổ quốc Việt Nam → Mặt trận Việt Minh → Mặt trận Liên Việt",
      "Mặt trận Dân tộc Giải phóng miền Nam → Mặt trận Việt Minh → Mặt trận Liên Việt",
      "Mặt trận Việt Minh (1941) → Mặt trận Liên Việt (1951) → Mặt trận Tổ quốc Việt Nam (1955) và Mặt trận Dân tộc Giải phóng miền Nam Việt Nam (1960)",
      "Mặt trận Liên Việt → Mặt trận Việt Minh → Mặt trận Dân chủ Đông Dương"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trình tự đúng: Việt Minh (5-1941) → Liên Việt (3-1951) → Mặt trận Tổ quốc VN (9-1955) và Mặt trận DTGPMNVN (12-1960), đến năm 1977 hợp nhất thành Mặt trận Tổ quốc Việt Nam."
  },
  {
    "id": "hist12_w32_q8",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Điểm chung trong nghệ thuật chỉ đạo chiến tranh của Đảng ta qua các cuộc kháng chiến (1945 - 1975) là:",
    "options": [
      "Tránh mọi cuộc đàm phán ngoại giao",
      "Chỉ dựa vào sức mạnh vũ khí hiện đại từ bên ngoài",
      "Chỉ tiến hành chiến tranh quy ước giữa hai quân đội chính quy",
      "Kết hợp chặt chẽ đấu tranh quân sự, chính trị và ngoại giao; phát huy sức mạnh chiến tranh nhân dân và biết chớp thời cơ chiến lược"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đường lối chiến tranh nhân dân toàn dân, toàn diện, kết hợp đấu tranh quân sự - chính trị - ngoại giao là nét đặc sắc của nghệ thuật lãnh đạo cách mạng Việt Nam."
  },
  {
    "id": "hist12_w32_q9",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Sự kiện nào đánh dấu mốc kết thúc hoàn toàn cuộc chiến tranh phá hoại bằng không quân và hải quân lần thứ hai của Mỹ đối với miền Bắc Việt Nam?",
    "options": [
      "Thắng lợi của trận 'Điện Biên Phủ trên không' (12-1972)",
      "Chiến dịch Hồ Chí Minh (4-1975)",
      "Chiến thắng Đường 9 - Nam Lào (1971)",
      "Sự kiện Vịnh Bắc Bộ (8-1964)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Sau thất bại nặng nề trong 12 ngày đêm cuối năm 1972, Mỹ phải ngừng ném bom từ vĩ tuyến 20 trở ra (30-12-1972) và ký Hiệp định Pari."
  },
  {
    "id": "hist12_w32_q10",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Luyện đề Tốt nghiệp THPT Lịch Sử: Chuyên đề Lịch sử Việt Nam",
    "question": "Đối với chủ quyền biển đảo Việt Nam, Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam khẳng định lập trường nhất quán là:",
    "options": [
      "Việt Nam có đầy đủ cơ sở pháp lý và chứng cứ lịch sử khẳng định chủ quyền đối với hai quần đảo Hoàng Sa và Trường Sa; kiên trì giải quyết tranh chấp bằng biện pháp hòa bình trên cơ sở luật pháp quốc tế (UNCLOS 1982)",
      "Không tham gia Công ước Liên Hợp Quốc về Luật Biển",
      "Giải quyết mọi tranh chấp trên biển bằng chiến tranh tổng lực",
      "Từ bỏ chủ quyền đối với các đảo xa bờ"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Việt Nam kiên quyết bảo vệ chủ quyền biển đảo thiêng liêng dựa trên chứng cứ lịch sử, luật pháp quốc tế và giải pháp hòa bình."
  },
  {
    "id": "hist12_w33_q1",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Trong trật tự thế giới hai cực Ianta, khu vực Đông Nam Á được các cường quốc thỏa thuận thuộc phạm vi ảnh hưởng truyền thống của:",
    "options": [
      "Trung Quốc",
      "Liên Xô",
      "Nhật Bản",
      "Các nước phương Tây (Anh, Pháp, Mỹ...)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tại Hội nghị Ianta, phần lớn châu Á (Đông Nam Á, Nam Á, Tây Á) thuộc phạm vi ảnh hưởng của các nước phương Tây, tạo điều kiện cho thực dân cũ quay lại xâm lược sau Thế chiến II."
  },
  {
    "id": "hist12_w33_q2",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Quốc gia nào ở Đông Nam Á trở thành thành viên thứ 7 của ASEAN vào ngày 28-7-1995?",
    "options": [
      "Lào",
      "Campuchia",
      "Brunei",
      "Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 28-7-1995, Việt Nam chính thức gia nhập ASEAN (thành viên thứ 7), mở ra thời kỳ hòa bình, hợp tác khu vực Đông Nam Á."
  },
  {
    "id": "hist12_w33_q3",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Trong phong trào yêu nước đầu thế kỷ XX, Phan Bội Châu chủ trương con đường cứu nước nào?",
    "options": [
      "Bạo động vũ trang đánh Pháp, cầu viện Nhật Bản (tổ chức phong trào Đông Du, Duy tân hội)",
      "Khởi nghĩa nông dân theo ngọn cờ Cần Vương phong kiến",
      "Cải cách ôn hòa dựa vào Pháp để mở mang dân trí",
      "Thành lập Đảng vô sản theo chủ nghĩa Mác - Lênin"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Phan Bội Châu chủ trương giải phóng dân tộc bằng con đường bạo động cách mạng và cầu viện Nhật Bản qua phong trào Đông Du."
  },
  {
    "id": "hist12_w33_q4",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Sự kiện nào đánh dấu Nguyễn Ái Quốc tìm thấy con đường cứu nước đúng đắn cho dân tộc Việt Nam — con đường cách mạng vô sản?",
    "options": [
      "Thành lập Hội Việt Nam Cách mạng Thanh niên (6-1925)",
      "Đọc bản Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin (7-1920)",
      "Gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Vécxai (1919)",
      "Rời bến Nhà Rồng ra đi tìm đường cứu nước (5-6-1911)"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 7-1920, khi đọc Luận cương của Lênin đăng trên báo Nhân Đạo, Nguyễn Ái Quốc tìm thấy con đường giải phóng dân tộc gắn với cách mạng vô sản."
  },
  {
    "id": "hist12_w33_q5",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Đỉnh cao của phong trào cách mạng 1930 - 1931 là sự ra đời của chính quyền Xô viết ở hai tỉnh nào?",
    "options": [
      "Nghệ An và Hà Tĩnh",
      "Cao Bằng và Lạng Sơn",
      "Hà Nội và Hải Phòng",
      "Bến Tre và Mỹ Tho"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Xô viết Nghệ - Tĩnh (cuối năm 1930 - đầu 1931) là đỉnh cao của cao trào cách mạng 1930 - 1931, khẳng định quyền làm chủ sơ khai của công nông."
  },
  {
    "id": "hist12_w33_q6",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Trong phong trào dân chủ 1936 - 1939, kẻ thù trực tiếp trước mắt mà Đảng xác định cần tập trung đấu tranh là:",
    "options": [
      "Quân phiệt Nhật Bản",
      "Toàn bộ giai cấp địa chủ phong kiến và tư sản dân tộc",
      "Đế quốc Mỹ và tay sai Ngô Đình Diệm",
      "Bọn phản động thuộc địa Pháp ở Đông Dương và tay sai không chịu thi hành chính sách của Mặt trận Nhân dân Pháp"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thời kỳ 1936-1939 đấu tranh đòi tự do, dân sinh, dân chủ, cơm áo, hòa bình, chống phát xít và chống bọn phản động thuộc địa cùng tay sai."
  },
  {
    "id": "hist12_w33_q7",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Ngày 22-12-1944, theo chỉ thị của Hồ Chí Minh, tổ chức vũ trang tiền thân của Quân đội nhân dân Việt Nam được thành lập tại Cao Bằng có tên là:",
    "options": [
      "Việt Nam Giải phóng quân",
      "Cứu quốc quân",
      "Trung đoàn Thủ đô",
      "Đội Việt Nam Tuyên truyền Giải phóng quân"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 22-12-1944, Đội Việt Nam Tuyên truyền Giải phóng quân gồm 34 chiến sĩ do Võ Nguyên Giáp chỉ huy được thành lập (sau này trở thành Ngày thành lập QĐND Việt Nam)."
  },
  {
    "id": "hist12_w33_q8",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Chiến dịch nào đã làm phá sản hoàn toàn Kế hoạch Rơve của thực dân Pháp và khai thông tuyến biên giới Việt - Trung năm 1950?",
    "options": [
      "Chiến dịch Việt Bắc thu - đông 1947",
      "Chiến dịch Hòa Bình 1951 - 1952",
      "Chiến dịch Điện Biên Phủ 1954",
      "Chiến dịch Biên giới thu - đông 1950"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Chiến dịch Biên giới 1950 phá vỡ hành lang Đông - Tây và phòng tuyến đường số 4 của Kế hoạch Rơve."
  },
  {
    "id": "hist12_w33_q9",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Cơ quan ngôn luận và tổ chức tiền thân trực tiếp truyền bá lý luận cách mạng giải phóng dân tộc của Nguyễn Ái Quốc ở Quảng Châu (1925) là:",
    "options": [
      "Mặt trận Việt Minh và báo Việt Nam Độc Lập",
      "Hội Việt Nam Cách mạng Thanh niên và báo Thanh Niên",
      "Đảng Cộng sản Đông Dương và báo Cờ Giải Phóng",
      "Việt Nam Quốc dân Đảng"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 6-1925, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên và xuất bản báo Thanh Niên tại Quảng Châu (Trung Quốc)."
  },
  {
    "id": "hist12_w33_q10",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 1",
    "question": "Trong đường lối Đổi mới của Đảng (từ 1986), quan điểm về cơ cấu thành phần kinh tế ở nước ta là:",
    "options": [
      "Phát triển nền kinh tế hàng hóa nhiều thành phần theo định hướng xã hội chủ nghĩa",
      "Chỉ duy trì hai thành phần kinh tế quốc doanh và tập thể",
      "Xóa bỏ hoàn toàn kinh tế nhà nước",
      "Cấm tuyệt đối kinh tế tư nhân và đầu tư nước ngoài"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đổi mới thừa nhận sự tồn tại khách quan và vai trò tích cực của nhiều thành phần kinh tế (nhà nước, tập thể, tư nhân, có vốn đầu tư nước ngoài...)."
  },
  {
    "id": "hist12_w34_q1",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Một trong những đóng góp nổi bật của Việt Nam tại Liên Hợp Quốc trong những năm gần đây là:",
    "options": [
      "Hai lần đảm nhiệm thành công vai trò Ủy viên không thường trực Hội đồng Bảo an (2008-2009 và 2020-2021) và tích cực tham gia lực lượng gìn giữ hòa bình LHQ",
      "Là Ủy viên thường trực thứ 6 của Hội đồng Bảo an",
      "Chủ trì soạn thảo Hiến chương Liên Hợp Quốc năm 1945",
      "Đóng góp toàn bộ ngân sách hoạt động của Liên Hợp Quốc"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Việt Nam là thành viên tích cực, có trách nhiệm, 2 lần trúng cử Ủy viên không thường trực HĐBA LHQ và cử quân y, công binh tham gia gìn giữ hòa bình."
  },
  {
    "id": "hist12_w34_q2",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Tác phẩm 'Đường Kách mệnh' (1927) của Nguyễn Ái Quốc có vai trò lịch sử gì đối với cách mạng Việt Nam?",
    "options": [
      "Đề ra đường lối Đổi mới kinh tế năm 1986",
      "Trang bị lý luận chính trị cách mạng cho cán bộ của Hội Việt Nam Cách mạng Thanh niên, chuẩn bị trực tiếp về tư tưởng, chính trị cho sự ra đời của Đảng",
      "Phát động cuộc Tổng khởi nghĩa tháng Tám năm 1945",
      "Tuyên bố thành lập nước Việt Nam Dân chủ Cộng hòa"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "'Đường Kách mệnh' tập hợp các bài giảng của Nguyễn Ái Quốc tại Quảng Châu, vạch rõ con đường, lực lượng và phương pháp cách mạng Việt Nam."
  },
  {
    "id": "hist12_w34_q3",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Cuộc khởi nghĩa nào đánh dấu sự chấm dứt vai trò lịch sử của khuynh hướng cách mạng dân chủ tư sản ở Việt Nam đầu năm 1930?",
    "options": [
      "Khởi nghĩa Hương Khê",
      "Khởi nghĩa Yên Bái (2-1930) do Việt Nam Quốc dân Đảng lãnh đạo",
      "Khởi nghĩa Bắc Sơn",
      "Khởi nghĩa Nam Kỳ"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Thất bại của khởi nghĩa Yên Bái (2-1930) chứng tỏ con đường cứu nước theo khuynh hướng dân chủ tư sản đã bế tắc, nhường chỗ hoàn toàn cho giai cấp vô sản."
  },
  {
    "id": "hist12_w34_q4",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Trong Cách mạng tháng Tám 1945, bốn tỉnh giành chính quyền ở tỉnh lỵ sớm nhất cả nước (ngày 18-8-1945) là:",
    "options": [
      "Nghệ An, Thanh Hóa, Ninh Bình, Nam Định",
      "Cao Bằng, Bắc Kạn, Lạng Sơn, Thái Nguyên",
      "Hà Nội, Huế, Sài Gòn, Đà Nẵng",
      "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 18-8-1945, nhân dân Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền sớm nhất, tạo khí thế cho thắng lợi tại Hà Nội (19-8), Huế (23-8), Sài Gòn (25-8)."
  },
  {
    "id": "hist12_w34_q5",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Câu nói 'Không có gì quý hơn độc lập, tự do!' của Chủ tịch Hồ Chí Minh được Người nêu ra vào năm 1966 nhằm:",
    "options": [
      "Khai mạc Đại hội VI của Đảng năm 1986",
      "Cổ vũ quân dân cả nước kiên quyết đánh thắng chiến tranh cục bộ và chiến tranh phá hoại của đế quốc Mỹ",
      "Kêu gọi Toàn quốc kháng chiến chống thực dân Pháp năm 1946",
      "Phát động phong trào Bình dân học vụ năm 1945"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 17-7-1966, giữa lúc Mỹ leo thang chiến tranh ác liệt ở cả hai miền, Chủ tịch Hồ Chí Minh ra Lời kêu gọi chống Mỹ cứu nước với chân lý bất hủ 'Không có gì quý hơn độc lập, tự do!'."
  },
  {
    "id": "hist12_w34_q6",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Vì sao Hiệp định Giơnevơ (1954) chưa giải phóng được miền Nam, nhưng vẫn là thắng lợi to lớn của nhân dân Việt Nam?",
    "options": [
      "Vì Pháp tiếp tục giữ nguyên quân đội ở Hà Nội",
      "Vì Mỹ cam kết rút hết cố vấn khỏi Đông Nam Á",
      "Vì lần đầu tiên các nước lớn phải công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam; miền Bắc được hoàn toàn giải phóng làm hậu phương vững chắc",
      "Vì vĩ tuyến 17 được công nhận là biên giới quốc gia vĩnh viễn"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Hiệp định Giơnevơ giải phóng hoàn toàn nửa nước (miền Bắc) tạo căn cứ địa vững chắc cho cách mạng cả nước và buộc Pháp rút quân."
  },
  {
    "id": "hist12_w34_q7",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Trong Chiến dịch Hồ Chí Minh (4-1975), 5 cánh quân chủ lực của ta tiến công hợp vây giải phóng Sài Gòn đã đánh chiếm những mục tiêu then chốt nào?",
    "options": [
      "Tỉnh lỵ Phước Long và thị xã Xuân Lộc",
      "Sân bay Tân Sơn Nhất, Bộ Tổng tham mưu, Biệt khu Thủ đô, Tổng nha Cảnh sát và Dinh Độc Lập",
      "Cố đô Huế và cảng Đà Nẵng",
      "Thị xã Buôn Ma Thuột và sân bay Pleiku"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "5 cánh quân tiến công thần tốc đánh chiếm 5 mục tiêu đầu não của chính quyền Sài Gòn và cắm cờ chiến thắng tại Dinh Độc Lập trưa 30-4-1975."
  },
  {
    "id": "hist12_w34_q8",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Phong trào 'Đồng khởi' (1959 - 1960) ở miền Nam có điểm khác biệt nổi bật nào so với giai đoạn 1954 - 1958?",
    "options": [
      "Chuyển từ đấu tranh chính trị hòa bình giữ gìn lực lượng sang kết hợp đấu tranh chính trị với khởi nghĩa vũ trang giành chính quyền ở cơ sở",
      "Chỉ tập trung biểu tình ở các đô thị lớn",
      "Chuyển sang chiến tranh quy mô sư đoàn đánh vào Sài Gòn",
      "Nhờ quân đội miền Bắc đổ bộ trực tiếp vào Bến Tre"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Đồng khởi 1959-1960 đánh dấu bước chuyển từ thế giữ gìn lực lượng sang thế tiến công, kết hợp đấu tranh chính trị và vũ trang."
  },
  {
    "id": "hist12_w34_q9",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Luật Đầu tư nước ngoài tại Việt Nam được Quốc hội thông qua lần đầu tiên vào năm nào (tạo hành lang pháp lý thu hút vốn FDI thời kỳ Đổi mới)?",
    "options": [
      "Năm 1995",
      "Năm 1987",
      "Năm 1981",
      "Năm 1976"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Tháng 12-1987, Quốc hội thông qua Luật Đầu tư nước ngoài tại Việt Nam — một trong những đạo luật mở cửa sớm và thông thoáng nhất khu vực lúc bấy giờ."
  },
  {
    "id": "hist12_w34_q10",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Đề thi thử Tốt nghiệp THPT Lịch Sử 2026 - Đề số 2",
    "question": "Việt Nam và Hoa Kỳ chính thức thiết lập quan hệ ngoại giao bình thường vào ngày 11-7-1995 dưới thời Tổng thống Mỹ nào?",
    "options": [
      "Richard Nixon",
      "Ronald Reagan",
      "Bill Clinton",
      "Barack Obama"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ngày 11-7-1995 (theo giờ Mỹ, 12-7-1995 giờ VN), Tổng thống Mỹ Bill Clinton và Thủ tướng Việt Nam Võ Văn Kiệt tuyên bố bình thường hóa quan hệ ngoại giao."
  },
  {
    "id": "hist12_w35_q1",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Khi ôn tập bằng bản đồ tư duy các mốc thời gian Lịch sử Việt Nam 1945 - 1975, chuỗi sự kiện nào phản ánh đúng thứ tự tiến triển của cuộc kháng chiến chống Pháp (1945 - 1954)?",
    "options": [
      "Biên giới (1950) → Việt Bắc (1947) → Giơnevơ (1954) → Điện Biên Phủ (1954)",
      "Việt Bắc (1947) → Toàn quốc kháng chiến (1946) → Điện Biên Phủ (1954) → Biên giới (1950)",
      "Toàn quốc kháng chiến (1946) → Việt Bắc (1947) → Biên giới (1950) → Đông - Xuân 1953 - 1954 → Điện Biên Phủ & Giơnevơ (1954)",
      "Đông - Xuân 1953 - 1954 → Toàn quốc kháng chiến (1946) → Biên giới (1950)"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trục thời gian chuẩn 9 năm kháng chiến chống Pháp: 1946 (bùng nổ) → 1947 (phản công bảo vệ căn cứ) → 1950 (giành chủ động) → 1953-1954 (tiến công chiến lược & kết thúc thắng lợi)."
  },
  {
    "id": "hist12_w35_q2",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Chuỗi các chiến lược chiến tranh xâm lược thực dân mới của Mỹ ở miền Nam Việt Nam (1954 - 1975) theo đúng thứ tự thời gian là:",
    "options": [
      "Chiến tranh đơn phương (1954-1960) → Chiến tranh đặc biệt (1961-1965) → Chiến tranh cục bộ (1965-1968) → Việt Nam hóa chiến tranh (1969-1973/1975)",
      "Chiến tranh cục bộ → Chiến tranh đặc biệt → Việt Nam hóa → Chiến tranh đơn phương",
      "Việt Nam hóa → Chiến tranh cục bộ → Chiến tranh đặc biệt",
      "Chiến tranh đặc biệt → Chiến tranh cục bộ → Chiến tranh đơn phương → Việt Nam hóa"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Mỗi khi một chiến lược bị quân dân ta đánh bại, Mỹ buộc phải thay đổi sang chiến lược mới với mức độ leo thang rồi xuống thang tương ứng."
  },
  {
    "id": "hist12_w35_q3",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Bí quyết phân biệt nhanh hai mốc lịch sử dễ nhầm lẫn: Chiến thắng Ấp Bắc (1963) và Chiến thắng Vạn Tường (1965) là:",
    "options": [
      "Vạn Tường diễn ra trước Ấp Bắc 2 năm",
      "Ấp Bắc đánh thắng Pháp; Vạn Tường đánh thắng Nhật",
      "Ấp Bắc (1963) đánh thắng quân Sài Gòn trong 'Chiến tranh đặc biệt'; Vạn Tường (1965) đánh thắng quân viễn chinh Mỹ trong 'Chiến tranh cục bộ'",
      "Ấp Bắc diễn ra ở miền Bắc; Vạn Tường diễn ra ở Tây Nguyên"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Gắn mỗi trận mở đầu với đối tượng tác chiến và chiến lược chiến tranh tương ứng giúp không bao giờ nhầm lẫn."
  },
  {
    "id": "hist12_w35_q4",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Khi gặp câu hỏi so sánh 'Điểm giống nhau' giữa các chiến dịch lớn (như Việt Bắc 1947, Biên giới 1950, Điện Biên Phủ 1954), thí sinh cần tránh 'bẫy' nào?",
    "options": [
      "Kiểm tra từ khóa loại trừ trong đề bài",
      "Chọn đặc điểm chung về mục tiêu tiêu diệt sinh lực địch và bảo vệ Tổ quốc",
      "Tránh chọn đặc điểm riêng chỉ có ở một chiến dịch (như 'giành thế chủ động' chỉ thuộc Biên giới 1950 hay 'đánh tập đoàn cứ điểm' chỉ thuộc Điện Biên Phủ 1954)",
      "Đối chiếu bối cảnh lịch sử của từng chiến dịch"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trong câu hỏi so sánh điểm giống nhau, đáp án đúng phải thỏa mãn đồng thời TẤT CẢ các sự kiện được hỏi."
  },
  {
    "id": "hist12_w35_q5",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Hệ thống các kỳ Đại hội Đảng có tính bước ngoặt trong giai đoạn 1951 - 1986 cần ghi nhớ theo đúng trình tự là:",
    "options": [
      "Đại hội II (1945) → Đại hội IV (1954) → Đại hội VI (1975)",
      "Đại hội I (1951) → Đại hội II (1960) → Đại hội III (1986)",
      "Đại hội III (1951) → Đại hội II (1960) → Đại hội VI (1976) → Đại hội IV (1986)",
      "Đại hội II (1951 - Kháng chiến thắng lợi) → Đại hội III (1960 - Xây dựng CNXH miền Bắc, giải phóng miền Nam) → Đại hội IV (1976 - Thống nhất, cả nước đi lên CNXH) → Đại hội VI (1986 - Khởi xướng Đổi mới)"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Nắm vững 4 kỳ Đại hội bước ngoặt (II-1951, III-1960, IV-1976, VI-1986) giúp định vị chính xác mọi chủ trương lớn của Đảng."
  },
  {
    "id": "hist12_w35_q6",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Trong đề thi trắc nghiệm Lịch sử theo định hướng đánh giá năng lực (GDPT 2018), với dạng câu hỏi dựa trên đoạn tư liệu trích dẫn, nguyên tắc làm bài chuẩn xác là:",
    "options": [
      "Bỏ qua đoạn tư liệu, chỉ chọn theo cảm tính",
      "Đọc kỹ nội dung đoạn tư liệu kết hợp đối chiếu với bối cảnh lịch sử thực tế để chọn đáp án vừa đúng lịch sử vừa bám sát tư liệu",
      "Chọn đáp án nào chứa nhiều con số nhất",
      "Luôn chọn phương án có từ 'tất cả' hoặc 'duy nhất'"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Câu hỏi khai thác tư liệu đòi hỏi đọc hiểu thông tin trong văn bản nguồn kết hợp kiến thức nền lịch sử."
  },
  {
    "id": "hist12_w35_q7",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Bốn ngày lễ lớn gắn với 4 thắng lợi vĩ đại trong thế kỷ XX của dân tộc Việt Nam theo đúng thứ tự ngày/tháng/năm lịch sử là:",
    "options": [
      "3-2-1930 → 7-5-1954 → 2-9-1945 → 30-4-1975",
      "3-2-1930 (Thành lập Đảng) → 2-9-1945 (Quốc khánh) → 7-5-1954 (Điện Biên Phủ) → 30-4-1975 (Giải phóng miền Nam, thống nhất đất nước)",
      "2-9-1945 → 3-2-1930 → 30-4-1975 → 7-5-1954",
      "19-8-1945 → 3-2-1930 → 27-1-1973 → 7-5-1954"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Ghi nhớ 4 mốc son: 3-2-1930, 2-9-1945, 7-5-1954, 30-4-1975 tạo khung xương vững chắc cho toàn bộ Lịch sử Việt Nam hiện đại."
  },
  {
    "id": "hist12_w35_q8",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Khi phân tích nguyên nhân thắng lợi của Cách mạng tháng Tám (1945), kháng chiến chống Pháp (1954) và kháng chiến chống Mỹ (1975), nhân tố nào luôn giữ vai trò 'nguyên nhân chủ quan quyết định nhất'?",
    "options": [
      "Sự lãnh đạo đúng đắn, sáng suốt của Đảng Cộng sản Việt Nam đứng đầu là Chủ tịch Hồ Chí Minh",
      "Sự suy yếu nội bộ của kẻ thù",
      "Sự giúp đỡ vật chất của các nước đồng minh",
      "Điều kiện thời tiết thuận lợi"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Trong mọi thắng lợi của cách mạng Việt Nam từ 1930 đến nay, sự lãnh đạo của Đảng luôn là nhân tố quyết định hàng đầu."
  },
  {
    "id": "hist12_w35_q9",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Để tránh bẫy nhầm lẫn giữa hai hội nghị quốc tế lớn năm 1954 và 1973, học sinh cần nhớ chính xác:",
    "options": [
      "Cả hai hội nghị đều do Liên Hợp Quốc chủ trì trực tiếp",
      "Giơnevơ (21-7-1954) kết thúc kháng chiến chống Pháp (tại Thụy Sĩ); Pari (27-1-1973) buộc Mỹ chấm dứt chiến tranh, rút quân (tại Pháp)",
      "Giơnevơ (1973) chống Mỹ; Pari (1954) chống Pháp",
      "Cả hai hội nghị đều diễn ra tại thủ đô Luân Đôn (Anh)"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "1954 - Điện Biên Phủ - Giơnevơ (chống Pháp); 1972/1973 - Điện Biên Phủ trên không - Pari (chống Mỹ)."
  },
  {
    "id": "hist12_w35_q10",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Bản đồ tư duy toàn bộ mốc thời gian lịch sử & Bí quyết đạt điểm 10",
    "question": "Bài học xuyên suốt từ lịch sử dân tộc Việt Nam thế kỷ XX gửi gắm tới thế hệ trẻ hôm nay là:",
    "options": [
      "Chỉ cần ghi nhớ ngày tháng năm mà không cần rút ra bài học thực tiễn",
      "Trân trọng giá trị của độc lập, hòa bình; phát huy tinh thần yêu nước, tự lực tự cường, sáng tạo để xây dựng và bảo vệ vững chắc Tổ quốc Việt Nam XHCN",
      "Xem nhẹ vai trò của khối đại đoàn kết toàn dân tộc",
      "Khép kín đất nước, hạn chế giao lưu văn hóa quốc tế"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu với mốc thời gian và sự kiện Lịch sử 12 GDPT 2018.",
    "explanation": "Học lịch sử để hiểu cội nguồn, trân trọng sự hy sinh của cha ông và hun đúc trách nhiệm công dân xây dựng đất nước phồn vinh, hùng cường."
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
