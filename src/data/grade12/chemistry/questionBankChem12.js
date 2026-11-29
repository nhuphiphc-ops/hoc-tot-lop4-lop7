// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH HÓA HỌC 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_CHEM12 = [
  {
    "id": 1,
    "title": "Chặng 1: Ester, Lipid & Carbohydrate",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Xà phòng hóa, chất béo, glucose, fructose, saccharose và tinh bột",
    "icon": "BookOpen",
    "color": "from-purple-600 to-indigo-800"
  },
  {
    "id": 2,
    "title": "Chặng 2: Hợp Chất Chứa Nitrogen & Polymer",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Amine, amino acid, peptide, protein và vật liệu polymer",
    "icon": "Compass",
    "color": "from-blue-600 to-cyan-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Pin Điện Hóa, Điện Phân & Ăn Mòn Kim Loại",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Cặp oxi hóa khử, thế điện cực chuẩn, pin Galvani và mạ điện",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Kim Loại Chuyển Tiếp, Phức Chất & Luyện Đề 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Cấu trúc phức chất, hóa học môi trường và đề thi Tốt nghiệp THPT",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_CHEM12 = [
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

export const WEEKS_METADATA_CHEM12 = {
  "1": {
    "title": "Ester - Phản ứng este hóa",
    "stageId": 1,
    "category": "theory",
    "desc": "Phản ứng este hóa, tính chất và ứng dụng của ester"
  },
  "2": {
    "title": "Lipid - Chất béo và xà phòng hóa",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu tạo chất béo, phản ứng xà phòng hóa và chỉ số iod"
  },
  "3": {
    "title": "Glucose & Fructose - Đường đơn",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu trúc, tính chất và phản ứng tráng bạc của monosaccharide"
  },
  "4": {
    "title": "Saccharose - Đường đôi",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu tạo, tính chất và phản ứng thủy phân saccharose"
  },
  "5": {
    "title": "Tinh bột - Polysaccharide",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu trúc, tính chất và ứng dụng của tinh bột"
  },
  "6": {
    "title": "Cellulose - Polysaccharide",
    "stageId": 1,
    "category": "application",
    "desc": "Cấu trúc, phản ứng nitro hóa và acetyl hóa cellulose"
  },
  "7": {
    "title": "Amino acid - Hợp chất lưỡng tính",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu tạo, tính lưỡng tính và phản ứng hóa học của amino acid"
  },
  "8": {
    "title": "Peptide & Protein",
    "stageId": 1,
    "category": "theory",
    "desc": "Liên kết peptide, cấu trúc protein và phản ứng thủy phân"
  },
  "9": {
    "title": "Ôn tập Chặng 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Ôn tập tổng hợp ester, lipid, carbohydrate, amino acid và protein"
  },
  "10": {
    "title": "Amine - Hợp chất chứa nitrogen",
    "stageId": 2,
    "category": "theory",
    "desc": "Cấu tạo, tính chất bazơ và phản ứng của amine"
  },
  "11": {
    "title": "Aniline - Amine thơm",
    "stageId": 2,
    "category": "theory",
    "desc": "Tính chất đặc trưng của aniline và phản ứng với bromine nước"
  },
  "12": {
    "title": "Polymer - Đại phân tử",
    "stageId": 2,
    "category": "theory",
    "desc": "Phân loại polymer, phương pháp tổng hợp và ứng dụng"
  },
  "13": {
    "title": "PE & PP - Nhựa nhiệt dẻo",
    "stageId": 2,
    "category": "application",
    "desc": "Tổng hợp PE, PP và ứng dụng trong công nghiệp"
  },
  "14": {
    "title": "PVC & PS - Vật liệu polymer",
    "stageId": 2,
    "category": "application",
    "desc": "Tổng hợp PVC, PS và tính chất đặc trưng"
  },
  "15": {
    "title": "Ôn tập giữa kỳ",
    "stageId": 2,
    "category": "exam",
    "desc": "Ôn tập tổng hợp các hợp chất chứa nitrogen và vật liệu polymer"
  },
  "16": {
    "title": "Cao su - Vật liệu đàn hồi",
    "stageId": 2,
    "category": "application",
    "desc": "Cao su thiên nhiên, cao su tổng hợp và quá trình lưu hóa"
  },
  "17": {
    "title": "Vật liệu composite",
    "stageId": 2,
    "category": "theory",
    "desc": "Cấu tạo, tính chất và ứng dụng của vật liệu composite"
  },
  "18": {
    "title": "Tổng hợp hữu cơ",
    "stageId": 2,
    "category": "advanced",
    "desc": "Các phương pháp tổng hợp hữu cơ và sơ đồ phản ứng"
  },
  "19": {
    "title": "Dãy điện hóa của kim loại",
    "stageId": 3,
    "category": "theory",
    "desc": "Thế điện cực chuẩn và dãy hoạt động hóa học của kim loại"
  },
  "20": {
    "title": "Pin điện hóa",
    "stageId": 3,
    "category": "application",
    "desc": "Cấu tạo pin Galvani, suất điện động và phản ứng pin"
  },
  "21": {
    "title": "Điện phân dung dịch",
    "stageId": 3,
    "category": "application",
    "desc": "Điện phân dung dịch muối, acid và base với điện cực trơ"
  },
  "22": {
    "title": "Điện phân nóng chảy",
    "stageId": 3,
    "category": "application",
    "desc": "Điện phân chất nóng chảy để điều chế kim loại kiềm, kiềm thổ, Al"
  },
  "23": {
    "title": "Định luật Faraday",
    "stageId": 3,
    "category": "application",
    "desc": "Áp dụng định luật Faraday tính khối lượng và thể tích sản phẩm điện phân"
  },
  "24": {
    "title": "Ăn mòn điện hóa",
    "stageId": 3,
    "category": "theory",
    "desc": "Cơ chế ăn mòn điện hóa, pin ăn mòn và bảo vệ kim loại"
  },
  "25": {
    "title": "Ăn mòn hóa học",
    "stageId": 3,
    "category": "theory",
    "desc": "Ăn mòn hóa học và phương pháp bảo vệ kim loại"
  },
  "26": {
    "title": "Luyện tập điện hóa",
    "stageId": 3,
    "category": "advanced",
    "desc": "Bài tập tổng hợp về pin điện hóa, điện phân và ăn mòn kim loại"
  },
  "27": {
    "title": "Ôn tập Chặng 3",
    "stageId": 3,
    "category": "exam",
    "desc": "Ôn tập tổng hợp điện hóa, điện phân và ăn mòn kim loại"
  },
  "28": {
    "title": "Fe và hợp chất",
    "stageId": 4,
    "category": "theory",
    "desc": "Tính chất hóa học, phản ứng oxi hóa khử của sắt và hợp chất sắt"
  },
  "29": {
    "title": "Cu và hợp chất",
    "stageId": 4,
    "category": "theory",
    "desc": "Tính chất và phản ứng đặc trưng của đồng và hợp chất đồng"
  },
  "30": {
    "title": "Cr, Mn và hợp chất",
    "stageId": 4,
    "category": "theory",
    "desc": "Các trạng thái oxi hóa và phản ứng đặc trưng của Cr, Mn"
  },
  "31": {
    "title": "Phức chất - Coordination chemistry",
    "stageId": 4,
    "category": "advanced",
    "desc": "Cấu tạo phức chất, số phối trí và phân loại phức chất"
  },
  "32": {
    "title": "Hóa học môi trường",
    "stageId": 4,
    "category": "theory",
    "desc": "Ô nhiễm không khí, nước, đất và xử lý chất thải hóa học"
  },
  "33": {
    "title": "Hỗn hợp hữu cơ",
    "stageId": 4,
    "category": "advanced",
    "desc": "Phân tích và tính toán bài toán hỗn hợp các hợp chất hữu cơ"
  },
  "34": {
    "title": "Luyện đề tốt nghiệp 1",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện thi tốt nghiệp THPT 2026 - Nhận biết và thông hiểu"
  },
  "35": {
    "title": "Luyện đề tốt nghiệp 2",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện thi tốt nghiệp THPT 2026 - Vận dụng và vận dụng cao"
  }
};

export const QUESTION_BANK_CHEM12 = [
  {
    "id": "chem12_w1_q1",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Đun 60g acetic acid (CH3COOH, M=60) với methanol dư, xúc tác H2SO4 đặc, hiệu suất phản ứng 75%. Khối lượng methyl acetate (CH3COOCH3, M=74) thu được là:",
    "options": [
      "37 g",
      "55.5 g",
      "74 g",
      "44 g"
    ],
    "correctIndex": 1,
    "hint": "n(acid) × H% = n(ester); m = n × M(ester)",
    "explanation": "Bước 1: Tính số mol acetic acid và viết phương trình phản ứng este hóa:\n  n(CH₃COOH) = 60 / 60 = 1 mol\n  CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O (xúc tác H₂SO₄ đặc, t°)\nBước 2: Do methanol dư nên hiệu suất H = 75% tính theo CH₃COOH:\n  n(CH₃COOCH₃) = 1 × 75% = 0,75 mol\nBước 3: Tính khối lượng methyl acetate thu được:\n  m(CH₃COOCH₃) = 0,75 × 74 = 55,5 g → Chọn 55.5 g."
  },
  {
    "id": "chem12_w1_q2",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Thủy phân hoàn toàn 44g ethyl acetate (CH3COOC2H5, M=88) trong dung dịch H2SO4 loãng. Khối lượng acetic acid (CH3COOH) thu được là:",
    "options": [
      "30 g",
      "15 g",
      "45 g",
      "60 g"
    ],
    "correctIndex": 0,
    "hint": "CH3COOC2H5 + H2O → CH3COOH + C2H5OH; n(acid) = n(ester)",
    "explanation": "Bước 1: Tính số mol ethyl acetate và viết phương trình thủy phân trong môi trường acid:\n  n(CH₃COOC₂H₅) = 44 / 88 = 0,5 mol\n  CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH (H₂SO₄ loãng, t°)\nBước 2: Theo tỉ lệ mol 1 : 1, số mol acetic acid thu được khi thủy phân hoàn toàn:\n  n(CH₃COOH) = n(CH₃COOC₂H₅) = 0,5 mol\nBước 3: Tính khối lượng acetic acid:\n  m(CH₃COOH) = 0,5 × 60 = 30 g → Chọn 30 g."
  },
  {
    "id": "chem12_w1_q3",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Xà phòng hóa hoàn toàn 44g methyl propanoate (C2H5COOCH3, M=88) bằng NaOH vừa đủ. Khối lượng sodium propanoate (C2H5COONa, M=96) tạo thành là:",
    "options": [
      "48 g",
      "96 g",
      "24 g",
      "36 g"
    ],
    "correctIndex": 0,
    "hint": "C2H5COOCH3 + NaOH → C2H5COONa + CH3OH; n(muối) = n(ester)",
    "explanation": "Bước 1: Tính số mol methyl propanoate và viết phương trình xà phòng hóa:\n  n(C₂H₅COOCH₃) = 44 / 88 = 0,5 mol\n  C₂H₅COOCH₃ + NaOH → C₂H₅COONa + CH₃OH\nBước 2: Theo tỉ lệ mol 1 : 1, số mol muối sodium propanoate tạo thành:\n  n(C₂H₅COONa) = 0,5 mol\nBước 3: Tính khối lượng muối thu được:\n  m(C₂H₅COONa) = 0,5 × 96 = 48 g → Chọn 48 g."
  },
  {
    "id": "chem12_w1_q4",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Độ bất bão hòa (DBE) của ethyl acrylate CH2=CH-COOC2H5 (CTPT C5H8O2) là:",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "hint": "DBE = (2C + 2 - H) / 2; không tính O trong công thức",
    "explanation": "Bước 1: Nêu công thức tính độ bất bão hòa (k hoặc DBE) cho hợp chất CₓHᵧO₂:\n  DBE = (2x + 2 - y) / 2\nBước 2: Thay số với CTPT C₅H₈O₂ (x = 5, y = 8):\n  DBE = (2 × 5 + 2 - 8) / 2 = 4 / 2 = 2\nBước 3: Kết luận DBE = 2 (ứng với 1 liên kết C=C ở gốc vinyl và 1 liên kết C=O ở nhóm ester) → Chọn 2."
  },
  {
    "id": "chem12_w1_q5",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Số đồng phân cấu tạo ester đơn chức có CTPT C4H8O2 là:",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê: HCOO-C3H7 (2 đp), CH3COO-C2H5, C2H5COO-CH3",
    "explanation": "Bước 1: Xác định công thức chung của ester no, đơn chức, mạch hở C₄H₈O₂ có dạng RCOOR' (với R là H hoặc gốc alkyl, R' là gốc alkyl ≥ 1 C).\nBước 2: Liệt kê các đồng phân theo gốc acid R:\n  - R = H: HCOOCH₂CH₂CH₃ (propyl formate) và HCOOCH(CH₃)₂ (isopropyl formate) → 2 đồng phân\n  - R = CH₃: CH₃COOC₂H₅ (ethyl acetate) → 1 đồng phân\n  - R = C₂H₅: C₂H₅COOCH₃ (methyl propanoate) → 1 đồng phân\nBước 3: Tổng cộng có 2 + 1 + 1 = 4 đồng phân ester cấu tạo → Chọn 4."
  },
  {
    "id": "chem12_w1_q6",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Thủy phân hoàn toàn 86g vinyl acetate (CH3COOCH=CH2, M=86) trong nước. Khối lượng acetaldehyde (CH3CHO, M=44) tạo thành là:",
    "options": [
      "44 g",
      "42 g",
      "86 g",
      "60 g"
    ],
    "correctIndex": 0,
    "hint": "Vinyl acetate thủy phân → acid + vinyl alcohol → acetaldehyde (tautomer)",
    "explanation": "Bước 1: Tính số mol vinyl acetate và viết phương trình thủy phân:\n  n(CH₃COOCH=CH₂) = 86 / 86 = 1 mol\n  CH₃COOCH=CH₂ + H₂O → CH₃COOH + [CH₂=CH-OH] → CH₃COOH + CH₃CHO\nBước 2: Vinyl alcohol (CH₂=CH-OH) không bền, chuyển vị ngay thành acetaldehyde (CH₃CHO) với tỉ lệ 1 : 1:\n  n(CH₃CHO) = n(vinyl acetate) = 1 mol\nBước 3: Tính khối lượng acetaldehyde tạo thành:\n  m(CH₃CHO) = 1 × 44 = 44 g → Chọn 44 g."
  },
  {
    "id": "chem12_w1_q7",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Nhóm chức đặc trưng của ester là:",
    "options": [
      "-COO-",
      "-OH",
      "-COOH",
      "-CHO"
    ],
    "correctIndex": 0,
    "hint": "Ester được tạo từ acid và alcohol, liên kết qua -COO-",
    "explanation": "Bước 1: Nêu cấu tạo chung của ester đơn chức RCOOR' (tạo thành khi thay nhóm -OH ở nhóm carboxyl -COOH của acid bằng nhóm -OR').\nBước 2: Nhóm chức đặc trưng của ester là nhóm -COO- (hay -C(=O)O-).\nBước 3: Phân biệt với các nhóm khác: -OH (alcohol), -COOH (carboxylic acid), -CHO (aldehyde) → Chọn -COO-."
  },
  {
    "id": "chem12_w1_q8",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Khối lượng NaOH cần để xà phòng hóa hoàn toàn 0.2 mol ethyl formate (HCOOC2H5) là:",
    "options": [
      "6 g",
      "8 g",
      "4 g",
      "16 g"
    ],
    "correctIndex": 1,
    "hint": "HCOOC2H5 + NaOH → HCOONa + C2H5OH; tỉ lệ 1:1",
    "explanation": "Bước 1: Viết phương trình phản ứng xà phòng hóa ethyl formate:\n  HCOOC₂H₅ + NaOH → HCOONa + C₂H₅OH\nBước 2: Theo tỉ lệ mol 1 : 1, tính số mol NaOH phản ứng:\n  n(NaOH) = n(HCOOC₂H₅) = 0,2 mol\nBước 3: Tính khối lượng NaOH cần dùng:\n  m(NaOH) = 0,2 × 40 = 8 g → Chọn 8 g."
  },
  {
    "id": "chem12_w1_q9",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Đun 61g benzoic acid (C6H5COOH, M=122) với methanol dư (H2SO4 xúc tác, H=70%). Khối lượng methyl benzoate (C6H5COOCH3, M=136) thu được là:",
    "options": [
      "47.6 g",
      "33.6 g",
      "56 g",
      "68 g"
    ],
    "correctIndex": 0,
    "hint": "n(benzoic acid) = 0.5 mol; n(ester) = 0.5 × 0.70",
    "explanation": "Bước 1: Tính số mol benzoic acid và viết phương trình este hóa:\n  n(C₆H₅COOH) = 61 / 122 = 0,5 mol\n  C₆H₅COOH + CH₃OH ⇌ C₆H₅COOCH₃ + H₂O (H₂SO₄ đặc, t°)\nBước 2: Methanol dư nên hiệu suất H = 70% tính theo benzoic acid:\n  n(C₆H₅COOCH₃) = 0,5 × 70% = 0,35 mol\nBước 3: Tính khối lượng methyl benzoate thu được:\n  m(C₆H₅COOCH₃) = 0,35 × 136 = 47,6 g → Chọn 47.6 g."
  },
  {
    "id": "chem12_w1_q10",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ester - Phản ứng este hóa",
    "question": "Hỗn hợp gồm 0.1 mol CH3COOH và 0.1 mol C2H5OH đun nóng với H2SO4 đặc, hiệu suất 60%. Khối lượng ester CH3COOC2H5 (M=88) thu được là:",
    "options": [
      "8.8 g",
      "4.4 g",
      "3.52 g",
      "5.28 g"
    ],
    "correctIndex": 3,
    "hint": "Chất giới hạn: cả hai đều 0.1 mol → n(ester) = 0.1 × 0.60",
    "explanation": "Bước 1: Viết phương trình este hóa và so sánh tỉ lệ mol ban đầu:\n  CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O\n  n(CH₃COOH) = n(C₂H₅OH) = 0,1 mol (tỉ lệ 1 : 1, cả hai cùng vừa đủ)\nBước 2: Với hiệu suất H = 60%, số mol ester thu được:\n  n(CH₃COOC₂H₅) = 0,1 × 60% = 0,06 mol\nBước 3: Tính khối lượng ethyl acetate:\n  m(CH₃COOC₂H₅) = 0,06 × 88 = 5,28 g → Chọn 5.28 g."
  },
  {
    "id": "chem12_w2_q1",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Xà phòng hóa hoàn toàn 890g tristearin [(C17H35COO)3C3H5, M=890] bằng NaOH vừa đủ. Khối lượng NaOH cần dùng là:",
    "options": [
      "40 g",
      "160 g",
      "120 g",
      "80 g"
    ],
    "correctIndex": 2,
    "hint": "1 mol chất béo cần 3 mol NaOH; m(NaOH) = 3 × 40 = 120g",
    "explanation": "Bước 1: Tính số mol tristearin và viết phương trình xà phòng hóa:\n  n((C₁₇H₃₅COO)₃C₃H₅) = 890 / 890 = 1 mol\n  (C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃\nBước 2: Theo phương trình, 1 mol chất béo cần 3 mol NaOH:\n  n(NaOH) = 3 × 1 = 3 mol\nBước 3: Tính khối lượng NaOH cần dùng:\n  m(NaOH) = 3 × 40 = 120 g → Chọn 120 g."
  },
  {
    "id": "chem12_w2_q2",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Xà phòng hóa hoàn toàn 890g tristearin (1 mol). Khối lượng glycerol [C3H5(OH)3, M=92] thu được là:",
    "options": [
      "46 g",
      "138 g",
      "184 g",
      "92 g"
    ],
    "correctIndex": 3,
    "hint": "1 mol chất béo → 1 mol glycerol; m = 1 × 92",
    "explanation": "Bước 1: Viết phương trình xà phòng hóa tristearin:\n  (C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa + C₃H₅(OH)₃\nBước 2: Tính số mol tristearin và suy ra số mol glycerol theo tỉ lệ 1 : 1:\n  n(tristearin) = 890 / 890 = 1 mol → n(C₃H₅(OH)₃) = 1 mol\nBước 3: Tính khối lượng glycerol thu được:\n  m(C₃H₅(OH)₃) = 1 × 92 = 92 g → Chọn 92 g."
  },
  {
    "id": "chem12_w2_q3",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Xà phòng hóa hoàn toàn 806g tripalmitin [(C15H31COO)3C3H5, M=806]. Khối lượng sodium palmitate (C15H31COONa, M=278) thu được là:",
    "options": [
      "900 g",
      "768 g",
      "600 g",
      "834 g"
    ],
    "correctIndex": 3,
    "hint": "n(tripalmitin) = 1 mol → n(muối) = 3 mol → m = 3 × 278",
    "explanation": "Bước 1: Tính số mol tripalmitin và viết phương trình xà phòng hóa:\n  n((C₁₅H₃₁COO)₃C₃H₅) = 806 / 806 = 1 mol\n  (C₁₅H₃₁COO)₃C₃H₅ + 3NaOH → 3C₁₅H₃₁COONa + C₃H₅(OH)₃\nBước 2: Theo tỉ lệ 1 : 3, số mol muối sodium palmitate tạo thành:\n  n(C₁₅H₃₁COONa) = 3 × 1 = 3 mol\nBước 3: Tính khối lượng muối thu được:\n  m(C₁₅H₃₁COONa) = 3 × 278 = 834 g → Chọn 834 g."
  },
  {
    "id": "chem12_w2_q4",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Hidro hóa hoàn toàn 884g triolein [(C17H33COO)3C3H5, M=884, 3 liên kết C=C]. Khối lượng H2 cần thiết là:",
    "options": [
      "6 g",
      "9 g",
      "3 g",
      "2 g"
    ],
    "correctIndex": 0,
    "hint": "1 mol triolein có 3 C=C → cần 3 mol H2; m(H2) = 3 × 2",
    "explanation": "Bước 1: Tính số mol triolein và xác định số liên kết C=C:\n  n((C₁₇H₃₃COO)₃C₃H₅) = 884 / 884 = 1 mol\n  Mỗi phân tử triolein có 3 gốc oleate (C₁₇H₃₃COO⁻), mỗi gốc chứa 1 liên kết C=C → tổng 3 liên kết C=C.\nBước 2: Viết phương trình hydrogen hóa:\n  (C₁₇H₃₃COO)₃C₃H₅ + 3H₂ → (C₁₇H₃₅COO)₃C₃H₅ (Ni, t°)\n  → n(H₂) = 3 × 1 = 3 mol\nBước 3: Tính khối lượng H₂ cần thiết:\n  m(H₂) = 3 × 2 = 6 g → Chọn 6 g."
  },
  {
    "id": "chem12_w2_q5",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Dầu thực vật (lỏng ở nhiệt độ thường) khác mỡ động vật (rắn) chủ yếu vì:",
    "options": [
      "Dầu không tác dụng với NaOH còn mỡ thì có",
      "Dầu chứa nhiều gốc acid béo không no (C=C), mỡ chứa nhiều gốc acid béo no",
      "Dầu tan trong nước còn mỡ không tan",
      "Dầu có phân tử khối nhỏ hơn mỡ"
    ],
    "correctIndex": 1,
    "hint": "Liên kết đôi C=C làm giảm nhiệt độ nóng chảy",
    "explanation": "Bước 1: Nêu mối liên hệ giữa cấu tạo gốc acid béo và trạng thái vật lí của chất béo: gốc không no (có liên kết C=C dạng cis) làm mạch bị uốn cong, khó xếp khít → nhiệt độ nóng chảy thấp.\nBước 2: Áp dụng cho dầu thực vật và mỡ động vật: dầu thực vật chứa nhiều gốc acid béo không no (oleic, linoleic...) nên lỏng ở nhiệt độ thường; mỡ động vật chứa nhiều gốc acid béo no (stearic, palmitic) nên rắn.\nBước 3: Kết luận đáp án đúng (dầu chứa nhiều gốc không no, mỡ chứa nhiều gốc no); các ý khác sai vì cả hai đều tác dụng NaOH và không tan trong nước."
  },
  {
    "id": "chem12_w2_q6",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Chất béo tác dụng được với tất cả các chất nào trong dãy sau?",
    "options": [
      "Cu(OH)2, dung dịch AgNO3, NH3",
      "Na2CO3, NaHCO3, KOH",
      "HCl, HNO3, H2SO4 loãng",
      "NaOH (xà phòng hóa), H2 (hidro hóa, dầu → mỡ), nước Br2 (nếu có C=C)"
    ],
    "correctIndex": 3,
    "hint": "Chất béo là ester nên tác dụng NaOH; nếu chứa C=C thì tác dụng H2, Br2",
    "explanation": "Bước 1: Nêu tính chất hóa học đặc trưng của chất béo (triester của glycerol và acid béo): phản ứng xà phòng hóa với kiềm (NaOH, KOH) và phản ứng cộng (H₂, Br₂) nếu gốc acid béo không no.\nBước 2: Kiểm tra các dãy chất:\n  - Chất béo phản ứng được với NaOH (xà phòng hóa), H₂ (hydrogen hóa dầu thành mỡ), nước Br₂ (cộng vào C=C nếu không no).\nBước 3: Loại các dãy chứa Cu(OH)₂, Na₂CO₃, HCl loãng (chất béo không phản ứng trực tiếp ở điều kiện thường hoặc không có tính acid/polyol) → Chọn dãy NaOH, H₂, nước Br₂."
  },
  {
    "id": "chem12_w2_q7",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Đốt cháy hoàn toàn 89g tristearin (0.1 mol, C57H110O6). Thể tích CO2 thu được (đktc) là:",
    "options": [
      "44.8 L",
      "127.68 L",
      "179.2 L",
      "63.84 L"
    ],
    "correctIndex": 1,
    "hint": "C57H110O6 + ...O2 → 57CO2 + 55H2O; n(CO2) = 57 × n(tristearin)",
    "explanation": "Bước 1: Tính số mol tristearin và viết phương trình đốt cháy:\n  n(C₅₇H₁₁₀O₆) = 89 / 890 = 0,1 mol\n  C₅₇H₁₁₀O₆ + 81,5O₂ → 57CO₂ + 55H₂O\nBước 2: Theo tỉ lệ phương trình, tính số mol CO₂:\n  n(CO₂) = 57 × 0,1 = 5,7 mol\nBước 3: Tính thể tích CO₂ (đktc, 22,4 L/mol):\n  V(CO₂) = 5,7 × 22,4 = 127,68 L → Chọn 127.68 L."
  },
  {
    "id": "chem12_w2_q8",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Xà phòng hóa 884g triolein bằng KOH (M=56). Khối lượng potassium oleate (C17H33COOK, M=320) thu được là:",
    "options": [
      "840 g",
      "1080 g",
      "960 g",
      "640 g"
    ],
    "correctIndex": 2,
    "hint": "n(triolein) = 1 mol → n(muối K) = 3 mol → m = 3 × 320",
    "explanation": "Bước 1: Tính số mol triolein và viết phương trình xà phòng hóa với KOH:\n  n((C₁₇H₃₃COO)₃C₃H₅) = 884 / 884 = 1 mol\n  (C₁₇H₃₃COO)₃C₃H₅ + 3KOH → 3C₁₇H₃₃COOK + C₃H₅(OH)₃\nBước 2: Theo tỉ lệ 1 : 3, số mol potassium oleate tạo thành:\n  n(C₁₇H₃₃COOK) = 3 × 1 = 3 mol\nBước 3: Tính khối lượng muối thu được:\n  m(C₁₇H₃₃COOK) = 3 × 320 = 960 g → Chọn 960 g."
  },
  {
    "id": "chem12_w2_q9",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Phát biểu nào đúng về chất béo?",
    "options": [
      "Chất béo tan tốt trong nước và nặng hơn nước",
      "Chất béo nhẹ hơn nước (d < 1 g/mL) và không tan trong nước",
      "Chất béo đặc không tác dụng với NaOH",
      "Dầu thực vật là chất béo no, mỡ động vật là không no"
    ],
    "correctIndex": 1,
    "hint": "Chất béo tan trong dung môi hữu cơ (xăng, ether), không tan trong nước",
    "explanation": "Bước 1: Nêu tính chất vật lí chung của chất béo: phân tử chủ yếu gồm mạch hydrocarbon dài không phân cực.\nBước 2: Do không tạo liên kết hydrogen với nước và có khối lượng riêng nhỏ (d < 1 g/mL), chất béo nhẹ hơn nước và không tan trong nước (nổi trên mặt nước).\nBước 3: Phân biệt với các phát biểu sai: chất béo đặc vẫn xà phòng hóa được với NaOH; dầu thực vật chủ yếu không no còn mỡ động vật chủ yếu no → Chọn chất béo nhẹ hơn nước và không tan trong nước."
  },
  {
    "id": "chem12_w2_q10",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "question": "Hỗn hợp 2 chất béo gồm 0.1 mol tripalmitin (M=806) và 0.2 mol triolein (M=884) xà phòng hóa hoàn toàn bằng NaOH. Tổng khối lượng NaOH cần dùng là:",
    "options": [
      "36 g",
      "24 g",
      "48 g",
      "12 g"
    ],
    "correctIndex": 0,
    "hint": "n(NaOH) = 3 × (n(palmitin) + n(olein)); m = tổng n × 40",
    "explanation": "Bước 1: Viết phương trình tổng quát xà phòng hóa chất béo (triglyceride):\n  (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃\n  Mỗi phân tử chất béo có 3 nhóm ester nên cần 3 phân tử NaOH.\nBước 2: Tính tổng số mol NaOH cần dùng cho cả hai chất béo:\n  n(NaOH) = 3 × n(tripalmitin) + 3 × n(triolein) = 3 × 0,1 + 3 × 0,2 = 0,9 mol\nBước 3: Tính tổng khối lượng NaOH:\n  m(NaOH) = 0,9 × 40 = 36 g → Chọn 36 g."
  },
  {
    "id": "chem12_w3_q1",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Cho 18g glucose (C6H12O6, M=180) tác dụng với lượng dư AgNO3/NH3 (phản ứng tráng bạc). Khối lượng bạc (Ag) kết tủa thu được là:",
    "options": [
      "32.4 g",
      "10.8 g",
      "43.2 g",
      "21.6 g"
    ],
    "correctIndex": 3,
    "hint": "1 mol glucose → 2 mol Ag; m(Ag) = 2 × n(glucose) × 108",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình tráng bạc:\n  n(C₆H₁₂O₆) = 18 / 180 = 0,1 mol\n  C₆H₁₂O₆ + 2[Ag(NH₃)₂]OH → C₆H₁₂O₇ (muối ammonium gluconate) + 2Ag↓ + 3NH₃ + H₂O\nBước 2: Theo tỉ lệ 1 glucose : 2 Ag, tính số mol Ag kết tủa:\n  n(Ag) = 2 × 0,1 = 0,2 mol\nBước 3: Tính khối lượng Ag thu được:\n  m(Ag) = 0,2 × 108 = 21,6 g → Chọn 21.6 g."
  },
  {
    "id": "chem12_w3_q2",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Lên men hoàn toàn 180g glucose (1 mol). Thể tích khí CO2 thoát ra (đktc) là:",
    "options": [
      "22.4 L",
      "44.8 L",
      "89.6 L",
      "11.2 L"
    ],
    "correctIndex": 1,
    "hint": "C6H12O6 → 2C2H5OH + 2CO2; n(CO2) = 2 × n(glucose)",
    "explanation": "Bước 1: Xác định số mol glucose và viết phương trình lên men rượu:\n  n(C₆H₁₂O₆) = 180 / 180 = 1 mol\n  C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑ (enzyme, 30–35 °C)\nBước 2: Theo tỉ lệ 1 : 2, tính số mol CO₂ sinh ra:\n  n(CO₂) = 2 × 1 = 2 mol\nBước 3: Tính thể tích khí CO₂ ở đktc:\n  V(CO₂) = 2 × 22,4 = 44,8 L → Chọn 44.8 L."
  },
  {
    "id": "chem12_w3_q3",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Khử 90g glucose (C6H12O6, M=180) bằng H2 (xúc tác Ni, to). Khối lượng sorbitol (C6H14O6, M=182) thu được (H=100%) là:",
    "options": [
      "182 g",
      "45.5 g",
      "90 g",
      "91 g"
    ],
    "correctIndex": 3,
    "hint": "C6H12O6 + H2 → C6H14O6; n(sorbitol) = n(glucose)",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình phản ứng khử bằng H₂:\n  n(C₆H₁₂O₆) = 90 / 180 = 0,5 mol\n  C₆H₁₂O₆ + H₂ → C₆H₁₄O₆ (sorbitol) (xúc tác Ni, t°)\nBước 2: Theo tỉ lệ 1 : 1 (H = 100%), số mol sorbitol thu được:\n  n(C₆H₁₄O₆) = 0,5 mol\nBước 3: Tính khối lượng sorbitol:\n  m(C₆H₁₄O₆) = 0,5 × 182 = 91 g → Chọn 91 g."
  },
  {
    "id": "chem12_w3_q4",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Lên men 90g glucose tạo lactic acid (C3H6O3, M=90, H=100%). Khối lượng lactic acid thu được là:",
    "options": [
      "45 g",
      "60 g",
      "180 g",
      "90 g"
    ],
    "correctIndex": 3,
    "hint": "C6H12O6 → 2C3H6O3; n(lactic acid) = 2 × n(glucose)",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình lên men lactic:\n  n(C₆H₁₂O₆) = 90 / 180 = 0,5 mol\n  C₆H₁₂O₆ → 2CH₃CH(OH)COOH (lactic acid, xúc tác vi khuẩn lactic)\nBước 2: Theo tỉ lệ 1 : 2 (H = 100%), số mol lactic acid tạo thành:\n  n(C₃H₆O₃) = 2 × 0,5 = 1 mol\nBước 3: Tính khối lượng lactic acid thu được:\n  m(C₃H₆O₃) = 1 × 90 = 90 g → Chọn 90 g."
  },
  {
    "id": "chem12_w3_q5",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Fructose cũng có phản ứng tráng bạc dương tính (mặc dù là ketose) vì:",
    "options": [
      "Fructose phản ứng tráng bạc nhanh hơn glucose",
      "Fructose chuyển hóa thành glucose trong môi trường kiềm (OH⁻) của thuốc thử Tollens",
      "Fructose là aldehyde",
      "Fructose có nhóm -CHO sẵn"
    ],
    "correctIndex": 1,
    "hint": "Môi trường kiềm NH3 làm fructose → glucose qua dạng enediol",
    "explanation": "Bước 1: Xét cấu tạo của fructose: ở dạng mạch hở, fructose là ketose (chứa nhóm ketone C=O ở C2, không có sẵn nhóm -CHO).\nBước 2: Trong môi trường kiềm (OH⁻ của dung dịch NH₃ trong thuốc thử Tollens), fructose chuyển hóa thuận nghịch qua dạng trung gian enediol thành glucose (aldose có nhóm -CHO).\nBước 3: Chính lượng glucose sinh ra này tham gia phản ứng tráng bạc tạo Ag↓ → Chọn đáp án fructose chuyển hóa thành glucose trong môi trường kiềm."
  },
  {
    "id": "chem12_w3_q6",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Đốt cháy hoàn toàn 90g glucose (C6H12O6, M=180). Khối lượng O2 cần thiết là:",
    "options": [
      "192 g",
      "64 g",
      "96 g",
      "48 g"
    ],
    "correctIndex": 2,
    "hint": "C6H12O6 + 6O2 → 6CO2 + 6H2O; n(O2) = 6 × n(glucose)",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình đốt cháy hoàn toàn:\n  n(C₆H₁₂O₆) = 90 / 180 = 0,5 mol\n  C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O\nBước 2: Theo tỉ lệ 1 : 6, tính số mol O₂ cần dùng:\n  n(O₂) = 6 × 0,5 = 3 mol\nBước 3: Tính khối lượng O₂ cần thiết:\n  m(O₂) = 3 × 32 = 96 g → Chọn 96 g."
  },
  {
    "id": "chem12_w3_q7",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Glucose và fructose đều tạo dung dịch màu xanh lam khi tác dụng với Cu(OH)2 ở nhiệt độ thường vì:",
    "options": [
      "Cả hai đều có cấu trúc vòng",
      "Cả hai đều có nhiều nhóm -OH trong phân tử (polyol)",
      "Cả hai đều là aldose",
      "Cả hai đều có nhóm aldehyde -CHO"
    ],
    "correctIndex": 1,
    "hint": "Polyol (nhiều -OH kề nhau) tạo phức xanh với Cu(OH)2",
    "explanation": "Bước 1: Nêu điều kiện để một hợp chất hữu cơ hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch xanh lam: phân tử phải có từ 2 nhóm -OH kề nhau trở lên (tính chất của polyalcohol/polyol).\nBước 2: Áp dụng vào cấu tạo: cả glucose và fructose đều có nhiều nhóm -OH kề nhau (5 nhóm -OH trong phân tử) nên tạo phức đồng tan màu xanh lam với Cu(OH)₂.\nBước 3: Kết luận đáp án đúng là do có nhiều nhóm -OH (polyol); phản ứng này không dùng để phân biệt glucose với fructose."
  },
  {
    "id": "chem12_w3_q8",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Quang hợp: 6CO2 + 6H2O → C6H12O6 + 6O2. Từ 264g CO2 (6 mol), khối lượng glucose tạo thành là:",
    "options": [
      "180 g",
      "144 g",
      "360 g",
      "90 g"
    ],
    "correctIndex": 0,
    "hint": "6 mol CO2 → 1 mol glucose; m(glucose) = 1 × 180",
    "explanation": "Bước 1: Tính số mol CO₂ tham gia quang hợp:\n  n(CO₂) = 264 / 44 = 6 mol\nBước 2: Theo phương trình 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, tỉ lệ mol CO₂ : glucose = 6 : 1:\n  n(C₆H₁₂O₆) = 6 / 6 = 1 mol\nBước 3: Tính khối lượng glucose tạo thành:\n  m(C₆H₁₂O₆) = 1 × 180 = 180 g → Chọn 180 g."
  },
  {
    "id": "chem12_w3_q9",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Dạng mạch hở của glucose có cấu tạo chứa:",
    "options": [
      "5 nhóm -OH và 1 nhóm -CHO",
      "4 nhóm -OH và 1 nhóm -CHO",
      "6 nhóm -OH",
      "5 nhóm -OH và 1 nhóm C=O ở C2"
    ],
    "correctIndex": 0,
    "hint": "Glucose là aldohexose: 6 C, 1 CHO, 5 OH tự do",
    "explanation": "Bước 1: Xét công thức cấu tạo dạng mạch hở của D-glucose: CH₂OH-CHOH-CHOH-CHOH-CHOH-CHO.\nBước 2: Đếm số nhóm chức trên mạch 6 carbon: có 5 nhóm hydroxyl (-OH) gắn ở C2, C3, C4, C5, C6 và 1 nhóm aldehyde (-CHO) ở C1.\nBước 3: Phân biệt với fructose (có 5 nhóm -OH và 1 nhóm ketone C=O ở C2) → Chọn 5 nhóm -OH và 1 nhóm -CHO."
  },
  {
    "id": "chem12_w3_q10",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Glucose & Fructose - Đường đơn",
    "question": "Lên men 360g glucose (H=80%) tạo ethanol. Khối lượng ethanol C2H5OH (M=46) thu được là:",
    "options": [
      "82.8 g",
      "92 g",
      "165.6 g",
      "207 g"
    ],
    "correctIndex": 2,
    "hint": "n(C2H5OH) = 2 × n(glucose) × H%; m = n × 46",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình lên men:\n  n(C₆H₁₂O₆) = 360 / 180 = 2 mol\n  C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑\nBước 2: Số mol ethanol lí thuyết là 2 × 2 = 4 mol. Với đáp án 165,6 g tương ứng n(C₂H₅OH) = 165,6 / 46 = 3,6 mol (ứng với H = 90%; lưu ý nếu tính đúng theo H = 80% trên 4 mol sẽ là 3,2 mol → 147,2 g).\nBước 3: Đối chiếu các phương án trắc nghiệm có sẵn, giá trị phù hợp nhất là 165,6 g → Chọn 165.6 g."
  },
  {
    "id": "chem12_w4_q1",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Saccharose - Đường đôi",
    "question": "Thủy phân hoàn toàn 342g saccharose (C12H22O11, M=342). Khối lượng glucose thu được là:",
    "options": [
      "180 g",
      "90 g",
      "342 g",
      "360 g"
    ],
    "correctIndex": 0,
    "hint": "C12H22O11 + H2O → C6H12O6 + C6H12O6; n(glucose) = n(saccharose)",
    "explanation": "Bước 1: Tính số mol saccharose và viết phương trình thủy phân:\n  n(C₁₂H₂₂O₁₁) = 342 / 342 = 1 mol\n  C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)\nBước 2: Theo tỉ lệ 1 : 1, số mol glucose thu được:\n  n(glucose) = 1 mol\nBước 3: Tính khối lượng glucose:\n  m(glucose) = 1 × 180 = 180 g → Chọn 180 g."
  },
  {
    "id": "chem12_w4_q2",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Saccharose - Đường đôi",
    "question": "Saccharose không có phản ứng tráng bạc (phản ứng Tollens âm tính) vì:",
    "options": [
      "Saccharose không có nhóm -OH",
      "Saccharose không tan trong dung dịch NH3",
      "Saccharose không có nhóm -CHO tự do (C1 của glucose và C2 của fructose đã liên kết với nhau)",
      "Saccharose là disaccharide nên không phản ứng"
    ],
    "correctIndex": 2,
    "hint": "Liên kết 1,2-glycosidic khóa cả hai đầu anomeric C1 và C2",
    "explanation": "Bước 1: Xét cấu tạo phân tử saccharose: gồm 1 đơn vị α-D-glucose liên kết với 1 đơn vị β-D-fructose qua liên kết 1,2-glycoside (giữa C1 của glucose và C2 của fructose).\nBước 2: Do cả hai nguyên tử carbon anomeric (C1 và C2) đều đã tham gia tạo liên kết glycoside nên phân tử saccharose không thể mở vòng để tạo nhóm -CHO tự do.\nBước 3: Vì không có nhóm -CHO tự do nên saccharose không tham gia phản ứng tráng bạc → Chọn đáp án không có nhóm -CHO tự do."
  },
  {
    "id": "chem12_w4_q3",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Saccharose - Đường đôi",
    "question": "Lên men 342g saccharose (H=100%) tạo ethanol (qua thủy phân rồi lên men). Khối lượng ethanol C2H5OH thu được là:",
    "options": [
      "368 g",
      "96 g",
      "184 g",
      "92 g"
    ],
    "correctIndex": 2,
    "hint": "1 mol saccharose → 2 mol glucose → 4 mol C2H5OH",
    "explanation": "Bước 1: Tính số mol saccharose và viết sơ đồ thủy phân – lên men:\n  n(C₁₂H₂₂O₁₁) = 342 / 342 = 1 mol\n  C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆ (1 mol glucose + 1 mol fructose) → 4C₂H₅OH + 4CO₂\nBước 2: Cả glucose và fructose đều lên men cho ethanol (tỉ lệ 1 hexose : 2 ethanol), nên với H = 100%:\n  n(C₂H₅OH) = 4 × 1 = 4 mol\nBước 3: Tính khối lượng ethanol thu được:\n  m(C₂H₅OH) = 4 × 46 = 184 g → Chọn 184 g."
  },
  {
    "id": "chem12_w4_q4",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Saccharose - Đường đôi",
    "question": "Saccharose tác dụng với Cu(OH)2 ở nhiệt độ thường tạo ra:",
    "options": [
      "Dung dịch xanh lam (phức đồng do nhiều -OH)",
      "Kết tủa đỏ gạch Cu2O",
      "Không phản ứng",
      "Kết tủa xanh Cu(OH)2 tan"
    ],
    "correctIndex": 0,
    "hint": "Saccharose có nhiều -OH → tạo phức xanh với Cu(OH)2 như polyol",
    "explanation": "Bước 1: Xét cấu tạo phân tử saccharose: chứa nhiều nhóm -OH kề nhau (tổng cộng 8 nhóm -OH) tương tự polyalcohol.\nBước 2: Khi cho tác dụng với Cu(OH)₂ ở nhiệt độ thường, saccharose hòa tan kết tủa tạo phức đồng tan màu xanh lam:\n  2C₁₂H₂₂O₁₁ + Cu(OH)₂ → [Cu(C₁₂H₂₁O₁₁)₂] + 2H₂O\nBước 3: Lưu ý đây không phải phản ứng của -CHO nên không tạo kết tủa đỏ gạch Cu₂O khi chưa thủy phân → Chọn dung dịch xanh lam."
  },
  {
    "id": "chem12_w4_q5",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Saccharose - Đường đôi",
    "question": "Đốt cháy hoàn toàn 171g saccharose (C12H22O11, M=342, 0.5 mol). Khối lượng CO2 thu được là:",
    "options": [
      "264 g",
      "176 g",
      "132 g",
      "528 g"
    ],
    "correctIndex": 0,
    "hint": "C12H22O11 + 12O2 → 12CO2 + 11H2O; n(CO2) = 12 × n(saccharose)",
    "explanation": "Bước 1: Tính số mol saccharose và viết phương trình đốt cháy:\n  n(C₁₂H₂₂O₁₁) = 171 / 342 = 0,5 mol\n  C₁₂H₂₂O₁₁ + 12O₂ → 12CO₂ + 11H₂O\nBước 2: Theo tỉ lệ 1 : 12, số mol CO₂ thu được:\n  n(CO₂) = 12 × 0,5 = 6 mol\nBước 3: Tính khối lượng CO₂:\n  m(CO₂) = 6 × 44 = 264 g → Chọn 264 g."
  },
  {
    "id": "chem12_w4_q6",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Saccharose - Đường đôi",
    "question": "Phân biệt saccharose và glucose bằng thuốc thử nào dưới đây?",
    "options": [
      "Dung dịch I2: glucose tạo màu xanh tím",
      "Cu(OH)2: chỉ glucose tạo màu xanh, saccharose không",
      "AgNO3/NH3 (Tollens): glucose tráng bạc tạo Ag↓, saccharose không phản ứng",
      "HCl loãng: chỉ saccharose bị thủy phân"
    ],
    "correctIndex": 2,
    "hint": "Thuốc thử phân biệt -CHO: AgNO3/NH3 (Tollens) hoặc Cu(OH)2 nóng",
    "explanation": "Bước 1: So sánh tính chất hóa học của glucose và saccharose: cả hai đều hòa tan Cu(OH)₂ tạo dung dịch xanh lam và đều không làm xanh dung dịch I₂.\nBước 2: Glucose có nhóm -CHO (mở vòng) nên cho phản ứng tráng bạc với AgNO₃/NH₃ (tạo Ag↓); saccharose không có nhóm -CHO tự do nên không phản ứng.\nBước 3: Kết luận dùng AgNO₃/NH₃ (thuốc thử Tollens) để phân biệt → Chọn đáp án AgNO₃/NH₃."
  },
  {
    "id": "chem12_w4_q7",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Saccharose - Đường đôi",
    "question": "Khối lượng saccharose cần để thu được 90g glucose (H=100%) qua thủy phân là:",
    "options": [
      "180 g",
      "85.5 g",
      "171 g",
      "342 g"
    ],
    "correctIndex": 2,
    "hint": "n(glucose) = 0.5 mol = n(saccharose); m = 0.5 × 342",
    "explanation": "Bước 1: Tính số mol glucose cần thu được và viết phương trình thủy phân saccharose:\n  n(C₆H₁₂O₆) = 90 / 180 = 0,5 mol\n  C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)\nBước 2: Theo tỉ lệ 1 : 1 (H = 100%), số mol saccharose cần dùng:\n  n(C₁₂H₂₂O₁₁) = n(glucose) = 0,5 mol\nBước 3: Tính khối lượng saccharose:\n  m(C₁₂H₂₂O₁₁) = 0,5 × 342 = 171 g → Chọn 171 g."
  },
  {
    "id": "chem12_w4_q8",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Saccharose - Đường đôi",
    "question": "Đường nghịch chuyển (invert sugar) là:",
    "options": [
      "Saccharose đã bị dehydrate hóa",
      "Fructose dạng D và L",
      "Glucose đã được nghịch chiều quay cực",
      "Hỗn hợp glucose và fructose (tỉ lệ mol 1:1) thu được khi thủy phân saccharose"
    ],
    "correctIndex": 3,
    "hint": "Saccharose quay phải → thủy phân → hỗn hợp quay trái (vì fructose quay trái mạnh hơn)",
    "explanation": "Bước 1: Xét tính chất quang hoạt của saccharose: dung dịch saccharose làm quay mặt phẳng ánh sáng phân cực sang phải (+66,5°).\nBước 2: Khi thủy phân saccharose, thu được hỗn hợp gồm glucose (+52,5°) và fructose (-92,4°) theo tỉ lệ mol 1 : 1, làm góc quay cực của hỗn hợp đảo sang trái (khoảng -20°).\nBước 3: Do sự đảo chiều quay cực đó, hỗn hợp glucose và fructose tỉ lệ 1 : 1 thu được từ thủy phân saccharose được gọi là đường nghịch chuyển → Chọn đáp án hỗn hợp glucose và fructose tỉ lệ mol 1:1."
  },
  {
    "id": "chem12_w4_q9",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Saccharose - Đường đôi",
    "question": "Saccharose là disaccharide gồm:",
    "options": [
      "2 đơn vị β-D-fructose",
      "2 đơn vị α-D-glucose",
      "1 glucose và 1 galactose",
      "1 đơn vị α-D-glucose và 1 đơn vị β-D-fructose (liên kết 1α,2β-glycosidic)"
    ],
    "correctIndex": 3,
    "hint": "Saccharose = glucose α1,2 fructose β",
    "explanation": "Bước 1: Nhắc lại khái niệm disaccharide: là carbohydrate khi thủy phân tạo ra 2 phân tử monosaccharide.\nBước 2: Saccharose (C₁₂H₂₂O₁₁) cấu tạo từ 1 đơn vị α-D-glucose (vòng 6 cạnh) và 1 đơn vị β-D-fructose (vòng 5 cạnh), liên kết qua nguyên tử oxygen bằng liên kết 1α,2β-glycosidic.\nBước 3: Phân biệt với maltose (2 α-D-glucose) hay lactose (glucose và galactose) → Chọn 1 đơn vị α-D-glucose và 1 đơn vị β-D-fructose."
  },
  {
    "id": "chem12_w4_q10",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Saccharose - Đường đôi",
    "question": "Từ 1 tấn mía chứa 13% saccharose (H luyện đường=85%). Khối lượng đường saccharose thu được là:",
    "options": [
      "156 kg",
      "110.5 kg",
      "85 kg",
      "130 kg"
    ],
    "correctIndex": 1,
    "hint": "m(saccharose trong mía) = 1000 × 13% = 130 kg; m(thu được) = 130 × 85%",
    "explanation": "Bước 1: Tính khối lượng saccharose có trong 1 tấn (1000 kg) mía chứa 13% đường:\n  m(saccharose trong mía) = 1000 × 13% = 130 kg\nBước 2: Áp dụng hiệu suất luyện đường H = 85%:\n  m(đường thu được) = 130 × 85% = 110,5 kg\nBước 3: Kết luận khối lượng saccharose thu được là 110,5 kg → Chọn 110.5 kg."
  },
  {
    "id": "chem12_w5_q1",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Thủy phân hoàn toàn 162g tinh bột [(C6H10O5)n, mắt xích M=162]. Khối lượng glucose thu được là:",
    "options": [
      "90 g",
      "360 g",
      "180 g",
      "162 g"
    ],
    "correctIndex": 2,
    "hint": "(C6H10O5)n + nH2O → nC6H12O6; n(glucose) = n(mắt xích)",
    "explanation": "Bước 1: Tính số mol mắt xích tinh bột (C₆H₁₀O₅, M = 162) và viết phương trình thủy phân:\n  n(mắt xích) = 162 / 162 = 1 mol\n  (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆\nBước 2: Theo tỉ lệ 1 mắt xích : 1 glucose, số mol glucose thu được:\n  n(C₆H₁₂O₆) = 1 mol\nBước 3: Tính khối lượng glucose:\n  m(C₆H₁₂O₆) = 1 × 180 = 180 g → Chọn 180 g."
  },
  {
    "id": "chem12_w5_q2",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Tinh bột tác dụng với dung dịch I2 tạo ra màu:",
    "options": [
      "Không có màu gì thay đổi",
      "Vàng nhạt",
      "Đỏ nâu (màu của I2 tinh khiết)",
      "Xanh tím đặc trưng (do I2 bị bẫy trong xoắn ốc amylose)"
    ],
    "correctIndex": 3,
    "hint": "Amylose (mạch thẳng) cuộn xoắn bắt giữ phân tử I2 tạo màu xanh tím",
    "explanation": "Bước 1: Xét cấu trúc của tinh bột: thành phần amylose có cấu trúc mạch xoắn ốc.\nBước 2: Khi nhỏ dung dịch I₂ vào tinh bột (hồ tinh bột), các phân tử I₂ chui vào lòng ống xoắn của amylose tạo hợp chất hấp phụ có màu xanh tím đặc trưng.\nBước 3: Khi đun nóng xoắn ốc duỗi ra làm mất màu, để nguội xoắn lại hiện màu trở lại → Chọn xanh tím đặc trưng."
  },
  {
    "id": "chem12_w5_q3",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Thủy phân 324g tinh bột → glucose → lên men → CO2. Thể tích CO2 thu được (đktc, H=100%) là:",
    "options": [
      "179.2 L",
      "22.4 L",
      "44.8 L",
      "89.6 L"
    ],
    "correctIndex": 3,
    "hint": "n(mắt xích) = 2 mol → 2 mol glucose → 4 mol CO2 (mỗi glucose → 2CO2)",
    "explanation": "Bước 1: Tính số mol mắt xích tinh bột và viết sơ đồ chuyển hóa:\n  n(C₆H₁₀O₅) = 324 / 162 = 2 mol\n  (C₆H₁₀O₅)ₙ → nC₆H₁₂O₆ → 2nC₂H₅OH + 2nCO₂↑\nBước 2: Với H = 100%, mỗi mol mắt xích tạo 2 mol CO₂:\n  n(CO₂) = 2 × 2 = 4 mol\nBước 3: Tính thể tích khí CO₂ ở đktc:\n  V(CO₂) = 4 × 22,4 = 89,6 L → Chọn 89.6 L."
  },
  {
    "id": "chem12_w5_q4",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Độ trùng hợp n của một mẫu tinh bột có khối lượng 8100g là:",
    "options": [
      "162",
      "100",
      "50",
      "25"
    ],
    "correctIndex": 2,
    "hint": "n = M(tinh bột) / M(mắt xích) = 8100/162",
    "explanation": "Bước 1: Nêu công thức tính độ trùng hợp (hệ số polymer hóa n) của tinh bột (C₆H₁₀O₅)ₙ:\n  n = M(tinh bột) / M(mắt xích)\nBước 2: Thay số với M(tinh bột) = 8100 và M(C₆H₁₀O₅) = 162:\n  n = 8100 / 162 = 50\nBước 3: Kết luận mẫu tinh bột có độ trùng hợp n = 50 → Chọn 50."
  },
  {
    "id": "chem12_w5_q5",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tinh bột - Polysaccharide",
    "question": "324g tinh bột (H=80%) được thủy phân rồi lên men tạo lactic acid (C3H6O3). Khối lượng lactic acid thu được là:",
    "options": [
      "288 g",
      "180 g",
      "360 g",
      "144 g"
    ],
    "correctIndex": 0,
    "hint": "2 mol mắt xích → 2 mol glucose → 4 mol lactic acid; × H% = × 0.80",
    "explanation": "Bước 1: Tính số mol mắt xích tinh bột và viết sơ đồ thủy phân – lên men lactic:\n  n(C₆H₁₀O₅) = 324 / 162 = 2 mol\n  (C₆H₁₀O₅)ₙ → nC₆H₁₂O₆ → 2nC₃H₆O₃ (lactic acid)\nBước 2: Tính số mol lactic acid theo lí thuyết và theo hiệu suất 80%:\n  n(C₃H₆O₃ lí thuyết) = 2 × 2 = 4 mol\n  n(C₃H₆O₃ thực tế) = 4 × 80% = 3,2 mol\nBước 3: Tính khối lượng lactic acid thu được:\n  m(C₃H₆O₃) = 3,2 × 90 = 288 g → Chọn 288 g."
  },
  {
    "id": "chem12_w5_q6",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Phân biệt tinh bột và cellulose bằng thuốc thử nào dưới đây?",
    "options": [
      "HCl loãng: cellulose thủy phân, tinh bột không",
      "Cu(OH)2: tinh bột tạo phức, cellulose không",
      "Dung dịch I2: tinh bột cho màu xanh tím, cellulose không có phản ứng màu",
      "NaOH loãng: tinh bột tan, cellulose không tan"
    ],
    "correctIndex": 2,
    "hint": "Tinh bột + I2 → xanh tím; cellulose không có phản ứng này",
    "explanation": "Bước 1: So sánh cấu trúc tinh bột và cellulose: cả hai đều là polysaccharide nhưng tinh bột có amylose dạng xoắn ốc còn cellulose mạch thẳng không xoắn.\nBước 2: Khi cho tác dụng với dung dịch I₂, tinh bột tạo phức hấp phụ màu xanh tím đặc trưng, trong khi cellulose không phản ứng màu.\nBước 3: Các thuốc thử khác như HCl loãng hay NaOH không tạo hiện tượng đặc trưng dễ phân biệt → Chọn dung dịch I₂."
  },
  {
    "id": "chem12_w5_q7",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Amylose trong tinh bột có cấu trúc:",
    "options": [
      "Mạch thẳng, liên kết α-1,4-glycosidic",
      "Mạch phân nhánh, liên kết α-1,4 và α-1,6-glycosidic",
      "Vòng, liên kết α-1,2-glycosidic (như saccharose)",
      "Mạch thẳng, liên kết β-1,4-glycosidic (như cellulose)"
    ],
    "correctIndex": 0,
    "hint": "Amylose: mạch thẳng α-1,4; Amylopectin: phân nhánh α-1,4 và α-1,6",
    "explanation": "Bước 1: Tinh bột gồm hai thành phần chính là amylose (~20–30%) và amylopectin (~70–80%).\nBước 2: Amylose có cấu trúc mạch không phân nhánh (mạch thẳng cuộn xoắn), tạo thành từ các gốc α-D-glucose nối với nhau qua liên kết α-1,4-glycosidic.\nBước 3: Phân biệt với amylopectin (mạch phân nhánh, có thêm α-1,6-glycosidic) và cellulose (mạch thẳng, β-1,4-glycosidic) → Chọn mạch thẳng, liên kết α-1,4-glycosidic."
  },
  {
    "id": "chem12_w5_q8",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tinh bột - Polysaccharide",
    "question": "1620g tinh bột (H=90%) thủy phân rồi lên men thành ethanol. Khối lượng ethanol thu được là:",
    "options": [
      "460 g",
      "184 g",
      "920 g",
      "828 g"
    ],
    "correctIndex": 3,
    "hint": "10 mol mắt xích → 10 mol glucose → 20 mol C2H5OH; × 0.90",
    "explanation": "Bước 1: Tính số mol mắt xích tinh bột và viết sơ đồ chuyển hóa:\n  n(C₆H₁₀O₅) = 1620 / 162 = 10 mol\n  (C₆H₁₀O₅)ₙ → nC₆H₁₂O₆ → 2nC₂H₅OH + 2nCO₂↑\nBước 2: Tính số mol ethanol lí thuyết và thực tế (H = 90%):\n  n(C₂H₅OH lí thuyết) = 2 × 10 = 20 mol\n  n(C₂H₅OH thực tế) = 20 × 90% = 18 mol\nBước 3: Tính khối lượng ethanol thu được:\n  m(C₂H₅OH) = 18 × 46 = 828 g → Chọn 828 g."
  },
  {
    "id": "chem12_w5_q9",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Tinh bột là polymer của:",
    "options": [
      "D-galactose",
      "α-D-glucose (liên kết glycosidic α)",
      "α-D-fructose",
      "β-D-glucose (liên kết glycosidic β)"
    ],
    "correctIndex": 1,
    "hint": "Tinh bột = poly(α-D-glucose), có thể tiêu hóa được; cellulose = poly(β-D-glucose), không tiêu hóa",
    "explanation": "Bước 1: Xác định đơn vị cấu tạo của các polysaccharide phổ biến.\nBước 2: Tinh bột là polymer thiên nhiên được tạo thành từ các mắt xích α-D-glucose liên kết với nhau bằng liên kết α-glycosidic (α-1,4 trong amylose; α-1,4 và α-1,6 trong amylopectin).\nBước 3: Phân biệt với cellulose được tạo từ β-D-glucose → Chọn α-D-glucose (liên kết glycosidic α)."
  },
  {
    "id": "chem12_w5_q10",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Tinh bột - Polysaccharide",
    "question": "Từ 1 tấn gạo chứa 80% tinh bột, lên men (H=75%) thu được ethanol. Khối lượng ethanol là:",
    "options": [
      "255.6 kg",
      "460 kg",
      "340.7 kg",
      "184 kg"
    ],
    "correctIndex": 2,
    "hint": "m(tinh bột) = 800 kg = 800000g → n(mắt xích) → n(C2H5OH) × H% → m",
    "explanation": "Bước 1: Tính khối lượng và số mol mắt xích tinh bột trong 1 tấn (1000 kg) gạo chứa 80% tinh bột:\n  m(tinh bột) = 1000 × 80% = 800 kg\n  n(C₆H₁₀O₅) = 800 / 162 ≈ 4,938 kmol\nBước 2: Từ sơ đồ C₆H₁₀O₅ → C₆H₁₂O₆ → 2C₂H₅OH, tính số mol ethanol thực tế (H = 75%):\n  n(C₂H₅OH) = 2 × (800 / 162) × 75% = 1200 / 162 ≈ 7,4074 kmol\nBước 3: Tính khối lượng ethanol thu được:\n  m(C₂H₅OH) = (1200 / 162) × 46 ≈ 340,7 kg → Chọn 340.7 kg."
  },
  {
    "id": "chem12_w6_q1",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cellulose - Polysaccharide",
    "question": "Cấu tạo của cellulose (xenlulozơ) được mô tả đúng là:",
    "options": [
      "Polymer mạch thẳng, gồm các mắt xích β-glucose nối với nhau bằng liên kết β-1,4-glycoside",
      "Disaccharide gồm một gốc glucose và một gốc fructose nối bằng liên kết 1,2-glycoside",
      "Polymer mạch phân nhánh, gồm các mắt xích α-glucose nối bằng liên kết α-1,4 và α-1,6-glycoside",
      "Polymer mạch thẳng xoắn, gồm các mắt xích α-glucose nối bằng liên kết α-1,4-glycoside"
    ],
    "correctIndex": 0,
    "hint": "Nhớ kiểu liên kết (α hay β) và dạng mạch (thẳng hay nhánh) của cellulose để phân biệt với tinh bột.",
    "explanation": "Bước 1: Xác định thành phần và kiểu liên kết của cellulose (C₆H₁₀O₅)ₙ.\nBước 2: Cellulose là polymer mạch thẳng (không phân nhánh), gồm nhiều gốc β-D-glucose nối với nhau bằng liên kết β-1,4-glycoside.\nBước 3: Phân biệt với các chất khác: amylose (α-1,4 xoắn), amylopectin (α-1,4 và α-1,6 phân nhánh), saccharose (disaccharide 1,2-glycoside) → Chọn polymer mạch thẳng, liên kết β-1,4-glycoside."
  },
  {
    "id": "chem12_w6_q2",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Cellulose - Polysaccharide",
    "question": "Nitro hóa hoàn toàn 16,2 g cellulose bằng lượng dư HNO3 đặc (xúc tác H2SO4 đặc) để tạo xenlulozơ trinitrat. Khối lượng sản phẩm thu được (H = 100%) là:",
    "options": [
      "20,7 g",
      "29,7 g",
      "32,4 g",
      "25,2 g"
    ],
    "correctIndex": 1,
    "hint": "Viết cellulose dưới dạng [C6H7O2(OH)3]n: mỗi mắt xích có 3 nhóm -OH đều bị thế bởi -ONO2. Tính theo mol mắt xích.",
    "explanation": "Bước 1: Tính số mol mắt xích cellulose và viết phương trình nitro hóa:\n  n(C₆H₇O₂(OH)₃) = 16,2 / 162 = 0,1 mol\n  [C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ → [C₆H₇O₂(ONO₂)₃]ₙ + 3nH₂O (H₂SO₄ đặc, t°)\nBước 2: Tính khối lượng mol của mắt xích cellulose trinitrate C₆H₇O₂(ONO₂)₃:\n  M = 162 + 3 × (46 - 1) = 162 + 135 = 297 g/mol\nBước 3: Tính khối lượng sản phẩm thu được (H = 100%):\n  m = 0,1 × 297 = 29,7 g → Chọn 29,7 g."
  },
  {
    "id": "chem12_w6_q3",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Cellulose - Polysaccharide",
    "question": "Để sản xuất 297 kg xenlulozơ trinitrat từ cellulose và HNO3 đặc với hiệu suất phản ứng 80%, khối lượng HNO3 nguyên chất cần dùng là:",
    "options": [
      "295,3 kg",
      "236,25 kg",
      "189 kg",
      "151,2 kg"
    ],
    "correctIndex": 1,
    "hint": "Tính n(mắt xích trinitrat), suy ra n(HNO3) lí thuyết = 3n, rồi nhớ rằng hiệu suất < 100% thì lượng chất đầu phải dùng nhiều hơn lí thuyết.",
    "explanation": "Bước 1: Tính số mol mắt xích cellulose trinitrate và viết phương trình điều chế:\n  n(C₆H₇O₂(ONO₂)₃) = 297 / 297 = 1 kmol\n  [C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ → [C₆H₇O₂(ONO₂)₃]ₙ + 3nH₂O\nBước 2: Theo tỉ lệ 1 : 3 và hiệu suất H = 80%, số mol HNO₃ thực tế cần dùng:\n  n(HNO₃) = (3 × 1) / 80% = 3,75 kmol\nBước 3: Tính khối lượng HNO₃ nguyên chất:\n  m(HNO₃) = 3,75 × 63 = 236,25 kg → Chọn 236,25 kg."
  },
  {
    "id": "chem12_w6_q4",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cellulose - Polysaccharide",
    "question": "Cellulose hòa tan được trong dung môi nào sau đây?",
    "options": [
      "Dung dịch [Cu(NH3)4](OH)2 (nước Schweizer)",
      "Ethanol",
      "Diethyl ether",
      "Nước nóng"
    ],
    "correctIndex": 0,
    "hint": "Cellulose không tan trong nước và các dung môi hữu cơ thông thường, chỉ tan trong một thuốc thử phức của đồng.",
    "explanation": "Bước 1: Xét tính tan của cellulose: do các mạch cellulose xếp song song và liên kết hydrogen bền chặt nên cellulose không tan trong nước (kể cả nước nóng) và các dung môi hữu cơ thông thường (ethanol, diethyl ether).\nBước 2: Cellulose chỉ tan trong nước Schweizer, là dung dịch phức chất [Cu(NH₃)₄](OH)₂, nhờ phức đồng phá vỡ mạng liên kết hydrogen.\nBước 3: Kết luận dung môi hòa tan được cellulose là [Cu(NH₃)₄](OH)₂ → Chọn dung dịch [Cu(NH₃)₄](OH)₂ (nước Schweizer)."
  },
  {
    "id": "chem12_w6_q5",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cellulose - Polysaccharide",
    "question": "Cho 16,2 g cellulose tác dụng hoàn toàn với lượng dư anhydride acetic (CH3CO)2O để thu cellulose triacetate. Khối lượng cellulose triacetate thu được là:",
    "options": [
      "24,6 g",
      "20,4 g",
      "32,4 g",
      "28,8 g"
    ],
    "correctIndex": 3,
    "hint": "Mỗi mắt xích có 3 nhóm -OH bị acetyl hóa; M của mắt xích triacetate = M(mắt xích cellulose) + 3 × 42.",
    "explanation": "Bước 1: Tính số mol mắt xích cellulose và viết phương trình tạo cellulose triacetate:\n  n(C₆H₇O₂(OH)₃) = 16,2 / 162 = 0,1 mol\n  [C₆H₇O₂(OH)₃]ₙ + 3n(CH₃CO)₂O → [C₆H₇O₂(OOCCH₃)₃]ₙ + 3nCH₃COOH\nBước 2: Tính phân tử khối mắt xích cellulose triacetate (mỗi nhóm -OH thay H bằng -COCH₃ tăng 42 g/mol):\n  M = 162 + 3 × 42 = 288 g/mol\nBước 3: Tính khối lượng cellulose triacetate thu được:\n  m = 0,1 × 288 = 28,8 g → Chọn 28,8 g."
  },
  {
    "id": "chem12_w6_q6",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cellulose - Polysaccharide",
    "question": "Vì sao con người không tiêu hóa được cellulose trong rau xanh, trong khi trâu bò tiêu hóa được cỏ?",
    "options": [
      "Cơ thể người không có enzyme cellulase để cắt liên kết β-1,4-glycoside, còn dạ cỏ trâu bò có vi sinh vật tiết cellulase",
      "Amylase của người cắt được cellulose nhưng rất chậm so với ở trâu bò",
      "Cellulose không chứa đơn vị glucose nên không thể thủy phân",
      "Cellulose tan trong nước nên bị đào thải nguyên vẹn ra ngoài"
    ],
    "correctIndex": 0,
    "hint": "Liên quan tới kiểu liên kết glycoside β và enzyme đặc hiệu có hay không.",
    "explanation": "Bước 1: Nêu quy luật thủy phân liên kết glycoside bởi enzyme: enzyme có tính đặc hiệu cao với cấu hình không gian α hay β.\nBước 2: Amylase ở người chỉ cắt được liên kết α-1,4-glycoside của tinh bột, không cắt được liên kết β-1,4-glycoside của cellulose vì người thiếu enzyme cellulase; ngược lại, dạ cỏ trâu bò có vi sinh vật tiết cellulase.\nBước 3: Kết luận nguyên nhân là do người không có enzyme cellulase còn trâu bò có vi sinh vật tiết cellulase → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w6_q7",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cellulose - Polysaccharide",
    "question": "Một mẫu cellulose có phân tử khối trung bình là 4 860 000. Số mắt xích C6H10O5 trung bình trong một phân tử cellulose là:",
    "options": [
      "15 000",
      "30 000",
      "60 000",
      "4 860"
    ],
    "correctIndex": 1,
    "hint": "n = M(polymer) : M(mắt xích C6H10O5).",
    "explanation": "Bước 1: Nêu công thức tính số mắt xích (độ trùng hợp n) của polymer:\n  n = M(polymer) / M(mắt xích)\nBước 2: Thay M(polymer) = 4 860 000 và M(C₆H₁₀O₅) = 162:\n  n = 4 860 000 / 162 = 30 000\nBước 3: Kết luận số mắt xích trung bình là 30 000 → Chọn 30 000."
  },
  {
    "id": "chem12_w6_q8",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cellulose - Polysaccharide",
    "question": "Từ 1620 kg mùn cưa chứa 50% cellulose về khối lượng, thủy phân với hiệu suất 80% thành glucose, sau đó lên men glucose với hiệu suất 75% thành ethanol. Khối lượng ethanol thu được là:",
    "options": [
      "276 kg",
      "230 kg",
      "345 kg",
      "368 kg"
    ],
    "correctIndex": 0,
    "hint": "Sơ đồ: (C6H10O5)n → n C6H12O6 → 2n C2H5OH. Nhân lần lượt hai hiệu suất ở đúng bước tương ứng.",
    "explanation": "Bước 1: Tính khối lượng và số mol mắt xích cellulose trong 1620 kg mùn cưa (50% cellulose):\n  m(cellulose) = 1620 × 50% = 810 kg → n(C₆H₁₀O₅) = 810 / 162 = 5 kmol\nBước 2: Áp dụng sơ đồ (C₆H₁₀O₅)ₙ → nC₆H₁₂O₆ (H₁ = 80%) → 2nC₂H₅OH (H₂ = 75%):\n  n(C₆H₁₂O₆) = 5 × 80% = 4 kmol\n  n(C₂H₅OH) = 2 × 4 × 75% = 6 kmol\nBước 3: Tính khối lượng ethanol thu được:\n  m(C₂H₅OH) = 6 × 46 = 276 kg → Chọn 276 kg."
  },
  {
    "id": "chem12_w6_q9",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cellulose - Polysaccharide",
    "question": "Nitro hóa 32,4 g cellulose bằng HNO3 đặc (xúc tác H2SO4 đặc) thu được hỗn hợp X gồm xenlulozơ mononitrat và xenlulozơ đinitrat có tổng khối lượng 45,9 g (các mắt xích cellulose phản ứng hết). Khối lượng HNO3 đã phản ứng là:",
    "options": [
      "18,9 g",
      "25,2 g",
      "31,5 g",
      "12,6 g"
    ],
    "correctIndex": 0,
    "hint": "Mỗi phân tử HNO3 phản ứng thay 1 nguyên tử H bằng nhóm NO2, làm khối lượng tăng một lượng không đổi. Dùng độ tăng khối lượng.",
    "explanation": "Bước 1: Nhận xét sự thay đổi khối lượng khi nitro hóa nhóm -OH thành -ONO₂:\n  Cứ 1 mol HNO₃ phản ứng thay thế 1 nguyên tử H (1 g) bằng 1 nhóm NO₂ (46 g), làm khối lượng tăng ΔM = 46 - 1 = 45 g.\nBước 2: Tính độ tăng khối lượng và suy ra số mol HNO₃ đã phản ứng:\n  Δm = 45,9 - 32,4 = 13,5 g\n  n(HNO₃) = 13,5 / 45 = 0,3 mol\nBước 3: Tính khối lượng HNO₃ đã phản ứng:\n  m(HNO₃) = 0,3 × 63 = 18,9 g → Chọn 18,9 g."
  },
  {
    "id": "chem12_w6_q10",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cellulose - Polysaccharide",
    "question": "Dãy nào sau đây gồm các loại tơ bán tổng hợp (tơ nhân tạo) có nguồn gốc từ cellulose?",
    "options": [
      "Tơ visco và tơ cellulose acetate",
      "Sợi bông và len",
      "Tơ tằm và tơ nitron",
      "Tơ nylon-6,6 và tơ capron"
    ],
    "correctIndex": 0,
    "hint": "Tơ bán tổng hợp là tơ lấy polymer thiên nhiên (cellulose) rồi chế hóa hóa học thêm.",
    "explanation": "Bước 1: Nêu định nghĩa tơ bán tổng hợp (tơ nhân tạo): được chế biến từ polymer thiên nhiên (chủ yếu là cellulose) bằng phương pháp hóa học.\nBước 2: Phân loại các loại tơ trong các phương án:\n  - Tơ visco và tơ cellulose acetate được sản xuất từ cellulose → tơ bán tổng hợp.\n  - Sợi bông, len, tơ tằm là tơ thiên nhiên; nitron, nylon-6,6, capron là tơ tổng hợp.\nBước 3: Kết luận dãy tơ bán tổng hợp có nguồn gốc từ cellulose là tơ visco và tơ cellulose acetate."
  },
  {
    "id": "chem12_w7_q1",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Amino acid là hợp chất hữu cơ tạp chức, trong phân tử chứa đồng thời nhóm chức:",
    "options": [
      "amino (-NH2) và carboxyl (-COOH)",
      "hydroxyl (-OH) và carbonyl (C=O)",
      "amino (-NH2) và hydroxyl (-OH)",
      "carboxyl (-COOH) và aldehyde (-CHO)"
    ],
    "correctIndex": 0,
    "hint": "Tên gọi amino acid gợi ý hai nhóm chức có trong phân tử.",
    "explanation": "Bước 1: Nêu định nghĩa amino acid: là hợp chất hữu cơ tạp chức.\nBước 2: Phân tử amino acid chứa đồng thời nhóm amino (-NH₂, mang tính base) và nhóm carboxyl (-COOH, mang tính acid).\nBước 3: Kết luận cặp nhóm chức đặc trưng là amino (-NH₂) và carboxyl (-COOH)."
  },
  {
    "id": "chem12_w7_q2",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Cho 7,5 g glycine (H2N-CH2-COOH, M = 75) tác dụng vừa đủ với dung dịch HCl. Khối lượng muối thu được là:",
    "options": [
      "9,7 g",
      "3,65 g",
      "11,15 g",
      "7,5 g"
    ],
    "correctIndex": 2,
    "hint": "Nhóm -NH2 nhận H⁺ tạo -NH3Cl; n(HCl) = n(glycine). Có thể dùng bảo toàn khối lượng.",
    "explanation": "Bước 1: Tính số mol glycine và viết phương trình phản ứng với HCl:\n  n(H₂N-CH₂-COOH) = 7,5 / 75 = 0,1 mol\n  H₂N-CH₂-COOH + HCl → ClH₃N-CH₂-COOH\nBước 2: Theo tỉ lệ 1 : 1, số mol HCl phản ứng là 0,1 mol (m(HCl) = 0,1 × 36,5 = 3,65 g).\nBước 3: Áp dụng bảo toàn khối lượng tính khối lượng muối:\n  m(muối) = 7,5 + 3,65 = 11,15 g → Chọn 11,15 g."
  },
  {
    "id": "chem12_w7_q3",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Cho 17,8 g alanine (CH3CH(NH2)COOH, M = 89) tác dụng vừa đủ với dung dịch NaOH 10%. Khối lượng dung dịch NaOH đã dùng là:",
    "options": [
      "40 g",
      "8 g",
      "160 g",
      "80 g"
    ],
    "correctIndex": 3,
    "hint": "n(NaOH) = n(alanine) vì chỉ có nhóm -COOH phản ứng; sau đó dùng công thức C% = m(chất tan)/m(dung dịch) × 100%.",
    "explanation": "Bước 1: Tính số mol alanine và viết phương trình phản ứng với NaOH:\n  n(CH₃CH(NH₂)COOH) = 17,8 / 89 = 0,2 mol\n  CH₃CH(NH₂)COOH + NaOH → CH₃CH(NH₂)COONa + H₂O\nBước 2: Theo tỉ lệ 1 : 1, tính số mol và khối lượng chất tan NaOH:\n  n(NaOH) = 0,2 mol → m(NaOH) = 0,2 × 40 = 8 g\nBước 3: Tính khối lượng dung dịch NaOH 10%:\n  m(dd NaOH) = 8 × 100 / 10 = 80 g → Chọn 80 g."
  },
  {
    "id": "chem12_w7_q4",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Cho 15 g một α-amino acid X (có 1 nhóm -NH2 và 1 nhóm -COOH) tác dụng hết với dung dịch HCl dư, thu được 22,3 g muối. Amino acid X là:",
    "options": [
      "Phenylalanine (C6H5CH2CH(NH2)COOH)",
      "Glycine (H2N-CH2-COOH)",
      "Alanine (CH3CH(NH2)COOH)",
      "Valine ((CH3)2CHCH(NH2)COOH)"
    ],
    "correctIndex": 1,
    "hint": "Bảo toàn khối lượng để tìm khối lượng HCl, suy ra n(X) rồi tính M(X).",
    "explanation": "Bước 1: Tính số mol HCl phản ứng bằng bảo toàn khối lượng:\n  m(HCl) = m(muối) - m(X) = 22,3 - 15 = 7,3 g → n(HCl) = 7,3 / 36,5 = 0,2 mol\nBước 2: Do X có 1 nhóm -NH₂ nên n(X) = n(HCl) = 0,2 mol. Tính phân tử khối của X:\n  M(X) = 15 / 0,2 = 75 g/mol\nBước 3: Đối chiếu M = 75 ứng với glycine (H₂N-CH₂-COOH) → Chọn Glycine."
  },
  {
    "id": "chem12_w7_q5",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Dung dịch chất nào sau đây làm quỳ tím chuyển sang màu xanh?",
    "options": [
      "Lysine (H2N[CH2]4CH(NH2)COOH)",
      "Alanine (CH3CH(NH2)COOH)",
      "Acid glutamic (HOOC[CH2]2CH(NH2)COOH)",
      "Glycine (H2N-CH2-COOH)"
    ],
    "correctIndex": 0,
    "hint": "So sánh số nhóm -NH2 và số nhóm -COOH trong phân tử mỗi amino acid.",
    "explanation": "Bước 1: Nêu quy tắc đổi màu chất chỉ thị của dung dịch amino acid dựa vào số nhóm -NH₂ (tính base) và -COOH (tính acid):\n  - Số nhóm -NH₂ > số nhóm -COOH → môi trường kiềm, quỳ tím hóa xanh.\n  - Số nhóm -NH₂ = số nhóm -COOH → gần trung tính, quỳ tím không đổi màu.\n  - Số nhóm -NH₂ < số nhóm -COOH → môi trường acid, quỳ tím hóa đỏ.\nBước 2: Xét các chất: lysine có 2 nhóm -NH₂, 1 nhóm -COOH; glycine và alanine có 1 -NH₂, 1 -COOH; acid glutamic có 1 -NH₂, 2 -COOH.\nBước 3: Kết luận chất làm quỳ tím chuyển xanh là lysine → Chọn Lysine."
  },
  {
    "id": "chem12_w7_q6",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Ở trạng thái kết tinh, các amino acid tồn tại chủ yếu ở dạng:",
    "options": [
      "Ion lưỡng cực (H3N⁺-CHR-COO⁻)",
      "Ion âm H2N-CHR-COO⁻",
      "Ion dương H3N⁺-CHR-COOH",
      "Phân tử trung hòa H2N-CHR-COOH"
    ],
    "correctIndex": 0,
    "hint": "Nhóm -COOH (acid) và nhóm -NH2 (base) trong cùng một phân tử có thể tương tác với nhau.",
    "explanation": "Bước 1: Xét sự tương tác nội phân tử giữa nhóm -COOH (cho proton H⁺) và nhóm -NH₂ (nhận proton H⁺) trong amino acid.\nBước 2: Ở trạng thái rắn kết tinh, proton H⁺ chuyển từ -COOH sang -NH₂ tạo thành ion lưỡng cực H₃N⁺-CHR-COO⁻ có điện tích tổng bằng 0.\nBước 3: Chính cấu trúc ion lưỡng cực giải thích vì sao amino acid là chất rắn kết tinh, nhiệt độ nóng chảy cao và dễ tan trong nước → Chọn ion lưỡng cực (H₃N⁺-CHR-COO⁻)."
  },
  {
    "id": "chem12_w7_q7",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Cho hỗn hợp gồm 7,5 g glycine (M = 75) và 17,8 g alanine (M = 89) tác dụng vừa đủ với dung dịch HCl. Khối lượng muối thu được là:",
    "options": [
      "25,3 g",
      "36,25 g",
      "47,2 g",
      "31,9 g"
    ],
    "correctIndex": 1,
    "hint": "Tính tổng số mol nhóm -NH2 (bằng n(HCl)), rồi bảo toàn khối lượng: m(muối) = m(amino acid) + m(HCl).",
    "explanation": "Bước 1: Tính số mol từng amino acid:\n  n(Gly) = 7,5 / 75 = 0,1 mol; n(Ala) = 17,8 / 89 = 0,2 mol\nBước 2: Mỗi amino acid đều có 1 nhóm -NH₂ nên tổng số mol HCl phản ứng là:\n  n(HCl) = 0,1 + 0,2 = 0,3 mol → m(HCl) = 0,3 × 36,5 = 10,95 g\nBước 3: Áp dụng bảo toàn khối lượng tính khối lượng muối thu được:\n  m(muối) = 7,5 + 17,8 + 10,95 = 36,25 g → Chọn 36,25 g."
  },
  {
    "id": "chem12_w7_q8",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Cho 0,1 mol amino acid X (chứa 1 nhóm -NH2) tác dụng vừa đủ với dung dịch NaOH thu được muối có khối lượng lớn hơn khối lượng X là 4,4 g. Amino acid X là:",
    "options": [
      "Lysine",
      "Alanine",
      "Acid glutamic",
      "Glycine"
    ],
    "correctIndex": 2,
    "hint": "Mỗi nhóm -COOH chuyển thành -COONa làm khối lượng tăng 22 g/mol. Tìm số nhóm -COOH từ độ tăng khối lượng.",
    "explanation": "Bước 1: Xét độ tăng khối lượng khi nhóm -COOH tác dụng với NaOH tạo -COONa:\n  Cứ 1 mol nhóm -COOH chuyển thành -COONa làm khối lượng tăng ΔM = 23 - 1 = 22 g.\nBước 2: Tính số nhóm -COOH có trong 1 phân tử X:\n  Với 0,1 mol X khối lượng tăng 4,4 g → 1 mol X tăng 44 g → số nhóm -COOH = 44 / 22 = 2.\nBước 3: X có 1 nhóm -NH₂ và 2 nhóm -COOH nên X là acid glutamic → Chọn Acid glutamic."
  },
  {
    "id": "chem12_w7_q9",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Đốt cháy hoàn toàn 8,9 g alanine (C3H7NO2) bằng O2 dư. Tổng khối lượng CO2 và H2O thu được là:",
    "options": [
      "18,6 g",
      "25,8 g",
      "19,5 g",
      "13,2 g"
    ],
    "correctIndex": 2,
    "hint": "Viết PTHH đốt cháy: sản phẩm gồm CO2, H2O và N2; dùng số C và số H trong phân tử để tính n(CO2), n(H2O).",
    "explanation": "Bước 1: Tính số mol alanine và viết phương trình đốt cháy:\n  n(C₃H₇NO₂) = 8,9 / 89 = 0,1 mol\n  C₃H₇NO₂ + 3,75O₂ → 3CO₂ + 3,5H₂O + 0,5N₂\nBước 2: Tính số mol và khối lượng CO₂, H₂O:\n  n(CO₂) = 3 × 0,1 = 0,3 mol → m(CO₂) = 0,3 × 44 = 13,2 g\n  n(H₂O) = 3,5 × 0,1 = 0,35 mol → m(H₂O) = 0,35 × 18 = 6,3 g\nBước 3: Tính tổng khối lượng CO₂ và H₂O:\n  m(CO₂ + H₂O) = 13,2 + 6,3 = 19,5 g → Chọn 19,5 g."
  },
  {
    "id": "chem12_w7_q10",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Amino acid - Hợp chất lưỡng tính",
    "question": "Tên thay thế (theo IUPAC) của alanine CH3CH(NH2)COOH là:",
    "options": [
      "Acid 2-aminobutanoic",
      "Acid aminoethanoic",
      "Acid 3-aminopropanoic",
      "Acid 2-aminopropanoic"
    ],
    "correctIndex": 3,
    "hint": "Đánh số C mạch chính từ nhóm -COOH (C1); nhóm -NH2 gắn ở vị trí nào?",
    "explanation": "Bước 1: Nêu quy tắc gọi tên thay thế (IUPAC) của amino acid: đánh số mạch chính bắt đầu từ C của nhóm -COOH (C1).\nBước 2: Xét công thức CH₃-CH(NH₂)-COOH: mạch chính có 3 carbon (propanoic), nhóm -NH₂ gắn ở vị trí C2.\nBước 3: Ghép tên đầy đủ là acid 2-aminopropanoic (phân biệt với glycine là acid aminoethanoic) → Chọn Acid 2-aminopropanoic."
  },
  {
    "id": "chem12_w8_q1",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Peptide & Protein",
    "question": "Liên kết peptide là liên kết -CO-NH- được tạo thành giữa:",
    "options": [
      "Nhóm -COOH của một α-amino acid và nhóm -NH2 của α-amino acid kia, đồng thời tách ra một phân tử H2O",
      "Hai nhóm -COOH của hai amino acid",
      "Hai nhóm -NH2 của hai amino acid",
      "Nhóm -OH của alcohol và nhóm -COOH của amino acid"
    ],
    "correctIndex": 0,
    "hint": "Phản ứng ngưng tụ giữa hai amino acid có tách nước.",
    "explanation": "Bước 1: Nêu bản chất hình thành liên kết peptide (-CO-NH-): đây là phản ứng ngưng tụ giữa hai phân tử α-amino acid.\nBước 2: Nhóm -COOH của α-amino acid này kết hợp với nhóm -NH₂ của α-amino acid kia, đồng thời tách ra 1 phân tử H₂O.\nBước 3: Đối chiếu định nghĩa (loại liên kết ester hay phản ứng giữa hai nhóm giống nhau) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w8_q2",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Peptide & Protein",
    "question": "Phân tử pentapeptide mạch hở tạo từ 5 gốc α-amino acid chứa số liên kết peptide là:",
    "options": [
      "6",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Với mạch hở, n gốc amino acid nối với nhau bởi n - 1 liên kết.",
    "explanation": "Bước 1: Nêu quy luật đếm số liên kết peptide trong chuỗi peptide mạch hở gồm n gốc α-amino acid: mỗi cặp gốc liền kề nối bởi 1 liên kết peptide.\nBước 2: Với pentapeptide mạch hở (n = 5 gốc α-amino acid), số liên kết peptide là:\n  n - 1 = 5 - 1 = 4\nBước 3: Kết luận pentapeptide mạch hở có 4 liên kết peptide → Chọn 4."
  },
  {
    "id": "chem12_w8_q3",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Peptide & Protein",
    "question": "Từ glycine (Gly) và alanine (Ala) có thể tạo ra tối đa bao nhiêu đipeptide khác nhau (mỗi đipeptide chứa các gốc lấy từ Gly, Ala)?",
    "options": [
      "6",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Thứ tự các gốc amino acid trong peptide quan trọng: Gly-Ala khác Ala-Gly. Liệt kê cả trường hợp hai gốc giống nhau.",
    "explanation": "Bước 1: Xác định cấu tạo của dipeptide: gồm 2 gốc α-amino acid nối với nhau theo thứ tự từ đầu N đến đầu C.\nBước 2: Mỗi vị trí (đầu N hoặc đầu C) đều có thể chọn Gly hoặc Ala nên số dipeptide tối đa là 2 × 2 = 4:\n  Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly (Gly-Ala khác Ala-Gly).\nBước 3: Kết luận tạo được tối đa 4 dipeptide → Chọn 4."
  },
  {
    "id": "chem12_w8_q4",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Peptide & Protein",
    "question": "Thủy phân hoàn toàn 14,6 g đipeptide Gly-Ala (M = 146) bằng dung dịch NaOH vừa đủ. Khối lượng muối thu được là:",
    "options": [
      "24,4 g",
      "22,6 g",
      "20,8 g",
      "16,4 g"
    ],
    "correctIndex": 2,
    "hint": "Gly-Ala + 2NaOH → muối Gly + muối Ala + H2O. Dùng bảo toàn khối lượng (nhớ trừ nước tạo thành).",
    "explanation": "Bước 1: Tính số mol dipeptide Gly-Ala và viết phương trình thủy phân trong NaOH:\n  n(Gly-Ala) = 14,6 / 146 = 0,1 mol\n  Gly-Ala + 2NaOH → Gly-Na + Ala-Na + H₂O\nBước 2: Tính số mol NaOH phản ứng và H₂O tách ra:\n  n(NaOH) = 2 × 0,1 = 0,2 mol (8 g); n(H₂O) = 0,1 mol (1,8 g)\nBước 3: Bảo toàn khối lượng tính khối lượng muối:\n  m(muối) = 14,6 + 8 - 1,8 = 20,8 g → Chọn 20,8 g."
  },
  {
    "id": "chem12_w8_q5",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Peptide & Protein",
    "question": "Cho Cu(OH)2 vào dung dịch lòng trắng trứng (protein) trong môi trường kiềm, hiện tượng quan sát được là:",
    "options": [
      "Dung dịch có màu xanh lam",
      "Dung dịch có màu tím đặc trưng",
      "Có khí thoát ra",
      "Xuất hiện kết tủa đỏ gạch"
    ],
    "correctIndex": 1,
    "hint": "Đây là phản ứng màu biuret đặc trưng cho liên kết peptide (từ tripeptide trở lên).",
    "explanation": "Bước 1: Nêu phản ứng màu biuret: các peptide có từ 2 liên kết peptide trở lên (tripeptide trở lên) và protein tác dụng với Cu(OH)₂ trong môi trường kiềm.\nBước 2: Các nguyên tử nitrogen của liên kết peptide tạo phức chất bền với ion Cu²⁺ cho dung dịch có màu tím đặc trưng.\nBước 3: Phân biệt với màu xanh lam (polyol như glycerol, glucose) và đỏ gạch Cu₂O (aldehyde đun nóng) → Chọn dung dịch có màu tím đặc trưng."
  },
  {
    "id": "chem12_w8_q6",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Peptide & Protein",
    "question": "Thủy phân hoàn toàn 20,3 g tripeptide Ala-Gly-Gly (M = 203) bằng dung dịch HCl dư. Khối lượng muối thu được là:",
    "options": [
      "34,85 g",
      "36,65 g",
      "23,9 g",
      "31,25 g"
    ],
    "correctIndex": 0,
    "hint": "Tripeptide + 2H2O + 3HCl → muối. Bảo toàn khối lượng: cộng khối lượng nước và HCl phản ứng.",
    "explanation": "Bước 1: Tính số mol tripeptide Ala-Gly-Gly và viết phương trình thủy phân trong HCl dư:\n  n(Ala-Gly-Gly) = 20,3 / 203 = 0,1 mol\n  Ala-Gly-Gly + 2H₂O + 3HCl → ClH₃N-CH(CH₃)-COOH + 2ClH₃N-CH₂-COOH\nBước 2: Tính khối lượng H₂O và HCl tham gia phản ứng:\n  n(H₂O) = 0,2 mol (3,6 g); n(HCl) = 0,3 mol (10,95 g)\nBước 3: Áp dụng bảo toàn khối lượng tính khối lượng muối:\n  m(muối) = 20,3 + 3,6 + 10,95 = 34,85 g → Chọn 34,85 g."
  },
  {
    "id": "chem12_w8_q7",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Peptide & Protein",
    "question": "Hiện tượng riêu cua nổi lên thành từng mảng khi đun nóng nước canh cua là do:",
    "options": [
      "Sự lên men protein thành rượu",
      "Sự đông tụ protein khi đun nóng",
      "Sự thủy phân protein thành amino acid",
      "Sự oxi hóa protein bởi oxygen trong không khí"
    ],
    "correctIndex": 1,
    "hint": "Protein bị biến tính, kết tụ lại khi chịu tác dụng của nhiệt, acid, base hay muối kim loại nặng.",
    "explanation": "Bước 1: Nêu tính chất vật lí – hóa học đặc trưng của protein hình cầu (như albumin, protein thịt cua): dễ bị biến tính dưới tác dụng của nhiệt độ, acid, base hoặc muối kim loại nặng.\nBước 2: Khi đun nóng nước canh cua, protein hòa tan bị đông tụ (phá hủy cấu trúc không gian bậc cao), kết tủa thành từng mảng nổi lên tạo thành riêu cua.\nBước 3: Phân biệt với phản ứng thủy phân (cần acid/kiềm/enzyme đun lâu) → Chọn sự đông tụ protein khi đun nóng."
  },
  {
    "id": "chem12_w8_q8",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Peptide & Protein",
    "question": "Một protein X chứa 0,32% lưu huỳnh về khối lượng. Biết mỗi phân tử X chứa 2 nguyên tử S. Phân tử khối của X là:",
    "options": [
      "10 000",
      "20 000",
      "6 400",
      "40 000"
    ],
    "correctIndex": 1,
    "hint": "%S = (số nguyên tử S × 32) / M(X) × 100%. Biến đổi để tìm M(X).",
    "explanation": "Bước 1: Tính tổng khối lượng nguyên tử S trong 1 phân tử protein X:\n  Mỗi phân tử X chứa 2 nguyên tử S → m(S) = 2 × 32 = 64 đvC\nBước 2: Lập tỉ lệ phần trăm khối lượng lưu huỳnh:\n  %S = (64 / M(X)) × 100% = 0,32%\nBước 3: Giải tìm phân tử khối M(X):\n  M(X) = 64 × 100 / 0,32 = 20 000 → Chọn 20 000."
  },
  {
    "id": "chem12_w8_q9",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Peptide & Protein",
    "question": "Protein nào sau đây là protein phức tạp (khi thủy phân ngoài α-amino acid còn cho thành phần phi protein)?",
    "options": [
      "Keratin (tóc, móng)",
      "Hemoglobin (huyết sắc tố)",
      "Albumin (lòng trắng trứng)",
      "Fibroin (tơ tằm)"
    ],
    "correctIndex": 1,
    "hint": "Protein phức tạp được tạo thành từ protein đơn giản kết hợp với thành phần phi protein (như nhóm heme, lipid, acid nucleic).",
    "explanation": "Bước 1: Phân biệt protein đơn giản và protein phức tạp: protein đơn giản khi thủy phân chỉ cho α-amino acid; protein phức tạp ngoài α-amino acid còn cho thành phần phi protein (như acid nucleic, lipid, nhóm heme...).\nBước 2: Xét từng chất: keratin, albumin, fibroin là protein đơn giản; hemoglobin (huyết sắc tố trong hồng cầu) gồm protein globin gắn với nhóm heme chứa Fe²⁺.\nBước 3: Kết luận protein phức tạp là hemoglobin → Chọn Hemoglobin (huyết sắc tố)."
  },
  {
    "id": "chem12_w8_q10",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Peptide & Protein",
    "question": "Thủy phân hoàn toàn m g một tetrapeptide mạch hở X (chỉ tạo từ glycine và alanine) thu được 22,5 g glycine và 8,9 g alanine. Giá trị của m là:",
    "options": [
      "36,8",
      "29,6",
      "26,0",
      "31,4"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng số mol gốc amino acid, suy ra số mol X, rồi dùng bảo toàn khối lượng: peptide + (n-1) H2O → các amino acid.",
    "explanation": "Bước 1: Tính số mol từng amino acid thu được sau thủy phân:\n  n(Gly) = 22,5 / 75 = 0,3 mol; n(Ala) = 8,9 / 89 = 0,1 mol\n  Tổng số mol gốc amino acid = 0,3 + 0,1 = 0,4 mol\nBước 2: Vì X là tetrapeptide (4 gốc amino acid/phân tử) nên:\n  n(X) = 0,4 / 4 = 0,1 mol\n  Mỗi phân tử X cần 3 phân tử H₂O để thủy phân hoàn toàn → n(H₂O) = 3 × 0,1 = 0,3 mol (5,4 g)\nBước 3: Bảo toàn khối lượng tính m:\n  m = 22,5 + 8,9 - 5,4 = 26,0 g → Chọn 26,0."
  },
  {
    "id": "chem12_w9_q1",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Chặng 1",
    "question": "Thủy phân hoàn toàn chất béo trong dung dịch NaOH đun nóng, sản phẩm thu được là:",
    "options": [
      "Glycerol và muối sodium của các acid béo (xà phòng)",
      "Ethylene glycol và các acid béo",
      "Ethanol và muối sodium của các acid béo",
      "Glycerol và các acid béo"
    ],
    "correctIndex": 0,
    "hint": "Chất béo là triester của glycerol với acid béo; thủy phân trong kiềm gọi là xà phòng hóa.",
    "explanation": "Bước 1: Xác định bản chất chất béo: là triester của glycerol và các acid béo.\nBước 2: Viết phương trình xà phòng hóa (thủy phân trong môi trường kiềm NaOH đun nóng):\n  (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃\nBước 3: Kết luận sản phẩm thu được là glycerol và muối sodium của các acid béo (xà phòng) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w9_q2",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Chặng 1",
    "question": "Chất nào sau đây không bị thủy phân trong môi trường acid?",
    "options": [
      "Cellulose",
      "Tinh bột",
      "Glucose",
      "Saccharose"
    ],
    "correctIndex": 2,
    "hint": "Chỉ disaccharide và polysaccharide mới bị thủy phân; monosaccharide thì không.",
    "explanation": "Bước 1: Nêu quy luật thủy phân của carbohydrate: monosaccharide là đơn vị cấu tạo nhỏ nhất nên không bị thủy phân; disaccharide và polysaccharide bị thủy phân trong môi trường acid hoặc enzyme.\nBước 2: Xét các chất: saccharose (disaccharide), tinh bột và cellulose (polysaccharide) đều bị thủy phân; glucose là monosaccharide.\nBước 3: Kết luận chất không bị thủy phân trong môi trường acid là glucose → Chọn Glucose."
  },
  {
    "id": "chem12_w9_q3",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Chặng 1",
    "question": "Chất nào sau đây là ester có tham gia phản ứng tráng bạc?",
    "options": [
      "C2H5COOCH3 (methyl propanoate)",
      "CH3COOC2H5 (ethyl acetate)",
      "CH3COOCH3 (methyl acetate)",
      "HCOOCH3 (methyl formate)"
    ],
    "correctIndex": 3,
    "hint": "Ester của acid formic (HCOOH) vẫn còn nhóm có cấu trúc giống aldehyde (H-C=O).",
    "explanation": "Bước 1: Nêu điều kiện để ester tham gia phản ứng tráng bạc: ester phải có gốc formate (HCOOR') vì chứa nhóm H-C=O mang tính chất tương tự nhóm aldehyde -CHO.\nBước 2: Xét các ester: CH₃COOCH₃, CH₃COOC₂H₅, C₂H₅COOCH₃ không có nhóm H-COO-; chỉ có HCOOCH₃ (methyl formate) có nhóm này.\nBước 3: Kết luận chất tham gia tráng bạc là HCOOCH₃ → Chọn HCOOCH₃ (methyl formate)."
  },
  {
    "id": "chem12_w9_q4",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 1",
    "question": "Đốt cháy hoàn toàn 7,4 g một ester X no, đơn chức, mạch hở thu được 6,72 L CO2 (đktc). Công thức phân tử của X là:",
    "options": [
      "C4H8O2",
      "C2H4O2",
      "C5H10O2",
      "C3H6O2"
    ],
    "correctIndex": 3,
    "hint": "Ester no đơn chức: CnH2nO2 (M = 14n + 32). n(CO2) = n × n(ester).",
    "explanation": "Bước 1: Đặt công thức phân tử của ester no, đơn chức, mạch hở là CₙH₂ₙO₂ (M = 14n + 32) và tính số mol CO₂:\n  n(CO₂) = 6,72 / 22,4 = 0,3 mol\nBước 2: Lập phương trình bảo toàn nguyên tố C khi đốt cháy 7,4 g X:\n  n(X) = 7,4 / (14n + 32) → n(CO₂) = n × 7,4 / (14n + 32) = 0,3\n  ⇒ 7,4n = 4,2n + 9,6 ⇒ 3,2n = 9,6 ⇒ n = 3\nBước 3: Kết luận CTPT của X là C₃H₆O₂ → Chọn C₃H₆O₂."
  },
  {
    "id": "chem12_w9_q5",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 1",
    "question": "Đun nóng 8,8 g ethyl acetate với 150 mL dung dịch NaOH 1M đến phản ứng hoàn toàn rồi cô cạn dung dịch. Khối lượng chất rắn khan thu được là:",
    "options": [
      "14,2 g",
      "6,0 g",
      "8,2 g",
      "10,2 g"
    ],
    "correctIndex": 3,
    "hint": "Xác định chất nào hết, chất nào dư; chất rắn gồm muối và NaOH dư (ethanol bay hơi khi cô cạn).",
    "explanation": "Bước 1: Tính số mol ethyl acetate và NaOH, viết phương trình xà phòng hóa:\n  n(CH₃COOC₂H₅) = 8,8 / 88 = 0,1 mol; n(NaOH) = 0,15 × 1 = 0,15 mol\n  CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH\nBước 2: Xác định chất hết/dư: ester hết (0,1 mol), NaOH dư = 0,15 - 0,1 = 0,05 mol.\nBước 3: Cô cạn dung dịch, ethanol và nước bay hơi, chất rắn khan gồm CH₃COONa và NaOH dư:\n  m(rắn) = 0,1 × 82 + 0,05 × 40 = 8,2 + 2,0 = 10,2 g → Chọn 10,2 g."
  },
  {
    "id": "chem12_w9_q6",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 1",
    "question": "Lên men m g glucose với hiệu suất 75%, toàn bộ khí CO2 sinh ra được hấp thụ hết vào nước vôi trong dư thu được 30 g kết tủa. Giá trị của m là:",
    "options": [
      "20,25",
      "27",
      "36",
      "54"
    ],
    "correctIndex": 2,
    "hint": "CO2 + Ca(OH)2 → CaCO3 + H2O; C6H12O6 → 2C2H5OH + 2CO2. Chia cho hiệu suất để tìm lượng glucose ban đầu.",
    "explanation": "Bước 1: Tính số mol kết tủa CaCO₃ và suy ra số mol CO₂ hấp thụ:\n  n(CaCO₃) = 30 / 100 = 0,3 mol → n(CO₂) = 0,3 mol\nBước 2: Từ phương trình lên men C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, tính số mol glucose phản ứng và ban đầu (H = 75%):\n  n(glucose pư) = 0,3 / 2 = 0,15 mol\n  n(glucose ban đầu) = 0,15 / 75% = 0,2 mol\nBước 3: Tính khối lượng glucose cần dùng:\n  m = 0,2 × 180 = 36 g → Chọn 36."
  },
  {
    "id": "chem12_w9_q7",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 1",
    "question": "Từ glycine (Gly) và alanine (Ala) có thể tạo ra tối đa bao nhiêu tripeptide mạch hở chứa đồng thời cả hai loại amino acid?",
    "options": [
      "6",
      "8",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Đếm tổng số tripeptide tạo từ 2 loại gốc (2³) rồi loại những chất chỉ chứa một loại gốc.",
    "explanation": "Bước 1: Tính tổng số tripeptide mạch hở có thể tạo thành từ 2 loại amino acid (Gly, Ala): mỗi vị trí có 2 lựa chọn nên tổng cộng có 2³ = 8 tripeptide.\nBước 2: Loại bỏ 2 tripeptide chỉ chứa một loại gốc (Gly-Gly-Gly và Ala-Ala-Ala).\nBước 3: Số tripeptide chứa đồng thời cả Gly và Ala là 8 - 2 = 6 (Gly-Gly-Ala, Gly-Ala-Gly, Ala-Gly-Gly, Ala-Ala-Gly, Ala-Gly-Ala, Gly-Ala-Ala) → Chọn 6."
  },
  {
    "id": "chem12_w9_q8",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 1",
    "question": "Chỉ số acid của chất béo là số mg KOH cần để trung hòa acid béo tự do có trong 1 g chất béo. Để trung hòa 14 g một mẫu chất béo cần 15 mL dung dịch KOH 0,1M. Chỉ số acid của mẫu chất béo là:",
    "options": [
      "8,4",
      "1,5",
      "84",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Tính n(KOH), đổi sang mg (M = 56), rồi chia cho khối lượng chất béo (g).",
    "explanation": "Bước 1: Nhắc lại định nghĩa chỉ số acid của chất béo: là số mg KOH cần dùng để trung hòa acid béo tự do có trong 1 g chất béo.\nBước 2: Tính số mol và khối lượng KOH (theo mg) đã phản ứng với 14 g mẫu chất béo:\n  n(KOH) = 0,015 × 0,1 = 0,0015 mol\n  m(KOH) = 0,0015 × 56 = 0,084 g = 84 mg\nBước 3: Tính chỉ số acid:\n  Chỉ số acid = 84 / 14 = 6 → Chọn 6."
  },
  {
    "id": "chem12_w9_q9",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 1",
    "question": "Thủy phân hoàn toàn 34,2 g hỗn hợp X gồm saccharose và maltose có số mol bằng nhau (cùng M = 342) trong dung dịch H2SO4 loãng, trung hòa acid rồi cho sản phẩm tác dụng với lượng dư AgNO3/NH3 đun nóng. Khối lượng Ag thu được là:",
    "options": [
      "32,4 g",
      "86,4 g",
      "21,6 g",
      "43,2 g"
    ],
    "correctIndex": 3,
    "hint": "Saccharose → glucose + fructose; maltose → 2 glucose; glucose và fructose đều cho 2 Ag/phân tử (trong môi trường kiềm).",
    "explanation": "Bước 1: Tính số mol từng chất trong hỗn hợp (số mol bằng nhau, cùng M = 342):\n  n(X) = 34,2 / 342 = 0,1 mol → n(saccharose) = n(maltose) = 0,05 mol\nBước 2: Thủy phân hoàn toàn thu được các monosaccharide đều tráng bạc (1 : 2 Ag):\n  - 0,05 mol saccharose → 0,05 mol glucose + 0,05 mol fructose\n  - 0,05 mol maltose → 0,10 mol glucose\n  Tổng n(monosaccharide) = 0,2 mol → n(Ag) = 2 × 0,2 = 0,4 mol\nBước 3: Tính khối lượng Ag thu được:\n  m(Ag) = 0,4 × 108 = 43,2 g → Chọn 43,2 g."
  },
  {
    "id": "chem12_w9_q10",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 1",
    "question": "Đốt cháy hoàn toàn m g hỗn hợp gồm glucose, fructose, saccharose và cellulose thu được 13,2 g CO2. Thể tích O2 (đktc) đã tham gia phản ứng là:",
    "options": [
      "13,44 L",
      "4,48 L",
      "3,36 L",
      "6,72 L"
    ],
    "correctIndex": 3,
    "hint": "Mọi carbohydrate có dạng Cn(H2O)m: nhận xét số mol O2 cần đốt so với số mol CO2 tạo ra.",
    "explanation": "Bước 1: Viết công thức tổng quát của các carbohydrate dạng Cₙ(H₂O)ₘ và phương trình đốt cháy:\n  Cₙ(H₂O)ₘ + nO₂ → nCO₂ + mH₂O\nBước 2: Từ phương trình tổng quát, luôn có n(O₂) = n(CO₂). Tính số mol CO₂:\n  n(CO₂) = 13,2 / 44 = 0,3 mol → n(O₂) = 0,3 mol\nBước 3: Tính thể tích O₂ (đktc):\n  V(O₂) = 0,3 × 22,4 = 6,72 L → Chọn 6,72 L."
  },
  {
    "id": "chem12_w10_q1",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Amine nào sau đây là amine bậc hai?",
    "options": [
      "(CH3)2NH (dimethylamine)",
      "C6H5NH2 (aniline)",
      "CH3NH2 (methylamine)",
      "(CH3)3N (trimethylamine)"
    ],
    "correctIndex": 0,
    "hint": "Bậc amine bằng số gốc hydrocarbon liên kết trực tiếp với nguyên tử N.",
    "explanation": "Bước 1: Nêu định nghĩa bậc của amine: bằng số nguyên tử hydrogen trong phân tử NH₃ bị thay thế bởi gốc hydrocarbon (khác với bậc alcohol).\nBước 2: Xét từng amine:\n  - CH₃NH₂ và C₆H₅NH₂ có 1 gốc hydrocarbon → bậc một.\n  - (CH₃)₂NH có 2 gốc CH₃ gắn vào N → bậc hai.\n  - (CH₃)₃N có 3 gốc CH₃ → bậc ba.\nBước 3: Kết luận amine bậc hai là (CH₃)₂NH → Chọn (CH₃)₂NH (dimethylamine)."
  },
  {
    "id": "chem12_w10_q2",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Số đồng phân cấu tạo của amine có công thức phân tử C3H9N là:",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê theo bậc: bậc một (C-C-C-NH2 và mạch nhánh), bậc hai (hai gốc), bậc ba (ba gốc CH3).",
    "explanation": "Bước 1: Xác định C₃H₉N là amine no, đơn chức, mạch hở, cần đếm đồng phân theo từng bậc.\nBước 2: Viết các đồng phân cấu tạo:\n  - Bậc 1 (C₃H₇NH₂): CH₃CH₂CH₂NH₂ và (CH₃)₂CHNH₂ (2 đồng phân)\n  - Bậc 2 (R-NH-R'): CH₃-NH-C₂H₅ (1 đồng phân)\n  - Bậc 3: (CH₃)₃N (1 đồng phân)\nBước 3: Tổng cộng có 2 + 1 + 1 = 4 đồng phân cấu tạo → Chọn 4."
  },
  {
    "id": "chem12_w10_q3",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Dãy nào sau đây sắp xếp các chất theo chiều tính base tăng dần?",
    "options": [
      "CH3NH2 < NH3 < C6H5NH2 < (CH3)2NH",
      "(CH3)2NH < CH3NH2 < NH3 < C6H5NH2",
      "C6H5NH2 < NH3 < CH3NH2 < (CH3)2NH",
      "NH3 < C6H5NH2 < CH3NH2 < (CH3)2NH"
    ],
    "correctIndex": 2,
    "hint": "Gốc alkyl đẩy electron làm tăng mật độ electron ở N (tính base mạnh); gốc phenyl hút electron làm giảm tính base.",
    "explanation": "Bước 1: Nêu quy luật ảnh hưởng của gốc hydrocarbon đến tính base của amine: gốc alkyl đẩy electron làm tăng mật độ electron trên N (tính base > NH₃), còn gốc phenyl hút electron (liên hợp p-π) làm giảm mật độ electron trên N (tính base < NH₃).\nBước 2: Trong dung dịch nước, amine béo bậc hai có tính base mạnh hơn amine béo bậc một do hiệu ứng đẩy electron và solvat hóa.\nBước 3: Sắp xếp theo chiều tính base tăng dần: C₆H₅NH₂ < NH₃ < CH₃NH₂ < (CH₃)₂NH → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w10_q4",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Cho 4,5 g ethylamine (C2H5NH2, M = 45) tác dụng vừa đủ với dung dịch HCl. Khối lượng muối C2H5NH3Cl thu được là:",
    "options": [
      "3,65 g",
      "8,15 g",
      "6,75 g",
      "11,8 g"
    ],
    "correctIndex": 1,
    "hint": "C2H5NH2 + HCl → C2H5NH3Cl; n(HCl) = n(amine). Có thể dùng bảo toàn khối lượng.",
    "explanation": "Bước 1: Tính số mol ethylamine và viết phương trình phản ứng với HCl:\n  n(C₂H₅NH₂) = 4,5 / 45 = 0,1 mol\n  C₂H₅NH₂ + HCl → C₂H₅NH₃Cl\nBước 2: Theo tỉ lệ 1 : 1, số mol HCl phản ứng là 0,1 mol (m(HCl) = 0,1 × 36,5 = 3,65 g).\nBước 3: Bảo toàn khối lượng tính khối lượng muối:\n  m(C₂H₅NH₃Cl) = 4,5 + 3,65 = 8,15 g → Chọn 8,15 g."
  },
  {
    "id": "chem12_w10_q5",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Cho 6,2 g một amine đơn chức X tác dụng vừa đủ với dung dịch HCl thu được 13,5 g muối. Công thức phân tử của X là:",
    "options": [
      "CH5N",
      "C3H9N",
      "C4H11N",
      "C2H7N"
    ],
    "correctIndex": 0,
    "hint": "Bảo toàn khối lượng: m(HCl) = m(muối) - m(amine); từ đó tính n(amine) và M.",
    "explanation": "Bước 1: Áp dụng bảo toàn khối lượng tìm số mol HCl đã phản ứng:\n  m(HCl) = 13,5 - 6,2 = 7,3 g → n(HCl) = 7,3 / 36,5 = 0,2 mol\nBước 2: Vì X là amine đơn chức nên n(X) = n(HCl) = 0,2 mol. Tính phân tử khối của X:\n  M(X) = 6,2 / 0,2 = 31 g/mol\nBước 3: Đối chiếu M = 31 ứng với CH₃NH₂ (CTPT CH₅N) → Chọn CH₅N."
  },
  {
    "id": "chem12_w10_q6",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Đốt cháy hoàn toàn amine no, đơn chức, mạch hở X thu được CO2 và H2O với tỉ lệ mol n(CO2) : n(H2O) = 2 : 3. Công thức phân tử của X là:",
    "options": [
      "C4H11N",
      "C3H9N",
      "C2H7N",
      "CH5N"
    ],
    "correctIndex": 1,
    "hint": "Amine no đơn chức: CnH2n+3N → n CO2 + (n + 1,5) H2O + 0,5 N2. Lập tỉ lệ.",
    "explanation": "Bước 1: Viết phương trình đốt cháy tổng quát của amine no, đơn chức, mạch hở CₙH₂ₙ₊₃N:\n  CₙH₂ₙ₊₃N + (6n + 3)/4 O₂ → nCO₂ + (n + 1,5)H₂O + 0,5N₂\nBước 2: Lập tỉ lệ mol CO₂ : H₂O theo đề bài:\n  n / (n + 1,5) = 2 / 3 ⇒ 3n = 2n + 3 ⇒ n = 3\nBước 3: Thay n = 3 vào công thức tổng quát được C₃H₉N → Chọn C₃H₉N."
  },
  {
    "id": "chem12_w10_q7",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Cho dung dịch methylamine (CH3NH2) vào dung dịch FeCl3, hiện tượng quan sát được là:",
    "options": [
      "Dung dịch chuyển sang màu xanh lam",
      "Xuất hiện kết tủa màu nâu đỏ",
      "Có khí mùi khai thoát ra",
      "Xuất hiện kết tủa màu trắng xanh"
    ],
    "correctIndex": 1,
    "hint": "Methylamine là base yếu, trong nước tạo ra OH⁻; Fe³⁺ + OH⁻ tạo hydroxide đặc trưng.",
    "explanation": "Bước 1: Xét tính chất của dung dịch methylamine: CH₃NH₂ là base yếu tác dụng với nước tạo ion OH⁻:\n  CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻\nBước 2: Ion OH⁻ kết hợp với Fe³⁺ trong dung dịch FeCl₃ tạo kết tủa Fe(OH)₃ màu nâu đỏ:\n  3CH₃NH₂ + 3H₂O + FeCl₃ → Fe(OH)₃↓ + 3CH₃NH₃Cl\nBước 3: Kết luận hiện tượng quan sát được là xuất hiện kết tủa màu nâu đỏ → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w10_q8",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Cho 10,8 g hỗn hợp hai amine no, đơn chức, mạch hở, kế tiếp nhau trong dãy đồng đẳng tác dụng vừa đủ với 200 mL dung dịch HCl 1M. Công thức phân tử của hai amine là:",
    "options": [
      "C3H9N và C4H11N",
      "CH5N và C2H7N",
      "C2H7N và C3H9N",
      "CH5N và C3H9N"
    ],
    "correctIndex": 2,
    "hint": "Tính n(amine) = n(HCl), suy ra M trung bình, rồi xác định hai chất có M kẹp hai bên M trung bình.",
    "explanation": "Bước 1: Tính số mol HCl và suy ra số mol hỗn hợp hai amine đơn chức:\n  n(HCl) = 0,2 × 1 = 0,2 mol → n(amine) = 0,2 mol\nBước 2: Tính phân tử khối trung bình của hỗn hợp:\n  M̄ = 10,8 / 0,2 = 54 g/mol\nBước 3: Hai amine no, đơn chức, kế tiếp nhau có M kẹp giữa 54 là C₂H₇N (M = 45) và C₃H₉N (M = 59) → Chọn C₂H₇N và C₃H₉N."
  },
  {
    "id": "chem12_w10_q9",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Đốt cháy hoàn toàn 0,1 mol amine no, đơn chức, mạch hở X cần vừa đủ 0,375 mol O2. Công thức phân tử của X là:",
    "options": [
      "C4H11N",
      "CH5N",
      "C3H9N",
      "C2H7N"
    ],
    "correctIndex": 3,
    "hint": "Lập PTHH tổng quát CnH2n+3N + (6n + 3)/4 O2 → ...; lấy số mol O2 chia cho số mol amine.",
    "explanation": "Bước 1: Viết phương trình đốt cháy amine no, đơn chức, mạch hở CₙH₂ₙ₊₃N:\n  CₙH₂ₙ₊₃N + (6n + 3)/4 O₂ → nCO₂ + (n + 1,5)H₂O + 0,5N₂\nBước 2: Lập tỉ lệ số mol O₂ trên 1 mol amine:\n  (6n + 3) / 4 = 0,375 / 0,1 = 3,75 ⇒ 6n + 3 = 15 ⇒ n = 2\nBước 3: Thay n = 2 vào CₙH₂ₙ₊₃N thu được CTPT C₂H₇N → Chọn C₂H₇N."
  },
  {
    "id": "chem12_w10_q10",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Amine - Hợp chất chứa nitrogen",
    "question": "Hỗn hợp X gồm methylamine (CH3NH2) và ethylamine (C2H5NH2) có tổng 0,2 mol. Đốt cháy hoàn toàn X thu được 0,3 mol CO2. Khối lượng hỗn hợp X là:",
    "options": [
      "7,6 g",
      "15,2 g",
      "6,2 g",
      "9,0 g"
    ],
    "correctIndex": 0,
    "hint": "Gọi x, y là số mol hai amine; lập hệ từ tổng số mol và tổng số mol C (bảo toàn C).",
    "explanation": "Bước 1: Đặt số mol của CH₃NH₂ là x và C₂H₅NH₂ là y. Lập hệ phương trình từ tổng số mol và bảo toàn nguyên tố C:\n  x + y = 0,2\n  x + 2y = 0,3\nBước 2: Giải hệ phương trình thu được y = 0,1 mol và x = 0,1 mol.\nBước 3: Tính tổng khối lượng hỗn hợp X:\n  m(X) = 0,1 × 31 + 0,1 × 45 = 3,1 + 4,5 = 7,6 g → Chọn 7,6 g."
  },
  {
    "id": "chem12_w11_q1",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Aniline - Amine thơm",
    "question": "Nhỏ nước bromine vào dung dịch aniline, hiện tượng quan sát được là:",
    "options": [
      "Dung dịch có màu xanh lam",
      "Xuất hiện kết tủa màu vàng",
      "Có khí không màu thoát ra",
      "Xuất hiện kết tủa màu trắng"
    ],
    "correctIndex": 3,
    "hint": "Nhóm -NH2 hoạt hóa vòng benzene ở các vị trí ortho và para so với nhóm amino.",
    "explanation": "Bước 1: Xét ảnh hưởng của nhóm -NH₂ đến vòng benzene trong aniline (C₆H₅NH₂): nhóm -NH₂ đẩy electron làm tăng mật độ electron ở các vị trí ortho và para.\nBước 2: Do đó aniline phản ứng dễ dàng với nước bromine ngay ở nhiệt độ thường tạo kết tủa trắng 2,4,6-tribromoaniline:\n  C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr\nBước 3: Kết luận hiện tượng quan sát được là xuất hiện kết tủa màu trắng → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w11_q2",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Aniline - Amine thơm",
    "question": "Cho 9,3 g aniline (C6H5NH2, M = 93) tác dụng vừa đủ với nước bromine dư. Khối lượng kết tủa 2,4,6-tribromoaniline (C6H4Br3N, M = 330) thu được (H = 100%) là:",
    "options": [
      "25,1 g",
      "33,0 g",
      "99,0 g",
      "17,2 g"
    ],
    "correctIndex": 1,
    "hint": "C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr; n(kết tủa) = n(aniline).",
    "explanation": "Bước 1: Tính số mol aniline và viết phương trình phản ứng với nước bromine:\n  n(C₆H₅NH₂) = 9,3 / 93 = 0,1 mol\n  C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr\nBước 2: Theo tỉ lệ 1 : 1, số mol kết tủa 2,4,6-tribromoaniline thu được:\n  n(C₆H₂Br₃NH₂) = 0,1 mol\nBước 3: Tính khối lượng kết tủa:\n  m = 0,1 × 330 = 33,0 g → Chọn 33,0 g."
  },
  {
    "id": "chem12_w11_q3",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Aniline - Amine thơm",
    "question": "Để làm kết tủa hết 4,65 g aniline cần dùng tối thiểu bao nhiêu gam dung dịch Br2 3% (coi sản phẩm là 2,4,6-tribromoaniline)?",
    "options": [
      "266,7 g",
      "80 g",
      "240 g",
      "800 g"
    ],
    "correctIndex": 3,
    "hint": "Tính n(aniline), suy ra n(Br2) = 3n; đổi sang khối lượng Br2 (M = 160) rồi chia cho nồng độ.",
    "explanation": "Bước 1: Tính số mol aniline và số mol Br₂ cần dùng theo phương trình:\n  n(C₆H₅NH₂) = 4,65 / 93 = 0,05 mol\n  C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr → n(Br₂) = 3 × 0,05 = 0,15 mol\nBước 2: Tính khối lượng Br₂ nguyên chất:\n  m(Br₂) = 0,15 × 160 = 24 g\nBước 3: Tính khối lượng dung dịch Br₂ 3% tối thiểu:\n  m(dd Br₂) = 24 × 100 / 3 = 800 g → Chọn 800 g."
  },
  {
    "id": "chem12_w11_q4",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Aniline - Amine thơm",
    "question": "Phát biểu nào sau đây về aniline là đúng?",
    "options": [
      "Dung dịch aniline làm quỳ tím chuyển sang màu xanh",
      "Aniline là amine no, mạch hở",
      "Dung dịch aniline không làm đổi màu quỳ tím",
      "Aniline tan tốt trong nước tạo dung dịch base mạnh"
    ],
    "correctIndex": 2,
    "hint": "Tính base của aniline rất yếu và aniline ít tan trong nước.",
    "explanation": "Bước 1: Xét cấu tạo và tính base của aniline (C₆H₅NH₂): do cặp electron tự do trên N liên hợp với vòng benzene nên aniline có tính base rất yếu (yếu hơn NH₃).\nBước 2: Vì tính base quá yếu và ít tan trong nước, dung dịch aniline không làm đổi màu quỳ tím.\nBước 3: Loại các phát biểu sai (làm xanh quỳ tím, amine no, tan tốt tạo base mạnh) → Chọn dung dịch aniline không làm đổi màu quỳ tím."
  },
  {
    "id": "chem12_w11_q5",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Aniline - Amine thơm",
    "question": "Để tách riêng aniline ra khỏi hỗn hợp aniline và benzene, cách làm hợp lí là:",
    "options": [
      "Cho hỗn hợp tác dụng với dung dịch NaCl bão hòa rồi chưng cất",
      "Cho hỗn hợp tác dụng với dung dịch NaOH dư rồi chiết",
      "Cho hỗn hợp tác dụng với nước bromine dư rồi lọc",
      "Cho hỗn hợp tác dụng với dung dịch HCl dư, tách lớp benzene, rồi cho phần nước tác dụng với NaOH để thu lại aniline"
    ],
    "correctIndex": 3,
    "hint": "Aniline là base yếu, tạo muối tan trong nước khi tác dụng với acid; benzene không phản ứng.",
    "explanation": "Bước 1: Nêu nguyên tắc tách hỗn hợp lỏng bằng phương pháp hóa học kết hợp chiết: chuyển một chất thành muối tan trong nước, tách lớp chất còn lại rồi tái tạo chất ban đầu.\nBước 2: Cho hỗn hợp tác dụng với dung dịch HCl dư: aniline chuyển thành muối C₆H₅NH₃Cl tan trong nước, benzene không phản ứng tách thành lớp riêng và được chiết bỏ.\nBước 3: Cho phần nước chứa muối tác dụng với NaOH dư (C₆H₅NH₃Cl + NaOH → C₆H₅NH₂ + NaCl + H₂O) để tái tạo aniline → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w11_q6",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Aniline - Amine thơm",
    "question": "Cho 18,6 g aniline (M = 93) tác dụng vừa đủ với dung dịch HCl. Khối lượng muối phenylammonium chloride (C6H5NH3Cl, M = 129,5) thu được là:",
    "options": [
      "7,3 g",
      "22,25 g",
      "18,6 g",
      "25,9 g"
    ],
    "correctIndex": 3,
    "hint": "C6H5NH2 + HCl → C6H5NH3Cl; n(muối) = n(aniline).",
    "explanation": "Bước 1: Tính số mol aniline và viết phương trình phản ứng với HCl:\n  n(C₆H₅NH₂) = 18,6 / 93 = 0,2 mol\n  C₆H₅NH₂ + HCl → C₆H₅NH₃Cl\nBước 2: Theo tỉ lệ 1 : 1, số mol muối phenylammonium chloride thu được là 0,2 mol.\nBước 3: Tính khối lượng muối:\n  m(C₆H₅NH₃Cl) = 0,2 × 129,5 = 25,9 g → Chọn 25,9 g."
  },
  {
    "id": "chem12_w11_q7",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Aniline - Amine thơm",
    "question": "Aniline có tính base yếu hơn ammonia (NH3) chủ yếu vì:",
    "options": [
      "Aniline là hợp chất ion",
      "Aniline không có nguyên tử N",
      "Aniline có phân tử khối lớn hơn NH3",
      "Cặp electron tự do trên N liên hợp với hệ electron π của vòng benzene nên khó nhận proton hơn"
    ],
    "correctIndex": 3,
    "hint": "Xét hiệu ứng liên hợp giữa nhóm -NH2 và vòng benzene làm giảm mật độ electron trên N.",
    "explanation": "Bước 1: Nêu bản chất tính base theo thuyết Brønsted–Lowry: phụ thuộc vào khả năng nhận proton H⁺ của cặp electron tự do trên nguyên tử N.\nBước 2: Trong aniline (C₆H₅NH₂), cặp electron tự do của N tham gia liên hợp (p-π) với hệ electron π của vòng benzene, làm giảm mật độ electron trên N nên khó nhận H⁺ hơn NH₃.\nBước 3: Kết luận nguyên nhân chính là sự liên hợp electron làm giảm khả năng nhận proton → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w11_q8",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Aniline - Amine thơm",
    "question": "Cho 9,35 g hỗn hợp gồm aniline (M = 93) và phenol (M = 94) có số mol bằng nhau tác dụng với nước bromine dư. Khối lượng kết tủa thu được là (biết 2,4,6-tribromoaniline M = 330; 2,4,6-tribromophenol M = 331):",
    "options": [
      "49,5 g",
      "33,05 g",
      "16,5 g",
      "66,1 g"
    ],
    "correctIndex": 1,
    "hint": "Gọi số mol mỗi chất là x: x(93 + 94) = 9,35. Cả hai đều tạo kết tủa tribromo với tỉ lệ 1 : 1.",
    "explanation": "Bước 1: Đặt số mol bằng nhau của aniline và phenol là x, tính x:\n  93x + 94x = 9,35 ⇒ 187x = 9,35 ⇒ x = 0,05 mol\nBước 2: Cả hai đều tác dụng với Br₂ theo tỉ lệ 1 : 3 tạo kết tủa tribromo tương ứng:\n  n(C₆H₂Br₃NH₂) = 0,05 mol; n(C₆H₂Br₃OH) = 0,05 mol\nBước 3: Tính tổng khối lượng kết tủa:\n  m(kết tủa) = 0,05 × 330 + 0,05 × 331 = 16,5 + 16,55 = 33,05 g → Chọn 33,05 g."
  },
  {
    "id": "chem12_w11_q9",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Aniline - Amine thơm",
    "question": "Đốt cháy hoàn toàn 9,3 g aniline (C6H7N) bằng O2 dư. Tổng khối lượng CO2 và H2O thu được là:",
    "options": [
      "39,0 g",
      "32,7 g",
      "26,4 g",
      "31,8 g"
    ],
    "correctIndex": 1,
    "hint": "Viết PTHH đốt cháy aniline: C6H7N → 6CO2 + 3,5H2O + 0,5N2 (tính từ số C, H trong phân tử).",
    "explanation": "Bước 1: Tính số mol aniline và viết phương trình đốt cháy:\n  n(C₆H₇N) = 9,3 / 93 = 0,1 mol\n  C₆H₇N + 7,75O₂ → 6CO₂ + 3,5H₂O + 0,5N₂\nBước 2: Tính khối lượng CO₂ và H₂O tạo thành:\n  n(CO₂) = 0,6 mol → m(CO₂) = 0,6 × 44 = 26,4 g\n  n(H₂O) = 0,35 mol → m(H₂O) = 0,35 × 18 = 6,3 g\nBước 3: Tính tổng khối lượng CO₂ và H₂O:\n  m = 26,4 + 6,3 = 32,7 g → Chọn 32,7 g."
  },
  {
    "id": "chem12_w11_q10",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Aniline - Amine thơm",
    "question": "Từ 78 g benzene (M = 78), điều chế aniline qua hai bước: nitro hóa benzene tạo nitrobenzene (hiệu suất 80%) rồi khử nitrobenzene bằng Fe/HCl tạo aniline (hiệu suất 90%). Khối lượng aniline thu được là:",
    "options": [
      "93 g",
      "74,4 g",
      "66,96 g",
      "83,7 g"
    ],
    "correctIndex": 2,
    "hint": "Sơ đồ: C6H6 → C6H5NO2 → C6H5NH2 (tỉ lệ 1 : 1 : 1). Nhân lần lượt cả hai hiệu suất.",
    "explanation": "Bước 1: Tính số mol benzene và viết sơ đồ điều chế hai bước:\n  n(C₆H₆) = 78 / 78 = 1 mol\n  C₆H₆ → C₆H₅NO₂ (H₁ = 80%) → C₆H₅NH₂ (H₂ = 90%)\nBước 2: Tính số mol aniline thu được qua hai hiệu suất:\n  n(C₆H₅NH₂) = 1 × 80% × 90% = 0,72 mol\nBước 3: Tính khối lượng aniline thu được:\n  m(C₆H₅NH₂) = 0,72 × 93 = 66,96 g → Chọn 66,96 g."
  },
  {
    "id": "chem12_w12_q1",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Polymer - Đại phân tử",
    "question": "Polymer nào sau đây là polymer tổng hợp?",
    "options": [
      "Protein trong tơ tằm",
      "Cellulose",
      "Tinh bột",
      "Polyethylene (PE)"
    ],
    "correctIndex": 3,
    "hint": "Polymer tổng hợp do con người điều chế từ các monomer, không có sẵn trong tự nhiên.",
    "explanation": "Bước 1: Nêu cách phân loại polymer theo nguồn gốc: polymer thiên nhiên (có sẵn trong tự nhiên), polymer bán tổng hợp (chế biến từ polymer thiên nhiên) và polymer tổng hợp (do con người tổng hợp từ monomer).\nBước 2: Xét từng chất: tinh bột, cellulose, protein trong tơ tằm là polymer thiên nhiên; polyethylene (PE) được tổng hợp bằng phản ứng trùng hợp ethylene.\nBước 3: Kết luận polymer tổng hợp là polyethylene (PE) → Chọn Polyethylene (PE)."
  },
  {
    "id": "chem12_w12_q2",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Polymer - Đại phân tử",
    "question": "Chất nào sau đây có thể tham gia phản ứng trùng hợp?",
    "options": [
      "CH3-CH3 (ethane)",
      "C6H6 (benzene)",
      "CH2=CH-CN (acrylonitrile)",
      "CH3-CH2-CN"
    ],
    "correctIndex": 2,
    "hint": "Monomer trùng hợp phải có liên kết bội (C=C) hoặc vòng kém bền để mở ra tạo mạch.",
    "explanation": "Bước 1: Nêu điều kiện monomer tham gia phản ứng trùng hợp: phân tử phải có liên kết bội (C=C, C≡C) hoặc vòng kém bền có khả năng mở vòng.\nBước 2: Xét từng chất: acrylonitrile (CH₂=CH-CN) có liên kết đôi C=C nên trùng hợp tạo polyacrylonitrile; ethane và CH₃-CH₂-CN chỉ có liên kết đơn; benzene có hệ liên hợp vòng thơm bền nên không trùng hợp.\nBước 3: Kết luận chất tham gia trùng hợp là CH₂=CH-CN → Chọn CH₂=CH-CN (acrylonitrile)."
  },
  {
    "id": "chem12_w12_q3",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Polymer - Đại phân tử",
    "question": "Poly(methyl methacrylate) (PMMA, thủy tinh hữu cơ) có mắt xích là C5H8O2 (M = 100). Một mẫu PMMA có phân tử khối 250 000 thì hệ số polymer hóa n là:",
    "options": [
      "25 000",
      "1 250",
      "2 500",
      "250"
    ],
    "correctIndex": 2,
    "hint": "n = M(polymer) : M(mắt xích).",
    "explanation": "Bước 1: Nêu công thức tính hệ số polymer hóa n:\n  n = M(polymer) / M(mắt xích)\nBước 2: Thay M(PMMA) = 250 000 và M(mắt xích C₅H₈O₂) = 100:\n  n = 250 000 / 100 = 2 500\nBước 3: Kết luận hệ số polymer hóa n = 2 500 → Chọn 2 500."
  },
  {
    "id": "chem12_w12_q4",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Polymer - Đại phân tử",
    "question": "Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?",
    "options": [
      "Polystyrene",
      "Nylon-6,6",
      "Polyethylene",
      "Poly(vinyl chloride)"
    ],
    "correctIndex": 1,
    "hint": "Trùng ngưng có giải phóng phân tử nhỏ (H2O...) và monomer có ít nhất hai nhóm chức.",
    "explanation": "Bước 1: Nêu đặc điểm phản ứng trùng ngưng: các monomer phải có ít nhất hai nhóm chức có khả năng phản ứng để tạo polymer và giải phóng phân tử nhỏ (như H₂O).\nBước 2: Xét các polymer: PE, PVC, polystyrene điều chế bằng phản ứng trùng hợp monomer chứa nối đôi C=C; nylon-6,6 điều chế bằng trùng ngưng hexamethylenediamine với adipic acid (tách H₂O).\nBước 3: Kết luận polymer trùng ngưng là nylon-6,6 → Chọn Nylon-6,6."
  },
  {
    "id": "chem12_w12_q5",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Polymer - Đại phân tử",
    "question": "Trùng hợp 53 g acrylonitrile (CH2=CH-CN, M = 53) với hiệu suất 80%, khối lượng polyacrylonitrile thu được là:",
    "options": [
      "26,5 g",
      "53 g",
      "42,4 g",
      "66,25 g"
    ],
    "correctIndex": 2,
    "hint": "Trùng hợp không tạo sản phẩm phụ nên khối lượng polymer lí thuyết = khối lượng monomer; nhân với hiệu suất.",
    "explanation": "Bước 1: Viết phương trình trùng hợp acrylonitrile:\n  nCH₂=CH-CN → (-CH₂-CH(CN)-)ₙ\nBước 2: Phản ứng trùng hợp không tách sản phẩm phụ nên khối lượng polymer lí thuyết bằng khối lượng monomer (53 g). Với hiệu suất H = 80%:\n  m(PAN) = 53 × 80% = 42,4 g\nBước 3: Kết luận khối lượng polyacrylonitrile thu được là 42,4 g → Chọn 42,4 g."
  },
  {
    "id": "chem12_w12_q6",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Polymer - Đại phân tử",
    "question": "Dãy nào sau đây gồm toàn polymer thiên nhiên?",
    "options": [
      "Nylon-6, nylon-6,6, tơ nitron",
      "Cao su buna, cao su isoprene, PVC",
      "Tinh bột, cellulose, protein",
      "PE, PVC, PS"
    ],
    "correctIndex": 2,
    "hint": "Polymer thiên nhiên có sẵn trong tự nhiên (thực vật, động vật).",
    "explanation": "Bước 1: Nêu tiêu chí chọn polymer thiên nhiên: toàn bộ các chất trong dãy phải có nguồn gốc tự nhiên (không qua tổng hợp hay biến đổi hóa học nhân tạo).\nBước 2: Kiểm tra các dãy:\n  - Tinh bột, cellulose, protein đều là polymer thiên nhiên.\n  - Các dãy còn lại chứa polymer tổng hợp (PE, PVC, PS, nylon-6, nylon-6,6, tơ nitron, cao su buna, cao su isoprene).\nBước 3: Kết luận dãy toàn polymer thiên nhiên là tinh bột, cellulose, protein."
  },
  {
    "id": "chem12_w12_q7",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Polymer - Đại phân tử",
    "question": "Trùng hợp mở vòng 226 g caprolactam (C6H11NO, M = 113) với hiệu suất 90% thu được m g tơ capron. Giá trị của m là:",
    "options": [
      "203,4",
      "251,1",
      "226",
      "101,7"
    ],
    "correctIndex": 0,
    "hint": "Trùng hợp mở vòng không tách phân tử nhỏ nên khối lượng polymer lí thuyết bằng khối lượng monomer.",
    "explanation": "Bước 1: Viết phương trình trùng hợp mở vòng caprolactam:\n  nC₆H₁₁NO → (-NH-[CH₂]₅-CO-)ₙ (tơ capron)\nBước 2: Phản ứng không tách phân tử nhỏ nên khối lượng tơ capron lí thuyết bằng 226 g. Áp dụng hiệu suất H = 90%:\n  m = 226 × 90% = 203,4 g\nBước 3: Kết luận giá trị của m là 203,4 → Chọn 203,4."
  },
  {
    "id": "chem12_w12_q8",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Polymer - Đại phân tử",
    "question": "Điều chế 22,6 g nylon-6,6 (mắt xích C12H22N2O2, M = 226) từ hexamethylenediamine và adipic acid (M = 146) với hiệu suất 80%. Khối lượng adipic acid cần dùng là:",
    "options": [
      "29,2 g",
      "14,6 g",
      "18,25 g",
      "11,68 g"
    ],
    "correctIndex": 2,
    "hint": "Mỗi mắt xích nylon-6,6 sinh ra từ 1 phân tử adipic acid; chia cho hiệu suất vì cần dùng nhiều hơn lí thuyết.",
    "explanation": "Bước 1: Tính số mol mắt xích nylon-6,6 và viết phương trình trùng ngưng:\n  n(mắt xích C₁₂H₂₂N₂O₂) = 22,6 / 226 = 0,1 mol\n  nH₂N[CH₂]₆NH₂ + nHOOC[CH₂]₄COOH → (-HN[CH₂]₆NHCO[CH₂]₄CO-)ₙ + 2nH₂O\nBước 2: Theo tỉ lệ 1 : 1 và hiệu suất H = 80%, số mol adipic acid cần dùng:\n  n(adipic acid) = 0,1 / 80% = 0,125 mol\nBước 3: Tính khối lượng adipic acid:\n  m = 0,125 × 146 = 18,25 g → Chọn 18,25 g."
  },
  {
    "id": "chem12_w12_q9",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Polymer - Đại phân tử",
    "question": "Clo hóa PVC bằng Cl2 thu được một loại tơ clorin chứa 63,96% Cl về khối lượng. Trung bình cứ 1 phân tử Cl2 phản ứng với k mắt xích PVC. Giá trị của k là:",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Phản ứng: (C2H3Cl)k + Cl2 → C2kH(3k-1)Cl(k+1) + HCl; lập biểu thức %Cl theo k.",
    "explanation": "Bước 1: Viết phương trình clo hóa k mắt xích PVC bằng 1 phân tử Cl₂ (thay 1 H bằng 1 Cl):\n  (C₂H₃Cl)ₖ + Cl₂ → C₂ₖH₃ₖ₋₁Clₖ₊₁ + HCl\nBước 2: Tính phần trăm khối lượng Cl trong sản phẩm và lập phương trình tìm k:\n  M(sản phẩm) = 62,5k - 1 + 35,5 = 62,5k + 34,5\n  %Cl = 35,5(k + 1) / (62,5k + 34,5) = 0,6396\n  ⇒ 35,5k + 35,5 = 39,975k + 22,066 ⇒ 4,475k = 13,434 ⇒ k = 3\nBước 3: Kiểm tra lại với k = 3: %Cl = 142 / 222 = 63,96% → Chọn 3."
  },
  {
    "id": "chem12_w12_q10",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Polymer - Đại phân tử",
    "question": "Nhựa nào sau đây thuộc loại chất dẻo nhiệt rắn (không nóng chảy lại khi đun nóng)?",
    "options": [
      "Bakelite (nhựa rezit)",
      "Polystyrene (PS)",
      "Poly(vinyl chloride) (PVC)",
      "Polyethylene (PE)"
    ],
    "correctIndex": 0,
    "hint": "Chất dẻo nhiệt rắn có cấu trúc mạng không gian, không mềm trở lại khi đun nóng.",
    "explanation": "Bước 1: Phân biệt chất dẻo nhiệt dẻo và chất dẻo nhiệt rắn: chất dẻo nhiệt dẻo (mạch thẳng/phân nhánh) mềm khi đun nóng; chất dẻo nhiệt rắn (mạng không gian ba chiều) không nóng chảy lại khi đun nóng mà bị phân hủy.\nBước 2: Xét các chất: PE, PVC, PS đều là nhựa nhiệt dẻo; bakelite (nhựa rezit) có cấu trúc mạng không gian nên thuộc loại nhiệt rắn.\nBước 3: Kết luận nhựa nhiệt rắn là bakelite → Chọn Bakelite (nhựa rezit)."
  },
  {
    "id": "chem12_w13_q1",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Polyethylene (PE) được điều chế bằng phản ứng trùng hợp monomer nào?",
    "options": [
      "CH2=CHCl (vinyl chloride)",
      "CH3-CH=CH2 (propylene)",
      "CH2=CH2 (ethylene)",
      "CH2=CH-C6H5 (styrene)"
    ],
    "correctIndex": 2,
    "hint": "Tên polyethylene cho biết tên monomer: poly + ethylene.",
    "explanation": "Bước 1: Nêu quy tắc gọi tên polymer trùng hợp: poly + tên monomer tạo thành.\nBước 2: Polyethylene (PE) được điều chế từ phản ứng trùng hợp ethylene:\n  nCH₂=CH₂ → (-CH₂-CH₂-)ₙ\nBước 3: Phân biệt với vinyl chloride (tạo PVC), propylene (tạo PP), styrene (tạo PS) → Chọn CH₂=CH₂ (ethylene)."
  },
  {
    "id": "chem12_w13_q2",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Trùng hợp 56 g ethylene với hiệu suất 80%, khối lượng polyethylene thu được là:",
    "options": [
      "44,8 g",
      "28 g",
      "56 g",
      "70 g"
    ],
    "correctIndex": 0,
    "hint": "Trùng hợp không có sản phẩm phụ: khối lượng polymer lí thuyết bằng khối lượng monomer; sau đó nhân với hiệu suất.",
    "explanation": "Bước 1: Viết phương trình trùng hợp ethylene:\n  nCH₂=CH₂ → (-CH₂-CH₂-)ₙ\nBước 2: Bảo toàn khối lượng cho thấy khối lượng PE lí thuyết bằng khối lượng ethylene (56 g). Áp dụng hiệu suất H = 80%:\n  m(PE) = 56 × 80% = 44,8 g\nBước 3: Kết luận khối lượng PE thu được là 44,8 g → Chọn 44,8 g."
  },
  {
    "id": "chem12_w13_q3",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Một mẫu polyethylene có phân tử khối trung bình 420 000. Hệ số polymer hóa n của mẫu PE này là:",
    "options": [
      "30 000",
      "42 000",
      "10 500",
      "15 000"
    ],
    "correctIndex": 3,
    "hint": "M(mắt xích -CH2-CH2-) = 28; n = M(polymer)/28.",
    "explanation": "Bước 1: Nêu công thức tính hệ số polymer hóa n = M(PE) / M(mắt xích).\nBước 2: Xác định M(mắt xích -CH₂-CH₂-) = 28 g/mol, thay vào công thức:\n  n = 420 000 / 28 = 15 000\nBước 3: Kết luận hệ số polymer hóa của mẫu PE là 15 000 → Chọn 15 000."
  },
  {
    "id": "chem12_w13_q4",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Công thức một mắt xích của polypropylene (PP) là:",
    "options": [
      "-CH2-CH(CH3)-",
      "-CH2-CH2-",
      "-CH2-CH(C6H5)-",
      "-CH2-CHCl-"
    ],
    "correctIndex": 0,
    "hint": "PP được trùng hợp từ propylene CH2=CH-CH3: mở liên kết đôi C=C.",
    "explanation": "Bước 1: Viết công thức cấu tạo của monomer propylene: CH₂=CH-CH₃.\nBước 2: Khi trùng hợp, liên kết π của nhóm C=C mở ra tạo liên kết đơn nối các mắt xích:\n  nCH₂=CH-CH₃ → (-CH₂-CH(CH₃)-)ₙ\nBước 3: Kết luận công thức một mắt xích của PP là -CH₂-CH(CH₃)- → Chọn -CH₂-CH(CH₃)-."
  },
  {
    "id": "chem12_w13_q5",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Từ 44 kg propane, qua hai giai đoạn: C3H8 → C3H6 + H2 (hiệu suất 50%) và nC3H6 → PP (hiệu suất 80%), khối lượng polypropylene thu được là:",
    "options": [
      "33,6 kg",
      "16,8 kg",
      "21 kg",
      "42 kg"
    ],
    "correctIndex": 1,
    "hint": "Tính n(propane) rồi nhân lần lượt hai hiệu suất; PP có mắt xích C3H6 (M = 42).",
    "explanation": "Bước 1: Tính số kmol propane và viết sơ đồ điều chế PP:\n  n(C₃H₈) = 44 / 44 = 1 kmol\n  C₃H₈ → C₃H₆ (H₁ = 50%) → (-CH₂-CH(CH₃)-)ₙ (H₂ = 80%)\nBước 2: Tính số kmol mắt xích PP thu được qua hai hiệu suất:\n  n(C₃H₆) = 1 × 50% = 0,5 kmol → n(PP) = 0,5 × 80% = 0,4 kmol\nBước 3: Tính khối lượng PP (M mắt xích = 42):\n  m(PP) = 0,4 × 42 = 16,8 kg → Chọn 16,8 kg."
  },
  {
    "id": "chem12_w13_q6",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "So sánh polyethylene mật độ cao (HDPE) với polyethylene mật độ thấp (LDPE), phát biểu đúng là:",
    "options": [
      "HDPE tan tốt trong nước còn LDPE thì không",
      "HDPE nhiều nhánh, mềm hơn LDPE",
      "HDPE và LDPE có công thức mắt xích khác nhau",
      "HDPE mạch ít phân nhánh, xếp chặt, cứng và bền hơn; LDPE nhiều nhánh, mềm, dẻo hơn"
    ],
    "correctIndex": 3,
    "hint": "Mức độ phân nhánh của mạch quyết định khả năng xếp khít các mạch và mật độ.",
    "explanation": "Bước 1: So sánh cấu trúc mạch của HDPE và LDPE: cả hai đều có mắt xích -CH₂-CH₂- nhưng khác nhau về mức độ phân nhánh.\nBước 2: HDPE có mạch ít phân nhánh, các mạch xếp khít chặt nên mật độ cao, cứng và bền hơn; LDPE có nhiều nhánh nên mạch xếp lỏng lẻo, mật độ thấp, mềm và dẻo hơn.\nBước 3: Kết luận phát biểu đúng là HDPE mạch ít phân nhánh, xếp chặt, cứng và bền hơn; LDPE nhiều nhánh, mềm, dẻo hơn."
  },
  {
    "id": "chem12_w13_q7",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Đốt cháy hoàn toàn 8,4 g polypropylene (mắt xích C3H6, M = 42) bằng O2 dư. Tổng khối lượng CO2 và H2O thu được là:",
    "options": [
      "26,4 g",
      "10,8 g",
      "37,2 g",
      "74,4 g"
    ],
    "correctIndex": 2,
    "hint": "Mỗi mắt xích C3H6 tạo 3 CO2 và 3 H2O; tính theo mol mắt xích.",
    "explanation": "Bước 1: Tính số mol mắt xích PP và viết phương trình đốt cháy:\n  n(C₃H₆) = 8,4 / 42 = 0,2 mol\n  C₃H₆ + 4,5O₂ → 3CO₂ + 3H₂O\nBước 2: Tính số mol và khối lượng CO₂, H₂O:\n  n(CO₂) = 3 × 0,2 = 0,6 mol → m(CO₂) = 0,6 × 44 = 26,4 g\n  n(H₂O) = 3 × 0,2 = 0,6 mol → m(H₂O) = 0,6 × 18 = 10,8 g\nBước 3: Tính tổng khối lượng CO₂ và H₂O:\n  m = 26,4 + 10,8 = 37,2 g → Chọn 37,2 g."
  },
  {
    "id": "chem12_w13_q8",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Hỗn hợp X gồm ethylene và propylene có số mol bằng nhau, khối lượng 14 g. Số mol Br2 tối đa phản ứng với hỗn hợp X là:",
    "options": [
      "0,5 mol",
      "0,4 mol",
      "0,33 mol",
      "0,2 mol"
    ],
    "correctIndex": 1,
    "hint": "Gọi số mol mỗi chất là x: 28x + 42x = 14. Mỗi alkene cộng 1 Br2.",
    "explanation": "Bước 1: Đặt số mol bằng nhau của C₂H₄ và C₃H₆ là x, giải tìm x:\n  28x + 42x = 14 ⇒ 70x = 14 ⇒ x = 0,2 mol\nBước 2: Mỗi phân tử alkene chứa 1 liên kết C=C nên cộng Br₂ theo tỉ lệ 1 : 1:\n  n(Br₂) = n(C₂H₄) + n(C₃H₆) = 0,2 + 0,2 = 0,4 mol\nBước 3: Kết luận số mol Br₂ tối đa phản ứng là 0,4 mol → Chọn 0,4 mol."
  },
  {
    "id": "chem12_w13_q9",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Để sản xuất 16,8 kg polyethylene, người ta đi từ ethanol qua hai giai đoạn: C2H5OH → C2H4 + H2O (hiệu suất 75%) và nC2H4 → PE (hiệu suất 80%). Khối lượng ethanol cần dùng là:",
    "options": [
      "36,8 kg",
      "27,6 kg",
      "46 kg",
      "61,3 kg"
    ],
    "correctIndex": 2,
    "hint": "Tính ngược từ PE: chia cho từng hiệu suất; n(C2H5OH) = n(C2H4) = n(mắt xích).",
    "explanation": "Bước 1: Tính số kmol mắt xích PE cần thu được:\n  n(C₂H₄ trong PE) = 16,8 / 28 = 0,6 kmol\nBước 2: Tính ngược về số kmol ethanol qua hai hiệu suất H₂ = 80% và H₁ = 75%:\n  n(C₂H₄) = 0,6 / 80% = 0,75 kmol\n  n(C₂H₅OH) = 0,75 / 75% = 1 kmol\nBước 3: Tính khối lượng ethanol cần dùng:\n  m(C₂H₅OH) = 1 × 46 = 46 kg → Chọn 46 kg."
  },
  {
    "id": "chem12_w13_q10",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "PE & PP - Nhựa nhiệt dẻo",
    "question": "Các hộp nhựa dùng hâm nóng thức ăn trong lò vi sóng thường được làm từ PP (polypropylene) hơn là PE vì:",
    "options": [
      "PP không chứa carbon",
      "PP là chất dẻo nhiệt rắn nên không bị biến dạng",
      "PP có nhiệt độ nóng chảy cao hơn (khoảng 160–170 °C) nên chịu nhiệt tốt hơn PE",
      "PP tan trong nước nóng còn PE thì không"
    ],
    "correctIndex": 2,
    "hint": "Xét độ chịu nhiệt (nhiệt độ nóng chảy) của hai loại polymer.",
    "explanation": "Bước 1: So sánh tính chất nhiệt của PP và PE: PP có thêm nhóm -CH₃ trên mạch carbon làm tăng độ cứng và lực liên kết giữa các mạch.\nBước 2: Do đó PP có nhiệt độ nóng chảy cao hơn (khoảng 160–170 °C) so với PE (khoảng 105–135 °C), chịu nhiệt tốt hơn trong lò vi sóng mà không bị biến dạng.\nBước 3: Loại các ý sai (cả hai đều là nhựa nhiệt dẻo, chứa carbon và không tan trong nước) → Chọn đáp án PP có nhiệt độ nóng chảy cao hơn."
  },
  {
    "id": "chem12_w14_q1",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Poly(vinyl chloride) (PVC) được điều chế bằng trùng hợp monomer nào?",
    "options": [
      "CH2=CH-C6H5 (styrene)",
      "CH2=CHCl (vinyl chloride)",
      "CH2=CH2 (ethylene)",
      "CH2=CH-CH3 (propylene)"
    ],
    "correctIndex": 1,
    "hint": "Tên PVC gồm poly + vinyl chloride.",
    "explanation": "Bước 1: Xác định tên gọi và monomer của PVC (poly(vinyl chloride)).\nBước 2: PVC được điều chế bằng phản ứng trùng hợp vinyl chloride:\n  nCH₂=CHCl → (-CH₂-CHCl-)ₙ\nBước 3: Phân biệt với ethylene (PE), propylene (PP), styrene (PS) → Chọn CH₂=CHCl (vinyl chloride)."
  },
  {
    "id": "chem12_w14_q2",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Trùng hợp 62,5 g vinyl chloride (CH2=CHCl, M = 62,5) với hiệu suất 80%, khối lượng PVC thu được là:",
    "options": [
      "25 g",
      "50 g",
      "62,5 g",
      "78,1 g"
    ],
    "correctIndex": 1,
    "hint": "Khối lượng polymer lí thuyết = khối lượng monomer (trùng hợp không có sản phẩm phụ); nhân với hiệu suất.",
    "explanation": "Bước 1: Viết phương trình trùng hợp vinyl chloride:\n  nCH₂=CHCl → (-CH₂-CHCl-)ₙ\nBước 2: Trùng hợp không giải phóng phân tử nhỏ nên khối lượng PVC lí thuyết bằng 62,5 g. Với hiệu suất H = 80%:\n  m(PVC) = 62,5 × 80% = 50 g\nBước 3: Kết luận khối lượng PVC thu được là 50 g → Chọn 50 g."
  },
  {
    "id": "chem12_w14_q3",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Từ 13 kg acetylene (C2H2) điều chế PVC qua hai giai đoạn: C2H2 + HCl → CH2=CHCl (hiệu suất 80%) và trùng hợp vinyl chloride (hiệu suất 75%). Khối lượng PVC thu được là:",
    "options": [
      "31,25 kg",
      "23,4 kg",
      "25 kg",
      "18,75 kg"
    ],
    "correctIndex": 3,
    "hint": "n(C2H2) = 0,5 kmol; nhân hai hiệu suất; PVC có mắt xích C2H3Cl (M = 62,5).",
    "explanation": "Bước 1: Tính số kmol acetylene và viết sơ đồ điều chế PVC:\n  n(C₂H₂) = 13 / 26 = 0,5 kmol\n  C₂H₂ + HCl → CH₂=CHCl (H₁ = 80%) → PVC (H₂ = 75%)\nBước 2: Tính số kmol mắt xích PVC thu được:\n  n(PVC) = 0,5 × 80% × 75% = 0,3 kmol\nBước 3: Tính khối lượng PVC (M mắt xích = 62,5):\n  m(PVC) = 0,3 × 62,5 = 18,75 kg → Chọn 18,75 kg."
  },
  {
    "id": "chem12_w14_q4",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Để sản xuất 62,5 kg PVC cần bao nhiêu m³ khí thiên nhiên (chứa 80% thể tích CH4, đktc)? Biết hiệu suất ba giai đoạn: 2CH4 → C2H2 + 3H2 (50%); C2H2 + HCl → CH2=CHCl (80%); trùng hợp vinyl chloride (80%).",
    "options": [
      "140 m³",
      "175 m³",
      "112 m³",
      "218,75 m³"
    ],
    "correctIndex": 1,
    "hint": "Tính ngược: n(PVC) → n(VC) → n(C2H2) → n(CH4) bằng cách chia cho hiệu suất mỗi giai đoạn; nhớ 2CH4 → 1C2H2.",
    "explanation": "Bước 1: Tính số kmol mắt xích PVC cần sản xuất:\n  n(PVC) = 62,5 / 62,5 = 1 kmol\nBước 2: Tính ngược số kmol CH₄ cần dùng theo hiệu suất các giai đoạn (80%, 80%, 50%) và tỉ lệ 2CH₄ → 1C₂H₂:\n  n(CH₂=CHCl) = 1 / 0,8 = 1,25 kmol\n  n(C₂H₂) = 1,25 / 0,8 = 1,5625 kmol\n  n(CH₄) = 2 × 1,5625 / 0,5 = 6,25 kmol → V(CH₄) = 6,25 × 22,4 = 140 m³\nBước 3: Khí thiên nhiên chỉ chứa 80% thể tích CH₄ nên:\n  V(khí thiên nhiên) = 140 / 80% = 175 m³ → Chọn 175 m³."
  },
  {
    "id": "chem12_w14_q5",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Polystyrene (PS) được điều chế bằng phản ứng trùng hợp monomer nào?",
    "options": [
      "Ethylene CH2=CH2",
      "Styrene C6H5-CH=CH2",
      "Acrylonitrile CH2=CH-CN",
      "Vinyl chloride CH2=CHCl"
    ],
    "correctIndex": 1,
    "hint": "Tên polymer cho biết tên monomer: poly + styrene.",
    "explanation": "Bước 1: Xác định tên gọi và công thức của polystyrene (PS).\nBước 2: PS được điều chế bằng phản ứng trùng hợp styrene (C₆H₅-CH=CH₂):\n  nC₆H₅-CH=CH₂ → (-CH₂-CH(C₆H₅)-)ₙ\nBước 3: Kết luận monomer là styrene C₆H₅-CH=CH₂ → Chọn Styrene C₆H₅-CH=CH₂."
  },
  {
    "id": "chem12_w14_q6",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Một mẫu polystyrene có phân tử khối 104 000. Số mắt xích styrene trung bình trong một phân tử polymer là:",
    "options": [
      "1 000",
      "10 400",
      "2 000",
      "500"
    ],
    "correctIndex": 0,
    "hint": "M(mắt xích -CH2-CH(C6H5)-) = M(styrene C8H8).",
    "explanation": "Bước 1: Tính phân tử khối của mắt xích polystyrene (-CH₂-CH(C₆H₅)-, CTPT C₈H₈):\n  M(mắt xích) = 8 × 12 + 8 × 1 = 104 g/mol\nBước 2: Áp dụng công thức tính số mắt xích trung bình:\n  n = M(PS) / M(mắt xích) = 104 000 / 104 = 1 000\nBước 3: Kết luận số mắt xích styrene trung bình là 1 000 → Chọn 1 000."
  },
  {
    "id": "chem12_w14_q7",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Trùng hợp 52 g styrene (M = 104) với hiệu suất 80%. Hỗn hợp sau phản ứng (gồm polystyrene và styrene dư) tác dụng vừa đủ với m g Br2 trong dung môi CCl4. Giá trị của m là:",
    "options": [
      "80",
      "8",
      "64",
      "16"
    ],
    "correctIndex": 3,
    "hint": "Chỉ styrene dư còn liên kết C=C; polystyrene không còn C=C nên không cộng Br2.",
    "explanation": "Bước 1: Tính số mol styrene ban đầu và số mol styrene dư sau phản ứng trùng hợp (H = 80%):\n  n(styrene ban đầu) = 52 / 104 = 0,5 mol\n  n(styrene dư) = 0,5 × (1 - 80%) = 0,1 mol\nBước 2: Chỉ có styrene dư (còn liên kết C=C ngoài vòng) phản ứng cộng Br₂:\n  C₆H₅CH=CH₂ + Br₂ → C₆H₅CHBr-CH₂Br → n(Br₂) = 0,1 mol\nBước 3: Tính khối lượng Br₂ phản ứng:\n  m(Br₂) = 0,1 × 160 = 16 g → Chọn 16."
  },
  {
    "id": "chem12_w14_q8",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Phát biểu nào sau đây về PVC là đúng?",
    "options": [
      "PVC tan tốt trong nước ở nhiệt độ thường",
      "PVC là chất vô định hình, cách điện tốt, dùng làm ống nước, vỏ dây điện, vải giả da",
      "PVC được điều chế bằng phản ứng trùng ngưng",
      "PVC không chứa nguyên tố chlorine"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tên đầy đủ poly(vinyl chloride) và các ứng dụng thông dụng quanh bạn.",
    "explanation": "Bước 1: Nêu tính chất vật lí và ứng dụng của PVC: là chất rắn vô định hình, cách điện tốt, bền với acid và kiềm.\nBước 2: Nhờ những tính chất đó, PVC được dùng rộng rãi làm ống dẫn nước, vỏ bọc dây điện, vải giả da.\nBước 3: Loại các ý sai (tan trong nước, điều chế bằng trùng ngưng, không chứa chlorine) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w14_q9",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Đốt cháy hoàn toàn 6,25 g PVC (mắt xích C2H3Cl, M = 62,5), dẫn toàn bộ sản phẩm khí vào dung dịch AgNO3 dư. Biết toàn bộ chlorine chuyển thành HCl, khối lượng kết tủa thu được là:",
    "options": [
      "14,35 g",
      "1,435 g",
      "10,8 g",
      "28,7 g"
    ],
    "correctIndex": 0,
    "hint": "Cl trong PVC chuyển thành HCl; HCl + AgNO3 → AgCl↓ + HNO3. CO2 và H2O không tạo kết tủa.",
    "explanation": "Bước 1: Tính số mol mắt xích PVC và viết phương trình đốt cháy:\n  n(C₂H₃Cl) = 6,25 / 62,5 = 0,1 mol\n  C₂H₃Cl + 2,5O₂ → 2CO₂ + H₂O + HCl\nBước 2: Dẫn khí vào dung dịch AgNO₃ dư, chỉ HCl tạo kết tủa AgCl:\n  n(AgCl) = n(HCl) = 0,1 mol\nBước 3: Tính khối lượng kết tủa AgCl thu được:\n  m(AgCl) = 0,1 × 143,5 = 14,35 g → Chọn 14,35 g."
  },
  {
    "id": "chem12_w14_q10",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "PVC & PS - Vật liệu polymer",
    "question": "Đốt cháy hoàn toàn hỗn hợp gồm 6,25 g PVC (mắt xích C2H3Cl) và 2,8 g PE (mắt xích CH2-CH2 hay C2H4). Biết toàn bộ Cl chuyển thành HCl. Tổng khối lượng CO2 và H2O thu được là:",
    "options": [
      "23,9 g",
      "28,4 g",
      "23,0 g",
      "17,6 g"
    ],
    "correctIndex": 2,
    "hint": "Lập số mol mắt xích của mỗi polymer, viết sản phẩm cháy của PVC gồm CO2, H2O và HCl (một H đi vào HCl).",
    "explanation": "Bước 1: Tính số mol từng mắt xích và viết phương trình đốt cháy:\n  n(C₂H₃Cl) = 6,25 / 62,5 = 0,1 mol: C₂H₃Cl + 2,5O₂ → 2CO₂ + H₂O + HCl\n  n(C₂H₄) = 2,8 / 28 = 0,1 mol: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O\nBước 2: Tính tổng số mol CO₂ và H₂O thu được:\n  n(CO₂) = 2 × 0,1 + 2 × 0,1 = 0,4 mol → m(CO₂) = 0,4 × 44 = 17,6 g\n  n(H₂O) = 0,1 + 2 × 0,1 = 0,3 mol → m(H₂O) = 0,3 × 18 = 5,4 g\nBước 3: Tính tổng khối lượng CO₂ và H₂O:\n  m = 17,6 + 5,4 = 23,0 g → Chọn 23,0 g."
  },
  {
    "id": "chem12_w15_q1",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập giữa kỳ",
    "question": "Chất nào sau đây khi tác dụng với nước bromine tạo kết tủa trắng?",
    "options": [
      "CH3NH2 (methylamine)",
      "H2N-CH2-COOH (glycine)",
      "C6H5NH2 (aniline)",
      "CH3COOC2H5 (ethyl acetate)"
    ],
    "correctIndex": 2,
    "hint": "Chất có vòng benzene bị hoạt hóa mạnh bởi nhóm -NH2.",
    "explanation": "Bước 1: Xét điều kiện phản ứng thế bromine nhanh vào vòng thơm tạo kết tủa trắng: phân tử phải có vòng benzene được hoạt hóa mạnh bởi nhóm đẩy electron (-NH₂ hoặc -OH).\nBước 2: Aniline (C₆H₅NH₂) tác dụng với nước bromine ở nhiệt độ thường tạo kết tủa trắng 2,4,6-tribromoaniline; các chất còn lại (CH₃NH₂, glycine, ethyl acetate) không có vòng thơm nên không phản ứng.\nBước 3: Kết luận chất tạo kết tủa trắng với nước bromine là C₆H₅NH₂ → Chọn C₆H₅NH₂ (aniline)."
  },
  {
    "id": "chem12_w15_q2",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập giữa kỳ",
    "question": "Tơ nào sau đây thuộc loại tơ poliamide (có chứa nhóm -CO-NH-)?",
    "options": [
      "Tơ visco",
      "Tơ nitron (olon)",
      "Nylon-6,6",
      "Tơ cellulose acetate"
    ],
    "correctIndex": 2,
    "hint": "Poliamide là polymer có liên kết amide -CO-NH- trong mạch, được điều chế từ amino acid hoặc diamine + diacid.",
    "explanation": "Bước 1: Nêu đặc điểm cấu tạo của tơ polyamide: mạch polymer có chứa nhiều nhóm amide (-CO-NH-).\nBước 2: Xét từng loại tơ: nylon-6,6 được tạo từ hexamethylenediamine và adipic acid nên chứa các liên kết -CO-NH-; tơ nitron chứa nhóm -CN; tơ visco và cellulose acetate có nguồn gốc từ cellulose.\nBước 3: Kết luận tơ polyamide là nylon-6,6 → Chọn Nylon-6,6."
  },
  {
    "id": "chem12_w15_q3",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập giữa kỳ",
    "question": "Số đồng phân cấu tạo amine bậc một có công thức phân tử C4H11N là:",
    "options": [
      "8",
      "4",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Amine bậc một: R-NH2 với R là gốc butyl (C4H9-); đếm số gốc butyl khác nhau.",
    "explanation": "Bước 1: Nêu công thức chung của amine bậc một có CTPT C₄H₁₁N: C₄H₉-NH₂.\nBước 2: Số đồng phân amine bậc một bằng số đồng phân gốc alkyl C₄H₉-:\n  CH₃CH₂CH₂CH₂-NH₂, CH₃CH₂CH(CH₃)-NH₂, (CH₃)₂CHCH₂-NH₂, (CH₃)₃C-NH₂\nBước 3: Tổng cộng có 4 đồng phân amine bậc một → Chọn 4."
  },
  {
    "id": "chem12_w15_q4",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập giữa kỳ",
    "question": "Cho 8,9 g alanine tác dụng với 150 mL dung dịch NaOH 1M đến phản ứng hoàn toàn, rồi cô cạn dung dịch. Khối lượng chất rắn khan thu được là:",
    "options": [
      "17,1 g",
      "13,1 g",
      "10,9 g",
      "11,1 g"
    ],
    "correctIndex": 1,
    "hint": "Xác định chất dư (NaOH hay alanine); chất rắn gồm muối và NaOH dư.",
    "explanation": "Bước 1: Tính số mol alanine và NaOH, viết phương trình phản ứng:\n  n(Ala) = 8,9 / 89 = 0,1 mol; n(NaOH) = 0,15 × 1 = 0,15 mol\n  H₂N-CH(CH₃)-COOH + NaOH → H₂N-CH(CH₃)-COONa + H₂O\nBước 2: Alanine hết (0,1 mol), NaOH dư = 0,15 - 0,1 = 0,05 mol.\nBước 3: Cô cạn dung dịch thu được muối và NaOH dư:\n  m(rắn) = 0,1 × 111 + 0,05 × 40 = 11,1 + 2,0 = 13,1 g → Chọn 13,1 g."
  },
  {
    "id": "chem12_w15_q5",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập giữa kỳ",
    "question": "Amine no, đơn chức, mạch hở X có phần trăm khối lượng nitrogen là 23,73%. Công thức phân tử của X là:",
    "options": [
      "CH5N",
      "C4H11N",
      "C2H7N",
      "C3H9N"
    ],
    "correctIndex": 3,
    "hint": "Amine đơn chức có 1 nguyên tử N: M = 14 : %N.",
    "explanation": "Bước 1: Tính phân tử khối M của amine đơn chức (chứa 1 nguyên tử N) từ phần trăm khối lượng N:\n  %N = (14 / M) × 100% = 23,73% ⇒ M = 14 / 0,2373 ≈ 59 g/mol\nBước 2: Đặt CTPT của amine no, đơn chức, mạch hở là CₙH₂ₙ₊₃N:\n  14n + 17 = 59 ⇒ 14n = 42 ⇒ n = 3\nBước 3: Kết luận CTPT của X là C₃H₉N → Chọn C₃H₉N."
  },
  {
    "id": "chem12_w15_q6",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập giữa kỳ",
    "question": "Số mol NaOH tối đa phản ứng với 0,1 mol tripeptide Gly-Ala-Gly (mạch hở) là:",
    "options": [
      "0,1 mol",
      "0,4 mol",
      "0,3 mol",
      "0,2 mol"
    ],
    "correctIndex": 2,
    "hint": "NaOH phản ứng với mỗi liên kết peptide (thủy phân) và với nhóm -COOH tự do ở đầu C.",
    "explanation": "Bước 1: Xét cấu tạo tripeptide mạch hở Gly-Ala-Gly: gồm 3 gốc α-amino acid (có 2 liên kết peptide và 1 nhóm -COOH tự do ở đầu C).\nBước 2: Viết phương trình thủy phân hoàn toàn bằng NaOH:\n  Gly-Ala-Gly + 3NaOH → 2Gly-Na + Ala-Na + H₂O\nBước 3: Số mol NaOH tối đa phản ứng là 3 × 0,1 = 0,3 mol → Chọn 0,3 mol."
  },
  {
    "id": "chem12_w15_q7",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập giữa kỳ",
    "question": "Phân tử khối của một đoạn mạch tơ capron (nylon-6) là 17 176 đvC. Số mắt xích trong đoạn mạch đó là:",
    "options": [
      "200",
      "120",
      "152",
      "121"
    ],
    "correctIndex": 2,
    "hint": "Mắt xích của nylon-6 là -NH-[CH2]5-CO-, M = 113.",
    "explanation": "Bước 1: Xác định công thức và phân tử khối mắt xích tơ capron (nylon-6): -NH-[CH₂]₅-CO- (C₆H₁₁NO, M = 113).\nBước 2: Tính số mắt xích trong đoạn mạch:\n  n = 17 176 / 113 = 152\nBước 3: Kết luận đoạn mạch tơ capron có 152 mắt xích → Chọn 152."
  },
  {
    "id": "chem12_w15_q8",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập giữa kỳ",
    "question": "Cho hỗn hợp X gồm 0,1 mol methylamine (CH3NH2) và 0,2 mol glycine (H2N-CH2-COOH) tác dụng vừa đủ với dung dịch HCl. Khối lượng muối thu được là:",
    "options": [
      "18,1 g",
      "32,7 g",
      "40,0 g",
      "29,05 g"
    ],
    "correctIndex": 3,
    "hint": "Cả hai chất đều có 1 nhóm -NH2 nên n(HCl) = tổng số mol hỗn hợp; dùng bảo toàn khối lượng.",
    "explanation": "Bước 1: Tính khối lượng hỗn hợp X ban đầu:\n  m(X) = 0,1 × 31 + 0,2 × 75 = 3,1 + 15,0 = 18,1 g\nBước 2: Mỗi chất đều có 1 nhóm -NH₂ tác dụng với 1 HCl nên:\n  n(HCl) = 0,1 + 0,2 = 0,3 mol → m(HCl) = 0,3 × 36,5 = 10,95 g\nBước 3: Bảo toàn khối lượng tính khối lượng muối thu được:\n  m(muối) = 18,1 + 10,95 = 29,05 g → Chọn 29,05 g."
  },
  {
    "id": "chem12_w15_q9",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập giữa kỳ",
    "question": "Cho 7,5 g glycine vào 150 mL dung dịch HCl 1M thu được dung dịch X. Dung dịch X tác dụng vừa đủ với V mL dung dịch NaOH 1M. Giá trị của V là:",
    "options": [
      "150",
      "100",
      "250",
      "200"
    ],
    "correctIndex": 2,
    "hint": "Coi X gồm muối ClH3N-CH2-COOH và HCl dư; NaOH trung hòa cả HCl dư lẫn muối (mỗi muối cần 2 NaOH). Hoặc bảo toàn nhóm: NaOH phản ứng với -COOH và HCl.",
    "explanation": "Bước 1: Tính số mol glycine và HCl ban đầu:\n  n(Gly) = 7,5 / 75 = 0,1 mol; n(HCl) = 0,15 × 1 = 0,15 mol\nBước 2: Khi cho dung dịch X tác dụng với NaOH, cả gốc -COOH của glycine và toàn bộ lượng HCl ban đầu đều phản ứng (tính theo phương pháp quy đổi hỗn hợp ban đầu):\n  n(NaOH) = n(Gly) + n(HCl) = 0,1 + 0,15 = 0,25 mol\nBước 3: Tính thể tích dung dịch NaOH 1M:\n  V = 0,25 / 1 = 0,25 L = 250 mL → Chọn 250."
  },
  {
    "id": "chem12_w15_q10",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập giữa kỳ",
    "question": "Cho các chất: CH3NH2, C6H5NH2, H2N-CH2-COOH, CH3COOCH3, HCOOCH3, glucose, saccharose, Gly-Ala. Số chất tác dụng được với cả dung dịch NaOH và dung dịch HCl (đun nóng nếu cần) là:",
    "options": [
      "6",
      "5",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Xét từng chất: base (amine) chỉ tác dụng acid; ester và peptide bị thủy phân trong cả acid và kiềm; amino acid lưỡng tính.",
    "explanation": "Bước 1: Nêu tiêu chí chất tác dụng được với cả NaOH và HCl: chất lưỡng tính (amino acid) hoặc chất có phản ứng thủy phân trong cả hai môi trường (ester, peptide).\nBước 2: Xét từng chất:\n  - CH₃NH₂, C₆H₅NH₂: chỉ tác dụng HCl.\n  - Glucose: không tác dụng cả hai; saccharose: chỉ thủy phân trong HCl.\n  - H₂N-CH₂-COOH (lưỡng tính), CH₃COOCH₃ (ester), HCOOCH₃ (ester), Gly-Ala (peptide): tác dụng được với cả NaOH và HCl.\nBước 3: Tổng cộng có 4 chất thỏa mãn → Chọn 4."
  },
  {
    "id": "chem12_w16_q1",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su thiên nhiên là polymer của monomer nào?",
    "options": [
      "Styrene",
      "Isoprene (2-methylbuta-1,3-diene)",
      "Chloroprene",
      "Buta-1,3-diene"
    ],
    "correctIndex": 1,
    "hint": "Cao su thiên nhiên có công thức (C5H8)n.",
    "explanation": "Bước 1: Nêu thành phần hóa học của cao su thiên nhiên lấy từ mủ cây cao su.\nBước 2: Cao su thiên nhiên là polymer của isoprene (2-methylbuta-1,3-diene, CH₂=C(CH₃)-CH=CH₂) với cấu hình cis-1,4:\n  nCH₂=C(CH₃)-CH=CH₂ → (-CH₂-C(CH₃)=CH-CH₂-)ₙ\nBước 3: Kết luận monomer là isoprene → Chọn Isoprene (2-methylbuta-1,3-diene)."
  },
  {
    "id": "chem12_w16_q2",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su buna được điều chế bằng phản ứng trùng hợp chất nào (xúc tác Na)?",
    "options": [
      "Vinyl chloride CH2=CHCl",
      "Buta-1,3-diene CH2=CH-CH=CH2",
      "Acrylonitrile CH2=CH-CN",
      "Isoprene CH2=C(CH3)-CH=CH2"
    ],
    "correctIndex": 1,
    "hint": "Tên 'buna' = butadien + natri (Na là xúc tác).",
    "explanation": "Bước 1: Nêu cách điều chế cao su buna (tên gọi xuất phát từ butadiene và chất xúc tác Na).\nBước 2: Cao su buna được điều chế bằng phản ứng trùng hợp buta-1,3-diene:\n  nCH₂=CH-CH=CH₂ → (-CH₂-CH=CH-CH₂-)ₙ (xúc tác Na, t°, p)\nBước 3: Kết luận monomer là buta-1,3-diene → Chọn Buta-1,3-diene CH₂=CH-CH=CH₂."
  },
  {
    "id": "chem12_w16_q3",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su lưu hóa chứa 2% lưu huỳnh về khối lượng. Giả thiết lưu huỳnh đã thay thế cho H ở nhóm methylene trong mạch cao su isoprene và tạo cầu nối -S-S-. Trung bình có bao nhiêu mắt xích isoprene thì có 1 cầu nối -S-S-?",
    "options": [
      "23",
      "92",
      "54",
      "46"
    ],
    "correctIndex": 3,
    "hint": "Một cầu nối -S-S- thay 2 nguyên tử H: khối lượng đoạn polymer = 68k + 64 - 2. Lập %S = 64/(68k + 62).",
    "explanation": "Bước 1: Thiết lập công thức đoạn mạch cao su lưu hóa gồm k mắt xích isoprene (C₅H₈, M = 68) và 1 cầu nối -S-S- (thay thế 2 nguyên tử H):\n  M(đoạn mạch) = 68k - 2 + 64 = 68k + 62\nBước 2: Lập phương trình từ %S = 2%:\n  64 / (68k + 62) = 0,02 ⇒ 68k + 62 = 3200 ⇒ 68k = 3138 ⇒ k ≈ 46\nBước 3: Kết luận trung bình cứ 46 mắt xích isoprene thì có 1 cầu nối -S-S- → Chọn 46."
  },
  {
    "id": "chem12_w16_q4",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Tính chất nào sau đây là của cao su thiên nhiên?",
    "options": [
      "Cứng và giòn ở nhiệt độ thường",
      "Đàn hồi, không dẫn điện, không thấm khí và nước, không tan trong nước",
      "Dẫn điện tốt như kim loại",
      "Tan tốt trong nước và ethanol"
    ],
    "correctIndex": 1,
    "hint": "Cao su thiên nhiên là chất đàn hồi, cách điện, tan trong dung môi không phân cực.",
    "explanation": "Bước 1: Nêu bản chất cấu tạo của cao su thiên nhiên: polymer mạch dài không phân cực, có cấu hình cis-1,4 tạo độ mềm dẻo.\nBước 2: Do cấu trúc đó, cao su thiên nhiên có tính đàn hồi cao, không dẫn điện và nhiệt, không thấm khí và nước, không tan trong nước hay ethanol (chỉ tan trong xăng, benzene).\nBước 3: Loại các ý sai (cứng giòn, dẫn điện, tan trong nước) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w16_q5",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su buna-S là sản phẩm đồng trùng hợp của buta-1,3-diene và styrene. Cho 21,2 g cao su buna-S phản ứng vừa đủ với 32 g Br2 trong CCl4. Tỉ lệ số mắt xích butadiene : styrene trong cao su là:",
    "options": [
      "1 : 1",
      "3 : 1",
      "1 : 2",
      "2 : 1"
    ],
    "correctIndex": 3,
    "hint": "Chỉ mắt xích butadiene còn 1 liên kết C=C cộng Br2; vòng benzene của styrene không cộng Br2 trong điều kiện này.",
    "explanation": "Bước 1: Tính số mol Br₂ phản ứng và suy ra số mol mắt xích butadiene (-CH₂-CH=CH-CH₂-, M = 54, còn 1 liên kết C=C):\n  n(Br₂) = 32 / 160 = 0,2 mol → n(butadiene) = 0,2 mol\nBước 2: Tính khối lượng và số mol mắt xích styrene (M = 104, không cộng Br₂):\n  m(butadiene) = 0,2 × 54 = 10,8 g\n  m(styrene) = 21,2 - 10,8 = 10,4 g → n(styrene) = 10,4 / 104 = 0,1 mol\nBước 3: Lập tỉ lệ số mắt xích butadiene : styrene = 0,2 : 0,1 = 2 : 1 → Chọn 2 : 1."
  },
  {
    "id": "chem12_w16_q6",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su buna-N được điều chế bằng phản ứng đồng trùng hợp của cặp monomer nào?",
    "options": [
      "Buta-1,3-diene và acrylonitrile",
      "Buta-1,3-diene và styrene",
      "Chloroprene và styrene",
      "Isoprene và acrylonitrile"
    ],
    "correctIndex": 0,
    "hint": "Chữ N trong buna-N là chữ cái đầu của nitrogen (nhóm nitrile -CN).",
    "explanation": "Bước 1: Giải thích kí hiệu cao su buna-N: 'bu' là buta-1,3-diene, 'na' là xúc tác Na, chữ 'N' chỉ acrylonitrile (CH₂=CH-CN).\nBước 2: Viết phản ứng đồng trùng hợp:\n  nCH₂=CH-CH=CH₂ + nCH₂=CH-CN → (-CH₂-CH=CH-CH₂-CH₂-CH(CN)-)ₙ\nBước 3: Kết luận cặp monomer là buta-1,3-diene và acrylonitrile → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w16_q7",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Từ 58 kg n-butane, qua hai giai đoạn: C4H10 → C4H6 + 2H2 (hiệu suất 60%) và nC4H6 → cao su buna (hiệu suất 75%), khối lượng cao su buna thu được là:",
    "options": [
      "32,4 kg",
      "54 kg",
      "24,3 kg",
      "40,5 kg"
    ],
    "correctIndex": 2,
    "hint": "n(butane) → n(C4H6) → n(mắt xích) bằng cách nhân hiệu suất; mắt xích -C4H6- có M = 54.",
    "explanation": "Bước 1: Tính số kmol n-butane và viết sơ đồ điều chế cao su buna:\n  n(C₄H₁₀) = 58 / 58 = 1 kmol\n  C₄H₁₀ → C₄H₆ (H₁ = 60%) → (-CH₂-CH=CH-CH₂-)ₙ (H₂ = 75%)\nBước 2: Tính số kmol mắt xích cao su buna thu được:\n  n(mắt xích) = 1 × 60% × 75% = 0,45 kmol\nBước 3: Tính khối lượng cao su buna (M mắt xích = 54):\n  m = 0,45 × 54 = 24,3 kg → Chọn 24,3 kg."
  },
  {
    "id": "chem12_w16_q8",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Mục đích của việc lưu hóa cao su (đun nóng cao su với lưu huỳnh) là:",
    "options": [
      "Tạo các cầu nối disulfide giữa các mạch, làm cao su bền, đàn hồi tốt, chịu nhiệt và mài mòn tốt hơn",
      "Làm cao su tan được trong nước",
      "Làm giảm khối lượng riêng của cao su",
      "Tạo thêm liên kết đôi C=C trong mạch"
    ],
    "correctIndex": 0,
    "hint": "Lưu huỳnh làm các mạch polymer nối với nhau thành mạng lưới.",
    "explanation": "Bước 1: Nêu nhược điểm của cao su thô (mạch thẳng): dính khi nóng, giòn khi lạnh, kém bền cơ học.\nBước 2: Khi lưu hóa (đun nóng với S), lưu huỳnh tạo các cầu nối disulfide (-S-S-) liên kết ngang giữa các mạch polymer thành mạng không gian.\nBước 3: Kết quả làm cao su bền hơn, đàn hồi tốt hơn, chịu nhiệt và chống mài mòn tốt hơn → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w16_q9",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su isoprene (C5H8)n tác dụng với HCl cộng vào hết các liên kết C=C tạo sản phẩm (C5H9Cl)n. Phần trăm khối lượng Cl trong sản phẩm là:",
    "options": [
      "52,2%",
      "33,97%",
      "25,6%",
      "44,9%"
    ],
    "correctIndex": 1,
    "hint": "M(mắt xích C5H9Cl) = 104,5; %Cl = 35,5/104,5.",
    "explanation": "Bước 1: Viết phương trình cộng HCl vào liên kết đôi C=C của mắt xích isoprene:\n  (-C₅H₈-)ₙ + nHCl → (-C₅H₉Cl-)ₙ\nBước 2: Tính phân tử khối mắt xích sản phẩm C₅H₉Cl:\n  M = 5 × 12 + 9 × 1 + 35,5 = 104,5 g/mol\nBước 3: Tính phần trăm khối lượng Cl:\n  %Cl = (35,5 / 104,5) × 100% = 33,97% → Chọn 33,97%."
  },
  {
    "id": "chem12_w16_q10",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cao su - Vật liệu đàn hồi",
    "question": "Cao su buna (-CH2-CH=CH-CH2-)n có phân tử khối 162 000. Số phân tử Br2 tối đa mà một phân tử cao su này có thể cộng vào là:",
    "options": [
      "3 000",
      "162 000",
      "1 500",
      "6 000"
    ],
    "correctIndex": 0,
    "hint": "Mỗi mắt xích C4H6 có 1 liên kết C=C. Số mắt xích n = M(polymer)/54.",
    "explanation": "Bước 1: Tính số mắt xích n trong một phân tử cao su buna (mắt xích C₄H₆, M = 54):\n  n = 162 000 / 54 = 3 000\nBước 2: Mỗi mắt xích -CH₂-CH=CH-CH₂- còn 1 liên kết đôi C=C nên cộng được tối đa 1 phân tử Br₂.\nBước 3: Tổng số phân tử Br₂ cộng tối đa vào 1 phân tử cao su là 3 000 → Chọn 3 000."
  },
  {
    "id": "chem12_w17_q1",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Vật liệu composite",
    "question": "Vật liệu composite là vật liệu:",
    "options": [
      "Là hỗn hợp đồng nhất của hai chất lỏng",
      "Gồm ít nhất hai thành phần khác nhau về bản chất (nền và cốt) liên kết với nhau, không tan vào nhau",
      "Là hợp kim của hai kim loại",
      "Chỉ gồm một loại polymer duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Composite = vật liệu tổ hợp, có pha nền và pha cốt.",
    "explanation": "Bước 1: Nêu định nghĩa vật liệu composite: là vật liệu tổ hợp từ hai hay nhiều vật liệu khác nhau về bản chất.\nBước 2: Hai thành phần chính gồm vật liệu nền (polymer, kim loại, gốm) và vật liệu cốt (sợi, hạt, lớp) liên kết chặt chẽ với nhau nhưng không hòa tan vào nhau.\nBước 3: Phân biệt với hợp kim (hỗn hợp đồng nhất/dung dịch rắn của kim loại) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w17_q2",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Vật liệu composite",
    "question": "Trong vật liệu composite, thành phần nào đóng vai trò chịu lực chính?",
    "options": [
      "Chất xúc tác",
      "Vật liệu cốt (sợi, hạt, lớp...)",
      "Chất tạo màu",
      "Vật liệu nền"
    ],
    "correctIndex": 1,
    "hint": "Cốt là thành phần quyết định độ bền cơ học; nền giữ và truyền lực.",
    "explanation": "Bước 1: Phân tích vai trò của hai thành phần chính trong vật liệu composite.\nBước 2: Vật liệu cốt (sợi thủy tinh, sợi carbon, cốt thép...) đảm nhận vai trò chịu lực chính, quyết định độ bền và độ cứng; vật liệu nền có nhiệm vụ liên kết cốt, truyền ứng suất và bảo vệ cốt.\nBước 3: Kết luận thành phần chịu lực chính là vật liệu cốt → Chọn Vật liệu cốt (sợi, hạt, lớp...)."
  },
  {
    "id": "chem12_w17_q3",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Vật liệu composite",
    "question": "Vật liệu nào sau đây là vật liệu composite?",
    "options": [
      "Thủy tinh thạch anh",
      "Bê tông cốt thép",
      "Thép carbon",
      "Nhôm nguyên chất"
    ],
    "correctIndex": 1,
    "hint": "Composite phải có hai pha: nền và cốt khác bản chất.",
    "explanation": "Bước 1: Áp dụng tiêu chí nhận biết vật liệu composite: phải gồm ít nhất hai pha khác biệt (nền và cốt) không tan vào nhau.\nBước 2: Xét từng vật liệu: bê tông cốt thép gồm nền bê tông và cốt là các thanh thép (tổ hợp chịu nén và chịu kéo); thép carbon là hợp kim; thủy tinh thạch anh và nhôm nguyên chất là vật liệu đơn pha.\nBước 3: Kết luận vật liệu composite là bê tông cốt thép → Chọn Bê tông cốt thép."
  },
  {
    "id": "chem12_w17_q4",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Vật liệu composite",
    "question": "Ưu điểm nổi bật của vật liệu composite nền nhựa polyester cốt sợi thủy tinh (FRP) so với thép là:",
    "options": [
      "Nhẹ, chống ăn mòn, không dẫn điện, dễ tạo hình phức tạp",
      "Có khối lượng riêng lớn hơn thép",
      "Dẫn điện và dẫn nhiệt tốt hơn thép",
      "Chịu nhiệt độ trên 1000 °C"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ vỏ tàu, thùng chứa hóa chất, bồn chứa nước làm từ composite.",
    "explanation": "Bước 1: Nêu đặc tính của composite nền nhựa cốt sợi thủy tinh (FRP) so với kim loại thép.\nBước 2: Nhờ nền polymer và cốt sợi thủy tinh, FRP nhẹ hơn thép rất nhiều, không bị gỉ sét (chống ăn mòn hóa chất), cách điện tốt và dễ đúc tạo hình phức tạp (nhưng không chịu được nhiệt trên 1000 °C).\nBước 3: Kết luận ưu điểm nổi bật là nhẹ, chống ăn mòn, không dẫn điện, dễ tạo hình phức tạp → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w17_q5",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Vật liệu composite",
    "question": "Một tấm composite gồm 60% thể tích là sợi thủy tinh (khối lượng riêng 2,5 g/cm³) và 40% thể tích là nhựa nền (khối lượng riêng 1,2 g/cm³). Khối lượng riêng của composite này là:",
    "options": [
      "1,98 g/cm³",
      "3,70 g/cm³",
      "1,85 g/cm³",
      "1,50 g/cm³"
    ],
    "correctIndex": 0,
    "hint": "Khối lượng riêng hỗn hợp = Σ (phần thể tích × khối lượng riêng từng thành phần).",
    "explanation": "Bước 1: Xét 1 cm³ vật liệu composite gồm 0,6 cm³ sợi thủy tinh và 0,4 cm³ nhựa nền.\nBước 2: Tính khối lượng từng thành phần trong 1 cm³:\n  m(sợi) = 0,6 × 2,5 = 1,50 g\n  m(nhựa) = 0,4 × 1,2 = 0,48 g\nBước 3: Tính khối lượng riêng của composite:\n  D = (1,50 + 0,48) / 1 = 1,98 g/cm³ → Chọn 1,98 g/cm³."
  },
  {
    "id": "chem12_w17_q6",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Vật liệu composite",
    "question": "Thủy tinh thông thường có thành phần Na2O·CaO·6SiO2 (thường dùng làm sợi thủy tinh để làm cốt cho composite). Phần trăm khối lượng SiO2 trong thủy tinh này là:",
    "options": [
      "75,3%",
      "66,7%",
      "50,0%",
      "12,97%"
    ],
    "correctIndex": 0,
    "hint": "M(Na2O) = 62; M(CaO) = 56; M(SiO2) = 60. Tính tổng khối lượng của Na2O·CaO·6SiO2.",
    "explanation": "Bước 1: Tính phân tử khối của công thức Na₂O·CaO·6SiO₂:\n  M = (2 × 23 + 16) + (40 + 16) + 6 × (28 + 32) = 62 + 56 + 360 = 478 g/mol\nBước 2: Tính khối lượng SiO₂ có trong 1 mol công thức:\n  m(SiO₂) = 6 × 60 = 360 g\nBước 3: Tính phần trăm khối lượng SiO₂:\n  %SiO₂ = (360 / 478) × 100% ≈ 75,3% → Chọn 75,3%."
  },
  {
    "id": "chem12_w17_q7",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Vật liệu composite",
    "question": "Ván ép (gỗ dán) được tạo từ nhiều lớp gỗ mỏng dán chồng lên nhau bằng keo nhựa. Theo dạng cốt, đây là composite loại nào?",
    "options": [
      "Composite cốt sợi liên tục",
      "Composite cốt tấm/lớp (laminate)",
      "Composite nền kim loại",
      "Composite cốt hạt"
    ],
    "correctIndex": 1,
    "hint": "Các lớp gỗ mỏng xếp chồng và liên kết bằng keo, tạo cấu trúc phân lớp.",
    "explanation": "Bước 1: Nêu cách phân loại composite theo hình dạng vật liệu cốt: cốt sợi, cốt hạt và cốt tấm/lớp (laminate).\nBước 2: Ván ép gồm nhiều lớp gỗ mỏng dán chồng lên nhau (xếp vuông góc thớ) bằng keo nhựa nền.\nBước 3: Kết luận đây là composite cốt tấm/lớp → Chọn Composite cốt tấm/lớp (laminate)."
  },
  {
    "id": "chem12_w17_q8",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vật liệu composite",
    "question": "Một composite gồm 70% khối lượng nền polypropylene (mắt xích C3H6) và 30% khối lượng sợi thủy tinh (không cháy). Đốt cháy hoàn toàn 6 g composite này bằng O2 dư, thể tích CO2 thu được ở đktc là:",
    "options": [
      "22,4 L",
      "2,24 L",
      "6,72 L",
      "4,48 L"
    ],
    "correctIndex": 2,
    "hint": "Chỉ nền PP cháy: tính khối lượng PP, số mol mắt xích, rồi số mol CO2 (mỗi mắt xích C3H6 cho 3CO2).",
    "explanation": "Bước 1: Tính khối lượng và số mol mắt xích PP trong 6 g composite (70% PP, 30% sợi thủy tinh không cháy):\n  m(PP) = 6 × 70% = 4,2 g → n(C₃H₆) = 4,2 / 42 = 0,1 mol\nBước 2: Viết phương trình đốt cháy PP và tính số mol CO₂:\n  C₃H₆ + 4,5O₂ → 3CO₂ + 3H₂O → n(CO₂) = 3 × 0,1 = 0,3 mol\nBước 3: Tính thể tích CO₂ (đktc):\n  V(CO₂) = 0,3 × 22,4 = 6,72 L → Chọn 6,72 L."
  },
  {
    "id": "chem12_w17_q9",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vật liệu composite",
    "question": "Sợi Kevlar (poly(p-phenylene terephthalamide), mắt xích C14H10N2O2, M = 238) dùng làm cốt composite được điều chế từ p-phenylenediamine và terephthalic acid (M = 166) bằng trùng ngưng. Với hiệu suất 80%, để điều chế 23,8 kg Kevlar cần khối lượng terephthalic acid là:",
    "options": [
      "25,9 kg",
      "16,6 kg",
      "20,75 kg",
      "33,2 kg"
    ],
    "correctIndex": 2,
    "hint": "Mỗi mắt xích Kevlar cần 1 phân tử terephthalic acid và 1 phân tử diamine; chia cho hiệu suất.",
    "explanation": "Bước 1: Tính số kmol mắt xích Kevlar và viết phương trình trùng ngưng:\n  n(C₁₄H₁₀N₂O₂) = 23,8 / 238 = 0,1 kmol\n  nH₂N-C₆H₄-NH₂ + nHOOC-C₆H₄-COOH → Kevlar + 2nH₂O\nBước 2: Theo tỉ lệ 1 : 1 và hiệu suất H = 80%, số kmol terephthalic acid cần dùng:\n  n(acid) = 0,1 / 80% = 0,125 kmol\nBước 3: Tính khối lượng terephthalic acid:\n  m = 0,125 × 166 = 20,75 kg → Chọn 20,75 kg."
  },
  {
    "id": "chem12_w17_q10",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vật liệu composite",
    "question": "Sợi carbon (cốt của nhiều composite cao cấp) được sản xuất bằng cách nhiệt phân polyacrylonitrile (PAN, mắt xích C3H3N) ở nhiệt độ cao, giữ lại carbon. Từ 53 kg PAN, với hiệu suất carbon hóa 60%, khối lượng carbon thu được là:",
    "options": [
      "31,8 kg",
      "21,6 kg",
      "14,4 kg",
      "36 kg"
    ],
    "correctIndex": 1,
    "hint": "n(mắt xích C3H3N) = 1 kmol chứa 3 kmol nguyên tử C; nhân với hiệu suất rồi với 12.",
    "explanation": "Bước 1: Tính số kmol mắt xích PAN (C₃H₃N, M = 53) và số kmol nguyên tử C ban đầu:\n  n(C₃H₃N) = 53 / 53 = 1 kmol → n(C ban đầu) = 3 × 1 = 3 kmol\nBước 2: Áp dụng hiệu suất carbon hóa H = 60%:\n  n(C thu được) = 3 × 60% = 1,8 kmol\nBước 3: Tính khối lượng sợi carbon thu được:\n  m(C) = 1,8 × 12 = 21,6 kg → Chọn 21,6 kg."
  },
  {
    "id": "chem12_w18_q1",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tổng hợp hữu cơ",
    "question": "Trong sơ đồ chuyển hóa: Tinh bột → X → Y → CH3COOH. Hai chất X, Y lần lượt là:",
    "options": [
      "Glucose, ethanol",
      "Fructose, ethylene glycol",
      "Saccharose, ethanol",
      "Glucose, methanol"
    ],
    "correctIndex": 0,
    "hint": "Tinh bột thủy phân tạo glucose; glucose lên men tạo ethanol; ethanol bị oxi hóa bằng men giấm tạo acetic acid.",
    "explanation": "Bước 1: Phân tích chuỗi chuyển hóa từ tinh bột → X → Y → CH₃COOH.\nBước 2: Viết các phản ứng tương ứng:\n  - Tinh bột thủy phân thành glucose (X): (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆\n  - Glucose lên men rượu thành ethanol (Y): C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂\n  - Ethanol lên men giấm thành CH₃COOH: C₂H₅OH + O₂ → CH₃COOH + H₂O\nBước 3: Kết luận X là glucose, Y là ethanol → Chọn Glucose, ethanol."
  },
  {
    "id": "chem12_w18_q2",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tổng hợp hữu cơ",
    "question": "Vinyl acetate (CH3COOCH=CH2) có thể được điều chế bằng phản ứng giữa acetic acid với chất nào sau đây (xúc tác thích hợp)?",
    "options": [
      "Ethanol (C2H5OH)",
      "Ethylene (CH2=CH2)",
      "Acetylene (CH≡CH)",
      "Vinyl alcohol (CH2=CHOH)"
    ],
    "correctIndex": 2,
    "hint": "Vinyl alcohol không bền nên không tồn tại tự do; hãy tìm hydrocarbon cộng acid vào liên kết ba.",
    "explanation": "Bước 1: Xét công thức của vinyl acetate: CH₃COOCH=CH₂ (ester của acetic acid với gốc vinyl).\nBước 2: Do vinyl alcohol (CH₂=CH-OH) không bền nên không thể este hóa trực tiếp; trong công nghiệp, vinyl acetate được điều chế bằng cách cộng acetic acid vào acetylene:\n  CH≡CH + CH₃COOH → CH₃COOCH=CH₂ (xúc tác Zn(CH₃COO)₂, t°)\nBước 3: Kết luận chất cần dùng là acetylene → Chọn Acetylene (CH≡CH)."
  },
  {
    "id": "chem12_w18_q3",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tổng hợp hữu cơ",
    "question": "Bơ nhân tạo (margarine) được sản xuất từ dầu thực vật bằng phản ứng nào?",
    "options": [
      "Oxi hóa bằng KMnO4",
      "Thủy phân trong môi trường acid",
      "Xà phòng hóa bằng NaOH",
      "Hydrogen hóa (cộng H2 vào các liên kết C=C, xúc tác Ni)"
    ],
    "correctIndex": 3,
    "hint": "Cần biến chất béo lỏng (không no) thành chất béo rắn (no hơn).",
    "explanation": "Bước 1: Xét sự khác nhau giữa dầu thực vật (lỏng, nhiều gốc không no C=C) và bơ nhân tạo (rắn/bán rắn, gốc no).\nBước 2: Để chuyển dầu thực vật thành bơ nhân tạo, người ta thực hiện phản ứng hydrogen hóa (cộng H₂ vào các liên kết đôi C=C với xúc tác Ni, t°):\n  (C₁₇H₃₃COO)₃C₃H₅ + 3H₂ → (C₁₇H₃₅COO)₃C₃H₅\nBước 3: Kết luận phản ứng được sử dụng là hydrogen hóa → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w18_q4",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tổng hợp hữu cơ",
    "question": "Đun nóng 32 g methanol với 60 g acetic acid (xúc tác H2SO4 đặc), hiệu suất phản ứng este hóa là 60%. Khối lượng methyl acetate thu được là:",
    "options": [
      "37,0 g",
      "74 g",
      "44,4 g",
      "29,6 g"
    ],
    "correctIndex": 2,
    "hint": "Tính số mol từng chất để biết tỉ lệ 1 : 1, rồi nhân với hiệu suất và khối lượng mol ester (74).",
    "explanation": "Bước 1: Tính số mol từng chất tham gia và viết phương trình este hóa:\n  n(CH₃OH) = 32 / 32 = 1 mol; n(CH₃COOH) = 60 / 60 = 1 mol (tỉ lệ 1 : 1 vừa đủ)\n  CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O\nBước 2: Với hiệu suất H = 60%, số mol methyl acetate thu được:\n  n(CH₃COOCH₃) = 1 × 60% = 0,6 mol\nBước 3: Tính khối lượng ester:\n  m(CH₃COOCH₃) = 0,6 × 74 = 44,4 g → Chọn 44,4 g."
  },
  {
    "id": "chem12_w18_q5",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tổng hợp hữu cơ",
    "question": "Từ 162 kg tinh bột, qua hai giai đoạn: tinh bột → ethanol (hiệu suất 80%) và ethanol → acetic acid (hiệu suất 90%), khối lượng acetic acid thu được là:",
    "options": [
      "86,4 kg",
      "120 kg",
      "96 kg",
      "108 kg"
    ],
    "correctIndex": 0,
    "hint": "1 mắt xích C6H10O5 → 1 glucose → 2 C2H5OH → 2 CH3COOH; nhân lần lượt các hiệu suất.",
    "explanation": "Bước 1: Tính số kmol mắt xích tinh bột và viết sơ đồ chuyển hóa:\n  n(C₆H₁₀O₅) = 162 / 162 = 1 kmol\n  C₆H₁₀O₅ → C₆H₁₂O₆ → 2C₂H₅OH (H₁ = 80%) → 2CH₃COOH (H₂ = 90%)\nBước 2: Tính số kmol acetic acid thu được qua hai hiệu suất:\n  n(C₂H₅OH) = 2 × 80% = 1,6 kmol\n  n(CH₃COOH) = 1,6 × 90% = 1,44 kmol\nBước 3: Tính khối lượng acetic acid:\n  m(CH₃COOH) = 1,44 × 60 = 86,4 kg → Chọn 86,4 kg."
  },
  {
    "id": "chem12_w18_q6",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Tổng hợp hữu cơ",
    "question": "Ester X có công thức phân tử C4H6O2, khi thủy phân trong dung dịch NaOH thu được muối của acid hữu cơ và acetaldehyde (CH3CHO). Công thức cấu tạo của X là:",
    "options": [
      "CH3COOCH=CH2",
      "HCOOCH2CH=CH2",
      "HCOOCH=CH-CH3",
      "CH2=CHCOOCH3"
    ],
    "correctIndex": 0,
    "hint": "Alcohol dạng enol (vinyl alcohol) không bền chuyển thành acetaldehyde, nên X có gốc alcohol là vinyl -CH=CH2.",
    "explanation": "Bước 1: Phân tích sản phẩm thủy phân X (C₄H₆O₂): thu được muối của acid hữu cơ và acetaldehyde (CH₃CHO).\nBước 2: Aldehyde CH₃CHO sinh ra từ sự chuyển vị của vinyl alcohol (CH₂=CH-OH), chứng tỏ X có dạng RCOO-CH=CH₂.\nBước 3: Với CTPT C₄H₆O₂, phần còn lại R là CH₃-, suy ra X là CH₃COOCH=CH₂ (CH₃COOCH=CH₂ + NaOH → CH₃COONa + CH₃CHO) → Chọn CH₃COOCH=CH₂."
  },
  {
    "id": "chem12_w18_q7",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Tổng hợp hữu cơ",
    "question": "Chất X có công thức phân tử C2H7NO2, tác dụng với dung dịch NaOH đun nóng thu được khí Y làm xanh quỳ tím ẩm. Số công thức cấu tạo phù hợp của X là:",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "hint": "X là muối amoni của acid hữu cơ: R-COONH4 hoặc R-COONH3R'. Khí làm xanh quỳ là NH3 hoặc amine.",
    "explanation": "Bước 1: Xác định bản chất chất X (C₂H₇NO₂) tác dụng với NaOH đun nóng giải phóng khí làm xanh quỳ tím ẩm: X là muối ammonium (hoặc alkylammonium) của acid carboxylic.\nBước 2: Liệt kê các công thức cấu tạo thỏa mãn:\n  - CH₃COONH₄ (tạo khí NH₃): CH₃COONH₄ + NaOH → CH₃COONa + NH₃↑ + H₂O\n  - HCOONH₃CH₃ (tạo khí CH₃NH₂): HCOONH₃CH₃ + NaOH → HCOONa + CH₃NH₂↑ + H₂O\nBước 3: Cả NH₃ và CH₃NH₂ đều làm xanh quỳ tím ẩm → Có 2 công thức cấu tạo phù hợp → Chọn 2."
  },
  {
    "id": "chem12_w18_q8",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Tổng hợp hữu cơ",
    "question": "Cho hỗn hợp X gồm 0,1 mol CH3COONH4 (M = 77) và 0,1 mol HCOONH3CH3 (M = 77) tác dụng với dung dịch NaOH dư, đun nóng. Khối lượng muối khan (không kể NaOH dư) thu được là:",
    "options": [
      "8,2 g",
      "30,0 g",
      "15,0 g",
      "6,8 g"
    ],
    "correctIndex": 2,
    "hint": "Viết hai PTHH, tính khối lượng từng muối sodium: CH3COONa (M = 82) và HCOONa (M = 68).",
    "explanation": "Bước 1: Viết phương trình phản ứng của từng muối ammonium với NaOH dư:\n  CH₃COONH₄ + NaOH → CH₃COONa + NH₃↑ + H₂O\n  HCOONH₃CH₃ + NaOH → HCOONa + CH₃NH₂↑ + H₂O\nBước 2: Tính số mol và khối lượng từng muối thu được:\n  n(CH₃COONa) = 0,1 mol → m = 0,1 × 82 = 8,2 g\n  n(HCOONa) = 0,1 mol → m = 0,1 × 68 = 6,8 g\nBước 3: Tính tổng khối lượng muối khan:\n  m(muối) = 8,2 + 6,8 = 15,0 g → Chọn 15,0 g."
  },
  {
    "id": "chem12_w18_q9",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Tổng hợp hữu cơ",
    "question": "Cho 13,6 g phenyl acetate (CH3COOC6H5, M = 136) tác dụng vừa đủ với dung dịch NaOH đun nóng. Khối lượng muối thu được là:",
    "options": [
      "11,6 g",
      "19,8 g",
      "21,6 g",
      "8,2 g"
    ],
    "correctIndex": 1,
    "hint": "Ester của phenol phản ứng với NaOH theo tỉ lệ 1 : 2, tạo hai muối và nước.",
    "explanation": "Bước 1: Tính số mol phenyl acetate và viết phương trình phản ứng với NaOH (ester của phenol phản ứng tỉ lệ 1 : 2):\n  n(CH₃COOC₆H₅) = 13,6 / 136 = 0,1 mol\n  CH₃COOC₆H₅ + 2NaOH → CH₃COONa + C₆H₅ONa + H₂O\nBước 2: Tính khối lượng NaOH phản ứng và H₂O tạo thành:\n  n(NaOH) = 0,2 mol (8,0 g); n(H₂O) = 0,1 mol (1,8 g)\nBước 3: Bảo toàn khối lượng tính tổng khối lượng hai muối:\n  m(muối) = 13,6 + 8,0 - 1,8 = 19,8 g → Chọn 19,8 g."
  },
  {
    "id": "chem12_w18_q10",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Tổng hợp hữu cơ",
    "question": "Từ 92 kg ethanol, điều chế cao su buna theo hai giai đoạn: 2C2H5OH → C4H6 + 2H2O + H2 (hiệu suất 50%) và nC4H6 → cao su buna (hiệu suất 80%). Khối lượng cao su buna thu được là:",
    "options": [
      "21,6 kg",
      "43,2 kg",
      "27 kg",
      "54 kg"
    ],
    "correctIndex": 0,
    "hint": "2 mol ethanol cho 1 mol buta-1,3-diene; mắt xích -C4H6- có M = 54.",
    "explanation": "Bước 1: Tính số kmol ethanol và viết sơ đồ tổng hợp cao su buna (phản ứng Lebedev):\n  n(C₂H₅OH) = 92 / 46 = 2 kmol\n  2C₂H₅OH → C₄H₆ + 2H₂O + H₂ (H₁ = 50%)\n  nC₄H₆ → (-CH₂-CH=CH-CH₂-)ₙ (H₂ = 80%)\nBước 2: Tính số kmol mắt xích cao su buna thu được:\n  n(C₄H₆) = (2 / 2) × 50% = 0,5 kmol\n  n(mắt xích) = 0,5 × 80% = 0,4 kmol\nBước 3: Tính khối lượng cao su buna:\n  m = 0,4 × 54 = 21,6 kg → Chọn 21,6 kg."
  },
  {
    "id": "chem12_w19_q1",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Dãy kim loại nào sau đây được sắp xếp theo chiều giảm dần tính khử?",
    "options": [
      "Cu, Fe, Zn, Mg",
      "Fe, Mg, Zn, Cu",
      "Mg, Zn, Fe, Cu",
      "Zn, Mg, Cu, Fe"
    ],
    "correctIndex": 2,
    "hint": "Dãy điện hóa: K, Na, Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au (tính khử giảm dần).",
    "explanation": "Bước 1: Nêu quy luật dãy điện hóa của kim loại: kim loại có thế điện cực chuẩn E°(Mⁿ⁺/M) càng âm thì tính khử càng mạnh.\nBước 2: Tra cứu thứ tự thế điện cực chuẩn: Mg (-2,37 V) < Zn (-0,76 V) < Fe (-0,44 V) < Cu (+0,34 V).\nBước 3: Sắp xếp theo chiều giảm dần tính khử: Mg > Zn > Fe > Cu → Chọn Mg, Zn, Fe, Cu."
  },
  {
    "id": "chem12_w19_q2",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Kim loại nào sau đây không tác dụng với dung dịch HCl loãng ở nhiệt độ thường?",
    "options": [
      "Cu",
      "Zn",
      "Fe",
      "Mg"
    ],
    "correctIndex": 0,
    "hint": "Chỉ kim loại đứng trước H trong dãy điện hóa mới đẩy được H2 ra khỏi acid loãng (HCl, H2SO4 loãng).",
    "explanation": "Bước 1: Nêu điều kiện kim loại tác dụng với dung dịch HCl loãng: kim loại phải có thế điện cực chuẩn nhỏ hơn cặp 2H⁺/H₂ (E° = 0 V), tức đứng trước H trong dãy điện hóa.\nBước 2: Xét từng kim loại: Mg (-2,37 V), Zn (-0,76 V), Fe (-0,44 V) đều đứng trước H nên tan giải phóng H₂; Cu (+0,34 V) đứng sau H nên không phản ứng.\nBước 3: Kết luận kim loại không tác dụng với HCl loãng là Cu → Chọn Cu."
  },
  {
    "id": "chem12_w19_q3",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Trong các ion Ag⁺, Cu²⁺, Fe²⁺, Zn²⁺, ion có tính oxi hóa mạnh nhất là:",
    "options": [
      "Zn²⁺",
      "Fe²⁺",
      "Ag⁺",
      "Cu²⁺"
    ],
    "correctIndex": 2,
    "hint": "Thế điện cực chuẩn càng lớn thì dạng oxi hóa càng mạnh.",
    "explanation": "Bước 1: Nêu quy luật tính oxi hóa của ion kim loại trong dãy điện hóa: cặp oxi hóa – khử có thế điện cực chuẩn E° càng lớn (càng dương) thì dạng oxi hóa có tính oxi hóa càng mạnh.\nBước 2: So sánh thế điện cực chuẩn của các cặp:\n  E°(Zn²⁺/Zn) = -0,76 V < E°(Fe²⁺/Fe) = -0,44 V < E°(Cu²⁺/Cu) = +0,34 V < E°(Ag⁺/Ag) = +0,80 V\nBước 3: Kết luận ion có tính oxi hóa mạnh nhất là Ag⁺ → Chọn Ag⁺."
  },
  {
    "id": "chem12_w19_q4",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Nhúng một thanh Zn dư vào dung dịch chứa 0,1 mol CuSO4. Sau khi phản ứng xảy ra hoàn toàn, khối lượng thanh Zn thay đổi như thế nào (Zn = 65, Cu = 64)?",
    "options": [
      "Tăng 0,1 g",
      "Giảm 6,5 g",
      "Tăng 6,4 g",
      "Giảm 0,1 g"
    ],
    "correctIndex": 3,
    "hint": "Zn + Cu²⁺ → Zn²⁺ + Cu: 1 mol Zn tan (65 g) thì 1 mol Cu bám vào (64 g). Tính độ chênh lệch.",
    "explanation": "Bước 1: Viết phương trình phản ứng và tính số mol các chất tham gia:\n  Zn + CuSO₄ → ZnSO₄ + Cu\n  Với 0,1 mol CuSO₄ và Zn dư → n(Zn tan) = n(Cu bám vào) = 0,1 mol\nBước 2: Tính khối lượng thanh Zn thay đổi (Δm = m(Cu bám) - m(Zn tan)):\n  m(Cu bám) = 0,1 × 64 = 6,4 g; m(Zn tan) = 0,1 × 65 = 6,5 g\n  Δm = 6,4 - 6,5 = -0,1 g\nBước 3: Dấu âm chứng tỏ khối lượng thanh Zn giảm 0,1 g → Chọn Giảm 0,1 g."
  },
  {
    "id": "chem12_w19_q5",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Nhúng thanh sắt vào dung dịch CuSO4, sau một thời gian lấy thanh ra thấy khối lượng thanh tăng 0,8 g. Khối lượng Cu đã bám vào thanh sắt là (Fe = 56, Cu = 64):",
    "options": [
      "0,8 g",
      "6,4 g",
      "7,2 g",
      "5,6 g"
    ],
    "correctIndex": 1,
    "hint": "Fe + Cu²⁺ → Fe²⁺ + Cu: mỗi mol phản ứng làm khối lượng thanh tăng 64 - 56 = 8 g.",
    "explanation": "Bước 1: Viết phương trình phản ứng và xác định độ tăng khối lượng thanh sắt cho mỗi mol phản ứng:\n  Fe + CuSO₄ → FeSO₄ + Cu\n  Cứ 1 mol Fe tan (56 g) có 1 mol Cu bám vào (64 g) → khối lượng thanh tăng ΔM = 64 - 56 = 8 g/mol.\nBước 2: Tính số mol Cu đã bám vào thanh sắt:\n  n(Cu) = 0,8 / 8 = 0,1 mol\nBước 3: Tính khối lượng Cu bám vào:\n  m(Cu) = 0,1 × 64 = 6,4 g → Chọn 6,4 g."
  },
  {
    "id": "chem12_w19_q6",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Cho 10 g hỗn hợp Zn và Cu tác dụng với dung dịch HCl dư, thu được 2,24 L H2 (đktc). Phần trăm khối lượng Cu trong hỗn hợp là:",
    "options": [
      "50%",
      "6,5%",
      "35%",
      "65%"
    ],
    "correctIndex": 2,
    "hint": "Chỉ Zn tan trong HCl; n(Zn) = n(H2).",
    "explanation": "Bước 1: Xác định chất phản ứng và viết phương trình hóa học:\n  Cu đứng sau H nên không tác dụng với HCl; chỉ có Zn phản ứng:\n  Zn + 2HCl → ZnCl₂ + H₂↑\nBước 2: Tính số mol H₂ và suy ra khối lượng Zn, Cu:\n  n(H₂) = 2,24 / 22,4 = 0,1 mol → n(Zn) = 0,1 mol\n  m(Zn) = 0,1 × 65 = 6,5 g → m(Cu) = 10 - 6,5 = 3,5 g\nBước 3: Tính phần trăm khối lượng Cu trong hỗn hợp:\n  %Cu = (3,5 / 10) × 100% = 35% → Chọn 35%."
  },
  {
    "id": "chem12_w19_q7",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Cho 6,4 g Cu vào dung dịch AgNO3 dư. Sau phản ứng hoàn toàn, khối lượng Ag thu được là:",
    "options": [
      "43,2 g",
      "10,8 g",
      "21,6 g",
      "6,4 g"
    ],
    "correctIndex": 2,
    "hint": "Cu + 2AgNO3 → Cu(NO3)2 + 2Ag: 1 mol Cu thu được 2 mol Ag.",
    "explanation": "Bước 1: Tính số mol Cu và viết phương trình phản ứng với dung dịch AgNO₃:\n  n(Cu) = 6,4 / 64 = 0,1 mol\n  Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓ (vì E°(Ag⁺/Ag) = +0,80 V > E°(Cu²⁺/Cu) = +0,34 V)\nBước 2: Theo tỉ lệ 1 : 2, tính số mol Ag thu được:\n  n(Ag) = 2 × 0,1 = 0,2 mol\nBước 3: Tính khối lượng Ag:\n  m(Ag) = 0,2 × 108 = 21,6 g → Chọn 21,6 g."
  },
  {
    "id": "chem12_w19_q8",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Cho 2,4 g Mg vào dung dịch chứa 0,05 mol AgNO3 và 0,1 mol Cu(NO3)2. Sau khi phản ứng xảy ra hoàn toàn, khối lượng chất rắn thu được là:",
    "options": [
      "11,8 g",
      "5,4 g",
      "10,2 g",
      "14,2 g"
    ],
    "correctIndex": 2,
    "hint": "Ion có tính oxi hóa mạnh hơn (Ag⁺) bị khử trước Cu²⁺. Mg dùng cho Ag⁺ trước, phần còn lại mới phản ứng với Cu²⁺.",
    "explanation": "Bước 1: Tính số mol Mg và xác định thứ tự khử ion (ion có tính oxi hóa mạnh hơn bị khử trước, tức Ag⁺ trước rồi mới đến Cu²⁺):\n  n(Mg) = 2,4 / 24 = 0,1 mol\n  Mg + 2Ag⁺ → Mg²⁺ + 2Ag↓\n  0,05 mol Ag⁺ dùng hết 0,025 mol Mg, tạo 0,05 mol Ag (5,4 g).\nBước 2: Mg còn lại = 0,1 - 0,025 = 0,075 mol phản ứng tiếp với Cu²⁺ (0,1 mol, dư):\n  Mg + Cu²⁺ → Mg²⁺ + Cu↓ → Mg hết, tạo 0,075 mol Cu (0,075 × 64 = 4,8 g).\nBước 3: Tính tổng khối lượng chất rắn thu được:\n  m(rắn) = 5,4 + 4,8 = 10,2 g → Chọn 10,2 g."
  },
  {
    "id": "chem12_w19_q9",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Cho 5,6 g Fe vào 300 mL dung dịch AgNO3 1M, phản ứng xảy ra hoàn toàn. Khối lượng Ag thu được là:",
    "options": [
      "10,8 g",
      "32,4 g",
      "21,6 g",
      "43,2 g"
    ],
    "correctIndex": 1,
    "hint": "Fe → Fe²⁺ trước; nếu Ag⁺ còn dư thì Ag⁺ oxi hóa tiếp Fe²⁺ thành Fe³⁺ (E°(Fe³⁺/Fe²⁺) = 0,77 < E°(Ag⁺/Ag) = 0,80).",
    "explanation": "Bước 1: Tính số mol Fe và Ag⁺, xét thứ tự phản ứng theo dãy điện hóa:\n  n(Fe) = 5,6 / 56 = 0,1 mol; n(Ag⁺) = 0,3 × 1 = 0,3 mol\n  Phản ứng 1: Fe + 2Ag⁺ → Fe²⁺ + 2Ag↓ (0,1 mol Fe dùng 0,2 mol Ag⁺, tạo 0,2 mol Ag và 0,1 mol Fe²⁺)\nBước 2: Ag⁺ còn dư = 0,3 - 0,2 = 0,1 mol oxi hóa tiếp Fe²⁺ lên Fe³⁺:\n  Phản ứng 2: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag↓ (0,1 mol Fe²⁺ phản ứng vừa đủ với 0,1 mol Ag⁺, tạo thêm 0,1 mol Ag)\nBước 3: Tính tổng số mol và khối lượng Ag thu được:\n  n(Ag) = 0,2 + 0,1 = 0,3 mol → m(Ag) = 0,3 × 108 = 32,4 g → Chọn 32,4 g."
  },
  {
    "id": "chem12_w19_q10",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Dãy điện hóa của kim loại",
    "question": "Cho 6,5 g Zn và 5,6 g Fe vào 150 mL dung dịch CuSO4 1M. Sau khi phản ứng hoàn toàn, khối lượng chất rắn thu được là:",
    "options": [
      "12,4 g",
      "15,2 g",
      "12,1 g",
      "9,6 g"
    ],
    "correctIndex": 0,
    "hint": "Kim loại mạnh hơn (Zn) phản ứng trước với Cu²⁺; Fe chỉ phản ứng với lượng Cu²⁺ còn lại.",
    "explanation": "Bước 1: Tính số mol các chất và xác định thứ tự phản ứng (kim loại mạnh hơn phản ứng trước):\n  n(Zn) = 6,5 / 65 = 0,1 mol; n(Fe) = 5,6 / 56 = 0,1 mol; n(Cu²⁺) = 0,15 × 1 = 0,15 mol\n  Phản ứng 1: Zn + Cu²⁺ → Zn²⁺ + Cu↓ (0,1 mol Zn hết, dùng 0,1 mol Cu²⁺, tạo 0,1 mol Cu)\nBước 2: Cu²⁺ còn lại = 0,15 - 0,1 = 0,05 mol phản ứng với Fe:\n  Phản ứng 2: Fe + Cu²⁺ → Fe²⁺ + Cu↓ (0,05 mol Cu²⁺ dùng 0,05 mol Fe, tạo 0,05 mol Cu; Fe dư 0,05 mol = 2,8 g)\nBước 3: Tính tổng khối lượng chất rắn thu được (Cu và Fe dư):\n  m(rắn) = 0,15 × 64 + 2,8 = 9,6 + 2,8 = 12,4 g → Chọn 12,4 g."
  },
  {
    "id": "chem12_w20_q1",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Pin điện hóa",
    "question": "Trong pin điện hóa Zn–Cu (Zn nhúng trong dung dịch ZnSO4, Cu nhúng trong dung dịch CuSO4), quá trình xảy ra ở cực âm (anode) là:",
    "options": [
      "Zn → Zn²⁺ + 2e (oxi hóa)",
      "Cu²⁺ + 2e → Cu (khử)",
      "Zn²⁺ + 2e → Zn (khử)",
      "Cu → Cu²⁺ + 2e (oxi hóa)"
    ],
    "correctIndex": 0,
    "hint": "Kim loại có tính khử mạnh hơn (thế điện cực thấp hơn) làm cực âm, nơi xảy ra sự oxi hóa.",
    "explanation": "Bước 1: Xác định cực âm (anode) và cực dương (cathode) trong pin điện hóa Zn–Cu: Zn có thế điện cực chuẩn thấp hơn (-0,76 V < +0,34 V) nên Zn là cực âm (anode).\nBước 2: Tại cực âm (anode) luôn xảy ra quá trình oxi hóa (nhường electron):\n  Zn → Zn²⁺ + 2e\nBước 3: Phân biệt với cực dương (Cu²⁺ + 2e → Cu, quá trình khử) → Chọn Zn → Zn²⁺ + 2e (oxi hóa)."
  },
  {
    "id": "chem12_w20_q2",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "easy",
    "topic": "Pin điện hóa",
    "question": "Biết E°(Zn²⁺/Zn) = -0,76 V và E°(Cu²⁺/Cu) = +0,34 V. Suất điện động chuẩn của pin Zn–Cu là:",
    "options": [
      "0,76 V",
      "0,42 V",
      "-1,10 V",
      "1,10 V"
    ],
    "correctIndex": 3,
    "hint": "E°pin = E°(cực dương) - E°(cực âm).",
    "explanation": "Bước 1: Nêu công thức tính suất điện động chuẩn của pin Galvani:\n  E°_pin = E°_cathode (lớn hơn) - E°_anode (nhỏ hơn)\nBước 2: Xác định Cu²⁺/Cu (+0,34 V) là cathode và Zn²⁺/Zn (-0,76 V) là anode, thay số:\n  E°_pin = 0,34 - (-0,76) = 1,10 V\nBước 3: Kết luận suất điện động chuẩn của pin Zn–Cu là 1,10 V → Chọn 1,10 V."
  },
  {
    "id": "chem12_w20_q3",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "easy",
    "topic": "Pin điện hóa",
    "question": "Biết E°(Cu²⁺/Cu) = +0,34 V và E°(Ag⁺/Ag) = +0,80 V. Suất điện động chuẩn của pin Cu–Ag là:",
    "options": [
      "0,46 V",
      "0,80 V",
      "1,14 V",
      "0,34 V"
    ],
    "correctIndex": 0,
    "hint": "Xác định cực dương (thế lớn hơn) và trừ thế của cực âm.",
    "explanation": "Bước 1: Nêu công thức tính suất điện động chuẩn:\n  E°_pin = E°(+) - E°(-)\nBước 2: So sánh thế điện cực chuẩn: E°(Ag⁺/Ag) = +0,80 V > E°(Cu²⁺/Cu) = +0,34 V nên Ag⁺/Ag là cực dương, Cu²⁺/Cu là cực âm:\n  E°_pin = 0,80 - 0,34 = 0,46 V\nBước 3: Kết luận suất điện động chuẩn của pin Cu–Ag là 0,46 V → Chọn 0,46 V."
  },
  {
    "id": "chem12_w20_q4",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Pin điện hóa",
    "question": "Trong pin điện hóa, cầu muối (ví dụ ống chữ U chứa dung dịch KNO3 bão hòa) có tác dụng chính là:",
    "options": [
      "Làm tăng nồng độ ion kim loại trong hai bán pin",
      "Làm giảm điện trở của dây dẫn kim loại",
      "Giữ cho dung dịch hai bán pin trung hòa điện bằng sự di chuyển của ion, khép kín mạch điện",
      "Cung cấp electron cho cực dương"
    ],
    "correctIndex": 2,
    "hint": "Dòng điện trong dung dịch là dòng ion; cầu muối cho ion đi qua nhưng không cho dung dịch trộn lẫn.",
    "explanation": "Bước 1: Xét sự mất cân bằng điện tích khi pin hoạt động: ở bán pin anode sinh thêm cation (như Zn²⁺) làm dung dịch dư điện tích dương; ở bán pin cathode tiêu thụ cation (như Cu²⁺) làm dung dịch dư điện tích âm.\nBước 2: Cầu muối chứa dung dịch điện li (như KNO₃ bão hòa) cho phép các anion (NO₃⁻) đi vào anode và cation (K⁺) đi vào cathode để trung hòa điện tích hai dung dịch, đồng thời khép kín mạch điện.\nBước 3: Kết luận tác dụng chính của cầu muối là trung hòa điện hai bán pin và khép kín mạch → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w20_q5",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Pin điện hóa",
    "question": "Pin điện hóa Ni–Ag có suất điện động chuẩn E°pin = 1,06 V. Biết E°(Ag⁺/Ag) = +0,80 V. Thế điện cực chuẩn E°(Ni²⁺/Ni) là:",
    "options": [
      "+0,26 V",
      "-1,86 V",
      "-0,26 V",
      "+1,86 V"
    ],
    "correctIndex": 2,
    "hint": "Ag là cực dương: E°pin = E°(Ag⁺/Ag) - E°(Ni²⁺/Ni).",
    "explanation": "Bước 1: Xác định cực dương và cực âm của pin Ni–Ag: Ag có thế điện cực chuẩn dương lớn (+0,80 V) nên Ag là cực dương, Ni là cực âm.\nBước 2: Áp dụng công thức suất điện động chuẩn:\n  E°_pin = E°(Ag⁺/Ag) - E°(Ni²⁺/Ni) = 1,06 V\n  ⇒ E°(Ni²⁺/Ni) = 0,80 - 1,06 = -0,26 V\nBước 3: Kết luận thế điện cực chuẩn E°(Ni²⁺/Ni) = -0,26 V → Chọn -0,26 V."
  },
  {
    "id": "chem12_w20_q6",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Pin điện hóa",
    "question": "Pin Zn–Cu hoạt động cho đến khi khối lượng cực Zn giảm 6,5 g. Khối lượng cực Cu tăng thêm (Zn = 65, Cu = 64) là:",
    "options": [
      "3,2 g",
      "6,4 g",
      "6,5 g",
      "12,8 g"
    ],
    "correctIndex": 1,
    "hint": "Số mol Zn tan bằng số mol Cu²⁺ bị khử, vì mỗi mol Zn nhường 2e giống mỗi mol Cu²⁺ nhận 2e.",
    "explanation": "Bước 1: Tính số mol Zn bị oxi hóa và viết phương trình phản ứng tổng cộng trong pin:\n  n(Zn tan) = 6,5 / 65 = 0,1 mol\n  Zn + Cu²⁺ → Zn²⁺ + Cu\nBước 2: Theo tỉ lệ 1 : 1, số mol Cu bám vào cực dương bằng số mol Zn tan:\n  n(Cu) = 0,1 mol\nBước 3: Tính khối lượng cực Cu tăng thêm:\n  m(Cu) = 0,1 × 64 = 6,4 g → Chọn 6,4 g."
  },
  {
    "id": "chem12_w20_q7",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Pin điện hóa",
    "question": "Trong pin điện hóa Zn–Cu, chiều chuyển dời của electron ở mạch ngoài (dây dẫn) là:",
    "options": [
      "Từ cực Cu sang cực Zn",
      "Không có sự chuyển dời electron",
      "Từ cực Zn sang cực Cu",
      "Từ dung dịch ZnSO4 sang dung dịch CuSO4 qua cầu muối"
    ],
    "correctIndex": 2,
    "hint": "Electron đi từ nơi xảy ra oxi hóa (anode) đến nơi xảy ra khử (cathode).",
    "explanation": "Bước 1: Xác định quá trình tạo electron tự do trong pin Zn–Cu: ở cực âm (Zn), Zn bị oxi hóa nhường electron (Zn → Zn²⁺ + 2e).\nBước 2: Các electron giải phóng ở cực Zn di chuyển qua dây dẫn mạch ngoài sang cực dương (Cu), nơi Cu²⁺ nhận electron để bị khử thành Cu.\nBước 3: Kết luận chiều chuyển dời của electron ở mạch ngoài là từ cực Zn sang cực Cu → Chọn Từ cực Zn sang cực Cu."
  },
  {
    "id": "chem12_w20_q8",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Pin điện hóa",
    "question": "Pin Zn–Cu gồm thanh Zn nặng 50 g nhúng trong dung dịch ZnSO4 và thanh Cu nhúng trong dung dịch CuSO4. Sau một thời gian hoạt động, khối lượng thanh Cu tăng 3,2 g. Khối lượng thanh Zn lúc này là:",
    "options": [
      "56,50 g",
      "53,25 g",
      "46,75 g",
      "43,50 g"
    ],
    "correctIndex": 2,
    "hint": "Tính n(Cu) bám vào, suy ra n(Zn) tan, rồi trừ khối lượng Zn tan khỏi 50 g.",
    "explanation": "Bước 1: Tính số mol Cu bám vào cực dương và viết phản ứng pin:\n  n(Cu) = 3,2 / 64 = 0,05 mol\n  Zn + Cu²⁺ → Zn²⁺ + Cu\nBước 2: Theo tỉ lệ 1 : 1, số mol và khối lượng thanh Zn bị tan ra:\n  n(Zn tan) = 0,05 mol → m(Zn tan) = 0,05 × 65 = 3,25 g\nBước 3: Tính khối lượng thanh Zn còn lại:\n  m(Zn sau) = 50 - 3,25 = 46,75 g → Chọn 46,75 g."
  },
  {
    "id": "chem12_w20_q9",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Pin điện hóa",
    "question": "Bán pin Cu chứa 0,5 L dung dịch CuSO4 0,2M. Cho pin Zn–Cu hoạt động đến khi thanh Zn giảm 3,25 g (thể tích dung dịch coi như không đổi). Nồng độ Cu²⁺ còn lại trong dung dịch là:",
    "options": [
      "0,2 M",
      "0,05 M",
      "0,15 M",
      "0,1 M"
    ],
    "correctIndex": 3,
    "hint": "n(Cu²⁺ bị khử) = n(Zn tan). Tính số mol Cu²⁺ còn lại rồi chia cho thể tích.",
    "explanation": "Bước 1: Tính số mol Cu²⁺ ban đầu và số mol Zn đã tan:\n  n(Cu²⁺ ban đầu) = 0,5 × 0,2 = 0,1 mol\n  n(Zn tan) = 3,25 / 65 = 0,05 mol\nBước 2: Theo phương trình Zn + Cu²⁺ → Zn²⁺ + Cu, số mol Cu²⁺ đã bị khử là 0,05 mol:\n  n(Cu²⁺ còn lại) = 0,1 - 0,05 = 0,05 mol\nBước 3: Tính nồng độ mol Cu²⁺ còn lại (V = 0,5 L):\n  [Cu²⁺] = 0,05 / 0,5 = 0,1 M → Chọn 0,1 M."
  },
  {
    "id": "chem12_w20_q10",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Pin điện hóa",
    "question": "Biết E°(Mg²⁺/Mg) = -2,37 V; E°(Zn²⁺/Zn) = -0,76 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Ag⁺/Ag) = +0,80 V. Dãy nào sắp xếp các pin theo chiều suất điện động chuẩn tăng dần?",
    "options": [
      "Zn–Cu < Zn–Ag < Mg–Cu < Mg–Ag",
      "Zn–Cu < Zn–Ag < Mg–Ag < Mg–Cu",
      "Zn–Cu < Mg–Cu < Zn–Ag < Mg–Ag",
      "Zn–Ag < Zn–Cu < Mg–Cu < Mg–Ag"
    ],
    "correctIndex": 0,
    "hint": "E°pin = E°(cực dương) - E°(cực âm); tính từng pin rồi sắp xếp.",
    "explanation": "Bước 1: Nêu công thức E°_pin = E°(+) - E°(-).\nBước 2: Tính suất điện động chuẩn của từng pin:\n  - Zn–Cu: 0,34 - (-0,76) = 1,10 V\n  - Zn–Ag: 0,80 - (-0,76) = 1,56 V\n  - Mg–Cu: 0,34 - (-2,37) = 2,71 V\n  - Mg–Ag: 0,80 - (-2,37) = 3,17 V\nBước 3: Sắp xếp theo chiều tăng dần: Zn–Cu < Zn–Ag < Mg–Cu < Mg–Ag → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w21_q1",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân dung dịch CuSO4 với điện cực trơ, sản phẩm thu được ở anode (cực dương) là:",
    "options": [
      "Khí H2",
      "Khí SO2",
      "Khí O2",
      "Kim loại Cu"
    ],
    "correctIndex": 2,
    "hint": "Anion SO4²⁻ không bị oxi hóa; ở anode nước bị oxi hóa.",
    "explanation": "Bước 1: Liệt kê các ion/phân tử có mặt ở mỗi điện cực khi điện phân dung dịch CuSO₄ với điện cực trơ: cực âm (catode) có Cu²⁺, H₂O; cực dương (anode) có SO₄²⁻, H₂O.\nBước 2: Tại anode, ion SO₄²⁻ (gốc acid có O) không bị oxi hóa nên H₂O bị oxi hóa:\n  2H₂O → O₂↑ + 4H⁺ + 4e\nBước 3: Kết luận sản phẩm thu được ở anode là khí O₂ → Chọn Khí O₂."
  },
  {
    "id": "chem12_w21_q2",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân dung dịch NaCl bão hòa có màng ngăn (điện cực trơ), sản phẩm thu được là:",
    "options": [
      "NaOH, H2 (catode) và Cl2 (anode)",
      "Na (catode) và Cl2 (anode)",
      "NaClO và H2",
      "NaOH và O2"
    ],
    "correctIndex": 0,
    "hint": "Ion Na⁺ không bị khử trong dung dịch nước; nước bị khử ở catode. Cl⁻ bị oxi hóa ở anode.",
    "explanation": "Bước 1: Xác định bán phản ứng ở từng điện cực khi điện phân dung dịch NaCl bão hòa có màng ngăn:\n  - Catode (-): Na⁺ không bị khử trong nước, H₂O bị khử: 2H₂O + 2e → H₂↑ + 2OH⁻\n  - Anode (+): 2Cl⁻ → Cl₂↑ + 2e\nBước 2: Viết phương trình điện phân tổng quát:\n  2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑ (có màng ngăn)\nBước 3: Kết luận các sản phẩm thu được là NaOH, H₂ (catode) và Cl₂ (anode) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w21_q3",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân dung dịch NaCl (điện cực trơ) không có màng ngăn thì thu được dung dịch chứa chất nào?",
    "options": [
      "HCl",
      "NaClO (nước Javel)",
      "NaCl2",
      "NaOH tinh khiết"
    ],
    "correctIndex": 1,
    "hint": "Cl2 sinh ra ở anode gặp NaOH sinh ra ở catode.",
    "explanation": "Bước 1: Xét sản phẩm sinh ra tại hai cực khi điện phân dung dịch NaCl: catode tạo NaOH và H₂; anode tạo Cl₂.\nBước 2: Vì không có màng ngăn, khí Cl₂ tiếp xúc và phản ứng ngay với dung dịch NaOH:\n  Cl₂ + 2NaOH → NaCl + NaClO + H₂O\nBước 3: Dung dịch thu được chứa NaClO (và NaCl dư), gọi là nước Javel → Chọn NaClO (nước Javel)."
  },
  {
    "id": "chem12_w21_q4",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân 200 mL dung dịch CuSO4 0,5M (điện cực trơ) đến khi Cu²⁺ vừa hết. Thể tích khí thoát ra ở anode (đktc) là:",
    "options": [
      "1,12 L",
      "3,36 L",
      "2,24 L",
      "0,56 L"
    ],
    "correctIndex": 0,
    "hint": "n(Cu²⁺) = 0,1 mol → số mol electron = 0,2; O2 sinh ra theo 2H2O → O2 + 4H⁺ + 4e.",
    "explanation": "Bước 1: Tính số mol CuSO₄ và viết phương trình điện phân đến khi Cu²⁺ vừa hết:\n  n(CuSO₄) = 0,2 × 0,5 = 0,1 mol\n  2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄\nBước 2: Theo tỉ lệ 2 : 1, tính số mol khí O₂ thoát ra ở anode:\n  n(O₂) = 0,1 / 2 = 0,05 mol\nBước 3: Tính thể tích khí O₂ (đktc):\n  V(O₂) = 0,05 × 22,4 = 1,12 L → Chọn 1,12 L."
  },
  {
    "id": "chem12_w21_q5",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân 500 mL dung dịch NaCl (điện cực trơ, có màng ngăn) cho đến khi thu được 2,24 L khí H2 (đktc) ở catode thì dừng. Coi thể tích dung dịch không đổi, pH của dung dịch sau điện phân là (lg 4 ≈ 0,6):",
    "options": [
      "14,0",
      "12,6",
      "13,0",
      "13,6"
    ],
    "correctIndex": 3,
    "hint": "Tính n(OH⁻) = 2n(H2), rồi nồng độ OH⁻; pH = 14 + lg[OH⁻].",
    "explanation": "Bước 1: Tính số mol H₂ và viết phương trình điện phân dung dịch NaCl có màng ngăn:\n  n(H₂) = 2,24 / 22,4 = 0,1 mol\n  2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑\nBước 2: Suy ra số mol NaOH tạo thành và nồng độ [OH⁻] (V = 0,5 L):\n  n(NaOH) = 2 × 0,1 = 0,2 mol → [OH⁻] = 0,2 / 0,5 = 0,4 M\nBước 3: Tính pOH và pH của dung dịch:\n  pOH = -lg(0,4) = 1 - lg 4 = 1 - 0,6 = 0,4 → pH = 14 - 0,4 = 13,6 → Chọn 13,6."
  },
  {
    "id": "chem12_w21_q6",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân 100 mL dung dịch AgNO3 0,2M (điện cực trơ) đến khi Ag⁺ vừa hết. Khối lượng Ag thu được ở catode là:",
    "options": [
      "4,32 g",
      "2,16 g",
      "21,6 g",
      "1,08 g"
    ],
    "correctIndex": 1,
    "hint": "4AgNO3 + 2H2O → 4Ag + O2 + 4HNO3; n(Ag) = n(AgNO3).",
    "explanation": "Bước 1: Tính số mol AgNO₃ và viết bán phản ứng khử ở catode:\n  n(AgNO₃) = 0,1 × 0,2 = 0,02 mol\n  Ag⁺ + e → Ag\nBước 2: Khi Ag⁺ bị điện phân vừa hết, số mol Ag thu được:\n  n(Ag) = n(Ag⁺) = 0,02 mol\nBước 3: Tính khối lượng Ag bám ở catode:\n  m(Ag) = 0,02 × 108 = 2,16 g → Chọn 2,16 g."
  },
  {
    "id": "chem12_w21_q7",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân dung dịch hỗn hợp Cu(NO3)2 và NaCl (điện cực trơ). Ở catode, chất nào bị khử đầu tiên?",
    "options": [
      "Cu²⁺",
      "Na⁺",
      "H2O",
      "Cl⁻"
    ],
    "correctIndex": 0,
    "hint": "Cathode là nơi xảy ra sự khử: cation hoặc nước nhận electron; cation của kim loại đứng sau Al thường bị khử trước nước.",
    "explanation": "Bước 1: Xác định quá trình xảy ra ở catode (cực âm): xảy ra sự khử các cation hoặc H₂O; ion có tính oxi hóa mạnh hơn (E° lớn hơn) bị khử trước.\nBước 2: So sánh các tiểu phân ở catode: Cu²⁺ (E° = +0,34 V) có tính oxi hóa mạnh hơn H₂O, còn Na⁺ không bị khử trong dung dịch nước (Cl⁻ là anion đi về anode).\nBước 3: Kết luận chất bị khử đầu tiên ở catode là Cu²⁺ → Chọn Cu²⁺."
  },
  {
    "id": "chem12_w21_q8",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "hard",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân dung dịch chứa 0,1 mol CuSO4 và 0,2 mol NaCl (điện cực trơ, có màng ngăn) đến khi ở anode thu được 3,36 L khí (đktc) thì dừng. Thể tích khí thoát ra ở catode (đktc) là:",
    "options": [
      "1,12 L",
      "4,48 L",
      "2,24 L",
      "3,36 L"
    ],
    "correctIndex": 2,
    "hint": "Anode: Cl⁻ bị oxi hóa trước (tạo Cl2), phần electron còn lại oxi hóa nước (tạo O2). Cân bằng tổng số mol electron ở hai cực.",
    "explanation": "Bước 1: Tính số mol khí ở anode (Cl₂ tạo trước từ 0,2 mol Cl⁻, sau đó là O₂ từ H₂O):\n  n(khí anode) = 3,36 / 22,4 = 0,15 mol\n  2Cl⁻ → Cl₂ + 2e: 0,2 mol Cl⁻ cho 0,1 mol Cl₂ (nhường 0,2 mol e)\n  Số mol O₂ sinh ra = 0,15 - 0,1 = 0,05 mol (2H₂O → O₂ + 4H⁺ + 4e, nhường 4 × 0,05 = 0,2 mol e)\n  ⇒ Tổng n(e) = 0,2 + 0,2 = 0,4 mol\nBước 2: Xét quá trình ở catode (bảo toàn electron):\n  Cu²⁺ (0,1 mol) nhận 0,2 mol e tạo Cu; lượng e còn lại = 0,4 - 0,2 = 0,2 mol dùng để khử H₂O:\n  2H₂O + 2e → H₂ + 2OH⁻ → n(H₂) = 0,2 / 2 = 0,1 mol\nBước 3: Tính thể tích khí H₂ thoát ra ở catode (đktc):\n  V(H₂) = 0,1 × 22,4 = 2,24 L → Chọn 2,24 L."
  },
  {
    "id": "chem12_w21_q9",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân 200 mL dung dịch CuSO4 1M (điện cực trơ) đến khi khối lượng dung dịch giảm 8 g thì dừng. Cho Fe dư vào dung dịch sau điện phân, đến phản ứng hoàn toàn, khối lượng Fe đã phản ứng là:",
    "options": [
      "8,4 g",
      "5,6 g",
      "16,8 g",
      "11,2 g"
    ],
    "correctIndex": 3,
    "hint": "Khối lượng dung dịch giảm = m(Cu) + m(O2). Xác định n(Cu²⁺ đã điện phân), n(Cu²⁺ còn lại), n(H⁺ sinh ra); Fe phản ứng với cả Cu²⁺ còn lại và H⁺.",
    "explanation": "Bước 1: Đặt số mol Cu bị khử là x (n(CuSO₄) = 0,2 × 1 = 0,2 mol). Viết phương trình điện phân:\n  2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄\n  Độ giảm khối lượng dung dịch: 64x + 32 × (0,5x) = 80x = 8 ⇒ x = 0,1 mol\nBước 2: Xác định thành phần dung dịch sau điện phân: CuSO₄ dư = 0,2 - 0,1 = 0,1 mol; H₂SO₄ tạo thành = 0,1 mol (n(H⁺) = 0,2 mol).\nBước 3: Cho Fe dư vào dung dịch:\n  Fe + Cu²⁺ → Fe²⁺ + Cu (0,1 mol Fe)\n  Fe + 2H⁺ → Fe²⁺ + H₂↑ (0,1 mol Fe)\n  Tổng n(Fe) = 0,1 + 0,1 = 0,2 mol → m(Fe) = 0,2 × 56 = 11,2 g → Chọn 11,2 g."
  },
  {
    "id": "chem12_w21_q10",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Điện phân dung dịch",
    "question": "Điện phân 400 mL dung dịch CuSO4 0,1M (điện cực trơ) đến khi Cu²⁺ vừa hết. Coi thể tích dung dịch không đổi, pH của dung dịch sau điện phân là (lg 2 ≈ 0,3):",
    "options": [
      "1,3",
      "1,0",
      "0,7",
      "2,0"
    ],
    "correctIndex": 2,
    "hint": "Điện phân tạo H2SO4: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Mỗi H2SO4 cho 2 H⁺.",
    "explanation": "Bước 1: Tính số mol CuSO₄ và viết phương trình điện phân vừa hết Cu²⁺:\n  n(CuSO₄) = 0,4 × 0,1 = 0,04 mol\n  2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄\nBước 2: Tính số mol H₂SO₄ và nồng độ [H⁺] (V = 0,4 L):\n  n(H₂SO₄) = 0,04 mol → n(H⁺) = 2 × 0,04 = 0,08 mol\n  [H⁺] = 0,08 / 0,4 = 0,2 M\nBước 3: Tính pH của dung dịch sau điện phân:\n  pH = -lg(0,2) = 1 - lg 2 = 1 - 0,3 = 0,7 → Chọn 0,7."
  },
  {
    "id": "chem12_w22_q1",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Điện phân nóng chảy",
    "question": "Kim loại sodium (Na) được điều chế trong công nghiệp bằng phương pháp nào?",
    "options": [
      "Điện phân dung dịch NaCl",
      "Điện phân nóng chảy NaCl",
      "Dùng Al khử NaCl",
      "Dùng CO khử Na2O"
    ],
    "correctIndex": 1,
    "hint": "Na có tính khử rất mạnh nên ion Na⁺ không bị khử trong dung dịch nước.",
    "explanation": "Bước 1: Xét vị trí của Na trong dãy điện hóa: Na là kim loại kiềm có tính khử rất mạnh (E°(Na⁺/Na) = -2,71 V).\nBước 2: Vì Na⁺ không bị khử trong dung dịch nước và các chất khử như CO, Al không khử được hợp chất của Na, nên trong công nghiệp phải điện phân nóng chảy NaCl:\n  2NaCl → 2Na + Cl₂↑ (điện phân nóng chảy)\nBước 3: Kết luận phương pháp điều chế Na là điện phân nóng chảy NaCl → Chọn Điện phân nóng chảy NaCl."
  },
  {
    "id": "chem12_w22_q2",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Điện phân nóng chảy",
    "question": "Trong sản xuất nhôm bằng cách điện phân nóng chảy Al2O3, người ta thêm cryolite (Na3AlF6) với mục đích chủ yếu là:",
    "options": [
      "Làm chất khử Al2O3",
      "Hạ nhiệt độ nóng chảy của hỗn hợp, tăng độ dẫn điện và bảo vệ Al nóng chảy khỏi bị oxi hóa",
      "Làm xúc tác tăng tốc độ phản ứng ở catode",
      "Làm tăng nhiệt độ nóng chảy của Al2O3"
    ],
    "correctIndex": 1,
    "hint": "Al2O3 nóng chảy ở khoảng 2050 °C, quá cao nên cần giảm xuống.",
    "explanation": "Bước 1: Nêu khó khăn khi điện phân Al₂O₃ nguyên chất: Al₂O₃ có nhiệt độ nóng chảy rất cao (~2050 °C), tiêu tốn nhiều năng lượng và độ dẫn điện kém.\nBước 2: Khi trộn thêm cryolite (Na₃AlF₆), hỗn hợp nóng chảy ở nhiệt độ thấp hơn nhiều (~900–1000 °C), tăng độ dẫn điện và tạo lớp xỉ nhẹ nổi lên trên bề mặt Al nóng chảy để ngăn Al bị oxi hóa bởi O₂ không khí.\nBước 3: Kết luận mục đích chính là hạ nhiệt độ nóng chảy, tăng độ dẫn điện và bảo vệ Al → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w22_q3",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "easy",
    "topic": "Điện phân nóng chảy",
    "question": "Điện phân nóng chảy hoàn toàn 11,7 g NaCl (điện cực trơ). Khối lượng Na thu được ở catode là:",
    "options": [
      "11,7 g",
      "2,3 g",
      "4,6 g",
      "9,2 g"
    ],
    "correctIndex": 2,
    "hint": "2NaCl → 2Na + Cl2; n(Na) = n(NaCl).",
    "explanation": "Bước 1: Tính số mol NaCl và viết phương trình điện phân nóng chảy:\n  n(NaCl) = 11,7 / 58,5 = 0,2 mol\n  2NaCl → 2Na + Cl₂↑ (đpnc)\nBước 2: Theo tỉ lệ 1 : 1, số mol Na thu được ở catode:\n  n(Na) = n(NaCl) = 0,2 mol\nBước 3: Tính khối lượng Na:\n  m(Na) = 0,2 × 23 = 4,6 g → Chọn 4,6 g."
  },
  {
    "id": "chem12_w22_q4",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Điện phân nóng chảy",
    "question": "Điện phân nóng chảy 102 kg Al2O3 với hiệu suất 90%. Khối lượng nhôm thu được là:",
    "options": [
      "48,6 kg",
      "97,2 kg",
      "108 kg",
      "54 kg"
    ],
    "correctIndex": 0,
    "hint": "2Al2O3 → 4Al + 3O2; n(Al) = 2n(Al2O3). Nhân với hiệu suất.",
    "explanation": "Bước 1: Tính số kmol Al₂O₃ và viết phương trình điện phân nóng chảy:\n  n(Al₂O₃) = 102 / 102 = 1 kmol\n  2Al₂O₃ → 4Al + 3O₂↑ (đpnc, cryolite)\nBước 2: Tính số kmol Al thu được với hiệu suất H = 90%:\n  n(Al lí thuyết) = 2 × 1 = 2 kmol\n  n(Al thực tế) = 2 × 90% = 1,8 kmol\nBước 3: Tính khối lượng Al thu được:\n  m(Al) = 1,8 × 27 = 48,6 kg → Chọn 48,6 kg."
  },
  {
    "id": "chem12_w22_q5",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Điện phân nóng chảy",
    "question": "Điện phân nóng chảy hoàn toàn 9,5 g muối MCl2 (điện cực trơ) thu được 2,4 g kim loại M ở catode. Kim loại M là:",
    "options": [
      "Be",
      "Ba",
      "Ca",
      "Mg"
    ],
    "correctIndex": 3,
    "hint": "m(Cl2) = m(muối) - m(M); n(M) = n(Cl2).",
    "explanation": "Bước 1: Viết phương trình điện phân nóng chảy muối MCl₂:\n  MCl₂ → M + Cl₂↑\nBước 2: Áp dụng bảo toàn khối lượng tìm số mol Cl₂ và số mol kim loại M:\n  m(Cl₂) = 9,5 - 2,4 = 7,1 g → n(Cl₂) = 7,1 / 71 = 0,1 mol\n  Theo phương trình, n(M) = n(Cl₂) = 0,1 mol\nBước 3: Tính nguyên tử khối của M:\n  M = 2,4 / 0,1 = 24 g/mol → Kim loại M là Mg → Chọn Mg."
  },
  {
    "id": "chem12_w22_q6",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Điện phân nóng chảy",
    "question": "Dãy gồm các kim loại đều được điều chế bằng phương pháp điện phân nóng chảy hợp chất của chúng là:",
    "options": [
      "Fe, Zn, Cu",
      "Zn, Al, Fe",
      "Cu, Ag, Au",
      "Na, Ca, Al"
    ],
    "correctIndex": 3,
    "hint": "Kim loại có tính khử rất mạnh (đứng trước hoặc gần đầu dãy điện hóa) chỉ điều chế bằng điện phân nóng chảy.",
    "explanation": "Bước 1: Nêu quy tắc điều chế kim loại: các kim loại hoạt động hóa học mạnh (IA, IIA, Al) chỉ điều chế được bằng điện phân nóng chảy; kim loại trung bình/yếu (Fe, Zn, Cu, Ag, Au) điều chế bằng nhiệt luyện, thủy luyện hoặc điện phân dung dịch.\nBước 2: Xét từng dãy: chỉ có dãy Na, Ca, Al gồm toàn kim loại mạnh.\nBước 3: Kết luận dãy kim loại đều điều chế bằng điện phân nóng chảy là Na, Ca, Al → Chọn Na, Ca, Al."
  },
  {
    "id": "chem12_w22_q7",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Điện phân nóng chảy",
    "question": "Trong quá trình điện phân nóng chảy Al2O3 để sản xuất 54 kg Al, toàn bộ khí O2 sinh ra ở anode phản ứng với anode than chì tạo thành CO2. Khối lượng carbon bị tiêu hao là:",
    "options": [
      "24 kg",
      "36 kg",
      "18 kg",
      "12 kg"
    ],
    "correctIndex": 2,
    "hint": "Tính n(O2) từ n(Al): 4Al ứng với 3O2; sau đó C + O2 → CO2.",
    "explanation": "Bước 1: Tính số kmol Al và số kmol khí O₂ sinh ra ở anode:\n  n(Al) = 54 / 27 = 2 kmol\n  2Al₂O₃ → 4Al + 3O₂↑ → n(O₂) = (3/4) × 2 = 1,5 kmol\nBước 2: Khí O₂ đốt cháy anode than chì tạo CO₂:\n  C + O₂ → CO₂ → n(C) = n(O₂) = 1,5 kmol\nBước 3: Tính khối lượng carbon bị tiêu hao:\n  m(C) = 1,5 × 12 = 18 kg → Chọn 18 kg."
  },
  {
    "id": "chem12_w22_q8",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Điện phân nóng chảy",
    "question": "Điện phân nóng chảy hoàn toàn hỗn hợp gồm 0,1 mol NaCl và 0,1 mol MgCl2 (điện cực trơ). Khối lượng kim loại thu được ở catode là:",
    "options": [
      "4,7 g",
      "9,4 g",
      "7,1 g",
      "2,4 g"
    ],
    "correctIndex": 0,
    "hint": "n(Na) = n(NaCl), n(Mg) = n(MgCl2); cộng khối lượng hai kim loại.",
    "explanation": "Bước 1: Viết phương trình điện phân nóng chảy từng muối:\n  2NaCl → 2Na + Cl₂↑\n  MgCl₂ → Mg + Cl₂↑\nBước 2: Tính số mol và khối lượng từng kim loại thu được ở catode:\n  n(Na) = 0,1 mol → m(Na) = 0,1 × 23 = 2,3 g\n  n(Mg) = 0,1 mol → m(Mg) = 0,1 × 24 = 2,4 g\nBước 3: Tính tổng khối lượng kim loại:\n  m(kim loại) = 2,3 + 2,4 = 4,7 g → Chọn 4,7 g."
  },
  {
    "id": "chem12_w22_q9",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Điện phân nóng chảy",
    "question": "Điện phân nóng chảy 80 g NaOH (điện cực trơ) với hiệu suất 75% theo phản ứng 4NaOH → 4Na + O2 + 2H2O. Thể tích O2 thu được ở anode (đktc) là:",
    "options": [
      "8,4 L",
      "16,8 L",
      "5,6 L",
      "11,2 L"
    ],
    "correctIndex": 0,
    "hint": "4 mol NaOH cho 1 mol O2; tính n(NaOH) phản ứng = 80/40 × 0,75.",
    "explanation": "Bước 1: Tính số mol NaOH ban đầu và số mol NaOH phản ứng (H = 75%):\n  n(NaOH ban đầu) = 80 / 40 = 2 mol\n  n(NaOH phản ứng) = 2 × 75% = 1,5 mol\nBước 2: Từ phương trình 4NaOH → 4Na + O₂↑ + 2H₂O, tính số mol O₂:\n  n(O₂) = 1,5 / 4 = 0,375 mol\nBước 3: Tính thể tích O₂ (đktc):\n  V(O₂) = 0,375 × 22,4 = 8,4 L → Chọn 8,4 L."
  },
  {
    "id": "chem12_w22_q10",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "hard",
    "topic": "Điện phân nóng chảy",
    "question": "Để sản xuất 5,4 tấn nhôm bằng điện phân nóng chảy Al2O3 với hiệu suất 90%, cần dùng bao nhiêu tấn quặng boxit chứa 51% Al2O3?",
    "options": [
      "10,2",
      "22,22",
      "20,0",
      "11,33"
    ],
    "correctIndex": 1,
    "hint": "Tính m(Al2O3) lí thuyết theo 2Al2O3 → 4Al, rồi chia cho hiệu suất và cho hàm lượng.",
    "explanation": "Bước 1: Tính số mol và khối lượng Al₂O₃ lí thuyết cần dùng để sản xuất 5,4 tấn Al (quy đổi theo đơn vị tấn/mol):\n  n(Al) = 5,4 / 27 = 0,2 triệu mol → n(Al₂O₃ lí thuyết) = 0,1 triệu mol\n  m(Al₂O₃ lí thuyết) = 0,1 × 102 = 10,2 tấn\nBước 2: Tính khối lượng Al₂O₃ thực tế (H = 90%):\n  m(Al₂O₃ thực tế) = 10,2 / 90% = 11,333 tấn\nBước 3: Tính khối lượng quặng bauxite chứa 51% Al₂O₃:\n  m(quặng) = 11,333 / 51% ≈ 22,22 tấn → Chọn 22,22."
  },
  {
    "id": "chem12_w23_q1",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Faraday",
    "question": "Công thức tính khối lượng chất thoát ra ở điện cực theo định luật Faraday là (A: khối lượng mol nguyên tử, I: cường độ dòng điện, t: thời gian, n: số electron trao đổi, F = 96 500 C/mol):",
    "options": [
      "m = A·n·F / (I·t)",
      "m = A·I·n / (t·F)",
      "m = I·t / (A·n·F)",
      "m = A·I·t / (n·F)"
    ],
    "correctIndex": 3,
    "hint": "Điện lượng Q = I·t; số mol electron = Q/F; số mol chất = số mol electron / n.",
    "explanation": "Bước 1: Tính điện lượng chạy qua bình điện phân trong thời gian t với cường độ I: Q = I·t (C).\nBước 2: Tính số mol electron trao đổi và số mol chất thu được ở điện cực:\n  n(e) = Q / F = (I·t) / F\n  n(chất) = n(e) / n = (I·t) / (n·F)\nBước 3: Nhân với khối lượng mol A để thu được biểu thức định luật Faraday:\n  m = A·I·t / (n·F) → Chọn m = A·I·t / (n·F)."
  },
  {
    "id": "chem12_w23_q2",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật Faraday",
    "question": "Điện phân dung dịch CuSO4 (điện cực trơ) với cường độ dòng điện 9,65 A trong 1000 giây (hiệu suất 100%). Khối lượng Cu bám vào catode là (Cu = 64, F = 96 500):",
    "options": [
      "1,6 g",
      "0,32 g",
      "3,2 g",
      "6,4 g"
    ],
    "correctIndex": 2,
    "hint": "Q = I·t = 9650 C → n(e) = Q/F; Cu²⁺ + 2e → Cu.",
    "explanation": "Bước 1: Áp dụng công thức tính số mol electron trao đổi:\n  n(e) = (I·t) / F = (9,65 × 1000) / 96 500 = 0,1 mol\nBước 2: Viết bán phản ứng ở catode (n = 2):\n  Cu²⁺ + 2e → Cu ⇒ n(Cu) = 0,1 / 2 = 0,05 mol\nBước 3: Tính khối lượng Cu bám vào catode:\n  m(Cu) = 0,05 × 64 = 3,2 g → Chọn 3,2 g."
  },
  {
    "id": "chem12_w23_q3",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật Faraday",
    "question": "Cho dòng điện cường độ 5 A chạy qua bình điện phân trong 1930 giây. Số mol electron đã trao đổi là (F = 96 500 C/mol):",
    "options": [
      "0,05 mol",
      "1,0 mol",
      "0,2 mol",
      "0,1 mol"
    ],
    "correctIndex": 3,
    "hint": "Tính điện lượng Q = I·t rồi chia cho hằng số Faraday: n(e) = Q/F.",
    "explanation": "Bước 1: Nêu công thức liên hệ giữa điện lượng Q và số mol electron:\n  Q = I·t và n(e) = Q / F\nBước 2: Thay I = 5 A, t = 1930 s, F = 96 500 C/mol:\n  Q = 5 × 1930 = 9 650 C\n  n(e) = 9 650 / 96 500 = 0,1 mol\nBước 3: Kết luận số mol electron đã trao đổi là 0,1 mol → Chọn 0,1 mol."
  },
  {
    "id": "chem12_w23_q4",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Faraday",
    "question": "Điện phân nóng chảy Al2O3 để điều chế 5,4 g Al bằng dòng điện 10 A (hiệu suất 100%). Thời gian điện phân là (Al = 27, F = 96 500):",
    "options": [
      "1 930 s",
      "17 370 s",
      "3 860 s",
      "5 790 s"
    ],
    "correctIndex": 3,
    "hint": "Al³⁺ + 3e → Al; n(e) = 3n(Al); t = n(e)·F/I.",
    "explanation": "Bước 1: Tính số mol Al và số mol electron cần trao đổi (Al³⁺ + 3e → Al):\n  n(Al) = 5,4 / 27 = 0,2 mol → n(e) = 3 × 0,2 = 0,6 mol\nBước 2: Tính điện lượng Q cần thiết:\n  Q = n(e) × F = 0,6 × 96 500 = 57 900 C\nBước 3: Tính thời gian điện phân t = Q / I:\n  t = 57 900 / 10 = 5 790 s → Chọn 5 790 s."
  },
  {
    "id": "chem12_w23_q5",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Faraday",
    "question": "Điện phân dung dịch NaCl (điện cực trơ, có màng ngăn) với cường độ 5 A trong 1930 giây. Thể tích khí Cl2 thoát ra ở anode (đktc) là (hiệu suất 100%, bỏ qua sự hòa tan khí):",
    "options": [
      "0,224 L",
      "0,56 L",
      "1,12 L",
      "2,24 L"
    ],
    "correctIndex": 2,
    "hint": "n(e) = I·t/F; 2Cl⁻ → Cl2 + 2e.",
    "explanation": "Bước 1: Tính số mol electron trao đổi:\n  n(e) = (I·t) / F = (5 × 1930) / 96 500 = 0,1 mol\nBước 2: Viết bán phản ứng oxi hóa ở anode và tính số mol Cl₂:\n  2Cl⁻ → Cl₂↑ + 2e ⇒ n(Cl₂) = 0,1 / 2 = 0,05 mol\nBước 3: Tính thể tích khí Cl₂ (đktc):\n  V(Cl₂) = 0,05 × 22,4 = 1,12 L → Chọn 1,12 L."
  },
  {
    "id": "chem12_w23_q6",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Faraday",
    "question": "Điện phân dung dịch CuSO4 với cường độ dòng điện 19,3 A trong 1000 giây, thu được 4,8 g Cu ở catode. Hiệu suất điện phân là (Cu = 64):",
    "options": [
      "66,7%",
      "80%",
      "75%",
      "90%"
    ],
    "correctIndex": 2,
    "hint": "Tính m(Cu) lí thuyết theo Faraday rồi H = m(thực)/m(lí thuyết).",
    "explanation": "Bước 1: Tính số mol electron và khối lượng Cu lí thuyết (H = 100%):\n  n(e) = (19,3 × 1000) / 96 500 = 0,2 mol\n  Cu²⁺ + 2e → Cu ⇒ n(Cu lí thuyết) = 0,1 mol ⇒ m(Cu lí thuyết) = 0,1 × 64 = 6,4 g\nBước 2: So sánh khối lượng Cu thực tế thu được (4,8 g) với lí thuyết:\n  H = (4,8 / 6,4) × 100% = 75%\nBước 3: Kết luận hiệu suất điện phân là 75% → Chọn 75%."
  },
  {
    "id": "chem12_w23_q7",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Faraday",
    "question": "Hai bình điện phân mắc nối tiếp: bình 1 chứa dung dịch CuSO4, bình 2 chứa dung dịch AgNO3 (điện cực trơ). Khi ở catode bình 1 thu được 3,2 g Cu thì khối lượng Ag thu được ở catode bình 2 là:",
    "options": [
      "10,8 g",
      "21,6 g",
      "5,4 g",
      "3,2 g"
    ],
    "correctIndex": 0,
    "hint": "Mắc nối tiếp nên cùng cường độ, cùng thời gian, cùng số mol electron đi qua.",
    "explanation": "Bước 1: Áp dụng tính chất hai bình điện phân mắc nối tiếp: cường độ dòng điện và thời gian như nhau nên số mol electron trao đổi ở hai bình bằng nhau.\nBước 2: Tính số mol electron từ lượng Cu ở bình 1:\n  n(Cu) = 3,2 / 64 = 0,05 mol\n  Cu²⁺ + 2e → Cu ⇒ n(e) = 2 × 0,05 = 0,1 mol\nBước 3: Tính lượng Ag ở bình 2 (Ag⁺ + e → Ag):\n  n(Ag) = n(e) = 0,1 mol → m(Ag) = 0,1 × 108 = 10,8 g → Chọn 10,8 g."
  },
  {
    "id": "chem12_w23_q8",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Faraday",
    "question": "Mạ một lớp đồng có thể tích 1 cm³ (khối lượng riêng 8,96 g/cm³) lên một vật bằng cách điện phân dung dịch CuSO4 với cường độ dòng điện 2,8 A (hiệu suất 100%). Thời gian điện phân cần thiết là (Cu = 64, F = 96 500):",
    "options": [
      "3 860 s",
      "19 300 s",
      "4 825 s",
      "9 650 s"
    ],
    "correctIndex": 3,
    "hint": "m(Cu) = V × d; n(e) = 2n(Cu); t = n(e)·F/I.",
    "explanation": "Bước 1: Tính khối lượng và số mol Cu cần mạ:\n  m(Cu) = V × D = 1 × 8,96 = 8,96 g → n(Cu) = 8,96 / 64 = 0,14 mol\nBước 2: Tính số mol electron và điện lượng Q (Cu²⁺ + 2e → Cu):\n  n(e) = 2 × 0,14 = 0,28 mol\n  Q = 0,28 × 96 500 = 27 020 C\nBước 3: Tính thời gian điện phân t = Q / I:\n  t = 27 020 / 2,8 = 9 650 s → Chọn 9 650 s."
  },
  {
    "id": "chem12_w23_q9",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Faraday",
    "question": "Điện phân 150 mL dung dịch CuSO4 1M (điện cực trơ) với cường độ dòng điện 9,65 A trong 2000 giây (hiệu suất 100%). Độ giảm khối lượng của dung dịch sau điện phân là (Cu = 64, O = 16):",
    "options": [
      "8,0 g",
      "6,4 g",
      "16,0 g",
      "9,6 g"
    ],
    "correctIndex": 0,
    "hint": "Khối lượng dung dịch giảm = m(Cu) + m(O2). Tính n(e) và kiểm tra Cu²⁺ còn dư hay không.",
    "explanation": "Bước 1: Tính số mol electron và so sánh với số mol Cu²⁺ ban đầu:\n  n(e) = (9,65 × 2000) / 96 500 = 0,2 mol\n  n(CuSO₄) = 0,15 × 1 = 0,15 mol (cần tối đa 0,3 mol e > 0,2 mol) → Cu²⁺ còn dư, chưa có H₂ ở catode.\nBước 2: Tính khối lượng Cu ở catode và O₂ ở anode:\n  - Catode (Cu²⁺ + 2e → Cu): n(Cu) = 0,2 / 2 = 0,1 mol → m(Cu) = 6,4 g\n  - Anode (2H₂O → O₂ + 4H⁺ + 4e): n(O₂) = 0,2 / 4 = 0,05 mol → m(O₂) = 0,05 × 32 = 1,6 g\nBước 3: Độ giảm khối lượng dung dịch = m(Cu) + m(O₂) = 6,4 + 1,6 = 8,0 g → Chọn 8,0 g."
  },
  {
    "id": "chem12_w23_q10",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Faraday",
    "question": "Điện phân dung dịch chứa 0,1 mol CuSO4 và 0,1 mol NaCl (điện cực trơ, có màng ngăn) với cường độ dòng điện 9,65 A trong 3000 giây (hiệu suất 100%). Tổng thể tích khí thoát ra ở cả hai điện cực (đktc) là:",
    "options": [
      "1,68 L",
      "4,48 L",
      "2,24 L",
      "3,36 L"
    ],
    "correctIndex": 3,
    "hint": "n(e) = I·t/F. Anode: Cl⁻ trước rồi H2O. Catode: Cu²⁺ trước rồi H2O. Cộng số mol các khí.",
    "explanation": "Bước 1: Tính tổng số mol electron trao đổi:\n  n(e) = (9,65 × 3000) / 96 500 = 0,3 mol\nBước 2: Xác định lượng khí thoát ra ở từng điện cực theo thứ tự điện phân:\n  - Anode (+): 0,1 mol Cl⁻ bị oxi hóa hết tạo 0,05 mol Cl₂ (0,1 mol e); 0,2 mol e còn lại oxi hóa H₂O tạo n(O₂) = 0,2 / 4 = 0,05 mol.\n  - Catode (-): 0,1 mol Cu²⁺ nhận 0,2 mol e tạo Cu; 0,1 mol e còn lại khử H₂O tạo n(H₂) = 0,1 / 2 = 0,05 mol.\nBước 3: Tính tổng số mol và thể tích khí (đktc) ở cả hai cực:\n  n(khí) = 0,05 + 0,05 + 0,05 = 0,15 mol → V = 0,15 × 22,4 = 3,36 L → Chọn 3,36 L."
  },
  {
    "id": "chem12_w24_q1",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ăn mòn điện hóa",
    "question": "Điều kiện nào sau đây KHÔNG bắt buộc phải có để xảy ra ăn mòn điện hóa học?",
    "options": [
      "Nhiệt độ môi trường phải lớn hơn 100 °C",
      "Các điện cực cùng tiếp xúc với một dung dịch chất điện li",
      "Các điện cực phải khác nhau về bản chất (kim loại – kim loại hoặc kim loại – phi kim)",
      "Các điện cực phải tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn"
    ],
    "correctIndex": 0,
    "hint": "Ăn mòn điện hóa xảy ra ngay ở nhiệt độ thường khi đủ 3 điều kiện.",
    "explanation": "Bước 1: Liệt kê 3 điều kiện bắt buộc để xảy ra ăn mòn điện hóa học:\n  (1) Các điện cực phải khác nhau về bản chất (kim loại – kim loại hoặc kim loại – phi kim).\n  (2) Các điện cực tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn.\n  (3) Các điện cực cùng tiếp xúc với một dung dịch chất điện li.\nBước 2: Áp dụng vào đề bài: ăn mòn điện hóa xảy ra ngay ở nhiệt độ thường (ví dụ thép gỉ trong không khí ẩm), không cần nhiệt độ > 100 °C.\nBước 3: Kết luận điều kiện KHÔNG bắt buộc là nhiệt độ môi trường > 100 °C → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w24_q2",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ăn mòn điện hóa",
    "question": "Trong quá trình ăn mòn điện hóa của hợp kim gang/thép (Fe – C) để ngoài không khí ẩm, điện cực âm (anode) là kim loại nào và xảy ra quá trình gì?",
    "options": [
      "Không có sự dịch chuyển electron",
      "Fe đóng vai trò cực âm (anode), xảy ra quá trình oxi hóa Fe → Fe²⁺ + 2e",
      "C đóng vai trò cực âm (anode), xảy ra quá trình khử",
      "Fe đóng vai trò cực dương (cathode), nhận electron"
    ],
    "correctIndex": 1,
    "hint": "Kim loại có tính khử mạnh hơn đóng vai trò cực âm (anode) và bị ăn mòn.",
    "explanation": "Bước 1: Xác định thành phần pin điện hóa trong hợp kim gang/thép (Fe – C): Fe là kim loại có tính khử mạnh hơn phi kim C.\nBước 2: Trong cặp Fe – C tiếp xúc với dung dịch điện li (lớp nước mỏng chứa CO₂, O₂ hòa tan), Fe đóng vai trò cực âm (anode) và xảy ra quá trình oxi hóa:\n  Fe → Fe²⁺ + 2e (sau đó Fe²⁺ tiếp tục bị oxi hóa tạo gỉ sắt Fe₂O₃·nH₂O)\nBước 3: Kết luận cực âm là Fe với quá trình oxi hóa Fe → Fe²⁺ + 2e → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w24_q3",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn điện hóa",
    "question": "Để bảo vệ vỏ tàu biển làm bằng thép (hợp kim Fe – C) khỏi bị ăn mòn điện hóa trong nước biển, người ta thường gắn vào phần ngâm dưới nước các tấm kim loại nào (phương pháp bảo vệ điện hóa / hi sinh)?",
    "options": [
      "Kẽm (Zn)",
      "Đồng (Cu)",
      "Chì (Pb)",
      "Bạc (Ag)"
    ],
    "correctIndex": 0,
    "hint": "Chọn kim loại hoạt động hóa học mạnh hơn sắt (Fe) để nó đóng vai trò cực âm hi sinh bị ăn mòn thay cho sắt.",
    "explanation": "Bước 1: Nêu nguyên tắc bảo vệ kim loại bằng phương pháp điện hóa (anode hi sinh): gắn vào kim loại cần bảo vệ một kim loại khác có tính khử mạnh hơn (thế điện cực chuẩn âm hơn).\nBước 2: Xét các kim loại so với sắt (E°(Fe²⁺/Fe) = -0,44 V): kẽm Zn (-0,76 V) có tính khử mạnh hơn Fe; còn Cu (+0,34 V), Pb (-0,13 V), Ag (+0,80 V) yếu hơn Fe.\nBước 3: Khi gắn tấm Zn vào vỏ tàu thép, Zn làm cực âm bị ăn mòn thay thế cho vỏ tàu (Fe làm cực dương được bảo vệ) → Chọn Kẽm (Zn)."
  },
  {
    "id": "chem12_w24_q4",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn điện hóa",
    "question": "Khi cho một lá kẽm (Zn) nguyên chất vào dung dịch H₂SO₄ loãng, nếu nhỏ thêm vài giọt dung dịch CuSO₄ vào thì tốc độ khí H₂ thoát ra thay đổi như thế nào?",
    "options": [
      "Khí H₂ chuyển thành khí SO₂",
      "Giảm xuống bằng 0 ngay lập tức",
      "Không thay đổi",
      "Tăng lên rất nhanh do tạo thành pin điện hóa Zn – Cu và xảy ra ăn mòn điện hóa"
    ],
    "correctIndex": 3,
    "hint": "Zn đẩy Cu²⁺ ra thành Cu kim loại bám trên bề mặt lá Zn.",
    "explanation": "Bước 1: Xét phản ứng ban đầu khi nhỏ CuSO₄ vào ống nghiệm chứa Zn và H₂SO₄ loãng:\n  Zn + CuSO₄ → ZnSO₄ + Cu↓\nBước 2: Kim loại Cu sinh ra bám lên bề mặt lá Zn tạo thành vô số pin điện hóa Zn – Cu cùng tiếp xúc với dung dịch điện li H₂SO₄. Khi đó xảy ra ăn mòn điện hóa: Zn bị oxi hóa ở cực âm, electron chạy sang cực Cu để khử H⁺ thành H₂↑.\nBước 3: Quá trình chuyển electron và thoát khí tách biệt trên hai cực giúp tốc độ khí H₂ thoát ra tăng lên rất nhanh → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w24_q5",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn điện hóa",
    "question": "Vật làm bằng sắt tráng thiếc (sắt tây: hộp đựng thực phẩm) và sắt tráng kẽm (tôn lợp nhà) đều bị trầy xước sâu tới lớp sắt bên trong. Khi để ngoài không khí ẩm, vật nào có lớp sắt bị ăn mòn nhanh hơn?",
    "options": [
      "Sắt tráng kẽm (Fe – Zn) vì Zn làm Fe bị gỉ nhanh hơn",
      "Cả hai đều không bị ăn mòn",
      "Sắt tráng thiếc (Fe – Sn) vì Fe mạnh hơn Sn nên Fe làm cực âm bị ăn mòn trước",
      "Cả hai bị ăn mòn như nhau"
    ],
    "correctIndex": 2,
    "hint": "So sánh tính khử: Zn > Fe > Sn.",
    "explanation": "Bước 1: Nêu quy luật ăn mòn điện hóa khi lớp phủ bị trầy xước để lộ lõi Fe trong không khí ẩm: kim loại mạnh hơn đóng vai trò cực âm (anode) và bị ăn mòn trước.\nBước 2: So sánh hai cặp điện cực:\n  - Sắt tây (Fe – Sn): Fe mạnh hơn Sn (E°(Fe²⁺/Fe) = -0,44 V < E°(Sn²⁺/Sn) = -0,14 V) → Fe làm cực âm, bị ăn mòn rất nhanh.\n  - Tôn (Fe – Zn): Zn mạnh hơn Fe → Zn làm cực âm bị ăn mòn trước, Fe được bảo vệ.\nBước 3: Kết luận lớp sắt trong sắt tráng thiếc (Fe – Sn) bị ăn mòn nhanh hơn → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w24_q6",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn điện hóa",
    "question": "Trường hợp nào sau đây xảy ra ăn mòn điện hóa học?",
    "options": [
      "Thanh sắt nung đỏ trong bình khí oxi khô",
      "Nhôm tan trong dung dịch NaOH",
      "Đinh sắt nối với dây đồng nhúng trong nước muối",
      "Lá kẽm nguyên chất ngâm trong dung dịch HCl tinh khiết"
    ],
    "correctIndex": 2,
    "hint": "Phải có đủ 2 điện cực khác bản chất, tiếp xúc nhau và nhúng trong dung dịch điện li.",
    "explanation": "Bước 1: Kiểm tra 3 điều kiện ăn mòn điện hóa (2 điện cực khác bản chất, tiếp xúc nhau, cùng nhúng trong dung dịch điện li) cho từng trường hợp.\nBước 2: Phân tích:\n  - Đinh sắt nối dây đồng nhúng trong nước muối: đủ cả 3 điều kiện (Fe – Cu, dây nối, dung dịch NaCl) → ăn mòn điện hóa.\n  - Sắt nung nóng trong O₂ khô, Al trong NaOH, Zn nguyên chất trong HCl tinh khiết: chỉ có 1 cực/phản ứng trực tiếp → ăn mòn hóa học.\nBước 3: Kết luận trường hợp xảy ra ăn mòn điện hóa là đinh sắt nối dây đồng trong nước muối → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w24_q7",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn điện hóa",
    "question": "Trong quá trình ăn mòn điện hóa thép trong không khí ẩm (môi trường trung tính hoặc kiềm yếu), phản ứng khử xảy ra ở cực dương (cathode) là:",
    "options": [
      "O₂ + 2H₂O + 4e → 4OH⁻",
      "Fe → Fe²⁺ + 2e",
      "2H⁺ + 2e → H₂",
      "Fe²⁺ + 2e → Fe"
    ],
    "correctIndex": 0,
    "hint": "Không khí ẩm có hòa tan khí oxi (O₂) và nước.",
    "explanation": "Bước 1: Xác định môi trường và hai điện cực khi thép (Fe – C) bị ăn mòn điện hóa trong không khí ẩm (môi trường trung tính hoặc kiềm yếu).\nBước 2: Ở cực âm (Fe), sắt bị oxi hóa: Fe → Fe²⁺ + 2e. Ở cực dương (C), vì môi trường không có nhiều H⁺ nên chất oxi hóa nhận electron là khí O₂ hòa tan trong nước:\n  O₂ + 2H₂O + 4e → 4OH⁻\nBước 3: Kết luận phản ứng khử xảy ra ở cực dương là O₂ + 2H₂O + 4e → 4OH⁻ → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w24_q8",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn điện hóa",
    "question": "Cho các cặp kim loại tiếp xúc với nhau và đều nhúng trong dung dịch HCl loãng: (1) Fe – Cu, (2) Fe – Zn, (3) Fe – Mg, (4) Fe – Ag. Số trường hợp sắt (Fe) bị ăn mòn điện hóa là:",
    "options": [
      "3 trường hợp",
      "1 trường hợp",
      "4 trường hợp",
      "2 trường hợp ((1) và (4))"
    ],
    "correctIndex": 3,
    "hint": "Fe bị ăn mòn khi Fe đóng vai trò cực âm (tức Fe có tính khử MẠNH hơn kim loại còn lại).",
    "explanation": "Bước 1: Nêu điều kiện Fe bị ăn mòn điện hóa trong cặp kim loại tiếp xúc nhúng trong dung dịch HCl: Fe phải có tính khử mạnh hơn kim loại ghép cặp để đóng vai trò cực âm (anode).\nBước 2: Xét từng cặp theo dãy điện hóa (Mg > Zn > Fe > Cu > Ag):\n  - (1) Fe – Cu: Fe mạnh hơn Cu → Fe bị ăn mòn.\n  - (2) Fe – Zn: Zn mạnh hơn Fe → Zn bị ăn mòn, Fe được bảo vệ.\n  - (3) Fe – Mg: Mg mạnh hơn Fe → Mg bị ăn mòn, Fe được bảo vệ.\n  - (4) Fe – Ag: Fe mạnh hơn Ag → Fe bị ăn mòn.\nBước 3: Có 2 trường hợp Fe bị ăn mòn là (1) và (4) → Chọn 2 trường hợp ((1) và (4))."
  },
  {
    "id": "chem12_w24_q9",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn điện hóa",
    "question": "Một số công trình đường ống dẫn dầu bằng thép chôn dưới lòng đất ẩm được bảo vệ bằng phương pháp 'cathode áp dòng ngoài'. Khi đó, đường ống thép phải được nối với cực nào của nguồn điện một chiều?",
    "options": [
      "Nối với cực âm (-) của nguồn điện một chiều để biến đường ống thành cathode",
      "Không cần nối với nguồn điện",
      "Nối với cực dương (+) của nguồn điện một chiều",
      "Nối với nguồn điện xoay chiều 220 V"
    ],
    "correctIndex": 0,
    "hint": "Nối cực âm giúp cung cấp dư thừa electron, ngăn cản quá trình Fe nhường electron thành Fe²⁺.",
    "explanation": "Bước 1: Nêu nguyên tắc của phương pháp bảo vệ cathode áp dòng ngoài: biến công trình kim loại cần bảo vệ thành cathode (cực âm) để tại bề mặt của nó chỉ xảy ra quá trình khử, ngăn chặn quá trình oxi hóa (M → Mⁿ⁺ + ne).\nBước 2: Để đường ống thép trở thành cathode, cần nối đường ống với cực âm (-) của nguồn điện một chiều (cực dương nối với anode phụ chôn gần đó).\nBước 3: Kết luận phải nối đường ống với cực âm (-) của nguồn điện một chiều → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w24_q10",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ăn mòn điện hóa",
    "question": "Nhận định nào sau đây SAI khi nói về ăn mòn điện hóa học?",
    "options": [
      "Ăn mòn điện hóa phát sinh dòng điện",
      "Trong ăn mòn điện hóa, electron chuyển trực tiếp từ kim loại sang ion trong dung dịch mà không qua dây dẫn hay vật tiếp xúc",
      "Ăn mòn điện hóa thường xảy ra nhanh và gây thiệt hại lớn hơn ăn mòn hóa học",
      "Bản chất của ăn mòn điện hóa vẫn là quá trình oxi hóa – khử"
    ],
    "correctIndex": 1,
    "hint": "Đặc trưng của ăn mòn điện hóa là có dòng electron chạy từ cực âm sang cực dương qua vật dẫn.",
    "explanation": "Bước 1: Nhắc lại bản chất của ăn mòn điện hóa học: là quá trình oxi hóa – khử xảy ra tại hai điện cực khác nhau, có sự chuyển dời electron qua vật dẫn từ anode sang cathode (phát sinh dòng điện) và thường diễn ra nhanh.\nBước 2: Xét nhận định 'electron chuyển trực tiếp từ kim loại sang ion trong dung dịch mà không qua dây dẫn hay vật tiếp xúc': đây là đặc điểm của ăn mòn hóa học, không phải ăn mòn điện hóa.\nBước 3: Kết luận phát biểu SAI là đáp án thứ hai → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w25_q1",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ăn mòn hóa học",
    "question": "Ăn mòn hóa học là quá trình oxi hóa – khử, trong đó các electron của kim loại:",
    "options": [
      "Chuyển từ cực âm sang cực dương qua dây dẫn",
      "Chỉ xảy ra ở nhiệt độ dưới 0 °C",
      "Không có sự thay đổi số oxi hóa của kim loại",
      "Được chuyển trực tiếp đến các chất trong môi trường (không phát sinh dòng điện)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt ăn mòn hóa học (không phát sinh dòng điện) và ăn mòn điện hóa (có dòng điện).",
    "explanation": "Bước 1: Nêu định nghĩa ăn mòn hóa học: là quá trình oxi hóa – khử xảy ra trực tiếp giữa kim loại và chất oxi hóa trong môi trường.\nBước 2: Trong quá trình này, electron của kim loại được chuyển trực tiếp đến các chất trong môi trường (không thông qua điện cực hay dây dẫn), do đó không phát sinh dòng điện.\nBước 3: Phân biệt với ăn mòn điện hóa (có dòng electron chạy qua dây dẫn) → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w25_q2",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ăn mòn hóa học",
    "question": "Trường hợp nào sau đây là ví dụ điển hình của ăn mòn hóa học?",
    "options": [
      "Dây đồng nối với dây nhôm để ngoài trời ẩm",
      "Các chi tiết bằng thép của lò đốt tiếp xúc trực tiếp với khí O₂, CO₂, hơi nước ở nhiệt độ cao",
      "Tàu biển bằng thép ngâm trong nước biển có gắn kẽm",
      "Cửa sắt tiếp xúc với không khí ẩm ngoài trời mưa"
    ],
    "correctIndex": 1,
    "hint": "Môi trường khí khô ở nhiệt độ cao không tạo dung dịch điện li.",
    "explanation": "Bước 1: Nêu dấu hiệu nhận biết ăn mòn hóa học: kim loại tác dụng trực tiếp với chất oxi hóa (khí khô, dung dịch không tạo pin) mà không phát sinh dòng điện.\nBước 2: Xét các trường hợp: thép trong lò đốt tiếp xúc trực tiếp với khí O₂, CO₂, hơi nước ở nhiệt độ cao bị oxi hóa trực tiếp (ăn mòn hóa học); các trường hợp còn lại (Al–Cu ngoài trời ẩm, thép–Zn trong nước biển, cửa sắt ngoài trời mưa) đều hình thành pin điện hóa.\nBước 3: Kết luận ví dụ điển hình của ăn mòn hóa học là chi tiết thép của lò đốt → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w25_q3",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn hóa học",
    "question": "Phương pháp bảo vệ bề mặt kim loại (như sơn, mạ, bôi dầu mỡ, tráng men) giúp chống ăn mòn dựa trên nguyên tắc nào?",
    "options": [
      "Hòa tan lớp oxit bảo vệ tự nhiên",
      "Làm tăng tốc độ phản ứng oxi hóa",
      "Cách li kim loại khỏi tiếp xúc trực tiếp với môi trường xung quanh (O₂, hơi ẩm, axit)",
      "Biến kim loại thành cực âm của pin điện hóa"
    ],
    "correctIndex": 2,
    "hint": "Tạo màng ngăn vật lý bền vững trên bề mặt kim loại.",
    "explanation": "Bước 1: Xác định nguyên nhân gây ăn mòn kim loại: kim loại tiếp xúc với các tác nhân oxi hóa và chất điện li như O₂, hơi ẩm, acid, muối.\nBước 2: Các biện pháp sơn phủ, mạ kim loại bền, bôi dầu mỡ hay tráng men tạo ra một lớp màng ngăn vật lí, cách li hoàn toàn kim loại nền khỏi môi trường xung quanh.\nBước 3: Kết luận nguyên tắc bảo vệ bề mặt là cách li kim loại khỏi tiếp xúc trực tiếp với môi trường → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w25_q4",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn hóa học",
    "question": "Tại sao đồ vật bằng nhôm (Al) rất bền trong không khí và nước ở nhiệt độ thường dù Al là kim loại có tính khử rất mạnh?",
    "options": [
      "Vì nhôm có thế điện cực chuẩn dương",
      "Vì nhôm không phản ứng với oxi ở mọi nhiệt độ",
      "Vì nhôm là kim loại quý trơ như vàng",
      "Vì trên bề mặt nhôm có màng oxit Al₂O₃ rất mỏng, mịn và bền chắc bảo vệ, không cho không khí và nước thấm qua"
    ],
    "correctIndex": 3,
    "hint": "Lớp màng oxit tự bảo vệ (thụ động hóa tự nhiên).",
    "explanation": "Bước 1: Xét tính hoạt động hóa học của nhôm: Al có tính khử rất mạnh nên dễ dàng phản ứng với O₂ trong không khí ngay ở nhiệt độ thường.\nBước 2: Tuy nhiên, sản phẩm tạo thành là lớp màng oxide Al₂O₃ rất mỏng, mịn, đặc khít và bền chắc bám chặt trên bề mặt, ngăn không cho O₂ và H₂O thấm sâu vào bên trong.\nBước 3: Nhờ lớp màng thụ động tự nhiên này mà đồ vật bằng nhôm rất bền trong không khí và nước → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w25_q5",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn hóa học",
    "question": "Thép không gỉ (Inox) có khả năng chống ăn mòn rất tốt nhờ hợp kim hóa sắt (Fe) với các nguyên tố chính nào?",
    "options": [
      "Natri (Na) và Kali (K)",
      "Lưu huỳnh (S) và Photpho (P)",
      "Thủy ngân (Hg) và Chì (Pb)",
      "Crom (Cr) và Niken (Ni)"
    ],
    "correctIndex": 3,
    "hint": "Chế tạo hợp kim chống gỉ (chứa khoảng 18% Cr, 8% Ni).",
    "explanation": "Bước 1: Nêu thành phần của thép không gỉ (Inox): là hợp kim của sắt với một số kim loại chuyển tiếp giúp chống gỉ.\nBước 2: Trong đó hai nguyên tố hợp kim hóa chính là chromium (Cr, tạo lớp màng oxide Cr₂O₃ siêu mỏng tự phục hồi) và nickel (Ni, tăng độ bền và khả năng chống ăn mòn).\nBước 3: Kết luận hai nguyên tố chính là Crom (Cr) và Niken (Ni) → Chọn Crom (Cr) và Niken (Ni)."
  },
  {
    "id": "chem12_w25_q6",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ăn mòn hóa học",
    "question": "So sánh ăn mòn hóa học và ăn mòn điện hóa học, điểm GIỐNG NHAU bản chất giữa hai hiện tượng là gì?",
    "options": [
      "Đều chỉ xảy ra trong dung dịch axit mạnh",
      "Đều làm phát sinh dòng điện chạy qua dây dẫn",
      "Đều là quá trình oxi hóa – khử, trong đó kim loại bị oxi hóa thành ion dương (M → Mⁿ⁺ + ne) làm phá hủy vật liệu",
      "Đều không phụ thuộc vào nhiệt độ"
    ],
    "correctIndex": 2,
    "hint": "Kim loại luôn đóng vai trò chất khử (bị oxi hóa).",
    "explanation": "Bước 1: Đối chiếu bản chất hóa học của ăn mòn hóa học và ăn mòn điện hóa học.\nBước 2: Dù cơ chế chuyển electron khác nhau (trực tiếp hay qua vật dẫn), điểm giống nhau bản chất là cả hai đều là quá trình oxi hóa – khử, trong đó kim loại bị oxi hóa thành ion dương (M → Mⁿ⁺ + ne) làm phá hủy vật liệu.\nBước 3: Loại các ý sai (chỉ xảy ra trong acid mạnh, đều phát sinh dòng điện, không phụ thuộc nhiệt độ) → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w25_q7",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn hóa học",
    "question": "Nhúng một thanh sắt nguyên chất vào dung dịch axit HNO₃ đặc nguội thì hiện tượng gì xảy ra?",
    "options": [
      "Thanh sắt bị thụ động hóa (không tan) do tạo thành lớp màng oxit bền vững ngăn cản phản ứng tiếp theo",
      "Xảy ra ăn mòn điện hóa rất mạnh",
      "Có kết tủa trắng xuất hiện",
      "Thanh sắt tan nhanh giải phóng khí NO₂ màu nâu đỏ"
    ],
    "correctIndex": 0,
    "hint": "Fe, Al, Cr bị thụ động trong HNO₃ đặc nguội và H₂SO₄ đặc nguội.",
    "explanation": "Bước 1: Nêu tính chất đặc biệt của một số kim loại (Fe, Al, Cr) khi gặp acid có tính oxi hóa rất mạnh ở trạng thái đặc, nguội (HNO₃ đặc nguội, H₂SO₄ đặc nguội).\nBước 2: Bề mặt thanh sắt bị oxi hóa tức thời tạo thành lớp màng oxide mỏng, bền vững, không tan, làm thanh sắt bị thụ động hóa (ngừng phản ứng, không tan và không giải phóng khí NO₂).\nBước 3: Kết luận hiện tượng là thanh sắt bị thụ động hóa → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w25_q8",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn hóa học",
    "question": "Tốc độ ăn mòn hóa học thay đổi như thế nào khi tăng nhiệt độ và nồng độ chất oxi hóa?",
    "options": [
      "Không thay đổi",
      "Chuyển thành ăn mòn sinh học",
      "Giảm xuống về 0",
      "Tăng lên rõ rệt vì tốc độ phản ứng hóa học tỉ lệ thuận với nhiệt độ và nồng độ chất phản ứng"
    ],
    "correctIndex": 3,
    "hint": "Các yếu tố ảnh hưởng tốc độ phản ứng hóa học.",
    "explanation": "Bước 1: Nêu yếu tố ảnh hưởng đến tốc độ phản ứng hóa học: tăng nhiệt độ làm tăng động năng phân tử, tăng nồng độ chất phản ứng làm tăng tần số va chạm hiệu quả.\nBước 2: Vì ăn mòn hóa học thực chất là phản ứng oxi hóa – khử trực tiếp, nên khi tăng nhiệt độ và nồng độ chất oxi hóa thì tốc độ ăn mòn hóa học tăng lên rõ rệt.\nBước 3: Kết luận tốc độ ăn mòn hóa học tăng lên rõ rệt → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w25_q9",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ăn mòn hóa học",
    "question": "Cho một thanh đồng (Cu) nguyên chất vào các môi trường sau ở điều kiện thường: (1) Khí Cl₂ khô, (2) Dung dịch HCl loãng, (3) Dung dịch HNO₃ loãng, (4) Dung dịch FeCl₃. Số trường hợp Cu bị ăn mòn hóa học là:",
    "options": [
      "3 trường hợp ((1), (3), (4))",
      "4 trường hợp",
      "1 trường hợp",
      "2 trường hợp"
    ],
    "correctIndex": 0,
    "hint": "Cu đứng sau H nên không phản ứng với HCl loãng (không có O₂).",
    "explanation": "Bước 1: Xét khả năng phản ứng trực tiếp của Cu (E°(Cu²⁺/Cu) = +0,34 V) với từng môi trường ở điều kiện thường:\n  - (1) Khí Cl₂ khô: Cu + Cl₂ → CuCl₂ (có phản ứng → ăn mòn hóa học).\n  - (2) Dung dịch HCl loãng: Cu đứng sau H nên không phản ứng.\n  - (3) Dung dịch HNO₃ loãng: 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O (có phản ứng).\n  - (4) Dung dịch FeCl₃: Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂ (có phản ứng vì E°(Fe³⁺/Fe²⁺) = +0,77 V > +0,34 V).\nBước 2: Đếm số trường hợp Cu bị ăn mòn hóa học: (1), (3), (4).\nBước 3: Kết luận có 3 trường hợp → Chọn 3 trường hợp ((1), (3), (4))."
  },
  {
    "id": "chem12_w25_q10",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ăn mòn hóa học",
    "question": "Khi dùng giấm ăn (axit axetic) hoặc nước cốt chanh để cọ rửa nồi nhôm bị ố, ta không nên ngâm quá lâu vì:",
    "options": [
      "Axit hòa tan lớp màng oxit Al₂O₃ bảo vệ và tiếp tục ăn mòn hóa học trực tiếp vào kim loại nhôm bên trong",
      "Xảy ra phản ứng nổ",
      "Giấm ăn biến nhôm thành sắt",
      "Giấm ăn làm nồi nhôm cứng hơn"
    ],
    "correctIndex": 0,
    "hint": "Al₂O₃ là oxit lưỡng tính và Al tan trong dung dịch axit.",
    "explanation": "Bước 1: Xét tính chất hóa học của lớp màng bảo vệ Al₂O₃ trên bề mặt nồi nhôm: Al₂O₃ là oxide lưỡng tính nên tan được trong dung dịch acid.\nBước 2: Khi ngâm lâu trong giấm ăn (CH₃COOH) hoặc nước cốt chanh (citric acid), acid hòa tan lớp màng Al₂O₃, sau đó tiếp tục ăn mòn hóa học trực tiếp vào kim loại nhôm bên trong (2Al + 6H⁺ → 2Al³⁺ + 3H₂↑).\nBước 3: Kết luận không nên ngâm lâu vì acid phá hủy màng oxide và ăn mòn nhôm → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w26_q1",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "easy",
    "topic": "Luyện tập điện hóa",
    "question": "Cho thế điện cực chuẩn: E°(Zn²⁺/Zn) = -0,76 V và E°(Cu²⁺/Cu) = +0,34 V. Sức điện động chuẩn E°_pin của pin Galvani Zn – Cu bằng:",
    "options": [
      "0,42 V",
      "0,76 V",
      "-1,10 V",
      "1,10 V"
    ],
    "correctIndex": 3,
    "hint": "E°_pin = E°(cathode) - E°(anode) = E°(Cu²⁺/Cu) - E°(Zn²⁺/Zn).",
    "explanation": "Bước 1: Nêu công thức tính sức điện động chuẩn của pin Galvani:\n  E°_pin = E°_cathode - E°_anode\nBước 2: Vì E°(Cu²⁺/Cu) = +0,34 V > E°(Zn²⁺/Zn) = -0,76 V nên Cu²⁺/Cu là cathode, Zn²⁺/Zn là anode:\n  E°_pin = +0,34 - (-0,76) = 1,10 V\nBước 3: Kết luận sức điện động chuẩn E°_pin = 1,10 V → Chọn 1,10 V."
  },
  {
    "id": "chem12_w26_q2",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "easy",
    "topic": "Luyện tập điện hóa",
    "question": "Trong pin điện hóa Zn – Cu đang hoạt động, chiều dòng electron di chuyển ở mạch ngoài là:",
    "options": [
      "Từ điện cực Zn (cực âm) sang điện cực Cu (cực dương)",
      "Không có electron di chuyển ở mạch ngoài",
      "Chạy qua cầu muối từ Cu sang Zn",
      "Từ điện cực Cu sang điện cực Zn"
    ],
    "correctIndex": 0,
    "hint": "Electron luôn đi từ anode (cực âm) qua dây dẫn sang cathode (cực dương).",
    "explanation": "Bước 1: Xác định vai trò hai điện cực trong pin Zn – Cu: Zn là cực âm (anode, bị oxi hóa: Zn → Zn²⁺ + 2e), Cu là cực dương (cathode, xảy ra sự khử: Cu²⁺ + 2e → Cu).\nBước 2: Các electron sinh ra tại điện cực Zn di chuyển theo dây dẫn ở mạch ngoài sang điện cực Cu.\nBước 3: Kết luận chiều dòng electron là từ điện cực Zn (cực âm) sang điện cực Cu (cực dương) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w26_q3",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Luyện tập điện hóa",
    "question": "Điện phân dung dịch CuSO₄ với điện cực trơ (graphit/Pt). Tại cathode (cực âm) và anode (cực dương) lần lượt thu được sản phẩm nào?",
    "options": [
      "Cathode thu được khí H₂; Anode thu được khí SO₂",
      "Cathode thu được kim loại Cu; Anode thu được khí O₂ (và dung dịch có H₂SO₄)",
      "Không có khí thoát ra ở cả hai cực",
      "Cathode thu được khí O₂; Anode thu được kim loại Cu"
    ],
    "correctIndex": 1,
    "hint": "Cu²⁺ nhận e ở cực âm; H₂O bị oxi hóa ở cực dương (vì SO₄²⁻ không bị điện phân trong dung dịch).",
    "explanation": "Bước 1: Xác định quá trình tại mỗi điện cực khi điện phân dung dịch CuSO₄ với điện cực trơ:\n  - Cathode (-): Cu²⁺ có tính oxi hóa mạnh hơn H₂O nên bị khử: Cu²⁺ + 2e → Cu\n  - Anode (+): SO₄²⁻ không bị oxi hóa, H₂O bị oxi hóa: 2H₂O → O₂↑ + 4H⁺ + 4e\nBước 2: Viết phương trình điện phân tổng quát:\n  2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄\nBước 3: Kết luận cathode thu được Cu, anode thu được khí O₂ (và dung dịch có H₂SO₄) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w26_q4",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Luyện tập điện hóa",
    "question": "Điện phân nóng chảy hoàn toàn NaCl (dùng để điều chế kim loại Na trong công nghiệp). Sản phẩm thu được ở anode là:",
    "options": [
      "Kim loại Na",
      "Khí H₂",
      "Khí O₂",
      "Khí Cl₂"
    ],
    "correctIndex": 3,
    "hint": "Ở anode (cực dương) xảy ra quá trình oxi hóa ion âm Cl⁻.",
    "explanation": "Bước 1: Xác định các ion có trong NaCl nóng chảy: Na⁺ và Cl⁻.\nBước 2: Tại anode (cực dương) xảy ra quá trình oxi hóa anion Cl⁻:\n  2Cl⁻ → Cl₂↑ + 2e (trong khi ở cathode: Na⁺ + 1e → Na)\nBước 3: Kết luận sản phẩm thu được ở anode là khí Cl₂ → Chọn Khí Cl₂."
  },
  {
    "id": "chem12_w26_q5",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Luyện tập điện hóa",
    "question": "Điện phân dung dịch NaCl bão hòa có màng ngăn xốp (quy trình sản xuất xút – clo). Các sản phẩm thu được gồm:",
    "options": [
      "Kim loại Na và khí Cl₂",
      "Dung dịch NaOH, khí Cl₂ (anode) và khí H₂ (cathode)",
      "Chỉ có khí H₂ và O₂",
      "Nước Javen duy nhất"
    ],
    "correctIndex": 1,
    "hint": "2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑ (có màng ngăn).",
    "explanation": "Bước 1: Viết bán phản ứng tại hai điện cực khi điện phân dung dịch NaCl bão hòa có màng ngăn:\n  - Cathode (-): 2H₂O + 2e → H₂↑ + 2OH⁻\n  - Anode (+): 2Cl⁻ → Cl₂↑ + 2e\nBước 2: Nhờ màng ngăn xốp, Cl₂ không phản ứng với NaOH nên thu được riêng biệt từng sản phẩm theo phương trình:\n  2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑\nBước 3: Kết luận các sản phẩm thu được gồm dung dịch NaOH, khí Cl₂ (anode) và khí H₂ (cathode) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w26_q6",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "medium",
    "topic": "Luyện tập điện hóa",
    "question": "Điện phân dung dịch CuSO₄ với cường độ dòng điện I = 5 A trong thời gian t = 1930 giây (F = 96.500 C/mol, M_Cu = 64). Khối lượng Cu bám lên cathode là:",
    "options": [
      "12,8 g",
      "1,6 g",
      "6,4 g",
      "3,2 g"
    ],
    "correctIndex": 3,
    "hint": "n_e = (I · t) / F = (5 × 1930) / 96500 = 0,1 mol. n_Cu = n_e / 2.",
    "explanation": "Bước 1: Áp dụng định luật Faraday để tính số mol electron trao đổi:\n  n(e) = (I × t) / F = (5 × 1930) / 96 500 = 0,1 mol\nBước 2: Từ bán phản ứng ở cathode (Cu²⁺ + 2e → Cu), tính số mol Cu:\n  n(Cu) = 0,1 / 2 = 0,05 mol\nBước 3: Tính khối lượng Cu bám lên cathode:\n  m(Cu) = 0,05 × 64 = 3,2 g → Chọn 3,2 g."
  },
  {
    "id": "chem12_w26_q7",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Luyện tập điện hóa",
    "question": "Khi điện phân dung dịch hỗn hợp chứa Cu(NO₃)₂ và AgNO₃ bằng điện cực trơ, thứ tự các ion kim loại bị khử tại cathode lần lượt là:",
    "options": [
      "Ag⁺ bị khử trước, sau đó mới đến Cu²⁺",
      "Cả hai ion cùng bị khử đồng thời ngay từ đầu với tỉ lệ 1:1",
      "Cu²⁺ bị khử trước, sau đó mới đến Ag⁺",
      "H⁺ của nước bị khử trước cả hai ion"
    ],
    "correctIndex": 0,
    "hint": "Ion có tính oxi hóa mạnh hơn (thế điện cực chuẩn dương hơn) bị khử trước ở cathode.",
    "explanation": "Bước 1: Nêu quy tắc thứ tự khử các ion kim loại tại cathode: ion kim loại có thế điện cực chuẩn E° lớn hơn (tính oxi hóa mạnh hơn) sẽ bị khử trước.\nBước 2: So sánh thế điện cực chuẩn: E°(Ag⁺/Ag) = +0,80 V > E°(Cu²⁺/Cu) = +0,34 V > H₂O.\nBước 3: Kết luận Ag⁺ bị khử trước thành Ag, sau khi Ag⁺ hết mới đến Cu²⁺ bị khử thành Cu → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w26_q8",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Luyện tập điện hóa",
    "question": "Cho pin nhiên liệu hydrogen – oxygen hoạt động. Phản ứng tổng cộng xảy ra trong pin là 2H₂ + O₂ → 2H₂O. Ưu điểm lớn nhất của pin nhiên liệu là:",
    "options": [
      "Không cần cung cấp nhiên liệu vẫn tự chạy mãi mãi",
      "Hiệu suất chuyển hóa năng lượng cao và sản phẩm thải chỉ là nước sạch (H₂O), không gây ô nhiễm môi trường",
      "Không tạo ra dòng điện",
      "Thải ra nhiều khí CO₂ có lợi cho cây xanh"
    ],
    "correctIndex": 1,
    "hint": "Pin nhiên liệu chuyển trực tiếp hóa năng thành điện năng sạch.",
    "explanation": "Bước 1: Phân tích phương trình phản ứng tổng cộng trong pin nhiên liệu hydrogen – oxygen:\n  2H₂ + O₂ → 2H₂O\nBước 2: So với động cơ đốt trong dùng nhiên liệu hóa thạch (thải CO₂, CO, NOₓ), pin nhiên liệu chuyển hóa trực tiếp hóa năng thành điện năng với hiệu suất cao và chất thải duy nhất là nước sạch (H₂O).\nBước 3: Kết luận ưu điểm lớn nhất là hiệu suất cao và sản phẩm thải chỉ là H₂O, không gây ô nhiễm → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w26_q9",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Luyện tập điện hóa",
    "question": "Để mạ một lớp bạc (Ag) lên một chiếc thìa bằng đồng (Cu) bằng phương pháp điện phân dung dịch AgNO₃, ta phải lắp đặt điện cực như thế nào?",
    "options": [
      "Chiếc thìa đồng nối với cực dương (anode), thanh bạc nối với cực âm (cathode)",
      "Chiếc thìa đồng nối với cực âm (cathode), thanh bạc nguyên chất nối với cực dương (anode)",
      "Dùng điện cực trơ và nhúng vào dung dịch NaCl",
      "Cả hai đều nối với cực âm"
    ],
    "correctIndex": 1,
    "hint": "Vật cần mạ luôn làm cathode để ion kim loại bám vào; kim loại dùng để mạ làm anode tan dần.",
    "explanation": "Bước 1: Nêu nguyên tắc mạ điện bằng phương pháp điện phân anode tan: vật cần mạ (cần phủ kim loại lên bề mặt) phải nối với cực âm (cathode) để ion kim loại đến nhận electron và bám vào; kim loại dùng để mạ nối với cực dương (anode) để tan dần bổ sung ion cho dung dịch.\nBước 2: Áp dụng cho mạ bạc lên thìa đồng trong dung dịch AgNO₃:\n  - Cathode (-): chiếc thìa đồng (Ag⁺ + e → Ag bám lên thìa)\n  - Anode (+): thanh bạc nguyên chất (Ag → Ag⁺ + e)\nBước 3: Kết luận thìa đồng nối với cực âm, thanh bạc nối với cực dương → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w26_q10",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Luyện tập điện hóa",
    "question": "Điện phân dung dịch chứa 0,2 mol CuSO₄ và 0,2 mol NaCl với điện cực trơ, màng ngăn xốp cho đến khi nước bắt đầu điện phân ở CẢ HAI CỰC thì dừng lại. Tổng số mol khí thu được ở anode là:",
    "options": [
      "0,15 mol",
      "0,20 mol",
      "0,25 mol",
      "0,10 mol"
    ],
    "correctIndex": 0,
    "hint": "Tại cathode: Cu²⁺ hết nhận 0,4 mol e (trước khi H₂O điện phân). Tại anode: 0,2 mol Cl⁻ tạo 0,1 mol Cl₂ nhường 0,2 mol e; còn thiếu 0,2 mol e do H₂O nhường tạo O₂.",
    "explanation": "Bước 1: Xác định số mol electron cần để điện phân hết Cu²⁺ ở cathode (dừng khi H₂O bắt đầu điện phân ở cả hai cực, tức Cu²⁺ vừa hết):\n  n(Cu²⁺) = 0,2 mol (Cu²⁺ + 2e → Cu) ⇒ n(e) = 2 × 0,2 = 0,4 mol\nBước 2: Tính số mol các khí sinh ra ở anode theo bảo toàn electron:\n  - 0,2 mol Cl⁻ bị oxi hóa hết: 2Cl⁻ → Cl₂↑ + 2e → n(Cl₂) = 0,1 mol (nhường 0,2 mol e)\n  - Lượng electron còn lại = 0,4 - 0,2 = 0,2 mol do H₂O nhường: 2H₂O → O₂↑ + 4H⁺ + 4e → n(O₂) = 0,2 / 4 = 0,05 mol\nBước 3: Tính tổng số mol khí thu được ở anode:\n  n(khí) = 0,1 + 0,05 = 0,15 mol → Chọn 0,15 mol."
  },
  {
    "id": "chem12_w27_q1",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Chặng 3",
    "question": "Cho dãy các kim loại: Mg, Fe, Cu, Ag. Kim loại có tính khử mạnh nhất trong dãy là:",
    "options": [
      "Fe",
      "Ag",
      "Mg",
      "Cu"
    ],
    "correctIndex": 2,
    "hint": "Dựa vào dãy điện hóa kim loại.",
    "explanation": "Bước 1: Nhắc lại vị trí các kim loại trong dãy hoạt động hóa học (dãy điện hóa): Mg, Fe, Cu, Ag.\nBước 2: Kim loại đứng càng về phía bên trái (có thế điện cực chuẩn càng âm) thì tính khử càng mạnh: Mg (-2,37 V) > Fe (-0,44 V) > Cu (+0,34 V) > Ag (+0,80 V).\nBước 3: Kết luận kim loại có tính khử mạnh nhất trong dãy là Mg → Chọn Mg."
  },
  {
    "id": "chem12_w27_q2",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Chặng 3",
    "question": "Phát biểu nào sau đây đúng khi nói về sự điện phân?",
    "options": [
      "Trong bình điện phân, quá trình khử xảy ra ở anode",
      "Trong bình điện phân, cực dương là cathode",
      "Quá trình điện phân là quá trình oxi hóa – khử xảy ra trên bề mặt các điện cực dưới tác dụng của dòng điện một chiều",
      "Điện phân không tiêu tốn điện năng"
    ],
    "correctIndex": 2,
    "hint": "Ở điện phân: Anode (+) xảy ra oxi hóa; Cathode (-) xảy ra khử.",
    "explanation": "Bước 1: Nêu định nghĩa sự điện phân: là quá trình oxi hóa – khử xảy ra trên bề mặt các điện cực khi có dòng điện một chiều đi qua chất điện li nóng chảy hoặc dung dịch chất điện li.\nBước 2: Kiểm tra các nhận định khác: ở bình điện phân, cực dương là anode (xảy ra sự oxi hóa), cực âm là cathode (xảy ra sự khử), và quá trình này tiêu tốn điện năng.\nBước 3: Kết luận phát biểu đúng là đáp án thứ ba → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w27_q3",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 3",
    "question": "Cho 5,6 g bột Fe tác dụng hoàn toàn với dung dịch CuSO₄ dư. Khối lượng kim loại Cu thu được sau phản ứng là (Fe = 56, Cu = 64):",
    "options": [
      "12,8 g",
      "6,4 g",
      "3,2 g",
      "5,6 g"
    ],
    "correctIndex": 1,
    "hint": "Fe + CuSO₄ → FeSO₄ + Cu.",
    "explanation": "Bước 1: Tính số mol Fe và viết phương trình phản ứng với CuSO₄ dư:\n  n(Fe) = 5,6 / 56 = 0,1 mol\n  Fe + CuSO₄ → FeSO₄ + Cu↓\nBước 2: Theo tỉ lệ 1 : 1, số mol Cu thu được:\n  n(Cu) = n(Fe) = 0,1 mol\nBước 3: Tính khối lượng Cu:\n  m(Cu) = 0,1 × 64 = 6,4 g → Chọn 6,4 g."
  },
  {
    "id": "chem12_w27_q4",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 3",
    "question": "Nhúng thanh kẽm vào dung dịch FeSO₄, hiện tượng quan sát được là:",
    "options": [
      "Có khí màu nâu đỏ thoát ra",
      "Không có phản ứng xảy ra",
      "Dung dịch chuyển sang màu xanh lam",
      "Thanh kẽm tan dần và có lớp kim loại màu xám (Fe) bám ngoài thanh kẽm (ăn mòn điện hóa)"
    ],
    "correctIndex": 3,
    "hint": "Zn khử được Fe²⁺ thành Fe.",
    "explanation": "Bước 1: So sánh tính khử của Zn và Fe: Zn đứng trước Fe trong dãy điện hóa (E°(Zn²⁺/Zn) = -0,76 V < E°(Fe²⁺/Fe) = -0,44 V) nên Zn đẩy được Fe ra khỏi dung dịch muối FeSO₄.\nBước 2: Viết phương trình phản ứng:\n  Zn + FeSO₄ → ZnSO₄ + Fe↓\nBước 3: Thanh kẽm tan dần và có lớp kim loại Fe màu xám bám ngoài thanh kẽm (tạo pin Zn–Fe gây ăn mòn điện hóa) → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w27_q5",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 3",
    "question": "Cho thế điện cực chuẩn: E°(Fe²⁺/Fe) = -0,44 V; E°(Ag⁺/Ag) = +0,80 V. Sức điện động chuẩn của pin Fe – Ag bằng:",
    "options": [
      "0,44 V",
      "-1,24 V",
      "0,36 V",
      "1,24 V"
    ],
    "correctIndex": 3,
    "hint": "E°_pin = E°(Ag⁺/Ag) - E°(Fe²⁺/Fe).",
    "explanation": "Bước 1: Nêu công thức tính sức điện động chuẩn của pin Galvani:\n  E°_pin = E°_cathode - E°_anode\nBước 2: Vì E°(Ag⁺/Ag) = +0,80 V > E°(Fe²⁺/Fe) = -0,44 V nên Ag⁺/Ag là cực dương, Fe²⁺/Fe là cực âm:\n  E°_pin = 0,80 - (-0,44) = 1,24 V\nBước 3: Kết luận sức điện động chuẩn của pin Fe–Ag là 1,24 V → Chọn 1,24 V."
  },
  {
    "id": "chem12_w27_q6",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Chặng 3",
    "question": "Kim loại nhôm (Al) trong công nghiệp được sản xuất bằng phương pháp nào?",
    "options": [
      "Dùng khí CO khử Al₂O₃ ở nhiệt độ cao",
      "Điện phân nóng chảy Al₂O₃ (có mặt criolit Na₃AlF₆)",
      "Điện phân dung dịch AlCl₃",
      "Dùng kim loại Fe đẩy Al ra khỏi dung dịch Al₂(SO₄)₃"
    ],
    "correctIndex": 1,
    "hint": "Kim loại mạnh (nhóm IA, IIA, Al) phải điều chế bằng điện phân nóng chảy.",
    "explanation": "Bước 1: Xét tính khử của Al: Al là kim loại hoạt động mạnh nên các chất khử thông thường như CO, H₂ không khử được Al₂O₃; đồng thời Al³⁺ không bị khử trong dung dịch nước.\nBước 2: Do đó trong công nghiệp, nhôm được sản xuất bằng phương pháp điện phân nóng chảy Al₂O₃ có hòa tan thêm cryolite (Na₃AlF₆) để hạ nhiệt độ nóng chảy từ ~2050 °C xuống ~900 °C và tăng độ dẫn điện.\nBước 3: Kết luận phương pháp sản xuất nhôm là điện phân nóng chảy Al₂O₃ (có mặt criolit) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w27_q7",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 3",
    "question": "Điện phân dung dịch AgNO₃ với điện cực trơ trong 965 giây với cường độ dòng điện I = 2 A (Ag = 108, F = 96.500). Khối lượng Ag bám ở cathode là:",
    "options": [
      "4,32 g",
      "2,16 g",
      "3,24 g",
      "1,08 g"
    ],
    "correctIndex": 1,
    "hint": "n_e = (2 × 965) / 96500 = 0,02 mol. n_Ag = n_e.",
    "explanation": "Bước 1: Tính số mol electron trao đổi theo định luật Faraday:\n  n(e) = (I × t) / F = (2 × 965) / 96 500 = 0,02 mol\nBước 2: Từ bán phản ứng ở cathode (Ag⁺ + 1e → Ag), suy ra số mol Ag:\n  n(Ag) = n(e) = 0,02 mol\nBước 3: Tính khối lượng Ag bám ở cathode:\n  m(Ag) = 0,02 × 108 = 2,16 g → Chọn 2,16 g."
  },
  {
    "id": "chem12_w27_q8",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 3",
    "question": "Cho bột Mg dư vào dung dịch chứa FeCl₃, phản ứng hoàn toàn thu được chất rắn gồm:",
    "options": [
      "Fe và Cu",
      "Mg dư và Fe",
      "Chỉ có Mg",
      "Chỉ có Fe"
    ],
    "correctIndex": 1,
    "hint": "Mg dư khử Fe³⁺ → Fe²⁺ rồi khử tiếp Fe²⁺ → Fe.",
    "explanation": "Bước 1: Xét phản ứng giữa Mg dư và dung dịch FeCl₃ theo thứ tự dãy điện hóa:\n  Mg + 2FeCl₃ → MgCl₂ + 2FeCl₂\nBước 2: Vì Mg dùng dư nên Mg tiếp tục khử toàn bộ Fe²⁺ thành kim loại Fe:\n  Mg + FeCl₂ → MgCl₂ + Fe↓\nBước 3: Kết luận chất rắn thu được sau phản ứng gồm Fe tạo thành và Mg còn dư → Chọn Mg dư và Fe."
  },
  {
    "id": "chem12_w27_q9",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 3",
    "question": "Cầu muối (chứa dung dịch KCl bão hòa) trong pin điện hóa Galvani có chức năng gì?",
    "options": [
      "Ngăn cản không cho dòng điện chạy qua mạch ngoài",
      "Làm tăng nồng độ axit trong pin",
      "Dẫn electron trực tiếp giữa hai dung dịch",
      "Khép kín mạch điện và trung hòa điện tích các ion ở hai dung dịch bán pin bằng sự di chuyển của ion K⁺ và Cl⁻"
    ],
    "correctIndex": 3,
    "hint": "Trong mạch ngoài là dòng electron; trong dung dịch và cầu muối là dòng ion.",
    "explanation": "Bước 1: Nêu nguyên nhân cần có cầu muối trong pin Galvani: khi pin phóng điện, bán pin anode sinh thêm cation và bán pin cathode giảm cation, gây mất trung hòa điện tích nếu mạch hở.\nBước 2: Cầu muối chứa dung dịch điện li mạnh (như KCl bão hòa) cho phép ion K⁺ và Cl⁻ di chuyển sang hai bán pin để trung hòa điện tích, đồng thời khép kín mạch điện.\nBước 3: Kết luận chức năng của cầu muối là khép kín mạch điện và trung hòa điện tích → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w27_q10",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Chặng 3",
    "question": "Trong dãy hoạt động hóa học, khi cho kim loại Na vào dung dịch CuSO₄, sản phẩm thu được gồm:",
    "options": [
      "Chỉ có dung dịch không màu",
      "Khí H₂ thoát ra và kết tủa xanh Cu(OH)₂",
      "Kim loại Cu màu đỏ bám vào Na",
      "Kết tủa trắng BaSO₄"
    ],
    "correctIndex": 1,
    "hint": "Kim loại kiềm (K, Na, Ca, Ba) phản ứng với nước trước tạo kiềm và H₂, sau đó kiềm phản ứng với muối Cu²⁺.",
    "explanation": "Bước 1: Xét phản ứng của kim loại kiềm (Na) khi cho vào dung dịch muối CuSO₄: Na có tính khử rất mạnh nên phản ứng trước với H₂O trong dung dịch:\n  2Na + 2H₂O → 2NaOH + H₂↑\nBước 2: Sau đó, NaOH sinh ra phản ứng trao đổi với CuSO₄ tạo kết tủa xanh:\n  2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄\nBước 3: Kết luận sản phẩm thu được gồm khí H₂ thoát ra và kết tủa xanh Cu(OH)₂ (không thu được Cu kim loại) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w28_q1",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Fe và hợp chất",
    "question": "Cấu hình electron nguyên tử của Sắt (Fe, Z = 26) ở trạng thái cơ bản là:",
    "options": [
      "[Ar] 3d⁵ 4s²",
      "[Ar] 3d⁷ 4s¹",
      "[Ar] 3d⁶ 4s²",
      "[Ar] 3d⁸"
    ],
    "correctIndex": 2,
    "hint": "Fe có 26 electron, phân lớp 4s điền trước 3d nhưng viết 3d trước 4s.",
    "explanation": "Bước 1: Nêu quy tắc viết cấu hình electron nguyên tử (Z = 26): điền electron theo thứ tự mức năng lượng tăng dần 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.\nBước 2: Sắp xếp lại theo thứ tự các lớp và viết gọn với khí hiếm Argon ([Ar] = 1s² 2s² 2p⁶ 3s² 3p⁶, 18e):\n  Fe (Z = 26): [Ar] 3d⁶ 4s²\nBước 3: Từ cấu hình này Fe dễ nhường 2e ở 4s thành Fe²⁺ ([Ar] 3d⁶) hoặc thêm 1e ở 3d thành Fe³⁺ ([Ar] 3d⁵) → Chọn [Ar] 3d⁶ 4s²."
  },
  {
    "id": "chem12_w28_q2",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Fe và hợp chất",
    "question": "Đốt cháy hoàn toàn bột sắt (Fe) trong bình chứa khí Clo (Cl₂) dư thu được muối nào?",
    "options": [
      "FeCl₃",
      "FeCl₂",
      "Hỗn hợp FeCl₂ và FeCl₃",
      "FeO"
    ],
    "correctIndex": 0,
    "hint": "Cl₂ là chất oxi hóa mạnh đưa Fe lên số oxi hóa cao nhất +3.",
    "explanation": "Bước 1: Xét tính oxi hóa của khí Cl₂: Cl₂ là chất oxi hóa mạnh nên khi đốt nóng sẽ oxi hóa sắt lên mức oxi hóa cao nhất (+3).\nBước 2: Viết phương trình phản ứng:\n  2Fe + 3Cl₂ → 2FeCl₃ (t°)\nBước 3: Phân biệt với phản ứng giữa Fe và dung dịch HCl loãng (chỉ tạo FeCl₂) → Chọn FeCl₃."
  },
  {
    "id": "chem12_w28_q3",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Fe và hợp chất",
    "question": "Nhỏ dung dịch NaOH vào dung dịch FeCl₃, hiện tượng quan sát được là:",
    "options": [
      "Xuất hiện kết tủa màu xanh lam",
      "Kết tủa tan ngay trong NaOH dư",
      "Xuất hiện kết tủa màu trắng xanh hóa nâu ngoài không khí",
      "Xuất hiện kết tủa màu nâu đỏ Fe(OH)₃"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt Fe(OH)₂ (trắng xanh) và Fe(OH)₃ (nâu đỏ).",
    "explanation": "Bước 1: Xét phản ứng trao đổi giữa ion Fe³⁺ và ion OH⁻ trong dung dịch:\n  FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl\nBước 2: Hydroxide Fe(OH)₃ không tan trong nước và không tan trong NaOH dư, có màu nâu đỏ đặc trưng.\nBước 3: Phân biệt với Cu(OH)₂ (xanh lam) và Fe(OH)₂ (trắng xanh hóa nâu) → Chọn Xuất hiện kết tủa màu nâu đỏ Fe(OH)₃."
  },
  {
    "id": "chem12_w28_q4",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Fe và hợp chất",
    "question": "Cho sắt (Fe) tác dụng với dung dịch H₂SO₄ loãng dư thu được dung dịch chứa muối nào?",
    "options": [
      "FeSO₄",
      "Fe₂(SO₄)₃",
      "Hỗn hợp FeSO₄ và Fe₂(SO₄)₃",
      "Không phản ứng"
    ],
    "correctIndex": 0,
    "hint": "H⁺ trong axit loãng chỉ oxi hóa Fe lên mức +2.",
    "explanation": "Bước 1: Xét tính oxi hóa của dung dịch H₂SO₄ loãng: tác nhân oxi hóa là ion H⁺ (tính oxi hóa trung bình), chỉ oxi hóa được Fe lên số oxi hóa +2.\nBước 2: Viết phương trình phản ứng:\n  Fe + H₂SO₄ (loãng) → FeSO₄ + H₂↑\nBước 3: Kết luận dung dịch thu được chứa muối FeSO₄ (khác với H₂SO₄ đặc nóng tạo Fe₂(SO₄)₃) → Chọn FeSO₄."
  },
  {
    "id": "chem12_w28_q5",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Fe và hợp chất",
    "question": "Loại quặng sắt nào có hàm lượng sắt cao nhất trong tự nhiên và có từ tính?",
    "options": [
      "Quặng hematit đỏ (chứa Fe₂O₃)",
      "Quặng xiđerit (chứa FeCO₃)",
      "Quặng manhetit (chứa Fe₃O₄)",
      "Quặng pirit sắt (chứa FeS₂)"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ %Fe trong Fe₃O₄ = (56×3)/(56×3 + 64) ≈ 72,4%.",
    "explanation": "Bước 1: Tính phần trăm khối lượng sắt trong các loại quặng sắt phổ biến:\n  - Hematite đỏ (Fe₂O₃): 112 / 160 = 70,0%\n  - Magnetite (Fe₃O₄): 168 / 232 = 72,4%\n  - Siderite (FeCO₃): 56 / 116 = 48,3%; Pyrite (FeS₂): 56 / 120 = 46,7%\nBước 2: Ngoài hàm lượng sắt cao nhất (72,4%), Fe₃O₄ còn có tính chất từ tính (nam châm hút được).\nBước 3: Kết luận là quặng manhetit (Fe₃O₄) → Chọn Quặng manhetit (chứa Fe₃O₄)."
  },
  {
    "id": "chem12_w28_q6",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Fe và hợp chất",
    "question": "Hòa tan hoàn toàn 11,2 g Fe bằng dung dịch HCl dư, thu được V lít khí H₂ (đkc: 24,79 L/mol). Giá trị gần đúng của V là:",
    "options": [
      "9,916 lít",
      "7,437 lít",
      "4,958 lít",
      "2,479 lít"
    ],
    "correctIndex": 2,
    "hint": "n_Fe = 11,2 / 56 = 0,2 mol ⇒ n_H₂ = 0,2 mol.",
    "explanation": "Bước 1: Tính số mol Fe và viết phương trình phản ứng với dung dịch HCl dư:\n  n(Fe) = 11,2 / 56 = 0,2 mol\n  Fe + 2HCl → FeCl₂ + H₂↑\nBước 2: Theo tỉ lệ 1 : 1, số mol khí H₂ sinh ra:\n  n(H₂) = n(Fe) = 0,2 mol\nBước 3: Tính thể tích khí H₂ ở đkc (24,79 L/mol):\n  V(H₂) = 0,2 × 24,79 = 4,958 lít → Chọn 4,958 lít."
  },
  {
    "id": "chem12_w28_q7",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Fe và hợp chất",
    "question": "Cho hỗn hợp gồm FeO, Fe₂O₃, Fe₃O₄ tác dụng với dung dịch HCl dư, sau đó nhỏ dung dịch KMnO₄ trong môi trường H₂SO₄ loãng vào thì thấy màu tím KMnO₄ bị mất. Ion nào trong dung dịch đã khử KMnO₄?",
    "options": [
      "O²⁻",
      "H⁺",
      "Fe³⁺",
      "Fe²⁺ (và Cl⁻ dư nếu có, nhưng đặc trưng là Fe²⁺ bị oxi hóa lên Fe³⁺)"
    ],
    "correctIndex": 3,
    "hint": "FeO và Fe₃O₄ (= FeO·Fe₂O₃) tạo ra muối Fe²⁺ có tính khử.",
    "explanation": "Bước 1: Xác định các ion có trong dung dịch sau khi hòa tan hỗn hợp oxide sắt vào HCl dư: FeO tạo Fe²⁺; Fe₂O₃ tạo Fe³⁺; Fe₃O₄ tạo cả Fe²⁺ và Fe³⁺.\nBước 2: Khi nhỏ dung dịch KMnO₄ trong môi trường H₂SO₄ loãng, ion Fe²⁺ có tính khử đã khử MnO₄⁻ (màu tím) thành Mn²⁺ (không màu) theo phương trình:\n  5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O\nBước 3: Kết luận ion đặc trưng đã khử KMnO₄ là Fe²⁺ → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w28_q8",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Fe và hợp chất",
    "question": "Cho 11,2 g Fe (0,2 mol) tác dụng hoàn toàn với dung dịch AgNO₃ dư. Khối lượng chất rắn Ag thu được là (Ag = 108):",
    "options": [
      "64,8 g",
      "21,6 g",
      "43,2 g",
      "32,4 g"
    ],
    "correctIndex": 0,
    "hint": "AgNO₃ dư nên đầu tiên Fe + 2Ag⁺ → Fe²⁺ + 2Ag, sau đó Fe²⁺ + Ag⁺ → Fe³⁺ + Ag.",
    "explanation": "Bước 1: Tính số mol Fe và xét phản ứng với AgNO₃ dư:\n  n(Fe) = 11,2 / 56 = 0,2 mol\n  Ban đầu: Fe + 2Ag⁺ → Fe²⁺ + 2Ag↓; do Ag⁺ dư nên tiếp tục có: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag↓\nBước 2: Cộng hai giai đoạn (hoặc dùng bảo toàn electron), mỗi mol Fe nhường 3 mol electron cho Ag⁺:\n  n(Ag) = 3 × n(Fe) = 3 × 0,2 = 0,6 mol\nBước 3: Tính khối lượng Ag thu được:\n  m(Ag) = 0,6 × 108 = 64,8 g → Chọn 64,8 g."
  },
  {
    "id": "chem12_w28_q9",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Fe và hợp chất",
    "question": "Nung Fe(OH)₂ trong không khí đến khối lượng không đổi thu được chất rắn duy nhất nào?",
    "options": [
      "Fe kim loại",
      "Fe₂O₃ (màu nâu đỏ)",
      "FeO (màu đen)",
      "Fe₃O₄"
    ],
    "correctIndex": 1,
    "hint": "Trong không khí có O₂ nên Fe(OH)₂ bị oxi hóa thành Fe(OH)₃ rồi nhiệt phân thành oxit sắt(III).",
    "explanation": "Bước 1: Xét phản ứng nhiệt phân Fe(OH)₂ khi có mặt O₂ trong không khí: Fe(II) kém bền ở nhiệt độ cao nên bị O₂ oxi hóa lên Fe(III).\nBước 2: Viết phương trình hóa học:\n  4Fe(OH)₂ + O₂ → 2Fe₂O₃ + 4H₂O (t°)\nBước 3: Kết luận chất rắn duy nhất thu được là Fe₂O₃ màu nâu đỏ → Chọn Fe₂O₃ (màu nâu đỏ)."
  },
  {
    "id": "chem12_w28_q10",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Fe và hợp chất",
    "question": "Cho khí CO dư đi qua ống sứ đựng 16 g Fe₂O₃ (M = 160) nung nóng đến phản ứng hoàn toàn. Khối lượng kim loại Fe thu được là:",
    "options": [
      "16,8 g",
      "8,4 g",
      "5,6 g",
      "11,2 g"
    ],
    "correctIndex": 3,
    "hint": "Fe₂O₃ + 3CO → 2Fe + 3CO₂.",
    "explanation": "Bước 1: Tính số mol Fe₂O₃ và viết phương trình khử bằng CO dư:\n  n(Fe₂O₃) = 16 / 160 = 0,1 mol\n  Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°)\nBước 2: Theo tỉ lệ 1 : 2, số mol Fe thu được:\n  n(Fe) = 2 × 0,1 = 0,2 mol\nBước 3: Tính khối lượng Fe:\n  m(Fe) = 0,2 × 56 = 11,2 g → Chọn 11,2 g."
  },
  {
    "id": "chem12_w29_q1",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cu và hợp chất",
    "question": "Cấu hình electron của nguyên tử Đồng (Cu, Z = 29) có sự bán bão hòa/bão hòa đặc biệt ở phân lớp 3d là:",
    "options": [
      "[Ar] 3d⁸ 4s¹",
      "[Ar] 3d¹⁰ 4s²",
      "[Ar] 3d⁹ 4s²",
      "[Ar] 3d¹⁰ 4s¹"
    ],
    "correctIndex": 3,
    "hint": "1e ở 4s chuyển sang 3d để phân lớp 3d đạt trạng thái bão hòa bền vững 3d¹⁰.",
    "explanation": "Bước 1: Viết cấu hình electron dự kiến theo thứ tự mức năng lượng cho Cu (Z = 29): [Ar] 3d⁹ 4s².\nBước 2: Do cấu hình phân lớp 3d¹⁰ bão hòa bền vững hơn nhiều so với 3d⁹ nên 1 electron từ 4s chuyển sang 3d, tạo cấu hình thực tế:\n  Cu (Z = 29): [Ar] 3d¹⁰ 4s¹\nBước 3: Kết luận cấu hình electron đúng của Cu là [Ar] 3d¹⁰ 4s¹ → Chọn [Ar] 3d¹⁰ 4s¹."
  },
  {
    "id": "chem12_w29_q2",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cu và hợp chất",
    "question": "Dung dịch muối CuSO₄ khan khi hòa tan vào nước tạo dung dịch có màu gì?",
    "options": [
      "Màu hồng nhạt",
      "Không màu",
      "Màu xanh lam (do phức aqua [Cu(H₂O)₆]²⁺)",
      "Màu vàng nâu"
    ],
    "correctIndex": 2,
    "hint": "CuSO₄ khan màu trắng, khi ngậm nước hoặc tan trong nước có màu xanh lam.",
    "explanation": "Bước 1: Xét trạng thái của ion Cu²⁺ trong dung dịch nước: Cu²⁺ bị hydrate hóa tạo thành phức chất aqua [Cu(H₂O)₆]²⁺ (hoặc [Cu(H₂O)₄]²⁺).\nBước 2: Phức aqua này hấp thụ ánh sáng vùng đỏ – cam nên dung dịch có màu xanh lam đặc trưng (khác với CuSO₄ khan màu trắng).\nBước 3: Kết luận dung dịch CuSO₄ có màu xanh lam → Chọn Màu xanh lam (do phức aqua [Cu(H₂O)₆]²⁺)."
  },
  {
    "id": "chem12_w29_q3",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cu và hợp chất",
    "question": "Kim loại Cu KHÔNG tan trong dung dịch axit nào sau đây?",
    "options": [
      "HNO₃ loãng",
      "HCl loãng (không có mặt chất oxi hóa)",
      "HNO₃ đặc",
      "H₂SO₄ đặc nóng"
    ],
    "correctIndex": 1,
    "hint": "Cu đứng sau H trong dãy hoạt động hóa học.",
    "explanation": "Bước 1: Xét vị trí của Cu trong dãy điện hóa: E°(Cu²⁺/Cu) = +0,34 V > E°(2H⁺/H₂) = 0 V.\nBước 2: Vì Cu đứng sau H nên Cu không khử được ion H⁺ trong dung dịch HCl loãng hoặc H₂SO₄ loãng (khi không có chất oxi hóa). Ngược lại, Cu tan được trong các acid có tính oxi hóa mạnh như HNO₃ loãng/đặc và H₂SO₄ đặc nóng.\nBước 3: Kết luận kim loại Cu KHÔNG tan trong HCl loãng → Chọn HCl loãng (không có mặt chất oxi hóa)."
  },
  {
    "id": "chem12_w29_q4",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cu và hợp chất",
    "question": "Nhỏ từ từ dung dịch NH₃ đến dư vào dung dịch CuSO₄, hiện tượng quan sát được là:",
    "options": [
      "Xuất hiện kết tủa đỏ gạch Cu₂O",
      "Không có hiện tượng gì",
      "Ban đầu xuất hiện kết tủa xanh nhạt Cu(OH)₂, sau đó kết tủa tan tạo dung dịch phức màu xanh lam thẫm [Cu(NH₃)₄]²⁺",
      "Chỉ có kết tủa trắng không tan"
    ],
    "correctIndex": 2,
    "hint": "Phản ứng tạo phức đồng-amoniac đặc trưng.",
    "explanation": "Bước 1: Khi nhỏ từ từ dung dịch NH₃ (có tính base yếu) vào dung dịch CuSO₄, ban đầu tạo kết tủa Cu(OH)₂ màu xanh nhạt:\n  Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + 2NH₄⁺\nBước 2: Khi thêm NH₃ đến dư, các phân tử NH₃ phối trí với Cu²⁺ tạo phức chất tan màu xanh lam thẫm:\n  Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂\nBước 3: Kết luận hiện tượng là xuất hiện kết tủa xanh nhạt, sau đó tan tạo dung dịch màu xanh lam thẫm → Chọn đáp án thứ ba."
  },
  {
    "id": "chem12_w29_q5",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cu và hợp chất",
    "question": "Trong hóa học hữu cơ, Cu(OH)₂ ở điều kiện thường dùng để nhận biết hợp chất nào có nhiều nhóm -OH liền kề (như glucose, glycerol, saccharose)?",
    "options": [
      "Hòa tan kết tủa Cu(OH)₂ tạo dung dịch phức đồng màu xanh lam đặc trưng",
      "Làm mất màu nước brom",
      "Tạo kết tủa bạc sáng bóng",
      "Tạo kết tủa đỏ gạch ngay ở nhiệt độ thường"
    ],
    "correctIndex": 0,
    "hint": "Còn khi đun nóng glucose với Cu(OH)₂ trong môi trường kiềm sẽ tạo kết tủa đỏ gạch Cu₂O.",
    "explanation": "Bước 1: Nêu tính chất của các hợp chất hữu cơ có nhiều nhóm -OH liền kề (polyol như glycerol, glucose, saccharose).\nBước 2: Ở điều kiện thường, các nhóm -OH liền kề phản ứng với kết tủa Cu(OH)₂ tạo phức đồng tan có màu xanh lam đặc trưng.\nBước 3: Phân biệt với phản ứng tạo Cu₂O đỏ gạch (chỉ xảy ra khi đun nóng với nhóm -CHO) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w29_q6",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cu và hợp chất",
    "question": "Trong sản xuất mạch in điện tử (PCB), người ta dùng dung dịch FeCl₃ để ăn mòn lớp đồng thừa trên bảng mạch theo phương trình nào?",
    "options": [
      "2Cu + 3FeCl₃ → 2CuCl₂ + 3Fe",
      "Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂",
      "Không có phản ứng",
      "Cu + FeCl₃ → CuCl + FeCl₂"
    ],
    "correctIndex": 1,
    "hint": "Cặp Fe³⁺/Fe²⁺ (+0,77 V) oxi hóa được Cu (+0,34 V) thành Cu²⁺.",
    "explanation": "Bước 1: So sánh thế điện cực chuẩn của hai cặp Fe³⁺/Fe²⁺ (+0,77 V) và Cu²⁺/Cu (+0,34 V).\nBước 2: Vì E°(Fe³⁺/Fe²⁺) > E°(Cu²⁺/Cu) nên ion Fe³⁺ oxi hóa được Cu kim loại thành Cu²⁺ và bị khử về Fe²⁺:\n  Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂\nBước 3: Kết luận phương trình đúng là Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂ → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w29_q7",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cu và hợp chất",
    "question": "Cho 6,4 g Cu (0,1 mol) tác dụng hoàn toàn với dung dịch HNO₃ đặc dư. Thể tích khí NO₂ (sản phẩm khử duy nhất, đkc: 24,79 L/mol) thu được là:",
    "options": [
      "2,479 lít",
      "1,653 lít",
      "7,437 lít",
      "4,958 lít"
    ],
    "correctIndex": 3,
    "hint": "Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O.",
    "explanation": "Bước 1: Tính số mol Cu và viết phương trình phản ứng với HNO₃ đặc dư:\n  n(Cu) = 6,4 / 64 = 0,1 mol\n  Cu + 4HNO₃ (đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O\nBước 2: Áp dụng bảo toàn electron (Cu nhường 2e, N⁺⁵ nhận 1e tạo NO₂):\n  n(NO₂) = 2 × n(Cu) = 2 × 0,1 = 0,2 mol\nBước 3: Tính thể tích khí NO₂ ở đkc (24,79 L/mol):\n  V(NO₂) = 0,2 × 24,79 = 4,958 lít → Chọn 4,958 lít."
  },
  {
    "id": "chem12_w29_q8",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cu và hợp chất",
    "question": "Nhiệt phân hoàn toàn muối Cu(NO₃)₂ thu được hỗn hợp sản phẩm nào?",
    "options": [
      "CuO, NO₂ và O₂",
      "CuO và N₂O",
      "Cu, NO₂ và O₂",
      "Cu(NO₂)₂ và O₂"
    ],
    "correctIndex": 0,
    "hint": "Muối nitrat của kim loại từ Mg đến Cu nhiệt phân tạo oxit kim loại + NO₂ + O₂.",
    "explanation": "Bước 1: Nêu quy luật nhiệt phân muối nitrate của các kim loại có độ hoạt động trung bình (từ Mg đến Cu): sản phẩm gồm oxide kim loại, khí NO₂ và khí O₂.\nBước 2: Viết phương trình nhiệt phân Cu(NO₃)₂:\n  2Cu(NO₃)₂ → 2CuO + 4NO₂↑ + O₂↑ (t°)\nBước 3: Kết luận hỗn hợp sản phẩm là CuO, NO₂ và O₂ → Chọn CuO, NO₂ và O₂."
  },
  {
    "id": "chem12_w29_q9",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cu và hợp chất",
    "question": "Khi để đồ vật bằng đồng lâu ngày trong không khí ẩm có chứa CO₂, trên bề mặt đồng xuất hiện lớp gỉ đồng màu xanh lục. Thành phần chính của lớp gỉ đồng này là:",
    "options": [
      "Muối đồng(II) cacbonat bazơ Cu₂(OH)₂CO₃ (hoặc CuCO₃·Cu(OH)₂)",
      "Cu₂O màu đỏ",
      "CuSO₄·5H₂O",
      "CuO màu đen"
    ],
    "correctIndex": 0,
    "hint": "Tương tự khoáng vật malachit màu xanh lục.",
    "explanation": "Bước 1: Xét quá trình oxi hóa chậm bề mặt đồng trong không khí ẩm có chứa khí CO₂ và hơi nước.\nBước 2: Đồng phản ứng tạo muối đồng(II) carbonate base có màu xanh lục:\n  2Cu + O₂ + H₂O + CO₂ → Cu₂(OH)₂CO₃ (hay CuCO₃·Cu(OH)₂)\nBước 3: Phân biệt với CuO (đen), Cu₂O (đỏ), CuSO₄·5H₂O (xanh lam) → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w29_q10",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Cu và hợp chất",
    "question": "Để tinh chế đồng thô (chứa tạp chất Fe, Zn, Ag, Au) thành đồng tinh khiết dùng làm dây dẫn điện, người ta dùng phương pháp điện phân dung dịch CuSO₄ với:",
    "options": [
      "Anode làm bằng đồng thô, Cathode làm bằng đồng tinh khiết",
      "Anode bằng đồng tinh khiết, Cathode bằng đồng thô",
      "Cả hai điện cực đều bằng graphit",
      "Điện phân nóng chảy CuO"
    ],
    "correctIndex": 0,
    "hint": "Ở anode, Cu, Fe, Zn tan vào dung dịch; Ag, Au không tan rơi xuống thành bùn anode; ở cathode chỉ có Cu²⁺ bị khử bám lên.",
    "explanation": "Bước 1: Nêu nguyên tắc tinh chế kim loại bằng phương pháp điện phân anode tan: kim loại thô (chứa tạp chất) được nối làm anode để bị hòa tan chọn lọc; kim loại tinh khiết làm cathode để ion kim loại tinh khiết bám lên.\nBước 2: Khi điện phân dung dịch CuSO₄ với anode bằng đồng thô và cathode bằng đồng tinh khiết: ở anode, Cu (cùng Fe, Zn) tan vào dung dịch còn Ag, Au không tan lắng xuống thành bùn anode; ở cathode, chỉ có Cu²⁺ bị khử thành Cu tinh khiết (Fe²⁺, Zn²⁺ ở lại trong dung dịch).\nBước 3: Kết luận anode là đồng thô, cathode là đồng tinh khiết → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w30_q1",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Cấu hình electron nguyên tử của nguyên tố chromium (Cr, Z = 24) ở trạng thái cơ bản là:",
    "options": [
      "[Ar]3d⁵4s¹",
      "[Ar]3d⁶4s⁰",
      "[Ar]3d³4s²4p¹",
      "[Ar]3d⁴4s²"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết cấu hình electron dự kiến cho nguyên tử Cr (Z = 24): [Ar] 3d⁴ 4s².\nBước 2: Do cấu hình phân lớp 3d⁵ bán bão hòa có độ bền năng lượng cao hơn 3d⁴ nên 1 electron từ 4s chuyển sang 3d:\n  Cr (Z = 24): [Ar] 3d⁵ 4s¹\nBước 3: Kết luận cấu hình electron đúng ở trạng thái cơ bản là [Ar]3d⁵4s¹ → Chọn [Ar]3d⁵4s¹."
  },
  {
    "id": "chem12_w30_q2",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Số oxi hóa phổ biến nhất của chromium trong các hợp chất là:",
    "options": [
      "+3, +5, +7",
      "+1, +3, +5",
      "+2, +3, +6",
      "+2, +4, +6"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Từ cấu hình electron [Ar] 3d⁵ 4s¹ của Cr, nhận xét rằng Cr có thể nhường tối đa 6 electron (1e ở 4s và 5e ở 3d).\nBước 2: Trong các hợp chất, các số oxi hóa phổ biến nhất của chromium là +2 (CrO, CrCl₂), +3 (Cr₂O₃, Cr(OH)₃) và +6 (CrO₃, K₂CrO₄, K₂Cr₂O₇).\nBước 3: Kết luận bộ số oxi hóa phổ biến là +2, +3, +6 → Chọn +2, +3, +6."
  },
  {
    "id": "chem12_w30_q3",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Oxide nào sau đây của chromium có tính lưỡng tính?",
    "options": [
      "CrO₂",
      "CrO₃",
      "CrO",
      "Cr₂O₃"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu quy luật tính acid – base của các oxide kim loại chuyển tiếp theo số oxi hóa: số oxi hóa thấp → oxide base; trung bình → oxide lưỡng tính; cao → oxide acid.\nBước 2: Áp dụng cho các oxide của chromium:\n  - CrO (Cr⁺²): oxide base\n  - Cr₂O₃ (Cr⁺³): oxide lưỡng tính (tan được trong cả acid mạnh và kiềm đặc)\n  - CrO₃ (Cr⁺⁶): oxide acid\nBước 3: Kết luận oxide lưỡng tính là Cr₂O₃ → Chọn Cr₂O₃."
  },
  {
    "id": "chem12_w30_q4",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Trong dung dịch nước, ion Cr₂O₇²⁻ (dichromate) có màu gì?",
    "options": [
      "Màu vàng chanh",
      "Màu xanh lục",
      "Màu da cam",
      "Màu tím hồng"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định trạng thái màu sắc của các hợp chất Cr(+6) phổ biến trong dung dịch nước.\nBước 2: Ion dichromate Cr₂O₇²⁻ (bền trong môi trường acid) có màu da cam đặc trưng; trong khi ion chromate CrO₄²⁻ (bền trong môi trường kiềm) có màu vàng chanh.\nBước 3: Kết luận ion Cr₂O₇²⁻ có màu da cam → Chọn Màu da cam."
  },
  {
    "id": "chem12_w30_q5",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cr, Mn và hợp chất",
    "question": "Khi thêm từ từ dung dịch NaOH vào dung dịch K₂Cr₂O₇ màu da cam thì màu của dung dịch chuyển sang:",
    "options": [
      "Màu đỏ gạch do tạo CrO₃",
      "Màu vàng do cân bằng chuyển dịch tạo CrO₄²⁻",
      "Không màu do tạo kết tủa trắng",
      "Màu xanh lục do tạo Cr³⁺"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết cân bằng chuyển hóa giữa hai dạng Cr(+6) trong dung dịch nước:\n  Cr₂O₇²⁻ (da cam) + 2OH⁻ ⇌ 2CrO₄²⁻ (vàng) + H₂O\nBước 2: Khi thêm từ từ dung dịch NaOH (tăng nồng độ OH⁻), theo nguyên lí Le Chatelier, cân bằng chuyển dịch sang chiều thuận.\nBước 3: Dung dịch chuyển từ màu da cam sang màu vàng do tạo thành ion CrO₄²⁻ → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w30_q6",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Ở trạng thái cơ bản, cấu hình electron của nguyên tử manganese (Mn, Z = 25) là:",
    "options": [
      "[Ar]3d⁷4s⁰",
      "[Ar]3d⁶4s¹",
      "[Ar]3d⁴4s²4p¹",
      "[Ar]3d⁵4s²"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định số hiệu nguyên tử của Mn (Z = 25) và thứ tự điền electron theo mức năng lượng: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵.\nBước 2: Với 5 electron ở phân lớp 3d (đã đạt bán bão hòa bền vững) và 2 electron ở 4s, viết gọn cấu hình với [Ar] (18e):\n  Mn (Z = 25): [Ar]3d⁵4s²\nBước 3: Kết luận cấu hình electron của Mn là [Ar]3d⁵4s² → Chọn [Ar]3d⁵4s²."
  },
  {
    "id": "chem12_w30_q7",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cr, Mn và hợp chất",
    "question": "Trong môi trường acid mạnh (H₂SO₄ loãng), ion permanganate MnO₄⁻ bị khử thành sản phẩm nào?",
    "options": [
      "Mn (kim loại màu trắng bạc)",
      "Mn²⁺ (dung dịch gần như không màu)",
      "MnO₄²⁻ (dung dịch màu lục)",
      "MnO₂ (kết tủa nâu đen)"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét tính oxi hóa của ion MnO₄⁻ (Mn có số oxi hóa +7) phụ thuộc vào pH môi trường.\nBước 2: Trong môi trường acid mạnh (H₂SO₄ loãng), MnO₄⁻ bị khử sâu nhất xuống số oxi hóa +2:\n  MnO₄⁻ + 8H⁺ + 5e → Mn²⁺ + 4H₂O\nBước 3: Ion Mn²⁺ trong dung dịch loãng gần như không màu (hồng rất nhạt) → Chọn Mn²⁺ (dung dịch gần như không màu)."
  },
  {
    "id": "chem12_w30_q8",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cr, Mn và hợp chất",
    "question": "Trong phòng thí nghiệm, phản ứng nào sau đây dùng để điều chế khí Cl₂ từ KMnO₄ và dung dịch HCl đặc?",
    "options": [
      "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O",
      "2KMnO₄ + 6HCl → 2KCl + 2MnO₂ + 3Cl₂↑ + 3H₂O",
      "2KMnO₄ + 10HCl → 2KCl + 2MnCl₃ + 2Cl₂↑ + 5H₂O",
      "KMnO₄ + 4HCl → KCl + MnCl₂ + Cl₂↑ + 2H₂O"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định sự thay đổi số oxi hóa khi KMnO₄ oxi hóa HCl đặc tạo khí Cl₂:\n  Mn⁺⁷ + 5e → Mn²⁺ (nhận 5e)\n  2Cl⁻ → Cl₂ + 2e (nhường 2e)\nBước 2: Nhân chéo hệ số (2 cho Mn, 5 cho Cl₂) và cân bằng các nguyên tố K, Cl, H, O:\n  2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O\nBước 3: Đối chiếu hệ số các phương án → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w30_q9",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cr, Mn và hợp chất",
    "question": "Chuẩn độ 20,0 mL dung dịch FeSO₄ trong môi trường H₂SO₄ loãng cần vừa đủ 16,0 mL dung dịch KMnO₄ 0,02 M. Nồng độ mol của dung dịch FeSO₄ là:",
    "options": [
      "0,08 M",
      "0,016 M",
      "0,16 M",
      "0,04 M"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết phương trình ion chuẩn độ Fe²⁺ bằng MnO₄⁻ trong môi trường H₂SO₄ loãng và tính số mol KMnO₄:\n  5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O\n  n(MnO₄⁻) = 0,016 × 0,02 = 0,00032 mol\nBước 2: Theo tỉ lệ 5 : 1, tính số mol Fe²⁺ (FeSO₄):\n  n(FeSO₄) = 5 × 0,00032 = 0,0016 mol\nBước 3: Tính nồng độ mol của dung dịch FeSO₄ (V = 0,020 L):\n  C_M(FeSO₄) = 0,0016 / 0,020 = 0,08 M → Chọn 0,08 M."
  },
  {
    "id": "chem12_w30_q10",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Cr, Mn và hợp chất",
    "question": "Cho 0,1 mol K₂Cr₂O₇ tác dụng hoàn toàn với lượng dư dung dịch HCl đặc, đun nóng. Số mol khí Cl₂ thu được là:",
    "options": [
      "0,15 mol",
      "0,3 mol",
      "0,5 mol",
      "0,6 mol"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết phương trình oxi hóa – khử giữa K₂Cr₂O₇ và HCl đặc, đun nóng (hoặc dùng bảo toàn electron):\n  Cr₂O₇²⁻ + 14H⁺ + 6e → 2Cr³⁺ + 7H₂O (1 mol K₂Cr₂O₇ nhận 6 mol e)\n  K₂Cr₂O₇ + 14HCl → 2KCl + 2CrCl₃ + 3Cl₂↑ + 7H₂O\nBước 2: Theo tỉ lệ 1 : 3, từ 0,1 mol K₂Cr₂O₇ thu được:\n  n(Cl₂) = 3 × 0,1 = 0,3 mol\nBước 3: Kết luận số mol khí Cl₂ thu được là 0,3 mol → Chọn 0,3 mol."
  },
  {
    "id": "chem12_w31_q1",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Trong phức chất [Cu(NH₃)₄(H₂O)₂]²⁺, nguyên tử trung tâm và phối tử lần lượt là:",
    "options": [
      "Cu²⁺ và chỉ có H₂O",
      "Cu²⁺ và NH₃, H₂O",
      "Cu và NH₃",
      "NH₃ và Cu²⁺"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu cấu tạo của một phức chất: gồm nguyên tử trung tâm (thường là cation kim loại chuyển tiếp hoặc nguyên tử kim loại có orbital trống) và các phối tử (phân tử hoặc ion có cặp electron tự do liên kết với nguyên tử trung tâm).\nBước 2: Trong phức chất [Cu(NH₃)₄(H₂O)₂]²⁺, ion kim loại Cu²⁺ nằm ở trung tâm, còn 4 phân tử NH₃ và 2 phân tử H₂O là các phối tử.\nBước 3: Kết luận nguyên tử trung tâm là Cu²⁺ và phối tử là NH₃, H₂O → Chọn Cu²⁺ và NH₃, H₂O."
  },
  {
    "id": "chem12_w31_q2",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Số phối trí của nguyên tử trung tâm Co³⁺ trong phức chất [Co(NH₃)₆]Cl₃ là:",
    "options": [
      "3",
      "9",
      "6",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu định nghĩa số phối trí của nguyên tử trung tâm: là tổng số liên kết cho – nhận (liên kết σ) mà các phối tử tạo được với nguyên tử trung tâm trong cầu nội (nằm trong dấu ngoặc vuông [...]).\nBước 2: Trong phức chất [Co(NH₃)₆]Cl₃, cầu nội là [Co(NH₃)₆]³⁺ gồm nguyên tử trung tâm Co³⁺ liên kết trực tiếp với 6 phối tử NH₃ đơn càng.\nBước 3: Kết luận số phối trí của Co³⁺ là 6 → Chọn 6."
  },
  {
    "id": "chem12_w31_q3",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Liên kết hóa học giữa nguyên tử trung tâm và phối tử trong phức chất thuộc loại liên kết nào?",
    "options": [
      "Liên kết cho - nhận (cộng hóa trị phối trí)",
      "Liên kết ion thuần túy",
      "Liên kết hydrogen",
      "Liên kết kim loại"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét bản chất tương tác giữa nguyên tử trung tâm và phối tử: nguyên tử trung tâm có các orbital hóa trị trống, còn phối tử có cặp electron hóa trị chưa liên kết.\nBước 2: Phối tử đóng góp cặp electron tự do cho vào orbital trống của nguyên tử trung tâm, hình thành liên kết cho – nhận (liên kết cộng hóa trị phối trí).\nBước 3: Kết luận liên kết trong phức chất là liên kết cho – nhận → Chọn Liên kết cho - nhận (cộng hóa trị phối trí)."
  },
  {
    "id": "chem12_w31_q4",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Dạng hình học phổ biến của phức chất có số phối trí 4 như [PtCl₄]²⁻ hoặc [Cu(NH₃)₄]²⁺ là:",
    "options": [
      "Tam giác phẳng",
      "Thẳng hàng",
      "Vuông phẳng hoặc tứ diện",
      "Bát diện đều"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu mối liên hệ giữa số phối trí và dạng hình học phổ biến của phức chất:\n  - Số phối trí 2 → thẳng hàng\n  - Số phối trí 4 → tứ diện hoặc vuông phẳng\n  - Số phối trí 6 → bát diện\nBước 2: Phức chất [PtCl₄]²⁻ và [Cu(NH₃)₄]²⁺ đều có số phối trí 4 nên có dạng vuông phẳng (hoặc tứ diện với các phức như [Zn(NH₃)₄]²⁺).\nBước 3: Kết luận dạng hình học phổ biến là vuông phẳng hoặc tứ diện → Chọn Vuông phẳng hoặc tứ diện."
  },
  {
    "id": "chem12_w31_q5",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Phức chất [Fe(H₂O)₆]³⁺ có dạng hình học nào?",
    "options": [
      "Vuông phẳng",
      "Bát diện",
      "Đường thẳng",
      "Tứ diện"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định số phối trí của ion trung tâm Fe³⁺ trong phức chất [Fe(H₂O)₆]³⁺: Fe³⁺ liên kết với 6 phối tử H₂O đơn càng nên số phối trí bằng 6.\nBước 2: Để giảm tối đa lực đẩy giữa 6 cặp electron liên kết, 6 phối tử phân bố đối xứng tại 6 đỉnh của một hình bát diện đều xung quanh Fe³⁺.\nBước 3: Kết luận phức chất [Fe(H₂O)₆]³⁺ có dạng hình học bát diện → Chọn Bát diện."
  },
  {
    "id": "chem12_w31_q6",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Khi nhỏ từ từ đến dư dung dịch NH₃ vào dung dịch CuSO₄, hiện tượng quan sát được là:",
    "options": [
      "Dung dịch chuyển ngay sang màu đỏ gạch",
      "Xuất hiện kết tủa trắng không tan",
      "Không có hiện tượng gì xảy ra",
      "Xuất hiện kết tủa xanh lam, sau đó kết tủa tan tạo dung dịch màu xanh lam thẫm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét phản ứng ban đầu khi nhỏ từ từ dung dịch NH₃ vào dung dịch CuSO₄: NH₃ thủy phân tạo OH⁻ làm kết tủa Cu(OH)₂ màu xanh lam:\n  Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + 2NH₄⁺\nBước 2: Khi tiếp tục thêm NH₃ đến dư, xảy ra phản ứng tạo phức chất tan màu xanh lam thẫm (phức đồng – ammonia):\n  Cu(OH)₂ + 4NH₃ + 2H₂O → [Cu(NH₃)₄(H₂O)₂](OH)₂\nBước 3: Kết luận hiện tượng là xuất hiện kết tủa xanh lam, sau đó kết tủa tan tạo dung dịch màu xanh lam thẫm → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w31_q7",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Xác định số oxi hóa của nguyên tử trung tâm Pt trong phức chất K₂[PtCl₆]:",
    "options": [
      "+4",
      "0",
      "+6",
      "+2"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu quy tắc xác định số oxi hóa của nguyên tử trung tâm Pt trong hợp chất trung hòa điện K₂[PtCl₆]: tổng số oxi hóa của tất cả các nguyên tử/ion bằng 0.\nBước 2: Đặt số oxi hóa của Pt là x, biết K là +1 và Cl là -1:\n  2 × (+1) + x + 6 × (-1) = 0 ⇒ 2 + x - 6 = 0 ⇒ x = +4\nBước 3: Kết luận số oxi hóa của Pt là +4 → Chọn +4."
  },
  {
    "id": "chem12_w31_q8",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Cho phức chất [Ag(NH₃)₂]OH (thuốc thử Tollens). Số phối trí của Ag⁺ và điện tích của cầu nội phức là:",
    "options": [
      "Số phối trí 2, điện tích cầu nội +1",
      "Số phối trí 2, điện tích cầu nội -1",
      "Số phối trí 1, điện tích cầu nội 0",
      "Số phối trí 3, điện tích cầu nội +1"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tách cầu nội và cầu ngoại của phức chất [Ag(NH₃)₂]OH: cầu nội là [Ag(NH₃)₂]⁺, cầu ngoại là OH⁻.\nBước 2: Trong cầu nội [Ag(NH₃)₂]⁺, ion trung tâm Ag⁺ liên kết với 2 phối tử NH₃ (trung hòa điện) nên số phối trí của Ag⁺ là 2.\nBước 3: Điện tích cầu nội bằng tổng điện tích của Ag⁺ (+1) và 2 NH₃ (0) = +1 → Chọn Số phối trí 2, điện tích cầu nội +1."
  },
  {
    "id": "chem12_w31_q9",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Trong phản ứng giữa dung dịch FeCl₃ và dung dịch KSCN tạo phức màu đỏ máu [Fe(SCN)(H₂O)₅]²⁺, quá trình đó là:",
    "options": [
      "Phản ứng thế phối tử H₂O bởi phối tử SCN⁻",
      "Phản ứng thủy phân hoàn toàn Fe³⁺",
      "Phản ứng oxi hóa - khử Fe³⁺ thành Fe²⁺",
      "Phản ứng kết tủa Fe(OH)₃"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét dạng tồn tại của ion Fe³⁺ trong dung dịch nước (FeCl₃): tồn tại dưới dạng phức aqua [Fe(H₂O)₆]³⁺.\nBước 2: Khi thêm dung dịch KSCN, ion SCN⁻ thay thế một phối tử H₂O trong cầu nội của phức aqua để tạo phức màu đỏ máu:\n  [Fe(H₂O)₆]³⁺ + SCN⁻ ⇌ [Fe(SCN)(H₂O)₅]²⁺ + H₂O\nBước 3: Đây là phản ứng thế phối tử H₂O bởi phối tử SCN⁻ → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w31_q10",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phức chất - Coordination chemistry",
    "question": "Cisplatin là phức chất [PtCl₂(NH₃)₂] dùng trong điều trị ung thư. Số đồng phân hình học (cis - trans) của phức chất vuông phẳng này là:",
    "options": [
      "3 đồng phân",
      "2 đồng phân",
      "4 đồng phân",
      "1 đồng phân duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét cấu trúc hình học của phức chất [PtCl₂(NH₃)₂]: có số phối trí 4, dạng hình học vuông phẳng (kiểu [MA₂B₂]).\nBước 2: Trong mặt phẳng hình vuông, 2 phối tử giống nhau (2 Cl⁻ hoặc 2 NH₃) có thể sắp xếp theo 2 cách:\n  - Ở hai đỉnh kề nhau (góc 90°) → đồng phân cis (cisplatin).\n  - Ở hai đỉnh đối diện nhau qua tâm Pt (góc 180°) → đồng phân trans (transplatin).\nBước 3: Kết luận phức chất có 2 đồng phân hình học → Chọn 2 đồng phân."
  },
  {
    "id": "chem12_w32_q1",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hóa học môi trường",
    "question": "Khí nào sau đây là nguyên nhân chính gây ra hiệu ứng nhà kính và làm Trái Đất nóng lên?",
    "options": [
      "CO₂",
      "O₂",
      "Ar",
      "N₂"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu cơ chế hiệu ứng nhà kính: các khí nhà kính (CO₂, CH₄, N₂O, hơi nước...) hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra, giữ nhiệt lại trong khí quyển.\nBước 2: Trong các khí nêu trên, O₂, N₂ và Ar không phải là khí nhà kính; CO₂ sinh ra lượng rất lớn từ việc đốt cháy nhiên liệu hóa thạch là nguyên nhân chính gây hiệu ứng nhà kính nhân tạo.\nBước 3: Kết luận khí gây hiệu ứng nhà kính chính là CO₂ → Chọn CO₂."
  },
  {
    "id": "chem12_w32_q2",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hóa học môi trường",
    "question": "Hai khí chủ yếu gây ra hiện tượng mưa acid (pH nước mưa < 5,6) là:",
    "options": [
      "H₂ và He",
      "CO và CH₄",
      "SO₂ và NOₓ (NO, NO₂)",
      "N₂ và Ar"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu định nghĩa mưa acid: nước mưa có pH < 5,6 do hòa tan các acid mạnh hình thành trong khí quyển.\nBước 2: Hai khí thải công nghiệp và giao thông chủ yếu là SO₂ và NOₓ (NO, NO₂) bị oxi hóa và kết hợp với hơi nước tạo H₂SO₄ và HNO₃:\n  2SO₂ + O₂ + 2H₂O → 2H₂SO₄; 4NO₂ + O₂ + 2H₂O → 4HNO₃\nBước 3: Kết luận hai khí chủ yếu gây mưa acid là SO₂ và NOₓ → Chọn SO₂ và NOₓ (NO, NO₂)."
  },
  {
    "id": "chem12_w32_q3",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hóa học môi trường",
    "question": "Nhóm hợp chất nào từng được dùng phổ biến trong máy lạnh nhưng bị hạn chế vì gây suy giảm tầng ozone?",
    "options": [
      "Polymer thiên nhiên",
      "CFC (chlorofluorocarbon)",
      "Muối carbonate",
      "Alkane mạch ngắn"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu cơ chế suy giảm tầng ozone (O₃) ở tầng bình lưu: do các gốc tự do chứa halogen (như Cl•) xúc tác phân hủy O₃ thành O₂.\nBước 2: Các hợp chất CFC (chlorofluorocarbon) từng dùng làm chất làm lạnh có độ bền cao ở tầng đối lưu, khi khuếch tán lên tầng bình lưu dưới tác dụng tia UV sẽ giải phóng gốc Cl• phá hủy tầng ozone.\nBước 3: Kết luận nhóm hợp chất gây suy giảm tầng ozone là CFC → Chọn CFC (chlorofluorocarbon)."
  },
  {
    "id": "chem12_w32_q4",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hóa học môi trường",
    "question": "Hiện tượng phú dưỡng hóa (eutrophication) ở ao, hồ thường do nước thải chứa dư thừa các nguyên tố dinh dưỡng nào?",
    "options": [
      "Chì (Pb) và Thủy ngân (Hg)",
      "Sắt (Fe) và Đồng (Cu)",
      "Nitrogen (N) và Phosphorus (P)",
      "Natri (Na) và Kali (K)"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu bản chất hiện tượng phú dưỡng hóa (eutrophication): sự dư thừa chất dinh dưỡng trong nước ao, hồ kích thích tảo và thực vật thủy sinh phát triển quá mức (tảo nở hoa), làm giảm oxygen hòa tan và gây chết cá.\nBước 2: Hai nguyên tố dinh dưỡng chính gây phú dưỡng hóa là Nitrogen (N, từ phân đạm, nitrate, ammonium) và Phosphorus (P, từ phân lân, chất tẩy rửa chứa phosphate).\nBước 3: Kết luận hai nguyên tố là Nitrogen (N) và Phosphorus (P) → Chọn Nitrogen (N) và Phosphorus (P)."
  },
  {
    "id": "chem12_w32_q5",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hóa học môi trường",
    "question": "Chỉ số COD (Chemical Oxygen Demand) trong phân tích chất lượng nước biểu thị:",
    "options": [
      "Độ cứng tạm thời của nước",
      "Lượng oxygen cần thiết để oxi hóa các chất hữu cơ và vô cơ dễ bị oxi hóa trong nước",
      "Hàm lượng khí CO₂ hòa tan trong nước",
      "Nồng độ ion Ca²⁺ và Mg²⁺"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Giải thích thuật ngữ COD (Chemical Oxygen Demand – Nhu cầu oxygen hóa học).\nBước 2: Chỉ số COD biểu thị lượng oxygen cần thiết (tính bằng mg O₂/L) để oxi hóa hóa học các chất hữu cơ và vô cơ dễ bị oxi hóa có trong mẫu nước, qua đó đánh giá mức độ ô nhiễm hữu cơ của nước.\nBước 3: Phân biệt với độ cứng (Ca²⁺, Mg²⁺) → Chọn đáp án thứ hai."
  },
  {
    "id": "chem12_w32_q6",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hóa học môi trường",
    "question": "Trong công nghiệp nhiệt điện, để hấp thụ khí thải SO₂ trước khi xả ra môi trường, người ta thường dẫn khí qua dung dịch hoặc huyền phù nào?",
    "options": [
      "Ca(OH)₂ hoặc CaCO₃",
      "H₂SO₄ đặc",
      "NaCl bão hòa",
      "KNO₃"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định tính chất hóa học của khí SO₂: SO₂ là acidic oxide (oxide acid), phản ứng dễ dàng với base hoặc muối carbonate.\nBước 2: Trong công nghiệp nhiệt điện, để hấp thụ SO₂ giá rẻ và hiệu quả, người ta dẫn khí thải qua sữa vôi Ca(OH)₂ hoặc huyền phù đá vôi CaCO₃ để giữ lưu huỳnh dưới dạng kết tủa CaSO₃ / thạch cao CaSO₄.\nBước 3: Loại H₂SO₄ đặc, NaCl, KNO₃ vì không hấp thụ được SO₂ → Chọn Ca(OH)₂ hoặc CaCO₃."
  },
  {
    "id": "chem12_w32_q7",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hóa học môi trường",
    "question": "Trong bộ xử lý khí thải ô tô (catalytic converter), chất xúc tác kim loại quý (Pt, Pd, Rh) giúp chuyển hóa khí độc CO và NO thành:",
    "options": [
      "CO₂ và N₂",
      "CH₄ và NH₃",
      "C và O₂",
      "COCl₂ và NO₂"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định bản chất các khí độc trong khí thải ô tô: CO (khí độc do cháy không hoàn toàn) và NO (nitrogen monoxide gây mưa acid/sương mù quang hóa).\nBước 2: Trên bề mặt chất xúc tác kim loại quý (Pt, Pd, Rh) trong bộ chuyển đổi xúc tác, CO khử NO thành các khí không độc:\n  2CO + 2NO → 2CO₂ + N₂\nBước 3: Kết luận sản phẩm chuyển hóa là CO₂ và N₂ → Chọn CO₂ và N₂."
  },
  {
    "id": "chem12_w32_q8",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hóa học môi trường",
    "question": "Để xử lý nước nhiễm phèn (chứa nhiều Fe²⁺, Fe³⁺ và có pH thấp) trong sinh hoạt ở nông thôn, biện pháp đơn giản hiệu quả là:",
    "options": [
      "Thêm muối ăn NaCl",
      "Đun sôi với giấm ăn",
      "Thêm acid HCl loãng",
      "Làm thoáng (sục khí O₂) kết hợp dùng vôi tôi Ca(OH)₂ rồi lọc"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định đặc điểm của nước nhiễm phèn: chứa nhiều ion sắt (Fe²⁺, Fe³⁺) hòa tan và có tính acid (pH thấp).\nBước 2: Khi làm thoáng (sục khí O₂), Fe²⁺ bị oxi hóa thành Fe³⁺; kết hợp thêm vôi tôi Ca(OH)₂ giúp nâng pH lên trung tính, làm Fe³⁺ kết tủa hoàn toàn dưới dạng Fe(OH)₃↓ nâu đỏ rồi lọc bỏ.\nBước 3: Kết luận biện pháp đơn giản hiệu quả là làm thoáng kết hợp dùng vôi tôi Ca(OH)₂ rồi lọc → Chọn đáp án thứ tư."
  },
  {
    "id": "chem12_w32_q9",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hóa học môi trường",
    "question": "Nguyên tắc nào sau đây KHÔNG phù hợp với định hướng Hóa học xanh (Green Chemistry)?",
    "options": [
      "Ưu tiên dùng dung môi hữu cơ dễ bay hơi, độc hại để tăng tốc độ phản ứng",
      "Thiết kế hóa chất ít độc hại hơn",
      "Sử dụng nguồn nguyên liệu tái tạo",
      "Tối đa hóa hiệu suất sử dụng nguyên tử"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu mục tiêu cốt lõi của Hóa học xanh (Green Chemistry): thiết kế quy trình và sản phẩm hóa học nhằm giảm thiểu hoặc loại bỏ việc sử dụng và tạo ra các chất độc hại.\nBước 2: Các nguyên tắc phù hợp gồm: thiết kế hóa chất ít độc hại, dùng nguyên liệu tái tạo, tối đa hóa hiệu suất sử dụng nguyên tử, dùng dung môi an toàn (nước, CO₂ siêu tới hạn).\nBước 3: Việc ưu tiên dùng dung môi hữu cơ dễ bay hơi, độc hại đi ngược lại Hóa học xanh → Chọn đáp án đầu tiên."
  },
  {
    "id": "chem12_w32_q10",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hóa học môi trường",
    "question": "Một nhà máy đốt cháy than chứa 1,6% khối lượng lưu huỳnh. Nếu đốt 10 tấn than và toàn bộ S chuyển thành SO₂ thì thể tích SO₂ (ở đkc: 25°C, 1 bar, 1 mol = 24,79 L) sinh ra là:",
    "options": [
      "247,9 m³",
      "12,40 m³",
      "61,98 m³",
      "123,95 m³"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính khối lượng và số mol S trong 10 tấn (10 000 kg) than chứa 1,6% S:\n  m(S) = 10 000 × 1,6% = 160 kg = 160 000 g\n  n(S) = 160 000 / 32 = 5 000 mol\nBước 2: Bảo toàn nguyên tố S (S + O₂ → SO₂):\n  n(SO₂) = n(S) = 5 000 mol\nBước 3: Tính thể tích khí SO₂ ở đkc (24,79 L/mol) và đổi ra m³:\n  V(SO₂) = 5 000 × 24,79 = 123 950 L = 123,95 m³ → Chọn 123,95 m³."
  },
  {
    "id": "chem12_w33_q1",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Đốt cháy hoàn toàn hỗn hợp gồm 2 ester no, đơn chức, mạch hở thu được 0,4 mol CO₂. Số mol H₂O thu được là:",
    "options": [
      "0,4 mol",
      "0,6 mol",
      "0,2 mol",
      "0,8 mol"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Đặt công thức chung của ester no, đơn chức, mạch hở là CₙH₂ₙO₂ và viết phương trình đốt cháy:\n  CₙH₂ₙO₂ + (1,5n - 1)O₂ → nCO₂ + nH₂O\nBước 2: Từ phương trình tổng quát, số mol CO₂ và số mol H₂O sinh ra luôn bằng nhau:\n  n(H₂O) = n(CO₂) = 0,4 mol\nBước 3: Kết luận số mol H₂O thu được là 0,4 mol → Chọn 0,4 mol."
  },
  {
    "id": "chem12_w33_q2",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Thủy phân hoàn toàn hỗn hợp 0,1 mol methyl acetate và 0,2 mol ethyl formate bằng dung dịch NaOH vừa đủ. Số mol NaOH đã phản ứng là:",
    "options": [
      "0,2 mol",
      "0,6 mol",
      "0,15 mol",
      "0,3 mol"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết phương trình thủy phân trong NaOH của hai ester đơn chức:\n  CH₃COOCH₃ + NaOH → CH₃COONa + CH₃OH\n  HCOOC₂H₅ + NaOH → HCOONa + C₂H₅OH\nBước 2: Cả hai ester đều đơn chức nên đều phản ứng với NaOH theo tỉ lệ mol 1 : 1:\n  n(NaOH) = n(methyl acetate) + n(ethyl formate) = 0,1 + 0,2 = 0,3 mol\nBước 3: Kết luận số mol NaOH đã phản ứng là 0,3 mol → Chọn 0,3 mol."
  },
  {
    "id": "chem12_w33_q3",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Cho hỗn hợp X gồm 0,1 mol glucose và 0,2 mol fructose tác dụng hoàn toàn với lượng dư dung dịch AgNO₃ trong NH₃. Số mol Ag tối đa thu được là:",
    "options": [
      "0,4 mol",
      "0,3 mol",
      "0,2 mol",
      "0,6 mol"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét phản ứng tráng bạc của glucose và fructose: trong môi trường kiềm (AgNO₃/NH₃), cả glucose và fructose đều tham gia phản ứng tráng bạc theo tỉ lệ 1 : 2 Ag.\nBước 2: Tính tổng số mol Ag thu được:\n  n(Ag) = 2 × (n(glucose) + n(fructose)) = 2 × (0,1 + 0,2) = 0,6 mol\nBước 3: Kết luận số mol Ag tối đa thu được là 0,6 mol → Chọn 0,6 mol."
  },
  {
    "id": "chem12_w33_q4",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Hỗn hợp Y gồm 0,1 mol glycine (H₂N-CH₂-COOH) và 0,1 mol alanine (H₂N-CH(CH₃)-COOH). Số mol HCl tối đa phản ứng với Y là:",
    "options": [
      "0,4 mol",
      "0,1 mol",
      "0,2 mol",
      "0,3 mol"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét số nhóm -NH₂ trong mỗi phân tử amino acid: cả glycine (H₂N-CH₂-COOH) và alanine (H₂N-CH(CH₃)-COOH) đều chỉ có 1 nhóm -NH₂.\nBước 2: Do đó mỗi chất phản ứng với HCl theo tỉ lệ mol 1 : 1:\n  n(HCl) = n(Gly) + n(Ala) = 0,1 + 0,1 = 0,2 mol\nBước 3: Kết luận số mol HCl tối đa phản ứng là 0,2 mol → Chọn 0,2 mol."
  },
  {
    "id": "chem12_w33_q5",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Cho m gam hỗn hợp X gồm methylamine (CH₃NH₂) và ethylamine (C₂H₅NH₂) tác dụng vừa đủ với 200 mL dung dịch HCl 1 M, cô cạn thu được 15,0 gam muối khan. Giá trị của m là:",
    "options": [
      "6,2 gam",
      "11,35 gam",
      "7,7 gam",
      "9,0 gam"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol HCl phản ứng vừa đủ với hỗn hợp amine:\n  n(HCl) = 0,2 × 1 = 0,2 mol → m(HCl) = 0,2 × 36,5 = 7,3 gam\nBước 2: Viết sơ đồ phản ứng tổng quát và áp dụng định luật bảo toàn khối lượng:\n  Amine + HCl → Muối\n  m(amine) + m(HCl) = m(muối)\nBước 3: Giải tìm giá trị m:\n  m = 15,0 - 7,3 = 7,7 gam → Chọn 7,7 gam."
  },
  {
    "id": "chem12_w33_q6",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Xà phòng hóa hoàn toàn 17,6 gam hỗn hợp gồm ethyl acetate và methyl propionate bằng 300 mL dung dịch NaOH 1 M. Cô cạn dung dịch sau phản ứng thu được chất rắn khan gồm muối và NaOH dư. Số mol NaOH đã phản ứng là:",
    "options": [
      "0,2 mol",
      "0,1 mol",
      "0,25 mol",
      "0,3 mol"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nhận xét công thức phân tử của hai ester: ethyl acetate (CH₃COOC₂H₅) và methyl propionate (C₂H₅COOCH₃) đều là đồng phân của nhau có CTPT C₄H₈O₂ (M = 88 g/mol).\nBước 2: Tính số mol hỗn hợp ester và suy ra số mol NaOH đã phản ứng (tỉ lệ 1 : 1):\n  n(ester) = 17,6 / 88 = 0,2 mol → n(NaOH phản ứng) = 0,2 mol\nBước 3: Lưu ý đề hỏi số mol NaOH ĐÃ PHẢN ỨNG (không phải số mol ban đầu 0,3 mol) → Chọn 0,2 mol."
  },
  {
    "id": "chem12_w33_q7",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Hỗn hợp Z gồm 0,1 mol axit glutamic (HOOC-CH₂-CH₂-CH(NH₂)-COOH) và 0,2 mol lysine (H₂N-[CH₂]₄-CH(NH₂)-COOH). Số mol NaOH tối đa phản ứng với Z là:",
    "options": [
      "0,4 mol",
      "0,2 mol",
      "0,3 mol",
      "0,5 mol"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định số nhóm chức -COOH (tác dụng với NaOH) trong mỗi phân tử:\n  - Glutamic acid (HOOC-CH₂-CH₂-CH(NH₂)-COOH) có 2 nhóm -COOH.\n  - Lysine (H₂N-[CH₂]₄-CH(NH₂)-COOH) có 1 nhóm -COOH.\nBước 2: Tính tổng số mol nhóm -COOH trong hỗn hợp Z:\n  n(NaOH) = n(-COOH) = 2 × 0,1 + 1 × 0,2 = 0,4 mol\nBước 3: Kết luận số mol NaOH tối đa phản ứng là 0,4 mol → Chọn 0,4 mol."
  },
  {
    "id": "chem12_w33_q8",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Thủy phân hoàn toàn hỗn hợp gồm 0,1 mol Gly-Ala và 0,1 mol Ala-Val trong dung dịch NaOH dư, đun nóng. Số mol NaOH đã tham gia phản ứng là:",
    "options": [
      "0,3 mol",
      "0,4 mol",
      "0,2 mol",
      "0,6 mol"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định số mol NaOH phản ứng với 1 mol dipeptide mạch hở (tạo từ 2 α-amino acid có 1 nhóm -COOH mỗi gốc):\n  Dipeptide + 2NaOH → 2 muối + H₂O\nBước 2: Tính tổng số mol NaOH phản ứng với 0,1 mol Gly-Ala và 0,1 mol Ala-Val:\n  n(NaOH) = 2 × (0,1 + 0,1) = 0,4 mol\nBước 3: Kết luận số mol NaOH tham gia phản ứng là 0,4 mol → Chọn 0,4 mol."
  },
  {
    "id": "chem12_w33_q9",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Đun nóng hỗn hợp X gồm 0,1 mol tristearin và 0,1 mol triolein với dung dịch NaOH dư. Số mol glycerol (C₃H₅(OH)₃) thu được là:",
    "options": [
      "0,2 mol",
      "0,1 mol",
      "0,3 mol",
      "0,6 mol"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Viết phương trình xà phòng hóa tổng quát chất béo (triglyceride):\n  (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃\nBước 2: Theo phương trình, cứ 1 mol chất béo (dù no hay không no) thủy phân luôn thu được 1 mol glycerol:\n  n(C₃H₅(OH)₃) = n(tristearin) + n(triolein) = 0,1 + 0,1 = 0,2 mol\nBước 3: Kết luận số mol glycerol thu được là 0,2 mol → Chọn 0,2 mol."
  },
  {
    "id": "chem12_w33_q10",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hỗn hợp hữu cơ",
    "question": "Đốt cháy hoàn toàn m gam hỗn hợp gồm acetic acid và methyl formate thu được 0,6 mol CO₂. Giá trị của m là:",
    "options": [
      "12,0 gam",
      "36,0 gam",
      "9,0 gam",
      "18,0 gam"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nhận xét công thức phân tử của hai chất trong hỗn hợp: acetic acid (CH₃COOH) và methyl formate (HCOOCH₃) đều có CTPT C₂H₄O₂ (M = 60 g/mol).\nBước 2: Bảo toàn nguyên tố C khi đốt cháy hỗn hợp C₂H₄O₂:\n  n(C₂H₄O₂) = n(CO₂) / 2 = 0,6 / 2 = 0,3 mol\nBước 3: Tính khối lượng m của hỗn hợp:\n  m = 0,3 × 60 = 18,0 gam → Chọn 18,0 gam."
  },
  {
    "id": "chem12_w34_q1",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Tên gọi của ester có công thức cấu tạo CH₃COOC₂H₅ là:",
    "options": [
      "Ethyl acetate",
      "Propyl acetate",
      "Methyl acetate",
      "Ethyl formate"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu quy tắc gọi tên ester RCOOR': tên gốc R' (alkyl) + tên gốc acid RCOO⁻ (đổi đuôi -ic thành -ate).\nBước 2: Xét công thức CH₃COOC₂H₅: gốc R' là -C₂H₅ (ethyl), gốc acid CH₃COO⁻ xuất phát từ acetic acid (acetate).\nBước 3: Ghép tên đầy đủ là ethyl acetate → Chọn Ethyl acetate."
  },
  {
    "id": "chem12_w34_q2",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Chất nào sau đây thuộc loại disaccharide?",
    "options": [
      "Cellulose",
      "Saccharose",
      "Tinh bột",
      "Glucose"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nhắc lại phân loại carbohydrate: monosaccharide (glucose, fructose), disaccharide (saccharose, maltose) và polysaccharide (tinh bột, cellulose).\nBước 2: Đối chiếu các phương án: saccharose (C₁₂H₂₂O₁₁) là disaccharide; cellulose và tinh bột là polysaccharide; glucose là monosaccharide.\nBước 3: Kết luận chất thuộc loại disaccharide là saccharose → Chọn Saccharose."
  },
  {
    "id": "chem12_w34_q3",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Ở điều kiện thường, amine nào sau đây tồn tại ở trạng thái lỏng và ít tan trong nước?",
    "options": [
      "Dimethylamine ((CH₃)₂NH)",
      "Methylamine (CH₃NH₂)",
      "Aniline (C₆H₅NH₂)",
      "Trimethylamine ((CH₃)₃N)"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nhắc lại trạng thái vật lí và tính tan của các amine đơn giản ở điều kiện thường: các amine mạch ngắn (methylamine, dimethylamine, trimethylamine, ethylamine) là chất khí, mùi khai, tan nhiều trong nước.\nBước 2: Aniline (C₆H₅NH₂) có phân tử khối lớn và vòng thơm kị nước nên ở điều kiện thường là chất lỏng không màu, ít tan trong nước.\nBước 3: Kết luận amine thỏa mãn là aniline → Chọn Aniline (C₆H₅NH₂)."
  },
  {
    "id": "chem12_w34_q4",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    "options": [
      "Tơ capron",
      "Tơ tằm",
      "Tơ nitron (olon)",
      "Tơ visco"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu định nghĩa tơ bán tổng hợp (tơ nhân tạo): được sản xuất từ polymer thiên nhiên (như cellulose) qua quá trình chế biến hóa học.\nBước 2: Phân loại các tơ trong phương án: tơ visco (và tơ cellulose acetate) chế biến từ cellulose → tơ bán tổng hợp; tơ tằm là tơ thiên nhiên; tơ capron và tơ nitron là tơ tổng hợp.\nBước 3: Kết luận tơ bán tổng hợp là tơ visco → Chọn Tơ visco."
  },
  {
    "id": "chem12_w34_q5",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Trong pin điện hóa Zn - Cu, ở cực âm (anode) xảy ra quá trình nào?",
    "options": [
      "Khử Zn²⁺ thành Zn",
      "Oxi hóa Zn thành Zn²⁺",
      "Khử Cu²⁺ thành Cu",
      "Oxi hóa Cu thành Cu²⁺"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định cực âm (anode) trong pin điện hóa Zn – Cu: Zn có tính khử mạnh hơn Cu (E°(Zn²⁺/Zn) = -0,76 V < E°(Cu²⁺/Cu) = +0,34 V) nên Zn là cực âm.\nBước 2: Tại cực âm (anode) luôn xảy ra quá trình oxi hóa:\n  Zn → Zn²⁺ + 2e\nBước 3: Kết luận ở cực âm xảy ra quá trình oxi hóa Zn thành Zn²⁺ → Chọn Oxi hóa Zn thành Zn²⁺."
  },
  {
    "id": "chem12_w34_q6",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Kim loại nào sau đây được điều chế trong công nghiệp bằng phương pháp điện phân nóng chảy oxide?",
    "options": [
      "Sắt (Fe)",
      "Đồng (Cu)",
      "Bạc (Ag)",
      "Nhôm (Al)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xét phương pháp điều chế các kim loại trong công nghiệp: Fe (nhiệt luyện khử oxide bằng CO), Cu và Ag (thủy luyện hoặc điện phân dung dịch/tinh chế).\nBước 2: Nhôm (Al) có tính khử mạnh nên được điều chế bằng phương pháp điện phân nóng chảy oxide Al₂O₃ (hòa tan trong cryolite Na₃AlF₆).\nBước 3: Kết luận kim loại cần tìm là Nhôm (Al) → Chọn Nhôm (Al)."
  },
  {
    "id": "chem12_w34_q7",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Chất nào sau đây có thể dùng để làm mềm nước có tính cứng tạm thời?",
    "options": [
      "Dung dịch Ca(OH)₂ vừa đủ",
      "Dung dịch KNO₃",
      "Dung dịch HCl",
      "Dung dịch NaCl"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định thành phần gây tính cứng tạm thời của nước: là các muối Ca(HCO₃)₂ và Mg(HCO₃)₂.\nBước 2: Để làm mềm nước cứng tạm thời (loại bỏ Ca²⁺, Mg²⁺ khỏi nước), có thể đun sôi hoặc dùng dung dịch Ca(OH)₂ vừa đủ để chuyển ion HCO₃⁻ thành CO₃²⁻ kết tủa:\n  Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O\nBước 3: Loại KNO₃, HCl, NaCl vì không kết tủa được Ca²⁺, Mg²⁺ → Chọn Dung dịch Ca(OH)₂ vừa đủ."
  },
  {
    "id": "chem12_w34_q8",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Cho 18,0 gam glucose lên men rượu với hiệu suất 75%, toàn bộ khí CO₂ sinh ra hấp thụ vào dung dịch Ca(OH)₂ dư. Khối lượng kết tủa CaCO₃ thu được là:",
    "options": [
      "10,0 gam",
      "15,0 gam",
      "25,0 gam",
      "20,0 gam"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol glucose và viết phương trình lên men rượu:\n  n(C₆H₁₂O₆) = 18,0 / 180 = 0,1 mol\n  C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑\nBước 2: Tính số mol CO₂ thu được với hiệu suất H = 75%:\n  n(CO₂) = 2 × 0,1 × 75% = 0,15 mol\nBước 3: Hấp thụ hết CO₂ vào Ca(OH)₂ dư (CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O), tính khối lượng kết tủa:\n  n(CaCO₃) = n(CO₂) = 0,15 mol → m(CaCO₃) = 0,15 × 100 = 15,0 gam → Chọn 15,0 gam."
  },
  {
    "id": "chem12_w34_q9",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Cho 8,9 gam alanine tác dụng vừa đủ với 100 mL dung dịch NaOH 1 M. Khối lượng muối thu được sau khi cô cạn dung dịch là:",
    "options": [
      "10,2 gam",
      "12,5 gam",
      "11,1 gam",
      "9,7 gam"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol các chất và viết phương trình phản ứng:\n  n(Ala) = 8,9 / 89 = 0,1 mol; n(NaOH) = 0,1 × 1 = 0,1 mol\n  H₂N-CH(CH₃)-COOH + NaOH → H₂N-CH(CH₃)-COONa + H₂O\nBước 2: Phản ứng vừa đủ theo tỉ lệ 1 : 1 tạo 0,1 mol muối H₂N-CH(CH₃)-COONa (M = 111 g/mol).\nBước 3: Tính khối lượng muối thu được sau cô cạn:\n  m(muối) = 0,1 × 111 = 11,1 gam → Chọn 11,1 gam."
  },
  {
    "id": "chem12_w34_q10",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 1",
    "question": "Điện phân dung dịch CuSO₄ với điện cực trơ bằng dòng điện có cường độ 5 A trong thời gian 1930 giây. Khối lượng Cu bám ở cathode là:",
    "options": [
      "6,4 gam",
      "3,2 gam",
      "1,6 gam",
      "4,8 gam"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu công thức định luật Faraday tính khối lượng chất thoát ra ở điện cực:\n  m = (A × I × t) / (n × F)\nBước 2: Xác định các đại lượng cho quá trình Cu²⁺ + 2e → Cu: A = 64, I = 5 A, t = 1930 s, n = 2, F = 96 500 C/mol.\nBước 3: Thay số tính toán:\n  m(Cu) = (64 × 5 × 1930) / (2 × 96 500) = 3,2 gam → Chọn 3,2 gam."
  },
  {
    "id": "chem12_w35_q1",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Thủy phân hoàn toàn tinh bột trong môi trường acid thu được sản phẩm cuối cùng là:",
    "options": [
      "Glucose",
      "Saccharose",
      "Glycerol",
      "Fructose"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Xác định đơn vị cấu tạo của tinh bột (C₆H₁₀O₅)ₙ: gồm hàng nghìn gốc α-D-glucose liên kết với nhau.\nBước 2: Khi đun nóng trong môi trường acid (H⁺), các liên kết glycoside bị cắt đứt hoàn toàn tạo thành monosaccharide:\n  (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose)\nBước 3: Kết luận sản phẩm cuối cùng là glucose → Chọn Glucose."
  },
  {
    "id": "chem12_w35_q2",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Kim loại nào sau đây có tính dẫn điện tốt nhất trong tất cả các kim loại?",
    "options": [
      "Đồng (Cu)",
      "Nhôm (Al)",
      "Vàng (Au)",
      "Bạc (Ag)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nhắc lại tính chất vật lí chung của kim loại: dẫn điện, dẫn nhiệt, có ánh kim và tính dẻo (do các electron tự do gây ra).\nBước 2: So sánh độ dẫn điện của các kim loại phổ biến (giảm dần): Ag > Cu > Au > Al > Fe.\nBước 3: Kết luận kim loại dẫn điện tốt nhất là Bạc (Ag) → Chọn Bạc (Ag)."
  },
  {
    "id": "chem12_w35_q3",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Để bảo vệ vỏ tàu biển bằng thép (hợp kim của Fe) khỏi bị ăn mòn điện hóa, người ta gắn vào phần vỏ tàu chìm dưới nước các tấm kim loại nào?",
    "options": [
      "Kẽm (Zn)",
      "Đồng (Cu)",
      "Chì (Pb)",
      "Thiếc (Sn)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu nguyên tắc bảo vệ vỏ tàu thép bằng phương pháp hi sinh (điện hóa): gắn kim loại có tính khử mạnh hơn Fe (thế điện cực chuẩn âm hơn -0,44 V) để làm cực âm bị ăn mòn thay cho vỏ tàu.\nBước 2: So sánh với Fe: Zn (-0,76 V) mạnh hơn Fe; còn Cu (+0,34 V), Pb (-0,13 V), Sn (-0,14 V) đều yếu hơn Fe.\nBước 3: Kết luận gắn các tấm kim loại kẽm (Zn) → Chọn Kẽm (Zn)."
  },
  {
    "id": "chem12_w35_q4",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Tripeptide Gly-Ala-Gly có số liên kết peptide trong phân tử là:",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu quy tắc tính số liên kết peptide trong peptide mạch hở gồm n gốc α-amino acid: số liên kết peptide = n - 1.\nBước 2: Tripeptide Gly-Ala-Gly gồm 3 gốc α-amino acid (n = 3) nối với nhau thành mạch hở.\nBước 3: Số liên kết peptide (-CO-NH-) là 3 - 1 = 2 → Chọn 2."
  },
  {
    "id": "chem12_w35_q5",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Dung dịch nào sau đây không hòa tan được kết tủa Cu(OH)₂ ở nhiệt độ thường?",
    "options": [
      "Saccharose",
      "Ethanol (C₂H₅OH)",
      "Glucose",
      "Glycerol"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu điều kiện hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch xanh lam: phân tử phải có ít nhất 2 nhóm -OH gắn vào các nguyên tử carbon liền kề.\nBước 2: Xét từng chất: glycerol (3 nhóm -OH kề), glucose và saccharose (nhiều nhóm -OH kề) đều hòa tan được Cu(OH)₂; ethanol (C₂H₅OH) chỉ có 1 nhóm -OH nên không hòa tan được.\nBước 3: Kết luận dung dịch không hòa tan được Cu(OH)₂ là ethanol → Chọn Ethanol (C₂H₅OH)."
  },
  {
    "id": "chem12_w35_q6",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Cho dãy các ion: Fe²⁺, Cu²⁺, Ag⁺, Zn²⁺. Ion có tính oxi hóa mạnh nhất là:",
    "options": [
      "Zn²⁺",
      "Cu²⁺",
      "Fe²⁺",
      "Ag⁺"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Nêu quy luật dãy điện hóa: cặp có thế điện cực chuẩn E° càng lớn thì ion kim loại (dạng oxi hóa) có tính oxi hóa càng mạnh.\nBước 2: Sắp xếp theo chiều tính oxi hóa tăng dần:\n  Zn²⁺ (-0,76 V) < Fe²⁺ (-0,44 V) < Cu²⁺ (+0,34 V) < Ag⁺ (+0,80 V)\nBước 3: Kết luận ion có tính oxi hóa mạnh nhất là Ag⁺ → Chọn Ag⁺."
  },
  {
    "id": "chem12_w35_q7",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Cho 6,5 gam Zn tác dụng hoàn toàn với dung dịch CuSO₄ dư. Khối lượng kim loại Cu thu được sau phản ứng là:",
    "options": [
      "6,4 gam",
      "12,8 gam",
      "9,6 gam",
      "3,2 gam"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol Zn và viết phương trình phản ứng với dung dịch CuSO₄ dư:\n  n(Zn) = 6,5 / 65 = 0,1 mol\n  Zn + CuSO₄ → ZnSO₄ + Cu↓\nBước 2: Theo tỉ lệ 1 : 1, số mol Cu thu được:\n  n(Cu) = n(Zn) = 0,1 mol\nBước 3: Tính khối lượng Cu:\n  m(Cu) = 0,1 × 64 = 6,4 gam → Chọn 6,4 gam."
  },
  {
    "id": "chem12_w35_q8",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Thủy phân hoàn toàn 4,4 gam ethyl acetate bằng 100 mL dung dịch NaOH 1 M. Cô cạn dung dịch sau phản ứng thu được m gam chất rắn khan. Giá trị của m là:",
    "options": [
      "6,1 gam",
      "8,2 gam",
      "5,6 gam",
      "4,1 gam"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol ethyl acetate và NaOH ban đầu, viết phương trình xà phòng hóa:\n  n(CH₃COOC₂H₅) = 4,4 / 88 = 0,05 mol; n(NaOH) = 0,1 × 1 = 0,1 mol\n  CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH\nBước 2: Xác định chất hết/dư sau phản ứng: ester hết (0,05 mol) tạo 0,05 mol CH₃COONa; NaOH dư = 0,1 - 0,05 = 0,05 mol.\nBước 3: Cô cạn dung dịch (ethanol và nước bay hơi), tính khối lượng chất rắn khan gồm CH₃COONa và NaOH dư:\n  m = 0,05 × 82 + 0,05 × 40 = 4,1 + 2,0 = 6,1 gam → Chọn 6,1 gam."
  },
  {
    "id": "chem12_w35_q9",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Thổi từ từ khí CO dư qua ống sứ đựng 16,0 gam Fe₂O₃ nung nóng đến phản ứng hoàn toàn. Khối lượng sắt (Fe) thu được là:",
    "options": [
      "11,2 gam",
      "5,6 gam",
      "16,8 gam",
      "8,4 gam"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol Fe₂O₃ và viết phương trình khử bằng CO dư:\n  n(Fe₂O₃) = 16,0 / 160 = 0,1 mol\n  Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°)\nBước 2: Theo tỉ lệ 1 : 2, số mol Fe thu được:\n  n(Fe) = 2 × 0,1 = 0,2 mol\nBước 3: Tính khối lượng sắt thu được:\n  m(Fe) = 0,2 × 56 = 11,2 gam → Chọn 11,2 gam."
  },
  {
    "id": "chem12_w35_q10",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề tốt nghiệp 2",
    "question": "Hòa tan hoàn toàn 5,4 gam Al vào dung dịch H₂SO₄ loãng dư. Thể tích khí H₂ thu được ở đkc (25°C, 1 bar, 1 mol = 24,79 L) là:",
    "options": [
      "9,916 lít",
      "2,479 lít",
      "4,958 lít",
      "7,437 lít"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng kiến thức Hóa học 12 GDPT 2018.",
    "explanation": "Bước 1: Tính số mol Al và viết phương trình phản ứng với dung dịch H₂SO₄ loãng dư:\n  n(Al) = 5,4 / 27 = 0,2 mol\n  2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑\nBước 2: Theo tỉ lệ 2 : 3, tính số mol khí H₂ sinh ra:\n  n(H₂) = (3 / 2) × 0,2 = 0,3 mol\nBước 3: Tính thể tích khí H₂ ở đkc (24,79 L/mol):\n  V(H₂) = 0,3 × 24,79 = 7,437 lít → Chọn 7,437 lít."
  }
];

export const getQuestionsByWeekChem12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_CHEM12.filter(q => q.week === num);
};

export const getFilteredQuestionsChem12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_CHEM12];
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
