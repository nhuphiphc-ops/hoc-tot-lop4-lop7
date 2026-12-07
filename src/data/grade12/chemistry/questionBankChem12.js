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
    "explanation": "Bước 1: Dạng bài hiệu suất este hóa: CH3COOH + CH3OH ⇄ CH3COOCH3 + H2O (H2SO4 đặc, to). Methanol dư nên tính theo acid; hiệu suất nhân vào lượng sản phẩm lí thuyết.\nBước 2: n(CH3COOH) = 60/60 = 1 mol. Tỉ lệ 1 : 1 nên n(ester) lí thuyết = 1 mol. Với H = 75%: n(ester) thực tế = 1 × 0.75 = 0.75 mol.\nBước 3: m(CH3COOCH3) = 0.75 × 74 = 55.5 g, khớp với giá trị 55.5 g.\nKiểm tra: khối lượng lí thuyết = 74 g; 75% của 74 = 55.5 g. Kết quả nhỏ hơn 74 g nên hợp lí.\nLỗi thường gặp: kết quả 74 g là quên nhân hiệu suất (coi H = 100%); 44 g và 37 g ứng với H khoảng 60% và 50%, không khớp dữ kiện 75%.\nMẹo: m(ester thực tế) = n(chất giới hạn) × M(ester) × H%. Bấm máy 60/60×74×0.75."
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
    "explanation": "Bước 1: Thủy phân ethyl acetate trong môi trường acid: CH3COOC2H5 + H2O → CH3COOH + C2H5OH. Đề nói \"hoàn toàn\" nên tính theo tỉ lệ 1 : 1 (không xét cân bằng thuận nghịch).\nBước 2: n(CH3COOC2H5) = 44/88 = 0.5 mol. Theo phương trình, n(CH3COOH) = n(ester) = 0.5 mol.\nBước 3: m(CH3COOH) = 0.5 × 60 = 30 g, khớp với giá trị 30 g.\nKiểm tra: bảo toàn khối lượng: 44 + 9 (0.5 mol H2O) = 53 g = 30 g acid + 23 g ethanol (0.5 × 46). Hai vế đều bằng 53 g.\nLỗi thường gặp: kết quả 60 g là coi n(ester) = 1 mol (quên chia cho 88); 15 g ứng với 0.25 mol; 45 g ứng với 0.75 mol, đều sai số mol ban đầu.\nMẹo: ester đơn chức thủy phân luôn cho acid và alcohol cùng số mol với ester."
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
    "explanation": "Bước 1: Xà phòng hóa (phản ứng một chiều): C2H5COOCH3 + NaOH → C2H5COONa + CH3OH, tỉ lệ ester : NaOH : muối = 1 : 1 : 1.\nBước 2: n(ester) = 44/88 = 0.5 mol, NaOH vừa đủ nên n(C2H5COONa) = 0.5 mol.\nBước 3: m(C2H5COONa) = 0.5 × 96 = 48 g, khớp với giá trị 48 g.\nKiểm tra bảo toàn khối lượng: 44 + 0.5×40 = 64 g = 48 g muối + 0.5×32 = 16 g methanol. Hai vế đều bằng 64 g.\nLỗi thường gặp: kết quả 96 g ứng với 1 mol muối (quên chia 88 khi tính n(ester)); 24 g ứng với 0.25 mol; 36 g ứng với 0.375 mol, đều không khớp 0.5 mol.\nMẹo: tên muối lấy gốc acid của ester (propanoate), alcohol lấy từ gốc R'. M(muối) = M(RCOO) + 23."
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
    "explanation": "Bước 1: Độ bất bão hòa của hợp chất CxHyOz (không có N, halogen): DBE = (2x + 2 - y)/2. Oxygen không đưa vào công thức. DBE = tổng số liên kết π + số vòng.\nBước 2: C5H8O2 có x = 5, y = 8: DBE = (2×5 + 2 - 8)/2 = 4/2 = 2.\nBước 3: Đối chiếu cấu tạo CH2=CH-COOC2H5: có 1 liên kết đôi C=C và 1 liên kết đôi C=O của nhóm ester, tổng 2 liên kết π, không có vòng nên DBE = 2. Kết quả khớp.\nLoại trừ: DBE = 1 chỉ đếm một liên kết π; DBE = 3 là đếm thừa; DBE = 0 chỉ đúng với hợp chất no mạch hở (như ancol, ether no).\nMẹo: ester no đơn chức mạch hở CnH2nO2 có DBE = 1 (chỉ C=O). Thêm mỗi C=C thì DBE tăng 1."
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
    "explanation": "Bước 1: Ester đơn chức C4H8O2 có DBE = 1 (chỉ có C=O), công thức RCOOR'. Liệt kê có hệ thống theo gốc acid RCOO- (tổng C của R và R' là 3).\nBước 2: Acid formic (R = H) thì R' có 3 C: n-propyl và isopropyl nên HCOOCH2CH2CH3 và HCOOCH(CH3)2 (2 đồng phân). Acid acetic (R = CH3) thì R' = C2H5: CH3COOC2H5 (1 đồng phân). Acid propanoic (R = C2H5) thì R' = CH3: C2H5COOCH3 (1 đồng phân).\nBước 3: Tổng = 2 + 1 + 1 = 4 đồng phân ester.\nLoại trừ: kết quả 3 là quên đồng phân isopropyl; kết quả 5 là đếm nhầm cả acid butanoic và acid 2-methylpropanoic (cùng CTPT nhưng là acid, không phải ester); kết quả 2 là bỏ sót nhiều nhóm.\nMẹo: số đồng phân ester của C2H4O2, C3H6O2, C4H8O2, C5H10O2 lần lượt là 1, 2, 4, 9. Nên ghi nhớ vì rất hay gặp."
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
    "explanation": "Bước 1: Vinyl acetate CH3COOCH=CH2 thủy phân cho acid CH3COOH và enol CH2=CHOH. Enol không bền, chuyển vị (tautomer hóa) thành aldehyde CH3CHO.\nBước 2: n(CH3COOCH=CH2) = 86/86 = 1 mol. Theo phương trình CH3COOCH=CH2 + H2O → CH3COOH + CH3CHO, n(CH3CHO) = 1 mol.\nBước 3: m(CH3CHO) = 1 × 44 = 44 g, khớp với giá trị 44 g.\nKiểm tra bảo toàn khối lượng: 86 + 18 = 104 g = 60 g CH3COOH + 44 g CH3CHO. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 60 g là khối lượng acetic acid (sản phẩm còn lại); 86 g là khối lượng ester ban đầu; 42 g là tính sai khối lượng mol của aldehyde.\nMẹo: ester dạng RCOOCH=CH2 thủy phân cho aldehyde CH3CHO; ester RCOOC6H5 (phenyl) cho muối phenol và cần 2 NaOH."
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
    "explanation": "Bước 1: Ester là dẫn xuất của carboxylic acid khi thay -OH của nhóm -COOH bằng -OR'. Công thức chung ester đơn chức: RCOOR'.\nBước 2: Nhóm chức đặc trưng của ester là nhóm -COO- (viết đầy đủ -C(=O)-O-), nối gốc acid R với gốc alcohol R'. Nhóm này không còn H linh động của acid.\nBước 3: Loại trừ: -COOH là nhóm carboxyl của acid; -OH là nhóm hydroxyl của alcohol (hoặc phenol); -CHO là nhóm aldehyde.\nMẹo ghi nhớ: ester có mùi thơm đặc trưng (isoamyl acetate mùi chuối chín, ethyl butyrate mùi dứa), nhẹ hơn nước và ít tan. Khi gặp câu hỏi nhóm chức, hãy nhìn có \"O\" ở giữa hai gốc hydrocarbon cùng C=O hay không."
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
    "explanation": "Bước 1: Xà phòng hóa ethyl formate: HCOOC2H5 + NaOH → HCOONa + C2H5OH. Ester đơn chức (không phải ester của phenol) phản ứng với NaOH theo tỉ lệ 1 : 1.\nBước 2: n(NaOH) = n(ester) = 0.2 mol.\nBước 3: m(NaOH) = 0.2 × 40 = 8 g, khớp với giá trị 8 g.\nKiểm tra: 0.2 mol ester M = 74 nặng 14.8 g; thêm 8 g NaOH được 22.8 g = 13.6 g HCOONa (0.2 × 68) + 9.2 g C2H5OH (0.2 × 46). Hai vế đều là 22.8 g.\nLỗi thường gặp: kết quả 4 g ứng với 0.1 mol (chia đôi); 16 g ứng với 0.4 mol (nhân đôi, chỉ đúng với ester của phenol); 6 g ứng với 0.15 mol, không có cơ sở.\nMẹo: ester của phenol (RCOOC6H5) cần 2 NaOH vì sản phẩm gồm muối của acid và muối phenolate."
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
    "explanation": "Bước 1: Dạng bài hiệu suất este hóa: C6H5COOH + CH3OH ⇄ C6H5COOCH3 + H2O. Methanol dư nên tính theo benzoic acid.\nBước 2: n(C6H5COOH) = 61/122 = 0.5 mol. Lí thuyết thu 0.5 mol ester; với H = 70% thì n(ester) = 0.5 × 0.70 = 0.35 mol.\nBước 3: m(C6H5COOCH3) = 0.35 × 136 = 47.6 g, khớp với giá trị 47.6 g.\nKiểm tra: m lí thuyết = 0.5 × 136 = 68 g; 70% của 68 = 47.6 g. Kết quả nhỏ hơn 68 g nên hợp lí.\nLỗi thường gặp: kết quả 68 g là quên nhân 70% (coi H = 100%); 56 g và 33.6 g ứng với hiệu suất khoảng 82% và 49%, không khớp dữ kiện.\nMẹo: chia hiệu suất khi tính lượng chất đầu cần dùng; nhân hiệu suất khi tính lượng sản phẩm thu được."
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
    "explanation": "Bước 1: Dạng bài este hóa có hiệu suất, hai chất đầu cùng 0.1 mol và tỉ lệ phản ứng 1 : 1: CH3COOH + C2H5OH ⇄ CH3COOC2H5 + H2O. Chất giới hạn tính theo cả hai chất đều như nhau.\nBước 2: Lí thuyết n(ester) = 0.1 mol. Hiệu suất 60% nên n(ester) thực tế = 0.1 × 0.60 = 0.06 mol.\nBước 3: m(CH3COOC2H5) = 0.06 × 88 = 5.28 g, khớp với giá trị 5.28 g.\nKiểm tra: m lí thuyết = 0.1 × 88 = 8.8 g; 60% của 8.8 = 5.28 g. Kết quả nhỏ hơn 8.8 g nên hợp lí.\nLỗi thường gặp: kết quả 8.8 g là coi H = 100%; 4.4 g ứng với H = 50%; 3.52 g ứng với H = 40%. Không dùng nhầm hiệu suất.\nMẹo: nếu hai chất tham gia có số mol khác nhau, hãy so sánh n/hệ số để tìm chất giới hạn trước khi nhân hiệu suất."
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
    "explanation": "Bước 1: Chất béo (triglyceride) là triester của glycerol nên có 3 nhóm ester. Xà phòng hóa: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3, tỉ lệ chất béo : NaOH = 1 : 3.\nBước 2: n(tristearin) = 890/890 = 1 mol. n(NaOH) = 3 × 1 = 3 mol.\nBước 3: m(NaOH) = 3 × 40 = 120 g, khớp với giá trị 120 g.\nKiểm tra bảo toàn khối lượng: 890 + 120 = 1010 g = 918 g xà phòng (3 × 306) + 92 g glycerol. Hai vế đều bằng 1010 g.\nLỗi thường gặp: kết quả 40 g là coi tỉ lệ 1 : 1; 80 g ứng với 2 mol NaOH; 160 g ứng với 4 mol, không khớp 3 nhóm ester.\nMẹo: chất béo luôn cần 3 mol kiềm cho 1 mol chất béo, và tạo đúng 1 mol glycerol."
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
    "explanation": "Bước 1: Xà phòng hóa chất béo (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3. Mỗi phân tử chất béo cho đúng 1 phân tử glycerol, dù gốc acid béo là gì.\nBước 2: n(tristearin) = 890/890 = 1 mol nên n(glycerol) = 1 mol.\nBước 3: m(C3H5(OH)3) = 1 × 92 = 92 g, khớp với giá trị 92 g.\nKiểm tra: M(glycerol) = 3×12 + 8×1 + 3×16 = 92. Đơn vị g, hợp lí vì glycerol chỉ chiếm khoảng 10% khối lượng chất béo (92/890).\nLỗi thường gặp: kết quả 184 g ứng với 2 mol; 138 g ứng với 1.5 mol; 46 g ứng với 0.5 mol. Đây là các nhầm lẫn với hệ số 3 của NaOH hoặc muối.\nMẹo: n(glycerol) = n(chất béo) = n(muối)/3 = n(NaOH)/3."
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
    "explanation": "Bước 1: Tripalmitin (C15H31COO)3C3H5 xà phòng hóa: (C15H31COO)3C3H5 + 3NaOH → 3C15H31COONa + C3H5(OH)3. Mỗi mol chất béo cho 3 mol muối.\nBước 2: n(tripalmitin) = 806/806 = 1 mol nên n(C15H31COONa) = 3 mol.\nBước 3: m = 3 × 278 = 834 g, khớp với giá trị 834 g.\nKiểm tra bảo toàn khối lượng: 806 + 3×40 = 926 g = 834 g muối + 92 g glycerol. Hai vế đều bằng 926 g.\nLỗi thường gặp: kết quả 768 g ứng với 3 × 256 (dùng M của acid palmitic C15H31COOH thay cho muối sodium, M = 278); 900 g và 600 g do sai số mol hoặc khối lượng mol.\nMẹo: M(muối Na) = M(acid béo) + 22. Ví dụ palmitic acid 256 → sodium palmitate 278; stearic 284 → 306."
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
    "explanation": "Bước 1: Hidro hóa chất béo không no: cộng H2 vào liên kết C=C (xúc tác Ni, to). Mỗi gốc oleate C17H33COO- có đúng 1 liên kết C=C.\nBước 2: Triolein có 3 gốc oleate nên 3 liên kết C=C. n(triolein) = 884/884 = 1 mol. Phương trình: (C17H33COO)3C3H5 + 3H2 → (C17H35COO)3C3H5 nên n(H2) = 3 mol.\nBước 3: m(H2) = 3 × 2 = 6 g, khớp với giá trị 6 g.\nKiểm tra bảo toàn khối lượng: 884 + 6 = 890 g đúng bằng khối lượng mol tristearin (M = 890).\nLỗi thường gặp: kết quả 2 g ứng với 1 mol H2 (chỉ tính 1 C=C); 3 g ứng với 1.5 mol; 9 g ứng với 4.5 mol, đều sai tỉ lệ 1 : 3.\nMẹo: cộng H2 vào dầu không no cho mỡ rắn (bơ nhân tạo). Số mol H2 cần = số liên kết C=C trong phân tử."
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
    "explanation": "Bước 1: Trạng thái (lỏng hay rắn) của chất béo ở nhiệt độ thường phụ thuộc vào mức độ no/không no của các gốc acid béo. Liên kết đôi C=C dạng cis làm gốc hidrocarbon bị gấp khúc, các phân tử xếp kém chặt nên lực hút Van der Waals yếu và nhiệt độ nóng chảy thấp.\nBước 2: Dầu thực vật chứa nhiều gốc acid béo không no (oleic, linoleic) nên lỏng; mỡ động vật chứa nhiều gốc no (palmitic, stearic) có mạch thẳng, xếp chặt nên rắn. Điều này khớp với ý chứa nhiều gốc không no.\nBước 3: Loại trừ: phân tử khối của dầu và mỡ xấp xỉ nhau (khoảng 800 đến 900); cả hai đều không tan trong nước; cả hai đều xà phòng hóa được vì là ester.\nMẹo ghi nhớ: dầu = không no = lỏng; mỡ = no = rắn. Hidro hóa dầu cho mỡ."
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
    "explanation": "Bước 1: Chất béo là triester của glycerol với acid béo, nên có tính chất của ester: thủy phân (xà phòng hóa với NaOH). Nếu có liên kết C=C ở gốc acid béo, còn cộng H2 (hidro hóa) và làm mất màu nước bromine.\nBước 2: Dãy gồm NaOH, H2 và nước Br2 khớp đúng với các tính chất này (H2 và Br2 chỉ phản ứng khi chất béo không no).\nBước 3: Loại trừ: các dung dịch muối NaCl, KNO3, CuSO4 không phản ứng với chất béo; Na2CO3, NaHCO3 không tác dụng (chất béo không có tính acid); Cu(OH)2 và AgNO3/NH3 cần nhóm -OH kề nhau hoặc nhóm -CHO, mà chất béo không có.\nMẹo: nhớ \"chất béo = ester ba chức + (có thể có C=C)\". Phản ứng của chất béo: thủy phân, xà phòng hóa, hidro hóa, cộng Br2, cháy."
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
    "explanation": "Bước 1: Tristearin C57H110O6: gồm 3 gốc C17H35COO- (mỗi gốc 18 C) và gốc glycerol C3H5 (3 C), tổng C = 54 + 3 = 57. Đốt cháy: C57H110O6 + 81.5O2 → 57CO2 + 55H2O.\nBước 2: n(tristearin) = 89/890 = 0.1 mol. n(CO2) = 57 × 0.1 = 5.7 mol (bảo toàn nguyên tố C).\nBước 3: V(CO2) = 5.7 × 22.4 = 127.68 L (đktc), khớp với giá trị 127.68 L.\nKiểm tra bảo toàn O: 6 + 2×81.5 = 169 = 2×57 + 55 = 169. Cân bằng đúng.\nLỗi thường gặp: kết quả 44.8 L ứng với 2 mol CO2 (nhầm số C); 63.84 L ứng với 2.85 mol (chia đôi n(CO2)); 179.2 L ứng với 8 mol (sai số C).\nMẹo: số C = 3 × (số C acid béo) + 3. Bảo toàn nguyên tố C cho kết quả nhanh mà không cần cân bằng O2."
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
    "explanation": "Bước 1: Xà phòng hóa triolein bằng KOH: (C17H33COO)3C3H5 + 3KOH → 3C17H33COOK + C3H5(OH)3. Mỗi mol chất béo cho 3 mol muối potassium.\nBước 2: n(triolein) = 884/884 = 1 mol nên n(C17H33COOK) = 3 mol.\nBước 3: m = 3 × 320 = 960 g, khớp với giá trị 960 g.\nKiểm tra bảo toàn khối lượng: 884 + 3×56 = 1052 g = 960 g muối + 92 g glycerol. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 640 g ứng với 2 mol muối (quên một gốc oleate); 840 g và 1080 g ứng với 2.625 mol và 3.375 mol, không khớp tỉ lệ 1 : 3.\nMẹo: M(C17H33COOK) = M(C17H33COOH) + 38 = 282 + 38 = 320. Muối K của acid béo là xà phòng mềm."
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
    "explanation": "Bước 1: Chất béo là este của glycerol, không phải chất tan trong nước. Cần nhớ các tính chất vật lí chung của chất béo.\nBước 2: Chất béo có khối lượng riêng nhỏ hơn nước (khoảng 0.9 g/mL) nên nổi trên nước, không tan trong nước nhưng tan trong dung môi hữu cơ như xăng, ether, chloroform. Phát biểu \"nhẹ hơn nước và không tan trong nước\" khớp nội dung này.\nBước 3: Loại trừ: \"tan tốt trong nước, nặng hơn nước\" sai vì chất béo kị nước; \"chất béo đặc không tác dụng NaOH\" sai vì mọi chất béo là ester đều xà phòng hóa được; \"dầu no, mỡ không no\" đảo ngược, thực tế dầu chứa nhiều gốc không no, mỡ nhiều gốc no.\nMẹo: vết dầu mỡ nổi trên mặt nước canh và phải dùng xà phòng hoặc chất tẩy rửa để làm sạch."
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
    "explanation": "Bước 1: Mỗi triglyceride có 3 nhóm ester nên cần 3 NaOH, dù gốc acid béo là gì: (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3.\nBước 2: n(NaOH) = 3 × n(tripalmitin) + 3 × n(triolein) = 3×0.1 + 3×0.2 = 0.3 + 0.6 = 0.9 mol.\nBước 3: m(NaOH) = 0.9 × 40 = 36 g, khớp với giá trị 36 g.\nKiểm tra: tổng chất béo = 0.3 mol, nhân 3 được 0.9 mol NaOH, nên 36 g là hợp lí. Khối lượng mol chất béo (806, 884) chỉ cần nếu tính khối lượng muối, không ảnh hưởng đến NaOH.\nLỗi thường gặp: quên nhân 3 thì n(NaOH) = 0.3 mol cho 12 g; chỉ tính riêng triolein (0.6 mol) cho 24 g, hoặc chỉ riêng tripalmitin thì 12 g.\nMẹo: hỗn hợp chất béo cần 3 × tổng số mol chất béo mol kiềm. Không cần quan tâm khối lượng mol."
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
    "explanation": "Bước 1: Phản ứng tráng bạc của glucose (nhóm -CHO bị oxi hóa): C6H12O6 + 2[Ag(NH3)2]OH → C6H12O7 (muối amoni gluconat) + 2Ag↓ + 4NH3 + H2O. Tỉ lệ glucose : Ag = 1 : 2.\nBước 2: n(glucose) = 18/180 = 0.1 mol nên n(Ag) = 2 × 0.1 = 0.2 mol.\nBước 3: m(Ag) = 0.2 × 108 = 21.6 g, khớp với giá trị 21.6 g.\nKiểm tra: 18 g glucose thì lượng bạc gấp 1.2 lần (21.6/18), phù hợp vì cứ 180 g glucose tạo 216 g Ag.\nLỗi thường gặp: kết quả 10.8 g là tính tỉ lệ 1 : 1; 43.2 g ứng với 0.4 mol (nhân đôi hai lần); 32.4 g ứng với 0.3 mol Ag, không khớp tỉ lệ 1 : 2.\nMẹo: glucose và fructose đều cho 2Ag. Nhớ \"1 nhóm -CHO cho 2 Ag\" (riêng HCHO cho 4 Ag)."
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
    "explanation": "Bước 1: Lên men rượu glucose: C6H12O6 → 2C2H5OH + 2CO2 (men rượu, 30 đến 35 độ C). Tỉ lệ glucose : CO2 = 1 : 2.\nBước 2: n(glucose) = 180/180 = 1 mol nên n(CO2) = 2 × 1 = 2 mol.\nBước 3: V(CO2) = 2 × 22.4 = 44.8 L (đktc), khớp với giá trị 44.8 L.\nKiểm tra bảo toàn khối lượng: 180 g = 2×46 + 2×44 = 92 + 88 = 180 g. Cân bằng đúng.\nLỗi thường gặp: kết quả 22.4 L là quên hệ số 2 (chỉ 1 mol CO2); 89.6 L ứng với 4 mol (nhân đôi thêm lần nữa); 11.2 L ứng với 0.5 mol.\nMẹo: n(CO2) = n(C2H5OH) = 2 × n(glucose). Thể tích mol 22.4 L chỉ dùng ở đktc; nếu đề cho đkc thì dùng 24.79 L."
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
    "explanation": "Bước 1: Glucose + H2 (Ni, to) → sorbitol (cộng H2 vào nhóm -CHO thành -CH2OH): C6H12O6 + H2 → C6H14O6, tỉ lệ 1 : 1.\nBước 2: n(glucose) = 90/180 = 0.5 mol nên n(sorbitol) = 0.5 mol (H = 100%).\nBước 3: m(sorbitol) = 0.5 × 182 = 91 g, khớp với giá trị 91 g.\nKiểm tra bảo toàn khối lượng: 90 g glucose + 0.5 × 2 = 1 g H2 = 91 g. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 182 g ứng với 1 mol (quên chia 180); 90 g là khối lượng glucose, quên cộng khối lượng H2; 45.5 g ứng với 0.25 mol.\nMẹo: M(sorbitol) = M(glucose) + 2 = 182. Sorbitol dùng làm chất tạo ngọt thay đường."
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
    "explanation": "Bước 1: Lên men lactic glucose: C6H12O6 → 2CH3CH(OH)COOH (lactic acid, C3H6O3), tỉ lệ 1 : 2.\nBước 2: n(glucose) = 90/180 = 0.5 mol nên n(lactic acid) = 2 × 0.5 = 1 mol (H = 100%).\nBước 3: m = 1 × 90 = 90 g, khớp với giá trị 90 g.\nKiểm tra: lactic acid C3H6O3 là một nửa phân tử glucose (C6H12O6) về thành phần, nên khối lượng sản phẩm đúng bằng khối lượng glucose khi H = 100%: 90 g = 90 g.\nLỗi thường gặp: kết quả 45 g ứng với 0.5 mol (quên hệ số 2); 180 g ứng với 2 mol; 60 g ứng với 0.67 mol, đều không khớp.\nMẹo: quá trình lên men lactic là đồng phân hóa nên bảo toàn khối lượng, không sinh khí CO2. Ứng dụng làm sữa chua, dưa muối."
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
    "explanation": "Bước 1: Fructose là ketose (C=O ở C2), không có nhóm -CHO tự do. Nhưng thuốc thử Tollens (AgNO3/NH3) có môi trường kiềm (OH⁻).\nBước 2: Trong môi trường kiềm, fructose chuyển hóa qua dạng enediol thành glucose (và mannose), là các aldose có nhóm -CHO nên tráng bạc được. Đây là lí do khớp với ý \"chuyển thành glucose trong kiềm\".\nBước 3: Loại trừ: \"fructose có nhóm -CHO sẵn\" và \"fructose là aldehyde\" sai về cấu tạo (fructose là ketose); \"phản ứng nhanh hơn glucose\" không phải bản chất.\nMẹo ghi nhớ: fructose tráng bạc được nhưng không làm mất màu nước Br2 (môi trường acid, không xảy ra chuyển hóa sang glucose), nên dùng nước Br2 để phân biệt glucose với fructose."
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
    "explanation": "Bước 1: Đốt cháy carbohydrate Cn(H2O)m: Cn(H2O)m + nO2 → nCO2 + mH2O. Với glucose: C6H12O6 + 6O2 → 6CO2 + 6H2O.\nBước 2: n(glucose) = 90/180 = 0.5 mol nên n(O2) = 6 × 0.5 = 3 mol.\nBước 3: m(O2) = 3 × 32 = 96 g, khớp với giá trị 96 g.\nKiểm tra bảo toàn khối lượng: 90 + 96 = 186 g = 3×44 + 3×18 = 132 + 54 = 186 g. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 192 g ứng với 6 mol O2 (quên n(glucose) = 0.5); 48 g ứng với 1.5 mol; 64 g ứng với 2 mol, đều không khớp hệ số 6.\nMẹo: carbohydrate đốt cháy luôn có n(O2) = n(CO2) = n(H2O) ở dạng Cn(H2O)m (với n = m = 6 thì cả ba bằng nhau)."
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
    "explanation": "Bước 1: Cu(OH)2 ở nhiệt độ thường hòa tan được khi chất có nhiều nhóm -OH kề nhau (polyol) vì tạo phức đồng màu xanh lam, ví dụ glycerol, glucose, fructose, saccharose.\nBước 2: Glucose và fructose đều có 5 nhóm -OH, trong đó các nhóm -OH ở C liền kề cùng tạo phức [Cu(C6H11O6)2] màu xanh lam. Nên nguyên nhân là cả hai đều là polyol.\nBước 3: Loại trừ: \"đều có nhóm -CHO\" sai vì fructose là ketose; \"đều là aldose\" sai vì fructose là ketose; \"đều có cấu trúc vòng\" không phải nguyên nhân của phản ứng tạo phức.\nMẹo: để chứng minh nhóm -CHO phải dùng phản ứng tráng bạc hoặc Cu(OH)2 đun nóng (kết tủa đỏ gạch Cu2O), không dùng Cu(OH)2 ở nhiệt độ thường."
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
    "explanation": "Bước 1: Quang hợp: 6CO2 + 6H2O → C6H12O6 + 6O2 (ánh sáng, diệp lục). Tỉ lệ CO2 : glucose = 6 : 1.\nBước 2: n(CO2) = 264/44 = 6 mol. n(glucose) = 6/6 = 1 mol.\nBước 3: m(glucose) = 1 × 180 = 180 g, khớp với giá trị 180 g.\nKiểm tra bảo toàn nguyên tố C: 6 mol C trong CO2 chuyển hết vào 1 mol glucose (6 C). Cũng đúng.\nLỗi thường gặp: kết quả 90 g ứng với 0.5 mol (chia đôi); 360 g ứng với 2 mol; 144 g ứng với 0.8 mol, không khớp tỉ lệ 6 : 1.\nMẹo: dùng bảo toàn C: n(glucose) = n(CO2)/6. Nhớ M(CO2) = 44 để quy đổi nhanh 264 g = 6 mol."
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
    "explanation": "Bước 1: Glucose là aldohexose (6 C, nhóm -CHO ở C1). Dạng mạch hở: CH2OH-CHOH-CHOH-CHOH-CHOH-CHO.\nBước 2: Đếm nhóm chức: nhóm -OH ở C2, C3, C4, C5, C6 là 5 nhóm; nhóm -CHO ở C1 là 1 nhóm. Vậy glucose có 5 nhóm -OH và 1 nhóm -CHO.\nBước 3: Loại trừ: \"4 nhóm -OH\" bỏ sót -OH ở C6; \"5 nhóm -OH và C=O ở C2\" là của fructose (ketose); \"6 nhóm -OH\" thiếu nhóm -CHO nên không phải glucose.\nMẹo ghi nhớ: glucose 5 OH + CHO (aldose, tráng bạc); fructose 5 OH + C=O ở C2 (ketose). Cả hai đều C6H12O6 nên là đồng phân."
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
    "explanation": "Bước 1: Lên men rượu có hiệu suất: C6H12O6 → 2C2H5OH + 2CO2. Hiệu suất nhân vào lượng sản phẩm lí thuyết.\nBước 2: n(glucose) = 360/180 = 2 mol. n(C2H5OH) lí thuyết = 2 × 2 = 4 mol. Với H = 80%: n(thực tế) = 4 × 0.8 = 3.2 mol.\nBước 3: m(C2H5OH) = 3.2 × 46 = 147.2 g, khớp với giá trị 147.2 g.\nKiểm tra: lí thuyết 4 × 46 = 184 g; 80% của 184 là 147.2 g. Kết quả nhỏ hơn 184 g nên hợp lí.\nLỗi thường gặp: kết quả 184 g là coi H = 100%; 230 g ứng với 5 mol (chia 4 cho 0.8, nhầm chiều); 73.6 g ứng với 1.6 mol (quên hệ số 2 của ethanol).\nMẹo: m = m(glucose) × 92/180 × H. Bấm máy 360×92÷180×0.8."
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
    "explanation": "Bước 1: Thủy phân saccharose (acid hoặc enzyme): C12H22O11 + H2O → C6H12O6 (glucose) + C6H12O6 (fructose). Tỉ lệ saccharose : glucose : fructose = 1 : 1 : 1.\nBước 2: n(saccharose) = 342/342 = 1 mol nên n(glucose) = 1 mol (đồng thời cũng 1 mol fructose).\nBước 3: m(glucose) = 1 × 180 = 180 g, khớp với giá trị 180 g.\nKiểm tra bảo toàn khối lượng: 342 + 18 = 360 g = 180 g glucose + 180 g fructose. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 342 g là khối lượng saccharose ban đầu; 360 g là tổng glucose và fructose; 90 g ứng với 0.5 mol, đều không đúng.\nMẹo: thủy phân saccharose cho hỗn hợp đường nghịch chuyển (glucose + fructose). Một nửa khối lượng sản phẩm là glucose."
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
    "explanation": "Bước 1: Phản ứng tráng bạc cần nhóm -CHO tự do (hoặc dạng hemiacetal có thể mở vòng). Cần xem cấu tạo saccharose.\nBước 2: Trong saccharose, C1 của gốc α-glucose liên kết với C2 của gốc β-fructose bằng liên kết glycoside α,β-1,2. Cả hai đầu anomeric (C1 của glucose và C2 của fructose) đều đã dùng để tạo liên kết nên không còn nhóm -OH hemiacetal tự do, không mở vòng được thành -CHO. Vì vậy saccharose không tráng bạc.\nBước 3: Loại trừ: saccharose có 8 nhóm -OH nên \"không có -OH\" sai; \"disaccharide thì không phản ứng\" sai vì maltose, lactose vẫn tráng bạc; \"không tan trong NH3\" không liên quan.\nMẹo: saccharose là đường không khử; maltose, lactose, glucose, fructose là đường khử."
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
    "explanation": "Bước 1: Lên men ethanol từ saccharose gồm hai giai đoạn: thủy phân saccharose thành glucose và fructose, sau đó lên men mỗi hexose: C6H12O6 → 2C2H5OH + 2CO2. Cả glucose và fructose đều lên men rượu.\nBước 2: n(saccharose) = 342/342 = 1 mol → 2 mol hexose (1 glucose + 1 fructose) → n(C2H5OH) = 2 × 2 = 4 mol.\nBước 3: m(C2H5OH) = 4 × 46 = 184 g, khớp với giá trị 184 g.\nKiểm tra: sơ đồ C12H22O11 → 4C2H5OH. Bảo toàn C: 12 C của saccharose = 4 × 2 C của ethanol + 4 C của CO2 (4 mol CO2). Đúng.\nLỗi thường gặp: kết quả 92 g ứng với 2 mol (chỉ lên men một hexose); 368 g ứng với 8 mol; 96 g không có cơ sở.\nMẹo: 1 mol saccharose cho 4 mol C2H5OH và 4 mol CO2 (khi H = 100%)."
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
    "explanation": "Bước 1: Cu(OH)2 ở nhiệt độ thường phản ứng với các hợp chất có nhiều nhóm -OH kề nhau (polyol) tạo phức đồng tan màu xanh lam.\nBước 2: Saccharose có 8 nhóm -OH tự do, trong đó có các -OH kề nhau, nên hòa tan Cu(OH)2 tạo dung dịch xanh lam của phức [Cu(C12H21O11)2]. Đây là tính chất polyol chứ không phải của nhóm -CHO (saccharose không có -CHO tự do).\nBước 3: Loại trừ: kết tủa đỏ gạch Cu2O đòi hỏi nhóm -CHO và đun nóng, saccharose không có; kết tủa đen CuO chỉ xuất hiện khi nhiệt phân Cu(OH)2; \"không phản ứng\" sai vì saccharose là polyol.\nMẹo: Cu(OH)2 thường: glucose, fructose, saccharose, maltose, glycerol, ethylene glycol đều cho phức xanh lam. Đun nóng: chỉ glucose, fructose, maltose (đường khử) cho đỏ gạch."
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
    "explanation": "Bước 1: Đốt cháy saccharose: C12H22O11 + 12O2 → 12CO2 + 11H2O. Bảo toàn C: n(CO2) = 12 × n(saccharose).\nBước 2: n(saccharose) = 171/342 = 0.5 mol nên n(CO2) = 12 × 0.5 = 6 mol.\nBước 3: m(CO2) = 6 × 44 = 264 g, khớp với giá trị 264 g.\nKiểm tra bảo toàn khối lượng: 171 + 0.5×12×32 (192) = 363 g = 264 g CO2 + 5.5 × 18 (99) = 363 g. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 528 g ứng với 12 mol CO2 (tính theo 1 mol saccharose, bỏ qua 0.5 mol); 132 g ứng với 3 mol; 176 g ứng với 4 mol.\nMẹo: n(CO2) = số C × n(chất). Đừng quên chuyển 171 g thành 0.5 mol trước."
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
    "explanation": "Bước 1: Cần thuốc thử chỉ phản ứng với nhóm -CHO (đường khử) mà saccharose không có. Glucose có -CHO tự do, saccharose không có.\nBước 2: AgNO3/NH3 (Tollens): glucose tráng bạc cho kết tủa Ag sáng bóng, saccharose không có hiện tượng. Vậy thuốc thử này phân biệt được hai chất.\nBước 3: Loại trừ: Cu(OH)2 thường không phân biệt được vì cả hai đều tạo phức xanh lam; dung dịch I2 chỉ nhận biết tinh bột; nước Br2 thì ngược: glucose (có -CHO) làm mất màu nước Br2, còn saccharose thì không.\nMẹo: phân biệt đường khử/đường không khử dùng Tollens; nhận biết tinh bột dùng I2; phân biệt glucose với fructose dùng nước Br2."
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
    "explanation": "Bước 1: Thủy phân saccharose: C12H22O11 + H2O → glucose + fructose, tỉ lệ saccharose : glucose = 1 : 1. Từ lượng glucose cần thu, suy ngược ra lượng saccharose (H = 100%).\nBước 2: n(glucose) = 90/180 = 0.5 mol nên n(saccharose) = 0.5 mol.\nBước 3: m(saccharose) = 0.5 × 342 = 171 g, khớp với giá trị 171 g.\nKiểm tra: 171 g saccharose + 9 g H2O (0.5 mol) = 180 g = 90 g glucose + 90 g fructose. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 342 g ứng với 1 mol (nhầm 90 g glucose là 1 mol); 180 g chỉ là khối lượng glucose trong 1 mol saccharose; 85.5 g ứng với 0.25 mol.\nMẹo: khi tính ngược, m(chất đầu) = m(sản phẩm) × M(đầu)/M(sản phẩm) × hệ số, ở đây 90 × 342/180 = 171 g."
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
    "explanation": "Bước 1: Saccharose quay phải (+66.5 độ). Thủy phân cho hỗn hợp 1 : 1 glucose (quay phải +52.5 độ) và fructose (quay trái -92.4 độ).\nBước 2: Góc quay trung bình của hỗn hợp là (52.5 - 92.4)/2 ≈ -20 độ, tức quay trái. Hướng quay cực đảo ngược so với saccharose, nên hỗn hợp này được gọi là đường nghịch chuyển, thành phần là glucose và fructose tỉ lệ mol 1 : 1.\nBước 3: Loại trừ: \"glucose nghịch chiều quay cực\" và \"fructose D và L\" sai bản chất; \"saccharose bị dehydrate hóa\" là phản ứng với H2SO4 đặc tạo than, không liên quan.\nMẹo: đường nghịch chuyển (mật ong có nhiều) ngọt hơn saccharose vì chứa nhiều fructose, đường ngọt nhất."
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
    "explanation": "Bước 1: Saccharose C12H22O11 là disaccharide cấu tạo từ hai monosaccharide. Cần nhớ thành phần của ba disaccharide phổ biến.\nBước 2: Saccharose gồm 1 gốc α-D-glucopyranose và 1 gốc β-D-fructofuranose, nối bằng liên kết α,β-1,2-glycoside (giữa C1 của glucose và C2 của fructose). Phương án nói \"1 đơn vị α-glucose và 1 đơn vị β-fructose\" khớp đúng.\nBước 3: Loại trừ: 2 gốc α-glucose là maltose; glucose và galactose là lactose; 2 gốc β-fructose không phải disaccharide thường gặp.\nMẹo ghi nhớ: saccharose = glucose + fructose; maltose = glucose + glucose; lactose = glucose + galactose. Chỉ saccharose không có tính khử."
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
    "explanation": "Bước 1: Dạng bài hàm lượng và hiệu suất công nghiệp: m(saccharose có trong mía) = m(mía) × hàm lượng, rồi m(thu được) = m(có trong mía) × H.\nBước 2: m(saccharose trong mía) = 1000 kg × 13% = 130 kg. Hiệu suất 85%: m(đường thu được) = 130 × 0.85 = 110.5 kg.\nBước 3: Kết quả là 110.5 kg, khớp với giá trị 110.5 kg.\nKiểm tra: 110.5 kg phải nhỏ hơn 130 kg (hiệu suất < 100%) và nhỏ hơn 1000 kg (khối lượng mía). Đều thỏa.\nLỗi thường gặp: kết quả 130 kg là quên nhân hiệu suất 85%; 85 kg là nhầm hiệu suất thành khối lượng; 156 kg lớn hơn lượng saccharose có trong mía (130 kg) nên vô lí vì H luôn nhỏ hơn 100%.\nMẹo: kiểm tra \"thu được ≤ lí thuyết\" để loại ngay kết quả chia hiệu suất sai chiều."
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
    "explanation": "Bước 1: Thủy phân hoàn toàn tinh bột: (C6H10O5)n + nH2O → nC6H12O6. Tỉ lệ mol mắt xích : glucose = 1 : 1.\nBước 2: n(mắt xích) = 162/162 = 1 mol nên n(glucose) = 1 mol.\nBước 3: m(glucose) = 1 × 180 = 180 g, khớp với giá trị 180 g.\nKiểm tra bảo toàn khối lượng: 162 g tinh bột + 18 g H2O = 180 g glucose. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 162 g là quên cộng khối lượng nước thủy phân; 90 g ứng với 0.5 mol; 360 g ứng với 2 mol, đều sai số mol.\nMẹo: m(glucose) = m(tinh bột) × 180/162 = m × 10/9. Khối lượng glucose luôn lớn hơn khối lượng tinh bột vì hấp thụ nước."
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
    "explanation": "Bước 1: Tinh bột gồm amylose (mạch thẳng cuộn xoắn) và amylopectin (phân nhánh). Amylose có cấu trúc xoắn ốc rỗng ở giữa.\nBước 2: Phân tử I2 chui vào lòng xoắn của amylose tạo phức hấp phụ có màu xanh tím đặc trưng. Đây là phản ứng nhận biết tinh bột, nên kết quả đúng là màu xanh tím.\nBước 3: Loại trừ: màu đỏ nâu là của I2 tự do trong dung dịch; vàng nhạt không phải hiện tượng quan sát được; \"không đổi màu\" sai vì phản ứng chắc chắn xảy ra.\nMẹo ghi nhớ: đun nóng thì màu xanh biến mất (xoắn ốc duỗi ra, I2 thoát ra), để nguội màu xanh trở lại. Cellulose không có phản ứng này nên dùng I2 để phân biệt tinh bột và cellulose."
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
    "explanation": "Bước 1: Sơ đồ: (C6H10O5)n → nC6H12O6 → 2nC2H5OH + 2nCO2. Mỗi mắt xích cuối cùng cho 2 mol CO2 (H = 100%).\nBước 2: n(mắt xích) = 324/162 = 2 mol nên n(glucose) = 2 mol. Lên men: n(CO2) = 2 × 2 = 4 mol.\nBước 3: V(CO2) = 4 × 22.4 = 89.6 L (đktc), khớp với giá trị 89.6 L.\nKiểm tra bảo toàn C: 2 mol mắt xích có 12 mol C; trong 4 mol CO2 (4 C) và 4 mol ethanol (8 C) có 12 mol C. Đúng.\nLỗi thường gặp: kết quả 44.8 L ứng với 2 mol CO2 (chỉ lên men 1 mol glucose hoặc quên hệ số 2); 179.2 L ứng với 8 mol; 22.4 L ứng với 1 mol.\nMẹo: n(CO2) = 2 × n(mắt xích) = n(ethanol)."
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
    "explanation": "Bước 1: Hệ số polymer hóa n (độ trùng hợp) là số mắt xích trong 1 phân tử polymer, n = M(polymer)/M(mắt xích).\nBước 2: Mắt xích tinh bột là C6H10O5, M = 6×12 + 10×1 + 5×16 = 162. Do đó n = 8100/162 = 50.\nBước 3: Phân tử tinh bột này gồm 50 mắt xích, khớp với giá trị 50.\nKiểm tra: 50 × 162 = 8100. Thay ngược đúng.\nLỗi thường gặp: kết quả 100 hoặc 25 ứng với khối lượng mắt xích 81 hoặc 324 (nhầm M); kết quả 162 là chính khối lượng mol mắt xích chứ không phải số mắt xích.\nMẹo: ghi nhớ M(C6H10O5) = 162 để tính nhanh n của tinh bột và cellulose."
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
    "explanation": "Bước 1: Sơ đồ tạo lactic acid từ tinh bột: (C6H10O5)n → nC6H12O6 → 2nC3H6O3. Một mol mắt xích cho 2 mol lactic acid khi H = 100%; hiệu suất nhân vào lượng lí thuyết.\nBước 2: n(mắt xích) = 324/162 = 2 mol, tạo 2 mol glucose, n(lactic acid) lí thuyết = 2 × 2 = 4 mol. H = 80%: n thực tế = 4 × 0.8 = 3.2 mol.\nBước 3: m = 3.2 × 90 = 288 g, khớp với giá trị 288 g.\nKiểm tra: lí thuyết 4 × 90 = 360 g; 80% của 360 g là 288 g. Kết quả nhỏ hơn 360 g nên hợp lí.\nLỗi thường gặp: kết quả 360 g là H = 100%; 180 g ứng với 2 mol (quên hệ số 2); 144 g ứng với 1.6 mol (vừa quên hệ số 2 vừa nhân 0.8).\nMẹo: do M(lactic acid) = 90 = 180/2 nên glucose đổi sang lactic acid có khối lượng không đổi; m(lactic) = 324 × 180/162 × 0.8 = 288 g."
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
    "explanation": "Bước 1: Tinh bột và cellulose đều là polysaccharide (C6H10O5)n, nhưng chỉ tinh bột có cấu trúc xoắn (amylose) nên phản ứng đặc trưng với I2.\nBước 2: Dung dịch I2: tinh bột cho màu xanh tím, cellulose không cho phản ứng màu. Vậy I2 phân biệt được hai chất một cách đơn giản, đặc hiệu.\nBước 3: Loại trừ: NaOH loãng không hòa tan cả hai nên không phân biệt; HCl loãng đun nóng thủy phân được cả hai và không cho hiện tượng rõ; Cu(OH)2 không tan cả hai ở nhiệt độ thường (cellulose chỉ tan trong nước Schweizer).\nMẹo: thuốc thử nhận biết thường gặp: I2 (tinh bột), Tollens (đường khử), Cu(OH)2 (polyol, protein), nước Br2 (glucose, anilin)."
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
    "explanation": "Bước 1: Tinh bột gồm hai thành phần với cấu trúc khác nhau: amylose và amylopectin, cùng được tạo từ α-glucose.\nBước 2: Amylose chiếm khoảng 20 đến 30% khối lượng tinh bột, có mạch thẳng cuộn xoắn, các gốc α-glucose nối bằng liên kết α-1,4-glycoside; đây là cấu trúc nêu ở đáp án đúng. Amylopectin chiếm 70 đến 80%, mạch phân nhánh nhờ thêm liên kết α-1,6 (khoảng 24 đến 30 gốc glucose có một nhánh).\nBước 3: Loại trừ: mạch phân nhánh α-1,4 và α-1,6 là amylopectin; mạch thẳng β-1,4 là cellulose; vòng α-1,2 là saccharose (liên kết giữa glucose và fructose).\nMẹo: amylose = thẳng + α-1,4 (xanh với I2, màu xanh đậm); amylopectin = nhánh + α-1,4 và α-1,6 (màu tím đỏ)."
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
    "explanation": "Bước 1: Sơ đồ: (C6H10O5)n → nC6H12O6 → 2nC2H5OH. Mỗi mắt xích cho 2 mol ethanol (H = 100%), hiệu suất nhân vào lượng lí thuyết.\nBước 2: n(mắt xích) = 1620/162 = 10 mol nên n(glucose) = 10 mol. n(C2H5OH) lí thuyết = 2 × 10 = 20 mol. H = 90%: n thực tế = 20 × 0.9 = 18 mol.\nBước 3: m(C2H5OH) = 18 × 46 = 828 g, khớp với giá trị 828 g.\nKiểm tra: lí thuyết 20 × 46 = 920 g; 90% của 920 g là 828 g. Nhỏ hơn 920 g nên hợp lí.\nLỗi thường gặp: kết quả 920 g là coi H = 100%; 460 g ứng với 10 mol (quên hệ số 2); 184 g ứng với 4 mol.\nMẹo: m(ethanol) = m(tinh bột) × 92/162 × H. Bấm máy 1620÷162×2×46×0.9."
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
    "explanation": "Bước 1: Tinh bột là polysaccharide có mắt xích là glucose. Cần xác định dạng đồng phân (α hay β) của glucose.\nBước 2: Tinh bột là polymer của α-D-glucose, các mắt xích nối bằng liên kết α-glycoside (α-1,4 và α-1,6). Vì là liên kết α nên enzyme amylase trong nước bọt và tuyến tụy cắt được, người tiêu hóa được tinh bột. Vậy đáp án đúng là polymer của α-D-glucose.\nBước 3: Loại trừ: poly(β-D-glucose) là cellulose (người không tiêu hóa được); D-galactose là thành phần của lactose; fructose không tạo tinh bột.\nMẹo: tinh bột = α-glucose (tiêu hóa được); cellulose = β-glucose (chất xơ, người không tiêu hóa được)."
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
    "explanation": "Bước 1: Sơ đồ: (C6H10O5)n → nC6H12O6 → 2nC2H5OH. Tính theo hai bước: khối lượng tinh bột trong gạo, rồi quy ra ethanol với hiệu suất 75%.\nBước 2: m(tinh bột) = 1000 × 0.80 = 800 kg = 800000 g. n(mắt xích) = 800000/162 ≈ 4938.3 mol. n(C2H5OH) lí thuyết = 2 × 4938.3 ≈ 9876.5 mol. H = 75%: n ≈ 7407.4 mol.\nBước 3: m(C2H5OH) = 7407.4 × 46 ≈ 340741 g ≈ 340.7 kg, khớp với giá trị 340.7 kg.\nKiểm tra: m lí thuyết = 800 × 92/162 ≈ 454.3 kg; 75% của 454.3 là 340.7 kg. Đúng.\nLỗi thường gặp: kết quả 460 kg lớn hơn cả lượng ethanol lí thuyết tối đa (454.3 kg) nên vô lí; 255.6 kg và 184 kg không khớp phép tính nào đúng (do quên hệ số 2 hoặc nhân hiệu suất sai).\nMẹo: m(ethanol) = m(tinh bột) × 92/162 × H, tính nhanh 800×92÷162×0.75."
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
    "explanation": "Bước 1: Cellulose có công thức (C6H10O5)n, là polysaccharide cấu trúc của thành tế bào thực vật. Cần phân biệt với tinh bột qua hai đặc điểm: loại gốc glucose (α hay β) và dạng mạch (thẳng hay nhánh).\nBước 2: Cellulose là polymer mạch thẳng, không phân nhánh, gồm các mắt xích β-D-glucose nối với nhau bằng liên kết β-1,4-glycoside. Các mạch song song liên kết với nhau bằng liên kết hydrogen nên sợi cellulose rất bền, khó tan. Mô tả này khớp với ý đầu tiên.\nBước 3: Loại trừ: mạch phân nhánh α-1,4 và α-1,6 là amylopectin; mạch thẳng xoắn α-1,4 là amylose; disaccharide glucose + fructose nối 1,2 là saccharose.\nMẹo nhớ: cellulose = β-1,4 thẳng; amylose = α-1,4 xoắn; amylopectin = α-1,4 và α-1,6 phân nhánh."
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
    "explanation": "Bước 1: Nitro hóa cellulose: viết cellulose dạng [C6H7O2(OH)3]n. Cả 3 nhóm -OH mỗi mắt xích bị thế bởi -ONO2: [C6H7O2(OH)3]n + 3nHNO3 (đặc) → [C6H7O2(ONO2)3]n + 3nH2O (xúc tác H2SO4 đặc, to).\nBước 2: n(mắt xích) = 16.2/162 = 0.1 mol. M(mắt xích trinitrat) = 72 + 7 + 32 + 3 × 62 = 297 g/mol (C6H7N3O11).\nBước 3: m = 0.1 × 297 = 29.7 g, khớp với giá trị 29,7 g.\nKiểm tra bảo toàn khối lượng: cellulose 16.2 g + HNO3 (0.3 mol × 63 = 18.9 g) = 35.1 g = 29.7 g sản phẩm + 0.3 × 18 = 5.4 g nước. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 25,2 g ứng với đinitrat (M = 252); 20,7 g ứng với mononitrat (M = 207); 32,4 g là nhân đôi khối lượng cellulose, vô căn cứ.\nMẹo: mỗi nhóm -OH thành -ONO2 làm M tăng 45; từ 162 cộng 3 × 45 = 297."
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
    "explanation": "Bước 1: Dạng bài hiệu suất, tính lượng chất đầu. Sơ đồ: [C6H7O2(OH)3]n + 3nHNO3 → [C6H7O2(ONO2)3]n + 3nH2O. Khi hiệu suất < 100% thì lượng chất đầu thực tế phải lớn hơn lí thuyết.\nBước 2: M(mắt xích trinitrat) = 297 g/mol nên n(mắt xích) = 297/297 = 1 kmol. n(HNO3) lí thuyết = 3 × 1 = 3 kmol. Với H = 80%: n(HNO3) thực tế = 3/0.8 = 3.75 kmol.\nBước 3: m(HNO3) = 3.75 × 63 = 236.25 kg, khớp với giá trị 236,25 kg.\nKiểm tra: lượng thực tế 236.25 kg phải lớn hơn lí thuyết 189 kg (3 × 63). Đúng.\nLỗi thường gặp: kết quả 189 kg là quên hiệu suất; 151,2 kg là nhân 0.8 thay vì chia (189 × 0.8); 295,3 kg là chia hiệu suất hai lần (236.25/0.8).\nMẹo: tính lượng chất đầu thì chia hiệu suất; tính lượng sản phẩm thì nhân hiệu suất."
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
    "explanation": "Bước 1: Cellulose là chất rắn dạng sợi, màu trắng, không mùi, không vị. Mạng liên kết hydrogen giữa các mạch rất bền nên cellulose khó hòa tan.\nBước 2: Cellulose không tan trong nước (kể cả nước nóng) và không tan trong các dung môi hữu cơ thông thường như ethanol, diethyl ether. Cellulose chỉ tan trong dung dịch [Cu(NH3)4](OH)2 (nước Schweizer), vì phức đồng tạo liên kết với các nhóm -OH của cellulose, phá vỡ mạng liên kết hydrogen.\nBước 3: Loại trừ: nước nóng không hòa tan cellulose (khác tinh bột có thể hồ hóa); ethanol và diethyl ether là dung môi hữu cơ thông thường, không hòa tan được.\nMẹo: dung dịch cellulose trong nước Schweizer dùng để kéo sợi tơ đồng-amoniac; tinh bột tan được trong nước nóng (tạo hồ tinh bột), cellulose thì không."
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
    "explanation": "Bước 1: Acetyl hóa cellulose: [C6H7O2(OH)3]n + 3n(CH3CO)2O → [C6H7O2(OOCCH3)3]n + 3nCH3COOH. Cả 3 nhóm -OH mỗi mắt xích bị acetyl hóa nên ra triacetate.\nBước 2: n(mắt xích) = 16.2/162 = 0.1 mol. Mỗi nhóm -OH thành -OCOCH3 làm M tăng 42 (thay H bằng CH3CO) nên M(mắt xích triacetate) = 162 + 3 × 42 = 288 g/mol (C12H16O8).\nBước 3: m = 0.1 × 288 = 28.8 g, khớp với giá trị 28,8 g.\nKiểm tra bảo toàn khối lượng: 16.2 + 0.3 × 102 = 46.8 g = 28.8 g triacetate + 0.3 × 60 = 18 g CH3COOH. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 24,6 g ứng với diacetate (M = 246); 20,4 g ứng với monoacetate (M = 204); 32,4 g là nhân đôi khối lượng cellulose.\nMẹo: số nhóm -OH thế tối đa là 3 mỗi mắt xích; M tăng 42 mỗi nhóm acetyl, 45 mỗi nhóm nitro."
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
    "explanation": "Bước 1: Cellulose là polymer của β-glucose, nối bằng liên kết β-1,4-glycoside. Muốn tiêu hóa phải có enzyme cellulase để cắt liên kết này.\nBước 2: Cơ thể người chỉ có amylase (cắt liên kết α của tinh bột), không tiết cellulase, nên cellulose đi qua ống tiêu hóa gần như nguyên vẹn và đóng vai trò chất xơ, kích thích nhu động ruột. Ở trâu bò, vi sinh vật cộng sinh trong dạ cỏ tiết cellulase, thủy phân cellulose thành glucose. Do đó ý đầu tiên là đúng.\nBước 3: Loại trừ: \"cellulose tan trong nước\" sai vì cellulose không tan trong nước; \"không chứa glucose\" sai vì thủy phân cellulose cho glucose; \"amylase của người cắt được cellulose\" sai vì amylase đặc hiệu với liên kết α.\nMẹo: α-glucose (tinh bột) tiêu hóa được; β-glucose (cellulose) cần cellulase của vi sinh vật."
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
    "explanation": "Bước 1: Độ trùng hợp (số mắt xích) của polymer n = M(polymer)/M(mắt xích). Mắt xích của cellulose là C6H10O5.\nBước 2: M(mắt xích) = 6 × 12 + 10 × 1 + 5 × 16 = 72 + 10 + 80 = 162 g/mol. n = 4 860 000/162 = 30 000.\nBước 3: Mỗi phân tử cellulose có trung bình 30 000 mắt xích, khớp với giá trị 30 000.\nKiểm tra: 30 000 × 162 = 4 860 000. Thay ngược đúng.\nLỗi thường gặp: kết quả 15 000 và 60 000 ứng với M(mắt xích) = 324 và 81, tức nhầm khối lượng mắt xích; kết quả 4 860 là chia sai bậc 10³ (lệch một bậc).\nMẹo: cellulose có n lớn (khoảng 10 000 đến 14 000 trong bông, M từ 1 triệu đến 2 triệu); tinh bột có n nhỏ hơn. Cách tính n như vậy dùng cho mọi polymer (PE, PVC, tinh bột...)."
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
    "explanation": "Bước 1: Dạng bài hai giai đoạn có hai hiệu suất. Sơ đồ: (C6H10O5)n → nC6H12O6 (H1 = 80%) → 2nC2H5OH (H2 = 75%). Nhân lần lượt từng hiệu suất đúng bước.\nBước 2: m(cellulose) = 1620 × 0.5 = 810 kg, n(mắt xích) = 810/162 = 5 kmol. Thủy phân: n(glucose) = 5 × 0.8 = 4 kmol. Lên men: n(C2H5OH) = 2 × 4 × 0.75 = 6 kmol.\nBước 3: m(C2H5OH) = 6 × 46 = 276 kg, khớp với giá trị 276 kg.\nKiểm tra: hiệu suất chung = 0.8 × 0.75 = 0.6; lí thuyết 810 × 92/162 = 460 kg; 460 × 0.6 = 276 kg. Đúng.\nLỗi thường gặp: kết quả 368 kg bỏ hiệu suất lên men (2 × 4 × 46); 345 kg bỏ hiệu suất thủy phân (2 × 5 × 0.75 × 46); 230 kg ứng với 5 kmol, tức bỏ cả hai hiệu suất và quên hệ số 2 của ethanol.\nMẹo: hiệu suất chung = tích các hiệu suất."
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
    "explanation": "Bước 1: Dạng bài độ tăng khối lượng. Mỗi HNO3 phản ứng thay H của -OH bằng NO2: -OH → -ONO2, khối lượng tăng M(NO2) - M(H) = 46 - 1 = 45 g cho mỗi mol HNO3, bất kể sản phẩm là mono hay đi nitrat.\nBước 2: Độ tăng khối lượng = 45.9 - 32.4 = 13.5 g. n(HNO3) = 13.5/45 = 0.3 mol. m(HNO3) = 0.3 × 63 = 18.9 g.\nBước 3: Khối lượng HNO3 đã phản ứng là 18.9 g, khớp với giá trị 18,9 g.\nKiểm tra bằng hệ: n(mắt xích) = 32.4/162 = 0.2 mol = x (mono) + y (đi). 207x + 252y = 45.9 và x + y = 0.2 cho x = y = 0.1; n(HNO3) = x + 2y = 0.3 mol. Trùng khớp.\nLỗi thường gặp: kết quả 12,6 g ứng với 0.2 mol (coi mỗi mắt xích chỉ nhận một HNO3); 25,2 g ứng với 0.4 mol; 31,5 g ứng với 0.5 mol.\nMẹo: dùng tăng giảm khối lượng, không cần giải hệ."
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
    "explanation": "Bước 1: Phân loại tơ: tơ thiên nhiên (bông, len, tơ tằm), tơ bán tổng hợp hay nhân tạo (từ cellulose, chế hóa thêm), tơ tổng hợp (từ monomer).\nBước 2: Tơ bán tổng hợp gồm tơ visco (xử lí cellulose bằng NaOH và CS2) và tơ cellulose acetate (acetyl hóa cellulose). Cả hai lấy nguyên liệu từ cellulose thiên nhiên rồi chế hóa hóa học. Vậy dãy tơ visco và tơ cellulose acetate khớp đề.\nBước 3: Loại trừ: nylon-6,6 và capron (nylon-6), nitron (tơ olon) là tơ tổng hợp; tơ tằm, sợi bông, len là tơ thiên nhiên.\nMẹo: nhớ nhanh \"visco + acetate = bán tổng hợp\"; \"nylon, capron, nitron, lapsan = tổng hợp\"; \"bông, len, tằm = thiên nhiên\"."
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
    "explanation": "Bước 1: Amino acid là hợp chất hữu cơ tạp chức (có hai loại nhóm chức khác nhau), tên gọi chứa amino và acid gợi ý hai nhóm chức.\nBước 2: Phân tử amino acid chứa đồng thời nhóm amino -NH2 (tính base) và nhóm carboxyl -COOH (tính acid); công thức chung H2N-R-COOH. Hai nhóm này khiến amino acid có tính lưỡng tính và tồn tại ở dạng ion lưỡng cực.\nBước 3: Loại trừ: -OH và C=O là nhóm của hydroxy ketone; -NH2 và -OH là amino alcohol; -COOH và -CHO là aldehyde acid, đều không phải amino acid.\nMẹo: các amino acid thiên nhiên (tạo protein) đều là α-amino acid, nhóm -NH2 gắn vào carbon α kề nhóm -COOH."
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
    "explanation": "Bước 1: Glycine H2N-CH2-COOH có nhóm -NH2 nhận H⁺ của HCl: H2N-CH2-COOH + HCl → ClH3N-CH2-COOH. Tỉ lệ 1 : 1.\nBước 2: n(Gly) = 7.5/75 = 0.1 mol nên n(HCl) = 0.1 mol, m(HCl) = 0.1 × 36.5 = 3.65 g. Bảo toàn khối lượng: m(muối) = 7.5 + 3.65 = 11.15 g.\nBước 3: Khối lượng muối là 11.15 g, khớp với giá trị 11,15 g.\nKiểm tra: M(muối ClH3N-CH2-COOH) = 111.5; 0.1 × 111.5 = 11.15 g. Đúng.\nLỗi thường gặp: kết quả 9,7 g là khối lượng muối H2N-CH2-COONa khi dùng NaOH (0.1 × 97); 7,5 g là quên cộng khối lượng HCl; 3,65 g chỉ là khối lượng HCl phản ứng.\nMẹo: m(muối) = m(amino acid) + 36.5 × số nhóm -NH2 × n; với NaOH thì tăng 22 g mỗi mol nhóm -COOH."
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
    "explanation": "Bước 1: Alanine có nhóm -COOH phản ứng với NaOH: CH3CH(NH2)COOH + NaOH → CH3CH(NH2)COONa + H2O, tỉ lệ 1 : 1. Sau đó dùng C% = m(chất tan)/m(dung dịch) × 100%.\nBước 2: n(Ala) = 17.8/89 = 0.2 mol nên n(NaOH) = 0.2 mol, m(NaOH) = 0.2 × 40 = 8 g. Dung dịch NaOH 10%: m(dd) = 8 × 100/10 = 80 g.\nBước 3: Khối lượng dung dịch NaOH là 80 g, khớp với giá trị 80 g.\nKiểm tra: 80 g dung dịch chứa 10% = 8 g NaOH, đúng bằng 0.2 mol. Đúng.\nLỗi thường gặp: kết quả 8 g là quên bước chia cho nồng độ (đó chỉ là khối lượng NaOH nguyên chất); 160 g là nhân đôi do coi 1 mol Ala cần 2 mol NaOH; 40 g không có cơ sở.\nMẹo: đề hỏi \"khối lượng dung dịch\" thì phải đổi từ chất tan sang dung dịch bằng nồng độ phần trăm."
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
    "explanation": "Bước 1: α-amino acid X có 1 nhóm -NH2 nên phản ứng với HCl theo tỉ lệ 1 : 1; dùng bảo toàn khối lượng để tìm HCl, rồi suy ra M(X).\nBước 2: m(HCl) = m(muối) - m(X) = 22.3 - 15 = 7.3 g, n(HCl) = 7.3/36.5 = 0.2 mol. n(X) = n(HCl) = 0.2 mol. M(X) = 15/0.2 = 75 g/mol.\nBước 3: M = 75 ứng với H2N-CH2-COOH, đó là glycine (CH2 = 14, NH2 = 16, COOH = 45; tổng 75).\nKiểm tra: alanine M = 89, valine M = 117, phenylalanine M = 165; với 15 g mỗi chất, n(X) lần lượt khoảng 0.168, 0.128, 0.091 mol nên khối lượng muối khác 22.3 g.\nLỗi thường gặp: quên rằng khối lượng tăng chỉ do HCl.\nMẹo: amino acid thường gặp: Gly 75, Ala 89, Val 117, Lys 146, Glu 147, Phe 165. Thuộc M để đoán nhanh."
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
    "explanation": "Bước 1: Môi trường dung dịch amino acid phụ thuộc vào số nhóm -NH2 (base) và số nhóm -COOH (acid): số NH2 nhiều hơn thì tính base, quỳ tím hóa xanh; số COOH nhiều hơn thì tính acid, quỳ tím hóa đỏ; bằng nhau thì gần trung tính, quỳ không đổi màu.\nBước 2: Lysine H2N[CH2]4CH(NH2)COOH có 2 nhóm -NH2 và 1 nhóm -COOH nên tính base trội, làm quỳ tím hóa xanh.\nBước 3: Loại trừ: glycine và alanine có 1 nhóm -NH2 và 1 nhóm -COOH nên gần trung tính, quỳ không đổi màu; acid glutamic có 1 nhóm -NH2 và 2 nhóm -COOH nên tính acid trội, quỳ tím hóa đỏ.\nMẹo ghi nhớ: Lys (2 NH2) làm xanh; Glu (2 COOH) làm đỏ; Gly, Ala, Val không đổi màu."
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
    "explanation": "Bước 1: Amino acid có nhóm -COOH (cho H⁺) và nhóm -NH2 (nhận H⁺) trong cùng một phân tử nên có thể tự trung hòa nội phân tử.\nBước 2: Nhóm -COOH cho proton cho nhóm -NH2 tạo ion lưỡng cực H3N⁺-CHR-COO⁻ (tổng điện tích bằng 0). Ở trạng thái kết tinh, amino acid tồn tại chủ yếu ở dạng ion lưỡng cực này. Vì ở dạng ion nên amino acid là chất rắn kết tinh, tan tốt trong nước, nhiệt độ nóng chảy cao (glycine khoảng 233 độ C, kèm phân hủy).\nBước 3: Loại trừ: phân tử trung hòa H2N-CHR-COOH chỉ tồn tại rất ít; ion dương H3N⁺-CHR-COOH hình thành trong môi trường acid; ion âm H2N-CHR-COO⁻ hình thành trong môi trường kiềm.\nMẹo: trong dung dịch, dạng tồn tại phụ thuộc pH (cation, ion lưỡng cực, anion), thể hiện tính lưỡng tính."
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
    "explanation": "Bước 1: Mỗi amino acid ở đây có 1 nhóm -NH2 nên n(HCl) phản ứng = tổng số mol amino acid. Dùng bảo toàn khối lượng: m(muối) = m(amino acid) + m(HCl).\nBước 2: n(Gly) = 7.5/75 = 0.1 mol; n(Ala) = 17.8/89 = 0.2 mol. n(HCl) = 0.1 + 0.2 = 0.3 mol, m(HCl) = 0.3 × 36.5 = 10.95 g. m(muối) = 7.5 + 17.8 + 10.95 = 36.25 g.\nBước 3: Khối lượng muối là 36.25 g, khớp với giá trị 36,25 g.\nKiểm tra: 0.1 × 111.5 (ClH3NCH2COOH) + 0.2 × 125.5 (CH3CH(NH3Cl)COOH) = 11.15 + 25.1 = 36.25 g. Đúng.\nLỗi thường gặp: kết quả 31,9 g là muối natri khi dùng NaOH; 25,3 g là tổng khối lượng amino acid (7.5 + 17.8); 47,2 g là cộng nhầm gấp đôi khối lượng HCl.\nMẹo: không cần viết từng phản ứng, chỉ cần tổng mol nhóm -NH2."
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
    "explanation": "Bước 1: Dạng bài tăng khối lượng. Nhóm -COOH + NaOH → -COONa + H2O làm khối lượng tăng M(Na) - M(H) = 23 - 1 = 22 g trên mỗi mol nhóm -COOH.\nBước 2: Độ tăng 4.4 g ứng với 0.1 mol X nên mỗi mol X tăng 44 g, tương ứng 44/22 = 2 nhóm -COOH. X có 1 nhóm -NH2 và 2 nhóm -COOH, đó là acid glutamic HOOC[CH2]2CH(NH2)COOH.\nBước 3: Vậy X là acid glutamic, khớp với đáp án.\nKiểm tra: acid glutamic M = 147; 0.1 mol có khối lượng 14.7 g, muối disodium M = 191, khối lượng 19.1 g, tăng 4.4 g. Đúng.\nLỗi thường gặp: glycine, alanine, lysine chỉ có 1 nhóm -COOH nên 0.1 mol chỉ tăng 2.2 g.\nMẹo: Δm = 22 × (số COOH) × n với NaOH; Δm = 36.5 × (số NH2) × n với HCl."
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
    "explanation": "Bước 1: Đốt cháy alanine C3H7NO2 cho CO2, H2O và N2. Cân bằng: C3H7NO2 + 3.75O2 → 3CO2 + 3.5H2O + 0.5N2.\nBước 2: n(Ala) = 8.9/89 = 0.1 mol. n(CO2) = 3 × 0.1 = 0.3 mol, m(CO2) = 0.3 × 44 = 13.2 g. n(H2O) = 7/2 × 0.1 = 0.35 mol, m(H2O) = 0.35 × 18 = 6.3 g.\nBước 3: Tổng khối lượng = 13.2 + 6.3 = 19.5 g, khớp với giá trị 19,5 g.\nKiểm tra bảo toàn nguyên tố O: 2 × 0.1 + 2 × n(O2) = 2 × 0.3 + 0.35 nên n(O2) = 0.375 mol; bảo toàn khối lượng: 8.9 + 12 = 20.9 g = 19.5 + 1.4 g (N2 0.05 mol). Đúng.\nLỗi thường gặp: kết quả 13,2 g chỉ tính CO2; 18,6 g do nhầm n(H2O) = 0.3 mol; 25,8 g do nhầm n(H2O) = 0.7 mol (coi 7 H thành 7 H2O).\nMẹo: n(H2O) = số H/2 × n(chất). N chuyển hết thành N2."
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
    "explanation": "Bước 1: Tên thay thế IUPAC của acid: \"acid\" + vị trí và tên nhóm thế + tên mạch chính + \"oic\". Đánh số mạch chính bắt đầu từ C của nhóm -COOH (C1).\nBước 2: Mạch CH3CH(NH2)COOH có 3 C: C1 là -COOH, C2 mang nhóm -NH2, C3 là -CH3. Mạch chính có 3 C là propanoic nên tên là acid 2-aminopropanoic (tên thường: acid α-aminopropionic).\nBước 3: Loại trừ: acid aminoethanoic có 2 C, là glycine; acid 3-aminopropanoic có NH2 ở C3, là β-alanine (không phải α-amino acid); acid 2-aminobutanoic có 4 C.\nMẹo: alanine viết tắt Ala, M = 89; glycine acid aminoethanoic (Gly, M = 75); valine acid 2-amino-3-methylbutanoic (Val, M = 117)."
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
    "explanation": "Bước 1: Peptide là hợp chất chứa từ 2 đến 50 gốc α-amino acid liên kết với nhau bằng liên kết peptide -CO-NH-.\nBước 2: Liên kết peptide hình thành khi nhóm -COOH của amino acid này kết hợp với nhóm -NH2 của amino acid kia, tách ra một phân tử H2O (phản ứng trùng ngưng). Ví dụ H2N-CH2-COOH + H2N-CH(CH3)-COOH → H2N-CH2-CO-NH-CH(CH3)-COOH + H2O (Gly-Ala). Khớp với ý đầu tiên.\nBước 3: Loại trừ: hai nhóm -NH2 hay hai nhóm -COOH không thể tạo liên kết -CO-NH-; nhóm -OH của alcohol với -COOH tạo liên kết ester -COO- chứ không phải liên kết peptide.\nMẹo: liên kết peptide là liên kết amide giữa các α-amino acid. Mỗi liên kết peptide hình thành giải phóng 1 H2O."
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
    "explanation": "Bước 1: Trong peptide mạch hở, các gốc α-amino acid nối với nhau thành chuỗi nối tiếp, nên n gốc amino acid có n - 1 liên kết peptide (mỗi liên kết nối hai gốc kề nhau).\nBước 2: Pentapeptide gồm 5 gốc amino acid nên có 5 - 1 = 4 liên kết peptide.\nBước 3: Khớp với kết quả 4 liên kết. Loại trừ: kết quả 5 là sai lầm khi nhầm với peptide mạch vòng (n gốc có n liên kết); kết quả 3 và 6 không phù hợp quy tắc n - 1.\nMẹo ghi nhớ: đipeptide có 1, tripeptide có 2, tetrapeptide có 3, pentapeptide có 4 liên kết peptide. Khi thủy phân hoàn toàn n gốc cần n - 1 phân tử H2O."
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
    "explanation": "Bước 1: Thứ tự các gốc trong peptide có ý nghĩa: đầu N (còn nhóm -NH2 tự do) khác đầu C (còn nhóm -COOH tự do), nên Gly-Ala khác Ala-Gly. Đề cho phép cả hai gốc giống nhau.\nBước 2: Đipeptide có 2 vị trí, mỗi vị trí chọn Gly hoặc Ala nên có 2² = 4 đipeptide: Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly.\nBước 3: Tổng là 4 đipeptide, khớp với kết quả 4. Gly-Ala và Ala-Gly là đồng phân của nhau.\nLoại trừ: kết quả 2 chỉ đúng nếu chỉ tính các đipeptide chứa cả hai amino acid (Gly-Ala và Ala-Gly); kết quả 3 là quên một trong hai chiều; kết quả 6 không có cơ sở.\nMẹo: từ x amino acid khác nhau tạo tối đa xⁿ peptide có n gốc nếu cho phép lặp; nếu mỗi amino acid chỉ xuất hiện một lần thì có x! đồng phân (ví dụ 3 amino acid cho 3! = 6 tripeptide)."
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
    "explanation": "Bước 1: Thủy phân peptide trong kiềm: peptide + nNaOH → muối của n amino acid + H2O. Với đipeptide Gly-Ala (có 1 liên kết peptide và 1 nhóm -COOH tự do), cần 2 NaOH. Dùng bảo toàn khối lượng, nhớ trừ nước tạo thành.\nBước 2: n(Gly-Ala) = 14.6/146 = 0.1 mol; n(NaOH) = 0.2 mol (8 g); n(H2O) tạo thành = 0.1 mol (1.8 g). m(muối) = 14.6 + 8 - 1.8 = 20.8 g.\nBước 3: Khối lượng muối là 20.8 g, khớp với giá trị 20,8 g.\nKiểm tra: H2N-CH2-COONa (M = 97) và H2N-CH(CH3)-COONa (M = 111): 0.1 × 97 + 0.1 × 111 = 9.7 + 11.1 = 20.8 g. Đúng.\nLỗi thường gặp: kết quả 22,6 g là quên trừ khối lượng nước (14.6 + 8); 24,4 g là cộng nhầm nước thay vì trừ; 16,4 g chỉ cộng nước vào peptide.\nMẹo: khi thủy phân peptide bằng NaOH, số mol H2O tạo thành bằng số nhóm -COOH tự do của peptide (ở đây 1 nhóm nên 1 H2O), còn NaOH = số gốc amino acid."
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
    "explanation": "Bước 1: Phản ứng màu biuret: peptide và protein có từ 2 liên kết peptide trở lên (tripeptide trở lên) phản ứng với Cu(OH)2 trong môi trường kiềm tạo phức màu tím đặc trưng.\nBước 2: Lòng trắng trứng là protein, khi thêm Cu(OH)2 trong kiềm xuất hiện màu tím. Khớp với ý đầu tiên.\nBước 3: Loại trừ: kết tủa đỏ gạch Cu2O là của nhóm -CHO khi đun nóng; màu xanh lam là của phức Cu(OH)2 với polyol (glycerol, glucose) hoặc của Cu(OH)2 chưa phản ứng; không có khí thoát ra vì không có phản ứng giải phóng khí.\nMẹo: đipeptide (chỉ 1 liên kết peptide) và amino acid không cho phản ứng biuret. Dùng Cu(OH)2 để phân biệt protein (tím) với polyol (xanh lam)."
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
    "explanation": "Bước 1: Thủy phân peptide trong dung dịch HCl dư: peptide + (n - 1)H2O + nHCl → muối clorua của các amino acid. Tripeptide: n = 3, cần 2 H2O và 3 HCl.\nBước 2: n(peptide) = 20.3/203 = 0.1 mol; n(H2O) = 0.2 mol (3.6 g); n(HCl) = 0.3 mol (10.95 g). Bảo toàn khối lượng: m(muối) = 20.3 + 3.6 + 10.95 = 34.85 g.\nBước 3: Khối lượng muối là 34.85 g, khớp với giá trị 34,85 g.\nKiểm tra: muối gồm 0.1 mol ClH3NCH(CH3)COOH (M = 125.5) và 0.2 mol ClH3NCH2COOH (M = 111.5): 12.55 + 22.3 = 34.85 g. Đúng.\nLỗi thường gặp: kết quả 31,25 g là quên khối lượng nước; 36,65 g là cộng nhầm 3 phân tử H2O; 23,9 g chỉ cộng nước, quên HCl.\nMẹo: m(muối) = m(peptide) + 18 × (n - 1) × n(peptide) + 36.5 × n × n(peptide) với n là số gốc amino acid (mỗi gốc có 1 nhóm -NH2)."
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
    "explanation": "Bước 1: Protein bị biến tính khi chịu tác dụng của nhiệt độ, acid, base, muối kim loại nặng hoặc cồn. Biến tính là sự thay đổi cấu trúc không gian, thường không thuận nghịch, protein đông tụ và kết tủa.\nBước 2: Protein thịt cua tan trong nước ở dạng keo; khi đun nóng bị đông tụ thành từng mảng nổi lên, đó là riêu cua. Khớp với ý sự đông tụ protein khi đun nóng.\nBước 3: Loại trừ: thủy phân protein cần acid, base hay enzyme và đun lâu, sản phẩm là amino acid chứ không tạo mảng; lên men protein thành rượu không xảy ra; oxi hóa bởi oxygen trong không khí không gây hiện tượng này.\nMẹo: các hiện tượng tương tự: lòng trắng trứng đông lại khi luộc, sữa đậu nành đông lại khi cho acid (làm đậu phụ), sữa chua đông lại khi lên men."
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
    "explanation": "Bước 1: Dạng bài xác định phân tử khối từ phần trăm nguyên tố. %m(S) = (số nguyên tử S × 32)/M(X) × 100%. Biến đổi để tìm M(X).\nBước 2: Khối lượng S trong 1 phân tử X = 2 × 32 = 64 đvC, chiếm 0.32% khối lượng phân tử. M(X) = 64 × 100/0.32 = 20 000.\nBước 3: Phân tử khối của X là 20 000, khớp với giá trị 20 000.\nKiểm tra: 64/20 000 = 0.0032 = 0.32%. Thay ngược đúng.\nLỗi thường gặp: kết quả 10 000 là coi X chỉ có 1 nguyên tử S (32/0.0032); 40 000 ứng với 4 nguyên tử S; 6 400 do nhầm thành 1% thay vì 0.32%.\nMẹo: M = (số nguyên tử × M nguyên tố × 100)/%. Dạng bài này cũng dùng để xác định M của hemoglobin (theo %Fe) hay các polymer có nguyên tố đặc trưng."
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
    "explanation": "Bước 1: Protein đơn giản chỉ cấu tạo từ các gốc α-amino acid; protein phức tạp gồm protein đơn giản kết hợp với thành phần phi protein (nhóm ghép) như nhóm heme, acid nucleic, lipid.\nBước 2: Hemoglobin gồm globin (protein) kết hợp với nhóm heme chứa nguyên tử sắt, nên khi thủy phân ngoài α-amino acid còn thu được heme. Do đó hemoglobin là protein phức tạp.\nBước 3: Loại trừ: albumin (lòng trắng trứng), keratin (tóc, móng) và fibroin (tơ tằm) đều chỉ gồm các gốc α-amino acid nên là protein đơn giản.\nMẹo: protein phức tạp thường gặp: hemoglobin (heme), nucleoprotein (acid nucleic), lipoprotein (lipid), glycoprotein (đường). Protein đơn giản: albumin, globulin, keratin, collagen, fibroin."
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
    "explanation": "Bước 1: Thủy phân hoàn toàn tetrapeptide mạch hở (4 gốc) cần 3 phân tử H2O: X + 3H2O → các α-amino acid. Dùng bảo toàn khối lượng, tìm số mol X từ tổng số mol gốc amino acid.\nBước 2: n(Gly) = 22.5/75 = 0.3 mol; n(Ala) = 8.9/89 = 0.1 mol; tổng 0.4 mol gốc. n(X) = 0.4/4 = 0.1 mol; n(H2O) = 3 × 0.1 = 0.3 mol (5.4 g). m = 22.5 + 8.9 - 5.4 = 26.0 g.\nBước 3: Giá trị của m là 26.0 g (M(X) = 260), khớp với giá trị 26,0.\nKiểm tra: M(X) = 3 × 75 + 89 - 3 × 18 = 225 + 89 - 54 = 260; 0.1 × 260 = 26 g. Đúng.\nLỗi thường gặp: kết quả 31,4 g là tổng khối lượng amino acid (quên trừ nước); 36,8 g là cộng nước thay vì trừ; 29,6 g chỉ trừ 1 phân tử nước.\nMẹo: m(peptide) = m(amino acid) - 18 × (n - 1) × n(peptide); n(peptide) = tổng gốc/n."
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
    "explanation": "Bước 1: Chất béo là triester của glycerol với các acid béo mạch dài. Thủy phân trong dung dịch kiềm (xà phòng hóa) là phản ứng một chiều: (RCOO)3C3H5 + 3NaOH → 3RCOONa + C3H5(OH)3.\nBước 2: Áp dụng: đun nóng chất béo với NaOH thu được glycerol và muối sodium của acid béo (thành phần chính của xà phòng). Khớp với ý đầu tiên.\nBước 3: Loại trừ: ethylene glycol sai vì alcohol tạo ra từ chất béo là glycerol (ba chức) chứ không phải ethylene glycol; glycerol và acid béo tự do là sản phẩm thủy phân trong môi trường acid (phản ứng thuận nghịch), không phải trong NaOH; ethanol không phải alcohol của chất béo.\nMẹo: thủy phân trong acid cho acid béo + glycerol (thuận nghịch); trong kiềm cho muối acid béo + glycerol (một chiều, gọi là xà phòng hóa)."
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
    "explanation": "Bước 1: Phản ứng thủy phân trong môi trường acid chỉ xảy ra với carbohydrate có liên kết glycoside: disaccharide và polysaccharide. Monosaccharide là đơn vị nhỏ nhất nên không thủy phân được.\nBước 2: Glucose là monosaccharide nên không bị thủy phân, khớp với yêu cầu đề.\nBước 3: Loại trừ: saccharose (disaccharide) thủy phân cho glucose và fructose; tinh bột và cellulose (polysaccharide) thủy phân hoàn toàn cho glucose khi có acid hoặc enzyme xúc tác.\nMẹo ghi nhớ: monosaccharide (glucose, fructose, galactose) không thủy phân; disaccharide (saccharose, maltose, lactose) cho 2 monosaccharide; polysaccharide (tinh bột, cellulose) cho nhiều monosaccharide. Đây là câu hỏi lí thuyết rất hay gặp trong đề thi tốt nghiệp."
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
    "explanation": "Bước 1: Phản ứng tráng bạc cần nhóm có tính khử giống aldehyde H-C(=O)-. Ester của acid formic có dạng HCOOR, chứa H-CO-O- nên vẫn còn nguyên tử H gắn trực tiếp vào C của nhóm carbonyl.\nBước 2: Áp dụng: HCOOCH3 (methyl formate) tráng bạc: HCOOCH3 + 2[Ag(NH3)2]OH → (NH4)2CO3 + 2Ag↓ + CH3OH + 2NH3, tỉ lệ ester : Ag = 1 : 2.\nBước 3: Loại trừ: CH3COOCH3, CH3COOC2H5 và C2H5COOCH3 là ester của acid acetic và acid propanoic, không có H gắn trực tiếp vào C của nhóm carbonyl nên không tham gia tráng bạc.\nMẹo: ester tráng bạc được khi và chỉ khi có dạng HCOOR. Các chất khác cũng tráng bạc: aldehyde, glucose, fructose, maltose, acid formic."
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
    "explanation": "Bước 1: Ester no, đơn chức, mạch hở có CTPT CnH2nO2, M = 14n + 32. Đốt cháy cho n(CO2) = n × n(ester).\nBước 2: n(CO2) = 6.72/22.4 = 0.3 mol. n(ester) = 7.4/(14n + 32). Phương trình: n × 7.4/(14n + 32) = 0.3 nên 7.4n = 4.2n + 9.6, suy ra 3.2n = 9.6, n = 3.\nBước 3: Vậy X là C3H6O2 (M = 74), khớp với đáp án.\nKiểm tra: 7.4/74 = 0.1 mol; 0.1 × 3 = 0.3 mol CO2, đúng dữ kiện.\nLỗi thường gặp: C2H4O2 (M = 60) cho n(CO2) = 2 × 7.4/60 ≈ 0.247 mol; C4H8O2 (M = 88) cho 4 × 7.4/88 ≈ 0.336 mol; C5H10O2 (M = 102) cho 5 × 7.4/102 ≈ 0.363 mol; đều khác 0.3 mol.\nMẹo: số C = n(CO2)/n(ester) = 0.3/0.1 = 3 khi biết M = 74 (bằng cách thử các M)."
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
    "explanation": "Bước 1: Thủy phân ester bằng NaOH: CH3COOC2H5 + NaOH → CH3COONa + C2H5OH. Cần xác định chất dư, vì chất rắn sau khi cô cạn gồm muối và NaOH dư (ethanol bay hơi).\nBước 2: n(ester) = 8.8/88 = 0.1 mol; n(NaOH) = 0.15 × 1 = 0.15 mol nên NaOH dư 0.05 mol. Chất rắn gồm CH3COONa: 0.1 × 82 = 8.2 g và NaOH dư: 0.05 × 40 = 2 g.\nBước 3: m(rắn) = 8.2 + 2 = 10.2 g, khớp với giá trị 10,2 g.\nKiểm tra bảo toàn khối lượng: 8.8 + 6.0 (NaOH ban đầu) = 14.8 g = 10.2 g rắn + 4.6 g ethanol (0.1 × 46). Đúng.\nLỗi thường gặp: kết quả 8,2 g quên NaOH dư; 14,2 g là cộng cả 6 g NaOH ban đầu với 8.2 g muối; 6,0 g là chỉ khối lượng NaOH ban đầu.\nMẹo: với bài ester + kiềm, luôn kiểm tra chất dư rồi cộng NaOH dư vào chất rắn."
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
    "explanation": "Bước 1: Hai quá trình nối tiếp: C6H12O6 → 2C2H5OH + 2CO2 (hiệu suất 75%); CO2 + Ca(OH)2 dư → CaCO3↓ + H2O. Tính ngược từ kết tủa, nhớ chia hiệu suất để tìm lượng glucose ban đầu.\nBước 2: n(CaCO3) = 30/100 = 0.3 mol nên n(CO2) = 0.3 mol. n(glucose phản ứng) = 0.3/2 = 0.15 mol. Với H = 75%: n(glucose ban đầu) = 0.15/0.75 = 0.2 mol.\nBước 3: m = 0.2 × 180 = 36 g, khớp với giá trị 36.\nKiểm tra: 36 g glucose = 0.2 mol, phản ứng 75% là 0.15 mol cho 0.3 mol CO2, ra 30 g CaCO3. Đúng.\nLỗi thường gặp: kết quả 27 g là quên hiệu suất (0.15 × 180); 54 g là quên hệ số 2 (0.3 × 180); 20.25 g là nhân hiệu suất thay vì chia (27 × 0.75).\nMẹo: tìm lượng chất đầu thì chia hiệu suất; m = n(CaCO3)/2/H × 180."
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
    "explanation": "Bước 1: Đếm peptide có thứ tự: các gốc xếp theo chuỗi nên thứ tự quan trọng (đầu N khác đầu C), các sắp xếp khác nhau là các đồng phân khác nhau.\nBước 2: Mỗi vị trí trong tripeptide là Gly hoặc Ala nên có 2³ = 8 tripeptide. Trừ các chất chỉ chứa một loại gốc: Gly-Gly-Gly và Ala-Ala-Ala (2 chất). Số tripeptide chứa cả hai loại amino acid = 8 - 2 = 6.\nBước 3: Liệt kê kiểm tra: Gly-Gly-Ala, Gly-Ala-Gly, Ala-Gly-Gly, Ala-Ala-Gly, Ala-Gly-Ala, Gly-Ala-Ala. Đúng 6 chất.\nLoại trừ: kết quả 8 là quên loại hai chất chỉ có một loại gốc; kết quả 4 và 3 là quên các sắp xếp khác thứ tự.\nMẹo: tripeptide gồm 2 amino acid có chứa cả hai loại: 2³ - 2 = 6; tripeptide gồm 3 amino acid khác nhau: 3! = 6."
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
    "explanation": "Bước 1: Chỉ số acid = số mg KOH cần để trung hòa acid béo tự do trong 1 g chất béo. Cần tính khối lượng KOH (mg) rồi chia cho khối lượng chất béo (g).\nBước 2: n(KOH) = 0.015 L × 0.1 = 0.0015 mol; m(KOH) = 0.0015 × 56 = 0.084 g = 84 mg. Chỉ số acid = 84/14 = 6.\nBước 3: Chỉ số acid của mẫu là 6, khớp với giá trị 6.\nKiểm tra đơn vị: mg KOH/g chất béo; 6 mg trên 1 g nên 14 g cần 84 mg. Đúng.\nLỗi thường gặp: kết quả 84 là chưa chia cho 14 g; 1.5 là số mmol KOH (1.5 mmol), chưa đổi sang khối lượng; 8.4 là sai khi đổi đơn vị.\nMẹo: chỉ số acid = n(KOH) × 56 × 1000/m(chất béo). Chỉ số acid cao thì chất béo chứa nhiều acid béo tự do, tức bị ôi."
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
    "explanation": "Bước 1: Thủy phân: saccharose → glucose + fructose; maltose → 2 glucose. Glucose và fructose đều cho 2Ag khi tráng bạc (trong môi trường kiềm fructose chuyển thành glucose).\nBước 2: n(X) = 34.2/342 = 0.1 mol nên n(saccharose) = n(maltose) = 0.05 mol. Từ saccharose: 0.05 mol glucose + 0.05 mol fructose; từ maltose: 0.1 mol glucose. Tổng monosaccharide = 0.05 + 0.05 + 0.1 = 0.2 mol. n(Ag) = 2 × 0.2 = 0.4 mol.\nBước 3: m(Ag) = 0.4 × 108 = 43.2 g, khớp với giá trị 43,2 g.\nKiểm tra: tổng khối lượng sản phẩm 34.2 + 1.8 = 36 g = 0.2 mol × 180 g. Đúng với 0.2 mol hexose.\nLỗi thường gặp: kết quả 32,4 g là quên fructose (chỉ 0.15 mol glucose cho 0.3 mol Ag); 21,6 g và 86,4 g là chia đôi hoặc nhân đôi kết quả.\nMẹo: hỗn hợp saccharose + maltose cùng mol cho 4 monosaccharide trên 2 mol disaccharide."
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
    "explanation": "Bước 1: Mọi chất đều có dạng Cn(H2O)m (glucose, fructose C6H12O6; saccharose C12H22O11; cellulose (C6H10O5)n). Đốt cháy: Cn(H2O)m + nO2 → nCO2 + mH2O. Nghĩa là n(O2) = n(CO2) cho mọi chất.\nBước 2: n(CO2) = 13.2/44 = 0.3 mol nên n(O2) = 0.3 mol.\nBước 3: V(O2) = 0.3 × 22.4 = 6.72 L (đktc), khớp với giá trị 6,72 L.\nKiểm tra bảo toàn O: O trong carbohydrate bằng O trong phần H2O (m nguyên tử), nên O2 chỉ dùng cho C thành CO2: số mol O2 = số mol CO2. Đúng.\nLỗi thường gặp: kết quả 13,44 L ứng với 0.6 mol (nhân đôi); 4,48 L và 3,36 L ứng với n(O2) = 0.2 và 0.15 mol, là các tỉ lệ sai (2/3 và 1/2).\nMẹo: gặp bài đốt cháy carbohydrate thì dùng ngay n(O2) = n(CO2), không cần biết khối lượng m."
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
    "explanation": "Bước 1: Bậc của amine bằng số nguyên tử H trong NH3 bị thay bằng gốc hydrocarbon, tức là số gốc hydrocarbon gắn trực tiếp với N. Amine bậc một có 1 gốc, bậc hai có 2 gốc, bậc ba có 3 gốc.\nBước 2: (CH3)2NH có 2 gốc CH3 gắn với N nên là amine bậc hai (dimethylamine).\nBước 3: Loại trừ: CH3NH2 và C6H5NH2 chỉ có 1 gốc hydrocarbon nên là amine bậc một; (CH3)3N có 3 gốc nên là amine bậc ba.\nMẹo ghi nhớ: bậc amine khác bậc alcohol (bậc alcohol tính theo C mang nhóm -OH). Đếm số gốc R gắn với N: R-NH2 (bậc 1), R2NH (bậc 2), R3N (bậc 3). Câu hỏi này rất hay gặp trong đề tốt nghiệp."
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
    "explanation": "Bước 1: C3H9N là amine no, đơn chức, mạch hở (DBE = 0). Liệt kê có hệ thống theo bậc amine.\nBước 2: Bậc một: CH3CH2CH2NH2 (propylamine) và (CH3)2CHNH2 (isopropylamine): 2 đồng phân. Bậc hai: CH3NHCH2CH3 (ethylmethylamine): 1 đồng phân. Bậc ba: (CH3)3N (trimethylamine): 1 đồng phân.\nBước 3: Tổng = 2 + 1 + 1 = 4 đồng phân, khớp với kết quả 4.\nLoại trừ: kết quả 3 là bỏ một dạng (thường quên isopropylamine hoặc bậc ba); kết quả 2 và 5 không khớp danh sách.\nMẹo: số đồng phân amine no đơn chức: CH5N có 1, C2H7N có 2, C3H9N có 4, C4H11N có 8. Hãy nhớ dãy 1, 2, 4, 8."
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
    "explanation": "Bước 1: Tính base phụ thuộc mật độ electron trên N. Gốc alkyl đẩy electron (+I) làm tăng mật độ electron nên tính base tăng; gốc phenyl hút electron (cặp electron tự do của N liên hợp với vòng benzene) làm tính base giảm.\nBước 2: Xếp hạng: C6H5NH2 (yếu nhất) < NH3 < CH3NH2 < (CH3)2NH (mạnh nhất). Amine bậc hai có hai gốc đẩy electron nên mạnh hơn bậc một.\nBước 3: Dãy này khớp với ý đầu tiên. Loại trừ: các dãy còn lại đặt aniline hoặc amine bậc hai sai vị trí, hoặc đảo hẳn thứ tự (ví dụ aniline mạnh nhất).\nMẹo ghi nhớ: amine béo > NH3 > amine thơm; trong amine béo thường bậc 2 > bậc 1 (trong nước). Aniline là base yếu nhất, không làm đổi màu quỳ tím."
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
    "explanation": "Bước 1: Ethylamine phản ứng với HCl theo tỉ lệ 1 : 1: C2H5NH2 + HCl → C2H5NH3Cl. Dùng bảo toàn khối lượng: m(muối) = m(amine) + m(HCl).\nBước 2: n(C2H5NH2) = 4.5/45 = 0.1 mol nên n(HCl) = 0.1 mol, m(HCl) = 0.1 × 36.5 = 3.65 g. m(muối) = 4.5 + 3.65 = 8.15 g.\nBước 3: Khối lượng muối là 8.15 g, khớp với giá trị 8,15 g.\nKiểm tra: M(C2H5NH3Cl) = 45 + 36.5 = 81.5; 0.1 × 81.5 = 8.15 g. Đúng.\nLỗi thường gặp: kết quả 6,75 g là khối lượng muối CH3NH3Cl (nhầm sang methylamine, 0.1 × 67.5); 11,8 g là cộng HCl hai lần (4.5 + 7.3); 3,65 g chỉ là khối lượng HCl phản ứng.\nMẹo: amine đơn chức luôn tăng 36.5 g trên mỗi mol khi tạo muối với HCl."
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
    "explanation": "Bước 1: Amine đơn chức phản ứng với HCl theo tỉ lệ 1 : 1. Bảo toàn khối lượng cho khối lượng HCl, từ đó tính n(amine) và M.\nBước 2: m(HCl) = 13.5 - 6.2 = 7.3 g; n(HCl) = 7.3/36.5 = 0.2 mol nên n(X) = 0.2 mol. M(X) = 6.2/0.2 = 31 g/mol.\nBước 3: M = 31 ứng với CH5N (CH3NH2, methylamine), khớp với đáp án.\nKiểm tra: 0.2 mol CH3NH2 có khối lượng 0.2 × 31 = 6.2 g; muối CH3NH3Cl có M = 67.5, 0.2 × 67.5 = 13.5 g. Đúng.\nLỗi thường gặp: C2H7N có M = 45, C3H9N có M = 59, C4H11N có M = 73; các giá trị này không khớp M = 31 vì với 6.2 g thì số mol sẽ khác 0.2.\nMẹo: amine no đơn chức có M = 14n + 17; M = 31 cho n = 1 ngay."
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
    "explanation": "Bước 1: Amine no, đơn chức, mạch hở: CnH2n+3N. Đốt cháy: CnH2n+3N → nCO2 + (n + 1.5)H2O + 0.5N2 (số mol H2O = (2n + 3)/2).\nBước 2: Tỉ lệ n(CO2) : n(H2O) = n : (n + 1.5) = 2 : 3. Suy ra 3n = 2(n + 1.5) = 2n + 3, nên n = 3.\nBước 3: Công thức là C3H9N, khớp với đáp án. Kiểm tra: C3H9N cho 3 CO2 và 4.5 H2O, tỉ lệ 3 : 4.5 = 2 : 3. Đúng.\nLoại trừ: C2H7N cho 2 : 3.5 = 4 : 7; C4H11N cho 4 : 5.5 = 8 : 11; CH5N cho 1 : 2.5 = 2 : 5; đều khác 2 : 3.\nLỗi thường gặp: quên tính hệ số 1.5 của H2O hoặc nhầm công thức tổng quát CnH2n+1N (thiếu 2 H).\nMẹo: với amine no đơn chức, n(H2O) - n(CO2) = 1.5 × n(amine)."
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
    "explanation": "Bước 1: Methylamine là base yếu tan trong nước: CH3NH2 + H2O ⇌ CH3NH3⁺ + OH⁻. Ion OH⁻ sinh ra kết hợp với Fe³⁺ tạo hydroxide kết tủa đặc trưng.\nBước 2: 3CH3NH2 + 3H2O + FeCl3 → Fe(OH)3↓ + 3CH3NH3Cl. Fe(OH)3 là kết tủa màu nâu đỏ, nên hiện tượng là xuất hiện kết tủa nâu đỏ.\nBước 3: Loại trừ: kết tủa trắng xanh là Fe(OH)2 (từ Fe²⁺); màu xanh lam là của Cu²⁺ (hoặc Cu(OH)2); khí mùi khai là NH3, không sinh ra ở phản ứng này.\nMẹo: dung dịch amine béo cũng giống NH3 tạo kết tủa hydroxide với dung dịch muối: Al³⁺ cho kết tủa keo trắng, Fe³⁺ cho kết tủa nâu đỏ, Cu²⁺ cho kết tủa xanh lam."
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
    "explanation": "Bước 1: Hai amine no, đơn chức phản ứng với HCl theo tỉ lệ 1 : 1. Tìm M trung bình rồi xác định hai chất kế tiếp có M kẹp hai bên.\nBước 2: n(HCl) = 0.2 × 1 = 0.2 mol nên n(hỗn hợp) = 0.2 mol. M trung bình = 10.8/0.2 = 54. Các amine: CH5N (31), C2H7N (45), C3H9N (59), C4H11N (73).\nBước 3: 45 < 54 < 59 nên hai amine kế tiếp là C2H7N và C3H9N, khớp với đáp án.\nKiểm tra: số C trung bình: (54 - 17)/14 ≈ 2.64, nằm giữa 2 và 3. Đúng.\nLoại trừ: CH5N và C2H7N có M trung bình nằm giữa 31 và 45; C3H9N và C4H11N có M trung bình nằm giữa 59 và 73; CH5N và C3H9N không kế tiếp nhau.\nMẹo: M trung bình = m/n; số C trung bình = (M - 17)/14."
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
    "explanation": "Bước 1: Amine no, đơn chức, mạch hở: CnH2n+3N. Đốt cháy: CnH2n+3N + (6n + 3)/4 O2 → nCO2 + (2n + 3)/2 H2O + 0.5N2. O2 cần cho mỗi mol amine = n + (2n + 3)/4 = (6n + 3)/4.\nBước 2: n(O2)/n(amine) = 0.375/0.1 = 3.75 nên (6n + 3)/4 = 3.75, suy ra 6n + 3 = 15, n = 2.\nBước 3: X là C2H7N, khớp với đáp án.\nKiểm tra: C2H7N + 3.75O2 → 2CO2 + 3.5H2O + 0.5N2; 0.1 mol cần 0.375 mol O2. Đúng. Các n khác: CH5N cần 2.25 mol O2/mol, C3H9N cần 5.25, C4H11N cần 6.75, đều lệch.\nLỗi thường gặp: dùng nhầm công thức CnH2n+1N hoặc quên 1/4 trong hệ số O2.\nMẹo: bảo toàn O: 2n(O2) = 2n(CO2) + n(H2O). Với n = 2: 7.5 = 4 + 3.5. Đúng."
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
    "explanation": "Bước 1: Dạng hệ hai ẩn. Gọi x = n(CH3NH2), y = n(C2H5NH2). Tổng mol: x + y = 0.2; bảo toàn C: x + 2y = n(CO2) = 0.3.\nBước 2: Lấy phương trình hai trừ phương trình một: y = 0.1, suy ra x = 0.1. m(X) = 0.1 × 31 + 0.1 × 45 = 3.1 + 4.5 = 7.6 g.\nBước 3: Khối lượng hỗn hợp là 7.6 g, khớp với giá trị 7,6 g.\nKiểm tra: số C trung bình = 0.3/0.2 = 1.5, nằm giữa 1 và 2, đúng với hỗn hợp CH3NH2 và C2H5NH2 cùng mol. M trung bình = 7.6/0.2 = 38 = (31 + 45)/2. Đúng.\nLỗi thường gặp: kết quả 6,2 g là coi toàn bộ là CH3NH2 (0.2 × 31); 9,0 g là coi toàn bộ là C2H5NH2 (0.2 × 45); 15,2 g là nhân đôi.\nMẹo: số C trung bình 1.5 nên hai chất có số mol bằng nhau."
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
    "explanation": "Bước 1: Nhóm -NH2 là nhóm đẩy electron mạnh, hoạt hóa vòng benzene ở các vị trí ortho và para so với nhóm amino.\nBước 2: Vì vậy aniline phản ứng với nước bromine ngay ở nhiệt độ thường, không cần xúc tác: C6H5NH2 + 3Br2 → 2,4,6-tribromoaniline (C6H2Br3NH2)↓ + 3HBr. Sản phẩm là kết tủa trắng, mất màu nâu đỏ của nước bromine. Đây là phản ứng nhận biết aniline.\nBước 3: Loại trừ: kết tủa vàng không phải màu của tribromoaniline; không có khí thoát ra (HBr tan trong dung dịch); dung dịch không có màu xanh lam vì không có ion Cu²⁺.\nMẹo: phenol cũng cho kết tủa trắng tribromophenol với nước bromine. Aniline tác dụng Br2 không cần xúc tác Fe, còn benzene thì cần Br2 khan và xúc tác Fe."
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
    "explanation": "Bước 1: Aniline + nước bromine: C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr, tỉ lệ aniline : kết tủa = 1 : 1 (Br thế vào 3 vị trí 2, 4, 6).\nBước 2: n(aniline) = 9.3/93 = 0.1 mol nên n(kết tủa) = 0.1 mol (H = 100%).\nBước 3: m = 0.1 × 330 = 33.0 g, khớp với giá trị 33,0 g.\nKiểm tra bảo toàn khối lượng: 9.3 + 0.3 × 160 (Br2) = 57.3 g = 33.0 g kết tủa + 0.3 × 81 (HBr) = 24.3 g. Hai vế bằng nhau.\nLỗi thường gặp: kết quả 25,1 g ứng với dẫn xuất dibromo (M = 251); 17,2 g ứng với dẫn xuất monobromo (M = 172); 99,0 g là nhân thêm 3 vì nhầm hệ số của Br2 với hệ số sản phẩm.\nMẹo: M(C6H2Br3NH2) = M(aniline) + 3 × 79 = 93 + 237 = 330."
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
    "explanation": "Bước 1: Aniline + 3Br2 → 2,4,6-tribromoaniline + 3HBr. Tìm n(Br2) = 3 × n(aniline), đổi sang khối lượng Br2 rồi chia cho nồng độ để ra khối lượng dung dịch.\nBước 2: n(aniline) = 4.65/93 = 0.05 mol nên n(Br2) = 0.15 mol, m(Br2) = 0.15 × 160 = 24 g. Dung dịch Br2 3%: m(dd) = 24 × 100/3 = 800 g.\nBước 3: Cần tối thiểu 800 g dung dịch, khớp với giá trị 800 g.\nKiểm tra: 800 g × 3% = 24 g Br2 = 0.15 mol, đủ cho 0.05 mol aniline. Đúng.\nLỗi thường gặp: kết quả 266,7 g là coi 1 mol aniline chỉ cần 1 mol Br2 (8 g chia 3%); 240 g là tính nhầm nồng độ 10%; 80 g là tính nhầm nồng độ 30%.\nMẹo: đề hỏi dung dịch (khối lượng dung dịch) thì cuối cùng chia cho nồng độ C%; nhớ M(Br2) = 160."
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
    "explanation": "Bước 1: Aniline C6H5NH2 là amine thơm: chất lỏng không màu, độc, ít tan trong nước, để lâu bị oxi hóa hóa nâu. Tính base rất yếu do cặp electron của N liên hợp với vòng benzene.\nBước 2: Vì tính base rất yếu (yếu hơn NH3), dung dịch aniline không làm đổi màu quỳ tím và phenolphthalein. Phát biểu đúng là \"không làm đổi màu quỳ tím\".\nBước 3: Loại trừ: aniline ít tan trong nước nên không tạo dung dịch base mạnh; aniline chứa vòng benzene nên không phải amine no, mạch hở; làm quỳ tím hóa xanh sai vì tính base yếu.\nMẹo ghi nhớ: methylamine, ethylamine làm quỳ tím hóa xanh; aniline thì không. Aniline tan trong dung dịch HCl vì tạo muối C6H5NH3Cl tan trong nước."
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
    "explanation": "Bước 1: Tách hỗn hợp dựa vào khác biệt tính chất hóa học: aniline là base (tạo muối tan khi gặp acid), benzene không phản ứng và không tan trong nước.\nBước 2: Cho hỗn hợp tác dụng với HCl dư: C6H5NH2 + HCl → C6H5NH3Cl (muối tan trong nước), benzene không tan nên tách thành lớp riêng, được lấy ra bằng chiết hoặc phân tách. Phần nước chứa muối được xử lí với NaOH: C6H5NH3Cl + NaOH → C6H5NH2 + NaCl + H2O, aniline tách ra (ít tan) và được thu bằng chiết.\nBước 3: Loại trừ: NaOH dư không phản ứng với aniline hay benzene nên không tách được; nước bromine biến aniline thành tribromoaniline (mất aniline); NaCl bão hòa không phản ứng.\nMẹo: nguyên tắc chung: dùng acid để chuyển amine thành muối tan, dùng base mạnh để thu lại amine."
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
    "explanation": "Bước 1: Aniline phản ứng với HCl: C6H5NH2 + HCl → C6H5NH3Cl (phenylammonium chloride), tỉ lệ 1 : 1.\nBước 2: n(aniline) = 18.6/93 = 0.2 mol nên n(muối) = 0.2 mol. m(muối) = 0.2 × 129.5 = 25.9 g.\nBước 3: Khối lượng muối là 25.9 g, khớp với giá trị 25,9 g.\nKiểm tra bảo toàn khối lượng: m(HCl) = 0.2 × 36.5 = 7.3 g nên m(muối) = 18.6 + 7.3 = 25.9 g. Đúng.\nLỗi thường gặp: kết quả 22,25 g ứng với chỉ 0.1 mol HCl (18.6 + 3.65); 7,3 g chỉ là khối lượng HCl; 18,6 g là khối lượng aniline ban đầu (quên cộng HCl).\nMẹo: m(muối) = m(amine) + 36.5 × n(amine) với amine đơn chức."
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
    "explanation": "Bước 1: Tính base phụ thuộc khả năng nhận H⁺ của cặp electron tự do trên N, tức mật độ electron trên N.\nBước 2: Trong aniline, cặp electron tự do của N liên hợp (p-π) với hệ electron π của vòng benzene nên mật độ electron trên N giảm, N khó nhận proton hơn so với NH3 (không có hệ liên hợp). Vì vậy aniline có tính base yếu hơn ammonia (pKb ≈ 9.4 so với NH3 ≈ 4.75).\nBước 3: Loại trừ: phân tử khối lớn không quyết định tính base; aniline có nguyên tử N; aniline là hợp chất cộng hóa trị chứ không phải hợp chất ion.\nMẹo: nhóm hút electron (phenyl, C=O) làm giảm tính base; nhóm đẩy electron (alkyl) làm tăng tính base. Đây là lí do aniline không làm đổi màu quỳ tím."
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
    "explanation": "Bước 1: Cả aniline và phenol đều phản ứng với nước bromine dư theo tỉ lệ 1 : 3 tạo kết tủa tribromo (tỉ lệ chất : kết tủa = 1 : 1): C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr; C6H5OH + 3Br2 → C6H2Br3OH↓ + 3HBr.\nBước 2: Gọi n(aniline) = n(phenol) = x thì 93x + 94x = 9.35 nên x = 0.05 mol. m(kết tủa) = 0.05 × 330 + 0.05 × 331 = 16.5 + 16.55 = 33.05 g.\nBước 3: Khối lượng kết tủa là 33.05 g, khớp với giá trị 33,05 g.\nKiểm tra: tổng số mol kết tủa 0.1 mol, khối lượng mol trung bình 330.5; 0.1 × 330.5 = 33.05 g. Đúng.\nLỗi thường gặp: kết quả 16,5 g chỉ tính aniline; 66,1 g gấp đôi kết quả đúng; 49,5 g là coi mỗi chất tạo 0.15 mol kết tủa (nhầm hệ số 3 của Br2).\nMẹo: tỉ lệ 1 : 1 giữa chất và kết tủa nên không cần quan tâm lượng Br2 (dư)."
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
    "explanation": "Bước 1: Aniline có công thức C6H7N. Đốt cháy cho CO2, H2O và N2: C6H7N + 7.75O2 → 6CO2 + 3.5H2O + 0.5N2.\nBước 2: n(aniline) = 9.3/93 = 0.1 mol. n(CO2) = 6 × 0.1 = 0.6 mol, m = 0.6 × 44 = 26.4 g. n(H2O) = 3.5 × 0.1 = 0.35 mol, m = 0.35 × 18 = 6.3 g.\nBước 3: Tổng m = 26.4 + 6.3 = 32.7 g, khớp với giá trị 32,7 g.\nKiểm tra bảo toàn O: 2 × n(O2) = 2 × 0.6 + 0.35 = 1.55 nên n(O2) = 0.775 mol = 7.75 × 0.1. Đúng.\nLỗi thường gặp: kết quả 26,4 g chỉ tính CO2; 31,8 g do nhầm n(H2O) = 0.3 mol; 39,0 g do nhầm n(H2O) = 0.7 mol (coi 7 H tạo 7 H2O).\nMẹo: n(H2O) = số H/2 × n(chất); N thoát ra dưới dạng N2 nên không có mặt trong CO2 và H2O."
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
    "explanation": "Bước 1: Sơ đồ hai bước tỉ lệ 1 : 1 : 1: C6H6 → C6H5NO2 (HNO3 đặc, H2SO4 đặc, H = 80%) → C6H5NH2 (Fe/HCl, H = 90%). Nhân lần lượt hai hiệu suất.\nBước 2: n(C6H6) = 78/78 = 1 mol. Bước 1: n(C6H5NO2) = 1 × 0.8 = 0.8 mol. Bước 2: n(C6H5NH2) = 0.8 × 0.9 = 0.72 mol.\nBước 3: m(aniline) = 0.72 × 93 = 66.96 g, khớp với giá trị 66,96 g.\nKiểm tra: hiệu suất chung = 0.8 × 0.9 = 0.72; lí thuyết 93 g; 93 × 0.72 = 66.96 g. Đúng.\nLỗi thường gặp: kết quả 93 g là bỏ cả hai hiệu suất; 74,4 g chỉ nhân hiệu suất bước 1 (0.8 × 93); 83,7 g chỉ nhân hiệu suất bước 2 (0.9 × 93).\nMẹo: hiệu suất chung bằng tích hiệu suất các giai đoạn."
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
    "explanation": "Bước 1: Polymer được phân loại theo nguồn gốc thành ba nhóm: thiên nhiên (tinh bột, cellulose, protein, cao su thiên nhiên), bán tổng hợp hay nhân tạo (tơ visco, tơ cellulose acetate) và tổng hợp (PE, PVC, PS, nylon, cao su buna...). Polymer tổng hợp do con người điều chế từ monomer.\nBước 2: Polyethylene được điều chế bằng cách trùng hợp ethylene (nCH2=CH2 → (-CH2-CH2-)n), không có sẵn trong tự nhiên nên là polymer tổng hợp.\nBước 3: Loại trừ: tinh bột và cellulose có trong thực vật; protein trong tơ tằm có nguồn gốc động vật; cả ba là polymer thiên nhiên.\nMẹo ghi nhớ: tên có \"poly\" kèm tên monomer (polyethylene, polystyrene, poly(vinyl chloride)) thường là polymer tổng hợp; \"tinh bột, cellulose, protein, cao su thiên nhiên\" là thiên nhiên."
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
    "explanation": "Bước 1: Điều kiện để một chất tham gia phản ứng trùng hợp: phân tử phải có liên kết bội (C=C, C=O...) hoặc vòng kém bền có thể mở ra để nối các phân tử với nhau thành mạch dài.\nBước 2: Acrylonitrile CH2=CH-CN có liên kết đôi C=C nên trùng hợp được: nCH2=CH-CN → (-CH2-CH(CN)-)n (polyacrylonitrile, dùng sản xuất tơ nitron hay olon). Khớp với đề.\nBước 3: Loại trừ: CH3CH2CN và CH3-CH3 (ethane) chỉ có liên kết đơn nên không trùng hợp; benzene có hệ liên hợp vòng rất bền, không mở vòng trong điều kiện trùng hợp thông thường.\nMẹo: monomer thường gặp có C=C: ethylene, propylene, vinyl chloride, styrene, acrylonitrile, methyl methacrylate, buta-1,3-diene, isoprene."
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
    "explanation": "Bước 1: Hệ số polymer hóa (độ trùng hợp) n là số mắt xích trong một phân tử polymer: n = M(polymer)/M(mắt xích). Với PMMA, mắt xích là C5H8O2.\nBước 2: M(mắt xích) = 5 × 12 + 8 × 1 + 2 × 16 = 60 + 8 + 32 = 100 g/mol. n = 250 000/100 = 2 500.\nBước 3: Hệ số polymer hóa là 2 500, khớp với giá trị 2 500.\nKiểm tra: 2 500 × 100 = 250 000. Thay ngược đúng.\nLỗi thường gặp: kết quả 25 000 và 250 sai một bậc 10; kết quả 1 250 ứng với M(mắt xích) = 200 (nhầm bội 2).\nMẹo: PMMA điều chế bằng trùng hợp methyl methacrylate CH2=C(CH3)COOCH3; mắt xích có cùng CTPT với monomer vì trùng hợp không tách phân tử nhỏ. Vì thế M(mắt xích) = M(monomer) = 100."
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
    "explanation": "Bước 1: Trùng hợp: kết hợp nhiều monomer có liên kết bội hoặc vòng kém bền thành polymer, không giải phóng phân tử nhỏ. Trùng ngưng: kết hợp nhiều monomer có từ 2 nhóm chức trở lên thành polymer đồng thời giải phóng phân tử nhỏ (thường là H2O).\nBước 2: Nylon-6,6 điều chế từ hexamethylenediamine H2N[CH2]6NH2 và adipic acid HOOC[CH2]4COOH: nH2N[CH2]6NH2 + nHOOC[CH2]4COOH → (-HN[CH2]6NHCO[CH2]4CO-)n + 2nH2O. Có tách H2O nên là trùng ngưng.\nBước 3: Loại trừ: PE, PVC, PS đều được điều chế bằng trùng hợp từ monomer có liên kết C=C (ethylene, vinyl chloride, styrene), không tách sản phẩm phụ.\nMẹo: polymer trùng ngưng thường gặp: nylon-6,6, tơ lapsan (PET), nhựa phenol-formaldehyde, polypeptide. Nylon-6 (capron) lại là trùng hợp mở vòng caprolactam."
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
    "explanation": "Bước 1: Trùng hợp: nCH2=CH-CN → (-CH2-CH(CN)-)n. Phản ứng không giải phóng phân tử nhỏ nên theo bảo toàn khối lượng, khối lượng polymer lí thuyết bằng khối lượng monomer.\nBước 2: m(polymer lí thuyết) = 53 g (1 mol acrylonitrile, M = 53). Với hiệu suất 80%: m(PAN) = 53 × 0.8 = 42.4 g.\nBước 3: Khối lượng polyacrylonitrile là 42.4 g, khớp với giá trị 42,4 g.\nKiểm tra: kết quả phải nhỏ hơn 53 g (vì H < 100%). Đúng.\nLỗi thường gặp: kết quả 53 g là bỏ qua hiệu suất; 66,25 g là chia cho hiệu suất (53/0.8), nhầm chiều; 26,5 g là chia đôi (không có cơ sở).\nMẹo: khi tính sản phẩm thì nhân hiệu suất, khi tính lượng monomer cần dùng thì chia hiệu suất. Với trùng hợp, m(polymer) = m(monomer) × H."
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
    "explanation": "Bước 1: Polymer thiên nhiên có sẵn trong thiên nhiên (động vật, thực vật): tinh bột, cellulose, protein, cao su thiên nhiên, DNA.\nBước 2: Dãy tinh bột, cellulose, protein toàn là polymer thiên nhiên, khớp đề.\nBước 3: Loại trừ: PE, PVC, PS là chất dẻo tổng hợp; nylon-6, nylon-6,6, tơ nitron là tơ tổng hợp; cao su buna, cao su isoprene là cao su tổng hợp và PVC cũng là polymer tổng hợp, nên các dãy này đều không toàn là polymer thiên nhiên.\nMẹo: nhớ ba nhóm: thiên nhiên (tinh bột, cellulose, protein, cao su thiên nhiên), bán tổng hợp (tơ visco, tơ cellulose acetate), tổng hợp (PE, PVC, PS, nylon, nitron, buna, lapsan)."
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
    "explanation": "Bước 1: Trùng hợp mở vòng caprolactam: nC6H11NO → (-NH-[CH2]5-CO-)n (tơ capron hay nylon-6). Không giải phóng sản phẩm phụ nên khối lượng polymer lí thuyết bằng khối lượng monomer.\nBước 2: m(lí thuyết) = 226 g (2 mol caprolactam, M = 113; mắt xích C6H11NO cũng M = 113). Với H = 90%: m = 226 × 0.9 = 203.4 g.\nBước 3: Giá trị của m là 203.4, khớp với giá trị 203,4.\nKiểm tra: 203.4/113 = 1.8 mol mắt xích, bằng 90% của 2 mol. Đúng.\nLỗi thường gặp: kết quả 226 là quên hiệu suất; 251,1 do chia cho hiệu suất (226/0.9), nhầm chiều; 101,7 là chỉ tính 1 mol (113 × 0.9).\nMẹo: trùng hợp mở vòng và trùng hợp thường đều bảo toàn khối lượng giữa monomer và polymer lí thuyết (khác trùng ngưng, có mất H2O)."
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
    "explanation": "Bước 1: Trùng ngưng: nH2N[CH2]6NH2 + nHOOC[CH2]4COOH → (-HN[CH2]6NHCO[CH2]4CO-)n + 2nH2O. Mỗi mắt xích nylon-6,6 (M = 226) sinh ra từ 1 phân tử adipic acid và 1 phân tử diamine; cần dùng nhiều hơn lí thuyết nếu H < 100%.\nBước 2: n(mắt xích) = 22.6/226 = 0.1 mol nên lí thuyết cần 0.1 mol adipic acid, m = 0.1 × 146 = 14.6 g. Với H = 80%: m = 14.6/0.8 = 18.25 g.\nBước 3: Khối lượng adipic acid cần dùng là 18.25 g, khớp với giá trị 18,25 g.\nKiểm tra: M(mắt xích) = 116 (diamine) + 146 - 36 (2 H2O) = 226. Đúng.\nLỗi thường gặp: kết quả 14,6 g là quên hiệu suất; 11,68 g là nhân thay vì chia (14.6 × 0.8); 29,2 g là nhân đôi (nhầm hệ số 2 của H2O).\nMẹo: tính lượng chất tham gia thì chia hiệu suất."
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
    "explanation": "Bước 1: Clo hóa PVC: mỗi phân tử Cl2 thế 1 nguyên tử H bằng Cl: (C2H3Cl)k + Cl2 → C2kH(3k-1)Cl(k+1) + HCl. Khối lượng mol sản phẩm: M = 62.5k + 35.5 - 1 = 62.5k + 34.5.\nBước 2: %Cl = 35.5(k + 1)/(62.5k + 34.5) = 0.6396. Suy ra 35.5k + 35.5 = 39.975k + 22.07 nên 4.475k = 13.43, k ≈ 3.\nBước 3: Giá trị k = 3, khớp với đáp án.\nKiểm tra: k = 3: 142/222 = 0.6396 = 63.96%. Đúng. k = 2: 106.5/159.5 = 66.8%; k = 4: 177.5/284.5 = 62.4%; k = 5: 213/347 = 61.4%; đều khác đề.\nLỗi thường gặp: nhầm sản phẩm không trừ 1 H (viết thêm Cl2 vào làm M = 62.5k + 71) hoặc quên Cl trong mắt xích ban đầu (chỉ đếm k Cl).\nMẹo: có thể thử nhanh các giá trị k từ các kết quả cho sẵn."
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
    "explanation": "Bước 1: Chất dẻo nhiệt dẻo (PE, PP, PVC, PS...) có mạch thẳng hoặc phân nhánh, mềm khi đun nóng và rắn lại khi làm nguội nên tái chế được. Chất dẻo nhiệt rắn có cấu trúc mạng không gian ba chiều, đã đóng rắn thì không nóng chảy lại.\nBước 2: Bakelite (nhựa rezit), từ phản ứng phenol với formaldehyde, có mạng không gian, khi đã đóng rắn thì không nóng chảy lại mà phân hủy ở nhiệt độ cao. Vì vậy là chất dẻo nhiệt rắn, dùng làm vỏ ổ cắm, tay cầm chịu nhiệt.\nBước 3: Loại trừ: PE, PVC, PS đều là chất dẻo nhiệt dẻo vì mạch thẳng hoặc phân nhánh, có thể làm mềm bằng cách đun nóng.\nMẹo: cấu trúc mạch polymer: không phân nhánh (PE, PVC), phân nhánh (amylopectin, glycogen), mạng không gian (bakelite/rezit, cao su lưu hóa)."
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
    "explanation": "Bước 1: Tên polymer có dạng poly + tên monomer. Polyethylene vì thế được tạo từ ethylene.\nBước 2: Phản ứng trùng hợp: nCH2=CH2 → (-CH2-CH2-)n (áp suất cao, nhiệt độ cao, xúc tác peroxide; hoặc xúc tác Ziegler-Natta ở áp suất thấp). Mắt xích -CH2-CH2- có M = 28.\nBước 3: Loại trừ: propylene CH2=CH-CH3 tạo polypropylene (PP); vinyl chloride CH2=CHCl tạo poly(vinyl chloride) (PVC); styrene CH2=CH-C6H5 tạo polystyrene (PS).\nMẹo ghi nhớ: viết monomer rồi mở liên kết đôi để ra mắt xích. Mắt xích của polymer trùng hợp có thành phần giống hệt monomer. Bảng quy đổi: PE ← ethylene, PP ← propylene, PVC ← vinyl chloride, PS ← styrene."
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
    "explanation": "Bước 1: Trùng hợp ethylene: nCH2=CH2 → (-CH2-CH2-)n. Không có sản phẩm phụ nên bảo toàn khối lượng: khối lượng polymer lí thuyết bằng khối lượng monomer. Hiệu suất nhân vào lượng sản phẩm.\nBước 2: n(C2H4) = 56/28 = 2 mol; m(PE lí thuyết) = 56 g. Với H = 80%: m(PE) = 56 × 0.8 = 44.8 g.\nBước 3: Khối lượng polyethylene thu được là 44.8 g, khớp với giá trị 44,8 g.\nKiểm tra: kết quả nhỏ hơn 56 g (do H < 100%). Đúng.\nLỗi thường gặp: kết quả 56 g là quên hiệu suất; 70 g do chia cho hiệu suất (56/0.8), nhầm chiều; 28 g là chỉ tính theo 1 mol.\nMẹo: m(polymer) = m(monomer) × H cho bài trùng hợp một giai đoạn."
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
    "explanation": "Bước 1: Độ trùng hợp n = M(polymer)/M(mắt xích). Mắt xích PE là -CH2-CH2- (cũng là C2H4).\nBước 2: M(mắt xích) = 2 × 12 + 4 × 1 = 28 g/mol. n = 420 000/28 = 15 000.\nBước 3: Hệ số polymer hóa là 15 000, khớp với giá trị 15 000.\nKiểm tra: 15 000 × 28 = 420 000. Đúng.\nLỗi thường gặp: kết quả 42 000 ứng với M(mắt xích) = 10; 30 000 ứng với M = 14 (nhầm mắt xích là -CH2-); 10 500 ứng với M = 40. Đều không khớp.\nMẹo: một phân tử PE có hàng chục nghìn mắt xích nên mạch rất dài, dẫn đến các tính chất cơ học đặc trưng của chất dẻo. Nhớ M(mắt xích): PE 28, PP 42, PVC 62.5, PS 104."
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
    "explanation": "Bước 1: Trong phản ứng trùng hợp, mắt xích có thành phần giống hệt monomer (chỉ mất liên kết π, mở thành liên kết đơn). Xác định monomer của PP.\nBước 2: Propylene CH2=CH-CH3 trùng hợp: nCH2=CH-CH3 → (-CH2-CH(CH3)-)n. Mắt xích là -CH2-CH(CH3)-, M = 42. Khớp với đề.\nBước 3: Loại trừ: -CH2-CH2- là mắt xích của PE; -CH2-CHCl- là mắt xích của PVC; -CH2-CH(C6H5)- là mắt xích của polystyrene.\nMẹo: nhìn nhanh nhóm thế gắn vào C của liên kết đôi: H (PE), CH3 (PP), Cl (PVC), C6H5 (PS), CN (PAN). Nhóm thế này sẽ nằm trên mắt xích -CH2-CH(X)-."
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
    "explanation": "Bước 1: Sơ đồ hai giai đoạn: C3H8 → C3H6 + H2 (H1 = 50%); nC3H6 → (-CH2-CH(CH3)-)n (H2 = 80%). Mỗi mol propane (lí thuyết) cho 1 mol propylene rồi 1 mol mắt xích PP (M = 42). Hiệu suất chung là tích hai hiệu suất.\nBước 2: n(C3H8) = 44/44 = 1 kmol. n(C3H6) = 1 × 0.5 = 0.5 kmol. n(mắt xích PP) = 0.5 × 0.8 = 0.4 kmol.\nBước 3: m(PP) = 0.4 × 42 = 16.8 kg, khớp với giá trị 16,8 kg.\nKiểm tra: hiệu suất chung 0.5 × 0.8 = 0.4; lí thuyết 42 kg; 42 × 0.4 = 16.8 kg. Đúng.\nLỗi thường gặp: kết quả 42 kg là bỏ cả hai hiệu suất; 33,6 kg chỉ nhân hiệu suất 80% (42 × 0.8); 21 kg chỉ nhân hiệu suất 50% (42 × 0.5).\nMẹo: nhiều giai đoạn thì nhân tất cả hiệu suất thành hiệu suất chung."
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
    "explanation": "Bước 1: Khác biệt giữa HDPE và LDPE nằm ở mức độ phân nhánh của mạch, kéo theo khả năng xếp khít các mạch và mật độ.\nBước 2: HDPE (xúc tác Ziegler-Natta, áp suất thấp) có mạch gần thẳng, ít nhánh, xếp khít nên mật độ cao (0.94 đến 0.97 g/cm³), cứng, bền (làm chai, can nhựa). LDPE (trùng hợp áp suất cao, xúc tác radical) có nhiều nhánh nên khó xếp khít, mật độ thấp (0.91 đến 0.93 g/cm³), mềm, dẻo (làm màng bọc, túi nilon). Khớp ý đầu tiên.\nBước 3: Loại trừ: \"HDPE nhiều nhánh, mềm hơn\" đảo ngược; cả hai đều có mắt xích -CH2-CH2-; cả hai đều không tan trong nước.\nMẹo: H = High (cao, ít nhánh, xếp chặt); L = Low (thấp, nhiều nhánh)."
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
    "explanation": "Bước 1: Mắt xích PP là C3H6 (M = 42). Đốt cháy tính theo mol mắt xích: C3H6 + 4.5O2 → 3CO2 + 3H2O.\nBước 2: n(mắt xích) = 8.4/42 = 0.2 mol. n(CO2) = 3 × 0.2 = 0.6 mol (26.4 g). n(H2O) = 3 × 0.2 = 0.6 mol (10.8 g).\nBước 3: Tổng m = 26.4 + 10.8 = 37.2 g, khớp với giá trị 37,2 g.\nKiểm tra bảo toàn khối lượng: 8.4 g PP + 0.9 mol O2 (28.8 g) = 37.2 g. Đúng.\nLỗi thường gặp: kết quả 26,4 g chỉ tính CO2; 10,8 g chỉ tính H2O; 74,4 g là nhân đôi.\nMẹo: polymer (CH2)n có n(CO2) = n(H2O); khi đốt PE hay PP, n(CO2) = n(H2O) = số mol C/1 và tổng khối lượng = m × 37.2/8.4 ≈ 4.43m."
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
    "explanation": "Bước 1: Ethylene (C2H4) và propylene (C3H6) đều là alkene có 1 liên kết C=C nên mỗi phân tử cộng 1 phân tử Br2: CH2=CH2 + Br2 → CH2Br-CH2Br; CH2=CH-CH3 + Br2 → CH2Br-CHBr-CH3.\nBước 2: Gọi n(C2H4) = n(C3H6) = x thì 28x + 42x = 14 nên x = 0.2 mol (5.6 g C2H4 và 8.4 g C3H6). n(Br2) = 0.2 + 0.2 = 0.4 mol.\nBước 3: Số mol Br2 tối đa là 0.4 mol, khớp với giá trị 0,4 mol.\nKiểm tra: M trung bình = 14/0.4 = 35 = (28 + 42)/2, đúng với hỗn hợp cùng mol; tổng mol alkene 0.4 mol = n(Br2). Đúng.\nLỗi thường gặp: kết quả 0,5 mol coi toàn bộ là ethylene (14/28); 0,33 mol coi toàn bộ là propylene (14/42); 0,2 mol chỉ tính một chất.\nMẹo: với hỗn hợp alkene, n(Br2) = tổng mol alkene = m/M trung bình."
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
    "explanation": "Bước 1: Tính ngược từ PE: n(mắt xích) = 16.8/28 = 0.6 kmol. Sơ đồ: C2H5OH → C2H4 (H1 = 75%) → PE (H2 = 80%). Tính lượng chất đầu thì chia hiệu suất ở từng giai đoạn.\nBước 2: Giai đoạn 2: n(C2H4 cần) = 0.6/0.8 = 0.75 kmol. Giai đoạn 1: n(C2H5OH cần) = 0.75/0.75 = 1 kmol.\nBước 3: m(C2H5OH) = 1 × 46 = 46 kg, khớp với giá trị 46 kg.\nKiểm tra: hiệu suất chung = 0.75 × 0.8 = 0.6; lí thuyết 0.6 kmol ethanol = 27.6 kg; 27.6/0.6 = 46 kg. Đúng.\nLỗi thường gặp: kết quả 27,6 kg là nhân 0.6 thay vì chia; 36,8 kg chỉ nhân 0.8 (46 × 0.8); 61,3 kg chỉ chia hiệu suất 75% (46/0.75) bỏ qua giai đoạn trùng hợp.\nMẹo: m(đầu) = m(sản phẩm) × tỉ lệ khối lượng mol/(tích hiệu suất)."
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
    "explanation": "Bước 1: Độ chịu nhiệt của polymer phụ thuộc cấu trúc mạch: nhóm thế -CH3 trong PP làm mạch cứng hơn và tăng nhiệt độ nóng chảy.\nBước 2: PP nóng chảy khoảng 160 đến 170 độ C, cao hơn PE (khoảng 105 đến 135 độ C), nên chịu nhiệt tốt hơn và an toàn hơn khi hâm nóng thức ăn trong lò vi sóng. Khớp ý đầu tiên.\nBước 3: Loại trừ: PP không tan trong nước nóng; PP cấu tạo từ carbon và hydrogen; PP là chất dẻo nhiệt dẻo (không phải nhiệt rắn).\nMẹo: PE (đặc biệt LDPE) mềm, dai, dùng làm màng bọc, túi, chai; PP dùng làm hộp đựng thực phẩm dùng lò vi sóng, bình sữa, đồ gia dụng, sợi dệt. Tìm hộp có kí hiệu số 5 (PP) khi cần dùng cho lò vi sóng."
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
    "explanation": "Bước 1: PVC (poly(vinyl chloride)) có tên gồm poly + vinyl chloride, cho biết monomer là vinyl chloride CH2=CHCl.\nBước 2: Trùng hợp: nCH2=CHCl → (-CH2-CHCl-)n (xúc tác peroxide, nhiệt độ, áp suất). Mắt xích -CH2-CHCl- có M = 62.5, chứa khoảng 56.8% Cl về khối lượng.\nBước 3: Loại trừ: ethylene tạo PE, propylene tạo PP, styrene tạo PS.\nMẹo: vinyl chloride được điều chế công nghiệp từ ethylene (qua 1,2-dichloroethane rồi tách HCl) hoặc từ acetylene + HCl. Bài tập nhiều giai đoạn thường đi theo sơ đồ CH4 → C2H2 → CH2=CHCl → PVC, với 2CH4 cho 1C2H2."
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
    "explanation": "Bước 1: Trùng hợp: nCH2=CHCl → (-CH2-CHCl-)n. Không tạo sản phẩm phụ nên khối lượng polymer lí thuyết bằng khối lượng monomer; hiệu suất nhân vào lượng sản phẩm.\nBước 2: n(VC) = 62.5/62.5 = 1 mol; m(PVC lí thuyết) = 62.5 g. Với H = 80%: m(PVC) = 62.5 × 0.8 = 50 g.\nBước 3: Khối lượng PVC thu được là 50 g, khớp với giá trị 50 g.\nKiểm tra: 50 g/62.5 = 0.8 mol mắt xích = 80% của 1 mol. Đúng.\nLỗi thường gặp: kết quả 62,5 g là quên hiệu suất; 78,1 g là chia cho hiệu suất (62.5/0.8), nhầm chiều; 25 g không có cơ sở.\nMẹo: trùng hợp: m(polymer) = m(monomer) × H; chỉ khi tính ngược từ polymer mới chia H."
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
    "explanation": "Bước 1: Sơ đồ: C2H2 + HCl → CH2=CHCl (H1 = 80%); nCH2=CHCl → PVC (H2 = 75%). Mỗi mol C2H2 (lí thuyết) cho 1 mol VC rồi 1 mol mắt xích PVC (M = 62.5).\nBước 2: n(C2H2) = 13/26 = 0.5 kmol. n(VC) = 0.5 × 0.8 = 0.4 kmol. n(mắt xích) = 0.4 × 0.75 = 0.3 kmol.\nBước 3: m(PVC) = 0.3 × 62.5 = 18.75 kg, khớp với giá trị 18,75 kg.\nKiểm tra: hiệu suất chung 0.8 × 0.75 = 0.6; lí thuyết 0.5 × 62.5 = 31.25 kg; 31.25 × 0.6 = 18.75 kg. Đúng.\nLỗi thường gặp: kết quả 31,25 kg là bỏ cả hai hiệu suất; 25 kg chỉ nhân 0.8 (0.4 × 62.5); 23,4 kg chỉ nhân 0.75 (0.5 × 0.75 × 62.5).\nMẹo: hiệu suất chung bằng tích hiệu suất các giai đoạn; kết quả phải nhỏ hơn giá trị lí thuyết."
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
    "explanation": "Bước 1: Sơ đồ: 2CH4 → C2H2 (H1 = 50%) → CH2=CHCl (H2 = 80%) → PVC (H3 = 80%). Tính ngược từ PVC, chia hiệu suất mỗi giai đoạn, nhớ 2CH4 cho 1C2H2 và khí thiên nhiên chỉ chứa 80% CH4.\nBước 2: n(PVC) = 62.5/62.5 = 1 kmol. n(VC) = 1/0.8 = 1.25 kmol. n(C2H2) = 1.25/0.8 = 1.5625 kmol. n(CH4) = 2 × 1.5625/0.5 = 6.25 kmol. V(CH4) = 6.25 × 22.4 = 140 m³.\nBước 3: Khí thiên nhiên chứa 80% CH4: V = 140/0.8 = 175 m³, khớp với giá trị 175 m³.\nKiểm tra: hiệu suất chung 0.5 × 0.8 × 0.8 = 0.32; lí thuyết 2 kmol CH4 = 44.8 m³; 44.8/0.32 = 140 m³. Đúng.\nLỗi thường gặp: kết quả 140 m³ quên hàm lượng CH4; 112 m³ nhân 0.8 thay vì chia (140 × 0.8); 218,75 m³ chia hàm lượng 0.8 hai lần.\nMẹo: V(khí thiên nhiên) = V(CH4)/hàm lượng."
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
    "explanation": "Bước 1: Tên polystyrene có dạng poly + styrene nên monomer là styrene (vinylbenzene) C6H5-CH=CH2.\nBước 2: Trùng hợp: nC6H5-CH=CH2 → (-CH2-CH(C6H5)-)n. Mắt xích -CH2-CH(C6H5)- có M = 104. PS là chất dẻo cứng, trong suốt, cách nhiệt và cách điện tốt, dễ gia công; dạng xốp (EPS) dùng làm hộp xốp, vật liệu cách nhiệt.\nBước 3: Loại trừ: ethylene tạo PE, vinyl chloride tạo PVC, acrylonitrile tạo tơ nitron (olon).\nMẹo ghi nhớ: styrene là alkene có nhóm thế vòng benzene; vì vậy nó vẫn cộng Br2, cộng H2 ở nhóm vinyl, nhưng polystyrene không còn C=C ngoài vòng nên không cộng Br2."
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
    "explanation": "Bước 1: Độ trùng hợp n = M(polymer)/M(mắt xích). Mắt xích polystyrene là -CH2-CH(C6H5)-, có cùng CTPT C8H8 với styrene.\nBước 2: M(mắt xích) = 8 × 12 + 8 × 1 = 104 g/mol. n = 104 000/104 = 1 000.\nBước 3: Số mắt xích trung bình là 1 000, khớp với giá trị 1 000.\nKiểm tra: 1 000 × 104 = 104 000. Đúng.\nLỗi thường gặp: kết quả 2 000 và 500 ứng với M(mắt xích) = 52 và 208 (nhầm hệ số 2); kết quả 10 400 sai một bậc 10.\nMẹo: với polymer trùng hợp, M(mắt xích) = M(monomer); chỉ cần tính M của styrene (104) để suy ra n."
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
    "explanation": "Bước 1: Sau trùng hợp, hỗn hợp gồm polystyrene (không còn C=C ngoài vòng, không cộng Br2) và styrene dư (còn C=C, cộng Br2 theo tỉ lệ 1 : 1).\nBước 2: n(styrene) = 52/104 = 0.5 mol. H = 80% nên n(trùng hợp) = 0.4 mol và n(dư) = 0.5 - 0.4 = 0.1 mol. C6H5CH=CH2 + Br2 → C6H5CHBr-CH2Br nên n(Br2) = 0.1 mol, m = 0.1 × 160 = 16 g.\nBước 3: Giá trị của m là 16, khớp với giá trị 16.\nKiểm tra: 0.1 mol Br2 cộng với 0.1 mol styrene dư, tức 10.4 g styrene dư, đúng 20% khối lượng 52 g. Đúng.\nLỗi thường gặp: kết quả 64 ứng với 0.4 mol (tính cho phần đã trùng hợp); 80 ứng với 0.5 mol (toàn bộ styrene); 8 ứng với 0.05 mol.\nMẹo: nhớ M(Br2) = 160; phần phản ứng và phần dư tính riêng."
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
    "explanation": "Bước 1: PVC (poly(vinyl chloride)) có công thức (-CH2-CHCl-)n, là chất rắn vô định hình, bền với acid và base, cách điện tốt.\nBước 2: Ứng dụng: ống dẫn nước, vỏ bọc dây điện, vải giả da, màng mỏng, sàn nhựa. Phát biểu \"cách điện tốt, dùng làm ống nước, vỏ dây điện, vải giả da\" khớp đề.\nBước 3: Loại trừ: PVC không tan trong nước; PVC được điều chế bằng trùng hợp (không phải trùng ngưng); PVC có chlorine (khoảng 56.8% khối lượng).\nMẹo: khi cháy hay nhiệt phân mạnh (trên 140 độ C), PVC giải phóng HCl độc hại, nên không dùng đốt rác nhựa. PVC ít cháy hơn PE vì chứa Cl."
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
    "explanation": "Bước 1: Đốt PVC tính theo mol mắt xích: C2H3Cl + 2.5O2 → 2CO2 + H2O + HCl. Toàn bộ Cl chuyển thành HCl, HCl + AgNO3 → AgCl↓ + HNO3 (CO2 và H2O không tạo kết tủa).\nBước 2: n(mắt xích) = 6.25/62.5 = 0.1 mol nên n(HCl) = 0.1 mol, n(AgCl) = 0.1 mol. m(AgCl) = 0.1 × 143.5 = 14.35 g.\nBước 3: Khối lượng kết tủa là 14.35 g, khớp với giá trị 14,35 g.\nKiểm tra bảo toàn Cl: 0.1 mol Cl trong PVC chuyển hết vào 0.1 mol AgCl. Đúng.\nLỗi thường gặp: kết quả 28,7 g là nhân đôi; 10,8 g là khối lượng Ag (0.1 × 108) do nhầm sản phẩm; 1,435 g sai một bậc 10.\nMẹo: M(AgCl) = 143.5; bảo toàn nguyên tố Cl cho kết quả nhanh: n(AgCl) = n(Cl)."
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
    "explanation": "Bước 1: Đốt cháy tính theo mol mắt xích. PVC: C2H3Cl + 2.5O2 → 2CO2 + H2O + HCl (một H đi vào HCl nên chỉ có 1 H2O). PE: C2H4 + 3O2 → 2CO2 + 2H2O.\nBước 2: n(C2H3Cl) = 6.25/62.5 = 0.1 mol cho 0.2 mol CO2 và 0.1 mol H2O. n(C2H4) = 2.8/28 = 0.1 mol cho 0.2 mol CO2 và 0.2 mol H2O. Tổng n(CO2) = 0.4 mol (17.6 g); n(H2O) = 0.3 mol (5.4 g).\nBước 3: m = 17.6 + 5.4 = 23.0 g, khớp với giá trị 23,0 g.\nKiểm tra bảo toàn H: 0.3 + 0.4 = 0.7 mol H = 0.1 (HCl) + 0.6 (H2O × 2). Đúng.\nLỗi thường gặp: kết quả 23,9 g do coi PVC tạo 0.15 mol H2O (quên HCl lấy mất 1 H); 17,6 g chỉ tính CO2.\nMẹo: số H trong H2O = số H của hợp chất trừ số H đi vào HCl."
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
    "explanation": "Bước 1: Phản ứng với nước bromine tạo kết tủa trắng đặc trưng cho các hợp chất thơm có nhóm hoạt hóa mạnh vòng benzene (-NH2, -OH) ở các vị trí ortho và para.\nBước 2: Aniline C6H5NH2 có nhóm -NH2 đẩy electron mạnh nên phản ứng ngay ở nhiệt độ thường, không cần xúc tác: C6H5NH2 + 3Br2 → 2,4,6-C6H2Br3NH2↓ (trắng) + 3HBr.\nBước 3: Loại trừ: methylamine CH3NH2 không có vòng thơm; ethyl acetate CH3COOC2H5 là ester no, không có liên kết C=C; glycine H2N-CH2-COOH không có vòng benzene; cả ba không cho kết tủa với nước bromine.\nMẹo: phản ứng này dùng nhận biết aniline và phenol. Hai chất đều cho kết tủa trắng, phân biệt bằng quỳ tím hoặc dung dịch HCl (aniline tan trong HCl, phenol không)."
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
    "explanation": "Bước 1: Tơ poliamide là polymer có chứa nhóm amide -CO-NH- trong mạch chính, điều chế từ diamine + diacid hoặc từ amino acid (lactam).\nBước 2: Nylon-6,6 điều chế từ hexamethylenediamine H2N[CH2]6NH2 và adipic acid HOOC[CH2]4COOH, mạch có nhiều nhóm -CO-NH-, vì vậy là tơ poliamide.\nBước 3: Loại trừ: tơ nitron (olon, polyacrylonitrile) chứa nhóm nitrile -CN, không có -CO-NH-; tơ visco và tơ cellulose acetate là tơ bán tổng hợp từ cellulose, mắt xích là gốc glucose (ester hoặc ether), không có liên kết amide.\nMẹo: các tơ poliamide khác: nylon-6 (capron), nylon-7 (enanth). Protein cũng có liên kết -CO-NH- (gọi là liên kết peptide), nên tơ poliamide giống protein ở điểm này."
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
    "explanation": "Bước 1: Amine bậc một có dạng R-NH2. Với C4H11N, R là gốc C4H9- (gốc butyl), nên số đồng phân amine bậc một bằng số đồng phân của gốc butyl.\nBước 2: Liệt kê gốc butyl: n-butyl CH3CH2CH2CH2-; sec-butyl CH3CH2CH(CH3)-; isobutyl (CH3)2CHCH2-; tert-butyl (CH3)3C-. Tương ứng 4 amine: butan-1-amine, butan-2-amine, 2-methylpropan-1-amine, 2-methylpropan-2-amine.\nBước 3: Có 4 đồng phân amine bậc một, khớp với kết quả 4.\nLoại trừ: kết quả 8 là tổng số đồng phân amine (mọi bậc) của C4H11N (4 bậc một + 3 bậc hai + 1 bậc ba); kết quả 3 và 2 là thiếu gốc butyl.\nMẹo: số đồng phân gốc C3H7- là 2; C4H9- là 4; C5H11- là 8."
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
    "explanation": "Bước 1: Alanine có nhóm -COOH phản ứng với NaOH theo tỉ lệ 1 : 1: H2N-CH(CH3)-COOH + NaOH → H2N-CH(CH3)-COONa + H2O. Cần xác định chất dư; chất rắn sau cô cạn gồm muối và NaOH dư.\nBước 2: n(Ala) = 8.9/89 = 0.1 mol; n(NaOH) = 0.15 mol nên NaOH dư 0.05 mol. m(muối) = 0.1 × 111 = 11.1 g; m(NaOH dư) = 0.05 × 40 = 2 g. Chất rắn = 11.1 + 2 = 13.1 g.\nBước 3: Khối lượng chất rắn khan là 13.1 g, khớp với giá trị 13,1 g.\nKiểm tra bảo toàn khối lượng: 8.9 + 6.0 = 14.9 g = 13.1 g rắn + 1.8 g H2O (0.1 mol). Đúng.\nLỗi thường gặp: kết quả 11,1 g quên NaOH dư; 17,1 g cộng cả 6 g NaOH ban đầu với muối; 10,9 g là cộng nhầm khối lượng alanine với NaOH dư.\nMẹo: kiểm tra nhanh bằng bảo toàn khối lượng, trừ khối lượng nước tạo thành."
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
    "explanation": "Bước 1: Amine đơn chức chỉ có 1 nguyên tử N nên %N = 14/M × 100%. Từ %N suy ra M, rồi tìm n trong công thức CnH2n+3N (M = 14n + 17).\nBước 2: M = 14/0.2373 ≈ 59 g/mol. 14n + 17 = 59 nên n = 3.\nBước 3: X là C3H9N, khớp với đáp án.\nKiểm tra: 14/59 = 0.2373 = 23.73%. Các amine khác: CH5N có %N = 14/31 = 45.2%; C2H7N có 14/45 = 31.1%; C4H11N có 14/73 = 19.2%; đều khác 23.73%.\nLỗi thường gặp: quên rằng amine đơn chức chỉ có 1 N (nếu nhầm 2 N sẽ ra M = 118); nhầm công thức tổng quát CnH2n+1N.\nMẹo: nhớ M của dãy amine no đơn chức: 31, 45, 59, 73 (hơn kém nhau 14)."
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
    "explanation": "Bước 1: Thủy phân peptide mạch hở trong kiềm: mỗi liên kết peptide bị cắt cần 1 NaOH, và nhóm -COOH tự do ở đầu C cũng trung hòa 1 NaOH. Nhóm -NH2 ở đầu N không phản ứng với NaOH. Tổng số NaOH = số gốc α-amino acid (mỗi gốc ở đây có 1 -COOH).\nBước 2: Gly-Ala-Gly gồm 3 gốc (2 liên kết peptide + 1 nhóm -COOH tự do): Gly-Ala-Gly + 3NaOH → 2H2N-CH2-COONa + H2N-CH(CH3)-COONa + H2O. n(NaOH) = 3 × 0.1 = 0.3 mol.\nBước 3: Số mol NaOH tối đa là 0.3 mol, khớp với giá trị 0,3 mol.\nKiểm tra bảo toàn khối lượng: M(Gly-Ala-Gly) = 75 + 89 + 75 - 36 = 203; 20.3 + 12 (0.3 mol NaOH) = 32.3 g = muối (0.2 × 97 + 0.1 × 111 = 30.5) + H2O (1.8 g). Đúng.\nLỗi thường gặp: kết quả 0,2 mol chỉ tính 2 liên kết peptide, bỏ sót nhóm -COOH tự do; kết quả 0,1 mol là chỉ tính một nhóm; kết quả 0,4 mol là cộng thừa.\nMẹo: n gốc amino acid (mỗi gốc 1 COOH) thì cần n NaOH và n HCl với mỗi mol peptide (HCl: n HCl + (n - 1) H2O)."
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
    "explanation": "Bước 1: Nylon-6 (capron) điều chế từ caprolactam: nC6H11NO → (-NH-[CH2]5-CO-)n. Mắt xích là C6H11NO.\nBước 2: M(mắt xích) = 6 × 12 + 11 × 1 + 14 + 16 = 72 + 11 + 14 + 16 = 113 g/mol. n = 17 176/113 = 152.\nBước 3: Đoạn mạch có 152 mắt xích, khớp với giá trị 152.\nKiểm tra: 152 × 113 = 17 176. Đúng.\nLỗi thường gặp: kết quả 121 ứng với nylon-6,6 (mắt xích M = 226; 27 346/226 = 121), tức nhầm loại polymer; kết quả 120 và 200 là các giá trị làm tròn không có cơ sở.\nMẹo: M(mắt xích) cần tính theo đúng polymer: nylon-6 là 113; nylon-6,6 là 226 (C12H22N2O2). Khi khối lượng cho là bội của 113, polymer đó là nylon-6."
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
    "explanation": "Bước 1: Cả CH3NH2 và Gly đều có 1 nhóm -NH2 phản ứng với HCl theo tỉ lệ 1 : 1; nhóm -COOH của Gly không phản ứng với HCl. Dùng bảo toàn khối lượng: m(muối) = m(X) + m(HCl).\nBước 2: m(X) = 0.1 × 31 + 0.2 × 75 = 3.1 + 15 = 18.1 g. n(HCl) = 0.1 + 0.2 = 0.3 mol, m(HCl) = 0.3 × 36.5 = 10.95 g. m(muối) = 18.1 + 10.95 = 29.05 g.\nBước 3: Khối lượng muối là 29.05 g, khớp với giá trị 29,05 g.\nKiểm tra: 0.1 × 67.5 (CH3NH3Cl) + 0.2 × 111.5 (ClH3N-CH2-COOH) = 6.75 + 22.3 = 29.05 g. Đúng.\nLỗi thường gặp: kết quả 18,1 g là quên cộng khối lượng HCl; 32,7 g và 40,0 g ứng với 0.4 mol và 0.6 mol HCl (cộng thừa).\nMẹo: m(muối) = m(chất) + 36.5 × tổng số mol nhóm -NH2."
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
    "explanation": "Bước 1: Cho Gly vào dung dịch HCl, rồi trung hòa bằng NaOH. Cách nhanh: coi NaOH phản ứng với toàn bộ các nhóm có tính acid trong hệ gồm nhóm -COOH của Gly và HCl ban đầu (nhóm -NH3Cl cũng bị trung hòa thành -NH2 và NaCl).\nBước 2: n(Gly) = 7.5/75 = 0.1 mol; n(HCl) = 0.15 mol. n(NaOH) = n(-COOH) + n(HCl) = 0.1 + 0.15 = 0.25 mol. V(NaOH 1M) = 0.25 lít = 250 mL.\nBước 3: Giá trị của V là 250, khớp với giá trị 250.\nKiểm tra bằng cách chia nhỏ: X gồm 0.1 mol ClH3N-CH2-COOH (cần 0.2 mol NaOH) và 0.05 mol HCl dư (cần 0.05 mol NaOH). Tổng 0.25 mol. Đúng.\nLỗi thường gặp: kết quả 200 là bỏ qua HCl dư (chỉ 0.2 mol); kết quả 150 là chỉ tính HCl ban đầu; kết quả 100 là chỉ tính nhóm -COOH của Gly.\nMẹo: bài amino acid + HCl + NaOH: n(NaOH) = n(COOH) + n(HCl), không cần quan tâm sản phẩm trung gian."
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
    "explanation": "Bước 1: Xét khả năng phản ứng của từng chất với NaOH và HCl (đun nóng nếu cần): amine là base (chỉ tác dụng với HCl); amino acid lưỡng tính (cả hai); ester, peptide bị thủy phân trong cả acid và kiềm; carbohydrate: glucose không thủy phân, saccharose thủy phân trong acid.\nBước 2: CH3NH2 và C6H5NH2 chỉ phản ứng với HCl; glucose không phản ứng với cả hai; saccharose bị thủy phân trong acid nhưng không phản ứng NaOH. H2N-CH2-COOH lưỡng tính nên phản ứng với cả hai; CH3COOCH3 và HCOOCH3 bị thủy phân trong cả HCl và NaOH; Gly-Ala bị thủy phân trong cả acid và kiềm.\nBước 3: Các chất thỏa mãn: Gly, CH3COOCH3, HCOOCH3, Gly-Ala. Vậy có 4 chất.\nLoại trừ: kết quả 3 là bỏ sót một trong các ester hay peptide; kết quả 5 và 6 là đếm nhầm cả amine hay saccharose.\nMẹo: ester và peptide phản ứng với cả acid và base; amino acid luôn lưỡng tính; amine chỉ phản ứng với acid."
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
    "explanation": "Bước 1: Cao su thiên nhiên lấy từ mủ cây cao su (Hevea) có công thức (C5H8)n, nên monomer có CTPT C5H8 và là diene liên hợp.\nBước 2: Monomer là isoprene (2-methylbuta-1,3-diene) CH2=C(CH3)-CH=CH2. Trùng hợp cho cao su cis-1,4: nCH2=C(CH3)-CH=CH2 → (-CH2-C(CH3)=CH-CH2-)n. Mắt xích có M = 68.\nBước 3: Loại trừ: buta-1,3-diene tạo cao su buna; chloroprene tạo cao su cloropren; styrene tạo polystyrene hoặc đồng trùng hợp với butadiene thành buna-S.\nMẹo: cao su thiên nhiên = polyisoprene cis-1,4 (M từ 100 000 đến 1 000 000). Buna = polybutadiene (dùng Na làm xúc tác). Nhớ M mắt xích: isoprene 68, butadiene 54."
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
    "explanation": "Bước 1: Tên \"buna\" ghép từ \"butadien\" và \"natri\" (Na), cho biết monomer là butadien và xúc tác là Na.\nBước 2: Trùng hợp buta-1,3-diene: nCH2=CH-CH=CH2 → (-CH2-CH=CH-CH2-)n (xúc tác Na). Mắt xích C4H6 có M = 54.\nBước 3: Loại trừ: isoprene tạo cao su isoprene (giống cao su thiên nhiên); vinyl chloride tạo PVC; acrylonitrile tạo tơ nitron hoặc đồng trùng hợp với butadiene thành cao su buna-N.\nMẹo: buna-S là đồng trùng hợp butadiene + styrene; buna-N là butadiene + acrylonitrile. Chữ cái sau gạch ngang cho biết monomer thứ hai (S = styrene, N = nitrile)."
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
    "explanation": "Bước 1: Cầu nối -S-S- thay 2 nguyên tử H (mỗi S thay 1 H). Đoạn polymer có k mắt xích isoprene (C5H8, M = 68) và 1 cầu nối: khối lượng = 68k - 2 + 64 = 68k + 62.\nBước 2: %S = 64/(68k + 62) = 0.02 nên 68k + 62 = 3200, suy ra 68k = 3138 và k ≈ 46.\nBước 3: Trung bình cứ khoảng 46 mắt xích isoprene thì có 1 cầu nối -S-S-, khớp với giá trị 46.\nKiểm tra: 64/(68 × 46 + 62) = 64/3190 = 2.006% ≈ 2%. Đúng. Với k = 54: 64/3734 = 1.71%; k = 23: 64/1626 = 3.9%; k = 92: 64/6318 = 1.01%; đều không khớp.\nLỗi thường gặp: quên trừ 2 H (cho 68k + 64 cũng ra k ≈ 46, ít chênh lệch), hoặc coi mỗi S thay 2 H (tính nhầm số S).\nMẹo: có thể thử các giá trị k cho sẵn để kiểm tra nhanh."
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
    "explanation": "Bước 1: Cao su thiên nhiên là polyisoprene, một polymer hữu cơ không phân cực. Dựa vào cấu tạo để suy ra tính chất vật lí.\nBước 2: Cao su thiên nhiên có tính đàn hồi cao, cách điện, cách nhiệt, không thấm nước và khí, không tan trong nước và ethanol nhưng tan trong dung môi không phân cực như xăng, benzene. Ý đầu tiên khớp.\nBước 3: Loại trừ: \"tan tốt trong nước, ethanol\" sai vì polymer không phân cực; \"dẫn điện tốt\" sai vì cao su cách điện; \"cứng và giòn ở nhiệt độ thường\" sai vì cao su thiên nhiên mềm, đàn hồi.\nMẹo: cao su chưa lưu hóa trở nên dính khi nóng và giòn khi lạnh, nên người ta lưu hóa (đun với S) để cải thiện tính chất, ứng dụng làm lốp xe, găng tay, dây cách điện."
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
    "explanation": "Bước 1: Buna-S gồm mắt xích butadiene (-CH2-CH=CH-CH2-, M = 54, còn 1 C=C) và styrene (-CH2-CH(C6H5)-, M = 104, vòng benzene không cộng Br2 trong điều kiện này). Chỉ butadiene cộng Br2, tỉ lệ 1 : 1.\nBước 2: n(Br2) = 32/160 = 0.2 mol nên n(butadiene) = 0.2 mol, khối lượng = 0.2 × 54 = 10.8 g. m(styrene) = 21.2 - 10.8 = 10.4 g, n = 10.4/104 = 0.1 mol.\nBước 3: Tỉ lệ butadiene : styrene = 0.2 : 0.1 = 2 : 1, khớp với đáp án.\nKiểm tra: 0.2 × 54 + 0.1 × 104 = 10.8 + 10.4 = 21.2 g. Đúng khối lượng cao su.\nLỗi thường gặp: tính tỉ lệ khối lượng (10.8 : 10.4 gần 1 : 1) thay vì số mol; quên mắt xích styrene (M = 104) khi đổi sang mol.\nMẹo: đề cho cộng Br2 vào đồng trùng hợp thì chỉ đếm C=C ngoài vòng."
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
    "explanation": "Bước 1: Đồng trùng hợp là trùng hợp hỗn hợp hai (hay nhiều) monomer khác nhau. Tên cao su buna-X cho biết monomer thứ hai: chữ N chỉ nitrogen trong nhóm nitrile -CN.\nBước 2: Buna-N được tạo từ buta-1,3-diene và acrylonitrile CH2=CH-CN: nCH2=CH-CH=CH2 + nCH2=CH-CN → (-CH2-CH=CH-CH2-CH2-CH(CN)-)n. Cặp monomer khớp với ý đầu tiên.\nBước 3: Loại trừ: butadiene + styrene cho buna-S (làm lốp xe, bền mài mòn); isoprene + acrylonitrile và chloroprene + styrene không phải tên gọi của buna-N.\nMẹo: buna-N bền với dầu mỡ nên dùng làm ống dẫn nhiên liệu, gioăng, găng tay công nghiệp. Cao su cloropren (neoprene) từ chloroprene CH2=CCl-CH=CH2."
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
    "explanation": "Bước 1: Sơ đồ hai giai đoạn: C4H10 → C4H6 + 2H2 (H1 = 60%); nC4H6 → (-CH2-CH=CH-CH2-)n (H2 = 75%). Mỗi mol butane lí thuyết cho 1 mol butadiene rồi 1 mol mắt xích C4H6 (M = 54). Hiệu suất chung là tích hai hiệu suất.\nBước 2: n(C4H10) = 58/58 = 1 kmol. n(C4H6) = 1 × 0.6 = 0.6 kmol. n(mắt xích) = 0.6 × 0.75 = 0.45 kmol.\nBước 3: m(cao su buna) = 0.45 × 54 = 24.3 kg, khớp với giá trị 24,3 kg.\nKiểm tra: hiệu suất chung 0.6 × 0.75 = 0.45; lí thuyết 54 kg; 54 × 0.45 = 24.3 kg. Đúng.\nLỗi thường gặp: kết quả 54 kg là bỏ cả hai hiệu suất; 32,4 kg chỉ nhân hiệu suất 60% (54 × 0.6); 40,5 kg chỉ nhân hiệu suất 75% (54 × 0.75).\nMẹo: nhiều giai đoạn thì nhân các hiệu suất; kết quả luôn nhỏ hơn giá trị lí thuyết."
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
    "explanation": "Bước 1: Lưu hóa cao su là đun nóng cao su thô với lưu huỳnh. Cần biết vai trò của S đối với cấu trúc mạch polymer.\nBước 2: S tạo các cầu nối disulfide -S-S- giữa các mạch polymer, chuyển cấu trúc từ mạch thẳng sang mạng lưới không gian. Nhờ đó cao su lưu hóa bền, đàn hồi tốt, chịu nhiệt và mài mòn tốt hơn, không dính khi nóng, không giòn khi lạnh và khó tan hơn trong dung môi. Khớp với ý đầu tiên.\nBước 3: Loại trừ: lưu hóa không làm cao su tan trong nước; không giảm khối lượng riêng đáng kể; không tăng liên kết C=C mà ngược lại, S cộng vào làm giảm số liên kết đôi.\nMẹo: lưu hóa tạo mạng không gian (giống bakelite); lượng S càng nhiều thì cao su càng cứng (ebonit chứa 30% S)."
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
    "explanation": "Bước 1: Cao su isoprene (-CH2-C(CH3)=CH-CH2-)n có 1 liên kết C=C mỗi mắt xích, cộng HCl theo tỉ lệ 1 : 1 vào hết liên kết đôi tạo (C5H9Cl)n (cao su hydrochloride).\nBước 2: M(mắt xích C5H9Cl) = 5 × 12 + 9 × 1 + 35.5 = 60 + 9 + 35.5 = 104.5. %Cl = 35.5/104.5 × 100% = 33.97%.\nBước 3: Phần trăm khối lượng Cl là 33.97%, khớp với giá trị 33,97%.\nKiểm tra: M(mắt xích isoprene) = 68, cộng thêm HCl (36.5) cho 104.5. Đúng.\nLỗi thường gặp: kết quả 52.2% là 35.5/68, tức quên cộng HCl vào khối lượng mắt xích; các kết quả 25.6% và 44.9% không khớp phép tính đúng nào (do tính sai khối lượng mắt xích hoặc số nguyên tử Cl).\nMẹo: %Cl = M(Cl)/M(mắt xích) với M mắt xích = 68 + 36.5. Cao su hydrochloride dùng làm màng bọc, chống ẩm."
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
    "explanation": "Bước 1: Mỗi mắt xích -CH2-CH=CH-CH2- (C4H6) của cao su buna có 1 liên kết C=C, cộng được 1 phân tử Br2. Số Br2 tối đa = số mắt xích n = M(polymer)/M(mắt xích).\nBước 2: M(mắt xích) = 4 × 12 + 6 × 1 = 54. n = 162 000/54 = 3 000.\nBước 3: Một phân tử cao su cộng tối đa 3 000 phân tử Br2, khớp với giá trị 3 000.\nKiểm tra: 3 000 × 54 = 162 000. Đúng.\nLỗi thường gặp: kết quả 1 500 là coi mỗi mắt xích cộng 0.5 Br2; 6 000 là coi mỗi mắt xích cộng 2 Br2; 162 000 là chính phân tử khối.\nMẹo: đối với polymer của diene (buna, isoprene), số mol Br2 tối đa bằng số mol mắt xích vì mỗi mắt xích còn một nối đôi."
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
    "explanation": "Bước 1: Định nghĩa: composite là vật liệu tổ hợp gồm ít nhất hai thành phần có bản chất khác nhau là vật liệu nền (pha liên tục) và vật liệu cốt (pha phân tán), không hòa tan vào nhau.\nBước 2: Hai thành phần liên kết chặt chẽ nhờ lực bám dính ở bề mặt phân chia, nên tính chất của composite vượt trội hơn từng thành phần riêng lẻ. Khớp với ý đầu tiên.\nBước 3: Loại trừ: \"chỉ một polymer duy nhất\" không đủ hai thành phần; hợp kim là hỗn hợp đồng nhất của các kim loại (hòa tan vào nhau), không có pha nền và pha cốt; hỗn hợp đồng nhất hai chất lỏng là dung dịch, không phải composite.\nMẹo: composite = nền + cốt (không tan vào nhau). Ví dụ: bê tông cốt thép, sợi thủy tinh, ván ép, vỏ tàu, thân xe."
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
    "explanation": "Bước 1: Composite gồm vật liệu nền (liên kết, truyền lực, bảo vệ cốt) và vật liệu cốt (chịu lực chính). Xác định vai trò từng thành phần.\nBước 2: Vật liệu cốt (sợi thủy tinh, sợi carbon, sợi thép, hạt...) đóng vai trò chịu lực chính nên quyết định độ bền và độ cứng của vật liệu. Khớp với ý đầu tiên.\nBước 3: Loại trừ: vật liệu nền (nhựa, kim loại, gốm) có nhiệm vụ gắn kết các phần tử cốt, truyền ứng suất, bảo vệ cốt khỏi môi trường và tạo hình, nên không chịu lực chính; chất xúc tác và chất tạo màu không phải thành phần cấu trúc chính.\nMẹo: ví dụ bê tông cốt thép: thép (cốt) chịu kéo, bê tông (nền) chịu nén. Ở nhựa gia cố sợi thủy tinh, sợi là cốt, nhựa là nền."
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
    "explanation": "Bước 1: Composite phải gồm hai pha khác bản chất (nền và cốt) không hòa tan vào nhau. Xét thành phần từng vật liệu.\nBước 2: Bê tông cốt thép có nền là bê tông (xi măng, cát, đá) và cốt là các thanh thép, nên là composite (thép chịu kéo, bê tông chịu nén). Khớp đề.\nBước 3: Loại trừ: thép carbon là hợp kim Fe-C (dung dịch rắn, một pha); thủy tinh thạch anh là SiO2 gần như tinh khiết (một hợp chất); nhôm nguyên chất là đơn chất; ba chất này không phải composite.\nMẹo: ví dụ composite thường gặp: sợi thủy tinh (FRP), ván ép, vỏ tàu composite, bê tông cốt thép, lốp xe (cao su + sợi), tấm panel carbon."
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
    "explanation": "Bước 1: Composite FRP có nền là nhựa polyester và cốt là sợi thủy tinh. Cần so sánh các tính chất với thép.\nBước 2: FRP có khối lượng riêng nhỏ (khoảng 1.5 đến 2 g/cm³ so với thép khoảng 7.8 g/cm³), độ bền riêng cao, không gỉ, chống ăn mòn hóa chất, cách điện, cách nhiệt và dễ tạo hình phức tạp. Nên ý đầu tiên đúng và dùng làm vỏ tàu, bồn chứa, thân xe.\nBước 3: Loại trừ: FRP cách điện (không dẫn điện tốt hơn thép); nền nhựa không chịu được trên 1000 độ C (thường chỉ vài trăm độ C trở xuống); khối lượng riêng của FRP nhỏ hơn thép.\nMẹo: nhược điểm của FRP: khó tái chế và kém chịu nhiệt. Ưu điểm tiêu biểu: nhẹ, bền, chống ăn mòn."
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
    "explanation": "Bước 1: Khối lượng riêng của hỗn hợp theo thể tích: D = Σ (phần thể tích × khối lượng riêng từng thành phần) (khi không có sự thay đổi thể tích khi trộn, như composite).\nBước 2: Xét 1 cm³ composite: sợi thủy tinh chiếm 0.6 cm³ nặng 0.6 × 2.5 = 1.5 g; nhựa nền chiếm 0.4 cm³ nặng 0.4 × 1.2 = 0.48 g. Tổng khối lượng = 1.5 + 0.48 = 1.98 g.\nBước 3: Khối lượng riêng của composite là 1.98 g/cm³, khớp với giá trị 1,98 g/cm³.\nKiểm tra: 1.98 nằm giữa 1.2 và 2.5, gần 2.5 hơn vì sợi chiếm nhiều thể tích hơn. Đúng.\nLỗi thường gặp: kết quả 1,85 g/cm³ là trung bình cộng đơn giản (2.5 + 1.2)/2, sai vì không tính theo tỉ lệ thể tích; 3,70 g/cm³ là tổng hai khối lượng riêng; 1,50 g/cm³ chỉ là phần đóng góp của sợi thủy tinh.\nMẹo: trung bình có trọng số: D = 0.6 × 2.5 + 0.4 × 1.2."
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
    "explanation": "Bước 1: %SiO2 = m(SiO2 trong 1 mol)/M(thủy tinh) × 100%. Thủy tinh Na2O·CaO·6SiO2 có M = M(Na2O) + M(CaO) + 6 × M(SiO2).\nBước 2: M = 62 + 56 + 6 × 60 = 478 g/mol. Khối lượng SiO2 trong 1 mol = 6 × 60 = 360 g. %SiO2 = 360/478 × 100% = 75.3%.\nBước 3: Phần trăm khối lượng SiO2 là 75.3%, khớp với giá trị 75,3%.\nKiểm tra: tổng các phần trăm: Na2O 62/478 = 12.97%, CaO 56/478 = 11.7%, SiO2 75.3%; cộng lại 100%. Đúng.\nLỗi thường gặp: kết quả 12,97% là phần trăm của Na2O; 66,7% và 50,0% là những giá trị sai khi tính nhầm số mol SiO2 (không nhân 6) hoặc khối lượng mol.\nMẹo: tỉ lệ SiO2 cao là lí do thủy tinh cứng và bền hóa học. M(SiO2) = 60."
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
    "explanation": "Bước 1: Phân loại composite theo dạng cốt: cốt sợi (sợi thủy tinh, sợi carbon), cốt hạt (bê tông với cát và đá) và cốt tấm/lớp (laminate, nhiều lớp xếp chồng).\nBước 2: Ván ép gồm nhiều lớp gỗ mỏng xếp vuông góc thớ và dán chồng bằng keo nhựa (nền), tạo cấu trúc phân lớp, nên là composite cốt tấm/lớp (laminate). Nhờ vậy có độ bền đồng đều theo các phương hơn gỗ nguyên khối.\nBước 3: Loại trừ: cốt hạt là các hạt rời phân bố trong nền (như đá, cát trong bê tông); cốt sợi liên tục là sợi dài xuyên suốt; nền của ván ép là nhựa keo nên không phải composite nền kim loại.\nMẹo: nhìn dạng hình học của cốt (sợi, hạt, lớp) để phân loại; nhìn vật liệu nền (nhựa, kim loại, gốm) để phân loại theo nền."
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
    "explanation": "Bước 1: Chỉ nền polypropylene cháy; sợi thủy tinh (SiO2, silicate) không cháy và không tạo CO2. Đốt cháy tính theo mắt xích: C3H6 + 4.5O2 → 3CO2 + 3H2O.\nBước 2: m(PP) = 6 × 70% = 4.2 g. n(mắt xích) = 4.2/42 = 0.1 mol. n(CO2) = 3 × 0.1 = 0.3 mol.\nBước 3: V(CO2) = 0.3 × 22.4 = 6.72 L (đktc), khớp với giá trị 6,72 L.\nKiểm tra bảo toàn C: 0.1 mol mắt xích có 0.3 mol C, tất cả chuyển thành CO2. Đúng.\nLỗi thường gặp: kết quả 2,24 L ứng với 0.1 mol (quên hệ số 3); 4,48 L ứng với 0.2 mol; 9,6 L là kết quả khi tính theo cả 6 g PP (6/42 = 0.143 mol, 0.43 mol CO2), sai vì còn 30% sợi thủy tinh không cháy.\nMẹo: trong composite, chỉ tính phần hữu cơ cháy; phần vô cơ (thủy tinh, sợi gốm) giữ lại thành tro."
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
    "explanation": "Bước 1: Trùng ngưng Kevlar: nH2N-C6H4-NH2 + nHOOC-C6H4-COOH → (-HN-C6H4-NH-CO-C6H4-CO-)n + 2nH2O. Mỗi mắt xích (M = 238) cần 1 phân tử terephthalic acid (M = 166) và 1 phân tử diamine (M = 108); lượng chất cần dùng thực tế phải chia hiệu suất.\nBước 2: n(mắt xích) = 23.8/238 = 0.1 kmol nên lí thuyết cần 0.1 kmol terephthalic acid = 16.6 kg. Với H = 80%: m = 16.6/0.8 = 20.75 kg.\nBước 3: Khối lượng terephthalic acid cần dùng là 20.75 kg, khớp với giá trị 20,75 kg.\nKiểm tra: M(mắt xích) = 108 + 166 - 36 = 238. Đúng.\nLỗi thường gặp: kết quả 16,6 kg quên hiệu suất; 25,9 kg là chia hiệu suất hai lần; 33,2 kg là nhân đôi do nhầm hệ số 2 của H2O.\nMẹo: lượng chất tham gia thì chia hiệu suất; lượng sản phẩm thì nhân hiệu suất."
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
    "explanation": "Bước 1: Nhiệt phân PAN (mắt xích C3H3N) ở nhiệt độ cao, giữ lại carbon. Mỗi mắt xích có 3 nguyên tử C; hiệu suất carbon hóa 60% nhân vào lượng carbon thu được.\nBước 2: M(mắt xích) = 3 × 12 + 3 × 1 + 14 = 53 nên 53 kg PAN ứng với 1 kmol mắt xích, chứa 3 kmol C. n(C thu được) = 3 × 0.6 = 1.8 kmol. m(C) = 1.8 × 12 = 21.6 kg.\nBước 3: Khối lượng carbon thu được là 21.6 kg, khớp với giá trị 21,6 kg.\nKiểm tra: lượng carbon tối đa 36 kg (3 × 12); 60% của 36 = 21.6 kg. Đúng.\nLỗi thường gặp: kết quả 36 kg là bỏ qua hiệu suất; 31,8 kg là nhân 53 với 0.6 (nhầm khối lượng PAN thành khối lượng carbon); 14,4 kg ứng với hiệu suất 40%.\nMẹo: sợi carbon dùng cốt trong composite cao cấp (thể thao, máy bay) nhờ nhẹ và bền; bảo toàn nguyên tố C cho cách tính nhanh."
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
    "explanation": "Bước 1: Nhớ chuỗi chuyển hóa quen thuộc của tinh bột: tinh bột thủy phân (xúc tác acid hoặc enzyme) thành glucose; glucose lên men rượu (enzyme zymase, 30–35 °C) thành ethanol; ethanol lên men giấm thành acetic acid.\nBước 2: Viết từng phương trình theo đúng thứ tự trong sơ đồ.\n(C6H10O5)n + nH2O → nC6H12O6 (X là glucose).\nC6H12O6 → 2C2H5OH + 2CO2 (Y là ethanol).\nC2H5OH + O2 → CH3COOH + H2O (men giấm).\nVậy X là glucose, Y là ethanol.\nBước 3: Loại trừ các cặp còn lại. Saccharose là disaccharide, không phải sản phẩm thủy phân tinh bột. Methanol không sinh ra từ lên men glucose và oxi hóa nó chỉ cho HCHO hoặc HCOOH, không cho CH3COOH. Fructose cùng ethylene glycol cũng không nằm trong chuỗi này.\nMẹo ghi nhớ: tinh bột → glucose → ethanol → acetic acid, mỗi mũi tên là một loại phản ứng khác nhau (thủy phân, lên men rượu, lên men giấm). Đề thi hay cho thêm cellulose thay tinh bột, chuỗi vẫn giống hệt."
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
    "explanation": "Bước 1: Vinyl acetate là este của acetic acid với vinyl alcohol, nên phản ứng tạo este bình thường (acid + alcohol) không dùng được vì vinyl alcohol CH2=CHOH không bền, tự chuyển thành acetaldehyde CH3CHO.\nBước 2: Cần một chất có liên kết ba để acid cộng trực tiếp vào, tạo luôn nhóm -OCOCH3 gắn với C=C. Đó là acetylene:\nCH≡CH + CH3COOH → CH3COOCH=CH2 (xúc tác Zn(CH3COO)2, 170–200 °C).\nPhản ứng cộng: H của acid gắn vào một carbon, gốc CH3COO- gắn vào carbon còn lại.\nBước 3: Loại trừ. Ethanol + CH3COOH (H2SO4 đặc) cho ethyl acetate CH3COOC2H5, không có nối đôi. Ethane là hydrocarbon no, không có liên kết bội nên không có phản ứng cộng. Vinyl alcohol không tồn tại tự do nên không thể làm nguyên liệu.\nMẹo ghi nhớ: este của alcohol dạng enol (vinyl) luôn điều chế bằng cộng acid vào alkyne. Tương tự: CH≡CH + HCl → CH2=CHCl (vinyl chloride) dùng để sản xuất PVC."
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
    "explanation": "Bước 1: Chất béo lỏng (dầu thực vật) chứa nhiều gốc acid béo không no (có liên kết C=C như oleic C17H33-, linoleic C17H31-). Chất béo rắn (mỡ động vật, bơ) chủ yếu chứa gốc acid béo no (palmitic, stearic).\nBước 2: Để biến dầu thực vật thành bơ nhân tạo cần làm no hóa các liên kết C=C bằng phản ứng cộng hydrogen (hydrogen hóa), xúc tác Ni, nhiệt độ và áp suất cao:\n(C17H33COO)3C3H5 + 3H2 → (C17H35COO)3C3H5\nTriolein (lỏng) thành tristearin (rắn). Sản phẩm rắn hoặc nửa rắn, có thể trộn thêm hương liệu, chất màu để thành margarine.\nBước 3: Loại trừ. Xà phòng hóa bằng NaOH cho glycerol và muối sodium của acid béo (xà phòng). Thủy phân trong acid cho glycerol và acid béo tự do. Oxi hóa bằng KMnO4 làm đứt mạch carbon ở nối đôi, không tạo chất béo rắn.\nMẹo ghi nhớ: lỏng → rắn = cộng H2 (Ni); rắn → xà phòng = xà phòng hóa. Trong đề, cụm từ \"bơ nhân tạo\" hay \"đóng rắn dầu\" luôn gắn với hydrogen hóa."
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
    "explanation": "Bước 1: Phản ứng este hóa thuận nghịch: CH3COOH + CH3OH ⇌ CH3COOCH3 + H2O (H2SO4 đặc, t°). Tỉ lệ mol các chất tham gia là 1 : 1. Khi cho cả hai lượng chất, phải xét chất nào thiếu để tính theo lượng lí thuyết, sau đó nhân hiệu suất.\nBước 2: Tính số mol: n(CH3OH) = 32/32 = 1 mol; n(CH3COOH) = 60/60 = 1 mol. Hai chất đúng tỉ lệ 1 : 1 nên lượng ester lí thuyết là 1 mol. Hiệu suất 60% nên n(ester thực tế) = 1 × 0,6 = 0,6 mol.\nBước 3: M(CH3COOCH3) = 12 + 3 + 12 + 32 + 12 + 3 = 74. Khối lượng m = 0,6 × 74 = 44,4 g, khớp với kết quả 44,4 g.\nKiểm tra: ester lí thuyết là 74 g, lấy 60% thì 74 × 0,6 = 44,4 g.\nLỗi thường gặp: kết quả 74 g nếu quên hiệu suất; 37,0 g nếu dùng hiệu suất 50%; 29,6 g nếu dùng hiệu suất 40%.\nMẹo: bài este hóa luôn tính theo chất thiếu (so n/hệ số), rồi nhân H%. Khối lượng mol ester đơn giản: HCOOCH3 = 60, CH3COOCH3 = 74, CH3COOC2H5 = 88."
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
    "explanation": "Bước 1: Dùng sơ đồ hợp thức một mắt xích: (C6H10O5) → C6H12O6 → 2C2H5OH → 2CH3COOH, rồi nhân lần lượt các hiệu suất của từng giai đoạn. M mắt xích C6H10O5 = 162.\nBước 2: n(mắt xích) = 162/162 = 1 kmol. Giai đoạn 1 (tinh bột → ethanol, H = 80%): n(C2H5OH) = 1 × 2 × 0,8 = 1,6 kmol. Giai đoạn 2 (ethanol → acetic acid, H = 90%): n(CH3COOH) = 1,6 × 0,9 = 1,44 kmol.\nBước 3: m(CH3COOH) = 1,44 × 60 = 86,4 kg, đúng với kết quả 86,4 kg. Hiệu suất tổng = 0,8 × 0,9 = 0,72; lí thuyết 2 × 60 = 120 kg, nhân 0,72 cũng ra 86,4 kg.\nKiểm tra: hiệu suất tổng 72% nên khối lượng thực tế phải nhỏ hơn 120 kg và lớn hơn 60 kg; 86,4 kg thỏa mãn.\nLỗi thường gặp: 120 kg là quên cả hai hiệu suất; 96 kg chỉ nhân 0,8; 108 kg chỉ nhân 0,9.\nMẹo: bài nhiều giai đoạn thì nhân tất cả hiệu suất thành hiệu suất tổng rồi nhân với lượng lí thuyết một lần, đỡ sai."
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
    "explanation": "Bước 1: Thủy phân ester RCOOR' trong NaOH cho muối RCOONa và alcohol R'OH. Nếu R'OH có OH gắn trực tiếp vào carbon nối đôi (enol) thì không bền, đồng phân hóa thành aldehyde hoặc ketone. Đề cho sản phẩm là acetaldehyde CH3CHO, nên alcohol ban đầu là vinyl alcohol CH2=CH-OH.\nBước 2: Vậy X có dạng RCOOCH=CH2. Công thức C4H6O2 có C của gốc vinyl là 2, nên R có 1 carbon: R là CH3-. X là CH3COOCH=CH2 (vinyl acetate):\nCH3COOCH=CH2 + NaOH → CH3COONa + CH2=CHOH → CH3CHO.\nBước 3: Loại trừ từng chất. HCOOCH2CH=CH2 cho HCOONa và allyl alcohol CH2=CH-CH2OH bền, không ra aldehyde. CH2=CHCOOCH3 cho CH2=CHCOONa và methanol. HCOOCH=CH-CH3 cho HCOONa và enol chuyển thành propanal CH3CH2CHO, không phải CH3CHO.\nMẹo ghi nhớ: este cho aldehyde sau thủy phân có dạng RCOOCH=CH-R'; muốn ra CH3CHO thì phần gốc alcohol phải là vinyl CH=CH2. Muốn ra ketone thì gốc là RCOOC(R')=CH2 (ví dụ isopropenyl cho acetone)."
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
    "explanation": "Bước 1: X là C2H7NO2 có độ bất bão hòa k = (2×2 + 2 + 1 - 7)/2 = 0, nghĩa là mạch hở, không có liên kết π nên không thể là este của amino acid hay nitro. Tác dụng với NaOH đun nóng cho khí làm xanh quỳ ẩm (NH3 hoặc amine bậc thấp) thì X là muối amoni hoặc muối alkylamoni của acid carboxylic.\nBước 2: Liệt kê. Acid chỉ có thể là HCOOH hoặc CH3COOH (tổng 2 C):\nNếu acid là CH3COOH (2 C) thì base là NH3: CH3COONH4.\nNếu acid là HCOOH (1 C) thì amine là CH3NH2: HCOONH3CH3.\nHai chất đều thỏa: CH3COONH4 + NaOH → CH3COONa + NH3↑ + H2O; HCOONH3CH3 + NaOH → HCOONa + CH3NH2↑ + H2O.\nBước 3: Kết luận có 2 công thức cấu tạo. Không còn trường hợp khác vì acid carboxylic cần ít nhất 1 C, nên phần base chỉ còn tối đa 1 C (NH3 hoặc CH3NH2); amine có 2 C thì acid không còn C nào.\nMẹo ghi nhớ: với C2H7NO2, nhớ ngay 2 đồng phân CH3COONH4 và HCOONH3CH3. Nếu đề là C3H9NO2 hoặc C2H8N2O3 thì tăng dần số trường hợp, nên liệt kê theo acid rồi mới xét amine."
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
    "explanation": "Bước 1: Cả hai chất đều là muối amoni của acid carboxylic và có M = 77, mỗi chất phản ứng với NaOH theo tỉ lệ 1 : 1 tạo muối sodium của acid và khí (NH3 hoặc CH3NH2). Muối khan chỉ gồm các muối sodium (CH3COONa và HCOONa), khí bay đi, nước không tính.\nBước 2: Viết phương trình.\nCH3COONH4 + NaOH → CH3COONa + NH3↑ + H2O. n(CH3COONa) = 0,1 mol; M = 82 nên m = 8,2 g.\nHCOONH3CH3 + NaOH → HCOONa + CH3NH2↑ + H2O. n(HCOONa) = 0,1 mol; M = 68 nên m = 6,8 g.\nBước 3: m(muối) = 8,2 + 6,8 = 15,0 g, đúng với kết quả 15,0 g.\nKiểm tra bằng bảo toàn khối lượng: m(X) = 0,2 × 77 = 15,4 g; m(NaOH) = 0,2 × 40 = 8 g; khí gồm 0,1 mol NH3 (1,7 g) và 0,1 mol CH3NH2 (3,1 g); nước 0,2 mol (3,6 g). Muối = 15,4 + 8 - 1,7 - 3,1 - 3,6 = 15,0 g.\nLỗi thường gặp: 8,2 g hoặc 6,8 g nếu chỉ tính một muối; 30,0 g nếu nhân đôi số mol.\nMẹo: muối amoni + NaOH → muối sodium + khí; số mol muối bằng số mol muối amoni."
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
    "explanation": "Bước 1: Ester của phenol (RCOOC6H5) khi thủy phân trong kiềm cho muối của acid và muối của phenol (phenol có tính acid, phản ứng tiếp với NaOH). Vậy tỉ lệ ester : NaOH = 1 : 2 và có tạo nước:\nCH3COOC6H5 + 2NaOH → CH3COONa + C6H5ONa + H2O.\nBước 2: n(ester) = 13,6/136 = 0,1 mol. n(NaOH) = 0,2 mol (m = 8 g). n(H2O) = 0,1 mol (m = 1,8 g).\nBước 3: Bảo toàn khối lượng: m(muối) = m(ester) + m(NaOH) - m(H2O) = 13,6 + 8 - 1,8 = 19,8 g, khớp với kết quả 19,8 g.\nKiểm tra bằng cách tính trực tiếp: CH3COONa (M = 82) và C6H5ONa (M = 116), mỗi chất 0,1 mol nên m = 8,2 + 11,6 = 19,8 g.\nLỗi thường gặp: 8,2 g hoặc 11,6 g nếu chỉ tính một muối; 21,6 g nếu quên trừ khối lượng nước (13,6 + 8).\nMẹo: ester của phenol phản ứng với NaOH theo tỉ lệ 1 : 2 và sinh ra H2O (số mol nước bằng số mol ester), còn ester thường (gốc alkyl) tỉ lệ 1 : 1 và không sinh nước."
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
    "explanation": "Bước 1: Đọc hai giai đoạn. Giai đoạn 1 (Lebedev): 2C2H5OH → C4H6 + 2H2O + H2, H = 50%. Giai đoạn 2: nC4H6 → (-C4H6-)n, H = 80%. Mắt xích -C4H6- có M = 54.\nBước 2: n(C2H5OH) = 92/46 = 2 kmol. Theo phương trình, 2 kmol ethanol cho 1 kmol buta-1,3-diene lí thuyết. Với H = 50%: n(C4H6) = 1 × 0,5 = 0,5 kmol. Với giai đoạn 2, H = 80%: n(mắt xích) = 0,5 × 0,8 = 0,4 kmol.\nBước 3: m(cao su) = 0,4 × 54 = 21,6 kg, khớp với kết quả 21,6 kg.\nKiểm tra: hiệu suất tổng = 0,5 × 0,8 = 0,4; lí thuyết thu được 1 kmol × 54 = 54 kg; nhân 0,4 được 21,6 kg.\nLỗi thường gặp: 54 kg là quên cả hai hiệu suất; 27 kg chỉ nhân 0,5; 43,2 kg chỉ nhân 0,8. Cũng cẩn thận không lấy tỉ lệ 1 : 1 giữa ethanol và C4H6 (thực tế 2 : 1).\nMẹo: nhớ sơ đồ 2C2H5OH → C4H6 → cao su buna; tính theo kmol để dùng thẳng khối lượng kg và không phải đổi đơn vị."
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
    "explanation": "Bước 1: Tính khử của kim loại tăng khi thế điện cực chuẩn E° của cặp M^n+/M giảm. Tính khử giảm dần theo thứ tự trong dãy điện hóa: ..., Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au.\nBước 2: Đối chiếu với bốn kim loại trong đề, ghi thế điện cực chuẩn: Mg²⁺/Mg = -2,37 V; Zn²⁺/Zn = -0,76 V; Fe²⁺/Fe = -0,44 V; Cu²⁺/Cu = +0,34 V. E° tăng dần theo thứ tự Mg, Zn, Fe, Cu, nên tính khử giảm dần cũng theo thứ tự Mg > Zn > Fe > Cu.\nBước 3: Loại trừ các dãy khác. Dãy bắt đầu bằng Cu là thứ tự ngược (tính khử tăng dần). Dãy có Fe đứng trước Mg hay Zn đứng trước Mg là đảo vị trí; Cu đứng trước Fe cũng sai vì Cu yếu hơn Fe.\nMẹo ghi nhớ: Mg mạnh nhất, Cu yếu nhất trong bốn kim loại; kim loại đứng trước H đẩy được H2 khỏi acid loãng. Câu hỏi tương tự: sắp xếp tính oxi hóa ion thì đảo lại: Cu²⁺ > Fe²⁺ > Zn²⁺ > Mg²⁺."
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
    "explanation": "Bước 1: Trong dung dịch acid loãng không có tính oxi hóa mạnh (HCl, H2SO4 loãng), chỉ kim loại đứng trước hydrogen trong dãy điện hóa (E° < 0) mới khử được H⁺ thành H2. Kim loại đứng sau H (E° > 0) không phản ứng.\nBước 2: Xét từng kim loại. E°(Cu²⁺/Cu) = +0,34 V > 0: Cu đứng sau H, không tan trong HCl loãng. Zn (-0,76 V), Fe (-0,44 V) và Mg (-2,37 V) có E° < 0 nên đều phản ứng:\nZn + 2HCl → ZnCl2 + H2↑\nFe + 2HCl → FeCl2 + H2↑ (tạo Fe²⁺, không phải Fe³⁺)\nMg + 2HCl → MgCl2 + H2↑\nBước 3: Kết luận kim loại không tác dụng là Cu. Chú ý: Cu chỉ tan được trong acid có tính oxi hóa mạnh như HNO3 hoặc H2SO4 đặc nóng, hoặc khi có mặt O2 và acid; khi đó chất oxi hóa là N(+5) hoặc S(+6), không phải H⁺.\nMẹo ghi nhớ: \"Sau H không đẩy H\": Cu, Ag, Au không tan trong HCl và H2SO4 loãng. Đề thi hay hỏi thêm cặp \"Fe + HCl → Fe(II)\" để bẫy học sinh viết FeCl3."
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
    "explanation": "Bước 1: Tính oxi hóa của ion kim loại M^n+ tăng theo thế điện cực chuẩn E°(M^n+/M): E° càng lớn (càng dương) thì dạng oxi hóa càng mạnh và dạng khử càng yếu.\nBước 2: Ghi các giá trị đề cho theo bảng: E°(Ag⁺/Ag) = +0,80 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Zn²⁺/Zn) = -0,76 V. Giá trị lớn nhất là +0,80 V của cặp Ag⁺/Ag, nên Ag⁺ có tính oxi hóa mạnh nhất.\nThứ tự tính oxi hóa giảm dần: Ag⁺ > Cu²⁺ > Fe²⁺ > Zn²⁺.\nBước 3: Loại trừ. Cu²⁺ yếu hơn Ag⁺ vì Cu đẩy được Ag⁺ khỏi muối (Cu + 2Ag⁺ → Cu²⁺ + 2Ag). Fe²⁺ và Zn²⁺ có E° âm nên rất yếu, không oxi hóa được Cu hay Ag. Zn²⁺ yếu nhất vì Zn có tính khử mạnh nhất trong bốn kim loại.\nMẹo ghi nhớ: tính khử của kim loại và tính oxi hóa của ion tương ứng ngược chiều nhau. Kim loại càng mạnh (Zn) thì ion càng yếu (Zn²⁺); kim loại càng yếu (Ag) thì ion càng mạnh (Ag⁺)."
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
    "explanation": "Bước 1: Zn đứng trước Cu trong dãy điện hóa nên đẩy được Cu²⁺: Zn + CuSO4 → ZnSO4 + Cu. Đề hỏi sự thay đổi khối lượng thanh Zn nên so sánh khối lượng Zn tan ra (giảm) với Cu bám vào (tăng). Đề cho Zn dư nên CuSO4 phản ứng hết.\nBước 2: n(Zn phản ứng) = n(Cu tạo ra) = n(CuSO4) = 0,1 mol. Khối lượng giảm: m(Zn tan) = 0,1 × 65 = 6,5 g. Khối lượng tăng: m(Cu bám) = 0,1 × 64 = 6,4 g.\nBước 3: Độ biến thiên khối lượng thanh = 6,4 - 6,5 = -0,1 g, nghĩa là thanh Zn giảm 0,1 g, đúng với kết quả giảm 0,1 g.\nKiểm tra: mỗi mol Zn → Cu làm khối lượng thanh thay đổi 64 - 65 = -1 g, nhân với 0,1 mol được -0,1 g.\nLỗi thường gặp: kết quả tăng 0,1 g do nhầm dấu; giảm 6,5 g do chỉ tính khối lượng Zn tan; tăng 6,4 g do chỉ tính khối lượng Cu bám vào.\nMẹo: dạng nhúng thanh kim loại luôn dùng \"tăng giảm khối lượng\": Δm = (M kim loại bám - M kim loại tan) × n. Nếu M bám > M tan thì thanh tăng, ngược lại thì giảm."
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
    "explanation": "Bước 1: Phản ứng Fe + CuSO4 → FeSO4 + Cu. Mỗi mol Fe tan (mất 56 g) thì có 1 mol Cu bám vào (thêm 64 g), nên khối lượng thanh sắt tăng 64 - 56 = 8 g cho mỗi mol phản ứng. Dùng phương pháp tăng giảm khối lượng.\nBước 2: Độ tăng khối lượng thanh là 0,8 g. Số mol phản ứng n = 0,8/8 = 0,1 mol. Vậy n(Cu) = 0,1 mol, n(Fe tan) = 0,1 mol.\nBước 3: Khối lượng Cu bám vào thanh m(Cu) = 0,1 × 64 = 6,4 g, khớp với kết quả 6,4 g.\nKiểm tra: Fe tan là 0,1 × 56 = 5,6 g; thanh nhận 6,4 g Cu và mất 5,6 g Fe nên tăng 6,4 - 5,6 = 0,8 g, đúng với đề.\nLỗi thường gặp: 5,6 g là khối lượng Fe đã tan chứ không phải Cu bám vào; 0,8 g chỉ là độ tăng khối lượng; 7,2 g là cộng nhầm 6,4 + 0,8.\nMẹo: nhớ \"Fe → Cu tăng 8 g/mol\", \"Zn → Cu giảm 1 g/mol\", \"Cu → 2Ag tăng 152 g/mol\" để làm nhanh các bài nhúng thanh kim loại."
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
    "explanation": "Bước 1: Hỗn hợp Zn và Cu với HCl dư: chỉ Zn đứng trước H nên tan, tạo H2; Cu đứng sau H nên không phản ứng. Phương trình: Zn + 2HCl → ZnCl2 + H2. Khí H2 thu được hoàn toàn đến từ Zn nên n(Zn) = n(H2).\nBước 2: n(H2) = 2,24/22,4 = 0,1 mol (đktc) nên n(Zn) = 0,1 mol, m(Zn) = 0,1 × 65 = 6,5 g. Khối lượng Cu = 10 - 6,5 = 3,5 g.\nBước 3: %m(Cu) = 3,5/10 × 100% = 35%, đúng với kết quả 35%. Còn lại %m(Zn) = 65%.\nKiểm tra: 35% + 65% = 100%; Cu chiếm 3,5 g ít hơn một nửa hỗn hợp, hợp lí vì Zn nặng 6,5 g.\nLỗi thường gặp: 65% là phần trăm của Zn chứ không phải Cu; 6,5% nảy ra khi lấy 6,5 chia 100 thay vì 10; 50% là đoán không có cơ sở.\nMẹo: đọc kĩ đề hỏi kim loại nào (Cu hay Zn). Hỗn hợp có kim loại yếu (Cu, Ag) với acid loãng thì phần chất rắn không tan còn lại chính là kim loại yếu ấy."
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
    "explanation": "Bước 1: Cu đứng trước Ag trong dãy điện hóa (E°(Cu²⁺/Cu) = 0,34 V < E°(Ag⁺/Ag) = 0,80 V) nên Cu khử được Ag⁺ trong dung dịch muối. AgNO3 dư nên Cu phản ứng hết: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag↓.\nBước 2: n(Cu) = 6,4/64 = 0,1 mol. Theo phương trình, 1 mol Cu tạo 2 mol Ag nên n(Ag) = 2 × 0,1 = 0,2 mol.\nBước 3: m(Ag) = 0,2 × 108 = 21,6 g, khớp với kết quả 21,6 g.\nKiểm tra bằng bảo toàn electron: Cu → Cu²⁺ + 2e nhường 0,2 mol e; Ag⁺ + 1e → Ag nhận 0,2 mol e nên tạo 0,2 mol Ag. Khối lượng chất rắn tăng 21,6 - 6,4 = 15,2 g, phù hợp (152 g tăng cho mỗi mol Cu).\nLỗi thường gặp: 10,8 g nếu viết tỉ lệ 1 : 1 (0,1 mol Ag); 43,2 g nếu nhân đôi lần nữa (0,4 mol Ag); 6,4 g là khối lượng Cu ban đầu chứ không phải Ag.\nMẹo: Cu + 2Ag⁺ cho 2 mol Ag trên mỗi mol Cu. Nhớ hệ số của Ag để dùng cho các bài hỗn hợp Cu, Ag."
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
    "explanation": "Bước 1: Mg là kim loại mạnh, khử lần lượt các ion theo thứ tự tính oxi hóa giảm dần: Ag⁺ (0,80 V) trước, Cu²⁺ (0,34 V) sau. Mg dư so với muối nào thì tiếp tục khử muối sau. Chú ý Mg²⁺ không bị khử.\nBước 2: n(Mg) = 2,4/24 = 0,1 mol.\nMg + 2Ag⁺ → Mg²⁺ + 2Ag: cần 0,025 mol Mg cho 0,05 mol Ag⁺, tạo 0,05 mol Ag (m = 5,4 g). Mg còn lại 0,1 - 0,025 = 0,075 mol.\nMg + Cu²⁺ → Mg²⁺ + Cu: Cu²⁺ có 0,1 mol > 0,075 mol nên Mg hết, tạo 0,075 mol Cu (m = 4,8 g); Cu²⁺ dư 0,025 mol.\nBước 3: Chất rắn gồm Ag và Cu: m = 5,4 + 4,8 = 10,2 g, khớp với kết quả 10,2 g.\nKiểm tra bằng bảo toàn electron: Mg nhường 0,2 mol e; Ag⁺ nhận 0,05 mol, Cu²⁺ nhận 0,075 × 2 = 0,15 mol, tổng 0,2 mol, đúng.\nLỗi thường gặp: 11,8 g nếu coi cả 0,1 mol Cu²⁺ bị khử (5,4 + 6,4); 5,4 g nếu chỉ tính Ag; 14,2 g nếu cộng cả Mg ban đầu 2,4 g vào chất rắn.\nMẹo: dạng 1 kim loại + hỗn hợp muối luôn tính electron theo thứ tự, ion mạnh phản ứng trước."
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
    "explanation": "Bước 1: Tính số mol: n(Fe) = 5,6/56 = 0,1 mol; n(Ag⁺) = 0,3 × 1 = 0,3 mol. Fe nhường tối đa 3e (lên Fe³⁺), cần 0,3 mol Ag⁺ để oxi hóa hết thành Fe³⁺. Vì E°(Fe³⁺/Fe²⁺) = 0,77 V < E°(Ag⁺/Ag) = 0,80 V, Ag⁺ dư sẽ oxi hóa tiếp Fe²⁺ thành Fe³⁺.\nBước 2: Viết hai bước phản ứng.\nFe + 2Ag⁺ → Fe²⁺ + 2Ag: dùng 0,1 mol Fe và 0,2 mol Ag⁺, tạo 0,1 mol Fe²⁺ và 0,2 mol Ag.\nAg⁺ còn dư 0,3 - 0,2 = 0,1 mol: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag, dùng hết 0,1 mol Fe²⁺ và 0,1 mol Ag⁺, tạo thêm 0,1 mol Ag.\nBước 3: n(Ag) = 0,2 + 0,1 = 0,3 mol, m(Ag) = 0,3 × 108 = 32,4 g, khớp với kết quả 32,4 g.\nKiểm tra bằng electron: Fe → Fe³⁺ nhường 0,3 mol e, Ag⁺ nhận 1e mỗi ion nên n(Ag) = 0,3 mol.\nLỗi thường gặp: 21,6 g nếu dừng ở Fe²⁺ (quên phản ứng Fe²⁺ + Ag⁺); 10,8 g và 43,2 g do sai số mol.\nMẹo: nếu tỉ lệ n(Ag⁺)/n(Fe) ≥ 3 thì Fe lên Fe³⁺ hết; nằm giữa 2 và 3 thì thu hỗn hợp Fe²⁺ và Fe³⁺, và Ag⁺ phản ứng hết."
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
    "explanation": "Bước 1: Cu²⁺ phản ứng với kim loại mạnh hơn trước. Thứ tự tính khử: Zn > Fe, nên Zn phản ứng trước với Cu²⁺, Fe chỉ phản ứng khi Cu²⁺ còn dư sau khi Zn đã hết. Tính số mol: n(Zn) = 6,5/65 = 0,1 mol; n(Fe) = 5,6/56 = 0,1 mol; n(Cu²⁺) = 0,15 × 1 = 0,15 mol.\nBước 2: Zn + Cu²⁺ → Zn²⁺ + Cu: Zn hết (0,1 mol), dùng 0,1 mol Cu²⁺, tạo 0,1 mol Cu. Cu²⁺ còn 0,15 - 0,1 = 0,05 mol.\nFe + Cu²⁺ → Fe²⁺ + Cu: Cu²⁺ hết (0,05 mol), Fe phản ứng 0,05 mol, Fe dư 0,05 mol (2,8 g), tạo thêm 0,05 mol Cu.\nBước 3: Chất rắn gồm Cu và Fe dư. n(Cu) = 0,15 mol nên m(Cu) = 9,6 g; m(Fe dư) = 2,8 g. Tổng = 12,4 g, khớp với kết quả 12,4 g.\nKiểm tra bằng electron: Zn nhường 0,2 mol e, Fe phản ứng nhường 0,1 mol e, tổng 0,3 mol e; Cu²⁺ nhận 0,15 × 2 = 0,3 mol e, đúng.\nLỗi thường gặp: 9,6 g nếu bỏ Fe dư; 12,1 g là tổng khối lượng hai kim loại ban đầu; 15,2 g nếu coi cả 5,6 g Fe còn nguyên (9,6 + 5,6).\nMẹo: luôn xét chất nào dư và chất nào hết để tránh bỏ sót Fe dư trong chất rắn."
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
    "explanation": "Bước 1: Trong pin Galvani, cực âm (anode) là điện cực của kim loại có tính khử mạnh hơn (thế điện cực chuẩn thấp hơn), nơi xảy ra sự oxi hóa. Cực dương (cathode) là điện cực của kim loại yếu hơn, nơi xảy ra sự khử.\nBước 2: So sánh E°(Zn²⁺/Zn) = -0,76 V < E°(Cu²⁺/Cu) = +0,34 V, nên Zn là cực âm (anode), Cu là cực dương (cathode). Tại anode: Zn → Zn²⁺ + 2e (oxi hóa, thanh Zn mòn dần). Electron chạy qua dây dẫn ngoài sang Cu, tại cathode: Cu²⁺ + 2e → Cu (khử, Cu bám vào thanh Cu). Phản ứng chung: Zn + Cu²⁺ → Zn²⁺ + Cu.\nBước 3: Loại trừ. Cu²⁺ + 2e → Cu là quá trình ở cực dương, không phải cực âm. Zn²⁺ + 2e → Zn là chiều ngược lại của bán phản ứng thực tế, không tự xảy ra trong pin này. Cu → Cu²⁺ + 2e cũng ngược chiều vì Cu yếu hơn Zn.\nMẹo ghi nhớ: Anode - Oxi hóa (An-Ox), Cathode - Khử (Red-Cat); cực âm là anode trong pin Galvani. Trong bình điện phân thì ngược lại cực âm là cathode."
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
    "explanation": "Bước 1: Suất điện động chuẩn của pin E°pin = E°(cực dương) - E°(cực âm), trong đó cực dương là cặp có thế điện cực chuẩn lớn hơn, cực âm là cặp có thế nhỏ hơn. Luôn trừ (lớn trừ nhỏ), không bao giờ cộng, và E°pin của pin hoạt động luôn dương.\nBước 2: Xác định điện cực. E°(Cu²⁺/Cu) = +0,34 V lớn hơn E°(Zn²⁺/Zn) = -0,76 V nên Cu là cực dương, Zn là cực âm.\nBước 3: Tính E°pin = 0,34 - (-0,76) = 0,34 + 0,76 = 1,10 V, khớp với kết quả 1,10 V.\nKiểm tra: kết quả bằng hiệu của hai thế, lớn hơn mỗi thế riêng (giá trị tuyệt đối) vì hai thế khác dấu; và phải dương, phù hợp với pin hoạt động thật (pin Daniell chuẩn khoảng 1,1 V).\nLỗi thường gặp: 0,42 V khi tính 0,76 - 0,34 (nhầm dấu của thế Zn); -1,10 V nếu lấy cực âm trừ cực dương; 0,76 V chỉ là thế của riêng cặp Zn²⁺/Zn.\nMẹo: gặp thế âm thì trừ một số âm thành cộng. Viết sẵn: E°pin = E°(+) - E°(-), nhớ thế lớn trừ thế nhỏ."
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
    "explanation": "Bước 1: Dùng công thức E°pin = E°(cực dương) - E°(cực âm). Cực dương là cặp có E° lớn hơn, cực âm là cặp có E° nhỏ hơn.\nBước 2: Đề cho E°(Cu²⁺/Cu) = +0,34 V và E°(Ag⁺/Ag) = +0,80 V. Vì 0,80 > 0,34 nên Ag là cực dương (cathode), Cu là cực âm (anode). Phản ứng pin tự diễn ra: Cu + 2Ag⁺ → Cu²⁺ + 2Ag. Chú ý không nhân thế điện cực với hệ số của phương trình, E° là đại lượng cường độ.\nBước 3: E°pin = 0,80 - 0,34 = 0,46 V, khớp với kết quả 0,46 V.\nKiểm tra: kết quả dương và nhỏ hơn thế của cặp Ag⁺/Ag; so với pin Zn–Cu (1,10 V) thì hai kim loại Cu và Ag gần nhau trong dãy điện hóa hơn, nên E° nhỏ hơn là hợp lí.\nLỗi thường gặp: 1,14 V khi cộng 0,80 + 0,34; 0,80 V và 0,34 V chỉ là thế điện cực của từng cặp riêng lẻ.\nMẹo: bài cho hai thế dương thì lấy thế lớn trừ thế nhỏ; hai thế khác dấu thì cộng giá trị tuyệt đối (do trừ số âm). Hai kim loại cách nhau càng xa trong dãy điện hóa thì E°pin càng lớn."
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
    "explanation": "Bước 1: Cầu muối thường là ống chữ U chứa dung dịch chất điện li (KNO3, KCl, NH4NO3 bão hòa; các ion không phản ứng với dung dịch ở hai bán pin) nối hai bán pin. Dòng điện trong dây dẫn là dòng electron, còn trong dung dịch là dòng ion; cầu muối nối hai phần ấy thành mạch kín.\nBước 2: Khi pin hoạt động: bán pin anode có Zn → Zn²⁺ + 2e nên dung dịch ngày càng dư điện tích dương; bán pin cathode có Cu²⁺ + 2e → Cu nên dung dịch ngày càng thiếu điện tích dương (dư anion SO4²⁻). Nếu không có cầu muối, sự mất cân bằng điện tích sẽ cản trở electron chạy và pin ngừng hoạt động ngay. Cầu muối cho K⁺ di chuyển về phía cathode, NO3⁻ về phía anode, nhờ đó hai dung dịch luôn trung hòa điện và mạch được khép kín mà dung dịch hai bên không trộn lẫn.\nBước 3: Loại trừ. Cầu muối không cung cấp electron (electron do kim loại nhường). Nó không làm tăng nồng độ ion kim loại (Zn²⁺ tăng ở anode, Cu²⁺ giảm ở cathode do phản ứng pin). Cũng không liên quan đến điện trở của dây dẫn kim loại.\nMẹo ghi nhớ: cầu muối = \"con đường cho ion\", dây dẫn = \"con đường cho electron\"."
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
    "explanation": "Bước 1: Với pin Ni–Ag, kim loại mạnh hơn làm cực âm. E°pin = E°(cực dương) - E°(cực âm). Ag có thế dương lớn (+0,80 V) nên đóng vai trò cực dương; Ni là cực âm (Ni đứng trước Ag trong dãy điện hóa).\nBước 2: Lập phương trình: E°pin = E°(Ag⁺/Ag) - E°(Ni²⁺/Ni) → 1,06 = 0,80 - E°(Ni²⁺/Ni).\nBước 3: Suy ra E°(Ni²⁺/Ni) = 0,80 - 1,06 = -0,26 V, khớp với kết quả -0,26 V.\nKiểm tra bằng cách thay ngược: 0,80 - (-0,26) = 0,80 + 0,26 = 1,06 V, đúng với đề. Ngoài ra Ni đứng trước H và sau Fe (-0,44 V) và trước Sn (-0,14 V) nên thế phải âm và nằm giữa hai giá trị đó; -0,26 V thỏa mãn.\nLỗi thường gặp: +0,26 V nếu nhầm dấu; ±1,86 V xuất hiện khi cộng 0,80 + 1,06 mà không xác định đúng cực.\nMẹo: kim loại đẩy được ion kim loại khác thì có E° nhỏ hơn. Bài tìm thế chưa biết: xác định cực dương và cực âm trước, rồi chuyển vế để tính. Nếu kim loại là cực âm thì thế của nó phải nhỏ hơn thế của cực dương."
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
    "explanation": "Bước 1: Phản ứng chung của pin Zn–Cu là Zn + Cu²⁺ → Zn²⁺ + Cu. Ở cực âm, Zn tan ra làm khối lượng điện cực giảm; ở cực dương, Cu bám vào làm khối lượng điện cực tăng. Cả hai quá trình trao đổi 2e cho mỗi nguyên tử, nên n(Cu tạo ra) = n(Zn tan).\nBước 2: n(Zn tan) = 6,5/65 = 0,1 mol. Suy ra n(Cu bám vào) = 0,1 mol.\nBước 3: Khối lượng cực Cu tăng thêm m = 0,1 × 64 = 6,4 g, khớp với kết quả 6,4 g.\nKiểm tra bằng electron: 0,1 mol Zn nhường 0,2 mol e; 0,1 mol Cu²⁺ nhận 0,2 mol e và tạo 0,1 mol Cu, đúng.\nLỗi thường gặp: kết quả 6,5 g nếu nhầm khối lượng Zn tan với khối lượng Cu bám vào (M khác nhau: 65 và 64); 3,2 g nếu coi 2 mol Cu²⁺ ứng 1 mol Zn; 12,8 g nếu tính 0,2 mol Cu.\nMẹo: trong pin, khối lượng cực âm giảm còn cực dương tăng. Đề hay hỏi \"khối lượng cực Cu tăng\" hoặc \"khối lượng cực Zn giảm\"; luôn đổi sang mol theo tỉ lệ 1 : 1 rồi nhân đúng khối lượng mol của kim loại cần tính."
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
    "explanation": "Bước 1: Trong pin điện hóa, electron luôn di chuyển ở mạch ngoài từ cực âm (anode, nơi xảy ra sự oxi hóa) đến cực dương (cathode, nơi xảy ra sự khử). Dòng điện quy ước thì đi theo chiều ngược lại.\nBước 2: Áp dụng vào pin Zn–Cu. Ở cực Zn: Zn → Zn²⁺ + 2e, electron giải phóng ra được dây dẫn đưa sang Cu. Ở cực Cu: Cu²⁺ + 2e → Cu nhận electron. Vậy electron đi từ Zn sang Cu, còn dòng điện quy ước đi từ Cu sang Zn.\nBước 3: Loại trừ. Chiều từ Cu sang Zn là chiều dòng điện quy ước chứ không phải chiều electron. Electron không thể chạy trong dung dịch qua cầu muối; trong dung dịch và cầu muối chỉ có ion di chuyển (cation về cathode, anion về anode). Nói không có sự chuyển dời electron là sai vì pin tạo ra dòng điện chính nhờ electron chạy trong dây.\nMẹo ghi nhớ: electron đi từ nơi nhường (Zn, cực âm) sang nơi nhận (Cu, cực dương). Cả bài thi hay hỏi \"chiều dòng điện\" hoặc \"chiều electron\", cần đọc kỹ vì hai chiều ngược nhau."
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
    "explanation": "Bước 1: Trong pin Zn–Cu, thanh Zn là cực âm và bị tan ra (khối lượng giảm), thanh Cu là cực dương và có Cu bám thêm (khối lượng tăng). Phản ứng pin: Zn + Cu²⁺ → Zn²⁺ + Cu, tỉ lệ mol Zn tan : Cu bám = 1 : 1.\nBước 2: n(Cu bám vào) = 3,2/64 = 0,05 mol, suy ra n(Zn tan) = 0,05 mol. m(Zn tan) = 0,05 × 65 = 3,25 g.\nBước 3: Khối lượng thanh Zn sau phản ứng = 50 - 3,25 = 46,75 g, khớp với kết quả 46,75 g.\nKiểm tra: m(Zn) giảm nhẹ, còn nhiều hơn 43,5 g, và nhỏ hơn 50 g nên hợp lí; thanh Cu tăng 3,2 g trong khi Zn giảm 3,25 g, gần bằng nhau vì M(Zn) = 65 gần M(Cu) = 64.\nLỗi thường gặp: 53,25 g nếu nhầm Zn tăng khối lượng (cộng 3,25); 43,50 g ứng với Zn tan 6,5 g, tức 0,1 mol (nhân đôi); 56,50 g cũng nhầm do cộng 6,5 g.\nMẹo: ở mọi bài pin, cực âm giảm khối lượng, cực dương tăng. Trình tự chuẩn: m(bám) → n → n(tan) (tỉ lệ 1 : 1 khi cùng hóa trị II) → m(tan) → m(còn lại). Nếu hai kim loại khác hóa trị thì phải cân bằng electron trước."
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
    "explanation": "Bước 1: Phản ứng pin Zn + Cu²⁺ → Zn²⁺ + Cu: cứ 1 mol Zn tan thì 1 mol Cu²⁺ bị khử, nên n(Cu²⁺ phản ứng) = n(Zn tan). Dung dịch ở bán pin Cu có thể tích 0,5 L không đổi.\nBước 2: n(Cu²⁺ ban đầu) = 0,5 × 0,2 = 0,1 mol. n(Zn tan) = 3,25/65 = 0,05 mol, nên n(Cu²⁺ bị khử) = 0,05 mol. n(Cu²⁺ còn lại) = 0,1 - 0,05 = 0,05 mol.\nBước 3: Nồng độ [Cu²⁺] = 0,05/0,5 = 0,1 M, khớp với kết quả 0,1 M.\nKiểm tra: một nửa lượng Cu²⁺ ban đầu (0,1 mol) đã bị khử vì Zn tan 0,05 mol; nồng độ giảm từ 0,2 M xuống một nửa là 0,1 M, hợp lí.\nLỗi thường gặp: 0,05 M nếu chia 0,05 mol cho 1 L thay vì 0,5 L; 0,2 M nếu quên sự giảm nồng độ do phản ứng; 0,15 M nếu cộng thêm 0,05 mol thay vì trừ (ion Cu²⁺ bị khử nên giảm).\nMẹo: Cu²⁺ ở bán pin dương giảm, Zn²⁺ ở bán pin âm tăng; lúc đó thể tích coi không đổi thì Δ[Cu²⁺] = Δn/V. Chú ý đúng thể tích bán pin của ion được hỏi."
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
    "explanation": "Bước 1: E°pin = E°(cực dương) - E°(cực âm). Pin gồm hai kim loại: kim loại mạnh hơn (E° nhỏ) là cực âm, kim loại yếu hơn là cực dương. Tính từng pin rồi sắp xếp tăng dần.\nBước 2: Tính từng giá trị.\nZn–Cu: 0,34 - (-0,76) = 1,10 V.\nZn–Ag: 0,80 - (-0,76) = 1,56 V.\nMg–Cu: 0,34 - (-2,37) = 2,71 V.\nMg–Ag: 0,80 - (-2,37) = 3,17 V.\nBước 3: Sắp xếp tăng dần: 1,10 < 1,56 < 2,71 < 3,17, tức Zn–Cu < Zn–Ag < Mg–Cu < Mg–Ag, khớp với dãy này.\nKiểm tra nhanh: cực âm yếu hơn (Zn) thì E° nhỏ hơn cực âm mạnh (Mg), cực dương mạnh hơn (Ag) thì E° lớn hơn (Cu). Hiệu hai kim loại cách xa nhất trong dãy điện hóa (Mg và Ag) cho E°pin lớn nhất, đúng.\nLỗi thường gặp: các dãy còn lại đổi chỗ Zn–Ag và Mg–Cu hoặc Zn–Ag và Zn–Cu, do không tính ra số cụ thể mà ước lượng sai. Chênh lệch giữa Mg–Cu (2,71 V) và Zn–Ag (1,56 V) rất lớn nên không thể đảo.\nMẹo: dùng bảng E° và tính 4 số, tránh đoán. Thay Mg bằng Zn làm giảm 1,61 V; thay Cu bằng Ag làm tăng 0,46 V."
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
    "explanation": "Bước 1: Nhớ quy tắc điện phân dung dịch với điện cực trơ. Ở catode (cực âm) xảy ra sự khử: cation có tính oxi hóa mạnh hơn nước bị khử trước (Cu²⁺, Ag⁺, Fe³⁺...). Ở anode (cực dương) xảy ra sự oxi hóa: anion không chứa oxy như Cl⁻, Br⁻ bị oxi hóa trước nước; anion chứa oxy như SO4²⁻, NO3⁻ không bị oxi hóa nên nước bị oxi hóa thay.\nBước 2: Áp dụng cho CuSO4. Catode: Cu²⁺ + 2e → Cu. Anode: SO4²⁻ không bị oxi hóa, nước bị oxi hóa: 2H2O → O2 + 4H⁺ + 4e. Phương trình chung: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Vậy sản phẩm ở anode là khí O2.\nBước 3: Loại trừ. Kim loại Cu bám ở catode chứ không phải anode. H2 ở catode chỉ thoát ra khi Cu²⁺ đã hết và nước bắt đầu bị khử. SO2 không được tạo ra vì S(+6) trong SO4²⁻ không bị oxi hóa hay khử ở đây.\nMẹo ghi nhớ: muối của kim loại yếu với gốc acid có oxy (CuSO4, AgNO3) cho kim loại ở catode, khí O2 ở anode và acid trong dung dịch."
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
    "explanation": "Bước 1: Điện phân dung dịch NaCl bão hòa: Na⁺ là cation của kim loại mạnh (đứng trước Al) nên không bị khử trong nước, thay vào đó nước bị khử ở catode. Cl⁻ có nồng độ lớn nên bị oxi hóa ở anode trước nước. Màng ngăn xốp giữ cho Cl2 không tiếp xúc với NaOH.\nBước 2: Viết bán phản ứng. Catode: 2H2O + 2e → H2 + 2OH⁻. Anode: 2Cl⁻ → Cl2 + 2e. Cộng lại: 2NaCl + 2H2O → 2NaOH + H2 + Cl2 (đpdd, có màng ngăn). Sản phẩm là NaOH, H2 (catode) và Cl2 (anode).\nBước 3: Loại trừ. Na kim loại chỉ điều chế được từ NaCl nóng chảy, không thể từ dung dịch. NaClO và H2 là sản phẩm khi điện phân không có màng ngăn (Cl2 phản ứng với NaOH). NaOH và O2 sai vì Cl⁻ bị oxi hóa trước nước do nồng độ cao và quá thế O2 lớn.\nMẹo ghi nhớ: công nghiệp clo-kiềm. Có màng ngăn ra NaOH, H2, Cl2; không màng ngăn ra nước Javel. So sánh điện phân NaCl nóng chảy cho Na và Cl2."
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
    "explanation": "Bước 1: Khi điện phân dung dịch NaCl, tại catode sinh NaOH và H2 (2H2O + 2e → H2 + 2OH⁻), tại anode sinh Cl2 (2Cl⁻ → Cl2 + 2e). Nếu có màng ngăn thì hai sản phẩm bị tách riêng; nếu không có màng ngăn thì chúng trộn lẫn và phản ứng với nhau.\nBước 2: Phản ứng giữa Cl2 và NaOH ở nhiệt độ thường: Cl2 + 2NaOH → NaCl + NaClO + H2O. Gộp với điện phân: NaCl + H2O → NaClO + H2 (đpdd, không màng ngăn). Dung dịch thu được chứa NaClO và NaCl dư, gọi là nước Javel, dùng tẩy trắng, sát trùng.\nBước 3: Loại trừ. NaOH tinh khiết không thu được vì bị Cl2 tiêu thụ; muốn có NaOH phải dùng màng ngăn. HCl không tạo ra trong quá trình này (H2 và Cl2 ở hai điện cực khác nhau, chỉ phản ứng khi đốt). NaCl2 không tồn tại vì Na chỉ có hóa trị I.\nMẹo ghi nhớ: không màng ngăn → nước Javel (NaClO); có màng ngăn → NaOH + H2 + Cl2. Ở nhiệt độ cao (khoảng 70–80 °C) Cl2 + NaOH còn tạo NaClO3."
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
    "explanation": "Bước 1: Đề cho điện phân CuSO4 đến khi Cu²⁺ vừa hết, điện cực trơ. Phương trình: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Khí ở anode là O2 (anode thoát khí, catode chỉ có Cu bám vào). Có thể tính theo phương trình hoặc theo electron.\nBước 2: n(CuSO4) = 0,2 × 0,5 = 0,1 mol. Theo phương trình, 2 mol CuSO4 cho 1 mol O2 nên n(O2) = 0,1/2 = 0,05 mol.\nBước 3: V(O2) = 0,05 × 22,4 = 1,12 L (đktc), khớp với kết quả 1,12 L.\nKiểm tra bằng electron: Cu²⁺ + 2e → Cu nhận 0,1 × 2 = 0,2 mol e. Anode: 2H2O → O2 + 4H⁺ + 4e, mỗi mol O2 ứng với 4 mol e nên n(O2) = 0,2/4 = 0,05 mol, ra cùng kết quả.\nLỗi thường gặp: 2,24 L ứng với 0,1 mol O2 nếu quên chia 2 (coi n(O2) = n(CuSO4)); 0,56 L và 3,36 L do tính sai số mol electron hoặc nhầm khí thoát ra.\nMẹo: điện phân muối của kim loại yếu với gốc có oxy, cứ 1 mol Cu²⁺ ứng với 0,5 mol O2, tức 11,2 L khí O2 ở đktc."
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
    "explanation": "Bước 1: Điện phân dung dịch NaCl có màng ngăn: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. Dung dịch sau phản ứng có NaOH nên pH > 7. Giả thiết NaCl còn dư nên chỉ có NaOH sinh ra làm đổi pH. Dùng pH = 14 + lg[OH⁻].\nBước 2: n(H2) = 2,24/22,4 = 0,1 mol. Theo phương trình, 1 mol H2 ứng 2 mol NaOH nên n(NaOH) = 0,2 mol. Thể tích V = 0,5 L: [OH⁻] = 0,2/0,5 = 0,4 M.\nBước 3: pOH = -lg 0,4 = 0,4 (vì lg 4 ≈ 0,6 nên lg 0,4 = 0,6 - 1 = -0,4). pH = 14 - 0,4 = 13,6, khớp với kết quả 13,6.\nKiểm tra: dung dịch bazơ mạnh 0,4 M có pH khoảng 13,6, nằm giữa 13 (0,1 M) và 14 (1 M), hợp lí.\nLỗi thường gặp: 13,0 nếu lấy [OH⁻] = 0,1 M (n(OH⁻) = n(H2) rồi chia nhầm thể tích hoặc quên hệ số 2); 12,6 ứng với 0,04 M; 14,0 ứng với 1 M.\nMẹo: mỗi 1 mol H2 ở catode sinh 2 mol OH⁻ (cũng bằng 2 mol e). Nhớ lg 2 ≈ 0,3, lg 4 ≈ 0,6 để tính pH nhanh."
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
    "explanation": "Bước 1: Điện phân dung dịch AgNO3 điện cực trơ: catode Ag⁺ + e → Ag; anode 2H2O → O2 + 4H⁺ + 4e (NO3⁻ không bị oxi hóa). Phương trình: 4AgNO3 + 2H2O → 4Ag + O2 + 4HNO3. Ag⁺ vừa hết nên toàn bộ Ag⁺ biến thành Ag, tỉ lệ 1 : 1.\nBước 2: n(AgNO3) = 0,1 × 0,2 = 0,02 mol, nên n(Ag) = 0,02 mol.\nBước 3: m(Ag) = 0,02 × 108 = 2,16 g, khớp với kết quả 2,16 g.\nKiểm tra: Ag⁺ nhận 1e nên n(e) = 0,02 mol; lượng O2 sinh ra là 0,02/4 = 0,005 mol; dung dịch có 0,02 mol HNO3 nên [H⁺] = 0,02/0,1 = 0,2 M (pH ≈ 0,7), hợp lí với một dung dịch acid mạnh.\nLỗi thường gặp: 1,08 g ứng với 0,01 mol (chia đôi vô lí); 4,32 g ứng với 0,04 mol (nhân đôi); 21,6 g sai bậc 10 (quên đổi mL sang L).\nMẹo: Ag chỉ có một mức oxi hóa +1 nên n(Ag) = n(e) = n(Ag⁺). Đổi 100 mL = 0,1 L trước khi nhân với nồng độ."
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
    "explanation": "Bước 1: Ở catode xảy ra sự khử, chất nào có tính oxi hóa mạnh nhất (thế điện cực chuẩn lớn nhất) bị khử trước. Cation kim loại từ Al trở về trước (Li⁺, K⁺, Na⁺, Ca²⁺, Mg²⁺, Al³⁺) không bị khử trong dung dịch nước, nhường chỗ cho H2O. Cation kim loại sau Al thì bị khử trước nước.\nBước 2: Dung dịch có Cu²⁺, Na⁺, NO3⁻, Cl⁻, H2O. Cu²⁺ có E° = +0,34 V, lớn hơn rất nhiều so với nước bị khử (khoảng -0,83 V ở pH 7). Do đó Cu²⁺ nhận electron trước: Cu²⁺ + 2e → Cu. Chỉ khi Cu²⁺ hết, nước mới bị khử: 2H2O + 2e → H2 + 2OH⁻.\nBước 3: Loại trừ. Na⁺ không bị khử trong nước vì Na có tính khử quá mạnh (E° = -2,71 V). H2O chỉ bị khử sau Cu²⁺. Cl⁻ là anion, bị oxi hóa ở anode chứ không phải catode, nên không thể là chất bị khử.\nMẹo ghi nhớ: catode khử cation, anode oxi hóa anion; ở anode thứ tự Cl⁻ rồi H2O (SO4²⁻, NO3⁻ không bị oxi hóa)."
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
    "explanation": "Bước 1: Dùng bảo toàn electron: tổng electron nhường ở anode bằng tổng electron nhận ở catode. Anode: Cl⁻ bị oxi hóa trước (2Cl⁻ → Cl2 + 2e), hết Cl⁻ thì nước (2H2O → O2 + 4H⁺ + 4e). Catode: Cu²⁺ bị khử trước (Cu²⁺ + 2e → Cu), hết Cu²⁺ thì nước (2H2O + 2e → H2 + 2OH⁻).\nBước 2: Khí anode: 3,36/22,4 = 0,15 mol. Cl⁻ có 0,2 mol cho tối đa 0,1 mol Cl2 (0,2 mol e). Vì khí 0,15 mol > 0,1 mol nên Cl⁻ đã hết, phần khí còn lại là O2: 0,15 - 0,1 = 0,05 mol, nhường 0,05 × 4 = 0,2 mol e. Tổng e = 0,2 + 0,2 = 0,4 mol.\nBước 3: Catode: Cu²⁺ 0,1 mol nhận 0,2 mol e (tạo 0,1 mol Cu). Còn 0,4 - 0,2 = 0,2 mol e khử nước: n(H2) = 0,2/2 = 0,1 mol, V = 2,24 L, khớp với kết quả 2,24 L.\nKiểm tra: tổng e hai cực đều là 0,4 mol.\nLỗi thường gặp: 1,12 L nếu coi chỉ 0,1 mol e dư; 3,36 L hay 4,48 L nếu tính sai số mol electron.\nMẹo: ghi số mol e ở anode trước, rồi chia cho catode theo thứ tự ion bị khử."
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
    "explanation": "Bước 1: Điện phân CuSO4: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Khối lượng dung dịch giảm bằng khối lượng chất thoát ra khỏi dung dịch, gồm Cu (catode) và O2 (anode). Gọi x là số mol Cu điện phân, thì n(O2) = x/2.\nBước 2: Độ giảm khối lượng: 64x + 32 × (x/2) = 80x = 8, suy ra x = 0,1 mol. Ban đầu n(CuSO4) = 0,2 mol. Sau điện phân: CuSO4 dư 0,2 - 0,1 = 0,1 mol; H2SO4 tạo ra 0,1 mol (H⁺ = 0,2 mol).\nBước 3: Cho Fe dư vào dung dịch, Fe phản ứng với cả hai: Fe + Cu²⁺ → Fe²⁺ + Cu dùng 0,1 mol Fe; Fe + 2H⁺ → Fe²⁺ + H2 dùng 0,2/2 = 0,1 mol Fe. Tổng n(Fe) = 0,2 mol, m(Fe) = 0,2 × 56 = 11,2 g, khớp với kết quả 11,2 g.\nKiểm tra: tổng số mol Fe²⁺ cuối cùng là 0,2, đồng thời SO4²⁻ có 0,2 mol (CuSO4 + H2SO4) nên dung dịch cuối chỉ có FeSO4 0,2 mol, cân bằng điện tích đúng.\nLỗi thường gặp: 5,6 g nếu chỉ tính Fe phản ứng với Cu²⁺ hoặc chỉ với H⁺; 16,8 g và 8,4 g do tính sai số mol.\nMẹo: sau điện phân CuSO4 chưa hết, dung dịch chứa cả Cu²⁺ dư và H⁺; Fe dư phản ứng với cả hai."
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
    "explanation": "Bước 1: Điện phân CuSO4 đến Cu²⁺ vừa hết: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Dung dịch sau chứa H2SO4, một acid mạnh điện li hoàn toàn nên mỗi mol H2SO4 cho 2 mol H⁺ và pH = -lg[H⁺].\nBước 2: n(CuSO4) = 0,4 × 0,1 = 0,04 mol nên n(H2SO4) = 0,04 mol và n(H⁺) = 2 × 0,04 = 0,08 mol. Thể tích 0,4 L (không đổi): [H⁺] = 0,08/0,4 = 0,2 M.\nBước 3: pH = -lg 0,2 = -lg(2 × 10⁻¹) = 1 - lg 2 = 1 - 0,3 = 0,7, khớp với kết quả 0,7.\nKiểm tra bằng electron: Cu²⁺ nhận 0,08 mol e; ở anode 0,08 mol e tạo 0,08 mol H⁺ (4H⁺ ứng 4e), đúng với n(H⁺) = 0,08 mol.\nLỗi thường gặp: 1,0 khi lấy [H⁺] = 0,1 M (quên H2SO4 cho 2 H⁺); 1,3 ứng với 0,05 M; 2,0 ứng với 0,01 M (chia sai thể tích).\nMẹo: sinh H⁺ ở anode: số mol H⁺ = số mol e trao đổi. Với CuSO4 hết, n(H⁺) = 2n(CuSO4). Thuộc lg 2 ≈ 0,3 để tính nhanh."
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
    "explanation": "Bước 1: Nhắc lại phương pháp điều chế kim loại theo độ hoạt động. Kim loại mạnh (K, Na, Ca, Ba, Mg, Al) có tính khử rất mạnh, ion của chúng khó bị khử, chỉ điều chế bằng điện phân nóng chảy hợp chất. Kim loại trung bình (Zn, Fe, Sn, Pb) dùng nhiệt luyện. Kim loại yếu (Cu, Ag, Au) dùng thủy luyện hoặc điện phân dung dịch.\nBước 2: Áp dụng cho Na: điện phân nóng chảy NaCl: 2NaCl → 2Na + Cl2 (catode: Na⁺ + e → Na; anode: 2Cl⁻ → Cl2 + 2e). Trong công nghiệp thường thêm CaCl2 để hạ nhiệt độ nóng chảy.\nBước 3: Loại trừ. Điện phân dung dịch NaCl cho NaOH, H2, Cl2 vì nước bị khử thay Na⁺. CO không khử được Na2O vì Na mạnh hơn C và CO. Al cũng không khử được NaCl vì Al kém hoạt động hơn Na.\nMẹo ghi nhớ: \"Na, K, Ca, Mg, Al\" điều chế bằng điện phân nóng chảy; đề thi luôn có câu hỏi so sánh điện phân nóng chảy và điện phân dung dịch."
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
    "explanation": "Bước 1: Al2O3 nóng chảy ở khoảng 2050 °C, nhiệt độ rất cao nên nếu điện phân Al2O3 nguyên chất thì tốn năng lượng và khó thiết kế thiết bị. Chất điện li Al2O3 nóng chảy cũng dẫn điện kém.\nBước 2: Người ta hòa tan Al2O3 trong cryolite Na3AlF6 nóng chảy. Cryolite có ba tác dụng: hạ nhiệt độ nóng chảy của hỗn hợp xuống khoảng 900–1000 °C để tiết kiệm năng lượng; tăng độ dẫn điện của chất điện li; tạo lớp chất lỏng có khối lượng riêng nhỏ hơn nhôm nổi lên trên bề mặt, bảo vệ nhôm nóng chảy khỏi bị oxi hóa bởi oxygen trong không khí.\nBước 3: Loại trừ. Cryolite không làm tăng nhiệt độ nóng chảy mà làm giảm. Cryolite không phải xúc tác của phản ứng ở catode (Al³⁺ + 3e → Al) và không đóng vai trò chất khử; chất khử thực chất là dòng điện (electron ở catode).\nMẹo ghi nhớ: cryolite = chất trợ nóng chảy. Nhớ đủ ba ý trong đề thi: hạ nhiệt độ nóng chảy, tăng độ dẫn điện, ngăn nhôm bị oxi hóa."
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
    "explanation": "Bước 1: Điện phân nóng chảy NaCl: 2NaCl → 2Na + Cl2. Catode thu Na (Na⁺ + e → Na), anode thu Cl2 (2Cl⁻ → Cl2 + 2e). Tỉ lệ n(Na) = n(NaCl), vì mỗi ion Na⁺ cho 1 nguyên tử Na.\nBước 2: n(NaCl) = 11,7/58,5 = 0,2 mol (M = 23 + 35,5 = 58,5). Do điện phân hoàn toàn nên n(Na) = 0,2 mol.\nBước 3: m(Na) = 0,2 × 23 = 4,6 g, khớp với kết quả 4,6 g. Đồng thời anode thu 0,1 mol Cl2 (2,24 L ở đktc).\nKiểm tra bằng bảo toàn khối lượng: m(Cl2) = 0,1 × 71 = 7,1 g; 4,6 + 7,1 = 11,7 g, bằng khối lượng NaCl ban đầu.\nLỗi thường gặp: 2,3 g ứng với 0,1 mol (nhầm theo hệ số của Cl2); 9,2 g là nhân đôi; 11,7 g là khối lượng NaCl ban đầu chứ không phải khối lượng Na.\nMẹo: dùng bảo toàn khối lượng cho điện phân nóng chảy: m(muối) = m(kim loại) + m(khí). Với muối clorua kim loại hóa trị I: n(kim loại) = n(muối) = 2n(Cl2)."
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
    "explanation": "Bước 1: Sản xuất nhôm: 2Al2O3 → 4Al + 3O2 (đpnc, cryolite). Chú ý mỗi phân tử Al2O3 chỉ chứa 2 nguyên tử Al. Hiệu suất chỉ nhân một lần vào lượng nhôm lí thuyết.\nBước 2: n(Al2O3) = 102/102 = 1 kmol (M = 2 × 27 + 3 × 16 = 102). Theo phương trình, 2 kmol Al2O3 cho 4 kmol Al, nên n(Al) = 2 × n(Al2O3) = 2 kmol, m lí thuyết = 2 × 27 = 54 kg.\nBước 3: Với hiệu suất 90%: m(Al) = 54 × 0,9 = 48,6 kg, khớp với kết quả 48,6 kg.\nKiểm tra: Al chiếm 54/102 ≈ 52,9% khối lượng Al2O3, nên với 102 kg Al2O3 thì Al lí thuyết khoảng 54 kg và thực tế nhỏ hơn.\nLỗi thường gặp: 54 kg nếu quên hiệu suất; 97,2 kg và 108 kg do coi mỗi Al2O3 cho 4 nguyên tử Al (4 kmol = 108 kg, nhân 0,9 được 97,2 kg).\nMẹo: bài tập nhôm luôn nhớ n(Al) = 2n(Al2O3); đổi 102 kg = 1 kmol cho tiện tính. Hiệu suất với sản phẩm thì nhân, với chất tham gia thì chia."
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
    "explanation": "Bước 1: Điện phân nóng chảy muối chloride của kim loại hóa trị II: MCl2 → M + Cl2. Định luật bảo toàn khối lượng: m(MCl2) = m(M) + m(Cl2), và n(M) = n(Cl2) = n(MCl2).\nBước 2: m(Cl2) = 9,5 - 2,4 = 7,1 g, nên n(Cl2) = 7,1/71 = 0,1 mol. Suy ra n(M) = 0,1 mol.\nBước 3: Khối lượng mol M = 2,4/0,1 = 24 g/mol, đây là Mg. Kiểm tra bằng muối: M(MgCl2) = 24 + 71 = 95, nên 9,5 g ứng với 0,1 mol, đúng.\nLoại trừ: Ca (40), Ba (137), Be (9) đều không có M = 24. Nếu là Ca thì muối CaCl2 (M = 111) cho 9,5 g tương ứng 0,0856 mol, không khớp.\nLỗi thường gặp: lấy M = 9,5/0,1 = 95 rồi nhầm với muối; hoặc quên rằng Cl2 có M = 71 chứ không phải 35,5 (dẫn tới n(Cl2) = 0,2).\nMẹo: bài xác định kim loại: M(kim loại) = m(kim loại)/n; M(muối) = M + 71 với MCl2. Hỏi nhanh: 9,5/0,1 = 95 = 24 + 71."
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
    "explanation": "Bước 1: Cách điều chế kim loại phụ thuộc vị trí trong dãy điện hóa. Kim loại hoạt động mạnh (K, Na, Ca, Ba, Mg, Al) có ion rất khó bị khử nên chỉ điều chế bằng điện phân nóng chảy muối, hydroxide hoặc oxide của chúng.\nBước 2: Xét từng dãy. Na (điện phân nóng chảy NaCl), Ca (điện phân nóng chảy CaCl2), Al (điện phân nóng chảy Al2O3 trong cryolite): cả ba đều dùng điện phân nóng chảy, thỏa mãn.\nBước 3: Loại trừ. Fe, Zn điều chế bằng nhiệt luyện (khử oxide bằng CO, C, H2), Cu bằng thủy luyện hoặc điện phân dung dịch nên dãy Fe, Zn, Cu không thỏa. Cu, Ag, Au điều chế bằng thủy luyện hoặc điện phân dung dịch (Au, Ag còn có thể có ở dạng tự do trong tự nhiên). Dãy Zn, Al, Fe có Zn và Fe thuộc nhóm nhiệt luyện nên không thỏa mãn yêu cầu \"đều\" điện phân nóng chảy.\nMẹo ghi nhớ: \"Điện phân nóng chảy: K, Na, Ca, Ba, Mg, Al\"; \"nhiệt luyện: Zn, Fe, Sn, Pb, Cu\"; \"thủy luyện: Cu, Ag, Au\". Trong ba phương pháp, điện phân là cách điều chế được hầu hết các kim loại."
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
    "explanation": "Bước 1: Điện phân Al2O3: 2Al2O3 → 4Al + 3O2. Khí O2 sinh ra ở anode than chì bị đốt: C + O2 → CO2, nên carbon bị tiêu hao. Do đó n(C) = n(O2) khi toàn bộ O2 tạo CO2.\nBước 2: n(Al) = 54/27 = 2 kmol. Theo phương trình, 4 mol Al ứng 3 mol O2, nên n(O2) = (3/4) × 2 = 1,5 kmol.\nBước 3: n(C) = n(O2) = 1,5 kmol, m(C) = 1,5 × 12 = 18 kg, khớp với kết quả 18 kg.\nKiểm tra bằng electron: Al³⁺ + 3e → Al nhận 2 × 3 = 6 kmol e; mỗi O2 nhường 4e nên n(O2) = 6/4 = 1,5 kmol, đúng.\nLỗi thường gặp: 12 kg ứng với 1 kmol; 24 kg ứng với 2 kmol (coi mỗi Al tạo 1 O2); 36 kg ứng với 3 kmol (nhầm hệ số, coi mỗi mol Al tạo 1,5 mol O2).\nMẹo: tỉ lệ 4Al : 3O2 nên n(O2) = 0,75n(Al). Nếu O2 phản ứng cả với C tạo CO thì n(C) = 2n(O2), đề cần nói rõ khí tạo ra là CO2 hay CO."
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
    "explanation": "Bước 1: Điện phân nóng chảy hỗn hợp muối chloride: mỗi muối bị điện phân riêng, tạo kim loại ở catode và Cl2 ở anode. NaCl → Na + 1/2 Cl2 (n(Na) = n(NaCl)); MgCl2 → Mg + Cl2 (n(Mg) = n(MgCl2)).\nBước 2: n(Na) = 0,1 mol nên m(Na) = 0,1 × 23 = 2,3 g. n(Mg) = 0,1 mol nên m(Mg) = 0,1 × 24 = 2,4 g.\nBước 3: Tổng khối lượng kim loại = 2,3 + 2,4 = 4,7 g, khớp với kết quả 4,7 g. Khí Cl2 ở anode: 0,05 + 0,1 = 0,15 mol.\nKiểm tra bằng bảo toàn khối lượng: m(muối) = 0,1 × 58,5 + 0,1 × 95 = 5,85 + 9,5 = 15,35 g; m(Cl2) = 0,15 × 71 = 10,65 g; 15,35 - 10,65 = 4,7 g, đúng.\nLỗi thường gặp: 2,4 g nếu chỉ tính Mg; 7,1 g là khối lượng 0,1 mol Cl2 (nhầm sản phẩm); 9,4 g nếu nhân đôi số mol.\nMẹo: ở mỗi cực, số mol e nhường bằng số mol e nhận. Với muối clorua, n(kim loại) luôn bằng n(muối); chỉ cần lấy đúng khối lượng mol của từng kim loại."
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
    "explanation": "Bước 1: Phương trình: 4NaOH → 4Na + O2 + 2H2O (điện phân nóng chảy). Hiệu suất 75% tức chỉ 75% lượng NaOH bị điện phân. Chỉ O2 là khí ở anode (H2O ở trạng thái hơi không tính vào khí O2).\nBước 2: n(NaOH) = 80/40 = 2 mol. n(NaOH phản ứng) = 2 × 0,75 = 1,5 mol. Theo phương trình, 4 mol NaOH cho 1 mol O2 nên n(O2) = 1,5/4 = 0,375 mol.\nBước 3: V(O2) = 0,375 × 22,4 = 8,4 L (đktc), khớp với kết quả 8,4 L.\nKiểm tra bằng electron: Na⁺ + e → Na nhận 1,5 mol e; mỗi O2 nhường 4e nên n(O2) = 1,5/4 = 0,375 mol, đúng.\nLỗi thường gặp: 11,2 L ứng với 0,5 mol O2 nếu H = 100% (2/4 = 0,5); 5,6 L ứng với 1 mol NaOH (1/4 = 0,25 mol); 16,8 L do nhầm hệ số (1,5 mol NaOH cho 0,75 mol O2).\nMẹo: nhớ 4NaOH : 1O2 (4 electron cho 1 O2). Hiệu suất tính theo chất tham gia nên nhân vào số mol NaOH trước khi dùng tỉ lệ."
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
    "explanation": "Bước 1: Dạng bài quặng và hiệu suất: tính khối lượng Al2O3 lí thuyết từ Al, rồi chia cho hiệu suất để ra lượng Al2O3 thực cần dùng, rồi chia cho hàm lượng Al2O3 trong quặng. Phương trình: 2Al2O3 → 4Al, n(Al2O3) = n(Al)/2. Dùng đơn vị tấn và triệu mol (Mmol) cho đỡ nhầm.\nBước 2: n(Al) = 5,4/27 = 0,2 Mmol. n(Al2O3) lí thuyết = 0,1 Mmol, m = 0,1 × 102 = 10,2 tấn.\nBước 3: Hiệu suất 90% nên m(Al2O3) cần dùng = 10,2/0,9 = 11,33 tấn. Quặng chứa 51% Al2O3 nên m(quặng) = 11,33/0,51 ≈ 22,22 tấn, khớp với kết quả 22,22 tấn.\nKiểm tra: 22,22 × 0,51 = 11,33 tấn Al2O3; × 0,9 = 10,2 tấn lí thuyết, đúng quy trình ngược.\nLỗi thường gặp: 20,0 tấn nếu bỏ qua hiệu suất (10,2/0,51); 11,33 tấn nếu bỏ qua hàm lượng quặng; 10,2 tấn nếu chỉ tính Al2O3 lí thuyết.\nMẹo: khối lượng đầu vào thực tế luôn lớn hơn lí thuyết, nên phải chia cho H% và hàm lượng %; nếu thấy nhân sẽ ra số nhỏ hơn là sai."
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
    "explanation": "Bước 1: Định luật Faraday liên hệ khối lượng chất thoát ra ở điện cực với điện lượng đã chạy qua. Điện lượng Q = I·t (đơn vị C, với I tính bằng A, t tính bằng giây).\nBước 2: Số mol electron trao đổi n(e) = Q/F = I·t/F. Mỗi nguyên tử chất thoát ra nhận hoặc nhường n electron, nên số mol chất n(chất) = n(e)/n = I·t/(n·F). Khối lượng m = A × n(chất) = A·I·t/(n·F).\nBước 3: Kiểm tra bằng thứ nguyên: khối lượng tỉ lệ thuận với A, I và t (dòng điện lớn hơn, thời gian dài hơn thì nhiều chất hơn) và tỉ lệ nghịch với n và F (mỗi nguyên tử cần nhiều electron hơn thì ít chất hơn). Các dạng còn lại có A, I hoặc t ở sai vị trí nên không thỏa mãn.\nVí dụ thử nhanh: Cu (A = 64, n = 2), I = 9,65 A, t = 1000 s cho m = 64 × 9650/(2 × 96500) = 3,2 g.\nMẹo ghi nhớ: m = A·I·t/(n·F), hay chia hai bước n(e) = It/96500 rồi chia cho hóa trị n; công thức dùng cho từng điện cực riêng."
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
    "explanation": "Bước 1: Điện phân CuSO4 điện cực trơ: catode Cu²⁺ + 2e → Cu. Dùng định luật Faraday: Q = I·t, n(e) = Q/F, n(Cu) = n(e)/2. Chú ý I tính theo ampe, t theo giây.\nBước 2: Q = 9,65 × 1000 = 9 650 C. n(e) = 9 650/96 500 = 0,1 mol. n(Cu) = 0,1/2 = 0,05 mol.\nBước 3: m(Cu) = 0,05 × 64 = 3,2 g, khớp với kết quả 3,2 g.\nKiểm tra bằng công thức Faraday: m = A·I·t/(n·F) = 64 × 9,65 × 1000/(2 × 96 500) = 617 600/193 000 = 3,2 g.\nLỗi thường gặp: 6,4 g nếu coi 1e tạo 1 Cu (quên hệ số 2, n(Cu) = 0,1 mol); 1,6 g và 0,32 g do chia nhầm hoặc sai bậc 10.\nMẹo: con số 9,65 × 1000 = 9650 chính là F/10 nên n(e) = 0,1 mol; dữ kiện đề thường được chọn để Q là bội của 9650 hoặc 96500. Với kim loại hóa trị II, m = 32 × n(e)."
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
    "explanation": "Bước 1: Bài này chỉ cần số mol electron trao đổi, đây là bước đầu tiên trong mọi bài toán điện phân. Công thức: Q = I·t (C) và n(e) = Q/F với F = 96 500 C/mol.\nBước 2: Q = I·t = 5 × 1930 = 9 650 C.\nBước 3: n(e) = 9 650/96 500 = 0,1 mol, khớp với kết quả 0,1 mol.\nKiểm tra: 96 500 C ứng với 1 mol e, mà Q = 9 650 C chỉ bằng 1/10 của F nên n(e) = 1/10 = 0,1 mol. Ví dụ ứng dụng: 0,1 mol e tạo 0,05 mol Cu (3,2 g) hoặc 0,1 mol Ag (10,8 g) hoặc 0,0333 mol Al (0,9 g).\nLỗi thường gặp: 0,2 mol nếu nhân đôi do nhầm với hóa trị (số mol e không phụ thuộc loại chất); 0,05 mol nếu chia đôi; 1,0 mol nếu sai bậc 10 (96 500 chia nhầm 9 650).\nMẹo: ghi nhớ 5 × 1930 = 9650 (số hay gặp); nếu t = 1930 s hay 3860 s thì I = 5 A cho n(e) = 0,1 hoặc 0,2 mol. Số mol e tính từ I·t/F rồi mới áp dụng bán phản ứng."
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
    "explanation": "Bước 1: Điện phân nóng chảy Al2O3 tạo nhôm ở catode: Al³⁺ + 3e → Al. Dùng định luật Faraday: n(e) = 3n(Al); Q = n(e) × F; t = Q/I.\nBước 2: n(Al) = 5,4/27 = 0,2 mol. n(e) = 3 × 0,2 = 0,6 mol. Q = 0,6 × 96 500 = 57 900 C.\nBước 3: Thời gian t = Q/I = 57 900/10 = 5 790 s (khoảng 96,5 phút), khớp với kết quả 5 790 s.\nKiểm tra bằng công thức m = A·I·t/(n·F): t = m·n·F/(A·I) = 5,4 × 3 × 96 500/(27 × 10) = 1 563 300/270 = 5 790 s, đúng.\nLỗi thường gặp: 1 930 s ứng với 0,2 mol e nếu quên hệ số 3; 3 860 s ứng với 0,4 mol e nếu coi Al hóa trị 2; 17 370 s nếu nhân thêm 3 lần nữa.\nMẹo: Al³⁺ nhận 3e nên cứ 1 mol Al cần 3 × 96 500 C; rút gọn 5,4 g Al với 10 A cho t = 5 790 s. Hóa trị của Al luôn là 3, không bị nhầm với Mg (2) hay Na (1)."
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
    "explanation": "Bước 1: Điện phân dung dịch NaCl có màng ngăn: anode 2Cl⁻ → Cl2 + 2e, catode 2H2O + 2e → H2 + 2OH⁻. Dùng n(e) = I·t/F, mỗi mol Cl2 ứng với 2 mol e.\nBước 2: n(e) = 5 × 1930/96 500 = 9 650/96 500 = 0,1 mol. n(Cl2) = n(e)/2 = 0,05 mol.\nBước 3: V(Cl2) = 0,05 × 22,4 = 1,12 L (đktc), khớp với kết quả 1,12 L. Catode cũng thu 0,05 mol H2 (1,12 L).\nKiểm tra: tổng khí hai cực là 0,1 mol, bằng n(e), một mối liên hệ hay dùng cho điện phân NaCl còn dư và có màng ngăn.\nLỗi thường gặp: 2,24 L ứng với 0,1 mol Cl2 nếu quên chia 2 (coi 1e tạo 1 Cl2); 0,56 L ứng với 0,025 mol (chia 2 hai lần); 0,224 L sai bậc 10.\nMẹo: Cl⁻ nhường 1e mỗi ion nên n(Cl2) = n(e)/2; bài đề cho NaCl còn dư nên Cl⁻ chưa hết. Khi điện phân lâu, Cl⁻ hết thì anode bắt đầu thoát O2 thay cho Cl2."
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
    "explanation": "Bước 1: Hiệu suất điện phân H = m(thực tế)/m(lí thuyết) × 100%. Khối lượng lí thuyết tính từ định luật Faraday: n(e) = I·t/F; Cu²⁺ + 2e → Cu nên n(Cu) = n(e)/2.\nBước 2: Q = 19,3 × 1000 = 19 300 C nên n(e) = 19 300/96 500 = 0,2 mol. n(Cu lí thuyết) = 0,2/2 = 0,1 mol, m(Cu lí thuyết) = 0,1 × 64 = 6,4 g.\nBước 3: Khối lượng thực tế 4,8 g (0,075 mol) nên H = 4,8/6,4 × 100% = 75%, khớp với kết quả 75%.\nKiểm tra: 6,4 × 0,75 = 4,8 g, đúng.\nLỗi thường gặp: các giá trị 80%, 90% không ứng với số liệu của đề (80% ứng với 5,12 g, 90% ứng với 5,76 g); 66,7% ứng với m thực tế khoảng 4,27 g, không khớp 4,8 g.\nMẹo: nhớ I·t/F tính ra tối đa n(e); hiệu suất là tỉ số giữa lượng chất thực nhận và lượng chất theo Faraday. Với Cu hóa trị II thì m(lí thuyết) = 32 × n(e) = 32 × 0,2 = 6,4 g."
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
    "explanation": "Bước 1: Hai bình điện phân mắc nối tiếp nên cùng cường độ I và cùng thời gian t, tức là điện lượng Q và số mol electron chạy qua mỗi bình là như nhau. Do đó tính n(e) từ bình đã biết, rồi suy ra bình còn lại.\nBước 2: Bình 1: Cu²⁺ + 2e → Cu; n(Cu) = 3,2/64 = 0,05 mol nên n(e) = 2 × 0,05 = 0,1 mol. Bình 2: Ag⁺ + e → Ag nên n(Ag) = n(e) = 0,1 mol.\nBước 3: m(Ag) = 0,1 × 108 = 10,8 g, khớp với kết quả 10,8 g.\nKiểm tra: tỉ lệ khối lượng theo đương lượng: Cu 3,2/32 = 0,1 và Ag 10,8/108 = 0,1 (đương lượng gam bằng nhau cho cùng điện lượng), đúng.\nLỗi thường gặp: 5,4 g ứng với 0,05 mol Ag (quên rằng Ag chỉ nhận 1e nên cần gấp đôi số mol Cu); 21,6 g ứng với 0,2 mol; 3,2 g là khối lượng Cu chứ không phải Ag.\nMẹo: nối tiếp thì n(e) bằng nhau; mắc song song thì cường độ chia theo nhánh. Công thức nhanh: m1/(A1/n1) = m2/(A2/n2)."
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
    "explanation": "Bước 1: Mạ đồng: Cu²⁺ + 2e → Cu ở catode (là vật cần mạ). Khối lượng đồng cần mạ tính từ thể tích và khối lượng riêng: m = V × d. Sau đó dùng Faraday: n(e) = 2n(Cu), Q = n(e) × F, t = Q/I.\nBước 2: m(Cu) = 1 × 8,96 = 8,96 g nên n(Cu) = 8,96/64 = 0,14 mol. n(e) = 2 × 0,14 = 0,28 mol. Q = 0,28 × 96 500 = 27 020 C.\nBước 3: t = Q/I = 27 020/2,8 = 9 650 s, khớp với kết quả 9 650 s.\nKiểm tra bằng công thức: t = m·n·F/(A·I) = 8,96 × 2 × 96 500/(64 × 2,8) = 1 729 280/179,2 = 9 650 s, đúng.\nLỗi thường gặp: 4 825 s ứng với 0,14 mol e nếu quên hệ số 2; 19 300 s là nhân đôi nữa; 3 860 s ứng với kết quả tính sai số mol electron hoặc chia nhầm cường độ.\nMẹo: đổi thể tích sang khối lượng qua khối lượng riêng, nhớ cm³ nhân g/cm³ ra gam. Cu hóa trị II nên cần 2 × 96 500 C cho mỗi 64 g Cu, tức khoảng 3 014 C cho mỗi gam."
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
    "explanation": "Bước 1: Khối lượng dung dịch giảm bằng khối lượng chất thoát ra khỏi dung dịch (kim loại bám ở catode và khí bay đi). Với CuSO4 điện cực trơ: catode có Cu, anode có O2. Phải kiểm tra Cu²⁺ còn dư hay đã hết để biết ở catode có thoát H2 hay không.\nBước 2: n(e) = I·t/F = 9,65 × 2000/96 500 = 0,2 mol. n(CuSO4) = 0,15 mol, cần 0,3 mol e để điện phân hết, mà chỉ có 0,2 mol e nên Cu²⁺ còn dư. Catode: n(Cu) = 0,2/2 = 0,1 mol (6,4 g). Anode: 2H2O → O2 + 4H⁺ + 4e nên n(O2) = 0,2/4 = 0,05 mol (1,6 g).\nBước 3: Độ giảm khối lượng = 6,4 + 1,6 = 8,0 g, khớp với kết quả 8,0 g.\nKiểm tra: 80 g (CuO) ứng cho mỗi mol Cu và 1/2 mol O2; 0,1 mol Cu → 0,1 × 80 = 8,0 g, đúng.\nLỗi thường gặp: 6,4 g nếu bỏ O2; 9,6 g nếu cộng nhầm 0,1 mol O2 (3,2 g); 16,0 g nếu nhân đôi.\nMẹo: giảm khối lượng khi điện phân CuSO4 chưa hết = m(CuO) tương đương = 80 × n(Cu)."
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
    "explanation": "Bước 1: Tính n(e) = I·t/F, rồi theo dõi ion bị điện phân ở mỗi cực theo thứ tự ưu tiên. Anode: Cl⁻ trước (2Cl⁻ → Cl2 + 2e), hết Cl⁻ thì H2O (2H2O → O2 + 4H⁺ + 4e). Catode: Cu²⁺ trước (Cu²⁺ + 2e → Cu), hết Cu²⁺ thì H2O (2H2O + 2e → H2 + 2OH⁻).\nBước 2: n(e) = 9,65 × 3000/96 500 = 0,3 mol. Anode: 0,1 mol Cl⁻ cho 0,05 mol Cl2 và nhường 0,1 mol e; còn 0,2 mol e oxi hóa nước: n(O2) = 0,2/4 = 0,05 mol. Catode: Cu²⁺ 0,1 mol nhận 0,2 mol e; còn 0,1 mol e khử nước: n(H2) = 0,1/2 = 0,05 mol.\nBước 3: Tổng khí = 0,05 + 0,05 + 0,05 = 0,15 mol, V = 0,15 × 22,4 = 3,36 L, khớp với kết quả 3,36 L.\nKiểm tra: e nhường ở anode (0,1 + 0,2 = 0,3 mol) bằng e nhận ở catode (0,2 + 0,1 = 0,3 mol), đúng.\nLỗi thường gặp: 2,24 L nếu bỏ sót một khí (ví dụ chỉ tính 2 trong 3 khí); 4,48 L nếu tính thừa một khí; 1,68 L nếu nhầm số mol electron.\nMẹo: lập bảng 2 cột theo thứ tự ion ở mỗi cực và luôn kiểm tra tổng electron hai bên."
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
    "explanation": "Bước 1: Ăn mòn điện hóa là sự phá hủy kim loại do kim loại bị oxi hóa trong một pin điện hóa tự hình thành, kèm theo dòng electron chạy từ cực âm sang cực dương. Vì vậy phải có đủ các thành phần của một pin: hai điện cực, dây nối (hoặc tiếp xúc trực tiếp) và dung dịch điện li.\nBước 2: Ba điều kiện bắt buộc cùng lúc. (1) Có các cặp điện cực khác bản chất: hai kim loại khác nhau, hoặc kim loại với phi kim như C trong gang, thép. (2) Các điện cực tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn. (3) Cùng tiếp xúc với dung dịch chất điện li (nước mưa, nước biển, không khí ẩm có hòa tan CO2). Nội dung đúng phải nêu đủ cả ba ý.\nBước 3: Loại trừ. Kim loại tinh khiết trong không khí khô chỉ có một điện cực và không có chất điện li. Kim loại với Cl2 khô ở nhiệt độ cao là ăn mòn hóa học (không có dung dịch điện li). Hai kim loại giống nhau không tạo chênh lệch thế điện cực, nước cất lại hầu như không dẫn điện, nên cũng không có ăn mòn điện hóa.\nMẹo ghi nhớ: thiếu bất kì một trong ba điều kiện thì không có ăn mòn điện hóa; thiếu điện li hoặc chỉ có một điện cực thì chỉ có thể xảy ra ăn mòn hóa học."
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
    "explanation": "Bước 1: Gang là hợp kim Fe–C. Khi tiếp xúc với không khí ẩm (lớp nước có hòa tan CO2, O2) thì hình thành vô số pin nhỏ Fe–C. Trong cặp tiếp xúc, kim loại hoạt động hơn (Fe) là cực âm (anode, bị oxi hóa), còn carbon (hoặc Fe3C) là cực dương (cathode).\nBước 2: Áp dụng. Cực âm (anode): Fe → Fe²⁺ + 2e (Fe bị ăn mòn, tan dần). Cực dương (cathode) là nơi chất oxi hóa nhận electron: trong môi trường trung tính hoặc kiềm yếu O2 + 2H2O + 4e → 4OH⁻; trong môi trường acid 2H⁺ + 2e → H2. Sau đó Fe²⁺ + 2OH⁻ → Fe(OH)2, tiếp tục bị oxi hóa thành Fe(OH)3 và tạo gỉ Fe2O3·nH2O.\nBước 3: Loại trừ. C là phi kim có tính khử rất yếu so với Fe nên không bị oxi hóa ở đây (nhường 4e thành C⁴⁺ là vô lí). Fe²⁺ + 2e → Fe là quá trình khử ở cực dương, mà Fe không phải là cực dương. Cực âm là nơi oxi hóa, nên chỉ có quá trình Fe → Fe²⁺ + 2e thỏa mãn.\nMẹo ghi nhớ: ăn mòn điện hóa, kim loại mạnh bị oxi hóa ở anode còn cathode chỉ là nơi \"nhận electron\" (O2, H⁺ hoặc ion kim loại yếu)."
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
    "explanation": "Bước 1: Khi hai kim loại tiếp xúc nhau trong dung dịch chất điện li (ở đây là HCl loãng) thì tạo thành pin điện hóa. Kim loại có thế điện cực chuẩn thấp hơn (tính khử mạnh hơn) là cực âm và bị ăn mòn; kim loại có thế cao hơn là cực dương và được bảo vệ.\nBước 2: Ghi thế điện cực: E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Zn²⁺/Zn) = -0,76 V; E°(Mg²⁺/Mg) = -2,37 V; E°(Al³⁺/Al) = -1,66 V. Chỉ cặp Fe–Cu có E°(Fe) < E°(Cu) nên Fe là cực âm: Fe → Fe²⁺ + 2e, khí H2 thoát ra ở Cu (2H⁺ + 2e → H2).\nBước 3: Loại trừ. Trong Fe–Zn, Fe–Mg và Fe–Al thì Zn, Mg, Al đều có thế thấp hơn Fe nên chúng là cực âm bị ăn mòn, còn Fe là cực dương được bảo vệ. Fe vẫn có H2 thoát ra ở bề mặt Fe nhưng Fe không tan.\nMẹo ghi nhớ: hai kim loại tiếp xúc, \"kẻ mạnh bị ăn mòn\". So sánh vị trí trong dãy điện hóa: kim loại đứng trước là cực âm. Fe bị ăn mòn khi tiếp xúc với kim loại đứng sau nó (Sn, Pb, Cu, Ag) hoặc với C."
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
    "explanation": "Bước 1: Phương pháp bảo vệ điện hóa: nối kim loại cần bảo vệ (thép, thành phần chính Fe) với một kim loại hoạt động hơn để tạo pin điện hóa trong đó kim loại hoạt động hơn là cực âm (bị ăn mòn thay, gọi là anode hi sinh) còn thép là cực dương nên không bị ăn mòn.\nBước 2: So sánh thế điện cực: E°(Zn²⁺/Zn) = -0,76 V < E°(Fe²⁺/Fe) = -0,44 V nên Zn hoạt động hơn Fe. Gắn các khối Zn vào vỏ tàu: nước biển là chất điện li, Zn là cực âm bị ăn mòn: Zn → Zn²⁺ + 2e; electron sang thép làm Fe trở thành cực dương, không bị oxi hóa (cực dương của pin ăn mòn là nơi O2 hoặc H⁺ nhận electron). Khi Zn bị mòn hết thì thay khối mới.\nBước 3: Loại trừ. Cu (+0,34 V), Sn (-0,14 V) và Ag (+0,80 V) đều kém hoạt động hơn Fe, nên nếu gắn vào thì Fe lại là cực âm và bị ăn mòn nhanh hơn. Do đó chỉ có Zn phù hợp (Mg, Al cũng được nhưng không có trong các lựa chọn).\nMẹo ghi nhớ: \"bảo vệ điện hóa = hi sinh kim loại mạnh (Zn, Mg)\". Tương tự là nối ống thép chôn dưới đất với Mg hoặc Zn."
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
    "explanation": "Bước 1: Khi lớp mạ bị xây xát sâu đến lớp sắt, vết xước tiếp xúc với không khí ẩm (chất điện li), hình thành pin ăn mòn giữa Fe và kim loại mạ. Kim loại có thế điện cực thấp hơn là cực âm bị ăn mòn trước.\nBước 2: So sánh thế: Sn (-0,14 V), Fe (-0,44 V), Zn (-0,76 V). Sắt tây (Fe tráng Sn): Fe (-0,44 V) thấp hơn Sn (-0,14 V) nên Fe là cực âm, bị ăn mòn (Fe → Fe²⁺ + 2e), Sn là cực dương. Tôn (Fe tráng Zn): Zn (-0,76 V) thấp hơn Fe nên Zn là cực âm bị ăn mòn trước (Zn → Zn²⁺ + 2e), Fe là cực dương được bảo vệ.\nBước 3: Loại trừ. Không phải cả hai vật đều ăn mòn Fe vì ở tôn Zn bảo vệ Fe. Sn không bị ăn mòn trước Fe vì Sn kém hoạt động hơn Fe. Không phải cả hai đều ăn mòn lớp tráng vì ở sắt tây lớp Sn lại làm cho Fe mòn nhanh hơn.\nMẹo ghi nhớ: tôn (tráng Zn) bảo vệ bằng cả hai cách: cách li và điện hóa; sắt tây chỉ bảo vệ bằng cách ngăn cách và khi trầy xước thì còn nguy hiểm hơn (Fe mòn nhanh hơn). Dùng tôn để lợp mái, dùng sắt tây để làm hộp thực phẩm."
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
    "explanation": "Bước 1: Zn tan trong H2SO4 loãng theo cơ chế hóa học thông thường (Zn + H2SO4 → ZnSO4 + H2). Khi thêm CuSO4 thì Cu²⁺ bị Zn khử thành Cu bám lên bề mặt Zn: Zn + Cu²⁺ → Zn²⁺ + Cu. Khi đó có hai điện cực khác bản chất (Zn và Cu) tiếp xúc nhau và cùng nhúng trong dung dịch điện li (H2SO4 loãng).\nBước 2: Hình thành pin điện hóa Zn–Cu: cực âm Zn bị oxi hóa nhanh Zn → Zn²⁺ + 2e. Electron chạy sang cực dương Cu, nơi H⁺ nhận electron: 2H⁺ + 2e → H2. Vì H2 thoát ra ở Cu với tốc độ lớn và Zn bị oxi hóa nhanh, nên tốc độ ăn mòn Zn (và tốc độ thoát khí) tăng đáng kể so với trường hợp Zn tinh khiết chỉ tan do ăn mòn hóa học.\nBước 3: Loại trừ. Cu²⁺ không làm tăng nồng độ H⁺. Cu²⁺ không phải xúc tác hòa tan Zn mà là chất oxi hóa bị tiêu thụ (Cu bám vào). CuSO4 loãng, lượng nhỏ, không làm tăng nhiệt độ dung dịch.\nMẹo ghi nhớ: thêm vài giọt CuSO4 vào phản ứng Zn với acid làm tăng tốc nhờ ăn mòn điện hóa. Tương tự, Zn không tinh khiết (có tạp chất C, Cu) tan nhanh hơn Zn nguyên chất trong acid."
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
    "explanation": "Bước 1: Fe tiếp xúc Cu trong dung dịch HCl tạo pin điện hóa: Fe là cực âm (Fe → Fe²⁺ + 2e), H2 thoát ra ở cực dương Cu (2H⁺ + 2e → H2). Dù kiểu ăn mòn là điện hóa, phản ứng tổng vẫn là Fe + 2HCl → FeCl2 + H2; Fe chỉ lên Fe²⁺ vì H⁺ là chất oxi hóa yếu.\nBước 2: n(Fe) = 11,2/56 = 0,2 mol. Theo phương trình, n(H2) = n(Fe) = 0,2 mol.\nBước 3: V(H2) = 0,2 × 22,4 = 4,48 L (đktc), khớp với kết quả 4,48 L.\nKiểm tra bằng electron: Fe nhường 0,2 × 2 = 0,4 mol e, H⁺ nhận 2e cho mỗi H2 nên n(H2) = 0,4/2 = 0,2 mol, đúng.\nLỗi thường gặp: 2,24 L ứng với 0,1 mol H2; 6,72 L ứng với 0,3 mol (coi Fe lên Fe³⁺ và sinh 1,5 mol H2 cho mỗi mol Fe); 8,96 L ứng với 0,4 mol (nhân đôi). Dây Cu chỉ là cực dương, không tan, không ảnh hưởng đến tổng lượng khí.\nMẹo: Fe + HCl, H2SO4 loãng luôn cho Fe(II). Ăn mòn điện hóa chỉ làm phản ứng nhanh hơn, không đổi lượng sản phẩm tính theo electron."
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
    "explanation": "Bước 1: Phương trình sắt bị gỉ: 4Fe + 3O2 + 2nH2O → 2Fe2O3·nH2O. Chỉ cần dùng tỉ lệ mol Fe : O2 = 4 : 3 (nước và lượng nước kết tinh không liên quan đến thể tích O2).\nBước 2: n(Fe) = 5,6/56 = 0,1 mol. Theo phương trình, n(O2) = (3/4) × n(Fe) = 0,75 × 0,1 = 0,075 mol.\nBước 3: V(O2) = 0,075 × 22,4 = 1,68 L (đktc), khớp với kết quả 1,68 L.\nKiểm tra bằng electron: Fe → Fe³⁺ + 3e cho 0,3 mol e; O2 + 4e → 2O²⁻ nên n(O2) = 0,3/4 = 0,075 mol, cùng kết quả.\nLỗi thường gặp: 2,24 L nếu lấy tỉ lệ 1 : 1 (0,1 mol O2); 1,12 L ứng với 0,05 mol; 3,36 L ứng với 0,15 mol (nhân đôi lượng O2 đúng).\nMẹo: nhớ 4 : 3 cho Fe → Fe2O3 (Fe³⁺, mỗi O2 nhận 4e), còn 3 : 2 cho Fe → Fe3O4. Dùng bảo toàn electron cho nhanh: n(O2) = 3n(Fe)/4."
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
    "explanation": "Bước 1: Ăn mòn điện hóa cần hai điện cực khác bản chất cùng tiếp xúc nhau và nhúng trong chất điện li. Với thanh Fe nguyên chất nhúng vào dung dịch, cần xét xem có kim loại khác (Cu, Ag...) sinh ra bám vào Fe hay không.\nBước 2: Xét từng trường hợp. (1) FeCl3: Fe + 2Fe³⁺ → 3Fe²⁺, không có kim loại thứ hai nên chỉ ăn mòn hóa học. (2) CuSO4: Fe + Cu²⁺ → Fe²⁺ + Cu, Cu bám vào Fe tạo cặp Fe–Cu nên có ăn mòn điện hóa. (3) HCl loãng: Fe nguyên chất chỉ có ăn mòn hóa học. (4) AgNO3: Fe + 2Ag⁺ → Fe²⁺ + 2Ag, Ag bám vào Fe nên có ăn mòn điện hóa. (5) HCl có vài giọt CuSO4: Fe đẩy Cu bám vào Fe nên có ăn mòn điện hóa. (6) ZnCl2: Fe đứng sau Zn nên không phản ứng, không có ăn mòn.\nBước 3: Số trường hợp có ăn mòn điện hóa là (2), (4), (5): tổng cộng 3, khớp với kết quả 3.\nKiểm tra: trong hai trường hợp (1) và (3), không có sự hình thành thêm kim loại; trường hợp (6) không có phản ứng.\nLỗi thường gặp: đếm 2 nếu quên (5) hoặc đếm 4 nếu cho (3) là ăn mòn điện hóa; đếm 5 nếu tính cả (1) và (6) sai.\nMẹo: muối của kim loại sau Fe (Cu²⁺, Ag⁺, Sn²⁺, Pb²⁺) làm xuất hiện ăn mòn điện hóa với Fe."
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
    "explanation": "Bước 1: Dùng định luật Faraday để tính lượng sắt mất đi: Q = I·t, n(e) = Q/F, n(Fe) = n(e)/2 vì Fe → Fe²⁺ + 2e (Fe nhường 2 electron). Chú ý đổi 24 giờ ra giây.\nBước 2: t = 24 × 3600 = 86 400 s. Q = I·t = 0,01 × 86 400 = 864 C. n(e) = 864/96 500 ≈ 8,95·10⁻³ mol. n(Fe) = 8,95·10⁻³/2 ≈ 4,48·10⁻³ mol.\nBước 3: m(Fe) = 4,48·10⁻³ × 56 ≈ 0,25 g, khớp với kết quả 0,25 g.\nKiểm tra bằng công thức Faraday: m = A·I·t/(n·F) = 56 × 0,01 × 86 400/(2 × 96 500) = 48 384/193 000 ≈ 0,25 g.\nLỗi thường gặp: 0,50 g nếu coi Fe nhường 1e (n = 1); 0,125 g nếu coi Fe nhường 4e; 2,50 g do sai bậc 10 (quên đổi hoặc sai thời gian).\nMẹo: dòng ăn mòn rất nhỏ nhưng kéo dài vẫn làm hao mòn đáng kể. Ước lượng: 1 A trong 1 giờ ứng với khoảng 1,04 g Fe(II), nên 0,01 A trong 24 giờ khoảng 0,25 g."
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
    "explanation": "Bước 1: Ăn mòn kim loại là sự phá hủy kim loại do tác dụng của các chất trong môi trường. Quá trình bản chất là kim loại bị oxi hóa thành ion dương: M → M^n+ + ne. Có hai loại: ăn mòn hóa học và ăn mòn điện hóa.\nBước 2: Ăn mòn hóa học là sự oxi hóa trực tiếp của kim loại bởi các chất oxi hóa của môi trường (O2, Cl2, SO2, H2O ở nhiệt độ cao...). Electron của kim loại chuyển trực tiếp đến chất oxi hóa, không tạo ra dòng điện. Ví dụ: 2Fe + 3Cl2 → 2FeCl3 (t°); 3Fe + 2O2 → Fe3O4 (t°); các chi tiết máy làm việc ở nhiệt độ cao.\nBước 3: Loại trừ. \"Tạo dòng điện trong pin điện hóa\" mô tả ăn mòn điện hóa. \"Kim loại bị khử thành ion dương\" sai vì kim loại bị oxi hóa chứ không phải bị khử, và ion dương tạo thành từ sự oxi hóa. \"Tan trong nước nhờ lực hút tĩnh điện\" không phải bản chất hóa học của ăn mòn.\nMẹo ghi nhớ: hóa học = electron chuyển trực tiếp, không có dòng điện, thường ở nhiệt độ cao hoặc môi trường khô; điện hóa = có pin, có dòng điện, môi trường điện li."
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
    "explanation": "Bước 1: Phân biệt hai loại ăn mòn. Ăn mòn hóa học: kim loại phản ứng trực tiếp với chất oxi hóa, không có dung dịch điện li và không hình thành pin. Ăn mòn điện hóa cần đủ ba điều kiện: hai điện cực khác bản chất, tiếp xúc nhau, cùng nhúng trong dung dịch điện li.\nBước 2: Xét từng trường hợp. Đốt dây sắt trong khí Cl2 khô: 2Fe + 3Cl2 → 2FeCl3, không có dung dịch điện li, electron chuyển trực tiếp từ Fe sang Cl2 nên là ăn mòn hóa học. Vỏ tàu thép trong nước biển: thép có Fe và C, nước biển là chất điện li nên là ăn mòn điện hóa. Gang để lâu trong không khí ẩm: Fe và C trong lớp nước hòa tan khí nên là ăn mòn điện hóa. Cặp Zn–Cu trong dung dịch HCl: hai kim loại khác nhau trong dung dịch điện li nên là ăn mòn điện hóa.\nBước 3: Do đó chỉ có đốt dây sắt trong Cl2 khô là ăn mòn hóa học.\nMẹo ghi nhớ: dấu hiệu nhận ra ăn mòn hóa học là \"khô\", \"nhiệt độ cao\", \"đốt\", \"nung\", \"khí Cl2, O2\"; dấu hiệu ăn mòn điện hóa là \"dung dịch\", \"nước\", \"không khí ẩm\", \"tiếp xúc hai kim loại\". Câu hỏi này rất hay gặp trong đề thi tốt nghiệp."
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
    "explanation": "Bước 1: Ăn mòn hóa học là phản ứng oxi hóa kim loại bởi chất oxi hóa trong môi trường. Giống mọi phản ứng hóa học, tốc độ của nó tăng khi nhiệt độ tăng, nồng độ (áp suất) chất oxi hóa tăng và diện tích tiếp xúc lớn.\nBước 2: Áp dụng. Nhiệt độ cao làm tăng động năng các phân tử và va chạm hiệu quả, nên sắt bị oxi hóa nhanh hơn trong lò nung hoặc trong khí Cl2 nóng. Nồng độ chất oxi hóa lớn (O2, Cl2 đậm đặc) cũng làm phản ứng nhanh. Vậy cả hai yếu tố này làm tăng tốc độ ăn mòn hóa học.\nBước 3: Loại trừ. Nhiệt độ thấp làm chậm phản ứng. Lớp sơn phủ kín ngăn cách kim loại với chất oxi hóa nên làm giảm hoặc ngăn chặn ăn mòn. Kim loại trong chân không không có chất oxi hóa nên không bị ăn mòn hóa học.\nMẹo ghi nhớ: muốn chống ăn mòn hóa học thì làm ngược lại: giảm nhiệt độ, bao kín, loại bỏ chất oxi hóa (bảo quản trong khí trơ, bôi dầu mỡ). Các yếu tố ảnh hưởng đến tốc độ phản ứng đã học ở lớp dưới (nhiệt độ, nồng độ, diện tích bề mặt) đều áp dụng được cho ăn mòn hóa học."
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
    "explanation": "Bước 1: Cl2 là chất oxi hóa mạnh nên oxi hóa Fe lên mức cao nhất: Fe³⁺. Phương trình: 2Fe + 3Cl2 → 2FeCl3 (đun nóng). Tỉ lệ n(FeCl3) = n(Fe). Không tạo FeCl2 vì Cl2 dư.\nBước 2: n(Fe) = 5,6/56 = 0,1 mol nên n(FeCl3) = 0,1 mol. M(FeCl3) = 56 + 3 × 35,5 = 162,5 g/mol.\nBước 3: m(FeCl3) = 0,1 × 162,5 = 16,25 g, khớp với kết quả 16,25 g.\nKiểm tra bằng bảo toàn khối lượng: n(Cl2) = 0,15 mol (10,65 g); 5,6 + 10,65 = 16,25 g, đúng.\nLỗi thường gặp: 12,7 g là khối lượng 0,1 mol FeCl2 (nhầm Fe chỉ lên Fe²⁺, thường dùng cho phản ứng Fe + HCl hoặc Fe + CuSO4); 10,65 g là khối lượng Cl2 phản ứng; 5,6 g là khối lượng Fe ban đầu.\nMẹo: Fe + Cl2 → FeCl3 (Fe³⁺) nhưng Fe + HCl hoặc Fe + S → Fe(II). Chất oxi hóa mạnh (Cl2, Br2, HNO3 dư, H2SO4 đặc nóng) đưa Fe lên Fe³⁺; chất oxi hóa yếu (S, H⁺, Cu²⁺, I2) chỉ đưa lên Fe²⁺."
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
    "explanation": "Bước 1: Fe cháy trong oxygen dư tạo oxide sắt từ: 3Fe + 2O2 → Fe3O4 (t°). Tỉ lệ n(O2) = (2/3) × n(Fe). Đề hỏi khối lượng O2 phản ứng.\nBước 2: n(Fe) = 16,8/56 = 0,3 mol. n(O2) = (2/3) × 0,3 = 0,2 mol.\nBước 3: m(O2) = 0,2 × 32 = 6,4 g, khớp với kết quả 6,4 g.\nKiểm tra bằng bảo toàn khối lượng: n(Fe3O4) = 0,3/3 = 0,1 mol, M = 232 nên m = 23,2 g; 23,2 - 16,8 = 6,4 g, đúng.\nLỗi thường gặp: 7,2 g ứng với sản phẩm Fe2O3 (0,15 mol Fe2O3 là 24 g, O2 = 24 - 16,8 = 7,2 g) nếu viết sai sản phẩm; 9,6 g ứng với 0,3 mol O2 (coi tỉ lệ 1 : 1); 3,2 g ứng với 0,1 mol O2.\nMẹo: sắt đốt trong O2 tạo Fe3O4 (không phải Fe2O3). Sắt cháy trong không khí khô/oxy tạo hỗn hợp oxide; đề nói Fe3O4 thì dùng 3 : 2. Tỉ lệ này khác với gỉ sắt ngoài không khí ẩm (4Fe + 3O2)."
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
    "explanation": "Bước 1: Nhôm là kim loại có tính khử mạnh (E° = -1,66 V), phản ứng rất dễ với O2 ngay ở nhiệt độ thường: 4Al + 3O2 → 2Al2O3. Sản phẩm Al2O3 là oxide bazơ lưỡng tính, không tan trong nước.\nBước 2: Lớp Al2O3 tạo thành rất mỏng (cỡ nanomet), mịn, trơ, không thấm khí và nước, bám chặt vào bề mặt nhôm. Lớp màng này ngăn cách nhôm với môi trường (O2, H2O) nên ngăn không cho Al bị oxi hóa tiếp. Đây là hiện tượng thụ động hóa tự nhiên. Vì vậy, nhôm bền trong không khí dù hoạt động mạnh. Để làm dày thêm lớp màng, người ta dùng phương pháp anot hóa.\nBước 3: Loại trừ. Nhôm vẫn phản ứng với oxygen (chính là điều tạo lớp màng) nên ý \"không phản ứng với oxygen\" sai. Nitơ không thụ động hóa nhôm ở điều kiện thường. Khối lượng riêng nhỏ chỉ là tính chất vật lí, không quyết định độ bền hóa học.\nMẹo ghi nhớ: Al, Cr (tạo lớp Cr2O3), Zn đều bền nhờ lớp màng oxide bảo vệ. Fe thì không vì gỉ sắt xốp, giòn, không bảo vệ, nên tiếp tục bị ăn mòn."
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
    "explanation": "Bước 1: Ba nhóm phương pháp bảo vệ kim loại: (1) cách li kim loại với môi trường; (2) dùng hợp kim chống gỉ; (3) bảo vệ điện hóa. Đề hỏi nhóm \"cách li\", tức là tạo lớp ngăn vật lí giữa kim loại và chất oxi hóa (O2, nước, acid).\nBước 2: Phân loại. Sơn, mạ (Zn, Sn, Cr, Ni), tráng men, bôi dầu mỡ lên bề mặt đều tạo lớp phủ che chắn kim loại, thuộc phương pháp cách li. Mạ kẽm còn có tác dụng điện hóa khi bị xước, nhưng cơ bản vẫn là một lớp phủ cách li.\nBước 3: Loại trừ. Gắn khối Zn vào vỏ tàu thép là bảo vệ điện hóa (anode hi sinh). Chế tạo thép không gỉ (thêm Cr, Ni) là dùng hợp kim chống gỉ, thay đổi thành phần vật liệu. Nối thép với cực âm của nguồn điện một chiều cũng là bảo vệ điện hóa (thép làm cathode nên không bị oxi hóa).\nMẹo ghi nhớ: cách li = \"phủ\", hợp kim = \"pha thêm kim loại khác\", điện hóa = \"nối với kim loại mạnh hơn hoặc với cực âm\". Ví dụ: sơn cầu thép, mạ crom tay nắm cửa, tráng men nồi gang đều là cách li."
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
    "explanation": "Bước 1: Cl2 oxi hóa Fe lên Fe³⁺ (2Fe + 3Cl2 → 2FeCl3) và Cu lên Cu²⁺ (Cu + Cl2 → CuCl2). Muối thu được là hỗn hợp FeCl3 và CuCl2 (Cl2 dư). Tính từng muối rồi cộng.\nBước 2: n(Fe) = 5,6/56 = 0,1 mol, n(Cu) = 6,4/64 = 0,1 mol. n(FeCl3) = 0,1 mol, M = 162,5 nên m = 16,25 g. n(CuCl2) = 0,1 mol, M = 135 nên m = 13,5 g.\nBước 3: m(muối) = 16,25 + 13,5 = 29,75 g, khớp với kết quả 29,75 g.\nKiểm tra bằng bảo toàn khối lượng: n(Cl2) = 0,15 + 0,1 = 0,25 mol, m(Cl2) = 0,25 × 71 = 17,75 g; m(muối) = 12,0 + 17,75 = 29,75 g, đúng.\nLỗi thường gặp: 26,2 g nếu coi Fe chỉ tạo FeCl2 (12,7 + 13,5); 17,75 g chỉ là khối lượng Cl2; 12,0 g là khối lượng hai kim loại ban đầu.\nMẹo: muối khan = kim loại + Cl2 phản ứng; n(Cl2) = (3n(Fe) + 2n(Cu))/2. Với nhiều kim loại, bảo toàn khối lượng giúp kiểm tra cực nhanh."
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
    "explanation": "Bước 1: Dùng bảo toàn khối lượng và bảo toàn electron. Hỗn hợp X gồm Fe dư và các oxide của Fe. Khối lượng tăng so với Fe ban đầu chính là khối lượng O kết hợp. Dù qua oxide trung gian, sau khi hòa tan hoàn toàn trong HNO3 đặc nóng dư, toàn bộ Fe lên Fe³⁺.\nBước 2: m(O) = 7,2 - 5,6 = 1,6 g, nên n(O) = 0,1 mol. n(Fe) = 0,1 mol. Electron nhường: Fe → Fe³⁺ + 3e, tổng 0,3 mol. Electron nhận: O + 2e → O²⁻ (khi tạo oxide) tổng 0,1 × 2 = 0,2 mol; còn lại N⁺⁵ + 1e → N⁺⁴ (NO2). Vậy n(NO2) = 0,3 - 0,2 = 0,1 mol.\nBước 3: V(NO2) = 0,1 × 22,4 = 2,24 L (đktc), khớp với kết quả 2,24 L.\nKiểm tra bằng cách coi quy đổi: X gồm 0,1 mol Fe và 0,1 mol O; HNO3 chỉ phải nhận lượng electron mà Fe nhường nhiều hơn O nhận, tức 0,1 mol, nên NO2 = 0,1 mol.\nLỗi thường gặp: 4,48 L nếu quên electron nhận bởi O (0,2 mol NO2); 1,12 L và 3,36 L do tính sai số mol electron hoặc dùng sai điện tích.\nMẹo: bài \"Fe nung rồi tan trong HNO3\": viết bảo toàn electron 3n(Fe) = 2n(O) + n(NO2) (với NO2 là sản phẩm khử duy nhất)."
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
    "explanation": "Bước 1: Bề mặt sắt bị gỉ thành Fe2O3 (bỏ qua nước kết tinh): 4Fe + 3O2 → 2Fe2O3. Khối lượng tấm sắt tăng do kết hợp với oxygen, nên độ tăng 0,48 g chính là khối lượng O. Trong Fe2O3, tỉ lệ n(Fe) : n(O) = 2 : 3.\nBước 2: n(O) = 0,48/16 = 0,03 mol. n(Fe đã gỉ) = 0,03 × 2/3 = 0,02 mol. m(Fe đã gỉ) = 0,02 × 56 = 1,12 g.\nBước 3: Phần trăm Fe đã gỉ = 1,12/11,2 × 100% = 10%, khớp với kết quả 10%.\nKiểm tra: 0,02 mol Fe tạo 0,01 mol Fe2O3 (1,6 g); mà 1,12 g Fe + 0,48 g O = 1,6 g, đúng bảo toàn khối lượng.\nLỗi thường gặp: 15% ứng với tỉ lệ Fe : O = 1 : 1 (n(Fe) = 0,03 mol, m = 1,68 g); 5% ứng với 0,01 mol Fe (0,56 g); 20% ứng với 0,04 mol Fe (2,24 g), do tính sai số mol.\nMẹo: Fe2O3 chứa 70% Fe và 30% O theo khối lượng, nên 0,48 g O tương ứng 0,48 × 70/30 = 1,12 g Fe. Đây là cách tính nhanh khi đề cho \"khối lượng tăng\"."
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
    "explanation": "Bước 1: Tính khử của kim loại giảm dần theo chiều tăng thế điện cực chuẩn E°(M^n+/M). Kim loại có E° lớn nhất có tính khử yếu nhất và ion tương ứng có tính oxi hóa mạnh nhất.\nBước 2: Ghi thế điện cực: E°(Zn²⁺/Zn) = -0,76 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Ag⁺/Ag) = +0,80 V. Thứ tự tính khử giảm dần: Zn > Fe > Cu > Ag. Ag có E° lớn nhất nên là kim loại có tính khử yếu nhất.\nBước 3: Loại trừ. Cu mạnh hơn Ag vì Cu khử được Ag⁺ (Cu + 2Ag⁺ → Cu²⁺ + 2Ag). Fe mạnh hơn Cu (Fe + Cu²⁺ → Fe²⁺ + Cu). Zn mạnh nhất, đứng đầu dãy trong bốn kim loại này.\nHệ quả: Ag không tác dụng với dung dịch HCl và H2SO4 loãng, kể cả O2 ở nhiệt độ thường; Ag⁺ là ion có tính oxi hóa mạnh nhất trong bốn ion Zn²⁺, Fe²⁺, Cu²⁺, Ag⁺.\nMẹo ghi nhớ: dãy điện hóa theo thứ tự \"K, Na, Ca, Mg, Al, Zn, Fe, Ni, Sn, Pb, H, Cu, Ag, Au\"; kim loại yếu nhất trong nhóm bên phải là Ag (hoặc Au)."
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
    "explanation": "Bước 1: Công thức suất điện động chuẩn: E°pin = E°(cực dương) - E°(cực âm); cực dương là cặp có thế điện cực chuẩn lớn hơn. E°pin của pin hoạt động phải dương.\nBước 2: So sánh: E°(Ag⁺/Ag) = +0,80 V lớn hơn E°(Fe²⁺/Fe) = -0,44 V, nên Ag là cực dương và Fe là cực âm. Phản ứng pin: Fe + 2Ag⁺ → Fe²⁺ + 2Ag.\nBước 3: E°pin = 0,80 - (-0,44) = 0,80 + 0,44 = 1,24 V, khớp với kết quả 1,24 V.\nKiểm tra: hai thế khác dấu nên suất điện động bằng tổng hai giá trị tuyệt đối: 0,80 + 0,44 = 1,24 V, lớn hơn cả hai thế riêng lẻ, hợp lí.\nLỗi thường gặp: 0,36 V nếu tính 0,80 - 0,44 (quên dấu âm của thế Fe); 0,44 V chỉ là giá trị tuyệt đối thế của Fe; 1,16 V không ứng với cách tính đúng nào (sai số học).\nMẹo: gặp thế âm thì \"trừ số âm thành cộng\". Không nhân hệ số của phương trình (2Ag⁺) vào thế điện cực, vì E° là đại lượng cường độ."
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
    "explanation": "Bước 1: Trong dung dịch nước, ở catode có sự cạnh tranh giữa cation kim loại và H2O (H2O + 2e → H2 + 2OH⁻). Cation kim loại từ Al trở về trước (Li⁺, K⁺, Ba²⁺, Ca²⁺, Na⁺, Mg²⁺, Al³⁺) không bị khử, nước bị khử thay. Cation kim loại sau Al (Zn²⁺, Fe²⁺, Cu²⁺, Ag⁺...) bị khử thành kim loại.\nBước 2: Xét các dung dịch. CuCl2: Cu²⁺ (E° = +0,34 V) bị khử thành Cu ở catode: Cu²⁺ + 2e → Cu, anode thu Cl2. NaCl: Na⁺ không bị khử, catode thoát H2 và tạo NaOH. KNO3: K⁺ không bị khử, catode thoát H2; anode thoát O2 vì NO3⁻ không bị oxi hóa. MgSO4: Mg²⁺ không bị khử, catode thoát H2, kết tủa Mg(OH)2 do OH⁻ sinh ra.\nBước 3: Vậy chỉ điện phân dung dịch CuCl2 thu kim loại ở catode, khớp với kết quả Cu.\nMẹo ghi nhớ: muốn thu kim loại ở catode từ dung dịch thì kim loại phải đứng sau Al. Còn kim loại đứng trước hoặc bằng Al chỉ điều chế được bằng điện phân nóng chảy."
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
    "explanation": "Bước 1: Thứ tự điện phân ở catode: ion có tính oxi hóa mạnh nhất bị khử trước, nên Ag⁺ (E° = +0,80 V) bị khử trước Cu²⁺ (+0,34 V). Dùng bảo toàn electron: tổng n(e) = 0,15 mol chia cho Ag⁺ trước rồi đến Cu²⁺. Khối lượng chất rắn trên catode gồm Ag và Cu.\nBước 2: Ag⁺ + e → Ag: dùng hết 0,05 mol e cho 0,05 mol Ag⁺, tạo 0,05 mol Ag (m = 5,4 g). Còn 0,15 - 0,05 = 0,10 mol e: Cu²⁺ + 2e → Cu, tạo 0,05 mol Cu (m = 3,2 g); Cu²⁺ ban đầu 0,1 mol nên còn dư 0,05 mol.\nBước 3: m(chất rắn) = 5,4 + 3,2 = 8,6 g, khớp với kết quả 8,6 g.\nKiểm tra: tổng e nhận 0,05 + 0,05 × 2 = 0,15 mol, đúng với đề; Cu²⁺ chưa hết nên không có H2 ở catode.\nLỗi thường gặp: 5,4 g nếu chỉ tính Ag; 9,6 g nếu coi toàn bộ 0,15 mol e tạo 0,15 mol Cu (quên Cu²⁺ nhận 2e); 11,8 g nếu coi cả 0,1 mol Cu²⁺ bị khử (5,4 + 6,4).\nMẹo: nhớ n(Ag) = n(e) dùng; n(Cu) = n(e dùng)/2. Luôn kiểm tra xem ion đầu tiên đã hết chưa trước khi chuyển sang ion thứ hai."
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
    "explanation": "Bước 1: Mg đứng trước Ag nên khử được Ag⁺: Mg + 2AgNO3 → Mg(NO3)2 + 2Ag. Thanh Mg ban đầu 10 g bị mất Mg tan và thêm Ag bám vào: m(thanh) = 10 - m(Mg tan) + m(Ag bám). Đề cho Mg dư và Ag bám hết vào thanh, nên toàn bộ Ag có mặt trong thanh.\nBước 2: n(AgNO3) = 0,1 mol. n(Mg tan) = 0,1/2 = 0,05 mol, m(Mg tan) = 0,05 × 24 = 1,2 g. n(Ag) = 0,1 mol, m(Ag) = 0,1 × 108 = 10,8 g.\nBước 3: m(thanh) = 10 - 1,2 + 10,8 = 19,6 g (tăng 9,6 g), khớp với kết quả 19,6 g.\nKiểm tra bằng tăng giảm khối lượng: mỗi mol Mg tan thay bằng 2 mol Ag làm thanh tăng 2 × 108 - 24 = 192 g; với 0,05 mol Mg thì tăng 0,05 × 192 = 9,6 g, nên 10 + 9,6 = 19,6 g, đúng.\nLỗi thường gặp: 20,8 g nếu quên trừ Mg tan (10 + 10,8); 8,8 g nếu chỉ trừ Mg tan, quên Ag bám; 9,6 g chỉ là độ tăng khối lượng chứ không phải khối lượng thanh.\nMẹo: phân biệt \"khối lượng thanh\" với \"độ tăng/giảm khối lượng\". Bài cho \"khối lượng thanh sau phản ứng\" thì phải cộng thêm khối lượng ban đầu."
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
    "explanation": "Bước 1: Nguyên tắc bảo vệ điện hóa: nối kim loại cần bảo vệ (Fe, thép) với kim loại M hoạt động hơn để M làm cực âm (bị ăn mòn, anode hi sinh) còn thép làm cực dương nên được bảo vệ. M phải có thế điện cực chuẩn thấp hơn Fe, tức E°(M^n+/M) < -0,44 V.\nBước 2: So sánh thế: Zn (-0,76 V), Mg (-2,37 V), Al (-1,66 V) đều thấp hơn Fe (-0,44 V) nên khi nối với ống thép chúng là cực âm bị ăn mòn thay thép: M → M^n+ + ne. Cu có E° = +0,34 V cao hơn Fe.\nBước 3: Nếu nối ống thép với Cu thì trong đất ẩm (chất điện li) Fe là cực âm: Fe → Fe²⁺ + 2e, Fe bị ăn mòn nhanh hơn và Cu là cực dương bị bảo vệ. Do đó Cu không thể dùng làm M, các kim loại còn lại đều dùng được.\nMẹo ghi nhớ: câu hỏi \"KHÔNG thể\" đảo ý, nên chọn kim loại yếu hơn Fe (Cu, Ag, Sn, Pb). Trong thực tế hay dùng Zn, Mg vì rẻ, dễ kiếm và an toàn; Al ít dùng vì lớp oxide thụ động có thể làm giảm hiệu quả."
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
    "explanation": "Bước 1: Pin Zn–Ag: Zn là cực âm (Zn → Zn²⁺ + 2e) nên khối lượng cực Zn giảm; Ag là cực dương (Ag⁺ + e → Ag) nên khối lượng cực Ag tăng. Phản ứng pin: Zn + 2Ag⁺ → Zn²⁺ + 2Ag. Zn nhường 2e còn mỗi Ag⁺ chỉ nhận 1e nên n(Ag) = 2n(Zn).\nBước 2: n(Zn tan) = 0,65/65 = 0,01 mol. n(Ag tạo ra) = 2 × 0,01 = 0,02 mol.\nBước 3: Khối lượng cực Ag tăng thêm m = 0,02 × 108 = 2,16 g, khớp với kết quả 2,16 g.\nKiểm tra bằng electron: 0,01 mol Zn nhường 0,02 mol e; 0,02 mol Ag⁺ nhận 0,02 mol e và tạo 0,02 mol Ag, đúng.\nLỗi thường gặp: 1,08 g ứng với 0,01 mol Ag nếu coi tỉ lệ 1 : 1 (nhầm với pin Zn–Cu); 0,65 g là khối lượng Zn tan; 4,32 g ứng với 0,04 mol (nhân đôi một lần nữa).\nMẹo: bài pin luôn viết phản ứng tổng rồi mới dùng tỉ lệ mol; cân bằng electron, đừng mặc định 1 : 1. Pin Zn–Ag có E°pin = 0,80 + 0,76 = 1,56 V."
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
    "explanation": "Bước 1: Tính n(e) = I·t/F, rồi xét thứ tự điện phân. Anode: Cl⁻ bị oxi hóa trước (2Cl⁻ → Cl2 + 2e), hết Cl⁻ mới đến nước. Catode: Cu²⁺ bị khử trước (Cu²⁺ + 2e → Cu). Độ giảm khối lượng dung dịch bằng tổng khối lượng Cu và Cl2 (cùng O2, H2 nếu có) thoát ra.\nBước 2: n(e) = 9,65 × 1000/96 500 = 0,1 mol. n(Cu²⁺) = 0,2 × 0,5 = 0,1 mol; n(Cl⁻) = 0,2 × 0,5 = 0,1 mol. Anode: 0,1 mol Cl⁻ nhường đúng 0,1 mol e, nên n(Cl2) = 0,05 mol (m = 3,55 g), chưa có O2. Catode: n(Cu) = 0,1/2 = 0,05 mol (m = 3,2 g), Cu²⁺ vẫn còn dư.\nBước 3: Độ giảm khối lượng = 3,2 + 3,55 = 6,75 g, khớp với kết quả 6,75 g.\nKiểm tra: e nhường ở anode (0,1 mol) bằng e nhận ở catode (0,05 × 2 = 0,1 mol), đúng.\nLỗi thường gặp: 3,2 g và 3,55 g chỉ tính một sản phẩm (chỉ Cu hoặc chỉ Cl2); 6,4 g coi 0,1 mol Cu bị khử (quên Cu²⁺ nhận 2e).\nMẹo: lập sẵn \"bảng electron\" cho cả hai cực rồi cộng khối lượng chất thoát ra; kiểm tra Cl⁻ hay Cu²⁺ hết trước để biết có thêm O2 hay H2 hay không."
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
    "explanation": "Bước 1: Điện phân dung dịch NaCl có màng ngăn tạo NaOH: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. Dung dịch có NaOH hòa tan Al: 2Al + 2NaOH + 2H2O → 2NaAlO2 + 3H2. Vừa đủ nên n(NaOH) = n(Al). Từ n(NaOH) suy ra n(Cl2).\nBước 2: n(Al) = 1,35/27 = 0,05 mol. n(NaOH) = n(Al) = 0,05 mol. Theo phương trình điện phân, 2 mol NaOH ứng với 1 mol Cl2 nên n(Cl2) = 0,05/2 = 0,025 mol.\nBước 3: V(Cl2) = 0,025 × 22,4 = 0,56 L (đktc), khớp với kết quả 0,56 L.\nKiểm tra bằng electron: 0,05 mol NaOH ứng với 0,05 mol OH⁻ nên 0,05 mol e đi qua mạch; mỗi Cl2 nhường 2e nên n(Cl2) = 0,05/2 = 0,025 mol, đúng.\nLỗi thường gặp: 1,12 L ứng với 0,05 mol Cl2 (quên chia 2); 0,28 L ứng với 0,0125 mol (chia 2 hai lần); 2,24 L ứng với 0,1 mol.\nMẹo: số mol OH⁻ tạo ra bằng số mol electron trao đổi; Cl2 ở anode bằng một nửa số mol OH⁻ (hay H2 ở catode cũng bằng số mol Cl2 khi chưa đến O2). Nhớ Al tan trong NaOH theo tỉ lệ 1 : 1 với NaOH và tạo 1,5 mol H2 mỗi mol Al."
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
    "explanation": "Bước 1: Điện phân CuSO4 điện cực trơ: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Cu bám ở catode (tách khỏi dung dịch), dung dịch sau điện phân chứa các ion còn lại (Cu²⁺ dư nếu có, H⁺, SO4²⁻). Fe sẽ phản ứng với Cu²⁺ hoặc H⁺ có trong dung dịch.\nBước 2: n(e) = 9,65 × 2000/96 500 = 0,2 mol. n(Cu²⁺) = 0,2 × 0,5 = 0,1 mol, cần đúng 0,2 mol e để điện phân hết, nên Cu²⁺ vừa hết, dung dịch có 0,1 mol H2SO4 tương ứng 0,2 mol H⁺ và không còn Cu²⁺ (nếu Cu²⁺ còn dư thì Fe sẽ đẩy thêm Cu bám vào chất rắn). Cho Fe (n = 8,4/56 = 0,15 mol): Fe + 2H⁺ → Fe²⁺ + H2, Fe phản ứng 0,2/2 = 0,1 mol (5,6 g).\nBước 3: Fe dư = 0,15 - 0,1 = 0,05 mol, m = 0,05 × 56 = 2,8 g. Chất rắn thu được chỉ có Fe dư (Cu đã bám ở catode) nên bằng 2,8 g, khớp với kết quả 2,8 g.\nKiểm tra: tổng Fe = 5,6 g (phản ứng) + 2,8 g (dư) = 8,4 g, đúng.\nLỗi thường gặp: 5,6 g là lượng Fe đã phản ứng chứ không phải dư; 8,4 g nếu coi Fe không phản ứng; 0 g nếu coi Fe tan hết do H⁺ dư.\nMẹo: sau điện phân CuSO4 hết, dung dịch có acid H2SO4; Fe dư tác dụng với acid, nhưng nhớ tính xem acid có đủ không."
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
    "explanation": "Bước 1: Phương pháp điều chế kim loại phụ thuộc vào độ hoạt động. Kim loại mạnh (K, Na, Ca, Ba, Mg, Al) có tính khử rất mạnh, ion của chúng không bị khử trong dung dịch nước (nước bị khử thay) và các chất khử thông thường như CO, C, H2 không khử được oxide của chúng, nên chỉ điều chế bằng điện phân nóng chảy. Kim loại trung bình (Zn, Fe, Sn, Pb) dùng nhiệt luyện; kim loại yếu (Cu, Ag, Au) dùng thủy luyện hoặc điện phân dung dịch.\nBước 2: Áp dụng. Na có E° = -2,71 V, rất âm nên điều chế bằng điện phân nóng chảy: 2NaCl → 2Na + Cl2 (hoặc 4NaOH → 4Na + O2 + 2H2O). Đây là kim loại duy nhất trong bốn kim loại chỉ có thể điều chế bằng phương pháp này.\nBước 3: Loại trừ. Fe điều chế bằng nhiệt luyện: Fe2O3 + 3CO → 2Fe + 3CO2. Cu điều chế bằng thủy luyện (Fe + CuSO4 → FeSO4 + Cu) hoặc điện phân dung dịch CuSO4. Ag có thể thủy luyện, nhiệt phân Ag2O hoặc điện phân dung dịch AgNO3. Cả ba đều có phương pháp khác ngoài điện phân nóng chảy.\nMẹo ghi nhớ: \"K, Na, Ca, Ba, Mg, Al: chỉ điện phân nóng chảy\". Đề thi tốt nghiệp thường đưa dạng \"kim loại nào chỉ điều chế bằng điện phân nóng chảy\" với các đáp án kèm Fe, Cu, Ag."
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
    "explanation": "Bước 1: Dùng công thức E°pin = E°(cực dương) - E°(cực âm), trong đó cực dương là cặp có thế điện cực chuẩn lớn hơn. Chú ý với pin gồm hai cặp, ta lấy hiệu hai thế, không nhân với hệ số cân bằng.\nBước 2: So sánh E°(Ag⁺/Ag) = +0,80 V với E°(Zn²⁺/Zn) = -0,76 V. Ag có thế lớn hơn nên là cực dương, Zn là cực âm. Phản ứng pin: Zn + 2Ag⁺ → Zn²⁺ + 2Ag.\nBước 3: E°pin = 0,80 - (-0,76) = 0,80 + 0,76 = 1,56 V, khớp với kết quả 1,56 V.\nKiểm tra: hiệu của hai thế khác dấu bằng tổng hai giá trị tuyệt đối; pin Zn–Ag lớn hơn pin Zn–Cu (1,10 V) và pin Cu–Ag (0,46 V), đúng quy luật: hai kim loại càng cách xa trong dãy điện hóa thì E°pin càng lớn. Thật vậy 1,10 + 0,46 = 1,56 V.\nLỗi thường gặp: 0,04 V nếu lấy 0,80 - 0,76 (quên dấu âm của thế Zn); 1,10 V là suất điện động của pin Zn–Cu; 0,46 V là suất điện động của pin Cu–Ag.\nMẹo: E°(pin A–C) = E°(A–B) + E°(B–C) khi B nằm giữa A và C trong dãy điện hóa."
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
    "explanation": "Bước 1: Khi điện phân dung dịch muối của kim loại mạnh (Na, K, Ca, Mg, Al), ion kim loại không bị khử trong nước, nên tại catode chất nhận electron là nước (H2O + e → 1/2H2 + OH⁻). Anode (có Cl⁻ nồng độ cao) thoát Cl2.\nBước 2: Viết bán phản ứng. Catode (cực âm, nơi xảy ra sự khử): 2H2O + 2e → H2↑ + 2OH⁻, khí thoát ra là H2 và dung dịch chuyển dần sang kiềm do có NaOH. Anode: 2Cl⁻ → Cl2↑ + 2e. Phản ứng chung: 2NaCl + 2H2O → 2NaOH + H2 + Cl2 (có màng ngăn).\nBước 3: Loại trừ. Cl2 thoát ra ở anode (cực dương), không phải catode. O2 chỉ thoát ở anode, khi Cl⁻ gần hết nước mới bị oxi hóa. Kim loại Na không tạo thành khi điện phân dung dịch vì Na⁺ không bị khử thành Na trong nước (Na nếu có tạo ra cũng phản ứng ngay với nước).\nMẹo ghi nhớ: catode luôn có khử, với muối kim loại mạnh thì ra H2; anode có Cl⁻ ra Cl2, không có Cl⁻ (SO4²⁻, NO3⁻) ra O2."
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
    "explanation": "Bước 1: Điện phân CuSO4 điện cực trơ, catode: Cu²⁺ + 2e → Cu. Dùng định luật Faraday để tính lượng Cu lí thuyết (H = 100%), sau đó nhân với hiệu suất để có lượng thực tế.\nBước 2: Q = I·t = 1,93 × 5000 = 9 650 C. n(e) = 9 650/96 500 = 0,1 mol. n(Cu lí thuyết) = n(e)/2 = 0,05 mol, m = 0,05 × 64 = 3,2 g.\nBước 3: Hiệu suất 80%: m(Cu thực tế) = 3,2 × 0,8 = 2,56 g, khớp với kết quả 2,56 g.\nKiểm tra bằng công thức Faraday: m = 64 × 1,93 × 5000/(2 × 96 500) = 617 600/193 000 = 3,2 g (lí thuyết), nhân 0,8 được 2,56 g.\nLỗi thường gặp: 3,2 g nếu bỏ qua hiệu suất; 4,0 g nếu chia cho hiệu suất (3,2/0,8) thay vì nhân; 1,28 g ứng với hiệu suất 40%.\nMẹo: hiệu suất điện phân nhân với khối lượng lí thuyết theo Faraday (khối lượng thực nhận luôn nhỏ hơn lí thuyết). Với Cu: m(lí thuyết) = 32 × n(e)."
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
    "explanation": "Bước 1: Zn đứng trước Ag nên khử được Ag⁺: Zn + 2AgNO3 → Zn(NO3)2 + 2Ag. Phải xác định chất hết (Ag⁺) và chất dư (Zn), rồi cộng khối lượng chất rắn gồm Ag và Zn dư.\nBước 2: n(Zn) = 6,5/65 = 0,1 mol; n(Ag⁺) = 0,1 × 1 = 0,1 mol. Tỉ lệ Zn : Ag⁺ = 1 : 2 nên Ag⁺ hết trước: Zn phản ứng 0,1/2 = 0,05 mol; Zn dư 0,1 - 0,05 = 0,05 mol (m = 3,25 g). n(Ag) = 0,1 mol, m = 10,8 g.\nBước 3: Khối lượng chất rắn = m(Ag) + m(Zn dư) = 10,8 + 3,25 = 14,05 g, khớp với kết quả 14,05 g.\nKiểm tra bằng tăng giảm khối lượng: Zn tan 0,05 mol (3,25 g) và 0,1 mol Ag (10,8 g) bám, khối lượng tăng 7,55 g; 6,5 + 7,55 = 14,05 g, đúng.\nLỗi thường gặp: 10,8 g nếu quên Zn dư; 17,3 g nếu coi Zn không phản ứng (6,5 + 10,8); 6,5 g là khối lượng Zn ban đầu.\nMẹo: dạng \"kim loại + muối\", luôn so sánh tỉ lệ mol theo hệ số (Zn 1, Ag⁺ 2) để biết chất nào dư; chất rắn thu được gồm kim loại mới sinh ra và kim loại dư."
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
    "explanation": "Bước 1: Một kim loại M tác dụng được với dung dịch Fe³⁺ khi tính khử của M mạnh hơn Fe²⁺, tức E°(M^n+/M) < E°(Fe³⁺/Fe²⁺) = +0,77 V. Khi đó Fe³⁺ bị khử về Fe²⁺ (và Fe³⁺ dư nên không có kim loại Fe sinh ra).\nBước 2: Xét từng kim loại. Cu (+0,34 V < 0,77 V): Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺, có phản ứng. Fe (-0,44 V): Fe + 2Fe³⁺ → 3Fe²⁺, có phản ứng. Zn (-0,76 V): Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺ (FeCl3 dư nên dừng ở Fe²⁺), có phản ứng. Ag (+0,80 V > 0,77 V) và Au (+1,50 V) có thế cao hơn nên không khử được Fe³⁺.\nBước 3: Số kim loại phản ứng là Cu, Fe, Zn, tức 3, khớp với kết quả 3.\nKiểm tra: kim loại phản ứng (Cu, Fe, Zn) đều đứng trước Ag trong dãy điện hóa; Ag đứng ngay sau cặp Fe³⁺/Fe²⁺ (0,77 V) nên không phản ứng.\nMẹo ghi nhớ: Fe³⁺ oxi hóa được Cu, Fe, Zn, Mg, Al... nhưng không oxi hóa Ag, Au. Chú ý \"FeCl3 dư\" nên sản phẩm là Fe²⁺ chứ không phải Fe kim loại."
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
    "explanation": "Bước 1: Định luật Faraday cho nhôm: Al³⁺ + 3e → Al (n = 3). m = A·I·t/(n·F), với A = 27, I = 96,5 A, t = 1000 s, F = 96 500 C/mol.\nBước 2: Q = I·t = 96,5 × 1000 = 96 500 C, nên n(e) = 96 500/96 500 = 1 mol. Mỗi nguyên tử Al nhận 3e nên n(Al) = 1/3 mol.\nBước 3: m(Al) = (1/3) × 27 = 9 g, khớp với kết quả 9 g.\nKiểm tra bằng công thức: m = 27 × 96,5 × 1000/(3 × 96 500) = 2 605 500/289 500 = 9 g, đúng.\nLỗi thường gặp: 27 g nếu coi Al nhận 1e (n = 1, quên hóa trị 3); 18 g nếu coi n = 1,5; 3 g do tính sai tỉ lệ.\nMẹo: khi Q = F thì n(e) = 1 mol; khối lượng kim loại thu được bằng A/n (gam), tức \"đương lượng gam\": Al = 27/3 = 9 g, Cu = 64/2 = 32 g, Ag = 108/1 = 108 g. Nhớ hóa trị đúng của ion cần khử."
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
    "explanation": "Bước 1: Dùng bảo toàn electron theo từng cực và xem sản phẩm của nước. Catode: Cu²⁺ bị khử trước (Cu²⁺ + 2e → Cu), hết Cu²⁺ thì nước bị khử (2H2O + 2e → H2 + 2OH⁻), sinh OH⁻. Anode: Cl⁻ bị oxi hóa trước (2Cl⁻ → Cl2 + 2e), hết Cl⁻ thì nước bị oxi hóa (2H2O → O2 + 4H⁺ + 4e), sinh H⁺. Sau cùng so sánh n(H⁺) và n(OH⁻).\nBước 2: n(Cu²⁺) = 0,5 × 0,2 = 0,1 mol; n(Cl⁻) = 0,5 × 0,4 = 0,2 mol; tổng e = 0,3 mol. Catode: Cu²⁺ nhận 0,2 mol e, còn 0,1 mol e khử nước nên tạo 0,1 mol OH⁻. Anode: 0,2 mol Cl⁻ nhường 0,2 mol e, còn 0,1 mol e oxi hóa nước nên tạo 0,1 mol H⁺.\nBước 3: n(H⁺) = n(OH⁻) = 0,1 mol nên H⁺ và OH⁻ trung hòa nhau hoàn toàn: dung dịch chỉ còn Na2SO4 (trung tính), pH ≈ 7, khớp với kết quả 7.\nKiểm tra: n(e) ở anode = 0,2 + 0,1 = 0,3 mol; n(e) ở catode = 0,2 + 0,1 = 0,3 mol, cân bằng.\nLỗi thường gặp: pH = 1 hoặc 2 nếu chỉ tính H⁺ ở anode, pH = 13 nếu chỉ tính OH⁻ ở catode.\nMẹo: so sánh lượng H⁺ (anode) và OH⁻ (catode); nếu bằng nhau thì pH = 7."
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
    "explanation": "Bước 1: Thứ tự khử Ag⁺: kim loại có tính khử mạnh phản ứng trước, nên Fe (E° = -0,44 V) phản ứng với Ag⁺ trước Cu (+0,34 V). Cũng cần xét Fe²⁺ có bị Ag⁺ oxi hóa không, nhưng Ag⁺ đã hết nên bỏ qua. Chất rắn gồm Ag và kim loại dư.\nBước 2: n(Ag⁺) = 0,2 × 1,5 = 0,3 mol. Fe + 2Ag⁺ → Fe²⁺ + 2Ag: Fe hết (0,1 mol) cần 0,2 mol Ag⁺, tạo 0,2 mol Ag. Ag⁺ còn 0,1 mol: Cu + 2Ag⁺ → Cu²⁺ + 2Ag, dùng 0,05 mol Cu, tạo thêm 0,1 mol Ag; Cu dư 0,05 mol (3,2 g).\nBước 3: Chất rắn gồm Ag 0,3 mol (32,4 g) và Cu dư 3,2 g, tổng 35,6 g, khớp với kết quả 35,6 g.\nKiểm tra bằng electron: Fe nhường 0,2 mol e, Cu phản ứng nhường 0,1 mol e, tổng 0,3 mol e bằng số mol Ag⁺ (1e mỗi ion), đúng.\nLỗi thường gặp: 32,4 g nếu quên Cu dư; 38,8 g nếu cộng thêm cả 0,1 mol Cu (6,4 g) thay vì 0,05 mol; 21,6 g nếu chỉ tính 0,2 mol Ag.\nMẹo: chia theo thứ tự Fe, Cu và chất bị dư; tổng Ag⁺ = 0,3 mol cho đúng 0,3 mol Ag."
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
    "explanation": "Bước 1: Xét từng phát biểu bằng kiến thức: cực âm của pin là nơi xảy ra sự oxi hóa (anode) và là kim loại hoạt động hơn; điện phân dung dịch NaCl có màng ngăn tạo NaOH; Al điều chế bằng điện phân nóng chảy Al2O3; ăn mòn điện hóa thì kim loại mạnh làm cực âm bị oxi hóa; mạ thiếc (sắt tây) hay mạ kẽm (tôn) quyết định kim loại nào bị ăn mòn khi xây xát.\nBước 2: (a) Đúng: Zn (-0,76 V) hoạt động hơn Cu (+0,34 V) nên Zn là cực âm. (b) Đúng: 2NaCl + 2H2O → 2NaOH + H2 + Cl2 (có màng ngăn). (c) Đúng: 2Al2O3 → 4Al + 3O2 (điện phân nóng chảy, cryolite). (d) Sai: kim loại bị oxi hóa ở cực âm (anode), không phải cực dương. (e) Sai: Sn (-0,14 V) kém hoạt động hơn Fe (-0,44 V), khi xây xát Fe là cực âm nên bị ăn mòn nhanh hơn, không được bảo vệ điện hóa.\nBước 3: Có 3 phát biểu đúng là (a), (b), (c), khớp với kết quả 3.\nMẹo ghi nhớ: tôn (tráng Zn) bảo vệ điện hóa còn sắt tây (tráng Sn) thì không; cực âm luôn là nơi oxi hóa trong pin và trong ăn mòn điện hóa. Với dạng \"đếm phát biểu\", đánh dấu Đ/S từng ý rồi mới đếm để tránh nhầm."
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
    "explanation": "Bước 1: Nhớ cấu hình electron nguyên tử Fe (Z = 26): 1s²2s²2p⁶3s²3p⁶3d⁶4s² hay viết gọn [Ar]3d⁶4s². Khi tạo cation kim loại chuyển tiếp, electron ở lớp ngoài cùng (4s) mất trước, sau đó mới đến 3d.\nBước 2: Fe → Fe²⁺ + 2e: mất 2 electron ở 4s, cấu hình [Ar]3d⁶. Fe²⁺ → Fe³⁺ + 1e: mất thêm 1 electron ở 3d, cấu hình [Ar]3d⁵. Cấu hình 3d⁵ là nửa bão hòa nên Fe³⁺ bền (giải thích vì sao Fe²⁺ dễ bị oxi hóa thành Fe³⁺ ngoài không khí).\nBước 3: Loại trừ. [Ar]3d⁶ là của ion Fe²⁺. [Ar]3d⁶4s² là cấu hình nguyên tử Fe trung hòa. [Ar]3d³4s² không ứng với trạng thái nào hợp lí của Fe; thực ra đây là cấu hình của V (Z = 23).\nMẹo ghi nhớ: cation chuyển tiếp mất electron ở 4s trước 3d. Cấu hình Fe²⁺ [Ar]3d⁶, Fe³⁺ [Ar]3d⁵; tương tự Cr³⁺ là [Ar]3d³, Cu²⁺ là [Ar]3d⁹."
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
    "explanation": "Bước 1: Khả năng oxi hóa Fe lên mức oxi hóa nào phụ thuộc vào tính oxi hóa của chất tác dụng. Chất oxi hóa yếu (H⁺ của HCl, H2SO4 loãng, S, I2, Cu²⁺) chỉ đưa Fe lên Fe(II). Chất oxi hóa mạnh (Cl2, Br2, HNO3, H2SO4 đặc nóng, AgNO3 dư) đưa Fe lên Fe(III).\nBước 2: Với HCl loãng, chất oxi hóa là H⁺ (E° = 0 V) nên Fe (-0,44 V) chỉ bị oxi hóa thành Fe²⁺: Fe + 2HCl → FeCl2 + H2↑. Dù HCl dư, Fe²⁺ không bị H⁺ oxi hóa tiếp thành Fe³⁺ vì E°(Fe³⁺/Fe²⁺) = +0,77 V cao hơn nhiều.\nBước 3: Loại trừ. FeCl3 sai vì H⁺ không oxi hóa được Fe lên +3. Cl2 không thể sinh ra vì Cl⁻ không bị oxi hóa trong phản ứng này (chất bị khử là H⁺, tạo H2). Hai sản phẩm chứa Cl2 cũng mâu thuẫn vì Cl2 sẽ phản ứng với Fe hay FeCl2.\nMẹo ghi nhớ: Fe + HCl, H2SO4 loãng → muối Fe(II) + H2; Fe + Cl2, HNO3 dư → Fe(III). Cặp câu hay gặp trong đề thi là so sánh Fe + HCl và Fe + Cl2."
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
    "explanation": "Bước 1: Nhớ màu sắc các hydroxide và hợp chất của sắt, đồng. Phải thuộc lòng vì đề thi thường hỏi hiện tượng quan sát được.\nBước 2: Fe(OH)3 là kết tủa màu nâu đỏ (màu gỉ sắt), tạo thành khi cho muối Fe³⁺ tác dụng với dung dịch kiềm: Fe³⁺ + 3OH⁻ → Fe(OH)3↓. Fe(OH)2 có màu trắng xanh, để ngoài không khí chuyển nhanh sang nâu đỏ: 4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3. Vậy đáp án đúng là nâu đỏ.\nBước 3: Loại trừ. Trắng xanh là màu của Fe(OH)2. Xanh lam là màu của Cu(OH)2. Đen là màu của Fe3O4, FeS, CuS hoặc FeO.\nMẹo ghi nhớ: Fe(II) → xanh nhạt (dung dịch lục nhạt, kết tủa trắng xanh); Fe(III) → vàng nâu (dung dịch), nâu đỏ (kết tủa); Cu²⁺ → xanh lam. Gỉ sắt và hạt đất đỏ có màu của Fe(OH)3/Fe2O3 là một cách nhớ rất trực quan."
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
    "explanation": "Bước 1: Fe tác dụng với H2SO4 đặc nóng dư: Fe lên Fe³⁺ (chất oxi hóa mạnh S⁺⁶), sản phẩm khử duy nhất là SO2 (S⁺⁶ + 2e → S⁺⁴). Dùng bảo toàn electron: số mol e nhường = số mol e nhận.\nBước 2: n(Fe) = 5,6/56 = 0,1 mol. Fe → Fe³⁺ + 3e nên Fe nhường 0,3 mol e. Mỗi SO2 nhận 2e nên n(SO2) = 0,3/2 = 0,15 mol.\nBước 3: V(SO2) = 0,15 × 22,4 = 3,36 L (đktc), khớp với kết quả 3,36 L. Phương trình: 2Fe + 6H2SO4 (đặc, nóng) → Fe2(SO4)3 + 3SO2 + 6H2O, n(SO2) = 1,5n(Fe) = 0,15 mol, đúng.\nKiểm tra: Fe2(SO4)3 chiếm 0,05 mol, sản phẩm gồm 0,15 mol SO4²⁻ (muối) và 0,15 mol SO2, nên tổng S bị phản ứng = 0,3 mol H2SO4, đúng với 6H2SO4 : 2Fe.\nLỗi thường gặp: 2,24 L nếu coi Fe lên Fe²⁺ hoặc dùng tỉ lệ 1 : 1 (0,1 mol SO2); 1,12 L nếu chia đôi thành 0,05 mol; 4,48 L ứng với 0,2 mol do tính sai số mol electron.\nMẹo: Fe, Cu và các kim loại + H2SO4 đặc nóng: n(SO2) = n(e nhường)/2; với Fe dư thì Fe³⁺ bị Fe khử về Fe²⁺."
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
    "explanation": "Bước 1: Fe²⁺ bị KMnO4 oxi hóa thành Fe³⁺ trong môi trường acid: Fe²⁺ → Fe³⁺ + 1e; MnO4⁻ + 8H⁺ + 5e → Mn²⁺ + 4H2O. Cân bằng electron: 5Fe²⁺ + MnO4⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H2O.\nBước 2: Phương trình phân tử: 10FeSO4 + 2KMnO4 + 8H2SO4 → 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O. Theo tỉ lệ, n(KMnO4) = n(FeSO4)/5 = 0,1/5 = 0,02 mol.\nBước 3: V = n/C = 0,02/0,1 = 0,2 L = 200 mL, khớp với kết quả 200.\nKiểm tra bằng electron: Fe²⁺ nhường 0,1 mol e; KMnO4 nhận 5e mỗi mol nên n = 0,1/5 = 0,02 mol, cùng kết quả.\nLỗi thường gặp: 100 mL ứng với 0,01 mol (chia cho 10, dùng hệ số 10FeSO4 mà quên cân bằng 2KMnO4); 500 mL ứng với 0,05 mol (chia cho 2, quên số electron 5); 50 mL ứng với 0,005 mol.\nMẹo: phản ứng chuẩn độ Fe²⁺ bằng KMnO4: n(Fe²⁺) = 5n(KMnO4). Cũng nhớ dung dịch KMnO4 màu tím mất màu khi còn Fe²⁺, điểm cuối là khi xuất hiện màu hồng nhạt bền."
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
    "explanation": "Bước 1: Fe3O4 là oxide hỗn hợp FeO·Fe2O3, tan trong HCl cho cả muối Fe(II) và Fe(III): Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O. Từ n(Fe3O4) suy ra n từng muối rồi tính khối lượng.\nBước 2: M(Fe3O4) = 3 × 56 + 4 × 16 = 232, n = 11,6/232 = 0,05 mol. n(FeCl2) = 0,05 mol, M = 127 nên m = 6,35 g. n(FeCl3) = 0,1 mol, M = 162,5 nên m = 16,25 g.\nBước 3: Tổng khối lượng muối = 6,35 + 16,25 = 22,6 g, khớp với kết quả 22,6 g.\nKiểm tra bằng bảo toàn khối lượng: m(HCl) = 0,4 × 36,5 = 14,6 g; m(H2O) = 0,2 × 18 = 3,6 g; 11,6 + 14,6 - 3,6 = 22,6 g, đúng.\nLỗi thường gặp: 24,4 g nếu coi toàn bộ Fe (0,15 mol) thành FeCl3 (0,15 × 162,5); 19,05 g nếu coi toàn bộ thành FeCl2 (0,15 × 127); 11,6 g là khối lượng Fe3O4.\nMẹo: Fe3O4 tạo muối Fe(II) : Fe(III) = 1 : 2 trong các acid không có tính oxi hóa (HCl, H2SO4 loãng). Với HNO3 hoặc H2SO4 đặc nóng thì toàn bộ lên Fe(III)."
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
    "explanation": "Bước 1: Fe²⁺ và Fe³⁺ khác nhau ở màu kết tủa hydroxide: Fe(OH)2 màu trắng xanh (nhanh hóa nâu đỏ trong không khí), Fe(OH)3 màu nâu đỏ. Thuốc thử phải cho hiện tượng khác nhau với hai muối.\nBước 2: Dùng NaOH: FeCl2 + 2NaOH → Fe(OH)2↓ (trắng xanh, để lâu hóa nâu đỏ) + 2NaCl; FeCl3 + 3NaOH → Fe(OH)3↓ (nâu đỏ) + 3NaCl. Hiện tượng khác nhau nên phân biệt được hai dung dịch. Có thể dùng thêm dung dịch KMnO4 (mất màu với Fe²⁺), hay K3[Fe(CN)6], KSCN.\nBước 3: Loại trừ. NaCl không phản ứng với cả hai muối (đều chứa Cl⁻ sẵn). HCl cũng không phản ứng với cả hai. Quỳ tím hóa đỏ ở cả hai dung dịch vì cả Fe²⁺ và Fe³⁺ thủy phân tạo môi trường acid, nên không phân biệt được.\nMẹo ghi nhớ: phân biệt Fe²⁺/Fe³⁺ bằng kiềm (màu kết tủa), KSCN (Fe³⁺ cho màu đỏ máu), KMnO4 (Fe²⁺ làm mất màu tím) hoặc Cu (Fe³⁺ làm tan Cu)."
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
    "explanation": "Bước 1: Dạng bài luyện gang: quặng chứa Fe2O3, khử bằng CO. Chuỗi tính: khối lượng Fe2O3 trong quặng → khối lượng Fe lí thuyết → nhân hiệu suất → chia cho hàm lượng Fe trong gang. Phương trình: Fe2O3 + 3CO → 2Fe + 3CO2.\nBước 2: m(Fe2O3) = 1000 × 0,8 = 800 kg, n = 800/160 = 5 kmol nên n(Fe lí thuyết) = 10 kmol, m = 560 kg. Với hiệu suất 90%: m(Fe thực tế) = 560 × 0,9 = 504 kg.\nBước 3: Gang chứa 95% Fe nên m(gang) = 504/0,95 ≈ 530,5 kg, khớp với kết quả 530,5.\nKiểm tra: gang nặng hơn Fe nguyên chất (530,5 > 504), nhỏ hơn Fe lí thuyết 560, hợp lí; ngược lại 530,5 × 0,95 = 504,0 kg Fe.\nLỗi thường gặp: 560 kg là khối lượng Fe lí thuyết; 504 kg là Fe thực tế nhưng quên chuyển sang khối lượng gang (chia 95%); 589,5 kg do quên hiệu suất (560/0,95).\nMẹo: m(gang) = m(Fe)/%Fe, khi đi từ sản phẩm có tạp chất thì chia, khi đi từ nguyên liệu có tạp chất thì nhân. Hiệu suất nhân vào sản phẩm (hoặc chia vào nguyên liệu)."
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
    "explanation": "Bước 1: Cho Fe vào HNO3 loãng: trước tiên Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O; nếu Fe dư thì Fe khử tiếp Fe³⁺: Fe + 2Fe³⁺ → 3Fe²⁺. Do đó, cần so sánh số mol Fe và HNO3 để xác định muối cuối cùng.\nBước 2: n(Fe) = 8,4/56 = 0,15 mol; n(HNO3) = 0,4 mol. Bước đầu: 0,4 mol HNO3 hết, Fe phản ứng 0,4/4 = 0,1 mol, tạo 0,1 mol Fe(NO3)3 và 0,1 mol NO. Fe dư 0,15 - 0,1 = 0,05 mol phản ứng với 0,1 mol Fe³⁺: tạo 0,15 mol Fe²⁺, Fe³⁺ và Fe đều hết.\nBước 3: Dung dịch chỉ chứa Fe(NO3)2: 0,15 mol, M = 180, nên m = 0,15 × 180 = 27 g, khớp với kết quả 27 g.\nKiểm tra bảo toàn N: n(NO3⁻ trong muối) = 0,4 - 0,1 (NO) = 0,3 mol = 2 × 0,15, đúng với Fe(NO3)2 0,15 mol. Kiểm tra electron: Fe nhường 0,15 × 2 = 0,3 mol e, NO nhận 0,1 × 3 = 0,3 mol e, đúng.\nLỗi thường gặp: 36,3 g nếu coi tất cả là Fe(NO3)3 (0,15 × 242); 24,2 g (0,1 mol Fe(NO3)3); 18 g (0,1 mol Fe(NO3)2).\nMẹo: tỉ lệ n(HNO3)/n(Fe) < 4 thì có Fe²⁺; đặt hai muối và dùng bảo toàn electron nếu tỉ lệ nằm giữa 8/3 và 4."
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
    "explanation": "Bước 1: Fe3O4 bị CO khử ở nhiệt độ cao: Fe3O4 + 4CO → 3Fe + 4CO2. Hiệu suất 80% nghĩa là chỉ 80% Fe3O4 phản ứng, 20% còn dư. Chất rắn sau phản ứng gồm Fe sinh ra và Fe3O4 dư.\nBước 2: n(Fe3O4) = 23,2/232 = 0,1 mol. n(Fe3O4 phản ứng) = 0,1 × 0,8 = 0,08 mol; n(Fe3O4 dư) = 0,02 mol (m = 4,64 g). n(Fe) = 3 × 0,08 = 0,24 mol, m(Fe) = 0,24 × 56 = 13,44 g.\nBước 3: Chất rắn = 13,44 + 4,64 = 18,08 g, khớp với kết quả 18,08 g.\nKiểm tra bằng bảo toàn khối lượng: khối lượng giảm bằng khối lượng O bị CO lấy đi: n(O) = 4 × 0,08 = 0,32 mol, m = 5,12 g; 23,2 - 5,12 = 18,08 g, đúng.\nLỗi thường gặp: 16,8 g là Fe khi hiệu suất 100% (3 × 0,1 × 56); 13,44 g nếu quên Fe3O4 dư; 23,2 g là khối lượng ban đầu.\nMẹo: khi khử oxide bằng CO, H2, C thì khối lượng chất rắn giảm đúng bằng khối lượng O đã bị lấy; số mol O mất bằng số mol CO phản ứng (hoặc CO2 sinh ra)."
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
    "explanation": "Bước 1: Cu đứng sau H trong dãy điện hóa (E° = +0,34 V > 0) nên không đẩy được H2 ra khỏi acid mà chỉ tan được trong các acid có tính oxi hóa mạnh (oxi hóa bởi anion: NO3⁻ trong HNO3, SO4²⁻ trong H2SO4 đặc nóng), hoặc khi có thêm O2 và acid.\nBước 2: Với HNO3 loãng: 3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO↑ + 4H2O, nguyên tố N⁺⁵ bị khử thành NO nên Cu tan, dung dịch có màu xanh và khí NO hóa nâu trong không khí. Với H2SO4 đặc nóng: Cu + 2H2SO4 → CuSO4 + SO2 + 2H2O (H2SO4 loãng thì không phản ứng).\nBước 3: Loại trừ. HCl loãng và H2SO4 loãng chỉ có H⁺ là chất oxi hóa yếu, không oxi hóa được Cu. NaOH loãng không có tính oxi hóa và Cu không tạo hydroxide tan nên không phản ứng. Vậy chỉ có HNO3 loãng hòa tan được Cu.\nMẹo ghi nhớ: Cu tan trong HNO3 (loãng, đặc), H2SO4 đặc nóng, muối Fe³⁺ (Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺), hỗn hợp NO3⁻/H⁺. Cu không tan trong HCl loãng, H2SO4 loãng."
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
    "explanation": "Bước 1: CuSO4 khan có màu trắng, còn muối ngậm nước CuSO4·5H2O có màu xanh lam (do ion phức [Cu(H2O)4]²⁺). Sự đổi màu khi hút ẩm là hiện tượng đặc trưng dùng để nhận biết.\nBước 2: Khi gặp nước, CuSO4 khan hấp thụ và kết tinh thành hydrate: CuSO4 + 5H2O → CuSO4·5H2O, màu chuyển từ trắng sang xanh. Phản ứng này rất nhạy nên dùng để phát hiện vết nước trong chất lỏng hữu cơ (ethanol, ether...) hoặc trong dòng khí. Muốn làm khan lại thì nung CuSO4·5H2O ở khoảng 200 °C.\nBước 3: Loại trừ. CO2 và O2 không có phản ứng đặc trưng nào làm CuSO4 khan đổi màu. NH3 khan có thể tạo phức với Cu²⁺ nhưng đó không phải phản ứng dùng để nhận biết khí này (nhận biết NH3 dùng quỳ tím ẩm hoặc HCl đặc).\nMẹo ghi nhớ: \"trắng → xanh = có nước\". Còn CuSO4 khan cũng dùng làm chất hút ẩm. Đề thi hay hỏi cùng với cách dùng CuSO4 khan để chứng minh sản phẩm cháy của hợp chất hữu cơ có nước."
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
    "explanation": "Bước 1: Cu²⁺ tạo kết tủa Cu(OH)2 với base, nhưng Cu(OH)2 lại tan trong NH3 dư do tạo phức amin tan [Cu(NH3)4]²⁺ màu xanh thẫm. Đây là tính chất đặc trưng của Cu²⁺ (tương tự Zn²⁺, Ag⁺).\nBước 2: Nhỏ từ từ NH3: giai đoạn 1: CuSO4 + 2NH3 + 2H2O → Cu(OH)2↓ (xanh lam) + (NH4)2SO4. Giai đoạn 2, NH3 dư: Cu(OH)2 + 4NH3 → [Cu(NH3)4](OH)2 (dung dịch xanh thẫm), kết tủa tan dần. Vậy hiện tượng là kết tủa xanh lam xuất hiện rồi tan tạo dung dịch xanh thẫm.\nBước 3: Loại trừ. Kết tủa trắng không tan là hiện tượng của Al³⁺ hay Zn²⁺ ở giai đoạn đầu hoặc Mg²⁺ (Mg(OH)2 không tan trong NH3 dư), không phải Cu²⁺. Không có hiện tượng là sai vì NH3 là base. Không có khí thoát ra vì phản ứng này không sinh khí.\nMẹo ghi nhớ: Cu(OH)2 xanh lam; tan trong NH3 dư thành phức xanh thẫm, đây là cơ sở của nước Schweizer hòa tan cellulose. Zn(OH)2, Ni(OH)2, AgOH cũng tan trong NH3 dư tạo phức; Al(OH)3, Fe(OH)3, Mg(OH)2 không tan."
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
    "explanation": "Bước 1: Cu + HNO3 loãng cho Cu(NO3)2 và NO. Dùng bảo toàn electron: Cu → Cu²⁺ + 2e; N⁺⁵ + 3e → N⁺² (NO). Số mol e nhường bằng số mol e nhận.\nBước 2: n(Cu) = 9,6/64 = 0,15 mol, nhường 0,15 × 2 = 0,3 mol e. NO nhận 3e mỗi phân tử nên n(NO) = 0,3/3 = 0,1 mol.\nBước 3: V(NO) = 0,1 × 22,4 = 2,24 L (đktc), khớp với kết quả 2,24 L. Theo phương trình 3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O: n(NO) = 2/3 × 0,15 = 0,1 mol, đúng.\nKiểm tra: HNO3 dư nên Cu hết; khối lượng muối Cu(NO3)2 = 0,15 × 188 = 28,2 g; số mol HNO3 phản ứng 8/3 × 0,15 = 0,4 mol.\nLỗi thường gặp: 3,36 L (0,15 mol) nếu dùng tỉ lệ Cu : NO = 1 : 1; 4,48 L (0,2 mol) nếu coi N⁺⁵ chỉ nhận 1,5e; 6,72 L (0,3 mol) nếu coi 1 mol e tạo 1 mol NO (không cân bằng electron).\nMẹo: tỉ lệ nhanh Cu : NO = 3 : 2 (HNO3 loãng), Cu : NO2 = 1 : 2 (HNO3 đặc), Cu : SO2 = 1 : 1 (H2SO4 đặc nóng)."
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
    "explanation": "Bước 1: Cu + 2H2SO4 (đặc, nóng) → CuSO4 + SO2↑ + 2H2O. H2SO4 dư nên Cu hết; n(CuSO4) = n(Cu) theo hệ số 1 : 1.\nBước 2: n(Cu) = 12,8/64 = 0,2 mol, nên n(CuSO4) = 0,2 mol (đồng thời tạo 0,2 mol SO2). M(CuSO4) = 64 + 32 + 64 = 160 g/mol.\nBước 3: m(CuSO4) = 0,2 × 160 = 32 g, khớp với kết quả 32 g.\nKiểm tra bằng bảo toàn electron: Cu nhường 0,4 mol e; SO2 nhận 2e mỗi phân tử nên n(SO2) = 0,2 mol, V = 4,48 L; vậy n(CuSO4) = n(Cu) = 0,2 mol là đúng.\nLỗi thường gặp: 16 g ứng với 0,1 mol (chia đôi theo hệ số 2 của H2SO4); 64 g là nhân đôi; 25,6 g nếu dùng nhầm M(CuSO4) = 128 (0,2 × 128).\nMẹo: n(muối) bằng n(kim loại) khi kim loại chỉ có một muối; chú ý M(CuSO4) = 160, M(CuSO4·5H2O) = 250, M(CuCl2) = 135, M(Cu(NO3)2) = 188."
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
    "explanation": "Bước 1: Tinh thể ngậm nước CuSO4·5H2O khi hòa tan trong nước giải phóng CuSO4; nước kết tinh hòa vào dung môi. Mỗi mol tinh thể chứa 1 mol CuSO4, nên n(CuSO4) = n(tinh thể). Nồng độ C = n/V với V tính bằng lít.\nBước 2: n(CuSO4·5H2O) = 25/250 = 0,1 mol, nên n(CuSO4) = 0,1 mol. Thể tích V = 500 mL = 0,5 L.\nBước 3: C(CuSO4) = 0,1/0,5 = 0,2 M, khớp với kết quả 0,2 M.\nKiểm tra: M(CuSO4·5H2O) = 160 + 5 × 18 = 250, đúng; trong 25 g tinh thể có 16 g CuSO4 (64%), tương ứng 0,1 mol, đúng.\nLỗi thường gặp: 0,1 M nếu chia 0,1 mol cho 1 L (quên đổi 500 mL = 0,5 L); 0,5 M nếu chia nhầm 0,1 cho 0,2; 0,4 M nếu nhân đôi số mol.\nMẹo: nước kết tinh không làm thay đổi số mol muối khan. Cứ 1 mol tinh thể ngậm nước cho 1 mol muối khan; khi cần tính khối lượng dung dịch thì phải cộng cả nước kết tinh vào phần dung môi."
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
    "explanation": "Bước 1: Nhiệt phân Cu(NO3)2: 2Cu(NO3)2 → 2CuO + 4NO2 + O2. Chất rắn còn lại sau khi nhiệt phân hoàn toàn là CuO (NO2 và O2 là khí bay đi). Tỉ lệ n(CuO) = n(Cu(NO3)2).\nBước 2: M(Cu(NO3)2) = 64 + 2 × 62 = 188; n = 18,8/188 = 0,1 mol. Suy ra n(CuO) = 0,1 mol với M = 80.\nBước 3: m(CuO) = 0,1 × 80 = 8 g, khớp với kết quả 8 g.\nKiểm tra bằng bảo toàn khối lượng: khí gồm n(NO2) = 2 × 0,1 = 0,2 mol (9,2 g) và n(O2) = 0,05 mol (1,6 g), tổng 10,8 g; 18,8 - 10,8 = 8 g, đúng.\nLỗi thường gặp: 6,4 g là khối lượng Cu (0,1 × 64); 18,8 g nếu quên phân hủy; 10,8 g là khối lượng hỗn hợp khí NO2 và O2.\nMẹo: nhiệt phân nitrate: kim loại trước Mg cho nitrite + O2; từ Mg đến Cu cho oxide + NO2 + O2; sau Cu cho kim loại + NO2 + O2. Cu(NO3)2 thuộc nhóm giữa nên sản phẩm rắn là CuO."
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
    "explanation": "Bước 1: Hòa tan Fe3O4 trong HCl tạo FeCl2 và FeCl3 theo tỉ lệ 1 : 2: Fe3O4 + 8HCl → FeCl2 + 2FeCl3 + 4H2O. Cu trong dung dịch khử Fe³⁺: Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺. Muối cuối là FeCl2 và CuCl2 (Fe³⁺ hết nếu Cu đủ).\nBước 2: n(Cu) = 6,4/64 = 0,1 mol; n(Fe3O4) = 23,2/232 = 0,1 mol. Fe3O4 cho 0,1 mol FeCl2 và 0,2 mol FeCl3. Cu phản ứng với FeCl3: 0,1 mol Cu cần 0,2 mol FeCl3, vừa đủ, tạo 0,1 mol CuCl2 và 0,2 mol FeCl2.\nBước 3: Muối cuối: FeCl2 = 0,1 + 0,2 = 0,3 mol (m = 38,1 g), CuCl2 = 0,1 mol (m = 13,5 g). Tổng = 38,1 + 13,5 = 51,6 g, khớp với kết quả 51,6 g.\nKiểm tra bằng bảo toàn nguyên tố Cl: n(Cl⁻) = 0,3 × 2 + 0,1 × 2 = 0,8 mol = 8 × 0,1 (HCl phản ứng), đúng.\nLỗi thường gặp: 45,2 g nếu bỏ qua phản ứng của Cu (0,1 mol FeCl2 + 0,2 mol FeCl3); 58,7 g nếu cộng thêm CuCl2 mà không trừ FeCl3 đã phản ứng; 38,1 g chỉ là khối lượng FeCl2.\nMẹo: hỗn hợp Cu và Fe3O4 tỉ lệ 1 : 1 về số mol tan vừa hết trong HCl, đây là tỉ lệ rất hay gặp trong đề thi; nhớ Cu + 2Fe³⁺."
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
    "explanation": "Bước 1: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag. Thanh Cu mất Cu tan và nhận Ag bám vào: m(thanh) = m(ban đầu) - m(Cu tan) + m(Ag bám). Đề cho Ag bám hết vào thanh.\nBước 2: n(AgNO3) = 0,2 × 0,5 = 0,1 mol. Theo phương trình, n(Cu tan) = 0,1/2 = 0,05 mol (m = 3,2 g) và n(Ag) = 0,1 mol (m = 10,8 g).\nBước 3: m(thanh) = 10 - 3,2 + 10,8 = 17,6 g (tăng 7,6 g), khớp với kết quả 17,6 g.\nKiểm tra bằng tăng giảm khối lượng: mỗi mol Cu tan thay bằng 2 mol Ag làm thanh tăng 2 × 108 - 64 = 152 g; 0,05 mol Cu cho tăng 0,05 × 152 = 7,6 g, nên 10 + 7,6 = 17,6 g, đúng.\nLỗi thường gặp: 20,8 g nếu quên Cu đã tan (10 + 10,8); 6,8 g nếu chỉ trừ Cu tan, quên Ag bám (10 - 3,2); 10,8 g chỉ là khối lượng Ag bám.\nMẹo: nhớ \"Cu → 2Ag tăng 152 g/mol Cu\". Phân biệt rõ đề hỏi độ tăng hay khối lượng thanh sau phản ứng."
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
    "explanation": "Bước 1: Cu không tan trong HCl loãng nhưng khi có NO3⁻ thì H⁺ cùng NO3⁻ tạo thành \"HNO3 loãng\" hòa tan được Cu. Phải dùng phương trình ion: 3Cu + 8H⁺ + 2NO3⁻ → 3Cu²⁺ + 2NO + 4H2O, và xác định chất hết trước bằng cách so sánh tỉ lệ n/hệ số.\nBước 2: n(Cu) = 6,4/64 = 0,1 mol; n(NO3⁻) = 0,2 × 0,2 = 0,04 mol; n(H⁺) = 0,2 × 1 = 0,2 mol (Cl⁻ không tham gia). Tỉ lệ n/hệ số: Cu 0,1/3 ≈ 0,0333; H⁺ 0,2/8 = 0,025; NO3⁻ 0,04/2 = 0,02. NO3⁻ có giá trị nhỏ nhất nên hết trước, Cu và H⁺ dư.\nBước 3: n(NO) = n(NO3⁻) = 0,04 mol, V = 0,04 × 22,4 = 0,896 L, khớp với kết quả 0,896 L.\nKiểm tra bằng electron: NO nhận 0,04 × 3 = 0,12 mol e, Cu nhường 0,06 mol Cu × 2 = 0,12 mol e (Cu phản ứng 0,06 mol, còn dư 0,04 mol), đúng.\nLỗi thường gặp: 1,493 L nếu tính theo Cu (0,0667 mol NO); 2,24 L nếu coi NO tỉ lệ 1 : 1 với Cu (0,1 mol); 0,448 L nếu chia đôi 0,04 (0,02 mol).\nMẹo: bài có NO3⁻ trong môi trường H⁺: luôn viết phương trình ion, tính n(NO3⁻), n(H⁺), rồi chọn chất hết theo tỉ lệ nhỏ nhất."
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
    "explanation": "Bước 1: Nhớ quy tắc điền electron (Aufbau): 1s, 2s, 2p, 3s, 3p, 4s, 3d... Với Cr (Z = 24), cấu hình dự kiến theo quy tắc là [Ar]3d⁴4s². Tuy nhiên, thực nghiệm cho thấy có ngoại lệ: một electron 4s chuyển sang 3d.\nBước 2: Giải thích: phân lớp 3d bán bão hòa (3d⁵, mỗi orbital một electron) và phân lớp 4s bán bão hòa (4s¹) có năng lượng thấp hơn, bền hơn cấu hình 3d⁴4s². Do đó cấu hình thực tế của Cr là [Ar]3d⁵4s¹. Từ đó, Cr tạo ion Cr³⁺ có cấu hình [Ar]3d³ (mất 4s¹ và 2 electron 3d).\nBước 3: Loại trừ. [Ar]3d⁴4s² là cấu hình \"theo quy tắc\" nhưng không đúng thực tế. [Ar]3d⁶ có 6 electron ngoài [Ar] (tổng 24 electron) nhưng thiếu 4s, không phải trạng thái cơ bản của Cr (đây là cấu hình của Fe²⁺). [Ar]3d³4s²4p¹ là trạng thái kích thích, không bền, và electron điền vào 4p trước khi 3d chưa đầy là không hợp lí.\nMẹo ghi nhớ: hai ngoại lệ thường gặp ở chương trình là Cr [Ar]3d⁵4s¹ và Cu [Ar]3d¹⁰4s¹ (bán bão hòa và bão hòa của phân lớp d)."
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
    "explanation": "Bước 1: Hợp chất chromium có màu đặc trưng tùy mức oxi hóa: Cr(+3) (ion Cr³⁺) màu xanh lục, Cr(+6) ở dạng chromate CrO4²⁻ màu vàng và dichromate Cr2O7²⁻ màu da cam. Hai ion chromate và dichromate chuyển hóa qua lại tùy pH: 2CrO4²⁻ + 2H⁺ ⇌ Cr2O7²⁻ + H2O.\nBước 2: K2CrO4 phân li thành 2K⁺ và CrO4²⁻, nên dung dịch có màu của ion chromate: vàng. Trong môi trường kiềm, cân bằng chuyển về phía CrO4²⁻ nên dung dịch vàng; trong môi trường acid thì chuyển sang da cam.\nBước 3: Loại trừ. Da cam là màu của ion dichromate Cr2O7²⁻ (dung dịch K2Cr2O7). Xanh lục là màu của Cr³⁺ (CrCl3, Cr2(SO4)3). Tím là màu của ion MnO4⁻ (dung dịch KMnO4).\nMẹo ghi nhớ: \"Vàng chromate, cam dichromate\". Có thể nhớ qua cân bằng: thêm acid thì ra da cam, thêm kiềm thì về vàng, và cả hai đều không phải phản ứng oxi hóa khử (Cr vẫn +6)."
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
    "explanation": "Bước 1: Hydroxide lưỡng tính là hydroxide vừa tác dụng với dung dịch acid, vừa tác dụng với dung dịch kiềm mạnh. Ở chương trình phổ thông, các hydroxide lưỡng tính thường gặp là Al(OH)3, Zn(OH)2, Cr(OH)3 và Be(OH)2, Sn(OH)2, Pb(OH)2.\nBước 2: Cr(OH)3 (kết tủa xanh xám) thể hiện cả hai tính chất. Với acid: Cr(OH)3 + 3HCl → CrCl3 + 3H2O. Với kiềm: Cr(OH)3 + NaOH → NaCrO2 + 2H2O (hoặc Cr(OH)3 + NaOH → Na[Cr(OH)4]). Vậy Cr(OH)3 là hydroxide lưỡng tính.\nBước 3: Loại trừ. NaOH là base mạnh, không có tính acid. Fe(OH)3 và Mg(OH)2 đều là base, tan trong acid nhưng không tan trong kiềm dư. Cr(OH)2 thì là base còn CrO3 là oxide acid; Cr2O3 lưỡng tính.\nMẹo ghi nhớ: \"Al, Zn, Cr, Be, Sn, Pb\" là các kim loại có hydroxide lưỡng tính; trong đó chỉ Cr(OH)3 (không phải Cr(OH)2) là lưỡng tính của chromium."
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
    "explanation": "Bước 1: Cân bằng chromate - dichromate: 2CrO4²⁻ (vàng) + 2H⁺ ⇌ Cr2O7²⁻ (da cam) + H2O. Dùng nguyên lí Le Chatelier: tăng nồng độ một chất ở vế trái thì cân bằng chuyển dịch theo chiều làm giảm chất đó.\nBước 2: Thêm H2SO4 loãng làm tăng [H⁺], cân bằng chuyển dịch theo chiều thuận (tạo Cr2O7²⁻), nên dung dịch chuyển từ vàng sang da cam. Ngược lại, nếu thêm kiềm (OH⁻ lấy H⁺) thì cân bằng chuyển về chiều nghịch, dung dịch trở lại màu vàng.\nBước 3: Loại trừ. Màu xanh lục là của Cr³⁺, chỉ xuất hiện khi Cr(+6) bị khử (ví dụ bởi Fe²⁺, SO2, ethanol); thêm H2SO4 loãng không phải phản ứng oxi hóa khử, Cr vẫn ở +6. Dung dịch không mất màu vì cả hai ion đều có màu. Không có kết tủa trắng vì K⁺, SO4²⁻, CrO4²⁻ và Cr2O7²⁻ đều tan.\nMẹo ghi nhớ: acid → da cam (dichromate), base → vàng (chromate). Đề thi thường hỏi chiều ngược lại (thêm NaOH vào dung dịch K2Cr2O7 thì chuyển sang màu vàng)."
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
    "explanation": "Bước 1: Cr2O7²⁻ trong môi trường acid là chất oxi hóa mạnh, bị khử về Cr³⁺ (xanh lục): Cr2O7²⁻ + 14H⁺ + 6e → 2Cr³⁺ + 7H2O. Fe²⁺ bị oxi hóa thành Fe³⁺: Fe²⁺ → Fe³⁺ + 1e. Dùng bảo toàn electron để tìm tỉ lệ.\nBước 2: Cân bằng: Cr2O7²⁻ nhận 6e, Fe²⁺ nhường 1e nên Fe²⁺ : Cr2O7²⁻ = 6 : 1. Phương trình: K2Cr2O7 + 6FeSO4 + 7H2SO4 → Cr2(SO4)3 + 3Fe2(SO4)3 + K2SO4 + 7H2O. n(K2Cr2O7) = 0,06/6 = 0,01 mol.\nBước 3: V = n/C = 0,01/0,1 = 0,1 L = 100 mL, khớp với kết quả 100.\nKiểm tra bằng electron: Fe²⁺ nhường 0,06 mol e; K2Cr2O7 nhận 6 × 0,01 = 0,06 mol e, đúng.\nLỗi thường gặp: 200 mL ứng với 0,02 mol (chia cho 3, nhầm số electron); 600 mL ứng với 0,06 mol (coi tỉ lệ 1 : 1); 50 mL ứng với 0,005 mol (chia cho 12).\nMẹo: chuẩn độ Fe²⁺ bằng K2Cr2O7: n(Fe²⁺) = 6n(K2Cr2O7). So sánh với KMnO4: n(Fe²⁺) = 5n(KMnO4). Nhớ số electron nhận: Cr2O7²⁻ là 6 (hai Cr, mỗi Cr nhận 3), MnO4⁻ là 5."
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
    "explanation": "Bước 1: KMnO4 oxi hóa HCl đặc tạo Cl2 ở nhiệt độ thường: 2KMnO4 + 16HCl → 2KCl + 2MnCl2 + 5Cl2 + 8H2O (đây là cách điều chế Cl2 trong phòng thí nghiệm). Chất oxi hóa là KMnO4 (Mn⁺⁷ → Mn²⁺), chất khử là HCl (Cl⁻ → Cl2).\nBước 2: n(KMnO4) = 15,8/158 = 0,1 mol. Theo phương trình, 2 mol KMnO4 cho 5 mol Cl2 nên n(Cl2) = (5/2) × 0,1 = 0,25 mol.\nBước 3: V(Cl2) = 0,25 × 22,4 = 5,6 L (đktc), khớp với kết quả 5,6 L.\nKiểm tra bằng electron: Mn⁺⁷ + 5e → Mn²⁺ nhận 0,5 mol e; mỗi Cl2 nhường 2e nên n(Cl2) = 0,5/2 = 0,25 mol, đúng.\nLỗi thường gặp: 2,8 L ứng với 0,125 mol (chia đôi nữa); 11,2 L ứng với 0,5 mol (nhân đôi, coi 1 KMnO4 cho 5 Cl2); 3,36 L ứng với 0,15 mol do nhầm hệ số.\nMẹo: nhớ n(Cl2) = 2,5n(KMnO4) và số HCl cần dùng n(HCl) = 8n(KMnO4); trong đó chỉ 5/8 số mol HCl đóng vai trò chất khử, 3/8 còn lại làm môi trường tạo muối KCl và MnCl2."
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
    "explanation": "Bước 1: Nhiệt phân KMnO4 (trên 200 °C) là phương pháp điều chế O2 trong phòng thí nghiệm: 2KMnO4 → K2MnO4 + MnO2 + O2↑. Hệ số cho thấy 2 mol KMnO4 chỉ sinh ra 1 mol O2.\nBước 2: n(KMnO4) = 31,6/158 = 0,2 mol. Theo phương trình, n(O2) = n(KMnO4)/2 = 0,1 mol.\nBước 3: V(O2) = 0,1 × 22,4 = 2,24 L (đktc), khớp với kết quả 2,24 L.\nKiểm tra bằng bảo toàn khối lượng: n(K2MnO4) = n(MnO2) = 0,1 mol, m = 0,1 × 197 + 0,1 × 87 = 19,7 + 8,7 = 28,4 g; m(O2) = 0,1 × 32 = 3,2 g; 28,4 + 3,2 = 31,6 g, đúng.\nLỗi thường gặp: 4,48 L ứng với 0,2 mol (quên chia 2, coi tỉ lệ 1 : 1); 1,12 L ứng với 0,05 mol (chia 4); 3,36 L ứng với 0,15 mol.\nMẹo: KMnO4 → 1/2 O2 trên mỗi mol; đối chiếu KClO3 → 3/2 O2 và H2O2 → 1/2 O2 để không lẫn tỉ lệ khi giải bài điều chế O2."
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
    "explanation": "Bước 1: Nhiệt nhôm: Al khử oxide của kim loại kém hoạt động hơn ở nhiệt độ cao: Cr2O3 + 2Al → Al2O3 + 2Cr. Tỉ lệ n(Cr) = 2n(Cr2O3), vì mỗi phân tử Cr2O3 chứa 2 nguyên tử Cr. Hiệu suất nhân vào sản phẩm thu được.\nBước 2: n(Cr2O3) = 15,2/152 = 0,1 mol. n(Cr lí thuyết) = 2 × 0,1 = 0,2 mol, m = 0,2 × 52 = 10,4 g.\nBước 3: Hiệu suất 80%: m(Cr thực tế) = 10,4 × 0,8 = 8,32 g, khớp với kết quả 8,32 g.\nKiểm tra: Cr chiếm 104/152 ≈ 68,4% khối lượng Cr2O3, nên lí thuyết 15,2 × 0,684 = 10,4 g, đúng.\nLỗi thường gặp: 10,4 g nếu quên hiệu suất; 13,0 g nếu chia cho hiệu suất (10,4/0,8); 5,2 g nếu quên hệ số 2 (chỉ tính 0,1 mol Cr).\nMẹo: Cr điều chế bằng nhiệt nhôm: Cr2O3 + 2Al → 2Cr + Al2O3; nhớ Al dư và khối lượng Al thực tế còn tùy đề bài hỏi. Bài tương tự: Fe2O3 + 2Al → 2Fe + Al2O3."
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
    "explanation": "Bước 1: Cr³⁺ phản ứng với OH⁻ theo hai giai đoạn vì Cr(OH)3 lưỡng tính. Giai đoạn 1: Cr³⁺ + 3OH⁻ → Cr(OH)3↓ (kết tủa cực đại). Giai đoạn 2: Cr(OH)3 + OH⁻ → CrO2⁻ + 2H2O (tan kết tủa). Muốn kết tủa tan hoàn toàn, cộng lượng NaOH của hai giai đoạn.\nBước 2: n(CrCl3) = 0,1 × 1 = 0,1 mol. Giai đoạn 1 cần n(NaOH) = 3 × 0,1 = 0,3 mol, thu 0,1 mol Cr(OH)3. Giai đoạn 2 cần n(NaOH) = 0,1 mol để hòa tan 0,1 mol Cr(OH)3.\nBước 3: Tổng n(NaOH) = 0,3 + 0,1 = 0,4 mol, V = 0,4/1 = 0,4 L = 400 mL, khớp với kết quả 400.\nKiểm tra: tổng quát cần 4 mol OH⁻ cho 1 mol Cr³⁺ (Cr³⁺ + 4OH⁻ → CrO2⁻ + 2H2O): 4 × 0,1 = 0,4 mol, đúng.\nLỗi thường gặp: 300 mL chỉ đủ tạo kết tủa cực đại (mới là giai đoạn 1); 100 mL và 200 mL là không đủ để tạo hết kết tủa, chưa nói đến việc hòa tan.\nMẹo: dạng Al³⁺ hoặc Cr³⁺ + OH⁻: lượng OH⁻ tối thiểu để kết tủa tan hết là 4n(M³⁺), lượng OH⁻ để kết tủa cực đại là 3n(M³⁺). Chú ý đề nói \"tối thiểu\" (đúng vừa đủ tan hết)."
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
    "explanation": "Bước 1: Trong phản ứng K2Cr2O7 + 14HCl → 2KCl + 2CrCl3 + 3Cl2 + 7H2O, Cr⁺⁶ bị khử về Cr⁺³ nên K2Cr2O7 là chất oxi hóa. HCl vừa là chất khử (chỉ những Cl⁻ tạo thành Cl2) vừa là môi trường acid (Cl⁻ tạo muối KCl và CrCl3, số oxi hóa không đổi).\nBước 2: n(K2Cr2O7) = 29,4/294 = 0,1 mol. Theo phương trình, 0,1 mol K2Cr2O7 phản ứng với 1,4 mol HCl và tạo 0,3 mol Cl2. Mỗi phân tử Cl2 chứa 2 nguyên tử Cl lấy từ 2 HCl, nên n(HCl bị oxi hóa) = 2 × 0,3 = 0,6 mol.\nBước 3: Số mol HCl đóng vai trò chất khử là 0,6 mol, khớp với kết quả 0,6 mol. Phần còn lại 1,4 - 0,6 = 0,8 mol HCl làm môi trường (tạo 0,2 mol KCl và 0,6 mol CrCl3 chứa 0,8 mol Cl⁻).\nKiểm tra bằng electron: K2Cr2O7 nhận 0,6 mol e; HCl nhường 1e mỗi Cl⁻, nên cần 0,6 mol HCl bị oxi hóa, đúng.\nLỗi thường gặp: 1,4 mol là tổng số mol HCl phản ứng; 0,3 mol là số mol Cl2; 0,7 mol chia đôi tổng HCl.\nMẹo: số mol HCl chất khử = số mol electron nhận của chất oxi hóa (mỗi Cl⁻ nhường 1e) = 6n(K2Cr2O7)."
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
    "explanation": "Bước 1: Phức chất gồm ion trung tâm (thường là cation kim loại chuyển tiếp) liên kết với các phối tử bằng liên kết cho - nhận, tạo ion phức nằm trong ngoặc vuông (cầu trong). Số phối trí là số liên kết σ giữa ion trung tâm và các phối tử.\nBước 2: Trong [Cu(NH3)4]²⁺, ion trung tâm là Cu²⁺, phối tử là NH3. Mỗi phân tử NH3 là phối tử một càng: nguyên tử N có một cặp electron tự do và chỉ tạo một liên kết cho - nhận với Cu²⁺. Có 4 phân tử NH3 nên có 4 liên kết, số phối trí của Cu²⁺ là 4. Điện tích của phức: +2 + 4 × 0 = +2.\nBước 3: Loại trừ. Giá trị 2 hay 6 không khớp với số phân tử NH3 trong công thức (chú ý 6 là số phối trí thường gặp của Fe²⁺, Co³⁺ trong phức bát diện, còn Cu²⁺ trong amin là 4). Giá trị 1 sai vì có tới 4 liên kết cho - nhận.\nMẹo ghi nhớ: với phối tử một càng (NH3, H2O, Cl⁻, CN⁻) thì số phối trí bằng số phối tử; với phối tử hai càng (en, C2O4²⁻) thì phải nhân đôi."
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
    "explanation": "Bước 1: Trong ion phức, tổng điện tích của ion phức bằng số oxi hóa của ion trung tâm cộng tổng điện tích của các phối tử. Phối tử CN⁻ mang điện tích -1. Phối tử trung hòa như NH3, H2O có điện tích 0.\nBước 2: Gọi x là số oxi hóa của Fe trong [Fe(CN)6]⁴⁻. Có 6 phối tử CN⁻ nên tổng điện tích phối tử là 6 × (-1) = -6. Phương trình: x + (-6) = -4, suy ra x = +2. Vậy ion trung tâm là Fe²⁺ (hexacyanoferrate(II), ferrocyanide).\nBước 3: Loại trừ. +3 là số oxi hóa của Fe trong [Fe(CN)6]³⁻ (hexacyanoferrate(III), ferricyanide). Các giá trị +4 và +6 không phải mức oxi hóa phổ biến của sắt trong phức xianua này (Fe có +6 chỉ ở ferrate FeO4²⁻).\nKiểm tra: x - 6 = -4 nên x = 2; thử lại với [Fe(CN)6]³⁻: x - 6 = -3, nên x = +3, hợp lí.\nMẹo ghi nhớ: K4[Fe(CN)6] (muối vàng máu, Fe²⁺) cho kết tủa xanh Prussian với Fe³⁺, còn K3[Fe(CN)6] (muối đỏ máu, Fe³⁺) cho kết tủa xanh Turnbull với Fe²⁺."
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
    "explanation": "Bước 1: Phối tử là phân tử hoặc ion có cặp electron tự do (hoặc electron π) để \"cho\" vào orbital trống của ion trung tâm, tạo liên kết cho - nhận. Không có cặp electron tự do thì không thể liên kết như vậy.\nBước 2: Xét từng chất. NH3 có một cặp electron tự do trên N nên là phối tử phổ biến ([Cu(NH3)4]²⁺, [Ag(NH3)2]⁺). H2O có hai cặp electron tự do trên O nên cũng là phối tử ([Cu(H2O)6]²⁺). Cl⁻ có bốn cặp electron tự do nên là phối tử ([CuCl4]²⁻, [AgCl2]⁻). CH4 có tất cả bốn cặp electron của C đều dùng liên kết C-H, không còn cặp electron tự do nên không thể làm phối tử.\nBước 3: Do đó chất không thể đóng vai trò phối tử là CH4.\nMẹo ghi nhớ: tìm trong công thức electron nguyên tử có cặp electron tự do (N, O, S, halogen). Các phối tử phổ biến: H2O, NH3, Cl⁻, Br⁻, CN⁻, OH⁻, SCN⁻, en. Hydrocarbon no như CH4 không có cặp electron tự do nên không làm phối tử."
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
    "explanation": "Bước 1: Hợp chất phức [Co(NH3)6]Cl3 gồm cầu trong (ion phức, trong ngoặc vuông) và cầu ngoài (các ion Cl⁻ tự do bên ngoài). Khi hòa tan, cầu ngoài phân li ra ion, cầu trong giữ nguyên ion phức: [Co(NH3)6]Cl3 → [Co(NH3)6]³⁺ + 3Cl⁻.\nBước 2: Điện tích ion phức bằng giá trị đối của tổng điện tích cầu ngoài, tức +3 (vì có 3 Cl⁻). Kiểm tra bằng cách tính từ thành phần: ion trung tâm Co³⁺ (+3) và 6 phối tử NH3 trung hòa (0) cho điện tích +3, đúng. Số phối trí là số liên kết của ion trung tâm với phối tử: 6 phân tử NH3 một càng nên số phối trí là 6.\nBước 3: Loại trừ. +6 và 3 là hoán đổi sai giữa số phối tử và điện tích. Điện tích 0 sai vì phức phải mang điện +3 để cân bằng 3 ion Cl⁻ cầu ngoài. Số phối trí 3 sai vì có 6 phân tử NH3 liên kết với Co³⁺ (3 là số ion Cl⁻ cầu ngoài).\nMẹo ghi nhớ: điện tích ion phức = điện tích ion trung tâm + điện tích phối tử, và đối lập với tổng điện tích cầu ngoài trong một hợp chất trung hòa."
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
    "explanation": "Bước 1: Phối tử hai càng như en (ethylenediamine, H2N-CH2-CH2-NH2) có hai nguyên tử N mang cặp electron tự do, mỗi nguyên tử N tạo một liên kết cho - nhận với ion trung tâm. Do đó mỗi phân tử en chiếm hai vị trí phối trí và tạo vòng 5 cạnh với ion trung tâm.\nBước 2: Số phối trí = số phối tử × số càng của mỗi phối tử. Trong [Ni(en)3]²⁺ có 3 phân tử en, mỗi phân tử là hai càng, nên số phối trí của Ni²⁺ = 3 × 2 = 6. Phức có cấu trúc bát diện, điện tích +2 (en trung hòa).\nBước 3: Loại trừ. Giá trị 3 chỉ là số phối tử, không phải số phối trí, vì mỗi en tạo hai liên kết chứ không phải một. Các giá trị 2 và 8 không khớp với cấu tạo: 3 phối tử hai càng cho đúng 6 liên kết, không thể là 2 hay 8.\nMẹo ghi nhớ: số phối trí bằng số nguyên tử cho electron (donor atom) trong sự liên kết với ion trung tâm. Các phối tử hai càng thường gặp là en và oxalate C2O4²⁻ (ví dụ [Fe(C2O4)3]³⁻ có số phối trí 6)."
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
    "explanation": "Bước 1: Muối phức K3[Fe(CN)6] gồm cầu ngoài K⁺ và cầu trong là ion phức [Fe(CN)6]³⁻. Khi tan trong nước, muối phân li hoàn toàn ở mức cầu ngoài, còn ion phức rất bền nên không phân li tiếp thành Fe³⁺ và CN⁻ (đề cho thế). Ion phức được tính là một ion duy nhất.\nBước 2: Phương trình phân li: K3[Fe(CN)6] → 3K⁺ + [Fe(CN)6]³⁻. Từ 0,1 mol muối thu được n(K⁺) = 3 × 0,1 = 0,3 mol và n([Fe(CN)6]³⁻) = 0,1 mol.\nBước 3: Tổng số mol ion = 0,3 + 0,1 = 0,4 mol, khớp với kết quả 0,4 mol.\nKiểm tra bảo toàn điện tích: 0,3 mol K⁺ mang +0,3 mol điện tích; 0,1 mol [Fe(CN)6]³⁻ mang -0,3 mol điện tích, dung dịch trung hòa, đúng.\nLỗi thường gặp: 1,0 mol nếu coi ion phức phân li hết thành Fe³⁺ và 6CN⁻ (0,3 + 0,1 + 0,6); 0,1 mol hoặc 0,3 mol chỉ là số mol của một loại ion.\nMẹo: coi ion phức là một đơn vị khi đếm ion; chỉ cầu ngoài mới phân li. Do đó dung dịch K3[Fe(CN)6] không cho kết tủa Fe(OH)3 với NaOH (vì Fe³⁺ nằm trong phức bền)."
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
    "explanation": "Bước 1: Cu(OH)2 tan trong NH3 dư tạo phức amin xanh thẫm: Cu(OH)2 + 4NH3 → [Cu(NH3)4](OH)2. Tỉ lệ n(NH3) = 4n(Cu(OH)2), vì số phối trí của Cu²⁺ là 4 và mỗi NH3 là phối tử một càng. Thể tích V = n/C.\nBước 2: n(Cu(OH)2) = 9,8/98 = 0,1 mol. n(NH3) tối thiểu = 4 × 0,1 = 0,4 mol.\nBước 3: V(dung dịch NH3 2M) = 0,4/2 = 0,2 L = 200 mL, khớp với kết quả 200 mL.\nKiểm tra: 200 mL dung dịch 2M chứa 0,2 × 2 = 0,4 mol NH3 là đúng với tỉ lệ 4 : 1.\nLỗi thường gặp: 100 mL ứng với 0,2 mol NH3 (coi tỉ lệ 1 : 2 như phức [Ag(NH3)2]⁺); 400 mL ứng với 0,8 mol (nhân đôi); 50 mL ứng với 0,1 mol NH3 (coi tỉ lệ 1 : 1).\nMẹo: nhớ tỉ lệ NH3 hòa tan: Cu(OH)2 cần 4 NH3, Zn(OH)2 cần 4 NH3, AgCl cần 2 NH3. Bài \"thể tích tối thiểu\" tức là đúng bằng tỉ lệ phản ứng, không dư."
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
    "explanation": "Bước 1: Cho NH3 dư vào dung dịch CuSO4: ban đầu tạo Cu(OH)2 xanh lam, sau đó tan thành phức [Cu(NH3)4]²⁺ xanh thẫm. Phản ứng tổng: CuSO4 + 4NH3 → [Cu(NH3)4]SO4. Mỗi mol CuSO4 cho 1 mol muối phức, vì ion Cu²⁺ chuyển hết vào phức (SO4²⁻ giữ nguyên).\nBước 2: n(CuSO4) = 0,1 × 0,5 = 0,05 mol, nên n([Cu(NH3)4]SO4) = 0,05 mol. M = 64 + 4 × 17 + 96 = 228 g/mol.\nBước 3: m = 0,05 × 228 = 11,4 g, khớp với kết quả 11,4 g.\nKiểm tra bằng bảo toàn khối lượng: m(CuSO4) = 0,05 × 160 = 8 g; m(NH3) = 0,2 × 17 = 3,4 g; 8 + 3,4 = 11,4 g, đúng.\nLỗi thường gặp: 8,0 g là khối lượng CuSO4 ban đầu (quên NH3 gắn vào phức); 22,8 g là nhân đôi; 5,7 g là chia đôi.\nMẹo: khối lượng muối phức = khối lượng muối đầu + khối lượng NH3 gắn vào (m(NH3) = 4 × 17 × n). Nhớ khối lượng mol [Cu(NH3)4]SO4 là 228, [Ag(NH3)2]Cl là 177,5."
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
    "explanation": "Bước 1: Theo thuyết Werner, phức chất gồm cầu trong (ion phức) và cầu ngoài (ion tự do). Chỉ Cl⁻ ở cầu ngoài mới bị Ag⁺ kết tủa thành AgCl; Cl⁻ làm phối tử trong cầu trong liên kết cho - nhận với ion trung tâm nên không kết tủa. Số phối trí của Co³⁺ là 6, nên tổng số phối tử (NH3 và Cl⁻ trong cầu trong) là 6.\nBước 2: 0,1 mol hợp chất cho 0,2 mol AgCl, tức mỗi mol hợp chất có 2 mol Cl⁻ cầu ngoài. Trong CoCl3·5NH3 có 3 Cl, vậy 3 - 2 = 1 Cl⁻ nằm ở cầu trong. Cầu trong gồm Co³⁺, 5 NH3 và 1 Cl⁻ (tổng 6 phối tử, đúng số phối trí 6): [Co(NH3)5Cl]Cl2. Điện tích phức +3 - 1 = +2, cân bằng 2Cl⁻ cầu ngoài.\nBước 3: Loại trừ. [Co(NH3)5]Cl3 chỉ có số phối trí 5 và cho 3 mol AgCl. [Co(NH3)5Cl2]Cl có 7 phối tử (vượt số phối trí 6) và chỉ cho 1 mol AgCl. [Co(NH3)5Cl3] có 8 phối tử và không phân li ion.\nMẹo ghi nhớ: số mol AgCl tạo ra = số Cl⁻ cầu ngoài; số Cl phối tử = tổng số Cl - số AgCl; số phối tử = số phối trí. Đây là phương pháp Werner xác định công thức phức bằng AgNO3."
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
    "explanation": "Bước 1: AgCl tan trong dung dịch NH3 nhờ tạo phức bền: AgCl + 2NH3 → [Ag(NH3)2]Cl, trong dung dịch phân li thành [Ag(NH3)2]⁺ và Cl⁻. Một mol AgCl cho một mol ion phức (Ag⁺ nằm gọn trong phức, tỉ lệ 1 : 1).\nBước 2: n(AgCl) = 28,7/143,5 = 0,2 mol, nên n([Ag(NH3)2]⁺) = 0,2 mol (đồng thời dùng 0,4 mol NH3). Thể tích dung dịch V = 500 mL = 0,5 L.\nBước 3: Nồng độ [Ag(NH3)2]⁺ = 0,2/0,5 = 0,4 M, khớp với kết quả 0,4 M.\nKiểm tra: nồng độ Cl⁻ cũng là 0,4 M (cùng số mol 0,2 mol), nên dung dịch trung hòa điện, đúng.\nLỗi thường gặp: 0,2 M nếu lấy số mol chia cho 1 L thay vì 0,5 L; 0,8 M nếu nhân đôi số mol; 0,1 M nếu chia nhầm 0,2 cho 2 L hoặc lấy một nửa số mol.\nMẹo: AgCl tan trong NH3 loãng còn AgBr tan ít (cần NH3 đặc) và AgI không tan; đây cũng là cách phân biệt kết tủa halide bạc. Chú ý đổi mL sang L khi tính nồng độ."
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
    "explanation": "Bước 1: Hiệu ứng nhà kính là hiện tượng các khí trong khí quyển hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra, giữ nhiệt và làm Trái Đất nóng lên. Các khí nhà kính chính: CO2, CH4, N2O, hơi nước, CFC.\nBước 2: Trong các khí đã cho, CO2 là nguyên nhân chính của hiệu ứng nhà kính do nồng độ lớn và tăng nhanh nhờ hoạt động của con người: đốt than, dầu, khí tự nhiên, phá rừng, sản xuất xi măng. Phân tử CO2 có các dao động làm hấp thụ tia hồng ngoại nên giữ nhiệt trong khí quyển.\nBước 3: Loại trừ. N2, O2 và Ar chiếm hơn 99% khí quyển nhưng là phân tử hai nguyên tử đồng nhất (hoặc khí hiếm đơn nguyên tử) không hấp thụ bức xạ hồng ngoại đáng kể nên không gây hiệu ứng nhà kính.\nMẹo ghi nhớ: hiệu ứng nhà kính ↔ CO2 (và CH4); mưa acid ↔ SO2, NOx; thủng tầng ozone ↔ CFC. Giảm phát thải bằng năng lượng sạch, trồng rừng, tiết kiệm năng lượng."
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
    "explanation": "Bước 1: Mưa acid là mưa có pH < 5,6 (nước mưa bình thường có pH khoảng 5,6 do hòa tan CO2). Nguyên nhân chính là các khí SO2 và NOx (NO, NO2) thải ra từ đốt nhiên liệu hóa thạch, nung quặng sulfide, khí thải xe cộ.\nBước 2: Cơ chế với SO2: SO2 + 1/2O2 → SO3 (xúc tác bụi kim loại, ánh sáng); SO3 + H2O → H2SO4. Với NOx: 4NO2 + O2 + 2H2O → 4HNO3. Các acid mạnh H2SO4 và HNO3 hòa tan trong nước mưa làm pH giảm mạnh, gây ăn mòn công trình, hại cây trồng, acid hóa đất và nước.\nBước 3: Loại trừ. CO2 chỉ hòa tan tạo H2CO3 yếu, làm pH nước mưa khoảng 5,6, không phải mưa acid, và CO2 liên quan đến hiệu ứng nhà kính. N2 và He trơ về mặt hóa học ở khí quyển nên không tạo acid.\nMẹo ghi nhớ: mưa acid ↔ SO2, NO2 (acid mạnh); hiệu ứng nhà kính ↔ CO2, CH4. Than đá chứa lưu huỳnh khi cháy sinh SO2, vì vậy cần khử lưu huỳnh trong khí thải (sữa vôi, đá vôi)."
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
    "explanation": "Bước 1: Tầng ozone ở độ cao khoảng 20–30 km hấp thụ phần lớn tia cực tím (UV) có hại từ Mặt Trời. Một số chất do con người thải ra phá hủy ozone, làm tầng ozone mỏng đi (\"lỗ thủng ozone\").\nBước 2: CFC (chlorofluorocarbon, như CCl2F2, CCl3F, từng dùng trong tủ lạnh, điều hòa, bình xịt) bền ở tầng thấp, lên đến tầng bình lưu bị tia UV phân hủy giải phóng nguyên tử Cl: CCl2F2 → CClF2· + Cl·. Nguyên tử Cl xúc tác phá hủy O3: Cl + O3 → ClO + O2; ClO + O → Cl + O2. Một nguyên tử Cl phá được hàng nghìn phân tử O3 nên CFC là nguyên nhân chủ yếu.\nBước 3: Loại trừ. CO2 gây hiệu ứng nhà kính, không phá tầng ozone. N2 là khí trơ chiếm 78% khí quyển. H2O (hơi nước) cũng không phá hủy tầng ozone ở mức đáng kể. Nghị định thư Montreal (1987) đã hạn chế sản xuất CFC.\nMẹo ghi nhớ: CFC ↔ thủng tầng ozone; CO2, CH4 ↔ nóng lên toàn cầu; SO2, NO2 ↔ mưa acid. Chất thay thế CFC là HFC, HCFC ít hoặc không chứa Cl."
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
    "explanation": "Bước 1: Muốn loại ion kim loại nặng (Hg²⁺, Pb²⁺, Cd²⁺, Cu²⁺, Zn²⁺...) khỏi nước thải, cần chuyển chúng thành chất không tan (kết tủa) rồi lọc bỏ. Các hydroxide, sulfide, carbonate của kim loại nặng thường rất ít tan.\nBước 2: Dùng dung dịch Na2S: Pb²⁺ + S²⁻ → PbS↓ (đen); Hg²⁺ + S²⁻ → HgS↓ (đen hoặc đỏ). Các sulfide này có tích số tan rất nhỏ nên ion kim loại nặng bị tách gần như hoàn toàn khỏi nước. Cũng có thể kết tủa bằng nước vôi dưới dạng hydroxide ở pH thích hợp.\nBước 3: Loại trừ. NaCl và KNO3 chỉ cung cấp ion Na⁺, K⁺, Cl⁻, NO3⁻ không tạo kết tủa hữu hiệu với Hg²⁺ hay Pb²⁺ (PbCl2 chỉ ít tan ở nước lạnh và tan khá nhiều ở nước nóng và Hg²⁺ không kết tủa với Cl⁻). Khí Cl2 là chất oxi hóa dùng khử trùng, không loại ion kim loại nặng mà còn có thể sinh chất độc.\nMẹo ghi nhớ: tách ion kim loại nặng = kết tủa sulfide (S²⁻) hoặc hydroxide (OH⁻ từ nước vôi); xử lí khí thải SO2 thì dùng sữa vôi; xử lí nước giàu N, P thì dùng sinh học."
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
    "explanation": "Bước 1: Dùng khối lượng S trong than, rồi bảo toàn nguyên tố lưu huỳnh: S + O2 → SO2, nên n(SO2) = n(S). Hàm lượng 0,8% cần đổi thành 0,008 trước khi nhân với 1000 kg than.\nBước 2: m(S) = 1000 × 0,008 = 8 kg, nên n(S) = 8/32 = 0,25 kmol. n(SO2) = 0,25 kmol, M(SO2) = 64.\nBước 3: m(SO2) = 0,25 × 64 = 16 kg, khớp với kết quả 16 kg.\nKiểm tra: khối lượng SO2 gấp đúng 2 lần khối lượng S (64/32 = 2), nên 8 kg S cho 16 kg SO2.\nLỗi thường gặp: 8 kg là khối lượng S (quên O2 kết hợp); 32 kg nếu nhân đôi lần nữa (dùng 64/16 hoặc 2 × 16); 12,8 kg ứng với 0,2 kmol, do tính sai hàm lượng S hoặc số mol.\nMẹo: S → SO2 làm khối lượng tăng gấp đôi; 1 tấn than chứa 1% S thì thải ra 20 kg SO2. Dùng kmol với kg để khỏi phải đổi đơn vị."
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
    "explanation": "Bước 1: Phương pháp khử SO2 trong khí thải bằng sữa vôi: SO2 + Ca(OH)2 → CaSO3↓ + H2O, tỉ lệ 1 : 1. \"Tối thiểu\" nghĩa là dùng đúng theo tỉ lệ phản ứng, không dư.\nBước 2: n(SO2) = 6,4/64 = 0,1 kmol. Theo phương trình, n(Ca(OH)2) = n(SO2) = 0,1 kmol. M(Ca(OH)2) = 40 + 2 × 17 = 74.\nBước 3: m(Ca(OH)2) = 0,1 × 74 = 7,4 kg, khớp với kết quả 7,4 kg.\nKiểm tra bằng bảo toàn khối lượng: tạo 0,1 kmol CaSO3 (M = 120) = 12 kg và 0,1 kmol H2O = 1,8 kg; 6,4 + 7,4 = 13,8 kg, đúng bằng 12 + 1,8.\nLỗi thường gặp: 3,7 kg ứng với 0,05 kmol (chia đôi); 14,8 kg ứng với 0,2 kmol (nhân đôi); 6,4 kg chỉ là khối lượng SO2, không phải khối lượng Ca(OH)2.\nMẹo: SO2 + Ca(OH)2 tạo CaSO3 (tỉ lệ 1 : 1); nếu SO2 dư thì CaSO3 tan thành Ca(HSO3)2 (tỉ lệ 2 : 1). Trong công nghiệp thường oxi hóa tiếp CaSO3 thành CaSO4 (thạch cao)."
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
    "explanation": "Bước 1: Phú dưỡng là hiện tượng nước hồ, ao, sông chậm chảy có nồng độ dinh dưỡng (nitrogen, phosphorus) quá cao, làm tảo và thực vật phù du phát triển bùng nổ.\nBước 2: Nguyên nhân chủ yếu: nước thải nông nghiệp (phân bón N, P), nước thải sinh hoạt (chất tẩy rửa chứa phosphate), chăn nuôi chứa dư thừa muối nitrate NO3⁻ và phosphate PO4³⁻. Tảo bùng phát che kín mặt nước, ngăn ánh sáng xuống tầng dưới; khi tảo chết, vi sinh vật phân hủy tiêu thụ rất nhiều O2 hòa tan làm nước thiếu oxygen, cá và sinh vật chết hàng loạt, nước bốc mùi hôi.\nBước 3: Loại trừ. Nước chứa nhiều oxygen hòa tan là điều kiện tốt cho sinh vật chứ không gây phú dưỡng (phú dưỡng gây thiếu O2). Nhiễm mặn là do ion Na⁺, Cl⁻ làm đổi độ mặn. pH cao do CO2 là vô lí vì CO2 hòa tan làm pH giảm.\nMẹo ghi nhớ: phú dưỡng ↔ N, P dư thừa (phân bón, nước thải); mưa acid ↔ SO2, NOx; thiếu O2 hòa tan (DO thấp) là hệ quả của phú dưỡng chứ không phải nguyên nhân."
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
    "explanation": "Bước 1: Đốt cháy hoàn toàn octane: C8H18 + 12,5O2 → 8CO2 + 9H2O (hay 2C8H18 + 25O2 → 16CO2 + 18H2O). Mỗi phân tử C8H18 cho 8 phân tử CO2 (bảo toàn carbon). CO2 hấp thụ hết vào nước vôi trong dư: CO2 + Ca(OH)2 → CaCO3↓ + H2O, n(CaCO3) = n(CO2).\nBước 2: n(C8H18) = 11,4/114 = 0,1 kmol, nên n(CO2) = 8 × 0,1 = 0,8 kmol. Do đó n(CaCO3) = 0,8 kmol với M(CaCO3) = 100.\nBước 3: m(CaCO3) = 0,8 × 100 = 80 kg, khớp với kết quả 80 kg.\nKiểm tra bằng bảo toàn C: n(C) trong octane = 8 × 0,1 = 0,8 kmol, đều chuyển thành CaCO3 nên n(CaCO3) = 0,8 kmol, đúng.\nLỗi thường gặp: 35,2 kg là khối lượng CO2 (0,8 × 44); 40 kg ứng với 0,4 kmol (coi mỗi C8H18 cho 4 CO2); 100 kg ứng với 1 kmol (nhầm 10 mol CO2).\nMẹo: nhẩm nhanh: 1 kmol C8H18 (114 kg) → 8 kmol CO2 (352 kg), tức đốt 1 kg xăng thải khoảng 3 kg CO2. Dùng bảo toàn C: n(CaCO3) = số C trong nhiên liệu."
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
    "explanation": "Bước 1: Bảo toàn S: n(S) = n(SO2) = n(CaCO3 lí thuyết), vì 2CaCO3 + 2SO2 + O2 → 2CaSO4 + 2CO2 có tỉ lệ CaCO3 : SO2 = 1 : 1. Hiệu suất 80% nghĩa là đá vôi dùng phải nhiều hơn lí thuyết nên chia cho hiệu suất.\nBước 2: m(S) = 100 × 0,016 = 1,6 tấn, n(S) = 1,6/32 = 0,05 triệu mol. n(SO2) = 0,05 triệu mol. n(CaCO3 lí thuyết) = 0,05 triệu mol, m = 0,05 × 100 = 5 tấn.\nBước 3: Với hiệu suất 80%, m(CaCO3 cần dùng) = 5/0,8 = 6,25 tấn, khớp với kết quả 6,25 tấn.\nKiểm tra: 6,25 × 0,8 = 5 tấn CaCO3 thực sự phản ứng, vừa đủ cho 0,05 triệu mol SO2, đúng.\nLỗi thường gặp: 5 tấn nếu bỏ qua hiệu suất; 4 tấn nếu nhân với hiệu suất thay vì chia (5 × 0,8); 10 tấn nếu nhân đôi lần nữa (dùng 2 CaCO3 cho 1 SO2).\nMẹo: khi tính lượng chất tham gia phải dùng, chia cho hiệu suất; khi tính sản phẩm thu được, nhân hiệu suất. Đổi tấn và triệu mol cho gọn: 1 tấn = 10⁶ g."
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
    "explanation": "Bước 1: pH = -lg[H⁺] nên [H⁺] = 10^(-pH). H2SO4 là acid mạnh điện li hoàn toàn: H2SO4 → 2H⁺ + SO4²⁻, mỗi mol H2SO4 cho 2 mol H⁺ (coi nấc 2 điện li hoàn toàn ở nồng độ loãng như đề cho).\nBước 2: pH = 4 nên [H⁺] = 10⁻⁴ mol/L. Trong 1000 L: n(H⁺) = 10⁻⁴ × 1000 = 0,1 mol. n(H2SO4) = n(H⁺)/2 = 0,05 mol.\nBước 3: m(H2SO4) = 0,05 × 98 = 4,9 g, khớp với kết quả 4,9 g.\nKiểm tra: ngược lại, 4,9 g H2SO4 = 0,05 mol cho 0,1 mol H⁺ trong 1000 L nên [H⁺] = 10⁻⁴ M, pH = 4, đúng.\nLỗi thường gặp: 9,8 g ứng với 0,1 mol (quên chia 2 vì H2SO4 cho 2 H⁺); 0,49 g và 49 g sai bậc 10 (do đổi sai thể tích hoặc tính sai [H⁺]).\nMẹo: pH nước mưa bình thường khoảng 5,6; khi pH < 5,6 là mưa acid. Khi pH = 4 thì [H⁺] mạnh gấp 40 lần so với pH 5,6. Nhớ đổi 1 m³ = 1000 L."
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
    "explanation": "Bước 1: Hai chất CH3COOH và HCOOCH3 là đồng phân, cùng CTPT C2H4O2 và M = 60 nên số mol hỗn hợp tính trực tiếp từ khối lượng, không cần biết tỉ lệ từng chất. Acid phản ứng với NaOH theo kiểu trung hòa, ester phản ứng theo kiểu thủy phân, đều tỉ lệ 1 : 1.\nBước 2: n(hỗn hợp) = 6/60 = 0,1 mol. Viết phương trình: CH3COOH + NaOH → CH3COONa + H2O (1 : 1); HCOOCH3 + NaOH → HCOONa + CH3OH (1 : 1). Vậy n(NaOH) = n(hỗn hợp) = 0,1 mol.\nBước 3: m(NaOH) = 0,1 × 40 = 4 g, khớp với kết quả 4 g.\nKiểm tra: nếu hỗn hợp toàn acid hoặc toàn ester thì đều cần 0,1 mol NaOH, nên kết quả không phụ thuộc thành phần, hợp lí với dạng \"đồng phân\".\nLỗi thường gặp: 2 g ứng với 0,05 mol (chia đôi); 8 g là nhân đôi; 6 g chỉ là khối lượng hỗn hợp, không phải khối lượng NaOH.\nMẹo: gặp hỗn hợp các chất đồng phân (cùng M) thì cộng thẳng số mol = m/M. Nhận ra nhanh các đồng phân C2H4O2 (CH3COOH, HCOOCH3) và C3H6O2 (HCOOC2H5, CH3COOCH3, C2H5COOH)."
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
    "explanation": "Bước 1: Glucose và fructose là đồng phân, cùng CTPT C6H12O6 với M = 180, nên n(hỗn hợp) = m/180. Phản ứng tráng bạc: glucose (có -CHO) cho 2Ag. Fructose không có -CHO nhưng trong môi trường kiềm (NH3) chuyển hóa thành glucose qua cân bằng enediol, do đó cũng tráng bạc.\nBước 2: n(hỗn hợp) = 36/180 = 0,2 mol. Mỗi phân tử glucose hoặc fructose đều cho 2 nguyên tử Ag (tỉ lệ 1 : 2), nên n(Ag) = 2 × 0,2 = 0,4 mol.\nBước 3: m(Ag) = 0,4 × 108 = 43,2 g, khớp với kết quả 43,2 g.\nKiểm tra: dùng tỉ lệ khối lượng nhanh: 180 g đường cho 216 g Ag nên 36 g (1/5) cho 43,2 g Ag, đúng.\nLỗi thường gặp: 21,6 g ứng với 0,2 mol Ag (coi tỉ lệ 1 : 1 hoặc cho rằng fructose không tráng bạc); 86,4 g là nhân đôi; 36 g chỉ là khối lượng hỗn hợp.\nMẹo: glucose, fructose đều tráng bạc theo tỉ lệ 1 : 2; saccharose, tinh bột, cellulose không tráng bạc (chỉ tráng bạc sau thủy phân). Fructose không làm mất màu nước bromine còn glucose thì có."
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
    "explanation": "Bước 1: Amino acid như glycine H2N-CH2-COOH và alanine H2N-CH(CH3)-COOH có một nhóm -COOH và một nhóm -NH2. Với dung dịch NaOH chỉ có nhóm -COOH tham gia (tính acid), nên mỗi mol amino acid chứa 1 nhóm -COOH phản ứng với 1 mol NaOH.\nBước 2: Phương trình: H2N-CH2-COOH + NaOH → H2N-CH2-COONa + H2O; H2N-CH(CH3)-COOH + NaOH → H2N-CH(CH3)-COONa + H2O. n(NaOH) = n(Gly) + n(Ala) = 0,1 + 0,1 = 0,2 mol.\nBước 3: m(NaOH) = 0,2 × 40 = 8 g, khớp với kết quả 8 g.\nKiểm tra bằng nhóm chức: tổng số mol nhóm -COOH = 0,2 mol nên cần 0,2 mol NaOH, đúng.\nLỗi thường gặp: 4 g chỉ tính một chất (0,1 mol); 16 g là nhân đôi (coi mỗi amino acid dùng 2 NaOH); 12 g ứng với 0,3 mol (sai số mol).\nMẹo: n(NaOH) = số nhóm -COOH, n(HCl) = số nhóm -NH2. Với glutamic acid (2 nhóm -COOH) thì dùng 2 NaOH; với lysine (2 nhóm -NH2) thì dùng 2 HCl."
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
    "explanation": "Bước 1: HCOOC2H5 và CH3COOCH3 đều có CTPT C3H6O2 (M = 74) nên n(hỗn hợp) tính trực tiếp từ khối lượng. Bảo toàn nguyên tố C: mỗi phân tử C3H6O2 cho 3 CO2, nên n(CO2) = 3n(hỗn hợp), không phụ thuộc vào tỉ lệ hai ester.\nBước 2: n(hỗn hợp) = 14,8/74 = 0,2 mol. Phương trình chung: C3H6O2 + 3,5O2 → 3CO2 + 3H2O. n(CO2) = 3 × 0,2 = 0,6 mol.\nBước 3: V(CO2) = 0,6 × 22,4 = 13,44 L (đktc), khớp với kết quả 13,44 L.\nKiểm tra: n(H2O) = 3 × 0,2 = 0,6 mol (hai ester no đơn chức nên n(CO2) = n(H2O)), đúng với CnH2nO2.\nLỗi thường gặp: 8,96 L ứng với 0,4 mol; 6,72 L ứng với 0,3 mol (coi 1,5 C mỗi phân tử); 4,48 L ứng với 0,2 mol (coi 1 CO2 mỗi phân tử).\nMẹo: ester no đơn chức mạch hở có n(CO2) = n(H2O) và n(O2) = (3n - 2)/2 × n(ester). Các đồng phân cùng CTPT luôn cho cùng lượng CO2 khi cùng số mol."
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
    "explanation": "Bước 1: Hai ester có cùng M = 74 (C3H6O2) nên tổng số mol tính được từ khối lượng. Thủy phân trong NaOH cho muối: HCOOC2H5 → HCOONa (M = 68); CH3COOCH3 → CH3COONa (M = 82). Lập hệ hai ẩn theo tổng mol và khối lượng muối.\nBước 2: n(X) = 14,8/74 = 0,2 mol. Gọi x = n(HCOOC2H5), y = n(CH3COOCH3): x + y = 0,2. Khối lượng muối: 68x + 82y = 15,0. Thế x = 0,2 - y: 13,6 - 68y + 82y = 15,0 nên 14y = 1,4, y = 0,1 mol, x = 0,1 mol.\nBước 3: m(HCOOC2H5) = 0,1 × 74 = 7,4 g, nên % = 7,4/14,8 × 100% = 50%, khớp với kết quả 50%.\nKiểm tra: 0,1 × 68 + 0,1 × 82 = 6,8 + 8,2 = 15,0 g, đúng.\nLỗi thường gặp: 40% và 60% ứng với (0,08; 0,12) hoặc (0,12; 0,08) mol: lúc đó khối lượng muối lần lượt 15,28 g và 14,72 g (lệch với 15,0 g); 25% là giá trị không có cơ sở.\nMẹo: có thể dùng khối lượng muối trung bình: 15,0/0,2 = 75 là trung bình của 68 và 82, nên tỉ lệ 1 : 1, tức mỗi ester chiếm 50% số mol (và 50% khối lượng vì cùng M)."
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
    "explanation": "Bước 1: Trong hỗn hợp, chỉ glucose có nhóm -CHO nên tráng bạc theo tỉ lệ 1 : 2; saccharose (không có -CHO tự do, không có nhóm hemiacetal) không tráng bạc trực tiếp. Từ khối lượng Ag tính ra n(glucose), suy ra khối lượng saccharose.\nBước 2: n(Ag) = 21,6/108 = 0,2 mol, nên n(glucose) = 0,2/2 = 0,1 mol, m(glucose) = 0,1 × 180 = 18 g. m(saccharose) = 52,2 - 18 = 34,2 g (đúng 0,1 mol, M = 342).\nBước 3: %m(saccharose) = 34,2/52,2 × 100% ≈ 65,5%, khớp với kết quả 65,5%.\nKiểm tra: %glucose = 18/52,2 × 100% ≈ 34,5%, cộng với 65,5% được 100%.\nLỗi thường gặp: 34,5% là phần trăm của glucose; 50,0% và 80,0% không khớp với số liệu của đề (nếu glucose 0,1 mol thì không thể ra các giá trị này).\nMẹo: hỏi phần trăm của chất không tráng bạc thì lấy 100% trừ phần trăm chất tráng bạc. Chú ý M(glucose) = 180, M(saccharose) = 342."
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
    "explanation": "Bước 1: Cả tristearin (chất béo) và acid stearic đều phản ứng với NaOH, nhưng với số mol khác nhau. Chất béo (triglyceride có 3 nhóm este) phản ứng theo tỉ lệ 1 : 3; acid béo (có 1 nhóm -COOH) theo tỉ lệ 1 : 1. \"Tối thiểu\" nghĩa là đúng theo tỉ lệ, không dư.\nBước 2: Tristearin: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3, nên cần 3 × 0,1 = 0,3 mol NaOH. Acid stearic: C17H35COOH + NaOH → C17H35COONa + H2O, nên cần 0,1 mol NaOH. Tổng n(NaOH) = 0,3 + 0,1 = 0,4 mol.\nBước 3: m(NaOH) = 0,4 × 40 = 16 g, khớp với kết quả 16 g.\nKiểm tra: tổng số mol nhóm chức phản ứng với kiềm = 3 × 0,1 (nhóm -COO- của chất béo) + 1 × 0,1 (nhóm -COOH) = 0,4 mol, đúng.\nLỗi thường gặp: 12 g chỉ tính chất béo (0,3 mol); 8 g ứng với 0,2 mol (coi mỗi chất cần 1 NaOH); 20 g ứng với 0,5 mol (sai số mol).\nMẹo: n(NaOH) = 3n(chất béo) + n(acid béo tự do). Từ đây cũng tính được chỉ số acid, chỉ số xà phòng hóa trong các bài về chất béo."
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
    "explanation": "Bước 1: Cả acid CH3COOH (trung hòa) và ester CH3COOC2H5 (xà phòng hóa) đều tạo muối CH3COONa với NaOH theo tỉ lệ 1 : 1. NaOH được cho 250 mL, 1M nên có thể dư; chất rắn khan sau khi cô cạn gồm muối và NaOH dư (nước, ethanol bay hơi).\nBước 2: n(NaOH phản ứng) = 0,1 + 0,1 = 0,2 mol, tạo n(CH3COONa) = 0,2 mol, m = 0,2 × 82 = 16,4 g. n(NaOH ban đầu) = 0,25 × 1 = 0,25 mol nên NaOH dư 0,05 mol, m = 0,05 × 40 = 2 g.\nBước 3: Chất rắn khan = 16,4 + 2 = 18,4 g, khớp với kết quả 18,4 g.\nKiểm tra bằng bảo toàn khối lượng: m(X) + m(NaOH) = 0,1 × 60 + 0,1 × 88 + 10 = 6 + 8,8 + 10 = 24,8 g; trừ H2O (0,1 × 18 = 1,8 g) và C2H5OH (0,1 × 46 = 4,6 g) bay hơi, còn 24,8 - 1,8 - 4,6 = 18,4 g, đúng.\nLỗi thường gặp: 16,4 g quên NaOH dư; 26,4 g cộng cả 10 g NaOH ban đầu (16,4 + 10); 10,2 g do chỉ lấy 0,1 mol muối cộng NaOH dư (8,2 + 2).\nMẹo: bài \"cô cạn\" phải xét NaOH (hoặc acid) dư; chất bay hơi khi cô cạn là nước và alcohol nhỏ."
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
    "explanation": "Bước 1: Đipeptide thủy phân trong kiềm: peptide + 2NaOH → 2 muối của amino acid + H2O (mỗi liên kết peptit cần 1 NaOH và nhóm -COOH cuối mạch cần thêm 1 NaOH). Dùng bảo toàn khối lượng với nước tạo thành.\nBước 2: n(X) = 0,1 + 0,1 = 0,2 mol, nên n(NaOH) = 2 × 0,2 = 0,4 mol (16 g) và n(H2O) = 0,2 mol (3,6 g). m(X) = 0,1 × 146 + 0,1 × 132 = 14,6 + 13,2 = 27,8 g. Bảo toàn khối lượng: m(muối) = 27,8 + 16 - 3,6 = 40,2 g.\nBước 3: m(muối) = 40,2 g, khớp với kết quả 40,2 g.\nKiểm tra bằng cách tính trực tiếp: Gly-Ala cho Gly-Na (97) và Ala-Na (111); Gly-Gly cho 2 Gly-Na. n(Gly-Na) = 0,1 + 0,2 = 0,3 mol (29,1 g); n(Ala-Na) = 0,1 mol (11,1 g); tổng 40,2 g, đúng.\nLỗi thường gặp: 43,8 g nếu quên trừ nước (27,8 + 16); 27,8 g chỉ là khối lượng peptide; 36,6 g nếu trừ nước hai lần (27,8 + 16 - 7,2).\nMẹo: m(muối) = m(peptide) + 40 × n(NaOH) - 18 × n(H2O) với đipeptide thì n(NaOH) = 2n(peptide) và n(H2O) = n(peptide)."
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
    "explanation": "Bước 1: Hidro hóa chất béo không no làm no hóa gốc acid: triolein (C17H33COO)3C3H5 + 3H2 → tristearin (C17H35COO)3C3H5 (Ni, t°). Sau phản ứng hoàn toàn chỉ còn tristearin, nên cộng số mol của cả hai chất. Xà phòng hóa tristearin cho muối C17H35COONa (M = 306).\nBước 2: n(tristearin) = 0,1 (ban đầu) + 0,1 (từ triolein) = 0,2 mol. Xà phòng hóa: (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3, nên n(muối) = 3 × 0,2 = 0,6 mol.\nBước 3: m(muối) = 0,6 × 306 = 183,6 g, khớp với kết quả 183,6 g.\nKiểm tra bằng bảo toàn gốc acid: tổng số gốc acid C17 = 3 × 0,2 = 0,6 mol, tất cả thành C17H35COONa, đúng.\nLỗi thường gặp: 183,0 g nếu không hidro hóa (0,3 mol C17H33COONa M = 304 và 0,3 mol C17H35COONa: 91,2 + 91,8); 91,8 g chỉ tính 0,3 mol stearate; 275,4 g ứng với 0,9 mol (nhân sai).\nMẹo: nhớ M(C17H35COONa) = 306 (xà phòng), M(C17H33COONa) = 304. Hidro hóa không làm thay đổi số mol chất béo, chỉ tăng khối lượng mỗi phân tử."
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
    "explanation": "Bước 1: Ester là dẫn xuất của carboxylic acid khi thay nhóm -OH trong -COOH bằng nhóm -OR', nên công thức chung là RCOOR' với nhóm chức -COO- nối giữa hai gốc hydrocarbon. Ester no đơn chức có CTPT CnH2nO2.\nBước 2: Xét từng chất. CH3COOC2H5 có -COO- nối gốc CH3CO- và gốc C2H5-, đây là ester (ethyl acetate). CH3COOH có nhóm -COOH nên là carboxylic acid. C2H5OH có nhóm -OH nên là alcohol. CH3CHO có nhóm -CHO nên là aldehyde. Vậy chất là ester là CH3COOC2H5.\nBước 3: Loại trừ các chất còn lại bằng nhóm chức: -COOH (acid), -OH (alcohol), -CHO (aldehyde) đều khác -COO- nối hai gốc hydrocarbon.\nMẹo ghi nhớ: tên ester gồm tên gốc alcohol rồi tên acid đổi đuôi \"ic\" thành \"ate\" (ethyl acetate). Ester thường có mùi thơm hoa quả (isoamyl acetate mùi chuối chín, ethyl butyrate mùi dứa). Câu hỏi nhận biết nhóm chức hay gặp trong phần đầu của đề thi."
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
    "explanation": "Bước 1: Đồng phân là các chất có cùng CTPT nhưng khác công thức cấu tạo. Cần so sánh CTPT của glucose (C6H12O6) với các chất đã cho.\nBước 2: Fructose có CTPT C6H12O6, cùng CTPT với glucose nhưng khác cấu tạo: glucose có nhóm aldehyde -CHO (aldohexose), fructose có nhóm ketone C=O ở C2 (ketohexose). Hai chất là đồng phân của nhau, và trong môi trường kiềm, fructose chuyển hóa được thành glucose qua dạng enediol.\nBước 3: Loại trừ. Saccharose là disaccharide có CTPT C12H22O11. Tinh bột và cellulose là polysaccharide (C6H10O5)n với n rất lớn. Ba chất này khác CTPT với glucose nên không phải đồng phân.\nMẹo ghi nhớ: glucose và fructose là đồng phân (C6H12O6); saccharose và maltose là đồng phân (C12H22O11); tinh bột và cellulose có cùng công thức (C6H10O5)n nhưng n khác nhau nên không phải đồng phân của nhau. Cặp \"đồng phân\" này hay xuất hiện trong đề thi."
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
    "explanation": "Bước 1: Độ dẫn điện của kim loại do các electron tự do quyết định; độ dẫn điện phụ thuộc vào bản chất kim loại (mật độ electron tự do và độ linh động). Thứ tự dẫn điện giảm dần cần nhớ: Ag > Cu > Au > Al > Fe.\nBước 2: Áp dụng cho các kim loại đề cho: Ag đứng đầu, rồi Cu, rồi Au, rồi Al. Vậy kim loại dẫn điện tốt nhất là Ag (điện trở suất khoảng 1,6·10⁻⁸ Ω·m, nhỏ nhất). Trong thực tế dây dẫn điện chủ yếu dùng Cu và Al vì Ag quá đắt.\nBước 3: Loại trừ. Cu dẫn điện chỉ kém Ag một chút, đứng thứ hai. Au dẫn điện kém hơn Cu. Al dẫn điện kém hơn Au nhưng nhẹ nên dùng làm dây điện cao thế.\nMẹo ghi nhớ: dẫn điện: Ag, Cu, Au, Al, Fe; dẫn nhiệt cũng theo thứ tự tương tự. Các tính chất vật lí đặc biệt khác: Hg là kim loại duy nhất lỏng ở nhiệt độ thường, W có nhiệt độ nóng chảy cao nhất, Cr cứng nhất, Cs mềm nhất, Os nặng nhất, Li nhẹ nhất."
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
    "explanation": "Bước 1: Thủy phân ester trong kiềm: CH3COOC2H5 + NaOH → CH3COONa + C2H5OH. Tỉ lệ n(ethanol) = n(ester) = n(NaOH phản ứng). Đề cho NaOH dư nên ester hết, lượng ethanol chỉ phụ thuộc vào ester.\nBước 2: M(CH3COOC2H5) = 88, n(ester) = 8,8/88 = 0,1 mol, nên n(C2H5OH) = 0,1 mol với M = 46.\nBước 3: m(C2H5OH) = 0,1 × 46 = 4,6 g, khớp với kết quả 4,6 g.\nKiểm tra bằng bảo toàn khối lượng: m(NaOH phản ứng) = 0,1 × 40 = 4 g; m(CH3COONa) = 0,1 × 82 = 8,2 g; 8,8 + 4 = 12,8 g bằng 8,2 + 4,6 = 12,8 g, đúng.\nLỗi thường gặp: 8,2 g là khối lượng muối CH3COONa; 2,3 g ứng với 0,05 mol (chia đôi); 9,2 g ứng với 0,2 mol (nhân đôi).\nMẹo: thủy phân ester đơn chức trong kiềm cho n(muối) = n(alcohol) = n(ester); ester của phenol mới cần 2NaOH. Tính nhanh bằng khối lượng: 88 g ester → 46 g ethanol."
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
    "explanation": "Bước 1: Nhóm -CHO trong glucose có tính khử, bị oxi hóa nhẹ bởi các chất oxi hóa như AgNO3/NH3 (thuốc thử Tollens) và Cu(OH)2 trong kiềm khi đun nóng. Các phản ứng chỉ chứng minh nhiều nhóm -OH thì khác.\nBước 2: Phản ứng với AgNO3/NH3 đun nóng: C5H11O5-CHO + 2[Ag(NH3)2]OH → C5H11O5-COONH4 + 2Ag↓ + 3NH3 + H2O, tạo kết tủa Ag (gương bạc). Đây là phản ứng đặc trưng chứng minh nhóm -CHO.\nBước 3: Loại trừ. Hòa tan Cu(OH)2 ở nhiệt độ thường tạo dung dịch xanh lam là tính chất của poliancol có các nhóm -OH kề nhau (như glycerol, ethylene glycol), nên chứng minh nhiều nhóm -OH. Phản ứng với Na giải phóng H2 và phản ứng ester hóa với acid chỉ chứng minh có nhóm -OH.\nMẹo ghi nhớ: -CHO ↔ tráng bạc, Cu(OH)2/OH⁻ đun nóng cho Cu2O đỏ gạch, làm mất màu nước bromine; nhiều -OH kề nhau ↔ hòa tan Cu(OH)2 ở nhiệt độ thường tạo phức xanh lam. Fructose không có -CHO nhưng tráng bạc nhờ chuyển hóa trong kiềm."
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
    "explanation": "Bước 1: Chất tác dụng với cả NaOH và HCl phải có cả tính acid và tính base, tức là chất lưỡng tính. Amino acid có nhóm -COOH (tính acid) và nhóm -NH2 (tính base) nên lưỡng tính.\nBước 2: Glycine H2N-CH2-COOH phản ứng với NaOH nhờ nhóm -COOH: H2N-CH2-COOH + NaOH → H2N-CH2-COONa + H2O. Phản ứng với HCl nhờ nhóm -NH2: H2N-CH2-COOH + HCl → ClH3N-CH2-COOH. Vậy glycine tác dụng được với cả hai.\nBước 3: Loại trừ. CH3NH2 và C6H5NH2 chỉ có nhóm -NH2 (tính base), chỉ phản ứng với HCl. CH3COOH chỉ có nhóm -COOH nên chỉ phản ứng với NaOH. Do đó chỉ glycine thỏa mãn.\nMẹo ghi nhớ: các chất phản ứng với cả acid và base thường gặp là amino acid, muối amoni của acid yếu (CH3COONH4, (NH4)2CO3), hydroxide lưỡng tính (Al(OH)3), muối HCO3⁻, và peptide. Đừng nhầm \"lưỡng tính\" với \"tác dụng được cả acid và base\" khi chất đó là muối acid mạnh."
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
    "explanation": "Bước 1: Điện phân dung dịch CuCl2 điện cực trơ: catode Cu²⁺ + 2e → Cu; anode 2Cl⁻ → Cl2 + 2e. Phương trình chung CuCl2 → Cu + Cl2. Số electron hai cực bằng nhau và hệ số Cu : Cl2 = 1 : 1.\nBước 2: n(Cl2) = 2,24/22,4 = 0,1 mol. Theo phương trình, n(Cu) = n(Cl2) = 0,1 mol (cũng có thể dùng electron: Cl2 nhường 0,2 mol e, Cu²⁺ nhận 0,2 mol e nên n(Cu) = 0,1 mol).\nBước 3: m(Cu) = 0,1 × 64 = 6,4 g, khớp với kết quả 6,4 g.\nKiểm tra bằng bảo toàn khối lượng: m(CuCl2 bị điện phân) = 0,1 × 135 = 13,5 g = 6,4 + 0,1 × 71 = 6,4 + 7,1 = 13,5 g, đúng.\nLỗi thường gặp: 3,2 g ứng với 0,05 mol (chia đôi); 12,8 g ứng với 0,2 mol (nhân đôi); 2,24 g chỉ là số liệu thể tích khí, không phải khối lượng Cu.\nMẹo: CuCl2 là dạng điện phân \"đơn giản\" nhất: không có nước tham gia nên n(Cu) = n(Cl2). Bài có CuSO4 thì phải xét thêm O2 ở anode."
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
    "explanation": "Bước 1: HNO3 loãng dư oxi hóa Fe lên Fe³⁺, sản phẩm khử duy nhất là NO (N⁺⁵ + 3e → N⁺²). Dùng bảo toàn electron: số mol e Fe nhường = 3n(NO).\nBước 2: n(Fe) = 2,8/56 = 0,05 mol. Fe → Fe³⁺ + 3e nên Fe nhường 0,15 mol e. n(NO) = 0,15/3 = 0,05 mol.\nBước 3: V(NO) = 0,05 × 22,4 = 1,12 L (đktc), khớp với kết quả 1,12 L. Phương trình: Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O, tỉ lệ Fe : NO = 1 : 1, đúng.\nKiểm tra: n(NO) = n(Fe) khi Fe lên Fe³⁺ (nhường 3e, tương ứng 1 NO nhận 3e).\nLỗi thường gặp: 0,56 L ứng với 0,025 mol (chia đôi); 2,24 L ứng với 0,1 mol (nhân đôi); 1,68 L ứng với 0,075 mol (coi mỗi NO nhận 2e thay vì 3e).\nMẹo: Fe + HNO3 loãng dư: n(NO) = n(Fe); Cu + HNO3 loãng dư: n(NO) = 2n(Cu)/3. Nếu Fe dư thì muối là Fe(NO3)2: n(NO) = 2n(Fe)/3."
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
    "explanation": "Bước 1: Đipeptide thủy phân trong acid HCl dư tạo muối amoni clorua của amino acid: Gly-Ala + H2O + 2HCl → ClH3N-CH2-COOH + ClH3N-CH(CH3)-COOH. Dùng bảo toàn khối lượng: khối lượng muối = khối lượng peptide + nước + HCl phản ứng.\nBước 2: n(Gly-Ala) = 14,6/146 = 0,1 mol. n(H2O) = 0,1 mol (m = 1,8 g). n(HCl) = 2 × 0,1 = 0,2 mol (m = 7,3 g).\nBước 3: m(muối) = 14,6 + 1,8 + 7,3 = 23,7 g, khớp với kết quả 23,7 g.\nKiểm tra bằng cách tính trực tiếp: ClH3N-CH2-COOH (M = 111,5) và ClH3N-CH(CH3)-COOH (M = 125,5) mỗi chất 0,1 mol, tổng 11,15 + 12,55 = 23,7 g, đúng.\nLỗi thường gặp: 21,9 g nếu quên nước (14,6 + 7,3); 25,5 g nếu cộng hai lần khối lượng nước (14,6 + 3,6 + 7,3); 16,4 g nếu bỏ HCl (14,6 + 1,8).\nMẹo: peptide có k mắt xích thủy phân trong acid cần k mol HCl và (k - 1) mol H2O mỗi mol peptide; trong kiềm cần k mol NaOH và tạo 1 mol H2O (nếu các amino acid không có thêm nhóm -COOH)."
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
    "explanation": "Bước 1: Khi hai kim loại tiếp xúc nhau trong dung dịch chất điện li (NaCl), kim loại có thế điện cực chuẩn thấp hơn (tính khử mạnh hơn) là cực âm và bị ăn mòn điện hóa; kim loại còn lại là cực dương được bảo vệ. Đề hỏi cặp mà Fe là cực âm, tức Fe phải hoạt động hơn kim loại kia.\nBước 2: So sánh E°(Fe²⁺/Fe) = -0,44 V với từng kim loại. (1) Fe–Zn: Zn -0,76 V thấp hơn Fe nên Zn là cực âm, Fe được bảo vệ (không thỏa). (2) Fe–Cu: Cu +0,34 V cao hơn Fe nên Fe là cực âm, bị ăn mòn (thỏa). (3) Fe–Sn: Sn -0,14 V cao hơn Fe nên Fe là cực âm (thỏa). (4) Fe–Mg: Mg -2,37 V thấp hơn Fe nên Mg là cực âm (không thỏa).\nBước 3: Số cặp Fe bị ăn mòn điện hóa là (2) và (3), tổng cộng 2, khớp với kết quả 2.\nKiểm tra: Fe bị ăn mòn với kim loại đứng sau nó trong dãy (Sn, Cu), Fe được bảo vệ với kim loại đứng trước nó (Zn, Mg).\nLỗi thường gặp: đếm 1 nếu quên Sn hay đếm 3 hay 4 nếu cho rằng Zn, Mg cũng ăn mòn Fe (nhầm kim loại bị ăn mòn). Chú ý dung dịch NaCl chỉ đóng vai trò chất điện li.\nMẹo: \"kim loại mạnh hơn bị ăn mòn\", Fe bị bảo vệ khi tiếp xúc Zn, Mg, Al."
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
    "explanation": "Bước 1: Ester no, đơn chức, mạch hở có CTPT CnH2nO2. Đốt cháy cho CO2 theo bảo toàn nguyên tố C: n(CO2) = n × n(ester), nên số C của ester n = n(CO2)/n(ester).\nBước 2: n = 0,4/0,1 = 4. Thay vào CnH2nO2 được C4H8O2. Phương trình: C4H8O2 + 5O2 → 4CO2 + 4H2O.\nBước 3: Công thức phân tử của X là C4H8O2, khớp với kết quả C4H8O2 (có thể là CH3COOC2H5, HCOOC3H7, C2H5COOCH3).\nKiểm tra bảo toàn C: 0,1 mol C4H8O2 chứa 0,4 mol C, đều chuyển thành CO2, đúng. Ngoài ra n(H2O) = n(CO2) = 0,4 mol, phù hợp với ester no đơn chức.\nLỗi thường gặp: C3H6O2, C5H10O2 và C2H4O2 lần lượt cho 0,3 mol, 0,5 mol và 0,2 mol CO2 từ 0,1 mol ester, không khớp với đề; nên luôn chia n(CO2) cho n(ester) để ra số C.\nMẹo: nhớ n(CO2) = n(H2O) là dấu hiệu của ester no đơn chức; số C = n(CO2)/n(hợp chất) áp dụng cho mọi chất hữu cơ, rất hay dùng trong bài đốt cháy."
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
    "explanation": "Bước 1: Fe tác dụng với HCl loãng (chất oxi hóa yếu H⁺) chỉ lên Fe²⁺: Fe + 2HCl → FeCl2 + H2↑. Tỉ lệ n(H2) = n(Fe) = 1 : 1.\nBước 2: n(Fe) = 5,6/56 = 0,1 mol, nên n(H2) = 0,1 mol.\nBước 3: V(H2) = 0,1 × 22,4 = 2,24 L (đktc), khớp với kết quả 2,24 L.\nKiểm tra bằng electron: Fe nhường 0,2 mol e (lên Fe²⁺), mỗi H2 nhận 2e nên n(H2) = 0,2/2 = 0,1 mol, đúng.\nLỗi thường gặp: 3,36 L ứng với 0,15 mol nếu coi Fe lên Fe³⁺ (sai vì H⁺ không oxi hóa Fe lên +3); 1,12 L ứng với 0,05 mol (chia đôi); 4,48 L ứng với 0,2 mol (nhân đôi).\nMẹo: Fe, Zn, Mg + acid loãng (HCl, H2SO4 loãng) luôn có n(H2) = n(Fe, Zn) với kim loại hóa trị II và n(H2) = 1,5n(Al). Chỉ khi dùng HNO3, H2SO4 đặc nóng mới đưa Fe lên Fe³⁺."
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
    "explanation": "Bước 1: Kim loại kiềm (Na, K, Li) phản ứng mạnh với nước: 2Na + 2H2O → 2NaOH + H2↑. Tỉ lệ n(H2) = n(Na)/2, vì mỗi Na chỉ nhường 1 electron còn mỗi H2 nhận 2 electron.\nBước 2: n(Na) = 2,3/23 = 0,1 mol, nên n(H2) = 0,1/2 = 0,05 mol.\nBước 3: V(H2) = 0,05 × 22,4 = 1,12 L (đktc), khớp với kết quả 1,12 L.\nKiểm tra bằng electron: 0,1 mol Na nhường 0,1 mol e, và mỗi H2 nhận 2e nên n(H2) = 0,05 mol, đúng. Dung dịch thu được có 0,1 mol NaOH.\nLỗi thường gặp: 2,24 L ứng với 0,1 mol H2 nếu quên chia 2 (coi tỉ lệ 1 : 1); 0,56 L ứng với 0,025 mol (chia đôi nữa); 4,48 L ứng với 0,2 mol.\nMẹo: kim loại kiềm: n(H2) = n(kim loại)/2; kiềm thổ (Ca, Ba): n(H2) = n(kim loại); Al trong kiềm: n(H2) = 1,5n(Al)."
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
    "explanation": "Bước 1: HNO3 loãng dư oxi hóa cả hai kim loại lên mức cao nhất: Fe → Fe³⁺ + 3e, Cu → Cu²⁺ + 2e. Sản phẩm khử duy nhất là NO (N⁺⁵ + 3e → N⁺²). Dùng bảo toàn electron: tổng e nhường = 3n(NO).\nBước 2: n(Fe) = 5,6/56 = 0,1 mol nhường 0,3 mol e. n(Cu) = 9,6/64 = 0,15 mol nhường 0,3 mol e. Tổng e nhường = 0,6 mol, nên n(NO) = 0,6/3 = 0,2 mol.\nBước 3: V(NO) = 0,2 × 22,4 = 4,48 L (đktc), khớp với kết quả 4,48 L.\nKiểm tra bằng phương trình: Fe + 4HNO3 → Fe(NO3)3 + NO + 2H2O cho 0,1 mol NO; 3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O cho 2/3 × 0,15 = 0,1 mol NO; tổng 0,2 mol NO, đúng.\nLỗi thường gặp: 3,36 L ứng với 0,15 mol (tính thiếu electron do coi Fe lên Fe²⁺ hay quên Cu); 6,72 L ứng với 0,3 mol; 2,24 L ứng với 0,1 mol (chỉ tính một kim loại).\nMẹo: HNO3 dư thì Fe lên Fe³⁺; HNO3 thiếu, Fe dư thì ra Fe²⁺. Luôn kiểm tra xem acid dư không trước khi chọn mức oxi hóa của Fe."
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
    "explanation": "Bước 1: Điện phân dung dịch NaCl có màng ngăn: catode 2H2O + 2e → H2 + 2OH⁻, nên mỗi mol electron qua mạch tạo 1 mol OH⁻ (NaOH). NaCl còn dư nên chỉ có NaOH quyết định pH; dùng pH = 14 + lg[OH⁻].\nBước 2: n(e) = I·t/F = 9,65 × 1000/96 500 = 0,1 mol, nên n(OH⁻) = 0,1 mol. [OH⁻] = 0,1/0,2 = 0,5 M.\nBước 3: pOH = -lg 0,5 = lg 2 = 0,3, nên pH = 14 - 0,3 = 13,7, khớp với kết quả 13,7.\nKiểm tra: pH nằm giữa 13 ([OH⁻] = 0,1 M) và 14 ([OH⁻] = 1 M) với [OH⁻] = 0,5 M, hợp lí.\nLỗi thường gặp: 13,0 nếu lấy [OH⁻] = 0,1 M (quên chia 0,2 L); 12,7 ứng với [OH⁻] = 0,05 M; 14,0 ứng với [OH⁻] = 1 M.\nMẹo: bài điện phân NaCl có màng ngăn: n(OH⁻) = n(e) = I·t/F; pH tính theo [OH⁻]. Nhớ lg 2 ≈ 0,3, lg 5 ≈ 0,7 để tính nhanh. Nếu không có màng ngăn thì OH⁻ bị Cl2 tiêu thụ, pH không tăng như vậy."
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
    "explanation": "Bước 1: PVC là polymer của vinyl chloride, mắt xích -CH2-CHCl- có M = 62,5. Theo đề, mỗi phân tử C2H4 tạo một mắt xích PVC (C2H4 → CH2=CHCl → PVC), nên n(C2H4) = n(mắt xích PVC). Hiệu suất chung chia cho lượng C2H4 cần dùng vì nguyên liệu phải nhiều hơn lí thuyết.\nBước 2: n(mắt xích) = 125/62,5 = 2 kmol, nên n(C2H4 lí thuyết) = 2 kmol (56 kg). Với hiệu suất 50%: n(C2H4 cần dùng) = 2/0,5 = 4 kmol.\nBước 3: m(C2H4) = 4 × 28 = 112 kg, khớp với kết quả 112 kg.\nKiểm tra: 112 × 0,5 = 56 kg C2H4 thực sự chuyển hóa, tạo 2 kmol PVC (125 kg), đúng.\nLỗi thường gặp: 56 kg nếu bỏ qua hiệu suất; 224 kg nếu chia cho hiệu suất 2 lần (hoặc dùng hiệu suất 25%); 62,5 kg chỉ là khối lượng 1 kmol mắt xích.\nMẹo: dù điều chế từ CH≡CH hay từ C2H4 qua CH2=CHCl thì sơ đồ hợp thức vẫn là 1 : 1 theo mắt xích; chia cho H% khi tính chất tham gia, nhân khi tính sản phẩm. Dùng đơn vị kmol với kg cho gọn."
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
    "explanation": "Bước 1: Tripeptide Ala-Ala-Gly có 2 liên kết peptit và 1 nhóm -COOH cuối, nên thủy phân trong kiềm: Ala-Ala-Gly + 3NaOH → 2Ala-Na + Gly-Na + H2O. NaOH ban đầu có thể dư, chất rắn khan sau cô cạn gồm muối và NaOH dư.\nBước 2: n(NaOH phản ứng) = 3 × 0,1 = 0,3 mol; n(NaOH ban đầu) = 0,4 × 1 = 0,4 mol nên NaOH dư 0,1 mol (m = 4 g). Muối: n(Ala-Na) = 0,2 mol (m = 0,2 × 111 = 22,2 g); n(Gly-Na) = 0,1 mol (m = 0,1 × 97 = 9,7 g). Tổng muối = 31,9 g.\nBước 3: Chất rắn khan = 31,9 + 4 = 35,9 g, khớp với kết quả 35,9 g.\nKiểm tra bằng bảo toàn khối lượng: M(Ala-Ala-Gly) = 89 × 2 + 75 - 18 × 2 = 217 g/mol, m(peptide) = 21,7 g; m(NaOH) = 16 g; m(H2O) = 1,8 g; 21,7 + 16 - 1,8 = 35,9 g, đúng.\nLỗi thường gặp: 31,9 g quên NaOH dư; 37,7 g nếu cộng thêm khối lượng nước (35,9 + 1,8); 34,1 g nếu trừ thêm nước một lần nữa.\nMẹo: kiểm tra NaOH dư trước khi tính chất rắn; n(NaOH phản ứng) = số mắt xích × n(peptide)."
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
    "explanation": "Bước 1: Mg mạnh hơn Fe nên phản ứng trước với Ag⁺: Mg + 2Ag⁺ → Mg²⁺ + 2Ag; sau khi Mg hết, Ag⁺ còn dư mới phản ứng với Fe: Fe + 2Ag⁺ → Fe²⁺ + 2Ag. Chất rắn gồm Ag và kim loại dư. Cần xét Ag⁺ có đủ cho cả hai không.\nBước 2: n(Ag⁺) = 0,3 × 1 = 0,3 mol. Mg (0,1 mol) cần 0,2 mol Ag⁺, tạo 0,2 mol Ag. Ag⁺ còn 0,1 mol, Fe phản ứng 0,05 mol, tạo 0,1 mol Ag; Fe dư 0,1 - 0,05 = 0,05 mol (m = 2,8 g).\nBước 3: Chất rắn gồm Ag 0,3 mol (32,4 g) và Fe dư 2,8 g, tổng = 35,2 g, khớp với kết quả 35,2 g.\nKiểm tra bằng electron: Mg nhường 0,2 mol e, Fe phản ứng nhường 0,05 × 2 = 0,1 mol e, tổng 0,3 mol e = n(Ag⁺) (mỗi Ag⁺ nhận 1e), đúng.\nLỗi thường gặp: 32,4 g nếu quên Fe dư; 38,0 g nếu coi cả 0,1 mol Fe (5,6 g) còn nguyên (32,4 + 5,6); 43,2 g nếu tính 0,4 mol Ag.\nMẹo: dạng nhiều kim loại + ion kim loại: phản ứng theo thứ tự tính khử giảm dần; tổng electron nhường của kim loại bằng số mol Ag⁺ bị khử (khi Ag⁺ hết)."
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
    "explanation": "Bước 1: Chất béo (triglyceride) xà phòng hóa: chất béo + 3NaOH → 3 muối + glycerol. Số mol NaOH gấp 3 lần số mol glycerol (0,06 = 3 × 0,02), phù hợp với cấu tạo triglyceride. Dùng bảo toàn khối lượng: m(chất béo) + m(NaOH) = m(muối) + m(glycerol).\nBước 2: m(NaOH) = 0,06 × 40 = 2,4 g. m(glycerol) = 0,02 × 92 = 1,84 g. m(chất béo) = 17,24 g.\nBước 3: m(muối) = 17,24 + 2,4 - 1,84 = 17,8 g, khớp với kết quả 17,8 g.\nKiểm tra: khối lượng muối trung bình = 17,8/0,06 ≈ 296,7 g/mol, rất phù hợp với muối sodium của các acid béo C17 (M từ 304 đến 306) và C15 (278).\nLỗi thường gặp: 19,64 g nếu quên trừ khối lượng glycerol (17,24 + 2,4); 15,4 g nếu quên cộng NaOH (17,24 - 1,84); 21,48 g nếu cộng nhầm cả glycerol (17,24 + 2,4 + 1,84).\nMẹo: bài xà phòng hóa chất béo luôn dùng bảo toàn khối lượng với glycerol; n(glycerol) = n(chất béo) = n(NaOH)/3."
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
    "explanation": "Bước 1: Lysine có 2 nhóm -NH2 và 1 nhóm -COOH. Thay vì tính từng bước, coi X là hỗn hợp lysine và HCl; khi cho NaOH vào, NaOH phản ứng với nhóm -COOH của lysine và với H⁺ (từ HCl hoặc từ nhóm -NH3⁺). Tổng n(NaOH) = n(-COOH) + n(HCl).\nBước 2: n(Lys) = 0,1 mol nên n(-COOH) = 0,1 mol. n(HCl) = 0,2 × 1 = 0,2 mol. Vậy n(NaOH) = 0,1 + 0,2 = 0,3 mol. (Cách khác: Lys + 2HCl tạo (ClH3N)2R-COOH; muối này cần 2NaOH cho 2 nhóm -NH3Cl và 1NaOH cho -COOH, tức 3 mol NaOH trên mỗi mol lysine, 0,3 mol.)\nBước 3: V = n/C = 0,3/1 = 0,3 L = 300 mL, khớp với kết quả 300.\nKiểm tra: n(NaOH) = 3n(Lys) = 0,3 mol vì HCl dùng đúng 2 mol cho 1 mol lysine (đủ trung hòa 2 nhóm -NH2), đúng.\nLỗi thường gặp: 100 mL ứng với 0,1 mol (chỉ tính nhóm -COOH); 200 mL ứng với 0,2 mol (chỉ tính HCl); 400 mL ứng với 0,4 mol (nhầm thêm một nhóm).\nMẹo: gặp \"amino acid + HCl rồi + NaOH\" thì coi cả hỗn hợp: n(NaOH) = n(-COOH) + n(HCl) mà không cần biết HCl dư hay thiếu so với -NH2."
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
