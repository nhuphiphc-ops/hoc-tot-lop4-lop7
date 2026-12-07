// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH HÓA HỌC 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_CHEM12 = [
  { "id": 1, "title": "Chặng 1: Ester, Lipid & Carbohydrate", "range": "Tuần 1 - Tuần 9", "desc": "Xà phòng hóa, chất béo, glucose, fructose, saccharose và tinh bột", "icon": "BookOpen", "color": "from-purple-600 to-indigo-800" },
  { "id": 2, "title": "Chặng 2: Hợp Chất Chứa Nitrogen & Polymer", "range": "Tuần 10 - Tuần 18", "desc": "Amine, amino acid, peptide, protein và vật liệu polymer", "icon": "Compass", "color": "from-blue-600 to-cyan-700" },
  { "id": 3, "title": "Chặng 3: Pin Điện Hóa, Điện Phân & Ăn Mòn Kim Loại", "range": "Tuần 19 - Tuần 27", "desc": "Cặp oxi hóa khử, thế điện cực chuẩn, pin Galvani và mạ điện", "icon": "Award", "color": "from-amber-600 to-orange-600" },
  { "id": 4, "title": "Chặng 4: Kim Loại Chuyển Tiếp, Phức Chất & Luyện Đề 2026", "range": "Tuần 28 - Tuần 35", "desc": "Cấu trúc phức chất, hóa học môi trường và đề thi Tốt nghiệp THPT", "icon": "GraduationCap", "color": "from-emerald-600 to-teal-700" }
];

export const TOPIC_CATEGORIES_CHEM12 = [
  { "id": "theory", "name": "Nhận Biết & Định Lí", "color": "bg-blue-100 text-blue-800" },
  { "id": "application", "name": "Thông Hiểu & Tính Toán", "color": "bg-emerald-100 text-emerald-800" },
  { "id": "advanced", "name": "Vận Dụng Nâng Cao", "color": "bg-purple-100 text-purple-800" },
  { "id": "exam", "name": "Đề Thi Tốt Nghiệp THPT", "color": "bg-amber-100 text-amber-800" }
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
    "id": "C12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Đun 60g acetic acid (CH3COOH, M=60) với methanol dư, xúc tác H2SO4 đặc, hiệu suất phản ứng 75%. Khối lượng methyl acetate (CH3COOCH3, M=74) thu được là:",
    "options": [
      "37 g",
      "55.5 g",
      "74 g",
      "44 g"
    ],
    "correctIndex": 1,
    "hint": "n(acid) × H% = n(ester); m = n × M(ester)",
    "explanation": "n(CH3COOH) = 60/60 = 1 mol. Hiệu suất 75% → n(ester tạo thành) = 1 × 0.75 = 0.75 mol. m(CH3COOCH3) = 0.75 × 74 = 55.5 g. Các phương án nhiễu: 74 g là quên nhân hiệu suất 75% (tức tính ở H = 100%); 44 g và 37 g là kết quả khi chọn nhầm hiệu suất (khoảng 60% và 50%) nên không khớp dữ kiện của đề."
  },
  {
    "id": "C12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Thủy phân hoàn toàn 44g ethyl acetate (CH3COOC2H5, M=88) trong dung dịch H2SO4 loãng. Khối lượng acetic acid (CH3COOH) thu được là:",
    "options": [
      "30 g",
      "15 g",
      "45 g",
      "60 g"
    ],
    "correctIndex": 0,
    "hint": "CH3COOC2H5 + H2O → CH3COOH + C2H5OH; n(acid) = n(ester)",
    "explanation": "n(CH3COOC2H5) = 44/88 = 0.5 mol. Phương trình: CH3COOC2H5 + H2O → CH3COOH + C2H5OH. n(CH3COOH) = 0.5 mol. m = 0.5 × 60 = 30 g. Phản ứng thủy phân trong acid là thuận nghịch nhưng đề yêu cầu thủy phân hoàn toàn nên tính theo tỉ lệ 1 : 1. Phương án 60 g là khối lượng của 1 mol acid (nhầm n(ester) = 1 mol, quên chia M = 88); 15 g ứng với 0,25 mol; 45 g ứng với 0,75 mol."
  },
  {
    "id": "C12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Xà phòng hóa hoàn toàn 44g methyl propanoate (C2H5COOCH3, M=88) bằng NaOH vừa đủ. Khối lượng sodium propanoate (C2H5COONa, M=96) tạo thành là:",
    "options": [
      "48 g",
      "96 g",
      "24 g",
      "36 g"
    ],
    "correctIndex": 0,
    "hint": "C2H5COOCH3 + NaOH → C2H5COONa + CH3OH; n(muối) = n(ester)",
    "explanation": "n(ester) = 44/88 = 0.5 mol. Phương trình xà phòng hóa: C2H5COOCH3 + NaOH → C2H5COONa + CH3OH. n(C2H5COONa) = 0.5 mol. m = 0.5 × 96 = 48 g. Xà phòng hóa là phản ứng một chiều, tỉ lệ ester : NaOH : muối = 1 : 1 : 1. Phương án 96 g ứng với 1 mol muối (quên chia 88 khi tính n(ester)); 24 g ứng với 0,25 mol; 36 g ứng với 0,375 mol, đều không khớp n(ester) = 0,5 mol."
  },
  {
    "id": "C12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Độ bất bão hòa (DBE) của ethyl acrylate CH2=CH-COOC2H5 (CTPT C5H8O2) là:",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "hint": "DBE = (2C + 2 - H) / 2; không tính O trong công thức",
    "explanation": "C5H8O2: DBE = (2×5 + 2 - 8) / 2 = (10 + 2 - 8) / 2 = 4/2 = 2. Tương ứng với 1 liên kết đôi C=C (vinyl) và 1 liên kết đôi C=O của ester. Số liên kết π bằng DBE: ethyl acrylate có 1 C=C và 1 C=O nên DBE = 2. Đáp số 1 là chỉ đếm một trong hai liên kết π; đáp số 3 là đếm thừa một liên kết π hoặc một vòng; đáp số 0 chỉ đúng với hợp chất no, mạch hở. Nguyên tử O không ảnh hưởng đến công thức tính DBE."
  },
  {
    "id": "C12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Số đồng phân cấu tạo ester đơn chức có CTPT C4H8O2 là:",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê: HCOO-C3H7 (2 đp), CH3COO-C2H5, C2H5COO-CH3",
    "explanation": "HCOOC3H7 (n-propyl formate và isopropyl formate: 2 đồng phân), CH3COOC2H5 (ethyl acetate: 1), C2H5COOCH3 (methyl propanoate: 1). Tổng cộng 4 đồng phân ester của C4H8O2. Cần liệt kê có hệ thống theo gốc acid: acid formic (gốc propyl có 2 dạng), acid acetic (gốc ethyl), acid propanoic (gốc methyl). Đáp số 3 là quên đồng phân của gốc propyl (n-propyl và isopropyl); đáp số 5 là đếm thêm các chất không phải ester như acid butanoic hay 2-methylpropanoic acid (cũng có CTPT C4H8O2 nhưng là carboxylic acid)."
  },
  {
    "id": "C12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Thủy phân hoàn toàn 86g vinyl acetate (CH3COOCH=CH2, M=86) trong nước. Khối lượng acetaldehyde (CH3CHO, M=44) tạo thành là:",
    "options": [
      "44 g",
      "42 g",
      "86 g",
      "60 g"
    ],
    "correctIndex": 0,
    "hint": "Vinyl acetate thủy phân → acid + vinyl alcohol → acetaldehyde (tautomer)",
    "explanation": "n(vinyl acetate) = 86/86 = 1 mol. Thủy phân: CH3COOCH=CH2 + H2O → CH3COOH + CH2=CHOH. Vinyl alcohol (CH2=CHOH) không bền, chuyển thành CH3CHO. n(CH3CHO) = 1 mol → m = 44 g. Vinyl acetate tạo ra aldehyde chứ không phải alcohol vì enol CH2=CHOH không bền, chuyển vị thành CH3CHO. Phương án 60 g là khối lượng acetic acid (sản phẩm còn lại); 86 g là khối lượng ester ban đầu; 42 g là nhầm khối lượng mol aldehyde."
  },
  {
    "id": "C12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm chức đặc trưng của ester là:",
    "options": [
      "-COO-",
      "-OH",
      "-COOH",
      "-CHO"
    ],
    "correctIndex": 0,
    "hint": "Ester được tạo từ acid và alcohol, liên kết qua -COO-",
    "explanation": "Ester có nhóm chức -COO- (hay còn viết -C(=O)O-). Khác với acid (-COOH), alcohol (-OH), và aldehyde (-CHO). Công thức chung của ester đơn chức là RCOOR'. Cần phân biệt -COOH (carboxyl, có H linh động, tạo acid) với -COO- (nhóm ester, không còn H acid). Phương án -COOH là của carboxylic acid, -OH của alcohol, -CHO của aldehyde. Ester thường có mùi thơm, nhẹ hơn nước và ít tan trong nước."
  },
  {
    "id": "C12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Khối lượng NaOH cần để xà phòng hóa hoàn toàn 0.2 mol ethyl formate (HCOOC2H5) là:",
    "options": [
      "6 g",
      "8 g",
      "4 g",
      "16 g"
    ],
    "correctIndex": 1,
    "hint": "HCOOC2H5 + NaOH → HCOONa + C2H5OH; tỉ lệ 1:1",
    "explanation": "HCOOC2H5 + NaOH → HCOONa + C2H5OH. n(NaOH) = n(ester) = 0.2 mol. m(NaOH) = 0.2 × 40 = 8 g. Xà phòng hóa ester đơn chức luôn tiêu tốn NaOH theo tỉ lệ 1 : 1. Phương án 4 g ứng với 0,1 mol (chia đôi); 16 g là nhân đôi (tỉ lệ 1 : 2 chỉ đúng với ester của phenol); 6 g ứng với 0,15 mol, không có cơ sở."
  },
  {
    "id": "C12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Đun 61g benzoic acid (C6H5COOH, M=122) với methanol dư (H2SO4 xúc tác, H=70%). Khối lượng methyl benzoate (C6H5COOCH3, M=136) thu được là:",
    "options": [
      "47.6 g",
      "33.6 g",
      "56 g",
      "68 g"
    ],
    "correctIndex": 0,
    "hint": "n(benzoic acid) = 0.5 mol; n(ester) = 0.5 × 0.70",
    "explanation": "n(C6H5COOH) = 61/122 = 0.5 mol. Hiệu suất 70% → n(ester) = 0.5 × 0.70 = 0.35 mol. m(C6H5COOCH3) = 0.35 × 136 = 47.6 g. Methanol dư nên tính theo benzoic acid. Phương án 68 g ứng với hiệu suất 100% (0,5 × 136) nên quên nhân 70%; 33,6 g và 56 g là các giá trị không khớp H = 70%. Khi đề cho hiệu suất, luôn nhân hiệu suất vào lượng sản phẩm lí thuyết."
  },
  {
    "id": "C12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ester - Phản ứng este hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hỗn hợp gồm 0.1 mol CH3COOH và 0.1 mol C2H5OH đun nóng với H2SO4 đặc, hiệu suất 60%. Khối lượng ester CH3COOC2H5 (M=88) thu được là:",
    "options": [
      "8.8 g",
      "4.4 g",
      "3.52 g",
      "5.28 g"
    ],
    "correctIndex": 3,
    "hint": "Chất giới hạn: cả hai đều 0.1 mol → n(ester) = 0.1 × 0.60",
    "explanation": "n(CH3COOH) = n(C2H5OH) = 0.1 mol (cân bằng 1:1). Hiệu suất 60% → n(ester) = 0.1 × 0.60 = 0.06 mol. m(CH3COOC2H5) = 0.06 × 88 = 5.28 g. Phản ứng este hóa là thuận nghịch nên có hiệu suất; hai chất đầu có số mol bằng nhau nên tính theo chất nào cũng được. Phương án 8,8 g ứng với 0,1 mol ester (H = 100%); 4,4 g ứng với H = 50%; 3,52 g ứng với H = 40%."
  },
  {
    "id": "C12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Xà phòng hóa hoàn toàn 890g tristearin [(C17H35COO)3C3H5, M=890] bằng NaOH vừa đủ. Khối lượng NaOH cần dùng là:",
    "options": [
      "40 g",
      "160 g",
      "120 g",
      "80 g"
    ],
    "correctIndex": 2,
    "hint": "1 mol chất béo có 3 nhóm ester nên cần 3 mol NaOH; sau đó nhân với M(NaOH) = 40",
    "explanation": "n(tristearin) = 890/890 = 1 mol. Phương trình: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3. n(NaOH) = 3 × 1 = 3 mol. m(NaOH) = 3 × 40 = 120 g. Phương án 40 g là coi tỉ lệ 1 : 1 (quên rằng mỗi phân tử chất béo có 3 nhóm ester); 80 g ứng với 2 mol NaOH; 160 g ứng với 4 mol, đều không khớp tỉ lệ chất béo : NaOH = 1 : 3."
  },
  {
    "id": "C12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Xà phòng hóa hoàn toàn 890g tristearin (1 mol). Khối lượng glycerol [C3H5(OH)3, M=92] thu được là:",
    "options": [
      "46 g",
      "138 g",
      "184 g",
      "92 g"
    ],
    "correctIndex": 3,
    "hint": "1 mol chất béo thủy phân cho 1 mol glycerol; nhân số mol với M(glycerol)",
    "explanation": "(C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3. n(glycerol) = n(tristearin) = 1 mol. m(C3H5(OH)3) = 1 × 92 = 92 g. Mỗi phân tử chất béo cho đúng 1 phân tử glycerol, bất kể gốc acid béo là gì. Phương án 184 g ứng với 2 mol; 46 g ứng với 0,5 mol; 138 g ứng với 1,5 mol; đây là các nhầm lẫn với hệ số 3 của NaOH hoặc của muối."
  },
  {
    "id": "C12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Xà phòng hóa hoàn toàn 806g tripalmitin [(C15H31COO)3C3H5, M=806]. Khối lượng sodium palmitate (C15H31COONa, M=278) thu được là:",
    "options": [
      "900 g",
      "768 g",
      "600 g",
      "834 g"
    ],
    "correctIndex": 3,
    "hint": "n(tripalmitin) = 1 mol → n(muối) = 3 mol → m = 3 × 278",
    "explanation": "n(tripalmitin) = 806/806 = 1 mol. (C15H31COO)3C3H5 + 3NaOH → 3C15H31COONa + C3H5(OH)3. n(C15H31COONa) = 3 mol. m = 3 × 278 = 834 g. Tripalmitin có 3 gốc palmitate nên cho 3 mol muối. Phương án 768 g là tính nhầm khối lượng mol muối (256 chính là M của acid palmitic C15H31COOH chứ không phải muối sodium); 900 g và 600 g là các giá trị tính sai số mol hoặc khối lượng mol."
  },
  {
    "id": "C12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Hidro hóa hoàn toàn 884g triolein [(C17H33COO)3C3H5, M=884, 3 liên kết C=C]. Khối lượng H2 cần thiết là:",
    "options": [
      "6 g",
      "9 g",
      "3 g",
      "2 g"
    ],
    "correctIndex": 0,
    "hint": "1 mol triolein có 3 C=C → cần 3 mol H2; m(H2) = 3 × 2",
    "explanation": "n(triolein) = 884/884 = 1 mol. Mỗi gốc oleate có 1 C=C → 3 C=C/phân tử. Cần 3 mol H2. m(H2) = 3 × 2 = 6 g. Sản phẩm là tristearin. Mỗi gốc oleate C17H33COO- có đúng 1 liên kết C=C nên 3 liên kết C=C trong phân tử cộng 3 H2. Phương án 2 g ứng với 1 mol H2 (chỉ 1 C=C); 9 g ứng với 4,5 mol H2; 3 g ứng với 1,5 mol H2, đều sai tỉ lệ 1 : 3."
  },
  {
    "id": "C12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dầu thực vật (lỏng ở nhiệt độ thường) khác mỡ động vật (rắn) chủ yếu vì:",
    "options": [
      "Dầu không tác dụng với NaOH còn mỡ thì có",
      "Dầu chứa nhiều gốc acid béo không no (C=C), mỡ chứa nhiều gốc acid béo no",
      "Dầu tan trong nước còn mỡ không tan",
      "Dầu có phân tử khối nhỏ hơn mỡ"
    ],
    "correctIndex": 1,
    "hint": "Liên kết đôi C=C làm giảm nhiệt độ nóng chảy",
    "explanation": "Dầu thực vật chứa nhiều gốc acid béo không no (oleic, linoleic...) có liên kết C=C làm phân tử cong, giảm điểm nóng chảy → lỏng ở thường. Mỡ động vật chứa nhiều acid béo no (stearic, palmitic) → rắn. Phương án về phân tử khối sai vì chất béo là triester có phân tử khối xấp xỉ nhau (khoảng 800–900); dầu và mỡ đều không tan trong nước và đều xà phòng hóa được với NaOH, nên khác biệt chủ yếu là mức độ không no của gốc acid béo."
  },
  {
    "id": "C12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chất béo tác dụng được với tất cả các chất nào trong dãy sau?",
    "options": [
      "Cu(OH)2, dung dịch AgNO3, NH3",
      "Na2CO3, NaHCO3, KOH",
      "NaCl, KNO3, CuSO4 (dung dịch muối)",
      "NaOH (xà phòng hóa), H2 (hidro hóa, dầu → mỡ), nước Br2 (nếu có C=C)"
    ],
    "correctIndex": 3,
    "hint": "Chất béo là ester nên tác dụng NaOH; nếu chứa C=C thì tác dụng H2, Br2",
    "explanation": "Chất béo (triester glycerol) tác dụng NaOH trong xà phòng hóa. Dầu ăn (không no) tác dụng H2 khi hidro hóa. Nếu có liên kết C=C, làm mất màu dung dịch Br2. Các phương án còn lại sai vì chất béo không phản ứng với các dung dịch muối như NaCl, KNO3, CuSO4; không phản ứng với Na2CO3, NaHCO3 và không có nhóm -CHO hay nhiều nhóm -OH để phản ứng với AgNO3/NH3, Cu(OH)2."
  },
  {
    "id": "C12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "application",
    "difficulty": "hard",
    "question": "Xà phòng hóa 884g triolein bằng KOH (M=56). Khối lượng potassium oleate (C17H33COOK, M=320) thu được là:",
    "options": [
      "840 g",
      "1080 g",
      "960 g",
      "640 g"
    ],
    "correctIndex": 2,
    "hint": "n(triolein) = 1 mol → n(muối K) = 3 mol → m = 3 × 320",
    "explanation": "n(triolein) = 884/884 = 1 mol. (C17H33COO)3C3H5 + 3KOH → 3C17H33COOK + C3H5(OH)3. n(C17H33COOK) = 3 mol. m = 3 × 320 = 960 g. Chất béo luôn cần 3 KOH cho mỗi mol, KOH thay NaOH nên muối tạo ra là muối potassium. Các đáp số 840 g, 1080 g và 640 g ứng với 2,625; 3,375 và 2 mol muối nên đều không khớp tỉ lệ triolein : muối = 1 : 3; riêng 640 g là kết quả khi quên một gốc oleate (chỉ tính 2 mol muối)."
  },
  {
    "id": "C12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát biểu nào đúng về chất béo?",
    "options": [
      "Chất béo tan tốt trong nước và nặng hơn nước",
      "Chất béo nhẹ hơn nước (d < 1 g/mL) và không tan trong nước",
      "Chất béo đặc không tác dụng với NaOH",
      "Dầu thực vật là chất béo no, mỡ động vật là không no"
    ],
    "correctIndex": 1,
    "hint": "Chất béo tan trong dung môi hữu cơ (xăng, ether), không tan trong nước",
    "explanation": "Chất béo có khối lượng riêng < 1 g/mL (nhẹ hơn nước), không tan trong nước mà tan trong dung môi hữu cơ như xăng, ether, chloroform. Cả dầu lỏng và mỡ đặc đều tác dụng với NaOH (xà phòng hóa). Phương án chất béo tan tốt trong nước và nặng hơn nước sai vì chất béo kị nước; phương án chất béo đặc không tác dụng NaOH sai vì mọi chất béo (là ester) đều xà phòng hóa được; phương án cuối đảo ngược: dầu thực vật chứa nhiều gốc không no còn mỡ động vật chứa nhiều gốc no."
  },
  {
    "id": "C12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lipid - Chất béo và xà phòng hóa",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho 18g glucose (C6H12O6, M=180) tác dụng với lượng dư AgNO3/NH3 (phản ứng tráng bạc). Khối lượng bạc (Ag) kết tủa thu được là:",
    "options": [
      "32.4 g",
      "10.8 g",
      "43.2 g",
      "21.6 g"
    ],
    "correctIndex": 3,
    "hint": "1 mol glucose → 2 mol Ag; m(Ag) = 2 × n(glucose) × 108",
    "explanation": "n(glucose) = 18/180 = 0.1 mol. Phương trình tráng bạc: C6H12O6 + 2[Ag(NH3)2]OH → C6H12O7 + 2Ag↓ + 4NH3 + H2O. n(Ag) = 2 × 0.1 = 0.2 mol. m(Ag) = 0.2 × 108 = 21.6 g. Tráng bạc glucose theo tỉ lệ glucose : Ag = 1 : 2. Phương án 10,8 g ứng với tỉ lệ 1 : 1 (0,1 mol Ag); 43,2 g ứng với 0,4 mol Ag (nhân đôi thêm một lần); 32,4 g ứng với 0,3 mol Ag, đều không khớp tỉ lệ 1 : 2."
  },
  {
    "id": "C12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "easy",
    "question": "Lên men hoàn toàn 180g glucose (1 mol). Thể tích khí CO2 thoát ra (đktc) là:",
    "options": [
      "22.4 L",
      "44.8 L",
      "89.6 L",
      "11.2 L"
    ],
    "correctIndex": 1,
    "hint": "C6H12O6 → 2C2H5OH + 2CO2; n(CO2) = 2 × n(glucose)",
    "explanation": "n(glucose) = 1 mol. C6H12O6 --enzym→ 2C2H5OH + 2CO2. n(CO2) = 2 mol. V(CO2) = 2 × 22.4 = 44.8 L (đktc). Mỗi mol glucose cho 2 mol CO2 (cùng 2 mol ethanol); ở đktc 1 mol khí chiếm 22,4 L. Phương án 22,4 L ứng với 1 mol CO2 (quên hệ số 2); 89,6 L ứng với 4 mol; 11,2 L ứng với 0,5 mol, đều không khớp."
  },
  {
    "id": "C12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Khử 90g glucose (C6H12O6, M=180) bằng H2 (xúc tác Ni, to). Khối lượng sorbitol (C6H14O6, M=182) thu được (H=100%) là:",
    "options": [
      "182 g",
      "45.5 g",
      "90 g",
      "91 g"
    ],
    "correctIndex": 3,
    "hint": "C6H12O6 + H2 → C6H14O6; n(sorbitol) = n(glucose)",
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 + H2 --Ni,to→ C6H14O6 (sorbitol). n(sorbitol) = 0.5 mol. m(sorbitol) = 0.5 × 182 = 91 g. Phản ứng cộng H2 vào nhóm -CHO tạo nhóm -CH2OH nên khối lượng mol tăng 2 (180 → 182). Phương án 182 g ứng với 1 mol sorbitol (quên chia 180); 45,5 g ứng với 0,25 mol; 90 g là khối lượng glucose ban đầu (quên cộng khối lượng H2 đã cộng vào)."
  },
  {
    "id": "C12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Lên men 90g glucose tạo lactic acid (C3H6O3, M=90, H=100%). Khối lượng lactic acid thu được là:",
    "options": [
      "45 g",
      "60 g",
      "180 g",
      "90 g"
    ],
    "correctIndex": 3,
    "hint": "C6H12O6 → 2C3H6O3; n(lactic acid) = 2 × n(glucose)",
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 --enzym→ 2CH3CH(OH)COOH. n(lactic acid) = 2 × 0.5 = 1 mol. m = 1 × 90 = 90 g. Vì M(lactic acid) = 90 = 180/2 nên khối lượng acid thu được đúng bằng khối lượng glucose ban đầu (bảo toàn khối lượng khi đồng phân hóa). Phương án 45 g ứng với 0,5 mol acid; 180 g ứng với 2 mol; 60 g ứng với 0,67 mol, đều không khớp."
  },
  {
    "id": "C12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Fructose cũng có phản ứng tráng bạc dương tính (mặc dù là ketose) vì:",
    "options": [
      "Fructose phản ứng tráng bạc nhanh hơn glucose",
      "Fructose chuyển hóa thành glucose trong môi trường kiềm (OH⁻) của thuốc thử Tollens",
      "Fructose là aldehyde",
      "Fructose có nhóm -CHO sẵn"
    ],
    "correctIndex": 1,
    "hint": "Môi trường kiềm NH3 làm fructose → glucose qua dạng enediol",
    "explanation": "Fructose là ketose (có nhóm C=O ở C2), nhưng trong môi trường kiềm (NH3) tồn tại trong dung dịch Tollens, nó isomer hóa qua dạng enediol thành glucose và mannose (aldose). Các aldose này tham gia phản ứng tráng bạc. Vì vậy phương án fructose có nhóm -CHO sẵn hoặc fructose là aldehyde đều sai về cấu tạo (fructose là ketone); phương án về tốc độ phản ứng không phải bản chất. Lưu ý: fructose tráng bạc nhưng không làm mất màu nước bromine, nên dùng nước Br2 để phân biệt glucose với fructose."
  },
  {
    "id": "C12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 90g glucose (C6H12O6, M=180). Khối lượng O2 cần thiết là:",
    "options": [
      "192 g",
      "64 g",
      "96 g",
      "48 g"
    ],
    "correctIndex": 2,
    "hint": "C6H12O6 + 6O2 → 6CO2 + 6H2O; n(O2) = 6 × n(glucose)",
    "explanation": "n(glucose) = 90/180 = 0.5 mol. C6H12O6 + 6O2 → 6CO2 + 6H2O. n(O2) = 6 × 0.5 = 3 mol. m(O2) = 3 × 32 = 96 g. Đốt cháy carbohydrate Cn(H2O)m thì n(O2) = n(CO2) = số nguyên tử C. Phương án 192 g ứng với 6 mol O2 (nhân đôi n(glucose)); 48 g ứng với 1,5 mol; 64 g ứng với 2 mol, đều không khớp hệ số 6 của O2."
  },
  {
    "id": "C12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Glucose và fructose đều tạo dung dịch màu xanh lam khi tác dụng với Cu(OH)2 ở nhiệt độ thường vì:",
    "options": [
      "Cả hai đều có cấu trúc vòng",
      "Cả hai đều có nhiều nhóm -OH trong phân tử (polyol)",
      "Cả hai đều là aldose",
      "Cả hai đều có nhóm aldehyde -CHO"
    ],
    "correctIndex": 1,
    "hint": "Polyol (nhiều -OH kề nhau) tạo phức xanh với Cu(OH)2",
    "explanation": "Glucose và fructose đều có 5 nhóm -OH trong phân tử. Các nhóm -OH kề nhau tạo phức đồng [Cu(C6H11O6)2] màu xanh lam khi tác dụng với Cu(OH)2 ở nhiệt độ thường. Đây là tính chất của polyol, không phải riêng của aldehyde. Phương án đều có nhóm -CHO hoặc đều là aldose sai vì fructose là ketose; phương án có cấu trúc vòng không phải nguyên nhân của phản ứng. Để chứng minh nhóm -CHO cần dùng phản ứng tráng bạc hoặc Cu(OH)2 đun nóng, không dùng Cu(OH)2 ở nhiệt độ thường."
  },
  {
    "id": "C12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "easy",
    "question": "Quang hợp: 6CO2 + 6H2O → C6H12O6 + 6O2. Từ 264g CO2 (6 mol), khối lượng glucose tạo thành là:",
    "options": [
      "180 g",
      "144 g",
      "360 g",
      "90 g"
    ],
    "correctIndex": 0,
    "hint": "Theo phương trình, 6 mol CO2 tạo ra bao nhiêu mol glucose? Sau đó nhân với M(glucose)",
    "explanation": "n(CO2) = 264/44 = 6 mol. Phương trình quang hợp: 6CO2 + 6H2O → C6H12O6 + 6O2. n(glucose) = 6/6 = 1 mol. m(glucose) = 1 × 180 = 180 g. Theo phương trình, 6 mol CO2 tạo 1 mol glucose. Phương án 90 g ứng với 0,5 mol glucose (chia đôi); 360 g ứng với 2 mol; 144 g ứng với 0,8 mol, đều không khớp tỉ lệ 6 : 1."
  },
  {
    "id": "C12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dạng mạch hở của glucose có cấu tạo chứa:",
    "options": [
      "5 nhóm -OH và 1 nhóm -CHO",
      "4 nhóm -OH và 1 nhóm -CHO",
      "6 nhóm -OH",
      "5 nhóm -OH và 1 nhóm C=O ở C2"
    ],
    "correctIndex": 0,
    "hint": "Glucose là aldohexose: 6 C, 1 CHO, 5 OH tự do",
    "explanation": "Glucose dạng mạch hở: CH2OH-CHOH-CHOH-CHOH-CHOH-CHO. Có 5 nhóm -OH (ở C2, C3, C4, C5, C6) và 1 nhóm aldehyde -CHO (ở C1). Fructose có 5 -OH và 1 ketone C=O ở C2. Phương án 4 nhóm -OH sai vì quên nhóm -OH ở C6; phương án 5 nhóm -OH và C=O ở C2 là của fructose; phương án 6 nhóm -OH thiếu nhóm -CHO nên không phải glucose. Glucose mạch hở có 5 nhóm -OH và 1 nhóm -CHO."
  },
  {
    "id": "C12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Glucose & Fructose - Đường đơn",
    "category": "application",
    "difficulty": "hard",
    "question": "Lên men 360g glucose (H=80%) tạo ethanol. Khối lượng ethanol C2H5OH (M=46) thu được là:",
    "options": [
      "73.6 g",
      "230 g",
      "147.2 g",
      "184 g"
    ],
    "correctIndex": 2,
    "hint": "n(C2H5OH) = 2 × n(glucose) × H%; m = n × 46",
    "explanation": "n(glucose) = 360/180 = 2 mol. C6H12O6 → 2C2H5OH + 2CO2 nên n(C2H5OH) lí thuyết = 2 × 2 = 4 mol. Hiệu suất 80% → n(thực tế) = 4 × 0,8 = 3,2 mol. m(C2H5OH) = 3,2 × 46 = 147,2 g. Hiệu suất luôn nhân vào lượng sản phẩm lí thuyết, không chia. Các đáp số nhiễu: 184 g ứng với H = 100% (4 mol); 230 g ứng với 5 mol (lấy 4 chia cho 0,8); 73,6 g ứng với 1,6 mol (quên hệ số 2 của ethanol). Mẹo: khối lượng lí thuyết = 360 × 92/180 = 184 g, nhân 0,8 được 147,2 g."
  },
  {
    "id": "C12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "application",
    "difficulty": "easy",
    "question": "Thủy phân hoàn toàn 342g saccharose (C12H22O11, M=342). Khối lượng glucose thu được là:",
    "options": [
      "180 g",
      "90 g",
      "342 g",
      "360 g"
    ],
    "correctIndex": 0,
    "hint": "C12H22O11 + H2O → C6H12O6 + C6H12O6; n(glucose) = n(saccharose)",
    "explanation": "n(saccharose) = 342/342 = 1 mol. C12H22O11 + H2O → C6H12O6 (glucose) + C6H12O6 (fructose). n(glucose) = 1 mol. m(glucose) = 1 × 180 = 180 g. (Đồng thời tạo 180g fructose.) Phương án 342 g là khối lượng saccharose ban đầu; 360 g là tổng khối lượng glucose và fructose (nhầm cả hai là glucose); 90 g ứng với 0,5 mol. Tổng sản phẩm 360 g lớn hơn 342 g do cộng thêm 18 g nước thủy phân."
  },
  {
    "id": "C12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Saccharose không có phản ứng tráng bạc (phản ứng Tollens âm tính) vì:",
    "options": [
      "Saccharose không có nhóm -OH",
      "Saccharose không tan trong dung dịch NH3",
      "Saccharose không có nhóm -CHO tự do (C1 của glucose và C2 của fructose đã liên kết với nhau)",
      "Saccharose là disaccharide nên không phản ứng"
    ],
    "correctIndex": 2,
    "hint": "Liên kết 1,2-glycosidic khóa cả hai đầu anomeric C1 và C2",
    "explanation": "Trong saccharose, C1 của đơn vị α-D-glucose liên kết trực tiếp với C2 của β-D-fructose (liên kết 1→2 glycoside). Cả hai đầu anomeric đều bị khóa → không có nhóm hemiacetal hay hemiketal tự do → không có nhóm -CHO → không tráng bạc. Phương án saccharose không có nhóm -OH sai vì saccharose có 8 nhóm -OH; phương án disaccharide nên không phản ứng sai vì maltose, lactose là disaccharide vẫn tráng bạc; phương án không tan trong NH3 không liên quan đến phản ứng."
  },
  {
    "id": "C12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "application",
    "difficulty": "medium",
    "question": "Lên men 342g saccharose (H=100%) tạo ethanol (qua thủy phân rồi lên men). Khối lượng ethanol C2H5OH thu được là:",
    "options": [
      "368 g",
      "96 g",
      "184 g",
      "92 g"
    ],
    "correctIndex": 2,
    "hint": "1 mol saccharose → 2 mol glucose → 4 mol C2H5OH",
    "explanation": "n(saccharose) = 1 mol → n(glucose + fructose) = 2 mol. Mỗi mol hexose lên men: C6H12O6 → 2C2H5OH + 2CO2. n(C2H5OH) = 2 × 2 = 4 mol. m(C2H5OH) = 4 × 46 = 184 g. Phương án 92 g ứng với 2 mol ethanol (quên rằng cả glucose và fructose đều lên men); 368 g ứng với 8 mol; 96 g là giá trị không có cơ sở. Chú ý fructose cũng lên men rượu như glucose."
  },
  {
    "id": "C12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Saccharose tác dụng với Cu(OH)2 ở nhiệt độ thường tạo ra:",
    "options": [
      "Dung dịch xanh lam (phức đồng do nhiều -OH)",
      "Kết tủa đỏ gạch Cu2O",
      "Không phản ứng",
      "Kết tủa đen CuO"
    ],
    "correctIndex": 0,
    "hint": "Saccharose có nhiều -OH → tạo phức xanh với Cu(OH)2 như polyol",
    "explanation": "Saccharose có 8 nhóm -OH tự do trong phân tử. Như glucose, saccharose hòa tan Cu(OH)2 tạo phức đồng [Cu(C12H21O11)2] màu xanh lam. Lưu ý: đây là phản ứng của polyol, không phải của -CHO (vì saccharose không có -CHO tự do). Kết tủa đỏ gạch Cu2O sai vì saccharose không có nhóm -CHO để khử Cu(OH)2; kết tủa đen CuO chỉ tạo ra khi Cu(OH)2 bị nhiệt phân, không phải sản phẩm ở nhiệt độ thường; còn \"không phản ứng\" sai vì saccharose là polyol nên hòa tan được Cu(OH)2."
  },
  {
    "id": "C12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 171g saccharose (C12H22O11, M=342, 0.5 mol). Khối lượng CO2 thu được là:",
    "options": [
      "264 g",
      "176 g",
      "132 g",
      "528 g"
    ],
    "correctIndex": 0,
    "hint": "C12H22O11 + 12O2 → 12CO2 + 11H2O; n(CO2) = 12 × n(saccharose)",
    "explanation": "n(saccharose) = 171/342 = 0.5 mol. C12H22O11 + 12O2 → 12CO2 + 11H2O. n(CO2) = 12 × 0.5 = 6 mol. m(CO2) = 6 × 44 = 264 g. Phương án 528 g ứng với 12 mol CO2 (quên n = 0,5 mol, tính theo 1 mol); 132 g ứng với 3 mol; 176 g ứng với 4 mol, đều không khớp hệ số 12 của CO2."
  },
  {
    "id": "C12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phân biệt saccharose và glucose bằng thuốc thử nào dưới đây?",
    "options": [
      "Dung dịch I2: glucose tạo màu xanh tím",
      "Cu(OH)2: chỉ glucose tạo màu xanh, saccharose không",
      "AgNO3/NH3 (Tollens): glucose tráng bạc tạo Ag↓, saccharose không phản ứng",
      "Nước Br2: saccharose làm mất màu, glucose không làm mất màu"
    ],
    "correctIndex": 2,
    "hint": "Thuốc thử phân biệt -CHO: AgNO3/NH3 (Tollens) hoặc Cu(OH)2 nóng",
    "explanation": "Thuốc thử Tollens (AgNO3/NH3): glucose có -CHO → tráng bạc (kết tủa Ag sáng bóng). Saccharose không có -CHO tự do → âm tính. Cu(OH)2 không phân biệt được vì cả hai đều tạo phức xanh với Cu(OH)2 ở nhiệt độ thường. Phương án Cu(OH)2 chỉ glucose tạo màu xanh sai vì cả hai đều là polyol; phương án I2 với glucose sai vì I2 chỉ nhận biết tinh bột; phương án nước Br2 sai vì đảo ngược hiện tượng: glucose (có -CHO) làm mất màu nước Br2 còn saccharose (không có -CHO) thì không."
  },
  {
    "id": "C12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "application",
    "difficulty": "medium",
    "question": "Khối lượng saccharose cần để thu được 90g glucose (H=100%) qua thủy phân là:",
    "options": [
      "180 g",
      "85.5 g",
      "171 g",
      "342 g"
    ],
    "correctIndex": 2,
    "hint": "Theo phương trình, n(saccharose) bằng n(glucose); sau đó nhân với M(saccharose) = 342",
    "explanation": "n(glucose) = 90/180 = 0.5 mol. Từ phương trình: n(saccharose) = n(glucose) = 0.5 mol. m(saccharose) = 0.5 × 342 = 171 g. Mỗi mol saccharose chỉ cho 1 mol glucose nên n(saccharose) = n(glucose). Phương án 342 g ứng với 1 mol saccharose (nhầm 90 g glucose là 1 mol); 85,5 g ứng với 0,25 mol; 180 g là khối lượng glucose trong 1 mol saccharose."
  },
  {
    "id": "C12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đường nghịch chuyển (invert sugar) là:",
    "options": [
      "Saccharose đã bị dehydrate hóa",
      "Fructose dạng D và L",
      "Glucose đã được nghịch chiều quay cực",
      "Hỗn hợp glucose và fructose (tỉ lệ mol 1:1) thu được khi thủy phân saccharose"
    ],
    "correctIndex": 3,
    "hint": "Saccharose quay phải → thủy phân → hỗn hợp quay trái (vì fructose quay trái mạnh hơn)",
    "explanation": "Saccharose là đường quay phải (+66.5°). Khi thủy phân, tạo hỗn hợp glucose (+52.5°) và fructose (-92.4°). Hỗn hợp có góc quay = (52.5 - 92.4)/2 = -20° → quay trái. Góc quay đảo chiều → gọi là đường nghịch chuyển. Phương án glucose nghịch chiều quay cực và fructose dạng D, L đều nói sai bản chất; phương án saccharose bị dehydrate hóa là phản ứng khác (với H2SO4 đặc tạo than). Đường nghịch chuyển ngọt hơn saccharose vì chứa nhiều fructose."
  },
  {
    "id": "C12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Saccharose là disaccharide gồm:",
    "options": [
      "2 đơn vị β-D-fructose",
      "2 đơn vị α-D-glucose",
      "1 glucose và 1 galactose",
      "1 đơn vị α-D-glucose và 1 đơn vị β-D-fructose (liên kết 1α,2β-glycosidic)"
    ],
    "correctIndex": 3,
    "hint": "Saccharose = glucose α1,2 fructose β",
    "explanation": "Saccharose gồm 1 đơn vị α-D-glucopyranose và 1 đơn vị β-D-fructofuranose, liên kết với nhau qua liên kết O-glycoside α,β-1,2 (giữa C1 của glucose và C2 của fructose). CTPT C12H22O11. Phương án 2 gốc α-D-glucose là maltose; phương án 1 glucose và 1 galactose là lactose (đường sữa); phương án 2 gốc β-D-fructose không phải disaccharide thường gặp. Mẹo: saccharose = glucose + fructose, maltose = glucose + glucose, lactose = glucose + galactose."
  },
  {
    "id": "C12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose - Đường đôi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ 1 tấn mía chứa 13% saccharose (H luyện đường=85%). Khối lượng đường saccharose thu được là:",
    "options": [
      "156 kg",
      "110.5 kg",
      "85 kg",
      "130 kg"
    ],
    "correctIndex": 1,
    "hint": "m(saccharose trong mía) = 1000 × 13% = 130 kg; m(thu được) = 130 × 85%",
    "explanation": "m(saccharose trong mía) = 1000 × 0.13 = 130 kg. Hiệu suất luyện đường 85% → m(đường thu được) = 130 × 0.85 = 110.5 kg. Phương án 130 kg quên nhân hiệu suất 85%; 85 kg nhầm hiệu suất thành khối lượng; 156 kg lớn hơn cả lượng saccharose có trong mía nên vô lí, vì hiệu suất luôn nhỏ hơn 100%."
  },
  {
    "id": "C12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "application",
    "difficulty": "easy",
    "question": "Thủy phân hoàn toàn 162g tinh bột [(C6H10O5)n, mắt xích M=162]. Khối lượng glucose thu được là:",
    "options": [
      "90 g",
      "360 g",
      "180 g",
      "162 g"
    ],
    "correctIndex": 2,
    "hint": "(C6H10O5)n + nH2O → nC6H12O6; n(glucose) = n(mắt xích)",
    "explanation": "n(mắt xích C6H10O5) = 162/162 = 1 mol. (C6H10O5)n + nH2O → nC6H12O6. n(glucose) = 1 mol. m(glucose) = 1 × 180 = 180 g. (Khối lượng tăng do hấp thụ H2O.) Phương án 162 g là khối lượng tinh bột (quên cộng nước thủy phân); 90 g ứng với 0,5 mol; 360 g ứng với 2 mol. Khối lượng glucose lớn hơn tinh bột vì 162 g mắt xích cộng với 18 g H2O cho 180 g glucose."
  },
  {
    "id": "C12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tinh bột tác dụng với dung dịch I2 tạo ra màu:",
    "options": [
      "Không có màu gì thay đổi",
      "Vàng nhạt",
      "Đỏ nâu (màu của I2 tinh khiết)",
      "Xanh tím đặc trưng (do I2 bị bẫy trong xoắn ốc amylose)"
    ],
    "correctIndex": 3,
    "hint": "Amylose (mạch thẳng) cuộn xoắn bắt giữ phân tử I2 tạo màu xanh tím",
    "explanation": "Amylose trong tinh bột có cấu trúc xoắn ốc. Các phân tử I2 chui vào lòng xoắn ốc tạo phức I2-amylose màu xanh tím đặc trưng. Đây là phản ứng nhận biết tinh bột. Khi đun nóng, xoắn ốc giãn ra, màu xanh biến mất; để nguội thì màu xanh trở lại. Các phương án còn lại sai: dung dịch không có màu đỏ nâu hay vàng nhạt của I2 tự do vì I2 bị giữ trong lòng xoắn, và hiện tượng chắc chắn thay đổi (xanh tím) chứ không phải không đổi màu."
  },
  {
    "id": "C12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "application",
    "difficulty": "medium",
    "question": "Thủy phân 324g tinh bột → glucose → lên men → CO2. Thể tích CO2 thu được (đktc, H=100%) là:",
    "options": [
      "179.2 L",
      "22.4 L",
      "44.8 L",
      "89.6 L"
    ],
    "correctIndex": 3,
    "hint": "n(mắt xích) = 2 mol → 2 mol glucose → 4 mol CO2 (mỗi glucose → 2CO2)",
    "explanation": "n(mắt xích) = 324/162 = 2 mol → n(glucose) = 2 mol. Lên men: C6H12O6 → 2C2H5OH + 2CO2. n(CO2) = 2 × 2 = 4 mol. V(CO2) = 4 × 22.4 = 89.6 L. Phương án 44,8 L ứng với 2 mol CO2 (chỉ lên men 1 mol glucose); 179,2 L ứng với 8 mol; 22,4 L ứng với 1 mol, đều không khớp vì 2 mol glucose cho 4 mol CO2."
  },
  {
    "id": "C12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "application",
    "difficulty": "easy",
    "question": "Một phân tử tinh bột có phân tử khối 8100 (đvC). Hệ số polymer hóa n của phân tử này là:",
    "options": [
      "162",
      "100",
      "50",
      "25"
    ],
    "correctIndex": 2,
    "hint": "n = M(polymer) / M(mắt xích C6H10O5)",
    "explanation": "Mắt xích tinh bột là C6H10O5, M = 162 g/mol. n = 8100/162 = 50. Vậy phân tử tinh bột này chứa 50 mắt xích anhydroglucose (n = 50). Phương án 100 và 25 ứng với M(mắt xích) là 81 và 324 (nhầm khối lượng mol); phương án 162 là chính khối lượng mol mắt xích chứ không phải độ trùng hợp. Công thức: n = M(polymer)/M(mắt xích)."
  },
  {
    "id": "C12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "application",
    "difficulty": "medium",
    "question": "324g tinh bột (H=80%) được thủy phân rồi lên men tạo lactic acid (C3H6O3). Khối lượng lactic acid thu được là:",
    "options": [
      "288 g",
      "180 g",
      "360 g",
      "144 g"
    ],
    "correctIndex": 0,
    "hint": "2 mol mắt xích → 2 mol glucose → 4 mol lactic acid; × H% = × 0.80",
    "explanation": "n(mắt xích) = 2 mol → n(glucose) = 2 mol. C6H12O6 → 2C3H6O3. n(lactic acid lý thuyết) = 4 mol. Hiệu suất 80% → n(thực tế) = 3.2 mol. m = 3.2 × 90 = 288 g. Lên men lactic: 1 glucose → 2 lactic acid. Phương án 360 g ứng với H = 100% (4 mol × 90); 180 g ứng với 2 mol acid (quên hệ số 2); 144 g ứng với 1,6 mol (quên hệ số 2 và còn nhân hiệu suất)."
  },
  {
    "id": "C12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phân biệt tinh bột và cellulose bằng thuốc thử nào dưới đây?",
    "options": [
      "HCl loãng: cellulose thủy phân, tinh bột không",
      "Cu(OH)2: tinh bột tạo phức, cellulose không",
      "Dung dịch I2: tinh bột cho màu xanh tím, cellulose không có phản ứng màu",
      "NaOH loãng: tinh bột tan, cellulose không tan"
    ],
    "correctIndex": 2,
    "hint": "Tinh bột + I2 → xanh tím; cellulose không có phản ứng này",
    "explanation": "Dung dịch I2 là thuốc thử đặc hiệu cho tinh bột: tạo màu xanh tím do I2 bị bẫy trong xoắn amylose. Cellulose không có cấu trúc xoắn (mạch thẳng beta) nên không phản ứng màu với I2. Đây là cách phân biệt đơn giản và đặc hiệu nhất. Phương án NaOH loãng sai vì cả hai không tan trong NaOH loãng; HCl loãng sai vì cả hai đều bị thủy phân khi đun nóng với acid, không có hiện tượng rõ; Cu(OH)2 sai vì cả tinh bột và cellulose không tan Cu(OH)2 ở nhiệt độ thường (cellulose chỉ tan trong nước Schweizer)."
  },
  {
    "id": "C12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "theory",
    "difficulty": "medium",
    "question": "Amylose trong tinh bột có cấu trúc:",
    "options": [
      "Mạch thẳng, liên kết α-1,4-glycosidic",
      "Mạch phân nhánh, liên kết α-1,4 và α-1,6-glycosidic",
      "Vòng, liên kết α-1,2-glycosidic (như saccharose)",
      "Mạch thẳng, liên kết β-1,4-glycosidic (như cellulose)"
    ],
    "correctIndex": 0,
    "hint": "Amylose: mạch thẳng α-1,4; Amylopectin: phân nhánh α-1,4 và α-1,6",
    "explanation": "Tinh bột gồm: Amylose (~20%) – mạch thẳng, các glucose liên kết α-1,4-glycosidic, cuộn xoắn tạo màu xanh với I2. Amylopectin (~80%) – mạch phân nhánh, có thêm liên kết α-1,6-glycosidic tại điểm nhánh (cứ 24-30 đơn vị có 1 nhánh). Mạch phân nhánh có thêm liên kết α-1,6 là amylopectin; mạch thẳng liên kết β-1,4 là cellulose; cấu trúc vòng liên kết α-1,2 là saccharose. Cần nhớ amylose chiếm khoảng 20–30% còn amylopectin chiếm 70–80% khối lượng tinh bột."
  },
  {
    "id": "C12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "application",
    "difficulty": "medium",
    "question": "1620g tinh bột (H=90%) thủy phân rồi lên men thành ethanol. Khối lượng ethanol thu được là:",
    "options": [
      "460 g",
      "184 g",
      "920 g",
      "828 g"
    ],
    "correctIndex": 3,
    "hint": "10 mol mắt xích → 10 mol glucose → 20 mol C2H5OH; × 0.90",
    "explanation": "n(mắt xích) = 1620/162 = 10 mol → n(glucose) = 10 mol. C6H12O6 → 2C2H5OH + 2CO2 → n(C2H5OH) lý thuyết = 20 mol. H=90% → n(thực tế) = 18 mol. m(C2H5OH) = 18 × 46 = 828 g. Phương án 920 g ứng với H = 100% (20 mol × 46); 460 g ứng với 10 mol (quên hệ số 2); 184 g ứng với 4 mol. Hiệu suất nhân vào lượng ethanol lí thuyết: 20 × 0,9 = 18 mol."
  },
  {
    "id": "C12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tinh bột là polymer của:",
    "options": [
      "D-galactose",
      "α-D-glucose (liên kết glycosidic α)",
      "α-D-fructose",
      "β-D-glucose (liên kết glycosidic β)"
    ],
    "correctIndex": 1,
    "hint": "Tinh bột = poly(α-D-glucose), có thể tiêu hóa được; cellulose = poly(β-D-glucose), không tiêu hóa",
    "explanation": "Tinh bột là polymer của α-D-glucose với liên kết α-glycosidic (α-1,4 và α-1,6). Vì là liên kết α, amylase trong nước bọt và tuyến tụy có thể cắt được → tinh bột tiêu hóa được. Cellulose là poly(β-D-glucose) → người không tiêu hóa được. Phương án β-D-glucose là của cellulose; D-galactose là thành phần của lactose; fructose không tạo thành tinh bột. Mẹo: tinh bột là liên kết α (tiêu hóa được), cellulose là liên kết β (người không tiêu hóa được)."
  },
  {
    "id": "C12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tinh bột - Polysaccharide",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ 1 tấn gạo chứa 80% tinh bột, lên men (H=75%) thu được ethanol. Khối lượng ethanol là:",
    "options": [
      "255.6 kg",
      "460 kg",
      "340.7 kg",
      "184 kg"
    ],
    "correctIndex": 2,
    "hint": "m(tinh bột) = 800 kg = 800000g → n(mắt xích) → n(C2H5OH) × H% → m",
    "explanation": "m(tinh bột) = 1000×0.80 = 800 kg = 800000 g. n(mắt xích) = 800000/162 = 4938 mol. n(C2H5OH lý thuyết) = 2×4938 = 9877 mol. H=75% → n = 7408 mol. m(C2H5OH) = 7408×46 = 340768 g ≈ 340.7 kg. Kết quả hợp lí vì ở H = 100% sẽ thu khoảng 454,3 kg ethanol; nhân với 0,75 được 340,7 kg. Các phương án 460, 255,6 và 184 kg lệch so với số liệu này nên không đúng."
  },
  {
    "id": "C12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo cellulose",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cấu tạo của cellulose (xenlulozơ) được mô tả đúng là:",
    "options": [
      "Polymer mạch thẳng, gồm các mắt xích β-glucose nối với nhau bằng liên kết β-1,4-glycoside",
      "Disaccharide gồm một gốc glucose và một gốc fructose nối bằng liên kết 1,2-glycoside",
      "Polymer mạch phân nhánh, gồm các mắt xích α-glucose nối bằng liên kết α-1,4 và α-1,6-glycoside",
      "Polymer mạch thẳng xoắn, gồm các mắt xích α-glucose nối bằng liên kết α-1,4-glycoside"
    ],
    "correctIndex": 0,
    "hint": "Nhớ kiểu liên kết (α hay β) và dạng mạch (thẳng hay nhánh) của cellulose để phân biệt với tinh bột.",
    "explanation": "Cellulose có công thức (C6H10O5)n, là polymer mạch thẳng, không phân nhánh của β-D-glucose; các mắt xích nối với nhau bằng liên kết β-1,4-glycoside, các mạch song song liên kết với nhau bằng liên kết hydrogen nên sợi cellulose rất bền. Polymer phân nhánh α-1,4 và α-1,6 là amylopectin, polymer mạch xoắn α-1,4 là amylose, disaccharide glucose-fructose là saccharose. Mẹo nhớ: cellulose = β-1,4 thẳng; amylose = α-1,4 xoắn; amylopectin = α-1,4 và α-1,6 phân nhánh."
  },
  {
    "id": "C12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng nitro hóa cellulose",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính lượng HNO3 theo hiệu suất",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất vật lí của cellulose",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng acetyl hóa cellulose",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tiêu hóa cellulose",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao con người không tiêu hóa được cellulose trong rau xanh, trong khi trâu bò tiêu hóa được cỏ?",
    "options": [
      "Cơ thể người không có enzyme cellulase để cắt liên kết β-1,4-glycoside, còn dạ cỏ trâu bò có vi sinh vật tiết cellulase",
      "Amylase của người cắt được cellulose nhưng rất chậm so với ở trâu bò",
      "Cellulose không chứa đơn vị glucose nên không thể thủy phân",
      "Cellulose tan trong nước nên bị đào thải nguyên vẹn ra ngoài"
    ],
    "correctIndex": 0,
    "hint": "Liên quan tới kiểu liên kết glycoside β và enzyme đặc hiệu có hay không.",
    "explanation": "Cellulose là polymer của β-glucose nối bằng liên kết β-1,4-glycoside. Enzyme amylase của người chỉ cắt được liên kết α-glycoside của tinh bột, còn người không tiết cellulase nên cellulose đi qua ống tiêu hóa gần như nguyên vẹn (đóng vai trò chất xơ, kích thích nhu động ruột). Ở trâu bò, vi sinh vật cộng sinh trong dạ cỏ tiết cellulase, thủy phân cellulose thành glucose. Ý \"cellulose tan trong nước\" sai vì cellulose không tan trong nước; ý \"cellulose không chứa glucose\" sai vì thủy phân cellulose cho glucose."
  },
  {
    "id": "C12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Độ trùng hợp của cellulose",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sản xuất ethanol từ cellulose",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ 1620 kg mùn cưa chứa 50% cellulose về khối lượng, thủy phân với hiệu suất 80% thành glucose, sau đó lên men glucose với hiệu suất 75% thành ethanol. Khối lượng ethanol thu được là:",
    "options": [
      "276 kg",
      "230 kg",
      "345 kg",
      "368 kg"
    ],
    "correctIndex": 0,
    "hint": "Sơ đồ: (C6H10O5)n → n C6H12O6 → 2n C2H5OH. Nhân lần lượt hai hiệu suất ở đúng bước tương ứng.",
    "explanation": "m(cellulose) = 1620 × 0,5 = 810 kg, n(mắt xích) = 810/162 = 5 kmol. Thủy phân: (C6H10O5)n + nH2O → nC6H12O6, n(glucose) = 5 × 0,8 = 4 kmol. Lên men: C6H12O6 → 2C2H5OH + 2CO2, n(C2H5OH) = 2 × 4 × 0,75 = 6 kmol. m(C2H5OH) = 6 × 46 = 276 kg. Sai lầm hay gặp: 368 kg là bỏ hiệu suất lên men (2×4×46); 345 kg là bỏ hiệu suất thủy phân (2×5×0,75×46); 230 kg ứng với 5 kmol (vừa bỏ cả hai hiệu suất, vừa quên hệ số 2 của ethanol)."
  },
  {
    "id": "C12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hỗn hợp xenlulozơ nitrat",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tơ bán tổng hợp từ cellulose",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Khái niệm amino acid",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Glycine tác dụng với HCl",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Alanine tác dụng với NaOH",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định amino acid bằng bảo toàn khối lượng",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tính acid-base của amino acid",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ion lưỡng cực",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hỗn hợp amino acid tác dụng với HCl",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định amino acid từ độ tăng khối lượng",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt cháy amino acid",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Danh pháp amino acid",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Liên kết peptide",
    "category": "theory",
    "difficulty": "easy",
    "question": "Liên kết peptide là liên kết -CO-NH- được tạo thành giữa:",
    "options": [
      "Nhóm -COOH của một α-amino acid và nhóm -NH2 của α-amino acid kia, đồng thời tách ra một phân tử H2O",
      "Hai nhóm -COOH của hai amino acid",
      "Hai nhóm -NH2 của hai amino acid",
      "Nhóm -OH của alcohol và nhóm -COOH của amino acid"
    ],
    "correctIndex": 0,
    "hint": "Phản ứng ngưng tụ giữa hai amino acid có tách nước.",
    "explanation": "Liên kết peptide -CO-NH- hình thành khi nhóm -COOH của amino acid này kết hợp với nhóm -NH2 của amino acid kia và tách ra 1 phân tử H2O (phản ứng trùng ngưng). Ví dụ H2N-CH2-COOH + H2N-CH(CH3)-COOH → H2N-CH2-CO-NH-CH(CH3)-COOH + H2O (Gly-Ala). Nhóm -OH của alcohol với nhóm -COOH tạo liên kết ester, không phải liên kết peptide."
  },
  {
    "id": "C12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Số liên kết peptide",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đồng phân peptide",
    "category": "theory",
    "difficulty": "medium",
    "question": "Từ glycine (Gly) và alanine (Ala) có thể tạo ra tối đa bao nhiêu đipeptide khác nhau (đipeptide có thể chứa hai gốc giống nhau hoặc khác nhau, chỉ dùng Gly và Ala)?",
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
    "id": "C12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân đipeptide trong kiềm",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng màu biuret",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân tripeptide trong acid",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất của protein",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phân tử khối của protein",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phân loại protein",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân tetrapeptide",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân chất béo trong kiềm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thủy phân hoàn toàn chất béo trong dung dịch NaOH đun nóng, sản phẩm thu được là:",
    "options": [
      "Glycerol và muối sodium của các acid béo (xà phòng)",
      "Ethylene glycol và các acid béo",
      "Ethanol và muối sodium của các acid béo",
      "Glycerol và các acid béo"
    ],
    "correctIndex": 0,
    "hint": "Chất béo là triester của glycerol với acid béo; thủy phân trong kiềm gọi là xà phòng hóa.",
    "explanation": "Chất béo là triester của glycerol với acid béo mạch dài. Khi đun nóng với dung dịch NaOH (phản ứng xà phòng hóa, một chiều): (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3. Sản phẩm là glycerol và muối sodium của acid béo (thành phần chính của xà phòng). Ethylene glycol sai vì alcohol tạo từ chất béo là glycerol chứ không phải ethylene glycol; glycerol và acid béo là sản phẩm thủy phân trong môi trường acid (phản ứng thuận nghịch); ethanol sai vì không phải alcohol của chất béo."
  },
  {
    "id": "C12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng thủy phân của carbohydrate",
    "category": "exam",
    "difficulty": "easy",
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
    "id": "C12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ester có phản ứng tráng bạc",
    "category": "exam",
    "difficulty": "easy",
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
    "id": "C12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định CTPT ester từ phản ứng đốt cháy",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân ester với NaOH dư",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lên men glucose và hấp thụ CO2",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đếm đồng phân tripeptide",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Chỉ số acid của chất béo",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân hỗn hợp disaccharide rồi tráng bạc",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt cháy hỗn hợp carbohydrate",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Bậc của amine",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đồng phân amine C3H9N",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "So sánh tính base của amine",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Ethylamine tác dụng với HCl",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định amine từ khối lượng muối",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định amine từ tỉ lệ CO2 và H2O",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phản ứng của amine với dung dịch muối",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định hỗn hợp hai amine kế tiếp",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định amine từ lượng O2 phản ứng",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy hỗn hợp hai amine",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Aniline phản ứng với nước bromine",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng 2,4,6-tribromoaniline",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Lượng nước bromine cần dùng",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất của aniline",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tách aniline khỏi benzene",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Aniline tác dụng với HCl",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tính base yếu của aniline",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hỗn hợp aniline và phenol với nước bromine",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy aniline",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế aniline từ benzene",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại polymer theo nguồn gốc",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Điều kiện của monomer trùng hợp",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hệ số trùng hợp (độ polymer hóa)",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phản ứng trùng ngưng",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trùng hợp acrylonitrile có hiệu suất",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Polymer thiên nhiên",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trùng hợp mở vòng caprolactam",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế nylon-6,6",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Clo hóa PVC tạo tơ clorin",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Nhựa nhiệt dẻo và nhiệt rắn",
    "category": "advanced",
    "difficulty": "medium",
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
    "id": "C12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Monomer của polyethylene",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Trùng hợp ethylene có hiệu suất",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Độ trùng hợp của polyethylene",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mắt xích polypropylene",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức một mắt xích của polypropylene (PP) là:",
    "options": [
      "-CH2-CH(CH3)-",
      "-CH2-CH2-",
      "-CH2-CH(C6H5)-",
      "-CH2-CHCl-"
    ],
    "correctIndex": 0,
    "hint": "PP được trùng hợp từ propylene CH2=CH-CH3: mở liên kết đôi C=C.",
    "explanation": "Propylene CH2=CH-CH3 trùng hợp: nCH2=CH-CH3 → (-CH2-CH(CH3)-)n. Mắt xích là -CH2-CH(CH3)-, M = 42. -CH2-CH2- là mắt xích PE, -CH2-CHCl- là mắt xích PVC, -CH2-CH(C6H5)- là mắt xích polystyrene. Trong phản ứng trùng hợp, mắt xích có thành phần giống hệt monomer (chỉ mất liên kết π)."
  },
  {
    "id": "C12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế PP từ propane qua nhiều giai đoạn",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "LDPE và HDPE",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy polypropylene",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hỗn hợp alkene cộng Br2",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế PE từ ethanol",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Ứng dụng của PE và PP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các hộp nhựa dùng hâm nóng thức ăn trong lò vi sóng thường được làm từ PP (polypropylene) hơn là PE vì:",
    "options": [
      "PP không chứa carbon",
      "PP là chất dẻo nhiệt rắn nên không bị biến dạng",
      "PP có nhiệt độ nóng chảy cao hơn (khoảng 160–170 °C) nên chịu nhiệt tốt hơn PE",
      "PP tan trong nước nóng còn PE thì không"
    ],
    "correctIndex": 2,
    "hint": "Xét độ chịu nhiệt (nhiệt độ nóng chảy) của hai loại polymer.",
    "explanation": "Mạch PP có các nhóm -CH3 làm tăng độ cứng và nhiệt độ nóng chảy (khoảng 160–170 °C), cao hơn PE (khoảng 105–135 °C), do đó chịu nhiệt tốt hơn nên được dùng làm hộp đựng thực phẩm dùng lò vi sóng, bình sữa, đồ gia dụng, sợi dệt. PE (đặc biệt LDPE) mềm, dai, dùng làm màng bọc, túi, chai. Cả hai đều là chất dẻo nhiệt dẻo, đều cấu tạo từ carbon, hydrogen và không tan trong nước."
  },
  {
    "id": "C12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Monomer của PVC",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Trùng hợp vinyl chloride có hiệu suất",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế PVC từ acetylene",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế PVC từ khí thiên nhiên",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Monomer của polystyrene",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Số mắt xích polystyrene",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Styrene dư sau phản ứng trùng hợp",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất và ứng dụng của PVC",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy PVC tạo AgCl",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy hỗn hợp PVC và PE",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhận biết aniline",
    "category": "exam",
    "difficulty": "easy",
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
    "id": "C12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại tơ",
    "category": "exam",
    "difficulty": "easy",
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
    "id": "C12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đồng phân amine bậc một",
    "category": "exam",
    "difficulty": "easy",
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
    "id": "C12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Amino acid tác dụng với NaOH dư",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định amine theo phần trăm nitrogen",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy phân tripeptide trong kiềm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số mol NaOH tối đa phản ứng với 0,1 mol tripeptide Gly-Ala-Gly (mạch hở) là:",
    "options": [
      "0,1 mol",
      "0,4 mol",
      "0,3 mol",
      "0,2 mol"
    ],
    "correctIndex": 2,
    "hint": "NaOH phản ứng với mỗi liên kết peptide (thủy phân) và với nhóm -COOH tự do ở đầu C.",
    "explanation": "Tripeptide Gly-Ala-Gly có 2 liên kết peptide và 1 nhóm -COOH tự do ở đầu C (cùng 1 nhóm -NH2 ở đầu N không phản ứng với NaOH). PTHH: Gly-Ala-Gly + 3NaOH → 2H2N-CH2-COONa + H2N-CH(CH3)-COONa + H2O. Vậy n(NaOH) = 3 × 0,1 = 0,3 mol. Tổng quát: 1 mol peptide mạch hở gồm n gốc α-amino acid (mỗi gốc chỉ có 1 nhóm -COOH) cần n mol NaOH. Phương án 0,2 mol chỉ tính 2 liên kết peptide, bỏ sót nhóm -COOH tự do."
  },
  {
    "id": "C12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Số mắt xích của tơ capron",
    "category": "exam",
    "difficulty": "medium",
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
    "id": "C12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Hỗn hợp amine và amino acid tác dụng với HCl",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Amino acid trong dung dịch HCl rồi NaOH",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất tổng hợp các hợp chất hữu cơ chứa nitrogen và ester",
    "category": "exam",
    "difficulty": "hard",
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
    "id": "C12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su thiên nhiên và isoprene",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su buna",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Lưu hóa cao su",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất cao su thiên nhiên",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Thành phần cao su buna-S",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su buna-N",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế cao su buna từ butane",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Mục đích lưu hóa cao su",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su isoprene cộng HCl",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su buna cộng Br2",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm vật liệu composite",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thành phần của composite",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Ví dụ về composite",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Ưu điểm của composite sợi thủy tinh",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng của composite",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thành phần thủy tinh làm sợi cốt",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại composite theo dạng cốt",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy composite nền polypropylene",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một composite gồm 70% khối lượng nền polypropylene (mắt xích C3H6) và 30% khối lượng sợi thủy tinh (không cháy). Đốt cháy hoàn toàn 6 g composite này bằng O2 dư, thể tích CO2 thu được ở đktc là:",
    "options": [
      "9,6 L",
      "2,24 L",
      "6,72 L",
      "4,48 L"
    ],
    "correctIndex": 2,
    "hint": "Chỉ nền PP cháy: tính khối lượng PP, số mol mắt xích, rồi số mol CO2 (mỗi mắt xích C3H6 cho 3CO2).",
    "explanation": "Khối lượng PP = 6 × 70% = 4,2 g. Số mol mắt xích C3H6 = 4,2/42 = 0,1 mol. Đốt cháy: C3H6 + 4,5O2 → 3CO2 + 3H2O, nên n(CO2) = 3 × 0,1 = 0,3 mol. V(CO2) = 0,3 × 22,4 = 6,72 L. Sợi thủy tinh (SiO2, silicate) không cháy nên không tạo CO2. Phương án 2,24 L ứng với 0,1 mol (quên hệ số 3); 4,48 L ứng với 0,2 mol; 9,6 L là kết quả khi tính theo cả 6 g PP (0,43 mol CO2), sai vì còn 30% sợi thủy tinh không cháy."
  },
  {
    "id": "C12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế Kevlar làm cốt composite",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Sợi carbon từ polyacrylonitrile",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ đồ chuyển hóa tinh bột",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế vinyl acetate",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vinyl acetate (CH3COOCH=CH2) có thể được điều chế bằng phản ứng cộng giữa acetic acid với chất nào sau đây (xúc tác thích hợp)?",
    "options": [
      "Ethanol (C2H5OH)",
      "Ethane (CH3-CH3)",
      "Acetylene (CH≡CH)",
      "Vinyl alcohol (CH2=CHOH)"
    ],
    "correctIndex": 2,
    "hint": "Vinyl alcohol không bền nên không tồn tại tự do; hãy tìm hydrocarbon cộng acid vào liên kết ba.",
    "explanation": "Vinyl acetate điều chế bằng cộng acetic acid vào acetylene: CH≡CH + CH3COOH → CH3COOCH=CH2 (xúc tác Zn(CH3COO)2, 170–200 °C). Vinyl alcohol không bền, chuyển ngay thành acetaldehyde nên không dùng làm chất đầu; ethanol với CH3COOH cho ethyl acetate (CH3COOC2H5), không phải vinyl acetate; ethane là hydrocarbon no, không có liên kết bội nên không cộng được acid để tạo vinyl acetate. Vì vậy chọn acetylene (liên kết ba C≡C cộng nhóm -OOCCH3 và H)."
  },
  {
    "id": "C12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Sản xuất bơ nhân tạo",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Hiệu suất phản ứng este hóa trong tổng hợp",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế acetic acid từ tinh bột",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định ester từ sản phẩm thủy phân",
    "category": "advanced",
    "difficulty": "medium",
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
    "id": "C12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đồng phân của C2H7NO2",
    "category": "advanced",
    "difficulty": "medium",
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
    "id": "C12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Hỗn hợp muối amoni tác dụng với NaOH",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy phân ester của phenol",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế cao su buna từ ethanol (Lebedev)",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy hoạt động hóa học của kim loại",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Kim loại tác dụng với dung dịch acid",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính oxi hóa của ion kim loại",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Biến thiên khối lượng thanh kim loại (Zn và Cu²⁺)",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Biến thiên khối lượng thanh sắt trong dung dịch CuSO4",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hỗn hợp Zn và Cu tác dụng với HCl",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cu đẩy Ag khỏi muối",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Mg tác dụng với hỗn hợp hai muối",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Fe tác dụng với dung dịch AgNO3 dư",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hỗn hợp Zn, Fe tác dụng với CuSO4",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Quá trình ở các điện cực trong pin Galvani",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động chuẩn của pin Zn–Cu",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động chuẩn của pin Cu–Ag",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của cầu muối",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định thế điện cực chuẩn chưa biết",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Biến đổi khối lượng điện cực trong pin Zn–Cu",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chiều dòng electron trong pin",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khối lượng thanh Zn sau khi pin hoạt động",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Nồng độ ion trong pin sau khi hoạt động",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh suất điện động các pin",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch CuSO4",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch NaCl có màng ngăn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điện phân dung dịch NaCl bão hòa có màng ngăn (điện cực trơ), sản phẩm thu được là:",
    "options": [
      "NaOH, H2 (catode) và Cl2 (anode)",
      "Na (catode) và Cl2 (anode)",
      "NaClO và H2",
      "NaOH và O2"
    ],
    "correctIndex": 0,
    "hint": "Ion Na⁺ không bị khử trong dung dịch nước; nước bị khử ở catode. Cl⁻ bị oxi hóa ở anode.",
    "explanation": "Catode: 2H2O + 2e → H2 + 2OH⁻ (Na⁺ không bị khử trong dung dịch). Anode: 2Cl⁻ → Cl2 + 2e. Phản ứng chung: 2NaCl + 2H2O → 2NaOH + H2 + Cl2 (có màng ngăn). Vậy thu được NaOH, H2 và Cl2. Kết quả Na (catode) sai vì Na không điều chế được bằng điện phân dung dịch; NaClO và H2 là sản phẩm khi không có màng ngăn; NaOH và O2 sai vì Cl⁻ nồng độ cao bị oxi hóa trước nước."
  },
  {
    "id": "C12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch NaCl không màng ngăn",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Thể tích khí khi điện phân dung dịch CuSO4",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "pH sau điện phân dung dịch NaCl có màng ngăn",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch AgNO3",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Thứ tự điện phân ở catode",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân hỗn hợp CuSO4 và NaCl",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân CuSO4 rồi cho Fe vào dung dịch sau điện phân",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân và pH của dung dịch",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điều chế kim loại kiềm",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của cryolite trong sản xuất nhôm",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân nóng chảy NaCl",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Sản xuất Al theo hiệu suất",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định kim loại từ điện phân nóng chảy",
    "category": "advanced",
    "difficulty": "medium",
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
    "id": "C12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Kim loại điều chế bằng điện phân nóng chảy",
    "category": "theory",
    "difficulty": "medium",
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
    "id": "C12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Lượng carbon anode bị tiêu hao",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân nóng chảy hỗn hợp muối",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân nóng chảy NaOH",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Quặng boxit và hiệu suất điện phân",
    "category": "application",
    "difficulty": "hard",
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
    "id": "C12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức định luật Faraday",
    "category": "theory",
    "difficulty": "easy",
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
    "id": "C12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khối lượng Cu theo định luật Faraday",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Số mol electron trao đổi",
    "category": "application",
    "difficulty": "easy",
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
    "id": "C12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Thời gian điện phân điều chế nhôm",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Thể tích khí khi điện phân NaCl",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hiệu suất điện phân",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai bình điện phân mắc nối tiếp",
    "category": "application",
    "difficulty": "medium",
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
    "id": "C12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạ đồng bằng điện phân",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Độ giảm khối lượng dung dịch khi điện phân",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân hỗn hợp theo định luật Faraday",
    "category": "advanced",
    "difficulty": "hard",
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
    "id": "C12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Điều kiện ăn mòn điện hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện cần và đủ để xảy ra ăn mòn điện hóa là:",
    "options": [
      "Hai điện cực khác bản chất (hai kim loại khác nhau hoặc kim loại với phi kim) tiếp xúc trực tiếp hoặc qua dây dẫn và cùng nhúng trong dung dịch chất điện li",
      "Kim loại tiếp xúc với khí Cl2 khô ở nhiệt độ cao",
      "Một kim loại tinh khiết đặt trong không khí khô",
      "Hai kim loại giống nhau nhúng trong nước cất"
    ],
    "correctIndex": 0,
    "hint": "Ăn mòn điện hóa là quá trình hình thành pin điện hóa: cần hai điện cực, nối với nhau và có dung dịch điện li.",
    "explanation": "Ăn mòn điện hóa xảy ra khi đồng thời có ba điều kiện: (1) có các cặp điện cực khác bản chất (kim loại - kim loại hoặc kim loại - phi kim như C trong gang, thép); (2) các điện cực tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn; (3) cùng tiếp xúc với dung dịch chất điện li (nước mưa, nước biển, không khí ẩm). Nếu thiếu một trong ba điều kiện thì không có ăn mòn điện hóa. Các phương án còn lại thiếu ít nhất một điều kiện."
  },
  {
    "id": "C12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Ăn mòn điện hóa của gang, thép",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi một vật bằng gang (hợp kim Fe–C) bị ăn mòn điện hóa trong không khí ẩm, quá trình xảy ra ở cực âm (anode) là:",
    "options": [
      "2H⁺ + 2e → H2 hoặc O2 + 2H2O + 4e → 4OH⁻",
      "Fe → Fe²⁺ + 2e",
      "Fe²⁺ + 2e → Fe",
      "C → C⁴⁺ + 4e"
    ],
    "correctIndex": 1,
    "hint": "Fe là kim loại hoạt động hơn nên là cực âm, bị oxi hóa; C là cực dương (nơi O2 hoặc H⁺ bị khử).",
    "explanation": "Trong pin ăn mòn gang, thép, Fe là kim loại hoạt động hơn nên đóng vai trò anode (cực âm), bị oxi hóa: Fe → Fe²⁺ + 2e. Carbon (graphite, hoặc Fe3C) là cathode (cực dương), nơi O2 (môi trường trung tính, kiềm yếu: O2 + 2H2O + 4e → 4OH⁻) hoặc H⁺ (môi trường acid: 2H⁺ + 2e → H2) bị khử. Sau đó Fe²⁺ + OH⁻ tạo Fe(OH)2, tiếp tục bị oxi hóa thành Fe(OH)3 rồi gỉ sắt Fe2O3·nH2O."
  },
  {
    "id": "C12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Cặp kim loại và sự ăn mòn của Fe",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho các cặp kim loại tiếp xúc nhau cùng nhúng trong dung dịch HCl loãng. Cặp nào trong đó Fe bị ăn mòn điện hóa (Fe là cực âm)?",
    "options": [
      "Fe–Zn",
      "Fe–Al",
      "Fe–Cu",
      "Fe–Mg"
    ],
    "correctIndex": 2,
    "hint": "Kim loại có tính khử mạnh hơn (thế điện cực thấp hơn) là cực âm và bị ăn mòn.",
    "explanation": "Trong cặp tiếp xúc, kim loại hoạt động hơn (thế điện cực chuẩn thấp hơn) là cực âm bị ăn mòn, kim loại kém hoạt động hơn là cực dương được bảo vệ. Với Fe–Cu: E°(Fe²⁺/Fe) = -0,44 V < E°(Cu²⁺/Cu) = +0,34 V nên Fe là cực âm, bị ăn mòn. Với các cặp Fe–Zn, Fe–Mg, Fe–Al thì Zn, Mg, Al (thế thấp hơn Fe) mới bị ăn mòn, còn Fe được bảo vệ."
  },
  {
    "id": "C12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bảo vệ điện hóa (anode hi sinh)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Để bảo vệ vỏ tàu biển bằng thép khỏi bị ăn mòn, người ta gắn vào phần vỏ tàu ngâm trong nước biển các khối kim loại nào?",
    "options": [
      "Sn",
      "Ag",
      "Cu",
      "Zn"
    ],
    "correctIndex": 3,
    "hint": "Kim loại gắn vào phải hoạt động hơn Fe để làm cực âm (bị ăn mòn thay cho thép).",
    "explanation": "Phương pháp bảo vệ điện hóa: gắn vào thép (Fe) một kim loại hoạt động hơn, ví dụ Zn (E° = -0,76 V < E°(Fe²⁺/Fe) = -0,44 V). Khi hình thành pin ăn mòn trong nước biển (chất điện li), Zn là cực âm bị ăn mòn (anode hi sinh) còn thép là cực dương được bảo vệ. Cu, Sn, Ag kém hoạt động hơn Fe nên nếu gắn vào thì chính Fe bị ăn mòn nhanh hơn."
  },
  {
    "id": "C12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh sắt tây và tôn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một vật bằng sắt tráng thiếc (sắt tây) và một vật bằng sắt tráng kẽm (tôn) đều bị xây xát sâu tới lớp sắt, để ngoài không khí ẩm. Kim loại nào bị ăn mòn trước ở mỗi vật?",
    "options": [
      "Cả hai vật: Fe bị ăn mòn",
      "Sắt tây: Sn bị ăn mòn; tôn: Fe bị ăn mòn",
      "Cả hai vật: lớp tráng bị ăn mòn",
      "Sắt tây: Fe bị ăn mòn; tôn: Zn bị ăn mòn"
    ],
    "correctIndex": 3,
    "hint": "So sánh thế điện cực: Sn (-0,14 V), Fe (-0,44 V), Zn (-0,76 V); kim loại có thế thấp hơn bị ăn mòn.",
    "explanation": "Khi lớp bảo vệ bị xước, hình thành pin ăn mòn giữa Fe và kim loại tráng. Sắt tây: Fe (-0,44 V) hoạt động hơn Sn (-0,14 V) nên Fe là cực âm, bị ăn mòn nhanh. Tôn: Zn (-0,76 V) hoạt động hơn Fe nên Zn là cực âm, bị ăn mòn, còn Fe được bảo vệ. Vì vậy tôn bền hơn sắt tây khi bị xây xát (bảo vệ điện hóa), còn sắt tây chỉ bảo vệ bằng cách ngăn cách khi lớp thiếc còn nguyên vẹn."
  },
  {
    "id": "C12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Ảnh hưởng của CuSO4 tới tốc độ Zn tan trong acid",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thả một viên Zn vào dung dịch H2SO4 loãng, thêm vài giọt dung dịch CuSO4 thì khí H2 thoát ra nhanh hơn. Nguyên nhân là:",
    "options": [
      "Zn đẩy Cu bám lên bề mặt Zn, tạo pin điện hóa Zn–Cu nên Zn bị ăn mòn điện hóa nhanh hơn",
      "Cu²⁺ là chất xúc tác hòa tan Zn",
      "CuSO4 làm tăng nhiệt độ dung dịch",
      "Cu²⁺ làm tăng nồng độ H⁺"
    ],
    "correctIndex": 0,
    "hint": "Zn + Cu²⁺ → Zn²⁺ + Cu; Cu bám trên Zn tạo điều kiện của một pin điện hóa.",
    "explanation": "Zn + CuSO4 → ZnSO4 + Cu: kim loại Cu sinh ra bám trên bề mặt Zn. Khi đó Zn và Cu tiếp xúc trong dung dịch H2SO4 (chất điện li) tạo thành pin điện hóa Zn–Cu: Zn là cực âm bị oxi hóa nhanh (Zn → Zn²⁺ + 2e), electron chạy sang Cu là cực dương, nơi H⁺ nhận electron thoát ra H2: 2H⁺ + 2e → H2. Do đó cả quá trình tan Zn và thoát H2 đều nhanh hơn so với ăn mòn hóa học thuần túy."
  },
  {
    "id": "C12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Fe ăn mòn trong acid, tính thể tích H2",
    "category": "application",
    "difficulty": "medium",
    "question": "Một thanh Fe nặng 11,2 g tiếp xúc với dây Cu, cả hai cùng nhúng trong dung dịch HCl dư. Khi Fe tan hết thì thể tích khí H2 thoát ra (đktc) là:",
    "options": [
      "4,48 L",
      "6,72 L",
      "2,24 L",
      "8,96 L"
    ],
    "correctIndex": 0,
    "hint": "Fe + 2HCl → FeCl2 + H2 (Fe lên Fe²⁺); số mol H2 bằng số mol Fe.",
    "explanation": "Fe và Cu tạo pin điện hóa: Fe là cực âm (Fe → Fe²⁺ + 2e), H2 thoát ra ở cực dương Cu (2H⁺ + 2e → H2). Phản ứng tổng vẫn là Fe + 2HCl → FeCl2 + H2. n(Fe) = 11,2/56 = 0,2 mol nên n(H2) = 0,2 mol, V = 0,2 × 22,4 = 4,48 L. Phương án 2,24 L ứng với 0,1 mol; 6,72 L ứng với 0,3 mol (coi Fe lên Fe³⁺ và sinh 1,5 H2); 8,96 L ứng với 0,4 mol."
  },
  {
    "id": "C12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lượng O2 làm sắt gỉ",
    "category": "application",
    "difficulty": "hard",
    "question": "Sắt bị gỉ theo phản ứng: 4Fe + 3O2 + 2nH2O → 2Fe2O3·nH2O. Để làm gỉ hoàn toàn 5,6 g Fe, thể tích O2 (đktc) đã tham gia là:",
    "options": [
      "2,24 L",
      "1,12 L",
      "3,36 L",
      "1,68 L"
    ],
    "correctIndex": 3,
    "hint": "4 mol Fe phản ứng với 3 mol O2; n(Fe) = 0,1 mol.",
    "explanation": "n(Fe) = 5,6/56 = 0,1 mol. Theo phương trình 4Fe + 3O2 + 2nH2O → 2Fe2O3·nH2O, n(O2) = 3/4 × n(Fe) = 0,075 mol. V(O2) = 0,075 × 22,4 = 1,68 L. Kiểm tra bằng electron: Fe → Fe³⁺ nhường 0,3 mol e; O2 nhận 4e nên n(O2) = 0,3/4 = 0,075 mol. Phương án 2,24 L là coi tỉ lệ 1 : 1; 1,12 L ứng với 0,05 mol; 3,36 L ứng với 0,15 mol."
  },
  {
    "id": "C12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Đếm trường hợp ăn mòn điện hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhúng thanh Fe nguyên chất lần lượt vào các dung dịch: (1) FeCl3, (2) CuSO4, (3) HCl loãng, (4) AgNO3, (5) HCl loãng có thêm vài giọt CuSO4, (6) ZnCl2. Số trường hợp xảy ra ăn mòn điện hóa là:",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Ăn mòn điện hóa cần hai điện cực khác bản chất cùng tiếp xúc dung dịch điện li: xét xem có kim loại thứ hai (Cu, Ag) sinh ra bám vào Fe không.",
    "explanation": "Ăn mòn điện hóa xảy ra khi có hai điện cực khác bản chất. Trường hợp (2): Fe + Cu²⁺ → Fe²⁺ + Cu, Cu bám vào Fe tạo cặp Fe–Cu trong dung dịch điện li nên có ăn mòn điện hóa. (4): Fe + 2Ag⁺ → Fe²⁺ + 2Ag, Ag bám vào Fe nên có ăn mòn điện hóa. (5): Fe đẩy Cu từ vài giọt CuSO4, tạo cặp Fe–Cu nên cũng có. (1) FeCl3: Fe + 2Fe³⁺ → 3Fe²⁺, chỉ ăn mòn hóa học; (3) Fe nguyên chất tan trong HCl là ăn mòn hóa học; (6) Fe không phản ứng với ZnCl2. Vậy có 3 trường hợp."
  },
  {
    "id": "C12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng ăn mòn và khối lượng sắt bị mất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật bằng sắt bị ăn mòn điện hóa với dòng ăn mòn trung bình 0,01 A chạy liên tục trong 24 giờ (Fe → Fe²⁺ + 2e). Khối lượng sắt bị ăn mòn khoảng (Fe = 56, F = 96 500):",
    "options": [
      "2,50 g",
      "0,25 g",
      "0,50 g",
      "0,125 g"
    ],
    "correctIndex": 1,
    "hint": "Q = I·t (đổi 24 giờ ra giây); n(e) = Q/F; n(Fe) = n(e)/2.",
    "explanation": "t = 24 × 3600 = 86 400 s. Q = I·t = 0,01 × 86 400 = 864 C. n(e) = 864/96 500 ≈ 8,95.10⁻³ mol. Fe → Fe²⁺ + 2e nên n(Fe) = 4,48.10⁻³ mol, m(Fe) = 4,48.10⁻³ × 56 ≈ 0,25 g. Phương án 0,50 g ứng với coi Fe nhường 1e; 0,125 g ứng với coi Fe nhường 4e; 2,50 g sai bậc 10. Ví dụ này cho thấy dòng ăn mòn rất nhỏ nhưng kéo dài vẫn làm hao mòn đáng kể."
  },
  {
    "id": "C12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm ăn mòn hóa học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ăn mòn hóa học là quá trình:",
    "options": [
      "Kim loại bị khử thành ion dương",
      "Kim loại bị oxi hóa tạo dòng điện trong pin điện hóa",
      "Kim loại tan trong nước nhờ lực hút tĩnh điện",
      "Kim loại phản ứng trực tiếp với chất oxi hóa trong môi trường, electron chuyển trực tiếp, không phát sinh dòng điện"
    ],
    "correctIndex": 3,
    "hint": "Điểm khác biệt chính với ăn mòn điện hóa: không có dòng điện sinh ra.",
    "explanation": "Ăn mòn hóa học là sự phá hủy kim loại do kim loại phản ứng trực tiếp với các chất oxi hóa trong môi trường (O2, Cl2, SO2, H2O ở nhiệt độ cao...). Electron của kim loại chuyển trực tiếp cho chất oxi hóa, không phát sinh dòng điện. Ví dụ: 2Fe + 3Cl2 → 2FeCl3 (t°); 3Fe + 2O2 → Fe3O4 (t°). Ý \"kim loại bị oxi hóa tạo dòng điện trong pin điện hóa\" mô tả ăn mòn điện hóa; kim loại bị ăn mòn là bị oxi hóa chứ không bị khử."
  },
  {
    "id": "C12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết ăn mòn hóa học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trường hợp nào sau đây là ăn mòn hóa học?",
    "options": [
      "Nhúng thanh Zn có tiếp xúc Cu vào dung dịch HCl",
      "Đốt dây sắt trong khí Cl2 khô",
      "Gang để lâu trong không khí ẩm",
      "Vỏ tàu thép ngâm trong nước biển"
    ],
    "correctIndex": 1,
    "hint": "Ăn mòn hóa học thường xảy ra khi không có dung dịch điện li hoặc không hình thành pin điện hóa.",
    "explanation": "Đốt dây sắt trong khí Cl2 khô là phản ứng trực tiếp giữa kim loại và chất oxi hóa: 2Fe + 3Cl2 → 2FeCl3, không có dung dịch điện li nên là ăn mòn hóa học. Vỏ tàu thép trong nước biển, gang trong không khí ẩm và cặp Zn–Cu trong HCl đều có hai điện cực khác bản chất tiếp xúc nhau cùng dung dịch chất điện li nên là ăn mòn điện hóa."
  },
  {
    "id": "C12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Yếu tố ảnh hưởng đến ăn mòn hóa học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Yếu tố nào sau đây làm tăng tốc độ ăn mòn hóa học của kim loại?",
    "options": [
      "Kim loại ở trong chân không",
      "Bề mặt kim loại được sơn phủ kín",
      "Nhiệt độ thấp",
      "Nhiệt độ cao và nồng độ chất oxi hóa lớn"
    ],
    "correctIndex": 3,
    "hint": "Tốc độ phản ứng hóa học tăng khi nhiệt độ và nồng độ chất tham gia tăng.",
    "explanation": "Ăn mòn hóa học là một phản ứng hóa học nên tốc độ tăng theo nhiệt độ và nồng độ chất oxi hóa. Ví dụ: sắt bị oxi hóa trong lò nung, trong khí Cl2 nóng nhanh hơn nhiều so với ở nhiệt độ thường. Nhiệt độ thấp, lớp sơn phủ kín hay chân không (không có chất oxi hóa) đều làm giảm hoặc ngăn chặn ăn mòn hóa học."
  },
  {
    "id": "C12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đốt Fe trong Cl2",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 5,6 g Fe trong khí Cl2 dư. Khối lượng muối thu được là (Fe = 56, Cl = 35,5):",
    "options": [
      "12,7 g",
      "10,65 g",
      "5,6 g",
      "16,25 g"
    ],
    "correctIndex": 3,
    "hint": "Cl2 là chất oxi hóa mạnh nên đưa Fe lên Fe³⁺: 2Fe + 3Cl2 → 2FeCl3.",
    "explanation": "PTHH: 2Fe + 3Cl2 → 2FeCl3 (t°). n(Fe) = 5,6/56 = 0,1 mol nên n(FeCl3) = 0,1 mol. m(FeCl3) = 0,1 × 162,5 = 16,25 g. Phương án 12,7 g là khối lượng FeCl2 (nhầm Fe chỉ lên Fe²⁺); 10,65 g là khối lượng Cl2 phản ứng (0,15 mol); 5,6 g là khối lượng Fe ban đầu."
  },
  {
    "id": "C12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Oxi hóa sắt trong oxygen",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 16,8 g Fe trong O2 dư tạo thành Fe3O4. Khối lượng O2 đã phản ứng là:",
    "options": [
      "9,6 g",
      "6,4 g",
      "7,2 g",
      "3,2 g"
    ],
    "correctIndex": 1,
    "hint": "3Fe + 2O2 → Fe3O4; n(O2) = 2/3 × n(Fe).",
    "explanation": "PTHH: 3Fe + 2O2 → Fe3O4. n(Fe) = 16,8/56 = 0,3 mol nên n(O2) = 2/3 × 0,3 = 0,2 mol, m(O2) = 0,2 × 32 = 6,4 g. Kiểm tra bằng bảo toàn khối lượng: n(Fe3O4) = 0,1 mol, m = 23,2 g, 23,2 - 16,8 = 6,4 g. Phương án 7,2 g ứng với sản phẩm Fe2O3 (0,15 mol, 24 g); 9,6 g ứng với 0,3 mol O2 (coi 1 : 1); 3,2 g ứng với 0,1 mol."
  },
  {
    "id": "C12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Màng oxit bảo vệ của nhôm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhôm là kim loại hoạt động mạnh nhưng bền trong không khí ở nhiệt độ thường vì:",
    "options": [
      "Bề mặt nhôm có lớp màng Al2O3 mỏng, bền, ngăn cách nhôm với môi trường",
      "Nhôm không phản ứng với oxygen",
      "Nhôm bị thụ động hóa bởi nitơ",
      "Nhôm có khối lượng riêng nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Al phản ứng với O2 rất dễ, sản phẩm tạo thành đóng vai trò lớp bảo vệ.",
    "explanation": "Nhôm phản ứng rất dễ với oxygen trong không khí tạo ra lớp màng Al2O3 rất mỏng (cỡ nanomet), mịn, trơ và bám chặt vào bề mặt kim loại: 4Al + 3O2 → 2Al2O3. Lớp màng này ngăn cách nhôm với môi trường nên bảo vệ nhôm khỏi bị oxi hóa tiếp. Vì vậy nhôm không phản ứng với oxygen là sai (nó phản ứng), và khối lượng riêng nhỏ không liên quan đến độ bền hóa học."
  },
  {
    "id": "C12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp bảo vệ kim loại",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biện pháp nào sau đây thuộc nhóm bảo vệ kim loại bằng cách cách li kim loại với môi trường?",
    "options": [
      "Gắn khối Zn vào vỏ tàu thép",
      "Chế tạo thép không gỉ bằng cách thêm Cr, Ni",
      "Nối thép với cực âm của nguồn điện một chiều",
      "Sơn, mạ, tráng men hoặc bôi dầu mỡ lên bề mặt"
    ],
    "correctIndex": 3,
    "hint": "Cách li = tạo lớp ngăn cách vật lí giữa kim loại và chất oxi hóa.",
    "explanation": "Các phương pháp bảo vệ kim loại gồm: (1) cách li kim loại với môi trường: sơn, mạ (Zn, Sn, Cr, Ni), tráng men, bôi dầu mỡ; (2) dùng hợp kim chống gỉ: thép không gỉ (inox) chứa Cr, Ni; (3) bảo vệ điện hóa: gắn kim loại hoạt động hơn (Zn) hoặc nối với cực âm của nguồn điện. Do đó chỉ phương án 'sơn, mạ, tráng men, bôi dầu mỡ' thuộc nhóm cách li."
  },
  {
    "id": "C12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đốt hỗn hợp kim loại trong Cl2",
    "category": "application",
    "difficulty": "hard",
    "question": "Đốt cháy hoàn toàn hỗn hợp gồm 5,6 g Fe và 6,4 g Cu trong khí Cl2 dư. Khối lượng muối thu được là:",
    "options": [
      "17,75 g",
      "12,0 g",
      "26,2 g",
      "29,75 g"
    ],
    "correctIndex": 3,
    "hint": "Fe lên Fe³⁺ (FeCl3), Cu lên Cu²⁺ (CuCl2). Tính số mol mỗi kim loại và khối lượng mol từng muối.",
    "explanation": "n(Fe) = 0,1 mol; n(Cu) = 0,1 mol. 2Fe + 3Cl2 → 2FeCl3: n(FeCl3) = 0,1 mol, m = 0,1 × 162,5 = 16,25 g. Cu + Cl2 → CuCl2: n(CuCl2) = 0,1 mol, m = 0,1 × 135 = 13,5 g. Tổng muối = 16,25 + 13,5 = 29,75 g. Kiểm tra bảo toàn khối lượng: n(Cl2) = 0,15 + 0,1 = 0,25 mol (17,75 g); 12,0 + 17,75 = 29,75 g. Phương án 26,2 g coi Fe tạo FeCl2; 17,75 g là khối lượng Cl2; 12,0 g là khối lượng kim loại."
  },
  {
    "id": "C12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Oxi hóa sắt rồi hòa tan trong HNO3",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nung 5,6 g Fe trong không khí một thời gian thu được 7,2 g hỗn hợp X gồm Fe và các oxide. Hòa tan hoàn toàn X trong dung dịch HNO3 đặc nóng dư (sản phẩm khử duy nhất là NO2, Fe lên Fe³⁺). Thể tích NO2 thu được ở đktc là:",
    "options": [
      "1,12 L",
      "4,48 L",
      "3,36 L",
      "2,24 L"
    ],
    "correctIndex": 3,
    "hint": "Khối lượng tăng = khối lượng O; dùng bảo toàn electron: Fe nhường 3e, O nhận 2e, N⁺⁵ nhận 1e.",
    "explanation": "m(O) = 7,2 - 5,6 = 1,6 g nên n(O) = 0,1 mol. Quá trình toàn bộ: Fe → Fe³⁺ + 3e (0,1 mol Fe nhường 0,3 mol e). O nhận electron khi tạo oxide: O + 2e → O²⁻ (0,2 mol e). N⁺⁵ + 1e → N⁺⁴ (NO2) nhận phần còn lại: 0,3 - 0,2 = 0,1 mol e, nên n(NO2) = 0,1 mol, V = 2,24 L. Phương án 4,48 L ứng với 0,2 mol (quên electron cho O); 1,12 L và 3,36 L tính sai số mol electron."
  },
  {
    "id": "C12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phần trăm sắt bị gỉ theo khối lượng tăng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tấm sắt khối lượng 11,2 g để ngoài không khí một thời gian, bề mặt bị gỉ thành Fe2O3 (bỏ qua nước kết tinh) và khối lượng tăng 0,48 g. Phần trăm khối lượng Fe đã bị gỉ là:",
    "options": [
      "10%",
      "15%",
      "20%",
      "5%"
    ],
    "correctIndex": 0,
    "hint": "Khối lượng tăng là khối lượng O kết hợp; Fe2O3 chứa 3 nguyên tử O trên 2 nguyên tử Fe.",
    "explanation": "m(O) = 0,48 g nên n(O) = 0,48/16 = 0,03 mol. Fe2O3 có tỉ lệ n(Fe) : n(O) = 2 : 3 nên n(Fe đã gỉ) = 0,03 × 2/3 = 0,02 mol, m = 0,02 × 56 = 1,12 g. Phần trăm Fe đã gỉ = 1,12/11,2 × 100% = 10%. Phương án 15% ứng với coi tỉ lệ Fe : O = 1 : 1 (n(Fe) = 0,03 mol, m = 1,68 g); 5% và 20% là các giá trị sai do tính nhầm số mol Fe (0,01 mol và 0,04 mol)."
  },
  {
    "id": "C12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh tính khử của kim loại",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các kim loại Zn, Cu, Ag, Fe, kim loại có tính khử yếu nhất là:",
    "options": [
      "Fe",
      "Ag",
      "Cu",
      "Zn"
    ],
    "correctIndex": 1,
    "hint": "Kim loại đứng càng sau trong dãy điện hóa thì tính khử càng yếu.",
    "explanation": "Theo dãy điện hóa: Zn (-0,76 V) > Fe (-0,44 V) > Cu (+0,34 V) > Ag (+0,80 V) về tính khử. Thế điện cực chuẩn của cặp Ag⁺/Ag lớn nhất nên Ag có tính khử yếu nhất, còn ion Ag⁺ có tính oxi hóa mạnh nhất trong các ion kể trên. Vì vậy Ag không tác dụng với dung dịch HCl, H2SO4 loãng và còn đứng sau Cu trong dãy hoạt động."
  },
  {
    "id": "C12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động pin Fe–Ag",
    "category": "application",
    "difficulty": "easy",
    "question": "Biết E°(Fe²⁺/Fe) = -0,44 V và E°(Ag⁺/Ag) = +0,80 V. Suất điện động chuẩn của pin Fe–Ag là:",
    "options": [
      "1,24 V",
      "1,16 V",
      "0,36 V",
      "0,44 V"
    ],
    "correctIndex": 0,
    "hint": "E°pin = E°(cực dương) - E°(cực âm), Ag là cực dương.",
    "explanation": "Ag⁺/Ag có thế lớn hơn nên là cực dương, Fe²⁺/Fe là cực âm. E°pin = 0,80 - (-0,44) = 1,24 V. Phản ứng pin: Fe + 2Ag⁺ → Fe²⁺ + 2Ag. Phương án 0,36 V là kết quả khi lấy 0,80 - 0,44 (quên dấu âm của thế Fe); 0,44 V chỉ là giá trị tuyệt đối thế Fe; 1,16 V sai do tính nhầm."
  },
  {
    "id": "C12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Sản phẩm ở catode khi điện phân dung dịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điện phân dung dịch của chất nào sau đây (điện cực trơ) thu được kim loại ở catode?",
    "options": [
      "MgSO4",
      "KNO3",
      "NaCl",
      "CuCl2"
    ],
    "correctIndex": 3,
    "hint": "Chỉ cation của kim loại đứng sau Al trong dãy điện hóa bị khử thành kim loại trong dung dịch nước.",
    "explanation": "Trong dung dịch nước, ion kim loại hoạt động mạnh (K⁺, Na⁺, Mg²⁺, Al³⁺...) không bị khử, nước bị khử thay thế (2H2O + 2e → H2 + 2OH⁻). Cu²⁺ có tính oxi hóa mạnh hơn nước nên bị khử thành Cu ở catode: Cu²⁺ + 2e → Cu. Vì vậy điện phân dung dịch CuCl2 thu Cu ở catode và Cl2 ở anode, còn NaCl, KNO3, MgSO4 chỉ cho H2 (và OH⁻) ở catode."
  },
  {
    "id": "C12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân hỗn hợp AgNO3 và Cu(NO3)2",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện phân dung dịch chứa 0,05 mol AgNO3 và 0,1 mol Cu(NO3)2 (điện cực trơ) cho đến khi có 0,15 mol electron đi qua. Khối lượng chất rắn bám trên catode là:",
    "options": [
      "9,6 g",
      "8,6 g",
      "11,8 g",
      "5,4 g"
    ],
    "correctIndex": 1,
    "hint": "Ag⁺ bị khử trước Cu²⁺. Dùng 0,05 mol e cho Ag⁺, phần electron còn lại khử Cu²⁺.",
    "explanation": "Ag⁺ có tính oxi hóa mạnh hơn nên bị khử trước: Ag⁺ + e → Ag, dùng 0,05 mol e, thu 0,05 mol Ag (5,4 g). Còn lại 0,15 - 0,05 = 0,10 mol e khử Cu²⁺: Cu²⁺ + 2e → Cu, thu 0,05 mol Cu (3,2 g). Khối lượng chất rắn = 5,4 + 3,2 = 8,6 g. Phương án 5,4 g chỉ tính Ag; 9,6 g coi toàn bộ 0,15 mol e tạo 0,15 mol Cu; 11,8 g coi cả 0,1 mol Cu²⁺ bị khử."
  },
  {
    "id": "C12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Biến thiên khối lượng thanh Mg trong dung dịch AgNO3",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhúng thanh Mg nặng 10 g vào dung dịch chứa 0,1 mol AgNO3. Sau khi phản ứng hoàn toàn (Mg còn dư, Ag bám hết vào thanh), khối lượng thanh kim loại là:",
    "options": [
      "9,6 g",
      "20,8 g",
      "8,8 g",
      "19,6 g"
    ],
    "correctIndex": 3,
    "hint": "Mg + 2Ag⁺ → Mg²⁺ + 2Ag. Khối lượng thanh = 10 - m(Mg tan) + m(Ag bám).",
    "explanation": "PTHH: Mg + 2AgNO3 → Mg(NO3)2 + 2Ag. n(AgNO3) = 0,1 mol nên n(Mg tan) = 0,05 mol (1,2 g) và n(Ag) = 0,1 mol (10,8 g). Khối lượng thanh sau phản ứng = 10 - 1,2 + 10,8 = 19,6 g (khối lượng tăng 9,6 g). Phương án 20,8 g quên Mg đã tan; 8,8 g chỉ trừ Mg tan, quên Ag bám; 9,6 g chỉ là độ tăng khối lượng, không phải khối lượng thanh."
  },
  {
    "id": "C12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chọn kim loại bảo vệ điện hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Để bảo vệ một đường ống thép chôn dưới đất bằng phương pháp điện hóa, người ta nối ống với một kim loại M. Kim loại nào sau đây KHÔNG thể dùng làm M?",
    "options": [
      "Al",
      "Cu",
      "Mg",
      "Zn"
    ],
    "correctIndex": 1,
    "hint": "M phải hoạt động hơn Fe (thế điện cực chuẩn thấp hơn -0,44 V) để làm cực âm.",
    "explanation": "Trong bảo vệ điện hóa, kim loại M gắn với thép phải có thế điện cực thấp hơn Fe để M làm cực âm bị ăn mòn (anode hi sinh) còn thép làm cực dương được bảo vệ. Zn (-0,76 V), Mg (-2,37 V), Al (-1,66 V) đều thấp hơn Fe (-0,44 V) nên dùng được. Cu (+0,34 V) kém hoạt động hơn Fe nên nếu nối với Cu thì Fe sẽ là cực âm và bị ăn mòn nhanh hơn, vì vậy Cu không dùng được."
  },
  {
    "id": "C12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Biến đổi khối lượng điện cực trong pin Zn–Ag",
    "category": "application",
    "difficulty": "medium",
    "question": "Pin điện hóa Zn–Ag hoạt động cho đến khi khối lượng cực Zn giảm 0,65 g. Khối lượng cực Ag tăng thêm (Zn = 65, Ag = 108) là:",
    "options": [
      "2,16 g",
      "1,08 g",
      "0,65 g",
      "4,32 g"
    ],
    "correctIndex": 0,
    "hint": "Phản ứng pin: Zn + 2Ag⁺ → Zn²⁺ + 2Ag; n(Ag) = 2n(Zn).",
    "explanation": "n(Zn tan) = 0,65/65 = 0,01 mol. Phản ứng pin: Zn + 2Ag⁺ → Zn²⁺ + 2Ag nên n(Ag) = 2 × 0,01 = 0,02 mol. Khối lượng cực Ag tăng 0,02 × 108 = 2,16 g. Phương án 1,08 g ứng với 0,01 mol (coi tỉ lệ 1 : 1); 0,65 g là khối lượng Zn; 4,32 g ứng với 0,04 mol. Chú ý Zn nhường 2 electron còn mỗi ion Ag⁺ chỉ nhận 1 electron nên n(Ag) = 2n(Zn)."
  },
  {
    "id": "C12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân hỗn hợp Cu(NO3)2 và NaCl, độ giảm khối lượng dung dịch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điện phân 200 mL dung dịch chứa Cu(NO3)2 0,5M và NaCl 0,5M (điện cực trơ, có màng ngăn) với cường độ dòng điện 9,65 A trong 1000 giây. Độ giảm khối lượng của dung dịch sau điện phân là:",
    "options": [
      "6,75 g",
      "3,2 g",
      "6,4 g",
      "3,55 g"
    ],
    "correctIndex": 0,
    "hint": "n(e) = I·t/F. Anode: Cl⁻ bị oxi hóa trước; catode: Cu²⁺ bị khử trước. Xét xem Cl⁻ và Cu²⁺ còn dư không.",
    "explanation": "n(e) = 9,65 × 1000/96 500 = 0,1 mol. n(Cu²⁺) = 0,1 mol; n(Cl⁻) = 0,1 mol. Anode: 2Cl⁻ → Cl2 + 2e, 0,1 mol Cl⁻ nhường đúng 0,1 mol e nên n(Cl2) = 0,05 mol (3,55 g), chưa có O2. Catode: Cu²⁺ + 2e → Cu nên n(Cu) = 0,05 mol (3,2 g), Cu²⁺ vẫn còn dư. Độ giảm khối lượng dung dịch = m(Cu) + m(Cl2) = 3,2 + 3,55 = 6,75 g. Phương án 3,2 g và 3,55 g chỉ tính một sản phẩm; 6,4 g coi 0,1 mol Cu bị khử."
  },
  {
    "id": "C12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân NaCl rồi hòa tan nhôm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điện phân dung dịch NaCl (điện cực trơ, có màng ngăn) một thời gian, dung dịch thu được hòa tan vừa đủ 1,35 g Al (sản phẩm là NaAlO2 và H2). Thể tích khí Cl2 thoát ra ở anode (đktc) là:",
    "options": [
      "0,56 L",
      "1,12 L",
      "0,28 L",
      "2,24 L"
    ],
    "correctIndex": 0,
    "hint": "2Al + 2NaOH + 2H2O → 2NaAlO2 + 3H2: n(NaOH) = n(Al). Sau đó dùng 2NaCl + 2H2O → 2NaOH + H2 + Cl2.",
    "explanation": "n(Al) = 1,35/27 = 0,05 mol. PTHH hòa tan Al: 2Al + 2NaOH + 2H2O → 2NaAlO2 + 3H2, nên n(NaOH) = n(Al) = 0,05 mol (vừa đủ, không có NaOH dư hay NaCl phản ứng tiếp). Điện phân: 2NaCl + 2H2O → 2NaOH + H2 + Cl2, nên n(Cl2) = n(NaOH)/2 = 0,025 mol. V(Cl2) = 0,025 × 22,4 = 0,56 L. Phương án 1,12 L ứng với 0,05 mol (quên chia 2); 0,28 L ứng với 0,0125 mol; 2,24 L ứng với 0,1 mol."
  },
  {
    "id": "C12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân CuSO4 rồi cho Fe dư",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điện phân 200 mL dung dịch CuSO4 0,5M (điện cực trơ) với cường độ dòng điện 9,65 A trong 2000 giây (hiệu suất 100%). Cho 8,4 g Fe vào dung dịch sau điện phân, phản ứng xảy ra hoàn toàn. Khối lượng chất rắn thu được là:",
    "options": [
      "2,8 g",
      "0 g",
      "5,6 g",
      "8,4 g"
    ],
    "correctIndex": 0,
    "hint": "Tính n(e) và so sánh với lượng electron cần để điện phân hết Cu²⁺; dung dịch sau điện phân chứa H2SO4. Fe tan trong H⁺ nhưng Cu²⁺ đã hết.",
    "explanation": "n(e) = 9,65 × 2000/96 500 = 0,2 mol. n(Cu²⁺) = 0,2 × 0,5 = 0,1 mol, đúng bằng lượng cần 0,2 mol e nên Cu²⁺ vừa hết: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4, thu 0,1 mol H2SO4 (0,2 mol H⁺). Cho 8,4 g Fe (0,15 mol): Fe + 2H⁺ → Fe²⁺ + H2, Fe phản ứng 0,1 mol (5,6 g), Fe dư 0,05 mol = 2,8 g. Chất rắn sau phản ứng là Fe dư 2,8 g (không có Cu vì Cu bám ở catode, đã tách khỏi dung dịch). Phương án 5,6 g là lượng Fe phản ứng; 8,4 g coi Fe không phản ứng."
  },
  {
    "id": "C12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp điều chế kim loại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Kim loại nào sau đây chỉ có thể điều chế được bằng phương pháp điện phân nóng chảy hợp chất của nó?",
    "options": [
      "Cu",
      "Fe",
      "Ag",
      "Na"
    ],
    "correctIndex": 3,
    "hint": "Kim loại có tính khử rất mạnh nên ion của nó không bị khử trong dung dịch nước và khó bị khử bằng CO, H2.",
    "explanation": "Na là kim loại có tính khử rất mạnh (E° = -2,71 V): trong dung dịch nước, nước bị khử thay cho Na⁺, còn CO, H2, C không khử được Na2O, nên chỉ điều chế bằng điện phân nóng chảy NaCl hoặc NaOH. Fe điều chế bằng nhiệt luyện (khử Fe2O3, Fe3O4 bằng CO); Cu điều chế bằng thủy luyện hoặc điện phân dung dịch; Ag điều chế bằng thủy luyện hoặc nhiệt phân Ag2O."
  },
  {
    "id": "C12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động pin Zn–Ag",
    "category": "exam",
    "difficulty": "easy",
    "question": "Biết E°(Zn²⁺/Zn) = -0,76 V và E°(Ag⁺/Ag) = +0,80 V. Suất điện động chuẩn của pin Zn–Ag là:",
    "options": [
      "0,04 V",
      "1,56 V",
      "1,10 V",
      "0,46 V"
    ],
    "correctIndex": 1,
    "hint": "E°pin = E°(cực dương) - E°(cực âm); cực dương là cặp có thế lớn hơn.",
    "explanation": "Ag⁺/Ag có thế lớn hơn nên là cực dương, Zn²⁺/Zn là cực âm. E°pin = 0,80 - (-0,76) = 1,56 V. Phản ứng pin: Zn + 2Ag⁺ → Zn²⁺ + 2Ag. Phương án 0,04 V là lấy 0,80 - 0,76 (quên dấu âm); 1,10 V là suất điện động của pin Zn–Cu; 0,46 V là suất điện động của pin Cu–Ag. Pin có hai kim loại cách xa nhau trong dãy điện hóa có suất điện động lớn."
  },
  {
    "id": "C12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch NaCl có màng ngăn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi điện phân dung dịch NaCl bão hòa (điện cực trơ, có màng ngăn), khí thoát ra ở catode là:",
    "options": [
      "Cl2",
      "Na",
      "H2",
      "O2"
    ],
    "correctIndex": 2,
    "hint": "Ở catode xảy ra sự khử; Na⁺ không bị khử trong dung dịch nước.",
    "explanation": "Ở catode, nước bị khử thay cho Na⁺: 2H2O + 2e → H2↑ + 2OH⁻, nên khí thoát ra là H2 (dung dịch chuyển sang môi trường kiềm do có NaOH). Khí Cl2 thoát ra ở anode do 2Cl⁻ → Cl2 + 2e. O2 chỉ thoát ra ở anode khi Cl⁻ gần hết; kim loại Na không tạo thành trong dung dịch nước."
  },
  {
    "id": "C12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch CuSO4 có hiệu suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điện phân dung dịch CuSO4 (điện cực trơ) với cường độ dòng điện 1,93 A trong 5000 giây, hiệu suất điện phân 80%. Khối lượng Cu thu được ở catode là (Cu = 64):",
    "options": [
      "3,2 g",
      "2,56 g",
      "4,0 g",
      "1,28 g"
    ],
    "correctIndex": 1,
    "hint": "Tính n(e) = I·t/F; n(Cu) lí thuyết = n(e)/2; nhân với hiệu suất.",
    "explanation": "Q = I·t = 1,93 × 5000 = 9 650 C nên n(e) = 9 650/96 500 = 0,1 mol. Cu²⁺ + 2e → Cu nên n(Cu lí thuyết) = 0,05 mol (3,2 g). Hiệu suất 80% nên m(Cu thực tế) = 3,2 × 0,8 = 2,56 g. Phương án 3,2 g bỏ qua hiệu suất; 4,0 g là chia cho hiệu suất (3,2/0,8); 1,28 g ứng với hiệu suất 40%."
  },
  {
    "id": "C12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Zn tác dụng với dung dịch AgNO3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho 6,5 g Zn vào 100 mL dung dịch AgNO3 1M. Sau khi phản ứng xảy ra hoàn toàn, khối lượng chất rắn thu được là:",
    "options": [
      "6,5 g",
      "10,8 g",
      "14,05 g",
      "17,3 g"
    ],
    "correctIndex": 2,
    "hint": "Tính n(Zn) và n(Ag⁺) rồi xác định chất dư; chất rắn gồm Ag và Zn dư.",
    "explanation": "n(Zn) = 6,5/65 = 0,1 mol; n(Ag⁺) = 0,1 mol. PTHH: Zn + 2AgNO3 → Zn(NO3)2 + 2Ag. Ag⁺ hết, Zn phản ứng 0,05 mol và dư 0,05 mol (3,25 g). n(Ag) = 0,1 mol (10,8 g). Chất rắn = 10,8 + 3,25 = 14,05 g. Phương án 10,8 g quên Zn dư; 17,3 g coi Zn không phản ứng (6,5 + 10,8); 6,5 g là khối lượng Zn ban đầu."
  },
  {
    "id": "C12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kim loại tác dụng với dung dịch FeCl3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho các kim loại: Cu, Fe, Ag, Zn, Au. Số kim loại tác dụng được với dung dịch FeCl3 (dư) là (E°(Fe³⁺/Fe²⁺) = +0,77 V):",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Kim loại có thế điện cực chuẩn nhỏ hơn 0,77 V khử được Fe³⁺ thành Fe²⁺.",
    "explanation": "Kim loại tác dụng với Fe³⁺ nếu E°(M^n+/M) < E°(Fe³⁺/Fe²⁺) = +0,77 V. Cu (+0,34): Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺; Fe (-0,44): Fe + 2Fe³⁺ → 3Fe²⁺; Zn (-0,76): Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺. Ag (+0,80 V) và Au (+1,50 V) có thế cao hơn 0,77 V nên không phản ứng. Vậy có 3 kim loại: Cu, Fe, Zn."
  },
  {
    "id": "C12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Khối lượng Al theo định luật Faraday",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điện phân nóng chảy Al2O3 (hòa tan trong cryolite) với cường độ dòng điện 96,5 A trong 1000 giây (hiệu suất 100%). Khối lượng Al thu được là (Al = 27, F = 96 500):",
    "options": [
      "9 g",
      "3 g",
      "27 g",
      "18 g"
    ],
    "correctIndex": 0,
    "hint": "Al³⁺ + 3e → Al; m = A·I·t/(n·F) với n = 3.",
    "explanation": "Q = I·t = 96,5 × 1000 = 96 500 C nên n(e) = 1 mol. Al³⁺ + 3e → Al nên n(Al) = 1/3 mol, m = 27/3 = 9 g. Công thức Faraday: m = 27 × 96,5 × 1000/(3 × 96 500) = 9 g. Phương án 27 g coi Al hóa trị 1; 18 g coi Al hóa trị 1,5; 3 g sai tỉ lệ khối lượng. Hiểu đúng bán phản ứng Al³⁺ + 3e → Al giúp tránh nhầm hệ số n khi dùng công thức Faraday."
  },
  {
    "id": "C12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "pH sau điện phân hỗn hợp CuSO4 và NaCl",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điện phân 500 mL dung dịch chứa CuSO4 0,2M và NaCl 0,4M (điện cực trơ, coi dung dịch được khuấy trộn đều, khí Cl2 thoát ra hoàn toàn và không phản ứng với kiềm) đến khi tổng 0,3 mol electron đã chuyển qua mạch. Dung dịch thu được có pH xấp xỉ:",
    "options": [
      "2",
      "1",
      "7",
      "13"
    ],
    "correctIndex": 2,
    "hint": "Tính lượng H⁺ sinh ra ở anode (khi nước bị oxi hóa) và lượng OH⁻ sinh ra ở catode (khi nước bị khử) rồi so sánh.",
    "explanation": "n(Cu²⁺) = 0,1 mol; n(Cl⁻) = 0,2 mol. Catode: Cu²⁺ nhận 0,2 mol e; 0,1 mol e còn lại khử nước: 2H2O + 2e → H2 + 2OH⁻, tạo 0,1 mol OH⁻. Anode: 2Cl⁻ → Cl2 + 2e nhường 0,2 mol e; 0,1 mol e còn lại oxi hóa nước: 2H2O → O2 + 4H⁺ + 4e, tạo 0,1 mol H⁺. n(H⁺) = n(OH⁻) = 0,1 mol nên trung hòa nhau; dung dịch chỉ còn Na2SO4 trung tính, pH ≈ 7."
  },
  {
    "id": "C12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hỗn hợp Fe và Cu tác dụng với AgNO3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hỗn hợp gồm 0,1 mol Fe và 0,1 mol Cu vào 200 mL dung dịch AgNO3 1,5M. Sau khi phản ứng xảy ra hoàn toàn, khối lượng chất rắn thu được là:",
    "options": [
      "38,8 g",
      "21,6 g",
      "32,4 g",
      "35,6 g"
    ],
    "correctIndex": 3,
    "hint": "Thứ tự khử Ag⁺: Fe (mạnh hơn) trước rồi mới tới Cu. Tính tổng n(Ag⁺) = 0,3 mol và xem kim loại nào còn dư.",
    "explanation": "n(Ag⁺) = 0,2 × 1,5 = 0,3 mol. Fe phản ứng trước: Fe + 2Ag⁺ → Fe²⁺ + 2Ag, dùng 0,1 mol Fe và 0,2 mol Ag⁺, thu 0,2 mol Ag. Ag⁺ còn 0,1 mol phản ứng với Cu (Cu mạnh hơn Fe²⁺): Cu + 2Ag⁺ → Cu²⁺ + 2Ag, Cu phản ứng 0,05 mol, thu 0,1 mol Ag, Cu dư 0,05 mol. Chất rắn gồm Ag 0,3 mol (32,4 g) và Cu dư 0,05 mol (3,2 g) = 35,6 g. Phương án 32,4 g quên Cu dư; 38,8 g coi cả 0,1 mol Cu còn dư; 21,6 g chỉ tính 0,2 mol Ag."
  },
  {
    "id": "C12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng hợp phát biểu về điện hóa",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho các phát biểu: (a) Trong pin Zn–Cu, Zn là cực âm; (b) Điện phân dung dịch NaCl có màng ngăn thu được NaOH; (c) Điện phân nóng chảy Al2O3 để điều chế Al; (d) Trong ăn mòn điện hóa, kim loại ở cực dương bị oxi hóa; (e) Sắt tây (Fe tráng Sn) bảo vệ điện hóa cho Fe khi bị xây xát. Số phát biểu đúng là:",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Cực âm (anode) bị oxi hóa; kim loại hoạt động hơn là cực âm. Thế điện cực: Sn (-0,14 V) cao hơn Fe (-0,44 V).",
    "explanation": "(a) Đúng: Zn (-0,76 V) hoạt động hơn Cu nên là cực âm. (b) Đúng: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. (c) Đúng: 2Al2O3 → 4Al + 3O2 (đpnc, cryolite). (d) Sai: kim loại ở cực âm (anode) bị oxi hóa, không phải cực dương. (e) Sai: Sn kém hoạt động hơn Fe, khi xây xát Fe là cực âm nên bị ăn mòn nhanh hơn. Vậy có 3 phát biểu đúng (a), (b), (c)."
  },
  {
    "id": "C12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cấu hình electron của ion sắt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cấu hình electron của ion Fe³⁺ (Z = 26) là:",
    "options": [
      "[Ar]3d⁵",
      "[Ar]3d³4s²",
      "[Ar]3d⁶",
      "[Ar]3d⁶4s²"
    ],
    "correctIndex": 0,
    "hint": "Fe: [Ar]3d⁶4s². Khi tạo cation, electron ở lớp ngoài cùng (4s) mất trước, sau đó mới tới 3d.",
    "explanation": "Nguyên tử Fe (Z = 26) có cấu hình [Ar]3d⁶4s². Khi tạo ion Fe²⁺, Fe mất 2 electron ở phân lớp 4s thành [Ar]3d⁶. Khi tạo ion Fe³⁺, mất thêm 1 electron ở 3d thành [Ar]3d⁵ (cấu hình nửa bão hòa bền vững). Cấu hình [Ar]3d⁶ là của Fe²⁺, [Ar]3d⁶4s² là của nguyên tử Fe trung hòa; [Ar]3d³4s² không đúng với Fe."
  },
  {
    "id": "C12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với dung dịch acid",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho Fe tác dụng với dung dịch HCl loãng dư, sản phẩm thu được là:",
    "options": [
      "FeCl3 và Cl2",
      "FeCl2 và H2",
      "FeCl2 và Cl2",
      "FeCl3 và H2"
    ],
    "correctIndex": 1,
    "hint": "H⁺ chỉ oxi hóa Fe lên Fe²⁺ (chất oxi hóa yếu), không lên Fe³⁺.",
    "explanation": "HCl loãng có tính oxi hóa do H⁺ (yếu) nên chỉ oxi hóa Fe lên Fe²⁺: Fe + 2HCl → FeCl2 + H2↑. Chỉ các chất oxi hóa mạnh (Cl2, HNO3, H2SO4 đặc nóng) mới đưa Fe lên Fe³⁺. Phản ứng giải phóng H2 chứ không phải Cl2 vì Cl⁻ không bị oxi hóa trong phản ứng này."
  },
  {
    "id": "C12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Màu sắc hợp chất của sắt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết tủa Fe(OH)3 có màu:",
    "options": [
      "Đen",
      "Xanh lam",
      "Nâu đỏ",
      "Trắng xanh"
    ],
    "correctIndex": 2,
    "hint": "Gỉ sắt cũng có màu này.",
    "explanation": "Fe(OH)3 là kết tủa màu nâu đỏ, tạo thành khi cho dung dịch muối Fe³⁺ tác dụng với dung dịch kiềm: Fe³⁺ + 3OH⁻ → Fe(OH)3↓. Fe(OH)2 có màu trắng xanh, để ngoài không khí chuyển nhanh sang nâu đỏ: 4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3. Cu(OH)2 là kết tủa màu xanh lam, còn Fe3O4 và FeS có màu đen."
  },
  {
    "id": "C12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với H2SO4 đặc nóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho 5,6 g Fe tác dụng với dung dịch H2SO4 đặc nóng dư, sản phẩm khử duy nhất là SO2. Thể tích SO2 thu được ở đktc là:",
    "options": [
      "3,36 L",
      "2,24 L",
      "1,12 L",
      "4,48 L"
    ],
    "correctIndex": 0,
    "hint": "Fe lên Fe³⁺ (nhường 3e); S⁺⁶ nhận 2e tạo SO2. Dùng bảo toàn electron.",
    "explanation": "n(Fe) = 0,1 mol. Fe → Fe³⁺ + 3e nên Fe nhường 0,3 mol e. S⁺⁶ + 2e → S⁺⁴ (SO2) nên n(SO2) = 0,3/2 = 0,15 mol, V = 0,15 × 22,4 = 3,36 L. PTHH: 2Fe + 6H2SO4(đặc, nóng) → Fe2(SO4)3 + 3SO2 + 6H2O. Phương án 2,24 L ứng với Fe lên Fe²⁺ chia sai; 1,12 L và 4,48 L tính sai số mol electron."
  },
  {
    "id": "C12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Oxi hóa Fe²⁺ bằng KMnO4",
    "category": "application",
    "difficulty": "medium",
    "question": "Để oxi hóa hết 0,1 mol FeSO4 trong môi trường H2SO4 loãng cần V mL dung dịch KMnO4 0,1M. Giá trị của V là:",
    "options": [
      "500",
      "100",
      "200",
      "50"
    ],
    "correctIndex": 2,
    "hint": "Fe²⁺ → Fe³⁺ + 1e; MnO4⁻ + 8H⁺ + 5e → Mn²⁺ + 4H2O. Cân bằng số electron.",
    "explanation": "PTHH: 10FeSO4 + 2KMnO4 + 8H2SO4 → 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O. Fe²⁺ nhường 1e; MnO4⁻ nhận 5e nên n(KMnO4) = n(FeSO4)/5 = 0,1/5 = 0,02 mol. V = 0,02/0,1 = 0,2 L = 200 mL. Phương án 100 mL ứng với 0,01 mol (chia 10); 500 mL ứng với 0,05 mol (chia 2); 50 mL ứng với 0,005 mol."
  },
  {
    "id": "C12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hòa tan Fe3O4 trong HCl",
    "category": "application",
    "difficulty": "medium",
    "question": "Hòa tan hoàn toàn 11,6 g Fe3O4 trong dung dịch HCl dư. Khối lượng muối thu được là:",
    "options": [
      "22,6 g",
      "11,6 g",
      "19,05 g",
      "24,4 g"
    ],
    "correctIndex": 0,
    "hint": "Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O; tính từng muối.",
    "explanation": "n(Fe3O4) = 11,6/232 = 0,05 mol. PTHH: Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O nên n(FeCl2) = 0,05 mol (6,35 g) và n(FeCl3) = 0,1 mol (16,25 g). Tổng khối lượng muối = 6,35 + 16,25 = 22,6 g. Phương án 24,4 g coi toàn bộ Fe thành FeCl3 (0,15 mol × 162,5); 19,05 g coi toàn bộ thành FeCl2 (0,15 × 127); 11,6 g là khối lượng Fe3O4."
  },
  {
    "id": "C12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt Fe²⁺ và Fe³⁺",
    "category": "theory",
    "difficulty": "medium",
    "question": "Để phân biệt hai dung dịch FeCl2 và FeCl3 đựng trong hai lọ riêng biệt, có thể dùng thuốc thử nào sau đây?",
    "options": [
      "Dung dịch NaOH",
      "Quỳ tím",
      "Dung dịch HCl",
      "Dung dịch NaCl"
    ],
    "correctIndex": 0,
    "hint": "Hai hydroxide Fe(OH)2 và Fe(OH)3 có màu khác nhau.",
    "explanation": "Dung dịch NaOH tạo kết tủa màu khác nhau: FeCl2 + 2NaOH → Fe(OH)2↓ (trắng xanh, hóa nâu đỏ ngoài không khí); FeCl3 + 3NaOH → Fe(OH)3↓ (nâu đỏ). Dung dịch NaCl và HCl không phản ứng với cả hai muối (không có hiện tượng phân biệt); quỳ tím chuyển đỏ với cả hai dung dịch do muối của base yếu thủy phân tạo môi trường acid nên không phân biệt được."
  },
  {
    "id": "C12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện gang từ quặng hematit",
    "category": "application",
    "difficulty": "hard",
    "question": "Từ 1 tấn quặng hematit chứa 80% Fe2O3, luyện được m kg gang chứa 95% Fe về khối lượng, hiệu suất toàn bộ quá trình là 90%. Giá trị của m là:",
    "options": [
      "589,5",
      "560",
      "530,5",
      "504"
    ],
    "correctIndex": 2,
    "hint": "Fe2O3 + 3CO → 2Fe + 3CO2. Tính m(Fe lí thuyết), nhân hiệu suất rồi chia cho 95%.",
    "explanation": "m(Fe2O3) = 1000 × 0,8 = 800 kg, n = 5 kmol nên n(Fe lí thuyết) = 10 kmol, m = 560 kg. Với hiệu suất 90%: m(Fe thực tế) = 560 × 0,9 = 504 kg. Gang chứa 95% Fe nên m(gang) = 504/0,95 ≈ 530,5 kg. Phương án 560 kg là Fe lí thuyết; 504 kg là Fe thực tế (quên chia 95%); 589,5 kg là 560/0,95 (quên hiệu suất)."
  },
  {
    "id": "C12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với dung dịch HNO3 loãng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho 8,4 g Fe vào 400 mL dung dịch HNO3 1M (sản phẩm khử duy nhất là NO). Sau khi phản ứng xảy ra hoàn toàn, khối lượng muối trong dung dịch là:",
    "options": [
      "18 g",
      "24,2 g",
      "36,3 g",
      "27 g"
    ],
    "correctIndex": 3,
    "hint": "Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O, sau đó Fe dư khử Fe³⁺: Fe + 2Fe³⁺ → 3Fe²⁺.",
    "explanation": "n(Fe) = 0,15 mol; n(HNO3) = 0,4 mol. Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O: HNO3 hết, Fe phản ứng 0,1 mol, thu 0,1 mol Fe(NO3)3 và 0,1 mol NO. Fe dư 0,05 mol phản ứng với Fe³⁺: Fe + 2Fe³⁺ → 3Fe²⁺, dùng 0,05 mol Fe và 0,1 mol Fe³⁺, thu 0,15 mol Fe²⁺. Dung dịch chỉ còn Fe(NO3)2 0,15 mol, m = 0,15 × 180 = 27 g. Kiểm tra N: 0,4 - 0,1 (NO) = 0,3 mol NO3⁻ = 2 × 0,15."
  },
  {
    "id": "C12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khử Fe3O4 bằng CO có hiệu suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khử 23,2 g Fe3O4 bằng CO dư ở nhiệt độ cao với hiệu suất 80%. Khối lượng chất rắn thu được sau phản ứng (gồm Fe và Fe3O4 dư) là:",
    "options": [
      "13,44 g",
      "18,08 g",
      "23,2 g",
      "16,8 g"
    ],
    "correctIndex": 1,
    "hint": "Fe3O4 + 4CO → 3Fe + 4CO2. Tính lượng Fe3O4 phản ứng (80%) và lượng dư.",
    "explanation": "n(Fe3O4) = 23,2/232 = 0,1 mol. Với H = 80% thì n(Fe3O4 phản ứng) = 0,08 mol, n(Fe3O4 dư) = 0,02 mol (4,64 g). Fe3O4 + 4CO → 3Fe + 4CO2 nên n(Fe) = 3 × 0,08 = 0,24 mol, m = 13,44 g. Chất rắn = 13,44 + 4,64 = 18,08 g. Kiểm tra bảo toàn khối lượng: khối lượng giảm = m(O) mất = 0,08 × 4 × 16 = 5,12 g; 23,2 - 5,12 = 18,08 g. Phương án 16,8 g là Fe khi H = 100%; 13,44 g quên Fe3O4 dư."
  },
  {
    "id": "C12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu tác dụng với acid",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cu tan được trong dung dịch nào sau đây?",
    "options": [
      "HNO3 loãng",
      "NaOH loãng",
      "H2SO4 loãng",
      "HCl loãng"
    ],
    "correctIndex": 0,
    "hint": "Cu đứng sau H trong dãy điện hóa nên chỉ bị acid có tính oxi hóa mạnh hòa tan.",
    "explanation": "Cu có E° = +0,34 V > 0 nên không đẩy được H2 ra khỏi HCl, H2SO4 loãng. Cu chỉ tan trong acid có tính oxi hóa mạnh: 3Cu + 8HNO3 (loãng) → 3Cu(NO3)2 + 2NO + 4H2O, hoặc Cu + 2H2SO4 (đặc, nóng) → CuSO4 + SO2 + 2H2O. NaOH loãng không phản ứng với Cu. HCl loãng và H2SO4 loãng chỉ có H⁺ oxi hóa yếu, còn HNO3 có N⁺⁵ oxi hóa mạnh nên hòa tan được Cu."
  },
  {
    "id": "C12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "CuSO4 khan nhận biết nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "CuSO4 khan (màu trắng) được dùng để nhận biết sự có mặt của chất nào?",
    "options": [
      "Nước (H2O)",
      "Khí CO2",
      "Khí NH3",
      "Khí O2"
    ],
    "correctIndex": 0,
    "hint": "Khi hấp thụ chất này, muối chuyển sang màu xanh do tạo hydrate.",
    "explanation": "CuSO4 khan màu trắng hấp thụ nước tạo tinh thể ngậm nước CuSO4·5H2O màu xanh lam: CuSO4 + 5H2O → CuSO4·5H2O. Hiện tượng chuyển từ trắng sang xanh dùng để nhận biết vết nước trong các chất lỏng hữu cơ hoặc trong khí. CuSO4 khan không phản ứng đặc trưng với CO2 hay O2; NH3 khô tạo phức nhưng không phải dùng để nhận biết khí này."
  },
  {
    "id": "C12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tạo phức của Cu(OH)2 với NH3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhỏ từ từ dung dịch NH3 đến dư vào dung dịch CuSO4, hiện tượng quan sát được là:",
    "options": [
      "Xuất hiện kết tủa xanh lam, sau đó kết tủa tan tạo dung dịch xanh thẫm",
      "Xuất hiện kết tủa trắng không tan",
      "Có khí không màu thoát ra",
      "Không có hiện tượng gì"
    ],
    "correctIndex": 0,
    "hint": "Cu(OH)2 tạo phức tan với NH3 dư.",
    "explanation": "Ban đầu NH3 tạo kết tủa Cu(OH)2 xanh lam: CuSO4 + 2NH3 + 2H2O → Cu(OH)2↓ + (NH4)2SO4. Khi NH3 dư, Cu(OH)2 tan do tạo phức chất amin: Cu(OH)2 + 4NH3 → [Cu(NH3)4](OH)2, dung dịch có màu xanh thẫm đặc trưng. Đây là phản ứng đặc trưng của ion Cu²⁺ và cũng là cơ sở của nước Schweizer hòa tan cellulose."
  },
  {
    "id": "C12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu tác dụng với HNO3 loãng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho 9,6 g Cu tác dụng với dung dịch HNO3 loãng dư, sản phẩm khử duy nhất là NO. Thể tích NO thu được ở đktc là:",
    "options": [
      "4,48 L",
      "3,36 L",
      "6,72 L",
      "2,24 L"
    ],
    "correctIndex": 3,
    "hint": "Cu → Cu²⁺ nhường 2e; N⁺⁵ + 3e → N⁺² (NO). Dùng bảo toàn electron.",
    "explanation": "n(Cu) = 9,6/64 = 0,15 mol nhường 0,3 mol e. N⁺⁵ + 3e → N⁺² nên n(NO) = 0,3/3 = 0,1 mol, V = 2,24 L. PTHH: 3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O: n(NO) = 2/3 × 0,15 = 0,1 mol. Phương án 3,36 L, 4,48 L và 6,72 L ứng với 0,15; 0,2; 0,3 mol khi tính sai (như dùng tỉ lệ 1 : 1 hoặc nhầm sản phẩm khử)."
  },
  {
    "id": "C12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu tác dụng với H2SO4 đặc nóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho 12,8 g Cu tác dụng hoàn toàn với dung dịch H2SO4 đặc nóng dư. Khối lượng CuSO4 thu được là (Cu = 64, CuSO4 = 160):",
    "options": [
      "16 g",
      "64 g",
      "25,6 g",
      "32 g"
    ],
    "correctIndex": 3,
    "hint": "Cu + 2H2SO4 → CuSO4 + SO2 + 2H2O; n(CuSO4) = n(Cu).",
    "explanation": "PTHH: Cu + 2H2SO4 (đặc, nóng) → CuSO4 + SO2↑ + 2H2O. n(Cu) = 12,8/64 = 0,2 mol nên n(CuSO4) = 0,2 mol, m = 0,2 × 160 = 32 g. Đồng thời thu 0,2 mol SO2 (4,48 L). Phương án 16 g ứng với 0,1 mol (chia đôi); 64 g là nhân đôi; 25,6 g là nhầm khối lượng mol CuSO4 = 128."
  },
  {
    "id": "C12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Nồng độ dung dịch CuSO4 từ tinh thể ngậm nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Hòa tan 25 g tinh thể CuSO4·5H2O (M = 250) vào nước để được 500 mL dung dịch. Nồng độ mol của dung dịch CuSO4 là:",
    "options": [
      "0,2 M",
      "0,5 M",
      "0,4 M",
      "0,1 M"
    ],
    "correctIndex": 0,
    "hint": "n(CuSO4) = n(CuSO4·5H2O); C = n/V.",
    "explanation": "n(CuSO4·5H2O) = 25/250 = 0,1 mol; mỗi mol tinh thể chứa 1 mol CuSO4 nên n(CuSO4) = 0,1 mol. Nồng độ = 0,1/0,5 = 0,2 M. Phương án 0,1 M quên đổi thể tích thành 0,5 L; 0,5 M chia nhầm; 0,4 M là nhân đôi. Cần chú ý nước kết tinh không ảnh hưởng đến số mol muối."
  },
  {
    "id": "C12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Nhiệt phân Cu(NO3)2",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhiệt phân hoàn toàn 18,8 g Cu(NO3)2 (M = 188) theo phản ứng 2Cu(NO3)2 → 2CuO + 4NO2 + O2. Khối lượng chất rắn thu được là:",
    "options": [
      "18,8 g",
      "10,8 g",
      "8 g",
      "6,4 g"
    ],
    "correctIndex": 2,
    "hint": "Chất rắn còn lại là CuO; n(CuO) = n(Cu(NO3)2).",
    "explanation": "n(Cu(NO3)2) = 18,8/188 = 0,1 mol. Theo phương trình, n(CuO) = 0,1 mol, m = 0,1 × 80 = 8 g. Kiểm tra bảo toàn khối lượng: khí thoát ra gồm n(NO2) = 2 × 0,1 = 0,2 mol (9,2 g) và n(O2) = 0,1/2 = 0,05 mol (1,6 g), tổng 10,8 g; 18,8 - 10,8 = 8 g, khớp. Phương án 6,4 g là khối lượng Cu; 18,8 g quên phân hủy; 10,8 g là khối lượng khí."
  },
  {
    "id": "C12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp Cu và Fe3O4 tan trong HCl",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hòa tan hết hỗn hợp gồm 6,4 g Cu và 23,2 g Fe3O4 trong dung dịch HCl dư. Khối lượng muối thu được là:",
    "options": [
      "38,1 g",
      "45,2 g",
      "58,7 g",
      "51,6 g"
    ],
    "correctIndex": 3,
    "hint": "Fe3O4 tạo FeCl2 và FeCl3; Cu khử Fe³⁺: Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺. Tính số mol các muối cuối cùng.",
    "explanation": "n(Cu) = 0,1 mol; n(Fe3O4) = 0,1 mol. Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O cho 0,1 mol FeCl2 và 0,2 mol FeCl3. Cu + 2FeCl3 → CuCl2 + 2FeCl2: 0,1 mol Cu phản ứng vừa đủ với 0,2 mol FeCl3, tạo 0,1 mol CuCl2 và 0,2 mol FeCl2. Muối cuối cùng: FeCl2 0,3 mol (38,1 g) và CuCl2 0,1 mol (13,5 g), tổng 51,6 g. Phương án 45,2 g bỏ qua phản ứng của Cu; 58,7 g cộng CuCl2 mà không trừ FeCl3."
  },
  {
    "id": "C12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Biến thiên khối lượng thanh Cu trong dung dịch AgNO3",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhúng thanh Cu nặng 10 g vào 200 mL dung dịch AgNO3 0,5M. Sau khi phản ứng hoàn toàn (Ag bám hết vào thanh), khối lượng thanh là (Cu = 64, Ag = 108):",
    "options": [
      "6,8 g",
      "17,6 g",
      "20,8 g",
      "10,8 g"
    ],
    "correctIndex": 1,
    "hint": "Cu + 2Ag⁺ → Cu²⁺ + 2Ag: khối lượng thanh = 10 - m(Cu tan) + m(Ag bám).",
    "explanation": "n(AgNO3) = 0,2 × 0,5 = 0,1 mol. PTHH: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag, nên n(Cu tan) = 0,05 mol (3,2 g) và n(Ag) = 0,1 mol (10,8 g). Khối lượng thanh sau phản ứng = 10 - 3,2 + 10,8 = 17,6 g (tăng 7,6 g). Phương án 20,8 g quên Cu đã tan; 6,8 g chỉ trừ Cu tan; 10,8 g chỉ là khối lượng Ag bám."
  },
  {
    "id": "C12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu trong môi trường H⁺ và NO3⁻",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho 6,4 g Cu vào 200 mL dung dịch chứa NaNO3 0,2M và HCl 1M, sản phẩm khử duy nhất của N⁺⁵ là NO. Thể tích NO thu được ở đktc là:",
    "options": [
      "0,896 L",
      "2,24 L",
      "1,493 L",
      "0,448 L"
    ],
    "correctIndex": 0,
    "hint": "Dùng phương trình ion: 3Cu + 8H⁺ + 2NO3⁻ → 3Cu²⁺ + 2NO + 4H2O. Xác định chất hết trước.",
    "explanation": "n(Cu) = 0,1 mol; n(NO3⁻) = 0,2 × 0,2 = 0,04 mol; n(H⁺) = 0,2 mol. PT ion: 3Cu + 8H⁺ + 2NO3⁻ → 3Cu²⁺ + 2NO + 4H2O. Tỉ lệ: Cu 0,1/3 = 0,0333; H⁺ 0,2/8 = 0,025; NO3⁻ 0,04/2 = 0,02. NO3⁻ có tỉ lệ nhỏ nhất nên hết trước: n(NO) = n(NO3⁻) = 0,04 mol, V = 0,04 × 22,4 = 0,896 L. Phương án 1,493 L tính theo Cu (0,0667 mol); 2,24 L tính sai theo H⁺; 0,448 L là chia đôi."
  },
  {
    "id": "C12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cấu hình electron của chromium",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cấu hình electron của nguyên tử chromium (Cr, Z = 24) ở trạng thái cơ bản là:",
    "options": [
      "[Ar]3d⁶",
      "[Ar]3d³4s²4p¹",
      "[Ar]3d⁵4s¹",
      "[Ar]3d⁴4s²"
    ],
    "correctIndex": 2,
    "hint": "Cr là trường hợp ngoại lệ: một electron 4s chuyển sang 3d để đạt phân lớp d bán bão hòa.",
    "explanation": "Theo quy tắc, cấu hình dự kiến là [Ar]3d⁴4s², nhưng thực tế một electron ở 4s chuyển sang 3d để phân lớp 3d đạt cấu hình bán bão hòa (3d⁵) bền vững hơn, nên cấu hình đúng là [Ar]3d⁵4s¹. Hiện tượng tương tự xảy ra với Cu: [Ar]3d¹⁰4s¹. Phương án [Ar]3d⁴4s² là cấu hình theo quy tắc nhưng không đúng thực tế; [Ar]3d⁶ không phải cấu hình của Cr."
  },
  {
    "id": "C12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Màu của hợp chất chromium",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dung dịch K2CrO4 có màu:",
    "options": [
      "Vàng",
      "Da cam",
      "Tím",
      "Xanh lục"
    ],
    "correctIndex": 0,
    "hint": "Ion CrO4²⁻ (chromate) có màu khác với ion Cr2O7²⁻ (dichromate).",
    "explanation": "Ion chromate CrO4²⁻ trong dung dịch có màu vàng, còn ion dichromate Cr2O7²⁻ có màu da cam. Hai ion chuyển hóa qua lại theo cân bằng 2CrO4²⁻ + 2H⁺ ⇌ Cr2O7²⁻ + H2O. Ion Cr³⁺ có màu xanh lục (hoặc xanh tím tùy phối tử), còn ion MnO4⁻ có màu tím. Màu da cam là của ion dichromate nên không chọn; màu xanh lục là của Cr³⁺ và màu tím là của MnO4⁻."
  },
  {
    "id": "C12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính lưỡng tính của Cr(OH)3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hydroxide nào sau đây có tính lưỡng tính?",
    "options": [
      "Fe(OH)3",
      "Mg(OH)2",
      "NaOH",
      "Cr(OH)3"
    ],
    "correctIndex": 3,
    "hint": "Hydroxide lưỡng tính tan trong cả acid và dung dịch kiềm mạnh.",
    "explanation": "Cr(OH)3 là hydroxide lưỡng tính: Cr(OH)3 + 3HCl → CrCl3 + 3H2O và Cr(OH)3 + NaOH → NaCrO2 + 2H2O (hoặc tạo Na[Cr(OH)4]). NaOH là base mạnh; Fe(OH)3 và Mg(OH)2 chỉ tan trong acid, không tan trong kiềm. Các hydroxide lưỡng tính thường gặp ở chương trình: Al(OH)3, Zn(OH)2, Cr(OH)3."
  },
  {
    "id": "C12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cân bằng chromate - dichromate",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thêm vài giọt dung dịch H2SO4 loãng vào dung dịch K2CrO4 màu vàng, hiện tượng quan sát được là:",
    "options": [
      "Dung dịch chuyển sang màu da cam",
      "Xuất hiện kết tủa trắng",
      "Dung dịch chuyển sang màu xanh lục",
      "Dung dịch mất màu"
    ],
    "correctIndex": 0,
    "hint": "Xét cân bằng 2CrO4²⁻ + 2H⁺ ⇌ Cr2O7²⁻ + H2O khi tăng nồng độ H⁺.",
    "explanation": "Trong dung dịch tồn tại cân bằng: 2CrO4²⁻ (vàng) + 2H⁺ ⇌ Cr2O7²⁻ (da cam) + H2O. Khi thêm acid, nồng độ H⁺ tăng nên cân bằng chuyển dịch theo chiều thuận, tạo ion dichromate màu da cam. Ngược lại, thêm kiềm sẽ làm dung dịch chuyển về màu vàng. Phản ứng này không phải phản ứng oxi hóa khử (Cr vẫn ở mức +6) nên không tạo Cr³⁺ màu xanh lục."
  },
  {
    "id": "C12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "K2Cr2O7 oxi hóa Fe²⁺",
    "category": "application",
    "difficulty": "medium",
    "question": "Để oxi hóa hết 0,06 mol FeSO4 trong môi trường H2SO4 loãng cần V mL dung dịch K2Cr2O7 0,1M. Giá trị của V là:",
    "options": [
      "50",
      "600",
      "100",
      "200"
    ],
    "correctIndex": 2,
    "hint": "Cr2O7²⁻ + 14H⁺ + 6e → 2Cr³⁺ + 7H2O; Fe²⁺ → Fe³⁺ + 1e. Tỉ lệ Fe²⁺ : Cr2O7²⁻ = 6 : 1.",
    "explanation": "PTHH: K2Cr2O7 + 6FeSO4 + 7H2SO4 → Cr2(SO4)3 + 3Fe2(SO4)3 + K2SO4 + 7H2O. Tỉ lệ n(Fe²⁺) : n(Cr2O7²⁻) = 6 : 1 nên n(K2Cr2O7) = 0,06/6 = 0,01 mol. V = 0,01/0,1 = 0,1 L = 100 mL. Phương án 200 mL ứng với 0,02 mol (chia 3); 600 mL ứng với 0,06 mol (coi tỉ lệ 1 : 1); 50 mL ứng với 0,005 mol."
  },
  {
    "id": "C12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "KMnO4 tác dụng với HCl đặc",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho 15,8 g KMnO4 (M = 158) tác dụng với dung dịch HCl đặc dư. Thể tích khí Cl2 thu được ở đktc là:",
    "options": [
      "5,6 L",
      "3,36 L",
      "11,2 L",
      "2,8 L"
    ],
    "correctIndex": 0,
    "hint": "2KMnO4 + 16HCl → 2KCl + 2MnCl2 + 5Cl2 + 8H2O; n(Cl2) = 2,5 × n(KMnO4).",
    "explanation": "n(KMnO4) = 15,8/158 = 0,1 mol. PTHH: 2KMnO4 + 16HCl → 2KCl + 2MnCl2 + 5Cl2 + 8H2O nên n(Cl2) = 5/2 × 0,1 = 0,25 mol. V = 0,25 × 22,4 = 5,6 L. Kiểm tra bằng electron: Mn⁺⁷ + 5e → Mn²⁺ nhận 0,5 mol e, mỗi Cl2 nhận 2e nên n(Cl2) = 0,5/2 = 0,25 mol. Phương án 2,8 L ứng với 0,125 mol (chia đôi); 11,2 L là nhân đôi; 3,36 L là tính nhầm hệ số."
  },
  {
    "id": "C12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nhiệt phân KMnO4",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhiệt phân hoàn toàn 31,6 g KMnO4 theo phản ứng 2KMnO4 → K2MnO4 + MnO2 + O2. Thể tích O2 thu được ở đktc là:",
    "options": [
      "1,12 L",
      "3,36 L",
      "4,48 L",
      "2,24 L"
    ],
    "correctIndex": 3,
    "hint": "2 mol KMnO4 cho 1 mol O2; n(KMnO4) = 31,6/158.",
    "explanation": "n(KMnO4) = 31,6/158 = 0,2 mol. Theo phương trình, 2 mol KMnO4 sinh 1 mol O2 nên n(O2) = 0,2/2 = 0,1 mol, V = 0,1 × 22,4 = 2,24 L. Đây là phương pháp điều chế oxygen trong phòng thí nghiệm. Phương án 4,48 L ứng với 0,2 mol (quên chia 2); 1,12 L ứng với 0,05 mol; 3,36 L ứng với 0,15 mol."
  },
  {
    "id": "C12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điều chế Cr bằng nhiệt nhôm",
    "category": "application",
    "difficulty": "hard",
    "question": "Điều chế Cr bằng phương pháp nhiệt nhôm từ 15,2 g Cr2O3 (M = 152) với Al dư, hiệu suất phản ứng 80%. Khối lượng Cr thu được là:",
    "options": [
      "10,4 g",
      "8,32 g",
      "13,0 g",
      "5,2 g"
    ],
    "correctIndex": 1,
    "hint": "Cr2O3 + 2Al → Al2O3 + 2Cr; n(Cr) = 2n(Cr2O3); nhân với hiệu suất.",
    "explanation": "n(Cr2O3) = 15,2/152 = 0,1 mol. PTHH: Cr2O3 + 2Al → Al2O3 + 2Cr (nhiệt độ cao). n(Cr lí thuyết) = 2 × 0,1 = 0,2 mol, m = 0,2 × 52 = 10,4 g. Hiệu suất 80% nên m(Cr thực tế) = 10,4 × 0,8 = 8,32 g. Phương án 10,4 g quên hiệu suất; 13,0 g là chia cho hiệu suất; 5,2 g ứng với 0,1 mol (quên hệ số 2)."
  },
  {
    "id": "C12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Hòa tan kết tủa Cr(OH)3 bằng NaOH",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho từ từ dung dịch NaOH 1M vào 100 mL dung dịch CrCl3 1M. Thể tích dung dịch NaOH tối thiểu cần dùng để kết tủa tạo ra tan hoàn toàn là (Cr(OH)3 + NaOH → NaCrO2 + 2H2O):",
    "options": [
      "300 mL",
      "100 mL",
      "200 mL",
      "400 mL"
    ],
    "correctIndex": 3,
    "hint": "Giai đoạn 1: Cr³⁺ + 3OH⁻ → Cr(OH)3. Giai đoạn 2: Cr(OH)3 + OH⁻ → CrO2⁻ + 2H2O. Cộng lượng NaOH của hai giai đoạn.",
    "explanation": "n(CrCl3) = 0,1 mol. Giai đoạn 1: CrCl3 + 3NaOH → Cr(OH)3↓ + 3NaCl cần 0,3 mol NaOH, thu 0,1 mol Cr(OH)3 (kết tủa cực đại). Giai đoạn 2: Cr(OH)3 + NaOH → NaCrO2 + 2H2O cần thêm 0,1 mol NaOH để hòa tan hết kết tủa. Tổng n(NaOH) = 0,4 mol, V = 0,4/1 = 0,4 L = 400 mL. Phương án 300 mL chỉ đủ tạo kết tủa cực đại; 100 mL và 200 mL không đủ."
  },
  {
    "id": "C12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "K2Cr2O7 oxi hóa HCl",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho 29,4 g K2Cr2O7 (M = 294) tác dụng với dung dịch HCl đặc dư theo phản ứng K2Cr2O7 + 14HCl → 2KCl + 2CrCl3 + 3Cl2 + 7H2O. Số mol HCl đóng vai trò chất khử (bị oxi hóa) là:",
    "options": [
      "0,3 mol",
      "0,6 mol",
      "0,7 mol",
      "1,4 mol"
    ],
    "correctIndex": 1,
    "hint": "Chỉ những Cl⁻ biến thành Cl2 mới là chất khử; còn lại là môi trường (tạo muối).",
    "explanation": "n(K2Cr2O7) = 29,4/294 = 0,1 mol. Theo phương trình, 0,1 mol K2Cr2O7 phản ứng với 1,4 mol HCl và tạo 0,3 mol Cl2. Số mol HCl bị oxi hóa = 2 × n(Cl2) = 0,6 mol (mỗi Cl2 chứa 2 Cl⁻ bị oxi hóa), còn 0,8 mol HCl đóng vai trò môi trường để tạo KCl và CrCl3 (0,2 + 0,6). Phương án 1,4 mol là tổng số mol HCl tham gia; 0,3 mol là số mol Cl2; 0,7 mol là chia đôi."
  },
  {
    "id": "C12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Số phối trí của ion phức",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong ion phức [Cu(NH3)4]²⁺, số phối trí của ion trung tâm Cu²⁺ là:",
    "options": [
      "4",
      "1",
      "2",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Số phối trí là số liên kết σ giữa ion trung tâm và các phối tử (mỗi NH3 cho 1 liên kết).",
    "explanation": "Số phối trí là số liên kết σ (cho - nhận) được tạo giữa ion trung tâm và các phối tử. Trong [Cu(NH3)4]²⁺ có 4 phân tử NH3, mỗi phân tử NH3 là phối tử một càng (cho 1 cặp electron từ N), nên Cu²⁺ tạo 4 liên kết cho - nhận. Vậy số phối trí của Cu²⁺ là 4. Phức này có dạng hình vuông phẳng và màu xanh thẫm."
  },
  {
    "id": "C12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Số oxi hóa của ion trung tâm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong ion phức [Fe(CN)6]⁴⁻, số oxi hóa của sắt là:",
    "options": [
      "+4",
      "+2",
      "+3",
      "+6"
    ],
    "correctIndex": 1,
    "hint": "Tổng điện tích ion phức = số oxi hóa của ion trung tâm + tổng điện tích các phối tử (CN⁻ mang điện tích -1).",
    "explanation": "Gọi số oxi hóa của Fe là x. Điện tích ion phức = x + 6 × (-1) = -4 nên x = +2. Vậy ion trung tâm là Fe²⁺. Ion [Fe(CN)6]³⁻ (hexacyanoferrate(III)) có Fe³⁺ và [Fe(CN)6]⁴⁻ (hexacyanoferrate(II)) có Fe²⁺. Cả hai là phức bền, dùng nhận biết Fe²⁺, Fe³⁺ (phức xanh Prussian)."
  },
  {
    "id": "C12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điều kiện của phối tử",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chất nào sau đây không thể đóng vai trò phối tử trong phức chất?",
    "options": [
      "Cl⁻",
      "CH4",
      "H2O",
      "NH3"
    ],
    "correctIndex": 1,
    "hint": "Phối tử phải có cặp electron tự do (hoặc electron π) để cho ion trung tâm.",
    "explanation": "Phối tử là phân tử hoặc ion có cặp electron tự do (hoặc electron π) cho vào orbital trống của ion trung tâm. NH3 (cặp electron trên N), H2O (cặp electron trên O) và Cl⁻ (4 cặp electron) đều có khả năng này. CH4 trong phân tử mọi electron đều tham gia liên kết C-H, không có cặp electron tự do nên không thể làm phối tử."
  },
  {
    "id": "C12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện tích và số phối trí của phức cầu trong",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong hợp chất phức [Co(NH3)6]Cl3, ion phức (cầu trong) có điện tích và số phối trí của Co lần lượt là:",
    "options": [
      "+6 và 3",
      "+3 và 3",
      "+3 và 6",
      "0 và 6"
    ],
    "correctIndex": 2,
    "hint": "NH3 là phối tử trung hòa; ba ion Cl⁻ nằm ở cầu ngoài và cân bằng điện tích của ion phức.",
    "explanation": "Hợp chất [Co(NH3)6]Cl3 phân li thành [Co(NH3)6]³⁺ và 3Cl⁻. Ion phức [Co(NH3)6]³⁺ có điện tích +3 (do 3 ion Cl⁻ cầu ngoài cân bằng). Ion trung tâm Co³⁺ liên kết với 6 phân tử NH3 nên số phối trí là 6. NH3 là phối tử trung hòa nên điện tích của phức bằng đúng điện tích Co³⁺, tức +3."
  },
  {
    "id": "C12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phối tử hai càng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong ion phức [Ni(en)3]²⁺ (en = H2N-CH2-CH2-NH2 là phối tử hai càng, mỗi phân tử en tạo 2 liên kết với ion trung tâm), số phối trí của Ni²⁺ là:",
    "options": [
      "2",
      "3",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Số phối trí = số phối tử × số càng của mỗi phối tử.",
    "explanation": "Phối tử en có hai nguyên tử N đều có cặp electron tự do nên liên kết với ion trung tâm qua hai vị trí (phối tử hai càng). Số phối trí của Ni²⁺ = 3 phối tử × 2 càng = 6. Do đó phức có dạng bát diện. Phương án 3 chỉ là số phối tử, không phải số phối trí; phương án 2 và 8 không khớp với cấu tạo phức."
  },
  {
    "id": "C12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phân li của muối phức",
    "category": "application",
    "difficulty": "medium",
    "question": "Hòa tan 0,1 mol K3[Fe(CN)6] vào nước (phân li hoàn toàn thành ion phức và ion đơn giản, ion phức không phân li tiếp). Tổng số mol các ion thu được là:",
    "options": [
      "0,4 mol",
      "0,1 mol",
      "1,0 mol",
      "0,3 mol"
    ],
    "correctIndex": 0,
    "hint": "K3[Fe(CN)6] → 3K⁺ + [Fe(CN)6]³⁻; ion phức được tính là một ion.",
    "explanation": "K3[Fe(CN)6] → 3K⁺ + [Fe(CN)6]³⁻. Từ 0,1 mol muối tạo 0,3 mol K⁺ và 0,1 mol [Fe(CN)6]³⁻, tổng 0,4 mol ion. Đáp số 1,0 mol là nhầm khi cho ion phức phân li hết thành Fe³⁺ và 6CN⁻ (0,3 + 0,1 + 0,6); 0,1 mol và 0,3 mol chỉ là số mol của một loại ion. Ion phức rất bền nên coi như không phân li."
  },
  {
    "id": "C12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hòa tan Cu(OH)2 bằng dung dịch NH3",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể tích dung dịch NH3 2M tối thiểu cần dùng để hòa tan hết 9,8 g Cu(OH)2 (M = 98) tạo phức [Cu(NH3)4](OH)2 là:",
    "options": [
      "200 mL",
      "50 mL",
      "100 mL",
      "400 mL"
    ],
    "correctIndex": 0,
    "hint": "Cu(OH)2 + 4NH3 → [Cu(NH3)4](OH)2; n(NH3) = 4n(Cu(OH)2).",
    "explanation": "n(Cu(OH)2) = 9,8/98 = 0,1 mol. PTHH: Cu(OH)2 + 4NH3 → [Cu(NH3)4](OH)2. n(NH3) = 4 × 0,1 = 0,4 mol. V(dung dịch NH3 2M) = 0,4/2 = 0,2 L = 200 mL. Phương án 100 mL ứng với 0,2 mol NH3 (coi tỉ lệ 1 : 2); 400 mL ứng với 0,8 mol; 50 mL ứng với 0,1 mol. Nồng độ 2M nghĩa là có 2 mol NH3 trong mỗi lít dung dịch nên V = n/C."
  },
  {
    "id": "C12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lượng muối phức tạo thành",
    "category": "application",
    "difficulty": "hard",
    "question": "Cho dung dịch NH3 dư vào 100 mL dung dịch CuSO4 0,5M, thu được dung dịch chứa phức [Cu(NH3)4]SO4 (M = 228). Khối lượng muối phức thu được (coi toàn bộ Cu²⁺ chuyển thành phức) là:",
    "options": [
      "8,0 g",
      "22,8 g",
      "5,7 g",
      "11,4 g"
    ],
    "correctIndex": 3,
    "hint": "n([Cu(NH3)4]SO4) = n(CuSO4); M = 64 + 4×17 + 96 = 228.",
    "explanation": "n(CuSO4) = 0,1 × 0,5 = 0,05 mol. PTHH tổng: CuSO4 + 4NH3 → [Cu(NH3)4]SO4 nên n(phức) = 0,05 mol. M[Cu(NH3)4]SO4 = 64 + 4 × 17 + 96 = 228 g/mol. m = 0,05 × 228 = 11,4 g. Phương án 8,0 g là khối lượng CuSO4 (0,05 × 160); 22,8 g là nhân đôi; 5,7 g là chia đôi. Phản ứng thực tế có 2 bước: tạo Cu(OH)2 rồi hòa tan thành phức khi NH3 dư."
  },
  {
    "id": "C12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định công thức phức theo Werner",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hợp chất CoCl3·5NH3 khi hòa tan trong nước, cho tác dụng với AgNO3 dư thì cứ 0,1 mol hợp chất tạo ra 0,2 mol AgCl kết tủa. Biết số phối trí của Co³⁺ là 6. Công thức đúng của phức là:",
    "options": [
      "[Co(NH3)5Cl3]",
      "[Co(NH3)5Cl2]Cl",
      "[Co(NH3)5Cl]Cl2",
      "[Co(NH3)5]Cl3"
    ],
    "correctIndex": 2,
    "hint": "Chỉ Cl⁻ ở cầu ngoài (ion tự do) mới tạo kết tủa với Ag⁺; Cl⁻ trong cầu trong là phối tử không bị kết tủa.",
    "explanation": "Mỗi mol hợp chất chỉ tạo 2 mol AgCl nên chỉ có 2 Cl⁻ ở cầu ngoài (ion tự do), còn 1 Cl⁻ nằm trong cầu trong làm phối tử. Co³⁺ có số phối trí 6 nên cầu trong gồm 5 NH3 và 1 Cl⁻: [Co(NH3)5Cl]Cl2. [Co(NH3)5]Cl3 sẽ cho 3 mol AgCl và chỉ có số phối trí 5; [Co(NH3)5Cl2]Cl có số phối trí 7 và cho 1 mol AgCl; [Co(NH3)5Cl3] không phân li ion và không cho kết tủa."
  },
  {
    "id": "C12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hòa tan AgCl trong dung dịch NH3",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hòa tan hoàn toàn 28,7 g AgCl (M = 143,5) bằng lượng vừa đủ dung dịch NH3 theo phản ứng AgCl + 2NH3 → [Ag(NH3)2]Cl, thu được 500 mL dung dịch. Nồng độ mol của ion phức [Ag(NH3)2]⁺ là:",
    "options": [
      "0,8 M",
      "0,1 M",
      "0,2 M",
      "0,4 M"
    ],
    "correctIndex": 3,
    "hint": "Tính n(AgCl) rồi suy ra n(phức) = n(AgCl); C = n/V với V = 0,5 L.",
    "explanation": "n(AgCl) = 28,7/143,5 = 0,2 mol. Theo phương trình, 1 mol AgCl tạo 1 mol phức [Ag(NH3)2]Cl nên n(phức) = 0,2 mol (đồng thời dùng 0,4 mol NH3). Nồng độ = 0,2/0,5 = 0,4 M. Phương án 0,2 M là lấy số mol chia cho 1 L thay vì 0,5 L; 0,8 M là nhân đôi; 0,1 M là chia nhầm. Phản ứng này giải thích vì sao AgCl tan trong dung dịch NH3 còn AgBr, AgI thì không (hoặc tan rất ít)."
  },
  {
    "id": "C12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Khí gây hiệu ứng nhà kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khí nào sau đây là nguyên nhân chính gây hiệu ứng nhà kính?",
    "options": [
      "CO2",
      "N2",
      "Ar",
      "O2"
    ],
    "correctIndex": 0,
    "hint": "Khí này sinh ra khi đốt nhiên liệu hóa thạch và hấp thụ bức xạ hồng ngoại.",
    "explanation": "CO2 (cùng CH4, N2O, hơi nước và CFC) hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra, giữ nhiệt trong khí quyển và làm Trái Đất nóng lên (hiệu ứng nhà kính). CO2 sinh ra chủ yếu do đốt than, dầu, khí và phá rừng. N2, O2 và Ar chiếm phần lớn khí quyển nhưng không hấp thụ bức xạ hồng ngoại đáng kể nên không gây hiệu ứng nhà kính."
  },
  {
    "id": "C12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên nhân mưa acid",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khí nào sau đây là nguyên nhân chính gây ra hiện tượng mưa acid?",
    "options": [
      "SO2",
      "N2",
      "He",
      "CO2"
    ],
    "correctIndex": 0,
    "hint": "Khí này sinh ra khi đốt than, dầu chứa lưu huỳnh và khi nung quặng sulfide.",
    "explanation": "SO2 (cùng các oxide của nitrogen NOx) là nguyên nhân chính gây mưa acid: SO2 + O2 (xúc tác) → SO3, SO3 + H2O → H2SO4; 4NO2 + O2 + 2H2O → 4HNO3. Các acid này hòa tan trong nước mưa làm pH < 5,6. CO2 chỉ làm pH nước mưa khoảng 5,6; N2 và He trơ nên không gây mưa acid."
  },
  {
    "id": "C12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Chất làm suy giảm tầng ozone",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm chất nào sau đây là nguyên nhân chủ yếu làm suy giảm tầng ozone?",
    "options": [
      "N2",
      "CFC (chlorofluorocarbon, freon)",
      "H2O",
      "CO2"
    ],
    "correctIndex": 1,
    "hint": "Các chất này từng dùng làm chất làm lạnh trong tủ lạnh, điều hòa và bình xịt.",
    "explanation": "CFC (như CCl2F2, CCl3F) bị phân hủy bởi tia UV ở tầng bình lưu giải phóng nguyên tử Cl, Cl xúc tác phân hủy O3: Cl + O3 → ClO + O2; ClO + O → Cl + O2. Một nguyên tử Cl có thể phá hủy hàng nghìn phân tử O3. Vì vậy CFC bị cấm theo Nghị định thư Montreal. CO2 gây hiệu ứng nhà kính; N2 và H2O không làm suy giảm tầng ozone."
  },
  {
    "id": "C12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Xử lý nước thải chứa kim loại nặng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hóa chất nào sau đây có thể dùng để loại bỏ các ion kim loại nặng như Hg²⁺, Pb²⁺ trong nước thải?",
    "options": [
      "Dung dịch Na2S (tạo kết tủa sulfide)",
      "Khí Cl2",
      "Dung dịch KNO3",
      "Dung dịch NaCl"
    ],
    "correctIndex": 0,
    "hint": "Muốn tách ion kim loại nặng khỏi dung dịch cần chuyển chúng thành chất không tan.",
    "explanation": "Hg²⁺, Pb²⁺ và nhiều ion kim loại nặng tạo kết tủa sulfide rất ít tan: Pb²⁺ + S²⁻ → PbS↓ (đen), Hg²⁺ + S²⁻ → HgS↓. Kết tủa được lọc bỏ khỏi nước thải. NaCl và KNO3 không tạo kết tủa hữu hiệu với các ion này; Cl2 là chất oxi hóa dùng khử trùng nước, không loại bỏ được kim loại nặng (còn có thể tạo chất độc khác)."
  },
  {
    "id": "C12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Lượng SO2 sinh ra khi đốt than",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 1 tấn than chứa 0,8% lưu huỳnh về khối lượng (S → SO2). Khối lượng SO2 thải vào khí quyển là:",
    "options": [
      "16 kg",
      "8 kg",
      "32 kg",
      "12,8 kg"
    ],
    "correctIndex": 0,
    "hint": "m(S) = 1000 × 0,8% = 8 kg; S + O2 → SO2, n(SO2) = n(S).",
    "explanation": "m(S) = 1000 × 0,008 = 8 kg, n(S) = 8/32 = 0,25 kmol. PTHH: S + O2 → SO2 nên n(SO2) = 0,25 kmol. m(SO2) = 0,25 × 64 = 16 kg. Phương án 8 kg là khối lượng S (quên khối lượng O2 kết hợp); 32 kg là nhân đôi; 12,8 kg là 0,2 kmol (sai số mol). Cần đổi 0,8% thành 0,008 trước khi nhân với 1000 kg than để tính đúng khối lượng lưu huỳnh."
  },
  {
    "id": "C12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Hấp thụ SO2 bằng Ca(OH)2",
    "category": "application",
    "difficulty": "medium",
    "question": "Để hấp thụ hoàn toàn 6,4 kg SO2 trong khí thải theo phản ứng SO2 + Ca(OH)2 → CaSO3 + H2O, khối lượng Ca(OH)2 tối thiểu cần dùng là:",
    "options": [
      "6,4 kg",
      "7,4 kg",
      "14,8 kg",
      "3,7 kg"
    ],
    "correctIndex": 1,
    "hint": "n(SO2) = 6,4/64 = 0,1 kmol; n(Ca(OH)2) = n(SO2).",
    "explanation": "n(SO2) = 6,4/64 = 0,1 kmol. Theo phương trình, n(Ca(OH)2) = n(SO2) = 0,1 kmol, M(Ca(OH)2) = 74 nên m = 0,1 × 74 = 7,4 kg. Phương án 3,7 kg ứng với 0,05 kmol (chia đôi); 14,8 kg ứng với 0,2 kmol (nhân đôi); 6,4 kg chỉ là khối lượng SO2. Đây là nguyên lí của phương pháp khử lưu huỳnh khí thải bằng sữa vôi."
  },
  {
    "id": "C12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Hiện tượng phú dưỡng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu gây hiện tượng phú dưỡng (tảo phát triển quá mức) ở hồ, ao là:",
    "options": [
      "Nước chứa quá nhiều oxygen hòa tan",
      "Nước có pH quá cao do CO2",
      "Nước chứa dư thừa các nguyên tố dinh dưỡng N, P (từ phân bón, nước thải sinh hoạt)",
      "Nước bị nhiễm mặn"
    ],
    "correctIndex": 2,
    "hint": "Tảo cần các muối nitrate, phosphate để phát triển.",
    "explanation": "Phú dưỡng xảy ra khi nước hồ ao nhận dư thừa muối nitrate, phosphate (từ phân bón, chất tẩy rửa, nước thải sinh hoạt và chăn nuôi). Tảo phát triển bùng nổ, khi chết bị vi sinh vật phân hủy tiêu thụ nhiều O2 hòa tan làm nước thiếu oxygen, cá và sinh vật chết hàng loạt, nước bốc mùi. Nước giàu oxygen, nước mặn hoặc CO2 không phải nguyên nhân của hiện tượng này."
  },
  {
    "id": "C12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "CO2 sinh ra khi đốt nhiên liệu và hấp thụ bằng nước vôi",
    "category": "application",
    "difficulty": "hard",
    "question": "Đốt cháy hoàn toàn 11,4 kg octane (C8H18, M = 114) trong động cơ, toàn bộ CO2 sinh ra được hấp thụ hết vào nước vôi trong dư. Khối lượng CaCO3 thu được là:",
    "options": [
      "100 kg",
      "80 kg",
      "40 kg",
      "35,2 kg"
    ],
    "correctIndex": 1,
    "hint": "C8H18 → 8CO2; CO2 + Ca(OH)2 → CaCO3 + H2O. n(CaCO3) = n(CO2).",
    "explanation": "n(C8H18) = 11,4/114 = 0,1 kmol. PTHH: C8H18 + 12,5O2 → 8CO2 + 9H2O nên n(CO2) = 8 × 0,1 = 0,8 kmol (35,2 kg). CO2 + Ca(OH)2 → CaCO3↓ + H2O nên n(CaCO3) = 0,8 kmol, m = 0,8 × 100 = 80 kg. Phương án 35,2 kg là khối lượng CO2; 40 kg ứng với 0,4 kmol (nhầm 4 CO2); 100 kg ứng với 1 kmol CaCO3."
  },
  {
    "id": "C12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Khử SO2 bằng đá vôi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đốt 100 tấn than chứa 1,6% lưu huỳnh. Toàn bộ khí SO2 sinh ra được xử lí bằng đá vôi theo phản ứng 2CaCO3 + 2SO2 + O2 → 2CaSO4 + 2CO2 với hiệu suất 80%. Khối lượng CaCO3 cần dùng là:",
    "options": [
      "10 tấn",
      "4 tấn",
      "5 tấn",
      "6,25 tấn"
    ],
    "correctIndex": 3,
    "hint": "Tính n(S) = n(SO2), n(CaCO3) = n(SO2) rồi chia cho hiệu suất.",
    "explanation": "m(S) = 100 × 0,016 = 1,6 tấn nên n(S) = 1,6/32 = 0,05 (triệu mol), n(SO2) = 0,05. Theo phương trình, n(CaCO3) = n(SO2) = 0,05 triệu mol, m = 0,05 × 100 = 5 tấn (lí thuyết). Hiệu suất 80% nên cần m(CaCO3) = 5/0,8 = 6,25 tấn. Phương án 5 tấn bỏ qua hiệu suất; 4 tấn nhân hiệu suất thay vì chia; 10 tấn là nhân đôi."
  },
  {
    "id": "C12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nước mưa acid và pH",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mẫu nước mưa có pH = 4, giả sử acid chỉ là H2SO4 điện li hoàn toàn thành 2H⁺ và SO4²⁻. Khối lượng H2SO4 có trong 1 m³ (1000 L) nước mưa này là:",
    "options": [
      "0,49 g",
      "9,8 g",
      "4,9 g",
      "49 g"
    ],
    "correctIndex": 2,
    "hint": "[H⁺] = 10⁻⁴ M; tính n(H⁺) trong 1000 L; mỗi H2SO4 cho 2 H⁺.",
    "explanation": "pH = 4 nên [H⁺] = 10⁻⁴ mol/L. Trong 1000 L có n(H⁺) = 10⁻⁴ × 1000 = 0,1 mol. Mỗi phân tử H2SO4 điện li cho 2 H⁺ nên n(H2SO4) = 0,05 mol, m = 0,05 × 98 = 4,9 g. Phương án 9,8 g ứng với 0,1 mol (quên chia 2); 0,49 g và 49 g sai bậc 10. Nước mưa bình thường có pH khoảng 5,6; khi pH < 5,6 gọi là mưa acid."
  },
  {
    "id": "C12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp acid và ester đồng phân tác dụng với NaOH",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho 6 g hỗn hợp gồm CH3COOH và HCOOCH3 (hai chất đồng phân, cùng M = 60) tác dụng vừa đủ với dung dịch NaOH. Khối lượng NaOH đã phản ứng là:",
    "options": [
      "4 g",
      "2 g",
      "6 g",
      "8 g"
    ],
    "correctIndex": 0,
    "hint": "Cả hai chất đều phản ứng với NaOH theo tỉ lệ mol 1 : 1; tính tổng số mol hỗn hợp.",
    "explanation": "Hai chất có cùng M = 60 nên n(hỗn hợp) = 6/60 = 0,1 mol dù tỉ lệ thế nào. CH3COOH + NaOH → CH3COONa + H2O (tỉ lệ 1 : 1); HCOOCH3 + NaOH → HCOONa + CH3OH (tỉ lệ 1 : 1). Vậy n(NaOH) = 0,1 mol, m = 0,1 × 40 = 4 g. Phương án 2 g ứng với 0,05 mol (chia đôi); 8 g là nhân đôi; 6 g là khối lượng hỗn hợp."
  },
  {
    "id": "C12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp glucose và fructose tráng bạc",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho 36 g hỗn hợp glucose và fructose (cùng M = 180) tác dụng với lượng dư AgNO3/NH3 đun nóng. Khối lượng Ag thu được là:",
    "options": [
      "36 g",
      "86,4 g",
      "43,2 g",
      "21,6 g"
    ],
    "correctIndex": 2,
    "hint": "Trong môi trường kiềm, fructose chuyển thành glucose nên cả hai đều cho 2 Ag/phân tử.",
    "explanation": "n(hỗn hợp) = 36/180 = 0,2 mol. Glucose cho 2Ag; fructose trong môi trường kiềm (NH3) chuyển hóa thành glucose và mannose nên cũng cho 2Ag. Vậy n(Ag) = 2 × 0,2 = 0,4 mol, m = 0,4 × 108 = 43,2 g. Phương án 21,6 g ứng với 0,2 mol (coi fructose không tráng bạc hoặc tỉ lệ 1 : 1); 86,4 g là nhân đôi; 36 g là khối lượng hỗn hợp."
  },
  {
    "id": "C12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp amino acid tác dụng với NaOH",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho hỗn hợp gồm 0,1 mol glycine và 0,1 mol alanine tác dụng vừa đủ với dung dịch NaOH. Khối lượng NaOH đã dùng là:",
    "options": [
      "8 g",
      "12 g",
      "16 g",
      "4 g"
    ],
    "correctIndex": 0,
    "hint": "Mỗi amino acid có 1 nhóm -COOH nên phản ứng với 1 NaOH.",
    "explanation": "Mỗi phân tử glycine và alanine đều chứa 1 nhóm -COOH phản ứng với NaOH theo tỉ lệ 1 : 1: H2N-CH2-COOH + NaOH → H2N-CH2-COONa + H2O; H2N-CH(CH3)-COOH + NaOH → H2N-CH(CH3)-COONa + H2O. n(NaOH) = 0,1 + 0,1 = 0,2 mol, m = 0,2 × 40 = 8 g. Phương án 4 g chỉ tính một chất; 16 g là nhân đôi; 12 g là 0,3 mol (sai số mol)."
  },
  {
    "id": "C12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đốt cháy hỗn hợp ester đồng phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Đốt cháy hoàn toàn 14,8 g hỗn hợp hai ester đồng phân HCOOC2H5 và CH3COOCH3 (cùng M = 74) bằng O2 dư. Thể tích CO2 thu được ở đktc là:",
    "options": [
      "4,48 L",
      "13,44 L",
      "8,96 L",
      "6,72 L"
    ],
    "correctIndex": 1,
    "hint": "Hai ester cùng CTPT C3H6O2, nên n(CO2) = 3 × n(hỗn hợp), không phụ thuộc tỉ lệ từng chất.",
    "explanation": "Cả hai ester đều có CTPT C3H6O2 (M = 74) nên n(hỗn hợp) = 14,8/74 = 0,2 mol. C3H6O2 + 3,5O2 → 3CO2 + 3H2O. n(CO2) = 3 × 0,2 = 0,6 mol, V = 0,6 × 22,4 = 13,44 L. Phương án 8,96 L ứng với 0,4 mol; 6,72 L ứng với 0,3 mol (coi 1,5 C/phân tử); 4,48 L ứng với 0,2 mol (coi 1 CO2 mỗi phân tử)."
  },
  {
    "id": "C12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thành phần phần trăm hỗn hợp ester",
    "category": "application",
    "difficulty": "medium",
    "question": "Xà phòng hóa hoàn toàn 14,8 g hỗn hợp X gồm HCOOC2H5 và CH3COOCH3 bằng dung dịch NaOH vừa đủ, thu được 15,0 g hỗn hợp hai muối. Phần trăm khối lượng HCOOC2H5 trong X là:",
    "options": [
      "60%",
      "40%",
      "25%",
      "50%"
    ],
    "correctIndex": 3,
    "hint": "Hai ester cùng M = 74 nên tổng mol là 0,2. Gọi x, y là số mol; muối HCOONa (68) và CH3COONa (82).",
    "explanation": "n(X) = 14,8/74 = 0,2 mol: x + y = 0,2 (x = n(HCOOC2H5), y = n(CH3COOCH3)). Muối: 68x + 82y = 15,0. Thế x = 0,2 - y: 13,6 + 14y = 15,0 nên y = 0,1 mol, x = 0,1 mol. m(HCOOC2H5) = 0,1 × 74 = 7,4 g nên % = 7,4/14,8 × 100% = 50%. Phương án 40% và 60% ứng với (0,08; 0,12 mol) hoặc ngược lại và không thỏa mãn khối lượng muối 15,0 g."
  },
  {
    "id": "C12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp glucose và saccharose",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho 52,2 g hỗn hợp glucose và saccharose tác dụng với lượng dư AgNO3/NH3 đun nóng, thu được 21,6 g Ag. Phần trăm khối lượng saccharose trong hỗn hợp là:",
    "options": [
      "65,5%",
      "34,5%",
      "80,0%",
      "50,0%"
    ],
    "correctIndex": 0,
    "hint": "Chỉ glucose tráng bạc (saccharose không có nhóm -CHO tự do): n(glucose) = n(Ag)/2.",
    "explanation": "n(Ag) = 21,6/108 = 0,2 mol. Chỉ glucose tráng bạc với tỉ lệ 1 : 2 nên n(glucose) = 0,1 mol, m = 18 g. m(saccharose) = 52,2 - 18 = 34,2 g (0,1 mol). % saccharose = 34,2/52,2 × 100% = 65,5%. Phương án 34,5% là phần trăm glucose; 50,0% và 80,0% là các giá trị không khớp số liệu."
  },
  {
    "id": "C12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp chất béo và acid béo",
    "category": "application",
    "difficulty": "medium",
    "question": "Hỗn hợp X gồm 0,1 mol tristearin [(C17H35COO)3C3H5] và 0,1 mol acid stearic (C17H35COOH). Để phản ứng hoàn toàn với X cần tối thiểu bao nhiêu gam NaOH?",
    "options": [
      "8 g",
      "20 g",
      "12 g",
      "16 g"
    ],
    "correctIndex": 3,
    "hint": "Tristearin cần 3 NaOH/mol; acid stearic cần 1 NaOH/mol.",
    "explanation": "Tristearin: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3 nên cần 3 × 0,1 = 0,3 mol NaOH. Acid stearic: C17H35COOH + NaOH → C17H35COONa + H2O nên cần 0,1 mol NaOH. Tổng n(NaOH) = 0,4 mol, m = 0,4 × 40 = 16 g. Phương án 12 g chỉ tính chất béo (0,3 mol); 8 g ứng với 0,2 mol (coi mỗi chất cần 1 NaOH); 20 g ứng với 0,5 mol."
  },
  {
    "id": "C12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp acid và ester tác dụng với NaOH dư",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hỗn hợp X gồm 0,1 mol CH3COOH và 0,1 mol CH3COOC2H5 tác dụng với 250 mL dung dịch NaOH 1M, cô cạn dung dịch sau phản ứng. Khối lượng chất rắn khan thu được là:",
    "options": [
      "18,4 g",
      "10,2 g",
      "26,4 g",
      "16,4 g"
    ],
    "correctIndex": 0,
    "hint": "Cả hai chất đều cho muối CH3COONa với tỉ lệ 1 : 1. Xác định NaOH dư và cộng vào chất rắn.",
    "explanation": "CH3COOH + NaOH → CH3COONa + H2O; CH3COOC2H5 + NaOH → CH3COONa + C2H5OH. Cả hai đều cần 1 mol NaOH nên n(NaOH phản ứng) = 0,2 mol và n(CH3COONa) = 0,2 mol (0,2 × 82 = 16,4 g). n(NaOH ban đầu) = 0,25 mol nên NaOH dư 0,05 mol (2 g). Chất rắn khan gồm CH3COONa và NaOH dư: 16,4 + 2 = 18,4 g (ethanol và nước bay hơi khi cô cạn). Phương án 16,4 g quên NaOH dư; 26,4 g cộng cả 10 g NaOH ban đầu; 10,2 g chỉ tính 0,1 mol muối cộng NaOH dư."
  },
  {
    "id": "C12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp peptide thủy phân trong kiềm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hỗn hợp X gồm 0,1 mol Gly-Ala (M = 146) và 0,1 mol Gly-Gly (M = 132) tác dụng vừa đủ với dung dịch NaOH. Khối lượng muối thu được là:",
    "options": [
      "43,8 g",
      "36,6 g",
      "40,2 g",
      "27,8 g"
    ],
    "correctIndex": 2,
    "hint": "Mỗi đipeptide + 2NaOH → 2 muối + H2O. Dùng bảo toàn khối lượng (trừ nước tạo thành).",
    "explanation": "Mỗi mol đipeptide tác dụng 2 mol NaOH và tạo 1 mol H2O. n(NaOH) = 2 × 0,2 = 0,4 mol (16 g); n(H2O) = 0,2 mol (3,6 g). m(X) = 14,6 + 13,2 = 27,8 g. Bảo toàn khối lượng: m(muối) = 27,8 + 16 - 3,6 = 40,2 g. Kiểm tra: n(Gly-Na) = 0,1 + 0,2 = 0,3 mol (29,1 g), n(Ala-Na) = 0,1 mol (11,1 g), tổng 40,2 g. Phương án 43,8 g quên trừ nước; 27,8 g chỉ là khối lượng peptide; 36,6 g trừ nước hai lần."
  },
  {
    "id": "C12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hidro hóa hỗn hợp chất béo rồi xà phòng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hidro hóa hoàn toàn hỗn hợp gồm 0,1 mol triolein và 0,1 mol tristearin (xúc tác Ni, nhiệt độ), sau đó xà phòng hóa hoàn toàn sản phẩm bằng NaOH vừa đủ. Khối lượng muối thu được là (C17H35COONa = 306):",
    "options": [
      "91,8 g",
      "275,4 g",
      "183,6 g",
      "183,0 g"
    ],
    "correctIndex": 2,
    "hint": "Triolein + 3H2 → tristearin; sau hidro hóa chỉ còn tristearin. Đếm tổng số mol tristearin rồi số mol muối.",
    "explanation": "Hidro hóa: (C17H33COO)3C3H5 + 3H2 → (C17H35COO)3C3H5, nên 0,1 mol triolein thành 0,1 mol tristearin. Tổng n(tristearin) = 0,2 mol. Xà phòng hóa: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3 nên n(muối) = 3 × 0,2 = 0,6 mol, m = 0,6 × 306 = 183,6 g. Phương án 183,0 g là tổng muối khi không hidro hóa (0,3 mol oleate 304 + 0,3 mol stearate 306); 91,8 g chỉ tính 0,3 mol stearate; 275,4 g ứng với 0,9 mol."
  },
  {
    "id": "C12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết ester",
    "category": "exam",
    "difficulty": "easy",
    "question": "Chất nào sau đây là ester?",
    "options": [
      "CH3COOH",
      "C2H5OH",
      "CH3COOC2H5",
      "CH3CHO"
    ],
    "correctIndex": 2,
    "hint": "Ester có nhóm chức -COO- nối hai gốc hydrocarbon (RCOOR').",
    "explanation": "CH3COOC2H5 (ethyl acetate) có nhóm chức -COO- nối gốc CH3CO- với gốc C2H5-, thuộc loại ester. CH3COOH là carboxylic acid (-COOH), C2H5OH là alcohol (-OH), CH3CHO là aldehyde (-CHO). Công thức chung của ester đơn chức no là RCOOR' và CnH2nO2. Ester thường có mùi thơm đặc trưng của hoa quả chín."
  },
  {
    "id": "C12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đồng phân của glucose",
    "category": "exam",
    "difficulty": "easy",
    "question": "Chất nào sau đây là đồng phân của glucose?",
    "options": [
      "Fructose",
      "Tinh bột",
      "Cellulose",
      "Saccharose"
    ],
    "correctIndex": 0,
    "hint": "Đồng phân có cùng CTPT C6H12O6 nhưng khác cấu tạo.",
    "explanation": "Glucose và fructose có cùng CTPT C6H12O6 nhưng khác cấu tạo (glucose có nhóm -CHO, fructose có nhóm C=O ở C2) nên là đồng phân của nhau. Saccharose có CTPT C12H22O11 còn tinh bột và cellulose có CTPT (C6H10O5)n, khác CTPT với glucose. Fructose chuyển hóa được thành glucose trong môi trường kiềm nhờ cân bằng qua dạng enediol."
  },
  {
    "id": "C12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất vật lí của kim loại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Kim loại nào sau đây có tính dẫn điện tốt nhất trong các kim loại?",
    "options": [
      "Ag",
      "Au",
      "Al",
      "Cu"
    ],
    "correctIndex": 0,
    "hint": "Thứ tự dẫn điện giảm dần: Ag, Cu, Au, Al, Fe.",
    "explanation": "Độ dẫn điện của kim loại giảm dần theo thứ tự: Ag > Cu > Au > Al > Fe. Bạc dẫn điện tốt nhất nhưng đắt nên trong thực tế dây dẫn điện thường làm từ Cu hoặc Al. Cần ghi nhớ thứ tự này vì thường gặp trong các câu hỏi nhận biết ở đề thi tốt nghiệp. Au dẫn điện kém hơn Cu và Ag nên không phải đáp án."
  },
  {
    "id": "C12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thủy phân ester tính khối lượng alcohol",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thủy phân hoàn toàn 8,8 g ethyl acetate bằng dung dịch NaOH dư. Khối lượng ethanol thu được là:",
    "options": [
      "4,6 g",
      "9,2 g",
      "2,3 g",
      "8,2 g"
    ],
    "correctIndex": 0,
    "hint": "CH3COOC2H5 + NaOH → CH3COONa + C2H5OH; n(ethanol) = n(ester).",
    "explanation": "n(CH3COOC2H5) = 8,8/88 = 0,1 mol. PTHH: CH3COOC2H5 + NaOH → CH3COONa + C2H5OH nên n(C2H5OH) = 0,1 mol. m(C2H5OH) = 0,1 × 46 = 4,6 g. Phương án 8,2 g là khối lượng CH3COONa; 2,3 g ứng với 0,05 mol; 9,2 g ứng với 0,2 mol (nhân đôi). Chú ý NaOH dư không ảnh hưởng đến lượng ethanol vì ester đã phản ứng hết."
  },
  {
    "id": "C12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chứng minh nhóm -CHO trong glucose",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phản ứng nào sau đây chứng minh phân tử glucose có nhóm chức aldehyde (-CHO)?",
    "options": [
      "Phản ứng với dung dịch AgNO3/NH3 tạo kết tủa Ag",
      "Phản ứng với Na giải phóng H2",
      "Phản ứng với acid CH3COOH tạo ester",
      "Phản ứng với Cu(OH)2 ở nhiệt độ thường tạo dung dịch xanh lam"
    ],
    "correctIndex": 0,
    "hint": "Nhóm -CHO bị oxi hóa nhẹ (Tollens), còn các phản ứng kia chỉ chứng minh nhóm -OH.",
    "explanation": "Phản ứng tráng bạc (AgNO3/NH3) và phản ứng với Cu(OH)2 khi đun nóng cho kết tủa Cu2O đỏ gạch chứng minh nhóm -CHO có tính khử. Các phản ứng với Cu(OH)2 ở nhiệt độ thường (tạo phức xanh lam), với Na, với acid tạo ester chỉ chứng minh trong phân tử có nhiều nhóm -OH. Vì vậy chỉ phản ứng tráng bạc chứng minh nhóm -CHO."
  },
  {
    "id": "C12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất lưỡng tính của amino acid",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chất nào sau đây tác dụng được với cả dung dịch NaOH và dung dịch HCl?",
    "options": [
      "H2N-CH2-COOH",
      "CH3COOH",
      "CH3NH2",
      "C6H5NH2"
    ],
    "correctIndex": 0,
    "hint": "Cần chất vừa có nhóm acid (-COOH) vừa có nhóm base (-NH2).",
    "explanation": "Glycine H2N-CH2-COOH có nhóm -COOH (phản ứng với NaOH) và nhóm -NH2 (phản ứng với HCl) nên lưỡng tính: H2N-CH2-COOH + NaOH → H2N-CH2-COONa + H2O; H2N-CH2-COOH + HCl → ClH3N-CH2-COOH. CH3NH2 và C6H5NH2 là base chỉ phản ứng với HCl; CH3COOH là acid chỉ phản ứng với NaOH."
  },
  {
    "id": "C12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Điện phân dung dịch CuCl2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điện phân dung dịch CuCl2 (điện cực trơ) đến khi ở anode thu được 2,24 L khí (đktc). Khối lượng Cu thu được ở catode là:",
    "options": [
      "6,4 g",
      "2,24 g",
      "3,2 g",
      "12,8 g"
    ],
    "correctIndex": 0,
    "hint": "Ở anode: 2Cl⁻ → Cl2 + 2e; catode: Cu²⁺ + 2e → Cu; n(Cu) = n(Cl2).",
    "explanation": "CuCl2 → Cu + Cl2 (điện phân). n(Cl2) = 2,24/22,4 = 0,1 mol; theo phương trình n(Cu) = n(Cl2) = 0,1 mol (số electron ở hai điện cực bằng nhau). m(Cu) = 0,1 × 64 = 6,4 g. Phương án 3,2 g ứng với 0,05 mol; 12,8 g ứng với 0,2 mol; 2,24 g chỉ là số liệu thể tích."
  },
  {
    "id": "C12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với HNO3 loãng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho 2,8 g Fe tác dụng với dung dịch HNO3 loãng dư, sản phẩm khử duy nhất là NO. Thể tích NO thu được ở đktc là:",
    "options": [
      "0,56 L",
      "1,12 L",
      "1,68 L",
      "2,24 L"
    ],
    "correctIndex": 1,
    "hint": "Fe lên Fe³⁺ (nhường 3e); N⁺⁵ + 3e → N⁺² (NO).",
    "explanation": "n(Fe) = 2,8/56 = 0,05 mol. Fe → Fe³⁺ + 3e nên nhường 0,15 mol e. N⁺⁵ + 3e → N⁺² (NO) nên n(NO) = 0,15/3 = 0,05 mol. V = 0,05 × 22,4 = 1,12 L. PTHH: Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O. Phương án 0,56 L ứng với 0,025 mol; 2,24 L ứng với 0,1 mol; 1,68 L ứng với 0,075 mol."
  },
  {
    "id": "C12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thủy phân đipeptide trong acid",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thủy phân hoàn toàn 14,6 g đipeptide Gly-Ala (M = 146) trong dung dịch HCl dư. Khối lượng muối thu được là:",
    "options": [
      "21,9 g",
      "16,4 g",
      "23,7 g",
      "25,5 g"
    ],
    "correctIndex": 2,
    "hint": "Gly-Ala + H2O + 2HCl → muối Gly·HCl + muối Ala·HCl. Cộng khối lượng nước và HCl phản ứng.",
    "explanation": "n(Gly-Ala) = 14,6/146 = 0,1 mol. PTHH: Gly-Ala + H2O + 2HCl → ClH3N-CH2-COOH + ClH3N-CH(CH3)-COOH. n(H2O) = 0,1 mol (1,8 g), n(HCl) = 0,2 mol (7,3 g). m(muối) = 14,6 + 1,8 + 7,3 = 23,7 g. Kiểm tra: 0,1 × 111,5 + 0,1 × 125,5 = 11,15 + 12,55 = 23,7 g. Phương án 21,9 g quên nước; 25,5 g cộng 2 phân tử nước; 16,4 g bỏ HCl."
  },
  {
    "id": "C12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn mòn điện hóa của sắt trong các cặp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho các cặp kim loại tiếp xúc nhau cùng nhúng trong dung dịch NaCl: (1) Fe–Zn, (2) Fe–Cu, (3) Fe–Sn, (4) Fe–Mg. Số cặp trong đó Fe bị ăn mòn điện hóa (Fe là cực âm) là:",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "hint": "So sánh thế điện cực: Fe (-0,44 V) với Zn (-0,76), Cu (+0,34), Sn (-0,14), Mg (-2,37). Fe bị ăn mòn khi nó hoạt động hơn kim loại kia.",
    "explanation": "Trong cặp tiếp xúc, kim loại hoạt động hơn (thế thấp hơn) bị ăn mòn. Với Fe–Cu (Cu +0,34 V) và Fe–Sn (Sn -0,14 V): Fe (-0,44 V) hoạt động hơn nên Fe bị ăn mòn. Với Fe–Zn (Zn -0,76 V) và Fe–Mg (Mg -2,37 V): Zn và Mg hoạt động hơn nên chính chúng bị ăn mòn, Fe được bảo vệ. Vậy có 2 cặp: (2) và (3)."
  },
  {
    "id": "C12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định CTPT ester qua phản ứng đốt cháy",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đốt cháy hoàn toàn 0,1 mol một ester no, đơn chức, mạch hở X thu được 0,4 mol CO2. Công thức phân tử của X là:",
    "options": [
      "C5H10O2",
      "C4H8O2",
      "C3H6O2",
      "C2H4O2"
    ],
    "correctIndex": 1,
    "hint": "Ester no đơn chức có dạng CnH2nO2; số C = n(CO2)/n(ester).",
    "explanation": "Số nguyên tử C của X = n(CO2)/n(X) = 0,4/0,1 = 4. Ester no, đơn chức, mạch hở có CTPT CnH2nO2 với n = 4, nên X là C4H8O2. Kiểm tra: C4H8O2 + 5O2 → 4CO2 + 4H2O. Các phương án khác có số C lần lượt là 3, 5 và 2 nên cho 0,3; 0,5 và 0,2 mol CO2. Số C chính là n(CO2) chia cho n(ester) vì mọi nguyên tử C đều chuyển hết thành CO2 (bảo toàn nguyên tố C)."
  },
  {
    "id": "C12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với HCl",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hòa tan hoàn toàn 5,6 g Fe vào dung dịch HCl dư. Thể tích khí H2 thu được ở đktc là:",
    "options": [
      "1,12 L",
      "3,36 L",
      "2,24 L",
      "4,48 L"
    ],
    "correctIndex": 2,
    "hint": "Fe + 2HCl → FeCl2 + H2 (Fe lên Fe²⁺).",
    "explanation": "n(Fe) = 5,6/56 = 0,1 mol. PTHH: Fe + 2HCl → FeCl2 + H2 nên n(H2) = n(Fe) = 0,1 mol, V = 0,1 × 22,4 = 2,24 L. Phương án 3,36 L ứng với 0,15 mol (coi Fe lên Fe³⁺ và sinh 1,5 H2, sai vì HCl chỉ oxi hóa Fe lên Fe²⁺); 1,12 L ứng với 0,05 mol; 4,48 L ứng với 0,2 mol."
  },
  {
    "id": "C12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Kim loại kiềm tác dụng với nước",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho 2,3 g Na tác dụng hoàn toàn với nước dư. Thể tích khí H2 thu được ở đktc là:",
    "options": [
      "2,24 L",
      "1,12 L",
      "4,48 L",
      "0,56 L"
    ],
    "correctIndex": 1,
    "hint": "2Na + 2H2O → 2NaOH + H2; n(H2) = n(Na)/2.",
    "explanation": "n(Na) = 2,3/23 = 0,1 mol. PTHH: 2Na + 2H2O → 2NaOH + H2 nên n(H2) = 0,1/2 = 0,05 mol, V = 0,05 × 22,4 = 1,12 L. Phương án 2,24 L ứng với 0,1 mol (quên chia 2); 0,56 L ứng với 0,025 mol; 4,48 L ứng với 0,2 mol. Na là kim loại kiềm nên phản ứng mạnh với nước, tạo dung dịch NaOH có tính base mạnh."
  },
  {
    "id": "C12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp Fe và Cu tác dụng với HNO3 loãng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hỗn hợp gồm 5,6 g Fe và 9,6 g Cu vào dung dịch HNO3 loãng dư, sản phẩm khử duy nhất là NO. Thể tích NO thu được ở đktc là:",
    "options": [
      "6,72 L",
      "2,24 L",
      "3,36 L",
      "4,48 L"
    ],
    "correctIndex": 3,
    "hint": "Fe → Fe³⁺ (3e), Cu → Cu²⁺ (2e); tổng electron nhường = tổng electron N⁺⁵ nhận (3e mỗi NO).",
    "explanation": "n(Fe) = 0,1 mol nhường 0,3 mol e (lên Fe³⁺ vì HNO3 dư). n(Cu) = 0,15 mol nhường 0,3 mol e. Tổng electron nhường = 0,6 mol. N⁺⁵ + 3e → N⁺² nên n(NO) = 0,6/3 = 0,2 mol, V = 0,2 × 22,4 = 4,48 L. Phương án 3,36 L ứng với 0,15 mol (chỉ tính Fe lên Fe²⁺ hoặc thiếu electron); 6,72 L ứng với 0,3 mol; 2,24 L ứng với 0,1 mol."
  },
  {
    "id": "C12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "pH sau điện phân NaCl có màng ngăn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điện phân 200 mL dung dịch NaCl (điện cực trơ, có màng ngăn) với cường độ dòng điện 9,65 A trong 1000 giây (NaCl còn dư). Coi thể tích dung dịch không đổi, pH của dung dịch sau điện phân là (lg 2 ≈ 0,3):",
    "options": [
      "12,7",
      "14,0",
      "13,0",
      "13,7"
    ],
    "correctIndex": 3,
    "hint": "n(e) = I·t/F; mỗi mol electron ở catode tạo 1 mol OH⁻ (2H2O + 2e → H2 + 2OH⁻).",
    "explanation": "n(e) = 9,65 × 1000/96 500 = 0,1 mol. Ở catode 2H2O + 2e → H2 + 2OH⁻ nên n(OH⁻) = n(e) = 0,1 mol. [OH⁻] = 0,1/0,2 = 0,5 M, pOH = -lg 0,5 = 0,3 nên pH = 14 - 0,3 = 13,7. Phương án 13,0 ứng với [OH⁻] = 0,1 M (quên chia thể tích 0,2 L); 12,7 ứng với [OH⁻] = 0,05 M; 14,0 ứng với [OH⁻] = 1 M."
  },
  {
    "id": "C12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Điều chế PVC từ ethylene theo hiệu suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để sản xuất 125 kg PVC từ ethylene (C2H4 → CH2=CHCl → PVC) với hiệu suất chung cả quá trình là 50% và coi mỗi phân tử C2H4 tạo một mắt xích PVC, khối lượng ethylene cần dùng là:",
    "options": [
      "112 kg",
      "224 kg",
      "56 kg",
      "62,5 kg"
    ],
    "correctIndex": 0,
    "hint": "n(mắt xích PVC) = n(C2H4 phản ứng); chia cho hiệu suất để tìm lượng C2H4 cần dùng.",
    "explanation": "M(mắt xích PVC) = 62,5 nên n(PVC) = 125/62,5 = 2 kmol. Một C2H4 tạo một mắt xích PVC nên n(C2H4 lí thuyết) = 2 kmol (56 kg). Hiệu suất chung 50% nên n(C2H4 cần dùng) = 2/0,5 = 4 kmol, m = 4 × 28 = 112 kg. Phương án 56 kg bỏ qua hiệu suất; 224 kg là chia hiệu suất hai lần (nhầm); 62,5 kg là khối lượng mắt xích 1 kmol."
  },
  {
    "id": "C12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Thủy phân tripeptide trong NaOH dư",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thủy phân hoàn toàn 0,1 mol tripeptide Ala-Ala-Gly bằng 400 mL dung dịch NaOH 1M, sau phản ứng cô cạn dung dịch. Khối lượng chất rắn khan thu được là (Ala-Na = 111, Gly-Na = 97):",
    "options": [
      "31,9 g",
      "35,9 g",
      "37,7 g",
      "34,1 g"
    ],
    "correctIndex": 1,
    "hint": "Tripeptide + 3NaOH → 3 muối + H2O. Xác định NaOH dư rồi cộng vào khối lượng muối.",
    "explanation": "Ala-Ala-Gly + 3NaOH → 2Ala-Na + Gly-Na + H2O. n(NaOH phản ứng) = 0,3 mol; n(NaOH ban đầu) = 0,4 mol nên NaOH dư 0,1 mol (4 g). Muối: 0,2 × 111 = 22,2 g (Ala-Na) và 0,1 × 97 = 9,7 g (Gly-Na) tổng 31,9 g. Chất rắn khan = 31,9 + 4 = 35,9 g. Phương án 31,9 g quên NaOH dư; 37,7 g cộng thêm khối lượng nước; 34,1 g trừ thêm nước một lần nữa."
  },
  {
    "id": "C12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp Mg và Fe tác dụng với AgNO3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hỗn hợp gồm 0,1 mol Mg và 0,1 mol Fe vào 300 mL dung dịch AgNO3 1M. Sau khi phản ứng hoàn toàn, khối lượng chất rắn thu được là:",
    "options": [
      "32,4 g",
      "35,2 g",
      "38,0 g",
      "43,2 g"
    ],
    "correctIndex": 1,
    "hint": "Mg phản ứng trước với Ag⁺, sau đó mới tới Fe. Fe có thể dư hay hết tùy lượng Ag⁺ còn lại.",
    "explanation": "n(Ag⁺) = 0,3 mol. Mg phản ứng trước: Mg + 2Ag⁺ → Mg²⁺ + 2Ag, dùng 0,2 mol Ag⁺ và tạo 0,2 mol Ag. Ag⁺ còn 0,1 mol phản ứng với Fe: Fe + 2Ag⁺ → Fe²⁺ + 2Ag, Fe phản ứng 0,05 mol, tạo 0,1 mol Ag, Fe dư 0,05 mol (2,8 g). Tổng n(Ag) = 0,3 mol (32,4 g). Chất rắn = 32,4 + 2,8 = 35,2 g. Phương án 32,4 g quên Fe dư; 38,0 g coi 0,1 mol Fe (5,6 g) còn nguyên; 43,2 g tính 0,4 mol Ag."
  },
  {
    "id": "C12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xà phòng hóa chất béo bằng bảo toàn khối lượng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Xà phòng hóa hoàn toàn 17,24 g một chất béo (triglyceride) X bằng dung dịch NaOH, cần dùng 0,06 mol NaOH, thu được 0,02 mol glycerol. Khối lượng muối (xà phòng) thu được là (glycerol = 92):",
    "options": [
      "17,8 g",
      "19,64 g",
      "21,48 g",
      "15,4 g"
    ],
    "correctIndex": 0,
    "hint": "Bảo toàn khối lượng: m(chất béo) + m(NaOH) = m(muối) + m(glycerol).",
    "explanation": "Chất béo + 3NaOH → muối + glycerol. m(NaOH) = 0,06 × 40 = 2,4 g; m(glycerol) = 0,02 × 92 = 1,84 g. Bảo toàn khối lượng: m(muối) = 17,24 + 2,4 - 1,84 = 17,8 g. Phương án 19,64 g quên trừ glycerol; 15,4 g quên cộng NaOH (17,24 - 1,84); 21,48 g cộng nhầm cả glycerol. Số mol NaOH gấp 3 lần số mol glycerol (0,06 = 3 × 0,02) khớp với cấu tạo triglyceride."
  },
  {
    "id": "C12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Amino acid trong dung dịch HCl rồi NaOH",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho 0,1 mol lysine (H2N[CH2]4CH(NH2)COOH) vào 200 mL dung dịch HCl 1M thu được dung dịch X. Dung dịch X tác dụng vừa đủ với V mL dung dịch NaOH 1M. Giá trị của V là:",
    "options": [
      "300",
      "200",
      "100",
      "400"
    ],
    "correctIndex": 0,
    "hint": "NaOH phản ứng với nhóm -COOH của lysine và toàn bộ HCl ban đầu (HCl dùng để tạo muối amoni hoặc còn dư đều bị NaOH trung hòa).",
    "explanation": "Lysine có 2 nhóm -NH2 và 1 nhóm -COOH. n(HCl) = 0,2 mol đúng bằng 2 × n(Lys) nên hai nhóm -NH2 đều nhận H⁺ tạo muối: Lys + 2HCl → (ClH3N)2R-COOH. Khi cho X tác dụng với NaOH: 2 nhóm -NH3Cl cần 2 mol NaOH và nhóm -COOH cần 1 mol NaOH, tổng 3 mol NaOH cho mỗi mol lysine. n(NaOH) = 3 × 0,1 = 0,3 mol (hoặc = n(COOH) + n(HCl) = 0,1 + 0,2), V = 300 mL."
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
