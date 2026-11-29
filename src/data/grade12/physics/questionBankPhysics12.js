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
    "id": "phys12_w1_q1",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q2",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q3",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q4",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q5",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
    "question": "Hai chất lỏng A và B có cùng khối lượng, được đun bằng hai bếp cùng công suất không đổi (nhiệt toả ra bị thu hết). Đồ thị nhiệt độ theo thời gian của A dốc hơn đồ thị của B. Kết luận nào đúng?",
    "options": [
      "Nhiệt dung riêng của A nhỏ hơn của B",
      "Không so sánh được vì chưa biết nhiệt độ ban đầu",
      "Nhiệt dung riêng của A lớn hơn của B",
      "Nhiệt dung riêng của A bằng của B"
    ],
    "correctIndex": 0,
    "hint": "Nhiệt lượng nhận được Q = Pt = mcΔt, suy ra độ dốc Δt/t = P/(mc).",
    "explanation": "Bước 1: Vì Q = P·t = m·c·Δt nên độ dốc của đồ thị Δt/t = P/(m·c).\nBước 2: P và m như nhau nên độ dốc tỉ lệ nghịch với c. A dốc hơn → c của A nhỏ hơn c của B.\nPhương án 'lớn hơn' là lỗi đảo quan hệ. Phương án cuối sai vì độ dốc không phụ thuộc nhiệt độ ban đầu. Ví dụ: dầu ăn nóng nhanh hơn nước trong cùng điều kiện vì c dầu (≈ 2000) nhỏ hơn c nước (4200)."
  },
  {
    "id": "phys12_w1_q6",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q7",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
    "question": "Một viên đạn chì bay với tốc độ 200 m/s cắm vào tường, toàn bộ động năng chuyển thành nhiệt làm nóng viên đạn. Cho c_chì = 130 J/(kg·K). Độ tăng nhiệt độ của viên đạn xấp xỉ bao nhiêu?",
    "options": [
      "4,8 K",
      "3,1 K",
      "154 K",
      "308 K"
    ],
    "correctIndex": 2,
    "hint": "Cho ½mv² = mcΔt; khối lượng m triệt tiêu hai vế.",
    "explanation": "Bước 1: ½mv² = mcΔt ⇒ Δt = v²/(2c).\nBước 2: Δt = 200²/(2 × 130) = 40 000/260 ≈ 153,8 K ≈ 154 K.\nPhương án 308 K do quên hệ số ½ (40 000/130). Phương án 3,1 K do chia nhầm cho khối lượng (lấy động năng ½×0,02×200² = 400 J rồi chia cho 130 mà không chia cho m). Phương án 4,8 K do dùng c của nước 4200 (20 000/4200). Độ tăng nhiệt này không phụ thuộc khối lượng viên đạn."
  },
  {
    "id": "phys12_w1_q8",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q9",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w1_q10",
    "week": 1,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nhiệt độ, thang đo nhiệt độ Kelvin và nhiệt dung riêng",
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
    "id": "phys12_w2_q1",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q2",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q3",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q4",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q5",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q6",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q7",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q8",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "hard",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q9",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w2_q10",
    "week": 2,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Nhiệt nóng chảy riêng và nhiệt hóa hơi riêng",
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
    "id": "phys12_w3_q1",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q2",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q3",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q4",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q5",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
    "question": "Khi bơm xe đạp nhanh, thân bơm nóng lên. Nguyên nhân chủ yếu nhìn từ định luật I là:",
    "options": [
      "Nội năng khí không đổi nên nhiệt độ không đổi",
      "Nén nhanh nên Q ≈ 0 và A > 0, do đó ΔU > 0 làm khí nóng lên",
      "Khí nhận nhiệt từ môi trường nhiều hơn công nén",
      "Khí giãn nở nên toả nhiệt ra thành bơm"
    ],
    "correctIndex": 1,
    "hint": "Nén nhanh thì khí chưa kịp trao đổi nhiệt với ngoài (Q ≈ 0).",
    "explanation": "Khi nén nhanh, khí không kịp trao đổi nhiệt với môi trường nên Q ≈ 0. Công nén A > 0 nên ΔU = Q + A ≈ A > 0: nội năng tăng, nhiệt độ khí tăng, truyền sang thân bơm. (Một phần nóng còn do ma sát của pittông.) Phương án 'giãn nở' sai vì pittông bị nén. Phương án 'nội năng không đổi' chỉ đúng với quá trình đẳng nhiệt chậm. Phương án cuối sai vì môi trường không cung cấp nhiều nhiệt trong thời gian ngắn."
  },
  {
    "id": "phys12_w3_q6",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q7",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q8",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q9",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w3_q10",
    "week": 3,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "hard",
    "topic": "Định luật I nhiệt động lực học: Nội năng, nhiệt lượng và công",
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
    "id": "phys12_w4_q1",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q2",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q3",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q4",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q5",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
    "question": "Theo biểu thức η = 1 − T₂/T₁ của động cơ Carnot, hiệu suất bằng 100% chỉ có thể xảy ra khi:",
    "options": [
      "T₂ = 273 K",
      "T₁ = T₂",
      "T₂ = 0 K hoặc T₁ lớn vô hạn, điều không thể đạt được trong thực tế",
      "T₁ = 273 K"
    ],
    "correctIndex": 2,
    "hint": "Cho 1 − T₂/T₁ = 1, tìm điều kiện của T₂ và T₁.",
    "explanation": "η = 1 ⇔ T₂/T₁ = 0 ⇔ T₂ = 0 K hoặc T₁ → ∞. Cả hai đều không thực hiện được (không thể đạt độ không tuyệt đối, không có nguồn nhiệt vô hạn). Vì vậy mọi động cơ nhiệt đều có η < 100% và phải toả một phần nhiệt cho nguồn lạnh. Phương án T₁ = T₂ cho η = 0 (không sinh công). Hai phương án còn lại là nhầm 273 K với điều kiện của hiệu suất: 273 K chỉ là điểm đóng băng của nước."
  },
  {
    "id": "phys12_w4_q6",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q7",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q8",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q9",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w4_q10",
    "week": 4,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Chu trình Carnot và hiệu suất động cơ nhiệt",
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
    "id": "phys12_w5_q1",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật II nhiệt động lực học và Entropy",
    "question": "Phát biểu nào sau đây là cách phát biểu của Clausius về định luật II nhiệt động lực học?",
    "options": [
      "Nhiệt không thể tự truyền từ vật lạnh sang vật nóng hơn",
      "Năng lượng không tự sinh ra, không tự mất đi",
      "Không thể chế tạo động cơ nhiệt có hiệu suất 100%",
      "Nhiệt độ của hệ cô lập luôn giảm theo thời gian"
    ],
    "correctIndex": 0,
    "hint": "Clausius nói về chiều truyền nhiệt tự nhiên giữa hai vật.",
    "explanation": "Phát biểu Clausius: nhiệt không thể tự động truyền từ vật lạnh sang vật nóng hơn (nếu không có tác động bên ngoài như công của máy nén). Phát biểu 'không có động cơ hiệu suất 100%' là hệ quả/cách nói gần với Kelvin - Planck. Phát biểu 'năng lượng không tự sinh ra hay mất đi' là định luật bảo toàn năng lượng (định luật I). Phương án cuối sai vì nhiệt độ của hệ cô lập tiến tới cân bằng chứ không luôn giảm."
  },
  {
    "id": "phys12_w5_q2",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật II nhiệt động lực học và Entropy",
    "question": "Theo phát biểu Kelvin - Planck, điều nào sau đây là không thể thực hiện?",
    "options": [
      "Chế tạo tủ lạnh dùng điện để làm lạnh",
      "Chế tạo động cơ nhiệt có hiệu suất nhỏ hơn 100%",
      "Chế tạo động cơ hoạt động theo chu trình, chỉ nhận nhiệt từ một nguồn và biến hoàn toàn thành công",
      "Dùng hơi nước nóng để quay tua-bin"
    ],
    "correctIndex": 2,
    "hint": "Kelvin - Planck: không thể biến hoàn toàn nhiệt thành công trong chu trình với một nguồn nhiệt duy nhất.",
    "explanation": "Kelvin - Planck: không thể chế tạo động cơ chạy theo chu trình mà chỉ lấy nhiệt từ một nguồn rồi biến toàn bộ thành công. Muốn có công liên tục phải có thêm nguồn lạnh để toả bớt nhiệt. Các phương án còn lại đều thực hiện được: tủ lạnh dùng công điện để chuyển nhiệt (không vi phạm vì có tiêu tốn công), mọi động cơ thực đều có η < 100%, tua-bin hơi nước là động cơ nhiệt có nguồn nóng (lò hơi) và nguồn lạnh (bình ngưng)."
  },
  {
    "id": "phys12_w5_q3",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật II nhiệt động lực học và Entropy",
    "question": "Quá trình nào sau đây là bất thuận nghịch trong thực tế?",
    "options": [
      "Dao động của con lắc lí tưởng không có ma sát",
      "Chu trình Carnot lí tưởng",
      "Giãn khí đẳng nhiệt vô cùng chậm (chuẩn tĩnh) trong xilanh lí tưởng",
      "Cốc nước nóng để trong phòng nguội dần đến nhiệt độ phòng"
    ],
    "correctIndex": 3,
    "hint": "Quá trình bất thuận nghịch là quá trình không thể tự diễn ra theo chiều ngược lại.",
    "explanation": "Nhiệt truyền từ cốc nước nóng ra không khí lạnh hơn xảy ra tự nhiên, nhưng quá trình ngược (nước tự nóng lên bằng cách lấy nhiệt từ không khí lạnh hơn) không bao giờ tự xảy ra: đó là quá trình bất thuận nghịch, phù hợp phát biểu Clausius. Ba phương án còn lại là các mô hình lí tưởng (không ma sát, chuẩn tĩnh, thuận nghịch). Thực tế mọi quá trình tự nhiên đều bất thuận nghịch ở mức độ nào đó, do ma sát, truyền nhiệt, khuếch tán."
  },
  {
    "id": "phys12_w5_q4",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w5_q5",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w5_q6",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Định luật II nhiệt động lực học và Entropy",
    "question": "Tủ lạnh lấy nhiệt từ ngăn lạnh (nhiệt độ thấp) đưa ra dàn nóng phía sau tủ (nhiệt độ cao hơn). Điều này có vi phạm phát biểu Clausius không?",
    "options": [
      "Có, vì nhiệt truyền từ lạnh sang nóng",
      "Không, vì quá trình này không tự xảy ra mà cần tiêu thụ công của động cơ điện",
      "Có, vì tủ lạnh không toả nhiệt",
      "Không, vì nhiệt độ ngăn lạnh thực ra cao hơn dàn nóng"
    ],
    "correctIndex": 1,
    "hint": "Phát biểu Clausius cấm sự truyền nhiệt TỰ ĐỘNG (không có tác động bên ngoài) từ lạnh sang nóng.",
    "explanation": "Clausius chỉ cấm nhiệt truyền từ vật lạnh sang vật nóng một cách tự phát. Tủ lạnh dùng công điện A của máy nén để cưỡng bức quá trình đó: nhiệt toả ra dàn nóng Q₁ = Q₂ + A, lớn hơn nhiệt lấy từ ngăn lạnh Q₂. Entropy của toàn hệ (tủ, điện, môi trường) vẫn tăng. Phương án 'có vi phạm' bỏ quên vai trò của công. Phương án cuối sai về sự kiện vật lí: dàn nóng luôn có nhiệt độ cao hơn ngăn lạnh."
  },
  {
    "id": "phys12_w5_q7",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w5_q8",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w5_q9",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w5_q10",
    "week": 5,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật II nhiệt động lực học và Entropy",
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
    "id": "phys12_w6_q1",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
    "question": "Đặc điểm nào sau đây thuộc mô hình khí lí tưởng?",
    "options": [
      "Các phân tử hút nhau bằng lực đáng kể ở khoảng cách xa",
      "Phân tử đứng yên, chỉ dao động quanh vị trí cân bằng",
      "Thể tích riêng của các phân tử bằng thể tích bình chứa",
      "Kích thước phân tử rất nhỏ so với khoảng cách giữa chúng; chỉ tương tác khi va chạm"
    ],
    "correctIndex": 3,
    "hint": "Khí lí tưởng bỏ qua thể tích phân tử và lực tương tác phân tử, trừ lúc va chạm.",
    "explanation": "Mô hình khí lí tưởng: (1) khí gồm rất nhiều phân tử, kích thước nhỏ không đáng kể so với khoảng cách trung bình giữa chúng; (2) các phân tử chuyển động hỗn loạn không ngừng; (3) bỏ qua tương tác giữa các phân tử trừ lúc va chạm; (4) va chạm giữa các phân tử với nhau và với thành bình là va chạm đàn hồi. Phương án có lực hút đáng kể hoặc phân tử đứng yên thuộc chất lỏng, chất rắn. Phương án cuối vô lí vì phân tử chiếm thể tích nhỏ trong bình."
  },
  {
    "id": "phys12_w6_q2",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q3",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q4",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q5",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q6",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q7",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q8",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q9",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w6_q10",
    "week": 6,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Thuyết động học phân tử: Áp suất và nhiệt độ của khí",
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
    "id": "phys12_w7_q1",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q2",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
    "question": "Nhiệt độ tuyệt đối của một lượng khí tăng lên 4 lần. Tốc độ căn quân phương của phân tử khí tăng lên:",
    "options": [
      "4 lần",
      "1,41 lần",
      "2 lần",
      "16 lần"
    ],
    "correctIndex": 2,
    "hint": "v_rms = √(3kT/m) nên v_rms tỉ lệ với căn bậc hai của T.",
    "explanation": "Từ v_rms = √(3kT/m) suy ra v₂/v₁ = √(T₂/T₁) = √4 = 2.\nPhương án 4 lần nhầm v tỉ lệ thuận với T (đó là động năng). Phương án 16 lần nhầm v tỉ lệ với T². Phương án 1,41 lần là √2, ứng với trường hợp T tăng gấp đôi. Nhớ: động năng ∝ T, còn tốc độ ∝ √T."
  },
  {
    "id": "phys12_w7_q3",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q4",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q5",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
    "question": "Ở cùng nhiệt độ, tỉ số tốc độ căn quân phương của phân tử helium (M = 4 g/mol) và argon (M = 40 g/mol) là bao nhiêu?",
    "options": [
      "Khoảng 3,16",
      "1",
      "0,316",
      "10"
    ],
    "correctIndex": 0,
    "hint": "v_rms tỉ lệ nghịch với √M khi T như nhau.",
    "explanation": "Bước 1: v_He/v_Ar = √(M_Ar/M_He) = √(40/4) = √10.\nBước 2: √10 ≈ 3,16.\nPhương án 10 là tỉ số khối lượng, quên lấy căn. Phương án 0,316 là nghịch đảo (nhầm phân tử nhẹ chạy chậm hơn). Phương án 1 là tỉ số động năng tịnh tiến trung bình (bằng nhau vì cùng T), không phải tỉ số tốc độ. Vì vậy He khuếch tán và thoát ra khỏi lỗ hở nhanh hơn Ar."
  },
  {
    "id": "phys12_w7_q6",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q7",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q8",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q9",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w7_q10",
    "week": 7,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Phân bố Maxwell - Boltzmann: Tốc độ chuyển động phân tử khí",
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
    "id": "phys12_w8_q1",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q2",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q3",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q4",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q5",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q6",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q7",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q8",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q9",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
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
    "id": "phys12_w8_q10",
    "week": 8,
    "stage": 1,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Thực hành: Đo nhiệt dung riêng và nhiệt nóng chảy của chất rắn",
    "question": "Dùng điện trở đun 0,4 kg dầu ăn bằng nguồn 12 V, cường độ dòng điện 5 A trong 5 phút; nhiệt độ dầu tăng từ 20 °C lên 40 °C. Biết 90% điện năng chuyển thành nhiệt cho dầu. Nhiệt dung riêng của dầu xấp xỉ là:",
    "options": [
      "2500 J/(kg·K)",
      "2250 J/(kg·K)",
      "2025 J/(kg·K)",
      "37,5 J/(kg·K)"
    ],
    "correctIndex": 2,
    "hint": "Điện năng A = UIt (t đổi ra giây); nhiệt có ích Q = 0,9A = mcΔt.",
    "explanation": "Bước 1: t = 5 phút = 300 s; A = UIt = 12 × 5 × 300 = 18 000 J.\nBước 2: Q = 0,9 × 18 000 = 16 200 J.\nBước 3: c = Q/(mΔt) = 16 200/(0,4 × 20) = 2025 J/(kg·K).\nPhương án 2250 do bỏ qua hiệu suất 90%. Phương án 2500 do chia cho 0,9 thay vì nhân. Phương án 37,5 do quên đổi phút sang giây (t = 5). Kết quả gần với giá trị tham khảo của dầu ăn (khoảng 2000 J/kg·K)."
  },
  {
    "id": "phys12_w9_q1",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q2",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q3",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
    "question": "Động cơ Carnot làm việc giữa nguồn nóng 600 K và nguồn lạnh 300 K có hiệu suất cực đại là:",
    "options": [
      "100%",
      "200%",
      "50%",
      "25%"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức η = 1 − T₂/T₁ với T tính bằng K.",
    "explanation": "η = 1 − T₂/T₁ = 1 − 300/600 = 0,5 = 50%.\nPhương án 200% là T₁/T₂ (hiệu suất không bao giờ vượt 100%). Phương án 100% không thể đạt được vì cần T₂ = 0 K. Phương án 25% không có cơ sở tính toán. Nhớ: nhiệt độ trong công thức phải là nhiệt độ Kelvin."
  },
  {
    "id": "phys12_w9_q4",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q5",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q6",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q7",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q8",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q9",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w9_q10",
    "week": 9,
    "stage": 1,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập Vật lí Nhiệt & Kiểm tra Học kỳ I",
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
    "id": "phys12_w10_q1",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q2",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q3",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q4",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q5",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q6",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q7",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q8",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q9",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w10_q10",
    "week": 10,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Mô hình khí lí tưởng và phương trình trạng thái",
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
    "id": "phys12_w11_q1",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q2",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q3",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q4",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q5",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q6",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q7",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q8",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q9",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w11_q10",
    "week": 11,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Định luật Boyle - Mariotte: Quá trình đẳng nhiệt",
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
    "id": "phys12_w12_q1",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q2",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q3",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q4",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q5",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q6",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q7",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q8",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w12_q9",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Charles: Quá trình đẳng tích",
    "question": "Trên đồ thị (T, p) có hai đường đẳng tích của cùng một lượng khí, hệ số góc lần lượt là 200 Pa/K (đường 1) và 100 Pa/K (đường 2). Tỉ số thể tích V₁/V₂ là:",
    "options": [
      "1/4",
      "2",
      "1",
      "1/2"
    ],
    "correctIndex": 3,
    "hint": "Hệ số góc của đường đẳng tích là nR/V, tỉ lệ nghịch với V.",
    "explanation": "Bước 1: Hệ số góc k = nR/V ⇒ V = nR/k (n và R như nhau).\nBước 2: V₁/V₂ = k₂/k₁ = 100/200 = 1/2.\nVậy đường dốc hơn ứng với thể tích nhỏ hơn. Phương án 2 là tỉ số hệ số góc k₁/k₂ (quên rằng V tỉ lệ nghịch với k). Phương án 1/4 do bình phương tỉ số. Phương án 1 chỉ đúng nếu hai đường trùng nhau. Quy tắc: cùng nhiệt độ, thể tích nhỏ hơn thì áp suất lớn hơn."
  },
  {
    "id": "phys12_w12_q10",
    "week": 12,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Định luật Charles: Quá trình đẳng tích",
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
    "id": "phys12_w13_q1",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q2",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q3",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q4",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
    "question": "Xilanh thẳng đứng, pittông tự do chuyển động không ma sát, giữ áp suất khí không đổi. Cột khí cao 20 cm ở 27 °C. Nung khí đến 87 °C. Chiều cao cột khí khi đó là:",
    "options": [
      "64,6 cm",
      "6,2 cm",
      "24 cm",
      "20 cm"
    ],
    "correctIndex": 2,
    "hint": "Tiết diện không đổi nên V tỉ lệ với chiều cao; áp dụng V₁/T₁ = V₂/T₂ với T tính bằng Kelvin.",
    "explanation": "Bước 1: T₁ = 300 K; T₂ = 360 K.\nBước 2: h₂ = h₁T₂/T₁ = 20 × 360/300 = 24 cm.\nPhương án 20 cm bỏ qua sự dãn nở. Phương án 64,6 cm do dùng độ Celsius (20 × 87/27). Phương án 6,2 cm do đảo tỉ số và dùng độ Celsius (20 × 27/87). Quy tắc: mọi tỉ số trong định luật khí phải dùng nhiệt độ Kelvin."
  },
  {
    "id": "phys12_w13_q5",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q6",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q7",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q8",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q9",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w13_q10",
    "week": 13,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Định luật Gay-Lussac: Quá trình đẳng áp",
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
    "id": "phys12_w14_q1",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q2",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q3",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q4",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q5",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
    "question": "Một bóng thám không ở mặt đất có V₁ = 2 m³, p₁ = 1 atm, T₁ = 300 K. Ở độ cao lớn, p₂ = 0,25 atm và T₂ = 240 K. Thể tích bóng ở độ cao đó là:",
    "options": [
      "8,0 m³",
      "10,0 m³",
      "3,2 m³",
      "6,4 m³"
    ],
    "correctIndex": 3,
    "hint": "V₂ = V₁ × (p₁/p₂) × (T₂/T₁).",
    "explanation": "Bước 1: p₁/p₂ = 1/0,25 = 4; T₂/T₁ = 240/300 = 0,8.\nBước 2: V₂ = 2 × 4 × 0,8 = 6,4 m³.\nPhương án 8,0 m³ bỏ qua ảnh hưởng của nhiệt độ giảm (chỉ do giảm áp suất). Phương án 10,0 m³ do đảo tỉ số nhiệt độ (2 × 4 × 1,25). Phương án 3,2 m³ do chia cho tỉ số áp suất thay vì nhân. Áp suất giảm làm bóng nở ra, nhiệt độ giảm làm bóng co lại bớt."
  },
  {
    "id": "phys12_w14_q6",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q7",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q8",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q9",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w14_q10",
    "week": 14,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Vận dụng phương trình pV/T = const cho quá trình bất kỳ",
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
    "id": "phys12_w15_q1",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q2",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q3",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
    "question": "Một lượng khí ở thể tích 4 lít, áp suất 2 atm. Nén đẳng nhiệt đến thể tích 1 lít, áp suất khí là:",
    "options": [
      "0,5 atm",
      "6 atm",
      "8 atm",
      "2 atm"
    ],
    "correctIndex": 2,
    "hint": "Định luật Boyle - Mariotte: p₁V₁ = p₂V₂.",
    "explanation": "p₂ = p₁V₁/V₂ = 2 × 4/1 = 8 atm.\nPhương án 0,5 atm do đảo tỉ số thể tích. Phương án 2 atm bỏ qua thay đổi. Phương án 6 atm do lấy hiệu (4 − 1) cộng với 2 hoặc nhầm công thức. Thể tích giảm 4 lần nên áp suất tăng 4 lần (2 → 8 atm)."
  },
  {
    "id": "phys12_w15_q4",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q5",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q6",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
    "question": "Khí có p₁ = 2 atm, V₁ = 5 lít, T₁ = 300 K. Sau biến đổi p₂ = 4 atm, T₂ = 900 K. Thể tích V₂ là:",
    "options": [
      "2,5 lít",
      "30 lít",
      "1,67 lít",
      "7,5 lít"
    ],
    "correctIndex": 3,
    "hint": "V₂ = V₁ × (p₁/p₂) × (T₂/T₁).",
    "explanation": "Bước 1: p₁/p₂ = 2/4 = 0,5; T₂/T₁ = 900/300 = 3.\nBước 2: V₂ = 5 × 0,5 × 3 = 7,5 lít.\nPhương án 1,67 lít do đảo tỉ số nhiệt độ (5 × 0,5/3). Phương án 30 lít do nhân cả hai tỉ số đảo (5 × 2 × 3). Phương án 2,5 lít do bỏ qua ảnh hưởng của nhiệt độ (5 × 0,5). Áp suất tăng 2 lần làm V giảm 2 lần, nhiệt độ tăng 3 lần làm V tăng 3 lần."
  },
  {
    "id": "phys12_w15_q7",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q8",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q9",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w15_q10",
    "week": 15,
    "stage": 2,
    "semester": 1,
    "category": "exam",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Vật Lí 12",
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
    "id": "phys12_w16_q1",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q2",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q3",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q4",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q5",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q6",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q7",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q8",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q9",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w16_q10",
    "week": 16,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "hard",
    "topic": "Độ ẩm không khí, điểm sương và ứng dụng thực tế",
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
    "id": "phys12_w17_q1",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q2",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q3",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "easy",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q4",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q5",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q6",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q7",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
    "question": "Hai ống mao dẫn thuỷ tinh có đường kính 0,5 mm và 1,5 mm cùng nhúng vào nước. Tỉ số độ cao cột nước dâng h₁/h₂ trong hai ống là:",
    "options": [
      "9",
      "3",
      "1/3",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Độ cao mao dẫn tỉ lệ nghịch với đường kính ống: h ∝ 1/d.",
    "explanation": "Từ h = 4σ cosθ/(ρgd), với cùng chất lỏng và cùng vật liệu ống thì h ∝ 1/d. Do đó h₁/h₂ = d₂/d₁ = 1,5/0,5 = 3.\nPhương án 1/3 đảo tỉ số. Phương án 9 do bình phương tỉ số (h ∝ 1/d², không đúng). Phương án 1 do cho rằng độ cao không phụ thuộc đường kính. Vì vậy cây có mạch dẫn nhỏ hút nước lên cao hơn."
  },
  {
    "id": "phys12_w17_q8",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q9",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w17_q10",
    "week": 17,
    "stage": 2,
    "semester": 1,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Hiện tượng căng mặt ngoài chất lỏng và mao dẫn",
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
    "id": "phys12_w18_q1",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Hiện tượng chất lỏng dính ướt bề mặt vật rắn xảy ra khi:",
    "options": [
      "Lực hút giữa các phân tử chất lỏng với nhau lớn hơn lực hút giữa phân tử chất lỏng và chất rắn",
      "Lực hút giữa các phân tử chất lỏng với các phân tử chất rắn lớn hơn lực hút giữa các phân tử chất lỏng với nhau",
      "Áp suất khí quyển lớn hơn áp suất thủy tĩnh của chất lỏng",
      "Nhiệt độ chất lỏng đạt tới nhiệt độ sôi"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi lực tương tác giữa phân tử chất lỏng và thành bình rắn mạnh hơn lực liên kết nội tại giữa các phân tử chất lỏng, chất lỏng sẽ lan rộng và dính ướt bề mặt rắn."
  },
  {
    "id": "phys12_w18_q2",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Góc tiếp xúc θ (góc bờ) của giọt chất lỏng trên bề mặt rắn nằm ngang đối với trường hợp KHÔNG dính ướt thỏa mãn điều kiện nào?",
    "options": [
      "θ = 0°",
      "90° < θ ≤ 180°",
      "θ = 45°",
      "0° ≤ θ < 90°"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Chất lỏng không dính ướt có góc tiếp xúc tù (90° < θ ≤ 180°), làm giọt chất lỏng co tròn lại trên bề mặt."
  },
  {
    "id": "phys12_w18_q3",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Mặt thoáng của thủy ngân (Hg) đựng trong ống thủy tinh hẹp có dạng gì?",
    "options": [
      "Hình nón nhọn hướng xuống dưới",
      "Mặt khum lồi lên ở giữa vì thủy ngân không dính ướt thủy tinh",
      "Mặt khum lõm xuống ở giữa vì thủy ngân dính ướt thủy tinh",
      "Mặt phẳng nằm ngang tuyệt đối"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Thủy ngân không dính ướt thủy tinh nên mặt thoáng của thủy ngân trong ống thủy tinh bị đẩy xuống sát thành ống, tạo thành mặt khum lồi."
  },
  {
    "id": "phys12_w18_q4",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Hiện tượng nước tụ thành từng giọt tròn lăn trên bề mặt lá sen mà không thấm ướt lá sen là do:",
    "options": [
      "Bề mặt lá sen có cấu trúc vi mô phủ sáp làm góc tiếp xúc với nước rất lớn (siêu kỵ nước, không dính ướt)",
      "Nước có khối lượng riêng nhỏ hơn không khí",
      "Lá sen có nhiệt độ cao làm nước bay hơi tức thời",
      "Nước dính ướt hoàn toàn bề mặt lá sen"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hiệu ứng lá sen tạo góc tiếp xúc θ > 150° (siêu không dính ướt), giúp giọt nước vo tròn và cuốn trôi bụi bẩn."
  },
  {
    "id": "phys12_w18_q5",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Trong công nghệ tuyển nổi quặng khoáng sản, người ta trộn bột quặng với nước và dầu tuyển nổi rồi sục khí. Nguyên lý của phương pháp này dựa vào:",
    "options": [
      "Áp suất thẩm thấu của nước biển",
      "Từ tính mạnh của tất cả các loại quặng kim loại",
      "Sự khác nhau về nhiệt độ nóng chảy của các hạt quặng",
      "Sự khác nhau về tính dính ướt (hạt quặng ưa dầu/kỵ nước bám vào bọt khí nổi lên, còn đất đá ưa nước chìm xuống)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tuyển nổi khai thác sự khác biệt về tính dính ướt giữa các hạt khoáng sản và tạp chất đối với nước và bọt khí."
  },
  {
    "id": "phys12_w18_q6",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Tại sao khi nhúng một ống thủy tinh sạch rất mảnh vào chậu nước, mực nước bên trong ống dâng cao hơn mực nước bên ngoài?",
    "options": [
      "Áp suất khí quyển bên trong ống lớn hơn bên ngoài",
      "Nước dính ướt thủy tinh tạo mặt khum lõm và lực căng mặt ngoài kéo cột nước dâng lên (hiện tượng mao dẫn)",
      "Thủy tinh đẩy nước ra ngoài tạo chân không",
      "Khối lượng riêng của nước trong ống giảm đi"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Do nước dính ướt thủy tinh, lực căng mặt ngoài hướng lên trên ở thành ống tạo nên độ dâng mao dẫn h = 4σ/(ρgd)."
  },
  {
    "id": "phys12_w18_q7",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Trong kỹ thuật in ấn và sơn phủ bề mặt kim loại, để mực in hoặc sơn bám đều và bền trên bề mặt vật liệu, người ta phải xử lý bề mặt nhằm:",
    "options": [
      "Làm cho bề mặt hoàn toàn không dính ướt (θ → 180°)",
      "Giảm nhiệt độ bề mặt xuống dưới 0°C",
      "Làm tăng tính dính ướt (giảm góc tiếp xúc θ < 90°) giữa sơn/mực và vật liệu",
      "Tăng độ nhẵn bóng bằng cách bôi dầu mỡ lên bề mặt trước khi sơn"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tẩy sạch dầu mỡ, xử lý plasma bề mặt giúp chất lỏng (sơn, mực in) dính ướt tốt, lan đều và bám chắc."
  },
  {
    "id": "phys12_w18_q8",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Vải chống thấm nước thế hệ mới sử dụng màng lọc vi xốp (như Gore-Tex) cho phép hơi nước thoát ra nhưng ngăn nước lỏng thấm qua nhờ:",
    "options": [
      "Nước mưa bị trung hòa điện tích trước khi chạm vải",
      "Màng lọc bịt kín hoàn toàn mọi lỗ khí",
      "Bề mặt lỗ xốp kỵ nước (không dính ướt nước lỏng) khiến áp suất mao dẫn đẩy giọt nước ra ngoài",
      "Màng lọc làm đóng băng các giọt nước mưa"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Các lỗ xốp kỵ nước có kích thước nhỏ ngăn không cho nước lỏng lọt qua do hiệu ứng mao dẫn ngược của bề mặt không dính ướt, trong khi phân tử hơi nước vẫn khuếch tán qua được."
  },
  {
    "id": "phys12_w18_q9",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Bán kính ống mao dẫn càng nhỏ thì độ dâng (hoặc độ hạ) của mực chất lỏng trong ống do hiện tượng mao dẫn sẽ:",
    "options": [
      "Không phụ thuộc vào đường kính ống",
      "Càng lớn (tỉ lệ nghịch với đường kính trong của ống)",
      "Luôn bằng 0 nếu đường kính nhỏ hơn 1 mm",
      "Càng nhỏ (tỉ lệ thuận với đường kính của ống)"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Theo công thức Jurin: h = 4σ cosθ / (ρgd), độ chênh lệch mực chất lỏng h tỉ lệ nghịch với đường kính d của ống."
  },
  {
    "id": "phys12_w18_q10",
    "week": 18,
    "stage": 2,
    "semester": 1,
    "category": "application",
    "difficulty": "medium",
    "topic": "Hiện tượng dính ướt, không dính ướt và ứng dụng công nghệ",
    "question": "Nhúng thẳng đứng một ống mao dẫn bằng thủy tinh có đường kính trong d = 0,4 mm vào nước (dính ướt hoàn toàn, cosθ = 1). Biết hệ số căng mặt ngoài của nước σ = 0,072 N/m, ρ = 1000 kg/m³, g = 10 m/s². Mực nước trong ống dâng cao hơn mặt thoáng ngoài chậu một đoạn là:",
    "options": [
      "14,4 cm",
      "3,6 cm",
      "1,8 cm",
      "7,2 cm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "h = 4σ / (ρgd) = (4 × 0,072) / (1000 × 10 × 0,4×10⁻³) = 0,288 / 4 = 0,072 m = 7,2 cm."
  },
  {
    "id": "phys12_w19_q1",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Tính chất cơ bản của từ trường là:",
    "options": [
      "Làm tăng nhiệt độ của mọi vật dẫn đặt trong nó",
      "Gây ra lực hấp dẫn lên mọi vật có khối lượng",
      "Gây ra lực từ tác dụng lên nam châm hoặc dòng điện đặt trong nó",
      "Gây ra lực điện tác dụng lên điện tích đứng yên"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Từ trường là môi trường vật chất bao quanh nam châm, dòng điện hoặc điện tích chuyển động; tính chất cơ bản là tác dụng lực từ lên nam châm hay dòng điện đặt trong nó."
  },
  {
    "id": "phys12_w19_q2",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Trong hệ SI, đơn vị đo độ lớn cảm ứng từ B là:",
    "options": [
      "Tesla (T)",
      "Ampere (A)",
      "Weber (Wb)",
      "Henry (H)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Đơn vị cảm ứng từ B là Tesla (T); Weber là đơn vị từ thông; Henry là đơn vị độ tự cảm."
  },
  {
    "id": "phys12_w19_q3",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Phát biểu nào sau đây SAI về tính chất của đường sức từ?",
    "options": [
      "Qua mỗi điểm trong từ trường chỉ vẽ được một đường sức từ",
      "Các đường sức từ của một từ trường bất kỳ có thể cắt nhau tại một điểm",
      "Đường sức từ là những đường cong kín hoặc vô hạn ở hai đầu",
      "Chiều của đường sức từ tại một điểm là chiều của véctơ cảm ứng từ tại điểm đó"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Các đường sức từ KHÔNG bao giờ cắt nhau vì tại mỗi điểm trong từ trường, véctơ cảm ứng từ B có hướng xác định duy nhất."
  },
  {
    "id": "phys12_w19_q4",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Ở bên ngoài một thanh nam châm thẳng, các đường sức từ có chiều:",
    "options": [
      "Hướng vuông góc ra xa thanh nam châm",
      "Đi ra từ cực Nam (S) và đi vào cực Bắc (N)",
      "Song song với trục nam châm từ Nam sang Bắc",
      "Đi ra từ cực Bắc (N) và đi vào cực Nam (S)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Quy ước chiều đường sức từ bên ngoài nam châm đi ra từ cực Bắc (N) và đi vào cực Nam (S); bên trong đi từ S sang N tạo thành đường cong kín."
  },
  {
    "id": "phys12_w19_q5",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Từ trường đều là từ trường mà các đường sức từ có đặc điểm:",
    "options": [
      "Là các đường tròn đồng tâm quanh dòng điện thẳng",
      "Là các đường thẳng song song, cùng chiều và cách đều nhau",
      "Tập trung dày đặc ở hai cực và thưa dần ở giữa",
      "Có độ lớn cảm ứng từ tăng đều theo thời gian"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Trong từ trường đều, véctơ cảm ứng từ B có phương, chiều và độ lớn như nhau tại mọi điểm nên đường sức từ song song và cách đều nhau."
  },
  {
    "id": "phys12_w19_q6",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Đặt một kim nam châm nhỏ tự do tại một điểm trong từ trường (bỏ qua từ trường Trái Đất). Khi cân bằng, cực Bắc (N) của kim nam châm chỉ theo hướng nào?",
    "options": [
      "Hướng của véctơ cảm ứng từ B tại điểm đó",
      "Vuông góc với đường sức từ",
      "Ngược hướng với véctơ cảm ứng từ B",
      "Hướng bất kỳ phụ thuộc vào khối lượng kim"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Theo quy ước, hướng của từ trường tại một điểm là hướng Nam → Bắc của kim nam châm nhỏ nằm cân bằng tại điểm đó."
  },
  {
    "id": "phys12_w19_q7",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Tại một điểm có hai từ trường thành phần B₁ = 3 mT và B₂ = 4 mT có phương vuông góc với nhau. Cảm ứng từ tổng hợp tại điểm đó có độ lớn là:",
    "options": [
      "1 mT",
      "7 mT",
      "3,5 mT",
      "5 mT"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Theo nguyên lý chồng chất từ trường, vì B₁ ⊥ B₂ nên B = √(B₁² + B₂²) = √(3² + 4²) = 5 mT."
  },
  {
    "id": "phys12_w19_q8",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Xung quanh đối tượng nào sau đây KHÔNG tồn tại từ trường (xét trong hệ quy chiếu gắn với vật)?",
    "options": [
      "Một dòng điện không đổi chạy trong dây dẫn",
      "Một điện tích đứng yên",
      "Một thanh nam châm vĩnh cửu đứng yên",
      "Một chùm electron đang chuyển động thẳng đều"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Điện tích đứng yên chỉ gây ra điện trường tĩnh, không gây ra từ trường; điện tích chuyển động (dòng điện) mới sinh ra từ trường."
  },
  {
    "id": "phys12_w19_q9",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Khi rắc mạt sắt mịn lên tấm bìa đặt trên một thanh nam châm thẳng và gõ nhẹ, ta thu được từ phổ. Nơi nào mạt sắt xếp dày nhất?",
    "options": [
      "Ở gần hai đầu cực Bắc và cực Nam của thanh nam châm",
      "Ở chính giữa thân thanh nam châm",
      "Phân bố đều khắp trên mặt bìa",
      "Ở rất xa thanh nam châm"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Cảm ứng từ mạnh nhất ở hai cực của nam châm nên đường sức từ dày nhất và mạt sắt tập trung nhiều nhất tại hai cực."
  },
  {
    "id": "phys12_w19_q10",
    "week": 19,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường: Khái niệm, cảm ứng từ B và đường sức từ",
    "question": "Một vòng dây tròn mang dòng điện đặt trong mặt phẳng thẳng đứng. Nhìn vào mặt trước thấy dòng điện chạy theo chiều kim đồng hồ. Mặt trước của vòng dây tương ứng với cực từ nào?",
    "options": [
      "Trung hòa từ tính",
      "Cực Nam (S)",
      "Không có cực từ",
      "Cực Bắc (N)"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Áp dụng quy tắc nắm tay phải (hoặc quy tắc mặt Nam - Bắc): dòng điện chạy cùng chiều kim đồng hồ thì đường sức từ đi vào mặt đó → đó là cực Nam (S)."
  },
  {
    "id": "phys12_w20_q1",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Một đoạn dây dẫn thẳng dài l mang dòng điện cường độ I đặt trong từ trường đều có cảm ứng từ B hợp với dòng điện góc α. Công thức tính độ lớn lực từ F tác dụng lên đoạn dây là:",
    "options": [
      "F = BI / (l sinα)",
      "F = BIl cosα",
      "F = BIl tanα",
      "F = BIl sinα"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Độ lớn lực từ tác dụng lên đoạn dây dẫn mang dòng điện là F = BIl sinα, với α là góc hợp bởi véctơ B và chiều dòng điện."
  },
  {
    "id": "phys12_w20_q2",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện đặt trong từ trường đều đạt giá trị cực đại khi góc α giữa dòng điện và véctơ cảm ứng từ B bằng:",
    "options": [
      "0°",
      "90°",
      "180°",
      "45°"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "F = BIl sinα đạt cực đại F_max = BIl khi sinα = 1, tức là α = 90° (dây dẫn vuông góc với đường sức từ)."
  },
  {
    "id": "phys12_w20_q3",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Khi đặt đoạn dây dẫn mang dòng điện song song với các đường sức từ của một từ trường đều thì độ lớn lực từ tác dụng lên đoạn dây bằng:",
    "options": [
      "BIl",
      "0",
      "2 BIl",
      "0,5 BIl"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi dây dẫn song song với B thì α = 0° hoặc 180°, do đó sinα = 0 → F = 0."
  },
  {
    "id": "phys12_w20_q4",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Để xác định chiều của lực từ tác dụng lên một đoạn dây dẫn mang dòng điện đặt trong từ trường, ta sử dụng quy tắc nào?",
    "options": [
      "Quy tắc nắm tay phải",
      "Quy tắc vặn nút chai",
      "Quy tắc bàn tay trái",
      "Quy tắc hình bình hành lực hấp dẫn"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Quy tắc bàn tay trái: Đặt bàn tay trái sao cho các đường sức từ hướng vào lòng bàn tay, chiều từ cổ tay đến các ngón tay là chiều dòng điện, ngón cái choãi ra 90° chỉ chiều lực từ."
  },
  {
    "id": "phys12_w20_q5",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Một đoạn dây dẫn dài 0,5 m mang dòng điện 4 A đặt vuông góc với các đường sức của một từ trường đều có B = 0,2 T. Độ lớn lực từ tác dụng lên đoạn dây là:",
    "options": [
      "4,0 N",
      "0,2 N",
      "0,8 N",
      "0,4 N"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "F = BIl sin90° = 0,2 × 4 × 0,5 × 1 = 0,4 N."
  },
  {
    "id": "phys12_w20_q6",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Một đoạn dây dẫn dài 20 cm mang dòng điện 5 A đặt trong từ trường đều B = 0,4 T, hợp với véctơ cảm ứng từ một góc 30°. Độ lớn lực từ tác dụng lên đoạn dây là:",
    "options": [
      "0,1 N",
      "0,2 N",
      "0,4 N",
      "0,35 N"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "l = 0,2 m. F = BIl sin30° = 0,4 × 5 × 0,2 × 0,5 = 0,2 N."
  },
  {
    "id": "phys12_w20_q7",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Trong động cơ điện một chiều, bộ phận nào trực tiếp quay nhờ lực từ tác dụng lên các cạnh của khung dây mang dòng điện?",
    "options": [
      "Ổ bi đỡ trục",
      "Vỏ máy bằng gang",
      "Chổi than cố định",
      "Rôto (khung dây dẫn đặt trong từ trường của stato)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Ngẫu lực từ tác dụng lên hai cạnh đối diện của khung dây rôto tạo ra momen quay làm động cơ hoạt động."
  },
  {
    "id": "phys12_w20_q8",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Một đoạn dây dẫn thẳng dài 1 m có dòng điện I = 2 A chạy qua đặt vuông góc với từ trường đều, chịu lực từ F = 0,04 N. Độ lớn cảm ứng từ B là:",
    "options": [
      "0,08 T",
      "0,04 T",
      "0,2 T",
      "0,02 T"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "B = F / (Il sin90°) = 0,04 / (2 × 1 × 1) = 0,02 T."
  },
  {
    "id": "phys12_w20_q9",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Nếu đồng thời tăng cường độ dòng điện qua đoạn dây lên gấp đôi và giảm cảm ứng từ xuống một nửa (giữ nguyên góc và chiều dài dây) thì lực từ tác dụng lên đoạn dây sẽ:",
    "options": [
      "Giảm 4 lần",
      "Tăng gấp 4 lần",
      "Tăng gấp 2 lần",
      "Không đổi"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "F' = (B/2) · (2I) · l sinα = BIl sinα = F, lực từ không đổi."
  },
  {
    "id": "phys12_w20_q10",
    "week": 20,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực từ tác dụng lên dây dẫn mang điện - Định luật Ampere",
    "question": "Một thanh kim loại MN dài l = 0,2 m, khối lượng m = 10 g được treo nằm ngang bằng hai sợi dây mảnh thẳng đứng trong từ trường đều B = 0,1 T có phương thẳng đứng hướng lên. Cho dòng điện I = 5 A chạy qua thanh. Lấy g = 10 m/s². Góc lệch của hai dây treo so với phương thẳng đứng khi thanh cân bằng là:",
    "options": [
      "30°",
      "60°",
      "45°",
      "0°"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lực từ nằm ngang F = BIl = 0,1 × 5 × 0,2 = 0,1 N. Trọng lực P = mg = 0,01 × 10 = 0,1 N. Khi cân bằng: tanα = F/P = 0,1/0,1 = 1 → α = 45°."
  },
  {
    "id": "phys12_w21_q1",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Độ lớn của lực Lorentz f tác dụng lên một điện tích q chuyển động với vận tốc v trong từ trường đều B (góc hợp bởi v và B là α) được tính bằng công thức:",
    "options": [
      "f = qE",
      "f = |q|vB sinα",
      "f = |q|vB cosα",
      "f = |q|B / v"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Công thức lực Lorentz: f = |q|vB sinα."
  },
  {
    "id": "phys12_w21_q2",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Lực Lorentz tác dụng lên một hạt mang điện chuyển động trong từ trường đều luôn có phương:",
    "options": [
      "Cùng phương với véctơ cảm ứng từ B",
      "Cùng phương với véctơ vận tốc v",
      "Hướng về tâm Trái Đất",
      "Vuông góc với cả véctơ vận tốc v và véctơ cảm ứng từ B"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lực Lorentz f vuông góc với mặt phẳng chứa v và B, do đó luôn vuông góc với vận tốc v và không sinh công."
  },
  {
    "id": "phys12_w21_q3",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Vì lực Lorentz luôn vuông góc với véctơ vận tốc v nên trong từ trường đều (bỏ qua trọng lực), lực Lorentz:",
    "options": [
      "Làm hạt dừng lại ngay lập tức",
      "Làm tăng nhanh tốc độ của hạt theo thời gian",
      "Sinh công dương làm tăng động năng của hạt",
      "Không làm thay đổi độ lớn vận tốc (động năng) của hạt mà chỉ làm thay đổi hướng chuyển động"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Công của lực Lorentz A = f·s·cos90° = 0 nên động năng và tốc độ v của hạt được bảo toàn."
  },
  {
    "id": "phys12_w21_q4",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Một hạt mang điện tích q bay vào từ trường đều với vận tốc v vuông góc với véctơ cảm ứng từ B. Quỹ đạo chuyển động của hạt trong từ trường là:",
    "options": [
      "Đường tròn nằm trong mặt phẳng vuông góc với B",
      "Đường thẳng chuyển động nhanh dần đều",
      "Đứng yên tại chỗ",
      "Đường parabol giống vật ném ngang"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi v ⊥ B, lực Lorentz đóng vai trò lực hướng tâm có độ lớn không đổi f = |q|vB, làm hạt chuyển động tròn đều."
  },
  {
    "id": "phys12_w21_q5",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Bán kính quỹ đạo tròn R của một hạt khối lượng m, điện tích q bay vuông góc với từ trường đều B với vận tốc v là:",
    "options": [
      "R = mv / (|q|B)",
      "R = mv² / (|q|B)",
      "R = |q|vB / m",
      "R = |q|B / (mv)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lực Lorentz đóng vai trò lực hướng tâm: |q|vB = mv²/R → R = mv / (|q|B)."
  },
  {
    "id": "phys12_w21_q6",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Một electron (|e| = 1,6×10⁻¹⁹ C) bay với vận tốc v = 2×10⁶ m/s theo phương vuông góc với đường sức của một từ trường đều B = 0,05 T. Độ lớn lực Lorentz tác dụng lên electron là:",
    "options": [
      "3,2×10⁻¹⁴ N",
      "1,6×10⁻¹³ N",
      "8,0×10⁻¹⁵ N",
      "1,6×10⁻¹⁴ N"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "f = |q|vB sin90° = 1,6×10⁻¹⁹ × 2×10⁶ × 0,05 = 1,6×10⁻¹⁴ N."
  },
  {
    "id": "phys12_w21_q7",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Một hạt proton chuyển động thẳng đều dọc theo đường sức từ (v song song với B). Lực Lorentz tác dụng lên proton có độ lớn bằng:",
    "options": [
      "evB/2",
      "0 N",
      "2evB",
      "evB"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Vì v // B nên α = 0° (hoặc 180°), sinα = 0 → f = 0."
  },
  {
    "id": "phys12_w21_q8",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Hiện tượng cực quang (Aurora) ở hai vùng cực Trái Đất được hình thành chủ yếu do:",
    "options": [
      "Sự đốt cháy nhiên liệu hóa thạch ở Bắc Cực",
      "Các hạt mang điện từ gió Mặt Trời bị lực Lorentz của từ trường Trái Đất dẫn hướng về hai cực và va chạm với khí quyển",
      "Sóng âm từ đáy đại dương truyền lên khí quyển",
      "Ánh sáng Mặt Trời phản xạ toàn phần trên băng tuyết"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Từ trường Trái Đất bẻ cong quỹ đạo các hạt mang điện (electron, proton) theo đường xoắn ốc về hai cực từ, kích thích phân tử khí quyển phát sáng."
  },
  {
    "id": "phys12_w21_q9",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Một hạt α (q = +3,2×10⁻¹⁹ C) và một proton (q = +1,6×10⁻¹⁹ C) cùng bay vuông góc vào một từ trường đều với cùng tốc độ v. Tỉ số lực Lorentz f_α / f_p là:",
    "options": [
      "4",
      "0,5",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "f = |q|vB. Vì cùng v, B và α = 90° nên f_α / f_p = q_α / q_p = 2."
  },
  {
    "id": "phys12_w21_q10",
    "week": 21,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Lực Lorentz tác dụng lên điện tích chuyển động trong từ trường",
    "question": "Một electron (m = 9,1×10⁻³¹ kg, |e| = 1,6×10⁻¹⁹ C) bay vuông góc vào từ trường đều B = 9,1×10⁻⁴ T với vận tốc v = 1,6×10⁶ m/s. Bán kính quỹ đạo tròn của electron là:",
    "options": [
      "5 cm",
      "0,1 cm",
      "10 cm",
      "1 cm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "R = mv / (|e|B) = (9,1×10⁻³¹ × 1,6×10⁶) / (1,6×10⁻¹⁹ × 9,1×10⁻⁴) = 10⁻² m = 1 cm."
  },
  {
    "id": "phys12_w22_q1",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Đường sức từ của dòng điện thẳng dài vô hạn có dạng là:",
    "options": [
      "Những đường elip đi qua hai đầu dây dẫn",
      "Những đường thẳng song song với dây dẫn",
      "Những đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây dẫn, tâm nằm trên dây dẫn",
      "Những tia thẳng xuất phát từ dây dẫn ra vô cực"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Xung quanh dòng điện thẳng dài, các đường sức từ là các đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây dẫn."
  },
  {
    "id": "phys12_w22_q2",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Công thức tính độ lớn cảm ứng từ B tại một điểm cách dây dẫn thẳng dài mang dòng điện I một khoảng r trong không khí (với μ₀ = 4π×10⁻⁷ T·m/A) là:",
    "options": [
      "B = 2×10⁻⁷ · I / r²",
      "B = 4π×10⁻⁷ · I · r",
      "B = 2×10⁻⁷ · I / r",
      "B = 2π×10⁻⁷ · I / r"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "B = μ₀I / (2πr) = (4π×10⁻⁷ · I) / (2πr) = 2×10⁻⁷ · I / r."
  },
  {
    "id": "phys12_w22_q3",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Trong lòng một ống dây hình trụ (solenoid) dài có N vòng dây quấn đều trên chiều dài l (mật độ vòng dây n = N/l) mang dòng điện I, từ trường có tính chất:",
    "options": [
      "Bằng 0 ở trục ống dây",
      "Có đường sức từ là các đường tròn quanh trục ống dây",
      "Tỉ lệ nghịch với cường độ dòng điện I",
      "Là từ trường đều với B = 4π×10⁻⁷ · n · I (hay B = μ₀nI)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Bên trong ống dây dài, đường sức từ song song với trục ống dây và cách đều nhau (từ trường đều), có độ lớn B = μ₀nI = 4π×10⁻⁷·(N/l)·I."
  },
  {
    "id": "phys12_w22_q4",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Một dây dẫn thẳng dài mang dòng điện I = 10 A đặt trong không khí. Độ lớn cảm ứng từ tại điểm M cách dây dẫn 5 cm là:",
    "options": [
      "4×10⁻⁶ T",
      "4×10⁻⁵ T",
      "2×10⁻⁵ T",
      "8×10⁻⁵ T"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "r = 0,05 m. B = 2×10⁻⁷ × 10 / 0,05 = 4×10⁻⁵ T."
  },
  {
    "id": "phys12_w22_q5",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Một ống dây solenoid dài 50 cm gồm 1000 vòng dây quấn đều, mang dòng điện cường độ 2 A. Độ lớn cảm ứng từ bên trong lòng ống dây là:",
    "options": [
      "2,51×10⁻³ T",
      "1,01×10⁻² T",
      "5,03×10⁻³ T",
      "5,03×10⁻⁴ T"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "n = N/l = 1000 / 0,5 = 2000 vòng/m. B = 4π×10⁻⁷ × 2000 × 2 = 16π×10⁻⁴ ≈ 5,027×10⁻³ T."
  },
  {
    "id": "phys12_w22_q6",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Để tăng độ lớn cảm ứng từ bên trong ống dây dẫn điện (nam châm điện) lên gấp đôi khi giữ nguyên kích thước ống dây, ta có thể:",
    "options": [
      "Đổi chiều dòng điện qua ống dây",
      "Giảm cường độ dòng điện đi một nửa",
      "Tăng cường độ dòng điện qua ống dây lên gấp đôi (hoặc tăng gấp đôi số vòng dây trên cùng chiều dài)",
      "Kéo giãn ống dây dài gấp đôi với cùng số vòng dây"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Từ B = μ₀(N/l)I, tăng I gấp đôi hoặc tăng N gấp đôi (giữ nguyên l) sẽ làm B tăng gấp đôi."
  },
  {
    "id": "phys12_w22_q7",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Hai dây dẫn thẳng dài song song cách nhau 20 cm trong không khí mang hai dòng điện cùng chiều I₁ = I₂ = 5 A. Cảm ứng từ tổng hợp tại trung điểm đoạn nối hai dây có độ lớn bằng:",
    "options": [
      "1×10⁻⁵ T",
      "0 T",
      "2×10⁻⁵ T",
      "4×10⁻⁵ T"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tại trung điểm, B₁ = B₂ = 2×10⁻⁷ × 5 / 0,1 = 10⁻⁵ T. Do hai dòng điện cùng chiều nên B₁ và B₂ ngược hướng nhau tại trung điểm → B = |B₁ - B₂| = 0."
  },
  {
    "id": "phys12_w22_q8",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Khi dòng điện trong một ống dây dẫn có lõi sắt non được ngắt đi thì từ trường trong lõi sắt hầu như biến mất ngay. Tính chất này được ứng dụng chế tạo:",
    "options": [
      "Pin điện hóa Zn - Cu",
      "La bàn đi biển dùng kim nam châm vĩnh cửu",
      "Nam châm điện trong cần cẩu từ, rơ-le điện từ và chuông điện",
      "Nhiệt kế thủy ngân"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Nam châm điện cho phép bật/tắt và điều chỉnh lực từ dễ dàng thông qua việc đóng/ngắt và thay đổi cường độ dòng điện."
  },
  {
    "id": "phys12_w22_q9",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Tại điểm cách dây dẫn thẳng dài một đoạn r có cảm ứng từ B = 3×10⁻⁵ T. Nếu di chuyển ra xa dây dẫn đến vị trí cách dây 3r (giữ nguyên dòng điện) thì cảm ứng từ tại đó là:",
    "options": [
      "3×10⁻⁵ T",
      "1,5×10⁻⁵ T",
      "1×10⁻⁵ T",
      "9×10⁻⁵ T"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "B tỉ lệ nghịch với khoảng cách r. Khi r tăng 3 lần thì B giảm 3 lần → B' = 3×10⁻⁵ / 3 = 1×10⁻⁵ T."
  },
  {
    "id": "phys12_w22_q10",
    "week": 22,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ trường của dòng điện thẳng và ống dây solenoid",
    "question": "Một vòng dây tròn bán kính R = 10 cm mang dòng điện I = 5 A đặt trong không khí. Độ lớn cảm ứng từ tại tâm vòng dây (B = 2π×10⁻⁷ · I / R) là:",
    "options": [
      "1,0×10⁻⁵ T",
      "3,14×10⁻⁵ T",
      "6,28×10⁻⁵ T",
      "1,57×10⁻⁵ T"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "R = 0,1 m. B = 2π×10⁻⁷ × 5 / 0,1 = π×10⁻⁵ ≈ 3,14×10⁻⁵ T."
  },
  {
    "id": "phys12_w23_q1",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Từ thông Φ gửi qua một khung dây phẳng có diện tích S đặt trong từ trường đều B (góc giữa véctơ pháp tuyến n của mặt phẳng khung và véctơ B là α) được xác định bởi:",
    "options": [
      "Φ = BS tanα",
      "Φ = B / (S cosα)",
      "Φ = BS sinα",
      "Φ = BS cosα"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Định nghĩa từ thông qua diện tích phẳng S: Φ = BS cosα, đơn vị là Weber (Wb)."
  },
  {
    "id": "phys12_w23_q2",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Điều kiện để xuất hiện dòng điện cảm ứng trong một mạch kín là:",
    "options": [
      "Từ thông gửi qua mạch kín đó biến thiên theo thời gian",
      "Mạch kín làm bằng vật liệu cách điện",
      "Mạch kín đặt cố định trong một từ trường đều không đổi",
      "Từ thông gửi qua mạch kín có giá trị lớn và không đổi"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Dòng điện cảm ứng chỉ xuất hiện trong mạch kín khi có sự biến thiên từ thông qua diện tích giới hạn bởi mạch kín đó."
  },
  {
    "id": "phys12_w23_q3",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Theo định luật Faraday về cảm ứng điện từ, độ lớn của suất điện động cảm ứng xuất hiện trong mạch kín tỉ lệ thuận với:",
    "options": [
      "Tốc độ biến thiên từ thông qua mạch kín (|e_c| = |ΔΦ / Δt|)",
      "Khối lượng của khung dây",
      "Giá trị tức thời của từ thông qua mạch kín",
      "Điện trở của dây dẫn làm mạch kín"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Định luật Faraday: e_c = -ΔΦ/Δt; độ lớn suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông |ΔΦ/Δt|."
  },
  {
    "id": "phys12_w23_q4",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Một khung dây phẳng diện tích S = 200 cm² đặt trong từ trường đều B = 0,5 T sao cho véctơ pháp tuyến của khung hợp với véctơ B góc 60°. Từ thông qua khung dây bằng:",
    "options": [
      "5×10⁻³ Wb",
      "10⁻² Wb",
      "2,5×10⁻³ Wb",
      "8,66×10⁻³ Wb"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "S = 200×10⁻⁴ = 0,02 m². Φ = BS cos60° = 0,5 × 0,02 × 0,5 = 5×10⁻³ Wb."
  },
  {
    "id": "phys12_w23_q5",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Trong khoảng thời gian Δt = 0,2 s, từ thông qua một khung dây kín giảm đều từ 0,08 Wb xuống 0,02 Wb. Độ lớn suất điện động cảm ứng xuất hiện trong khung là:",
    "options": [
      "0,3 V",
      "0,5 V",
      "0,4 V",
      "0,1 V"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "|e_c| = |ΔΦ / Δt| = |0,02 - 0,08| / 0,2 = 0,06 / 0,2 = 0,3 V."
  },
  {
    "id": "phys12_w23_q6",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Một cuộn dây gồm N = 100 vòng, mỗi vòng có diện tích S = 10 cm² đặt vuông góc với từ trường đều. Nếu cảm ứng từ tăng đều từ 0 lên 0,4 T trong thời gian 0,1 s thì độ lớn suất điện động cảm ứng trong cuộn dây là:",
    "options": [
      "0,4 V",
      "4,0 V",
      "0,04 V",
      "0,004 V"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "S = 10⁻³ m². |e_c| = N · |ΔB·S / Δt| = 100 × (0,4 × 10⁻³) / 0,1 = 0,4 V."
  },
  {
    "id": "phys12_w23_q7",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Khi mặt phẳng khung dây đặt song song với các đường sức từ thì từ thông gửi qua khung dây có giá trị bằng:",
    "options": [
      "-BS",
      "0",
      "BS",
      "0,5 BS"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi mặt phẳng khung song song với đường sức từ, véctơ pháp tuyến n vuông góc với B (α = 90°), nên cos90° = 0 → Φ = 0."
  },
  {
    "id": "phys12_w23_q8",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Thiết bị nào sau đây hoạt động dựa trực tiếp trên hiện tượng cảm ứng điện từ?",
    "options": [
      "Đèn LED phát quang",
      "Ắc quy chì đang phóng điện",
      "Máy phát điện xoay chiều và máy biến áp",
      "Bàn là điện dùng điện trở đốt nóng"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Máy phát điện xoay chiều, máy biến áp, bếp từ, sạc không dây đều hoạt động dựa trên hiện tượng cảm ứng điện từ."
  },
  {
    "id": "phys12_w23_q9",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Đưa một thanh nam châm lại gần một vòng dây dẫn kín đặt cố định. Trong vòng dây sẽ:",
    "options": [
      "Vòng dây bị nóng chảy ngay lập tức",
      "Xuất hiện dòng điện ngay cả khi nam châm đứng yên cạnh vòng dây",
      "Xuất hiện dòng điện cảm ứng trong thời gian nam châm đang chuyển động",
      "Không có dòng điện nào vì vòng dây không nối với pin"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi nam châm chuyển động lại gần, từ thông qua vòng dây tăng lên (biến thiên) làm xuất hiện dòng điện cảm ứng."
  },
  {
    "id": "phys12_w23_q10",
    "week": 23,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Từ thông và hiện tượng cảm ứng điện từ - Định luật Faraday",
    "question": "Một khung dây kín có điện trở R = 2 Ω. Từ thông qua khung biến thiên đều với tốc độ |ΔΦ/Δt| = 0,4 Wb/s. Cường độ dòng điện cảm ứng chạy trong khung là:",
    "options": [
      "0,2 A",
      "0,8 A",
      "0,4 A",
      "5,0 A"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "|e_c| = |ΔΦ/Δt| = 0,4 V → I_c = |e_c| / R = 0,4 / 2 = 0,2 A."
  },
  {
    "id": "phys12_w24_q1",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Nội dung của định luật Lenz về chiều dòng điện cảm ứng là:",
    "options": [
      "Dòng điện cảm ứng xuất hiện trong mạch kín có chiều sao cho từ trường cảm ứng có tác dụng chống lại sự biến thiên của từ thông ban đầu qua mạch",
      "Dòng điện cảm ứng luôn chạy theo chiều kim đồng hồ",
      "Dòng điện cảm ứng luôn cùng chiều với dòng điện của nam châm điện",
      "Dòng điện cảm ứng luôn tạo ra từ trường làm tăng thêm từ thông ban đầu"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Định luật Lenz (hệ quả của định luật bảo toàn năng lượng) khẳng định từ trường do dòng cảm ứng sinh ra luôn chống lại nguyên nhân sinh ra nó (sự biến thiên từ thông)."
  },
  {
    "id": "phys12_w24_q2",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Trong công thức định luật Faraday e_c = -ΔΦ/Δt, dấu trừ (-) biểu thị ý nghĩa vật lí nào?",
    "options": [
      "Suất điện động cảm ứng luôn mang giá trị âm trong mọi hệ quy chiếu",
      "Năng lượng của mạch bị mất đi dưới dạng nhiệt",
      "Định luật Lenz: suất điện động cảm ứng chống lại sự biến thiên từ thông",
      "Từ thông qua mạch luôn giảm theo thời gian"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Dấu trừ trong biểu thức Faraday - Lenz thể hiện chiều của suất điện động cảm ứng chống lại sự biến thiên từ thông."
  },
  {
    "id": "phys12_w24_q3",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Khi đưa cực Bắc (N) của một thanh nam châm thẳng lại gần mặt trước của một vòng dây dẫn kín, mặt trước của vòng dây sẽ trở thành cực từ nào?",
    "options": [
      "Thay đổi cực liên tục khi nam châm chưa dừng",
      "Không xuất hiện cực từ nào",
      "Cực Bắc (N) để đẩy nam châm ra, chống lại sự tăng từ thông",
      "Cực Nam (S) để hút nam châm lại gần hơn"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Theo định luật Lenz, khi đưa cực Bắc lại gần, vòng dây sinh ra dòng cảm ứng tạo mặt trước là cực Bắc (N) nhằm đẩy nam châm ra, chống lại sự lại gần."
  },
  {
    "id": "phys12_w24_q4",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Khi kéo cực Bắc (N) của thanh nam châm ra xa mặt trước của một vòng dây dẫn kín, nhìn vào mặt trước ta thấy dòng điện cảm ứng chạy theo chiều nào?",
    "options": [
      "Không có dòng điện cảm ứng",
      "Cùng chiều kim đồng hồ (tạo mặt Nam hút nam châm lại)",
      "Chạy vuông góc với mặt phẳng vòng dây",
      "Ngược chiều kim đồng hồ (tạo mặt Bắc đẩy nam châm ra)"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Nam châm đi ra xa → từ thông giảm → vòng dây tạo mặt trước là cực Nam (S) để hút giữ nam châm lại → dòng cảm ứng chạy cùng chiều kim đồng hồ."
  },
  {
    "id": "phys12_w24_q5",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Một thanh dẫn điện dài l chuyển động tịnh tiến với vận tốc v vuông góc với các đường sức của từ trường đều B (thanh vuông góc với v và B). Độ lớn suất điện động cảm ứng xuất hiện ở hai đầu thanh là:",
    "options": [
      "|e_c| = Blv",
      "|e_c| = Bl / v",
      "|e_c| = Bv / l",
      "|e_c| = Blv²"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Thanh dẫn cắt các đường sức từ vuông góc sinh ra suất điện động cảm ứng |e_c| = Blv sin90° = Blv."
  },
  {
    "id": "phys12_w24_q6",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Một thanh kim loại dài l = 0,8 m chuyển động thẳng với vận tốc v = 5 m/s theo phương vuông góc với từ trường đều B = 0,25 T. Suất điện động cảm ứng giữa hai đầu thanh là:",
    "options": [
      "0,25 V",
      "1,0 V",
      "0,5 V",
      "2,0 V"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "|e_c| = Blv = 0,25 × 0,8 × 5 = 1,0 V."
  },
  {
    "id": "phys12_w24_q7",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Một khung dây gồm N = 200 vòng, diện tích mỗi vòng S = 50 cm² quay đều với tốc độ góc ω = 100 rad/s quanh trục nằm trong mặt phẳng khung và vuông góc với từ trường đều B = 0,1 T. Suất điện động cảm ứng cực đại trong khung là:",
    "options": [
      "1 V",
      "10 V",
      "20 V",
      "5 V"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "S = 5×10⁻³ m². E₀ = NBSω = 200 × 0,1 × 5×10⁻³ × 100 = 10 V."
  },
  {
    "id": "phys12_w24_q8",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Thả một nam châm rơi tự do xuyên qua một ống dây đồng kín đặt thẳng đứng. So với khi rơi trong không khí bình thường (không có ống dây), thời gian rơi của nam châm khi đi qua ống dây sẽ:",
    "options": [
      "Lâu hơn do dòng điện cảm ứng trong ống dây sinh ra lực từ cản trở chuyển động rơi của nam châm",
      "Nam châm bị bắn ngược lên trên ngay lập tức",
      "Nhanh hơn do lực từ kéo nam châm xuống mạnh hơn",
      "Bằng nhau hoàn toàn vì đồng không có tính từ"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Theo định luật Lenz, dòng điện cảm ứng (dòng Foucault) trong ống đồng chống lại chuyển động của nam châm, làm nam châm rơi chậm lại."
  },
  {
    "id": "phys12_w24_q9",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Dòng điện Foucault (dòng điện xoáy) là dòng điện cảm ứng xuất hiện trong:",
    "options": [
      "Không khí khô giữa hai bản tụ điện",
      "Khối kim loại đặt trong từ trường biến thiên hoặc chuyển động trong từ trường",
      "Dung dịch chất điện phân đứng yên",
      "Vỏ nhựa cách điện của máy biến áp"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Dòng Foucault là dòng điện cảm ứng sinh ra bên trong các khối vật dẫn (kim loại) khi từ thông qua chúng biến thiên, gây hiệu ứng tỏa nhiệt (ứng dụng trong bếp từ, phanh điện từ)."
  },
  {
    "id": "phys12_w24_q10",
    "week": 24,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Suất điện động cảm ứng và định luật Lenz",
    "question": "Để giảm hao phí năng lượng do dòng điện Foucault gây nóng lõi thép trong máy biến áp và động cơ điện, người ta thường:",
    "options": [
      "Làm lõi thép bằng đồng nguyên chất dày đặc",
      "Tăng tần số dòng điện lên rất cao",
      "Loại bỏ hoàn toàn lõi thép khỏi cuộn dây",
      "Chế tạo lõi thép gồm nhiều lá thép mỏng ghép cách điện với nhau thay vì khối thép đặc"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Ghép nhiều lá thép kỹ thuật điện mỏng có lớp sơn cách điện làm tăng điện trở đối với dòng xoáy, giảm mạnh dòng Foucault và nhiệt hao phí."
  },
  {
    "id": "phys12_w25_q1",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Hiện tượng tự cảm là hiện tượng cảm ứng điện từ xảy ra trong một mạch điện do:",
    "options": [
      "Một nam châm vĩnh cửu bên ngoài chuyển động lại gần mạch",
      "Sự biến thiên của chính cường độ dòng điện chạy trong mạch đó gây ra",
      "Ánh sáng chiếu vào cuộn dây",
      "Sự thay đổi nhiệt độ của dây dẫn"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi dòng điện i qua cuộn dây biến thiên, từ thông riêng Φ = Li qua chính mạch đó biến thiên và sinh ra suất điện động tự cảm."
  },
  {
    "id": "phys12_w25_q2",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Suất điện động tự cảm e_tc trong một cuộn dây có độ tự cảm L được tính bằng công thức:",
    "options": [
      "e_tc = -L · i",
      "e_tc = -L · (Δi / Δt)",
      "e_tc = -0,5 L · i²",
      "e_tc = L · Δt / Δi"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Suất điện động tự cảm tỉ lệ với tốc độ biến thiên cường độ dòng điện: e_tc = -L (Δi/Δt)."
  },
  {
    "id": "phys12_w25_q3",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Độ tự cảm L của một ống dây dài hình trụ có chiều dài l, tiết diện S, gồm N vòng dây đặt trong không khí được tính theo công thức:",
    "options": [
      "L = 4π×10⁻⁷ · N · l · S",
      "L = 2×10⁻⁷ · (N²/l) · S",
      "L = 4π×10⁻⁷ · (N²/l) · S",
      "L = 4π×10⁻⁷ · (N/l) · S"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Từ Φ = N·B·S = N·(4π×10⁻⁷·N/l·I)·S = L·I → L = 4π×10⁻⁷ · (N²/l) · S, đơn vị là Henry (H)."
  },
  {
    "id": "phys12_w25_q4",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Năng lượng từ trường W tích lũy trong một cuộn cảm có độ tự cảm L khi có dòng điện cường độ I chạy qua là:",
    "options": [
      "W = (1/2) L² I",
      "W = L I",
      "W = (1/2) L I²",
      "W = L I²"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Năng lượng từ trường của ống dây có dòng điện I chạy qua là W = 0,5 L I²."
  },
  {
    "id": "phys12_w25_q5",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Một cuộn cảm có độ tự cảm L = 0,4 H. Trong thời gian Δt = 0,05 s, cường độ dòng điện qua cuộn dây giảm đều từ 2 A xuống 0,5 A. Độ lớn suất điện động tự cảm xuất hiện trong cuộn dây là:",
    "options": [
      "24 V",
      "12 V",
      "6 V",
      "3 V"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "|e_tc| = L · |Δi / Δt| = 0,4 × |0,5 - 2| / 0,05 = 0,4 × 1,5 / 0,05 = 12 V."
  },
  {
    "id": "phys12_w25_q6",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Một cuộn cảm thuần có độ tự cảm L = 0,2 H mang dòng điện có cường độ I = 3 A. Năng lượng từ trường tích lũy trong cuộn cảm là:",
    "options": [
      "0,3 J",
      "1,8 J",
      "0,6 J",
      "0,9 J"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "W = 0,5 × L × I² = 0,5 × 0,2 × 3² = 0,9 J."
  },
  {
    "id": "phys12_w25_q7",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Khi ngắt cầu dao của một mạch điện có động cơ công suất lớn (cuộn cảm L lớn), ta thường thấy tia lửa điện lóe lên ở tiếp điểm cầu dao. Nguyên nhân chính là do:",
    "options": [
      "Điện trở của dây đồng tăng lên vô cùng lớn",
      "Hiện tượng cộng hưởng cơ học ở tay cầm cầu dao",
      "Dòng điện giảm đột ngột (Δt rất nhỏ) sinh ra suất điện động tự cảm rất lớn làm ion hóa không khí",
      "Nhiệt độ môi trường tăng cao đột ngột"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi ngắt mạch nhanh, Δi/Δt rất lớn → e_tc = -L(Δi/Δt) đạt giá trị hàng nghìn vôn, gây phóng điện qua khe hở tiếp điểm."
  },
  {
    "id": "phys12_w25_q8",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Trong thí nghiệm đóng khóa K của hai nhánh mạch song song: nhánh 1 có bóng đèn Đ₁ nối tiếp điện trở R, nhánh 2 có bóng đèn Đ₂ giống hệt Đ₁ nối tiếp cuộn cảm L có điện trở thuần bằng R. Khi đóng khóa K, hiện tượng xảy ra là:",
    "options": [
      "Cả hai đèn đều tắt ngay sau khi đóng khóa K",
      "Đèn Đ₁ sáng lên ngay, còn đèn Đ₂ sáng lên từ từ vì suất điện động tự cảm cản trở sự tăng dòng điện",
      "Cả hai đèn sáng lên nhanh hoàn toàn như nhau",
      "Đèn Đ₂ sáng lên ngay lập tức, đèn Đ₁ không sáng"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Cuộn cảm L chống lại sự tăng đột ngột của dòng điện qua nhánh 2 khi mới đóng mạch, nên Đ₂ sáng chậm hơn Đ₁."
  },
  {
    "id": "phys12_w25_q9",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Một ống dây hình trụ dài l = 40 cm, tiết diện S = 10 cm², gồm N = 1000 vòng dây đặt trong không khí. Độ tự cảm L của ống dây xấp xỉ bằng:",
    "options": [
      "1,57 mH",
      "31,4 mH",
      "3,14 mH",
      "6,28 mH"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "L = 4π×10⁻⁷ × (1000² / 0,4) × 10×10⁻⁴ = 4π×10⁻⁷ × 2,5×10⁶ × 10⁻³ = π×10⁻³ H ≈ 3,14 mH."
  },
  {
    "id": "phys12_w25_q10",
    "week": 25,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Tự cảm: Hệ số tự cảm L và năng lượng từ trường trong cuộn dây",
    "question": "Nếu tăng số vòng dây của một ống dây lên gấp 2 lần (giữ nguyên chiều dài l và tiết diện S) thì độ tự cảm L của ống dây sẽ:",
    "options": [
      "Giảm 2 lần",
      "Tăng 2 lần",
      "Không đổi",
      "Tăng 4 lần"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Vì L tỉ lệ thuận với N² nên khi N tăng 2 lần (giữ nguyên l, S) thì L tăng 2² = 4 lần."
  },
  {
    "id": "phys12_w26_q1",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Nội dung định luật khúc xạ ánh sáng (định luật Snell) được biểu diễn bởi hệ thức nào sau đây?",
    "options": [
      "n₁ / sin i = n₂ / sin r",
      "n₁ tan i = n₂ tan r",
      "n₁ cos i = n₂ cos r",
      "n₁ sin i = n₂ sin r"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Định luật khúc xạ ánh sáng: n₁ sin i = n₂ sin r (trong đó i là góc tới, r là góc khúc xạ)."
  },
  {
    "id": "phys12_w26_q2",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Điều kiện cần và đủ để xảy ra hiện tượng phản xạ toàn phần khi ánh sáng truyền từ môi trường (1) có chiết suất n₁ sang môi trường (2) có chiết suất n₂ là:",
    "options": [
      "n₁ > n₂ và góc tới i ≥ i_gh (với sin i_gh = n₂ / n₁)",
      "Ánh sáng truyền vuông góc với mặt phân cách (i = 0°)",
      "n₁ < n₂ và góc tới i ≥ i_gh",
      "n₁ > n₂ và góc tới i < i_gh"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Phản xạ toàn phần chỉ xảy ra khi ánh sáng đi từ môi trường chiết quang hơn (n₁ lớn) sang môi trường chiết quang kém hơn (n₂ nhỏ) và góc tới i ≥ i_gh."
  },
  {
    "id": "phys12_w26_q3",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Chiếu một tia sáng từ không khí (n₁ = 1) vào nước (n₂ = 4/3) với góc tới i = 30°. Giá trị sin r của góc khúc xạ là:",
    "options": [
      "0,5",
      "0,75",
      "0,375 (3/8)",
      "0,667"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "1 · sin30° = (4/3) · sin r → sin r = (3/4) × 0,5 = 3/8 = 0,375."
  },
  {
    "id": "phys12_w26_q4",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Tính góc giới hạn phản xạ toàn phần i_gh khi ánh sáng truyền từ thủy tinh có chiết suất n₁ = 1,5 ra không khí (n₂ = 1):",
    "options": [
      "Khoảng 48,6°",
      "Khoảng 41,8°",
      "Khoảng 60,0°",
      "Khoảng 30,0°"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "sin i_gh = n₂ / n₁ = 1 / 1,5 = 2/3 ≈ 0,6667 → i_gh ≈ 41,8°."
  },
  {
    "id": "phys12_w26_q5",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Trong y học và viễn thông, sợi quang (cáp quang) truyền tín hiệu ánh sáng đi xa mà hầu như không bị thất thoát ra ngoài vỏ là ứng dụng của hiện tượng:",
    "options": [
      "Tán sắc ánh sáng qua lăng kính",
      "Phản xạ toàn phần liên tiếp ở mặt phân cách giữa lõi (chiết suất n₁ lớn) và lớp vỏ bọc (chiết suất n₂ nhỏ)",
      "Hấp thụ hoàn toàn tia hồng ngoại",
      "Giao thoa ánh sáng đơn sắc"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lõi sợi quang có chiết suất n₁ lớn hơn lớp vỏ n₂, tia sáng truyền trong lõi với góc tới lớn hơn góc giới hạn nên bị phản xạ toàn phần liên tiếp."
  },
  {
    "id": "phys12_w26_q6",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Khi nhìn một chiếc thìa cắm nghiêng trong cốc nước trong suốt, ta thấy chiếc thìa như bị gãy khúc tại mặt nước. Hiện tượng này là do:",
    "options": [
      "Sự phản xạ toàn phần hoàn toàn ở mặt nước",
      "Hiện tượng nhiễm điện do tiếp xúc",
      "Sự khúc xạ ánh sáng khi tia sáng truyền từ phần thìa trong nước ra không khí đến mắt",
      "Nước làm cong vật liệu kim loại của thìa"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tia sáng từ phần thìa ngập trong nước truyền ra không khí bị khúc xạ (góc khúc xạ lớn hơn góc tới), khiến mắt thấy ảnh ảo của phần thìa bị nâng lên."
  },
  {
    "id": "phys12_w26_q7",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Một tia sáng truyền từ nước (n = 4/3) ra không khí (n = 1) với góc tới i = 60°. Hiện tượng nào sau đây xảy ra?",
    "options": [
      "Ánh sáng bị hấp thụ hoàn toàn tại mặt nước",
      "Phản xạ toàn phần (vì i = 60° > i_gh ≈ 48,6°)",
      "Tia sáng đi thẳng không bị lệch",
      "Khúc xạ với góc khúc xạ r = 30°"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "sin i_gh = 1 / (4/3) = 0,75 → i_gh ≈ 48,6°. Vì góc tới i = 60° > 48,6° nên xảy ra phản xạ toàn phần."
  },
  {
    "id": "phys12_w26_q8",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Khi tia sáng truyền xiên góc từ môi trường có chiết suất nhỏ sang môi trường có chiết suất lớn (ví dụ từ không khí vào thủy tinh) thì:",
    "options": [
      "Tia khúc xạ trùng với mặt phân cách",
      "Góc khúc xạ r luôn lớn hơn góc tới i",
      "Góc khúc xạ r luôn nhỏ hơn góc tới i (tia khúc xạ lệch lại gần pháp tuyến)",
      "Luôn xảy ra phản xạ toàn phần"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Vì n₁ < n₂ nên sin r = (n₁/n₂) sin i < sin i → r < i, tia khúc xạ bị bẻ lệch lại gần pháp tuyến."
  },
  {
    "id": "phys12_w26_q9",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Tốc độ ánh sáng trong chân không là c = 3×10⁸ m/s. Trong thủy tinh có chiết suất n = 1,5, tốc độ truyền ánh sáng là:",
    "options": [
      "3×10⁸ m/s",
      "2×10⁸ m/s",
      "4,5×10⁸ m/s",
      "1,5×10⁸ m/s"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Chiết suất tuyệt đối n = c / v → v = c / n = 3×10⁸ / 1,5 = 2×10⁸ m/s."
  },
  {
    "id": "phys12_w26_q10",
    "week": 26,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Khúc xạ ánh sáng và phản xạ toàn phần",
    "question": "Vào những ngày nắng nóng trên đường nhựa, người đi đường thường thấy phía xa mặt đường như có vũng nước lấp lánh (ảo ảnh sa mạc/mặt đường). Hiện tượng này là kết quả của:",
    "options": [
      "Sự phóng điện của không khí nóng",
      "Sự khúc xạ liên tiếp và phản xạ toàn phần của ánh sáng qua các lớp không khí sát mặt đường nóng (chiết suất giảm dần gần mặt đất)",
      "Hiện tượng từ hóa của nhựa đường",
      "Nước ngầm bốc hơi đọng lại thành vũng"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lớp không khí sát mặt đường rất nóng có mật độ thấp và chiết suất nhỏ hơn lớp không khí phía trên, làm tia sáng từ bầu trời bị bẻ cong và phản xạ toàn phần hướng lên mắt."
  },
  {
    "id": "phys12_w27_q1",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 32 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "6.25 %",
      "12.50 %",
      "25.00 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-4) = 6.25 %."
  },
  {
    "id": "phys12_w27_q2",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 40 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "3.13 %",
      "6.25 %",
      "16.67 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-5) = 3.13 %."
  },
  {
    "id": "phys12_w27_q3",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 48 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "1.56 %",
      "3.13 %",
      "12.50 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-6) = 1.56 %."
  },
  {
    "id": "phys12_w27_q4",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "theory",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 56 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.78 %",
      "1.56 %",
      "10.00 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-7) = 0.78 %."
  },
  {
    "id": "phys12_w27_q5",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 64 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.39 %",
      "0.78 %",
      "8.33 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-8) = 0.39 %."
  },
  {
    "id": "phys12_w27_q6",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 72 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.20 %",
      "0.39 %",
      "7.14 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-9) = 0.20 %."
  },
  {
    "id": "phys12_w27_q7",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 80 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.10 %",
      "0.20 %",
      "6.25 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-10) = 0.10 %."
  },
  {
    "id": "phys12_w27_q8",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "application",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 88 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.05 %",
      "0.10 %",
      "5.56 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-11) = 0.05 %."
  },
  {
    "id": "phys12_w27_q9",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 96 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.02 %",
      "0.05 %",
      "5.00 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-12) = 0.02 %."
  },
  {
    "id": "phys12_w27_q10",
    "week": 27,
    "stage": 3,
    "semester": 2,
    "category": "advanced",
    "difficulty": "hard",
    "topic": "Ôn tập tổng hợp: Từ trường và Cảm ứng điện từ",
    "question": "Một chất phóng xạ có chu kỳ bán rã T = 8 ngày. Sau thời gian t = 104 ngày, tỉ lệ phần trăm số hạt nhân phóng xạ còn lại so với ban đầu là:",
    "options": [
      "0.01 %",
      "0.02 %",
      "4.55 %",
      "0.00 %"
    ],
    "correctIndex": 0,
    "hint": "Số hạt nhân còn lại: N(t) = N₀ . 2^(-t/T).",
    "explanation": "Áp dụng công thức N/N₀ = 2^(-t/T) = 2^(-13) = 0.01 %."
  },
  {
    "id": "phys12_w28_q1",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Hạt nhân nguyên tử được cấu tạo từ hai loại hạt nucleon là:",
    "options": [
      "Proton và neutron",
      "Proton và electron",
      "Neutron và electron",
      "Positron và electron"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hạt nhân nguyên tử gồm các proton mang điện tích dương (+e) và các neutron không mang điện; gọi chung là nucleon."
  },
  {
    "id": "phys12_w28_q2",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Trong ký hiệu hạt nhân ᴬ_Z X (ví dụ ²³⁵₉₂U), các đại lượng Z và A lần lượt cho biết:",
    "options": [
      "Số proton (Z) và số khối hay tổng số nucleon (A = Z + N)",
      "Số neutron (Z) và số electron (A)",
      "Số khối (Z) và số proton (A)",
      "Số lớp electron (Z) và khối lượng nguyên tử (A)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Z là số hiệu nguyên tử (số proton), A là số khối (tổng số proton Z và số neutron N: A = Z + N)."
  },
  {
    "id": "phys12_w28_q3",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Hạt nhân nguyên tử Carbon ¹⁴₆C có số proton và số neutron lần lượt là:",
    "options": [
      "8 proton và 6 neutron",
      "6 proton và 14 neutron",
      "14 proton và 6 neutron",
      "6 proton và 8 neutron"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Z = 6 (số proton = 6); số neutron N = A - Z = 14 - 6 = 8."
  },
  {
    "id": "phys12_w28_q4",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Các hạt nhân đồng vị là những hạt nhân có:",
    "options": [
      "Cùng số neutron N nhưng khác số proton Z",
      "Cùng khối lượng nhưng khác điện tích electron",
      "Cùng số khối A nhưng khác số proton Z",
      "Cùng số proton Z nhưng khác số neutron N (nên khác số khối A)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Đồng vị là các nguyên tử mà hạt nhân có cùng số proton Z (cùng vị trí trong bảng tuần hoàn) nhưng khác nhau về số neutron N."
  },
  {
    "id": "phys12_w28_q5",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Ba đồng vị của nguyên tố Hydrogen là ¹₁H (proti), ²₁H (deuterium D) và ³₁H (tritium T) khác nhau ở đặc điểm nào?",
    "options": [
      "Điện tích hạt nhân tăng dần từ +1e đến +3e",
      "Số proton trong hạt nhân lần lượt là 1, 2 và 3",
      "Số electron ở lớp vỏ lần lượt là 1, 2 và 3",
      "Số neutron trong hạt nhân lần lượt là 0, 1 và 2"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Cả 3 đồng vị đều có Z = 1 proton và 1 electron, chỉ khác số neutron N = A - Z lần lượt là 0, 1, 2."
  },
  {
    "id": "phys12_w28_q6",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Đơn vị khối lượng nguyên tử (u hay amu) được định nghĩa bằng:",
    "options": [
      "Khối lượng của một nguyên tử hydrogen ¹₁H",
      "1/12 khối lượng của nguyên tử đồng vị carbon ¹²₆C",
      "1/16 khối lượng của nguyên tử oxygen ¹⁶₈O",
      "Khối lượng của một electron tự do"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "1 u (amu) = 1/12 khối lượng nguyên tử ¹²₆C ≈ 1,66055×10⁻²⁷ kg ≈ 931,5 MeV/c²."
  },
  {
    "id": "phys12_w28_q7",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Điện tích của hạt nhân nguyên tử ²⁷₁₃Al bằng:",
    "options": [
      "0 C",
      "+14e",
      "+27e",
      "+13e (≈ +2,08×10⁻¹⁸ C)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hạt nhân có Z = 13 proton mang điện dương nên q = +13e = 13 × 1,6×10⁻¹⁹ = +2,08×10⁻¹⁸ C."
  },
  {
    "id": "phys12_w28_q8",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Lực hạt nhân (tương tác mạnh) giữ các nucleon liên kết chặt chẽ trong hạt nhân có đặc điểm nào sau đây?",
    "options": [
      "Có bản chất không phụ thuộc điện tích và chỉ tác dụng trong phạm vi bán kính hạt nhân (khoảng 10⁻¹⁵ m)",
      "Có tầm tác dụng vô hạn giống như lực điện từ",
      "Là lực hấp dẫn vạn vật giữa các nucleon",
      "Là lực tĩnh điện hút giữa proton và neutron"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Lực hạt nhân là lực tương tác mạnh có bán kính tác dụng cực ngắn (~10⁻¹⁵ m), không phụ thuộc điện tích các nucleon."
  },
  {
    "id": "phys12_w28_q9",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "So sánh số neutron trong hai hạt nhân ²³¹₁Na và ²⁴₁₂Mg:",
    "options": [
      "Na có 23 neutron, Mg có 24 neutron",
      "Hai hạt nhân có cùng số neutron đều bằng 12",
      "Na có 11 neutron, Mg có 12 neutron",
      "Mg có nhiều hơn Na là 2 neutron"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "²³₁₁Na có N = 23 - 11 = 12 neutron; ²⁴₁₂Mg có N = 24 - 12 = 12 neutron."
  },
  {
    "id": "phys12_w28_q10",
    "week": 28,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Cấu tạo hạt nhân nguyên tử: Proton, Neutron và ký hiệu hạt nhân",
    "question": "Bán kính gần đúng của hạt nhân có số khối A tuân theo công thức kinh nghiệm R = R₀ · A^(1/3) với R₀ = 1,2×10⁻¹⁵ m. Bán kính của hạt nhân ²⁷₁₃Al xấp xỉ bằng:",
    "options": [
      "1,2×10⁻¹⁵ m",
      "10,8×10⁻¹⁵ m",
      "3,6×10⁻¹⁵ m",
      "32,4×10⁻¹⁵ m"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "R = 1,2×10⁻¹⁵ × 27^(1/3) = 1,2×10⁻¹⁵ × 3 = 3,6×10⁻¹⁵ m."
  },
  {
    "id": "phys12_w29_q1",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Độ hụt khối Δm của một hạt nhân ᴬ_Z X có khối lượng m_X được tính bởi công thức:",
    "options": [
      "Δm = Z·m_p + (A - Z)·m_n - m_X",
      "Δm = A·m_p - m_X",
      "Δm = m_X - [Z·m_p + (A - Z)·m_n]",
      "Δm = Z·m_n + (A - Z)·m_p - m_X"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khối lượng của một hạt nhân luôn nhỏ hơn tổng khối lượng các nucleon riêng rẽ tạo thành nó; hiệu số đó gọi là độ hụt khối Δm."
  },
  {
    "id": "phys12_w29_q2",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Năng lượng liên kết E_lk của hạt nhân có độ hụt khối Δm được xác định theo hệ thức Einstein:",
    "options": [
      "E_lk = (1/2) Δm · c²",
      "E_lk = Δm / c²",
      "E_lk = Δm · c",
      "E_lk = Δm · c²"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Năng lượng liên kết E_lk = Δm·c², là năng lượng tỏa ra khi các nucleon liên kết tạo thành hạt nhân (cũng là năng lượng tối thiểu để phá vỡ hạt nhân)."
  },
  {
    "id": "phys12_w29_q3",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Đại lượng nào đặc trưng cho mức độ bền vững của một hạt nhân nguyên tử?",
    "options": [
      "Số hiệu nguyên tử Z",
      "Năng lượng liên kết riêng (ε = E_lk / A)",
      "Độ hụt khối Δm của hạt nhân",
      "Số khối A của hạt nhân"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hạt nhân có năng lượng liên kết riêng E_lk/A càng lớn thì càng bền vững (các hạt nhân có số khối trung bình 50 < A < 80 như Fe bền vững nhất)."
  },
  {
    "id": "phys12_w29_q4",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Cho khối lượng proton m_p = 1,0073 u, neutron m_n = 1,0087 u, hạt nhân ⁴₂He có m_He = 4,0015 u. Độ hụt khối của hạt nhân ⁴₂He là:",
    "options": [
      "0,0152 u",
      "0,0030 u",
      "0,0305 u",
      "0,0610 u"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Δm = 2×1,0073 + 2×1,0087 - 4,0015 = 4,0320 - 4,0015 = 0,0305 u."
  },
  {
    "id": "phys12_w29_q5",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Biết 1 u = 931,5 MeV/c² và độ hụt khối của hạt nhân ⁴₂He là Δm = 0,0305 u. Năng lượng liên kết của hạt nhân ⁴₂He là:",
    "options": [
      "28,41 MeV",
      "7,10 MeV",
      "56,82 MeV",
      "14,20 MeV"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "E_lk = Δm · c² = 0,0305 × 931,5 ≈ 28,41 MeV."
  },
  {
    "id": "phys12_w29_q6",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Hạt nhân ¹²₆C có năng lượng liên kết E_lk = 92,16 MeV. Năng lượng liên kết riêng của hạt nhân ¹²₆C là:",
    "options": [
      "11,52 MeV/nucleon",
      "7,68 MeV/nucleon",
      "9,22 MeV/nucleon",
      "15,36 MeV/nucleon"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "ε = E_lk / A = 92,16 / 12 = 7,68 MeV/nucleon."
  },
  {
    "id": "phys12_w29_q7",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Cho 4 hạt nhân với năng lượng liên kết riêng lần lượt là: X (7,1 MeV/nucleon), Y (8,8 MeV/nucleon), Z (7,6 MeV/nucleon), T (8,4 MeV/nucleon). Hạt nhân bền vững nhất là:",
    "options": [
      "Hạt nhân Z",
      "Hạt nhân X",
      "Hạt nhân Y",
      "Hạt nhân T"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững → Y (8,8 MeV/nucleon) bền vững nhất."
  },
  {
    "id": "phys12_w29_q8",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Hạt nhân ²₃₅₉₂U có năng lượng liên kết riêng là 7,59 MeV/nucleon. Năng lượng liên kết toàn phần của một hạt nhân ²³⁵₉₂U xấp xỉ bằng:",
    "options": [
      "3567,3 MeV",
      "698,28 MeV",
      "1783,65 MeV",
      "1085,37 MeV"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "E_lk = ε · A = 7,59 × 235 = 1783,65 MeV."
  },
  {
    "id": "phys12_w29_q9",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Khi các nucleon riêng rẽ kết hợp lại thành một hạt nhân bền vững thì:",
    "options": [
      "Tổng khối lượng của hạt nhân nhỏ hơn tổng khối lượng các nucleon ban đầu và phản ứng tỏa năng lượng",
      "Các proton biến đổi hết thành electron",
      "Tổng khối lượng tăng lên và phản ứng thu năng lượng",
      "Tổng khối lượng không thay đổi tuyệt đối"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Quá trình tạo hạt nhân làm giảm khối lượng (Δm > 0), phần khối lượng hụt chuyển thành năng lượng liên kết tỏa ra ngoài."
  },
  {
    "id": "phys12_w29_q10",
    "week": 29,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Năng lượng liên kết hạt nhân và độ hụt khối",
    "question": "Hạt nhân deuterium ²₁H có độ hụt khối Δm = 0,0024 u (1 u = 931,5 MeV/c²). Năng lượng tối thiểu cần thiết để tách hạt nhân ²₁H thành 1 proton và 1 neutron riêng rẽ là:",
    "options": [
      "2,2356 MeV",
      "1,1178 MeV",
      "4,4712 MeV",
      "0,5589 MeV"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Năng lượng tối thiểu để phá vỡ hạt nhân chính bằng năng lượng liên kết: E_lk = 0,0024 × 931,5 = 2,2356 MeV."
  },
  {
    "id": "phys12_w30_q1",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Bản chất của tia phóng xạ α (alpha) là dòng các hạt nhân nào?",
    "options": [
      "Electron ⁰₋₁e",
      "Photon có năng lượng cao",
      "Positron ⁰₊₁e",
      "Hạt nhân ⁴₂He"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tia α là dòng các hạt nhân helium ⁴₂He chuyển động với tốc độ khoảng 2×10⁷ m/s, có khả năng ion hóa không khí mạnh nhưng đâm xuyên yếu."
  },
  {
    "id": "phys12_w30_q2",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Trong các loại tia phóng xạ α, β⁻, β⁺ và γ, tia nào KHÔNG bị lệch khi đi qua điện trường hoặc từ trường?",
    "options": [
      "Tia β⁺",
      "Tia α",
      "Tia β⁻",
      "Tia γ (gamma)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tia γ là sóng điện từ (photon) không mang điện tích nên không bị lệch trong điện trường và từ trường."
  },
  {
    "id": "phys12_w30_q3",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Khi một hạt nhân mẹ ᴬ_Z X phóng xạ β⁻ (⁰₋₁e) tạo thành hạt nhân con Y, vị trí của hạt nhân con Y trong bảng tuần hoàn so với hạt nhân mẹ X là:",
    "options": [
      "Không đổi vị trí (cùng Z và cùng A)",
      "Lùi 1 ô (Z - 1, số khối A giữ nguyên)",
      "Tăng 1 ô (số hiệu nguyên tử Z + 1, số khối A giữ nguyên)",
      "Lùi 2 ô (Z - 2, số khối A - 4)"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Phương trình phóng xạ β⁻: ᴬ_Z X → ᴬ_{Z+1} Y + ⁰₋₁e + ν̄_e, nên hạt nhân con tiến 1 ô trong bảng tuần hoàn."
  },
  {
    "id": "phys12_w30_q4",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Chu kỳ bán rã T của một chất phóng xạ là:",
    "options": [
      "Thời gian phụ thuộc mạnh vào nhiệt độ và áp suất bên ngoài",
      "Khoảng thời gian để một nửa số hạt nhân ban đầu của chất phóng xạ đó bị phân rã",
      "Thời gian để một hạt nhân phóng xạ phát ra một tia γ",
      "Thời gian để toàn bộ 100% chất phóng xạ phân rã hết"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Chu kỳ bán rã T là hằng số đặc trưng cho từng chất phóng xạ, không phụ thuộc điều kiện nhiệt độ, áp suất bên ngoài."
  },
  {
    "id": "phys12_w30_q5",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Hạt nhân ²²⁶₈₈Ra phóng xạ α tạo thành hạt nhân con Radon (Rn). Ký hiệu của hạt nhân con Rn là:",
    "options": [
      "²²⁶₈₆Rn",
      "²²⁴₈₄Rn",
      "²²²₈₈Rn",
      "²²²₈₆Rn"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "²²⁶₈₈Ra → ⁴₂He + ²²²₈₆Rn (bảo toàn A: 226 = 4 + 222; bảo toàn Z: 88 = 2 + 86)."
  },
  {
    "id": "phys12_w30_q6",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Ban đầu có m₀ = 16 gam chất phóng xạ Iodine ¹³¹₅₃I có chu kỳ bán rã T = 8 ngày. Khối lượng ¹³¹₅₃I còn lại sau thời gian t = 24 ngày là:",
    "options": [
      "2 gam",
      "1 gam",
      "4 gam",
      "8 gam"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "t / T = 24 / 8 = 3 chu kỳ. m = m₀ · (1/2)^(t/T) = 16 × (1/2)³ = 16 / 8 = 2 gam."
  },
  {
    "id": "phys12_w30_q7",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Một mẫu chất phóng xạ có chu kỳ bán rã T = 10 giờ. Sau thời gian t = 30 giờ, tỉ lệ phần trăm số hạt nhân ban đầu ĐÃ BỊ PHÂN RÃ là:",
    "options": [
      "12,5%",
      "75,0%",
      "93,75%",
      "87,5%"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Số hạt còn lại N / N₀ = (1/2)^(30/10) = 1/8 = 12,5%. Số hạt đã phân rã = 100% - 12,5% = 87,5%."
  },
  {
    "id": "phys12_w30_q8",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Trong y học hạt nhân, đồng vị phóng xạ nào thường được dùng phổ biến để chẩn đoán và điều trị bệnh tuyến giáp?",
    "options": [
      "Deuterium (²H)",
      "Uranium-238 (²³⁸U)",
      "Carbon-14 (¹⁴C)",
      "Iodine-131 (¹³¹I)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tuyến giáp hấp thụ mạnh Iodine, nên ¹³¹I được dùng trong xạ trị và chẩn đoán hình ảnh tuyến giáp; còn ¹⁴C dùng để định tuổi cổ vật."
  },
  {
    "id": "phys12_w30_q9",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Công thức liên hệ giữa hằng số phóng xạ λ và chu kỳ bán rã T là:",
    "options": [
      "λ = T / ln2",
      "λ = 1 / T",
      "λ = 2π / T",
      "λ = ln2 / T"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Hằng số phóng xạ λ = ln2 / T ≈ 0,693 / T."
  },
  {
    "id": "phys12_w30_q10",
    "week": 30,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phóng xạ: Các loại tia α, β⁻, β⁺, γ và chu kỳ bán rã T",
    "question": "Phân tích một mẫu gỗ cổ đại thấy độ phóng xạ của ¹⁴C giảm còn bằng 1/4 so với mẫu gỗ tươi cùng khối lượng. Biết chu kỳ bán rã của ¹⁴C là T = 5730 năm. Tuổi của mẫu gỗ cổ là:",
    "options": [
      "2865 năm",
      "5730 năm",
      "22920 năm",
      "11460 năm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "H / H₀ = (1/2)^(t/T) = 1/4 = (1/2)² → t = 2T = 2 × 5730 = 11460 năm."
  },
  {
    "id": "phys12_w31_q1",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Trong mọi phản ứng hạt nhân, định luật bảo toàn nào sau đây KHÔNG còn đúng?",
    "options": [
      "Bảo toàn số nucleon (số khối A)",
      "Bảo toàn khối lượng nghỉ của các hạt tương tác",
      "Bảo toàn điện tích (số proton Z hoặc tổng điện tích hạt)",
      "Bảo toàn động lượng và bảo toàn năng lượng toàn phần"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Trong phản ứng hạt nhân KHÔNG có bảo toàn khối lượng nghỉ (vì có độ hụt khối chuyển hóa thành năng lượng hoặc ngược lại)."
  },
  {
    "id": "phys12_w31_q2",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Cho phản ứng hạt nhân: ⁴₂He + ¹⁴₇N → ¹⁷₈O + X. Hạt nhân X là:",
    "options": [
      "Neutron (¹₀n)",
      "Deuterium (²₁H)",
      "Electron (⁰₋₁e)",
      "Proton (¹₁p hay ¹₁H)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Bảo toàn số khối: 4 + 14 = 17 + A_X → A_X = 1. Bảo toàn điện tích: 2 + 7 = 8 + Z_X → Z_X = 1 → X là ¹₁p (proton)."
  },
  {
    "id": "phys12_w31_q3",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Cho phản ứng hạt nhân: ⁹₄Be + ⁴₂He → ¹²₆C + X. Hạt X sinh ra là:",
    "options": [
      "Neutron (¹₀n)",
      "Proton (¹₁p)",
      "Positron (⁰₊₁e)",
      "Hạt α (⁴₂He)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "A_X = (9 + 4) - 12 = 1; Z_X = (4 + 2) - 6 = 0 → X là neutron ¹₀n (phản ứng lịch sử phát hiện neutron của Chadwick năm 1932)."
  },
  {
    "id": "phys12_w31_q4",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Xét phản ứng hạt nhân A + B → C + D. Biết tổng khối lượng nghỉ trước phản ứng là m_trước = m_A + m_B và sau phản ứng là m_sau = m_C + m_D. Phản ứng hạt nhân TỎA năng lượng khi:",
    "options": [
      "m_trước = m_sau",
      "Tổng độ hụt khối trước lớn hơn sau",
      "m_trước > m_sau",
      "m_trước < m_sau"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi m_trước > m_sau, phần khối lượng chênh lệch Δm = m_trước - m_sau > 0 chuyển thành năng lượng tỏa ra: ΔE = (m_trước - m_sau)c²."
  },
  {
    "id": "phys12_w31_q5",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Xét phản ứng hạt nhân: ²₁H + ³₁H → ⁴₂He + ¹₀n. Biết khối lượng các hạt: m_D = 2,0136 u; m_T = 3,0160 u; m_He = 4,0015 u; m_n = 1,0087 u; 1 u = 931,5 MeV/c². Năng lượng tỏa ra của một phản ứng là:",
    "options": [
      "1,81 MeV",
      "36,14 MeV",
      "9,04 MeV",
      "18,07 MeV"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "m_trước = 2,0136 + 3,0160 = 5,0296 u; m_sau = 4,0015 + 1,0087 = 5,0102 u. Δm = 0,0194 u → ΔE = 0,0194 × 931,5 ≈ 18,07 MeV."
  },
  {
    "id": "phys12_w31_q6",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Năng lượng tỏa ra trong phản ứng hạt nhân A + B → C + D tính theo năng lượng liên kết của các hạt nhân là:",
    "options": [
      "ΔE = (E_lkA + E_lkB) - (E_lkC + E_lkD)",
      "ΔE = (E_lkC + E_lkD) - (E_lkA + E_lkB)",
      "ΔE = E_lkA + E_lkB + E_lkC + E_lkD",
      "ΔE = (E_lkC - E_lkA) / 2"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Nếu tổng năng lượng liên kết sau phản ứng lớn hơn trước phản ứng (hạt nhân sản phẩm bền vững hơn) thì phản ứng tỏa năng lượng."
  },
  {
    "id": "phys12_w31_q7",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Cho phản ứng ²³⁵₉₂U + ¹₀n → ⁹⁵₄₂Mo + ¹³⁹₅₇La + 2¹₀n + k·⁰₋₁e. Giá trị của k (số hạt electron phát ra) bằng:",
    "options": [
      "5",
      "2",
      "7",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Bảo toàn điện tích: 92 + 0 = 42 + 57 + 2(0) + k(-1) → 92 = 99 - k → k = 7."
  },
  {
    "id": "phys12_w31_q8",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Nếu một phản ứng hạt nhân tỏa năng lượng ΔE = 17,6 MeV, giá trị này đổi ra đơn vị Jun (với 1 eV = 1,6×10⁻¹⁹ J) là:",
    "options": [
      "2,816×10⁻¹² J",
      "1,1×10⁻¹² J",
      "1,76×10⁻¹³ J",
      "2,816×10⁻¹⁸ J"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "ΔE = 17,6×10⁶ × 1,6×10⁻¹⁹ = 2,816×10⁻¹² J."
  },
  {
    "id": "phys12_w31_q9",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Trong phản ứng hạt nhân, đại lượng nào sau đây KHÔNG bảo toàn khi chuyển sang trạng thái hạt nhân mới?",
    "options": [
      "Động lượng toàn phần",
      "Số neutron N và số proton Z riêng lẻ (nếu có phóng xạ β)",
      "Tổng số nucleon A",
      "Điện tích toàn phần"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Trong các quá trình có biến đổi nucleon (như phóng xạ β⁻ biến neutron thành proton), số neutron và số proton riêng lẻ thay đổi, chỉ tổng số A và điện tích bảo toàn."
  },
  {
    "id": "phys12_w31_q10",
    "week": 31,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng hạt nhân: Bảo toàn số khối A và số proton Z",
    "question": "Bắn hạt nhân α có động năng K_α vào hạt nhân đứng yên ¹⁴₇N gây ra phản ứng: α + ¹⁴₇N → ¹⁷₈O + p. Tổng khối lượng các hạt sau lớn hơn tổng khối lượng các hạt trước là 0,0013 u (1 u = 931,5 MeV/c²). Phản ứng này:",
    "options": [
      "Tỏa năng lượng khoảng 1,21 MeV",
      "Tỏa năng lượng khoảng 12,1 MeV",
      "Không thu không tỏa năng lượng",
      "Thu năng lượng tối thiểu khoảng 1,21 MeV"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Vì m_sau > m_trước nên phản ứng thu năng lượng ΔE = 0,0013 × 931,5 ≈ 1,21 MeV."
  },
  {
    "id": "phys12_w32_q1",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Phản ứng phân hạch là quá trình trong đó:",
    "options": [
      "Hai hạt nhân rất nhẹ kết hợp lại thành một hạt nhân nặng hơn",
      "Electron kết hợp với proton tạo thành neutron",
      "Một hạt nhân rất nặng (như ²³⁵U, ²³⁹Pu) hấp thụ một neutron chậm rồi vỡ thành hai hạt nhân trung bình, kèm theo vài neutron và tỏa năng lượng lớn",
      "Hạt nhân tự phát tia α và β⁻ không cần kích thích"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Phân hạch là sự phá vỡ hạt nhân nặng thành hai hạt nhân trung bình bền vững hơn khi hấp thụ neutron chậm."
  },
  {
    "id": "phys12_w32_q2",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Trong lò phản ứng hạt nhân, điều kiện để phản ứng phân hạch dây chuyền xảy ra ổn định và kiểm soát được (công suất không đổi) là hệ số nhân neutron k phải:",
    "options": [
      "k > 1",
      "k < 1",
      "k = 1",
      "k = 0"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi k = 1, số neutron sinh ra tham gia phân hạch ở thế hệ sau bằng thế hệ trước, phản ứng dây chuyền tự duy trì ổn định trong lò phản ứng."
  },
  {
    "id": "phys12_w32_q3",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Nếu hệ số nhân neutron k > 1 và không được kiểm soát, phản ứng phân hạch dây chuyền sẽ:",
    "options": [
      "Chuyển thành phản ứng nhiệt hạch",
      "Tăng nhanh theo cấp số nhân gây bùng nổ năng lượng tức thời (nguyên lý bom nguyên tử)",
      "Tự tắt sau vài giây",
      "Duy trì ở mức công suất rất nhỏ"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Khi k > 1, số hạt nhân bị phân hạch tăng rất nhanh theo cấp số nhân, giải phóng năng lượng khổng lồ trong thời gian cực ngắn."
  },
  {
    "id": "phys12_w32_q4",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Trong lò phản ứng hạt nhân dùng nhiên liệu ²³⁵U, các thanh điều khiển (chứa Boron hoặc Cadmium) có tác dụng gì?",
    "options": [
      "Làm mát trực tiếp cho tuabin phát điện",
      "Hấp thụ bớt neutron thừa để điều chỉnh hệ số nhân neutron k = 1, kiểm soát công suất lò",
      "Cung cấp thêm nhiên liệu Uranium cho lò",
      "Làm tăng tốc độ của các neutron nhanh"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Boron (B) và Cadmium (Cd) có tiết diện hấp thụ neutron rất lớn, dùng làm thanh điều khiển để giữ k = 1 hoặc dập tắt lò khi khẩn cấp."
  },
  {
    "id": "phys12_w32_q5",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Chất làm chậm (nước nặng D₂O, nước thường, than chì) trong lò phản ứng phân hạch có nhiệm vụ:",
    "options": [
      "Tăng nhiệt độ sôi của nước lên 1000°C",
      "Ngăn không cho dòng nước làm mát chảy qua vùng lõi",
      "Hấp thụ toàn bộ tia γ bảo vệ vỏ lò",
      "Làm giảm động năng của các neutron nhanh sinh ra sau phân hạch thành neutron chậm (neutron nhiệt) để dễ gây phân hạch ²³⁵U"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "²³⁵U phân hạch hiệu quả nhất với neutron chậm, nên cần chất làm chậm để giảm tốc độ neutron nhanh sinh ra từ phân hạch trước."
  },
  {
    "id": "phys12_w32_q6",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Mỗi phản ứng phân hạch một hạt nhân ²³⁵U tỏa ra trung bình năng lượng khoảng 200 MeV. Với 1 mol hạt nhân ²³⁵U (N_A = 6,02×10²³ hạt) phân hạch hoàn toàn, tổng năng lượng tỏa ra xấp xỉ:",
    "options": [
      "1,93×10¹³ J",
      "1,93×10¹⁰ J",
      "3,2×10⁻¹¹ J",
      "6,02×10²³ J"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "E_1hạt = 200×10⁶ × 1,6×10⁻¹⁹ = 3,2×10⁻¹¹ J. E_1mol = 6,02×10²³ × 3,2×10⁻¹¹ ≈ 1,926×10¹³ J."
  },
  {
    "id": "phys12_w32_q7",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Một nhà máy điện hạt nhân có công suất phát điện P = 1000 MW, hiệu suất H = 25%. Công suất nhiệt tỏa ra từ lò phản ứng hạt nhân là:",
    "options": [
      "4000 MW",
      "2000 MW",
      "250 MW",
      "1000 MW"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "P_nhiệt = P_điện / H = 1000 / 0,25 = 4000 MW."
  },
  {
    "id": "phys12_w32_q8",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Một phản ứng phân hạch hạt nhân ²³⁵U giải phóng 200 MeV. So với phản ứng đốt cháy 1 nguyên tử carbon (tỏa khoảng 4 eV), năng lượng tỏa ra từ phân hạch 1 hạt nhân ²³⁵U lớn gấp khoảng:",
    "options": [
      "50 triệu lần",
      "50 nghìn lần",
      "500 lần",
      "5 tỉ lần"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "200 MeV / 4 eV = 200×10⁶ / 4 = 50×10⁶ (50 triệu lần)."
  },
  {
    "id": "phys12_w32_q9",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Ưu điểm nổi bật của điện hạt nhân so với nhiệt điện than là:",
    "options": [
      "Chỉ phụ thuộc vào thời tiết nắng và gió",
      "Chi phí đầu tư ban đầu rất thấp và xây dựng trong vài tuần",
      "Hoàn toàn không tạo ra chất thải phóng xạ",
      "Không phát thải khí nhà kính CO₂ trực tiếp trong quá trình vận hành và công suất ổn định, mật độ năng lượng rất cao"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Điện hạt nhân có mật độ năng lượng cực lớn và phát thải CO₂ cực thấp, tuy nhiên đòi hỏi công nghệ an toàn nghiêm ngặt và xử lý chất thải phóng xạ."
  },
  {
    "id": "phys12_w32_q10",
    "week": 32,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng phân hạch hạt nhân và lò phản ứng hạt nhân",
    "question": "Trong một lò phản ứng hạt nhân hoạt động ở công suất nhiệt P = 320 MW, mỗi phân hạch ²³⁵U tỏa ra 200 MeV (3,2×10⁻¹¹ J). Số hạt nhân ²³⁵U bị phân hạch trong mỗi giây là:",
    "options": [
      "10¹⁹ hạt/s",
      "10²² hạt/s",
      "5×10¹⁸ hạt/s",
      "10¹⁶ hạt/s"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "N / t = P / E_1hạt = (320×10⁶) / (3,2×10⁻¹¹) = 10¹⁹ hạt/s."
  },
  {
    "id": "phys12_w33_q1",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Phản ứng nhiệt hạch (tổng hợp hạt nhân) là quá trình:",
    "options": [
      "Đốt cháy khí hydro trong khí quyển oxygen",
      "Kết hợp hai hạt nhân rất nhẹ (như deuterium ²₁H và tritium ³₁H) thành một hạt nhân nặng hơn (như ⁴₂He) ở nhiệt độ cực cao và tỏa năng lượng lớn",
      "Bắn neutron chậm vào hạt nhân nặng để tách làm đôi",
      "Phóng xạ tự nhiên của đồng vị nặng"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Phản ứng nhiệt hạch là sự tổng hợp các hạt nhân nhẹ thành hạt nhân nặng hơn bền vững hơn ở nhiệt độ hàng chục đến hàng trăm triệu Kelvin."
  },
  {
    "id": "phys12_w33_q2",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Tại sao phản ứng nhiệt hạch chỉ xảy ra ở nhiệt độ cực cao (hàng chục triệu độ C)?",
    "options": [
      "Để tách các neutron ra khỏi hạt nhân",
      "Để làm giảm tốc độ chuyển động nhiệt của plasma",
      "Để làm nóng chảy vỏ kim loại của lò phản ứng",
      "Để các hạt nhân mang điện dương có động năng rất lớn thắng được lực đẩy tĩnh điện Coulomb, tiến lại gần nhau đến phạm vi lực hạt nhân"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Các hạt nhân đều mang điện dương nên đẩy nhau rất mạnh; cần nhiệt độ cực cao để thắng lực đẩy Coulomb và chạm tới tầm tác dụng của lực hạt nhân (~10⁻¹⁵ m)."
  },
  {
    "id": "phys12_w33_q3",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Nguồn năng lượng khổng lồ mà Mặt Trời và các ngôi sao phát ra liên tục trong hàng tỉ năm bắt nguồn từ:",
    "options": [
      "Các phản ứng nhiệt hạch tổng hợp Hydrogen thành Helium trong lõi sao",
      "Năng lượng ma sát do tự quay quanh trục",
      "Sự cháy hóa học của khí methane trên bề mặt",
      "Phản ứng phân hạch Uranium-235"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Trong lõi Mặt Trời ở nhiệt độ ~15 triệu K xảy ra chu trình nhiệt hạch biến đổi các hạt nhân Hydrogen thành Helium."
  },
  {
    "id": "phys12_w33_q4",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "So sánh cùng một khối lượng nhiên liệu (ví dụ 1 kg), năng lượng tỏa ra từ phản ứng nhiệt hạch (D + T) so với phản ứng phân hạch (²³⁵U) là:",
    "options": [
      "Lớn hơn nhiều lần (gấp khoảng 4 đến 5 lần tính trên cùng khối lượng nhiên liệu)",
      "Nhỏ hơn khoảng 10 lần",
      "Bằng nhau hoàn toàn",
      "Nhỏ hơn năng lượng đốt 1 kg than đá"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Mặc dù một phản ứng D+T tỏa ~17,6 MeV (nhỏ hơn ~200 MeV của một hạt U-235), nhưng khối lượng mỗi cặp D+T chỉ là 5 u (nhỏ hơn 47 lần so với 235 u), nên tính theo 1 kg nhiên liệu thì nhiệt hạch tỏa năng lượng lớn gấp ~4 lần phân hạch."
  },
  {
    "id": "phys12_w33_q5",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Trong dự án lò phản ứng nhiệt hạch quốc tế ITER (kiểu Tokamak), người ta dùng công cụ nào để giam giữ khối plasma ở nhiệt độ trên 100 triệu °C mà không làm nóng chảy thành bình?",
    "options": [
      "Từ trường cực mạnh (bẫy từ trường bằng nam châm siêu dẫn)",
      "Nước lạnh phun trực tiếp vào tâm plasma",
      "Trọng lực nhân tạo",
      "Vỏ bình bằng thủy tinh thạch anh dày"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Plasma gồm các hạt mang điện chuyển động nên bị lực Lorentz của từ trường mạnh giữ lơ lửng theo đường sức từ kín trong buồng chân không hình xuyến, không chạm thành lò."
  },
  {
    "id": "phys12_w33_q6",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Ưu điểm vượt trội về môi trường và nhiên liệu của năng lượng nhiệt hạch trong tương lai là:",
    "options": [
      "Sử dụng trực tiếp than đá làm nhiên liệu chính",
      "Nguồn nhiên liệu Deuterium dồi dào trong nước biển và sản phẩm chính là khí Helium trơ, hầu như không tạo chất thải phóng xạ sống lâu dài",
      "Không cần bất kỳ hệ thống làm lạnh hay từ trường nào",
      "Có thể thực hiện dễ dàng ở nhiệt độ phòng trong bình nhựa"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Deuterium chiếm tỉ lệ tự nhiên trong nước biển rất dồi dào, sản phẩm ⁴He không độc hại và an toàn hơn hẳn so với phân hạch truyền thống."
  },
  {
    "id": "phys12_w33_q7",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Cho phản ứng nhiệt hạch: ²₁H + ³₁H → ⁴₂He + ¹₀n + 17,6 MeV. Để thu được năng lượng 17,6×10⁶ MeV thì số hạt nhân ⁴₂He được tạo thành là:",
    "options": [
      "2×10⁶ hạt",
      "10⁶ hạt",
      "5×10⁵ hạt",
      "17,6×10⁶ hạt"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Mỗi phản ứng tạo 1 hạt ⁴He và tỏa 17,6 MeV → Số phản ứng (cũng là số hạt ⁴He) = 17,6×10⁶ / 17,6 = 10⁶ hạt."
  },
  {
    "id": "phys12_w33_q8",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Cho phản ứng nhiệt hạch: ²₁H + ²₁H → ³₂He + X. Hạt X là:",
    "options": [
      "Hạt α (⁴₂He)",
      "Proton (¹₁p)",
      "Electron (⁰₋₁e)",
      "Neutron (¹₀n)"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "A_X = 2 + 2 - 3 = 1; Z_X = 1 + 1 - 2 = 0 → X là neutron ¹₀n."
  },
  {
    "id": "phys12_w33_q9",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "application",
    "difficulty": "medium",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Một ngôi sao đang ở giai đoạn đốt cháy Hydrogen. Mỗi giây trong lõi sao tạo ra 10³⁸ hạt nhân ⁴₂He, mỗi hạt nhân ⁴₂He tạo thành tỏa ra năng lượng trung bình 26,7 MeV (≈ 4,27×10⁻¹² J). Công suất phát xạ năng lượng của ngôi sao xấp xỉ:",
    "options": [
      "4,27×10²⁶ W",
      "1,0×10³⁸ W",
      "2,67×10²⁶ W",
      "4,27×10²⁰ W"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "P = N/t · E = 10³⁸ × 4,27×10⁻¹² = 4,27×10²⁶ W (xấp xỉ công suất bức xạ của Mặt Trời)."
  },
  {
    "id": "phys12_w33_q10",
    "week": 33,
    "stage": 4,
    "semester": 2,
    "category": "theory",
    "difficulty": "easy",
    "topic": "Phản ứng nhiệt hạch và năng lượng tái tạo hạt nhân",
    "question": "Phát biểu nào sau đây ĐÚNG khi so sánh hai phản ứng tỏa năng lượng hạt nhân: phân hạch và nhiệt hạch?",
    "options": [
      "Cả hai phản ứng đều thu năng lượng từ môi trường",
      "Phân hạch dùng các hạt nhân nhẹ, nhiệt hạch dùng các hạt nhân nặng",
      "Nhiệt hạch dễ kiểm soát ở nhiệt độ phòng hơn phân hạch",
      "Cả hai đều có tổng năng lượng liên kết của các hạt nhân sản phẩm lớn hơn tổng năng lượng liên kết của các hạt nhân ban đầu"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Cả phân hạch (tách hạt nặng thành trung bình) và nhiệt hạch (ghép hạt nhẹ thành nặng hơn) đều tiến về vùng hạt nhân trung bình có năng lượng liên kết riêng cao hơn nên đều tỏa năng lượng."
  },
  {
    "id": "phys12_w34_q1",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Trong thang nhiệt độ Kelvin (nhiệt độ tuyệt đối T), mối liên hệ giữa nhiệt độ T (K) và nhiệt độ t (°C) trong thang Celsius là:",
    "options": [
      "T(K) = 1,8 t(°C) + 32",
      "T(K) = t(°C) - 273",
      "T(K) = t(°C) + 273",
      "T(K) = 273 - t(°C)"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Quy đổi chuẩn phổ thông: T(K) = t(°C) + 273 (chính xác hơn là 273,15)."
  },
  {
    "id": "phys12_w34_q2",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Theo định luật I của nhiệt động lực học: ΔU = A + Q. Khi một lượng khí nhận nhiệt lượng Q = 500 J và thực hiện công ra bên ngoài 200 J (tức A = -200 J), độ biến thiên nội năng ΔU của khí là:",
    "options": [
      "Giảm 700 J",
      "Tăng 300 J",
      "Giảm 300 J",
      "Tăng 700 J"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "ΔU = A + Q = -200 + 500 = +300 J → Nội năng của khí tăng 300 J."
  },
  {
    "id": "phys12_w34_q3",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Nhiệt lượng cần thiết để làm nóng chảy hoàn toàn 2 kg nước đá ở 0°C (biết nhiệt nóng chảy riêng của nước đá là λ = 3,34×10⁵ J/kg) là:",
    "options": [
      "6,68×10⁵ J",
      "1,67×10⁵ J",
      "6,68×10⁴ J",
      "3,34×10⁵ J"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Q = λ · m = 3,34×10⁵ × 2 = 6,68×10⁵ J."
  },
  {
    "id": "phys12_w34_q4",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Theo thuyết động học phân tử chất khí, động năng tịnh tiến trung bình của phân tử khí lí tưởng phụ thuộc trực tiếp vào đại lượng nào?",
    "options": [
      "Hình dạng của bình chứa",
      "Thể tích bình chứa khí",
      "Khối lượng riêng của thành bình",
      "Nhiệt độ tuyệt đối T của khối khí"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Động năng tịnh tiến trung bình E_đ = (3/2) kT chỉ phụ thuộc vào nhiệt độ tuyệt đối T."
  },
  {
    "id": "phys12_w34_q5",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Nén đẳng nhiệt một lượng khí lí tưởng từ thể tích 10 lít ở áp suất 1 atm xuống còn thể tích 4 lít. Áp suất mới của khối khí là:",
    "options": [
      "2,5 atm",
      "1,5 atm",
      "4,0 atm",
      "0,4 atm"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Định luật Boyle: p₁V₁ = p₂V₂ → p₂ = (1 × 10) / 4 = 2,5 atm."
  },
  {
    "id": "phys12_w34_q6",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Một bình kín có thể tích không đổi chứa khí lí tưởng ở nhiệt độ 27°C và áp suất 2 atm. Đun nóng bình đến nhiệt độ 177°C thì áp suất khí trong bình là:",
    "options": [
      "1,33 atm",
      "3 atm",
      "13,1 atm",
      "4 atm"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "T₁ = 27 + 273 = 300 K; T₂ = 177 + 273 = 450 K. Định luật Charles: p₂ = p₁ · (T₂/T₁) = 2 × (450/300) = 3 atm."
  },
  {
    "id": "phys12_w34_q7",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Đồ thị biểu diễn quá trình đẳng nhiệt của một lượng khí lí tưởng trong hệ tọa độ (p, V) có dạng là:",
    "options": [
      "Đường parabol",
      "Đường thẳng song song trục Op",
      "Đường hypebol",
      "Đường thẳng đi qua gốc tọa độ"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Vì p·V = const nên đường đẳng nhiệt trong hệ tọa độ (p, V) là một nhánh của đường hypebol."
  },
  {
    "id": "phys12_w34_q8",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Đun nóng đẳng áp một khối khí từ 27°C lên 87°C, thể tích ban đầu là 5 lít. Thể tích của khối khí ở 87°C là:",
    "options": [
      "6 lít",
      "4,17 lít",
      "16,1 lít",
      "7,5 lít"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "T₁ = 300 K; T₂ = 87 + 273 = 360 K. Định luật Gay-Lussac: V₂ = V₁ · (T₂/T₁) = 5 × (360/300) = 6 lít."
  },
  {
    "id": "phys12_w34_q9",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Tính áp suất của 2 mol khí lí tưởng đựng trong bình kín dung tích 8,31 lít ở nhiệt độ 27°C (lấy R = 8,31 J/(mol·K)):",
    "options": [
      "3×10⁵ Pa",
      "6×10⁵ Pa",
      "6×10² Pa",
      "1,2×10⁶ Pa"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "V = 8,31×10⁻³ m³; T = 300 K. p = nRT / V = (2 × 8,31 × 300) / (8,31×10⁻³) = 6×10⁵ Pa."
  },
  {
    "id": "phys12_w34_q10",
    "week": 34,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Nhiệt lực học và Khí lí tưởng",
    "question": "Nhiệt dung riêng của nước là c = 4200 J/(kg·K). Nhiệt lượng cần cung cấp để đun 1,5 kg nước từ 20°C lên 100°C là:",
    "options": [
      "336 kJ",
      "126 kJ",
      "630 kJ",
      "504 kJ"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Q = m c Δt = 1,5 × 4200 × (100 - 20) = 504 000 J = 504 kJ."
  },
  {
    "id": "phys12_w35_q1",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Một đoạn dây dẫn dài 0,4 m mang dòng điện 3 A đặt vuông góc với đường sức của từ trường đều B = 0,5 T. Lực từ tác dụng lên đoạn dây có độ lớn bằng:",
    "options": [
      "0,15 N",
      "0,6 N",
      "0,3 N",
      "1,2 N"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "F = BIl sin90° = 0,5 × 3 × 0,4 × 1 = 0,6 N."
  },
  {
    "id": "phys12_w35_q2",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Đơn vị của từ thông Φ trong hệ đo lường quốc tế SI là:",
    "options": [
      "Weber (Wb)",
      "Tesla (T)",
      "Henry (H)",
      "Volt (V)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Từ thông có đơn vị là Weber (1 Wb = 1 T·m²)."
  },
  {
    "id": "phys12_w35_q3",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Trong khoảng thời gian 0,1 s, từ thông qua một khung dây kín giảm đều từ 0,5 Wb về 0,1 Wb. Độ lớn suất điện động cảm ứng xuất hiện trong khung là:",
    "options": [
      "0,04 V",
      "40 V",
      "0,4 V",
      "4 V"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "|e_c| = |ΔΦ / Δt| = |0,1 - 0,5| / 0,1 = 4 V."
  },
  {
    "id": "phys12_w35_q4",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Một cuộn cảm có độ tự cảm L = 0,5 H mang dòng điện có cường độ 2 A. Năng lượng từ trường trong cuộn cảm là:",
    "options": [
      "1,0 J",
      "0,5 J",
      "2,0 J",
      "4,0 J"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "W = (1/2) L I² = 0,5 × 0,5 × 2² = 1,0 J."
  },
  {
    "id": "phys12_w35_q5",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Hạt nhân nguyên tử ²³⁸₉₂U chứa số hạt neutron là:",
    "options": [
      "238",
      "146",
      "330",
      "92"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Số neutron N = A - Z = 238 - 92 = 146."
  },
  {
    "id": "phys12_w35_q6",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Trong các tia phóng xạ α, β⁻, β⁺, γ, tia có khả năng đâm xuyên mạnh nhất (có thể xuyên qua lớp chì dày vài cm) là:",
    "options": [
      "Tia β⁻",
      "Tia β⁺",
      "Tia γ",
      "Tia α"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Tia γ là bức xạ điện từ bước sóng cực ngắn, năng lượng cao nên có khả năng đâm xuyên mạnh nhất."
  },
  {
    "id": "phys12_w35_q7",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Chất phóng xạ Poloni ²¹⁰₈₄Po có chu kỳ bán rã T = 138 ngày. Ban đầu có 20 gam ²¹⁰Po nguyên chất. Sau 276 ngày, khối lượng ²¹⁰Po còn lại là:",
    "options": [
      "10 gam",
      "15 gam",
      "2,5 gam",
      "5 gam"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "t / T = 276 / 138 = 2 → m = 20 × (1/2)² = 5 gam."
  },
  {
    "id": "phys12_w35_q8",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Hoàn thành phương trình phóng xạ: ²¹⁰₈₄Po → ⁴₂He + X. Hạt nhân X là:",
    "options": [
      "²⁰⁶₈₂Pb",
      "²⁰⁶₈₄Pb",
      "²¹⁰₈₂Pb",
      "²⁰⁸₈₂Pb"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "A_X = 210 - 4 = 206; Z_X = 84 - 2 = 82 → X là đồng vị bền chì ²⁰⁶₈₂Pb."
  },
  {
    "id": "phys12_w35_q9",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Một hạt nhân có độ hụt khối Δm = 0,05 u (1 u = 931,5 MeV/c²). Năng lượng liên kết của hạt nhân đó bằng:",
    "options": [
      "23,29 MeV",
      "18,63 MeV",
      "46,575 MeV",
      "93,15 MeV"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "E_lk = Δm · c² = 0,05 × 931,5 = 46,575 MeV."
  },
  {
    "id": "phys12_w35_q10",
    "week": 35,
    "stage": 4,
    "semester": 2,
    "category": "exam",
    "difficulty": "easy",
    "topic": "Luyện đề Tốt nghiệp THPT 2026: Từ trường và Vật lí hạt nhân",
    "question": "Sóng điện từ có đặc điểm nào sau đây?",
    "options": [
      "Chỉ truyền được trong chất rắn đàn hồi",
      "Là sóng ngang, truyền được cả trong chân không với tốc độ c = 3×10⁸ m/s",
      "Là sóng dọc, không truyền được trong chân không",
      "Véctơ cường độ điện trường E và cảm ứng từ B luôn cùng phương với nhau"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức và định luật Vật lí 12 GDPT 2018.",
    "explanation": "Sóng điện từ là sóng ngang (E ⊥ B ⊥ phương truyền sóng), truyền được trong chân không với tốc độ ánh sáng c = 3×10⁸ m/s."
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
