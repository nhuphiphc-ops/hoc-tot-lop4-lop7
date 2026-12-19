// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TIẾNG VIỆT LỚP 1
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 - 35 TUẦN × 10 CÂU HỎI (350 CÂU)
// ĐẦY ĐỦ ÂM CHỮ, 6 THANH ĐIỆU, GHÉP VẦN, CHÍNH TẢ, TỪ NGỮ, CÂU NGẮN, GIAO TIẾP & ĐỌC HIỂU

export const STAGES_TV1 = [
  {
    "id": 1,
    "title": "Chặng 1: Làm Quen Âm Chữ & 6 Thanh Điệu",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Nhận diện chữ cái, nguyên âm, phụ âm đầu và 6 thanh điệu cơ bản",
    "icon": "BookOpen",
    "color": "from-amber-400 to-orange-500"
  },
  {
    "id": 2,
    "title": "Chặng 2: Ghép Vần & Quy Tắc Chính Tả",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Ghép vần quen thuộc, phân biệt vần dễ nhầm và quy tắc c/k, g/gh, ng/ngh",
    "icon": "Compass",
    "color": "from-emerald-400 to-teal-500"
  },
  {
    "id": 3,
    "title": "Chặng 3: Từ Ngữ, Câu Ngắn & Giao Tiếp Lễ Phép",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Mở rộng vốn từ, ghép câu ngắn có nghĩa và ứng xử lễ phép hằng ngày",
    "icon": "Award",
    "color": "from-blue-400 to-indigo-500"
  },
  {
    "id": 4,
    "title": "Chặng 4: Đọc Hiểu & Tự Tin Lên Lớp 2",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Đọc hiểu đoạn văn ngắn 2–4 câu, chính tả nâng cao và ôn tập cuối năm",
    "icon": "GraduationCap",
    "color": "from-pink-400 to-rose-500"
  }
];

export const TOPIC_CATEGORIES_TV1 = [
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

export const WEEKS_METADATA_TV1 = {
  "1": {
    "title": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "desc": "Nhận biết các chữ cái a, o, ô, ơ cùng dấu thanh sắc và thanh huyền"
  },
  "2": {
    "title": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "desc": "Luyện nhận diện phụ âm đầu b, c, d, đ và đánh vần tiếng một âm tiết"
  },
  "3": {
    "title": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "desc": "Làm quen e, ê, i, u, ư và phân biệt sáu thanh điệu tiếng Việt"
  },
  "4": {
    "title": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "desc": "Nhận biết âm đầu h, l, m, n, v, x và gọi đúng tên dấu thanh trong tiếng"
  },
  "5": {
    "title": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "desc": "Bước đầu phân biệt cách viết c/k và g/gh trước nguyên âm e, ê, i"
  },
  "6": {
    "title": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "desc": "Nhận diện âm ghép ng, ngh, nh, ch, tr, th và quy tắc viết ng/ngh"
  },
  "7": {
    "title": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "desc": "Phân biệt các âm đầu ph, qu, gi, r, s, t qua từ ngữ đồ vật, con vật"
  },
  "8": {
    "title": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "desc": "Củng cố bảng chữ cái tiếng Việt và nhận diện đúng cả sáu dấu thanh"
  },
  "9": {
    "title": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "desc": "Hệ thống lại âm đầu, nguyên âm đơn và ghép tiếng có nghĩa"
  },
  "10": {
    "title": "Vần ai, ay, ây, oi, ôi, ơi",
    "desc": "Đánh vần và phân biệt nhóm vần có âm cuối i, y trong từ ngữ quen thuộc"
  },
  "11": {
    "title": "Vần ao, au, âu, eo, êu, iu",
    "desc": "Nhận diện và phân biệt các vần dễ nhầm ao/au/âu và eo/êu/iu"
  },
  "12": {
    "title": "Vần an, ăn, ân, ang, ăng, âng",
    "desc": "Phân biệt chính xác nhóm vần kết thúc bằng n và ng trong từ gần gũi"
  },
  "13": {
    "title": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "desc": "Rèn kỹ năng ghép vần và đọc đúng tiếng chứa âm cuối n, ng, nh"
  },
  "14": {
    "title": "Vần at, ăt, ât, ac, ăc, âc",
    "desc": "Phân biệt nhóm vần kết thúc bằng t và c qua từ chỉ hoạt động, đồ vật"
  },
  "15": {
    "title": "Vần iên, iêng, yên, uôn, ương, ươn",
    "desc": "Luyện đọc và phân biệt các vần đôi dễ nhầm iên/iêng, uôn/ương, ươn/ương"
  },
  "16": {
    "title": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "desc": "Làm quen vần có âm đệm o, u trong từ ngữ thiên nhiên và đời sống"
  },
  "17": {
    "title": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "desc": "Thực hành chọn đúng phụ âm đầu c/k, g/gh, ng/ngh khi đứng trước i, e, ê"
  },
  "18": {
    "title": "Ôn tập học kì 1: âm, vần và chính tả",
    "desc": "Củng cố toàn bộ âm chữ, thanh điệu, vần quen thuộc và quy tắc chính tả"
  },
  "19": {
    "title": "Vốn từ chỉ người thân và trường học",
    "desc": "Nhận biết từ ngữ chỉ ông bà, bố mẹ, thầy cô, bạn bè và đồ dùng học tập"
  },
  "20": {
    "title": "Vốn từ chỉ con vật và cây cối quanh bé",
    "desc": "Mở rộng từ vựng về loài vật, bộ phận cây xanh và hoa quả quen thuộc"
  },
  "21": {
    "title": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "desc": "Phân loại từ chỉ đồ dùng gia đình và các hoạt động sinh hoạt thường gặp"
  },
  "22": {
    "title": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "desc": "Nhận diện từ miêu tả đơn giản như đỏ, cao, tròn, ngoan, vui vẻ"
  },
  "23": {
    "title": "Ghép từ thành câu ngắn có nghĩa",
    "desc": "Sắp xếp các từ lộn xộn thành câu đơn đúng trật tự và rõ ý"
  },
  "24": {
    "title": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "desc": "Làm quen cách kết thúc câu kể, câu hỏi và viết hoa chữ cái đầu câu"
  },
  "25": {
    "title": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "desc": "Chọn lời chào, lời thưa gửi phù hợp với người lớn tuổi và thầy cô"
  },
  "26": {
    "title": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "desc": "Thực hành nói lời cảm ơn, xin lỗi và đề nghị lịch sự trong tình huống gần gũi"
  },
  "27": {
    "title": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "desc": "Củng cố vốn từ theo chủ đề, đặt câu ngắn và kỹ năng giao tiếp lễ phép"
  },
  "28": {
    "title": "Đọc hiểu đoạn văn ngắn về gia đình",
    "desc": "Đọc đoạn văn 2–4 câu về sinh hoạt gia đình và trả lời câu hỏi tìm ý"
  },
  "29": {
    "title": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "desc": "Tìm chi tiết về cây cối, thời tiết, con vật trong đoạn văn ngắn"
  },
  "30": {
    "title": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "desc": "Hiểu nội dung đoạn văn kể chuyện ở lớp học, giờ ra chơi và tình bạn"
  },
  "31": {
    "title": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "desc": "Cảm nhận vần điệu, hình ảnh vui tươi và ý chính của khổ thơ ngắn"
  },
  "32": {
    "title": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "desc": "Luyện nghe đọc và chọn đúng phụ âm đầu dễ lẫn lộn khi viết chính tả"
  },
  "33": {
    "title": "Điền vần, điền từ còn thiếu trong câu văn",
    "desc": "Vận dụng vốn từ và kiến thức vần để hoàn chỉnh câu văn đúng nghĩa"
  },
  "34": {
    "title": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "desc": "Lựa chọn câu văn ngắn gọn, tình cảm phù hợp với hoàn cảnh giao tiếp"
  },
  "35": {
    "title": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "desc": "Tổng hợp âm vần, chính tả, từ vựng, câu ngắn, giao tiếp và đọc hiểu"
  }
};

export const QUESTION_BANK_TV1 = [
  {
    "id": "G1_TV_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào dưới đây có dấu mũ nhọn ở phía trên?",
    "options": [
      "Chữ a",
      "Chữ ô",
      "Chữ ơ",
      "Chữ o"
    ],
    "correctIndex": 1,
    "hint": "Quan sát phía trên vòng tròn của ba chữ o, ô và ơ.",
    "explanation": "Chữ ô gồm nét cong tròn khép kín và dấu mũ nhọn ở trên đầu."
  },
  {
    "id": "G1_TV_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào dưới đây có thêm nét râu nhỏ ở bên phải?",
    "options": [
      "Chữ ô",
      "Chữ ơ",
      "Chữ a",
      "Chữ o"
    ],
    "correctIndex": 1,
    "hint": "So sánh chữ o, ô và ơ xem chữ nào có chiếc móc nhỏ bên phải.",
    "explanation": "Chữ ơ giống chữ o nhưng có thêm nét móc (râu) nhỏ bên phải phía trên."
  },
  {
    "id": "G1_TV_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'cá' mang dấu thanh nào?",
    "options": [
      "Dấu hỏi",
      "Dấu nặng",
      "Dấu huyền",
      "Dấu sắc"
    ],
    "correctIndex": 3,
    "hint": "Dấu xiên lên từ trái sang phải trên chữ a là dấu gì?",
    "explanation": "Tiếng 'cá' có nét gạch xiên lên trên chữ a, đó là dấu sắc."
  },
  {
    "id": "G1_TV_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng 'bà' mang dấu thanh nào?",
    "options": [
      "Dấu huyền",
      "Thanh ngang",
      "Dấu ngã",
      "Dấu sắc"
    ],
    "correctIndex": 0,
    "hint": "Nhìn nét gạch xiên xuống từ trái sang phải trên đầu chữ a.",
    "explanation": "Tiếng 'bà' có nét gạch xiên xuống trên chữ a, gọi là dấu huyền."
  },
  {
    "id": "G1_TV_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có chứa cả chữ 'o' và chữ 'a'?",
    "options": [
      "hoa",
      "cò",
      "bơ",
      "cô"
    ],
    "correctIndex": 0,
    "hint": "Tách từng chữ cái trong mỗi từ để tìm cả 'o' lẫn 'a'.",
    "explanation": "Từ 'hoa' gồm ba chữ cái h, o, a nên có chứa cả chữ o và chữ a."
  },
  {
    "id": "G1_TV_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng nào dưới đây có chứa nguyên âm 'ô'?",
    "options": [
      "cô",
      "cờ",
      "cò",
      "ca"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có chữ cái hình tròn đội mũ nhọn.",
    "explanation": "Tiếng 'cô' gồm âm đầu c và nguyên âm ô có dấu mũ nhọn."
  },
  {
    "id": "G1_TV_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu thay dấu huyền trong tiếng 'cò' thành dấu sắc thì ta được tiếng nào?",
    "options": [
      "cơ",
      "cọ",
      "cỏ",
      "có"
    ],
    "correctIndex": 3,
    "hint": "Giữ nguyên chữ c và o, chỉ đổi dấu huyền thành dấu sắc.",
    "explanation": "Tiếng 'cò' khi bỏ dấu huyền và thêm dấu sắc trên chữ o sẽ thành 'có'."
  },
  {
    "id": "G1_TV_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các từ sau, từ nào có chứa âm 'ơ'?",
    "options": [
      "con bò",
      "cái ô",
      "quả bơ",
      "bó cỏ"
    ],
    "correctIndex": 2,
    "hint": "Đọc to từng từ để nhận ra chữ o có thêm nét râu bên phải.",
    "explanation": "Trong từ 'quả bơ', tiếng 'bơ' có chứa nguyên âm ơ."
  },
  {
    "id": "G1_TV_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ vật dùng để che mưa, che nắng có tên là chữ cái nào?",
    "options": [
      "Cái ô",
      "Chữ a",
      "Chữ ơ",
      "Chữ o"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng hình dáng tròn tròn của chữ có dấu mũ nhọn.",
    "explanation": "Chữ 'ô' cũng là tên của 'cái ô' dùng để che mưa, che nắng."
  },
  {
    "id": "G1_TV_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm a, o, ô, ơ và dấu sắc, huyền",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cặp tiếng nào dưới đây cùng mang dấu sắc?",
    "options": [
      "cò, lá",
      "lá, cá",
      "ba, bò",
      "bà, cá"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra cả hai tiếng xem có đều mang nét gạch xiên lên không.",
    "explanation": "Cả hai tiếng 'lá' và 'cá' đều có dấu sắc ở trên chữ a."
  },
  {
    "id": "G1_TV_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào có thêm nét gạch ngang ở thân chữ?",
    "options": [
      "Chữ b",
      "Chữ d",
      "Chữ c",
      "Chữ đ"
    ],
    "correctIndex": 3,
    "hint": "So sánh chữ d và chữ đ xem chữ nào có thanh ngang.",
    "explanation": "Chữ đ giống chữ d nhưng có thêm một nét gạch ngang ở nét sổ thẳng."
  },
  {
    "id": "G1_TV_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'bố' được ghép từ âm đầu và nguyên âm nào?",
    "options": [
      "Âm b và âm o",
      "Âm b và âm ô",
      "Âm d và âm ô",
      "Âm c và âm ô"
    ],
    "correctIndex": 1,
    "hint": "Bỏ dấu sắc ra, em nhìn xem tiếng còn lại gồm hai chữ gì.",
    "explanation": "Tiếng 'bố' gồm âm đầu b, nguyên âm ô và dấu sắc trên chữ ô."
  },
  {
    "id": "G1_TV_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi ghép âm 'c' với âm 'a' và thêm dấu huyền, ta được tiếng nào?",
    "options": [
      "cà",
      "cả",
      "cá",
      "cạ"
    ],
    "correctIndex": 0,
    "hint": "Nhớ dấu huyền là nét gạch xiên xuống bên trái.",
    "explanation": "Ghép c + a = ca, thêm dấu huyền được tiếng 'cà'."
  },
  {
    "id": "G1_TV_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng nào dưới đây bắt đầu bằng âm 'đ'?",
    "options": [
      "bà",
      "đá",
      "cá",
      "da"
    ],
    "correctIndex": 1,
    "hint": "Quan sát kỹ xem chữ đầu tiên của tiếng nào có nét gạch ngang.",
    "explanation": "Tiếng 'đá' bắt đầu bằng chữ đ (có nét gạch ngang trên thân)."
  },
  {
    "id": "G1_TV_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong từ 'cô bé', hai tiếng có âm đầu lần lượt là gì?",
    "options": [
      "d và b",
      "c và b",
      "c và d",
      "b và c"
    ],
    "correctIndex": 1,
    "hint": "Đọc lần lượt chữ cái đứng trước của tiếng 'cô' và tiếng 'bé'.",
    "explanation": "Tiếng 'cô' có âm đầu c, tiếng 'bé' có âm đầu b."
  },
  {
    "id": "G1_TV_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "application",
    "difficulty": "medium",
    "question": "Đánh vần đúng tiếng 'dê' là gì?",
    "options": [
      "cờ - ê - cê",
      "bờ - ê - bê",
      "dê - dờ - ê - dê",
      "đờ - ê - dê"
    ],
    "correctIndex": 2,
    "hint": "Chữ d không có nét gạch ngang, phát âm là 'dờ'.",
    "explanation": "Tiếng 'dê' gồm âm đầu d (dờ) ghép với nguyên âm ê."
  },
  {
    "id": "G1_TV_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thay âm đầu 'b' trong tiếng 'bò' bằng âm 'c', ta được tiếng mới là gì?",
    "options": [
      "cò",
      "cô",
      "cờ",
      "bà"
    ],
    "correctIndex": 0,
    "hint": "Giữ nguyên âm 'ò' và đổi chữ đầu thành 'c'.",
    "explanation": "Thay b bằng c trong 'bò' ta được tiếng 'cò' (tên một loài chim)."
  },
  {
    "id": "G1_TV_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cặp từ nào dưới đây chỉ có hai âm đầu b và c?",
    "options": [
      "dừa đỏ",
      "búp bê",
      "cái đèn",
      "bó cỏ"
    ],
    "correctIndex": 3,
    "hint": "Xem xét chữ cái đầu tiên của cả hai tiếng trong từng lựa chọn.",
    "explanation": "Trong 'bó cỏ', tiếng 'bó' bắt đầu bằng b và tiếng 'cỏ' bắt đầu bằng c."
  },
  {
    "id": "G1_TV_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ con vật bắt đầu bằng âm 'b'?",
    "options": [
      "con cò",
      "con dê",
      "con bò",
      "con cá"
    ],
    "correctIndex": 2,
    "hint": "Chú ý tiếng tên con vật có chữ cái đầu là 'b'.",
    "explanation": "Trong từ 'con bò', tiếng gọi tên loài vật là 'bò', bắt đầu bằng âm b."
  },
  {
    "id": "G1_TV_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Âm b, c, d, đ và ghép tiếng đơn giản",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tiếng 'đồ' gồm các bộ phận nào?",
    "options": [
      "Âm đầu d, âm ô, dấu huyền",
      "Âm đầu đ, âm o, dấu sắc",
      "Âm đầu đ, âm ô, dấu huyền",
      "Âm đầu b, âm ô, dấu huyền"
    ],
    "correctIndex": 2,
    "hint": "Tách âm đầu, nguyên âm có mũ và dấu thanh của tiếng 'đồ'.",
    "explanation": "Tiếng 'đồ' được tạo bởi âm đầu đ, nguyên âm ô và thanh huyền."
  },
  {
    "id": "G1_TV_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào có nét móc nhỏ ở bên phải phía trên chữ u?",
    "options": [
      "Chữ ư",
      "Chữ ơ",
      "Chữ ê",
      "Chữ u"
    ],
    "correctIndex": 0,
    "hint": "Tìm chữ cái đứng liền sau chữ u trong bảng chữ cái.",
    "explanation": "Chữ ư giống chữ u nhưng có thêm chiếc râu (móc) nhỏ ở bên phải."
  },
  {
    "id": "G1_TV_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng nào dưới đây mang dấu hỏi?",
    "options": [
      "có",
      "cỏ",
      "cò",
      "cọ"
    ],
    "correctIndex": 1,
    "hint": "Dấu hỏi có hình dáng giống chiếc móc câu nhỏ ở phía trên.",
    "explanation": "Tiếng 'cỏ' có dấu móc nhỏ giống dấu chấm hỏi ở trên chữ o."
  },
  {
    "id": "G1_TV_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu nào luôn được đặt ở phía dưới nguyên âm?",
    "options": [
      "Dấu huyền",
      "Dấu ngã",
      "Dấu sắc",
      "Dấu nặng"
    ],
    "correctIndex": 3,
    "hint": "Quan sát vị trí của chấm tròn nhỏ trong các tiếng như 'mẹ', 'cọ', 'hạ'.",
    "explanation": "Dấu nặng là một dấu chấm tròn đặt ở phía dưới nguyên âm."
  },
  {
    "id": "G1_TV_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng 'sữa' mang dấu thanh nào?",
    "options": [
      "Dấu hỏi",
      "Dấu sắc",
      "Dấu nặng",
      "Dấu ngã"
    ],
    "correctIndex": 3,
    "hint": "Dấu lượn sóng trên chữ ư là dấu thanh gì?",
    "explanation": "Tiếng 'sữa' có dấu lượn sóng phía trên chữ ư, đó là dấu ngã."
  },
  {
    "id": "G1_TV_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có chứa cả âm 'e' và âm 'ê'?",
    "options": [
      "đi bộ",
      "chú gà",
      "cái cốc",
      "bé bê"
    ],
    "correctIndex": 3,
    "hint": "Tìm cặp từ có một tiếng chứa chữ e không mũ và một tiếng chứa chữ ê có mũ.",
    "explanation": "Trong 'bé bê', tiếng 'bé' có chữ e còn tiếng 'bê' có chữ ê."
  },
  {
    "id": "G1_TV_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng nào dưới đây có chứa nguyên âm 'i'?",
    "options": [
      "quả bơ",
      "cá cờ",
      "bí đỏ",
      "củ ấu"
    ],
    "correctIndex": 2,
    "hint": "Quan sát chữ cái thẳng đứng có dấu chấm nhỏ ở trên.",
    "explanation": "Trong từ 'bí đỏ', tiếng 'bí' chứa nguyên âm i kèm dấu sắc."
  },
  {
    "id": "G1_TV_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thay dấu nặng trong tiếng 'bị' bằng dấu sắc, ta được tiếng gì?",
    "options": [
      "bí",
      "bỉ",
      "bì",
      "bĩ"
    ],
    "correctIndex": 0,
    "hint": "Bỏ dấu chấm ở dưới chữ i và đặt nét xiên lên phía trên.",
    "explanation": "Tiếng 'bị' khi đổi dấu nặng sang dấu sắc sẽ trở thành tiếng 'bí'."
  },
  {
    "id": "G1_TV_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sáu thanh điệu tiếng Việt gồm thanh ngang và năm dấu thanh nào?",
    "options": [
      "Sắc, huyền, hỏi, ngã, nặng",
      "Huyền, sắc, hỏi, chấm, nặng",
      "Sắc, huyền, móc, mũ, nặng",
      "Hỏi, ngã, tròn, ngang, sắc"
    ],
    "correctIndex": 0,
    "hint": "Nhớ tên 5 dấu thanh đặt trên hoặc dưới chữ cái nguyên âm.",
    "explanation": "Tiếng Việt có 6 thanh điệu: ngang (không dấu), sắc, huyền, hỏi, ngã và nặng."
  },
  {
    "id": "G1_TV_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tiếng 'củ' trong 'củ cải' có nguyên âm và dấu thanh gì?",
    "options": [
      "Nguyên âm u và dấu hỏi",
      "Nguyên âm o và dấu nặng",
      "Nguyên âm ư và dấu hỏi",
      "Nguyên âm u và dấu ngã"
    ],
    "correctIndex": 0,
    "hint": "Nhìn kỹ xem chữ có râu hay không và dấu thanh hình móc câu.",
    "explanation": "Tiếng 'củ' gồm âm đầu c, nguyên âm u và dấu hỏi đặt trên chữ u."
  },
  {
    "id": "G1_TV_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên âm e, ê, i, u, ư và dấu hỏi, ngã, nặng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các từ sau, từ nào không có dấu thanh nặng?",
    "options": [
      "chú cún",
      "bạn bè",
      "quả thị",
      "mẹ bé"
    ],
    "correctIndex": 0,
    "hint": "Đọc chậm từng tiếng để tìm từ không có chấm tròn ở dưới chữ cái.",
    "explanation": "Từ 'chú cún' chỉ có hai dấu sắc; các từ còn lại đều có tiếng mang dấu nặng (thị, bạn, mẹ)."
  },
  {
    "id": "G1_TV_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'mẹ' bắt đầu bằng âm đầu nào?",
    "options": [
      "Âm n",
      "Âm m",
      "Âm l",
      "Âm h"
    ],
    "correctIndex": 1,
    "hint": "Nhìn chữ cái đứng đầu tiên của tiếng 'mẹ' có ba nét sổ xuống.",
    "explanation": "Tiếng 'mẹ' gồm âm đầu m, nguyên âm e và dấu nặng."
  },
  {
    "id": "G1_TV_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào có hai nét xiên bắt chéo nhau ở giữa giống dấu nhân?",
    "options": [
      "Chữ l",
      "Chữ h",
      "Chữ x",
      "Chữ v"
    ],
    "correctIndex": 2,
    "hint": "Thử tưởng tượng hình dáng của dấu nhân trong môn Toán.",
    "explanation": "Chữ x gồm hai nét xiên (hoặc cong) giao nhau ở chính giữa giống dấu nhân."
  },
  {
    "id": "G1_TV_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'nơ' khác tiếng 'mơ' ở bộ phận nào?",
    "options": [
      "Dấu thanh",
      "Nguyên âm",
      "Số chữ cái",
      "Âm đầu"
    ],
    "correctIndex": 3,
    "hint": "So sánh chữ cái đứng trước chữ ơ của hai tiếng.",
    "explanation": "Cả hai đều có nguyên âm ơ và thanh ngang, chỉ khác âm đầu n và m."
  },
  {
    "id": "G1_TV_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng bắt đầu bằng âm 'h'?",
    "options": [
      "con mèo",
      "hoa hồng",
      "lá lúa",
      "xe đạp"
    ],
    "correctIndex": 1,
    "hint": "Quan sát chữ cái đầu tiên của mỗi từ.",
    "explanation": "Cả hai tiếng 'hoa' và 'hồng' đều bắt đầu bằng âm đầu h."
  },
  {
    "id": "G1_TV_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng 'vẽ' mang dấu thanh nào?",
    "options": [
      "Dấu sắc",
      "Dấu hỏi",
      "Dấu huyền",
      "Dấu ngã"
    ],
    "correctIndex": 3,
    "hint": "Chú ý dấu lượn sóng phía trên chữ e.",
    "explanation": "Tiếng 'vẽ' có dấu ngã đặt trên nguyên âm e."
  },
  {
    "id": "G1_TV_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp từ nào dưới đây có tiếng bắt đầu bằng âm 'l'?",
    "options": [
      "vở ô li",
      "nụ cười",
      "mùa hè",
      "lọ hoa"
    ],
    "correctIndex": 3,
    "hint": "Chú ý phân biệt âm l (cao, một nét thẳng) và âm n (thấp, hai nét).",
    "explanation": "Trong 'lọ hoa', tiếng 'lọ' bắt đầu bằng âm l."
  },
  {
    "id": "G1_TV_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thay âm đầu 'h' trong tiếng 'hà' bằng âm 'l', ta được tiếng nào?",
    "options": [
      "lả",
      "lã",
      "lạ",
      "là"
    ],
    "correctIndex": 3,
    "hint": "Giữ nguyên phần 'à' (chữ a mang dấu huyền) và đổi h thành l.",
    "explanation": "Thay âm đầu h bằng l trong tiếng 'hà' ta được tiếng 'là' (như trong 'lá' thì dấu sắc, còn 'bàn là' là dấu huyền)."
  },
  {
    "id": "G1_TV_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu 'Na vẽ lá cờ', có bao nhiêu tiếng mang dấu sắc?",
    "options": [
      "3 tiếng",
      "2 tiếng",
      "0 tiếng",
      "1 tiếng"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra dấu thanh của từng tiếng: Na, vẽ, lá, cờ.",
    "explanation": "Trong bốn tiếng chỉ có tiếng 'lá' mang dấu sắc; 'Na' thanh ngang, 'vẽ' dấu ngã, 'cờ' dấu huyền."
  },
  {
    "id": "G1_TV_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Con vật kêu 'meo meo' có tên bắt đầu bằng âm nào?",
    "options": [
      "Âm m",
      "Âm x",
      "Âm n",
      "Âm v"
    ],
    "correctIndex": 0,
    "hint": "Nói tên con vật bắt chuột trong nhà thật chậm.",
    "explanation": "Con 'mèo' bắt đầu bằng âm đầu m."
  },
  {
    "id": "G1_TV_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Âm h, l, m, n, v, x và phân biệt thanh điệu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tiếng nào dưới đây có cùng dấu thanh với tiếng 'lúa'?",
    "options": [
      "xế",
      "mẹ",
      "lũ",
      "hả"
    ],
    "correctIndex": 0,
    "hint": "Xác định dấu thanh của tiếng 'lúa' rồi tìm tiếng có dấu tương tự.",
    "explanation": "Cả tiếng 'lúa' và tiếng 'xế' đều mang dấu sắc."
  },
  {
    "id": "G1_TV_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc chính tả tiếng Việt, chữ 'k' đứng trước những nguyên âm nào?",
    "options": [
      "u, ư, ơ",
      "a, o, ô",
      "e, ê, i",
      "a, ă, â"
    ],
    "correctIndex": 2,
    "hint": "Nhớ mẹo: chữ 'k' chỉ chơi thân với ba chữ e, ê, i.",
    "explanation": "Theo quy tắc chính tả, ta viết 'k' trước e, ê, i; còn lại viết 'c'."
  },
  {
    "id": "G1_TV_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc chính tả, chữ 'gh' (g kép) đứng trước những nguyên âm nào?",
    "options": [
      "a, o, u",
      "e, ê, i",
      "ă, â, ư",
      "o, ô, ơ"
    ],
    "correctIndex": 1,
    "hint": "Quy tắc của g/gh giống hệt quy tắc của c/k nhé.",
    "explanation": "Chữ 'gh' đứng trước các nguyên âm e, ê, i (ví dụ: ghẹ, ghế, ghi)."
  },
  {
    "id": "G1_TV_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây viết đúng quy tắc chính tả c/k?",
    "options": [
      "kái cốc",
      "cể chuyện",
      "kà chua",
      "kể chuyện"
    ],
    "correctIndex": 3,
    "hint": "Xem nguyên âm đứng ngay sau c/k là chữ gì.",
    "explanation": "Trước nguyên âm 'ê' phải viết 'k', nên 'kể chuyện' viết đúng chính tả."
  },
  {
    "id": "G1_TV_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'g' hay 'gh' vào chỗ trống trong từ 'cái ...ế'?",
    "options": [
      "g",
      "gh",
      "kh",
      "k"
    ],
    "correctIndex": 1,
    "hint": "Nguyên âm đứng ngay sau chỗ trống là chữ ê.",
    "explanation": "Vì đứng trước chữ 'ê' nên ta phải điền 'gh' để được từ 'cái ghế'."
  },
  {
    "id": "G1_TV_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây viết đúng chính tả?",
    "options": [
      "con ghà",
      "cái gế",
      "con gà",
      "ghõ cửa"
    ],
    "correctIndex": 2,
    "hint": "Trước nguyên âm a, o, ô phải dùng chữ 'g' đơn.",
    "explanation": "Trong 'con gà', chữ đứng sau là 'a' nên viết 'g' đơn là đúng."
  },
  {
    "id": "G1_TV_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền 'c' hay 'k' vào chỗ trống: '...éo co'.",
    "options": [
      "g",
      "c",
      "kh",
      "k"
    ],
    "correctIndex": 3,
    "hint": "Quan sát chữ cái ngay sau chỗ trống là chữ 'e'.",
    "explanation": "Vì đứng trước chữ 'e' nên phải viết 'k', thành từ 'kéo co'."
  },
  {
    "id": "G1_TV_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có âm đầu 'kh'?",
    "options": [
      "con kiến",
      "cái ghế",
      "khăn mặt",
      "gà trống"
    ],
    "correctIndex": 2,
    "hint": "Tìm từ bắt đầu bằng hai chữ cái k và h ghép lại.",
    "explanation": "Tiếng 'khăn' trong 'khăn mặt' bắt đầu bằng âm ghép kh."
  },
  {
    "id": "G1_TV_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cặp từ nào viết đúng hoàn toàn theo quy tắc c/k và g/gh?",
    "options": [
      "kì nghỉ, gẹ đỏ",
      "kà rốt, ghế gỗ",
      "kì nghỉ, ghẹ đỏ",
      "cì nghỉ, ghẹ đỏ"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra từng chữ cái đứng ngay sau c, k, g, gh.",
    "explanation": "Trong 'kì nghỉ', 'k' đứng trước 'i'; trong 'ghẹ đỏ', 'gh' đứng trước 'e' đều đúng quy tắc."
  },
  {
    "id": "G1_TV_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ vật để em ngồi học có chữ đầu là âm gì?",
    "options": [
      "kh (khế)",
      "gh (ghế)",
      "g (gế)",
      "k (kế)"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ đến món đồ dùng đi kèm với bàn học.",
    "explanation": "Từ 'ghế' viết bằng âm ghép 'gh' vì đứng trước nguyên âm ê."
  },
  {
    "id": "G1_TV_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Âm g, gh, k, kh và quy tắc c/k, g/gh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn chữ thích hợp điền vào chỗ trống: 'Bé ...i chép bài'.",
    "options": [
      "g",
      "gh",
      "c",
      "k"
    ],
    "correctIndex": 1,
    "hint": "Từ cần điền nghĩa là viết chữ vào vở, có nguyên âm 'i' theo sau.",
    "explanation": "Vì đứng trước nguyên âm 'i' nên phải viết 'gh' để được tiếng 'ghi' trong 'ghi chép'."
  },
  {
    "id": "G1_TV_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc chính tả, âm ghép 'ngh' (ng ba chữ) đứng trước những nguyên âm nào?",
    "options": [
      "e, ê, i",
      "u, ư, a",
      "a, o, ô",
      "o, ơ, u"
    ],
    "correctIndex": 0,
    "hint": "Ba chữ kép gh, k, ngh có chung một quy tắc đi với e, ê, i.",
    "explanation": "Ta viết 'ngh' khi đứng trước các nguyên âm e, ê, i (ví dụ: nghe, nghệ, nghỉ)."
  },
  {
    "id": "G1_TV_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'nhà' bắt đầu bằng âm ghép nào?",
    "options": [
      "ch",
      "nh",
      "ngh",
      "ng"
    ],
    "correctIndex": 1,
    "hint": "Nhìn hai chữ cái đầu tiên ghép lại thành một âm.",
    "explanation": "Tiếng 'nhà' gồm âm đầu nh, nguyên âm a và dấu huyền."
  },
  {
    "id": "G1_TV_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng bắt đầu bằng âm 'tr'?",
    "options": [
      "cá chép",
      "con trâu",
      "con chó",
      "con thỏ"
    ],
    "correctIndex": 1,
    "hint": "Tìm chữ ghép gồm chữ t và chữ r đứng đầu tiếng.",
    "explanation": "Tiếng 'trâu' trong 'con trâu' bắt đầu bằng âm đầu tr."
  },
  {
    "id": "G1_TV_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ng' hay 'ngh' vào chỗ trống: 'lắng ...e'.",
    "options": [
      "ch",
      "ngh",
      "ng",
      "nh"
    ],
    "correctIndex": 1,
    "hint": "Chữ cái đứng ngay sau chỗ trống là nguyên âm 'e'.",
    "explanation": "Trước nguyên âm 'e' ta bắt buộc viết 'ngh', được từ 'lắng nghe'."
  },
  {
    "id": "G1_TV_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ng' hay 'ngh' vào chỗ trống: '...ủ trưa'.",
    "options": [
      "nh",
      "th",
      "ng",
      "ngh"
    ],
    "correctIndex": 2,
    "hint": "Chữ cái đứng ngay sau chỗ trống là nguyên âm 'ủ' (u).",
    "explanation": "Trước nguyên âm 'u' ta viết 'ng' (hai chữ), được từ 'ngủ trưa'."
  },
  {
    "id": "G1_TV_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây chứa âm đầu 'th'?",
    "options": [
      "trái cam",
      "nho chín",
      "chú chó",
      "thước kẻ"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ bắt đầu bằng chữ t ghép với chữ h.",
    "explanation": "Trong 'thước kẻ', tiếng 'thước' bắt đầu bằng âm đầu th."
  },
  {
    "id": "G1_TV_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong các từ sau, từ nào viết sai quy tắc ng/ngh?",
    "options": [
      "nghỉ hè",
      "ngĩ ngơi",
      "ngồi học",
      "nghe nhạc"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra xem có tiếng nào dùng 'ng' đứng trước e, ê, i không.",
    "explanation": "Từ 'ngĩ ngơi' viết sai vì trước chữ i phải dùng 'ngh' (đúng phải là 'nghĩ ngơi')."
  },
  {
    "id": "G1_TV_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ghép âm đầu 'ch' với nguyên âm 'a' và thanh ngang (không dấu), ta được tiếng chỉ người thân nào?",
    "options": [
      "chà",
      "chạ",
      "cha",
      "chả"
    ],
    "correctIndex": 2,
    "hint": "Tiếng không mang dấu thanh nào, dùng để gọi bố.",
    "explanation": "Ghép âm ch + a (thanh ngang) được tiếng 'cha', nghĩa là bố."
  },
  {
    "id": "G1_TV_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "exam",
    "difficulty": "easy",
    "question": "Củ gì có màu vàng cam, thường dùng để nấu cà ri, bắt đầu bằng âm 'ngh'?",
    "options": [
      "Củ nghệ",
      "Củ ngô",
      "Củ cải",
      "Củ tỏi"
    ],
    "correctIndex": 0,
    "hint": "Tìm tên loại củ có chữ 'e' hoặc 'ê' sau âm ngh.",
    "explanation": "Trong từ 'củ nghệ', tiếng 'nghệ' bắt đầu bằng âm ngh đứng trước chữ ê."
  },
  {
    "id": "G1_TV_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ng, ngh, nh, ch, tr, th và từ ngữ gần gũi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cặp từ nào đều có âm đầu 'ch'?",
    "options": [
      "con trâu",
      "chú thỏ",
      "chú chim",
      "thỏ trắng"
    ],
    "correctIndex": 2,
    "hint": "So sánh chữ cái đầu tiên của cả hai tiếng trong từng cặp.",
    "explanation": "Cả hai tiếng 'chú' và 'chim' đều bắt đầu bằng âm đầu ch."
  },
  {
    "id": "G1_TV_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây bắt đầu bằng âm 'ph'?",
    "options": [
      "phở bò",
      "rổ rá",
      "quả na",
      "tủ gỗ"
    ],
    "correctIndex": 0,
    "hint": "Nhìn hai chữ cái p và h ghép lại ở đầu tiếng.",
    "explanation": "Tiếng 'phở' trong 'phở bò' bắt đầu bằng âm ghép ph."
  },
  {
    "id": "G1_TV_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Âm đầu 'qu' luôn luôn có hai chữ cái nào đi cùng nhau?",
    "options": [
      "g và i",
      "p và h",
      "q và u",
      "t và r"
    ],
    "correctIndex": 2,
    "hint": "Nhìn chữ cái đầu tiên của các từ 'quả', 'quà', 'quê'.",
    "explanation": "Trong tiếng Việt, chữ q luôn đi liền với chữ u tạo thành âm đầu qu."
  },
  {
    "id": "G1_TV_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'gió' bắt đầu bằng âm đầu nào?",
    "options": [
      "r",
      "g",
      "d",
      "gi"
    ],
    "correctIndex": 3,
    "hint": "Phát âm kỹ và nhìn hai chữ cái đứng trước chữ o.",
    "explanation": "Tiếng 'gió' gồm âm đầu gi, nguyên âm o và dấu sắc."
  },
  {
    "id": "G1_TV_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng bắt đầu bằng âm 'r'?",
    "options": [
      "sư tử",
      "rùa con",
      "quạ đen",
      "tôm hùm"
    ],
    "correctIndex": 1,
    "hint": "Tìm tên con vật bắt đầu bằng chữ cái r.",
    "explanation": "Trong 'rùa con', tiếng 'rùa' bắt đầu bằng âm đầu r."
  },
  {
    "id": "G1_TV_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ph' hay 's' vào chỗ trống để được từ chỉ đồ vật dùng viết bảng: 'viên ...ấn'.",
    "options": [
      "ph",
      "t",
      "s",
      "r"
    ],
    "correctIndex": 0,
    "hint": "Nhớ tên đồ vật thầy cô thường cầm để viết lên bảng đen.",
    "explanation": "Điền âm đầu 'ph' ta được từ 'viên phấn' dùng để viết bảng."
  },
  {
    "id": "G1_TV_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "application",
    "difficulty": "medium",
    "question": "Con vật có bốn chân, bơi giỏi và mang ngôi nhà trên lưng bắt đầu bằng âm 'r' là con gì?",
    "options": [
      "con sóc",
      "con tôm",
      "con giun",
      "con rùa"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ đến loài vật bò chậm có chiếc mai cứng trên lưng.",
    "explanation": "Con rùa có mai cứng trên lưng và tên tiếng 'rùa' bắt đầu bằng âm r."
  },
  {
    "id": "G1_TV_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong câu 'Sóc nhỏ trèo cây sấu', có mấy tiếng bắt đầu bằng âm 's'?",
    "options": [
      "0 tiếng",
      "3 tiếng",
      "1 tiếng",
      "2 tiếng"
    ],
    "correctIndex": 3,
    "hint": "Đếm các tiếng mở đầu bằng chữ s trong câu đã cho.",
    "explanation": "Có 2 tiếng bắt đầu bằng âm s là 'Sóc' và 'sấu'."
  },
  {
    "id": "G1_TV_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có cả tiếng bắt đầu bằng 't' và tiếng bắt đầu bằng 'qu'?",
    "options": [
      "túi quà",
      "phố cổ",
      "con rùa",
      "sư tử"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra âm đầu của cả hai tiếng trong mỗi đáp án.",
    "explanation": "Trong 'túi quà', tiếng 'túi' bắt đầu bằng t và tiếng 'quà' bắt đầu bằng qu."
  },
  {
    "id": "G1_TV_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tiếng 'giỏ' trong 'giỏ hoa' gồm các bộ phận nào?",
    "options": [
      "Âm đầu gi, nguyên âm o, dấu hỏi",
      "Âm đầu g, nguyên âm o, dấu hỏi",
      "Âm đầu gi, nguyên âm ô, dấu ngã",
      "Âm đầu d, nguyên âm i, dấu hỏi"
    ],
    "correctIndex": 0,
    "hint": "Tách âm đầu gi ra khỏi nguyên âm o và xem dấu trên chữ o.",
    "explanation": "Tiếng 'giỏ' được tạo bởi âm đầu gi, nguyên âm o và thanh hỏi."
  },
  {
    "id": "G1_TV_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Âm ph, qu, gi, r, s, t và nhận diện âm đầu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ nào dưới đây không có âm đầu là 'qu'?",
    "options": [
      "quê hương",
      "phòng học",
      "quả cam",
      "quạt máy"
    ],
    "correctIndex": 1,
    "hint": "Tìm từ bắt đầu bằng âm khác hẳn với ba từ còn lại.",
    "explanation": "Ba từ 'quả cam', 'quạt máy', 'quê hương' đều có tiếng bắt đầu bằng qu, chỉ có 'phòng học' bắt đầu bằng ph."
  },
  {
    "id": "G1_TV_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bảng chữ cái tiếng Việt chuẩn có tất cả bao nhiêu chữ cái?",
    "options": [
      "30 chữ cái",
      "24 chữ cái",
      "29 chữ cái",
      "26 chữ cái"
    ],
    "correctIndex": 2,
    "hint": "Đây là số lượng chữ cái gồm cả a, ă, â, đ, e, ê, o, ô, ơ, u, ư.",
    "explanation": "Bảng chữ cái tiếng Việt có tất cả 29 chữ cái."
  },
  {
    "id": "G1_TV_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ in hoa của chữ 'a' là chữ nào?",
    "options": [
      "O",
      "A",
      "Ă",
      "Â"
    ],
    "correctIndex": 1,
    "hint": "Tìm chữ cái không có thêm dấu phụ phía trên.",
    "explanation": "Dạng in hoa của chữ 'a' là 'A'."
  },
  {
    "id": "G1_TV_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tiếng sau, tiếng nào mang thanh ngang (không dấu)?",
    "options": [
      "cỏ",
      "lá",
      "hoa",
      "nhà"
    ],
    "correctIndex": 2,
    "hint": "Thanh ngang là tiếng không có bất kỳ dấu thanh nào ở trên hay dưới.",
    "explanation": "Tiếng 'hoa' không có dấu thanh nên thuộc thanh ngang."
  },
  {
    "id": "G1_TV_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "application",
    "difficulty": "easy",
    "question": "Cặp chữ in thường – in hoa nào dưới đây ghép đúng?",
    "options": [
      "b - D",
      "g - Q",
      "d - D",
      "e - Ô"
    ],
    "correctIndex": 2,
    "hint": "Quan sát hình dáng tương ứng của chữ in thường và in hoa.",
    "explanation": "Chữ 'd' in thường tương ứng với chữ 'D' in hoa."
  },
  {
    "id": "G1_TV_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng 'đũa' mang dấu thanh nào?",
    "options": [
      "Dấu ngã",
      "Dấu nặng",
      "Dấu hỏi",
      "Dấu sắc"
    ],
    "correctIndex": 0,
    "hint": "Nhìn dấu hình lượn sóng đặt trên nguyên âm u.",
    "explanation": "Tiếng 'đũa' có dấu ngã đặt trên chữ u."
  },
  {
    "id": "G1_TV_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm tiếng nào dưới đây có đủ 6 thanh điệu (ngang, sắc, huyền, hỏi, ngã, nặng)?",
    "options": [
      "ma, má, mà, mả, mã, mạ",
      "ca, cá, cà, cả, cạ, cờ",
      "ma, má, mà, mả, mạ, ba",
      "ba, bá, bà, bả, bạ, bó"
    ],
    "correctIndex": 0,
    "hint": "Đếm lần lượt từng thanh trên cùng một vần để không bị thiếu hay trùng.",
    "explanation": "Dãy 'ma, má, mà, mả, mã, mạ' thể hiện đủ 6 thanh điệu tiếng Việt."
  },
  {
    "id": "G1_TV_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chữ in hoa của chữ 'đ' có đặc điểm gì khác chữ 'D'?",
    "options": [
      "Có thêm dấu râu ở bên phải",
      "Có thêm nét gạch ngang ở thân",
      "Có thêm dấu mũ ở trên đầu",
      "Không có điểm gì khác"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại sự khác nhau giữa chữ d và chữ đ in thường.",
    "explanation": "Chữ 'Đ' in hoa giống chữ 'D' nhưng có thêm nét gạch ngang ngắn ở nét thẳng."
  },
  {
    "id": "G1_TV_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi bắt đầu viết tên riêng của em (ví dụ: Lan, Minh), em cần viết chữ cái đầu như thế nào?",
    "options": [
      "Viết nghiêng",
      "Viết hoa",
      "Viết dấu nặng",
      "Bỏ dấu thanh"
    ],
    "correctIndex": 1,
    "hint": "Nhớ quy tắc viết tên người trong tiếng Việt.",
    "explanation": "Chữ cái đầu tiên của tên riêng luôn phải được viết hoa."
  },
  {
    "id": "G1_TV_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tiếng nào dưới đây không cùng dấu thanh với các tiếng còn lại?",
    "options": [
      "cá",
      "bạn",
      "mẹ",
      "học"
    ],
    "correctIndex": 0,
    "hint": "Đọc chậm từng tiếng và gọi tên dấu thanh của mỗi tiếng.",
    "explanation": "Ba tiếng 'mẹ', 'bạn', 'học' đều mang dấu nặng; riêng tiếng 'cá' mang dấu sắc."
  },
  {
    "id": "G1_TV_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp 6 thanh điệu và chữ in thường, in hoa",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đâu là cách sắp xếp đúng thứ tự trong bảng chữ cái tiếng Việt?",
    "options": [
      "b, a, ă, â, c",
      "a, ă, â, b, c",
      "a, â, ă, c, b",
      "a, b, ă, â, c"
    ],
    "correctIndex": 1,
    "hint": "Ba chữ cái a luôn đứng liền nhau ở ngay đầu bảng chữ cái.",
    "explanation": "Đầu bảng chữ cái tiếng Việt lần lượt là: a, ă, â, b, c."
  },
  {
    "id": "G1_TV_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái nào dưới đây là nguyên âm đơn?",
    "options": [
      "Chữ ê",
      "Chữ b",
      "Chữ t",
      "Chữ m"
    ],
    "correctIndex": 0,
    "hint": "Nguyên âm là những âm khi đọc ra hơi đi ra tự do như a, o, e, i, u, ư.",
    "explanation": "Chữ 'ê' là nguyên âm đơn; các chữ b, m, t là phụ âm đầu."
  },
  {
    "id": "G1_TV_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa âm đầu ghép hai chữ cái?",
    "options": [
      "bà mẹ",
      "lá đa",
      "cá chép",
      "lá cờ"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có hai phụ âm đứng liền nhau ở đầu tiếng.",
    "explanation": "Tiếng 'chép' trong 'cá chép' có âm đầu ghép 'ch'."
  },
  {
    "id": "G1_TV_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu thanh nào trong tiếng 'bảy' được đặt ở chữ cái nào?",
    "options": [
      "Dấu hỏi đặt trên chữ y",
      "Dấu ngã đặt trên chữ a",
      "Dấu hỏi đặt trên chữ a",
      "Dấu sắc đặt trên chữ a"
    ],
    "correctIndex": 2,
    "hint": "Nhìn kỹ vị trí của dấu móc nhỏ trong tiếng 'bảy'.",
    "explanation": "Trong tiếng 'bảy', dấu hỏi được đặt phía trên nguyên âm a."
  },
  {
    "id": "G1_TV_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn từ viết đúng quy tắc chính tả:",
    "options": [
      "ngỉ nghơi",
      "ngỉ ngơi",
      "nghỉ ngơi",
      "nghỉ nghơi"
    ],
    "correctIndex": 2,
    "hint": "Trước 'i' dùng ngh, trước 'ơ' dùng ng.",
    "explanation": "Tiếng 'nghỉ' có chữ i nên dùng ngh; tiếng 'ngơi' có chữ ơ nên dùng ng."
  },
  {
    "id": "G1_TV_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "application",
    "difficulty": "easy",
    "question": "Tiếng nào dưới đây có âm đầu 'l' và thanh sắc?",
    "options": [
      "là",
      "lã",
      "nó",
      "lá"
    ],
    "correctIndex": 3,
    "hint": "Chọn tiếng có chữ đầu là l và dấu xiên lên.",
    "explanation": "Tiếng 'lá' gồm âm đầu l, nguyên âm a và dấu sắc."
  },
  {
    "id": "G1_TV_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Ghép âm đầu 'ph', nguyên âm 'ơ' và dấu hỏi ta được tiếng gì?",
    "options": [
      "phó",
      "phở",
      "phò",
      "phợ"
    ],
    "correctIndex": 1,
    "hint": "Đây là tên một món ăn sáng rất nổi tiếng của Việt Nam.",
    "explanation": "Ghép ph + ơ + thanh hỏi được tiếng 'phở'."
  },
  {
    "id": "G1_TV_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong từ 'cô giáo', tiếng 'cô' và tiếng 'giáo' có âm đầu lần lượt là gì?",
    "options": [
      "c và gi",
      "k và gi",
      "c và g",
      "c và d"
    ],
    "correctIndex": 0,
    "hint": "Chú ý tiếng 'giáo' có âm đầu gồm hai chữ cái.",
    "explanation": "Tiếng 'cô' có âm đầu là 'c', còn tiếng 'giáo' có âm đầu là 'gi'."
  },
  {
    "id": "G1_TV_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có cả hai tiếng đều mang dấu huyền?",
    "options": [
      "bà cụ",
      "bà ngoại",
      "dừa già",
      "cò trắng"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra cả hai tiếng xem có đều có dấu gạch xiên xuống không.",
    "explanation": "Trong từ 'dừa già', cả hai tiếng đều mang dấu huyền."
  },
  {
    "id": "G1_TV_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu đố: 'Con gì có mào đỏ tươi, sáng sớm gáy ò ó o?' Tên con vật đó bắt đầu bằng âm nào?",
    "options": [
      "Âm k",
      "Âm g",
      "Âm c",
      "Âm gh"
    ],
    "correctIndex": 1,
    "hint": "Con vật đó có tên gồm âm đầu và nguyên âm a kèm dấu huyền.",
    "explanation": "Đó là con gà; trước nguyên âm a ta viết âm đầu 'g' đơn."
  },
  {
    "id": "G1_TV_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập âm chữ và đánh vần tiếng cơ bản",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn cặp từ viết đúng chính tả hoàn toàn:",
    "options": [
      "kể chuyện, cái ghế",
      "cể chuyện, cái gế",
      "kể chuyện, cái gế",
      "cể chuyện, cái ghế"
    ],
    "correctIndex": 0,
    "hint": "Nhớ quy tắc: k và gh luôn đứng trước e, ê, i.",
    "explanation": "Trước nguyên âm 'ê' phải viết 'k' (kể) và 'gh' (ghế)."
  },
  {
    "id": "G1_TV_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'mai' trong 'hoa mai' chứa vần nào?",
    "options": [
      "vần oi",
      "vần ay",
      "vần ây",
      "vần ai"
    ],
    "correctIndex": 3,
    "hint": "Tách âm đầu 'm' ra khỏi tiếng 'mai' để nhìn thấy vần.",
    "explanation": "Tiếng 'mai' gồm âm đầu m ghép với vần ai."
  },
  {
    "id": "G1_TV_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'ay'?",
    "options": [
      "máy bay",
      "hoa mai",
      "cây tre",
      "trái cây"
    ],
    "correctIndex": 0,
    "hint": "Chú ý phân biệt chữ a không mũ và chữ y dài đứng cuối.",
    "explanation": "Cả hai tiếng 'máy' và 'bay' trong 'máy bay' đều chứa vần ay."
  },
  {
    "id": "G1_TV_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'mây' trong 'đám mây' chứa vần nào?",
    "options": [
      "vần ay",
      "vần ây",
      "vần ơi",
      "vần ai"
    ],
    "correctIndex": 1,
    "hint": "Nhìn kỹ chữ â có dấu mũ đi cùng chữ y dài.",
    "explanation": "Tiếng 'mây' gồm âm đầu m và vần ây."
  },
  {
    "id": "G1_TV_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ai' hay 'ay' vào chỗ trống: 'đôi t...'.",
    "options": [
      "ây",
      "oi",
      "ai",
      "ay"
    ],
    "correctIndex": 2,
    "hint": "Bộ phận dùng để nghe ở hai bên đầu viết với vần ai hay ay?",
    "explanation": "Đôi 'tai' (bộ phận dùng để nghe) viết với vần ai; còn 'tay' là bàn tay để cầm nắm."
  },
  {
    "id": "G1_TV_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ay' hay 'ây' vào chỗ trống: 'nh... dây'.",
    "options": [
      "ôi",
      "ay",
      "ây",
      "ai"
    ],
    "correctIndex": 1,
    "hint": "Đọc chậm từ chỉ trò chơi quen thuộc trong giờ ra chơi.",
    "explanation": "Điền vần 'ay' kèm dấu hỏi để được từ 'nhảy dây'."
  },
  {
    "id": "G1_TV_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có tiếng chứa vần 'oi'?",
    "options": [
      "đôi dép",
      "bầu trời",
      "bàn tay",
      "con voi"
    ],
    "correctIndex": 3,
    "hint": "Tìm tiếng có nguyên âm o không mũ đi cùng chữ i ngắn.",
    "explanation": "Trong 'con voi', tiếng 'voi' gồm âm đầu v và vần oi."
  },
  {
    "id": "G1_TV_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng vần 'ôi' và vần 'ơi'?",
    "options": [
      "cái nồi - bôi lội",
      "cái nời - bơi lội",
      "cái nồi - bơi lội",
      "cái nòi - bơi lội"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra xem tiếng 'nồi' có chữ ô còn tiếng 'bơi' có chữ ơ không.",
    "explanation": "Tiếng 'nồi' chứa vần ôi (nguyên âm ô), tiếng 'bơi' chứa vần ơi (nguyên âm ơ)."
  },
  {
    "id": "G1_TV_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ghép âm đầu 'c' với vần 'ây' và thanh ngang ta được tiếng gì?",
    "options": [
      "cây",
      "cay",
      "cài",
      "cày"
    ],
    "correctIndex": 0,
    "hint": "Giữ nguyên dấu mũ trên chữ â và không thêm dấu thanh.",
    "explanation": "Ghép c + ây được tiếng 'cây' (như trong cây xanh, cây bàng)."
  },
  {
    "id": "G1_TV_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ bộ phận trên cơ thể dùng để cầm bút?",
    "options": [
      "đôi tai",
      "quả vải",
      "bàn tay",
      "đám mây"
    ],
    "correctIndex": 2,
    "hint": "Nhớ phân biệt 'tai' (để nghe) và 'tay' (để cầm nắm).",
    "explanation": "Ta dùng 'bàn tay' để cầm bút viết bài; tiếng 'tay' chứa vần ay."
  },
  {
    "id": "G1_TV_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ai, ay, ây, oi, ôi, ơi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các từ sau, từ nào không chứa nhóm vần oi, ôi hay ơi?",
    "options": [
      "trái cây",
      "cái còi",
      "ngôi sao",
      "mới mẻ"
    ],
    "correctIndex": 0,
    "hint": "Nhóm vần oi/ôi/ơi đều có chữ o, ô hoặc ơ đứng trước chữ i.",
    "explanation": "Các từ 'cái còi' (oi), 'ngôi sao' (ôi), 'mới mẻ' (ơi) đều thuộc nhóm này; chỉ 'trái cây' có vần ai và ây."
  },
  {
    "id": "G1_TV_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'sáo' trong 'con sáo' chứa vần nào?",
    "options": [
      "vần eo",
      "vần ao",
      "vần au",
      "vần âu"
    ],
    "correctIndex": 1,
    "hint": "Tách âm đầu 's' và dấu sắc ra để thấy hai chữ cái của vần.",
    "explanation": "Tiếng 'sáo' gồm âm đầu s, vần ao và dấu sắc."
  },
  {
    "id": "G1_TV_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng nào dưới đây chứa vần 'au'?",
    "options": [
      "cây cao",
      "quả cau",
      "đầu gối",
      "con mèo"
    ],
    "correctIndex": 1,
    "hint": "Tìm tiếng có chữ a không mũ đi liền trước chữ u.",
    "explanation": "Trong 'quả cau', tiếng 'cau' có chứa vần au."
  },
  {
    "id": "G1_TV_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'âu'?",
    "options": [
      "cái kéo",
      "con cáo",
      "quả táo",
      "con trâu"
    ],
    "correctIndex": 3,
    "hint": "Chú ý dấu mũ nhọn trên chữ â đi cùng chữ u.",
    "explanation": "Trong 'con trâu', tiếng 'trâu' gồm âm đầu tr và vần âu."
  },
  {
    "id": "G1_TV_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ao' hay 'au' vào chỗ trống: 'r... cải'.",
    "options": [
      "ao",
      "âu",
      "au",
      "iu"
    ],
    "correctIndex": 2,
    "hint": "Món ăn màu xanh thường có trong bữa cơm gia đình.",
    "explanation": "Điền vần 'au' được từ 'rau cải' (tiếng 'rau' viết bằng vần au)."
  },
  {
    "id": "G1_TV_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ao' hay 'âu' vào chỗ trống: 'ngôi s...'.",
    "options": [
      "au",
      "âu",
      "eo",
      "ao"
    ],
    "correctIndex": 3,
    "hint": "Vật phát sáng lấp lánh trên bầu trời ban đêm.",
    "explanation": "Điền vần 'ao' được từ 'ngôi sao'."
  },
  {
    "id": "G1_TV_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây chứa vần 'eo'?",
    "options": [
      "chú gấu",
      "cái kẹo",
      "con sếu",
      "quả lựu"
    ],
    "correctIndex": 1,
    "hint": "Tìm tiếng có chữ e không mũ ghép với chữ o.",
    "explanation": "Trong 'cái kẹo', tiếng 'kẹo' chứa vần eo kèm dấu nặng."
  },
  {
    "id": "G1_TV_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng tiếng có vần 'ao' và tiếng có vần 'âu'?",
    "options": [
      "con cáo - con gấu",
      "con cau - con gấu",
      "con cáo - con gáo",
      "con cấu - con gáo"
    ],
    "correctIndex": 0,
    "hint": "Nhìn dấu mũ của chữ â trong từ thứ hai.",
    "explanation": "Tiếng 'cáo' chứa vần ao, còn tiếng 'gấu' chứa vần âu."
  },
  {
    "id": "G1_TV_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có chứa vần 'êu'?",
    "options": [
      "dìu bé",
      "mèo con",
      "kêu gọi",
      "táo đỏ"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có nguyên âm ê (có mũ) ghép với u.",
    "explanation": "Trong 'kêu gọi', tiếng 'kêu' gồm âm đầu k và vần êu."
  },
  {
    "id": "G1_TV_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây mô tả tiếng chim hót vui tai và có chứa vần 'iu'?",
    "options": [
      "cái kẹo",
      "chim sáo",
      "chú gấu",
      "líu lo"
    ],
    "correctIndex": 3,
    "hint": "Nghe âm cuối của tiếng 'líu' (âm i ghép với u).",
    "explanation": "Tiếng 'líu' trong từ tượng thanh 'líu lo' chứa vần iu."
  },
  {
    "id": "G1_TV_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vần ao, au, âu, eo, êu, iu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền vần thích hợp vào chỗ trống: 'Con ...ếu đang sải cánh bay'.",
    "options": [
      "sếu (vần êu)",
      "séo (vần eo)",
      "sáu (vần au)",
      "sấu (vần âu)"
    ],
    "correctIndex": 0,
    "hint": "Đây là tên một loài chim cổ dài, chân cao rất quý hiếm.",
    "explanation": "Loài chim đó là 'con sếu'; tiếng 'sếu' chứa vần êu."
  },
  {
    "id": "G1_TV_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'bàn' trong 'bàn học' chứa vần nào?",
    "options": [
      "vần ăn",
      "vần an",
      "vần ang",
      "vần ân"
    ],
    "correctIndex": 1,
    "hint": "Nhìn chữ cái cuối cùng của tiếng 'bàn' là chữ n hay ng.",
    "explanation": "Tiếng 'bàn' gồm âm đầu b, vần an và dấu huyền."
  },
  {
    "id": "G1_TV_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'ang'?",
    "options": [
      "bạn bè",
      "bàn tay",
      "cây bàng",
      "khăn mặt"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng kết thúc bằng âm cuối 'ng' (hai chữ cái).",
    "explanation": "Trong 'cây bàng', tiếng 'bàng' chứa vần ang."
  },
  {
    "id": "G1_TV_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'khăn' trong 'khăn đỏ' chứa vần nào?",
    "options": [
      "vần an",
      "vần ân",
      "vần ăn",
      "vần ăng"
    ],
    "correctIndex": 2,
    "hint": "Chú ý dấu trăng khuyết trên chữ ă và âm cuối n.",
    "explanation": "Tiếng 'khăn' gồm âm đầu kh và vần ăn."
  },
  {
    "id": "G1_TV_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'an' hay 'ang' vào chỗ trống: 'l... quê yên bình'.",
    "options": [
      "ăn",
      "ang",
      "ân",
      "an"
    ],
    "correctIndex": 1,
    "hint": "Nơi có lũy tre xanh, đồng lúa rộng ở nông thôn kết thúc bằng ng.",
    "explanation": "Điền vần 'ang' kèm dấu huyền để được từ 'làng quê'."
  },
  {
    "id": "G1_TV_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ăn' hay 'ăng' vào chỗ trống: 'ánh tr...'.",
    "options": [
      "ân",
      "ăng",
      "ăn",
      "an"
    ],
    "correctIndex": 1,
    "hint": "Vật tròn sáng dịu trên bầu trời đêm Trung thu.",
    "explanation": "Điền vần 'ăng' để được từ 'ánh trăng'."
  },
  {
    "id": "G1_TV_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng 'sân' trong 'sân trường' chứa vần nào?",
    "options": [
      "vần ăng",
      "vần ân",
      "vần âng",
      "vần an"
    ],
    "correctIndex": 1,
    "hint": "Nhìn dấu mũ trên chữ â và âm cuối là chữ n.",
    "explanation": "Tiếng 'sân' gồm âm đầu s và vần ân."
  },
  {
    "id": "G1_TV_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng vần 'an' và vần 'ang'?",
    "options": [
      "hoa lang - làn quê",
      "hoa lan - làng quê",
      "hoa lang - làng quê",
      "hoa lan - làn quê"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tên loài hoa là 'lan' (kết thúc bằng n), còn xóm làng là 'làng' (ng).",
    "explanation": "Tiếng 'lan' chứa vần an, tiếng 'làng' chứa vần ang."
  },
  {
    "id": "G1_TV_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có tiếng chứa vần 'âng'?",
    "options": [
      "sân chơi",
      "cái bàn",
      "vâng lời",
      "mặt trăng"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có chữ â (dấu mũ) ghép với âm cuối ng.",
    "explanation": "Trong 'vâng lời', tiếng 'vâng' chứa vần âng."
  },
  {
    "id": "G1_TV_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ vật có mặt phẳng, bốn chân dùng để học bài viết vần nào?",
    "options": [
      "cái bàng (vần ang)",
      "cái băn (vần ăn)",
      "cái bân (vần ân)",
      "cái bàn (vần an)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt 'bàn' (bàn học) với 'bàng' (cây bàng sân trường).",
    "explanation": "Từ 'cái bàn' có tiếng 'bàn' chứa vần an."
  },
  {
    "id": "G1_TV_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vần an, ăn, ân, ang, ăng, âng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bé nhớ đội mũ khi ra ngoài trời ... (chọn từ có vần 'ăng').",
    "options": [
      "năn",
      "nan",
      "nâng",
      "nắng"
    ],
    "correctIndex": 3,
    "hint": "Từ chỉ thời tiết chói chang vào buổi trưa hè.",
    "explanation": "Điền từ 'nắng' (chứa vần ăng kèm dấu sắc) vào câu cho đúng nghĩa."
  },
  {
    "id": "G1_TV_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'nến' trong 'cây nến' chứa vần nào?",
    "options": [
      "vần ên",
      "vần en",
      "vần inh",
      "vần ênh"
    ],
    "correctIndex": 0,
    "hint": "Nhìn chữ ê có mũ và âm cuối là chữ n.",
    "explanation": "Tiếng 'nến' gồm âm đầu n, vần ên và dấu sắc."
  },
  {
    "id": "G1_TV_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'en'?",
    "options": [
      "cái đèn",
      "bình hoa",
      "bầu trời",
      "tấm kính"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có chữ e không mũ ghép với chữ n ở cuối.",
    "explanation": "Trong 'cái đèn', tiếng 'đèn' chứa vần en kèm dấu huyền."
  },
  {
    "id": "G1_TV_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'bình' trong 'bình hoa' chứa vần nào?",
    "options": [
      "vần in",
      "vần ưng",
      "vần ung",
      "vần inh"
    ],
    "correctIndex": 3,
    "hint": "Chú ý hai chữ cái cuối là 'nh' sau nguyên âm i.",
    "explanation": "Tiếng 'bình' gồm âm đầu b, vần inh và dấu huyền."
  },
  {
    "id": "G1_TV_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'en' hay 'eng' vào chỗ trống: 'cái x...'.",
    "options": [
      "en",
      "eng",
      "inh",
      "ên"
    ],
    "correctIndex": 1,
    "hint": "Dụng cụ đào đất có lưỡi rộng, đọc ngân âm cuối ng.",
    "explanation": "Điền vần 'eng' kèm dấu hỏi được từ 'cái xẻng'."
  },
  {
    "id": "G1_TV_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'in' hay 'inh' vào chỗ trống: 'đôi k...'.",
    "options": [
      "un",
      "ên",
      "inh",
      "in"
    ],
    "correctIndex": 2,
    "hint": "Đồ vật đeo trước mắt giúp nhìn rõ hơn.",
    "explanation": "Điền vần 'inh' kèm dấu sắc được từ 'đôi kính'."
  },
  {
    "id": "G1_TV_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có tiếng chứa vần 'ung'?",
    "options": [
      "bông súng",
      "dừng lại",
      "con giun",
      "cái trống"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có chữ u không râu ghép với âm cuối ng.",
    "explanation": "Trong 'bông súng', tiếng 'súng' chứa vần ung kèm dấu sắc."
  },
  {
    "id": "G1_TV_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng vần 'un' và vần 'ung'?",
    "options": [
      "con giun - bông sún",
      "con giung - bông sún",
      "con giung - bông súng",
      "con giun - bông súng"
    ],
    "correctIndex": 3,
    "hint": "Tiếng 'giun' kết thúc bằng n, tiếng 'súng' kết thúc bằng ng.",
    "explanation": "Trong 'con giun', 'giun' có vần un; trong 'bông súng', 'súng' có vần ung."
  },
  {
    "id": "G1_TV_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có chứa vần 'ưng'?",
    "options": [
      "khung ảnh",
      "cái kèn",
      "rừng cây",
      "con bướm"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có nguyên âm ư (có râu) ghép với âm cuối ng.",
    "explanation": "Trong 'rừng cây', tiếng 'rừng' gồm âm đầu r, vần ưng và dấu huyền."
  },
  {
    "id": "G1_TV_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhạc cụ dài dùng để thổi có tên là gì (chứa vần 'en')?",
    "options": [
      "bình hoa",
      "cái xẻng",
      "cái trống",
      "cái kèn"
    ],
    "correctIndex": 3,
    "hint": "Đọc chậm từng tên đồ vật để tìm tiếng có chữ e + n.",
    "explanation": "Từ 'cái kèn' có tiếng 'kèn' chứa vần en."
  },
  {
    "id": "G1_TV_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vần en, ên, in, un, eng, ênh, inh, ung, ưng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền vần 'ên' hay 'ênh' vào chỗ trống: 'con k... nước'.",
    "options": [
      "ên",
      "inh",
      "ênh",
      "en"
    ],
    "correctIndex": 2,
    "hint": "Dòng nước nhỏ đào để dẫn nước tưới ruộng viết bằng vần ênh.",
    "explanation": "Điền vần 'ênh' được từ 'con kênh'."
  },
  {
    "id": "G1_TV_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'hát' trong 'ca hát' chứa vần nào?",
    "options": [
      "vần ât",
      "vần ac",
      "vần at",
      "vần ăt"
    ],
    "correctIndex": 2,
    "hint": "Nhìn chữ cái cuối cùng của tiếng 'hát' là chữ t.",
    "explanation": "Tiếng 'hát' gồm âm đầu h, vần at và dấu sắc."
  },
  {
    "id": "G1_TV_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'ac'?",
    "options": [
      "con hạc",
      "bát cơm",
      "quả gấc",
      "mắt sáng"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có chữ a không mũ ghép với chữ c ở cuối.",
    "explanation": "Trong 'con hạc', tiếng 'hạc' chứa vần ac."
  },
  {
    "id": "G1_TV_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'mắt' trong 'đôi mắt' chứa vần nào?",
    "options": [
      "vần ât",
      "vần ăc",
      "vần at",
      "vần ăt"
    ],
    "correctIndex": 3,
    "hint": "Chú ý dấu trăng khuyết trên chữ ă và âm cuối t.",
    "explanation": "Tiếng 'mắt' gồm âm đầu m, vần ăt và dấu sắc."
  },
  {
    "id": "G1_TV_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'at' hay 'ac' vào chỗ trống: 'b... cơm'.",
    "options": [
      "at",
      "ăt",
      "ac",
      "ăc"
    ],
    "correctIndex": 0,
    "hint": "Vật dùng để đựng cơm ăn hằng ngày kết thúc bằng chữ t.",
    "explanation": "Điền vần 'at' kèm dấu sắc được từ 'bát cơm'."
  },
  {
    "id": "G1_TV_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ăc' hay 'ăt' vào chỗ trống: 'm... áo'.",
    "options": [
      "ât",
      "ăt",
      "ăc",
      "ac"
    ],
    "correctIndex": 2,
    "hint": "Hoạt động đưa áo quần vào người viết với chữ c ở cuối.",
    "explanation": "Điền vần 'ăc' kèm dấu nặng được từ 'mặc áo'."
  },
  {
    "id": "G1_TV_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có tiếng chứa vần 'ât'?",
    "options": [
      "bậc thang",
      "sợi tóc",
      "chân thật",
      "cái cốc"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có chữ â (dấu mũ) ghép với âm cuối t.",
    "explanation": "Trong 'chân thật', tiếng 'thật' chứa vần ât."
  },
  {
    "id": "G1_TV_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng vần 'at' và vần 'ac'?",
    "options": [
      "ca hác - con hạt",
      "ca hát - con hạt",
      "ca hác - con hạc",
      "ca hát - con hạc"
    ],
    "correctIndex": 3,
    "hint": "Nghe kỹ âm cuối: hát (t) và hạc (c).",
    "explanation": "Tiếng 'hát' chứa vần at, còn tiếng 'hạc' chứa vần ac."
  },
  {
    "id": "G1_TV_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có tiếng chứa vần 'âc'?",
    "options": [
      "đôi mắt",
      "hạt lúa",
      "quả đất",
      "bậc thang"
    ],
    "correctIndex": 3,
    "hint": "Tìm tiếng có nguyên âm â (có mũ) ghép với chữ c.",
    "explanation": "Trong 'bậc thang', tiếng 'bậc' chứa vần âc."
  },
  {
    "id": "G1_TV_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Quả dùng nấu xôi màu đỏ cam, có gai mềm, tên chứa vần 'âc' là quả gì?",
    "options": [
      "Quả na",
      "Quả gấc",
      "Quả cam",
      "Quả mít"
    ],
    "correctIndex": 1,
    "hint": "Tìm tên quả có tiếng bắt đầu bằng âm g và kết thúc bằng c.",
    "explanation": "Đó là 'quả gấc'; tiếng 'gấc' gồm âm đầu g, vần âc và dấu sắc."
  },
  {
    "id": "G1_TV_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vần at, ăt, ât, ac, ăc, âc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn từ viết đúng chính tả khi chỉ bộ phận giúp bé nhìn thấy mọi vật:",
    "options": [
      "đôi mát",
      "đôi mất",
      "đôi mắt",
      "đôi mắc"
    ],
    "correctIndex": 2,
    "hint": "Chú ý chữ ă có dấu trăng khuyết và âm cuối là chữ t.",
    "explanation": "Từ viết đúng là 'đôi mắt' (tiếng 'mắt' chứa vần ăt)."
  },
  {
    "id": "G1_TV_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'kiến' trong 'con kiến' chứa vần nào?",
    "options": [
      "vần iêng",
      "vần yên",
      "vần iên",
      "vần uôn"
    ],
    "correctIndex": 2,
    "hint": "Tách âm đầu 'k' và dấu sắc ra để thấy ba chữ cái của vần.",
    "explanation": "Tiếng 'kiến' gồm âm đầu k, vần iên và dấu sắc."
  },
  {
    "id": "G1_TV_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'iêng'?",
    "options": [
      "viên phấn",
      "mảnh vườn",
      "con yến",
      "tiếng Việt"
    ],
    "correctIndex": 3,
    "hint": "Tìm tiếng có âm cuối 'ng' đi sau nguyên âm đôi iê.",
    "explanation": "Trong 'tiếng Việt', tiếng 'tiếng' chứa vần iêng."
  },
  {
    "id": "G1_TV_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'vườn' trong 'khu vườn' chứa vần nào?",
    "options": [
      "vần iên",
      "vần ương",
      "vần uôn",
      "vần ươn"
    ],
    "correctIndex": 3,
    "hint": "Chú ý chữ ươ có râu và âm cuối là chữ n.",
    "explanation": "Tiếng 'vườn' gồm âm đầu v, vần ươn và dấu huyền."
  },
  {
    "id": "G1_TV_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'iên' hay 'iêng' vào chỗ trống: 't... chuông ngân vang'.",
    "options": [
      "iên",
      "uôn",
      "ươn",
      "iêng"
    ],
    "correctIndex": 3,
    "hint": "Âm thanh phát ra từ chiếc chuông kết thúc bằng âm cuối ng.",
    "explanation": "Điền vần 'iêng' kèm dấu sắc được từ 'tiếng chuông'."
  },
  {
    "id": "G1_TV_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ươn' hay 'ương' vào chỗ trống: 'con đ...'.",
    "options": [
      "ương",
      "uôn",
      "iên",
      "ươn"
    ],
    "correctIndex": 0,
    "hint": "Nơi xe cộ đi lại hằng ngày kết thúc bằng âm cuối ng.",
    "explanation": "Điền vần 'ương' kèm dấu huyền để được từ 'con đường'."
  },
  {
    "id": "G1_TV_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có tiếng chứa vần 'yên'?",
    "options": [
      "dòng suối",
      "con kiến",
      "cái gương",
      "chim yến"
    ],
    "correctIndex": 3,
    "hint": "Tìm tiếng bắt đầu bằng y dài (không có âm đầu đứng trước).",
    "explanation": "Trong 'chim yến', tiếng 'yến' chứa vần yên và dấu sắc."
  },
  {
    "id": "G1_TV_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào phân biệt đúng vần 'ươn' và vần 'ương'?",
    "options": [
      "con lương - cái gươn",
      "con lươn - cái gươn",
      "con lươn - cái gương",
      "con lương - cái gương"
    ],
    "correctIndex": 2,
    "hint": "Con lươn sống dưới nước có vần ươn; cái gương soi có vần ương.",
    "explanation": "Tiếng 'lươn' chứa vần ươn (âm cuối n), tiếng 'gương' chứa vần ương (âm cuối ng)."
  },
  {
    "id": "G1_TV_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ nào dưới đây có tiếng chứa vần 'uôn'?",
    "options": [
      "đôi mắt",
      "cuốn sách",
      "tiếng chuông",
      "trường học"
    ],
    "correctIndex": 1,
    "hint": "Tìm tiếng có nguyên âm đôi uô ghép với âm cuối n.",
    "explanation": "Trong 'cuốn sách', tiếng 'cuốn' chứa vần uôn kèm dấu sắc."
  },
  {
    "id": "G1_TV_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Loài vật nhỏ bé chăm chỉ tha mồi về tổ có tên chứa vần 'iên' là con gì?",
    "options": [
      "con voi",
      "con kiến",
      "con hạc",
      "con lươn"
    ],
    "correctIndex": 1,
    "hint": "Đầu từ viết bằng âm k đứng trước nguyên âm đôi iê.",
    "explanation": "Đó là 'con kiến'; tiếng 'kiến' gồm âm đầu k, vần iên và dấu sắc."
  },
  {
    "id": "G1_TV_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Vần iên, iêng, yên, uôn, ương, ươn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền từ có vần 'ương' vào câu: 'Mỗi sáng em tới ... học cùng bạn bè.'",
    "options": [
      "trường",
      "vườn",
      "cuốn",
      "tiếng"
    ],
    "correctIndex": 0,
    "hint": "Nơi có thầy cô, lớp học và sân chơi mỗi ngày.",
    "explanation": "Điền từ 'trường' (chứa vần ương) được câu 'Mỗi sáng em tới trường học cùng bạn bè.'"
  },
  {
    "id": "G1_TV_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'hoa' trong 'hoa cúc' chứa vần nào?",
    "options": [
      "vần uê",
      "vần oa",
      "vần oe",
      "vần uy"
    ],
    "correctIndex": 1,
    "hint": "Bỏ âm đầu 'h' để thấy hai nguyên âm ghép lại.",
    "explanation": "Tiếng 'hoa' gồm âm đầu h và vần oa."
  },
  {
    "id": "G1_TV_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'oe'?",
    "options": [
      "chim chích chòe",
      "hoa huệ",
      "thuyền buồm",
      "quả xoài"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có chữ o đứng trước chữ e.",
    "explanation": "Trong 'chim chích chòe', tiếng 'chòe' chứa vần oe và dấu huyền."
  },
  {
    "id": "G1_TV_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'huệ' trong 'hoa huệ' chứa vần nào?",
    "options": [
      "vần oa",
      "vần uy",
      "vần oe",
      "vần uê"
    ],
    "correctIndex": 3,
    "hint": "Quan sát chữ u đi trước chữ ê có mũ.",
    "explanation": "Tiếng 'huệ' gồm âm đầu h, vần uê và dấu nặng."
  },
  {
    "id": "G1_TV_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'oa' hay 'oe' vào chỗ trống: 'kh... mạnh'.",
    "options": [
      "uy",
      "uê",
      "oe",
      "oa"
    ],
    "correctIndex": 2,
    "hint": "Từ miêu tả cơ thể dẻo dai, không bị ốm.",
    "explanation": "Điền vần 'oe' kèm dấu hỏi được từ 'khỏe mạnh'."
  },
  {
    "id": "G1_TV_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'uy'?",
    "options": [
      "chú thủy thủ",
      "múa xòe",
      "hòa bình",
      "hoa loa kèn"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng có âm đệm u đi liền trước y dài.",
    "explanation": "Trong 'chú thủy thủ', tiếng 'thủy' chứa vần uy."
  },
  {
    "id": "G1_TV_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng 'xoài' trong 'quả xoài' chứa vần nào?",
    "options": [
      "vần oai",
      "vần oa",
      "vần oay",
      "vần ay"
    ],
    "correctIndex": 0,
    "hint": "Nhìn chữ cuối cùng là i ngắn hay y dài.",
    "explanation": "Tiếng 'xoài' gồm âm đầu x, vần oai và dấu huyền."
  },
  {
    "id": "G1_TV_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Từ nào dưới đây có tiếng chứa vần 'oay'?",
    "options": [
      "lốc xoáy",
      "điện thoại",
      "hoa loa kèn",
      "thúy kiều"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiếng kết thúc bằng chữ y dài sau âm đệm o và âm a.",
    "explanation": "Trong 'lốc xoáy', tiếng 'xoáy' chứa vần oay."
  },
  {
    "id": "G1_TV_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong từ 'quả xoài', chữ cái nào giữ vai trò âm đệm của tiếng 'xoài'?",
    "options": [
      "Chữ o",
      "Chữ a",
      "Chữ x",
      "Chữ i"
    ],
    "correctIndex": 0,
    "hint": "Âm đệm đứng ngay sau âm đầu và trước nguyên âm chính a.",
    "explanation": "Trong vần 'oai' của tiếng 'xoài', chữ 'o' là âm đệm."
  },
  {
    "id": "G1_TV_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Quả ngọt có vỏ xanh hoặc vàng, hạt dẹt to, tên chứa vần 'oai' là quả gì?",
    "options": [
      "Quả nhãn",
      "Quả bưởi",
      "Quả cam",
      "Quả xoài"
    ],
    "correctIndex": 3,
    "hint": "Đọc chậm từng tên quả để tìm vần oai.",
    "explanation": "Quả đó là 'quả xoài'; tiếng 'xoài' chứa vần oai."
  },
  {
    "id": "G1_TV_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vần oa, oe, uê, uy, oai, oay và âm đệm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong từ 'chỉ huy', tiếng 'huy' chứa vần nào?",
    "options": [
      "vần oai",
      "vần oa",
      "vần uê",
      "vần uy"
    ],
    "correctIndex": 3,
    "hint": "Tách âm đầu 'h' khỏi tiếng 'huy' để nhìn rõ hai chữ cái của vần.",
    "explanation": "Tiếng 'huy' gồm âm đầu h ghép với vần uy."
  },
  {
    "id": "G1_TV_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đứng trước các nguyên âm a, ă, â, o, ô, ơ, u, ư, ta chọn chữ cái nào?",
    "options": [
      "k",
      "ngh",
      "gh",
      "c"
    ],
    "correctIndex": 3,
    "hint": "Nhớ mẹo: chỉ có e, ê, i mới đi với k, gh, ngh.",
    "explanation": "Chữ 'c' đứng trước các nguyên âm a, ă, â, o, ô, ơ, u, ư."
  },
  {
    "id": "G1_TV_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cặp chữ nào sau đây cùng tuân theo quy tắc 'đứng trước e, ê, i'?",
    "options": [
      "k, g, ngh",
      "c, gh, ng",
      "c, g, ng",
      "k, gh, ngh"
    ],
    "correctIndex": 3,
    "hint": "Tìm nhóm gồm toàn những chữ cái 'kép' hoặc chữ k.",
    "explanation": "Cả ba chữ k, gh và ngh đều chỉ đứng trước các nguyên âm e, ê, i."
  },
  {
    "id": "G1_TV_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây viết đúng quy tắc chính tả?",
    "options": [
      "cái kéo",
      "kái kéo",
      "kái céo",
      "cái céo"
    ],
    "correctIndex": 0,
    "hint": "Trước chữ a dùng c, trước chữ e dùng k.",
    "explanation": "Tiếng 'cái' có chữ a nên viết c; tiếng 'kéo' có chữ e nên viết k."
  },
  {
    "id": "G1_TV_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'g' hay 'gh' vào chỗ trống: 'bàn ...ỗ, ...ế gỗ'.",
    "options": [
      "gh và g",
      "g và gh",
      "gh và gh",
      "g và g"
    ],
    "correctIndex": 1,
    "hint": "Từ thứ nhất sau chỗ trống là ô, từ thứ hai sau chỗ trống là ê.",
    "explanation": "Trước 'ô' viết 'g' (bàn gỗ), trước 'ê' viết 'gh' (ghế gỗ)."
  },
  {
    "id": "G1_TV_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền 'ng' hay 'ngh' vào chỗ trống: '...à voi, ...ề nghiệp'.",
    "options": [
      "ngh và ng",
      "ngh và ngh",
      "ng và ng",
      "ng và ngh"
    ],
    "correctIndex": 3,
    "hint": "Nhìn nguyên âm ngay sau mỗi chỗ trống là a và ê.",
    "explanation": "Trước 'a' viết 'ng' (ngà voi), trước 'ê' viết 'ngh' (nghề nghiệp)."
  },
  {
    "id": "G1_TV_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ nào dưới đây viết sai chính tả?",
    "options": [
      "con kua",
      "cái kim",
      "con kiến",
      "con cua"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra xem có chữ 'k' nào đứng trước nguyên âm u không.",
    "explanation": "Từ 'con kua' viết sai vì trước chữ u phải dùng 'c' (đúng là 'con cua')."
  },
  {
    "id": "G1_TV_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chọn câu viết đúng hoàn toàn quy tắc c/k, g/gh, ng/ngh:",
    "options": [
      "Bé Na đang ngồi nghồi nghe bà kể chuyện.",
      "Bé Na đang ngồi nghe bà kể chuyện.",
      "Bé Na đang ngồi nge bà kể chuyện.",
      "Bé Na đang ngồi nghe bà cể chuyện."
    ],
    "correctIndex": 1,
    "hint": "Soát từng chữ: ngồi (ng+ô), nghe (ngh+e), kể (k+ê).",
    "explanation": "Mọi tiếng trong câu 'Bé Na đang ngồi nghe bà kể chuyện.' đều viết đúng quy tắc chính tả."
  },
  {
    "id": "G1_TV_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các từ sau, từ nào cần điền chữ 'k'?",
    "options": [
      "...ái bàn",
      "...ủ cải",
      "...ì đà",
      "...on cá"
    ],
    "correctIndex": 2,
    "hint": "Tìm từ có nguyên âm i, e hoặc ê đứng ngay sau chỗ trống.",
    "explanation": "Trước nguyên âm 'i' phải viết 'k', được từ 'kì đà'."
  },
  {
    "id": "G1_TV_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điền chữ thích hợp vào chỗ trống: 'Bé ...ặp gỡ bạn mới ở cổng trường'.",
    "options": [
      "c (cặp gỡ)",
      "g (gặp gỡ)",
      "gh (ghặp gỡ)",
      "k (kặp gỡ)"
    ],
    "correctIndex": 1,
    "hint": "Trước nguyên âm 'ă' ta chọn g đơn hay gh kép?",
    "explanation": "Vì đứng trước chữ 'ă' nên ta viết 'g' đơn, thành từ 'gặp gỡ'."
  },
  {
    "id": "G1_TV_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc chính tả c/k, g/gh, ng/ngh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn nhóm từ viết đúng chính tả hoàn toàn:",
    "options": [
      "con ghẹ, cái kẻng, ngĩ ngơi",
      "con ghẹ, cái kẻng, nghĩ ngơi",
      "con ghẹ, cái cẻng, nghĩ ngơi",
      "con gẹ, cái kẻng, nghĩ ngơi"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra lần lượt: gh trước e, k trước e, ngh trước i, ng trước ơ.",
    "explanation": "Cả ba từ 'con ghẹ, cái kẻng, nghĩ ngơi' đều tuân thủ đúng quy tắc c/k, g/gh, ng/ngh."
  },
  {
    "id": "G1_TV_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tiếng sau, tiếng nào chứa vần 'ươn'?",
    "options": [
      "buồn",
      "gương",
      "vườn",
      "đường"
    ],
    "correctIndex": 2,
    "hint": "Tìm tiếng có đôi nguyên âm ươ và âm cuối là n.",
    "explanation": "Tiếng 'vườn' gồm âm đầu v, vần ươn và dấu huyền."
  },
  {
    "id": "G1_TV_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng 'châu' trong 'châu chấu' mang dấu thanh nào?",
    "options": [
      "Thanh ngang",
      "Dấu hỏi",
      "Dấu sắc",
      "Dấu huyền"
    ],
    "correctIndex": 0,
    "hint": "Nhìn xem trên tiếng 'châu' có dấu thanh nào không (ngoài mũ của chữ â).",
    "explanation": "Dấu mũ thuộc về chữ 'â', nên tiếng 'châu' không có dấu thanh (thanh ngang)."
  },
  {
    "id": "G1_TV_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu thanh trong tiếng 'khỏe' được đặt đúng trên chữ cái nào?",
    "options": [
      "Chữ k",
      "Chữ h",
      "Chữ e",
      "Chữ o"
    ],
    "correctIndex": 2,
    "hint": "Quan sát kỹ vị trí dấu hỏi trong tiếng 'khỏe' theo quy tắc chính tả.",
    "explanation": "Trong vần 'oe' của tiếng 'khỏe', dấu hỏi được đặt trên chữ 'e'."
  },
  {
    "id": "G1_TV_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ vật dùng xem giờ và viết đúng chính tả?",
    "options": [
      "đồng kồ",
      "đồng hồ",
      "cồng nghồ",
      "đồng ghồ"
    ],
    "correctIndex": 1,
    "hint": "Chữ 'h' đứng trước 'ồ' — tìm từ quen thuộc treo trên tường.",
    "explanation": "Từ viết đúng chính tả là 'đồng hồ'."
  },
  {
    "id": "G1_TV_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có tiếng chứa vần 'an'?",
    "options": [
      "cái thang",
      "bạn thân",
      "bảng đen",
      "ánh nắng"
    ],
    "correctIndex": 1,
    "hint": "Tìm tiếng kết thúc bằng một chữ 'n' sau nguyên âm 'a'.",
    "explanation": "Trong 'bạn thân', tiếng 'bạn' chứa vần an."
  },
  {
    "id": "G1_TV_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp từ nào viết đúng khi phân biệt vần 'ai' và 'ay'?",
    "options": [
      "hoa may - đôi tay",
      "hoa mai - đôi tay",
      "hoa mai - đôi tai",
      "hoa may - đôi tai"
    ],
    "correctIndex": 1,
    "hint": "Loài hoa nở dịp Tết viết 'mai'; bộ phận cầm nắm viết 'tay'.",
    "explanation": "Tiếng 'mai' có vần ai, tiếng 'tay' (bàn tay) có vần ay."
  },
  {
    "id": "G1_TV_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chọn câu không có lỗi chính tả về c/k, g/gh, ng/ngh:",
    "options": [
      "Con ghà gáy vang trong khu vườn.",
      "Con gà gháy vang trong khu vườn.",
      "Con gà gáy vang trong cừ vườn.",
      "Con gà gáy vang trong khu vườn."
    ],
    "correctIndex": 3,
    "hint": "Soát âm đầu trước a, o, ô, ư đều dùng chữ đơn c, g, ng.",
    "explanation": "Câu 'Con gà gáy vang trong khu vườn.' viết đúng toàn bộ quy tắc chính tả."
  },
  {
    "id": "G1_TV_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu thay vần 'at' trong tiếng 'bát' bằng vần 'ac' và giữ dấu sắc, ta được tiếng nào?",
    "options": [
      "bậc",
      "bắc",
      "bác",
      "bắt"
    ],
    "correctIndex": 2,
    "hint": "Ghép b + ac + dấu sắc.",
    "explanation": "Thay vần at bằng ac trong 'bát' ta được tiếng 'bác' (ví dụ: bác sĩ, cô bác)."
  },
  {
    "id": "G1_TV_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp từ nào dưới đây chứa vần 'ao' và vần 'âu'?",
    "options": [
      "quả táo - con cáo",
      "quả táo - con gấu",
      "quả cau - con gấu",
      "quả sấu - con trâu"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra từ thứ nhất có vần ao và từ thứ hai có vần âu.",
    "explanation": "Tiếng 'táo' chứa vần ao, tiếng 'gấu' chứa vần âu."
  },
  {
    "id": "G1_TV_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập học kì 1: âm, vần và chính tả",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong từ 'trường học', âm đầu và vần của tiếng 'trường' lần lượt là gì?",
    "options": [
      "tr và uông",
      "tr và ương",
      "tr và ươn",
      "ch và ương"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hai chữ đầu 'tr' và âm cuối 'ng' trong tiếng 'trường'.",
    "explanation": "Tiếng 'trường' gồm âm đầu tr, vần ương và dấu huyền."
  },
  {
    "id": "G1_TV_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây dùng để chỉ người thân trong gia đình?",
    "options": [
      "cái bàn",
      "ông bà",
      "quyển vở",
      "con mèo"
    ],
    "correctIndex": 1,
    "hint": "Tìm từ gọi những người yêu thương, sống cùng nhà với bé.",
    "explanation": "Từ 'ông bà' dùng để chỉ người thân trong gia đình."
  },
  {
    "id": "G1_TV_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ người làm việc ở trường học?",
    "options": [
      "cô giáo",
      "cô bán hàng",
      "chú công nhân",
      "bác nông dân"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến người hằng ngày dạy em đọc chữ và làm toán ở lớp.",
    "explanation": "Từ 'cô giáo' chỉ người dạy học trong trường."
  },
  {
    "id": "G1_TV_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ đồ dùng học tập của học sinh?",
    "options": [
      "bút chì",
      "cái nồi",
      "bát cơm",
      "đôi đũa"
    ],
    "correctIndex": 0,
    "hint": "Tìm đồ vật em luôn mang trong hộp bút khi đến lớp.",
    "explanation": "Bút chì là đồ dùng học tập; nồi, bát, đũa là đồ dùng nhà bếp."
  },
  {
    "id": "G1_TV_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "application",
    "difficulty": "easy",
    "question": "Bố của bố hoặc bố của mẹ em được gọi là gì?",
    "options": [
      "chú",
      "cậu",
      "anh",
      "ông"
    ],
    "correctIndex": 3,
    "hint": "Đây là người lớn tuổi nhất trong gia đình bên cạnh bà.",
    "explanation": "Bố của bố là ông nội, bố của mẹ là ông ngoại."
  },
  {
    "id": "G1_TV_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "application",
    "difficulty": "easy",
    "question": "Người cùng học chung một lớp với em gọi là gì?",
    "options": [
      "cô y tá",
      "bạn cùng lớp",
      "thầy hiệu trưởng",
      "bác bảo vệ"
    ],
    "correctIndex": 1,
    "hint": "Em thường ngồi học và chơi đùa cùng ai mỗi giờ ra chơi?",
    "explanation": "Những người học chung lớp với em gọi là 'bạn cùng lớp'."
  },
  {
    "id": "G1_TV_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồ vật nào dưới đây dùng để xóa vết bút chì viết sai?",
    "options": [
      "thước kẻ",
      "quyển sách",
      "cục tẩy",
      "lọ mực"
    ],
    "correctIndex": 2,
    "hint": "Đồ vật nhỏ mềm thường nằm trong hộp bút của học sinh lớp 1.",
    "explanation": "Ta dùng 'cục tẩy' (gôm) để tẩy sạch nét bút chì viết nhầm."
  },
  {
    "id": "G1_TV_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chọn nhóm chỉ toàn đồ dùng học tập:",
    "options": [
      "sách giáo khoa, thước kẻ, hộp bút",
      "bút mực, con cá, khăn mặt",
      "cặp sách, quả cam, cái ghế",
      "quyển vở, cái thìa, chiếc lược"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra từng đồ vật trong nhóm xem có đều mang đi học được không.",
    "explanation": "Cả sách giáo khoa, thước kẻ và hộp bút đều là đồ dùng học tập."
  },
  {
    "id": "G1_TV_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu 'Mẹ dẫn em đến trường gặp cô giáo và các bạn', có bao nhiêu từ chỉ người?",
    "options": [
      "2 từ",
      "1 từ",
      "4 từ",
      "3 từ"
    ],
    "correctIndex": 2,
    "hint": "Tìm từng tiếng hoặc từ gọi tên người trong câu đã cho.",
    "explanation": "Có 4 từ chỉ người là: 'mẹ', 'em', 'cô giáo', 'các bạn'."
  },
  {
    "id": "G1_TV_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây không cùng nhóm 'người thân trong gia đình'?",
    "options": [
      "cái cặp",
      "bố mẹ",
      "chị gái",
      "anh trai"
    ],
    "correctIndex": 0,
    "hint": "Tìm từ chỉ đồ vật thay vì chỉ người.",
    "explanation": "Bố mẹ, anh trai, chị gái là từ chỉ người thân; 'cái cặp' là từ chỉ đồ vật."
  },
  {
    "id": "G1_TV_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ người thân và trường học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bé dùng đồ vật nào để kẻ những đường thẳng ngay ngắn trên vở?",
    "options": [
      "thước kẻ",
      "hộp màu",
      "tờ giấy nháp",
      "kéo cắt giấy"
    ],
    "correctIndex": 0,
    "hint": "Đồ vật dài, thẳng, có các vạch chia số ở trên thân.",
    "explanation": "Học sinh dùng 'thước kẻ' để kẻ đoạn thẳng và gạch chân tiêu đề."
  },
  {
    "id": "G1_TV_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ con vật sống dưới nước?",
    "options": [
      "con chim",
      "con gà",
      "con cá",
      "con mèo"
    ],
    "correctIndex": 2,
    "hint": "Tìm loài vật có vây và bơi được trong ao, hồ.",
    "explanation": "Con cá sống ở dưới nước, thở bằng mang và bơi bằng vây."
  },
  {
    "id": "G1_TV_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ tên một loài cây ăn quả?",
    "options": [
      "cây cỏ",
      "cây rêu",
      "cây xoài",
      "cây tre"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến loài cây cho quả ngọt mà em hay ăn.",
    "explanation": "Cây xoài là cây ăn quả; tre, cỏ, rêu không phải cây ăn quả."
  },
  {
    "id": "G1_TV_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ phận nào của cây thường có màu xanh và hấp thụ ánh sáng?",
    "options": [
      "rễ cây",
      "hạt giống",
      "lá cây",
      "vỏ cây"
    ],
    "correctIndex": 2,
    "hint": "Quan sát trên cành cây xem bộ phận nào có màu xanh tươi.",
    "explanation": "Lá cây thường có màu xanh, mọc trên cành để quang hợp dưới ánh nắng."
  },
  {
    "id": "G1_TV_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "application",
    "difficulty": "easy",
    "question": "Con vật nào biết kêu 'gâu gâu' và giúp trông nhà?",
    "options": [
      "con vịt",
      "con thỏ",
      "con chó",
      "con bò"
    ],
    "correctIndex": 2,
    "hint": "Loài vật thân thiết thường vẫy đuôi mừng chủ khi đi học về.",
    "explanation": "Con chó kêu 'gâu gâu' và rất trung thành trong việc giữ nhà."
  },
  {
    "id": "G1_TV_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "application",
    "difficulty": "easy",
    "question": "Quả nào dưới đây có vỏ nhiều gai nhỏ, khi chín có mùi thơm đặc trưng?",
    "options": [
      "quả mít",
      "quả nho",
      "quả lê",
      "quả táo"
    ],
    "correctIndex": 0,
    "hint": "Loại quả to mọc trên thân cây, múi màu vàng ngọt.",
    "explanation": "Quả mít có lớp vỏ nhiều gai nhỏ và mùi thơm rất đặc trưng."
  },
  {
    "id": "G1_TV_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "application",
    "difficulty": "medium",
    "question": "Loài vật nào dưới đây thuộc nhóm 'vật nuôi trong gia đình'?",
    "options": [
      "con voi",
      "con gấu",
      "con mèo",
      "con hổ"
    ],
    "correctIndex": 2,
    "hint": "Chọn con vật hiền lành thường được nuôi ở nhà, không phải thú rừng.",
    "explanation": "Con mèo được nuôi trong nhà để bắt chuột; hổ, voi, gấu là động vật hoang dã."
  },
  {
    "id": "G1_TV_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chọn nhóm chỉ toàn bộ phận của cây cối:",
    "options": [
      "thân, mỏ, cánh, quả",
      "hoa, quả, vây, lá",
      "rễ, tai, mắt, lá",
      "rễ, thân, cành, lá"
    ],
    "correctIndex": 3,
    "hint": "Loại bỏ nhóm nào có chứa bộ phận của con vật.",
    "explanation": "Cây cối gồm các bộ phận quen thuộc như rễ, thân, cành, lá, hoa và quả."
  },
  {
    "id": "G1_TV_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu 'Đàn vịt bơi tung tăng bên bờ ao có hàng dừa xanh', từ nào chỉ cây cối?",
    "options": [
      "ao",
      "bơi",
      "vịt",
      "dừa"
    ],
    "correctIndex": 3,
    "hint": "Tìm tên loài cây đứng sau chữ 'hàng'.",
    "explanation": "Trong câu đã cho, 'dừa' là từ chỉ loài cây (cây dừa)."
  },
  {
    "id": "G1_TV_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây không cùng nhóm với các từ chỉ con vật?",
    "options": [
      "con hươu",
      "con sóc",
      "con thỏ",
      "hoa hồng"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ chỉ thực vật lẫn giữa các tên động vật.",
    "explanation": "Con thỏ, con sóc, con hươu là từ chỉ con vật; 'hoa hồng' là từ chỉ loài hoa."
  },
  {
    "id": "G1_TV_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ con vật và cây cối quanh bé",
    "category": "exam",
    "difficulty": "medium",
    "question": "Loài chim nào có bộ lông sặc sỡ và có thể bắt chước tiếng người nói?",
    "options": [
      "con cuốc",
      "con vịt",
      "con gà",
      "con vẹt"
    ],
    "correctIndex": 3,
    "hint": "Loài chim này thường đậu trên cành và biết nói 'chào bạn'.",
    "explanation": "Con vẹt nổi tiếng với bộ lông nhiều màu và khả năng bắt chước tiếng nói."
  },
  {
    "id": "G1_TV_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ đồ dùng trong nhà bếp?",
    "options": [
      "bàn chải",
      "cái gối",
      "cái nồi",
      "quyển vở"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến đồ vật mẹ thường dùng để nấu canh hoặc nấu cơm.",
    "explanation": "Cái nồi là đồ dùng nhà bếp dùng để nấu ăn."
  },
  {
    "id": "G1_TV_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ hoạt động học tập?",
    "options": [
      "đọc sách",
      "ngủ trưa",
      "quét nhà",
      "đá bóng"
    ],
    "correctIndex": 0,
    "hint": "Tìm việc em làm cùng với sách vở trên bàn học.",
    "explanation": "Từ 'đọc sách' chỉ hoạt động học tập hằng ngày của học sinh."
  },
  {
    "id": "G1_TV_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ hoạt động giúp đỡ gia đình?",
    "options": [
      "xem tivi",
      "chơi điện tử",
      "ngủ nướng",
      "tưới cây"
    ],
    "correctIndex": 3,
    "hint": "Chọn việc làm có ích cho bố mẹ và ngôi nhà của bé.",
    "explanation": "Tưới cây là hoạt động chăm sóc nhà cửa và giúp đỡ bố mẹ."
  },
  {
    "id": "G1_TV_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "application",
    "difficulty": "easy",
    "question": "Đồ vật nào dưới đây dùng để quét sạch bụi rác trên sàn nhà?",
    "options": [
      "cái ô",
      "cái bát",
      "cái lược",
      "cái chổi"
    ],
    "correctIndex": 3,
    "hint": "Vật dụng có cán dài và phần đầu bằng đót hoặc nhựa mềm.",
    "explanation": "Ta dùng 'cái chổi' để quét nhà cho sạch sẽ."
  },
  {
    "id": "G1_TV_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "application",
    "difficulty": "easy",
    "question": "Mỗi sáng thức dậy, việc đầu tiên giúp bảo vệ răng miệng là gì?",
    "options": [
      "đánh răng",
      "gấp quần áo",
      "chải tóc",
      "đọc truyện"
    ],
    "correctIndex": 0,
    "hint": "Em dùng bàn chải và kem để làm sạch răng mỗi sáng.",
    "explanation": "Đánh răng giúp răng luôn sạch khỏe và phòng chống sâu răng."
  },
  {
    "id": "G1_TV_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "application",
    "difficulty": "medium",
    "question": "Chọn cặp ghép đúng giữa đồ vật và công dụng của nó:",
    "options": [
      "cái nồi - đọc bài",
      "cái lược - chải tóc",
      "bút chì - lau nhà",
      "cái lược - nấu cơm"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ công dụng thật sự của từng đồ dùng hằng ngày.",
    "explanation": "Cái lược dùng để chải tóc gọn gàng."
  },
  {
    "id": "G1_TV_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong câu 'Em cùng chị gái lau bàn và xếp sách gọn gàng', có những từ nào chỉ hoạt động?",
    "options": [
      "bàn, sách",
      "gọn gàng",
      "lau, xếp",
      "em, chị gái"
    ],
    "correctIndex": 2,
    "hint": "Từ chỉ hoạt động trả lời cho câu hỏi 'làm gì?'.",
    "explanation": "Hai từ chỉ hoạt động trong câu là 'lau' và 'xếp'."
  },
  {
    "id": "G1_TV_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhóm từ nào dưới đây chỉ toàn hoạt động?",
    "options": [
      "vở, bút, vẽ, viết",
      "chạy, bàn, ghế, hát",
      "cái cốc, nhảy, bơi, đọc",
      "chạy, nhảy, hát, múa"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra mọi từ trong nhóm xem có đều diễn tả việc làm không.",
    "explanation": "Cả bốn từ 'chạy, nhảy, hát, múa' đều là từ chỉ hoạt động."
  },
  {
    "id": "G1_TV_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ đồ dùng để giữ ấm khi đi ngủ?",
    "options": [
      "cái chăn",
      "đôi dép",
      "cái quạt",
      "cái mũ"
    ],
    "correctIndex": 0,
    "hint": "Mùa đông trời lạnh, em đắp vật gì lên người khi ngủ?",
    "explanation": "Cái chăn dùng để đắp giữ ấm cơ thể khi ngủ."
  },
  {
    "id": "G1_TV_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn từ chỉ đồ vật và hoạt động hằng ngày",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ nào lạc nhóm trong dãy: 'bơi lội, đọc bài, ca hát, quyển truyện'?",
    "options": [
      "quyển truyện",
      "đọc bài",
      "bơi lội",
      "ca hát"
    ],
    "correctIndex": 0,
    "hint": "Ba từ còn lại chỉ hoạt động, một từ chỉ đồ vật.",
    "explanation": "Từ 'quyển truyện' chỉ đồ vật, không phải từ chỉ hoạt động như ba từ kia."
  },
  {
    "id": "G1_TV_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ màu sắc?",
    "options": [
      "cao lớn",
      "xanh biếc",
      "tròn xoe",
      "chăm chỉ"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ đến màu của bầu trời trong xanh buổi sáng.",
    "explanation": "Từ 'xanh biếc' chỉ màu sắc; các từ còn lại chỉ kích thước, hình dáng và tính cách."
  },
  {
    "id": "G1_TV_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ hình dáng?",
    "options": [
      "đỏ tươi",
      "ngọt ngào",
      "ngoan ngoãn",
      "tròn xoe"
    ],
    "correctIndex": 3,
    "hint": "Từ mô tả vật có dạng giống quả bóng hay mặt trăng rằm.",
    "explanation": "Từ 'tròn xoe' chỉ hình dáng tròn đều của sự vật."
  },
  {
    "id": "G1_TV_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây miêu tả tính cách tốt của bạn nhỏ?",
    "options": [
      "ngoan ngoãn",
      "vàng ươm",
      "mát mẻ",
      "nhỏ bé"
    ],
    "correctIndex": 0,
    "hint": "Chọn từ khen ngợi bạn biết vâng lời ông bà, bố mẹ và thầy cô.",
    "explanation": "Từ 'ngoan ngoãn' chỉ tính cách lễ phép, biết nghe lời."
  },
  {
    "id": "G1_TV_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn từ chỉ màu sắc phù hợp điền vào câu: 'Cánh hoa hướng dương có màu ... rực rỡ.'",
    "options": [
      "tím",
      "xám",
      "đen",
      "vàng"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại màu cánh hoa hướng dương nở dưới ánh mặt trời.",
    "explanation": "Hoa hướng dương có cánh màu vàng rực rỡ."
  },
  {
    "id": "G1_TV_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ nào có nghĩa trái ngược với từ 'cao'?",
    "options": [
      "dài",
      "to",
      "rộng",
      "thấp"
    ],
    "correctIndex": 3,
    "hint": "So sánh chiều cao của cây lớn và bụi cỏ nhỏ.",
    "explanation": "Từ 'thấp' có nghĩa trái ngược (đối nghĩa) với từ 'cao'."
  },
  {
    "id": "G1_TV_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp từ nào dưới đây là cặp từ trái nghĩa?",
    "options": [
      "sạch sẽ - bẩn thỉu",
      "cao lớn - to khỏe",
      "vui vẻ - hớn hở",
      "xinh đẹp - dễ thương"
    ],
    "correctIndex": 0,
    "hint": "Tìm hai từ có ý nghĩa hoàn toàn ngược nhau.",
    "explanation": "Từ 'sạch sẽ' và 'bẩn thỉu' có nghĩa trái ngược nhau."
  },
  {
    "id": "G1_TV_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong câu 'Chú thỏ trắng có đôi tai dài rất dễ thương', có bao nhiêu từ chỉ đặc điểm?",
    "options": [
      "1 từ",
      "2 từ",
      "4 từ",
      "3 từ"
    ],
    "correctIndex": 3,
    "hint": "Tìm các từ chỉ màu sắc, kích thước và vẻ đáng yêu trong câu.",
    "explanation": "Có 3 từ chỉ đặc điểm là: 'trắng' (màu sắc), 'dài' (kích thước), 'dễ thương' (dáng vẻ)."
  },
  {
    "id": "G1_TV_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chọn từ thích hợp nhất tả hương vị của quả chanh tươi:",
    "options": [
      "mặn",
      "chua",
      "đắng",
      "ngậy"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại cảm giác khi em nếm thử nước cốt chanh.",
    "explanation": "Quả chanh tươi có vị 'chua' đặc trưng."
  },
  {
    "id": "G1_TV_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây không phải là từ chỉ màu sắc?",
    "options": [
      "tím ngắt",
      "trắng xóa",
      "đỏ thắm",
      "ngăn nắp"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ mô tả thói quen sắp xếp đồ đạc gọn gàng.",
    "explanation": "Từ 'ngăn nắp' chỉ tính cách/thói quen gọn gàng, không phải màu sắc."
  },
  {
    "id": "G1_TV_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ chỉ đặc điểm: màu sắc, kích thước, tính cách",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ 'hiền lành' thích hợp nhất để tả con vật nào trong câu chuyện cổ tích?",
    "options": [
      "cáo gian ác",
      "con hổ dữ",
      "chú thỏ",
      "chó sói"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến loài vật nhỏ bé, trắng muốt, không hại ai.",
    "explanation": "Từ 'hiền lành' thường dùng để miêu tả 'chú thỏ' đáng yêu."
  },
  {
    "id": "G1_TV_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi ghép các từ 'Em / học / chăm / bài', câu nào xếp đúng trật tự và có nghĩa?",
    "options": [
      "Học em bài chăm.",
      "Chăm bài em học.",
      "Em chăm học bài.",
      "Bài chăm em học."
    ],
    "correctIndex": 2,
    "hint": "Đặt từ chỉ người ('Em') đứng ở đầu câu.",
    "explanation": "Câu đúng là: 'Em chăm học bài.' (rõ người làm và việc làm)."
  },
  {
    "id": "G1_TV_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sắp xếp các từ 'bé / đang / vẽ / hoa' thành câu đúng:",
    "options": [
      "Hoa đang vẽ bé.",
      "Đang hoa vẽ bé.",
      "Vẽ hoa bé đang.",
      "Bé đang vẽ hoa."
    ],
    "correctIndex": 3,
    "hint": "Ai là người thực hiện hoạt động vẽ?",
    "explanation": "Câu xếp đúng và có nghĩa là: 'Bé đang vẽ hoa.'"
  },
  {
    "id": "G1_TV_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các nhóm từ sau, nhóm nào là một câu hoàn chỉnh có nghĩa?",
    "options": [
      "Chạy thật nhanh trên.",
      "Con mèo dưới gầm.",
      "Con mèo đang ngủ.",
      "Đang đọc sách ở."
    ],
    "correctIndex": 2,
    "hint": "Một câu hoàn chỉnh phải đủ ý, không bị cụt lửng ở cuối.",
    "explanation": "Câu 'Con mèo đang ngủ.' có đủ bộ phận nêu con vật và hoạt động."
  },
  {
    "id": "G1_TV_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "application",
    "difficulty": "easy",
    "question": "Sắp xếp 'bà / kể / cho / bé / nghe / chuyện' thành câu đúng:",
    "options": [
      "Cho bé bà kể nghe chuyện.",
      "Bé bà kể cho nghe chuyện.",
      "Kể chuyện bà cho nghe bé.",
      "Bà kể chuyện cho bé nghe."
    ],
    "correctIndex": 3,
    "hint": "Người kể là bà, đối tượng nghe là bé.",
    "explanation": "Câu xếp đúng trật tự là: 'Bà kể chuyện cho bé nghe.'"
  },
  {
    "id": "G1_TV_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "application",
    "difficulty": "easy",
    "question": "Ghép từ vào chỗ trống để hoàn thành câu: 'Chú gà trống ... vang đón bình minh.'",
    "options": [
      "gáy",
      "trèo",
      "bay lượn",
      "bơi"
    ],
    "correctIndex": 0,
    "hint": "Hoạt động phát ra tiếng 'ò ó o' của gà trống mỗi sáng gọi là gì?",
    "explanation": "Gà trống 'gáy' vang đón bình minh."
  },
  {
    "id": "G1_TV_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Sắp xếp 'học / đến / Nam / sáng / mỗi / trường' thành câu đúng:",
    "options": [
      "Học trường đến Nam mỗi sáng.",
      "Mỗi sáng Nam đến trường học.",
      "Nam trường đến mỗi sáng học.",
      "Đến Nam trường học sáng mỗi."
    ],
    "correctIndex": 1,
    "hint": "Đặt cụm thời gian 'Mỗi sáng' ở đầu câu rồi đến tên bạn Nam.",
    "explanation": "Câu xếp đúng tự nhiên là: 'Mỗi sáng Nam đến trường học.'"
  },
  {
    "id": "G1_TV_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Từ nào phù hợp để nối với 'Đàn cá vàng' thành câu nêu hoạt động?",
    "options": [
      "đang hót trên cành cao.",
      "bơi lội tung tăng trong bể.",
      "chạy nhảy trên mái nhà.",
      "đọc bài trong lớp học."
    ],
    "correctIndex": 1,
    "hint": "Chọn hoạt động đúng với loài cá sống ở trong nước.",
    "explanation": "Câu hoàn chỉnh đúng thực tế là: 'Đàn cá vàng bơi lội tung tăng trong bể.'"
  },
  {
    "id": "G1_TV_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi ghép các từ 'hoa / nở / mùa / xuân / khoe / sắc', câu nào hay và đúng nhất?",
    "options": [
      "Hoa xuân sắc mùa khoe nở.",
      "Nở xuân mùa sắc hoa khoe.",
      "Sắc khoe hoa mùa nở xuân.",
      "Mùa xuân hoa nở khoe sắc."
    ],
    "correctIndex": 3,
    "hint": "Bắt đầu câu bằng thời gian 'Mùa xuân' để câu thật trọn ý.",
    "explanation": "Câu đúng và giàu hình ảnh là: 'Mùa xuân hoa nở khoe sắc.'"
  },
  {
    "id": "G1_TV_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nào dưới đây diễn đạt rõ nghĩa và đúng thực tế?",
    "options": [
      "Cô giáo giảng bài rất hay.",
      "Cái bàn đi học rất sớm.",
      "Bút chì biết nấu cơm ngon.",
      "Quyển vở giảng bài rất hay."
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra xem chủ thể thực hiện hành động có hợp lý không.",
    "explanation": "Chỉ có câu 'Cô giáo giảng bài rất hay.' là hợp lý và rõ nghĩa."
  },
  {
    "id": "G1_TV_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép từ thành câu ngắn có nghĩa",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sắp xếp 'yêu / rất / em / quý / thầy / cô' thành câu đúng:",
    "options": [
      "Quý em yêu rất thầy cô.",
      "Rất em quý yêu thầy cô.",
      "Em rất yêu quý thầy cô.",
      "Thầy cô yêu rất em quý."
    ],
    "correctIndex": 2,
    "hint": "Đặt 'Em' làm chủ ngữ đứng đầu câu rồi nêu tình cảm dành cho thầy cô.",
    "explanation": "Câu xếp đúng là: 'Em rất yêu quý thầy cô.'"
  },
  {
    "id": "G1_TV_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuối mỗi câu kể bình thường (ví dụ: 'Hôm nay trời nắng đẹp'), ta đặt dấu gì?",
    "options": [
      "Dấu chấm (.)",
      "Không cần dấu",
      "Dấu phẩy (,)",
      "Dấu hỏi chấm (?)"
    ],
    "correctIndex": 0,
    "hint": "Dấu kết thúc câu kể là một chấm tròn nhỏ ở cuối dòng.",
    "explanation": "Cuối câu kể, ta luôn đặt dấu chấm (.)."
  },
  {
    "id": "G1_TV_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuối câu hỏi (ví dụ: 'Bạn tên là gì'), ta cần đặt dấu gì?",
    "options": [
      "Dấu phẩy (,)",
      "Dấu chấm (.)",
      "Dấu gạch ngang (-)",
      "Dấu hỏi chấm (?)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ dấu có nét cong như câu móc và dấu chấm ở bên dưới.",
    "explanation": "Cuối câu hỏi luôn cần đặt dấu hỏi chấm (?)."
  },
  {
    "id": "G1_TV_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ cái đứng đầu tiên của một câu văn phải được viết như thế nào?",
    "options": [
      "Viết bỏ dấu",
      "Viết bằng bút đỏ",
      "Viết hoa",
      "Viết nhỏ hơn"
    ],
    "correctIndex": 2,
    "hint": "Nhìn vào chữ đầu tiên của mọi câu văn trong sách giáo khoa.",
    "explanation": "Theo quy tắc chính tả, chữ cái đầu câu luôn phải viết hoa."
  },
  {
    "id": "G1_TV_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn dấu thích hợp điền vào cuối câu: 'Chiều nay bạn có đi chơi không...'",
    "options": [
      "Không cần dấu",
      "Dấu phẩy (,)",
      "Dấu hỏi chấm (?)",
      "Dấu chấm (.)"
    ],
    "correctIndex": 2,
    "hint": "Câu này đang hỏi ý kiến của một người bạn.",
    "explanation": "Đây là câu hỏi nên cuối câu cần đặt dấu hỏi chấm (?): 'Chiều nay bạn có đi chơi không?'"
  },
  {
    "id": "G1_TV_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu nào dưới đây viết đúng cả chữ hoa đầu câu và dấu câu cuối câu?",
    "options": [
      "Hôm nay lớp em học hát?",
      "Lan đang tưới hoa ngoài sân.",
      "hùng đá bóng ở sân trường.",
      "bông hoa cúc nở vàng rực."
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra hai điều: đầu câu có viết hoa chưa và dấu câu cuối câu có hợp nghĩa không.",
    "explanation": "Chỉ có câu 'Lan đang tưới hoa ngoài sân.' vừa viết hoa đầu câu vừa đặt đúng dấu chấm cuối câu kể."
  },
  {
    "id": "G1_TV_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nào dưới đây là câu hỏi?",
    "options": [
      "Cậu làm bài tập xong chưa?",
      "Hôm nay lớp mình rất vui.",
      "Tớ làm bài tập xong rồi.",
      "Bông hoa hồng này đẹp quá."
    ],
    "correctIndex": 0,
    "hint": "Tìm câu có từ 'chưa' để hỏi và dấu hỏi chấm ở cuối.",
    "explanation": "Câu 'Cậu làm bài tập xong chưa?' là câu hỏi."
  },
  {
    "id": "G1_TV_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong đoạn: 'bé thích đọc truyện. em giữ sách rất sạch.' Có bao nhiêu chữ cái cần sửa thành viết hoa?",
    "options": [
      "2 chữ cái",
      "3 chữ cái",
      "1 chữ cái",
      "0 chữ cái"
    ],
    "correctIndex": 0,
    "hint": "Tìm tất cả chữ cái đứng ngay đầu mỗi câu.",
    "explanation": "Có 2 chữ cái đầu câu cần viết hoa là chữ 'B' trong 'Bé' và chữ 'E' trong 'Em'."
  },
  {
    "id": "G1_TV_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Em muốn hỏi mẹ hôm nay nhà mình ăn món gì. Câu hỏi nào đúng nhất?",
    "options": [
      "Mẹ ơi, hôm nay nhà mình ăn món gì ạ?",
      "Mẹ nấu cơm ngon lắm!",
      "Mẹ ơi, hôm nay nhà mình ăn món gì ạ.",
      "hôm nay nhà mình ăn cơm."
    ],
    "correctIndex": 0,
    "hint": "Vừa phải lễ phép gọi mẹ, vừa dùng đúng dấu hỏi chấm cuối câu.",
    "explanation": "Câu 'Mẹ ơi, hôm nay nhà mình ăn món gì ạ?' là câu hỏi lễ phép và đúng dấu câu."
  },
  {
    "id": "G1_TV_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điền dấu câu thích hợp vào ô trống: 'Sáng thứ hai, chúng em chào cờ...'",
    "options": [
      "Dấu hỏi chấm (?)",
      "Dấu chấm (.)",
      "Dấu hai chấm (:)",
      "Không điền gì"
    ],
    "correctIndex": 1,
    "hint": "Câu này kể lại một hoạt động ở trường, không phải câu hỏi.",
    "explanation": "Vì là câu kể nên cuối câu đặt dấu chấm (.)."
  },
  {
    "id": "G1_TV_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dấu chấm, dấu hỏi chấm và viết hoa đầu câu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để viết đúng câu hỏi 'mai đi học cùng tớ nhé', ta cần sửa như thế nào?",
    "options": [
      "Viết hoa toàn bộ các chữ trong câu",
      "Viết hoa chữ 'Mai' và thêm dấu hỏi chấm (?) ở cuối",
      "Giữ nguyên chữ thường và bỏ mọi dấu câu",
      "Thêm dấu chấm (.) vào giữa câu"
    ],
    "correctIndex": 1,
    "hint": "Nhớ hai quy tắc: viết hoa chữ cái đầu câu và kết thúc câu hỏi bằng dấu hỏi chấm.",
    "explanation": "Chữ 'Mai' vừa đứng đầu câu vừa là tên riêng nên cần viết hoa; cuối câu hỏi đặt dấu hỏi chấm (?)."
  },
  {
    "id": "G1_TV_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Buổi sáng khi vừa ngủ dậy gặp ông bà, em nên nói câu nào?",
    "options": [
      "Cháu đi đây.",
      "Cháu chào ông bà ạ!",
      "Ông bà dậy rồi à.",
      "Ăn sáng chưa?"
    ],
    "correctIndex": 1,
    "hint": "Chọn câu chào có đủ chủ ngữ và từ 'ạ' thật lễ phép.",
    "explanation": "Câu 'Cháu chào ông bà ạ!' thể hiện sự kính trọng và lễ phép với người lớn tuổi."
  },
  {
    "id": "G1_TV_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gặp thầy cô giáo ở cổng trường, em cần làm gì?",
    "options": [
      "Khoanh tay, cúi chào lễ phép",
      "Chạy thật nhanh qua mặt thầy cô",
      "Gọi to tên thầy cô",
      "Quay mặt đi chỗ khác"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến hành động đẹp của học sinh ngoan khi gặp thầy cô.",
    "explanation": "Khoanh tay và chào hỏi lễ phép là cách ứng xử chuẩn mực của học sinh."
  },
  {
    "id": "G1_TV_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trước khi đi học, em nên nói gì với bố mẹ?",
    "options": [
      "Con chào bố mẹ con đi học ạ!",
      "Tôi đi học đây.",
      "Tạm biệt hai người.",
      "Con đi nhé."
    ],
    "correctIndex": 0,
    "hint": "Chọn lời thưa gửi tình cảm, có từ 'con' và từ 'ạ'.",
    "explanation": "Câu 'Con chào bố mẹ con đi học ạ!' vừa lễ phép vừa giúp bố mẹ yên tâm."
  },
  {
    "id": "G1_TV_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "application",
    "difficulty": "easy",
    "question": "Buổi tối trước khi đi ngủ, câu nói nào thể hiện em là cháu ngoan?",
    "options": [
      "Ông bà tắt đèn đi.",
      "Cháu buồn ngủ rồi.",
      "Đi ngủ sớm thế.",
      "Cháu chúc ông bà ngủ ngon ạ!"
    ],
    "correctIndex": 3,
    "hint": "Chọn lời chúc ấm áp và lễ phép dành cho ông bà.",
    "explanation": "Chúc ông bà ngủ ngon có từ 'ạ' là cử chỉ quan tâm, lễ phép."
  },
  {
    "id": "G1_TV_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi nhà có khách là bạn của bố mẹ đến chơi, em nên cư xử thế nào?",
    "options": [
      "Bật tivi thật to át tiếng nói",
      "Chào hỏi bác, chú lễ phép rồi mời khách ngồi",
      "Chen ngang câu chuyện của người lớn",
      "Chạy trốn vào phòng không nói gì"
    ],
    "correctIndex": 1,
    "hint": "Học sinh ngoan luôn vui vẻ chào khách đến nhà.",
    "explanation": "Chào hỏi khách lễ phép thể hiện nếp sống văn minh của gia đình."
  },
  {
    "id": "G1_TV_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi muốn thưa chuyện với cô giáo trong giờ học, em nên bắt đầu bằng câu nào?",
    "options": [
      "Thưa cô, cho em hỏi bài ạ!",
      "Cô ơi, giảng lại đi!",
      "Nghe em nói này cô!",
      "Em không hiểu gì hết."
    ],
    "correctIndex": 0,
    "hint": "Luôn thưa gửi lịch sự khi muốn trao đổi với thầy cô.",
    "explanation": "Câu 'Thưa cô, cho em hỏi bài ạ!' thể hiện đúng lễ nghi học đường."
  },
  {
    "id": "G1_TV_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tan học gặp bác bảo vệ đang mở cổng trường, lời chào nào phù hợp nhất?",
    "options": [
      "Mở cổng nhanh lên bác ơi!",
      "Chào nhé!",
      "Bác đứng ra chỗ khác nhé.",
      "Cháu chào bác cháu về ạ!"
    ],
    "correctIndex": 3,
    "hint": "Nên xưng hô 'cháu - bác' và có từ 'ạ' ở cuối câu.",
    "explanation": "Cách xưng hô 'cháu - bác' kèm từ 'ạ' rất lễ phép và tôn trọng bác bảo vệ."
  },
  {
    "id": "G1_TV_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao chúng ta nên dùng từ 'ạ' khi chào hỏi người lớn tuổi?",
    "options": [
      "Để thể hiện sự kính trọng và lễ phép",
      "Để nói câu dài hơn",
      "Để người lớn sợ mình",
      "Chỉ cần dùng khi ở trường"
    ],
    "correctIndex": 0,
    "hint": "Từ 'ạ' làm lời nói thêm nhẹ nhàng và thể hiện sự tôn trọng.",
    "explanation": "Thêm từ 'ạ' khi nói chuyện với ông bà, bố mẹ, thầy cô thể hiện sự kính trọng, ngoan ngoãn."
  },
  {
    "id": "G1_TV_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nào dưới đây không phải là lời chào hỏi lễ phép?",
    "options": [
      "Đứng dậy nhanh lên!",
      "Em chào cô ạ!",
      "Chào bạn, sáng nay bạn khỏe không?",
      "Con chào mẹ con mới về ạ!"
    ],
    "correctIndex": 0,
    "hint": "Tìm câu nghe cộc lốc, thiếu lịch sự.",
    "explanation": "Câu 'Đứng dậy nhanh lên!' là lời ra lệnh cộc lốc, không phải lời chào lễ phép."
  },
  {
    "id": "G1_TV_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: chào hỏi và thưa gửi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi gặp bạn học mới chuyển đến lớp, em nên chào hỏi như thế nào?",
    "options": [
      "Sao bạn lại vào lớp mình?",
      "Bạn ngồi chỗ kia đi.",
      "Chào bạn, mình tên là ... Rất vui được làm quen với bạn!",
      "Mình không thích chơi với bạn mới."
    ],
    "correctIndex": 2,
    "hint": "Chọn lời chào thân thiện giúp bạn mới thấy vui vẻ và hòa đồng.",
    "explanation": "Chào hỏi thân thiện và giới thiệu tên giúp em kết nối tốt với bạn mới."
  },
  {
    "id": "G1_TV_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi được bà tặng một chiếc cặp sách mới, em cần nói gì?",
    "options": [
      "Cháu cảm ơn bà nhiều ạ!",
      "Cháu lấy rồi nhé.",
      "Cặp này màu không đẹp.",
      "Bà mua thêm bút nữa nhé."
    ],
    "correctIndex": 0,
    "hint": "Chọn lời bày tỏ lòng biết ơn đối với món quà bà tặng.",
    "explanation": "Nói 'Cháu cảm ơn bà nhiều ạ!' là cách đáp lại tình cảm của bà."
  },
  {
    "id": "G1_TV_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi vô tình làm rơi quyển vở của bạn xuống đất, em nên nói câu nào?",
    "options": [
      "Tự nhặt lên đi.",
      "Vở rơi có sao đâu mà.",
      "Tại bạn để vở sát mép bàn đấy!",
      "Mình xin lỗi bạn nhé, để mình nhặt giúp bạn."
    ],
    "correctIndex": 3,
    "hint": "Nhận lỗi chân thành và giúp bạn nhặt vở lên.",
    "explanation": "Nói lời xin lỗi chân thành kèm hành động giúp đỡ là cách ứng xử đúng đắn."
  },
  {
    "id": "G1_TV_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi muốn mượn bút chì của bạn ngồi cạnh, em nên nói thế nào?",
    "options": [
      "Đưa bút chì cho mình mau!",
      "Bạn ơi, cho mình mượn bút chì một lát được không?",
      "Không cho mượn là mình giận.",
      "Mình lấy bút bạn dùng nhé."
    ],
    "correctIndex": 1,
    "hint": "Chọn lời nhờ vả nhẹ nhàng, có tính hỏi ý kiến lịch sự.",
    "explanation": "Lời nhờ lịch sự luôn có cách nói nhẹ nhàng, tôn trọng bạn."
  },
  {
    "id": "G1_TV_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi mẹ đưa cho em cốc nước cam mát lạnh, câu nói nào phù hợp nhất?",
    "options": [
      "Con cảm ơn mẹ ạ!",
      "Con chưa muốn uống đâu.",
      "Sao mẹ không cho thêm đá?",
      "Để ở đó lát con uống."
    ],
    "correctIndex": 0,
    "hint": "Luôn nói lời cảm ơn khi nhận sự chăm sóc từ bố mẹ.",
    "explanation": "Câu 'Con cảm ơn mẹ ạ!' thể hiện lòng biết ơn với sự quan tâm của mẹ."
  },
  {
    "id": "G1_TV_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "application",
    "difficulty": "easy",
    "question": "Nếu em đi học muộn vào lớp khi cô đang giảng bài, em cần nói gì?",
    "options": [
      "Mọi người học nhanh quá.",
      "Thưa cô, em xin lỗi cô vì em đến muộn ạ!",
      "Tại đường đông nên em muộn.",
      "Em vào chỗ ngồi nhé cô."
    ],
    "correctIndex": 1,
    "hint": "Thưa cô lịch sự và nhận lỗi chân thành vì vào lớp trễ.",
    "explanation": "Lời xin lỗi lịch sự giúp cô giáo hiểu và nhắc nhở em đi học đúng giờ hơn."
  },
  {
    "id": "G1_TV_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "application",
    "difficulty": "medium",
    "question": "Bạn cho em mượn tẩy xong, khi trả lại em nên làm gì?",
    "options": [
      "Để yên ở bàn mình không trả",
      "Chỉ cười rồi quay đi",
      "Ném lại sang bàn bạn",
      "Đưa bằng hai tay và nói lời cảm ơn bạn"
    ],
    "correctIndex": 3,
    "hint": "Chọn cách trả đồ mượn vừa gọn gàng vừa lịch sự.",
    "explanation": "Trả lại bằng hai tay kèm lời cảm ơn thể hiện sự tôn trọng bạn bè."
  },
  {
    "id": "G1_TV_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Em lỡ làm vỡ cái cốc khi phụ mẹ dọn bàn. Em nên làm gì?",
    "options": [
      "Giấu mảnh vỡ đi để mẹ không biết",
      "Thật thà nhận lỗi và xin lỗi mẹ, cẩn thận tránh mảnh vỡ",
      "Đổ lỗi cho em bé làm vỡ",
      "Khóc to rồi bỏ chạy ra ngoài"
    ],
    "correctIndex": 1,
    "hint": "Người ngoan luôn trung thực khi mắc lỗi và biết giữ an toàn.",
    "explanation": "Nhận lỗi trung thực và xin lỗi mẹ thể hiện sự dũng cảm và ngoan ngoãn."
  },
  {
    "id": "G1_TV_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi có người khác nói 'Cảm ơn cháu nhiều nhé!' sau khi em giúp nhặt đồ, em nên đáp thế nào?",
    "options": [
      "Cháu chẳng làm gì to tát đâu mà khen.",
      "Dạ, không có gì ạ!",
      "Phải cảm ơn là đúng rồi.",
      "Lần sau cẩn thận hơn nhé!"
    ],
    "correctIndex": 1,
    "hint": "Chọn lời đáp lại khiêm tốn, lễ phép với người lớn.",
    "explanation": "Đáp 'Dạ, không có gì ạ!' là cách trả lời khiêm tốn và lịch sự."
  },
  {
    "id": "G1_TV_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong trường hợp nào em cần nói lời xin lỗi?",
    "options": [
      "Khi nhận được điểm 10",
      "Khi vô tình dẫm vào chân bạn",
      "Khi được bạn nhường chỗ ngồi",
      "Khi được ông bà lì xì"
    ],
    "correctIndex": 1,
    "hint": "Ta nói xin lỗi khi mình lỡ làm phiền hoặc gây lỗi với người khác.",
    "explanation": "Dẫm vào chân bạn là vô ý làm bạn đau nên cần nói lời xin lỗi ngay."
  },
  {
    "id": "G1_TV_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giao tiếp lễ phép: cảm ơn, xin lỗi và nhờ giúp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi muốn nhờ anh trai lấy giúp quyển truyện trên giá cao, câu nào lịch sự nhất?",
    "options": [
      "Anh lấy truyện xuống cho em ngay!",
      "Sao anh để truyện cao thế?",
      "Anh ơi, anh lấy giúp em quyển truyện kia với ạ!",
      "Em không với tới đâu, lấy đi."
    ],
    "correctIndex": 2,
    "hint": "Nhớ xưng hô lễ phép với anh và thêm từ 'giúp', 'ạ'.",
    "explanation": "Câu 'Anh ơi, anh lấy giúp em quyển truyện kia với ạ!' rất ngoan và dễ nghe."
  },
  {
    "id": "G1_TV_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ con vật?",
    "options": [
      "chạy bộ",
      "bút màu",
      "cây bàng",
      "chim sẻ"
    ],
    "correctIndex": 3,
    "hint": "Tìm tên loài vật có cánh và biết hót.",
    "explanation": "Từ 'chim sẻ' chỉ con vật; cây bàng chỉ cây cối, bút màu chỉ đồ vật, chạy bộ chỉ hoạt động."
  },
  {
    "id": "G1_TV_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ đặc điểm màu sắc?",
    "options": [
      "cái chổi",
      "học bài",
      "đỏ thắm",
      "cô giáo"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến màu của lá cờ Tổ quốc Việt Nam.",
    "explanation": "Từ 'đỏ thắm' chỉ màu sắc tươi đẹp."
  },
  {
    "id": "G1_TV_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các câu sau, câu nào cần đặt dấu hỏi chấm ở cuối?",
    "options": [
      "Mẹ đang nấu cơm tối",
      "Hôm nay bạn có vui không",
      "Trời hôm nay nhiều mây",
      "Hôm nay em rất vui"
    ],
    "correctIndex": 1,
    "hint": "Tìm câu đang muốn hỏi để biết câu trả lời từ bạn.",
    "explanation": "Câu 'Hôm nay bạn có vui không?' là câu hỏi nên cần dấu hỏi chấm (?)."
  },
  {
    "id": "G1_TV_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "application",
    "difficulty": "easy",
    "question": "Sắp xếp các từ 'rất / bé / ngoan / nghe / lời / bà' thành câu đúng:",
    "options": [
      "Bé rất ngoan, nghe lời bà.",
      "Rất bà bé nghe ngoan lời.",
      "Lời bà bé nghe ngoan rất.",
      "Ngoan bà rất nghe lời bé."
    ],
    "correctIndex": 0,
    "hint": "Bắt đầu bằng từ chỉ người nhỏ tuổi trong nhà là 'Bé'.",
    "explanation": "Câu đúng là: 'Bé rất ngoan, nghe lời bà.'"
  },
  {
    "id": "G1_TV_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn nhóm chỉ toàn đồ dùng ở gia đình:",
    "options": [
      "chổi, cây cam, quạt, cá",
      "đũa, bàn học, mèo, sách",
      "bát, đũa, cốc, ấm trà",
      "bát, thỏ, cốc, hoa hồng"
    ],
    "correctIndex": 2,
    "hint": "Loại trừ các nhóm có con vật hoặc cây cối.",
    "explanation": "Bát, đũa, cốc và ấm trà đều là đồ dùng quen thuộc trong gia đình."
  },
  {
    "id": "G1_TV_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "application",
    "difficulty": "medium",
    "question": "Tình huống: Bạn Minh nhường bút chì cho em khi bút em bị gãy. Em nên nói gì?",
    "options": [
      "Sao bút của Minh ngắn thế?",
      "Cho mình giữ luôn nhé.",
      "Cảm ơn Minh nhiều nhé!",
      "Mình biết rồi."
    ],
    "correctIndex": 2,
    "hint": "Hãy đáp lại sự tốt bụng của bạn bằng lời cảm ơn chân thành.",
    "explanation": "Lời cảm ơn làm tình bạn thêm gắn bó và vui vẻ."
  },
  {
    "id": "G1_TV_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong câu 'Chú mèo nhỏ đang nằm ngủ dưới gốc cây mít', có bao nhiêu từ chỉ hoạt động?",
    "options": [
      "0 từ",
      "3 từ",
      "2 từ",
      "1 từ"
    ],
    "correctIndex": 2,
    "hint": "Tìm các từ mô tả tư thế và việc làm của chú mèo.",
    "explanation": "Có 2 từ chỉ hoạt động là 'nằm' và 'ngủ'."
  },
  {
    "id": "G1_TV_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chọn câu văn vừa viết đúng chính tả vừa đặt đúng dấu câu:",
    "options": [
      "sáng nay bé tự đi bộ tới lớp.",
      "Ngày mai lớp em đi thăm vường thú.",
      "Ngày mai lớp em đi thăm vườn thú.",
      "Em rất yêu quý cô giáo chủ nhiệm?"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra chữ hoa đầu câu, vần 'ươn' trong từ 'vườn' và dấu chấm cuối câu kể.",
    "explanation": "Câu 'Ngày mai lớp em đi thăm vườn thú.' chính xác cả về chính tả, chữ hoa và dấu câu."
  },
  {
    "id": "G1_TV_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "exam",
    "difficulty": "easy",
    "question": "Từ nào dưới đây có nghĩa trái ngược với từ 'vui vẻ'?",
    "options": [
      "cười đùa",
      "tươi tắn",
      "hạnh phúc",
      "buồn bã"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ diễn tả tâm trạng khi bị ốm hoặc mất đồ chơi.",
    "explanation": "Từ 'buồn bã' có nghĩa trái ngược với 'vui vẻ'."
  },
  {
    "id": "G1_TV_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập từ ngữ, câu ngắn và ứng xử lịch sự",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi lỡ nói lớn tiếng làm em bé giật mình khóc, em nên cư xử thế nào?",
    "options": [
      "Cười thật to",
      "Quát to thêm cho em sợ",
      "Chạy đi chơi bỏ mặc em khóc",
      "Xin lỗi mẹ và nhẹ nhàng dỗ em nín khóc"
    ],
    "correctIndex": 3,
    "hint": "Hãy làm người anh, người chị biết yêu thương và nhận lỗi.",
    "explanation": "Biết xin lỗi và dỗ dành em bé thể hiện sự quan tâm, yêu thương gia đình."
  },
  {
    "id": "G1_TV_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Buổi sáng, mẹ dậy sớm nấu bữa sáng thơm ngon cho cả nhà. Bố giúp bé đeo cặp sách rồi đưa bé đến trường.' Ai là người nấu bữa sáng?",
    "options": [
      "Mẹ",
      "Bố",
      "Bé",
      "Ông bà"
    ],
    "correctIndex": 0,
    "hint": "Tìm câu đầu tiên của đoạn văn để biết ai làm việc nấu ăn.",
    "explanation": "Đoạn văn nói rõ: 'mẹ dậy sớm nấu bữa sáng thơm ngon cho cả nhà.'"
  },
  {
    "id": "G1_TV_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Tối chủ nhật, cả nhà quây quần bên phòng khách. Ông kể chuyện cổ tích, còn bà gọt những miếng táo ngọt lịm mời bé.' Ai kể chuyện cổ tích?",
    "options": [
      "Mẹ",
      "Bà",
      "Bố",
      "Ông"
    ],
    "correctIndex": 3,
    "hint": "Đọc kỹ câu thứ hai trong đoạn văn ngắn.",
    "explanation": "Trong đoạn văn, ông là người kể chuyện cổ tích."
  },
  {
    "id": "G1_TV_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Nhà Na có một chú cún tên Bông. Chiều nào đi học về, Na cũng chơi ném bóng cùng Bông ngoài sân.' Chú cún của Na tên là gì?",
    "options": [
      "Vàng",
      "Mun",
      "Mực",
      "Bông"
    ],
    "correctIndex": 3,
    "hint": "Nhìn tên riêng được viết hoa ở ngay cuối câu đầu tiên.",
    "explanation": "Chú cún nhà Na tên là Bông."
  },
  {
    "id": "G1_TV_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Sinh nhật bé Minh, chị Lan tặng em một quyển truyện tranh. Minh rất thích và ôm chị cảm ơn.' Bé Minh nhận được món quà gì?",
    "options": [
      "Một quyển truyện tranh",
      "Một hộp bút màu",
      "Một chiếc ô tô",
      "Một quả bóng đá"
    ],
    "correctIndex": 0,
    "hint": "Tìm thông tin về món quà mà chị Lan tặng em Minh.",
    "explanation": "Chị Lan tặng Minh một quyển truyện tranh."
  },
  {
    "id": "G1_TV_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Hôm qua trời mưa to. Bố đi làm về mang theo chiếc áo mưa ướt sũng. Bé chạy ra lấy khăn khô đưa cho bố.' Bé đã làm gì khi thấy bố về?",
    "options": [
      "Xem tivi trong phòng",
      "Chạy ra ngoài tắm mưa",
      "Lấy khăn khô đưa cho bố",
      "Đọc sách bên cửa sổ"
    ],
    "correctIndex": 2,
    "hint": "Đọc câu cuối cùng của đoạn văn nhé.",
    "explanation": "Bé đã nhanh nhẹn lấy khăn khô đưa cho bố lau người."
  },
  {
    "id": "G1_TV_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Chiều thứ bảy, bé cùng mẹ nhặt rau và dọn bát đũa. Bữa cơm hôm ấy cả nhà ăn rất ngon miệng vì có bàn tay bé phụ giúp.' Vì sao cả nhà ăn cơm rất ngon miệng?",
    "options": [
      "Vì trời hôm ấy mát mẻ",
      "Vì mẹ mua đồ ăn ở tiệm",
      "Vì nhà có khách quý",
      "Vì có bàn tay bé phụ giúp"
    ],
    "correctIndex": 3,
    "hint": "Tìm cụm từ đứng sau chữ 'vì' ở câu cuối.",
    "explanation": "Cả nhà ăn rất ngon miệng vì có bé cùng phụ giúp chuẩn bị bữa cơm."
  },
  {
    "id": "G1_TV_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Bà nội em rất thích trồng hoa. Trước hiên nhà có hoa hồng đỏ, hoa cúc vàng và hoa nhài trắng. Sáng nào bà cũng tưới nước cho cây.' Trong đoạn văn có mấy loài hoa?",
    "options": [
      "3 loài hoa",
      "2 loài hoa",
      "1 loài hoa",
      "4 loài hoa"
    ],
    "correctIndex": 0,
    "hint": "Đếm lần lượt tên các loài hoa được nhắc ở câu thứ hai.",
    "explanation": "Đoạn văn nhắc đến 3 loài hoa: hoa hồng, hoa cúc và hoa nhài."
  },
  {
    "id": "G1_TV_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc đoạn văn: 'Khi em bị cảm, mẹ thức suốt đêm chườm khăn ấm cho em. Sáng ra em thấy khỏe hẳn và nói cảm ơn mẹ.' Đoạn văn thể hiện tình cảm gì?",
    "options": [
      "Niềm vui khi được nghỉ học ở nhà",
      "Tình yêu thương của mẹ và lòng biết ơn của con",
      "Sở thích ăn cháo nóng của bé",
      "Cách nấu thuốc dân gian"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ đến việc làm của mẹ dành cho em và lời cảm ơn của em.",
    "explanation": "Đoạn văn ca ngợi sự chăm sóc yêu thương của mẹ và lòng biết ơn của con."
  },
  {
    "id": "G1_TV_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Cuối tuần, bố đưa bé đi công viên. Bé thích nhất là trò chơi xích đu và cầu trượt.' Bé được bố đưa đi đâu?",
    "options": [
      "Đi biển",
      "Về quê ngoại",
      "Đi công viên",
      "Đi siêu thị"
    ],
    "correctIndex": 2,
    "hint": "Đọc ngay câu đầu tiên của đoạn văn.",
    "explanation": "Bố đưa bé đi công viên vào dịp cuối tuần."
  },
  {
    "id": "G1_TV_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về gia đình",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Trong gia đình, em thường gấp gọn quần áo của mình. Bố mẹ khen em tuy còn nhỏ nhưng rất ngăn nắp.' Từ nào thể hiện lời khen dành cho em?",
    "options": [
      "Khỏe mạnh",
      "Ngăn nắp",
      "Nhanh nhẹn",
      "Thông minh"
    ],
    "correctIndex": 1,
    "hint": "Tìm từ đứng ngay cuối câu thứ hai của đoạn văn.",
    "explanation": "Bố mẹ khen em là người 'ngăn nắp' vì biết tự gấp gọn quần áo."
  },
  {
    "id": "G1_TV_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Buổi sớm, mặt trời từ từ nhô lên sau dãy núi. Những giọt sương long lanh đọng trên ngọn cỏ xanh.' Những giọt sương đọng ở đâu?",
    "options": [
      "Trên mái nhà",
      "Trong sân trường",
      "Trên ngọn cỏ xanh",
      "Dưới lòng suối"
    ],
    "correctIndex": 2,
    "hint": "Tìm thông tin ở câu thứ hai của đoạn văn.",
    "explanation": "Đoạn văn miêu tả những giọt sương long lanh đọng trên ngọn cỏ xanh."
  },
  {
    "id": "G1_TV_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Chú sóc nhỏ có cái đuôi xù như chiếc chổi lông. Chú thoăn thoắt chuyền từ cành này sang cành khác để tìm hạt dẻ.' Sóc tìm thức ăn gì?",
    "options": [
      "Củ cà rốt",
      "Hạt dẻ",
      "Con cá nhỏ",
      "Quả chuối"
    ],
    "correctIndex": 1,
    "hint": "Đọc cụm từ cuối cùng của đoạn văn.",
    "explanation": "Sóc chuyền cành thoăn thoắt để tìm hạt dẻ."
  },
  {
    "id": "G1_TV_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Sau cơn mưa rào, bầu trời trở nên trong xanh. Một chiếc cầu vồng bảy sắc hiện lên thật rực rỡ.' Cầu vồng hiện lên vào lúc nào?",
    "options": [
      "Sau cơn mưa rào",
      "Trước khi trời tối",
      "Khi trời đang tuyết rơi",
      "Vào giữa ban đêm"
    ],
    "correctIndex": 0,
    "hint": "Đọc cụm từ mở đầu câu thứ nhất.",
    "explanation": "Sau cơn mưa rào, trời quang đãng và cầu vồng hiện lên."
  },
  {
    "id": "G1_TV_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Bầy ong chăm chỉ bay ra vườn hoa từ sớm. Chúng hút mật ngọt để mang về tổ làm nên những giọt mật vàng óng.' Bầy ong bay ra vườn hoa để làm gì?",
    "options": [
      "Hút mật ngọt",
      "Bắt sâu hại cây",
      "Ngủ trưa dưới lá",
      "Tránh cơn mưa to"
    ],
    "correctIndex": 0,
    "hint": "Xem câu thứ hai nói về công việc của bầy ong.",
    "explanation": "Bầy ong bay ra vườn hoa để hút mật ngọt mang về tổ."
  },
  {
    "id": "G1_TV_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Đàn cá bảy màu bơi lượn dưới hồ nước trong vắt. Vây cá lấp lánh như những dải lụa mềm dưới nắng.' Hồ nước được tả như thế nào?",
    "options": [
      "Trong vắt",
      "Đóng băng",
      "Sâu thẳm",
      "Đục ngầu"
    ],
    "correctIndex": 0,
    "hint": "Tìm hai chữ ở cuối câu đầu tiên tả mặt nước hồ.",
    "explanation": "Đoạn văn miêu tả hồ nước 'trong vắt'."
  },
  {
    "id": "G1_TV_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Mùa thu đến, lá bàng chuyển sang màu đỏ thẫm. Gió thổi nhẹ làm vài chiếc lá xoay tròn rồi rơi xuống sân.' Dấu hiệu nào báo mùa thu đến trong đoạn văn?",
    "options": [
      "Lá bàng chuyển sang màu đỏ thẫm",
      "Mưa rào đổ xuống tầm tã",
      "Cây bàng nở đầy hoa trắng",
      "Mặt trời mọc rất muộn"
    ],
    "correctIndex": 0,
    "hint": "Quan sát màu sắc lá cây ở ngay câu đầu tiên.",
    "explanation": "Mùa thu đến được nhận ra qua hình ảnh lá bàng chuyển sang màu đỏ thẫm."
  },
  {
    "id": "G1_TV_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Chú mèo mướp có đôi mắt tròn xoe như hai hòn bi ve. Ban ngày chú thích sưởi nắng ngoài hiên, ban đêm chú rình bắt chuột rất giỏi.' Chi tiết nào tả đôi mắt mèo mướp?",
    "options": [
      "Màu đen nhánh như mực",
      "Dài và nhọn như lưỡi liềm",
      "Tròn xoe như hai hòn bi ve",
      "Nhỏ xíu như hạt vừng"
    ],
    "correctIndex": 2,
    "hint": "Đọc kỹ câu đầu tiên có hình ảnh so sánh đôi mắt mèo.",
    "explanation": "Đôi mắt mèo mướp được so sánh 'tròn xoe như hai hòn bi ve'."
  },
  {
    "id": "G1_TV_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc đoạn văn: 'Cây xanh cho ta bóng mát giữa trưa hè. Rễ cây bám chặt vào đất, còn tán lá lọc không khí thêm trong lành.' Vì sao chúng ta nên trồng và bảo vệ cây xanh?",
    "options": [
      "Vì cây làm đường phố tối hơn",
      "Vì cây cho bóng mát và giúp không khí trong lành",
      "Vì cây giúp trời luôn có mưa bão",
      "Vì cây thay thế được đèn điện"
    ],
    "correctIndex": 1,
    "hint": "Tóm tắt hai lợi ích của cây xanh được nhắc tới trong đoạn văn.",
    "explanation": "Đoạn văn nêu rõ cây xanh cho bóng mát và lọc không khí trong lành."
  },
  {
    "id": "G1_TV_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Trên cành cây khế, chú chim sâu đang nghiêng đầu lắng nghe tiếng gió rồi hót líu lo.' Nhân vật chính trong câu văn là con vật nào?",
    "options": [
      "Con ve sầu",
      "Chú chim sâu",
      "Chú gà trống",
      "Con bướm vàng"
    ],
    "correctIndex": 1,
    "hint": "Tìm tên con vật đang đậu trên cành cây khế.",
    "explanation": "Nhân vật được nhắc đến là 'chú chim sâu'."
  },
  {
    "id": "G1_TV_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về thiên nhiên và con vật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Đàn kiến nối đuôi nhau đi thành hàng dài. Mỗi chú đều tha một mẩu bánh nhỏ về tổ trước khi trời mưa.' Đàn kiến thể hiện đức tính đáng quý nào?",
    "options": [
      "Kiêu ngạo và thích khoe",
      "Chăm chỉ và đoàn kết",
      "Lười biếng và ham chơi",
      "Nhút nhát và nóng nảy"
    ],
    "correctIndex": 1,
    "hint": "Quan sát cách đàn kiến cùng nhau làm việc trước cơn mưa.",
    "explanation": "Đàn kiến biết xếp hàng làm việc cùng nhau, thể hiện sự chăm chỉ và đoàn kết."
  },
  {
    "id": "G1_TV_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Lớp 1A có góc thư viện rất xinh. Trên giá gỗ xếp ngay ngắn nhiều quyển truyện tranh và sách báo thiếu nhi.' Góc thư viện của lớp có những gì?",
    "options": [
      "Bóng rổ và vợt cầu lông",
      "Bàn ăn và nồi cơm",
      "Truyện tranh và sách báo thiếu nhi",
      "Đồ chơi bằng nhựa"
    ],
    "correctIndex": 2,
    "hint": "Đọc câu thứ hai để tìm đồ vật trên giá gỗ.",
    "explanation": "Trên giá gỗ của góc thư viện có nhiều quyển truyện tranh và sách báo thiếu nhi."
  },
  {
    "id": "G1_TV_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Giờ ra chơi, sân trường rộn rã tiếng cười. Nhóm bạn nam đá cầu, còn nhóm bạn nữ chơi nhảy dây dưới gốc cây bàng.' Nhóm bạn nữ chơi trò gì?",
    "options": [
      "Kéo co",
      "Đá cầu",
      "Trốn tìm",
      "Nhảy dây"
    ],
    "correctIndex": 3,
    "hint": "Tìm thông tin ở vế sau câu thứ hai.",
    "explanation": "Nhóm bạn nữ chơi nhảy dây dưới gốc cây bàng."
  },
  {
    "id": "G1_TV_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Hôm nay lớp em đón bạn mới tên là Hà. Bạn có nụ cười thật tươi và giọng nói rất nhẹ nhàng.' Bạn mới tên là gì?",
    "options": [
      "Hải",
      "Huyền",
      "Hoa",
      "Hà"
    ],
    "correctIndex": 3,
    "hint": "Tìm tên riêng viết hoa ở cuối câu đầu tiên.",
    "explanation": "Bạn học sinh mới chuyển đến lớp tên là Hà."
  },
  {
    "id": "G1_TV_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'An thấy bạn Huy quên mang thước kẻ. An liền cho bạn mượn thước của mình rồi hai bạn cùng vẽ hình thật đẹp.' An là người bạn như thế nào?",
    "options": [
      "Không thích vẽ hình",
      "Hay quên đồ dùng học tập",
      "Tốt bụng, biết chia sẻ với bạn",
      "Ích kỉ, chỉ giữ đồ cho riêng mình"
    ],
    "correctIndex": 2,
    "hint": "Nhìn hành động An cho Huy mượn thước kẻ.",
    "explanation": "An rất tốt bụng và sẵn lòng giúp đỡ, chia sẻ đồ dùng với bạn."
  },
  {
    "id": "G1_TV_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Mỗi chiều thứ sáu, chúng em cùng nhau quét dọn lớp học. Lớp sạch bóng khiến cô giáo rất vui và khen cả tổ.' Cô giáo khen cả tổ vì điều gì?",
    "options": [
      "Vì cả tổ mang nhiều hoa đến tặng cô",
      "Vì cả tổ quét dọn lớp học sạch bóng",
      "Vì cả tổ mặc đồng phục màu xanh",
      "Vì cả tổ đi học sớm hơn mọi ngày"
    ],
    "correctIndex": 1,
    "hint": "Tìm việc làm khiến cô giáo vui ở câu đầu tiên.",
    "explanation": "Cô giáo khen cả tổ vì đã cùng nhau dọn lớp học sạch sẽ."
  },
  {
    "id": "G1_TV_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Trên đường đi học, trời bỗng đổ mưa nhỏ. Mai che ô chung với Chi để bạn không bị ướt vai.' Việc làm của Mai cho thấy điều gì?",
    "options": [
      "Chi không có cặp sách",
      "Mai sợ đi học một mình",
      "Mai biết quan tâm và nhường nhịn bạn",
      "Trời mưa làm hỏng sân trường"
    ],
    "correctIndex": 2,
    "hint": "Suy nghĩ về ý nghĩa của việc chia sẻ chiếc ô khi trời mưa.",
    "explanation": "Hành động che ô chung thể hiện tình bạn ấm áp và sự quan tâm của Mai dành cho Chi."
  },
  {
    "id": "G1_TV_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Cô giáo hướng dẫn cả lớp nặn con vật bằng đất sét. Nam nặn chú voi có cái vòi dài, còn Nga nặn chú rùa màu xanh rất ngộ nghĩnh.' Bạn Nga nặn con vật gì?",
    "options": [
      "Chú voi vòi dài",
      "Chú thỏ trắng",
      "Chú rùa màu xanh",
      "Chú cá vàng"
    ],
    "correctIndex": 2,
    "hint": "Chú ý phân biệt sản phẩm của bạn Nam và bạn Nga ở câu thứ hai.",
    "explanation": "Nam nặn chú voi, còn Nga nặn chú rùa màu xanh rất ngộ nghĩnh."
  },
  {
    "id": "G1_TV_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc đoạn văn: 'Khi đến lớp, Hoa luôn đặt cặp sách gọn trong ngăn bàn và giữ vở sạch chữ đẹp. Cuối năm, Hoa được cô tặng giấy khen.' Vì sao Hoa được tặng giấy khen?",
    "options": [
      "Vì Hoa có chiếc cặp sách màu đỏ",
      "Vì Hoa hay chạy nhanh nhất lớp",
      "Vì Hoa gọn gàng, giữ vở sạch chữ đẹp",
      "Vì nhà Hoa ở gần trường học"
    ],
    "correctIndex": 2,
    "hint": "Kết nối hành động ở câu đầu với kết quả ở câu sau.",
    "explanation": "Hoa được tặng giấy khen nhờ tính gọn gàng và ý thức giữ vở sạch, viết chữ đẹp."
  },
  {
    "id": "G1_TV_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc đoạn văn: 'Tiếng trống trường vang lên báo hiệu giờ vào lớp. Các bạn nhanh chóng xếp hàng ngay ngắn đi vào phòng học.' Tiếng trống báo hiệu điều gì?",
    "options": [
      "Báo hiệu giờ đi ngủ",
      "Báo hiệu giờ về nhà",
      "Báo hiệu giờ ăn trưa",
      "Báo hiệu giờ vào lớp"
    ],
    "correctIndex": 3,
    "hint": "Đọc phần cuối của câu đầu tiên.",
    "explanation": "Tiếng trống trường vang lên báo hiệu đã đến giờ vào lớp."
  },
  {
    "id": "G1_TV_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu đoạn văn ngắn về trường lớp và bạn bè",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Hùng bị ngã xước đầu gối khi chạy trên sân. Các bạn liền chạy lại đỡ Hùng dậy và đưa bạn xuống phòng y tế.' Đoạn văn nhắc nhở chúng ta điều gì về tình bạn?",
    "options": [
      "Chỉ chơi một mình ở góc lớp",
      "Biết giúp đỡ nhau khi bạn gặp khó khăn",
      "Không cần quan tâm khi bạn bị đau",
      "Chạy thật nhanh trên sân trường trơn"
    ],
    "correctIndex": 1,
    "hint": "Xem phản ứng của các bạn khi thấy Hùng bị ngã.",
    "explanation": "Đoạn văn ca ngợi tinh thần đoàn kết, biết giúp đỡ bạn khi bạn gặp chuyện không may."
  },
  {
    "id": "G1_TV_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Con mèo mà trèo cây cau / Hỏi thăm chú chuột đi đâu vắng nhà / Chú chuột đi chợ đường xa / Mua mắm mua muối giỗ cha chú mèo.' Chú chuột đi chợ để mua gì?",
    "options": [
      "Mua rau mua củ",
      "Mua mắm mua muối",
      "Mua bánh mua kẹo",
      "Mua cá mua thịt"
    ],
    "correctIndex": 1,
    "hint": "Đọc dòng cuối cùng của khổ thơ quen thuộc.",
    "explanation": "Khổ thơ viết rõ: 'Mua mắm mua muối giỗ cha chú mèo'."
  },
  {
    "id": "G1_TV_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Mặt trời lên tỏ sáng / Đánh thức bông hoa cười / Chim hót trên cành cao / Chào ngày mới vui tươi.' Ai đã đánh thức bông hoa cười?",
    "options": [
      "Cơn gió",
      "Mặt trời",
      "Đám mây",
      "Cơn mưa"
    ],
    "correctIndex": 1,
    "hint": "Nhìn hai dòng thơ đầu tiên.",
    "explanation": "Mặt trời lên tỏ sáng đã đánh thức bông hoa cười."
  },
  {
    "id": "G1_TV_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Bé yêu nhất là bà / Bà hay kể chuyện xưa / Giọng bà nghe ấm áp / Như nắng sớm ban trưa.' Giọng bà được so sánh với gì?",
    "options": [
      "Ánh đèn vàng",
      "Tiếng mưa rơi",
      "Tiếng suối chảy",
      "Nắng sớm ban trưa"
    ],
    "correctIndex": 3,
    "hint": "Tìm hình ảnh đứng sau chữ 'Như' ở dòng thơ cuối.",
    "explanation": "Nhà thơ so sánh giọng bà ấm áp 'như nắng sớm ban trưa'."
  },
  {
    "id": "G1_TV_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Đêm rằm trăng sáng tỏ / Chiếu xuống mặt ao xanh / Chú cá ngoi lên thở / Đớp ánh trăng long lanh.' Trong khổ thơ có những tiếng nào vần với nhau?",
    "options": [
      "tỏ - cá",
      "ao - đêm",
      "trăng - thở",
      "xanh - lanh"
    ],
    "correctIndex": 3,
    "hint": "So sánh hai tiếng nằm ở cuối dòng thứ hai và dòng thứ tư.",
    "explanation": "Hai tiếng 'xanh' và 'lanh' cùng có vần 'anh' nên bắt vần với nhau."
  },
  {
    "id": "G1_TV_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Hạt mưa rơi tí tách / Tưới mát lá xanh tươi / Cây vươn mình thật khỏe / Đón nắng về khắp nơi.' Nhờ có hạt mưa, cây cối trở nên thế nào?",
    "options": [
      "Không thể ra hoa",
      "Khô héo và rụng hết lá",
      "Tươi mát và vươn mình khỏe mạnh",
      "Ngủ im suốt cả mùa"
    ],
    "correctIndex": 2,
    "hint": "Đọc dòng thứ hai và dòng thứ ba của khổ thơ.",
    "explanation": "Nhờ hạt mưa tưới mát, lá xanh tươi và cây vươn mình khỏe mạnh."
  },
  {
    "id": "G1_TV_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc khổ thơ: 'Cái chổi nhỏ xinh xinh / Giúp mẹ quét sân nhà / Gió thổi lá rơi xuống / Lại sạch bóng ngay mà.' Khổ thơ nói về lợi ích của đồ vật nào?",
    "options": [
      "Cái quạt",
      "Cái bát",
      "Cái chổi",
      "Cái bàn"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cụm từ mở đầu khổ thơ.",
    "explanation": "Khổ thơ nhắc đến 'cái chổi' giúp mẹ quét sân nhà sạch bóng."
  },
  {
    "id": "G1_TV_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đọc khổ thơ: 'Lớp học em thật vui / Có cô và có bạn / Trang vở mở thơm mùi / Mùa thi thêm rạng rỡ.' Hai tiếng nào ở cuối dòng bắt vần với nhau?",
    "options": [
      "vui - mùi",
      "thơm - mùa",
      "bạn - rạng",
      "em - cô"
    ],
    "correctIndex": 0,
    "hint": "Nhìn tiếng cuối dòng 1 và tiếng cuối dòng 3.",
    "explanation": "Tiếng 'vui' và tiếng 'mùi' cùng có vần 'ui' tạo nhịp điệu cho khổ thơ."
  },
  {
    "id": "G1_TV_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc khổ thơ: 'Chú gà con lông vàng / Lon ton chạy theo mẹ / Mỏ xinh nhặt hạt thóc / Kêu chiếp chiếp thật vui.' Từ nào tả dáng đi đáng yêu của gà con?",
    "options": [
      "chiếp chiếp",
      "vàng",
      "nhặt",
      "lon ton"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ đứng trước động từ 'chạy' ở dòng thứ hai.",
    "explanation": "Từ 'lon ton' gợi tả bước chạy nhỏ nhắn, nhanh nhẩu của gà con theo mẹ."
  },
  {
    "id": "G1_TV_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc khổ thơ: 'Trưa hè ve kêu râm ran / Hoa phượng đỏ rực sân trường / Báo mùa nghỉ hè sắp đến / Tạm biệt thầy cô thân thương.' Khổ thơ gợi nhớ đến mùa nào trong năm?",
    "options": [
      "Mùa đông",
      "Mùa thu",
      "Mùa xuân",
      "Mùa hè"
    ],
    "correctIndex": 3,
    "hint": "Tìm từ nhắc đến mùa có tiếng ve và hoa phượng đỏ.",
    "explanation": "Hoa phượng đỏ và tiếng ve kêu là dấu hiệu đặc trưng của mùa hè."
  },
  {
    "id": "G1_TV_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc hiểu thơ ngắn 4 dòng cho thiếu nhi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc khổ thơ: 'Em yêu sao ngôi nhà / Có giàn hoa trước ngõ / Có tiếng cười của mẹ / Có vòng tay của cha.' Khổ thơ thể hiện tình cảm gì của em bé?",
    "options": [
      "Tình yêu thương ngôi nhà và gia đình",
      "Mong muốn được mua đồ chơi mới",
      "Sở thích trồng cây ăn quả",
      "Niềm vui khi đi du lịch xa"
    ],
    "correctIndex": 0,
    "hint": "Lắng nghe cảm xúc ấm áp xuyên suốt bốn dòng thơ.",
    "explanation": "Khổ thơ bày tỏ tình yêu sâu sắc của bé dành cho ngôi nhà, mẹ và cha."
  },
  {
    "id": "G1_TV_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền 's' hay 'x' vào chỗ trống để chỉ phương tiện giao thông: '...e đạp'.",
    "options": [
      "ch",
      "tr",
      "s",
      "x"
    ],
    "correctIndex": 3,
    "hint": "Từ chỉ phương tiện hai bánh có bàn đạp viết bằng âm x hay s?",
    "explanation": "Điền chữ 'x' để được từ đúng chính tả là 'xe đạp'."
  },
  {
    "id": "G1_TV_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền 'ch' hay 'tr' vào chỗ trống: 'bầu ...ời xanh'.",
    "options": [
      "s",
      "x",
      "tr",
      "ch"
    ],
    "correctIndex": 2,
    "hint": "Khoảng không gian cao rộng phía trên đầu ta có âm đầu là tr.",
    "explanation": "Điền âm đầu 'tr' để được từ 'bầu trời'."
  },
  {
    "id": "G1_TV_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền 'l' hay 'n' vào chỗ trống: 'cây ...úa vàng'.",
    "options": [
      "n",
      "r",
      "l",
      "d"
    ],
    "correctIndex": 2,
    "hint": "Cây cho hạt gạo ăn hằng ngày viết bằng chữ l hay n?",
    "explanation": "Từ đúng chính tả là 'cây lúa' (âm đầu l)."
  },
  {
    "id": "G1_TV_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn từ viết đúng chính tả khi nói về dòng nước nhỏ trên núi:",
    "options": [
      "con truối",
      "con suối",
      "con chuối",
      "con xuối"
    ],
    "correctIndex": 1,
    "hint": "Dòng nước mát chảy róc rách trong rừng viết với âm đầu s.",
    "explanation": "Từ viết đúng chính tả là 'con suối'."
  },
  {
    "id": "G1_TV_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn từ viết đúng chính tả khi nói về loài chim trắng hay đứng bên đồng ruộng:",
    "options": [
      "con cò sắng",
      "con cò xắng",
      "con cò chắng",
      "con cò trắng"
    ],
    "correctIndex": 3,
    "hint": "Màu sắc của bông tuyết, đám mây viết với âm đầu tr.",
    "explanation": "Từ viết đúng là 'trắng' (âm đầu tr)."
  },
  {
    "id": "G1_TV_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền 'd', 'gi' hay 'r' vào chỗ trống: '...òng sông quê em'.",
    "options": [
      "gi",
      "d",
      "s",
      "r"
    ],
    "correctIndex": 1,
    "hint": "Nơi có nước chảy dài qua làng quê viết bằng chữ d.",
    "explanation": "Từ đúng chính tả là 'dòng sông' (âm đầu d)."
  },
  {
    "id": "G1_TV_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cặp từ nào dưới đây viết đúng hoàn toàn chính tả s/x?",
    "options": [
      "chim xẻ - chia sẻ",
      "chim sẻ - chia xẻ",
      "chim sẻ - chia sẻ",
      "chim xẻ - chia xẻ"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cả loài chim nhỏ và hành động cùng nhau san sẻ đều dùng âm s.",
    "explanation": "Cả 'chim sẻ' và 'chia sẻ' đều viết bằng âm đầu 's'."
  },
  {
    "id": "G1_TV_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các từ sau, từ nào viết sai chính tả l/n?",
    "options": [
      "cái nón",
      "nọ hoa",
      "lọ hoa",
      "nồi cơm"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra từ dùng để cắm hoa trên bàn xem bắt đầu bằng l hay n.",
    "explanation": "Từ đúng phải là 'lọ hoa' (bắt đầu bằng âm l), không phải 'nọ hoa'."
  },
  {
    "id": "G1_TV_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điền 'gi' hay 'r' vào chỗ trống: 'cơn ...ó mát lành'.",
    "options": [
      "d",
      "gi",
      "r",
      "l"
    ],
    "correctIndex": 1,
    "hint": "Làn không khí thổi qua tán lá cây mát mẻ viết bằng âm đầu gi.",
    "explanation": "Điền âm đầu 'gi' để được từ 'cơn gió mát lành'."
  },
  {
    "id": "G1_TV_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt chính tả s/x, ch/tr, l/n, d/gi/r",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn cặp từ viết đúng chính tả ch/tr:",
    "options": [
      "trăm chỉ - cây tre",
      "chăm chỉ - cây che",
      "chăm chỉ - cây tre",
      "trăm chỉ - cây che"
    ],
    "correctIndex": 2,
    "hint": "Từ khen người siêng năng bắt đầu bằng ch; loài cây thân đốt làm đũa bắt đầu bằng tr.",
    "explanation": "Cặp từ đúng chính tả là 'chăm chỉ' và 'cây tre'."
  },
  {
    "id": "G1_TV_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chọn từ thích hợp điền vào chỗ trống: 'Trên cành cây, đàn chim đang hót ...'",
    "options": [
      "rì rào",
      "líu lo",
      "róc rách",
      "tí tách"
    ],
    "correctIndex": 1,
    "hint": "Từ nào mô tả âm thanh vui tai của chim hót?",
    "explanation": "Đàn chim hót 'líu lo'; 'tí tách' là tiếng mưa, 'róc rách' là tiếng suối, 'rì rào' là tiếng gió."
  },
  {
    "id": "G1_TV_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền từ chỉ con vật vào câu: 'Chú ... cần cù đi cày trên cánh đồng.'",
    "options": [
      "trâu",
      "mèo",
      "thỏ",
      "cá"
    ],
    "correctIndex": 0,
    "hint": "Con vật to khỏe giúp bác nông dân kéo cày trên ruộng.",
    "explanation": "Chú 'trâu' là người bạn quen thuộc giúp nhà nông cày ruộng."
  },
  {
    "id": "G1_TV_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chọn tiếng có vần 'ang' điền vào câu: 'Ánh nắng ... tươi chiếu khắp sân trường.'",
    "options": [
      "vần",
      "vàn",
      "vân",
      "vàng"
    ],
    "correctIndex": 3,
    "hint": "Màu sắc ấm áp của nắng buổi sáng.",
    "explanation": "Từ 'vàng' (chứa vần ang) làm câu văn đúng nghĩa và giàu hình ảnh."
  },
  {
    "id": "G1_TV_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn từ thích hợp điền vào chỗ trống: 'Trước khi ăn cơm, bé nhớ ... tay sạch sẽ.'",
    "options": [
      "rửa",
      "gấp",
      "xếp",
      "đọc"
    ],
    "correctIndex": 0,
    "hint": "Hoạt động làm sạch đôi tay bằng xà phòng và nước.",
    "explanation": "Rửa tay sạch sẽ trước khi ăn giúp phòng bệnh cho bé."
  },
  {
    "id": "G1_TV_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "application",
    "difficulty": "easy",
    "question": "Điền vần 'ươn' hay 'ương' vào câu: 'Bố cùng bé nhổ cỏ ngoài v... rau.'",
    "options": [
      "iên",
      "ươn",
      "uôn",
      "ương"
    ],
    "correctIndex": 1,
    "hint": "Nơi trồng rau quả quanh nhà viết với âm cuối n.",
    "explanation": "Điền vần 'ươn' kèm dấu huyền để được từ 'vườn rau'."
  },
  {
    "id": "G1_TV_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền từ còn thiếu vào câu tục ngữ quen thuộc: 'Có công mài sắt, có ngày nên ...'",
    "options": [
      "kính",
      "kiếm",
      "kìm",
      "kim"
    ],
    "correctIndex": 3,
    "hint": "Vật nhỏ dài bằng thép dùng để khâu vá quần áo.",
    "explanation": "Câu tục ngữ đúng là: 'Có công mài sắt, có ngày nên kim' (khuyên kiên trì học tập)."
  },
  {
    "id": "G1_TV_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chọn cặp từ điền đúng vào câu: 'Mùa ... cây đâm chồi nảy lộc, còn mùa ... trời trở lạnh.'",
    "options": [
      "đông - xuân",
      "xuân - đông",
      "hạ - thu",
      "thu - hạ"
    ],
    "correctIndex": 1,
    "hint": "Mùa nào hoa nở ấm áp và mùa nào có gió rét?",
    "explanation": "Mùa xuân cây cối nảy lộc, còn mùa đông thời tiết lạnh giá."
  },
  {
    "id": "G1_TV_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chọn từ chỉ đặc điểm điền vào câu: 'Nhờ chăm chỉ tập thể dục, bạn Minh ngày càng ...'",
    "options": [
      "khỏe mạnh",
      "nhỏ bé",
      "ốm yếu",
      "mệt mỏi"
    ],
    "correctIndex": 0,
    "hint": "Tập thể dục giúp cơ thể có lợi ích gì?",
    "explanation": "Chăm chỉ tập thể dục giúp cơ thể luôn 'khỏe mạnh'."
  },
  {
    "id": "G1_TV_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điền từ thích hợp vào câu: 'Em luôn giữ gìn sách vở ... và ngay ngắn.'",
    "options": [
      "rách nát",
      "sạch sẽ",
      "nhăn nheo",
      "lấm lem"
    ],
    "correctIndex": 1,
    "hint": "Học sinh ngoan sẽ bảo quản sách vở như thế nào?",
    "explanation": "Giữ sách vở 'sạch sẽ' và ngay ngắn là thói quen học tập tốt."
  },
  {
    "id": "G1_TV_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điền vần, điền từ còn thiếu trong câu văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền tiếng chứa vần 'ay' vào câu: 'Bé giúp mẹ quét sân rồi rửa ... thật sạch.'",
    "options": [
      "tày",
      "tây",
      "tay",
      "tai"
    ],
    "correctIndex": 2,
    "hint": "Bộ phận cầm chổi quét sân là đôi gì?",
    "explanation": "Điền tiếng 'tay' (chứa vần ay) để phân biệt với 'tai' dùng để nghe."
  },
  {
    "id": "G1_TV_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi kể về một việc làm tốt ở trường, câu văn nào phù hợp nhất?",
    "options": [
      "Em làm rơi hộp bút của bạn.",
      "Em quên không mang vở bài tập.",
      "Em nhặt rác bỏ vào thùng giúp sân trường sạch đẹp.",
      "Em hay nói chuyện riêng trong giờ học."
    ],
    "correctIndex": 2,
    "hint": "Tìm câu văn kể lại hành động bảo vệ môi trường lớp học.",
    "explanation": "Nhặt rác bỏ vào thùng là việc làm tốt giúp sân trường luôn sạch đẹp."
  },
  {
    "id": "G1_TV_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân ngày Quốc tế Phụ nữ 8/3, câu chúc nào gửi đến mẹ ý nghĩa nhất?",
    "options": [
      "Mẹ nấu cơm nhanh lên ạ.",
      "Chúc mẹ đi làm về muộn ạ.",
      "Hôm nay mẹ nhớ mua quà cho con nhé!",
      "Con chúc mẹ luôn khỏe mạnh, vui vẻ và hạnh phúc ạ!"
    ],
    "correctIndex": 3,
    "hint": "Chọn lời chúc thể hiện tình yêu thương và mong mẹ luôn vui khỏe.",
    "explanation": "Lời chúc gửi đến mẹ cần chân thành, lễ phép và tràn đầy tình cảm."
  },
  {
    "id": "G1_TV_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu muốn viết một lời nhắn ngắn để mẹ biết em sang nhà bạn học bài, câu nào rõ ràng nhất?",
    "options": [
      "Mẹ ơi, con sang nhà bạn Lan học bài. Chiều con về ạ!",
      "Con đi chơi đây.",
      "Tìm con ở ngoài đường nhé.",
      "Lát nữa con về."
    ],
    "correctIndex": 0,
    "hint": "Lời nhắn tốt cần nói rõ đi đâu, làm gì và khi nào về.",
    "explanation": "Lời nhắn rõ ràng giúp mẹ yên tâm và biết em đang ở đâu."
  },
  {
    "id": "G1_TV_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu chúc nào phù hợp nhất khi viết thiệp tặng cô giáo ngày 20/11?",
    "options": [
      "Chúc bạn học giỏi và chơi vui nhé!",
      "Em chúc cô luôn mạnh khỏe và mãi là cô giáo tuyệt vời của chúng em ạ!",
      "Hôm nay trời đẹp quá cô nhỉ.",
      "Chúc cô năm mới nhiều tiền lì xì ạ!"
    ],
    "correctIndex": 1,
    "hint": "Chọn câu chúc dành riêng cho ngày Nhà giáo Việt Nam.",
    "explanation": "Lời chúc mạnh khỏe và lời tri ân chân thành rất phù hợp để gửi tặng cô giáo ngày 20/11."
  },
  {
    "id": "G1_TV_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "application",
    "difficulty": "easy",
    "question": "Bé vừa phụ bà nhặt rau và rót nước mời ông. Câu kể nào đúng và hay?",
    "options": [
      "Cái rổ rau đặt ở trên bàn bếp.",
      "Ông bà ngồi uống nước xem tivi.",
      "Hôm nay em đã phụ bà nhặt rau và rót nước mời ông.",
      "Em thích ăn rau luộc chấm muối."
    ],
    "correctIndex": 2,
    "hint": "Tìm câu kể lại đúng hai việc làm tốt mà bé vừa làm.",
    "explanation": "Câu văn nêu rõ cả hai việc làm tốt là phụ bà nhặt rau và rót nước mời ông."
  },
  {
    "id": "G1_TV_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Sinh nhật bạn thân, em muốn viết một câu chúc thật vui. Em chọn câu nào?",
    "options": [
      "Hôm nay là ngày thứ mấy thế bạn?",
      "Chúc mừng sinh nhật bạn! Chúc bạn luôn khỏe, vui và học giỏi nhé!",
      "Sinh nhật bạn sao không mời cả lớp?",
      "Bạn nhớ chia bánh cho mình nhiều nhé."
    ],
    "correctIndex": 1,
    "hint": "Chọn lời chúc sinh nhật thân thiện và ấm áp dành cho bạn.",
    "explanation": "Lời chúc sức khỏe, niềm vui và học giỏi là món quà tinh thần ý nghĩa cho bạn thân."
  },
  {
    "id": "G1_TV_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi thấy bạn nhỏ bị ngã trên sân, hành động và lời nói nào tốt nhất?",
    "options": [
      "Chạy lại đỡ bạn dậy và hỏi: 'Bạn có đau lắm không?'",
      "Nói: 'Tại bạn không chịu nhìn đường đấy!'",
      "Đứng cười thật to rồi chạy đi",
      "Làm ngơ đi qua như không thấy"
    ],
    "correctIndex": 0,
    "hint": "Chọn cách cư xử nhân ái và quan tâm đến bạn.",
    "explanation": "Đỡ bạn dậy và hỏi thăm là việc làm tốt đẹp thể hiện lòng nhân ái."
  },
  {
    "id": "G1_TV_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhân dịp năm mới, câu chúc nào dành cho ông bà phù hợp nhất?",
    "options": [
      "Cháu chúc ông bà sống lâu trăm tuổi và luôn mạnh khỏe ạ!",
      "Cháu chúc ông bà học thật giỏi ạ!",
      "Cháu chúc ông bà được cô giáo khen ạ!",
      "Ông bà ơi nhanh cho cháu lì xì đi!"
    ],
    "correctIndex": 0,
    "hint": "Chọn lời chúc sức khỏe, trường thọ dành riêng cho ông bà.",
    "explanation": "Câu chúc 'sống lâu trăm tuổi và luôn mạnh khỏe' rất đúng khi gửi đến ông bà."
  },
  {
    "id": "G1_TV_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi viết một lời nhắn hoặc câu chúc ngắn, cuối câu chúc vui tươi ta có thể đặt dấu gì?",
    "options": [
      "Dấu gạch ngang (-)",
      "Dấu phẩy (,)",
      "Dấu hỏi chấm (?)",
      "Dấu chấm than (!) hoặc dấu chấm (.)"
    ],
    "correctIndex": 3,
    "hint": "Câu chúc thể hiện tình cảm vui vẻ, ấm áp nên không phải câu hỏi.",
    "explanation": "Cuối câu chúc ta thường đặt dấu chấm than (!) để tăng cảm xúc hoặc dấu chấm (.)."
  },
  {
    "id": "G1_TV_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tập kể việc làm tốt và viết câu chúc, lời nhắn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đâu là cách mở đầu lịch sự và tình cảm cho một tấm thiệp gửi mẹ?",
    "options": [
      "Ê mẹ ơi,",
      "Gửi bà mẹ của tôi,",
      "Này người nấu cơm ơi,",
      "Mẹ kính yêu của con,"
    ],
    "correctIndex": 3,
    "hint": "Chọn cách gọi trân trọng, yêu thương nhất dành cho mẹ.",
    "explanation": "Cách xưng hô 'Mẹ kính yêu của con,' vừa lễ phép vừa chan chứa tình cảm."
  },
  {
    "id": "G1_TV_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiếng Việt có tất cả bao nhiêu thanh điệu (kể cả thanh ngang không dấu)?",
    "options": [
      "7 thanh điệu",
      "4 thanh điệu",
      "5 thanh điệu",
      "6 thanh điệu"
    ],
    "correctIndex": 3,
    "hint": "Đếm thanh ngang cùng sắc, huyền, hỏi, ngã, nặng.",
    "explanation": "Tiếng Việt có 6 thanh điệu: ngang, sắc, huyền, hỏi, ngã, nặng."
  },
  {
    "id": "G1_TV_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc chính tả lớp 1, nhóm chữ nào chỉ đứng trước nguyên âm e, ê, i?",
    "options": [
      "d, gi, r",
      "s, x, tr",
      "c, g, ng",
      "k, gh, ngh"
    ],
    "correctIndex": 3,
    "hint": "Đây là quy tắc chính tả quan trọng nhất của chương trình Tiếng Việt lớp 1.",
    "explanation": "Các chữ k, gh và ngh luôn đứng trước các nguyên âm e, ê, i."
  },
  {
    "id": "G1_TV_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ nào dưới đây chỉ bộ phận của cây cối?",
    "options": [
      "chiếc thước",
      "cô giáo",
      "rễ cây",
      "đôi cánh"
    ],
    "correctIndex": 2,
    "hint": "Tìm phần cây nằm sâu dưới lòng đất để hút nước.",
    "explanation": "Rễ cây là bộ phận của cây giúp giữ cây đứng vững và hút nước nuôi cây."
  },
  {
    "id": "G1_TV_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Nhóm từ nào dưới đây tuân thủ đúng quy tắc chính tả k, gh và ngh?",
    "options": [
      "nghỉ hè, cái ghế, kéo co",
      "nghỉ hè, cái ghế, céo co",
      "ngỉ hè, cái ghế, kéo co",
      "nghỉ hè, cái gế, kéo co"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra quy tắc ngh+i, gh+ê, k+e trong cả ba từ.",
    "explanation": "Cả ba từ 'nghỉ hè, cái ghế, kéo co' đều tuân thủ chính xác quy tắc chính tả."
  },
  {
    "id": "G1_TV_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Chọn cặp từ trái nghĩa đúng:",
    "options": [
      "vui - hớn hở",
      "đỏ - hồng",
      "nóng - lạnh",
      "sạch - thơm"
    ],
    "correctIndex": 2,
    "hint": "Tìm hai từ có ý nghĩa đối lập hoàn toàn với nhau.",
    "explanation": "Từ 'nóng' và 'lạnh' là cặp từ trái nghĩa."
  },
  {
    "id": "G1_TV_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Sắp xếp các từ 'lớp / em / lên / hai / sắp / được' thành câu đúng:",
    "options": [
      "Sắp em được lên hai lớp.",
      "Lớp hai em sắp được lên.",
      "Được lên lớp hai sắp em.",
      "Em sắp được lên lớp hai."
    ],
    "correctIndex": 3,
    "hint": "Đặt từ chỉ người 'Em' lên đầu câu để diễn đạt tự nhiên nhất.",
    "explanation": "Câu xếp đúng là: 'Em sắp được lên lớp hai.'"
  },
  {
    "id": "G1_TV_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đọc đoạn văn: 'Năm học lớp 1 đã sắp khép lại. Em biết đọc trôi chảy, viết chữ nắn nót và có thêm nhiều người bạn tốt.' Em đã làm được những gì sau năm học lớp 1?",
    "options": [
      "Biết xây ngôi nhà cao tầng",
      "Biết đọc, viết nắn nót và có nhiều bạn tốt",
      "Biết bay trên bầu trời",
      "Biết lái xe ô tô đi học"
    ],
    "correctIndex": 1,
    "hint": "Tóm tắt trực tiếp ý ở câu thứ hai của đoạn văn.",
    "explanation": "Sau năm học lớp 1, em đã biết đọc trôi chảy, viết nắn nót và kết thân với nhiều bạn tốt."
  },
  {
    "id": "G1_TV_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nào dưới đây viết đúng cả chính tả, chữ hoa đầu câu và dấu câu?",
    "options": [
      "Chúng em rất tự hào khi sắp lên lớp 2.",
      "Bố mẹ luôn nhắc em chăm học mỗi ngày?",
      "Chúng em rất tự hào khi sắp nên lớp 2.",
      "mùa hè đến hoa phượng nở đỏ sân trường."
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra viết hoa đầu câu, âm đầu 'l' trong 'lên' và dấu chấm cuối câu kể.",
    "explanation": "Câu 'Chúng em rất tự hào khi sắp lên lớp 2.' viết đúng về mọi mặt."
  },
  {
    "id": "G1_TV_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi sắp bước sang kỳ nghỉ hè, em nên nói câu nào tạm biệt thầy cô?",
    "options": [
      "Con đi chơi luôn đây cô.",
      "Tạm biệt nhé, hết học rồi!",
      "Em chúc cô nghỉ hè vui vẻ và khỏe mạnh ạ!",
      "Năm sau đừng giao bài tập nhé!"
    ],
    "correctIndex": 2,
    "hint": "Chọn lời tạm biệt lễ phép và giàu tình cảm dành cho thầy cô.",
    "explanation": "Nói lời chúc cô nghỉ hè vui khỏe thể hiện sự kính trọng và biết ơn."
  },
  {
    "id": "G1_TV_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm Tiếng Việt lớp 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong từ 'Tiếng Việt', hai tiếng lần lượt chứa những vần nào?",
    "options": [
      "uông và iêt",
      "iêng và yên",
      "iêng và iêt",
      "iên và iêt"
    ],
    "correctIndex": 2,
    "hint": "Tách âm đầu 'T' khỏi 'Tiếng' và âm đầu 'V' khỏi 'Việt'.",
    "explanation": "Tiếng 'Tiếng' chứa vần iêng; tiếng 'Việt' chứa vần iêt."
  }
];

export const getQuestionsByWeekTV1 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_TV1.filter(q => q.week === num);
};

export const getFilteredQuestionsTV1 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_TV1];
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
