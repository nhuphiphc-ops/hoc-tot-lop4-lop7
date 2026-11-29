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
    "topic": "Gene & mã di truyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mã di truyền trên mRNA được đọc theo quy ước nào sau đây?",
    "options": [
      "Cứ 4 nucleotide liên tiếp mã hóa cho một amino acid",
      "Cứ 3 nucleotide liên tiếp (một codon) mã hóa cho một amino acid hoặc tín hiệu kết thúc",
      "Cứ 2 nucleotide liên tiếp mã hóa cho một amino acid",
      "Mỗi nucleotide mã hóa trực tiếp cho một amino acid"
    ],
    "correctIndex": 1,
    "hint": "Có 4 loại nucleotide nhưng có tới 20 loại amino acid, cần xét xem tổ hợp mấy nucleotide đủ để mã hóa.",
    "explanation": "Mã di truyền là mã bộ ba: cứ 3 nucleotide liên tiếp trên mRNA tạo thành một codon. Vì chỉ có 4 loại nucleotide, nếu dùng 1 nucleotide sẽ có 4 tổ hợp, dùng 2 nucleotide có 4² = 16 tổ hợp, đều không đủ mã hóa 20 amino acid; dùng 3 nucleotide có 4³ = 64 tổ hợp, đủ và còn dư. Vì vậy các phương án 1, 2 nucleotide là sai, phương án 4 nucleotide không phải quy ước của tế bào."
  },
  {
    "id": "B12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong 64 bộ ba của mã di truyền, có bao nhiêu bộ ba mã hóa cho các amino acid?",
    "options": [
      "60",
      "61",
      "62",
      "64"
    ],
    "correctIndex": 1,
    "hint": "Trong 64 bộ ba có một số bộ ba chỉ làm tín hiệu kết thúc dịch mã (UAA, UAG, UGA).",
    "explanation": "Có 4³ = 64 bộ ba. Trong đó có 3 bộ ba kết thúc là UAA, UAG, UGA không mã hóa amino acid. Vậy số bộ ba mã hóa amino acid là 64 − 3 = 61. Con số 64 là sai vì tính cả bộ ba kết thúc. Con số 60 hay 62 thường do nhớ nhầm số bộ ba kết thúc hoặc trừ thêm bộ ba mở đầu AUG (AUG vừa là bộ ba mở đầu vừa mã hóa methionine nên vẫn thuộc 61 bộ ba)."
  },
  {
    "id": "B12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba mở đầu AUG trên mRNA của sinh vật nhân thực mã hóa amino acid nào?",
    "options": [
      "Formylmethionine",
      "Methionine",
      "Tryptophan",
      "Valine"
    ],
    "correctIndex": 1,
    "hint": "Amino acid mở đầu chuỗi polypeptide ở sinh vật nhân thực chưa được biến đổi thành dạng có gốc formyl.",
    "explanation": "AUG là bộ ba mở đầu, ở sinh vật nhân thực mã hóa methionine (Met). Ở sinh vật nhân sơ, AUG mã hóa formylmethionine (fMet), đây là chỗ học sinh hay nhầm. Valine được mã hóa bởi GUU, GUC, GUA, GUG; tryptophan chỉ do UGG mã hóa. Mẹo nhớ: AUG vừa là tín hiệu khởi đầu dịch mã, vừa mã hóa methionine, nên amino acid đầu tiên của chuỗi mới tổng hợp ở nhân thực là Met."
  },
  {
    "id": "B12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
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
    "topic": "Gene & mã di truyền",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có 1800 nucleotide, trong đó loại A chiếm 30% tổng số nucleotide. Tổng số liên kết hydrogen của gene là bao nhiêu?",
    "options": [
      "2340",
      "3240",
      "2160",
      "1800"
    ],
    "correctIndex": 2,
    "hint": "Tính A, rồi G theo nguyên tắc A + G = N/2, sau đó dùng H = 2A + 3G.",
    "explanation": "A = T = 30% × 1800 = 540. Vì A + G = N/2 = 900 nên G = X = 900 − 540 = 360. Số liên kết hydrogen H = 2A + 3G = 2 × 540 + 3 × 360 = 1080 + 1080 = 2160. Phương án 2340 do tính nhầm G = 30% rồi cộng A, G; phương án 1800 chính là số nucleotide; phương án 3240 do áp dụng 3 liên kết cho A và 2 liên kết cho G (đảo ngược cặp A-T có 2 liên kết, G-X có 3 liên kết)."
  },
  {
    "id": "B12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có 3000 nucleotide. Biết khối lượng trung bình của một nucleotide là 300 đvC, khối lượng phân tử của gene là bao nhiêu?",
    "options": [
      "900000 đvC",
      "9000000 đvC",
      "300000 đvC",
      "450000 đvC"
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
    "topic": "Gene & mã di truyền",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hầu hết các loài sinh vật đều dùng chung một bộ mã di truyền. Điều này chứng tỏ điều gì?",
    "options": [
      "Mọi loài đều có cùng số lượng gene",
      "Mọi gene trong sinh giới đều có trình tự giống nhau",
      "Các loài sinh vật có nguồn gốc chung",
      "Các loài đều có cùng bộ nhiễm sắc thể"
    ],
    "correctIndex": 2,
    "hint": "Tính phổ biến của mã di truyền là bằng chứng sinh học phân tử ủng hộ một giả thuyết về nguồn gốc sinh giới.",
    "explanation": "Tính phổ biến của mã di truyền (cùng một codon mã hóa cùng một amino acid ở hầu hết các loài, từ vi khuẩn đến người) là một bằng chứng sinh học phân tử cho thấy các loài đều tiến hóa từ một tổ tiên chung. Các phương án còn lại sai: dùng chung bộ mã không có nghĩa là mọi loài có cùng số gene, cùng trình tự gene hay cùng bộ NST; chính trình tự gene khác nhau mới tạo nên sự đa dạng loài."
  },
  {
    "id": "B12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gene có tổng số 3900 liên kết hydrogen và có 900 nucleotide loại G. Chiều dài của gene là bao nhiêu?",
    "options": [
      "5100 Å",
      "3060 Å",
      "10200 Å",
      "4080 Å"
    ],
    "correctIndex": 0,
    "hint": "Từ H = 2A + 3G tìm A, suy ra N = 2(A + G), rồi L = (N/2) × 3,4 Å.",
    "explanation": "Bước 1: H = 2A + 3G ⇒ 3900 = 2A + 3 × 900 ⇒ 2A = 1200 ⇒ A = 600. Bước 2: N = 2(A + G) = 2 × (600 + 900) = 3000 nucleotide. Bước 3: L = (N/2) × 3,4 = 1500 × 3,4 = 5100 Å. Phương án 10200 Å do nhân 3,4 với N thay vì N/2. Phương án 4080 Å ứng với N = 2400 và 3060 Å ứng với N = 1800, đều là kết quả của sai sót khi tìm A."
  },
  {
    "id": "B12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gene & mã di truyền",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene có tổng 3000 nucleotide. Tổng số liên kết phosphodiester nối giữa các nucleotide kế tiếp trên cùng một mạch (của cả hai mạch) là bao nhiêu?",
    "options": [
      "3000",
      "2999",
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
    "topic": "Gene & mã di truyền",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng hợp nhân tạo một mRNA chỉ từ hỗn hợp ba loại ribonucleotide A, U và G. Số loại bộ ba tối đa trên mRNA này có khả năng mã hóa amino acid là bao nhiêu?",
    "options": [
      "64",
      "24",
      "27",
      "21"
    ],
    "correctIndex": 1,
    "hint": "Số bộ ba tạo từ 3 loại nucleotide là 3³; sau đó loại các bộ ba kết thúc chỉ gồm A, U, G.",
    "explanation": "Từ 3 loại nucleotide có 3³ = 27 loại bộ ba. Cả ba bộ ba kết thúc UAA, UAG, UGA đều chỉ gồm A, U, G nên cùng nằm trong 27 bộ ba này. Các bộ ba mã hóa amino acid là 27 − 3 = 24. Phương án 27 quên loại bộ ba kết thúc, phương án 64 là tổng toàn bộ mã di truyền khi dùng đủ 4 loại nucleotide, phương án 21 do trừ thừa."
  },
  {
    "id": "B12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình nhân đôi DNA diễn ra theo những nguyên tắc nào?",
    "options": [
      "Nguyên tắc bổ sung và nguyên tắc bảo toàn",
      "Nguyên tắc bán bảo toàn và nguyên tắc khuôn mẫu một mạch",
      "Nguyên tắc bổ sung và nguyên tắc bán bảo toàn",
      "Chỉ theo nguyên tắc bổ sung"
    ],
    "correctIndex": 2,
    "hint": "Mỗi DNA con gồm một mạch cũ của DNA mẹ và một mạch mới tổng hợp.",
    "explanation": "Nhân đôi DNA tuân theo nguyên tắc bổ sung (A liên kết T bằng 2 liên kết hydrogen, G liên kết X bằng 3 liên kết hydrogen) và nguyên tắc bán bảo toàn (mỗi DNA con có một mạch của DNA mẹ, một mạch mới). Thí nghiệm của Meselson và Stahl đã chứng minh cơ chế bán bảo toàn, không phải bảo toàn (DNA mẹ giữ nguyên cả hai mạch). Các phương án còn lại thiếu hoặc sai một trong hai nguyên tắc."
  },
  {
    "id": "B12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Enzyme nào có chức năng chính là lắp ráp các nucleotide tự do vào mạch DNA mới đang tổng hợp?",
    "options": [
      "DNA polymerase",
      "RNA polymerase",
      "Helicase",
      "Ligase"
    ],
    "correctIndex": 0,
    "hint": "Enzyme này nối nucleotide vào đầu 3'-OH của mạch đang kéo dài.",
    "explanation": "DNA polymerase gắn các nucleotide tự do vào đầu 3'-OH, kéo dài mạch mới theo chiều 5' → 3' theo nguyên tắc bổ sung với mạch khuôn. Helicase chỉ tháo xoắn, phá liên kết hydrogen giữa hai mạch. Ligase nối các đoạn Okazaki trên mạch gián đoạn. RNA polymerase tổng hợp RNA trong phiên mã (ở nhân đôi DNA thì primase, một dạng RNA polymerase đặc biệt, tạo đoạn mồi RNA)."
  },
  {
    "id": "B12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong nhân đôi DNA, mạch mới được tổng hợp liên tục là mạch có chiều tổng hợp như thế nào so với hướng mở của chạc chữ Y?",
    "options": [
      "Chiều 5' → 3' ngược với hướng tháo xoắn",
      "Chiều 5' → 3' cùng hướng với chiều tháo xoắn của chạc chữ Y",
      "Chiều 3' → 5' cùng hướng với chiều tháo xoắn",
      "Chiều 3' → 5' ngược hướng tháo xoắn"
    ],
    "correctIndex": 1,
    "hint": "DNA polymerase chỉ kéo dài mạch theo chiều 5' → 3'.",
    "explanation": "DNA polymerase chỉ tổng hợp mạch mới theo chiều 5' → 3'. Mạch khuôn có chiều 3' → 5' (tính từ chạc ba) cho phép tổng hợp mạch mới liên tục theo chiều cùng với hướng tháo xoắn. Mạch khuôn còn lại (5' → 3') buộc mạch mới tổng hợp ngược hướng tháo xoắn, thành từng đoạn ngắn (đoạn Okazaki) rồi được ligase nối lại. Không có enzyme nào tổng hợp mạch mới theo chiều 3' → 5'."
  },
  {
    "id": "B12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phân tử DNA nhân đôi liên tiếp 4 lần. Số phân tử DNA con được tạo ra là bao nhiêu?",
    "options": [
      "8",
      "32",
      "4",
      "16"
    ],
    "correctIndex": 3,
    "hint": "Sau k lần nhân đôi, một DNA tạo ra 2^k DNA con.",
    "explanation": "Số DNA con = 2^k = 2⁴ = 16. Phương án 8 là kết quả của 2³ (nhầm số lần). Phương án 32 là 2⁵. Phương án 4 là 2² hoặc do nhân 1 × 4. Cần nhớ nhân đôi liên tiếp theo cấp số nhân: mỗi lần số phân tử tăng gấp đôi, nên sau 4 lần có 16 phân tử."
  },
  {
    "id": "B12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một DNA chứa 15N ở cả hai mạch được chuyển sang môi trường chỉ có 14N rồi nhân đôi 3 lần. Số phân tử DNA chỉ chứa 14N ở cả hai mạch là bao nhiêu?",
    "options": [
      "6",
      "8",
      "7",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Do nhân đôi bán bảo toàn nên luôn có 2 DNA con còn giữ một mạch 15N của DNA mẹ.",
    "explanation": "Sau 3 lần nhân đôi có 2³ = 8 phân tử DNA con. Hai mạch 15N của DNA mẹ chỉ tồn tại trong 2 phân tử (mỗi phân tử gồm một mạch 15N và một mạch 14N). Số phân tử chỉ chứa 14N = 8 − 2 = 6. Phương án 8 sai vì bỏ qua nguyên tắc bán bảo toàn. Phương án 2 là số phân tử còn 15N chứ không phải chỉ 14N. Phương án 7 do trừ 1 thay vì 2."
  },
  {
    "id": "B12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Gene có 2400 nucleotide, trong đó A chiếm 20%. Gene nhân đôi 3 lần. Số nucleotide loại A môi trường nội bào cần cung cấp là bao nhiêu?",
    "options": [
      "3360",
      "1680",
      "3840",
      "2880"
    ],
    "correctIndex": 0,
    "hint": "Số nucleotide tự do cần cung cấp = số nucleotide mỗi loại × (2^k − 1).",
    "explanation": "A = 20% × 2400 = 480. Với k = 3 lần nhân đôi, số nucleotide loại A cần cung cấp = 480 × (2³ − 1) = 480 × 7 = 3360. Phương án 3840 = 480 × 8 tính cả lượng A của gene ban đầu (tổng A có trong các gene con). Phương án 2880 = 480 × 6 do dùng (2^k − 2). Phương án 1680 = 480 × 3,5 là kết quả của nhầm công thức, không có cơ sở."
  },
  {
    "id": "B12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phân tử DNA ở tế bào nhân thực có 20 đơn vị tái bản đang cùng nhân đôi, mỗi đơn vị tái bản có hai chạc chữ Y. Tổng số chạc chữ Y là bao nhiêu?",
    "options": [
      "10",
      "60",
      "40",
      "20"
    ],
    "correctIndex": 2,
    "hint": "Mỗi đơn vị tái bản (mắt tái bản) mở theo hai hướng nên có hai chạc.",
    "explanation": "Mỗi đơn vị tái bản hình thành một mắt tái bản và mở rộng theo cả hai hướng, nên có 2 chạc chữ Y. Với 20 đơn vị tái bản thì số chạc là 20 × 2 = 40. Phương án 20 nhầm số chạc với số đơn vị tái bản. Phương án 10 do chia đôi thay vì nhân đôi. Phương án 60 là kết quả của việc nhân thêm cho ba. DNA nhân thực dài nên có nhiều đơn vị tái bản để quá trình nhân đôi nhanh hơn."
  },
  {
    "id": "B12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene có 2400 nucleotide với A = 480 nhân đôi liên tiếp 3 lần. Tổng số liên kết hydrogen bị phá vỡ trong cả quá trình là bao nhiêu?",
    "options": [
      "24960",
      "21840",
      "18720",
      "9360"
    ],
    "correctIndex": 1,
    "hint": "Tính H của gene, rồi nhân với tổng số gene tham gia nhân đôi qua các lần: 2^0 + 2^1 + ... + 2^(k−1) = 2^k − 1.",
    "explanation": "A = 480 ⇒ G = N/2 − A = 1200 − 480 = 720. H = 2A + 3G = 960 + 2160 = 3120. Qua 3 lần nhân đôi, số gene tham gia tháo xoắn là 1 + 2 + 4 = 7 (= 2³ − 1). Số liên kết hydrogen bị phá = 3120 × 7 = 21840. Phương án 24960 = 3120 × 8 tính cả lượng gene sau cùng không còn bị phá. Phương án 18720 = 3120 × 6 và 9360 = 3120 × 3 do sai công thức (2^k − 2 hoặc k)."
  },
  {
    "id": "B12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch 1 của một gene có A = 150, T = 300, G = 400, X = 250. Gene nhân đôi 2 lần. Số nucleotide loại G môi trường cung cấp là bao nhiêu?",
    "options": [
      "1300",
      "1950",
      "2600",
      "1200"
    ],
    "correctIndex": 1,
    "hint": "Số G của gene = G1 + X1 (mạch 2 có G2 = X1). Cung cấp = số G × (2^k − 1).",
    "explanation": "Số G của gene = G1 + G2 = G1 + X1 = 400 + 250 = 650 (A = A1 + T1 = 450, N = 2 × (450 + 650) = 2200). Với k = 2: số G môi trường cung cấp = 650 × (2² − 1) = 650 × 3 = 1950. Phương án 2600 = 650 × 4 tính cả lượng G có sẵn ở gene ban đầu. Phương án 1300 = 650 × 2 và 1200 = 400 × 3 do chỉ lấy G ở mạch 1 hoặc dùng sai hệ số."
  },
  {
    "id": "B12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhân đôi DNA",
    "category": "advanced",
    "difficulty": "hard",
    "question": "E. coli được nuôi nhiều thế hệ trong môi trường 15N rồi chuyển sang môi trường 14N. Sau 2 thế hệ, thành phần DNA (nhẹ 14N-14N, trung gian 14N-15N, nặng 15N-15N) là:",
    "options": [
      "50% DNA nhẹ, 50% DNA trung gian, 0% DNA nặng",
      "100% DNA trung gian",
      "25% DNA nặng, 50% trung gian, 25% nhẹ",
      "75% DNA nhẹ, 25% DNA trung gian, 0% DNA nặng"
    ],
    "correctIndex": 0,
    "hint": "Vẽ sơ đồ hai thế hệ với mỗi DNA con giữ một mạch cũ (bán bảo toàn).",
    "explanation": "Ban đầu DNA nặng (15N-15N). Sau thế hệ 1: 2 DNA đều trung gian (một mạch 15N, một mạch 14N), tức 100% trung gian. Sau thế hệ 2: 4 DNA, trong đó 2 DNA trung gian (mang 2 mạch 15N cũ) và 2 DNA nhẹ (cả hai mạch 14N mới). Do đó 50% nhẹ, 50% trung gian, không còn DNA nặng. Phương án 100% trung gian đúng với thế hệ 1, không phải thế hệ 2. Phương án 25 - 50 - 25 chỉ đúng nếu có DNA nặng, trái với bán bảo toàn."
  },
  {
    "id": "B12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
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
    "topic": "Phiên mã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong phiên mã, mạch RNA được tổng hợp theo chiều nào và mạch DNA làm khuôn có chiều nào?",
    "options": [
      "RNA tổng hợp theo chiều 3' → 5', mạch khuôn đọc theo chiều 3' → 5'",
      "RNA tổng hợp theo chiều 3' → 5', mạch khuôn đọc theo chiều 5' → 3'",
      "RNA tổng hợp theo chiều 5' → 3', mạch khuôn đọc theo chiều 3' → 5'",
      "RNA tổng hợp theo chiều 5' → 3', mạch khuôn đọc theo chiều 5' → 3'"
    ],
    "correctIndex": 2,
    "hint": "Hai mạch bổ sung luôn ngược chiều nhau (đối song song).",
    "explanation": "Mọi polymerase đều kéo dài mạch mới theo chiều 5' → 3'. Vì RNA và mạch khuôn bổ sung theo kiểu đối song song nên mạch khuôn được đọc theo chiều 3' → 5'. Các phương án khác vi phạm tính đối song song hoặc mô tả enzyme tổng hợp theo chiều 3' → 5', điều không có ở bất kì enzyme polymerase nào."
  },
  {
    "id": "B12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại nucleotide nào có trong RNA nhưng không có trong DNA?",
    "options": [
      "Cytosine (X)",
      "Thymine (T)",
      "Uracil (U)",
      "Adenine (A)"
    ],
    "correctIndex": 2,
    "hint": "Thymine chỉ có trong DNA, ở RNA nó được thay bằng một base khác.",
    "explanation": "RNA có 4 loại ribonucleotide chứa base A, U, G, X; DNA có 4 loại nucleotide chứa A, T, G, X. Vì vậy uracil (U) là base chỉ có ở RNA, thay thế cho thymine (T). Adenine và cytosine có ở cả DNA lẫn RNA nên không thể là đáp án. Thymine chỉ có ở DNA, đáp án đảo ngược của câu hỏi."
  },
  {
    "id": "B12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đoạn mạch gốc của gene có trình tự 3'-TAC GGT AAG-5'. Trình tự mRNA được phiên mã từ đoạn này là:",
    "options": [
      "5'-CUU ACC GUA-3'",
      "5'-UAC GGU AAG-3'",
      "5'-ATG CCA TTC-3'",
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
    "topic": "Phiên mã",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 2400 nucleotide. Khi phiên mã một lần, số ribonucleotide của phân tử mRNA tạo ra là bao nhiêu?",
    "options": [
      "600",
      "1200",
      "2400",
      "3600"
    ],
    "correctIndex": 1,
    "hint": "mRNA chỉ được tổng hợp từ một mạch gốc của gene.",
    "explanation": "Mỗi lần phiên mã chỉ dùng một mạch gốc làm khuôn nên số ribonucleotide của mRNA bằng số nucleotide của một mạch, tức N/2 = 2400/2 = 1200. Phương án 2400 nhầm mRNA được tổng hợp từ cả hai mạch. Phương án 600 là N/4. Phương án 3600 là kết quả của nhân 1,5 vô lý. Ở sinh vật nhân sơ, gene không phân mảnh nên mRNA sơ khai có độ dài tương ứng với cả gene."
  },
  {
    "id": "B12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở sinh vật nhân sơ, quá trình dịch mã có thể bắt đầu ngay cả khi phiên mã chưa kết thúc. Nguyên nhân chủ yếu là:",
    "options": [
      "Phiên mã ở nhân sơ do DNA polymerase thực hiện",
      "Ribosome ở nhân sơ có kích thước lớn hơn ribosome nhân thực",
      "mRNA ở nhân sơ chứa nhiều intron hơn",
      "Tế bào chưa có màng nhân và mRNA không cần qua giai đoạn cắt intron, nối exon"
    ],
    "correctIndex": 3,
    "hint": "Hãy so sánh vị trí diễn ra phiên mã và dịch mã ở hai nhóm sinh vật.",
    "explanation": "Tế bào nhân sơ không có màng nhân nên mRNA vừa tổng hợp đã tiếp xúc ngay với ribosome ở tế bào chất; gene ở nhân sơ không phân mảnh nên mRNA không cần cắt intron, nối exon. Ở nhân thực, phiên mã trong nhân, mRNA sơ khai phải được xử lí rồi mới qua lỗ nhân ra tế bào chất. Ribosome nhân sơ nhỏ hơn (70S), gene nhân sơ không có intron, và phiên mã luôn do RNA polymerase chứ không phải DNA polymerase."
  },
  {
    "id": "B12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene phân mảnh ở sinh vật nhân thực có 3000 nucleotide. Tổng độ dài các đoạn intron tương ứng 800 nucleotide trên mỗi mạch. Bỏ qua mũ và đuôi poly-A, mRNA trưởng thành có bao nhiêu ribonucleotide?",
    "options": [
      "800",
      "1500",
      "2200",
      "700"
    ],
    "correctIndex": 3,
    "hint": "mRNA sơ khai dài N/2; sau xử lí sẽ cắt bỏ các intron và nối các exon.",
    "explanation": "mRNA sơ khai có N/2 = 1500 ribonucleotide. Tổng intron 800 nucleotide bị cắt bỏ khi hoàn thiện mRNA nên mRNA trưởng thành có 1500 − 800 = 700 ribonucleotide (gồm các exon). Phương án 1500 là mRNA sơ khai chưa cắt intron. Phương án 800 chính là tổng độ dài intron. Phương án 2200 do lấy 3000 − 800, tức quên rằng mRNA chỉ có độ dài một mạch."
  },
  {
    "id": "B12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mRNA có 1000 ribonucleotide với tỉ lệ A : U : G : X = 1 : 2 : 3 : 4. Tổng số liên kết hydrogen của gene đã phiên mã ra mRNA này là bao nhiêu?",
    "options": [
      "3400",
      "2300",
      "2700",
      "2400"
    ],
    "correctIndex": 2,
    "hint": "Tính số mỗi loại ribonucleotide; số A của gene = rA + rU, số G của gene = rG + rX.",
    "explanation": "Tổng tỉ lệ = 10 nên rA = 100, rU = 200, rG = 300, rX = 400. Số A = T của gene = rA + rU = 300; số G = X của gene = rG + rX = 700. N = 2 × (300 + 700) = 2000. H = 2A + 3G = 2 × 300 + 3 × 700 = 600 + 2100 = 2700. Phương án 2300 do lấy G = 600 bằng cách nhầm cặp; 3400 do nhân 3 cho cả A; 2400 là kết quả của việc chỉ tính H của một mạch."
  },
  {
    "id": "B12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gene dài 3000 nucleotide có A chiếm 30%. Gene phiên mã 5 lần. Giả sử mỗi lần phiên mã toàn bộ liên kết hydrogen của gene đều bị phá vỡ tạm thời. Tổng số liên kết hydrogen bị phá vỡ là bao nhiêu?",
    "options": [
      "14400",
      "21600",
      "18000",
      "3600"
    ],
    "correctIndex": 2,
    "hint": "Tính H = 2A + 3G của gene rồi nhân với số lần phiên mã.",
    "explanation": "A = T = 30% × 3000 = 900; G = X = 1500 − 900 = 600. H = 2 × 900 + 3 × 600 = 1800 + 1800 = 3600. Mỗi lần phiên mã phá vỡ 3600 liên kết hydrogen nên 5 lần phá vỡ 3600 × 5 = 18000. Khác với nhân đôi, gene không tăng số lượng sau phiên mã nên không dùng hệ số (2^k − 1). Phương án 3600 chỉ là một lần; 14400 là 4 lần; 21600 là 6 lần do đếm sai số lần."
  },
  {
    "id": "B12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phiên mã",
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
    "topic": "Dịch mã & protein",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ribosome, nơi diễn ra quá trình dịch mã, được cấu tạo từ những thành phần nào?",
    "options": [
      "mRNA và protein",
      "tRNA và DNA",
      "DNA và protein histone",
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
    "topic": "Dịch mã & protein",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba đối mã (anticodon) nằm trên loại phân tử nào?",
    "options": [
      "mRNA",
      "rRNA",
      "tRNA",
      "DNA"
    ],
    "correctIndex": 2,
    "hint": "Phân tử này có cấu trúc 'chân chữ thập' với một đầu gắn amino acid.",
    "explanation": "Anticodon là bộ ba nucleotide nằm ở một thùy của phân tử tRNA, khớp bổ sung với codon trên mRNA trong quá trình dịch mã. Đầu 3'-OH của tRNA gắn amino acid tương ứng. mRNA mang các codon; rRNA là thành phần của ribosome; DNA mang các bộ ba mã gốc. Học sinh hay nhầm 'bộ ba đối mã' với 'bộ ba mã gốc' trên mạch khuôn của gene."
  },
  {
    "id": "B12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ ba nào sau đây là bộ ba kết thúc dịch mã trên mRNA?",
    "options": [
      "5'-UGA-3'",
      "5'-AUG-3'",
      "5'-UGU-3'",
      "5'-UGG-3'"
    ],
    "correctIndex": 0,
    "hint": "Ba bộ ba kết thúc đều bắt đầu bằng U và không có tRNA tương ứng.",
    "explanation": "Ba bộ ba kết thúc là UAA, UAG, UGA; ribosome gặp chúng thì dịch mã dừng và chuỗi polypeptide được giải phóng. UGG mã hóa tryptophan, UGU mã hóa cysteine, AUG là bộ ba mở đầu (methionine). Mẹo nhớ ba bộ ba kết thúc: U-A-A, U-A-G, U-G-A (đều có U ở vị trí đầu, hai nucleotide sau là AA, AG, GA)."
  },
  {
    "id": "B12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mRNA có trình tự 5'-AUG GCU UUC AAA UAG-3'. Số amino acid của chuỗi polypeptide hoàn chỉnh (sau khi đã cắt amino acid mở đầu) là:",
    "options": [
      "15",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Đếm số codon, bỏ bộ ba kết thúc và amino acid mở đầu bị cắt.",
    "explanation": "mRNA có 5 bộ ba: AUG, GCU, UUC, AAA, UAG. UAG là bộ ba kết thúc nên không mã hóa amino acid; còn 4 amino acid (Met - Ala - Phe - Lys). Sau dịch mã amino acid mở đầu (Met) bị enzyme cắt khỏi chuỗi nên chuỗi hoàn chỉnh còn 3 amino acid. Phương án 4 là chuỗi mới tổng hợp chưa cắt Met. Phương án 5 tính cả bộ ba kết thúc. Phương án 15 là số nucleotide."
  },
  {
    "id": "B12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 3000 nucleotide. Phân tử protein hoàn chỉnh do gene này mã hóa có bao nhiêu amino acid?",
    "options": [
      "498",
      "1500",
      "500",
      "499"
    ],
    "correctIndex": 0,
    "hint": "mRNA có N/2 ribonucleotide, chia 3 được số bộ ba; loại bộ ba kết thúc và amino acid mở đầu.",
    "explanation": "mRNA có 3000/2 = 1500 ribonucleotide, tức 1500/3 = 500 bộ ba. Trong đó 1 bộ ba kết thúc không mã hóa amino acid nên chuỗi mới tổng hợp có 499 amino acid. Sau khi cắt amino acid mở đầu, protein hoàn chỉnh có 498 amino acid. Công thức: (N/6) − 2. Phương án 499 là chuỗi chưa cắt Met; 500 là số bộ ba; 1500 là số ribonucleotide."
  },
  {
    "id": "B12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "application",
    "difficulty": "medium",
    "question": "Có 5 phân tử mRNA giống nhau, trên mỗi mRNA có 8 ribosome cùng trượt qua một lượt để dịch mã. Tổng số chuỗi polypeptide được tổng hợp là:",
    "options": [
      "8",
      "5",
      "13",
      "40"
    ],
    "correctIndex": 3,
    "hint": "Mỗi ribosome trượt hết một mRNA tạo ra đúng một chuỗi polypeptide.",
    "explanation": "Mỗi ribosome trượt qua mRNA một lần tạo một chuỗi polypeptide. Số chuỗi = số mRNA × số ribosome trên mỗi mRNA = 5 × 8 = 40 chuỗi, giống hệt nhau vì cùng một mRNA khuôn. Phương án 13 do cộng 5 + 8. Phương án 8 chỉ tính trên một mRNA. Phương án 5 chỉ là số mRNA. Hiện tượng nhiều ribosome cùng dịch mã một mRNA gọi là polysome, giúp tăng hiệu suất tổng hợp protein."
  },
  {
    "id": "B12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong giai đoạn kéo dài chuỗi polypeptide, ribosome dịch chuyển trên mRNA theo hướng nào?",
    "options": [
      "Theo chiều 5' → 3', mỗi lần dịch chuyển một nucleotide",
      "Theo chiều 3' → 5', mỗi lần dịch chuyển một nucleotide",
      "Theo chiều 3' → 5', mỗi lần dịch chuyển một bộ ba",
      "Theo chiều 5' → 3', mỗi lần dịch chuyển một bộ ba"
    ],
    "correctIndex": 3,
    "hint": "Codon mở đầu AUG nằm ở gần đầu 5' của vùng mã hóa, còn bộ ba kết thúc ở phía đầu 3'.",
    "explanation": "Ribosome bắt đầu ở codon mở đầu (gần đầu 5') và trượt về phía đầu 3' của mRNA, mỗi bước dịch đúng một bộ ba (codon) để tRNA mới vào vị trí A. Sự dịch chuyển theo từng nucleotide sẽ làm đọc lệch khung mã. Chiều 3' → 5' không phù hợp với vị trí codon mở đầu, kết thúc và với chiều đọc mã của hệ thống dịch mã."
  },
  {
    "id": "B12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mRNA có 1200 ribonucleotide (kể cả bộ ba kết thúc). Có 6 ribosome cùng trượt qua mRNA này một lượt. Số lượt tRNA mang amino acid vào ribosome (tính cả tRNA mang amino acid mở đầu) là:",
    "options": [
      "2400",
      "2388",
      "7200",
      "2394"
    ],
    "correctIndex": 3,
    "hint": "Tính số bộ ba của mRNA rồi trừ bộ ba kết thúc (không có tRNA); nhân với số ribosome.",
    "explanation": "Số bộ ba của mRNA = 1200/3 = 400. Bộ ba kết thúc không có tRNA tương ứng nên mỗi ribosome cần 400 − 1 = 399 lượt tRNA (lượt tRNA mở đầu mang Met vẫn tính). Với 6 ribosome: 399 × 6 = 2394. Phương án 2400 = 400 × 6 quên loại bộ ba kết thúc. Phương án 2388 = 398 × 6 trừ thêm bộ ba mở đầu. Phương án 7200 = 1200 × 6 nhầm giữa số nucleotide và số bộ ba."
  },
  {
    "id": "B12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dịch mã & protein",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử protein gồm 2 chuỗi polypeptide, mỗi chuỗi có 150 amino acid. Tổng số liên kết peptide trong phân tử protein này là bao nhiêu?",
    "options": [
      "148",
      "299",
      "298",
      "300"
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
    "topic": "Dịch mã & protein",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một protein hoàn chỉnh gồm một chuỗi polypeptide có 349 liên kết peptide. Gene nhân sơ mã hóa chuỗi này có bao nhiêu nucleotide?",
    "options": [
      "2118",
      "2112",
      "2100",
      "2106"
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở vi khuẩn E. coli, một operon Lac gồm những thành phần nào?",
    "options": [
      "Gene điều hòa (R) và các gene cấu trúc Z, Y, A",
      "Chỉ gồm các gene cấu trúc Z, Y, A",
      "Gene điều hòa (R), vùng khởi động (P) và vùng vận hành (O)",
      "Vùng khởi động (P), vùng vận hành (O) và các gene cấu trúc Z, Y, A"
    ],
    "correctIndex": 3,
    "hint": "Gene điều hòa không thuộc operon, nó nằm ở phía trước và có promoter riêng.",
    "explanation": "Operon Lac gồm vùng khởi động P (promoter, nơi RNA polymerase bám), vùng vận hành O (operator, nơi protein ức chế bám) và nhóm gene cấu trúc Z, Y, A mã hóa các enzyme phân giải lactose (β-galactosidase, permease, transacetylase). Gene điều hòa R nằm trước operon, có promoter riêng và mã hóa protein ức chế, không phải một phần của operon. Hai phương án có R vì thế sai."
  },
  {
    "id": "B12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi môi trường không có lactose, operon Lac ở trạng thái nào và vì sao?",
    "options": [
      "Hoạt động mạnh vì RNA polymerase bám vào vùng P",
      "Không hoạt động vì RNA polymerase không nhận ra gene Z, Y, A",
      "Không hoạt động vì protein ức chế bám vào vùng vận hành O",
      "Hoạt động vì lactose bám vào vùng khởi động"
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi môi trường có lactose, chất cảm ứng (dạng allolactose) làm cho operon Lac hoạt động bằng cách nào?",
    "options": [
      "Gắn vào gene điều hòa R làm gene này ngừng phiên mã",
      "Gắn vào protein ức chế làm biến đổi cấu hình protein, nên protein không bám được vào vùng O",
      "Gắn vào RNA polymerase để RNA polymerase bám vào P",
      "Gắn vào vùng vận hành O để cho RNA polymerase đi qua"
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "application",
    "difficulty": "medium",
    "question": "Đột biến ở vùng khởi động (P) của operon Lac làm vùng này mất khả năng liên kết với RNA polymerase. Kết quả là:",
    "options": [
      "Các gene Z, Y, A không được phiên mã dù môi trường có lactose",
      "Gene điều hòa R không phiên mã",
      "Protein ức chế không bám được vào vùng O",
      "Các gene Z, Y, A phiên mã liên tục"
    ],
    "correctIndex": 0,
    "hint": "Muốn phiên mã, RNA polymerase trước hết phải bám vào promoter.",
    "explanation": "Promoter P là nơi RNA polymerase bám để khởi động phiên mã. Nếu P không còn được RNA polymerase nhận biết thì Z, Y, A không thể phiên mã dù lactose có làm protein ức chế rời khỏi O. Gene R có promoter riêng nên vẫn hoạt động. Protein ức chế vẫn bám O bình thường vì O không bị đột biến. Phiên mã liên tục chỉ xảy ra khi đột biến O hoặc khi protein ức chế mất khả năng bám O."
  },
  {
    "id": "B12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một tế bào E. coli, khi operon Lac hoạt động, gene Z phiên mã 5 lần. Số lần phiên mã của gene Y là bao nhiêu?",
    "options": [
      "15 lần",
      "10 lần",
      "5 lần",
      "0 lần"
    ],
    "correctIndex": 2,
    "hint": "Các gene cấu trúc của một operon dùng chung một promoter và phiên mã thành một phân tử mRNA chung.",
    "explanation": "Z, Y, A cùng thuộc một operon, được phiên mã chung thành một phân tử mRNA đa cistron nên số lần phiên mã của chúng luôn bằng nhau. Gene Z phiên mã 5 lần thì Y cũng phiên mã 5 lần (tạo 5 phân tử mRNA, mỗi phân tử mang thông tin của cả Z, Y, A). Phương án 10 hoặc 15 sai vì cộng gộp số lần phiên mã của các gene. Phương án 0 sai vì Y hoạt động đồng thời với Z."
  },
  {
    "id": "B12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tế bào E. coli nhân đôi (phân chia) liên tiếp 5 lần tạo ra các tế bào con. Mỗi tế bào con có 1 operon Lac, và mỗi operon phiên mã 10 lần trong môi trường có lactose. Tổng số phân tử mRNA của operon Lac được tạo ra ở thế hệ tế bào cuối cùng là:",
    "options": [
      "960",
      "50",
      "160",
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
    "topic": "Điều hòa biểu hiện gene & operon Lac",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chủng E. coli có hai bản sao operon Lac: I⁻ O⁺ Z⁺ / I⁺ O⁺ Z⁻ (I⁻: gene R mất chức năng, Z⁻: gene Z mất chức năng). Biểu hiện enzyme β-galactosidase có chức năng là:",
    "options": [
      "Luôn có, kể cả khi không có lactose",
      "Không có cả khi có lactose",
      "Không có khi không có lactose, có khi có lactose",
      "Chỉ có khi không có lactose"
    ],
    "correctIndex": 2,
    "hint": "Protein ức chế do I⁺ tạo ra khuếch tán trong tế bào và tác động lên cả hai operator.",
    "explanation": "Gene I⁺ tạo protein ức chế hoạt động bình thường, protein này khuếch tán trong tế bào chất (tác động trans) bám vào cả hai vùng O⁺, nên khi không có lactose cả hai operon đều bị khóa, không có β-galactosidase. Khi có lactose, protein ức chế bị gỡ khỏi O, operon mang Z⁺ phiên mã tạo β-galactosidase chức năng (operon mang Z⁻ tạo enzyme hỏng). Vì vậy chỉ tạo enzyme có chức năng khi có lactose; các phương án khác không phù hợp với kiểu gene này."
  },
  {
    "id": "B12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Điều hòa biểu hiện gene & operon Lac",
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
    "topic": "Đột biến gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đột biến gene là gì?",
    "options": [
      "Những biến đổi trong cấu trúc của nhiễm sắc thể",
      "Sự thay đổi kiểu hình do điều kiện môi trường",
      "Những biến đổi về số lượng nhiễm sắc thể",
      "Những biến đổi trong cấu trúc của gene liên quan đến một hoặc một số cặp nucleotide"
    ],
    "correctIndex": 3,
    "hint": "Đột biến gene là biến đổi ở mức phân tử, không nhìn thấy dưới kính hiển vi thường.",
    "explanation": "Đột biến gene là những biến đổi nhỏ trong cấu trúc của gene, liên quan đến một cặp hoặc một số cặp nucleotide (mất, thêm, thay thế). Biến đổi số lượng hoặc cấu trúc nhiễm sắc thể thuộc đột biến NST. Sự thay đổi kiểu hình do môi trường không di truyền được là thường biến, không phải đột biến."
  },
  {
    "id": "B12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chất 5-bromouracil (5-BU) gây đột biến gene dạng nào?",
    "options": [
      "Thay thế cặp A-T bằng cặp G-X",
      "Thay thế cặp G-X bằng cặp A-T",
      "Thêm một cặp nucleotide",
      "Mất một cặp nucleotide"
    ],
    "correctIndex": 0,
    "hint": "5-BU là chất đồng đẳng của thymine, có thể bắt cặp nhầm với guanine.",
    "explanation": "5-BU là chất đồng đẳng của thymine, bắt cặp với adenine; khi nhân đôi có thể bắt nhầm với guanine, qua các lần nhân đôi sẽ làm cặp A-T thay bằng cặp G-X (A-T → A-5BU → G-5BU → G-X). Dạng thay G-X bằng A-T thường do EMS gây ra. Mất hoặc thêm một cặp nucleotide thường do các chất xen vào DNA như acridine."
  },
  {
    "id": "B12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể đột biến là:",
    "options": [
      "Tất cả những cá thể trong quần thể mang đột biến",
      "Những cá thể mang đột biến gene lặn chưa biểu hiện ra kiểu hình",
      "Những cá thể mang đột biến đã biểu hiện ra kiểu hình",
      "Những cá thể có kiểu hình khác bố mẹ do môi trường"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện quyết định là đột biến đó phải thể hiện thành kiểu hình.",
    "explanation": "Thể đột biến là những cá thể mang đột biến đã biểu hiện thành kiểu hình. Đột biến gene lặn ở trạng thái dị hợp không biểu hiện nên cá thể đó chưa phải thể đột biến. Sự thay đổi kiểu hình do môi trường (không có biến đổi di truyền) là thường biến. Không phải mọi cá thể mang đột biến đều là thể đột biến."
  },
  {
    "id": "B12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Đột biến thay thế một cặp nucleotide nhưng không làm thay đổi trình tự amino acid trong chuỗi polypeptide là đột biến nào, và nguyên nhân chủ yếu là gì?",
    "options": [
      "Đột biến vô nghĩa do xuất hiện bộ ba kết thúc",
      "Đột biến đồng nghĩa (câm) do tính thoái hóa của mã di truyền",
      "Đột biến dịch khung do mất nucleotide",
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
    "topic": "Đột biến gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene bị mất một cặp nucleotide ở vị trí tương ứng với bộ ba thứ 10 của mRNA. Chuỗi polypeptide do gene đột biến tổng hợp có thay đổi nào?",
    "options": [
      "Chuỗi polypeptide không thay đổi",
      "Chỉ các amino acid từ vị trí 1 đến 9 thay đổi",
      "Trình tự amino acid thay đổi từ vị trí thứ 10 trở đi",
      "Chỉ amino acid thứ 10 thay đổi"
    ],
    "correctIndex": 2,
    "hint": "Mất một nucleotide làm lệch khung đọc của tất cả các bộ ba phía sau.",
    "explanation": "Mất một cặp nucleotide làm thay đổi khung đọc bắt đầu từ bộ ba chứa vị trí đột biến, nên toàn bộ các bộ ba phía sau đều bị đọc lệch. Do đó trình tự amino acid thay đổi từ vị trí thứ 10 đến hết chuỗi (hoặc chuỗi ngắn lại, dài ra do xuất hiện hay mất bộ ba kết thúc). Các amino acid 1 đến 9 nằm trước vị trí đột biến nên giữ nguyên. Đột biến thay thế mới có thể chỉ đổi đúng một amino acid."
  },
  {
    "id": "B12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đột biến thay thế cặp nucleotide làm codon UGG (tryptophan) trên mRNA thành codon UGA. Hậu quả đối với chuỗi polypeptide là gì?",
    "options": [
      "Chuỗi polypeptide dài hơn bình thường",
      "Chuỗi polypeptide không thay đổi vì mã thoái hóa",
      "Chuỗi polypeptide ngắn hơn bình thường do dịch mã kết thúc sớm",
      "Chỉ một amino acid bị thay thế bằng amino acid khác"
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
    "topic": "Đột biến gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gene có A = 540 và G = 360 (tổng liên kết hydrogen H = 2160). Đột biến thay thế một cặp A-T bằng một cặp G-X. Gene đột biến có số liên kết hydrogen là:",
    "options": [
      "2161",
      "2160",
      "2163",
      "2159"
    ],
    "correctIndex": 0,
    "hint": "Cặp A-T có 2 liên kết hydrogen, cặp G-X có 3 liên kết hydrogen.",
    "explanation": "Ban đầu H = 2 × 540 + 3 × 360 = 2160. Sau đột biến: A = 539, G = 361 nên H = 2 × 539 + 3 × 361 = 1078 + 1083 = 2161. Nói cách khác, thay một cặp A-T (2 liên kết) bằng cặp G-X (3 liên kết) thì H tăng 1. Phương án 2159 là kết quả của đột biến ngược lại (thay G-X bằng A-T). Phương án 2160 là không thay đổi, phương án 2163 do cộng 3 thay vì 1."
  },
  {
    "id": "B12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene bình thường có 2400 nucleotide, A = 480, G = 720. Gene đột biến do mất một cặp G-X, rồi nhân đôi 2 lần. Số nucleotide loại G môi trường cung cấp cho gene đột biến nhân đôi là:",
    "options": [
      "2876",
      "1438",
      "2160",
      "2157"
    ],
    "correctIndex": 3,
    "hint": "Tính G của gene đột biến, rồi nhân với (2^k − 1).",
    "explanation": "Mất một cặp G-X thì G = X = 720 − 1 = 719. Gene đột biến nhân đôi k = 2 lần cần số G tự do = 719 × (2² − 1) = 719 × 3 = 2157. Phương án 2160 = 720 × 3 dùng số G của gene ban đầu. Phương án 2876 = 719 × 4 tính cả G có sẵn trong gene ban đầu. Phương án 1438 = 719 × 2 do dùng hệ số 2 thay vì 3."
  },
  {
    "id": "B12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene dài 4080 Å có tổng số liên kết hydrogen là 3120. Gene bị đột biến thêm một cặp A-T. Chiều dài và số liên kết hydrogen của gene đột biến lần lượt là:",
    "options": [
      "4083,4 Å và 3122",
      "4083,4 Å và 3121",
      "4080 Å và 3122",
      "4076,6 Å và 3118"
    ],
    "correctIndex": 0,
    "hint": "Thêm một cặp nucleotide làm tăng chiều dài 3,4 Å, thêm một cặp A-T tăng 2 liên kết hydrogen.",
    "explanation": "Mỗi cặp nucleotide dài 3,4 Å nên thêm một cặp làm chiều dài tăng từ 4080 lên 4080 + 3,4 = 4083,4 Å. Cặp A-T có 2 liên kết hydrogen nên H = 3120 + 2 = 3122. Phương án 3121 là kết quả của đột biến thay thế A-T bằng G-X chứ không phải thêm cặp. Phương án 4076,6 Å và 3118 ứng với mất một cặp A-T. Phương án 4080 Å giữ nguyên chiều dài, chỉ đúng với đột biến thay thế."
  },
  {
    "id": "B12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một đoạn mRNA 5'-AUG UUU GAA CCC UGA-3' mã hóa chuỗi Met - Phe - Glu - Pro. Mất nucleotide U đầu tiên của bộ ba UUU thì 4 amino acid đầu tiên là Met - Leu - Asn - Pro. So với ban đầu, có bao nhiêu amino acid bị thay đổi?",
    "options": [
      "4",
      "1",
      "2",
      "3"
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
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở sinh vật nhân thực, đơn vị cơ bản cấu trúc nên nhiễm sắc thể là nucleosome. Mỗi nucleosome gồm:",
    "options": [
      "Một phân tử histone quấn quanh 8 đoạn DNA",
      "8 phân tử histone được quấn quanh bởi một đoạn DNA dài 146 cặp nucleotide (khoảng 1¾ vòng)",
      "8 phân tử protein không histone quấn quanh 146 cặp nucleotide",
      "6 phân tử histone được quấn bởi 100 cặp nucleotide"
    ],
    "correctIndex": 1,
    "hint": "Lõi nucleosome là một khối protein histone, DNA quấn bên ngoài.",
    "explanation": "Mỗi nucleosome gồm lõi là 8 phân tử protein histone (2 phân tử mỗi loại H2A, H2B, H3, H4) và một đoạn DNA dài khoảng 146 cặp nucleotide quấn quanh lõi 1¾ vòng. Các nucleosome nối với nhau bằng đoạn DNA nối, tạo sợi cơ bản (đường kính 11 nm), sau đó cuộn xoắn thành sợi nhiễm sắc (30 nm) và các mức cuộn xoắn cao hơn. Các phương án khác sai số lượng histone hoặc sai thành phần protein."
  },
  {
    "id": "B12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các dạng đột biến cấu trúc nhiễm sắc thể gồm:",
    "options": [
      "Lệch bội, đa bội, lặp đoạn, đảo đoạn",
      "Mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn",
      "Thay thế cặp nucleotide, mất đoạn, lặp đoạn, đảo đoạn",
      "Mất đoạn, thêm cặp nucleotide, đảo đoạn, chuyển đoạn"
    ],
    "correctIndex": 1,
    "hint": "Đột biến cấu trúc NST làm biến đổi một đoạn của nhiễm sắc thể, không thay đổi số lượng NST.",
    "explanation": "Đột biến cấu trúc NST có bốn dạng: mất đoạn (một đoạn bị mất), lặp đoạn (một đoạn lặp lại một hay nhiều lần), đảo đoạn (một đoạn đứt ra, quay 180° rồi nối lại) và chuyển đoạn (trao đổi đoạn trong một NST hoặc giữa các NST không tương đồng). Lệch bội và đa bội là đột biến số lượng NST. Thêm hoặc thay thế cặp nucleotide thuộc đột biến gene."
  },
  {
    "id": "B12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội chứng mèo kêu (tiếng khóc của trẻ nghe như tiếng mèo kêu) ở người là do:",
    "options": [
      "Lặp đoạn trên nhiễm sắc thể số 13",
      "Mất đoạn ở vai ngắn của nhiễm sắc thể số 5",
      "Thêm một nhiễm sắc thể số 21",
      "Mất một nhiễm sắc thể giới tính X"
    ],
    "correctIndex": 1,
    "hint": "Đây là hội chứng do đột biến cấu trúc NST, dạng mất đoạn.",
    "explanation": "Hội chứng mèo kêu (cri-du-chat) do mất đoạn ở vai ngắn của NST số 5, bệnh nhân bị chậm phát triển trí tuệ, đầu nhỏ, khóc như mèo kêu. Thêm một NST 21 gây hội chứng Down (đột biến số lượng), mất một NST X gây hội chứng Turner (XO). Các phương án này đều không phải đột biến cấu trúc dạng mất đoạn như hội chứng mèo kêu."
  },
  {
    "id": "B12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "application",
    "difficulty": "medium",
    "question": "Một NST có trình tự gene ABCDEFGH. Sau đột biến, NST có trình tự ABEDCFGH. Đây là dạng đột biến:",
    "options": [
      "Chuyển đoạn trên cùng một NST",
      "Đảo đoạn CDE",
      "Lặp đoạn DE",
      "Mất đoạn CD"
    ],
    "correctIndex": 1,
    "hint": "So sánh trình tự trước và sau, chú ý các gene vẫn còn đủ nhưng thứ tự bị đảo.",
    "explanation": "Trình tự ban đầu ABCDEFGH, sau đột biến ABEDCFGH. Các gene A, B, C, D, E, F, G, H vẫn đủ, chỉ có đoạn CDE bị đảo ngược thành EDC. Đây là đảo đoạn, không làm thay đổi số lượng gene mà chỉ làm thay đổi vị trí gene, có thể làm thay đổi hoạt động của gene. Nếu mất đoạn thì số gene giảm, lặp đoạn thì có gene lặp lại, chuyển đoạn thì có đoạn dời sang vị trí/NST khác."
  },
  {
    "id": "B12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "application",
    "difficulty": "medium",
    "question": "Một NST có trình tự gene ABCDEFGH. Sau đột biến có trình tự ABCBCDEFGH. Dạng đột biến này là:",
    "options": [
      "Lặp đoạn BC",
      "Chuyển đoạn BC",
      "Mất đoạn BC",
      "Đảo đoạn BC"
    ],
    "correctIndex": 0,
    "hint": "Đếm số lần xuất hiện của từng gene sau đột biến.",
    "explanation": "Sau đột biến, các gene B và C xuất hiện hai lần (ABC BC DEFGH) còn các gene khác vẫn một lần, nên đây là đột biến lặp đoạn BC. Lặp đoạn làm tăng số lượng gene trên NST, có thể làm tăng hoặc giảm cường độ biểu hiện tính trạng. Đảo đoạn giữ nguyên số gene, mất đoạn làm giảm số gene, còn chuyển đoạn chuyển đoạn gene sang vị trí khác."
  },
  {
    "id": "B12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở đại mạch, đột biến lặp đoạn NST có ý nghĩa ứng dụng nào trong sản xuất?",
    "options": [
      "Làm tăng hoạt tính của enzyme amylase, có ý nghĩa trong công nghiệp sản xuất bia",
      "Làm tăng kích thước cả cây do tăng số NST",
      "Làm cây không còn khả năng nảy mầm",
      "Làm giảm hoạt tính của enzyme amylase"
    ],
    "correctIndex": 0,
    "hint": "Lặp đoạn có thể làm gene lặp lại nhiều lần, tăng sản phẩm của gene đó.",
    "explanation": "Ở đại mạch, đột biến lặp đoạn làm tăng số bản sao gene quy định enzyme amylase nên tăng hoạt tính enzyme này, có ý nghĩa trong công nghiệp sản xuất bia (thủy phân tinh bột malt thành đường). Lặp đoạn không làm giảm hoạt tính enzyme và cũng không làm tăng số NST; việc tăng kích thước cả cây thường liên quan đến đột biến đa bội, không phải lặp đoạn."
  },
  {
    "id": "B12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đoạn DNA dài 4000 cặp nucleotide (kể cả đoạn nối) được cuộn thành các nucleosome. Biết mỗi nucleosome ứng với khoảng 200 cặp nucleotide và mỗi nucleosome có 8 phân tử histone. Tổng số phân tử histone là:",
    "options": [
      "160",
      "320",
      "20",
      "80"
    ],
    "correctIndex": 0,
    "hint": "Số nucleosome = 4000/200; mỗi nucleosome có 8 phân tử histone.",
    "explanation": "Số nucleosome = 4000/200 = 20. Mỗi nucleosome gồm lõi 8 phân tử histone nên tổng số histone = 20 × 8 = 160. Phương án 20 chỉ là số nucleosome. Phương án 80 do nhầm mỗi nucleosome có 4 phân tử histone, phương án 320 do nhân 16 phân tử histone mỗi nucleosome (hoặc gấp đôi số nucleosome)."
  },
  {
    "id": "B12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loài có 2n = 8. Ở cặp NST số 1 một NST bị mất đoạn (nhưng đoạn mất được gắn lên một NST của cặp số 2: chuyển đoạn không tương hỗ), các cặp NST còn lại bình thường. Cặp số 1 gồm 1 NST bình thường và 1 NST mất đoạn; cặp số 2 gồm 1 NST bình thường và 1 NST mang đoạn thêm. Giảm phân bình thường. Tỉ lệ giao tử cân bằng (không thừa, không thiếu vật chất di truyền) là:",
    "options": [
      "12,5%",
      "25%",
      "50%",
      "75%"
    ],
    "correctIndex": 2,
    "hint": "Giao tử cân bằng khi nhận cả hai NST bình thường hoặc cả hai NST đột biến (mất đoạn và mang đoạn thêm cùng nhau).",
    "explanation": "Mỗi cặp phân li cho giao tử mang NST bình thường (1/2) hoặc NST đột biến (1/2). Giao tử cân bằng gồm: (1) cả hai NST bình thường: 1/2 × 1/2 = 1/4; (2) cả hai NST đột biến (NST mất đoạn và NST mang đoạn chuyển đến) nên vẫn đủ vật chất: 1/2 × 1/2 = 1/4. Tổng = 1/4 + 1/4 = 1/2 = 50%. Phương án 25% chỉ tính giao tử bình thường, 75% là tỉ lệ giao tử còn lại sai bản chất, 12,5% sai do tính 1/8."
  },
  {
    "id": "B12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cơ thể 2n = 6 có mỗi cặp NST đều là dị hợp về cấu trúc (một NST bình thường, một NST đột biến). Giảm phân bình thường, không trao đổi chéo. Tỉ lệ giao tử không mang NST đột biến nào là:",
    "options": [
      "50%",
      "87,5%",
      "25%",
      "12,5%"
    ],
    "correctIndex": 3,
    "hint": "Với mỗi cặp, xác suất chọn NST bình thường là 1/2; tích xác suất của 3 cặp.",
    "explanation": "Cơ thể có 3 cặp NST, mỗi cặp cho giao tử mang NST bình thường với xác suất 1/2. Xác suất giao tử không mang NST đột biến nào = (1/2)³ = 1/8 = 12,5%. Phương án 87,5% là tỉ lệ giao tử mang ít nhất một NST đột biến (1 − 1/8). Phương án 25% và 50% là do tính cho 2 cặp hoặc 1 cặp. Tổng số loại giao tử là 2³ = 8 với xác suất bằng nhau."
  },
  {
    "id": "B12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiễm sắc thể & đột biến cấu trúc NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử DNA trong một NST của sinh vật nhân thực gồm 6 × 10⁸ cặp nucleotide. Chiều dài của phân tử DNA này (mỗi cặp nucleotide dài 3,4 Å) là:",
    "options": [
      "20,4 cm",
      "204 cm",
      "2,04 cm",
      "10,2 cm"
    ],
    "correctIndex": 0,
    "hint": "Chiều dài = số cặp nucleotide × 3,4 Å; đổi Å ra cm (1 Å = 10⁻⁸ cm).",
    "explanation": "L = 6 × 10⁸ × 3,4 Å = 2,04 × 10⁹ Å. Vì 1 Å = 10⁻⁸ cm nên L = 2,04 × 10⁹ × 10⁻⁸ = 20,4 cm. Như vậy DNA của một NST dài hàng chục cm nhưng được cuộn xoắn nhiều mức để nằm gọn trong nhân tế bào (NST dài chỉ vài micromet). Phương án 2,04 cm và 204 cm sai bậc 10 khi đổi đơn vị; phương án 10,2 cm là kết quả khi nhầm số cặp nucleotide là 3 × 10⁸."
  },
  {
    "id": "B12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến số lượng NST",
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
    "topic": "Đột biến số lượng NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Người mắc hội chứng Down có đặc điểm nào về bộ nhiễm sắc thể?",
    "options": [
      "Có 1 NST số 21, tổng cộng 45 NST",
      "Có 3 NST số 21, tổng cộng 47 NST",
      "Có 3 NST X, tổng cộng 47 NST",
      "Có 45 NST do mất NST giới tính X"
    ],
    "correctIndex": 1,
    "hint": "Hội chứng Down còn gọi là tam nhiễm sắc thể 21.",
    "explanation": "Hội chứng Down do thể ba ở cặp NST số 21 (2n + 1 = 47). Người bệnh có biểu hiện chậm phát triển trí tuệ, mắt xếch, cổ ngắn. Phương án một NST 21 là thể một, hiếm khi sống sót. Có 3 NST X (XXX) gây hội chứng siêu nữ, còn 45 NST do mất X (XO) là hội chứng Turner. Hãy nhớ: Down = 3 NST số 21."
  },
  {
    "id": "B12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến số lượng NST",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hội chứng Turner ở người có kiểu NST giới tính là:",
    "options": [
      "XYY (47 NST)",
      "XXY (47 NST)",
      "XXX (47 NST)",
      "XO (45 NST)"
    ],
    "correctIndex": 3,
    "hint": "Người mắc bệnh là nữ, thiếu một NST giới tính.",
    "explanation": "Hội chứng Turner có kiểu NST giới tính XO (2n − 1 = 45 NST), bệnh nhân là nữ, lùn, cổ ngắn, không có kinh nguyệt, vô sinh. XXY là hội chứng Klinefelter (nam, tinh hoàn nhỏ, vô sinh). XYY là hội chứng siêu nam, XXX là hội chứng siêu nữ. Các hội chứng này đều do lệch bội NST giới tính nhưng khác với Turner."
  },
  {
    "id": "B12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến số lượng NST",
    "category": "application",
    "difficulty": "medium",
    "question": "Một loài có bộ NST lưỡng bội 2n = 24. Số NST trong tế bào sinh dưỡng của thể ba kép (2n + 1 + 1) là:",
    "options": [
      "25",
      "27",
      "26",
      "22"
    ],
    "correctIndex": 2,
    "hint": "Thể ba kép có hai cặp NST khác nhau, mỗi cặp thừa một NST.",
    "explanation": "Thể ba kép là thể lệch bội có hai cặp NST, mỗi cặp thừa một chiếc: số NST = 2n + 1 + 1 = 24 + 2 = 26. Phương án 25 là số NST của thể ba (2n + 1). Phương án 27 ứng với thể ba ở ba cặp (2n + 1 + 1 + 1). Phương án 22 là số NST thể một kép (2n − 1 − 1) hoặc thể không (2n − 2)."
  },
  {
    "id": "B12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đột biến số lượng NST",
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
    "topic": "Đột biến số lượng NST",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể tứ bội có kiểu gene AAaa giảm phân bình thường cho các loại giao tử lưỡng bội. Tỉ lệ giao tử aa là:",
    "options": [
      "1/6",
      "1/4",
      "4/6",
      "1/2"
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
    "topic": "Đột biến số lượng NST",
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
    "topic": "Đột biến số lượng NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa tự thụ phấn (giảm phân bình thường, giao tử 2n có khả năng thụ tinh). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "3 trội : 1 lặn",
      "35 trội : 1 lặn",
      "11 trội : 1 lặn",
      "1 trội : 1 lặn"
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
    "topic": "Đột biến số lượng NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa lai với cây tứ bội Aaaa (giảm phân bình thường, giao tử 2n thụ tinh bình thường). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "35 trội : 1 lặn",
      "11 trội : 1 lặn",
      "3 trội : 1 lặn",
      "5 trội : 1 lặn"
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
    "topic": "Đột biến số lượng NST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tế bào sinh tinh có kiểu gene AaBb (hai cặp gene trên hai cặp NST khác nhau) giảm phân; ở giảm phân I cặp Aa không phân li, giảm phân II bình thường, cặp Bb phân li bình thường. Các giao tử có thể được tạo ra từ tế bào này là:",
    "options": [
      "AaB và b hoặc Aab và B",
      "AaB, Aab, B, b",
      "AB, Ab, aB, ab",
      "Aa và O"
    ],
    "correctIndex": 0,
    "hint": "Một tế bào sinh tinh chỉ tạo 4 tinh trùng thuộc tối đa 2 loại.",
    "explanation": "Ở giảm phân I cặp Aa không phân li nên một tế bào con nhận cả A và a (đã nhân đôi), tế bào con kia không nhận allele nào của cặp này. Cặp Bb phân li bình thường: tế bào con thứ nhất nhận B (hoặc b), tế bào con kia nhận b (hoặc B). Giảm phân II tạo 4 giao tử: 2 giao tử AaB và 2 giao tử b, hoặc 2 giao tử Aab và 2 giao tử B. Một tế bào sinh tinh chỉ cho một trong hai trường hợp, nên không thể tạo đồng thời cả 4 loại AaB, Aab, B, b. AB, Ab, aB, ab là giao tử bình thường của nhiều tế bào."
  },
  {
    "id": "B12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trình tự đúng của dòng thông tin di truyền ở mức phân tử trong tế bào (theo quan điểm trung tâm) là:",
    "options": [
      "Protein → RNA → DNA",
      "DNA → protein → RNA",
      "DNA → RNA → protein",
      "RNA → DNA → protein"
    ],
    "correctIndex": 2,
    "hint": "Phiên mã tạo RNA từ DNA, dịch mã tạo protein từ RNA.",
    "explanation": "Thông tin di truyền ở dạng trình tự nucleotide của DNA được phiên mã thành mRNA, rồi mRNA được dịch mã thành chuỗi polypeptide (protein), tức DNA → RNA → protein. Ở một số virus có hiện tượng phiên mã ngược (RNA → DNA) nhưng không phải trình tự phổ biến. Protein không thể trở thành khuôn tạo RNA hay DNA."
  },
  {
    "id": "B12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "tRNA mang methionine có anticodon (bộ ba đối mã) là:",
    "options": [
      "3'-UAC-5'",
      "3'-GUA-5'",
      "3'-TAC-5'",
      "3'-AUG-5'"
    ],
    "correctIndex": 0,
    "hint": "Anticodon bắt cặp bổ sung, đối song song với codon 5'-AUG-3' trên mRNA.",
    "explanation": "Codon mở đầu trên mRNA là 5'-AUG-3'. Anticodon bổ sung và đối song song là 3'-UAC-5' (A-U, U-A, G-C đọc ngược chiều). Phương án 3'-TAC-5' là bộ ba trên mạch gốc của gene (DNA có T, không phải U). Phương án 3'-AUG-5' trùng với codon, không bổ sung. Phương án 3'-GUA-5' là sai thứ tự vì không bổ sung với AUG."
  },
  {
    "id": "B12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đột biến đa bội thường gặp phổ biến ở nhóm sinh vật nào?",
    "options": [
      "Thực vật",
      "Vi khuẩn",
      "Động vật có xương sống bậc cao",
      "Động vật có vú"
    ],
    "correctIndex": 0,
    "hint": "Thực vật có thể sinh sản vô tính và tự thụ phấn nên cơ thể đa bội vẫn duy trì được.",
    "explanation": "Đa bội phổ biến ở thực vật (nhiều loài cây trồng như lúa mì, bông, khoai tây là đa bội) vì thực vật có thể sinh sản vô tính, tự thụ phấn nên cơ thể đa bội vẫn sinh sản được. Ở động vật, đa bội rất hiếm vì ảnh hưởng đến cơ chế xác định giới tính, cân bằng gene, dễ gây chết. Vi khuẩn không có NST thật sự nên không có khái niệm đa bội như sinh vật nhân thực."
  },
  {
    "id": "B12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gene có 3000 nucleotide nhân đôi liên tiếp 3 lần. Tổng số nucleotide tự do môi trường cung cấp cho quá trình nhân đôi là:",
    "options": [
      "18000",
      "9000",
      "21000",
      "24000"
    ],
    "correctIndex": 2,
    "hint": "Số nucleotide cần cung cấp = N × (2^k − 1).",
    "explanation": "Số nucleotide môi trường cung cấp = N × (2³ − 1) = 3000 × 7 = 21000. Đó là số nucleotide dùng để tạo các mạch mới (tổng cộng 8 gene con có 24000 nucleotide, trừ đi 3000 nucleotide của gene ban đầu). Phương án 24000 là tổng nucleotide của các gene con. Phương án 18000 = 3000 × 6 và 9000 = 3000 × 3 do dùng sai công thức."
  },
  {
    "id": "B12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gene ở sinh vật nhân sơ có 3000 nucleotide phiên mã 2 lần, mỗi phân tử mRNA có 5 ribosome trượt qua một lượt. Tổng số amino acid môi trường cung cấp cho quá trình dịch mã là:",
    "options": [
      "4980",
      "4990",
      "5000",
      "9980"
    ],
    "correctIndex": 1,
    "hint": "Số amino acid cung cấp cho một chuỗi = N/6 − 1 (kể cả amino acid mở đầu); nhân với tổng số chuỗi.",
    "explanation": "mRNA có 1500 ribonucleotide, tức 500 bộ ba, trong đó 1 bộ ba kết thúc không mã hóa amino acid, nên mỗi chuỗi cần 499 amino acid môi trường cung cấp (kể cả Met mở đầu). Số chuỗi polypeptide = 2 × 5 = 10. Tổng = 499 × 10 = 4990. Phương án 4980 = 498 × 10 là số amino acid của chuỗi hoàn chỉnh (sau khi cắt Met). Phương án 5000 là 500 × 10 tính cả bộ ba kết thúc. Phương án 9980 là kết quả khi nhân 2 lần nữa."
  },
  {
    "id": "B12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Gene bị đột biến mất 3 cặp nucleotide liên tiếp ứng với đúng một bộ ba nằm ở giữa vùng mã hóa. Hậu quả đối với chuỗi polypeptide là:",
    "options": [
      "Chuỗi polypeptide mất 1 amino acid, các amino acid còn lại giữ nguyên",
      "Chuỗi polypeptide bị mất hoàn toàn chức năng và ngắn đi nhiều",
      "Chuỗi polypeptide không thay đổi",
      "Toàn bộ amino acid phía sau vị trí đột biến thay đổi"
    ],
    "correctIndex": 0,
    "hint": "Mất đúng một bộ ba thì khung đọc phía sau vẫn được giữ nguyên.",
    "explanation": "Mất 3 cặp nucleotide liên tiếp ứng với đúng một bộ ba thì khung đọc không bị lệch: các bộ ba trước và sau vẫn nguyên, chỉ thiếu một amino acid trong chuỗi polypeptide. Nếu mất 1 hoặc 2 cặp nucleotide thì khung đọc bị lệch (dịch khung) làm thay đổi toàn bộ amino acid phía sau. Chuỗi polypeptide chắc chắn thay đổi (ngắn đi 1 amino acid), và chưa thể kết luận mất hoàn toàn chức năng."
  },
  {
    "id": "B12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Loài có 2n = 14. Một tế bào sinh dưỡng của thể một đang ở kì sau của nguyên phân. Số NST đơn trong tế bào là:",
    "options": [
      "26",
      "13",
      "28",
      "14"
    ],
    "correctIndex": 0,
    "hint": "Thể một có 2n − 1 NST; ở kì sau nguyên phân, mỗi NST kép tách thành hai NST đơn.",
    "explanation": "Thể một có 2n − 1 = 13 NST (kép) trước khi bước vào kì sau. Ở kì sau nguyên phân, các NST kép tách tâm động thành 2 NST đơn nên số NST đơn trong tế bào là 13 × 2 = 26. Phương án 13 là số NST ở kì đầu, kì giữa (kép). Phương án 28 là số NST đơn ở kì sau của tế bào bình thường (2n) khi 2n = 14 gấp đôi. Phương án 14 là số NST của tế bào lưỡng bội bình thường."
  },
  {
    "id": "B12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Gene dài 5100 Å, có A chiếm 20% tổng số nucleotide. Đột biến thay thế một cặp G-X bằng một cặp A-T. Gene đột biến nhân đôi 3 lần. Số nucleotide loại A môi trường cung cấp là:",
    "options": [
      "4808",
      "3606",
      "4200",
      "4207"
    ],
    "correctIndex": 3,
    "hint": "Tính số A của gene bình thường, cộng 1 cho gene đột biến, rồi nhân với (2^k − 1).",
    "explanation": "N = 2L/3,4 = 3000; A = 20% × 3000 = 600 (G = 900). Thay một cặp G-X bằng A-T làm A = 601, G = 899. Gene đột biến nhân đôi 3 lần cần cung cấp A = 601 × (2³ − 1) = 601 × 7 = 4207. Phương án 4200 = 600 × 7 dùng số A của gene bình thường. Phương án 4808 = 601 × 8 tính cả A của gene ban đầu. Phương án 3606 = 601 × 6 do dùng sai hệ số."
  },
  {
    "id": "B12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trên mRNA có 4 loại ribonucleotide A, U, G, X. Có bao nhiêu loại bộ ba chứa ít nhất một nucleotide loại A?",
    "options": [
      "48",
      "16",
      "37",
      "27"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng số bộ ba trừ số bộ ba không chứa A (chỉ dùng U, G, X).",
    "explanation": "Tổng số bộ ba là 4³ = 64. Số bộ ba không chứa A (chỉ lập từ U, G, X) là 3³ = 27. Vậy số bộ ba chứa ít nhất một A là 64 − 27 = 37. Phương án 27 chính là số bộ ba không chứa A. Phương án 16 là 4² còn 48 là 64 − 16, đều không đúng với cách đếm bộ ba theo phép bù."
  },
  {
    "id": "B12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, allele A trội hoàn toàn so với a. Cho cây tứ bội AAaa lai với cây lưỡng bội aa, các cây giảm phân bình thường (giao tử 2n của cây tứ bội, giao tử n của cây lưỡng bội). Tỉ lệ kiểu hình ở đời con (tam bội) là:",
    "options": [
      "35 trội : 1 lặn",
      "11 trội : 1 lặn",
      "1 trội : 1 lặn",
      "5 trội : 1 lặn"
    ],
    "correctIndex": 3,
    "hint": "Kiểu hình lặn là aaa, được tạo từ giao tử aa của cây 4n và giao tử a của cây 2n.",
    "explanation": "AAaa cho giao tử 1/6 AA : 4/6 Aa : 1/6 aa; cây aa cho giao tử a. Đời con: 1/6 AAa : 4/6 Aaa : 1/6 aaa. Kiểu hình lặn aaa = 1/6, kiểu hình trội = 5/6, tức 5 trội : 1 lặn. Phương án 11 : 1 và 35 : 1 là kết quả của các phép lai tứ bội × tứ bội. Phương án 1 : 1 sai vì chỉ đúng với phép lai phân tích lưỡng bội Aa × aa."
  },
  {
    "id": "B12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương pháp nghiên cứu di truyền độc đáo của Mendel là gì?",
    "options": [
      "Phương pháp phân tích các thế hệ lai",
      "Phương pháp lai tế bào xôma",
      "Phương pháp nghiên cứu trẻ đồng sinh",
      "Phương pháp nghiên cứu phả hệ"
    ],
    "correctIndex": 0,
    "hint": "Mendel tạo dòng thuần chủng, lai, theo dõi từng cặp tính trạng qua các thế hệ và phân tích bằng thống kê.",
    "explanation": "Mendel dùng phương pháp phân tích các thế hệ lai gồm: tạo dòng thuần chủng về từng tính trạng; lai các dòng thuần chủng khác nhau; theo dõi sự biểu hiện từng tính trạng ở F1, F2, F3; dùng toán xác suất thống kê xử lí kết quả; đưa ra giả thuyết và kiểm chứng bằng lai phân tích. Nghiên cứu phả hệ, trẻ đồng sinh dùng ở người, còn lai tế bào xôma là kĩ thuật hiện đại không phải của Mendel."
  },
  {
    "id": "B12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nội dung của quy luật phân li của Mendel là:",
    "options": [
      "Tính trạng do gene trong tế bào chất quy định di truyền theo dòng mẹ",
      "Các gene nằm trên cùng một NST thường di truyền cùng nhau",
      "Mỗi tính trạng do một cặp allele quy định, các allele của bố mẹ phân li đồng đều về các giao tử, mỗi giao tử chỉ chứa một allele của cặp",
      "Các cặp allele phân li độc lập với nhau trong quá trình hình thành giao tử"
    ],
    "correctIndex": 2,
    "hint": "Quy luật phân li chỉ xét sự phân li của một cặp allele.",
    "explanation": "Theo quy luật phân li, mỗi tính trạng do một cặp allele quy định; khi giảm phân hai allele của cặp phân li đồng đều về các giao tử nên mỗi giao tử chỉ mang một allele. Nội dung 'các cặp allele phân li độc lập' là quy luật phân li độc lập, 'gene cùng NST di truyền cùng nhau' là liên kết gene, còn di truyền theo dòng mẹ liên quan gene ngoài nhân. Cần phân biệt các quy luật dựa vào số cặp tính trạng và vị trí gene."
  },
  {
    "id": "B12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi lai hai cơ thể thuần chủng khác nhau về một cặp tính trạng tương phản (trội hoàn toàn), tỉ lệ kiểu gene và kiểu hình ở F2 lần lượt là:",
    "options": [
      "3 : 1 và 1 : 2 : 1",
      "9 : 3 : 3 : 1 và 1 : 1 : 1 : 1",
      "1 : 1 và 1 : 1",
      "1 : 2 : 1 và 3 : 1"
    ],
    "correctIndex": 3,
    "hint": "F1 dị hợp Aa tự thụ hoặc giao phấn với nhau cho 4 tổ hợp giao tử.",
    "explanation": "F1 có kiểu gene Aa. Khi F1 × F1: Aa × Aa → 1 AA : 2 Aa : 1 aa (tỉ lệ kiểu gene 1 : 2 : 1). Vì A trội hoàn toàn nên AA và Aa cùng kiểu hình trội, kiểu hình là 3 trội : 1 lặn. Phương án đảo thứ tự hai tỉ lệ là nhầm lẫn thường gặp. Tỉ lệ 1 : 1 gặp ở phép lai phân tích, còn 9 : 3 : 3 : 1 gặp khi xét hai cặp tính trạng phân li độc lập."
  },
  {
    "id": "B12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, allele A quy định hoa đỏ trội hoàn toàn so với a quy định hoa trắng. Cho các cây hoa đỏ dị hợp tự thụ phấn. Trong số các cây hoa đỏ ở đời con, tỉ lệ cây dị hợp là:",
    "options": [
      "1/2",
      "2/3",
      "1/3",
      "3/4"
    ],
    "correctIndex": 1,
    "hint": "Aa × Aa → 1 AA : 2 Aa : 1 aa; chỉ xét nhóm kiểu hình đỏ (A-).",
    "explanation": "Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa. Cây hoa đỏ (A-) gồm AA và Aa với tỉ lệ 1/4 + 2/4 = 3/4. Tỉ lệ dị hợp trong số cây hoa đỏ = (2/4)/(3/4) = 2/3. Phương án 1/2 là tỉ lệ Aa trong toàn bộ đời con (không xét điều kiện). Phương án 3/4 là tỉ lệ cây hoa đỏ. Phương án 1/3 là tỉ lệ cây đồng hợp trội AA trong số cây hoa đỏ."
  },
  {
    "id": "B12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cây hoa đỏ (A- ) lai với cây hoa trắng (aa), đời con thu được 50% cây hoa đỏ và 50% cây hoa trắng. Kiểu gene của cây hoa đỏ đem lai là:",
    "options": [
      "AA hoặc Aa tùy trường hợp",
      "Aa",
      "aa",
      "AA"
    ],
    "correctIndex": 1,
    "hint": "Cây hoa trắng aa chỉ cho giao tử a, nên kiểu hình đời con phản ánh giao tử của cây hoa đỏ.",
    "explanation": "Cây hoa trắng aa chỉ cho giao tử a. Đời con có cây hoa trắng (aa) nên cây hoa đỏ phải cho được giao tử a, và có cả hoa đỏ nên cho cả giao tử A: kiểu gene Aa. Tỉ lệ Aa × aa → 1 Aa : 1 aa (1 đỏ : 1 trắng). Nếu cây đỏ là AA thì 100% đời con đỏ. Phương án aa sai vì cây đỏ không thể có kiểu gene aa. Phương án cuối sai vì kết quả đã xác định được duy nhất kiểu gene Aa."
  },
  {
    "id": "B12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở hoa phấn, allele A quy định hoa đỏ, a quy định hoa trắng, kiểu gene Aa cho hoa hồng (trội không hoàn toàn). Cho cây hoa hồng lai với cây hoa trắng, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "3 hoa đỏ : 1 hoa trắng",
      "1 hoa hồng : 1 hoa trắng",
      "1 hoa đỏ : 2 hoa hồng : 1 hoa trắng",
      "100% hoa hồng"
    ],
    "correctIndex": 1,
    "hint": "Viết sơ đồ lai Aa × aa và đọc kiểu hình tương ứng với từng kiểu gene.",
    "explanation": "Aa (hồng) × aa (trắng) cho đời con 1 Aa : 1 aa, kiểu hình 1 hoa hồng : 1 hoa trắng (kiểu hình phản ánh đúng kiểu gene nên tỉ lệ kiểu hình bằng tỉ lệ kiểu gene). Tỉ lệ 1 đỏ : 2 hồng : 1 trắng xuất hiện khi lai Aa × Aa. Tỉ lệ 3 : 1 chỉ đúng khi trội hoàn toàn. Kết quả 100% hồng ứng với phép lai AA × aa."
  },
  {
    "id": "B12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho Aa × Aa (A trội hoàn toàn). Xác suất để 3 cá thể con được sinh ra đều có kiểu hình trội là:",
    "options": [
      "3/4",
      "9/16",
      "1/64",
      "27/64"
    ],
    "correctIndex": 3,
    "hint": "Xác suất một con có kiểu hình trội là 3/4; các lần sinh độc lập nhau.",
    "explanation": "Aa × Aa cho đời con kiểu hình trội với xác suất 3/4. Ba lần sinh là biến cố độc lập nên xác suất cả 3 con đều trội = (3/4)³ = 27/64. Phương án 9/16 là xác suất 2 con trội. Phương án 3/4 chỉ cho một con. Phương án 1/64 là xác suất cả 3 con đều lặn (1/4)³."
  },
  {
    "id": "B12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, hoa đỏ (A) trội hoàn toàn so với hoa trắng (a). Ở F2 thu được 3 đỏ : 1 trắng. Lấy tất cả các cây hoa đỏ F2 cho tự thụ phấn. Tỉ lệ cây hoa trắng ở đời sau là:",
    "options": [
      "1/6",
      "1/9",
      "1/4",
      "1/3"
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
    "topic": "Quy luật phân li của Mendel",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, hoa đỏ (A) trội hoàn toàn so với hoa trắng (a). Lấy tất cả các cây hoa đỏ ở F2 (từ F1 Aa tự thụ) cho giao phấn ngẫu nhiên với nhau. Tỉ lệ cây hoa trắng ở đời sau là:",
    "options": [
      "1/4",
      "1/6",
      "1/9",
      "4/9"
    ],
    "correctIndex": 2,
    "hint": "Tính tần số giao tử a của quần thể cây hoa đỏ F2 (1/3 AA : 2/3 Aa), rồi bình phương.",
    "explanation": "Cây hoa đỏ F2: 1/3 AA : 2/3 Aa. Tần số giao tử a = 2/3 × 1/2 = 1/3, giao tử A = 2/3. Giao phấn ngẫu nhiên: tỉ lệ aa = (1/3)² = 1/9. Phương án 1/6 là kết quả của tự thụ phấn. Phương án 1/4 là tỉ lệ aa của Aa × Aa. Phương án 4/9 là tỉ lệ kiểu gene Aa (2 × 2/3 × 1/3 = 4/9) chứ không phải aa."
  },
  {
    "id": "B12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li của Mendel",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh bạch tạng ở người do allele lặn nằm trên NST thường quy định. Một cặp vợ chồng bình thường đều có kiểu gene dị hợp. Xác suất để họ sinh hai người con, trong đó một người bình thường và một người bị bạch tạng (không phân biệt thứ tự) là:",
    "options": [
      "3/8",
      "3/16",
      "9/16",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Xác suất con bình thường là 3/4, con bạch tạng là 1/4; có hai thứ tự sinh khác nhau.",
    "explanation": "Aa × Aa cho con bình thường (A-) với xác suất 3/4 và con bạch tạng (aa) với xác suất 1/4. Hai con gồm một người bình thường và một người bạch tạng có hai thứ tự sinh (bình thường trước hoặc sau), nên xác suất = 2 × (3/4) × (1/4) = 6/16 = 3/8. Phương án 3/16 chỉ tính một thứ tự sinh. Phương án 9/16 là xác suất hai con đều bình thường. Phương án 1/4 là xác suất con đầu bạch tạng."
  },
  {
    "id": "B12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện nghiệm đúng của quy luật phân li độc lập của Mendel là:",
    "options": [
      "Các cặp gene nằm trên NST giới tính",
      "Các gene quy định các tính trạng nằm trên cùng một cặp NST",
      "Mỗi gene quy định một tính trạng, các cặp gene nằm trên các cặp NST tương đồng khác nhau",
      "Mỗi tính trạng do nhiều gene tương tác quy định"
    ],
    "correctIndex": 2,
    "hint": "Các cặp gene phân li độc lập chỉ khi chúng không cùng nằm trên một NST.",
    "explanation": "Quy luật phân li độc lập nghiệm đúng khi mỗi gene quy định một tính trạng và các cặp gene nằm trên các cặp NST tương đồng khác nhau, nên sự phân li của cặp NST này không phụ thuộc vào cặp NST kia. Gene cùng nằm trên một NST sẽ di truyền liên kết, còn tính trạng do nhiều gene tương tác là tương tác gene. Gene trên NST giới tính tuân theo quy luật di truyền liên kết giới tính."
  },
  {
    "id": "B12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "easy",
    "question": "Phép lai AaBb × AaBb (các gene phân li độc lập) cho đời con có bao nhiêu loại kiểu gene?",
    "options": [
      "4",
      "6",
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
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "easy",
    "question": "Một cơ thể có kiểu gene AaBbDd (các gene phân li độc lập, giảm phân bình thường) cho tối đa bao nhiêu loại giao tử?",
    "options": [
      "6",
      "4",
      "8",
      "16"
    ],
    "correctIndex": 2,
    "hint": "Mỗi cặp dị hợp cho 2 loại giao tử, nhân số loại giao tử của các cặp.",
    "explanation": "Mỗi cặp gene dị hợp cho 2 loại giao tử (A, a; B, b; D, d). Với 3 cặp dị hợp phân li độc lập, số loại giao tử = 2³ = 8 (ABD, ABd, AbD, Abd, aBD, aBd, abD, abd). Phương án 6 do cộng 2 + 2 + 2. Phương án 4 là số loại giao tử của hai cặp dị hợp. Phương án 16 là 2⁴, tức số loại giao tử khi có 4 cặp dị hợp."
  },
  {
    "id": "B12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phép lai AaBbDd × AaBbDd (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể mang kiểu hình trội về cả 3 tính trạng (A-B-D-) ở đời con là:",
    "options": [
      "9/64",
      "27/64",
      "1/64",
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
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phép lai AaBbDd × AabbDd (các gene phân li độc lập). Tỉ lệ kiểu gene AaBbDd ở đời con là:",
    "options": [
      "1/4",
      "3/8",
      "1/8",
      "1/16"
    ],
    "correctIndex": 2,
    "hint": "Xét từng cặp: Aa × Aa → Aa; Bb × bb → Bb; Dd × Dd → Dd; rồi nhân xác suất.",
    "explanation": "Aa × Aa cho Aa với xác suất 1/2. Bb × bb cho Bb với xác suất 1/2. Dd × Dd cho Dd với xác suất 1/2. Do phân li độc lập, tỉ lệ AaBbDd = 1/2 × 1/2 × 1/2 = 1/8. Phương án 1/16 sai do nhầm tỉ lệ Bb. Phương án 1/4 là tích của hai cặp. Phương án 3/8 là tỉ lệ nhóm có hai cặp dị hợp, không phải một kiểu gene cụ thể."
  },
  {
    "id": "B12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Phép lai AaBbDd × AaBbDd (phân li độc lập) cho đời con có bao nhiêu loại kiểu gene?",
    "options": [
      "27",
      "64",
      "8",
      "18"
    ],
    "correctIndex": 0,
    "hint": "Mỗi cặp Aa × Aa cho 3 kiểu gene; có 3 cặp.",
    "explanation": "Mỗi cặp gene dị hợp × dị hợp cho 3 loại kiểu gene (đồng hợp trội, dị hợp, đồng hợp lặn). Với 3 cặp phân li độc lập, số kiểu gene = 3³ = 27. Phương án 8 là số loại kiểu hình (2³) và cũng là số loại giao tử. Phương án 64 là số tổ hợp giao tử (8 × 8). Phương án 18 do tính 3 × 3 × 2 nhầm cặp thứ ba."
  },
  {
    "id": "B12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở đậu Hà Lan, hạt vàng (A) trội so với hạt xanh (a), hạt trơn (B) trội so với hạt nhăn (b); hai cặp gene phân li độc lập. Cho cây hạt vàng, trơn dị hợp hai cặp gene lai phân tích. Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 vàng trơn : 1 vàng nhăn : 1 xanh trơn : 1 xanh nhăn",
      "9 : 3 : 3 : 1",
      "1 vàng trơn : 1 xanh nhăn",
      "3 vàng trơn : 1 xanh nhăn"
    ],
    "correctIndex": 0,
    "hint": "Cây lặn aabb chỉ cho một loại giao tử ab nên kiểu hình đời con phản ánh bốn loại giao tử của cây AaBb.",
    "explanation": "Cây AaBb cho 4 loại giao tử AB, Ab, aB, ab với tỉ lệ bằng nhau, cây lặn aabb chỉ cho giao tử ab. Đời con: 1 AaBb (vàng trơn) : 1 Aabb (vàng nhăn) : 1 aaBb (xanh trơn) : 1 aabb (xanh nhăn). Tỉ lệ 9 : 3 : 3 : 1 là kết quả của AaBb × AaBb. Phương án 3 : 1 xuất hiện khi chỉ xét một cặp tính trạng. Phương án 1 : 1 chỉ có hai kiểu hình sẽ xuất hiện khi liên kết gene hoàn toàn."
  },
  {
    "id": "B12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở đậu Hà Lan, A hạt vàng trội so với a hạt xanh, B hạt trơn trội so với b hạt nhăn; các gene phân li độc lập. Lấy tất cả các cây hạt vàng, trơn ở F2 (của phép lai AABB × aabb) cho tự thụ phấn. Tỉ lệ hạt xanh, nhăn ở đời sau là:",
    "options": [
      "1/16",
      "1/36",
      "1/4",
      "1/9"
    ],
    "correctIndex": 1,
    "hint": "Cây vàng trơn F2 gồm AABB (1/9), AaBB (2/9), AABb (2/9), AaBb (4/9); chỉ AaBb tự thụ tạo được aabb.",
    "explanation": "Cây A-B- ở F2 chiếm 9/16 và trong số đó AaBb chiếm 4/9 (AABB 1/9, AaBB 2/9, AABb 2/9). Chỉ AaBb tự thụ mới cho cây aabb với xác suất 1/16. Vậy tỉ lệ hạt xanh, nhăn ở đời sau = 4/9 × 1/16 = 1/36. Phương án 1/16 sai vì coi tất cả cây vàng trơn đều là AaBb. Phương án 1/9 là tỉ lệ cây thuần chủng AABB trong số cây vàng trơn. Phương án 1/4 là tỉ lệ sai không dựa vào số liệu."
  },
  {
    "id": "B12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai AaBbDd × AaBbdd (các gene phân li độc lập, trội hoàn toàn). Tỉ lệ cá thể có kiểu hình hai tính trạng trội và một tính trạng lặn ở đời con là:",
    "options": [
      "15/32",
      "9/32",
      "27/64",
      "3/8"
    ],
    "correctIndex": 0,
    "hint": "Có ba trường hợp: A-B-dd, A-bbD-, aaB-D-; tính từng trường hợp rồi cộng.",
    "explanation": "Xác suất trội/lặn từng cặp: Aa × Aa: A- = 3/4, aa = 1/4; Bb × Bb: B- = 3/4, bb = 1/4; Dd × dd: D- = 1/2, dd = 1/2. Hai trội một lặn gồm: A-B-dd = 3/4 × 3/4 × 1/2 = 9/32; A-bbD- = 3/4 × 1/4 × 1/2 = 3/32; aaB-D- = 1/4 × 3/4 × 1/2 = 3/32. Tổng = 9/32 + 3/32 + 3/32 = 15/32. Phương án 9/32 chỉ là một trường hợp. Phương án 27/64 là tỉ lệ A-B-D- của AaBbDd × AaBbDd. Phương án 3/8 = 12/32 do bỏ sót một phần."
  },
  {
    "id": "B12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phân li độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây AaBbDd tự thụ phấn (các gene phân li độc lập). Ở đời con, tỉ lệ cá thể dị hợp về đúng hai cặp gene là:",
    "options": [
      "1/8",
      "3/8",
      "3/4",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Mỗi cặp dị hợp với xác suất 1/2 và đồng hợp với xác suất 1/2; chọn 2 trong 3 cặp để dị hợp.",
    "explanation": "Với mỗi cặp, Aa × Aa cho Aa với xác suất 1/2 và đồng hợp (AA hoặc aa) với xác suất 1/2. Chọn 2 trong 3 cặp dị hợp có C(3,2) = 3 cách. Tỉ lệ = 3 × (1/2)² × (1/2) = 3/8. Phương án 1/8 là tỉ lệ dị hợp cả ba cặp hoặc đồng hợp cả ba cặp. Phương án 1/4 và 3/4 không khớp với cách tính tổ hợp bội ba."
  },
  {
    "id": "B12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở đậu thơm, màu hoa đỏ xuất hiện khi có mặt đồng thời hai gene trội A và B, các kiểu gene còn lại cho hoa trắng. Đây là hiện tượng nào?",
    "options": [
      "Tương tác bổ sung giữa các gene không allele",
      "Gene đa hiệu",
      "Trội không hoàn toàn",
      "Tương tác cộng gộp"
    ],
    "correctIndex": 0,
    "hint": "Hai gene trội cần phối hợp với nhau mới tạo ra kiểu hình mới.",
    "explanation": "Khi hai gene không allele phối hợp với nhau quy định một kiểu hình mới (hoa đỏ cần có cả A và B) là tương tác bổ sung, cho tỉ lệ kiểu hình 9 : 7 ở F2. Tương tác cộng gộp là các gene đóng góp hiệu ứng cộng dồn vào tính trạng số lượng. Gene đa hiệu là một gene chi phối nhiều tính trạng. Trội không hoàn toàn liên quan đến một cặp allele."
  },
  {
    "id": "B12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng một gene quy định nhiều tính trạng khác nhau được gọi là:",
    "options": [
      "Tương tác cộng gộp",
      "Liên kết gene",
      "Gene đa hiệu",
      "Tương tác bổ sung"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: một đột biến ở gene quy định hemoglobin ở người gây ra nhiều biểu hiện bệnh khác nhau.",
    "explanation": "Gene đa hiệu là hiện tượng một gene ảnh hưởng đến nhiều tính trạng. Ví dụ, đột biến gene HbA thành HbS gây bệnh hồng cầu hình liềm, kéo theo thiếu máu, tổn thương tim, thận, lách,... Tương tác bổ sung và cộng gộp là nhiều gene cùng chi phối một tính trạng. Liên kết gene là các gene cùng nằm trên một NST di truyền cùng nhau."
  },
  {
    "id": "B12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tương tác cộng gộp thường chi phối loại tính trạng nào sau đây?",
    "options": [
      "Các tính trạng chất lượng như nhóm máu",
      "Các tính trạng số lượng như chiều cao cây, sản lượng sữa",
      "Các tính trạng liên kết với giới tính",
      "Các tính trạng do gene trong tế bào chất"
    ],
    "correctIndex": 1,
    "hint": "Hiệu ứng của các allele trội cộng dồn lại, tạo ra nhiều mức biểu hiện liên tục.",
    "explanation": "Trong tương tác cộng gộp, mỗi allele trội (của các gene không allele) đóng góp một lượng như nhau vào tính trạng, nên kiểu hình phụ thuộc số allele trội. Cách di truyền này chi phối các tính trạng số lượng như chiều cao cây, sản lượng sữa, khối lượng hạt, màu da ở người. Nhóm máu là tính trạng chất lượng, gene ngoài nhân và liên kết giới tính có quy luật di truyền riêng."
  },
  {
    "id": "B12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, màu hoa do hai cặp gene phân li độc lập tương tác bổ sung: A-B- cho hoa đỏ, các kiểu gene còn lại cho hoa trắng. Cho cây AaBb lai phân tích, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "9 hoa đỏ : 7 hoa trắng",
      "3 hoa đỏ : 1 hoa trắng",
      "1 hoa đỏ : 1 hoa trắng",
      "1 hoa đỏ : 3 hoa trắng"
    ],
    "correctIndex": 3,
    "hint": "Lai phân tích AaBb × aabb cho 4 kiểu gene với tỉ lệ bằng nhau; chỉ AaBb là hoa đỏ.",
    "explanation": "AaBb × aabb cho 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb. Chỉ AaBb có đủ cả A và B nên hoa đỏ (1/4); Aabb, aaBb, aabb đều hoa trắng (3/4). Tỉ lệ 1 đỏ : 3 trắng. Tỉ lệ 9 : 7 là kết quả của AaBb × AaBb. Tỉ lệ 3 : 1 hay 1 : 1 không khớp vì sơ đồ lai phân tích cho tổ hợp 4 loại kiểu gene bằng nhau."
  },
  {
    "id": "B12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bí ngô, gene A át chế sự biểu hiện của gene B và b (kiểu gene A- cho quả trắng); aaB- cho quả vàng; aabb cho quả xanh. Cho AaBb × AaBb, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "9 trắng : 6 vàng : 1 xanh",
      "9 trắng : 3 vàng : 4 xanh",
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
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bí, hình dạng quả do hai gene không allele tương tác: A-B- quả dẹt; A-bb và aaB- quả tròn; aabb quả dài. Cho cây AaBb tự thụ phấn, tỉ lệ cây có quả tròn ở đời con là:",
    "options": [
      "9/16",
      "1/4",
      "3/8",
      "1/16"
    ],
    "correctIndex": 2,
    "hint": "Quả tròn gồm hai nhóm kiểu gene A-bb và aaB-, mỗi nhóm chiếm 3/16.",
    "explanation": "AaBb tự thụ cho 9 A-B- (dẹt) : 3 A-bb : 3 aaB- : 1 aabb. Quả tròn gồm A-bb và aaB- nên chiếm 3/16 + 3/16 = 6/16 = 3/8. Tỉ lệ kiểu hình 9 dẹt : 6 tròn : 1 dài. Phương án 9/16 là tỉ lệ quả dẹt. Phương án 1/16 là tỉ lệ quả dài. Phương án 1/4 là tỉ lệ sai không khớp với các nhóm kiểu gene."
  },
  {
    "id": "B12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một loài, màu hạt do hai cặp gene cộng gộp: chỉ cần có ít nhất một allele trội (A hoặc B) thì hạt đỏ, kiểu gene aabb hạt trắng (F2 phân li 15 đỏ : 1 trắng). Cho F1 AaBb lai phân tích, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 hạt đỏ : 1 hạt trắng",
      "3 hạt đỏ : 1 hạt trắng",
      "1 hạt đỏ : 3 hạt trắng",
      "15 hạt đỏ : 1 hạt trắng"
    ],
    "correctIndex": 1,
    "hint": "Lai phân tích cho 4 loại kiểu gene với tỉ lệ bằng nhau; chỉ aabb là hạt trắng.",
    "explanation": "AaBb × aabb cho 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb. Ba kiểu gene đầu có ít nhất một allele trội nên hạt đỏ (3/4); chỉ aabb hạt trắng (1/4). Tỉ lệ 3 đỏ : 1 trắng. Tỉ lệ 1 : 3 là của tương tác bổ sung 9 : 7 khi lai phân tích. Tỉ lệ 15 : 1 là kết quả của F1 × F1, không phải lai phân tích."
  },
  {
    "id": "B12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài, chiều cao cây do hai cặp gene phân li độc lập tương tác cộng gộp; mỗi allele trội làm cây cao thêm 5 cm, cây aabb cao 100 cm. Cho AaBb × AaBb, tỉ lệ cây cao 110 cm ở đời con là:",
    "options": [
      "3/8",
      "1/2",
      "1/16",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Cây cao 110 cm có 2 allele trội; đếm số kiểu gene có đúng 2 allele trội.",
    "explanation": "Cây cao 110 cm = 100 + 2 × 5 nên có 2 allele trội. Các kiểu gene có đúng 2 allele trội: AAbb (1/16), aaBB (1/16), AaBb (4/16). Tổng = 6/16 = 3/8. Phân bố chiều cao ở F2: 100 cm (1/16), 105 cm (4/16), 110 cm (6/16), 115 cm (4/16), 120 cm (1/16). Phương án 1/4 là tỉ lệ cây 105 cm hoặc 115 cm, 1/16 là tỉ lệ cây cao nhất (AABB) hoặc thấp nhất, 1/2 không khớp."
  },
  {
    "id": "B12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tương tác gene & gene đa hiệu",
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
    "topic": "Tương tác gene & gene đa hiệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung (A-B- đỏ; các kiểu gene còn lại trắng). F1 AaBb tự thụ cho F2. Lấy ngẫu nhiên một cây hoa đỏ F2 cho tự thụ phấn. Xác suất để toàn bộ đời con đều hoa đỏ là:",
    "options": [
      "1/9",
      "1/16",
      "1/3",
      "4/9"
    ],
    "correctIndex": 0,
    "hint": "Đời con toàn hoa đỏ chỉ khi cây đỏ F2 có kiểu gene AABB; tìm tỉ lệ AABB trong số cây A-B-.",
    "explanation": "Cây hoa đỏ F2 gồm 9 kiểu tổ hợp: AABB (1), AaBB (2), AABb (2), AaBb (4). Cây tự thụ cho toàn hoa đỏ khi đồng hợp trội cả hai cặp (AABB) - các cây còn lại tự thụ đều tạo ra một phần cây hoa trắng. Xác suất lấy được AABB = 1/9. Phương án 1/16 là tỉ lệ AABB trong tổng F2, không phải trong số cây hoa đỏ. Phương án 1/3 là tỉ lệ cây đồng hợp một cặp, phương án 4/9 là tỉ lệ AaBb."
  },
  {
    "id": "B12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở một loài có bộ NST lưỡng bội 2n = 8, số nhóm gene liên kết tối đa là:",
    "options": [
      "8",
      "16",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Số nhóm gene liên kết bằng số NST trong bộ đơn bội (n) đối với loài không phân biệt giới tính.",
    "explanation": "Các gene nằm trên cùng một NST tạo thành một nhóm gene liên kết, nên số nhóm gene liên kết bằng số cặp NST tương đồng, tức bộ NST đơn bội n. Với 2n = 8 thì n = 4, có 4 nhóm gene liên kết. Phương án 8 là số NST lưỡng bội. Phương án 2 và 16 không ứng với số cặp NST. Ở loài có NST giới tính XY thì số nhóm liên kết là n + 1 (vì X và Y chứa các gene khác nhau)."
  },
  {
    "id": "B12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng liên kết gene hoàn toàn có ý nghĩa nào sau đây?",
    "options": [
      "Hạn chế biến dị tổ hợp, duy trì sự ổn định của nhóm tính trạng tốt",
      "Làm tăng tần số đột biến gene",
      "Làm tăng số biến dị tổ hợp",
      "Làm giảm số lượng nhiễm sắc thể"
    ],
    "correctIndex": 0,
    "hint": "Các gene cùng nằm trên một NST di truyền cùng nhau nên không tổ hợp lại độc lập.",
    "explanation": "Khi các gene liên kết hoàn toàn trên cùng một NST, chúng luôn đi cùng nhau qua các thế hệ nên hạn chế sự xuất hiện biến dị tổ hợp và duy trì sự ổn định của loài. Nhờ đó người ta có thể chọn được những nhóm tính trạng tốt di truyền cùng nhau. Biến dị tổ hợp tăng lên khi có phân li độc lập hoặc hoán vị gene. Liên kết gene không làm tăng đột biến cũng không thay đổi số lượng NST."
  },
  {
    "id": "B12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở ruồi giấm, liên kết gene hoàn toàn (không có hoán vị gene) xảy ra ở giới nào?",
    "options": [
      "Không xảy ra ở giới nào",
      "Cả ruồi đực và ruồi cái",
      "Ruồi đực",
      "Ruồi cái"
    ],
    "correctIndex": 2,
    "hint": "Morgan phát hiện hoán vị gene khi lai phân tích ruồi cái F1.",
    "explanation": "Ở ruồi giấm, hoán vị gene chỉ xảy ra ở giới cái nên ruồi đực chỉ cho giao tử liên kết (liên kết hoàn toàn). Do đó khi lai phân tích ruồi đực F1 dị hợp hai cặp gene liên kết đều chỉ thu được hai kiểu hình với tỉ lệ 1 : 1. Ở tằm dâu thì ngược lại, hoán vị chỉ xảy ra ở giới đực. Các phương án khác không phù hợp với kết quả thí nghiệm của Morgan."
  },
  {
    "id": "B12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, A thân xám trội hoàn toàn so với a thân đen; B cánh dài trội hoàn toàn so với b cánh cụt; hai gene liên kết hoàn toàn. Cho ruồi AB/ab × AB/ab, tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 xám, dài : 1 đen, cụt",
      "1 xám, cụt : 2 xám, dài : 1 đen, dài",
      "3 xám, dài : 1 đen, cụt",
      "9 xám, dài : 3 xám, cụt : 3 đen, dài : 1 đen, cụt"
    ],
    "correctIndex": 2,
    "hint": "Mỗi bên bố mẹ chỉ cho 2 loại giao tử liên kết AB và ab với tỉ lệ bằng nhau.",
    "explanation": "AB/ab cho 2 loại giao tử AB và ab (1 : 1). Đời con: 1 AB/AB : 2 AB/ab : 1 ab/ab, kiểu hình 3 xám, dài : 1 đen, cụt. Phương án 1 : 1 là kết quả lai phân tích AB/ab × ab/ab. Phương án 9 : 3 : 3 : 1 chỉ xuất hiện khi hai gene phân li độc lập. Phương án 1 : 2 : 1 xuất hiện ở phép lai Ab/aB × Ab/aB liên kết hoàn toàn."
  },
  {
    "id": "B12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cây dị hợp chéo Ab/aB tự thụ phấn (liên kết hoàn toàn; A, B trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "1 : 1 : 1 : 1",
      "9 : 3 : 3 : 1",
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
    "topic": "Liên kết gene hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Lai phân tích cây AB/ab (liên kết hoàn toàn) với cây ab/ab thì đời con có tỉ lệ kiểu hình là:",
    "options": [
      "1 A-bb : 1 aaB-",
      "3 : 1",
      "1 A-B- : 1 aabb",
      "1 : 1 : 1 : 1"
    ],
    "correctIndex": 2,
    "hint": "Cây ab/ab chỉ cho giao tử ab; cây AB/ab cho 2 loại giao tử liên kết.",
    "explanation": "AB/ab cho giao tử AB và ab (1 : 1) khi liên kết hoàn toàn; cây ab/ab cho giao tử ab. Đời con: 1 AB/ab (A-B-) : 1 ab/ab (aabb). Nếu phân li độc lập mới có tỉ lệ 1 : 1 : 1 : 1. Phương án 3 : 1 thuộc phép lai giữa hai cơ thể dị hợp. Phương án 1 A-bb : 1 aaB- không thể xảy ra vì cần giao tử hoán vị Ab và aB."
  },
  {
    "id": "B12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể AB/ab Dd (hai gene A, B liên kết hoàn toàn trên một NST; gene D nằm trên NST khác) giảm phân bình thường cho tối đa bao nhiêu loại giao tử?",
    "options": [
      "4",
      "6",
      "8",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Hai gene liên kết hoàn toàn tính như một gene dị hợp cho 2 loại giao tử; nhân với số loại giao tử của cặp Dd.",
    "explanation": "Cặp AB/ab liên kết hoàn toàn cho 2 loại giao tử (AB, ab). Cặp Dd cho 2 loại giao tử (D, d). Do hai nhóm phân li độc lập nên số loại giao tử = 2 × 2 = 4: ABD, ABd, abD, abd. Phương án 8 sai vì coi A, B phân li độc lập. Phương án 2 bỏ qua cặp Dd. Phương án 6 do cộng thay vì nhân."
  },
  {
    "id": "B12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai AB/ab Dd × AB/ab Dd (hai gene A, B liên kết hoàn toàn; D phân li độc lập; trội hoàn toàn). Tỉ lệ kiểu hình A-B-dd ở đời con là:",
    "options": [
      "3/16",
      "3/8",
      "9/16",
      "1/16"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng tỉ lệ A-B- (từ AB/ab × AB/ab) và tỉ lệ dd (từ Dd × Dd), rồi nhân.",
    "explanation": "AB/ab × AB/ab liên kết hoàn toàn cho 3/4 A-B- : 1/4 aabb. Dd × Dd cho 1/4 dd và 3/4 D-. Tỉ lệ A-B-dd = 3/4 × 1/4 = 3/16. Phương án 9/16 là tỉ lệ A-B-D- (3/4 × 3/4). Phương án 1/16 là tỉ lệ aabbdd. Phương án 3/8 là tổng hai kiểu hình A-B-dd và aabbD- (3/16 + 3/16), không đúng với yêu cầu."
  },
  {
    "id": "B12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phép lai Ab/aB × AB/ab (liên kết hoàn toàn ở cả hai bên; A, B trội hoàn toàn). Tỉ lệ kiểu hình ở đời con là:",
    "options": [
      "3 A-B- : 1 aabb",
      "2 A-B- : 1 A-bb : 1 aaB-",
      "1 A-bb : 2 A-B- : 1 aabb",
      "1 A-B- : 1 aabb"
    ],
    "correctIndex": 1,
    "hint": "Ab/aB cho giao tử Ab, aB; AB/ab cho giao tử AB, ab; tổ hợp 4 loại kiểu gene mỗi loại 1/4.",
    "explanation": "Ab/aB cho giao tử Ab, aB (1/2 mỗi loại); AB/ab cho giao tử AB, ab (1/2 mỗi loại). Tổ hợp: AB/Ab (A-B-), AB/aB (A-B-), Ab/ab (A-bb), aB/ab (aaB-), mỗi loại 1/4. Do đó 2 A-B- : 1 A-bb : 1 aaB-. Không có kiểu hình aabb vì không có giao tử ab × ab (Ab/aB không cho ab). Các phương án khác chứa aabb hoặc tỉ lệ sai."
  },
  {
    "id": "B12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Liên kết gene hoàn toàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Gene A có 2 allele (A, a), gene B có 2 allele (B, b) cùng nằm trên một cặp NST thường. Số kiểu gene tối đa trong quần thể về hai gene này là:",
    "options": [
      "16",
      "10",
      "4",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Có 4 loại NST khác nhau (AB, Ab, aB, ab); số kiểu gene là số cách chọn 2 NST (có lặp) từ 4 loại.",
    "explanation": "Hai gene liên kết trên một cặp NST tạo ra 4 loại NST (AB, Ab, aB, ab). Số kiểu gene = số tổ hợp của 2 NST chọn từ 4 loại có lặp: 4 × (4 + 1)/2 = 10 (4 kiểu đồng hợp và 6 kiểu dị hợp). Phương án 9 là số kiểu gene khi hai gene phân li độc lập (3 × 3) hoặc bỏ sót kiểu dị hợp chéo/đều. Phương án 16 là số tổ hợp có xét thứ tự, phương án 4 là số loại giao tử."
  },
  {
    "id": "B12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoán vị gene xảy ra do hiện tượng nào trong giảm phân?",
    "options": [
      "Sự phân li độc lập của các cặp NST ở kì sau giảm phân I",
      "Sự không phân li của cặp NST tương đồng ở giảm phân I",
      "Trao đổi chéo giữa hai chromatid chị em của cùng một NST ở kì đầu giảm phân II",
      "Trao đổi chéo giữa các chromatid không phải chị em của cặp NST tương đồng ở kì đầu giảm phân I"
    ],
    "correctIndex": 3,
    "hint": "Trao đổi chéo xảy ra khi các NST kép tương đồng tiếp hợp với nhau.",
    "explanation": "Ở kì đầu giảm phân I, các NST kép tương đồng bắt cặp (tiếp hợp) và có thể trao đổi các đoạn tương ứng giữa các chromatid không chị em, làm các allele đổi vị trí và tạo giao tử mang tổ hợp gene mới (giao tử hoán vị). Trao đổi giữa các chromatid chị em không tạo tổ hợp mới vì chúng giống nhau. Không phân li gây đột biến lệch bội, còn phân li độc lập là cơ chế của quy luật Mendel."
  },
  {
    "id": "B12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát biểu nào về tần số hoán vị gene là đúng?",
    "options": [
      "Luôn bằng 50% với mọi cặp gene trên cùng NST",
      "Không vượt quá 50%, và các gene nằm càng xa nhau thì tần số hoán vị càng lớn",
      "Luôn lớn hơn 50% khi các gene nằm gần nhau",
      "Không phụ thuộc khoảng cách giữa các gene"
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
    "topic": "Hoán vị gene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai gene cách nhau 18 cM trên một NST. Tần số hoán vị gene giữa hai gene này xấp xỉ là:",
    "options": [
      "36%",
      "9%",
      "18%",
      "82%"
    ],
    "correctIndex": 2,
    "hint": "Đơn vị bản đồ di truyền: 1 cM tương ứng 1% tần số hoán vị.",
    "explanation": "Một đơn vị bản đồ (1 centiMorgan, cM) ứng với 1% tần số hoán vị gene. Vậy khoảng cách 18 cM tương ứng tần số hoán vị 18%. Phương án 9% là một nửa (số này hay nhầm với tần số mỗi loại giao tử hoán vị Ab hoặc aB). Phương án 36% là gấp đôi, còn 82% là tỉ lệ giao tử liên kết (100% − 18%)."
  },
  {
    "id": "B12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gene AB/ab giảm phân với tần số hoán vị gene 20%. Tỉ lệ giao tử Ab là:",
    "options": [
      "10%",
      "5%",
      "40%",
      "20%"
    ],
    "correctIndex": 0,
    "hint": "Giao tử hoán vị gồm hai loại bằng nhau (Ab và aB), tổng bằng tần số hoán vị f.",
    "explanation": "Tần số hoán vị f = 20% là tổng tỉ lệ các giao tử hoán vị (Ab + aB). Hai loại này bằng nhau nên mỗi loại = f/2 = 10%. Các giao tử liên kết AB và ab chiếm 80%, mỗi loại 40%. Phương án 20% là tổng giao tử hoán vị. Phương án 40% là tỉ lệ giao tử liên kết AB hoặc ab. Phương án 5% do chia f cho 4 sai."
  },
  {
    "id": "B12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gene Ab/aB giảm phân với tần số hoán vị gene 30%. Tỉ lệ giao tử ab là:",
    "options": [
      "15%",
      "30%",
      "35%",
      "70%"
    ],
    "correctIndex": 0,
    "hint": "Với dị hợp chéo, AB và ab là giao tử hoán vị; Ab và aB là giao tử liên kết.",
    "explanation": "Ab/aB là dị hợp chéo nên các giao tử liên kết là Ab và aB (mỗi loại (1 − f)/2 = 35%), các giao tử hoán vị là AB và ab (mỗi loại f/2 = 15%). Vậy giao tử ab = 15%. Phương án 35% là tỉ lệ giao tử liên kết Ab hoặc aB. Phương án 30% là tổng giao tử hoán vị (AB + ab). Phương án 70% là tổng giao tử liên kết (Ab + aB)."
  },
  {
    "id": "B12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Lai phân tích ruồi giấm cái AB/ab có tần số hoán vị gene 18% với ruồi đực ab/ab. Tỉ lệ kiểu hình aabb (đen, cụt) ở đời con là:",
    "options": [
      "18%",
      "41%",
      "9%",
      "82%"
    ],
    "correctIndex": 1,
    "hint": "Kiểu hình aabb xuất hiện từ giao tử ab của cái (giao tử liên kết) kết hợp với ab của đực.",
    "explanation": "Ruồi cái AB/ab cho giao tử liên kết AB = ab = (1 − 0,18)/2 = 41% và giao tử hoán vị Ab = aB = 9%. Ruồi đực ab/ab chỉ cho giao tử ab nên kiểu hình aabb = tỉ lệ giao tử ab của cái = 41%. Tỉ lệ kiểu hình đời con: 41% A-B- : 41% aabb : 9% A-bb : 9% aaB-. Phương án 9% là tỉ lệ kiểu hình hoán vị. Phương án 18% là f, phương án 82% là tổng kiểu hình liên kết."
  },
  {
    "id": "B12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, cho ruồi cái AB/ab (f = 20%) lai với ruồi đực AB/ab (hoán vị không xảy ra ở ruồi đực). Tỉ lệ kiểu hình A-B- ở đời con là:",
    "options": [
      "70%",
      "50%",
      "66%",
      "75%"
    ],
    "correctIndex": 0,
    "hint": "Tính tỉ lệ aabb = ab(cái) × ab(đực), rồi A-B- = 50% + aabb.",
    "explanation": "Ruồi cái cho giao tử ab = 40%; ruồi đực chỉ cho giao tử AB và ab (mỗi loại 50%). aabb = 40% × 50% = 20%. Với hai gene dị hợp, tỉ lệ A-B- = 50% + %aabb = 50% + 20% = 70%. Phương án 66% là kết quả khi hoán vị xảy ra ở cả hai giới (0,5 + 0,16). Phương án 75% là tỉ lệ khi không có hoán vị ở cả hai bên theo cách coi như phân li độc lập, phương án 50% sai công thức."
  },
  {
    "id": "B12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lai phân tích ruồi giấm cái F1 thân xám, cánh dài với ruồi đực thân đen, cánh cụt thu được: 965 xám, dài; 944 đen, cụt; 206 xám, cụt; 185 đen, dài. Tần số hoán vị gene là:",
    "options": [
      "41,5%",
      "83%",
      "17%",
      "8,5%"
    ],
    "correctIndex": 2,
    "hint": "Tần số hoán vị = số cá thể có kiểu hình tái tổ hợp / tổng số cá thể thu được.",
    "explanation": "Tổng số cá thể = 965 + 944 + 206 + 185 = 2300. Kiểu hình tái tổ hợp (do hoán vị) là xám, cụt (206) và đen, dài (185): 206 + 185 = 391. Tần số hoán vị f = 391/2300 = 0,17 = 17%. Phương án 41,5% là tỉ lệ mỗi kiểu hình liên kết. Phương án 8,5% là tỉ lệ mỗi kiểu hình hoán vị. Phương án 83% là tổng tỉ lệ kiểu hình liên kết (965 + 944)/2300."
  },
  {
    "id": "B12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây AB/ab tự thụ phấn, tần số hoán vị gene 20% xảy ra như nhau ở cả hai giới. Tỉ lệ kiểu hình A-bb ở đời con là:",
    "options": [
      "25%",
      "4%",
      "16%",
      "9%"
    ],
    "correctIndex": 3,
    "hint": "Tính aabb = (0,4)², sau đó A-bb = 25% − aabb.",
    "explanation": "Giao tử ab = 40% ở cả hai giới nên aabb = 0,4 × 0,4 = 16%. Với hai cặp gene dị hợp: A-B- = 50% + 16% = 66%; A-bb = aaB- = 25% − 16% = 9%. Phương án 16% là tỉ lệ kiểu hình aabb, phương án 25% là hằng số khi không xét aabb, phương án 4% là kết quả sai khi dùng f/2 = 10% để bình phương rồi nhầm với giao tử ab."
  },
  {
    "id": "B12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hoán vị gene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cây dị hợp chéo Ab/aB tự thụ phấn, tần số hoán vị gene 40% xảy ra ở cả hai giới. Tỉ lệ kiểu hình A-B- ở đời con là:",
    "options": [
      "54%",
      "66%",
      "59%",
      "50%"
    ],
    "correctIndex": 0,
    "hint": "Giao tử ab (hoán vị) = f/2; aabb = (f/2)²; A-B- = 50% + aabb.",
    "explanation": "Với Ab/aB, giao tử ab là giao tử hoán vị = f/2 = 20%. aabb = 0,2 × 0,2 = 4%. A-B- = 50% + 4% = 54%. Phương án 66% là kết quả của dị hợp đều AB/ab với f = 20% (aabb = 16%). Phương án 50% quên cộng aabb. Phương án 59% là sai khi dùng aabb = 9% (do lấy giao tử hoán vị bằng 30%)."
  },
  {
    "id": "B12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở chim, cặp NST giới tính của giới đực và giới cái lần lượt là:",
    "options": [
      "Đực ZW, cái ZZ",
      "Đực XX, cái XO",
      "Đực ZZ, cái ZW",
      "Đực XY, cái XX"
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
    "topic": "Di truyền liên kết với giới tính",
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
    "topic": "Di truyền liên kết với giới tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gene nằm trên NST Y (không có allele tương ứng trên X) ở người di truyền theo quy luật nào?",
    "options": [
      "Di truyền thẳng: chỉ truyền từ bố cho tất cả con trai",
      "Di truyền ngẫu nhiên cho cả con trai và con gái",
      "Di truyền chéo từ mẹ sang con trai",
      "Di truyền theo dòng mẹ"
    ],
    "correctIndex": 0,
    "hint": "NST Y chỉ có ở giới đực và chỉ truyền từ bố sang con trai.",
    "explanation": "NST Y chỉ có ở nam giới và luôn truyền từ bố sang tất cả con trai nên gene nằm trên Y (không có allele trên X) biểu hiện ở tất cả nam giới trong dòng họ theo đường thẳng, nữ giới không mang gene này. Ví dụ tật dính ngón tay 2 - 3 hoặc túm lông tai ở người. Di truyền chéo là của gene lặn trên X, theo dòng mẹ là của gene trong tế bào chất."
  },
  {
    "id": "B12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Một người phụ nữ bình thường nhưng mang gene mù màu (XMXm) kết hôn với người đàn ông bình thường (XMY). Xác suất họ sinh con trai bị mù màu là:",
    "options": [
      "3/4",
      "1/4",
      "1/2",
      "1/8"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê các kiểu gene con: XMXM, XMXm, XMY, XmY.",
    "explanation": "XMXm × XMY cho đời con 1 XMXM : 1 XMXm : 1 XMY : 1 XmY (mỗi loại 1/4). Con trai mù màu là XmY với xác suất 1/4 trong tổng số con. Nếu hỏi 'trong số con trai' thì tỉ lệ bị bệnh là 1/2. Phương án 1/2 là tỉ lệ bệnh trong số con trai. Phương án 1/8 do nhân thêm xác suất giới tính 1/2 lần nữa, còn 3/4 không ứng với bất kì nhóm con nào."
  },
  {
    "id": "B12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, allele W (mắt đỏ) trội hoàn toàn so với w (mắt trắng), nằm trên NST X, không có allele trên Y. Cho ruồi cái mắt trắng lai với ruồi đực mắt đỏ, kiểu hình ở F1 là:",
    "options": [
      "Tất cả ruồi mắt đỏ",
      "1 đỏ : 1 trắng ở cả hai giới",
      "Tất cả ruồi cái mắt trắng, tất cả ruồi đực mắt đỏ",
      "Tất cả ruồi cái mắt đỏ, tất cả ruồi đực mắt trắng"
    ],
    "correctIndex": 3,
    "hint": "Ruồi đực nhận X từ mẹ; ruồi cái nhận một X từ bố và một X từ mẹ.",
    "explanation": "XwXw × XWY cho F1: XWXw (cái mắt đỏ) và XwY (đực mắt trắng). Con đực nhận Xw từ mẹ nên mắt trắng, con cái nhận XW của bố nên mắt đỏ. Kết quả lai thuận (đực đỏ × cái trắng) và lai nghịch (cái đỏ thuần chủng × đực trắng) khác nhau - đặc trưng của gene liên kết giới tính. Phương án 1 : 1 ở cả hai giới ứng với XWXw × XwY."
  },
  {
    "id": "B12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở chim, gene quy định lông vằn (A) trội hoàn toàn so với lông không vằn (a), nằm trên NST Z, không có allele trên W. Cho chim mái lông vằn (ZAW) giao phối với chim trống lông không vằn (ZaZa). Kiểu hình ở đời con là:",
    "options": [
      "Chim trống lông không vằn, chim mái lông vằn",
      "Chim trống lông vằn, chim mái lông không vằn",
      "1 vằn : 1 không vằn ở cả hai giới",
      "Tất cả lông vằn"
    ],
    "correctIndex": 1,
    "hint": "Chim trống ZZ nhận một Z từ mỗi bố mẹ; chim mái ZW nhận Z từ bố và W từ mẹ.",
    "explanation": "ZAW × ZaZa cho đời con: ZAZa (trống, lông vằn) và ZaW (mái, lông không vằn). Chim mái nhận Z từ bố (Za), nên mang kiểu hình không vằn; chim trống nhận ZA từ mẹ và Za từ bố nên có lông vằn (do A trội). Đây cũng là một dạng di truyền chéo nhưng ngược với ở người: con trống mang tính trạng của mẹ (mái), con mái mang tính trạng của bố. Các phương án khác sai vì không đúng kiểu gene đời con."
  },
  {
    "id": "B12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh máu khó đông do allele lặn h nằm trên NST X. Người vợ bình thường mang gene bệnh (XHXh) lấy chồng bị bệnh (XhY). Xác suất họ sinh con gái bị bệnh (tính trên tổng số con) là:",
    "options": [
      "1/8",
      "1/4",
      "0",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Con gái bị bệnh phải là XhXh, nhận Xh từ cả bố và mẹ.",
    "explanation": "XHXh × XhY cho 1 XHXh : 1 XhXh : 1 XHY : 1 XhY. Con gái bị bệnh (XhXh) chiếm 1/4 tổng số con. Trong số con gái, tỉ lệ bệnh là 1/2. Phương án 1/2 là tỉ lệ bệnh trong số con gái hoặc trong số con trai. Phương án 1/8 do nhân thêm xác suất giới tính không cần thiết. Phương án 0 sai vì mẹ mang gene bệnh có thể truyền Xh cho con gái."
  },
  {
    "id": "B12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở ruồi giấm, A thân xám trội so với a thân đen (NST thường); B mắt đỏ trội so với b mắt trắng (NST X, không có allele trên Y). Cho P: AaXBXb × AaXBY. Tỉ lệ ruồi đực thân xám, mắt trắng ở F1 (tính trên tổng số cá thể) là:",
    "options": [
      "3/8",
      "1/16",
      "3/16",
      "9/16"
    ],
    "correctIndex": 2,
    "hint": "Xét riêng: A- = 3/4 và XbY = 1/4 trong tổng số con; nhân hai xác suất.",
    "explanation": "Aa × Aa cho A- (thân xám) với xác suất 3/4. XBXb × XBY cho 1 XBXB : 1 XBXb : 1 XBY : 1 XbY nên ruồi đực mắt trắng XbY = 1/4 tổng số con. Hai cặp gene phân li độc lập nên tỉ lệ ruồi đực thân xám mắt trắng = 3/4 × 1/4 = 3/16. Phương án 1/16 là ruồi đực thân đen, mắt trắng. Phương án 3/8 = 3/4 × 1/2 là tỉ lệ ruồi thân xám, đực. Phương án 9/16 là tỉ lệ A- XB-."
  },
  {
    "id": "B12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở ruồi giấm, hai gene A và B cùng nằm trên NST X (không có allele trên Y). Cho ruồi cái XABXab (hoán vị gene với tần số 20%) lai với ruồi đực XABY. Tỉ lệ ruồi đực có kiểu hình lặn về cả hai tính trạng (XabY) trong tổng số cá thể F1 là:",
    "options": [
      "20%",
      "10%",
      "40%",
      "5%"
    ],
    "correctIndex": 0,
    "hint": "Ruồi cái cho giao tử Xab = (1 − f)/2; ruồi đực cho giao tử Y với tỉ lệ 1/2.",
    "explanation": "Ruồi cái XABXab dị hợp đều, giao tử liên kết XAB = Xab = (1 − 0,2)/2 = 40%, giao tử hoán vị XAb = XaB = 10%. Ruồi đực XABY cho 50% XAB và 50% Y. Ruồi đực XabY tạo từ giao tử Xab của cái (40%) và Y của đực (50%): 0,4 × 0,5 = 20% tổng số cá thể F1. Phương án 40% chỉ tính theo giao tử cái, phương án 10% và 5% là sai khi lấy giao tử hoán vị."
  },
  {
    "id": "B12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền liên kết với giới tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh máu khó đông do allele lặn h trên NST X. Một phụ nữ bình thường có bố bình thường, mẹ bình thường và em trai bị bệnh. Người này lấy chồng bình thường. Xác suất để đứa con đầu lòng là con trai bị bệnh là:",
    "options": [
      "1/2",
      "1/16",
      "1/8",
      "1/4"
    ],
    "correctIndex": 2,
    "hint": "Em trai bị bệnh XhY cho biết mẹ là XHXh; tính xác suất người phụ nữ mang gene Xh rồi nhân với xác suất con trai bệnh.",
    "explanation": "Em trai bị bệnh (XhY) nhận Xh từ mẹ nên mẹ có kiểu gene XHXh; bố bình thường là XHY. Người phụ nữ nhận XH từ bố và X từ mẹ (XH hoặc Xh) nên xác suất cô ấy là XHXh = 1/2. Chồng bình thường XHY. Nếu vợ XHXh thì xác suất sinh con trai bệnh XhY = 1/4. Xác suất = 1/2 × 1/4 = 1/8. Phương án 1/4 là kết quả khi cô ấy chắc chắn mang gene. Phương án 1/2 là xác suất mang gene bệnh, còn 1/16 sai do nhân thêm 1/2."
  },
  {
    "id": "B12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gene nằm trong ti thể hoặc lục lạp (gene ngoài nhân) di truyền theo quy luật nào?",
    "options": [
      "Di truyền thẳng theo dòng bố",
      "Di truyền chéo",
      "Di truyền theo dòng mẹ",
      "Phân li độc lập theo Mendel"
    ],
    "correctIndex": 2,
    "hint": "Hợp tử nhận tế bào chất chủ yếu từ giao tử nào?",
    "explanation": "Trong thụ tinh, giao tử cái (trứng) có nhiều tế bào chất với ti thể và lục lạp, còn tinh trùng hầu như chỉ đóng góp nhân. Do đó gene trong tế bào chất (ti thể, lục lạp) của hợp tử gần như hoàn toàn đến từ mẹ nên di truyền theo dòng mẹ. Di truyền chéo và di truyền thẳng liên quan đến gene trên NST giới tính. Phân li độc lập là quy luật của gene trong nhân."
  },
  {
    "id": "B12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thường biến là:",
    "options": [
      "Những biến đổi trong cấu trúc của gene, di truyền được",
      "Những biến đổi kiểu hình của cùng một kiểu gene do ảnh hưởng của môi trường, không di truyền được",
      "Những biến đổi trong cấu trúc của NST, di truyền được",
      "Sự tổ hợp lại các gene trong giảm phân và thụ tinh"
    ],
    "correctIndex": 1,
    "hint": "Thường biến không làm thay đổi vật chất di truyền.",
    "explanation": "Thường biến là sự biến đổi kiểu hình của cùng một kiểu gene khi sống trong điều kiện môi trường khác nhau; không làm biến đổi vật chất di truyền nên không di truyền được. Ví dụ: cây bàng rụng lá vào mùa đông, tắc kè hoa đổi màu theo nền, cây rau mác có lá khác nhau khi ở trên cạn hay dưới nước. Biến đổi cấu trúc gene hoặc NST là đột biến; tổ hợp lại gene là biến dị tổ hợp."
  },
  {
    "id": "B12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mức phản ứng của một kiểu gene là:",
    "options": [
      "Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các điều kiện môi trường khác nhau",
      "Tập hợp các kiểu gene của một kiểu hình",
      "Số lượng allele của một gene",
      "Khả năng sinh sản của cơ thể"
    ],
    "correctIndex": 0,
    "hint": "Mức phản ứng do kiểu gene quy định; môi trường tác động vào để tạo ra các kiểu hình.",
    "explanation": "Mức phản ứng là tập hợp các kiểu hình khác nhau của cùng một kiểu gene khi sống trong các điều kiện môi trường khác nhau. Mức phản ứng do kiểu gene quy định nên di truyền được, còn thường biến (kiểu hình cụ thể) thì không di truyền. Các phương án khác lẫn lộn khái niệm (kiểu gene với kiểu hình) hoặc không liên quan đến định nghĩa."
  },
  {
    "id": "B12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dấu hiệu nào sau đây cho thấy một tính trạng do gene trong tế bào chất quy định?",
    "options": [
      "Kết quả lai thuận và lai nghịch giống nhau",
      "Tỉ lệ kiểu hình ở F2 là 3 : 1 ở cả hai giới",
      "Đời con luôn giống bố",
      "Kết quả lai thuận và lai nghịch khác nhau, đời con luôn có kiểu hình giống mẹ"
    ],
    "correctIndex": 3,
    "hint": "Hãy so sánh kết quả khi đổi vai trò bố và mẹ trong phép lai.",
    "explanation": "Với gene trong tế bào chất, hợp tử nhận tế bào chất từ mẹ nên đời con luôn mang kiểu hình giống mẹ; do đó kết quả lai thuận và lai nghịch khác nhau. Nếu kết quả lai thuận nghịch giống nhau thì gene nằm trên NST thường. Đời con luôn giống bố không phù hợp với gene ngoài nhân. Tỉ lệ 3 : 1 ở F2 đặc trưng cho gene trong nhân trội hoàn toàn trên NST thường."
  },
  {
    "id": "B12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại tính trạng nào sau đây thường có mức phản ứng rộng?",
    "options": [
      "Tính trạng chất lượng như nhóm máu, hình dạng hạt",
      "Tính trạng số lượng như năng suất, sản lượng sữa",
      "Tính trạng màu mắt ở người",
      "Tính trạng do gene quy định không chịu ảnh hưởng môi trường"
    ],
    "correctIndex": 1,
    "hint": "Tính trạng nào thay đổi nhiều theo điều kiện chăm sóc, dinh dưỡng?",
    "explanation": "Các tính trạng số lượng như năng suất, sản lượng sữa, khối lượng thường chịu ảnh hưởng mạnh của điều kiện môi trường (dinh dưỡng, kĩ thuật chăm sóc) nên có mức phản ứng rộng. Các tính trạng chất lượng như nhóm máu, màu mắt, hình dạng hạt hầu như ít thay đổi trước môi trường nên mức phản ứng hẹp. Vì vậy trong chăn nuôi, trồng trọt, cần cải thiện cả giống lẫn kĩ thuật để phát huy tiềm năng."
  },
  {
    "id": "B12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Một người phụ nữ bị bệnh do đột biến gene trong ti thể (giả sử toàn bộ ti thể đều mang đột biến) lấy chồng bình thường. Các con của họ sẽ như thế nào?",
    "options": [
      "Chỉ con trai mắc bệnh",
      "Tất cả đều mắc bệnh",
      "Tất cả đều bình thường",
      "Một nửa số con mắc bệnh"
    ],
    "correctIndex": 1,
    "hint": "Ti thể của hợp tử đến từ mẹ.",
    "explanation": "Ti thể của hợp tử hầu như hoàn toàn đến từ trứng của mẹ; gene trong ti thể di truyền theo dòng mẹ, không phụ thuộc giới tính của con. Nếu toàn bộ ti thể của mẹ mang đột biến thì tất cả con (trai và gái) đều nhận ti thể đột biến và mắc bệnh. Ngược lại, nếu người cha bị bệnh do gene ti thể và mẹ bình thường thì các con đều bình thường. Tỉ lệ 1/2 hay chỉ con trai bệnh là đặc trưng của gene trên NST giới tính."
  },
  {
    "id": "B12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thỏ Himalaya có lông trắng toàn thân, trừ các đầu mút (tai, đuôi, mõm, bàn chân) có lông đen. Nguyên nhân là do:",
    "options": [
      "Gene tổng hợp melanin chỉ có ở tế bào ở đầu mút",
      "Enzyme tổng hợp sắc tố melanin chỉ hoạt động ở nhiệt độ thấp, nên chỉ vùng đầu mút (nhiệt độ thấp hơn) có lông đen",
      "Các vùng đầu mút mang gene đột biến khác với các vùng còn lại",
      "Thỏ bị đột biến NST ở các tế bào ở đầu mút"
    ],
    "correctIndex": 1,
    "hint": "Tất cả tế bào của một cơ thể đều có cùng kiểu gene; sự khác biệt do biểu hiện gene chịu ảnh hưởng của yếu tố bên ngoài.",
    "explanation": "Tất cả tế bào trong cơ thể thỏ có cùng kiểu gene, nhưng enzyme tổng hợp melanin chỉ hoạt động ở nhiệt độ thấp. Các đầu mút (tai, đuôi, mõm, chân) có nhiệt độ thấp hơn phần còn lại của cơ thể nên có lông đen. Nếu cạo lông trắng ở lưng rồi chườm đá, lông mọc lại sẽ có màu đen. Đây là ví dụ về sự biểu hiện kiểu gene phụ thuộc môi trường (nhiệt độ). Các phương án còn lại giả thiết có sự khác biệt về kiểu gene giữa các vùng, điều không đúng."
  },
  {
    "id": "B12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giống lúa X cho năng suất 3 - 10 tấn/ha tùy điều kiện canh tác, giống lúa Y cho năng suất 5 - 7 tấn/ha trong cùng các điều kiện. Nhận định nào sau đây đúng?",
    "options": [
      "Giống Y có mức phản ứng rộng hơn giống X",
      "Giống X có mức phản ứng rộng hơn, khi thâm canh tốt giống X có thể cho năng suất cao hơn giống Y",
      "Giống X luôn cho năng suất cao hơn giống Y ở mọi điều kiện",
      "Hai giống có mức phản ứng như nhau vì cùng loài"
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
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, tính trạng lá xanh do gene lục lạp quy định, lá đốm do gene lục lạp đột biến. Cho ♂ lá đốm × ♀ lá xanh được F1 toàn lá xanh. Cho cây F1 làm mẹ thụ phấn bằng phấn của cây lá đốm, kiểu hình ở F2 là:",
    "options": [
      "100% lá xanh",
      "3 xanh : 1 đốm",
      "100% lá đốm",
      "1 xanh : 1 đốm"
    ],
    "correctIndex": 0,
    "hint": "Chỉ cần xét kiểu hình của cây mẹ ở mỗi phép lai (gene trong tế bào chất).",
    "explanation": "Gene lục lạp di truyền theo dòng mẹ nên F1 giống cây mẹ lá xanh. Ở phép lai F2, cây mẹ là cây F1 lá xanh nên F2 cũng 100% lá xanh bất kể kiểu hình của cây bố cung cấp phấn (lá đốm). Phương án 100% lá đốm là kết quả nếu chọn nhầm cây bố làm nguồn lục lạp. Các tỉ lệ 1 : 1 hay 3 : 1 chỉ áp dụng cho gene nằm trong nhân phân li theo Mendel."
  },
  {
    "id": "B12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Di truyền ngoài nhân & ảnh hưởng của môi trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phát biểu nào sau đây đúng khi phân biệt thường biến và đột biến?",
    "options": [
      "Thường biến phát sinh đồng loạt theo hướng xác định ở các cá thể cùng kiểu gene và không di truyền; đột biến phát sinh vô hướng, ngẫu nhiên và di truyền được",
      "Thường biến phát sinh ngẫu nhiên, riêng lẻ ở từng cá thể còn đột biến phát sinh đồng loạt",
      "Cả thường biến và đột biến đều làm thay đổi vật chất di truyền",
      "Thường biến di truyền được còn đột biến không di truyền được"
    ],
    "correctIndex": 0,
    "hint": "Hãy xét xem biến đổi có liên quan đến vật chất di truyền hay không.",
    "explanation": "Thường biến chỉ là biến đổi kiểu hình do môi trường, không đụng đến vật chất di truyền; thường phát sinh đồng loạt theo cùng một hướng ở các cá thể cùng kiểu gene trong cùng điều kiện sống, có lợi cho thích nghi và không di truyền. Đột biến là biến đổi trong vật chất di truyền, xảy ra ngẫu nhiên, vô hướng, riêng lẻ ở từng cá thể và có thể di truyền cho đời sau. Các phương án còn lại đảo lộn đặc điểm của hai loại biến dị."
  },
  {
    "id": "B12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ",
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
    "topic": "Phả hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một phả hệ, bố mẹ đều bị bệnh nhưng sinh ra một người con bình thường. Có thể kết luận gì về allele gây bệnh?",
    "options": [
      "Allele gây bệnh là allele lặn",
      "Allele gây bệnh là allele trội",
      "Allele gây bệnh nằm trên NST Y",
      "Allele gây bệnh nằm trong ti thể"
    ],
    "correctIndex": 1,
    "hint": "Con có kiểu hình khác bố mẹ nên kiểu hình của bố mẹ là tính trạng trội.",
    "explanation": "Bố mẹ cùng kiểu hình (bị bệnh) sinh con có kiểu hình khác (bình thường) chứng tỏ bố mẹ dị hợp và kiểu hình bị bệnh là trội so với bình thường. Do đó allele gây bệnh là allele trội. Nếu gene bệnh ở trong ti thể thì mẹ bệnh sẽ truyền cho toàn bộ con; nếu gene nằm trên Y thì mẹ không thể bệnh. Allele lặn gây bệnh thì bố mẹ bệnh phải sinh toàn con bệnh."
  },
  {
    "id": "B12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bệnh di truyền gặp chủ yếu ở nam giới; người mẹ bị bệnh thì tất cả con trai đều bị bệnh; bố bệnh thì con gái không bệnh nếu mẹ bình thường (đồng hợp). Gene gây bệnh nhiều khả năng là:",
    "options": [
      "Allele lặn trên NST X",
      "Allele trội trên NST X",
      "Allele lặn trên NST thường",
      "Allele nằm trên NST Y"
    ],
    "correctIndex": 0,
    "hint": "Mẹ XaXa luôn truyền Xa cho mọi con trai.",
    "explanation": "Mẹ bị bệnh (XaXa) truyền Xa cho tất cả các con trai (XaY) nên tất cả con trai bị bệnh, đặc trưng của gene lặn trên X (di truyền chéo). Bố bị bệnh (XaY) truyền Xa cho con gái, nhưng nếu mẹ bình thường (XAXA) con gái là XAXa, mang gene nhưng không bệnh. Gene trên Y thì mẹ không thể bệnh; gene trội trên X sẽ làm con gái của bố bệnh luôn bệnh."
  },
  {
    "id": "B12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh do allele lặn a nằm trên NST thường. Người chồng bình thường có mẹ bị bệnh; người vợ bình thường có bố mẹ bình thường và em gái bị bệnh. Xác suất cặp vợ chồng này sinh con bị bệnh là:",
    "options": [
      "1/3",
      "1/6",
      "1/4",
      "1/9"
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
    "topic": "Phả hệ",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cặp vợ chồng bình thường đều có kiểu gene Aa (bệnh do allele lặn a trên NST thường). Xác suất họ sinh con trai bình thường là:",
    "options": [
      "3/8",
      "1/2",
      "1/4",
      "3/4"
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
    "topic": "Phả hệ",
    "category": "application",
    "difficulty": "medium",
    "question": "Bệnh mù màu do allele lặn m trên NST X. Cặp vợ chồng: vợ bình thường có bố bị mù màu, chồng bình thường. Xác suất sinh con gái bình thường mang gene bệnh (XMXm) là:",
    "options": [
      "1/8",
      "1/2",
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
    "topic": "Phả hệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một bệnh di truyền gặp ở cả nam và nữ. Người đàn ông bị bệnh có tất cả con gái bị bệnh, còn tất cả con trai không bị bệnh (vợ bình thường). Bệnh này do:",
    "options": [
      "Allele trội nằm trên NST thường",
      "Allele trội nằm trên NST X",
      "Allele nằm trên NST Y",
      "Allele lặn nằm trên NST X"
    ],
    "correctIndex": 1,
    "hint": "Con trai nhận Y của bố; con gái nhận X của bố.",
    "explanation": "Bố bệnh truyền X của mình cho tất cả con gái (nên con gái đều bệnh) và truyền Y cho con trai (nên con trai không nhận gene bệnh nếu mẹ bình thường). Nếu bệnh do allele lặn trên X thì con gái bố bệnh chỉ là người mang gene (nếu mẹ bình thường đồng hợp). Gene trên Y thì con gái không bị bệnh; gene trội trên NST thường thì chỉ khoảng 1/2 con bị bệnh nếu bố dị hợp. Vậy là gene trội trên X."
  },
  {
    "id": "B12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh P do allele lặn a trên NST thường; bệnh Q do allele lặn b trên NST X (không có allele trên Y). Người vợ bình thường có mẹ bị bệnh P và bố bị bệnh Q; người chồng bình thường có kiểu gene AaXBY. Xác suất họ sinh đứa con đầu lòng bị cả hai bệnh là:",
    "options": [
      "1/4",
      "1/8",
      "1/16",
      "1/32"
    ],
    "correctIndex": 2,
    "hint": "Xác định kiểu gene chắc chắn của vợ (AaXBXb), rồi nhân xác suất aa và XbY.",
    "explanation": "Vợ nhận a từ mẹ bị bệnh P (aa) nên là Aa; nhận Xb từ bố bị bệnh Q (XbY) nên là XBXb. Vậy vợ AaXBXb, chồng AaXBY. Xác suất con aa = 1/4. XBXb × XBY cho con trai bị bệnh XbY với xác suất 1/4 tổng số con. Hai cặp gene phân li độc lập nên xác suất con bị cả hai bệnh = 1/4 × 1/4 = 1/16. Phương án 1/8 là kết quả nếu tính xác suất XbY là 1/2. Phương án 1/4 chỉ ứng với một bệnh. Phương án 1/32 sai do nhân thừa 1/2."
  },
  {
    "id": "B12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phả hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh do allele lặn a trên NST thường. Người II.4 bình thường có bố mẹ bình thường và em gái bị bệnh; người II.5 bình thường có mẹ bị bệnh. II.4 kết hôn với II.5. Xác suất họ sinh con gái bình thường là:",
    "options": [
      "5/12",
      "3/8",
      "1/2",
      "1/12"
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
    "topic": "Phả hệ",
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
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một loài thực vật có bộ NST lưỡng bội 2n = 24 (không có NST giới tính). Số nhóm gene liên kết của loài này là:",
    "options": [
      "48",
      "24",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Số nhóm gene liên kết bằng số NST trong bộ đơn bội n.",
    "explanation": "Các gene trên cùng một NST di truyền liên kết với nhau tạo một nhóm gene liên kết. Số nhóm gene liên kết bằng số cặp NST tương đồng, tức n = 24/2 = 12. Phương án 24 là số NST lưỡng bội, 6 là n/2, 48 là số NST ở kì sau nguyên phân (cả bộ) không liên quan đến số nhóm liên kết. Chỉ ở loài có cặp NST giới tính XY thì số nhóm gene liên kết là n + 1."
  },
  {
    "id": "B12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Phép lai nào sau đây là phép lai phân tích?",
    "options": [
      "Lai hai cá thể thuần chủng khác nhau về một cặp tính trạng",
      "Lai hai cá thể có kiểu hình trội với nhau",
      "Lai cá thể mang kiểu hình trội với cá thể mang kiểu hình lặn tương ứng",
      "Cho cá thể mang kiểu hình trội tự thụ phấn"
    ],
    "correctIndex": 2,
    "hint": "Cá thể mang tính trạng lặn đồng hợp tử chỉ tạo một loại giao tử.",
    "explanation": "Phép lai phân tích là phép lai giữa cá thể mang tính trạng trội cần xác định kiểu gene với cá thể mang tính trạng lặn (đồng hợp lặn). Vì cá thể lặn chỉ cho một loại giao tử nên kiểu hình đời con phản ánh trực tiếp loại giao tử của cá thể cần kiểm tra. Lai hai cá thể trội với nhau, lai giữa hai cá thể thuần chủng hay tự thụ phấn đều không phải lai phân tích."
  },
  {
    "id": "B12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tỉ lệ kiểu hình 9 : 6 : 1 ở F2 (F1 dị hợp hai cặp gene) là kết quả của kiểu tương tác gene nào?",
    "options": [
      "Tương tác cộng gộp",
      "Gene đa hiệu",
      "Át chế trội",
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
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho cây có kiểu gene AaBbDdEe tự thụ phấn (các gene phân li độc lập). Tỉ lệ cá thể có kiểu gene đồng hợp về cả 4 cặp gene ở đời con là:",
    "options": [
      "1/8",
      "1/4",
      "1/16",
      "1/81"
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
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lai phân tích cây dị hợp chéo Ab/aB (tần số hoán vị gene 20%) với cây ab/ab. Tỉ lệ cây có kiểu hình A-B- ở đời con là:",
    "options": [
      "20%",
      "40%",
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
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở ruồi giấm, allele W (mắt đỏ) trội so với w (mắt trắng), nằm trên NST X. Cho ruồi cái XWXw lai với ruồi đực XWY. Tỉ lệ ruồi mắt trắng ở đời con (tính trên tổng số cá thể) là:",
    "options": [
      "12,5%",
      "75%",
      "25%",
      "50%"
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
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung của hai gene (A-B- đỏ, các kiểu gene còn lại trắng). Cho F1 AaBb tự thụ phấn. Trong số cây hoa trắng ở F2, tỉ lệ cây thuần chủng là:",
    "options": [
      "4/7",
      "1/3",
      "3/7",
      "1/4"
    ],
    "correctIndex": 2,
    "hint": "Cây hoa trắng gồm 7/16: AAbb, aaBB, aabb (thuần chủng) và Aabb, aaBb (không thuần chủng).",
    "explanation": "Cây hoa trắng ở F2 chiếm 7/16, gồm các kiểu gene: AAbb (1/16), Aabb (2/16), aaBB (1/16), aaBb (2/16), aabb (1/16). Cây thuần chủng gồm AAbb, aaBB, aabb: 1/16 + 1/16 + 1/16 = 3/16. Trong số cây hoa trắng, tỉ lệ thuần chủng = (3/16)/(7/16) = 3/7. Phương án 4/7 là tỉ lệ cây hoa trắng không thuần chủng. Phương án 1/4 và 1/3 không phù hợp với số kiểu gene cụ thể."
  },
  {
    "id": "B12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho phép lai AB/ab Dd × AB/ab Dd, tần số hoán vị gene giữa A và B là 20% xảy ra ở cả hai giới (A, B, D trội hoàn toàn). Tỉ lệ kiểu hình A-B-D- ở đời con là:",
    "options": [
      "66%",
      "49,5%",
      "54%",
      "56,25%"
    ],
    "correctIndex": 1,
    "hint": "Tính A-B- = 50% + aabb với aabb = (0,4)²; nhân với tỉ lệ D- = 3/4.",
    "explanation": "Giao tử ab = 40% nên aabb = 0,4 × 0,4 = 0,16 và A-B- = 0,5 + 0,16 = 0,66. Dd × Dd cho D- = 3/4. Gene D phân li độc lập với hai gene A, B nên A-B-D- = 0,66 × 0,75 = 0,495 = 49,5%. Phương án 56,25% = (3/4)³ là kết quả nếu cả ba gene phân li độc lập. Phương án 66% quên nhân tỉ lệ D-. Phương án 54% là A-B- khi f = 40% (không phù hợp với đề)."
  },
  {
    "id": "B12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một gene có 2 allele nằm trên NST thường; một gene khác có 3 allele nằm trên NST X ở vùng không tương đồng với Y. Số kiểu gene tối đa trong quần thể về hai gene này là:",
    "options": [
      "27",
      "9",
      "18",
      "36"
    ],
    "correctIndex": 0,
    "hint": "Với gene trên X: giới XX có C(3,2) + 3 kiểu gene; giới XY có 3 kiểu gene. Nhân với số kiểu gene của gene thường.",
    "explanation": "Gene thường có 2 allele cho 3 kiểu gene (AA, Aa, aa). Gene trên X có 3 allele: ở giới XX số kiểu gene là 3 × 4/2 = 6; ở giới XY là 3 (mỗi allele một kiểu). Tổng số kiểu gene về gene trên X = 6 + 3 = 9. Số kiểu gene tối đa về hai gene = 3 × 9 = 27. Phương án 18 chỉ tính giới XX (3 × 6). Phương án 9 là số kiểu gene trên X. Phương án 36 do tính sai số kiểu gene ở giới XY."
  },
  {
    "id": "B12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, hoa đỏ do tương tác bổ sung của hai gene phân li độc lập (A-B- đỏ, các kiểu gene khác trắng). F1 AaBb tự thụ phấn được F2. Lấy tất cả cây hoa đỏ ở F2 cho giao phấn ngẫu nhiên, tỉ lệ cây hoa đỏ ở đời sau là:",
    "options": [
      "7/9",
      "16/81",
      "8/9",
      "64/81"
    ],
    "correctIndex": 3,
    "hint": "Cây hoa đỏ F2 có A- (1/3 AA : 2/3 Aa) và B- tương tự; xét tần số giao tử của từng gene.",
    "explanation": "Cây hoa đỏ F2 (A-B-): ở mỗi gene, 1/3 đồng hợp trội : 2/3 dị hợp nên tần số giao tử a = 1/3, A = 2/3, tương tự b = 1/3. Giao phấn ngẫu nhiên: A- = 1 − (1/3)² = 8/9; B- = 8/9. Hai gene phân li độc lập nên tỉ lệ A-B- (hoa đỏ) = 8/9 × 8/9 = 64/81. Phương án 8/9 chỉ xét một gene. Phương án 16/81 = (4/9)² là tỉ lệ dị hợp cả hai gene sai bản chất. Phương án 7/9 là tỉ lệ sai không dựa vào cách tính."
  },
  {
    "id": "B12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tần số một allele của gene trong quần thể được tính bằng:",
    "options": [
      "Tỉ lệ giữa số cá thể mang allele đó trên tổng số cá thể",
      "Tỉ lệ giữa số cá thể đồng hợp trên tổng số cá thể",
      "Tỉ lệ giữa số lượng allele đó trên tổng số allele của gene đó trong quần thể",
      "Tỉ lệ giữa số kiểu gene chứa allele đó trên tổng số kiểu gene"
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
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một quần thể có 500 cá thể, trong đó 200 cá thể có kiểu gene Aa. Tần số kiểu gene Aa của quần thể là:",
    "options": [
      "0,4",
      "0,5",
      "0,25",
      "0,2"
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
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi cho quần thể thực vật tự thụ phấn liên tiếp qua nhiều thế hệ, xu hướng biến đổi của quần thể là:",
    "options": [
      "Tỉ lệ dị hợp giảm dần, tỉ lệ đồng hợp tăng dần, tần số allele không đổi",
      "Quần thể luôn đạt trạng thái cân bằng di truyền",
      "Tần số các allele thay đổi theo hướng loại bỏ allele lặn",
      "Tỉ lệ dị hợp tăng dần, tỉ lệ đồng hợp giảm dần"
    ],
    "correctIndex": 0,
    "hint": "Aa tự thụ chỉ cho 1/2 Aa ở thế hệ sau, nửa còn lại thành AA và aa.",
    "explanation": "Mỗi thế hệ tự thụ phấn, kiểu gene dị hợp Aa giảm một nửa (1/2 Aa) và thay bằng các kiểu gene đồng hợp AA, aa, nên tỉ lệ dị hợp giảm dần còn đồng hợp tăng dần. Tuy vậy tần số allele của quần thể không thay đổi vì tự thụ phấn không làm xuất hiện hay loại bỏ allele nào. Quần thể tự thụ không ở trạng thái cân bằng Hardy-Weinberg và không loại bỏ allele lặn."
  },
  {
    "id": "B12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có 200 cá thể gồm 80 cá thể AA, 80 cá thể Aa và 40 cá thể aa. Tần số allele A của quần thể là:",
    "options": [
      "0,6",
      "0,7",
      "0,4",
      "0,5"
    ],
    "correctIndex": 0,
    "hint": "Số allele A = 2 × số AA + số Aa; tổng số allele = 2 × tổng số cá thể.",
    "explanation": "Số allele A = 2 × 80 + 80 = 240. Tổng số allele = 2 × 200 = 400. Tần số A = 240/400 = 0,6, từ đó a = 0,4. Phương án 0,4 là tần số allele a. Phương án 0,7 do chỉ tính (80 + 40)/... hoặc nhầm công thức. Phương án 0,5 xuất hiện khi tính tần số allele bằng trung bình tần số của AA và aa (0,4 và 0,2), không đúng."
  },
  {
    "id": "B12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể thực vật có 100% cá thể kiểu gene Aa, tự thụ phấn bắt buộc. Ở F3, tỉ lệ kiểu gene Aa là:",
    "options": [
      "25%",
      "43,75%",
      "12,5%",
      "6,25%"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ dị hợp ở thế hệ F_n bằng (1/2)^n.",
    "explanation": "Aa tự thụ phấn qua mỗi thế hệ giảm một nửa tỉ lệ dị hợp. Sau n = 3 thế hệ: tỉ lệ Aa = (1/2)³ = 1/8 = 12,5%. Tỉ lệ AA = aa = (1 − 1/8)/2 = 43,75% mỗi loại. Phương án 25% là tỉ lệ ở F2, phương án 6,25% là ở F4, phương án 43,75% là tỉ lệ AA (hoặc aa) ở F3."
  },
  {
    "id": "B12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể có thành phần kiểu gene 0,4 AA : 0,4 Aa : 0,2 aa, tự thụ phấn qua 2 thế hệ. Tỉ lệ kiểu gene AA ở F2 là:",
    "options": [
      "0,6",
      "0,45",
      "0,55",
      "0,5"
    ],
    "correctIndex": 2,
    "hint": "Aa giảm còn (1/2)² = 1/4 sau 2 thế hệ; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Sau 2 thế hệ tự thụ: Aa = 0,4 × (1/2)² = 0,1. Phần Aa bị mất đi là 0,4 − 0,1 = 0,3, chia đều cho AA và aa (mỗi loại thêm 0,15). AA = 0,4 + 0,15 = 0,55; aa = 0,2 + 0,15 = 0,35. Kiểm tra: 0,55 + 0,1 + 0,35 = 1. Phương án 0,5 do chia nhầm 0,4 + 0,1; phương án 0,45 và 0,6 là tính sai phần cộng thêm."
  },
  {
    "id": "B12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở một quần thể động vật, gene có hai allele A và a nằm trên NST X (không có allele trên Y). Ở giới cái có 40 XAXA, 40 XAXa, 20 XaXa; ở giới đực có 60 XAY và 40 XaY. Tần số allele A của quần thể là:",
    "options": [
      "0,65",
      "0,6",
      "0,7",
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
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể có 100% cá thể kiểu gene Aa tự thụ phấn liên tiếp. Sau ít nhất bao nhiêu thế hệ thì tỉ lệ cá thể dị hợp Aa nhỏ hơn 1%?",
    "options": [
      "10",
      "7",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "hint": "Tỉ lệ Aa ở F_n = (1/2)^n; tìm n nhỏ nhất để (1/2)^n < 0,01.",
    "explanation": "Tỉ lệ Aa ở F_n = (1/2)^n. Với n = 6: 1/64 ≈ 1,56% (chưa nhỏ hơn 1%). Với n = 7: 1/128 ≈ 0,78% < 1%. Vậy cần ít nhất 7 thế hệ. Phương án 6 chỉ đạt 1,56%. Phương án 8 (0,39%) và 10 (0,098%) cũng thỏa nhưng không phải số thế hệ ít nhất."
  },
  {
    "id": "B12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ngẫu phối đang cân bằng di truyền có thành phần kiểu gene 0,64 AA : 0,32 Aa : 0,04 aa. Cho quần thể này tự thụ phấn qua 2 thế hệ, tỉ lệ kiểu gene aa ở F2 là:",
    "options": [
      "0,04",
      "0,12",
      "0,16",
      "0,2"
    ],
    "correctIndex": 2,
    "hint": "Aa giảm còn 1/4 sau 2 thế hệ tự thụ; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Sau 2 thế hệ tự thụ: Aa = 0,32 × (1/2)² = 0,08. Phần Aa mất đi là 0,32 − 0,08 = 0,24, chia đều: mỗi loại AA, aa tăng 0,12. Vậy aa = 0,04 + 0,12 = 0,16; AA = 0,64 + 0,12 = 0,76; kiểm tra 0,76 + 0,08 + 0,16 = 1. Phương án 0,04 là tỉ lệ aa ban đầu (nếu quần thể tiếp tục ngẫu phối). Phương án 0,12 là phần aa được cộng thêm. Phương án 0,2 không có cơ sở."
  },
  {
    "id": "B12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu trúc di truyền của quần thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể có thành phần kiểu gene 0,2 AA : 0,6 Aa : 0,2 aa tự thụ phấn qua 3 thế hệ. Tỉ lệ kiểu gene aa ở F3 là:",
    "options": [
      "20%",
      "43,75%",
      "46,25%",
      "50%"
    ],
    "correctIndex": 2,
    "hint": "Aa ở F3 = 0,6 × (1/2)³; phần Aa mất đi chia đều cho AA và aa.",
    "explanation": "Aa ở F3 = 0,6 × 1/8 = 0,075. Phần Aa mất đi là 0,6 − 0,075 = 0,525, chia đều: mỗi loại đồng hợp thêm 0,2625. aa ở F3 = 0,2 + 0,2625 = 0,4625 = 46,25% (AA cũng 46,25%). Phương án 43,75% là kết quả nếu quần thể ban đầu 100% Aa. Phương án 50% là giá trị giới hạn khi n rất lớn (q = 0,5). Phương án 20% là tỉ lệ aa ban đầu."
  },
  {
    "id": "B12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện nào sau đây không cần thiết để quần thể đạt trạng thái cân bằng Hardy-Weinberg?",
    "options": [
      "Quần thể có kích thước nhỏ",
      "Không có đột biến và chọn lọc tự nhiên",
      "Các cá thể giao phối ngẫu nhiên",
      "Không có di - nhập gene"
    ],
    "correctIndex": 0,
    "hint": "Kích thước nhỏ làm tăng tác động của yếu tố ngẫu nhiên (phiêu bạt di truyền).",
    "explanation": "Định luật Hardy-Weinberg nghiệm đúng khi quần thể lớn, giao phối ngẫu nhiên, không có đột biến, không có chọn lọc tự nhiên, không có di - nhập gene. Quần thể có kích thước nhỏ dễ chịu tác động của phiêu bạt di truyền làm thay đổi tần số allele, phá vỡ cân bằng, vì vậy 'kích thước nhỏ' không phải điều kiện cần mà là điều kiện cản trở."
  },
  {
    "id": "B12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quần thể ngẫu phối đạt cân bằng di truyền, gene có hai allele A (tần số p) và a (tần số q). Công thức thành phần kiểu gene là:",
    "options": [
      "p²AA + pqAa + q²aa = 1",
      "p²AA + 2pqAa + q²aa = p + q",
      "pAA + 2pqAa + qaa = 1",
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
    "topic": "Định luật Hardy-Weinberg",
    "category": "application",
    "difficulty": "easy",
    "question": "Quần thể ngẫu phối đang cân bằng có tần số allele A = 0,6 và a = 0,4. Tỉ lệ kiểu gene dị hợp Aa là:",
    "options": [
      "0,24",
      "0,36",
      "0,48",
      "0,16"
    ],
    "correctIndex": 2,
    "hint": "Tần số kiểu gene dị hợp = 2pq.",
    "explanation": "Ở trạng thái cân bằng Hardy-Weinberg: AA = p² = 0,36; Aa = 2pq = 2 × 0,6 × 0,4 = 0,48; aa = q² = 0,16. Kiểm tra: 0,36 + 0,48 + 0,16 = 1. Phương án 0,24 là kết quả quên nhân 2 (pq). Phương án 0,36 là tỉ lệ AA, 0,16 là tỉ lệ aa."
  },
  {
    "id": "B12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể ngẫu phối đang cân bằng di truyền, trong đó kiểu hình lặn (aa) chiếm 4%. Tỉ lệ kiểu gene dị hợp Aa là:",
    "options": [
      "64%",
      "32%",
      "48%",
      "16%"
    ],
    "correctIndex": 1,
    "hint": "q² = 0,04 nên q = 0,2; p = 1 − q.",
    "explanation": "aa = q² = 0,04 ⇒ q = 0,2 và p = 0,8. Aa = 2pq = 2 × 0,8 × 0,2 = 0,32 = 32%. AA = p² = 0,64. Phương án 16% là pq (quên nhân 2). Phương án 64% là tỉ lệ AA. Phương án 48% là 2pq khi p = 0,6, q = 0,4, không phải số liệu của đề."
  },
  {
    "id": "B12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở người, bệnh bạch tạng do allele lặn nằm trên NST thường quy định. Một quần thể người đang cân bằng di truyền có tỉ lệ người bị bạch tạng là 1/10000. Tỉ lệ người mang gene bệnh (dị hợp Aa) trong quần thể xấp xỉ là:",
    "options": [
      "1,98%",
      "0,98%",
      "1%",
      "2,5%"
    ],
    "correctIndex": 0,
    "hint": "q² = 1/10000 nên q = 0,01; p = 0,99; Aa = 2pq.",
    "explanation": "aa = q² = 1/10000 ⇒ q = 0,01, p = 0,99. Tỉ lệ người dị hợp Aa = 2pq = 2 × 0,99 × 0,01 = 0,0198 ≈ 1,98%. Phương án 1% là tần số allele a (q) chứ không phải tỉ lệ người mang gene. Phương án 0,98% là pq (quên nhân 2). Phương án 2,5% không phù hợp với tính toán. Số người mang gene bệnh lớn gấp khoảng 200 lần số người bệnh."
  },
  {
    "id": "B12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể nào sau đây (tần số kiểu gene AA : Aa : aa) đang ở trạng thái cân bằng Hardy-Weinberg?",
    "options": [
      "0,49 : 0,42 : 0,09",
      "0,6 : 0,2 : 0,2",
      "0,36 : 0,36 : 0,28",
      "0,5 : 0,4 : 0,1"
    ],
    "correctIndex": 0,
    "hint": "Tính tần số allele p, q từ tần số kiểu gene rồi kiểm tra p² = AA, 2pq = Aa, q² = aa.",
    "explanation": "Với 0,49 : 0,42 : 0,09: q² = 0,09 nên q = 0,3, p = 0,7; kiểm tra p² = 0,49, 2pq = 2 × 0,7 × 0,3 = 0,42 đều khớp nên quần thể cân bằng. Với 0,5 : 0,4 : 0,1: p = 0,7 nhưng p² = 0,49 ≠ 0,5. Với 0,36 : 0,36 : 0,28: q² phải bằng 0,28 nhưng 2pq không khớp. Với 0,6 : 0,2 : 0,2: p = 0,7, p² = 0,49 ≠ 0,6. Chỉ phương án 1 thỏa."
  },
  {
    "id": "B12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể người cân bằng di truyền, gene gây bệnh mù màu là allele lặn trên NST X (không có trên Y). Tỉ lệ nam mắc bệnh là 8%. Tỉ lệ nữ mắc bệnh là:",
    "options": [
      "1,28%",
      "8%",
      "0,64%",
      "4%"
    ],
    "correctIndex": 2,
    "hint": "Ở nam XY, tỉ lệ mắc bệnh bằng tần số allele lặn q; ở nữ XX, tỉ lệ mắc bệnh là q².",
    "explanation": "Nam chỉ có một NST X nên tỉ lệ nam mắc bệnh = q = 0,08. Nữ mắc bệnh khi có hai allele lặn nên tỉ lệ = q² = 0,08² = 0,0064 = 0,64%. Phương án 8% là tỉ lệ nam mắc bệnh. Phương án 4% là q/2 (nhầm). Phương án 1,28% = 2q² chưa đúng vì 2pq mới là tỉ lệ nữ dị hợp (chứ không phải mắc bệnh)."
  },
  {
    "id": "B12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ban đầu có thành phần kiểu gene 0,5 AA : 0,4 Aa : 0,1 aa. Cho các cá thể giao phối ngẫu nhiên, sau một thế hệ tỉ lệ kiểu gene Aa là:",
    "options": [
      "0,42",
      "0,40",
      "0,21",
      "0,49"
    ],
    "correctIndex": 0,
    "hint": "Tính tần số allele p = 0,5 + 0,4/2; q = 0,1 + 0,4/2; rồi áp dụng 2pq.",
    "explanation": "Tần số allele A = 0,5 + 0,4/2 = 0,7; a = 0,1 + 0,4/2 = 0,3. Sau một thế hệ ngẫu phối, quần thể đạt cân bằng: AA = 0,7² = 0,49; Aa = 2 × 0,7 × 0,3 = 0,42; aa = 0,3² = 0,09. Phương án 0,40 là tỉ lệ Aa ban đầu. Phương án 0,49 là AA ở F1. Phương án 0,21 là pq (quên nhân 2)."
  },
  {
    "id": "B12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở quần thể người cân bằng di truyền về hệ nhóm máu ABO có tần số allele IA = 0,3, IB = 0,2, IO = 0,5. Tỉ lệ người có nhóm máu A là:",
    "options": [
      "30%",
      "9%",
      "25%",
      "39%"
    ],
    "correctIndex": 3,
    "hint": "Nhóm máu A gồm các kiểu gene IAIA và IAIO.",
    "explanation": "Nhóm máu A gồm IAIA = 0,3² = 0,09 và IAIO = 2 × 0,3 × 0,5 = 0,30. Tỉ lệ nhóm máu A = 0,09 + 0,30 = 0,39 = 39%. Kiểm tra các nhóm khác: O = 0,25; B = 0,04 + 0,20 = 0,24; AB = 2 × 0,3 × 0,2 = 0,12; tổng = 1. Phương án 9% chỉ tính IAIA, phương án 30% chỉ tính IAIO, phương án 25% là tỉ lệ nhóm máu O."
  },
  {
    "id": "B12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Định luật Hardy-Weinberg",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể người cân bằng di truyền có tỉ lệ người bị bệnh do allele lặn trên NST thường là 9%. Hai người bình thường lấy nhau, mỗi người được chọn ngẫu nhiên trong quần thể. Xác suất sinh con đầu lòng bị bệnh là:",
    "options": [
      "3/26",
      "9/169",
      "36/169",
      "9/100"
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
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn vật liệu chủ yếu để chọn giống vật nuôi, cây trồng là:",
    "options": [
      "Thường biến và biến dị không di truyền",
      "Thường biến",
      "Biến dị di truyền (đột biến, biến dị tổ hợp)",
      "Hiện tượng đồng hóa kiểu hình"
    ],
    "correctIndex": 2,
    "hint": "Chọn giống chỉ hiệu quả khi tính trạng đó di truyền được.",
    "explanation": "Nguồn vật liệu chọn giống là các biến dị di truyền được, gồm đột biến (tự nhiên hoặc nhân tạo) và biến dị tổ hợp (do lai hữu tính). Thường biến không di truyền nên không thể làm vật liệu cho chọn giống lâu dài. Người ta tạo nguồn biến dị bằng cách gây đột biến, lai giống, công nghệ gene hoặc nhập nội giống."
  },
  {
    "id": "B12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu thế lai là hiện tượng:",
    "options": [
      "Con lai F1 có đặc điểm giống hệt bố mẹ",
      "Con lai F1 không có khả năng sinh sản",
      "Con lai F1 có sức sống, khả năng sinh trưởng và phát triển vượt trội so với bố mẹ",
      "Con lai F1 luôn mang kiểu gene thuần chủng"
    ],
    "correctIndex": 2,
    "hint": "Ưu thế lai thường biểu hiện cao nhất ở F1 rồi giảm dần.",
    "explanation": "Ưu thế lai là hiện tượng con lai F1 có sức sống cao hơn, sinh trưởng nhanh, phát triển mạnh, chống chịu tốt, năng suất cao hơn các dạng bố mẹ. Ưu thế lai cao nhất ở F1 và giảm dần qua các thế hệ sau vì tỉ lệ dị hợp giảm. Con lai F1 thường dị hợp, không thuần chủng; ưu thế lai không có nghĩa là mất khả năng sinh sản."
  },
  {
    "id": "B12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong kĩ thuật tạo DNA tái tổ hợp, hai enzyme chính được dùng lần lượt để cắt và nối DNA là:",
    "options": [
      "Helicase và ligase",
      "DNA polymerase và RNA polymerase",
      "Restrictase (enzyme giới hạn) và ligase",
      "Restrictase và DNA polymerase"
    ],
    "correctIndex": 2,
    "hint": "Một enzyme cắt tại trình tự nhận biết đặc hiệu, một enzyme nối các đầu dính.",
    "explanation": "Restrictase (enzyme cắt giới hạn) cắt DNA cho và thể truyền (plasmid) tại các trình tự nhận biết đặc hiệu, tạo các đầu dính tương ứng. Ligase nối các đầu dính để tạo DNA tái tổ hợp. DNA polymerase và RNA polymerase tổng hợp mạch DNA, RNA; helicase tháo xoắn DNA. Vì vậy chỉ cặp restrictase - ligase là đúng."
  },
  {
    "id": "B12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong quy trình chuyển gene vào vi khuẩn bằng plasmid, bước đầu tiên là:",
    "options": [
      "Nuôi cấy vi khuẩn trong môi trường kháng sinh",
      "Phân lập dòng tế bào có DNA tái tổ hợp",
      "Đưa plasmid vào tế bào vi khuẩn",
      "Tạo DNA tái tổ hợp bằng cách cắt gene cần chuyển và plasmid bằng cùng một loại restrictase rồi nối bằng ligase"
    ],
    "correctIndex": 3,
    "hint": "Cần chuẩn bị DNA tái tổ hợp trước khi đưa vào tế bào nhận.",
    "explanation": "Quy trình có ba bước: (1) tạo DNA tái tổ hợp: dùng cùng một restrictase cắt gene cần chuyển và plasmid để có các đầu dính khớp nhau, rồi nối bằng ligase; (2) đưa DNA tái tổ hợp vào tế bào nhận (biến nạp); (3) phân lập dòng tế bào chứa DNA tái tổ hợp nhờ gene đánh dấu. Vì vậy bước đầu tiên là tạo DNA tái tổ hợp."
  },
  {
    "id": "B12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo giả thuyết siêu trội giải thích ưu thế lai, vì sao con lai F1 thể hiện ưu thế lai cao nhất?",
    "options": [
      "Con lai chỉ mang các allele có lợi của một bên bố hoặc mẹ",
      "Con lai luôn có số lượng NST nhiều hơn bố mẹ",
      "Kiểu gene dị hợp về nhiều cặp gene cho kiểu hình vượt trội hơn các dạng đồng hợp",
      "Các allele lặn có hại biểu hiện đầy đủ ở con lai"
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
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "application",
    "difficulty": "medium",
    "question": "Để tạo giống dưa hấu không hạt (tam bội, 3n), người ta thường thực hiện cách nào sau đây?",
    "options": [
      "Cho cây lưỡng bội tự thụ phấn",
      "Gây đa bội tạo cây tứ bội (4n), rồi cho lai với cây lưỡng bội (2n)",
      "Cho cây tứ bội tự thụ phấn",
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
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các cây con tạo ra bằng phương pháp nuôi cấy mô tế bào từ một cây mẹ có đặc điểm nào sau đây?",
    "options": [
      "Có kiểu gene khác nhau do tổ hợp lại",
      "Có kiểu gene khác cây mẹ do đột biến chắc chắn xảy ra",
      "Có kiểu gene giống hệt nhau và giống cây mẹ",
      "Luôn là cây đa bội"
    ],
    "correctIndex": 2,
    "hint": "Nuôi cấy mô dựa trên sinh sản vô tính bằng nguyên phân.",
    "explanation": "Nuôi cấy mô tế bào là kĩ thuật sinh sản vô tính dựa trên nguyên phân, nên các cây con có kiểu gene giống hệt nhau và giống cây mẹ (nếu không xảy ra đột biến ngẫu nhiên). Phương pháp này nhân nhanh một giống tốt, sạch bệnh. Biến dị tổ hợp chỉ xuất hiện trong sinh sản hữu tính, còn đa bội hóa cần xử lí đặc biệt chứ không tự xảy ra."
  },
  {
    "id": "B12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cây F1 có kiểu gene AaBb (hai cặp gene phân li độc lập) tự thụ phấn liên tiếp qua 3 thế hệ. Tỉ lệ cá thể đồng hợp về cả hai cặp gene ở thế hệ thứ 3 là:",
    "options": [
      "3/4",
      "49/64",
      "1/64",
      "7/8"
    ],
    "correctIndex": 1,
    "hint": "Với mỗi cặp: tỉ lệ đồng hợp ở thế hệ n = 1 − (1/2)^n; hai cặp độc lập nên nhân hai xác suất.",
    "explanation": "Với mỗi cặp gene dị hợp, sau 3 thế hệ tự thụ tỉ lệ đồng hợp = 1 − (1/2)³ = 7/8. Vì hai cặp gene phân li độc lập nên tỉ lệ đồng hợp cả hai cặp = (7/8)² = 49/64 ≈ 76,6%. Phương án 7/8 chỉ đúng với một cặp gene. Phương án 3/4 là tỉ lệ ở thế hệ 2 của một cặp. Phương án 1/64 là tỉ lệ dị hợp cả hai cặp ở thế hệ thứ 3 ((1/2)³)² = 1/64."
  },
  {
    "id": "B12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phân tử DNA mạch thẳng và một plasmid dạng vòng, mỗi phân tử có 4 vị trí nhận biết của cùng một loại restrictase. Sau khi cắt hoàn toàn bằng restrictase này, số đoạn DNA thu được lần lượt từ DNA thẳng và từ plasmid vòng là:",
    "options": [
      "4 đoạn và 4 đoạn",
      "5 đoạn và 5 đoạn",
      "5 đoạn và 4 đoạn",
      "4 đoạn và 5 đoạn"
    ],
    "correctIndex": 2,
    "hint": "Cắt k lần: DNA thẳng tạo k + 1 đoạn, DNA vòng tạo k đoạn.",
    "explanation": "DNA mạch thẳng bị cắt tại k vị trí tạo k + 1 đoạn, nên 4 vị trí cho 5 đoạn. Plasmid dạng vòng khi cắt tại k vị trí tạo k đoạn (vì vòng khép kín), nên 4 vị trí cho 4 đoạn. Đáp án 4 đoạn và 5 đoạn đảo ngược hai trường hợp. Hai phương án còn lại bỏ qua sự khác biệt giữa DNA thẳng và vòng."
  },
  {
    "id": "B12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng di truyền trong chọn giống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chuyển gene mã hóa insulin của người vào vi khuẩn E. coli, người ta thường dùng DNA bổ sung (cDNA) được tạo từ mRNA trưởng thành nhờ enzyme phiên mã ngược thay vì dùng trực tiếp gene của người. Nguyên nhân chủ yếu là:",
    "options": [
      "Vi khuẩn không có ribosome để dịch mã mRNA",
      "Gene của người không chứa vùng mã hóa amino acid",
      "Gene của người quá nhỏ nên khó cắt bằng restrictase",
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
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bệnh phenylketon niệu ở người do đột biến gene lặn gây thiếu enzyme chuyển hóa phenylalanine thành tyrosine. Biện pháp nào giúp hạn chế biểu hiện bệnh ở trẻ bị bệnh?",
    "options": [
      "Áp dụng chế độ ăn kiêng ít hoặc không có phenylalanine ngay từ khi sinh",
      "Bổ sung nhiều thức ăn giàu phenylalanine",
      "Tiêm vaccine phòng bệnh",
      "Chiếu tia tử ngoại để loại bỏ gene bệnh"
    ],
    "correctIndex": 0,
    "hint": "Bệnh xảy ra do phenylalanine bị tích tụ trong máu; cần giảm lượng chất này.",
    "explanation": "Do thiếu enzyme chuyển hóa nên phenylalanine tích tụ trong máu, gây độc cho hệ thần kinh, làm trẻ chậm phát triển trí tuệ. Khi phát hiện sớm (xét nghiệm sàng lọc sơ sinh), cho trẻ ăn chế độ ăn kiêng phenylalanine thì trẻ phát triển bình thường dù kiểu gene không đổi. Đây cũng minh họa tương tác giữa kiểu gene và môi trường. Vaccine không phòng được bệnh di truyền; tia tử ngoại gây đột biến chứ không loại gene."
  },
  {
    "id": "B12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bệnh hồng cầu hình liềm ở người do dạng đột biến nào gây ra?",
    "options": [
      "Đột biến thay thế một cặp nucleotide ở gene mã hóa chuỗi β của hemoglobin, làm glutamic acid bị thay bằng valine",
      "Đột biến thêm một NST số 21",
      "Đột biến mất một đoạn NST số 5",
      "Đột biến mất một NST giới tính"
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
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tư vấn di truyền y học có vai trò chủ yếu là:",
    "options": [
      "Chẩn đoán, cho lời khuyên về khả năng xuất hiện bệnh di truyền ở đời con để hạn chế sinh con mắc bệnh",
      "Thay đổi kiểu gene của người bệnh",
      "Làm tăng tần số đột biến gene để chọn lọc",
      "Chữa khỏi hoàn toàn mọi bệnh di truyền"
    ],
    "correctIndex": 0,
    "hint": "Tư vấn di truyền không chữa bệnh mà dự đoán nguy cơ và đưa ra lời khuyên.",
    "explanation": "Tư vấn di truyền thực hiện chẩn đoán (lập phả hệ, xét nghiệm NST, DNA), dự đoán khả năng bệnh di truyền xuất hiện ở đời con và cho lời khuyên về việc kết hôn, sinh con, giúp hạn chế sinh con mắc bệnh nặng. Kĩ thuật này không chữa khỏi bệnh, không thay đổi kiểu gene và không làm tăng đột biến. Các lĩnh vực chữa trị gene thuộc liệu pháp gene."
  },
  {
    "id": "B12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "application",
    "difficulty": "medium",
    "question": "Người có bộ NST 44A + XXY (47 NST) mắc hội chứng nào và có biểu hiện gì?",
    "options": [
      "Hội chứng Down: chậm phát triển trí tuệ",
      "Hội chứng Turner: nữ, lùn, cổ ngắn, vô sinh",
      "Hội chứng Klinefelter: nam, tinh hoàn nhỏ, thường vô sinh",
      "Hội chứng siêu nữ: nữ có buồng trứng phát triển kém"
    ],
    "correctIndex": 2,
    "hint": "Có NST Y nên là nam; thừa một NST X.",
    "explanation": "Người có kiểu NST giới tính XXY là hội chứng Klinefelter (thể ba ở cặp NST giới tính): có kiểu hình nam, nhưng tinh hoàn nhỏ, ít hoặc không có tinh trùng nên thường vô sinh, chân tay dài, có thể chậm phát triển trí tuệ. Hội chứng Turner là XO, Down là thể ba NST số 21, siêu nữ là XXX. Dựa vào có hay không có NST Y và số NST X để phân biệt nhanh các hội chứng."
  },
  {
    "id": "B12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "theory",
    "difficulty": "medium",
    "question": "Kĩ thuật nào sau đây được dùng để phát hiện sớm hội chứng Down ở thai nhi trước khi sinh?",
    "options": [
      "Xét nghiệm nhóm máu của mẹ",
      "Đo thân nhiệt của thai phụ",
      "Chọc dò dịch ối hoặc sinh thiết nhau thai để phân tích bộ NST",
      "Tiêm vaccine cho thai phụ"
    ],
    "correctIndex": 2,
    "hint": "Cần lấy tế bào của thai nhi để quan sát bộ NST.",
    "explanation": "Chọc dò dịch ối (hoặc sinh thiết nhau thai) lấy tế bào thai nhi, nuôi cấy và phân tích bộ NST để phát hiện các bất thường như thể ba NST 21 (hội chứng Down). Ngoài ra còn có sàng lọc bằng siêu âm và xét nghiệm máu mẹ (NIPT). Đo thân nhiệt, xét nghiệm nhóm máu của mẹ hay tiêm vaccine không cho biết bất thường NST ở thai nhi."
  },
  {
    "id": "B12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "theory",
    "difficulty": "medium",
    "question": "Liệu pháp gene là kĩ thuật chữa bệnh bằng cách:",
    "options": [
      "Đưa gene lành vào cơ thể người bệnh để thay thế hoặc bổ sung gene bị đột biến",
      "Cho người bệnh uống thuốc kháng sinh liều cao",
      "Chiếu xạ để gây đột biến ngược",
      "Loại bỏ toàn bộ NST bị đột biến khỏi tế bào"
    ],
    "correctIndex": 0,
    "hint": "Mục tiêu là phục hồi chức năng của gene bị hỏng.",
    "explanation": "Liệu pháp gene là kĩ thuật chữa bệnh bằng cách đưa gene lành (thường dùng virus làm thể truyền) vào tế bào người bệnh để thay thế gene bệnh hoặc bổ sung chức năng cho gene bị đột biến. Nhiều thử nghiệm đã thành công với một số bệnh như suy giảm miễn dịch di truyền. Kháng sinh không tác động lên gene; loại bỏ cả NST hoặc chiếu xạ gây đột biến ngược đều không phải liệu pháp gene."
  },
  {
    "id": "B12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cặp vợ chồng bình thường sinh con đầu bị bệnh phenylketon niệu (do allele lặn trên NST thường). Xác suất họ sinh đứa con thứ hai là con trai bị bệnh là:",
    "options": [
      "3/8",
      "1/4",
      "1/2",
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
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cặp vợ chồng bình thường sinh con trai bị máu khó đông (allele lặn h trên X) và đồng thời mắc hội chứng Klinefelter (kiểu gene XhXhY). Biết không có đột biến gene và người mẹ có kiểu gene XHXh, người bố XHY. Rối loạn phân bào xảy ra ở:",
    "options": [
      "Giảm phân II ở người mẹ",
      "Giảm phân I ở người mẹ",
      "Giảm phân I ở người bố",
      "Giảm phân II ở người bố"
    ],
    "correctIndex": 0,
    "hint": "Y đến từ bố; cặp XhXh phải đến từ mẹ; xét xem hai NST X giống nhau (cùng mang Xh) là hai chromatid chị em hay hai NST tương đồng.",
    "explanation": "Người bố cho giao tử Y bình thường nên hai NST Xh đều đến từ mẹ (kiểu gene XHXh). Để giao tử của mẹ mang hai NST X giống nhau (XhXh), cặp XH và Xh phải phân li bình thường ở giảm phân I, còn ở giảm phân II hai chromatid chị em của Xh không tách nhau. Nếu rối loạn ở giảm phân I thì giao tử mẹ sẽ là XHXh. Người bố XHY không thể cho giao tử có Xh, do đó rối loạn không thuộc người bố."
  },
  {
    "id": "B12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bệnh phenylketon niệu do allele lặn trên NST thường; tần số người bị bệnh trong quần thể cân bằng là 1/10000. Người vợ bình thường có em trai bị bệnh (bố mẹ bình thường) kết hôn với người chồng bình thường ngẫu nhiên trong quần thể. Xác suất sinh con đầu lòng bị bệnh xấp xỉ là:",
    "options": [
      "0,5%",
      "0,0099%",
      "0,33%",
      "1,98%"
    ],
    "correctIndex": 2,
    "hint": "Vợ là Aa với xác suất 2/3. Chồng bình thường là Aa với xác suất 2pq/(p² + 2pq).",
    "explanation": "Vợ bình thường có bố mẹ Aa (vì có em bị bệnh) nên Aa với xác suất 2/3. Trong quần thể q² = 1/10000 ⇒ q = 0,01, p = 0,99. Xác suất chồng bình thường là Aa = 2pq/(p² + 2pq) = 0,0198/0,9999 ≈ 0,0198. Con bị bệnh nếu cả hai Aa và con aa: 2/3 × 0,0198 × 1/4 ≈ 0,0033 = 0,33%. Phương án 1,98% chỉ là xác suất chồng mang gene bệnh. Phương án 0,0099% là q²/... không đúng. Phương án 0,5% không có cơ sở tính toán."
  },
  {
    "id": "B12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Di truyền y học & bệnh di truyền ở người",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Allele đột biến HbS gây bệnh hồng cầu hình liềm (ở thể đồng hợp HbS/HbS) vẫn tồn tại với tần số khá cao ở những vùng có bệnh sốt rét. Nguyên nhân chủ yếu là:",
    "options": [
      "HbS giúp hồng cầu bị kí sinh trùng sốt rét phá hủy nhanh hơn",
      "Đột biến HbS xuất hiện nhiều hơn ở vùng có sốt rét",
      "HbS là allele trội làm tăng sức sống ở mọi môi trường",
      "Thể dị hợp HbA/HbS có sức đề kháng với bệnh sốt rét nên được chọn lọc tự nhiên giữ lại trong môi trường có sốt rét"
    ],
    "correctIndex": 3,
    "hint": "Trong môi trường có sốt rét, kiểu gene dị hợp có lợi thế thích nghi.",
    "explanation": "Ở vùng sốt rét, thể đồng hợp HbA/HbA dễ bị sốt rét nặng, thể đồng hợp HbS/HbS mắc bệnh thiếu máu hồng cầu hình liềm nặng, nhưng thể dị hợp HbA/HbS chỉ thiếu máu nhẹ và kháng được sốt rét nên có sức sống cao nhất. Chọn lọc cân bằng này duy trì cả hai allele trong quần thể (ưu thế dị hợp). HbS không phải allele trội hoàn toàn gây tăng sức sống ở mọi môi trường và không làm tăng tốc độ đột biến ở vùng có sốt rét."
  },
  {
    "id": "B12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cánh dơi, tay người, chi trước của mèo là ví dụ về:",
    "options": [
      "Cơ quan thoái hóa",
      "Cơ quan có nguồn gốc khác nhau nhưng chức năng giống nhau",
      "Cơ quan tương đồng, phản ánh tiến hóa phân li",
      "Cơ quan tương tự, phản ánh tiến hóa đồng quy"
    ],
    "correctIndex": 2,
    "hint": "Các cơ quan có cùng nguồn gốc nhưng thực hiện chức năng khác nhau.",
    "explanation": "Cánh dơi, tay người, chi trước của mèo có cùng nguồn gốc (cùng xuất phát từ chi trước của tổ tiên chung) với kiểu cấu tạo xương giống nhau nhưng thực hiện các chức năng khác nhau; đó là cơ quan tương đồng, phản ánh sự tiến hóa phân li (các loài thích nghi với môi trường khác nhau). Cơ quan tương tự có chức năng giống nhau nhưng nguồn gốc khác nhau (như cánh chim và cánh côn trùng)."
  },
  {
    "id": "B12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cánh của chim và cánh của côn trùng là ví dụ về:",
    "options": [
      "Cơ quan tương đồng, phản ánh tiến hóa phân li",
      "Cơ quan tương tự, phản ánh sự tiến hóa đồng quy",
      "Bằng chứng tế bào học",
      "Cơ quan thoái hóa"
    ],
    "correctIndex": 1,
    "hint": "Hai cơ quan thực hiện chức năng bay nhưng cấu tạo và nguồn gốc khác nhau.",
    "explanation": "Cánh chim có nguồn gốc từ chi trước (có xương), cánh côn trùng là phần mở rộng của vỏ cơ thể (không có xương), nhưng cùng thực hiện chức năng bay nên đó là các cơ quan tương tự, phản ánh sự tiến hóa đồng quy (thích nghi với cùng điều kiện sống). Cơ quan tương đồng thì nguồn gốc giống nhau, cơ quan thoái hóa là cơ quan còn dấu vết nhưng mất chức năng ban đầu."
  },
  {
    "id": "B12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ quan nào sau đây ở người được coi là cơ quan thoái hóa?",
    "options": [
      "Ruột thừa",
      "Tim",
      "Gan",
      "Phổi"
    ],
    "correctIndex": 0,
    "hint": "Cơ quan thoái hóa là cơ quan phát triển không đầy đủ, mất chức năng ban đầu so với tổ tiên.",
    "explanation": "Ruột thừa ở người là cơ quan thoái hóa: ở động vật ăn thực vật (như thỏ) nó là túi manh tràng lớn tiêu hóa cellulose, còn ở người nó nhỏ và gần như mất chức năng tiêu hóa. Các cơ quan thoái hóa khác ở người có xương cụt, răng khôn, nếp thịt ở khóe mắt. Tim, phổi, gan đều hoạt động đầy đủ chức năng nên không phải cơ quan thoái hóa."
  },
  {
    "id": "B12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dựa vào bằng chứng sinh học phân tử (so sánh trình tự DNA, protein), loài nào sau đây có quan hệ họ hàng gần gũi nhất với loài người?",
    "options": [
      "Tinh tinh",
      "Khỉ Rhesus",
      "Đười ươi",
      "Khỉ đột"
    ],
    "correctIndex": 0,
    "hint": "Loài có trình tự DNA và protein giống người nhiều nhất thì có quan hệ gần nhất.",
    "explanation": "So sánh trình tự DNA cho thấy DNA của người và tinh tinh giống nhau khoảng 98,8%, cao hơn so với khỉ đột, đười ươi và khỉ Rhesus. Do đó tinh tinh có quan hệ họ hàng gần với người nhất trong các loài được nêu. Mức độ giống nhau về DNA và protein càng cao thì thời điểm phân li từ tổ tiên chung càng gần, đó là cơ sở xây dựng cây phát sinh chủng loại."
  },
  {
    "id": "B12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồng vị phóng xạ 14C có chu kì bán rã 5730 năm. Một mẫu hóa thạch còn 25% lượng 14C so với mẫu sinh vật còn sống. Tuổi của mẫu hóa thạch là:",
    "options": [
      "11460 năm",
      "5730 năm",
      "17190 năm",
      "22920 năm"
    ],
    "correctIndex": 0,
    "hint": "25% = (1/2)²; số chu kì bán rã đã trôi qua là 2.",
    "explanation": "Lượng 14C còn lại = 25% = (1/2)² nên đã trải qua 2 chu kì bán rã. Tuổi = 2 × 5730 = 11460 năm. Phương án 5730 năm ứng với còn 50%. Phương án 17190 năm ứng với còn 12,5% (3 chu kì). Phương án 22920 năm ứng với còn 6,25% (4 chu kì). Phương pháp này dùng được cho mẫu vật có tuổi không quá khoảng 50000 năm."
  },
  {
    "id": "B12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hệ động, thực vật trên các đảo đại dương thường có nhiều loài đặc hữu so với đất liền. Điều này được giải thích chủ yếu là do:",
    "options": [
      "Sinh vật trên đảo không chịu tác dụng của chọn lọc tự nhiên",
      "Quần thể trên đảo bị cách li với đất liền trong thời gian dài, chịu chọn lọc theo điều kiện riêng nên hình thành các loài mới",
      "Đất trên đảo có nhiều khoáng chất gây đột biến",
      "Sinh vật trên đảo không có kẻ thù"
    ],
    "correctIndex": 1,
    "hint": "Cách li địa lí là điều kiện thúc đẩy phân hóa vốn gene giữa các quần thể.",
    "explanation": "Các đảo đại dương hình thành độc lập, sinh vật di cư đến bị cách li địa lí lâu dài với đất liền, chịu tác động của chọn lọc tự nhiên theo điều kiện riêng và phân hóa vốn gene, dẫn đến hình thành loài đặc hữu (ví dụ chim sẻ ở quần đảo Galápagos). Các phương án khác không đúng: chọn lọc tự nhiên vẫn tác động trên đảo, và đất trên đảo không gây ra đột biến đặc biệt."
  },
  {
    "id": "B12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phôi của các loài động vật có xương sống ở giai đoạn đầu có nhiều điểm giống nhau (ví dụ có khe mang, đuôi). Điều này chứng tỏ:",
    "options": [
      "Các loài này có nguồn gốc chung",
      "Các loài này sống trong cùng một môi trường",
      "Các loài này không có sự tiến hóa",
      "Các loài này có cùng số lượng NST"
    ],
    "correctIndex": 0,
    "hint": "Sự giống nhau trong giai đoạn phát triển phôi phản ánh mối quan hệ nguồn gốc.",
    "explanation": "Sự giống nhau trong các giai đoạn phát triển phôi sớm của các loài động vật có xương sống (cá, lưỡng cư, bò sát, chim, thú, người đều có khe mang, đuôi ở giai đoạn đầu) là bằng chứng phôi sinh học cho thấy chúng có nguồn gốc chung. Các giai đoạn muộn sự khác biệt mới rõ hơn. Số lượng NST và môi trường sống không được dùng để giải thích đặc điểm này."
  },
  {
    "id": "B12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lớp đá chứa đồng vị phóng xạ có chu kì bán rã 0,7 tỉ năm. Phân tích cho thấy tỉ lệ nguyên tử đồng vị mẹ : nguyên tử đồng vị con bền là 1 : 7. Tuổi của lớp đá là:",
    "options": [
      "4,9 tỉ năm",
      "2,1 tỉ năm",
      "1,4 tỉ năm",
      "0,7 tỉ năm"
    ],
    "correctIndex": 1,
    "hint": "Tỉ lệ 1 : 7 nghĩa là đồng vị mẹ còn lại 1/8 so với lượng ban đầu.",
    "explanation": "Tỉ lệ mẹ : con = 1 : 7 nghĩa là trong tổng 8 phần (ban đầu) còn 1 phần là đồng vị mẹ, tức còn lại 1/8 = (1/2)³ so với ban đầu. Số chu kì bán rã = 3 nên tuổi = 3 × 0,7 = 2,1 tỉ năm. Phương án 1,4 tỉ năm ứng với 2 chu kì (còn 1/4, tỉ lệ 1 : 3). Phương án 0,7 tỉ năm ứng với 1 chu kì (tỉ lệ 1 : 1). Phương án 4,9 tỉ năm ứng với 7 chu kì, do nhầm tỉ lệ 1 : 7 là số chu kì."
  },
  {
    "id": "B12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các cặp cơ quan: (1) tay người và chi trước của mèo; (2) cánh chim và cánh côn trùng; (3) gai xương rồng và gai hoa hồng; (4) vây ngực cá voi và chi trước của chó; (5) mang cá và mang tôm. Số cặp cơ quan tương đồng là:",
    "options": [
      "1",
      "3",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Cơ quan tương đồng có cùng nguồn gốc phôi và cùng cấu trúc cơ bản, dù chức năng có thể khác nhau.",
    "explanation": "Cặp (1) và (4) đều là chi trước của động vật có xương sống có cùng nguồn gốc, kiểu cấu tạo xương giống nhau nên là cơ quan tương đồng. Cặp (2) cánh chim (chi trước) và cánh côn trùng (mở rộng của vỏ cơ thể) là cơ quan tương tự. Cặp (3) gai xương rồng (lá biến đổi) và gai hoa hồng (do biểu bì phát triển) nguồn gốc khác nhau nên tương tự. Cặp (5) mang cá và mang tôm khác nguồn gốc nên tương tự. Vậy có 2 cặp tương đồng."
  },
  {
    "id": "B12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bằng chứng tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số liệu giả định về số amino acid khác nhau ở chuỗi β của hemoglobin so với người: tinh tinh 0, khỉ đột 1, khỉ Rhesus 8, lợn 10. Thứ tự các loài từ gần gũi nhất đến xa nhất với người là:",
    "options": [
      "Tinh tinh, khỉ đột, khỉ Rhesus, lợn",
      "Khỉ đột, tinh tinh, lợn, khỉ Rhesus",
      "Lợn, khỉ Rhesus, khỉ đột, tinh tinh",
      "Khỉ Rhesus, lợn, tinh tinh, khỉ đột"
    ],
    "correctIndex": 0,
    "hint": "Số amino acid khác biệt càng ít thì quan hệ họ hàng càng gần.",
    "explanation": "Số amino acid khác nhau so với người càng ít thì trình tự protein càng giống nhau, loài đó càng có quan hệ gần với người (thời gian phân li từ tổ tiên chung càng muộn). Sắp xếp theo số amino acid khác nhau tăng dần: tinh tinh (0) < khỉ đột (1) < khỉ Rhesus (8) < lợn (10). Do đó thứ tự gần đến xa là tinh tinh, khỉ đột, khỉ Rhesus, lợn. Các phương án còn lại đảo ngược hoặc xáo trộn thứ tự này."
  },
  {
    "id": "B12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo Lamarck, nguyên nhân chủ yếu làm cho sinh vật biến đổi dần dần là:",
    "options": [
      "Đột biến và giao phối ngẫu nhiên",
      "Các yếu tố ngẫu nhiên và di - nhập gene",
      "Chọn lọc tự nhiên tác động lên biến dị cá thể",
      "Ngoại cảnh thay đổi chậm chạp, tập quán hoạt động của động vật (sử dụng hay không sử dụng cơ quan) và các đặc điểm thu được di truyền cho đời sau"
    ],
    "correctIndex": 3,
    "hint": "Lamarck cho rằng các đặc điểm thu được trong đời sống cá thể có thể di truyền.",
    "explanation": "Lamarck cho rằng ngoại cảnh thay đổi chậm làm sinh vật biến đổi theo hướng thích nghi; ở động vật, tập quán hoạt động (sử dụng thường xuyên thì cơ quan phát triển, không sử dụng thì tiêu giảm) tạo ra các đặc điểm thu được và di truyền cho đời sau. Quan điểm này không được chấp nhận vì tính trạng thu được trong đời cá thể (thường biến) không di truyền. Chọn lọc tự nhiên là quan điểm của Darwin, đột biến và di - nhập gene là nội dung thuyết tiến hóa hiện đại."
  },
  {
    "id": "B12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo Darwin, nguyên nhân chủ yếu hình thành các đặc điểm thích nghi và hình thành loài mới là:",
    "options": [
      "Sử dụng và không sử dụng cơ quan",
      "Đột biến gene và giao phối ngẫu nhiên",
      "Chọn lọc tự nhiên tác động lên các biến dị cá thể di truyền được",
      "Sự biến đổi của ngoại cảnh trực tiếp làm biến đổi sinh vật"
    ],
    "correctIndex": 2,
    "hint": "Darwin nhấn mạnh vai trò của biến dị cá thể và quá trình chọn lọc.",
    "explanation": "Theo Darwin, chọn lọc tự nhiên (CLTN) giữ lại các cá thể mang biến dị có lợi, đào thải các cá thể mang biến dị bất lợi; biến dị cá thể xuất hiện ngẫu nhiên theo nhiều hướng và di truyền được, chọn lọc tích lũy qua nhiều thế hệ tạo ra đặc điểm thích nghi và loài mới. Darwin chưa biết cơ sở di truyền của biến dị (đột biến, gene), nên chưa giải thích được đầy đủ. Các phương án khác là quan điểm của Lamarck hoặc của thuyết tiến hóa tổng hợp."
  },
  {
    "id": "B12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố nào sau đây không phải là nhân tố tiến hóa theo thuyết tiến hóa tổng hợp hiện đại?",
    "options": [
      "Phiêu bạt di truyền",
      "Giao phối ngẫu nhiên",
      "Đột biến",
      "Chọn lọc tự nhiên"
    ],
    "correctIndex": 1,
    "hint": "Nhân tố tiến hóa là nhân tố làm thay đổi tần số allele hoặc thành phần kiểu gene của quần thể.",
    "explanation": "Các nhân tố tiến hóa gồm đột biến, di - nhập gene, chọn lọc tự nhiên, các yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối không ngẫu nhiên. Giao phối ngẫu nhiên không làm thay đổi tần số allele và duy trì trạng thái cân bằng di truyền nên không phải nhân tố tiến hóa; nó chỉ tạo biến dị tổ hợp, cung cấp nguyên liệu thứ cấp."
  },
  {
    "id": "B12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vai trò chủ yếu của đột biến đối với quá trình tiến hóa là:",
    "options": [
      "Loại bỏ các allele có hại ra khỏi quần thể",
      "Tạo ra các biến dị tổ hợp",
      "Cung cấp nguyên liệu sơ cấp cho tiến hóa, làm thay đổi tần số allele rất chậm",
      "Định hướng quá trình tiến hóa"
    ],
    "correctIndex": 2,
    "hint": "Đột biến tạo allele mới, nhưng tần số đột biến của từng gene rất thấp.",
    "explanation": "Đột biến tạo ra các allele mới (nguyên liệu sơ cấp), tuy nhiên tần số đột biến của mỗi gene rất thấp (10⁻⁶ - 10⁻⁴) nên tốc độ làm thay đổi tần số allele rất chậm. Đột biến vô hướng, không định hướng tiến hóa; việc định hướng do chọn lọc tự nhiên. Biến dị tổ hợp (nguyên liệu thứ cấp) do giao phối tạo ra. Việc loại bỏ allele có hại chủ yếu do chọn lọc tự nhiên chứ không phải đột biến."
  },
  {
    "id": "B12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Quần thể A có 400 cá thể, tần số allele A là 0,8. Có 100 cá thể từ quần thể B (tần số allele A là 0,3) nhập cư vào A và hòa nhập hoàn toàn. Tần số allele A của quần thể A sau nhập cư là:",
    "options": [
      "0,75",
      "0,6",
      "0,7",
      "0,55"
    ],
    "correctIndex": 2,
    "hint": "Tần số mới = tổng số allele A / tổng số allele; mỗi cá thể mang số allele như nhau nên có thể tính theo số cá thể.",
    "explanation": "Số allele A (tính theo cá thể, mỗi cá thể có 2 allele nên hệ số 2 chung bị triệt tiêu): ở A: 400 × 0,8 = 320; ở B: 100 × 0,3 = 30. Tổng allele A = 350 trên tổng 500 cá thể, nên tần số A = 350/500 = 0,7. Phương án 0,55 là trung bình cộng đơn giản (0,8 + 0,3)/2 không xét kích thước quần thể. Phương án 0,6 và 0,75 là kết quả của tính sai trọng số."
  },
  {
    "id": "B12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố tiến hóa nào làm thay đổi tần số allele và thành phần kiểu gene của quần thể một cách ngẫu nhiên, đặc biệt mạnh ở quần thể có kích thước nhỏ?",
    "options": [
      "Phiêu bạt di truyền (các yếu tố ngẫu nhiên)",
      "Giao phối ngẫu nhiên",
      "Đột biến thuận",
      "Chọn lọc tự nhiên"
    ],
    "correctIndex": 0,
    "hint": "Nhân tố này không có hướng xác định, có thể làm mất allele có lợi.",
    "explanation": "Phiêu bạt di truyền là sự thay đổi tần số allele do các yếu tố ngẫu nhiên (thiên tai, dịch bệnh, thắt cổ chai quần thể) làm giảm số lượng cá thể nên có thể làm mất hẳn một allele (kể cả allele có lợi) hoặc cố định allele có hại. Tác động mạnh ở quần thể nhỏ. Chọn lọc tự nhiên có hướng xác định theo sức sống, giao phối ngẫu nhiên không làm thay đổi tần số allele."
  },
  {
    "id": "B12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quần thể gồm 500000 cá thể lưỡng bội. Tần số đột biến A → a ở mỗi giao tử là 10⁻⁵. Số allele a mới xuất hiện ở mỗi thế hệ do đột biến là:",
    "options": [
      "1",
      "10",
      "100",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Số giao tử (số allele) = 2 × số cá thể; số allele đột biến = số allele × tần số đột biến.",
    "explanation": "Số allele A cần xét = 2 × 500000 = 10⁶. Số allele a mới do đột biến = 10⁶ × 10⁻⁵ = 10. Phương án 5 nhầm khi dùng 500000 × 10⁻⁵ (quên nhân 2 vì mỗi cá thể lưỡng bội có 2 allele). Phương án 1 và 100 là sai bậc 10. Mặc dù tần số đột biến thấp, nhưng với quần thể lớn và số gene nhiều, số đột biến xuất hiện vẫn đủ lớn làm nguyên liệu cho tiến hóa."
  },
  {
    "id": "B12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một quần thể lớn, tần số allele a là 0,2. Đột biến A → a xảy ra với tần số u = 10⁻³ ở mỗi thế hệ (bỏ qua đột biến ngược, chọn lọc, di - nhập gene và phiêu bạt). Tần số allele a ở thế hệ kế tiếp xấp xỉ là:",
    "options": [
      "0,2008",
      "0,201",
      "0,2016",
      "0,2002"
    ],
    "correctIndex": 0,
    "hint": "Lượng allele a tăng thêm = u × tần số allele A (p = 1 − q).",
    "explanation": "p = 1 − 0,2 = 0,8. Số allele a tăng thêm = u × p = 10⁻³ × 0,8 = 0,0008. Tần số a ở thế hệ sau q₁ = q₀ + u·p = 0,2 + 0,0008 = 0,2008. Phương án 0,201 là kết quả khi làm tròn không chính xác. Phương án 0,2002 do dùng u × q = 0,0002. Phương án 0,2016 là dùng u × p × 2 (nhân thừa 2)."
  },
  {
    "id": "B12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể rất nhỏ gồm 4 cá thể lưỡng bội đều có kiểu gene Aa (A = a = 0,5). Giả sử vốn gene thế hệ sau gồm 8 allele được chọn ngẫu nhiên độc lập từ vốn gene hiện tại. Xác suất để sau một thế hệ quần thể chỉ còn một loại allele (A hoặc a bị mất hoàn toàn) là:",
    "options": [
      "1/128",
      "1/64",
      "1/256",
      "1/32"
    ],
    "correctIndex": 0,
    "hint": "Xác suất cả 8 allele đều là A bằng (1/2)⁸; tính tương tự cho a rồi cộng.",
    "explanation": "Xác suất cả 8 allele đều là A là (1/2)⁸ = 1/256; xác suất cả 8 allele đều là a cũng là 1/256. Hai biến cố này loại trừ nhau nên xác suất mất hoàn toàn một allele (quần thể chỉ còn một loại) = 2/256 = 1/128. Phương án 1/256 chỉ tính một trong hai allele. Phương án 1/64 và 1/32 là kết quả của việc dùng số mũ nhỏ hơn (6 hoặc 5), không đúng với 8 allele. Ví dụ này cho thấy quần thể nhỏ dễ mất allele do phiêu bạt di truyền."
  },
  {
    "id": "B12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Học thuyết tiến hóa & các nhân tố tiến hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho các nhân tố: (1) đột biến; (2) chọn lọc tự nhiên; (3) di - nhập gene; (4) giao phối không ngẫu nhiên; (5) phiêu bạt di truyền. Có bao nhiêu nhân tố làm thay đổi tần số allele của quần thể theo hướng không xác định?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Loại chọn lọc tự nhiên (có hướng) và giao phối không ngẫu nhiên (không làm đổi tần số allele).",
    "explanation": "Đột biến, di - nhập gene và phiêu bạt di truyền đều làm thay đổi tần số allele một cách vô hướng (không theo hướng xác định). Chọn lọc tự nhiên làm thay đổi tần số allele theo hướng xác định (tăng allele thích nghi). Giao phối không ngẫu nhiên (tự phối, giao phối cận huyết) chỉ làm thay đổi thành phần kiểu gene (tăng đồng hợp), không làm thay đổi tần số allele. Vậy có 3 nhân tố: (1), (3), (5)."
  },
  {
    "id": "B12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Theo thuyết tiến hóa tổng hợp hiện đại, chọn lọc tự nhiên tác động trực tiếp lên đối tượng nào của quần thể?",
    "options": [
      "Trình tự nuclêôtit trên mARN",
      "Các bào quan trong tế bào chất",
      "Kiểu hình của các cá thể",
      "Từng alen riêng lẻ nằm trong nhân tế bào"
    ],
    "correctIndex": 2,
    "hint": "Môi trường sàng lọc các cá thể dựa trên các đặc điểm biểu hiện ra bên ngoài.",
    "explanation": "Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình, qua đó gián tiếp làm biến đổi tần số kiểu gen và tần số alen của quần thể."
  },
  {
    "id": "B12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Vai trò độc đáo nhất của chọn lọc tự nhiên so với các nhân tố tiến hóa khác (đột biến, phiêu bạt di truyền, di - nhập gene) là gì?",
    "options": [
      "Làm thay đổi tần số alen một cách hoàn toàn ngẫu nhiên",
      "Chỉ làm tăng tần số các alen lặn có hại",
      "Tạo ra nguồn biến dị sơ cấp cho quần thể",
      "Quy định chiều hướng tiến hóa và tạo nên các đặc điểm thích nghi hợp lí"
    ],
    "correctIndex": 3,
    "hint": "Đây là nhân tố tiến hóa có hướng duy nhất.",
    "explanation": "Chọn lọc tự nhiên sàng lọc những kiểu hình thích nghi với môi trường, quy định chiều hướng và nhịp điệu tiến hóa."
  },
  {
    "id": "B12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "medium",
    "question": "So sánh tốc độ loại bỏ alen lặn gây hại (aa) và alen trội gây hại (AA, Aa) ra khỏi quần thể ngẫu phối dưới tác động của chọn lọc tự nhiên:",
    "options": [
      "Hai loại alen bị loại bỏ với tốc độ như nhau",
      "Chọn lọc tự nhiên không thể tác động lên alen trội",
      "Alen lặn gây hại bị loại bỏ nhanh hơn vì luôn biểu hiện ra kiểu hình",
      "Alen trội gây hại bị loại bỏ nhanh hơn vì biểu hiện ngay ở kiểu hình dị hợp Aa"
    ],
    "correctIndex": 3,
    "hint": "Alen lặn có thể 'ẩn nấp' trong thể dị hợp Aa mà không bị đào thải.",
    "explanation": "Chọn lọc tự nhiên không thể loại bỏ hoàn toàn alen lặn ra khỏi quần thể vì alen lặn tồn tại ở trạng thái dị hợp Aa có kiểu hình bình thường."
  },
  {
    "id": "B12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hình thức chọn lọc nào giữ lại các cá thể mang giá trị tính trạng trung bình và đào thải các cá thể mang tính trạng cực đoan khi điều kiện môi trường ổn định?",
    "options": [
      "Chọn lọc ngẫu nhiên",
      "Chọn lọc vận động (Directional selection)",
      "Chọn lọc phân hóa (Disruptive selection)",
      "Chọn lọc ổn định (Stabilizing selection)"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: cân nặng trẻ sơ sinh ở mức trung bình có tỉ lệ sống sót cao nhất.",
    "explanation": "Chọn lọc ổn định bảo tồn tính trạng trung bình phù hợp với môi trường ít thay đổi."
  },
  {
    "id": "B12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hiện tượng hóa đen công nghiệp ở loài bướm Biston betularia tại Anh (tỉ lệ bướm thân đen tăng mạnh khi thân cây bạch dương bị khói bụi làm đen) là ví dụ kinh điển của:",
    "options": [
      "Phiêu bạt di truyền",
      "Chọn lọc ổn định",
      "Giao phối không ngẫu nhiên",
      "Chọn lọc vận động (chuyển dịch theo một hướng)"
    ],
    "correctIndex": 3,
    "hint": "Môi trường thay đổi theo một hướng làm thay đổi hướng có lợi của kiểu hình.",
    "explanation": "Khi thân cây sẫm màu, bướm đen ít bị chim ăn thịt phát hiện nên sống sót và sinh sản nhiều hơn."
  },
  {
    "id": "B12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong y học, việc lạm dụng thuốc kháng sinh liều thấp hoặc không đủ liệu trình làm xuất hiện nhanh các chủng vi khuẩn kháng thuốc là do:",
    "options": [
      "Cơ thể người tự sản sinh ra vi khuẩn kháng thuốc",
      "Vi khuẩn tự học cách chống lại thuốc trong một đêm",
      "Thuốc kháng sinh đóng vai trò là tác nhân chọn lọc tự nhiên giữ lại và nhân lên các đột biến kháng thuốc vốn đã có sẵn trong quần thể vi khuẩn",
      "Thuốc kháng sinh trực tiếp biến đổi tất cả vi khuẩn thường thành vi khuẩn kháng thuốc"
    ],
    "correctIndex": 2,
    "hint": "Chọn lọc tự nhiên không tạo ra đột biến mới mà chỉ sàng lọc biến dị có sẵn.",
    "explanation": "Các cá thể vi khuẩn mang gen kháng thuốc sống sót qua đợt điều trị và nhanh chóng sinh sản thành quần thể kháng thuốc."
  },
  {
    "id": "B12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể ngẫu phối có cấu trúc di truyền ban đầu: 0,25 AA : 0,50 Aa : 0,25 aa. Nếu chọn lọc tự nhiên chống lại hoàn toàn kiểu gen đồng hợp lặn (aa không có khả năng sinh sản), tần số alen a ở thế hệ tiếp theo (F₁) là:",
    "options": [
      "0",
      "1/3 (≈ 0,333)",
      "0,25",
      "0,5"
    ],
    "correctIndex": 1,
    "hint": "Loại bỏ 0,25 aa, chuẩn hóa lại tỉ lệ 0,25 AA + 0,50 Aa = 0,75 thành 1/3 AA : 2/3 Aa.",
    "explanation": "Quần thể còn lại sau chọn lọc: (1/3) AA : (2/3) Aa. Do đó tần số alen a = (2/3)/2 = 1/3."
  },
  {
    "id": "B12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với bài toán trên (loại bỏ hoàn toàn kiểu gen lặn aa), nếu ban đầu p(A) = 0,5 và q(a) = 0,5, sau n thế hệ chọn lọc tần số alen a giảm theo công thức qₙ = q₀ / (1 + n·q₀). Sau 3 thế hệ chọn lọc, tần số alen a là:",
    "options": [
      "0,25 (1/4)",
      "0,1 (1/10)",
      "0,125 (1/8)",
      "0,2 (1/5)"
    ],
    "correctIndex": 3,
    "hint": "Thay q₀ = 0,5 và n = 3 vào công thức qₙ = 0,5 / (1 + 3 × 0,5).",
    "explanation": "q₃ = 0,5 / (1 + 1,5) = 0,5 / 2,5 = 0,2."
  },
  {
    "id": "B12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao ở vùng có dịch sốt rét lưu hành, alen gây bệnh thiếu máu hồng cầu hình liềm (lặn, gây chết ở thể đồng hợp) vẫn được duy trì với tần số tương đối cao?",
    "options": [
      "Do giao phối cận huyết",
      "Do chọn lọc tự nhiên ưu tiên kiểu gen đồng hợp lặn",
      "Do đột biến xảy ra ở 50% dân số mỗi thế hệ",
      "Do ưu thế dị hợp tử: người mang kiểu gen dị hợp vừa không bị thiếu máu nặng vừa có khả năng đề kháng bệnh sốt rét tốt hơn"
    ],
    "correctIndex": 3,
    "hint": "Chọn lọc cân bằng (Balancing selection) bảo vệ thể dị hợp.",
    "explanation": "Thể dị hợp có giá trị thích nghi cao nhất trong vùng sốt rét nên cả hai alen cùng được duy trì."
  },
  {
    "id": "B12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn lọc tự nhiên",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phát biểu nào sau đây KHÔNG đúng về chọn lọc tự nhiên theo quan niệm hiện đại?",
    "options": [
      "Chọn lọc tự nhiên chỉ tác động ở cấp độ phân tử ADN mà không tác động ở cấp độ cá thể và quần thể",
      "Chọn lọc tự nhiên làm thay đổi tần số alen và thành phần kiểu gen theo một hướng xác định",
      "Tốc độ thay đổi tần số alen phụ thuộc vào áp lực chọn lọc và tính trội/lặn của alen",
      "Chọn lọc tự nhiên thực chất là quá trình phân hóa khả năng sống sót và sinh sản của các kiểu gen khác nhau"
    ],
    "correctIndex": 0,
    "hint": "Đơn vị tác động chủ yếu của CLTN là cá thể và quần thể.",
    "explanation": "CLTN tác động trực tiếp lên kiểu hình của cá thể và làm biến đổi vốn gen của quần thể."
  },
  {
    "id": "B12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiêu chuẩn quan trọng nhất để phân biệt hai loài sinh vật có quan hệ gần gũi giao phối hữu tính là gì?",
    "options": [
      "Tiêu chuẩn hình thái",
      "Tiêu chuẩn cách li sinh sản",
      "Tiêu chuẩn màu sắc lông",
      "Tiêu chuẩn địa lí"
    ],
    "correctIndex": 1,
    "hint": "Theo khái niệm loài sinh học của Ernst Mayr.",
    "explanation": "Các cá thể thuộc hai loài khác nhau bị cách li sinh sản (không giao phối được hoặc sinh con bất thụ)."
  },
  {
    "id": "B12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con la (kết quả lai giữa ngựa cái và lừa đực) khỏe mạnh nhưng không có khả năng sinh sản (bất thụ). Đây là ví dụ về cơ chế cách li nào?",
    "options": [
      "Cách li sau hợp tử",
      "Cách li tập tính",
      "Cách li mùa vụ",
      "Cách li nơi ở"
    ],
    "correctIndex": 0,
    "hint": "Hợp tử đã được tạo thành và phát triển thành con lai, nhưng con lai bất thụ.",
    "explanation": "Con lai bất thụ là dạng cách li sau hợp tử do khác biệt bộ nhiễm sắc thể giữa hai loài bố mẹ."
  },
  {
    "id": "B12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai loài ếch sống cùng một ao nhưng một loài sinh sản vào mùa xuân, loài kia sinh sản vào mùa thu. Đây là ví dụ của dạng cách li trước hợp tử nào?",
    "options": [
      "Cách li thời gian (mùa vụ)",
      "Cách li sau hợp tử",
      "Cách li cơ học",
      "Cách li tập tính"
    ],
    "correctIndex": 0,
    "hint": "Khác nhau về thời điểm sinh sản.",
    "explanation": "Sự lệch nhau về mùa sinh sản ngăn cản sự giao phối giữa hai loài."
  },
  {
    "id": "B12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong quá trình hình thành loài khác khu vực địa lí (Allopatric speciation), vai trò của trở ngại địa lí (núi cao, sông lớn, biển) là:",
    "options": [
      "Trực tiếp tạo ra các đột biến mới giống nhau",
      "Giúp hai quần thể trao đổi gen mạnh mẽ hơn",
      "Làm xuất hiện ngay lập tức loài mới chỉ sau 1 thế hệ",
      "Ngăn cản các cá thể giữa hai quần thể gặp gỡ và giao phối tự do (cách li địa lí), tạo điều kiện cho sự phân hóa vốn gen diễn ra độc lập"
    ],
    "correctIndex": 3,
    "hint": "Cách li địa lí chỉ ngăn cản dòng gen (di - nhập gen), không trực tiếp gây ra đột biến.",
    "explanation": "Trở ngại địa lí giúp hai quần thể tích lũy các biến dị khác nhau dưới tác động của CLTN và phiêu bạt di truyền, dần dẫn tới cách li sinh sản."
  },
  {
    "id": "B12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Con đường hình thành loài nhanh nhất ở thực vật, diễn ra ngay trong một khu vực địa lí (cùng khu) mà không cần cách li địa lí kéo dài là:",
    "options": [
      "Lai xa và đa bội hóa",
      "Cách li tập tính",
      "Cách li địa lí",
      "Chọn lọc ổn định"
    ],
    "correctIndex": 0,
    "hint": "Thường gặp ở thực vật (lúa mì, cải bắp – cải củ...) nhờ cơ chế tự thụ phấn hoặc sinh sản vô tính.",
    "explanation": "Lai xa tạo con lai bất thụ, sau đó đa bội hóa (tăng gấp đôi bộ NST) tạo thể song nhị bội hữu thụ – một loài mới ngay lập tức."
  },
  {
    "id": "B12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "application",
    "difficulty": "medium",
    "question": "Quá trình hình thành các loài chim sẻ khác nhau về hình dạng mỏ trên quần đảo Galápagos từ một loài tổ tiên chung ở đất liền Nam Mỹ là ví dụ điển hình của:",
    "options": [
      "Hình thành loài bằng con đường địa lí (kết hợp phân li thích nghi sinh thái)",
      "Lai xa và đa bội hóa",
      "Cách li cơ học đột ngột",
      "Tiến hóa thoái bộ"
    ],
    "correctIndex": 0,
    "hint": "Mỗi hòn đảo có nguồn thức ăn và điều kiện sinh thái riêng.",
    "explanation": "Cách li địa lí giữa các đảo kết hợp CLTN theo hướng thích nghi với các loại thức ăn khác nhau tạo nên nhiều loài chim sẻ mới."
  },
  {
    "id": "B12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Loài A (2n = 14) lai với loài B (2n = 18) tạo con lai bất thụ, sau đó gây đa bội hóa con lai thu được loài C hữu thụ. Bộ nhiễm sắc thể lưỡng bội của loài C là:",
    "options": [
      "28",
      "32",
      "36",
      "16"
    ],
    "correctIndex": 1,
    "hint": "Loài C mang bộ NST song nhị bội = 2n_A + 2n_B.",
    "explanation": "Giao tử loài A (n = 7) kết hợp giao tử loài B (n = 9) tạo con lai có 16 NST đơn bội khác nguồn. Đa bội hóa lên thành 2n_C = 14 + 18 = 32."
  },
  {
    "id": "B12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Dấu hiệu quyết định đánh dấu sự hình thành một loài mới hoàn chỉnh từ một quần thể gốc là:",
    "options": [
      "Số lượng cá thể tăng lên gấp đôi",
      "Sự xuất hiện cơ chế cách li sinh sản với quần thể gốc",
      "Việc di cư sang một vùng đất mới",
      "Sự thay đổi màu lông"
    ],
    "correctIndex": 1,
    "hint": "Cách li địa lí chỉ là bước khởi đầu; cách li sinh sản mới là tiêu chí kết thúc.",
    "explanation": "Chỉ khi hai quần thể không còn giao phối tạo con hữu thụ được nữa (cách li sinh sản) thì loài mới mới thực sự hình thành."
  },
  {
    "id": "B12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao hình thành loài bằng con đường lai xa và đa bội hóa rất phổ biến ở thực vật nhưng cực kỳ hiếm gặp ở động vật bậc cao?",
    "options": [
      "Vì ở động vật bậc cao, đa bội hóa thường gây rối loạn cơ chế xác định giới tính và bất thường phát triển phôi dẫn đến chết",
      "Vì động vật không thể giao phối",
      "Vì thực vật có tốc độ di chuyển nhanh hơn",
      "Vì động vật không có nhiễm sắc thể"
    ],
    "correctIndex": 0,
    "hint": "Cơ chế giới tính XX/XY rất nhạy cảm với sự thay đổi số lượng NST.",
    "explanation": "Động vật bậc cao phụ thuộc chặt chẽ vào cân bằng giới tính NST và hệ thần kinh phức tạp nên khó sống sót khi đa bội hóa."
  },
  {
    "id": "B12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Loài & hình thành loài mới",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hai quần thể chim cùng sống trên một cánh đồng, nhưng nhóm 1 chỉ hát giai điệu thu hút bạn tình vào sáng sớm, nhóm 2 chỉ hát giai điệu khác vào chiều tối. Đây là biểu hiện của:",
    "options": [
      "Cách li tập tính (và cách li thời gian) dẫn đến hình thành loài cùng khu vực",
      "Di – nhập gen",
      "Cách li sau hợp tử",
      "Cách li địa lí"
    ],
    "correctIndex": 0,
    "hint": "Tiếng hót giao phối khác nhau ngăn cản sự bắt cặp.",
    "explanation": "Khác biệt về tập tính ve vãn là dạng cách li trước hợp tử phổ biến ở chim."
  },
  {
    "id": "B12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một quần thể có tần số alen A = 0,6 và a = 0,4. Nếu quần thể đạt trạng thái cân bằng Hardy - Weinberg, tỉ lệ kiểu gen dị hợp Aa là:",
    "options": [
      "0,36",
      "0,24",
      "0,48",
      "0,16"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức p² + 2pq + q² = 1 với 2pq là tỉ lệ Aa.",
    "explanation": "Tỉ lệ Aa = 2 × 0,6 × 0,4 = 0,48."
  },
  {
    "id": "B12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cơ quan nào sau đây là ví dụ về cơ quan tương đồng (cùng nguồn gốc phôi sinh, thực hiện chức năng khác nhau)?",
    "options": [
      "Mang cá và mang tôm",
      "Gai cây xương rồng và gai cây hoa hồng",
      "Cánh chim và cánh bướm",
      "Tay người và cánh dơi"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt cơ quan tương đồng (tiến hóa phân li) và cơ quan tương tự (tiến hóa hội tụ).",
    "explanation": "Chi trước của người và cánh dơi có cấu tạo xương tương đồng vì cùng bắt nguồn từ tổ tiên động vật có xương sống bốn chân."
  },
  {
    "id": "B12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhân tố tiến hóa nào làm thay đổi tần số alen một cách đột ngột, vô hướng và thường làm nghèo vốn gen của quần thể có kích thước nhỏ?",
    "options": [
      "Phiêu bạt di truyền (các yếu tố ngẫu nhiên)",
      "Giao phối ngẫu nhiên",
      "Chọn lọc tự nhiên",
      "Đột biến"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ hiệu ứng thắt cổ chai hoặc hiệu ứng kẻ sáng lập.",
    "explanation": "Phiêu bạt di truyền có thể loại bỏ ngẫu nhiên cả những alen có lợi, làm giảm đa dạng di truyền."
  },
  {
    "id": "B12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu một quần thể tự thụ phấn bắt buộc có thành phần kiểu gen ban đầu là 100% Aa, sau 3 thế hệ tự thụ phấn (F₃), tỉ lệ kiểu gen dị hợp Aa còn lại là:",
    "options": [
      "50% (1/2)",
      "12,5% (1/8)",
      "6,25% (1/16)",
      "25% (1/4)"
    ],
    "correctIndex": 1,
    "hint": "Tỉ lệ Aa sau n thế hệ tự thụ phấn = (1/2)ⁿ.",
    "explanation": "Ở F₃ (n = 3): tỉ lệ Aa = (1/2)³ = 1/8 = 12,5%."
  },
  {
    "id": "B12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong kĩ thuật di truyền (công nghệ gene), để nối đoạn ADN chứa gene cần chuyển vào thể truyền (plasmid) đã cắt mở vòng, người ta sử dụng enzim nào?",
    "options": [
      "Enzim cắt giới hạn (Restrictase)",
      "Amilase",
      "ADN ligase",
      "ARN polymerase"
    ],
    "correctIndex": 2,
    "hint": "Cắt dùng Restrictase, nối dùng Ligase.",
    "explanation": "Enzim ADN ligase xúc tác hình thành liên kết cộng hóa trị nối hai đoạn ADN thành ADN tái tổ hợp."
  },
  {
    "id": "B12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bằng chứng tiến hóa nào phản ánh trực tiếp nhất lịch sử phát sinh và phát triển của sinh giới qua các đại địa chất?",
    "options": [
      "Bằng chứng phôi sinh học",
      "Bằng chứng giải phẫu so sánh",
      "Hóa thạch",
      "Bằng chứng tế bào học"
    ],
    "correctIndex": 2,
    "hint": "Di tích sinh vật để lại trong các lớp đất đá.",
    "explanation": "Hóa thạch là bằng chứng trực tiếp giúp xác định tuổi và thứ tự xuất hiện của các loài cổ sinh."
  },
  {
    "id": "B12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong y học tư vấn di truyền, một bệnh di truyền do alen lặn trên NST thường quy định. Bố và mẹ đều bình thường nhưng sinh con đầu lòng bị bệnh. Xác suất để đứa con thứ hai của họ là con trai KHÔNG bị bệnh là:",
    "options": [
      "3/8 (37,5%)",
      "3/4 (75%)",
      "1/8 (12,5%)",
      "1/4 (25%)"
    ],
    "correctIndex": 0,
    "hint": "Bố mẹ đều Aa × Aa → tỉ lệ không bị bệnh là 3/4; xác suất sinh con trai là 1/2.",
    "explanation": "Xác suất = (1/2) × (3/4) = 3/8 = 37,5%."
  },
  {
    "id": "B12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong số các nhân tố tiến hóa: (1) Đột biến, (2) Di - nhập gene, (3) Chọn lọc tự nhiên, (4) Giao phối không ngẫu nhiên, (5) Phiêu bạt di truyền. Những nhân tố nào có thể làm giàu vốn gen (tăng đa dạng di truyền) của quần thể?",
    "options": [
      "(3) và (5)",
      "(3) và (4)",
      "(1) Đột biến và (2) Di - nhập gene (nhập cư)",
      "(4) và (5)"
    ],
    "correctIndex": 2,
    "hint": "Các nhân tố đưa alen mới vào quần thể.",
    "explanation": "Đột biến tạo alen mới và nhập cư mang thêm alen mới từ quần thể khác vào."
  },
  {
    "id": "B12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ưu thế lai (F₁ có sức sống và năng suất vượt trội bố mẹ thuần chủng) thường giảm dần ở các thế hệ sau (F₂, F₃...) nếu cho tự thụ phấn hoặc giao phối gần vì:",
    "options": [
      "Môi trường sống thay đổi đột ngột",
      "Số lượng nhiễm sắc thể giảm một nửa mỗi thế hệ",
      "Các đột biến có lợi bị mất hết",
      "Tỉ lệ kiểu gen dị hợp tử giảm dần và tỉ lệ đồng hợp tử (kể cả đồng hợp lặn có hại) tăng lên"
    ],
    "correctIndex": 3,
    "hint": "Ưu thế lai cao nhất ở F₁ có nhiều cặp gen dị hợp.",
    "explanation": "Do vậy không dùng con lai F₁ làm giống cho thế hệ sau mà chỉ dùng vào mục đích thương phẩm."
  },
  {
    "id": "B12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bằng chứng sinh học phân tử cho thấy mọi loài sinh vật trên Trái Đất đều dùng chung một bộ mã di truyền (trừ một vài ngoại lệ nhỏ) và cùng cấu tạo từ 20 loại axit amin. Điều này chứng minh:",
    "options": [
      "Mã di truyền thay đổi ngẫu nhiên hàng ngày",
      "Mỗi loài có nguồn gốc riêng biệt độc lập",
      "Mọi loài sinh vật đều bắt nguồn từ một tổ tiên chung",
      "Các loài sinh vật không có quan hệ họ hàng"
    ],
    "correctIndex": 2,
    "hint": "Tính thống nhất của sinh giới ở cấp độ phân tử.",
    "explanation": "Sự thống nhất về ADN, ARN, protein và mã di truyền là bằng chứng mạnh mẽ nhất về nguồn gốc chung của sinh giới."
  },
  {
    "id": "B12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm nhân tố sinh thái nào sau đây thuộc nhóm nhân tố VÔ SINH?",
    "options": [
      "Vi khuẩn, nấm, thực vật, động vật",
      "Mối quan hệ cạnh tranh giữa các cá thể",
      "Ánh sáng, nhiệt độ, độ ẩm, pH đất, gió",
      "Tác động săn bắt của con người"
    ],
    "correctIndex": 2,
    "hint": "Các yếu tố vật lý, hóa học của môi trường không sống.",
    "explanation": "Nhân tố vô sinh gồm các thành phần khí hậu, thổ nhưỡng, địa hình, nước."
  },
  {
    "id": "B12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Giới hạn sinh thái' của một loài đối với một nhân tố sinh thái (như nhiệt độ) là:",
    "options": [
      "Tất cả các loài động vật sống trong cùng một khu rừng",
      "Khoảng giá trị xác định của nhân tố sinh thái mà trong khoảng đó sinh vật có thể tồn tại và phát triển ổn định",
      "Điểm nhiệt độ cao nhất làm sinh vật chết ngay lập tức",
      "Khu vực địa lí nơi loài đó di cư qua"
    ],
    "correctIndex": 1,
    "hint": "Gồm khoảng thuận lợi (nằm ở giữa) và các khoảng chống chịu ở hai đầu.",
    "explanation": "Ngoài giới hạn sinh thái (dưới điểm gây chết dưới hoặc trên điểm gây chết trên), sinh vật sẽ chết."
  },
  {
    "id": "B12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "application",
    "difficulty": "medium",
    "question": "Cá rô phi Việt Nam có giới hạn nhiệt độ từ 5,6°C đến 42°C, phát triển thuận lợi nhất từ 20°C đến 35°C. Khi nhiệt độ nước xuống 4°C, điều gì xảy ra?",
    "options": [
      "Cá rô phi không bị ảnh hưởng",
      "Cá rô phi chuyển sang đẻ nhiều trứng hơn",
      "Cá rô phi sẽ chết vì nhiệt độ nằm ngoài giới hạn dưới (5,6°C)",
      "Cá rô phi sinh trưởng nhanh nhất"
    ],
    "correctIndex": 2,
    "hint": "4°C < 5,6°C (điểm gây chết dưới).",
    "explanation": "Nhiệt độ xuống dưới điểm gây chết dưới làm rối loạn trao đổi chất và gây chết cá."
  },
  {
    "id": "B12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau giữa 'Nơi ở' (Habitat) và 'Ổ sinh thái' (Ecological niche) là:",
    "options": [
      "Nơi ở chỉ địa điểm cư trú của loài; còn ổ sinh thái là 'không gian sinh thái' bao gồm tất cả các giới hạn sinh thái và vai trò dinh dưỡng của loài đó",
      "Hai khái niệm hoàn toàn giống nhau",
      "Nơi ở rộng hơn và bao gồm cả chuỗi thức ăn",
      "Ổ sinh thái chỉ có ở thực vật"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: nhiều loài chim cùng sống trên một tán cây (cùng nơi ở) nhưng ăn các loại thức ăn khác nhau ở tầng tán khác nhau (khác ổ sinh thái).",
    "explanation": "Phân hóa ổ sinh thái giúp các loài giảm cạnh tranh và cùng tồn tại ổn định."
  },
  {
    "id": "B12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo quy tắc nhiệt độ (quy tắc Bergmann), các loài động vật đẳng nhiệt (thú, chim) sống ở vùng ôn đới/hàn đới lạnh giá thường có kích thước cơ thể như thế nào so với loài họ hàng ở vùng nhiệt đới?",
    "options": [
      "Nhỏ hơn rất nhiều",
      "Bằng nhau tuyệt đối",
      "Lớn hơn (tỉ lệ S/V nhỏ giúp giảm tỏa nhiệt)",
      "Không có lông mao hay lớp mỡ"
    ],
    "correctIndex": 2,
    "hint": "Cơ thể lớn có diện tích bề mặt trên đơn vị thể tích nhỏ giúp giữ nhiệt tốt hơn.",
    "explanation": "Ví dụ gấu Bắc Cực có kích thước lớn hơn nhiều so với gấu ngựa hay gấu chó ở vùng nhiệt đới."
  },
  {
    "id": "B12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhịp sinh học (chu kì ngày đêm, chu kì mùa như rụng lá mùa đông, ngủ đông, di cư) ở sinh vật được hình thành chủ yếu do sự biến đổi có chu kì của:",
    "options": [
      "Các nhân tố vô sinh của môi trường (ánh sáng, nhiệt độ)",
      "Nguồn thức ăn nhân tạo",
      "Sự tác động ngẫu nhiên",
      "Mật độ kẻ thù"
    ],
    "correctIndex": 0,
    "hint": "Thích nghi với sự luân phiên ngày – đêm và bốn mùa.",
    "explanation": "Nhịp sinh học giúp sinh vật chủ động thích nghi với thay đổi có quy luật của môi trường."
  },
  {
    "id": "B12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi hai loài có ổ sinh thái trùng nhau hoàn toàn cùng sống trong một sinh cảnh có nguồn sống giới hạn, kết cục tất yếu theo nguyên lý loại trừ cạnh tranh (Gause) là:",
    "options": [
      "Cạnh tranh gay gắt dẫn đến một loài bị loại trừ hoặc hai loài phải phân li ổ sinh thái để giảm trùng lặp",
      "Không có sự tương tác nào",
      "Cả hai loài cùng tăng số lượng vô hạn",
      "Hai loài hợp tác giao phối tạo thành một loài duy nhất"
    ],
    "correctIndex": 0,
    "hint": "Ổ sinh thái trùng nhau càng nhiều thì cạnh tranh càng khốc liệt.",
    "explanation": "Phân li ổ sinh thái là kết quả của chọn lọc tự nhiên nhằm giảm cạnh tranh."
  },
  {
    "id": "B12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Loài sinh vật nào thường có vùng phân bố địa lí RỘNG nhất?",
    "options": [
      "Loài hẹp nhiệt, chỉ ăn một loại thức ăn duy nhất",
      "Loài có giới hạn sinh thái rất hẹp",
      "Loài rộng nhiệt, rộng ẩm, có giới hạn sinh thái rộng đối với nhiều nhân tố",
      "Loài chỉ sống ở độ sâu 5.000 m dưới đáy biển"
    ],
    "correctIndex": 2,
    "hint": "Giới hạn sinh thái rộng giúp thích nghi với nhiều kiểu môi trường khác nhau.",
    "explanation": "Sinh vật rộng sinh thái có khả năng phân bố rộng rãi hơn hẳn sinh vật hẹp sinh thái."
  },
  {
    "id": "B12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong nông nghiệp, hiểu biết về nhóm cây ưa sáng và cây ưa bóng giúp người nông dân ứng dụng hiệu quả biện pháp nào?",
    "options": [
      "Trồng tất cả cây ưa bóng ra ngoài trời nắng gắt",
      "Trồng xen canh hợp lí nhiều tầng (ví dụ trồng cây gừng, lá lốt ưa bóng dưới tán cây ăn quả ưa sáng)",
      "Trồng cây lúa trong hang tối",
      "Không cần bón phân cho cây trồng"
    ],
    "correctIndex": 1,
    "hint": "Tận dụng tối đa nguồn ánh sáng và diện tích đất canh tác.",
    "explanation": "Trồng xen canh theo nhu cầu ánh sáng giúp tăng năng suất sinh học trên cùng một đơn vị diện tích."
  },
  {
    "id": "B12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường & nhân tố sinh thái",
    "category": "exam",
    "difficulty": "hard",
    "question": "Theo quy luật tác động không đồng đều của nhân tố sinh thái, nếu một nhân tố sinh thái tối quan trọng (như nước ở sa mạc) ở dưới mức tối thiểu thì:",
    "options": [
      "Sinh vật vẫn phát triển bình thường",
      "Sinh vật sẽ tăng tốc độ sinh sản",
      "Ánh sáng dư thừa có thể thay thế hoàn toàn cho nước",
      "Sinh vật không thể tồn tại dù các nhân tố khác (như ánh sáng, khoáng) đều đang ở mức thuận lợi nhất"
    ],
    "correctIndex": 3,
    "hint": "Các nhân tố sinh thái tác động tổng hợp lên sinh vật, không thể thay thế hoàn toàn cho nhau.",
    "explanation": "Nhân tố giới hạn ở mức cực đoan sẽ quyết định sự sống còn của sinh vật."
  },
  {
    "id": "B12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "easy",
    "question": "Tập hợp sinh vật nào sau đây là một QUẦN THỂ sinh vật?",
    "options": [
      "Tập hợp các cây gỗ, chim và thú trong một khu rừng",
      "Các con gà nhốt trong một lồng ở chợ",
      "Tập hợp các cá thể cá chép sống trong một hồ nước tự nhiên",
      "Tập hợp các loài cá sống trong một ao"
    ],
    "correctIndex": 2,
    "hint": "Quần thể gồm các cá thể CÙNG LOÀI, cùng sống trong một không gian xác định, tại một thời điểm và có khả năng sinh sản tạo thế hệ mới.",
    "explanation": "Cá chép trong một hồ thỏa mãn đầy đủ đặc trưng cùng loài, cùng không gian – thời gian và giao phối tạo thế hệ mới."
  },
  {
    "id": "B12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "easy",
    "question": "Kiểu phân bố cá thể phổ biến nhất trong tự nhiên của quần thể sinh vật là:",
    "options": [
      "Phân bố theo nhóm",
      "Phân bố ngẫu nhiên",
      "Phân bố theo tầng thẳng đứng",
      "Phân bố đồng đều"
    ],
    "correctIndex": 0,
    "hint": "Khi điều kiện sống phân bố không đều và các cá thể có tập tính tụ họp hỗ trợ nhau.",
    "explanation": "Phân bố theo nhóm giúp các cá thể hỗ trợ nhau tìm kiếm thức ăn và chống lại kẻ thù hiệu quả."
  },
  {
    "id": "B12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểu phân bố ĐỒNG ĐỀU thường gặp trong trường hợp nào?",
    "options": [
      "Môi trường đồng nhất và giữa các cá thể có sự cạnh tranh gay gắt về không gian sống hoặc nguồn dinh dưỡng (như chim hải âu làm tổ, cây thông trong rừng trồng)",
      "Điều kiện sống cực kỳ khan hiếm ở một điểm",
      "Môi trường không đồng nhất, cá thể sống thành bầy đàn",
      "Các cá thể hoàn toàn không tương tác với nhau"
    ],
    "correctIndex": 0,
    "hint": "Giúp giảm mức độ cạnh tranh gay gắt giữa các cá thể.",
    "explanation": "Phân bố đồng đều tối ưu hóa khoảng cách lãnh thổ giữa các cá thể cùng loài."
  },
  {
    "id": "B12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Tháp tuổi của một quần thể có đáy rất rộng (nhóm tuổi trước sinh sản chiếm tỉ lệ lớn hơn nhiều so với nhóm sinh sản và sau sinh sản) cho thấy quần thể đang ở trạng thái:",
    "options": [
      "Suy thoái (giảm số lượng)",
      "Ổn định",
      "Đang phát triển (tăng trưởng nhanh)",
      "Sắp tuyệt chủng"
    ],
    "correctIndex": 2,
    "hint": "Lớp kế cận sinh sản rất đông đảo.",
    "explanation": "Tháp tuổi đáy rộng đặc trưng cho quần thể trẻ, có xu hướng tăng nhanh kích thước."
  },
  {
    "id": "B12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Mối quan hệ HỖ TRỢ cùng loài (như các cây thông liền rễ, chó rừng săn mồi theo đàn) mang lại ý nghĩa sinh thái gì?",
    "options": [
      "Gây ra hiện tượng ăn thịt đồng loại",
      "Làm cạn kiệt nguồn thức ăn ngay lập tức",
      "Làm giảm nhanh số lượng cá thể trong quần thể",
      "Giúp quần thể khai thác tối ưu nguồn sống, chống chọi tốt hơn với điều kiện bất lợi và kẻ thù, tăng khả năng sống sót"
    ],
    "correctIndex": 3,
    "hint": "Hiệu quả nhóm giúp nâng cao sức đề kháng của cả quần thể.",
    "explanation": "Hỗ trợ cùng loài là cơ sở duy trì ổn định và phát triển quần thể."
  },
  {
    "id": "B12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi mật độ quần thể tăng quá cao vượt quá sức chứa của môi trường, hiện tượng nào sẽ xảy ra?",
    "options": [
      "Mỗi cá thể đều nhận được nhiều thức ăn hơn",
      "Không có sự thay đổi nào về tỉ lệ sinh tử",
      "Kích thước quần thể tăng lên vô cực",
      "Cạnh tranh cùng loài tăng mạnh, tỉ lệ tử vong tăng, tỉ lệ sinh sản giảm hoặc di cư, giúp điều chỉnh số lượng cá thể về mức cân bằng"
    ],
    "correctIndex": 3,
    "hint": "Cơ chế tự điều chỉnh mật độ quần thể.",
    "explanation": "Cạnh tranh cùng loài là động lực tự điều chỉnh giúp quần thể không vượt quá ngưỡng chịu đựng của môi trường."
  },
  {
    "id": "B12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đường cong tăng trưởng thực tế của quần thể sinh vật trong điều kiện môi trường có nguồn sống GIỚI HẠN có hình dạng nào?",
    "options": [
      "Đường thẳng giảm dần về 0",
      "Hình chữ S (tăng trưởng logistic, tiệm cận sức chứa K của môi trường)",
      "Đường tròn khép kín",
      "Hình chữ J (tăng theo hàm mũ vô hạn)"
    ],
    "correctIndex": 1,
    "hint": "Chữ J khi điều kiện không giới hạn; chữ S khi bị giới hạn bởi sức chứa K.",
    "explanation": "Trong tự nhiên, nguồn sống luôn có hạn nên quần thể tăng trưởng theo đường cong chữ S."
  },
  {
    "id": "B12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quần thể có kích thước ban đầu N₀ = 1.000 cá thể. Trong 1 năm có 150 cá thể sinh ra, 50 cá thể chết đi, 30 cá thể nhập cư và 20 cá thể xuất cư. Kích thước quần thể sau 1 năm là:",
    "options": [
      "1.090 cá thể",
      "1.110 cá thể",
      "1.200 cá thể",
      "1.100 cá thể"
    ],
    "correctIndex": 1,
    "hint": "N₁ = N₀ + (Sinh - Tử) + (Nhập cư - Xuất cư).",
    "explanation": "N₁ = 1000 + (150 - 50) + (30 - 20) = 1000 + 100 + 10 = 1.110 cá thể."
  },
  {
    "id": "B12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để ước tính kích thước quần thể cá trong một hồ bằng phương pháp bắt – đánh dấu – thả – bắt lại: lần 1 bắt và đánh dấu 100 con rồi thả lại; lần 2 bắt ngẫu nhiên 80 con thấy có 10 con mang dấu. Kích thước ước tính của quần thể cá là:",
    "options": [
      "800 con",
      "600 con",
      "1.000 con",
      "400 con"
    ],
    "correctIndex": 0,
    "hint": "N = (M × C) / R = (100 × 80) / 10.",
    "explanation": "N = (100 × 80) / 10 = 800 con."
  },
  {
    "id": "B12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Quần thể sinh vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ứng dụng hiểu biết về 'kích thước tối thiểu của quần thể' trong bảo tồn sinh vật có ý nghĩa gì?",
    "options": [
      "Nếu số lượng cá thể giảm xuống dưới ngưỡng tối thiểu, quần thể dễ rơi vào suy vong và tuyệt chủng do giao phối gần và mất khả năng hỗ trợ; do đó phải bảo vệ số lượng trên ngưỡng tối thiểu",
      "Nên đánh bắt càng nhiều cá thể càng tốt để giảm kích thước xuống dưới tối thiểu",
      "Kích thước tối thiểu không ảnh hưởng đến sự tồn tại của loài",
      "Quần thể chỉ cần 1 cá thể đực là đủ duy trì mãi mãi"
    ],
    "correctIndex": 0,
    "hint": "Ngưỡng sống còn của một quần thể.",
    "explanation": "Dưới kích thước tối thiểu, các biến cố ngẫu nhiên và suy thoái cận huyết sẽ xóa sổ quần thể."
  },
  {
    "id": "B12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai đặc trưng cơ bản nhất về thành phần loài của một quần xã sinh vật là:",
    "options": [
      "Tỉ lệ giới tính của một quần thể",
      "Mật độ cá thể của một loài duy nhất",
      "Nhiệt độ và độ ẩm của đất",
      "Độ đa dạng (số lượng loài) và độ nhiều của mỗi loài"
    ],
    "correctIndex": 3,
    "hint": "Quần xã là tập hợp nhiều quần thể thuộc nhiều loài khác nhau cùng sống trong một sinh cảnh.",
    "explanation": "Quần xã càng đa dạng về thành phần loài thì cấu trúc càng ổn định và bền vững."
  },
  {
    "id": "B12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Loài ưu thế' trong quần xã sinh vật là loài:",
    "options": [
      "Chỉ tồn tại ở một vùng địa lí duy nhất",
      "Không tham gia vào lưới thức ăn",
      "Có kích thước cơ thể nhỏ nhất",
      "Có số lượng cá thể nhiều, sinh khối lớn hoặc có hoạt động mạnh chi phối các loài khác và môi trường (như cây đước ở rừng ngập mặn)"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: cây thông trong rừng thông, cây lúa trên đồng ruộng.",
    "explanation": "Loài ưu thế đóng vai trò quan trọng quyết định đặc trưng cảnh quan của quần xã."
  },
  {
    "id": "B12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Mối quan hệ giữa vi khuẩn cố định đạm (Rhizobium) và rễ cây họ Đậu thuộc kiểu quan hệ nào?",
    "options": [
      "Cộng sinh (hai bên cùng có lợi và gắn bó chặt chẽ, bắt buộc)",
      "Cạnh tranh khác loài",
      "Ức chế – cảm nhiễm",
      "Kí sinh – vật chủ"
    ],
    "correctIndex": 0,
    "hint": "Vi khuẩn cung cấp đạm (NH₄⁺) cho cây, cây cung cấp chất hữu cơ và nơi ở cho vi khuẩn.",
    "explanation": "Cộng sinh là mối quan hệ hợp tác đôi bên cùng có lợi thiết yếu."
  },
  {
    "id": "B12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Mối quan hệ giữa cây phong lan bám trên thân cây gỗ lớn trong rừng mưa nhiệt đới (cây lan lấy ánh sáng, cây gỗ không bị hại cũng không có lợi) là:",
    "options": [
      "Hội sinh",
      "Cạnh tranh",
      "Cộng sinh",
      "Kí sinh"
    ],
    "correctIndex": 0,
    "hint": "Một bên có lợi (+), một bên không có lợi cũng không bị hại (0).",
    "explanation": "Hội sinh giúp loài bám tận dụng vị trí thuận lợi mà không gây hại cho vật chủ."
  },
  {
    "id": "B12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Hiện tượng tảo giáp nở hoa gây 'thủy triều đỏ' làm chết hàng loạt cá tôm xung quanh là ví dụ của mối quan hệ:",
    "options": [
      "Cộng sinh",
      "Hợp tác",
      "Ức chế – cảm nhiễm",
      "Hội sinh"
    ],
    "correctIndex": 2,
    "hint": "Một loài vô tình tiết chất độc gây hại cho các loài khác (0 / -).",
    "explanation": "Tảo tiết độc tố vào nước làm chết các loài thủy sinh sống chung môi trường."
  },
  {
    "id": "B12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Sử dụng bọ rùa để tiêu diệt rệp hại cây trồng hoặc dùng ong mắt đỏ diệt sâu đục thân là ứng dụng của hiện tượng nào?",
    "options": [
      "Hiệu ứng nhà kính",
      "Cộng sinh",
      "Khống chế sinh học (dựa trên quan hệ vật ăn thịt – con mồi / kí sinh)",
      "Diễn thế nguyên sinh"
    ],
    "correctIndex": 2,
    "hint": "Thiên địch kiểm soát số lượng loài sâu hại.",
    "explanation": "Khống chế sinh học giúp phòng trừ sâu bệnh an toàn, thay thế thuốc trừ sâu hóa học."
  },
  {
    "id": "B12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khác nhau cơ bản giữa diễn thế nguyên sinh và diễn thế thứ sinh là:",
    "options": [
      "Diễn thế nguyên sinh khởi đầu từ môi trường trống trơn chưa có sinh vật; diễn thế thứ sinh xuất hiện ở môi trường đã từng có quần xã sinh vật phát triển nhưng bị hủy diệt",
      "Diễn thế thứ sinh không bao giờ hình thành lại rừng",
      "Diễn thế nguyên sinh luôn kết thúc bằng quần xã suy thoái",
      "Diễn thế nguyên sinh diễn ra trong 1 ngày"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ diễn thế thứ sinh: rừng bị chặt phá hoặc cháy rừng phục hồi dần qua các giai đoạn.",
    "explanation": "Diễn thế nguyên sinh mất thời gian rất dài từ đá trọc; diễn thế thứ sinh có sẵn mầm mống và đất nên nhanh hơn."
  },
  {
    "id": "B12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khái niệm 'Loài chủ chốt' (Keystone species) trong quần xã sinh vật chỉ loài:",
    "options": [
      "Có số lượng cá thể đông nhất quần xã",
      "Dù có số lượng ít nhưng giữ vai trò kiểm soát cấu trúc và duy trì sự ổn định của toàn bộ quần xã (nếu mất đi, quần xã bị xáo trộn mạnh)",
      "Không có vai trò sinh thái nào",
      "Là loài ngoại lai mới xâm nhập"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: rái cá biển ăn cầu gai giúp bảo vệ rừng tảo bẹ.",
    "explanation": "Mất loài chủ chốt có thể gây sụp đổ hàng loạt các mắt xích khác trong quần xã."
  },
  {
    "id": "B12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao quần xã rừng mưa nhiệt đới có độ ổn định cao hơn nhiều so với quần xã đồng ruộng nhân tạo?",
    "options": [
      "Vì có độ đa dạng loài rất cao, lưới thức ăn phức tạp với nhiều mắt xích thay thế",
      "Vì con người chăm sóc hàng ngày",
      "Vì không có sự cạnh tranh",
      "Vì không có sâu bệnh"
    ],
    "correctIndex": 0,
    "hint": "Độ đa dạng càng cao thì khả năng tự điều chỉnh càng lớn.",
    "explanation": "Lưới thức ăn phức tạp giúp quần xã tự cân bằng khi một loài nào đó biến động số lượng."
  },
  {
    "id": "B12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quần xã sinh vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nguyên nhân BÊN TRONG thúc đẩy quá trình diễn thế sinh thái là:",
    "options": [
      "Bão lũ và động đất",
      "Thay đổi khí hậu toàn cầu",
      "Hoạt động khai thác rừng của con người",
      "Sự cạnh tranh gay gắt giữa các loài trong quần xã làm thay đổi điều kiện môi trường, khiến loài cũ không còn thích nghi và bị nhóm loài mới thay thế"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt nguyên nhân bên ngoài (thiên tai, con người) và nguyên nhân bên trong (tương tác giữa các loài trong quần xã).",
    "explanation": "Chính hoạt động sống của quần xã tự cải biến môi trường và dẫn đến sự thay thế tuần tự các quần xã."
  },
  {
    "id": "B12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hệ sinh thái hoàn chỉnh bao gồm hai thành phần cấu trúc cơ bản là:",
    "options": [
      "Chỉ có thực vật và động vật ăn thịt",
      "Thành phần vô sinh (sinh cảnh) và thành phần hữu sinh (quần xã sinh vật)",
      "Chỉ có sinh vật phân giải",
      "Chỉ có đất và nước"
    ],
    "correctIndex": 1,
    "hint": "Hệ sinh thái = Quần xã sinh vật + Sinh cảnh.",
    "explanation": "Trong hệ sinh thái, sinh vật và môi trường vô sinh luôn trao đổi vật chất và chuyển hóa năng lượng với nhau."
  },
  {
    "id": "B12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "easy",
    "question": "Nhóm sinh vật nào có vai trò biến đổi chất hữu cơ phức tạp từ xác sinh vật thành chất vô cơ trả lại cho môi trường?",
    "options": [
      "Sinh vật tiêu thụ bậc 1",
      "Sinh vật tiêu thụ bậc cao",
      "Sinh vật phân giải (vi khuẩn, nấm hoại sinh, giun đất...)",
      "Sinh vật sản xuất"
    ],
    "correctIndex": 2,
    "hint": "Khép kín vòng tuần hoàn vật chất trong tự nhiên.",
    "explanation": "Sinh vật phân giải phân hủy xác bã hữu cơ thành muối khoáng, CO₂, H₂O cho sinh vật sản xuất tái sử dụng."
  },
  {
    "id": "B12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho chuỗi thức ăn: Cỏ → Châu chấu → Ếch → Rắn → Đại bàng. Trong chuỗi này, Rắn thuộc bậc dinh dưỡng cấp mấy?",
    "options": [
      "Bậc dinh dưỡng cấp 2",
      "Bậc dinh dưỡng cấp 3",
      "Bậc dinh dưỡng cấp 4 (Sinh vật tiêu thụ bậc 3)",
      "Bậc dinh dưỡng cấp 5"
    ],
    "correctIndex": 2,
    "hint": "Cỏ (cấp 1) → Châu chấu (cấp 2) → Ếch (cấp 3) → Rắn (cấp 4) → Đại bàng (cấp 5).",
    "explanation": "Sinh vật sản xuất luôn là bậc dinh dưỡng cấp 1; do đó Rắn là bậc dinh dưỡng cấp 4."
  },
  {
    "id": "B12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "medium",
    "question": "Bậc dinh dưỡng cấp 1 trong chuỗi thức ăn khởi đầu bằng sinh vật tự dưỡng luôn là:",
    "options": [
      "Nấm hoại sinh",
      "Động vật ăn cỏ",
      "Động vật ăn thịt",
      "Sinh vật sản xuất (thực vật, tảo, vi khuẩn quang hợp)"
    ],
    "correctIndex": 3,
    "hint": "Nhóm có khả năng tổng hợp chất hữu cơ từ chất vô cơ nhờ quang hợp hoặc hóa tổng hợp.",
    "explanation": "Sinh vật sản xuất là cầu nối đưa năng lượng mặt trời vào hệ sinh thái."
  },
  {
    "id": "B12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong ba loại tháp sinh thái (tháp số lượng, tháp sinh khối, tháp năng lượng), loại tháp nào LUÔN có dạng chuẩn (đáy rộng, đỉnh hẹp) trong mọi hệ sinh thái?",
    "options": [
      "Tháp số lượng",
      "Tháp năng lượng",
      "Tháp sinh khối",
      "Cả ba loại luôn có dạng chuẩn"
    ],
    "correctIndex": 1,
    "hint": "Theo định luật 10%, năng lượng luôn thất thoát rất lớn khi chuyển qua mỗi bậc dinh dưỡng.",
    "explanation": "Tháp năng lượng luôn thắt nhỏ dần từ dưới lên trên; tháp số lượng và tháp sinh khối đôi khi có thể bị đảo ngược."
  },
  {
    "id": "B12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một hệ sinh thái ao hồ, tháp sinh khối có thể bị đảo ngược (sinh khối động vật phù du lớn hơn thực vật phù du tại một thời điểm) là do:",
    "options": [
      "Không có sự trao đổi chất",
      "Động vật phù du tự quang hợp được",
      "Thực vật phù du có kích thước nhỏ nhưng tốc độ sinh sản rất nhanh, vòng đời ngắn nên nhanh chóng bổ sung sinh khối bị tiêu thụ",
      "Năng lượng ở bậc trên lớn hơn bậc dưới"
    ],
    "correctIndex": 2,
    "hint": "Tốc độ luân chuyển sinh khối cực nhanh ở thực vật phù du.",
    "explanation": "Dù sinh khối tại một thời điểm nhỏ hơn nhưng tổng năng suất tích lũy theo thời gian của thực vật phù du vẫn lớn hơn nhiều."
  },
  {
    "id": "B12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một lưới thức ăn, một loài sinh vật (ví dụ chim ăn sâu và ăn hạt) có thể tham gia vào:",
    "options": [
      "Chỉ làm sinh vật phân giải",
      "Chỉ một chuỗi thức ăn duy nhất",
      "Nhiều chuỗi thức ăn khác nhau và có thể ở các bậc dinh dưỡng khác nhau",
      "Không thuộc bậc dinh dưỡng nào"
    ],
    "correctIndex": 2,
    "hint": "Khi ăn hạt (cây → chim) là bậc 2; khi ăn sâu (cây → sâu → chim) là bậc 3.",
    "explanation": "Động vật ăn tạp thường giữ nhiều bậc dinh dưỡng khác nhau trong lưới thức ăn."
  },
  {
    "id": "B12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong lưới thức ăn đồng cỏ, nếu loài thú ăn thịt đầu bảng (ví dụ Sói) bị con người săn bắt hết thì điều gì thường xảy ra đầu tiên?",
    "options": [
      "Cỏ biến mất ngay lập tức không nguyên nhân",
      "Số lượng động vật ăn cỏ (hươu, thỏ) tăng vọt gây suy giảm thảm thực vật, dẫn đến mất cân bằng sinh thái",
      "Các loài không hề bị ảnh hưởng",
      "Thực vật phát triển tươi tốt hơn mãi mãi"
    ],
    "correctIndex": 1,
    "hint": "Mắt xích kiểm soát quần thể ăn cỏ bị mất.",
    "explanation": "Thú ăn thịt đóng vai trò kiểm soát mật độ động vật ăn cỏ, giúp bảo vệ thảm thực vật."
  },
  {
    "id": "B12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hiện tượng khuếch đại sinh học (tích tụ chất độc như DDT, thủy ngân tăng dần nồng độ qua các bậc dinh dưỡng) gây nguy hiểm nhất cho nhóm sinh vật nào?",
    "options": [
      "Động vật ăn cỏ kích thước nhỏ",
      "Thực vật tự dưỡng",
      "Các loài động vật ăn thịt bậc cao ở đỉnh chuỗi thức ăn (như đại bàng, cá mập, con người)",
      "Vi khuẩn phân giải"
    ],
    "correctIndex": 2,
    "hint": "Chất độc không bị phân hủy nên tích tụ dồn qua từng bậc.",
    "explanation": "Sinh vật ở bậc dinh dưỡng càng cao thì hàm lượng độc tố tích lũy trong cơ thể càng lớn."
  },
  {
    "id": "B12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ sinh thái & chuỗi thức ăn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm khác biệt chính giữa hệ sinh thái tự nhiên và hệ sinh thái nhân tạo (như đồng ruộng, ao nuôi cá công nghiệp) là:",
    "options": [
      "Hệ sinh thái nhân tạo có độ đa dạng loài thấp, kém ổn định hơn và cần con người bổ sung vật chất, năng lượng (phân bón, thức ăn, làm cỏ)",
      "Hệ sinh thái nhân tạo có nhiều bậc dinh dưỡng hơn rừng nhiệt đới",
      "Hệ sinh thái nhân tạo tự ổn định hoàn toàn không cần con người",
      "Hệ sinh thái tự nhiên không có sinh vật sản xuất"
    ],
    "correctIndex": 0,
    "hint": "Con người thu hoạch nông sản mang ra khỏi hệ nên phải bù đắp lại.",
    "explanation": "Hệ sinh thái nhân tạo cho năng suất một số loài mục tiêu rất cao nhưng dễ bùng phát sâu bệnh nếu thiếu chăm sóc."
  },
  {
    "id": "B12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Trong hệ sinh thái, dòng năng lượng được truyền theo hướng nào?",
    "options": [
      "Chỉ truyền trong đất",
      "Truyền một chiều từ Mặt Trời → Sinh vật sản xuất → Các bậc tiêu thụ → Thất thoát ra môi trường dưới dạng nhiệt (không tuần hoàn)",
      "Tuần hoàn khép kín 100% không bị mất đi",
      "Truyền ngược từ động vật ăn thịt về thực vật"
    ],
    "correctIndex": 1,
    "hint": "Vật chất tuần hoàn, còn năng lượng truyền một chiều (hở).",
    "explanation": "Hệ sinh thái cần được cung cấp năng lượng liên tục từ Mặt Trời vì năng lượng bị tiêu hao qua hô hấp và nhiệt."
  },
  {
    "id": "B12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Trung bình qua mỗi bậc dinh dưỡng trong chuỗi thức ăn, tỉ lệ năng lượng chuyển lên bậc tiếp theo (hiệu suất sinh thái) chỉ đạt khoảng bao nhiêu phần trăm?",
    "options": [
      "Khoảng 50%",
      "Khoảng 90%",
      "100%",
      "Khoảng 10%"
    ],
    "correctIndex": 3,
    "hint": "Khoảng 90% năng lượng bị mất qua hô hấp, tỏa nhiệt, chất thải và phần không sử dụng.",
    "explanation": "Quy luật 10% giải thích vì sao chuỗi thức ăn tự nhiên hiếm khi dài quá 4–5 mắt xích."
  },
  {
    "id": "B12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cho chuỗi thức ăn: Thực vật phù du → Động vật phù du → Cá nhỏ → Cá lớn. Nếu năng lượng tích lũy ở Thực vật phù du là 1.000.000 kcal và hiệu suất sinh thái mỗi bậc là 10%, năng lượng ở Cá lớn là:",
    "options": [
      "100.000 kcal",
      "100 kcal",
      "10.000 kcal",
      "1.000 kcal"
    ],
    "correctIndex": 3,
    "hint": "Nhân 10% qua 3 bước chuyển bậc (10⁻³).",
    "explanation": "ĐV phù du: 100.000 kcal → Cá nhỏ: 10.000 kcal → Cá lớn: 1.000 kcal."
  },
  {
    "id": "B12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong chu trình Carbon, carbon đi từ môi trường vô sinh vào quần xã sinh vật thông qua quá trình nào là chủ yếu?",
    "options": [
      "Hô hấp của động vật",
      "Đốt cháy nhiên liệu hóa thạch",
      "Quang hợp của thực vật, tảo và vi khuẩn lam (hấp thụ CO₂)",
      "Núi lửa phun trào"
    ],
    "correctIndex": 2,
    "hint": "Chuyển hóa CO₂ vô cơ thành chất hữu cơ (glucôzơ).",
    "explanation": "Quang hợp là con đường chính cố định carbon vào sinh giới."
  },
  {
    "id": "B12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nguyên nhân chính gây gia tăng nồng độ khí CO₂ trong khí quyển dẫn đến hiệu ứng nhà kính và biến đổi khí hậu hiện nay là:",
    "options": [
      "Quang hợp của cây xanh tăng quá mạnh",
      "Đốt nhiên liệu hóa thạch (than đá, dầu mỏ, khí đốt) quá mức và nạn phá rừng",
      "Sự bốc hơi nước biển",
      "Quá trình cố định đạm của vi khuẩn"
    ],
    "correctIndex": 1,
    "hint": "Giải phóng lượng carbon hóa thạch tích tụ hàng triệu năm và giảm bể hấp thụ rừng.",
    "explanation": "Hoạt động công nghiệp đốt nhiên liệu hóa thạch làm mất cân bằng chu trình carbon toàn cầu."
  },
  {
    "id": "B12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thực vật chỉ hấp thụ được Nitơ (Nitrogen) dưới hai dạng ion khoáng nào từ đất?",
    "options": [
      "Prôtêin động vật",
      "NH₄⁺ (amoni) và NO₃⁻ (nitrat)",
      "Khí NH₃",
      "Khí N₂ tự do trong không khí"
    ],
    "correctIndex": 1,
    "hint": "Dù N₂ chiếm 78% khí quyển nhưng cây không trực tiếp hấp thụ được.",
    "explanation": "Cây phải nhờ vi khuẩn cố định đạm hoặc tia chớp chuyển hóa N₂ thành NH₄⁺ và NO₃⁻."
  },
  {
    "id": "B12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhóm vi khuẩn nào gây thất thoát đạm trong đất (chuyển hóa NO₃⁻ thành N₂ bay lên khí quyển) khi đất bị ngập úng, thiếu khí O₂?",
    "options": [
      "Vi khuẩn nitrat hóa",
      "Vi khuẩn amôn hóa",
      "Vi khuẩn cố định đạm",
      "Vi khuẩn phản nitrat hóa (kị khí)"
    ],
    "correctIndex": 3,
    "hint": "Làm đất nghèo dinh dưỡng đạm nên nông dân phải xới đất cho thoáng khí.",
    "explanation": "Vi khuẩn phản nitrat hóa hoạt động mạnh trong điều kiện yếm khí làm mất nitrat trong đất."
  },
  {
    "id": "B12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu một bậc dinh dưỡng nhận được 20.000 kcal và truyền lên bậc kế tiếp 1.600 kcal thì hiệu suất sinh thái giữa hai bậc đó bằng bao nhiêu?",
    "options": [
      "8%",
      "12%",
      "10%",
      "80%"
    ],
    "correctIndex": 0,
    "hint": "H = (Năng lượng bậc sau / Năng lượng bậc trước) × 100%.",
    "explanation": "H = (1.600 / 20.000) × 100% = 8%."
  },
  {
    "id": "B12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong chu trình nước toàn cầu, thực vật đóng vai trò quan trọng nào?",
    "options": [
      "Hút nước từ đất, thoát hơi nước qua khí khổng điều hòa khí hậu và giữ nước ngầm, hạn chế xói mòn lũ lụt",
      "Biến nước ngọt thành nước mặn",
      "Tiêu hủy hoàn toàn lượng nước trên Trái Đất",
      "Ngăn cản hoàn toàn mưa rơi xuống đất"
    ],
    "correctIndex": 0,
    "hint": "Rừng là 'bọt biển' khổng lồ giữ nước cho lục địa.",
    "explanation": "Thảm thực vật giúp nước mưa thấm xuống tầng ngầm và làm dịu khí hậu qua thoát hơi nước."
  },
  {
    "id": "B12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Dòng năng lượng & chu trình sinh địa hóa",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao ăn các loại thực phẩm ở bậc dinh dưỡng thấp (ngũ cốc, rau quả) lại tiết kiệm tài nguyên và nuôi sống được nhiều người hơn so với ăn thịt động vật ăn thịt bậc cao?",
    "options": [
      "Vì thực vật chứa nhiều chất độc hơn",
      "Vì giảm số bước chuyển bậc dinh dưỡng nên hạn chế thất thoát tới 90% năng lượng qua mỗi bậc",
      "Vì tháp năng lượng bị đảo ngược ở đất liền",
      "Vì động vật không có năng lượng"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ trực tiếp với hiệu suất sinh thái 10%.",
    "explanation": "Rút ngắn chuỗi thức ăn giúp tận dụng tối đa năng lượng sơ cấp từ thực vật."
  },
  {
    "id": "B12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đa dạng sinh học được đánh giá ở ba cấp độ chính nào?",
    "options": [
      "Đa dạng khí hậu, đa dạng địa hình",
      "Chỉ tính số lượng cá thể của một loài",
      "Đa dạng đất, đa dạng đá và đa dạng nước",
      "Đa dạng di truyền (đa dạng gen), đa dạng loài và đa dạng hệ sinh thái"
    ],
    "correctIndex": 3,
    "hint": "Từ cấp độ phân tử (gen) → cấp độ loài → cấp độ hệ sinh thái.",
    "explanation": "Ba cấp độ này liên kết chặt chẽ tạo nên sự phong phú của sinh quyển."
  },
  {
    "id": "B12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân hàng đầu làm suy giảm đa dạng sinh học trên Trái Đất hiện nay là:",
    "options": [
      "Mất và phân mảnh sinh cảnh sống tự nhiên do hoạt động của con người (phá rừng, đô thị hóa, nông nghiệp hóa)",
      "Hoạt động quang hợp của thực vật",
      "Quá trình diễn thế tự nhiên ổn định",
      "Thủy triều lên xuống hàng ngày"
    ],
    "correctIndex": 0,
    "hint": "Cùng với khai thác quá mức, ô nhiễm, sinh vật ngoại lai xâm hại và biến đổi khí hậu.",
    "explanation": "Phá hủy môi trường sống tước đoạt nơi ở và nguồn thức ăn của hàng triệu loài."
  },
  {
    "id": "B12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp bảo tồn nguyên vị (In-situ conservation) là gì?",
    "options": [
      "Thả động vật ngoại lai vào rừng",
      "Bảo tồn các loài sinh vật ngay trong môi trường sống tự nhiên của chúng (xây dựng vườn quốc gia, khu bảo tồn thiên nhiên, khu dự trữ sinh quyển)",
      "Đưa tất cả thú rừng về nuôi trong lồng sắt tại thành phố",
      "Chỉ lưu giữ hạt giống trong tủ lạnh"
    ],
    "correctIndex": 1,
    "hint": "In-situ = tại chỗ; Ex-situ = chuyển vị (vườn thú, ngân hàng gen).",
    "explanation": "Bảo tồn nguyên vị giữ nguyên được các mối quan hệ sinh thái và quá trình tiến hóa tự nhiên."
  },
  {
    "id": "B12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "application",
    "difficulty": "medium",
    "question": "Loài ngoại lai xâm hại (như ốc bươu vàng, cây mai dương, rùa tai đỏ) gây tác hại lớn cho hệ sinh thái bản địa vì:",
    "options": [
      "Không có thiên địch tự nhiên ở vùng đất mới nên sinh sản bùng nổ, cạnh tranh lấn át và tiêu diệt các loài bản địa",
      "Chúng tự động chết hết sau 1 tuần",
      "Chúng làm sạch hoàn toàn nguồn nước",
      "Chúng giúp tăng số lượng loài quý hiếm"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ ốc bươu vàng phá hoại mùa màng và lấn át ốc nhồi, ốc vặn bản địa.",
    "explanation": "Kiểm soát loài ngoại lai xâm hại là nhiệm vụ quan trọng trong bảo tồn đa dạng sinh học."
  },
  {
    "id": "B12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "application",
    "difficulty": "medium",
    "question": "'Phát triển bền vững' được hiểu đúng là:",
    "options": [
      "Sự phát triển đáp ứng nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai (hài hòa kinh tế – xã hội – môi trường)",
      "Ngừng mọi hoạt động sản xuất công nghiệp và nông nghiệp",
      "Khai thác toàn bộ tài nguyên thật nhanh để tăng trưởng GDP bằng mọi giá",
      "Chỉ quan tâm đến lợi ích kinh tế trước mắt"
    ],
    "correctIndex": 0,
    "hint": "Ba trụ cột: Kinh tế – Xã hội – Môi trường.",
    "explanation": "Phát triển bền vững đặt tăng trưởng kinh tế trong giới hạn chịu đựng của hệ sinh thái."
  },
  {
    "id": "B12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành lang đa dạng sinh học (kết nối các khu rừng bị chia cắt bằng dải cây xanh) có tác dụng sinh thái gì?",
    "options": [
      "Làm giảm diện tích rừng",
      "Chỉ để làm đẹp đường cao tốc",
      "Giúp động vật di chuyển, tìm kiếm thức ăn, bạn tình và trao đổi gen giữa các quần thể bị cô lập, tránh suy thoái cận huyết",
      "Ngăn cản động vật giao phối"
    ],
    "correctIndex": 2,
    "hint": "Khắc phục tác hại của sự phân mảnh sinh cảnh.",
    "explanation": "Kết nối sinh cảnh duy trì dòng gen và kích thước quần thể an toàn cho các loài lớn."
  },
  {
    "id": "B12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biện pháp nào góp phần vừa bảo vệ môi trường vừa phát triển kinh tế tuần hoàn?",
    "options": [
      "Tiết kiệm tài nguyên, tái chế – tái sử dụng chất thải (biến phụ phẩm thành nguyên liệu đầu vào), sử dụng năng lượng tái tạo",
      "Đốt rơm rạ ngoài đồng gây khói bụi",
      "Xả thẳng nước thải chưa xử lý ra sông",
      "Sử dụng đồ nhựa dùng một lần thật nhiều rồi chôn lấp"
    ],
    "correctIndex": 0,
    "hint": "Kinh tế tuần hoàn khép kín vòng đời vật liệu thay cho kinh tế tuyến tính 'khai thác – dùng – vứt bỏ'.",
    "explanation": "Kinh tế tuần hoàn giảm khai thác tài nguyên nguyên sinh và giảm phát thải ra môi trường."
  },
  {
    "id": "B12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sinh thái học phục hồi (Restoration ecology) sử dụng biện pháp 'xử lý sinh học' (Bioremediation) nhằm mục đích gì?",
    "options": [
      "Sử dụng vi sinh vật hoặc thực vật để phân hủy, hấp thụ chất ô nhiễm (dầu tràn, kim loại nặng) làm sạch đất và nước",
      "Dùng hóa chất độc mạnh hơn để tẩy rửa",
      "Chặt hết cây cối quanh khu công nghiệp",
      "San lấp toàn bộ vùng đất ô nhiễm"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ trồng cây dương xỉ hấp thụ asen hoặc thả vi khuẩn phân hủy dầu.",
    "explanation": "Xử lý sinh học là giải pháp thân thiện môi trường để phục hồi các hệ sinh thái suy thoái."
  },
  {
    "id": "B12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hiện tượng 'phú dưỡng hóa' (Eutrophication) ở ao hồ do dư thừa phân bón đạm, lân chảy tràn gây ra hậu quả gì?",
    "options": [
      "Làm giảm nhiệt độ Trái Đất",
      "Nước hồ trở nên trong vắt và giàu oxi hơn",
      "Đa dạng sinh học tăng mạnh",
      "Tảo sinh sôi dày đặc rồi chết hàng loạt làm vi khuẩn phân hủy tiêu thụ cạn kiệt O₂ hòa tan, khiến cá tôm chết ngạt"
    ],
    "correctIndex": 3,
    "hint": "Thừa dinh dưỡng gây bùng phát tảo nở hoa và thiếu oxi tầng đáy.",
    "explanation": "Kiểm soát lượng phân bón nông nghiệp và xử lý nước thải sinh hoạt giúp ngăn ngừa phú dưỡng."
  },
  {
    "id": "B12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo tồn đa dạng sinh học & phát triển bền vững",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vườn quốc gia nào ở Việt Nam nằm trên đảo, bảo vệ cả hệ sinh thái rừng nhiệt đới và rạn san hô biển?",
    "options": [
      "Vườn quốc gia Ba Vì",
      "Vườn quốc gia Tam Đảo",
      "Vườn quốc gia Cúc Phương",
      "Vườn quốc gia Cát Bà (Hải Phòng) / Côn Đảo (BR-VT) / Phú Quốc (Kiên Giang)"
    ],
    "correctIndex": 3,
    "hint": "Các vườn quốc gia có cả hợp phần rừng trên đảo và hợp phần bảo tồn biển.",
    "explanation": "Cát Bà, Côn Đảo, Phú Quốc là những mô hình bảo tồn đa hệ sinh thái rừng – biển tiêu biểu."
  },
  {
    "id": "B12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong quá trình nhân đôi ADN, enzim nào làm nhiệm vụ tổng hợp mạch mới theo nguyên tắc bổ sung (A–T, G–X)?",
    "options": [
      "ADN polymerase",
      "ARN polymerase",
      "Restrictase",
      "Pepsin"
    ],
    "correctIndex": 0,
    "hint": "Chỉ tổng hợp mạch mới theo chiều 5' → 3'.",
    "explanation": "ADN polymerase lắp ghép các nuclêôtit tự do theo nguyên tắc bổ sung với mạch khuôn."
  },
  {
    "id": "B12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Ở sinh vật nhân thực, quá trình dịch mã tổng hợp chuỗi pôlipeptit diễn ra tại đâu?",
    "options": [
      "Trong ti thể duy nhất",
      "Trên ribôxôm ở tế bào chất",
      "Trên màng sinh chất",
      "Trong nhân tế bào"
    ],
    "correctIndex": 1,
    "hint": "mARN rời nhân ra tế bào chất để gặp ribôxôm.",
    "explanation": "Dịch mã diễn ra ở tế bào chất với sự tham gia của mARN, tARN và ribôxôm."
  },
  {
    "id": "B12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gen AaBb tự thụ phấn (các gen phân li độc lập). Tỉ lệ kiểu gen dị hợp cả 2 cặp (AaBb) ở đời con F₁ là:",
    "options": [
      "1/4 (25%)",
      "9/16",
      "1/16",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Tách riêng từng cặp: Aa × Aa cho 1/2 Aa; Bb × Bb cho 1/2 Bb.",
    "explanation": "Tỉ lệ AaBb = (1/2) × (1/2) = 1/4 = 25%."
  },
  {
    "id": "B12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đột biến thay thế một cặp nuclêôtit ở vùng mã hóa của gene nhưng không làm thay đổi axit amin nào trong chuỗi pôlipeptit là dạng đột biến:",
    "options": [
      "Đột biến dịch khung",
      "Đột biến vô nghĩa (tạo bộ ba kết thúc)",
      "Đột biến đồng nghĩa (đột biến câm)",
      "Đột biến mất đoạn NST"
    ],
    "correctIndex": 2,
    "hint": "Nhờ tính thoái hóa của mã di truyền (nhiều bộ ba cùng mã hóa một axit amin).",
    "explanation": "Đột biến đồng nghĩa không làm thay đổi cấu trúc và chức năng protein."
  },
  {
    "id": "B12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở người, bệnh mù màu đỏ – lục do alen lặn nằm trên vùng không tương đồng của NST X quy định. Bố bị mù màu (XᵃY) và mẹ bình thường (XᴬXᴬ) sinh con gái. Xác suất con gái bị bệnh là:",
    "options": [
      "100%",
      "0%",
      "50%",
      "25%"
    ],
    "correctIndex": 1,
    "hint": "Con gái luôn nhận 1 NST Xᴬ bình thường từ mẹ.",
    "explanation": "Tất cả con gái có kiểu gen XᴬXᵃ nên 100% không biểu hiện bệnh (chỉ mang alen gây bệnh)."
  },
  {
    "id": "B12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Theo mô hình Operon Lac của Jacob và Monod ở vi khuẩn E. coli, khi môi trường KHÔNG có đường lactose thì:",
    "options": [
      "Protein ức chế bám vào vùng vận hành (Operator - O) làm ARN polymerase không trượt qua được, các gen cấu trúc không phiên mã",
      "Các gen cấu trúc Z, Y, A phiên mã liên tục",
      "Gen điều hòa lacI bị phá hủy",
      "Lactose bám vào protein ức chế làm nó mất hoạt tính"
    ],
    "correctIndex": 0,
    "hint": "Cơ chế tiết kiệm năng lượng khi không có cơ chất cảm ứng.",
    "explanation": "Khi không có lactose, operon ở trạng thái đóng (ức chế phiên mã)."
  },
  {
    "id": "B12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một phân tử ADN mạch kép có tổng số 3.000 nuclêôtit, trong đó số nuclêôtit loại A chiếm 20%. Số liên kết hiđrô của phân tử ADN này là:",
    "options": [
      "3.000",
      "3.900",
      "3.600",
      "4.200"
    ],
    "correctIndex": 1,
    "hint": "A = T = 20% × 3.000 = 600; G = X = 30% × 3.000 = 900. H = 2A + 3G.",
    "explanation": "H = 2(600) + 3(900) = 1.200 + 2.700 = 3.900 liên kết hiđrô."
  },
  {
    "id": "B12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong một quần thể cây đậu Hà Lan (tự thụ phấn), có tỉ lệ kiểu gen ban đầu: 0,4 AA : 0,4 Aa : 0,2 aa. Sau 2 thế hệ tự thụ phấn, tỉ lệ kiểu gen đồng hợp lặn aa là:",
    "options": [
      "0,30 (30%)",
      "0,35 (35%)",
      "0,40 (40%)",
      "0,20 (20%)"
    ],
    "correctIndex": 1,
    "hint": "Ở F₂, Aa giảm từ 0,4 xuống 0,4 × (1/2)² = 0,1. Phần giảm đi (0,3) chia đôi cho AA và aa.",
    "explanation": "aa = 0,2 + (0,4 - 0,1)/2 = 0,2 + 0,15 = 0,35 (35%)."
  },
  {
    "id": "B12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thể tam bội (3n) ở thực vật (như dưa hấu không hạt, chuối nhà) thường không có hạt vì:",
    "options": [
      "Hạt bị thối ngay khi thụ tinh",
      "Trong giảm phân, bộ 3 NST tương đồng phân li không đều tạo giao tử lệch bội bất thụ",
      "Hoa không có nhị và nhụy",
      "Cây không ra hoa"
    ],
    "correctIndex": 1,
    "hint": "Số NST lẻ (3n) gây rối loạn bắt cặp và phân li ở kì sau I giảm phân.",
    "explanation": "Giao tử bất thụ không tạo được hợp tử nên quả phát triển không có hạt."
  },
  {
    "id": "B12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong lưới thức ăn rừng ngập mặn, nếu người ta đánh bắt quá mức cua biển (ăn ốc và giun), sự biến động nào có thể xảy ra đối với các loài là thức ăn trực tiếp của cua?",
    "options": [
      "Không có loài nào thay đổi",
      "Cây đước biến mất ngay",
      "Ốc và giun tuyệt chủng ngay",
      "Số lượng ốc và giun có xu hướng tăng lên tạm thời"
    ],
    "correctIndex": 3,
    "hint": "Giảm áp lực từ vật ăn thịt.",
    "explanation": "Khi loài tiêu thụ bậc cao hơn giảm mạnh, con mồi trực tiếp của nó được giải phóng khỏi áp lực săn bắt nên tăng số lượng."
  },
  {
    "id": "B12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Dạng đột biến cấu trúc NST nào thường được ứng dụng để loại bỏ các gene có hại không mong muốn ra khỏi NST ở cây trồng?",
    "options": [
      "Chuyển đoạn lớn NST",
      "Mất đoạn nhỏ NST",
      "Lặp đoạn NST",
      "Đảo đoạn NST"
    ],
    "correctIndex": 1,
    "hint": "Làm mất đi đoạn mang gen xấu.",
    "explanation": "Mất đoạn nhỏ thường không gây chết mà giúp loại bỏ gen bất lợi khỏi giống cây."
  },
  {
    "id": "B12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Ví dụ nào sau đây minh họa cho hiện tượng 'thường biến' (sự mềm dẻo kiểu hình)?",
    "options": [
      "Người bị bạch tạng có da và tóc màu trắng",
      "Dưa hấu tam bội không hạt",
      "Cây rau mác mọc trên cạn có lá hình mũi mác, mọc ngập nước có lá hình dải dài",
      "Bò có 6 chân do đột biến gen"
    ],
    "correctIndex": 2,
    "hint": "Cùng một kiểu gen phản ứng tạo các kiểu hình khác nhau trước các điều kiện môi trường khác nhau.",
    "explanation": "Thường biến giúp sinh vật thích nghi linh hoạt với môi trường và không di truyền cho đời sau."
  },
  {
    "id": "B12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hoán vị gene (trao đổi chéo giữa hai crômatit khác nguồn gốc trong cặp NST kép tương đồng) xảy ra ở kì nào của giảm phân?",
    "options": [
      "Kì cuối I giảm phân",
      "Kì đầu I giảm phân",
      "Kì sau nguyên phân",
      "Kì giữa II giảm phân"
    ],
    "correctIndex": 1,
    "hint": "Khi các cặp NST kép tương đồng tiếp hợp thành cặp bốn.",
    "explanation": "Trao đổi chéo ở kì đầu I tạo ra các giao tử tái tổ hợp, làm tăng biến dị tổ hợp."
  },
  {
    "id": "B12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tần số hoán vị gene (f) giữa hai gene liên kết trên một NST không bao giờ vượt quá bao nhiêu phần trăm?",
    "options": [
      "50%",
      "75%",
      "25%",
      "100%"
    ],
    "correctIndex": 0,
    "hint": "Khi mỗi tế bào giảm phân chỉ có tối đa 2 trong 4 crômatit trao đổi chéo.",
    "explanation": "0% ≤ f ≤ 50%; nếu f = 50% thì hai gene phân li giống như phân li độc lập."
  },
  {
    "id": "B12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cơ thể có kiểu gen AB/ab (hai gene liên kết hoàn toàn) giảm phân bình thường cho tối đa mấy loại giao tử và tỉ lệ là bao nhiêu?",
    "options": [
      "2 loại giao tử: 50% AB và 50% ab",
      "1 loại giao tử duy nhất",
      "4 loại giao tử bằng nhau 25%",
      "2 loại giao tử: 50% Ab và 50% aB"
    ],
    "correctIndex": 0,
    "hint": "Liên kết hoàn toàn không có hoán vị gene.",
    "explanation": "Hai NST trong cặp phân li về hai cực tạo 2 loại giao tử liên kết AB và ab với tỉ lệ 1:1."
  },
  {
    "id": "B12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự di truyền gene nằm trong ti thể hoặc lục lạp (di truyền ngoài nhân) có đặc điểm nổi bật nào?",
    "options": [
      "Chỉ truyền từ bố cho con trai",
      "Chỉ tồn tại ở động vật có vú",
      "Kết quả phép lai thuận và lai nghịch khác nhau; tính trạng của đời con luôn biểu hiện giống mẹ (di truyền theo dòng mẹ)",
      "Luôn tuân theo tỉ lệ 3:1 của Mendel"
    ],
    "correctIndex": 2,
    "hint": "Hợp tử nhận hầu hết tế bào chất từ trứng của mẹ.",
    "explanation": "Tinh trùng hầu như không đóng góp tế bào chất nên gen ti thể, lục lạp di truyền theo dòng mẹ."
  },
  {
    "id": "B12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ở một loài thực vật, cơ thể có kiểu gen Ab/aB với tần số hoán vị gene f = 20%. Tỉ lệ loại giao tử mang hai alen lặn (ab) tạo ra là:",
    "options": [
      "40%",
      "5%",
      "10%",
      "20%"
    ],
    "correctIndex": 2,
    "hint": "Với kiểu gen dị hợp chéo Ab/aB, ab là giao tử hoán vị nên có tỉ lệ = f/2.",
    "explanation": "ab = f/2 = 20%/2 = 10% (AB = ab = 10%; Ab = aB = 40%)."
  },
  {
    "id": "B12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một đột biến điểm xảy ra ở giữa vùng mã hóa của một gene làm xuất hiện sớm một bộ ba kết thúc (UAA). Chuỗi pôlipeptit do gene đột biến tổng hợp sẽ thay đổi thế nào?",
    "options": [
      "Chỉ thay đổi đúng 1 axit amin cuối cùng",
      "Không hề thay đổi",
      "Dài ra gấp đôi bình thường",
      "Bị ngắn lại bất thường và thường mất chức năng sinh học"
    ],
    "correctIndex": 3,
    "hint": "Đột biến vô nghĩa (Nonsense mutation).",
    "explanation": "Quá trình dịch mã dừng lại ngay khi ribôxôm gặp bộ ba kết thúc sớm."
  },
  {
    "id": "B12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong một hệ sinh thái, tỉ lệ sản lượng thứ cấp của động vật ăn cỏ tích lũy được là 1.200 kcal. Biết năng lượng tiêu hao qua hô hấp và chất thải của chúng là 10.800 kcal. Hiệu suất sử dụng năng lượng từ thức ăn thực vật (12.000 kcal) để tích lũy thành sinh khối động vật ăn cỏ là:",
    "options": [
      "20%",
      "5%",
      "15%",
      "10%"
    ],
    "correctIndex": 3,
    "hint": "Hiệu suất = (1.200 / 12.000) × 100%.",
    "explanation": "H = (1.200 / 12.000) × 100% = 10%."
  },
  {
    "id": "B12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tốt nghiệp THPT 2026 - Đề 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi làm bài thi Sinh học theo cấu trúc THPT mới (trắc nghiệm nhiều lựa chọn, Đúng/Sai và Trả lời ngắn), chiến thuật tránh mất điểm ở câu Đúng/Sai phả hệ hoặc di truyền quần thể là:",
    "options": [
      "Bỏ qua bước kiểm tra cân bằng quần thể",
      "Mặc định mọi bệnh di truyền đều nằm trên NST X",
      "Xác định chắc chắn quy luật di truyền (trội/lặn, trên NST thường hay giới tính) và kiểm tra cân bằng Hardy - Weinberg trước khi tính từng ý a, b, c, d",
      "Tính xác suất mà không nhân với xác suất giới tính khi đề hỏi 'con trai/con gái'"
    ],
    "correctIndex": 2,
    "hint": "Đọc kỹ đề xem quần thể đã cân bằng di truyền hay chưa trước khi áp dụng p² + 2pq + q².",
    "explanation": "Xác định đúng bản chất di truyền và kiểm tra điều kiện áp dụng công thức giúp giải chính xác trọn vẹn các ý."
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
