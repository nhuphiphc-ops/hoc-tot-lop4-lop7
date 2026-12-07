// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH VẬT LÍ 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_PHYSICS12 = [
  {
    "id": 1,
    "title": "Chặng 1: Vật Lí Nhiệt & Thuyết Động Học Phân Tử",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Nhiệt độ, nhiệt dung riêng, nhiệt nóng chảy, hóa hơi và định luật 1 NĐLH",
    "icon": "BookOpen",
    "color": "from-sky-600 to-blue-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Khí Lí Tưởng & Các Đẳng Quá Trình",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Định luật Boyle, Charles, phương trình Clapeyron - Mendeleev",
    "icon": "Compass",
    "color": "from-indigo-600 to-purple-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Từ Trường & Cảm Ứng Điện Từ",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Lực từ, cảm ứng từ, từ thông và suất điện động cảm ứng Faraday",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Vật Lí Hạt Nhân & Luyện Đề Tốt Nghiệp THPT 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Năng lượng liên kết, chu kỳ bán rã, phân hạch, nhiệt hạch",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_PHYSICS12 = [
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

export const WEEKS_METADATA_PHYSICS12 = {
  "1": {
    "title": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
    "stageId": 1,
    "category": "theory",
    "desc": "Chuyển đổi °C ↔ K, công thức Q = mcΔt và bảng nhiệt dung riêng các chất."
  },
  "2": {
    "title": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
    "stageId": 1,
    "category": "theory",
    "desc": "Công thức Q = λm (nóng chảy) và Q = Lm (hóa hơi); bài toán cân bằng nhiệt."
  },
  "3": {
    "title": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
    "stageId": 1,
    "category": "application",
    "desc": "ΔU = Q + A; quy ước dấu khi khí nhận/tỏa nhiệt và khí thực hiện/nhận công."
  },
  "4": {
    "title": "Chu trình Carnot và hiệu suất động cơ nhiệt",
    "stageId": 1,
    "category": "application",
    "desc": "Hiệu suất η = 1 - T₂/T₁; bài toán tính công, nhiệt lượng thu/tỏa trong chu trình."
  },
  "5": {
    "title": "Định luật II nhiệt động lực học và Entropy",
    "stageId": 1,
    "category": "theory",
    "desc": "Phát biểu Clausius, Kelvin - Planck; chiều diễn biến tự nhiên của quá trình."
  },
  "6": {
    "title": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
    "stageId": 1,
    "category": "theory",
    "desc": "Mô hình phân tử khí; công thức áp suất p = (1/3)mn⟨v²⟩ và liên hệ nhiệt độ - động năng."
  },
  "7": {
    "title": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
    "stageId": 1,
    "category": "advanced",
    "desc": "Tốc độ bình phương trung bình, tốc độ trung bình và phân bố theo nhiệt độ."
  },
  "8": {
    "title": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
    "stageId": 1,
    "category": "application",
    "desc": "Phương pháp nhiệt lượng kế; bài toán cân bằng nhiệt với sự đổi thể."
  },
  "9": {
    "title": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp 8 tuần; đề ôn tập tổng hợp các chủ đề nhiệt học."
  },
  "10": {
    "title": "Mô hình khí lí tưởng và phương trình trạng thái",
    "stageId": 2,
    "category": "theory",
    "desc": "Phương trình pV = nRT (Clapeyron - Mendeleev); tính p, V, T trong trạng thái cho trước."
  },
  "11": {
    "title": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
    "stageId": 2,
    "category": "application",
    "desc": "p₁V₁ = p₂V₂ (T = const); đồ thị p-V và bài toán tính thể tích/áp suất."
  },
  "12": {
    "title": "Định luật Charles: Quá trình đẳng tích",
    "stageId": 2,
    "category": "application",
    "desc": "p/T = const (V = const); ứng dụng vào nhiệt kế khí và bình kín."
  },
  "13": {
    "title": "Định luật Gay-Lussac: Quá trình đẳng áp",
    "stageId": 2,
    "category": "application",
    "desc": "V/T = const (p = const); bài toán xi lanh pittông và bơm khí đẳng áp."
  },
  "14": {
    "title": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
    "stageId": 2,
    "category": "advanced",
    "desc": "Giải bài toán kết hợp nhiều quá trình; bài toán hỗn hợp khí và số mol."
  },
  "15": {
    "title": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
    "stageId": 2,
    "category": "exam",
    "desc": "Ma trận đề ôn tập tổng hợp chuẩn GDPT 2026 phần Nhiệt học và Khí lí tưởng."
  },
  "16": {
    "title": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
    "stageId": 2,
    "category": "theory",
    "desc": "Độ ẩm tuyệt đối, độ ẩm tương đối; bài toán tính điểm sương và sương mù."
  },
  "17": {
    "title": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
    "stageId": 2,
    "category": "theory",
    "desc": "Hệ số căng mặt ngoài σ; công thức lực F = σl và chiều cao mao dẫn."
  },
  "18": {
    "title": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "stageId": 2,
    "category": "application",
    "desc": "Góc tiếp xúc; ứng dụng trong màng lọc nước, in ấn và công nghệ bề mặt."
  },
  "19": {
    "title": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "stageId": 3,
    "category": "theory",
    "desc": "Véc-tơ cảm ứng từ B (Tesla); đường sức từ của nam châm thẳng và khung dây."
  },
  "20": {
    "title": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "stageId": 3,
    "category": "application",
    "desc": "F = BIl sinα; quy tắc bàn tay trái; bài toán tính lực và phương chiều."
  },
  "21": {
    "title": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "stageId": 3,
    "category": "application",
    "desc": "f = qvB sinα; chuyển động tròn đều của electron và proton trong từ trường."
  },
  "22": {
    "title": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "stageId": 3,
    "category": "theory",
    "desc": "B = μ₀I/(2πr) và B = μ₀nI; nguyên tắc chồng chất từ trường tại điểm."
  },
  "23": {
    "title": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "stageId": 3,
    "category": "theory",
    "desc": "Φ = BS cosα; suất điện động cảm ứng e = -ΔΦ/Δt; điều kiện xuất hiện dòng cảm ứng."
  },
  "24": {
    "title": "Suất điện động cảm ứng và định luật Lenz",
    "stageId": 3,
    "category": "application",
    "desc": "Chiều dòng điện cảm ứng; bài toán tính e khi khung quay hoặc từ thông biến thiên."
  },
  "25": {
    "title": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "stageId": 3,
    "category": "advanced",
    "desc": "e = -L(ΔI/Δt); W = LI²/2; bài toán mạch RL và thời gian thiết lập dòng điện."
  },
  "26": {
    "title": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "stageId": 3,
    "category": "application",
    "desc": "Định luật Snell: n₁sinθ₁ = n₂sinθ₂; góc giới hạn sinθ_gh = n₂/n₁; ứng dụng sợi quang."
  },
  "27": {
    "title": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "stageId": 3,
    "category": "advanced",
    "desc": "Tổng hợp bài toán lực từ, cảm ứng từ, từ thông và tự cảm cho kỳ thi."
  },
  "28": {
    "title": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "stageId": 4,
    "category": "theory",
    "desc": "Ký hiệu ᴬ_Z X; điện tích và khối lượng proton, neutron; đồng vị."
  },
  "29": {
    "title": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "stageId": 4,
    "category": "application",
    "desc": "Δm = Zm_p + Nm_n - m_X; E_lk = Δm.c²; năng lượng liên kết riêng và bền vững hạt nhân."
  },
  "30": {
    "title": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "stageId": 4,
    "category": "theory",
    "desc": "Viết phương trình phóng xạ; N(t) = N₀.(1/2)^(t/T); tính khối lượng còn lại."
  },
  "31": {
    "title": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "stageId": 4,
    "category": "application",
    "desc": "Viết và cân bằng phương trình hạt nhân; tính năng lượng tỏa ra từ độ hụt khối."
  },
  "32": {
    "title": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "stageId": 4,
    "category": "advanced",
    "desc": "Phân hạch U-235; hệ số nhân neutron k; bài toán năng lượng lò phản ứng hạt nhân."
  },
  "33": {
    "title": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "stageId": 4,
    "category": "advanced",
    "desc": "Nhiệt hạch D + T → He-4; so sánh năng lượng phân hạch và nhiệt hạch; Mặt Trời."
  },
  "34": {
    "title": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "stageId": 4,
    "category": "exam",
    "desc": "10 câu trắc nghiệm chuẩn cấu trúc đề Quốc gia về Nhiệt động lực học và Khí."
  },
  "35": {
    "title": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "stageId": 4,
    "category": "exam",
    "desc": "10 câu trắc nghiệm tổng hợp Từ trường, Cảm ứng điện từ và Hạt nhân nguyên tử."
  }
};


export const QUESTION_BANK_PHYSICS12 = [
  {
    "id": "P12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đổi thang nhiệt độ Celsius sang Kelvin",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiệt độ phòng là 27 °C. Nhiệt độ này theo thang Kelvin (lấy 0 °C = 273 K) là bao nhiêu?",
    "options": [
      "246 K",
      "27 K",
      "300 K",
      "573 K"
    ],
    "correctIndex": 2,
    "hint": "Hệ thức giữa hai thang: T(K) = t(°C) + 273. Hãy xem phải cộng hay trừ.",
    "explanation": "Bước 1: Công thức đổi thang: T = t + 273.\nBước 2: Thay số: T = 27 + 273 = 300 K.\nPhương án 246 K là do trừ thay vì cộng (27 − 273 = −246, lại bỏ dấu). Phương án 27 K là quên đổi thang. Phương án 573 K là cộng 273 hai lần (300 + 273). Mẹo nhớ: nhiệt độ Kelvin luôn lớn hơn nhiệt độ Celsius và không bao giờ âm."
  },
  {
    "id": "P12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Độ không tuyệt đối",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiệt độ 0 K (độ không tuyệt đối) tương ứng với bao nhiêu độ Celsius (làm tròn)?",
    "options": [
      "−100 °C",
      "0 °C",
      "−273 °C",
      "273 °C"
    ],
    "correctIndex": 2,
    "hint": "Dùng t = T − 273 với T = 0 K.",
    "explanation": "Từ T = t + 273 suy ra t = T − 273. Với T = 0 K thì t = 0 − 273 = −273 °C.\nPhương án 0 °C là nhiệt độ đóng băng của nước (273 K), không phải 0 K. Phương án 273 °C là nhầm dấu. Phương án −100 °C không có cơ sở. Độ không tuyệt đối là nhiệt độ thấp nhất có thể, tại đó (theo mô hình cổ điển) các phân tử ngừng chuyển động nhiệt."
  },
  {
    "id": "P12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh độ tăng nhiệt độ khi nhận cùng nhiệt lượng",
    "category": "application",
    "difficulty": "easy",
    "question": "Bảng nhiệt dung riêng (J/kg·K): nước 4200; nhôm 880; đồng 380; chì 130. Bốn vật đều có khối lượng 1 kg, cùng nhiệt độ ban đầu, cùng nhận nhiệt lượng 1000 J. Vật nào có nhiệt độ tăng nhiều nhất?",
    "options": [
      "Nhôm (tăng khoảng 1,14 K)",
      "Chì (tăng khoảng 7,7 K)",
      "Nước (tăng khoảng 0,24 K)",
      "Đồng (tăng khoảng 2,6 K)"
    ],
    "correctIndex": 1,
    "hint": "Từ Q = mcΔt suy ra Δt = Q/(mc). Với Q và m như nhau, Δt tỉ lệ nghịch với c.",
    "explanation": "Bước 1: Δt = Q/(mc).\nBước 2: Chì: 1000/(1×130) ≈ 7,7 K; đồng: 1000/380 ≈ 2,6 K; nhôm: 1000/880 ≈ 1,14 K; nước: 1000/4200 ≈ 0,24 K.\nKết luận: chất có c nhỏ nhất (chì) nóng lên nhanh nhất. Lỗi hay gặp là nghĩ chất có c lớn thì nóng nhanh; thực ra c lớn nghĩa là cần nhiều nhiệt hơn để tăng 1 K nên nóng lên chậm."
  },
  {
    "id": "P12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt lượng đun nóng nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Cần cung cấp nhiệt lượng bao nhiêu để đun 2 kg nước từ 20 °C lên 70 °C? Biết nhiệt dung riêng của nước là 4200 J/(kg·K).",
    "options": [
      "756 kJ",
      "42 kJ",
      "210 kJ",
      "420 kJ"
    ],
    "correctIndex": 3,
    "hint": "Q = mcΔt với Δt = t₂ − t₁ (hiệu hai nhiệt độ, không phải tổng).",
    "explanation": "Bước 1: Δt = 70 − 20 = 50 °C = 50 K.\nBước 2: Q = mcΔt = 2 × 4200 × 50 = 420 000 J = 420 kJ.\nPhương án 756 kJ do lấy Δt = 70 + 20 = 90. Phương án 210 kJ do quên nhân khối lượng 2 kg. Phương án 42 kJ do sai bậc 10 khi đổi đơn vị. Chú ý: độ biến thiên 1 °C bằng độ biến thiên 1 K nên không cần đổi sang Kelvin khi tính Δt."
  },
  {
    "id": "P12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đọc đồ thị nhiệt độ - thời gian khi đun",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai chất lỏng A và B có cùng khối lượng, được đun bằng hai bếp cùng công suất không đổi (nhiệt toả ra bị thu hết). Đồ thị nhiệt độ theo thời gian của A dốc hơn đồ thị của B. Kết luận nào đúng?",
    "options": [
      "Nhiệt dung riêng của A nhỏ hơn của B",
      "Không so sánh được vì chưa biết nhiệt độ ban đầu",
      "Nhiệt dung riêng của A lớn hơn của B",
      "Nhiệt dung riêng của A bằng của B"
    ],
    "correctIndex": 0,
    "hint": "Nhiệt lượng nhận được Q = Pt = mcΔt, suy ra độ dốc Δt/t = P/(mc).",
    "explanation": "Bước 1: Vì Q = P·t = m·c·Δt nên độ dốc của đồ thị Δt/t = P/(m·c).\nBước 2: P và m như nhau nên độ dốc tỉ lệ nghịch với c. A dốc hơn → c của A nhỏ hơn c của B.\nPhương án 'lớn hơn' là lỗi đảo quan hệ. Phương án 'Không so sánh được vì chưa biết nhiệt độ ban đầu' sai vì độ dốc không phụ thuộc nhiệt độ ban đầu. Ví dụ: dầu ăn nóng nhanh hơn nước trong cùng điều kiện vì c dầu (≈ 2000) nhỏ hơn c nước (4200)."
  },
  {
    "id": "P12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Giải thích khí hậu ven biển",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các vùng ven biển thường có biên độ nhiệt ngày - đêm nhỏ hơn vùng sa mạc?",
    "options": [
      "Nước có nhiệt dung riêng lớn nên nóng lên và nguội đi chậm, điều hoà nhiệt độ",
      "Nước có nhiệt dung riêng nhỏ nên nóng lên rất nhanh",
      "Cát có nhiệt dung riêng lớn hơn nước nên giữ nhiệt tốt hơn",
      "Nước không nhận nhiệt từ Mặt Trời"
    ],
    "correctIndex": 0,
    "hint": "So sánh nhiệt dung riêng của nước (4200 J/kg·K) với của cát, đá (khoảng 800).",
    "explanation": "Với cùng khối lượng và cùng nhiệt lượng thu hoặc toả, độ biến thiên nhiệt độ Δt = Q/(mc) tỉ lệ nghịch với c. Nước có c ≈ 4200 J/(kg·K), gấp khoảng 5 lần đất cát (≈ 800). Nên ban ngày nước ấm lên ít, ban đêm nguội đi ít, làm không khí ven biển mát hơn ban ngày và ấm hơn ban đêm. Sa mạc ngược lại: cát có c nhỏ nên nóng nhanh, nguội nhanh. Hai phương án nhiễu đảo ngược quan hệ giữa c và tốc độ đổi nhiệt độ."
  },
  {
    "id": "P12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Động năng chuyển thành nhiệt",
    "category": "application",
    "difficulty": "medium",
    "question": "Một viên đạn chì bay với tốc độ 200 m/s cắm vào tường, toàn bộ động năng chuyển thành nhiệt làm nóng viên đạn. Cho c_chì = 130 J/(kg·K). Độ tăng nhiệt độ của viên đạn xấp xỉ bao nhiêu?",
    "options": [
      "4,8 K",
      "77 K",
      "154 K",
      "308 K"
    ],
    "correctIndex": 2,
    "hint": "Cho ½mv² = mcΔt; khối lượng m triệt tiêu hai vế.",
    "explanation": "Bước 1: ½mv² = mcΔt ⇒ Δt = v²/(2c).\nBước 2: Δt = 200²/(2 × 130) = 40 000/260 ≈ 153,8 K ≈ 154 K.\nPhương án 308 K do quên hệ số ½ (40 000/130). Phương án 77 K do áp dụng hệ số ½ hai lần (40 000/(4×130)). Phương án 4,8 K do dùng c của nước 4200 (20 000/4200). Độ tăng nhiệt này không phụ thuộc khối lượng viên đạn."
  },
  {
    "id": "P12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tìm nhiệt dung riêng bằng cân bằng nhiệt",
    "category": "application",
    "difficulty": "hard",
    "question": "Thả một miếng kim loại khối lượng 0,2 kg đã nung tới 100 °C vào 0,4 kg nước ở 20 °C. Nhiệt độ cân bằng là 25 °C (bỏ qua nhiệt lượng hao phí và nhiệt dung của bình). Biết c_nước = 4200 J/(kg·K). Nhiệt dung riêng của kim loại là:",
    "options": [
      "525 J/(kg·K)",
      "140 J/(kg·K)",
      "560 J/(kg·K)",
      "112 J/(kg·K)"
    ],
    "correctIndex": 2,
    "hint": "Q toả (kim loại) = Q thu (nước). Chú ý Δt của kim loại là 100 − 25.",
    "explanation": "Bước 1: Q_thu = 0,4 × 4200 × (25 − 20) = 8400 J.\nBước 2: Q_toả = 0,2 × c × (100 − 25) = 15c (J).\nBước 3: 15c = 8400 ⇒ c = 560 J/(kg·K).\nPhương án 525 do lấy Δt kim loại = 100 − 20 = 80. Phương án 140 do đổi chỗ hai khối lượng (0,4 và 0,2). Phương án 112 do quên nhân khối lượng 0,2 kg (8400/75). Giá trị 560 gần với nhiệt dung riêng của sắt (≈ 460 - 500) nên hợp lí."
  },
  {
    "id": "P12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Bình nước nóng có hiệu suất",
    "category": "application",
    "difficulty": "hard",
    "question": "Một bình nước nóng có công suất 2 kW, hiệu suất 80%, dùng để đun 50 kg nước từ 20 °C lên 60 °C (c = 4200 J/kg·K). Thời gian đun là bao nhiêu?",
    "options": [
      "5250 s (khoảng 87,5 phút)",
      "8400 s",
      "4200 s",
      "3360 s"
    ],
    "correctIndex": 0,
    "hint": "Nhiệt lượng có ích Q = mcΔt; công suất có ích = H × P.",
    "explanation": "Bước 1: Q_ích = 50 × 4200 × 40 = 8,4 × 10⁶ J.\nBước 2: Công suất có ích = 0,8 × 2000 = 1600 W.\nBước 3: t = Q/P_ích = 8,4×10⁶/1600 = 5250 s ≈ 87,5 phút.\nPhương án 4200 s là bỏ qua hiệu suất (8,4×10⁶/2000). Phương án 3360 s do chia cho P/H = 2500 W (nhân ngược hiệu suất). Phương án 8400 s do nhầm 2 kW thành 1000 W."
  },
  {
    "id": "P12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Trộn nước nóng và lạnh có hao phí",
    "category": "application",
    "difficulty": "hard",
    "question": "Trộn 2 kg nước ở 80 °C với m kg nước ở 20 °C, nhiệt độ cuối cùng là 40 °C. Biết 10% nhiệt lượng do nước nóng toả ra bị hao phí ra môi trường. Giá trị của m là:",
    "options": [
      "4,0 kg",
      "4,4 kg",
      "3,24 kg",
      "3,6 kg"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt lượng nước lạnh thu = 90% nhiệt lượng nước nóng toả.",
    "explanation": "Bước 1: Q_toả = 2 × 4200 × (80 − 40) = 336 000 J.\nBước 2: Q_thu = 0,9 × 336 000 = 302 400 J = m × 4200 × (40 − 20) = 84 000m.\nBước 3: m = 302 400/84 000 = 3,6 kg.\nNếu bỏ qua hao phí sẽ được m = 4,0 kg. Phương án 4,4 kg do nhân thêm 1,1 thay vì 0,9. Phương án 3,24 kg do áp dụng hệ số 0,9 hai lần. Vì hao phí nên cần ít nước lạnh hơn so với lí tưởng."
  },
  {
    "id": "P12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đơn vị của nhiệt nóng chảy riêng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hệ SI, đơn vị của nhiệt nóng chảy riêng λ là:",
    "options": [
      "J",
      "J/kg",
      "J/(kg·K)",
      "kg/J"
    ],
    "correctIndex": 1,
    "hint": "Từ Q = λm suy ra λ = Q/m.",
    "explanation": "Từ công thức Q = λm ⇒ λ = Q/m, với Q đo bằng J và m đo bằng kg nên λ có đơn vị J/kg. Phương án J/(kg·K) là đơn vị của nhiệt dung riêng c (vì Q = mcΔt). Phương án J là đơn vị của nhiệt lượng. Phương án kg/J là nghịch đảo của đơn vị đúng. Ví dụ: λ của nước đá là 3,34×10⁵ J/kg, nghĩa là 1 kg nước đá ở 0 °C cần 3,34×10⁵ J để tan hoàn toàn."
  },
  {
    "id": "P12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ trong quá trình nóng chảy",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nung nóng một tinh thể (ví dụ nước đá) ở áp suất không đổi, trong suốt quá trình nó đang nóng chảy thì nhiệt độ của nó:",
    "options": [
      "Tăng rồi giảm",
      "Tăng đều theo thời gian",
      "Giảm dần",
      "Không thay đổi"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt cung cấp lúc này dùng để phá vỡ cấu trúc tinh thể, không làm tăng động năng phân tử.",
    "explanation": "Trong lúc nóng chảy, nhiệt lượng cung cấp được dùng để phá vỡ liên kết trong mạng tinh thể (tăng thế năng tương tác) nên động năng trung bình của phân tử không đổi, tức nhiệt độ giữ nguyên (0 °C với nước đá ở 1 atm) cho tới khi tan hết. Trên đồ thị nhiệt độ - thời gian, đoạn này nằm ngang. Phương án 'tăng đều' chỉ đúng khi chất ở trạng thái rắn hoặc lỏng thuần nhất; thủy tinh, nhựa là chất vô định hình nên mềm dần chứ không có nhiệt độ nóng chảy xác định."
  },
  {
    "id": "P12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt lượng làm tan nước đá",
    "category": "application",
    "difficulty": "easy",
    "question": "Cần cung cấp bao nhiêu nhiệt lượng để làm tan hoàn toàn 2 kg nước đá ở 0 °C? Biết λ = 3,34×10⁵ J/kg.",
    "options": [
      "3,34×10⁵ J",
      "6,68×10⁸ J",
      "6,68×10⁵ J",
      "1,67×10⁵ J"
    ],
    "correctIndex": 2,
    "hint": "Q = λm, nước đá đã ở sẵn 0 °C nên không có giai đoạn sưởi ấm.",
    "explanation": "Bước 1: Q = λm.\nBước 2: Q = 3,34×10⁵ × 2 = 6,68×10⁵ J.\nPhương án 1,67×10⁵ J là chia thay vì nhân. Phương án 3,34×10⁵ J là quên nhân với khối lượng 2 kg. Phương án 6,68×10⁸ J do đổi nhầm khối lượng thành 2000 kg. Nhớ: λ tính theo kg, nên phải đổi khối lượng về kg trước khi thay số."
  },
  {
    "id": "P12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ thị sự đổi thể của nước",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nung nóng liên tục khối nước đá từ −10 °C đến khi thành hơi nước ở nhiệt độ cao hơn 100 °C (áp suất 1 atm, công suất nung không đổi). Đồ thị nhiệt độ theo thời gian có mấy đoạn nằm ngang và chúng ứng với quá trình nào?",
    "options": [
      "3 đoạn: nóng chảy, sôi và ngưng tụ",
      "1 đoạn: chỉ ứng với nóng chảy ở 0 °C",
      "2 đoạn: nóng chảy ở 0 °C và hoá hơi ở 100 °C",
      "2 đoạn: nóng chảy ở 0 °C và đông đặc ở −10 °C"
    ],
    "correctIndex": 2,
    "hint": "Đoạn nằm ngang nghĩa là nhiệt độ không đổi dù vẫn nhận nhiệt: đó là lúc đổi thể.",
    "explanation": "Quá trình gồm 5 giai đoạn: (1) nước đá nóng từ −10 đến 0 °C; (2) nóng chảy ở 0 °C (nằm ngang); (3) nước nóng từ 0 đến 100 °C; (4) sôi, hoá hơi ở 100 °C (nằm ngang, dài nhất vì L = 2,26×10⁶ J/kg lớn hơn λ = 3,34×10⁵ J/kg); (5) hơi nước nóng lên trên 100 °C. Vậy có 2 đoạn nằm ngang. Ngưng tụ và đông đặc là các quá trình toả nhiệt, không xảy ra khi đang nung nóng."
  },
  {
    "id": "P12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng nhiệt lượng nhiều giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cần bao nhiêu nhiệt lượng để biến 0,1 kg nước đá ở −10 °C thành nước ở 20 °C? Cho c_đá = 2100 J/kg·K, c_nước = 4200 J/kg·K, λ = 3,34×10⁵ J/kg.",
    "options": [
      "1,05×10⁴ J",
      "4,18×10⁴ J",
      "3,55×10⁴ J",
      "4,39×10⁴ J"
    ],
    "correctIndex": 3,
    "hint": "Chia làm 3 giai đoạn: đá −10 → 0 °C; nóng chảy; nước 0 → 20 °C.",
    "explanation": "Bước 1: Q₁ = 0,1 × 2100 × 10 = 2100 J.\nBước 2: Q₂ = λm = 3,34×10⁵ × 0,1 = 33 400 J.\nBước 3: Q₃ = 0,1 × 4200 × 20 = 8400 J.\nTổng Q = 2100 + 33 400 + 8400 = 43 900 J ≈ 4,39×10⁴ J.\nPhương án 4,18×10⁴ J bỏ giai đoạn sưởi ấm đá (Q₁). Phương án 3,55×10⁴ J bỏ giai đoạn sưởi nước (Q₃). Phương án 1,05×10⁴ J chỉ cộng Q₁ và Q₃, quên nhiệt nóng chảy."
  },
  {
    "id": "P12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Bỏng hơi nước và bỏng nước sôi",
    "category": "application",
    "difficulty": "medium",
    "question": "10 g hơi nước ở 100 °C chạm vào da, ngưng tụ thành nước rồi nguội xuống 37 °C. Nhiệt lượng toả ra là bao nhiêu? Cho L = 2,26×10⁶ J/kg, c_nước = 4200 J/kg·K.",
    "options": [
      "Khoảng 2,52×10⁷ J",
      "Khoảng 2,65×10³ J",
      "Khoảng 2,26×10⁴ J",
      "Khoảng 2,52×10⁴ J"
    ],
    "correctIndex": 3,
    "hint": "Q = Lm (ngưng tụ) + mcΔt (nguội từ 100 xuống 37 °C).",
    "explanation": "Bước 1: Ngưng tụ: Q₁ = Lm = 2,26×10⁶ × 0,01 = 22 600 J.\nBước 2: Nguội: Q₂ = 0,01 × 4200 × (100 − 37) = 2646 J.\nBước 3: Q = 22 600 + 2646 = 25 246 J ≈ 2,52×10⁴ J.\nPhương án 2,65×10³ J chỉ tính giai đoạn nguội. Phương án 2,26×10⁴ J quên giai đoạn nguội. Phương án 2,52×10⁷ J do không đổi 10 g ra 0,01 kg. Nhiệt toả ra gấp gần 10 lần so với 10 g nước sôi cùng hạ xuống 37 °C, đó là lí do bỏng hơi nặng hơn."
  },
  {
    "id": "P12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cân bằng nhiệt có tan đá",
    "category": "application",
    "difficulty": "medium",
    "question": "Thả 100 g nước đá ở 0 °C vào 300 g nước ở 30 °C (bỏ qua hao phí, c_nước = 4200 J/kg·K, λ = 3,34×10⁵ J/kg). Nhiệt độ khi cân bằng xấp xỉ là:",
    "options": [
      "22,5 °C",
      "0 °C (vẫn còn đá)",
      "15 °C",
      "2,6 °C"
    ],
    "correctIndex": 3,
    "hint": "Trước hết so sánh nhiệt nước toả ra khi hạ xuống 0 °C với nhiệt cần để tan hết đá.",
    "explanation": "Bước 1: Nước hạ xuống 0 °C toả tối đa 0,3 × 4200 × 30 = 37 800 J. Nhiệt cần làm tan hết đá: 0,1 × 3,34×10⁵ = 33 400 J < 37 800 J nên đá tan hết và nhiệt độ cuối t > 0.\nBước 2: 33 400 + 0,1×4200×t = 0,3×4200×(30 − t) ⇒ 33 400 + 420t = 37 800 − 1260t ⇒ t = 4400/1680 ≈ 2,6 °C.\nPhương án 22,5 °C là bỏ qua nhiệt nóng chảy. Phương án 15 °C là lấy trung bình cộng. Phương án 0 °C sai vì nhiệt toả ra đủ làm tan hết đá."
  },
  {
    "id": "P12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ lệ thời gian trên đồ thị đổi thể",
    "category": "theory",
    "difficulty": "hard",
    "question": "Cung cấp nhiệt công suất không đổi cho nước đá ở 0 °C. Đoạn nóng chảy kéo dài 8 phút. Hỏi sau đó nước (vừa tan hết ở 0 °C) cần khoảng bao lâu để nóng lên tới 100 °C? Cho λ = 3,34×10⁵ J/kg, c = 4200 J/kg·K.",
    "options": [
      "Khoảng 6,4 phút",
      "Khoảng 8 phút",
      "Khoảng 10 phút",
      "Khoảng 1,5 phút"
    ],
    "correctIndex": 2,
    "hint": "Thời gian tỉ lệ với nhiệt lượng cần: t₁ = λm/P và t₂ = mcΔt/P. Lập tỉ số t₂/t₁.",
    "explanation": "Bước 1: t₁ = λm/P; t₂ = mc·100/P.\nBước 2: t₂/t₁ = c·100/λ = 4200×100/3,34×10⁵ = 4,2×10⁵/3,34×10⁵ ≈ 1,26.\nBước 3: t₂ ≈ 1,26 × 8 ≈ 10,1 phút.\nPhương án 6,4 phút là lấy ngược tỉ số (0,795 × 8). Phương án 1,5 phút do dùng nhầm L = 2,26×10⁶. Phương án 8 phút là nghĩ hai giai đoạn có thời gian bằng nhau. Nhận xét: tan 1 kg nước đá tốn gần bằng nhiệt để đun 1 kg nước từ 0 lên 80 °C."
  },
  {
    "id": "P12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lượng nước hoá hơi của ấm điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ấm điện 1,5 kW có hiệu suất 80%. Nước trong ấm đã sôi ở 100 °C và tiếp tục được đun trong 5 phút. Khối lượng nước hoá hơi trong thời gian đó là bao nhiêu? Cho L = 2,26×10⁶ J/kg.",
    "options": [
      "Khoảng 0,249 kg",
      "Khoảng 0,00265 kg",
      "Khoảng 0,159 kg",
      "Khoảng 0,199 kg"
    ],
    "correctIndex": 2,
    "hint": "Nhiệt có ích = H·P·t (t đổi ra giây), dùng hết cho hoá hơi: Q = Lm.",
    "explanation": "Bước 1: t = 5 phút = 300 s; Q_ích = 0,8 × 1500 × 300 = 360 000 J.\nBước 2: m = Q/L = 360 000/2,26×10⁶ ≈ 0,159 kg.\nPhương án 0,199 kg do bỏ qua hiệu suất (450 000 J). Phương án 0,249 kg do chia công suất cho hiệu suất (P/H). Phương án 0,00265 kg do quên đổi phút ra giây (dùng t = 5 s). Nước đã sôi nên toàn bộ nhiệt dùng để hoá hơi, nhiệt độ giữ 100 °C."
  },
  {
    "id": "P12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sục hơi nước vào nước đá",
    "category": "application",
    "difficulty": "hard",
    "question": "Sục hơi nước ở 100 °C vào 0,4 kg nước đá ở 0 °C sao cho toàn bộ hỗn hợp thành nước ở 20 °C. Khối lượng hơi nước cần dùng xấp xỉ là bao nhiêu? Cho L = 2,26×10⁶ J/kg, λ = 3,34×10⁵ J/kg, c = 4200 J/kg·K.",
    "options": [
      "0,0515 kg",
      "0,0644 kg",
      "0,0624 kg",
      "0,0740 kg"
    ],
    "correctIndex": 1,
    "hint": "Hơi toả: ngưng tụ (Lm) rồi nguội 100 → 20 °C. Đá thu: tan (λ·0,4) rồi nóng 0 → 20 °C.",
    "explanation": "Bước 1: Nhiệt thu của đá: 0,4×3,34×10⁵ + 0,4×4200×20 = 133 600 + 33 600 = 167 200 J.\nBước 2: Nhiệt toả của hơi: m(2,26×10⁶ + 4200×80) = m × 2,596×10⁶ J.\nBước 3: m = 167 200/2,596×10⁶ ≈ 0,0644 kg.\nPhương án 0,0740 kg bỏ phần nước ngưng nguội 100 → 20 °C. Phương án 0,0515 kg bỏ phần nước từ đá nóng lên 20 °C. Phương án 0,0624 kg cho hơi nguội xuống 0 °C thay vì 20 °C."
  },
  {
    "id": "P12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Áp dụng ΔU = Q + A",
    "category": "application",
    "difficulty": "easy",
    "question": "Một lượng khí nhận nhiệt lượng 100 J và nhận công 50 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "ΔU = 150 J",
      "ΔU = 5000 J",
      "ΔU = 50 J",
      "ΔU = −150 J"
    ],
    "correctIndex": 0,
    "hint": "Cả Q và A đều dương vì khí nhận nhiệt và nhận công.",
    "explanation": "Định luật I nhiệt động lực học: ΔU = Q + A, với quy ước Q > 0 khi vật nhận nhiệt, A > 0 khi vật nhận công.\nThay số: ΔU = 100 + 50 = 150 J. Nội năng tăng.\nPhương án 50 J do trừ hai đại lượng (nhầm dấu). Phương án −150 J do đổi dấu cả hai. Phương án 5000 J do nhân thay vì cộng. Công thức này cộng đại số vì Q và A cùng là phần năng lượng truyền vào hệ."
  },
  {
    "id": "P12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Quy ước dấu trong định luật I",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong biểu thức ΔU = Q + A của định luật I nhiệt động lực học, trường hợp nào sau đây có Q < 0 và A > 0?",
    "options": [
      "Khí toả nhiệt và giãn nở",
      "Khí nhận nhiệt và giãn nở",
      "Khí nhận nhiệt và bị nén",
      "Khí toả nhiệt ra môi trường và bị nén"
    ],
    "correctIndex": 3,
    "hint": "Q < 0: vật toả nhiệt. A > 0: vật nhận công (bị nén).",
    "explanation": "Quy ước: Q > 0 khi hệ nhận nhiệt, Q < 0 khi hệ toả nhiệt; A > 0 khi hệ nhận công (bị nén), A < 0 khi hệ sinh công (giãn nở). Q < 0 và A > 0 tương ứng khí toả nhiệt và bị nén. Phương án 'nhận nhiệt và giãn nở' là Q > 0, A < 0. 'Nhận nhiệt và bị nén' là Q > 0, A > 0. 'Toả nhiệt và giãn nở' là Q < 0, A < 0. Mẹo: dấu dương = năng lượng đi vào khí."
  },
  {
    "id": "P12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Quá trình đẳng tích và định luật I",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khí trong một bình kín, thể tích không đổi, nhận nhiệt lượng 120 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "240 J",
      "−120 J",
      "120 J",
      "0 J"
    ],
    "correctIndex": 2,
    "hint": "Thể tích không đổi thì khí không thực hiện hay nhận công.",
    "explanation": "Thể tích không đổi nên A = 0 (công A = −pΔV = 0). Áp dụng ΔU = Q + A = 120 + 0 = 120 J: toàn bộ nhiệt nhận được làm tăng nội năng, biểu hiện bằng nhiệt độ khí tăng.\nPhương án 0 J nhầm với quá trình đẳng nhiệt của khí lí tưởng. Phương án −120 J nhầm dấu. Phương án 240 J do cộng nhầm hai lần Q. Trong quá trình đẳng tích: ΔU = Q."
  },
  {
    "id": "P12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Khí nhận nhiệt và sinh công",
    "category": "application",
    "difficulty": "medium",
    "question": "Khí trong xilanh nhận nhiệt lượng 600 J, đồng thời dãn nở đẩy pittông và thực hiện công 250 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "850 J",
      "350 J",
      "−350 J",
      "250 J"
    ],
    "correctIndex": 1,
    "hint": "Khí sinh công nên A có dấu âm khi áp dụng ΔU = Q + A.",
    "explanation": "Bước 1: Q = +600 J (nhận nhiệt); công khí sinh ra nên A = −250 J.\nBước 2: ΔU = Q + A = 600 − 250 = +350 J.\nPhương án 850 J do coi công sinh ra là dương. Phương án 250 J chỉ lấy độ lớn công. Phương án −350 J do nhầm dấu của kết quả. Vì ΔU > 0 nên nội năng tăng, nhiệt độ khí tăng."
  },
  {
    "id": "P12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nén khí nhanh trong bơm xe",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi bơm xe đạp nhanh, thân bơm nóng lên. Nguyên nhân chủ yếu nhìn từ định luật I là:",
    "options": [
      "Nội năng khí không đổi nên nhiệt độ không đổi",
      "Nén nhanh nên Q ≈ 0 và A > 0, do đó ΔU > 0 làm khí nóng lên",
      "Khí nhận nhiệt từ môi trường nhiều hơn công nén",
      "Khí giãn nở nên toả nhiệt ra thành bơm"
    ],
    "correctIndex": 1,
    "hint": "Nén nhanh thì khí chưa kịp trao đổi nhiệt với ngoài (Q ≈ 0).",
    "explanation": "Khi nén nhanh, khí không kịp trao đổi nhiệt với môi trường nên Q ≈ 0. Công nén A > 0 nên ΔU = Q + A ≈ A > 0: nội năng tăng, nhiệt độ khí tăng, truyền sang thân bơm. (Một phần nóng còn do ma sát của pittông.) Phương án 'giãn nở' sai vì pittông bị nén. Phương án 'nội năng không đổi' chỉ đúng với quá trình đẳng nhiệt chậm. Phương án 'khí nhận nhiệt từ môi trường nhiều hơn công nén' sai vì môi trường không cung cấp nhiều nhiệt trong thời gian ngắn."
  },
  {
    "id": "P12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Chu trình kín và công sinh ra",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lượng khí thực hiện một chu trình kín. Trong chu trình, khí nhận tổng nhiệt lượng 800 J từ nguồn nóng và toả tổng nhiệt lượng 500 J cho nguồn lạnh. Công mà khí sinh ra trong một chu trình là:",
    "options": [
      "300 J",
      "800 J",
      "500 J",
      "1300 J"
    ],
    "correctIndex": 0,
    "hint": "Sau một chu trình trạng thái khí quay về ban đầu nên ΔU = 0.",
    "explanation": "Bước 1: Chu trình kín ⇒ ΔU = 0 ⇒ Q + A = 0 với Q = 800 − 500 = 300 J (nhiệt nhận ròng).\nBước 2: A = −300 J, tức khí sinh công A' = 300 J.\nPhương án 1300 J do cộng hai nhiệt lượng. Phương án 500 J và 800 J lấy nhầm một trong hai nhiệt lượng làm công. Công sinh ra bằng hiệu giữa nhiệt nhận và nhiệt toả, đây là nguyên lí của động cơ nhiệt."
  },
  {
    "id": "P12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giãn đẳng áp và nội năng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khí giãn nở ở áp suất không đổi 2×10⁵ Pa, thể tích tăng thêm 3 lít, đồng thời nhận nhiệt lượng 1000 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "400 J",
      "1600 J",
      "600 J",
      "1000 J"
    ],
    "correctIndex": 0,
    "hint": "Công khí sinh ra A' = pΔV, đổi 3 lít = 3×10⁻³ m³.",
    "explanation": "Bước 1: A' = pΔV = 2×10⁵ × 3×10⁻³ = 600 J (khí sinh công nên A = −600 J).\nBước 2: ΔU = Q + A = 1000 − 600 = 400 J.\nPhương án 1600 J do cộng công sinh ra. Phương án 600 J nhầm ΔU với công. Phương án 1000 J bỏ qua công sinh ra. Lưu ý đổi 3 lít = 3×10⁻³ m³ trước khi nhân với áp suất Pa."
  },
  {
    "id": "P12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Công trong chu trình hình chữ nhật trên đồ thị p-V",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chu trình khí lí tưởng trên đồ thị p-V là hình chữ nhật, áp suất thay đổi từ 1×10⁵ Pa đến 3×10⁵ Pa, thể tích thay đổi từ 2 lít đến 5 lít, chiều theo kim đồng hồ. Công khí sinh ra trong một chu trình là:",
    "options": [
      "600 J",
      "300 J",
      "900 J",
      "1200 J"
    ],
    "correctIndex": 0,
    "hint": "Công trong chu trình bằng diện tích hình giới hạn bởi chu trình trên đồ thị p-V.",
    "explanation": "Bước 1: Cạnh theo trục p: Δp = (3−1)×10⁵ = 2×10⁵ Pa; cạnh theo trục V: ΔV = (5−2)×10⁻³ = 3×10⁻³ m³.\nBước 2: Diện tích = Δp×ΔV = 2×10⁵ × 3×10⁻³ = 600 J. Chiều theo kim đồng hồ nên khí sinh công 600 J (và theo ΔU = 0, nhận nhiệt ròng 600 J).\nPhương án 900 J lấy p = 3×10⁵ nhân ΔV (diện tích phần dưới đường trên). Phương án 300 J lấy p = 1×10⁵ nhân ΔV. Phương án 1200 J là sai bậc/nhân đôi."
  },
  {
    "id": "P12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt lượng của khí đơn nguyên tử đẳng áp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đun nóng đẳng áp 1 mol khí helium (đơn nguyên tử, coi là khí lí tưởng) làm nhiệt độ tăng 10 K. Biết ΔU = (3/2)nRΔT, R = 8,31 J/(mol·K). Nhiệt lượng khí nhận được xấp xỉ là:",
    "options": [
      "83 J",
      "208 J",
      "125 J",
      "42 J"
    ],
    "correctIndex": 1,
    "hint": "Q = ΔU + A', trong quá trình đẳng áp A' = pΔV = nRΔT.",
    "explanation": "Bước 1: ΔU = 1,5 × 1 × 8,31 × 10 ≈ 124,7 J.\nBước 2: Công sinh ra A' = pΔV = nRΔT = 1 × 8,31 × 10 = 83,1 J.\nBước 3: Q = ΔU + A' = 124,7 + 83,1 ≈ 207,8 J ≈ 208 J.\nPhương án 125 J chỉ là ΔU (đẳng tích). Phương án 83 J chỉ là công. Phương án 42 J do lấy hiệu ΔU − A' (sai dấu của công sinh ra)."
  },
  {
    "id": "P12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Khí giãn tự do vào chân không",
    "category": "theory",
    "difficulty": "hard",
    "question": "Một khí lí tưởng ở nửa trái của bình cách nhiệt, nửa phải là chân không. Mở vách ngăn, khí giãn tự do ra toàn bộ bình. Nhận định nào đúng về nhiệt độ cuối cùng của khí?",
    "options": [
      "Giảm, vì khí giãn nở sinh công",
      "Không xác định được",
      "Không đổi, vì Q = 0 và A = 0 nên ΔU = 0",
      "Tăng, vì khí chiếm thể tích lớn hơn"
    ],
    "correctIndex": 2,
    "hint": "Khí giãn vào chân không thì không đẩy vật nào nên không sinh công; bình cách nhiệt thì Q = 0.",
    "explanation": "Bình cách nhiệt ⇒ Q = 0. Khí giãn vào chân không (áp suất ngoài bằng 0) nên không có lực cản, khí không sinh công ⇒ A = 0. Theo định luật I: ΔU = Q + A = 0. Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ nên nhiệt độ không đổi (áp suất giảm, thể tích tăng theo pV = const). Phương án 'giảm' sai vì giãn nở sinh công chỉ xảy ra khi đẩy pittông có lực cản. Phương án 'tăng' không có cơ sở năng lượng."
  },
  {
    "id": "P12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệu suất động cơ nhiệt theo nhiệt lượng",
    "category": "application",
    "difficulty": "easy",
    "question": "Một động cơ nhiệt trong mỗi chu trình nhận 500 J từ nguồn nóng và toả 350 J cho nguồn lạnh. Hiệu suất của động cơ là:",
    "options": [
      "42,9%",
      "70%",
      "17,6%",
      "30%"
    ],
    "correctIndex": 3,
    "hint": "Công có ích A = Q₁ − Q₂ và hiệu suất H = A/Q₁.",
    "explanation": "Bước 1: A = Q₁ − Q₂ = 500 − 350 = 150 J.\nBước 2: H = A/Q₁ = 150/500 = 0,30 = 30%.\nPhương án 70% là tỉ số Q₂/Q₁ (phần nhiệt bị bỏ đi). Phương án 42,9% là A/Q₂ = 150/350, chia nhầm cho nhiệt toả. Phương án 17,6% là A/(Q₁ + Q₂) = 150/850. Hiệu suất luôn tính theo nhiệt nhận từ nguồn nóng."
  },
  {
    "id": "P12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các quá trình của chu trình Carnot",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chu trình Carnot thuận nghịch của khí lí tưởng gồm các quá trình nào?",
    "options": [
      "Hai quá trình đẳng áp và hai quá trình đoạn nhiệt",
      "Hai quá trình đẳng tích và hai quá trình đẳng áp",
      "Hai quá trình đẳng nhiệt và hai quá trình đoạn nhiệt xen kẽ",
      "Hai quá trình đẳng nhiệt và hai quá trình đẳng tích"
    ],
    "correctIndex": 2,
    "hint": "Chu trình Carnot chỉ trao đổi nhiệt với hai nguồn có nhiệt độ cố định, nên có hai đoạn đẳng nhiệt.",
    "explanation": "Chu trình Carnot gồm 4 giai đoạn: (1) giãn đẳng nhiệt ở T₁ (nhận nhiệt Q₁); (2) giãn đoạn nhiệt (T giảm từ T₁ xuống T₂); (3) nén đẳng nhiệt ở T₂ (toả nhiệt Q₂); (4) nén đoạn nhiệt (T tăng từ T₂ lên T₁). Trao đổi nhiệt chỉ xảy ra ở hai đoạn đẳng nhiệt, nên chu trình thuận nghịch và có hiệu suất cực đại. Chu trình gồm đẳng tích và đẳng áp là chu trình khác (ví dụ chu trình Brayton, Otto có đẳng tích)."
  },
  {
    "id": "P12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệu suất Carnot khi cho nhiệt độ Celsius",
    "category": "application",
    "difficulty": "easy",
    "question": "Một động cơ nhiệt lí tưởng làm việc giữa nguồn nóng 227 °C và nguồn lạnh 27 °C. Hiệu suất cực đại của động cơ là:",
    "options": [
      "40%",
      "60%",
      "88%",
      "10,4%"
    ],
    "correctIndex": 0,
    "hint": "Đổi cả hai nhiệt độ sang Kelvin trước khi dùng η = 1 − T₂/T₁.",
    "explanation": "Bước 1: T₁ = 227 + 273 = 500 K; T₂ = 27 + 273 = 300 K.\nBước 2: η = 1 − T₂/T₁ = 1 − 300/500 = 0,4 = 40%.\nPhương án 88% do dùng độ Celsius: 1 − 27/227 ≈ 0,88. Phương án 60% là tỉ số T₂/T₁ (quên lấy 1 trừ). Phương án 10,4% là kết quả vô nghĩa do chia nhiệt độ lệch thang (27/260). Quy tắc: mọi tỉ số nhiệt độ trong nhiệt động lực học phải dùng nhiệt độ tuyệt đối (K)."
  },
  {
    "id": "P12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tăng nhiệt độ nguồn nóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ Carnot có nguồn lạnh 300 K. Ban đầu nguồn nóng 600 K; sau cải tiến nguồn nóng được nâng lên 750 K. Hiệu suất cực đại sau cải tiến là:",
    "options": [
      "60%",
      "40%",
      "25%",
      "50%"
    ],
    "correctIndex": 0,
    "hint": "η = 1 − T₂/T₁ với T₁ = 750 K, T₂ = 300 K.",
    "explanation": "Bước 1: Trước cải tiến: η₁ = 1 − 300/600 = 50%.\nBước 2: Sau cải tiến: η₂ = 1 − 300/750 = 1 − 0,4 = 0,6 = 60%.\nPhương án 40% chính là T₂/T₁ = 0,4 (phần nhiệt toả ra). Phương án 25% là 750/600 − 1 (tăng tương đối của T₁), không phải hiệu suất. Phương án 50% là hiệu suất cũ. Kết luận: tăng T₁ hoặc giảm T₂ đều làm tăng hiệu suất."
  },
  {
    "id": "P12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vì sao hiệu suất động cơ nhiệt không đạt 100%",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo biểu thức η = 1 − T₂/T₁ của động cơ Carnot, hiệu suất bằng 100% chỉ có thể xảy ra khi:",
    "options": [
      "T₂ = 273 K",
      "T₁ = T₂",
      "T₂ = 0 K hoặc T₁ lớn vô hạn, điều không thể đạt được trong thực tế",
      "T₁ = 273 K"
    ],
    "correctIndex": 2,
    "hint": "Cho 1 − T₂/T₁ = 1, tìm điều kiện của T₂ và T₁.",
    "explanation": "η = 1 ⇔ T₂/T₁ = 0 ⇔ T₂ = 0 K hoặc T₁ → ∞. Cả hai đều không thực hiện được (không thể đạt độ không tuyệt đối, không có nguồn nhiệt vô hạn). Vì vậy mọi động cơ nhiệt đều có η < 100% và phải toả một phần nhiệt cho nguồn lạnh. Phương án T₁ = T₂ cho η = 0 (không sinh công). Hai phương án T₂ = 273 K và T₁ = 273 K là nhầm 273 K với điều kiện của hiệu suất: 273 K chỉ là điểm đóng băng của nước."
  },
  {
    "id": "P12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt toả ra của động cơ Carnot",
    "category": "application",
    "difficulty": "medium",
    "question": "Một động cơ Carnot làm việc giữa nguồn nóng 400 K và nguồn lạnh 300 K, mỗi chu trình nhận Q₁ = 2000 J. Nhiệt lượng toả cho nguồn lạnh mỗi chu trình là:",
    "options": [
      "1500 J",
      "500 J",
      "2500 J",
      "1000 J"
    ],
    "correctIndex": 0,
    "hint": "Tính η = 1 − T₂/T₁, suy ra A = ηQ₁ rồi Q₂ = Q₁ − A. Hoặc dùng Q₂/Q₁ = T₂/T₁.",
    "explanation": "Bước 1: η = 1 − 300/400 = 0,25.\nBước 2: A = ηQ₁ = 0,25 × 2000 = 500 J.\nBước 3: Q₂ = Q₁ − A = 2000 − 500 = 1500 J (kiểm tra: Q₂ = Q₁·T₂/T₁ = 2000 × 0,75 = 1500 J).\nPhương án 500 J là công A, không phải nhiệt toả. Phương án 2500 J do cộng A vào Q₁. Phương án 1000 J không phù hợp với tỉ số T₂/T₁ = 0,75."
  },
  {
    "id": "P12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều của chu trình trên đồ thị p-V",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một chu trình khí lí tưởng trên đồ thị p-V được vẽ theo chiều ngược kim đồng hồ. Kết luận đúng là:",
    "options": [
      "Khí sinh công và hoạt động như động cơ nhiệt",
      "Nội năng khí tăng sau mỗi chu trình",
      "Khí nhận công từ ngoài và truyền nhiệt từ nguồn lạnh sang nguồn nóng (như máy lạnh)",
      "Công trong chu trình bằng 0"
    ],
    "correctIndex": 2,
    "hint": "Chiều kim đồng hồ: công ròng khí sinh ra; ngược chiều: khí nhận công ròng.",
    "explanation": "Diện tích của chu trình trên đồ thị p-V bằng độ lớn công ròng. Chiều kim đồng hồ: khí sinh công (động cơ nhiệt). Chiều ngược kim đồng hồ: khí nhận công ròng, ΔU = 0 nên Q = −A < 0, nghĩa là khí toả ra nhiều nhiệt hơn nhận, tức là lấy nhiệt từ nguồn lạnh đưa sang nguồn nóng (tủ lạnh, điều hoà). Công không bằng 0 vì diện tích khác 0. Nội năng sau một chu trình không đổi vì trạng thái đầu và cuối trùng nhau."
  },
  {
    "id": "P12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiên liệu tiêu thụ của động cơ thực tế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một động cơ nhiệt làm việc giữa 527 °C và 27 °C, hiệu suất thực bằng 60% hiệu suất lí tưởng Carnot, cho công suất có ích 30 kW. Nhiên liệu có năng suất toả nhiệt 46×10⁶ J/kg. Khối lượng nhiên liệu tiêu thụ trong 1 giờ xấp xỉ là:",
    "options": [
      "0,88 kg",
      "4,12 kg",
      "6,26 kg",
      "3,76 kg"
    ],
    "correctIndex": 2,
    "hint": "Tính η Carnot bằng nhiệt độ Kelvin, nhân 0,6 để có hiệu suất thực; sau đó P_nhiệt = P_ích/η.",
    "explanation": "Bước 1: T₁ = 800 K, T₂ = 300 K ⇒ η_Carnot = 1 − 300/800 = 0,625; η_thực = 0,6 × 0,625 = 0,375.\nBước 2: Công suất nhiệt nhận vào = 30 000/0,375 = 80 000 W ⇒ trong 1 giờ: 80 000 × 3600 = 2,88×10⁸ J.\nBước 3: m = 2,88×10⁸/46×10⁶ ≈ 6,26 kg.\nPhương án 3,76 kg quên hệ số 0,6. Phương án 4,12 kg do dùng độ Celsius (1 − 27/527). Phương án 0,88 kg do nhân P với η thay vì chia."
  },
  {
    "id": "P12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tìm công từ nhiệt toả của động cơ Carnot",
    "category": "application",
    "difficulty": "hard",
    "question": "Một động cơ Carnot toả nhiệt lượng 600 J cho nguồn lạnh ở 300 K trong mỗi chu trình; nguồn nóng ở 450 K. Công động cơ sinh ra mỗi chu trình là:",
    "options": [
      "200 J",
      "300 J",
      "900 J",
      "600 J"
    ],
    "correctIndex": 1,
    "hint": "Với chu trình Carnot Q₁/Q₂ = T₁/T₂. Tính Q₁ trước, rồi A = Q₁ − Q₂.",
    "explanation": "Bước 1: Q₁ = Q₂·T₁/T₂ = 600 × 450/300 = 900 J.\nBước 2: A = Q₁ − Q₂ = 900 − 600 = 300 J (kiểm tra: η = 1 − 300/450 = 1/3, A = Q₁/3 = 300 J).\nPhương án 200 J do dùng η·Q₂ (lấy nhầm Q₂ làm nhiệt nhận). Phương án 900 J là Q₁, không phải công. Phương án 600 J là Q₂. Bài này cho Q₂ nên phải suy ngược ra Q₁ trước."
  },
  {
    "id": "P12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt thải của nhà máy nhiệt điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Một nhà máy nhiệt điện có công suất điện 100 MW và hiệu suất 35%. Nhiệt lượng thải ra môi trường (tháp làm mát, sông) mỗi giây là:",
    "options": [
      "Khoảng 65 MJ",
      "Khoảng 186 MJ",
      "35 MJ",
      "Khoảng 286 MJ"
    ],
    "correctIndex": 1,
    "hint": "P_nhiệt = P_điện/η; nhiệt thải = P_nhiệt − P_điện.",
    "explanation": "Bước 1: Công suất nhiệt từ nhiên liệu: P₁ = 100/0,35 ≈ 285,7 MW (tức 285,7 MJ mỗi giây).\nBước 2: Nhiệt thải P₂ = P₁ − P = 285,7 − 100 ≈ 185,7 MJ mỗi giây ≈ 186 MJ.\nPhương án 65 MJ là 0,65 × 100 (nhân hiệu suất sai chỗ). Phương án 286 MJ là toàn bộ nhiệt nhận vào, chưa trừ phần thành điện. Phương án 35 MJ là 35% của 100. Phần nhiệt thải lớn hơn công có ích: đó là hệ quả của định luật II."
  },
  {
    "id": "P12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phát biểu Clausius",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát biểu nào sau đây là cách phát biểu của Clausius về định luật II nhiệt động lực học?",
    "options": [
      "Nhiệt không thể tự truyền từ vật lạnh sang vật nóng hơn",
      "Năng lượng không tự sinh ra, không tự mất đi",
      "Không thể chế tạo động cơ nhiệt có hiệu suất 100%",
      "Nhiệt độ của hệ cô lập luôn giảm theo thời gian"
    ],
    "correctIndex": 0,
    "hint": "Clausius nói về chiều truyền nhiệt tự nhiên giữa hai vật.",
    "explanation": "Phát biểu Clausius: nhiệt không thể tự động truyền từ vật lạnh sang vật nóng hơn (nếu không có tác động bên ngoài như công của máy nén). Phát biểu 'không có động cơ hiệu suất 100%' là hệ quả/cách nói gần với Kelvin - Planck. Phát biểu 'năng lượng không tự sinh ra hay mất đi' là định luật bảo toàn năng lượng (định luật I). Phương án 'Nhiệt độ của hệ cô lập luôn giảm theo thời gian' sai vì nhiệt độ của hệ cô lập tiến tới cân bằng chứ không luôn giảm."
  },
  {
    "id": "P12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phát biểu Kelvin - Planck",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo phát biểu Kelvin - Planck, điều nào sau đây là không thể thực hiện?",
    "options": [
      "Chế tạo tủ lạnh dùng điện để làm lạnh",
      "Chế tạo động cơ nhiệt có hiệu suất nhỏ hơn 100%",
      "Chế tạo động cơ hoạt động theo chu trình, chỉ nhận nhiệt từ một nguồn và biến hoàn toàn thành công",
      "Dùng hơi nước nóng để quay tua-bin"
    ],
    "correctIndex": 2,
    "hint": "Kelvin - Planck: không thể biến hoàn toàn nhiệt thành công trong chu trình với một nguồn nhiệt duy nhất.",
    "explanation": "Kelvin - Planck: không thể chế tạo động cơ chạy theo chu trình mà chỉ lấy nhiệt từ một nguồn rồi biến toàn bộ thành công. Muốn có công liên tục phải có thêm nguồn lạnh để toả bớt nhiệt. Các tình huống khác đều thực hiện được: tủ lạnh dùng công điện để chuyển nhiệt (không vi phạm vì có tiêu tốn công), mọi động cơ thực đều có η < 100%, tua-bin hơi nước là động cơ nhiệt có nguồn nóng (lò hơi) và nguồn lạnh (bình ngưng)."
  },
  {
    "id": "P12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Quá trình bất thuận nghịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình nào sau đây là bất thuận nghịch trong thực tế?",
    "options": [
      "Dao động của con lắc lí tưởng không có ma sát",
      "Chu trình Carnot lí tưởng",
      "Giãn khí đẳng nhiệt vô cùng chậm (chuẩn tĩnh) trong xilanh lí tưởng",
      "Cốc nước nóng để trong phòng nguội dần đến nhiệt độ phòng"
    ],
    "correctIndex": 3,
    "hint": "Quá trình bất thuận nghịch là quá trình không thể tự diễn ra theo chiều ngược lại.",
    "explanation": "Nhiệt truyền từ cốc nước nóng ra không khí lạnh hơn xảy ra tự nhiên, nhưng quá trình ngược (nước tự nóng lên bằng cách lấy nhiệt từ không khí lạnh hơn) không bao giờ tự xảy ra: đó là quá trình bất thuận nghịch, phù hợp phát biểu Clausius. Con lắc không ma sát, giãn khí chuẩn tĩnh và chu trình Carnot là các mô hình lí tưởng (không ma sát, chuẩn tĩnh, thuận nghịch). Thực tế mọi quá trình tự nhiên đều bất thuận nghịch ở mức độ nào đó, do ma sát, truyền nhiệt, khuếch tán."
  },
  {
    "id": "P12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Entropy của hệ cô lập",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong một quá trình tự nhiên diễn ra trong hệ cô lập, entropy của hệ:",
    "options": [
      "Luôn bằng 0",
      "Tăng (hoặc tối đa là không đổi nếu quá trình thuận nghịch lí tưởng)",
      "Không liên quan đến chiều diễn biến của quá trình",
      "Luôn giảm"
    ],
    "correctIndex": 1,
    "hint": "Entropy đo mức độ mất trật tự; hệ cô lập tự nhiên chuyển sang trạng thái mất trật tự hơn.",
    "explanation": "Định luật II dạng entropy: với hệ cô lập, ΔS ≥ 0; dấu bằng chỉ cho quá trình thuận nghịch lí tưởng, còn mọi quá trình tự nhiên thực đều có ΔS > 0. Vì vậy entropy cho biết chiều diễn biến tự nhiên (như nhiệt chạy từ nóng sang lạnh). Entropy của hệ không thể 'luôn giảm' (sẽ trái định luật II) và không bằng 0 một cách tổng quát. Lưu ý: entropy của một phần hệ có thể giảm (nước đóng băng) nhưng tổng entropy cả hệ và môi trường vẫn tăng."
  },
  {
    "id": "P12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Biến thiên entropy khi nước đá tan",
    "category": "application",
    "difficulty": "medium",
    "question": "Làm tan hoàn toàn 1 kg nước đá ở 0 °C (273 K), nhiệt nóng chảy riêng 3,34×10⁵ J/kg, quá trình diễn ra thuận nghịch. Biến thiên entropy của nước đá là:",
    "options": [
      "Khoảng 1,22×10³ J/K",
      "Khoảng 1,22×10⁶ J/K",
      "Khoảng 8,95×10² J/K",
      "Khoảng 9,12×10⁷ J/K"
    ],
    "correctIndex": 0,
    "hint": "Với quá trình đẳng nhiệt thuận nghịch, ΔS = Q/T, T tính bằng Kelvin.",
    "explanation": "Bước 1: Nhiệt hấp thụ Q = λm = 3,34×10⁵ × 1 = 3,34×10⁵ J.\nBước 2: T = 273 K, nên ΔS = Q/T = 3,34×10⁵/273 ≈ 1,22×10³ J/K > 0 (từ trạng thái trật tự là tinh thể sang chất lỏng mất trật tự hơn).\nPhương án 8,95×10² J/K do chia cho 373 K (nhiệt độ sôi). Phương án 9,12×10⁷ do nhân Q với 273 thay vì chia. Phương án 1,22×10⁶ sai bậc 10³ do nhầm đơn vị."
  },
  {
    "id": "P12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tủ lạnh và định luật II",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tủ lạnh lấy nhiệt từ ngăn lạnh (nhiệt độ thấp) đưa ra dàn nóng phía sau tủ (nhiệt độ cao hơn). Điều này có vi phạm phát biểu Clausius không?",
    "options": [
      "Có, vì nhiệt truyền từ lạnh sang nóng",
      "Không, vì quá trình này không tự xảy ra mà cần tiêu thụ công của động cơ điện",
      "Có, vì tủ lạnh không toả nhiệt",
      "Không, vì nhiệt độ ngăn lạnh thực ra cao hơn dàn nóng"
    ],
    "correctIndex": 1,
    "hint": "Phát biểu Clausius cấm sự truyền nhiệt TỰ ĐỘNG (không có tác động bên ngoài) từ lạnh sang nóng.",
    "explanation": "Clausius chỉ cấm nhiệt truyền từ vật lạnh sang vật nóng một cách tự phát. Tủ lạnh dùng công điện A của máy nén để cưỡng bức quá trình đó: nhiệt toả ra dàn nóng Q₁ = Q₂ + A, lớn hơn nhiệt lấy từ ngăn lạnh Q₂. Entropy của toàn hệ (tủ, điện, môi trường) vẫn tăng. Phương án 'có vi phạm' bỏ quên vai trò của công. Phương án 'nhiệt độ ngăn lạnh thực ra cao hơn dàn nóng' sai về sự kiện vật lí: dàn nóng luôn có nhiệt độ cao hơn ngăn lạnh."
  },
  {
    "id": "P12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng biến thiên entropy khi truyền nhiệt",
    "category": "application",
    "difficulty": "medium",
    "question": "Một vật nóng ở 400 K truyền nhiệt lượng 1200 J cho một vật lạnh ở 300 K (hai vật coi là nguồn nhiệt có nhiệt độ không đổi). Tổng biến thiên entropy của hệ hai vật là:",
    "options": [
      "+1 J/K",
      "−1 J/K",
      "0 J/K",
      "+7 J/K"
    ],
    "correctIndex": 0,
    "hint": "ΔS_nóng = −Q/T_nóng; ΔS_lạnh = +Q/T_lạnh. Cộng hai kết quả.",
    "explanation": "Bước 1: Vật nóng mất nhiệt: ΔS₁ = −1200/400 = −3 J/K.\nBước 2: Vật lạnh nhận nhiệt: ΔS₂ = +1200/300 = +4 J/K.\nBước 3: ΔS = ΔS₁ + ΔS₂ = +1 J/K > 0, phù hợp với việc truyền nhiệt từ nóng sang lạnh là tự nhiên.\nPhương án +7 J/K do cộng độ lớn. Phương án 0 J/K chỉ đúng khi hai nhiệt độ bằng nhau. Phương án −1 J/K sẽ ứng với chiều truyền nhiệt từ lạnh sang nóng, trái định luật II."
  },
  {
    "id": "P12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kiểm tra tính khả thi của động cơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một động cơ nhiệt làm việc giữa nguồn nóng 500 K và nguồn lạnh 300 K, mỗi chu trình nhận 1000 J từ nguồn nóng. Công sinh ra nào sau đây là có thể thực hiện được?",
    "options": [
      "450 J",
      "300 J",
      "1000 J",
      "500 J"
    ],
    "correctIndex": 1,
    "hint": "Tính công cực đại theo hiệu suất Carnot η = 1 − T₂/T₁, rồi loại các giá trị vượt quá.",
    "explanation": "Hiệu suất cực đại: η = 1 − 300/500 = 0,4 nên A_max = 0,4 × 1000 = 400 J. Chỉ A ≤ 400 J mới khả thi; với động cơ thực, A < 400 J. Vậy 300 J (η = 30%) là hợp lí. 450 J và 500 J vượt giới hạn Carnot (η = 45%, 50%) nên vi phạm định luật II. 1000 J ứng với η = 100%, vi phạm phát biểu Kelvin - Planck. Kiểm tra bằng entropy: với A = 300 J, Q₂ = 700 J: ΔS = 700/300 − 1000/500 ≈ +0,33 J/K > 0 (thoả mãn)."
  },
  {
    "id": "P12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Xác suất thống kê và chiều quá trình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mười phân tử khí ở trong bình, mỗi phân tử có xác suất như nhau ở nửa trái hoặc nửa phải. Xác suất để tại một thời điểm cả 10 phân tử cùng ở nửa trái xấp xỉ là:",
    "options": [
      "1/512 (khoảng 2×10⁻³)",
      "1/1024 (khoảng 9,8×10⁻⁴)",
      "1/10 (0,1)",
      "1/20 (0,05)"
    ],
    "correctIndex": 1,
    "hint": "Mỗi phân tử ở nửa trái với xác suất 1/2; các phân tử độc lập nên nhân xác suất.",
    "explanation": "Mỗi phân tử có xác suất 1/2 ở nửa trái, các phân tử độc lập ⇒ P = (1/2)¹⁰ = 1/1024 ≈ 9,8×10⁻⁴.\nPhương án 1/20 và 1/10 là cộng hoặc nhân với 10 thay vì lũy thừa. Phương án 1/512 là (1/2)⁹, thiếu một phân tử. Với số phân tử cỡ 10²³ xác suất này nhỏ đến mức không bao giờ quan sát được: đó là cách giải thích thống kê vì sao khí luôn tự lan ra toàn bình và entropy tăng."
  },
  {
    "id": "P12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ dùng nhiệt đại dương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một kĩ sư đề xuất tàu thủy hút nhiệt từ nước biển đồng đều ở 20 °C để chạy động cơ, biến toàn bộ nhiệt hút được thành công mà không cần nguồn lạnh nào. Ý tưởng này vi phạm nguyên lí nào?",
    "options": [
      "Phát biểu Kelvin - Planck (định luật II), vì chỉ dùng một nguồn nhiệt",
      "Phát biểu Clausius, vì nhiệt truyền từ lạnh sang nóng",
      "Định luật I, vì năng lượng không được bảo toàn",
      "Không vi phạm nguyên lí nào"
    ],
    "correctIndex": 0,
    "hint": "Năng lượng nhiệt hút vào đúng bằng công sinh ra thì định luật I vẫn thoả; hãy xét xem có nguồn lạnh hay không.",
    "explanation": "Động cơ hút Q từ một nguồn duy nhất (nước biển) và biến hoàn toàn thành công A = Q: định luật I (bảo toàn năng lượng) vẫn thoả vì năng lượng không mất đi, nhưng trái phát biểu Kelvin - Planck của định luật II vì không có nguồn lạnh để toả nhiệt (nên η = 100%). Loại động cơ giả tưởng này gọi là động cơ vĩnh cửu loại hai. Phương án Clausius không đúng vì ý tưởng không nói đến truyền nhiệt giữa hai vật. Muốn chạy được phải có chênh lệch nhiệt độ, ví dụ dùng sự chênh nhiệt giữa nước mặt và nước sâu."
  },
  {
    "id": "P12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm khí lí tưởng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nào sau đây thuộc mô hình khí lí tưởng?",
    "options": [
      "Các phân tử hút nhau bằng lực đáng kể ở khoảng cách xa",
      "Phân tử đứng yên, chỉ dao động quanh vị trí cân bằng",
      "Thể tích riêng của các phân tử bằng thể tích bình chứa",
      "Kích thước phân tử rất nhỏ so với khoảng cách giữa chúng; chỉ tương tác khi va chạm"
    ],
    "correctIndex": 3,
    "hint": "Khí lí tưởng bỏ qua thể tích phân tử và lực tương tác phân tử, trừ lúc va chạm.",
    "explanation": "Mô hình khí lí tưởng: (1) khí gồm rất nhiều phân tử, kích thước nhỏ không đáng kể so với khoảng cách trung bình giữa chúng; (2) các phân tử chuyển động hỗn loạn không ngừng; (3) bỏ qua tương tác giữa các phân tử trừ lúc va chạm; (4) va chạm giữa các phân tử với nhau và với thành bình là va chạm đàn hồi. Phương án có lực hút đáng kể hoặc phân tử đứng yên thuộc chất lỏng, chất rắn. Phương án 'thể tích riêng của các phân tử bằng thể tích bình chứa' vô lí vì phân tử chiếm thể tích nhỏ trong bình."
  },
  {
    "id": "P12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Động năng tịnh tiến trung bình của phân tử",
    "category": "application",
    "difficulty": "easy",
    "question": "Động năng tịnh tiến trung bình của một phân tử khí lí tưởng ở 300 K là bao nhiêu? Cho hằng số Boltzmann k = 1,38×10⁻²³ J/K.",
    "options": [
      "4,14×10⁻²¹ J",
      "6,21×10⁻²¹ J",
      "5,59×10⁻²² J",
      "9,31×10⁻²¹ J"
    ],
    "correctIndex": 1,
    "hint": "E_đ = (3/2)kT, với T tính bằng Kelvin.",
    "explanation": "Bước 1: E_đ = (3/2)kT.\nBước 2: E_đ = 1,5 × 1,38×10⁻²³ × 300 = 6,21×10⁻²¹ J.\nPhương án 4,14×10⁻²¹ J là kT (quên hệ số 3/2). Phương án 5,59×10⁻²² J do thay T = 27 (độ C) thay vì 300 K. Phương án 9,31×10⁻²¹ J do nhân hệ số 3/2 hai lần. Chú ý động năng trung bình chỉ phụ thuộc nhiệt độ, không phụ thuộc loại khí."
  },
  {
    "id": "P12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên nhân gây ra áp suất chất khí",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo thuyết động học phân tử, áp suất của chất khí tác dụng lên thành bình là do:",
    "options": [
      "Các phân tử khí va chạm liên tục vào thành bình và truyền xung lượng cho thành",
      "Trọng lượng của khối khí đè lên đáy bình",
      "Các phân tử khí hút nhau",
      "Các phân tử khí đứng yên ép vào thành bình"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ tới lực trung bình do vô số va chạm nhỏ của các phân tử.",
    "explanation": "Mỗi phân tử đập vào thành bình bị đổi hướng, động lượng biến thiên, theo định luật II Newton thành bình chịu một lực. Vô số va chạm xảy ra mỗi giây tạo thành lực trung bình ổn định lên mỗi đơn vị diện tích, đó chính là áp suất. Áp suất khí không do trọng lượng của khối khí (tác dụng lên mọi thành như nhau, kể cả thành bên và nắp trên). Lực hút giữa các phân tử bị bỏ qua trong mô hình khí lí tưởng và không tạo ra áp suất lên thành."
  },
  {
    "id": "P12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức áp suất theo khối lượng riêng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một khí có khối lượng riêng 1,2 kg/m³ và bình phương tốc độ trung bình ⟨v²⟩ = 2,5×10⁵ m²/s². Áp suất khí theo công thức p = (1/3)ρ⟨v²⟩ là:",
    "options": [
      "1,0×10⁵ Pa",
      "1,0×10⁴ Pa",
      "9,0×10⁵ Pa",
      "3,0×10⁵ Pa"
    ],
    "correctIndex": 0,
    "hint": "p = (1/3)mn⟨v²⟩ = (1/3)ρ⟨v²⟩ vì ρ = mn.",
    "explanation": "Bước 1: p = (1/3)ρ⟨v²⟩.\nBước 2: p = (1/3) × 1,2 × 2,5×10⁵ = 1,0×10⁵ Pa.\nPhương án 3,0×10⁵ Pa là quên hệ số 1/3. Phương án 9,0×10⁵ Pa là nhân 3 thay vì chia 3. Phương án 1,0×10⁴ Pa là sai bậc 10 khi tính. Kết quả 10⁵ Pa tương ứng áp suất khí quyển, hợp lí cho không khí (ρ ≈ 1,2 kg/m³)."
  },
  {
    "id": "P12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ và động năng trung bình",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lượng khí được nung nóng từ 27 °C lên 327 °C. Động năng tịnh tiến trung bình của phân tử khí tăng lên bao nhiêu lần?",
    "options": [
      "1,5 lần",
      "2 lần",
      "√2 lần",
      "12,1 lần"
    ],
    "correctIndex": 1,
    "hint": "E_đ tỉ lệ thuận với nhiệt độ tuyệt đối T (Kelvin), không phải với nhiệt độ Celsius.",
    "explanation": "Bước 1: T₁ = 27 + 273 = 300 K; T₂ = 327 + 273 = 600 K.\nBước 2: E₂/E₁ = T₂/T₁ = 600/300 = 2.\nPhương án 12,1 lần là tỉ số 327/27 (dùng độ C, sai). Phương án √2 lần là tỉ số của tốc độ căn quân phương (v tỉ lệ √T), không phải động năng. Phương án 1,5 lần không có cơ sở. Bài học: tỉ lệ thuận với T chỉ đúng với nhiệt độ Kelvin."
  },
  {
    "id": "P12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh khí hydro và oxygen cùng nhiệt độ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai bình đều ở 300 K, một chứa hydro (H₂), một chứa oxygen (O₂). So sánh nào sau đây đúng?",
    "options": [
      "Động năng tịnh tiến trung bình của phân tử bằng nhau; tốc độ căn quân phương của H₂ lớn hơn",
      "Tốc độ căn quân phương của hai khí bằng nhau",
      "Động năng trung bình của H₂ lớn hơn và tốc độ của H₂ lớn hơn",
      "Động năng trung bình của O₂ lớn hơn vì phân tử nặng hơn"
    ],
    "correctIndex": 0,
    "hint": "E_đ = (3/2)kT chỉ phụ thuộc T; còn v = √(3kT/m) phụ thuộc cả khối lượng phân tử.",
    "explanation": "Cùng nhiệt độ thì động năng tịnh tiến trung bình (3/2)kT của mọi phân tử bằng nhau. Vì E = ½mv² nên phân tử nhẹ hơn phải chuyển động nhanh hơn: v_H₂/v_O₂ = √(32/2) = 4. Do đó tốc độ căn quân phương của H₂ gấp khoảng 4 lần O₂. Phương án 'động năng của O₂ lớn hơn vì nặng hơn' nhầm khối lượng với động năng. Phương án 'bằng nhau về tốc độ' bỏ qua khối lượng phân tử."
  },
  {
    "id": "P12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nén đẳng nhiệt theo mô hình phân tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giữ nhiệt độ khí không đổi và nén để thể tích giảm còn một nửa. Theo p = (1/3)mn⟨v²⟩, áp suất khí thay đổi như thế nào?",
    "options": [
      "Tăng gấp đôi vì n tăng gấp đôi còn ⟨v²⟩ không đổi",
      "Giảm một nửa",
      "Tăng gấp bốn",
      "Không đổi"
    ],
    "correctIndex": 0,
    "hint": "Thể tích giảm một nửa thì mật độ phân tử n thay đổi thế nào? ⟨v²⟩ phụ thuộc T.",
    "explanation": "Số phân tử N không đổi, V giảm còn V/2 nên mật độ n = N/V tăng gấp đôi. Nhiệt độ không đổi nên ⟨v²⟩ không đổi. Do đó p = (1/3)mn⟨v²⟩ tăng gấp đôi. Đây chính là định luật Boyle - Mariotte pV = const theo cách giải thích vi mô. Phương án 'giảm một nửa' nhầm chiều. Phương án 'tăng gấp bốn' nhầm n tỉ lệ với 1/V². Phương án 'không đổi' bỏ qua sự thay đổi của n."
  },
  {
    "id": "P12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Áp suất từ mật độ phân tử và nhiệt độ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khí lí tưởng có mật độ phân tử n = 2,5×10²⁵ m⁻³ ở nhiệt độ 300 K. Biết k = 1,38×10⁻²³ J/K. Áp suất của khí theo p = nkT xấp xỉ là:",
    "options": [
      "1,04×10⁵ Pa",
      "3,45×10⁴ Pa",
      "9,3×10³ Pa",
      "1,55×10⁵ Pa"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp p = (2/3)n·E_đ với E_đ = (3/2)kT để có p = nkT.",
    "explanation": "Bước 1: p = (2/3)n·(3/2)kT = nkT.\nBước 2: p = 2,5×10²⁵ × 1,38×10⁻²³ × 300 = 2,5×10²⁵ × 4,14×10⁻²¹ ≈ 1,035×10⁵ Pa.\nPhương án 1,55×10⁵ Pa do dùng (3/2)nkT (nhầm p với năng lượng trên đơn vị thể tích nhân 3/2). Phương án 3,45×10⁴ Pa do dùng (1/3)nkT. Phương án 9,3×10³ Pa do thay T = 27 thay vì 300 K."
  },
  {
    "id": "P12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Áp suất riêng phần của hỗn hợp khí",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bình 2 lít ở 400 K chứa 2×10²² phân tử helium và 3×10²² phân tử neon (đều coi là khí lí tưởng). Biết k = 1,38×10⁻²³ J/K. Áp suất của hỗn hợp trong bình xấp xỉ là:",
    "options": [
      "1,38×10⁵ Pa",
      "8,28×10⁴ Pa",
      "4,6×10⁴ Pa",
      "138 Pa"
    ],
    "correctIndex": 0,
    "hint": "p = NkT/V với N là tổng số phân tử; đổi 2 lít = 2×10⁻³ m³.",
    "explanation": "Bước 1: N = 2×10²² + 3×10²² = 5×10²² phân tử; V = 2×10⁻³ m³.\nBước 2: p = NkT/V = 5×10²² × 1,38×10⁻²³ × 400 / (2×10⁻³) = 276/(2×10⁻³) = 1,38×10⁵ Pa.\nPhương án 8,28×10⁴ Pa chỉ tính cho neon (3×10²² phân tử), bỏ helium. Phương án 4,6×10⁴ Pa do thêm hệ số 1/3. Phương án 138 Pa do dùng V = 2 m³ (quên đổi lít sang m³). Các khí không phản ứng thì áp suất tổng bằng tổng áp suất riêng phần."
  },
  {
    "id": "P12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Áp suất từ xung lượng va chạm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phân tử khí khối lượng 4,65×10⁻²⁶ kg, tốc độ 500 m/s va chạm vuông góc với thành và bật ngược lại với cùng tốc độ. Mỗi giây có 1,0×10²⁷ va chạm như vậy lên diện tích 1 m² thành bình. Áp suất do các va chạm này gây ra là:",
    "options": [
      "9,30×10⁴ Pa",
      "4,65×10⁴ Pa",
      "4,65×10⁸ Pa",
      "2,33×10⁴ Pa"
    ],
    "correctIndex": 1,
    "hint": "Độ biến thiên động lượng mỗi va chạm là 2mv; lực trung bình F = N·2mv/Δt với Δt = 1 s.",
    "explanation": "Bước 1: Δp mỗi va chạm = mv − (−mv) = 2mv = 2 × 4,65×10⁻²⁶ × 500 = 4,65×10⁻²³ kg·m/s.\nBước 2: F = 1,0×10²⁷ × 4,65×10⁻²³ / 1 s = 4,65×10⁴ N.\nBước 3: p = F/S = 4,65×10⁴/1 = 4,65×10⁴ Pa.\nPhương án 2,33×10⁴ Pa do quên hệ số 2 (chỉ lấy mv). Phương án 9,30×10⁴ Pa do nhân 4mv. Phương án 4,65×10⁸ Pa do lấy diện tích 1 cm² thay vì 1 m²."
  },
  {
    "id": "P12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ thị phân bố tốc độ khi nhiệt độ tăng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đường cong phân bố Maxwell - Boltzmann theo tốc độ của một chất khí thay đổi thế nào khi nhiệt độ khí tăng lên (số phân tử không đổi)?",
    "options": [
      "Đường cong trở thành đường thẳng nằm ngang",
      "Đỉnh dịch sang phải, thấp đi và đường cong rộng hơn; diện tích dưới đường cong không đổi",
      "Đỉnh giữ nguyên vị trí nhưng cao lên",
      "Đỉnh dịch sang trái và cao lên"
    ],
    "correctIndex": 1,
    "hint": "Nhiệt độ cao thì phân tử chuyển động nhanh hơn, tốc độ có xác suất lớn nhất thay đổi thế nào?",
    "explanation": "Tốc độ có xác suất lớn nhất v_p = √(2kT/m) tăng theo √T nên đỉnh đường cong dịch sang phải. Vì tổng số phân tử không đổi (diện tích dưới đường cong là hằng số) nên khi đường cong trải rộng ra vùng tốc độ lớn thì đỉnh phải thấp đi. Phương án 'dịch sang trái và cao lên' đúng với trường hợp nhiệt độ giảm. Phương án 'giữ nguyên vị trí' sai vì v_p phụ thuộc T. Đường cong không bao giờ thành đường thẳng."
  },
  {
    "id": "P12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ lệ v căn quân phương theo nhiệt độ",
    "category": "application",
    "difficulty": "easy",
    "question": "Nhiệt độ tuyệt đối của một lượng khí tăng lên 4 lần. Tốc độ căn quân phương của phân tử khí tăng lên:",
    "options": [
      "4 lần",
      "1,41 lần",
      "2 lần",
      "16 lần"
    ],
    "correctIndex": 2,
    "hint": "v_rms = √(3kT/m) nên v_rms tỉ lệ với căn bậc hai của T.",
    "explanation": "Từ v_rms = √(3kT/m) suy ra v₂/v₁ = √(T₂/T₁) = √4 = 2.\nPhương án 4 lần nhầm v tỉ lệ thuận với T (đó là động năng). Phương án 16 lần nhầm v tỉ lệ với T². Phương án 1,41 lần là √2, ứng với trường hợp T tăng gấp đôi. Nhớ: động năng ∝ T, còn tốc độ ∝ √T. Kiểm tra bằng số: nếu T₁ = 300 K thì T₂ = 1200 K và v₂/v₁ = √(1200/300) = √4 = 2."
  },
  {
    "id": "P12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Các loại tốc độ đặc trưng của phân tử khí",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với cùng một chất khí lí tưởng ở cùng nhiệt độ, thứ tự đúng giữa tốc độ có xác suất lớn nhất v_p, tốc độ trung bình v_tb và tốc độ căn quân phương v_rms là:",
    "options": [
      "v_p < v_tb < v_rms",
      "v_rms < v_tb < v_p",
      "v_p = v_tb = v_rms",
      "v_tb < v_p < v_rms"
    ],
    "correctIndex": 0,
    "hint": "Tỉ lệ của ba tốc độ là √2 : √(8/π) : √3, tức khoảng 1,41 : 1,60 : 1,73.",
    "explanation": "Các công thức: v_p = √(2RT/M), v_tb = √(8RT/πM), v_rms = √(3RT/M). So sánh các hệ số dưới căn: 2 < 8/π ≈ 2,55 < 3. Do đó v_p < v_tb < v_rms (tỉ lệ khoảng 1 : 1,13 : 1,22). Ba tốc độ chỉ bằng nhau nếu mọi phân tử có cùng tốc độ, điều không đúng vì tốc độ phân tử phân bố rộng. Đuôi phân bố về phía tốc độ lớn kéo v_rms lên cao nhất."
  },
  {
    "id": "P12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ căn quân phương của oxygen",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tốc độ căn quân phương của phân tử oxygen (M = 32 g/mol) ở 300 K. Cho R = 8,31 J/(mol·K).",
    "options": [
      "Khoảng 15,3 m/s",
      "Khoảng 279 m/s",
      "Khoảng 483 m/s",
      "Khoảng 684 m/s"
    ],
    "correctIndex": 2,
    "hint": "v_rms = √(3RT/M), nhớ đổi M sang kg/mol (0,032).",
    "explanation": "Bước 1: 3RT = 3 × 8,31 × 300 = 7479 J/mol.\nBước 2: v² = 7479/0,032 ≈ 2,337×10⁵ m²/s².\nBước 3: v = √(2,337×10⁵) ≈ 483 m/s.\nPhương án 684 m/s do dùng M = 16 g/mol (khối lượng nguyên tử O thay vì phân tử O₂). Phương án 279 m/s do quên hệ số 3 trong căn. Phương án 15,3 m/s do dùng M = 32 (g/mol) mà không đổi sang kg/mol."
  },
  {
    "id": "P12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh tốc độ căn quân phương của He và Ar",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở cùng nhiệt độ, tỉ số tốc độ căn quân phương của phân tử helium (M = 4 g/mol) và argon (M = 40 g/mol) là bao nhiêu?",
    "options": [
      "Khoảng 3,16",
      "1",
      "0,316",
      "10"
    ],
    "correctIndex": 0,
    "hint": "v_rms tỉ lệ nghịch với √M khi T như nhau.",
    "explanation": "Bước 1: v_He/v_Ar = √(M_Ar/M_He) = √(40/4) = √10.\nBước 2: √10 ≈ 3,16.\nPhương án 10 là tỉ số khối lượng, quên lấy căn. Phương án 0,316 là nghịch đảo (nhầm phân tử nhẹ chạy chậm hơn). Giá trị 1 là tỉ số động năng tịnh tiến trung bình (bằng nhau vì cùng T), không phải tỉ số tốc độ. Vì vậy He khuếch tán và thoát ra khỏi lỗ hở nhanh hơn Ar."
  },
  {
    "id": "P12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ trung bình của nitrogen",
    "category": "application",
    "difficulty": "medium",
    "question": "Tốc độ trung bình v_tb = √(8RT/(πM)) của phân tử nitrogen N₂ (M = 28 g/mol) ở 300 K xấp xỉ là bao nhiêu? Cho R = 8,31 J/(mol·K).",
    "options": [
      "Khoảng 238 m/s",
      "Khoảng 422 m/s",
      "Khoảng 517 m/s",
      "Khoảng 476 m/s"
    ],
    "correctIndex": 3,
    "hint": "Dùng hệ số 8/π thay cho 3 hoặc 2; đổi M = 0,028 kg/mol.",
    "explanation": "Bước 1: 8RT = 8 × 8,31 × 300 = 19 944; πM = 3,1416 × 0,028 ≈ 0,08796.\nBước 2: v² = 19 944/0,08796 ≈ 2,267×10⁵ ⇒ v ≈ 476 m/s.\nPhương án 517 m/s là v_rms (hệ số 3), phương án 422 m/s là v_p (hệ số 2). Phương án 238 m/s là một nửa kết quả, không có cơ sở. Kết quả minh hoạ v_p (422) < v_tb (476) < v_rms (517)."
  },
  {
    "id": "P12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vì sao khí quyển Trái Đất mất dần hydro",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tốc độ thoát khỏi Trái Đất là 11,2 km/s, lớn hơn nhiều so với v_rms của H₂ ở nhiệt độ thường (khoảng 1,9 km/s). Tuy nhiên khí quyển vẫn mất dần hydro vào vũ trụ qua hàng tỉ năm. Giải thích hợp lí nhất là:",
    "options": [
      "Tất cả phân tử H₂ đều có tốc độ đúng bằng v_rms",
      "Phân tử H₂ không có động năng",
      "Phân bố Maxwell có đuôi kéo dài, luôn có một tỉ lệ nhỏ phân tử H₂ nhanh hơn tốc độ thoát",
      "Phân tử H₂ đứng yên nên bị gió Mặt Trời cuốn đi"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ tới việc tốc độ phân tử khí không đồng nhất mà có phân bố.",
    "explanation": "Theo phân bố Maxwell - Boltzmann, phân tử khí có đủ mọi tốc độ; tỉ lệ phân tử có tốc độ rất lớn giảm rất nhanh nhưng không bằng 0. Với hydro (nhẹ), tỉ lệ phân tử vượt 11,2 km/s ở tầng khí quyển trên cao, nơi nhiệt độ cao và ít va chạm, đủ để theo thời gian dài mất hết hydro. Với N₂, O₂ nặng hơn nhiều, đuôi này nhỏ đến mức không đáng kể. Phương án 'tất cả phân tử bằng v_rms' mâu thuẫn với phân bố tốc độ."
  },
  {
    "id": "P12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ phân tử từ áp suất và khối lượng riêng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Không khí ở điều kiện chuẩn có áp suất 1,013×10⁵ Pa và khối lượng riêng 1,29 kg/m³. Tốc độ căn quân phương của các phân tử không khí là:",
    "options": [
      "Khoảng 2,36×10⁵ m/s",
      "Khoảng 280 m/s",
      "Khoảng 396 m/s",
      "Khoảng 485 m/s"
    ],
    "correctIndex": 3,
    "hint": "Từ p = (1/3)ρ⟨v²⟩ suy ra v_rms = √(3p/ρ).",
    "explanation": "Bước 1: ⟨v²⟩ = 3p/ρ = 3 × 1,013×10⁵/1,29 ≈ 2,356×10⁵ m²/s².\nBước 2: v_rms = √(2,356×10⁵) ≈ 485 m/s.\nPhương án 2,36×10⁵ m/s là ⟨v²⟩ chưa lấy căn. Phương án 280 m/s do quên hệ số 3 (√(p/ρ)). Phương án 396 m/s do dùng hệ số 2 (√(2p/ρ)), tức v_p. Kết quả phù hợp với v_rms tính từ nhiệt độ: √(3RT/M) với M = 29 g/mol ở 273 K cho ≈ 485 m/s."
  },
  {
    "id": "P12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ để He thoát khỏi Trái Đất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở nhiệt độ nào thì tốc độ căn quân phương của nguyên tử helium (M = 4 g/mol) bằng tốc độ thoát khỏi Trái Đất 11,2 km/s? Cho R = 8,31 J/(mol·K).",
    "options": [
      "Khoảng 2,0×10⁴ K",
      "Khoảng 0,02 K",
      "Khoảng 2,0×10⁷ K",
      "Khoảng 3,0×10⁴ K"
    ],
    "correctIndex": 0,
    "hint": "T = Mv²/(3R); đổi v = 1,12×10⁴ m/s và M = 4×10⁻³ kg/mol.",
    "explanation": "Bước 1: v² = (1,12×10⁴)² = 1,254×10⁸ m²/s².\nBước 2: T = Mv²/(3R) = 4×10⁻³ × 1,254×10⁸/(3 × 8,31) = 5,02×10⁵/24,93 ≈ 2,0×10⁴ K.\nPhương án 3,0×10⁴ K do dùng hệ số 2R (tương ứng v_p). Phương án 2,0×10⁷ K do để M = 4 kg/mol (quên đổi g sang kg). Phương án 0,02 K do để v = 11,2 m/s (quên đổi km/s sang m/s). Nhiệt độ này cao hơn nhiều nhiệt độ khí quyển (khoảng 10³ K ở tầng trên cao) nên chỉ phần đuôi phân bố mới thoát."
  },
  {
    "id": "P12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Khuếch tán khí làm giàu uranium",
    "category": "application",
    "difficulty": "hard",
    "question": "Để làm giàu uranium, người ta cho khí UF₆ khuếch tán qua màng xốp. Cho khối lượng mol của ²³⁵UF₆ là 349 g/mol và của ²³⁸UF₆ là 352 g/mol. Tỉ số tốc độ căn quân phương v(²³⁵UF₆)/v(²³⁸UF₆) ở cùng nhiệt độ xấp xỉ là:",
    "options": [
      "0,9957",
      "0,9915",
      "1,0086",
      "1,0043"
    ],
    "correctIndex": 3,
    "hint": "Cùng nhiệt độ thì v_rms ∝ 1/√M; phân tử nhẹ hơn chuyển động nhanh hơn.",
    "explanation": "Bước 1: v₂₃₅/v₂₃₈ = √(M₂₃₈/M₂₃₅) = √(352/349).\nBước 2: 352/349 ≈ 1,00860 ⇒ căn ≈ 1,00429 ≈ 1,0043.\nPhương án 1,0086 quên lấy căn bậc hai. Phương án 0,9915 là 349/352 (ngược, không căn). Phương án 0,9957 là √(349/352) (đảo ngược tỉ số). Vì tỉ số chỉ lớn hơn 1 khoảng 0,4% nên phải khuếch tán qua hàng nghìn tầng màng mới làm giàu được đáng kể."
  },
  {
    "id": "P12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Vai trò của nhiệt lượng kế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong thí nghiệm đo nhiệt dung riêng bằng phương pháp hỗn hợp, nhiệt lượng kế được dùng để:",
    "options": [
      "Hạn chế sự trao đổi nhiệt giữa các chất trong bình với môi trường bên ngoài",
      "Đo trực tiếp nhiệt dung riêng của chất",
      "Làm tăng nhiệt độ của nước nhanh hơn",
      "Đo khối lượng của vật rắn"
    ],
    "correctIndex": 0,
    "hint": "Nhiệt lượng kế có vỏ cách nhiệt (thường là hai lớp, giữa có lớp không khí hoặc xốp).",
    "explanation": "Cơ sở của phương pháp là phương trình cân bằng nhiệt: nhiệt toả ra bằng nhiệt thu vào, chỉ đúng khi hệ cô lập. Nhiệt lượng kế có vỏ cách nhiệt, có nắp đậy giúp giảm tối đa nhiệt truyền ra ngoài. Nó không làm nước nóng nhanh hơn, không đo khối lượng (việc này dùng cân) và không đo trực tiếp c (c phải tính từ phương trình cân bằng nhiệt). Cũng cần quấy nhẹ nước để nhiệt độ đồng đều trước khi đọc nhiệt kế."
  },
  {
    "id": "P12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ ban đầu của vật rắn nung",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong thí nghiệm, khối kim loại được đun trong nước sôi khoảng 10 phút rồi nhanh chóng thả vào nhiệt lượng kế. Nhiệt độ ban đầu của khối kim loại được lấy bằng:",
    "options": [
      "Nhiệt độ phòng",
      "Nhiệt độ trung bình của phòng và nước sôi",
      "0 °C",
      "Nhiệt độ của nước sôi (khoảng 100 °C ở áp suất khí quyển chuẩn)"
    ],
    "correctIndex": 3,
    "hint": "Sau một thời gian dài trong nước sôi, vật và nước đạt cân bằng nhiệt.",
    "explanation": "Khi đặt khối kim loại trong nước sôi đủ lâu, vật đạt cân bằng nhiệt với nước sôi nên có nhiệt độ bằng nhiệt độ sôi của nước (≈ 100 °C, giảm chút ít nếu ở vùng cao). Nhiệt độ phòng hoặc 0 °C là các nhiệt độ không liên quan đến vật vừa lấy ra từ nước sôi. Việc lấy trung bình cộng không có cơ sở vật lí. Cần chuyển vật nhanh sang nhiệt lượng kế để giảm mất nhiệt trên đường đi."
  },
  {
    "id": "P12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Sai số dụng cụ của nhiệt kế",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một nhiệt kế có độ chia nhỏ nhất là 1 °C. Sai số dụng cụ thường lấy bằng:",
    "options": [
      "1 °C",
      "0,5 °C (một nửa độ chia nhỏ nhất)",
      "0,1 °C",
      "2 °C"
    ],
    "correctIndex": 1,
    "hint": "Sai số dụng cụ thường lấy bằng nửa độ chia nhỏ nhất.",
    "explanation": "Quy ước thông thường trong thực hành vật lí: sai số dụng cụ bằng một nửa độ chia nhỏ nhất của thang đo. Với nhiệt kế chia 1 °C, sai số là 0,5 °C. Khi tính hiệu nhiệt độ Δt = t₂ − t₁, sai số cộng lại thành 1 °C. Phương án 1 °C là cả độ chia, 0,1 °C là sai số của nhiệt kế chia 0,2 °C, 2 °C không có cơ sở."
  },
  {
    "id": "P12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tính c kim loại có kể đến nhiệt lượng kế",
    "category": "application",
    "difficulty": "medium",
    "question": "Khối kim loại 0,3 kg ở 100 °C thả vào nhiệt lượng kế bằng nhôm (khối lượng 0,1 kg, c = 900 J/kg·K) chứa 0,2 kg nước ở 20 °C. Nhiệt độ cân bằng là 30 °C. Biết c_nước = 4200 J/kg·K. Nhiệt dung riêng của kim loại xấp xỉ là:",
    "options": [
      "664 J/(kg·K)",
      "388 J/(kg·K)",
      "443 J/(kg·K)",
      "400 J/(kg·K)"
    ],
    "correctIndex": 2,
    "hint": "Nhiệt thu gồm nước và vỏ nhiệt lượng kế cùng tăng từ 20 °C lên 30 °C.",
    "explanation": "Bước 1: Q_thu = (0,2×4200 + 0,1×900) × (30 − 20) = (840 + 90) × 10 = 9300 J.\nBước 2: Q_toả = 0,3 × c × (100 − 30) = 21c.\nBước 3: c = 9300/21 ≈ 443 J/(kg·K).\nPhương án 400 do bỏ nhiệt dung của nhiệt lượng kế (8400/21). Phương án 388 do lấy Δt kim loại = 100 − 20 = 80 (9300/24). Phương án 664 do dùng nhầm khối lượng nước 0,2 kg thay cho khối lượng kim loại 0,3 kg."
  },
  {
    "id": "P12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Nguồn sai số hệ thống trong đo nhiệt dung riêng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong thí nghiệm đo nhiệt dung riêng bằng phương pháp hỗn hợp, nếu bỏ qua sự toả nhiệt ra môi trường trong quá trình thí nghiệm thì giá trị c đo được thường:",
    "options": [
      "Bằng đúng giá trị thực",
      "Lớn hơn giá trị thực",
      "Không thể dự đoán được",
      "Nhỏ hơn giá trị thực"
    ],
    "correctIndex": 3,
    "hint": "Khi mất nhiệt ra ngoài, nhiệt độ cân bằng đo được thấp hơn giá trị lí tưởng.",
    "explanation": "Nếu hao phí nhiệt ra môi trường thì nhiệt độ cân bằng đo được thấp hơn nhiệt độ lí tưởng. Khi đó độ tăng nhiệt độ của nước Δt_nước nhỏ hơn và độ giảm nhiệt độ của khối kim loại lớn hơn so với trường hợp không hao phí. Vì c = Q_thu/(mΔt_kim loại) nên cả hai thay đổi này đều làm giá trị c tính ra nhỏ hơn giá trị thực. Cách giảm sai số: dùng nhiệt lượng kế cách nhiệt tốt, thao tác nhanh, đậy nắp và đo ngay."
  },
  {
    "id": "P12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Chuẩn bị nước đá trong thí nghiệm nhiệt nóng chảy",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi đo nhiệt nóng chảy riêng của nước đá, vì sao phải dùng giấy thấm lau khô các viên đá (đang ở 0 °C) trước khi cân và thả vào nhiệt lượng kế?",
    "options": [
      "Để tăng nhiệt nóng chảy riêng của đá",
      "Để làm nước đá lạnh hơn 0 °C",
      "Để nước đá tan nhanh hơn",
      "Để lớp nước bám ngoài không bị tính nhầm vào khối lượng nước đá cần làm tan"
    ],
    "correctIndex": 3,
    "hint": "Công thức dùng là Q = λm với m là khối lượng phần đá thực sự tan.",
    "explanation": "Lớp nước ở 0 °C bám bên ngoài viên đá không cần nhiệt nóng chảy nhưng sẽ được cân cùng viên đá, khiến khối lượng m dùng trong Q = λm lớn hơn thực tế, làm λ tính ra nhỏ hơn giá trị đúng. Lau khô không làm đá lạnh hơn 0 °C, không thay đổi λ (là tính chất của chất), và cũng không phải để tan nhanh hơn. Ngoài ra nên dùng đá đang tan (đúng 0 °C) để không cần thêm nhiệt đưa đá từ nhiệt độ thấp lên 0 °C."
  },
  {
    "id": "P12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tính nhiệt nóng chảy riêng từ số liệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhiệt lượng kế (bỏ qua nhiệt dung) chứa 0,3 kg nước ở 40 °C. Thả vào 0,05 kg nước đá ở 0 °C, khi cân bằng nhiệt kế chỉ 23 °C. Nhiệt nóng chảy riêng của nước đá tính được là bao nhiêu? (c_nước = 4200 J/kg·K)",
    "options": [
      "Khoảng 4,28×10⁵ J/kg",
      "Khoảng 3,32×10⁵ J/kg",
      "Khoảng 2,60×10⁵ J/kg",
      "Khoảng 5,53×10⁴ J/kg"
    ],
    "correctIndex": 1,
    "hint": "Q_toả của nước nóng = Q làm tan đá + Q làm nước từ đá nóng lên 23 °C.",
    "explanation": "Bước 1: Q_toả = 0,3 × 4200 × (40 − 23) = 21 420 J.\nBước 2: Q_thu = 0,05λ + 0,05 × 4200 × 23 = 0,05λ + 4830.\nBước 3: 0,05λ = 21 420 − 4830 = 16 590 ⇒ λ ≈ 3,32×10⁵ J/kg (gần giá trị chuẩn 3,34×10⁵).\nPhương án 4,28×10⁵ bỏ quên phần nước đá tan nóng lên 23 °C. Phương án 2,60×10⁵ do coi nước đá tan nóng lên 40 °C (8400 J). Phương án 5,53×10⁴ do chia cho 0,3 kg thay vì 0,05 kg."
  },
  {
    "id": "P12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định nhiệt dung của nhiệt lượng kế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để xác định nhiệt dung C của nhiệt lượng kế, người ta đổ 0,1 kg nước ở 80 °C vào nhiệt lượng kế đang chứa 0,1 kg nước ở 20 °C; nhiệt độ cân bằng đo được là 47 °C. Nhiệt dung C của nhiệt lượng kế xấp xỉ là (c_nước = 4200 J/kg·K):",
    "options": [
      "513 J/K",
      "93 J/K",
      "42 J/K",
      "76 J/K"
    ],
    "correctIndex": 1,
    "hint": "Nhiệt nước nóng toả ra = nhiệt nước lạnh thu + nhiệt nhiệt lượng kế thu, cả hai thu nhiệt từ 20 °C lên 47 °C.",
    "explanation": "Bước 1: Q_toả = 0,1 × 4200 × (80 − 47) = 13 860 J.\nBước 2: Q_thu nước lạnh = 0,1 × 4200 × (47 − 20) = 11 340 J.\nBước 3: Phần còn lại do nhiệt lượng kế hấp thụ: 13 860 − 11 340 = 2520 J = C × 27 ⇒ C ≈ 93 J/K.\nPhương án 76 J/K do chia cho 33 (Δt của nước nóng). Phương án 513 J/K do chia nhiệt toả cho 27. Phương án 42 J/K do chia cho 60 (hiệu nhiệt độ ban đầu 80 − 20)."
  },
  {
    "id": "P12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lan truyền sai số trong đo nhiệt dung riêng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đo nhiệt dung riêng bằng c = Q/(mΔt). Khối lượng m = 0,200 ± 0,001 kg; độ tăng nhiệt độ Δt = 30 ± 1 °C. Sai số tương đối của c (do hai đại lượng này, giả sử Q chính xác) xấp xỉ là:",
    "options": [
      "0,5%",
      "3,3%",
      "7,7%",
      "3,8%"
    ],
    "correctIndex": 3,
    "hint": "Với phép chia, sai số tương đối cộng lại: δc/c = δm/m + δ(Δt)/Δt.",
    "explanation": "Bước 1: δm/m = 0,001/0,200 = 0,5%.\nBước 2: δ(Δt)/Δt = 1/30 ≈ 3,33%.\nBước 3: δc/c = 0,5% + 3,33% ≈ 3,8%.\nPhương án 3,3% bỏ sai số của khối lượng. Phương án 0,5% bỏ sai số của nhiệt độ (đại lượng ảnh hưởng chính). Phương án 7,7% do nhân đôi tổng. Nhận xét: sai số của hiệu nhiệt độ thường chiếm ưu thế, vì vậy nên tạo độ chênh nhiệt độ đủ lớn để giảm sai số tương đối."
  },
  {
    "id": "P12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đo nhiệt dung riêng của chất lỏng bằng điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Dùng điện trở đun 0,4 kg dầu ăn bằng nguồn 12 V, cường độ dòng điện 5 A trong 5 phút; nhiệt độ dầu tăng từ 20 °C lên 40 °C. Biết 90% điện năng chuyển thành nhiệt cho dầu. Nhiệt dung riêng của dầu xấp xỉ là:",
    "options": [
      "2500 J/(kg·K)",
      "2250 J/(kg·K)",
      "2025 J/(kg·K)",
      "33,75 J/(kg·K)"
    ],
    "correctIndex": 2,
    "hint": "Điện năng A = UIt (t đổi ra giây); nhiệt có ích Q = 0,9A = mcΔt.",
    "explanation": "Bước 1: t = 5 phút = 300 s; A = UIt = 12 × 5 × 300 = 18 000 J.\nBước 2: Q = 0,9 × 18 000 = 16 200 J.\nBước 3: c = Q/(mΔt) = 16 200/(0,4 × 20) = 2025 J/(kg·K).\nPhương án 2250 do bỏ qua hiệu suất 90%. Phương án 2500 do chia cho 0,9 thay vì nhân. Phương án 33,75 do quên đổi phút sang giây (t = 5 s nên Q = 0,9 × 12 × 5 × 5 = 270 J, chia cho 8). Kết quả gần với giá trị tham khảo của dầu ăn (khoảng 2000 J/kg·K)."
  },
  {
    "id": "P12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: chuyển thang nhiệt độ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhiệt độ của nước nóng là 87 °C. Theo thang Kelvin (lấy 0 °C = 273 K), nhiệt độ này là:",
    "options": [
      "186 K",
      "87 K",
      "273 K",
      "360 K"
    ],
    "correctIndex": 3,
    "hint": "Dùng hệ thức T(K) = t(°C) + 273.",
    "explanation": "T = t + 273 = 87 + 273 = 360 K.\nPhương án 186 K do trừ 273 thay vì cộng (87 − 273 = −186). Phương án 87 K là chưa đổi thang. Phương án 273 K chỉ là điểm đóng băng của nước. Đây là kĩ năng nền tảng cho mọi bài toán chất khí và động cơ nhiệt, vì các công thức đều dùng nhiệt độ tuyệt đối."
  },
  {
    "id": "P12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: quá trình đoạn nhiệt",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khí trong xilanh cách nhiệt bị nén nhanh (Q = 0) và nhận công 150 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "+150 J",
      "−150 J",
      "+300 J",
      "0 J"
    ],
    "correctIndex": 0,
    "hint": "ΔU = Q + A với Q = 0 và A = +150 J (khí nhận công).",
    "explanation": "Bước 1: Quá trình đoạn nhiệt: Q = 0.\nBước 2: Khí nhận công nên A = +150 J.\nBước 3: ΔU = Q + A = 0 + 150 = +150 J, nội năng và nhiệt độ khí tăng.\nPhương án −150 J nhầm dấu của A. Phương án 0 J nhầm với quá trình đẳng nhiệt. Phương án +300 J do nhân đôi công. Ví dụ: bơm xe nóng lên khi bơm nhanh."
  },
  {
    "id": "P12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: hiệu suất Carnot",
    "category": "exam",
    "difficulty": "easy",
    "question": "Động cơ Carnot làm việc giữa nguồn nóng 600 K và nguồn lạnh 300 K có hiệu suất cực đại là:",
    "options": [
      "100%",
      "200%",
      "50%",
      "25%"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức η = 1 − T₂/T₁ với T tính bằng K.",
    "explanation": "η = 1 − T₂/T₁ = 1 − 300/600 = 0,5 = 50%.\nPhương án 200% là T₁/T₂ (hiệu suất không bao giờ vượt 100%). Phương án 100% không thể đạt được vì cần T₂ = 0 K. Phương án 25% không có cơ sở tính toán. Nhớ: nhiệt độ trong công thức phải là nhiệt độ Kelvin. Với T₁ = 600 K và T₂ = 300 K thì T₂/T₁ = 0,5 nên η = 1 − 0,5 = 0,5: động cơ chỉ biến được tối đa một nửa nhiệt nhận vào thành công."
  },
  {
    "id": "P12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: nhiệt hoá hơi và làm nguội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cần lấy đi bao nhiêu nhiệt lượng để 0,2 kg hơi nước ở 100 °C ngưng tụ hoàn toàn rồi nguội xuống 20 °C? Cho L = 2,26×10⁶ J/kg, c = 4200 J/kg·K.",
    "options": [
      "3,85×10⁵ J",
      "4,52×10⁵ J",
      "6,72×10⁴ J",
      "5,19×10⁵ J"
    ],
    "correctIndex": 3,
    "hint": "Hai giai đoạn: ngưng tụ ở 100 °C (Lm), rồi làm nguội nước từ 100 °C xuống 20 °C.",
    "explanation": "Bước 1: Ngưng tụ: Q₁ = Lm = 2,26×10⁶ × 0,2 = 4,52×10⁵ J.\nBước 2: Làm nguội: Q₂ = mcΔt = 0,2 × 4200 × 80 = 6,72×10⁴ J.\nBước 3: Q = Q₁ + Q₂ = 4,52×10⁵ + 0,672×10⁵ = 5,19×10⁵ J.\nPhương án 4,52×10⁵ bỏ giai đoạn nguội. Phương án 6,72×10⁴ bỏ giai đoạn ngưng tụ. Phương án 3,85×10⁵ do trừ Q₂ thay vì cộng."
  },
  {
    "id": "P12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: công của chu trình tam giác",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chu trình khí lí tưởng trên đồ thị p-V là một tam giác có các đỉnh với p thay đổi từ 1×10⁵ Pa đến 3×10⁵ Pa và V thay đổi từ 1 lít đến 4 lít (cạnh đáy theo trục V, chiều cao theo trục p). Độ lớn công của chu trình là:",
    "options": [
      "900 J",
      "150 J",
      "600 J",
      "300 J"
    ],
    "correctIndex": 3,
    "hint": "Công bằng diện tích hình tam giác = ½ × đáy × chiều cao (đổi lít sang m³).",
    "explanation": "Bước 1: Chiều cao theo p: (3 − 1)×10⁵ = 2×10⁵ Pa; đáy theo V: (4 − 1)×10⁻³ = 3×10⁻³ m³.\nBước 2: Diện tích tam giác = ½ × 2×10⁵ × 3×10⁻³ = 300 J.\nPhương án 600 J là diện tích hình chữ nhật (quên hệ số ½). Phương án 900 J lấy p = 3×10⁵ nhân ΔV. Phương án 150 J là chia thêm cho 2 lần nữa. Công này bằng nhiệt lượng ròng khí nhận được vì ΔU = 0 sau chu trình."
  },
  {
    "id": "P12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: giãn đẳng áp và nội năng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khí giãn đẳng áp ở p = 1×10⁵ Pa, thể tích tăng 2 lít, nhận nhiệt lượng 500 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "300 J",
      "200 J",
      "500 J",
      "700 J"
    ],
    "correctIndex": 0,
    "hint": "Công khí sinh ra A' = pΔV (đổi 2 lít = 2×10⁻³ m³), ΔU = Q − A'.",
    "explanation": "Bước 1: A' = pΔV = 1×10⁵ × 2×10⁻³ = 200 J.\nBước 2: ΔU = Q − A' = 500 − 200 = 300 J.\nPhương án 700 J do cộng công sinh ra. Phương án 200 J nhầm ΔU với công. Phương án 500 J bỏ qua công khí sinh ra. Khí vừa giãn nở vừa tăng nội năng nên nhiệt nhận được chia thành hai phần."
  },
  {
    "id": "P12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: tốc độ phân tử theo nhiệt độ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhiệt độ khí tăng từ 300 K lên 1200 K. Tốc độ căn quân phương của phân tử khí tăng lên:",
    "options": [
      "4 lần",
      "2 lần",
      "16 lần",
      "1,41 lần"
    ],
    "correctIndex": 1,
    "hint": "Tốc độ căn quân phương tỉ lệ với căn bậc hai của T (v_rms ∝ √T).",
    "explanation": "v₂/v₁ = √(T₂/T₁) = √(1200/300) = √4 = 2.\nPhương án 4 lần là tỉ số nhiệt độ (và cũng là tỉ số động năng), không phải tỉ số tốc độ. Phương án 16 lần nhầm v ∝ T². Phương án 1,41 lần ứng với nhiệt độ tăng gấp đôi. Chú ý phân biệt: động năng ∝ T, tốc độ ∝ √T."
  },
  {
    "id": "P12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: cân bằng nhiệt có tan đá",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thả 50 g nước đá ở 0 °C vào 200 g nước ở 40 °C (bỏ qua hao phí, c = 4200 J/kg·K, λ = 3,34×10⁵ J/kg). Nhiệt độ khi cân bằng xấp xỉ là:",
    "options": [
      "8 °C",
      "16,1 °C",
      "20 °C",
      "32 °C"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra đá tan hết (nhiệt toả tối đa 33 600 J lớn hơn nhiệt cần 16 700 J) rồi lập phương trình cân bằng nhiệt.",
    "explanation": "Bước 1: Nhiệt cần làm tan hết đá = 0,05 × 3,34×10⁵ = 16 700 J < 0,2 × 4200 × 40 = 33 600 J, nên đá tan hết.\nBước 2: 16 700 + 0,05×4200×t = 0,2×4200×(40 − t) ⇒ 16 700 + 210t = 33 600 − 840t ⇒ 1050t = 16 900 ⇒ t ≈ 16,1 °C.\nPhương án 32 °C do bỏ qua nhiệt nóng chảy. Phương án 20 °C do lấy trung bình cộng 40 và 0. Phương án 8 °C do chỉ lấy một nửa hiệu nhiệt độ."
  },
  {
    "id": "P12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: nội năng khí đơn nguyên tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hai mol khí lí tưởng đơn nguyên tử được làm nóng đẳng tích từ 300 K lên 400 K. Biết ΔU = (3/2)nRΔT, R = 8,31 J/(mol·K). Nhiệt lượng khí nhận được là:",
    "options": [
      "Khoảng 4,99×10³ J",
      "Khoảng 2,49×10³ J",
      "Khoảng 4,16×10³ J",
      "Khoảng 1,66×10³ J"
    ],
    "correctIndex": 1,
    "hint": "Quá trình đẳng tích: A = 0 nên Q = ΔU = (3/2)nRΔT.",
    "explanation": "Bước 1: Đẳng tích ⇒ A = 0 ⇒ Q = ΔU.\nBước 2: ΔU = 1,5 × 2 × 8,31 × (400 − 300) = 2493 J ≈ 2,49×10³ J.\nPhương án 1,66×10³ J do quên hệ số 3/2 (nRΔT). Phương án 4,16×10³ J do dùng hệ số 5/2 (của khí lưỡng nguyên tử). Phương án 4,99×10³ J do dùng hệ số 3. Khí đơn nguyên tử chỉ có động năng tịnh tiến nên hệ số là 3/2."
  },
  {
    "id": "P12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: tốc độ căn quân phương của helium",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tốc độ căn quân phương của nguyên tử helium (M = 4 g/mol) ở 27 °C là bao nhiêu? Cho R = 8,31 J/(mol·K).",
    "options": [
      "Khoảng 790 m/s",
      "Khoảng 43 m/s",
      "Khoảng 410 m/s",
      "Khoảng 1,37×10³ m/s"
    ],
    "correctIndex": 3,
    "hint": "Đổi T = 300 K và M = 4×10⁻³ kg/mol, rồi dùng v = √(3RT/M).",
    "explanation": "Bước 1: T = 27 + 273 = 300 K; M = 4×10⁻³ kg/mol.\nBước 2: v² = 3 × 8,31 × 300/(4×10⁻³) = 7479/0,004 = 1,87×10⁶ m²/s².\nBước 3: v = √(1,87×10⁶) ≈ 1,37×10³ m/s.\nPhương án 790 m/s do quên hệ số 3 trong căn. Phương án 410 m/s do dùng T = 27 (độ C) thay vì 300 K. Phương án 43 m/s do để M = 4 kg/mol (quên đổi đơn vị)."
  },
  {
    "id": "P12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hằng số khí R và đơn vị trong pV = nRT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong phương trình Clapeyron - Mendeleev pV = nRT, hằng số khí R có giá trị và đơn vị nào khi p tính bằng Pa, V bằng m³, n bằng mol, T bằng K?",
    "options": [
      "R ≈ 22,4 J/(mol·K)",
      "R ≈ 0,082 J/(mol·K)",
      "R ≈ 8,31 J/(mol·K)",
      "R ≈ 1,38×10⁻²³ J/K"
    ],
    "correctIndex": 2,
    "hint": "Hãy kiểm tra đơn vị: Pa·m³ = J; vậy R = pV/(nT) có đơn vị J/(mol·K).",
    "explanation": "Với p đo bằng Pa, V bằng m³ thì pV có đơn vị J, nên R = pV/(nT) có đơn vị J/(mol·K) và giá trị R ≈ 8,31. Giá trị 0,082 là R khi p tính bằng atm và V bằng lít (đơn vị L·atm/(mol·K)), không phải J/(mol·K). Số 22,4 là thể tích (lít) của 1 mol khí ở điều kiện tiêu chuẩn. Giá trị 1,38×10⁻²³ J/K là hằng số Boltzmann k = R/N_A, dùng cho một phân tử chứ không phải một mol."
  },
  {
    "id": "P12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thể tích mol ở điều kiện tiêu chuẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ phương trình trạng thái, thể tích của 1 mol khí lí tưởng ở điều kiện tiêu chuẩn (0 °C, 1,013×10⁵ Pa) xấp xỉ là:",
    "options": [
      "273 lít",
      "2,24 lít",
      "22,4 lít",
      "24,8 lít"
    ],
    "correctIndex": 2,
    "hint": "V = nRT/p với T = 273 K, n = 1 mol, đổi kết quả m³ sang lít.",
    "explanation": "Bước 1: V = nRT/p = 1 × 8,31 × 273/(1,013×10⁵) ≈ 2,24×10⁻² m³.\nBước 2: 2,24×10⁻² m³ = 22,4 lít.\nPhương án 24,8 lít là thể tích mol ở khoảng 25 °C, 1 atm (dùng T = 298 K), không phải điều kiện tiêu chuẩn. Phương án 2,24 lít sai bậc 10 khi đổi m³ sang lít (1 m³ = 1000 lít). Phương án 273 lít nhầm với giá trị nhiệt độ."
  },
  {
    "id": "P12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tính áp suất từ n, V, T",
    "category": "application",
    "difficulty": "easy",
    "question": "Hai mol khí lí tưởng chứa trong bình thể tích 0,05 m³ ở nhiệt độ 27 °C. Áp suất khí là bao nhiêu? (R = 8,31 J/mol·K)",
    "options": [
      "Khoảng 9,97×10⁴ Pa",
      "Khoảng 8,97×10³ Pa",
      "Khoảng 2,49×10⁴ Pa",
      "Khoảng 99,7 Pa"
    ],
    "correctIndex": 0,
    "hint": "p = nRT/V; đổi T sang Kelvin trước (T = 300 K).",
    "explanation": "Bước 1: T = 27 + 273 = 300 K.\nBước 2: p = nRT/V = 2 × 8,31 × 300/0,05 = 4986/0,05 ≈ 9,97×10⁴ Pa (gần 1 atm).\nPhương án 8,97×10³ Pa do thay T = 27 (độ C). Phương án 2,49×10⁴ Pa do chia cho n thay vì nhân. Phương án 99,7 Pa do đổi sai thể tích (dùng V = 50 thay vì 0,05 m³). Luôn đổi T sang K và V sang m³ khi dùng R = 8,31."
  },
  {
    "id": "P12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số mol khí trong bình",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bình dung tích 10 lít chứa khí lí tưởng ở áp suất 2 atm (1 atm = 1,013×10⁵ Pa) và nhiệt độ 27 °C. Số mol khí trong bình xấp xỉ là:",
    "options": [
      "0,406 mol",
      "0,0813 mol",
      "8,13 mol",
      "0,813 mol"
    ],
    "correctIndex": 3,
    "hint": "n = pV/(RT); đổi p ra Pa, V = 10 lít = 10⁻² m³, T = 300 K.",
    "explanation": "Bước 1: p = 2 × 1,013×10⁵ = 2,026×10⁵ Pa; V = 10 L = 0,01 m³; T = 300 K.\nBước 2: n = pV/(RT) = 2,026×10⁵ × 0,01/(8,31 × 300) = 2026/2493 ≈ 0,813 mol.\nPhương án 0,406 mol do dùng p = 1 atm thay vì 2 atm. Phương án 8,13 mol do đổi sai 10 lít = 0,1 m³. Phương án 0,0813 mol do đổi sai 10 lít = 0,001 m³. Nhớ: 1 lít = 10⁻³ m³."
  },
  {
    "id": "P12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng khí helium trong bóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quả bóng chứa 5 lít khí helium (M = 4 g/mol) ở áp suất 1,2×10⁵ Pa và nhiệt độ 27 °C. Khối lượng khí helium trong bóng xấp xỉ là:",
    "options": [
      "0,96 g",
      "0,24 g",
      "3,85 g",
      "0,48 g"
    ],
    "correctIndex": 0,
    "hint": "Tìm số mol n = pV/(RT) rồi m = nM.",
    "explanation": "Bước 1: n = pV/(RT) = 1,2×10⁵ × 5×10⁻³/(8,31 × 300) = 600/2493 ≈ 0,241 mol.\nBước 2: m = nM = 0,241 × 4 ≈ 0,96 g.\nPhương án 0,48 g do dùng M = 2 g/mol (coi He là phân tử hai nguyên tử). Phương án 0,24 g chính là số mol, quên nhân với khối lượng mol. Phương án 3,85 g do dùng M = 16 g/mol. Helium là khí đơn nguyên tử nên M = 4 g/mol."
  },
  {
    "id": "P12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng của không khí",
    "category": "application",
    "difficulty": "medium",
    "question": "Không khí có khối lượng mol trung bình 29 g/mol. Khối lượng riêng của không khí ở 1,013×10⁵ Pa và 27 °C xấp xỉ là:",
    "options": [
      "1,18 kg/m³",
      "1,18×10³ kg/m³",
      "40,6 kg/m³",
      "1,29 kg/m³"
    ],
    "correctIndex": 0,
    "hint": "Từ pV = (m/M)RT suy ra ρ = m/V = pM/(RT), M tính bằng kg/mol.",
    "explanation": "Bước 1: M = 29 g/mol = 0,029 kg/mol; T = 300 K.\nBước 2: ρ = pM/(RT) = 1,013×10⁵ × 0,029/(8,31 × 300) = 2937,7/2493 ≈ 1,18 kg/m³.\nPhương án 1,29 kg/m³ là khối lượng riêng ở 0 °C (T = 273 K), không phải 27 °C. Phương án 40,6 kg/m³ là mật độ mol p/(RT) (mol/m³) bị nhầm thành khối lượng riêng, quên nhân M. Phương án 1,18×10³ do không đổi M sang kg/mol. Khi nhiệt độ tăng thì khối lượng riêng khí giảm."
  },
  {
    "id": "P12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đọc đồ thị p-T để tìm số mol",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một lượng khí lí tưởng trong bình kín dung tích 20 lít được đun nóng, đồ thị áp suất theo nhiệt độ tuyệt đối là đường thẳng đi qua gốc toạ độ có hệ số góc 83,1 Pa/K. Số mol khí trong bình là:",
    "options": [
      "0,2 mol",
      "500 mol",
      "0,02 mol",
      "2,0 mol"
    ],
    "correctIndex": 0,
    "hint": "Với V không đổi, p = (nR/V)·T nên hệ số góc bằng nR/V.",
    "explanation": "Bước 1: Hệ số góc k = nR/V ⇒ n = kV/R.\nBước 2: V = 20 lít = 0,02 m³ nên n = 83,1 × 0,02/8,31 = 0,2 mol.\nPhương án 0,02 mol do đổi sai 20 lít = 0,002 m³. Phương án 2,0 mol do đổi sai 20 lít = 0,2 m³. Phương án 500 mol do tính n = k/(RV) (đảo vị trí V). Dạng đồ thị này cho biết p và T tỉ lệ thuận khi V và n không đổi."
  },
  {
    "id": "P12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hai bình khí nối thông ở cùng nhiệt độ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bình A dung tích 2 lít chứa khí ở 4×10⁵ Pa, bình B dung tích 3 lít chứa cùng loại khí ở 1×10⁵ Pa, cùng nhiệt độ. Mở khoá nối thông hai bình (nhiệt độ không đổi). Áp suất chung sau khi cân bằng là:",
    "options": [
      "1,1×10⁵ Pa",
      "2,5×10⁵ Pa",
      "2,2×10⁵ Pa",
      "5,0×10⁵ Pa"
    ],
    "correctIndex": 2,
    "hint": "Tổng số mol không đổi: n = n_A + n_B, với n tỉ lệ với pV khi T không đổi.",
    "explanation": "Bước 1: Ở cùng T, số mol tỉ lệ với pV, nên pV (sau) = p_A·V_A + p_B·V_B.\nBước 2: p(V_A + V_B) = 4×10⁵×2 + 1×10⁵×3 = 11×10⁵ (Pa·lít) ⇒ p = 11×10⁵/5 = 2,2×10⁵ Pa.\nPhương án 2,5×10⁵ Pa là trung bình cộng hai áp suất, bỏ qua thể tích. Phương án 5,0×10⁵ Pa là tổng hai áp suất. Phương án 1,1×10⁵ Pa là chia cho 10 (nhầm tổng thể tích)."
  },
  {
    "id": "P12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mật độ phân tử khí ở điều kiện tiêu chuẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số phân tử khí chứa trong mỗi cm³ khí lí tưởng ở điều kiện tiêu chuẩn (0 °C, 1,013×10⁵ Pa) xấp xỉ là bao nhiêu? Cho N_A = 6,02×10²³ mol⁻¹, thể tích mol 22,4 lít.",
    "options": [
      "2,7×10¹⁶",
      "6,0×10²³",
      "2,7×10²²",
      "2,7×10¹⁹"
    ],
    "correctIndex": 3,
    "hint": "Số phân tử trong 1 lít = N_A/22,4; sau đó đổi lít sang cm³ (1 lít = 1000 cm³).",
    "explanation": "Bước 1: Thể tích 1 mol: 22,4 lít = 22 400 cm³.\nBước 2: Mật độ phân tử = N_A/V = 6,02×10²³/22 400 ≈ 2,69×10¹⁹ phân tử/cm³ (kiểm tra bằng n = p/(kT) ≈ 2,69×10²⁵ m⁻³ = 2,69×10¹⁹ cm⁻³).\nPhương án 2,7×10²² là số phân tử trong 1 lít. Phương án 6,0×10²³ là số phân tử trong cả 1 mol. Phương án 2,7×10¹⁶ do nhầm 1 lít = 10⁶ cm³. Con số này gọi là hằng số Loschmidt."
  },
  {
    "id": "P12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất riêng phần trong hỗn hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bình 10 lít ở 27 °C chứa hỗn hợp 0,2 mol N₂ và 0,3 mol O₂ (coi là khí lí tưởng, R = 8,31 J/mol·K). Áp suất riêng phần của N₂ trong bình là:",
    "options": [
      "Khoảng 4,99×10⁴ Pa",
      "Khoảng 1,25×10⁵ Pa",
      "Khoảng 7,48×10⁴ Pa",
      "Khoảng 4,99×10³ Pa"
    ],
    "correctIndex": 0,
    "hint": "Mỗi khí chiếm toàn bộ thể tích bình: p_i = n_iRT/V (định luật Dalton).",
    "explanation": "Bước 1: V = 10 lít = 0,01 m³; T = 300 K.\nBước 2: p(N₂) = n·RT/V = 0,2 × 8,31 × 300/0,01 = 498,6/0,01 ≈ 4,99×10⁴ Pa.\nPhương án 7,48×10⁴ Pa là áp suất riêng phần của O₂ (0,3 mol). Phương án 1,25×10⁵ Pa là áp suất tổng của cả hỗn hợp (0,5 mol). Phương án 4,99×10³ Pa do đổi sai thể tích. Áp suất riêng phần tỉ lệ với số mol: N₂ chiếm 0,2/0,5 = 40% áp suất tổng."
  },
  {
    "id": "P12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phát biểu định luật Boyle - Mariotte",
    "category": "theory",
    "difficulty": "easy",
    "question": "Định luật Boyle - Mariotte phát biểu rằng với một lượng khí xác định, ở nhiệt độ không đổi:",
    "options": [
      "Áp suất tỉ lệ thuận với thể tích",
      "Áp suất tỉ lệ nghịch với thể tích (pV = hằng số)",
      "Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối",
      "Áp suất tỉ lệ thuận với nhiệt độ tuyệt đối"
    ],
    "correctIndex": 1,
    "hint": "Nén khí lại (V giảm) thì áp suất khí tăng hay giảm?",
    "explanation": "Với lượng khí xác định, nhiệt độ không đổi (quá trình đẳng nhiệt): p₁V₁ = p₂V₂ hay pV = hằng số, nên p tỉ lệ nghịch với V. Nén khí thì thể tích giảm, mật độ phân tử tăng, số va chạm lên thành bình tăng nên áp suất tăng. Phương án 'tỉ lệ thuận với nhiệt độ tuyệt đối' là định luật Charles (đẳng tích) và 'V tỉ lệ thuận T' là định luật Gay-Lussac (đẳng áp)."
  },
  {
    "id": "P12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Dạng đồ thị đẳng nhiệt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên hệ trục toạ độ (V, p), đường biểu diễn quá trình đẳng nhiệt của một lượng khí lí tưởng là:",
    "options": [
      "Một nhánh hypebol",
      "Đường thẳng song song với trục V",
      "Đường thẳng đi qua gốc toạ độ",
      "Đường tròn tâm ở gốc toạ độ"
    ],
    "correctIndex": 0,
    "hint": "pV = hằng số thì p = hằng số/V, là dạng hàm nghịch biến.",
    "explanation": "Vì pV = hằng số nên p = C/V, đồ thị trong hệ (V, p) là một nhánh hypebol. Đường thẳng qua gốc toạ độ là đồ thị của quá trình đẳng tích trong hệ (T, p) hoặc đẳng áp trong hệ (T, V). Đường thẳng song song trục V ứng với p không đổi (đẳng áp trong hệ (V, p)). Các đường đẳng nhiệt ở nhiệt độ cao hơn nằm xa gốc toạ độ hơn."
  },
  {
    "id": "P12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nén khí đẳng nhiệt",
    "category": "application",
    "difficulty": "easy",
    "question": "Khí trong xilanh có thể tích 6 lít ở áp suất 1 atm. Nén khí chậm (nhiệt độ không đổi) đến thể tích 2 lít. Áp suất khí khi đó là:",
    "options": [
      "4 atm",
      "3 atm",
      "1/3 atm",
      "12 atm"
    ],
    "correctIndex": 1,
    "hint": "Dùng định luật Boyle - Mariotte: p₁V₁ = p₂V₂.",
    "explanation": "Bước 1: p₁V₁ = p₂V₂.\nBước 2: p₂ = p₁V₁/V₂ = 1 × 6/2 = 3 atm.\nPhương án 1/3 atm do đảo tỉ số (V₂/V₁). Phương án 12 atm do nhân p₁ với cả hai thể tích. Phương án 4 atm do lấy hiệu thể tích (6 − 2). Thể tích giảm 3 lần thì áp suất tăng 3 lần. Đơn vị áp suất không cần đổi nếu hai vế dùng cùng một đơn vị."
  },
  {
    "id": "P12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bơm xe đạp",
    "category": "application",
    "difficulty": "medium",
    "question": "Ruột xe có thể tích 2 lít chứa không khí ở 1 atm. Mỗi lần bơm đưa thêm 0,15 lít không khí ở 1 atm vào ruột xe. Sau 20 lần bơm (coi thể tích ruột và nhiệt độ không đổi) áp suất trong ruột xe là:",
    "options": [
      "1,5 atm",
      "5,0 atm",
      "4,0 atm",
      "2,5 atm"
    ],
    "correctIndex": 3,
    "hint": "Quy toàn bộ lượng khí (có sẵn + bơm vào) về áp suất 1 atm rồi nén vào thể tích 2 lít.",
    "explanation": "Bước 1: Thể tích khí ở 1 atm: V₁ = 2 + 20 × 0,15 = 5 lít.\nBước 2: p₁V₁ = p₂V₂ ⇒ p₂ = 1 × 5/2 = 2,5 atm.\nPhương án 1,5 atm do quên khí có sẵn trong ruột (3/2). Phương án 4,0 atm do lấy 1 + 20 × 0,15. Phương án 5,0 atm do coi 5 lít chính là 5 atm, không chia cho thể tích ruột 2 lít."
  },
  {
    "id": "P12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bọt khí nổi lên mặt hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bọt khí ở đáy hồ sâu 10 m nổi lên mặt nước. Coi nhiệt độ nước không đổi, p₀ = 1,0×10⁵ Pa, ρ_nước = 1000 kg/m³, g = 10 m/s². Thể tích bọt khí khi lên đến mặt hồ so với ở đáy:",
    "options": [
      "Tăng lên 2 lần",
      "Giảm đi một nửa",
      "Tăng lên 11 lần",
      "Giữ nguyên"
    ],
    "correctIndex": 0,
    "hint": "Áp suất ở đáy p₁ = p₀ + ρgh; áp suất ở mặt p₂ = p₀. Dùng p₁V₁ = p₂V₂.",
    "explanation": "Bước 1: p₁ = p₀ + ρgh = 1,0×10⁵ + 1000 × 10 × 10 = 2,0×10⁵ Pa; p₂ = p₀ = 1,0×10⁵ Pa.\nBước 2: V₂/V₁ = p₁/p₂ = 2.\nVậy thể tích bọt tăng gấp đôi. Phương án 'giữ nguyên' bỏ qua ảnh hưởng của áp suất thuỷ tĩnh. Phương án 'giảm một nửa' đảo tỉ số. Phương án 'tăng 11 lần' do coi 10 m nước tương đương 10 atm (thực tế khoảng 10 m nước chỉ thêm 1 atm)."
  },
  {
    "id": "P12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Cột thuỷ ngân trong ống thuỷ tinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Ống thuỷ tinh nằm ngang, một đầu kín, chứa cột không khí dài 20 cm bị nhốt bởi cột thuỷ ngân dài 10 cm (đầu kia hở). Áp suất khí quyển 76 cmHg. Dựng ống thẳng đứng, đầu hở hướng lên trên (nhiệt độ không đổi). Chiều dài cột không khí là:",
    "options": [
      "10 cm",
      "Khoảng 17,7 cm",
      "Khoảng 23,0 cm",
      "20 cm"
    ],
    "correctIndex": 1,
    "hint": "Khi dựng đứng đầu hở lên trên, áp suất khí bị nhốt là p₀ + 10 cmHg.",
    "explanation": "Bước 1: Trạng thái nằm ngang: p₁ = 76 cmHg, l₁ = 20 cm.\nBước 2: Đầu hở hướng lên: p₂ = 76 + 10 = 86 cmHg.\nBước 3: p₁l₁ = p₂l₂ ⇒ l₂ = 76 × 20/86 ≈ 17,7 cm (khí bị nén).\nPhương án 23,0 cm ứng với trường hợp đầu hở hướng xuống (p₂ = 66 cmHg). Phương án 20 cm bỏ qua ảnh hưởng của cột thuỷ ngân. Phương án 10 cm chỉ là chiều dài cột thuỷ ngân, không liên quan."
  },
  {
    "id": "P12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhận biết điểm trên đường đẳng nhiệt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trên đồ thị (V, p), điểm A có toạ độ V = 2 lít, p = 3 atm nằm trên một đường đẳng nhiệt. Điểm nào sau đây cũng nằm trên đường đẳng nhiệt đó?",
    "options": [
      "(V = 1 lít; p = 4 atm)",
      "(V = 6 lít; p = 2 atm)",
      "(V = 3 lít; p = 2 atm)",
      "(V = 4 lít; p = 2 atm)"
    ],
    "correctIndex": 2,
    "hint": "Các điểm trên cùng đường đẳng nhiệt có tích pV bằng nhau.",
    "explanation": "Tại A: pV = 3 × 2 = 6 atm·lít. Kiểm tra từng điểm: (3 lít; 2 atm) cho pV = 6 ✓; (4 lít; 2 atm) cho 8 ✗; (1 lít; 4 atm) cho 4 ✗; (6 lít; 2 atm) cho 12 ✗. Vậy chỉ điểm (3 lít; 2 atm) nằm trên cùng đường đẳng nhiệt với A. Mẹo: khi V tăng bao nhiêu lần thì p phải giảm bấy nhiêu lần (2 → 3 là ×1,5 thì 3 → 2 là ÷1,5)."
  },
  {
    "id": "P12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Số quả bóng bơm được từ bình khí",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bình dung tích 20 lít chứa khí nén ở 5 atm. Dùng bình để bơm các quả bóng, mỗi quả có thể tích 2 lít và áp suất 1 atm. Khi áp suất trong bình giảm xuống 1 atm thì không bơm được nữa (nhiệt độ không đổi). Số quả bóng bơm được là:",
    "options": [
      "50 quả",
      "40 quả",
      "80 quả",
      "20 quả"
    ],
    "correctIndex": 1,
    "hint": "Lượng khí có thể dùng là lượng khí thoát ra khi áp suất bình giảm từ 5 atm xuống 1 atm, quy về 1 atm.",
    "explanation": "Bước 1: Thể tích khí ban đầu quy về 1 atm: 5 × 20 = 100 lít. Khí còn lại trong bình khi p = 1 atm: 1 × 20 = 20 lít.\nBước 2: Khí dùng được: 100 − 20 = 80 lít (ở 1 atm).\nBước 3: Số quả bóng = 80/2 = 40 quả.\nPhương án 50 quả do cho rằng dùng hết 100 lít khí (quên khí còn lại trong bình). Phương án 80 quả do quên chia cho thể tích mỗi quả. Phương án 20 quả do chỉ dùng thể tích bình."
  },
  {
    "id": "P12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng và thể tích trong nén đẳng nhiệt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nén đẳng nhiệt một lượng khí làm khối lượng riêng của khí tăng 25%. Thể tích của khí đã giảm bao nhiêu phần trăm so với ban đầu?",
    "options": [
      "20%",
      "80%",
      "25%",
      "12,5%"
    ],
    "correctIndex": 0,
    "hint": "Khối lượng m không đổi nên ρ ∝ 1/V; ρ₂ = 1,25ρ₁.",
    "explanation": "Bước 1: ρ = m/V ⇒ V₂/V₁ = ρ₁/ρ₂ = 1/1,25 = 0,8.\nBước 2: V₂ = 0,8V₁, tức thể tích giảm 20%.\nPhương án 25% là cái bẫy: khối lượng riêng tăng 25% không có nghĩa thể tích giảm 25%. Phương án 80% là tỉ số V₂/V₁, không phải phần trăm giảm. Phương án 12,5% không có cơ sở. Khi áp suất cũng tăng 25% (vì p tỉ lệ thuận ρ trong quá trình đẳng nhiệt)."
  },
  {
    "id": "P12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra số liệu thí nghiệm định luật Boyle",
    "category": "application",
    "difficulty": "hard",
    "question": "Một nhóm học sinh nén khí trong xilanh ở nhiệt độ phòng và ghi: (V = 30 cm³; p = 1,00 atm), (20 cm³; 1,50 atm), (15 cm³; 2,00 atm), (12 cm³; 2,80 atm), (10 cm³; 3,00 atm). Lần đo nào có khả năng sai nhiều nhất so với định luật Boyle - Mariotte?",
    "options": [
      "Lần 5 (10 cm³; 3,00 atm)",
      "Lần 4 (12 cm³; 2,80 atm)",
      "Lần 3 (15 cm³; 2,00 atm)",
      "Lần 2 (20 cm³; 1,50 atm)"
    ],
    "correctIndex": 1,
    "hint": "Tính tích pV của mỗi lần đo và so sánh: nếu T không đổi thì các tích gần bằng nhau.",
    "explanation": "Tích pV từng lần: 30×1,00 = 30; 20×1,50 = 30; 15×2,00 = 30; 12×2,80 = 33,6; 10×3,00 = 30 (đơn vị cm³·atm). Bốn lần đều cho 30, riêng lần 4 cho 33,6 (lệch gần 12%). Vì vậy lần 4 là số liệu bất thường, có thể do đọc sai thể tích (với p = 2,80 atm thì V đúng phải là 30/2,80 ≈ 10,7 cm³, chứ không phải 12 cm³) hoặc do khí nóng lên khi nén quá nhanh làm pV tăng. Các lần 2, 3, 5 phù hợp pV = 30."
  },
  {
    "id": "P12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phát biểu định luật Charles (đẳng tích)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với một lượng khí xác định có thể tích không đổi, hệ thức đúng giữa áp suất p và nhiệt độ tuyệt đối T là:",
    "options": [
      "p/T = hằng số",
      "pT = hằng số",
      "p·T² = hằng số",
      "p/V = hằng số"
    ],
    "correctIndex": 0,
    "hint": "Khi nung nóng khí trong bình kín thì áp suất tăng, tức p và T cùng chiều.",
    "explanation": "Với quá trình đẳng tích: p₁/T₁ = p₂/T₂ hay p/T = hằng số, tức áp suất tỉ lệ thuận với nhiệt độ tuyệt đối. Phương án pT = hằng số là tỉ lệ nghịch (sai chiều). Phương án p/V = hằng số không đúng vì V không đổi và p thay đổi theo T. Phương án pT² = hằng số không có cơ sở. Cơ sở vi mô: nhiệt độ tăng thì động năng phân tử tăng, va chạm vào thành bình mạnh hơn nên p tăng."
  },
  {
    "id": "P12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đồ thị đẳng tích trong hệ (T, p)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ thị biểu diễn quá trình đẳng tích của khí lí tưởng trong hệ toạ độ (T, p) (T tính bằng Kelvin) là:",
    "options": [
      "Đường thẳng có đường kéo dài đi qua gốc toạ độ",
      "Đường thẳng song song với trục p",
      "Đường hypebol",
      "Đường thẳng song song với trục T"
    ],
    "correctIndex": 0,
    "hint": "p/T = hằng số nghĩa là p = hằng số × T.",
    "explanation": "Từ p = (hằng số)·T, đồ thị p theo T là đường thẳng đi qua gốc toạ độ (phần đường nét liền ứng với T > 0, đường kéo dài chạm gốc 0 K, vì không thể làm lạnh khí tới 0 K). Hypebol là đồ thị đẳng nhiệt trong hệ (V, p). Đường thẳng song song trục T ứng với p không đổi (đẳng áp). Đường thẳng song song trục p ứng với T không đổi (đẳng nhiệt). Nếu dùng nhiệt độ Celsius, đường thẳng cắt trục t tại −273 °C."
  },
  {
    "id": "P12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đun nóng khí trong bình kín",
    "category": "application",
    "difficulty": "easy",
    "question": "Khí trong bình kín có áp suất 1 atm ở 300 K. Nung nóng bình đến 600 K. Áp suất khí lúc này là:",
    "options": [
      "4 atm",
      "0,5 atm",
      "1 atm",
      "2 atm"
    ],
    "correctIndex": 3,
    "hint": "p₁/T₁ = p₂/T₂ (thể tích không đổi).",
    "explanation": "Bước 1: p₂ = p₁T₂/T₁ = 1 × 600/300 = 2 atm.\nPhương án 0,5 atm do đảo tỉ số (T₁/T₂). Phương án 1 atm là quên rằng áp suất phụ thuộc nhiệt độ khi thể tích không đổi. Phương án 4 atm do bình phương tỉ số (nhầm p ∝ T²). Nhiệt độ gấp đôi (tính theo Kelvin) thì áp suất gấp đôi."
  },
  {
    "id": "P12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất lốp xe thay đổi theo nhiệt độ",
    "category": "application",
    "difficulty": "medium",
    "question": "Lốp xe ôtô lúc sáng sớm ở 27 °C có áp suất 2,0 atm. Sau khi chạy dưới nắng, nhiệt độ khí trong lốp là 57 °C. Coi thể tích lốp không đổi, áp suất khí trong lốp lúc đó là:",
    "options": [
      "2,2 atm",
      "2,0 atm",
      "4,2 atm",
      "1,8 atm"
    ],
    "correctIndex": 0,
    "hint": "Đổi cả hai nhiệt độ sang Kelvin: 300 K và 330 K; rồi áp dụng p₁/T₁ = p₂/T₂.",
    "explanation": "Bước 1: T₁ = 300 K; T₂ = 330 K.\nBước 2: p₂ = p₁T₂/T₁ = 2,0 × 330/300 = 2,2 atm.\nPhương án 4,2 atm do dùng tỉ số độ Celsius 57/27 ≈ 2,1. Phương án 1,8 atm do đảo tỉ số (2,0 × 300/330). Phương án 2,0 atm bỏ qua ảnh hưởng của nhiệt độ. Vì vậy không nên bơm lốp quá căng vào buổi sáng mát vì khi nóng áp suất sẽ tăng thêm."
  },
  {
    "id": "P12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt kế khí thể tích không đổi",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nhiệt kế khí có thể tích không đổi, đo được áp suất 1,00×10⁵ Pa khi nhúng vào nước đá đang tan (273 K). Khi nhúng vào một chất lỏng, áp suất đo được là 1,25×10⁵ Pa. Nhiệt độ của chất lỏng là:",
    "options": [
      "Khoảng 341 °C",
      "Khoảng −55 °C",
      "Khoảng 25 °C",
      "Khoảng 68 °C"
    ],
    "correctIndex": 3,
    "hint": "T₂ = T₁ × p₂/p₁ (đẳng tích), sau đó đổi từ K sang °C.",
    "explanation": "Bước 1: T₂ = 273 × 1,25/1,00 = 341,25 K.\nBước 2: t = T − 273 = 341,25 − 273 ≈ 68 °C.\nPhương án 341 °C do quên đổi từ Kelvin sang Celsius. Phương án −55 °C do chia thay vì nhân (273/1,25 ≈ 218 K). Phương án 25 °C không có cơ sở tính toán. Nhiệt kế khí cho phép đo nhiệt độ rất chính xác dựa trên tỉ lệ p/T không đổi."
  },
  {
    "id": "P12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ an toàn của bình gas",
    "category": "application",
    "difficulty": "medium",
    "question": "Bình chứa khí kín chịu được áp suất tối đa 20 atm. Hiện tại bình có áp suất 8 atm ở 27 °C. Nhiệt độ cao nhất mà bình còn an toàn (coi thể tích bình không đổi) là:",
    "options": [
      "327 °C",
      "750 °C",
      "67,5 °C",
      "477 °C"
    ],
    "correctIndex": 3,
    "hint": "T₂ = T₁ × p₂/p₁ với T tính bằng Kelvin; đổi kết quả về độ Celsius.",
    "explanation": "Bước 1: T₁ = 300 K; T₂ = 300 × 20/8 = 750 K.\nBước 2: t₂ = 750 − 273 = 477 °C.\nPhương án 750 °C do quên đổi K sang °C. Phương án 67,5 °C do nhân 27 °C với 2,5 (dùng độ C trong tỉ lệ). Phương án 327 °C ứng với T tăng gấp đôi (600 K), áp suất mới chỉ 16 atm. Thực tế bình luôn cần hệ số an toàn nên không được để gần lửa."
  },
  {
    "id": "P12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vì sao bình khí nén có thể nổ khi gặp nóng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao không được để bình xịt, bình gas gần lửa hoặc phơi nắng gắt dù lượng khí bên trong không đổi?",
    "options": [
      "Nhiệt độ cao làm thể tích bình giảm đi rất nhiều",
      "Thể tích bình hầu như không đổi nên nhiệt độ tăng làm áp suất khí tăng theo tỉ lệ p/T = hằng số, có thể gây nổ",
      "Nhiệt độ cao làm khối lượng khí tăng",
      "Khi nóng khí trong bình tự biến mất"
    ],
    "correctIndex": 1,
    "hint": "Bình kín, cứng, nên đây là quá trình gần đẳng tích.",
    "explanation": "Bình kín và cứng nên thể tích gần như không đổi, số mol khí không đổi. Theo định luật Charles (đẳng tích) p/T = hằng số, nhiệt độ tăng thì áp suất tăng tỉ lệ thuận. Khi áp suất vượt giới hạn chịu đựng của vỏ bình, bình có thể nổ. Khí không tự biến mất, khối lượng khí không tăng khi nóng lên, và thể tích bình không giảm khi nóng (thậm chí còn nở ra rất ít)."
  },
  {
    "id": "P12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định nhiệt độ ban đầu từ độ tăng áp suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khí trong bình kín có áp suất ban đầu 2 atm. Khi nhiệt độ tăng thêm 30 K thì áp suất tăng thêm 0,2 atm (thể tích không đổi). Nhiệt độ ban đầu của khí là:",
    "options": [
      "300 °C",
      "57 °C",
      "27 °C",
      "−270 °C"
    ],
    "correctIndex": 2,
    "hint": "Từ p₁/T₁ = (p₁ + Δp)/(T₁ + ΔT) suy ra Δp/ΔT = p₁/T₁.",
    "explanation": "Bước 1: (p₁ + Δp)/(T₁ + ΔT) = p₁/T₁ ⇒ Δp/ΔT = p₁/T₁.\nBước 2: T₁ = p₁ΔT/Δp = 2 × 30/0,2 = 300 K = 27 °C.\nPhương án 300 °C do quên đổi K sang °C. Phương án −270 °C do tính T₁ = Δp·ΔT/p₁ = 3 K (đảo công thức). Phương án 57 °C là nhiệt độ sau khi tăng (27 + 30). Kiểm tra: p₂ = 2,2 atm, T₂ = 330 K, p₂/T₂ = 2,2/330 = 2/300 ✓."
  },
  {
    "id": "P12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "So sánh hai đường đẳng tích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên đồ thị (T, p) có hai đường đẳng tích của cùng một lượng khí, hệ số góc lần lượt là 200 Pa/K (đường 1) và 100 Pa/K (đường 2). Tỉ số thể tích V₁/V₂ là:",
    "options": [
      "1/4",
      "2",
      "1",
      "1/2"
    ],
    "correctIndex": 3,
    "hint": "Hệ số góc của đường đẳng tích là nR/V, tỉ lệ nghịch với V.",
    "explanation": "Bước 1: Hệ số góc k = nR/V ⇒ V = nR/k (n và R như nhau).\nBước 2: V₁/V₂ = k₂/k₁ = 100/200 = 1/2.\nVậy đường dốc hơn ứng với thể tích nhỏ hơn. Kết quả 2 là tỉ số hệ số góc k₁/k₂ (quên rằng V tỉ lệ nghịch với k). Phương án 1/4 do bình phương tỉ số. Phương án 1 chỉ đúng nếu hai đường trùng nhau. Quy tắc: cùng nhiệt độ, thể tích nhỏ hơn thì áp suất lớn hơn."
  },
  {
    "id": "P12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khí thoát ra khi nung bình hở",
    "category": "application",
    "difficulty": "hard",
    "question": "Một bình hở thông với khí quyển (áp suất không đổi) chứa không khí ở 27 °C. Nung nóng bình đến 127 °C. Phần trăm lượng không khí (số mol) đã thoát ra khỏi bình là:",
    "options": [
      "78,7%",
      "75%",
      "25%",
      "33,3%"
    ],
    "correctIndex": 2,
    "hint": "p và V không đổi nên nT = hằng số, do đó n₂/n₁ = T₁/T₂.",
    "explanation": "Bước 1: Từ pV = nRT với p, V không đổi: n₁T₁ = n₂T₂ ⇒ n₂/n₁ = T₁/T₂ = 300/400 = 0,75.\nBước 2: Lượng còn lại 75% nên đã thoát ra 25%.\nPhương án 75% là phần còn lại, không phải phần thoát ra. Phương án 33,3% là tỉ số (T₂ − T₁)/T₁ = 100/300, tức độ tăng tương đối của nhiệt độ chứ không phải phần khí thoát ra. Phương án 78,7% do dùng độ Celsius: 1 − 27/127 ≈ 0,787. Nhớ: dùng nhiệt độ Kelvin."
  },
  {
    "id": "P12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phát biểu định luật Gay-Lussac (đẳng áp)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với một lượng khí xác định, trong quá trình đẳng áp, hệ thức đúng giữa thể tích V và nhiệt độ tuyệt đối T là:",
    "options": [
      "V/T = hằng số",
      "V·T² = hằng số",
      "V/p = hằng số",
      "VT = hằng số"
    ],
    "correctIndex": 0,
    "hint": "Khí nóng lên và dãn nở đẩy pittông, V và T biến đổi cùng chiều.",
    "explanation": "Quá trình đẳng áp (p không đổi): V₁/T₁ = V₂/T₂ hay V/T = hằng số, nghĩa là thể tích tỉ lệ thuận với nhiệt độ tuyệt đối. VT = hằng số là tỉ lệ nghịch, sai chiều. V/p = hằng số không đúng vì p không đổi nhưng V vẫn thay đổi theo T. V·T² = hằng số không có cơ sở. Cơ sở vi mô: nhiệt độ tăng thì phân tử chuyển động nhanh hơn nên phải tăng thể tích để giữ áp suất không đổi."
  },
  {
    "id": "P12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giãn đẳng áp khi nung nóng",
    "category": "application",
    "difficulty": "easy",
    "question": "Khí trong xilanh có pittông tự do (áp suất không đổi) chiếm thể tích 2 lít ở 300 K. Nung nóng khí đến 450 K. Thể tích khí lúc này là:",
    "options": [
      "1,33 lít",
      "3 lít",
      "2 lít",
      "13,1 lít"
    ],
    "correctIndex": 1,
    "hint": "Đẳng áp: V₁/T₁ = V₂/T₂ với T tính bằng Kelvin.",
    "explanation": "Bước 1: V₂ = V₁T₂/T₁ = 2 × 450/300 = 3 lít.\nPhương án 1,33 lít do đảo tỉ số nhiệt độ (2 × 300/450). Phương án 2 lít bỏ qua sự dãn nở. Phương án 13,1 lít do dùng độ Celsius (450 K = 177 °C, nên 2 × 177/27). Khi nhiệt độ tăng 1,5 lần thì thể tích tăng 1,5 lần."
  },
  {
    "id": "P12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dạng đồ thị đẳng áp trong hệ (T, V)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hệ toạ độ (T, V) với T là nhiệt độ tuyệt đối, đồ thị biểu diễn quá trình đẳng áp của một lượng khí xác định là:",
    "options": [
      "Đường thẳng có đường kéo dài đi qua gốc toạ độ",
      "Đường thẳng song song với trục T",
      "Đường hypebol",
      "Đường tròn"
    ],
    "correctIndex": 0,
    "hint": "V/T = hằng số nghĩa là V = hằng số × T.",
    "explanation": "Từ V = (hằng số)·T, đồ thị V theo T là đường thẳng đi qua gốc toạ độ. Hệ số góc của đường này bằng nR/p, nên áp suất càng nhỏ thì đường càng dốc. Hypebol là đồ thị đẳng nhiệt trong hệ (V, p). Đường thẳng song song với trục T ứng với thể tích không đổi (đẳng tích trong hệ (T, V)). Hệ trục (T, V) không cho đường tròn đối với quá trình nào của khí lí tưởng."
  },
  {
    "id": "P12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Cột khí trong xilanh khi nung nóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Xilanh thẳng đứng, pittông tự do chuyển động không ma sát, giữ áp suất khí không đổi. Cột khí cao 20 cm ở 27 °C. Nung khí đến 87 °C. Chiều cao cột khí khi đó là:",
    "options": [
      "64,4 cm",
      "6,2 cm",
      "24 cm",
      "20 cm"
    ],
    "correctIndex": 2,
    "hint": "Tiết diện không đổi nên V tỉ lệ với chiều cao; áp dụng V₁/T₁ = V₂/T₂ với T tính bằng Kelvin.",
    "explanation": "Bước 1: T₁ = 300 K; T₂ = 360 K.\nBước 2: h₂ = h₁T₂/T₁ = 20 × 360/300 = 24 cm.\nPhương án 20 cm bỏ qua sự dãn nở. Phương án 64,4 cm do dùng độ Celsius (20 × 87/27). Phương án 6,2 cm do đảo tỉ số và dùng độ Celsius (20 × 27/87). Quy tắc: mọi tỉ số trong định luật khí phải dùng nhiệt độ Kelvin."
  },
  {
    "id": "P12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Bóng bay đưa vào tủ lạnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quả bóng bay chứa 2,0 lít khí ở 27 °C. Đưa bóng vào ngăn đông tủ lạnh ở −3 °C (áp suất trong bóng coi như bằng áp suất khí quyển không đổi). Thể tích bóng sau khi nguội hẳn là:",
    "options": [
      "2,2 lít",
      "1,62 lít",
      "1,8 lít",
      "2,0 lít"
    ],
    "correctIndex": 2,
    "hint": "Đẳng áp: V₂ = V₁T₂/T₁ với T₁ = 300 K, T₂ = 270 K.",
    "explanation": "Bước 1: T₁ = 27 + 273 = 300 K; T₂ = −3 + 273 = 270 K.\nBước 2: V₂ = 2,0 × 270/300 = 1,8 lít (xẹp đi 10%).\nPhương án 2,2 lít sai chiều (nhầm khí giãn khi lạnh). Phương án 2,0 lít bỏ qua ảnh hưởng nhiệt độ. Phương án 1,62 lít do áp dụng hệ số 0,9 hai lần. Hiện tượng bóng xẹp đi khi mang từ phòng ấm ra ngoài trời lạnh chính là hiệu ứng này."
  },
  {
    "id": "P12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ để thể tích khí tăng gấp đôi",
    "category": "application",
    "difficulty": "medium",
    "question": "Khí được nung đẳng áp từ 27 °C sao cho thể tích tăng gấp đôi. Nhiệt độ cuối của khí là:",
    "options": [
      "327 °C",
      "300 °C",
      "600 °C",
      "54 °C"
    ],
    "correctIndex": 0,
    "hint": "V₂ = 2V₁ nên T₂ = 2T₁ (T tính bằng K).",
    "explanation": "Bước 1: T₁ = 300 K.\nBước 2: V₂/V₁ = T₂/T₁ = 2 ⇒ T₂ = 600 K.\nBước 3: t₂ = 600 − 273 = 327 °C.\nPhương án 54 °C do nhân đôi nhiệt độ Celsius (27 × 2). Phương án 600 °C do quên đổi từ Kelvin sang Celsius. Phương án 300 °C là nhiệt độ ban đầu theo Kelvin, không phải nhiệt độ cuối."
  },
  {
    "id": "P12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Công khí sinh ra trong quá trình đẳng áp",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mol khí lí tưởng giãn nở đẳng áp, nhiệt độ tăng thêm 50 K. Công khí sinh ra A' = pΔV bằng bao nhiêu? (R = 8,31 J/mol·K)",
    "options": [
      "Khoảng 416 J",
      "Khoảng 1039 J",
      "Khoảng 623 J",
      "Khoảng 208 J"
    ],
    "correctIndex": 0,
    "hint": "Từ pV = nRT với p không đổi: pΔV = nRΔT.",
    "explanation": "Bước 1: Trong quá trình đẳng áp p·V₁ = nRT₁ và p·V₂ = nRT₂ nên pΔV = nRΔT.\nBước 2: A' = 1 × 8,31 × 50 = 415,5 J ≈ 416 J.\nPhương án 623 J là (3/2)nRΔT, tức độ biến thiên nội năng của khí đơn nguyên tử, không phải công. Phương án 1039 J là (5/2)nRΔT, tức nhiệt lượng Q = ΔU + A' của khí đơn nguyên tử. Phương án 208 J do nhầm hệ số ½. Công đẳng áp chỉ cần ΔT, không cần biết p hay V riêng lẻ."
  },
  {
    "id": "P12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt kế khí đẳng áp với giọt thuỷ ngân",
    "category": "application",
    "difficulty": "hard",
    "question": "Ống thuỷ tinh nằm ngang, đầu kín, chứa cột khí dài 20 cm ở 0 °C (273 K), ngăn cách với bên ngoài bằng một giọt thuỷ ngân (áp suất khí không đổi bằng áp suất khí quyển). Nhúng ống vào nước sôi 100 °C (373 K). Giọt thuỷ ngân bị đẩy ra xa thêm khoảng:",
    "options": [
      "27,3 cm",
      "5,4 cm",
      "7,3 cm",
      "100 cm"
    ],
    "correctIndex": 2,
    "hint": "Đẳng áp: l₂ = l₁T₂/T₁; độ dịch chuyển của giọt thuỷ ngân là l₂ − l₁.",
    "explanation": "Bước 1: l₂ = 20 × 373/273 ≈ 27,33 cm.\nBước 2: Độ dịch chuyển = l₂ − l₁ = 27,33 − 20 ≈ 7,3 cm.\nPhương án 27,3 cm là chiều dài cột khí sau cùng, chưa trừ chiều dài ban đầu. Phương án 5,4 cm do chia cho 373 (20 × 100/373). Phương án 100 cm do lấy nhầm độ chênh nhiệt độ làm chiều dài. Mỗi độ tăng 1 K làm cột khí dài thêm 20/273 ≈ 0,073 cm."
  },
  {
    "id": "P12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tăng thể tích khi đun 2 mol khí đẳng áp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đun nóng đẳng áp 2 mol khí lí tưởng ở áp suất 1,0×10⁵ Pa từ 300 K lên 360 K. Độ tăng thể tích của khí xấp xỉ là:",
    "options": [
      "0,997 lít",
      "99,7 lít",
      "4,99 lít",
      "9,97 lít"
    ],
    "correctIndex": 3,
    "hint": "ΔV = nRΔT/p; đổi kết quả từ m³ sang lít (1 m³ = 1000 lít).",
    "explanation": "Bước 1: ΔT = 360 − 300 = 60 K.\nBước 2: ΔV = nRΔT/p = 2 × 8,31 × 60/(1,0×10⁵) = 997,2/10⁵ ≈ 9,97×10⁻³ m³ = 9,97 lít.\nPhương án 4,99 lít do quên nhân n = 2 mol. Phương án 99,7 lít và 0,997 lít do đổi sai bậc 10 giữa m³ và lít. Kiểm tra bằng cách khác: V₁ = nRT₁/p = 49,9 lít; V₂ = V₁ × 360/300 = 59,9 lít; ΔV = 9,97 lít."
  },
  {
    "id": "P12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng của không khí nóng",
    "category": "application",
    "difficulty": "hard",
    "question": "Không khí ở 27 °C có khối lượng riêng 1,18 kg/m³ (ở áp suất khí quyển). Đốt nóng không khí trong khí cầu đến 127 °C ở cùng áp suất. Khối lượng riêng của khối khí nóng xấp xỉ là:",
    "options": [
      "1,57 kg/m³",
      "1,18 kg/m³",
      "0,25 kg/m³",
      "0,885 kg/m³"
    ],
    "correctIndex": 3,
    "hint": "Đẳng áp nên V ∝ T; khối lượng không đổi nên ρ ∝ 1/T.",
    "explanation": "Bước 1: ρ = m/V và V ∝ T nên ρ₂/ρ₁ = T₁/T₂ = 300/400 = 0,75.\nBước 2: ρ₂ = 1,18 × 0,75 ≈ 0,885 kg/m³.\nPhương án 1,57 kg/m³ do đảo tỉ số (1,18 × 4/3). Phương án 0,25 kg/m³ do dùng độ Celsius (1,18 × 27/127). Phương án 1,18 kg/m³ bỏ qua sự dãn nở. Khí nóng nhẹ hơn khí lạnh xung quanh nên khí cầu nổi lên nhờ lực đẩy Archimedes."
  },
  {
    "id": "P12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình trạng thái khí lí tưởng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với một lượng khí xác định, biểu thức nào sau đây luôn đúng cho mọi biến đổi trạng thái của khí lí tưởng?",
    "options": [
      "p₁/T₁ = p₂/T₂",
      "p₁V₁ = p₂V₂",
      "p₁V₁/T₁ = p₂V₂/T₂",
      "V₁/T₁ = V₂/T₂"
    ],
    "correctIndex": 2,
    "hint": "Tìm hệ thức không cần giữ cố định đại lượng nào.",
    "explanation": "Hệ thức pV/T = hằng số (hay p₁V₁/T₁ = p₂V₂/T₂) áp dụng cho mọi quá trình của một lượng khí xác định. Ba hệ thức còn lại là các trường hợp riêng: p₁V₁ = p₂V₂ khi T không đổi (đẳng nhiệt), p₁/T₁ = p₂/T₂ khi V không đổi (đẳng tích), V₁/T₁ = V₂/T₂ khi p không đổi (đẳng áp). Cả ba có thể suy ra từ hệ thức tổng quát bằng cách đặt T, V hoặc p bằng nhau."
  },
  {
    "id": "P12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Áp dụng pV/T = const khi cả ba đại lượng đổi",
    "category": "application",
    "difficulty": "easy",
    "question": "Một lượng khí có p₁ = 1 atm, V₁ = 6 lít, T₁ = 300 K. Sau biến đổi p₂ = 3 atm, T₂ = 450 K. Thể tích V₂ là:",
    "options": [
      "1,33 lít",
      "6 lít",
      "3 lít",
      "27 lít"
    ],
    "correctIndex": 2,
    "hint": "V₂ = p₁V₁T₂/(p₂T₁).",
    "explanation": "Bước 1: V₂ = p₁V₁T₂/(p₂T₁) = 1 × 6 × 450/(3 × 300) = 2700/900 = 3 lít.\nPhương án 27 lít do đảo tỉ số áp suất (nhân với 3 thay vì chia). Phương án 1,33 lít do đảo tỉ số nhiệt độ. Phương án 6 lít là thể tích ban đầu (nghĩ rằng hai thay đổi bù trừ nhau). Áp suất tăng 3 lần làm V giảm 3 lần, nhiệt độ tăng 1,5 lần làm V tăng 1,5 lần nên V giảm 2 lần."
  },
  {
    "id": "P12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy thể tích khí về điều kiện tiêu chuẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Một lượng khí chiếm 10 lít ở 27 °C và 1 atm. Thể tích của lượng khí này ở 0 °C và 1 atm (điều kiện tiêu chuẩn) là:",
    "options": [
      "10,0 lít",
      "0,91 lít",
      "9,1 lít",
      "11,0 lít"
    ],
    "correctIndex": 2,
    "hint": "Áp suất bằng nhau nên V₀/T₀ = V/T; đổi nhiệt độ sang Kelvin.",
    "explanation": "Bước 1: T = 300 K; T₀ = 273 K; p không đổi.\nBước 2: V₀ = V·T₀/T = 10 × 273/300 = 9,1 lít.\nPhương án 11,0 lít do đảo tỉ số (10 × 300/273). Phương án 10,0 lít bỏ qua sự thay đổi nhiệt độ. Phương án 0,91 lít do sai bậc 10. Khi nhiệt độ giảm thì thể tích giảm."
  },
  {
    "id": "P12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ sau khi nén khí mạnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Khí trong xilanh có V₁ = 2 lít, p₁ = 1 atm, t₁ = 27 °C. Nén khí đến V₂ = 0,5 lít thì áp suất là p₂ = 5 atm. Nhiệt độ khí lúc này là:",
    "options": [
      "−33 °C",
      "375 °C",
      "27 °C",
      "102 °C"
    ],
    "correctIndex": 3,
    "hint": "T₂ = T₁ × (p₂V₂)/(p₁V₁), rồi đổi về độ Celsius.",
    "explanation": "Bước 1: p₂V₂/(p₁V₁) = 5 × 0,5/(1 × 2) = 1,25.\nBước 2: T₂ = 300 × 1,25 = 375 K.\nBước 3: t₂ = 375 − 273 = 102 °C.\nPhương án 375 °C do quên đổi Kelvin sang Celsius. Phương án −33 °C do dùng tỉ số đảo (300 × 0,8 = 240 K). Phương án 27 °C là coi quá trình đẳng nhiệt, nhưng p và V đổi không theo pV = const (pV tăng từ 2 lên 2,5)."
  },
  {
    "id": "P12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bóng thám không lên cao",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bóng thám không ở mặt đất có V₁ = 2 m³, p₁ = 1 atm, T₁ = 300 K. Ở độ cao lớn, p₂ = 0,25 atm và T₂ = 240 K. Thể tích bóng ở độ cao đó là:",
    "options": [
      "8,0 m³",
      "10,0 m³",
      "0,4 m³",
      "6,4 m³"
    ],
    "correctIndex": 3,
    "hint": "V₂ = V₁ × (p₁/p₂) × (T₂/T₁).",
    "explanation": "Bước 1: p₁/p₂ = 1/0,25 = 4; T₂/T₁ = 240/300 = 0,8.\nBước 2: V₂ = 2 × 4 × 0,8 = 6,4 m³.\nPhương án 8,0 m³ bỏ qua ảnh hưởng của nhiệt độ giảm (chỉ do giảm áp suất). Phương án 10,0 m³ do đảo tỉ số nhiệt độ (2 × 4 × 1,25). Phương án 0,4 m³ do chia cho tỉ số áp suất thay vì nhân (2 × 0,25 × 0,8). Áp suất giảm làm bóng nở ra, nhiệt độ giảm làm bóng co lại bớt."
  },
  {
    "id": "P12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Chu trình 1-2-3 và nhiệt độ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một lượng khí biến đổi: trạng thái 1 (1 atm; 2 lít) → trạng thái 2 (2 atm; 2 lít) → trạng thái 3 (2 atm; 4 lít). Tỉ số nhiệt độ T₃/T₁ là:",
    "options": [
      "6",
      "4",
      "8",
      "2"
    ],
    "correctIndex": 1,
    "hint": "T tỉ lệ với tích pV (vì pV/T không đổi).",
    "explanation": "Vì pV/T = hằng số nên T ∝ pV. Tại trạng thái 1: pV = 1 × 2 = 2; tại trạng thái 3: pV = 2 × 4 = 8. Vậy T₃/T₁ = 8/2 = 4. (Quá trình 1→2 đẳng tích làm T tăng 2 lần; quá trình 2→3 đẳng áp làm T tăng thêm 2 lần; tích: 2 × 2 = 4.) Phương án 2 chỉ tính một quá trình, phương án 8 lấy nhầm tích pV của trạng thái 3, phương án 6 do cộng 2 + 4."
  },
  {
    "id": "P12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Lượng khí rò rỉ khỏi bình",
    "category": "application",
    "difficulty": "medium",
    "question": "Bình 20 lít chứa khí ở nhiệt độ 300 K. Áp suất ban đầu 2,0×10⁵ Pa. Sau thời gian rò rỉ, áp suất còn 1,5×10⁵ Pa (nhiệt độ không đổi). Số mol khí đã thoát ra là bao nhiêu? (R = 8,31 J/mol·K)",
    "options": [
      "Khoảng 0,40 mol",
      "Khoảng 1,20 mol",
      "Khoảng 0,040 mol",
      "Khoảng 1,60 mol"
    ],
    "correctIndex": 0,
    "hint": "Δn = Δp·V/(RT); đổi V = 20 lít = 0,02 m³.",
    "explanation": "Bước 1: Δp = 2,0×10⁵ − 1,5×10⁵ = 0,5×10⁵ Pa.\nBước 2: Δn = ΔpV/(RT) = 0,5×10⁵ × 0,02/(8,31 × 300) = 1000/2493 ≈ 0,40 mol.\nPhương án 1,20 mol là số mol còn lại (1,5×10⁵ × 0,02/2493). Phương án 1,60 mol là số mol ban đầu. Phương án 0,040 mol do đổi sai thể tích. Kiểm tra: 1,60 − 1,20 = 0,40 mol."
  },
  {
    "id": "P12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai bình khí khác nhiệt độ nối thông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bình 1: V₁ = 3 lít, p₁ = 2 atm, T₁ = 300 K. Bình 2: V₂ = 2 lít, p₂ = 1,6 atm, T₂ = 400 K (cùng loại khí). Nối thông hai bình rồi đưa cả hệ về nhiệt độ 300 K. Áp suất chung là:",
    "options": [
      "2,05 atm",
      "1,68 atm",
      "1,80 atm",
      "1,84 atm"
    ],
    "correctIndex": 1,
    "hint": "Tổng số mol không đổi: n = pV/(RT); tính nR (theo atm·lít/K) của từng bình rồi cộng.",
    "explanation": "Bước 1: n₁R = p₁V₁/T₁ = 2 × 3/300 = 0,020; n₂R = p₂V₂/T₂ = 1,6 × 2/400 = 0,008 (atm·lít/K).\nBước 2: Tổng nR = 0,028. Ở T = 300 K, V = 5 lít: p = (nR)T/V = 0,028 × 300/5 = 1,68 atm.\nPhương án 1,84 atm do cộng pV mà bỏ qua việc khí bình 2 đang ở 400 K ((6 + 3,2)/5). Phương án 1,80 atm do lấy trung bình cộng áp suất (2 + 1,6)/2. Phương án 2,05 atm do đảo tỉ số nhiệt độ của bình 2."
  },
  {
    "id": "P12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quá trình p = aV",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lượng khí lí tưởng biến đổi theo quy luật p = aV (a là hằng số dương), tức đồ thị trên (V, p) là đường thẳng qua gốc. Khi thể tích tăng gấp 3 lần thì nhiệt độ tuyệt đối của khí tăng:",
    "options": [
      "27 lần",
      "3 lần",
      "6 lần",
      "9 lần"
    ],
    "correctIndex": 3,
    "hint": "T ∝ pV; thay p = aV để biểu diễn T theo V.",
    "explanation": "Từ pV/T = hằng số suy ra T ∝ pV. Với p = aV thì pV = aV², nên T ∝ V². Khi V tăng 3 lần thì T tăng 3² = 9 lần. Phương án 3 lần là kết quả của quá trình đẳng áp (T ∝ V). Phương án 6 lần do cộng 3 + 3. Phương án 27 lần do lập phương. Cũng suy ra áp suất tăng 3 lần: p·V tăng 3 × 3 = 9 lần."
  },
  {
    "id": "P12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bình kín vừa nóng lên vừa thoát khí",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bình kín có V không đổi chứa khí ở áp suất 3 atm, 27 °C. Nung nóng bình đến 127 °C, đồng thời mở van cho 20% số mol khí ban đầu thoát ra. Áp suất khí lúc này là:",
    "options": [
      "2,4 atm",
      "4,0 atm",
      "3,2 atm",
      "1,8 atm"
    ],
    "correctIndex": 2,
    "hint": "V không đổi: p ∝ nT, nên p₂/p₁ = (n₂/n₁)(T₂/T₁).",
    "explanation": "Bước 1: n₂/n₁ = 0,8; T₂/T₁ = 400/300 = 4/3.\nBước 2: p₂ = 3 × 0,8 × 4/3 = 3,2 atm.\nPhương án 4,0 atm bỏ qua phần khí thoát ra (3 × 4/3). Phương án 2,4 atm bỏ qua ảnh hưởng của nhiệt độ (3 × 0,8). Phương án 1,8 atm do đảo tỉ số nhiệt độ (3 × 0,8 × 300/400). Khi cả số mol và nhiệt độ cùng đổi phải dùng phương trình pV = nRT."
  },
  {
    "id": "P12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: nhận dạng quá trình trên đồ thị p-V",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trên đồ thị (V, p), quá trình khí biến đổi là một đoạn thẳng song song với trục V (p không đổi). Đó là quá trình:",
    "options": [
      "Đẳng nhiệt",
      "Đẳng áp",
      "Đẳng tích",
      "Đoạn nhiệt"
    ],
    "correctIndex": 1,
    "hint": "Đường song song với trục V nghĩa là p có giá trị không đổi.",
    "explanation": "Đoạn thẳng song song với trục V có tung độ p không đổi nên là quá trình đẳng áp (V thay đổi, p không đổi). Quá trình đẳng nhiệt là nhánh hypebol; đẳng tích là đoạn thẳng song song với trục p (V không đổi). Quá trình đoạn nhiệt là đường cong dốc hơn đường đẳng nhiệt. Khi quá trình đẳng áp theo chiều V tăng, khí sinh công A' = pΔV bằng diện tích hình chữ nhật dưới đoạn thẳng."
  },
  {
    "id": "P12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: số phân tử trong lượng chất",
    "category": "exam",
    "difficulty": "easy",
    "question": "Số phân tử khí có trong 0,5 mol khí lí tưởng là bao nhiêu? Cho N_A = 6,02×10²³ mol⁻¹.",
    "options": [
      "3,01×10²³",
      "6,02×10²³",
      "1,5×10²²",
      "1,20×10²⁴"
    ],
    "correctIndex": 0,
    "hint": "Số phân tử N = n × N_A (N_A là số Avogadro).",
    "explanation": "N = n·N_A = 0,5 × 6,02×10²³ = 3,01×10²³ phân tử.\nPhương án 1,20×10²⁴ do chia cho 0,5 (nhân 2). Phương án 6,02×10²³ là số phân tử trong 1 mol. Phương án 1,5×10²² không có cơ sở tính toán. Số Avogadro cho biết số phân tử trong 1 mol bất kì chất nào, nên số phân tử tỉ lệ thuận với số mol."
  },
  {
    "id": "P12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: nén đẳng nhiệt",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một lượng khí ở thể tích 4 lít, áp suất 2 atm. Nén đẳng nhiệt đến thể tích 1 lít, áp suất khí là:",
    "options": [
      "0,5 atm",
      "6 atm",
      "8 atm",
      "2 atm"
    ],
    "correctIndex": 2,
    "hint": "Định luật Boyle - Mariotte: p₁V₁ = p₂V₂.",
    "explanation": "p₂ = p₁V₁/V₂ = 2 × 4/1 = 8 atm.\nPhương án 0,5 atm do đảo tỉ số thể tích. Phương án 2 atm bỏ qua thay đổi. Phương án 6 atm do lấy hiệu (4 − 1) cộng với 2 hoặc nhầm công thức. Thể tích giảm 4 lần nên áp suất tăng 4 lần (2 → 8 atm). Kiểm tra: p₁V₁ = 2 × 4 = 8 atm·lít và p₂V₂ = 8 × 1 = 8 atm·lít, hai vế bằng nhau nên quá trình đẳng nhiệt được thoả mãn."
  },
  {
    "id": "P12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: đẳng tích",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khí trong bình kín ở 27 °C có áp suất 1,5 atm. Nung bình đến 87 °C. Áp suất khí lúc đó là:",
    "options": [
      "1,8 atm",
      "1,25 atm",
      "1,5 atm",
      "4,8 atm"
    ],
    "correctIndex": 0,
    "hint": "Đẳng tích: p₁/T₁ = p₂/T₂ với T = t + 273.",
    "explanation": "Bước 1: T₁ = 300 K; T₂ = 360 K.\nBước 2: p₂ = 1,5 × 360/300 = 1,8 atm.\nPhương án 4,8 atm do dùng độ Celsius (1,5 × 87/27 ≈ 4,8). Phương án 1,25 atm do đảo tỉ số (1,5 × 300/360). Phương án 1,5 atm bỏ qua ảnh hưởng của nhiệt độ. Đối chiếu: tăng 20% nhiệt độ tuyệt đối thì áp suất tăng 20%."
  },
  {
    "id": "P12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: định luật I trong quá trình đẳng áp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khí nhận nhiệt lượng 900 J trong quá trình đẳng áp và sinh công 360 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "1260 J",
      "360 J",
      "540 J",
      "900 J"
    ],
    "correctIndex": 2,
    "hint": "ΔU = Q + A với A = −360 J (khí sinh công).",
    "explanation": "Bước 1: Q = +900 J; A = −360 J (khí sinh công).\nBước 2: ΔU = Q + A = 900 − 360 = 540 J.\nPhương án 1260 J do cộng công sinh ra. Phương án 360 J nhầm ΔU với công. Phương án 900 J bỏ qua công khí sinh ra (đúng với đẳng tích). Nội năng tăng 540 J nên nhiệt độ khí tăng."
  },
  {
    "id": "P12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: thể tích khi p, T cùng thay đổi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khí có p₁ = 2 atm, V₁ = 5 lít, T₁ = 300 K. Sau biến đổi p₂ = 4 atm, T₂ = 900 K. Thể tích V₂ là:",
    "options": [
      "2,5 lít",
      "30 lít",
      "0,83 lít",
      "7,5 lít"
    ],
    "correctIndex": 3,
    "hint": "V₂ = V₁ × (p₁/p₂) × (T₂/T₁).",
    "explanation": "Bước 1: p₁/p₂ = 2/4 = 0,5; T₂/T₁ = 900/300 = 3.\nBước 2: V₂ = 5 × 0,5 × 3 = 7,5 lít.\nPhương án 0,83 lít do đảo tỉ số nhiệt độ (5 × 0,5/3). Phương án 30 lít do nhân cả hai tỉ số đảo (5 × 2 × 3). Phương án 2,5 lít do bỏ qua ảnh hưởng của nhiệt độ (5 × 0,5). Áp suất tăng 2 lần làm V giảm 2 lần, nhiệt độ tăng 3 lần làm V tăng 3 lần."
  },
  {
    "id": "P12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: động cơ nhiệt và định luật I",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một động cơ nhiệt có hiệu suất 30%, sinh công 600 J mỗi chu trình. Nhiệt lượng động cơ toả cho nguồn lạnh mỗi chu trình là:",
    "options": [
      "2000 J",
      "1400 J",
      "420 J",
      "600 J"
    ],
    "correctIndex": 1,
    "hint": "Q₁ = A/η; Q₂ = Q₁ − A.",
    "explanation": "Bước 1: Q₁ = A/η = 600/0,3 = 2000 J (nhiệt nhận từ nguồn nóng).\nBước 2: Q₂ = Q₁ − A = 2000 − 600 = 1400 J.\nPhương án 2000 J là nhiệt nhận vào Q₁. Phương án 600 J là công. Phương án 420 J do lấy nhầm 70% của công (0,7 × 600) thay vì 70% của nhiệt nhận Q₁. Nhiệt toả ra thường lớn hơn công có ích, đây là hệ quả của định luật II."
  },
  {
    "id": "P12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: áp suất khí oxygen trong bình",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bình 10 lít chứa 8 g khí oxygen O₂ (M = 32 g/mol) ở 27 °C. Áp suất khí trong bình xấp xỉ là: (R = 8,31 J/mol·K)",
    "options": [
      "6,23×10⁷ Pa",
      "6,23×10⁴ Pa",
      "6,23×10³ Pa",
      "2,49×10⁵ Pa"
    ],
    "correctIndex": 1,
    "hint": "n = m/M, rồi p = nRT/V với V = 0,01 m³.",
    "explanation": "Bước 1: n = 8/32 = 0,25 mol; T = 300 K; V = 0,01 m³.\nBước 2: p = nRT/V = 0,25 × 8,31 × 300/0,01 = 623,25/0,01 ≈ 6,23×10⁴ Pa.\nPhương án 2,49×10⁵ Pa do lấy n = 1 mol (quên chia khối lượng cho M). Phương án 6,23×10³ Pa do đổi sai 10 lít = 0,1 m³. Phương án 6,23×10⁷ Pa do đổi sai 10 lít = 10⁻⁵ m³. Nhớ đổi lít sang m³ và gam sang mol."
  },
  {
    "id": "P12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: nhiệt lượng đẳng áp của khí đơn nguyên tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hai mol khí đơn nguyên tử được đun nóng đẳng áp từ 300 K lên 450 K. Nhiệt lượng khí nhận được xấp xỉ là: (R = 8,31 J/mol·K; ΔU = (3/2)nRΔT)",
    "options": [
      "6,23×10³ J",
      "2,49×10³ J",
      "1,25×10³ J",
      "3,74×10³ J"
    ],
    "correctIndex": 0,
    "hint": "Q = ΔU + A' với A' = nRΔT.",
    "explanation": "Bước 1: nRΔT = 2 × 8,31 × 150 = 2493 J.\nBước 2: ΔU = 1,5 × 2493 ≈ 3739 J; A' = 2493 J.\nBước 3: Q = ΔU + A' = 3739 + 2493 ≈ 6232 J ≈ 6,23×10³ J.\nPhương án 3,74×10³ J chỉ là ΔU. Phương án 2,49×10³ J chỉ là công A'. Phương án 1,25×10³ J do lấy một nửa công. Với khí đơn nguyên tử, Q = (5/2)nRΔT."
  },
  {
    "id": "P12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: nén đẳng nhiệt rồi nung đẳng tích",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khí có p₁ = 1 atm, V₁ = 6 lít, T₁ = 300 K. Nén đẳng nhiệt đến V₂ = 2 lít, sau đó nung đẳng tích đến 227 °C. Áp suất cuối cùng là:",
    "options": [
      "5 atm",
      "3 atm",
      "1,67 atm",
      "25 atm"
    ],
    "correctIndex": 0,
    "hint": "Giai đoạn 1: p₁V₁ = p₂V₂. Giai đoạn 2: p₂/T₂ = p₃/T₃ với T₃ = 500 K.",
    "explanation": "Bước 1: Đẳng nhiệt: p₂ = p₁V₁/V₂ = 1 × 6/2 = 3 atm.\nBước 2: Đẳng tích: T₃ = 227 + 273 = 500 K; p₃ = p₂ × T₃/T₂ = 3 × 500/300 = 5 atm.\nPhương án 3 atm bỏ qua giai đoạn nung đẳng tích. Phương án 1,67 atm bỏ qua giai đoạn nén (1 × 500/300). Phương án 25 atm do dùng độ Celsius (3 × 227/27 ≈ 25). Kiểm tra bằng pV/T: 1×6/300 = 5×2/500 = 0,02 ✓."
  },
  {
    "id": "P12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm độ ẩm tuyệt đối",
    "category": "theory",
    "difficulty": "easy",
    "question": "Độ ẩm tuyệt đối của không khí là đại lượng được đo bằng:",
    "options": [
      "Tỉ số giữa khối lượng hơi nước và khối lượng không khí khô",
      "Nhiệt độ mà tại đó hơi nước bắt đầu sôi",
      "Khối lượng hơi nước chứa trong 1 m³ không khí (đơn vị g/m³)",
      "Phần trăm khối lượng nước trong khí quyển"
    ],
    "correctIndex": 2,
    "hint": "Độ ẩm tuyệt đối a cho biết lượng hơi nước có trong một đơn vị thể tích không khí.",
    "explanation": "Độ ẩm tuyệt đối a là khối lượng hơi nước (tính bằng gam) có trong 1 m³ không khí, đơn vị g/m³. Độ ẩm cực đại A là độ ẩm tuyệt đối của không khí khi hơi nước đã bão hoà ở nhiệt độ đó. Độ ẩm tương đối f = a/A × 100% mới là đại lượng phần trăm. Phương án 'nhiệt độ hơi nước bắt đầu sôi' là nhầm lẫn với điểm sôi. Điểm sương mới là nhiệt độ tại đó hơi nước trong không khí đạt bão hoà."
  },
  {
    "id": "P12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tính độ ẩm tương đối",
    "category": "application",
    "difficulty": "easy",
    "question": "Ở 20 °C độ ẩm cực đại của không khí là 17,3 g/m³. Không khí ở nhiệt độ này có độ ẩm tuyệt đối 8,65 g/m³. Độ ẩm tương đối của không khí là:",
    "options": [
      "200%",
      "8,65%",
      "86,5%",
      "50%"
    ],
    "correctIndex": 3,
    "hint": "f = a/A × 100%.",
    "explanation": "Bước 1: f = a/A × 100%.\nBước 2: f = 8,65/17,3 × 100% = 50%.\nPhương án 200% do chia ngược (A/a), độ ẩm tương đối không thể vượt quá 100% với hơi chưa quá bão hoà. Phương án 8,65% do lấy trực tiếp giá trị a làm phần trăm. Phương án 86,5% do sai bậc 10. Độ ẩm tương đối 50% nghĩa là không khí chỉ chứa một nửa lượng hơi nước tối đa có thể."
  },
  {
    "id": "P12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm sương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm sương của không khí là nhiệt độ mà tại đó:",
    "options": [
      "Độ ẩm tương đối bằng 0%",
      "Hơi nước trong không khí trở nên bão hoà và bắt đầu ngưng tụ thành sương",
      "Nước sôi ở áp suất khí quyển chuẩn",
      "Nước đóng băng hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Làm lạnh không khí chứa hơi nước từ từ thì đến một nhiệt độ hơi nước đạt a = A.",
    "explanation": "Làm lạnh không khí ẩm (giữ nguyên lượng hơi nước) thì độ ẩm cực đại A giảm dần. Đến nhiệt độ mà A bằng đúng độ ẩm tuyệt đối a hiện có (f = 100%) thì hơi nước bão hoà; làm lạnh thêm nữa, hơi nước ngưng tụ thành sương (giọt nước). Nhiệt độ đó là điểm sương. Điểm đóng băng của nước là 0 °C, điểm sôi 100 °C ở 1 atm; độ ẩm tương đối bằng 0% nghĩa là không có hơi nước, không liên quan đến điểm sương."
  },
  {
    "id": "P12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Độ ẩm tuyệt đối từ độ ẩm tương đối",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở 30 °C, độ ẩm cực đại là 30,3 g/m³. Độ ẩm tương đối của không khí là 60%. Độ ẩm tuyệt đối của không khí là:",
    "options": [
      "30,3 g/m³",
      "Khoảng 18,2 g/m³",
      "Khoảng 50,5 g/m³",
      "Khoảng 12,1 g/m³"
    ],
    "correctIndex": 1,
    "hint": "Từ f = a/A suy ra a = f·A, với f = 0,6.",
    "explanation": "Bước 1: a = f × A = 0,60 × 30,3 = 18,18 g/m³ ≈ 18,2 g/m³.\nPhương án 50,5 g/m³ do chia (30,3/0,6) thay vì nhân. Phương án 12,1 g/m³ do lấy 40% (1 − f) thay vì 60%. Phương án 30,3 g/m³ là độ ẩm cực đại (ứng với f = 100%). Độ ẩm tuyệt đối luôn nhỏ hơn hoặc bằng độ ẩm cực đại ở cùng nhiệt độ."
  },
  {
    "id": "P12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định điểm sương từ bảng độ ẩm cực đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng độ ẩm cực đại A (g/m³): 10 °C: 9,4; 15 °C: 12,8; 20 °C: 17,3; 25 °C: 23,0. Không khí ở 25 °C có độ ẩm tuyệt đối 12,8 g/m³. Điểm sương của không khí này là:",
    "options": [
      "20 °C",
      "15 °C",
      "10 °C",
      "25 °C"
    ],
    "correctIndex": 1,
    "hint": "Điểm sương là nhiệt độ mà A đúng bằng độ ẩm tuyệt đối hiện có a = 12,8 g/m³.",
    "explanation": "Khi làm lạnh, lượng hơi nước trong 1 m³ không đổi (a = 12,8 g/m³) cho tới khi A giảm xuống bằng a. Tra bảng: A = 12,8 g/m³ ứng với 15 °C. Vậy điểm sương là 15 °C. Ở 25 °C độ ẩm tương đối là 12,8/23,0 ≈ 55,7%. Phương án 25 °C là nhiệt độ hiện tại (chưa bão hoà). Phương án 20 °C có A = 17,3 > 12,8 (chưa bão hoà). Phương án 10 °C có A = 9,4 < 12,8 (đã ngưng tụ trước đó)."
  },
  {
    "id": "P12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vì sao trời nồm khó khô quần áo",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vào những ngày nồm ẩm (độ ẩm tương đối khoảng 90 - 100%), quần áo phơi rất lâu khô. Giải thích nào đúng?",
    "options": [
      "Hơi nước trong không khí có khối lượng rất lớn đè lên quần áo",
      "Nhiệt độ quá thấp làm nước đóng băng trên vải",
      "Không khí gần bão hoà hơi nước nên nước từ quần áo bay hơi rất chậm",
      "Không khí khô nên hút hết nước làm vải ướt hơn"
    ],
    "correctIndex": 2,
    "hint": "Tốc độ bay hơi phụ thuộc vào chênh lệch giữa độ ẩm cực đại và độ ẩm hiện có.",
    "explanation": "Nước bay hơi từ vải khi số phân tử rời khỏi mặt thoáng nhiều hơn số phân tử trở về. Khi độ ẩm tương đối gần 100%, không khí gần bão hoà, số phân tử hơi nước trở về mặt thoáng gần bằng số phân tử bay ra nên tốc độ bay hơi thực rất nhỏ. Không phải do đóng băng (thời tiết nồm tuy lạnh nhưng nhiệt độ vẫn trên 0 °C), không phải do không khí khô, cũng không phải do khối lượng hơi nước đè lên vải."
  },
  {
    "id": "P12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng hơi nước trong phòng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phòng có thể tích 50 m³, nhiệt độ 25 °C (độ ẩm cực đại 23,0 g/m³), độ ẩm tương đối 70%. Khối lượng hơi nước trong phòng là:",
    "options": [
      "1150 g",
      "345 g",
      "16,1 g",
      "805 g"
    ],
    "correctIndex": 3,
    "hint": "a = f·A (g/m³), rồi nhân với thể tích phòng.",
    "explanation": "Bước 1: a = 0,70 × 23,0 = 16,1 g/m³.\nBước 2: m = a·V = 16,1 × 50 = 805 g ≈ 0,8 kg.\nPhương án 1150 g là lượng hơi nước khi bão hoà (23,0 × 50, f = 100%). Phương án 345 g do dùng 30% (1 − f). Phương án 16,1 g chỉ là lượng hơi nước trong 1 m³, quên nhân với thể tích. Kết quả cho thấy phòng 50 m³ chứa gần 0,8 lít nước dạng hơi."
  },
  {
    "id": "P12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Lượng nước ngưng tụ khi làm lạnh không khí",
    "category": "application",
    "difficulty": "hard",
    "question": "100 m³ không khí ở 30 °C có độ ẩm tương đối 60% (A₃₀ = 30,3 g/m³). Làm lạnh khối khí xuống 20 °C (A₂₀ = 17,3 g/m³). Khối lượng nước ngưng tụ xấp xỉ là:",
    "options": [
      "88 g",
      "1730 g",
      "1818 g",
      "0,88 g"
    ],
    "correctIndex": 0,
    "hint": "Tính a ban đầu; so với A₂₀: phần hơi nước vượt quá A₂₀ sẽ ngưng tụ (tính cho mỗi m³, sau đó nhân V).",
    "explanation": "Bước 1: a = 0,60 × 30,3 = 18,18 g/m³.\nBước 2: Ở 20 °C, không khí chỉ chứa tối đa 17,3 g/m³ nên phần vượt: 18,18 − 17,3 = 0,88 g/m³.\nBước 3: Cho 100 m³: m = 0,88 × 100 = 88 g.\nPhương án 0,88 g chỉ là lượng cho 1 m³. Phương án 1818 g là toàn bộ lượng hơi nước ban đầu (không phải phần ngưng tụ). Phương án 1730 g là lượng hơi nước còn lại sau khi ngưng tụ (17,3 × 100)."
  },
  {
    "id": "P12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Máy hút ẩm",
    "category": "application",
    "difficulty": "hard",
    "question": "Một máy hút ẩm hạ độ ẩm tương đối của phòng 40 m³ từ 80% xuống 50% ở nhiệt độ không đổi 30 °C (A = 30,3 g/m³). Khối lượng nước máy phải hút ra là:",
    "options": [
      "Khoảng 606 g",
      "Khoảng 9,1 g",
      "Khoảng 970 g",
      "Khoảng 364 g"
    ],
    "correctIndex": 3,
    "hint": "Nước cần hút = (f₁ − f₂)·A·V.",
    "explanation": "Bước 1: Độ giảm độ ẩm tương đối: 0,80 − 0,50 = 0,30.\nBước 2: Δm = 0,30 × 30,3 × 40 = 363,6 g ≈ 364 g.\nPhương án 970 g là lượng hơi nước ban đầu (0,80 × 30,3 × 40), chưa trừ lượng còn lại. Phương án 606 g là lượng còn lại ở f = 50% (0,50 × 30,3 × 40). Phương án 9,1 g là lượng cho 1 m³, quên nhân thể tích."
  },
  {
    "id": "P12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sương đọng ban đêm",
    "category": "application",
    "difficulty": "hard",
    "question": "Không khí ban ngày có độ ẩm tuyệt đối 9,4 g/m³. Ban đêm nhiệt độ hạ xuống 5 °C, khi đó độ ẩm cực đại là 6,8 g/m³ (ở 10 °C là 9,4 g/m³). Khối lượng sương đọng lại từ 5000 m³ không khí là:",
    "options": [
      "47 kg",
      "34 kg",
      "2,6 kg",
      "13 kg"
    ],
    "correctIndex": 3,
    "hint": "Phần hơi nước vượt quá A ở 5 °C sẽ ngưng tụ: Δa = a − A₅.",
    "explanation": "Bước 1: Δa = 9,4 − 6,8 = 2,6 g/m³ (ngưng tụ từ mỗi m³).\nBước 2: Với V = 5000 m³: m = 2,6 × 5000 = 13 000 g = 13 kg.\nChú ý: 9,4 g/m³ ứng với A ở 10 °C nên điểm sương là 10 °C, sương bắt đầu xuất hiện từ 10 °C. Phương án 47 kg là toàn bộ hơi nước (9,4 × 5000 g). Phương án 34 kg là lượng hơi nước còn lại (6,8 × 5000 g). Phương án 2,6 kg do tính cho 1000 m³."
  },
  {
    "id": "P12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị hệ số căng mặt ngoài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ số căng mặt ngoài σ của chất lỏng có đơn vị trong hệ SI là:",
    "options": [
      "N/m",
      "N/m²",
      "N·m",
      "J/kg"
    ],
    "correctIndex": 0,
    "hint": "Từ F = σl, σ = F/l.",
    "explanation": "Lực căng mặt ngoài tác dụng lên đoạn đường giới hạn dài l: F = σl, nên σ = F/l có đơn vị N/m. Tương đương J/m² (năng lượng trên đơn vị diện tích). Phương án N·m là đơn vị của mômen lực (hoặc công). N/m² là đơn vị của áp suất. J/kg là đơn vị của nhiệt nóng chảy riêng. Với nước ở 20 °C, σ ≈ 0,073 N/m."
  },
  {
    "id": "P12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Giọt nước hình cầu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giọt nước nhỏ tự do (không chịu trọng lực đáng kể) có dạng hình cầu là do:",
    "options": [
      "Nước có nhiệt dung riêng lớn",
      "Lực hút của Trái Đất",
      "Áp suất khí quyển ép giọt nước từ mọi phía",
      "Lực căng mặt ngoài làm diện tích mặt ngoài có xu hướng co lại đến nhỏ nhất"
    ],
    "correctIndex": 3,
    "hint": "Với thể tích cho trước, hình nào có diện tích bề mặt nhỏ nhất?",
    "explanation": "Màng bề mặt chất lỏng luôn có xu hướng co lại để diện tích nhỏ nhất (năng lượng bề mặt nhỏ nhất). Với thể tích cho trước, hình cầu có diện tích bề mặt nhỏ nhất, nên các giọt nhỏ tự do thành hình cầu (như giọt sương, giọt thuỷ ngân nhỏ). Áp suất khí quyển tác dụng đều không làm thay đổi dạng; nhiệt dung riêng không liên quan đến hình dạng. Lực hấp dẫn chỉ làm giọt lớn bị bẹt chứ không tạo thành hình cầu."
  },
  {
    "id": "P12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Lực căng mặt ngoài trên một đoạn đường giới hạn",
    "category": "application",
    "difficulty": "easy",
    "question": "Hệ số căng mặt ngoài của nước là 0,073 N/m. Lực căng mặt ngoài tác dụng lên một đoạn đường giới hạn dài 5 cm trên mặt thoáng nước là:",
    "options": [
      "3,65×10⁻³ N",
      "1,46 N",
      "3,65×10⁻² N",
      "0,365 N"
    ],
    "correctIndex": 0,
    "hint": "F = σl, đổi l = 5 cm = 0,05 m.",
    "explanation": "Bước 1: l = 5 cm = 0,05 m.\nBước 2: F = σl = 0,073 × 0,05 = 3,65×10⁻³ N.\nPhương án 3,65×10⁻² N do đổi nhầm 5 cm = 0,5 m hoặc sai bậc 10. Phương án 1,46 N do chia (σ/l = 0,073/0,05). Phương án 0,365 N do đổi nhầm 5 cm = 5 m. Phải đổi cm sang m trước khi nhân."
  },
  {
    "id": "P12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Lực căng lên màng xà phòng hai mặt",
    "category": "application",
    "difficulty": "medium",
    "question": "Khung dây có cạnh di động dài 4 cm, nhúng vào dung dịch xà phòng tạo thành màng xà phòng (hai mặt) có σ = 0,04 N/m. Lực căng màng tác dụng lên cạnh di động là:",
    "options": [
      "3,2×10⁻² N",
      "8×10⁻⁴ N",
      "3,2×10⁻³ N",
      "1,6×10⁻³ N"
    ],
    "correctIndex": 2,
    "hint": "Màng xà phòng có hai mặt nên đường giới hạn tính hai lần: F = 2σl.",
    "explanation": "Bước 1: l = 0,04 m; màng có hai mặt thoáng nên F = 2σl.\nBước 2: F = 2 × 0,04 × 0,04 = 3,2×10⁻³ N.\nPhương án 1,6×10⁻³ N do chỉ tính một mặt. Phương án 3,2×10⁻² N do đổi nhầm 4 cm = 0,4 m. Phương án 8×10⁻⁴ N do chia hai thay vì nhân hai. Đây là lí do lực căng của màng xà phòng gấp đôi lực căng của một mặt thoáng đơn."
  },
  {
    "id": "P12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phân biệt hiện tượng căng mặt ngoài",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hiện tượng nào sau đây KHÔNG phải là biểu hiện của lực căng mặt ngoài?",
    "options": [
      "Nhện nước chạy trên mặt ao",
      "Con tàu bằng thép nặng hàng nghìn tấn nổi trên mặt nước",
      "Giọt sương đọng thành hạt tròn trên lá",
      "Chiếc kim khâu đặt nhẹ nổi trên mặt nước"
    ],
    "correctIndex": 1,
    "hint": "Hãy xem hiện tượng nào do lực đẩy Archimedes chứ không phải lực tác dụng ở lớp bề mặt.",
    "explanation": "Tàu thép nổi vì tổng trọng lượng nhỏ hơn hoặc bằng lực đẩy Archimedes (thể tích nước bị choán chỗ lớn vì thân tàu rỗng), chứ không phải do lực căng mặt ngoài. Ba hiện tượng còn lại đều do màng bề mặt như màng đàn hồi: giọt sương tròn (diện tích bề mặt nhỏ nhất), kim thép (nặng hơn nước) vẫn nổi nhờ màng bề mặt bị lõm xuống, nhện nước đi trên mặt nước nhờ màng bề mặt chịu lực. Nếu thêm xà phòng giảm σ thì kim sẽ chìm."
  },
  {
    "id": "P12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Độ cao cột nước mao dẫn",
    "category": "application",
    "difficulty": "medium",
    "question": "Ống thuỷ tinh có đường kính trong 1 mm nhúng thẳng đứng vào nước (dính ướt hoàn toàn, θ = 0). Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s². Nước dâng lên trong ống một đoạn xấp xỉ:",
    "options": [
      "29,8 cm",
      "5,96 cm",
      "2,98 cm",
      "1,49 cm"
    ],
    "correctIndex": 2,
    "hint": "h = 4σ/(ρgd) với d là đường kính ống (đổi sang mét).",
    "explanation": "Bước 1: Cân bằng lực: σπd = ρg(πd²/4)h ⇒ h = 4σ/(ρgd).\nBước 2: h = 4 × 0,073/(1000 × 9,8 × 10⁻³) = 0,292/9,8 ≈ 0,0298 m = 2,98 cm.\nPhương án 1,49 cm do dùng 2σ/(ρgd) (lẫn công thức theo bán kính). Phương án 29,8 cm do đổi sai đường kính 1 mm = 0,1 mm. Phương án 5,96 cm ứng với ống có đường kính 0,5 mm. Ống càng nhỏ, nước dâng càng cao."
  },
  {
    "id": "P12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ độ cao mao dẫn theo đường kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai ống mao dẫn thuỷ tinh có đường kính 0,5 mm và 1,5 mm cùng nhúng vào nước. Tỉ số độ cao cột nước dâng h₁/h₂ trong hai ống là:",
    "options": [
      "9",
      "3",
      "1/3",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Độ cao mao dẫn tỉ lệ nghịch với đường kính ống: h ∝ 1/d.",
    "explanation": "Từ h = 4σ cosθ/(ρgd), với cùng chất lỏng và cùng vật liệu ống thì h ∝ 1/d. Do đó h₁/h₂ = d₂/d₁ = 1,5/0,5 = 3.\nPhương án 1/3 đảo tỉ số. Phương án 9 do bình phương tỉ số (h ∝ 1/d², không đúng). Kết quả 1 do cho rằng độ cao không phụ thuộc đường kính. Vì vậy cây có mạch dẫn nhỏ hút nước lên cao hơn."
  },
  {
    "id": "P12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nâng vòng kim loại khỏi mặt nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vòng kim loại mỏng có trọng lượng 9,0×10⁻³ N, đường kính ngoài 5,0 cm, đường kính trong 4,8 cm, đặt chạm mặt nước (σ = 0,073 N/m, dính ướt hoàn toàn). Lực tối thiểu cần dùng để nhấc vòng ra khỏi nước xấp xỉ là:",
    "options": [
      "9,0×10⁻³ N",
      "3,15×10⁻² N",
      "2,05×10⁻² N",
      "2,25×10⁻² N"
    ],
    "correctIndex": 1,
    "hint": "F_kéo = P + σ·π(D + d): lực căng tác dụng lên cả chu vi ngoài và chu vi trong.",
    "explanation": "Bước 1: Tổng chiều dài đường giới hạn = π(D + d) = π × (0,050 + 0,048) ≈ 0,3079 m.\nBước 2: Lực căng F = σ × 0,3079 = 0,073 × 0,3079 ≈ 2,25×10⁻² N.\nBước 3: Lực nhấc tối thiểu = P + F = 9,0×10⁻³ + 2,25×10⁻² ≈ 3,15×10⁻² N.\nPhương án 2,25×10⁻² N quên cộng trọng lượng. Phương án 9,0×10⁻³ N quên lực căng. Phương án 2,05×10⁻² N do chỉ tính chu vi ngoài (σπD ≈ 1,15×10⁻² N)."
  },
  {
    "id": "P12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt thuỷ ngân hạ xuống trong ống mao dẫn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ống thuỷ tinh đường kính 2 mm nhúng thẳng đứng vào thuỷ ngân (σ = 0,47 N/m, ρ = 13 600 kg/m³, góc tiếp xúc 140°, cos140° ≈ −0,766, g = 9,8 m/s²). Mức thuỷ ngân trong ống so với mặt thoáng bên ngoài:",
    "options": [
      "Dâng lên khoảng 5,4 mm",
      "Hạ xuống khoảng 7,1 mm",
      "Hạ xuống khoảng 5,4 mm",
      "Hạ xuống khoảng 10,8 mm"
    ],
    "correctIndex": 2,
    "hint": "h = 4σcosθ/(ρgd); cosθ < 0 cho h < 0 nghĩa là mức chất lỏng hạ xuống.",
    "explanation": "Bước 1: h = 4σcosθ/(ρgd) = 4 × 0,47 × (−0,766)/(13 600 × 9,8 × 0,002).\nBước 2: Tử số = −1,440; mẫu số = 266,56 ⇒ h ≈ −5,4×10⁻³ m.\nDấu âm nghĩa là mức thuỷ ngân trong ống thấp hơn mặt ngoài 5,4 mm (thuỷ ngân không dính ướt thuỷ tinh).\nPhương án 'dâng lên' bỏ dấu của cosθ. Phương án 7,1 mm do bỏ qua cosθ (coi θ = 0). Phương án 10,8 mm ứng với ống đường kính 1 mm."
  },
  {
    "id": "P12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Giọt nước nhỏ rơi khỏi đầu ống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giọt nước nhỏ ra từ đầu một ống nhỏ giọt có đường kính miệng ống 2 mm. Giọt rơi khi trọng lượng của nó bằng lực căng mặt ngoài tác dụng lên chu vi miệng ống (σ = 0,073 N/m, g = 9,8 m/s²). Khối lượng giọt nước xấp xỉ là:",
    "options": [
      "4,7×10⁻⁵ kg",
      "9,4×10⁻⁵ kg",
      "2,3×10⁻⁵ kg",
      "4,7×10⁻² kg"
    ],
    "correctIndex": 0,
    "hint": "mg = σ·πd với d = 2 mm = 2×10⁻³ m.",
    "explanation": "Bước 1: Lực căng cực đại F = σ·πd = 0,073 × 3,1416 × 2×10⁻³ ≈ 4,59×10⁻⁴ N.\nBước 2: mg = F ⇒ m = 4,59×10⁻⁴/9,8 ≈ 4,7×10⁻⁵ kg (khoảng 47 mg).\nPhương án 9,4×10⁻⁵ kg do lấy 2 mm làm bán kính (d = 4 mm). Phương án 2,3×10⁻⁵ kg do lấy nửa chu vi. Phương án 4,7×10⁻² kg do sai bậc 10³. Phép đo khối lượng giọt này dùng để xác định σ của chất lỏng trong thực hành."
  },
  {
    "id": "P12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Điều kiện dính ướt theo góc tiếp xúc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chất lỏng được coi là dính ướt bề mặt chất rắn khi góc tiếp xúc θ thoả mãn:",
    "options": [
      "θ > 90°",
      "θ = 180°",
      "θ = 90° chính xác",
      "θ < 90°"
    ],
    "correctIndex": 3,
    "hint": "Dính ướt thì mặt chất lỏng gần thành bình có dạng khum lõm và loang rộng trên bề mặt.",
    "explanation": "Góc tiếp xúc θ là góc giữa mặt thoáng chất lỏng và bề mặt vật rắn, đo trong lòng chất lỏng. Nếu θ < 90° chất lỏng dính ướt (nước trên kính sạch có θ gần 0°); nếu θ > 90° chất lỏng không dính ướt (thuỷ ngân trên thuỷ tinh có θ ≈ 140°); θ = 180° là không dính ướt hoàn toàn (lí tưởng). θ càng nhỏ thì dính ướt càng tốt, nước càng loang rộng."
  },
  {
    "id": "P12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Thuỷ ngân và thuỷ tinh",
    "category": "application",
    "difficulty": "easy",
    "question": "Thuỷ ngân đựng trong ống thuỷ tinh nhỏ có mặt thoáng dạng nào và vì sao?",
    "options": [
      "Khum lõm, vì thuỷ ngân dính ướt thuỷ tinh",
      "Phẳng, vì thuỷ ngân không có lực căng mặt ngoài",
      "Khum lồi, vì thuỷ ngân không dính ướt thuỷ tinh",
      "Khum lõm, vì thuỷ ngân có khối lượng riêng lớn"
    ],
    "correctIndex": 2,
    "hint": "Lực hút giữa các nguyên tử thuỷ ngân lớn hơn lực hút giữa thuỷ ngân và thuỷ tinh.",
    "explanation": "Lực liên kết giữa các nguyên tử thuỷ ngân lớn hơn lực hút giữa thuỷ ngân và thuỷ tinh nên thuỷ ngân không dính ướt thuỷ tinh (θ ≈ 140°), mặt thoáng khum lồi và mức thuỷ ngân trong ống mao dẫn thấp hơn bên ngoài. Nước thì ngược lại: dính ướt thuỷ tinh, mặt khum lõm. Thuỷ ngân có lực căng mặt ngoài rất lớn (≈ 0,47 N/m), nên phương án 'không có lực căng' sai. Khối lượng riêng không quyết định dạng mặt khum."
  },
  {
    "id": "P12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Bản chất của hiện tượng dính ướt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một chất lỏng dính ướt bề mặt chất rắn khi:",
    "options": [
      "Nhiệt độ của chất lỏng cao hơn nhiệt độ chất rắn",
      "Lực hút giữa phân tử chất lỏng và phân tử chất rắn lớn hơn lực hút giữa các phân tử chất lỏng với nhau",
      "Lực hút giữa các phân tử chất lỏng lớn hơn lực hút giữa chất lỏng và chất rắn",
      "Chất lỏng có khối lượng riêng lớn hơn chất rắn"
    ],
    "correctIndex": 1,
    "hint": "So sánh lực bám (chất lỏng - chất rắn) với lực dính kết (chất lỏng - chất lỏng).",
    "explanation": "Dính ướt xảy ra khi lực bám dính giữa chất lỏng và chất rắn mạnh hơn lực kết dính giữa các phân tử chất lỏng, khiến chất lỏng loang rộng trên bề mặt. Ngược lại, khi lực kết dính trong chất lỏng mạnh hơn, chất lỏng co lại thành giọt (không dính ướt). Hiện tượng không phụ thuộc vào so sánh khối lượng riêng hay chênh lệch nhiệt độ giữa chất lỏng và chất rắn, mà phụ thuộc bản chất của cặp chất và độ sạch bề mặt."
  },
  {
    "id": "P12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tuyển nổi quặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong công nghệ tuyển nổi quặng, bột quặng được trộn với nước và thổi bọt khí; các hạt quặng có ích nổi lên theo bọt còn đất đá chìm xuống. Nguyên lí chính là:",
    "options": [
      "Đất đá tan trong nước",
      "Hạt quặng có ích nặng hơn nước nên nổi lên",
      "Hạt quặng có ích không bị nước làm ướt nên bám vào bọt khí và nổi lên",
      "Bọt khí làm tăng khối lượng riêng của quặng"
    ],
    "correctIndex": 2,
    "hint": "Hạt nào bám được vào bọt khí: hạt dính ướt nước hay hạt không dính ướt nước?",
    "explanation": "Người ta thêm chất làm cho khoáng vật có ích (ví dụ quặng sulfide) trở nên không dính ướt nước (kị nước). Các hạt này bám vào bề mặt bọt khí và được bọt kéo lên mặt nước tạo lớp bọt giàu quặng. Đất đá dính ướt nước nên chìm. Hạt quặng nặng hơn nước (chính xác là khối lượng riêng lớn hơn nước) sẽ chìm nếu không bám bọt, nên phương án 'nặng hơn nên nổi' vô lí. Đất đá không tan trong nước và bọt khí không đổi khối lượng riêng của quặng."
  },
  {
    "id": "P12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Chống thấm cho vải bạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Vải bạt được tẩm sáp hoặc chất kị nước thì không bị thấm nước dù có các lỗ nhỏ giữa các sợi. Giải thích hợp lí là:",
    "options": [
      "Chất kị nước làm nước không dính ướt sợi vải, nước tạo giọt khum lồi và lực căng mặt ngoài ngăn nước lọt qua lỗ nhỏ",
      "Sáp làm nước bay hơi ngay lập tức",
      "Sáp hút nước ra khỏi vải",
      "Chất kị nước làm lỗ vải to hơn nên nước chảy đi"
    ],
    "correctIndex": 0,
    "hint": "Với bề mặt không dính ướt (θ > 90°), mặt nước ở lỗ nhỏ bị lồi ra ngoài và lực căng mặt ngoài chống lại sự xuyên qua.",
    "explanation": "Sáp làm bề mặt sợi vải không dính ướt nước (θ > 90°). Mặt nước tại các lỗ nhỏ bị lồi, lực căng mặt ngoài tạo áp suất phụ chống lại việc nước chui qua lỗ. Chỉ khi áp suất bên trên (do sức nặng cột nước hoặc do ta ấn vào vải) vượt giá trị này nước mới thấm. Phương án 'làm lỗ to hơn' không đúng (lỗ không đổi). Sáp không hút nước và cũng không làm nước bay hơi tức thì."
  },
  {
    "id": "P12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Xếp hạng độ dính ướt theo góc tiếp xúc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bốn giọt nước đặt trên bốn bề mặt khác nhau có góc tiếp xúc: A: 30°; B: 120°; C: 150°; D: 5°. Thứ tự các bề mặt từ dính ướt kém nhất đến dính ướt tốt nhất là:",
    "options": [
      "B, C, A, D",
      "D, A, B, C",
      "A, D, C, B",
      "C, B, A, D"
    ],
    "correctIndex": 3,
    "hint": "Góc tiếp xúc càng nhỏ thì dính ướt càng tốt.",
    "explanation": "Dính ướt tốt khi θ nhỏ. Sắp xếp góc tiếp xúc giảm dần: C (150°) > B (120°) > A (30°) > D (5°). Do đó thứ tự từ kém đến tốt là C, B, A, D. Bề mặt C có θ = 150° gần với bề mặt siêu kị nước như lá sen (giọt nước gần như hình cầu và lăn đi), còn bề mặt D có θ = 5° là bề mặt nước loang gần như thành lớp phẳng (như kính sạch). Phương án 'D, A, B, C' là thứ tự ngược lại."
  },
  {
    "id": "P12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Chất tẩy rửa và khả năng thấm ướt",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi giặt quần áo, thêm xà phòng hoặc bột giặt vào nước giúp nước thấm vào sợi vải và lấy đi vết bẩn tốt hơn. Nguyên nhân chủ yếu là:",
    "options": [
      "Chất tẩy rửa làm giảm hệ số căng mặt ngoài và góc tiếp xúc của nước nên nước dính ướt và len vào các khe sợi vải dễ hơn",
      "Chất tẩy rửa làm nước nặng hơn nên chìm vào vải",
      "Chất tẩy rửa làm nước đóng băng thành các hạt nhỏ",
      "Chất tẩy rửa làm tăng hệ số căng mặt ngoài của nước"
    ],
    "correctIndex": 0,
    "hint": "Hãy xét ảnh hưởng của chất hoạt động bề mặt tới σ và góc tiếp xúc θ.",
    "explanation": "Xà phòng và bột giặt là chất hoạt động bề mặt: chúng làm giảm hệ số căng mặt ngoài σ của nước (từ khoảng 0,073 N/m xuống còn khoảng 0,03 N/m) và làm giảm góc tiếp xúc trên sợi vải. Nhờ vậy nước dính ướt tốt, dễ len vào các khe nhỏ giữa sợi (mao dẫn) và bao quanh vết dầu mỡ, kéo chúng ra khỏi vải. Phương án 'tăng σ' ngược với thực tế. Chất tẩy rửa không đáng kể làm tăng khối lượng riêng của nước và càng không làm nước đóng băng."
  },
  {
    "id": "P12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nước dâng trong mạch gỗ của cây",
    "category": "application",
    "difficulty": "hard",
    "question": "Coi mạch gỗ của cây là ống mao dẫn có bán kính 10 µm (nước dính ướt hoàn toàn, σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s²). Chỉ do hiện tượng mao dẫn, nước dâng lên tối đa khoảng:",
    "options": [
      "0,745 m",
      "1,49 m",
      "2,98 m",
      "14,9 m"
    ],
    "correctIndex": 1,
    "hint": "h = 2σcosθ/(ρgr), với bán kính r = 10 µm = 10⁻⁵ m.",
    "explanation": "Bước 1: h = 2σ/(ρgr) = 2 × 0,073/(1000 × 9,8 × 10⁻⁵).\nBước 2: Tử số 0,146; mẫu số 0,098 ⇒ h ≈ 1,49 m.\nPhương án 0,745 m do dùng σ thay cho 2σ. Phương án 14,9 m do dùng r = 1 µm. Phương án 2,98 m do dùng 4σ với bán kính (lẫn công thức theo đường kính). Vì mao dẫn chỉ đưa nước lên cỡ 1,5 m, cây cao hàng chục mét cần thêm lực kéo do thoát hơi nước ở lá."
  },
  {
    "id": "P12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Mao dẫn khi bề mặt bẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ống thuỷ tinh bán kính 0,4 mm bị bám dầu mỡ nên góc tiếp xúc của nước là 60°. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s². Nước dâng trong ống khoảng:",
    "options": [
      "1,86 cm",
      "3,23 cm",
      "0,93 cm",
      "3,72 cm"
    ],
    "correctIndex": 0,
    "hint": "h = 2σcosθ/(ρgr) với cos60° = 0,5, r = 4×10⁻⁴ m.",
    "explanation": "Bước 1: Nếu θ = 0: h₀ = 2σ/(ρgr) = 2 × 0,073/(1000 × 9,8 × 4×10⁻⁴) = 0,146/3,92 ≈ 3,72 cm.\nBước 2: Với θ = 60°: h = h₀cos60° = 3,72 × 0,5 ≈ 1,86 cm.\nPhương án 3,72 cm bỏ qua cosθ (coi bề mặt sạch). Phương án 3,23 cm do dùng sin60° thay vì cos60°. Phương án 0,93 cm do dùng đường kính 0,8 mm thay bán kính. Kết luận: bề mặt bẩn làm giảm khả năng dính ướt nên nước dâng thấp hơn."
  },
  {
    "id": "P12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Cột nước tối đa mà màng kị nước chịu được",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lớp vải kị nước có các lỗ coi là hình trụ bán kính 0,5 µm, nước không dính ướt hoàn toàn (θ = 180°). Nước chỉ xuyên qua khi áp suất vượt Δp = 2σ/r (σ = 0,073 N/m). Cột nước cao tối đa mà lớp vải giữ được (ρ = 1000 kg/m³, g = 9,8 m/s²) xấp xỉ là:",
    "options": [
      "2,98 m",
      "298 m",
      "29,8 m",
      "14,9 m"
    ],
    "correctIndex": 2,
    "hint": "Tính Δp = 2σ/r (r đổi sang mét) rồi dùng p = ρgh.",
    "explanation": "Bước 1: Δp = 2σ/r = 2 × 0,073/(0,5×10⁻⁶) = 2,92×10⁵ Pa.\nBước 2: h = Δp/(ρg) = 2,92×10⁵/(1000 × 9,8) ≈ 29,8 m.\nPhương án 14,9 m do dùng σ/r (quên hệ số 2). Phương án 2,98 m do dùng r = 5 µm. Phương án 298 m do đổi sai r = 0,05 µm. Đây là cơ sở của áo mưa, lều bạt kị nước: lỗ càng nhỏ và bề mặt càng kị nước thì chịu được cột nước càng cao."
  },
  {
    "id": "P12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Đơn vị cảm ứng từ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hệ SI, đơn vị của cảm ứng từ B là tesla (T). Một tesla bằng:",
    "options": [
      "1 N·s/(A·m)",
      "1 N·A·m",
      "1 N/(A·m)",
      "1 N/(A·s)"
    ],
    "correctIndex": 2,
    "hint": "Từ F = BIl sinα suy ra B = F/(Il) khi dây vuông góc với từ trường.",
    "explanation": "Từ F = BIl (α = 90°) suy ra B = F/(Il). Đơn vị: newton chia cho (ampe nhân mét), tức 1 T = 1 N/(A·m). Phương án N·A·m là tích, không phải thương. Phương án N/(A·s) lấy nhầm chiều dài thành thời gian. Biểu thức N·s/(A·m) thừa một thừa số thời gian (nó bằng T·s chứ không phải T). Ngoài ra 1 T = 1 Wb/m². Trái Đất có B cỡ 5×10⁻⁵ T, nam châm vĩnh cửu thông thường cỡ 10⁻² - 10⁻¹ T."
  },
  {
    "id": "P12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiều đường sức từ của nam châm thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bên ngoài một thanh nam châm thẳng, các đường sức từ có chiều:",
    "options": [
      "Đi ra từ cực Bắc và đi vào cực Nam",
      "Đi từ cực này sang cực kia rồi kết thúc tại cực đó",
      "Đi ra từ cực Nam và đi vào cực Bắc",
      "Đi song song với thanh nam châm"
    ],
    "correctIndex": 0,
    "hint": "Chiều đường sức tại mỗi điểm là chiều từ cực Nam sang cực Bắc của kim nam châm thử đặt tại điểm đó.",
    "explanation": "Quy ước: tại mỗi điểm chiều đường sức từ là chiều từ cực Nam sang cực Bắc của kim nam châm thử nằm cân bằng. Bên ngoài nam châm, đường sức đi ra từ cực Bắc (N) và đi vào cực Nam (S); bên trong nam châm đường sức đi từ S đến N, nên các đường sức là các đường cong khép kín. Phương án 'từ Nam sang Bắc bên ngoài' đảo chiều. Đường sức không kết thúc ở cực vì không có từ tích đơn cực."
  },
  {
    "id": "P12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của đường sức từ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát biểu nào sau đây về đường sức từ là đúng?",
    "options": [
      "Nơi từ trường mạnh thì đường sức thưa",
      "Các đường sức từ là các đường cong khép kín và không bao giờ cắt nhau",
      "Các đường sức từ bắt đầu từ cực Bắc và kết thúc ở vô cực",
      "Hai đường sức từ có thể cắt nhau tại điểm có từ trường mạnh"
    ],
    "correctIndex": 1,
    "hint": "Tại mỗi điểm chỉ có một hướng của véc-tơ B, nên mỗi điểm chỉ có một đường sức đi qua.",
    "explanation": "Đường sức từ là các đường cong khép kín (không có điểm đầu, điểm cuối). Chúng không cắt nhau vì tại mỗi điểm véc-tơ cảm ứng từ chỉ có một hướng xác định. Nơi từ trường mạnh các đường sức dày, nơi yếu thì thưa, nên phương án 'đường sức thưa' sai. Phương án 'kết thúc ở vô cực' sai vì đường sức khép kín qua bên trong nam châm. Phương án 'cắt nhau' sai vì tại giao điểm sẽ có hai hướng B khác nhau."
  },
  {
    "id": "P12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính cảm ứng từ từ lực từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn dây dẫn dài 0,2 m mang dòng điện 3 A đặt vuông góc với từ trường đều chịu lực từ 0,06 N. Cảm ứng từ của từ trường là:",
    "options": [
      "0,02 T",
      "10 T",
      "0,036 T",
      "0,1 T"
    ],
    "correctIndex": 3,
    "hint": "Với α = 90°: B = F/(Il).",
    "explanation": "Bước 1: B = F/(Il sinα) với sin90° = 1.\nBước 2: B = 0,06/(3 × 0,2) = 0,06/0,6 = 0,1 T.\nPhương án 0,036 T do nhân F với I và l thay vì chia. Phương án 10 T do đảo phân số (Il/F). Phương án 0,02 T do quên chia cho chiều dài l (F/I). Luôn kiểm tra đơn vị: N/(A·m) = T."
  },
  {
    "id": "P12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiều của véc-tơ B từ kim nam châm thử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một kim nam châm nhỏ đặt tại điểm M trong từ trường nằm cân bằng, cực Bắc của kim chỉ về phía Đông. Véc-tơ cảm ứng từ tại M có hướng:",
    "options": [
      "Về phía Bắc",
      "Về phía Tây",
      "Thẳng đứng hướng lên",
      "Về phía Đông"
    ],
    "correctIndex": 3,
    "hint": "Chiều của B là chiều từ cực Nam sang cực Bắc của kim thử nằm cân bằng.",
    "explanation": "Theo quy ước, hướng của véc-tơ cảm ứng từ B tại một điểm là hướng mà cực Bắc của kim nam châm thử nằm cân bằng chỉ tới. Cực Bắc của kim chỉ về phía Đông nên B hướng về phía Đông. Phương án 'phía Tây' là hướng cực Nam của kim. Phương án 'phía Bắc' nhầm với hướng từ trường Trái Đất (cực Bắc của kim la bàn chỉ Bắc địa lí vì ở đó là cực Nam từ). Trong bài này giả sử chỉ có từ trường tại M."
  },
  {
    "id": "P12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Độ lớn cảm ứng từ của Trái Đất",
    "category": "theory",
    "difficulty": "medium",
    "question": "Độ lớn cảm ứng từ của từ trường Trái Đất ở mặt đất xấp xỉ bao nhiêu?",
    "options": [
      "5 T",
      "5×10⁻⁵ T",
      "5×10⁻⁸ T",
      "5×10⁻² T"
    ],
    "correctIndex": 1,
    "hint": "Từ trường Trái Đất rất yếu, yếu hơn nhiều so với nam châm gắn tủ lạnh (khoảng 5×10⁻³ T).",
    "explanation": "Từ trường Trái Đất ở bề mặt có độ lớn khoảng 25 - 65 µT, tức cỡ 5×10⁻⁵ T (0,5 gauss). Giá trị 5×10⁻² T gấp 1000 lần, bằng cỡ nam châm vĩnh cửu mạnh. Giá trị 5 T tương đương nam châm của máy chụp MRI (1,5 - 3 T) hoặc mạnh hơn. Giá trị 5×10⁻⁸ T nhỏ hơn từ trường Trái Đất khoảng 1000 lần (từ trường do hoạt động của não còn yếu hơn nữa, cỡ 10⁻¹³ T). Việc nhớ các bậc độ lớn giúp loại nhanh phương án sai."
  },
  {
    "id": "P12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường đều",
    "category": "theory",
    "difficulty": "medium",
    "question": "Từ trường đều là từ trường mà các đường sức từ:",
    "options": [
      "Cong và dày hơn ở gần nam châm",
      "Song song với nhau và cách đều nhau",
      "Là những đường tròn đồng tâm",
      "Toả ra từ một điểm"
    ],
    "correctIndex": 1,
    "hint": "Từ trường đều có véc-tơ B giống nhau (cùng hướng, cùng độ lớn) tại mọi điểm.",
    "explanation": "Trong từ trường đều, B có cùng hướng và cùng độ lớn tại mọi điểm nên các đường sức là các đường thẳng song song, cách đều nhau. Ví dụ gần đúng: khoảng giữa hai cực của nam châm chữ U, bên trong lòng ống dây thẳng dài. Các đường tròn đồng tâm là đường sức của dòng điện thẳng dài (từ trường không đều vì B giảm theo khoảng cách). Đường sức toả ra từ một điểm không tồn tại vì không có từ tích đơn cực."
  },
  {
    "id": "P12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chồng chất hai từ trường vuông góc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại một điểm, từ trường của nam châm A có B₁ = 3 mT hướng Bắc, của nam châm B có B₂ = 4 mT hướng Đông. Cảm ứng từ tổng hợp tại điểm đó có độ lớn:",
    "options": [
      "7 mT",
      "5 mT",
      "3,5 mT",
      "1 mT"
    ],
    "correctIndex": 1,
    "hint": "Hai véc-tơ vuông góc nên dùng định lí Pythagore: B = √(B₁² + B₂²).",
    "explanation": "Bước 1: B₁ ⊥ B₂ nên B = √(B₁² + B₂²).\nBước 2: B = √(3² + 4²) = √25 = 5 mT, hướng lệch về phía Đông so với hướng Bắc một góc α với tanα = 4/3 (khoảng 53°).\nPhương án 7 mT do cộng độ lớn (chỉ đúng khi hai véc-tơ cùng hướng). Phương án 1 mT do trừ độ lớn (chỉ đúng khi ngược hướng). Phương án 3,5 mT là trung bình cộng, không có ý nghĩa. Từ trường tuân theo nguyên lí chồng chất như véc-tơ."
  },
  {
    "id": "P12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thành phần thẳng đứng của từ trường Trái Đất",
    "category": "application",
    "difficulty": "hard",
    "question": "Tại một nơi, véc-tơ cảm ứng từ của Trái Đất có độ lớn 5,0×10⁻⁵ T và hợp với mặt phẳng nằm ngang một góc 60° (độ từ khuynh). Thành phần thẳng đứng của cảm ứng từ là:",
    "options": [
      "1,0×10⁻⁴ T",
      "4,33×10⁻⁵ T",
      "5,0×10⁻⁵ T",
      "2,5×10⁻⁵ T"
    ],
    "correctIndex": 1,
    "hint": "B_đứng = B sin(độ từ khuynh), B_ngang = B cos(độ từ khuynh).",
    "explanation": "Bước 1: Góc hợp với mặt phẳng nằm ngang là 60° nên thành phần thẳng đứng B_v = B sin60°.\nBước 2: B_v = 5,0×10⁻⁵ × 0,866 ≈ 4,33×10⁻⁵ T (thành phần nằm ngang B_h = B cos60° = 2,5×10⁻⁵ T).\nPhương án 2,5×10⁻⁵ T là thành phần nằm ngang (nhầm sin và cos). Phương án 5,0×10⁻⁵ T là toàn bộ B. Phương án 1,0×10⁻⁴ T do chia cho cos60° (B/cos60°). Kiểm tra: B_v² + B_h² = (4,33² + 2,5²)×10⁻¹⁰ = 25×10⁻¹⁰ ✓."
  },
  {
    "id": "P12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Quy đổi tesla sang đơn vị cơ bản SI",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biểu diễn đơn vị tesla qua các đơn vị cơ bản của SI (kg, m, s, A), ta được:",
    "options": [
      "kg·A⁻¹·s⁻²",
      "kg·A·s⁻²",
      "kg·A⁻¹·s⁻¹",
      "kg·m·A⁻¹·s⁻²"
    ],
    "correctIndex": 0,
    "hint": "T = N/(A·m) và N = kg·m·s⁻².",
    "explanation": "Bước 1: 1 T = 1 N/(A·m).\nBước 2: 1 N = 1 kg·m·s⁻² nên 1 T = kg·m·s⁻²/(A·m) = kg·s⁻²·A⁻¹ = kg·A⁻¹·s⁻².\nPhương án kg·A·s⁻² nhầm A ở tử. Phương án kg·m·A⁻¹·s⁻² quên rằng mét bị triệt tiêu với chiều dài l. Phương án kg·A⁻¹·s⁻¹ sai số mũ của giây. Có thể kiểm tra bằng lực Lorentz f = qvB: C·(m/s)·T = (A·s)(m/s)(kg·A⁻¹·s⁻²) = kg·m·s⁻² = N ✓."
  },
  {
    "id": "P12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính lực từ cơ bản",
    "category": "application",
    "difficulty": "easy",
    "question": "Đoạn dây dài 0,4 m mang dòng điện 2 A đặt vuông góc với từ trường đều B = 0,5 T. Lực từ tác dụng lên đoạn dây là:",
    "options": [
      "0,4 N",
      "2,5 N",
      "0,1 N",
      "4 N"
    ],
    "correctIndex": 0,
    "hint": "F = BIl sinα với α = 90°.",
    "explanation": "Bước 1: F = BIl sin90°.\nBước 2: F = 0,5 × 2 × 0,4 × 1 = 0,4 N.\nPhương án 0,1 N do chia thay vì nhân (0,5 × 0,2). Phương án 2,5 N do chia I·l cho B hoặc lấy I/B. Phương án 4 N do sai bậc 10. Khi dây vuông góc với B thì lực từ cực đại. Kiểm tra đơn vị: T·A·m = [N/(A·m)]·A·m = N, đúng đơn vị của lực."
  },
  {
    "id": "P12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Quy tắc bàn tay trái",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc bàn tay trái xác định lực từ tác dụng lên dòng điện, ngón tay cái choãi ra 90° chỉ:",
    "options": [
      "Chiều chuyển động của electron",
      "Chiều của dòng điện",
      "Chiều của lực từ",
      "Chiều của đường sức từ"
    ],
    "correctIndex": 2,
    "hint": "Đường sức từ xuyên vào lòng bàn tay; chiều từ cổ tay đến ngón giữa là chiều dòng điện.",
    "explanation": "Quy tắc bàn tay trái: đặt bàn tay trái sao cho các đường sức từ xuyên vào lòng bàn tay, chiều từ cổ tay đến đầu ngón tay giữa là chiều dòng điện; khi đó ngón tay cái choãi ra 90° chỉ chiều của lực từ. Ngón giữa chỉ chiều dòng điện (không phải ngón cái). Đường sức từ không được chỉ bằng ngón tay nào mà là hướng xuyên vào lòng bàn tay. Lưu ý: nếu hạt mang điện âm thì chiều chuyển động của hạt ngược chiều dòng điện quy ước."
  },
  {
    "id": "P12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Dây dẫn song song với đường sức",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn dây dẫn mang dòng điện đặt song song với các đường sức của từ trường đều. Lực từ tác dụng lên đoạn dây này:",
    "options": [
      "Bằng BIl/2",
      "Bằng 0",
      "Cực đại",
      "Hướng dọc theo dây"
    ],
    "correctIndex": 1,
    "hint": "F = BIl sinα với α là góc giữa dây và B.",
    "explanation": "Dây song song với đường sức nghĩa là α = 0° (hoặc 180°) nên sinα = 0 và F = 0. Lực từ cực đại F = BIl khi dây vuông góc với B (α = 90°). Giá trị BIl/2 ứng với α = 30°. Lực từ luôn vuông góc với cả dây và B nên không bao giờ hướng dọc theo dây. Vì vậy trong động cơ điện, các cạnh khung dây phải đặt cắt đường sức mới quay được."
  },
  {
    "id": "P12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Lực từ khi dây nghiêng góc 30°",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn dây dài 0,3 m mang dòng điện 5 A, đặt trong từ trường đều B = 0,2 T, dây hợp với đường sức một góc 30°. Lực từ tác dụng lên dây là:",
    "options": [
      "0,30 N",
      "0,26 N",
      "0,075 N",
      "0,15 N"
    ],
    "correctIndex": 3,
    "hint": "F = BIl sinα, với α là góc giữa dây và véc-tơ B.",
    "explanation": "Bước 1: F = BIl sinα = 0,2 × 5 × 0,3 × sin30° = 0,3 × 0,5.\nBước 2: F = 0,15 N.\nPhương án 0,26 N do dùng sin60° (nhầm góc với góc giữa dây và mặt phẳng vuông góc B). Phương án 0,30 N là lực cực đại khi α = 90°. Phương án 0,075 N do nhân thêm 0,5 lần nữa. Chú ý α là góc giữa dây dẫn và B, không phải góc giữa dây và mặt phẳng vuông góc với B."
  },
  {
    "id": "P12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hướng của lực từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn dây nằm ngang có dòng điện chạy từ Tây sang Đông, đặt trong từ trường đều hướng thẳng đứng từ dưới lên trên. Lực từ tác dụng lên dây có hướng:",
    "options": [
      "Về phía Bắc",
      "Thẳng đứng xuống dưới",
      "Về phía Nam",
      "Thẳng đứng lên trên"
    ],
    "correctIndex": 2,
    "hint": "Lực từ F ∝ I⃗ × B⃗; dùng bàn tay trái hoặc tích có hướng với Đông, Bắc, lên theo thứ tự x, y, z.",
    "explanation": "Chọn hệ trục: x hướng Đông, y hướng Bắc, z hướng lên (hệ tay phải). Dòng điện theo +x, B theo +z. Lực F ∝ x × z = −y, tức hướng về phía Nam. Có thể kiểm tra bằng quy tắc bàn tay trái: đường sức xuyên vào lòng bàn tay (đặt lòng bàn tay úp xuống), ngón giữa chỉ về phía Đông thì ngón cái choãi ra chỉ về phía Nam. Lực từ luôn vuông góc với cả dây và B nên không thể hướng thẳng đứng; cũng không thể hướng Bắc (ngược với kết quả tích có hướng)."
  },
  {
    "id": "P12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cân bằng thanh dây dẫn nằm ngang",
    "category": "application",
    "difficulty": "medium",
    "question": "Thanh đồng dài 20 cm, khối lượng 10 g đặt nằm ngang trong từ trường đều nằm ngang B = 0,5 T vuông góc với thanh. Để lực từ hướng lên và cân bằng với trọng lực, cường độ dòng điện cần có là (g = 10 m/s²):",
    "options": [
      "0,2 A",
      "10 A",
      "0,5 A",
      "1 A"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện cân bằng: BIl = mg, đổi m = 10 g = 0,01 kg và l = 0,2 m.",
    "explanation": "Bước 1: mg = 0,01 × 10 = 0,1 N.\nBước 2: BIl = mg ⇒ I = mg/(Bl) = 0,1/(0,5 × 0,2) = 1 A.\nPhương án 0,2 A do quên chia cho l (mg/B). Phương án 0,5 A do quên chia cho B (mg/l). Phương án 10 A do đổi sai 10 g = 0,1 kg (mg = 1 N). Luôn đổi gam sang kilôgam và xentimét sang mét."
  },
  {
    "id": "P12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Lực tương tác giữa hai dòng điện song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai dây dẫn thẳng dài song song cách nhau 5 cm, mỗi dây có dòng điện 10 A cùng chiều. Lực tương tác trên mỗi mét chiều dài dây là F/l = 2×10⁻⁷·I₁I₂/d. Giá trị đó là:",
    "options": [
      "2×10⁻³ N/m, lực hút",
      "4×10⁻⁶ N/m, lực hút",
      "4×10⁻⁴ N/m, lực đẩy",
      "4×10⁻⁴ N/m, lực hút"
    ],
    "correctIndex": 3,
    "hint": "Đổi d = 5 cm = 0,05 m. Hai dòng điện cùng chiều thì hút nhau.",
    "explanation": "Bước 1: F/l = 2×10⁻⁷ × 10 × 10/0,05 = 2×10⁻⁷ × 2000 = 4×10⁻⁴ N/m.\nBước 2: Hai dòng điện song song cùng chiều thì hút nhau (ngược chiều thì đẩy nhau).\nPhương án 'lực đẩy' sai bản chất. Phương án 2×10⁻³ N/m do dùng d = 0,005 m hoặc sai bậc. Phương án 4×10⁻⁶ N/m do dùng d = 5 m. Đây là cơ sở định nghĩa đơn vị ampe."
  },
  {
    "id": "P12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Mômen lực từ lên khung dây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khung dây phẳng hình chữ nhật 10 cm × 20 cm gồm 100 vòng dây, mang dòng điện 0,5 A, đặt trong từ trường đều B = 0,2 T sao cho mặt phẳng khung song song với các đường sức từ. Mômen lực từ tác dụng lên khung là:",
    "options": [
      "0,2 N·m",
      "0,002 N·m",
      "2,0 N·m",
      "0,4 N·m"
    ],
    "correctIndex": 0,
    "hint": "Khi mặt phẳng khung song song B, mômen cực đại: M = NBIS.",
    "explanation": "Bước 1: Diện tích S = 0,1 × 0,2 = 0,02 m².\nBước 2: M = NBIS = 100 × 0,2 × 0,5 × 0,02 = 0,2 N·m.\nPhương án 0,002 N·m do quên nhân số vòng N = 100. Phương án 0,4 N·m do nhân thêm 2 (nhầm tổng hai cạnh). Phương án 2,0 N·m do sai bậc 10 khi đổi diện tích. Khi mặt phẳng khung vuông góc B thì mômen bằng 0 (khung ở vị trí cân bằng)."
  },
  {
    "id": "P12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh trượt trên ray nghiêng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thanh kim loại khối lượng 20 g, dài 20 cm đặt nằm ngang trên hai ray nghiêng 30° so với mặt phẳng ngang (bỏ qua ma sát). Từ trường đều B = 0,5 T thẳng đứng hướng lên; để thanh đứng yên cần cho dòng điện có cường độ (g = 10 m/s²):",
    "options": [
      "1,00 A",
      "1,73 A",
      "1,15 A",
      "2,00 A"
    ],
    "correctIndex": 2,
    "hint": "Lực từ nằm ngang; cân bằng dọc theo mặt phẳng nghiêng: BIl cosα = mg sinα.",
    "explanation": "Bước 1: Lực từ F = BIl hướng nằm ngang (vuông góc B thẳng đứng và thanh), trọng lực mg hướng xuống, phản lực vuông góc ray.\nBước 2: Cân bằng dọc theo ray: BIl cos30° = mg sin30° ⇒ BIl = mg tan30°.\nBước 3: I = mg tan30°/(Bl) = 0,02 × 10 × 0,5774/(0,5 × 0,2) ≈ 1,155 A ≈ 1,15 A.\nPhương án 1,00 A ứng với trường hợp B vuông góc mặt ray (BIl = mg sin30°). Phương án 1,73 A do dùng cos30° thay cho tan30° (BIl = mg cos30°). Phương án 2,00 A là khi BIl = mg."
  },
  {
    "id": "P12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thực hành đo cảm ứng từ bằng cân lực từ",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong thí nghiệm dùng cân lực từ, đoạn dây có chiều dài trong từ trường l = 5 cm, vuông góc với B. Học sinh đo lực từ F theo dòng điện I: I = 1 A → F = 20 mN; I = 2 A → F = 40 mN; I = 3 A → F = 60 mN. Cảm ứng từ B xác định được là:",
    "options": [
      "20 T",
      "0,4 T",
      "0,8 T",
      "0,04 T"
    ],
    "correctIndex": 1,
    "hint": "Đồ thị F theo I là đường thẳng qua gốc với hệ số góc Bl; đổi mN sang N và cm sang m.",
    "explanation": "Bước 1: F tỉ lệ với I: F/I = 20 mN/A = 0,02 N/A (hệ số góc đồ thị) = Bl.\nBước 2: B = (F/I)/l = 0,02/0,05 = 0,4 T.\nPhương án 0,8 T do lấy l = 0,025 m (nửa chiều dài). Phương án 0,04 T do đổi sai 5 cm = 0,5 m. Phương án 20 T do quên đổi mN sang N và cm sang m. Lấy hệ số góc của đồ thị giúp giảm sai số ngẫu nhiên so với dùng một lần đo."
  },
  {
    "id": "P12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tính lực Lorentz",
    "category": "application",
    "difficulty": "easy",
    "question": "Electron có điện tích −1,6×10⁻¹⁹ C bay với tốc độ 2×10⁶ m/s vuông góc với từ trường đều B = 0,5 T. Độ lớn lực Lorentz là:",
    "options": [
      "3,2×10⁻¹³ N",
      "1,6×10⁻²⁵ N",
      "1,6×10⁻¹³ N",
      "8,0×10⁻¹⁴ N"
    ],
    "correctIndex": 2,
    "hint": "f = |q|vB sinα với α = 90°.",
    "explanation": "Bước 1: f = |q|vB sin90°.\nBước 2: f = 1,6×10⁻¹⁹ × 2×10⁶ × 0,5 = 1,6×10⁻¹³ N.\nPhương án 3,2×10⁻¹³ N do quên hệ số 0,5 của B (hoặc nhân đôi). Phương án 8,0×10⁻¹⁴ N do chia cho 2 thêm. Phương án 1,6×10⁻²⁵ N do nhân hai số mũ sai (lấy 10⁻¹⁹ × 10⁻⁶). Dấu của điện tích chỉ quyết định chiều lực, không ảnh hưởng độ lớn."
  },
  {
    "id": "P12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Lực Lorentz không sinh công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hạt mang điện chuyển động trong từ trường đều, vận tốc vuông góc với B. Phát biểu đúng là:",
    "options": [
      "Lực Lorentz cùng phương với vận tốc",
      "Lực Lorentz làm hạt chuyển động thẳng đều",
      "Lực Lorentz làm tăng tốc độ của hạt",
      "Lực Lorentz vuông góc với vận tốc nên không sinh công, độ lớn vận tốc không đổi"
    ],
    "correctIndex": 3,
    "hint": "Công của lực bằng F·s·cosφ; xét góc giữa lực và độ dịch chuyển.",
    "explanation": "Lực Lorentz f⃗ = q v⃗ × B⃗ luôn vuông góc với v⃗ nên công suất P = f⃗·v⃗ = 0: lực không sinh công, không làm thay đổi động năng và độ lớn vận tốc, chỉ làm đổi hướng. Với v ⊥ B hạt chuyển động tròn đều. Hạt chuyển động thẳng đều khi v song song B (f = 0). Phương án 'cùng phương với vận tốc' trái với bản chất tích có hướng. Muốn tăng tốc hạt cần điện trường, không phải từ trường."
  },
  {
    "id": "P12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hạt chuyển động song song với B",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hạt mang điện chuyển động song song với các đường sức của từ trường đều. Hạt sẽ:",
    "options": [
      "Đứng yên",
      "Chuyển động tròn đều",
      "Chuyển động thẳng đều",
      "Chuyển động theo đường parabol"
    ],
    "correctIndex": 2,
    "hint": "f = |q|vB sinα với α là góc giữa v và B.",
    "explanation": "Khi v song song B thì α = 0° và sinα = 0 nên lực Lorentz bằng 0. Hạt không chịu lực nên giữ nguyên chuyển động thẳng đều theo định luật I Newton. Chuyển động tròn đều xảy ra khi v vuông góc B. Quỹ đạo parabol xảy ra trong điện trường đều (hạt bay vuông góc với E), không phải từ trường. Hạt không thể đứng yên vì ban đầu đã có vận tốc."
  },
  {
    "id": "P12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bán kính quỹ đạo của electron",
    "category": "application",
    "difficulty": "medium",
    "question": "Electron (m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C) bay với tốc độ 2×10⁶ m/s vuông góc vào từ trường đều B = 1×10⁻³ T. Bán kính quỹ đạo tròn là:",
    "options": [
      "Khoảng 1,14 cm",
      "Khoảng 0,114 cm",
      "Khoảng 2,28 cm",
      "Khoảng 11,4 cm"
    ],
    "correctIndex": 0,
    "hint": "Lực Lorentz là lực hướng tâm: |q|vB = mv²/r ⇒ r = mv/(|q|B).",
    "explanation": "Bước 1: r = mv/(|q|B) = 9,1×10⁻³¹ × 2×10⁶/(1,6×10⁻¹⁹ × 10⁻³).\nBước 2: Tử số = 1,82×10⁻²⁴; mẫu số = 1,6×10⁻²² ⇒ r ≈ 1,14×10⁻² m = 1,14 cm.\nPhương án 11,4 cm và 0,114 cm do sai bậc 10 khi tính luỹ thừa. Phương án 2,28 cm do nhân đôi tử số (dùng 2mv). Bán kính tỉ lệ thuận với tốc độ và tỉ lệ nghịch với B."
  },
  {
    "id": "P12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chu kì chuyển động tròn trong từ trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Electron chuyển động tròn trong từ trường đều B = 0,01 T. Chu kì quay của electron là (m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C):",
    "options": [
      "5,69×10⁻¹⁰ s",
      "3,57×10⁻⁸ s",
      "3,57×10⁻⁹ s",
      "1,79×10⁻⁹ s"
    ],
    "correctIndex": 2,
    "hint": "T = 2πr/v = 2πm/(|q|B); chu kì không phụ thuộc tốc độ.",
    "explanation": "Bước 1: T = 2πm/(eB) = 2π × 9,1×10⁻³¹/(1,6×10⁻¹⁹ × 0,01).\nBước 2: Tử số = 5,72×10⁻³⁰; mẫu số = 1,6×10⁻²¹ ⇒ T ≈ 3,57×10⁻⁹ s ≈ 3,6 ns.\nPhương án 5,69×10⁻¹⁰ s do quên hệ số 2π. Phương án 3,57×10⁻⁸ s do dùng B = 0,001 T. Phương án 1,79×10⁻⁹ s do dùng πm thay vì 2πm. Điểm quan trọng: T không phụ thuộc vận tốc nên máy gia tốc cyclotron dùng tần số cố định."
  },
  {
    "id": "P12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh quỹ đạo proton và electron",
    "category": "application",
    "difficulty": "medium",
    "question": "Proton và electron có cùng tốc độ bay vuông góc vào cùng một từ trường đều. Tỉ số bán kính quỹ đạo r_p/r_e xấp xỉ bằng (m_p/m_e ≈ 1836):",
    "options": [
      "Khoảng 1,8×10³",
      "Khoảng 43",
      "1",
      "Khoảng 1/1836"
    ],
    "correctIndex": 0,
    "hint": "r = mv/(|q|B); proton và electron có độ lớn điện tích như nhau.",
    "explanation": "Với cùng v, B và |q| = e: r tỉ lệ với khối lượng m. Do đó r_p/r_e = m_p/m_e ≈ 1836 ≈ 1,8×10³. Phương án 43 là √1836 (nhầm r tỉ lệ với căn bậc hai của m, thực ra điều đó đúng khi cùng động năng chứ không phải cùng tốc độ). Phương án 1/1836 đảo tỉ số. Phương án 1 chỉ đúng nếu hai hạt cùng khối lượng. Hai hạt còn quay ngược chiều nhau vì điện tích trái dấu."
  },
  {
    "id": "P12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hướng lực Lorentz lên electron",
    "category": "application",
    "difficulty": "medium",
    "question": "Electron bay về phía Đông vào vùng từ trường đều hướng thẳng đứng từ dưới lên trên. Lực Lorentz tác dụng lên electron có hướng:",
    "options": [
      "Về phía Bắc",
      "Về phía Tây",
      "Thẳng đứng lên trên",
      "Về phía Nam"
    ],
    "correctIndex": 0,
    "hint": "Lực trên điện tích dương là q v⃗ × B⃗; với electron lực đổi chiều.",
    "explanation": "Chọn x hướng Đông, y hướng Bắc, z hướng lên. Với điện tích dương: v⃗ × B⃗ = x × z = −y (hướng Nam). Electron mang điện tích âm nên lực ngược lại: hướng +y, tức về phía Bắc. Phương án 'Nam' là hướng lực nếu hạt là proton. Phương án 'thẳng đứng' sai vì lực luôn vuông góc với B. Phương án 'Tây' sai vì lực phải vuông góc với v. Đây là cái bẫy thường gặp: quên đổi chiều với điện tích âm."
  },
  {
    "id": "P12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bộ lọc vận tốc",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong bộ lọc vận tốc, hạt mang điện đi thẳng qua vùng có điện trường E = 5×10³ V/m và từ trường B = 0,1 T vuông góc với nhau (và vuông góc với vận tốc). Tốc độ của hạt đi thẳng là:",
    "options": [
      "5×10⁴ m/s",
      "2×10⁻⁵ m/s",
      "2×10⁻³ m/s",
      "5×10² m/s"
    ],
    "correctIndex": 0,
    "hint": "Hạt đi thẳng khi lực điện cân bằng lực từ: |q|E = |q|vB.",
    "explanation": "Bước 1: Điều kiện đi thẳng: qE = qvB (lực điện và lực từ ngược chiều và cân bằng).\nBước 2: v = E/B = 5×10³/0,1 = 5×10⁴ m/s.\nPhương án 5×10² m/s do nhân (E·B). Phương án 2×10⁻⁵ m/s do lấy B/E và 2×10⁻³ m/s do lấy 1/(E·B). Kết quả không phụ thuộc điện tích và khối lượng hạt, vì vậy thiết bị chỉ chọn lọc theo vận tốc."
  },
  {
    "id": "P12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Proton được tăng tốc rồi vào từ trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Proton (m = 1,67×10⁻²⁷ kg, e = 1,6×10⁻¹⁹ C) được tăng tốc từ nghỉ qua hiệu điện thế 1000 V rồi bay vuông góc vào từ trường đều B = 0,1 T. Bán kính quỹ đạo là:",
    "options": [
      "Khoảng 0,457 cm",
      "Khoảng 6,46 cm",
      "Khoảng 4,57 cm",
      "Khoảng 3,23 cm"
    ],
    "correctIndex": 2,
    "hint": "Động năng eU = ½mv² ⇒ v = √(2eU/m); sau đó r = mv/(eB).",
    "explanation": "Bước 1: v = √(2eU/m) = √(2 × 1,6×10⁻¹⁹ × 1000/1,67×10⁻²⁷) = √(1,916×10¹¹) ≈ 4,38×10⁵ m/s.\nBước 2: r = mv/(eB) = 1,67×10⁻²⁷ × 4,38×10⁵/(1,6×10⁻¹⁹ × 0,1) ≈ 4,57×10⁻² m = 4,57 cm.\nPhương án 3,23 cm do quên hệ số 2 trong biểu thức v (v = √(eU/m)). Phương án 6,46 cm do nhân thêm √2. Phương án 0,457 cm do sai bậc 10. Công thức gọn: r = (1/B)√(2mU/e)."
  },
  {
    "id": "P12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chuyển động xoắn ốc của electron",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Electron bay với tốc độ 4×10⁶ m/s theo hướng hợp với từ trường đều B = 2×10⁻³ T một góc 30°. Electron chuyển động theo quỹ đạo xoắn ốc có bán kính xấp xỉ (m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C):",
    "options": [
      "11,4 mm",
      "9,85 mm",
      "5,69 mm",
      "2,84 mm"
    ],
    "correctIndex": 2,
    "hint": "Chỉ thành phần vận tốc vuông góc với B (v⊥ = v sinα) tạo ra chuyển động tròn: r = mv⊥/(eB).",
    "explanation": "Bước 1: v⊥ = v sin30° = 4×10⁶ × 0,5 = 2×10⁶ m/s; v∥ = v cos30° ≈ 3,46×10⁶ m/s.\nBước 2: r = mv⊥/(eB) = 9,1×10⁻³¹ × 2×10⁶/(1,6×10⁻¹⁹ × 2×10⁻³) = 1,82×10⁻²⁴/3,2×10⁻²² ≈ 5,69×10⁻³ m = 5,69 mm.\nPhương án 11,4 mm do dùng cả v (không phân tích thành phần). Phương án 9,85 mm do dùng v∥ thay v⊥ (nhầm sin và cos). Phương án 2,84 mm do chia 2 thêm. Thành phần v∥ làm hạt tiến dọc theo đường sức với bước xoắn khoảng 6,2 cm."
  },
  {
    "id": "P12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường của dòng điện thẳng dài",
    "category": "application",
    "difficulty": "easy",
    "question": "Dòng điện thẳng dài có cường độ 5 A. Cảm ứng từ tại điểm cách dây 10 cm (chân không) là:",
    "options": [
      "1×10⁻⁶ T",
      "1×10⁻⁵ T",
      "5×10⁻⁵ T",
      "1×10⁻⁴ T"
    ],
    "correctIndex": 1,
    "hint": "B = 2×10⁻⁷·I/r (hay μ₀I/(2πr)), đổi r = 10 cm = 0,1 m.",
    "explanation": "Bước 1: B = 2×10⁻⁷·I/r.\nBước 2: B = 2×10⁻⁷ × 5/0,1 = 1×10⁻⁵ T.\nPhương án 1×10⁻⁶ T do đổi sai r = 1 m. Phương án 5×10⁻⁵ T do dùng r = 0,02 m hoặc nhầm hệ số. Phương án 1×10⁻⁴ T do đổi sai r = 0,01 m. Cảm ứng từ giảm tỉ lệ nghịch với khoảng cách r đến dây."
  },
  {
    "id": "P12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Quy tắc nắm tay phải cho dòng điện thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo quy tắc nắm tay phải về từ trường của dòng điện thẳng, nếu ngón cái chỉ chiều dòng điện thì bốn ngón tay còn lại khum quanh dây chỉ:",
    "options": [
      "Chiều chuyển động của electron",
      "Chiều của các đường sức từ",
      "Chiều của điện trường",
      "Chiều của lực từ"
    ],
    "correctIndex": 1,
    "hint": "Đường sức từ của dòng điện thẳng là các đường tròn đồng tâm quanh dây.",
    "explanation": "Nắm bàn tay phải sao cho ngón cái choãi ra theo chiều dòng điện thì các ngón tay khum lại chỉ chiều đường sức từ (các đường tròn đồng tâm, nằm trong mặt phẳng vuông góc với dây). Lực từ lên dây khác khái niệm và được xác định bằng quy tắc bàn tay trái. Electron chuyển động ngược chiều dòng điện quy ước. Dòng điện không tạo điện trường quanh dây trung hoà điện nên phương án 'chiều của điện trường' sai."
  },
  {
    "id": "P12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường trong lòng ống dây",
    "category": "application",
    "difficulty": "easy",
    "question": "Ống dây dài có 1000 vòng trên mỗi mét chiều dài, dòng điện 2 A. Cảm ứng từ trong lòng ống dây (không lõi) là bao nhiêu? (μ₀ = 4π×10⁻⁷ T·m/A)",
    "options": [
      "Khoảng 2,51×10⁻⁶ T",
      "Khoảng 2,51×10⁻³ T",
      "Khoảng 1,26×10⁻³ T",
      "Khoảng 5,03×10⁻³ T"
    ],
    "correctIndex": 1,
    "hint": "B = μ₀nI với n là số vòng trên một mét.",
    "explanation": "Bước 1: B = μ₀nI.\nBước 2: B = 4π×10⁻⁷ × 1000 × 2 = 2,513×10⁻³ T ≈ 2,51×10⁻³ T.\nPhương án 1,26×10⁻³ T do quên nhân 2 A (chỉ nhân 1000 × μ₀) . Phương án 2,51×10⁻⁶ T do bỏ qua n = 1000. Phương án 5,03×10⁻³ T do nhân đôi (dùng 2μ₀nI). Từ trường trong ống dây dài là từ trường đều, không phụ thuộc đường kính ống."
  },
  {
    "id": "P12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ống dây cho theo số vòng và chiều dài",
    "category": "application",
    "difficulty": "medium",
    "question": "Ống dây dài 50 cm có 500 vòng dây, cường độ dòng điện 1,5 A. Cảm ứng từ trong lòng ống dây là:",
    "options": [
      "Khoảng 3,77×10⁻³ T",
      "Khoảng 1,885×10⁻⁵ T",
      "Khoảng 9,42×10⁻⁴ T",
      "Khoảng 1,885×10⁻³ T"
    ],
    "correctIndex": 3,
    "hint": "Tính n = N/l (số vòng trên một mét) rồi dùng B = μ₀nI.",
    "explanation": "Bước 1: n = N/l = 500/0,5 = 1000 vòng/m.\nBước 2: B = 4π×10⁻⁷ × 1000 × 1,5 = 1,885×10⁻³ T.\nPhương án 9,42×10⁻⁴ T do lấy n = N = 500 vòng/m (quên chia cho chiều dài 0,5 m). Phương án 3,77×10⁻³ T do nhân đôi. Phương án 1,885×10⁻⁵ T do sai bậc 100. Chú ý n là số vòng trên đơn vị chiều dài, không phải tổng số vòng."
  },
  {
    "id": "P12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Sự phụ thuộc của B vào I và r",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dòng điện trong dây thẳng dài tăng từ I lên 3I, đồng thời điểm khảo sát được dời xa từ khoảng cách r lên 6r. Cảm ứng từ tại điểm đó:",
    "options": [
      "Không đổi",
      "Tăng 2 lần",
      "Giảm đi 18 lần",
      "Giảm đi 2 lần"
    ],
    "correctIndex": 3,
    "hint": "B ∝ I/r; tính tỉ số B₂/B₁ = (3I/6r)/(I/r).",
    "explanation": "Từ B = 2×10⁻⁷·I/r ta có B₂/B₁ = (I₂/I₁)(r₁/r₂) = 3 × (1/6) = 1/2. Vậy B giảm đi 2 lần. Phương án 'tăng 2 lần' đảo tỉ số. Phương án 'không đổi' chỉ đúng nếu I và r tăng cùng tỉ lệ. Phương án 'giảm 18 lần' do nhân (3 × 6) thay vì chia 6 cho 3 (hoặc coi B ∝ 1/(I·r))."
  },
  {
    "id": "P12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Hai dòng điện ngược chiều chồng chất tại điểm giữa",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai dây thẳng dài song song cách nhau 20 cm mang các dòng điện ngược chiều, cùng cường độ 10 A. Cảm ứng từ tại điểm nằm giữa hai dây (cách mỗi dây 10 cm) là:",
    "options": [
      "2×10⁻⁵ T",
      "0",
      "4×10⁻⁵ T",
      "8×10⁻⁵ T"
    ],
    "correctIndex": 2,
    "hint": "Tại điểm giữa hai dây, với hai dòng ngược chiều thì B₁ và B₂ cùng hướng nên cộng lại.",
    "explanation": "Bước 1: Mỗi dây gây B₁ = B₂ = 2×10⁻⁷ × 10/0,1 = 2×10⁻⁵ T.\nBước 2: Tại điểm giữa, với hai dòng điện ngược chiều, hai véc-tơ cùng hướng nên B = B₁ + B₂ = 4×10⁻⁵ T.\nPhương án 0 đúng với hai dòng cùng chiều (B₁, B₂ ngược hướng). Phương án 2×10⁻⁵ T chỉ là của một dây. Phương án 8×10⁻⁵ T do nhân đôi lần nữa. Nhớ: xét hướng bằng quy tắc nắm tay phải cho từng dây."
  },
  {
    "id": "P12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường tại tâm vòng dây tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một vòng dây tròn bán kính 5 cm có dòng điện 5 A. Cảm ứng từ tại tâm vòng dây là (B = 2π×10⁻⁷·NI/R):",
    "options": [
      "Khoảng 6,28×10⁻⁵ T",
      "Khoảng 3,14×10⁻⁵ T",
      "Khoảng 2,0×10⁻⁵ T",
      "Khoảng 1,26×10⁻⁴ T"
    ],
    "correctIndex": 0,
    "hint": "Với N = 1 vòng: B = 2π×10⁻⁷·I/R, đổi R = 5 cm = 0,05 m.",
    "explanation": "Bước 1: B = 2π×10⁻⁷ × 1 × 5/0,05 = 2π×10⁻⁷ × 100.\nBước 2: B = 6,28×10⁻⁵ T.\nPhương án 3,14×10⁻⁵ T do chia đôi (dùng π thay cho 2π). Phương án 1,26×10⁻⁴ T do dùng R = 2,5 cm (lẫn đường kính, bán kính). Phương án 2,0×10⁻⁵ T do áp dụng công thức dây thẳng 2×10⁻⁷·I/R. Từ trường tại tâm vòng dây mạnh hơn dây thẳng cùng khoảng cách π lần."
  },
  {
    "id": "P12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điểm có từ trường bằng không giữa hai dây cùng chiều",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai dây thẳng dài song song cách nhau 10 cm, mang dòng điện cùng chiều I₁ = 6 A và I₂ = 9 A. Điểm M trong mặt phẳng hai dây, nằm giữa hai dây, có cảm ứng từ tổng hợp bằng 0 cách dây thứ nhất:",
    "options": [
      "5 cm",
      "3,3 cm",
      "4 cm",
      "6 cm"
    ],
    "correctIndex": 2,
    "hint": "B = 0 khi B₁ = B₂ ngược hướng: I₁/r₁ = I₂/r₂ và r₁ + r₂ = 10 cm.",
    "explanation": "Bước 1: Giữa hai dây cùng chiều B₁ và B₂ ngược hướng; B tổng bằng 0 khi 2×10⁻⁷I₁/r₁ = 2×10⁻⁷I₂/r₂ ⇒ 6/r₁ = 9/r₂ ⇒ r₂ = 1,5r₁.\nBước 2: r₁ + r₂ = 10 cm ⇒ 2,5r₁ = 10 ⇒ r₁ = 4 cm (và r₂ = 6 cm).\nPhương án 5 cm là điểm giữa (chỉ đúng khi I₁ = I₂). Phương án 6 cm là khoảng cách đến dây thứ hai. Phương án 3,3 cm không thoả điều kiện I₁/r₁ = I₂/r₂ (khi r₁ = 3,3 cm thì r₂ = 6,7 cm, B₁ vẫn lớn hơn B₂)."
  },
  {
    "id": "P12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Hai dòng điện thẳng vuông góc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai dòng điện thẳng dài vuông góc nhau (không cắt nhau, nằm ở hai mặt phẳng song song), mỗi dòng điện 10 A. Điểm M cách mỗi dây 10 cm, ở vị trí sao cho B₁ ⊥ B₂. Độ lớn B tổng hợp tại M là:",
    "options": [
      "2,83×10⁻⁵ T",
      "0",
      "4×10⁻⁵ T",
      "2×10⁻⁵ T"
    ],
    "correctIndex": 0,
    "hint": "Mỗi dây gây B = 2×10⁻⁵ T; tổng hợp hai véc-tơ vuông góc bằng định lí Pythagore.",
    "explanation": "Bước 1: B₁ = B₂ = 2×10⁻⁷ × 10/0,1 = 2×10⁻⁵ T.\nBước 2: B₁ ⊥ B₂ nên B = √(B₁² + B₂²) = 2×10⁻⁵ × √2 ≈ 2,83×10⁻⁵ T.\nPhương án 4×10⁻⁵ T là khi hai véc-tơ cùng hướng. Phương án 0 khi ngược hướng. Phương án 2×10⁻⁵ T chỉ là của một dây. Tổng hợp từ trường luôn phải làm theo quy tắc véc-tơ."
  },
  {
    "id": "P12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ống dây có lõi sắt từ",
    "category": "application",
    "difficulty": "hard",
    "question": "Ống dây dài có 1000 vòng/m, dòng điện 0,5 A, lõi sắt từ có độ từ thẩm tương đối μ = 500. Cảm ứng từ trong lõi sắt là: (μ₀ = 4π×10⁻⁷ T·m/A)",
    "options": [
      "Khoảng 0,628 T",
      "Khoảng 0,314 T",
      "Khoảng 0,157 T",
      "Khoảng 6,28×10⁻⁴ T"
    ],
    "correctIndex": 1,
    "hint": "B = μμ₀nI: lõi sắt từ làm tăng cảm ứng từ lên μ lần.",
    "explanation": "Bước 1: Không lõi: B₀ = μ₀nI = 4π×10⁻⁷ × 1000 × 0,5 = 6,28×10⁻⁴ T.\nBước 2: Có lõi: B = μB₀ = 500 × 6,28×10⁻⁴ ≈ 0,314 T.\nPhương án 6,28×10⁻⁴ T là cảm ứng từ khi chưa có lõi. Phương án 0,628 T do dùng I = 1 A hoặc μ = 1000. Phương án 0,157 T do dùng μ = 250. Lõi sắt từ là cách phổ biến để tạo nam châm điện mạnh."
  },
  {
    "id": "P12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính từ thông cực đại",
    "category": "application",
    "difficulty": "easy",
    "question": "Khung dây phẳng diện tích 0,05 m² đặt vuông góc với đường sức của từ trường đều B = 0,2 T. Từ thông qua khung là:",
    "options": [
      "4 Wb",
      "0,25 Wb",
      "0,01 Wb",
      "0 Wb"
    ],
    "correctIndex": 2,
    "hint": "Φ = BS cosα, với α là góc giữa pháp tuyến khung và B; vuông góc đường sức nghĩa là pháp tuyến song song với B.",
    "explanation": "Bước 1: Khung vuông góc với đường sức nên pháp tuyến song song với B, α = 0°, cosα = 1.\nBước 2: Φ = BS = 0,2 × 0,05 = 0,01 Wb.\nPhương án 0,25 Wb do cộng B và S. Phương án 4 Wb do chia (B/S). Phương án 0 Wb ứng với khung song song đường sức (α = 90°). Đơn vị: tesla × mét vuông = vêbe (Wb)."
  },
  {
    "id": "P12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điều kiện xuất hiện dòng cảm ứng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dòng điện cảm ứng xuất hiện trong một mạch kín khi:",
    "options": [
      "Từ thông qua mạch biến thiên",
      "Có từ thông qua mạch, dù không đổi",
      "Mạch kín đặt gần nam châm",
      "Mạch kín đặt trong từ trường mạnh"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện cốt lõi liên quan đến sự thay đổi của từ thông theo thời gian.",
    "explanation": "Hiện tượng cảm ứng điện từ: khi từ thông qua mạch kín biến thiên theo thời gian thì trong mạch xuất hiện suất điện động cảm ứng và dòng điện cảm ứng. Từ thông không đổi (dù lớn) thì không có suất điện động cảm ứng. Đặt mạch trong từ trường mạnh hoặc gần nam châm nhưng đứng yên và từ thông không đổi cũng không có dòng cảm ứng. Từ thông có thể biến thiên do B đổi, S đổi, hoặc góc α đổi."
  },
  {
    "id": "P12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đơn vị của từ thông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vêbe (Wb), đơn vị của từ thông, bằng:",
    "options": [
      "1 N·m/A²",
      "1 T·m",
      "1 T/m²",
      "1 T·m²"
    ],
    "correctIndex": 3,
    "hint": "Φ = BS với B đo bằng tesla và S đo bằng mét vuông.",
    "explanation": "Từ Φ = BS cosα, đơn vị của Φ là T·m², gọi là vêbe: 1 Wb = 1 T·m². Phương án T/m² bị chia diện tích. Phương án T·m thiếu số mũ 2. Phương án N·m/A² chính là đơn vị của μ₀·(độ dài), không phải của từ thông (thực ra 1 H = 1 Wb/A). Ngoài ra 1 Wb = 1 V·s, giúp liên hệ với suất điện động e = ΔΦ/Δt."
  },
  {
    "id": "P12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Từ thông khi khung nghiêng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khung dây hình chữ nhật 20 cm × 10 cm đặt trong từ trường đều B = 0,4 T sao cho mặt phẳng khung hợp với các đường sức một góc 30°. Từ thông qua khung là:",
    "options": [
      "8×10⁻³ Wb",
      "6,93×10⁻³ Wb",
      "4×10⁻² Wb",
      "4×10⁻³ Wb"
    ],
    "correctIndex": 3,
    "hint": "α trong Φ = BS cosα là góc giữa pháp tuyến và B, bằng 90° − 30° = 60°.",
    "explanation": "Bước 1: S = 0,2 × 0,1 = 0,02 m².\nBước 2: Mặt phẳng khung hợp B góc 30° ⇒ pháp tuyến hợp B góc α = 60°.\nBước 3: Φ = BS cos60° = 0,4 × 0,02 × 0,5 = 4×10⁻³ Wb.\nPhương án 6,93×10⁻³ Wb do dùng cos30° (nhầm góc giữa mặt phẳng và B với góc giữa pháp tuyến và B). Phương án 8×10⁻³ Wb do bỏ cosα. Phương án 4×10⁻² Wb do sai bậc 10."
  },
  {
    "id": "P12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động cảm ứng trong cuộn dây",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuộn dây gồm 50 vòng, từ thông qua mỗi vòng giảm đều từ 0,08 Wb xuống 0,02 Wb trong 0,03 s. Độ lớn suất điện động cảm ứng trong cuộn dây là:",
    "options": [
      "100 V",
      "133 V",
      "33,3 V",
      "2 V"
    ],
    "correctIndex": 0,
    "hint": "|e| = N|ΔΦ|/Δt, với ΔΦ là độ biến thiên từ thông qua mỗi vòng.",
    "explanation": "Bước 1: ΔΦ = 0,02 − 0,08 = −0,06 Wb ⇒ |ΔΦ| = 0,06 Wb.\nBước 2: |e| = N|ΔΦ|/Δt = 50 × 0,06/0,03 = 100 V.\nPhương án 2 V do quên nhân số vòng N. Phương án 33,3 V do dùng Φ cuối thay cho ΔΦ (50 × 0,02/0,03). Phương án 133 V do dùng Φ đầu thay cho ΔΦ (50 × 0,08/0,03). Dấu trừ chỉ liên quan chiều (định luật Lenz)."
  },
  {
    "id": "P12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết trường hợp có dòng cảm ứng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trường hợp nào sau đây làm xuất hiện dòng điện cảm ứng trong một vòng dây kín?",
    "options": [
      "Để nam châm đứng yên gần vòng dây",
      "Quay vòng dây quanh trục trùng với một đường sức của từ trường đều",
      "Đưa một nam châm từ ngoài vào trong vòng dây",
      "Đặt vòng dây đứng yên trong từ trường đều không đổi"
    ],
    "correctIndex": 2,
    "hint": "Hãy kiểm tra xem từ thông qua vòng dây có thay đổi trong từng trường hợp hay không.",
    "explanation": "Đưa nam châm vào vòng dây làm B qua vòng thay đổi nên Φ biến thiên ⇒ có dòng cảm ứng. Nam châm đứng yên: Φ không đổi. Vòng dây đứng yên trong từ trường đều không đổi: Φ không đổi. Quay quanh trục trùng đường sức: mặt phẳng vòng luôn song song B (Φ = 0, không đổi). Do đó chỉ trường hợp đầu có dòng cảm ứng. Cần phân biệt: có từ thông (Φ ≠ 0) khác với từ thông biến thiên."
  },
  {
    "id": "P12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động từ đồ thị từ thông - thời gian",
    "category": "theory",
    "difficulty": "medium",
    "question": "Từ thông qua một vòng dây tăng đều từ 0 đến 0,06 Wb trong 0,2 s, sau đó giữ không đổi trong 0,1 s. Suất điện động cảm ứng trong 0,2 s đầu có độ lớn:",
    "options": [
      "0,2 V",
      "0,06 V",
      "0,012 V",
      "0,3 V"
    ],
    "correctIndex": 3,
    "hint": "|e| = |ΔΦ|/Δt; trong giai đoạn Φ không đổi thì e = 0.",
    "explanation": "Bước 1: Trong 0,2 s đầu: |e| = |ΔΦ|/Δt = 0,06/0,2 = 0,3 V.\nBước 2: Trong 0,1 s sau Φ không đổi nên e = 0.\nPhương án 0,06 V là độ biến thiên từ thông (Wb), không phải suất điện động. Phương án 0,012 V do nhân ΔΦ với Δt. Phương án 0,2 V là khoảng thời gian. Độ lớn e chính là độ dốc của đồ thị Φ theo t."
  },
  {
    "id": "P12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Công suất cơ học kéo thanh trượt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thanh dẫn dài 0,5 m trượt đều với tốc độ 4 m/s trên hai ray dẫn song song nằm ngang (khép kín bằng điện trở R = 2 Ω) trong từ trường đều B = 0,2 T thẳng đứng. Bỏ qua ma sát. Công suất cơ học cần để kéo thanh là:",
    "options": [
      "0,4 W",
      "0,02 W",
      "0,16 W",
      "0,08 W"
    ],
    "correctIndex": 3,
    "hint": "Tính e = Blv, I = e/R, lực từ F = BIl; công suất cơ P = Fv (bằng công suất điện e·I).",
    "explanation": "Bước 1: e = Blv = 0,2 × 0,5 × 4 = 0,4 V; I = e/R = 0,4/2 = 0,2 A.\nBước 2: F = BIl = 0,2 × 0,2 × 0,5 = 0,02 N; P = Fv = 0,02 × 4 = 0,08 W.\nKiểm tra: P_điện = eI = 0,4 × 0,2 = 0,08 W ✓.\nPhương án 0,4 W là giá trị bằng số của suất điện động (0,4 V), tức nhầm đại lượng với công suất. Phương án 0,16 W do nhân đôi. Phương án 0,02 W là giá trị bằng số của lực từ (0,02 N), tức nhầm lực với công suất (quên nhân tốc độ). Thanh chuyển động đều nên lực kéo cân bằng lực từ."
  },
  {
    "id": "P12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động trong vòng dây khi B biến thiên theo thời gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vòng dây tròn bán kính 5 cm đặt vuông góc với từ trường đều có cảm ứng từ biến thiên B = 0,2t (T, t tính bằng giây). Độ lớn suất điện động cảm ứng trong vòng dây là:",
    "options": [
      "5,0×10⁻⁴ V",
      "0,2 V",
      "6,28×10⁻³ V",
      "1,57×10⁻³ V"
    ],
    "correctIndex": 3,
    "hint": "Φ = BS = 0,2t·πr²; |e| = |dΦ/dt| = 0,2·πr².",
    "explanation": "Bước 1: S = πr² = 3,1416 × (0,05)² ≈ 7,85×10⁻³ m².\nBước 2: Φ = 0,2t × S nên |e| = |dΦ/dt| = 0,2 × 7,85×10⁻³ ≈ 1,57×10⁻³ V (không đổi theo thời gian).\nPhương án 5,0×10⁻⁴ V do tính diện tích S = r² (quên π). Phương án 6,28×10⁻³ V do dùng đường kính 0,1 m làm bán kính. Phương án 0,2 V do quên nhân diện tích. Tốc độ biến thiên của B là 0,2 T/s nên e = (dB/dt)·S."
  },
  {
    "id": "P12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện lượng cảm ứng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộn dây 50 vòng, điện trở 10 Ω, nối kín. Từ thông qua mỗi vòng thay đổi một lượng 4×10⁻³ Wb (bất kể thay đổi nhanh hay chậm). Điện lượng đã chạy qua cuộn dây là:",
    "options": [
      "2×10⁻³ C",
      "4×10⁻⁴ C",
      "2×10⁻² C",
      "0,2 C"
    ],
    "correctIndex": 2,
    "hint": "q = I·Δt = (e/R)Δt = NΔΦ/R; kết quả không phụ thuộc thời gian.",
    "explanation": "Bước 1: |e| = NΔΦ/Δt ⇒ I = e/R = NΔΦ/(RΔt).\nBước 2: q = IΔt = NΔΦ/R = 50 × 4×10⁻³/10 = 2×10⁻² C.\nPhương án 4×10⁻⁴ C do quên nhân N. Phương án 2×10⁻³ C do dùng R = 100 Ω (sai bậc 10). Phương án 0,2 C do quên chia cho R (chỉ lấy NΔΦ = 0,2). Đáng chú ý: điện lượng chỉ phụ thuộc độ biến thiên từ thông, không phụ thuộc tốc độ biến thiên."
  },
  {
    "id": "P12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phát biểu định luật Lenz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo định luật Lenz, dòng điện cảm ứng trong mạch kín có chiều sao cho:",
    "options": [
      "Nó luôn chạy theo chiều kim đồng hồ",
      "Nó làm tăng từ thông qua mạch",
      "Từ trường do nó sinh ra chống lại sự biến thiên của từ thông ban đầu qua mạch",
      "Từ trường do nó sinh ra luôn cùng chiều với từ trường ngoài"
    ],
    "correctIndex": 2,
    "hint": "Dấu trừ trong e = −ΔΦ/Δt thể hiện sự chống lại thay đổi.",
    "explanation": "Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường cảm ứng chống lại nguyên nhân sinh ra nó, tức chống lại sự biến thiên từ thông qua mạch. Nếu Φ tăng thì từ trường cảm ứng ngược chiều từ trường ngoài; nếu Φ giảm thì cùng chiều. Phương án 'luôn cùng chiều' và 'làm tăng từ thông' sẽ dẫn đến dòng ngày càng tăng, trái bảo toàn năng lượng. Chiều dòng cảm ứng phụ thuộc tình huống, không cố định theo kim đồng hồ."
  },
  {
    "id": "P12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Cực nam châm tiến lại vòng dây",
    "category": "application",
    "difficulty": "easy",
    "question": "Đưa cực Bắc của một nam châm lại gần một vòng dây kín. Theo định luật Lenz, mặt của vòng dây hướng về nam châm trở thành:",
    "options": [
      "Không có cực từ",
      "Cực Nam nếu nam châm quay",
      "Cực Bắc (đẩy nam châm)",
      "Cực Nam (hút nam châm)"
    ],
    "correctIndex": 2,
    "hint": "Dòng cảm ứng chống lại sự tăng từ thông, tức tạo lực cản sự tiến lại gần.",
    "explanation": "Khi cực Bắc tiến lại gần, từ thông hướng vào vòng dây tăng. Theo Lenz, dòng cảm ứng sinh ra từ trường chống lại sự tăng đó, nên mặt hướng về nam châm là cực Bắc (từ trường cảm ứng ngược chiều với từ trường nam châm tại vòng dây) và đẩy nam châm ra. Điều này phù hợp bảo toàn năng lượng: công ta thực hiện để đẩy nam châm lại gần chuyển thành điện năng. Nếu thành cực Nam thì sẽ hút nam châm vào, năng lượng tự tăng, vô lí."
  },
  {
    "id": "P12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa dấu trừ và bảo toàn năng lượng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu trừ trong công thức suất điện động cảm ứng e = −ΔΦ/Δt phản ánh:",
    "options": [
      "Định luật II Newton",
      "Định luật bảo toàn điện tích",
      "Hiệu ứng Joule",
      "Định luật bảo toàn năng lượng (định luật Lenz)"
    ],
    "correctIndex": 3,
    "hint": "Dấu trừ cho biết dòng cảm ứng có tác dụng chống lại sự biến thiên của từ thông.",
    "explanation": "Dấu trừ mô tả định luật Lenz: suất điện động và dòng cảm ứng luôn có tác dụng chống lại sự biến thiên từ thông. Đây là hệ quả của bảo toàn năng lượng: nếu dòng cảm ứng làm từ thông biến thiên thêm thì sẽ tự khuếch đại và tạo ra năng lượng từ hư không. Định luật bảo toàn điện tích, định luật II Newton, hiệu ứng Joule là các nguyên lí khác, không liên quan trực tiếp đến dấu trừ trong công thức Faraday."
  },
  {
    "id": "P12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Chiều dòng cảm ứng khi B tăng",
    "category": "application",
    "difficulty": "medium",
    "question": "Vòng dây đặt trong mặt phẳng tờ giấy, từ trường đều vuông góc hướng vào trong tờ giấy và đang tăng dần. Dòng điện cảm ứng trong vòng dây có chiều (nhìn từ phía người đọc):",
    "options": [
      "Không có dòng điện",
      "Cùng chiều kim đồng hồ",
      "Thay đổi chiều liên tục",
      "Ngược chiều kim đồng hồ"
    ],
    "correctIndex": 3,
    "hint": "Từ thông hướng vào tăng, nên từ trường cảm ứng phải hướng ra ngoài tờ giấy để chống lại.",
    "explanation": "B hướng vào trong tờ giấy và tăng ⇒ từ thông vào tăng. Theo Lenz, từ trường cảm ứng B′ phải hướng ra ngoài tờ giấy để chống lại sự tăng. Áp dụng quy tắc nắm tay phải: để B′ hướng ra ngoài (về phía người đọc) thì dòng điện chạy ngược chiều kim đồng hồ khi nhìn từ phía người đọc. Có dòng điện vì từ thông biến thiên. Dòng không đổi chiều liên tục vì B tăng đơn điệu."
  },
  {
    "id": "P12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động cực đại của khung quay",
    "category": "application",
    "difficulty": "medium",
    "question": "Khung dây 200 vòng, diện tích mỗi vòng 0,01 m², quay đều trong từ trường đều B = 0,1 T với tần số 50 Hz (trục quay vuông góc B). Suất điện động cực đại là:",
    "options": [
      "10 V",
      "62,8 V",
      "6,28 V",
      "31,4 V"
    ],
    "correctIndex": 1,
    "hint": "e₀ = NBSω với ω = 2πf.",
    "explanation": "Bước 1: ω = 2πf = 2π × 50 ≈ 314 rad/s.\nBước 2: e₀ = NBSω = 200 × 0,1 × 0,01 × 314 ≈ 62,8 V.\nPhương án 10 V do thay ω bằng f (quên 2π). Phương án 31,4 V do dùng πf thay vì 2πf. Phương án 6,28 V do sai bậc 10 (dùng N = 20). Đây là nguyên lí của máy phát điện xoay chiều: e = e₀ sin(ωt)."
  },
  {
    "id": "P12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện Fuco (dòng xoáy)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thả một tấm đồng rơi qua khe giữa hai cực của nam châm mạnh, tấm rơi chậm hơn nhiều so với khi không có nam châm. Nguyên nhân là:",
    "options": [
      "Không khí giữa hai cực đặc hơn",
      "Nam châm hút đồng như hút sắt",
      "Dòng điện xoáy (Fuco) sinh ra trong tấm đồng tạo lực từ cản chuyển động",
      "Trọng lượng của tấm đồng giảm"
    ],
    "correctIndex": 2,
    "hint": "Từ thông qua các phần của tấm đồng biến thiên khi nó chuyển động trong từ trường không đều.",
    "explanation": "Khi tấm đồng chuyển động trong từ trường, từ thông qua các vòng khép kín trong tấm biến thiên nên sinh ra dòng điện xoáy Fuco. Theo định luật Lenz, lực từ tác dụng lên các dòng này chống lại chuyển động, làm tấm rơi chậm (phanh từ). Đồng không bị nam châm hút như sắt (đồng không có từ tính mạnh). Không khí và trọng lượng không thay đổi. Hiện tượng này được dùng trong phanh từ của tàu điện và bếp từ."
  },
  {
    "id": "P12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động thanh chuyển động chéo góc",
    "category": "application",
    "difficulty": "medium",
    "question": "Thanh dẫn dài 0,4 m chuyển động với vận tốc 5 m/s trong từ trường đều B = 0,3 T, vận tốc hợp với B một góc 30° (thanh vuông góc với mặt phẳng chứa v và B). Suất điện động cảm ứng trong thanh là:",
    "options": [
      "0,6 V",
      "0,52 V",
      "0,15 V",
      "0,3 V"
    ],
    "correctIndex": 3,
    "hint": "e = Blv sinα với α là góc giữa v và B.",
    "explanation": "Bước 1: e = Blv sinα = 0,3 × 0,4 × 5 × sin30°.\nBước 2: e = 0,6 × 0,5 = 0,3 V.\nPhương án 0,6 V ứng với α = 90° (bỏ sinα). Phương án 0,52 V do dùng cos30° thay vì sin30°. Phương án 0,15 V do nhân thêm 0,5 lần nữa. Chỉ thành phần vận tốc vuông góc với B (v sinα) mới cắt đường sức để sinh suất điện động."
  },
  {
    "id": "P12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giá trị tức thời của suất điện động từ phương trình từ thông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ thông qua một vòng dây biến thiên theo Φ = 2×10⁻² cos(100πt) Wb. Suất điện động cảm ứng tại thời điểm t = 1/600 s có độ lớn xấp xỉ:",
    "options": [
      "1,57 V",
      "6,28 V",
      "3,14 V",
      "5,44 V"
    ],
    "correctIndex": 2,
    "hint": "e = −dΦ/dt = 2×10⁻²·100π·sin(100πt); thay t = 1/600 s.",
    "explanation": "Bước 1: e = −dΦ/dt = 2×10⁻² × 100π × sin(100πt) = 6,28 sin(100πt) V.\nBước 2: Tại t = 1/600 s: 100π/600 = π/6 ⇒ sin(π/6) = 0,5.\nBước 3: e = 6,28 × 0,5 = 3,14 V.\nPhương án 6,28 V là giá trị cực đại. Phương án 5,44 V do dùng sin(π/3) = 0,866 (nhầm góc). Phương án 1,57 V do chia thêm 2. Đạo hàm của cos là −sin nên cực đại của e ứng với lúc Φ = 0."
  },
  {
    "id": "P12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tốc độ giới hạn của thanh trượt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thanh dẫn dài 0,5 m trượt không ma sát trên hai ray ngang, khép kín bằng điện trở tổng cộng R = 0,2 Ω, trong từ trường đều thẳng đứng B = 0,4 T. Kéo thanh bằng lực không đổi F = 0,08 N. Tốc độ giới hạn của thanh (khi lực từ cân bằng lực kéo) là:",
    "options": [
      "10 m/s",
      "0,4 m/s",
      "0,2 m/s",
      "0,08 m/s"
    ],
    "correctIndex": 1,
    "hint": "Lực từ F_từ = BIl = B²l²v/R; cân bằng với F kéo ⇒ v = FR/(B²l²).",
    "explanation": "Bước 1: e = Blv; I = Blv/R; F_từ = BIl = B²l²v/R.\nBước 2: Cân bằng: F = B²l²v/R ⇒ v = FR/(B²l²) = 0,08 × 0,2/(0,4² × 0,5²) = 0,016/0,04 = 0,4 m/s.\nPhương án 0,08 m/s do dùng Bl thay B²l² (0,016/0,2). Phương án 10 m/s do chia cho R thay vì nhân. Phương án 0,2 m/s do dùng B²l thay B²l². Khi đạt v giới hạn, công của lực kéo bằng nhiệt Joule: Fv = I²R."
  },
  {
    "id": "P12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nhiệt Joule sinh ra do từ thông giảm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ thông qua một vòng dây kín điện trở 0,6 Ω giảm đều từ 0,08 Wb xuống 0,02 Wb trong 0,2 s. Nhiệt lượng toả ra trong vòng dây trong thời gian đó là:",
    "options": [
      "0,018 J",
      "0,06 J",
      "0,03 J",
      "0,15 J"
    ],
    "correctIndex": 2,
    "hint": "Tính e = |ΔΦ|/Δt, I = e/R, rồi Q = I²Rt.",
    "explanation": "Bước 1: e = |ΔΦ|/Δt = 0,06/0,2 = 0,3 V; I = e/R = 0,3/0,6 = 0,5 A.\nBước 2: Q = I²Rt = 0,25 × 0,6 × 0,2 = 0,03 J (hay Q = e²t/R = 0,09 × 0,2/0,6).\nPhương án 0,06 J do dùng Q = IRt hoặc e·t (quên một thừa số I). Phương án 0,15 J là công suất e²/R = 0,15 W, chưa nhân thời gian. Phương án 0,018 J do quên chia cho R (e²t). Nhiệt Joule này là phần cơ năng đã chuyển thành điện năng."
  },
  {
    "id": "P12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đơn vị hệ số tự cảm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đơn vị hệ số tự cảm L trong hệ SI là henry (H). Một henry bằng:",
    "options": [
      "1 V/A",
      "1 T/A",
      "1 Wb/A (tương đương 1 V·s/A)",
      "1 Wb·A"
    ],
    "correctIndex": 2,
    "hint": "Từ thông riêng của cuộn dây Φ = LI nên L = Φ/I.",
    "explanation": "Từ Φ = LI suy ra L = Φ/I, đơn vị là vêbe trên ampe: 1 H = 1 Wb/A. Vì 1 Wb = 1 V·s nên 1 H = 1 V·s/A = 1 Ω·s. Phương án Wb·A là tích, sai. Phương án T/A thiếu diện tích. Phương án V/A là đơn vị của điện trở (Ω), không có yếu tố thời gian. Cuộn dây có độ tự cảm lớn khi có nhiều vòng, tiết diện lớn, độ dài ngắn và lõi sắt từ."
  },
  {
    "id": "P12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động tự cảm",
    "category": "application",
    "difficulty": "easy",
    "question": "Cuộn dây có độ tự cảm L = 0,5 H. Dòng điện qua cuộn dây giảm đều từ 2 A xuống 0 trong 0,01 s. Độ lớn suất điện động tự cảm là:",
    "options": [
      "1000 V",
      "100 V",
      "10 V",
      "0,01 V"
    ],
    "correctIndex": 1,
    "hint": "|e_tc| = L|ΔI|/Δt.",
    "explanation": "Bước 1: ΔI = 0 − 2 = −2 A ⇒ |ΔI| = 2 A.\nBước 2: |e| = L|ΔI|/Δt = 0,5 × 2/0,01 = 100 V.\nPhương án 0,01 V do nhân với Δt thay vì chia (0,5 × 2 × 0,01). Phương án 10 V do đổi sai Δt = 0,1 s. Phương án 1000 V do đổi sai Δt = 0,001 s. Ngắt dòng càng nhanh thì suất điện động tự cảm càng lớn, gây tia lửa ở công tắc."
  },
  {
    "id": "P12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Năng lượng từ trường của cuộn dây",
    "category": "application",
    "difficulty": "easy",
    "question": "Cuộn dây có độ tự cảm 0,2 H, dòng điện qua cuộn dây là 3 A. Năng lượng từ trường tích trữ trong cuộn dây là:",
    "options": [
      "0,3 J",
      "0,6 J",
      "1,8 J",
      "0,9 J"
    ],
    "correctIndex": 3,
    "hint": "Năng lượng từ trường của cuộn dây: W = ½LI².",
    "explanation": "Bước 1: W = ½LI².\nBước 2: W = 0,5 × 0,2 × 3² = 0,5 × 0,2 × 9 = 0,9 J.\nPhương án 1,8 J do quên hệ số ½ (LI² = 1,8 J). Phương án 0,3 J do dùng ½LI = 0,5 × 0,2 × 3 (quên bình phương). Phương án 0,6 J do tính LI = 0,6. Năng lượng tỉ lệ với bình phương cường độ dòng điện."
  },
  {
    "id": "P12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số tự cảm của ống dây",
    "category": "application",
    "difficulty": "medium",
    "question": "Ống dây dài 0,5 m, tiết diện 20 cm², gồm 1000 vòng (không lõi). Độ tự cảm của ống dây là: (L = 4π×10⁻⁷·N²S/l)",
    "options": [
      "Khoảng 5,03 mH",
      "Khoảng 2,51 mH",
      "Khoảng 50,3 H",
      "Khoảng 5,03 µH"
    ],
    "correctIndex": 0,
    "hint": "Đổi S = 20 cm² = 2×10⁻³ m²; N² = 10⁶.",
    "explanation": "Bước 1: S = 20 cm² = 2×10⁻³ m².\nBước 2: L = 4π×10⁻⁷ × 10⁶ × 2×10⁻³/0,5 = 4π×10⁻⁷ × 4000 ≈ 5,03×10⁻³ H = 5,03 mH.\nPhương án 5,03 µH do dùng N thay vì N². Phương án 2,51 mH do lấy l = 1 m (quên chia cho 0,5). Phương án 50,3 H do quên đổi diện tích 20 cm² sang m². Cần nhớ L tỉ lệ với bình phương số vòng dây."
  },
  {
    "id": "P12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hiện tượng đèn sáng chậm khi đóng mạch có cuộn cảm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mạch gồm bóng đèn mắc nối tiếp với cuộn dây có độ tự cảm lớn. Khi đóng khoá K, đèn sáng lên từ từ chứ không sáng ngay. Nguyên nhân là:",
    "options": [
      "Đèn cần thời gian để nóng lên",
      "Suất điện động tự cảm ngược chiều làm cường độ dòng điện tăng dần chứ không tăng đột ngột",
      "Cuộn dây có điện trở vô hạn lúc đầu",
      "Nguồn điện chưa kịp cấp điện"
    ],
    "correctIndex": 1,
    "hint": "Dòng điện tăng làm từ thông riêng của cuộn dây tăng, theo Lenz xuất hiện suất điện động chống lại sự tăng.",
    "explanation": "Khi đóng mạch, dòng điện qua cuộn dây tăng từ 0 nên từ thông riêng tăng. Theo định luật Lenz xuất hiện suất điện động tự cảm e = −L ΔI/Δt chống lại sự tăng của dòng điện, nên I tăng dần theo quy luật mũ với hằng số thời gian τ = L/R. Do đó đèn sáng dần. Cuộn dây không có điện trở vô hạn. Nguồn cấp điện tức thời. Thời gian nóng sáng của dây tóc đèn nhỏ hơn nhiều so với hiện tượng này khi L lớn."
  },
  {
    "id": "P12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Biến thiên năng lượng từ trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuộn dây có độ tự cảm 2 mH, dòng điện tăng từ 2 A lên 6 A. Năng lượng từ trường trong cuộn dây tăng thêm:",
    "options": [
      "0,004 J",
      "0,032 J",
      "0,016 J",
      "0,036 J"
    ],
    "correctIndex": 1,
    "hint": "ΔW = ½L(I₂² − I₁²), không phải ½L(ΔI)².",
    "explanation": "Bước 1: W₁ = ½ × 2×10⁻³ × 2² = 4×10⁻³ J; W₂ = ½ × 2×10⁻³ × 6² = 36×10⁻³ J.\nBước 2: ΔW = W₂ − W₁ = 0,036 − 0,004 = 0,032 J.\nPhương án 0,036 J chỉ là W₂ (quên trừ W₁). Phương án 0,016 J do dùng ½L(ΔI)² = ½ × 2×10⁻³ × 16. Phương án 0,004 J chỉ là W₁. Vì W tỉ lệ với I² nên không thể tính ΔW từ ΔI trực tiếp."
  },
  {
    "id": "P12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện trong mạch RL sau một hằng số thời gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch gồm cuộn dây L = 0,5 H nối tiếp điện trở R = 10 Ω, được nối vào nguồn 12 V (bỏ qua điện trở trong). Cường độ dòng điện sau thời gian t = L/R kể từ lúc đóng mạch xấp xỉ là: (I = I∞(1 − e^(−t/τ)), e^(−1) ≈ 0,368)",
    "options": [
      "Khoảng 1,2 A",
      "Khoảng 0,6 A",
      "Khoảng 0,44 A",
      "Khoảng 0,76 A"
    ],
    "correctIndex": 3,
    "hint": "I∞ = E/R; tại t = τ thì I = I∞(1 − e⁻¹).",
    "explanation": "Bước 1: I∞ = E/R = 12/10 = 1,2 A; τ = L/R = 0,5/10 = 0,05 s.\nBước 2: Tại t = τ: I = 1,2 × (1 − 0,368) = 1,2 × 0,632 ≈ 0,76 A (63,2% giá trị cuối).\nPhương án 1,2 A là giá trị cuối (đạt sau thời gian khoảng 5τ). Phương án 0,44 A là 36,8% (1,2 × 0,368), nhầm hệ số e⁻¹ với 1 − e⁻¹. Phương án 0,6 A do lấy một nửa. Hằng số thời gian τ = L/R cho biết dòng điện thiết lập nhanh hay chậm."
  },
  {
    "id": "P12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động tự cảm khi dòng điện biến đổi theo thời gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộn dây L = 0,2 H có dòng điện biến thiên theo thời gian i = 0,4t² (A, t tính bằng giây). Độ lớn suất điện động tự cảm tại thời điểm t = 2 s là:",
    "options": [
      "0,16 V",
      "0,64 V",
      "0,32 V",
      "1,6 V"
    ],
    "correctIndex": 2,
    "hint": "|e| = L·|di/dt| với di/dt là đạo hàm tức thời, không phải tốc độ biến thiên trung bình.",
    "explanation": "Bước 1: di/dt = 0,8t, tại t = 2 s: di/dt = 1,6 A/s.\nBước 2: |e| = L|di/dt| = 0,2 × 1,6 = 0,32 V.\nPhương án 0,16 V do dùng tốc độ biến thiên trung bình trong 2 s (i = 1,6 A sau 2 s ⇒ 0,8 A/s). Phương án 0,64 V do nhân đôi sai. Phương án 1,6 V do quên nhân hệ số tự cảm L. Tại từng thời điểm phải dùng đạo hàm tức thời."
  },
  {
    "id": "P12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mật độ năng lượng từ trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mật độ năng lượng từ trường (năng lượng trên một đơn vị thể tích) trong một vùng có cảm ứng từ B = 0,5 T (chân không) là w = B²/(2μ₀). Giá trị đó xấp xỉ là: (μ₀ = 4π×10⁻⁷ T·m/A)",
    "options": [
      "1,99×10⁵ J/m³",
      "9,95×10⁴ J/m³",
      "3,98×10⁵ J/m³",
      "4,97×10⁴ J/m³"
    ],
    "correctIndex": 1,
    "hint": "Tính B² = 0,25 rồi chia cho 2μ₀ = 2,513×10⁻⁶.",
    "explanation": "Bước 1: B² = 0,25 T²; 2μ₀ = 2 × 1,2566×10⁻⁶ = 2,513×10⁻⁶.\nBước 2: w = 0,25/2,513×10⁻⁶ ≈ 9,95×10⁴ J/m³.\nPhương án 1,99×10⁵ J/m³ do quên hệ số 2 (B²/μ₀). Phương án 3,98×10⁵ do tính B/μ₀ (đó là cường độ từ trường H, đơn vị A/m, không phải mật độ năng lượng). Phương án 4,97×10⁴ do chia cho 4μ₀. Mật độ năng lượng này cho biết 1 m³ từ trường 0,5 T chứa khoảng 100 kJ."
  },
  {
    "id": "P12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Năng lượng giải phóng khi ngắt mạch cuộn cảm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuộn dây L = 1 H (điện trở thuần không đáng kể) có dòng điện 2 A. Ngắt nguồn và đồng thời nối cuộn dây với một điện trở 100 Ω. Tổng nhiệt lượng toả ra trên điện trở cho đến khi dòng điện tắt hẳn là:",
    "options": [
      "2 J",
      "200 J",
      "4 J",
      "1 J"
    ],
    "correctIndex": 0,
    "hint": "Toàn bộ năng lượng từ trường W = ½LI² chuyển thành nhiệt trên điện trở.",
    "explanation": "Bước 1: Năng lượng từ trường ban đầu W = ½LI² = 0,5 × 1 × 2² = 2 J.\nBước 2: Khi dòng điện suy giảm về 0 qua điện trở, toàn bộ W biến thành nhiệt: Q = 2 J, không phụ thuộc giá trị R.\nPhương án 4 J do quên hệ số ½. Phương án 1 J do dùng ½LI. Phương án 200 J là hiệu điện thế ban đầu trên điện trở U = IR = 200 V (đơn vị V, không phải J). Giá trị R chỉ quyết định tốc độ tắt dòng (τ = L/R = 0,01 s)."
  },
  {
    "id": "P12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chiết suất và tốc độ ánh sáng",
    "category": "application",
    "difficulty": "easy",
    "question": "Thuỷ tinh có chiết suất n = 1,5. Tốc độ ánh sáng trong thuỷ tinh là (c = 3×10⁸ m/s):",
    "options": [
      "1,5×10⁸ m/s",
      "3×10⁸ m/s",
      "2×10⁸ m/s",
      "4,5×10⁸ m/s"
    ],
    "correctIndex": 2,
    "hint": "n = c/v nên v = c/n.",
    "explanation": "Bước 1: n = c/v ⇒ v = c/n.\nBước 2: v = 3×10⁸/1,5 = 2×10⁸ m/s.\nPhương án 4,5×10⁸ m/s do nhân c với n, vượt quá tốc độ ánh sáng trong chân không (không thể xảy ra). Phương án 1,5×10⁸ m/s do chia cho 2. Phương án 3×10⁸ m/s là tốc độ trong chân không. Chiết suất của môi trường luôn n ≥ 1 và ánh sáng chậm hơn trong môi trường vật chất."
  },
  {
    "id": "P12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc xạ vào môi trường chiết quang hơn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tia sáng truyền từ không khí vào nước (n = 1,33) với góc tới i > 0. Tia khúc xạ so với pháp tuyến sẽ:",
    "options": [
      "Bị phản xạ toàn phần",
      "Lệch ra xa pháp tuyến hơn (r > i)",
      "Không lệch (r = i)",
      "Lệch lại gần pháp tuyến hơn (r < i)"
    ],
    "correctIndex": 3,
    "hint": "n₁sin i = n₂sin r với n₂ > n₁.",
    "explanation": "Theo định luật khúc xạ n₁sin i = n₂sin r. Khi n₂ = 1,33 > n₁ = 1 thì sin r < sin i nên r < i: tia khúc xạ bị bẻ lại gần pháp tuyến. Ánh sáng đi từ môi trường chiết quang kém sang chiết quang hơn luôn khúc xạ và không thể xảy ra phản xạ toàn phần. Phương án 'ra xa pháp tuyến' đúng với chiều ngược lại (nước ra không khí). Chỉ khi i = 0 tia mới truyền thẳng."
  },
  {
    "id": "P12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điều kiện phản xạ toàn phần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng phản xạ toàn phần chỉ xảy ra khi:",
    "options": [
      "Góc tới nhỏ hơn góc giới hạn",
      "Hai môi trường có cùng chiết suất",
      "Ánh sáng đi từ môi trường chiết quang hơn sang môi trường chiết quang kém hơn và góc tới lớn hơn hoặc bằng góc giới hạn",
      "Ánh sáng đi từ môi trường chiết quang kém sang môi trường chiết quang hơn"
    ],
    "correctIndex": 2,
    "hint": "Cần cả hai điều kiện: chiều truyền (n₁ > n₂) và góc tới i ≥ i_gh.",
    "explanation": "Phản xạ toàn phần chỉ xảy ra khi (1) ánh sáng truyền từ môi trường có chiết suất lớn hơn sang môi trường có chiết suất nhỏ hơn (n₁ > n₂), và (2) góc tới i ≥ i_gh với sin i_gh = n₂/n₁. Chiều ngược lại luôn có tia khúc xạ. Nếu i < i_gh thì có đồng thời tia khúc xạ và tia phản xạ một phần. Nếu hai môi trường cùng chiết suất thì ánh sáng truyền thẳng, không phản xạ toàn phần."
  },
  {
    "id": "P12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tính góc khúc xạ",
    "category": "application",
    "difficulty": "medium",
    "question": "Tia sáng truyền từ không khí vào nước (n = 1,33) với góc tới 45°. Góc khúc xạ xấp xỉ là:",
    "options": [
      "33,8°",
      "45°",
      "32,1°",
      "70,1°"
    ],
    "correctIndex": 2,
    "hint": "sin r = n₁sin i/n₂ = sin45°/1,33.",
    "explanation": "Bước 1: sin r = sin45°/1,33 = 0,7071/1,33 ≈ 0,5316.\nBước 2: r = arcsin(0,5316) ≈ 32,1°.\nPhương án 70,1° do nhân với 1,33 thay vì chia (0,7071 × 1,33 = 0,9405). Phương án 33,8° do chia trực tiếp góc 45°/1,33 (không được chia góc, phải chia sin). Phương án 45° do cho rằng tia không bị lệch. Tia khúc xạ lệch lại gần pháp tuyến (r < i)."
  },
  {
    "id": "P12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Góc giới hạn thuỷ tinh - không khí",
    "category": "application",
    "difficulty": "medium",
    "question": "Góc giới hạn phản xạ toàn phần của thuỷ tinh có chiết suất 1,5 khi ánh sáng đi từ thuỷ tinh ra không khí là:",
    "options": [
      "Khoảng 41,8°",
      "Khoảng 48,8°",
      "Khoảng 56,3°",
      "Khoảng 48,2°"
    ],
    "correctIndex": 0,
    "hint": "sin i_gh = n₂/n₁ = 1/1,5.",
    "explanation": "Bước 1: sin i_gh = 1/1,5 ≈ 0,6667.\nBước 2: i_gh = arcsin(0,6667) ≈ 41,8°.\nPhương án 48,2° là góc phụ (90° − 41,8°). Phương án 48,8° là góc giới hạn của nước (n = 1,33), không phải thuỷ tinh. Phương án 56,3° là arctan 1,5 (góc Brewster), nhầm lẫn khái niệm. Chiết suất càng lớn thì góc giới hạn càng nhỏ, nên kim cương (n ≈ 2,42, i_gh ≈ 24,4°) dễ có phản xạ toàn phần nên lấp lánh."
  },
  {
    "id": "P12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Độ sâu biểu kiến của bể nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Bể nước (n = 1,33) có độ sâu thực 1,2 m. Người nhìn gần thẳng đứng từ trên xuống thấy đáy bể ở độ sâu biểu kiến khoảng:",
    "options": [
      "1,60 m",
      "1,20 m",
      "0,50 m",
      "0,90 m"
    ],
    "correctIndex": 3,
    "hint": "Với góc nhìn nhỏ, độ sâu biểu kiến h′ = h/n.",
    "explanation": "Bước 1: Với tia gần pháp tuyến, h′ = h/n.\nBước 2: h′ = 1,2/1,33 ≈ 0,90 m.\nPhương án 1,60 m do nhân (h × n). Phương án 1,20 m do cho rằng không có hiện tượng khúc xạ. Phương án 0,50 m không có cơ sở tính toán. Vì vậy bể bơi trông nông hơn thực tế, gây nguy hiểm cho người không biết bơi."
  },
  {
    "id": "P12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Sợi quang",
    "category": "application",
    "difficulty": "medium",
    "question": "Sợi quang có lõi chiết suất n₁ = 1,5 và vỏ chiết suất n₂ = 1,4. Để ánh sáng bị phản xạ toàn phần liên tiếp trên mặt phân cách lõi - vỏ, góc tới trên mặt phân cách phải thoả mãn:",
    "options": [
      "i ≤ khoảng 69°",
      "i ≥ khoảng 21°",
      "i ≥ khoảng 41,8°",
      "i ≥ khoảng 69°"
    ],
    "correctIndex": 3,
    "hint": "sin i_gh = n₂/n₁ = 1,4/1,5.",
    "explanation": "Bước 1: sin i_gh = n₂/n₁ = 1,4/1,5 ≈ 0,9333.\nBước 2: i_gh = arcsin(0,9333) ≈ 69°; muốn phản xạ toàn phần cần i ≥ 69°.\nPhương án 'i ≤ 69°' đảo chiều bất đẳng thức. Phương án 21° là góc phụ. Phương án 41,8° là góc giới hạn thuỷ tinh - không khí (n = 1,5 và 1). Trong thực tế vỏ sợi quang có chiết suất rất gần chiết suất lõi để tia đi gần song song với trục mới bị phản xạ toàn phần, giúp truyền tín hiệu đi xa."
  },
  {
    "id": "P12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Lăng kính phản xạ toàn phần trong nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lăng kính thuỷ tinh (n = 1,5) tiết diện tam giác vuông cân, tia sáng vuông góc với mặt bên rồi tới mặt huyền với góc tới 45°. Trong không khí tia bị phản xạ toàn phần. Khi nhúng lăng kính vào nước (n = 1,33), điều gì xảy ra ở mặt huyền?",
    "options": [
      "Vẫn phản xạ toàn phần vì 45° lớn hơn góc giới hạn thuỷ tinh - không khí",
      "Tia bị hấp thụ hoàn toàn",
      "Tia truyền thẳng không đổi hướng",
      "Tia khúc xạ ra nước, không còn phản xạ toàn phần vì góc giới hạn (≈ 62,5°) lớn hơn 45°"
    ],
    "correctIndex": 3,
    "hint": "Trong nước, sin i_gh = n_nước/n_thuỷ tinh = 1,33/1,5.",
    "explanation": "Trong không khí: sin i_gh = 1/1,5 ⇒ i_gh ≈ 41,8° < 45° nên phản xạ toàn phần. Trong nước: sin i_gh = 1,33/1,5 ≈ 0,8867 ⇒ i_gh ≈ 62,5° > 45°, góc tới 45° nhỏ hơn góc giới hạn nên không còn phản xạ toàn phần, một phần ánh sáng khúc xạ ra nước. Phương án 'vẫn phản xạ toàn phần' dùng nhầm góc giới hạn của môi trường cũ. Tia không thể truyền thẳng vì i = 45° ≠ 0. Không có hiện tượng hấp thụ hoàn toàn."
  },
  {
    "id": "P12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Độ dịch ngang qua bản mặt song song",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tia sáng tới bản thuỷ tinh mặt song song dày 6 cm (n = 1,5) với góc tới 60°. Độ dịch ngang của tia ló so với tia tới là d = e·sin(i − r)/cos r. Giá trị d xấp xỉ:",
    "options": [
      "1,54 cm",
      "5,20 cm",
      "3,08 cm",
      "2,51 cm"
    ],
    "correctIndex": 2,
    "hint": "Tính r từ sin r = sin60°/1,5, rồi thay vào công thức d.",
    "explanation": "Bước 1: sin r = 0,866/1,5 = 0,5774 ⇒ r ≈ 35,26°; cos r ≈ 0,8165.\nBước 2: i − r = 60° − 35,26° = 24,74° ⇒ sin(24,74°) ≈ 0,4185.\nBước 3: d = 6 × 0,4185/0,8165 ≈ 3,08 cm.\nPhương án 2,51 cm do quên chia cho cos r (6 × 0,4185). Phương án 5,20 cm do lấy e·sin i (6 × 0,866). Phương án 1,54 cm là một nửa kết quả đúng. Tia ló song song với tia tới nhưng bị dịch ngang."
  },
  {
    "id": "P12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Vòng sáng trên mặt nước từ nguồn dưới đáy",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một nguồn sáng điểm đặt ở đáy bể nước sâu 1 m (n = 1,33). Ánh sáng thoát ra khỏi mặt nước tạo thành một vòng tròn sáng trên mặt nước. Bán kính vòng tròn xấp xỉ là:",
    "options": [
      "0,88 m",
      "1,33 m",
      "0,75 m",
      "1,14 m"
    ],
    "correctIndex": 3,
    "hint": "Tia ở mép vòng tròn có góc tới bằng góc giới hạn: R = h·tan i_gh với sin i_gh = 1/n.",
    "explanation": "Bước 1: sin i_gh = 1/1,33 ≈ 0,7519 ⇒ i_gh ≈ 48,75°, tan i_gh ≈ 1,14.\nBước 2: R = h tan i_gh = 1 × 1,14 ≈ 1,14 m (tương đương R = h/√(n² − 1) = 1/√0,769 ≈ 1,14 m).\nPhương án 0,88 m do dùng h√(n² − 1). Phương án 1,33 m là chiết suất, không phải độ dài. Phương án 0,75 m là sin i_gh. Các tia có góc tới lớn hơn i_gh bị phản xạ toàn phần quay lại nước nên không ra ngoài."
  },
  {
    "id": "P12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: lực từ trên dây dẫn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đoạn dây dài 0,5 m, dòng điện 4 A, đặt vuông góc với từ trường đều B = 0,3 T. Lực từ tác dụng lên dây là:",
    "options": [
      "2,4 N",
      "6 N",
      "0,6 N",
      "0,15 N"
    ],
    "correctIndex": 2,
    "hint": "F = BIl sinα với α = 90°.",
    "explanation": "F = BIl sin90° = 0,3 × 4 × 0,5 = 0,6 N.\nPhương án 0,15 N do chia thay vì nhân (0,3 × 0,5). Phương án 2,4 N do nhầm l = 2 m. Phương án 6 N do sai bậc 10. Hướng lực xác định bằng quy tắc bàn tay trái, vuông góc cả với dây và với B. Kiểm tra đơn vị: T·A·m = N, nên kết quả 0,6 N có đúng đơn vị của lực và độ lớn hợp lí cho dây dài 0,5 m."
  },
  {
    "id": "P12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: từ thông qua khung",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khung dây phẳng diện tích 0,04 m² đặt trong từ trường đều B = 0,5 T, góc giữa pháp tuyến khung và B là 60°. Từ thông qua khung là:",
    "options": [
      "0,017 Wb",
      "0,04 Wb",
      "0,01 Wb",
      "0,02 Wb"
    ],
    "correctIndex": 2,
    "hint": "Φ = BS cosα, cos60° = 0,5.",
    "explanation": "Φ = BS cosα = 0,5 × 0,04 × cos60° = 0,02 × 0,5 = 0,01 Wb.\nPhương án 0,02 Wb do bỏ cosα. Phương án 0,017 Wb do dùng sin60° thay vì cos60° (0,02 × 0,866). Phương án 0,04 Wb do nhân sai. Góc α là góc giữa pháp tuyến và véc-tơ B, nên khi mặt phẳng khung vuông góc B thì α = 0 và Φ cực đại."
  },
  {
    "id": "P12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: ống dây",
    "category": "exam",
    "difficulty": "easy",
    "question": "Ống dây dài có 2000 vòng/m, dòng điện 1 A. Cảm ứng từ trong lòng ống dây (không lõi) là:",
    "options": [
      "Khoảng 4,0×10⁻⁴ T",
      "Khoảng 1,26×10⁻³ T",
      "Khoảng 2,51×10⁻⁶ T",
      "Khoảng 2,51×10⁻³ T"
    ],
    "correctIndex": 3,
    "hint": "B = μ₀nI với μ₀ = 4π×10⁻⁷.",
    "explanation": "B = 4π×10⁻⁷ × 2000 × 1 = 2,513×10⁻³ T.\nPhương án 1,26×10⁻³ T do dùng n = 1000. Phương án 4,0×10⁻⁴ T không có cơ sở (nhầm hệ số). Phương án 2,51×10⁻⁶ T do sai bậc 10³. Từ trường trong ống dây dài tỉ lệ thuận với mật độ vòng dây và cường độ dòng điện. Khi đề đã cho n = 2000 vòng/m thì không cần chia thêm cho chiều dài; chỉ khi đề cho tổng số vòng N và chiều dài l mới phải tính n = N/l."
  },
  {
    "id": "P12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: bán kính quỹ đạo electron",
    "category": "exam",
    "difficulty": "medium",
    "question": "Electron bay với tốc độ 3×10⁶ m/s vuông góc vào từ trường đều B = 2×10⁻³ T. Bán kính quỹ đạo là (m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C):",
    "options": [
      "Khoảng 8,5 mm",
      "Khoảng 4,3 mm",
      "Khoảng 17 mm",
      "Khoảng 0,85 mm"
    ],
    "correctIndex": 0,
    "hint": "Lực Lorentz là lực hướng tâm nên r = mv/(eB).",
    "explanation": "Bước 1: r = mv/(eB) = 9,1×10⁻³¹ × 3×10⁶/(1,6×10⁻¹⁹ × 2×10⁻³).\nBước 2: Tử số = 2,73×10⁻²⁴; mẫu số = 3,2×10⁻²² ⇒ r ≈ 8,53×10⁻³ m ≈ 8,5 mm.\nPhương án 17 mm do nhân đôi (dùng B = 10⁻³ T). Phương án 0,85 mm do sai bậc 10. Phương án 4,3 mm do chia đôi. Bán kính tỉ lệ thuận với tốc độ và tỉ lệ nghịch với B."
  },
  {
    "id": "P12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: suất điện động cảm ứng trong ống dây",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ống dây 100 vòng, mỗi vòng có diện tích 20 cm², đặt có trục song song với đường sức từ. Cảm ứng từ giảm đều từ 0,5 T xuống 0,1 T trong 0,02 s. Độ lớn suất điện động cảm ứng trong ống dây là:",
    "options": [
      "40 V",
      "0,04 V",
      "2 V",
      "4 V"
    ],
    "correctIndex": 3,
    "hint": "|e| = N·S·|ΔB|/Δt, đổi S = 20 cm² = 2×10⁻³ m².",
    "explanation": "Bước 1: |ΔB| = 0,4 T; S = 2×10⁻³ m².\nBước 2: |e| = N·S·|ΔB|/Δt = 100 × 2×10⁻³ × 0,4/0,02 = 0,08/0,02 = 4 V.\nPhương án 0,04 V do quên nhân N hoặc sai bậc 10. Phương án 40 V do đổi sai diện tích (20 cm² = 2×10⁻² m²). Phương án 2 V do dùng ΔB = 0,2 T. Chú ý đổi cm² sang m²: 1 cm² = 10⁻⁴ m²."
  },
  {
    "id": "P12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: suất điện động tự cảm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cuộn dây có L = 0,1 H, dòng điện tăng đều từ 0 đến 5 A trong 0,05 s. Độ lớn suất điện động tự cảm là:",
    "options": [
      "10 V",
      "0,5 V",
      "1 V",
      "0,25 V"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức suất điện động tự cảm |e| = L·ΔI/Δt.",
    "explanation": "|e| = L·ΔI/Δt = 0,1 × 5/0,05 = 10 V.\nPhương án 0,25 V do nhân (0,1 × 5 × 0,05). Phương án 0,5 V do quên chia cho Δt (chỉ lấy L·ΔI = 0,5). Phương án 1 V do đổi sai Δt = 0,5 s. Khi dòng điện tăng, suất điện động tự cảm có chiều ngược với dòng điện, chống lại sự tăng."
  },
  {
    "id": "P12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: từ trường của dòng điện thẳng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dòng điện thẳng dài 20 A. Cảm ứng từ tại điểm cách dây 4 cm là:",
    "options": [
      "8×10⁻⁶ T",
      "5×10⁻⁴ T",
      "1×10⁻⁵ T",
      "1×10⁻⁴ T"
    ],
    "correctIndex": 3,
    "hint": "B = 2×10⁻⁷·I/r với r = 0,04 m.",
    "explanation": "B = 2×10⁻⁷ × 20/0,04 = 2×10⁻⁷ × 500 = 1×10⁻⁴ T.\nPhương án 1×10⁻⁵ T do đổi sai r = 0,4 m. Phương án 8×10⁻⁶ T do dùng r = 0,5 m hoặc nhầm hệ số. Phương án 5×10⁻⁴ T do sai bậc. Từ trường giảm tỉ lệ nghịch với khoảng cách và có đường sức là các đường tròn đồng tâm quanh dây."
  },
  {
    "id": "P12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: tốc độ rơi giới hạn của thanh trong từ trường",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thanh dẫn khối lượng 0,1 kg, dài 0,5 m trượt không ma sát dọc theo hai ray thẳng đứng nối với điện trở R = 0,2 Ω, trong từ trường đều nằm ngang B = 0,4 T vuông góc mặt phẳng ray. Tốc độ rơi giới hạn của thanh là (g = 10 m/s², bỏ qua điện trở khác):",
    "options": [
      "0,5 m/s",
      "5 m/s",
      "1,25 m/s",
      "50 m/s"
    ],
    "correctIndex": 1,
    "hint": "Cân bằng lực: mg = B²l²v/R ⇒ v = mgR/(B²l²).",
    "explanation": "Bước 1: Lực từ F = BIl = B²l²v/R; cân bằng trọng lực: mg = B²l²v/R.\nBước 2: v = mgR/(B²l²) = 0,1 × 10 × 0,2/(0,4² × 0,5²) = 0,2/0,04 = 5 m/s.\nPhương án 0,5 m/s do sai bậc 10. Phương án 50 m/s do chia cho R (thay vì nhân). Phương án 1,25 m/s do dùng B² mà quên l² (0,2/0,16). Ở tốc độ này công suất trọng lực mgv = 5 W bằng nhiệt Joule I²R."
  },
  {
    "id": "P12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: suất điện động hiệu dụng của máy phát",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khung dây 100 vòng, diện tích 0,015 m², quay đều với tốc độ 1200 vòng/phút trong từ trường đều B = 0,2 T (trục quay vuông góc B). Suất điện động hiệu dụng của máy phát xấp xỉ là:",
    "options": [
      "18,8 V",
      "37,7 V",
      "26,7 V",
      "53,3 V"
    ],
    "correctIndex": 2,
    "hint": "ω = 2πn (n vòng/s); e₀ = NBSω; E = e₀/√2.",
    "explanation": "Bước 1: n = 1200/60 = 20 vòng/s ⇒ ω = 2π × 20 ≈ 125,7 rad/s.\nBước 2: e₀ = NBSω = 100 × 0,2 × 0,015 × 125,7 ≈ 37,7 V.\nBước 3: E = e₀/√2 ≈ 37,7/1,414 ≈ 26,7 V.\nPhương án 37,7 V là giá trị cực đại. Phương án 53,3 V do nhân √2 thay vì chia. Phương án 18,8 V do chia 2 thay vì √2. Hiệu dụng là giá trị gây cùng hiệu ứng nhiệt như dòng không đổi."
  },
  {
    "id": "P12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: nhiệt toả ra khi kéo khung ra khỏi từ trường",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khung dây vuông cạnh 10 cm, điện trở 0,5 Ω, được kéo đều với tốc độ 2 m/s ra khỏi vùng từ trường đều B = 0,5 T (đường sức vuông góc mặt phẳng khung, một cạnh luôn vuông góc phương chuyển động). Nhiệt lượng toả ra trong khung trong quá trình rời hẳn từ trường là:",
    "options": [
      "2,0×10⁻² J",
      "1,0×10⁻³ J",
      "0,1 J",
      "2,0×10⁻³ J"
    ],
    "correctIndex": 1,
    "hint": "e = Bav; I = e/R; thời gian rời t = a/v; Q = I²Rt.",
    "explanation": "Bước 1: e = Bav = 0,5 × 0,1 × 2 = 0,1 V; I = e/R = 0,1/0,5 = 0,2 A.\nBước 2: Thời gian rời t = a/v = 0,1/2 = 0,05 s.\nBước 3: Q = I²Rt = 0,04 × 0,5 × 0,05 = 1,0×10⁻³ J.\nPhương án 2,0×10⁻³ J do dùng t = 0,1 s. Phương án 2,0×10⁻² J là công suất I²R = 0,02 W chưa nhân thời gian. Phương án 0,1 J là giá trị suất điện động (V). Nhiệt này bằng công của lực kéo chống lại lực từ."
  },
  {
    "id": "P12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Số proton và neutron từ kí hiệu hạt nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hạt nhân carbon-14 có kí hiệu ¹⁴₆C. Số proton và số neutron của hạt nhân này lần lượt là:",
    "options": [
      "14 proton và 6 neutron",
      "8 proton và 6 neutron",
      "6 proton và 8 neutron",
      "6 proton và 14 neutron"
    ],
    "correctIndex": 2,
    "hint": "Kí hiệu ᴬ_Z X: Z là số proton, A là số nucleon, số neutron N = A − Z.",
    "explanation": "Với ¹⁴₆C: số proton Z = 6 (số dưới); số khối A = 14 (số trên) nên số neutron N = A − Z = 14 − 6 = 8.\nPhương án '8 proton và 6 neutron' đảo vai trò của Z và N. Phương án '6 proton và 14 neutron' nhầm A với số neutron. Phương án '14 proton và 6 neutron' nhầm số khối với số proton. Nhớ: A = Z + N, nên N = A − Z."
  },
  {
    "id": "P12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm đồng vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cặp hạt nhân nào sau đây là hai đồng vị của cùng một nguyên tố?",
    "options": [
      "¹³₆C và ¹⁴₇N",
      "¹⁴₆C và ¹⁴₇N",
      "¹²₆C và ¹⁶₈O",
      "¹²₆C và ¹⁴₆C"
    ],
    "correctIndex": 3,
    "hint": "Đồng vị có cùng số proton Z nhưng khác số khối A (khác số neutron).",
    "explanation": "Đồng vị là các hạt nhân cùng Z (cùng nguyên tố hoá học) nhưng khác A. ¹²₆C và ¹⁴₆C cùng Z = 6, A khác nhau nên là đồng vị. ¹⁴₆C và ¹⁴₇N có cùng A = 14 nhưng khác Z, gọi là đồng khối (isobar). ¹³₆C và ¹⁴₇N có cùng số neutron N = 7 (đồng neutron). ¹²₆C và ¹⁶₈O khác nguyên tố, không phải đồng vị. Các đồng vị có tính chất hoá học giống nhau nhưng tính chất hạt nhân khác nhau."
  },
  {
    "id": "P12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Số neutron trong hạt nhân uranium-235",
    "category": "application",
    "difficulty": "easy",
    "question": "Hạt nhân uranium-235 có kí hiệu ²³⁵₉₂U. Số neutron trong hạt nhân là:",
    "options": [
      "327",
      "235",
      "143",
      "92"
    ],
    "correctIndex": 2,
    "hint": "Số neutron N = A − Z (số khối trừ số proton).",
    "explanation": "Bước 1: A = 235, Z = 92.\nBước 2: N = A − Z = 235 − 92 = 143 neutron.\nPhương án 92 là số proton. Phương án 235 là tổng số nucleon (số khối). Phương án 327 do cộng A với Z (235 + 92). Hạt nhân có điện tích +92e và khối lượng xấp xỉ 235 u. Tỉ số N/Z = 143/92 ≈ 1,55 cho thấy hạt nhân nặng cần nhiều neutron hơn proton để lực hạt nhân thắng được lực đẩy tĩnh điện giữa các proton."
  },
  {
    "id": "P12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bán kính hạt nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Bán kính hạt nhân tính gần đúng theo R = 1,2×10⁻¹⁵·A^(1/3) m. Hạt nhân có số khối A = 64 có bán kính xấp xỉ:",
    "options": [
      "4,8×10⁻¹⁵ m",
      "2,4×10⁻¹⁵ m",
      "9,6×10⁻¹⁵ m",
      "7,68×10⁻¹⁴ m"
    ],
    "correctIndex": 0,
    "hint": "Tính căn bậc ba của 64 trước.",
    "explanation": "Bước 1: 64^(1/3) = 4.\nBước 2: R = 1,2×10⁻¹⁵ × 4 = 4,8×10⁻¹⁵ m = 4,8 fm.\nPhương án 9,6×10⁻¹⁵ m do dùng căn bậc hai (√64 = 8). Phương án 7,68×10⁻¹⁴ m do nhân trực tiếp với A = 64 (quên căn bậc ba). Phương án 2,4×10⁻¹⁵ m ứng với A = 8. Bán kính tăng chậm theo A vì thể tích hạt nhân tỉ lệ với A."
  },
  {
    "id": "P12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm neutron trong một lượng natri-23",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu neutron trong 2,3 g natri ²³₁₁Na? Cho N_A = 6,02×10²³ mol⁻¹, khối lượng mol của ²³Na là 23 g/mol.",
    "options": [
      "7,22×10²³",
      "6,62×10²³",
      "1,39×10²⁴",
      "6,02×10²²"
    ],
    "correctIndex": 0,
    "hint": "Tính số hạt nhân Na trước, rồi nhân với số neutron của mỗi hạt nhân (A − Z).",
    "explanation": "Bước 1: n = 2,3/23 = 0,1 mol ⇒ số hạt nhân N = 0,1 × 6,02×10²³ = 6,02×10²².\nBước 2: Mỗi hạt nhân có 23 − 11 = 12 neutron.\nBước 3: Số neutron = 12 × 6,02×10²² ≈ 7,22×10²³.\nPhương án 6,62×10²³ là số proton (11 × 6,02×10²²). Phương án 6,02×10²² chỉ là số hạt nhân. Phương án 1,39×10²⁴ là tổng số nucleon (23 × 6,02×10²²)."
  },
  {
    "id": "P12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Mật độ khối lượng của hạt nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Coi hạt nhân là hình cầu bán kính R = 1,2×10⁻¹⁵A^(1/3) m, khối lượng ≈ A·u với u = 1,66×10⁻²⁷ kg. Khối lượng riêng của vật chất hạt nhân xấp xỉ là:",
    "options": [
      "2,3×10¹⁴ kg/m³",
      "2,3×10¹⁷ kg/m³",
      "1,0×10³ kg/m³",
      "3,1×10¹⁷ kg/m³"
    ],
    "correctIndex": 1,
    "hint": "ρ = m/V = A·u/((4/3)πR³); A triệt tiêu.",
    "explanation": "Bước 1: V = (4/3)πR³ = (4/3)π(1,2×10⁻¹⁵)³A = 7,24×10⁻⁴⁵·A m³.\nBước 2: ρ = A × 1,66×10⁻²⁷/(7,24×10⁻⁴⁵A) ≈ 2,3×10¹⁷ kg/m³, không phụ thuộc A.\nSo mọi hạt nhân đều có cùng mật độ cực lớn (khoảng 230 triệu tấn trên một cm³). Phương án 1,0×10³ kg/m³ là khối lượng riêng của nước. Phương án 2,3×10¹⁴ kg/m³ sai bậc 10³. Phương án 3,1×10¹⁷ kg/m³ do quên hệ số 4/3 (dùng thể tích πR³)."
  },
  {
    "id": "P12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đặc điểm của lực hạt nhân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đặc điểm nào sau đây đúng với lực hạt nhân (lực tương tác mạnh) giữa các nucleon?",
    "options": [
      "Là lực hấp dẫn giữa các nucleon",
      "Là lực tĩnh điện, tỉ lệ nghịch với bình phương khoảng cách",
      "Rất mạnh, tầm tác dụng ngắn cỡ 10⁻¹⁵ m và không phụ thuộc vào điện tích",
      "Chỉ tác dụng giữa proton với proton"
    ],
    "correctIndex": 2,
    "hint": "Lực hạt nhân phải thắng được lực đẩy tĩnh điện giữa các proton trong hạt nhân.",
    "explanation": "Lực hạt nhân giữ các nucleon trong hạt nhân là lực rất mạnh (mạnh hơn lực tĩnh điện cỡ 100 lần ở khoảng cách 1 fm), có tầm ngắn cỡ 10⁻¹⁵ m (ra ngoài khoảng này giảm rất nhanh) và không phụ thuộc điện tích: giữa p - p, n - n, p - n giống nhau. Nó không phải lực tĩnh điện (lực đẩy giữa các proton) cũng không phải lực hấp dẫn (quá yếu, cỡ 10⁻³⁶ lần). Phương án 'chỉ giữa proton' sai vì neutron cũng chịu lực hạt nhân."
  },
  {
    "id": "P12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định hạt nhân từ số khối và hiệu số neutron - proton",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hạt nhân X có số khối A = 56 và số neutron nhiều hơn số proton 4 hạt. Số proton của hạt nhân X là:",
    "options": [
      "30",
      "24",
      "26",
      "28"
    ],
    "correctIndex": 2,
    "hint": "Lập hệ: Z + N = 56 và N − Z = 4.",
    "explanation": "Bước 1: Z + N = 56 và N − Z = 4.\nBước 2: Cộng hai phương trình: 2N = 60 ⇒ N = 30; suy ra Z = 56 − 30 = 26 (hạt nhân sắt ⁵⁶₂₆Fe).\nPhương án 30 là số neutron. Phương án 28 là A/2 (trường hợp N = Z). Phương án 24 do tính Z = N − 6 hoặc nhầm dấu hiệu số. Kiểm tra: N − Z = 30 − 26 = 4 ✓."
  },
  {
    "id": "P12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt đồng neutron, đồng khối, đồng vị",
    "category": "theory",
    "difficulty": "hard",
    "question": "Cặp hạt nhân nào dưới đây có cùng số neutron (gọi là các hạt nhân đồng neutron)?",
    "options": [
      "¹²₆C và ¹³₆C",
      "¹²₆C và ¹⁶₈O",
      "¹³₆C và ¹⁴₇N",
      "¹⁴₆C và ¹⁴₇N"
    ],
    "correctIndex": 2,
    "hint": "Tính N = A − Z cho từng hạt nhân.",
    "explanation": "¹³₆C: N = 13 − 6 = 7; ¹⁴₇N: N = 14 − 7 = 7 ⇒ cùng số neutron (đồng neutron). ¹⁴₆C có N = 8 còn ¹⁴₇N có N = 7: chúng cùng A nên là đồng khối (isobar), không phải đồng neutron. ¹²₆C (N = 6) và ¹³₆C (N = 7) cùng Z nên là đồng vị. ¹²₆C (N = 6) và ¹⁶₈O (N = 8) khác cả ba đại lượng. Cần phân biệt: cùng Z là đồng vị, cùng A là đồng khối, cùng N là đồng neutron."
  },
  {
    "id": "P12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Lực đẩy tĩnh điện giữa hai proton trong hạt nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai proton trong một hạt nhân cách nhau 2×10⁻¹⁵ m. Cho k = 9×10⁹ N·m²/C², e = 1,6×10⁻¹⁹ C. Độ lớn lực đẩy tĩnh điện giữa chúng xấp xỉ:",
    "options": [
      "14,4 N",
      "57,6 N",
      "1,15×10⁻¹³ N",
      "115 N"
    ],
    "correctIndex": 1,
    "hint": "F = k·e²/r² (nhớ bình phương khoảng cách).",
    "explanation": "Bước 1: e² = 2,56×10⁻³⁸ C²; r² = 4×10⁻³⁰ m².\nBước 2: F = 9×10⁹ × 2,56×10⁻³⁸/(4×10⁻³⁰) = 2,304×10⁻²⁸/(4×10⁻³⁰) = 57,6 N.\nPhương án 14,4 N do dùng r = 4 fm. Phương án 115 N do dùng r = 1,41 fm hoặc nhầm hệ số 2. Phương án 1,15×10⁻¹³ N do không bình phương r (k e²/r). Lực đẩy lớn cỡ 58 N giữa hai hạt nhẹ đòi hỏi lực hạt nhân còn mạnh hơn để giữ hạt nhân bền."
  },
  {
    "id": "P12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Độ hụt khối của He-4",
    "category": "application",
    "difficulty": "easy",
    "question": "Hạt nhân ⁴₂He có khối lượng 4,0015 u. Cho m_p = 1,0073 u, m_n = 1,0087 u. Độ hụt khối của hạt nhân helium là:",
    "options": [
      "0,0610 u",
      "0,0305 kg",
      "4,0305 u",
      "0,0305 u"
    ],
    "correctIndex": 3,
    "hint": "Δm = Zm_p + (A − Z)m_n − m_hạt nhân.",
    "explanation": "Bước 1: Zm_p + Nm_n = 2 × 1,0073 + 2 × 1,0087 = 2,0146 + 2,0174 = 4,0320 u.\nBước 2: Δm = 4,0320 − 4,0015 = 0,0305 u.\nPhương án 0,0305 kg sai đơn vị (1 u = 1,66×10⁻²⁷ kg). Phương án 4,0305 u do cộng thay vì trừ khối lượng hạt nhân. Phương án 0,0610 u do nhân đôi (tính theo cả hai proton hoặc cả hai neutron). Độ hụt khối luôn dương: hạt nhân nhẹ hơn tổng khối lượng các nucleon riêng lẻ."
  },
  {
    "id": "P12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết của He-4",
    "category": "application",
    "difficulty": "easy",
    "question": "Biết độ hụt khối của ⁴₂He là 0,0305 u và 1 u = 931,5 MeV/c². Năng lượng liên kết của hạt nhân helium là:",
    "options": [
      "Khoảng 28,4 MeV",
      "Khoảng 0,0305 MeV",
      "Khoảng 7,1 MeV",
      "Khoảng 113,6 MeV"
    ],
    "correctIndex": 0,
    "hint": "E_lk = Δm·c² = Δm(u) × 931,5 MeV/u.",
    "explanation": "Bước 1: E_lk = Δm·c² = 0,0305 × 931,5 ≈ 28,4 MeV.\nPhương án 7,1 MeV là năng lượng liên kết riêng (chia cho A = 4). Phương án 0,0305 MeV do không nhân với 931,5. Phương án 113,6 MeV do nhân với A = 4 một lần nữa. Năng lượng liên kết là năng lượng tối thiểu cần để tách hạt nhân thành các nucleon riêng rẽ."
  },
  {
    "id": "P12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết riêng của He-4",
    "category": "application",
    "difficulty": "easy",
    "question": "Hạt nhân ⁴₂He có năng lượng liên kết 28,4 MeV. Năng lượng liên kết riêng của nó là:",
    "options": [
      "7,1 MeV/nucleon",
      "14,2 MeV/nucleon",
      "28,4 MeV/nucleon",
      "113,6 MeV/nucleon"
    ],
    "correctIndex": 0,
    "hint": "ε = E_lk/A với A là số nucleon.",
    "explanation": "ε = E_lk/A = 28,4/4 = 7,1 MeV/nucleon.\nPhương án 14,2 MeV/nucleon do chia cho Z = 2 (số proton). Phương án 28,4 MeV/nucleon là chưa chia. Phương án 113,6 MeV/nucleon do nhân với 4. Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững. Giá trị 7,1 MeV/nucleon của ⁴He cao hơn hẳn các hạt nhân nhẹ lân cận như ³H (khoảng 2,8 MeV/nucleon), nên ⁴He bền và là sản phẩm toả năng lượng của phản ứng nhiệt hạch."
  },
  {
    "id": "P12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết riêng của carbon-12",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạt nhân ¹²₆C có khối lượng 11,9967 u. Cho m_p = 1,0073 u, m_n = 1,0087 u, 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của ¹²C xấp xỉ:",
    "options": [
      "15,4 MeV/nucleon",
      "7,71 MeV/nucleon",
      "8,27 MeV/nucleon",
      "92,5 MeV/nucleon"
    ],
    "correctIndex": 1,
    "hint": "Tính Δm, E_lk = Δm × 931,5, rồi chia cho A = 12.",
    "explanation": "Bước 1: Zm_p + Nm_n = 6 × 1,0073 + 6 × 1,0087 = 6,0438 + 6,0522 = 12,0960 u ⇒ Δm = 12,0960 − 11,9967 = 0,0993 u.\nBước 2: E_lk = 0,0993 × 931,5 ≈ 92,5 MeV.\nBước 3: ε = 92,5/12 ≈ 7,71 MeV/nucleon.\nPhương án 92,5 MeV/nucleon là năng lượng liên kết toàn phần. Phương án 15,4 MeV/nucleon do chia cho 6. Phương án 8,27 MeV/nucleon không có cơ sở (nhầm khối lượng hạt nhân và nguyên tử)."
  },
  {
    "id": "P12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh độ bền vững hạt nhân",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năng lượng liên kết riêng (MeV/nucleon): ⁴He ≈ 7,1; ¹²C ≈ 7,7; ⁵⁶Fe ≈ 8,8; ²³⁸U ≈ 7,6. Hạt nhân bền vững nhất trong bốn hạt nhân trên là:",
    "options": [
      "²³⁸U",
      "⁴He",
      "⁵⁶Fe",
      "¹²C"
    ],
    "correctIndex": 2,
    "hint": "Hạt nhân có năng lượng liên kết riêng lớn nhất thì bền vững nhất.",
    "explanation": "Độ bền vững của hạt nhân đặc trưng bằng năng lượng liên kết riêng ε = E_lk/A: ε càng lớn càng bền. Trong bốn giá trị, ⁵⁶Fe có ε = 8,8 MeV/nucleon lớn nhất nên bền nhất. Đồ thị ε theo A có cực đại ở vùng A ≈ 50 - 60 (sắt, niken). Hạt nhân nhẹ (như He) hợp lại (nhiệt hạch) và hạt nhân nặng (như U) vỡ ra (phân hạch) đều tạo ra hạt nhân có ε lớn hơn nên toả năng lượng. Không nên chọn theo E_lk toàn phần vì hạt nhân lớn có E_lk lớn nhưng chưa chắc bền."
  },
  {
    "id": "P12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đổi MeV sang u",
    "category": "application",
    "difficulty": "medium",
    "question": "Năng lượng 8,0 MeV tương ứng với khối lượng bao nhiêu (theo hệ thức E = mc²; 1 u = 931,5 MeV/c²)?",
    "options": [
      "Khoảng 1,16×10² u",
      "Khoảng 8,0 u",
      "Khoảng 8,59×10⁻³ u",
      "Khoảng 7,45×10³ u"
    ],
    "correctIndex": 2,
    "hint": "m = E/c² = E(MeV)/931,5 (đơn vị u).",
    "explanation": "Bước 1: m = E/c² = 8,0/931,5 u.\nBước 2: m ≈ 8,59×10⁻³ u (≈ 1,43×10⁻²⁹ kg).\nPhương án 7,45×10³ u do nhân 8,0 với 931,5. Phương án 8,0 u do coi số MeV bằng số u. Phương án 1,16×10² u do chia ngược (931,5/8). Khối lượng tương ứng với năng lượng cỡ MeV rất nhỏ so với 1 u, đó là lí do ta thường dùng đơn vị u và MeV/c²."
  },
  {
    "id": "P12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết của deuteron",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạt nhân deuteron ²₁H có khối lượng 2,0136 u. Với m_p = 1,0073 u, m_n = 1,0087 u và 1 u = 931,5 MeV/c², năng lượng liên kết của deuteron xấp xỉ là:",
    "options": [
      "0,224 MeV",
      "2,0136 MeV",
      "2,24 MeV",
      "22,4 MeV"
    ],
    "correctIndex": 2,
    "hint": "Δm = m_p + m_n − m_d; E_lk = Δm × 931,5.",
    "explanation": "Bước 1: Δm = 1,0073 + 1,0087 − 2,0136 = 0,0024 u.\nBước 2: E_lk = 0,0024 × 931,5 ≈ 2,24 MeV (giá trị thực nghiệm 2,22 MeV).\nPhương án 22,4 MeV và 0,224 MeV sai bậc 10 khi tính Δm. Phương án 2,0136 MeV là khối lượng (u) bị đổi nhầm thành năng lượng. Deuteron là hạt nhân có năng lượng liên kết rất nhỏ nên rất dễ bị tách."
  },
  {
    "id": "P12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết riêng của oxygen-16",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hạt nhân ¹⁶₈O có khối lượng 15,9905 u. Với m_p = 1,0073 u, m_n = 1,0087 u và 1 u = 931,5 MeV/c², năng lượng liên kết riêng của ¹⁶O xấp xỉ là:",
    "options": [
      "128 MeV/nucleon",
      "4,0 MeV/nucleon",
      "16,0 MeV/nucleon",
      "8,0 MeV/nucleon"
    ],
    "correctIndex": 3,
    "hint": "Δm = 8m_p + 8m_n − m_O; ε = Δm × 931,5/16.",
    "explanation": "Bước 1: 8 × 1,0073 + 8 × 1,0087 = 8,0584 + 8,0696 = 16,1280 u ⇒ Δm = 16,1280 − 15,9905 = 0,1375 u.\nBước 2: E_lk = 0,1375 × 931,5 ≈ 128,1 MeV.\nBước 3: ε = 128,1/16 ≈ 8,0 MeV/nucleon.\nPhương án 128 MeV/nucleon là năng lượng liên kết toàn phần. Phương án 16,0 MeV/nucleon do chia cho 8 (số proton). Phương án 4,0 MeV/nucleon do chia cho 32. Oxygen-16 có ε cao, là hạt nhân rất bền (hạt nhân 'số magic')."
  },
  {
    "id": "P12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng tạo thành 1 g helium",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Năng lượng toả ra khi các nucleon kết hợp tạo thành 1 g helium-4 (mỗi hạt nhân ⁴He có năng lượng liên kết 28,4 MeV; N_A = 6,02×10²³; 1 MeV = 1,6×10⁻¹³ J) xấp xỉ là:",
    "options": [
      "6,8×10¹¹ J",
      "2,7×10¹² J",
      "6,8×10¹⁰ J",
      "4,3×10²⁴ J"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân trong 1 g He = (1/4)N_A; nhân với 28,4 MeV rồi đổi ra J.",
    "explanation": "Bước 1: Số hạt nhân N = (1/4) × 6,02×10²³ = 1,505×10²³.\nBước 2: Năng lượng = 1,505×10²³ × 28,4 MeV = 4,27×10²⁴ MeV.\nBước 3: Đổi ra J: 4,27×10²⁴ × 1,6×10⁻¹³ ≈ 6,8×10¹¹ J.\nPhương án 6,8×10¹⁰ J sai bậc 10. Phương án 2,7×10¹² J do lấy N = N_A (quên chia cho khối lượng mol 4 g/mol). Phương án 4,3×10²⁴ J do quên đổi MeV sang J. So sánh: đốt 1 g xăng chỉ toả cỡ 4,6×10⁴ J."
  },
  {
    "id": "P12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng tách He-4 thành hai deuteron",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết năng lượng liên kết của ⁴He là 28,4 MeV và của ²H là 2,24 MeV. Năng lượng tối thiểu cần cung cấp để tách một hạt nhân ⁴He thành hai hạt nhân ²H là:",
    "options": [
      "Khoảng 28,4 MeV",
      "Khoảng 23,9 MeV",
      "Khoảng 4,5 MeV",
      "Khoảng 32,9 MeV"
    ],
    "correctIndex": 1,
    "hint": "Năng lượng cần thiết = E_lk(He) − 2E_lk(²H) (vì hai deuteron đã liên kết một phần).",
    "explanation": "Bước 1: Tách He thành 4 nucleon tự do cần 28,4 MeV; ghép lại thành hai deuteron toả 2 × 2,24 = 4,48 MeV.\nBước 2: Năng lượng cần cung cấp = 28,4 − 4,48 ≈ 23,9 MeV.\nPhương án 28,4 MeV là năng lượng tách hoàn toàn thành nucleon. Phương án 32,9 MeV do cộng thay vì trừ (28,4 + 4,48). Phương án 4,5 MeV là tổng năng lượng liên kết của hai deuteron. Hiệu E_lk cho biết phản ứng ngược (hai deuteron ghép thành He) toả khoảng 23,9 MeV."
  },
  {
    "id": "P12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bản chất các tia phóng xạ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tia phóng xạ nào thực chất là dòng hạt nhân helium ⁴₂He?",
    "options": [
      "Tia β⁺",
      "Tia α",
      "Tia γ",
      "Tia β⁻"
    ],
    "correctIndex": 1,
    "hint": "Nhớ bản chất: α là hạt nhân He, β⁻ là electron, β⁺ là positron, γ là sóng điện từ.",
    "explanation": "Tia α là dòng hạt nhân ⁴₂He (2 proton + 2 neutron), mang điện +2e, có khả năng đâm xuyên yếu (một tờ giấy chặn được). Tia β⁻ là dòng electron, β⁺ là dòng positron, đều có điện tích ±e. Tia γ là sóng điện từ có bước sóng rất ngắn, không mang điện, đâm xuyên mạnh nhất (cần chì dày hoặc bê tông chặn). Trong điện trường, α lệch về phía bản âm, β⁻ lệch về phía bản dương, γ không lệch."
  },
  {
    "id": "P12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Định luật phóng xạ cơ bản",
    "category": "application",
    "difficulty": "easy",
    "question": "Một chất phóng xạ có chu kì bán rã 8 ngày. Sau 24 ngày, tỉ lệ số hạt nhân còn lại so với ban đầu là:",
    "options": [
      "1/3",
      "1/8",
      "1/24",
      "1/16"
    ],
    "correctIndex": 1,
    "hint": "N = N₀·2^(−t/T) với t/T = 24/8 = 3.",
    "explanation": "Bước 1: t/T = 24/8 = 3 chu kì bán rã.\nBước 2: N/N₀ = 2⁻³ = 1/8 = 12,5%.\nPhương án 1/3 do lấy tỉ lệ thời gian 8/24. Phương án 1/16 ứng với 4 chu kì. Phương án 1/24 do lấy nghịch đảo của t (không dùng luỹ thừa). Mỗi chu kì bán rã số hạt nhân còn lại giảm một nửa: 1 → 1/2 → 1/4 → 1/8."
  },
  {
    "id": "P12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phóng xạ alpha của uranium",
    "category": "application",
    "difficulty": "easy",
    "question": "Hạt nhân ²³⁸₉₂U phóng xạ tạo thành ²³⁴₉₀Th và một hạt X: ²³⁸₉₂U → ²³⁴₉₀Th + X. Hạt X là:",
    "options": [
      "⁴₂He (hạt α)",
      "⁰₊₁e (hạt β⁺)",
      "γ",
      "⁰₋₁e (hạt β⁻)"
    ],
    "correctIndex": 0,
    "hint": "Bảo toàn số khối: 238 − 234 = 4; bảo toàn điện tích: 92 − 90 = 2.",
    "explanation": "Bảo toàn số khối: 238 = 234 + A_X ⇒ A_X = 4. Bảo toàn điện tích: 92 = 90 + Z_X ⇒ Z_X = 2. Hạt có A = 4, Z = 2 là ⁴₂He, tức hạt α. Do đó đây là phóng xạ α. Hạt β có A = 0 nên không thể giải thích sự giảm 4 đơn vị số khối. Tia γ không mang điện, không đổi A và Z, nên không thể làm Z giảm từ 92 xuống 90."
  },
  {
    "id": "P12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phóng xạ beta trừ của cobalt-60",
    "category": "application",
    "difficulty": "medium",
    "question": "Cobalt-60 (⁶⁰₂₇Co) phóng xạ β⁻. Hạt nhân con tạo thành là:",
    "options": [
      "⁶⁰₂₇Co (chỉ đổi trạng thái năng lượng)",
      "⁶⁰₂₆Fe",
      "⁶⁰₂₈Ni",
      "⁵⁶₂₅Mn"
    ],
    "correctIndex": 2,
    "hint": "Phóng xạ β⁻: một neutron biến thành proton, Z tăng 1, A không đổi.",
    "explanation": "Phóng xạ β⁻: n → p + e⁻ + ν̄. Số khối A giữ nguyên (60) và điện tích hạt nhân tăng thêm 1: Z = 27 + 1 = 28, tức niken ⁶⁰₂₈Ni. Phương trình: ⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e + ν̄. Phương án ⁶⁰₂₆Fe ứng với β⁺ (Z giảm 1). Phương án ⁵⁶₂₅Mn ứng với sự mất cả A (không đúng cho β). Phương án ⁶⁰₂₇Co (chỉ đổi trạng thái năng lượng) chỉ đúng với phóng xạ γ (không đổi A, Z)."
  },
  {
    "id": "P12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lượng chất phóng xạ còn lại",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mẫu chất phóng xạ ban đầu có khối lượng 80 g, chu kì bán rã 5 ngày. Khối lượng chất phóng xạ còn lại sau 15 ngày là:",
    "options": [
      "26,7 g",
      "5 g",
      "10 g",
      "20 g"
    ],
    "correctIndex": 2,
    "hint": "m = m₀·2^(−t/T) với t/T = 15/5 = 3.",
    "explanation": "Bước 1: t/T = 15/5 = 3.\nBước 2: m = 80 × 2⁻³ = 80/8 = 10 g.\nPhương án 20 g ứng với 2 chu kì (t = 10 ngày). Phương án 26,7 g do lấy 80/3 (chia cho số chu kì thay vì 2 mũ). Phương án 5 g ứng với 4 chu kì. Khối lượng giảm theo luỹ thừa chứ không giảm đều: 80 → 40 → 20 → 10."
  },
  {
    "id": "P12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định chu kì bán rã từ số liệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau 12 giờ, số hạt nhân của một chất phóng xạ chỉ còn 25% so với ban đầu. Chu kì bán rã của chất này là:",
    "options": [
      "12 giờ",
      "6 giờ",
      "4 giờ",
      "3 giờ"
    ],
    "correctIndex": 1,
    "hint": "25% = (1/2)² nên 12 giờ ứng với 2 chu kì bán rã.",
    "explanation": "Bước 1: N/N₀ = 0,25 = 2⁻² ⇒ t/T = 2.\nBước 2: T = t/2 = 12/2 = 6 giờ.\nPhương án 3 giờ ứng với 4 chu kì (còn 6,25%). Phương án 12 giờ ứng với 1 chu kì (còn 50%). Phương án 4 giờ ứng với 3 chu kì (còn 12,5%). Kiểm tra: sau 6 giờ còn 50%, sau 12 giờ còn 25% ✓."
  },
  {
    "id": "P12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Hằng số phóng xạ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồng vị iodine-131 có chu kì bán rã 8,0 ngày. Hằng số phóng xạ λ = ln2/T của nó xấp xỉ là:",
    "options": [
      "0,693 ngày⁻¹",
      "0,125 ngày⁻¹",
      "5,5 ngày⁻¹",
      "0,0866 ngày⁻¹"
    ],
    "correctIndex": 3,
    "hint": "λ = ln2/T với ln2 ≈ 0,693.",
    "explanation": "Bước 1: λ = ln2/T = 0,693/8,0.\nBước 2: λ ≈ 0,0866 ngày⁻¹ ≈ 8,66% mỗi ngày.\nPhương án 5,5 ngày⁻¹ do nhân (T·ln2 = 5,5 ngày). Phương án 0,125 ngày⁻¹ là 1/T, quên ln2. Phương án 0,693 ngày⁻¹ là ln2, chưa chia cho T. Hằng số phóng xạ đặc trưng cho xác suất phân rã của một hạt nhân trong một đơn vị thời gian."
  },
  {
    "id": "P12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định tuổi mẫu cổ vật bằng carbon-14",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mẫu gỗ cổ chỉ còn 40% lượng ¹⁴C so với gỗ mới chặt (chu kì bán rã của ¹⁴C là 5730 năm). Tuổi của mẫu gỗ xấp xỉ là: (log₂2,5 ≈ 1,32)",
    "options": [
      "Khoảng 1,15×10⁴ năm",
      "Khoảng 3,44×10³ năm",
      "Khoảng 7,57×10³ năm",
      "Khoảng 2,29×10³ năm"
    ],
    "correctIndex": 2,
    "hint": "N/N₀ = 2^(−t/T) ⇒ t = T·log₂(N₀/N) = T·log₂(2,5).",
    "explanation": "Bước 1: 0,4 = 2^(−t/T) ⇒ t/T = log₂(1/0,4) = log₂2,5 ≈ 1,32.\nBước 2: t = 1,32 × 5730 ≈ 7,57×10³ năm.\nPhương án 2,29×10³ năm do lấy 0,4 × 5730 (coi tỉ lệ tuyến tính). Phương án 1,15×10⁴ năm ứng với 25% (hai chu kì). Phương án 3,44×10³ năm do lấy (1 − 0,4) × 5730. Vì số hạt nhân giảm theo hàm mũ, không thể dùng tỉ lệ thuận."
  },
  {
    "id": "P12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Độ phóng xạ của 1 g radium",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Radium-226 có chu kì bán rã 1600 năm (1 năm ≈ 3,156×10⁷ s), khối lượng mol 226 g/mol, N_A = 6,02×10²³. Độ phóng xạ ban đầu của 1 g radium xấp xỉ là:",
    "options": [
      "3,66×10¹⁰ Bq",
      "5,27×10¹⁰ Bq",
      "8,26×10¹² Bq",
      "1,15×10¹⁸ Bq"
    ],
    "correctIndex": 0,
    "hint": "H = λN với λ = ln2/T (T đổi ra giây), N = (1/226)N_A.",
    "explanation": "Bước 1: N = (1/226) × 6,02×10²³ ≈ 2,66×10²¹ hạt nhân.\nBước 2: T = 1600 × 3,156×10⁷ ≈ 5,05×10¹⁰ s ⇒ λ = 0,693/5,05×10¹⁰ ≈ 1,37×10⁻¹¹ s⁻¹.\nBước 3: H = λN = 1,37×10⁻¹¹ × 2,66×10²¹ ≈ 3,66×10¹⁰ Bq (≈ 1 curie).\nPhương án 1,15×10¹⁸ Bq do dùng λ theo năm mà không đổi sang giây. Phương án 5,27×10¹⁰ Bq do dùng λ = 1/T (quên ln2). Phương án 8,26×10¹² Bq do lấy N = N_A (quên chia cho 226)."
  },
  {
    "id": "P12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Chuỗi phóng xạ từ U-238 đến Pb-206",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hạt nhân ²³⁸₉₂U sau một chuỗi phóng xạ liên tiếp biến thành ²⁰⁶₈₂Pb bền. Số hạt α và số hạt β⁻ đã phóng ra là:",
    "options": [
      "6 hạt α và 8 hạt β⁻",
      "8 hạt α và 6 hạt β⁻",
      "8 hạt α và 8 hạt β⁻",
      "7 hạt α và 4 hạt β⁻"
    ],
    "correctIndex": 1,
    "hint": "Số khối giảm 32 chỉ do α (mỗi α giảm 4); điện tích kiểm tra lại sau đó để tìm số β⁻.",
    "explanation": "Bước 1: Bảo toàn số khối: 238 = 206 + 4x ⇒ x = 8 hạt α.\nBước 2: Bảo toàn điện tích: 92 = 82 + 2x − y ⇒ 92 = 82 + 16 − y ⇒ y = 6 hạt β⁻.\nPhương án 8α và 8β⁻ sẽ cho điện tích 82 + 16 − 8 = 90 ≠ 92. Phương án 6α và 8β⁻ làm số khối 206 + 24 = 230 ≠ 238. Phương án 7α và 4β⁻ cho A = 206 + 28 = 234 ≠ 238. Kiểm tra: ΔZ = −10 = −2 × 8 + 6 ✓."
  },
  {
    "id": "P12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Cân bằng phương trình phản ứng hạt nhân",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho phản ứng hạt nhân ¹⁴₇N + ⁴₂He → ¹⁷₈O + X. Hạt X là:",
    "options": [
      "¹₁H (proton)",
      "⁰₋₁e (electron)",
      "²₁H (deuteron)",
      "¹₀n (neutron)"
    ],
    "correctIndex": 0,
    "hint": "Bảo toàn số khối: 14 + 4 = 17 + A_X; bảo toàn điện tích: 7 + 2 = 8 + Z_X.",
    "explanation": "Bảo toàn số khối: 14 + 4 = 18 = 17 + A_X ⇒ A_X = 1. Bảo toàn điện tích: 7 + 2 = 9 = 8 + Z_X ⇒ Z_X = 1. Hạt có A = 1, Z = 1 là proton ¹₁H. Đây là phản ứng Rutherford (1919), phản ứng hạt nhân nhân tạo đầu tiên. Neutron (A = 1, Z = 0) và electron (A = 0) không thoả mãn cả hai điều kiện. Deuteron có A = 2 nên cũng sai."
  },
  {
    "id": "P12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đại lượng không bảo toàn trong phản ứng hạt nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong phản ứng hạt nhân, đại lượng nào sau đây KHÔNG được bảo toàn?",
    "options": [
      "Điện tích toàn phần",
      "Năng lượng toàn phần",
      "Tổng khối lượng nghỉ của các hạt",
      "Số nucleon (số khối)"
    ],
    "correctIndex": 2,
    "hint": "Hệ thức E = mc² cho phép khối lượng chuyển thành động năng và ngược lại.",
    "explanation": "Các đại lượng được bảo toàn trong phản ứng hạt nhân: số nucleon (số khối A), điện tích (Z), động lượng và năng lượng toàn phần (gồm cả năng lượng nghỉ mc² và động năng). Tổng khối lượng nghỉ không bảo toàn: khi phản ứng toả năng lượng thì khối lượng nghỉ của các hạt sau nhỏ hơn trước, phần chênh lệch chuyển thành động năng; phản ứng thu năng lượng thì ngược lại. Đó là điểm khác với phản ứng hoá học."
  },
  {
    "id": "P12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng toả ra từ độ giảm khối lượng",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong một phản ứng hạt nhân, tổng khối lượng các hạt trước phản ứng lớn hơn tổng khối lượng các hạt sau phản ứng 0,0200 u. Cho 1 u = 931,5 MeV/c². Phản ứng:",
    "options": [
      "Toả năng lượng khoảng 0,02 MeV",
      "Không toả cũng không thu năng lượng",
      "Toả năng lượng khoảng 18,6 MeV",
      "Thu năng lượng khoảng 18,6 MeV"
    ],
    "correctIndex": 2,
    "hint": "Q = (M_trước − M_sau)c²; nếu Q > 0 phản ứng toả năng lượng.",
    "explanation": "Bước 1: M_trước − M_sau = 0,0200 u > 0 nên phản ứng toả năng lượng.\nBước 2: Q = 0,0200 × 931,5 = 18,63 MeV.\nPhương án 'thu năng lượng' sai dấu. Phương án 0,02 MeV do quên nhân với 931,5. Phương án 'không toả không thu' chỉ đúng khi tổng khối lượng không đổi. Năng lượng này xuất hiện dưới dạng động năng của các hạt sản phẩm và tia γ."
  },
  {
    "id": "P12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng của lithium với neutron",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phản ứng ⁶₃Li + ¹₀n → ³₁H + X. Hạt nhân X là:",
    "options": [
      "⁷₃Li",
      "³₂He",
      "²₁H",
      "⁴₂He"
    ],
    "correctIndex": 3,
    "hint": "Bảo toàn số khối: 6 + 1 = 3 + A_X; bảo toàn điện tích: 3 + 0 = 1 + Z_X.",
    "explanation": "Bảo toàn số khối: 6 + 1 = 7 = 3 + A_X ⇒ A_X = 4. Bảo toàn điện tích: 3 + 0 = 3 = 1 + Z_X ⇒ Z_X = 2. Hạt nhân có A = 4, Z = 2 là ⁴₂He (hạt α). Phản ứng này được dùng để sản xuất tritium trong công nghệ hạt nhân. ³₂He có Z = 2 nhưng A = 3 nên sai số khối. ²₁H có Z = 1 nên sai điện tích. ⁷₃Li là tổng của hai hạt nhân ban đầu, không thể là sản phẩm."
  },
  {
    "id": "P12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng hạt nhân thu năng lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phản ứng ¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H với các khối lượng hạt nhân: m_N = 13,9992 u; m_He = 4,0015 u; m_O = 16,9947 u; m_H = 1,0073 u (1 u = 931,5 MeV/c²). Phản ứng này:",
    "options": [
      "Thu năng lượng khoảng 1,21 MeV",
      "Thu năng lượng khoảng 1,0073 MeV",
      "Toả năng lượng khoảng 1,21 MeV",
      "Toả năng lượng khoảng 0,0013 MeV"
    ],
    "correctIndex": 0,
    "hint": "So sánh tổng khối lượng trước (13,9992 + 4,0015) và sau (16,9947 + 1,0073).",
    "explanation": "Bước 1: M_trước = 13,9992 + 4,0015 = 18,0007 u; M_sau = 16,9947 + 1,0073 = 18,0020 u.\nBước 2: M_trước − M_sau = −0,0013 u < 0 nên phản ứng thu năng lượng.\nBước 3: |Q| = 0,0013 × 931,5 ≈ 1,21 MeV.\nPhương án 'toả năng lượng' sai dấu. Phương án 0,0013 MeV do quên nhân 931,5. Phương án 1,0073 MeV nhầm khối lượng proton với năng lượng. Hạt α phải mang động năng đủ lớn mới thực hiện được phản ứng này."
  },
  {
    "id": "P12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng toả ra khi radium phóng xạ alpha",
    "category": "application",
    "difficulty": "medium",
    "question": "Phóng xạ ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He với m_Ra = 225,9770 u; m_Rn = 221,9703 u; m_He = 4,0015 u (1 u = 931,5 MeV/c²). Năng lượng toả ra trong phân rã là:",
    "options": [
      "Khoảng 4,84 MeV",
      "Khoảng 225,98 MeV",
      "Khoảng 48,4 MeV",
      "Khoảng 0,0052 MeV"
    ],
    "correctIndex": 0,
    "hint": "Q = (m_Ra − m_Rn − m_He)c².",
    "explanation": "Bước 1: Δm = 225,9770 − (221,9703 + 4,0015) = 225,9770 − 225,9718 = 0,0052 u.\nBước 2: Q = 0,0052 × 931,5 ≈ 4,84 MeV.\nPhương án 0,0052 MeV do quên nhân 931,5. Phương án 48,4 MeV sai bậc 10 (dùng Δm = 0,052 u). Phương án 225,98 MeV nhầm số khối với năng lượng. Năng lượng này toả ra dưới dạng động năng của hạt α và hạt nhân Rn."
  },
  {
    "id": "P12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phân chia động năng giữa các sản phẩm phân rã",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạt nhân ²²⁶Ra đứng yên phân rã α toả năng lượng 4,84 MeV. Biết m_α = 4,0015 u, m_Rn = 221,9703 u. Bỏ qua tia γ và hiệu ứng tương đối tính. Động năng của hạt α xấp xỉ là:",
    "options": [
      "Khoảng 4,84 MeV",
      "Khoảng 0,086 MeV",
      "Khoảng 2,42 MeV",
      "Khoảng 4,75 MeV"
    ],
    "correctIndex": 3,
    "hint": "Bảo toàn động lượng: m_αv_α = m_Rnv_Rn ⇒ K_α/K_Rn = m_Rn/m_α.",
    "explanation": "Bước 1: Bảo toàn động lượng cho p_α = p_Rn nên K = p²/(2m) tỉ lệ nghịch với m: K_α/K_Rn = m_Rn/m_α ≈ 55,5.\nBước 2: K_α + K_Rn = 4,84 MeV ⇒ K_α = 4,84 × m_Rn/(m_Rn + m_α) = 4,84 × 221,97/225,97 ≈ 4,75 MeV; K_Rn ≈ 0,086 MeV.\nPhương án 4,84 MeV coi toàn bộ năng lượng thuộc hạt α. Phương án 2,42 MeV chia đôi (chỉ đúng khi hai hạt cùng khối lượng). Phương án 0,086 MeV là động năng của hạt Rn."
  },
  {
    "id": "P12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng proton với lithium-7",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phản ứng ¹₁H + ⁷₃Li → 2 ⁴₂He với m_H = 1,0073 u; m_Li = 7,0144 u; m_He = 4,0015 u (1 u = 931,5 MeV/c²). Coi proton có động năng không đáng kể và hạt Li đứng yên. Động năng của mỗi hạt α sinh ra xấp xỉ là:",
    "options": [
      "Khoảng 17,4 MeV",
      "Khoảng 4,35 MeV",
      "Khoảng 8,7 MeV",
      "Khoảng 0,0187 MeV"
    ],
    "correctIndex": 2,
    "hint": "Tính Q = (m_H + m_Li − 2m_He)c², rồi chia đều cho hai hạt α bay ngược chiều nhau.",
    "explanation": "Bước 1: M_trước = 1,0073 + 7,0144 = 8,0217 u; M_sau = 2 × 4,0015 = 8,0030 u ⇒ Δm = 0,0187 u.\nBước 2: Q = 0,0187 × 931,5 ≈ 17,4 MeV.\nBước 3: Tổng động lượng ban đầu ≈ 0 nên hai hạt α bay ngược chiều với động năng bằng nhau: K = Q/2 ≈ 8,7 MeV.\nPhương án 17,4 MeV là tổng động năng của cả hai hạt. Phương án 4,35 MeV do chia thêm cho 4. Phương án 0,0187 MeV do quên nhân 931,5. Đây là phản ứng hạt nhân đầu tiên được thực hiện bằng máy gia tốc (Cockcroft - Walton, 1932)."
  },
  {
    "id": "P12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Chuỗi phóng xạ tạo plutonium",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Uranium-238 hấp thụ một neutron thành ²³⁹₉₂U, sau đó ²³⁹U phóng xạ β⁻ liên tiếp hai lần. Hạt nhân tạo thành cuối cùng là:",
    "options": [
      "²³⁹₉₀Th",
      "²³⁷₉₃Np",
      "²³⁹₉₃Np",
      "²³⁹₉₄Pu"
    ],
    "correctIndex": 3,
    "hint": "Mỗi lần phóng xạ β⁻ làm số khối A không đổi và Z tăng 1.",
    "explanation": "²³⁸U + n → ²³⁹₉₂U. Phóng xạ β⁻ lần 1: ²³⁹₉₂U → ²³⁹₉₃Np + e⁻ + ν̄. Phóng xạ β⁻ lần 2: ²³⁹₉₃Np → ²³⁹₉₄Pu + e⁻ + ν̄. Sau hai lần, Z = 94, A = 239 ⇒ plutonium-239 (nhiên liệu hạt nhân, vật liệu chế tạo vũ khí). Phương án ²³⁹₉₃Np là sản phẩm trung gian sau một lần β⁻. Phương án ²³⁹₉₀Th ứng với Z giảm (sai loại phóng xạ). Phương án ²³⁷₉₃Np có A = 237 nên sai số khối."
  },
  {
    "id": "P12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Động năng ngưỡng của phản ứng thu năng lượng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phản ứng ¹⁴N + α → ¹⁷O + p thu năng lượng 1,21 MeV; hạt nhân ¹⁴N đứng yên (m_N = 13,9992 u, m_α = 4,0015 u). Động năng tối thiểu của hạt α để phản ứng xảy ra là K_ngưỡng = |Q|(m_α + m_N)/m_N, xấp xỉ:",
    "options": [
      "Khoảng 2,42 MeV",
      "Khoảng 1,56 MeV",
      "Khoảng 0,94 MeV",
      "Khoảng 1,21 MeV"
    ],
    "correctIndex": 1,
    "hint": "Hạt α phải cung cấp cả |Q| lẫn động năng chuyển động khối tâm của hệ.",
    "explanation": "Bước 1: Do bảo toàn động lượng, sau phản ứng các hạt vẫn chuyển động theo khối tâm nên một phần động năng của α không thể dùng cho phản ứng.\nBước 2: K_ngưỡng = |Q|(m_α + m_N)/m_N = 1,21 × (4,0015 + 13,9992)/13,9992 = 1,21 × 1,2858 ≈ 1,56 MeV.\nPhương án 1,21 MeV chỉ bằng |Q| (bỏ qua động năng khối tâm). Phương án 0,94 MeV do dùng tỉ số nghịch (m_N/(m_α + m_N)). Phương án 2,42 MeV do nhân đôi |Q|."
  },
  {
    "id": "P12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đặc điểm phản ứng phân hạch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phản ứng phân hạch của uranium-235 có đặc điểm nào sau đây?",
    "options": [
      "Hạt nhân hấp thụ một neutron chậm, vỡ thành hai mảnh trung bình, phóng ra 2 - 3 neutron và toả khoảng 200 MeV",
      "Hai hạt nhân nhẹ kết hợp thành một hạt nhân nặng hơn",
      "Hạt nhân phát ra tia α rồi đứng yên",
      "Hạt nhân chuyển thành hạt nhân khác chỉ nhờ phát tia γ"
    ],
    "correctIndex": 0,
    "hint": "Phân hạch là vỡ ra một hạt nhân nặng; neutron mới sinh ra có thể gây phân hạch tiếp.",
    "explanation": "Phân hạch: hạt nhân nặng (như ²³⁵U, ²³⁹Pu) hấp thụ neutron nhiệt, trở nên không bền và vỡ thành hai mảnh có số khối trung bình (ví dụ Kr, Ba, Sr, Xe), đồng thời phóng ra 2 - 3 neutron và toả năng lượng khoảng 200 MeV cho mỗi hạt nhân. Các neutron mới tạo phản ứng dây chuyền. Việc hai hạt nhân nhẹ kết hợp là phản ứng nhiệt hạch. Phát tia α hay γ là các dạng phóng xạ tự phát, không cần neutron."
  },
  {
    "id": "P12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ số nhân neutron k",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phản ứng dây chuyền phân hạch ở trạng thái tới hạn (duy trì ổn định, công suất không đổi) khi hệ số nhân neutron k:",
    "options": [
      "k = 1",
      "k = 0",
      "k > 1",
      "k < 1"
    ],
    "correctIndex": 0,
    "hint": "k là số neutron trung bình còn gây ra phân hạch tiếp theo trong mỗi lần phân hạch.",
    "explanation": "k là số neutron trung bình từ mỗi phân hạch còn gây thêm phân hạch mới. Khi k = 1 phản ứng tới hạn: số phân hạch mỗi thế hệ không đổi, công suất ổn định (lò phản ứng hạt nhân vận hành). Khi k > 1 phản ứng vượt hạn, số phân hạch tăng theo cấp số nhân (bom nguyên tử). Khi k < 1 phản ứng dưới hạn, số phân hạch giảm dần rồi tắt. k = 0 nghĩa là không có phân hạch tiếp theo."
  },
  {
    "id": "P12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số neutron sinh ra trong một phân hạch",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho phản ứng phân hạch ¹₀n + ²³⁵₉₂U → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + x·¹₀n. Giá trị của x là:",
    "options": [
      "0",
      "1",
      "3",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Bảo toàn số khối: 1 + 235 = 94 + 140 + x.",
    "explanation": "Bảo toàn số khối: 1 + 235 = 236 = 94 + 140 + x·1 ⇒ x = 236 − 234 = 2. Kiểm tra điện tích: 92 = 38 + 54 = 92 ✓ (neutron không mang điện). Vậy phản ứng sinh ra 2 neutron. Phương án 3 hoặc 1 làm số khối hai vế không cân bằng. Phương án 0 sẽ không cho phản ứng dây chuyền. Trung bình mỗi phân hạch ²³⁵U sinh ra khoảng 2,4 neutron."
  },
  {
    "id": "P12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng toả ra khi phân hạch 1 g uranium-235",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi phân hạch ²³⁵U toả trung bình 200 MeV. Năng lượng toả ra khi phân hạch hoàn toàn 1 g ²³⁵U xấp xỉ là: (N_A = 6,02×10²³; 1 MeV = 1,6×10⁻¹³ J)",
    "options": [
      "8,2×10¹³ J",
      "5,1×10²³ J",
      "1,9×10¹³ J",
      "8,2×10¹⁰ J"
    ],
    "correctIndex": 3,
    "hint": "Số hạt nhân trong 1 g = N_A/235; nhân với 200 MeV rồi đổi MeV sang J.",
    "explanation": "Bước 1: N = 6,02×10²³/235 ≈ 2,56×10²¹ hạt nhân.\nBước 2: E = 2,56×10²¹ × 200 = 5,12×10²³ MeV.\nBước 3: E = 5,12×10²³ × 1,6×10⁻¹³ ≈ 8,2×10¹⁰ J.\nPhương án 1,9×10¹³ J do lấy N = N_A (quên chia 235). Phương án 8,2×10¹³ J ứng với 1 kg. Phương án 5,1×10²³ J là giá trị MeV chưa đổi sang J."
  },
  {
    "id": "P12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Lượng U-235 tiêu thụ của lò phản ứng mỗi ngày",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lò phản ứng hạt nhân có công suất nhiệt 3000 MW. Biết 1 g ²³⁵U phân hạch hoàn toàn toả 8,2×10¹⁰ J. Khối lượng ²³⁵U bị phân hạch trong một ngày đêm xấp xỉ là:",
    "options": [
      "Khoảng 9,58 kg",
      "Khoảng 3,16 kg",
      "Khoảng 3,16 g",
      "Khoảng 1,04 kg"
    ],
    "correctIndex": 1,
    "hint": "Năng lượng nhiệt trong 1 ngày E = P·t (t = 86 400 s); chia cho 8,2×10¹⁰ J/g.",
    "explanation": "Bước 1: E = 3×10⁹ W × 86 400 s = 2,592×10¹⁴ J.\nBước 2: m = E/(8,2×10¹⁰ J/g) ≈ 3161 g ≈ 3,16 kg.\nPhương án 1,04 kg do nhân thêm hiệu suất 33% (không cần vì đề cho công suất nhiệt). Phương án 9,58 kg do chia cho hiệu suất 0,33. Phương án 3,16 g do nhầm kg với g. Một lò điện 1000 MW chỉ tiêu thụ cỡ vài kg ²³⁵U mỗi ngày, trong khi nhà máy than cùng công suất cần hàng nghìn tấn than."
  },
  {
    "id": "P12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò chất làm chậm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong lò phản ứng hạt nhân, nước nặng hoặc graphite được dùng làm chất làm chậm nhằm:",
    "options": [
      "Hấp thụ neutron để giảm công suất lò",
      "Chắn tia phóng xạ cho người vận hành",
      "Giảm tốc độ neutron nhanh thành neutron nhiệt để dễ gây phân hạch ²³⁵U",
      "Tải nhiệt ra khỏi lõi lò"
    ],
    "correctIndex": 2,
    "hint": "Neutron mới sinh ra có động năng cỡ MeV, còn xác suất gây phân hạch ²³⁵U lớn nhất ở động năng cỡ 0,025 eV.",
    "explanation": "Neutron sinh ra khi phân hạch có động năng khoảng 2 MeV (neutron nhanh) nên khó bị ²³⁵U bắt giữ. Chất làm chậm (nước nặng D₂O, graphite, nước thường) chứa các hạt nhân nhẹ, va chạm đàn hồi nhiều lần làm neutron mất dần động năng thành neutron nhiệt (≈ 0,025 eV), tăng mạnh xác suất gây phân hạch. Việc hấp thụ neutron để giảm công suất là nhiệm vụ của thanh điều khiển (Cd, B). Tải nhiệt là việc của chất tải nhiệt; che chắn là vỏ bê tông, chì."
  },
  {
    "id": "P12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thanh điều khiển của lò phản ứng",
    "category": "application",
    "difficulty": "medium",
    "question": "Để giảm công suất của lò phản ứng hạt nhân đang vận hành ổn định (k = 1), người vận hành cần:",
    "options": [
      "Tăng lượng chất làm chậm",
      "Tăng lượng uranium trong lõi",
      "Rút các thanh điều khiển ra khỏi lõi lò",
      "Cắm sâu thêm các thanh điều khiển (cadmium, boron) vào lõi lò để hấp thụ thêm neutron, làm k < 1"
    ],
    "correctIndex": 3,
    "hint": "Thanh điều khiển hấp thụ neutron; nhiều neutron bị hấp thụ thì số phân hạch giảm.",
    "explanation": "Thanh điều khiển làm bằng vật liệu hấp thụ neutron mạnh (cadmium, boron). Cắm sâu thêm vào lõi thì hấp thụ nhiều neutron hơn nên hệ số nhân neutron giảm xuống k < 1, số phân hạch giảm, công suất lò giảm; rút ra thì k > 1 làm công suất tăng. Tăng lượng chất làm chậm hoặc tăng lượng nhiên liệu sẽ làm k tăng. Khi cần dừng khẩn cấp người ta thả toàn bộ thanh điều khiển vào lõi."
  },
  {
    "id": "P12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Sự tăng số neutron theo thế hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ban đầu có 1000 neutron gây phân hạch trong một khối nhiên liệu có hệ số nhân neutron k = 1,05. Số neutron ở thế hệ thứ 10 (không có thất thoát khác) xấp xỉ là:",
    "options": [
      "Khoảng 1630",
      "Khoảng 1500",
      "Khoảng 2590",
      "Khoảng 1050"
    ],
    "correctIndex": 0,
    "hint": "N_n = N₀·kⁿ, với 1,05¹⁰ ≈ 1,629.",
    "explanation": "Bước 1: Mỗi thế hệ số neutron nhân lên k lần: N₁₀ = N₀·k¹⁰.\nBước 2: 1,05¹⁰ ≈ 1,629 ⇒ N₁₀ ≈ 1000 × 1,629 ≈ 1630.\nPhương án 1500 do cộng 5% mỗi thế hệ theo cấp số cộng (1000 + 10 × 50). Phương án 1050 chỉ là sau một thế hệ. Phương án 2590 do dùng k = 1,10. Dù k chỉ lớn hơn 1 một chút, vì mỗi thế hệ chỉ cách nhau cỡ 10⁻⁴ s nên số neutron tăng cực nhanh, cần thanh điều khiển để giữ k = 1."
  },
  {
    "id": "P12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhiên liệu tiêu thụ của nhà máy điện hạt nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhà máy điện hạt nhân có công suất điện 500 MW, hiệu suất 30%. Biết 1 g ²³⁵U phân hạch hoàn toàn toả 8,2×10¹⁰ J. Khối lượng ²³⁵U phân hạch mỗi ngày xấp xỉ là:",
    "options": [
      "Khoảng 0,53 kg",
      "Khoảng 1,76 g",
      "Khoảng 0,16 kg",
      "Khoảng 1,76 kg"
    ],
    "correctIndex": 3,
    "hint": "Công suất nhiệt = P_điện/η; E_ngày = P_nhiệt × 86 400; m = E/8,2×10¹⁰ g.",
    "explanation": "Bước 1: P_nhiệt = 500/0,30 ≈ 1667 MW = 1,667×10⁹ W.\nBước 2: E = 1,667×10⁹ × 86 400 ≈ 1,44×10¹⁴ J.\nBước 3: m = 1,44×10¹⁴/8,2×10¹⁰ ≈ 1756 g ≈ 1,76 kg.\nPhương án 0,53 kg do dùng công suất điện (bỏ qua hiệu suất). Phương án 0,16 kg do nhân thay vì chia cho η. Phương án 1,76 g do nhầm g với kg. Phần nhiệt không biến thành điện (70%) là nhiệt thải."
  },
  {
    "id": "P12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Làm giàu uranium có xét phần thải",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Uranium tự nhiên chứa 0,72% ²³⁵U. Người ta làm giàu để thu được uranium chứa 3,0% ²³⁵U, phần thải chứa 0,25% ²³⁵U. Để thu được 1 kg uranium đã làm giàu cần dùng bao nhiêu kg uranium tự nhiên?",
    "options": [
      "Khoảng 4,17 kg",
      "Khoảng 12,0 kg",
      "Khoảng 5,85 kg",
      "Khoảng 0,24 kg"
    ],
    "correctIndex": 2,
    "hint": "Bảo toàn ²³⁵U: F·0,0072 = P·0,03 + (F − P)·0,0025 với P = 1 kg.",
    "explanation": "Bước 1: Gọi F là khối lượng uranium tự nhiên (kg): 0,0072F = 0,03×1 + 0,0025(F − 1).\nBước 2: 0,0072F − 0,0025F = 0,03 − 0,0025 ⇒ 0,0047F = 0,0275 ⇒ F ≈ 5,85 kg.\nPhương án 4,17 kg bỏ qua phần thải (0,03/0,0072). Phương án 12,0 kg là tỉ số 0,03/0,0025. Phương án 0,24 kg là tỉ số đảo (0,0072/0,03). Do đó cần gần 6 kg uranium tự nhiên cho mỗi kg uranium làm giàu."
  },
  {
    "id": "P12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Điều kiện của phản ứng nhiệt hạch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phản ứng nhiệt hạch chỉ xảy ra được ở nhiệt độ rất cao (cỡ hàng chục đến hàng trăm triệu kelvin) vì:",
    "options": [
      "Neutron chỉ sinh ra ở nhiệt độ cao",
      "Cần nhiệt độ cao để làm nóng chảy hạt nhân",
      "Hạt nhân nhẹ không bền ở nhiệt độ thấp",
      "Các hạt nhân nhẹ phải có động năng rất lớn để thắng lực đẩy tĩnh điện và lại gần nhau cỡ 10⁻¹⁵ m"
    ],
    "correctIndex": 3,
    "hint": "Hai hạt nhân mang điện dương đẩy nhau; lực hạt nhân chỉ tác dụng khi chúng đủ gần.",
    "explanation": "Các hạt nhân nhẹ (D, T, p) mang điện dương nên đẩy nhau bằng lực Coulomb. Muốn chúng tiến đến khoảng cách cỡ 10⁻¹⁵ m để lực hạt nhân (tầm ngắn, rất mạnh) kết hợp chúng lại, chúng phải có động năng chuyển động nhiệt rất lớn (cỡ keV), tương ứng nhiệt độ cỡ 10⁷ - 10⁸ K. Ở nhiệt độ này vật chất ở trạng thái plasma. Hạt nhân nhẹ vẫn bền ở nhiệt độ thấp; nhiệt độ không làm 'nóng chảy hạt nhân'."
  },
  {
    "id": "P12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Sản phẩm của phản ứng D - T",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho phản ứng nhiệt hạch ²₁H + ³₁H → ⁴₂He + X. Hạt X là:",
    "options": [
      "Proton ¹₁H",
      "Positron ⁰₊₁e",
      "Neutron ¹₀n",
      "Tia γ"
    ],
    "correctIndex": 2,
    "hint": "Bảo toàn số khối: 2 + 3 = 4 + A_X; bảo toàn điện tích: 1 + 1 = 2 + Z_X.",
    "explanation": "Số khối: 2 + 3 = 5 = 4 + A_X ⇒ A_X = 1. Điện tích: 1 + 1 = 2 = 2 + Z_X ⇒ Z_X = 0. Hạt có A = 1, Z = 0 là neutron. Neutron mang đi khoảng 14,1 MeV trong tổng 17,6 MeV toả ra, hạt α mang phần còn lại (3,5 MeV). Proton có Z = 1, positron có A = 0, tia γ không đổi số khối nên đều sai."
  },
  {
    "id": "P12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Nguồn năng lượng của Mặt Trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn năng lượng chủ yếu của Mặt Trời và các ngôi sao là:",
    "options": [
      "Phản ứng cháy hoá học của hydro với oxygen",
      "Phản ứng nhiệt hạch biến hydro thành helium trong lõi",
      "Sự co lại do hấp dẫn của khí lạnh",
      "Phản ứng phân hạch uranium"
    ],
    "correctIndex": 1,
    "hint": "Lõi Mặt Trời có nhiệt độ cỡ 1,5×10⁷ K và áp suất cực lớn.",
    "explanation": "Ở lõi Mặt Trời (khoảng 1,5×10⁷ K), các hạt nhân hydro (proton) kết hợp qua chuỗi phản ứng proton - proton thành helium và toả năng lượng (khoảng 26,7 MeV cho mỗi hạt ⁴He tạo thành), duy trì công suất bức xạ khoảng 3,8×10²⁶ W trong hàng tỉ năm. Phân hạch uranium không xảy ra trong Mặt Trời. Cháy hoá học quá yếu (chỉ đủ duy trì vài nghìn năm). Sự co do hấp dẫn chỉ đóng vai trò khởi đầu làm lõi nóng lên."
  },
  {
    "id": "P12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng của phản ứng D - T",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho m_D = 2,0136 u; m_T = 3,0155 u; m_He = 4,0015 u; m_n = 1,0087 u; 1 u = 931,5 MeV/c². Năng lượng toả ra trong phản ứng ²₁H + ³₁H → ⁴₂He + ¹₀n là:",
    "options": [
      "Khoảng 0,0189 MeV",
      "Khoảng 176 MeV",
      "Khoảng 17,6 MeV",
      "Khoảng 4,8 MeV"
    ],
    "correctIndex": 2,
    "hint": "Q = (m_D + m_T − m_He − m_n)c².",
    "explanation": "Bước 1: M_trước = 2,0136 + 3,0155 = 5,0291 u; M_sau = 4,0015 + 1,0087 = 5,0102 u.\nBước 2: Δm = 0,0189 u ⇒ Q = 0,0189 × 931,5 ≈ 17,6 MeV.\nPhương án 0,0189 MeV do quên nhân 931,5. Phương án 176 MeV sai bậc 10 (dùng Δm = 0,189 u). Phương án 4,8 MeV không có cơ sở. Năng lượng toả ra trên mỗi nucleon tham gia là 17,6/5 ≈ 3,5 MeV, lớn hơn nhiều so với phân hạch."
  },
  {
    "id": "P12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh năng lượng trên mỗi nucleon của nhiệt hạch và phân hạch",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phản ứng D - T toả 17,6 MeV (tham gia 5 nucleon); một phản ứng phân hạch ²³⁵U toả khoảng 200 MeV (tham gia 236 nucleon kể cả neutron hấp thụ). Tính theo mỗi nucleon tham gia, năng lượng nhiệt hạch lớn hơn phân hạch khoảng:",
    "options": [
      "11 lần",
      "0,25 lần",
      "Bằng nhau",
      "4 lần"
    ],
    "correctIndex": 3,
    "hint": "Tính 17,6/5 và 200/236, rồi lấy tỉ số.",
    "explanation": "Bước 1: Nhiệt hạch: 17,6/5 = 3,52 MeV/nucleon. Phân hạch: 200/236 ≈ 0,85 MeV/nucleon.\nBước 2: Tỉ số ≈ 3,52/0,85 ≈ 4,2 lần, tức khoảng 4 lần.\nPhương án 11 lần là tỉ số 200/17,6 ≈ 11 (so sánh theo mỗi phản ứng chứ không theo nucleon). Phương án 'bằng nhau' sai. Phương án 0,25 lần là nghịch đảo. Vì vậy cùng khối lượng nhiên liệu, nhiệt hạch toả nhiều năng lượng hơn phân hạch khoảng 4 lần."
  },
  {
    "id": "P12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng khi nhiệt hạch 1 g hỗn hợp D - T",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho rằng 1 g hỗn hợp D - T (tỉ lệ số hạt 1 : 1, tức mỗi phản ứng dùng 1 D và 1 T, khối lượng 5 u) tham gia hết phản ứng, mỗi phản ứng toả 17,6 MeV; 1 u = 1,66×10⁻²⁴ g; 1 MeV = 1,6×10⁻¹³ J. Năng lượng toả ra xấp xỉ là:",
    "options": [
      "8,2×10¹⁰ J",
      "1,7×10¹¹ J",
      "3,4×10¹¹ J",
      "3,4×10¹⁴ J"
    ],
    "correctIndex": 2,
    "hint": "Số phản ứng = 1 g/(5 × 1,66×10⁻²⁴ g); nhân với 17,6 MeV rồi đổi ra J.",
    "explanation": "Bước 1: Khối lượng của một cặp D + T là 5 × 1,66×10⁻²⁴ = 8,3×10⁻²⁴ g ⇒ số phản ứng = 1/8,3×10⁻²⁴ ≈ 1,2×10²³.\nBước 2: Năng lượng = 1,2×10²³ × 17,6 = 2,12×10²⁴ MeV ≈ 3,4×10¹¹ J.\nPhương án 8,2×10¹⁰ J là giá trị của 1 g ²³⁵U phân hạch (nhỏ hơn khoảng 4 lần). Phương án 1,7×10¹¹ J do chia 2. Phương án 3,4×10¹⁴ J sai bậc 10³ (nhầm g và kg)."
  },
  {
    "id": "P12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Nhiệt độ ứng với động năng 10 keV",
    "category": "application",
    "difficulty": "medium",
    "question": "Để các hạt nhân D và T có động năng chuyển động nhiệt trung bình 10 keV thì nhiệt độ plasma xấp xỉ bao nhiêu? (E = (3/2)kT, k = 1,38×10⁻²³ J/K, 1 keV = 1,6×10⁻¹⁶ J)",
    "options": [
      "Khoảng 1,2×10⁸ K",
      "Khoảng 7,7×10⁴ K",
      "Khoảng 7,7×10⁷ K",
      "Khoảng 7,7×10¹⁰ K"
    ],
    "correctIndex": 2,
    "hint": "T = 2E/(3k) với E = 10 keV = 1,6×10⁻¹⁵ J.",
    "explanation": "Bước 1: E = 10 keV = 10 × 1,6×10⁻¹⁶ = 1,6×10⁻¹⁵ J.\nBước 2: T = 2E/(3k) = 2 × 1,6×10⁻¹⁵/(3 × 1,38×10⁻²³) ≈ 7,7×10⁷ K.\nPhương án 1,2×10⁸ K do dùng E = kT (quên hệ số 3/2). Phương án 7,7×10¹⁰ K và 7,7×10⁴ K do sai bậc luỹ thừa khi đổi keV sang J. Trong thực tế plasma cần cỡ 10⁸ K vì một phần hạt có động năng lớn hơn trung bình và nhờ hiệu ứng xuyên hầm."
  },
  {
    "id": "P12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lượng Mặt Trời chuyển thành năng lượng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Công suất bức xạ của Mặt Trời là 3,8×10²⁶ W. Khối lượng Mặt Trời mất đi mỗi giây do chuyển thành năng lượng bức xạ xấp xỉ là (c = 3×10⁸ m/s):",
    "options": [
      "4,2×10⁹ kg",
      "5,9×10¹¹ kg",
      "1,3×10¹⁸ kg",
      "3,8×10²⁶ kg"
    ],
    "correctIndex": 0,
    "hint": "Dùng E = mc² với E = P·t, t = 1 s.",
    "explanation": "Bước 1: Năng lượng toả mỗi giây E = P·t = 3,8×10²⁶ J.\nBước 2: m = E/c² = 3,8×10²⁶/(9×10¹⁶) ≈ 4,2×10⁹ kg (khoảng 4 triệu tấn mỗi giây).\nPhương án 1,3×10¹⁸ kg do chia cho c (không bình phương). Phương án 3,8×10²⁶ kg là giá trị của năng lượng bị nhầm đơn vị. Phương án 5,9×10¹¹ kg là khối lượng hydro bị tiêu thụ mỗi giây (lớn hơn vì chỉ khoảng 0,7% khối lượng hydro chuyển thành năng lượng)."
  },
  {
    "id": "P12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Lượng hydro bị đốt trong Mặt Trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mỗi chuỗi nhiệt hạch biến 4 proton thành 1 hạt nhân ⁴He toả 26,7 MeV. Với công suất bức xạ 3,8×10²⁶ W, khối lượng hydro (m_p = 1,67×10⁻²⁷ kg) bị tiêu thụ mỗi giây xấp xỉ là: (1 MeV = 1,6×10⁻¹³ J)",
    "options": [
      "4,2×10⁹ kg",
      "8,9×10³⁷ kg",
      "5,9×10¹¹ kg",
      "1,5×10²⁸ kg"
    ],
    "correctIndex": 2,
    "hint": "Số chuỗi phản ứng mỗi giây = P/(26,7 MeV đổi ra J); mỗi chuỗi dùng 4 proton.",
    "explanation": "Bước 1: Năng lượng một chuỗi: 26,7 × 1,6×10⁻¹³ = 4,27×10⁻¹² J ⇒ số chuỗi mỗi giây = 3,8×10²⁶/4,27×10⁻¹² ≈ 8,9×10³⁷.\nBước 2: Số proton = 4 × 8,9×10³⁷ ≈ 3,56×10³⁸; khối lượng = 3,56×10³⁸ × 1,67×10⁻²⁷ ≈ 5,9×10¹¹ kg (khoảng 600 triệu tấn mỗi giây).\nPhương án 4,2×10⁹ kg là khối lượng chuyển thành năng lượng (≈ 0,7% của hydro). Phương án 8,9×10³⁷ chính là số chuỗi phản ứng (không có đơn vị kg). Phương án 1,5×10²⁸ kg do nhân sai luỹ thừa."
  },
  {
    "id": "P12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng từ deuterium trong một lít nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong nước thường cứ 6700 nguyên tử hydro có 1 nguyên tử deuterium (tỉ lệ 1,5×10⁻⁴). Giả sử mỗi nguyên tử D đều tham gia phản ứng D - T (cung cấp đủ T) toả 17,6 MeV. Năng lượng thu được từ 1 lít nước (1000 g, M = 18 g/mol) xấp xỉ bằng nhiệt toả ra khi đốt khoảng bao nhiêu than (năng suất toả nhiệt 2,9×10⁷ J/kg)?",
    "options": [
      "Khoảng 1 kg than (≈ 2,8×10⁷ J)",
      "Khoảng 1 gam than",
      "Khoảng 1000 tấn than",
      "Khoảng 1 tấn than (≈ 2,8×10¹⁰ J)"
    ],
    "correctIndex": 3,
    "hint": "Số nguyên tử H trong 1 lít nước = 2 × (1000/18) × N_A; số D = 1,5×10⁻⁴ lần số đó.",
    "explanation": "Bước 1: n(H₂O) = 1000/18 ≈ 55,6 mol ⇒ số nguyên tử H = 2 × 55,6 × 6,02×10²³ ≈ 6,7×10²⁵.\nBước 2: Số nguyên tử D = 1,5×10⁻⁴ × 6,7×10²⁵ ≈ 1,0×10²².\nBước 3: E = 1,0×10²² × 17,6 MeV = 1,77×10²³ MeV ≈ 2,8×10¹⁰ J; số kg than = 2,8×10¹⁰/2,9×10⁷ ≈ 970 kg ≈ 1 tấn.\nCác phương án khác sai bậc luỹ thừa. Đây là lí do nhiệt hạch được xem là nguồn năng lượng gần như vô tận: 1 lít nước biển chứa năng lượng tương đương hàng trăm lít xăng."
  },
  {
    "id": "P12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: đổi thang nhiệt độ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhiệt độ của một vật là 54 °C. Theo thang Kelvin (T = t + 273), nhiệt độ của vật là:",
    "options": [
      "327 K",
      "−219 K",
      "381 K",
      "54 K"
    ],
    "correctIndex": 0,
    "hint": "Cộng 273 vào nhiệt độ Celsius.",
    "explanation": "Bước 1: T = t + 273 = 54 + 273 = 327 K.\nKết quả −219 K do trừ 273 thay vì cộng. Kết quả 54 K là chưa đổi thang. Kết quả 381 K do cộng 327 thêm lần nữa (54 + 327). Trong đề thi, mọi công thức khí lí tưởng và hiệu suất động cơ đều đòi hỏi nhiệt độ Kelvin nên đổi thang là bước đầu tiên."
  },
  {
    "id": "P12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: nhiệt lượng nung nóng nhôm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cần cung cấp nhiệt lượng bao nhiêu để nung nóng 0,5 kg nhôm (c = 880 J/kg·K) từ 20 °C lên 60 °C?",
    "options": [
      "3,52×10⁴ J",
      "2,64×10⁴ J",
      "1,76×10⁴ J",
      "8,4×10⁴ J"
    ],
    "correctIndex": 2,
    "hint": "Q = mcΔt với Δt = 60 − 20.",
    "explanation": "Bước 1: Δt = 60 − 20 = 40 K.\nBước 2: Q = mcΔt = 0,5 × 880 × 40 = 17 600 J = 1,76×10⁴ J.\nKết quả 3,52×10⁴ J do quên nhân khối lượng 0,5 kg. Kết quả 2,64×10⁴ J do lấy nhiệt độ cuối 60 °C làm Δt. Kết quả 8,4×10⁴ J do dùng nhiệt dung riêng của nước (4200) thay vì của nhôm."
  },
  {
    "id": "P12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: định luật I nhiệt động lực học",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khí toả ra môi trường nhiệt lượng 80 J và đồng thời nhận công 200 J. Độ biến thiên nội năng của khí là:",
    "options": [
      "−120 J",
      "+280 J",
      "−280 J",
      "+120 J"
    ],
    "correctIndex": 3,
    "hint": "ΔU = Q + A với Q = −80 J (toả nhiệt), A = +200 J (nhận công).",
    "explanation": "Bước 1: Q = −80 J (khí toả nhiệt); A = +200 J (khí nhận công).\nBước 2: ΔU = Q + A = −80 + 200 = +120 J, nội năng tăng.\nKết quả +280 J do coi Q dương. Kết quả −120 J do nhầm dấu của kết quả. Kết quả −280 J do coi cả hai đại lượng đều âm. Quy ước: nhận vào mang dấu cộng, toả ra hoặc sinh ra mang dấu trừ."
  },
  {
    "id": "P12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: quá trình đẳng nhiệt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một lượng khí có thể tích 15 lít, áp suất 2 atm. Nén đẳng nhiệt đến thể tích 10 lít. Áp suất khí lúc này là:",
    "options": [
      "3 atm",
      "1,33 atm",
      "30 atm",
      "5 atm"
    ],
    "correctIndex": 0,
    "hint": "Quá trình đẳng nhiệt: dùng p₁V₁ = p₂V₂.",
    "explanation": "Bước 1: p₂ = p₁V₁/V₂ = 2 × 15/10 = 3 atm.\nKết quả 1,33 atm do đảo tỉ số (2 × 10/15). Kết quả 5 atm do lấy hiệu thể tích (15 − 10). Kết quả 30 atm do nhân p₁ với V₁ rồi quên chia cho V₂ (bỏ qua một vế). Thể tích giảm còn 2/3 nên áp suất tăng lên gấp 1,5 lần."
  },
  {
    "id": "P12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: hiệu suất Carnot",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ nhiệt lí tưởng làm việc giữa nguồn nóng 727 °C và nguồn lạnh 27 °C. Hiệu suất cực đại của động cơ là:",
    "options": [
      "3,7%",
      "70%",
      "30%",
      "96,3%"
    ],
    "correctIndex": 1,
    "hint": "Đổi sang Kelvin: T₁ = 1000 K; T₂ = 300 K; η = 1 − T₂/T₁.",
    "explanation": "Bước 1: T₁ = 727 + 273 = 1000 K; T₂ = 27 + 273 = 300 K.\nBước 2: η = 1 − 300/1000 = 0,7 = 70%.\nKết quả 30% là tỉ số T₂/T₁ (phần nhiệt toả ra). Kết quả 96,3% do dùng độ Celsius (1 − 27/727). Kết quả 3,7% do lấy 27/727. Đề thi thường bẫy bằng cách cho nhiệt độ Celsius."
  },
  {
    "id": "P12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: độ ẩm tương đối",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở 25 °C độ ẩm cực đại là 23,0 g/m³. Không khí có độ ẩm tuyệt đối 10,4 g/m³. Độ ẩm tương đối là:",
    "options": [
      "Khoảng 10,4%",
      "Khoảng 54,8%",
      "Khoảng 221%",
      "Khoảng 45,2%"
    ],
    "correctIndex": 3,
    "hint": "f = a/A × 100%.",
    "explanation": "Bước 1: f = a/A = 10,4/23,0 ≈ 0,452.\nBước 2: f ≈ 45,2%.\nKết quả 221% do chia ngược (A/a), độ ẩm tương đối không vượt 100%. Kết quả 10,4% do lấy trực tiếp số a làm phần trăm. Kết quả 54,8% là phần còn thiếu để bão hoà (1 − f). Độ ẩm tương đối cho biết không khí đã chứa bao nhiêu phần trăm lượng hơi nước tối đa."
  },
  {
    "id": "P12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: nước đá tan và nóng lên",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cần cung cấp nhiệt lượng bao nhiêu để làm tan hoàn toàn 0,3 kg nước đá ở 0 °C rồi đun nước thu được lên 30 °C? Cho λ = 3,34×10⁵ J/kg, c = 4200 J/kg·K.",
    "options": [
      "1,38×10⁵ J",
      "1,38×10⁶ J",
      "3,78×10⁴ J",
      "1,00×10⁵ J"
    ],
    "correctIndex": 0,
    "hint": "Hai giai đoạn: nóng chảy (λm) và nước nóng lên (mcΔt).",
    "explanation": "Bước 1: Nóng chảy: Q₁ = λm = 3,34×10⁵ × 0,3 = 100 200 J.\nBước 2: Nước nóng lên: Q₂ = 0,3 × 4200 × 30 = 37 800 J.\nBước 3: Q = Q₁ + Q₂ = 138 000 J = 1,38×10⁵ J.\nKết quả 1,00×10⁵ J chỉ có giai đoạn nóng chảy. Kết quả 3,78×10⁴ J chỉ có giai đoạn đun nóng nước. Kết quả 1,38×10⁶ J sai bậc 10 khi cộng."
  },
  {
    "id": "P12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: phương trình trạng thái",
    "category": "exam",
    "difficulty": "hard",
    "question": "Lượng khí có p₁ = 1 atm, V₁ = 12 lít, T₁ = 300 K. Sau biến đổi p₂ = 2,5 atm, T₂ = 375 K. Thể tích V₂ là:",
    "options": [
      "37,5 lít",
      "15 lít",
      "6 lít",
      "3,84 lít"
    ],
    "correctIndex": 2,
    "hint": "V₂ = V₁ × (p₁/p₂) × (T₂/T₁).",
    "explanation": "Bước 1: p₁/p₂ = 1/2,5 = 0,4; T₂/T₁ = 375/300 = 1,25.\nBước 2: V₂ = 12 × 0,4 × 1,25 = 6 lít.\nKết quả 37,5 lít do nhân cả hai tỉ số đảo (12 × 2,5 × 1,25). Kết quả 3,84 lít do đảo tỉ số nhiệt độ (12 × 0,4 × 0,8). Kết quả 15 lít chỉ tính ảnh hưởng của nhiệt độ (12 × 1,25), quên thay đổi áp suất. Kiểm tra: p₁V₁/T₁ = 12/300 = 0,04; p₂V₂/T₂ = 2,5×6/375 = 0,04 ✓."
  },
  {
    "id": "P12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: cân bằng nhiệt có nhiệt lượng kế",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thả khối đồng 0,5 kg (c = 380 J/kg·K) ở 100 °C vào nhiệt lượng kế bằng nhôm 0,1 kg (c = 880 J/kg·K) chứa 0,3 kg nước (c = 4200 J/kg·K) ở 20 °C. Nhiệt độ cân bằng xấp xỉ là:",
    "options": [
      "60,0 °C",
      "24,0 °C",
      "29,9 °C",
      "30,5 °C"
    ],
    "correctIndex": 2,
    "hint": "Q_toả (đồng) = Q_thu (nước + nhiệt lượng kế); cả hai cùng tăng từ 20 °C lên t.",
    "explanation": "Bước 1: Q_toả = 0,5 × 380 × (100 − t) = 190(100 − t).\nBước 2: Q_thu = (0,3 × 4200 + 0,1 × 880)(t − 20) = 1348(t − 20).\nBước 3: 19 000 − 190t = 1348t − 26 960 ⇒ 45 960 = 1538t ⇒ t ≈ 29,9 °C.\nKết quả 30,5 °C do bỏ qua nhiệt dung của nhiệt lượng kế. Kết quả 60,0 °C do lấy trung bình cộng. Kết quả 24,0 °C do đảo khối lượng đồng và nước."
  },
  {
    "id": "P12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: tốc độ phân tử khí",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tốc độ căn quân phương của phân tử nitrogen N₂ (M = 28 g/mol) ở 127 °C xấp xỉ là bao nhiêu? Cho R = 8,31 J/(mol·K).",
    "options": [
      "Khoảng 517 m/s",
      "Khoảng 336 m/s",
      "Khoảng 597 m/s",
      "Khoảng 487 m/s"
    ],
    "correctIndex": 2,
    "hint": "v = √(3RT/M) với T = 400 K, M = 0,028 kg/mol.",
    "explanation": "Bước 1: T = 127 + 273 = 400 K; 3RT = 3 × 8,31 × 400 = 9972.\nBước 2: v² = 9972/0,028 ≈ 3,56×10⁵ ⇒ v ≈ 597 m/s.\nKết quả 517 m/s ứng với 27 °C (T = 300 K). Kết quả 487 m/s do dùng hệ số 2 thay vì 3 (đó là tốc độ có xác suất lớn nhất). Kết quả 336 m/s do dùng T = 127 (độ Celsius) thay vì 400 K."
  },
  {
    "id": "P12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: lực từ lên dây dẫn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đoạn dây dài 0,2 m, dòng điện 6 A, đặt vuông góc với từ trường đều B = 0,25 T. Lực từ tác dụng lên dây là:",
    "options": [
      "0,3 N",
      "1,2 N",
      "0,05 N",
      "1,5 N"
    ],
    "correctIndex": 0,
    "hint": "F = BIl với dây vuông góc B.",
    "explanation": "F = BIl sin90° = 0,25 × 6 × 0,2 = 0,3 N.\nKết quả 1,5 N do quên chiều dài (B × I). Kết quả 0,05 N do quên cường độ dòng điện (B × l). Kết quả 1,2 N do quên cảm ứng từ (I × l). Cần đủ ba đại lượng B, I, l trong công thức. Kiểm tra đơn vị: T·A·m = N, và kết quả 0,3 N là hợp lí cho đoạn dây ngắn 20 cm trong từ trường 0,25 T."
  },
  {
    "id": "P12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: số neutron của uranium-238",
    "category": "exam",
    "difficulty": "easy",
    "question": "Số neutron trong hạt nhân ²³⁸₉₂U là:",
    "options": [
      "92",
      "146",
      "238",
      "330"
    ],
    "correctIndex": 1,
    "hint": "Số neutron N = A − Z (số khối trừ số proton).",
    "explanation": "N = A − Z = 238 − 92 = 146 neutron.\nKết quả 92 là số proton. Kết quả 238 là tổng số nucleon. Kết quả 330 do cộng A với Z. Uranium-238 có 92 proton và 146 neutron. Phép kiểm tra: 92 + 146 = 238 = A. Đồng vị ²³⁸U chiếm khoảng 99,3% uranium tự nhiên và có nhiều hơn ²³⁵U (143 neutron) ba neutron."
  },
  {
    "id": "P12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: phóng xạ alpha của radon",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hạt nhân ²²²₈₆Rn phóng xạ α. Hạt nhân con tạo thành là:",
    "options": [
      "²²⁶₈₈Ra",
      "²²²₈₇Fr",
      "²¹⁸₈₆Rn",
      "²¹⁸₈₄Po"
    ],
    "correctIndex": 3,
    "hint": "Phóng xạ α làm số khối giảm 4 và số proton giảm 2.",
    "explanation": "Hạt α là ⁴₂He nên hạt nhân con có A = 222 − 4 = 218 và Z = 86 − 2 = 84, tức polonium ²¹⁸₈₄Po. Kết quả ²²²₈₇Fr ứng với phóng xạ β⁻ (A giữ nguyên, Z tăng 1). Kết quả ²¹⁸₈₆Rn chỉ giảm số khối mà không giảm Z. Kết quả ²²⁶₈₈Ra là hạt nhân mẹ của Rn (Ra phóng xạ α tạo Rn), chiều phản ứng ngược."
  },
  {
    "id": "P12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: bán kính quỹ đạo proton",
    "category": "exam",
    "difficulty": "medium",
    "question": "Proton (m = 1,67×10⁻²⁷ kg, e = 1,6×10⁻¹⁹ C) bay với tốc độ 4×10⁵ m/s vuông góc vào từ trường đều B = 0,2 T. Bán kính quỹ đạo là:",
    "options": [
      "Khoảng 4,18 cm",
      "Khoảng 1,14×10⁻³ cm",
      "Khoảng 2,09 cm",
      "Khoảng 0,209 cm"
    ],
    "correctIndex": 2,
    "hint": "Lực Lorentz là lực hướng tâm nên r = mv/(eB).",
    "explanation": "Bước 1: r = mv/(eB) = 1,67×10⁻²⁷ × 4×10⁵/(1,6×10⁻¹⁹ × 0,2).\nBước 2: Tử số = 6,68×10⁻²² ; mẫu số = 3,2×10⁻²⁰ ⇒ r ≈ 2,09×10⁻² m ≈ 2,09 cm.\nKết quả 4,18 cm do nhân đôi (B = 0,1 T hoặc dùng 2mv). Kết quả 0,209 cm do sai bậc 10. Kết quả 1,14×10⁻³ cm là bán kính khi dùng nhầm khối lượng electron 9,1×10⁻³¹ kg."
  },
  {
    "id": "P12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: suất điện động cảm ứng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cuộn dây 50 vòng, từ thông qua mỗi vòng giảm đều từ 0,05 Wb xuống 0,01 Wb trong 0,04 s. Độ lớn suất điện động cảm ứng là:",
    "options": [
      "1 V",
      "50 V",
      "75 V",
      "2 V"
    ],
    "correctIndex": 1,
    "hint": "|e| = N|ΔΦ|/Δt.",
    "explanation": "Bước 1: |ΔΦ| = 0,05 − 0,01 = 0,04 Wb.\nBước 2: |e| = N|ΔΦ|/Δt = 50 × 0,04/0,04 = 50 V.\nKết quả 1 V do quên nhân số vòng N. Kết quả 75 V do cộng hai giá trị từ thông (ΔΦ = 0,05 + 0,01 = 0,06 Wb) thay vì lấy hiệu. Kết quả 2 V do quên chia cho Δt (chỉ lấy N·ΔΦ = 2). Chú ý Δt tính bằng giây."
  },
  {
    "id": "P12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: năng lượng liên kết riêng của lithium-7",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hạt nhân ⁷₃Li có khối lượng 7,0144 u. Cho m_p = 1,0073 u, m_n = 1,0087 u, 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của ⁷Li xấp xỉ là:",
    "options": [
      "39,4 MeV/nucleon",
      "5,63 MeV/nucleon",
      "9,85 MeV/nucleon",
      "13,1 MeV/nucleon"
    ],
    "correctIndex": 1,
    "hint": "Δm = 3m_p + 4m_n − m_Li; ε = Δm × 931,5/7.",
    "explanation": "Bước 1: 3 × 1,0073 + 4 × 1,0087 = 3,0219 + 4,0348 = 7,0567 u ⇒ Δm = 7,0567 − 7,0144 = 0,0423 u.\nBước 2: E_lk = 0,0423 × 931,5 ≈ 39,4 MeV.\nBước 3: ε = 39,4/7 ≈ 5,63 MeV/nucleon.\nKết quả 39,4 MeV/nucleon là năng lượng liên kết toàn phần. Kết quả 13,1 MeV/nucleon do chia cho 3 (số proton). Kết quả 9,85 MeV/nucleon do chia cho 4 (số neutron)."
  },
  {
    "id": "P12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: phần trăm hạt nhân còn lại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một chất phóng xạ có chu kì bán rã 2 giờ. Sau 7 giờ, phần trăm số hạt nhân còn lại so với ban đầu xấp xỉ là:",
    "options": [
      "6,25%",
      "17,7%",
      "8,8%",
      "12,5%"
    ],
    "correctIndex": 2,
    "hint": "N/N₀ = 2^(−t/T) với t/T = 3,5.",
    "explanation": "Bước 1: t/T = 7/2 = 3,5.\nBước 2: N/N₀ = 2⁻³·⁵ = 1/(8 × √2) ≈ 0,0884 = 8,8%.\nKết quả 12,5% ứng với đúng 3 chu kì (6 giờ). Kết quả 6,25% ứng với 4 chu kì (8 giờ). Kết quả 17,7% ứng với 2,5 chu kì (5 giờ). Thời gian 7 giờ nằm giữa 3 và 4 chu kì nên kết quả phải nằm giữa 6,25% và 12,5%."
  },
  {
    "id": "P12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: electron tăng tốc rồi vào từ trường",
    "category": "exam",
    "difficulty": "hard",
    "question": "Electron (m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C) được tăng tốc từ nghỉ qua hiệu điện thế 300 V rồi bay vuông góc vào từ trường đều B = 1×10⁻³ T. Bán kính quỹ đạo là:",
    "options": [
      "Khoảng 4,13 cm",
      "Khoảng 8,26 cm",
      "Khoảng 5,84 cm",
      "Khoảng 0,584 cm"
    ],
    "correctIndex": 2,
    "hint": "eU = ½mv² ⇒ v = √(2eU/m); sau đó r = mv/(eB).",
    "explanation": "Bước 1: v = √(2 × 1,6×10⁻¹⁹ × 300/9,1×10⁻³¹) = √(1,055×10¹⁴) ≈ 1,03×10⁷ m/s.\nBước 2: r = mv/(eB) = 9,1×10⁻³¹ × 1,03×10⁷/(1,6×10⁻¹⁹ × 10⁻³) ≈ 5,84×10⁻² m = 5,84 cm.\nKết quả 4,13 cm do quên hệ số 2 trong công thức tốc độ. Kết quả 8,26 cm do nhân thêm √2. Kết quả 0,584 cm do sai bậc 10."
  },
  {
    "id": "P12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: số phân hạch mỗi giây của lò phản ứng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một lò phản ứng hạt nhân có công suất nhiệt 100 MW. Mỗi phân hạch toả 200 MeV (1 MeV = 1,6×10⁻¹³ J). Số phân hạch xảy ra trong mỗi giây xấp xỉ là:",
    "options": [
      "6,3×10²⁰",
      "3,1×10¹²",
      "3,1×10²⁴",
      "3,1×10¹⁸"
    ],
    "correctIndex": 3,
    "hint": "Năng lượng mỗi phân hạch = 200 × 1,6×10⁻¹³ J; số phân hạch mỗi giây = P/E₁.",
    "explanation": "Bước 1: E₁ = 200 × 1,6×10⁻¹³ = 3,2×10⁻¹¹ J.\nBước 2: Công suất 100 MW = 10⁸ J/s ⇒ N = 10⁸/3,2×10⁻¹¹ ≈ 3,1×10¹⁸ phân hạch/s.\nKết quả 6,3×10²⁰ do quên nhân 200 MeV (dùng 1 MeV mỗi phân hạch). Kết quả 3,1×10²⁴ do dùng 200 eV thay vì 200 MeV. Kết quả 3,1×10¹² do nhầm 100 MW thành 100 W."
  },
  {
    "id": "P12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề: động năng neutron trong phản ứng D - D",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phản ứng ²₁H + ²₁H → ³₂He + ¹₀n với m_D = 2,0136 u; m_He = 3,0149 u; m_n = 1,0087 u (1 u = 931,5 MeV/c²). Coi hai hạt D ban đầu có động năng không đáng kể. Động năng của neutron sinh ra xấp xỉ là:",
    "options": [
      "Khoảng 2,5 MeV",
      "Khoảng 3,35 MeV",
      "Khoảng 1,68 MeV",
      "Khoảng 0,84 MeV"
    ],
    "correctIndex": 0,
    "hint": "Tính Q = (2m_D − m_He − m_n)c²; hai hạt sinh ra có động lượng bằng nhau về độ lớn nên động năng tỉ lệ nghịch với khối lượng.",
    "explanation": "Bước 1: Δm = 2 × 2,0136 − (3,0149 + 1,0087) = 4,0272 − 4,0236 = 0,0036 u ⇒ Q = 0,0036 × 931,5 ≈ 3,35 MeV.\nBước 2: p_He = p_n ⇒ K_n/K_He = m_He/m_n ≈ 2,99. Do đó K_n = Q × m_He/(m_He + m_n) = 3,35 × 3,0149/4,0236 ≈ 2,5 MeV.\nKết quả 3,35 MeV là tổng động năng của cả hai hạt. Kết quả 0,84 MeV là động năng của ³He. Kết quả 1,68 MeV do chia đôi năng lượng."
  }
];

export const getQuestionsByWeekPhysics12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_PHYSICS12.filter(q => q.week === num);
};

export const getFilteredQuestionsPhysics12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_PHYSICS12];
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
