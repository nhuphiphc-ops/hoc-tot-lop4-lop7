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
    "explanation": "n(CH3COOH) = 60/60 = 1 mol. Hiệu suất 75% → n(ester tạo thành) = 1 × 0.75 = 0.75 mol. m(CH3COOCH3) = 0.75 × 74 = 55.5 g."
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
    "explanation": "n(CH3COOC2H5) = 44/88 = 0.5 mol. Phương trình: CH3COOC2H5 + H2O → CH3COOH + C2H5OH. n(CH3COOH) = 0.5 mol. m = 0.5 × 60 = 30 g."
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
    "explanation": "n(ester) = 44/88 = 0.5 mol. Phương trình xà phòng hóa: C2H5COOCH3 + NaOH → C2H5COONa + CH3OH. n(C2H5COONa) = 0.5 mol. m = 0.5 × 96 = 48 g."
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
    "explanation": "C5H8O2: DBE = (2×5 + 2 - 8) / 2 = (10 + 2 - 8) / 2 = 4/2 = 2. Tương ứng với 1 liên kết đôi C=C (vinyl) và 1 liên kết đôi C=O của ester."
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
    "explanation": "HCOOC3H7 (n-propyl formate và isopropyl formate: 2 đồng phân), CH3COOC2H5 (ethyl acetate: 1), C2H5COOCH3 (methyl propanoate: 1). Tổng cộng 4 đồng phân ester của C4H8O2."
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
    "explanation": "n(vinyl acetate) = 86/86 = 1 mol. Thủy phân: CH3COOCH=CH2 + H2O → CH3COOH + CH2=CHOH. Vinyl alcohol (CH2=CHOH) không bền, chuyển thành CH3CHO. n(CH3CHO) = 1 mol → m = 44 g."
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
    "explanation": "Ester có nhóm chức -COO- (hay còn viết -C(=O)O-). Khác với acid (-COOH), alcohol (-OH), và aldehyde (-CHO). Công thức chung của ester đơn chức là RCOOR'."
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
    "explanation": "HCOOC2H5 + NaOH → HCOONa + C2H5OH. n(NaOH) = n(ester) = 0.2 mol. m(NaOH) = 0.2 × 40 = 8 g."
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
    "explanation": "n(C6H5COOH) = 61/122 = 0.5 mol. Hiệu suất 70% → n(ester) = 0.5 × 0.70 = 0.35 mol. m(CH3OOCC6H5) = 0.35 × 136 = 47.6 g."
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
    "explanation": "n(CH3COOH) = n(C2H5OH) = 0.1 mol (cân bằng 1:1). Hiệu suất 60% → n(ester) = 0.1 × 0.60 = 0.06 mol. m(CH3COOC2H5) = 0.06 × 88 = 5.28 g."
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
    "explanation": "n(tristearin) = 890/890 = 1 mol. Phương trình: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3. n(NaOH) = 3 × 1 = 3 mol. m(NaOH) = 3 × 40 = 120 g."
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
    "explanation": "(C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3. n(glycerol) = n(tristearin) = 1 mol. m(C3H5(OH)3) = 1 × 92 = 92 g."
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
    "explanation": "n(tripalmitin) = 806/806 = 1 mol. (C15H31COO)3C3H5 + 3NaOH → 3C15H31COONa + C3H5(OH)3. n(C15H31COONa) = 3 mol. m = 3 × 278 = 834 g."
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
    "explanation": "n(triolein) = 884/884 = 1 mol. Mỗi gốc oleate có 1 C=C → 3 C=C/phân tử. Cần 3 mol H2. m(H2) = 3 × 2 = 6 g. Sản phẩm là tristearin."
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
    "explanation": "Dầu thực vật chứa nhiều gốc acid béo không no (oleic, linoleic...) có liên kết C=C làm phân tử cong, giảm điểm nóng chảy → lỏng ở thường. Mỡ động vật chứa nhiều acid béo no (stearic, palmitic) → rắn."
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
    "explanation": "Chất béo (triester glycerol) tác dụng NaOH trong xà phòng hóa. Dầu ăn (không no) tác dụng H2 khi hidro hóa. Nếu có liên kết C=C, làm mất màu dung dịch Br2."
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
    "explanation": "n(tristearin) = 89/890 = 0,1 mol. PTHH: C57H110O6 + 81,5O2 → 57CO2 + 55H2O (bảo toàn O: 6 + 163 = 114 + 55 = 169). n(CO2) = 57 × 0,1 = 5,7 mol. V(CO2) = 5,7 × 22,4 = 127,68 L (đktc). Lỗi thường gặp: nhầm số C của tristearin (C57, gồm 3 gốc C18 và 3 C của glycerol), hoặc chỉ tính 2 mol CO2."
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
    "explanation": "n(triolein) = 884/884 = 1 mol. (C17H33COO)3C3H5 + 3KOH → 3C17H33COOK + C3H5(OH)3. n(C17H33COOK) = 3 mol. m = 3 × 320 = 960 g."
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
    "explanation": "Chất béo có khối lượng riêng < 1 g/mL (nhẹ hơn nước), không tan trong nước mà tan trong dung môi hữu cơ như xăng, ether, chloroform. Cả dầu lỏng và mỡ đặc đều tác dụng với NaOH (xà phòng hóa)."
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
    "explanation": "Mỗi phân tử chất béo (triglyceride) có 3 nhóm este nên cần 3 NaOH: (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3, tỉ lệ mol chất béo : NaOH = 1 : 3 cho cả tripalmitin lẫn triolein. n(NaOH) = 3 × 0,1 + 3 × 0,2 = 0,3 + 0,6 = 0,9 mol. m(NaOH) = 0,9 × 40 = 36 g. Lỗi thường gặp: quên nhân 3 (chỉ tính 0,3 mol → 12 g) hoặc chỉ tính riêng một chất béo (24 g hoặc 12 g)."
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
    "explanation": "n(glucose) = 18/180 = 0.1 mol. Phương trình tráng bạc: C6H12O6 + 2[Ag(NH3)2]OH → C6H12O7 + 2Ag↓ + 4NH3 + H2O. n(Ag) = 2 × 0.1 = 0.2 mol. m(Ag) = 0.2 × 108 = 21.6 g."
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
    "explanation": "n(glucose) = 1 mol. C6H12O6 --enzym→ 2C2H5OH + 2CO2. n(CO2) = 2 mol. V(CO2) = 2 × 22.4 = 44.8 L (đktc)."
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
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 + H2 --Ni,to→ C6H14O6 (sorbitol). n(sorbitol) = 0.5 mol. m(sorbitol) = 0.5 × 182 = 91 g."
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
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 --enzym→ 2CH3CH(OH)COOH. n(lactic acid) = 2 × 0.5 = 1 mol. m = 1 × 90 = 90 g."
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
    "explanation": "Fructose là ketose (có nhóm C=O ở C2), nhưng trong môi trường kiềm (NH3) tồn tại trong dung dịch Tollens, nó isomer hóa qua dạng enediol thành glucose và mannose (aldose). Các aldose này tham gia phản ứng tráng bạc."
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
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 + 6O2 → 6CO2 + 6H2O. n(O2) = 6 × 0.5 = 3 mol. m(O2) = 3 × 32 = 96 g."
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
    "explanation": "Glucose và fructose đều có 5-6 nhóm -OH trong phân tử. Các nhóm -OH kề nhau tạo phức đồng [Cu(C6H11O6)2] màu xanh lam khi tác dụng với Cu(OH)2 ở nhiệt độ thường. Đây là tính chất của polyol, không phải riêng của aldehyde."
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
    "explanation": "n(CO2) = 264/44 = 6 mol. Phương trình quang hợp: 6CO2 + 6H2O → C6H12O6 + 6O2. n(glucose) = 6/6 = 1 mol. m(glucose) = 1 × 180 = 180 g."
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
    "explanation": "Glucose dạng mạch hở: CH2OH-CHOH-CHOH-CHOH-CHOH-CHO. Có 5 nhóm -OH (ở C2, C3, C4, C5, C6) và 1 nhóm aldehyde -CHO (ở C1). Fructose có 5 -OH và 1 ketone C=O ở C2."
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
    "explanation": "n(glucose) = 360/180 = 2 mol. C6H12O6 → 2C2H5OH + 2CO2. n(C2H5OH) lý thuyết = 4 mol. Hiệu suất 80% → n(thực tế) = 3.6 mol. m(C2H5OH) = 3.6 × 46 = 165.6 g."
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
    "explanation": "n(saccharose) = 342/342 = 1 mol. C12H22O11 + H2O → C6H12O6 (glucose) + C6H12O6 (fructose). n(glucose) = 1 mol. m(glucose) = 1 × 180 = 180 g. (Đồng thời tạo 180g fructose.)"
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
    "explanation": "Trong saccharose, C1 của đơn vị α-D-glucose liên kết trực tiếp với C2 của β-D-fructose (liên kết 1→2 glycoside). Cả hai đầu anomeric đều bị khóa → không có nhóm hemiacetal hay hemiketal tự do → không có nhóm -CHO → không tráng bạc."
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
    "explanation": "n(saccharose) = 1 mol → n(glucose + fructose) = 2 mol. Mỗi mol hexose lên men: C6H12O6 → 2C2H5OH + 2CO2. n(C2H5OH) = 2 × 2 = 4 mol. m(C2H5OH) = 4 × 46 = 184 g."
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
    "explanation": "Saccharose có 8 nhóm -OH tự do trong phân tử. Như glucose, saccharose hòa tan Cu(OH)2 tạo phức đồng [Cu(C12H21O11)2] màu xanh lam. Lưu ý: đây là phản ứng của polyol, không phải của -CHO (vì saccharose không có -CHO tự do)."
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
    "explanation": "n(saccharose) = 171/342 = 0.5 mol. C12H22O11 + 12O2 → 12CO2 + 11H2O. n(CO2) = 12 × 0.5 = 6 mol. m(CO2) = 6 × 44 = 264 g."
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
    "explanation": "Thuốc thử Tollens (AgNO3/NH3): glucose có -CHO → tráng bạc (kết tủa Ag sáng bóng). Saccharose không có -CHO tự do → âm tính. Cu(OH)2 không phân biệt được vì cả hai đều tạo phức xanh với Cu(OH)2 ở nhiệt độ thường."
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
    "explanation": "n(glucose) = 90/180 = 0.5 mol. Từ phương trình: n(saccharose) = n(glucose) = 0.5 mol. m(saccharose) = 0.5 × 342 = 171 g."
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
    "explanation": "Saccharose là đường quay phải (+66.5°). Khi thủy phân, tạo hỗn hợp glucose (+52.5°) và fructose (-92.4°). Hỗn hợp có góc quay = (52.5 - 92.4)/2 = -20° → quay trái. Góc quay đảo chiều → gọi là đường nghịch chuyển."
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
    "explanation": "Saccharose gồm 1 đơn vị α-D-glucopyranose và 1 đơn vị β-D-fructofuranose, liên kết với nhau qua liên kết O-glycoside α,β-1,2 (giữa C1 của glucose và C2 của fructose). CTPT C12H22O11."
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
    "explanation": "m(saccharose trong mía) = 1000 × 0.13 = 130 kg. Hiệu suất luyện đường 85% → m(đường thu được) = 130 × 0.85 = 110.5 kg."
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
    "explanation": "n(mắt xích C6H10O5) = 162/162 = 1 mol. (C6H10O5)n + nH2O → nC6H12O6. n(glucose) = 1 mol. m(glucose) = 1 × 180 = 180 g. (Khối lượng tăng do hấp thụ H2O.)"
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
    "explanation": "Amylose trong tinh bột có cấu trúc xoắn ốc. Các phân tử I2 chui vào lòng xoắn ốc tạo phức I2-amylose màu xanh tím đặc trưng. Đây là phản ứng nhận biết tinh bột. Khi đun nóng, xoắn ốc giãn ra, màu xanh biến mất; để nguội thì màu xanh trở lại."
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
    "explanation": "n(mắt xích) = 324/162 = 2 mol → n(glucose) = 2 mol. Lên men: C6H12O6 → 2C2H5OH + 2CO2. n(CO2) = 2 × 2 = 4 mol. V(CO2) = 4 × 22.4 = 89.6 L."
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
    "explanation": "Mắt xích tinh bột là C6H10O5, M = 162 g/mol. n = 8100/162 = 50. Vậy phân tử tinh bột này chứa 50 đơn vị anhydroglucose, tương ứng khối lượng phân tử ≈ 8100 g/mol."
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
    "explanation": "n(mắt xích) = 2 mol → n(glucose) = 2 mol. C6H12O6 → 2C3H6O3. n(lactic acid lý thuyết) = 4 mol. Hiệu suất 80% → n(thực tế) = 3.2 mol. m = 3.2 × 90 = 288 g."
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
    "explanation": "Dung dịch I2 là thuốc thử đặc hiệu cho tinh bột: tạo màu xanh tím do I2 bị bẫy trong xoắn amylose. Cellulose không có cấu trúc xoắn (mạch thẳng beta) nên không phản ứng màu với I2. Đây là cách phân biệt đơn giản và đặc hiệu nhất."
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
    "explanation": "Tinh bột gồm: Amylose (~20%) – mạch thẳng, các glucose liên kết α-1,4-glycosidic, cuộn xoắn tạo màu xanh với I2. Amylopectin (~80%) – mạch phân nhánh, có thêm liên kết α-1,6-glycosidic tại điểm nhánh (cứ 24-30 đơn vị có 1 nhánh)."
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
    "explanation": "n(mắt xích) = 1620/162 = 10 mol → n(glucose) = 10 mol. C6H12O6 → 2C2H5OH + 2CO2 → n(C2H5OH) lý thuyết = 20 mol. H=90% → n(thực tế) = 18 mol. m(C2H5OH) = 18 × 46 = 828 g."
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
    "explanation": "Tinh bột là polymer của α-D-glucose với liên kết α-glycosidic (α-1,4 và α-1,6). Vì là liên kết α, amylase trong nước bọt và tuyến tụy có thể cắt được → tinh bột tiêu hóa được. Cellulose là poly(β-D-glucose) → người không tiêu hóa được."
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
    "explanation": "m(tinh bột) = 1000×0.80 = 800 kg = 800000 g. n(mắt xích) = 800000/162 = 4938 mol. n(C2H5OH lý thuyết) = 2×4938 = 9877 mol. H=75% → n = 7408 mol. m(C2H5OH) = 7408×46 = 340768 g ≈ 340.7 kg."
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
    "explanation": "Cellulose có công thức (C6H10O5)n, là polymer mạch thẳng, không phân nhánh của β-D-glucose; các mắt xích nối với nhau bằng liên kết β-1,4-glycoside, các mạch song song liên kết với nhau bằng liên kết hydrogen nên sợi cellulose rất bền. Phương án 2 mô tả amylopectin, phương án 3 mô tả amylose, phương án 4 mô tả saccharose. Mẹo nhớ: cellulose = β-1,4 thẳng; amylose = α-1,4 xoắn; amylopectin = α-1,4 và α-1,6 phân nhánh."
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
    "explanation": "PTHH: [C6H7O2(OH)3]n + 3nHNO3 (đặc) → [C6H7O2(ONO2)3]n + 3nH2O (xúc tác H2SO4 đặc). Số mol mắt xích: n = 16,2/162 = 0,1 mol. M(mắt xích trinitrat) = 72 + 7 + 32 + 3×62 = 297 g/mol. Khối lượng sản phẩm: m = 0,1 × 297 = 29,7 g. Các phương án nhiễu: 25,2 g ứng với đinitrat (M = 252), 20,7 g ứng với mononitrat (M = 207), 32,4 g là do nhân đôi khối lượng cellulose một cách vô căn cứ."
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
    "explanation": "M(mắt xích trinitrat) = 297 g/mol nên n = 297/297 = 1 kmol. PTHH: [C6H7O2(OH)3]n + 3nHNO3 → [C6H7O2(ONO2)3]n + 3nH2O, do đó n(HNO3) lí thuyết = 3 kmol. Vì H = 80% nên lượng HNO3 thực tế phải dùng = 3/0,8 = 3,75 kmol. m(HNO3) = 3,75 × 63 = 236,25 kg. Sai lầm thường gặp: 189 kg là quên hiệu suất; 151,2 kg là nhân với 0,8 thay vì chia (189 × 0,8); 295,3 kg là chia hiệu suất hai lần (236,25/0,8)."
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
    "explanation": "Cellulose là chất rắn dạng sợi, màu trắng, không mùi, không vị, không tan trong nước kể cả khi đun nóng và không tan trong các dung môi hữu cơ thông thường như ethanol, ether. Nó chỉ tan trong dung dịch [Cu(NH3)4](OH)2 (nước Schweizer), vì phức đồng tạo liên kết với các nhóm -OH của cellulose phá vỡ mạng liên kết hydrogen. Tính chất này được dùng để sản xuất tơ đồng-amoniac."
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
    "explanation": "PTHH: [C6H7O2(OH)3]n + 3n(CH3CO)2O → [C6H7O2(OOCCH3)3]n + 3nCH3COOH. n(mắt xích) = 16,2/162 = 0,1 mol. Mỗi nhóm -OH thành -OCOCH3 làm tăng 42 g/mol nên M(mắt xích triacetate) = 162 + 3×42 = 288 g/mol (C12H16O8). m = 0,1 × 288 = 28,8 g. Phương án 24,6 g ứng với diacetate (M = 246), 20,4 g ứng với monoacetate (M = 204), 32,4 g là nhân đôi khối lượng cellulose."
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
    "explanation": "Cellulose là polymer của β-glucose nối bằng liên kết β-1,4-glycoside. Enzyme amylase của người chỉ cắt được liên kết α-glycoside của tinh bột, còn người không tiết cellulase nên cellulose đi qua ống tiêu hóa gần như nguyên vẹn (đóng vai trò chất xơ, kích thích nhu động ruột). Ở trâu bò, vi sinh vật cộng sinh trong dạ cỏ tiết cellulase, thủy phân cellulose thành glucose. Phương án 2 sai vì cellulose không tan trong nước; phương án 3 sai vì thủy phân cellulose cho glucose."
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
    "explanation": "Cellulose (C6H10O5)n có M(mắt xích) = 6×12 + 10×1 + 5×16 = 162 g/mol. Số mắt xích n = M(polymer)/M(mắt xích) = 4 860 000/162 = 30 000. Các phương án nhiễu: 15 000 và 60 000 ứng với M(mắt xích) = 324 và 81 (nhầm khối lượng mắt xích), 4 860 là kết quả chia sai bậc 10³. Đây là cách tính độ trùng hợp chung cho mọi polymer: n = M(polymer)/M(mắt xích)."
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
    "explanation": "m(cellulose) = 1620 × 0,5 = 810 kg, n(mắt xích) = 810/162 = 5 kmol. Thủy phân: (C6H10O5)n + nH2O → nC6H12O6, n(glucose) = 5 × 0,8 = 4 kmol. Lên men: C6H12O6 → 2C2H5OH + 2CO2, n(C2H5OH) = 2 × 4 × 0,75 = 6 kmol. m(C2H5OH) = 6 × 46 = 276 kg. Sai lầm hay gặp: 368 kg là bỏ hiệu suất lên men (2×4×46); 345 kg là bỏ hiệu suất thủy phân (2×5×0,75×46); 230 kg là quên hệ số 2 của ethanol."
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
    "explanation": "Mỗi 1 mol HNO3 phản ứng: -OH → -ONO2, khối lượng tăng M(NO2) - M(H) = 46 - 1 = 45 g. Độ tăng khối lượng: 45,9 - 32,4 = 13,5 g nên n(HNO3) = 13,5/45 = 0,3 mol, m = 0,3 × 63 = 18,9 g. Kiểm tra bằng hệ: n(mắt xích) = 0,2 = x + y (x mono, y đi); 207x + 252y = 45,9 cho x = y = 0,1; n(HNO3) = x + 2y = 0,3 mol. Phương án 12,6 g ứng với 0,2 mol (coi mỗi mắt xích chỉ nhận 1 HNO3)."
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
    "explanation": "Tơ bán tổng hợp (tơ nhân tạo) được sản xuất từ polymer thiên nhiên là cellulose sau khi xử lí hóa học: tơ visco (xử lí cellulose với NaOH và CS2) và tơ cellulose acetate (acetyl hóa cellulose). Tơ nylon-6,6, capron, nitron là tơ tổng hợp; tơ tằm, bông, len là tơ thiên nhiên. Cần phân biệt ba nhóm: thiên nhiên, bán tổng hợp (nhân tạo), tổng hợp."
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
    "explanation": "Amino acid là hợp chất hữu cơ tạp chức có cả nhóm amino (-NH2, tính base) và nhóm carboxyl (-COOH, tính acid) trong phân tử. Công thức chung là H2N-R-COOH. Hai nhóm này làm cho amino acid có tính lưỡng tính và tồn tại ở dạng ion lưỡng cực trong dung dịch. Các amino acid thiên nhiên đều là α-amino acid, tức nhóm -NH2 gắn vào carbon α kề nhóm -COOH."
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
    "explanation": "PTHH: H2N-CH2-COOH + HCl → ClH3N-CH2-COOH. n(Gly) = 7,5/75 = 0,1 mol nên n(HCl) = 0,1 mol, m(HCl) = 3,65 g. Theo bảo toàn khối lượng: m(muối) = 7,5 + 3,65 = 11,15 g (hoặc 0,1 × 111,5). Phương án 9,7 g là khối lượng muối natri H2N-CH2-COONa khi dùng NaOH; 7,5 g là quên cộng khối lượng HCl; 3,65 g chỉ là khối lượng HCl phản ứng."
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
    "explanation": "PTHH: CH3CH(NH2)COOH + NaOH → CH3CH(NH2)COONa + H2O. n(Ala) = 17,8/89 = 0,2 mol nên n(NaOH) = 0,2 mol, m(NaOH) = 0,2 × 40 = 8 g. Khối lượng dung dịch NaOH 10% là m = 8 × 100/10 = 80 g. Sai lầm thường gặp: 8 g là quên bước chia cho nồng độ; 160 g là nhân đôi do coi 1 mol Ala cần 2 mol NaOH; 40 g là nhầm hệ số tính toán."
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
    "explanation": "X + HCl → muối nên m(HCl) = 22,3 - 15 = 7,3 g, n(HCl) = 7,3/36,5 = 0,2 mol. X có 1 nhóm -NH2 nên n(X) = n(HCl) = 0,2 mol, do đó M(X) = 15/0,2 = 75 g/mol, ứng với H2N-CH2-COOH (glycine). Kiểm tra: alanine M = 89, valine M = 117, phenylalanine M = 165, không thỏa mãn. Với 15 g mỗi chất, số mol sẽ khác 0,2 và khối lượng muối không bằng 22,3 g."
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
    "explanation": "Môi trường dung dịch amino acid phụ thuộc số nhóm -NH2 và -COOH. Lysine có 2 nhóm -NH2 và 1 nhóm -COOH (tính base trội) nên làm quỳ tím hóa xanh. Glycine và alanine có 1 nhóm -NH2, 1 nhóm -COOH nên dung dịch gần trung tính, không đổi màu quỳ. Acid glutamic có 1 nhóm -NH2 và 2 nhóm -COOH (tính acid trội) nên làm quỳ tím hóa đỏ."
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
    "explanation": "Nhóm -COOH cho proton H⁺ cho nhóm -NH2 trong cùng phân tử tạo ion lưỡng cực H3N⁺-CHR-COO⁻ (điện tích tổng bằng 0). Vì ở dạng ion nên amino acid là chất rắn kết tinh, tan tốt trong nước, nhiệt độ nóng chảy cao (glycine khoảng 233 °C, kèm phân hủy), ít tan trong dung môi hữu cơ. Trong dung dịch, ion lưỡng cực chuyển sang dạng cation hoặc anion tùy pH, thể hiện tính lưỡng tính."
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
    "explanation": "n(Gly) = 7,5/75 = 0,1 mol; n(Ala) = 17,8/89 = 0,2 mol. Mỗi amino acid có 1 nhóm -NH2 nên n(HCl) = 0,1 + 0,2 = 0,3 mol, m(HCl) = 0,3 × 36,5 = 10,95 g. Bảo toàn khối lượng: m(muối) = 7,5 + 17,8 + 10,95 = 36,25 g. Kiểm tra: 0,1 × 111,5 + 0,2 × 125,5 = 11,15 + 25,1 = 36,25 g. Phương án 31,9 g là muối natri (dùng NaOH), 25,3 g là tổng khối lượng amino acid, 47,2 g là cộng nhầm gấp đôi HCl."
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
    "explanation": "Mỗi nhóm -COOH + NaOH → -COONa + H2O, khối lượng tăng M(Na) - M(H) = 23 - 1 = 22 g/mol nhóm. Độ tăng khối lượng trên 0,1 mol X là 4,4 g nên mỗi mol X tăng 44 g, tương ứng 44/22 = 2 nhóm -COOH. Vậy X có 1 nhóm -NH2 và 2 nhóm -COOH, là acid glutamic. Glycine, alanine và lysine chỉ có 1 nhóm -COOH nên với 0,1 mol chỉ làm khối lượng tăng 2,2 g."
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
    "explanation": "n(Ala) = 8,9/89 = 0,1 mol. PTHH: C3H7NO2 + 3,75O2 → 3CO2 + 3,5H2O + 0,5N2. n(CO2) = 3 × 0,1 = 0,3 mol, m = 13,2 g. n(H2O) = 7/2 × 0,1 = 0,35 mol, m = 0,35 × 18 = 6,3 g. Tổng m = 13,2 + 6,3 = 19,5 g. Phương án 13,2 g chỉ tính CO2; 18,6 g do nhầm n(H2O) = 0,3 mol; 25,8 g do nhầm n(H2O) = 0,7 mol (coi 7 H tạo 7 H2O). Lưu ý nitrogen thoát ra dưới dạng N2."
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
    "explanation": "Mạch chính của CH3CH(NH2)COOH có 3 C: C1 là -COOH, C2 mang nhóm -NH2, C3 là -CH3 nên tên là acid 2-aminopropanoic (α-aminopropionic). Acid aminoethanoic là glycine (2 C). Acid 3-aminopropanoic là β-alanine (NH2 ở C3, không phải α-amino acid). Acid 2-aminobutanoic có 4 C. Alanine viết tắt Ala, M = 89."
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
    "explanation": "Liên kết peptide -CO-NH- hình thành khi nhóm -COOH của amino acid này kết hợp với nhóm -NH2 của amino acid kia và tách ra 1 phân tử H2O (phản ứng trùng ngưng). Ví dụ H2N-CH2-COOH + H2N-CH(CH3)-COOH → H2N-CH2-CO-NH-CH(CH3)-COOH + H2O (Gly-Ala). Phương án 4 mô tả liên kết ester, không phải liên kết peptide."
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
    "explanation": "Trong peptide mạch hở, các gốc α-amino acid nối với nhau thành chuỗi nên n gốc amino acid có n - 1 liên kết peptide. Pentapeptide có 5 gốc nên có 5 - 1 = 4 liên kết peptide. Số 5 là sai lầm khi nhầm với peptide mạch vòng (n gốc có n liên kết); tương tự, đipeptide có 1, tripeptide có 2, tetrapeptide có 3 liên kết peptide."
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
    "explanation": "Đipeptide gồm 2 gốc amino acid, mỗi vị trí chọn 1 trong 2 amino acid (Gly hoặc Ala) nên có 2² = 4 đipeptide: Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly. Hai đipeptide Gly-Ala và Ala-Gly là đồng phân của nhau vì khác thứ tự (đầu N và đầu C khác nhau). Nếu chỉ tính các đipeptide chứa cả hai amino acid thì có 2 chất; câu hỏi yêu cầu tính tất cả nên đáp án là 4."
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
    "explanation": "PTHH: Gly-Ala + 2NaOH → H2N-CH2-COONa + H2N-CH(CH3)-COONa + H2O. n(Gly-Ala) = 14,6/146 = 0,1 mol; n(NaOH) = 0,2 mol (8 g); n(H2O) = 0,1 mol (1,8 g). Bảo toàn khối lượng: m(muối) = 14,6 + 8 - 1,8 = 20,8 g. Kiểm tra: 0,1 × 97 + 0,1 × 111 = 9,7 + 11,1 = 20,8 g. Phương án 22,6 g là quên trừ khối lượng nước; 24,4 g là cộng nhầm nước; 16,4 g chỉ cộng nước vào peptide."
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
    "explanation": "Các peptide có từ 2 liên kết peptide trở lên (tripeptide trở lên) và protein tác dụng với Cu(OH)2 trong môi trường kiềm tạo phức chất màu tím đặc trưng (phản ứng biuret). Đây là cách nhận biết protein và phân biệt với đipeptide (không cho phản ứng màu biuret). Màu xanh lam là của phức Cu(OH)2 với polyol (glycerol, glucose); kết tủa đỏ gạch Cu2O là của nhóm -CHO khi đun nóng."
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
    "explanation": "PTHH: Ala-Gly-Gly + 2H2O + 3HCl → ClH3N-CH(CH3)-COOH + 2ClH3N-CH2-COOH. n(peptide) = 20,3/203 = 0,1 mol; n(H2O) = 0,2 mol (3,6 g); n(HCl) = 0,3 mol (10,95 g). m(muối) = 20,3 + 3,6 + 10,95 = 34,85 g. Kiểm tra: 0,1 × 125,5 + 0,2 × 111,5 = 12,55 + 22,3 = 34,85 g. Các phương án nhiễu: 31,25 g quên nước; 36,65 g cộng 3 H2O; 23,9 g chỉ cộng nước, quên HCl."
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
    "explanation": "Protein trong thịt cua tan trong nước ở dạng keo, khi đun nóng bị đông tụ (biến tính không thuận nghịch) và tách khỏi dung dịch thành từng mảng nổi lên gọi là riêu cua. Hiện tượng tương tự: lòng trắng trứng đông lại khi luộc, sữa đậu nành đông lại khi cho acid. Đây là sự biến đổi cấu trúc không gian của protein, không phải thủy phân (cần acid, base hoặc enzyme và đun lâu)."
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
    "explanation": "Khối lượng S trong 1 phân tử X là 2 × 32 = 64 đvC, chiếm 0,32% khối lượng phân tử. M(X) = 64 × 100/0,32 = 20 000. Kiểm tra: 64/20 000 = 0,0032 = 0,32%. Phương án 10 000 là kết quả khi chỉ coi X có 1 nguyên tử S (32/0,0032); 40 000 ứng với 4 nguyên tử S; 6 400 do nhầm thành 1% thay vì 0,32%. Đây là kiểu bài xác định phân tử khối protein dựa vào thành phần nguyên tố."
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
    "explanation": "Protein đơn giản chỉ cấu tạo từ các gốc α-amino acid (albumin, keratin, fibroin, collagen...). Protein phức tạp gồm protein đơn giản kết hợp với thành phần phi protein: hemoglobin chứa nhóm heme có nguyên tử sắt, nucleoprotein chứa acid nucleic, lipoprotein chứa lipid. Vì vậy thủy phân hemoglobin ngoài amino acid còn thu được heme. Ba phương án còn lại đều là protein đơn giản."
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
    "explanation": "n(Gly) = 22,5/75 = 0,3 mol; n(Ala) = 8,9/89 = 0,1 mol; tổng 0,4 mol gốc amino acid. Tetrapeptide có 4 gốc nên n(X) = 0,4/4 = 0,1 mol. Mỗi phân tử X thủy phân tiêu thụ 3 H2O nên n(H2O) = 0,3 mol (5,4 g). Bảo toàn khối lượng: m = 22,5 + 8,9 - 5,4 = 26,0 g (M(X) = 260). Phương án 31,4 g là tổng khối lượng amino acid (quên trừ nước); 36,8 g là cộng nước; 29,6 g chỉ trừ 1 phân tử nước."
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
    "explanation": "Chất béo là triester của glycerol với acid béo mạch dài. Khi đun nóng với dung dịch NaOH (phản ứng xà phòng hóa, một chiều): (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3. Sản phẩm là glycerol và muối sodium của acid béo (thành phần chính của xà phòng). Phương án 2 sai vì alcohol tạo từ chất béo là glycerol chứ không phải ethylene glycol; phương án 3 là sản phẩm thủy phân trong môi trường acid (phản ứng thuận nghịch); phương án 4 sai alcohol."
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
    "explanation": "Glucose là monosaccharide, là đơn vị nhỏ nhất của carbohydrate nên không bị thủy phân. Saccharose (disaccharide) thủy phân cho glucose và fructose; tinh bột và cellulose (polysaccharide) thủy phân hoàn toàn cho glucose khi có acid hoặc enzyme xúc tác. Quy tắc: monosaccharide không thủy phân; disaccharide thủy phân thành 2 monosaccharide; polysaccharide thủy phân thành nhiều monosaccharide."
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
    "explanation": "Ester của acid formic có dạng HCOOR chứa nhóm H-CO-O-, trong đó H-C=O có tính khử giống nhóm -CHO nên tham gia phản ứng tráng bạc: HCOOCH3 + 2[Ag(NH3)2]OH → (NH4)2CO3 + 2Ag↓ + CH3OH + 2NH3 (ví dụ, tỉ lệ 1 ester : 2 Ag). Các ester còn lại (CH3COOCH3, CH3COOC2H5, C2H5COOCH3) không có nguyên tử H gắn trực tiếp vào nhóm carbonyl nên không tráng bạc."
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
    "explanation": "n(CO2) = 6,72/22,4 = 0,3 mol. Ester no, đơn chức, mạch hở có CTPT CnH2nO2, M = 14n + 32. Số mol ester = 7,4/(14n + 32), số mol CO2 = n × 7,4/(14n + 32) = 0,3 nên 7,4n = 4,2n + 9,6, suy ra n = 3. Vậy X là C3H6O2 (M = 74). Kiểm tra: 7,4/74 = 0,1 mol, 0,1 × 3 = 0,3 mol CO2, khớp dữ kiện."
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
    "explanation": "PTHH: CH3COOC2H5 + NaOH → CH3COONa + C2H5OH. n(ester) = 8,8/88 = 0,1 mol; n(NaOH) = 0,15 mol nên NaOH dư 0,05 mol. Chất rắn khan gồm CH3COONa: 0,1 × 82 = 8,2 g và NaOH dư: 0,05 × 40 = 2 g. Tổng = 10,2 g. Ethanol bay hơi khi cô cạn. Phương án 8,2 g quên NaOH dư; 14,2 g là cộng cả 6 g NaOH ban đầu; 6,0 g là khối lượng NaOH ban đầu."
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
    "explanation": "n(CaCO3) = 30/100 = 0,3 mol nên n(CO2) = 0,3 mol (CO2 + Ca(OH)2 → CaCO3↓ + H2O). Từ C6H12O6 → 2C2H5OH + 2CO2: n(glucose phản ứng) = 0,3/2 = 0,15 mol. Hiệu suất 75% nên n(glucose ban đầu) = 0,15/0,75 = 0,2 mol, m = 0,2 × 180 = 36 g. Sai lầm hay gặp: 27 g là quên hiệu suất (0,15 × 180); 54 g là quên hệ số 2 (0,3 × 180); 20,25 g là nhân hiệu suất thay vì chia."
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
    "explanation": "Mỗi vị trí trong tripeptide có thể là Gly hoặc Ala, nên tổng số tripeptide là 2³ = 8. Trong đó có 2 chất chỉ chứa một loại gốc là Gly-Gly-Gly và Ala-Ala-Ala. Số tripeptide chứa cả 2 loại amino acid là 8 - 2 = 6: Gly-Gly-Ala, Gly-Ala-Gly, Ala-Gly-Gly, Ala-Ala-Gly, Ala-Gly-Ala, Gly-Ala-Ala. Cần chú ý thứ tự gốc quan trọng nên các chất này là đồng phân của nhau."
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
    "explanation": "n(KOH) = 0,015 × 0,1 = 0,0015 mol. m(KOH) = 0,0015 × 56 = 0,084 g = 84 mg. Chỉ số acid = 84 mg/14 g = 6. Kết quả 84 là khối lượng KOH (mg) nhưng chưa chia cho khối lượng chất béo; 1,5 là số mmol KOH, chưa đổi sang khối lượng; 8,4 là sai lầm khi đổi đơn vị (chia nhầm cho 10). Chỉ số acid càng cao chứng tỏ chất béo chứa nhiều acid béo tự do, tức bị ôi hơn."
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
    "explanation": "n(X) = 34,2/342 = 0,1 mol nên n(saccharose) = n(maltose) = 0,05 mol. Saccharose + H2O → glucose + fructose (0,05 mol mỗi loại). Maltose + H2O → 2 glucose (0,1 mol). Tổng monosaccharide = 0,05 + 0,05 + 0,1 = 0,2 mol, mỗi chất cho 2 Ag nên n(Ag) = 0,4 mol, m = 0,4 × 108 = 43,2 g. Phương án 32,4 g là quên fructose (0,3 mol Ag); 21,6 g và 86,4 g là chia đôi hoặc nhân đôi."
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
    "explanation": "Các carbohydrate trên đều có dạng Cn(H2O)m: Cn(H2O)m + nO2 → nCO2 + mH2O, nên n(O2) = n(CO2) với mọi chất trong hỗn hợp. n(CO2) = 13,2/44 = 0,3 mol suy ra n(O2) = 0,3 mol, V = 0,3 × 22,4 = 6,72 L. Phương án 13,44 L ứng với 0,6 mol (nhân đôi), 4,48 L và 3,36 L ứng với tỉ lệ sai (2/3 và 1/2). Mẹo: gặp bài đốt cháy carbohydrate thì dùng ngay n(O2) = n(CO2)."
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
    "explanation": "Bậc của amine được tính bằng số nguyên tử H trong NH3 bị thay thế bởi gốc hydrocarbon. (CH3)2NH có 2 gốc CH3 gắn với N nên là amine bậc hai. CH3NH2 và C6H5NH2 chỉ có 1 gốc hydrocarbon nên là amine bậc một; (CH3)3N có 3 gốc nên là amine bậc ba. Lưu ý đây khác với bậc của alcohol (tính theo carbon mang nhóm -OH)."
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
    "explanation": "C3H9N là amine no, đơn chức, mạch hở. Bậc một: CH3CH2CH2NH2 (propylamine), (CH3)2CHNH2 (isopropylamine): 2 đồng phân. Bậc hai: CH3NHC2H5 (ethylmethylamine): 1 đồng phân. Bậc ba: (CH3)3N (trimethylamine): 1 đồng phân. Tổng cộng 2 + 1 + 1 = 4 đồng phân. Cách kiểm tra nhanh: các amine no đơn chức C2H7N có 2 đồng phân, C3H9N có 4, C4H11N có 8."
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
    "explanation": "Gốc alkyl (CH3-) có hiệu ứng đẩy electron làm tăng mật độ electron trên nguyên tử N nên amine béo có tính base mạnh hơn NH3, và amine bậc hai trong nước thường mạnh hơn bậc một. Gốc phenyl hút electron (cặp electron tự do của N liên hợp với vòng benzene) làm tính base của aniline yếu hơn NH3. Do đó: C6H5NH2 < NH3 < CH3NH2 < (CH3)2NH. Các phương án còn lại đặt sai vị trí của aniline hoặc đảo thứ tự."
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
    "explanation": "PTHH: C2H5NH2 + HCl → C2H5NH3Cl. n(C2H5NH2) = 4,5/45 = 0,1 mol, n(HCl) = 0,1 mol (3,65 g). m(muối) = 4,5 + 3,65 = 8,15 g (hoặc 0,1 × 81,5). Phương án 6,75 g là khối lượng muối CH3NH3Cl (nhầm sang methylamine); 11,8 g là cộng thêm HCl hai lần; 3,65 g chỉ là khối lượng HCl đã phản ứng."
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
    "explanation": "m(HCl) = 13,5 - 6,2 = 7,3 g nên n(HCl) = 7,3/36,5 = 0,2 mol. Amine đơn chức nên n(X) = n(HCl) = 0,2 mol, M(X) = 6,2/0,2 = 31 g/mol, ứng với CH5N (CH3NH2, methylamine). Kiểm tra: C2H7N có M = 45, C3H9N có M = 59, C4H11N có M = 73; các giá trị này không khớp M = 31. Mẹo: với amine no đơn chức, M = 14n + 17."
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
    "explanation": "Đốt cháy CnH2n+3N: CnH2n+3N + (6n + 3)/4 O2 → nCO2 + (2n + 3)/2 H2O + 1/2 N2. Tỉ lệ n(CO2) : n(H2O) = n : (n + 1,5) = 2 : 3 nên 3n = 2n + 3, suy ra n = 3. Vậy X là C3H9N. Kiểm tra với C2H7N thì tỉ lệ là 2 : 3,5 = 4 : 7 (không thỏa); với C4H11N thì tỉ lệ 4 : 5,5 = 8 : 11; với CH5N thì tỉ lệ 1 : 2,5 = 2 : 5."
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
    "explanation": "Methylamine tan trong nước và phân li: CH3NH2 + H2O ⇌ CH3NH3⁺ + OH⁻. Ion OH⁻ kết hợp với Fe³⁺ tạo kết tủa Fe(OH)3 màu nâu đỏ: 3CH3NH2 + 3H2O + FeCl3 → Fe(OH)3↓ + 3CH3NH3Cl. Kết tủa trắng xanh là Fe(OH)2, màu xanh lam là của Cu²⁺, còn khí mùi khai là NH3 (không tạo ra ở phản ứng này)."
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
    "explanation": "n(HCl) = 0,2 × 1 = 0,2 mol nên n(hỗn hợp amine) = 0,2 mol (amine đơn chức). M trung bình = 10,8/0,2 = 54 g/mol. Các amine no đơn chức: CH5N (M = 31), C2H7N (M = 45), C3H9N (M = 59), C4H11N (M = 73). Hai amine kế tiếp có M kẹp 54 là C2H7N (45) và C3H9N (59). Phương án CH5N và C2H7N có M trung bình nhỏ hơn 45; phương án C3H9N và C4H11N có M trung bình lớn hơn 59."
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
    "explanation": "Đốt cháy CnH2n+3N: số mol O2 cần = (n + (2n + 3)/4) = (6n + 3)/4 trên 1 mol amine (n mol cho CO2 và (2n + 3)/4 mol cho H2O). Với 0,1 mol amine cần 0,375 mol O2 nên (6n + 3)/4 = 3,75 suy ra 6n + 3 = 15, n = 2. Vậy X là C2H7N. Kiểm tra: n = 1 (CH5N) cần 2,25 mol O2 cho 1 mol amine; n = 3 (C3H9N) cần 5,25 mol; n = 4 cần 6,75 mol: đều không khớp."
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
    "explanation": "Gọi x = n(CH3NH2), y = n(C2H5NH2). Ta có x + y = 0,2 và bảo toàn C: x + 2y = 0,3. Giải hệ được y = 0,1 mol và x = 0,1 mol. Khối lượng hỗn hợp m = 0,1 × 31 + 0,1 × 45 = 3,1 + 4,5 = 7,6 g. Các phương án nhiễu: 6,2 g là coi toàn bộ là CH3NH2 (0,2 × 31); 9,0 g là coi toàn bộ là C2H5NH2 (0,2 × 45); 15,2 g là nhân đôi."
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
    "explanation": "Nhóm -NH2 là nhóm đẩy electron, hoạt hóa mạnh vòng benzene ở các vị trí ortho và para nên aniline phản ứng với nước bromine ngay ở nhiệt độ thường, không cần xúc tác: C6H5NH2 + 3Br2 → 2,4,6-tribromoaniline (C6H2Br3NH2)↓ trắng + 3HBr. Đây là phản ứng nhận biết aniline. Không có khí thoát ra, dung dịch không tạo màu xanh lam, kết tủa tạo thành có màu trắng chứ không phải vàng."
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
    "explanation": "PTHH: C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr. n(aniline) = 9,3/93 = 0,1 mol, n(kết tủa) = 0,1 mol. m = 0,1 × 330 = 33,0 g. Các phương án nhiễu: 25,1 g ứng với dẫn xuất dibromo (M = 251), 17,2 g ứng với dẫn xuất monobromo (M = 172), còn 99,0 g là nhân thêm 3 vì nhầm hệ số của Br2 với hệ số của sản phẩm."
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
    "explanation": "n(aniline) = 4,65/93 = 0,05 mol. C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr nên n(Br2) = 0,15 mol, m(Br2) = 0,15 × 160 = 24 g. Khối lượng dung dịch Br2 3% là 24 × 100/3 = 800 g. Các lỗi thường gặp: 266,7 g là coi 1 mol aniline chỉ cần 1 mol Br2 (8 g chia 3%); 240 g là tính nhầm nồng độ 10%; 80 g là tính nhầm nồng độ 30%."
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
    "explanation": "Aniline (C6H5NH2) là amine thơm, chất lỏng không màu, ít tan trong nước (để lâu bị oxi hóa và hóa nâu). Do tính base rất yếu (yếu hơn cả NH3), dung dịch aniline không làm đổi màu quỳ tím và phenolphthalein. Aniline không phải amine no, mạch hở vì chứa vòng benzene. Chú ý: methylamine và ethylamine làm quỳ tím hóa xanh, còn aniline thì không."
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
    "explanation": "Aniline có tính base nên tác dụng với HCl: C6H5NH2 + HCl → C6H5NH3Cl (muối tan trong nước), còn benzene không phản ứng và không tan nên tách thành lớp riêng (chiết hoặc phân tách). Phần nước chứa muối phenylammonium chloride được xử lí với NaOH: C6H5NH3Cl + NaOH → C6H5NH2 + NaCl + H2O, aniline tách ra và thu được bằng chiết. NaOH hay NaCl không phản ứng với aniline; nước bromine làm mất aniline (tạo tribromoaniline)."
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
    "explanation": "PTHH: C6H5NH2 + HCl → C6H5NH3Cl. n(aniline) = 18,6/93 = 0,2 mol, n(muối) = 0,2 mol. m(muối) = 0,2 × 129,5 = 25,9 g. Kiểm tra bằng bảo toàn khối lượng: m(HCl) = 0,2 × 36,5 = 7,3 g nên m(muối) = 18,6 + 7,3 = 25,9 g. Phương án 22,25 g ứng với chỉ 0,1 mol HCl (18,6 + 3,65); 7,3 g chỉ là khối lượng HCl; 18,6 g là khối lượng aniline ban đầu."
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
    "explanation": "Trong aniline, cặp electron tự do của nguyên tử N liên hợp (p-π) với hệ π của vòng benzene nên mật độ electron trên N giảm, N khó nhận proton H⁺ hơn so với NH3 (không có hệ liên hợp). Vì vậy aniline là base rất yếu (pKb ≈ 9,4 so với NH3 ≈ 4,75) và không làm đổi màu quỳ tím. Phân tử khối lớn không quyết định tính base; aniline có nguyên tử N và là hợp chất cộng hóa trị."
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
    "explanation": "Gọi n(aniline) = n(phenol) = x thì 93x + 94x = 9,35 nên x = 0,05 mol. C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr (0,05 mol); C6H5OH + 3Br2 → C6H2Br3OH↓ + 3HBr (0,05 mol). m(kết tủa) = 0,05 × 330 + 0,05 × 331 = 16,5 + 16,55 = 33,05 g. Phương án 16,5 g là chỉ tính aniline; 66,1 g gấp đôi kết quả đúng; 49,5 g là nhầm coi mỗi chất tạo 0,15 mol kết tủa."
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
    "explanation": "n(C6H7N) = 9,3/93 = 0,1 mol. PTHH: C6H7N + 7,75O2 → 6CO2 + 3,5H2O + 0,5N2. n(CO2) = 6 × 0,1 = 0,6 mol, m = 0,6 × 44 = 26,4 g. n(H2O) = 3,5 × 0,1 = 0,35 mol, m = 0,35 × 18 = 6,3 g. Tổng = 26,4 + 6,3 = 32,7 g. Phương án 26,4 g chỉ tính CO2; 31,8 g do nhầm n(H2O) = 0,3 mol; 39,0 g do nhầm n(H2O) = 0,7 mol (coi 7 H tạo 7 H2O)."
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
    "explanation": "n(C6H6) = 78/78 = 1 mol. C6H6 + HNO3 (đặc, H2SO4 đặc) → C6H5NO2 + H2O, H = 80% nên n(C6H5NO2) = 0,8 mol. C6H5NO2 + 6[H] (Fe, HCl) → C6H5NH2 + 2H2O, H = 90% nên n(aniline) = 0,8 × 0,9 = 0,72 mol. m = 0,72 × 93 = 66,96 g. Các phương án nhiễu: 93 g là bỏ cả hai hiệu suất; 74,4 g chỉ nhân hiệu suất bước 1 (0,8 × 93); 83,7 g chỉ nhân hiệu suất bước 2 (0,9 × 93)."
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
    "explanation": "Polymer được phân loại theo nguồn gốc thành ba nhóm: thiên nhiên (tinh bột, cellulose, protein, cao su thiên nhiên), bán tổng hợp/nhân tạo (tơ visco, tơ cellulose acetate) và tổng hợp (PE, PVC, PS, nylon, cao su buna...). Polyethylene được điều chế bằng cách trùng hợp ethylene nên là polymer tổng hợp. Tinh bột, cellulose có trong thực vật và protein trong tơ tằm là polymer thiên nhiên."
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
    "explanation": "Phản ứng trùng hợp xảy ra với các monomer có liên kết bội (như C=C) hoặc vòng kém bền có thể mở ra. Acrylonitrile CH2=CH-CN có liên kết C=C nên trùng hợp tạo polyacrylonitrile (tơ nitron/olon): nCH2=CH-CN → (-CH2-CH(CN)-)n. Ethane và CH3CH2CN chỉ có liên kết đơn nên không trùng hợp; benzene tuy có liên kết đôi trong vòng nhưng nhờ hệ liên hợp bền vững nên không tham gia trùng hợp."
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
    "explanation": "M(mắt xích C5H8O2) = 5×12 + 8×1 + 2×16 = 100 g/mol. Hệ số polymer hóa n = M(polymer)/M(mắt xích) = 250 000/100 = 2 500. Các phương án nhiễu: 25 000 và 250 sai bậc 10; 1 250 là chia cho 200. Lưu ý PMMA điều chế bằng trùng hợp methyl methacrylate CH2=C(CH3)COOCH3, mắt xích có cùng CTPT với monomer vì trùng hợp không tách phân tử nhỏ."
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
    "explanation": "Trùng ngưng là quá trình kết hợp nhiều phân tử nhỏ thành polymer đồng thời giải phóng các phân tử nhỏ như H2O. Nylon-6,6 điều chế từ hexamethylenediamine H2N[CH2]6NH2 và adipic acid HOOC[CH2]4COOH: nH2N[CH2]6NH2 + nHOOC[CH2]4COOH → (-HN[CH2]6NHCO[CH2]4CO-)n + 2nH2O. PE, PVC, PS đều được điều chế bằng trùng hợp từ monomer có liên kết C=C (không tách sản phẩm phụ)."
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
    "explanation": "nCH2=CH-CN → (-CH2-CH(CN)-)n. Phản ứng trùng hợp không giải phóng phân tử nhỏ nên theo bảo toàn khối lượng, khối lượng polymer lí thuyết bằng khối lượng monomer = 53 g (1 mol). Với hiệu suất 80%: m = 53 × 0,8 = 42,4 g. Phương án 53 g là bỏ qua hiệu suất; 66,25 g là chia cho hiệu suất (53/0,8); 26,5 g là nhầm lẫn khi chia đôi."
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
    "explanation": "Polymer thiên nhiên là polymer có nguồn gốc từ thiên nhiên: tinh bột và cellulose (từ thực vật), protein (từ động vật, thực vật), cao su thiên nhiên. Dãy PE, PVC, PS là chất dẻo tổng hợp; nylon-6, nylon-6,6, tơ nitron là tơ tổng hợp; cao su buna, cao su isoprene là cao su tổng hợp và PVC cũng là polymer tổng hợp. Chỉ có dãy tinh bột, cellulose, protein thỏa mãn yêu cầu."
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
    "explanation": "nC6H11NO → (-NH-[CH2]5-CO-)n (tơ capron/nylon-6). Trùng hợp mở vòng không giải phóng sản phẩm phụ nên khối lượng polymer lí thuyết = 226 g (2 mol caprolactam, mắt xích C6H11NO M = 113). Với hiệu suất 90%: m = 226 × 0,9 = 203,4 g. Phương án 226 g là quên hiệu suất; 251,1 g do chia cho hiệu suất (226/0,9); 101,7 g là tính theo 1 mol (113 × 0,9)."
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
    "explanation": "PTHH: nH2N[CH2]6NH2 + nHOOC[CH2]4COOH → (-HN[CH2]6NHCO[CH2]4CO-)n + 2nH2O. n(mắt xích) = 22,6/226 = 0,1 mol nên lí thuyết cần 0,1 mol adipic acid (14,6 g). Với hiệu suất 80%: m = 14,6/0,8 = 18,25 g. Phương án 14,6 g quên hiệu suất; 11,68 g nhân thay vì chia (14,6 × 0,8); 29,2 g là nhân đôi (nhầm hệ số của H2O)."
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
    "explanation": "Mỗi phân tử Cl2 thay 1 nguyên tử H bằng 1 nguyên tử Cl: (C2H3Cl)k + Cl2 → C2kH(3k-1)Cl(k+1) + HCl. M(sản phẩm) = 62,5k + 34,5 (thêm 35,5 và bớt 1). %Cl = 35,5(k + 1)/(62,5k + 34,5) = 0,6396 nên 35,5k + 35,5 = 39,975k + 22,07, suy ra k ≈ 3. Kiểm tra với k = 3: 142/222 = 0,6396 = 63,96%. Với k = 2: 106,5/159,5 = 66,8%; k = 4: 177,5/284,5 = 62,4%: đều khác đề."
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
    "explanation": "Chất dẻo nhiệt dẻo (PE, PP, PVC, PS...) có mạch thẳng hoặc phân nhánh, mềm ra khi đun nóng và rắn lại khi làm nguội nên có thể tái chế. Chất dẻo nhiệt rắn (bakelite/rezit, melamine-formaldehyde) có cấu trúc mạng không gian ba chiều, khi đã đóng rắn thì không nóng chảy lại mà bị phân hủy ở nhiệt độ cao, vì vậy dùng làm vỏ ổ cắm, tay cầm chịu nhiệt. Cần phân biệt ba dạng mạch: không phân nhánh, phân nhánh và mạng không gian."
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
    "explanation": "Polyethylene là sản phẩm trùng hợp ethylene: nCH2=CH2 → (-CH2-CH2-)n (áp suất cao, nhiệt độ cao, xúc tác peroxide hoặc xúc tác Ziegler–Natta). Mắt xích là -CH2-CH2-, M = 28. Propylene tạo polypropylene (PP), vinyl chloride tạo PVC, styrene tạo polystyrene (PS). Quy tắc đặt tên: poly + tên monomer."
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
    "explanation": "nCH2=CH2 → (-CH2-CH2-)n. n(C2H4) = 56/28 = 2 mol, khối lượng polymer lí thuyết = 56 g (bảo toàn khối lượng, không có sản phẩm phụ). Hiệu suất 80% nên m(PE) = 56 × 0,8 = 44,8 g. Phương án 56 g quên hiệu suất; 70 g do chia cho hiệu suất (56/0,8); 28 g là tính theo 1 mol."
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
    "explanation": "Mắt xích của PE là -CH2-CH2-, M = 2×12 + 4×1 = 28 g/mol. Hệ số polymer hóa n = 420 000/28 = 15 000. Phương án 42 000 ứng với M(mắt xích) = 10 và 30 000 ứng với M = 14 (nhầm mắt xích là -CH2-); 10 500 ứng với M = 40. Kết quả này cho thấy một phân tử PE chứa hàng chục nghìn mắt xích, chiều dài mạch rất lớn."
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
    "explanation": "Propylene CH2=CH-CH3 trùng hợp: nCH2=CH-CH3 → (-CH2-CH(CH3)-)n. Mắt xích là -CH2-CH(CH3)-, M = 42. Phương án 2 là mắt xích PE, phương án 3 là mắt xích PVC, phương án 4 là mắt xích polystyrene. Trong phản ứng trùng hợp, mắt xích có thành phần giống hệt monomer (chỉ mất liên kết π)."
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
    "explanation": "n(C3H8) = 44/44 = 1 kmol. Giai đoạn 1: n(C3H6) = 1 × 0,5 = 0,5 kmol. Giai đoạn 2: n(mắt xích PP) = 0,5 × 0,8 = 0,4 kmol. m(PP) = 0,4 × 42 = 16,8 kg. Các phương án nhiễu: 42 kg là bỏ cả hai hiệu suất; 33,6 kg chỉ nhân hiệu suất 80% (42 × 0,8); 21 kg chỉ nhân hiệu suất 50% (42 × 0,5). Với bài nhiều giai đoạn, hiệu suất chung bằng tích các hiệu suất thành phần: 0,5 × 0,8 = 0,4."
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
    "explanation": "HDPE (điều chế bằng xúc tác Ziegler–Natta, áp suất thấp) có mạch gần như thẳng, ít nhánh nên các mạch xếp khít vào nhau, mật độ cao (0,94–0,97 g/cm³), cứng và bền hơn; dùng làm chai, can nhựa. LDPE (trùng hợp ở áp suất cao với xúc tác radical) có nhiều nhánh làm mạch khó xếp khít, mật độ thấp (0,91–0,93 g/cm³), mềm, dẻo; dùng làm màng bọc, túi nilon. Cả hai đều có mắt xích -CH2-CH2- và không tan trong nước."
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
    "explanation": "n(mắt xích C3H6) = 8,4/42 = 0,2 mol. PTHH (tính theo mắt xích): C3H6 + 4,5O2 → 3CO2 + 3H2O. n(CO2) = 0,6 mol, m = 0,6 × 44 = 26,4 g. n(H2O) = 0,6 mol, m = 0,6 × 18 = 10,8 g. Tổng = 26,4 + 10,8 = 37,2 g. Phương án 26,4 g chỉ tính CO2; 10,8 g chỉ tính H2O; 74,4 g nhân đôi. Kiểm tra bảo toàn khối lượng: 8,4 + 0,9 × 32 = 37,2 g, khớp."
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
    "explanation": "Gọi n(C2H4) = n(C3H6) = x thì 28x + 42x = 14 nên x = 0,2 mol (tức 5,6 g C2H4 và 8,4 g C3H6). Mỗi alkene có 1 liên kết C=C cộng 1 phân tử Br2: CH2=CH2 + Br2 → CH2Br-CH2Br; CH2=CH-CH3 + Br2 → CH2Br-CHBr-CH3. n(Br2) = 0,2 + 0,2 = 0,4 mol. Phương án 0,5 mol coi toàn bộ là ethylene (14/28); 0,33 mol coi toàn bộ là propylene (14/42); 0,2 mol chỉ tính một chất."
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
    "explanation": "n(mắt xích PE) = 16,8/28 = 0,6 kmol. Giai đoạn 2 (H = 80%): n(C2H4 cần) = 0,6/0,8 = 0,75 kmol. Giai đoạn 1 (H = 75%): n(C2H5OH cần) = 0,75/0,75 = 1 kmol. m(C2H5OH) = 1 × 46 = 46 kg. Phương án 27,6 kg là nhân tích hai hiệu suất 0,6 thay vì chia; 36,8 kg chỉ nhân 0,8; 61,3 kg chỉ chia hiệu suất 75% (46/0,75), bỏ qua hiệu suất giai đoạn trùng hợp."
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
    "explanation": "PP có mạch có nhóm -CH3 làm tăng độ cứng và nhiệt độ nóng chảy (khoảng 160–170 °C), cao hơn PE (khoảng 105–135 °C), do đó chịu nhiệt tốt hơn nên được dùng làm hộp đựng thực phẩm dùng lò vi sóng, bình sữa, đồ gia dụng, sợi dệt. PE (đặc biệt LDPE) mềm, dai, dùng làm màng bọc, túi, chai. Cả hai đều là chất dẻo nhiệt dẻo, đều cấu tạo từ carbon, hydrogen và không tan trong nước."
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
    "explanation": "PVC được điều chế bằng trùng hợp vinyl chloride: nCH2=CHCl → (-CH2-CHCl-)n (xúc tác peroxide, nhiệt độ, áp suất). Mắt xích -CH2-CHCl- có M = 62,5. Monomer ethylene tạo PE, propylene tạo PP, styrene tạo PS. Vinyl chloride được điều chế công nghiệp từ ethylene (qua 1,2-dichloroethane) hoặc từ acetylene + HCl."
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
    "explanation": "nCH2=CHCl → (-CH2-CHCl-)n. n(vinyl chloride) = 62,5/62,5 = 1 mol. Trùng hợp không tạo sản phẩm phụ nên khối lượng lí thuyết = 62,5 g. Hiệu suất 80% nên m(PVC) = 62,5 × 0,8 = 50 g. Phương án 62,5 g quên hiệu suất; 78,1 g là chia cho hiệu suất (62,5/0,8); 25 g là nhầm hiệu suất."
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
    "explanation": "n(C2H2) = 13/26 = 0,5 kmol. C2H2 + HCl → CH2=CHCl: n(VC) = 0,5 × 0,8 = 0,4 kmol. nCH2=CHCl → PVC: n(mắt xích) = 0,4 × 0,75 = 0,3 kmol. m(PVC) = 0,3 × 62,5 = 18,75 kg. Các phương án nhiễu: 31,25 kg bỏ cả hai hiệu suất; 25 kg chỉ nhân 0,8 (0,4 × 62,5); 23,4 kg chỉ nhân 0,75 (0,5 × 0,75 × 62,5). Hiệu suất chung 0,8 × 0,75 = 0,6."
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
    "explanation": "n(PVC) = 62,5/62,5 = 1 kmol. n(VC) cần = 1/0,8 = 1,25 kmol; n(C2H2) cần = 1,25/0,8 = 1,5625 kmol; n(CH4) cần = 2 × 1,5625/0,5 = 6,25 kmol. V(CH4) = 6,25 × 22,4 = 140 m³. Khí thiên nhiên chứa 80% CH4 nên V = 140/0,8 = 175 m³. Phương án 140 m³ quên hàm lượng CH4; 112 m³ nhân 0,8 thay vì chia; 218,75 m³ chia hàm lượng 80% hai lần."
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
    "explanation": "Polystyrene là sản phẩm trùng hợp styrene (vinylbenzene): nC6H5-CH=CH2 → (-CH2-CH(C6H5)-)n. Mắt xích -CH2-CH(C6H5)- có M = 104. PS là chất dẻo cứng, trong suốt, cách nhiệt và cách điện tốt, dễ gia công; dạng xốp (EPS) dùng làm hộp xốp, vật liệu cách nhiệt. Ethylene tạo PE, vinyl chloride tạo PVC, acrylonitrile tạo tơ nitron."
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
    "explanation": "Mắt xích polystyrene là -CH2-CH(C6H5)-, CTPT C8H8, M = 8×12 + 8×1 = 104 g/mol (bằng M của styrene). Số mắt xích n = 104 000/104 = 1 000. Phương án 2 000 và 500 ứng với M(mắt xích) = 52 và 208 (nhầm hệ số); 10 400 sai bậc 10. Đây là cách tính độ trùng hợp thông thường cho mọi polymer trùng hợp."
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
    "explanation": "n(styrene) = 52/104 = 0,5 mol. Hiệu suất 80% nên n(styrene đã trùng hợp) = 0,4 mol và n(styrene dư) = 0,5 - 0,4 = 0,1 mol. Chỉ styrene dư cộng Br2: C6H5CH=CH2 + Br2 → C6H5CHBr-CH2Br nên n(Br2) = 0,1 mol, m = 0,1 × 160 = 16 g. Phương án 64 g ứng với 0,4 mol (tính nhầm cho phần styrene đã trùng hợp); 80 g ứng với 0,5 mol (toàn bộ styrene); 8 g ứng với 0,05 mol."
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
    "explanation": "PVC là chất rắn vô định hình, cách điện tốt, bền với acid, base và nhiều hóa chất, ít cháy hơn PE; được dùng làm ống dẫn nước, vỏ bọc dây điện, vải giả da, màng mỏng, sàn nhựa. PVC không tan trong nước, được điều chế bằng trùng hợp (không phải trùng ngưng) và có chứa Cl (khoảng 56,8% khối lượng). Cần lưu ý PVC khi cháy hay bị nhiệt phân mạnh (trên 140 °C) sẽ giải phóng HCl độc hại."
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
    "explanation": "n(mắt xích C2H3Cl) = 6,25/62,5 = 0,1 mol. Đốt cháy: C2H3Cl + 2,5O2 → 2CO2 + H2O + HCl, nên n(HCl) = 0,1 mol. HCl + AgNO3 → AgCl↓ + HNO3: n(AgCl) = 0,1 mol, m = 0,1 × 143,5 = 14,35 g. Phương án 28,7 g là nhân đôi; 10,8 g là khối lượng Ag (0,1 × 108) do nhầm sản phẩm; 1,435 g sai bậc 10. CO2 không phản ứng với AgNO3 nên không tạo kết tủa."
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
    "explanation": "n(C2H3Cl) = 6,25/62,5 = 0,1 mol: C2H3Cl + 2,5O2 → 2CO2 + H2O + HCl (1 H dùng tạo HCl) nên CO2 = 0,2 mol, H2O = 0,1 mol. n(C2H4) = 2,8/28 = 0,1 mol: C2H4 + 3O2 → 2CO2 + 2H2O nên CO2 = 0,2 mol, H2O = 0,2 mol. Tổng n(CO2) = 0,4 mol (17,6 g), n(H2O) = 0,3 mol (5,4 g); m = 17,6 + 5,4 = 23,0 g. Phương án 23,9 g do coi PVC tạo 0,15 mol H2O (quên HCl lấy mất 1 H); 17,6 g chỉ tính CO2."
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
    "explanation": "Aniline có nhóm -NH2 hoạt hóa mạnh vòng benzene ở các vị trí ortho và para nên phản ứng với nước bromine tạo kết tủa trắng 2,4,6-tribromoaniline: C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr. Methylamine, ethyl acetate và glycine không có vòng thơm hoạt hóa nên không cho kết tủa với nước bromine. Phản ứng này dùng để nhận biết aniline."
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
    "explanation": "Nylon-6,6 điều chế từ hexamethylenediamine và adipic acid, mạch chứa các nhóm -CO-NH- (liên kết amide) nên là tơ poliamide. Tơ nitron (polyacrylonitrile) chứa nhóm -CN; tơ visco và cellulose acetate là tơ bán tổng hợp từ cellulose. Các tơ poliamide khác: nylon-6 (capron), nylon-7 (enanth). Chúng giống protein ở chỗ đều có liên kết -CO-NH-."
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
    "explanation": "Amine bậc một có dạng C4H9-NH2 nên số đồng phân bằng số gốc butyl: n-butyl CH3CH2CH2CH2-, sec-butyl CH3CH2CH(CH3)-, isobutyl (CH3)2CHCH2- và tert-butyl (CH3)3C-. Vậy có 4 đồng phân amine bậc một: butan-1-amine, butan-2-amine, 2-methylpropan-1-amine, 2-methylpropan-2-amine. Con số 8 là tổng số đồng phân amine (mọi bậc) của C4H11N."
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
    "explanation": "n(Ala) = 8,9/89 = 0,1 mol; n(NaOH) = 0,15 mol nên NaOH dư 0,05 mol. PTHH: H2N-CH(CH3)-COOH + NaOH → H2N-CH(CH3)-COONa + H2O. Chất rắn gồm muối: 0,1 × 111 = 11,1 g và NaOH dư: 0,05 × 40 = 2 g. Tổng = 13,1 g. Phương án 11,1 g quên NaOH dư; 17,1 g cộng cả 6 g NaOH ban đầu; 10,9 g là cộng nhầm khối lượng alanine (8,9 g) với NaOH dư."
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
    "explanation": "Amine đơn chức chỉ có 1 nguyên tử N nên %N = 14/M × 100% = 23,73%, suy ra M = 14/0,2373 = 59 g/mol. Amine no đơn chức CnH2n+3N có M = 14n + 17 = 59 nên n = 3, X là C3H9N. Kiểm tra các amine khác: CH5N có %N = 45,2%; C2H7N có %N = 31,1%; C4H11N có %N = 19,2%, đều không khớp."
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
    "explanation": "Tripeptide Gly-Ala-Gly có 2 liên kết peptide và 1 nhóm -COOH tự do ở đầu C (cùng 1 nhóm -NH2 ở đầu N không phản ứng với NaOH). PTHH: Gly-Ala-Gly + 3NaOH → 2H2N-CH2-COONa + H2N-CH(CH3)-COONa + H2O. Vậy n(NaOH) = 3 × 0,1 = 0,3 mol. Tổng quát: n peptide mạch hở gồm n gốc α-amino acid (mỗi gốc 1 nhóm -COOH) cần n mol NaOH. Phương án 0,2 mol chỉ tính 2 liên kết peptide, bỏ sót nhóm -COOH tự do."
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
    "explanation": "Nylon-6 (capron) điều chế từ caprolactam: n C6H11NO → (-NH-[CH2]5-CO-)n. Mắt xích -NH-[CH2]5-CO- có công thức C6H11NO, M = 113. Số mắt xích n = 17 176/113 = 152. Phương án 121 là kết quả của tơ nylon-6,6 với M = 27 346 (mắt xích 226); 120 và 200 là các giá trị làm tròn không có cơ sở. Chú ý M(mắt xích) phải tính theo đúng loại polymer."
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
    "explanation": "M(CH3NH2) = 31; M(Gly) = 75. m(X) = 0,1 × 31 + 0,2 × 75 = 3,1 + 15 = 18,1 g. Mỗi chất có 1 nhóm -NH2 phản ứng với 1 HCl nên n(HCl) = 0,1 + 0,2 = 0,3 mol, m(HCl) = 0,3 × 36,5 = 10,95 g. Bảo toàn khối lượng: m(muối) = 18,1 + 10,95 = 29,05 g. Kiểm tra: CH3NH3Cl (67,5) × 0,1 + ClH3N-CH2-COOH (111,5) × 0,2 = 6,75 + 22,3 = 29,05 g. 18,1 g quên HCl; 32,7 g và 40,0 g tính với 0,4 mol và 0,6 mol HCl."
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
    "explanation": "n(Gly) = 7,5/75 = 0,1 mol; n(HCl) = 0,15 mol nên HCl dư 0,05 mol, X gồm 0,1 mol ClH3N-CH2-COOH và 0,05 mol HCl. NaOH phản ứng: ClH3N-CH2-COOH + 2NaOH → H2N-CH2-COONa + NaCl + 2H2O (0,1 mol cần 0,2 mol NaOH) và HCl + NaOH → NaCl + H2O (0,05 mol cần 0,05 mol). Tổng n(NaOH) = 0,25 mol, V = 250 mL. Cách nhanh: n(NaOH) = n(COOH của Gly) + n(HCl ban đầu) = 0,1 + 0,15 = 0,25 mol."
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
    "explanation": "Xét từng chất: CH3NH2 và C6H5NH2 là base nên chỉ phản ứng với HCl; glucose không phản ứng với cả hai; saccharose bị thủy phân trong acid nhưng không phản ứng NaOH. H2N-CH2-COOH lưỡng tính phản ứng được với cả hai; CH3COOCH3 và HCOOCH3 là ester bị thủy phân trong cả HCl và NaOH (đun nóng); Gly-Ala là peptide bị thủy phân trong cả acid và kiềm. Vậy có 4 chất: Gly, CH3COOCH3, HCOOCH3, Gly-Ala."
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
    "explanation": "Cao su thiên nhiên (lấy từ mủ cây cao su) là polymer của isoprene CH2=C(CH3)-CH=CH2 (C5H8), có cấu hình cis-1,4: nCH2=C(CH3)-CH=CH2 → (-CH2-C(CH3)=CH-CH2-)n. Buta-1,3-diene tạo cao su buna; chloroprene tạo cao su cloropren; styrene tạo polystyrene hoặc đồng trùng hợp với butadiene tạo buna-S. Mắt xích của cao su thiên nhiên có M = 68."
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
    "explanation": "Cao su buna là sản phẩm trùng hợp buta-1,3-diene với xúc tác Na: nCH2=CH-CH=CH2 → (-CH2-CH=CH-CH2-)n. Mắt xích có M = 54. Isoprene tạo cao su isoprene (giống cao su thiên nhiên); vinyl chloride tạo PVC; acrylonitrile tạo tơ nitron hoặc đồng trùng hợp với butadiene tạo cao su buna-N."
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
    "explanation": "Mỗi cầu nối -S-S- thay thế 2 nguyên tử H nên đoạn polymer gồm k mắt xích isoprene (C5H8, M = 68) và 1 cầu nối có khối lượng 68k - 2 + 64 = 68k + 62. %S = 64/(68k + 62) = 0,02 nên 68k + 62 = 3200, suy ra k = 3138/68 ≈ 46. Vậy trung bình cứ khoảng 46 mắt xích isoprene thì có 1 cầu nối disulfide. Kiểm tra: 64/(68×46 + 62) = 64/3190 = 2,006% ≈ 2%."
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
    "explanation": "Cao su thiên nhiên có tính đàn hồi cao, cách điện và cách nhiệt, không thấm nước và khí. Nó không tan trong nước, ethanol, nhưng tan trong các dung môi không phân cực như xăng, benzene. Cao su chưa lưu hóa trở nên dính khi nóng và giòn khi lạnh, nên cần lưu hóa để cải thiện tính chất. Vì vậy phương án 'tan tốt trong nước', 'dẫn điện tốt', 'cứng giòn' đều sai."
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
    "explanation": "n(Br2) = 32/160 = 0,2 mol. Mỗi mắt xích butadiene (-CH2-CH=CH-CH2-, M = 54) còn 1 liên kết C=C cộng 1 Br2 nên n(butadiene) = 0,2 mol, khối lượng 0,2 × 54 = 10,8 g. Khối lượng styrene (mắt xích M = 104) = 21,2 - 10,8 = 10,4 g, n = 10,4/104 = 0,1 mol. Tỉ lệ butadiene : styrene = 0,2 : 0,1 = 2 : 1. Các phương án khác không thỏa mãn khối lượng cao su 21,2 g."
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
    "explanation": "Cao su buna-N là sản phẩm đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN): nCH2=CH-CH=CH2 + nCH2=CH-CN → (-CH2-CH=CH-CH2-CH2-CH(CN)-)n. Chữ N chỉ nitrogen trong nhóm -CN. Cao su buna-N bền với dầu mỡ nên dùng làm ống dẫn nhiên liệu, gioăng. Buta-1,3-diene với styrene cho cao su buna-S (bền mòn, làm lốp xe)."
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
    "explanation": "n(C4H10) = 58/58 = 1 kmol. Giai đoạn 1: n(C4H6) = 1 × 0,6 = 0,6 kmol. Giai đoạn 2: n(mắt xích) = 0,6 × 0,75 = 0,45 kmol. m(cao su) = 0,45 × 54 = 24,3 kg. Các phương án nhiễu: 54 kg là bỏ hai hiệu suất; 32,4 kg chỉ nhân 0,6; 40,5 kg chỉ nhân 0,75. Hiệu suất chung của quá trình = 0,6 × 0,75 = 0,45."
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
    "explanation": "Khi lưu hóa, lưu huỳnh tạo các cầu nối -S-S- giữa các mạch polymer, chuyển cấu trúc mạch thẳng thành mạng lưới không gian. Cao su lưu hóa có độ bền kéo, độ đàn hồi, khả năng chịu nhiệt và mài mòn tốt hơn nhiều so với cao su thô; không bị dính khi nóng, không giòn khi lạnh và khó tan trong dung môi hơn. Lưu hóa không làm cao su tan trong nước, không giảm khối lượng riêng đáng kể và làm giảm (chứ không tăng) số liên kết C=C."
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
    "explanation": "Mỗi mắt xích isoprene -CH2-C(CH3)=CH-CH2- (C5H8) có 1 liên kết C=C cộng 1 HCl tạo mắt xích -CH2-CCl(CH3)-CH2-CH2- (C5H9Cl), M = 5×12 + 9 + 35,5 = 104,5. %Cl = 35,5/104,5 × 100% = 33,97%. Phương án 25,6%, 44,9%, 52,2% là các kết quả sai khi tính nhầm khối lượng mắt xích hoặc số nguyên tử Cl. Cao su hydrochloride dùng làm màng bọc, chống ẩm."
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
    "explanation": "Mắt xích -CH2-CH=CH-CH2- (C4H6) có M = 54. Số mắt xích n = 162 000/54 = 3 000. Mỗi mắt xích chứa 1 liên kết C=C cộng được 1 phân tử Br2 nên một phân tử cao su cộng tối đa 3 000 phân tử Br2. Phương án 1 500 coi mỗi mắt xích cộng 0,5 Br2; 6 000 coi mỗi mắt xích cộng 2 Br2; 162 000 là chính phân tử khối."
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
    "explanation": "Vật liệu composite là vật liệu tổ hợp gồm ít nhất hai thành phần có bản chất khác nhau (vật liệu nền và vật liệu cốt) phân bố liên tục, không hòa tan vào nhau nhưng liên kết chặt chẽ nhờ lực bám dính ở bề mặt phân chia, nhờ đó có tính chất vượt trội so với từng thành phần riêng lẻ. Hợp kim là hỗn hợp đồng nhất của các kim loại (hòa tan vào nhau) nên không phải composite."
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
    "explanation": "Vật liệu cốt (sợi thủy tinh, sợi carbon, sợi thép, hạt...) đóng vai trò chịu lực chính nên quyết định độ bền, độ cứng. Vật liệu nền (nhựa, kim loại, gốm...) có vai trò liên kết các phần tử cốt, truyền ứng suất, bảo vệ cốt khỏi tác động môi trường và tạo hình cho vật liệu. Chất xúc tác và chất tạo màu không phải là thành phần cấu trúc chính của composite."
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
    "explanation": "Bê tông cốt thép gồm nền là bê tông (xi măng, cát, đá) và cốt là các thanh thép; thép chịu kéo, bê tông chịu nén nên vật liệu tổ hợp chịu lực tốt hơn. Thép carbon là hợp kim Fe-C (dung dịch rắn), thủy tinh thạch anh (SiO2) và nhôm nguyên chất đều chỉ gồm một pha hoặc là hợp chất/đơn chất duy nhất nên không phải composite. Các ví dụ khác: sợi thủy tinh (FRP), ván ép, vỏ tàu composite."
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
    "explanation": "Composite FRP có khối lượng riêng nhỏ (khoảng 1,5–2 g/cm³, so với thép ≈ 7,8 g/cm³), độ bền riêng cao, không gỉ, chống ăn mòn hóa chất, cách điện, cách nhiệt và dễ tạo các hình dạng phức tạp nên dùng làm vỏ tàu, bồn chứa, thân xe, ống dẫn. Nhược điểm: nền nhựa không chịu được nhiệt độ cao (thường vài trăm độ C trở xuống), khó tái chế. Do đó các phương án 'dẫn điện tốt hơn thép', 'chịu trên 1000 °C', 'khối lượng riêng lớn hơn thép' đều sai."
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
    "explanation": "Xét 1 cm³ composite: thể tích sợi thủy tinh 0,6 cm³ có khối lượng 0,6 × 2,5 = 1,5 g; thể tích nhựa nền 0,4 cm³ có khối lượng 0,4 × 1,2 = 0,48 g. Tổng khối lượng = 1,98 g nên khối lượng riêng = 1,98 g/cm³. Phương án 1,85 g/cm³ là trung bình cộng đơn giản (2,5 + 1,2)/2 = 1,85 (sai vì không tính theo tỉ lệ thể tích); 3,70 g/cm³ là tổng hai khối lượng riêng; 1,50 g/cm³ chỉ là phần đóng góp của sợi thủy tinh."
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
    "explanation": "M(Na2O·CaO·6SiO2) = 62 + 56 + 6 × 60 = 478 g/mol. Khối lượng SiO2 trong 1 mol = 6 × 60 = 360 g. %SiO2 = 360/478 × 100% = 75,3%. Phương án 12,97% là phần trăm của Na2O (62/478), còn 66,7% và 50,0% là những giá trị sai khi tính nhầm số mol SiO2. Tỉ lệ SiO2 cao là lí do thủy tinh cứng, bền hóa học."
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
    "explanation": "Composite được phân loại theo dạng cốt thành: cốt sợi (sợi thủy tinh, sợi carbon), cốt hạt (bê tông với cát và đá) và cốt tấm/lớp (laminate). Ván ép gồm nhiều lớp gỗ mỏng xếp vuông góc thớ và dán bằng keo nhựa (nền) nên là composite dạng lớp, có độ bền đồng đều theo các phương hơn gỗ nguyên khối. Nền của ván ép là nhựa keo nên không phải composite nền kim loại."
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
    "explanation": "Khối lượng PP = 6 × 70% = 4,2 g. Số mol mắt xích C3H6 = 4,2/42 = 0,1 mol. Đốt cháy: C3H6 + 4,5O2 → 3CO2 + 3H2O, nên n(CO2) = 3 × 0,1 = 0,3 mol. V(CO2) = 0,3 × 22,4 = 6,72 L. Sợi thủy tinh (SiO2, silicate) không cháy nên không tạo CO2. Phương án 2,24 L ứng với 0,1 mol (quên hệ số 3); 4,48 L ứng với 0,2 mol; 22,4 L ứng với tính theo 6 g PP (sai vì còn 30% sợi thủy tinh)."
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
    "explanation": "PTHH: nH2N-C6H4-NH2 + nHOOC-C6H4-COOH → (-HN-C6H4-NH-CO-C6H4-CO-)n + 2nH2O. n(mắt xích) = 23,8/238 = 0,1 kmol nên lí thuyết cần 0,1 kmol terephthalic acid (16,6 kg). Do hiệu suất 80% nên lượng thực tế cần = 0,1/0,8 = 0,125 kmol, m = 0,125 × 166 = 20,75 kg. Phương án 16,6 kg quên hiệu suất; 25,9 kg là chia hiệu suất hai lần; 33,2 kg là nhân đôi do nhầm hệ số 2 của H2O."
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
    "explanation": "M(mắt xích C3H3N) = 3×12 + 3 + 14 = 53 nên 53 kg PAN ứng với 1 kmol mắt xích, chứa 3 kmol C. Hiệu suất carbon hóa 60% nên n(C thu được) = 3 × 0,6 = 1,8 kmol, m = 1,8 × 12 = 21,6 kg. Phương án 36 kg là bỏ qua hiệu suất; 31,8 kg là nhân 53 với 0,6 (nhầm khối lượng PAN thành khối lượng carbon); 14,4 kg ứng với hiệu suất 40%."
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
    "explanation": "Tinh bột thủy phân (acid hoặc enzyme) tạo glucose: (C6H10O5)n + nH2O → nC6H12O6. Glucose lên men rượu: C6H12O6 → 2C2H5OH + 2CO2. Ethanol bị oxi hóa bằng men giấm: C2H5OH + O2 → CH3COOH + H2O. Vậy X là glucose, Y là ethanol. Saccharose không phải sản phẩm thủy phân tinh bột; methanol hay ethylene glycol không tạo từ glucose bằng lên men."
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
    "explanation": "Vinyl acetate điều chế bằng cộng acetic acid vào acetylene: CH≡CH + CH3COOH → CH3COOCH=CH2 (xúc tác Zn(CH3COO)2, 170–200 °C). Vinyl alcohol không bền, chuyển ngay thành acetaldehyde nên không dùng làm chất đầu; ethanol với CH3COOH cho ethyl acetate (CH3COOC2H5), không phải vinyl acetate; ethylene cộng CH3COOH cho ethyl acetate hoặc phải oxi hóa đặc biệt. Vì vậy chọn acetylene."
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
    "explanation": "Dầu thực vật chứa nhiều gốc acid béo không no nên ở thể lỏng. Khi cộng H2 (xúc tác Ni, nhiệt độ, áp suất) vào các liên kết C=C, chất béo chuyển thành dạng no, rắn hoặc nửa rắn: (C17H33COO)3C3H5 + 3H2 → (C17H35COO)3C3H5. Sản phẩm là bơ nhân tạo (margarine). Xà phòng hóa tạo xà phòng và glycerol; thủy phân acid tạo glycerol và acid béo; oxi hóa bằng KMnO4 phá hủy mạch carbon."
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
    "explanation": "n(CH3OH) = 32/32 = 1 mol; n(CH3COOH) = 60/60 = 1 mol, tỉ lệ 1 : 1 nên tính theo chất nào cũng được. PTHH: CH3COOH + CH3OH ⇌ CH3COOCH3 + H2O. n(ester lí thuyết) = 1 mol; hiệu suất 60% nên n(ester) = 0,6 mol. m = 0,6 × 74 = 44,4 g. Phương án 74 g là quên hiệu suất; 37,0 g ứng với hiệu suất 50%; 29,6 g ứng với hiệu suất 40%."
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
    "explanation": "n(mắt xích) = 162/162 = 1 kmol → 1 kmol glucose → 2 kmol C2H5OH (lí thuyết). Hiệu suất giai đoạn 1: n(C2H5OH) = 2 × 0,8 = 1,6 kmol. C2H5OH + O2 → CH3COOH + H2O với hiệu suất 90%: n(CH3COOH) = 1,6 × 0,9 = 1,44 kmol. m = 1,44 × 60 = 86,4 kg. Các phương án nhiễu: 120 kg là bỏ cả hai hiệu suất (2 × 60); 96 kg chỉ nhân 0,8; 108 kg chỉ nhân 0,9."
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
    "explanation": "Thủy phân X thu được acetaldehyde chứng tỏ alcohol tạo ra là vinyl alcohol CH2=CHOH (không bền, chuyển hóa thành CH3CHO). Vậy X có dạng RCOOCH=CH2; với C4H6O2 thì R là CH3-: CH3COOCH=CH2 (vinyl acetate): CH3COOCH=CH2 + NaOH → CH3COONa + CH3CHO. Các phương án khác: HCOOCH2CH=CH2 cho allyl alcohol; CH2=CHCOOCH3 cho methanol; HCOOCH=CH-CH3 cho propanal (CH3CH2CHO)."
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
    "explanation": "X là muối amoni (hoặc muối alkylamoni) của acid carboxylic. Có hai công thức thỏa C2H7NO2: CH3COONH4 (ammonium acetate) cho khí NH3: CH3COONH4 + NaOH → CH3COONa + NH3↑ + H2O; và HCOONH3CH3 (methylammonium formate) cho khí CH3NH2: HCOONH3CH3 + NaOH → HCOONa + CH3NH2↑ + H2O. Cả NH3 và CH3NH2 đều làm xanh quỳ tím ẩm. Vậy có 2 công thức cấu tạo phù hợp."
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
    "explanation": "CH3COONH4 + NaOH → CH3COONa + NH3↑ + H2O nên n(CH3COONa) = 0,1 mol, m = 0,1 × 82 = 8,2 g. HCOONH3CH3 + NaOH → HCOONa + CH3NH2↑ + H2O nên n(HCOONa) = 0,1 mol, m = 0,1 × 68 = 6,8 g. Tổng khối lượng muối = 8,2 + 6,8 = 15,0 g. Phương án 8,2 g và 6,8 g chỉ tính một muối; 30,0 g nhân đôi do nhầm số mol."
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
    "explanation": "Ester của phenol thủy phân cho acid và phenol; cả hai đều phản ứng với NaOH nên tỉ lệ 1 : 2: CH3COOC6H5 + 2NaOH → CH3COONa + C6H5ONa + H2O. n(ester) = 13,6/136 = 0,1 mol, n(NaOH) = 0,2 mol (8 g), n(H2O) = 0,1 mol (1,8 g). Bảo toàn khối lượng: m(muối) = 13,6 + 8 - 1,8 = 19,8 g. Kiểm tra: 0,1 × 82 + 0,1 × 116 = 8,2 + 11,6 = 19,8 g. Phương án 8,2 g và 11,6 g chỉ là một muối; 21,6 g quên trừ khối lượng nước."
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
    "explanation": "n(C2H5OH) = 92/46 = 2 kmol. Theo phương trình Lebedev, 2 kmol ethanol cho 1 kmol C4H6 (lí thuyết). Hiệu suất 50% nên n(C4H6) = 0,5 kmol. Trùng hợp với hiệu suất 80%: n(mắt xích) = 0,5 × 0,8 = 0,4 kmol. m(cao su) = 0,4 × 54 = 21,6 kg. Phương án 54 kg là bỏ cả hai hiệu suất; 27 kg chỉ nhân 0,5; 43,2 kg chỉ nhân 0,8."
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
    "explanation": "Theo dãy điện hóa của kim loại (thế điện cực chuẩn tăng dần), tính khử giảm dần theo thứ tự: Mg (-2,37 V) > Zn (-0,76 V) > Fe (-0,44 V) > Cu (+0,34 V). Dãy 'Cu, Fe, Zn, Mg' là thứ tự ngược lại (tính khử tăng dần); hai dãy còn lại đảo vị trí Mg/Zn/Fe hoặc Cu/Fe. Quy tắc nhớ: kim loại càng đứng trước trong dãy thì tính khử càng mạnh, ion của nó có tính oxi hóa càng yếu."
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
    "explanation": "Cu có thế điện cực chuẩn E°(Cu²⁺/Cu) = +0,34 V > E°(2H⁺/H2) = 0 V nên Cu đứng sau H trong dãy điện hóa, không đẩy được H2 khỏi HCl loãng. Zn (-0,76 V), Fe (-0,44 V) và Mg (-2,37 V) đứng trước H nên đều tan: Zn + 2HCl → ZnCl2 + H2; Fe + 2HCl → FeCl2 + H2; Mg + 2HCl → MgCl2 + H2. Lưu ý Fe tạo muối Fe(II), không phải Fe(III)."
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
    "explanation": "Các thế điện cực chuẩn: E°(Ag⁺/Ag) = +0,80 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Zn²⁺/Zn) = -0,76 V. Thế điện cực chuẩn càng dương thì dạng oxi hóa (ion kim loại) có tính oxi hóa càng mạnh, nên Ag⁺ mạnh nhất. Thứ tự tính oxi hóa: Ag⁺ > Cu²⁺ > Fe²⁺ > Zn²⁺, ngược với thứ tự tính khử của kim loại tương ứng."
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
    "explanation": "PTHH: Zn + CuSO4 → ZnSO4 + Cu. Với 0,1 mol CuSO4 (Zn dư) có 0,1 mol Zn tan (mất 0,1 × 65 = 6,5 g) và 0,1 mol Cu bám vào thanh (thêm 0,1 × 64 = 6,4 g). Khối lượng thanh thay đổi = 6,4 - 6,5 = -0,1 g, tức giảm 0,1 g. Phương án 'tăng 0,1 g' nhầm dấu; 'giảm 6,5 g' chỉ tính khối lượng Zn tan; 'tăng 6,4 g' chỉ tính khối lượng Cu bám."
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
    "explanation": "PTHH: Fe + CuSO4 → FeSO4 + Cu. Mỗi mol Fe tan (56 g) thay bằng 1 mol Cu bám vào (64 g) làm khối lượng thanh tăng 8 g. Độ tăng 0,8 g ứng với n = 0,8/8 = 0,1 mol Cu. m(Cu) = 0,1 × 64 = 6,4 g (đồng thời tan 5,6 g Fe, 6,4 - 5,6 = 0,8 g). Phương án 5,6 g là khối lượng Fe tan; 0,8 g là độ tăng khối lượng; 7,2 g là 6,4 + 0,8."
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
    "explanation": "Cu không tác dụng với HCl; chỉ Zn phản ứng: Zn + 2HCl → ZnCl2 + H2. n(H2) = 2,24/22,4 = 0,1 mol nên n(Zn) = 0,1 mol, m(Zn) = 6,5 g. m(Cu) = 10 - 6,5 = 3,5 g, %Cu = 3,5/10 × 100% = 35%. Phương án 65% là phần trăm Zn; 6,5% chia sai bậc 10; 50% là ước lượng không có cơ sở."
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
    "explanation": "PTHH: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag↓. n(Cu) = 6,4/64 = 0,1 mol nên n(Ag) = 2 × 0,1 = 0,2 mol. m(Ag) = 0,2 × 108 = 21,6 g. Phương án 10,8 g là coi tỉ lệ 1 : 1 (0,1 mol Ag); 43,2 g là nhân thêm 2; 6,4 g chỉ là khối lượng Cu ban đầu. Điều này phù hợp vì E°(Ag⁺/Ag) = 0,80 V > E°(Cu²⁺/Cu) = 0,34 V nên Cu khử được Ag⁺."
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
    "explanation": "n(Mg) = 0,1 mol. Ag⁺ bị khử trước: Mg + 2AgNO3 → Mg(NO3)2 + 2Ag, 0,05 mol Ag⁺ dùng 0,025 mol Mg và tạo 0,05 mol Ag (5,4 g). Mg còn lại 0,075 mol phản ứng với Cu²⁺: Mg + Cu²⁺ → Mg²⁺ + Cu, Cu²⁺ dư (0,1 > 0,075) nên Mg hết, tạo 0,075 mol Cu (4,8 g). Chất rắn gồm Ag và Cu: 5,4 + 4,8 = 10,2 g. Phương án 11,8 g coi 0,1 mol Cu bị khử; 5,4 g chỉ là Ag; 14,2 g cộng cả Mg."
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
    "explanation": "n(Fe) = 0,1 mol; n(Ag⁺) = 0,3 mol. Bước 1: Fe + 2Ag⁺ → Fe²⁺ + 2Ag, dùng 0,2 mol Ag⁺ và tạo 0,2 mol Ag, Fe²⁺ = 0,1 mol. Bước 2: Ag⁺ còn 0,1 mol oxi hóa Fe²⁺: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag, tạo thêm 0,1 mol Ag, Fe²⁺ hết vừa đủ. Tổng n(Ag) = 0,3 mol, m = 0,3 × 108 = 32,4 g. Phương án 21,6 g dừng ở bước 1 (quên Fe²⁺ + Ag⁺); 10,8 g và 43,2 g sai số mol."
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
    "explanation": "n(Zn) = 0,1 mol; n(Fe) = 0,1 mol; n(Cu²⁺) = 0,15 mol. Zn phản ứng trước: Zn + Cu²⁺ → Zn²⁺ + Cu, dùng hết 0,1 mol Zn và 0,1 mol Cu²⁺, tạo 0,1 mol Cu. Cu²⁺ còn 0,05 mol phản ứng với Fe: Fe + Cu²⁺ → Fe²⁺ + Cu, dùng 0,05 mol Fe và tạo 0,05 mol Cu, Fe dư 0,05 mol (2,8 g). Chất rắn gồm Cu 0,15 mol (9,6 g) và Fe dư 2,8 g, tổng 12,4 g. Phương án 9,6 g bỏ Fe dư; 12,1 g là tổng khối lượng kim loại ban đầu; 15,2 g coi cả Fe còn nguyên."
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
    "explanation": "Trong pin Zn–Cu, Zn có thế điện cực chuẩn thấp hơn (-0,76 V) nên là kim loại mạnh hơn, đóng vai trò cực âm (anode), bị oxi hóa: Zn → Zn²⁺ + 2e. Electron chạy theo dây dẫn sang cực dương (Cu), nơi ion Cu²⁺ bị khử: Cu²⁺ + 2e → Cu. Phản ứng tổng: Zn + Cu²⁺ → Zn²⁺ + Cu. Mẹo nhớ: Anode - oxi hóa, Cathode - khử (An-Ox, Red-Cat)."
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
    "explanation": "Cực dương là cặp có thế điện cực lớn hơn (Cu²⁺/Cu), cực âm là cặp có thế nhỏ hơn (Zn²⁺/Zn). E°pin = E°(Cu²⁺/Cu) - E°(Zn²⁺/Zn) = 0,34 - (-0,76) = 1,10 V. Phương án 0,42 V là cộng sai dấu (0,76 - 0,34); -1,10 V đảo vai trò hai cực nên ra giá trị âm, không hợp lí; 0,76 V là thế của riêng cặp Zn²⁺/Zn."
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
    "explanation": "Ag⁺/Ag có thế lớn hơn nên là cực dương; Cu²⁺/Cu là cực âm. E°pin = E°(Ag⁺/Ag) - E°(Cu²⁺/Cu) = 0,80 - 0,34 = 0,46 V. Phản ứng pin: Cu + 2Ag⁺ → Cu²⁺ + 2Ag. Phương án 1,14 V là cộng hai thế điện cực (0,80 + 0,34), sai vì thế điện cực phải trừ; 0,80 V và 0,34 V là thế của từng cặp riêng lẻ."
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
    "explanation": "Khi pin hoạt động, nửa pin anode tích tụ cation (Zn²⁺) còn nửa pin cathode dư anion (SO4²⁻) do Cu²⁺ bị khử. Cầu muối cho các ion (K⁺, NO3⁻) di chuyển sang hai bán pin để cân bằng điện tích, đồng thời khép kín mạch điện (dòng ion trong dung dịch nối tiếp dòng electron ở dây dẫn) mà không để hai dung dịch trộn lẫn. Nó không cung cấp electron, không làm tăng nồng độ ion kim loại, cũng không liên quan tới điện trở dây dẫn."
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
    "explanation": "Ni mạnh hơn Ag nên Ni là cực âm, Ag là cực dương: E°pin = E°(Ag⁺/Ag) - E°(Ni²⁺/Ni) = 1,06. Suy ra E°(Ni²⁺/Ni) = 0,80 - 1,06 = -0,26 V. Phương án +0,26 V nhầm dấu; -1,86 V và +1,86 V là cộng 0,80 + 1,06 (sai quy tắc). Kết quả -0,26 V phù hợp giá trị tra bảng của Ni²⁺/Ni (nằm giữa Fe -0,44 và Sn -0,14)."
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
    "explanation": "n(Zn tan) = 6,5/65 = 0,1 mol. Phản ứng pin: Zn + Cu²⁺ → Zn²⁺ + Cu nên n(Cu tạo ra) = 0,1 mol. Khối lượng cực Cu tăng 0,1 × 64 = 6,4 g. Phương án 6,5 g nhầm khối lượng Zn với Cu; 3,2 g ứng với 0,05 mol (coi 2 Cu²⁺ ứng với 1 Zn); 12,8 g ứng với 0,2 mol. Lưu ý khối lượng Cu tăng chứ không phải khối lượng Cu tan."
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
    "explanation": "Ở cực Zn (anode) xảy ra quá trình oxi hóa Zn → Zn²⁺ + 2e, các electron này chạy qua dây dẫn ngoài sang cực Cu (cathode), tại đó ion Cu²⁺ nhận electron: Cu²⁺ + 2e → Cu. Vậy electron đi từ Zn sang Cu, còn quy ước chiều dòng điện đi từ cực dương (Cu) sang cực âm (Zn) ngược chiều electron. Cầu muối chỉ cho ion chuyển động, không dẫn electron."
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
    "explanation": "n(Cu bám vào) = 3,2/64 = 0,05 mol. Phản ứng pin Zn + Cu²⁺ → Zn²⁺ + Cu nên n(Zn tan) = 0,05 mol, m(Zn tan) = 0,05 × 65 = 3,25 g. Khối lượng thanh Zn sau phản ứng = 50 - 3,25 = 46,75 g (thanh Zn giảm, còn Cu tăng). Phương án 53,25 g nhầm Zn tăng; 43,50 g ứng với Zn tan 6,5 g (0,1 mol); 56,50 g là cộng nhầm 6,5 g."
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
    "explanation": "n(Cu²⁺ ban đầu) = 0,5 × 0,2 = 0,1 mol. n(Zn tan) = 3,25/65 = 0,05 mol, nên n(Cu²⁺ bị khử) = 0,05 mol theo phản ứng Zn + Cu²⁺ → Zn²⁺ + Cu. n(Cu²⁺ còn lại) = 0,1 - 0,05 = 0,05 mol, nồng độ = 0,05/0,5 = 0,1 M. Phương án 0,05 M là chia nhầm cho 1 L; 0,2 M là quên sự giảm; 0,15 M là cộng thêm 0,05 mol thay vì trừ."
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
    "explanation": "Tính E°pin: Zn–Cu = 0,34 + 0,76 = 1,10 V; Zn–Ag = 0,80 + 0,76 = 1,56 V; Mg–Cu = 0,34 + 2,37 = 2,71 V; Mg–Ag = 0,80 + 2,37 = 3,17 V. Thứ tự tăng dần: Zn–Cu (1,10) < Zn–Ag (1,56) < Mg–Cu (2,71) < Mg–Ag (3,17). Pin có hai kim loại cách xa nhau trong dãy điện hóa thì suất điện động càng lớn. Ba phương án còn lại đổi chỗ các cặp có giá trị khác nhau."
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
    "explanation": "Ở catode (cực âm), Cu²⁺ bị khử trước nước: Cu²⁺ + 2e → Cu. Ở anode (cực dương), anion SO4²⁻ không bị oxi hóa nên H2O bị oxi hóa: 2H2O → O2 + 4H⁺ + 4e. Phương trình điện phân: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Vậy ở anode thu được khí O2; Cu ở catode, H2 chỉ thoát ra khi Cu²⁺ hết; SO2 không được tạo thành."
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
    "explanation": "Catode: 2H2O + 2e → H2 + 2OH⁻ (Na⁺ không bị khử trong dung dịch). Anode: 2Cl⁻ → Cl2 + 2e. Phản ứng chung: 2NaCl + 2H2O → 2NaOH + H2 + Cl2 (có màng ngăn). Vậy thu được NaOH, H2 và Cl2. Phương án 2 sai vì Na không điều chế được bằng điện phân dung dịch; phương án 3 là sản phẩm khi không có màng ngăn; phương án 4 sai vì Cl⁻ nồng độ cao bị oxi hóa trước nước."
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
    "explanation": "Khi không có màng ngăn, Cl2 ở anode phản ứng với NaOH tạo ra ở catode: Cl2 + 2NaOH → NaCl + NaClO + H2O. Phản ứng tổng: NaCl + H2O → NaClO + H2 (điện phân). Dung dịch thu được chứa NaClO (và NaCl dư), gọi là nước Javel, dùng tẩy trắng, sát trùng. Do vậy NaOH không thu được tinh khiết; không tạo HCl hay 'NaCl2' (không tồn tại)."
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
    "explanation": "n(CuSO4) = 0,2 × 0,5 = 0,1 mol. PTHH: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Theo phương trình, n(O2) = n(CuSO4)/2 = 0,05 mol. V(O2) = 0,05 × 22,4 = 1,12 L. Kiểm tra bằng electron: Cu²⁺ nhận 0,2 mol e; mỗi O2 ứng với 4e nên n(O2) = 0,2/4 = 0,05 mol. Phương án 2,24 L ứng với 0,1 mol (quên chia 2); 0,56 L và 3,36 L tính sai số mol electron."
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
    "explanation": "PTHH: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. n(H2) = 2,24/22,4 = 0,1 mol nên n(NaOH) = 0,2 mol. [OH⁻] = 0,2/0,5 = 0,4 M. pOH = -lg 0,4 = 0,4 nên pH = 14 - 0,4 = 13,6. Phương án 13,0 ứng với [OH⁻] = 0,1 M (quên hệ số 2 hoặc chia nhầm thể tích); 12,6 ứng với [OH⁻] = 0,04 M; 14,0 ứng với [OH⁻] = 1 M. Ở đây giả thiết NaCl còn dư trong suốt quá trình."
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
    "explanation": "n(AgNO3) = 0,1 × 0,2 = 0,02 mol. PTHH: 4AgNO3 + 2H2O → 4Ag↓ + O2↑ + 4HNO3. Ở catode Ag⁺ + e → Ag nên n(Ag) = n(Ag⁺) = 0,02 mol. m(Ag) = 0,02 × 108 = 2,16 g. Phương án 1,08 g ứng với 0,01 mol; 4,32 g ứng với 0,04 mol; 21,6 g là sai bậc 10. Dung dịch sau điện phân chứa HNO3 0,02 mol, [H⁺] = 0,2 M."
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
    "explanation": "Ở catode (cực âm) xảy ra sự khử; ion có tính oxi hóa mạnh nhất bị khử trước. Cu²⁺ (E° = +0,34 V) mạnh hơn nước (nước bị khử ở thế khoảng -0,83 V trong môi trường trung tính) nên Cu²⁺ bị khử trước: Cu²⁺ + 2e → Cu. Na⁺ không bị khử trong dung dịch nước (Na có tính khử rất mạnh). Cl⁻ là anion nên bị oxi hóa ở anode chứ không bị khử ở catode."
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
    "explanation": "Anode: Cl⁻ (0,2 mol) → Cl2: 0,1 mol (2,24 L), nhường 0,2 mol e. Khí còn lại ở anode = 3,36 - 2,24 = 1,12 L = 0,05 mol O2, nhường 0,05 × 4 = 0,2 mol e. Tổng electron = 0,4 mol. Catode: Cu²⁺ (0,1 mol) nhận 0,2 mol e → 0,1 mol Cu; còn 0,2 mol e khử nước: 2H2O + 2e → H2 + 2OH⁻ nên n(H2) = 0,1 mol, V = 2,24 L. Phương án 1,12 L ứng với 0,1 mol e; 3,36 L và 4,48 L là tính nhầm số mol electron."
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
    "explanation": "Điện phân: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Gọi x = n(Cu) thì m giảm = 64x + 16x = 80x = 8 nên x = 0,1 mol. Dung dịch sau điện phân: CuSO4 dư 0,2 - 0,1 = 0,1 mol và H2SO4 0,1 mol (H⁺ = 0,2 mol). Fe dư: Fe + Cu²⁺ → Fe²⁺ + Cu (0,1 mol Fe) và Fe + 2H⁺ → Fe²⁺ + H2 (0,1 mol Fe). Tổng n(Fe) = 0,2 mol, m = 11,2 g. Phương án 5,6 g chỉ tính một trong hai phản ứng; 16,8 g và 8,4 g tính sai số mol."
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
    "explanation": "n(CuSO4) = 0,4 × 0,1 = 0,04 mol. Theo phương trình, n(H2SO4) = 0,04 mol, mỗi phân tử cho 2 H⁺ nên n(H⁺) = 0,08 mol. [H⁺] = 0,08/0,4 = 0,2 M, pH = -lg 0,2 = 1 - lg 2 = 1 - 0,3 = 0,7. Phương án 1,0 ứng với [H⁺] = 0,1 M (quên H2SO4 điện li 2 nấc); 1,3 ứng với 0,05 M; 2,0 ứng với 0,01 M. Dung dịch sau điện phân có tính acid mạnh."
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
    "explanation": "Kim loại có tính khử rất mạnh (Na, K, Ca, Mg, Al) chỉ điều chế được bằng điện phân nóng chảy: 2NaCl → 2Na + Cl2 (catode thu Na, anode thu Cl2). Điện phân dung dịch NaCl chỉ cho H2, Cl2 và NaOH vì nước bị khử thay cho Na⁺. CO và Al không khử được Na2O hoặc NaCl vì Na hoạt động hơn nhiều so với CO và Al."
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
    "explanation": "Al2O3 nóng chảy ở khoảng 2050 °C, rất tốn năng lượng. Thêm cryolite Na3AlF6 giúp hạ nhiệt độ nóng chảy của hỗn hợp xuống khoảng 900–1000 °C, tăng độ dẫn điện của chất điện li và tạo lớp chất lỏng nhẹ nổi trên bề mặt nhôm nóng chảy, ngăn nhôm bị oxi hóa bởi không khí. Cryolite không tham gia khử Al2O3 và cũng không làm tăng nhiệt độ nóng chảy."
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
    "explanation": "n(NaCl) = 11,7/58,5 = 0,2 mol. PTHH: 2NaCl → 2Na + Cl2 (đpnc). n(Na) = n(NaCl) = 0,2 mol, m(Na) = 0,2 × 23 = 4,6 g. Đồng thời ở anode thu 0,1 mol Cl2 (2,24 L). Phương án 2,3 g ứng với 0,1 mol (chia đôi nhầm theo hệ số Cl2); 9,2 g là nhân đôi; 11,7 g là khối lượng NaCl ban đầu."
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
    "explanation": "n(Al2O3) = 102/102 = 1 kmol. PTHH: 2Al2O3 → 4Al + 3O2 (đpnc, xúc tác cryolite) nên n(Al) lí thuyết = 2 × 1 = 2 kmol, m = 2 × 27 = 54 kg. Với hiệu suất 90%: m(Al) = 54 × 0,9 = 48,6 kg. Phương án 54 kg quên hiệu suất; 97,2 kg và 108 kg do nhầm mỗi phân tử Al2O3 cho 4 nguyên tử Al (4 kmol = 108 kg, nhân 0,9 được 97,2 kg). Nhớ: mỗi Al2O3 chỉ chứa 2 nguyên tử Al."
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
    "explanation": "MCl2 → M + Cl2 (đpnc). m(Cl2) = 9,5 - 2,4 = 7,1 g nên n(Cl2) = 7,1/71 = 0,1 mol. n(M) = n(Cl2) = 0,1 mol nên M = 2,4/0,1 = 24 g/mol, vậy M là Mg (muối MgCl2 có M = 95, 9,5 g ứng với 0,1 mol). Các kim loại còn lại: Ca (40), Ba (137), Be (9) không khớp 24."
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
    "explanation": "Các kim loại hoạt động mạnh như Na, K, Ca, Ba, Mg, Al được điều chế bằng điện phân nóng chảy muối chloride, hydroxide hoặc oxide của chúng. Fe, Zn thường điều chế bằng phương pháp nhiệt luyện (khử oxide bằng C, CO, H2); Cu có thể điều chế bằng thủy luyện hoặc điện phân dung dịch; Ag, Au điều chế bằng thủy luyện. Do đó chỉ dãy Na, Ca, Al thỏa mãn."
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
    "explanation": "n(Al) = 54/27 = 2 kmol. PTHH: 2Al2O3 → 4Al + 3O2, nên n(O2) = 3/4 × 2 = 1,5 kmol. Anode than chì bị oxi hóa: C + O2 → CO2, n(C) = n(O2) = 1,5 kmol, m(C) = 1,5 × 12 = 18 kg. Đây là lí do anode than chì phải thay thế định kì. Phương án 12 kg ứng với 1 kmol; 24 kg ứng với 2 kmol (coi 1 O2 ứng 1 Al); 36 kg ứng với 3 kmol (tính nhầm hệ số)."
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
    "explanation": "NaCl → Na + 1/2Cl2 nên n(Na) = 0,1 mol, m = 0,1 × 23 = 2,3 g. MgCl2 → Mg + Cl2 nên n(Mg) = 0,1 mol, m = 0,1 × 24 = 2,4 g. Tổng khối lượng kim loại = 2,3 + 2,4 = 4,7 g (đồng thời thu 0,15 mol Cl2 ở anode). Phương án 2,4 g chỉ tính Mg; 7,1 g là khối lượng 0,1 mol Cl2 (nhầm sản phẩm); 9,4 g là nhân đôi."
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
    "explanation": "n(NaOH) = 80/40 = 2 mol. Với hiệu suất 75% thì n(NaOH phản ứng) = 2 × 0,75 = 1,5 mol. Theo phương trình 4NaOH → 4Na + O2 + 2H2O, n(O2) = 1,5/4 = 0,375 mol. V(O2) = 0,375 × 22,4 = 8,4 L. Phương án 11,2 L ứng với 0,5 mol (H = 100%); 5,6 L ứng với 1 mol NaOH; 16,8 L là nhầm hệ số (1,5 mol NaOH cho 0,75 mol O2)."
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
    "explanation": "n(Al) = 5,4/27 = 0,2 (triệu mol). Theo 2Al2O3 → 4Al, n(Al2O3) = 0,1 triệu mol, m = 0,1 × 102 = 10,2 tấn (lí thuyết). Hiệu suất 90% nên cần m(Al2O3) = 10,2/0,9 = 11,33 tấn. Quặng chứa 51% Al2O3 nên m(quặng) = 11,33/0,51 ≈ 22,22 tấn. Phương án 20,0 tấn bỏ qua hiệu suất (10,2/0,51); 11,33 tấn bỏ qua hàm lượng quặng; 10,2 tấn là khối lượng Al2O3 lí thuyết."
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
    "explanation": "Điện lượng Q = I·t (C). Số mol electron trao đổi n(e) = I·t/F. Số mol chất thoát ra n = n(e)/n = I·t/(n·F). Khối lượng m = A × n = A·I·t/(n·F). Các phương án còn lại đảo vị trí các đại lượng, không thỏa mãn đơn vị: khối lượng tỉ lệ thuận với I, t, A và tỉ lệ nghịch với n, F."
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
    "explanation": "Q = I·t = 9,65 × 1000 = 9 650 C. n(e) = 9 650/96 500 = 0,1 mol. Cu²⁺ + 2e → Cu nên n(Cu) = 0,1/2 = 0,05 mol, m = 0,05 × 64 = 3,2 g. Cũng có thể dùng công thức: m = 64 × 9,65 × 1000/(2 × 96 500) = 3,2 g. Phương án 6,4 g là coi 1 electron tạo 1 Cu (quên chia 2); 1,6 g và 0,32 g sai bậc hoặc chia nhầm."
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
    "explanation": "Q = I·t = 5 × 1930 = 9 650 C. n(e) = Q/F = 9 650/96 500 = 0,1 mol. Phương án 0,2 mol là nhân đôi do nhầm hóa trị; 0,05 mol là chia đôi; 1,0 mol sai bậc 10. Đây là bước đầu tiên trong mọi bài toán điện phân dùng định luật Faraday: tính số mol electron trước, sau đó áp dụng bán phản ứng ở mỗi điện cực."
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
    "explanation": "n(Al) = 5,4/27 = 0,2 mol. Al³⁺ + 3e → Al nên n(e) = 3 × 0,2 = 0,6 mol. Q = n(e) × F = 0,6 × 96 500 = 57 900 C. t = Q/I = 57 900/10 = 5 790 s (≈ 96,5 phút). Phương án 1 930 s ứng với 0,2 mol e (quên hệ số 3); 3 860 s ứng với 0,4 mol e (coi Al hóa trị 2); 17 370 s là nhân thêm 3."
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
    "explanation": "n(e) = 5 × 1930/96 500 = 0,1 mol. Anode: 2Cl⁻ → Cl2 + 2e nên n(Cl2) = 0,1/2 = 0,05 mol. V(Cl2) = 0,05 × 22,4 = 1,12 L. Ở catode thu H2 cũng 0,05 mol (1,12 L). Phương án 2,24 L ứng với 0,1 mol (quên chia 2); 0,56 L ứng với 0,025 mol; 0,224 L sai bậc 10."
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
    "explanation": "Q = I·t = 19,3 × 1000 = 19 300 C nên n(e) = 19 300/96 500 = 0,2 mol. n(Cu lí thuyết) = 0,2/2 = 0,1 mol, m = 6,4 g. n(Cu thực tế) = 4,8/64 = 0,075 mol. H = 4,8/6,4 × 100% = 75%. Phương án 80% và 90% là các hiệu suất không khớp số liệu; 66,7% ứng với m thực tế = 4,27 g."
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
    "explanation": "Hai bình mắc nối tiếp nên n(e) chạy qua mỗi bình bằng nhau. Bình 1: Cu²⁺ + 2e → Cu, n(Cu) = 3,2/64 = 0,05 mol nên n(e) = 0,1 mol. Bình 2: Ag⁺ + e → Ag nên n(Ag) = 0,1 mol, m = 0,1 × 108 = 10,8 g. Phương án 5,4 g ứng với 0,05 mol (quên Ag chỉ nhận 1e); 21,6 g ứng với 0,2 mol; 3,2 g là khối lượng Cu."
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
    "explanation": "m(Cu) = 1 × 8,96 = 8,96 g nên n(Cu) = 8,96/64 = 0,14 mol. Cu²⁺ + 2e → Cu nên n(e) = 0,28 mol. Q = 0,28 × 96 500 = 27 020 C. t = Q/I = 27 020/2,8 = 9 650 s. Phương án 4 825 s ứng với 0,14 mol e (quên hệ số 2); 19 300 s là nhân đôi; 3 860 s ứng với kết quả tính sai số mol electron."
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
    "explanation": "n(e) = 9,65 × 2000/96 500 = 0,2 mol. n(CuSO4) = 0,15 mol, Cu²⁺ nhận tối đa 0,3 mol e nên Cu²⁺ vẫn còn dư, chỉ có Cu ở catode: n(Cu) = 0,2/2 = 0,1 mol (6,4 g). Anode: 2H2O → O2 + 4H⁺ + 4e nên n(O2) = 0,2/4 = 0,05 mol (1,6 g). Khối lượng dung dịch giảm = 6,4 + 1,6 = 8,0 g. Phương án 6,4 g bỏ O2; 9,6 g là cộng 0,1 mol O2 (nhầm); 16,0 g là nhân đôi."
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
    "explanation": "n(e) = 9,65 × 3000/96 500 = 0,3 mol. Anode: 2Cl⁻ → Cl2 + 2e: 0,1 mol Cl⁻ cho 0,05 mol Cl2 (0,1 mol e); 0,2 mol e còn lại oxi hóa nước: n(O2) = 0,2/4 = 0,05 mol. Catode: Cu²⁺ (0,1 mol) nhận 0,2 mol e → Cu; 0,1 mol e còn lại khử nước: n(H2) = 0,05 mol. Tổng khí = 0,05 + 0,05 + 0,05 = 0,15 mol, V = 0,15 × 22,4 = 3,36 L. Phương án 2,24 L và 4,48 L bỏ sót hoặc tính thừa một loại khí."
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
    "explanation": "Ăn mòn điện hóa chỉ cần 3 điều kiện: hai điện cực khác bản chất, tiếp xúc dẫn điện với nhau và cùng nhúng trong dung dịch điện li."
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
    "explanation": "Trong pin Fe – C, Fe bị oxi hóa ở cực âm thành Fe²⁺ rồi tiếp tục bị oxi hóa thành gỉ sắt Fe₂O₃·nH₂O."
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
    "explanation": "Zn có tính khử mạnh hơn Fe nên khi gắn vào vỏ tàu sẽ tạo pin Zn – Fe: Zn làm cực âm bị ăn mòn thay, còn Fe làm cực dương được bảo vệ."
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
    "explanation": "Cu bám trên Zn tạo vô số pin điện hóa Zn – Cu, electron chuyển sang Cu để khử H⁺ thành H₂ nên phản ứng nhanh hơn hẳn."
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
    "explanation": "Trong sắt tây (Fe – Sn), khi bị xước, Fe đóng vai trò cực âm nên bị ăn mòn điện hóa rất nhanh; còn tôn (Fe – Zn) thì Zn bị ăn mòn thay cho Fe."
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
    "explanation": "Đinh sắt – dây đồng trong nước muối tạo thành pin điện hóa Fe – Cu."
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
    "explanation": "Ở môi trường trung tính, khí O₂ hòa tan trong lớp nước mỏng nhận electron tại cực dương C tạo OH⁻."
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
    "explanation": "Fe mạnh hơn Cu và Ag nên trong (1) và (4) Fe bị ăn mòn; còn trong (2) và (3), Zn và Mg mạnh hơn nên Fe được bảo vệ."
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
    "explanation": "Đường ống làm cathode (cực âm của bình điện phân/nguồn ngoài) sẽ không bị oxi hóa."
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
    "explanation": "Electron di chuyển qua vật dẫn từ anode sang cathode, không chuyển trực tiếp như ăn mòn hóa học."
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
    "explanation": "Trong ăn mòn hóa học, kim loại tác dụng trực tiếp với chất oxi hóa của môi trường."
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
    "explanation": "Ở nhiệt độ cao trong lò đốt hoặc động cơ đốt trong, kim loại phản ứng trực tiếp với khí nóng gây ăn mòn hóa học."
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
    "explanation": "Sơn phủ, mạ crôm/niken hay bôi dầu mỡ ngăn không cho tác nhân ăn mòn tiếp xúc với kim loại nền."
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
    "explanation": "Màng Al₂O₃ bảo vệ nhôm khỏi bị ăn mòn tiếp tục trong điều kiện thường."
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
    "explanation": "Cr tạo lớp màng oxit Cr₂O₃ siêu mỏng tự phục hồi trên bề mặt thép không gỉ."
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
    "explanation": "Cả hai dạng ăn mòn đều làm kim loại mất electron và bị phá hủy dần."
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
    "explanation": "Nhờ tính chất thụ động này, người ta dùng thùng bằng thép hoặc nhôm để chuyên chở HNO₃ đặc nguội và H₂SO₄ đặc nguội."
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
    "explanation": "Nhiệt độ cao làm các chi tiết máy trong lò hơi, ống xả động cơ bị ăn mòn hóa học nhanh hơn."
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
    "explanation": "Cu tác dụng trực tiếp với Cl₂ (1), HNO₃ loãng (3) và muối Fe³⁺ (4) theo ăn mòn hóa học."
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
    "explanation": "Axit phá hủy lớp oxit bảo vệ và hòa tan nhôm, gây mòn thủng dụng cụ nhôm."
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
    "explanation": "E°_pin = +0,34 - (-0,76) = 1,10 V."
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
    "explanation": "Zn bị oxi hóa nhường electron, electron theo dây dẫn sang cực Cu để khử Cu²⁺."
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
    "explanation": "Phương trình điện phân: 2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄."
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
    "explanation": "2Cl⁻ → Cl₂↑ + 2e tại anode; Na⁺ + 1e → Na tại cathode."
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
    "explanation": "Nếu không có màng ngăn, Cl₂ phản ứng ngay với NaOH tạo nước Javen (NaCl + NaClO)."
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
    "explanation": "n_Cu = 0,1 / 2 = 0,05 mol ⇒ m_Cu = 0,05 × 64 = 3,2 g."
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
    "explanation": "Vì E°(Ag⁺/Ag) = +0,80 V > E°(Cu²⁺/Cu) = +0,34 V nên Ag⁺ nhận electron trước."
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
    "explanation": "Pin nhiên liệu H₂ – O₂ là nguồn năng lượng xanh cho tàu vũ trụ và ô tô điện tương lai."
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
    "explanation": "Tại anode Ag tan thành Ag⁺ bổ sung vào dung dịch; tại cathode Ag⁺ nhận e bám thành lớp bạc mịn lên thìa."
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
    "explanation": "Số mol O₂ sinh ra thêm ở anode = 0,2 / 4 = 0,05 mol. Tổng khí ở anode = 0,1 mol Cl₂ + 0,05 mol O₂ = 0,15 mol."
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
    "explanation": "Thứ tự tính khử giảm dần: Mg > Fe > Cu > Ag."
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
    "explanation": "Điện phân dùng điện năng để thực hiện các phản ứng oxi hóa – khử không tự diễn biến."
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
    "explanation": "n_Fe = 5,6 / 56 = 0,1 mol ⇒ n_Cu = 0,1 mol ⇒ m_Cu = 0,1 × 64 = 6,4 g."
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
    "explanation": "Zn + Fe²⁺ → Zn²⁺ + Fe; đồng thời Fe bám lên Zn tạo pin điện hóa Zn – Fe."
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
    "explanation": "E°_pin = 0,80 - (-0,44) = 1,24 V."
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
    "explanation": "Criolit giúp hạ nhiệt độ nóng chảy của Al₂O₃ từ ~2050 °C xuống ~900 °C và tăng độ dẫn điện."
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
    "explanation": "m_Ag = 0,02 × 108 = 2,16 g."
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
    "explanation": "Vì Mg dư nên toàn bộ sắt bị đẩy ra thành kim loại Fe nằm cùng Mg dư."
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
    "explanation": "Nếu không có cầu muối, hai bình điện phân sẽ bị tích điện trái dấu và pin ngừng hoạt động ngay lập tức."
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
    "explanation": "2Na + 2H₂O → 2NaOH + H₂↑; 2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄."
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
    "explanation": "Cấu hình của Fe là 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² ([Ar] 3d⁶ 4s²), nên dễ nhường 2e thành Fe²⁺ ([Ar] 3d⁶) hoặc 3e thành Fe³⁺ ([Ar] 3d⁵)."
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
    "explanation": "2Fe + 3Cl₂ → 2FeCl₃ (trong khi Fe tác dụng với HCl loãng chỉ tạo FeCl₂)."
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
    "explanation": "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (nâu đỏ)."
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
    "explanation": "Fe + H₂SO₄ (loãng) → FeSO₄ + H₂↑."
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
    "explanation": "Quặng manhetit (Fe₃O₄) giàu sắt nhất nhưng hiếm hơn hematit đỏ (Fe₂O₃)."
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
    "explanation": "V = 0,2 × 24,79 = 4,958 lít."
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
    "explanation": "Trong môi trường axit H₂SO₄ loãng, ion Fe²⁺ khử MnO₄⁻ (tím) thành Mn²⁺ (không màu): 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O."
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
    "explanation": "Tổng cộng Fe nhường 3e cho Ag⁺: n_Ag = 3 · n_Fe = 0,6 mol ⇒ m_Ag = 0,6 × 108 = 64,8 g."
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
    "explanation": "4Fe(OH)₂ + O₂ → 2Fe₂O₃ + 4H₂O (khi nung trong không khí)."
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
    "explanation": "n_Fe₂O₃ = 16 / 160 = 0,1 mol ⇒ n_Fe = 0,2 mol ⇒ m_Fe = 0,2 × 56 = 11,2 g."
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
    "explanation": "Cu (Z=29) có cấu hình [Ar] 3d¹⁰ 4s¹; ion Cu²⁺ có cấu hình [Ar] 3d⁹."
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
    "explanation": "Vì vậy CuSO₄ khan được dùng làm chất thử phát hiện vết nước trong phòng thí nghiệm."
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
    "explanation": "Cu không khử được H⁺ nên không tan trong HCl hay H₂SO₄ loãng; nhưng tan trong axit có tính oxi hóa mạnh (HNO₃, H₂SO₄ đặc nóng)."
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
    "explanation": "NH₃ tạo phức bền [Cu(NH₃)₄](OH)₂ màu xanh thẫm hòa tan kết tủa Cu(OH)₂."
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
    "explanation": "Polyol có ít nhất 2 nhóm -OH kề nhau hòa tan Cu(OH)₂ tạo dung dịch xanh lam."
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
    "explanation": "Phản ứng hòa tan chọn lọc đồng tạo dung dịch CuCl₂ và FeCl₂."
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
    "explanation": "n_NO₂ = 2 · n_Cu = 0,2 mol ⇒ V = 0,2 × 24,79 = 4,958 lít."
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
    "explanation": "2Cu(NO₃)₂ → 2CuO + 4NO₂↑ + O₂↑."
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
    "explanation": "2Cu + O₂ + H₂O + CO₂ → Cu(OH)₂·CuCO₃."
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
    "explanation": "Phương pháp điện phân anode tan cho độ tinh khiết đồng đạt 99,99%."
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
    "explanation": "Do hiện tượng bán bão hòa phân lớp 3d, Cr (Z = 24) có cấu hình electron là [Ar]3d⁵4s¹."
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
    "explanation": "Trong các hợp chất, Cr thường có các số oxi hóa đặc trưng là +2 (CrO), +3 (Cr₂O₃, Cr(OH)₃) và +6 (CrO₃, K₂CrO₄, K₂Cr₂O₇)."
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
    "explanation": "Cr₂O₃ là oxide lưỡng tính (tác dụng được với cả dung dịch acid mạnh và dung dịch kiềm đặc), còn CrO là oxide base và CrO₃ là oxide acid."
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
    "explanation": "Ion Cr₂O₇²⁻ có màu da cam (bền trong môi trường acid), còn ion CrO₄²⁻ có màu vàng (bền trong môi trường kiềm)."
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
    "explanation": "Theo cân bằng Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O, thêm OH⁻ làm cân bằng chuyển dịch sang phải tạo ion chromate CrO₄²⁻ màu vàng."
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
    "explanation": "Mn có Z = 25, cấu hình electron là 1s²2s²2p⁶3s²3p⁶3d⁵4s² hay [Ar]3d⁵4s²."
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
    "explanation": "Trong môi trường acid: MnO₄⁻ + 8H⁺ + 5e → Mn²⁺ + 4H₂O. Mn²⁺ trong dung dịch loãng có màu hồng rất nhạt (gần như không màu)."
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
    "explanation": "Mn⁺⁷ nhận 5e thành Mn²⁺, Cl⁻ nhường 1e thành Cl₂. Hệ số cân bằng chuẩn là 2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O."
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
    "explanation": "Phương trình ion: 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O. n(MnO₄⁻) = 0,016 × 0,02 = 0,00032 mol → n(Fe²⁺) = 5 × 0,00032 = 0,0016 mol → C_M = 0,0016 / 0,020 = 0,08 M."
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
    "explanation": "K₂Cr₂O₇ + 14HCl → 2KCl + 2CrCl₃ + 3Cl₂↑ + 7H₂O. Theo phương trình, 1 mol K₂Cr₂O₇ tạo 3 mol Cl₂ → 0,1 mol tạo 0,3 mol Cl₂."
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
    "explanation": "Trong phức chất [Cu(NH₃)₄(H₂O)₂]²⁺, ion kim loại chuyển tiếp Cu²⁺ là nguyên tử trung tâm; các phân tử trung hòa NH₃ và H₂O đóng vai trò là phối tử."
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
    "explanation": "Nguyên tử trung tâm Co³⁺ liên kết trực tiếp với 6 phối tử NH₃ (phối tử đơn càng), nên số phối trí là 6."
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
    "explanation": "Phối tử dùng cặp electron tự do chưa liên kết để cho vào orbital trống của nguyên tử trung tâm, tạo liên kết cho - nhận."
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
    "explanation": "Phức chất có số phối trí 4 thường có dạng hình học tứ diện (như [Zn(NH₃)₄]²⁺) hoặc vuông phẳng (như [PtCl₄]²⁻, [Cu(NH₃)₄]²⁺)."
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
    "explanation": "Phức chất có số phối trí 6 như [Fe(H₂O)₆]³⁺ có cấu trúc hình học bát diện."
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
    "explanation": "Ban đầu tạo kết tủa Cu(OH)₂ xanh lam, sau đó NH₃ dư tạo phức chất tan [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm."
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
    "explanation": "Ion K⁺ có điện tích +1, ion Cl⁻ có điện tích -1. Tổng điện tích = 2(+1) + x + 6(-1) = 0 → x = +4."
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
    "explanation": "Cầu nội [Ag(NH₃)₂]⁺ có 2 phối tử NH₃ trung hòa gắn với Ag⁺ nên số phối trí là 2 và điện tích cầu nội là +1."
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
    "explanation": "Ion [Fe(H₂O)₆]³⁺ trao đổi (thế) một phối tử H₂O bằng phối tử SCN⁻ tạo phức [Fe(SCN)(H₂O)₅]²⁺ có màu đỏ máu đặc trưng."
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
    "explanation": "Phức vuông phẳng dạng [MA₂B₂] có 2 đồng phân hình học: đồng phân cis (hai phối tử giống nhau ở cạnh nhau) và đồng phân trans (hai phối tử giống nhau đối diện nhau)."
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
    "explanation": "CO₂ (carbon dioxide) từ việc đốt cháy nhiên liệu hóa thạch là khí nhà kính chủ yếu góp phần làm tăng nhiệt độ toàn cầu."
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
    "explanation": "SO₂ và NOₓ trong khí quyển bị oxi hóa và kết hợp với hơi nước tạo thành H₂SO₄ và HNO₃ rơi xuống cùng nước mưa gây mưa acid."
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
    "explanation": "Các hợp chất CFC khuếch tán lên tầng bình lưu, dưới tác dụng của tia UV giải phóng gốc Cl• phá hủy phân tử ozone (O₃)."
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
    "explanation": "Dư thừa hợp chất chứa N (nitrate, ammonium) và P (phosphate) từ phân bón, chất tẩy rửa làm tảo nở hoa gây thiếu hụt oxygen hòa tan."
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
    "explanation": "COD là nhu cầu oxygen hóa học, phản ánh mức độ ô nhiễm chất hữu cơ trong mẫu nước."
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
    "explanation": "SO₂ là acidic oxide nên được hấp thụ bởi base hoặc muối carbonate như sữa vôi Ca(OH)₂ hoặc huyền phù đá vôi CaCO₃ tạo CaSO₃/CaSO₄."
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
    "explanation": "Bộ xúc tác oxi hóa CO thành CO₂ và khử NOₓ thành N₂ không độc: 2CO + 2NO → 2CO₂ + N₂."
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
    "explanation": "Sục khí O₂ oxi hóa Fe²⁺ thành Fe³⁺, đồng thời Ca(OH)₂ nâng pH giúp kết tủa hoàn toàn Fe(OH)₃ rồi lọc bỏ."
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
    "explanation": "Hóa học xanh hướng tới giảm thiểu hoặc loại bỏ dung môi độc hại, ưu tiên dung môi an toàn (như nước, CO₂ siêu tới hạn) và nguyên liệu tái tạo."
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
    "explanation": "m(S) = 10 000 kg × 1,6% = 160 kg = 160 000 g → n(S) = n(SO₂) = 160 000 / 32 = 5 000 mol → V(SO₂) = 5 000 × 24,79 L = 123 950 L = 123,95 m³."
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
    "explanation": "Ester no, đơn chức, mạch hở có công thức chung CₙH₂ₙO₂ nên khi đốt cháy hoàn toàn luôn cho n(CO₂) = n(H₂O) = 0,4 mol."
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
    "explanation": "Cả methyl acetate và ethyl formate đều là ester đơn chức, phản ứng với NaOH theo tỉ lệ 1 : 1 → n(NaOH) = 0,1 + 0,2 = 0,3 mol."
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
    "explanation": "Cả glucose và fructose đều tham gia phản ứng tráng bạc tạo 2Ag mỗi phân tử → n(Ag) = 2 × (0,1 + 0,2) = 0,6 mol."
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
    "explanation": "Mỗi phân tử glycine và alanine đều có 1 nhóm -NH₂ nên tác dụng với HCl theo tỉ lệ 1 : 1 → n(HCl) = 0,1 + 0,1 = 0,2 mol."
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
    "explanation": "n(HCl) = 0,2 × 1 = 0,2 mol. Bảo toàn khối lượng: m(amine) + m(HCl) = m(muối) → m = 15,0 - 0,2 × 36,5 = 7,7 gam."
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
    "explanation": "Cả ethyl acetate (CH₃COOC₂H₅) và methyl propionate (C₂H₅COOCH₃) đều có công thức C₄H₈O₂ (M = 88). n(ester) = 17,6 / 88 = 0,2 mol → n(NaOH phản ứng) = 0,2 mol."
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
    "explanation": "Glutamic acid có 2 nhóm -COOH, lysine có 1 nhóm -COOH. Tổng số mol nhóm -COOH là 0,1 × 2 + 0,2 × 1 = 0,4 mol → n(NaOH) = 0,4 mol."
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
    "explanation": "Mỗi dipeptide cấu tạo từ 2 α-amino acid (1 nhóm -COOH mỗi gốc) phản ứng với 2 mol NaOH → n(NaOH) = 2 × (0,1 + 0,1) = 0,4 mol."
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
    "explanation": "Mỗi phân tử chất béo (triglyceride) thủy phân tạo 1 phân tử glycerol → n(glycerol) = 0,1 + 0,1 = 0,2 mol."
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
    "explanation": "Cả acetic acid (CH₃COOH) và methyl formate (HCOOCH₃) đều có CTPT C₂H₄O₂ (M = 60). n(hỗn hợp) = n(CO₂) / 2 = 0,3 mol → m = 0,3 × 60 = 18,0 gam."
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
    "explanation": "CH₃COOC₂H₅ gồm gốc ethyl (-C₂H₅) và gốc acetate (CH₃COO-) nên có tên là ethyl acetate."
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
    "explanation": "Saccharose (C₁₂H₂₂O₁₁) là disaccharide; glucose là monosaccharide; tinh bột và cellulose là polysaccharide."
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
    "explanation": "Aniline (C₆H₅NH₂) là chất lỏng không màu, ít tan trong nước; các amine khí như methylamine, dimethylamine, trimethylamine tan nhiều trong nước."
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
    "explanation": "Tơ visco và tơ cellulose acetate được chế biến hóa học từ polymer thiên nhiên (cellulose) nên gọi là tơ bán tổng hợp; tơ tằm là tơ thiên nhiên; capron và nitron là tơ tổng hợp."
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
    "explanation": "Zn có thế điện cực chuẩn nhỏ hơn Cu nên đóng vai trò cực âm (anode), tại đó xảy ra quá trình oxi hóa: Zn → Zn²⁺ + 2e."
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
    "explanation": "Nhôm được sản xuất bằng cách điện phân nóng chảy Al₂O₃ trong cryolite (Na₃AlF₆) nóng chảy."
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
    "explanation": "Nước cứng tạm thời chứa Ca(HCO₃)₂, Mg(HCO₃)₂; dùng Ca(OH)₂ vừa đủ tạo kết tủa CaCO₃ và Mg(OH)₂ tách ra khỏi nước."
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
    "explanation": "n(glucose) = 18 / 180 = 0,1 mol. C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Với H = 75%, n(CO₂) = 0,1 × 2 × 0,75 = 0,15 mol → m(CaCO₃) = 0,15 × 100 = 15,0 gam."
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
    "explanation": "n(Ala) = 8,9 / 89 = 0,1 mol; n(NaOH) = 0,1 mol. Phản ứng vừa đủ tạo 0,1 mol H₂N-CH(CH₃)-COONa (M = 111) → m = 0,1 × 111 = 11,1 gam."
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
    "explanation": "Theo định luật Faraday: m = (A × I × t) / (n × F) = (64 × 5 × 1930) / (2 × 96500) = 3,2 gam."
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
    "explanation": "Tinh bột là polymer của các đơn vị α-glucose nên khi thủy phân hoàn toàn thu được glucose."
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
    "explanation": "Thứ tự độ dẫn điện giảm dần của kim loại: Ag > Cu > Au > Al > Fe."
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
    "explanation": "Zn hoạt động hóa học mạnh hơn Fe nên Zn đóng vai trò cực âm (anode hy sinh), bị ăn mòn thay cho vỏ thép."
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
    "explanation": "Tripeptide gồm 3 gốc α-amino acid nối với nhau bởi 2 liên kết peptide (-CO-NH-)."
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
    "explanation": "Glycerol, glucose, saccharose đều có các nhóm -OH liền kề nhau nên hòa tan Cu(OH)₂ tạo dung dịch xanh lam; ethanol chỉ có 1 nhóm -OH nên không hòa tan được."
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
    "explanation": "Theo dãy điện hóa, tính oxi hóa của các ion kim loại tăng dần: Zn²⁺ < Fe²⁺ < Cu²⁺ < Ag⁺."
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
    "explanation": "n(Zn) = 6,5 / 65 = 0,1 mol. Zn + Cu²⁺ → Zn²⁺ + Cu → n(Cu) = 0,1 mol → m(Cu) = 0,1 × 64 = 6,4 gam."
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
    "explanation": "n(ester) = 4,4 / 88 = 0,05 mol; n(NaOH ban đầu) = 0,1 mol. Sau phản ứng tạo 0,05 mol CH₃COONa (4,1 g) và còn dư 0,05 mol NaOH (2,0 g) → m = 6,1 gam."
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
    "explanation": "n(Fe₂O₃) = 16 / 160 = 0,1 mol → n(Fe) = 2 × 0,1 = 0,2 mol → m(Fe) = 0,2 × 56 = 11,2 gam."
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
    "explanation": "n(Al) = 5,4 / 27 = 0,2 mol. 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑ → n(H₂) = 0,3 mol → V = 0,3 × 24,79 = 7,437 lít."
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
