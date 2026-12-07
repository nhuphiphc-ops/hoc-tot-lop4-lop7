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
    "explanation": "Bước 1: Nhớ mối liên hệ giữa hai thang nhiệt độ: T(K) = t(°C) + 273. Kelvin là thang nhiệt độ tuyệt đối nên số đo luôn lớn hơn số đo Celsius đúng 273 đơn vị (khoảng chia của hai thang bằng nhau).\nBước 2: Thay số: T = 27 + 273 = 300 K.\nBước 3: Loại trừ các kết quả nhiễu. Kết quả 246 K xuất hiện khi lấy 273 − 27 (trừ thay vì cộng). Kết quả 27 K là quên đổi thang, giữ nguyên số Celsius. Kết quả 573 K là cộng 273 hai lần (300 + 273), tức đổi thang hai lần.\nKiểm tra: nhiệt độ phòng khoảng 300 K là con số quen thuộc (27 °C ≈ 300 K), hợp lí.\nMẹo: Kelvin luôn lớn hơn Celsius và không bao giờ âm; 0 °C = 273 K, nên cứ cộng 273."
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
    "explanation": "Bước 1: Từ hệ thức T = t + 273 suy ra t = T − 273. Độ không tuyệt đối là nhiệt độ thấp nhất có thể có, ứng với T = 0 K; khi đó (theo mô hình cổ điển) chuyển động nhiệt của các phân tử dừng lại.\nBước 2: Thay số: t = 0 − 273 = −273 °C (đề yêu cầu làm tròn, giá trị chính xác là −273,15 °C).\nBước 3: Loại trừ các ý nhiễu. Kết quả 0 °C là nhiệt độ đóng băng của nước, ứng với 273 K chứ không phải 0 K. Kết quả 273 °C là nhầm dấu khi chuyển vế. Kết quả −100 °C không dựa trên công thức nào, chỉ là con số bịa.\nKiểm tra: đổi ngược lại T = −273 + 273 = 0 K, khớp.\nMẹo: không có nhiệt độ nào thấp hơn −273 °C; mọi nhiệt độ Kelvin đều không âm."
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
    "explanation": "Bước 1: Từ Q = mcΔt suy ra Δt = Q/(mc). Bốn vật cùng m = 1 kg và cùng Q = 1000 J nên Δt chỉ phụ thuộc vào c và tỉ lệ nghịch với c.\nBước 2: Tính từng vật: chì Δt = 1000/(1×130) ≈ 7,7 K; đồng Δt = 1000/380 ≈ 2,6 K; nhôm Δt = 1000/880 ≈ 1,14 K; nước Δt = 1000/4200 ≈ 0,24 K.\nBước 3: Độ tăng nhiệt độ lớn nhất là của chì, vì chì có nhiệt dung riêng nhỏ nhất (130 J/kg·K). Không cần tính hết: chỉ cần chọn chất có c nhỏ nhất.\nKiểm tra: nhân ngược Q = 1×130×7,7 ≈ 1000 J, khớp.\nLỗi thường gặp: nghĩ chất có c lớn (nước) thì nóng nhanh nhất; thực ra c lớn nghĩa là cần nhiều nhiệt hơn để tăng 1 K nên vật nóng lên chậm nhất (chỉ tăng 0,24 K).\nMẹo: c nhỏ thì dễ nóng, dễ nguội; nước có c lớn nên được dùng để làm mát."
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
    "explanation": "Bước 1: Nhiệt lượng cần để đun nóng một vật không đổi thể: Q = mcΔt, với Δt = t₂ − t₁ (hiệu hai nhiệt độ cuối và đầu).\nBước 2: Δt = 70 − 20 = 50 °C (độ biến thiên 1 °C bằng 1 K nên không cần đổi sang Kelvin). Thay số: Q = 2 × 4200 × 50 = 420 000 J.\nBước 3: Đổi đơn vị: 420 000 J = 420 kJ.\nKiểm tra: ước lượng nhanh, đun 1 kg nước tăng 1 °C cần 4200 J; 2 kg tăng 50 °C cần gấp 100 lần là 420 000 J, khớp.\nLỗi thường gặp: kết quả 756 kJ xảy ra khi lấy Δt = 70 + 20 = 90 (cộng thay vì trừ). Kết quả 210 kJ là quên nhân khối lượng 2 kg. Kết quả 42 kJ là sai một bậc 10 khi đổi đơn vị.\nMẹo: Δt luôn là hiệu hai nhiệt độ, và nhớ đổi khối lượng về kg trước khi thay số."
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
    "explanation": "Bước 1: Công suất bếp không đổi và nhiệt thu hết, nên trong thời gian t nhiệt lượng nhận được Q = P·t = m·c·Δt. Suy ra Δt/t = P/(m·c), mà Δt/t chính là độ dốc của đồ thị nhiệt độ theo thời gian.\nBước 2: Hai chất lỏng có cùng khối lượng m và cùng công suất P nên độ dốc tỉ lệ nghịch với c. Đồ thị của A dốc hơn của B nghĩa là A nóng lên nhanh hơn, do đó c của A nhỏ hơn c của B.\nBước 3: Loại trừ: kết luận \"c của A lớn hơn\" là đảo ngược quan hệ. Kết luận \"bằng nhau\" mâu thuẫn với độ dốc khác nhau. Kết luận \"không so sánh được vì chưa biết nhiệt độ ban đầu\" sai vì độ dốc không phụ thuộc nhiệt độ ban đầu, chỉ phụ thuộc P, m, c.\nKiểm tra: dầu ăn có c ≈ 2000 nhỏ hơn nước (4200) nên khi đun cùng điều kiện dầu nóng nhanh hơn nước, đúng với kết luận.\nMẹo: đồ thị càng dốc thì c càng nhỏ (với cùng m và P)."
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
    "explanation": "Bước 1: Với cùng khối lượng và cùng nhiệt lượng thu vào hoặc toả ra, độ biến thiên nhiệt độ Δt = Q/(mc) tỉ lệ nghịch với nhiệt dung riêng c. Nước có c ≈ 4200 J/(kg·K), gấp khoảng 5 lần đất, cát, đá (≈ 800).\nBước 2: Vận dụng: ban ngày nước biển nhận nhiều nhiệt nhưng chỉ ấm lên ít; ban đêm toả nhiệt nhưng chỉ nguội đi ít. Nhờ vậy không khí vùng ven biển mát vào ban ngày và ấm vào ban đêm, biên độ nhiệt ngày – đêm nhỏ. Sa mạc là cát khô, c nhỏ nên nóng rất nhanh ban ngày và nguội rất nhanh ban đêm.\nBước 3: Loại trừ: ý \"nước có c nhỏ nên nóng nhanh\" sai vì c của nước lớn. Ý \"cát có c lớn hơn nước\" đảo ngược số liệu. Ý \"nước không nhận nhiệt từ Mặt Trời\" sai vì nước vẫn nhận nhiệt, chỉ là tăng nhiệt độ chậm.\nKiểm tra: số liệu 4200/800 ≈ 5,25 lần cho thấy nước đổi nhiệt độ chậm hơn cát khoảng 5 lần.\nMẹo: c lớn thì nhiệt độ \"ì\", ổn định, nên nước điều hoà khí hậu."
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
    "explanation": "Bước 1: Toàn bộ động năng chuyển thành nhiệt làm nóng viên đạn: ½mv² = mcΔt. Khối lượng m xuất hiện ở hai vế nên triệt tiêu, suy ra Δt = v²/(2c).\nBước 2: Thay số: v² = 200² = 40 000; 2c = 2 × 130 = 260. Vậy Δt = 40 000/260 ≈ 153,8 K ≈ 154 K.\nBước 3: Kết quả này không phụ thuộc khối lượng viên đạn, khớp với giá trị 154 K.\nKiểm tra: động năng 1 kg đạn là ½×1×40 000 = 20 000 J; 1 kg chì cần 130 J để tăng 1 K nên tăng 20 000/130 ≈ 154 K, trùng kết quả.\nLỗi thường gặp: kết quả 308 K do quên hệ số ½ (40 000/130). Kết quả 77 K do dùng hệ số ½ hai lần (40 000/(4×130)). Kết quả 4,8 K do dùng nhầm c của nước 4200 (20 000/4200).\nMẹo: nhớ công thức nhanh Δt = v²/(2c); nhớ c của chì nhỏ nên nóng rất nhanh."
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
    "explanation": "Bước 1: Phương trình cân bằng nhiệt: nhiệt toả của kim loại = nhiệt thu của nước (bỏ qua hao phí, bỏ qua nhiệt dung bình).\nBước 2: Nhiệt thu của nước: Q_thu = 0,4 × 4200 × (25 − 20) = 8400 J. Nhiệt toả của kim loại: Q_toả = 0,2 × c × (100 − 25) = 15c (J).\nBước 3: Cho Q_toả = Q_thu: 15c = 8400 nên c = 8400/15 = 560 J/(kg·K).\nKiểm tra: thay ngược 0,2 × 560 × 75 = 8400 J, đúng bằng nhiệt nước thu. Giá trị 560 cùng bậc với nhiệt dung riêng của kim loại như sắt (khoảng 460), hợp lí.\nLỗi thường gặp: kết quả 525 do lấy Δt của kim loại là 100 − 20 = 80 (dùng nhầm nhiệt độ đầu của nước). Kết quả 140 do đổi chỗ hai khối lượng (0,4 và 0,2). Kết quả 112 do quên nhân khối lượng 0,2 kg (8400/75).\nMẹo: Δt của vật toả là (t đầu − t cân bằng), của vật thu là (t cân bằng − t đầu), luôn dương."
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
    "explanation": "Bước 1: Nhiệt lượng có ích để đun nước: Q_ích = mcΔt, với Δt = 60 − 20 = 40 °C. Công suất có ích = H × P (hiệu suất nhân công suất điện).\nBước 2: Q_ích = 50 × 4200 × 40 = 8 400 000 J = 8,4×10⁶ J. Công suất có ích = 0,8 × 2000 = 1600 W.\nBước 3: Thời gian t = Q_ích/P_ích = 8,4×10⁶/1600 = 5250 s ≈ 87,5 phút.\nKiểm tra: điện năng tiêu thụ A = P·t = 2000 × 5250 = 1,05×10⁷ J; nhân hiệu suất 0,8 cho 8,4×10⁶ J, đúng bằng nhiệt lượng có ích.\nLỗi thường gặp: kết quả 4200 s là bỏ qua hiệu suất (8,4×10⁶/2000). Kết quả 3360 s là chia cho P/H = 2500 W (nhân ngược hiệu suất). Kết quả 8400 s là đọc nhầm 2 kW thành 1000 W.\nMẹo: có hao phí thì thời gian đun luôn dài hơn trường hợp lí tưởng; kết quả phải lớn hơn 4200 s."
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
    "explanation": "Bước 1: Nước nóng toả nhiệt, 90% lượng nhiệt này được nước lạnh thu vào, 10% hao phí. Nhiệt độ cuối 40 °C.\nBước 2: Q_toả = 2 × 4200 × (80 − 40) = 336 000 J. Nhiệt nước lạnh thu: Q_thu = 0,9 × 336 000 = 302 400 J, và Q_thu = m × 4200 × (40 − 20) = 84 000·m.\nBước 3: Suy ra m = 302 400/84 000 = 3,6 kg.\nKiểm tra: không hao phí thì m = 336 000/84 000 = 4,0 kg; có hao phí 10% nên cần ít nước lạnh hơn, 4,0 × 0,9 = 3,6 kg, khớp.\nLỗi thường gặp: kết quả 4,4 kg do nhân thêm 1,1 thay vì 0,9. Kết quả 3,24 kg do áp dụng hệ số 0,9 hai lần (4,0 × 0,9 × 0,9). Kết quả 4,0 kg là quên hao phí.\nMẹo: hệ số 0,9 chỉ nhân vào nhiệt của vật toả để ra nhiệt của vật thu, không nhân lại."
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
    "explanation": "Bước 1: Công thức nhiệt nóng chảy: Q = λm, trong đó Q là nhiệt lượng cần để làm nóng chảy hoàn toàn khối lượng m của chất rắn ở nhiệt độ nóng chảy.\nBước 2: Suy ra λ = Q/m. Trong hệ SI, Q đo bằng J và m đo bằng kg nên đơn vị của λ là J/kg.\nBước 3: Loại trừ các ý nhiễu: J/(kg·K) là đơn vị của nhiệt dung riêng c (vì Q = mcΔt có thêm Δt). J là đơn vị của nhiệt lượng Q, không phải của đại lượng riêng. kg/J là nghịch đảo của đơn vị đúng.\nVí dụ: λ của nước đá là 3,34×10⁵ J/kg, nghĩa là 1 kg nước đá ở 0 °C cần 3,34×10⁵ J để tan hết.\nMẹo: thấy chữ \"riêng\" thì đơn vị luôn có \"/kg\"; nhiệt nóng chảy riêng không có Δt nên không có \"/K\"."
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
    "explanation": "Bước 1: Tinh thể có nhiệt độ nóng chảy xác định. Trong suốt quá trình chuyển từ thể rắn sang thể lỏng, nhiệt lượng cung cấp không làm tăng động năng phân tử mà dùng để phá vỡ cấu trúc mạng tinh thể (tăng thế năng tương tác).\nBước 2: Động năng trung bình của phân tử giữ nguyên nên nhiệt độ của vật không thay đổi (0 °C đối với nước đá ở áp suất 1 atm) cho tới khi tan hết. Trên đồ thị nhiệt độ – thời gian đây là đoạn nằm ngang.\nBước 3: Loại trừ: nhiệt độ \"tăng đều\" chỉ đúng khi vật ở một thể thuần nhất (rắn hoặc lỏng). \"Giảm dần\" và \"tăng rồi giảm\" không phù hợp với việc vẫn nhận nhiệt ở áp suất không đổi.\nLưu ý: chất vô định hình như thủy tinh, nhựa không có nhiệt độ nóng chảy xác định, chúng mềm dần và nhiệt độ vẫn tăng.\nMẹo: nóng chảy hoặc sôi thì đồ thị nằm ngang, nhiệt độ không đổi."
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
    "explanation": "Bước 1: Nước đá đã ở sẵn 0 °C (nhiệt độ nóng chảy) nên chỉ có một giai đoạn là nóng chảy, không có giai đoạn sưởi ấm. Dùng công thức Q = λm.\nBước 2: Đổi đơn vị: m = 2 kg (đã là kg). Thay số: Q = 3,34×10⁵ × 2 = 6,68×10⁵ J.\nBước 3: Kết quả 6,68×10⁵ J khớp với giá trị cần tìm.\nKiểm tra: 1 kg đá cần 3,34×10⁵ J thì 2 kg cần gấp đôi, tức 6,68×10⁵ J; so với đun 2 kg nước từ 0 đến 80 °C (2 × 4200 × 80 = 6,72×10⁵ J) thì cùng bậc độ lớn, hợp lí.\nLỗi thường gặp: kết quả 1,67×10⁵ J là chia thay vì nhân. Kết quả 3,34×10⁵ J là quên nhân khối lượng 2 kg. Kết quả 6,68×10⁸ J do đổi nhầm khối lượng thành 2000 kg.\nMẹo: λ tính theo kg nên luôn đổi khối lượng về kg trước khi thay số."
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
    "explanation": "Bước 1: Xác định các giai đoạn khi nung nước đá từ −10 °C lên hơi nước trên 100 °C ở 1 atm: (1) đá nóng từ −10 đến 0 °C; (2) nóng chảy ở 0 °C; (3) nước nóng từ 0 đến 100 °C; (4) sôi, hoá hơi ở 100 °C; (5) hơi nước nóng lên trên 100 °C.\nBước 2: Đoạn nằm ngang trên đồ thị nhiệt độ – thời gian ứng với lúc nhiệt độ không đổi dù vẫn nhận nhiệt, tức là lúc đổi thể: giai đoạn (2) và (4). Vậy có đúng 2 đoạn nằm ngang: nóng chảy ở 0 °C và hoá hơi ở 100 °C.\nBước 3: Loại trừ: \"1 đoạn\" bỏ sót sự sôi. \"3 đoạn gồm cả ngưng tụ\" sai vì ngưng tụ toả nhiệt, không xảy ra khi đang nung. \"Đông đặc ở −10 °C\" sai vì đông đặc cũng là quá trình toả nhiệt và xảy ra ở 0 °C.\nKiểm tra: đoạn sôi dài hơn đoạn nóng chảy vì L = 2,26×10⁶ J/kg lớn hơn λ = 3,34×10⁵ J/kg (khoảng 6,8 lần).\nMẹo: số đoạn nằm ngang = số lần đổi thể trong chiều nung."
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
    "explanation": "Bước 1: Chia thành 3 giai đoạn: đá nóng từ −10 °C lên 0 °C; đá tan hoàn toàn ở 0 °C; nước nóng từ 0 °C lên 20 °C. Tổng nhiệt lượng bằng tổng ba phần.\nBước 2: Q₁ = m·c_đá·Δt = 0,1 × 2100 × 10 = 2100 J. Q₂ = λm = 3,34×10⁵ × 0,1 = 33 400 J. Q₃ = m·c_nước·Δt = 0,1 × 4200 × 20 = 8400 J.\nBước 3: Q = 2100 + 33 400 + 8400 = 43 900 J ≈ 4,39×10⁴ J.\nKiểm tra: nhiệt nóng chảy chiếm phần lớn (33 400/43 900 ≈ 76%), nên tổng gần 4×10⁴ J là hợp lí.\nLỗi thường gặp: kết quả 4,18×10⁴ J bỏ giai đoạn sưởi ấm đá (thiếu 2100 J). Kết quả 3,55×10⁴ J bỏ giai đoạn sưởi nước (thiếu 8400 J). Kết quả 1,05×10⁴ J chỉ cộng Q₁ và Q₃, quên nhiệt nóng chảy.\nMẹo: ghi sẵn 3 dòng Q₁, Q₂, Q₃ rồi cộng, đừng bỏ giai đoạn nào."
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
    "explanation": "Bước 1: Hơi nước ở 100 °C ngưng tụ thành nước ở 100 °C (toả nhiệt hoá hơi), sau đó nước nguội từ 100 °C xuống 37 °C. Tổng nhiệt toả ra là tổng hai giai đoạn.\nBước 2: Đổi m = 10 g = 0,01 kg. Ngưng tụ: Q₁ = Lm = 2,26×10⁶ × 0,01 = 22 600 J. Nguội: Q₂ = mcΔt = 0,01 × 4200 × (100 − 37) = 2646 J.\nBước 3: Q = 22 600 + 2646 = 25 246 J ≈ 2,52×10⁴ J.\nKiểm tra: 10 g nước sôi hạ xuống 37 °C chỉ toả 2646 J, nhỏ hơn hơi nước khoảng 9,5 lần; vì vậy bỏng hơi nặng hơn bỏng nước sôi.\nLỗi thường gặp: kết quả 2,65×10³ J chỉ tính giai đoạn nguội. Kết quả 2,26×10⁴ J quên giai đoạn nguội. Kết quả 2,52×10⁷ J do không đổi 10 g sang 0,01 kg.\nMẹo: hơi nước toả nhiệt hoá hơi rất lớn khi ngưng tụ, đó là phần chiếm đa số nhiệt lượng."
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
    "explanation": "Bước 1: Trước hết xác định đá có tan hết không. Nước 300 g hạ xuống 0 °C toả tối đa 0,3 × 4200 × 30 = 37 800 J. Nhiệt cần làm tan hết 100 g đá: 0,1 × 3,34×10⁵ = 33 400 J. Vì 37 800 J > 33 400 J nên đá tan hết và nhiệt độ cân bằng t > 0 °C.\nBước 2: Lập phương trình cân bằng nhiệt: nhiệt đá thu (tan rồi nóng lên t) = nhiệt nước toả: 33 400 + 0,1 × 4200 × t = 0,3 × 4200 × (30 − t), tức 33 400 + 420t = 37 800 − 1260t.\nBước 3: 1680t = 4400 nên t = 4400/1680 ≈ 2,6 °C.\nKiểm tra: lượng nhiệt dư sau khi tan đá chỉ 4400 J, dùng để làm nóng 0,4 kg nước nên t ≈ 4400/(0,4×4200) ≈ 2,6 °C, khớp.\nLỗi thường gặp: kết quả 22,5 °C là bỏ qua nhiệt nóng chảy. Kết quả 15 °C là lấy trung bình cộng. Kết quả 0 °C sai vì nhiệt nước toả đủ để tan hết đá.\nMẹo: luôn kiểm tra đá có tan hết không trước khi viết phương trình cân bằng."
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
    "explanation": "Bước 1: Công suất nung P không đổi nên thời gian tỉ lệ với nhiệt lượng cần cung cấp. Giai đoạn nóng chảy: t₁ = λm/P. Giai đoạn nước nóng từ 0 đến 100 °C: t₂ = mc·100/P.\nBước 2: Lập tỉ số, khối lượng m và công suất P triệt tiêu: t₂/t₁ = c·100/λ = 4200 × 100/(3,34×10⁵) = 4,2×10⁵/3,34×10⁵ ≈ 1,26.\nBước 3: t₂ ≈ 1,26 × 8 phút ≈ 10,1 phút, tức khoảng 10 phút.\nKiểm tra: nhiệt để nóng 1 kg nước từ 0 lên 100 °C là 4,2×10⁵ J, lớn hơn nhiệt nóng chảy 3,34×10⁵ J nên thời gian phải dài hơn 8 phút, kết quả 10 phút hợp lí.\nLỗi thường gặp: kết quả 6,4 phút là lấy ngược tỉ số (0,795 × 8). Kết quả 1,5 phút do dùng nhầm L = 2,26×10⁶ thay cho λ. Kết quả 8 phút là nghĩ hai giai đoạn có thời gian bằng nhau.\nMẹo: gặp bài so sánh thời gian với P không đổi thì lập tỉ số nhiệt lượng, các đại lượng chung sẽ triệt tiêu."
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
    "explanation": "Bước 1: Nước đã sôi ở 100 °C nên nhiệt độ không đổi, toàn bộ nhiệt có ích dùng để hoá hơi: Q_ích = Lm. Nhiệt có ích = hiệu suất × điện năng = H·P·t.\nBước 2: Đổi t = 5 phút = 300 s. Q_ích = 0,8 × 1500 × 300 = 360 000 J. Suy ra m = Q_ích/L = 360 000/(2,26×10⁶) ≈ 0,159 kg.\nBước 3: Khối lượng nước hoá hơi khoảng 0,159 kg (159 g).\nKiểm tra: thay ngược Lm = 2,26×10⁶ × 0,159 ≈ 3,6×10⁵ J, đúng bằng nhiệt có ích.\nLỗi thường gặp: kết quả 0,199 kg do bỏ qua hiệu suất (450 000 J). Kết quả 0,249 kg do chia công suất cho hiệu suất (P/H = 1875 W). Kết quả 0,00265 kg do quên đổi phút sang giây (dùng t = 5 s).\nMẹo: có hiệu suất thì nhân với năng lượng tiêu thụ (không chia); thời gian luôn đổi ra giây khi dùng công suất W."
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
    "explanation": "Bước 1: Phương trình cân bằng nhiệt: nhiệt hơi nước toả ra = nhiệt nước đá thu vào. Hơi toả nhiệt qua hai giai đoạn: ngưng tụ ở 100 °C rồi nước ngưng nguội từ 100 °C xuống 20 °C. Đá thu nhiệt qua hai giai đoạn: tan ở 0 °C rồi nước nóng từ 0 lên 20 °C.\nBước 2: Nhiệt thu của đá: 0,4 × 3,34×10⁵ + 0,4 × 4200 × 20 = 133 600 + 33 600 = 167 200 J. Nhiệt toả của hơi: m(L + cΔt) = m(2,26×10⁶ + 4200 × 80) = m × 2,596×10⁶ J.\nBước 3: m = 167 200/(2,596×10⁶) ≈ 0,0644 kg.\nKiểm tra: khối lượng hơi khoảng 64 g, nhỏ hơn nhiều so với 400 g đá vì mỗi kg hơi toả nhiệt rất lớn, hợp lí.\nLỗi thường gặp: kết quả 0,0740 kg bỏ phần nước ngưng nguội 100 → 20 °C. Kết quả 0,0515 kg bỏ phần nước từ đá nóng lên 20 °C. Kết quả 0,0624 kg cho hơi nguội xuống 0 °C thay vì 20 °C.\nMẹo: liệt kê đủ từng giai đoạn của vật toả và vật thu trước khi cân bằng."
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
    "explanation": "Bước 1: Định luật I nhiệt động lực học: ΔU = Q + A, quy ước Q > 0 khi vật nhận nhiệt, A > 0 khi vật nhận công. Đề cho khí nhận nhiệt Q = +100 J và nhận công A = +50 J.\nBước 2: Thay số: ΔU = 100 + 50 = 150 J.\nBước 3: ΔU > 0 nên nội năng của khí tăng 150 J.\nKiểm tra: năng lượng truyền vào khí gồm 100 J dưới dạng nhiệt và 50 J dưới dạng công, tổng 150 J đều làm tăng nội năng, hợp lí.\nLỗi thường gặp: kết quả 50 J do lấy hiệu hai đại lượng (Q − A) vì nhầm dấu. Kết quả −150 J do đổi dấu cả hai. Kết quả 5000 J do nhân Q × A thay vì cộng.\nMẹo: dấu dương nghĩa là năng lượng đi vào khí; cứ vào thì cộng, ra thì trừ."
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
    "explanation": "Bước 1: Nhắc lại quy ước dấu trong ΔU = Q + A: Q > 0 khi hệ nhận nhiệt, Q < 0 khi hệ toả nhiệt; A > 0 khi hệ nhận công (bị nén), A < 0 khi hệ sinh công (giãn nở).\nBước 2: Yêu cầu Q < 0 và A > 0 nghĩa là khí toả nhiệt ra môi trường và bị nén (nhận công).\nBước 3: Loại trừ từng ý nhiễu: \"nhận nhiệt và giãn nở\" ứng với Q > 0, A < 0. \"Nhận nhiệt và bị nén\" ứng với Q > 0, A > 0. \"Toả nhiệt và giãn nở\" ứng với Q < 0, A < 0. Chỉ có \"toả nhiệt và bị nén\" khớp Q < 0, A > 0.\nKiểm tra: dùng bảng dấu nhanh, nén thì A dương, toả nhiệt thì Q âm, hai điều kiện này cùng thoả chỉ ở một trường hợp.\nMẹo: dấu dương = năng lượng đi vào khí; nén là đưa công vào, toả nhiệt là đưa nhiệt ra."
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
    "explanation": "Bước 1: Quá trình đẳng tích có thể tích không đổi (ΔV = 0), nên khí không thực hiện công và cũng không nhận công: A = −pΔV = 0.\nBước 2: Áp dụng định luật I: ΔU = Q + A = 120 + 0 = 120 J. Toàn bộ nhiệt nhận được làm tăng nội năng, biểu hiện là nhiệt độ khí tăng.\nBước 3: Loại trừ: kết quả 0 J là nhầm với quá trình đẳng nhiệt của khí lí tưởng (khi đó ΔU = 0). Kết quả −120 J là nhầm dấu. Kết quả 240 J là cộng Q hai lần.\nKiểm tra: khí nhận nhiệt mà không sinh công thì nội năng phải tăng đúng bằng nhiệt nhận; nội năng giảm hoặc bằng 0 đều vô lí.\nMẹo ghi nhớ: đẳng tích thì ΔU = Q; đẳng nhiệt thì ΔU = 0 nên Q = −A."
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
    "explanation": "Bước 1: Xác định dấu: khí nhận nhiệt nên Q = +600 J. Khí giãn nở đẩy pittông, tức khí sinh công 250 J, nên theo quy ước A = −250 J.\nBước 2: Áp dụng ΔU = Q + A = 600 + (−250) = 350 J.\nBước 3: ΔU = +350 J > 0 nên nội năng khí tăng 350 J, nhiệt độ khí tăng.\nKiểm tra: trong 600 J nhiệt nhận được, 250 J chuyển thành công đẩy pittông, phần còn lại 350 J làm tăng nội năng; 350 + 250 = 600, khớp.\nLỗi thường gặp: kết quả 850 J do coi công sinh ra là dương (600 + 250). Kết quả 250 J chỉ lấy độ lớn của công. Kết quả −350 J do nhầm dấu của kết quả cuối.\nMẹo: ΔU = Q − A' với A' là công khí sinh ra (A' > 0); công sinh ra thì phải trừ."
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
    "explanation": "Bước 1: Định luật I: ΔU = Q + A. Khi bơm nhanh, khí trong thân bơm bị nén rất nhanh nên chưa kịp trao đổi nhiệt với môi trường, tức Q ≈ 0 (quá trình gần đoạn nhiệt).\nBước 2: Công nén làm A > 0 nên ΔU = Q + A ≈ A > 0. Nội năng khí tăng, nhiệt độ khí tăng, nhiệt truyền sang thân bơm làm bơm nóng lên (một phần nhỏ nóng thêm do ma sát của pittông).\nBước 3: Loại trừ: \"khí giãn nở nên toả nhiệt\" sai vì pittông bị nén chứ không giãn. \"Nội năng không đổi\" chỉ đúng khi nén chậm, đẳng nhiệt. \"Khí nhận nhiệt từ môi trường nhiều hơn công nén\" sai vì trong thời gian rất ngắn môi trường truyền nhiệt không đáng kể.\nKiểm tra: ví dụ thực tế là bơm xe hoặc nén khí trong ống tiêm đều nóng lên rõ rệt, trong khi nén thật chậm thì gần như không nóng.\nMẹo: nén nhanh thì Q ≈ 0, ΔU = A, khí nóng lên."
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
    "explanation": "Bước 1: Sau một chu trình kín, trạng thái khí quay về ban đầu nên ΔU = 0. Áp dụng ΔU = Q + A = 0, trong đó Q là nhiệt nhận ròng và A là công khí nhận (A < 0 nếu khí sinh công).\nBước 2: Nhiệt nhận ròng: Q = 800 − 500 = 300 J. Từ Q + A = 0 suy ra A = −300 J, tức khí sinh công A' = 300 J.\nBước 3: Công sinh ra trong một chu trình là 300 J.\nKiểm tra: động cơ nhiệt nhận 800 J, trả 500 J cho nguồn lạnh, phần biến thành công là 800 − 500 = 300 J; hiệu suất 300/800 = 37,5%, hợp lí vì nhỏ hơn 100%.\nLỗi thường gặp: kết quả 1300 J do cộng hai nhiệt lượng. Kết quả 500 J và 800 J do lấy nhầm một trong hai nhiệt lượng làm công.\nMẹo: A' = |Q₁| − |Q₂| (nhiệt nhận từ nguồn nóng trừ nhiệt toả cho nguồn lạnh)."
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
    "explanation": "Bước 1: Khi giãn nở ở áp suất không đổi, công khí sinh ra A' = pΔV. Đổi thể tích: ΔV = 3 lít = 3×10⁻³ m³ (1 lít = 10⁻³ m³).\nBước 2: A' = 2×10⁵ × 3×10⁻³ = 600 J. Khí sinh công nên A = −600 J. Khi đó ΔU = Q + A = 1000 − 600 = 400 J.\nBước 3: Nội năng khí tăng 400 J.\nKiểm tra: trong 1000 J nhiệt nhận được, 600 J biến thành công và 400 J làm tăng nội năng, tổng 1000 J, khớp.\nLỗi thường gặp: kết quả 1600 J do cộng công sinh ra vào (1000 + 600). Kết quả 600 J nhầm ΔU với công. Kết quả 1000 J bỏ qua công sinh ra, coi ΔU = Q.\nMẹo: đổi lít sang m³ trước khi nhân với Pa (1 lít = 10⁻³ m³), nếu quên sẽ sai 1000 lần."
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
    "explanation": "Bước 1: Công trong một chu trình trên đồ thị p–V có độ lớn bằng diện tích hình giới hạn bởi chu trình. Hình chữ nhật có hai cạnh là Δp theo trục p và ΔV theo trục V.\nBước 2: Δp = (3 − 1)×10⁵ = 2×10⁵ Pa; ΔV = (5 − 2) lít = 3×10⁻³ m³. Diện tích = Δp × ΔV = 2×10⁵ × 3×10⁻³ = 600 J.\nBước 3: Chu trình đi theo chiều kim đồng hồ nên khí sinh công, công sinh ra là 600 J (và theo ΔU = 0, khí nhận nhiệt ròng 600 J).\nKiểm tra: công = công giãn ở p cao trừ công nén ở p thấp = 3×10⁵×3×10⁻³ − 1×10⁵×3×10⁻³ = 900 − 300 = 600 J, khớp.\nLỗi thường gặp: kết quả 900 J lấy p = 3×10⁵ nhân ΔV (chỉ tính công giãn). Kết quả 300 J lấy p = 1×10⁵ nhân ΔV (chỉ tính công nén). Kết quả 1200 J do nhân đôi hoặc sai bậc.\nMẹo: chiều kim đồng hồ thì khí sinh công (A' > 0), ngược chiều thì khí nhận công."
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
    "explanation": "Bước 1: Quá trình đẳng áp: Q = ΔU + A', với ΔU = (3/2)nRΔT và công sinh ra A' = pΔV = nRΔT (theo phương trình trạng thái pV = nRT).\nBước 2: ΔU = 1,5 × 1 × 8,31 × 10 ≈ 124,7 J. A' = 1 × 8,31 × 10 = 83,1 J.\nBước 3: Q = 124,7 + 83,1 ≈ 207,8 J ≈ 208 J. Cũng có thể tính nhanh Q = (5/2)nRΔT = 2,5 × 8,31 × 10 ≈ 208 J.\nKiểm tra: tỉ số công trên nhiệt là A'/Q = 2/5 = 40%, đúng với khí đơn nguyên tử trong quá trình đẳng áp (83,1/207,8 ≈ 0,4).\nLỗi thường gặp: kết quả 125 J chỉ là ΔU (nhiệt đẳng tích). Kết quả 83 J chỉ là công. Kết quả 42 J do lấy ΔU − A' (sai dấu của công sinh ra).\nMẹo: khí đơn nguyên tử đẳng áp: Q = (5/2)nRΔT; đẳng tích: Q = (3/2)nRΔT."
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
    "explanation": "Bước 1: Bình cách nhiệt nên không có trao đổi nhiệt với bên ngoài: Q = 0. Khí giãn vào chân không (áp suất ngoài bằng 0) nên không đẩy vật nào, không có lực cản, khí không sinh công: A = 0.\nBước 2: Định luật I: ΔU = Q + A = 0. Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ (không có thế năng tương tác phân tử) nên nhiệt độ cuối không đổi. Áp suất giảm và thể tích tăng sao cho pV = const.\nBước 3: Loại trừ: \"nhiệt độ giảm vì giãn nở sinh công\" sai vì giãn tự do không sinh công. \"Nhiệt độ tăng vì thể tích lớn hơn\" không có cơ sở năng lượng. \"Không xác định\" sai vì định luật I cho kết luận rõ ràng.\nKiểm tra: đây là thí nghiệm giãn tự do Joule, kết quả thực nghiệm với khí gần lí tưởng cho nhiệt độ gần như không đổi.\nMẹo: giãn tự do là quá trình không thuận nghịch nhưng ΔU = 0 và T không đổi với khí lí tưởng."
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
    "explanation": "Bước 1: Động cơ nhiệt nhận nhiệt Q₁ từ nguồn nóng, toả Q₂ cho nguồn lạnh và sinh công có ích A = Q₁ − Q₂ (do ΔU = 0 sau một chu trình). Hiệu suất H = A/Q₁, luôn tính theo nhiệt nhận từ nguồn nóng.\nBước 2: A = 500 − 350 = 150 J.\nBước 3: H = 150/500 = 0,30 = 30%.\nKiểm tra: H = 1 − Q₂/Q₁ = 1 − 350/500 = 1 − 0,7 = 0,3, trùng kết quả; giá trị 30% nằm trong khoảng 0 – 100% nên hợp lí.\nLỗi thường gặp: kết quả 70% là tỉ số Q₂/Q₁ (phần nhiệt bị bỏ đi, không phải phần thành công). Kết quả 42,9% là A/Q₂ = 150/350, chia nhầm cho nhiệt toả. Kết quả 17,6% là A/(Q₁ + Q₂) = 150/850, cộng cả hai nhiệt lượng ở mẫu.\nMẹo: \"có ích chia cho bỏ vào\"; mẫu số luôn là nhiệt nhận từ nguồn nóng Q₁."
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
    "explanation": "Bước 1: Chu trình Carnot là chu trình thuận nghịch giữa hai nguồn nhiệt có nhiệt độ cố định T₁ (nóng) và T₂ (lạnh). Để trao đổi nhiệt thuận nghịch, khí chỉ được tiếp xúc nguồn khi nhiệt độ khí bằng nhiệt độ nguồn, tức là ở các đoạn đẳng nhiệt.\nBước 2: Chu trình gồm 4 giai đoạn: (1) giãn đẳng nhiệt ở T₁, nhận nhiệt Q₁; (2) giãn đoạn nhiệt, nhiệt độ giảm từ T₁ xuống T₂; (3) nén đẳng nhiệt ở T₂, toả nhiệt Q₂; (4) nén đoạn nhiệt, nhiệt độ tăng từ T₂ lên T₁. Hai đoạn đoạn nhiệt dùng để chuyển nhiệt độ mà không trao đổi nhiệt.\nBước 3: Loại trừ: chu trình có đẳng tích hoặc đẳng áp (đẳng tích – đẳng áp, đẳng nhiệt – đẳng tích, đẳng áp – đoạn nhiệt) là các chu trình khác như Otto, Diesel, Brayton, trong đó nhiệt được trao đổi khi nhiệt độ khí thay đổi nên không thuận nghịch.\nMẹo ghi nhớ: Carnot = 2 đẳng nhiệt + 2 đoạn nhiệt, hiệu suất cực đại η = 1 − T₂/T₁."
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
    "explanation": "Bước 1: Hiệu suất cực đại của động cơ làm việc giữa hai nguồn nhiệt là hiệu suất Carnot η = 1 − T₂/T₁, trong đó T₁, T₂ là nhiệt độ tuyệt đối (Kelvin).\nBước 2: Đổi thang: T₁ = 227 + 273 = 500 K; T₂ = 27 + 273 = 300 K.\nBước 3: η = 1 − 300/500 = 1 − 0,6 = 0,4 = 40%.\nKiểm tra: theo công thức khác η = (T₁ − T₂)/T₁ = 200/500 = 0,4, trùng kết quả. Chú ý hiệu hai nhiệt độ 200 K cũng bằng 200 °C nên chỉ phần mẫu cần đổi sang Kelvin.\nLỗi thường gặp: kết quả 88% xuất hiện khi dùng độ Celsius: 1 − 27/227 ≈ 0,88. Kết quả 60% chính là T₂/T₁ (quên lấy 1 trừ). Kết quả 10,4% là 27/260, chia hai nhiệt độ khác thang đo.\nMẹo: mọi tỉ số nhiệt độ trong nhiệt động lực học đều phải dùng nhiệt độ Kelvin."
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
    "explanation": "Bước 1: Hiệu suất cực đại của động cơ Carnot là η = 1 − T₂/T₁ với nhiệt độ Kelvin. Đề cho T₂ = 300 K và T₁ mới = 750 K.\nBước 2: Trước cải tiến: η₁ = 1 − 300/600 = 0,5 = 50%. Sau cải tiến: η₂ = 1 − 300/750 = 1 − 0,4 = 0,6.\nBước 3: Hiệu suất cực đại sau cải tiến là 60%, tăng 10 điểm phần trăm so với trước.\nKiểm tra: nâng T₁ làm tỉ số T₂/T₁ nhỏ đi nên η phải tăng; 60% > 50% đúng chiều.\nLỗi thường gặp: kết quả 40% chính là T₂/T₁ = 0,4 (phần nhiệt bị toả đi, quên lấy 1 trừ). Kết quả 25% là 750/600 − 1, độ tăng tương đối của T₁ chứ không phải hiệu suất. Kết quả 50% là hiệu suất trước cải tiến.\nMẹo: tăng T₁ hoặc giảm T₂ đều làm hiệu suất tăng; giữ nguyên thang Kelvin cho cả hai."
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
    "explanation": "Bước 1: Hiệu suất Carnot η = 1 − T₂/T₁ (T tính bằng Kelvin). Muốn η = 100% = 1 thì phải có T₂/T₁ = 0.\nBước 2: T₂/T₁ = 0 chỉ xảy ra khi T₂ = 0 K (nguồn lạnh ở độ không tuyệt đối) hoặc T₁ → ∞ (nguồn nóng nhiệt độ vô hạn). Cả hai điều kiện đều không thể đạt được: không thể làm lạnh vật tới 0 K trong hữu hạn bước và không có nguồn nhiệt vô hạn.\nBước 3: Loại trừ: T₁ = T₂ cho η = 1 − 1 = 0, động cơ không sinh công. Hai ý T₂ = 273 K hoặc T₁ = 273 K nhầm lẫn con số 273 (điểm đóng băng của nước, 0 °C) với điều kiện hiệu suất; với T₂ = 273 K thì η = 1 − 273/T₁ vẫn nhỏ hơn 1.\nKết luận: mọi động cơ nhiệt đều có η < 100% và phải toả một phần nhiệt cho nguồn lạnh, phù hợp phát biểu Kelvin – Planck.\nMẹo: η = 1 chỉ khi T₂ = 0 K, mà điều đó không thể thực hiện."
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
    "explanation": "Bước 1: Với chu trình Carnot, hiệu suất η = 1 − T₂/T₁ và Q₂/Q₁ = T₂/T₁. Công A = Q₁ − Q₂ = ηQ₁.\nBước 2: η = 1 − 300/400 = 0,25. Công: A = 0,25 × 2000 = 500 J.\nBước 3: Nhiệt toả cho nguồn lạnh Q₂ = Q₁ − A = 2000 − 500 = 1500 J.\nKiểm tra: Q₂ = Q₁·T₂/T₁ = 2000 × 300/400 = 1500 J, trùng kết quả.\nLỗi thường gặp: kết quả 500 J chính là công A, không phải nhiệt toả. Kết quả 2500 J do cộng A vào Q₁ (Q₁ + A) thay vì trừ. Kết quả 1000 J không khớp với tỉ số T₂/T₁ = 0,75 của đề.\nMẹo: tỉ lệ nhiệt Q₂/Q₁ bằng đúng tỉ số T₂/T₁ nên có thể tính nhanh mà không cần qua hiệu suất. Đáp số hợp lí vì 1500 J nằm giữa 0 và Q₁."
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
    "explanation": "Bước 1: Trên đồ thị p–V, diện tích hình giới hạn bởi chu trình bằng độ lớn công ròng. Chu trình theo chiều kim đồng hồ: khí sinh công ròng (động cơ nhiệt). Chu trình ngược chiều kim đồng hồ: khí nhận công ròng.\nBước 2: Sau một chu trình ΔU = 0 nên Q + A = 0. Khi khí nhận công ròng (A > 0) thì Q = −A < 0, nghĩa là khí toả ra nhiều nhiệt hơn nhận. Đó là hoạt động của máy lạnh (tủ lạnh, điều hoà): lấy nhiệt từ nguồn lạnh, nhận công, và đưa nhiều nhiệt hơn sang nguồn nóng.\nBước 3: Loại trừ: \"khí sinh công, hoạt động như động cơ\" ứng với chiều kim đồng hồ. \"Công bằng 0\" sai vì diện tích chu trình khác 0. \"Nội năng tăng sau mỗi chu trình\" sai vì trạng thái đầu và cuối trùng nhau nên ΔU = 0.\nMẹo: thuận chiều kim đồng hồ là động cơ (sinh công); ngược chiều kim đồng hồ là máy lạnh (tiêu thụ công)."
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
    "explanation": "Bước 1: Đổi sang Kelvin: T₁ = 527 + 273 = 800 K; T₂ = 27 + 273 = 300 K. Hiệu suất Carnot η_C = 1 − 300/800 = 0,625. Hiệu suất thực = 0,6 × 0,625 = 0,375.\nBước 2: Công suất nhiệt do nhiên liệu cung cấp P_nhiệt = P_ích/η = 30 000/0,375 = 80 000 W. Trong 1 giờ (3600 s): Q = 80 000 × 3600 = 2,88×10⁸ J.\nBước 3: Khối lượng nhiên liệu m = Q/q = 2,88×10⁸/(46×10⁶) ≈ 6,26 kg.\nKiểm tra: ước lượng 2,88×10⁸/4,6×10⁷ ≈ 6,3 kg, khớp; công có ích trong 1 giờ chỉ 30 000 × 3600 = 1,08×10⁸ J, nhỏ hơn nhiệt nhận vào đúng như η < 1.\nLỗi thường gặp: kết quả 3,76 kg do quên hệ số 0,6 (dùng η = 0,625). Kết quả 4,12 kg do dùng độ Celsius (1 − 27/527). Kết quả 0,88 kg do nhân P với η thay vì chia.\nMẹo: nhiệt cần cấp luôn lớn hơn công có ích; chia công cho hiệu suất, đừng nhân."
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
    "explanation": "Bước 1: Với chu trình Carnot, Q₁/Q₂ = T₁/T₂. Đề cho Q₂ (nhiệt toả) nên phải tìm Q₁ (nhiệt nhận) trước, rồi A = Q₁ − Q₂.\nBước 2: Q₁ = Q₂·T₁/T₂ = 600 × 450/300 = 900 J.\nBước 3: A = Q₁ − Q₂ = 900 − 600 = 300 J.\nKiểm tra: η = 1 − 300/450 = 1/3, A = η·Q₁ = 900/3 = 300 J, trùng kết quả.\nLỗi thường gặp: kết quả 200 J do dùng η·Q₂ = (1/3) × 600 (lấy nhầm Q₂ làm nhiệt nhận). Kết quả 900 J chính là Q₁, không phải công. Kết quả 600 J chính là Q₂ cho sẵn trong đề.\nMẹo: nhận biết xem đề cho nhiệt nhận hay nhiệt toả; công thức A = ηQ₁ chỉ dùng với Q₁, còn nếu cho Q₂ thì A = Q₂(T₁/T₂ − 1)."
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
    "explanation": "Bước 1: Hiệu suất η = P_điện/P_nhiệt, trong đó P_nhiệt là công suất nhiệt lấy từ nhiên liệu. Phần còn lại P_thải = P_nhiệt − P_điện toả ra môi trường (định luật bảo toàn năng lượng).\nBước 2: P_nhiệt = 100/0,35 ≈ 285,7 MW, tức 285,7 MJ mỗi giây.\nBước 3: Nhiệt thải mỗi giây = 285,7 − 100 ≈ 185,7 MJ ≈ 186 MJ.\nKiểm tra: tỉ lệ nhiệt thải/điện = 0,65/0,35 ≈ 1,86; nhân với 100 MJ được khoảng 186 MJ, khớp.\nLỗi thường gặp: kết quả 65 MJ là 0,65 × 100 (nhân tỉ lệ thải với công điện thay vì với công suất nhiệt). Kết quả 286 MJ là toàn bộ nhiệt nhận vào, chưa trừ phần thành điện. Kết quả 35 MJ là 35% của 100.\nMẹo: nhiệt thải luôn lớn hơn công có ích khi η < 50%; hệ quả của định luật II."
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
    "explanation": "Bước 1: Định luật II nhiệt động lực học có hai cách phát biểu cổ điển. Clausius: nhiệt không thể tự truyền từ vật lạnh sang vật nóng hơn (nếu không có tác động bên ngoài như công của máy nén). Kelvin – Planck: không thể chế tạo động cơ hoạt động theo chu trình chỉ nhận nhiệt từ một nguồn mà biến hoàn toàn thành công.\nBước 2: Đề hỏi phát biểu Clausius nên ý nói về chiều truyền nhiệt tự phát từ vật lạnh sang vật nóng hơn là ý khớp.\nBước 3: Loại trừ: \"không thể có động cơ hiệu suất 100%\" là cách nói theo Kelvin – Planck. \"Năng lượng không tự sinh ra, không tự mất đi\" là định luật bảo toàn năng lượng (định luật I). \"Nhiệt độ của hệ cô lập luôn giảm\" sai vì hệ cô lập tiến tới cân bằng nhiệt chứ không luôn giảm nhiệt độ.\nMẹo: Clausius = chiều truyền nhiệt (nóng → lạnh); Kelvin – Planck = động cơ và hiệu suất 100%; định luật I = bảo toàn năng lượng."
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
    "explanation": "Bước 1: Phát biểu Kelvin – Planck: không thể chế tạo động cơ hoạt động theo chu trình mà chỉ lấy nhiệt từ một nguồn nhiệt duy nhất rồi biến hoàn toàn thành công. Muốn có công liên tục, động cơ phải có nguồn lạnh để toả bớt một phần nhiệt.\nBước 2: Tình huống \"động cơ chỉ nhận nhiệt từ một nguồn và biến hoàn toàn thành công\" chính là điều bị cấm (hiệu suất 100%, gọi là động cơ vĩnh cửu loại hai).\nBước 3: Loại trừ các tình huống khả thi: tủ lạnh dùng điện làm lạnh thực hiện được vì có tiêu tốn công (không vi phạm). Động cơ nhiệt hiệu suất nhỏ hơn 100% là mọi động cơ thực, vẫn có nguồn lạnh. Dùng hơi nước nóng quay tua-bin là động cơ nhiệt có nguồn nóng (lò hơi) và nguồn lạnh (bình ngưng).\nMẹo: hễ thấy \"chỉ một nguồn nhiệt\" hoặc \"biến hoàn toàn thành công\" trong chu trình là vi phạm Kelvin – Planck."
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
    "explanation": "Bước 1: Quá trình thuận nghịch có thể diễn ra theo chiều ngược lại qua đúng các trạng thái trung gian cũ mà không để lại thay đổi nào trong môi trường. Quá trình bất thuận nghịch thì không thể tự diễn ra theo chiều ngược lại.\nBước 2: Cốc nước nóng nguội dần vì nhiệt truyền từ nước sang không khí lạnh hơn; chiều ngược lại (nước tự nóng lên bằng cách lấy nhiệt từ không khí lạnh hơn) không bao giờ tự xảy ra, phù hợp với phát biểu Clausius. Đây là quá trình bất thuận nghịch.\nBước 3: Loại trừ: con lắc lí tưởng không ma sát, giãn khí đẳng nhiệt chuẩn tĩnh (vô cùng chậm) và chu trình Carnot lí tưởng đều là các mô hình thuận nghịch lí tưởng (không ma sát, không chênh lệch nhiệt độ hữu hạn).\nLưu ý: thực tế mọi quá trình tự nhiên đều bất thuận nghịch ở mức độ nào đó do ma sát, truyền nhiệt, khuếch tán.\nMẹo: có chênh lệch nhiệt độ hữu hạn hoặc ma sát thì quá trình là bất thuận nghịch."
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
    "explanation": "Bước 1: Entropy S là đại lượng đặc trưng cho mức độ mất trật tự của hệ. Định luật II nhiệt động lực học viết dưới dạng entropy: với hệ cô lập, ΔS ≥ 0.\nBước 2: Dấu bằng chỉ ứng với quá trình thuận nghịch lí tưởng. Mọi quá trình tự nhiên thực trong hệ cô lập là bất thuận nghịch, có ΔS > 0. Vì vậy entropy tăng (hoặc tối thiểu là không giảm), và nó cho biết chiều diễn biến tự nhiên của quá trình, ví dụ nhiệt truyền từ nóng sang lạnh, khí lan ra toàn bình.\nBước 3: Loại trừ: \"luôn giảm\" trái định luật II. \"Luôn bằng 0\" không đúng tổng quát vì chỉ đúng cho quá trình thuận nghịch. \"Không liên quan đến chiều diễn biến\" sai vì entropy chính là thước đo chiều diễn biến.\nLưu ý: entropy của một phần hệ có thể giảm (nước đóng băng), nhưng tổng entropy hệ và môi trường vẫn tăng.\nMẹo: hệ cô lập thì entropy không bao giờ giảm."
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
    "explanation": "Bước 1: Với quá trình đẳng nhiệt thuận nghịch, biến thiên entropy ΔS = Q/T, trong đó T là nhiệt độ tuyệt đối (K) của quá trình. Nước đá tan hoàn toàn ở 0 °C, nhiệt độ không đổi.\nBước 2: Nhiệt hấp thụ Q = λm = 3,34×10⁵ × 1 = 3,34×10⁵ J. T = 273 K.\nBước 3: ΔS = 3,34×10⁵/273 ≈ 1,22×10³ J/K. Giá trị dương vì chất chuyển từ tinh thể trật tự sang chất lỏng mất trật tự hơn.\nKiểm tra: ước lượng 3,3×10⁵/2,7×10² ≈ 1,2×10³ J/K, khớp.\nLỗi thường gặp: kết quả 8,95×10² J/K do chia cho 373 K (nhiệt độ sôi). Kết quả 9,12×10⁷ J/K do nhân Q với 273 thay vì chia. Kết quả 1,22×10⁶ J/K sai bậc 10³ do nhầm đơn vị (kJ và J).\nMẹo: ΔS = Q/T với Q > 0 khi vật nhận nhiệt; tan chảy, bay hơi đều làm entropy tăng."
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
    "explanation": "Bước 1: Phát biểu Clausius chỉ cấm nhiệt tự động (tự phát, không có tác động bên ngoài) truyền từ vật lạnh sang vật nóng. Nếu có tiêu tốn công bên ngoài thì chiều truyền nhiệt này vẫn xảy ra được.\nBước 2: Tủ lạnh dùng công điện A của máy nén để cưỡng bức nhiệt Q₂ đi từ ngăn lạnh ra dàn nóng. Nhiệt toả ra dàn nóng là Q₁ = Q₂ + A, lớn hơn nhiệt lấy từ ngăn lạnh. Entropy của toàn hệ (tủ, nguồn điện, môi trường) vẫn tăng nên không vi phạm định luật II.\nBước 3: Loại trừ: ý \"có vi phạm vì nhiệt truyền từ lạnh sang nóng\" bỏ quên vai trò của công. Ý \"có vi phạm vì tủ lạnh không toả nhiệt\" sai sự kiện vì dàn nóng sau tủ luôn toả nhiệt. Ý \"ngăn lạnh thực ra nóng hơn dàn nóng\" sai vì dàn nóng luôn có nhiệt độ cao hơn ngăn lạnh.\nMẹo: tự phát thì nhiệt đi nóng → lạnh; muốn đi ngược lại phải tốn công (tủ lạnh, điều hoà)."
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
    "explanation": "Bước 1: Hai vật coi là nguồn nhiệt có nhiệt độ không đổi nên ΔS = Q/T cho mỗi vật. Vật nóng mất nhiệt (Q < 0 với vật), vật lạnh nhận nhiệt (Q > 0).\nBước 2: Vật nóng: ΔS₁ = −1200/400 = −3 J/K. Vật lạnh: ΔS₂ = +1200/300 = +4 J/K.\nBước 3: Tổng ΔS = ΔS₁ + ΔS₂ = −3 + 4 = +1 J/K > 0, phù hợp với việc truyền nhiệt từ nóng sang lạnh là quá trình tự nhiên.\nKiểm tra: dấu của tổng phải dương; nếu hai vật cùng nhiệt độ thì tổng bằng 0 (cân bằng), còn nếu tính ra âm thì chiều truyền nhiệt đã bị đảo, trái định luật II.\nLỗi thường gặp: kết quả +7 J/K do cộng độ lớn (3 + 4) mà quên dấu của vật nóng. Kết quả 0 J/K chỉ đúng khi hai nhiệt độ bằng nhau. Kết quả −1 J/K ứng với chiều truyền nhiệt từ lạnh sang nóng, vi phạm định luật II.\nMẹo: vật mất nhiệt chia cho nhiệt độ cao (giảm ít), vật nhận nhiệt chia cho nhiệt độ thấp (tăng nhiều) nên tổng luôn dương."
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
    "explanation": "Bước 1: Giới hạn công của động cơ nhiệt do hiệu suất Carnot quy định: η_max = 1 − T₂/T₁ = 1 − 300/500 = 0,4. Công tối đa mỗi chu trình A_max = η_max × Q₁ = 0,4 × 1000 = 400 J. Động cơ thực chỉ có thể sinh công A < 400 J.\nBước 2: So sánh từng giá trị: công 300 J ứng với η = 30% < 40% nên khả thi. Công 450 J ứng với η = 45% và 500 J ứng với η = 50% đều vượt giới hạn Carnot nên vi phạm định luật II. Công 1000 J ứng với η = 100%, vi phạm phát biểu Kelvin – Planck.\nBước 3: Kiểm tra bằng entropy với A = 300 J: Q₂ = 1000 − 300 = 700 J; ΔS = 700/300 − 1000/500 ≈ 2,33 − 2 = +0,33 J/K > 0 nên thoả mãn định luật II. Với A = 450 J: Q₂ = 550 J, ΔS = 550/300 − 2 ≈ −0,17 J/K < 0 nên không thể xảy ra.\nMẹo: so sánh η = A/Q₁ với η Carnot; vượt Carnot thì không thể thực hiện."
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
    "explanation": "Bước 1: Mỗi phân tử tại một thời điểm ở nửa trái hoặc nửa phải với xác suất bằng nhau, mỗi bên 1/2. Các phân tử chuyển động độc lập nên xác suất để cả 10 phân tử cùng ở nửa trái bằng tích các xác suất riêng.\nBước 2: P = (1/2)¹⁰ = 1/1024 ≈ 9,8×10⁻⁴.\nBước 3: Giá trị khoảng 0,1% cho thấy với 10 phân tử, hiện tượng này vẫn có thể xảy ra nhưng hiếm.\nKiểm tra: 2¹⁰ = 1024 (2⁵ = 32, 32² = 1024), nên 1/1024 là đúng.\nLỗi thường gặp: kết quả 1/20 và 1/10 xuất hiện khi cộng hoặc nhân với 10 thay vì lấy lũy thừa của 1/2. Kết quả 1/512 là (1/2)⁹, thiếu một phân tử.\nÝ nghĩa: với N cỡ 10²³ phân tử, xác suất (1/2)^N nhỏ đến mức không bao giờ quan sát được, nên khí luôn tự lan ra khắp bình và entropy tăng; đây là cách giải thích thống kê của định luật II.\nMẹo: N sự kiện độc lập cùng xác suất p thì xác suất đồng thời là p^N."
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
    "explanation": "Bước 1: Phân tích ý tưởng: tàu hút nhiệt Q từ nước biển (một nguồn nhiệt duy nhất, nhiệt độ đồng đều 20 °C) và biến toàn bộ Q thành công A = Q, không toả nhiệt cho nguồn lạnh nào.\nBước 2: Về định luật I: năng lượng nhiệt mất đi đúng bằng công sinh ra nên bảo toàn năng lượng vẫn thoả. Nhưng theo phát biểu Kelvin – Planck, động cơ chạy theo chu trình không thể chỉ dùng một nguồn nhiệt để biến hoàn toàn thành công (cần thêm nguồn lạnh, η = 100% là không thể). Đây là động cơ vĩnh cửu loại hai.\nBước 3: Loại trừ: \"vi phạm định luật I\" sai vì năng lượng được bảo toàn. \"Vi phạm Clausius\" sai vì ý tưởng không nói về truyền nhiệt giữa hai vật. \"Không vi phạm\" sai vì vi phạm Kelvin – Planck.\nLưu ý: muốn lấy năng lượng từ đại dương phải có chênh lệch nhiệt độ, ví dụ giữa nước mặt ấm và nước sâu lạnh.\nMẹo: động cơ vĩnh cửu loại một vi phạm định luật I; loại hai vi phạm định luật II."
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
    "explanation": "Bước 1: Mô hình khí lí tưởng gồm: (1) khí có rất nhiều phân tử, kích thước phân tử nhỏ không đáng kể so với khoảng cách trung bình giữa chúng; (2) các phân tử chuyển động hỗn loạn không ngừng; (3) bỏ qua tương tác giữa các phân tử, trừ lúc va chạm; (4) va chạm giữa các phân tử với nhau và với thành bình là va chạm đàn hồi.\nBước 2: Đối chiếu: ý \"kích thước phân tử rất nhỏ so với khoảng cách giữa chúng, chỉ tương tác khi va chạm\" khớp với mô hình.\nBước 3: Loại trừ: ý \"hút nhau bằng lực đáng kể ở khoảng cách xa\" trái với giả thiết bỏ qua tương tác. Ý \"phân tử đứng yên, chỉ dao động quanh vị trí cân bằng\" mô tả chất rắn. Ý \"thể tích riêng của các phân tử bằng thể tích bình chứa\" vô lí vì thể tích phân tử rất nhỏ so với thể tích bình.\nMẹo: khí lí tưởng = \"chấm nhỏ, không hút đẩy nhau, va chạm đàn hồi\"; mô hình đúng khi khí loãng, nhiệt độ không quá thấp."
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
    "explanation": "Bước 1: Động năng tịnh tiến trung bình của một phân tử khí lí tưởng: E_đ = (3/2)kT, với T là nhiệt độ tuyệt đối (K), k = 1,38×10⁻²³ J/K.\nBước 2: Thay số: E_đ = 1,5 × 1,38×10⁻²³ × 300 = 1,5 × 4,14×10⁻²¹ = 6,21×10⁻²¹ J.\nBước 3: Kết quả 6,21×10⁻²¹ J, cỡ 0,04 eV, đúng bậc độ lớn năng lượng nhiệt của phân tử ở nhiệt độ phòng.\nKiểm tra: kT ≈ 4,14×10⁻²¹ J (ở 300 K); nhân thêm 1,5 cho 6,21×10⁻²¹ J.\nLỗi thường gặp: kết quả 4,14×10⁻²¹ J là kT (quên hệ số 3/2). Kết quả 5,59×10⁻²² J do thay T = 27 (độ C) thay vì 300 K. Kết quả 9,31×10⁻²¹ J do nhân hệ số 3/2 hai lần.\nMẹo: động năng tịnh tiến trung bình chỉ phụ thuộc nhiệt độ, không phụ thuộc loại khí; nhớ (3/2)kT với mỗi phân tử và (3/2)RT với mỗi mol."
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
    "explanation": "Bước 1: Theo thuyết động học phân tử, các phân tử khí chuyển động hỗn loạn không ngừng. Mỗi phân tử đập vào thành bình bị bật ngược lại, động lượng của nó biến thiên một lượng khác 0.\nBước 2: Theo định luật II Newton (F = Δp/Δt), thành bình chịu một lực từ mỗi va chạm. Có vô số va chạm xảy ra mỗi giây nên tạo thành lực trung bình ổn định lên mỗi đơn vị diện tích thành bình. Đó chính là áp suất khí p = F/S.\nBước 3: Loại trừ: áp suất khí không phải do trọng lượng của khối khí, vì nó tác dụng đều lên mọi thành (thành bên, nắp trên, đáy). Lực hút giữa các phân tử bị bỏ qua trong mô hình khí lí tưởng và không tạo áp suất lên thành. Phân tử khí không đứng yên vì chúng luôn chuyển động nhiệt.\nMẹo: áp suất = lực trung bình do va chạm / diện tích; nhiệt độ cao hoặc mật độ lớn thì va chạm nhiều và mạnh hơn nên áp suất lớn hơn."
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
    "explanation": "Bước 1: Công thức cơ bản của thuyết động học: p = (1/3)mn⟨v²⟩. Vì khối lượng riêng ρ = mn nên p = (1/3)ρ⟨v²⟩.\nBước 2: Thay số: p = (1/3) × 1,2 × 2,5×10⁵ = (1/3) × 3,0×10⁵ = 1,0×10⁵ Pa.\nBước 3: Áp suất khoảng 10⁵ Pa, tương đương áp suất khí quyển.\nKiểm tra: không khí ở điều kiện thường có ρ ≈ 1,2 kg/m³ và áp suất ≈ 10⁵ Pa nên kết quả hợp lí; tốc độ căn quân phương √(2,5×10⁵) ≈ 500 m/s cũng đúng bậc độ lớn của phân tử không khí.\nLỗi thường gặp: kết quả 3,0×10⁵ Pa là quên hệ số 1/3. Kết quả 9,0×10⁵ Pa là nhân 3 thay vì chia 3. Kết quả 1,0×10⁴ Pa là sai bậc 10 khi tính.\nMẹo: hệ số 1/3 xuất hiện vì có ba hướng chuyển động bình đẳng; nhớ p = (1/3)ρ⟨v²⟩ và p = (2/3)n·E_đ."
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
    "explanation": "Bước 1: Động năng tịnh tiến trung bình của phân tử E_đ = (3/2)kT tỉ lệ thuận với nhiệt độ tuyệt đối T (Kelvin), không tỉ lệ với nhiệt độ Celsius.\nBước 2: Đổi thang: T₁ = 27 + 273 = 300 K; T₂ = 327 + 273 = 600 K.\nBước 3: E₂/E₁ = T₂/T₁ = 600/300 = 2, tức động năng tăng gấp 2 lần.\nKiểm tra: nhiệt độ Kelvin tăng gấp đôi thì động năng tăng gấp đôi; còn tốc độ căn quân phương tăng √2 lần.\nLỗi thường gặp: kết quả 12,1 lần là tỉ số 327/27 (dùng độ Celsius, sai bản chất). Kết quả √2 lần là tỉ số của tốc độ căn quân phương (v tỉ lệ √T), không phải động năng. Kết quả 1,5 lần không có cơ sở.\nMẹo: gặp tỉ lệ thuận với nhiệt độ thì đổi sang Kelvin trước (T = t + 273); đừng nhầm \"động năng\" (tỉ lệ T) với \"tốc độ\" (tỉ lệ √T)."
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
    "explanation": "Bước 1: Cùng nhiệt độ T thì động năng tịnh tiến trung bình của mọi phân tử khí lí tưởng như nhau: E_đ = (3/2)kT, không phụ thuộc loại khí.\nBước 2: Vì E_đ = ½m⟨v²⟩ nên phân tử nhẹ hơn phải có tốc độ lớn hơn: v_căn quân phương = √(3kT/m). Tỉ số v_H₂/v_O₂ = √(m_O₂/m_H₂) = √(32/2) = 4. Vậy tốc độ căn quân phương của H₂ gấp khoảng 4 lần của O₂.\nBước 3: Loại trừ: \"động năng của H₂ lớn hơn\" và \"động năng của O₂ lớn hơn vì nặng hơn\" đều sai vì động năng bằng nhau; nặng hơn không có nghĩa động năng lớn hơn. \"Tốc độ hai khí bằng nhau\" bỏ qua khối lượng phân tử.\nMẹo: cùng nhiệt độ: động năng bằng nhau, tốc độ tỉ lệ nghịch với căn bậc hai của khối lượng phân tử; khí nhẹ như H₂, He thoát khỏi khí quyển dễ hơn."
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
    "explanation": "Bước 1: Công thức áp suất p = (1/3)mn⟨v²⟩, trong đó n = N/V là mật độ phân tử, m là khối lượng một phân tử và ⟨v²⟩ phụ thuộc nhiệt độ (⟨v²⟩ = 3kT/m).\nBước 2: Số phân tử N không đổi, thể tích giảm còn V/2 nên n = N/V tăng gấp đôi. Nhiệt độ không đổi nên ⟨v²⟩ không đổi. Do đó p tăng gấp đôi.\nBước 3: Đây chính là định luật Boyle – Mariotte (p·V = const) được giải thích bằng mô hình phân tử: thể tích giảm một nửa thì áp suất tăng gấp đôi.\nLoại trừ: \"giảm một nửa\" nhầm chiều thay đổi. \"Tăng gấp bốn\" nhầm n tỉ lệ với 1/V². \"Không đổi\" bỏ qua sự thay đổi của mật độ phân tử n.\nMẹo: đẳng nhiệt thì p tỉ lệ nghịch với V; chia thể tích cho 2 thì nhân áp suất với 2."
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
    "explanation": "Bước 1: Kết hợp p = (2/3)n·E_đ với E_đ = (3/2)kT ta được p = (2/3)n·(3/2)kT = nkT, với n là mật độ phân tử (m⁻³) và T tính bằng Kelvin.\nBước 2: Thay số: p = 2,5×10²⁵ × 1,38×10⁻²³ × 300. Trước hết kT = 1,38×10⁻²³ × 300 = 4,14×10⁻²¹ J; sau đó p = 2,5×10²⁵ × 4,14×10⁻²¹ = 1,035×10⁵ Pa.\nBước 3: Áp suất khoảng 1,04×10⁵ Pa, xấp xỉ áp suất khí quyển (n = 2,5×10²⁵ m⁻³ là mật độ phân tử không khí ở điều kiện thường).\nKiểm tra: dùng pV = NkT = nRT, mỗi mol ở 300 K và 10⁵ Pa có V ≈ 24,9 L; n = 6,02×10²³/0,0249 ≈ 2,4×10²⁵ m⁻³, khớp bậc độ lớn.\nLỗi thường gặp: kết quả 1,55×10⁵ Pa do dùng (3/2)nkT. Kết quả 3,45×10⁴ Pa do dùng (1/3)nkT. Kết quả 9,3×10³ Pa do thay T = 27 thay vì 300 K.\nMẹo: p = nkT (khí lí tưởng) và đổi sang p = ρRT/M khi cho khối lượng riêng."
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
    "explanation": "Bước 1: Các khí trong bình không phản ứng với nhau và đều coi là khí lí tưởng nên áp suất tổng bằng tổng áp suất riêng phần, tương đương dùng tổng số phân tử trong công thức p = NkT/V.\nBước 2: N = 2×10²² + 3×10²² = 5×10²² phân tử; V = 2 lít = 2×10⁻³ m³; T = 400 K. Khi đó NkT = 5×10²² × 1,38×10⁻²³ × 400 = 0,69 × 400 = 276 J.\nBước 3: p = NkT/V = 276/(2×10⁻³) = 1,38×10⁵ Pa.\nKiểm tra: tính riêng từng khí: p_He =2×10²² × 1,38×10⁻²³ × 400/(2×10⁻³) = 5,52×10⁴ Pa và p_Ne = 8,28×10⁴ Pa, tổng 1,38×10⁵ Pa, khớp.\nLỗi thường gặp: kết quả 8,28×10⁴ Pa chỉ tính cho neon (3×10²² phân tử), bỏ helium. Kết quả 4,6×10⁴ Pa do thêm hệ số 1/3. Kết quả 138 Pa do dùng V = 2 m³ (quên đổi lít sang m³).\nMẹo: đổi 1 lít = 10⁻³ m³ trước khi thay số."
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
    "explanation": "Bước 1: Mỗi phân tử va chạm vuông góc với thành và bật ngược lại với cùng tốc độ nên độ biến thiên động lượng có độ lớn Δp = mv − (−mv) = 2mv. Lực trung bình lên thành: F = N·Δp/Δt (N là số va chạm trong thời gian Δt), áp suất p = F/S.\nBước 2: Δp = 2 × 4,65×10⁻²⁶ × 500 = 4,65×10⁻²³ kg·m/s. Trong Δt = 1 s có N = 1,0×10²⁷ va chạm nên F = 1,0×10²⁷ × 4,65×10⁻²³/1 = 4,65×10⁴ N.\nBước 3: p = F/S = 4,65×10⁴/1 = 4,65×10⁴ Pa.\nKiểm tra: đơn vị Δp/Δt là kg·m/s² = N; áp suất cỡ 10⁴ – 10⁵ Pa là hợp lí với khí thông thường.\nLỗi thường gặp: kết quả 2,33×10⁴ Pa do quên hệ số 2 (chỉ lấy mv). Kết quả 9,30×10⁴ Pa do nhân 4mv. Kết quả 4,65×10⁸ Pa do lấy diện tích 1 cm² thay vì 1 m².\nMẹo: va chạm đàn hồi vuông góc thì Δp = 2mv; chú ý thống nhất đơn vị diện tích là m²."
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
    "explanation": "Bước 1: Đường cong phân bố Maxwell – Boltzmann cho biết tỉ lệ phân tử theo tốc độ. Tốc độ có xác suất lớn nhất là v_p = √(2kT/m), tăng theo √T; diện tích dưới đường cong bằng 1 (hay bằng tổng số phân tử N) nên không đổi khi T thay đổi.\nBước 2: Khi nhiệt độ tăng, v_p tăng nên đỉnh đường cong dịch sang phải (tốc độ lớn hơn). Vì diện tích dưới đường cong không đổi mà đường cong trải rộng ra vùng tốc độ lớn nên đỉnh phải thấp đi.\nBước 3: Loại trừ: \"đỉnh dịch sang trái và cao lên\" là kết quả khi nhiệt độ giảm. \"Đỉnh giữ nguyên vị trí nhưng cao lên\" sai vì v_p phụ thuộc T và diện tích sẽ không còn không đổi. \"Trở thành đường thẳng nằm ngang\" không bao giờ xảy ra.\nMẹo: nóng hơn thì đường cong \"dẹt và dịch phải\", lạnh hơn thì \"nhọn và dịch trái\"."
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
    "explanation": "Bước 1: Tốc độ căn quân phương v_rms = √(3kT/m) = √(3RT/M), nên v_rms tỉ lệ với căn bậc hai của nhiệt độ tuyệt đối T.\nBước 2: Lập tỉ số, các hằng số triệt tiêu: v₂/v₁ = √(T₂/T₁) = √4 = 2.\nBước 3: Vậy tốc độ căn quân phương tăng 2 lần.\nKiểm tra bằng số: nếu T₁ = 300 K thì T₂ = 1200 K và v₂/v₁ = √(1200/300) = √4 = 2, trùng kết quả.\nLỗi thường gặp: kết quả 4 lần nhầm v tỉ lệ thuận với T (đó là tỉ số động năng, vì E_đ = (3/2)kT). Kết quả 16 lần nhầm v tỉ lệ với T². Kết quả 1,41 lần là √2, ứng với trường hợp nhiệt độ chỉ tăng gấp đôi.\nMẹo: động năng ∝ T, còn tốc độ ∝ √T; tăng nhiệt độ lên 4 lần thì tốc độ tăng 2 lần."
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
    "explanation": "Bước 1: Ba tốc độ đặc trưng của phân tử khí lí tưởng có chung dạng √(a·RT/M) chỉ khác hệ số a: v_p = √(2RT/M) (tốc độ có xác suất lớn nhất), v_tb = √(8RT/(πM)) (tốc độ trung bình), v_rms = √(3RT/M) (tốc độ căn quân phương).\nBước 2: So sánh hệ số dưới căn: 2 < 8/π ≈ 2,55 < 3. Với cùng M và T, căn bậc hai là hàm tăng nên v_p < v_tb < v_rms (tỉ lệ khoảng 1,41 : 1,60 : 1,73, hay 1 : 1,13 : 1,22).\nBước 3: Loại trừ: thứ tự ngược hoặc v_tb nhỏ nhất đều không khớp các hệ số 2 < 2,55 < 3. Ba tốc độ chỉ bằng nhau nếu mọi phân tử cùng tốc độ, trong khi thực tế tốc độ phân bố rộng. Đuôi phân bố về phía tốc độ lớn kéo v_rms (đo theo bình phương) lên cao nhất.\nMẹo: nhớ thứ tự theo hệ số 2 – 8/π – 3, tức p – tb – rms."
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
    "explanation": "Bước 1: Dùng v_rms = √(3RT/M) với M tính theo kg/mol. Đề cho M = 32 g/mol = 0,032 kg/mol, T = 300 K, R = 8,31 J/(mol·K).\nBước 2: 3RT = 3 × 8,31 × 300 = 7479 J/mol. Khi đó v² = 7479/0,032 ≈ 2,337×10⁵ m²/s².\nBước 3: v = √(2,337×10⁵) ≈ 483 m/s.\nKiểm tra: tốc độ phân tử không khí ở nhiệt độ phòng cỡ 500 m/s, và O₂ (32) nặng hơn N₂ (28) nên chậm hơn một chút so với 517 m/s của N₂; 483 m/s là hợp lí.\nLỗi thường gặp: kết quả 684 m/s do dùng M = 16 g/mol (khối lượng nguyên tử O thay vì phân tử O₂). Kết quả 279 m/s do quên hệ số 3 trong căn. Kết quả 15,3 m/s do để M = 32 (g/mol) mà không đổi sang kg/mol.\nMẹo: nhớ đổi M sang kg/mol; chất khí hai nguyên tử thì M gấp đôi nguyên tử."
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
    "explanation": "Bước 1: Cùng nhiệt độ thì v_rms = √(3RT/M) tỉ lệ nghịch với √M. Lập tỉ số, các hằng số triệt tiêu: v_He/v_Ar = √(M_Ar/M_He).\nBước 2: v_He/v_Ar = √(40/4) = √10 ≈ 3,16.\nBước 3: Vậy tốc độ căn quân phương của He lớn hơn của Ar khoảng 3,16 lần.\nKiểm tra: tỉ số khối lượng 10 lần, tốc độ chỉ chênh √10 ≈ 3,16 lần; vì E_đ = ½mv² bằng nhau nên m·v² bằng nhau, m lớn gấp 10 thì v² nhỏ đi 10 lần.\nLỗi thường gặp: kết quả 10 là tỉ số khối lượng, quên lấy căn. Kết quả 0,316 là nghịch đảo (nhầm phân tử nhẹ chạy chậm hơn). Kết quả 1 là tỉ số động năng tịnh tiến trung bình (bằng nhau vì cùng T), không phải tỉ số tốc độ.\nMẹo: nhẹ hơn 10 lần thì nhanh hơn √10 lần; vì vậy He khuếch tán và thoát khỏi lỗ nhỏ nhanh hơn Ar."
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
    "explanation": "Bước 1: Tốc độ trung bình v_tb = √(8RT/(πM)). Đổi M = 28 g/mol = 0,028 kg/mol; T = 300 K; R = 8,31 J/(mol·K).\nBước 2: Tử số 8RT = 8 × 8,31 × 300 = 19 944. Mẫu số πM = 3,1416 × 0,028 ≈ 0,08796. Vậy v² = 19 944/0,08796 ≈ 2,267×10⁵ m²/s².\nBước 3: v = √(2,267×10⁵) ≈ 476 m/s.\nKiểm tra: v_tb phải nằm giữa v_p và v_rms; v_p = √(2RT/M) ≈ 422 m/s và v_rms = √(3RT/M) ≈ 517 m/s, và 422 < 476 < 517.\nLỗi thường gặp: kết quả 517 m/s là v_rms (dùng hệ số 3). Kết quả 422 m/s là v_p (dùng hệ số 2). Kết quả 238 m/s bằng một nửa đáp số đúng, không có cơ sở.\nMẹo: ba tốc độ chỉ khác hệ số 2 – 8/π – 3 dưới dấu căn; nhớ đúng hệ số 8/π cho tốc độ trung bình."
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
    "explanation": "Bước 1: Theo phân bố Maxwell – Boltzmann, các phân tử khí không có cùng tốc độ mà có phân bố trải rộng. Tốc độ v_rms của H₂ cỡ 1,9 km/s chỉ là giá trị đặc trưng, còn luôn có một tỉ lệ nhỏ phân tử có tốc độ lớn hơn nhiều (đuôi phân bố kéo dài, giảm dần nhưng không bằng 0).\nBước 2: Ở tầng khí quyển trên cao, khí loãng, nhiệt độ cao và ít va chạm, phần nhỏ phân tử H₂ có tốc độ vượt 11,2 km/s sẽ thoát vào vũ trụ. Qua hàng tỉ năm, quá trình này lặp đi lặp lại nên hydro mất dần.\nBước 3: Loại trừ: \"tất cả phân tử H₂ có tốc độ đúng bằng v_rms\" mâu thuẫn với phân bố tốc độ. \"Phân tử H₂ đứng yên\" hoặc \"không có động năng\" sai vì khí luôn chuyển động nhiệt.\nLưu ý: với N₂, O₂ nặng hơn nhiều, phần đuôi vượt tốc độ thoát nhỏ đến mức không đáng kể nên chúng được giữ lại.\nMẹo: nhẹ + nóng + loãng thì dễ thoát; Mặt Trăng nhỏ nên giữ được rất ít khí."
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
    "explanation": "Bước 1: Từ p = (1/3)ρ⟨v²⟩ suy ra ⟨v²⟩ = 3p/ρ nên v_rms = √(3p/ρ). Công thức không cần biết khối lượng mol.\nBước 2: ⟨v²⟩ = 3 × 1,013×10⁵/1,29 = 3,039×10⁵/1,29 ≈ 2,356×10⁵ m²/s².\nBước 3: v_rms = √(2,356×10⁵) ≈ 485 m/s.\nKiểm tra: dùng cách khác v = √(3RT/M) với M = 29 g/mol ở 273 K: 3 × 8,31 × 273/0,029 ≈ 2,35×10⁵ nên v ≈ 485 m/s, trùng kết quả.\nLỗi thường gặp: kết quả 2,36×10⁵ m/s chính là ⟨v²⟩ chưa lấy căn bậc hai. Kết quả 280 m/s do quên hệ số 3 (√(p/ρ)). Kết quả 396 m/s do dùng hệ số 2 (√(2p/ρ)), tức tốc độ có xác suất lớn nhất v_p.\nMẹo: v_rms = √(3p/ρ); nhớ lấy căn ở bước cuối."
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
    "explanation": "Bước 1: Cho v_rms = √(3RT/M) bằng tốc độ thoát v = 11,2 km/s, suy ra T = Mv²/(3R). Đổi đơn vị: v = 1,12×10⁴ m/s; M = 4 g/mol = 4×10⁻³ kg/mol.\nBước 2: v² = (1,12×10⁴)² ≈ 1,254×10⁸ m²/s². Tử số: Mv² = 4×10⁻³ × 1,254×10⁸ = 5,02×10⁵. Mẫu số: 3R = 3 × 8,31 = 24,93.\nBước 3: T = 5,02×10⁵/24,93 ≈ 2,0×10⁴ K.\nKiểm tra: nhiệt độ này vượt xa nhiệt độ khí quyển (cỡ 10³ K ở tầng trên cao) nên chỉ phần rất nhỏ ở đuôi phân bố mới đủ nhanh để thoát.\nLỗi thường gặp: kết quả 3,0×10⁴ K do dùng 2R thay vì 3R (tương ứng v_p). Kết quả 2,0×10⁷ K do để M = 4 kg/mol (quên đổi g sang kg). Kết quả 0,02 K do để v = 11,2 m/s (quên đổi km/s sang m/s).\nMẹo: các lỗi đổi đơn vị (g sang kg, km/s sang m/s) làm lệch 10³ hoặc 10⁶ lần, hãy ước lượng bậc độ lớn để phát hiện."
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
    "explanation": "Bước 1: Cùng nhiệt độ thì v_rms ∝ 1/√M; phân tử nhẹ hơn chuyển động nhanh hơn. Tỉ số v(²³⁵UF₆)/v(²³⁸UF₆) = √(M₂₃₈/M₂₃₅) = √(352/349).\nBước 2: 352/349 ≈ 1,00860. Lấy căn bậc hai: √1,00860 ≈ 1,00429.\nBước 3: Tỉ số tốc độ ≈ 1,0043 (lớn hơn 1 vì ²³⁵UF₆ nhẹ hơn).\nKiểm tra: dùng xấp xỉ √(1 + x) ≈ 1 + x/2 với x = 0,0086 cho 1 + 0,0043 = 1,0043, khớp.\nLỗi thường gặp: kết quả 1,0086 quên lấy căn bậc hai. Kết quả 0,9915 là 349/352 (đảo tỉ số và không lấy căn). Kết quả 0,9957 là √(349/352), tức đảo ngược tỉ số cần tính.\nÝ nghĩa: chênh lệch chỉ khoảng 0,4% mỗi lần khuếch tán nên phải qua hàng nghìn tầng màng xốp mới làm giàu đáng kể.\nMẹo: nhẹ hơn thì nhanh hơn, nên tỉ số v_nhẹ/v_nặng luôn lớn hơn 1."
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
    "explanation": "Bước 1: Phương pháp hỗn hợp dựa trên phương trình cân bằng nhiệt: nhiệt lượng toả ra bằng nhiệt lượng thu vào. Phương trình này chỉ đúng khi hệ các chất trong bình là hệ cô lập về nhiệt, tức không trao đổi nhiệt với môi trường.\nBước 2: Nhiệt lượng kế có vỏ cách nhiệt (thường hai lớp, giữa có không khí hoặc xốp) và có nắp đậy, nên hạn chế tối đa sự trao đổi nhiệt giữa các chất bên trong với môi trường bên ngoài.\nBước 3: Loại trừ: nó không làm nước nóng nhanh hơn. Nó không đo khối lượng (đó là việc của cân). Nó không đo trực tiếp nhiệt dung riêng c; c phải được tính gián tiếp từ phương trình cân bằng nhiệt với các số liệu khối lượng và nhiệt độ đo được.\nLưu ý thao tác: quấy nhẹ nước để nhiệt độ đồng đều, đậy nắp và đọc nhiệt kế ngay sau khi đạt cân bằng.\nMẹo: nhiệt lượng kế = bình cách nhiệt giúp phương trình cân bằng nhiệt gần đúng với thực tế."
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
    "explanation": "Bước 1: Khi khối kim loại được đặt trong nước sôi đủ lâu (khoảng 10 phút), vật và nước đạt cân bằng nhiệt với nhau, tức vật có cùng nhiệt độ với nước sôi.\nBước 2: Ở áp suất khí quyển chuẩn nhiệt độ sôi của nước là khoảng 100 °C (hơi thấp hơn một chút ở vùng cao). Vậy nhiệt độ ban đầu của khối kim loại lấy bằng nhiệt độ nước sôi.\nBước 3: Loại trừ: nhiệt độ phòng hay 0 °C là các nhiệt độ không liên quan đến vật vừa lấy ra từ nước sôi. Trung bình cộng của nhiệt độ phòng và nước sôi không có cơ sở vật lí, vì vật không ở trạng thái trung gian nào như thế.\nLưu ý thao tác: cần chuyển vật nhanh sang nhiệt lượng kế để giảm mất nhiệt trên đường đi, vì nhiệt độ thực của vật khi thả vào có thể thấp hơn 100 °C một chút.\nMẹo: đun lâu trong nước sôi rồi chuyển nhanh thì lấy t₁ ≈ nhiệt độ sôi của nước."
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
    "explanation": "Bước 1: Quy ước trong thực hành vật lí: sai số dụng cụ lấy bằng một nửa độ chia nhỏ nhất của thang đo (khi không có thông tin riêng của nhà sản xuất).\nBước 2: Độ chia nhỏ nhất của nhiệt kế là 1 °C nên sai số dụng cụ Δt_dc = 1/2 = 0,5 °C.\nBước 3: Khi tính hiệu nhiệt độ Δt = t₂ − t₁ từ hai lần đọc, sai số của Δt là tổng sai số hai lần: 0,5 + 0,5 = 1 °C.\nLoại trừ: giá trị 1 °C là cả độ chia (và là sai số của hiệu Δt, không phải sai số một lần đọc). Giá trị 0,1 °C là sai số của nhiệt kế có độ chia 0,2 °C. Giá trị 2 °C không có cơ sở.\nKiểm tra: sai số dụng cụ không vượt quá một độ chia nhỏ nhất, và 0,5 °C thoả điều kiện đó.\nMẹo: sai số một lần đọc = ½ độ chia nhỏ nhất; sai số của hiệu hai lần đọc = tổng hai sai số."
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
    "explanation": "Bước 1: Nhiệt toả ra do kim loại hạ từ 100 °C xuống 30 °C. Nhiệt thu vào gồm cả nước và vỏ nhiệt lượng kế bằng nhôm, cùng tăng từ 20 °C lên 30 °C (nhiệt lượng kế cũng nằm trong hệ cân bằng nhiệt).\nBước 2: Q_thu = (0,2 × 4200 + 0,1 × 900) × (30 − 20) = (840 + 90) × 10 = 9300 J. Q_toả = 0,3 × c × (100 − 30) = 21c.\nBước 3: Cho Q_toả = Q_thu: 21c = 9300 nên c = 9300/21 ≈ 443 J/(kg·K).\nKiểm tra: thay ngược 0,3 × 443 × 70 ≈ 9303 J, đúng bằng nhiệt thu; giá trị 443 cùng bậc với sắt (≈ 460).\nLỗi thường gặp: kết quả 400 do bỏ nhiệt dung của nhiệt lượng kế (8400/21). Kết quả 388 do lấy Δt kim loại = 100 − 20 = 80 (9300/24). Kết quả 664 do dùng khối lượng nước 0,2 kg thay cho khối lượng kim loại 0,3 kg (9300/(0,2 × 70)).\nMẹo: gom nhiệt dung của mọi vật thu nhiệt thành một nhóm (m₁c₁ + m₂c₂) rồi nhân với Δt chung."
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
    "explanation": "Bước 1: Công thức tính c từ cân bằng nhiệt: c = Q_thu/(m·Δt_kim loại), trong đó Q_thu = (m_nước·c_nước + C_lk)·Δt_nước và Δt_kim loại = t₁ − t_cb.\nBước 2: Nếu có hao phí nhiệt ra môi trường, nhiệt độ cân bằng đo được t_cb thấp hơn giá trị lí tưởng. Khi đó Δt_nước = t_cb − t_nước nhỏ hơn (Q_thu tính ra nhỏ đi) và Δt_kim loại = t₁ − t_cb lớn hơn.\nBước 3: Tử số Q_thu nhỏ hơn, mẫu số m·Δt_kim loại lớn hơn nên giá trị c tính ra nhỏ hơn giá trị thực.\nLoại trừ: \"lớn hơn\" ngược chiều với phân tích trên. \"Bằng đúng\" chỉ khi không hao phí. \"Không thể dự đoán\" sai vì hao phí nhiệt có chiều tác động xác định lên kết quả.\nCách giảm sai số: dùng nhiệt lượng kế cách nhiệt tốt, thao tác nhanh, đậy nắp và đọc nhiệt độ ngay.\nMẹo: mất nhiệt ra ngoài thì t_cb thấp, c tính ra thiên nhỏ."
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
    "explanation": "Bước 1: Nhiệt lượng cần làm tan đá được tính bằng Q = λm, trong đó m phải là khối lượng phần nước đá thực sự tan ở 0 °C. Đá đang tan có nhiệt độ đúng 0 °C nên không cần thêm nhiệt để đưa đá lên 0 °C.\nBước 2: Lớp nước ở 0 °C bám ngoài viên đá không cần nhiệt nóng chảy, nhưng sẽ bị cân chung với đá. Khi đó m dùng trong công thức lớn hơn khối lượng đá thực tan, làm λ = Q/m tính ra nhỏ hơn giá trị đúng. Vì vậy phải lau khô bằng giấy thấm.\nBước 3: Loại trừ: lau khô không làm đá lạnh hơn 0 °C. Nó không làm thay đổi λ (λ là tính chất của chất, không đổi). Nó cũng không nhằm mục đích làm đá tan nhanh hơn.\nKiểm tra: khối lượng nước đá thực chỉ là phần rắn; phần nước bám ngoài thuộc về nước (ở 0 °C) nên không được tính vào m.\nMẹo: dùng đá đang tan (đúng 0 °C) và lau khô nước bám để tránh sai số hệ thống."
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
    "explanation": "Bước 1: Nhiệt lượng nước nóng toả ra = nhiệt lượng làm tan đá + nhiệt lượng làm nước do đá tan nóng lên từ 0 °C tới 23 °C (nhiệt lượng kế bỏ qua nhiệt dung).\nBước 2: Q_toả = 0,3 × 4200 × (40 − 23) = 21 420 J. Q_thu = 0,05λ + 0,05 × 4200 × 23 = 0,05λ + 4830.\nBước 3: 0,05λ = 21 420 − 4830 = 16 590 nên λ = 16 590/0,05 ≈ 3,32×10⁵ J/kg.\nKiểm tra: gần với giá trị chuẩn λ = 3,34×10⁵ J/kg (sai lệch khoảng 0,6%), chứng tỏ tính đúng.\nLỗi thường gặp: kết quả 4,28×10⁵ bỏ quên phần nước đá tan nóng lên 23 °C (21 420/0,05). Kết quả 2,60×10⁵ do coi nước đá tan nóng lên 40 °C thay vì 23 °C. Kết quả 5,53×10⁴ do chia cho 0,3 kg thay vì 0,05 kg.\nMẹo: nước do đá tan ra cũng phải được làm nóng đến nhiệt độ cân bằng; đừng bỏ giai đoạn thu nhiệt thứ hai."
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
    "explanation": "Bước 1: Nước nóng toả nhiệt; nước lạnh và nhiệt lượng kế cùng thu nhiệt, cả hai tăng từ 20 °C lên 47 °C. Nhiệt dung của nhiệt lượng kế C có đơn vị J/K, khi đó nhiệt nhiệt lượng kế thu = C·Δt.\nBước 2: Q_toả = 0,1 × 4200 × (80 − 47) = 13 860 J. Q_thu của nước lạnh = 0,1 × 4200 × (47 − 20) = 11 340 J.\nBước 3: Phần nhiệt còn lại do nhiệt lượng kế thu: 13 860 − 11 340 = 2520 J = C × (47 − 20) = 27C. Suy ra C = 2520/27 ≈ 93 J/K.\nKiểm tra: ứng với nước có nhiệt dung 0,1 × 4200 = 420 J/K, nhiệt lượng kế có C ≈ 93 J/K (khoảng 22%), hợp lí với bình nhôm nhỏ (khối lượng cỡ 0,1 kg, c = 900 J/kg·K).\nLỗi thường gặp: kết quả 76 J/K do chia cho 33 (Δt của nước nóng). Kết quả 513 J/K do chia nhiệt toả cho 27. Kết quả 42 J/K do chia cho 60 (hiệu nhiệt độ ban đầu 80 − 20).\nMẹo: chia phần nhiệt do nhiệt lượng kế thu cho đúng Δt của nó (từ nhiệt độ đầu 20 °C đến nhiệt độ cân bằng)."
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
    "explanation": "Bước 1: c = Q/(m·Δt) là phép chia nên sai số tương đối cộng lại: δc/c = δm/m + δ(Δt)/Δt (với giả sử Q chính xác, không có sai số).\nBước 2: δm/m = 0,001/0,200 = 0,5%. δ(Δt)/Δt = 1/30 ≈ 3,33%.\nBước 3: δc/c = 0,5% + 3,33% ≈ 3,83% ≈ 3,8%.\nKiểm tra: đại lượng có sai số tương đối lớn nhất (Δt) quyết định kết quả; tổng phải lớn hơn mỗi thành phần và nhỏ hơn hai lần thành phần lớn nhất (7,7%), và 3,8% thoả điều kiện.\nLỗi thường gặp: kết quả 3,3% bỏ sai số của khối lượng. Kết quả 0,5% bỏ sai số của nhiệt độ (đại lượng ảnh hưởng chính). Kết quả 7,7% do nhân đôi tổng.\nNhận xét: sai số của hiệu nhiệt độ thường chiếm ưu thế, vì vậy nên tạo độ chênh lệch nhiệt độ đủ lớn để giảm sai số tương đối của Δt.\nMẹo: tích hoặc thương thì cộng sai số tương đối; tổng hoặc hiệu thì cộng sai số tuyệt đối."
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
    "explanation": "Bước 1: Điện năng tiêu thụ A = UIt với t đổi ra giây. Chỉ 90% điện năng chuyển thành nhiệt có ích cho dầu: Q = 0,9A = mcΔt.\nBước 2: t = 5 phút = 300 s. A = 12 × 5 × 300 = 18 000 J. Q = 0,9 × 18 000 = 16 200 J. Độ tăng nhiệt độ Δt = 40 − 20 = 20 °C.\nBước 3: c = Q/(mΔt) = 16 200/(0,4 × 20) = 16 200/8 = 2025 J/(kg·K).\nKiểm tra: ước lượng c của dầu ăn cỡ 2000 J/kg·K, rất sát 2025; nếu thay ngược Q = 0,4 × 2025 × 20 = 16 200 J, khớp.\nLỗi thường gặp: kết quả 2250 do bỏ qua hiệu suất 90% (18 000/8). Kết quả 2500 do chia cho 0,9 thay vì nhân (2250/0,9). Kết quả 33,75 do quên đổi phút sang giây (dùng t = 5 s, Q = 270 J, chia cho 8).\nMẹo: có hiệu suất thì nhân với năng lượng tiêu thụ; thời gian dùng giây khi dùng công thức UIt."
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
    "explanation": "Bước 1: Công thức đổi thang: T(K) = t(°C) + 273. Thang Kelvin có cùng khoảng chia với thang Celsius nhưng gốc lệch 273 độ, nên số Kelvin luôn lớn hơn số Celsius.\nBước 2: Thay số: T = 87 + 273 = 360 K.\nBước 3: Loại trừ: kết quả 186 K là lấy 273 − 87 (trừ thay vì cộng). Kết quả 87 K là chưa đổi thang, giữ nguyên số Celsius. Kết quả 273 K chỉ là điểm đóng băng của nước (0 °C), không liên quan nước 87 °C.\nKiểm tra: nước sôi 100 °C = 373 K; nước nóng 87 °C thấp hơn nên phải nhỏ hơn 373 K và lớn hơn 273 K, mà 360 K thoả mãn.\nÝ nghĩa: đây là kĩ năng nền cho mọi bài toán chất khí và động cơ nhiệt vì các công thức đều dùng nhiệt độ tuyệt đối.\nMẹo: kết quả Kelvin phải nằm trên 273 K khi nhiệt độ Celsius dương, và đừng bao giờ âm."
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
    "explanation": "Bước 1: Quá trình đoạn nhiệt (xilanh cách nhiệt, nén nhanh) không trao đổi nhiệt với môi trường nên Q = 0. Định luật I: ΔU = Q + A, với A > 0 khi khí nhận công.\nBước 2: Khí nhận công 150 J nên A = +150 J. Khi đó ΔU = 0 + 150 = +150 J.\nBước 3: Nội năng của khí tăng 150 J, nhiệt độ khí tăng.\nKiểm tra: không có nhiệt trao đổi nên mọi năng lượng đi vào khí là do công nén; nội năng tăng đúng bằng công nhận vào, 150 J, khớp.\nLỗi thường gặp: kết quả −150 J do nhầm dấu của A. Kết quả 0 J do nhầm với quá trình đẳng nhiệt (khi đó ΔU = 0 nhưng Q = −A khác 0). Kết quả +300 J do nhân đôi công.\nVí dụ thực tế: khi bơm xe nhanh thân bơm nóng lên vì khí bị nén gần như đoạn nhiệt.\nMẹo: đoạn nhiệt thì ΔU = A; nén thì khí nóng lên, giãn thì khí lạnh đi."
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
    "explanation": "Bước 1: Hiệu suất cực đại của động cơ Carnot: η = 1 − T₂/T₁, trong đó T₁ là nhiệt độ nguồn nóng và T₂ là nhiệt độ nguồn lạnh, đều tính theo Kelvin (đề đã cho sẵn Kelvin).\nBước 2: T₂/T₁ = 300/600 = 0,5 nên η = 1 − 0,5 = 0,5 = 50%.\nBước 3: Động cơ chỉ biến được tối đa một nửa nhiệt nhận vào thành công, nửa còn lại phải toả cho nguồn lạnh.\nKiểm tra: η = (T₁ − T₂)/T₁ = (600 − 300)/600 = 0,5, trùng kết quả.\nLỗi thường gặp: kết quả 200% là T₁/T₂ (hiệu suất không bao giờ vượt quá 100%). Kết quả 100% không thể đạt được vì cần T₂ = 0 K. Kết quả 25% không có cơ sở tính toán.\nMẹo: lấy T lạnh chia T nóng (một số nhỏ hơn 1) rồi lấy 1 trừ đi; hiệu suất luôn nằm trong khoảng 0 – 100%."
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
    "explanation": "Bước 1: Hai giai đoạn: hơi nước ở 100 °C ngưng tụ hoàn toàn thành nước ở 100 °C (nhiệt toả Q₁ = Lm), rồi nước nguội từ 100 °C xuống 20 °C (Q₂ = mcΔt). Nhiệt cần lấy đi bằng tổng hai phần.\nBước 2: Q₁ = 2,26×10⁶ × 0,2 = 4,52×10⁵ J. Q₂ = 0,2 × 4200 × (100 − 20) = 0,2 × 4200 × 80 = 6,72×10⁴ J.\nBước 3: Q = Q₁ + Q₂ = 4,52×10⁵ + 0,672×10⁵ = 5,192×10⁵ J ≈ 5,19×10⁵ J.\nKiểm tra: nhiệt ngưng tụ chiếm khoảng 87% tổng (4,52/5,19), nên tổng chỉ lớn hơn 4,52×10⁵ một chút, hợp lí.\nLỗi thường gặp: kết quả 4,52×10⁵ J bỏ giai đoạn nguội. Kết quả 6,72×10⁴ J bỏ giai đoạn ngưng tụ. Kết quả 3,85×10⁵ J do trừ Q₂ thay vì cộng (4,52 − 0,672).\nMẹo: hơi nước ngưng tụ giải phóng nhiệt rất lớn (L ≫ c·Δt), là phần chiếm đa số."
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
    "explanation": "Bước 1: Độ lớn công của chu trình trên đồ thị p–V bằng diện tích hình giới hạn bởi chu trình. Với hình tam giác, diện tích = ½ × đáy × chiều cao.\nBước 2: Chiều cao theo trục p: (3 − 1)×10⁵ = 2×10⁵ Pa. Đáy theo trục V: (4 − 1) lít = 3×10⁻³ m³ (đổi lít sang m³). Diện tích = ½ × 2×10⁵ × 3×10⁻³ = 300 J.\nBước 3: Độ lớn công của chu trình là 300 J; theo ΔU = 0 sau chu trình, đây cũng là nhiệt lượng ròng khí nhận được (nếu chiều chu trình thuận chiều kim đồng hồ).\nKiểm tra: hình chữ nhật cùng kích thước có diện tích 2×10⁵ × 3×10⁻³ = 600 J, tam giác bằng một nửa là 300 J.\nLỗi thường gặp: kết quả 600 J là diện tích hình chữ nhật (quên hệ số ½). Kết quả 900 J lấy p = 3×10⁵ nhân ΔV. Kết quả 150 J là chia thêm cho 2 lần nữa.\nMẹo: nhớ đổi lít sang m³ và nhớ hệ số ½ cho tam giác."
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
    "explanation": "Bước 1: Khi giãn đẳng áp, công khí sinh ra A' = pΔV. Đổi thể tích: ΔV = 2 lít = 2×10⁻³ m³. Định luật I: ΔU = Q − A' với Q là nhiệt khí nhận được.\nBước 2: A' = 1×10⁵ × 2×10⁻³ = 200 J.\nBước 3: ΔU = Q − A' = 500 − 200 = 300 J. Nội năng khí tăng 300 J.\nKiểm tra: nhiệt nhận được 500 J chia thành hai phần: 200 J biến thành công đẩy pittông và 300 J làm tăng nội năng; 200 + 300 = 500 J, khớp.\nLỗi thường gặp: kết quả 700 J do cộng công sinh ra (500 + 200). Kết quả 200 J nhầm ΔU với công. Kết quả 500 J bỏ qua công khí sinh ra, coi ΔU = Q.\nMẹo: khí sinh công thì A mang dấu âm trong ΔU = Q + A; đừng quên đổi lít sang m³ (1 lít = 10⁻³ m³)."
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
    "explanation": "Bước 1: Tốc độ căn quân phương v_rms = √(3kT/m) = √(3RT/M) tỉ lệ với căn bậc hai của nhiệt độ tuyệt đối T (Kelvin).\nBước 2: v₂/v₁ = √(T₂/T₁) = √(1200/300) = √4 = 2.\nBước 3: Vậy tốc độ căn quân phương tăng gấp 2 lần.\nKiểm tra: động năng E_đ ∝ T tăng 4 lần, mà E_đ = ½mv² nên v² tăng 4 lần, v tăng √4 = 2 lần, nhất quán.\nLỗi thường gặp: kết quả 4 lần là tỉ số nhiệt độ (và cũng là tỉ số động năng), không phải tỉ số tốc độ. Kết quả 16 lần nhầm v ∝ T². Kết quả 1,41 lần ứng với nhiệt độ tăng gấp đôi chứ không phải gấp bốn.\nMẹo: phân biệt \"động năng ∝ T\" và \"tốc độ ∝ √T\"; nhiệt độ tăng gấp bốn thì tốc độ tăng gấp hai."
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
    "explanation": "Bước 1: Kiểm tra đá có tan hết không. Nhiệt cần làm tan hết đá = 0,05 × 3,34×10⁵ = 16 700 J. Nhiệt nước toả tối đa khi hạ xuống 0 °C = 0,2 × 4200 × 40 = 33 600 J. Vì 16 700 J < 33 600 J nên đá tan hết và t > 0 °C.\nBước 2: Cân bằng nhiệt: 16 700 + 0,05 × 4200 × t = 0,2 × 4200 × (40 − t), tức 16 700 + 210t = 33 600 − 840t.\nBước 3: 1050t = 16 900 nên t ≈ 16,1 °C.\nKiểm tra: nhiệt dư sau khi tan đá là 33 600 − 16 700 = 16 900 J, làm nóng 0,25 kg nước nên t = 16 900/(0,25 × 4200) ≈ 16,1 °C, khớp.\nLỗi thường gặp: kết quả 32 °C do bỏ qua nhiệt nóng chảy (0,2 × 40/0,25). Kết quả 20 °C do lấy trung bình cộng 40 và 0. Kết quả 8 °C do chỉ lấy một nửa hiệu nhiệt độ.\nMẹo: luôn kiểm tra đá có tan hết trước; nếu tan hết thì nước và đá ở cùng nhiệt độ cuối t > 0 °C."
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
    "explanation": "Bước 1: Quá trình đẳng tích có ΔV = 0 nên công A = 0. Theo định luật I, Q = ΔU. Với khí lí tưởng đơn nguyên tử, ΔU = (3/2)nRΔT.\nBước 2: ΔT = 400 − 300 = 100 K. ΔU = 1,5 × 2 × 8,31 × 100 = 2493 J ≈ 2,49×10³ J.\nBước 3: Nhiệt lượng khí nhận được là Q ≈ 2,49×10³ J.\nKiểm tra: mỗi mol cần (3/2)R ≈ 12,5 J/(mol·K); hai mol tăng 100 K cần 2 × 12,5 × 100 ≈ 2500 J, khớp.\nLỗi thường gặp: kết quả 1,66×10³ J do quên hệ số 3/2 (nRΔT). Kết quả 4,16×10³ J do dùng hệ số 5/2 (của khí lưỡng nguyên tử hoặc nhiệt đẳng áp). Kết quả 4,99×10³ J do dùng hệ số 3.\nMẹo: khí đơn nguyên tử chỉ có động năng tịnh tiến, bậc tự do 3 nên hệ số 3/2; đẳng tích thì Q = ΔU, đẳng áp thì Q = (5/2)nRΔT."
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
    "explanation": "Bước 1: Dùng v_rms = √(3RT/M) với nhiệt độ tuyệt đối và khối lượng mol đổi sang kg/mol: T = 27 + 273 = 300 K; M = 4 g/mol = 4×10⁻³ kg/mol.\nBước 2: v² = 3 × 8,31 × 300/(4×10⁻³) = 7479/0,004 = 1,87×10⁶ m²/s².\nBước 3: v = √(1,87×10⁶) ≈ 1,37×10³ m/s.\nKiểm tra: nguyên tử He nhẹ hơn O₂ (32 g/mol) 8 lần nên v lớn hơn √8 ≈ 2,83 lần; 483 × 2,83 ≈ 1367 m/s, khớp.\nLỗi thường gặp: kết quả 790 m/s do quên hệ số 3 trong căn (√(RT/M)). Kết quả 410 m/s do dùng T = 27 (độ C) thay vì 300 K. Kết quả 43 m/s do để M = 4 kg/mol (quên đổi đơn vị).\nMẹo: nhớ đổi M sang kg/mol và T sang Kelvin; He rất nhẹ nên nhanh, cỡ 1,4 km/s ở nhiệt độ phòng."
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
    "explanation": "Bước 1: Phương trình Clapeyron – Mendeleev pV = nRT cho R = pV/(nT). Khi p tính bằng Pa và V bằng m³ thì pV có đơn vị Pa·m³ = N/m² · m³ = N·m = J. Vậy R có đơn vị J/(mol·K).\nBước 2: Giá trị tính từ điều kiện tiêu chuẩn: R = 1,013×10⁵ × 22,4×10⁻³/(1 × 273) ≈ 8,31 J/(mol·K).\nBước 3: Loại trừ: 0,082 là R khi p tính bằng atm và V bằng lít (đơn vị L·atm/(mol·K)), không phải J/(mol·K). Số 22,4 là thể tích (lít) của 1 mol khí ở điều kiện tiêu chuẩn, không phải hằng số khí. Giá trị 1,38×10⁻²³ J/K là hằng số Boltzmann k = R/N_A, dùng cho một phân tử chứ không phải một mol.\nKiểm tra: R/N_A = 8,31/(6,02×10²³) ≈ 1,38×10⁻²³ J/K, đúng bằng k.\nMẹo: R = 8,31 (đơn vị SI) hoặc 0,082 (atm, lít); chọn đúng theo đơn vị p và V của đề."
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
    "explanation": "Bước 1: Từ phương trình trạng thái pV = nRT suy ra V = nRT/p. Điều kiện tiêu chuẩn: T = 273 K, p = 1,013×10⁵ Pa, n = 1 mol.\nBước 2: V = 1 × 8,31 × 273/(1,013×10⁵) = 2268,6/(1,013×10⁵) ≈ 2,24×10⁻² m³.\nBước 3: Đổi đơn vị: 1 m³ = 1000 lít nên 2,24×10⁻² m³ = 22,4 lít.\nKiểm tra: đây chính là thể tích mol quen thuộc 22,4 L/mol của chất khí ở điều kiện tiêu chuẩn.\nLỗi thường gặp: kết quả 24,8 lít là thể tích mol ở khoảng 25 °C, 1 atm (dùng T = 298 K), không phải điều kiện tiêu chuẩn. Kết quả 2,24 lít sai một bậc 10 khi đổi m³ sang lít. Kết quả 273 lít là nhầm với giá trị nhiệt độ.\nMẹo: tiêu chuẩn 0 °C thì 22,4 L/mol; 25 °C, 1 bar thì khoảng 24,8 L/mol (đừng nhầm hai điều kiện)."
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
    "explanation": "Bước 1: Từ pV = nRT suy ra p = nRT/V. Đổi nhiệt độ sang Kelvin: T = 27 + 273 = 300 K. Thể tích đã ở m³ (0,05 m³), nên dùng R = 8,31 J/(mol·K).\nBước 2: p = 2 × 8,31 × 300/0,05 = 4986/0,05.\nBước 3: p ≈ 99 720 Pa ≈ 9,97×10⁴ Pa (gần 1 atm).\nKiểm tra: 2 mol khí ở 300 K chiếm 2 × 24,9 L ≈ 50 L = 0,05 m³ ở áp suất khí quyển, nên kết quả gần 10⁵ Pa là hợp lí.\nLỗi thường gặp: kết quả 8,97×10³ Pa do thay T = 27 (độ C) thay vì 300 K. Kết quả 2,49×10⁴ Pa do chia cho n thay vì nhân. Kết quả 99,7 Pa do đổi sai thể tích (dùng V = 50 thay vì 0,05 m³).\nMẹo: luôn đổi T sang K và V sang m³ khi dùng R = 8,31."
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
    "explanation": "Bước 1: Từ pV = nRT suy ra n = pV/(RT). Đổi sang đơn vị SI: p = 2 atm = 2 × 1,013×10⁵ = 2,026×10⁵ Pa; V = 10 lít = 10×10⁻³ = 0,01 m³; T = 27 + 273 = 300 K.\nBước 2: n = 2,026×10⁵ × 0,01/(8,31 × 300) = 2026/2493.\nBước 3: n ≈ 0,813 mol.\nKiểm tra: ở 1 atm, 300 K, 1 mol chiếm khoảng 24,9 L. Khí ở 2 atm nén lại còn khoảng 12,4 L/mol, nên 10 L chứa khoảng 10/12,4 ≈ 0,81 mol, khớp.\nLỗi thường gặp: kết quả 0,406 mol do dùng p = 1 atm thay vì 2 atm. Kết quả 8,13 mol do đổi sai 10 lít = 0,1 m³. Kết quả 0,0813 mol do đổi sai 10 lít = 0,001 m³.\nMẹo: 1 lít = 10⁻³ m³; 1 atm ≈ 10⁵ Pa; đổi đủ ba đại lượng p, V, T trước khi thay số."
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
    "explanation": "Bước 1: Tìm số mol từ phương trình trạng thái n = pV/(RT), sau đó khối lượng m = nM. Đổi đơn vị: V = 5 lít = 5×10⁻³ m³; T = 27 + 273 = 300 K; helium là khí đơn nguyên tử nên M = 4 g/mol.\nBước 2: n = 1,2×10⁵ × 5×10⁻³/(8,31 × 300) = 600/2493 ≈ 0,241 mol.\nBước 3: m = nM = 0,241 × 4 ≈ 0,96 g.\nKiểm tra: ở khoảng 1 atm, 300 K, 1 mol chiếm ≈ 24,9 L; 5 lít ở 1,2 atm ứng với 5 × 1,2/24,9 ≈ 0,24 mol, khớp.\nLỗi thường gặp: kết quả 0,48 g do dùng M = 2 g/mol (coi He là phân tử hai nguyên tử). Kết quả 0,24 g chính là số mol, quên nhân khối lượng mol. Kết quả 3,85 g do dùng M = 16 g/mol.\nMẹo: He, Ne, Ar là khí đơn nguyên tử (M bằng khối lượng nguyên tử); H₂, N₂, O₂ là phân tử hai nguyên tử."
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
    "explanation": "Bước 1: Từ pV = (m/M)RT suy ra khối lượng riêng ρ = m/V = pM/(RT). Cần đổi M = 29 g/mol = 0,029 kg/mol và T = 27 + 273 = 300 K để kết quả ra kg/m³.\nBước 2: ρ = 1,013×10⁵ × 0,029/(8,31 × 300) = 2937,7/2493.\nBước 3: ρ ≈ 1,18 kg/m³.\nKiểm tra: không khí ở nhiệt độ phòng có ρ ≈ 1,2 kg/m³, đúng với kết quả.\nLỗi thường gặp: kết quả 1,29 kg/m³ là khối lượng riêng ở 0 °C (T = 273 K), không phải 27 °C. Kết quả 40,6 kg/m³ là p/(RT) tính bằng mol/m³ (quên nhân M). Kết quả 1,18×10³ do không đổi M sang kg/mol.\nMẹo: nhiệt độ tăng thì khối lượng riêng khí giảm theo ρ ∝ 1/T (ở cùng áp suất); 273 K cho 1,29 và 300 K cho 1,18 (tỉ lệ 273/300)."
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
    "explanation": "Bước 1: Khi thể tích V không đổi, pV = nRT cho p = (nR/V)·T nên đồ thị p theo T là đường thẳng qua gốc toạ độ với hệ số góc k = nR/V. Suy ra n = kV/R.\nBước 2: Đổi V = 20 lít = 0,02 m³. Khi đó n = 83,1 × 0,02/8,31 = 1,662/8,31.\nBước 3: n = 0,2 mol.\nKiểm tra: thay ngược k = nR/V = 0,2 × 8,31/0,02 = 83,1 Pa/K, đúng bằng giá trị đề cho.\nLỗi thường gặp: kết quả 0,02 mol do đổi sai 20 lít = 0,002 m³. Kết quả 2,0 mol do đổi sai 20 lít = 0,2 m³. Kết quả 500 mol do tính n = k/(RV), đảo vị trí V.\nMẹo: hệ số góc đường p–T bằng nR/V, gồm cả n và V nên chỉ cần biết hai trong ba đại lượng để suy ra đại lượng còn lại."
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
    "explanation": "Bước 1: Hai bình cùng loại khí, cùng nhiệt độ T không đổi. Số mol mỗi bình n = pV/(RT) tỉ lệ với pV. Tổng số mol không đổi sau khi nối thông, nên pV sau bằng tổng pV ban đầu của hai bình.\nBước 2: p(V_A + V_B) = p_A·V_A + p_B·V_B, tức p × (2 + 3) = 4×10⁵ × 2 + 1×10⁵ × 3 = 8×10⁵ + 3×10⁵ = 11×10⁵ (Pa·lít).\nBước 3: p = 11×10⁵/5 = 2,2×10⁵ Pa.\nKiểm tra: áp suất chung phải nằm giữa 1×10⁵ và 4×10⁵ Pa, và gần giá trị của bình lớn hơn hơn một chút; 2,2×10⁵ thoả điều kiện.\nLỗi thường gặp: kết quả 2,5×10⁵ Pa là trung bình cộng hai áp suất, bỏ qua thể tích. Kết quả 5,0×10⁵ Pa là tổng hai áp suất. Kết quả 1,1×10⁵ Pa do chia cho 10 (nhầm tổng thể tích).\nMẹo: p_chung = (p₁V₁ + p₂V₂)/(V₁ + V₂) khi T không đổi; đó là \"trung bình có trọng số\" theo thể tích."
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
    "explanation": "Bước 1: Số phân tử trong 1 mol là N_A = 6,02×10²³ và 1 mol khí ở điều kiện tiêu chuẩn chiếm 22,4 lít. Mật độ phân tử n₀ = N_A/V_mol.\nBước 2: Đổi V_mol = 22,4 lít = 22 400 cm³ (1 lít = 1000 cm³). Khi đó n₀ = 6,02×10²³/22 400 ≈ 2,69×10¹⁹ phân tử/cm³.\nBước 3: Kết quả cỡ 2,7×10¹⁹ phân tử/cm³ (hằng số Loschmidt).\nKiểm tra: dùng n = p/(kT) = 1,013×10⁵/(1,38×10⁻²³ × 273) ≈ 2,69×10²⁵ m⁻³ = 2,69×10¹⁹ cm⁻³ (1 m³ = 10⁶ cm³ nên chia 10⁶), trùng kết quả.\nLỗi thường gặp: kết quả 2,7×10²² là số phân tử trong 1 lít. Kết quả 6,0×10²³ là số phân tử trong cả 1 mol. Kết quả 2,7×10¹⁶ do nhầm 1 lít = 10⁶ cm³.\nMẹo: nhớ 1 lít = 1000 cm³ (1 mL = 1 cm³); trong 1 lít khí ở đktc có khoảng 2,7×10²² phân tử."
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
    "explanation": "Bước 1: Theo định luật Dalton, mỗi khí trong hỗn hợp chiếm toàn bộ thể tích bình và gây ra áp suất riêng phần như thể một mình nó có mặt: p_i = n_iRT/V. Đổi đơn vị: V = 10 lít = 0,01 m³; T = 27 + 273 = 300 K.\nBước 2: p(N₂) = 0,2 × 8,31 × 300/0,01 = 498,6/0,01 ≈ 4,99×10⁴ Pa.\nBước 3: Áp suất riêng phần của N₂ khoảng 4,99×10⁴ Pa, chiếm 0,2/0,5 = 40% áp suất tổng.\nKiểm tra: p(O₂) = 0,3 × 8,31 × 300/0,01 ≈ 7,48×10⁴ Pa; tổng 4,99×10⁴ + 7,48×10⁴ ≈ 1,25×10⁵ Pa, bằng áp suất tính cho 0,5 mol.\nLỗi thường gặp: kết quả 7,48×10⁴ Pa là áp suất riêng phần của O₂ (0,3 mol). Kết quả 1,25×10⁵ Pa là áp suất tổng của hỗn hợp (0,5 mol). Kết quả 4,99×10³ Pa do đổi sai thể tích (dùng 0,1 m³).\nMẹo: áp suất riêng phần tỉ lệ thuận với số mol: p_i = x_i·p_tổng."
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
    "explanation": "Bước 1: Định luật Boyle – Mariotte áp dụng cho một lượng khí xác định ở nhiệt độ không đổi (quá trình đẳng nhiệt): p₁V₁ = p₂V₂, tức pV = hằng số. Vậy áp suất tỉ lệ nghịch với thể tích.\nBước 2: Giải thích vi mô: nén khí thì thể tích giảm, mật độ phân tử tăng, số va chạm lên thành bình tăng nên áp suất tăng; nhiệt độ không đổi nên tốc độ trung bình của phân tử không đổi.\nBước 3: Loại trừ: \"áp suất tỉ lệ thuận với thể tích\" sai chiều, vì nén khí thì p tăng chứ không giảm. \"Áp suất tỉ lệ thuận với nhiệt độ tuyệt đối\" là định luật Charles (quá trình đẳng tích). \"Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối\" là định luật Gay-Lussac (quá trình đẳng áp).\nMẹo: Boyle – đẳng nhiệt – pV không đổi; Charles – đẳng tích – p/T không đổi; Gay-Lussac – đẳng áp – V/T không đổi."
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
    "explanation": "Bước 1: Quá trình đẳng nhiệt có pV = hằng số C nên p = C/V; đây là hàm nghịch biến của V. Đồ thị trong hệ toạ độ (V, p) là một nhánh hypebol.\nBước 2: Hypebol nằm trong góc phần tư thứ nhất (V > 0, p > 0). Nhiệt độ càng cao thì C = nRT càng lớn, nhánh hypebol càng xa gốc toạ độ.\nBước 3: Loại trừ: đường thẳng qua gốc toạ độ là đồ thị đẳng tích trong hệ (T, p) hoặc đẳng áp trong hệ (T, V), không phải đẳng nhiệt trong hệ (V, p). Đường thẳng song song trục V ứng với p không đổi (đẳng áp). Đường tròn tâm ở gốc toạ độ không ứng với quan hệ nào của pV = hằng số.\nKiểm tra: lấy hai điểm (2 lít; 3 atm) và (3 lít; 2 atm) có cùng pV = 6, nối bằng đường cong lồi chứ không phải đường thẳng.\nMẹo: đẳng nhiệt luôn là hypebol trong (V, p) và là đường thẳng ngang trong (V, pV)."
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
    "explanation": "Bước 1: Nén chậm nên nhiệt độ không đổi, áp dụng định luật Boyle – Mariotte: p₁V₁ = p₂V₂.\nBước 2: p₂ = p₁V₁/V₂ = 1 × 6/2 = 3 atm.\nBước 3: Thể tích giảm 3 lần thì áp suất tăng 3 lần, vậy áp suất khí là 3 atm.\nKiểm tra: p₂V₂ = 3 × 2 = 6 atm·lít = p₁V₁ = 1 × 6, khớp. Hai vế dùng cùng một đơn vị (atm và lít) nên không cần đổi sang Pa và m³.\nLỗi thường gặp: kết quả 1/3 atm do đảo tỉ số (V₂/V₁ thay vì V₁/V₂). Kết quả 12 atm do nhân p₁ với cả hai thể tích. Kết quả 4 atm do lấy hiệu thể tích (6 − 2).\nMẹo: đẳng nhiệt thì p và V tỉ lệ nghịch; thể tích đổi bao nhiêu lần thì áp suất đổi nghịch bấy nhiêu lần."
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
    "explanation": "Bước 1: Quy toàn bộ lượng khí (khí có sẵn trong ruột xe và khí bơm thêm) về cùng áp suất 1 atm, nhiệt độ không đổi, rồi dùng định luật Boyle – Mariotte p₁V₁ = p₂V₂ để tính áp suất khi nén vào thể tích 2 lít.\nBước 2: Thể tích khí ở 1 atm: V₁ = 2 + 20 × 0,15 = 2 + 3 = 5 lít. Thể tích cuối V₂ = 2 lít.\nBước 3: p₂ = p₁V₁/V₂ = 1 × 5/2 = 2,5 atm.\nKiểm tra: lượng khí tăng từ 2 lít lên 5 lít (ở 1 atm), tức gấp 2,5 lần; thể tích ruột không đổi nên áp suất cũng gấp 2,5 lần.\nLỗi thường gặp: kết quả 1,5 atm do quên khí có sẵn trong ruột (chỉ lấy 3/2). Kết quả 4,0 atm do lấy 1 + 20 × 0,15. Kết quả 5,0 atm do coi 5 lít chính là 5 atm, không chia cho thể tích ruột 2 lít.\nMẹo: bài bơm khí nhiều lần, tổng số mol là tổng pV của từng phần chia cho thể tích bình."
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
    "explanation": "Bước 1: Áp suất ở đáy hồ: p₁ = p₀ + ρgh = 1,0×10⁵ + 1000 × 10 × 10 = 2,0×10⁵ Pa. Áp suất ở mặt nước p₂ = p₀ = 1,0×10⁵ Pa. Nhiệt độ không đổi nên dùng Boyle – Mariotte p₁V₁ = p₂V₂.\nBước 2: V₂/V₁ = p₁/p₂ = 2,0×10⁵/1,0×10⁵ = 2.\nBước 3: Thể tích bọt khí khi lên mặt hồ tăng gấp 2 lần so với ở đáy.\nKiểm tra: cột nước 10 m gây áp suất ρgh = 10⁵ Pa, tương đương thêm 1 atm; áp suất ở đáy bằng 2 atm nên khi lên mặt (1 atm) thể tích phải gấp đôi.\nLỗi thường gặp: kết quả \"giữ nguyên\" bỏ qua ảnh hưởng của áp suất thuỷ tĩnh. Kết quả \"giảm một nửa\" đảo tỉ số. Kết quả \"tăng 11 lần\" do coi 10 m nước tương đương 10 atm (thực tế cứ khoảng 10 m nước thêm 1 atm).\nMẹo: lặn sâu cứ 10 m thì áp suất tăng thêm 1 atm; thợ lặn không được nín thở lúc lên vì phổi giãn nở."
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
    "explanation": "Bước 1: Khi ống nằm ngang, khí bị nhốt có áp suất bằng áp suất khí quyển p₁ = 76 cmHg và chiều dài cột khí l₁ = 20 cm (tiết diện ống đều nên thể tích tỉ lệ với chiều dài). Nhiệt độ không đổi nên dùng p₁l₁ = p₂l₂.\nBước 2: Dựng ống thẳng đứng, đầu hở hướng lên: cột thuỷ ngân nằm trên cột khí và đè xuống, nên p₂ = p₀ + h = 76 + 10 = 86 cmHg.\nBước 3: l₂ = p₁l₁/p₂ = 76 × 20/86 = 1520/86 ≈ 17,7 cm (cột khí bị nén ngắn lại).\nKiểm tra: áp suất khí tăng từ 76 lên 86 cmHg nên chiều dài phải giảm, mà 17,7 < 20; p₂l₂ = 86 × 17,7 ≈ 1522 ≈ 76 × 20, khớp.\nLỗi thường gặp: kết quả 23,0 cm ứng với trường hợp đầu hở hướng xuống (p₂ = 76 − 10 = 66 cmHg). Kết quả 20 cm bỏ qua ảnh hưởng của cột thuỷ ngân. Kết quả 10 cm chỉ là chiều dài cột thuỷ ngân.\nMẹo: đầu hở hướng lên thì cộng h; hướng xuống thì trừ h; ống nằm ngang thì không cộng không trừ."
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
    "explanation": "Bước 1: Các điểm cùng nằm trên một đường đẳng nhiệt của một lượng khí xác định thì có cùng tích pV (định luật Boyle – Mariotte, pV = nRT = hằng số khi T không đổi).\nBước 2: Tại A: pV = 3 × 2 = 6 atm·lít. Kiểm tra từng điểm: (3 lít; 2 atm) cho pV = 6, đúng; (4 lít; 2 atm) cho 8; (1 lít; 4 atm) cho 4; (6 lít; 2 atm) cho 12.\nBước 3: Chỉ điểm (3 lít; 2 atm) có pV = 6 nên nằm trên cùng đường đẳng nhiệt với A; các điểm còn lại thuộc các đường đẳng nhiệt khác (8, 4 và 12 atm·lít).\nKiểm tra: từ A sang điểm đó, V tăng 1,5 lần (2 → 3) thì p giảm 1,5 lần (3 → 2), đúng tỉ lệ nghịch.\nMẹo: không cần vẽ đồ thị, chỉ cần tính tích p × V của từng điểm; điểm nào có tích bằng 6 thì đúng."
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
    "explanation": "Bước 1: Nhiệt độ không đổi nên dùng Boyle – Mariotte: quy khối lượng khí về áp suất 1 atm. Khí trong bình lúc đầu tương ứng V = 5 × 20 = 100 lít (ở 1 atm). Khi áp suất bình còn 1 atm, khí còn lại trong bình tương ứng 1 × 20 = 20 lít (ở 1 atm).\nBước 2: Lượng khí dùng được để bơm bóng: 100 − 20 = 80 lít (ở áp suất 1 atm).\nBước 3: Mỗi quả bóng chứa 2 lít ở 1 atm nên số quả = 80/2 = 40 quả.\nKiểm tra: mỗi quả dùng 2 lít khí ở 1 atm; 40 quả dùng 80 lít, cộng 20 lít còn lại trong bình bằng 100 lít, đúng bằng lượng ban đầu.\nLỗi thường gặp: kết quả 50 quả do cho rằng dùng hết 100 lít khí (quên khí còn lại trong bình). Kết quả 80 quả do quên chia cho thể tích mỗi quả. Kết quả 20 quả do chỉ dùng thể tích bình.\nMẹo: quy mọi thứ về cùng áp suất 1 atm, sau đó lấy lượng khí còn lại trừ đi phần khí dư."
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
    "explanation": "Bước 1: Khối lượng m không đổi nên khối lượng riêng ρ = m/V tỉ lệ nghịch với thể tích: V₂/V₁ = ρ₁/ρ₂. Đề cho ρ₂ = ρ₁ + 25% = 1,25ρ₁.\nBước 2: V₂/V₁ = 1/1,25 = 0,8, tức V₂ = 0,8V₁.\nBước 3: Thể tích giảm: (V₁ − V₂)/V₁ = 1 − 0,8 = 0,2 = 20%.\nKiểm tra: thể tích còn 0,8V₁ thì ρ₂ = m/(0,8V₁) = 1,25ρ₁, đúng với đề (tăng 25%).\nLỗi thường gặp: kết quả 25% là cái bẫy \"khối lượng riêng tăng bao nhiêu phần trăm thì thể tích giảm bấy nhiêu\". Kết quả 80% là tỉ số V₂/V₁, không phải phần trăm giảm. Kết quả 12,5% không có cơ sở.\nLưu ý: quá trình đẳng nhiệt có p ∝ 1/V ∝ ρ nên áp suất cũng tăng 25%.\nMẹo: tăng 25% = nhân 1,25 = 5/4; nghịch đảo 4/5 = 0,8, nên giảm 20%."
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
    "explanation": "Bước 1: Theo định luật Boyle – Mariotte, ở nhiệt độ không đổi tích pV phải là hằng số. Lần đo nào có pV lệch nhiều so với các lần còn lại thì khả năng sai nhiều nhất.\nBước 2: Tính pV từng lần: 30 × 1,00 = 30; 20 × 1,50 = 30; 15 × 2,00 = 30; 12 × 2,80 = 33,6; 10 × 3,00 = 30 (đơn vị cm³·atm).\nBước 3: Bốn lần đều cho pV = 30, riêng lần 4 cho 33,6, lệch (33,6 − 30)/30 = 12%. Vì vậy lần 4 (12 cm³; 2,80 atm) là số liệu bất thường.\nKiểm tra: với p = 2,80 atm thì thể tích đúng phải là 30/2,80 ≈ 10,7 cm³, chứ không phải 12 cm³ (hoặc có thể do khí nóng lên khi nén quá nhanh làm pV tăng).\nLoại trừ: lần 2, 3 và 5 đều cho pV = 30, phù hợp định luật nên không phải lần sai.\nMẹo: bài đánh giá số liệu thí nghiệm thì tính tích hoặc thương phải không đổi rồi so sánh các lần đo."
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
    "explanation": "Bước 1: Quá trình đẳng tích của một lượng khí xác định (V không đổi): p₁/T₁ = p₂/T₂, hay p/T = hằng số, trong đó T là nhiệt độ tuyệt đối (K). Áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.\nBước 2: Giải thích vi mô: nhiệt độ tăng thì động năng của phân tử tăng nên va chạm vào thành bình mạnh hơn và nhiều hơn; thể tích không đổi nên áp suất tăng theo.\nBước 3: Loại trừ: \"pT = hằng số\" là tỉ lệ nghịch, sai chiều (nung nóng thì p tăng chứ không giảm). \"p/V = hằng số\" không đúng vì V không đổi mà p vẫn thay đổi theo T. \"p·T² = hằng số\" không có cơ sở vật lí.\nKiểm tra: 1 atm ở 300 K nung đến 600 K thì p/T = 1/300 = 2/600, nhất quán với p/T = hằng số.\nMẹo: nhớ cặp đại lượng không đổi: V không đổi thì p/T không đổi; nhiệt độ luôn tính bằng Kelvin."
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
    "explanation": "Bước 1: Từ p/T = hằng số (đẳng tích) suy ra p = hằng số × T. Quan hệ p theo T là hàm bậc nhất đi qua gốc, nên đồ thị trong hệ (T, p) với T tính bằng Kelvin là đường thẳng có đường kéo dài đi qua gốc toạ độ.\nBước 2: Chú ý: đồ thị thực chỉ vẽ phần T > 0, đường kéo dài chạm gốc ứng với 0 K, vì không thể làm lạnh khí tới 0 K (và ở nhiệt độ rất thấp khí hoá lỏng nên mô hình khí lí tưởng không còn đúng).\nBước 3: Loại trừ: hypebol là đồ thị đẳng nhiệt trong hệ (V, p). Đường thẳng song song trục T ứng với p không đổi (đẳng áp). Đường thẳng song song trục p ứng với T không đổi (đẳng nhiệt).\nKiểm tra: nếu vẽ theo nhiệt độ Celsius thì đường thẳng cắt trục t tại −273 °C, không qua gốc (đây là điểm khác biệt khi dùng thang Celsius).\nMẹo: đường thẳng qua gốc trong (T, p) là đẳng tích; trong (T, V) là đẳng áp."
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
    "explanation": "Bước 1: Bình kín nên thể tích không đổi, số mol không đổi: đây là quá trình đẳng tích, p₁/T₁ = p₂/T₂ với T tính bằng Kelvin (đề đã cho sẵn Kelvin).\nBước 2: p₂ = p₁T₂/T₁ = 1 × 600/300 = 2 atm.\nBước 3: Nhiệt độ tuyệt đối tăng gấp đôi thì áp suất tăng gấp đôi, vậy p = 2 atm.\nKiểm tra: p₂/T₂ = 2/600 = 1/300 = p₁/T₁, khớp.\nLỗi thường gặp: kết quả 0,5 atm do đảo tỉ số (T₁/T₂). Kết quả 1 atm do quên rằng áp suất phụ thuộc nhiệt độ khi thể tích không đổi. Kết quả 4 atm do bình phương tỉ số (nhầm p ∝ T²).\nMẹo: đẳng tích thì p tỉ lệ thuận với T: T tăng bao nhiêu lần thì p tăng bấy nhiêu lần."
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
    "explanation": "Bước 1: Thể tích lốp không đổi nên dùng định luật đẳng tích p₁/T₁ = p₂/T₂, với T tính bằng Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 57 + 273 = 330 K.\nBước 2: p₂ = p₁T₂/T₁ = 2,0 × 330/300 = 2,0 × 1,1.\nBước 3: p₂ = 2,2 atm.\nKiểm tra: nhiệt độ Kelvin tăng 10% (300 → 330) nên áp suất tăng 10%, từ 2,0 lên 2,2 atm.\nLỗi thường gặp: kết quả 4,2 atm do dùng tỉ số độ Celsius 57/27 ≈ 2,1. Kết quả 1,8 atm do đảo tỉ số (2,0 × 300/330). Kết quả 2,0 atm bỏ qua ảnh hưởng của nhiệt độ.\nỨng dụng: không nên bơm lốp quá căng vào buổi sáng mát vì khi xe chạy nóng lên áp suất sẽ tăng thêm.\nMẹo: độ tăng nhiệt độ 30 °C chỉ là 30 K, nhưng phải cộng 273 vào từng nhiệt độ trước khi lập tỉ số."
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
    "explanation": "Bước 1: Nhiệt kế khí có thể tích không đổi nên áp dụng p₁/T₁ = p₂/T₂, suy ra T₂ = T₁ × p₂/p₁. Nhiệt độ nước đá đang tan là T₁ = 273 K.\nBước 2: T₂ = 273 × 1,25×10⁵/1,00×10⁵ = 273 × 1,25 = 341,25 K.\nBước 3: Đổi sang độ Celsius: t = 341,25 − 273 ≈ 68 °C.\nKiểm tra: áp suất tăng 25% nên nhiệt độ Kelvin tăng 25% (273 → 341), tức tăng 68 K; nước đá ở 0 °C cộng 68 độ được 68 °C.\nLỗi thường gặp: kết quả 341 °C do quên đổi từ Kelvin sang Celsius. Kết quả −55 °C do chia thay vì nhân (273/1,25 ≈ 218 K). Kết quả 25 °C không có cơ sở tính toán.\nMẹo: nhiệt kế khí đo nhiệt độ qua tỉ số áp suất (đẳng tích); đọc đề xem câu hỏi là K hay °C để đổi cuối bài."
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
    "explanation": "Bước 1: Thể tích bình không đổi nên áp dụng định luật đẳng tích p₁/T₁ = p₂/T₂. Cần tìm T₂ tại áp suất giới hạn 20 atm: T₂ = T₁ × p₂/p₁. Đổi T₁ = 27 + 273 = 300 K.\nBước 2: T₂ = 300 × 20/8 = 300 × 2,5 = 750 K.\nBước 3: Đổi về độ Celsius: t₂ = 750 − 273 = 477 °C.\nKiểm tra: áp suất gấp 2,5 lần thì nhiệt độ Kelvin gấp 2,5 lần: 300 × 2,5 = 750 K, đúng.\nLỗi thường gặp: kết quả 750 °C do quên đổi K sang °C. Kết quả 67,5 °C do nhân 27 °C với 2,5 (dùng độ C trong tỉ lệ). Kết quả 327 °C ứng với T = 600 K (tăng gấp đôi), khi đó áp suất mới chỉ 16 atm.\nLưu ý thực tế: bình luôn cần hệ số an toàn nên phải tránh xa lửa, không để gần 477 °C.\nMẹo: lập tỉ lệ bằng Kelvin, đổi về Celsius ở bước cuối cùng."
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
    "explanation": "Bước 1: Bình kín và cứng nên thể tích gần như không đổi, số mol khí không đổi: quá trình đẳng tích. Theo định luật Charles p/T = hằng số.\nBước 2: Khi nhiệt độ tăng thì áp suất tăng tỉ lệ thuận. Nếu áp suất vượt giới hạn chịu đựng của vỏ bình thì bình bị nổ (ví dụ bình xịt, bình gas phơi nắng hoặc gần lửa).\nBước 3: Loại trừ: \"khí tự biến mất khi nóng\" sai vì khối lượng khí không đổi trong bình kín. \"Thể tích bình giảm rất nhiều\" sai vì bình còn nở ra rất ít khi nóng. \"Khối lượng khí tăng\" sai vì không có khí nào đi vào bình.\nKiểm tra: ví dụ bình ở 300 K, 8 atm khi nung đến 600 K thì áp suất lên 16 atm theo p/T = hằng số, có thể vượt giới hạn của bình.\nMẹo: bình kín cứng + nhiệt độ tăng = áp suất tăng; hãy để các bình khí nén ở nơi thoáng mát."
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
    "explanation": "Bước 1: Thể tích không đổi nên p/T = hằng số: (p₁ + Δp)/(T₁ + ΔT) = p₁/T₁. Khai triển và rút gọn được Δp/ΔT = p₁/T₁, suy ra T₁ = p₁ΔT/Δp.\nBước 2: T₁ = 2 × 30/0,2 = 60/0,2 = 300 K.\nBước 3: Đổi sang độ Celsius: t₁ = 300 − 273 = 27 °C.\nKiểm tra: p₂ = 2,2 atm, T₂ = 330 K nên p₂/T₂ = 2,2/330 = 1/150 và p₁/T₁ = 2/300 = 1/150, trùng khớp.\nLỗi thường gặp: kết quả 300 °C do quên đổi K sang °C. Kết quả −270 °C do tính T₁ = Δp·ΔT/p₁ = 3 K (đảo công thức). Kết quả 57 °C là nhiệt độ sau khi tăng (27 + 30).\nMẹo: độ tăng tương đối bằng nhau Δp/p = ΔT/T; ở đây 0,2/2 = 10% = 30/T nên T = 300 K."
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
    "explanation": "Bước 1: Đường đẳng tích trong hệ (T, p) là p = (nR/V)·T nên có hệ số góc k = nR/V. Với cùng lượng khí (n và R như nhau), V = nR/k, tức V tỉ lệ nghịch với hệ số góc k.\nBước 2: V₁/V₂ = k₂/k₁ = 100/200 = 1/2.\nBước 3: Vậy thể tích ứng với đường 1 bằng một nửa thể tích ứng với đường 2: đường dốc hơn ứng với thể tích nhỏ hơn.\nKiểm tra: ở cùng nhiệt độ, thể tích nhỏ hơn thì áp suất lớn hơn nên đường có thể tích nhỏ nằm cao hơn, tức dốc hơn; phù hợp k₁ = 200 > k₂ = 100.\nLỗi thường gặp: kết quả 2 là tỉ số hệ số góc k₁/k₂ (quên rằng V tỉ lệ nghịch với k). Kết quả 1/4 do bình phương tỉ số. Kết quả 1 chỉ đúng nếu hai đường trùng nhau.\nMẹo: trong (T, p): đường dốc hơn ↔ V nhỏ hơn; trong (T, V) đẳng áp: đường dốc hơn ↔ p nhỏ hơn."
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
    "explanation": "Bước 1: Bình hở thông với khí quyển nên áp suất p không đổi, thể tích bình V không đổi. Từ pV = nRT suy ra nT = pV/R = hằng số, tức n₁T₁ = n₂T₂ và n₂/n₁ = T₁/T₂ (T tính bằng Kelvin).\nBước 2: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K. Vậy n₂/n₁ = 300/400 = 0,75.\nBước 3: Lượng không khí còn lại trong bình là 75% nên phần đã thoát ra là 100% − 75% = 25%.\nKiểm tra: nếu cho không khí giãn tự do ở áp suất không đổi thì thể tích tăng lên V₂ = V × 400/300 = 1,333V, phần ra ngoài là 0,333V trên tổng 1,333V, bằng 25%.\nLỗi thường gặp: kết quả 75% là phần còn lại, không phải phần thoát ra. Kết quả 33,3% là (T₂ − T₁)/T₁ = 100/300, độ tăng tương đối của nhiệt độ. Kết quả 78,7% do dùng độ Celsius (1 − 27/127).\nMẹo: nhiệt độ tăng thì số mol còn trong bình giảm theo n ∝ 1/T; luôn dùng Kelvin."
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
    "explanation": "Bước 1: Quá trình đẳng áp (p không đổi) của một lượng khí xác định tuân theo định luật Gay-Lussac: V₁/T₁ = V₂/T₂, hay V/T = hằng số, với T là nhiệt độ tuyệt đối (K). Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.\nBước 2: Giải thích vi mô: nhiệt độ tăng thì phân tử chuyển động nhanh hơn, va chạm vào thành mạnh hơn; để áp suất không đổi, thể tích phải tăng (khí dãn nở đẩy pittông).\nBước 3: Loại trừ: \"VT = hằng số\" là tỉ lệ nghịch, sai chiều. \"V/p = hằng số\" không đúng vì p không đổi nhưng V vẫn thay đổi theo T. \"V·T² = hằng số\" không có cơ sở vật lí.\nKiểm tra: 2 lít ở 300 K, nung đến 450 K thì V = 3 lít; V/T = 2/300 = 3/450 = 1/150, nhất quán.\nMẹo: cặp không đổi: p không đổi thì V/T không đổi; T không đổi thì pV không đổi; V không đổi thì p/T không đổi."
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
    "explanation": "Bước 1: Pittông tự do nên áp suất khí không đổi: quá trình đẳng áp, V₁/T₁ = V₂/T₂, với T tính bằng Kelvin (đề đã cho Kelvin).\nBước 2: V₂ = V₁T₂/T₁ = 2 × 450/300 = 2 × 1,5.\nBước 3: V₂ = 3 lít.\nKiểm tra: nhiệt độ tuyệt đối tăng 1,5 lần nên thể tích tăng 1,5 lần (2 → 3 lít); V₂/T₂ = 3/450 = 1/150 = V₁/T₁.\nLỗi thường gặp: kết quả 1,33 lít do đảo tỉ số nhiệt độ (2 × 300/450). Kết quả 2 lít bỏ qua sự dãn nở. Kết quả 13,1 lít do dùng độ Celsius (450 K = 177 °C, rồi lấy 2 × 177/27).\nMẹo: nóng thì nở, lạnh thì co (ở áp suất không đổi); dùng Kelvin cho mọi tỉ số."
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
    "explanation": "Bước 1: Từ V/T = hằng số suy ra V = (hằng số)·T. Hàm bậc nhất không có số hạng tự do nên đồ thị V theo T là đường thẳng có đường kéo dài đi qua gốc toạ độ (không vẽ phần T < 0 và không thể làm lạnh khí tới 0 K).\nBước 2: Hệ số góc của đường là nR/p. Vì vậy áp suất càng nhỏ thì đường càng dốc.\nBước 3: Loại trừ: hypebol là đồ thị đẳng nhiệt trong hệ (V, p). Đường thẳng song song trục T ứng với V không đổi (đẳng tích trong hệ (T, V)), không phải đẳng áp. Với khí lí tưởng, không có quá trình nào cho đường tròn trong hệ (T, V).\nKiểm tra: lấy hai điểm (300 K; 2 lít) và (450 K; 3 lít), tỉ số V/T = 1/150 như nhau nên cùng nằm trên một đường thẳng qua gốc.\nMẹo: đường thẳng qua gốc trong (T, V) là đẳng áp; trong (T, p) là đẳng tích."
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
    "explanation": "Bước 1: Pittông chuyển động tự do nên áp suất khí không đổi (đẳng áp). Tiết diện xilanh không đổi nên thể tích tỉ lệ với chiều cao cột khí: V₁/T₁ = V₂/T₂ trở thành h₁/T₁ = h₂/T₂ (T tính bằng Kelvin).\nBước 2: T₁ = 27 + 273 = 300 K; T₂ = 87 + 273 = 360 K. Khi đó h₂ = h₁T₂/T₁ = 20 × 360/300 = 20 × 1,2.\nBước 3: h₂ = 24 cm.\nKiểm tra: nhiệt độ tuyệt đối tăng 20% (300 → 360) nên chiều cao tăng 20% (20 → 24 cm).\nLỗi thường gặp: kết quả 20 cm bỏ qua sự dãn nở. Kết quả 64,4 cm do dùng độ Celsius (20 × 87/27). Kết quả 6,2 cm do đảo tỉ số và dùng độ Celsius (20 × 27/87).\nMẹo: mọi tỉ số trong định luật chất khí phải dùng nhiệt độ Kelvin."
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
    "explanation": "Bước 1: Áp suất trong bóng bằng áp suất khí quyển không đổi nên quá trình đẳng áp: V₁/T₁ = V₂/T₂. Đổi sang Kelvin: T₁ = 27 + 273 = 300 K; T₂ = −3 + 273 = 270 K.\nBước 2: V₂ = V₁T₂/T₁ = 2,0 × 270/300 = 2,0 × 0,9.\nBước 3: V₂ = 1,8 lít (bóng xẹp đi 10%).\nKiểm tra: nhiệt độ tuyệt đối giảm 10% (300 → 270) nên thể tích cũng giảm 10%, từ 2,0 xuống 1,8 lít.\nLỗi thường gặp: kết quả 2,2 lít sai chiều (nhầm khí giãn khi lạnh). Kết quả 2,0 lít bỏ qua ảnh hưởng của nhiệt độ. Kết quả 1,62 lít do áp dụng hệ số 0,9 hai lần (2,0 × 0,9 × 0,9).\nỨng dụng: quả bóng bay xẹp đi khi mang từ phòng ấm ra ngoài trời lạnh chính là hiệu ứng này.\nMẹo: nhiệt độ âm Celsius vẫn cộng 273 bình thường; luôn dương trong Kelvin."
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
    "explanation": "Bước 1: Đẳng áp: V₂/V₁ = T₂/T₁ với T tính bằng Kelvin. Đề cho V₂ = 2V₁ nên T₂ = 2T₁.\nBước 2: T₁ = 27 + 273 = 300 K nên T₂ = 600 K.\nBước 3: Đổi lại độ Celsius: t₂ = 600 − 273 = 327 °C.\nKiểm tra: V₂/T₂ = 2V₁/600 = V₁/300 = V₁/T₁, nhất quán với định luật Gay-Lussac.\nLỗi thường gặp: kết quả 54 °C do nhân đôi nhiệt độ Celsius (27 × 2) — sai vì tỉ lệ chỉ đúng với nhiệt độ Kelvin. Kết quả 600 °C do quên đổi từ Kelvin sang Celsius. Kết quả 300 °C là nhiệt độ ban đầu tính theo Kelvin, không phải nhiệt độ cuối.\nMẹo: gấp đôi thể tích ở áp suất không đổi nghĩa là gấp đôi nhiệt độ Kelvin, rồi trừ 273 để ra Celsius."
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
    "explanation": "Bước 1: Công khí sinh ra trong quá trình đẳng áp A' = pΔV. Từ pV₁ = nRT₁ và pV₂ = nRT₂ (cùng p) suy ra pΔV = nRΔT.\nBước 2: A' = 1 × 8,31 × 50 = 415,5 J ≈ 416 J.\nBước 3: Công đẳng áp chỉ cần biết n và ΔT, không cần biết p hay V riêng lẻ.\nKiểm tra: với n = 1 mol và ΔT = 1 K thì công là R = 8,31 J; vậy 50 K thì 50 × 8,31 = 415,5 J, khớp.\nLỗi thường gặp: kết quả 623 J là (3/2)nRΔT, tức độ biến thiên nội năng của khí đơn nguyên tử chứ không phải công. Kết quả 1039 J là (5/2)nRΔT, tức nhiệt lượng Q = ΔU + A' của khí đơn nguyên tử. Kết quả 208 J do lấy một nửa (hệ số ½ không có trong công thức).\nMẹo: công đẳng áp = nRΔT; nhiệt lượng khí đơn nguyên tử đẳng áp = (5/2)nRΔT."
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
    "explanation": "Bước 1: Áp suất khí không đổi (bằng áp suất khí quyển) nên quá trình đẳng áp: l₁/T₁ = l₂/T₂ (tiết diện ống đều nên thể tích tỉ lệ với chiều dài cột khí). T₁ = 273 K; T₂ = 373 K.\nBước 2: l₂ = l₁T₂/T₁ = 20 × 373/273 ≈ 27,33 cm.\nBước 3: Độ dịch chuyển của giọt thuỷ ngân = l₂ − l₁ = 27,33 − 20 ≈ 7,3 cm.\nKiểm tra: mỗi độ tăng 1 K làm cột khí dài thêm 20/273 ≈ 0,0733 cm; tăng 100 K thì dài thêm khoảng 7,33 cm, khớp.\nLỗi thường gặp: kết quả 27,3 cm là chiều dài cột khí sau cùng, chưa trừ chiều dài ban đầu. Kết quả 5,4 cm do chia cho 373 (20 × 100/373). Kết quả 100 cm do lấy nhầm độ chênh nhiệt độ làm chiều dài.\nMẹo: độ dịch = l₁ × (ΔT/T₁) = 20 × 100/273; đọc kĩ câu hỏi xem cần chiều dài sau hay độ dịch."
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
    "explanation": "Bước 1: Quá trình đẳng áp: pΔV = nRΔT, suy ra ΔV = nRΔT/p. ΔT = 360 − 300 = 60 K (độ chênh nhiệt độ không cần đổi thang).\nBước 2: ΔV = 2 × 8,31 × 60/(1,0×10⁵) = 997,2/10⁵ ≈ 9,97×10⁻³ m³.\nBước 3: Đổi đơn vị: 1 m³ = 1000 lít nên ΔV ≈ 9,97 lít.\nKiểm tra bằng cách khác: V₁ = nRT₁/p = 2 × 8,31 × 300/10⁵ = 49,9 lít; V₂ = V₁ × 360/300 = 59,8 lít; ΔV = 59,8 − 49,9 ≈ 9,97 lít (tăng 20%).\nLỗi thường gặp: kết quả 4,99 lít do quên nhân n = 2 mol. Kết quả 99,7 lít và 0,997 lít do đổi sai bậc 10 giữa m³ và lít.\nMẹo: tính V₁ trước (≈ 50 lít) rồi lấy 20% của nó là cách kiểm tra nhanh."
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
    "explanation": "Bước 1: Đẳng áp nên V ∝ T. Khối lượng khí trong khối không đổi nên ρ = m/V tỉ lệ nghịch với V, tức ρ ∝ 1/T và ρ₂/ρ₁ = T₁/T₂. Đổi sang Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.\nBước 2: ρ₂/ρ₁ = 300/400 = 0,75. Vậy ρ₂ = 1,18 × 0,75 ≈ 0,885 kg/m³.\nBước 3: Khí nóng có khối lượng riêng nhỏ hơn khí lạnh xung quanh nên nhẹ hơn.\nKiểm tra: ρ ∝ 1/T nên ρ₁T₁ = 1,18 × 300 = 354 và ρ₂T₂ = 0,885 × 400 = 354, nhất quán.\nLỗi thường gặp: kết quả 1,57 kg/m³ do đảo tỉ số (1,18 × 4/3). Kết quả 0,25 kg/m³ do dùng độ Celsius (1,18 × 27/127). Kết quả 1,18 kg/m³ bỏ qua sự dãn nở.\nỨng dụng: khí cầu nổi nhờ khí nóng nhẹ hơn không khí lạnh xung quanh (lực đẩy Archimedes)."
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
    "explanation": "Bước 1: Với một lượng khí xác định, phương trình trạng thái của khí lí tưởng là pV/T = hằng số, tức p₁V₁/T₁ = p₂V₂/T₂. Hệ thức này đúng cho mọi biến đổi, vì nR không đổi.\nBước 2: Ba hệ thức còn lại là các trường hợp riêng của hệ thức tổng quát: đặt T₁ = T₂ thì được p₁V₁ = p₂V₂ (đẳng nhiệt); đặt V₁ = V₂ thì p₁/T₁ = p₂/T₂ (đẳng tích); đặt p₁ = p₂ thì V₁/T₁ = V₂/T₂ (đẳng áp).\nBước 3: Loại trừ: hệ thức p₁V₁ = p₂V₂ chỉ đúng khi T không đổi, p₁/T₁ = p₂/T₂ chỉ khi V không đổi, V₁/T₁ = V₂/T₂ chỉ khi p không đổi. Chỉ hệ thức tổng quát là luôn đúng.\nKiểm tra: ví dụ khi cả p, V, T cùng đổi, các hệ thức riêng không còn đúng nhưng p₁V₁/T₁ = p₂V₂/T₂ vẫn đúng.\nMẹo: gặp bài cả ba đại lượng thay đổi thì dùng ngay pV/T = hằng số, với T tính bằng Kelvin."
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
    "explanation": "Bước 1: Cả p, V, T cùng thay đổi nên dùng p₁V₁/T₁ = p₂V₂/T₂, suy ra V₂ = p₁V₁T₂/(p₂T₁) (T tính bằng Kelvin, đề đã cho sẵn).\nBước 2: V₂ = 1 × 6 × 450/(3 × 300) = 2700/900.\nBước 3: V₂ = 3 lít.\nKiểm tra: áp suất tăng 3 lần làm V giảm 3 lần (6 → 2 lít), nhiệt độ tăng 1,5 lần làm V tăng 1,5 lần (2 → 3 lít); kết quả cuối 3 lít, khớp.\nLỗi thường gặp: kết quả 27 lít do đảo tỉ số áp suất (nhân với 3 thay vì chia). Kết quả 1,33 lít do đảo tỉ số nhiệt độ. Kết quả 6 lít là thể tích ban đầu (nghĩ rằng hai thay đổi bù trừ nhau).\nMẹo: xét từng yếu tố độc lập: p tăng → V giảm; T tăng → V tăng; rồi nhân các hệ số lại."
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
    "explanation": "Bước 1: Áp suất của hai trạng thái bằng nhau (cùng 1 atm) nên đây là quá trình đẳng áp: V₀/T₀ = V/T. Đổi sang Kelvin: T = 27 + 273 = 300 K; T₀ = 0 + 273 = 273 K.\nBước 2: V₀ = V·T₀/T = 10 × 273/300 = 2730/300.\nBước 3: V₀ = 9,1 lít.\nKiểm tra: nhiệt độ giảm nên thể tích phải giảm; 9,1 < 10 là hợp lí. Ngoài ra thể tích mol ở 0 °C, 1 atm là 22,4 lít nên số mol n = 9,1/22,4 ≈ 0,406 mol; ở 27 °C thể tích mol khoảng 24,6 lít nên 10 lít ứng với 10/24,6 ≈ 0,406 mol, khớp.\nLỗi thường gặp: kết quả 11,0 lít do đảo tỉ số (10 × 300/273). Kết quả 10,0 lít bỏ qua sự thay đổi nhiệt độ. Kết quả 0,91 lít do sai bậc 10.\nMẹo: nhiệt độ giảm thì thể tích giảm (đẳng áp); quy về đktc nghĩa là dùng T₀ = 273 K và p₀ = 1 atm."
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
    "explanation": "Bước 1: Cả p, V, T thay đổi nên dùng p₁V₁/T₁ = p₂V₂/T₂, suy ra T₂ = T₁ × (p₂V₂)/(p₁V₁). T₁ = 27 + 273 = 300 K.\nBước 2: p₂V₂/(p₁V₁) = 5 × 0,5/(1 × 2) = 2,5/2 = 1,25. Vậy T₂ = 300 × 1,25 = 375 K.\nBước 3: Đổi về độ Celsius: t₂ = 375 − 273 = 102 °C.\nKiểm tra: tích pV tăng từ 2 lên 2,5 atm·lít (tăng 25%) nên nhiệt độ Kelvin cũng tăng 25%: 300 → 375 K, khớp.\nLỗi thường gặp: kết quả 375 °C do quên đổi Kelvin sang Celsius. Kết quả −33 °C do dùng tỉ số đảo (300 × 0,8 = 240 K). Kết quả 27 °C do coi quá trình đẳng nhiệt, trong khi pV không giữ nguyên (tăng từ 2 lên 2,5), nên nhiệt độ phải tăng.\nMẹo: T ∝ pV, nên chỉ cần so sánh tích pV hai trạng thái để biết nhiệt độ tăng hay giảm và bao nhiêu lần."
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
    "explanation": "Bước 1: Dùng p₁V₁/T₁ = p₂V₂/T₂ suy ra V₂ = V₁ × (p₁/p₂) × (T₂/T₁). Các nhiệt độ đã cho bằng Kelvin.\nBước 2: p₁/p₂ = 1/0,25 = 4; T₂/T₁ = 240/300 = 0,8. Khi đó V₂ = 2 × 4 × 0,8 = 6,4 m³.\nBước 3: Thể tích bóng ở độ cao đó là 6,4 m³ (bóng nở ra 3,2 lần).\nKiểm tra: pV/T ở mặt đất = 1 × 2/300 = 0,00667; ở độ cao = 0,25 × 6,4/240 = 0,00667, bằng nhau.\nLỗi thường gặp: kết quả 8,0 m³ bỏ qua ảnh hưởng của nhiệt độ giảm (chỉ do giảm áp suất). Kết quả 10,0 m³ do đảo tỉ số nhiệt độ (2 × 4 × 1,25). Kết quả 0,4 m³ do chia cho tỉ số áp suất thay vì nhân (2 × 0,25 × 0,8).\nÝ nghĩa: áp suất giảm làm bóng nở ra, nhiệt độ giảm làm bóng co lại bớt; tác dụng áp suất chiếm ưu thế nên bóng nở dần khi lên cao và có thể nổ."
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
    "explanation": "Bước 1: Với một lượng khí xác định, pV/T là hằng số nên nhiệt độ tuyệt đối T tỉ lệ thuận với tích pV. Vậy T₃/T₁ = (p₃V₃)/(p₁V₁).\nBước 2: Trạng thái 1: p₁V₁ = 1 × 2 = 2 atm·lít. Trạng thái 3: p₃V₃ = 2 × 4 = 8 atm·lít. Suy ra T₃/T₁ = 8/2 = 4.\nBước 3: Kiểm tra qua từng quá trình: 1 → 2 đẳng tích, p tăng gấp đôi nên T tăng 2 lần; 2 → 3 đẳng áp, V tăng gấp đôi nên T tăng thêm 2 lần; tích 2 × 2 = 4, khớp.\nLỗi thường gặp: kết quả 2 chỉ tính một trong hai quá trình. Kết quả 8 là lấy nhầm tích pV của trạng thái 3 chứ không chia cho tích ở trạng thái 1. Kết quả 6 do cộng 2 + 4 thay vì nhân các hệ số.\nMẹo: các hệ số tăng nhiệt độ qua các quá trình nối tiếp được nhân với nhau, không cộng."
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
    "explanation": "Bước 1: Nhiệt độ và thể tích không đổi nên số mol tỉ lệ với áp suất: n = pV/(RT). Số mol thoát ra Δn = Δp·V/(RT), với Δp = p₁ − p₂.\nBước 2: Δp = 2,0×10⁵ − 1,5×10⁵ = 0,5×10⁵ Pa. Đổi V = 20 lít = 0,02 m³. Khi đó Δn = 0,5×10⁵ × 0,02/(8,31 × 300) = 1000/2493.\nBước 3: Δn ≈ 0,40 mol.\nKiểm tra: số mol ban đầu n₁ = 2,0×10⁵ × 0,02/2493 ≈ 1,60 mol, số mol còn lại n₂ = 1,5×10⁵ × 0,02/2493 ≈ 1,20 mol; hiệu 1,60 − 1,20 = 0,40 mol, đúng 25% lượng ban đầu như áp suất giảm 25%.\nLỗi thường gặp: kết quả 1,20 mol là số mol còn lại. Kết quả 1,60 mol là số mol ban đầu. Kết quả 0,040 mol do đổi sai thể tích (dùng V = 0,002 m³).\nMẹo: ở T, V không đổi thì phần trăm áp suất giảm bằng đúng phần trăm số mol thoát ra."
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
    "explanation": "Bước 1: Tổng số mol không đổi khi nối thông hai bình: n = n₁ + n₂ với nR = pV/T cho từng bình. Cần dùng nhiệt độ từng bình trong từng phần tính, vì hai bình khác nhiệt độ.\nBước 2: n₁R = p₁V₁/T₁ = 2 × 3/300 = 0,020; n₂R = p₂V₂/T₂ = 1,6 × 2/400 = 0,008 (atm·lít/K). Tổng nR = 0,028 atm·lít/K.\nBước 3: Hệ nối thông có V = 3 + 2 = 5 lít và đưa về T = 300 K: p = (nR)T/V = 0,028 × 300/5 = 8,4/5 = 1,68 atm.\nKiểm tra: nếu cả hai bình đều ở 300 K thì bình 2 có p₂' = 1,6 × 300/400 = 1,2 atm và pV = 2,4; tổng pV = 6 + 2,4 = 8,4 atm·lít, chia cho 5 lít được 1,68 atm, khớp.\nLỗi thường gặp: kết quả 1,84 atm do cộng pV mà bỏ qua việc khí bình 2 đang ở 400 K ((6 + 3,2)/5). Kết quả 1,80 atm do lấy trung bình cộng áp suất. Kết quả 2,05 atm do đảo tỉ số nhiệt độ của bình 2.\nMẹo: đưa mọi phần về cùng một nhiệt độ rồi cộng pV."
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
    "explanation": "Bước 1: Từ pV/T = hằng số suy ra T ∝ pV. Quá trình cho p = aV (a là hằng số dương), thay vào được pV = aV·V = aV².\nBước 2: Suy ra T ∝ V². Khi thể tích tăng gấp 3 lần thì T tăng 3² = 9 lần.\nBước 3: Kiểm tra qua p: p = aV nên p cũng tăng 3 lần; tích pV tăng 3 × 3 = 9 lần, nhiệt độ cũng tăng 9 lần, khớp.\nLỗi thường gặp: kết quả 3 lần là của quá trình đẳng áp (T ∝ V), nhưng ở đây p cũng tăng theo V. Kết quả 6 lần do cộng 3 + 3 thay vì nhân. Kết quả 27 lần do lập phương (3³).\nMẹo: nếu p ∝ Vⁿ thì T ∝ V^(n+1); đẳng áp n = 0 thì T ∝ V; đẳng nhiệt n = −1 thì T không đổi; ở đây n = 1 nên T ∝ V²."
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
    "explanation": "Bước 1: Thể tích bình không đổi nên từ pV = nRT suy ra p ∝ nT, tức p₂/p₁ = (n₂/n₁)(T₂/T₁). Đổi sang Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.\nBước 2: 20% số mol thoát ra nên còn lại 80%: n₂/n₁ = 0,8; T₂/T₁ = 400/300 = 4/3. Khi đó p₂ = 3 × 0,8 × 4/3 = 3,2 atm.\nBước 3: Áp suất khí lúc này là 3,2 atm.\nKiểm tra: nhiệt độ làm áp suất tăng 4/3 lần (3 → 4 atm), số mol giảm làm áp suất giảm còn 0,8 lần (4 → 3,2 atm).\nLỗi thường gặp: kết quả 4,0 atm bỏ qua phần khí thoát ra (3 × 4/3). Kết quả 2,4 atm bỏ qua ảnh hưởng của nhiệt độ (3 × 0,8). Kết quả 1,8 atm do đảo tỉ số nhiệt độ (3 × 0,8 × 300/400).\nMẹo: khi cả số mol và nhiệt độ cùng đổi, hãy dùng p ∝ nT thay vì áp dụng riêng từng định luật."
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
    "explanation": "Bước 1: Trên đồ thị (V, p), trục ngang là V, trục dọc là p. Đoạn thẳng song song với trục V nghĩa là tung độ p không đổi, còn V thay đổi. Quá trình có p không đổi là quá trình đẳng áp.\nBước 2: Đối chiếu từng loại: đẳng nhiệt là nhánh hypebol pV = hằng số; đẳng tích là đoạn thẳng song song với trục p (V không đổi); đoạn nhiệt là đường cong dốc hơn đường đẳng nhiệt, không phải đoạn thẳng.\nBước 3: Vậy quá trình đã cho là đẳng áp. Khi V tăng, khí sinh công A' = pΔV, bằng diện tích hình chữ nhật dưới đoạn thẳng đến trục V.\nKiểm tra: dùng pV/T = hằng số: p không đổi, V tăng thì T tăng theo V/T = hằng số, phù hợp quá trình đẳng áp (Gay-Lussac).\nMẹo: song song với trục V thì p không đổi; song song với trục p thì V không đổi."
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
    "explanation": "Bước 1: Một mol bất kì chất nào chứa N_A = 6,02×10²³ hạt (phân tử). Số phân tử trong n mol là N = n·N_A, nên N tỉ lệ thuận với số mol.\nBước 2: N = 0,5 × 6,02×10²³ = 3,01×10²³ phân tử.\nBước 3: Kết quả bằng nửa số Avogadro, hợp lí vì 0,5 mol là một nửa mol.\nKiểm tra: ở điều kiện tiêu chuẩn 0,5 mol chiếm 11,2 lít; mỗi lít có khoảng 2,69×10²² phân tử nên 11,2 lít có khoảng 3,01×10²³ phân tử, khớp.\nLỗi thường gặp: kết quả 1,20×10²⁴ do chia cho 0,5 (nhân 2) thay vì nhân với 0,5. Kết quả 6,02×10²³ là số phân tử trong 1 mol. Kết quả 1,5×10²² không có cơ sở tính toán.\nMẹo: N = n·N_A; nửa mol thì nửa số Avogadro; số mol = khối lượng/M nếu đề cho khối lượng."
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
    "explanation": "Bước 1: Nén đẳng nhiệt nên áp dụng định luật Boyle – Mariotte: p₁V₁ = p₂V₂, suy ra p₂ = p₁V₁/V₂.\nBước 2: p₂ = 2 × 4/1 = 8 atm.\nBước 3: Thể tích giảm 4 lần nên áp suất tăng 4 lần, từ 2 lên 8 atm.\nKiểm tra: p₁V₁ = 2 × 4 = 8 atm·lít và p₂V₂ = 8 × 1 = 8 atm·lít, hai vế bằng nhau nên quá trình đẳng nhiệt được thoả mãn.\nLỗi thường gặp: kết quả 0,5 atm do đảo tỉ số thể tích (2 × 1/4). Kết quả 2 atm bỏ qua sự thay đổi áp suất. Kết quả 6 atm do lấy p₁ nhân hiệu thể tích (2 × (4 − 1)), không phải tỉ số.\nMẹo: đẳng nhiệt thì p và V tỉ lệ nghịch; dùng cùng một đơn vị atm và lít ở hai vế nên không cần đổi sang Pa và m³."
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
    "explanation": "Bước 1: Bình kín nên thể tích không đổi: quá trình đẳng tích, p₁/T₁ = p₂/T₂ với T = t + 273. T₁ = 27 + 273 = 300 K; T₂ = 87 + 273 = 360 K.\nBước 2: p₂ = p₁T₂/T₁ = 1,5 × 360/300 = 1,5 × 1,2.\nBước 3: p₂ = 1,8 atm.\nKiểm tra: nhiệt độ tuyệt đối tăng 20% (300 → 360) nên áp suất tăng 20%, từ 1,5 lên 1,8 atm.\nLỗi thường gặp: kết quả 4,8 atm do dùng độ Celsius (1,5 × 87/27 ≈ 4,8). Kết quả 1,25 atm do đảo tỉ số (1,5 × 300/360). Kết quả 1,5 atm bỏ qua ảnh hưởng của nhiệt độ.\nMẹo: p tỉ lệ thuận với T (Kelvin) ở thể tích không đổi; nhớ cộng 273 vào cả hai nhiệt độ trước khi lập tỉ số."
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
    "explanation": "Bước 1: Định luật I nhiệt động lực học: ΔU = Q + A, với Q > 0 khi khí nhận nhiệt và A < 0 khi khí sinh công. Đề cho Q = +900 J; khí sinh công 360 J nên A = −360 J.\nBước 2: ΔU = Q + A = 900 − 360 = 540 J.\nBước 3: ΔU > 0 nên nội năng khí tăng 540 J, nhiệt độ khí tăng.\nKiểm tra: 900 J nhiệt nhận được chia thành 360 J biến thành công đẩy pittông và 540 J làm tăng nội năng; 360 + 540 = 900 J, khớp.\nLỗi thường gặp: kết quả 1260 J do cộng công sinh ra (900 + 360). Kết quả 360 J nhầm ΔU với công. Kết quả 900 J bỏ qua công khí sinh ra, chỉ đúng với quá trình đẳng tích.\nMẹo: khí sinh công thì công mang dấu âm trong ΔU = Q + A; hay viết ΔU = Q − A' với A' là công sinh ra."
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
    "explanation": "Bước 1: Dùng p₁V₁/T₁ = p₂V₂/T₂ suy ra V₂ = V₁ × (p₁/p₂) × (T₂/T₁). Nhiệt độ đã cho bằng Kelvin.\nBước 2: p₁/p₂ = 2/4 = 0,5; T₂/T₁ = 900/300 = 3. Khi đó V₂ = 5 × 0,5 × 3 = 7,5 lít.\nBước 3: Thể tích sau biến đổi là 7,5 lít.\nKiểm tra: pV/T trước: 2 × 5/300 = 0,0333; sau: 4 × 7,5/900 = 0,0333, bằng nhau.\nLỗi thường gặp: kết quả 0,83 lít do đảo tỉ số nhiệt độ (5 × 0,5/3). Kết quả 30 lít do nhân cả hai tỉ số đảo (5 × 2 × 3). Kết quả 2,5 lít do bỏ qua ảnh hưởng của nhiệt độ (5 × 0,5).\nMẹo: áp suất tăng 2 lần làm V giảm 2 lần, nhiệt độ tăng 3 lần làm V tăng 3 lần; nhân hai hệ số (0,5 × 3 = 1,5) rồi nhân với V₁."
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
    "explanation": "Bước 1: Hiệu suất động cơ nhiệt η = A/Q₁, trong đó A là công sinh ra và Q₁ là nhiệt nhận từ nguồn nóng. Sau một chu trình ΔU = 0 nên Q₂ = Q₁ − A (Q₂ là nhiệt toả cho nguồn lạnh).\nBước 2: Q₁ = A/η = 600/0,3 = 2000 J.\nBước 3: Q₂ = Q₁ − A = 2000 − 600 = 1400 J.\nKiểm tra: η = A/Q₁ = 600/2000 = 0,3 = 30%, đúng như đề. Cũng có thể tính Q₂ = Q₁(1 − η) = 2000 × 0,7 = 1400 J.\nLỗi thường gặp: kết quả 2000 J là nhiệt nhận vào Q₁ chứ không phải nhiệt toả. Kết quả 600 J là công. Kết quả 420 J do lấy 70% của công (0,7 × 600) thay vì 70% của nhiệt nhận Q₁.\nMẹo: nhiệt toả ra thường lớn hơn công có ích khi η < 50%; đây là hệ quả của định luật II."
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
    "explanation": "Bước 1: Đổi khối lượng sang số mol: n = m/M = 8/32 = 0,25 mol. Rồi dùng p = nRT/V với V = 10 lít = 0,01 m³ và T = 27 + 273 = 300 K.\nBước 2: p = 0,25 × 8,31 × 300/0,01 = 623,25/0,01.\nBước 3: p ≈ 6,23×10⁴ Pa.\nKiểm tra: 1 mol ở 300 K chiếm khoảng 24,9 L ở 10⁵ Pa; 0,25 mol chiếm 6,2 L ở 10⁵ Pa. Nhốt vào 10 lít thì áp suất bằng 10⁵ × 6,2/10 ≈ 6,2×10⁴ Pa, khớp.\nLỗi thường gặp: kết quả 2,49×10⁵ Pa do lấy n = 1 mol (quên chia khối lượng cho M). Kết quả 6,23×10³ Pa do đổi sai 10 lít = 0,1 m³. Kết quả 6,23×10⁷ Pa do đổi sai 10 lít = 10⁻⁵ m³.\nMẹo: đổi đủ ba bước: gam → mol, lít → m³, °C → K trước khi thay số vào pV = nRT."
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
    "explanation": "Bước 1: Quá trình đẳng áp: Q = ΔU + A', trong đó ΔU = (3/2)nRΔT (khí đơn nguyên tử) và công sinh ra A' = pΔV = nRΔT. Độ tăng nhiệt độ ΔT = 450 − 300 = 150 K.\nBước 2: nRΔT = 2 × 8,31 × 150 = 2493 J. ΔU = 1,5 × 2493 ≈ 3739 J; A' = 2493 J.\nBước 3: Q = ΔU + A' = 3739 + 2493 ≈ 6232 J ≈ 6,23×10³ J.\nKiểm tra: dùng công thức gộp Q = (5/2)nRΔT = 2,5 × 2493 = 6232,5 J, trùng kết quả.\nLỗi thường gặp: kết quả 3,74×10³ J chỉ là ΔU (nhiệt đẳng tích). Kết quả 2,49×10³ J chỉ là công A'. Kết quả 1,25×10³ J do lấy một nửa công.\nMẹo: khí đơn nguyên tử: đẳng tích Q = (3/2)nRΔT, đẳng áp Q = (5/2)nRΔT."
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
    "explanation": "Bước 1: Chia hai giai đoạn. Giai đoạn 1 (nén đẳng nhiệt, T = 300 K): p₁V₁ = p₂V₂. Giai đoạn 2 (nung đẳng tích): p₂/T₂ = p₃/T₃, với T₃ = 227 + 273 = 500 K.\nBước 2: Giai đoạn 1: p₂ = p₁V₁/V₂ = 1 × 6/2 = 3 atm. Giai đoạn 2: p₃ = p₂ × T₃/T₂ = 3 × 500/300 = 5 atm.\nBước 3: Áp suất cuối cùng là 5 atm.\nKiểm tra bằng phương trình tổng quát: p₁V₁/T₁ = 1 × 6/300 = 0,02 và p₃V₃/T₃ = 5 × 2/500 = 0,02, bằng nhau.\nLỗi thường gặp: kết quả 3 atm bỏ qua giai đoạn nung đẳng tích. Kết quả 1,67 atm bỏ qua giai đoạn nén (1 × 500/300). Kết quả 25 atm do dùng độ Celsius (3 × 227/27 ≈ 25).\nMẹo: bài nhiều giai đoạn thì tính tuần tự, trạng thái cuối giai đoạn trước là trạng thái đầu giai đoạn sau; luôn kiểm tra bằng pV/T."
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
    "explanation": "Bước 1: Độ ẩm tuyệt đối a là khối lượng hơi nước (tính bằng gam) chứa trong 1 m³ không khí; đơn vị g/m³. Độ ẩm cực đại A là độ ẩm tuyệt đối khi hơi nước bão hoà ở nhiệt độ đó. Độ ẩm tương đối f = a/A × 100% mới là đại lượng tính theo phần trăm.\nBước 2: Đối chiếu đề bài: \"đo bằng khối lượng hơi nước chứa trong 1 m³ không khí (g/m³)\" đúng với định nghĩa của a.\nBước 3: Loại trừ: \"tỉ số giữa khối lượng hơi nước và khối lượng không khí khô\" là độ ẩm riêng (độ ẩm tuyệt đối tính theo khối lượng), không phải khái niệm đã nêu. \"Phần trăm khối lượng nước trong khí quyển\" là phép đo khác. \"Nhiệt độ hơi nước bắt đầu sôi\" là nhầm với điểm sôi; còn nhiệt độ mà hơi nước đạt bão hoà là điểm sương.\nMẹo: độ ẩm tuyệt đối a có đơn vị g/m³, độ ẩm tương đối f là phần trăm không đơn vị; a ≤ A khi chưa quá bão hoà."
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
    "explanation": "Bước 1: Độ ẩm tương đối f = a/A × 100%, với a là độ ẩm tuyệt đối và A là độ ẩm cực đại ở cùng nhiệt độ.\nBước 2: f = 8,65/17,3 × 100% = 0,5 × 100% = 50%.\nBước 3: Độ ẩm tương đối 50% nghĩa là không khí chỉ chứa một nửa lượng hơi nước tối đa có thể ở nhiệt độ đó.\nKiểm tra: 17,3 : 8,65 = 2 nên a đúng bằng một nửa A, f = 50%, khớp.\nLỗi thường gặp: kết quả 200% do chia ngược (A/a); độ ẩm tương đối của không khí chưa quá bão hoà không thể vượt quá 100%. Kết quả 8,65% do lấy trực tiếp giá trị a làm phần trăm. Kết quả 86,5% do sai bậc 10 khi chia.\nMẹo: f = a/A phải nhỏ hơn hoặc bằng 1 (100%); nếu tính ra lớn hơn 100% thì đã chia ngược."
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
    "explanation": "Bước 1: Làm lạnh không khí ẩm mà giữ nguyên lượng hơi nước thì độ ẩm tuyệt đối a không đổi, trong khi độ ẩm cực đại A giảm dần theo nhiệt độ.\nBước 2: Đến nhiệt độ mà A bằng đúng a (độ ẩm tương đối f = 100%) thì hơi nước trở nên bão hoà. Làm lạnh thêm nữa, hơi nước dư ngưng tụ thành giọt sương. Nhiệt độ đó chính là điểm sương.\nBước 3: Loại trừ: \"nước đóng băng hoàn toàn\" là điểm đông đặc (0 °C), không phải điểm sương. \"Độ ẩm tương đối bằng 0%\" nghĩa là không có hơi nước. \"Nước sôi ở áp suất khí quyển chuẩn\" là điểm sôi (100 °C).\nKiểm tra: ví dụ không khí có a = 12,8 g/m³ có điểm sương 15 °C vì A(15 °C) = 12,8 g/m³; khi nhiệt độ hạ xuống dưới 15 °C thì có sương.\nMẹo: điểm sương cao nghĩa là không khí nhiều hơi nước; ở điểm sương thì f = 100%."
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
    "explanation": "Bước 1: Từ f = a/A suy ra a = f·A. Đổi độ ẩm tương đối sang số thập phân: f = 60% = 0,60.\nBước 2: a = 0,60 × 30,3 = 18,18 g/m³ ≈ 18,2 g/m³.\nBước 3: Độ ẩm tuyệt đối khoảng 18,2 g/m³, nhỏ hơn độ ẩm cực đại 30,3 g/m³, đúng với không khí chưa bão hoà.\nKiểm tra: 60% của 30,3 là 18,18 (gần 0,6 × 30 = 18), và f = 18,18/30,3 = 0,6, khớp.\nLỗi thường gặp: kết quả 50,5 g/m³ do chia (30,3/0,6) thay vì nhân. Kết quả 12,1 g/m³ do lấy 40% (1 − f) thay vì 60%. Kết quả 30,3 g/m³ là độ ẩm cực đại (ứng với f = 100%).\nMẹo: độ ẩm tuyệt đối luôn nhỏ hơn hoặc bằng độ ẩm cực đại ở cùng nhiệt độ; nếu tính ra lớn hơn thì đã nhân hoặc chia nhầm."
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
    "explanation": "Bước 1: Khi làm lạnh, lượng hơi nước trong 1 m³ không đổi (a = 12,8 g/m³) cho tới khi độ ẩm cực đại A giảm xuống bằng a. Nhiệt độ đó là điểm sương.\nBước 2: Tra bảng độ ẩm cực đại: A = 12,8 g/m³ ứng với 15 °C.\nBước 3: Vậy điểm sương của không khí này là 15 °C.\nKiểm tra: ở 25 °C độ ẩm tương đối là 12,8/23,0 ≈ 55,7% (chưa bão hoà); ở 15 °C là 12,8/12,8 = 100% (vừa bão hoà), khớp định nghĩa điểm sương.\nLoại trừ: nhiệt độ 25 °C là nhiệt độ hiện tại, hơi nước chưa bão hoà. Nhiệt độ 20 °C có A = 17,3 g/m³ lớn hơn a nên vẫn chưa bão hoà. Nhiệt độ 10 °C có A = 9,4 g/m³ nhỏ hơn a, tức hơi nước đã ngưng tụ từ trước đó (khi qua 15 °C).\nMẹo: điểm sương là nhiệt độ trong bảng có A bằng đúng giá trị a hiện có."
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
    "explanation": "Bước 1: Nước bay hơi từ vải khi số phân tử rời khỏi mặt thoáng nhiều hơn số phân tử từ không khí quay trở lại. Tốc độ bay hơi thực tế tỉ lệ với hiệu A − a (chênh lệch giữa độ ẩm cực đại và độ ẩm hiện có).\nBước 2: Ngày nồm có độ ẩm tương đối 90 – 100%, tức a gần bằng A, không khí gần bão hoà hơi nước. Số phân tử hơi nước quay trở lại vải gần bằng số phân tử bay ra nên tốc độ bay hơi thực rất nhỏ, quần áo lâu khô.\nBước 3: Loại trừ: nhiệt độ ngày nồm tuy thấp nhưng vẫn trên 0 °C nên không có chuyện nước đóng băng trên vải. Không khí nồm không phải khô (ẩm rất cao). Khối lượng hơi nước không đáng kể và không \"đè\" lên quần áo.\nKiểm tra: trời nắng hanh (f thấp) quần áo khô nhanh vì A − a lớn; trời nồm (f cao) thì A − a nhỏ nên khô chậm.\nMẹo: muốn mau khô, hạ độ ẩm (dùng máy hút ẩm, quạt, máy sấy) hoặc tăng nhiệt độ."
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
    "explanation": "Bước 1: Độ ẩm tuyệt đối a = f·A (g/m³). Khối lượng hơi nước trong phòng m = a·V, với V là thể tích phòng.\nBước 2: a = 0,70 × 23,0 = 16,1 g/m³. Khi đó m = 16,1 × 50 = 805 g.\nBước 3: Khối lượng hơi nước trong phòng là 805 g ≈ 0,8 kg (khoảng 0,8 lít nước ở dạng hơi).\nKiểm tra: nếu bão hoà (f = 100%) thì m = 23,0 × 50 = 1150 g; 70% của 1150 g là 805 g, khớp.\nLỗi thường gặp: kết quả 1150 g là lượng hơi nước khi bão hoà (f = 100%). Kết quả 345 g do dùng 30% (1 − f) thay vì 70%. Kết quả 16,1 g chỉ là lượng hơi nước trong 1 m³, quên nhân với thể tích phòng.\nMẹo: bài khối lượng hơi nước trong căn phòng thì luôn đi qua a (g/m³) rồi nhân V (m³)."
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
    "explanation": "Bước 1: Lượng hơi nước ban đầu trong 1 m³: a = f·A₃₀ = 0,60 × 30,3 = 18,18 g/m³. Khi làm lạnh khối khí, lượng hơi nước không đổi nhưng ở 20 °C mỗi m³ chỉ chứa tối đa A₂₀ = 17,3 g.\nBước 2: Phần hơi nước vượt quá tối đa sẽ ngưng tụ: Δa = 18,18 − 17,3 = 0,88 g/m³.\nBước 3: Cho 100 m³ không khí: m = 0,88 × 100 = 88 g.\nKiểm tra: tổng hơi nước ban đầu 18,18 × 100 = 1818 g; còn lại ở dạng hơi 17,3 × 100 = 1730 g; nước ngưng tụ là 1818 − 1730 = 88 g, khớp.\nLỗi thường gặp: kết quả 0,88 g chỉ là lượng ngưng tụ của 1 m³, quên nhân thể tích. Kết quả 1818 g là toàn bộ hơi nước ban đầu. Kết quả 1730 g là lượng hơi nước còn lại sau khi ngưng tụ.\nMẹo: nước ngưng = (a − A_cuối) × V với điều kiện a > A_cuối."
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
    "explanation": "Bước 1: Nhiệt độ không đổi nên A không đổi. Khối lượng hơi nước trong phòng m = f·A·V. Lượng nước cần hút bằng hiệu hai lần: Δm = (f₁ − f₂)·A·V.\nBước 2: f₁ − f₂ = 0,80 − 0,50 = 0,30. Khi đó Δm = 0,30 × 30,3 × 40 = 363,6 g.\nBước 3: Máy phải hút khoảng 364 g nước (khoảng 0,36 lít).\nKiểm tra: lúc đầu có 0,80 × 30,3 × 40 = 969,6 g, cuối còn 0,50 × 30,3 × 40 = 606 g; hiệu 969,6 − 606 = 363,6 g, khớp.\nLỗi thường gặp: kết quả 970 g là lượng hơi nước ban đầu, chưa trừ lượng còn lại. Kết quả 606 g là lượng còn lại ở f = 50%. Kết quả 9,1 g là lượng cho 1 m³ (0,30 × 30,3), quên nhân thể tích.\nMẹo: lấy hiệu độ ẩm tương đối trước rồi nhân A và V; tránh tính hai lần rồi trừ để ít sai sót."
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
    "explanation": "Bước 1: Khi nhiệt độ hạ xuống 5 °C, mỗi m³ không khí chỉ giữ được tối đa A₅ = 6,8 g hơi nước. Phần hơi nước dư hơn mức đó ngưng tụ thành sương: Δa = a − A₅.\nBước 2: Δa = 9,4 − 6,8 = 2,6 g/m³. Với V = 5000 m³: m = 2,6 × 5000 = 13 000 g = 13 kg.\nBước 3: Khối lượng sương đọng lại là 13 kg.\nKiểm tra: tổng hơi nước ban đầu 9,4 × 5000 = 47 000 g; còn lại 6,8 × 5000 = 34 000 g; hiệu 47 000 − 34 000 = 13 000 g = 13 kg, khớp.\nChú ý: 9,4 g/m³ ứng với A ở 10 °C nên điểm sương là 10 °C; sương bắt đầu xuất hiện từ khi nhiệt độ hạ xuống dưới 10 °C.\nLỗi thường gặp: kết quả 47 kg là toàn bộ hơi nước ban đầu. Kết quả 34 kg là lượng hơi nước còn lại. Kết quả 2,6 kg do chỉ tính cho 1000 m³.\nMẹo: nước ngưng = (a − A_cuối) × V, đổi g sang kg ở bước cuối."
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
    "explanation": "Bước 1: Lực căng mặt ngoài tác dụng lên một đoạn đường giới hạn dài l là F = σl, nên σ = F/l.\nBước 2: Đơn vị: F đo bằng N, l đo bằng m nên σ có đơn vị N/m (tương đương J/m², tức năng lượng bề mặt trên mỗi đơn vị diện tích).\nBước 3: Loại trừ các ý nhiễu: N·m là đơn vị của mômen lực hoặc công. N/m² là đơn vị của áp suất. J/kg là đơn vị của nhiệt nóng chảy riêng hay nhiệt hoá hơi riêng.\nKiểm tra: với nước ở 20 °C, σ ≈ 0,073 N/m; một đoạn dài 1 m chịu lực căng 0,073 N, rất nhỏ, đúng với việc lực căng mặt ngoài chỉ đáng kể ở kích thước nhỏ.\nMẹo: nhớ \"lực trên đơn vị độ dài\" cho σ; \"lực trên đơn vị diện tích\" cho áp suất."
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
    "explanation": "Bước 1: Màng bề mặt chất lỏng luôn có xu hướng co lại để diện tích mặt ngoài nhỏ nhất (đồng nghĩa với năng lượng bề mặt nhỏ nhất); đó là tác dụng của lực căng mặt ngoài.\nBước 2: Với thể tích cho trước, hình cầu có diện tích bề mặt nhỏ nhất so với mọi hình khác. Vì vậy giọt nhỏ tự do (bỏ qua trọng lực) có dạng hình cầu, như giọt sương, giọt thuỷ ngân nhỏ.\nBước 3: Loại trừ: áp suất khí quyển tác dụng đều lên mọi phía nên không quyết định dạng hình cầu. Nhiệt dung riêng lớn liên quan đến nhiệt, không liên quan đến hình dạng. Lực hút của Trái Đất chỉ làm giọt lớn bị bẹt chứ không tạo ra dạng hình cầu.\nKiểm tra: giọt nước rất nhỏ gần như hình cầu hoàn hảo, còn giọt lớn trên mặt bàn bị dẹt; đó là do với kích thước lớn trọng lực lấn át lực căng mặt ngoài.\nMẹo: nhỏ → lực căng mặt ngoài thắng, hình cầu; lớn → trọng lực thắng, dẹt."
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
    "explanation": "Bước 1: Lực căng mặt ngoài tác dụng lên đoạn đường giới hạn dài l: F = σl. Cần đổi chiều dài sang mét.\nBước 2: l = 5 cm = 0,05 m. Khi đó F = 0,073 × 0,05 = 3,65×10⁻³ N.\nBước 3: Lực căng khoảng 3,65×10⁻³ N (cỡ vài phần nghìn niutơn).\nKiểm tra: σ = F/l = 3,65×10⁻³/0,05 = 0,073 N/m, đúng với đề.\nLỗi thường gặp: kết quả 3,65×10⁻² N do đổi nhầm 5 cm = 0,5 m hoặc sai bậc 10. Kết quả 1,46 N do chia (σ/l = 0,073/0,05). Kết quả 0,365 N do đổi nhầm 5 cm = 5 m.\nMẹo: đổi cm sang m (chia 100) trước khi thay số; F nhỏ cỡ 10⁻³ N là hợp lí với đoạn dài vài cm."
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
    "explanation": "Bước 1: Màng xà phòng có hai mặt thoáng (mặt trước và mặt sau) nên lực căng tác dụng lên cạnh di động gồm hai lực căng mặt ngoài, mỗi mặt có độ lớn σl. Vậy F = 2σl.\nBước 2: l = 4 cm = 0,04 m. F = 2 × 0,04 × 0,04 = 3,2×10⁻³ N.\nBước 3: Lực căng màng tác dụng lên cạnh di động là 3,2×10⁻³ N.\nKiểm tra: một mặt chỉ tạo lực σl = 0,04 × 0,04 = 1,6×10⁻³ N, hai mặt gấp đôi là 3,2×10⁻³ N, khớp.\nLỗi thường gặp: kết quả 1,6×10⁻³ N do chỉ tính một mặt. Kết quả 3,2×10⁻² N do đổi nhầm 4 cm = 0,4 m. Kết quả 8×10⁻⁴ N do chia hai thay vì nhân hai.\nMẹo: màng xà phòng có hai mặt nên đường giới hạn tính hai lần (F = 2σl); giọt nước hay một mặt thoáng thì chỉ một lần."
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
    "explanation": "Bước 1: Lực căng mặt ngoài là lực tác dụng ở lớp bề mặt chất lỏng, làm bề mặt hoạt động như màng đàn hồi căng. Lực đẩy Archimedes là hiện tượng khác, do áp suất thuỷ tĩnh tác dụng lên toàn bộ phần vật chìm trong chất lỏng.\nBước 2: Con tàu thép nặng hàng nghìn tấn nổi vì trọng lượng bằng lực đẩy Archimedes: thân tàu rỗng nên choán chỗ rất nhiều nước, trọng lượng riêng trung bình của tàu nhỏ hơn nước. Đây không phải biểu hiện của lực căng mặt ngoài.\nBước 3: Ba hiện tượng còn lại đều do màng bề mặt: giọt sương tròn (diện tích bề mặt nhỏ nhất); chiếc kim thép nặng hơn nước vẫn nổi nhờ màng bề mặt bị lõm xuống; nhện nước chạy trên mặt ao nhờ màng bề mặt chịu được lực ép của chân.\nKiểm tra: nhỏ xà phòng vào làm σ giảm thì kim chìm, nhện nước chìm; còn tàu thép không bị ảnh hưởng.\nMẹo: vật nhỏ nhẹ, trọng lượng cỡ mN nổi được nhờ σ; vật lớn nổi nhờ Archimedes."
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
    "explanation": "Bước 1: Nước dính ướt hoàn toàn (θ = 0) nên lực căng mặt ngoài tác dụng hướng lên dọc chu vi: F = σπd. Cân bằng với trọng lượng cột nước dâng: ρg(πd²/4)h. Cho bằng nhau ta có h = 4σ/(ρgd).\nBước 2: Đổi d = 1 mm = 10⁻³ m. Khi đó h = 4 × 0,073/(1000 × 9,8 × 10⁻³) = 0,292/9,8.\nBước 3: h ≈ 0,0298 m = 2,98 cm.\nKiểm tra: ống thuỷ tinh nhỏ cỡ 1 mm cho nước dâng cỡ 3 cm, đúng thực nghiệm; ống 2 mm thì dâng khoảng 1,5 cm (gấp đôi đường kính, nửa chiều cao).\nLỗi thường gặp: kết quả 1,49 cm do dùng 2σ/(ρgd) (lẫn công thức theo bán kính). Kết quả 29,8 cm do đổi sai đường kính 1 mm = 0,1 mm. Kết quả 5,96 cm ứng với ống có đường kính 0,5 mm.\nMẹo: h = 4σcosθ/(ρgd) theo đường kính, h = 2σcosθ/(ρgr) theo bán kính; ống càng nhỏ, nước dâng càng cao."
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
    "explanation": "Bước 1: Độ cao cột chất lỏng dâng trong ống mao dẫn h = 4σcosθ/(ρgd). Với cùng chất lỏng (cùng σ, ρ) và cùng vật liệu ống (cùng θ), h tỉ lệ nghịch với đường kính ống d: h ∝ 1/d.\nBước 2: h₁/h₂ = d₂/d₁ = 1,5/0,5 = 3 (ống có đường kính nhỏ hơn dâng cao hơn).\nBước 3: Cột nước trong ống 0,5 mm cao gấp 3 lần cột nước trong ống 1,5 mm.\nKiểm tra: đường kính nhỏ hơn 3 lần thì chiều cao lớn hơn 3 lần, phù hợp quy luật tỉ lệ nghịch.\nLỗi thường gặp: kết quả 1/3 do đảo tỉ số. Kết quả 9 do bình phương tỉ số (h ∝ 1/d² là sai). Kết quả 1 do cho rằng độ cao không phụ thuộc đường kính.\nỨng dụng: các mạch dẫn nhỏ trong cây và các khe nhỏ trong đất hút nước lên cao hơn so với khe lớn.\nMẹo: mao dẫn: nhỏ hơn thì cao hơn (h ∝ 1/d, không phải 1/d²)."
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
    "explanation": "Bước 1: Khi nhấc vòng khỏi mặt nước, vòng tiếp xúc nước ở cả mép ngoài và mép trong, nên lực căng mặt ngoài tác dụng lên cả hai chu vi, cùng hướng xuống (cản việc nhấc lên). Tổng chiều dài đường giới hạn là π(D + d), D và d là đường kính ngoài và trong.\nBước 2: π(D + d) = π × (0,050 + 0,048) = π × 0,098 ≈ 0,3079 m. Lực căng F = σ × 0,3079 = 0,073 × 0,3079 ≈ 2,25×10⁻² N.\nBước 3: Lực nhấc tối thiểu F_kéo = P + F = 9,0×10⁻³ + 2,25×10⁻² ≈ 3,15×10⁻² N.\nKiểm tra: tổng lực nhấc lớn hơn trọng lượng vòng nhiều lần, đúng vì lực căng mặt ngoài của nước trên chu vi dài cỡ 30 cm đáng kể so với trọng lượng nhỏ cỡ mN.\nLỗi thường gặp: kết quả 2,25×10⁻² N quên cộng trọng lượng. Kết quả 9,0×10⁻³ N quên lực căng. Kết quả 2,05×10⁻² N do chỉ tính chu vi ngoài (P + σπD ≈ 9,0×10⁻³ + 1,15×10⁻²).\nMẹo: vòng hai mép (ngoài và trong) tính cả hai chu vi; cạnh tiếp xúc một mặt thì tính một lần."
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
    "explanation": "Bước 1: Độ cao mao dẫn tổng quát h = 4σcosθ/(ρgd). Với thuỷ ngân không dính ướt thuỷ tinh, θ = 140° nên cosθ ≈ −0,766 < 0, cho h âm: mức chất lỏng trong ống thấp hơn mặt ngoài.\nBước 2: Tử số 4σcosθ = 4 × 0,47 × (−0,766) ≈ −1,440. Mẫu số ρgd = 13 600 × 9,8 × 0,002 = 266,56. Khi đó h = −1,440/266,56 ≈ −5,4×10⁻³ m.\nBước 3: Mức thuỷ ngân trong ống hạ xuống khoảng 5,4 mm so với mặt thoáng bên ngoài.\nKiểm tra: dấu âm của cosθ cho kết quả hạ xuống, phù hợp việc thuỷ ngân không dính ướt thuỷ tinh (mặt khum lồi).\nLỗi thường gặp: kết quả \"dâng lên 5,4 mm\" bỏ dấu của cosθ. Kết quả 7,1 mm do bỏ qua cosθ (coi θ = 0 rồi lấy độ lớn). Kết quả 10,8 mm ứng với ống đường kính 1 mm.\nMẹo: chất dính ướt (θ < 90°) dâng lên, không dính ướt (θ > 90°) hạ xuống; độ lớn tỉ lệ nghịch với đường kính ống."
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
    "explanation": "Bước 1: Giọt nước rời khỏi đầu ống khi trọng lượng của nó bằng lực căng mặt ngoài tác dụng lên chu vi miệng ống: mg = σ·πd với d = 2 mm = 2×10⁻³ m.\nBước 2: F = σπd = 0,073 × 3,1416 × 2×10⁻³ ≈ 4,59×10⁻⁴ N. Suy ra m = F/g = 4,59×10⁻⁴/9,8 ≈ 4,7×10⁻⁵ kg.\nBước 3: Khối lượng giọt nước khoảng 4,7×10⁻⁵ kg, tức khoảng 47 mg.\nKiểm tra: giọt nước thường có khối lượng cỡ 0,05 g (một giọt khoảng 0,05 mL) nên 47 mg là hợp lí.\nLỗi thường gặp: kết quả 9,4×10⁻⁵ kg do lấy 2 mm làm bán kính (d = 4 mm). Kết quả 2,3×10⁻⁵ kg do lấy nửa chu vi. Kết quả 4,7×10⁻² kg do sai bậc 10³.\nỨng dụng: phương pháp đếm giọt và đo khối lượng giọt dùng để xác định hệ số căng mặt ngoài σ của chất lỏng trong thực hành.\nMẹo: dùng chu vi πd khi đường giới hạn là miệng ống tròn."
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
    "explanation": "Bước 1: Góc tiếp xúc θ là góc giữa mặt thoáng chất lỏng và bề mặt vật rắn, đo trong lòng chất lỏng, tại chỗ tiếp xúc.\nBước 2: Nếu θ < 90° thì chất lỏng dính ướt (ví dụ nước trên kính sạch có θ gần 0°); nếu θ > 90° thì chất lỏng không dính ướt (thuỷ ngân trên thuỷ tinh có θ ≈ 140°).\nBước 3: Loại trừ: θ > 90° là không dính ướt. θ = 180° là không dính ướt hoàn toàn (trường hợp lí tưởng, giọt hình cầu). θ = 90° là giá trị ranh giới, chưa gọi là dính ướt rõ rệt (cosθ = 0, mặt thoáng phẳng).\nKiểm tra: cosθ > 0 khi θ < 90° nên theo h = 4σcosθ/(ρgd) chất lỏng dâng trong ống mao dẫn, đúng đặc trưng của chất dính ướt.\nMẹo: θ nhỏ → ướt tốt (nước loang); θ lớn → không ướt (giọt tròn, lăn đi); ranh giới 90°."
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
    "explanation": "Bước 1: Dính ướt hay không phụ thuộc so sánh lực hút giữa các phân tử chất lỏng với nhau (kết dính) và lực hút giữa phân tử chất lỏng với phân tử chất rắn (bám dính).\nBước 2: Lực liên kết giữa các nguyên tử thuỷ ngân lớn hơn lực hút giữa thuỷ ngân và thuỷ tinh nên thuỷ ngân không dính ướt thuỷ tinh (θ ≈ 140°). Mặt thoáng của thuỷ ngân khum lồi và mức thuỷ ngân trong ống mao dẫn thấp hơn bên ngoài.\nBước 3: Loại trừ: \"khum lõm vì dính ướt\" là hiện tượng của nước trên thuỷ tinh. \"Phẳng vì không có lực căng\" sai vì thuỷ ngân có σ rất lớn (≈ 0,47 N/m). \"Khum lõm vì khối lượng riêng lớn\" sai vì khối lượng riêng không quyết định dạng mặt khum.\nKiểm tra: nhiệt kế thuỷ ngân quan sát thấy đỉnh cột thuỷ ngân hình vòm lồi, còn nước trong ống đo thấy mặt khum lõm.\nMẹo: dính ướt → khum lõm; không dính ướt → khum lồi."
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
    "explanation": "Bước 1: Dính ướt xảy ra khi lực bám dính giữa phân tử chất lỏng và phân tử chất rắn mạnh hơn lực kết dính giữa các phân tử chất lỏng với nhau. Khi đó chất lỏng có xu hướng loang rộng trên bề mặt chất rắn.\nBước 2: Ngược lại, nếu lực kết dính giữa các phân tử chất lỏng mạnh hơn thì chất lỏng co lại thành giọt (không dính ướt), như thuỷ ngân trên thuỷ tinh.\nBước 3: Loại trừ: ý ngược lại (kết dính lớn hơn bám dính) mô tả hiện tượng không dính ướt. Ý \"khối lượng riêng lớn hơn chất rắn\" là điều kiện về nổi chìm chứ không phải dính ướt. Ý \"nhiệt độ chất lỏng cao hơn chất rắn\" là điều kiện truyền nhiệt, không liên quan.\nKiểm tra: nước dính ướt kính sạch nhưng không dính ướt kính bám dầu mỡ (cùng nước, cùng kính, chỉ khác bề mặt), cho thấy dính ướt phụ thuộc cặp chất và độ sạch bề mặt.\nMẹo: bám dính (lỏng–rắn) lớn hơn kết dính (lỏng–lỏng) thì dính ướt."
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
    "explanation": "Bước 1: Tuyển nổi là phương pháp làm giàu quặng dựa trên sự khác nhau về tính dính ướt. Hạt có tính kị nước (không bị nước làm ướt) bám vào bọt khí dễ dàng, hạt ưa nước thì không.\nBước 2: Người ta thêm chất làm cho khoáng vật có ích (ví dụ quặng sulfide) trở nên kị nước. Các hạt này bám vào bề mặt bọt khí và được bọt kéo lên mặt nước thành lớp bọt giàu quặng. Đất đá dính ướt nước nên không bám bọt và chìm xuống.\nBước 3: Loại trừ: hạt quặng có khối lượng riêng lớn hơn nước nên nếu không bám bọt thì sẽ chìm, vì vậy \"nặng hơn nên nổi\" vô lí. Đất đá không tan trong nước. Bọt khí không làm thay đổi khối lượng riêng của quặng.\nKiểm tra: nếu không thêm chất kị nước, quặng cũng dính ướt, không bám bọt khí và chìm cùng đất đá, nên không tuyển được.\nMẹo: kị nước → bám bọt → nổi; ưa nước → không bám bọt → chìm."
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
    "explanation": "Bước 1: Khi tẩm sáp hoặc chất kị nước, bề mặt sợi vải không bị nước làm ướt (θ > 90°). Nước ở các lỗ nhỏ giữa sợi tạo mặt khum lồi ra ngoài.\nBước 2: Lực căng mặt ngoài của mặt khum lồi tạo áp suất phụ hướng vào trong khối chất lỏng, chống lại sự xuyên qua lỗ nhỏ. Chỉ khi áp suất phía trên (cột nước cao hoặc ta ấn tay vào bạt) vượt giá trị này nước mới lọt qua.\nBước 3: Loại trừ: \"chất kị nước làm lỗ to hơn\" không đúng vì kích thước lỗ không đổi, và lỗ to hơn càng dễ thấm. \"Sáp hút nước ra khỏi vải\" sai vì sáp không hút nước. \"Sáp làm nước bay hơi ngay\" sai vì sáp không làm tăng tốc bay hơi.\nKiểm tra: áo mưa và lều bạt tẩm kị nước thấm nước nếu bị chạm hoặc ấn mạnh, vì khi đó áp suất tại chỗ vượt ngưỡng 2σ/r.\nMẹo: lỗ càng nhỏ và bề mặt càng kị nước thì chịu được cột nước càng cao."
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
    "explanation": "Bước 1: Mức dính ướt tỉ lệ nghịch với góc tiếp xúc: θ càng nhỏ thì chất lỏng càng dính ướt bề mặt và loang rộng; θ càng lớn thì càng không dính ướt.\nBước 2: Sắp xếp góc tiếp xúc giảm dần: C (150°) > B (120°) > A (30°) > D (5°).\nBước 3: Thứ tự từ dính ướt kém nhất đến tốt nhất là C, B, A, D.\nKiểm tra: bề mặt C có θ = 150° gần với bề mặt siêu kị nước như lá sen (giọt nước gần hình cầu và lăn đi); bề mặt D có θ = 5° là bề mặt nước loang gần thành lớp mỏng (như kính sạch).\nLoại trừ: thứ tự \"D, A, B, C\" là thứ tự ngược lại (từ ướt tốt nhất đến kém nhất). Hai thứ tự còn lại xen kẽ các giá trị không theo quan hệ đơn điệu của θ.\nMẹo: sắp xếp theo góc tiếp xúc: góc càng lớn thì càng \"sợ nước\"; muốn kém nhất đến tốt nhất thì xếp góc giảm dần."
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
    "explanation": "Bước 1: Xà phòng và bột giặt là chất hoạt động bề mặt. Chúng làm giảm hệ số căng mặt ngoài σ của nước (từ khoảng 0,073 N/m xuống cỡ 0,03 N/m) và làm giảm góc tiếp xúc của nước trên sợi vải.\nBước 2: Nhờ vậy nước dính ướt tốt hơn, dễ len vào các khe nhỏ giữa sợi (mao dẫn) và bao quanh vết dầu mỡ, tách chúng ra khỏi vải; vết bẩn được kéo đi cùng nước.\nBước 3: Loại trừ: \"tăng σ\" ngược với thực tế vì σ tăng làm nước kém thấm hơn. \"Làm nước nặng hơn nên chìm vào vải\" sai vì khối lượng riêng nước gần như không đổi. \"Làm nước đóng băng thành các hạt nhỏ\" vô lí, chất tẩy rửa không làm nước đóng băng.\nKiểm tra: dùng nước lã giặt thì vải ướt chậm và vết dầu mỡ khó bong; thêm xà phòng thì vải thấm nhanh hơn rõ rệt.\nMẹo: chất tẩy rửa = giảm σ + giảm θ → thấm ướt tốt."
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
    "explanation": "Bước 1: Mạch gỗ là ống mao dẫn bán kính r = 10 µm = 10⁻⁵ m. Nước dính ướt hoàn toàn (θ = 0, cosθ = 1) nên độ cao dâng tối đa h = 2σ/(ρgr).\nBước 2: Tử số 2σ = 2 × 0,073 = 0,146. Mẫu số ρgr = 1000 × 9,8 × 10⁻⁵ = 0,098. Khi đó h = 0,146/0,098.\nBước 3: h ≈ 1,49 m.\nKiểm tra: cùng chất lỏng, ống đường kính 1 mm (r = 0,5 mm) dâng 2,98 cm; ống r nhỏ hơn 50 lần (10 µm) dâng cao hơn 50 lần, tức 2,98 cm × 50 ≈ 1,49 m, khớp.\nLỗi thường gặp: kết quả 0,745 m do dùng σ thay cho 2σ. Kết quả 14,9 m do dùng r = 1 µm. Kết quả 2,98 m do dùng 4σ với bán kính (lẫn công thức theo đường kính).\nÝ nghĩa: mao dẫn chỉ đưa nước lên cỡ 1,5 m, trong khi cây cao hàng chục mét còn cần lực kéo do thoát hơi nước ở lá.\nMẹo: bán kính thì dùng 2σcosθ/(ρgr); đường kính thì 4σcosθ/(ρgd)."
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
    "explanation": "Bước 1: Công thức mao dẫn tổng quát h = 2σcosθ/(ρgr). Tính trước h₀ khi θ = 0, rồi nhân cosθ.\nBước 2: r = 0,4 mm = 4×10⁻⁴ m. h₀ = 2 × 0,073/(1000 × 9,8 × 4×10⁻⁴) = 0,146/3,92 ≈ 0,0372 m = 3,72 cm.\nBước 3: Với θ = 60°, cos60° = 0,5: h = h₀ × 0,5 ≈ 1,86 cm.\nKiểm tra: góc tiếp xúc lớn hơn thì nước dính ướt kém hơn nên dâng thấp hơn so với bề mặt sạch; 1,86 cm < 3,72 cm đúng chiều.\nLỗi thường gặp: kết quả 3,72 cm bỏ qua cosθ (coi bề mặt sạch). Kết quả 3,23 cm do dùng sin60° thay vì cos60°. Kết quả 0,93 cm do dùng đường kính 0,8 mm thay vì bán kính 0,4 mm.\nMẹo: nhớ cosθ trong công thức mao dẫn; ống bẩn hoặc kị nước (θ lớn) thì nước dâng thấp."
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
    "explanation": "Bước 1: Nước chỉ xuyên qua lỗ nhỏ khi áp suất thuỷ tĩnh của cột nước vượt Δp = 2σ/r. Cột nước cao tối đa h thoả ρgh = Δp.\nBước 2: Đổi r = 0,5 µm = 0,5×10⁻⁶ m. Khi đó Δp = 2 × 0,073/(0,5×10⁻⁶) = 0,146/(0,5×10⁻⁶) = 2,92×10⁵ Pa.\nBước 3: h = Δp/(ρg) = 2,92×10⁵/(1000 × 9,8) ≈ 29,8 m.\nKiểm tra: áp suất 2,92×10⁵ Pa xấp xỉ gấp 3 lần áp suất khí quyển, tương ứng với cột nước khoảng 30 m (cứ 10 m nước ≈ 1 atm), khớp.\nLỗi thường gặp: kết quả 14,9 m do dùng σ/r (quên hệ số 2). Kết quả 2,98 m do dùng r = 5 µm. Kết quả 298 m do đổi sai r = 0,05 µm.\nỨng dụng: cơ sở của áo mưa và lều bạt kị nước; lỗ càng nhỏ và bề mặt càng kị nước thì chịu được cột nước càng cao.\nMẹo: nhớ đổi µm sang m (1 µm = 10⁻⁶ m) và dùng Δp = 2σ/r cho mặt khum cầu."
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
    "explanation": "Bước 1: Nhớ công thức lực từ lên dây dẫn: F = B·I·l·sinα. Khi dây vuông góc với từ trường (α = 90°, sinα = 1) thì F = B·I·l, suy ra B = F/(I·l).\nBước 2: Lập đơn vị: [B] = [F]/([I]·[l]) = newton/(ampe·mét) = N/(A·m). Vậy 1 T = 1 N/(A·m).\nBước 3: Loại trừ các biểu thức còn lại: tích N·A·m không phải thương nên sai; N/(A·s) đã thay chiều dài (m) bằng thời gian (s); N·s/(A·m) có thừa thừa số giây, nó bằng T·s chứ không phải T.\nKiểm tra: dùng lực Lorentz f = |q|vB: C·(m/s)·[N/(A·m)] = (A·s)(m/s)·N/(A·m) = N, đúng đơn vị lực. Ngoài ra 1 T = 1 Wb/m².\nLỗi thường gặp: nhân thay vì chia F cho I·l, hoặc nhầm l (mét) với t (giây).\nMẹo: cứ nhớ \"B là lực trên mỗi ampe mỗi mét dây\"."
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
    "explanation": "Bước 1: Quy ước: tại mỗi điểm, chiều đường sức từ là chiều từ cực Nam sang cực Bắc của kim nam châm thử nằm cân bằng tại điểm đó (cũng là chiều của véc-tơ B).\nBước 2: Bên ngoài thanh nam châm, kim thử có cực Bắc bị hút về cực Nam của thanh và bị đẩy khỏi cực Bắc của thanh, nên đường sức đi ra từ cực Bắc và đi vào cực Nam. Bên trong thanh, đường sức đi từ cực Nam sang cực Bắc để khép kín.\nBước 3: Loại trừ: chiều ngược lại (ra từ cực Nam) là đảo quy ước; \"song song với thanh\" chỉ đúng gần đúng ở giữa thanh, không mô tả cả đường sức; \"kết thúc tại cực\" sai vì không có từ tích đơn cực, đường sức luôn khép kín.\nMẹo: \"Ra Bắc, vào Nam\" (bên ngoài). Hình dung các đường sức nối cực Bắc với cực Nam rồi chui qua lòng thanh nam châm."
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
    "explanation": "Bước 1: Nhớ các tính chất của đường sức từ: (i) là đường cong khép kín; (ii) tại mỗi điểm chỉ có một đường sức đi qua nên các đường không cắt nhau; (iii) nơi từ trường mạnh thì đường sức dày, nơi yếu thì thưa; (iv) chiều là chiều của B.\nBước 2: Đối chiếu với đề: phát biểu \"đường cong khép kín và không cắt nhau\" đúng vì tại một điểm véc-tơ B chỉ có một hướng duy nhất; nếu hai đường sức cắt nhau thì tại giao điểm sẽ có hai hướng B, vô lí.\nBước 3: Loại trừ: \"bắt đầu từ cực Bắc, kết thúc ở vô cực\" sai vì đường sức khép kín qua lòng nam châm; \"cắt nhau ở nơi từ trường mạnh\" sai vì không bao giờ cắt nhau; \"từ trường mạnh thì đường sức thưa\" sai vì phải là dày.\nMẹo: dày = mạnh, thưa = yếu, giống mật độ đường đồng mức trên bản đồ địa hình."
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
    "explanation": "Bước 1: Đề cho đoạn dây vuông góc với từ trường nên α = 90°, dùng F = B·I·l·sinα với sin90° = 1, suy ra B = F/(I·l).\nBước 2: Thay số: I·l = 3 × 0,2 = 0,6 A·m; B = 0,06/0,6 = 0,1 T.\nBước 3: Kết quả B = 0,1 T, cùng đơn vị N/(A·m) = T.\nKiểm tra: thay ngược F = BIl = 0,1 × 3 × 0,2 = 0,06 N, đúng với dữ kiện đề.\nLỗi thường gặp: kết quả 0,036 T xuất hiện nếu nhân F với I và l thay vì chia (0,06 × 0,6); kết quả 10 T nếu đảo phân số (Il/F = 0,6/0,06); kết quả 0,02 T nếu quên chia cho chiều dài l (F/I = 0,06/3).\nMẹo: nhập thẳng 0,06 ÷ (3 × 0,2) vào máy tính, nhớ có ngoặc cho cả mẫu số."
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
    "explanation": "Bước 1: Quy ước: véc-tơ cảm ứng từ B tại một điểm có hướng trùng với hướng mà cực Bắc của kim nam châm thử nằm cân bằng chỉ tới (từ cực Nam sang cực Bắc của kim).\nBước 2: Đề cho cực Bắc của kim chỉ về phía Đông, nên B tại M hướng về phía Đông (giả sử tại M chỉ có từ trường đang xét).\nBước 3: Loại trừ: hướng Tây là hướng chỉ của cực Nam kim; hướng Bắc chỉ đúng nếu cực Bắc của kim chỉ Bắc; \"thẳng đứng lên\" không phù hợp vì kim đặt nằm ngang cân bằng chỉ về một hướng nằm ngang. Lưu ý la bàn chỉ Bắc địa lí vì gần cực Bắc địa lí là cực Nam từ của Trái Đất, nên đừng nhầm hướng B của Trái Đất với đề này.\nMẹo: B luôn cùng hướng với cực Bắc của kim thử, \"kim chỉ đâu, B hướng đó\"."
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
    "explanation": "Bước 1: Cần nhớ bậc độ lớn: từ trường Trái Đất ở mặt đất khoảng 25 - 65 µT, tức cỡ 5×10⁻⁵ T (0,5 gauss).\nBước 2: So với dữ kiện các mức cho trong đề: 5×10⁻⁵ T nằm đúng trong khoảng trên.\nBước 3: Loại trừ: 5×10⁻² T lớn gấp 1000 lần, là cỡ nam châm vĩnh cửu mạnh; 5 T cỡ nam châm siêu dẫn của máy chụp cộng hưởng từ (MRI dùng 1,5 - 3 T) hoặc hơn; 5×10⁻⁸ T nhỏ hơn thực tế khoảng 1000 lần (từ trường do hoạt động của não còn yếu hơn nữa, cỡ 10⁻¹³ T).\nKiểm tra: nam châm gắn tủ lạnh cỡ 5×10⁻³ T, mạnh hơn Trái Đất khoảng 100 lần, nghe hợp lí.\nMẹo: nhớ mốc \"Trái Đất ≈ 50 µT\", \"nam châm tủ lạnh ≈ 5 mT\", \"MRI ≈ vài T\" để loại nhanh theo bậc độ lớn."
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
    "explanation": "Bước 1: Định nghĩa: từ trường đều là từ trường mà véc-tơ cảm ứng từ B có cùng hướng và cùng độ lớn tại mọi điểm.\nBước 2: B không đổi hướng thì đường sức là các đường thẳng song song; B không đổi độ lớn thì mật độ đường sức như nhau, tức các đường sức cách đều nhau.\nBước 3: Loại trừ: các đường tròn đồng tâm là đường sức của dòng điện thẳng dài, từ trường này không đều vì B giảm theo khoảng cách tới dây; đường sức tỏa ra từ một điểm không tồn tại vì không có từ tích đơn cực; đường cong và dày hơn ở gần nam châm cho thấy B thay đổi theo vị trí, là từ trường không đều.\nVí dụ gần đúng của từ trường đều: khoảng giữa hai cực nam châm chữ U, bên trong lòng ống dây thẳng dài.\nMẹo: \"đều\" = song song + cách đều."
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
    "explanation": "Bước 1: Từ trường tuân theo nguyên lí chồng chất: B = B₁ + B₂ (cộng véc-tơ). Hai véc-tơ hướng Bắc và hướng Đông vuông góc nhau nên B = √(B₁² + B₂²).\nBước 2: Thay số: B = √(3² + 4²) = √(9 + 16) = √25 = 5 mT.\nBước 3: Hướng của B lệch khỏi hướng Bắc về phía Đông một góc α với tanα = B₂/B₁ = 4/3, tức α ≈ 53°.\nKiểm tra: bộ ba Pythagore 3 - 4 - 5; độ lớn tổng hợp phải nằm giữa |B₁ - B₂| = 1 mT và B₁ + B₂ = 7 mT, kết quả 5 mT thỏa.\nLỗi thường gặp: kết quả 7 mT khi cộng thẳng độ lớn (chỉ đúng với hai véc-tơ cùng hướng); kết quả 1 mT khi trừ độ lớn (chỉ đúng khi ngược hướng); kết quả 3,5 mT khi lấy trung bình cộng, không có ý nghĩa vật lí.\nMẹo: gặp 3 - 4 - 5 thì nhẩm ngay được cạnh huyền."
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
    "explanation": "Bước 1: Phân tích véc-tơ B của Trái Đất thành hai thành phần: thành phần nằm ngang B_h = B·cosφ và thành phần thẳng đứng B_v = B·sinφ, với φ là góc hợp với mặt phẳng ngang (độ từ khuynh).\nBước 2: Với φ = 60°: B_v = 5,0×10⁻⁵ × sin60° = 5,0×10⁻⁵ × 0,866 ≈ 4,33×10⁻⁵ T. (Thành phần ngang B_h = 5,0×10⁻⁵ × 0,5 = 2,5×10⁻⁵ T.)\nBước 3: Kiểm tra bằng Pythagore: B_v² + B_h² = (4,33² + 2,5²)×10⁻¹⁰ = (18,75 + 6,25)×10⁻¹⁰ = 25×10⁻¹⁰, tức B = 5,0×10⁻⁵ T, khớp đề.\nLỗi thường gặp: kết quả 2,5×10⁻⁵ T là thành phần nằm ngang (nhầm sin với cos); kết quả 5,0×10⁻⁵ T là toàn bộ B; kết quả 1,0×10⁻⁴ T khi chia B cho cos60° (một thành phần không thể lớn hơn B).\nMẹo: góc tính từ mặt phẳng ngang thì thành phần đứng dùng sin."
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
    "explanation": "Bước 1: Dùng T = N/(A·m) và định luật II Newton: 1 N = 1 kg·m/s².\nBước 2: Thay vào: 1 T = (kg·m·s⁻²)/(A·m). Mét ở tử và mẫu triệt tiêu, còn lại 1 T = kg·A⁻¹·s⁻².\nBước 3: Đối chiếu: kg·A·s⁻² nhầm ampe lên tử số; kg·m·A⁻¹·s⁻² chưa triệt tiêu mét (đó chính là đơn vị của N/A, tức B·l); kg·A⁻¹·s⁻¹ sai số mũ của giây vì s⁻² là từ gia tốc.\nKiểm tra: lực Lorentz f = qvB có đơn vị (A·s)·(m·s⁻¹)·(kg·A⁻¹·s⁻²) = kg·m·s⁻² = N, đúng đơn vị lực nên kết quả hợp lí.\nMẹo: Quy đổi qua công thức vật lí quen thuộc rồi triệt tiêu từng đơn vị; luôn đối chiếu ngược lại bằng một công thức khác để bắt lỗi số mũ."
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
    "explanation": "Bước 1: Dây vuông góc với B nên α = 90°, lực từ cực đại: F = B·I·l·sinα = B·I·l.\nBước 2: Thay số (đổi sẵn đơn vị SI): F = 0,5 × 2 × 0,4 × 1 = 0,4 N.\nBước 3: Kết quả F = 0,4 N. Kiểm tra đơn vị: T·A·m = [N/(A·m)]·A·m = N.\nKiểm tra: ước lượng 0,5 × 2 = 1 rồi nhân 0,4 được 0,4, cùng bậc độ lớn với kết quả.\nLỗi thường gặp: kết quả 0,1 N khi bỏ sót I và nhân 0,5 × 0,2 (nhầm l = 0,2); kết quả 2,5 N khi tính B·I/l = 0,5 × 2/0,4 (chia cho chiều dài thay vì nhân); kết quả 4 N do sai bậc 10 khi đổi đơn vị chiều dài.\nMẹo: với dây vuông góc thì chỉ cần nhân ba số B, I, l; chỉ cần nhân thêm sinα nếu đề cho góc khác 90°."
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
    "explanation": "Bước 1: Nhớ quy tắc bàn tay trái cho lực từ lên dòng điện: đặt bàn tay trái sao cho đường sức từ xuyên vào lòng bàn tay.\nBước 2: Khi đó chiều từ cổ tay đến đầu ngón tay giữa là chiều dòng điện; ngón tay cái choãi ra 90° chỉ chiều của lực từ F.\nBước 3: Loại trừ: chiều dòng điện do ngón giữa (hoặc chiều cổ tay đến ngón giữa) chỉ, không phải ngón cái; chiều đường sức không được chỉ bằng ngón tay nào mà là hướng xuyên vào lòng bàn tay; chiều chuyển động của electron ngược với chiều dòng điện quy ước, cũng không phải ngón cái chỉ.\nLưu ý: nếu hạt mang điện âm thì dùng chiều dòng điện quy ước (ngược chiều chuyển động của hạt).\nMẹo: \"Từ vào lòng tay, giữa chỉ dòng điện, cái chỉ lực\"."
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
    "explanation": "Bước 1: Lực từ lên đoạn dây: F = B·I·l·sinα, với α là góc giữa dây và véc-tơ B.\nBước 2: Dây song song với đường sức nghĩa là α = 0° (hoặc 180°), do đó sinα = 0 và F = 0.\nBước 3: Loại trừ: lực cực đại F = BIl chỉ xảy ra khi dây vuông góc với B (α = 90°); giá trị BIl/2 ứng với α = 30° (sin30° = 0,5); lực từ luôn vuông góc với cả dây lẫn B nên không bao giờ hướng dọc theo dây.\nKiểm tra: xét hai trường hợp đặc biệt α = 0° cho F nhỏ nhất (bằng 0) và α = 90° cho F lớn nhất, đúng với đồ thị hàm sin.\nỨng dụng: trong động cơ điện một chiều, các cạnh của khung dây phải cắt các đường sức mới có lực từ làm khung quay.\nMẹo: dây \"trượt dọc theo\" đường sức thì không bị lực từ."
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
    "explanation": "Bước 1: Dùng F = B·I·l·sinα với α là góc giữa dây và B, ở đây α = 30° (không phải 60°).\nBước 2: Thay số: F = 0,2 × 5 × 0,3 × sin30° = 0,3 × 0,5 = 0,15 N.\nBước 3: Kết quả F = 0,15 N, bằng một nửa lực cực đại 0,30 N.\nKiểm tra: lực cực đại khi vuông góc là BIl = 0,3 N; vì sin30° = 0,5 nên F phải bằng một nửa, tức 0,15 N, khớp.\nLỗi thường gặp: kết quả 0,26 N khi dùng sin60° (lấy nhầm góc giữa dây và mặt phẳng vuông góc với B); kết quả 0,30 N là lực cực đại, chỉ đúng khi dây vuông góc với B; kết quả 0,075 N khi nhân thêm một hệ số 0,5 lần nữa.\nMẹo: đọc kĩ đề xem góc cho là giữa dây và đường sức hay giữa dây và pháp tuyến/mặt phẳng, rồi mới chọn sin hay cos."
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
    "explanation": "Bước 1: Chọn hệ trục hệ tay phải: x hướng Đông, y hướng Bắc, z hướng lên trên. Dòng điện chạy từ Tây sang Đông nên I theo +x; từ trường B hướng lên nên theo +z.\nBước 2: Lực từ F ∝ I⃗ × B⃗ = x × z = −y, tức hướng về phía Nam.\nBước 3: Kiểm tra bằng bàn tay trái: để đường sức (hướng lên) xuyên vào lòng bàn tay (úp xuống), ngón giữa chỉ về phía Đông thì ngón cái choãi ra chỉ về phía Nam, khớp.\nLoại trừ: lực từ luôn vuông góc với cả dây và B nên không thể hướng thẳng đứng; hướng Bắc là hướng ngược lại (xảy ra nếu dòng điện đi từ Đông sang Tây hoặc B hướng xuống).\nLỗi thường gặp: đảo thứ tự tích có hướng (B × I thay vì I × B) sẽ cho hướng Bắc.\nMẹo: x × z = −y; nhớ vòng x → y → z → x là chiều dương của tích có hướng."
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
    "explanation": "Bước 1: Để thanh cân bằng, lực từ hướng lên phải bằng trọng lực: B·I·l = m·g (B vuông góc thanh nên sinα = 1).\nBước 2: Đổi đơn vị: m = 10 g = 0,01 kg; l = 20 cm = 0,2 m. Trọng lực P = 0,01 × 10 = 0,1 N.\nBước 3: I = mg/(B·l) = 0,1/(0,5 × 0,2) = 0,1/0,1 = 1 A.\nKiểm tra: thay ngược F = 0,5 × 1 × 0,2 = 0,1 N = mg, đúng.\nLỗi thường gặp: kết quả 0,2 A khi quên chia cho l (mg/B = 0,1/0,5); kết quả 0,5 A khi quên chia cho B (mg/l = 0,1/0,2); kết quả 10 A khi đổi sai 10 g = 0,1 kg (mg = 1 N).\nMẹo: luôn đổi gam sang kilôgam và xentimét sang mét trước khi thay số; bài cân bằng thì viết ngay \"lực từ = trọng lực\"."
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
    "explanation": "Bước 1: Công thức lực tương tác trên mỗi mét dây: F/l = 2×10⁻⁷·I₁I₂/d. Đổi d = 5 cm = 0,05 m.\nBước 2: Thay số: F/l = 2×10⁻⁷ × 10 × 10/0,05 = 2×10⁻⁷ × 2000 = 4×10⁻⁴ N/m.\nBước 3: Hai dòng điện song song cùng chiều thì hút nhau (ngược chiều thì đẩy nhau), nên đây là lực hút.\nKiểm tra: ước lượng 100/0,05 = 2000; 2×10⁻⁷ × 2×10³ = 4×10⁻⁴, khớp.\nLỗi thường gặp: kết quả có \"lực đẩy\" là nhầm bản chất (cùng chiều là hút); kết quả 2×10⁻³ N/m xuất hiện nếu lấy d = 1 cm; kết quả 4×10⁻⁶ N/m xuất hiện nếu lấy d = 5 m (quên đổi cm sang m).\nMẹo: \"cùng chiều hút, ngược chiều đẩy\" - ngược với tương tác của hai điện tích. Đây là cơ sở định nghĩa đơn vị ampe."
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
    "explanation": "Bước 1: Khung có N vòng, mặt phẳng khung song song với đường sức nên mômen lực từ cực đại: M = N·B·I·S (sinθ = 1 với θ là góc giữa B và mặt phẳng khung).\nBước 2: Diện tích S = 0,1 × 0,2 = 0,02 m². Thay số: M = 100 × 0,2 × 0,5 × 0,02.\nBước 3: Nhân dần: 100 × 0,2 = 20; 20 × 0,5 = 10; 10 × 0,02 = 0,2. Vậy M = 0,2 N·m.\nKiểm tra: đơn vị T·A·m² = N·m, đúng đơn vị mômen lực. Khi mặt phẳng khung vuông góc với B thì M = 0 (khung ở vị trí cân bằng).\nLỗi thường gặp: kết quả 0,002 N·m khi quên nhân số vòng N = 100; kết quả 0,4 N·m khi nhân thêm 2 (nhầm có hai cạnh); kết quả 2,0 N·m khi sai bậc 10 lúc đổi diện tích từ cm² sang m².\nMẹo: nhớ cụm \"NBIS\" và đổi cm² sang m² (1 cm² = 10⁻⁴ m²)."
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
    "explanation": "Bước 1: Vẽ lực: trọng lực P = mg hướng xuống; lực từ F = B·I·l nằm ngang (vuông góc với B thẳng đứng và vuông góc thanh); phản lực N vuông góc mặt ray. Chiếu lên phương dọc theo ray nghiêng α = 30°.\nBước 2: Cân bằng dọc ray: F·cos30° = mg·sin30°, suy ra B·I·l = mg·tan30°.\nBước 3: I = mg·tan30°/(B·l) = 0,02 × 10 × 0,5774/(0,5 × 0,2) = 0,11547/0,1 ≈ 1,155 A ≈ 1,15 A.\nKiểm tra: nếu α = 45° thì tan = 1, I = mg/(Bl) = 2 A; với 30° nhỏ hơn nên I nhỏ hơn 2 A, hợp lí.\nLỗi thường gặp: kết quả 1,00 A ứng với trường hợp lực từ song song mặt ray (BIl = mg sin30°); kết quả 1,73 A khi dùng BIl = mg cos30°; kết quả 2,00 A khi cho BIl = mg (bỏ qua độ nghiêng).\nMẹo: lực nằm ngang và trọng lực trên mặt phẳng nghiêng luôn cho F = mg·tanα."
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
    "explanation": "Bước 1: Từ F = B·I·l, đồ thị F theo I là đường thẳng qua gốc có hệ số góc k = B·l.\nBước 2: Tính hệ số góc: F/I = 20 mN/1 A = 40 mN/2 A = 60 mN/3 A = 20 mN/A = 0,02 N/A (đổi mN sang N).\nBước 3: B = k/l = 0,02/0,05 = 0,4 T (đổi l = 5 cm = 0,05 m).\nKiểm tra: ba cặp số đo cùng cho tỉ số 20 mN/A nên số liệu tuyến tính, nhất quán; thay ngược F = 0,4 × 1 × 0,05 = 0,02 N = 20 mN.\nLỗi thường gặp: kết quả 0,8 T khi lấy l = 0,025 m (nửa chiều dài); kết quả 0,04 T khi đổi sai 5 cm = 0,5 m; kết quả 20 T khi quên đổi mN sang N và cm sang m.\nMẹo: dùng hệ số góc của đồ thị (hoặc trung bình nhiều cặp) giúp giảm sai số ngẫu nhiên so với chỉ dùng một lần đo."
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
    "explanation": "Bước 1: Electron vuông góc với từ trường nên α = 90°, lực Lorentz có độ lớn f = |q|·v·B·sinα = |q|vB.\nBước 2: Thay số: f = 1,6×10⁻¹⁹ × 2×10⁶ × 0,5. Nhân các hệ số: 1,6 × 2 × 0,5 = 1,6; số mũ: 10⁻¹⁹ × 10⁶ = 10⁻¹³.\nBước 3: Vậy f = 1,6×10⁻¹³ N.\nKiểm tra: đơn vị C·(m/s)·T = N; bậc độ lớn 10⁻¹⁹ × 10⁶ = 10⁻¹³ hợp lí.\nLỗi thường gặp: kết quả 3,2×10⁻¹³ N khi quên hệ số 0,5 của B (hoặc nhân đôi); kết quả 8,0×10⁻¹⁴ N khi chia thêm 2; kết quả 1,6×10⁻²⁵ N khi cộng nhầm số mũ (lấy 10⁻¹⁹ × 10⁻⁶).\nLưu ý: dấu của điện tích chỉ quyết định chiều lực (đổi chiều với electron), còn độ lớn dùng |q|.\nMẹo: gom hệ số và số mũ riêng để khỏi sai bậc 10."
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
    "explanation": "Bước 1: Lực Lorentz f⃗ = q·v⃗ × B⃗ luôn vuông góc với v⃗.\nBước 2: Công suất tức thời của lực P = f⃗·v⃗ = 0, nên lực không sinh công, không làm đổi động năng, tức độ lớn vận tốc không đổi; lực chỉ làm đổi hướng vận tốc. Với v ⊥ B hạt chuyển động tròn đều.\nBước 3: Loại trừ: \"tăng tốc độ\" sai vì lực không sinh công; \"chuyển động thẳng đều\" chỉ khi v song song B (f = 0); \"cùng phương với vận tốc\" trái bản chất tích có hướng (lực luôn vuông góc v).\nKiểm tra: chuyển động tròn đều có lực hướng tâm vuông góc vận tốc và không đổi tốc độ, khớp với kết luận.\nMẹo: muốn tăng tốc hạt phải dùng điện trường; từ trường chỉ lái hạt (như trong cyclotron, ống tia âm cực)."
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
    "explanation": "Bước 1: Lực Lorentz có độ lớn f = |q|·v·B·sinα với α là góc giữa v⃗ và B⃗.\nBước 2: Hạt chuyển động song song với đường sức thì α = 0° nên sinα = 0, f = 0. Không có lực tác dụng (bỏ qua trọng lực) nên theo định luật I Newton hạt giữ nguyên vận tốc: chuyển động thẳng đều.\nBước 3: Loại trừ: chuyển động tròn đều chỉ xảy ra khi v vuông góc B; quỹ đạo parabol xuất hiện trong điện trường đều (hạt bay vuông góc E), không phải trong từ trường; hạt không thể đứng yên vì ban đầu đã có vận tốc và không có lực hãm.\nKiểm tra: ba trường hợp v ∥ B (thẳng đều), v ⊥ B (tròn đều), v xiên góc (xoắn ốc).\nMẹo: nhớ bộ ba \"song song - vuông góc - xiên\" ứng với \"thẳng - tròn - xoắn ốc\"."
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
    "explanation": "Bước 1: Lực Lorentz là lực hướng tâm: |q|·v·B = m·v²/r, suy ra r = m·v/(|q|·B).\nBước 2: Thay số: tử số m·v = 9,1×10⁻³¹ × 2×10⁶ = 1,82×10⁻²⁴; mẫu số |q|B = 1,6×10⁻¹⁹ × 10⁻³ = 1,6×10⁻²².\nBước 3: r = 1,82×10⁻²⁴/1,6×10⁻²² ≈ 1,14×10⁻² m = 1,14 cm.\nKiểm tra: bậc độ lớn: 1,8/1,6 ≈ 1,1 và 10⁻²⁴/10⁻²² = 10⁻², nên r ≈ 1 cm, khớp.\nLỗi thường gặp: kết quả 11,4 cm hoặc 0,114 cm do sai bậc 10 khi tính luỹ thừa; kết quả 2,28 cm khi nhân đôi tử số (dùng 2mv).\nNhận xét: r tỉ lệ thuận với tốc độ v và nghịch với B.\nMẹo: dùng máy tính nhập 9,1E-31 × 2E6 ÷ (1,6E-19 × 1E-3) để tránh sai số mũ."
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
    "explanation": "Bước 1: Chu kì quay T = 2πr/v. Thay r = mv/(eB) được T = 2πm/(eB), không phụ thuộc tốc độ v.\nBước 2: Thay số: tử số 2π × 9,1×10⁻³¹ = 5,72×10⁻³⁰; mẫu số 1,6×10⁻¹⁹ × 0,01 = 1,6×10⁻²¹.\nBước 3: T = 5,72×10⁻³⁰/1,6×10⁻²¹ ≈ 3,57×10⁻⁹ s ≈ 3,6 ns.\nKiểm tra: tần số f = 1/T ≈ 2,8×10⁸ Hz, khớp với quy tắc nhớ nhanh f ≈ 28 GHz cho mỗi tesla (0,01 T cho 0,28 GHz); chu kì cỡ nanô giây là hợp lí cho electron trong từ trường cỡ chục mT.\nLỗi thường gặp: kết quả 5,69×10⁻¹⁰ s khi quên hệ số 2π; kết quả 3,57×10⁻⁸ s khi dùng B = 0,001 T; kết quả 1,79×10⁻⁹ s khi dùng πm thay vì 2πm.\nMẹo: vì T không phụ thuộc v nên cyclotron dùng điện áp xoay chiều tần số cố định để gia tốc hạt."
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
    "explanation": "Bước 1: Bán kính quỹ đạo r = m·v/(|q|·B). Với cùng v, cùng B và cùng độ lớn điện tích |q| = e thì r tỉ lệ thuận với khối lượng m.\nBước 2: r_p/r_e = m_p/m_e ≈ 1836 ≈ 1,8×10³.\nBước 3: Loại trừ: giá trị 43 là √1836, chỉ đúng khi hai hạt có cùng động năng (khi đó r tỉ lệ √m), không phải cùng tốc độ; giá trị 1/1836 là đảo tỉ số; giá trị 1 chỉ khi hai hạt cùng khối lượng.\nKiểm tra: proton nặng hơn electron nên \"khó bẻ cong\" hơn, bán kính phải lớn hơn, tỉ số phải lớn hơn 1.\nLưu ý: hai hạt còn quay ngược chiều nhau vì điện tích trái dấu.\nMẹo: so sánh hai hạt trong cùng từ trường thì đưa về dạng tỉ số, các đại lượng giống nhau sẽ triệt tiêu ngay."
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
    "explanation": "Bước 1: Chọn hệ trục: x hướng Đông, y hướng Bắc, z hướng lên. Vận tốc v theo +x, B theo +z.\nBước 2: Với điện tích dương, v⃗ × B⃗ = x × z = −y (hướng Nam). Electron mang điện tích âm nên lực ngược lại: hướng +y, tức về phía Bắc.\nBước 3: Loại trừ: hướng Nam là hướng lực nếu hạt là proton; hướng thẳng đứng sai vì lực luôn vuông góc với B; hướng Tây sai vì lực luôn vuông góc với v (electron đang bay về phía Đông nên lực không thể nằm trên phương Đông - Tây).\nKiểm tra: lực vuông góc cả v (Đông - Tây) lẫn B (thẳng đứng) nên chỉ có thể nằm theo trục Bắc - Nam, thu hẹp còn hai khả năng, rồi dùng dấu điện tích chọn hướng.\nLỗi thường gặp: quên đổi chiều lực với điện tích âm.\nMẹo: dùng bàn tay trái với chiều dòng điện quy ước ngược chiều electron."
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
    "explanation": "Bước 1: Hạt đi thẳng khi lực điện cân bằng lực từ (hai lực ngược chiều, cùng độ lớn): |q|E = |q|vB.\nBước 2: Rút gọn |q| được v = E/B.\nBước 3: Thay số: v = 5×10³/0,1 = 5×10⁴ m/s.\nKiểm tra đơn vị: (V/m)/T = (N/C)/(N·s/(C·m)) = m/s, đúng đơn vị vận tốc.\nNhận xét: kết quả không phụ thuộc điện tích và khối lượng hạt, nên thiết bị chỉ chọn lọc theo vận tốc; hạt nhanh hơn hoặc chậm hơn v = E/B sẽ bị lệch về một phía.\nLỗi thường gặp: kết quả 5×10² m/s khi nhân E·B; kết quả 2×10⁻⁵ m/s khi lấy B/E; kết quả 2×10⁻³ m/s khi lấy 1/(E·B).\nMẹo: nhớ v = E/B (\"điện chia từ\"); điều kiện đi thẳng chỉ dùng khi E, B, v đôi một vuông góc."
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
    "explanation": "Bước 1: Tăng tốc từ nghỉ: động năng thu được bằng công của điện trường, eU = ½mv², suy ra v = √(2eU/m).\nBước 2: Thay số: 2eU/m = 2 × 1,6×10⁻¹⁹ × 1000/1,67×10⁻²⁷ = 1,916×10¹¹, do đó v ≈ 4,38×10⁵ m/s.\nBước 3: Vào từ trường: r = mv/(eB) = 1,67×10⁻²⁷ × 4,38×10⁵/(1,6×10⁻¹⁹ × 0,1) = 7,31×10⁻²²/1,6×10⁻²⁰ ≈ 4,57×10⁻² m = 4,57 cm.\nKiểm tra bằng công thức gọn: r = (1/B)√(2mU/e) = 10·√(2 × 1,67×10⁻²⁷ × 1000/1,6×10⁻¹⁹) = 10 × √(2,09×10⁻⁵) ≈ 10 × 4,57×10⁻³ = 4,57×10⁻² m, khớp.\nLỗi thường gặp: kết quả 3,23 cm khi quên hệ số 2 (v = √(eU/m)); kết quả 6,46 cm khi nhân thêm √2; kết quả 0,457 cm do sai bậc 10.\nMẹo: kết hợp hai công thức thành r = (1/B)√(2mU/e)."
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
    "explanation": "Bước 1: Phân tích vận tốc: v⊥ = v·sinα = 4×10⁶ × sin30° = 2×10⁶ m/s (vuông góc B, gây chuyển động tròn); v∥ = v·cosα ≈ 3,46×10⁶ m/s (song song B, gây chuyển động tịnh tiến thẳng đều).\nBước 2: Bán kính xoắn ốc chỉ phụ thuộc v⊥: r = m·v⊥/(eB) = 9,1×10⁻³¹ × 2×10⁶/(1,6×10⁻¹⁹ × 2×10⁻³) = 1,82×10⁻²⁴/3,2×10⁻²².\nBước 3: r ≈ 5,69×10⁻³ m = 5,69 mm. (Bước xoắn: T = 2πm/(eB) ≈ 1,79×10⁻⁸ s, h = v∥·T ≈ 6,2 cm.)\nKiểm tra: v⊥ < v nên r phải nhỏ hơn bán kính nếu hạt bay vuông góc với cùng v (11,4 mm), kết quả 5,69 mm bằng đúng một nửa vì sin30° = 0,5.\nLỗi thường gặp: kết quả 11,4 mm khi dùng cả v; kết quả 9,85 mm khi dùng v∥ thay v⊥ (nhầm sin với cos); kết quả 2,84 mm khi chia 2 thêm.\nMẹo: góc cho là góc giữa v và B thì thành phần vuông góc dùng sin."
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
    "explanation": "Bước 1: Dòng điện thẳng dài trong chân không gây ra cảm ứng từ B = 2×10⁻⁷·I/r (tương đương μ₀I/(2πr)), với r là khoảng cách từ điểm đang xét tới dây.\nBước 2: Đổi r = 10 cm = 0,1 m, thay số: B = 2×10⁻⁷ × 5/0,1 = 2×10⁻⁷ × 50.\nBước 3: B = 1×10⁻⁵ T.\nKiểm tra: ước lượng 2×10⁻⁷ × 50 = 100×10⁻⁷ = 10⁻⁵ T; đơn vị T. Kết quả cùng bậc với từ trường Trái Đất (5×10⁻⁵ T) nên hợp lí cho dòng 5 A ở cách 10 cm.\nLỗi thường gặp: kết quả 1×10⁻⁶ T khi đổi sai r = 1 m; kết quả 1×10⁻⁴ T khi đổi sai r = 0,01 m; kết quả 5×10⁻⁵ T khi dùng r = 0,02 m hoặc nhầm hệ số công thức.\nMẹo: B tỉ lệ thuận với I, tỉ lệ nghịch với r; nhớ luôn đổi cm sang m trước khi thay số."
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
    "explanation": "Bước 1: Quy tắc nắm tay phải cho dòng điện thẳng: nắm bàn tay phải sao cho ngón cái choãi ra chỉ chiều dòng điện.\nBước 2: Khi đó bốn ngón tay còn lại khum quanh dây chỉ chiều của các đường sức từ. Các đường sức này là những đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây, có tâm trên dây.\nBước 3: Loại trừ: lực từ lên dây là khái niệm khác, xác định bằng quy tắc bàn tay trái; electron chuyển động ngược chiều dòng điện quy ước nên không phải chiều các ngón tay; dây trung hòa điện nên dòng điện không tạo ra điện trường xung quanh, vậy \"chiều của điện trường\" sai.\nKiểm tra: nếu đổi chiều dòng điện thì đường sức đổi chiều (ngón cái ngược lại), đúng với thực nghiệm dùng kim nam châm.\nMẹo: \"Cái chỉ dòng, bốn ngón chỉ từ\" (nắm tay phải); ống dây và vòng dây thì ngược lại: bốn ngón chỉ dòng, ngón cái chỉ từ."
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
    "explanation": "Bước 1: Từ trường trong lòng ống dây dài là từ trường đều, B = μ₀·n·I, với n là số vòng dây trên mỗi mét chiều dài. Đề cho n = 1000 vòng/m, I = 2 A.\nBước 2: Thay số: B = 4π×10⁻⁷ × 1000 × 2 = 4π×10⁻⁷ × 2000 = 8π×10⁻⁴ T.\nBước 3: Tính: 8π ≈ 25,13 nên B ≈ 2,513×10⁻³ T ≈ 2,51×10⁻³ T.\nKiểm tra: 4π×10⁻⁷ ≈ 1,26×10⁻⁶; nhân 2000 được 2,5×10⁻³, khớp.\nLỗi thường gặp: kết quả 1,26×10⁻³ T khi quên nhân cường độ 2 A (chỉ có μ₀n); kết quả 2,51×10⁻⁶ T khi bỏ qua n = 1000; kết quả 5,03×10⁻³ T khi nhân đôi (dùng 2μ₀nI, nhầm với công thức vòng dây).\nMẹo: B trong ống dây không phụ thuộc đường kính ống, chỉ phụ thuộc n và I."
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
    "explanation": "Bước 1: Tính số vòng trên mỗi mét: n = N/l = 500/0,5 = 1000 vòng/m (đổi l = 50 cm = 0,5 m).\nBước 2: B = μ₀·n·I = 4π×10⁻⁷ × 1000 × 1,5 = 4π×10⁻⁷ × 1500 = 6π×10⁻⁴ T.\nBước 3: 6π ≈ 18,85 nên B ≈ 1,885×10⁻³ T.\nKiểm tra: từ N, l có thể dùng công thức B = μ₀NI/l = 4π×10⁻⁷ × 500 × 1,5/0,5 cho cùng kết quả 1,885×10⁻³ T.\nLỗi thường gặp: kết quả 9,42×10⁻⁴ T khi lấy n = N = 500 (quên chia cho chiều dài 0,5 m); kết quả 3,77×10⁻³ T khi nhân đôi; kết quả 1,885×10⁻⁵ T khi sai bậc 100 lúc đổi đơn vị.\nMẹo: n là số vòng trên đơn vị chiều dài chứ không phải tổng số vòng; luôn đổi chiều dài sang mét trước."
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
    "explanation": "Bước 1: Dòng điện thẳng dài có B = 2×10⁻⁷·I/r, nên B tỉ lệ thuận với I và tỉ lệ nghịch với r.\nBước 2: Lập tỉ số: B₂/B₁ = (I₂/I₁)·(r₁/r₂) = 3 × (1/6) = 1/2.\nBước 3: Vậy cảm ứng từ giảm đi 2 lần.\nKiểm tra bằng số cụ thể: chọn I = 1 A, r = 1 m thì B₁ = 2×10⁻⁷ T; khi I = 3 A, r = 6 m thì B₂ = 2×10⁻⁷ × 3/6 = 1×10⁻⁷ T, bằng B₁/2.\nLỗi thường gặp: kết luận \"tăng 2 lần\" do đảo tỉ số; \"không đổi\" chỉ đúng nếu I và r tăng cùng tỉ lệ; \"giảm 18 lần\" do nhân 3 × 6 thay vì chia 3 cho 6 (coi B ∝ 1/(I·r)).\nMẹo: bài so sánh thì viết tỉ số rồi triệt tiêu; đại lượng tỉ lệ nghịch thì viết ở dạng phân số đảo."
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
    "explanation": "Bước 1: Mỗi dây cách điểm đang xét 10 cm = 0,1 m, gây ra B₁ = B₂ = 2×10⁻⁷ × 10/0,1 = 2×10⁻⁵ T.\nBước 2: Xác định hướng bằng quy tắc nắm tay phải cho từng dây. Với hai dòng điện ngược chiều, tại điểm nằm giữa hai dây các véc-tơ B₁ và B₂ cùng hướng.\nBước 3: B = B₁ + B₂ = 4×10⁻⁵ T.\nKiểm tra: dòng ngược chiều thì ở giữa từ trường được tăng cường, còn ở ngoài khoảng giữa hai dây từ trường bị triệt tiêu một phần, thỏa quy tắc chung.\nLỗi thường gặp: kết quả 0 là kết quả đúng cho hai dòng cùng chiều (B₁ và B₂ ngược hướng); kết quả 2×10⁻⁵ T chỉ là từ trường của một dây; kết quả 8×10⁻⁵ T do nhân đôi thêm lần nữa.\nMẹo: giữa hai dòng cùng chiều thì triệt tiêu, giữa hai dòng ngược chiều thì cộng lại."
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
    "explanation": "Bước 1: Tại tâm vòng dây tròn có N vòng: B = 2π×10⁻⁷·N·I/R. Đề cho N = 1, I = 5 A, R = 5 cm = 0,05 m.\nBước 2: Thay số: B = 2π×10⁻⁷ × 5/0,05 = 2π×10⁻⁷ × 100 = 2π×10⁻⁵ T.\nBước 3: 2π ≈ 6,283 nên B ≈ 6,28×10⁻⁵ T.\nKiểm tra: so với dây thẳng dài cùng dòng điện và khoảng cách (2×10⁻⁵ T), từ trường tại tâm vòng lớn hơn π lần ≈ 3,14, ta có 2×10⁻⁵ × 3,14 = 6,28×10⁻⁵ T, khớp.\nLỗi thường gặp: kết quả 3,14×10⁻⁵ T khi dùng π thay cho 2π; kết quả 1,26×10⁻⁴ T khi lấy R = 2,5 cm (lẫn đường kính với bán kính); kết quả 2,0×10⁻⁵ T khi dùng nhầm công thức dây thẳng.\nMẹo: nhớ cặp công thức 2×10⁻⁷·I/r (dây thẳng) và 2π×10⁻⁷·NI/R (tâm vòng dây)."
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
    "explanation": "Bước 1: Giữa hai dây dẫn cùng chiều thì B₁ và B₂ ngược hướng, nên B tổng hợp bằng 0 khi B₁ = B₂, tức 2×10⁻⁷·I₁/r₁ = 2×10⁻⁷·I₂/r₂, suy ra I₁/r₁ = I₂/r₂.\nBước 2: 6/r₁ = 9/r₂ nên r₂ = 1,5·r₁. Kết hợp r₁ + r₂ = 10 cm: 2,5·r₁ = 10 nên r₁ = 4 cm (và r₂ = 6 cm).\nBước 3: Điểm M cách dây thứ nhất 4 cm (gần dây có dòng điện nhỏ hơn).\nKiểm tra: B₁ ∝ 6/4 = 1,5 và B₂ ∝ 9/6 = 1,5, bằng nhau và ngược hướng nên tổng bằng 0.\nLỗi thường gặp: kết quả 5 cm là điểm chính giữa (chỉ đúng khi I₁ = I₂); kết quả 6 cm là khoảng cách tới dây thứ hai; kết quả 3,3 cm không thỏa I₁/r₁ = I₂/r₂ (khi đó r₂ = 6,7 cm và B₁ vẫn lớn hơn B₂).\nMẹo: điểm B = 0 nằm gần dây có dòng yếu hơn, tỉ lệ r₁/r₂ = I₁/I₂."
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
    "explanation": "Bước 1: Mỗi dây thẳng dài gây ra tại M: B₁ = B₂ = 2×10⁻⁷ × 10/0,1 = 2×10⁻⁵ T.\nBước 2: Hai véc-tơ vuông góc nhau nên B = √(B₁² + B₂²) = √(2 × (2×10⁻⁵)²) = 2×10⁻⁵ × √2.\nBước 3: B ≈ 2×10⁻⁵ × 1,414 ≈ 2,83×10⁻⁵ T.\nKiểm tra: kết quả phải nằm giữa |B₁ - B₂| = 0 và B₁ + B₂ = 4×10⁻⁵ T; 2,83×10⁻⁵ T thỏa điều kiện.\nLỗi thường gặp: kết quả 4×10⁻⁵ T là khi hai véc-tơ cùng hướng (cộng độ lớn); kết quả 0 là khi ngược hướng; kết quả 2×10⁻⁵ T chỉ là từ trường của một dây.\nMẹo: hai véc-tơ bằng nhau và vuông góc thì tổng hợp bằng cạnh huyền tam giác vuông cân, tức bằng √2 lần mỗi véc-tơ."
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
    "explanation": "Bước 1: Khi chưa có lõi: B₀ = μ₀·n·I = 4π×10⁻⁷ × 1000 × 0,5 = 6,28×10⁻⁴ T.\nBước 2: Lõi sắt từ có độ từ thẩm tương đối μ làm tăng cảm ứng từ lên μ lần: B = μ·B₀ = 500 × 6,28×10⁻⁴ ≈ 0,314 T.\nBước 3: Cảm ứng từ trong lõi sắt B ≈ 0,314 T.\nKiểm tra: dùng trực tiếp B = μμ₀nI = 500 × 4π×10⁻⁷ × 1000 × 0,5 = 500 × 6,28×10⁻⁴ ≈ 0,314 T. Giá trị cỡ phần mười tesla là hợp lí cho nam châm điện cỡ nhỏ.\nLỗi thường gặp: kết quả 6,28×10⁻⁴ T là cảm ứng từ khi chưa có lõi; kết quả 0,628 T do dùng I = 1 A hoặc μ = 1000; kết quả 0,157 T do dùng μ = 250.\nMẹo: sắt từ khuếch đại từ trường μ lần, đó là cơ sở của nam châm điện mạnh và lõi máy biến áp."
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
    "explanation": "Bước 1: Từ thông qua khung phẳng: Φ = B·S·cosα, với α là góc giữa pháp tuyến của khung và véc-tơ B.\nBước 2: Khung vuông góc với đường sức thì pháp tuyến song song với B, nên α = 0° và cosα = 1. Φ = B·S = 0,2 × 0,05 = 0,01 Wb.\nBước 3: Từ thông bằng 0,01 Wb (đơn vị: T·m² = Wb).\nKiểm tra: đây là giá trị cực đại của từ thông qua khung này; khi khung song song với đường sức (α = 90°) thì Φ = 0.\nLỗi thường gặp: kết quả 0,25 Wb khi cộng B với S (0,2 + 0,05); kết quả 4 Wb khi chia B cho S; kết quả 0 Wb ứng với khung song song đường sức.\nMẹo: \"khung vuông góc đường sức\" nghĩa là các đường sức xuyên thẳng qua khung nên từ thông lớn nhất; luôn xác định góc giữa pháp tuyến và B, không phải giữa mặt phẳng khung và B."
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
    "explanation": "Bước 1: Hiện tượng cảm ứng điện từ: trong mạch kín xuất hiện suất điện động cảm ứng, và dòng điện cảm ứng, khi từ thông qua mạch biến thiên theo thời gian (|e| = |ΔΦ|/Δt).\nBước 2: Từ thông biến thiên có thể do B thay đổi, diện tích S thay đổi hoặc góc α giữa pháp tuyến và B thay đổi. Nếu Φ không đổi thì e = 0.\nBước 3: Loại trừ: đặt mạch trong từ trường mạnh nhưng đứng yên (Φ không đổi) thì không có dòng cảm ứng; đặt gần nam châm mà không chuyển động tương đối cũng không có; \"có từ thông dù không đổi\" sai vì chỉ có từ thông thì chưa đủ, cần sự biến thiên.\nKiểm tra: nối vòng dây với điện kế rồi cắm nam châm vào, kim điện kế lệch khi nam châm chuyển động và về 0 khi nam châm dừng lại.\nMẹo: nhớ câu \"biến thiên mới sinh cảm ứng\", mạnh hay yếu không quan trọng."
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
    "explanation": "Bước 1: Công thức từ thông Φ = B·S·cosα cho: [Φ] = tesla × mét vuông = T·m². Đơn vị này được đặt tên là vêbe (Wb), nghĩa là 1 Wb = 1 T·m².\nBước 2: Loại trừ: T/m² bị chia cho diện tích; T·m thiếu số mũ 2 của diện tích; N·m/A² không phải đơn vị của từ thông mà là đơn vị henry (H) của độ tự cảm (1 H = 1 Wb/A = 1 N·m/A²).\nBước 3: Ngoài ra, từ định luật Faraday e = ΔΦ/Δt suy ra 1 Wb = 1 V·s, giúp kiểm tra chéo đơn vị.\nKiểm tra: 1 V·s = 1 (J/C)·s = 1 (N·m/(A·s))·s = N·m/A, mà 1 T·m² = [N/(A·m)]·m² = N·m/A, hai cách cho cùng kết quả.\nMẹo: nhớ cặp \"Wb = T·m² = V·s\" để đổi đơn vị nhanh trong các bài suất điện động cảm ứng."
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
    "explanation": "Bước 1: Diện tích khung S = 0,2 × 0,1 = 0,02 m².\nBước 2: Mặt phẳng khung hợp với đường sức một góc 30° nên pháp tuyến hợp với B góc α = 90° - 30° = 60°.\nBước 3: Φ = B·S·cosα = 0,4 × 0,02 × cos60° = 0,008 × 0,5 = 4×10⁻³ Wb.\nKiểm tra: từ thông cực đại BS = 8×10⁻³ Wb (khi vuông góc); khung nghiêng nên Φ nhỏ hơn, và bằng B·S·sin30° = 4×10⁻³ Wb, khớp.\nLỗi thường gặp: kết quả 6,93×10⁻³ Wb khi dùng cos30° (nhầm góc giữa mặt phẳng và B với góc giữa pháp tuyến và B); kết quả 8×10⁻³ Wb khi bỏ cosα; kết quả 4×10⁻² Wb do sai bậc 10.\nMẹo: góc cho là giữa mặt phẳng khung và B thì dùng Φ = BS·sin(góc đó)."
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
    "explanation": "Bước 1: Suất điện động cảm ứng trong cuộn dây N vòng: |e| = N·|ΔΦ|/Δt, với ΔΦ là độ biến thiên từ thông qua mỗi vòng.\nBước 2: ΔΦ = 0,02 - 0,08 = -0,06 Wb nên |ΔΦ| = 0,06 Wb. Thay số: |e| = 50 × 0,06/0,03 = 3/0,03 = 100 V.\nBước 3: Độ lớn suất điện động |e| = 100 V.\nKiểm tra: tốc độ biến thiên từ thông mỗi vòng là 0,06/0,03 = 2 Wb/s, nhân 50 vòng được 100 V, khớp.\nLỗi thường gặp: kết quả 2 V khi quên nhân số vòng N; kết quả 33,3 V khi dùng từ thông cuối thay cho độ biến thiên (50 × 0,02/0,03); kết quả 133 V khi dùng từ thông đầu (50 × 0,08/0,03).\nMẹo: luôn dùng ΔΦ = Φ cuối - Φ đầu; dấu trừ trong e = -NΔΦ/Δt chỉ cho biết chiều (định luật Lenz), độ lớn lấy giá trị tuyệt đối."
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
    "explanation": "Bước 1: Dòng cảm ứng chỉ xuất hiện khi từ thông Φ = BS·cosα qua vòng dây biến thiên. Cần kiểm tra Φ trong từng tình huống.\nBước 2: Đưa nam châm từ ngoài vào trong vòng dây làm từ trường qua vòng thay đổi, Φ biến thiên, nên có dòng cảm ứng.\nBước 3: Loại trừ: nam châm đứng yên gần vòng dây thì Φ không đổi; vòng dây đứng yên trong từ trường đều không đổi thì Φ không đổi; quay vòng dây quanh trục trùng với một đường sức thì mặt phẳng vòng luôn song song với B, Φ luôn bằng 0 và không đổi, nên không có dòng cảm ứng.\nKiểm tra: tình huống duy nhất có chuyển động tương đối làm đổi số đường sức xuyên qua vòng là nam châm cắm vào vòng dây.\nMẹo: phân biệt \"có từ thông\" (Φ ≠ 0) với \"từ thông biến thiên\" (ΔΦ ≠ 0); chỉ cái thứ hai mới tạo dòng cảm ứng."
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
    "explanation": "Bước 1: Độ lớn suất điện động cảm ứng trong một vòng dây: |e| = |ΔΦ|/Δt, chính là độ dốc của đồ thị Φ theo t.\nBước 2: Trong 0,2 s đầu: ΔΦ = 0,06 - 0 = 0,06 Wb nên |e| = 0,06/0,2 = 0,3 V.\nBước 3: Trong 0,1 s sau, từ thông không đổi nên ΔΦ = 0 và e = 0 (đề chỉ hỏi 0,2 s đầu).\nKiểm tra: đơn vị Wb/s = V; 0,06 chia 0,2 là phép chia cho số nhỏ hơn 1 nên kết quả phải lớn hơn 0,06, tức 0,3 V hợp lí.\nLỗi thường gặp: kết quả 0,06 V chính là độ biến thiên từ thông 0,06 Wb bị đọc nhầm đơn vị; kết quả 0,012 V khi nhân ΔΦ với Δt (0,06 × 0,2); kết quả 0,2 V là khoảng thời gian, không phải suất điện động.\nMẹo: đồ thị Φ(t) thẳng thì e không đổi, nằm ngang thì e = 0."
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
    "explanation": "Bước 1: Thanh trượt cắt đường sức sinh ra suất điện động e = B·l·v = 0,2 × 0,5 × 4 = 0,4 V. Dòng điện trong mạch I = e/R = 0,4/2 = 0,2 A.\nBước 2: Lực từ cản chuyển động F = B·I·l = 0,2 × 0,2 × 0,5 = 0,02 N. Thanh trượt đều nên lực kéo bằng lực từ, công suất cơ P = F·v = 0,02 × 4 = 0,08 W.\nBước 3: Kiểm tra bằng công suất điện: P = e·I = 0,4 × 0,2 = 0,08 W (cũng bằng I²R = 0,04 × 2 = 0,08 W), khớp, đúng với bảo toàn năng lượng.\nLỗi thường gặp: kết quả 0,4 W là con số của suất điện động 0,4 V bị nhầm sang công suất; kết quả 0,16 W do nhân đôi; kết quả 0,02 W là con số của lực từ (quên nhân tốc độ).\nMẹo: công suất cơ kéo thanh đều chuyển hết thành nhiệt Joule trên điện trở: Fv = e²/R = B²l²v²/R."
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
    "explanation": "Bước 1: Từ thông qua vòng dây vuông góc với từ trường: Φ = B·S = 0,2t·S. Diện tích S = πr² = π × (0,05)² ≈ 7,85×10⁻³ m².\nBước 2: Suất điện động cảm ứng |e| = |dΦ/dt| = 0,2 × S (vì dB/dt = 0,2 T/s không đổi) = 0,2 × 7,85×10⁻³ ≈ 1,57×10⁻³ V.\nBước 3: Vậy |e| ≈ 1,57×10⁻³ V, không đổi theo thời gian.\nKiểm tra: ước lượng 0,2 × 8×10⁻³ = 1,6×10⁻³ V, khớp với kết quả.\nLỗi thường gặp: kết quả 5,0×10⁻⁴ V khi tính diện tích S = r² (quên π); kết quả 6,28×10⁻³ V khi lấy đường kính 0,1 m làm bán kính; kết quả 0,2 V khi quên nhân diện tích (chỉ lấy dB/dt).\nMẹo: B biến thiên đều thì e = (dB/dt)·S·cosα; nhớ đổi r sang mét và dùng S = πr²."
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
    "explanation": "Bước 1: Suất điện động cảm ứng |e| = N·ΔΦ/Δt, dòng điện I = e/R = N·ΔΦ/(R·Δt).\nBước 2: Điện lượng q = I·Δt = N·ΔΦ/R (thời gian Δt triệt tiêu).\nBước 3: Thay số: q = 50 × 4×10⁻³/10 = 0,2/10 = 2×10⁻² C.\nKiểm tra: đơn vị Wb/Ω = (V·s)/Ω = A·s = C, đúng đơn vị điện lượng.\nNhận xét: điện lượng chỉ phụ thuộc vào độ biến thiên từ thông ΔΦ, số vòng và điện trở, không phụ thuộc tốc độ biến thiên; biến thiên nhanh thì dòng lớn nhưng thời gian ngắn, biến thiên chậm thì dòng nhỏ nhưng kéo dài.\nLỗi thường gặp: kết quả 4×10⁻⁴ C khi quên nhân N; kết quả 2×10⁻³ C khi dùng R = 100 Ω; kết quả 0,2 C khi quên chia cho R.\nMẹo: công thức q = NΔΦ/R dùng nhanh cho mọi bài \"điện lượng qua mạch khi từ thông thay đổi\"."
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
    "explanation": "Bước 1: Định luật Lenz: dòng điện cảm ứng trong mạch kín có chiều sao cho từ trường do nó sinh ra chống lại nguyên nhân sinh ra nó, tức chống lại sự biến thiên của từ thông qua mạch.\nBước 2: Cụ thể, nếu Φ tăng thì từ trường cảm ứng ngược chiều từ trường ngoài; nếu Φ giảm thì cùng chiều từ trường ngoài.\nBước 3: Loại trừ: \"luôn cùng chiều từ trường ngoài\" và \"làm tăng từ thông\" dẫn tới sự khuếch đại dòng điện, trái với bảo toàn năng lượng; \"luôn chạy theo chiều kim đồng hồ\" sai vì chiều phụ thuộc tình huống (tăng hay giảm, hướng của B).\nKiểm tra: đẩy nam châm lại gần vòng dây thì thấy lực đẩy cản lại, công của lực đẩy chuyển thành điện năng, phù hợp bảo toàn năng lượng.\nMẹo: nhớ \"cảm ứng chống lại thay đổi\": tăng thì ngược, giảm thì cùng."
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
    "explanation": "Bước 1: Khi cực Bắc của nam châm tiến lại gần, từ thông hướng vào vòng dây (theo chiều từ cực Bắc đi ra) tăng lên.\nBước 2: Theo định luật Lenz, dòng cảm ứng sinh ra từ trường chống lại sự tăng đó, tức từ trường cảm ứng tại vòng ngược chiều từ trường nam châm. Vì vậy mặt vòng dây hướng về nam châm trở thành cực Bắc và đẩy nam châm ra.\nBước 3: Loại trừ: nếu thành cực Nam thì vòng sẽ hút nam châm vào, từ thông tăng nhanh hơn, dòng tăng thêm, năng lượng tự sinh ra, vô lí; \"không có cực từ\" sai vì có dòng cảm ứng; chuyển động quay của nam châm không quyết định kết quả.\nKiểm tra: công ta thực hiện để đẩy nam châm tiến lại gần vòng dây (thắng lực đẩy) chuyển thành điện năng của dòng cảm ứng.\nMẹo: \"lại gần thì đẩy, ra xa thì hút\" (cùng cực thì đẩy khi lại gần)."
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
    "explanation": "Bước 1: Công thức Faraday - Lenz: e = -ΔΦ/Δt (hoặc -NΔΦ/Δt). Độ lớn |e| cho biết độ lớn suất điện động; dấu trừ cho biết chiều của dòng cảm ứng.\nBước 2: Dấu trừ thể hiện định luật Lenz: dòng cảm ứng luôn chống lại sự biến thiên từ thông qua mạch. Đây là hệ quả của định luật bảo toàn năng lượng.\nBước 3: Loại trừ: nếu dấu là cộng thì dòng cảm ứng làm từ thông biến thiên thêm, dòng lại tăng, năng lượng sinh ra từ hư không, vô lí. Bảo toàn điện tích, định luật II Newton và hiệu ứng Joule là các nguyên lí khác, không liên quan trực tiếp đến dấu trừ.\nKiểm tra: khi ta kéo nam châm ra khỏi cuộn dây, phải tốn công để thắng lực từ cản trở, công này biến thành điện năng.\nMẹo: gặp từ \"dấu trừ\" trong cảm ứng điện từ thì nghĩ ngay đến Lenz và bảo toàn năng lượng."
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
    "explanation": "Bước 1: B hướng vào trong tờ giấy và đang tăng, nên từ thông hướng vào qua vòng dây tăng.\nBước 2: Theo Lenz, từ trường cảm ứng B′ phải chống lại sự tăng đó, tức B′ hướng ra ngoài tờ giấy (về phía người đọc).\nBước 3: Áp dụng quy tắc nắm tay phải cho vòng dây: ngón cái chỉ chiều B′ (ra phía người đọc), bốn ngón khum chỉ chiều dòng điện, tức dòng ngược chiều kim đồng hồ khi nhìn từ phía người đọc.\nKiểm tra: dòng ngược chiều kim đồng hồ sinh ra mặt hướng về người đọc là \"cực Bắc\" (đường sức đi ra), ngược với B hướng vào, đúng với yêu cầu chống lại sự tăng.\nLỗi thường gặp: chọn \"cùng chiều kim đồng hồ\" do quên rằng B′ ngược B khi Φ tăng; chọn \"không có dòng điện\" do tưởng chỉ có từ trường đều là không sinh dòng, trong khi B đang biến thiên.\nMẹo: B vào tăng, dòng ngược chiều kim đồng hồ; B vào giảm, dòng cùng chiều kim đồng hồ."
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
    "explanation": "Bước 1: Suất điện động cực đại của khung quay đều trong từ trường: e₀ = N·B·S·ω, với ω = 2πf, trục quay vuông góc với B.\nBước 2: ω = 2π × 50 ≈ 314 rad/s. Thay số: e₀ = 200 × 0,1 × 0,01 × 314 = 0,2 × 314 = 62,8 V.\nBước 3: Suất điện động cực đại e₀ ≈ 62,8 V (e = e₀·sin ωt).\nKiểm tra: NBS = 200 × 0,1 × 0,01 = 0,2 Wb là từ thông cực đại Φ₀, nhân ω = 314 rad/s được 62,8 V, đúng quan hệ e₀ = ωΦ₀.\nLỗi thường gặp: kết quả 10 V khi thay ω bằng f = 50 (quên 2π); kết quả 31,4 V khi dùng πf thay vì 2πf; kết quả 6,28 V do sai bậc 10 (dùng N = 20).\nMẹo: đây là nguyên lí máy phát điện xoay chiều; luôn đổi tần số f sang tốc độ góc ω = 2πf trước khi thay số."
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
    "explanation": "Bước 1: Khi tấm đồng chuyển động trong từ trường không đều, từ thông qua các mạch khép kín tưởng tượng trong tấm biến thiên, nên sinh ra dòng điện xoáy (dòng Fuco) trong khối kim loại.\nBước 2: Theo định luật Lenz, lực từ tác dụng lên các dòng điện xoáy này chống lại chuyển động, tạo ra lực cản (phanh từ), nên tấm rơi chậm hơn nhiều.\nBước 3: Loại trừ: đồng không bị nam châm hút như sắt (đồng là chất nghịch từ, tương tác rất yếu); không khí giữa hai cực không \"đặc hơn\"; trọng lượng của tấm đồng không đổi.\nKiểm tra: nếu thay tấm đồng bằng tấm đồng đã xẻ nhiều khe (cắt ngang dòng xoáy), dòng Fuco giảm nhiều và tấm rơi nhanh hơn, phù hợp giải thích.\nỨng dụng: phanh từ cho tàu điện, bếp từ (dòng Fuco làm nóng nồi).\nMẹo: kim loại chuyển động trong từ trường biến thiên thì sinh dòng xoáy, luôn cản chuyển động."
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
    "explanation": "Bước 1: Suất điện động trong thanh chuyển động cắt đường sức: e = B·l·v·sinα, với α là góc giữa v và B (chỉ thành phần v·sinα vuông góc với B mới cắt đường sức).\nBước 2: Thay số: e = 0,3 × 0,4 × 5 × sin30° = 0,6 × 0,5 = 0,3 V.\nBước 3: Suất điện động cảm ứng e = 0,3 V.\nKiểm tra: giá trị cực đại khi v ⊥ B là Blv = 0,6 V; với góc 30° thì bằng một nửa, tức 0,3 V.\nLỗi thường gặp: kết quả 0,6 V ứng với α = 90° (bỏ sinα); kết quả 0,52 V khi dùng cos30° thay cho sin30° (nhầm góc); kết quả 0,15 V khi nhân thêm 0,5 lần nữa.\nMẹo: đề cho góc giữa v và B thì dùng sin; nếu cho góc giữa v và mặt phẳng vuông góc với B thì dùng cos."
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
    "explanation": "Bước 1: Suất điện động cảm ứng e = -dΦ/dt. Với Φ = 2×10⁻² cos(100πt): e = 2×10⁻² × 100π × sin(100πt) = 6,28 sin(100πt) V (e₀ = 2π ≈ 6,28 V).\nBước 2: Tại t = 1/600 s: 100π × 1/600 = π/6, do đó sin(π/6) = 0,5.\nBước 3: e = 6,28 × 0,5 = 3,14 V.\nKiểm tra: đạo hàm của cos là -sin nên e cực đại khi Φ = 0 (sin = ±1), còn e = 0 khi Φ cực đại; tại t = 1/600 s Φ = 2×10⁻² cos(π/6) ≈ 1,73×10⁻² Wb gần cực đại nên e nhỏ hơn cực đại, nhất quán với kết quả 3,14 V.\nLỗi thường gặp: kết quả 6,28 V là giá trị cực đại; kết quả 5,44 V khi dùng sin(π/3) = 0,866 (nhầm góc); kết quả 1,57 V khi chia thêm 2.\nMẹo: e vuông pha với Φ: Φ = Φ₀cos ωt thì e = ωΦ₀ sin ωt; để máy tính ở chế độ radian."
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
    "explanation": "Bước 1: Thanh chuyển động với tốc độ v sinh e = B·l·v, dòng I = Blv/R, lực từ cản F_từ = B·I·l = B²l²v/R.\nBước 2: Tốc độ giới hạn đạt khi lực từ cân bằng lực kéo: F = B²l²v/R, suy ra v = F·R/(B²l²).\nBước 3: Thay số: v = 0,08 × 0,2/(0,4² × 0,5²) = 0,016/(0,16 × 0,25) = 0,016/0,04 = 0,4 m/s.\nKiểm tra: khi đó e = 0,4 × 0,5 × 0,4 = 0,08 V; I = 0,08/0,2 = 0,4 A; F_từ = 0,4 × 0,4 × 0,5 = 0,08 N = F kéo, đúng. Công suất kéo Fv = 0,032 W bằng I²R = 0,16 × 0,2 = 0,032 W.\nLỗi thường gặp: kết quả 0,08 m/s khi dùng Bl thay vì B²l² (0,016/0,2); kết quả 10 m/s khi chia cho R thay vì nhân; kết quả 0,2 m/s khi dùng B²l thay B²l².\nMẹo: nhớ F_từ = B²l²v/R, tỉ lệ thuận với v nên thanh luôn tiến tới tốc độ giới hạn."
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
    "explanation": "Bước 1: Suất điện động cảm ứng: e = |ΔΦ|/Δt = (0,08 - 0,02)/0,2 = 0,06/0,2 = 0,3 V. Dòng điện I = e/R = 0,3/0,6 = 0,5 A.\nBước 2: Nhiệt lượng Joule: Q = I²·R·t = 0,5² × 0,6 × 0,2 = 0,25 × 0,12 = 0,03 J.\nBước 3: Kiểm tra bằng công thức khác: Q = e²·t/R = 0,09 × 0,2/0,6 = 0,03 J, khớp.\nLỗi thường gặp: kết quả 0,06 J khi dùng Q = I·R·t (hoặc e·t, quên một thừa số I): 0,5 × 0,6 × 0,2 = 0,06; kết quả 0,15 J chính là công suất P = e²/R = 0,15 W chưa nhân thời gian; kết quả 0,018 J khi quên chia cho R (e²t = 0,09 × 0,2).\nNhận xét: nhiệt Joule này là phần cơ năng (hoặc năng lượng nguồn biến đổi từ thông) đã chuyển thành điện năng rồi thành nhiệt, phù hợp bảo toàn năng lượng.\nMẹo: có e, R, t thì Q = e²t/R tính nhanh một bước."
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
    "explanation": "Bước 1: Từ thông riêng của cuộn dây tỉ lệ với dòng điện: Φ = L·I, nên hệ số tự cảm L = Φ/I.\nBước 2: Đơn vị: [L] = vêbe/ampe, tức 1 H = 1 Wb/A. Vì 1 Wb = 1 V·s nên 1 H = 1 V·s/A = 1 Ω·s (cũng bằng 1 N·m/A²).\nBước 3: Loại trừ: Wb·A là tích chứ không phải thương; T/A thiếu yếu tố diện tích (Wb = T·m²); V/A là đơn vị của điện trở (Ω), thiếu yếu tố thời gian.\nKiểm tra: từ e_tc = L·ΔI/Δt suy ra L = e·Δt/ΔI có đơn vị V·s/A, trùng với kết quả trên.\nLưu ý: L lớn khi cuộn có nhiều vòng, tiết diện lớn, chiều dài ngắn và có lõi sắt từ (L = μμ₀N²S/l).\nMẹo: nhớ chuỗi quy đổi H = Wb/A = V·s/A = Ω·s để kiểm tra đơn vị nhanh."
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
    "explanation": "Bước 1: Suất điện động tự cảm có độ lớn |e_tc| = L·|ΔI|/Δt, với |ΔI| là độ biến thiên cường độ dòng điện.\nBước 2: ΔI = 0 - 2 = -2 A nên |ΔI| = 2 A. Thay số: |e| = 0,5 × 2/0,01 = 1/0,01 = 100 V.\nBước 3: Độ lớn suất điện động tự cảm là 100 V.\nKiểm tra: tốc độ giảm dòng 2/0,01 = 200 A/s, nhân L = 0,5 H được 100 V.\nLỗi thường gặp: kết quả 0,01 V khi nhân với Δt thay vì chia (0,5 × 2 × 0,01); kết quả 10 V khi đổi sai Δt = 0,1 s; kết quả 1000 V khi đổi sai Δt = 0,001 s.\nÝ nghĩa: ngắt dòng càng nhanh (Δt càng nhỏ) thì suất điện động tự cảm càng lớn, gây tia lửa điện ở công tắc.\nMẹo: Δt là số nhỏ nằm ở mẫu, nên suất điện động thường lớn; thử lại bậc độ lớn bằng cách đếm số mũ."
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
    "explanation": "Bước 1: Năng lượng từ trường tích trữ trong cuộn dây: W = ½·L·I².\nBước 2: Thay số: W = 0,5 × 0,2 × 3² = 0,5 × 0,2 × 9 = 0,1 × 9.\nBước 3: W = 0,9 J.\nKiểm tra đơn vị: H·A² = (V·s/A)·A² = V·A·s = J, đúng đơn vị năng lượng.\nLỗi thường gặp: kết quả 1,8 J khi quên hệ số ½ (LI² = 1,8); kết quả 0,3 J khi quên bình phương cường độ dòng điện (½LI = 0,5 × 0,2 × 3); kết quả 0,6 J khi chỉ tính L·I = 0,2 × 3.\nNhận xét: năng lượng tỉ lệ với bình phương I, nên khi I tăng gấp đôi thì W tăng gấp bốn lần.\nMẹo: so sánh với năng lượng tụ điện ½CU² và động năng ½mv²; cả ba đều có dạng \"½ × hệ số × (đại lượng)²\"."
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
    "explanation": "Bước 1: Công thức độ tự cảm của ống dây dài (không lõi): L = 4π×10⁻⁷·N²·S/l.\nBước 2: Đổi đơn vị: S = 20 cm² = 2×10⁻³ m²; N² = 1000² = 10⁶; l = 0,5 m. Thay số: L = 4π×10⁻⁷ × 10⁶ × 2×10⁻³/0,5 = 4π×10⁻⁷ × 4000 = 16π×10⁻⁴ H.\nBước 3: 16π ≈ 50,27 nên L ≈ 5,03×10⁻³ H = 5,03 mH.\nKiểm tra: dùng L = μ₀n²·V với n = 2000 vòng/m, V = S·l = 10⁻³ m³ cho L = 4π×10⁻⁷ × 4×10⁶ × 10⁻³ = 5,03×10⁻³ H, khớp.\nLỗi thường gặp: kết quả 5,03 µH khi dùng N thay vì N²; kết quả 2,51 mH khi lấy l = 1 m (quên chia cho 0,5); kết quả 50,3 H khi quên đổi diện tích cm² sang m².\nMẹo: L tỉ lệ với N² - số vòng tăng đôi thì L tăng bốn lần."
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
    "explanation": "Bước 1: Khi đóng khóa K, dòng điện qua cuộn dây tăng từ 0, nên từ thông riêng qua cuộn dây tăng.\nBước 2: Theo định luật Lenz, trong cuộn dây xuất hiện suất điện động tự cảm e = -L·ΔI/Δt ngược chiều với dòng điện, chống lại sự tăng của dòng. Vì thế I không tăng đột ngột mà tăng dần theo quy luật mũ, I = I∞(1 - e^(-t/τ)) với τ = L/R; L càng lớn đèn càng sáng chậm.\nBước 3: Loại trừ: cuộn dây không có điện trở vô hạn (điện trở thuần của nó nhỏ); nguồn điện cung cấp điện ngay khi đóng mạch; thời gian nóng lên của dây tóc đèn rất ngắn so với hiệu ứng tự cảm khi L lớn.\nKiểm tra: khi ngắt khóa, chính suất điện động tự cảm làm dòng giảm chậm và có thể gây tia lửa, cùng một nguyên nhân.\nMẹo: cuộn cảm \"chống thay đổi dòng điện\" giống quán tính của vật chống thay đổi vận tốc."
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
    "explanation": "Bước 1: Năng lượng từ trường W = ½·L·I², nên độ biến thiên ΔW = ½·L·(I₂² - I₁²) chứ không phải ½·L·(ΔI)².\nBước 2: W₁ = ½ × 2×10⁻³ × 2² = 4×10⁻³ J; W₂ = ½ × 2×10⁻³ × 6² = 36×10⁻³ J.\nBước 3: ΔW = W₂ - W₁ = 0,036 - 0,004 = 0,032 J.\nKiểm tra: dùng công thức rút gọn ΔW = ½·L·(I₂ - I₁)(I₂ + I₁) = 10⁻³ × 4 × 8 = 0,032 J, khớp.\nLỗi thường gặp: kết quả 0,036 J chỉ là W₂ (quên trừ W₁); kết quả 0,004 J chỉ là W₁; kết quả 0,016 J khi dùng ½L(ΔI)² = ½ × 2×10⁻³ × 16.\nMẹo: năng lượng tỉ lệ với I², nên luôn tính W ở trạng thái đầu và cuối rồi lấy hiệu; không được lấy hiệu dòng điện rồi mới bình phương."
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
    "explanation": "Bước 1: Dòng điện cuối (ổn định): I∞ = E/R = 12/10 = 1,2 A. Hằng số thời gian τ = L/R = 0,5/10 = 0,05 s.\nBước 2: Tại t = τ: I = I∞(1 - e⁻¹) = 1,2 × (1 - 0,368) = 1,2 × 0,632.\nBước 3: I ≈ 0,76 A, tức khoảng 63,2% giá trị cuối.\nKiểm tra: kết quả phải nhỏ hơn I∞ = 1,2 A và lớn hơn nửa I∞ = 0,6 A (vì 63% > 50%); 0,76 A thỏa điều kiện.\nLỗi thường gặp: kết quả 1,2 A là giá trị cuối, đạt sau khoảng 5τ; kết quả 0,44 A là 36,8% (1,2 × 0,368), nhầm e⁻¹ với 1 - e⁻¹; kết quả 0,6 A khi lấy một nửa giá trị cuối.\nMẹo: nhớ mốc \"sau 1τ đạt 63%, sau 2τ đạt 86%, sau 5τ gần 100%\". τ = L/R càng lớn thì dòng điện thiết lập càng chậm."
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
    "explanation": "Bước 1: Suất điện động tự cảm tức thời |e| = L·|di/dt|, với di/dt là đạo hàm của i theo t tại thời điểm đang xét.\nBước 2: Từ i = 0,4t² suy ra di/dt = 0,8t. Tại t = 2 s: di/dt = 1,6 A/s.\nBước 3: |e| = 0,2 × 1,6 = 0,32 V.\nKiểm tra: đơn vị H·A/s = (V·s/A)·(A/s) = V.\nLỗi thường gặp: kết quả 0,16 V khi dùng tốc độ biến thiên trung bình trong 2 s (i = 1,6 A sau 2 s nên 0,8 A/s; 0,2 × 0,8 = 0,16 V); kết quả 0,64 V khi nhân đôi sai; kết quả 1,6 V khi quên nhân hệ số tự cảm L.\nNhận xét: i tăng nhanh dần nên tốc độ biến thiên tức thời tại 2 s (1,6 A/s) lớn hơn tốc độ trung bình (0,8 A/s), do đó e tức thời phải lớn hơn giá trị trung bình 0,16 V.\nMẹo: hỏi \"tại thời điểm\" thì đạo hàm; hỏi \"trong khoảng thời gian\" thì lấy ΔI/Δt."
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
    "explanation": "Bước 1: Mật độ năng lượng từ trường w = B²/(2μ₀), với B = 0,5 T nên B² = 0,25 T².\nBước 2: 2μ₀ = 2 × 4π×10⁻⁷ = 2,513×10⁻⁶ (T·m/A).\nBước 3: w = 0,25/2,513×10⁻⁶ ≈ 9,95×10⁴ J/m³.\nKiểm tra: ước lượng 0,25/(2,5×10⁻⁶) = 10⁵ J/m³, khớp; tức mỗi mét khối từ trường 0,5 T chứa khoảng 100 kJ năng lượng.\nLỗi thường gặp: kết quả 1,99×10⁵ J/m³ khi quên hệ số 2 (B²/μ₀); kết quả 3,98×10⁵ khi tính B/μ₀ (đó là cường độ từ trường H, đơn vị A/m, không phải mật độ năng lượng); kết quả 4,97×10⁴ khi chia cho 4μ₀.\nMẹo: so sánh với mật độ năng lượng điện trường ½ε₀E²; cả hai đều có dạng \"một nửa × bình phương\"."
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
    "explanation": "Bước 1: Năng lượng từ trường ban đầu của cuộn dây: W = ½·L·I² = 0,5 × 1 × 2² = 2 J.\nBước 2: Khi ngắt nguồn và nối cuộn dây với điện trở, dòng điện giảm dần về 0 qua điện trở. Theo bảo toàn năng lượng, toàn bộ W chuyển thành nhiệt trên điện trở: Q = W = 2 J.\nBước 3: Giá trị R chỉ quyết định tốc độ tắt dòng (τ = L/R = 1/100 = 0,01 s), không làm thay đổi tổng nhiệt lượng.\nKiểm tra: nhiệt tức thời là P = i²R với i = I₀e^(-t/τ); tích phân từ 0 đến vô cùng cho I₀²R·τ/2 = 4 × 100 × 0,01/2 = 2 J, khớp.\nLỗi thường gặp: kết quả 4 J khi quên hệ số ½ (LI²); kết quả 1 J khi dùng ½LI; kết quả 200 J là hiệu điện thế ban đầu trên điện trở U = IR = 200 V, đơn vị V chứ không phải J.\nMẹo: gặp \"ngắt mạch cuộn cảm, nhiệt tỏa ra\" thì dùng ngay Q = ½LI²."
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
    "explanation": "Bước 1: Chiết suất n = c/v nên tốc độ ánh sáng trong môi trường v = c/n.\nBước 2: Thay số: v = 3×10⁸/1,5 = 2×10⁸ m/s.\nBước 3: Ánh sáng trong thủy tinh chậm hơn trong chân không, tốc độ là 2×10⁸ m/s.\nKiểm tra: v phải nhỏ hơn c = 3×10⁸ m/s vì n > 1; ngược lại, n = c/v = 3×10⁸/2×10⁸ = 1,5, đúng.\nLỗi thường gặp: kết quả 4,5×10⁸ m/s khi nhân c với n, kết quả này vượt tốc độ ánh sáng trong chân không nên vô lí; kết quả 1,5×10⁸ m/s khi chia cho 2; kết quả 3×10⁸ m/s là tốc độ trong chân không.\nMẹo: chiết suất luôn n ≥ 1 và môi trường càng chiết quang (n lớn) thì ánh sáng đi càng chậm; hễ thấy v > c là đã tính sai."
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
    "explanation": "Bước 1: Định luật khúc xạ: n₁·sin i = n₂·sin r.\nBước 2: Ánh sáng đi từ không khí (n₁ = 1) vào nước (n₂ = 1,33 > n₁) nên sin r = sin i/1,33 < sin i, suy ra r < i.\nBước 3: Vậy tia khúc xạ bị bẻ lại gần pháp tuyến hơn.\nLoại trừ: lệch ra xa pháp tuyến (r > i) xảy ra ở chiều ngược lại (từ nước ra không khí); không lệch (r = i) chỉ khi i = 0 (tia vuông góc mặt phân cách) hoặc hai môi trường cùng chiết suất; phản xạ toàn phần không thể xảy ra khi ánh sáng đi từ môi trường chiết quang kém sang chiết quang hơn.\nKiểm tra bằng số: i = 45° cho sin r = 0,532, r ≈ 32° < 45°.\nMẹo: sang môi trường chiết quang hơn thì tia \"chui\" vào gần pháp tuyến hơn."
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
    "explanation": "Bước 1: Phản xạ toàn phần cần đồng thời hai điều kiện: (1) ánh sáng truyền từ môi trường chiết quang hơn sang kém hơn (n₁ > n₂); (2) góc tới i ≥ i_gh, với sin i_gh = n₂/n₁.\nBước 2: Đối chiếu: chỉ nội dung nêu đủ hai điều kiện trên là đúng.\nBước 3: Loại trừ: chiều từ môi trường chiết quang kém sang chiết quang hơn thì luôn có tia khúc xạ (không có góc giới hạn); nếu i < i_gh thì vừa có tia khúc xạ vừa có phản xạ một phần; hai môi trường cùng chiết suất thì ánh sáng truyền thẳng, không có phản xạ toàn phần.\nKiểm tra: ở i = i_gh, góc khúc xạ r = 90°, tia khúc xạ trượt sát mặt phân cách; vượt quá thì toàn bộ ánh sáng phản xạ.\nỨng dụng: sợi quang, lăng kính phản xạ toàn phần, ảo ảnh trên mặt đường nóng.\nMẹo: nhớ \"đi từ đặc ra thưa, góc đủ lớn\"."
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
    "explanation": "Bước 1: Dùng định luật khúc xạ: sin r = n₁·sin i/n₂ = sin45°/1,33.\nBước 2: sin r = 0,7071/1,33 ≈ 0,5316.\nBước 3: r = arcsin(0,5316) ≈ 32,1°.\nKiểm tra: r < i = 45° vì tia đi vào môi trường chiết quang hơn; thử lại 1,33 × sin32,1° = 1,33 × 0,5314 ≈ 0,707 = sin45°, đúng.\nLỗi thường gặp: kết quả 70,1° khi nhân với 1,33 thay vì chia (0,7071 × 1,33 = 0,9405, arcsin ≈ 70°), kết quả này còn cho r > i, mâu thuẫn; kết quả 33,8° khi chia trực tiếp góc 45°/1,33 (phải chia sin chứ không chia góc); kết quả 45° khi cho rằng tia không lệch.\nMẹo: bấm máy theo trình tự: sin⁻¹(sin45° ÷ 1,33); để máy ở chế độ độ (DEG)."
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
    "explanation": "Bước 1: Góc giới hạn: sin i_gh = n₂/n₁, với ánh sáng đi từ thủy tinh (n₁ = 1,5) ra không khí (n₂ = 1).\nBước 2: sin i_gh = 1/1,5 ≈ 0,6667.\nBước 3: i_gh = arcsin(0,6667) ≈ 41,8°.\nKiểm tra: sin41,8° ≈ 0,6665, đúng; ngoài ra i_gh < 45° nên lăng kính thủy tinh tam giác vuông cân phản xạ toàn phần được ở mặt huyền.\nLỗi thường gặp: kết quả 48,2° là góc phụ (90° - 41,8°); kết quả 48,8° là góc giới hạn của nước (n = 1,33) chứ không phải thủy tinh; kết quả 56,3° là arctan 1,5 (góc Brewster), nhầm lẫn khái niệm.\nNhận xét: chiết suất càng lớn thì góc giới hạn càng nhỏ, nên kim cương (n ≈ 2,42, i_gh ≈ 24,4°) dễ xảy ra phản xạ toàn phần và lấp lánh.\nMẹo: dùng sin⁻¹ của phân số \"n nhỏ chia n lớn\"."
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
    "explanation": "Bước 1: Nhìn gần thẳng đứng (góc nhỏ), độ sâu biểu kiến h′ = h/n, với h là độ sâu thực.\nBước 2: Thay số: h′ = 1,2/1,33 ≈ 0,90 m.\nBước 3: Đáy bể trông nông hơn thực tế, ở khoảng 0,90 m.\nKiểm tra: h′ < h vì n > 1; thử lại h = n·h′ = 1,33 × 0,90 ≈ 1,2 m.\nLỗi thường gặp: kết quả 1,60 m khi nhân (h × n = 1,2 × 1,33); kết quả 1,20 m khi cho rằng không có hiện tượng khúc xạ; kết quả 0,50 m không ứng với phép tính hợp lí nào.\nHệ quả thực tế: bể bơi trông nông hơn độ sâu thật, người không biết bơi dễ nguy hiểm; cá trong nước nhìn thấy gần mặt nước hơn vị trí thực.\nMẹo: nhìn từ môi trường thưa vào môi trường đặc theo phương gần vuông góc thì độ sâu biểu kiến = độ sâu thực chia chiết suất."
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
    "explanation": "Bước 1: Muốn phản xạ toàn phần ở mặt phân cách lõi - vỏ, góc tới phải đạt i ≥ i_gh với sin i_gh = n₂/n₁ = 1,4/1,5.\nBước 2: sin i_gh ≈ 0,9333 nên i_gh = arcsin(0,9333) ≈ 69°.\nBước 3: Điều kiện phản xạ toàn phần: i ≥ khoảng 69°.\nKiểm tra: n₂ < n₁ nên điều kiện cần (đi từ chiết quang hơn sang kém hơn) thỏa; i_gh khá lớn vì hai chiết suất gần nhau.\nLỗi thường gặp: điều kiện i ≤ 69° là đảo chiều bất đẳng thức; giá trị 21° là góc phụ (90° - 69°); giá trị 41,8° là góc giới hạn của thủy tinh với không khí (1,5 và 1), không phải lõi với vỏ.\nNhận xét: vỏ sợi quang có chiết suất rất gần lõi nên chỉ những tia đi gần song song với trục mới bị phản xạ toàn phần liên tiếp, nhờ đó tín hiệu truyền đi rất xa.\nMẹo: góc tới tính từ pháp tuyến, nên tia gần song song bề mặt có góc tới lớn."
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
    "explanation": "Bước 1: Trong không khí: sin i_gh = 1/1,5, i_gh ≈ 41,8° < 45° nên tia tới 45° bị phản xạ toàn phần.\nBước 2: Trong nước: sin i_gh = n_nước/n_thủy tinh = 1,33/1,5 ≈ 0,8867, i_gh ≈ 62,5° > 45°.\nBước 3: Góc tới 45° nhỏ hơn góc giới hạn mới (62,5°) nên không còn phản xạ toàn phần; một phần tia khúc xạ ra nước (sin r = 1,5 × sin45°/1,33 ≈ 0,797, r ≈ 52,9°).\nLoại trừ: vẫn phản xạ toàn phần là dùng nhầm góc giới hạn của môi trường cũ (không khí); tia không thể truyền thẳng vì góc tới 45° khác 0; không có hiện tượng hấp thụ hoàn toàn.\nKiểm tra: hiệu chiết suất giữa thủy tinh và nước (1,5 - 1,33) nhỏ hơn giữa thủy tinh và không khí nên góc giới hạn tăng.\nMẹo: môi trường bên ngoài càng chiết quang thì góc giới hạn càng lớn, càng khó có phản xạ toàn phần."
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
    "explanation": "Bước 1: Áp dụng khúc xạ tại mặt thứ nhất: sin r = sin60°/1,5 = 0,866/1,5 ≈ 0,5774, suy ra r ≈ 35,26°, cos r ≈ 0,8165.\nBước 2: i - r = 60° - 35,26° = 24,74°, sin(24,74°) ≈ 0,4185.\nBước 3: d = e·sin(i - r)/cos r = 6 × 0,4185/0,8165 ≈ 3,08 cm.\nKiểm tra: d phải nhỏ hơn e·tan i = 6 × 1,732 = 10,4 cm (nếu n rất lớn thì r → 0 nhưng d → e·sin i/1 = 5,2 cm); kết quả 3,08 cm nhỏ hơn 5,2 cm, hợp lí.\nLỗi thường gặp: kết quả 2,51 cm khi quên chia cho cos r (6 × 0,4185); kết quả 5,20 cm khi lấy e·sin i (6 × 0,866); kết quả 1,54 cm bằng một nửa kết quả đúng.\nNhận xét: tia ló song song với tia tới nhưng bị dịch ngang; bản càng dày, góc tới càng lớn thì d càng lớn.\nMẹo: tính r trước (giữ nhiều chữ số), rồi mới thay vào d."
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
    "explanation": "Bước 1: Tia ở mép vòng sáng có góc tới đúng bằng góc giới hạn: sin i_gh = 1/n = 1/1,33 ≈ 0,7519, suy ra i_gh ≈ 48,75°.\nBước 2: Bán kính vòng sáng: R = h·tan i_gh = 1 × tan48,75° ≈ 1,14 m. Dạng gọn: R = h/√(n² - 1) = 1/√(1,769 - 1) = 1/√0,769 ≈ 1,14 m.\nBước 3: Bán kính vòng tròn sáng R ≈ 1,14 m.\nKiểm tra: hai cách tính cho cùng kết quả 1,14 m; ngoài ra ta nên có R > h vì i_gh > 45°.\nLỗi thường gặp: kết quả 0,88 m khi dùng h·√(n² - 1) (nhân thay vì chia); kết quả 1,33 m là chiết suất, không phải độ dài; kết quả 0,75 m là sin i_gh chứ không phải tan i_gh.\nNhận xét: các tia có góc tới lớn hơn i_gh bị phản xạ toàn phần trở lại nước nên không ra ngoài.\nMẹo: bán kính vùng sáng R = h·tan i_gh, gặp bài tương tự (đèn dưới nước, vết sáng) dùng ngay."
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
    "explanation": "Bước 1: Dây vuông góc với từ trường nên α = 90°, lực từ F = B·I·l·sinα = B·I·l.\nBước 2: Thay số: F = 0,3 × 4 × 0,5 × 1 = 1,2 × 0,5 = 0,6 N.\nBước 3: Lực từ F = 0,6 N, hướng xác định bằng quy tắc bàn tay trái, vuông góc với cả dây và B.\nKiểm tra: đơn vị T·A·m = N; thử bậc độ lớn: 0,3 × 4 ≈ 1, nhân 0,5 được khoảng 0,5-0,6 N, khớp.\nLỗi thường gặp: kết quả 0,15 N khi bỏ I và tính 0,3 × 0,5; kết quả 2,4 N khi nhầm l = 2 m (0,3 × 4 × 2); kết quả 6 N khi sai bậc 10 lúc nhân.\nMẹo: dây vuông góc với B thì lực cực đại F = BIl; nếu đề cho góc xiên thì nhân thêm sinα; dây song song B thì F = 0."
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
    "explanation": "Bước 1: Từ thông qua khung phẳng: Φ = B·S·cosα, với α là góc giữa pháp tuyến của khung và véc-tơ B.\nBước 2: Thay số: Φ = 0,5 × 0,04 × cos60° = 0,02 × 0,5.\nBước 3: Φ = 0,01 Wb.\nKiểm tra: từ thông cực đại BS = 0,02 Wb (khi α = 0); α = 60° làm giảm còn một nửa, tức 0,01 Wb.\nLỗi thường gặp: kết quả 0,02 Wb khi bỏ cosα (coi như α = 0); kết quả 0,017 Wb khi dùng sin60° thay cho cos60° (0,02 × 0,866); kết quả 0,04 Wb khi nhân sai (bỏ B hoặc nhầm hệ số).\nMẹo: góc α là góc giữa pháp tuyến và B. Nếu đề cho góc giữa mặt phẳng khung và B thì phải đổi (α = 90° - góc đó), hoặc dùng sin."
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
    "explanation": "Bước 1: Từ trường trong lòng ống dây dài: B = μ₀·n·I. Đề cho sẵn mật độ vòng n = 2000 vòng/m, I = 1 A, nên không cần chia thêm cho chiều dài.\nBước 2: Thay số: B = 4π×10⁻⁷ × 2000 × 1 = 8π×10⁻⁴ T.\nBước 3: 8π ≈ 25,13 nên B ≈ 2,513×10⁻³ T ≈ 2,51×10⁻³ T.\nKiểm tra: gấp đôi n so với bài có n = 1000 vòng/m (B = 1,26×10⁻³ T) nên B cũng gấp đôi, đúng.\nLỗi thường gặp: kết quả 1,26×10⁻³ T khi dùng n = 1000; kết quả 4,0×10⁻⁴ T khi dùng nhầm hệ số 2×10⁻⁷ của dây thẳng (2×10⁻⁷ × 2000 = 4×10⁻⁴); kết quả 2,51×10⁻⁶ T khi sai bậc 10³.\nLưu ý: chỉ khi đề cho tổng số vòng N và chiều dài l mới phải tính n = N/l.\nMẹo: nhớ rõ phân biệt hệ số 4π×10⁻⁷ (ống dây) và 2×10⁻⁷ (dây thẳng)."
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
    "explanation": "Bước 1: Lực Lorentz là lực hướng tâm: e·v·B = m·v²/r, suy ra r = m·v/(e·B).\nBước 2: Tử số m·v = 9,1×10⁻³¹ × 3×10⁶ = 2,73×10⁻²⁴; mẫu số e·B = 1,6×10⁻¹⁹ × 2×10⁻³ = 3,2×10⁻²².\nBước 3: r = 2,73×10⁻²⁴/3,2×10⁻²² ≈ 8,53×10⁻³ m ≈ 8,5 mm.\nKiểm tra: nếu bài trước cho v = 2×10⁶ m/s, B = 10⁻³ T thì r = 11,4 mm; ở đây v tăng 1,5 lần, B tăng 2 lần nên r = 11,4 × 1,5/2 ≈ 8,5 mm, khớp.\nLỗi thường gặp: kết quả 17 mm khi dùng B = 10⁻³ T (gấp đôi); kết quả 0,85 mm khi sai bậc 10; kết quả 4,3 mm khi chia đôi.\nMẹo: r tỉ lệ thuận với v và tỉ lệ nghịch với B; dùng máy tính nhập dạng 9,1E-31 × 3E6 ÷ (1,6E-19 × 2E-3)."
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
    "explanation": "Bước 1: Từ thông qua ống dây N vòng: Φ = N·B·S (trục song song đường sức nên α = 0). Suất điện động |e| = N·S·|ΔB|/Δt.\nBước 2: Đổi S = 20 cm² = 2×10⁻³ m²; |ΔB| = 0,5 - 0,1 = 0,4 T. Thay số: |e| = 100 × 2×10⁻³ × 0,4/0,02 = 0,08/0,02.\nBước 3: |e| = 4 V.\nKiểm tra: tốc độ biến thiên của B là 0,4/0,02 = 20 T/s; nhân N·S = 0,2 m² được 4 V, khớp.\nLỗi thường gặp: kết quả 0,04 V khi quên nhân N (hoặc sai bậc 10); kết quả 40 V khi đổi sai diện tích (20 cm² = 2×10⁻² m²); kết quả 2 V khi dùng ΔB = 0,2 T (nhầm khoảng giảm).\nMẹo: 1 cm² = 10⁻⁴ m²; B giảm thì lấy |ΔB| để tính độ lớn, dấu chỉ cho biết chiều."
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
    "explanation": "Bước 1: Suất điện động tự cảm |e| = L·ΔI/Δt.\nBước 2: ΔI = 5 - 0 = 5 A; |e| = 0,1 × 5/0,05 = 0,5/0,05 = 10 V.\nBước 3: Độ lớn suất điện động tự cảm là 10 V; khi dòng tăng, e có chiều ngược chiều dòng điện, chống lại sự tăng.\nKiểm tra: tốc độ tăng dòng 5/0,05 = 100 A/s, nhân L = 0,1 H cho 10 V.\nLỗi thường gặp: kết quả 0,25 V khi lấy tích ΔI·Δt = 5 × 0,05 (quên L và nhân thay vì chia); kết quả 0,5 V khi quên chia cho Δt (chỉ có L·ΔI); kết quả 1 V khi đổi sai Δt = 0,5 s.\nMẹo: Δt nhỏ thì e lớn; các bài tự cảm luôn có dạng L nhân tốc độ biến thiên dòng điện."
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
    "explanation": "Bước 1: Dòng điện thẳng dài có B = 2×10⁻⁷·I/r. Đổi r = 4 cm = 0,04 m.\nBước 2: Thay số: B = 2×10⁻⁷ × 20/0,04 = 2×10⁻⁷ × 500.\nBước 3: B = 1×10⁻⁴ T.\nKiểm tra: ước lượng 2×10⁻⁷ × 500 = 1000×10⁻⁷ = 10⁻⁴ T; đơn vị T. Cùng dòng 20 A, ở cách dây 40 cm thì B = 10⁻⁵ T, chỉ bằng một phần mười, đúng quy luật B ∝ 1/r.\nLỗi thường gặp: kết quả 1×10⁻⁵ T khi đổi sai r = 0,4 m; kết quả 8×10⁻⁶ T khi dùng r = 0,5 m (2×10⁻⁷ × 20/0,5); kết quả 5×10⁻⁴ T không ứng với phép tính hợp lí nào, gấp 5 lần đáp số đúng (sai bậc hoặc nhầm hệ số).\nMẹo: B giảm tỉ lệ nghịch với khoảng cách, đường sức là các đường tròn đồng tâm quanh dây (chiều theo quy tắc nắm tay phải)."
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
    "explanation": "Bước 1: Khi thanh rơi với tốc độ v: e = B·l·v, dòng điện I = B·l·v/R, lực từ cản F = B·I·l = B²l²v/R (hướng lên).\nBước 2: Tốc độ giới hạn khi lực từ cân bằng trọng lực: m·g = B²l²v/R, suy ra v = m·g·R/(B²l²).\nBước 3: Thay số: v = 0,1 × 10 × 0,2/(0,4² × 0,5²) = 0,2/(0,16 × 0,25) = 0,2/0,04 = 5 m/s.\nKiểm tra: tại v = 5 m/s: e = 0,4 × 0,5 × 5 = 1 V; I = 1/0,2 = 5 A; F = 0,4 × 5 × 0,5 = 1 N = mg, đúng. Công suất trọng lực mgv = 5 W bằng nhiệt Joule I²R = 25 × 0,2 = 5 W.\nLỗi thường gặp: kết quả 0,5 m/s và 50 m/s do sai bậc 10 (nhỏ hơn hoặc lớn hơn 10 lần); kết quả 1,25 m/s khi dùng B² mà quên l² (0,2/0,16).\nMẹo: nhớ F_từ = B²l²v/R; điều kiện giới hạn luôn là lực từ bằng lực kéo (hoặc trọng lực)."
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
    "explanation": "Bước 1: Tốc độ quay n = 1200 vòng/phút = 20 vòng/s, nên ω = 2πn = 2π × 20 ≈ 125,7 rad/s.\nBước 2: Suất điện động cực đại e₀ = N·B·S·ω = 100 × 0,2 × 0,015 × 125,7 = 0,3 × 125,7 ≈ 37,7 V.\nBước 3: Suất điện động hiệu dụng E = e₀/√2 ≈ 37,7/1,414 ≈ 26,7 V.\nKiểm tra: E < e₀ và E ≈ 0,707·e₀ = 0,707 × 37,7 ≈ 26,7 V, khớp.\nLỗi thường gặp: kết quả 37,7 V là giá trị cực đại; kết quả 53,3 V khi nhân √2 thay vì chia; kết quả 18,8 V khi chia 2 thay vì chia √2.\nMẹo: nhớ giá trị hiệu dụng là giá trị gây cùng hiệu ứng nhiệt như dòng không đổi, E = e₀/√2 cho dòng hình sin; đổi vòng/phút sang vòng/giây (chia 60) trước khi nhân 2π."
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
    "explanation": "Bước 1: Khi rời từ trường, chỉ cạnh vuông góc phương chuyển động nằm trong từ trường nên e = B·a·v = 0,5 × 0,1 × 2 = 0,1 V; dòng điện I = e/R = 0,1/0,5 = 0,2 A.\nBước 2: Thời gian rời hẳn t = a/v = 0,1/2 = 0,05 s (quãng đường đi bằng một cạnh khung).\nBước 3: Nhiệt lượng Q = I²·R·t = 0,04 × 0,5 × 0,05 = 1,0×10⁻³ J.\nKiểm tra: lực từ cản F = B·I·a = 0,5 × 0,2 × 0,1 = 0,01 N; công của lực kéo A = F·a = 0,01 × 0,1 = 1,0×10⁻³ J, bằng Q, đúng bảo toàn năng lượng.\nLỗi thường gặp: kết quả 2,0×10⁻³ J khi dùng t = 0,1 s (quên rằng quãng đường rời chỉ là một cạnh a); kết quả 2,0×10⁻² J là công suất I²R = 0,02 W chưa nhân thời gian; kết quả 0,1 J là con số của suất điện động (V), nhầm đơn vị.\nMẹo: nhiệt Joule bằng công của lực kéo chống lại lực từ; chỉ có suất điện động trong thời gian khung đang ra khỏi từ trường."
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
    "explanation": "Bước 1: Kí hiệu hạt nhân ᴬ_Z X cho biết: Z (chỉ số dưới) là số proton, A (chỉ số trên) là số khối, tức tổng số nucleon (proton + neutron). Số neutron N = A - Z.\nBước 2: Với ¹⁴₆C: Z = 6 nên có 6 proton; A = 14 nên số neutron N = 14 - 6 = 8.\nBước 3: Loại trừ: \"8 proton và 6 neutron\" đảo vai trò của Z và N; \"6 proton và 14 neutron\" nhầm số khối A với số neutron; \"14 proton và 6 neutron\" nhầm số khối với số proton.\nKiểm tra: Z + N = 6 + 8 = 14 = A, đúng. Nguyên tử trung hòa có 6 electron, đúng với carbon (Z = 6).\nMẹo: nhớ \"trên là khối, dưới là điện (proton)\"; số neutron luôn bằng số khối trừ số proton, và các đồng vị của cùng nguyên tố chỉ khác nhau ở N."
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
    "explanation": "Bước 1: Định nghĩa: các đồng vị là những hạt nhân của cùng một nguyên tố, tức có cùng số proton Z nhưng khác số neutron, do đó khác số khối A.\nBước 2: Xét cặp ¹²₆C và ¹⁴₆C: cùng Z = 6, A lần lượt 12 và 14 (N = 6 và 8), nên là hai đồng vị của carbon.\nBước 3: Loại trừ: ¹⁴₆C và ¹⁴₇N có cùng A = 14 nhưng khác Z, gọi là đồng khối; ¹³₆C và ¹⁴₇N có cùng N = 7 nhưng khác Z, gọi là đồng neutron; ¹²₆C và ¹⁶₈O khác Z (khác nguyên tố) nên không phải đồng vị.\nKiểm tra: so sánh Z trước, nếu Z bằng nhau mới xét A.\nLưu ý: đồng vị có tính chất hóa học giống nhau (cùng cấu hình electron) nhưng tính chất hạt nhân khác nhau (ví dụ ¹⁴C phóng xạ còn ¹²C bền).\nMẹo: cùng Z là đồng vị, cùng A là đồng khối, cùng N là đồng neutron."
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
    "explanation": "Bước 1: Số neutron N = A - Z, với A là số khối (số trên) và Z là số proton (số dưới).\nBước 2: Với ²³⁵₉₂U: A = 235, Z = 92 nên N = 235 - 92 = 143.\nBước 3: Hạt nhân uranium-235 có 143 neutron.\nKiểm tra: Z + N = 92 + 143 = 235 = A, đúng. Tỉ số N/Z = 143/92 ≈ 1,55 cho thấy hạt nhân nặng cần nhiều neutron hơn proton để lực hạt nhân thắng được lực đẩy tĩnh điện giữa các proton.\nLỗi thường gặp: kết quả 92 chỉ là số proton; kết quả 235 là tổng số nucleon (số khối); kết quả 327 khi cộng nhầm A với Z (235 + 92).\nMẹo: gặp \"số neutron\" thì lấy số trên trừ số dưới; U-235 là nhiên liệu phân hạch quan trọng, nên nhớ 92 proton và 143 neutron."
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
    "explanation": "Bước 1: Công thức gần đúng bán kính hạt nhân: R = 1,2×10⁻¹⁵·A^(1/3) m, tức R = 1,2 fm × ∛A.\nBước 2: ∛64 = 4 (vì 4³ = 64). Thay số: R = 1,2×10⁻¹⁵ × 4 = 4,8×10⁻¹⁵ m = 4,8 fm.\nBước 3: Bán kính hạt nhân có A = 64 xấp xỉ 4,8×10⁻¹⁵ m.\nKiểm tra: thể tích hạt nhân tỉ lệ với A (R³ ∝ A), nên khi A tăng 8 lần (từ 8 lên 64) thì R chỉ tăng 2 lần: R(A = 8) = 2,4 fm, R(A = 64) = 4,8 fm, đúng.\nLỗi thường gặp: kết quả 9,6×10⁻¹⁵ m khi dùng căn bậc hai (√64 = 8); kết quả 7,68×10⁻¹⁴ m khi nhân trực tiếp với A = 64 (quên lấy căn bậc ba); kết quả 2,4×10⁻¹⁵ m ứng với A = 8.\nMẹo: nhớ các lập phương 8, 27, 64, 125 để lấy căn bậc ba nhanh."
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
    "explanation": "Bước 1: Số mol Na: n = m/M = 2,3/23 = 0,1 mol. Số hạt nhân: N = n·N_A = 0,1 × 6,02×10²³ = 6,02×10²².\nBước 2: Mỗi hạt nhân ²³₁₁Na có số neutron = A - Z = 23 - 11 = 12.\nBước 3: Tổng số neutron = 12 × 6,02×10²² = 72,24×10²² ≈ 7,22×10²³.\nKiểm tra: tổng nucleon là 23 × 6,02×10²² = 1,385×10²⁴; số proton 11 × 6,02×10²² = 6,62×10²³; số neutron là hiệu hai số này: 1,385×10²⁴ - 6,62×10²³ ≈ 7,23×10²³, khớp.\nLỗi thường gặp: kết quả 6,62×10²³ là số proton; kết quả 6,02×10²² chỉ là số hạt nhân; kết quả 1,39×10²⁴ là tổng số nucleon.\nMẹo: \"số hạt = số mol × N_A\", sau đó nhân với số hạt cần đếm trong mỗi hạt nhân (p hoặc n)."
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
    "explanation": "Bước 1: Coi hạt nhân là hình cầu: V = (4/3)πR³ = (4/3)π(1,2×10⁻¹⁵)³·A = 4,19 × 1,728×10⁻⁴⁵·A ≈ 7,24×10⁻⁴⁵·A m³. Khối lượng m ≈ A·u = A × 1,66×10⁻²⁷ kg.\nBước 2: ρ = m/V = A × 1,66×10⁻²⁷/(7,24×10⁻⁴⁵·A) ≈ 2,3×10¹⁷ kg/m³. A triệt tiêu nên mọi hạt nhân có cùng khối lượng riêng.\nBước 3: Đây là khối lượng riêng cực lớn, khoảng 230 triệu tấn trên mỗi cm³.\nKiểm tra: so với nước (10³ kg/m³), vật chất hạt nhân đặc hơn cỡ 10¹⁴ lần, hợp lí vì nguyên tử gần như rỗng, khối lượng tập trung ở hạt nhân.\nLỗi thường gặp: kết quả 1,0×10³ kg/m³ là khối lượng riêng của nước; kết quả 2,3×10¹⁴ kg/m³ sai bậc 10³; kết quả 3,1×10¹⁷ kg/m³ khi quên hệ số 4/3 (dùng V = πR³).\nMẹo: nhớ ρ_hạt nhân ≈ 2,3×10¹⁷ kg/m³, không phụ thuộc loại hạt nhân."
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
    "explanation": "Bước 1: Lực hạt nhân (tương tác mạnh) giữ các nucleon trong hạt nhân. Đặc điểm: rất mạnh (ở khoảng cách cỡ 1 fm mạnh hơn lực tĩnh điện khoảng 100 lần), tầm tác dụng ngắn cỡ 10⁻¹⁵ m, và không phụ thuộc vào điện tích (p - p, n - n, p - n tương tác như nhau).\nBước 2: Cần có lực này vì các proton đẩy nhau bằng lực tĩnh điện cỡ hàng chục niutơn ở khoảng cách trong hạt nhân; lực hạt nhân phải thắng được lực đẩy đó thì hạt nhân mới bền.\nBước 3: Loại trừ: lực tĩnh điện (tỉ lệ 1/r²) là lực đẩy giữa các proton; lực hấp dẫn quá yếu (nhỏ hơn cỡ 10³⁶ lần lực hạt nhân); \"chỉ tác dụng giữa proton\" sai vì neutron cũng chịu lực hạt nhân.\nKiểm tra: tầm ngắn giải thích vì sao hạt nhân rất nặng kém bền (mỗi nucleon chỉ tương tác với các láng giềng gần).\nMẹo: lực hạt nhân = mạnh, ngắn, không phân biệt điện tích."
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
    "explanation": "Bước 1: Gọi Z là số proton, N là số neutron. Từ đề: Z + N = 56 (số khối) và N - Z = 4.\nBước 2: Cộng hai phương trình: 2N = 60 nên N = 30. Suy ra Z = 56 - 30 = 26 (hạt nhân sắt ⁵⁶₂₆Fe).\nBước 3: Số proton của X là 26.\nKiểm tra: N - Z = 30 - 26 = 4 và Z + N = 56, thỏa cả hai điều kiện.\nLỗi thường gặp: kết quả 30 là số neutron N; kết quả 28 là A/2, chỉ đúng khi N = Z; kết quả 24 khi dùng hiệu số 8 thay vì 4 (Z = (56 - 8)/2).\nMẹo: bài \"tổng và hiệu\": số lớn = (tổng + hiệu)/2, số nhỏ = (tổng - hiệu)/2; ở đây neutron nhiều hơn nên N = (56 + 4)/2 = 30 và Z = (56 - 4)/2 = 26."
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
    "explanation": "Bước 1: Tính số neutron N = A - Z cho từng hạt nhân. Đồng neutron là các hạt nhân có cùng N.\nBước 2: ¹³₆C có N = 13 - 6 = 7; ¹⁴₇N có N = 14 - 7 = 7, nên hai hạt nhân này cùng số neutron.\nBước 3: Loại trừ các cặp còn lại: ¹⁴₆C (N = 8) và ¹⁴₇N (N = 7) cùng A = 14 nên là đồng khối; ¹²₆C (N = 6) và ¹³₆C (N = 7) cùng Z = 6 nên là đồng vị; ¹²₆C (N = 6) và ¹⁶₈O (N = 8) khác cả Z, A và N.\nKiểm tra: lập bảng (Z, A, N): C-13 (6, 13, 7), N-14 (7, 14, 7), C-14 (6, 14, 8), C-12 (6, 12, 6), O-16 (8, 16, 8) và so sánh từng cột.\nMẹo: cùng Z là đồng vị, cùng A là đồng khối, cùng N là đồng neutron; dễ nhớ vì \"neutron\" bắt đầu bằng N."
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
    "explanation": "Bước 1: Lực đẩy Coulomb giữa hai proton: F = k·e²/r². Đổi r = 2×10⁻¹⁵ m, e = 1,6×10⁻¹⁹ C.\nBước 2: e² = 2,56×10⁻³⁸ C²; r² = 4×10⁻³⁰ m². F = 9×10⁹ × 2,56×10⁻³⁸/(4×10⁻³⁰) = 2,304×10⁻²⁸/4×10⁻³⁰.\nBước 3: F = 57,6 N.\nKiểm tra: 9×10⁹ × 2,56×10⁻³⁸ ≈ 2,3×10⁻²⁸, chia cho 4×10⁻³⁰ được 5,8×10¹ = 58 N, khớp.\nLỗi thường gặp: kết quả 14,4 N khi dùng r = 4 fm (gấp đôi khoảng cách, lực giảm 4 lần); kết quả 115 N khi nhân đôi (nhầm hệ số 2); kết quả 1,15×10⁻¹³ N khi không bình phương r (k·e²/r).\nNhận xét: lực đẩy cỡ 58 N giữa hai hạt cực nhẹ rất lớn, nên lực hạt nhân phải mạnh hơn nhiều để giữ hạt nhân bền.\nMẹo: nhớ bình phương cả điện tích lẫn khoảng cách; dùng máy tính với dạng 9E9 × (1,6E-19)² ÷ (2E-15)²."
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
    "explanation": "Bước 1: Độ hụt khối Δm = Z·m_p + (A - Z)·m_n - m_hạt nhân. Với ⁴₂He: Z = 2, N = 2.\nBước 2: Z·m_p + N·m_n = 2 × 1,0073 + 2 × 1,0087 = 2,0146 + 2,0174 = 4,0320 u.\nBước 3: Δm = 4,0320 - 4,0015 = 0,0305 u.\nKiểm tra: Δm luôn dương vì hạt nhân nhẹ hơn tổng khối lượng các nucleon riêng lẻ; 0,0305 u tương ứng khoảng 28,4 MeV, hợp lí.\nLỗi thường gặp: kết quả 0,0305 kg sai đơn vị (độ hụt khối đang tính theo u, 1 u = 1,66×10⁻²⁷ kg); kết quả 4,0305 u khi cộng thay vì trừ khối lượng hạt nhân; kết quả 0,0610 u khi nhân đôi.\nMẹo: lập bảng \"tổng khối lượng nucleon riêng lẻ\" trừ \"khối lượng hạt nhân\"; chú ý đề cho khối lượng hạt nhân hay khối lượng nguyên tử để dùng m_p hay m_H."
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
    "explanation": "Bước 1: Năng lượng liên kết E_lk = Δm·c². Với đơn vị u: 1 u·c² = 931,5 MeV, nên E_lk = Δm(u) × 931,5 MeV.\nBước 2: Thay số: E_lk = 0,0305 × 931,5 = 28,41 MeV.\nBước 3: Năng lượng liên kết của ⁴He xấp xỉ 28,4 MeV; đây là năng lượng tối thiểu cần để tách hạt nhân thành các nucleon riêng rẽ.\nKiểm tra: ước lượng 0,03 × 931,5 ≈ 27,9 MeV, cùng bậc và gần với 28,4 MeV.\nLỗi thường gặp: kết quả 7,1 MeV là năng lượng liên kết riêng (đã chia cho A = 4); kết quả 0,0305 MeV khi quên nhân 931,5; kết quả 113,6 MeV khi nhân thêm A = 4 lần nữa.\nMẹo: có Δm (u) thì nhân 931,5 là ra MeV; muốn liên kết riêng thì chia cho số nucleon A."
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
    "explanation": "Bước 1: Năng lượng liên kết riêng là năng lượng liên kết tính trên một nucleon: ε = E_lk/A.\nBước 2: Với ⁴He: A = 4, E_lk = 28,4 MeV nên ε = 28,4/4 = 7,1 MeV/nucleon.\nBước 3: Hạt nhân ⁴He có năng lượng liên kết riêng 7,1 MeV/nucleon.\nKiểm tra: đơn vị MeV/nucleon; 7,1 × 4 = 28,4 MeV, trùng E_lk ban đầu.\nLỗi thường gặp: kết quả 14,2 MeV/nucleon khi chia cho Z = 2 (số proton) thay vì A; kết quả 28,4 MeV/nucleon là chưa chia; kết quả 113,6 MeV/nucleon khi nhân với 4.\nNhận xét: ε càng lớn thì hạt nhân càng bền. ⁴He có ε cao hơn hẳn các hạt nhân nhẹ lân cận như ³H (khoảng 2,8 MeV/nucleon), nên ⁴He bền và là sản phẩm tỏa năng lượng của phản ứng nhiệt hạch.\nMẹo: \"riêng\" nghĩa là chia cho số nucleon A (không phải Z hay N)."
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
    "explanation": "Bước 1: Δm = 6·m_p + 6·m_n - m_C = 6 × 1,0073 + 6 × 1,0087 - 11,9967 = 6,0438 + 6,0522 - 11,9967 = 12,0960 - 11,9967 = 0,0993 u.\nBước 2: E_lk = Δm × 931,5 = 0,0993 × 931,5 ≈ 92,5 MeV.\nBước 3: ε = E_lk/A = 92,5/12 ≈ 7,71 MeV/nucleon.\nKiểm tra: ε của carbon-12 (cỡ 7,7 MeV/nucleon) lớn hơn của ⁴He (7,1) và nhỏ hơn của sắt (8,8), đúng theo đường cong năng lượng liên kết riêng.\nLỗi thường gặp: kết quả 92,5 MeV/nucleon là năng lượng liên kết toàn phần (chưa chia cho 12); kết quả 15,4 MeV/nucleon khi chia cho 6 (số proton); kết quả 8,27 MeV/nucleon không có cơ sở, thường do nhầm khối lượng nguyên tử với khối lượng hạt nhân.\nMẹo: làm theo thứ tự \"Δm → E_lk → ε\"; bấm máy giữ đủ chữ số thập phân của Δm vì hiệu hai số gần nhau rất nhạy với sai số làm tròn."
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
    "explanation": "Bước 1: Độ bền vững của hạt nhân được đặc trưng bởi năng lượng liên kết riêng ε = E_lk/A. Hạt nhân có ε càng lớn càng bền.\nBước 2: So sánh bốn giá trị: ⁴He (7,1), ¹²C (7,7), ⁵⁶Fe (8,8), ²³⁸U (7,6). Lớn nhất là ⁵⁶Fe với 8,8 MeV/nucleon, nên bền vững nhất.\nBước 3: Loại trừ: không so sánh theo E_lk toàn phần vì hạt nhân lớn có E_lk lớn do có nhiều nucleon, chưa chắc bền; ⁴He, ¹²C và ²³⁸U đều có ε nhỏ hơn 8,8.\nKiểm tra: đồ thị ε theo A có cực đại ở vùng A ≈ 50 - 60 (sắt, niken). Hạt nhân nhẹ hợp lại (nhiệt hạch) và hạt nhân nặng vỡ ra (phân hạch) đều tạo ra hạt nhân có ε lớn hơn nên tỏa năng lượng.\nMẹo: gặp \"bền vững nhất\" thì tìm ε lớn nhất; nhớ sắt là hạt nhân bền nhất."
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
    "explanation": "Bước 1: Hệ thức Einstein E = m·c² suy ra m = E/c². Với 1 u = 931,5 MeV/c², khối lượng tính theo u là m(u) = E(MeV)/931,5.\nBước 2: m = 8,0/931,5 ≈ 8,59×10⁻³ u (khoảng 1,43×10⁻²⁹ kg).\nBước 3: Khối lượng tương ứng khoảng 8,59×10⁻³ u.\nKiểm tra: ngược lại, 8,59×10⁻³ u × 931,5 MeV/u ≈ 8,0 MeV, đúng.\nLỗi thường gặp: kết quả 7,45×10³ u khi nhân 8,0 với 931,5 thay vì chia; kết quả 8,0 u khi coi số MeV bằng số u; kết quả 1,16×10² u khi chia ngược (931,5/8).\nNhận xét: năng lượng cỡ MeV tương ứng với khối lượng rất nhỏ so với 1 u, đó là lí do trong vật lí hạt nhân ta dùng đơn vị u và MeV/c².\nMẹo: nhớ 1 u ≈ 931,5 MeV/c²; từ khối lượng sang năng lượng thì nhân, từ năng lượng sang khối lượng thì chia."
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
    "explanation": "Bước 1: Độ hụt khối của deuteron: Δm = m_p + m_n - m_d = 1,0073 + 1,0087 - 2,0136 = 2,0160 - 2,0136 = 0,0024 u.\nBước 2: E_lk = Δm × 931,5 = 0,0024 × 931,5 ≈ 2,24 MeV (giá trị thực nghiệm khoảng 2,22 MeV).\nBước 3: Năng lượng liên kết của deuteron xấp xỉ 2,24 MeV.\nKiểm tra: ε = 2,24/2 ≈ 1,1 MeV/nucleon, rất nhỏ so với ⁴He (7,1 MeV/nucleon), phù hợp việc deuteron là hạt nhân rất dễ bị tách.\nLỗi thường gặp: kết quả 22,4 MeV và 0,224 MeV do sai bậc 10 khi tính Δm (0,024 hoặc 0,00024 u); kết quả 2,0136 MeV là con số khối lượng (đơn vị u) bị đổi nhầm thành năng lượng.\nMẹo: Δm là hiệu của hai số gần nhau nên phải giữ đủ 4 chữ số thập phân; sai ở chữ số cuối cùng cũng làm kết quả lệch lớn."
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
    "explanation": "Bước 1: Δm = 8·m_p + 8·m_n - m_O = 8 × 1,0073 + 8 × 1,0087 - 15,9905 = 8,0584 + 8,0696 - 15,9905 = 16,1280 - 15,9905 = 0,1375 u.\nBước 2: E_lk = 0,1375 × 931,5 ≈ 128,1 MeV.\nBước 3: ε = E_lk/A = 128,1/16 ≈ 8,0 MeV/nucleon.\nKiểm tra: ε của ¹⁶O (8,0) lớn hơn ¹²C (7,7) và nhỏ hơn ⁵⁶Fe (8,8), hợp lí theo xu hướng của đường cong ε theo A.\nLỗi thường gặp: kết quả 128 MeV/nucleon là năng lượng liên kết toàn phần (chưa chia cho 16); kết quả 16,0 MeV/nucleon khi chia cho 8 (số proton); kết quả 4,0 MeV/nucleon khi chia cho 32.\nNhận xét: oxygen-16 có ε cao, là hạt nhân rất bền (hạt nhân \"số magic\": 8 proton, 8 neutron).\nMẹo: thứ tự \"Δm → E_lk → ε\"; ε của các hạt nhân trung bình cỡ 8 MeV/nucleon, nên kết quả cỡ 8 là hợp lí."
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
    "explanation": "Bước 1: Số hạt nhân trong 1 g He-4: N = (m/M)·N_A = (1/4) × 6,02×10²³ = 1,505×10²³ hạt.\nBước 2: Năng lượng liên kết tổng cộng = N × 28,4 MeV = 1,505×10²³ × 28,4 = 4,27×10²⁴ MeV.\nBước 3: Đổi sang jun: 4,27×10²⁴ × 1,6×10⁻¹³ ≈ 6,8×10¹¹ J.\nKiểm tra: năng lượng này cỡ hàng trăm tỉ jun, tương đương hàng trăm tấn thuốc nổ TNT cho chỉ 1 g chất; so sánh đốt 1 g xăng chỉ tỏa khoảng 4,6×10⁴ J, nhỏ hơn cỡ 10⁷ lần.\nLỗi thường gặp: kết quả 6,8×10¹⁰ J sai bậc 10; kết quả 2,7×10¹² J khi lấy N = N_A (quên chia cho khối lượng mol 4 g/mol); kết quả 4,3×10²⁴ J khi quên đổi MeV sang J (nhân 1,6×10⁻¹³).\nMẹo: đổi khối lượng sang số hạt rồi mới nhân năng lượng mỗi hạt; nhớ 1 MeV = 1,6×10⁻¹³ J."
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
    "explanation": "Bước 1: Tách ⁴He thành 4 nucleon tự do cần 28,4 MeV. Ghép 4 nucleon đó thành hai deuteron thì tỏa ra 2 × 2,24 = 4,48 MeV.\nBước 2: Năng lượng cần cung cấp để tách ⁴He thành hai ²H = 28,4 - 4,48 ≈ 23,9 MeV.\nBước 3: Năng lượng tối thiểu khoảng 23,9 MeV (cũng chính là năng lượng tỏa ra khi hai deuteron hợp thành ⁴He).\nKiểm tra: dùng công thức ΔE = E_lk(sản phẩm) - E_lk(chất tham gia): hai deuteron có E_lk = 4,48 MeV, ⁴He có 28,4 MeV; phản ứng 2 ²H → ⁴He tỏa 28,4 - 4,48 = 23,9 MeV, phản ứng ngược thu cùng lượng đó.\nLỗi thường gặp: kết quả 28,4 MeV là năng lượng tách hoàn toàn thành 4 nucleon; kết quả 32,9 MeV khi cộng thay vì trừ (28,4 + 4,48); kết quả 4,5 MeV chỉ là tổng năng lượng liên kết của hai deuteron.\nMẹo: năng lượng phản ứng = tổng E_lk sản phẩm - tổng E_lk chất ban đầu."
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
    "explanation": "Bước 1: Nhớ bản chất các tia: tia α là dòng hạt nhân ⁴₂He; tia β⁻ là dòng electron; tia β⁺ là dòng positron; tia γ là sóng điện từ có bước sóng rất ngắn.\nBước 2: Tia α gồm 2 proton và 2 neutron, mang điện +2e, nên đúng là dòng hạt nhân helium.\nBước 3: Loại trừ: β⁻ (electron, điện tích -e) và β⁺ (positron, +e) là các hạt rất nhẹ, không phải hạt nhân helium; γ không mang điện, là sóng điện từ.\nKiểm tra: trong điện trường, α lệch về bản âm (vì mang điện dương), β⁻ lệch về bản dương và lệch nhiều hơn, γ không lệch. Về khả năng đâm xuyên: α yếu (tờ giấy chặn được), β vừa (tấm nhôm mỏng), γ mạnh nhất (cần chì dày hoặc bê tông).\nMẹo: α = hạt nhân He, β⁻ = electron, γ = photon năng lượng cao."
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
    "explanation": "Bước 1: Định luật phóng xạ: N = N₀·2^(-t/T). Số chu kì bán rã: t/T = 24/8 = 3.\nBước 2: N/N₀ = 2⁻³ = 1/8 = 12,5%.\nBước 3: Sau 24 ngày, số hạt nhân còn lại bằng 1/8 ban đầu.\nKiểm tra: mỗi chu kì bán rã giảm một nửa: 1 → 1/2 (sau 8 ngày) → 1/4 (sau 16 ngày) → 1/8 (sau 24 ngày), khớp.\nLỗi thường gặp: kết quả 1/3 khi lấy tỉ lệ thời gian (8/24); kết quả 1/16 ứng với 4 chu kì (t = 32 ngày); kết quả 1/24 khi lấy nghịch đảo của t mà không dùng lũy thừa.\nMẹo: khi t là bội số nguyên của T thì đếm \"giảm một nửa\" từng bước; số chu kì n thì tỉ lệ còn lại là 1/2ⁿ."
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
    "explanation": "Bước 1: Trong phóng xạ α, số khối và điện tích đều bảo toàn: ²³⁸₉₂U → ²³⁴₉₀Th + ᴬ_Z X.\nBước 2: Bảo toàn số khối: 238 = 234 + A nên A = 4. Bảo toàn điện tích: 92 = 90 + Z nên Z = 2.\nBước 3: Hạt có A = 4, Z = 2 là ⁴₂He, tức hạt α. Đây là phóng xạ α.\nLoại trừ: hạt β có A = 0 nên không giải thích được số khối giảm 4 đơn vị; β⁻ làm Z tăng 1, β⁺ làm Z giảm 1, đều không phù hợp (Z giảm 2, A giảm 4); tia γ không mang điện, không đổi A và Z nên không làm Z giảm từ 92 xuống 90.\nKiểm tra: tổng số khối vế phải 234 + 4 = 238 và tổng điện tích 90 + 2 = 92, bằng vế trái.\nMẹo: phóng xạ α thì hạt nhân con có số khối giảm 4 và số thứ tự nguyên tố giảm 2."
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
    "explanation": "Bước 1: Phóng xạ β⁻: một neutron biến thành proton, electron và phản neutrino: n → p + e⁻ + ν̄. Số khối A giữ nguyên, điện tích hạt nhân Z tăng thêm 1.\nBước 2: Với ⁶⁰₂₇Co: A = 60, Z = 27 + 1 = 28, nguyên tố có Z = 28 là niken. Hạt nhân con là ⁶⁰₂₈Ni.\nBước 3: Phương trình: ⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e + ν̄.\nLoại trừ: ⁶⁰₂₆Fe (Z giảm 1) ứng với phóng xạ β⁺; ⁵⁶₂₅Mn có A = 56 giảm 4 và Z giảm 2, đó là kết quả của phóng xạ α chứ không phải β; ⁶⁰₂₇Co (chỉ đổi trạng thái năng lượng) ứng với phóng xạ γ.\nKiểm tra: tổng điện tích vế phải 28 + (-1) = 27, bằng vế trái; tổng số khối 60 + 0 = 60.\nMẹo: β⁻ thì Z tăng 1, β⁺ thì Z giảm 1, A không đổi trong cả hai trường hợp."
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
    "explanation": "Bước 1: Khối lượng chất phóng xạ còn lại: m = m₀·2^(-t/T). Số chu kì t/T = 15/5 = 3.\nBước 2: m = 80 × 2⁻³ = 80/8 = 10 g.\nBước 3: Sau 15 ngày còn lại 10 g.\nKiểm tra: 80 g → 40 g (5 ngày) → 20 g (10 ngày) → 10 g (15 ngày), khớp.\nLỗi thường gặp: kết quả 20 g ứng với 2 chu kì (t = 10 ngày); kết quả 26,7 g khi lấy 80/3 (chia cho số chu kì thay vì chia cho 2 mũ số chu kì); kết quả 5 g ứng với 4 chu kì (t = 20 ngày).\nNhận xét: khối lượng giảm theo quy luật hàm mũ chứ không giảm đều (không phải mỗi 5 ngày mất 26,7 g).\nMẹo: số chu kì nguyên thì chia 80 cho 2 liên tiếp; khối lượng đã phân rã là 80 - 10 = 70 g."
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
    "explanation": "Bước 1: Định luật phóng xạ N/N₀ = 2^(-t/T). Đề cho N/N₀ = 25% = 0,25 = 1/4.\nBước 2: 0,25 = 2⁻² nên t/T = 2, tức 12 giờ bằng 2 chu kì bán rã.\nBước 3: T = t/2 = 12/2 = 6 giờ.\nKiểm tra: sau 6 giờ còn 50%, sau 12 giờ còn 25%, đúng dữ kiện đề.\nLỗi thường gặp: kết quả 3 giờ ứng với 4 chu kì (còn 6,25%); kết quả 12 giờ ứng với 1 chu kì (còn 50%); kết quả 4 giờ ứng với 3 chu kì (còn 12,5%).\nMẹo: đổi tỉ lệ phần trăm sang lũy thừa của 1/2: 50% = 2⁻¹, 25% = 2⁻², 12,5% = 2⁻³, 6,25% = 2⁻⁴; sau đó lấy t chia cho số mũ để ra T."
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
    "explanation": "Bước 1: Hằng số phóng xạ liên hệ với chu kì bán rã: λ = ln2/T, với ln2 ≈ 0,693.\nBước 2: λ = 0,693/8,0 = 0,0866 ngày⁻¹.\nBước 3: Hằng số phóng xạ của iodine-131 xấp xỉ 0,0866 ngày⁻¹, tức mỗi ngày khoảng 8,66% số hạt nhân bị phân rã (theo nghĩa xác suất, gần đúng).\nKiểm tra: nhân ngược T·λ = 8,0 × 0,0866 = 0,693 = ln2, đúng.\nLỗi thường gặp: kết quả 5,5 ngày⁻¹ khi nhân (T·ln2 = 8 × 0,693 = 5,5, có đơn vị là ngày chứ không phải ngày⁻¹); kết quả 0,125 ngày⁻¹ là 1/T, quên ln2; kết quả 0,693 ngày⁻¹ là ln2, chưa chia cho T.\nNhận xét: λ càng lớn thì chất phóng xạ càng phân rã nhanh (T càng ngắn).\nMẹo: nhớ cặp λ = ln2/T và T = ln2/λ; đơn vị của λ luôn là nghịch đảo của đơn vị thời gian."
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
    "explanation": "Bước 1: Định luật phóng xạ N/N₀ = 2^(-t/T) = 0,4. Lấy log cơ số 2: t/T = log₂(1/0,4) = log₂2,5 ≈ 1,32.\nBước 2: t = 1,32 × T = 1,32 × 5730 ≈ 7,57×10³ năm.\nBước 3: Tuổi mẫu gỗ cổ xấp xỉ 7,57×10³ năm.\nKiểm tra: còn 40% nằm giữa mốc 50% (1 chu kì, 5730 năm) và 25% (2 chu kì, 11460 năm), nên tuổi phải nằm giữa 5730 và 11460 năm; 7570 năm thỏa điều kiện.\nLỗi thường gặp: kết quả 2,29×10³ năm khi lấy 0,4 × 5730 (coi sự giảm là tỉ lệ thuận); kết quả 1,15×10⁴ năm ứng với 25% (hai chu kì); kết quả 3,44×10³ năm khi lấy (1 - 0,4) × 5730.\nMẹo: bấm máy t = T·ln(1/0,4)/ln2 = 5730 × 0,9163/0,6931 ≈ 7,57×10³ năm; số hạt giảm theo hàm mũ nên không dùng tỉ lệ thuận."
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
    "explanation": "Bước 1: Số hạt nhân trong 1 g Ra: N = (1/226) × 6,02×10²³ ≈ 2,66×10²¹.\nBước 2: Đổi T = 1600 × 3,156×10⁷ ≈ 5,05×10¹⁰ s; λ = ln2/T = 0,693/5,05×10¹⁰ ≈ 1,37×10⁻¹¹ s⁻¹.\nBước 3: Độ phóng xạ H = λ·N = 1,37×10⁻¹¹ × 2,66×10²¹ ≈ 3,66×10¹⁰ Bq (xấp xỉ 1 curie, đúng định nghĩa ban đầu của đơn vị curie).\nKiểm tra: đơn vị s⁻¹ nhân với số hạt cho Bq (phân rã/giây).\nLỗi thường gặp: kết quả 1,15×10¹⁸ Bq khi dùng λ theo năm mà không đổi sang giây; kết quả 5,27×10¹⁰ Bq khi dùng λ = 1/T (quên ln2); kết quả 8,26×10¹² Bq khi lấy N = N_A (quên chia cho 226).\nMẹo: độ phóng xạ phải tính theo giây để ra becquerel; trình tự \"N → λ (đổi s) → H = λN\"."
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
    "explanation": "Bước 1: Gọi x là số hạt α và y là số hạt β⁻. Bảo toàn số khối: 238 = 206 + 4x, suy ra x = 8 (chỉ hạt α làm đổi số khối, β⁻ có A = 0).\nBước 2: Bảo toàn điện tích: 92 = 82 + 2x - y = 82 + 16 - y, suy ra y = 6.\nBước 3: Vậy phóng ra 8 hạt α và 6 hạt β⁻.\nKiểm tra: độ giảm Z = 92 - 82 = 10; 8 hạt α làm Z giảm 16, 6 hạt β⁻ làm Z tăng 6, tổng giảm 16 - 6 = 10, đúng.\nLoại trừ: 8α và 8β⁻ cho Z = 82 + 16 - 8 = 90, khác 92; 6α và 8β⁻ cho A = 206 + 24 = 230, khác 238; 7α và 4β⁻ cho A = 206 + 28 = 234, khác 238.\nMẹo: giải số α từ số khối trước (vì chỉ α làm đổi A), rồi mới tìm số β⁻ từ điện tích."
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
    "explanation": "Bước 1: Trong phản ứng hạt nhân, số khối A và điện tích Z đều được bảo toàn: ¹⁴₇N + ⁴₂He → ¹⁷₈O + ᴬ_Z X.\nBước 2: Bảo toàn số khối: 14 + 4 = 18 = 17 + A nên A = 1. Bảo toàn điện tích: 7 + 2 = 9 = 8 + Z nên Z = 1.\nBước 3: Hạt có A = 1, Z = 1 là proton ¹₁H. Đây là phản ứng Rutherford (1919), phản ứng hạt nhân nhân tạo đầu tiên.\nLoại trừ: neutron (A = 1, Z = 0) không đủ điện tích; electron (A = 0, Z = -1) sai cả số khối lẫn điện tích; deuteron (A = 2, Z = 1) sai số khối.\nKiểm tra: vế phải có 17 + 1 = 18 nucleon và điện tích 8 + 1 = 9, bằng vế trái.\nMẹo: lập hai phương trình tổng trên - tổng dưới cho hai vế, rồi tra bảng hạt: p (1,1), n (1,0), α (4,2), e⁻ (0,-1), e⁺ (0,+1)."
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
    "explanation": "Bước 1: Các đại lượng được bảo toàn trong phản ứng hạt nhân: số nucleon (số khối A), điện tích Z, động lượng và năng lượng toàn phần (gồm năng lượng nghỉ mc² và động năng).\nBước 2: Tổng khối lượng nghỉ không được bảo toàn vì khối lượng và năng lượng quy đổi cho nhau qua E = mc²: phản ứng tỏa năng lượng thì khối lượng nghỉ sau nhỏ hơn trước, phần chênh lệch chuyển thành động năng; phản ứng thu năng lượng thì ngược lại.\nBước 3: Loại trừ: số nucleon, điện tích toàn phần và năng lượng toàn phần đều bảo toàn.\nKiểm tra: ví dụ phản ứng tỏa 18,6 MeV có khối lượng nghỉ giảm 0,02 u; năng lượng toàn phần vẫn không đổi vì độ giảm khối lượng nghỉ chuyển thành động năng.\nLưu ý: khác phản ứng hóa học (bảo toàn khối lượng), phản ứng hạt nhân có thể làm đổi tổng khối lượng nghỉ.\nMẹo: nhớ \"bảo toàn A, Z, p, E - không bảo toàn khối lượng nghỉ\"."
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
    "explanation": "Bước 1: Năng lượng phản ứng Q = (M_trước - M_sau)·c². Nếu M_trước > M_sau thì Q > 0, phản ứng tỏa năng lượng.\nBước 2: M_trước - M_sau = 0,0200 u > 0 nên phản ứng tỏa năng lượng; Q = 0,0200 × 931,5 = 18,63 MeV ≈ 18,6 MeV.\nBước 3: Năng lượng này xuất hiện dưới dạng động năng của các hạt sản phẩm và tia γ.\nKiểm tra: ước lượng 0,02 × 930 = 18,6 MeV, khớp.\nLỗi thường gặp: kết luận \"thu năng lượng\" là sai dấu; kết quả 0,02 MeV khi quên nhân 931,5; kết quả \"không tỏa cũng không thu\" chỉ đúng khi tổng khối lượng trước và sau bằng nhau.\nMẹo: khối lượng giảm thì tỏa, khối lượng tăng thì thu; nhân Δm (u) với 931,5 để ra MeV."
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
    "explanation": "Bước 1: Bảo toàn số khối: 6 + 1 = 7 = 3 + A nên A = 4. Bảo toàn điện tích: 3 + 0 = 3 = 1 + Z nên Z = 2.\nBước 2: Hạt nhân có A = 4, Z = 2 là ⁴₂He (hạt α). Phản ứng ⁶₃Li + ¹₀n → ³₁H + ⁴₂He được dùng để sản xuất tritium trong công nghệ hạt nhân.\nBước 3: Loại trừ: ³₂He có Z = 2 nhưng A = 3, sai số khối; ²₁H có Z = 1, sai điện tích (và A = 2); ⁷₃Li là tổng của hai hạt nhân ban đầu, không thể là sản phẩm duy nhất cùng với ³₁H vì khi đó tổng nucleon vế phải là 10.\nKiểm tra: vế phải 3 + 4 = 7 nucleon, điện tích 1 + 2 = 3, bằng vế trái 7 và 3.\nMẹo: số khối 4 và điện tích 2 là \"dấu vân tay\" của hạt α; tra nhanh bằng cách lấy tổng vế trái trừ phần đã biết ở vế phải."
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
    "explanation": "Bước 1: Tính tổng khối lượng trước và sau: M_trước = 13,9992 + 4,0015 = 18,0007 u; M_sau = 16,9947 + 1,0073 = 18,0020 u.\nBước 2: M_trước - M_sau = 18,0007 - 18,0020 = -0,0013 u < 0, nên phản ứng thu năng lượng.\nBước 3: |Q| = 0,0013 × 931,5 ≈ 1,21 MeV.\nKiểm tra: khối lượng sản phẩm lớn hơn khối lượng chất ban đầu nên phần khối lượng tăng thêm phải lấy từ động năng của hạt đạn.\nLỗi thường gặp: kết luận \"tỏa năng lượng\" là sai dấu; kết quả 0,0013 MeV khi quên nhân 931,5; kết quả 1,0073 MeV là con số khối lượng proton bị nhầm sang năng lượng.\nNhận xét: hạt α phải mang động năng đủ lớn (lớn hơn |Q|, thực tế khoảng 1,56 MeV) mới thực hiện được phản ứng này.\nMẹo: tính hiệu khối lượng bằng cách giữ đủ 4 chữ số thập phân vì độ chênh rất nhỏ."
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
    "explanation": "Bước 1: Năng lượng tỏa ra Q = (m_Ra - m_Rn - m_He)·c².\nBước 2: Δm = 225,9770 - (221,9703 + 4,0015) = 225,9770 - 225,9718 = 0,0052 u.\nBước 3: Q = 0,0052 × 931,5 ≈ 4,84 MeV.\nKiểm tra: năng lượng phân rã α điển hình khoảng 4 - 9 MeV; 4,84 MeV nằm trong khoảng này, hợp lí.\nLỗi thường gặp: kết quả 0,0052 MeV khi quên nhân 931,5; kết quả 48,4 MeV khi sai bậc 10 (dùng Δm = 0,052 u); kết quả 225,98 MeV khi nhầm khối lượng (u) với năng lượng.\nNhận xét: năng lượng này tỏa ra dưới dạng động năng của hạt α và hạt nhân Rn (và có thể một phần tia γ), chủ yếu thuộc hạt α vì hạt α nhẹ hơn rất nhiều.\nMẹo: chỉ cần hiệu khối lượng 0,0052 u (rất nhỏ) là đã tỏa vài MeV."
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
    "explanation": "Bước 1: Hạt nhân Ra đứng yên nên tổng động lượng bằng 0: p_α = p_Rn. Vì K = p²/(2m) nên động năng tỉ lệ nghịch với khối lượng: K_α/K_Rn = m_Rn/m_α ≈ 221,97/4,0015 ≈ 55,5.\nBước 2: K_α + K_Rn = 4,84 MeV, suy ra K_α = 4,84 × m_Rn/(m_Rn + m_α) = 4,84 × 221,97/225,97 ≈ 4,75 MeV; K_Rn ≈ 0,086 MeV.\nBước 3: Động năng của hạt α xấp xỉ 4,75 MeV.\nKiểm tra: 4,75 + 0,086 ≈ 4,84 MeV; tỉ số 4,75/0,086 ≈ 55, khớp.\nLỗi thường gặp: kết quả 4,84 MeV khi coi toàn bộ năng lượng thuộc hạt α; kết quả 2,42 MeV khi chia đôi (chỉ đúng nếu hai hạt cùng khối lượng); kết quả 0,086 MeV là động năng của hạt Rn.\nMẹo: hạt nhẹ nhận phần lớn động năng: K_nhẹ = Q·m_nặng/(m_nặng + m_nhẹ), đúng khi hạt nhân mẹ đứng yên và phân rã thành hai hạt."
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
    "explanation": "Bước 1: M_trước = m_H + m_Li = 1,0073 + 7,0144 = 8,0217 u; M_sau = 2 × 4,0015 = 8,0030 u. Độ giảm khối lượng Δm = 8,0217 - 8,0030 = 0,0187 u.\nBước 2: Q = 0,0187 × 931,5 ≈ 17,4 MeV.\nBước 3: Proton có động năng không đáng kể và Li đứng yên nên tổng động lượng ban đầu ≈ 0. Hai hạt α giống nhau bay ngược chiều với động năng bằng nhau: K_α = Q/2 ≈ 8,7 MeV.\nKiểm tra: 2 × 8,7 = 17,4 MeV bằng Q.\nLỗi thường gặp: kết quả 17,4 MeV là tổng động năng của cả hai hạt α; kết quả 4,35 MeV khi chia thêm cho 4; kết quả 0,0187 MeV khi quên nhân 931,5.\nNhận xét: đây là phản ứng hạt nhân đầu tiên được thực hiện bằng hạt được gia tốc (Cockcroft - Walton, 1932).\nMẹo: hai hạt sinh ra giống nhau và động lượng tổng bằng 0 thì chia đôi năng lượng."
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
    "explanation": "Bước 1: Quá trình: ²³⁸₉₂U + ¹₀n → ²³⁹₉₂U (hấp thụ neutron, A tăng 1, Z không đổi).\nBước 2: Phóng xạ β⁻ lần 1: ²³⁹₉₂U → ²³⁹₉₃Np + e⁻ + ν̄ (Z tăng 1, A không đổi). Phóng xạ β⁻ lần 2: ²³⁹₉₃Np → ²³⁹₉₄Pu + e⁻ + ν̄.\nBước 3: Sau hai lần β⁻, Z = 92 + 2 = 94, A = 239, tức plutonium-239 (nhiên liệu hạt nhân, vật liệu chế tạo vũ khí).\nLoại trừ: ²³⁹₉₃Np là sản phẩm trung gian sau một lần β⁻; ²³⁹₉₀Th ứng với Z giảm (sai loại phóng xạ); ²³⁷₉₃Np có A = 237, sai số khối vì β⁻ không đổi A.\nKiểm tra: tổng điện tích: 94 + 2×(-1) = 92, bằng điện tích ²³⁹U; số khối 239 + 0 = 239.\nMẹo: mỗi β⁻ thì Z tăng 1, A đứng yên; hai lần thì Z tăng 2."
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
    "explanation": "Bước 1: Phản ứng thu năng lượng nên phải cung cấp động năng cho hạt đạn. Do bảo toàn động lượng, sau phản ứng các hạt vẫn chuyển động theo khối tâm, nên một phần động năng của α không dùng được cho phản ứng.\nBước 2: Động năng ngưỡng: K_ngưỡng = |Q|(m_α + m_N)/m_N = 1,21 × (4,0015 + 13,9992)/13,9992 = 1,21 × 18,0007/13,9992 = 1,21 × 1,2858.\nBước 3: K_ngưỡng ≈ 1,56 MeV.\nKiểm tra: K_ngưỡng phải lớn hơn |Q| = 1,21 MeV, và tỉ số (m_α + m_N)/m_N ≈ 1,29 > 1 nên kết quả 1,56 MeV hợp lí.\nLỗi thường gặp: kết quả 1,21 MeV chỉ bằng |Q| (bỏ qua động năng khối tâm); kết quả 0,94 MeV khi dùng tỉ số nghịch m_N/(m_α + m_N) (nhỏ hơn |Q|, vô lí); kết quả 2,42 MeV khi nhân đôi |Q|.\nMẹo: hạt nhân bia nhẹ thì động năng khối tâm lớn, ngưỡng càng cao hơn |Q|; hạt nhân bia rất nặng thì ngưỡng gần bằng |Q|."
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
    "explanation": "Bước 1: Phân hạch: hạt nhân nặng (như ²³⁵U, ²³⁹Pu) hấp thụ một neutron chậm, trở nên không bền rồi vỡ thành hai mảnh có số khối trung bình (như Kr, Ba, Sr, Xe), đồng thời phóng ra 2 - 3 neutron và tỏa khoảng 200 MeV cho mỗi hạt nhân.\nBước 2: Neutron mới sinh ra có thể gây phân hạch tiếp, tạo thành phản ứng dây chuyền.\nBước 3: Loại trừ: hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn là phản ứng nhiệt hạch; phát tia α rồi đứng yên là phóng xạ α tự phát, không cần neutron; chuyển thành hạt nhân khác chỉ nhờ phát tia γ là phóng xạ γ (chỉ chuyển mức năng lượng, không đổi A và Z).\nKiểm tra: số liệu 200 MeV trên một phân hạch lớn gấp hàng chục triệu lần năng lượng tỏa ra trong một phản ứng hóa học (cỡ vài eV).\nMẹo: phân hạch = \"vỡ ra\" (nặng thành hai mảnh), nhiệt hạch = \"hợp lại\" (nhẹ thành nặng hơn)."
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
    "explanation": "Bước 1: Hệ số nhân neutron k là số neutron trung bình từ mỗi phân hạch còn gây thêm phân hạch mới.\nBước 2: Khi k = 1, số phân hạch mỗi thế hệ không đổi, phản ứng dây chuyền duy trì ổn định, công suất không đổi (trạng thái tới hạn, lò phản ứng hạt nhân vận hành bình thường).\nBước 3: Loại trừ: k > 1 là vượt hạn, số phân hạch tăng theo cấp số nhân (bom nguyên tử); k < 1 là dưới hạn, số phân hạch giảm dần rồi tắt; k = 0 nghĩa là không có phân hạch tiếp theo nào.\nKiểm tra: nếu mỗi phân hạch có 1 neutron gây phân hạch tiếp thì số phân hạch mỗi thế hệ là 1, 1, 1, ..., không đổi.\nMẹo: nhớ ba trạng thái: k < 1 dưới hạn, k = 1 tới hạn, k > 1 vượt hạn; thanh điều khiển dùng để giữ k = 1."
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
    "explanation": "Bước 1: Bảo toàn số khối cho phản ứng ¹₀n + ²³⁵₉₂U → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + x·¹₀n: 1 + 235 = 94 + 140 + x.\nBước 2: 236 = 234 + x nên x = 2.\nBước 3: Phản ứng sinh ra 2 neutron.\nKiểm tra điện tích: vế trái 0 + 92 = 92; vế phải 38 + 54 + 0 = 92, cân bằng (neutron không mang điện).\nLoại trừ: x = 3 hoặc x = 1 làm số khối hai vế không cân bằng (237 hoặc 235 so với 236); x = 0 không tạo ra neutron để gây phản ứng dây chuyền.\nNhận xét: trung bình mỗi phân hạch ²³⁵U sinh ra khoảng 2,4 neutron; con số cụ thể phụ thuộc vào kênh phân hạch.\nMẹo: neutron không có điện tích nên chỉ dùng số khối để tìm x, dùng điện tích để kiểm tra các mảnh."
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
    "explanation": "Bước 1: Số hạt nhân trong 1 g ²³⁵U: N = (m/M)·N_A = 6,02×10²³/235 ≈ 2,56×10²¹.\nBước 2: Năng lượng: E = N × 200 MeV = 2,56×10²¹ × 200 = 5,12×10²³ MeV.\nBước 3: Đổi sang jun: E = 5,12×10²³ × 1,6×10⁻¹³ ≈ 8,2×10¹⁰ J.\nKiểm tra: 1 g xăng chỉ cho cỡ 4,6×10⁴ J, nên 1 g ²³⁵U phân hạch tương đương khoảng 1,8 triệu g xăng, tức khoảng 2,8 tấn than (năng suất 2,9×10⁷ J/kg), hợp lí.\nLỗi thường gặp: kết quả 1,9×10¹³ J khi lấy N = N_A (quên chia cho 235); kết quả 8,2×10¹³ J ứng với 1 kg ²³⁵U; kết quả 5,1×10²³ J là giá trị MeV chưa đổi sang J.\nMẹo: ghi nhớ kết quả quen thuộc: 1 g ²³⁵U phân hạch hoàn toàn tỏa ≈ 8,2×10¹⁰ J."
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
    "explanation": "Bước 1: Năng lượng nhiệt của lò trong một ngày đêm: E = P·t = 3×10⁹ W × 86 400 s = 2,592×10¹⁴ J.\nBước 2: Khối lượng ²³⁵U cần phân hạch: m = E/(8,2×10¹⁰ J/g) = 2,592×10¹⁴/8,2×10¹⁰ ≈ 3161 g ≈ 3,16 kg.\nBước 3: Mỗi ngày đêm lò phân hạch khoảng 3,16 kg ²³⁵U.\nKiểm tra: đơn vị J chia cho J/g ra gam; 3161 g = 3,16 kg. Một nhà máy than cùng công suất cần hàng nghìn tấn than mỗi ngày, còn lò hạt nhân chỉ cỡ vài kg ²³⁵U.\nLỗi thường gặp: kết quả 1,04 kg khi nhân thêm hiệu suất 33% (không cần vì đề cho công suất nhiệt); kết quả 9,58 kg khi chia cho hiệu suất 0,33; kết quả 3,16 g khi nhầm kg với g.\nMẹo: dùng ngay \"P (W) × 86 400 / 8,2×10¹⁰ = số gam ²³⁵U mỗi ngày\"; chú ý đề cho công suất nhiệt hay công suất điện."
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
    "explanation": "Bước 1: Neutron sinh ra khi phân hạch có động năng cỡ 2 MeV (neutron nhanh); xác suất bị ²³⁵U bắt để gây phân hạch lớn nhất ở neutron nhiệt (động năng cỡ 0,025 eV).\nBước 2: Chất làm chậm (nước nặng D₂O, graphite, nước thường) chứa các hạt nhân nhẹ và ít hấp thụ neutron; neutron va chạm đàn hồi nhiều lần nên mất dần động năng, trở thành neutron nhiệt, nhờ đó tăng mạnh xác suất gây phân hạch ²³⁵U.\nBước 3: Loại trừ: hấp thụ neutron để giảm công suất là nhiệm vụ của thanh điều khiển (Cd, B); tải nhiệt ra khỏi lõi là việc của chất tải nhiệt; chắn tia phóng xạ cho người vận hành là việc của lớp vỏ bê tông, chì.\nKiểm tra: hạt nhân càng nhẹ thì mỗi va chạm làm neutron mất càng nhiều động năng, nên chất làm chậm dùng hydro, deuterium hoặc carbon.\nMẹo: làm chậm để dễ phân hạch, điều khiển để giữ k = 1, tải nhiệt để lấy năng lượng."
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
    "explanation": "Bước 1: Thanh điều khiển làm bằng vật liệu hấp thụ neutron mạnh (cadmium, boron). Công suất lò tỉ lệ với số phân hạch, mà số phân hạch phụ thuộc vào hệ số nhân neutron k.\nBước 2: Muốn giảm công suất thì phải giảm k xuống dưới 1 trong một thời gian: cắm sâu thêm thanh điều khiển vào lõi để hấp thụ thêm neutron, số phân hạch giảm dần và công suất giảm. Sau khi đạt mức mong muốn, điều chỉnh để đưa k về 1.\nBước 3: Loại trừ: rút thanh điều khiển ra thì k > 1, công suất tăng; tăng chất làm chậm làm neutron dễ gây phân hạch hơn nên k tăng; tăng lượng uranium trong lõi cũng làm k tăng.\nKiểm tra: khi cần dừng khẩn cấp, người ta thả toàn bộ thanh điều khiển vào lõi để k << 1, đúng với nguyên lí trên.\nMẹo: \"cắm vào thì giảm, rút ra thì tăng\"."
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
    "explanation": "Bước 1: Mỗi thế hệ neutron nhân lên k lần, nên số neutron ở thế hệ thứ n là N_n = N₀·kⁿ.\nBước 2: N₁₀ = 1000 × 1,05¹⁰. Tính 1,05² = 1,1025; 1,05⁴ ≈ 1,2155; 1,05⁸ ≈ 1,4775; 1,05¹⁰ = 1,05⁸ × 1,05² ≈ 1,629.\nBước 3: N₁₀ ≈ 1000 × 1,629 ≈ 1630 neutron.\nKiểm tra: bấm máy 1,05^10 = 1,62889, khớp.\nLỗi thường gặp: kết quả 1500 khi cộng 5% mỗi thế hệ theo cấp số cộng (1000 + 10 × 50); kết quả 1050 chỉ là sau một thế hệ; kết quả 2590 khi dùng k = 1,10.\nNhận xét: mỗi thế hệ neutron chỉ cách nhau cỡ 10⁻⁴ s nên chỉ sau một giây k = 1,05 sẽ khuếch đại số neutron lên rất lớn (1,05^10000); vì vậy cần thanh điều khiển để giữ k = 1.\nMẹo: tăng theo tỉ lệ phần trăm mỗi lần là cấp số nhân, dùng lũy thừa."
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
    "explanation": "Bước 1: Công suất nhiệt cần có: P_nhiệt = P_điện/η = 500/0,30 ≈ 1667 MW = 1,667×10⁹ W.\nBước 2: Năng lượng nhiệt mỗi ngày: E = 1,667×10⁹ × 86 400 ≈ 1,44×10¹⁴ J.\nBước 3: Khối lượng ²³⁵U: m = 1,44×10¹⁴/8,2×10¹⁰ ≈ 1756 g ≈ 1,76 kg.\nKiểm tra: so với nhà máy 3000 MW nhiệt ở câu trước (3,16 kg/ngày), 1667 MW nhiệt cần 3,16 × 1667/3000 ≈ 1,76 kg, khớp.\nLỗi thường gặp: kết quả 0,53 kg khi dùng công suất điện (bỏ qua hiệu suất, lấy 500 MW); kết quả 0,16 kg khi nhân với η thay vì chia (150 MW); kết quả 1,76 g khi nhầm g với kg.\nNhận xét: phần nhiệt không biến thành điện (70%) là nhiệt thải ra môi trường.\nMẹo: công suất có ích = hiệu suất × công suất toàn phần, nên công suất nhiệt = công suất điện/hiệu suất."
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
    "explanation": "Bước 1: Gọi F là khối lượng uranium tự nhiên (kg). Sản phẩm làm giàu P = 1 kg chứa 3,0% ²³⁵U; phần thải (F - P) chứa 0,25% ²³⁵U. Bảo toàn ²³⁵U: 0,0072F = 0,03 × 1 + 0,0025(F - 1).\nBước 2: 0,0072F - 0,0025F = 0,03 - 0,0025, tức 0,0047F = 0,0275, suy ra F ≈ 5,85 kg.\nBước 3: Cần khoảng 5,85 kg uranium tự nhiên cho mỗi kg uranium làm giàu 3%.\nKiểm tra: khối lượng thải = 5,85 - 1 = 4,85 kg chứa 0,0025 × 4,85 ≈ 0,0121 kg ²³⁵U; sản phẩm chứa 0,03 kg; tổng 0,0421 kg, còn nguyên liệu chứa 0,0072 × 5,85 ≈ 0,0421 kg, khớp.\nLỗi thường gặp: kết quả 4,17 kg khi bỏ qua phần thải (0,03/0,0072); kết quả 12,0 kg là tỉ số 0,03/0,0025; kết quả 0,24 kg là tỉ số đảo 0,0072/0,03.\nMẹo: bài trộn/tách thì viết cân bằng khối lượng chất cần quan tâm cho cả ba dòng: nguyên liệu, sản phẩm, thải."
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
    "explanation": "Bước 1: Các hạt nhân nhẹ (D, T, p) mang điện dương nên đẩy nhau bằng lực Coulomb. Muốn kết hợp được phải tiến tới khoảng cách cỡ 10⁻¹⁵ m, nơi lực hạt nhân (tầm ngắn, rất mạnh) bắt đầu thắng lực đẩy.\nBước 2: Muốn vậy chúng phải có động năng chuyển động nhiệt rất lớn (cỡ keV), tương ứng nhiệt độ cỡ 10⁷ - 10⁸ K. Ở nhiệt độ này vật chất ở trạng thái plasma.\nBước 3: Loại trừ: hạt nhân nhẹ vẫn bền ở nhiệt độ thấp; neutron không phải điều kiện cần của nhiệt hạch (có thể sinh ra trong phản ứng D - T); \"nóng chảy hạt nhân\" không phải cơ chế.\nKiểm tra: thế năng Coulomb của hai proton cách nhau 10⁻¹⁵ m cỡ 1,4 MeV, lớn hơn hàng chục triệu lần năng lượng nhiệt ở nhiệt độ phòng (cỡ 0,025 eV), nên cần nhiệt độ cực cao hoặc hiệu ứng xuyên hầm.\nMẹo: nhiệt hạch cần \"nóng\" để thắng lực đẩy giữa các hạt nhân; phân hạch không cần nhiệt độ cao vì neutron không mang điện."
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
    "explanation": "Bước 1: Bảo toàn số khối: 2 + 3 = 5 = 4 + A nên A = 1. Bảo toàn điện tích: 1 + 1 = 2 = 2 + Z nên Z = 0.\nBước 2: Hạt có A = 1, Z = 0 là neutron ¹₀n. Phản ứng ²₁H + ³₁H → ⁴₂He + ¹₀n tỏa 17,6 MeV, trong đó neutron mang khoảng 14,1 MeV và hạt α mang khoảng 3,5 MeV.\nBước 3: Loại trừ: proton có Z = 1 làm điện tích không cân bằng; positron có A = 0 làm số khối không cân bằng; tia γ không đổi A, Z nên vế phải thiếu một nucleon.\nKiểm tra: vế phải 4 + 1 = 5 nucleon, điện tích 2 + 0 = 2, bằng vế trái.\nNhận xét: phản ứng D - T là phản ứng nhiệt hạch dễ thực hiện nhất trên Trái Đất nên được chọn cho các lò ITER.\nMẹo: lập phương trình bảo toàn A và Z rồi tra bảng hạt: (1, 0) là neutron."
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
    "explanation": "Bước 1: Nguồn năng lượng chủ yếu của Mặt Trời và các ngôi sao là phản ứng nhiệt hạch ở lõi, nơi nhiệt độ cỡ 1,5×10⁷ K và áp suất cực lớn.\nBước 2: Các hạt nhân hydro (proton) kết hợp qua chuỗi phản ứng proton - proton thành helium, tỏa khoảng 26,7 MeV cho mỗi hạt ⁴He tạo thành, duy trì công suất bức xạ cỡ 3,8×10²⁶ W trong hàng tỉ năm.\nBước 3: Loại trừ: phân hạch uranium không xảy ra trong Mặt Trời (không có đủ uranium); phản ứng cháy hóa học của hydro với oxygen quá yếu, chỉ đủ duy trì vài nghìn năm; sự co do hấp dẫn chỉ đóng vai trò khởi đầu làm lõi nóng lên.\nKiểm tra: tuổi Mặt Trời cỡ 4,6 tỉ năm, vượt xa mức vài nghìn năm của phản ứng hóa học, chỉ có nhiệt hạch mới giải thích được.\nMẹo: Mặt Trời = nhiệt hạch hydro → helium."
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
    "explanation": "Bước 1: Năng lượng tỏa ra Q = (m_D + m_T - m_He - m_n)·c².\nBước 2: M_trước = 2,0136 + 3,0155 = 5,0291 u; M_sau = 4,0015 + 1,0087 = 5,0102 u; Δm = 5,0291 - 5,0102 = 0,0189 u.\nBước 3: Q = 0,0189 × 931,5 ≈ 17,6 MeV.\nKiểm tra: giá trị thực nghiệm của phản ứng D - T là 17,6 MeV, khớp.\nLỗi thường gặp: kết quả 0,0189 MeV khi quên nhân 931,5; kết quả 176 MeV khi sai bậc 10 (dùng Δm = 0,189 u); kết quả 4,8 MeV không có cơ sở tính toán.\nNhận xét: tính trên mỗi nucleon tham gia là 17,6/5 ≈ 3,5 MeV, lớn hơn nhiều so với phân hạch (≈ 0,85 MeV/nucleon).\nMẹo: kiểm tra dấu của Δm trước (M_trước > M_sau thì tỏa), rồi mới nhân 931,5."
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
    "explanation": "Bước 1: Tính năng lượng trên mỗi nucleon: nhiệt hạch D - T: 17,6/5 = 3,52 MeV/nucleon; phân hạch ²³⁵U: 200/236 ≈ 0,85 MeV/nucleon (235 nucleon của hạt nhân cộng 1 neutron hấp thụ).\nBước 2: Tỉ số = 3,52/0,85 ≈ 4,2, tức nhiệt hạch lớn hơn phân hạch khoảng 4 lần.\nBước 3: Với cùng khối lượng nhiên liệu, nhiệt hạch tỏa nhiều năng lượng hơn phân hạch khoảng 4 lần.\nKiểm tra: kết quả đồng nhất với đồ thị năng lượng liên kết riêng, sự thay đổi ε khi đi từ hạt nhân rất nhẹ lên He (từ ≈ 1 - 3 lên 7,1) lớn hơn khi đi từ U vỡ thành hạt nhân trung bình (từ 7,6 lên ≈ 8,5).\nLỗi thường gặp: kết quả 11 lần là tỉ số 200/17,6 (so sánh theo mỗi phản ứng chứ không theo nucleon, và đảo chiều); kết quả \"bằng nhau\" là sai; kết quả 0,25 lần là nghịch đảo của tỉ số đúng.\nMẹo: so sánh \"cùng khối lượng nhiên liệu\" thì chia năng lượng cho số nucleon."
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
    "explanation": "Bước 1: Mỗi phản ứng dùng 1 D và 1 T, tổng khối lượng 5 u = 5 × 1,66×10⁻²⁴ g = 8,3×10⁻²⁴ g. Số phản ứng trong 1 g: N = 1/8,3×10⁻²⁴ ≈ 1,2×10²³.\nBước 2: Năng lượng: E = N × 17,6 MeV = 1,2×10²³ × 17,6 ≈ 2,12×10²⁴ MeV.\nBước 3: Đổi sang jun: E = 2,12×10²⁴ × 1,6×10⁻¹³ ≈ 3,4×10¹¹ J.\nKiểm tra: so với 1 g ²³⁵U phân hạch (8,2×10¹⁰ J), nhiệt hạch D - T tỏa nhiều hơn khoảng 4 lần, khớp với kết quả câu so sánh theo nucleon.\nLỗi thường gặp: kết quả 8,2×10¹⁰ J là giá trị của 1 g ²³⁵U phân hạch; kết quả 1,7×10¹¹ J khi chia 2; kết quả 3,4×10¹⁴ J khi sai bậc 10³ (nhầm g và kg).\nMẹo: đổi khối lượng sang số phản ứng bằng khối lượng một phản ứng (5 u), rồi nhân năng lượng, đổi MeV sang J."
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
    "explanation": "Bước 1: Động năng chuyển động nhiệt trung bình: E = (3/2)·k·T, nên T = 2E/(3k). Đổi E = 10 keV = 10 × 1,6×10⁻¹⁶ = 1,6×10⁻¹⁵ J.\nBước 2: T = 2 × 1,6×10⁻¹⁵/(3 × 1,38×10⁻²³) = 3,2×10⁻¹⁵/4,14×10⁻²³ ≈ 7,7×10⁷ K.\nBước 3: Nhiệt độ plasma xấp xỉ 7,7×10⁷ K, cỡ trăm triệu kelvin.\nKiểm tra: thử lại E = 1,5 × 1,38×10⁻²³ × 7,7×10⁷ ≈ 1,6×10⁻¹⁵ J, đúng.\nLỗi thường gặp: kết quả 1,2×10⁸ K khi dùng E = kT (quên hệ số 3/2); kết quả 7,7×10¹⁰ K và 7,7×10⁴ K khi sai bậc lũy thừa lúc đổi keV sang J.\nNhận xét: thực tế plasma cần cỡ 10⁸ K vì một phần hạt có động năng lớn hơn mức trung bình và nhờ hiệu ứng xuyên hầm.\nMẹo: nhớ quy đổi nhanh 1 keV ↔ khoảng 1,16×10⁷ K (theo E = kT) hay 7,7×10⁶ K (theo E = 3kT/2)."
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
    "explanation": "Bước 1: Năng lượng Mặt Trời tỏa ra mỗi giây: E = P·t = 3,8×10²⁶ W × 1 s = 3,8×10²⁶ J.\nBước 2: Hệ thức Einstein E = m·c² cho m = E/c² = 3,8×10²⁶/(3×10⁸)² = 3,8×10²⁶/(9×10¹⁶) ≈ 4,2×10⁹ kg.\nBước 3: Mỗi giây Mặt Trời mất khoảng 4,2×10⁹ kg, tức khoảng 4 triệu tấn.\nKiểm tra: khối lượng Mặt Trời cỡ 2×10³⁰ kg, mất 4,2×10⁹ kg mỗi giây thì trong 10 tỉ năm (3×10¹⁷ s) mất cỡ 10²⁷ kg, chỉ bằng khoảng 0,06% khối lượng, rất nhỏ.\nLỗi thường gặp: kết quả 1,3×10¹⁸ kg khi chia cho c (không bình phương); kết quả 3,8×10²⁶ kg là con số của năng lượng bị nhầm đơn vị; kết quả 5,9×10¹¹ kg là khối lượng hydro bị tiêu thụ mỗi giây (lớn hơn vì chỉ khoảng 0,7% khối lượng hydro chuyển thành năng lượng).\nMẹo: nhớ bình phương tốc độ ánh sáng: c² = 9×10¹⁶ m²/s²."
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
    "explanation": "Bước 1: Năng lượng một chuỗi: 26,7 MeV = 26,7 × 1,6×10⁻¹³ = 4,27×10⁻¹² J. Số chuỗi phản ứng mỗi giây: N = P/E₁ = 3,8×10²⁶/4,27×10⁻¹² ≈ 8,9×10³⁷.\nBước 2: Mỗi chuỗi dùng 4 proton nên số proton: 4 × 8,9×10³⁷ ≈ 3,56×10³⁸. Khối lượng hydro: m = 3,56×10³⁸ × 1,67×10⁻²⁷ ≈ 5,9×10¹¹ kg (khoảng 600 triệu tấn mỗi giây).\nBước 3: Mặt Trời tiêu thụ khoảng 5,9×10¹¹ kg hydro mỗi giây.\nKiểm tra: tỉ lệ khối lượng chuyển thành năng lượng: 4,2×10⁹/5,9×10¹¹ ≈ 0,7%, đúng với độ hụt khối của chuỗi p - p (26,7/(4 × 938) ≈ 0,71%).\nLỗi thường gặp: kết quả 4,2×10⁹ kg là khối lượng chuyển thành năng lượng (≈ 0,7% của hydro); kết quả 8,9×10³⁷ chính là số chuỗi phản ứng (không có đơn vị kg); kết quả 1,5×10²⁸ kg khi nhân sai lũy thừa.\nMẹo: trình tự \"năng lượng/giây → số phản ứng → số hạt → khối lượng\"."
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
    "explanation": "Bước 1: Số mol nước: n = 1000/18 ≈ 55,6 mol; số nguyên tử H = 2 × 55,6 × 6,02×10²³ ≈ 6,7×10²⁵.\nBước 2: Số nguyên tử D = 1,5×10⁻⁴ × 6,7×10²⁵ ≈ 1,0×10²².\nBước 3: Năng lượng: E = 1,0×10²² × 17,6 MeV = 1,77×10²³ MeV ≈ 2,8×10¹⁰ J. Khối lượng than tương đương: m = 2,8×10¹⁰/2,9×10⁷ ≈ 970 kg ≈ 1 tấn.\nKiểm tra: 1 tấn than ≈ 2,9×10¹⁰ J, khớp với 2,8×10¹⁰ J.\nLoại trừ: 1 kg than (2,9×10⁷ J), 1000 tấn than (2,9×10¹³ J) và 1 g than đều lệch 3 bậc lũy thừa hoặc hơn so với 2,8×10¹⁰ J.\nNhận xét: 1 lít nước chứa năng lượng nhiệt hạch tương đương khoảng 1 tấn than (hoặc cỡ hàng trăm lít xăng), vì vậy nhiệt hạch được xem là nguồn năng lượng gần như vô tận.\nMẹo: tính số nguyên tử deuterium từ tỉ lệ rồi nhân năng lượng mỗi phản ứng, đổi MeV sang J."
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
    "explanation": "Bước 1: Công thức đổi thang nhiệt độ theo SGK: T(K) = t(°C) + 273.\nBước 2: Thay số: T = 54 + 273 = 327 K.\nBước 3: Nhiệt độ của vật theo thang Kelvin là 327 K.\nKiểm tra: nhiệt độ Kelvin luôn lớn hơn nhiệt độ Celsius ở nhiệt độ thường; độ chia của hai thang bằng nhau nên hiệu nhiệt độ ΔT = Δt.\nLỗi thường gặp: kết quả -219 K khi trừ 273 thay vì cộng (nhiệt độ Kelvin không thể âm); kết quả 54 K khi chưa đổi thang; kết quả 381 K khi cộng nhầm 327 thêm lần nữa (54 + 327).\nMẹo: trong đề thi, mọi công thức khí lí tưởng (pV/T = hằng số, p = nRT/V) và hiệu suất động cơ nhiệt đều đòi hỏi nhiệt độ Kelvin, nên đổi thang là bước đầu tiên của bài; chỉ khi tính độ biến thiên Δt mới có thể dùng thẳng độ Celsius."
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
    "explanation": "Bước 1: Nhiệt lượng thu vào khi vật nóng lên: Q = m·c·Δt, với Δt = t_sau - t_đầu.\nBước 2: Δt = 60 - 20 = 40 K (độ chênh lệch nhiệt độ, không phải nhiệt độ cuối). Thay số: Q = 0,5 × 880 × 40 = 440 × 40 = 17 600 J.\nBước 3: Q = 1,76×10⁴ J.\nKiểm tra: ước lượng 0,5 × 900 × 40 = 18 000 J, gần với 17 600 J.\nLỗi thường gặp: kết quả 3,52×10⁴ J khi quên nhân khối lượng 0,5 kg (880 × 40); kết quả 2,64×10⁴ J khi lấy nhiệt độ cuối 60 °C làm Δt (0,5 × 880 × 60); kết quả 8,4×10⁴ J khi dùng nhiệt dung riêng của nước (4200) thay vì của nhôm (0,5 × 4200 × 40).\nMẹo: nhớ cấu trúc Q = m·c·Δt gồm ba thừa số; gặp \"từ ... lên ...\" thì lấy hiệu hai nhiệt độ."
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
    "explanation": "Bước 1: Định luật I nhiệt động lực học: ΔU = Q + A. Quy ước dấu theo SGK: Q > 0 khi hệ nhận nhiệt, Q < 0 khi hệ tỏa nhiệt; A > 0 khi hệ nhận công, A < 0 khi hệ sinh công.\nBước 2: Khí tỏa nhiệt 80 J nên Q = -80 J; khí nhận công 200 J nên A = +200 J.\nBước 3: ΔU = -80 + 200 = +120 J, nội năng khí tăng 120 J.\nKiểm tra: nhận công (200 J) lớn hơn lượng nhiệt tỏa ra (80 J) nên phần năng lượng còn lại làm tăng nội năng, kết quả phải dương.\nLỗi thường gặp: kết quả +280 J khi coi Q dương (+80 J); kết quả -120 J khi nhầm dấu của kết quả; kết quả -280 J khi coi cả hai đại lượng đều âm.\nMẹo: \"nhận vào thì cộng, tỏa ra hoặc sinh ra thì trừ\"; viết rõ dấu của Q và A trước khi cộng."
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
    "explanation": "Bước 1: Quá trình đẳng nhiệt của một lượng khí xác định: p₁V₁ = p₂V₂ (định luật Boyle).\nBước 2: p₂ = p₁V₁/V₂ = 2 × 15/10 = 30/10 = 3 atm.\nBước 3: Áp suất khí lúc sau là 3 atm.\nKiểm tra: thể tích giảm còn 10/15 = 2/3 lần nên áp suất phải tăng 1,5 lần: 2 × 1,5 = 3 atm; tích p·V = 3 × 10 = 30 = 2 × 15, đúng.\nLỗi thường gặp: kết quả 1,33 atm khi đảo tỉ số (2 × 10/15); kết quả 5 atm khi lấy hiệu thể tích (15 - 10) như thể áp suất tăng theo hiệu; kết quả 30 atm khi chỉ nhân p₁ với V₁ rồi quên chia cho V₂.\nMẹo: đẳng nhiệt thì p và V tỉ lệ nghịch; nén (V giảm) thì p phải tăng; không cần đổi lít sang m³ vì hai vế cùng đơn vị."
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
    "explanation": "Bước 1: Hiệu suất cực đại của động cơ nhiệt lí tưởng (chu trình Carnot): η = 1 - T₂/T₁, với T là nhiệt độ Kelvin.\nBước 2: Đổi sang Kelvin: T₁ = 727 + 273 = 1000 K; T₂ = 27 + 273 = 300 K. Thay số: η = 1 - 300/1000 = 1 - 0,3 = 0,7.\nBước 3: η = 70%.\nKiểm tra: η < 100% và nguồn nóng càng nóng, nguồn lạnh càng lạnh thì η càng lớn; 70% hợp lí với chênh lệch nhiệt độ 700 K.\nLỗi thường gặp: kết quả 30% là tỉ số T₂/T₁ (phần nhiệt tỏa ra nguồn lạnh); kết quả 96,3% khi dùng độ Celsius (1 - 27/727); kết quả 3,7% khi lấy 27/727.\nMẹo: đề thi thường bẫy bằng cách cho nhiệt độ Celsius; luôn đổi sang Kelvin bằng cách cộng 273 trước rồi mới tính tỉ số T₂/T₁."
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
    "explanation": "Bước 1: Độ ẩm tương đối f = (a/A) × 100%, với a là độ ẩm tuyệt đối (khối lượng hơi nước thực tế trong 1 m³) và A là độ ẩm cực đại (độ ẩm bão hòa) ở cùng nhiệt độ.\nBước 2: f = 10,4/23,0 ≈ 0,452.\nBước 3: Độ ẩm tương đối ≈ 45,2%.\nKiểm tra: a < A nên f < 100%; a bằng gần một nửa A nên f gần 50%, hợp lí.\nLỗi thường gặp: kết quả 221% khi chia ngược (A/a), độ ẩm tương đối không thể vượt 100% với hơi chưa bão hòa; kết quả 10,4% khi lấy thẳng số a làm phần trăm; kết quả 54,8% là phần còn thiếu để bão hòa (100% - 45,2%).\nMẹo: độ ẩm tương đối cho biết không khí đã chứa bao nhiêu phần trăm lượng hơi nước tối đa; không khí bão hòa có f = 100%."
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
    "explanation": "Bước 1: Hai giai đoạn: (1) nước đá ở 0 °C tan hoàn toàn thành nước ở 0 °C: Q₁ = λ·m; (2) nước đun từ 0 °C lên 30 °C: Q₂ = m·c·Δt.\nBước 2: Q₁ = 3,34×10⁵ × 0,3 = 100 200 J. Q₂ = 0,3 × 4200 × 30 = 37 800 J.\nBước 3: Q = Q₁ + Q₂ = 138 000 J = 1,38×10⁵ J.\nKiểm tra: nhiệt nóng chảy chiếm phần lớn (khoảng 73%) tổng nhiệt lượng, đúng với đặc điểm λ rất lớn so với c·Δt.\nLỗi thường gặp: kết quả 1,00×10⁵ J chỉ có giai đoạn nóng chảy; kết quả 3,78×10⁴ J chỉ có giai đoạn đun nóng nước; kết quả 1,38×10⁶ J sai bậc 10 khi cộng.\nMẹo: gặp đá tan rồi nóng lên thì tách giai đoạn: nhiệt nóng chảy (không đổi nhiệt độ) cộng với nhiệt làm nóng; chú ý phải cộng, không trừ."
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
    "explanation": "Bước 1: Phương trình trạng thái khí lí tưởng của lượng khí xác định: p₁V₁/T₁ = p₂V₂/T₂, suy ra V₂ = V₁·(p₁/p₂)·(T₂/T₁).\nBước 2: p₁/p₂ = 1/2,5 = 0,4; T₂/T₁ = 375/300 = 1,25. V₂ = 12 × 0,4 × 1,25 = 12 × 0,5 = 6 lít.\nBước 3: Thể tích V₂ = 6 lít.\nKiểm tra: p₁V₁/T₁ = 1 × 12/300 = 0,04; p₂V₂/T₂ = 2,5 × 6/375 = 0,04, bằng nhau.\nLỗi thường gặp: kết quả 37,5 lít khi nhân cả hai tỉ số đảo (12 × 2,5 × 1,25); kết quả 3,84 lít khi đảo tỉ số nhiệt độ (12 × 0,4 × 0,8); kết quả 15 lít khi chỉ tính ảnh hưởng của nhiệt độ (12 × 1,25), quên sự thay đổi áp suất.\nMẹo: áp suất tăng thì thể tích giảm (nghịch), nhiệt độ tăng thì thể tích tăng (thuận); nhiệt độ phải là Kelvin (đề đã cho Kelvin)."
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
    "explanation": "Bước 1: Cân bằng nhiệt: Q_tỏa = Q_thu. Đồng tỏa nhiệt từ 100 °C xuống t; nước và nhiệt lượng kế cùng thu nhiệt từ 20 °C lên t.\nBước 2: Q_tỏa = 0,5 × 380 × (100 - t) = 190(100 - t). Nhiệt dung của nước và nhiệt lượng kế: 0,3 × 4200 + 0,1 × 880 = 1260 + 88 = 1348 J/K nên Q_thu = 1348(t - 20).\nBước 3: 19 000 - 190t = 1348t - 26 960 nên 45 960 = 1538t, suy ra t ≈ 29,9 °C.\nKiểm tra: nhiệt độ cân bằng phải nằm giữa 20 °C và 100 °C, và gần 20 °C hơn vì nhiệt dung của nước + nhiệt lượng kế (1348 J/K) lớn hơn nhiệt dung của đồng (190 J/K) hơn 7 lần; 29,9 °C hợp lí.\nLỗi thường gặp: kết quả 30,5 °C khi bỏ qua nhiệt dung của nhiệt lượng kế; kết quả 60,0 °C khi lấy trung bình cộng 20 và 100; kết quả 24,0 °C khi đảo khối lượng đồng và nước.\nMẹo: gom nhiệt dung các vật cùng thu (hoặc cùng tỏa) rồi giải phương trình bậc nhất."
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
    "explanation": "Bước 1: Tốc độ căn quân phương của phân tử khí: v = √(3RT/M), với T tính bằng Kelvin và M tính bằng kg/mol.\nBước 2: T = 127 + 273 = 400 K; M = 28 g/mol = 0,028 kg/mol. 3RT = 3 × 8,31 × 400 = 9972 J/mol; v² = 9972/0,028 ≈ 3,56×10⁵ m²/s².\nBước 3: v ≈ √(3,56×10⁵) ≈ 597 m/s.\nKiểm tra: bậc độ lớn cỡ vài trăm m/s, phù hợp tốc độ phân tử khí ở nhiệt độ phòng (N₂ ở 27 °C: khoảng 517 m/s); nhiệt độ tăng nên tốc độ phải lớn hơn.\nLỗi thường gặp: kết quả 517 m/s ứng với 27 °C (T = 300 K); kết quả 487 m/s khi dùng hệ số 2 thay vì 3 (đó là tốc độ có xác suất lớn nhất √(2RT/M)); kết quả 336 m/s khi dùng T = 127 (độ Celsius) thay vì 400 K.\nMẹo: nhớ đổi M sang kg/mol (chia 1000) và T sang Kelvin trước khi thay số; v tỉ lệ với √T."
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
    "explanation": "Bước 1: Dây vuông góc với từ trường nên α = 90° và lực từ F = B·I·l·sinα = B·I·l.\nBước 2: Thay số: F = 0,25 × 6 × 0,2 × 1 = 1,5 × 0,2 = 0,3 N.\nBước 3: Lực từ tác dụng lên dây F = 0,3 N.\nKiểm tra: đơn vị T·A·m = N; ước lượng 0,25 × 6 = 1,5 rồi nhân 0,2 được 0,3, khớp.\nLỗi thường gặp: kết quả 1,5 N khi quên chiều dài (B × I); kết quả 0,05 N khi quên cường độ dòng điện (B × l = 0,25 × 0,2); kết quả 1,2 N khi quên cảm ứng từ (I × l = 6 × 0,2).\nMẹo: công thức luôn có đủ ba đại lượng B, I, l (nhân với sinα nếu dây không vuông góc); kết quả 0,3 N là hợp lí cho đoạn dây ngắn 20 cm trong từ trường 0,25 T."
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
    "explanation": "Bước 1: Kí hiệu ²³⁸₉₂U cho biết số khối A = 238 và số proton Z = 92; số neutron N = A - Z.\nBước 2: N = 238 - 92 = 146 neutron.\nBước 3: Hạt nhân ²³⁸U có 92 proton và 146 neutron.\nKiểm tra: Z + N = 92 + 146 = 238 = A, đúng.\nLỗi thường gặp: kết quả 92 là số proton; kết quả 238 là tổng số nucleon (số khối); kết quả 330 khi cộng nhầm A với Z (238 + 92).\nNhận xét: đồng vị ²³⁸U chiếm khoảng 99,3% uranium tự nhiên và có nhiều hơn ²³⁵U (143 neutron) ba neutron; ²³⁵U mới là đồng vị phân hạch bởi neutron chậm.\nMẹo: số neutron luôn bằng số khối trừ số proton; số khối lớn hơn thì cùng nguyên tố có thêm neutron."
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
    "explanation": "Bước 1: Phóng xạ α phát ra hạt ⁴₂He nên hạt nhân con có số khối giảm 4 và số proton giảm 2: ²²²₈₆Rn → ᴬ_Z X + ⁴₂He.\nBước 2: A = 222 - 4 = 218; Z = 86 - 2 = 84. Nguyên tố có Z = 84 là polonium nên hạt nhân con là ²¹⁸₈₄Po.\nBước 3: Phương trình: ²²²₈₆Rn → ²¹⁸₈₄Po + ⁴₂He.\nKiểm tra: vế phải 218 + 4 = 222 nucleon; điện tích 84 + 2 = 86, bằng vế trái.\nLoại trừ: ²²²₈₇Fr ứng với phóng xạ β⁻ (A giữ nguyên, Z tăng 1); ²¹⁸₈₆Rn chỉ giảm số khối mà không giảm Z, vi phạm bảo toàn điện tích; ²²⁶₈₈Ra là hạt nhân mẹ của Rn (Ra phóng xạ α tạo Rn), chiều phản ứng ngược lại.\nMẹo: α thì (A - 4, Z - 2); β⁻ thì (A, Z + 1); β⁺ thì (A, Z - 1)."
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
    "explanation": "Bước 1: Lực Lorentz là lực hướng tâm của chuyển động tròn: e·v·B = m·v²/r, suy ra r = m·v/(e·B).\nBước 2: Tử số m·v = 1,67×10⁻²⁷ × 4×10⁵ = 6,68×10⁻²²; mẫu số e·B = 1,6×10⁻¹⁹ × 0,2 = 3,2×10⁻²⁰.\nBước 3: r = 6,68×10⁻²²/3,2×10⁻²⁰ ≈ 2,09×10⁻² m ≈ 2,09 cm.\nKiểm tra: ước lượng 1,67×4/(1,6×0,2) = 6,68/0,32 ≈ 20,9, nhân 10⁻³ ra 2,09×10⁻² m, khớp.\nLỗi thường gặp: kết quả 4,18 cm khi nhân đôi (dùng B = 0,1 T hoặc 2mv); kết quả 0,209 cm khi sai bậc 10; kết quả 1,14×10⁻³ cm là bán kính khi dùng nhầm khối lượng electron 9,1×10⁻³¹ kg.\nMẹo: proton nặng hơn electron khoảng 1836 lần nên với cùng v, B thì quỹ đạo lớn hơn nhiều; r tỉ lệ thuận với m và v, nghịch với B."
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
    "explanation": "Bước 1: Suất điện động cảm ứng trong cuộn N vòng: |e| = N·|ΔΦ|/Δt, với ΔΦ là độ biến thiên từ thông qua mỗi vòng.\nBước 2: |ΔΦ| = 0,05 - 0,01 = 0,04 Wb. Thay số: |e| = 50 × 0,04/0,04 = 50 V.\nBước 3: Độ lớn suất điện động cảm ứng là 50 V.\nKiểm tra: tốc độ biến thiên từ thông qua một vòng là 0,04/0,04 = 1 Wb/s, nhân 50 vòng được 50 V.\nLỗi thường gặp: kết quả 1 V khi quên nhân số vòng N; kết quả 75 V khi cộng hai giá trị từ thông (ΔΦ = 0,05 + 0,01 = 0,06 Wb) thay vì lấy hiệu; kết quả 2 V khi quên chia cho Δt (chỉ lấy N·ΔΦ = 50 × 0,04).\nMẹo: ΔΦ luôn là hiệu hai giá trị (cuối - đầu), Δt đổi sang giây; dấu trừ trong e = -NΔΦ/Δt chỉ cho biết chiều (định luật Lenz)."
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
    "explanation": "Bước 1: Δm = 3·m_p + 4·m_n - m_Li = 3 × 1,0073 + 4 × 1,0087 - 7,0144 = 3,0219 + 4,0348 - 7,0144 = 7,0567 - 7,0144 = 0,0423 u (⁷₃Li có 3 proton, 4 neutron).\nBước 2: E_lk = 0,0423 × 931,5 ≈ 39,4 MeV.\nBước 3: ε = E_lk/A = 39,4/7 ≈ 5,63 MeV/nucleon.\nKiểm tra: ε của ⁷Li (5,6) nhỏ hơn ⁴He (7,1) và ¹²C (7,7), đúng với xu hướng ε tăng dần theo A ở vùng hạt nhân nhẹ.\nLỗi thường gặp: kết quả 39,4 MeV/nucleon là năng lượng liên kết toàn phần (chưa chia cho 7); kết quả 13,1 MeV/nucleon khi chia cho 3 (số proton); kết quả 9,85 MeV/nucleon khi chia cho 4 (số neutron).\nMẹo: làm theo thứ tự \"Δm → E_lk → ε\", nhớ chia cho tổng số nucleon A; giữ đủ 4 chữ số thập phân khi trừ khối lượng."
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
    "explanation": "Bước 1: Số chu kì bán rã: t/T = 7/2 = 3,5. Phần còn lại: N/N₀ = 2^(-t/T) = 2^(-3,5).\nBước 2: 2⁻³·⁵ = 1/(2³ × 2⁰·⁵) = 1/(8 × √2) = 1/11,31 ≈ 0,0884.\nBước 3: N/N₀ ≈ 8,8%.\nKiểm tra: 7 giờ nằm giữa 6 giờ (3 chu kì, còn 12,5%) và 8 giờ (4 chu kì, còn 6,25%), nên kết quả phải nằm giữa 6,25% và 12,5%; 8,8% thỏa điều kiện (bấm máy 2^(-3,5) = 0,0884).\nLỗi thường gặp: kết quả 12,5% ứng với đúng 3 chu kì (6 giờ); kết quả 6,25% ứng với 4 chu kì (8 giờ); kết quả 17,7% ứng với 2,5 chu kì (5 giờ).\nMẹo: khi t/T không nguyên, dùng máy tính 2^(-t/T) và kiểm tra nằm giữa hai mốc nguyên gần nhất."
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
    "explanation": "Bước 1: Tăng tốc từ nghỉ qua hiệu điện thế U: công của điện trường bằng động năng, e·U = ½·m·v², suy ra v = √(2eU/m).\nBước 2: v = √(2 × 1,6×10⁻¹⁹ × 300/9,1×10⁻³¹) = √(1,055×10¹⁴) ≈ 1,03×10⁷ m/s.\nBước 3: Bán kính quỹ đạo: r = m·v/(e·B) = 9,1×10⁻³¹ × 1,03×10⁷/(1,6×10⁻¹⁹ × 10⁻³) = 9,37×10⁻²⁴/1,6×10⁻²² ≈ 5,84×10⁻² m = 5,84 cm.\nKiểm tra bằng công thức gọn: r = (1/B)√(2mU/e) = 10³ × √(2 × 9,1×10⁻³¹ × 300/1,6×10⁻¹⁹) = 10³ × √(3,41×10⁻⁹) ≈ 10³ × 5,84×10⁻⁵ = 5,84×10⁻² m, khớp.\nLỗi thường gặp: kết quả 4,13 cm khi quên hệ số 2 trong biểu thức tốc độ (v = √(eU/m)); kết quả 8,26 cm khi nhân thêm √2; kết quả 0,584 cm khi sai bậc 10.\nMẹo: ghép hai công thức thành r = (1/B)√(2mU/e)."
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
    "explanation": "Bước 1: Năng lượng của một phân hạch: E₁ = 200 MeV = 200 × 1,6×10⁻¹³ = 3,2×10⁻¹¹ J.\nBước 2: Công suất P = 100 MW = 10⁸ W = 10⁸ J/s. Số phân hạch mỗi giây: N = P/E₁ = 10⁸/3,2×10⁻¹¹ ≈ 3,1×10¹⁸.\nBước 3: Số phân hạch xảy ra trong mỗi giây xấp xỉ 3,1×10¹⁸.\nKiểm tra: trong một ngày có 3,1×10¹⁸ × 86 400 ≈ 2,7×10²³ phân hạch, ứng với 2,7×10²³/6,02×10²³ ≈ 0,45 mol, tức khoảng 105 g ²³⁵U mỗi ngày, hợp lí với lò công suất 100 MW (mỗi MW ngày tiêu thụ khoảng 1 g ²³⁵U).\nLỗi thường gặp: kết quả 6,3×10²⁰ khi quên nhân 200 MeV (dùng 1 MeV mỗi phân hạch); kết quả 3,1×10²⁴ khi dùng 200 eV thay vì 200 MeV; kết quả 3,1×10¹² khi nhầm 100 MW thành 100 W.\nMẹo: đổi MW sang W (×10⁶) và MeV sang J (×1,6×10⁻¹³) trước khi chia."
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
    "explanation": "Bước 1: Năng lượng tỏa ra Q = (2m_D - m_He - m_n)·c². Δm = 2 × 2,0136 - (3,0149 + 1,0087) = 4,0272 - 4,0236 = 0,0036 u; Q = 0,0036 × 931,5 ≈ 3,35 MeV.\nBước 2: Hai hạt D ban đầu có động năng không đáng kể nên tổng động lượng bằng 0, p_He = p_n. Vì K = p²/(2m) nên K_n/K_He = m_He/m_n ≈ 3,0149/1,0087 ≈ 2,99.\nBước 3: K_n = Q·m_He/(m_He + m_n) = 3,35 × 3,0149/4,0236 ≈ 2,5 MeV (và K_He ≈ 0,84 MeV).\nKiểm tra: K_n + K_He = 2,5 + 0,84 = 3,34 ≈ Q = 3,35 MeV.\nLỗi thường gặp: kết quả 3,35 MeV là tổng động năng của cả hai hạt; kết quả 0,84 MeV là động năng của ³He; kết quả 1,68 MeV khi chia đôi năng lượng (chỉ đúng khi hai hạt cùng khối lượng).\nMẹo: hạt nhẹ nhận động năng lớn hơn, động năng tỉ lệ nghịch với khối lượng; năng lượng phản ứng chia theo tỉ lệ m_kia/(m_này + m_kia)."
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
