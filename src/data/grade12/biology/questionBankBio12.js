// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH SINH HỌC 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_BIO12 = [
  {
    "id": 1,
    "title": "Chặng 1: Di Truyền Phân Tử & Đột Biến Gen",
    "range": "Tuần 1 - Tuần 9",
    "desc": "DNA, RNA, nhân đôi, phiên mã, dịch mã, Operon Lac",
    "icon": "BookOpen",
    "color": "from-green-600 to-emerald-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Quy Luật Di Truyền & Phả Hệ",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Men-đen, tương tác gen, hoán vị gen, di truyền giới tính",
    "icon": "Compass",
    "color": "from-teal-600 to-cyan-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Di Truyền Quần Thể & Tiến Hóa",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Hardy-Weinberg, CLTN, hình thành loài mới",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Sinh Thái Học & Luyện Đề Tốt Nghiệp 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Quần xã, hệ sinh thái, chuỗi thức ăn và luyện đề",
    "icon": "GraduationCap",
    "color": "from-purple-600 to-pink-600"
  }
];

export const TOPIC_CATEGORIES_BIO12 = [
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
    "name": "Đề Thi Tốt Nghiệp THPT",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_BIO12 = {
  "1": {
    "title": "Gene & mã di truyền",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu trúc gene, DNA, mã di truyền và các tính chất của mã di truyền"
  },
  "2": {
    "title": "Nhân đôi DNA",
    "stageId": 1,
    "category": "application",
    "desc": "Cơ chế nhân đôi DNA, enzyme tham gia và bài tập số lượng nucleotide, số mạch"
  },
  "3": {
    "title": "Phiên mã",
    "stageId": 1,
    "category": "theory",
    "desc": "Cơ chế phiên mã, các loại RNA và tính số ribonucleotide từ gene"
  },
  "4": {
    "title": "Dịch mã & protein",
    "stageId": 1,
    "category": "application",
    "desc": "Cơ chế dịch mã, ribosome, polysome và bài tập số amino acid"
  },
  "5": {
    "title": "Điều hòa biểu hiện gene & operon Lac",
    "stageId": 1,
    "category": "theory",
    "desc": "Operon Lac ở E. coli, vai trò protein ức chế, lactose và các đột biến operon"
  },
  "6": {
    "title": "Đột biến gene",
    "stageId": 1,
    "category": "application",
    "desc": "Các dạng đột biến điểm, hậu quả lên chuỗi polypeptide và số liên kết hydrogen"
  },
  "7": {
    "title": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu trúc NST và các dạng mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn"
  },
  "8": {
    "title": "Đột biến số lượng NST",
    "stageId": 1,
    "category": "application",
    "desc": "Lệch bội, đa bội, thể tam bội, tứ bội và bài tập số NST"
  },
  "9": {
    "title": "Ôn tập Chặng 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Ôn tập tổng hợp di truyền phân tử, điều hòa gene và đột biến"
  },
  "10": {
    "title": "Quy luật phân li của Mendel",
    "stageId": 2,
    "category": "theory",
    "desc": "Lai một cặp tính trạng, tỉ lệ 3:1, phép lai phân tích và xác suất"
  },
  "11": {
    "title": "Quy luật phân li độc lập",
    "stageId": 2,
    "category": "application",
    "desc": "Lai hai cặp tính trạng, tỉ lệ 9:3:3:1 và tính xác suất nhiều cặp gene"
  },
  "12": {
    "title": "Tương tác gene & gene đa hiệu",
    "stageId": 2,
    "category": "application",
    "desc": "Tương tác bổ sung, át chế, cộng gộp và các tỉ lệ biến dạng 9:7, 9:6:1, 12:3:1, 15:1"
  },
  "13": {
    "title": "Liên kết gene hoàn toàn",
    "stageId": 2,
    "category": "application",
    "desc": "Các gene cùng nằm trên một NST, tỉ lệ kiểu hình khi liên kết hoàn toàn"
  },
  "14": {
    "title": "Hoán vị gene",
    "stageId": 2,
    "category": "advanced",
    "desc": "Tần số hoán vị, giao tử liên kết và hoán vị, bài tập tính tỉ lệ kiểu hình"
  },
  "15": {
    "title": "Di truyền liên kết với giới tính",
    "stageId": 2,
    "category": "application",
    "desc": "Gene trên NST X, NST Y, kiểu xác định giới tính XX/XY, XX/XO, ZZ/ZW"
  },
  "16": {
    "title": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "stageId": 2,
    "category": "theory",
    "desc": "Di truyền theo dòng mẹ, thường biến, mức phản ứng và sự tương tác kiểu gene - môi trường"
  },
  "17": {
    "title": "Phả hệ",
    "stageId": 2,
    "category": "advanced",
    "desc": "Xác định quy luật di truyền qua sơ đồ phả hệ và tính xác suất sinh con"
  },
  "18": {
    "title": "Ôn tập Chặng 2",
    "stageId": 2,
    "category": "exam",
    "desc": "Ôn tập tổng hợp các quy luật di truyền, hoán vị gene, liên kết giới tính và phả hệ"
  },
  "19": {
    "title": "Cấu trúc di truyền của quần thể",
    "stageId": 3,
    "category": "application",
    "desc": "Tần số alen, tần số kiểu gene, quần thể tự thụ phấn và giao phối gần"
  },
  "20": {
    "title": "Định luật Hardy-Weinberg",
    "stageId": 3,
    "category": "advanced",
    "desc": "Điều kiện cân bằng, tính tần số alen, quần thể cân bằng và liên kết giới tính"
  },
  "21": {
    "title": "Ứng dụng di truyền trong chọn giống",
    "stageId": 3,
    "category": "theory",
    "desc": "Chọn giống bằng gây đột biến, lai hữu tính, ưu thế lai, nuôi cấy mô và công nghệ gene"
  },
  "22": {
    "title": "Di truyền y học & bệnh di truyền ở người",
    "stageId": 3,
    "category": "application",
    "desc": "Bệnh di truyền do gene, do NST, tư vấn di truyền, liệu pháp gene"
  },
  "23": {
    "title": "Bằng chứng tiến hóa",
    "stageId": 3,
    "category": "theory",
    "desc": "Bằng chứng giải phẫu so sánh, phôi sinh học, địa lí, tế bào học và sinh học phân tử"
  },
  "24": {
    "title": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "stageId": 3,
    "category": "theory",
    "desc": "Quan điểm của Lamarck, Darwin, thuyết tiến hóa tổng hợp; đột biến, di - nhập gene, phiêu bạt"
  },
  "25": {
    "title": "Chọn lọc tự nhiên",
    "stageId": 3,
    "category": "advanced",
    "desc": "CLTN tác động lên kiểu hình, thay đổi tần số alen và bài tập hệ số chọn lọc"
  },
  "26": {
    "title": "Loài & hình thành loài mới",
    "stageId": 3,
    "category": "theory",
    "desc": "Khái niệm loài, cách li, hình thành loài khác khu vực, cùng khu vực, bằng đa bội"
  },
  "27": {
    "title": "Ôn tập Chặng 3",
    "stageId": 3,
    "category": "exam",
    "desc": "Ôn tập tổng hợp di truyền quần thể, ứng dụng di truyền, di truyền y học và tiến hóa"
  },
  "28": {
    "title": "Môi trường & nhân tố sinh thái",
    "stageId": 4,
    "category": "theory",
    "desc": "Nhân tố vô sinh, hữu sinh, giới hạn sinh thái, ổ sinh thái và nơi ở"
  },
  "29": {
    "title": "Quần thể sinh vật",
    "stageId": 4,
    "category": "application",
    "desc": "Mật độ, kiểu phân bố, cấu trúc tuổi, tăng trưởng quần thể và bài tập kích thước quần thể"
  },
  "30": {
    "title": "Quần xã sinh vật",
    "stageId": 4,
    "category": "theory",
    "desc": "Các mối quan hệ sinh thái, độ đa dạng, loài ưu thế, loài chủ chốt và diễn thế"
  },
  "31": {
    "title": "Hệ sinh thái & chuỗi thức ăn",
    "stageId": 4,
    "category": "application",
    "desc": "Cấu trúc hệ sinh thái, chuỗi và lưới thức ăn, bậc dinh dưỡng, tháp sinh thái"
  },
  "32": {
    "title": "Dòng năng lượng & chu trình sinh địa hóa",
    "stageId": 4,
    "category": "advanced",
    "desc": "Hiệu suất sinh thái, bài tập năng lượng, chu trình carbon, nitrogen, nước"
  },
  "33": {
    "title": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "stageId": 4,
    "category": "theory",
    "desc": "Diễn thế sinh thái, suy giảm đa dạng sinh học, biến đổi khí hậu, bảo tồn"
  },
  "34": {
    "title": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện tổng hợp mức nhận biết - thông hiểu - vận dụng theo cấu trúc đề THPT"
  },
  "35": {
    "title": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện tổng hợp mức vận dụng - vận dụng cao theo cấu trúc đề THPT"
  }
};

export const QUESTION_BANK_BIO12 = [
  {
    "id": "B12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Khái niệm mã di truyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mã di truyền trên mRNA được đọc theo quy ước nào sau đây?",
    "options": [
      "Cứ 2 nucleotide liên tiếp mã hóa cho một amino acid",
      "Cứ 3 nucleotide liên tiếp (một codon) mã hóa cho một amino acid hoặc tín hiệu kết thúc",
      "Mỗi nucleotide mã hóa trực tiếp cho một amino acid",
      "Cứ 4 nucleotide liên tiếp mã hóa cho một amino acid"
    ],
    "correctIndex": 1,
    "hint": "Có 4 loại nucleotide nhưng có tới 20 loại amino acid, cần xét xem tổ hợp mấy nucleotide đủ để mã hóa.",
    "explanation": "Mã di truyền là mã bộ ba: cứ 3 nucleotide liên tiếp trên mRNA tạo thành một codon. Vì chỉ có 4 loại nucleotide, nếu dùng 1 nucleotide sẽ có 4 tổ hợp, dùng 2 nucleotide có 4² = 16 tổ hợp, đều không đủ mã hóa 20 amino acid; dùng 3 nucleotide có 4³ = 64 tổ hợp, đủ và còn dư. Vì vậy các ý \"1 nucleotide\" và \"2 nucleotide mã hóa một amino acid\" đều sai, còn ý \"4 nucleotide\" không phải quy ước của tế bào."
  },
  {
    "id": "B12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số bộ ba mã hóa amino acid",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong 64 bộ ba của mã di truyền, có bao nhiêu bộ ba mã hóa cho các amino acid?",
    "options": [
      "62",
      "64",
      "61",
      "60"
    ],
    "correctIndex": 2,
    "hint": "Trong 64 bộ ba có một số bộ ba chỉ làm tín hiệu kết thúc dịch mã (UAA, UAG, UGA).",
    "explanation": "Có 4³ = 64 bộ ba. Trong đó có 3 bộ ba kết thúc là UAA, UAG, UGA không mã hóa amino acid. Vậy số bộ ba mã hóa amino acid là 64 − 3 = 61. Con số 64 là sai vì tính cả bộ ba kết thúc. Con số 60 hay 62 thường do nhớ nhầm số bộ ba kết thúc hoặc trừ thêm bộ ba mở đầu AUG (AUG vừa là bộ ba mở đầu vừa mã hóa methionine nên vẫn thuộc 61 bộ ba)."
  },
  {
    "id": "B12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Bộ ba mở đầu AUG",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba mở đầu AUG trên mRNA của sinh vật nhân thực mã hóa amino acid nào?",
    "options": [
      "Methionine",
      "Valine",
      "Formylmethionine",
      "Tryptophan"
    ],
    "correctIndex": 0,
    "hint": "Amino acid mở đầu chuỗi polypeptide ở sinh vật nhân thực chưa được biến đổi thành dạng có gốc formyl.",
    "explanation": "AUG là bộ ba mở đầu, ở sinh vật nhân thực mã hóa methionine (Met). Ở sinh vật nhân sơ, AUG mã hóa formylmethionine (fMet), đây là chỗ học sinh hay nhầm. Valine được mã hóa bởi GUU, GUC, GUA, GUG; tryptophan chỉ do UGG mã hóa. Mẹo nhớ: AUG vừa là tín hiệu khởi đầu dịch mã, vừa mã hóa methionine, nên amino acid đầu tiên của chuỗi mới tổng hợp ở nhân thực là Met."
  },
  {
    "id": "B12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số nucleotide từ chiều dài gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có chiều dài 408 nm. Tổng số nucleotide của gene là bao nhiêu?",
    "options": [
      "2400",
      "1200",
      "1360",
      "4080"
    ],
    "correctIndex": 0,
    "hint": "Chiều dài gene tính trên một mạch: L = (N/2) × 3,4 Å; nhớ đổi nm sang Å (1 nm = 10 Å).",
    "explanation": "Bước 1: đổi 408 nm = 4080 Å. Bước 2: công thức N = 2L/3,4 nên N = 2 × 4080 / 3,4 = 2400 nucleotide. Phương án 1200 là số nucleotide trên một mạch (quên nhân 2). Phương án 4080 là nhầm giữa đơn vị Å và số nucleotide. Phương án 1360 xuất hiện khi dùng 408/3 hoặc nhầm hệ số, không có cơ sở công thức."
  },
  {
    "id": "B12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số liên kết hydrogen",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có 1800 nucleotide, trong đó loại A chiếm 30% tổng số nucleotide. Tổng số liên kết hydrogen của gene là bao nhiêu?",
    "options": [
      "3240",
      "1800",
      "2160",
      "2340"
    ],
    "correctIndex": 2,
    "hint": "Tính A, rồi G theo nguyên tắc A + G = N/2, sau đó dùng H = 2A + 3G.",
    "explanation": "A = T = 30% × 1800 = 540. Vì A + G = N/2 = 900 nên G = X = 900 − 540 = 360. Số liên kết hydrogen H = 2A + 3G = 2 × 540 + 3 × 360 = 1080 + 1080 = 2160. Phương án 2340 do áp dụng 3 liên kết cho A và 2 liên kết cho G (3 × 540 + 2 × 360), tức đảo ngược số liên kết của cặp A-T và G-X; phương án 1800 chính là số nucleotide; phương án 3240 do nhầm G cũng bằng 540 rồi tính 3 liên kết cho mọi cặp. Mẹo: A-T có 2 liên kết, G-X có 3 liên kết."
  },
  {
    "id": "B12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Khối lượng phân tử gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có 3000 nucleotide. Biết khối lượng trung bình của một nucleotide là 300 đvC, khối lượng phân tử của gene là bao nhiêu?",
    "options": [
      "900000 đvC",
      "300000 đvC",
      "450000 đvC",
      "9000000 đvC"
    ],
    "correctIndex": 0,
    "hint": "M = N × 300 đvC, N là tổng số nucleotide cả hai mạch.",
    "explanation": "Gene gồm hai mạch với tổng 3000 nucleotide, nên M = 3000 × 300 = 900000 đvC. Phương án 450000 đvC là khối lượng của một mạch (1500 nucleotide). Phương án 300000 đvC do nhầm N = 1000. Phương án 9000000 đvC do sai bậc 10 khi nhân. Luôn dùng tổng số nucleotide của cả hai mạch khi tính khối lượng phân tử DNA."
  },
  {
    "id": "B12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính phổ biến của mã di truyền",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hầu hết các loài sinh vật đều dùng chung một bộ mã di truyền. Điều này chứng tỏ điều gì?",
    "options": [
      "Các loài sinh vật có nguồn gốc chung",
      "Mọi loài đều có cùng số lượng gene",
      "Các loài đều có cùng bộ nhiễm sắc thể",
      "Mọi gene trong sinh giới đều có trình tự giống nhau"
    ],
    "correctIndex": 0,
    "hint": "Tính phổ biến của mã di truyền là bằng chứng sinh học phân tử ủng hộ một giả thuyết về nguồn gốc sinh giới.",
    "explanation": "Tính phổ biến của mã di truyền (cùng một codon mã hóa cùng một amino acid ở hầu hết các loài, từ vi khuẩn đến người) là một bằng chứng sinh học phân tử cho thấy các loài đều tiến hóa từ một tổ tiên chung. Các phương án còn lại sai: dùng chung bộ mã không có nghĩa là mọi loài có cùng số gene, cùng trình tự gene hay cùng bộ NST; chính trình tự gene khác nhau mới tạo nên sự đa dạng loài."
  },
  {
    "id": "B12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chiều dài gene từ liên kết hydrogen",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gene có tổng số 3900 liên kết hydrogen và có 900 nucleotide loại G. Chiều dài của gene là bao nhiêu?",
    "options": [
      "4080 Å",
      "3060 Å",
      "10200 Å",
      "5100 Å"
    ],
    "correctIndex": 3,
    "hint": "Từ H = 2A + 3G tìm A, suy ra N = 2(A + G), rồi L = (N/2) × 3,4 Å.",
    "explanation": "Bước 1: H = 2A + 3G ⇒ 3900 = 2A + 3 × 900 ⇒ 2A = 1200 ⇒ A = 600. Bước 2: N = 2(A + G) = 2 × (600 + 900) = 3000 nucleotide. Bước 3: L = (N/2) × 3,4 = 1500 × 3,4 = 5100 Å. Phương án 10200 Å do nhân 3,4 với N thay vì N/2. Phương án 4080 Å ứng với N = 2400 và 3060 Å ứng với N = 1800, đều là kết quả của sai sót khi tìm A."
  },
  {
    "id": "B12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Liên kết phosphodiester trong gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene có tổng 3000 nucleotide. Tổng số liên kết phosphodiester nối giữa các nucleotide kế tiếp trên cùng một mạch (của cả hai mạch) là bao nhiêu?",
    "options": [
      "2999",
      "3000",
      "5998",
      "2998"
    ],
    "correctIndex": 3,
    "hint": "Mỗi mạch có N/2 nucleotide thì có (N/2 − 1) liên kết nối giữa các nucleotide liền kề.",
    "explanation": "Mỗi mạch gồm 3000/2 = 1500 nucleotide nên có 1500 − 1 = 1499 liên kết phosphodiester nối các nucleotide liền kề. Hai mạch có 2 × 1499 = 2998 liên kết, tức N − 2. Phương án 3000 hoặc 2999 là do không trừ đủ số đầu mạch. Phương án 5998 = 2N − 2 là số liên kết hóa trị giữa đường và phosphate (gồm cả liên kết đường - phosphate trong từng nucleotide), không phải câu hỏi này."
  },
  {
    "id": "B12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số bộ ba từ hỗn hợp nucleotide",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng hợp nhân tạo một mRNA chỉ từ hỗn hợp ba loại ribonucleotide A, U và G. Số loại bộ ba tối đa trên mRNA này có khả năng mã hóa amino acid là bao nhiêu?",
    "options": [
      "27",
      "64",
      "24",
      "21"
    ],
    "correctIndex": 2,
    "hint": "Số bộ ba tạo từ 3 loại nucleotide là 3³; sau đó loại các bộ ba kết thúc chỉ gồm A, U, G.",
    "explanation": "Từ 3 loại nucleotide có 3³ = 27 loại bộ ba. Cả ba bộ ba kết thúc UAA, UAG, UGA đều chỉ gồm A, U, G nên cùng nằm trong 27 bộ ba này. Các bộ ba mã hóa amino acid là 27 − 3 = 24. Phương án 27 quên loại bộ ba kết thúc, phương án 64 là tổng toàn bộ mã di truyền khi dùng đủ 4 loại nucleotide, phương án 21 do trừ thừa."
  },
  {
    "id": "B12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên tắc nhân đôi DNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình nhân đôi DNA diễn ra theo những nguyên tắc nào?",
    "options": [
      "Nguyên tắc bổ sung và nguyên tắc bán bảo toàn",
      "Nguyên tắc bổ sung và nguyên tắc bảo toàn",
      "Chỉ theo nguyên tắc bổ sung",
      "Nguyên tắc bảo toàn và nguyên tắc khuôn mẫu"
    ],
    "correctIndex": 0,
    "hint": "Mỗi DNA con gồm một mạch cũ của DNA mẹ và một mạch mới tổng hợp.",
    "explanation": "Nhân đôi DNA tuân theo nguyên tắc bổ sung (A liên kết T bằng 2 liên kết hydrogen, G liên kết X bằng 3 liên kết hydrogen) và nguyên tắc bán bảo toàn (mỗi DNA con có một mạch của DNA mẹ, một mạch mới). Thí nghiệm của Meselson và Stahl đã chứng minh cơ chế bán bảo toàn, không phải bảo toàn (DNA mẹ giữ nguyên cả hai mạch). Các phương án còn lại thiếu hoặc sai một trong hai nguyên tắc."
  },
  {
    "id": "B12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Enzyme trong nhân đôi DNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Enzyme nào có chức năng chính là lắp ráp các nucleotide tự do vào mạch DNA mới đang tổng hợp?",
    "options": [
      "Helicase",
      "Ligase",
      "RNA polymerase",
      "DNA polymerase"
    ],
    "correctIndex": 3,
    "hint": "Enzyme này nối nucleotide vào đầu 3'-OH của mạch đang kéo dài.",
    "explanation": "DNA polymerase gắn các nucleotide tự do vào đầu 3'-OH, kéo dài mạch mới theo chiều 5' → 3' theo nguyên tắc bổ sung với mạch khuôn. Helicase chỉ tháo xoắn, phá liên kết hydrogen giữa hai mạch. Ligase nối các đoạn Okazaki trên mạch gián đoạn. RNA polymerase tổng hợp RNA trong phiên mã (ở nhân đôi DNA thì primase, một dạng RNA polymerase đặc biệt, tạo đoạn mồi RNA)."
  },
  {
    "id": "B12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều tổng hợp mạch mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong nhân đôi DNA, mạch mới được tổng hợp liên tục là mạch có chiều tổng hợp như thế nào so với hướng mở của chạc chữ Y?",
    "options": [
      "Chiều 5' → 3' ngược với hướng tháo xoắn",
      "Chiều 3' → 5' ngược hướng tháo xoắn",
      "Chiều 5' → 3' cùng hướng với chiều tháo xoắn của chạc chữ Y",
      "Chiều 3' → 5' cùng hướng với chiều tháo xoắn"
    ],
    "correctIndex": 2,
    "hint": "DNA polymerase chỉ kéo dài mạch theo chiều 5' → 3'.",
    "explanation": "DNA polymerase chỉ tổng hợp mạch mới theo chiều 5' → 3'. Mạch khuôn có chiều 3' → 5' (tính từ chạc ba) cho phép tổng hợp mạch mới liên tục theo chiều cùng với hướng tháo xoắn. Mạch khuôn còn lại (5' → 3') buộc mạch mới tổng hợp ngược hướng tháo xoắn, thành từng đoạn ngắn (đoạn Okazaki) rồi được ligase nối lại. Không có enzyme nào tổng hợp mạch mới theo chiều 3' → 5'."
  },
  {
    "id": "B12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Số DNA con sau nhiều lần nhân đôi",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phân tử DNA nhân đôi liên tiếp 4 lần. Số phân tử DNA con được tạo ra là bao nhiêu?",
    "options": [
      "32",
      "16",
      "8",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Sau k lần nhân đôi, một DNA tạo ra 2^k DNA con.",
    "explanation": "Số DNA con = 2^k = 2⁴ = 16. Phương án 8 là kết quả của 2³ (nhầm số lần). Phương án 32 là 2⁵. Phương án 4 là 2² hoặc do nhân 1 × 4. Cần nhớ nhân đôi liên tiếp theo cấp số nhân: mỗi lần số phân tử tăng gấp đôi, nên sau 4 lần có 16 phân tử. Kiến thức nền: nhân đôi theo nguyên tắc bán bảo toàn nên trong 16 DNA con luôn có đúng 2 phân tử giữ lại một mạch cũ của DNA mẹ, 14 phân tử còn lại gồm hai mạch mới hoàn toàn."
  },
  {
    "id": "B12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA đánh dấu đồng vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Một DNA chứa 15N ở cả hai mạch được chuyển sang môi trường chỉ có 14N rồi nhân đôi 3 lần. Số phân tử DNA chỉ chứa 14N ở cả hai mạch là bao nhiêu?",
    "options": [
      "2",
      "7",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Do nhân đôi bán bảo toàn nên luôn có 2 DNA con còn giữ một mạch 15N của DNA mẹ.",
    "explanation": "Sau 3 lần nhân đôi có 2³ = 8 phân tử DNA con. Hai mạch 15N của DNA mẹ chỉ tồn tại trong 2 phân tử (mỗi phân tử gồm một mạch 15N và một mạch 14N). Số phân tử chỉ chứa 14N = 8 − 2 = 6. Phương án 8 sai vì bỏ qua nguyên tắc bán bảo toàn. Phương án 2 là số phân tử còn 15N chứ không phải chỉ 14N. Phương án 7 do trừ 1 thay vì 2."
  },
  {
    "id": "B12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nucleotide môi trường cung cấp",
    "category": "application",
    "difficulty": "medium",
    "question": "Gene có 2400 nucleotide, trong đó A chiếm 20%. Gene nhân đôi 3 lần. Số nucleotide loại A môi trường nội bào cần cung cấp là bao nhiêu?",
    "options": [
      "2880",
      "3840",
      "1440",
      "3360"
    ],
    "correctIndex": 3,
    "hint": "Số nucleotide tự do cần cung cấp = số nucleotide mỗi loại × (2^k − 1).",
    "explanation": "A = 20% × 2400 = 480. Với k = 3 lần nhân đôi, số nucleotide loại A cần cung cấp = 480 × (2³ − 1) = 480 × 7 = 3360. Phương án 3840 = 480 × 8 tính cả lượng A của gene ban đầu (tổng A có trong các gene con). Phương án 2880 = 480 × 6 do dùng (2^k − 2). Phương án 1440 = 480 × 3 do lấy hệ số bằng số lần nhân đôi (k) thay vì 2^k − 1."
  },
  {
    "id": "B12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đơn vị tái bản và chạc chữ Y",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phân tử DNA ở tế bào nhân thực có 20 đơn vị tái bản đang cùng nhân đôi, mỗi đơn vị tái bản có hai chạc chữ Y. Tổng số chạc chữ Y là bao nhiêu?",
    "options": [
      "20",
      "10",
      "60",
      "40"
    ],
    "correctIndex": 3,
    "hint": "Mỗi đơn vị tái bản (mắt tái bản) mở theo hai hướng nên có hai chạc.",
    "explanation": "Mỗi đơn vị tái bản hình thành một mắt tái bản và mở rộng theo cả hai hướng, nên có 2 chạc chữ Y. Với 20 đơn vị tái bản thì số chạc là 20 × 2 = 40. Phương án 20 nhầm số chạc với số đơn vị tái bản. Phương án 10 do chia đôi thay vì nhân đôi. Phương án 60 là kết quả của việc nhân thêm cho ba. DNA nhân thực dài nên có nhiều đơn vị tái bản để quá trình nhân đôi nhanh hơn."
  },
  {
    "id": "B12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Liên kết hydrogen bị phá khi nhân đôi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene có 2400 nucleotide với A = 480 nhân đôi liên tiếp 3 lần. Tổng số liên kết hydrogen bị phá vỡ trong cả quá trình là bao nhiêu?",
    "options": [
      "24960",
      "9360",
      "21840",
      "18720"
    ],
    "correctIndex": 2,
    "hint": "Tính H của gene, rồi nhân với tổng số gene tham gia nhân đôi qua các lần: 2^0 + 2^1 + ... + 2^(k−1) = 2^k − 1.",
    "explanation": "A = 480 ⇒ G = N/2 − A = 1200 − 480 = 720. H = 2A + 3G = 960 + 2160 = 3120. Qua 3 lần nhân đôi, số gene tham gia tháo xoắn là 1 + 2 + 4 = 7 (= 2³ − 1). Số liên kết hydrogen bị phá = 3120 × 7 = 21840. Phương án 24960 = 3120 × 8 tính cả lượng gene sau cùng không còn bị phá. Phương án 18720 = 3120 × 6 và 9360 = 3120 × 3 do sai công thức (2^k − 2 hoặc k)."
  },
  {
    "id": "B12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số nucleotide từ một mạch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch 1 của một gene có A = 150, T = 300, G = 400, X = 250. Gene nhân đôi 2 lần. Số nucleotide loại G môi trường cung cấp là bao nhiêu?",
    "options": [
      "1950",
      "1200",
      "2600",
      "1300"
    ],
    "correctIndex": 0,
    "hint": "Số G của gene = G1 + X1 (mạch 2 có G2 = X1). Cung cấp = số G × (2^k − 1).",
    "explanation": "Số G của gene = G1 + G2 = G1 + X1 = 400 + 250 = 650 (A = A1 + T1 = 450, N = 2 × (450 + 650) = 2200). Với k = 2: số G môi trường cung cấp = 650 × (2² − 1) = 650 × 3 = 1950. Phương án 2600 = 650 × 4 tính cả lượng G có sẵn ở gene ban đầu. Phương án 1300 = 650 × 2 và 1200 = 400 × 3 do chỉ lấy G ở mạch 1 hoặc dùng sai hệ số."
  },
  {
    "id": "B12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thí nghiệm Meselson - Stahl",
    "category": "advanced",
    "difficulty": "hard",
    "question": "E. coli được nuôi nhiều thế hệ trong môi trường 15N rồi chuyển sang môi trường 14N. Sau 2 thế hệ, thành phần DNA (nhẹ 14N-14N, trung gian 14N-15N, nặng 15N-15N) là:",
    "options": [
      "75% DNA nhẹ, 25% DNA trung gian, 0% DNA nặng",
      "50% DNA nhẹ, 50% DNA trung gian, 0% DNA nặng",
      "25% DNA nặng, 50% trung gian, 25% nhẹ",
      "100% DNA trung gian"
    ],
    "correctIndex": 1,
    "hint": "Vẽ sơ đồ hai thế hệ với mỗi DNA con giữ một mạch cũ (bán bảo toàn).",
    "explanation": "Ban đầu DNA nặng (15N-15N). Sau thế hệ 1: 2 DNA đều trung gian (một mạch 15N, một mạch 14N), tức 100% trung gian. Sau thế hệ 2: 4 DNA, trong đó 2 DNA trung gian (mang 2 mạch 15N cũ) và 2 DNA nhẹ (cả hai mạch 14N mới). Do đó 50% nhẹ, 50% trung gian, không còn DNA nặng. Phương án 100% trung gian đúng với thế hệ 1, không phải thế hệ 2. Phương án 25 - 50 - 25 chỉ đúng nếu có DNA nặng, trái với bán bảo toàn."
  },
  {
    "id": "B12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Enzyme phiên mã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Enzyme nào xúc tác tổng hợp mRNA từ mạch khuôn của gene trong quá trình phiên mã?",
    "options": [
      "Ligase",
      "Restrictase",
      "DNA polymerase",
      "RNA polymerase"
    ],
    "correctIndex": 3,
    "hint": "Tên enzyme cho biết sản phẩm là RNA.",
    "explanation": "RNA polymerase bám vào vùng promoter của gene, tháo xoắn một đoạn DNA và lắp các ribonucleotide tự do vào mạch RNA theo nguyên tắc bổ sung với mạch khuôn. DNA polymerase tổng hợp DNA trong nhân đôi. Ligase nối các đoạn DNA. Restrictase (enzyme cắt giới hạn) cắt DNA tại trình tự đặc hiệu và dùng trong kĩ thuật di truyền, không tham gia phiên mã."
  },
  {
    "id": "B12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều tổng hợp RNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong phiên mã, mạch RNA được tổng hợp theo chiều nào và mạch DNA làm khuôn có chiều nào?",
    "options": [
      "RNA tổng hợp theo chiều 3' → 5', mạch khuôn đọc theo chiều 3' → 5'",
      "RNA tổng hợp theo chiều 3' → 5', mạch khuôn đọc theo chiều 5' → 3'",
      "RNA tổng hợp theo chiều 5' → 3', mạch khuôn đọc theo chiều 5' → 3'",
      "RNA tổng hợp theo chiều 5' → 3', mạch khuôn đọc theo chiều 3' → 5'"
    ],
    "correctIndex": 3,
    "hint": "Hai mạch bổ sung luôn ngược chiều nhau (đối song song).",
    "explanation": "Mọi polymerase đều kéo dài mạch mới theo chiều 5' → 3'. Vì RNA và mạch khuôn bổ sung theo kiểu đối song song nên mạch khuôn được đọc theo chiều 3' → 5'. Các phương án khác vi phạm tính đối song song hoặc mô tả enzyme tổng hợp theo chiều 3' → 5', điều không có ở bất kì enzyme polymerase nào."
  },
  {
    "id": "B12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thành phần đặc trưng của RNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại nucleotide nào có trong RNA nhưng không có trong DNA?",
    "options": [
      "Adenine (A)",
      "Thymine (T)",
      "Cytosine (X)",
      "Uracil (U)"
    ],
    "correctIndex": 3,
    "hint": "Thymine chỉ có trong DNA, ở RNA nó được thay bằng một base khác.",
    "explanation": "RNA có 4 loại ribonucleotide chứa base A, U, G, X; DNA có 4 loại nucleotide chứa A, T, G, X. Vì vậy uracil (U) là base chỉ có ở RNA, thay thế cho thymine (T). Adenine và cytosine có ở cả DNA lẫn RNA nên không thể là đáp án. Thymine chỉ có ở DNA, đáp án đảo ngược của câu hỏi."
  },
  {
    "id": "B12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định trình tự mRNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đoạn mạch gốc của gene có trình tự 3'-TAC GGT AAG-5'. Trình tự mRNA được phiên mã từ đoạn này là:",
    "options": [
      "5'-ATG CCA TTC-3'",
      "5'-CUU ACC GUA-3'",
      "5'-UAC GGU AAG-3'",
      "5'-AUG CCA UUC-3'"
    ],
    "correctIndex": 3,
    "hint": "Ghép bổ sung A-U, T-A, G-X, X-G với mạch gốc; mRNA đối song song với mạch gốc.",
    "explanation": "Mạch gốc 3'-TAC GGT AAG-5' bổ sung với mRNA: T → A, A → U, C → G cho bộ ba đầu: AUG; G → C, G → C, T → A cho bộ ba hai: CCA; A → U, A → U, G → X(C) cho bộ ba ba: UUC. mRNA là 5'-AUG CCA UUC-3'. Phương án 5'-ATG CCA TTC-3' sai vì RNA không có T mà có U. Phương án 5'-UAC GGU AAG-3' chỉ thay T thành U của mạch gốc (không bổ sung). Phương án cuối là trình tự bổ sung nhưng viết ngược chiều."
  },
  {
    "id": "B12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Số ribonucleotide của mRNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 2400 nucleotide. Khi phiên mã một lần, số ribonucleotide của phân tử mRNA tạo ra là bao nhiêu?",
    "options": [
      "2400",
      "600",
      "3600",
      "1200"
    ],
    "correctIndex": 3,
    "hint": "mRNA chỉ được tổng hợp từ một mạch gốc của gene.",
    "explanation": "Mỗi lần phiên mã chỉ dùng một mạch gốc làm khuôn nên số ribonucleotide của mRNA bằng số nucleotide của một mạch, tức N/2 = 2400/2 = 1200. Phương án 2400 nhầm mRNA được tổng hợp từ cả hai mạch. Phương án 600 là N/4. Phương án 3600 là kết quả của nhân 1,5 vô lý. Ở sinh vật nhân sơ, gene không phân mảnh nên mRNA sơ khai có độ dài tương ứng với cả gene."
  },
  {
    "id": "B12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã ở sinh vật nhân sơ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở sinh vật nhân sơ, quá trình dịch mã có thể bắt đầu ngay cả khi phiên mã chưa kết thúc. Nguyên nhân chủ yếu là:",
    "options": [
      "Tế bào chưa có màng nhân và mRNA không cần qua giai đoạn cắt intron, nối exon",
      "Phiên mã ở nhân sơ do DNA polymerase thực hiện",
      "Ribosome ở nhân sơ có kích thước lớn hơn ribosome nhân thực",
      "mRNA ở nhân sơ chứa nhiều intron hơn"
    ],
    "correctIndex": 0,
    "hint": "Hãy so sánh vị trí diễn ra phiên mã và dịch mã ở hai nhóm sinh vật.",
    "explanation": "Tế bào nhân sơ không có màng nhân nên mRNA vừa tổng hợp đã tiếp xúc ngay với ribosome ở tế bào chất; gene ở nhân sơ không phân mảnh nên mRNA không cần cắt intron, nối exon. Ở nhân thực, phiên mã trong nhân, mRNA sơ khai phải được xử lí rồi mới qua lỗ nhân ra tế bào chất. Ribosome nhân sơ nhỏ hơn (70S), gene nhân sơ không có intron, và phiên mã luôn do RNA polymerase chứ không phải DNA polymerase."
  },
  {
    "id": "B12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "mRNA trưởng thành ở sinh vật nhân thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene phân mảnh ở sinh vật nhân thực có 3000 nucleotide (coi toàn bộ gene được phiên mã). Tổng độ dài các đoạn intron tương ứng 800 nucleotide trên mỗi mạch. Bỏ qua mũ và đuôi poly-A, mRNA trưởng thành có bao nhiêu ribonucleotide?",
    "options": [
      "700",
      "800",
      "2200",
      "1500"
    ],
    "correctIndex": 0,
    "hint": "mRNA sơ khai dài N/2; sau xử lí sẽ cắt bỏ các intron và nối các exon.",
    "explanation": "mRNA sơ khai có N/2 = 1500 ribonucleotide. Tổng intron 800 nucleotide bị cắt bỏ khi hoàn thiện mRNA nên mRNA trưởng thành có 1500 − 800 = 700 ribonucleotide (gồm các exon). Phương án 1500 là mRNA sơ khai chưa cắt intron. Phương án 800 chính là tổng độ dài intron. Phương án 2200 do lấy 3000 − 800, tức quên rằng mRNA chỉ có độ dài một mạch."
  },
  {
    "id": "B12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Gene từ thành phần mRNA",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mRNA có 1000 ribonucleotide với tỉ lệ A : U : G : X = 1 : 2 : 3 : 4. Tổng số liên kết hydrogen của gene đã phiên mã ra mRNA này là bao nhiêu?",
    "options": [
      "1350",
      "1100",
      "2700",
      "2300"
    ],
    "correctIndex": 2,
    "hint": "Tính số mỗi loại ribonucleotide; số A của gene = rA + rU, số G của gene = rG + rX.",
    "explanation": "Tổng tỉ lệ = 10 nên rA = 100, rU = 200, rG = 300, rX = 400. Số A = T của gene = rA + rU = 300; số G = X của gene = rG + rX = 700. N = 2 × (300 + 700) = 2000. H = 2A + 3G = 2 × 300 + 3 × 700 = 600 + 2100 = 2700. Phương án 2300 do đảo ngược số liên kết (3 × 300 + 2 × 700); 1350 là một nửa kết quả đúng do tính H cho một mạch; 1100 do chỉ dùng số rA và rG của mRNA (2 × 100 + 3 × 300) mà quên rằng A, G của gene gồm cả hai mạch."
  },
  {
    "id": "B12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Liên kết hydrogen bị phá khi phiên mã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gene dài 3000 nucleotide có A chiếm 30%. Gene phiên mã 5 lần. Giả sử mỗi lần phiên mã toàn bộ liên kết hydrogen của gene đều bị phá vỡ tạm thời. Tổng số liên kết hydrogen bị phá vỡ là bao nhiêu?",
    "options": [
      "18000",
      "3600",
      "21600",
      "14400"
    ],
    "correctIndex": 0,
    "hint": "Tính H = 2A + 3G của gene rồi nhân với số lần phiên mã.",
    "explanation": "A = T = 30% × 3000 = 900; G = X = 1500 − 900 = 600. H = 2 × 900 + 3 × 600 = 1800 + 1800 = 3600. Mỗi lần phiên mã phá vỡ 3600 liên kết hydrogen nên 5 lần phá vỡ 3600 × 5 = 18000. Khác với nhân đôi, gene không tăng số lượng sau phiên mã nên không dùng hệ số (2^k − 1). Phương án 3600 chỉ là một lần; 14400 là 4 lần; 21600 là 6 lần do đếm sai số lần."
  },
  {
    "id": "B12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thành phần mRNA và mạch gốc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gene có 3000 nucleotide với A = 900. Gene này phiên mã tạo mRNA có rA = 250. Số ribonucleotide loại rU của mRNA là bao nhiêu?",
    "options": [
      "1150",
      "900",
      "650",
      "250"
    ],
    "correctIndex": 2,
    "hint": "A của gene = A mạch gốc + T mạch gốc; rA bổ sung với T mạch gốc, rU bổ sung với A mạch gốc.",
    "explanation": "Số A của gene = A(mạch gốc) + T(mạch gốc) = 900. rA bổ sung với T mạch gốc nên T(mạch gốc) = rA = 250. Suy ra A(mạch gốc) = 900 − 250 = 650, và rU bổ sung với A mạch gốc nên rU = 650. Phương án 250 chính là rA. Phương án 900 là tổng số A của cả gene. Phương án 1150 = 900 + 250 do cộng thay vì trừ."
  },
  {
    "id": "B12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo ribosome",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ribosome, nơi diễn ra quá trình dịch mã, được cấu tạo từ những thành phần nào?",
    "options": [
      "DNA và protein histone",
      "tRNA và DNA",
      "mRNA và protein",
      "rRNA và protein"
    ],
    "correctIndex": 3,
    "hint": "Ribosome gồm hai tiểu phần (lớn và bé), mỗi tiểu phần là phức hợp của một loại RNA với protein.",
    "explanation": "Ribosome là bào quan không có màng, cấu tạo từ rRNA (RNA ribosome) kết hợp với protein, tạo thành hai tiểu phần lớn và bé. Chỉ khi dịch mã ribosome mới gắn với mRNA. mRNA là khuôn dịch mã, tRNA vận chuyển amino acid, đều không phải thành phần cấu trúc của ribosome. Histone là protein kết hợp với DNA tạo nucleosome trong NST của sinh vật nhân thực."
  },
  {
    "id": "B12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bộ ba đối mã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba đối mã (anticodon) nằm trên loại phân tử nào?",
    "options": [
      "mRNA",
      "DNA",
      "rRNA",
      "tRNA"
    ],
    "correctIndex": 3,
    "hint": "Phân tử này có cấu trúc 'chân chữ thập' với một đầu gắn amino acid.",
    "explanation": "Anticodon là bộ ba nucleotide nằm ở một thùy của phân tử tRNA, khớp bổ sung với codon trên mRNA trong quá trình dịch mã. Đầu 3'-OH của tRNA gắn amino acid tương ứng. mRNA mang các codon; rRNA là thành phần của ribosome; DNA mang các bộ ba mã gốc. Học sinh hay nhầm 'bộ ba đối mã' với 'bộ ba mã gốc' trên mạch khuôn của gene."
  },
  {
    "id": "B12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bộ ba kết thúc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba nào sau đây là bộ ba kết thúc dịch mã trên mRNA?",
    "options": [
      "5'-AUG-3'",
      "5'-UGA-3'",
      "5'-UGU-3'",
      "5'-UGG-3'"
    ],
    "correctIndex": 1,
    "hint": "Ba bộ ba kết thúc đều bắt đầu bằng U và không có tRNA tương ứng.",
    "explanation": "Ba bộ ba kết thúc là UAA, UAG, UGA; ribosome gặp chúng thì dịch mã dừng và chuỗi polypeptide được giải phóng. UGG mã hóa tryptophan, UGU mã hóa cysteine, AUG là bộ ba mở đầu (methionine). Mẹo nhớ ba bộ ba kết thúc: U-A-A, U-A-G, U-G-A (đều có U ở vị trí đầu, hai nucleotide sau là AA, AG, GA)."
  },
  {
    "id": "B12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chuỗi polypeptide hoàn chỉnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mRNA có trình tự 5'-AUG GCU UUC AAA UAG-3'. Số amino acid của chuỗi polypeptide hoàn chỉnh (sau khi đã cắt amino acid mở đầu) là:",
    "options": [
      "4",
      "3",
      "5",
      "15"
    ],
    "correctIndex": 1,
    "hint": "Đếm số codon, bỏ bộ ba kết thúc và amino acid mở đầu bị cắt.",
    "explanation": "mRNA có 5 bộ ba: AUG, GCU, UUC, AAA, UAG. UAG là bộ ba kết thúc nên không mã hóa amino acid; còn 4 amino acid (Met - Ala - Phe - Lys). Sau dịch mã amino acid mở đầu (Met) bị enzyme cắt khỏi chuỗi nên chuỗi hoàn chỉnh còn 3 amino acid. Phương án 4 là chuỗi mới tổng hợp chưa cắt Met. Phương án 5 tính cả bộ ba kết thúc. Phương án 15 là số nucleotide."
  },
  {
    "id": "B12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số amino acid từ gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 3000 nucleotide (coi toàn bộ gene là trình tự mã hóa, kể cả bộ ba kết thúc). Phân tử protein hoàn chỉnh do gene này mã hóa có bao nhiêu amino acid?",
    "options": [
      "1500",
      "500",
      "498",
      "499"
    ],
    "correctIndex": 2,
    "hint": "mRNA có N/2 ribonucleotide, chia 3 được số bộ ba; loại bộ ba kết thúc và amino acid mở đầu.",
    "explanation": "mRNA có 3000/2 = 1500 ribonucleotide, tức 1500/3 = 500 bộ ba. Trong đó 1 bộ ba kết thúc không mã hóa amino acid nên chuỗi mới tổng hợp có 499 amino acid. Sau khi cắt amino acid mở đầu, protein hoàn chỉnh có 498 amino acid. Công thức: (N/6) − 2. Phương án 499 là chuỗi chưa cắt Met; 500 là số bộ ba; 1500 là số ribonucleotide."
  },
  {
    "id": "B12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Polysome",
    "category": "application",
    "difficulty": "medium",
    "question": "Có 5 phân tử mRNA giống nhau, trên mỗi mRNA có 8 ribosome cùng trượt qua một lượt để dịch mã. Tổng số chuỗi polypeptide được tổng hợp là:",
    "options": [
      "13",
      "5",
      "40",
      "8"
    ],
    "correctIndex": 2,
    "hint": "Mỗi ribosome trượt hết một mRNA tạo ra đúng một chuỗi polypeptide.",
    "explanation": "Mỗi ribosome trượt qua mRNA một lần tạo một chuỗi polypeptide. Số chuỗi = số mRNA × số ribosome trên mỗi mRNA = 5 × 8 = 40 chuỗi, giống hệt nhau vì cùng một mRNA khuôn. Phương án 13 do cộng 5 + 8. Phương án 8 chỉ tính trên một mRNA. Phương án 5 chỉ là số mRNA. Hiện tượng nhiều ribosome cùng dịch mã một mRNA gọi là polysome, giúp tăng hiệu suất tổng hợp protein."
  },
  {
    "id": "B12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều trượt của ribosome",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong giai đoạn kéo dài chuỗi polypeptide, ribosome dịch chuyển trên mRNA theo hướng nào?",
    "options": [
      "Theo chiều 5' → 3', mỗi lần dịch chuyển một bộ ba",
      "Theo chiều 3' → 5', mỗi lần dịch chuyển một nucleotide",
      "Theo chiều 3' → 5', mỗi lần dịch chuyển một bộ ba",
      "Theo chiều 5' → 3', mỗi lần dịch chuyển một nucleotide"
    ],
    "correctIndex": 0,
    "hint": "Codon mở đầu AUG nằm ở gần đầu 5' của vùng mã hóa, còn bộ ba kết thúc ở phía đầu 3'.",
    "explanation": "Ribosome bắt đầu ở codon mở đầu (gần đầu 5') và trượt về phía đầu 3' của mRNA, mỗi bước dịch đúng một bộ ba (codon) để tRNA mới vào vị trí A. Sự dịch chuyển theo từng nucleotide sẽ làm đọc lệch khung mã. Chiều 3' → 5' không phù hợp với vị trí codon mở đầu, kết thúc và với chiều đọc mã của hệ thống dịch mã."
  },
  {
    "id": "B12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Số lượt tRNA tham gia dịch mã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mRNA có 1200 ribonucleotide (kể cả bộ ba kết thúc). Có 6 ribosome cùng trượt qua mRNA này một lượt. Số lượt tRNA mang amino acid vào ribosome (tính cả tRNA mang amino acid mở đầu) là:",
    "options": [
      "2394",
      "7200",
      "2388",
      "2400"
    ],
    "correctIndex": 0,
    "hint": "Tính số bộ ba của mRNA rồi trừ bộ ba kết thúc (không có tRNA); nhân với số ribosome.",
    "explanation": "Số bộ ba của mRNA = 1200/3 = 400. Bộ ba kết thúc không có tRNA tương ứng nên mỗi ribosome cần 400 − 1 = 399 lượt tRNA (lượt tRNA mở đầu mang Met vẫn tính). Với 6 ribosome: 399 × 6 = 2394. Phương án 2400 = 400 × 6 quên loại bộ ba kết thúc. Phương án 2388 = 398 × 6 trừ thêm bộ ba mở đầu. Phương án 7200 = 1200 × 6 nhầm giữa số nucleotide và số bộ ba."
  },
  {
    "id": "B12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Liên kết peptide trong protein nhiều chuỗi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử protein gồm 2 chuỗi polypeptide, mỗi chuỗi có 150 amino acid. Tổng số liên kết peptide trong phân tử protein này là bao nhiêu?",
    "options": [
      "148",
      "300",
      "298",
      "299"
    ],
    "correctIndex": 2,
    "hint": "Mỗi chuỗi có n amino acid chứa (n − 1) liên kết peptide.",
    "explanation": "Mỗi chuỗi polypeptide 150 amino acid có 150 − 1 = 149 liên kết peptide. Hai chuỗi có 2 × 149 = 298 liên kết. Các liên kết giữa hai chuỗi (như cầu disulfide hay liên kết hydrogen) không phải liên kết peptide. Phương án 300 = 2 × 150 quên trừ 1 cho mỗi chuỗi. Phương án 299 chỉ trừ 1 cho cả phân tử như thể là một chuỗi dài 300 amino acid. Phương án 148 do trừ 2 cho một chuỗi."
  },
  {
    "id": "B12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số nucleotide của gene từ liên kết peptide",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một protein hoàn chỉnh gồm một chuỗi polypeptide có 349 liên kết peptide. Gene nhân sơ mã hóa chuỗi này có bao nhiêu nucleotide?",
    "options": [
      "2100",
      "2112",
      "2106",
      "2118"
    ],
    "correctIndex": 1,
    "hint": "Số amino acid = số liên kết peptide + 1; cần cộng thêm bộ ba kết thúc và amino acid mở đầu đã bị cắt.",
    "explanation": "Protein hoàn chỉnh có 349 + 1 = 350 amino acid. Chuỗi mới tổng hợp còn có amino acid mở đầu: 351 amino acid, tương ứng 351 bộ ba, cộng thêm 1 bộ ba kết thúc thành 352 bộ ba của mRNA. mRNA có 352 × 3 = 1056 ribonucleotide, gene có 2 × 1056 = 2112 nucleotide. Phương án 2100 = 350 × 6 quên hai bộ ba phụ. Phương án 2106 và 2118 là kết quả khi cộng thiếu hoặc thừa một bộ ba."
  },
  {
    "id": "B12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu trúc operon Lac",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở vi khuẩn E. coli, một operon Lac gồm những thành phần nào?",
    "options": [
      "Gene điều hòa (R), vùng khởi động (P) và vùng vận hành (O)",
      "Chỉ gồm các gene cấu trúc Z, Y, A",
      "Vùng khởi động (P), vùng vận hành (O) và các gene cấu trúc Z, Y, A",
      "Gene điều hòa (R) và các gene cấu trúc Z, Y, A"
    ],
    "correctIndex": 2,
    "hint": "Gene điều hòa không thuộc operon, nó nằm ở phía trước và có promoter riêng.",
    "explanation": "Operon Lac gồm vùng khởi động P (promoter, nơi RNA polymerase bám), vùng vận hành O (operator, nơi protein ức chế bám) và nhóm gene cấu trúc Z, Y, A mã hóa các enzyme phân giải lactose (β-galactosidase, permease, transacetylase). Gene điều hòa R nằm trước operon, có promoter riêng và mã hóa protein ức chế, không phải một phần của operon. Hai phương án có R vì thế sai."
  },
  {
    "id": "B12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Operon Lac khi không có lactose",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi môi trường không có lactose, operon Lac ở trạng thái nào và vì sao?",
    "options": [
      "Hoạt động mạnh vì RNA polymerase bám vào vùng P",
      "Hoạt động vì lactose bám vào vùng khởi động",
      "Không hoạt động vì protein ức chế bám vào vùng vận hành O",
      "Không hoạt động vì RNA polymerase không nhận ra gene Z, Y, A"
    ],
    "correctIndex": 2,
    "hint": "Protein ức chế do gene R tổng hợp luôn được tạo ra và có ái lực với vùng vận hành.",
    "explanation": "Khi không có lactose, protein ức chế do gene R tổng hợp bám vào vùng vận hành O, che khuất vị trí RNA polymerase di chuyển, làm các gene Z, Y, A không phiên mã. Điều này giúp tế bào tiết kiệm năng lượng khi không cần phân giải lactose. Khác với phương án đúng, các phương án khác đưa ra cơ chế sai: RNA polymerase vẫn nhận ra promoter, còn lactose không bám vào vùng P."
  },
  {
    "id": "B12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Vai trò chất cảm ứng lactose",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi môi trường có lactose, chất cảm ứng (dạng allolactose) làm cho operon Lac hoạt động bằng cách nào?",
    "options": [
      "Gắn vào RNA polymerase để RNA polymerase bám vào P",
      "Gắn vào protein ức chế làm biến đổi cấu hình protein, nên protein không bám được vào vùng O",
      "Gắn vào vùng vận hành O để cho RNA polymerase đi qua",
      "Gắn vào gene điều hòa R làm gene này ngừng phiên mã"
    ],
    "correctIndex": 1,
    "hint": "Chất cảm ứng không gắn trực tiếp vào DNA mà tác động lên protein điều hòa.",
    "explanation": "Allolactose (đồng phân của lactose) gắn vào protein ức chế làm biến đổi cấu hình không gian của protein, khiến nó không còn khả năng bám vào vùng vận hành. Nhờ đó RNA polymerase chuyển động qua O để phiên mã các gene Z, Y, A. Đây là cơ chế cảm ứng. Các phương án khác sai vì chất cảm ứng không gắn trực tiếp vào DNA (vùng O hay gene R) cũng không gắn vào RNA polymerase."
  },
  {
    "id": "B12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến vùng vận hành",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chủng E. coli có đột biến ở vùng vận hành O làm vùng này không còn khả năng liên kết với protein ức chế. Hiện tượng nào sau đây xảy ra?",
    "options": [
      "RNA polymerase không bám được vào vùng P",
      "Các gene Z, Y, A được phiên mã liên tục kể cả khi không có lactose",
      "Gene điều hòa R ngừng tổng hợp protein ức chế",
      "Các gene Z, Y, A không phiên mã dù có lactose"
    ],
    "correctIndex": 1,
    "hint": "Vùng O là 'công tắc' mà protein ức chế bám vào để khóa phiên mã.",
    "explanation": "Khi vùng O đột biến không bám được protein ức chế thì RNA polymerase luôn có thể trượt qua O để phiên mã Z, Y, A bất kể có lactose hay không, làm tổng hợp enzyme thành phần liên tục (phiên mã cấu thành), gây lãng phí năng lượng. Gene R vẫn tổng hợp protein ức chế bình thường; vùng P không bị đột biến nên RNA polymerase vẫn bám được. Phương án 'không phiên mã dù có lactose' xảy ra khi đột biến ở P hoặc đột biến ở protein ức chế làm nó luôn bám O."
  },
  {
    "id": "B12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene điều hòa",
    "category": "application",
    "difficulty": "medium",
    "question": "Gene điều hòa R bị đột biến làm protein ức chế biến đổi, không còn khả năng liên kết với lactose nhưng vẫn bám được vào vùng vận hành. Khi môi trường có lactose, các gene Z, Y, A sẽ:",
    "options": [
      "Được phiên mã nhưng chỉ gene Z",
      "Được phiên mã liên tục kể cả khi không có lactose",
      "Được phiên mã bình thường như chủng hoang dại",
      "Không được phiên mã"
    ],
    "correctIndex": 3,
    "hint": "Hãy xét xem lactose còn gỡ được protein ức chế khỏi vùng O hay không.",
    "explanation": "Protein ức chế đột biến không gắn được lactose nên không thay đổi cấu hình và vẫn luôn bám vào vùng O. Do đó RNA polymerase không thể phiên mã Z, Y, A dù có lactose. Phương án 'bình thường' sai vì chủng hoang dại có protein đáp ứng với lactose. Phương án 'phiên mã liên tục' xảy ra ở đột biến O hoặc đột biến mất khả năng bám O của protein ức chế. Gene Z, Y, A cùng chung một mRNA nên không thể chỉ riêng gene Z hoạt động."
  },
  {
    "id": "B12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến vùng khởi động",
    "category": "application",
    "difficulty": "medium",
    "question": "Đột biến ở vùng khởi động (P) của operon Lac làm vùng này mất khả năng liên kết với RNA polymerase. Kết quả là:",
    "options": [
      "Protein ức chế không bám được vào vùng O",
      "Các gene Z, Y, A phiên mã liên tục",
      "Gene điều hòa R không phiên mã",
      "Các gene Z, Y, A không được phiên mã dù môi trường có lactose"
    ],
    "correctIndex": 3,
    "hint": "Muốn phiên mã, RNA polymerase trước hết phải bám vào promoter.",
    "explanation": "Promoter P là nơi RNA polymerase bám để khởi động phiên mã. Nếu P không còn được RNA polymerase nhận biết thì Z, Y, A không thể phiên mã dù lactose có làm protein ức chế rời khỏi O. Gene R có promoter riêng nên vẫn hoạt động. Protein ức chế vẫn bám O bình thường vì O không bị đột biến. Phiên mã liên tục chỉ xảy ra khi đột biến O hoặc khi protein ức chế mất khả năng bám O."
  },
  {
    "id": "B12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã đồng thời của Z, Y, A",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một tế bào E. coli, khi operon Lac hoạt động, gene Z phiên mã 5 lần. Số lần phiên mã của gene Y là bao nhiêu?",
    "options": [
      "15 lần",
      "0 lần",
      "10 lần",
      "5 lần"
    ],
    "correctIndex": 3,
    "hint": "Các gene cấu trúc của một operon dùng chung một promoter và phiên mã thành một phân tử mRNA chung.",
    "explanation": "Z, Y, A cùng thuộc một operon, được phiên mã chung thành một phân tử mRNA đa cistron nên số lần phiên mã của chúng luôn bằng nhau. Gene Z phiên mã 5 lần thì Y cũng phiên mã 5 lần (tạo 5 phân tử mRNA, mỗi phân tử mang thông tin của cả Z, Y, A). Phương án 10 hoặc 15 sai vì cộng gộp số lần phiên mã của các gene. Phương án 0 sai vì Y hoạt động đồng thời với Z."
  },
  {
    "id": "B12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số phân tử mRNA của operon",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tế bào E. coli nhân đôi (phân chia) liên tiếp 5 lần tạo ra các tế bào con. Mỗi tế bào con có 1 operon Lac, và mỗi operon phiên mã 10 lần trong môi trường có lactose. Tổng số phân tử mRNA của operon Lac được tạo ra ở thế hệ tế bào cuối cùng là:",
    "options": [
      "960",
      "160",
      "50",
      "320"
    ],
    "correctIndex": 3,
    "hint": "Tính số tế bào con sau 5 lần phân chia, rồi nhân với số mRNA mỗi operon tạo ra.",
    "explanation": "Sau 5 lần phân chia có 2⁵ = 32 tế bào. Mỗi operon phiên mã 10 lần tạo 10 phân tử mRNA (mỗi lần phiên mã cả ba gene Z, Y, A thành một mRNA chung). Tổng số mRNA = 32 × 10 = 320. Phương án 960 do tính 3 mRNA (cho Z, Y, A) mỗi lần phiên mã. Phương án 50 = 5 × 10 chỉ nhân số lần phân chia với số lần phiên mã. Phương án 160 = 2⁴ × 10 do lấy 16 tế bào."
  },
  {
    "id": "B12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Lưỡng bội một phần I⁻ / I⁺",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chủng E. coli có hai bản sao operon Lac: I⁻ O⁺ Z⁺ / I⁺ O⁺ Z⁻ (I⁻: gene R mất chức năng, Z⁻: gene Z mất chức năng). Biểu hiện enzyme β-galactosidase có chức năng là:",
    "options": [
      "Không có cả khi có lactose",
      "Chỉ có khi không có lactose",
      "Luôn có, kể cả khi không có lactose",
      "Không có khi không có lactose, có khi có lactose"
    ],
    "correctIndex": 3,
    "hint": "Protein ức chế do I⁺ tạo ra khuếch tán trong tế bào và tác động lên cả hai operator.",
    "explanation": "Gene I⁺ tạo protein ức chế hoạt động bình thường, protein này khuếch tán trong tế bào chất (tác động trans) bám vào cả hai vùng O⁺, nên khi không có lactose cả hai operon đều bị khóa, không có β-galactosidase. Khi có lactose, protein ức chế bị gỡ khỏi O, operon mang Z⁺ phiên mã tạo β-galactosidase chức năng (operon mang Z⁻ tạo enzyme hỏng). Vì vậy chỉ tạo enzyme có chức năng khi có lactose; các phương án khác không phù hợp với kiểu gene này."
  },
  {
    "id": "B12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến O^c tác động cis",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chủng E. coli lưỡng bội một phần có kiểu gene I⁺ Oᶜ Z⁻ / I⁺ O⁺ Z⁺ (Oᶜ: vùng vận hành đột biến không gắn được protein ức chế). Khi môi trường không có lactose, enzyme β-galactosidase có chức năng:",
    "options": [
      "Được tạo ra, vì Z⁻ lấn át Z⁺",
      "Được tạo ra liên tục, vì Oᶜ làm cả hai operon hoạt động",
      "Không được tạo ra, vì protein ức chế bám cả vào Oᶜ",
      "Không được tạo ra, vì Oᶜ chỉ ảnh hưởng gene Z⁻ cùng operon, còn operon Z⁺ vẫn được điều hòa bình thường"
    ],
    "correctIndex": 3,
    "hint": "Vùng vận hành chỉ điều khiển các gene cấu trúc nằm cùng phân tử DNA với nó (tác động cis).",
    "explanation": "Vùng vận hành chỉ điều khiển gene cấu trúc cùng phân tử DNA (cis). Operon thứ nhất (Oᶜ Z⁻) phiên mã liên tục nhưng gene Z⁻ tạo enzyme không chức năng. Operon thứ hai (O⁺ Z⁺) vẫn bị protein ức chế bám vào O⁺ khi không có lactose nên không tạo enzyme. Kết quả là không có β-galactosidase có chức năng. Phương án 'Oᶜ làm cả hai operon hoạt động' sai vì Oᶜ không tác động trans. Phương án 'protein ức chế bám Oᶜ' mâu thuẫn với giả thiết."
  },
  {
    "id": "B12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Khái niệm đột biến gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đột biến gene là gì?",
    "options": [
      "Những biến đổi trong cấu trúc của gene liên quan đến một hoặc một số cặp nucleotide",
      "Sự thay đổi kiểu hình do điều kiện môi trường",
      "Những biến đổi trong cấu trúc của nhiễm sắc thể",
      "Những biến đổi về số lượng nhiễm sắc thể"
    ],
    "correctIndex": 0,
    "hint": "Đột biến gene là biến đổi ở mức phân tử, không nhìn thấy dưới kính hiển vi thường.",
    "explanation": "Đột biến gene là những biến đổi nhỏ trong cấu trúc của gene, liên quan đến một cặp hoặc một số cặp nucleotide (mất, thêm, thay thế). Biến đổi số lượng hoặc cấu trúc nhiễm sắc thể thuộc đột biến NST. Sự thay đổi kiểu hình do môi trường không di truyền được là thường biến, không phải đột biến."
  },
  {
    "id": "B12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tác nhân gây đột biến 5-BU",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chất 5-bromouracil (5-BU) gây đột biến gene dạng nào?",
    "options": [
      "Thay thế cặp G-X bằng cặp A-T",
      "Thêm một cặp nucleotide",
      "Mất một cặp nucleotide",
      "Thay thế cặp A-T bằng cặp G-X"
    ],
    "correctIndex": 3,
    "hint": "5-BU là chất đồng đẳng của thymine, có thể bắt cặp nhầm với guanine.",
    "explanation": "5-BU là chất đồng đẳng của thymine, bắt cặp với adenine; khi nhân đôi có thể bắt nhầm với guanine, qua các lần nhân đôi sẽ làm cặp A-T thay bằng cặp G-X (A-T → A-5BU → G-5BU → G-X). Dạng thay G-X bằng A-T thường do EMS gây ra. Mất hoặc thêm một cặp nucleotide thường do các chất xen vào DNA như acridine."
  },
  {
    "id": "B12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Thể đột biến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể đột biến là:",
    "options": [
      "Những cá thể mang đột biến đã biểu hiện ra kiểu hình",
      "Những cá thể mang đột biến gene lặn chưa biểu hiện ra kiểu hình",
      "Những cá thể có kiểu hình khác bố mẹ do môi trường",
      "Tất cả những cá thể trong quần thể mang đột biến"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện quyết định là đột biến đó phải thể hiện thành kiểu hình.",
    "explanation": "Thể đột biến là những cá thể mang đột biến đã biểu hiện thành kiểu hình. Đột biến gene lặn ở trạng thái dị hợp không biểu hiện nên cá thể đó chưa phải thể đột biến. Sự thay đổi kiểu hình do môi trường (không có biến đổi di truyền) là thường biến. Không phải mọi cá thể mang đột biến đều là thể đột biến."
  },
  {
    "id": "B12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến câm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đột biến thay thế một cặp nucleotide nhưng không làm thay đổi trình tự amino acid trong chuỗi polypeptide là đột biến nào, và nguyên nhân chủ yếu là gì?",
    "options": [
      "Đột biến dịch khung do mất nucleotide",
      "Đột biến đồng nghĩa (câm) do tính thoái hóa của mã di truyền",
      "Đột biến vô nghĩa do xuất hiện bộ ba kết thúc",
      "Đột biến nhầm nghĩa do thay amino acid"
    ],
    "correctIndex": 1,
    "hint": "Nhiều bộ ba khác nhau có thể cùng mã hóa một amino acid.",
    "explanation": "Mã di truyền có tính thoái hóa (nhiều bộ ba cùng mã hóa một amino acid). Vì vậy một số đột biến thay thế (nhất là ở vị trí nucleotide thứ ba của codon) tạo bộ ba mới vẫn mã hóa cùng amino acid, gọi là đột biến đồng nghĩa (câm). Ví dụ GGU → GGA đều mã hóa glycine. Đột biến vô nghĩa tạo bộ ba kết thúc, nhầm nghĩa thay amino acid, dịch khung do thêm hoặc mất nucleotide nên đều làm thay đổi chuỗi."
  },
  {
    "id": "B12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến dịch khung",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene bị mất một cặp nucleotide ở vị trí tương ứng với bộ ba thứ 10 của mRNA. Chuỗi polypeptide do gene đột biến tổng hợp có thay đổi nào?",
    "options": [
      "Chỉ các amino acid từ vị trí 1 đến 9 thay đổi",
      "Trình tự amino acid thay đổi từ vị trí thứ 10 trở đi",
      "Chỉ amino acid thứ 10 thay đổi",
      "Chuỗi polypeptide không thay đổi"
    ],
    "correctIndex": 1,
    "hint": "Mất một nucleotide làm lệch khung đọc của tất cả các bộ ba phía sau.",
    "explanation": "Mất một cặp nucleotide làm thay đổi khung đọc bắt đầu từ bộ ba chứa vị trí đột biến, nên toàn bộ các bộ ba phía sau đều bị đọc lệch. Do đó trình tự amino acid thay đổi từ vị trí thứ 10 đến hết chuỗi (hoặc chuỗi ngắn lại, dài ra do xuất hiện hay mất bộ ba kết thúc). Các amino acid 1 đến 9 nằm trước vị trí đột biến nên giữ nguyên. Đột biến thay thế mới có thể chỉ đổi đúng một amino acid."
  },
  {
    "id": "B12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến vô nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đột biến thay thế cặp nucleotide làm codon UGG (tryptophan) trên mRNA thành codon UGA. Hậu quả đối với chuỗi polypeptide là gì?",
    "options": [
      "Chuỗi polypeptide dài hơn bình thường",
      "Chỉ một amino acid bị thay thế bằng amino acid khác",
      "Chuỗi polypeptide ngắn hơn bình thường do dịch mã kết thúc sớm",
      "Chuỗi polypeptide không thay đổi vì mã thoái hóa"
    ],
    "correctIndex": 2,
    "hint": "Hãy xác định UGA là bộ ba nào.",
    "explanation": "UGA là một trong ba bộ ba kết thúc (UAA, UAG, UGA) nên khi xuất hiện sớm ở giữa mRNA, ribosome dừng dịch mã tại đó và giải phóng chuỗi polypeptide ngắn hơn bình thường. Đây là đột biến vô nghĩa (nonsense), thường làm mất chức năng protein. Mã thoái hóa không giúp ở đây vì UGA không mã hóa amino acid. Đột biến nhầm nghĩa mới thay một amino acid bằng amino acid khác."
  },
  {
    "id": "B12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Thay đổi số liên kết hydrogen",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có A = 540 và G = 360 (tổng liên kết hydrogen H = 2160). Đột biến thay thế một cặp A-T bằng một cặp G-X. Gene đột biến có số liên kết hydrogen là:",
    "options": [
      "2163",
      "2160",
      "2159",
      "2161"
    ],
    "correctIndex": 3,
    "hint": "Cặp A-T có 2 liên kết hydrogen, cặp G-X có 3 liên kết hydrogen.",
    "explanation": "Ban đầu H = 2 × 540 + 3 × 360 = 2160. Sau đột biến: A = 539, G = 361 nên H = 2 × 539 + 3 × 361 = 1078 + 1083 = 2161. Nói cách khác, thay một cặp A-T (2 liên kết) bằng cặp G-X (3 liên kết) thì H tăng 1. Phương án 2159 là kết quả của đột biến ngược lại (thay G-X bằng A-T). Phương án 2160 là không thay đổi, phương án 2163 do cộng 3 thay vì 1."
  },
  {
    "id": "B12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nucleotide cung cấp cho gene đột biến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene bình thường có 2400 nucleotide, A = 480, G = 720. Gene đột biến do mất một cặp G-X, rồi nhân đôi 2 lần. Số nucleotide loại G môi trường cung cấp cho gene đột biến nhân đôi là:",
    "options": [
      "1438",
      "2876",
      "2157",
      "2160"
    ],
    "correctIndex": 2,
    "hint": "Tính G của gene đột biến, rồi nhân với (2^k − 1).",
    "explanation": "Mất một cặp G-X thì G = X = 720 − 1 = 719. Gene đột biến nhân đôi k = 2 lần cần số G tự do = 719 × (2² − 1) = 719 × 3 = 2157. Phương án 2160 = 720 × 3 dùng số G của gene ban đầu. Phương án 2876 = 719 × 4 tính cả G có sẵn trong gene ban đầu. Phương án 1438 = 719 × 2 do dùng hệ số 2 thay vì 3."
  },
  {
    "id": "B12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều dài và liên kết H sau đột biến thêm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene dài 4080 Å có tổng số liên kết hydrogen là 3120. Gene bị đột biến thêm một cặp A-T. Chiều dài và số liên kết hydrogen của gene đột biến lần lượt là:",
    "options": [
      "4083,4 Å và 3121",
      "4076,6 Å và 3118",
      "4083,4 Å và 3122",
      "4080 Å và 3122"
    ],
    "correctIndex": 2,
    "hint": "Thêm một cặp nucleotide làm tăng chiều dài 3,4 Å, thêm một cặp A-T tăng 2 liên kết hydrogen.",
    "explanation": "Mỗi cặp nucleotide dài 3,4 Å nên thêm một cặp làm chiều dài tăng từ 4080 lên 4080 + 3,4 = 4083,4 Å. Cặp A-T có 2 liên kết hydrogen nên H = 3120 + 2 = 3122. Phương án 3121 là kết quả của đột biến thay thế A-T bằng G-X chứ không phải thêm cặp. Phương án 4076,6 Å và 3118 ứng với mất một cặp A-T. Phương án 4080 Å giữ nguyên chiều dài, chỉ đúng với đột biến thay thế."
  },
  {
    "id": "B12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch khung và thoái hóa mã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một đoạn mRNA 5'-AUG UUU GAA CCC UGA-3' mã hóa chuỗi Met - Phe - Glu - Pro. Mất nucleotide U đầu tiên của bộ ba UUU thì 4 amino acid đầu tiên là Met - Leu - Asn - Pro. So với ban đầu, có bao nhiêu amino acid bị thay đổi?",
    "options": [
      "3",
      "4",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Đọc lại khung mới (AUG UUG AAC CCU GA...) và so sánh từng vị trí; chú ý tính thoái hóa của mã.",
    "explanation": "Sau khi mất U thứ tư, mRNA là AUG UUG AAC CCU GA... Các bộ ba mới: AUG (Met), UUG (Leu), AAC (Asn), CCU (Pro). So với chuỗi ban đầu Met - Phe - Glu - Pro: vị trí 2 Phe → Leu (đổi), vị trí 3 Glu → Asn (đổi), vị trí 4 vẫn là Pro vì CCC và CCU cùng mã hóa proline (mã thoái hóa), vị trí 1 giữ nguyên. Vậy có 2 amino acid bị thay đổi. Phương án 3 hoặc 4 quên hiện tượng thoái hóa ở bộ ba CCC → CCU."
  },
  {
    "id": "B12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu trúc nucleosome",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở sinh vật nhân thực, đơn vị cơ bản cấu trúc nên nhiễm sắc thể là nucleosome. Mỗi nucleosome gồm:",
    "options": [
      "8 phân tử histone được quấn quanh bởi một đoạn DNA dài 146 cặp nucleotide (khoảng 1¾ vòng)",
      "Một phân tử histone quấn quanh 8 đoạn DNA",
      "8 phân tử protein không histone quấn quanh 146 cặp nucleotide",
      "6 phân tử histone được quấn bởi 100 cặp nucleotide"
    ],
    "correctIndex": 0,
    "hint": "Lõi nucleosome là một khối protein histone, DNA quấn bên ngoài.",
    "explanation": "Mỗi nucleosome gồm lõi là 8 phân tử protein histone (2 phân tử mỗi loại H2A, H2B, H3, H4) và một đoạn DNA dài khoảng 146 cặp nucleotide quấn quanh lõi 1¾ vòng. Các nucleosome nối với nhau bằng đoạn DNA nối, tạo sợi cơ bản (đường kính 11 nm), sau đó cuộn xoắn thành sợi nhiễm sắc (30 nm) và các mức cuộn xoắn cao hơn. Các phương án khác sai số lượng histone hoặc sai thành phần protein."
  },
  {
    "id": "B12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Các dạng đột biến cấu trúc NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các dạng đột biến cấu trúc nhiễm sắc thể gồm:",
    "options": [
      "Mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn",
      "Mất đoạn, thêm cặp nucleotide, đảo đoạn, chuyển đoạn",
      "Thay thế cặp nucleotide, mất đoạn, lặp đoạn, đảo đoạn",
      "Lệch bội, đa bội, lặp đoạn, đảo đoạn"
    ],
    "correctIndex": 0,
    "hint": "Đột biến cấu trúc NST làm biến đổi một đoạn của nhiễm sắc thể, không thay đổi số lượng NST.",
    "explanation": "Đột biến cấu trúc NST có bốn dạng: mất đoạn (một đoạn bị mất), lặp đoạn (một đoạn lặp lại một hay nhiều lần), đảo đoạn (một đoạn đứt ra, quay 180° rồi nối lại) và chuyển đoạn (trao đổi đoạn trong một NST hoặc giữa các NST không tương đồng). Lệch bội và đa bội là đột biến số lượng NST. Thêm hoặc thay thế cặp nucleotide thuộc đột biến gene."
  },
  {
    "id": "B12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hội chứng mèo kêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội chứng mèo kêu (tiếng khóc của trẻ nghe như tiếng mèo kêu) ở người là do:",
    "options": [
      "Lặp đoạn trên nhiễm sắc thể số 13",
      "Thêm một nhiễm sắc thể số 21",
      "Mất một nhiễm sắc thể giới tính X",
      "Mất đoạn ở vai ngắn của nhiễm sắc thể số 5"
    ],
    "correctIndex": 3,
    "hint": "Đây là hội chứng do đột biến cấu trúc NST, dạng mất đoạn.",
    "explanation": "Hội chứng mèo kêu (cri-du-chat) do mất đoạn ở vai ngắn của NST số 5, bệnh nhân bị chậm phát triển trí tuệ, đầu nhỏ, khóc như mèo kêu. Thêm một NST 21 gây hội chứng Down (đột biến số lượng), mất một NST X gây hội chứng Turner (XO). Các phương án này đều không phải đột biến cấu trúc dạng mất đoạn như hội chứng mèo kêu."
  },
  {
    "id": "B12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận dạng đột biến đảo đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một NST có trình tự gene ABCDEFGH. Sau đột biến, NST có trình tự ABEDCFGH. Đây là dạng đột biến:",
    "options": [
      "Lặp đoạn DE",
      "Mất đoạn CD",
      "Đảo đoạn CDE",
      "Chuyển đoạn trên cùng một NST"
    ],
    "correctIndex": 2,
    "hint": "So sánh trình tự trước và sau, chú ý các gene vẫn còn đủ nhưng thứ tự bị đảo.",
    "explanation": "Trình tự ban đầu ABCDEFGH, sau đột biến ABEDCFGH. Các gene A, B, C, D, E, F, G, H vẫn đủ, chỉ có đoạn CDE bị đảo ngược thành EDC. Đây là đảo đoạn, không làm thay đổi số lượng gene mà chỉ làm thay đổi vị trí gene, có thể làm thay đổi hoạt động của gene. Nếu mất đoạn thì số gene giảm, lặp đoạn thì có gene lặp lại, chuyển đoạn thì có đoạn dời sang vị trí/NST khác."
  },
  {
    "id": "B12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận dạng đột biến lặp đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một NST có trình tự gene ABCDEFGH. Sau đột biến có trình tự ABCBCDEFGH. Dạng đột biến này là:",
    "options": [
      "Mất đoạn BC",
      "Lặp đoạn BC",
      "Đảo đoạn BC",
      "Chuyển đoạn BC"
    ],
    "correctIndex": 1,
    "hint": "Đếm số lần xuất hiện của từng gene sau đột biến.",
    "explanation": "Sau đột biến, các gene B và C xuất hiện hai lần (ABC BC DEFGH) còn các gene khác vẫn một lần, nên đây là đột biến lặp đoạn BC. Lặp đoạn làm tăng số lượng gene trên NST, có thể làm tăng hoặc giảm cường độ biểu hiện tính trạng. Đảo đoạn giữ nguyên số gene, mất đoạn làm giảm số gene, còn chuyển đoạn chuyển đoạn gene sang vị trí khác."
  },
  {
    "id": "B12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đột biến lặp đoạn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở đại mạch, đột biến lặp đoạn NST có ý nghĩa ứng dụng nào trong sản xuất?",
    "options": [
      "Làm giảm hoạt tính của enzyme amylase",
      "Làm tăng hoạt tính của enzyme amylase, có ý nghĩa trong công nghiệp sản xuất bia",
      "Làm cây không còn khả năng nảy mầm",
      "Làm tăng kích thước cả cây do tăng số NST"
    ],
    "correctIndex": 1,
    "hint": "Lặp đoạn có thể làm gene lặp lại nhiều lần, tăng sản phẩm của gene đó.",
    "explanation": "Ở đại mạch, đột biến lặp đoạn làm tăng số bản sao gene quy định enzyme amylase nên tăng hoạt tính enzyme này, có ý nghĩa trong công nghiệp sản xuất bia (thủy phân tinh bột malt thành đường). Lặp đoạn không làm giảm hoạt tính enzyme và cũng không làm tăng số NST; việc tăng kích thước cả cây thường liên quan đến đột biến đa bội, không phải lặp đoạn."
  },
  {
    "id": "B12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tính số histone từ chiều dài DNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đoạn DNA dài 4000 cặp nucleotide (kể cả đoạn nối) được cuộn thành các nucleosome. Biết mỗi nucleosome ứng với khoảng 200 cặp nucleotide và mỗi nucleosome có 8 phân tử histone. Tổng số phân tử histone là:",
    "options": [
      "320",
      "160",
      "20",
      "80"
    ],
    "correctIndex": 1,
    "hint": "Số nucleosome = 4000/200; mỗi nucleosome có 8 phân tử histone.",
    "explanation": "Số nucleosome = 4000/200 = 20. Mỗi nucleosome gồm lõi 8 phân tử histone nên tổng số histone = 20 × 8 = 160. Phương án 20 chỉ là số nucleosome. Phương án 80 do nhầm mỗi nucleosome có 4 phân tử histone, phương án 320 do nhân 16 phân tử histone mỗi nucleosome (hoặc gấp đôi số nucleosome)."
  },
  {
    "id": "B12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Giao tử cân bằng khi chuyển đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loài có 2n = 8. Ở cặp NST số 1 một NST bị mất đoạn (nhưng đoạn mất được gắn lên một NST của cặp số 2: chuyển đoạn không tương hỗ), các cặp NST còn lại bình thường. Cặp số 1 gồm 1 NST bình thường và 1 NST mất đoạn; cặp số 2 gồm 1 NST bình thường và 1 NST mang đoạn thêm. Giảm phân bình thường. Tỉ lệ giao tử cân bằng (không thừa, không thiếu vật chất di truyền) là:",
    "options": [
      "75%",
      "12,5%",
      "50%",
      "25%"
    ],
    "correctIndex": 2,
    "hint": "Giao tử cân bằng khi nhận cả hai NST bình thường hoặc cả hai NST đột biến (mất đoạn và mang đoạn thêm cùng nhau).",
    "explanation": "Mỗi cặp phân li cho giao tử mang NST bình thường (1/2) hoặc NST đột biến (1/2). Giao tử cân bằng gồm: (1) cả hai NST bình thường: 1/2 × 1/2 = 1/4; (2) cả hai NST đột biến (NST mất đoạn và NST mang đoạn chuyển đến) nên vẫn đủ vật chất: 1/2 × 1/2 = 1/4. Tổng = 1/4 + 1/4 = 1/2 = 50%. Phương án 25% chỉ tính giao tử bình thường mà quên giao tử mang cả hai NST đột biến; 75% do coi mọi giao tử có mang NST đột biến đều cân bằng; 12,5% do nhầm số loại giao tử (1/8)."
  },
  {
    "id": "B12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ lệ giao tử bình thường ở thể đột biến cấu trúc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cơ thể 2n = 6 có mỗi cặp NST đều là dị hợp về cấu trúc (một NST bình thường, một NST đột biến). Giảm phân bình thường, không trao đổi chéo. Tỉ lệ giao tử không mang NST đột biến nào là:",
    "options": [
      "50%",
      "12,5%",
      "25%",
      "87,5%"
    ],
    "correctIndex": 1,
    "hint": "Với mỗi cặp, xác suất chọn NST bình thường là 1/2; tích xác suất của 3 cặp.",
    "explanation": "Cơ thể có 3 cặp NST, mỗi cặp cho giao tử mang NST bình thường với xác suất 1/2. Xác suất giao tử không mang NST đột biến nào = (1/2)³ = 1/8 = 12,5%. Phương án 87,5% là tỉ lệ giao tử mang ít nhất một NST đột biến (1 − 1/8). Phương án 25% và 50% là do tính cho 2 cặp hoặc 1 cặp. Tổng số loại giao tử là 2³ = 8 với xác suất bằng nhau."
  },
  {
    "id": "B12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều dài DNA trong nhiễm sắc thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử DNA trong một NST của sinh vật nhân thực gồm 6 × 10⁸ cặp nucleotide. Chiều dài của phân tử DNA này (mỗi cặp nucleotide dài 3,4 Å) là:",
    "options": [
      "2,04 cm",
      "204 cm",
      "20,4 cm",
      "10,2 cm"
    ],
    "correctIndex": 2,
    "hint": "Chiều dài = số cặp nucleotide × 3,4 Å; đổi Å ra cm (1 Å = 10⁻⁸ cm).",
    "explanation": "L = 6 × 10⁸ × 3,4 Å = 2,04 × 10⁹ Å. Vì 1 Å = 10⁻⁸ cm nên L = 2,04 × 10⁹ × 10⁻⁸ = 20,4 cm. Như vậy DNA của một NST dài hàng chục cm nhưng được cuộn xoắn nhiều mức để nằm gọn trong nhân tế bào (NST dài chỉ vài micromet). Phương án 2,04 cm và 204 cm sai bậc 10 khi đổi đơn vị; phương án 10,2 cm là kết quả khi nhầm số cặp nucleotide là 3 × 10⁸."
  },
  {
    "id": "B12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phân biệt lệch bội và đa bội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đột biến lệch bội là đột biến làm thay đổi số lượng NST như thế nào?",
    "options": [
      "Làm tăng toàn bộ bộ NST lên số nguyên lần bộ đơn bội (lớn hơn 2n)",
      "Thay đổi số lượng NST ở một hoặc một số cặp NST tương đồng",
      "Làm thay đổi trình tự gene trên NST",
      "Làm mất hoàn toàn các NST giới tính"
    ],
    "correctIndex": 1,
    "hint": "Lệch bội chỉ xảy ra ở một vài cặp, không ảnh hưởng đồng loạt tất cả các cặp.",
    "explanation": "Lệch bội (dị bội) là sự thay đổi số lượng NST ở một hay một số cặp NST tương đồng, ví dụ thể một (2n − 1), thể ba (2n + 1), thể không (2n − 2). Việc tăng cả bộ NST lên bội số của n (3n, 4n,...) là đa bội. Thay đổi trình tự gene trên NST là đột biến cấu trúc (đảo đoạn). Mất hoàn toàn NST giới tính chỉ là một trường hợp riêng của lệch bội."
  },
  {
    "id": "B12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hội chứng Down",
    "category": "theory",
    "difficulty": "easy",
    "question": "Người mắc hội chứng Down có đặc điểm nào về bộ nhiễm sắc thể?",
    "options": [
      "Có 45 NST do mất NST giới tính X",
      "Có 3 NST X, tổng cộng 47 NST",
      "Có 3 NST số 21, tổng cộng 47 NST",
      "Có 1 NST số 21, tổng cộng 45 NST"
    ],
    "correctIndex": 2,
    "hint": "Hội chứng Down còn gọi là tam nhiễm sắc thể 21.",
    "explanation": "Hội chứng Down do thể ba ở cặp NST số 21 (2n + 1 = 47). Người bệnh có biểu hiện chậm phát triển trí tuệ, mắt xếch, cổ ngắn. Phương án một NST 21 là thể một, hiếm khi sống sót. Có 3 NST X (XXX) gây hội chứng siêu nữ, còn 45 NST do mất X (XO) là hội chứng Turner. Hãy nhớ: Down = 3 NST số 21."
  },
  {
    "id": "B12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hội chứng Turner",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội chứng Turner ở người có kiểu NST giới tính là:",
    "options": [
      "XYY (47 NST)",
      "XXY (47 NST)",
      "XO (45 NST)",
      "XXX (47 NST)"
    ],
    "correctIndex": 2,
    "hint": "Người mắc bệnh là nữ, thiếu một NST giới tính.",
    "explanation": "Hội chứng Turner có kiểu NST giới tính XO (2n − 1 = 45 NST), bệnh nhân là nữ, lùn, cổ ngắn, không có kinh nguyệt, vô sinh. XXY là hội chứng Klinefelter (nam, tinh hoàn nhỏ, vô sinh). XYY là hội chứng siêu nam, XXX là hội chứng siêu nữ. Các hội chứng này đều do lệch bội NST giới tính nhưng khác với Turner."
  },
  {
    "id": "B12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số NST thể ba kép",
    "category": "application",
    "difficulty": "medium",
    "question": "Một loài có bộ NST lưỡng bội 2n = 24. Số NST trong tế bào sinh dưỡng của thể ba kép (2n + 1 + 1) là:",
    "options": [
      "27",
      "26",
      "22",
      "25"
    ],
    "correctIndex": 1,
    "hint": "Thể ba kép có hai cặp NST khác nhau, mỗi cặp thừa một NST.",
    "explanation": "Thể ba kép là thể lệch bội có hai cặp NST, mỗi cặp thừa một chiếc: số NST = 2n + 1 + 1 = 24 + 2 = 26. Phương án 25 là số NST của thể ba (2n + 1). Phương án 27 ứng với thể ba ở ba cặp (2n + 1 + 1 + 1). Phương án 22 là số NST thể một kép (2n − 1 − 1) hoặc thể không (2n − 2)."
  },
  {
    "id": "B12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số dạng thể ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Một loài thực vật có bộ NST 2n = 24. Có thể xuất hiện tối đa bao nhiêu dạng thể ba khác nhau (2n + 1) ở loài này?",
    "options": [
      "24",
      "13",
      "25",
      "12"
    ],
    "correctIndex": 3,
    "hint": "Thể ba có thể xảy ra ở bất kì cặp NST nào; số cặp NST = n.",
    "explanation": "Số cặp NST tương đồng n = 24/2 = 12. Mỗi cặp có thể thừa một NST tạo một dạng thể ba riêng, nên số dạng thể ba tối đa bằng số cặp NST = 12. Phương án 24 là số NST lưỡng bội, phương án 25 là số NST của một thể ba, phương án 13 do nhầm n + 1. Tương tự, số dạng thể một tối đa cũng là 12, và số dạng thể ba kép là C(12,2) = 66."
  },
  {
    "id": "B12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giao tử của thể tứ bội",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể tứ bội có kiểu gene AAaa giảm phân bình thường cho các loại giao tử lưỡng bội. Tỉ lệ giao tử aa là:",
    "options": [
      "1/6",
      "1/2",
      "1/4",
      "4/6"
    ],
    "correctIndex": 0,
    "hint": "Chọn 2 trong 4 allele (A1, A2, a1, a2), có 6 cách chọn cặp.",
    "explanation": "Từ 4 allele A1, A2, a1, a2 chọn 2 allele cho một giao tử có C(4,2) = 6 cách: A1A2 (AA) có 1 cách; a1a2 (aa) có 1 cách; còn lại 4 cách cho Aa. Tỉ lệ giao tử là 1 AA : 4 Aa : 1 aa. Vậy giao tử aa chiếm 1/6. Phương án 1/4 là kết quả của việc coi AAaa như Aa. Phương án 4/6 là tỉ lệ giao tử Aa. Phương án 1/2 sai vì quên rằng các allele được chọn ngẫu nhiên theo cặp."
  },
  {
    "id": "B12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số NST của thể tam bội",
    "category": "application",
    "difficulty": "medium",
    "question": "Loài thực vật có bộ NST lưỡng bội 2n = 14. Cho cây tứ bội (4n) lai với cây lưỡng bội (2n), cả hai giảm phân bình thường. Số NST trong tế bào sinh dưỡng của cây F1 là bao nhiêu?",
    "options": [
      "28",
      "35",
      "14",
      "21"
    ],
    "correctIndex": 3,
    "hint": "Cây 4n cho giao tử 2n, cây 2n cho giao tử n; cộng hai loại giao tử.",
    "explanation": "Với n = 7: cây tứ bội 4n = 28 cho giao tử 2n = 14 NST; cây lưỡng bội 2n = 14 cho giao tử n = 7 NST. Hợp tử F1 có 14 + 7 = 21 NST (thể tam bội 3n), thường bất thụ do không tạo được giao tử bình thường (các NST không phân li đều trong giảm phân). Phương án 28 là 4n, 14 là 2n, 35 là 5n, đều không phải kết quả của phép lai."
  },
  {
    "id": "B12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lai tứ bội AAaa × AAaa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa tự thụ phấn (giảm phân bình thường, giao tử 2n có khả năng thụ tinh). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 trội : 1 lặn",
      "35 trội : 1 lặn",
      "11 trội : 1 lặn",
      "3 trội : 1 lặn"
    ],
    "correctIndex": 1,
    "hint": "Kiểu hình lặn chỉ gồm cây aaaa, được tạo từ hai giao tử aa.",
    "explanation": "Giao tử AAaa: 1/6 AA : 4/6 Aa : 1/6 aa. Cây lặn aaaa chỉ xuất hiện khi cả hai giao tử đều là aa: 1/6 × 1/6 = 1/36. Do đó tỉ lệ trội = 35/36; kiểu hình 35 trội : 1 lặn. Phương án 3 : 1 chỉ đúng với Aa × Aa lưỡng bội. Phương án 11 : 1 thu được từ phép lai AAaa × Aaaa. Phương án 1 : 1 là tỉ lệ của phép lai phân tích khác."
  },
  {
    "id": "B12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lai tứ bội AAaa × Aaaa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa lai với cây tứ bội Aaaa (giảm phân bình thường, giao tử 2n thụ tinh bình thường). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "5 trội : 1 lặn",
      "11 trội : 1 lặn",
      "35 trội : 1 lặn",
      "3 trội : 1 lặn"
    ],
    "correctIndex": 1,
    "hint": "Tìm giao tử aa của mỗi cây: AAaa cho 1/6 aa; Aaaa cho giao tử Aa và aa với tỉ lệ 1 : 1.",
    "explanation": "AAaa cho giao tử aa với tỉ lệ 1/6. Aaaa (A, a1, a2, a3) cho 6 cách chọn cặp: A với a (3 cách) tạo Aa = 3/6 = 1/2 và a với a (3 cách) tạo aa = 1/2. Kiểu hình lặn aaaa = 1/6 × 1/2 = 1/12; kiểu hình trội = 11/12. Tỉ lệ 11 trội : 1 lặn. Phương án 35 : 1 là của AAaa × AAaa. Phương án 5 : 1 và 3 : 1 do tính sai tỉ lệ giao tử aa."
  },
  {
    "id": "B12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Không phân li ở giảm phân I",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tế bào sinh tinh có kiểu gene AaBb (hai cặp gene trên hai cặp NST khác nhau) giảm phân; ở giảm phân I cặp Aa không phân li, giảm phân II bình thường, cặp Bb phân li bình thường. Các giao tử có thể được tạo ra từ tế bào này là:",
    "options": [
      "Aa và O",
      "AaB và b hoặc Aab và B",
      "AB, Ab, aB, ab",
      "AaB, Aab, B, b"
    ],
    "correctIndex": 1,
    "hint": "Một tế bào sinh tinh chỉ tạo 4 tinh trùng thuộc tối đa 2 loại.",
    "explanation": "Ở giảm phân I cặp Aa không phân li nên một tế bào con nhận cả A và a (đã nhân đôi), tế bào con kia không nhận allele nào của cặp này. Cặp Bb phân li bình thường: tế bào con thứ nhất nhận B (hoặc b), tế bào con kia nhận b (hoặc B). Giảm phân II tạo 4 giao tử: 2 giao tử AaB và 2 giao tử b, hoặc 2 giao tử Aab và 2 giao tử B. Một tế bào sinh tinh chỉ cho một trong hai trường hợp, nên không thể tạo đồng thời cả 4 loại AaB, Aab, B, b. AB, Ab, aB, ab là giao tử bình thường của nhiều tế bào."
  },
  {
    "id": "B12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng thông tin di truyền",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trình tự đúng của dòng thông tin di truyền ở mức phân tử trong tế bào (theo quan điểm trung tâm) là:",
    "options": [
      "Protein → RNA → DNA",
      "DNA → RNA → protein",
      "RNA → DNA → protein",
      "DNA → protein → RNA"
    ],
    "correctIndex": 1,
    "hint": "Phiên mã tạo RNA từ DNA, dịch mã tạo protein từ RNA.",
    "explanation": "Thông tin di truyền ở dạng trình tự nucleotide của DNA được phiên mã thành mRNA, rồi mRNA được dịch mã thành chuỗi polypeptide (protein), tức DNA → RNA → protein. Ở một số virus có hiện tượng phiên mã ngược (RNA → DNA) nhưng không phải trình tự phổ biến. Protein không thể trở thành khuôn tạo RNA hay DNA."
  },
  {
    "id": "B12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Bộ ba đối mã và bộ ba mã sao",
    "category": "exam",
    "difficulty": "easy",
    "question": "tRNA mang methionine có anticodon (bộ ba đối mã) là:",
    "options": [
      "3'-TAC-5'",
      "3'-GUA-5'",
      "3'-AUG-5'",
      "3'-UAC-5'"
    ],
    "correctIndex": 3,
    "hint": "Anticodon bắt cặp bổ sung, đối song song với codon 5'-AUG-3' trên mRNA.",
    "explanation": "Codon mở đầu trên mRNA là 5'-AUG-3'. Anticodon bổ sung và đối song song là 3'-UAC-5' (A-U, U-A, G-C đọc ngược chiều). Phương án 3'-TAC-5' là bộ ba trên mạch gốc của gene (DNA có T, không phải U). Phương án 3'-AUG-5' trùng với codon, không bổ sung. Phương án 3'-GUA-5' là sai thứ tự vì không bổ sung với AUG."
  },
  {
    "id": "B12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đa bội ở thực vật và động vật",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đột biến đa bội thường gặp phổ biến ở nhóm sinh vật nào?",
    "options": [
      "Vi khuẩn",
      "Thực vật",
      "Động vật có xương sống bậc cao",
      "Động vật có vú"
    ],
    "correctIndex": 1,
    "hint": "Thực vật có thể sinh sản vô tính và tự thụ phấn nên cơ thể đa bội vẫn duy trì được.",
    "explanation": "Đa bội phổ biến ở thực vật (nhiều loài cây trồng như lúa mì, bông, khoai tây là đa bội) vì thực vật có thể sinh sản vô tính, tự thụ phấn nên cơ thể đa bội vẫn sinh sản được. Ở động vật, đa bội rất hiếm vì ảnh hưởng đến cơ chế xác định giới tính, cân bằng gene, dễ gây chết. Vi khuẩn không có NST thật sự nên không có khái niệm đa bội như sinh vật nhân thực."
  },
  {
    "id": "B12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Nucleotide cung cấp cho nhân đôi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gene có 3000 nucleotide nhân đôi liên tiếp 3 lần. Tổng số nucleotide tự do môi trường cung cấp cho quá trình nhân đôi là:",
    "options": [
      "18000",
      "24000",
      "9000",
      "21000"
    ],
    "correctIndex": 3,
    "hint": "Số nucleotide cần cung cấp = N × (2^k − 1).",
    "explanation": "Số nucleotide môi trường cung cấp = N × (2³ − 1) = 3000 × 7 = 21000. Đó là số nucleotide dùng để tạo các mạch mới (tổng cộng 8 gene con có 24000 nucleotide, trừ đi 3000 nucleotide của gene ban đầu). Phương án 24000 là tổng nucleotide của các gene con. Phương án 18000 = 3000 × 6 và 9000 = 3000 × 3 do dùng sai công thức."
  },
  {
    "id": "B12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Amino acid môi trường cung cấp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 3000 nucleotide (coi toàn bộ gene là trình tự mã hóa, kể cả bộ ba kết thúc) phiên mã 2 lần, mỗi phân tử mRNA có 5 ribosome trượt qua một lượt. Tổng số amino acid môi trường cung cấp cho quá trình dịch mã là:",
    "options": [
      "4990",
      "9980",
      "4980",
      "5000"
    ],
    "correctIndex": 0,
    "hint": "Số amino acid cung cấp cho một chuỗi = N/6 − 1 (kể cả amino acid mở đầu); nhân với tổng số chuỗi.",
    "explanation": "mRNA có 1500 ribonucleotide, tức 500 bộ ba, trong đó 1 bộ ba kết thúc không mã hóa amino acid, nên mỗi chuỗi cần 499 amino acid môi trường cung cấp (kể cả Met mở đầu). Số chuỗi polypeptide = 2 × 5 = 10. Tổng = 499 × 10 = 4990. Phương án 4980 = 498 × 10 là số amino acid của chuỗi hoàn chỉnh (sau khi cắt Met). Phương án 5000 là 500 × 10 tính cả bộ ba kết thúc. Phương án 9980 là kết quả khi nhân 2 lần nữa."
  },
  {
    "id": "B12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Mất ba cặp nucleotide liên tiếp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Gene bị đột biến mất 3 cặp nucleotide liên tiếp ứng với đúng một bộ ba nằm ở giữa vùng mã hóa. Hậu quả đối với chuỗi polypeptide là:",
    "options": [
      "Chuỗi polypeptide bị mất hoàn toàn chức năng và ngắn đi nhiều",
      "Chuỗi polypeptide không thay đổi",
      "Chuỗi polypeptide mất 1 amino acid, các amino acid còn lại giữ nguyên",
      "Toàn bộ amino acid phía sau vị trí đột biến thay đổi"
    ],
    "correctIndex": 2,
    "hint": "Mất đúng một bộ ba thì khung đọc phía sau vẫn được giữ nguyên.",
    "explanation": "Mất 3 cặp nucleotide liên tiếp ứng với đúng một bộ ba thì khung đọc không bị lệch: các bộ ba trước và sau vẫn nguyên, chỉ thiếu một amino acid trong chuỗi polypeptide. Nếu mất 1 hoặc 2 cặp nucleotide thì khung đọc bị lệch (dịch khung) làm thay đổi toàn bộ amino acid phía sau. Chuỗi polypeptide chắc chắn thay đổi (ngắn đi 1 amino acid), và chưa thể kết luận mất hoàn toàn chức năng."
  },
  {
    "id": "B12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Số NST đơn ở kì sau nguyên phân của thể một",
    "category": "exam",
    "difficulty": "medium",
    "question": "Loài có 2n = 14. Một tế bào sinh dưỡng của thể một đang ở kì sau của nguyên phân. Số NST đơn trong tế bào là:",
    "options": [
      "28",
      "26",
      "14",
      "13"
    ],
    "correctIndex": 1,
    "hint": "Thể một có 2n − 1 NST; ở kì sau nguyên phân, mỗi NST kép tách thành hai NST đơn.",
    "explanation": "Thể một có 2n − 1 = 13 NST (kép) trước khi bước vào kì sau. Ở kì sau nguyên phân, các NST kép tách tâm động thành 2 NST đơn nên số NST đơn trong tế bào là 13 × 2 = 26. Phương án 13 là số NST ở kì đầu, kì giữa (kép). Phương án 28 là số NST đơn ở kì sau của tế bào bình thường (2n) khi 2n = 14 gấp đôi. Phương án 14 là số NST của tế bào lưỡng bội bình thường."
  },
  {
    "id": "B12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Nucleotide cung cấp cho gene đột biến thay thế",
    "category": "exam",
    "difficulty": "hard",
    "question": "Gene dài 5100 Å, có A chiếm 20% tổng số nucleotide. Đột biến thay thế một cặp G-X bằng một cặp A-T. Gene đột biến nhân đôi 3 lần. Số nucleotide loại A môi trường cung cấp là:",
    "options": [
      "4207",
      "4200",
      "4808",
      "3606"
    ],
    "correctIndex": 0,
    "hint": "Tính số A của gene bình thường, cộng 1 cho gene đột biến, rồi nhân với (2^k − 1).",
    "explanation": "N = 2L/3,4 = 3000; A = 20% × 3000 = 600 (G = 900). Thay một cặp G-X bằng A-T làm A = 601, G = 899. Gene đột biến nhân đôi 3 lần cần cung cấp A = 601 × (2³ − 1) = 601 × 7 = 4207. Phương án 4200 = 600 × 7 dùng số A của gene bình thường. Phương án 4808 = 601 × 8 tính cả A của gene ban đầu. Phương án 3606 = 601 × 6 do dùng sai hệ số."
  },
  {
    "id": "B12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đếm bộ ba chứa nucleotide A",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trên mRNA có 4 loại ribonucleotide A, U, G, X. Có bao nhiêu loại bộ ba chứa ít nhất một nucleotide loại A?",
    "options": [
      "37",
      "27",
      "48",
      "16"
    ],
    "correctIndex": 0,
    "hint": "Lấy tổng số bộ ba trừ số bộ ba không chứa A (chỉ dùng U, G, X).",
    "explanation": "Tổng số bộ ba là 4³ = 64. Số bộ ba không chứa A (chỉ lập từ U, G, X) là 3³ = 27. Vậy số bộ ba chứa ít nhất một A là 64 − 27 = 37. Phương án 27 chính là số bộ ba không chứa A. Phương án 16 là 4² còn 48 là 64 − 16, đều không đúng với cách đếm bộ ba theo phép bù."
  },
  {
    "id": "B12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lai tứ bội với lưỡng bội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa lai với cây lưỡng bội aa, các cây giảm phân bình thường (giao tử 2n của cây tứ bội, giao tử n của cây lưỡng bội). Tỉ lệ kiểu hình ở đời con (tam bội) là:",
    "options": [
      "1 trội : 1 lặn",
      "5 trội : 1 lặn",
      "35 trội : 1 lặn",
      "11 trội : 1 lặn"
    ],
    "correctIndex": 1,
    "hint": "Kiểu hình lặn là aaa, được tạo từ giao tử aa của cây 4n và giao tử a của cây 2n.",
    "explanation": "AAaa cho giao tử 1/6 AA : 4/6 Aa : 1/6 aa; cây aa cho giao tử a. Đời con: 1/6 AAa : 4/6 Aaa : 1/6 aaa. Kiểu hình lặn aaa = 1/6, kiểu hình trội = 5/6, tức 5 trội : 1 lặn. Phương án 11 : 1 và 35 : 1 là kết quả của các phép lai tứ bội × tứ bội. Phương án 1 : 1 sai vì chỉ đúng với phép lai phân tích lưỡng bội Aa × aa."
  },
  {
    "id": "B12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nghiên cứu của Mendel",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương pháp nghiên cứu di truyền độc đáo của Mendel là gì?",
    "options": [
      "Phương pháp lai tế bào xôma",
      "Phương pháp nghiên cứu trẻ đồng sinh",
      "Phương pháp phân tích các thế hệ lai",
      "Phương pháp nghiên cứu phả hệ"
    ],
    "correctIndex": 2,
    "hint": "Mendel tạo dòng thuần chủng, lai, theo dõi từng cặp tính trạng qua các thế hệ và phân tích bằng thống kê.",
    "explanation": "Mendel dùng phương pháp phân tích các thế hệ lai gồm: tạo dòng thuần chủng về từng tính trạng; lai các dòng thuần chủng khác nhau; theo dõi sự biểu hiện từng tính trạng ở F1, F2, F3; dùng toán xác suất thống kê xử lí kết quả; đưa ra giả thuyết và kiểm chứng bằng lai phân tích. Nghiên cứu phả hệ, trẻ đồng sinh dùng ở người, còn lai tế bào xôma là kĩ thuật hiện đại không phải của Mendel."
  },
  {
    "id": "B12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Nội dung quy luật phân li",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nội dung của quy luật phân li của Mendel là:",
    "options": [
      "Các gene nằm trên cùng một NST thường di truyền cùng nhau",
      "Mỗi tính trạng do một cặp allele quy định, các allele của bố mẹ phân li đồng đều về các giao tử, mỗi giao tử chỉ chứa một allele của cặp",
      "Các cặp allele phân li độc lập với nhau trong quá trình hình thành giao tử",
      "Tính trạng do gene trong tế bào chất quy định di truyền theo dòng mẹ"
    ],
    "correctIndex": 1,
    "hint": "Quy luật phân li chỉ xét sự phân li của một cặp allele.",
    "explanation": "Theo quy luật phân li, mỗi tính trạng do một cặp allele quy định; khi giảm phân hai allele của cặp phân li đồng đều về các giao tử nên mỗi giao tử chỉ mang một allele. Nội dung 'các cặp allele phân li độc lập' là quy luật phân li độc lập, 'gene cùng NST di truyền cùng nhau' là liên kết gene, còn di truyền theo dòng mẹ liên quan gene ngoài nhân. Cần phân biệt các quy luật dựa vào số cặp tính trạng và vị trí gene."
  },
  {
    "id": "B12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ ở F2 khi trội hoàn toàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi lai hai cơ thể thuần chủng khác nhau về một cặp tính trạng tương phản (trội hoàn toàn), tỉ lệ kiểu gene và kiểu hình ở F2 lần lượt là:",
    "options": [
      "9 : 3 : 3 : 1 và 1 : 1 : 1 : 1",
      "3 : 1 và 1 : 2 : 1",
      "1 : 2 : 1 và 3 : 1",
      "1 : 1 và 1 : 1"
    ],
    "correctIndex": 2,
    "hint": "F1 dị hợp Aa tự thụ hoặc giao phấn với nhau cho 4 tổ hợp giao tử.",
    "explanation": "F1 có kiểu gene Aa. Khi F1 × F1: Aa × Aa → 1 AA : 2 Aa : 1 aa (tỉ lệ kiểu gene 1 : 2 : 1). Vì A trội hoàn toàn nên AA và Aa cùng kiểu hình trội, kiểu hình là 3 trội : 1 lặn. Phương án đảo thứ tự hai tỉ lệ là nhầm lẫn thường gặp. Tỉ lệ 1 : 1 gặp ở phép lai phân tích, còn 9 : 3 : 3 : 1 gặp khi xét hai cặp tính trạng phân li độc lập."
  },
  {
    "id": "B12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ dị hợp trong số kiểu hình trội",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, allele A quy định hoa đỏ trội hoàn toàn so với a quy định hoa trắng. Cho các cây hoa đỏ dị hợp tự thụ phấn. Trong số các cây hoa đỏ ở đời con, tỉ lệ cây dị hợp là:",
    "options": [
      "3/4",
      "1/3",
      "2/3",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Aa × Aa → 1 AA : 2 Aa : 1 aa; chỉ xét nhóm kiểu hình đỏ (A-).",
    "explanation": "Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa. Cây hoa đỏ (A-) gồm AA và Aa với tỉ lệ 1/4 + 2/4 = 3/4. Tỉ lệ dị hợp trong số cây hoa đỏ = (2/4)/(3/4) = 2/3. Phương án 1/2 là tỉ lệ Aa trong toàn bộ đời con (không xét điều kiện). Phương án 3/4 là tỉ lệ cây hoa đỏ. Phương án 1/3 là tỉ lệ cây đồng hợp trội AA trong số cây hoa đỏ."
  },
  {
    "id": "B12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép lai phân tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cây hoa đỏ (A-) lai với cây hoa trắng (aa), đời con thu được 50% cây hoa đỏ và 50% cây hoa trắng. Kiểu gene của cây hoa đỏ đem lai là:",
    "options": [
      "Aa",
      "AA hoặc Aa tùy trường hợp",
      "aa",
      "AA"
    ],
    "correctIndex": 0,
    "hint": "Cây hoa trắng aa chỉ cho giao tử a, nên kiểu hình đời con phản ánh giao tử của cây hoa đỏ.",
    "explanation": "Cây hoa trắng aa chỉ cho giao tử a. Đời con có cây hoa trắng (aa) nên cây hoa đỏ phải cho được giao tử a, và có cả hoa đỏ nên cho cả giao tử A: kiểu gene Aa. Tỉ lệ Aa × aa → 1 Aa : 1 aa (1 đỏ : 1 trắng). Nếu cây đỏ là AA thì 100% đời con đỏ. Phương án aa sai vì cây đỏ không thể có kiểu gene aa. Phương án cuối sai vì kết quả đã xác định được duy nhất kiểu gene Aa."
  },
  {
    "id": "B12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Trội không hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở hoa phấn, allele A quy định hoa đỏ, a quy định hoa trắng, kiểu gene Aa cho hoa hồng (trội không hoàn toàn). Cho cây hoa hồng lai với cây hoa trắng, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 hoa hồng : 1 hoa trắng",
      "3 hoa đỏ : 1 hoa trắng",
      "100% hoa hồng",
      "1 hoa đỏ : 2 hoa hồng : 1 hoa trắng"
    ],
    "correctIndex": 0,
    "hint": "Viết sơ đồ lai Aa × aa và đọc kiểu hình tương ứng với từng kiểu gene.",
    "explanation": "Aa (hồng) × aa (trắng) cho đời con 1 Aa : 1 aa, kiểu hình 1 hoa hồng : 1 hoa trắng (kiểu hình phản ánh đúng kiểu gene nên tỉ lệ kiểu hình bằng tỉ lệ kiểu gene). Tỉ lệ 1 đỏ : 2 hồng : 1 trắng xuất hiện khi lai Aa × Aa. Tỉ lệ 3 : 1 chỉ đúng khi trội hoàn toàn. Kết quả 100% hồng ứng với phép lai AA × aa."
  },
  {
    "id": "B12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất nhiều con",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho Aa × Aa (A trội hoàn toàn). Xác suất để 3 cá thể con được sinh ra đều có kiểu hình trội là:",
    "options": [
      "9/16",
      "3/4",
      "27/64",
      "1/64"
    ],
    "correctIndex": 2,
    "hint": "Xác suất một con có kiểu hình trội là 3/4; các lần sinh độc lập nhau.",
    "explanation": "Aa × Aa cho đời con kiểu hình trội với xác suất 3/4. Ba lần sinh là biến cố độc lập nên xác suất cả 3 con đều trội = (3/4)³ = 27/64. Phương án 9/16 là xác suất 2 con trội. Phương án 3/4 chỉ cho một con. Phương án 1/64 là xác suất cả 3 con đều lặn (1/4)³."
  },
  {
    "id": "B12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tự thụ phấn các cây hoa đỏ F2",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, hoa đỏ (A) trội hoàn toàn so với hoa trắng (a). Ở F2 thu được 3 đỏ : 1 trắng. Lấy tất cả các cây hoa đỏ F2 cho tự thụ phấn. Tỉ lệ cây hoa trắng ở đời sau là:",
    "options": [
      "1/6",
      "1/9",
      "1/3",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Cây hoa đỏ F2 gồm 1/3 AA và 2/3 Aa; chỉ cây Aa tự thụ mới tạo cây aa.",
    "explanation": "Cây hoa đỏ F2 gồm 1/3 AA : 2/3 Aa. AA tự thụ cho 100% AA (không cho cây trắng). Aa tự thụ cho 1/4 aa. Vậy tỉ lệ cây hoa trắng ở đời sau = 2/3 × 1/4 = 1/6. Phương án 1/4 là kết quả nếu coi tất cả cây đỏ là Aa. Phương án 1/3 là tỉ lệ Aa trong cây hoa đỏ nhầm với tỉ lệ cây trắng. Phương án 1/9 là kết quả khi giao phấn ngẫu nhiên, không phải tự thụ."
  },
  {
    "id": "B12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giao phấn ngẫu nhiên các cây hoa đỏ F2",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, hoa đỏ (A) trội hoàn toàn so với hoa trắng (a). Lấy tất cả các cây hoa đỏ ở F2 (từ F1 Aa tự thụ) cho giao phấn ngẫu nhiên với nhau. Tỉ lệ cây hoa trắng ở đời sau là:",
    "options": [
      "1/4",
      "1/9",
      "4/9",
      "1/6"
    ],
    "correctIndex": 1,
    "hint": "Tính tần số giao tử a của quần thể cây hoa đỏ F2 (1/3 AA : 2/3 Aa), rồi bình phương.",
    "explanation": "Cây hoa đỏ F2: 1/3 AA : 2/3 Aa. Tần số giao tử a = 2/3 × 1/2 = 1/3, giao tử A = 2/3. Giao phấn ngẫu nhiên: tỉ lệ aa = (1/3)² = 1/9. Phương án 1/6 là kết quả của tự thụ phấn. Phương án 1/4 là tỉ lệ aa của Aa × Aa. Phương án 4/9 là tỉ lệ kiểu gene Aa (2 × 2/3 × 1/3 = 4/9) chứ không phải aa."
  },
  {
    "id": "B12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con bạch tạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh bạch tạng ở người do allele lặn nằm trên NST thường quy định. Một cặp vợ chồng bình thường đều có kiểu gene dị hợp. Xác suất để họ sinh hai người con, trong đó một người bình thường và một người bị bạch tạng (không phân biệt thứ tự) là:",
    "options": [
      "3/16",
      "9/16",
      "1/4",
      "3/8"
    ],
    "correctIndex": 3,
    "hint": "Xác suất con bình thường là 3/4, con bạch tạng là 1/4; có hai thứ tự sinh khác nhau.",
    "explanation": "Aa × Aa cho con bình thường (A-) với xác suất 3/4 và con bạch tạng (aa) với xác suất 1/4. Hai con gồm một người bình thường và một người bạch tạng có hai thứ tự sinh (bình thường trước hoặc sau), nên xác suất = 2 × (3/4) × (1/4) = 6/16 = 3/8. Phương án 3/16 chỉ tính một thứ tự sinh. Phương án 9/16 là xác suất hai con đều bình thường. Phương án 1/4 là xác suất con đầu bạch tạng."
  },
  {
    "id": "B12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nội dung quy luật phân li độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện nghiệm đúng của quy luật phân li độc lập của Mendel là:",
    "options": [
      "Các cặp gene nằm trên NST giới tính",
      "Các gene quy định các tính trạng nằm trên cùng một cặp NST",
      "Mỗi tính trạng do nhiều gene tương tác quy định",
      "Mỗi gene quy định một tính trạng, các cặp gene nằm trên các cặp NST tương đồng khác nhau"
    ],
    "correctIndex": 3,
    "hint": "Các cặp gene phân li độc lập chỉ khi chúng không cùng nằm trên một NST.",
    "explanation": "Quy luật phân li độc lập nghiệm đúng khi mỗi gene quy định một tính trạng và các cặp gene nằm trên các cặp NST tương đồng khác nhau, nên sự phân li của cặp NST này không phụ thuộc vào cặp NST kia. Gene cùng nằm trên một NST sẽ di truyền liên kết, còn tính trạng do nhiều gene tương tác là tương tác gene. Gene trên NST giới tính tuân theo quy luật di truyền liên kết giới tính."
  },
  {
    "id": "B12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Số kiểu gene của phép lai hai cặp gene",
    "category": "application",
    "difficulty": "easy",
    "question": "Phép lai AaBb × AaBb (các gene phân li độc lập) cho đời con có bao nhiêu loại kiểu gene?",
    "options": [
      "6",
      "4",
      "16",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Mỗi cặp Aa × Aa cho 3 kiểu gene; nhân số kiểu gene của hai cặp.",
    "explanation": "Aa × Aa cho 3 kiểu gene (AA, Aa, aa), Bb × Bb cho 3 kiểu gene (BB, Bb, bb). Do phân li độc lập, số kiểu gene = 3 × 3 = 9. Phương án 4 là số loại kiểu hình (9 : 3 : 3 : 1 có 4 loại). Phương án 16 là số tổ hợp giao tử (4 × 4). Phương án 6 do cộng 3 + 3, nhầm quy tắc nhân."
  },
  {
    "id": "B12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Số loại giao tử",
    "category": "application",
    "difficulty": "easy",
    "question": "Một cơ thể có kiểu gene AaBbDd (các gene phân li độc lập, giảm phân bình thường) cho tối đa bao nhiêu loại giao tử?",
    "options": [
      "16",
      "6",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Mỗi cặp dị hợp cho 2 loại giao tử, nhân số loại giao tử của các cặp.",
    "explanation": "Mỗi cặp gene dị hợp cho 2 loại giao tử (A, a; B, b; D, d). Với 3 cặp dị hợp phân li độc lập, số loại giao tử = 2³ = 8 (ABD, ABd, AbD, Abd, aBD, aBd, abD, abd). Phương án 6 do cộng 2 + 2 + 2. Phương án 4 là số loại giao tử của hai cặp dị hợp. Phương án 16 là 2⁴, tức số loại giao tử khi có 4 cặp dị hợp."
  },
  {
    "id": "B12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ kiểu hình ba cặp gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phép lai AaBbDd × AaBbDd (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể mang kiểu hình trội về cả 3 tính trạng (A-B-D-) ở đời con là:",
    "options": [
      "1/64",
      "27/64",
      "9/64",
      "3/64"
    ],
    "correctIndex": 1,
    "hint": "Tính xác suất kiểu hình trội của từng cặp (3/4) rồi nhân.",
    "explanation": "Mỗi cặp dị hợp tự thụ cho kiểu hình trội với xác suất 3/4. Vì các cặp gene phân li độc lập nên tỉ lệ A-B-D- = (3/4)³ = 27/64. Phương án 9/64 là tỉ lệ kiểu hình trội 2 tính trạng và lặn 1 tính trạng ứng với một kiểu cụ thể (A-B-dd). Phương án 3/64 là tỉ lệ kiểu hình A-bbdd (một trội, hai lặn cụ thể). Phương án 1/64 là aabbdd."
  },
  {
    "id": "B12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ kiểu gene dị hợp 3 cặp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phép lai AaBbDd × AabbDd (các gene phân li độc lập). Tỉ lệ kiểu gene AaBbDd ở đời con là:",
    "options": [
      "3/8",
      "1/8",
      "1/16",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Xét từng cặp: Aa × Aa → Aa; Bb × bb → Bb; Dd × Dd → Dd; rồi nhân xác suất.",
    "explanation": "Aa × Aa cho Aa với xác suất 1/2. Bb × bb cho Bb với xác suất 1/2. Dd × Dd cho Dd với xác suất 1/2. Do phân li độc lập, tỉ lệ AaBbDd = 1/2 × 1/2 × 1/2 = 1/8. Phương án 1/16 sai do nhầm tỉ lệ Bb. Phương án 1/4 là tích của hai cặp. Phương án 3/8 là tỉ lệ nhóm có hai cặp dị hợp, không phải một kiểu gene cụ thể."
  },
  {
    "id": "B12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Số kiểu gene ba cặp gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Phép lai AaBbDd × AaBbDd (phân li độc lập) cho đời con có bao nhiêu loại kiểu gene?",
    "options": [
      "18",
      "27",
      "8",
      "64"
    ],
    "correctIndex": 1,
    "hint": "Mỗi cặp Aa × Aa cho 3 kiểu gene; có 3 cặp.",
    "explanation": "Mỗi cặp gene dị hợp × dị hợp cho 3 loại kiểu gene (đồng hợp trội, dị hợp, đồng hợp lặn). Với 3 cặp phân li độc lập, số kiểu gene = 3³ = 27. Phương án 8 là số loại kiểu hình (2³) và cũng là số loại giao tử. Phương án 64 là số tổ hợp giao tử (8 × 8). Phương án 18 do tính 3 × 3 × 2 nhầm cặp thứ ba."
  },
  {
    "id": "B12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép lai phân tích hai cặp gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở đậu Hà Lan, hạt vàng (A) trội so với hạt xanh (a), hạt trơn (B) trội so với hạt nhăn (b); hai cặp gene phân li độc lập. Cho cây hạt vàng, trơn dị hợp hai cặp gene lai phân tích. Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 vàng trơn : 1 xanh nhăn",
      "9 : 3 : 3 : 1",
      "3 vàng trơn : 1 xanh nhăn",
      "1 vàng trơn : 1 vàng nhăn : 1 xanh trơn : 1 xanh nhăn"
    ],
    "correctIndex": 3,
    "hint": "Cây lặn aabb chỉ cho một loại giao tử ab nên kiểu hình đời con phản ánh bốn loại giao tử của cây AaBb.",
    "explanation": "Cây AaBb cho 4 loại giao tử AB, Ab, aB, ab với tỉ lệ bằng nhau, cây lặn aabb chỉ cho giao tử ab. Đời con: 1 AaBb (vàng trơn) : 1 Aabb (vàng nhăn) : 1 aaBb (xanh trơn) : 1 aabb (xanh nhăn). Tỉ lệ 9 : 3 : 3 : 1 là kết quả của AaBb × AaBb. Phương án 3 : 1 xuất hiện khi chỉ xét một cặp tính trạng. Phương án 1 : 1 chỉ có hai kiểu hình sẽ xuất hiện khi liên kết gene hoàn toàn."
  },
  {
    "id": "B12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tự thụ phấn cây vàng trơn F2",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, A hạt vàng trội so với a hạt xanh, B hạt trơn trội so với b hạt nhăn; các gene phân li độc lập. Lấy tất cả các cây hạt vàng, trơn ở F2 (của phép lai AABB × aabb) cho tự thụ phấn. Tỉ lệ hạt xanh, nhăn ở đời sau là:",
    "options": [
      "1/4",
      "1/9",
      "1/16",
      "1/36"
    ],
    "correctIndex": 3,
    "hint": "Cây vàng trơn F2 gồm AABB (1/9), AaBB (2/9), AABb (2/9), AaBb (4/9); chỉ AaBb tự thụ tạo được aabb.",
    "explanation": "Cây A-B- ở F2 chiếm 9/16 và trong số đó AaBb chiếm 4/9 (AABB 1/9, AaBB 2/9, AABb 2/9). Chỉ AaBb tự thụ mới cho cây aabb với xác suất 1/16. Vậy tỉ lệ hạt xanh, nhăn ở đời sau = 4/9 × 1/16 = 1/36. Phương án 1/16 sai vì coi tất cả cây vàng trơn đều là AaBb. Phương án 1/9 là tỉ lệ cây thuần chủng AABB trong số cây vàng trơn. Phương án 1/4 là tỉ lệ cây lặn về một cặp gene khi Aa hoặc Bb tự thụ, không phải kiểu hình lặn cả hai cặp aabb."
  },
  {
    "id": "B12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểu hình hai trội một lặn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai AaBbDd × AaBbdd (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể có kiểu hình hai tính trạng trội và một tính trạng lặn ở đời con là:",
    "options": [
      "3/8",
      "27/64",
      "9/32",
      "15/32"
    ],
    "correctIndex": 3,
    "hint": "Có ba trường hợp: A-B-dd, A-bbD-, aaB-D-; tính từng trường hợp rồi cộng.",
    "explanation": "Xác suất trội/lặn từng cặp: Aa × Aa: A- = 3/4, aa = 1/4; Bb × Bb: B- = 3/4, bb = 1/4; Dd × dd: D- = 1/2, dd = 1/2. Hai trội một lặn gồm: A-B-dd = 3/4 × 3/4 × 1/2 = 9/32; A-bbD- = 3/4 × 1/4 × 1/2 = 3/32; aaB-D- = 1/4 × 3/4 × 1/2 = 3/32. Tổng = 9/32 + 3/32 + 3/32 = 15/32. Phương án 9/32 chỉ là một trường hợp. Phương án 27/64 là tỉ lệ A-B-D- của AaBbDd × AaBbDd. Phương án 3/8 = 12/32 do bỏ sót một phần."
  },
  {
    "id": "B12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất dị hợp hai trong ba cặp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây AaBbDd tự thụ phấn (các gene phân li độc lập). Ở đời con, tỉ lệ cá thể dị hợp về đúng hai cặp gene là:",
    "options": [
      "3/4",
      "1/4",
      "1/8",
      "3/8"
    ],
    "correctIndex": 3,
    "hint": "Mỗi cặp dị hợp với xác suất 1/2 và đồng hợp với xác suất 1/2; chọn 2 trong 3 cặp để dị hợp.",
    "explanation": "Với mỗi cặp, Aa × Aa cho Aa với xác suất 1/2 và đồng hợp (AA hoặc aa) với xác suất 1/2. Chọn 2 trong 3 cặp dị hợp có C(3,2) = 3 cách. Tỉ lệ = 3 × (1/2)² × (1/2) = 3/8. Phương án 1/8 là tỉ lệ dị hợp cả ba cặp hoặc đồng hợp cả ba cặp. Phương án 1/4 và 3/4 không khớp với cách tính tổ hợp bội ba."
  },
  {
    "id": "B12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác bổ sung",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở đậu thơm, màu hoa đỏ xuất hiện khi có mặt đồng thời hai gene trội A và B, các kiểu gene còn lại cho hoa trắng. Đây là hiện tượng nào?",
    "options": [
      "Tương tác cộng gộp",
      "Tương tác bổ sung giữa các gene không allele",
      "Trội không hoàn toàn",
      "Gene đa hiệu"
    ],
    "correctIndex": 1,
    "hint": "Hai gene trội cần phối hợp với nhau mới tạo ra kiểu hình mới.",
    "explanation": "Khi hai gene không allele phối hợp với nhau quy định một kiểu hình mới (hoa đỏ cần có cả A và B) là tương tác bổ sung, cho tỉ lệ kiểu hình 9 : 7 ở F2. Tương tác cộng gộp là các gene đóng góp hiệu ứng cộng dồn vào tính trạng số lượng. Gene đa hiệu là một gene chi phối nhiều tính trạng. Trội không hoàn toàn liên quan đến một cặp allele."
  },
  {
    "id": "B12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Gene đa hiệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng một gene quy định nhiều tính trạng khác nhau được gọi là:",
    "options": [
      "Liên kết gene",
      "Tương tác bổ sung",
      "Tương tác cộng gộp",
      "Gene đa hiệu"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: một đột biến ở gene quy định hemoglobin ở người gây ra nhiều biểu hiện bệnh khác nhau.",
    "explanation": "Gene đa hiệu là hiện tượng một gene ảnh hưởng đến nhiều tính trạng. Ví dụ, đột biến gene HbA thành HbS gây bệnh hồng cầu hình liềm, kéo theo thiếu máu, tổn thương tim, thận, lách,... Tương tác bổ sung và cộng gộp là nhiều gene cùng chi phối một tính trạng. Liên kết gene là các gene cùng nằm trên một NST di truyền cùng nhau."
  },
  {
    "id": "B12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác cộng gộp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tương tác cộng gộp thường chi phối loại tính trạng nào sau đây?",
    "options": [
      "Các tính trạng do gene trong tế bào chất",
      "Các tính trạng liên kết với giới tính",
      "Các tính trạng chất lượng như nhóm máu",
      "Các tính trạng số lượng như chiều cao cây, sản lượng sữa"
    ],
    "correctIndex": 3,
    "hint": "Hiệu ứng của các allele trội cộng dồn lại, tạo ra nhiều mức biểu hiện liên tục.",
    "explanation": "Trong tương tác cộng gộp, mỗi allele trội (của các gene không allele) đóng góp một lượng như nhau vào tính trạng, nên kiểu hình phụ thuộc số allele trội. Cách di truyền này chi phối các tính trạng số lượng như chiều cao cây, sản lượng sữa, khối lượng hạt, màu da ở người. Nhóm máu là tính trạng chất lượng, gene ngoài nhân và liên kết giới tính có quy luật di truyền riêng."
  },
  {
    "id": "B12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Lai phân tích tương tác bổ sung 9:7",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, màu hoa do hai cặp gene phân li độc lập tương tác bổ sung: A-B- cho hoa đỏ, các kiểu gene còn lại cho hoa trắng. Cho cây AaBb lai phân tích, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 hoa đỏ : 3 hoa trắng",
      "1 hoa đỏ : 1 hoa trắng",
      "9 hoa đỏ : 7 hoa trắng",
      "3 hoa đỏ : 1 hoa trắng"
    ],
    "correctIndex": 0,
    "hint": "Lai phân tích AaBb × aabb cho 4 kiểu gene với tỉ lệ bằng nhau; chỉ AaBb là hoa đỏ.",
    "explanation": "AaBb × aabb cho 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb. Chỉ AaBb có đủ cả A và B nên hoa đỏ (1/4); Aabb, aaBb, aabb đều hoa trắng (3/4). Tỉ lệ 1 đỏ : 3 trắng. Tỉ lệ 9 : 7 là kết quả của AaBb × AaBb. Tỉ lệ 3 : 1 hay 1 : 1 không khớp vì sơ đồ lai phân tích cho tổ hợp 4 loại kiểu gene bằng nhau."
  },
  {
    "id": "B12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Át chế trội 12:3:1",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bí ngô, gene A át chế sự biểu hiện của gene B và b (kiểu gene A- cho quả trắng); aaB- cho quả vàng; aabb cho quả xanh. Cho AaBb × AaBb, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "9 trắng : 3 vàng : 4 xanh",
      "9 trắng : 6 vàng : 1 xanh",
      "15 trắng : 1 xanh",
      "12 trắng : 3 vàng : 1 xanh"
    ],
    "correctIndex": 3,
    "hint": "Gộp các nhóm kiểu gene A-B- và A-bb cùng kiểu hình trắng.",
    "explanation": "AaBb × AaBb cho 9 A-B- : 3 A-bb : 3 aaB- : 1 aabb. Vì A át chế nên A-B- và A-bb đều trắng (9 + 3 = 12/16); aaB- vàng (3/16); aabb xanh (1/16). Tỉ lệ 12 : 3 : 1. Tỉ lệ 9 : 3 : 4 là của kiểu át chế lặn, 9 : 6 : 1 của bổ sung, 15 : 1 của cộng gộp, nên không khớp với dữ kiện đề."
  },
  {
    "id": "B12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác bổ sung 9:6:1",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bí, hình dạng quả do hai gene không allele tương tác: A-B- quả dẹt; A-bb và aaB- quả tròn; aabb quả dài. Cho cây AaBb tự thụ phấn, tỉ lệ cây có quả tròn ở đời con là:",
    "options": [
      "3/8",
      "9/16",
      "1/16",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Quả tròn gồm hai nhóm kiểu gene A-bb và aaB-, mỗi nhóm chiếm 3/16.",
    "explanation": "AaBb tự thụ cho 9 A-B- (dẹt) : 3 A-bb : 3 aaB- : 1 aabb. Quả tròn gồm A-bb và aaB- nên chiếm 3/16 + 3/16 = 6/16 = 3/8. Tỉ lệ kiểu hình 9 dẹt : 6 tròn : 1 dài. Phương án 9/16 là tỉ lệ quả dẹt. Phương án 1/16 là tỉ lệ quả dài. Phương án 1/4 là tỉ lệ sai không khớp với các nhóm kiểu gene."
  },
  {
    "id": "B12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Lai phân tích tương tác cộng gộp 15:1",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài, màu hạt do hai cặp gene cộng gộp: chỉ cần có ít nhất một allele trội (A hoặc B) thì hạt đỏ, kiểu gene aabb hạt trắng (F2 phân li 15 đỏ : 1 trắng). Cho F1 AaBb lai phân tích, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 hạt đỏ : 3 hạt trắng",
      "15 hạt đỏ : 1 hạt trắng",
      "1 hạt đỏ : 1 hạt trắng",
      "3 hạt đỏ : 1 hạt trắng"
    ],
    "correctIndex": 3,
    "hint": "Lai phân tích cho 4 loại kiểu gene với tỉ lệ bằng nhau; chỉ aabb là hạt trắng.",
    "explanation": "AaBb × aabb cho 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb. Ba kiểu gene đầu có ít nhất một allele trội nên hạt đỏ (3/4); chỉ aabb hạt trắng (1/4). Tỉ lệ 3 đỏ : 1 trắng. Tỉ lệ 1 : 3 là của tương tác bổ sung 9 : 7 khi lai phân tích. Tỉ lệ 15 : 1 là kết quả của F1 × F1, không phải lai phân tích."
  },
  {
    "id": "B12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác cộng gộp theo số allele trội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài, chiều cao cây do hai cặp gene phân li độc lập tương tác cộng gộp; mỗi allele trội làm cây cao thêm 5 cm, cây aabb cao 100 cm. Cho AaBb × AaBb, tỉ lệ cây cao 110 cm ở đời con là:",
    "options": [
      "1/16",
      "1/4",
      "1/2",
      "3/8"
    ],
    "correctIndex": 3,
    "hint": "Cây cao 110 cm có 2 allele trội; đếm số kiểu gene có đúng 2 allele trội.",
    "explanation": "Cây cao 110 cm = 100 + 2 × 5 nên có 2 allele trội. Các kiểu gene có đúng 2 allele trội: AAbb (1/16), aaBB (1/16), AaBb (4/16). Tổng = 6/16 = 3/8. Phân bố chiều cao ở F2: 100 cm (1/16), 105 cm (4/16), 110 cm (6/16), 115 cm (4/16), 120 cm (1/16). Phương án 1/4 là tỉ lệ cây 105 cm hoặc 115 cm, 1/16 là tỉ lệ cây cao nhất (AABB) hoặc thấp nhất, 1/2 không khớp."
  },
  {
    "id": "B12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Cộng gộp ba cặp gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Màu da ở người do 3 cặp gene phân li độc lập tương tác cộng gộp, mỗi allele trội làm da sẫm thêm như nhau. Bố mẹ đều có kiểu gene AaBbDd. Xác suất sinh con có đúng 5 allele trội là:",
    "options": [
      "15/64",
      "3/32",
      "5/32",
      "1/64"
    ],
    "correctIndex": 1,
    "hint": "Tổng số allele ở đời con là 6; số tổ hợp có k allele trội là C(6,k) trên 64.",
    "explanation": "Mỗi bố mẹ AaBbDd cho 8 loại giao tử, tổng số tổ hợp = 64. Số allele trội tối đa của con là 6; số cách chọn 5 allele trội trong 6 vị trí là C(6,5) = 6. Xác suất = 6/64 = 3/32. Phương án 15/64 = C(6,2)/64 là tỉ lệ có 2 hoặc 4 allele trội; 1/64 là con có đủ 6 hoặc 0 allele trội; 5/32 = 10/64 không đúng với phân bố nhị thức C(6,k)."
  },
  {
    "id": "B12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Cây đỏ F2 tự thụ cho toàn hoa đỏ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung (A-B- đỏ; các kiểu gene còn lại trắng). F1 AaBb tự thụ cho F2. Lấy ngẫu nhiên một cây hoa đỏ F2 cho tự thụ phấn. Xác suất để toàn bộ đời con đều hoa đỏ là:",
    "options": [
      "1/16",
      "1/9",
      "4/9",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "Đời con toàn hoa đỏ chỉ khi cây đỏ F2 có kiểu gene AABB; tìm tỉ lệ AABB trong số cây A-B-.",
    "explanation": "Cây hoa đỏ F2 gồm 9 kiểu tổ hợp: AABB (1), AaBB (2), AABb (2), AaBb (4). Cây tự thụ cho toàn hoa đỏ khi đồng hợp trội cả hai cặp (AABB) - các cây còn lại tự thụ đều tạo ra một phần cây hoa trắng. Xác suất lấy được AABB = 1/9. Phương án 1/16 là tỉ lệ AABB trong tổng F2, không phải trong số cây hoa đỏ. Phương án 1/3 là tỉ lệ cây đồng hợp một cặp, phương án 4/9 là tỉ lệ AaBb."
  },
  {
    "id": "B12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Nhóm gene liên kết",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở một loài lưỡng tính (không có cặp NST giới tính) có bộ NST lưỡng bội 2n = 8, số nhóm gene liên kết tối đa là:",
    "options": [
      "2",
      "4",
      "8",
      "16"
    ],
    "correctIndex": 1,
    "hint": "Số nhóm gene liên kết bằng số NST trong bộ đơn bội (n) đối với loài không phân biệt giới tính.",
    "explanation": "Các gene nằm trên cùng một NST tạo thành một nhóm gene liên kết, nên số nhóm gene liên kết bằng số cặp NST tương đồng, tức bộ NST đơn bội n. Với 2n = 8 thì n = 4, có 4 nhóm gene liên kết. Phương án 8 là số NST lưỡng bội. Phương án 2 và 16 không ứng với số cặp NST. Ở loài có NST giới tính XY thì số nhóm liên kết là n + 1 (vì X và Y chứa các gene khác nhau)."
  },
  {
    "id": "B12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa của liên kết gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng liên kết gene hoàn toàn có ý nghĩa nào sau đây?",
    "options": [
      "Làm tăng số biến dị tổ hợp",
      "Hạn chế biến dị tổ hợp, duy trì sự ổn định của nhóm tính trạng tốt",
      "Làm tăng tần số đột biến gene",
      "Làm giảm số lượng nhiễm sắc thể"
    ],
    "correctIndex": 1,
    "hint": "Các gene cùng nằm trên một NST di truyền cùng nhau nên không tổ hợp lại độc lập.",
    "explanation": "Khi các gene liên kết hoàn toàn trên cùng một NST, chúng luôn đi cùng nhau qua các thế hệ nên hạn chế sự xuất hiện biến dị tổ hợp và duy trì sự ổn định của loài. Nhờ đó người ta có thể chọn được những nhóm tính trạng tốt di truyền cùng nhau. Biến dị tổ hợp tăng lên khi có phân li độc lập hoặc hoán vị gene. Liên kết gene không làm tăng đột biến cũng không thay đổi số lượng NST."
  },
  {
    "id": "B12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết hoàn toàn ở ruồi giấm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở ruồi giấm, liên kết gene hoàn toàn (không có hoán vị gene) xảy ra ở giới nào?",
    "options": [
      "Ruồi đực",
      "Ruồi cái",
      "Không xảy ra ở giới nào",
      "Cả ruồi đực và ruồi cái"
    ],
    "correctIndex": 0,
    "hint": "Morgan phát hiện hoán vị gene khi lai phân tích ruồi cái F1.",
    "explanation": "Ở ruồi giấm, hoán vị gene chỉ xảy ra ở giới cái nên ruồi đực chỉ cho giao tử liên kết (liên kết hoàn toàn). Do đó khi lai phân tích ruồi đực F1 dị hợp hai cặp gene liên kết đều chỉ thu được hai kiểu hình với tỉ lệ 1 : 1. Ở tằm dâu thì ngược lại, hoán vị chỉ xảy ra ở giới đực. Các phương án khác không phù hợp với kết quả thí nghiệm của Morgan."
  },
  {
    "id": "B12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép lai hai cơ thể dị hợp đều",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, A thân xám trội hoàn toàn so với a thân đen; B cánh dài trội hoàn toàn so với b cánh cụt; hai gene liên kết hoàn toàn. Cho ruồi AB/ab × AB/ab, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "3 xám, dài : 1 đen, cụt",
      "1 xám, cụt : 2 xám, dài : 1 đen, dài",
      "1 xám, dài : 1 đen, cụt",
      "9 xám, dài : 3 xám, cụt : 3 đen, dài : 1 đen, cụt"
    ],
    "correctIndex": 0,
    "hint": "Mỗi bên bố mẹ chỉ cho 2 loại giao tử liên kết AB và ab với tỉ lệ bằng nhau.",
    "explanation": "AB/ab cho 2 loại giao tử AB và ab (1 : 1). Đời con: 1 AB/AB : 2 AB/ab : 1 ab/ab, kiểu hình 3 xám, dài : 1 đen, cụt. Phương án 1 : 1 là kết quả lai phân tích AB/ab × ab/ab. Phương án 9 : 3 : 3 : 1 chỉ xuất hiện khi hai gene phân li độc lập. Phương án 1 : 2 : 1 xuất hiện ở phép lai Ab/aB × Ab/aB liên kết hoàn toàn."
  },
  {
    "id": "B12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép lai Ab/aB",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cây dị hợp chéo Ab/aB tự thụ phấn (liên kết hoàn toàn; A, B trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "9 : 3 : 3 : 1",
      "1 : 1 : 1 : 1",
      "3 A-B- : 1 aabb",
      "1 A-bb : 2 A-B- : 1 aaB-"
    ],
    "correctIndex": 3,
    "hint": "Ab/aB cho hai loại giao tử Ab và aB; viết sơ đồ lai và đọc kiểu hình từng kiểu gene.",
    "explanation": "Ab/aB cho giao tử Ab và aB (1 : 1). Đời con: 1 Ab/Ab (A-bb) : 2 Ab/aB (A-B-) : 1 aB/aB (aaB-). Do đó kiểu hình 1 A-bb : 2 A-B- : 1 aaB-. Không xuất hiện kiểu hình aabb vì không có giao tử ab. Tỉ lệ 3 : 1 chỉ có ở AB/ab × AB/ab; 1 : 1 : 1 : 1 và 9 : 3 : 3 : 1 là kết quả khi phân li độc lập, không phải liên kết hoàn toàn."
  },
  {
    "id": "B12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Lai phân tích liên kết hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Lai phân tích cây AB/ab (liên kết hoàn toàn) với cây ab/ab thì đời con có tỉ lệ kiểu hình là:",
    "options": [
      "1 A-B- : 1 aabb",
      "1 A-bb : 1 aaB-",
      "1 : 1 : 1 : 1",
      "3 : 1"
    ],
    "correctIndex": 0,
    "hint": "Cây ab/ab chỉ cho giao tử ab; cây AB/ab cho 2 loại giao tử liên kết.",
    "explanation": "AB/ab cho giao tử AB và ab (1 : 1) khi liên kết hoàn toàn; cây ab/ab cho giao tử ab. Đời con: 1 AB/ab (A-B-) : 1 ab/ab (aabb). Nếu phân li độc lập mới có tỉ lệ 1 : 1 : 1 : 1. Phương án 3 : 1 thuộc phép lai giữa hai cơ thể dị hợp. Phương án 1 A-bb : 1 aaB- không thể xảy ra vì cần giao tử hoán vị Ab và aB."
  },
  {
    "id": "B12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Số loại giao tử khi vừa liên kết vừa phân li độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể AB/ab Dd (hai gene A, B liên kết hoàn toàn trên một NST; gene D nằm trên NST khác) giảm phân bình thường cho tối đa bao nhiêu loại giao tử?",
    "options": [
      "8",
      "2",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Hai gene liên kết hoàn toàn tính như một gene dị hợp cho 2 loại giao tử; nhân với số loại giao tử của cặp Dd.",
    "explanation": "Cặp AB/ab liên kết hoàn toàn cho 2 loại giao tử (AB, ab). Cặp Dd cho 2 loại giao tử (D, d). Do hai nhóm phân li độc lập nên số loại giao tử = 2 × 2 = 4: ABD, ABd, abD, abd. Phương án 8 sai vì coi A, B phân li độc lập. Phương án 2 bỏ qua cặp Dd. Phương án 6 do cộng thay vì nhân."
  },
  {
    "id": "B12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết hoàn toàn kết hợp phân li độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai AB/ab Dd × AB/ab Dd (hai gene A, B liên kết hoàn toàn; D phân li độc lập; trội hoàn toàn). Tỉ lệ kiểu hình A-B-dd ở đời con là:",
    "options": [
      "1/16",
      "9/16",
      "3/8",
      "3/16"
    ],
    "correctIndex": 3,
    "hint": "Tính riêng tỉ lệ A-B- (từ AB/ab × AB/ab) và tỉ lệ dd (từ Dd × Dd), rồi nhân.",
    "explanation": "AB/ab × AB/ab liên kết hoàn toàn cho 3/4 A-B- : 1/4 aabb. Dd × Dd cho 1/4 dd và 3/4 D-. Tỉ lệ A-B-dd = 3/4 × 1/4 = 3/16. Phương án 9/16 là tỉ lệ A-B-D- (3/4 × 3/4). Phương án 1/16 là tỉ lệ aabbdd. Phương án 3/8 là tổng hai kiểu hình A-B-dd và aabbD- (3/16 + 3/16), không đúng với yêu cầu."
  },
  {
    "id": "B12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Lai Ab/aB × AB/ab",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai Ab/aB × AB/ab (liên kết hoàn toàn ở cả hai bên; A, B trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 A-bb : 2 A-B- : 1 aabb",
      "3 A-B- : 1 aabb",
      "2 A-B- : 1 A-bb : 1 aaB-",
      "1 A-B- : 1 aabb"
    ],
    "correctIndex": 2,
    "hint": "Ab/aB cho giao tử Ab, aB; AB/ab cho giao tử AB, ab; tổ hợp 4 loại kiểu gene mỗi loại 1/4.",
    "explanation": "Ab/aB cho giao tử Ab, aB (1/2 mỗi loại); AB/ab cho giao tử AB, ab (1/2 mỗi loại). Tổ hợp: AB/Ab (A-B-), AB/aB (A-B-), Ab/ab (A-bb), aB/ab (aaB-), mỗi loại 1/4. Do đó 2 A-B- : 1 A-bb : 1 aaB-. Không có kiểu hình aabb vì không có giao tử ab × ab (Ab/aB không cho ab). Các phương án khác chứa aabb hoặc tỉ lệ sai."
  },
  {
    "id": "B12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Số kiểu gene tối đa của hai gene liên kết",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene A có 2 allele (A, a), gene B có 2 allele (B, b) cùng nằm trên một cặp NST thường. Số kiểu gene tối đa trong quần thể về hai gene này là:",
    "options": [
      "9",
      "16",
      "4",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Có 4 loại NST khác nhau (AB, Ab, aB, ab); số kiểu gene là số cách chọn 2 NST (có lặp) từ 4 loại.",
    "explanation": "Hai gene liên kết trên một cặp NST tạo ra 4 loại NST (AB, Ab, aB, ab). Số kiểu gene = số tổ hợp của 2 NST chọn từ 4 loại có lặp: 4 × (4 + 1)/2 = 10 (4 kiểu đồng hợp và 6 kiểu dị hợp). Phương án 9 là số kiểu gene khi hai gene phân li độc lập (3 × 3) hoặc bỏ sót kiểu dị hợp chéo/đều. Phương án 16 là số tổ hợp có xét thứ tự, phương án 4 là số loại giao tử."
  },
  {
    "id": "B12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ chế hoán vị gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoán vị gene xảy ra do hiện tượng nào trong giảm phân?",
    "options": [
      "Trao đổi chéo giữa các chromatid không phải chị em của cặp NST tương đồng ở kì đầu giảm phân I",
      "Trao đổi chéo giữa hai chromatid chị em của cùng một NST ở kì đầu giảm phân II",
      "Sự không phân li của cặp NST tương đồng ở giảm phân I",
      "Sự phân li độc lập của các cặp NST ở kì sau giảm phân I"
    ],
    "correctIndex": 0,
    "hint": "Trao đổi chéo xảy ra khi các NST kép tương đồng tiếp hợp với nhau.",
    "explanation": "Ở kì đầu giảm phân I, các NST kép tương đồng bắt cặp (tiếp hợp) và có thể trao đổi các đoạn tương ứng giữa các chromatid không chị em, làm các allele đổi vị trí và tạo giao tử mang tổ hợp gene mới (giao tử hoán vị). Trao đổi giữa các chromatid chị em không tạo tổ hợp mới vì chúng giống nhau. Không phân li gây đột biến lệch bội, còn phân li độc lập là cơ chế của quy luật Mendel."
  },
  {
    "id": "B12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tần số hoán vị gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát biểu nào về tần số hoán vị gene là đúng?",
    "options": [
      "Luôn bằng 50% với mọi cặp gene trên cùng NST",
      "Không vượt quá 50%, và các gene nằm càng xa nhau thì tần số hoán vị càng lớn",
      "Không phụ thuộc khoảng cách giữa các gene",
      "Luôn lớn hơn 50% khi các gene nằm gần nhau"
    ],
    "correctIndex": 1,
    "hint": "Xác suất trao đổi chéo xảy ra giữa hai gene tăng theo khoảng cách giữa chúng.",
    "explanation": "Tần số hoán vị gene (f) phản ánh khoảng cách tương đối giữa các gene trên NST: các gene càng xa nhau thì khả năng xảy ra trao đổi chéo giữa chúng càng cao nên f càng lớn, nhưng f không vượt quá 50% vì mỗi tế bào chỉ có một nửa số giao tử là hoán vị trong trường hợp tối đa. Các gene nằm gần nhau thì f nhỏ, liên kết chặt. Nếu f = 50% thì kết quả giống phân li độc lập."
  },
  {
    "id": "B12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị centiMorgan",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai gene cách nhau 18 cM trên một NST. Tần số hoán vị gene giữa hai gene này xấp xỉ là:",
    "options": [
      "18%",
      "36%",
      "9%",
      "82%"
    ],
    "correctIndex": 0,
    "hint": "Đơn vị bản đồ di truyền: 1 cM tương ứng 1% tần số hoán vị.",
    "explanation": "Một đơn vị bản đồ (1 centiMorgan, cM) ứng với 1% tần số hoán vị gene. Vậy khoảng cách 18 cM tương ứng tần số hoán vị 18%. Phương án 9% là một nửa (số này hay nhầm với tần số mỗi loại giao tử hoán vị Ab hoặc aB). Phương án 36% là gấp đôi, còn 82% là tỉ lệ giao tử liên kết (100% − 18%)."
  },
  {
    "id": "B12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ giao tử hoán vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gene AB/ab giảm phân với tần số hoán vị gene 20%. Tỉ lệ giao tử Ab là:",
    "options": [
      "5%",
      "20%",
      "40%",
      "10%"
    ],
    "correctIndex": 3,
    "hint": "Giao tử hoán vị gồm hai loại bằng nhau (Ab và aB), tổng bằng tần số hoán vị f.",
    "explanation": "Tần số hoán vị f = 20% là tổng tỉ lệ các giao tử hoán vị (Ab + aB). Hai loại này bằng nhau nên mỗi loại = f/2 = 10%. Các giao tử liên kết AB và ab chiếm 80%, mỗi loại 40%. Phương án 20% là tổng giao tử hoán vị. Phương án 40% là tỉ lệ giao tử liên kết AB hoặc ab. Phương án 5% do chia f cho 4 sai."
  },
  {
    "id": "B12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Giao tử của dị hợp chéo",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gene Ab/aB giảm phân với tần số hoán vị gene 30%. Tỉ lệ giao tử ab là:",
    "options": [
      "35%",
      "70%",
      "15%",
      "30%"
    ],
    "correctIndex": 2,
    "hint": "Với dị hợp chéo, AB và ab là giao tử hoán vị; Ab và aB là giao tử liên kết.",
    "explanation": "Ab/aB là dị hợp chéo nên các giao tử liên kết là Ab và aB (mỗi loại (1 − f)/2 = 35%), các giao tử hoán vị là AB và ab (mỗi loại f/2 = 15%). Vậy giao tử ab = 15%. Phương án 35% là tỉ lệ giao tử liên kết Ab hoặc aB. Phương án 30% là tổng giao tử hoán vị (AB + ab). Phương án 70% là tổng giao tử liên kết (Ab + aB)."
  },
  {
    "id": "B12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Lai phân tích có hoán vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Lai phân tích ruồi giấm cái AB/ab có tần số hoán vị gene 18% với ruồi đực ab/ab. Tỉ lệ kiểu hình aabb (đen, cụt) ở đời con là:",
    "options": [
      "41%",
      "9%",
      "18%",
      "82%"
    ],
    "correctIndex": 0,
    "hint": "Kiểu hình aabb xuất hiện từ giao tử ab của cái (giao tử liên kết) kết hợp với ab của đực.",
    "explanation": "Ruồi cái AB/ab cho giao tử liên kết AB = ab = (1 − 0,18)/2 = 41% và giao tử hoán vị Ab = aB = 9%. Ruồi đực ab/ab chỉ cho giao tử ab nên kiểu hình aabb = tỉ lệ giao tử ab của cái = 41%. Tỉ lệ kiểu hình đời con: 41% A-B- : 41% aabb : 9% A-bb : 9% aaB-. Phương án 9% là tỉ lệ kiểu hình hoán vị. Phương án 18% là f, phương án 82% là tổng kiểu hình liên kết."
  },
  {
    "id": "B12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị chỉ xảy ra ở một giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, cho ruồi cái AB/ab (f = 20%) lai với ruồi đực AB/ab (hoán vị không xảy ra ở ruồi đực). Tỉ lệ kiểu hình A-B- ở đời con là:",
    "options": [
      "75%",
      "66%",
      "50%",
      "70%"
    ],
    "correctIndex": 3,
    "hint": "Tính tỉ lệ aabb = ab(cái) × ab(đực), rồi A-B- = 50% + aabb.",
    "explanation": "Ruồi cái cho giao tử ab = 40%; ruồi đực chỉ cho giao tử AB và ab (mỗi loại 50%). aabb = 40% × 50% = 20%. Với hai gene dị hợp, tỉ lệ A-B- = 50% + %aabb = 50% + 20% = 70%. Phương án 66% là kết quả khi hoán vị xảy ra ở cả hai giới (0,5 + 0,16). Phương án 75% là tỉ lệ khi không có hoán vị ở cả hai bên theo cách coi như phân li độc lập, phương án 50% sai công thức."
  },
  {
    "id": "B12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính tần số hoán vị từ số liệu thí nghiệm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lai phân tích ruồi giấm cái F1 thân xám, cánh dài với ruồi đực thân đen, cánh cụt thu được: 965 xám, dài; 944 đen, cụt; 206 xám, cụt; 185 đen, dài. Tần số hoán vị gene là:",
    "options": [
      "83%",
      "8,5%",
      "41,5%",
      "17%"
    ],
    "correctIndex": 3,
    "hint": "Tần số hoán vị = số cá thể có kiểu hình tái tổ hợp / tổng số cá thể thu được.",
    "explanation": "Tổng số cá thể = 965 + 944 + 206 + 185 = 2300. Kiểu hình tái tổ hợp (do hoán vị) là xám, cụt (206) và đen, dài (185): 206 + 185 = 391. Tần số hoán vị f = 391/2300 = 0,17 = 17%. Phương án 41,5% là tỉ lệ mỗi kiểu hình liên kết. Phương án 8,5% là tỉ lệ mỗi kiểu hình hoán vị. Phương án 83% là tổng tỉ lệ kiểu hình liên kết (965 + 944)/2300."
  },
  {
    "id": "B12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị ở hai giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây AB/ab tự thụ phấn, tần số hoán vị gene 20% xảy ra như nhau ở cả hai giới. Tỉ lệ kiểu hình A-bb ở đời con là:",
    "options": [
      "16%",
      "9%",
      "25%",
      "4%"
    ],
    "correctIndex": 1,
    "hint": "Tính aabb = (0,4)², sau đó A-bb = 25% − aabb.",
    "explanation": "Giao tử ab = 40% ở cả hai giới nên aabb = 0,4 × 0,4 = 16%. Với hai cặp gene dị hợp: A-B- = 50% + 16% = 66%; A-bb = aaB- = 25% − 16% = 9%. Phương án 16% là tỉ lệ kiểu hình aabb, phương án 25% là hằng số khi không xét aabb, phương án 4% là kết quả sai khi lấy giao tử ab bằng tần số hoán vị f = 20% rồi bình phương (0,2²)."
  },
  {
    "id": "B12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Dị hợp chéo tự thụ có hoán vị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây dị hợp chéo Ab/aB tự thụ phấn, tần số hoán vị gene 40% xảy ra ở cả hai giới. Tỉ lệ kiểu hình A-B- ở đời con là:",
    "options": [
      "50%",
      "59%",
      "66%",
      "54%"
    ],
    "correctIndex": 3,
    "hint": "Giao tử ab (hoán vị) = f/2; aabb = (f/2)²; A-B- = 50% + aabb.",
    "explanation": "Với Ab/aB, giao tử ab là giao tử hoán vị = f/2 = 20%. aabb = 0,2 × 0,2 = 4%. A-B- = 50% + 4% = 54%. Phương án 66% là kết quả của dị hợp đều AB/ab với f = 20% (aabb = 16%). Phương án 50% quên cộng aabb. Phương án 59% là sai khi dùng aabb = 9% (do lấy giao tử hoán vị bằng 30%)."
  },
  {
    "id": "B12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ chế xác định giới tính ở chim",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở chim, cặp NST giới tính của giới đực và giới cái lần lượt là:",
    "options": [
      "Đực XX, cái XO",
      "Đực XY, cái XX",
      "Đực ZZ, cái ZW",
      "Đực ZW, cái ZZ"
    ],
    "correctIndex": 2,
    "hint": "Ở chim, giới cái là giới dị giao tử.",
    "explanation": "Ở chim, bướm, một số loài cá và bò sát, giới đực mang cặp NST giới tính đồng giao tử ZZ, giới cái dị giao tử ZW. Ngược lại, ở người, ruồi giấm và động vật có vú, giới cái là XX (đồng giao tử) và giới đực là XY (dị giao tử). Cặp XX/XO gặp ở châu chấu (đực XO). Do đó phương án ZW cho giới đực là sai."
  },
  {
    "id": "B12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền chéo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở người, bệnh mù màu do allele lặn nằm trên NST X (không có allele tương ứng trên Y). Mẹ mù màu (XmXm) lấy chồng bình thường (XMY). Kiểu hình của các con là:",
    "options": [
      "Con gái mù màu, con trai bình thường",
      "Tất cả con đều bình thường",
      "Con gái bình thường, con trai mù màu",
      "Tất cả con đều mù màu"
    ],
    "correctIndex": 2,
    "hint": "Con trai nhận NST X từ mẹ và NST Y từ bố; con gái nhận X từ cả bố lẫn mẹ.",
    "explanation": "XmXm × XMY cho con gái XMXm (nhận XM của bố, Xm của mẹ) bình thường nhưng mang gene bệnh, con trai XmY (nhận Xm của mẹ, Y của bố) mù màu. Đây là hiện tượng di truyền chéo: bệnh truyền từ mẹ sang con trai. Phương án 'tất cả con đều mù màu' chỉ đúng nếu bố cũng mù màu. Phương án 'con gái mù màu, con trai bình thường' đảo ngược quy luật."
  },
  {
    "id": "B12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền thẳng của gene trên Y",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gene nằm trên NST Y (không có allele tương ứng trên X) ở người di truyền theo quy luật nào?",
    "options": [
      "Di truyền theo dòng mẹ",
      "Di truyền thẳng: chỉ truyền từ bố cho tất cả con trai",
      "Di truyền ngẫu nhiên cho cả con trai và con gái",
      "Di truyền chéo từ mẹ sang con trai"
    ],
    "correctIndex": 1,
    "hint": "NST Y chỉ có ở giới đực và chỉ truyền từ bố sang con trai.",
    "explanation": "NST Y chỉ có ở nam giới và luôn truyền từ bố sang tất cả con trai nên gene nằm trên Y (không có allele trên X) biểu hiện ở tất cả nam giới trong dòng họ theo đường thẳng, nữ giới không mang gene này. Ví dụ tật dính ngón tay 2 - 3 hoặc túm lông tai ở người. Di truyền chéo là của gene lặn trên X, theo dòng mẹ là của gene trong tế bào chất."
  },
  {
    "id": "B12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con trai mù màu",
    "category": "application",
    "difficulty": "medium",
    "question": "Một người phụ nữ bình thường nhưng mang gene mù màu (XMXm) kết hôn với người đàn ông bình thường (XMY). Xác suất để một đứa con của họ là con trai bị mù màu (tính trên tổng số con) là:",
    "options": [
      "1/8",
      "1/2",
      "1/4",
      "3/4"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê các kiểu gene con: XMXM, XMXm, XMY, XmY.",
    "explanation": "XMXm × XMY cho đời con 1 XMXM : 1 XMXm : 1 XMY : 1 XmY (mỗi loại 1/4). Con trai mù màu là XmY với xác suất 1/4 trong tổng số con. Nếu hỏi 'trong số con trai' thì tỉ lệ bị bệnh là 1/2. Phương án 1/2 là tỉ lệ bệnh trong số con trai. Phương án 1/8 do nhân thêm xác suất giới tính 1/2 lần nữa, còn 3/4 không ứng với bất kì nhóm con nào."
  },
  {
    "id": "B12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Lai thuận nghịch ở ruồi giấm",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, allele W (mắt đỏ) trội hoàn toàn so với w (mắt trắng), nằm trên NST X, không có allele trên Y. Cho ruồi cái mắt trắng lai với ruồi đực mắt đỏ, kiểu hình ở F1 là:",
    "options": [
      "Tất cả ruồi cái mắt đỏ, tất cả ruồi đực mắt trắng",
      "Tất cả ruồi mắt đỏ",
      "1 đỏ : 1 trắng ở cả hai giới",
      "Tất cả ruồi cái mắt trắng, tất cả ruồi đực mắt đỏ"
    ],
    "correctIndex": 0,
    "hint": "Ruồi đực nhận X từ mẹ; ruồi cái nhận một X từ bố và một X từ mẹ.",
    "explanation": "XwXw × XWY cho F1: XWXw (cái mắt đỏ) và XwY (đực mắt trắng). Con đực nhận Xw từ mẹ nên mắt trắng, con cái nhận XW của bố nên mắt đỏ. Kết quả lai thuận (đực đỏ × cái trắng) và lai nghịch (cái đỏ thuần chủng × đực trắng) khác nhau - đặc trưng của gene liên kết giới tính. Phương án 1 : 1 ở cả hai giới ứng với XWXw × XwY."
  },
  {
    "id": "B12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Gene trên Z ở chim",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở chim, gene quy định lông vằn (A) trội hoàn toàn so với lông không vằn (a), nằm trên NST Z, không có allele trên W. Cho chim mái lông vằn (ZAW) giao phối với chim trống lông không vằn (ZaZa). Kiểu hình ở đời con là:",
    "options": [
      "Chim trống lông vằn, chim mái lông không vằn",
      "Tất cả lông vằn",
      "Chim trống lông không vằn, chim mái lông vằn",
      "1 vằn : 1 không vằn ở cả hai giới"
    ],
    "correctIndex": 0,
    "hint": "Chim trống ZZ nhận một Z từ mỗi bố mẹ; chim mái ZW nhận Z từ bố và W từ mẹ.",
    "explanation": "ZAW × ZaZa cho đời con: ZAZa (trống, lông vằn) và ZaW (mái, lông không vằn). Chim mái nhận Z từ bố (Za), nên mang kiểu hình không vằn; chim trống nhận ZA từ mẹ và Za từ bố nên có lông vằn (do A trội). Đây cũng là một dạng di truyền chéo nhưng ngược với ở người: con trống mang tính trạng của mẹ (mái), con mái mang tính trạng của bố. Các phương án khác sai vì không đúng kiểu gene đời con."
  },
  {
    "id": "B12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con gái bệnh máu khó đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh máu khó đông do allele lặn h nằm trên NST X. Người vợ bình thường mang gene bệnh (XHXh) lấy chồng bị bệnh (XhY). Xác suất họ sinh con gái bị bệnh (tính trên tổng số con) là:",
    "options": [
      "1/8",
      "1/2",
      "1/4",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Con gái bị bệnh phải là XhXh, nhận Xh từ cả bố và mẹ.",
    "explanation": "XHXh × XhY cho 1 XHXh : 1 XhXh : 1 XHY : 1 XhY. Con gái bị bệnh (XhXh) chiếm 1/4 tổng số con. Trong số con gái, tỉ lệ bệnh là 1/2. Phương án 1/2 là tỉ lệ bệnh trong số con gái hoặc trong số con trai. Phương án 1/8 do nhân thêm xác suất giới tính không cần thiết. Phương án 0 sai vì mẹ mang gene bệnh có thể truyền Xh cho con gái."
  },
  {
    "id": "B12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Kết hợp gene thường và gene liên kết X",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở ruồi giấm, A thân xám trội so với a thân đen (NST thường); B mắt đỏ trội so với b mắt trắng (NST X, không có allele trên Y). Cho P: AaXBXb × AaXBY. Tỉ lệ ruồi đực thân xám, mắt trắng ở F1 (tính trên tổng số cá thể) là:",
    "options": [
      "3/8",
      "9/16",
      "1/16",
      "3/16"
    ],
    "correctIndex": 3,
    "hint": "Xét riêng: A- = 3/4 và XbY = 1/4 trong tổng số con; nhân hai xác suất.",
    "explanation": "Aa × Aa cho A- (thân xám) với xác suất 3/4. XBXb × XBY cho 1 XBXB : 1 XBXb : 1 XBY : 1 XbY nên ruồi đực mắt trắng XbY = 1/4 tổng số con. Hai cặp gene phân li độc lập nên tỉ lệ ruồi đực thân xám mắt trắng = 3/4 × 1/4 = 3/16. Phương án 1/16 là ruồi đực thân đen, mắt trắng. Phương án 3/8 = 3/4 × 1/2 là tỉ lệ ruồi thân xám, đực. Phương án 9/16 là tỉ lệ A- XB-."
  },
  {
    "id": "B12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene kết hợp liên kết giới tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở ruồi giấm, hai gene A và B cùng nằm trên NST X (không có allele trên Y). Cho ruồi cái XABXab (hoán vị gene với tần số 20%) lai với ruồi đực XABY. Tỉ lệ ruồi đực có kiểu hình lặn về cả hai tính trạng (XabY) trong tổng số cá thể F1 là:",
    "options": [
      "10%",
      "5%",
      "40%",
      "20%"
    ],
    "correctIndex": 3,
    "hint": "Ruồi cái cho giao tử Xab = (1 − f)/2; ruồi đực cho giao tử Y với tỉ lệ 1/2.",
    "explanation": "Ruồi cái XABXab dị hợp đều, giao tử liên kết XAB = Xab = (1 − 0,2)/2 = 40%, giao tử hoán vị XAb = XaB = 10%. Ruồi đực XABY cho 50% XAB và 50% Y. Ruồi đực XabY tạo từ giao tử Xab của cái (40%) và Y của đực (50%): 0,4 × 0,5 = 20% tổng số cá thể F1. Phương án 40% chỉ tính theo giao tử cái, phương án 10% và 5% là sai khi lấy giao tử hoán vị."
  },
  {
    "id": "B12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất bệnh máu khó đông qua phả hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh máu khó đông do allele lặn h trên NST X. Một phụ nữ bình thường có bố bình thường, mẹ bình thường và em trai bị bệnh. Người này lấy chồng bình thường. Xác suất để đứa con đầu lòng là con trai bị bệnh là:",
    "options": [
      "1/16",
      "1/8",
      "1/4",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Em trai bị bệnh XhY cho biết mẹ là XHXh; tính xác suất người phụ nữ mang gene Xh rồi nhân với xác suất con trai bệnh.",
    "explanation": "Em trai bị bệnh (XhY) nhận Xh từ mẹ nên mẹ có kiểu gene XHXh; bố bình thường là XHY. Người phụ nữ nhận XH từ bố và X từ mẹ (XH hoặc Xh) nên xác suất cô ấy là XHXh = 1/2. Chồng bình thường XHY. Nếu vợ XHXh thì xác suất sinh con trai bệnh XhY = 1/4. Xác suất = 1/2 × 1/4 = 1/8. Phương án 1/4 là kết quả khi cô ấy chắc chắn mang gene. Phương án 1/2 là xác suất mang gene bệnh, còn 1/16 sai do nhân thêm 1/2."
  },
  {
    "id": "B12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền theo dòng mẹ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gene nằm trong ti thể hoặc lục lạp (gene ngoài nhân) di truyền theo quy luật nào?",
    "options": [
      "Di truyền chéo",
      "Di truyền theo dòng mẹ",
      "Di truyền thẳng theo dòng bố",
      "Phân li độc lập theo Mendel"
    ],
    "correctIndex": 1,
    "hint": "Hợp tử nhận tế bào chất chủ yếu từ giao tử nào?",
    "explanation": "Trong thụ tinh, giao tử cái (trứng) có nhiều tế bào chất với ti thể và lục lạp, còn tinh trùng hầu như chỉ đóng góp nhân. Do đó gene trong tế bào chất (ti thể, lục lạp) của hợp tử gần như hoàn toàn đến từ mẹ nên di truyền theo dòng mẹ. Di truyền chéo và di truyền thẳng liên quan đến gene trên NST giới tính. Phân li độc lập là quy luật của gene trong nhân."
  },
  {
    "id": "B12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm thường biến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thường biến là:",
    "options": [
      "Những biến đổi trong cấu trúc của gene, di truyền được",
      "Sự tổ hợp lại các gene trong giảm phân và thụ tinh",
      "Những biến đổi trong cấu trúc của NST, di truyền được",
      "Những biến đổi kiểu hình của cùng một kiểu gene do ảnh hưởng của môi trường, không di truyền được"
    ],
    "correctIndex": 3,
    "hint": "Thường biến không làm thay đổi vật chất di truyền.",
    "explanation": "Thường biến là sự biến đổi kiểu hình của cùng một kiểu gene khi sống trong điều kiện môi trường khác nhau; không làm biến đổi vật chất di truyền nên không di truyền được. Ví dụ: cây bàng rụng lá vào mùa đông, tắc kè hoa đổi màu theo nền, cây rau mác có lá khác nhau khi ở trên cạn hay dưới nước. Biến đổi cấu trúc gene hoặc NST là đột biến; tổ hợp lại gene là biến dị tổ hợp."
  },
  {
    "id": "B12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Mức phản ứng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mức phản ứng của một kiểu gene là:",
    "options": [
      "Khả năng sinh sản của cơ thể",
      "Tập hợp các kiểu gene của một kiểu hình",
      "Số lượng allele của một gene",
      "Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các điều kiện môi trường khác nhau"
    ],
    "correctIndex": 3,
    "hint": "Mức phản ứng do kiểu gene quy định; môi trường tác động vào để tạo ra các kiểu hình.",
    "explanation": "Mức phản ứng là tập hợp các kiểu hình khác nhau của cùng một kiểu gene khi sống trong các điều kiện môi trường khác nhau. Mức phản ứng do kiểu gene quy định nên di truyền được, còn thường biến (kiểu hình cụ thể) thì không di truyền. Các phương án khác lẫn lộn khái niệm (kiểu gene với kiểu hình) hoặc không liên quan đến định nghĩa."
  },
  {
    "id": "B12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu hiệu gene ngoài nhân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dấu hiệu nào sau đây cho thấy một tính trạng do gene trong tế bào chất quy định?",
    "options": [
      "Kết quả lai thuận và lai nghịch khác nhau, đời con luôn có kiểu hình giống mẹ",
      "Đời con luôn giống bố",
      "Tỉ lệ kiểu hình ở F2 là 3 : 1 ở cả hai giới",
      "Kết quả lai thuận và lai nghịch giống nhau"
    ],
    "correctIndex": 0,
    "hint": "Hãy so sánh kết quả khi đổi vai trò bố và mẹ trong phép lai.",
    "explanation": "Với gene trong tế bào chất, hợp tử nhận tế bào chất từ mẹ nên đời con luôn mang kiểu hình giống mẹ; do đó kết quả lai thuận và lai nghịch khác nhau. Nếu kết quả lai thuận nghịch giống nhau thì gene nằm trên NST thường. Đời con luôn giống bố không phù hợp với gene ngoài nhân. Tỉ lệ 3 : 1 ở F2 đặc trưng cho gene trong nhân trội hoàn toàn trên NST thường."
  },
  {
    "id": "B12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Mức phản ứng của tính trạng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại tính trạng nào sau đây thường có mức phản ứng rộng?",
    "options": [
      "Tính trạng màu mắt ở người",
      "Tính trạng do gene quy định không chịu ảnh hưởng môi trường",
      "Tính trạng chất lượng như nhóm máu, hình dạng hạt",
      "Tính trạng số lượng như năng suất, sản lượng sữa"
    ],
    "correctIndex": 3,
    "hint": "Tính trạng nào thay đổi nhiều theo điều kiện chăm sóc, dinh dưỡng?",
    "explanation": "Các tính trạng số lượng như năng suất, sản lượng sữa, khối lượng thường chịu ảnh hưởng mạnh của điều kiện môi trường (dinh dưỡng, kĩ thuật chăm sóc) nên có mức phản ứng rộng. Các tính trạng chất lượng như nhóm máu, màu mắt, hình dạng hạt hầu như ít thay đổi trước môi trường nên mức phản ứng hẹp. Vì vậy trong chăn nuôi, trồng trọt, cần cải thiện cả giống lẫn kĩ thuật để phát huy tiềm năng."
  },
  {
    "id": "B12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Bệnh do đột biến gene ti thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một người phụ nữ bị bệnh do đột biến gene trong ti thể (giả sử toàn bộ ti thể đều mang đột biến) lấy chồng bình thường. Các con của họ sẽ như thế nào?",
    "options": [
      "Một nửa số con mắc bệnh",
      "Chỉ con trai mắc bệnh",
      "Tất cả đều mắc bệnh",
      "Tất cả đều bình thường"
    ],
    "correctIndex": 2,
    "hint": "Ti thể của hợp tử đến từ mẹ.",
    "explanation": "Ti thể của hợp tử hầu như hoàn toàn đến từ trứng của mẹ; gene trong ti thể di truyền theo dòng mẹ, không phụ thuộc giới tính của con. Nếu toàn bộ ti thể của mẹ mang đột biến thì tất cả con (trai và gái) đều nhận ti thể đột biến và mắc bệnh. Ngược lại, nếu người cha bị bệnh do gene ti thể và mẹ bình thường thì các con đều bình thường. Tỉ lệ 1/2 hay chỉ con trai bệnh là đặc trưng của gene trên NST giới tính."
  },
  {
    "id": "B12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Thỏ Himalaya",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thỏ Himalaya có lông trắng toàn thân, trừ các đầu mút (tai, đuôi, mõm, bàn chân) có lông đen. Nguyên nhân là do:",
    "options": [
      "Các vùng đầu mút mang gene đột biến khác với các vùng còn lại",
      "Gene tổng hợp melanin chỉ có ở tế bào ở đầu mút",
      "Thỏ bị đột biến NST ở các tế bào ở đầu mút",
      "Enzyme tổng hợp sắc tố melanin chỉ hoạt động ở nhiệt độ thấp, nên chỉ vùng đầu mút (nhiệt độ thấp hơn) có lông đen"
    ],
    "correctIndex": 3,
    "hint": "Tất cả tế bào của một cơ thể đều có cùng kiểu gene; sự khác biệt do biểu hiện gene chịu ảnh hưởng của yếu tố bên ngoài.",
    "explanation": "Tất cả tế bào trong cơ thể thỏ có cùng kiểu gene, nhưng enzyme tổng hợp melanin chỉ hoạt động ở nhiệt độ thấp. Các đầu mút (tai, đuôi, mõm, chân) có nhiệt độ thấp hơn phần còn lại của cơ thể nên có lông đen. Nếu cạo lông trắng ở lưng rồi chườm đá, lông mọc lại sẽ có màu đen. Đây là ví dụ về sự biểu hiện kiểu gene phụ thuộc môi trường (nhiệt độ). Các phương án còn lại giả thiết có sự khác biệt về kiểu gene giữa các vùng, điều không đúng."
  },
  {
    "id": "B12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "So sánh mức phản ứng hai giống lúa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giống lúa X cho năng suất 3 - 10 tấn/ha tùy điều kiện canh tác, giống lúa Y cho năng suất 5 - 7 tấn/ha trong cùng các điều kiện. Nhận định nào sau đây đúng?",
    "options": [
      "Giống X luôn cho năng suất cao hơn giống Y ở mọi điều kiện",
      "Giống X có mức phản ứng rộng hơn, khi thâm canh tốt giống X có thể cho năng suất cao hơn giống Y",
      "Hai giống có mức phản ứng như nhau vì cùng loài",
      "Giống Y có mức phản ứng rộng hơn giống X"
    ],
    "correctIndex": 1,
    "hint": "Mức phản ứng càng rộng khi biên độ dao động năng suất càng lớn.",
    "explanation": "Biên độ năng suất của X là 10 − 3 = 7 tấn/ha, còn Y là 7 − 5 = 2 tấn/ha nên X có mức phản ứng rộng hơn. Ở điều kiện thâm canh tốt X đạt 10 tấn/ha cao hơn tối đa 7 tấn/ha của Y, nhưng ở điều kiện kém X chỉ đạt 3 tấn/ha thấp hơn Y. Vì vậy phương án 'X luôn cao hơn Y' sai. Mức phản ứng do kiểu gene quy định nên hai giống khác nhau có mức phản ứng khác nhau, dù cùng loài."
  },
  {
    "id": "B12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân qua nhiều thế hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, tính trạng lá xanh do gene lục lạp quy định, lá đốm do gene lục lạp đột biến. Cho ♂ lá đốm × ♀ lá xanh được F1 toàn lá xanh. Cho cây F1 làm mẹ thụ phấn bằng phấn của cây lá đốm, kiểu hình ở F2 là:",
    "options": [
      "1 xanh : 1 đốm",
      "100% lá xanh",
      "100% lá đốm",
      "3 xanh : 1 đốm"
    ],
    "correctIndex": 1,
    "hint": "Chỉ cần xét kiểu hình của cây mẹ ở mỗi phép lai (gene trong tế bào chất).",
    "explanation": "Gene lục lạp di truyền theo dòng mẹ nên F1 giống cây mẹ lá xanh. Ở phép lai F2, cây mẹ là cây F1 lá xanh nên F2 cũng 100% lá xanh bất kể kiểu hình của cây bố cung cấp phấn (lá đốm). Phương án 100% lá đốm là kết quả nếu chọn nhầm cây bố làm nguồn lục lạp. Các tỉ lệ 1 : 1 hay 3 : 1 chỉ áp dụng cho gene nằm trong nhân phân li theo Mendel."
  },
  {
    "id": "B12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phân biệt thường biến và đột biến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phát biểu nào sau đây đúng khi phân biệt thường biến và đột biến?",
    "options": [
      "Cả thường biến và đột biến đều làm thay đổi vật chất di truyền",
      "Thường biến phát sinh ngẫu nhiên, riêng lẻ ở từng cá thể còn đột biến phát sinh đồng loạt",
      "Thường biến di truyền được còn đột biến không di truyền được",
      "Thường biến phát sinh đồng loạt theo hướng xác định ở các cá thể cùng kiểu gene và không di truyền; đột biến phát sinh vô hướng, ngẫu nhiên và di truyền được"
    ],
    "correctIndex": 3,
    "hint": "Hãy xét xem biến đổi có liên quan đến vật chất di truyền hay không.",
    "explanation": "Thường biến chỉ là biến đổi kiểu hình do môi trường, không đụng đến vật chất di truyền; thường phát sinh đồng loạt theo cùng một hướng ở các cá thể cùng kiểu gene trong cùng điều kiện sống, có lợi cho thích nghi và không di truyền. Đột biến là biến đổi trong vật chất di truyền, xảy ra ngẫu nhiên, vô hướng, riêng lẻ ở từng cá thể và có thể di truyền cho đời sau. Các phương án còn lại đảo lộn đặc điểm của hai loại biến dị."
  },
  {
    "id": "B12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ: gene lặn trên NST thường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một phả hệ, bố mẹ đều bình thường sinh ra một người con gái bị bệnh. Bệnh này do:",
    "options": [
      "Allele trội nằm trên NST thường",
      "Allele lặn nằm trên NST Y",
      "Allele trội nằm trên NST X",
      "Allele lặn nằm trên NST thường"
    ],
    "correctIndex": 3,
    "hint": "Con bị bệnh còn bố mẹ thì bình thường nên bệnh là tính trạng lặn; con gái bị bệnh mà bố bình thường loại trừ gene lặn trên X.",
    "explanation": "Bố mẹ bình thường sinh con bị bệnh nên bệnh do allele lặn (bố mẹ dị hợp). Nếu allele lặn nằm trên X thì con gái bị bệnh (XaXa) phải nhận Xa từ bố, nhưng bố bình thường (XAY) không có Xa, mâu thuẫn. Allele trên Y chỉ biểu hiện ở nam. Vậy gene bệnh lặn nằm trên NST thường. Allele trội không giải thích được hiện tượng bố mẹ bình thường sinh con bệnh."
  },
  {
    "id": "B12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ: bệnh do allele trội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một phả hệ, bố mẹ đều bị bệnh nhưng sinh ra một người con bình thường. Có thể kết luận gì về allele gây bệnh?",
    "options": [
      "Allele gây bệnh nằm trên NST Y",
      "Allele gây bệnh là allele lặn",
      "Allele gây bệnh là allele trội",
      "Allele gây bệnh nằm trong ti thể"
    ],
    "correctIndex": 2,
    "hint": "Con có kiểu hình khác bố mẹ nên kiểu hình của bố mẹ là tính trạng trội.",
    "explanation": "Bố mẹ cùng kiểu hình (bị bệnh) sinh con có kiểu hình khác (bình thường) chứng tỏ bố mẹ dị hợp và kiểu hình bị bệnh là trội so với bình thường. Do đó allele gây bệnh là allele trội. Nếu gene bệnh ở trong ti thể thì mẹ bệnh sẽ truyền cho toàn bộ con; nếu gene nằm trên Y thì mẹ không thể bệnh. Allele lặn gây bệnh thì bố mẹ bệnh phải sinh toàn con bệnh."
  },
  {
    "id": "B12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ: gene lặn trên X",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bệnh di truyền gặp chủ yếu ở nam giới; người mẹ bị bệnh thì tất cả con trai đều bị bệnh; bố bệnh thì con gái không bệnh nếu mẹ bình thường (đồng hợp). Gene gây bệnh nhiều khả năng là:",
    "options": [
      "Allele trội trên NST X",
      "Allele nằm trên NST Y",
      "Allele lặn trên NST thường",
      "Allele lặn trên NST X"
    ],
    "correctIndex": 3,
    "hint": "Mẹ XaXa luôn truyền Xa cho mọi con trai.",
    "explanation": "Mẹ bị bệnh (XaXa) truyền Xa cho tất cả các con trai (XaY) nên tất cả con trai bị bệnh, đặc trưng của gene lặn trên X (di truyền chéo). Bố bị bệnh (XaY) truyền Xa cho con gái, nhưng nếu mẹ bình thường (XAXA) con gái là XAXa, mang gene nhưng không bệnh. Gene trên Y thì mẹ không thể bệnh; gene trội trên X sẽ làm con gái của bố bệnh luôn bệnh."
  },
  {
    "id": "B12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con bệnh từ phả hệ",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh do allele lặn a nằm trên NST thường. Người chồng bình thường có mẹ bị bệnh; người vợ bình thường có bố mẹ bình thường và em gái bị bệnh. Xác suất cặp vợ chồng này sinh con bị bệnh là:",
    "options": [
      "1/3",
      "1/6",
      "1/9",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Chồng chắc chắn Aa; vợ là Aa với xác suất 2/3 (vì bố mẹ cô đều dị hợp Aa và cô bình thường).",
    "explanation": "Chồng bình thường có mẹ bị bệnh (aa) nên nhận a từ mẹ: kiểu gene Aa với xác suất 1. Vợ bình thường có bố mẹ bình thường, em gái bệnh nên bố mẹ vợ đều Aa; vợ là 1/3 AA : 2/3 Aa. Con bị bệnh khi chồng Aa × vợ Aa (xác suất 2/3) và con aa (1/4). Xác suất = 1 × 2/3 × 1/4 = 1/6. Phương án 1/4 là khi cả hai chắc chắn dị hợp. Phương án 1/9 là khi cả hai đều có xác suất dị hợp 2/3. Phương án 1/3 không ứng với phép tính nào."
  },
  {
    "id": "B12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con trai bình thường",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cặp vợ chồng bình thường đều có kiểu gene Aa (bệnh do allele lặn a trên NST thường). Xác suất họ sinh con trai bình thường là:",
    "options": [
      "3/8",
      "3/4",
      "1/2",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Nhân xác suất sinh con trai (1/2) với xác suất con bình thường (3/4).",
    "explanation": "Aa × Aa cho con bình thường (A-) với xác suất 3/4. Xác suất sinh con trai là 1/2. Hai biến cố này độc lập nên xác suất sinh con trai bình thường = 3/4 × 1/2 = 3/8. Phương án 3/4 là xác suất con bình thường (không xét giới tính). Phương án 1/2 là xác suất con trai. Phương án 1/4 là xác suất con bị bệnh."
  },
  {
    "id": "B12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất người con gái mang gene bệnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh mù màu do allele lặn m trên NST X. Cặp vợ chồng: vợ bình thường có bố bị mù màu, chồng bình thường. Xác suất sinh con gái bình thường mang gene bệnh (XMXm), tính trên tổng số con, là:",
    "options": [
      "1/2",
      "1/8",
      "0",
      "1/4"
    ],
    "correctIndex": 3,
    "hint": "Vợ nhận Xm từ bố nên chắc chắn là XMXm.",
    "explanation": "Vợ bình thường có bố bị mù màu (XmY) nên nhận Xm từ bố, kiểu gene XMXm. Chồng bình thường XMY. XMXm × XMY cho 1 XMXM : 1 XMXm : 1 XMY : 1 XmY. Con gái bình thường mang gene bệnh XMXm = 1/4 tổng số con. Trong số con gái, tỉ lệ này là 1/2. Phương án 1/8 do nhân thêm 1/2 vô lý. Phương án 0 sai vì mẹ dị hợp có thể truyền Xm cho con gái."
  },
  {
    "id": "B12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ: bệnh trội trên X",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một bệnh di truyền gặp ở cả nam và nữ. Người đàn ông bị bệnh có tất cả con gái bị bệnh, còn tất cả con trai không bị bệnh (vợ bình thường). Bệnh này do:",
    "options": [
      "Allele trội nằm trên NST X",
      "Allele nằm trên NST Y",
      "Allele trội nằm trên NST thường",
      "Allele lặn nằm trên NST X"
    ],
    "correctIndex": 0,
    "hint": "Con trai nhận Y của bố; con gái nhận X của bố.",
    "explanation": "Bố bệnh truyền X của mình cho tất cả con gái (nên con gái đều bệnh) và truyền Y cho con trai (nên con trai không nhận gene bệnh nếu mẹ bình thường). Nếu bệnh do allele lặn trên X thì con gái bố bệnh chỉ là người mang gene (nếu mẹ bình thường đồng hợp). Gene trên Y thì con gái không bị bệnh; gene trội trên NST thường thì chỉ khoảng 1/2 con bị bệnh nếu bố dị hợp. Vậy là gene trội trên X."
  },
  {
    "id": "B12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hai bệnh di truyền độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh P do allele lặn a trên NST thường; bệnh Q do allele lặn b trên NST X (không có allele trên Y). Người vợ bình thường có mẹ bị bệnh P và bố bị bệnh Q; người chồng bình thường có kiểu gene AaXBY. Xác suất họ sinh đứa con đầu lòng bị cả hai bệnh là:",
    "options": [
      "1/32",
      "1/16",
      "1/8",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Xác định kiểu gene chắc chắn của vợ (AaXBXb), rồi nhân xác suất aa và XbY.",
    "explanation": "Vợ nhận a từ mẹ bị bệnh P (aa) nên là Aa; nhận Xb từ bố bị bệnh Q (XbY) nên là XBXb. Vậy vợ AaXBXb, chồng AaXBY. Xác suất con aa = 1/4. XBXb × XBY cho con trai bị bệnh XbY với xác suất 1/4 tổng số con. Hai cặp gene phân li độc lập nên xác suất con bị cả hai bệnh = 1/4 × 1/4 = 1/16. Phương án 1/8 là kết quả nếu tính xác suất XbY là 1/2. Phương án 1/4 chỉ ứng với một bệnh. Phương án 1/32 sai do nhân thừa 1/2."
  },
  {
    "id": "B12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất sinh con gái bình thường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh do allele lặn a trên NST thường. Người II.4 bình thường có bố mẹ bình thường và em gái bị bệnh; người II.5 bình thường có mẹ bị bệnh. II.4 kết hôn với II.5. Xác suất họ sinh con gái bình thường là:",
    "options": [
      "5/12",
      "3/8",
      "1/12",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "II.5 chắc chắn Aa; II.4 là Aa với xác suất 2/3. Tính xác suất con bình thường rồi nhân với 1/2 (giới tính).",
    "explanation": "II.5 có mẹ bị bệnh nên chắc chắn Aa. II.4 có bố mẹ bình thường và em gái bệnh nên là 1/3 AA : 2/3 Aa. Xác suất con bị bệnh = 2/3 × 1/4 = 1/6. Xác suất con bình thường = 1 − 1/6 = 5/6. Xác suất con gái bình thường = 5/6 × 1/2 = 5/12. Phương án 1/12 là xác suất sinh con gái bị bệnh (1/6 × 1/2). Phương án 3/8 là kết quả nếu cả hai đều chắc chắn dị hợp. Phương án 1/2 là xác suất sinh con gái."
  },
  {
    "id": "B12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác suất ít nhất một con bị bệnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh do allele lặn a trên NST thường. Hai người bình thường, mỗi người có bố mẹ đều dị hợp Aa, kết hôn với nhau. Xác suất họ sinh hai người con mà ít nhất một người bị bệnh là:",
    "options": [
      "17/81",
      "7/36",
      "1/9",
      "7/16"
    ],
    "correctIndex": 1,
    "hint": "Mỗi người là Aa với xác suất 2/3; xét cả hai người đều Aa rồi mới tính xác suất ít nhất một con bệnh trong hai con.",
    "explanation": "Mỗi người bình thường có bố mẹ Aa nên Aa với xác suất 2/3. Cả hai cùng Aa: 2/3 × 2/3 = 4/9. Khi cả hai Aa, xác suất không con nào bệnh trong 2 con = (3/4)² = 9/16, nên có ít nhất 1 con bệnh = 7/16. Nếu một trong hai người là AA thì không con nào bệnh. Xác suất = 4/9 × 7/16 = 7/36. Phương án 17/81 là kết quả sai do coi xác suất mỗi con bệnh là 1/9 và hai con độc lập. Phương án 1/9 là xác suất một con bệnh, 7/16 là xác suất khi cha mẹ chắc chắn Aa."
  },
  {
    "id": "B12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nhóm gene liên kết",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một loài thực vật có bộ NST lưỡng bội 2n = 24 (không có NST giới tính). Số nhóm gene liên kết của loài này là:",
    "options": [
      "48",
      "12",
      "6",
      "24"
    ],
    "correctIndex": 1,
    "hint": "Số nhóm gene liên kết bằng số NST trong bộ đơn bội n.",
    "explanation": "Các gene trên cùng một NST di truyền liên kết với nhau tạo một nhóm gene liên kết. Số nhóm gene liên kết bằng số cặp NST tương đồng, tức n = 24/2 = 12. Phương án 24 là số NST lưỡng bội, 6 là n/2, 48 là số NST ở kì sau nguyên phân (cả bộ) không liên quan đến số nhóm liên kết. Chỉ ở loài có cặp NST giới tính XY thì số nhóm gene liên kết là n + 1."
  },
  {
    "id": "B12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phép lai phân tích",
    "category": "exam",
    "difficulty": "easy",
    "question": "Phép lai nào sau đây là phép lai phân tích?",
    "options": [
      "Lai cá thể mang kiểu hình trội với cá thể mang kiểu hình lặn tương ứng",
      "Lai hai cá thể có kiểu hình trội với nhau",
      "Cho cá thể mang kiểu hình trội tự thụ phấn",
      "Lai hai cá thể thuần chủng khác nhau về một cặp tính trạng"
    ],
    "correctIndex": 0,
    "hint": "Cá thể mang tính trạng lặn đồng hợp tử chỉ tạo một loại giao tử.",
    "explanation": "Phép lai phân tích là phép lai giữa cá thể mang tính trạng trội cần xác định kiểu gene với cá thể mang tính trạng lặn (đồng hợp lặn). Vì cá thể lặn chỉ cho một loại giao tử nên kiểu hình đời con phản ánh trực tiếp loại giao tử của cá thể cần kiểm tra. Lai hai cá thể trội với nhau, lai giữa hai cá thể thuần chủng hay tự thụ phấn đều không phải lai phân tích."
  },
  {
    "id": "B12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ 9:6:1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tỉ lệ kiểu hình 9 : 6 : 1 ở F2 (F1 dị hợp hai cặp gene) là kết quả của kiểu tương tác gene nào?",
    "options": [
      "Gene đa hiệu",
      "Át chế trội",
      "Tương tác cộng gộp",
      "Tương tác bổ sung"
    ],
    "correctIndex": 3,
    "hint": "Ba kiểu hình ứng với: có cả hai gene trội, chỉ có một gene trội, không có gene trội nào.",
    "explanation": "Tỉ lệ 9 : 6 : 1 xuất hiện khi hai gene trội không allele bổ sung cho nhau: A-B- (9/16) cho một kiểu hình, A-bb và aaB- (6/16) cho kiểu hình thứ hai, aabb (1/16) cho kiểu hình thứ ba. Tương tác cộng gộp cho 15 : 1 (hoặc nhiều lớp 1 : 4 : 6 : 4 : 1), át chế trội cho 12 : 3 : 1, gene đa hiệu không làm thay đổi tỉ lệ này."
  },
  {
    "id": "B12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ đồng hợp toàn bộ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho cây có kiểu gene AaBbDdEe tự thụ phấn (các gene phân li độc lập). Tỉ lệ cá thể có kiểu gene đồng hợp về cả 4 cặp gene ở đời con là:",
    "options": [
      "1/81",
      "1/8",
      "1/16",
      "1/4"
    ],
    "correctIndex": 2,
    "hint": "Mỗi cặp dị hợp tự thụ cho đồng hợp với xác suất 1/2.",
    "explanation": "Với mỗi cặp Aa × Aa, xác suất đồng hợp (AA hoặc aa) = 1/2. Bốn cặp phân li độc lập nên xác suất đồng hợp cả 4 cặp = (1/2)⁴ = 1/16. Phương án 1/8 là xác suất của 3 cặp. Phương án 1/4 là của 2 cặp. Phương án 1/81 là kết quả sai do coi xác suất đồng hợp mỗi cặp là 1/3."
  },
  {
    "id": "B12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene trong phép lai phân tích",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lai phân tích cây dị hợp chéo Ab/aB (tần số hoán vị gene 20%) với cây ab/ab. Tỉ lệ cây có kiểu hình A-B- ở đời con là:",
    "options": [
      "40%",
      "20%",
      "50%",
      "10%"
    ],
    "correctIndex": 3,
    "hint": "Cây A-B- ở đời con là kiểu gene AB/ab, hình thành từ giao tử AB (giao tử hoán vị) của cây dị hợp chéo.",
    "explanation": "Cây Ab/aB là dị hợp chéo; giao tử hoán vị gồm AB và ab, mỗi loại f/2 = 10%; giao tử liên kết Ab và aB, mỗi loại 40%. Cây ab/ab chỉ cho giao tử ab. Kiểu hình A-B- ở đời con ứng với AB/ab, hình thành từ giao tử AB (10%). Phương án 40% là tỉ lệ A-bb hoặc aaB- (mỗi loại). Phương án 20% là tần số hoán vị tổng. Phương án 50% là tỉ lệ khi liên kết hoàn toàn và không có hoán vị với dị hợp đều."
  },
  {
    "id": "B12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gene liên kết X ở ruồi giấm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, allele W (mắt đỏ) trội so với w (mắt trắng), nằm trên NST X. Cho ruồi cái XWXw lai với ruồi đực XWY. Tỉ lệ ruồi mắt trắng ở đời con (tính trên tổng số cá thể) là:",
    "options": [
      "12,5%",
      "50%",
      "25%",
      "75%"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê bốn kiểu gene con: XWXW, XWXw, XWY, XwY.",
    "explanation": "XWXw × XWY cho 1 XWXW (cái đỏ) : 1 XWXw (cái đỏ) : 1 XWY (đực đỏ) : 1 XwY (đực trắng). Ruồi mắt trắng chỉ có XwY chiếm 25% tổng số cá thể (và 50% trong số ruồi đực). Phương án 50% là tỉ lệ ruồi mắt trắng trong số ruồi đực. Phương án 75% là tỉ lệ ruồi mắt đỏ. Phương án 12,5% sai do nhân thêm 1/2."
  },
  {
    "id": "B12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Cây thuần chủng trong số cây hoa trắng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung của hai gene (A-B- đỏ, các kiểu gene còn lại trắng). Cho F1 AaBb tự thụ phấn. Trong số cây hoa trắng ở F2, tỉ lệ cây thuần chủng là:",
    "options": [
      "1/3",
      "1/4",
      "4/7",
      "3/7"
    ],
    "correctIndex": 3,
    "hint": "Cây hoa trắng gồm 7/16: AAbb, aaBB, aabb (thuần chủng) và Aabb, aaBb (không thuần chủng).",
    "explanation": "Cây hoa trắng ở F2 chiếm 7/16, gồm các kiểu gene: AAbb (1/16), Aabb (2/16), aaBB (1/16), aaBb (2/16), aabb (1/16). Cây thuần chủng gồm AAbb, aaBB, aabb: 1/16 + 1/16 + 1/16 = 3/16. Trong số cây hoa trắng, tỉ lệ thuần chủng = (3/16)/(7/16) = 3/7. Phương án 4/7 là tỉ lệ cây hoa trắng không thuần chủng. Phương án 1/4 và 1/3 không phù hợp với số kiểu gene cụ thể."
  },
  {
    "id": "B12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene kết hợp gene phân li độc lập",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho phép lai AB/ab Dd × AB/ab Dd, tần số hoán vị gene giữa A và B là 20% xảy ra ở cả hai giới (A, B, D trội hoàn toàn). Tỉ lệ kiểu hình A-B-D- ở đời con là:",
    "options": [
      "49,5%",
      "54%",
      "66%",
      "56,25%"
    ],
    "correctIndex": 0,
    "hint": "Tính A-B- = 50% + aabb với aabb = (0,4)²; nhân với tỉ lệ D- = 3/4.",
    "explanation": "Giao tử ab = 40% nên aabb = 0,4 × 0,4 = 0,16 và A-B- = 0,5 + 0,16 = 0,66. Dd × Dd cho D- = 3/4. Gene D phân li độc lập với hai gene A, B nên A-B-D- = 0,66 × 0,75 = 0,495 = 49,5%. Phương án 56,25% = (3/4)³ là kết quả nếu cả ba gene phân li độc lập. Phương án 66% quên nhân tỉ lệ D-. Phương án 54% là A-B- khi lấy giao tử ab = 20% (nhầm với f), khi đó aabb = 4%, không phù hợp với đề."
  },
  {
    "id": "B12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Số kiểu gene tối đa trong quần thể",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một gene có 2 allele nằm trên NST thường; một gene khác có 3 allele nằm trên NST X ở vùng không tương đồng với Y. Số kiểu gene tối đa trong quần thể về hai gene này là:",
    "options": [
      "18",
      "27",
      "36",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Với gene trên X: giới XX có C(3,2) + 3 kiểu gene; giới XY có 3 kiểu gene. Nhân với số kiểu gene của gene thường.",
    "explanation": "Gene thường có 2 allele cho 3 kiểu gene (AA, Aa, aa). Gene trên X có 3 allele: ở giới XX số kiểu gene là 3 × 4/2 = 6; ở giới XY là 3 (mỗi allele một kiểu). Tổng số kiểu gene về gene trên X = 6 + 3 = 9. Số kiểu gene tối đa về hai gene = 3 × 9 = 27. Phương án 18 chỉ tính giới XX (3 × 6). Phương án 9 là số kiểu gene trên X. Phương án 36 do tính sai số kiểu gene ở giới XY."
  },
  {
    "id": "B12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Giao phấn ngẫu nhiên cây hoa đỏ F2 (bổ sung)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung của hai gene phân li độc lập (A-B- đỏ, các kiểu gene khác trắng). F1 AaBb tự thụ phấn được F2. Lấy tất cả cây hoa đỏ ở F2 cho giao phấn ngẫu nhiên, tỉ lệ cây hoa đỏ ở đời sau là:",
    "options": [
      "7/9",
      "64/81",
      "16/81",
      "8/9"
    ],
    "correctIndex": 1,
    "hint": "Cây hoa đỏ F2 có A- (1/3 AA : 2/3 Aa) và B- tương tự; xét tần số giao tử của từng gene.",
    "explanation": "Cây hoa đỏ F2 (A-B-): ở mỗi gene, 1/3 đồng hợp trội : 2/3 dị hợp nên tần số giao tử a = 1/3, A = 2/3, tương tự b = 1/3. Giao phấn ngẫu nhiên: A- = 1 − (1/3)² = 8/9; B- = 8/9. Hai gene phân li độc lập nên tỉ lệ A-B- (hoa đỏ) = 8/9 × 8/9 = 64/81. Phương án 8/9 chỉ xét một gene. Phương án 16/81 = (4/9)² là tỉ lệ dị hợp cả hai gene sai bản chất. Phương án 7/9 là tỉ lệ sai không dựa vào cách tính."
  },
  {
    "id": "B12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vốn gene và tần số allele",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tần số một allele của gene trong quần thể được tính bằng:",
    "options": [
      "Tỉ lệ giữa số cá thể đồng hợp trên tổng số cá thể",
      "Tỉ lệ giữa số kiểu gene chứa allele đó trên tổng số kiểu gene",
      "Tỉ lệ giữa số lượng allele đó trên tổng số allele của gene đó trong quần thể",
      "Tỉ lệ giữa số cá thể mang allele đó trên tổng số cá thể"
    ],
    "correctIndex": 2,
    "hint": "Mỗi cá thể lưỡng bội mang hai allele của một gene; cần đếm allele, không chỉ đếm cá thể.",
    "explanation": "Tần số allele (tần số tương đối của allele) là tỉ lệ giữa số lượng allele đó trên tổng số các allele của gene đó trong quần thể tại một thời điểm xác định. Vì mỗi cá thể lưỡng bội có hai allele nên không thể chỉ đếm số cá thể mang allele. Tỉ lệ cá thể có một kiểu gene nhất định gọi là tần số kiểu gene, khác với tần số allele."
  },
  {
    "id": "B12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số kiểu gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một quần thể có 500 cá thể, trong đó 200 cá thể có kiểu gene Aa. Tần số kiểu gene Aa của quần thể là:",
    "options": [
      "0,4",
      "0,2",
      "0,5",
      "0,25"
    ],
    "correctIndex": 0,
    "hint": "Tần số kiểu gene = số cá thể có kiểu gene đó / tổng số cá thể.",
    "explanation": "Tần số kiểu gene Aa = 200/500 = 0,4. Tần số này khác với tần số allele; tần số allele a phải đếm cả allele a trong kiểu gene Aa và aa. Phương án 0,2 là kết quả khi chia 200 cho 1000 (nhầm tổng số allele). Phương án 0,5 và 0,25 không tương ứng với số liệu của đề."
  },
  {
    "id": "B12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn qua các thế hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi cho quần thể thực vật tự thụ phấn liên tiếp qua nhiều thế hệ, xu hướng biến đổi của quần thể là:",
    "options": [
      "Tỉ lệ dị hợp tăng dần, tỉ lệ đồng hợp giảm dần",
      "Quần thể luôn đạt trạng thái cân bằng di truyền",
      "Tần số các allele thay đổi theo hướng loại bỏ allele lặn",
      "Tỉ lệ dị hợp giảm dần, tỉ lệ đồng hợp tăng dần, tần số allele không đổi"
    ],
    "correctIndex": 3,
    "hint": "Aa tự thụ chỉ cho 1/2 Aa ở thế hệ sau, nửa còn lại thành AA và aa.",
    "explanation": "Mỗi thế hệ tự thụ phấn, kiểu gene dị hợp Aa giảm một nửa (1/2 Aa) và thay bằng các kiểu gene đồng hợp AA, aa, nên tỉ lệ dị hợp giảm dần còn đồng hợp tăng dần. Tuy vậy tần số allele của quần thể không thay đổi vì tự thụ phấn không làm xuất hiện hay loại bỏ allele nào. Quần thể tự thụ không ở trạng thái cân bằng Hardy-Weinberg và không loại bỏ allele lặn."
  },
  {
    "id": "B12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tần số allele từ số cá thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có 200 cá thể gồm 80 cá thể AA, 80 cá thể Aa và 40 cá thể aa. Tần số allele A của quần thể là:",
    "options": [
      "0,8",
      "0,5",
      "0,6",
      "0,4"
    ],
    "correctIndex": 2,
    "hint": "Số allele A = 2 × số AA + số Aa; tổng số allele = 2 × tổng số cá thể.",
    "explanation": "Số allele A = 2 × 80 + 80 = 240. Tổng số allele = 2 × 200 = 400. Tần số A = 240/400 = 0,6, từ đó a = 0,4. Phương án 0,4 là tần số allele a. Phương án 0,8 là tổng tần số kiểu gene AA và Aa (0,4 + 0,4), quên chia đôi tần số Aa. Phương án 0,5 chỉ đúng nếu hai allele có số lượng bằng nhau, không khớp với số liệu đếm được. Công thức nhanh: p = tần số AA + (tần số Aa)/2 = 0,4 + 0,2 = 0,6."
  },
  {
    "id": "B12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn từ quần thể toàn dị hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể thực vật có 100% cá thể kiểu gene Aa, tự thụ phấn bắt buộc. Ở F3, tỉ lệ kiểu gene Aa là:",
    "options": [
      "25%",
      "43,75%",
      "6,25%",
      "12,5%"
    ],
    "correctIndex": 3,
    "hint": "Tỉ lệ dị hợp ở thế hệ F_n bằng (1/2)^n.",
    "explanation": "Aa tự thụ phấn qua mỗi thế hệ giảm một nửa tỉ lệ dị hợp. Sau n = 3 thế hệ: tỉ lệ Aa = (1/2)³ = 1/8 = 12,5%. Tỉ lệ AA = aa = (1 − 1/8)/2 = 43,75% mỗi loại. Phương án 25% là tỉ lệ ở F2, phương án 6,25% là ở F4, phương án 43,75% là tỉ lệ AA (hoặc aa) ở F3."
  },
  {
    "id": "B12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn quần thể hỗn hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có thành phần kiểu gene 0,4 AA : 0,4 Aa : 0,2 aa, tự thụ phấn qua 2 thế hệ. Tỉ lệ kiểu gene AA ở F2 là:",
    "options": [
      "0,5",
      "0,45",
      "0,6",
      "0,55"
    ],
    "correctIndex": 3,
    "hint": "Aa giảm còn (1/2)² = 1/4 sau 2 thế hệ; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Sau 2 thế hệ tự thụ: Aa = 0,4 × (1/2)² = 0,1. Phần Aa bị mất đi là 0,4 − 0,1 = 0,3, chia đều cho AA và aa (mỗi loại thêm 0,15). AA = 0,4 + 0,15 = 0,55; aa = 0,2 + 0,15 = 0,35. Kiểm tra: 0,55 + 0,1 + 0,35 = 1. Phương án 0,5 do chia nhầm 0,4 + 0,1; phương án 0,45 và 0,6 là tính sai phần cộng thêm."
  },
  {
    "id": "B12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số allele của gene trên NST X",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một quần thể động vật, gene có hai allele A và a nằm trên NST X (không có allele trên Y). Ở giới cái có 40 XAXA, 40 XAXa, 20 XaXa; ở giới đực có 60 XAY và 40 XaY. Tần số allele A của quần thể là:",
    "options": [
      "0,7",
      "0,6",
      "0,65",
      "0,5"
    ],
    "correctIndex": 1,
    "hint": "Tổng số allele = 2 × số cá thể cái + 1 × số cá thể đực.",
    "explanation": "Số allele A = 2 × 40 + 40 (ở giới cái) + 60 (ở giới đực) = 180. Tổng số allele = 2 × 100 + 100 = 300. Tần số A = 180/300 = 0,6. Phương án 0,5 do lấy trung bình giản đơn; 0,7 và 0,65 là sai khi quên rằng giới đực chỉ có một allele trên X. Cần nhớ ở gene trên X (vùng không tương đồng), giới XY chỉ mang một bản sao."
  },
  {
    "id": "B12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Số thế hệ tự thụ để dị hợp giảm dưới 1%",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể có 100% cá thể kiểu gene Aa tự thụ phấn liên tiếp. Sau ít nhất bao nhiêu thế hệ thì tỉ lệ cá thể dị hợp Aa nhỏ hơn 1%?",
    "options": [
      "8",
      "6",
      "7",
      "10"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ Aa ở F_n = (1/2)^n; tìm n nhỏ nhất để (1/2)^n < 0,01.",
    "explanation": "Tỉ lệ Aa ở F_n = (1/2)^n. Với n = 6: 1/64 ≈ 1,56% (chưa nhỏ hơn 1%). Với n = 7: 1/128 ≈ 0,78% < 1%. Vậy cần ít nhất 7 thế hệ. Phương án 6 chỉ đạt 1,56%. Phương án 8 (0,39%) và 10 (0,098%) cũng thỏa nhưng không phải số thế hệ ít nhất. Kiến thức nền: tự thụ phấn làm tỉ lệ dị hợp giảm một nửa sau mỗi thế hệ, quần thể dần phân hóa thành các dòng thuần đồng hợp AA và aa mà tần số allele không đổi."
  },
  {
    "id": "B12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Quần thể cân bằng chuyển sang tự thụ phấn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ngẫu phối đang cân bằng di truyền có thành phần kiểu gene 0,64 AA : 0,32 Aa : 0,04 aa. Cho quần thể này tự thụ phấn qua 2 thế hệ, tỉ lệ kiểu gene aa ở F2 là:",
    "options": [
      "0,2",
      "0,16",
      "0,12",
      "0,04"
    ],
    "correctIndex": 1,
    "hint": "Aa giảm còn 1/4 sau 2 thế hệ tự thụ; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Sau 2 thế hệ tự thụ: Aa = 0,32 × (1/2)² = 0,08. Phần Aa mất đi là 0,32 − 0,08 = 0,24, chia đều: mỗi loại AA, aa tăng 0,12. Vậy aa = 0,04 + 0,12 = 0,16; AA = 0,64 + 0,12 = 0,76; kiểm tra 0,76 + 0,08 + 0,16 = 1. Phương án 0,04 là tỉ lệ aa ban đầu (nếu quần thể tiếp tục ngẫu phối). Phương án 0,12 là phần aa được cộng thêm. Phương án 0,2 không có cơ sở."
  },
  {
    "id": "B12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn 3 thế hệ từ quần thể hỗn hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể có thành phần kiểu gene 0,2 AA : 0,6 Aa : 0,2 aa tự thụ phấn qua 3 thế hệ. Tỉ lệ kiểu gene aa ở F3 là:",
    "options": [
      "20%",
      "46,25%",
      "50%",
      "43,75%"
    ],
    "correctIndex": 1,
    "hint": "Aa ở F3 = 0,6 × (1/2)³; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Aa ở F3 = 0,6 × 1/8 = 0,075. Phần Aa mất đi là 0,6 − 0,075 = 0,525, chia đều: mỗi loại đồng hợp thêm 0,2625. aa ở F3 = 0,2 + 0,2625 = 0,4625 = 46,25% (AA cũng 46,25%). Phương án 43,75% là kết quả nếu quần thể ban đầu 100% Aa. Phương án 50% là giá trị giới hạn khi n rất lớn (q = 0,5). Phương án 20% là tỉ lệ aa ban đầu."
  },
  {
    "id": "B12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điều kiện nghiệm đúng của định luật Hardy-Weinberg",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nào sau đây KHÔNG phải là điều kiện nghiệm đúng của định luật Hardy-Weinberg?",
    "options": [
      "Không có di - nhập gene",
      "Các cá thể giao phối ngẫu nhiên",
      "Không có đột biến và chọn lọc tự nhiên",
      "Quần thể có kích thước nhỏ"
    ],
    "correctIndex": 3,
    "hint": "Kích thước nhỏ làm tăng tác động của yếu tố ngẫu nhiên (phiêu bạt di truyền).",
    "explanation": "Định luật Hardy-Weinberg nghiệm đúng khi quần thể lớn, giao phối ngẫu nhiên, không có đột biến, không có chọn lọc tự nhiên, không có di - nhập gene. Quần thể có kích thước nhỏ dễ chịu tác động của phiêu bạt di truyền làm thay đổi tần số allele, phá vỡ cân bằng, vì vậy 'kích thước nhỏ' không phải điều kiện cần mà là điều kiện cản trở."
  },
  {
    "id": "B12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức Hardy-Weinberg",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quần thể ngẫu phối đạt cân bằng di truyền, gene có hai allele A (tần số p) và a (tần số q). Công thức thành phần kiểu gene là:",
    "options": [
      "p²AA + 2pqAa + q²aa = p + q",
      "pAA + 2pqAa + qaa = 1",
      "p²AA + pqAa + q²aa = 1",
      "p²AA + 2pqAa + q²aa = 1"
    ],
    "correctIndex": 3,
    "hint": "Khai triển (p + q)² với p + q = 1.",
    "explanation": "Khi quần thể ngẫu phối cân bằng, thành phần kiểu gene là khai triển (p + q)² = p² + 2pq + q² = 1, tức p²AA + 2pqAa + q²aa = 1. Hệ số 2 ở 2pq do có hai cách hình thành dị hợp (A từ bố, a từ mẹ và ngược lại). Các công thức còn lại thiếu hệ số 2, thiếu bình phương hoặc đặt sai vế phải."
  },
  {
    "id": "B12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tần số kiểu gene dị hợp",
    "category": "application",
    "difficulty": "easy",
    "question": "Quần thể ngẫu phối đang cân bằng có tần số allele A = 0,6 và a = 0,4. Tỉ lệ kiểu gene dị hợp Aa là:",
    "options": [
      "0,16",
      "0,36",
      "0,48",
      "0,24"
    ],
    "correctIndex": 2,
    "hint": "Tần số kiểu gene dị hợp = 2pq.",
    "explanation": "Ở trạng thái cân bằng Hardy-Weinberg: AA = p² = 0,36; Aa = 2pq = 2 × 0,6 × 0,4 = 0,48; aa = q² = 0,16. Kiểm tra: 0,36 + 0,48 + 0,16 = 1. Phương án 0,24 là kết quả quên nhân 2 (pq). Phương án 0,36 là tỉ lệ AA, 0,16 là tỉ lệ aa. Mẹo nhớ: hệ số 2 trong 2pq có vì dị hợp được tạo theo hai cách (A từ bố, a từ mẹ hoặc ngược lại); quên hệ số này là lỗi thường gặp nhất."
  },
  {
    "id": "B12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số kiểu gene dị hợp từ tỉ lệ đồng hợp lặn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể ngẫu phối đang cân bằng di truyền, trong đó kiểu hình lặn (aa) chiếm 4%. Tỉ lệ kiểu gene dị hợp Aa là:",
    "options": [
      "16%",
      "48%",
      "64%",
      "32%"
    ],
    "correctIndex": 3,
    "hint": "q² = 0,04 nên q = 0,2; p = 1 − q.",
    "explanation": "aa = q² = 0,04 ⇒ q = 0,2 và p = 0,8. Aa = 2pq = 2 × 0,8 × 0,2 = 0,32 = 32%. AA = p² = 0,64. Phương án 16% là pq (quên nhân 2). Phương án 64% là tỉ lệ AA. Phương án 48% là 2pq khi p = 0,6, q = 0,4, không phải số liệu của đề. Lưu ý: chỉ kiểu hình lặn mới cho biết trực tiếp q² vì aa chỉ có một kiểu gene; kiểu hình trội gồm cả AA lẫn Aa nên không thể dùng để suy ra p hay q ngay."
  },
  {
    "id": "B12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tỉ lệ người mang gene bệnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở người, bệnh bạch tạng do allele lặn nằm trên NST thường quy định. Một quần thể người đang cân bằng di truyền có tỉ lệ người bị bạch tạng là 1/10000. Tỉ lệ người mang gene bệnh (dị hợp Aa) trong quần thể xấp xỉ là:",
    "options": [
      "0,98%",
      "1,98%",
      "1%",
      "2,5%"
    ],
    "correctIndex": 1,
    "hint": "q² = 1/10000 nên q = 0,01; p = 0,99; Aa = 2pq.",
    "explanation": "aa = q² = 1/10000 ⇒ q = 0,01, p = 0,99. Tỉ lệ người dị hợp Aa = 2pq = 2 × 0,99 × 0,01 = 0,0198 ≈ 1,98%. Phương án 1% là tần số allele a (q) chứ không phải tỉ lệ người mang gene. Phương án 0,98% là pq (quên nhân 2). Phương án 2,5% không phù hợp với tính toán. Số người mang gene bệnh lớn gấp khoảng 200 lần số người bệnh."
  },
  {
    "id": "B12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết quần thể cân bằng",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể nào sau đây (tần số kiểu gene AA : Aa : aa) đang ở trạng thái cân bằng Hardy-Weinberg?",
    "options": [
      "0,36 : 0,36 : 0,28",
      "0,6 : 0,2 : 0,2",
      "0,5 : 0,4 : 0,1",
      "0,49 : 0,42 : 0,09"
    ],
    "correctIndex": 3,
    "hint": "Tính tần số allele p, q từ tần số kiểu gene rồi kiểm tra p² = AA, 2pq = Aa, q² = aa.",
    "explanation": "Với 0,49 : 0,42 : 0,09: q² = 0,09 nên q = 0,3, p = 0,7; kiểm tra p² = 0,49, 2pq = 2 × 0,7 × 0,3 = 0,42 đều khớp nên quần thể cân bằng. Với 0,5 : 0,4 : 0,1: p = 0,7 nhưng p² = 0,49 ≠ 0,5. Với 0,36 : 0,36 : 0,28: p = 0,36 + 0,18 = 0,54 nên p² ≈ 0,29 ≠ 0,36. Với 0,6 : 0,2 : 0,2: p = 0,7, p² = 0,49 ≠ 0,6. Chỉ quần thể 0,49 : 0,42 : 0,09 thỏa cân bằng."
  },
  {
    "id": "B12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Gene lặn trên NST X",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể người cân bằng di truyền, gene gây bệnh mù màu là allele lặn trên NST X (không có trên Y). Tỉ lệ nam mắc bệnh là 8%. Tỉ lệ nữ mắc bệnh là:",
    "options": [
      "0,64%",
      "1,28%",
      "4%",
      "8%"
    ],
    "correctIndex": 0,
    "hint": "Ở nam XY, tỉ lệ mắc bệnh bằng tần số allele lặn q; ở nữ XX, tỉ lệ mắc bệnh là q².",
    "explanation": "Nam chỉ có một NST X nên tỉ lệ nam mắc bệnh = q = 0,08. Nữ mắc bệnh khi có hai allele lặn nên tỉ lệ = q² = 0,08² = 0,0064 = 0,64%. Phương án 8% là tỉ lệ nam mắc bệnh. Phương án 4% là q/2 (nhầm). Phương án 1,28% = 2q² chưa đúng vì 2pq mới là tỉ lệ nữ dị hợp (chứ không phải mắc bệnh)."
  },
  {
    "id": "B12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Ngẫu phối sau một thế hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ban đầu có thành phần kiểu gene 0,5 AA : 0,4 Aa : 0,1 aa. Cho các cá thể giao phối ngẫu nhiên, sau một thế hệ tỉ lệ kiểu gene Aa là:",
    "options": [
      "0,49",
      "0,21",
      "0,42",
      "0,40"
    ],
    "correctIndex": 2,
    "hint": "Tính tần số allele p = 0,5 + 0,4/2; q = 0,1 + 0,4/2; rồi áp dụng 2pq.",
    "explanation": "Tần số allele A = 0,5 + 0,4/2 = 0,7; a = 0,1 + 0,4/2 = 0,3. Sau một thế hệ ngẫu phối, quần thể đạt cân bằng: AA = 0,7² = 0,49; Aa = 2 × 0,7 × 0,3 = 0,42; aa = 0,3² = 0,09. Phương án 0,40 là tỉ lệ Aa ban đầu. Phương án 0,49 là AA ở F1. Phương án 0,21 là pq (quên nhân 2)."
  },
  {
    "id": "B12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Nhóm máu hệ ABO",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở quần thể người cân bằng di truyền về hệ nhóm máu ABO có tần số allele IA = 0,3, IB = 0,2, IO = 0,5. Tỉ lệ người có nhóm máu A là:",
    "options": [
      "39%",
      "30%",
      "25%",
      "9%"
    ],
    "correctIndex": 0,
    "hint": "Nhóm máu A gồm các kiểu gene IAIA và IAIO.",
    "explanation": "Nhóm máu A gồm IAIA = 0,3² = 0,09 và IAIO = 2 × 0,3 × 0,5 = 0,30. Tỉ lệ nhóm máu A = 0,09 + 0,30 = 0,39 = 39%. Kiểm tra các nhóm khác: O = 0,25; B = 0,04 + 0,20 = 0,24; AB = 2 × 0,3 × 0,2 = 0,12; tổng = 1. Phương án 9% chỉ tính IAIA, phương án 30% chỉ tính IAIO, phương án 25% là tỉ lệ nhóm máu O."
  },
  {
    "id": "B12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất sinh con bệnh trong quần thể cân bằng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể người cân bằng di truyền có tỉ lệ người bị bệnh do allele lặn trên NST thường là 9%. Hai người bình thường lấy nhau, mỗi người được chọn ngẫu nhiên trong quần thể. Xác suất sinh con đầu lòng bị bệnh là:",
    "options": [
      "9/100",
      "9/169",
      "3/26",
      "36/169"
    ],
    "correctIndex": 1,
    "hint": "Tính xác suất một người bình thường là Aa = 2pq/(p² + 2pq), sau đó nhân với nhau và với 1/4.",
    "explanation": "q² = 0,09 ⇒ q = 0,3, p = 0,7. Người bình thường (A-) chiếm p² + 2pq = 0,49 + 0,42 = 0,91; trong đó Aa = 0,42 nên xác suất một người bình thường là Aa = 0,42/0,91 = 6/13. Con bị bệnh khi cả hai bố mẹ Aa (6/13 × 6/13) và con aa (1/4): (6/13)² × 1/4 = 36/169 × 1/4 = 9/169. Phương án 36/169 quên nhân 1/4. Phương án 9/100 dùng tỉ lệ bệnh trong quần thể, phương án 3/26 là (6/13) × 1/4 chỉ tính một người."
  },
  {
    "id": "B12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nguồn vật liệu chọn giống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn vật liệu chủ yếu để chọn giống vật nuôi, cây trồng là:",
    "options": [
      "Biến dị di truyền (đột biến, biến dị tổ hợp)",
      "Thường biến",
      "Hiện tượng đồng hóa kiểu hình",
      "Thường biến và biến dị không di truyền"
    ],
    "correctIndex": 0,
    "hint": "Chọn giống chỉ hiệu quả khi tính trạng đó di truyền được.",
    "explanation": "Nguồn vật liệu chọn giống là các biến dị di truyền được, gồm đột biến (tự nhiên hoặc nhân tạo) và biến dị tổ hợp (do lai hữu tính). Thường biến không di truyền nên không thể làm vật liệu cho chọn giống lâu dài. Người ta tạo nguồn biến dị bằng cách gây đột biến, lai giống, công nghệ gene hoặc nhập nội giống."
  },
  {
    "id": "B12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ưu thế lai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu thế lai là hiện tượng:",
    "options": [
      "Con lai F1 có đặc điểm giống hệt bố mẹ",
      "Con lai F1 có sức sống, khả năng sinh trưởng và phát triển vượt trội so với bố mẹ",
      "Con lai F1 luôn mang kiểu gene thuần chủng",
      "Con lai F1 không có khả năng sinh sản"
    ],
    "correctIndex": 1,
    "hint": "Ưu thế lai thường biểu hiện cao nhất ở F1 rồi giảm dần.",
    "explanation": "Ưu thế lai là hiện tượng con lai F1 có sức sống cao hơn, sinh trưởng nhanh, phát triển mạnh, chống chịu tốt, năng suất cao hơn các dạng bố mẹ. Ưu thế lai cao nhất ở F1 và giảm dần qua các thế hệ sau vì tỉ lệ dị hợp giảm. Con lai F1 thường dị hợp, không thuần chủng; ưu thế lai không có nghĩa là mất khả năng sinh sản."
  },
  {
    "id": "B12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Công cụ của công nghệ gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong kĩ thuật tạo DNA tái tổ hợp, hai enzyme chính được dùng lần lượt để cắt và nối DNA là:",
    "options": [
      "DNA polymerase và RNA polymerase",
      "Restrictase (enzyme giới hạn) và ligase",
      "Helicase và ligase",
      "Restrictase và DNA polymerase"
    ],
    "correctIndex": 1,
    "hint": "Một enzyme cắt tại trình tự nhận biết đặc hiệu, một enzyme nối các đầu dính.",
    "explanation": "Restrictase (enzyme cắt giới hạn) cắt DNA cho và thể truyền (plasmid) tại các trình tự nhận biết đặc hiệu, tạo các đầu dính tương ứng. Ligase nối các đầu dính để tạo DNA tái tổ hợp. DNA polymerase và RNA polymerase tổng hợp mạch DNA, RNA; helicase tháo xoắn DNA. Vì vậy chỉ cặp restrictase - ligase là đúng."
  },
  {
    "id": "B12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Quy trình tạo DNA tái tổ hợp",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong quy trình chuyển gene vào vi khuẩn bằng plasmid, bước đầu tiên là:",
    "options": [
      "Phân lập dòng tế bào có DNA tái tổ hợp",
      "Tạo DNA tái tổ hợp bằng cách cắt gene cần chuyển và plasmid bằng cùng một loại restrictase rồi nối bằng ligase",
      "Đưa plasmid vào tế bào vi khuẩn",
      "Nuôi cấy vi khuẩn trong môi trường kháng sinh"
    ],
    "correctIndex": 1,
    "hint": "Cần chuẩn bị DNA tái tổ hợp trước khi đưa vào tế bào nhận.",
    "explanation": "Quy trình có ba bước: (1) tạo DNA tái tổ hợp: dùng cùng một restrictase cắt gene cần chuyển và plasmid để có các đầu dính khớp nhau, rồi nối bằng ligase; (2) đưa DNA tái tổ hợp vào tế bào nhận (biến nạp); (3) phân lập dòng tế bào chứa DNA tái tổ hợp nhờ gene đánh dấu. Vì vậy bước đầu tiên là tạo DNA tái tổ hợp."
  },
  {
    "id": "B12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Giả thuyết siêu trội",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo giả thuyết siêu trội giải thích ưu thế lai, vì sao con lai F1 thể hiện ưu thế lai cao nhất?",
    "options": [
      "Các allele lặn có hại biểu hiện đầy đủ ở con lai",
      "Con lai luôn có số lượng NST nhiều hơn bố mẹ",
      "Kiểu gene dị hợp về nhiều cặp gene cho kiểu hình vượt trội hơn các dạng đồng hợp",
      "Con lai chỉ mang các allele có lợi của một bên bố hoặc mẹ"
    ],
    "correctIndex": 2,
    "hint": "Giả thuyết này nhấn mạnh vai trò của trạng thái dị hợp.",
    "explanation": "Giả thuyết siêu trội cho rằng ở trạng thái dị hợp, các cặp allele tạo ra sản phẩm đa dạng và hoạt động phối hợp tốt, nên cơ thể dị hợp có sức sống vượt trội so với đồng hợp. Con lai F1 từ hai dòng thuần chủng khác nhau dị hợp về nhiều gene nên ưu thế lai cao nhất. Các thế hệ sau tỉ lệ dị hợp giảm nên ưu thế lai giảm dần. Các phương án khác không phản ánh nội dung giả thuyết."
  },
  {
    "id": "B12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tạo dưa hấu không hạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Để tạo giống dưa hấu không hạt (tam bội, 3n), người ta thường thực hiện cách nào sau đây?",
    "options": [
      "Cho cây tứ bội tự thụ phấn",
      "Gây đa bội tạo cây tứ bội (4n), rồi cho lai với cây lưỡng bội (2n)",
      "Cho cây lưỡng bội tự thụ phấn",
      "Cho hai cây tam bội lai với nhau"
    ],
    "correctIndex": 1,
    "hint": "Cây tam bội 3n hình thành từ giao tử 2n kết hợp với giao tử n.",
    "explanation": "Dùng colchicine gây đa bội hóa tạo cây tứ bội (4n); cây này cho giao tử 2n. Cho cây 4n lai với cây 2n (giao tử n) tạo hợp tử 3n, quả không hạt vì cây tam bội không tạo được giao tử bình thường. Cây 2n tự thụ cho đời 2n, hai cây 3n lai với nhau hầu như không thụ tinh được, cây 4n tự thụ cho đời 4n."
  },
  {
    "id": "B12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nuôi cấy mô tế bào thực vật",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các cây con tạo ra bằng phương pháp nuôi cấy mô tế bào từ một cây mẹ có đặc điểm nào sau đây?",
    "options": [
      "Luôn là cây đa bội",
      "Có kiểu gene giống hệt nhau và giống cây mẹ",
      "Có kiểu gene khác cây mẹ do đột biến chắc chắn xảy ra",
      "Có kiểu gene khác nhau do tổ hợp lại"
    ],
    "correctIndex": 1,
    "hint": "Nuôi cấy mô dựa trên sinh sản vô tính bằng nguyên phân.",
    "explanation": "Nuôi cấy mô tế bào là kĩ thuật sinh sản vô tính dựa trên nguyên phân, nên các cây con có kiểu gene giống hệt nhau và giống cây mẹ (nếu không xảy ra đột biến ngẫu nhiên). Phương pháp này nhân nhanh một giống tốt, sạch bệnh. Biến dị tổ hợp chỉ xuất hiện trong sinh sản hữu tính, còn đa bội hóa cần xử lí đặc biệt chứ không tự xảy ra."
  },
  {
    "id": "B12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn tạo dòng thuần hai cặp gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cây F1 có kiểu gene AaBb (hai cặp gene phân li độc lập) tự thụ phấn liên tiếp qua 3 thế hệ. Tỉ lệ cá thể đồng hợp về cả hai cặp gene ở thế hệ thứ 3 là:",
    "options": [
      "3/4",
      "7/8",
      "49/64",
      "1/64"
    ],
    "correctIndex": 2,
    "hint": "Với mỗi cặp: tỉ lệ đồng hợp ở thế hệ n = 1 − (1/2)^n; hai cặp độc lập nên nhân hai xác suất.",
    "explanation": "Với mỗi cặp gene dị hợp, sau 3 thế hệ tự thụ tỉ lệ đồng hợp = 1 − (1/2)³ = 7/8. Vì hai cặp gene phân li độc lập nên tỉ lệ đồng hợp cả hai cặp = (7/8)² = 49/64 ≈ 76,6%. Phương án 7/8 chỉ đúng với một cặp gene. Phương án 3/4 là tỉ lệ ở thế hệ 2 của một cặp. Phương án 1/64 là tỉ lệ dị hợp cả hai cặp ở thế hệ thứ 3 ((1/2)³)² = 1/64."
  },
  {
    "id": "B12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Số đoạn DNA sau khi cắt bằng restrictase",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử DNA mạch thẳng và một plasmid dạng vòng, mỗi phân tử có 4 vị trí nhận biết của cùng một loại restrictase. Sau khi cắt hoàn toàn bằng restrictase này, số đoạn DNA thu được lần lượt từ DNA thẳng và từ plasmid vòng là:",
    "options": [
      "4 đoạn và 4 đoạn",
      "5 đoạn và 4 đoạn",
      "5 đoạn và 5 đoạn",
      "4 đoạn và 5 đoạn"
    ],
    "correctIndex": 1,
    "hint": "Cắt k lần: DNA thẳng tạo k + 1 đoạn, DNA vòng tạo k đoạn.",
    "explanation": "DNA mạch thẳng bị cắt tại k vị trí tạo k + 1 đoạn, nên 4 vị trí cho 5 đoạn. Plasmid dạng vòng khi cắt tại k vị trí tạo k đoạn (vì vòng khép kín), nên 4 vị trí cho 4 đoạn. Đáp án 4 đoạn và 5 đoạn đảo ngược hai trường hợp. Hai phương án còn lại bỏ qua sự khác biệt giữa DNA thẳng và vòng."
  },
  {
    "id": "B12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cDNA để biểu hiện gene người trong vi khuẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chuyển gene mã hóa insulin của người vào vi khuẩn E. coli, người ta thường dùng DNA bổ sung (cDNA) được tạo từ mRNA trưởng thành nhờ enzyme phiên mã ngược thay vì dùng trực tiếp gene của người. Nguyên nhân chủ yếu là:",
    "options": [
      "Gene của người quá nhỏ nên khó cắt bằng restrictase",
      "Vi khuẩn không có ribosome để dịch mã mRNA",
      "Gene của người không chứa vùng mã hóa amino acid",
      "Vi khuẩn không có cơ chế cắt intron và nối exon, nên gene có intron của người sẽ không tạo được mRNA đúng để dịch mã"
    ],
    "correctIndex": 3,
    "hint": "Gene ở sinh vật nhân thực là gene phân mảnh, còn gene ở vi khuẩn thì không.",
    "explanation": "Gene ở người là gene phân mảnh chứa các intron; mRNA sơ khai ở nhân thực được cắt intron, nối exon thành mRNA trưởng thành. Vi khuẩn không có cơ chế này nên nếu chuyển nguyên gene vào E. coli thì mRNA vẫn chứa intron và không dịch mã ra insulin đúng. Vì vậy người ta dùng mRNA trưởng thành, nhờ enzyme phiên mã ngược tạo cDNA không có intron rồi chuyển vào vi khuẩn. Vi khuẩn có ribosome, gene người cũng chứa vùng mã hóa nên hai phương án đó sai."
  },
  {
    "id": "B12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bệnh phenylketon niệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bệnh phenylketon niệu ở người do đột biến gene lặn gây thiếu enzyme chuyển hóa phenylalanine thành tyrosine. Biện pháp nào giúp hạn chế biểu hiện bệnh ở trẻ bị bệnh?",
    "options": [
      "Chiếu tia tử ngoại để loại bỏ gene bệnh",
      "Tiêm vaccine phòng bệnh",
      "Áp dụng chế độ ăn kiêng ít hoặc không có phenylalanine ngay từ khi sinh",
      "Bổ sung nhiều thức ăn giàu phenylalanine"
    ],
    "correctIndex": 2,
    "hint": "Bệnh xảy ra do phenylalanine bị tích tụ trong máu; cần giảm lượng chất này.",
    "explanation": "Do thiếu enzyme chuyển hóa nên phenylalanine tích tụ trong máu, gây độc cho hệ thần kinh, làm trẻ chậm phát triển trí tuệ. Khi phát hiện sớm (xét nghiệm sàng lọc sơ sinh), cho trẻ ăn chế độ ăn kiêng phenylalanine thì trẻ phát triển bình thường dù kiểu gene không đổi. Đây cũng minh họa tương tác giữa kiểu gene và môi trường. Vaccine không phòng được bệnh di truyền; tia tử ngoại gây đột biến chứ không loại gene."
  },
  {
    "id": "B12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bệnh hồng cầu hình liềm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bệnh hồng cầu hình liềm ở người do dạng đột biến nào gây ra?",
    "options": [
      "Đột biến thay thế một cặp nucleotide ở gene mã hóa chuỗi β của hemoglobin, làm glutamic acid bị thay bằng valine",
      "Đột biến mất một NST giới tính",
      "Đột biến thêm một NST số 21",
      "Đột biến mất một đoạn NST số 5"
    ],
    "correctIndex": 0,
    "hint": "Đây là bệnh di truyền phân tử, chỉ thay đổi 1 amino acid trong chuỗi β-globin.",
    "explanation": "Bệnh hồng cầu hình liềm do đột biến điểm (thay thế một cặp nucleotide A-T bằng T-A) ở gene mã hóa chuỗi β của hemoglobin, làm amino acid thứ 6 là glutamic acid bị thay bằng valine. Hemoglobin biến đổi làm hồng cầu hình liềm, dễ vỡ gây thiếu máu. Mất đoạn NST số 5 gây hội chứng mèo kêu, thêm NST 21 gây hội chứng Down, mất NST giới tính gây hội chứng Turner; đều là đột biến NST."
  },
  {
    "id": "B12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tư vấn di truyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tư vấn di truyền y học có vai trò chủ yếu là:",
    "options": [
      "Làm tăng tần số đột biến gene để chọn lọc",
      "Thay đổi kiểu gene của người bệnh",
      "Chữa khỏi hoàn toàn mọi bệnh di truyền",
      "Chẩn đoán, cho lời khuyên về khả năng xuất hiện bệnh di truyền ở đời con để hạn chế sinh con mắc bệnh"
    ],
    "correctIndex": 3,
    "hint": "Tư vấn di truyền không chữa bệnh mà dự đoán nguy cơ và đưa ra lời khuyên.",
    "explanation": "Tư vấn di truyền thực hiện chẩn đoán (lập phả hệ, xét nghiệm NST, DNA), dự đoán khả năng bệnh di truyền xuất hiện ở đời con và cho lời khuyên về việc kết hôn, sinh con, giúp hạn chế sinh con mắc bệnh nặng. Kĩ thuật này không chữa khỏi bệnh, không thay đổi kiểu gene và không làm tăng đột biến. Các lĩnh vực chữa trị gene thuộc liệu pháp gene."
  },
  {
    "id": "B12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Hội chứng Klinefelter",
    "category": "application",
    "difficulty": "medium",
    "question": "Người có bộ NST 44A + XXY (47 NST) mắc hội chứng nào và có biểu hiện gì?",
    "options": [
      "Hội chứng Klinefelter: nam, tinh hoàn nhỏ, thường vô sinh",
      "Hội chứng Turner: nữ, lùn, cổ ngắn, vô sinh",
      "Hội chứng siêu nữ: nữ có buồng trứng phát triển kém",
      "Hội chứng Down: chậm phát triển trí tuệ"
    ],
    "correctIndex": 0,
    "hint": "Có NST Y nên là nam; thừa một NST X.",
    "explanation": "Người có kiểu NST giới tính XXY là hội chứng Klinefelter (thể ba ở cặp NST giới tính): có kiểu hình nam, nhưng tinh hoàn nhỏ, ít hoặc không có tinh trùng nên thường vô sinh, chân tay dài, có thể chậm phát triển trí tuệ. Hội chứng Turner là XO, Down là thể ba NST số 21, siêu nữ là XXX. Dựa vào có hay không có NST Y và số NST X để phân biệt nhanh các hội chứng."
  },
  {
    "id": "B12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chẩn đoán trước sinh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Kĩ thuật nào sau đây được dùng để phát hiện sớm hội chứng Down ở thai nhi trước khi sinh?",
    "options": [
      "Xét nghiệm nhóm máu của mẹ",
      "Chọc dò dịch ối hoặc sinh thiết nhau thai để phân tích bộ NST",
      "Tiêm vaccine cho thai phụ",
      "Đo thân nhiệt của thai phụ"
    ],
    "correctIndex": 1,
    "hint": "Cần lấy tế bào của thai nhi để quan sát bộ NST.",
    "explanation": "Chọc dò dịch ối (hoặc sinh thiết nhau thai) lấy tế bào thai nhi, nuôi cấy và phân tích bộ NST để phát hiện các bất thường như thể ba NST 21 (hội chứng Down). Ngoài ra còn có sàng lọc bằng siêu âm và xét nghiệm máu mẹ (NIPT). Đo thân nhiệt, xét nghiệm nhóm máu của mẹ hay tiêm vaccine không cho biết bất thường NST ở thai nhi."
  },
  {
    "id": "B12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Liệu pháp gene",
    "category": "theory",
    "difficulty": "medium",
    "question": "Liệu pháp gene là kĩ thuật chữa bệnh bằng cách:",
    "options": [
      "Cho người bệnh uống thuốc kháng sinh liều cao",
      "Đưa gene lành vào cơ thể người bệnh để thay thế hoặc bổ sung gene bị đột biến",
      "Chiếu xạ để gây đột biến ngược",
      "Loại bỏ toàn bộ NST bị đột biến khỏi tế bào"
    ],
    "correctIndex": 1,
    "hint": "Mục tiêu là phục hồi chức năng của gene bị hỏng.",
    "explanation": "Liệu pháp gene là kĩ thuật chữa bệnh bằng cách đưa gene lành (thường dùng virus làm thể truyền) vào tế bào người bệnh để thay thế gene bệnh hoặc bổ sung chức năng cho gene bị đột biến. Nhiều thử nghiệm đã thành công với một số bệnh như suy giảm miễn dịch di truyền. Kháng sinh không tác động lên gene; loại bỏ cả NST hoặc chiếu xạ gây đột biến ngược đều không phải liệu pháp gene."
  },
  {
    "id": "B12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất con trai bị bệnh PKU",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cặp vợ chồng bình thường sinh con đầu bị bệnh phenylketon niệu (do allele lặn trên NST thường). Xác suất họ sinh đứa con thứ hai là con trai bị bệnh là:",
    "options": [
      "1/2",
      "1/4",
      "3/8",
      "1/8"
    ],
    "correctIndex": 3,
    "hint": "Bố mẹ đều Aa; nhân xác suất con bệnh (1/4) với xác suất con trai (1/2).",
    "explanation": "Con đầu bị bệnh (aa) trong khi bố mẹ bình thường nên bố mẹ đều Aa. Xác suất con bị bệnh = 1/4; xác suất con trai = 1/2. Hai biến cố độc lập nên xác suất con trai bị bệnh = 1/4 × 1/2 = 1/8. Việc đứa con đầu bị bệnh không ảnh hưởng đến xác suất của đứa con thứ hai. Phương án 1/4 là xác suất con bị bệnh bất kể giới tính, phương án 3/8 là con trai bình thường."
  },
  {
    "id": "B12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Không phân li ở mẹ gây hội chứng Klinefelter",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cặp vợ chồng bình thường sinh con trai bị máu khó đông (allele lặn h trên X) và đồng thời mắc hội chứng Klinefelter (kiểu gene XhXhY). Biết không có đột biến gene và người mẹ có kiểu gene XHXh, người bố XHY. Rối loạn phân bào xảy ra ở:",
    "options": [
      "Giảm phân I ở người bố",
      "Giảm phân II ở người mẹ",
      "Giảm phân II ở người bố",
      "Giảm phân I ở người mẹ"
    ],
    "correctIndex": 1,
    "hint": "Y đến từ bố; cặp XhXh phải đến từ mẹ; xét xem hai NST X giống nhau (cùng mang Xh) là hai chromatid chị em hay hai NST tương đồng.",
    "explanation": "Người bố cho giao tử Y bình thường nên hai NST Xh đều đến từ mẹ (kiểu gene XHXh). Để giao tử của mẹ mang hai NST X giống nhau (XhXh), cặp XH và Xh phải phân li bình thường ở giảm phân I, còn ở giảm phân II hai chromatid chị em của Xh không tách nhau. Nếu rối loạn ở giảm phân I thì giao tử mẹ sẽ là XHXh. Người bố XHY không thể cho giao tử có Xh, do đó rối loạn không thuộc người bố."
  },
  {
    "id": "B12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất sinh con bệnh trong quần thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh phenylketon niệu do allele lặn trên NST thường; tần số người bị bệnh trong quần thể cân bằng là 1/10000. Người vợ bình thường có em trai bị bệnh (bố mẹ bình thường) kết hôn với người chồng bình thường ngẫu nhiên trong quần thể. Xác suất sinh con đầu lòng bị bệnh xấp xỉ là:",
    "options": [
      "1,98%",
      "0,5%",
      "0,0099%",
      "0,33%"
    ],
    "correctIndex": 3,
    "hint": "Vợ là Aa với xác suất 2/3. Chồng bình thường là Aa với xác suất 2pq/(p² + 2pq).",
    "explanation": "Vợ bình thường có bố mẹ Aa (vì có em bị bệnh) nên Aa với xác suất 2/3. Trong quần thể q² = 1/10000 ⇒ q = 0,01, p = 0,99. Xác suất chồng bình thường là Aa = 2pq/(p² + 2pq) = 0,0198/0,9999 ≈ 0,0198. Con bị bệnh nếu cả hai Aa và con aa: 2/3 × 0,0198 × 1/4 ≈ 0,0033 = 0,33%. Phương án 1,98% chỉ là xác suất chồng mang gene bệnh. Phương án 0,0099% là q²/... không đúng. Phương án 0,5% không có cơ sở tính toán."
  },
  {
    "id": "B12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ưu thế của thể dị hợp ở bệnh hồng cầu hình liềm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Allele đột biến HbS gây bệnh hồng cầu hình liềm (ở thể đồng hợp HbS/HbS) vẫn tồn tại với tần số khá cao ở những vùng có bệnh sốt rét. Nguyên nhân chủ yếu là:",
    "options": [
      "HbS giúp hồng cầu bị kí sinh trùng sốt rét phá hủy nhanh hơn",
      "Thể dị hợp HbA/HbS có sức đề kháng với bệnh sốt rét nên được chọn lọc tự nhiên giữ lại trong môi trường có sốt rét",
      "HbS là allele trội làm tăng sức sống ở mọi môi trường",
      "Đột biến HbS xuất hiện nhiều hơn ở vùng có sốt rét"
    ],
    "correctIndex": 1,
    "hint": "Trong môi trường có sốt rét, kiểu gene dị hợp có lợi thế thích nghi.",
    "explanation": "Ở vùng sốt rét, thể đồng hợp HbA/HbA dễ bị sốt rét nặng, thể đồng hợp HbS/HbS mắc bệnh thiếu máu hồng cầu hình liềm nặng, nhưng thể dị hợp HbA/HbS chỉ thiếu máu nhẹ và kháng được sốt rét nên có sức sống cao nhất. Chọn lọc cân bằng này duy trì cả hai allele trong quần thể (ưu thế dị hợp). HbS không phải allele trội hoàn toàn gây tăng sức sống ở mọi môi trường và không làm tăng tốc độ đột biến ở vùng có sốt rét."
  },
  {
    "id": "B12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ quan tương đồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cánh dơi, tay người, chi trước của mèo là ví dụ về:",
    "options": [
      "Cơ quan tương tự, phản ánh tiến hóa đồng quy",
      "Cơ quan thoái hóa",
      "Cơ quan có nguồn gốc khác nhau nhưng chức năng giống nhau",
      "Cơ quan tương đồng, phản ánh tiến hóa phân li"
    ],
    "correctIndex": 3,
    "hint": "Các cơ quan có cùng nguồn gốc nhưng thực hiện chức năng khác nhau.",
    "explanation": "Cánh dơi, tay người, chi trước của mèo có cùng nguồn gốc (cùng xuất phát từ chi trước của tổ tiên chung) với kiểu cấu tạo xương giống nhau nhưng thực hiện các chức năng khác nhau; đó là cơ quan tương đồng, phản ánh sự tiến hóa phân li (các loài thích nghi với môi trường khác nhau). Cơ quan tương tự có chức năng giống nhau nhưng nguồn gốc khác nhau (như cánh chim và cánh côn trùng)."
  },
  {
    "id": "B12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ quan tương tự",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cánh của chim và cánh của côn trùng là ví dụ về:",
    "options": [
      "Cơ quan tương đồng, phản ánh tiến hóa phân li",
      "Bằng chứng tế bào học",
      "Cơ quan tương tự, phản ánh sự tiến hóa đồng quy",
      "Cơ quan thoái hóa"
    ],
    "correctIndex": 2,
    "hint": "Hai cơ quan thực hiện chức năng bay nhưng cấu tạo và nguồn gốc khác nhau.",
    "explanation": "Cánh chim có nguồn gốc từ chi trước (có xương), cánh côn trùng là phần mở rộng của vỏ cơ thể (không có xương), nhưng cùng thực hiện chức năng bay nên đó là các cơ quan tương tự, phản ánh sự tiến hóa đồng quy (thích nghi với cùng điều kiện sống). Cơ quan tương đồng thì nguồn gốc giống nhau, cơ quan thoái hóa là cơ quan còn dấu vết nhưng mất chức năng ban đầu."
  },
  {
    "id": "B12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ quan thoái hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ quan nào sau đây ở người được coi là cơ quan thoái hóa?",
    "options": [
      "Tim",
      "Phổi",
      "Ruột thừa",
      "Gan"
    ],
    "correctIndex": 2,
    "hint": "Cơ quan thoái hóa là cơ quan phát triển không đầy đủ, mất chức năng ban đầu so với tổ tiên.",
    "explanation": "Ruột thừa ở người là cơ quan thoái hóa: ở động vật ăn thực vật (như thỏ) nó là túi manh tràng lớn tiêu hóa cellulose, còn ở người nó nhỏ và gần như mất chức năng tiêu hóa. Các cơ quan thoái hóa khác ở người có xương cụt, răng khôn, nếp thịt ở khóe mắt. Tim, phổi, gan đều hoạt động đầy đủ chức năng nên không phải cơ quan thoái hóa."
  },
  {
    "id": "B12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng sinh học phân tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dựa vào bằng chứng sinh học phân tử (so sánh trình tự DNA, protein), loài nào sau đây có quan hệ họ hàng gần gũi nhất với loài người?",
    "options": [
      "Khỉ đột",
      "Tinh tinh",
      "Đười ươi",
      "Khỉ Rhesus"
    ],
    "correctIndex": 1,
    "hint": "Loài có trình tự DNA và protein giống người nhiều nhất thì có quan hệ gần nhất.",
    "explanation": "So sánh trình tự DNA cho thấy DNA của người và tinh tinh giống nhau khoảng 98,8%, cao hơn so với khỉ đột, đười ươi và khỉ Rhesus. Do đó tinh tinh có quan hệ họ hàng gần với người nhất trong các loài được nêu. Mức độ giống nhau về DNA và protein càng cao thì thời điểm phân li từ tổ tiên chung càng gần, đó là cơ sở xây dựng cây phát sinh chủng loại."
  },
  {
    "id": "B12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định tuổi hóa thạch bằng 14C",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồng vị phóng xạ 14C có chu kì bán rã 5730 năm. Một mẫu hóa thạch còn 25% lượng 14C so với mẫu sinh vật còn sống. Tuổi của mẫu hóa thạch là:",
    "options": [
      "22920 năm",
      "17190 năm",
      "11460 năm",
      "5730 năm"
    ],
    "correctIndex": 2,
    "hint": "25% = (1/2)²; số chu kì bán rã đã trôi qua là 2.",
    "explanation": "Lượng 14C còn lại = 25% = (1/2)² nên đã trải qua 2 chu kì bán rã. Tuổi = 2 × 5730 = 11460 năm. Phương án 5730 năm ứng với còn 50%. Phương án 17190 năm ứng với còn 12,5% (3 chu kì). Phương án 22920 năm ứng với còn 6,25% (4 chu kì). Phương pháp này dùng được cho mẫu vật có tuổi không quá khoảng 50000 năm."
  },
  {
    "id": "B12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng địa lí sinh vật học",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hệ động, thực vật trên các đảo đại dương thường có nhiều loài đặc hữu so với đất liền. Điều này được giải thích chủ yếu là do:",
    "options": [
      "Đất trên đảo có nhiều khoáng chất gây đột biến",
      "Sinh vật trên đảo không có kẻ thù",
      "Quần thể trên đảo bị cách li với đất liền trong thời gian dài, chịu chọn lọc theo điều kiện riêng nên hình thành các loài mới",
      "Sinh vật trên đảo không chịu tác dụng của chọn lọc tự nhiên"
    ],
    "correctIndex": 2,
    "hint": "Cách li địa lí là điều kiện thúc đẩy phân hóa vốn gene giữa các quần thể.",
    "explanation": "Các đảo đại dương hình thành độc lập, sinh vật di cư đến bị cách li địa lí lâu dài với đất liền, chịu tác động của chọn lọc tự nhiên theo điều kiện riêng và phân hóa vốn gene, dẫn đến hình thành loài đặc hữu (ví dụ chim sẻ ở quần đảo Galápagos). Các phương án khác không đúng: chọn lọc tự nhiên vẫn tác động trên đảo, và đất trên đảo không gây ra đột biến đặc biệt."
  },
  {
    "id": "B12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng phôi sinh học",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phôi của các loài động vật có xương sống ở giai đoạn đầu có nhiều điểm giống nhau (ví dụ có khe mang, đuôi). Điều này chứng tỏ:",
    "options": [
      "Các loài này có cùng số lượng NST",
      "Các loài này sống trong cùng một môi trường",
      "Các loài này không có sự tiến hóa",
      "Các loài này có nguồn gốc chung"
    ],
    "correctIndex": 3,
    "hint": "Sự giống nhau trong giai đoạn phát triển phôi phản ánh mối quan hệ nguồn gốc.",
    "explanation": "Sự giống nhau trong các giai đoạn phát triển phôi sớm của các loài động vật có xương sống (cá, lưỡng cư, bò sát, chim, thú, người đều có khe mang, đuôi ở giai đoạn đầu) là bằng chứng phôi sinh học cho thấy chúng có nguồn gốc chung. Các giai đoạn muộn sự khác biệt mới rõ hơn. Số lượng NST và môi trường sống không được dùng để giải thích đặc điểm này."
  },
  {
    "id": "B12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tuổi của lớp đá dựa vào phóng xạ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lớp đá chứa đồng vị phóng xạ có chu kì bán rã 0,7 tỉ năm. Phân tích cho thấy tỉ lệ nguyên tử đồng vị mẹ : nguyên tử đồng vị con bền là 1 : 7. Tuổi của lớp đá là:",
    "options": [
      "1,4 tỉ năm",
      "0,7 tỉ năm",
      "4,9 tỉ năm",
      "2,1 tỉ năm"
    ],
    "correctIndex": 3,
    "hint": "Tỉ lệ 1 : 7 nghĩa là đồng vị mẹ còn lại 1/8 so với lượng ban đầu.",
    "explanation": "Tỉ lệ mẹ : con = 1 : 7 nghĩa là trong tổng 8 phần (ban đầu) còn 1 phần là đồng vị mẹ, tức còn lại 1/8 = (1/2)³ so với ban đầu. Số chu kì bán rã = 3 nên tuổi = 3 × 0,7 = 2,1 tỉ năm. Phương án 1,4 tỉ năm ứng với 2 chu kì (còn 1/4, tỉ lệ 1 : 3). Phương án 0,7 tỉ năm ứng với 1 chu kì (tỉ lệ 1 : 1). Phương án 4,9 tỉ năm ứng với 7 chu kì, do nhầm tỉ lệ 1 : 7 là số chu kì."
  },
  {
    "id": "B12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đếm cặp cơ quan tương đồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các cặp cơ quan: (1) tay người và chi trước của mèo; (2) cánh chim và cánh côn trùng; (3) gai xương rồng và gai hoa hồng; (4) vây ngực cá voi và chi trước của chó; (5) mang cá và mang tôm. Số cặp cơ quan tương đồng là:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Cơ quan tương đồng có cùng nguồn gốc phôi và cùng cấu trúc cơ bản, dù chức năng có thể khác nhau.",
    "explanation": "Cặp (1) và (4) đều là chi trước của động vật có xương sống có cùng nguồn gốc, kiểu cấu tạo xương giống nhau nên là cơ quan tương đồng. Cặp (2) cánh chim (chi trước) và cánh côn trùng (mở rộng của vỏ cơ thể) là cơ quan tương tự. Cặp (3) gai xương rồng (lá biến đổi) và gai hoa hồng (do biểu bì phát triển) nguồn gốc khác nhau nên tương tự. Cặp (5) mang cá và mang tôm khác nguồn gốc nên tương tự. Vậy có 2 cặp tương đồng."
  },
  {
    "id": "B12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phân tích số liệu trình tự amino acid",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số liệu giả định về số amino acid khác nhau ở chuỗi β của hemoglobin so với người: tinh tinh 0, khỉ đột 1, khỉ Rhesus 8, lợn 10. Thứ tự các loài từ gần gũi nhất đến xa nhất với người là:",
    "options": [
      "Lợn, khỉ Rhesus, khỉ đột, tinh tinh",
      "Khỉ Rhesus, lợn, tinh tinh, khỉ đột",
      "Tinh tinh, khỉ đột, khỉ Rhesus, lợn",
      "Khỉ đột, tinh tinh, lợn, khỉ Rhesus"
    ],
    "correctIndex": 2,
    "hint": "Số amino acid khác biệt càng ít thì quan hệ họ hàng càng gần.",
    "explanation": "Số amino acid khác nhau so với người càng ít thì trình tự protein càng giống nhau, loài đó càng có quan hệ gần với người (thời gian phân li từ tổ tiên chung càng muộn). Sắp xếp theo số amino acid khác nhau tăng dần: tinh tinh (0) < khỉ đột (1) < khỉ Rhesus (8) < lợn (10). Do đó thứ tự gần đến xa là tinh tinh, khỉ đột, khỉ Rhesus, lợn. Các phương án còn lại đảo ngược hoặc xáo trộn thứ tự này."
  },
  {
    "id": "B12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Quan điểm của Lamarck",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo Lamarck, nguyên nhân chủ yếu làm cho sinh vật biến đổi dần dần là:",
    "options": [
      "Đột biến và giao phối ngẫu nhiên",
      "Ngoại cảnh thay đổi chậm chạp, tập quán hoạt động của động vật (sử dụng hay không sử dụng cơ quan) và các đặc điểm thu được di truyền cho đời sau",
      "Chọn lọc tự nhiên tác động lên biến dị cá thể",
      "Các yếu tố ngẫu nhiên và di - nhập gene"
    ],
    "correctIndex": 1,
    "hint": "Lamarck cho rằng các đặc điểm thu được trong đời sống cá thể có thể di truyền.",
    "explanation": "Lamarck cho rằng ngoại cảnh thay đổi chậm làm sinh vật biến đổi theo hướng thích nghi; ở động vật, tập quán hoạt động (sử dụng thường xuyên thì cơ quan phát triển, không sử dụng thì tiêu giảm) tạo ra các đặc điểm thu được và di truyền cho đời sau. Quan điểm này không được chấp nhận vì tính trạng thu được trong đời cá thể (thường biến) không di truyền. Chọn lọc tự nhiên là quan điểm của Darwin, đột biến và di - nhập gene là nội dung thuyết tiến hóa hiện đại."
  },
  {
    "id": "B12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Quan điểm của Darwin",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo Darwin, nguyên nhân chủ yếu hình thành các đặc điểm thích nghi và hình thành loài mới là:",
    "options": [
      "Sử dụng và không sử dụng cơ quan",
      "Sự biến đổi của ngoại cảnh trực tiếp làm biến đổi sinh vật",
      "Đột biến gene và giao phối ngẫu nhiên",
      "Chọn lọc tự nhiên tác động lên các biến dị cá thể di truyền được"
    ],
    "correctIndex": 3,
    "hint": "Darwin nhấn mạnh vai trò của biến dị cá thể và quá trình chọn lọc.",
    "explanation": "Theo Darwin, chọn lọc tự nhiên (CLTN) giữ lại các cá thể mang biến dị có lợi, đào thải các cá thể mang biến dị bất lợi; biến dị cá thể xuất hiện ngẫu nhiên theo nhiều hướng và di truyền được, chọn lọc tích lũy qua nhiều thế hệ tạo ra đặc điểm thích nghi và loài mới. Darwin chưa biết cơ sở di truyền của biến dị (đột biến, gene), nên chưa giải thích được đầy đủ. Các phương án khác là quan điểm của Lamarck hoặc của thuyết tiến hóa tổng hợp."
  },
  {
    "id": "B12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố nào sau đây không phải là nhân tố tiến hóa theo thuyết tiến hóa tổng hợp hiện đại?",
    "options": [
      "Giao phối ngẫu nhiên",
      "Chọn lọc tự nhiên",
      "Phiêu bạt di truyền",
      "Đột biến"
    ],
    "correctIndex": 0,
    "hint": "Nhân tố tiến hóa là nhân tố làm thay đổi tần số allele hoặc thành phần kiểu gene của quần thể.",
    "explanation": "Các nhân tố tiến hóa gồm đột biến, di - nhập gene, chọn lọc tự nhiên, các yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối không ngẫu nhiên. Giao phối ngẫu nhiên không làm thay đổi tần số allele và duy trì trạng thái cân bằng di truyền nên không phải nhân tố tiến hóa; nó chỉ tạo biến dị tổ hợp, cung cấp nguyên liệu thứ cấp."
  },
  {
    "id": "B12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của đột biến",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vai trò chủ yếu của đột biến đối với quá trình tiến hóa là:",
    "options": [
      "Định hướng quá trình tiến hóa",
      "Cung cấp nguyên liệu sơ cấp cho tiến hóa, làm thay đổi tần số allele rất chậm",
      "Tạo ra các biến dị tổ hợp",
      "Loại bỏ các allele có hại ra khỏi quần thể"
    ],
    "correctIndex": 1,
    "hint": "Đột biến tạo allele mới, nhưng tần số đột biến của từng gene rất thấp.",
    "explanation": "Đột biến tạo ra các allele mới (nguyên liệu sơ cấp), tuy nhiên tần số đột biến của mỗi gene rất thấp (10⁻⁶ - 10⁻⁴) nên tốc độ làm thay đổi tần số allele rất chậm. Đột biến vô hướng, không định hướng tiến hóa; việc định hướng do chọn lọc tự nhiên. Biến dị tổ hợp (nguyên liệu thứ cấp) do giao phối tạo ra. Việc loại bỏ allele có hại chủ yếu do chọn lọc tự nhiên chứ không phải đột biến."
  },
  {
    "id": "B12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Di - nhập gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể A có 400 cá thể, tần số allele A là 0,8. Có 100 cá thể từ quần thể B (tần số allele A là 0,3) nhập cư vào A và hòa nhập hoàn toàn. Tần số allele A của quần thể A sau nhập cư là:",
    "options": [
      "0,75",
      "0,6",
      "0,55",
      "0,7"
    ],
    "correctIndex": 3,
    "hint": "Tần số mới = tổng số allele A / tổng số allele; mỗi cá thể mang số allele như nhau nên có thể tính theo số cá thể.",
    "explanation": "Số allele A (tính theo cá thể, mỗi cá thể có 2 allele nên hệ số 2 chung bị triệt tiêu): ở A: 400 × 0,8 = 320; ở B: 100 × 0,3 = 30. Tổng allele A = 350 trên tổng 500 cá thể, nên tần số A = 350/500 = 0,7. Phương án 0,55 là trung bình cộng đơn giản (0,8 + 0,3)/2 không xét kích thước quần thể. Phương án 0,6 và 0,75 là kết quả của tính sai trọng số."
  },
  {
    "id": "B12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phiêu bạt di truyền",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố tiến hóa nào làm thay đổi tần số allele và thành phần kiểu gene của quần thể một cách ngẫu nhiên, đặc biệt mạnh ở quần thể có kích thước nhỏ?",
    "options": [
      "Đột biến thuận",
      "Chọn lọc tự nhiên",
      "Phiêu bạt di truyền (các yếu tố ngẫu nhiên)",
      "Giao phối ngẫu nhiên"
    ],
    "correctIndex": 2,
    "hint": "Nhân tố này không có hướng xác định, có thể làm mất allele có lợi.",
    "explanation": "Phiêu bạt di truyền là sự thay đổi tần số allele do các yếu tố ngẫu nhiên (thiên tai, dịch bệnh, thắt cổ chai quần thể) làm giảm số lượng cá thể nên có thể làm mất hẳn một allele (kể cả allele có lợi) hoặc cố định allele có hại. Tác động mạnh ở quần thể nhỏ. Chọn lọc tự nhiên có hướng xác định theo sức sống, giao phối ngẫu nhiên không làm thay đổi tần số allele."
  },
  {
    "id": "B12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Số allele đột biến mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể gồm 500000 cá thể lưỡng bội. Tần số đột biến A → a là 10⁻⁵ trên mỗi allele A ở mỗi thế hệ (coi vốn gene ban đầu chỉ gồm allele A). Số allele a mới xuất hiện ở mỗi thế hệ do đột biến là:",
    "options": [
      "5",
      "100",
      "10",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Số giao tử (số allele) = 2 × số cá thể; số allele đột biến = số allele × tần số đột biến.",
    "explanation": "Số allele A cần xét = 2 × 500000 = 10⁶. Số allele a mới do đột biến = 10⁶ × 10⁻⁵ = 10. Phương án 5 nhầm khi dùng 500000 × 10⁻⁵ (quên nhân 2 vì mỗi cá thể lưỡng bội có 2 allele). Phương án 1 và 100 là sai bậc 10. Mặc dù tần số đột biến thấp, nhưng với quần thể lớn và số gene nhiều, số đột biến xuất hiện vẫn đủ lớn làm nguyên liệu cho tiến hóa."
  },
  {
    "id": "B12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Đột biến thuận làm thay đổi tần số allele",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một quần thể lớn, tần số allele a là 0,2. Đột biến A → a xảy ra với tần số u = 10⁻³ ở mỗi thế hệ (bỏ qua đột biến ngược, chọn lọc, di - nhập gene và phiêu bạt). Tần số allele a ở thế hệ kế tiếp xấp xỉ là:",
    "options": [
      "0,2016",
      "0,201",
      "0,2008",
      "0,2002"
    ],
    "correctIndex": 2,
    "hint": "Lượng allele a tăng thêm = u × tần số allele A (p = 1 − q).",
    "explanation": "p = 1 − 0,2 = 0,8. Số allele a tăng thêm = u × p = 10⁻³ × 0,8 = 0,0008. Tần số a ở thế hệ sau q₁ = q₀ + u·p = 0,2 + 0,0008 = 0,2008. Phương án 0,201 là kết quả khi làm tròn không chính xác. Phương án 0,2002 do dùng u × q = 0,0002. Phương án 0,2016 là dùng u × p × 2 (nhân thừa 2)."
  },
  {
    "id": "B12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mất allele do phiêu bạt di truyền",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể rất nhỏ gồm 4 cá thể lưỡng bội đều có kiểu gene Aa (A = a = 0,5). Giả sử vốn gene thế hệ sau gồm 8 allele được chọn ngẫu nhiên độc lập từ vốn gene hiện tại. Xác suất để sau một thế hệ quần thể chỉ còn một loại allele (A hoặc a bị mất hoàn toàn) là:",
    "options": [
      "1/32",
      "1/256",
      "1/64",
      "1/128"
    ],
    "correctIndex": 3,
    "hint": "Xác suất cả 8 allele đều là A bằng (1/2)⁸; tính tương tự cho a rồi cộng.",
    "explanation": "Xác suất cả 8 allele đều là A là (1/2)⁸ = 1/256; xác suất cả 8 allele đều là a cũng là 1/256. Hai biến cố này loại trừ nhau nên xác suất mất hoàn toàn một allele (quần thể chỉ còn một loại) = 2/256 = 1/128. Phương án 1/256 chỉ tính một trong hai allele. Phương án 1/64 và 1/32 là kết quả của việc dùng số mũ nhỏ hơn (6 hoặc 5), không đúng với 8 allele. Ví dụ này cho thấy quần thể nhỏ dễ mất allele do phiêu bạt di truyền."
  },
  {
    "id": "B12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân tố tiến hóa không có hướng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các nhân tố: (1) đột biến; (2) chọn lọc tự nhiên; (3) di - nhập gene; (4) giao phối không ngẫu nhiên; (5) phiêu bạt di truyền. Có bao nhiêu nhân tố làm thay đổi tần số allele của quần thể theo hướng không xác định?",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Loại chọn lọc tự nhiên (có hướng) và giao phối không ngẫu nhiên (không làm đổi tần số allele).",
    "explanation": "Đột biến, di - nhập gene và phiêu bạt di truyền đều làm thay đổi tần số allele một cách vô hướng (không theo hướng xác định). Chọn lọc tự nhiên làm thay đổi tần số allele theo hướng xác định (tăng allele thích nghi). Giao phối không ngẫu nhiên (tự phối, giao phối cận huyết) chỉ làm thay đổi thành phần kiểu gene (tăng đồng hợp), không làm thay đổi tần số allele. Vậy có 3 nhân tố: (1), (3), (5)."
  },
  {
    "id": "B12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đối tượng tác động của chọn lọc tự nhiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chọn lọc tự nhiên tác động trực tiếp lên đối tượng nào và gián tiếp lên đối tượng nào?",
    "options": [
      "Trực tiếp lên kiểu gene, gián tiếp lên kiểu hình",
      "Trực tiếp lên allele, gián tiếp lên nhiễm sắc thể",
      "Trực tiếp lên kiểu hình, gián tiếp lên kiểu gene",
      "Chỉ tác động lên kiểu gene"
    ],
    "correctIndex": 2,
    "hint": "Môi trường tác động trực tiếp lên những đặc điểm quan sát được của sinh vật.",
    "explanation": "Chọn lọc tự nhiên đào thải hay giữ lại cá thể dựa vào kiểu hình (khả năng sống sót, sinh sản). Do kiểu hình do kiểu gene quy định nên chọn lọc gián tiếp làm thay đổi tần số allele và kiểu gene trong quần thể. Vì vậy phương án 'trực tiếp lên kiểu hình, gián tiếp lên kiểu gene' đúng. Các phương án khác đảo ngược hoặc nói sai đối tượng tác động trực tiếp."
  },
  {
    "id": "B12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc chống allele trội và allele lặn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chọn lọc tự nhiên loại bỏ allele trội gây hại nhanh hơn hay chậm hơn allele lặn gây hại, và vì sao?",
    "options": [
      "Chậm hơn, vì allele lặn biểu hiện ngay ở thể dị hợp",
      "Như nhau, vì chọn lọc không phụ thuộc vào kiểu gene",
      "Chậm hơn, vì allele trội chỉ biểu hiện ở thể đồng hợp",
      "Nhanh hơn, vì allele trội biểu hiện ngay ở cả thể đồng hợp và dị hợp"
    ],
    "correctIndex": 3,
    "hint": "Allele lặn có thể 'ẩn' trong thể dị hợp, thoát khỏi chọn lọc.",
    "explanation": "Allele trội biểu hiện ra kiểu hình ngay ở cả thể đồng hợp và thể dị hợp nên bị chọn lọc đào thải nhanh. Allele lặn gây hại chỉ biểu hiện ở thể đồng hợp lặn; ở thể dị hợp nó không biểu hiện nên tồn tại trong quần thể một thời gian dài (nhất là khi tần số thấp, hầu hết allele lặn nằm trong dị hợp). Vì vậy chọn lọc loại bỏ allele lặn chậm hơn, và không thể loại bỏ hoàn toàn allele lặn khỏi quần thể ngẫu phối."
  },
  {
    "id": "B12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bướm sâu đo bạch dương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở vùng công nghiệp ô nhiễm bụi than ở Anh, tỉ lệ bướm sâu đo bạch dương màu đen tăng dần so với bướm màu trắng. Nguyên nhân chủ yếu là:",
    "options": [
      "Chim ăn sâu khó phát hiện bướm đen trên thân cây sẫm màu, nên chọn lọc tự nhiên giữ lại bướm đen",
      "Bướm đen sinh sản nhanh hơn bướm trắng ở mọi môi trường",
      "Bụi than làm bướm trắng đột biến thành bướm đen",
      "Bướm trắng di cư khỏi vùng công nghiệp"
    ],
    "correctIndex": 0,
    "hint": "Màu sắc quyết định mức độ bị chim phát hiện trên nền thân cây.",
    "explanation": "Ở vùng bị ô nhiễm bụi than, thân cây bạch dương bị phủ bụi sẫm màu nên bướm đen được ngụy trang tốt, ít bị chim phát hiện và ăn thịt, sống sót và sinh sản nhiều hơn; bướm trắng dễ bị phát hiện nên bị loại bỏ. Qua nhiều thế hệ, tần số allele quy định màu đen tăng lên. Bụi than không gây đột biến định hướng, và nếu môi trường sạch thì bướm trắng lại được ưu thế. Đây là ví dụ kinh điển về chọn lọc tự nhiên."
  },
  {
    "id": "B12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số allele sau chọn lọc",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có thành phần kiểu gene 0,25 AA : 0,5 Aa : 0,25 aa. Do điều kiện môi trường, toàn bộ cá thể aa chết trước tuổi sinh sản. Tần số allele a ở các cá thể còn lại tham gia sinh sản là:",
    "options": [
      "1/3",
      "1/2",
      "1/4",
      "1/5"
    ],
    "correctIndex": 0,
    "hint": "Chỉ còn AA và Aa; chuẩn hóa lại tỉ lệ rồi tính tần số allele a.",
    "explanation": "Sau khi loại aa, các cá thể còn lại là 0,25 AA và 0,5 Aa, tổng 0,75. Chuẩn hóa: AA = 1/3, Aa = 2/3. Tần số allele a = 0 × 1/3 + (1/2) × 2/3 = 1/3. Phương án 1/4 là tỉ lệ aa ban đầu chứ không phải tần số allele a sau chọn lọc. Phương án 1/2 là tần số allele a của quần thể ban đầu (0,25 + 0,5/2). Phương án 1/5 không có cơ sở tính toán."
  },
  {
    "id": "B12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ aa ở thế hệ sau chọn lọc",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể 0,25 AA : 0,5 Aa : 0,25 aa, các cá thể aa chết hết trước tuổi sinh sản; các cá thể còn lại giao phối ngẫu nhiên. Tỉ lệ cá thể aa ở đời con là:",
    "options": [
      "1/6",
      "1/9",
      "1/3",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Tần số allele a ở nhóm sinh sản là 1/3; sau ngẫu phối aa = q².",
    "explanation": "Nhóm sinh sản gồm 1/3 AA và 2/3 Aa nên tần số allele a là q = 1/3. Giao phối ngẫu nhiên cho tỉ lệ aa = q² = (1/3)² = 1/9. Phương án 1/4 là tỉ lệ aa ban đầu. Phương án 1/6 là tỉ lệ aa khi nhóm Aa tự thụ (2/3 × 1/4). Phương án 1/3 là tần số allele a chứ không phải tỉ lệ kiểu gene aa."
  },
  {
    "id": "B12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc chống kiểu hình trội",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể ngẫu phối có thành phần 0,36 AA : 0,48 Aa : 0,16 aa (A trội hoàn toàn). Nếu chọn lọc tự nhiên đào thải hoàn toàn các cá thể có kiểu hình trội trước khi sinh sản thì ở thế hệ kế tiếp quần thể sẽ như thế nào?",
    "options": [
      "Tần số allele A giảm còn một nửa",
      "Chỉ còn cá thể aa, tần số allele A bằng 0",
      "Vẫn còn đủ ba kiểu gene như cũ",
      "Chỉ còn cá thể Aa"
    ],
    "correctIndex": 1,
    "hint": "Cá thể có kiểu hình trội gồm AA và Aa; xem allele A còn lại trong nhóm nào.",
    "explanation": "Các cá thể kiểu hình trội gồm AA và Aa bị loại bỏ hoàn toàn, chỉ còn cá thể aa sinh sản. Các cá thể aa chỉ cho giao tử a nên đời sau 100% aa, tần số allele A = 0. Chọn lọc chống allele trội có thể loại bỏ allele đó chỉ trong một thế hệ. Điều này khác với chọn lọc chống allele lặn vì allele lặn ẩn trong thể dị hợp nên không bị loại hết."
  },
  {
    "id": "B12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sâu kháng thuốc trừ sâu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việc sử dụng liên tục một loại thuốc trừ sâu làm tăng tỉ lệ sâu kháng thuốc trong quần thể. Giải thích đúng là:",
    "options": [
      "Thuốc trừ sâu gây đột biến kháng thuốc theo hướng xác định ở mọi cá thể",
      "Sâu tiếp xúc thuốc thì tập quán thay đổi và di truyền cho đời sau",
      "Thuốc trừ sâu đóng vai trò nhân tố chọn lọc, giữ lại các cá thể có allele kháng thuốc sẵn có trong quần thể",
      "Thuốc trừ sâu làm tăng tốc độ sinh sản của sâu"
    ],
    "correctIndex": 2,
    "hint": "Biến dị kháng thuốc có trước khi có sự tác động của thuốc, thuốc chỉ chọn lọc.",
    "explanation": "Trong quần thể sâu, đột biến ngẫu nhiên đã tạo ra một số cá thể mang allele kháng thuốc. Khi dùng thuốc, các cá thể mẫn cảm bị tiêu diệt còn các cá thể kháng thuốc sống sót, sinh sản và truyền allele kháng thuốc cho đời sau nên tần số allele này tăng dần. Thuốc đóng vai trò chọn lọc chứ không gây đột biến định hướng. Việc cho rằng sâu thay đổi tập tính và di truyền lại là quan điểm của Lamarck, không đúng."
  },
  {
    "id": "B12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc loại bỏ aa qua nhiều thế hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ngẫu phối có tần số allele a là q₀ = 0,2. Kiểu gene aa bị chọn lọc đào thải hoàn toàn trước tuổi sinh sản ở mỗi thế hệ. Biết tần số allele a sau n thế hệ là qₙ = q₀/(1 + n·q₀). Tần số allele a sau 3 thế hệ là:",
    "options": [
      "0,0667",
      "0,1",
      "0,125",
      "0,15"
    ],
    "correctIndex": 2,
    "hint": "Thay q₀ = 0,2 và n = 3 vào công thức; có thể kiểm tra bằng cách tính từng thế hệ.",
    "explanation": "Thay vào công thức: q₃ = 0,2/(1 + 3 × 0,2) = 0,2/1,6 = 0,125. Kiểm tra từng bước: q₁ = 0,2/1,2 ≈ 0,1667; q₂ = 0,1667/1,1667 ≈ 0,1429; q₃ = 0,1429/1,1429 = 0,125. Phương án 0,1 là kết quả khi dùng n = 5. Phương án 0,15 do cho q giảm đều theo đường thẳng (0,2 − 3 × 0,0167), không đúng vì q giảm chậm dần; phương án 0,0667 ứng với n = 10 (q₀/(1 + 10 q₀)). Công thức cho thấy loại bỏ allele lặn ở tần số thấp diễn ra rất chậm."
  },
  {
    "id": "B12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ aa sau một thế hệ chọn lọc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quần thể có thành phần 0,5 AA : 0,4 Aa : 0,1 aa. Các cá thể aa không có khả năng sinh sản, các cá thể còn lại giao phối ngẫu nhiên. Tỉ lệ cá thể aa ở đời con là:",
    "options": [
      "2/9",
      "4/81",
      "4/9",
      "1/9"
    ],
    "correctIndex": 1,
    "hint": "Nhóm sinh sản gồm AA (0,5) và Aa (0,4); tính q rồi bình phương.",
    "explanation": "Nhóm sinh sản có tổng 0,9, gồm AA = 5/9 và Aa = 4/9. Tần số allele a = (1/2) × 4/9 = 2/9. Giao phối ngẫu nhiên cho aa = (2/9)² = 4/81 ≈ 4,94%. Phương án 1/9 là tỉ lệ aa của bài toán có q = 1/3. Phương án 2/9 chính là tần số allele a (chưa bình phương). Phương án 4/9 là tỉ lệ Aa trong nhóm sinh sản."
  },
  {
    "id": "B12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc không hoàn toàn chống aa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quần thể ngẫu phối cân bằng có tần số allele A = 0,6 và a = 0,4. Giá trị thích nghi của AA, Aa, aa lần lượt là 1, 1 và 0,5. Sau một thế hệ chọn lọc, tần số allele a xấp xỉ là:",
    "options": [
      "0,348",
      "0,3",
      "0,4",
      "0,32"
    ],
    "correctIndex": 0,
    "hint": "Tính thành phần kiểu gene (0,36 : 0,48 : 0,16), nhân với giá trị thích nghi, chuẩn hóa rồi tính tần số a.",
    "explanation": "Thành phần ban đầu: AA = 0,36; Aa = 0,48; aa = 0,16. Sau chọn lọc (nhân với giá trị thích nghi): AA = 0,36; Aa = 0,48; aa = 0,16 × 0,5 = 0,08; tổng = 0,92. Tần số a = (0,48/2 + 0,08)/0,92 = 0,32/0,92 ≈ 0,348. Phương án 0,4 là tần số ban đầu (không có chọn lọc). Phương án 0,32 là tử số chưa chuẩn hóa. Phương án 0,3 không ứng với phép tính nào."
  },
  {
    "id": "B12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chuẩn phân biệt loài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở các loài sinh sản hữu tính, tiêu chuẩn quan trọng nhất để phân biệt hai loài thân thuộc là:",
    "options": [
      "Cách li sinh sản",
      "Sinh hóa",
      "Hình thái",
      "Địa lí - sinh thái"
    ],
    "correctIndex": 0,
    "hint": "Hai loài khác nhau không thể giao phối sinh con hữu thụ với nhau trong tự nhiên.",
    "explanation": "Loài giao phối là nhóm quần thể có khả năng giao phối tự do với nhau và sinh ra đời con hữu thụ, cách li sinh sản với các nhóm khác. Vì vậy cách li sinh sản là tiêu chuẩn chính xác và quan trọng nhất để phân biệt hai loài thân thuộc, trong khi các tiêu chuẩn hình thái, địa lí - sinh thái và sinh hóa chỉ mang tính tương đối (có loài rất giống nhau nhưng khác loài, có loài hình thái khác nhau nhưng cùng loài)."
  },
  {
    "id": "B12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cách li sau hợp tử",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngựa cái lai với lừa đực sinh ra con la không có khả năng sinh sản. Đây là dạng cách li nào?",
    "options": [
      "Cách li tập tính",
      "Cách li nơi ở",
      "Cách li thời gian (mùa vụ)",
      "Cách li sau hợp tử"
    ],
    "correctIndex": 3,
    "hint": "Hợp tử vẫn được tạo thành và phát triển nhưng con lai bất thụ.",
    "explanation": "Ngựa và lừa vẫn giao phối được và hình thành hợp tử, phát triển thành con la, nhưng con la bất thụ nên không có khả năng truyền gene qua giao tử. Đây là cách li sau hợp tử (hợp tử tạo thành nhưng không phát triển hoặc con lai bất thụ). Cách li nơi ở, tập tính, thời gian là các dạng cách li trước hợp tử, ngăn cản sự giao phối."
  },
  {
    "id": "B12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hình thành loài bằng đa bội hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình thành loài mới bằng con đường lai xa kèm đa bội hóa có đặc điểm nào sau đây?",
    "options": [
      "Chỉ xảy ra ở vi khuẩn",
      "Luôn cần cách li địa lí",
      "Diễn ra rất chậm, thường gặp ở động vật",
      "Diễn ra nhanh, thường gặp ở thực vật"
    ],
    "correctIndex": 3,
    "hint": "Cơ thể đa bội mới thường cách li sinh sản ngay với loài gốc.",
    "explanation": "Lai xa tạo con lai bất thụ; đa bội hóa làm tăng gấp đôi bộ NST nên các NST có cặp tương đồng, giảm phân bình thường, con lai hữu thụ và cách li sinh sản với các loài bố mẹ ngay lập tức. Con đường này thường gặp ở thực vật vì thực vật dễ sinh sản vô tính, tự thụ phấn; ở động vật hiếm gặp. Quá trình không cần cách li địa lí và diễn ra nhanh."
  },
  {
    "id": "B12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hình thành loài khác khu vực địa lí",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong quá trình hình thành loài mới bằng con đường cách li địa lí, vai trò của cách li địa lí là:",
    "options": [
      "Trực tiếp tạo ra cách li sinh sản",
      "Làm tăng tần số hoán vị gene",
      "Ngăn cản giao lưu gene giữa các quần thể, tạo điều kiện duy trì và củng cố sự khác biệt về vốn gene do các nhân tố tiến hóa tạo ra",
      "Trực tiếp gây ra đột biến tạo allele mới"
    ],
    "correctIndex": 2,
    "hint": "Cách li địa lí không tạo ra biến dị, chỉ ngăn cản sự trao đổi gene.",
    "explanation": "Cách li địa lí (sông, núi, biển) chia cắt quần thể gốc thành các quần thể nhỏ, ngăn cản sự giao lưu gene giữa chúng. Mỗi quần thể chịu tác động riêng của đột biến, chọn lọc, phiêu bạt di truyền, nên vốn gene phân hóa dần; cách li địa lí giúp duy trì và củng cố các khác biệt đó cho đến khi xuất hiện cách li sinh sản và loài mới hình thành. Cách li địa lí không trực tiếp gây đột biến hay cách li sinh sản."
  },
  {
    "id": "B12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cách li thời gian (mùa vụ)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai loài cây gần nhau cùng mọc ở một khu vực nhưng nở hoa vào hai mùa khác nhau nên không thụ phấn cho nhau. Đây là ví dụ về:",
    "options": [
      "Cách li trước hợp tử (cách li mùa vụ)",
      "Cách li địa lí",
      "Cách li sau hợp tử",
      "Cách li sau hợp tử do con lai bất thụ"
    ],
    "correctIndex": 0,
    "hint": "Hai loài không tạo được hợp tử vì không gặp nhau để thụ phấn.",
    "explanation": "Do thời gian nở hoa khác nhau nên hạt phấn của loài này không đến được hoa của loài kia, hợp tử không hình thành. Đó là cách li trước hợp tử (cách li thời gian hay mùa vụ). Cách li địa lí là sự ngăn cách về không gian bởi các chướng ngại địa lí. Các dạng cách li sau hợp tử xảy ra khi hợp tử đã hình thành nhưng không phát triển hoặc con lai bất thụ."
  },
  {
    "id": "B12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cách li tập tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở các loài chim gần nhau, con đực của mỗi loài có kiểu hót và điệu múa tán tỉnh riêng nên con cái chỉ chấp nhận con đực cùng loài. Đây là dạng cách li nào và có vai trò gì?",
    "options": [
      "Cách li tập tính, ngăn cản giao phối giữa các loài (cách li trước hợp tử)",
      "Cách li sau hợp tử, làm con lai bất thụ",
      "Cách li nơi ở, ngăn cản hợp tử phát triển",
      "Cách li địa lí, tạo ra đột biến mới"
    ],
    "correctIndex": 0,
    "hint": "Hai loài sống chung nhưng không giao phối vì tín hiệu sinh sản không phù hợp.",
    "explanation": "Mỗi loài có tập tính sinh sản đặc trưng (tiếng hót, điệu múa, tín hiệu hóa học) nên con cái chỉ nhận ra và chấp nhận con đực cùng loài, các loài dù sống chung nơi vẫn không giao phối. Đây là cách li tập tính, thuộc cách li trước hợp tử, góp phần duy trì sự toàn vẹn của vốn gene mỗi loài. Cách li sau hợp tử là khi hợp tử đã hình thành nhưng chết hay bất thụ; cách li địa lí là sự ngăn cách về không gian và không trực tiếp tạo đột biến."
  },
  {
    "id": "B12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Số NST của thể song nhị bội",
    "category": "application",
    "difficulty": "medium",
    "question": "Cải củ có 2n = 18 (bộ NST R), cải bắp có 2n = 18 (bộ NST B). Lai cải củ với cải bắp được cây F1 bất thụ. Gây đa bội hóa F1 thu được cây hữu thụ (thể song nhị bội). Số NST trong tế bào sinh dưỡng của cây hữu thụ này là:",
    "options": [
      "72",
      "27",
      "36",
      "18"
    ],
    "correctIndex": 2,
    "hint": "F1 chứa n của loài này cộng n của loài kia; đa bội hóa làm gấp đôi số NST của F1.",
    "explanation": "Giao tử của cải củ có n = 9 (R), giao tử của cải bắp có n = 9 (B), nên F1 có 9R + 9B = 18 NST nhưng không có cặp tương đồng nên bất thụ. Đa bội hóa gấp đôi bộ NST thành 18R + 18B = 36 NST (2n = 36, kí hiệu RRBB), có từng cặp tương đồng nên giảm phân bình thường và hữu thụ. Phương án 18 là số NST của F1. Phương án 27 là 3n của một loài. Phương án 72 là gấp đôi đa bội hóa hai lần."
  },
  {
    "id": "B12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Số NST của thể song nhị bội từ hai loài khác nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Loài A có 2n = 14, loài B có 2n = 18. Cho lai A × B được F1 bất thụ; đa bội hóa F1 tạo thể song nhị bội hữu thụ. Số NST trong tế bào sinh dưỡng của thể song nhị bội là:",
    "options": [
      "25",
      "64",
      "16",
      "32"
    ],
    "correctIndex": 3,
    "hint": "F1 có nA + nB NST; thể song nhị bội có gấp đôi số đó.",
    "explanation": "Giao tử của loài A có n = 7 NST, giao tử của loài B có n = 9 NST nên F1 có 7 + 9 = 16 NST (bất thụ). Đa bội hóa gấp đôi bộ NST: 16 × 2 = 32 NST (2nA + 2nB = 14 + 18 = 32). Phương án 16 là số NST của F1. Phương án 64 do đa bội hóa hai lần. Phương án 25 do cộng 7 + 18 hoặc nhầm lẫn giữa n và 2n."
  },
  {
    "id": "B12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cách li sinh sản giữa dạng tứ bội và lưỡng bội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loài thực vật lưỡng bội có 2n = 24. Từ loài này xuất hiện dạng tứ bội 4n = 48. Khi lai cây 2n với cây 4n, F1 có số NST trong tế bào sinh dưỡng và đặc điểm sinh sản là:",
    "options": [
      "36 NST, bất thụ, chứng tỏ hai dạng đã cách li sinh sản (là hai loài khác nhau)",
      "72 NST, hữu thụ",
      "24 NST, hữu thụ",
      "48 NST, bất thụ"
    ],
    "correctIndex": 0,
    "hint": "Cây 2n cho giao tử n; cây 4n cho giao tử 2n; F1 là thể tam bội.",
    "explanation": "Cây 2n = 24 cho giao tử n = 12; cây 4n = 48 cho giao tử 2n = 24; F1 có 12 + 24 = 36 NST (thể tam bội, 3n) nên bất thụ do số NST lẻ không thể phân li đều ở giảm phân. Vì con lai bất thụ nên dạng tứ bội và lưỡng bội cách li sinh sản với nhau, được coi là hai loài khác nhau. Phương án 72 là tổng 24 + 48 (cộng thẳng). Các phương án khác sai số NST hoặc kết luận về khả năng sinh sản."
  },
  {
    "id": "B12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phân loại các dạng cách li",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các ví dụ: (1) ngựa lai lừa sinh con la bất thụ; (2) hai loài ruồi giao phối vào hai mùa khác nhau; (3) hai loài chim có tập tính ve vãn khác nhau nên không giao phối; (4) hai loài cây có cấu tạo hoa khác nhau, hạt phấn không đặt đúng vị trí trên côn trùng thụ phấn; (5) hợp tử tạo ra nhưng chết ở giai đoạn phôi sớm. Số ví dụ thuộc cách li trước hợp tử là:",
    "options": [
      "2",
      "3",
      "4",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Cách li trước hợp tử ngăn cản sự thụ tinh; cách li sau hợp tử xảy ra khi đã có hợp tử.",
    "explanation": "Ví dụ (2) cách li thời gian, (3) cách li tập tính, (4) cách li cơ học (cấu tạo cơ quan sinh sản) đều ngăn cản sự giao phối hay thụ phấn, tức cách li trước hợp tử. Ví dụ (1) con lai bất thụ và (5) hợp tử chết ở giai đoạn phôi là cách li sau hợp tử. Vậy có 3 ví dụ thuộc cách li trước hợp tử."
  },
  {
    "id": "B12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân tố tiến hóa có hướng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhân tố tiến hóa nào làm thay đổi tần số allele và thành phần kiểu gene của quần thể theo một hướng xác định?",
    "options": [
      "Phiêu bạt di truyền",
      "Chọn lọc tự nhiên",
      "Di - nhập gene",
      "Đột biến"
    ],
    "correctIndex": 1,
    "hint": "Nhân tố này giữ lại các kiểu gene thích nghi với môi trường.",
    "explanation": "Chọn lọc tự nhiên phân hóa khả năng sống sót và sinh sản của các kiểu gene, làm tăng tần số allele thích nghi và giảm tần số allele kém thích nghi theo hướng xác định (định hướng tiến hóa). Đột biến, phiêu bạt di truyền và di - nhập gene làm thay đổi tần số allele một cách vô hướng, không có hướng xác định."
  },
  {
    "id": "B12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hóa thạch là bằng chứng tiến hóa",
    "category": "exam",
    "difficulty": "easy",
    "question": "Bằng chứng trực tiếp cho thấy lịch sử phát triển của sinh giới và mối quan hệ giữa các nhóm sinh vật trong quá khứ là:",
    "options": [
      "Cơ quan tương tự",
      "Cơ quan thoái hóa",
      "Hóa thạch",
      "Sự giống nhau về mã di truyền"
    ],
    "correctIndex": 2,
    "hint": "Đây là di tích của sinh vật sống trong các thời đại địa chất trước.",
    "explanation": "Hóa thạch là di tích của sinh vật sống trong các thời đại địa chất xa xưa được bảo quản trong lớp đất đá; nó là bằng chứng trực tiếp cho biết lịch sử phát sinh, biến đổi của sinh giới và mối quan hệ của các loài. Cơ quan thoái hóa, cơ quan tương tự và mã di truyền chung là các bằng chứng gián tiếp, suy luận từ cấu tạo, chức năng hoặc phân tử của sinh vật hiện tại."
  },
  {
    "id": "B12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thể truyền trong công nghệ gene",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thể truyền thường dùng để chuyển gene vào tế bào vi khuẩn trong công nghệ gene là:",
    "options": [
      "Ribosome",
      "Plasmid",
      "Ti thể",
      "Nhiễm sắc thể của người"
    ],
    "correctIndex": 1,
    "hint": "Đây là phân tử DNA vòng nhỏ, có khả năng tự nhân đôi độc lập với NST của vi khuẩn.",
    "explanation": "Plasmid là DNA vòng nhỏ, tồn tại trong tế bào chất của vi khuẩn, có khả năng tự nhân đôi độc lập với NST nên được dùng làm thể truyền để mang gene cần chuyển vào tế bào nhận. Ngoài plasmid còn dùng virus (thể thực khuẩn) làm thể truyền. Ribosome, ti thể, NST của người không có chức năng này."
  },
  {
    "id": "B12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hardy-Weinberg từ tỉ lệ kiểu hình",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một quần thể ngẫu phối cân bằng di truyền, có 75% cá thể mang kiểu hình trội (A trội hoàn toàn so với a). Tỉ lệ kiểu gene Aa là:",
    "options": [
      "50%",
      "37,5%",
      "25%",
      "75%"
    ],
    "correctIndex": 0,
    "hint": "Kiểu hình lặn = 25% = q²; tính q rồi 2pq.",
    "explanation": "Kiểu hình lặn aa = 100% − 75% = 25% = q² ⇒ q = 0,5, p = 0,5. Tỉ lệ Aa = 2pq = 2 × 0,5 × 0,5 = 0,5 = 50%. Phương án 25% là tỉ lệ aa (hoặc AA). Phương án 37,5% là kết quả sai khi lấy 75% của 50%. Phương án 75% là tỉ lệ kiểu hình trội gồm cả AA và Aa. Kiểm tra: AA = p² = 0,25, Aa = 0,5, aa = 0,25, tổng bằng 1 nên quần thể thỏa p² + 2pq + q² = 1."
  },
  {
    "id": "B12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tự thụ phấn một thế hệ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quần thể có thành phần kiểu gene 0,2 AA : 0,4 Aa : 0,4 aa tự thụ phấn một thế hệ. Tỉ lệ kiểu gene aa ở F1 là:",
    "options": [
      "0,6",
      "0,3",
      "0,5",
      "0,4"
    ],
    "correctIndex": 2,
    "hint": "Aa tự thụ cho 1/4 AA : 1/2 Aa : 1/4 aa.",
    "explanation": "Ở F1: aa = 0,4 (từ aa tự thụ) + 0,4 × 1/4 (từ Aa tự thụ) = 0,4 + 0,1 = 0,5. Các kiểu gene còn lại: AA = 0,2 + 0,1 = 0,3; Aa = 0,4 × 1/2 = 0,2. Kiểm tra: 0,3 + 0,2 + 0,5 = 1. Phương án 0,4 là tỉ lệ aa ban đầu. Phương án 0,6 và 0,3 là kết quả của việc cộng sai phần Aa tự thụ."
  },
  {
    "id": "B12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số allele từ số cá thể",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một quần thể có 100 cá thể AA, 200 cá thể Aa và 200 cá thể aa. Tần số allele A là:",
    "options": [
      "0,4",
      "0,6",
      "0,3",
      "0,5"
    ],
    "correctIndex": 0,
    "hint": "Số allele A = 2 × 100 + 200; tổng allele = 2 × 500.",
    "explanation": "Số allele A = 2 × 100 + 200 = 400. Tổng số allele = 2 × 500 = 1000. Tần số A = 400/1000 = 0,4, suy ra a = 0,6. Phương án 0,6 là tần số a. Phương án 0,5 là tính nhầm bằng trung bình cộng của tần số AA và aa. Phương án 0,3 không ứng với phép tính nào. Kiến thức nền: mỗi cá thể lưỡng bội mang 2 allele của gene nên phải tính tần số allele trên tổng số allele (2 × số cá thể), không phải trên số cá thể; cá thể dị hợp Aa chỉ đóng góp 1 allele A."
  },
  {
    "id": "B12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Di - nhập gene làm thay đổi tần số allele",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quần thể 1 có 1000 cá thể, tần số allele a là 0,1. Có 200 cá thể từ quần thể 2 (tần số allele a là 0,4) nhập cư vào quần thể 1. Tần số allele a của quần thể 1 sau nhập cư là:",
    "options": [
      "0,2",
      "0,15",
      "0,12",
      "0,25"
    ],
    "correctIndex": 1,
    "hint": "Tần số mới = (1000 × 0,1 + 200 × 0,4)/1200.",
    "explanation": "Số cá thể tính theo allele a (hệ số 2 giống nhau nên triệt tiêu): ở quần thể 1: 1000 × 0,1 = 100; ở nhóm nhập cư: 200 × 0,4 = 80. Tổng = 180 trên 1200 cá thể, tần số a = 180/1200 = 0,15. Phương án 0,25 là trung bình đơn giản (0,1 + 0,4)/2. Phương án 0,2 và 0,12 là sai trọng số do bỏ qua kích thước nhóm."
  },
  {
    "id": "B12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất sinh con bệnh trong quần thể cân bằng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở người, bệnh do allele lặn nằm trên NST thường. Một quần thể người cân bằng di truyền có 16% người bị bệnh. Một cặp vợ chồng bình thường được chọn ngẫu nhiên trong quần thể này. Xác suất họ sinh con bị bệnh là:",
    "options": [
      "1/16",
      "16/49",
      "1/6",
      "4/49"
    ],
    "correctIndex": 3,
    "hint": "q² = 0,16 nên q = 0,4; xác suất một người bình thường là Aa = 2pq/(p² + 2pq).",
    "explanation": "q = 0,4, p = 0,6. Người bình thường chiếm p² + 2pq = 0,36 + 0,48 = 0,84; xác suất một người bình thường là Aa = 0,48/0,84 = 4/7. Con bị bệnh khi cả hai Aa (4/7 × 4/7 = 16/49) và con aa (1/4): 16/49 × 1/4 = 4/49. Phương án 16/49 quên nhân 1/4. Phương án 1/6 và 1/16 không ứng với phép tính theo số liệu của đề."
  },
  {
    "id": "B12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Gene trên NST X trong quần thể cân bằng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một gene có hai allele nằm trên NST X (không có allele trên Y); allele lặn gây bệnh. Quần thể cân bằng di truyền có 10% nam bị bệnh. Tỉ lệ nữ mang gene bệnh nhưng không bị bệnh (dị hợp) trong tổng số nữ là:",
    "options": [
      "9%",
      "1%",
      "18%",
      "20%"
    ],
    "correctIndex": 2,
    "hint": "Ở nam, tỉ lệ bệnh bằng q; ở nữ dị hợp = 2pq.",
    "explanation": "Nam có một NST X nên tỉ lệ nam bệnh = q = 0,1, p = 0,9. Trong giới nữ cân bằng: XAXA = p² = 0,81; XAXa = 2pq = 2 × 0,9 × 0,1 = 0,18; XaXa = q² = 0,01. Vậy tỉ lệ nữ dị hợp = 18%. Phương án 1% là tỉ lệ nữ bị bệnh. Phương án 9% = pq (quên nhân 2). Phương án 20% là 2q, không đúng."
  },
  {
    "id": "B12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ cá thể aa sau chọn lọc ở phôi",
    "category": "exam",
    "difficulty": "hard",
    "question": "Quần thể ngẫu phối có thành phần 0,64 AA : 0,32 Aa : 0,04 aa. Giả sử toàn bộ cá thể aa chết ở giai đoạn phôi, các cá thể còn lại giao phối ngẫu nhiên. Tỉ lệ kiểu gene aa ở đời con (tại thời điểm thụ tinh) là:",
    "options": [
      "1/36",
      "1/25",
      "1/9",
      "1/16"
    ],
    "correctIndex": 0,
    "hint": "Nhóm sinh sản gồm AA (0,64) và Aa (0,32); tần số a = 0,16/0,96.",
    "explanation": "Nhóm sinh sản có tổng 0,96, trong đó Aa = 0,32/0,96 = 1/3. Tần số allele a = (1/2) × 1/3 = 1/6. Giao phối ngẫu nhiên cho aa = (1/6)² = 1/36 ≈ 2,78%. Phương án 1/25 và 1/16 là tỉ lệ khi q = 1/5 hoặc 1/4. Phương án 1/9 ứng với q = 1/3 (quần thể 0,25 AA : 0,5 Aa : 0,25 aa). Kết quả cho thấy CLTN loại bỏ allele lặn gây hại rất chậm."
  },
  {
    "id": "B12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phân loại nhân tố sinh thái",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố sinh thái nào sau đây thuộc nhóm nhân tố hữu sinh?",
    "options": [
      "Ánh sáng",
      "Mối quan hệ giữa các sinh vật (cạnh tranh, kí sinh, ăn thịt)",
      "Nhiệt độ",
      "Độ ẩm không khí"
    ],
    "correctIndex": 1,
    "hint": "Nhân tố hữu sinh là tác động của thế giới sinh vật lên sinh vật khác.",
    "explanation": "Nhân tố sinh thái chia thành nhân tố vô sinh (nhiệt độ, ánh sáng, độ ẩm, pH, chất khoáng...) và nhân tố hữu sinh (các mối quan hệ giữa sinh vật với sinh vật, bao gồm tác động của con người). Cạnh tranh, kí sinh, ăn thịt là tác động của sinh vật này lên sinh vật khác nên thuộc nhân tố hữu sinh. Nhiệt độ, ánh sáng, độ ẩm là nhân tố vô sinh."
  },
  {
    "id": "B12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Giới hạn sinh thái",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giới hạn sinh thái là:",
    "options": [
      "Nơi ở của sinh vật",
      "Khoảng giá trị xác định của một nhân tố sinh thái mà trong khoảng đó sinh vật có thể tồn tại và phát triển",
      "Số lượng cá thể tối đa của một quần thể",
      "Tập hợp tất cả các nhân tố sinh thái của môi trường"
    ],
    "correctIndex": 1,
    "hint": "Giới hạn gồm điểm giới hạn dưới, điểm giới hạn trên và điểm cực thuận.",
    "explanation": "Giới hạn sinh thái là khoảng giá trị xác định của một nhân tố sinh thái mà sinh vật tồn tại và phát triển ổn định theo thời gian; nằm giữa giới hạn dưới và giới hạn trên, trong đó có điểm cực thuận (sinh vật sống tốt nhất) và các khoảng chống chịu ở hai phía. Nơi ở là địa điểm cư trú, còn tổng hợp các nhân tố sinh thái mà loài cần là ổ sinh thái; sức chứa của môi trường liên quan đến số lượng cá thể tối đa."
  },
  {
    "id": "B12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ổ sinh thái và nơi ở",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ổ sinh thái của một loài là:",
    "options": [
      "Nơi cư trú của loài",
      "Nơi loài kiếm ăn trong quần xã",
      "Không gian sinh thái mà ở đó tất cả các nhân tố sinh thái nằm trong giới hạn sinh thái cho phép loài tồn tại và phát triển",
      "Số lượng cá thể của loài trong quần xã"
    ],
    "correctIndex": 2,
    "hint": "Ổ sinh thái bao gồm cả nơi ở lẫn cách sống (nguồn thức ăn, thời gian hoạt động...).",
    "explanation": "Ổ sinh thái của loài là không gian sinh thái (hình học nhiều chiều) mà ở đó tất cả các nhân tố sinh thái của môi trường nằm trong giới hạn sinh thái cho phép loài tồn tại và phát triển lâu dài. Nó mô tả cách sống của loài (thức ăn, thời gian hoạt động, vị trí trong không gian). Nơi ở chỉ là địa điểm cư trú (một yếu tố của ổ sinh thái), nên 'nơi cư trú' là khái niệm khác."
  },
  {
    "id": "B12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh giới hạn nhiệt độ của hai loài cá",
    "category": "application",
    "difficulty": "medium",
    "question": "Cá rô phi sống được trong khoảng nhiệt độ từ 5,6°C đến 42°C; cá chép sống được trong khoảng từ 2°C đến 44°C. Khoảng giới hạn nhiệt độ của cá chép rộng hơn cá rô phi bao nhiêu độ?",
    "options": [
      "3,6°C",
      "36,4°C",
      "5,6°C",
      "2°C"
    ],
    "correctIndex": 2,
    "hint": "Tính độ rộng của từng khoảng (giới hạn trên − giới hạn dưới) rồi lấy hiệu.",
    "explanation": "Độ rộng giới hạn nhiệt độ của cá rô phi = 42 − 5,6 = 36,4°C; của cá chép = 44 − 2 = 42°C. Chênh lệch = 42 − 36,4 = 5,6°C. Phương án 36,4°C là độ rộng của cá rô phi, 2°C và 3,6°C là các hiệu của từng giới hạn riêng lẻ (không phải độ rộng khoảng). Loài có giới hạn sinh thái rộng thường phân bố rộng hơn."
  },
  {
    "id": "B12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Giới hạn sinh thái và vùng phân bố",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loài sinh vật có giới hạn sinh thái rộng đối với nhiều nhân tố sinh thái thường có đặc điểm nào?",
    "options": [
      "Có vùng phân bố rộng",
      "Chỉ sống ở một môi trường nhất định",
      "Có vùng phân bố hẹp",
      "Không bị ảnh hưởng bởi nhân tố sinh thái"
    ],
    "correctIndex": 0,
    "hint": "Loài chịu đựng được nhiều điều kiện thì có thể sống ở nhiều nơi.",
    "explanation": "Một loài có giới hạn sinh thái rộng đối với nhiều nhân tố thì chịu đựng được nhiều điều kiện môi trường khác nhau, nên có vùng phân bố rộng (như cá chép, cây lau sậy). Ngược lại loài có giới hạn sinh thái hẹp chỉ sống ở các môi trường đặc biệt, phân bố hẹp. Không có loài nào hoàn toàn không bị ảnh hưởng bởi các nhân tố sinh thái; chúng chỉ chịu đựng được trong giới hạn nhất định."
  },
  {
    "id": "B12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thích nghi với ánh sáng ở thực vật",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đặc điểm nào sau đây thường gặp ở cây ưa bóng (sống dưới tán rừng)?",
    "options": [
      "Lá có lớp cutin dày, tầng lông bao phủ",
      "Thân cao thẳng, nhiều cành ở gần gốc",
      "Phiến lá dày, hẹp, màu xanh nhạt, mô giậu phát triển mạnh",
      "Phiến lá mỏng, rộng, màu xanh sẫm, mô giậu kém phát triển"
    ],
    "correctIndex": 3,
    "hint": "Cây ưa bóng cần thu nhận tối đa lượng ánh sáng yếu dưới tán.",
    "explanation": "Cây ưa bóng sống dưới tán rừng, ánh sáng yếu nên lá có phiến mỏng, rộng, màu xanh sẫm (nhiều diệp lục), mô giậu kém phát triển để thu được nhiều ánh sáng tán xạ. Cây ưa sáng có lá dày, hẹp, màu xanh nhạt, mô giậu phát triển, lớp cutin dày để chống mất nước dưới ánh sáng mạnh. Hai phương án còn lại mô tả cây ưa sáng hoặc cây ở môi trường khô nóng."
  },
  {
    "id": "B12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc Allen",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo quy tắc Allen, so với các động vật hằng nhiệt cùng loài hoặc loài gần nhau ở vùng nóng, những loài sống ở vùng ôn đới lạnh có:",
    "options": [
      "Tai, đuôi, chi lớn hơn để dự trữ mỡ",
      "Kích thước các phần phụ không thay đổi",
      "Tai, đuôi, chi lớn hơn để tăng tỏa nhiệt",
      "Tai, đuôi, chi và các phần thò ra ngoài cơ thể nhỏ hơn để giảm mất nhiệt"
    ],
    "correctIndex": 3,
    "hint": "Tỉ lệ diện tích bề mặt/thể tích giảm sẽ làm giảm sự mất nhiệt.",
    "explanation": "Quy tắc Allen: động vật hằng nhiệt sống ở vùng lạnh có tai, đuôi, chi... nhỏ hơn so với loài tương tự ở vùng nóng, nhằm giảm diện tích tỏa nhiệt và giữ nhiệt (ví dụ cáo Bắc cực tai nhỏ hơn cáo sa mạc). Quy tắc Bergmann bổ sung: động vật hằng nhiệt ở vùng lạnh có kích thước cơ thể lớn hơn. Các phương án khác đảo ngược quy tắc hoặc đưa ra cơ chế không phù hợp."
  },
  {
    "id": "B12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phân li ổ sinh thái",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên cùng một cây, nhiều loài chim ăn sâu cùng sinh sống nhưng mỗi loài kiếm ăn ở tầng tán và vị trí khác nhau. Sự phân hóa này có ý nghĩa gì?",
    "options": [
      "Làm tăng cạnh tranh để chọn lọc loài mạnh nhất",
      "Dẫn tới loại trừ hoàn toàn các loài yếu",
      "Làm các loài chim giao phối với nhau thường xuyên hơn",
      "Giảm sự cạnh tranh giữa các loài, cho phép nhiều loài cùng tồn tại trong một quần xã"
    ],
    "correctIndex": 3,
    "hint": "Ổ sinh thái của các loài chồng lấp càng ít thì cạnh tranh càng giảm.",
    "explanation": "Khi các loài có ổ sinh thái chồng lấp nhiều (cùng nguồn thức ăn, cùng vị trí) sẽ cạnh tranh gay gắt. Sự phân hóa ổ sinh thái (kiếm ăn ở tầng khác nhau, thời gian khác nhau) làm giảm cạnh tranh, giúp nhiều loài cùng tồn tại và sử dụng hiệu quả nguồn sống. Điều này khác với nguyên tắc loại trừ cạnh tranh, vốn xảy ra khi hai loài có ổ sinh thái trùng nhau hoàn toàn."
  },
  {
    "id": "B12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Xét điều kiện tồn tại với hai nhân tố",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loài có giới hạn sinh thái về nhiệt độ là 10 - 38°C và về độ ẩm là 60 - 90%. Cho 5 điều kiện (nhiệt độ; độ ẩm): (a) 30°C; 75%; (b) 36°C; 80%; (c) 40°C; 75%; (d) 20°C; 65%; (e) 28°C; 95%. Số điều kiện loài này không thể tồn tại là:",
    "options": [
      "3",
      "4",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Loài chỉ tồn tại khi tất cả các nhân tố sinh thái đồng thời nằm trong giới hạn sinh thái của nó.",
    "explanation": "Điều kiện (a): 30°C và 75% đều trong giới hạn nên tồn tại. (b): 36°C và 80% đều trong giới hạn nên tồn tại (tuy 36°C gần giới hạn trên). (c): 40°C vượt giới hạn trên 38°C nên loài không tồn tại. (d): 20°C và 65% đều trong giới hạn nên tồn tại. (e): độ ẩm 95% vượt giới hạn trên 90% nên loài không tồn tại dù nhiệt độ 28°C thích hợp. Vậy có 2 điều kiện (c) và (e) loài không thể tồn tại."
  },
  {
    "id": "B12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng nhiệt hữu hiệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loài sâu có ngưỡng nhiệt phát triển C = 10°C và tổng nhiệt hữu hiệu cho một chu kì phát triển là S = 200 độ-ngày. Biết thời gian phát triển n = S/(T − C) với T là nhiệt độ trung bình. Nếu nhiệt độ trung bình là 25°C, một chu kì phát triển kéo dài khoảng:",
    "options": [
      "13,3 ngày",
      "10 ngày",
      "8 ngày",
      "20 ngày"
    ],
    "correctIndex": 0,
    "hint": "Thay S = 200, T = 25, C = 10 vào công thức n = S/(T − C).",
    "explanation": "Thời gian một chu kì n = 200/(25 − 10) = 200/15 ≈ 13,3 ngày. Phương án 20 ngày ứng với T = 20°C (200/10). Phương án 8 ngày là 200/25 (quên trừ ngưỡng nhiệt C). Phương án 10 ngày ứng với T = 30°C. Công thức này cho thấy nhiệt độ cao hơn thì sâu phát triển nhanh hơn, và là cơ sở dự báo thời điểm bùng phát dịch sâu bệnh."
  },
  {
    "id": "B12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm quần thể sinh vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập hợp nào sau đây là một quần thể sinh vật?",
    "options": [
      "Các cá thể cá chép sống trong một hồ nước",
      "Tất cả các loài chim sống trong một cánh đồng",
      "Các cây cỏ và cây bụi trong một khu rừng",
      "Các cá thể cá chép và cá rô phi sống trong một hồ"
    ],
    "correctIndex": 0,
    "hint": "Quần thể gồm các cá thể cùng loài, cùng sống trong một khoảng không gian, thời gian xác định, có khả năng sinh sản.",
    "explanation": "Quần thể sinh vật là tập hợp các cá thể cùng loài, cùng sinh sống trong một khoảng không gian xác định, vào một thời điểm xác định và có khả năng sinh sản tạo thế hệ mới. Các cá thể cá chép trong một hồ thỏa mãn. Các phương án còn lại gồm nhiều loài khác nhau nên là quần xã (hoặc một phần của quần xã)."
  },
  {
    "id": "B12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các kiểu phân bố cá thể",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kiểu phân bố đồng đều của các cá thể trong quần thể thường xuất hiện khi:",
    "options": [
      "Quần thể có kích thước rất nhỏ",
      "Các cá thể không cạnh tranh và điều kiện sống đồng nhất",
      "Điều kiện sống phân bố không đồng đều và các cá thể có xu hướng sống tụ họp",
      "Điều kiện sống phân bố đồng đều và có sự cạnh tranh gay gắt giữa các cá thể"
    ],
    "correctIndex": 3,
    "hint": "Phân bố đồng đều giúp giảm sự cạnh tranh giữa các cá thể.",
    "explanation": "Phân bố đồng đều xuất hiện khi điều kiện sống phân bố đồng đều trong môi trường và giữa các cá thể có sự cạnh tranh gay gắt (hoặc lãnh thổ rõ rệt), như cây thông trong rừng thông, chim hải âu làm tổ. Phân bố theo nhóm xảy ra khi điều kiện sống không đồng đều hoặc cá thể sống tụ họp. Phân bố ngẫu nhiên khi điều kiện sống đồng nhất và các cá thể không cạnh tranh."
  },
  {
    "id": "B12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tính mật độ quần thể",
    "category": "application",
    "difficulty": "easy",
    "question": "Một quần thể thú có 450 cá thể sống trên diện tích 3 ha. Mật độ của quần thể này là:",
    "options": [
      "150 cá thể/ha",
      "0,0067 cá thể/ha",
      "1350 cá thể/ha",
      "453 cá thể/ha"
    ],
    "correctIndex": 0,
    "hint": "Mật độ = số lượng cá thể / diện tích.",
    "explanation": "Mật độ cá thể = số cá thể/diện tích = 450/3 = 150 cá thể/ha. Phương án 1350 do nhân thay vì chia. Phương án 0,0067 do chia ngược (3/450). Phương án 453 do cộng số cá thể với diện tích. Mật độ là đặc trưng cơ bản ảnh hưởng đến mức sử dụng nguồn sống, khả năng sinh sản và tử vong của quần thể."
  },
  {
    "id": "B12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kích thước quần thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có 1000 cá thể ở đầu năm. Trong năm có 150 cá thể sinh ra, 80 cá thể chết, 20 cá thể nhập cư và 40 cá thể xuất cư. Kích thước quần thể vào cuối năm là:",
    "options": [
      "1110",
      "1070",
      "1050",
      "1090"
    ],
    "correctIndex": 2,
    "hint": "N_t = N₀ + B − D + I − E.",
    "explanation": "Kích thước quần thể cuối năm = N₀ + B − D + I − E = 1000 + 150 − 80 + 20 − 40 = 1050 cá thể. Phương án 1070 là kết quả khi bỏ qua cả nhập cư và xuất cư (1000 + 150 − 80). Phương án 1090 do bỏ qua xuất cư (1000 + 150 − 80 + 20). Phương án 1110 do cộng xuất cư thay vì trừ (1000 + 150 − 80 + 40)."
  },
  {
    "id": "B12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đường cong tăng trưởng thực tế",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đường cong tăng trưởng thực tế của quần thể có dạng chữ S vì:",
    "options": [
      "Các cá thể không cạnh tranh nhau",
      "Môi trường bị giới hạn về nguồn sống, không gian nên tốc độ tăng trưởng giảm dần khi tiến đến sức chứa K",
      "Tỉ lệ tử vong luôn bằng 0",
      "Quần thể sinh sản vô hạn trong môi trường lí tưởng"
    ],
    "correctIndex": 1,
    "hint": "Khi số lượng cá thể đến gần sức chứa của môi trường, cạnh tranh tăng mạnh.",
    "explanation": "Trong tự nhiên, nguồn sống, không gian, kẻ thù... là các nhân tố hạn chế nên quần thể tăng trưởng nhanh ở giai đoạn đầu rồi chậm dần khi đến gần sức chứa của môi trường K, đường cong có dạng chữ S (tăng trưởng logistic). Đường cong chữ J ứng với tăng trưởng theo tiềm năng sinh học trong điều kiện môi trường không giới hạn, ít gặp trong thực tế."
  },
  {
    "id": "B12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tháp tuổi của quần thể",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tháp tuổi có đáy rộng, các nhóm tuổi sau giảm dần nhanh và đỉnh hẹp thể hiện quần thể có đặc điểm nào?",
    "options": [
      "Quần thể đang phát triển, nhóm tuổi trước sinh sản chiếm tỉ lệ lớn",
      "Quần thể ổn định",
      "Quần thể không có cấu trúc tuổi",
      "Quần thể suy thoái, nhóm tuổi sau sinh sản chiếm tỉ lệ lớn"
    ],
    "correctIndex": 0,
    "hint": "Đáy tháp rộng nghĩa là có nhiều cá thể non.",
    "explanation": "Tháp tuổi có đáy rộng (nhiều cá thể trước sinh sản), đỉnh hẹp thể hiện quần thể trẻ, tỉ lệ sinh cao nên đang phát triển. Tháp ổn định có đáy và thân tương đối đều, tháp suy thoái có đáy hẹp hơn thân (ít cá thể non, nhiều cá thể già). Cấu trúc tuổi giúp dự đoán xu hướng biến động số lượng cá thể."
  },
  {
    "id": "B12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tăng trưởng theo hàm mũ",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể ban đầu có 500 cá thể, tăng trưởng theo tiềm năng sinh học với tốc độ tăng 20% mỗi năm (môi trường không giới hạn). Sau 3 năm số cá thể của quần thể là:",
    "options": [
      "864",
      "800",
      "1080",
      "1728"
    ],
    "correctIndex": 0,
    "hint": "N = N₀ × (1 + 0,2)ⁿ.",
    "explanation": "N = 500 × (1,2)³ = 500 × 1,728 = 864 cá thể. Phương án 800 là kết quả khi tính tăng tuyến tính (500 + 3 × 100, mỗi năm chỉ tăng 20% của số ban đầu) thay vì cộng dồn theo lãi kép. Phương án 1080 không ứng với phép tính hàm mũ nào của đề. Phương án 1728 là (1,2)³ × 1000, dùng nhầm số ban đầu. Tăng trưởng theo hàm mũ làm đường cong có dạng chữ J."
  },
  {
    "id": "B12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Ước lượng kích thước quần thể bằng đánh dấu - bắt lại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để ước lượng kích thước quần thể cá trong hồ, người ta bắt 100 con, đánh dấu rồi thả lại. Sau một thời gian bắt lại 120 con, trong đó có 15 con có dấu. Kích thước quần thể ước lượng là:",
    "options": [
      "1000 con",
      "800 con",
      "1200 con",
      "1800 con"
    ],
    "correctIndex": 1,
    "hint": "N = (số bắt lần 1 × số bắt lần 2)/số con có dấu ở lần 2.",
    "explanation": "Theo phương pháp đánh dấu - bắt lại: N = (100 × 120)/15 = 800 con. Cơ sở: tỉ lệ cá thể có dấu ở lần bắt thứ hai (15/120 = 1/8) bằng tỉ lệ số cá thể đã đánh dấu trên toàn quần thể (100/N) nên N = 800. Phương án 1200 do lấy số con có dấu là 10 thay vì 15 (100 × 120/10); phương án 1800 do nhân 15 × 120 thay vì chia; phương án 1000 là số tròn không dựa vào công thức và số liệu của đề."
  },
  {
    "id": "B12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Biến động số lượng quần thể qua nhiều năm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quần thể có 200 cá thể. Mỗi năm tỉ lệ sinh là 12%, tỉ lệ tử là 8%, tỉ lệ xuất cư là 2%, tỉ lệ nhập cư là 1% (so với số cá thể đầu năm). Sau 2 năm, số cá thể của quần thể xấp xỉ là:",
    "options": [
      "206",
      "224",
      "212",
      "218"
    ],
    "correctIndex": 2,
    "hint": "Tốc độ tăng = 12% − 8% − 2% + 1% = 3% mỗi năm; N = 200 × (1,03)².",
    "explanation": "Mức tăng ròng mỗi năm = 12% − 8% − 2% + 1% = 3%. Sau 1 năm: 200 × 1,03 = 206; sau 2 năm: 206 × 1,03 = 212,18 ≈ 212 cá thể. Phương án 206 là số sau 1 năm. Phương án 224 là kết quả khi bỏ xuất cư, nhập cư và tử vong (200 × 1,12). Phương án 218 ứng với mức tăng 9% mỗi năm (200 × 1,09), do tính nhầm 12% − 2% − 1% (bỏ tử vong, trừ nhầm cả nhập cư)."
  },
  {
    "id": "B12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Mô hình tăng trưởng logistic",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Theo mô hình logistic, tốc độ tăng trưởng của quần thể là dN/dt = r·N·(K − N)/K. Với r = 0,1/năm, N = 200, K = 1000 thì tốc độ tăng trưởng tức thời là:",
    "options": [
      "80 cá thể/năm",
      "10 cá thể/năm",
      "16 cá thể/năm",
      "20 cá thể/năm"
    ],
    "correctIndex": 2,
    "hint": "Thay các giá trị vào công thức, chú ý hệ số (K − N)/K.",
    "explanation": "dN/dt = 0,1 × 200 × (1000 − 200)/1000 = 0,1 × 200 × 0,8 = 16 cá thể/năm. Phương án 20 cá thể/năm = r·N là tốc độ theo tiềm năng sinh học (bỏ hệ số hạn chế (K − N)/K = 0,8). Phương án 80 và 10 là kết quả của các phép nhân sai. Hệ số (K − N)/K cho biết phần môi trường còn lại chưa được sử dụng, làm giảm tốc độ tăng trưởng khi N tiến gần K."
  },
  {
    "id": "B12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm quần xã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quần xã sinh vật là:",
    "options": [
      "Tập hợp các sinh vật và các nhân tố vô sinh của môi trường",
      "Tập hợp các cá thể khác loài sống ở nhiều khu vực khác nhau",
      "Tập hợp các quần thể thuộc các loài khác nhau cùng sống trong một không gian xác định, có quan hệ gắn bó với nhau",
      "Tập hợp các cá thể cùng loài sống trong một khu vực"
    ],
    "correctIndex": 2,
    "hint": "Quần xã gồm nhiều quần thể khác loài.",
    "explanation": "Quần xã sinh vật là tập hợp các quần thể thuộc các loài khác nhau cùng sống trong một không gian xác định (sinh cảnh), có mối quan hệ gắn bó với nhau như một thể thống nhất. Tập hợp cá thể cùng loài là quần thể. Tập hợp các sinh vật cùng với các nhân tố vô sinh của môi trường là hệ sinh thái."
  },
  {
    "id": "B12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ cộng sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Địa y là sự kết hợp giữa nấm và tảo (hoặc vi khuẩn lam), cả hai đều có lợi. Mối quan hệ này là:",
    "options": [
      "Hội sinh",
      "Cộng sinh",
      "Hợp tác",
      "Kí sinh"
    ],
    "correctIndex": 1,
    "hint": "Cộng sinh là quan hệ chặt chẽ bắt buộc, hai bên cùng có lợi.",
    "explanation": "Trong địa y, tảo quang hợp cung cấp chất hữu cơ cho nấm, còn nấm cung cấp nước, muối khoáng và bảo vệ cho tảo. Hai bên cùng có lợi và gắn bó chặt chẽ không thể tách rời nên là quan hệ cộng sinh. Hợp tác cũng là hai bên cùng có lợi nhưng không bắt buộc (như chim sáo và trâu rừng). Hội sinh là một bên có lợi, bên kia không bị hại; kí sinh là một bên có lợi, bên kia bị hại."
  },
  {
    "id": "B12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ ức chế - cảm nhiễm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng tảo giáp nở hoa trên biển, tiết chất độc làm chết cá, tôm và các loài thủy sinh khác là mối quan hệ:",
    "options": [
      "Ức chế - cảm nhiễm",
      "Cạnh tranh",
      "Cộng sinh",
      "Kí sinh"
    ],
    "correctIndex": 0,
    "hint": "Một loài tiết chất gây hại cho các loài khác mà bản thân không có lợi hay hại rõ rệt.",
    "explanation": "Trong quan hệ ức chế - cảm nhiễm, sinh vật này tiết chất làm ảnh hưởng xấu đến sinh vật khác sống chung mà bản thân không có lợi hay bị hại (như tảo giáp tiết độc tố, cây tỏi tiết chất kìm hãm vi sinh vật). Cạnh tranh là các loài tranh giành nguồn sống. Kí sinh là sống nhờ trên cơ thể vật chủ và lấy chất dinh dưỡng. Cộng sinh là hai bên cùng có lợi."
  },
  {
    "id": "B12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên tắc loại trừ cạnh tranh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi nuôi hai loài trùng cỏ Paramecium aurelia và Paramecium caudatum chung trong một bể nuôi cấy với cùng nguồn thức ăn, kết quả sau một thời gian là P. aurelia tồn tại còn P. caudatum bị tiêu diệt. Kết quả này minh họa:",
    "options": [
      "Nguyên tắc loại trừ cạnh tranh giữa hai loài có ổ sinh thái trùng nhau",
      "Quan hệ vật ăn thịt - con mồi",
      "Quan hệ cộng sinh",
      "Quan hệ hội sinh"
    ],
    "correctIndex": 0,
    "hint": "Hai loài có nhu cầu về nguồn sống giống nhau sẽ cạnh tranh gay gắt.",
    "explanation": "Hai loài trùng cỏ có ổ sinh thái trùng nhau (cùng thức ăn là vi khuẩn) nên cạnh tranh gay gắt; loài có ưu thế (sinh sản nhanh hơn) tồn tại, loài còn lại bị loại trừ. Đó là nguyên tắc loại trừ cạnh tranh của Gause. Hai loài này không ăn nhau (không phải vật ăn thịt - con mồi) và không có lợi cho nhau (không cộng sinh, hội sinh)."
  },
  {
    "id": "B12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt quan hệ kí sinh và vật ăn thịt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phát biểu nào sau đây đúng khi phân biệt quan hệ kí sinh với quan hệ vật ăn thịt - con mồi?",
    "options": [
      "Cả hai đều là quan hệ cộng sinh",
      "Sinh vật kí sinh thường nhỏ hơn vật chủ, sống bám trên hoặc trong vật chủ và thường không giết chết vật chủ ngay",
      "Vật ăn thịt thường nhỏ hơn con mồi và sống bám trên con mồi",
      "Sinh vật kí sinh luôn giết chết vật chủ ngay lập tức"
    ],
    "correctIndex": 1,
    "hint": "Kí sinh lấy chất dinh dưỡng từ vật chủ trong thời gian dài; vật ăn thịt giết con mồi để ăn.",
    "explanation": "Sinh vật kí sinh (như giun sán, bọ chét, tầm gửi) thường nhỏ hơn vật chủ, sống bám trên hoặc trong cơ thể vật chủ và lấy chất dinh dưỡng, thường không giết vật chủ ngay. Vật ăn thịt giết chết con mồi rồi ăn; thường có kích thước lớn hơn hoặc linh hoạt hơn con mồi. Cả hai đều là quan hệ đối kháng (một bên có lợi, một bên bị hại), không phải cộng sinh."
  },
  {
    "id": "B12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Độ đa dạng và tính ổn định của quần xã",
    "category": "theory",
    "difficulty": "medium",
    "question": "So sánh rừng mưa nhiệt đới với đồng cỏ ôn đới, nhận định nào sau đây thường đúng?",
    "options": [
      "Rừng mưa nhiệt đới có độ đa dạng loài cao hơn và cấu trúc quần xã ổn định hơn",
      "Hai quần xã có độ đa dạng tương đương",
      "Đồng cỏ ôn đới có độ đa dạng loài cao hơn",
      "Quần xã có độ đa dạng thấp ổn định hơn quần xã đa dạng"
    ],
    "correctIndex": 0,
    "hint": "Càng nhiều loài thì lưới thức ăn càng phức tạp và quần xã càng ít bị biến động.",
    "explanation": "Rừng mưa nhiệt đới có điều kiện thuận lợi (nóng ẩm quanh năm) nên có số loài rất lớn, lưới thức ăn phức tạp, các mối quan hệ giữa loài đa dạng nên cấu trúc ổn định và ít bị biến động khi một vài loài suy giảm. Quần xã có độ đa dạng thấp thường kém ổn định hơn. Vì vậy phương án 'rừng mưa nhiệt đới có độ đa dạng cao và ổn định hơn' là đúng."
  },
  {
    "id": "B12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Loài chủ chốt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loài chủ chốt trong quần xã là loài:",
    "options": [
      "Luôn có số lượng cá thể nhiều nhất trong quần xã",
      "Có sinh khối lớn nhất",
      "Có vai trò quan trọng trong việc duy trì cấu trúc quần xã, dù số lượng cá thể không nhiều",
      "Chỉ có ở một quần xã nhất định"
    ],
    "correctIndex": 2,
    "hint": "Nếu loài này bị loại bỏ thì cấu trúc quần xã thay đổi mạnh.",
    "explanation": "Loài chủ chốt có vai trò kiểm soát và duy trì cấu trúc quần xã; sự biến mất của nó làm thay đổi mạnh số lượng các loài khác, dù số lượng cá thể hay sinh khối không lớn (ví dụ sao biển Pisaster ăn trai ở vùng bờ đá, giúp duy trì đa dạng loài). Loài ưu thế mới là loài có số lượng cá thể hoặc sinh khối lớn nhất, chi phối quần xã."
  },
  {
    "id": "B12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ hỗ trợ trong quần xã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các ví dụ: (1) phong lan sống bám trên thân cây gỗ; (2) cá ép bám vào cá lớn để di chuyển; (3) vi khuẩn nốt sần sống trong rễ cây họ Đậu; (4) sâu ăn lá cây; (5) chim sáo đậu trên lưng trâu rừng bắt rận. Số ví dụ thuộc nhóm quan hệ hỗ trợ (cộng sinh, hợp tác, hội sinh) là:",
    "options": [
      "3",
      "5",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Quan hệ hỗ trợ là quan hệ trong đó không có loài nào bị hại.",
    "explanation": "(1) phong lan sống bám trên thân cây gỗ: hội sinh (phong lan có lợi, cây gỗ không bị hại). (2) cá ép bám cá lớn: hội sinh. (3) vi khuẩn nốt sần - cây họ Đậu: cộng sinh (cố định đạm cho cây, cây cung cấp chất hữu cơ cho vi khuẩn). (5) chim sáo - trâu rừng: hợp tác (chim có thức ăn, trâu được bắt rận). (4) sâu ăn lá cây là quan hệ động vật ăn thực vật (một bên có lợi, một bên bị hại) nên không thuộc quan hệ hỗ trợ. Vậy có 4 ví dụ."
  },
  {
    "id": "B12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Diễn thế nguyên sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên một đảo mới hình thành do núi lửa phun trào chưa có sinh vật, quần xã sinh vật đầu tiên (loài tiên phong) thường là:",
    "options": [
      "Các loài thú ăn thịt, sau đó đến thực vật",
      "Các loài chim lớn, sau đó đến địa y",
      "Địa y và các sinh vật tự dưỡng nhỏ bé, sau đó đến rêu, cỏ, cây bụi và cây gỗ",
      "Cây gỗ lớn, sau đó đến cây bụi và cỏ"
    ],
    "correctIndex": 2,
    "hint": "Môi trường trơ trụi, đất chưa phát triển nên loài đầu tiên phải chịu được điều kiện khắc nghiệt.",
    "explanation": "Đây là diễn thế nguyên sinh bắt đầu từ môi trường chưa có sinh vật. Loài tiên phong (địa y, vi sinh vật tự dưỡng) phân hủy đá, tạo lớp đất mỏng; tiếp theo là rêu, cỏ, cây bụi và cuối cùng là cây gỗ khi đất đủ dày và giàu dinh dưỡng. Quá trình kết thúc ở quần xã đỉnh cực tương đối ổn định. Thú ăn thịt, chim lớn hay cây gỗ không thể là loài đầu tiên vì chưa có điều kiện sống phù hợp."
  },
  {
    "id": "B12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Chỉ số đa dạng Simpson",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần xã có 5 loài với số cá thể lần lượt là 40, 30, 20, 8 và 2 (tổng 100). Chỉ số đa dạng Simpson D = 1 − Σpᵢ² (pᵢ là tỉ lệ cá thể loài i) của quần xã là:",
    "options": [
      "0,703",
      "0,5",
      "0,4",
      "0,297"
    ],
    "correctIndex": 0,
    "hint": "Tính pᵢ = 0,4; 0,3; 0,2; 0,08; 0,02 rồi lấy tổng bình phương.",
    "explanation": "Σpᵢ² = 0,4² + 0,3² + 0,2² + 0,08² + 0,02² = 0,16 + 0,09 + 0,04 + 0,0064 + 0,0004 = 0,2968. Chỉ số Simpson D = 1 − 0,2968 = 0,7032 ≈ 0,703. Phương án 0,297 chính là Σpᵢ² (chưa lấy 1 trừ). Phương án 0,4 là tỉ lệ loài phong phú nhất. Phương án 0,5 không ứng với phép tính. D càng gần 1 thì quần xã càng đa dạng."
  },
  {
    "id": "B12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thành phần của hệ sinh thái",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ sinh thái bao gồm những thành phần nào?",
    "options": [
      "Quần thể sinh vật và sinh vật phân giải",
      "Chỉ gồm các nhân tố vô sinh",
      "Chỉ gồm các sinh vật sản xuất và sinh vật tiêu thụ",
      "Quần xã sinh vật và sinh cảnh (môi trường vô sinh)"
    ],
    "correctIndex": 3,
    "hint": "Hệ sinh thái là một hệ thống sinh học gồm cả phần sống và phần không sống.",
    "explanation": "Hệ sinh thái gồm quần xã sinh vật (sinh vật sản xuất, sinh vật tiêu thụ, sinh vật phân giải) và sinh cảnh (các nhân tố vô sinh như đất, nước, ánh sáng, nhiệt độ). Các sinh vật và môi trường tác động qua lại thông qua chu trình vật chất và dòng năng lượng. Phương án chỉ gồm một nhóm sinh vật hoặc chỉ gồm nhân tố vô sinh đều thiếu thành phần."
  },
  {
    "id": "B12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Sinh vật phân giải",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm sinh vật nào đóng vai trò phân giải xác chết và chất thải hữu cơ thành các chất vô cơ trả lại môi trường?",
    "options": [
      "Động vật ăn thịt",
      "Vi khuẩn và nấm hoại sinh",
      "Động vật ăn cỏ",
      "Thực vật quang hợp"
    ],
    "correctIndex": 1,
    "hint": "Nhóm này sống nhờ chất hữu cơ chết.",
    "explanation": "Sinh vật phân giải (chủ yếu là vi khuẩn, nấm hoại sinh, giun đất) phân giải xác chết và chất thải hữu cơ thành chất vô cơ (CO₂, nước, muối khoáng), trả lại môi trường cho sinh vật sản xuất sử dụng, giúp khép kín chu trình vật chất. Thực vật quang hợp là sinh vật sản xuất; động vật ăn cỏ và ăn thịt là sinh vật tiêu thụ."
  },
  {
    "id": "B12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bậc dinh dưỡng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong chuỗi thức ăn, sinh vật tiêu thụ bậc 1 là:",
    "options": [
      "Động vật ăn thực vật",
      "Thực vật quang hợp",
      "Động vật ăn thịt bậc 1",
      "Vi khuẩn phân giải"
    ],
    "correctIndex": 0,
    "hint": "Sinh vật sản xuất là bậc dinh dưỡng cấp 1; sinh vật tiêu thụ bậc 1 ăn sinh vật sản xuất.",
    "explanation": "Sinh vật sản xuất (thực vật, tảo) là bậc dinh dưỡng cấp 1. Sinh vật tiêu thụ bậc 1 (động vật ăn thực vật, bậc dinh dưỡng cấp 2) trực tiếp ăn sinh vật sản xuất. Động vật ăn thịt bậc 1 ăn động vật ăn thực vật nên là sinh vật tiêu thụ bậc 2. Vi khuẩn phân giải không thuộc một bậc dinh dưỡng cố định trong chuỗi mà phân giải chất hữu cơ từ mọi bậc."
  },
  {
    "id": "B12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định bậc dinh dưỡng trong chuỗi",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho chuỗi thức ăn: Lúa → sâu → ếch → rắn → diều hâu. Rắn thuộc sinh vật tiêu thụ bậc mấy và bậc dinh dưỡng cấp mấy?",
    "options": [
      "Sinh vật tiêu thụ bậc 3, bậc dinh dưỡng cấp 3",
      "Sinh vật tiêu thụ bậc 2, bậc dinh dưỡng cấp 3",
      "Sinh vật tiêu thụ bậc 4, bậc dinh dưỡng cấp 5",
      "Sinh vật tiêu thụ bậc 3, bậc dinh dưỡng cấp 4"
    ],
    "correctIndex": 3,
    "hint": "Lúa là bậc dinh dưỡng cấp 1; tiêu thụ bậc k thuộc bậc dinh dưỡng cấp k + 1.",
    "explanation": "Lúa là sinh vật sản xuất, bậc dinh dưỡng cấp 1; sâu là tiêu thụ bậc 1 (cấp 2); ếch là tiêu thụ bậc 2 (cấp 3); rắn là tiêu thụ bậc 3 (cấp 4); diều hâu là tiêu thụ bậc 4 (cấp 5). Do đó rắn là sinh vật tiêu thụ bậc 3 và thuộc bậc dinh dưỡng cấp 4. Các phương án khác nhầm số thứ tự bậc tiêu thụ với bậc dinh dưỡng."
  },
  {
    "id": "B12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm số chuỗi thức ăn trong lưới thức ăn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một lưới thức ăn: cỏ là thức ăn của châu chấu và thỏ; châu chấu là thức ăn của ếch và chim; ếch và chim đều là thức ăn của rắn; thỏ là thức ăn của cáo; rắn là thức ăn của đại bàng. Số chuỗi thức ăn trong lưới này (tính từ cỏ đến sinh vật không bị ăn thêm) là:",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Đi theo từng hướng từ cỏ đến sinh vật cuối cùng.",
    "explanation": "Các chuỗi thức ăn: (1) cỏ → châu chấu → ếch → rắn → đại bàng; (2) cỏ → châu chấu → chim → rắn → đại bàng; (3) cỏ → thỏ → cáo. Không còn đường đi nào khác nên có 3 chuỗi thức ăn. Phương án 4 hoặc 5 do đếm các đoạn con của chuỗi (ví dụ cỏ → thỏ) như một chuỗi riêng; phương án 2 do bỏ sót nhánh chim hoặc thỏ."
  },
  {
    "id": "B12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tháp sinh thái",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại tháp sinh thái nào luôn có dạng chuẩn (đáy rộng, đỉnh hẹp) trong mọi hệ sinh thái?",
    "options": [
      "Tháp năng lượng",
      "Tháp số lượng",
      "Tháp sinh khối",
      "Tháp sinh khối ở hệ sinh thái nước"
    ],
    "correctIndex": 0,
    "hint": "Năng lượng luôn bị thất thoát qua mỗi bậc dinh dưỡng.",
    "explanation": "Do năng lượng bị mất mát (hô hấp, nhiệt, chất thải) qua mỗi bậc dinh dưỡng nên năng lượng ở bậc sau luôn nhỏ hơn bậc trước (hiệu suất khoảng 10%), tháp năng lượng luôn có dạng chuẩn. Tháp số lượng có thể ngược (nhiều sâu ăn trên một cây to) và tháp sinh khối ở sinh thái nước có thể ngược (sinh khối tảo nhỏ hơn sinh khối động vật phù du vì tảo sinh sản rất nhanh)."
  },
  {
    "id": "B12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu suất sinh thái giữa hai bậc",
    "category": "application",
    "difficulty": "medium",
    "question": "Năng lượng ở các bậc dinh dưỡng của một hệ sinh thái: sinh vật sản xuất 2 × 10⁶ kcal; sinh vật tiêu thụ bậc 1: 1,4 × 10⁵ kcal; sinh vật tiêu thụ bậc 2: 2,1 × 10⁴ kcal. Hiệu suất sinh thái giữa sinh vật tiêu thụ bậc 2 và bậc 1 là:",
    "options": [
      "1,05%",
      "15%",
      "10,5%",
      "7%"
    ],
    "correctIndex": 1,
    "hint": "Hiệu suất = năng lượng bậc sau / năng lượng bậc trước × 100%.",
    "explanation": "Hiệu suất giữa bậc tiêu thụ 2 và bậc tiêu thụ 1 = (2,1 × 10⁴)/(1,4 × 10⁵) × 100% = 0,15 × 100% = 15%. Phương án 7% là hiệu suất giữa tiêu thụ bậc 1 và sinh vật sản xuất (1,4 × 10⁵/2 × 10⁶). Phương án 10,5% và 1,05% là kết quả sai khi chia cho giá trị sai bậc. Hiệu suất sinh thái trung bình giữa các bậc khoảng 10%."
  },
  {
    "id": "B12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng qua nhiều bậc dinh dưỡng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Năng lượng của bậc dinh dưỡng cấp 1 là 8 × 10⁶ J. Hiệu suất chuyển hóa năng lượng từ cấp 1 lên cấp 2 là 10%, từ cấp 2 lên cấp 3 là 15%, từ cấp 3 lên cấp 4 là 20%. Năng lượng tích lũy ở bậc dinh dưỡng cấp 4 là:",
    "options": [
      "2,4 × 10⁴ J",
      "1,2 × 10⁵ J",
      "8 × 10⁴ J",
      "2,4 × 10³ J"
    ],
    "correctIndex": 0,
    "hint": "Nhân năng lượng cấp 1 lần lượt với ba hiệu suất 0,1; 0,15; 0,2.",
    "explanation": "Cấp 2: 8 × 10⁶ × 0,1 = 8 × 10⁵ J. Cấp 3: 8 × 10⁵ × 0,15 = 1,2 × 10⁵ J. Cấp 4: 1,2 × 10⁵ × 0,2 = 2,4 × 10⁴ J. Phương án 1,2 × 10⁵ J là năng lượng ở cấp 3. Phương án 8 × 10⁴ J là kết quả của việc dùng hiệu suất 1% hoặc chỉ nhân 10% hai lần. Phương án 2,4 × 10³ J do sai bậc 10 khi nhân."
  },
  {
    "id": "B12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Dự đoán biến động khi mất một mắt xích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong lưới thức ăn: cỏ → châu chấu → (ếch, chim) → rắn → đại bàng, nếu quần thể rắn bị săn bắt làm giảm mạnh số lượng thì trước mắt, dự đoán hợp lí nhất là:",
    "options": [
      "Quần thể ếch và chim giảm, quần thể châu chấu tăng",
      "Quần thể cỏ giảm do châu chấu giảm",
      "Quần thể đại bàng tăng do thiếu thiên địch",
      "Quần thể ếch và chim có xu hướng tăng, quần thể châu chấu có xu hướng giảm"
    ],
    "correctIndex": 3,
    "hint": "Xét mối quan hệ vật ăn thịt - con mồi: số lượng thiên địch giảm thì con mồi thế nào?",
    "explanation": "Rắn là thiên địch của ếch và chim. Rắn giảm mạnh thì áp lực săn mồi lên ếch và chim giảm nên số lượng chúng có xu hướng tăng; ếch và chim tăng sẽ ăn nhiều châu chấu hơn nên châu chấu giảm, kéo theo cỏ có thể phục hồi. Đại bàng thiếu thức ăn (rắn) nên có xu hướng giảm chứ không tăng. Các phương án còn lại đảo chiều ảnh hưởng của chuỗi thức ăn."
  },
  {
    "id": "B12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính sinh khối từ hiệu suất sinh thái",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong chuỗi thức ăn tảo → giáp xác → cá → người, hiệu suất chuyển hóa năng lượng giữa hai bậc dinh dưỡng liên tiếp đều là 10% (coi sinh khối tỉ lệ với năng lượng). Muốn tăng thêm 1 kg sinh khối ở người thì cần bao nhiêu kg tảo?",
    "options": [
      "1000 kg",
      "300 kg",
      "10000 kg",
      "100 kg"
    ],
    "correctIndex": 0,
    "hint": "Từ tảo đến người có 3 lần chuyển bậc, mỗi lần hiệu suất 10%.",
    "explanation": "Tảo (cấp 1) → giáp xác (cấp 2) → cá (cấp 3) → người (cấp 4) có 3 lần chuyển hóa, mỗi lần giữ lại 10%. Sinh khối tảo cần = 1 kg ÷ (0,1)³ = 1 ÷ 0,001 = 1000 kg. Phương án 100 kg ứng với chỉ 2 lần chuyển hóa. Phương án 10000 kg ứng với 4 lần chuyển hóa. Phương án 300 kg là kết quả của việc cộng 3 × 100, không đúng với quy luật nhân hiệu suất."
  },
  {
    "id": "B12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Chu trình carbon",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoạt động nào sau đây làm tăng nồng độ CO₂ trong khí quyển?",
    "options": [
      "Quang hợp của thực vật",
      "Đốt nhiên liệu hóa thạch (than, dầu mỏ)",
      "Trồng rừng",
      "Phục hồi rừng ngập mặn"
    ],
    "correctIndex": 1,
    "hint": "Hoạt động nào giải phóng carbon đã tích lũy lâu dài vào khí quyển?",
    "explanation": "Đốt nhiên liệu hóa thạch giải phóng lượng carbon tích lũy qua hàng triệu năm vào khí quyển dưới dạng CO₂, làm nồng độ CO₂ tăng, góp phần gây hiệu ứng nhà kính. Trồng rừng, quang hợp, phục hồi rừng ngập mặn đều hấp thụ CO₂ từ khí quyển để tạo chất hữu cơ nên làm giảm CO₂. Hô hấp của sinh vật và phân giải chất hữu cơ cũng trả CO₂ lại môi trường."
  },
  {
    "id": "B12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Cố định đạm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình chuyển nitrogen phân tử (N₂) trong khí quyển thành dạng nitrogen mà thực vật hấp thụ được (NH₃/NH₄⁺) nhờ vi khuẩn gọi là:",
    "options": [
      "Cố định đạm",
      "Phản nitrate hóa",
      "Nitrate hóa",
      "Amôn hóa"
    ],
    "correctIndex": 0,
    "hint": "Vi khuẩn như Rhizobium sống cộng sinh trong rễ cây họ Đậu thực hiện quá trình này.",
    "explanation": "Cố định đạm là quá trình vi khuẩn (Rhizobium cộng sinh trong nốt sần cây họ Đậu, Azotobacter, vi khuẩn lam) chuyển N₂ thành NH₃/NH₄⁺. Nitrate hóa là chuyển NH₄⁺ thành NO₂⁻ rồi NO₃⁻; phản nitrate hóa chuyển NO₃⁻ thành N₂ trở lại khí quyển; amôn hóa là phân giải chất hữu cơ chứa N thành NH₄⁺."
  },
  {
    "id": "B12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng và chu trình vật chất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm khác nhau cơ bản giữa dòng năng lượng và chu trình vật chất trong hệ sinh thái là:",
    "options": [
      "Năng lượng truyền một chiều và thất thoát dưới dạng nhiệt, còn vật chất được tuần hoàn",
      "Cả năng lượng và vật chất đều truyền một chiều",
      "Cả năng lượng và vật chất đều tuần hoàn",
      "Năng lượng tuần hoàn còn vật chất truyền một chiều"
    ],
    "correctIndex": 0,
    "hint": "Năng lượng không được tái sử dụng sau khi chuyển thành nhiệt.",
    "explanation": "Năng lượng mặt trời được sinh vật sản xuất hấp thụ rồi truyền qua các bậc dinh dưỡng, ở mỗi bậc phần lớn thất thoát dưới dạng nhiệt nên dòng năng lượng chỉ đi một chiều. Vật chất (C, N, P, nước...) được sinh vật hấp thụ, sử dụng rồi sinh vật phân giải trả lại môi trường nên được tuần hoàn. Các phương án còn lại đảo ngược hoặc nhầm lẫn đặc điểm của hai quá trình."
  },
  {
    "id": "B12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Sản lượng sinh vật sơ cấp tinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hệ sinh thái có sản lượng sơ cấp toàn phần (GPP) là 8000 kcal/m²/năm; thực vật dùng 3000 kcal/m²/năm cho hô hấp. Sản lượng sơ cấp tinh (NPP) là:",
    "options": [
      "2667 kcal/m²/năm",
      "11000 kcal/m²/năm",
      "5000 kcal/m²/năm",
      "3000 kcal/m²/năm"
    ],
    "correctIndex": 2,
    "hint": "NPP = GPP − năng lượng hô hấp của sinh vật sản xuất.",
    "explanation": "Sản lượng sơ cấp tinh là phần năng lượng còn lại trong chất hữu cơ sau khi trừ phần dùng cho hô hấp: NPP = 8000 − 3000 = 5000 kcal/m²/năm. Phần này là nguồn thức ăn cho các sinh vật tiêu thụ. Phương án 11000 do cộng thay vì trừ. Phương án 3000 là năng lượng hô hấp. Phương án 2667 là kết quả của phép chia 8000/3, không đúng định nghĩa."
  },
  {
    "id": "B12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Khí nhà kính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khí nào sau đây không phải là khí gây hiệu ứng nhà kính?",
    "options": [
      "CO₂",
      "N₂",
      "CH₄",
      "N₂O"
    ],
    "correctIndex": 1,
    "hint": "Khí nhà kính là khí hấp thụ bức xạ hồng ngoại do Trái Đất phát ra và giữ nhiệt; hãy tìm phân tử không có tính chất này.",
    "explanation": "Các khí nhà kính chính là CO₂, CH₄, N₂O, hơi nước và các khí CFC; chúng hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra và giữ nhiệt trong khí quyển. N₂ (chiếm khoảng 78% khí quyển) và O₂ gần như không hấp thụ bức xạ hồng ngoại nên không phải khí nhà kính. Việc tăng nồng độ các khí nhà kính do hoạt động của con người làm Trái Đất nóng lên."
  },
  {
    "id": "B12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Vi khuẩn trong chu trình nitrogen",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chuỗi biến đổi nào sau đây do hai nhóm vi khuẩn nitrate hóa thực hiện?",
    "options": [
      "NO₃⁻ → N₂",
      "N₂ → NH₄⁺",
      "NH₄⁺ → NO₂⁻ → NO₃⁻",
      "Chất hữu cơ → NH₄⁺"
    ],
    "correctIndex": 2,
    "hint": "Nitrosomonas và Nitrobacter lần lượt oxi hóa các dạng nitrogen.",
    "explanation": "Quá trình nitrate hóa gồm hai bước: vi khuẩn Nitrosomonas oxi hóa NH₄⁺ thành NO₂⁻, rồi Nitrobacter oxi hóa NO₂⁻ thành NO₃⁻ (dạng thực vật dễ hấp thụ). N₂ → NH₄⁺ là cố định đạm, NO₃⁻ → N₂ là phản nitrate hóa, chất hữu cơ → NH₄⁺ là amôn hóa; đây là các giai đoạn khác trong chu trình nitrogen."
  },
  {
    "id": "B12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Chu trình nước",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việc chặt phá rừng bừa bãi ở đầu nguồn ảnh hưởng đến chu trình nước như thế nào?",
    "options": [
      "Làm tăng lượng hơi nước thoát qua lá cây",
      "Làm tăng khả năng giữ nước của đất",
      "Không ảnh hưởng đến chu trình nước",
      "Giảm sự thoát hơi nước và khả năng giữ nước của đất, làm giảm lượng mưa cục bộ, tăng nguy cơ lũ lụt và xói mòn"
    ],
    "correctIndex": 3,
    "hint": "Rừng giữ nước và duy trì độ ẩm không khí.",
    "explanation": "Thảm thực vật rừng làm chậm dòng chảy mặt, giữ nước trong đất và thoát hơi nước tạo mây, mưa. Khi rừng bị chặt phá, đất khó giữ nước, nước chảy tràn gây lũ lụt, xói mòn; thoát hơi nước giảm nên độ ẩm không khí và lượng mưa cục bộ giảm, có thể dẫn tới hạn hán. Vì vậy bảo vệ rừng đầu nguồn rất quan trọng cho điều hòa chu trình nước."
  },
  {
    "id": "B12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu suất sinh thái tổng hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một chuỗi thức ăn, sinh vật sản xuất tích lũy 2 × 10⁸ kcal, sinh vật tiêu thụ bậc 3 (bậc dinh dưỡng cấp 4) chỉ tích lũy được 1,2 × 10⁶ kcal. Hiệu suất sinh thái từ sinh vật sản xuất đến sinh vật tiêu thụ bậc 3 là:",
    "options": [
      "1,67%",
      "0,6%",
      "6%",
      "0,06%"
    ],
    "correctIndex": 1,
    "hint": "Hiệu suất = năng lượng bậc cuối / năng lượng sinh vật sản xuất × 100%.",
    "explanation": "Hiệu suất = (1,2 × 10⁶)/(2 × 10⁸) × 100% = 0,006 × 100% = 0,6%. Điều này cho thấy chỉ một phần rất nhỏ năng lượng ở sinh vật sản xuất đến được bậc dinh dưỡng cuối. Phương án 6% và 0,06% sai bậc 10; phương án 1,67% là kết quả chia ngược (2 × 10⁸ chia cho 1,2 × 10⁶ ≈ 167 rồi nhầm đơn vị)."
  },
  {
    "id": "B12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Tính lượng CO₂ trong quang hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phương trình quang hợp: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (C = 12, H = 1, O = 16). Để tổng hợp 90 g glucose, cây cần hấp thụ bao nhiêu gam CO₂?",
    "options": [
      "66 g",
      "264 g",
      "88 g",
      "132 g"
    ],
    "correctIndex": 3,
    "hint": "Tính số mol glucose (M = 180), từ đó suy ra số mol CO₂ (gấp 6 lần) và khối lượng (M = 44).",
    "explanation": "Số mol glucose = 90/180 = 0,5 mol. Theo phương trình, 1 mol glucose cần 6 mol CO₂ nên cần 0,5 × 6 = 3 mol CO₂, khối lượng = 3 × 44 = 132 g. Phương án 88 g ứng với 2 mol CO₂ (thiếu), phương án 264 g ứng với 6 mol CO₂ (dùng 180 g glucose), phương án 66 g ứng với 1,5 mol CO₂. Lượng O₂ thải ra tương ứng 3 mol, tức 96 g."
  },
  {
    "id": "B12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Tích lũy sinh học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chất độc không phân hủy (như DDT) có nồng độ 0,5 ppm trong tảo (bậc dinh dưỡng cấp 1). Giả sử qua mỗi bậc dinh dưỡng kế tiếp, nồng độ chất này trong cơ thể sinh vật tăng gấp 10 lần. Chim ăn cá ở bậc dinh dưỡng cấp 5 có nồng độ chất độc xấp xỉ là:",
    "options": [
      "5000 ppm",
      "50000 ppm",
      "500 ppm",
      "2500 ppm"
    ],
    "correctIndex": 0,
    "hint": "Từ cấp 1 lên cấp 5 có 4 lần chuyển bậc; mỗi lần nồng độ nhân với 10.",
    "explanation": "Từ bậc dinh dưỡng cấp 1 đến cấp 5 có 4 lần chuyển bậc, mỗi lần nồng độ tăng gấp 10: 0,5 × 10⁴ = 5000 ppm. Hiện tượng chất độc tích lũy và khuếch đại ở các bậc dinh dưỡng cao gọi là tích lũy sinh học (khuếch đại sinh học). Phương án 500 ppm ứng với 3 lần chuyển, phương án 50000 ppm ứng với 5 lần chuyển, phương án 2500 ppm không ứng với phép nhân nào của đề."
  },
  {
    "id": "B12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên nhân suy giảm đa dạng sinh học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân chính làm suy giảm đa dạng sinh học hiện nay là:",
    "options": [
      "Sự gia tăng tần số đột biến tự nhiên",
      "Mất và chia cắt nơi sống, khai thác quá mức, ô nhiễm, loài ngoại lai xâm hại và biến đổi khí hậu",
      "Sự phát triển của các loài ăn thực vật",
      "Hoạt động của núi lửa duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Các nguyên nhân chủ yếu liên quan đến hoạt động của con người.",
    "explanation": "Đa dạng sinh học suy giảm chủ yếu do tác động của con người: phá rừng, chia cắt và mất nơi sống; khai thác, săn bắt quá mức; ô nhiễm môi trường; du nhập loài ngoại lai xâm hại; biến đổi khí hậu toàn cầu. Đột biến tự nhiên, sự phát triển của loài ăn thực vật hay núi lửa không phải nguyên nhân chính của sự suy giảm đa dạng sinh học ở quy mô hiện nay."
  },
  {
    "id": "B12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn nguyên vị và chuyển vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp bảo tồn nguyên vị (in situ) đa dạng sinh học là:",
    "options": [
      "Nuôi, trồng loài ngoài môi trường tự nhiên trong vườn thú, vườn thực vật",
      "Lưu giữ tinh trùng, trứng ở nhiệt độ thấp",
      "Bảo vệ loài ngay trong môi trường sống tự nhiên của chúng (vườn quốc gia, khu bảo tồn thiên nhiên)",
      "Lưu giữ hạt giống trong ngân hàng gene"
    ],
    "correctIndex": 2,
    "hint": "Nguyên vị nghĩa là tại chỗ, ở nơi sinh vật sống tự nhiên.",
    "explanation": "Bảo tồn nguyên vị (in situ) là bảo vệ các loài và hệ sinh thái ngay trong môi trường sống tự nhiên như vườn quốc gia (Cúc Phương, Cát Tiên), khu bảo tồn thiên nhiên. Bảo tồn chuyển vị (ex situ) là đưa loài ra khỏi môi trường sống tự nhiên để bảo vệ ở vườn thú, vườn thực vật, ngân hàng gene (hạt giống, mô, tinh trùng, trứng)."
  },
  {
    "id": "B12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Phát triển bền vững",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát triển bền vững là sự phát triển:",
    "options": [
      "Khai thác tối đa tài nguyên để tăng thu nhập",
      "Chỉ bảo vệ môi trường mà không phát triển kinh tế",
      "Đáp ứng nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai",
      "Chỉ tập trung vào tăng trưởng kinh tế bằng mọi giá"
    ],
    "correctIndex": 2,
    "hint": "Phát triển bền vững cân bằng giữa kinh tế, xã hội và môi trường.",
    "explanation": "Phát triển bền vững là sự phát triển đáp ứng được nhu cầu của hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai, kết hợp hài hòa ba trụ cột kinh tế, xã hội, môi trường. Các phương án chỉ chú trọng một mặt (tăng trưởng bằng mọi giá, khai thác tối đa tài nguyên hay chỉ bảo vệ mà không phát triển) đều không phải phát triển bền vững."
  },
  {
    "id": "B12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Diễn thế thứ sinh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đặc điểm nào sau đây đúng với diễn thế thứ sinh?",
    "options": [
      "Không chịu ảnh hưởng của nhân tố ngoại cảnh",
      "Bắt đầu từ môi trường đã có một quần xã sinh vật từng sinh sống nhưng bị hủy hoại, thường diễn ra nhanh hơn diễn thế nguyên sinh",
      "Luôn dẫn đến quần xã suy thoái",
      "Bắt đầu từ môi trường trống trơn chưa có sinh vật"
    ],
    "correctIndex": 1,
    "hint": "Đất còn lại các mầm sống như hạt, rễ, thân ngầm.",
    "explanation": "Diễn thế thứ sinh xảy ra ở môi trường đã từng có quần xã (rừng bị cháy, đồng ruộng bỏ hoang), đất còn dinh dưỡng và mầm sống nên diễn ra nhanh hơn diễn thế nguyên sinh, có thể dẫn đến quần xã ổn định hoặc quần xã suy thoái tùy điều kiện. Diễn thế nguyên sinh mới bắt đầu từ môi trường trống trơn. Diễn thế luôn chịu tác động của cả nhân tố bên trong và bên ngoài."
  },
  {
    "id": "B12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Biến đổi khí hậu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biện pháp nào sau đây góp phần giảm thiểu biến đổi khí hậu?",
    "options": [
      "Giảm đốt nhiên liệu hóa thạch, tăng sử dụng năng lượng tái tạo và trồng rừng",
      "Tăng sử dụng phân bón hóa học không kiểm soát",
      "Phá rừng để mở rộng đất canh tác",
      "Tăng khai thác than đá"
    ],
    "correctIndex": 0,
    "hint": "Cần giảm phát thải khí nhà kính và tăng khả năng hấp thụ CO₂.",
    "explanation": "Biến đổi khí hậu chủ yếu do nồng độ khí nhà kính (CO₂, CH₄, N₂O) tăng. Giảm đốt than, dầu, khí; dùng năng lượng gió, mặt trời; trồng và bảo vệ rừng sẽ giảm phát thải và tăng hấp thụ CO₂. Tăng khai thác than, phá rừng hay lạm dụng phân bón (sinh ra N₂O) đều làm tăng khí nhà kính nên góp phần làm nghiêm trọng hơn biến đổi khí hậu."
  },
  {
    "id": "B12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Loài ngoại lai xâm hại",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ốc bươu vàng du nhập vào Việt Nam gây thiệt hại lớn cho lúa. Đây là ví dụ về tác động của:",
    "options": [
      "Diễn thế nguyên sinh",
      "Cách li địa lí giữa các quần thể",
      "Quan hệ cộng sinh",
      "Loài ngoại lai xâm hại gây mất cân bằng sinh thái và suy giảm loài bản địa"
    ],
    "correctIndex": 3,
    "hint": "Loài du nhập không có thiên địch tự nhiên, sinh sản mạnh ở môi trường mới.",
    "explanation": "Ốc bươu vàng là loài ngoại lai du nhập, ở môi trường mới không có hoặc ít thiên địch nên phát triển nhanh, ăn hại lúa và cạnh tranh với ốc bản địa, gây mất cân bằng sinh thái và có thể làm suy giảm các loài bản địa. Đây là một trong những nguyên nhân làm suy giảm đa dạng sinh học. Đây không phải cộng sinh (không có lợi cho bên kia) hay diễn thế nguyên sinh."
  },
  {
    "id": "B12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Chọn biện pháp phát triển bền vững",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp nào sau đây phù hợp với định hướng phát triển bền vững trong nông nghiệp?",
    "options": [
      "Đốt rơm rạ, phá rừng để mở rộng diện tích",
      "Lạm dụng thuốc trừ sâu hóa học",
      "Độc canh một giống cây trên diện tích lớn",
      "Luân canh, xen canh, dùng phân hữu cơ và biện pháp phòng trừ sinh học"
    ],
    "correctIndex": 3,
    "hint": "Biện pháp phải bảo vệ đất, nước và đa dạng sinh học để canh tác lâu dài.",
    "explanation": "Luân canh, xen canh giúp bảo vệ đất, hạn chế sâu bệnh; phân hữu cơ cải tạo đất; phòng trừ sinh học (dùng thiên địch) hạn chế ô nhiễm. Đó là các biện pháp duy trì năng suất lâu dài mà không làm cạn kiệt tài nguyên. Đốt rơm rạ, phá rừng, lạm dụng thuốc trừ sâu và độc canh gây ô nhiễm, xói mòn, mất đa dạng sinh học nên không bền vững."
  },
  {
    "id": "B12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Tính diện tích rừng hấp thụ CO₂",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một nhà máy thải ra 4000 tấn CO₂ mỗi năm. Biết 1 ha rừng trồng hấp thụ trung bình 8 tấn CO₂ mỗi năm. Để hấp thụ hết lượng CO₂ do nhà máy thải ra thì cần ít nhất bao nhiêu ha rừng?",
    "options": [
      "50 ha",
      "500 ha",
      "32000 ha",
      "320 ha"
    ],
    "correctIndex": 1,
    "hint": "Diện tích cần = lượng CO₂ thải / lượng CO₂ hấp thụ trên 1 ha.",
    "explanation": "Diện tích rừng cần thiết = 4000 tấn/năm ÷ 8 tấn/ha/năm = 500 ha. Phương án 32000 do nhân 4000 × 8 thay vì chia. Phương án 50 ha là sai bậc 10 khi chia. Phương án 320 ha không ứng với phép tính nào. Kết quả cho thấy việc giảm phát thải tại nguồn hiệu quả hơn việc chỉ dựa vào trồng rừng bù đắp."
  },
  {
    "id": "B12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh độ đa dạng hai quần xã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quần xã A có 4 loài, mỗi loài 25 cá thể; quần xã B có 4 loài với số cá thể lần lượt là 85, 5, 5, 5. Chỉ số đa dạng Simpson D = 1 − Σpᵢ² của quần xã B là:",
    "options": [
      "0,73",
      "0,27",
      "0,75",
      "0,85"
    ],
    "correctIndex": 1,
    "hint": "Với B: pᵢ = 0,85; 0,05; 0,05; 0,05.",
    "explanation": "Với quần xã B (tổng 100 cá thể): Σpᵢ² = 0,85² + 3 × 0,05² = 0,7225 + 0,0075 = 0,73; D = 1 − 0,73 = 0,27. Với quần xã A: Σpᵢ² = 4 × 0,25² = 0,25, D = 0,75. Vậy A đa dạng hơn B dù có cùng số loài vì các loài trong A phân bố đều, còn B có một loài chiếm ưu thế rất lớn. Phương án 0,73 là Σpᵢ² (chưa lấy 1 trừ), 0,75 là chỉ số của quần xã A."
  },
  {
    "id": "B12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đánh giá các biện pháp bảo tồn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các biện pháp: (1) xây dựng khu bảo tồn thiên nhiên; (2) cấm săn bắt, buôn bán động vật hoang dã; (3) nuôi nhốt tất cả các loài hoang dã trong vườn thú và không bảo vệ môi trường sống tự nhiên; (4) trồng rừng, phục hồi hệ sinh thái; (5) du nhập nhiều loài ngoại lai để tăng số loài; (6) giáo dục nâng cao nhận thức cộng đồng. Số biện pháp góp phần bảo tồn đa dạng sinh học đúng là:",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Loại biện pháp chỉ bảo tồn một phần hoặc gây hại cho loài bản địa.",
    "explanation": "Các biện pháp (1), (2), (4), (6) đều đúng: bảo vệ nơi sống, chống khai thác quá mức, phục hồi hệ sinh thái và nâng cao nhận thức. Biện pháp (3) sai vì chỉ bảo tồn chuyển vị mà bỏ qua môi trường sống tự nhiên, không đủ cho đa số loài; biện pháp (5) sai vì loài ngoại lai có thể xâm hại, làm suy giảm loài bản địa. Vậy có 4 biện pháp đúng."
  },
  {
    "id": "B12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính đặc hiệu của mã di truyền",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tính đặc hiệu của mã di truyền thể hiện ở chỗ:",
    "options": [
      "Nhiều bộ ba cùng mã hóa cho một loại amino acid",
      "Mã di truyền được đọc liên tục theo từng cụm 3 nucleotide",
      "Một bộ ba chỉ mã hóa cho một loại amino acid",
      "Mọi loài sinh vật đều dùng chung một bộ mã di truyền"
    ],
    "correctIndex": 2,
    "hint": "Đặc hiệu nghĩa là mỗi codon ứng với duy nhất một amino acid.",
    "explanation": "Tính đặc hiệu của mã di truyền: một bộ ba chỉ mã hóa cho một loại amino acid (ví dụ UUU chỉ mã hóa phenylalanine). Nhiều bộ ba cùng mã hóa một amino acid là tính thoái hóa; đọc liên tục theo cụm 3 nucleotide, không gối lên nhau là tính liên tục; dùng chung cho mọi loài là tính phổ biến. Cần phân biệt bốn tính chất này vì đề thi thường hỏi dưới dạng nhận biết."
  },
  {
    "id": "B12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Sinh vật tiêu thụ bậc 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong một hệ sinh thái đồng cỏ, nhóm sinh vật nào sau đây thuộc sinh vật tiêu thụ bậc 1?",
    "options": [
      "Ếch ăn châu chấu",
      "Cỏ",
      "Châu chấu ăn cỏ",
      "Nấm hoại sinh"
    ],
    "correctIndex": 2,
    "hint": "Sinh vật tiêu thụ bậc 1 ăn trực tiếp sinh vật sản xuất.",
    "explanation": "Cỏ là sinh vật sản xuất. Châu chấu ăn cỏ là sinh vật tiêu thụ bậc 1. Ếch ăn châu chấu là sinh vật tiêu thụ bậc 2. Nấm hoại sinh là sinh vật phân giải, không thuộc bậc tiêu thụ trong chuỗi thức ăn. Cần xác định đúng sinh vật nào ăn trực tiếp sinh vật sản xuất để chọn đáp án."
  },
  {
    "id": "B12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tam bội",
    "category": "exam",
    "difficulty": "easy",
    "question": "Vì sao thể tam bội (3n) thường bất thụ?",
    "options": [
      "Thể tam bội không có khả năng quang hợp",
      "Các NST không thể phân li đều ở giảm phân vì thiếu cặp tương đồng đầy đủ, nên không tạo được giao tử bình thường",
      "Thể tam bội có quá ít NST",
      "Thể tam bội luôn không có cơ quan sinh sản"
    ],
    "correctIndex": 1,
    "hint": "Ở giảm phân, các NST tương đồng phải bắt cặp để phân chia đều.",
    "explanation": "Ở thể tam bội, mỗi loại NST có 3 chiếc, ở kì đầu giảm phân I không thể bắt cặp đồng đều (có thể 2 chiếc bắt cặp, 1 chiếc lẻ loi hoặc cả 3 liên kết), nên sự phân li NST về các cực rối loạn, tạo giao tử mất cân bằng về NST, hầu hết không có khả năng sống. Vì vậy thể tam bội thường bất thụ, được ứng dụng để tạo giống không hạt như dưa hấu, nho. Các phương án khác không đúng bản chất."
  },
  {
    "id": "B12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị gene ở phép lai phân tích",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lai phân tích cơ thể AB/ab (A, B trội hoàn toàn) có tần số hoán vị gene 24%. Tỉ lệ cá thể mang kiểu hình trội cả hai tính trạng (A-B-) ở đời con là:",
    "options": [
      "12%",
      "76%",
      "24%",
      "38%"
    ],
    "correctIndex": 3,
    "hint": "A-B- ở đời con là AB/ab; giao tử AB là giao tử liên kết có tỉ lệ (1 − f)/2.",
    "explanation": "Giao tử liên kết AB = ab = (1 − 0,24)/2 = 38%; giao tử hoán vị Ab = aB = 12%. Cơ thể ab/ab chỉ cho giao tử ab nên đời con A-B- (AB/ab) = 38%. Phương án 12% là tỉ lệ A-bb hoặc aaB-. Phương án 24% là tần số hoán vị tổng. Phương án 76% là tổng hai kiểu hình giống bố mẹ (A-B- và aabb)."
  },
  {
    "id": "B12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tỉ lệ kiểu hình trội trong quần thể cân bằng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quần thể ngẫu phối cân bằng di truyền, tần số allele lặn a là 0,4. Tỉ lệ cá thể mang kiểu hình trội (A trội hoàn toàn) là:",
    "options": [
      "36%",
      "60%",
      "84%",
      "96%"
    ],
    "correctIndex": 2,
    "hint": "Kiểu hình lặn = q²; kiểu hình trội = 1 − q².",
    "explanation": "aa = q² = 0,4² = 0,16. Kiểu hình trội = 1 − 0,16 = 0,84 = 84% (gồm AA = 0,36 và Aa = 0,48). Phương án 60% là tần số allele A. Phương án 36% là tỉ lệ AA. Phương án 96% là kết quả sai khi lấy 1 − 0,04 (nhầm q² = 0,04 do bình phương 0,2 thay vì 0,4). Kiến thức nền: trong quần thể cân bằng, kiểu hình lặn aa chỉ gồm một kiểu gene nên bằng q²; phần còn lại 1 − q² là toàn bộ kiểu hình trội (AA và Aa). Các bước: q = 0,4 → q² = 0,16 → trội = 0,84."
  },
  {
    "id": "B12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Gene liên kết X ở ruồi giấm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, allele W (mắt đỏ) trội so với w (mắt trắng), nằm trên NST X. Cho ruồi cái mắt đỏ dị hợp (XWXw) giao phối với ruồi đực mắt trắng (XwY). Tỉ lệ ruồi cái mắt trắng trong tổng số cá thể đời con là:",
    "options": [
      "50%",
      "25%",
      "12,5%",
      "75%"
    ],
    "correctIndex": 1,
    "hint": "Viết sơ đồ lai: XWXw × XwY cho bốn kiểu gene con.",
    "explanation": "XWXw × XwY cho 1 XWXw (cái mắt đỏ) : 1 XwXw (cái mắt trắng) : 1 XWY (đực mắt đỏ) : 1 XwY (đực mắt trắng), mỗi loại 25%. Vậy ruồi cái mắt trắng XwXw chiếm 25% tổng số. Phương án 50% là tỉ lệ ruồi mắt trắng chung (cả đực và cái) hoặc tỉ lệ cái mắt trắng trong số cái. Phương án 12,5% và 75% không ứng với số liệu."
  },
  {
    "id": "B12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Kích thước quần thể",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một quần thể có 2000 cá thể ở đầu năm. Trong năm có 120 cá thể được sinh ra, 60 cá thể chết, 30 cá thể nhập cư và 50 cá thể xuất cư. Kích thước quần thể cuối năm là:",
    "options": [
      "2060",
      "2140",
      "2040",
      "1920"
    ],
    "correctIndex": 2,
    "hint": "N = N₀ + sinh − tử + nhập cư − xuất cư.",
    "explanation": "N = 2000 + 120 − 60 + 30 − 50 = 2040 cá thể. Phương án 2060 là kết quả khi bỏ qua cả nhập cư lẫn xuất cư (2000 + 120 − 60). Phương án 2140 do cộng cả số xuất cư (+50) thay vì trừ. Phương án 1920 do đảo dấu sinh và tử (2000 − 120 + 60 + 30 − 50). Các biến số làm tăng kích thước là sinh và nhập cư, làm giảm là tử và xuất cư."
  },
  {
    "id": "B12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất kiểu hình một tính trạng trội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho phép lai AaBbDd × AaBbDd (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể có đúng một tính trạng trội và hai tính trạng lặn ở đời con là:",
    "options": [
      "3/64",
      "3/8",
      "9/64",
      "27/64"
    ],
    "correctIndex": 2,
    "hint": "Có 3 cách chọn tính trạng trội; mỗi cách có xác suất (3/4)(1/4)(1/4).",
    "explanation": "Xác suất một tính trạng trội là 3/4, lặn là 1/4. Một tính trạng trội và hai tính trạng lặn có 3 trường hợp (A-bbdd, aaB-dd, aabbD-), mỗi trường hợp có xác suất 3/4 × 1/4 × 1/4 = 3/64. Tổng = 3 × 3/64 = 9/64. Phương án 27/64 là tỉ lệ ba tính trạng đều trội. Phương án 3/64 chỉ là một trường hợp. Phương án 3/8 không ứng với phép tính nào."
  },
  {
    "id": "B12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Phả hệ: sinh con gái bị bệnh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bệnh do allele lặn a nằm trên NST thường. Người vợ bình thường có bố mẹ bình thường và em trai bị bệnh; người chồng bình thường có bố mẹ bình thường và chị gái bị bệnh. Xác suất cặp vợ chồng này sinh con đầu lòng là con gái bị bệnh là:",
    "options": [
      "1/6",
      "1/9",
      "1/36",
      "1/18"
    ],
    "correctIndex": 3,
    "hint": "Mỗi người đều là Aa với xác suất 2/3; nhân với 1/4 (aa) và 1/2 (con gái).",
    "explanation": "Vợ có bố mẹ bình thường và em trai bị bệnh nên bố mẹ vợ đều Aa; vợ là AA hoặc Aa với tỉ lệ 1 : 2, tức Aa với xác suất 2/3. Tương tự chồng có chị gái bị bệnh nên Aa với xác suất 2/3. Con bị bệnh khi cả hai cùng Aa và con là aa: 2/3 × 2/3 × 1/4 = 1/9. Xác suất con gái bị bệnh = 1/9 × 1/2 = 1/18. Phương án 1/9 là xác suất con bị bệnh chưa xét giới tính. Phương án 1/36 do nhân thêm 1/2 một lần nữa. Phương án 1/6 là kết quả khi coi một người chắc chắn Aa, không đúng với dữ kiện. Mẹo: người bình thường có anh, chị hoặc em bị bệnh lặn (bố mẹ bình thường) là Aa với xác suất 2/3."
  },
  {
    "id": "B12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng qua chuỗi thức ăn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chuỗi thức ăn: cỏ → châu chấu → ếch → rắn. Năng lượng tích lũy ở cỏ là 1,2 × 10⁸ kcal. Hiệu suất chuyển hóa từ cỏ sang châu chấu là 8%, từ châu chấu sang ếch là 10%, từ ếch sang rắn là 12,5%. Năng lượng tích lũy ở rắn là:",
    "options": [
      "9,6 × 10⁵ kcal",
      "9,6 × 10⁶ kcal",
      "1,2 × 10⁶ kcal",
      "1,2 × 10⁵ kcal"
    ],
    "correctIndex": 3,
    "hint": "Nhân năng lượng của cỏ lần lượt với 0,08; 0,1; 0,125.",
    "explanation": "Châu chấu: 1,2 × 10⁸ × 0,08 = 9,6 × 10⁶ kcal. Ếch: 9,6 × 10⁶ × 0,1 = 9,6 × 10⁵ kcal. Rắn: 9,6 × 10⁵ × 0,125 = 1,2 × 10⁵ kcal. Phương án 9,6 × 10⁵ kcal là năng lượng ở ếch. Phương án 9,6 × 10⁶ kcal là năng lượng ở châu chấu. Phương án 1,2 × 10⁶ kcal sai bậc 10 khi nhân."
  },
  {
    "id": "B12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Số NST thể tam bội",
    "category": "exam",
    "difficulty": "easy",
    "question": "Loài thực vật có bộ NST lưỡng bội 2n = 20. Số NST trong tế bào sinh dưỡng của thể tam bội là:",
    "options": [
      "30",
      "21",
      "40",
      "60"
    ],
    "correctIndex": 0,
    "hint": "Thể tam bội có 3n NST, với n là số NST trong bộ đơn bội.",
    "explanation": "Với 2n = 20 thì n = 10. Thể tam bội có 3n = 30 NST. Phương án 40 là thể tứ bội (4n). Phương án 21 là thể ba (2n + 1). Phương án 60 là thể lục bội (6n). Cần phân biệt đa bội (bội của n) với lệch bội (thêm hoặc bớt một vài NST). Các bước: 2n = 20 → n = 10 → 3n = 30. Thể tam bội thường bất thụ do các NST không bắt cặp và phân li đều trong giảm phân, được ứng dụng tạo giống không hạt."
  },
  {
    "id": "B12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu suất sinh thái",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong hệ sinh thái, hiệu suất sinh thái giữa hai bậc dinh dưỡng liên tiếp trung bình khoảng:",
    "options": [
      "10%",
      "50%",
      "1%",
      "90%"
    ],
    "correctIndex": 0,
    "hint": "Phần lớn năng lượng bị mất do hô hấp, tỏa nhiệt, chất thải.",
    "explanation": "Trung bình chỉ khoảng 10% năng lượng của bậc dinh dưỡng trước được chuyển lên bậc dinh dưỡng sau (quy tắc 10%), phần lớn (khoảng 90%) bị mất qua hô hấp, nhiệt, chất thải và phần không tiêu hóa được. Vì vậy chuỗi thức ăn thường chỉ có 4 - 5 bậc dinh dưỡng và tháp năng lượng luôn có đáy rộng."
  },
  {
    "id": "B12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò của chọn lọc tự nhiên",
    "category": "exam",
    "difficulty": "easy",
    "question": "Theo thuyết tiến hóa tổng hợp hiện đại, nhân tố tiến hóa có vai trò định hướng quá trình tiến hóa là:",
    "options": [
      "Đột biến",
      "Di - nhập gene",
      "Phiêu bạt di truyền",
      "Chọn lọc tự nhiên"
    ],
    "correctIndex": 3,
    "hint": "Nhân tố này làm tăng tần số allele thích nghi theo hướng xác định.",
    "explanation": "Chọn lọc tự nhiên quy định chiều hướng và nhịp độ tiến hóa vì nó phân hóa khả năng sống sót và sinh sản của các kiểu gene, làm tăng tần số allele thích nghi theo một hướng xác định. Đột biến cung cấp nguyên liệu sơ cấp, di - nhập gene và phiêu bạt di truyền làm thay đổi tần số allele một cách vô hướng."
  },
  {
    "id": "B12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất cá thể thuần chủng trong quần thể cân bằng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quần thể ngẫu phối cân bằng di truyền có 25% cá thể mang kiểu hình lặn (aa). Lấy ngẫu nhiên một cá thể có kiểu hình trội, xác suất để cá thể đó có kiểu gene thuần chủng (AA) là:",
    "options": [
      "1/4",
      "1/3",
      "2/3",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "aa = 0,25 nên q = 0,5; tính tỉ lệ AA trong số cá thể trội.",
    "explanation": "aa = q² = 0,25 ⇒ q = 0,5, p = 0,5. AA = p² = 0,25; Aa = 2pq = 0,5; kiểu hình trội = 0,75. Xác suất cá thể trội là AA = 0,25/0,75 = 1/3. Phương án 2/3 là xác suất cá thể trội là Aa. Phương án 1/4 là tỉ lệ AA trong toàn quần thể. Phương án 1/2 là tỉ lệ Aa trong toàn quần thể."
  },
  {
    "id": "B12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị gene trong phép lai phân tích dị hợp chéo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lai phân tích cây Ab/aB với cây ab/ab, tần số hoán vị gene 40% xảy ra ở cây Ab/aB. Tỉ lệ cây có kiểu hình A-bb ở đời con là:",
    "options": [
      "30%",
      "10%",
      "40%",
      "20%"
    ],
    "correctIndex": 0,
    "hint": "A-bb ở đời con là Ab/ab, hình thành từ giao tử Ab (giao tử liên kết) của cây dị hợp chéo.",
    "explanation": "Cây Ab/aB (dị hợp chéo) có giao tử liên kết Ab = aB = (1 − 0,4)/2 = 30% và giao tử hoán vị AB = ab = 0,4/2 = 20%. Cây ab/ab chỉ cho giao tử ab nên A-bb (Ab/ab) = 30%. Phương án 20% là tỉ lệ A-B- (hoặc aabb). Phương án 40% là tần số hoán vị tổng. Phương án 10% do chia sai (f/4)."
  },
  {
    "id": "B12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất kiểu hình A-B- từ AaBb × aaBb",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho phép lai AaBb × aaBb (hai cặp gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể mang kiểu hình trội cả hai tính trạng (A-B-) ở đời con là:",
    "options": [
      "3/8",
      "3/4",
      "9/16",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Aa × aa cho A- = 1/2; Bb × Bb cho B- = 3/4; nhân hai xác suất.",
    "explanation": "Aa × aa cho đời con 1/2 Aa : 1/2 aa nên A- = 1/2. Bb × Bb cho 3/4 B- : 1/4 bb. Do phân li độc lập nên A-B- = 1/2 × 3/4 = 3/8. Phương án 3/4 là tỉ lệ B- (bỏ qua cặp Aa). Phương án 1/2 là tỉ lệ A-. Phương án 9/16 là tỉ lệ A-B- của phép lai AaBb × AaBb."
  },
  {
    "id": "B12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tốc độ tăng trưởng logistic",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một quần thể tăng trưởng theo mô hình logistic dN/dt = r·N·(K − N)/K, với r = 0,2/năm, K = 1000 và N hiện tại là 500. Tốc độ tăng trưởng tức thời là:",
    "options": [
      "40 cá thể/năm",
      "25 cá thể/năm",
      "100 cá thể/năm",
      "50 cá thể/năm"
    ],
    "correctIndex": 3,
    "hint": "Thay giá trị vào công thức; (K − N)/K = 0,5.",
    "explanation": "dN/dt = 0,2 × 500 × (1000 − 500)/1000 = 0,2 × 500 × 0,5 = 50 cá thể/năm. Phương án 100 cá thể/năm = r·N là tốc độ theo tiềm năng sinh học (bỏ hệ số hạn chế 0,5). Phương án 40 và 25 là kết quả nhân sai hệ số. Ở N = K/2 tốc độ tăng trưởng của quần thể logistic đạt cực đại."
  },
  {
    "id": "B12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị gene kết hợp liên kết X",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở ruồi giấm, hai gene A và B cùng nằm trên NST X (vùng không tương đồng). Cho ruồi cái dị hợp chéo XAbXaB, tần số hoán vị gene 20%, giao phối với ruồi đực XABY. Tỉ lệ ruồi đực có kiểu hình lặn cả hai tính trạng (XabY) trong tổng số cá thể F1 là:",
    "options": [
      "5%",
      "10%",
      "20%",
      "2,5%"
    ],
    "correctIndex": 0,
    "hint": "Với dị hợp chéo, giao tử Xab là giao tử hoán vị, có tỉ lệ f/2; ruồi đực cho giao tử Y với tỉ lệ 1/2.",
    "explanation": "Ruồi cái XAbXaB dị hợp chéo có giao tử liên kết XAb = XaB = (1 − 0,2)/2 = 40% và giao tử hoán vị XAB = Xab = 0,2/2 = 10%. Ruồi đực XABY cho 50% XAB và 50% Y. Ruồi đực XabY là kết hợp giữa giao tử Xab của cái (10%) và giao tử Y của đực (50%): 0,1 × 0,5 = 0,05 = 5%. Phương án 10% là tỉ lệ giao tử Xab ở cái. Phương án 20% là kết quả nếu nhầm giao tử Xab là giao tử liên kết (40%). Phương án 2,5% do chia thêm 2."
  },
  {
    "id": "B12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Số kiểu gene tối đa trong quần thể",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một gene có 3 allele nằm trên NST thường; một gene khác có 2 allele nằm trên NST X ở vùng không tương đồng với Y. Số kiểu gene tối đa trong quần thể về hai gene này là:",
    "options": [
      "18",
      "15",
      "30",
      "36"
    ],
    "correctIndex": 2,
    "hint": "Gene thường 3 allele: 3 × 4/2 kiểu gene. Gene trên X 2 allele: XX có 3 kiểu gene, XY có 2 kiểu gene.",
    "explanation": "Gene thường có 3 allele cho 3 × (3 + 1)/2 = 6 kiểu gene. Gene trên X có 2 allele: giới XX có 2 × (2 + 1)/2 = 3 kiểu gene, giới XY có 2 kiểu gene, tổng 5. Số kiểu gene tối đa về hai gene = 6 × 5 = 30. Phương án 18 = 6 × 3 chỉ tính giới XX. Phương án 15 và 36 là sai khi nhầm số kiểu gene ở giới XY hoặc dùng công thức khác."
  },
  {
    "id": "B12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất sinh con trai bệnh trong quần thể cân bằng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một bệnh do allele lặn nằm trên NST X (không có allele trên Y). Quần thể người cân bằng di truyền có 10% nam bị bệnh. Một người nam bình thường kết hôn với một người nữ bình thường chọn ngẫu nhiên trong quần thể. Xác suất họ sinh con đầu lòng là con trai bị bệnh là:",
    "options": [
      "1/22",
      "1/8",
      "1/40",
      "1/11"
    ],
    "correctIndex": 0,
    "hint": "q = 0,1 nên nữ bình thường là XAXa với xác suất 2pq/(p² + 2pq); nếu người mẹ XAXa thì con trai bị bệnh với xác suất 1/4.",
    "explanation": "Tỉ lệ nam bệnh = q = 0,1, p = 0,9. Ở nữ: XAXA = 0,81, XAXa = 0,18, XaXa = 0,01. Nữ bình thường chiếm 0,99, trong đó xác suất là XAXa = 0,18/0,99 = 2/11. Chồng bình thường là XAY. Nếu vợ XAXa thì con trai bị bệnh XaY chiếm 1/4 tổng số con. Xác suất = 2/11 × 1/4 = 1/22. Phương án 1/11 = 2/11 × 1/2 là kết quả khi dùng 1/2 thay vì 1/4 cho xác suất con trai bị bệnh. Phương án 1/8 = 1/2 × 1/4 xuất hiện khi lấy xác suất vợ dị hợp là 1/2 (bỏ qua số liệu quần thể). Phương án 1/40 không có cơ sở tính toán."
  }
];

export const getQuestionsByWeekBio12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_BIO12.filter(q => q.week === num);
};

export const getFilteredQuestionsBio12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_BIO12];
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
