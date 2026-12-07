// Vật lí 12 - Bài tập theo cấu trúc đề thi tốt nghiệp THPT: Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn.
// Mỗi tuần: 2 câu đúng/sai + 2 câu trả lời ngắn. Tệp này được sinh tự động từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_PHYSICS12 = [
  {
    "id": "P12X_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ Kelvin và nhiệt dung riêng qua thí nghiệm đun nước",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh đun 1,0 kg nước bằng điện trở nhúng có công suất 420 W (coi toàn bộ điện năng chuyển thành nhiệt cho nước, bỏ qua nhiệt dung của bình và hao phí). Số liệu nhiệt kế ghi được: t = 0 phút: 20 °C; t = 2 phút: 32 °C; t = 4 phút: 44 °C; t = 6 phút: 56 °C. Cho nhiệt dung riêng của nước là 4200 J/(kg·K); 0 °C = 273 K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt độ ban đầu của nước theo thang Kelvin là 293 K.",
      "Nếu giữ nguyên điều kiện đun thì sau 10 phút nhiệt độ của nước là 80 °C.",
      "Nhiệt lượng nước nhận được trong 6 phút đầu là 252 kJ.",
      "Nếu thay nước bằng 1,0 kg dầu có nhiệt dung riêng 2100 J/(kg·K) và đun cùng công suất thì sau 2 phút nhiệt độ của dầu tăng thêm 24 K."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng Q = Pτ và Q = mcΔt; chú ý đổi phút sang giây và quan hệ giữa độ K và độ °C khi tính độ tăng nhiệt độ.",
    "explanation": "Bước 1: Kiến thức nền: T(K) = t(°C) + 273; độ tăng nhiệt độ tính theo K và theo °C bằng nhau; nhiệt lượng nước thu vào Q = mcΔt và điện năng cung cấp Q = P·τ (τ là thời gian).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì T = 20 + 273 = 293 K.\nÝ b) ĐÚNG vì nhiệt độ tăng đều 12 °C sau mỗi 2 phút, tức 6 °C/phút; sau 10 phút nước tăng 60 °C nên đạt 80 °C (vẫn dưới 100 °C nên chưa sôi). Kiểm tra bằng công thức: Δt = Pτ/(mc) = 420·600/(1·4200) = 60 K.\nÝ c) SAI vì trong 6 phút (360 s): Q = Pτ = 420·360 = 151 200 J = 151,2 kJ, cũng bằng mcΔt = 1·4200·36 = 151 200 J; giá trị 252 kJ là sai.\nÝ d) ĐÚNG vì trong 2 phút Q = 420·120 = 50 400 J; với dầu Δt = Q/(mc) = 50 400/(1·2100) = 24 K (gấp đôi nước vì nhiệt dung riêng chỉ bằng một nửa).\nMẹo: khi gặp bảng hoặc đồ thị nhiệt độ - thời gian, hãy tính tốc độ tăng nhiệt độ rồi đối chiếu với P/(mc); nhớ rằng chênh lệch nhiệt độ tính bằng K hay °C là như nhau."
  },
  {
    "id": "P12X_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Cân bằng nhiệt giữa kim loại và nước",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thả một miếng nhôm khối lượng 0,2 kg đã được nung tới 100 °C vào nhiệt lượng kế (nhiệt dung không đáng kể) chứa 0,3 kg nước ở 20 °C. Cho nhiệt dung riêng của nhôm là 880 J/(kg·K), của nước là 4200 J/(kg·K); bỏ qua mọi hao phí nhiệt. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt dung (tích mc) của miếng nhôm là 17,6 J/K.",
      "Nhiệt độ cân bằng của hệ xấp xỉ 29,8 °C.",
      "Vì nước có nhiệt dung riêng lớn hơn nên nhiệt độ của nước tăng nhiều hơn mức nhiệt độ của nhôm giảm.",
      "Nếu thay miếng nhôm bằng miếng đồng cùng khối lượng 0,2 kg ở 100 °C (c = 380 J/(kg·K)) thì nhiệt độ cân bằng thấp hơn 29,8 °C."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Viết phương trình cân bằng nhiệt rồi so sánh nhiệt dung mc của từng vật; vật có nhiệt dung lớn thì nhiệt độ thay đổi ít hơn.",
    "explanation": "Bước 1: Phương trình cân bằng nhiệt: Q tỏa = Q thu, tức m₁c₁(t₁ − t) = m₂c₂(t − t₂); tích mc là nhiệt dung của vật (J/K).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì mc của nhôm = 0,2·880 = 176 J/K (không phải 17,6 J/K).\nÝ b) ĐÚNG vì 176(100 − t) = 0,3·4200(t − 20) = 1260(t − 20) ⇒ 17 600 − 176t = 1260t − 25 200 ⇒ 1436t = 42 800 ⇒ t ≈ 29,8 °C.\nÝ c) SAI vì nước tăng khoảng 29,8 − 20 ≈ 9,8 K còn nhôm giảm 100 − 29,8 ≈ 70,2 K; nhiệt dung của nước (1260 J/K) lớn hơn của nhôm (176 J/K) nên nước tăng ÍT hơn nhôm giảm (độ biến thiên nhiệt độ tỉ lệ nghịch với nhiệt dung).\nÝ d) ĐÚNG vì với đồng mc = 0,2·380 = 76 J/K: 76(100 − t) = 1260(t − 20) ⇒ 1336t = 32 800 ⇒ t ≈ 24,6 °C, thấp hơn 29,8 °C (đồng có nhiệt dung nhỏ hơn nên truyền ít nhiệt hơn cho nước).\nMẹo: nhiệt độ cân bằng là trung bình có trọng số theo nhiệt dung mc; vật nào có mc lớn hơn thì nhiệt độ của vật đó thay đổi ít hơn."
  },
  {
    "id": "P12X_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt lượng hữu ích từ bức xạ mặt trời và thang Kelvin",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bình đun nước dùng năng lượng mặt trời có tấm thu nhiệt diện tích 2,0 m², cường độ bức xạ mặt trời tại nơi đặt là 700 W/m², hiệu suất chuyển năng lượng bức xạ thành nhiệt cho nước là 60%. Bình chứa 80 kg nước ở 25 °C, nhiệt dung riêng của nước là 4200 J/(kg·K). Sau 3,0 giờ chiếu nắng liên tục, nhiệt độ của nước theo thang Kelvin (lấy 0 °C = 273 K) là bao nhiêu K? (Làm tròn đến hàng đơn vị.)",
    "answer": "325",
    "hint": "Tính công suất nhiệt hữu ích (cường độ · diện tích · hiệu suất), suy ra nhiệt lượng sau 3 giờ rồi dùng Q = mcΔt; cuối cùng đổi °C sang K.",
    "explanation": "Bước 1: Công suất nhiệt nước nhận được: P = H·I·S = 0,6·700·2,0 = 840 W. Nhiệt lượng sau τ = 3,0 giờ = 10 800 s: Q = P·τ.\nBước 2: Q = 840·10 800 = 9 072 000 J. Độ tăng nhiệt độ: Δt = Q/(mc) = 9 072 000/(80·4200) = 9 072 000/336 000 = 27 K (tức 27 °C).\nBước 3: Nhiệt độ cuối t = 25 + 27 = 52 °C; đổi sang Kelvin: T = 52 + 273 = 325 K.\nKiểm tra: 80 kg nước cần 336 000 J cho mỗi độ; 9,07 MJ làm tăng 27 độ là hợp lí; 52 °C là nhiệt độ nước nóng điển hình của bình nước nóng mặt trời.\nLỗi thường gặp: quên đổi giờ sang giây, quên nhân hiệu suất 60%, hoặc quên cộng 273 để đổi sang Kelvin (dừng ở 52).\nĐáp số: 325"
  },
  {
    "id": "P12X_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyển hóa cơ năng thành nhiệt làm nóng vật",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một mũi khoan có công suất cơ học 600 W khoan vào khối thép khối lượng 0,50 kg trong 30 s. Giả sử 40% công của mũi khoan biến thành nhiệt làm nóng khối thép, phần còn lại thất thoát ra môi trường. Nhiệt dung riêng của thép là 460 J/(kg·K). Độ tăng nhiệt độ của khối thép là bao nhiêu K? (Làm tròn đến hàng phần mười.)",
    "answer": "31,3",
    "hint": "Tìm nhiệt lượng hữu ích từ công suất, thời gian và tỉ lệ 40%, rồi áp dụng Q = mcΔt để suy ra Δt.",
    "explanation": "Bước 1: Công của mũi khoan: A = P·τ = 600·30 = 18 000 J; phần chuyển thành nhiệt làm nóng thép: Q = 40%·A.\nBước 2: Q = 0,4·18 000 = 7200 J. Dùng Q = mcΔt ⇒ Δt = Q/(mc) = 7200/(0,50·460) = 7200/230.\nBước 3: Δt ≈ 31,30 K; làm tròn đến hàng phần mười: 31,3 K.\nKiểm tra: nhiệt dung của khối thép mc = 230 J/K nên 7200 J làm nóng khoảng 31 K; độ tăng nhiệt độ tính theo K bằng tính theo °C.\nLỗi thường gặp: dùng cả 18 000 J (bỏ qua hiệu suất 40%) sẽ ra 78,3 K; hoặc nhầm đơn vị thời gian/công suất.\nĐáp số: 31,3"
  },
  {
    "id": "P12X_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ thị đun nóng nước đá: nóng chảy và hóa hơi",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một khối nước đá khối lượng 0,2 kg ở −10 °C được đun bằng một bếp điện có công suất 1000 W; coi toàn bộ nhiệt do bếp tỏa ra truyền hết cho khối chất (áp suất 1 atm, nhiệt dung của bình không đáng kể). Cho c_đá = 2100 J/(kg·K), c_nước = 4200 J/(kg·K), nhiệt nóng chảy riêng của nước đá λ = 3,34×10⁵ J/kg, nhiệt hóa hơi riêng của nước L = 2,26×10⁶ J/kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong giai đoạn nước đá đang nóng chảy, nhiệt độ của hỗn hợp nước và nước đá giữ không đổi ở 0 °C.",
      "Thời gian để khối đá nóng chảy hoàn toàn ở 0 °C (không tính giai đoạn sưởi ấm đá) là 66,8 s.",
      "Thời gian đun nước từ 0 °C lên 100 °C ngắn hơn thời gian nóng chảy hoàn toàn khối đá.",
      "Nhiệt lượng cần để hóa hơi hoàn toàn 0,2 kg nước ở 100 °C là 4,52×10⁴ J."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính nhiệt lượng ở từng giai đoạn bằng Q = mcΔt, Q = λm, Q = Lm rồi chia cho công suất để so sánh thời gian.",
    "explanation": "Bước 1: Công thức: nóng chảy Q = λm (nhiệt độ không đổi); hóa hơi Q = Lm (nhiệt độ không đổi); thay đổi nhiệt độ Q = mcΔt; thời gian τ = Q/P với P = 1000 W.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì trong quá trình chuyển thể (nóng chảy) của chất rắn kết tinh, nhiệt lượng nhận vào dùng để phá vỡ cấu trúc tinh thể nên nhiệt độ giữ nguyên ở 0 °C.\nÝ b) ĐÚNG vì Q = λm = 3,34×10⁵·0,2 = 66 800 J ⇒ τ = 66 800/1000 = 66,8 s.\nÝ c) SAI vì đun nước từ 0 °C đến 100 °C: Q = 0,2·4200·100 = 84 000 J ⇒ τ = 84 s, dài hơn 66,8 s của giai đoạn nóng chảy.\nÝ d) SAI vì Q = Lm = 2,26×10⁶·0,2 = 4,52×10⁵ J (gấp 10 lần giá trị nêu), tương ứng thời gian 452 s.\nMẹo: với đồ thị nhiệt độ - thời gian ở công suất không đổi, độ dài mỗi đoạn tỉ lệ với nhiệt lượng cần cung cấp: đoạn hóa hơi dài nhất, sau đó đến đun nước, nóng chảy, và đoạn sưởi ấm đá (4,2 s) ngắn nhất."
  },
  {
    "id": "P12X_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cân bằng nhiệt khi ngưng tụ hơi nước vào nước lạnh",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Dẫn 0,05 kg hơi nước ở 100 °C vào một bình cách nhiệt chứa 0,5 kg nước ở 20 °C (nhiệt dung của bình không đáng kể, bỏ qua hao phí). Cho L = 2,26×10⁶ J/kg và c_nước = 4200 J/(kg·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt lượng tỏa ra khi 0,05 kg hơi nước ngưng tụ hoàn toàn ở 100 °C là 1,13×10⁴ J.",
      "Nhiệt lượng cần để đưa 0,5 kg nước từ 20 °C lên 100 °C là 1,68×10⁵ J.",
      "Nhiệt độ cân bằng của hệ xấp xỉ 76,2 °C.",
      "Nếu lượng hơi nước dẫn vào tăng lên 0,1 kg (các điều kiện khác giữ nguyên) thì nhiệt độ cuối cùng của hệ vẫn là 100 °C."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "hint": "Kiểm tra trước xem nhiệt ngưng tụ của hơi có đủ để đưa nước lạnh lên 100 °C hay không, rồi mới lập phương trình cân bằng nhiệt.",
    "explanation": "Bước 1: Cân bằng nhiệt: nhiệt tỏa ra của hơi (ngưng tụ rồi nguội xuống) bằng nhiệt thu vào của nước lạnh. Công thức: Q = Lm (ngưng tụ) và Q = mcΔt.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì Q = Lm = 2,26×10⁶·0,05 = 1,13×10⁵ J (không phải 1,13×10⁴ J).\nÝ b) ĐÚNG vì Q = 0,5·4200·80 = 168 000 J = 1,68×10⁵ J.\nÝ c) ĐÚNG vì hơi ngưng tụ hoàn toàn (1,13×10⁵ J < 1,68×10⁵ J nên hệ chưa tới 100 °C): 1,13×10⁵ + 0,05·4200·(100 − t) = 0,5·4200·(t − 20) ⇒ 113 000 + 21 000 − 210t = 2100t − 42 000 ⇒ 2310t = 176 000 ⇒ t ≈ 76,2 °C.\nÝ d) ĐÚNG vì với 0,1 kg hơi, nhiệt tỏa ra khi ngưng tụ hết là 2,26×10⁵ J, lớn hơn 1,68×10⁵ J cần để đưa nước lên 100 °C; do đó nước lên tới 100 °C và hơi không ngưng tụ hết, hệ ở 100 °C (nước và hơi cùng tồn tại).\nMẹo: trước khi lập phương trình cân bằng, hãy so sánh các nhiệt lượng mốc (ngưng tụ hết, đưa nước lên 100 °C) để biết nhiệt độ cuối có thể là 100 °C hay không."
  },
  {
    "id": "P12X_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Ấm điện đun nước sôi và hóa hơi",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một ấm điện có công suất 1000 W, hiệu suất 90%, chứa 1,5 kg nước ở 20 °C. Ấm được đun liên tục cho tới khi nước sôi ở 100 °C và tiếp tục đun cho đến khi có 0,1 kg nước hóa hơi (bỏ qua nhiệt dung của ấm; nước hóa hơi ở 100 °C). Cho c_nước = 4200 J/(kg·K) và L = 2,26×10⁶ J/kg. Tổng thời gian đun là bao nhiêu phút? (Làm tròn đến hàng phần mười.)",
    "answer": "13,5",
    "hint": "Cộng nhiệt lượng đưa nước lên 100 °C với nhiệt lượng hóa hơi 0,1 kg, chia cho công suất hữu ích rồi đổi sang phút.",
    "explanation": "Bước 1: Nhiệt lượng cần: Q₁ = mcΔt để đưa nước lên 100 °C; Q₂ = Lm' để hóa hơi 0,1 kg. Công suất hữu ích: H·P = 0,9·1000 = 900 W.\nBước 2: Q₁ = 1,5·4200·80 = 504 000 J; Q₂ = 2,26×10⁶·0,1 = 226 000 J; Q = Q₁ + Q₂ = 730 000 J. Thời gian: τ = Q/(H·P) = 730 000/900 ≈ 811,1 s.\nBước 3: Đổi sang phút: 811,1/60 ≈ 13,52 phút; làm tròn đến hàng phần mười là 13,5 phút.\nKiểm tra: giai đoạn đun nước mất 504 000/900 = 560 s ≈ 9,3 phút và giai đoạn hóa hơi 226 000/900 ≈ 251 s ≈ 4,2 phút; tổng cộng 13,5 phút.\nLỗi thường gặp: quên hiệu suất 90% (ra 12,2 phút), quên đổi giây sang phút (ra 811,1), hoặc dùng nhiệt hóa hơi cho cả 1,5 kg nước.\nĐáp số: 13,5"
  },
  {
    "id": "P12X_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nước đá chưa tan hết khi cân bằng nhiệt",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Thả 0,3 kg nước đá ở −10 °C vào 0,5 kg nước ở 40 °C chứa trong nhiệt lượng kế có nhiệt dung không đáng kể; bỏ qua hao phí. Cho c_đá = 2100 J/(kg·K), c_nước = 4200 J/(kg·K), λ = 3,34×10⁵ J/kg. Khi hệ đạt cân bằng nhiệt, khối lượng nước đá còn lại chưa tan là bao nhiêu gam? (Làm tròn đến hàng phần mười.)",
    "answer": "67,4",
    "hint": "So sánh nhiệt lượng nước tỏa ra khi nguội xuống 0 °C với nhiệt cần để sưởi ấm đá lên 0 °C và làm tan hết đá để biết đá có tan hết hay không.",
    "explanation": "Bước 1: Kiểm tra trạng thái cuối bằng các nhiệt lượng mốc: nước nguội từ 40 °C xuống 0 °C tỏa tối đa Q_tỏa = 0,5·4200·40 = 84 000 J; nước đá cần Q₁ = 0,3·2100·10 = 6300 J để lên 0 °C và Q₂ = λm = 3,34×10⁵·0,3 = 100 200 J để tan hết.\nBước 2: Vì Q₁ + Q₂ = 106 500 J > 84 000 J nên đá không tan hết, nhiệt độ cân bằng là 0 °C. Nhiệt lượng còn lại để làm tan đá: 84 000 − 6300 = 77 700 J ⇒ khối lượng đá tan m_t = 77 700/3,34×10⁵ ≈ 0,2326 kg = 232,6 g.\nBước 3: Khối lượng đá còn lại = 300 − 232,6 ≈ 67,4 g.\nKiểm tra: lượng đá tan (232,6 g) nhỏ hơn 300 g, phù hợp với việc hệ ở 0 °C và còn đá.\nLỗi thường gặp: quên giai đoạn đưa đá từ −10 °C lên 0 °C (sẽ ra 48,5 g); hoặc giả sử nhiệt độ cân bằng khác 0 °C rồi giải ra nghiệm vô lí.\nĐáp số: 67,4"
  },
  {
    "id": "P12X_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Chu trình khí lí tưởng trên đồ thị p-V và định luật I",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một lượng khí lí tưởng thực hiện chu trình kín A → B → C → A trên đồ thị (V, p): A (V = 2 lít; p = 1×10⁵ Pa) → B (V = 2 lít; p = 3×10⁵ Pa) là quá trình đẳng tích; B → C (p = 3×10⁵ Pa; V tăng từ 2 lít lên 4 lít) là quá trình đẳng áp; C → A là đoạn thẳng nối C (V = 4 lít; p = 3×10⁵ Pa) với A. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong quá trình A → B khí không thực hiện công nên toàn bộ nhiệt lượng khí nhận được làm tăng nội năng.",
      "Công khí thực hiện trong quá trình B → C là 1200 J.",
      "Nhiệt độ tuyệt đối của khí ở trạng thái C gấp 6 lần nhiệt độ ở trạng thái A.",
      "Sau một chu trình, tổng nhiệt lượng khí nhận được bằng 0 vì độ biến thiên nội năng bằng 0."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng A' = pΔV cho quá trình đẳng áp, pV/T không đổi để so sánh nhiệt độ, và nhớ nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ.",
    "explanation": "Bước 1: Kiến thức nền: ΔU = Q + A (A là công khí nhận); công khí sinh ra A' = pΔV (đẳng áp) hoặc bằng diện tích dưới đường biểu diễn trên đồ thị; từ pV/T = hằng số suy ra tỉ số nhiệt độ; sau một chu trình ΔU = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì A → B đẳng tích (ΔV = 0) nên A = 0 và ΔU = Q > 0 (áp suất và nhiệt độ đều tăng).\nÝ b) SAI vì A' = pΔV = 3×10⁵·(4 − 2)×10⁻³ = 600 J (không phải 1200 J; 1200 J là kết quả khi lấy nhầm ΔV = 4 lít).\nÝ c) ĐÚNG vì T_C/T_A = (p_C·V_C)/(p_A·V_A) = (3·4)/(1·2) = 6.\nÝ d) SAI vì ΔU = 0 nên Q = −A = A' chứ không bằng 0. Chu trình đi theo chiều A → B → C → A (thuận chiều kim đồng hồ trên đồ thị) nên khí sinh công ròng bằng diện tích tam giác ABC = (1/2)·(2×10⁻³ m³)·(2×10⁵ Pa) = 200 J, do đó khí nhận nhiệt ròng 200 J trong một chu trình.\nMẹo: nội năng là hàm trạng thái nên sau chu trình ΔU = 0, nhưng nhiệt và công thì không triệt tiêu: Q ròng = công ròng khí sinh ra = diện tích chu trình."
  },
  {
    "id": "P12X_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Định luật I cho khí đơn nguyên tử qua hai giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một lượng 0,2 mol khí lí tưởng đơn nguyên tử (nội năng ΔU = (3/2)nRΔT, R = 8,31 J/(mol·K)) thực hiện hai giai đoạn liên tiếp. Giai đoạn 1: làm nóng đẳng tích từ 300 K lên 400 K. Giai đoạn 2: cho giãn đẳng nhiệt ở 400 K, trong giai đoạn này khí nhận nhiệt lượng 150 J. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở giai đoạn 1 khí không thực hiện công, nhiệt lượng khí nhận được bằng độ tăng nội năng.",
      "Nhiệt lượng khí nhận được ở giai đoạn 1 xấp xỉ 166 J.",
      "Ở giai đoạn 2 nội năng của khí tăng thêm 150 J.",
      "Trong cả hai giai đoạn, tổng nhiệt lượng khí nhận được xấp xỉ 399 J và khí sinh công 150 J."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Xác định nhiệt độ có đổi hay không và thể tích có đổi hay không ở mỗi giai đoạn để biết ΔU hay A bằng 0.",
    "explanation": "Bước 1: Công thức: ΔU = Q + A; với khí lí tưởng đơn nguyên tử ΔU = (3/2)nRΔT; quá trình đẳng tích có A = 0; quá trình đẳng nhiệt có ΔU = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì đẳng tích nên ΔV = 0 ⇒ A = 0 ⇒ Q = ΔU.\nÝ b) SAI vì Q = ΔU = (3/2)·0,2·8,31·100 ≈ 249,3 J; giá trị 166 J ≈ nRΔT chỉ là kết quả nhầm lẫn do thiếu hệ số 3/2.\nÝ c) SAI vì đẳng nhiệt thì nhiệt độ không đổi nên ΔU = 0; nhiệt lượng 150 J nhận vào được khí chuyển hết thành công sinh ra A' = 150 J.\nÝ d) ĐÚNG vì tổng Q = 249,3 + 150 = 399,3 J ≈ 399 J, công sinh ra A' = 150 J (chỉ ở giai đoạn 2), tổng độ biến thiên nội năng là 249,3 J; kiểm tra: 249,3 = 399,3 − 150.\nMẹo: với khí lí tưởng, nội năng chỉ phụ thuộc nhiệt độ: đẳng nhiệt ⇒ ΔU = 0; đẳng tích ⇒ A = 0. Hãy áp dụng hai kết luận này trước khi tính toán."
  },
  {
    "id": "P12X_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nén đẳng áp và tỏa nhiệt: quy ước dấu trong ΔU = Q + A",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một lượng khí trong xilanh bị nén chậm ở áp suất không đổi 1,5×10⁵ Pa, thể tích giảm từ 6,0 lít xuống 2,0 lít; đồng thời khí tỏa nhiệt lượng 300 J ra môi trường. Độ biến thiên nội năng của khí là bao nhiêu jun (J)?",
    "answer": "300",
    "hint": "Khí bị nén thì nhận công dương, khí tỏa nhiệt thì Q mang dấu âm; áp dụng ΔU = Q + A với A = pΔV.",
    "explanation": "Bước 1: Định luật I: ΔU = Q + A, trong đó A là công khí NHẬN được (A > 0 khi khí bị nén) và Q < 0 khi khí tỏa nhiệt.\nBước 2: Công khí nhận khi nén đẳng áp: A = p·|ΔV| = 1,5×10⁵·(6 − 2)×10⁻³ = 600 J. Nhiệt lượng khí nhận: Q = −300 J (tỏa nhiệt).\nBước 3: ΔU = Q + A = −300 + 600 = 300 J (dương: nội năng tăng, nhiệt độ khí tăng).\nKiểm tra: công nhận vào 600 J lớn hơn nhiệt tỏa 300 J nên nội năng phải tăng; đơn vị là jun.\nLỗi thường gặp: đổi lít sang m³ sai (1 lít = 10⁻³ m³); lấy Q = +300 J (quên tỏa nhiệt là âm) sẽ ra 900 J; lấy A âm khi khí bị nén sẽ ra −900 J.\nĐáp số: 300"
  },
  {
    "id": "P12X_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Nén đoạn nhiệt khí đơn nguyên tử làm tăng nhiệt độ",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một khối khí He (khí đơn nguyên tử, coi là khí lí tưởng) gồm 0,30 mol được nén nhanh trong xilanh cách nhiệt (Q = 0) nên nhận công 560 J. Cho nội năng ΔU = (3/2)nRΔT với R = 8,31 J/(mol·K). Nhiệt độ của khí tăng thêm bao nhiêu K? (Làm tròn đến hàng đơn vị.)",
    "answer": "150",
    "hint": "Không trao đổi nhiệt thì toàn bộ công nhận được làm tăng nội năng; dùng ΔU = (3/2)nRΔT để suy ra ΔT.",
    "explanation": "Bước 1: Xilanh cách nhiệt: Q = 0 nên ΔU = A = 560 J (khí nhận công, A > 0).\nBước 2: Với khí đơn nguyên tử ΔU = (3/2)nRΔT ⇒ ΔT = 2ΔU/(3nR) = 2·560/(3·0,30·8,31) = 1120/7,479.\nBước 3: ΔT ≈ 149,75 K; làm tròn đến hàng đơn vị là 150 K.\nKiểm tra: (3/2)·0,30·8,31 ≈ 3,74 J/K nên cần khoảng 560/3,74 ≈ 150 K; khí nóng lên khi bị nén nhanh là đúng bản chất vật lí.\nLỗi thường gặp: dùng nhầm ΔU = nRΔT (thiếu hệ số 3/2) sẽ ra 225 K; hoặc cho rằng nhiệt độ không đổi vì khí không trao đổi nhiệt.\nĐáp số: 150"
  },
  {
    "id": "P12X_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Kiểm tra tính khả thi của động cơ nhiệt bằng hiệu suất Carnot",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hai động cơ nhiệt X và Y cùng làm việc giữa nguồn nóng 600 K và nguồn lạnh 300 K. Trong mỗi chu trình: động cơ X nhận 1000 J từ nguồn nóng và tỏa 600 J cho nguồn lạnh; động cơ Y nhận 800 J từ nguồn nóng và sinh công 500 J. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hiệu suất cực đại có thể đạt được của một động cơ nhiệt làm việc giữa hai nguồn này là 50%.",
      "Động cơ X sinh công 600 J trong mỗi chu trình.",
      "Động cơ Y có thể tồn tại vì công sinh ra (500 J) nhỏ hơn nhiệt nhận vào (800 J).",
      "Để hiệu suất cực đại của động cơ tăng lên 60% (giữ nguyên nguồn lạnh 300 K) thì nguồn nóng phải có nhiệt độ 750 K."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính hiệu suất của mỗi động cơ rồi so sánh với hiệu suất cực đại 1 − T₂/T₁ (nhiệt độ tuyệt đối).",
    "explanation": "Bước 1: Công thức: hiệu suất H = A/Q₁ = 1 − Q₂/Q₁ (với A = Q₁ − Q₂); hiệu suất cực đại (Carnot) H_max = 1 − T₂/T₁; mọi động cơ thực có H ≤ H_max.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì H_max = 1 − 300/600 = 0,5 = 50%.\nÝ b) SAI vì công của X là A = Q₁ − Q₂ = 1000 − 600 = 400 J (600 J là nhiệt tỏa cho nguồn lạnh); hiệu suất X là 40% < 50% nên X khả thi.\nÝ c) SAI vì hiệu suất của Y là 500/800 = 62,5% > 50% = H_max, vi phạm định luật II nhiệt động lực học nên Y không thể tồn tại; điều kiện A < Q₁ chỉ là điều kiện cần (định luật I), chưa đủ.\nÝ d) ĐÚNG vì 1 − 300/T₁ = 0,6 ⇒ T₁ = 300/0,4 = 750 K.\nMẹo: để kiểm tra một động cơ có khả thi hay không, luôn so hiệu suất đề cho với hiệu suất Carnot 1 − T₂/T₁ tính bằng nhiệt độ Kelvin."
  },
  {
    "id": "P12X_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chu trình Carnot: nhiệt lượng, công và công suất",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một động cơ Carnot chạy theo chu trình ABCD: AB là giãn đẳng nhiệt ở nhiệt độ nguồn nóng T₁ = 500 K; BC là giãn đoạn nhiệt; CD là nén đẳng nhiệt ở nhiệt độ nguồn lạnh T₂ = 300 K; DA là nén đoạn nhiệt. Trong mỗi chu trình, khí nhận từ nguồn nóng nhiệt lượng Q₁ = 1500 J. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong giai đoạn AB, khí nhận nhiệt Q₁ và nội năng không đổi nên công khí sinh ra bằng 1500 J.",
      "Nhiệt lượng khí tỏa cho nguồn lạnh trong mỗi chu trình là 900 J.",
      "Công mà động cơ sinh ra trong mỗi chu trình là 900 J.",
      "Nếu động cơ thực hiện 25 chu trình mỗi giây thì công suất có ích của nó là 15 kW."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng tỉ số Q₂/Q₁ = T₂/T₁ cho chu trình Carnot rồi suy ra công A = Q₁ − Q₂ và công suất theo số chu trình mỗi giây.",
    "explanation": "Bước 1: Với chu trình Carnot: Q₂/Q₁ = T₂/T₁; công A = Q₁ − Q₂; hiệu suất H = 1 − T₂/T₁; công suất P = A·(số chu trình mỗi giây). Quá trình đẳng nhiệt của khí lí tưởng có ΔU = 0 nên Q = A'.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì AB đẳng nhiệt của khí lí tưởng nên ΔU = 0, suy ra Q₁ = A' = 1500 J.\nÝ b) ĐÚNG vì Q₂ = Q₁·T₂/T₁ = 1500·300/500 = 900 J.\nÝ c) SAI vì A = Q₁ − Q₂ = 1500 − 900 = 600 J (900 J là nhiệt tỏa ra); hiệu suất H = 600/1500 = 40% = 1 − 300/500.\nÝ d) ĐÚNG vì P = 600 J·25 chu trình/s = 15 000 W = 15 kW.\nMẹo: trong chu trình Carnot các tỉ số nhiệt lượng bằng tỉ số nhiệt độ Kelvin; hai quá trình đoạn nhiệt không trao đổi nhiệt nên chỉ hai quá trình đẳng nhiệt mới có Q khác 0."
  },
  {
    "id": "P12X_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Công suất nhiệt thải của động cơ Carnot",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một động cơ Carnot làm việc giữa nguồn nóng 800 K và nguồn lạnh 300 K, có công suất có ích 25 kW. Nhiệt lượng động cơ tỏa cho nguồn lạnh mỗi giây là bao nhiêu kJ? (Làm tròn đến hàng đơn vị.)",
    "answer": "15",
    "hint": "Tính hiệu suất Carnot, suy ra nhiệt nhận từ nguồn nóng mỗi giây, rồi lấy hiệu với công có ích.",
    "explanation": "Bước 1: Hiệu suất của động cơ Carnot: H = 1 − T₂/T₁ = 1 − 300/800 = 0,625.\nBước 2: Công suất nhiệt nhận từ nguồn nóng: P₁ = P_ích/H = 25/0,625 = 40 kW (mỗi giây nhận 40 kJ). Công suất nhiệt tỏa ra: P₂ = P₁ − P_ích = 40 − 25 = 15 kW.\nBước 3: Vậy mỗi giây động cơ tỏa 15 kJ cho nguồn lạnh.\nKiểm tra: P₂/P₁ = 15/40 = 0,375 = T₂/T₁ = 300/800, đúng với chu trình Carnot.\nLỗi thường gặp: dùng nhiệt độ °C thay cho K; lấy 25 kW làm công suất nhận vào; hoặc nhầm công suất tỏa với công suất nhận (ra 40).\nĐáp số: 15"
  },
  {
    "id": "P12X_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệu suất động cơ thực so với Carnot và công suất điện",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một động cơ nhiệt có hiệu suất bằng 40% hiệu suất của động cơ Carnot làm việc giữa nguồn nóng 727 °C và nguồn lạnh 27 °C. Động cơ nối với một máy phát điện có hiệu suất 90%. Mỗi giờ động cơ đốt hết 8,0 kg nhiên liệu có năng suất tỏa nhiệt 4,4×10⁷ J/kg. Công suất điện của hệ là bao nhiêu kW? (Làm tròn đến hàng phần mười.)",
    "answer": "24,6",
    "hint": "Đổi nhiệt độ sang Kelvin, tính hiệu suất thực bằng 0,4 lần hiệu suất Carnot, rồi nhân lần lượt với công suất nhiệt do nhiên liệu và hiệu suất máy phát.",
    "explanation": "Bước 1: Đổi sang Kelvin: T₁ = 727 + 273 = 1000 K; T₂ = 27 + 273 = 300 K. Hiệu suất Carnot: H_C = 1 − 300/1000 = 0,7; hiệu suất động cơ thực: H = 0,4·0,7 = 0,28.\nBước 2: Nhiệt do nhiên liệu cháy tỏa ra mỗi giây: P₁ = 8,0·4,4×10⁷/3600 = 3,52×10⁸/3600 ≈ 97 778 W. Công suất cơ học: P_cơ = 0,28·97 778 ≈ 27 378 W. Công suất điện: P_điện = 0,9·27 378 ≈ 24 640 W.\nBước 3: P_điện ≈ 24,64 kW; làm tròn đến hàng phần mười là 24,6 kW.\nKiểm tra: hiệu suất toàn phần 0,28·0,9 = 0,252 (25,2%), nhân với 97,8 kW cho 24,6 kW.\nLỗi thường gặp: dùng °C thay vì K (sai hiệu suất), quên chia cho 3600 s, quên hiệu suất máy phát 90% (ra 27,4 kW), hoặc lấy hiệu suất động cơ bằng hiệu suất Carnot (ra 61,6 kW).\nĐáp số: 24,6"
  },
  {
    "id": "P12X_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tủ lạnh, phát biểu Clausius và biến thiên entropy của các nguồn",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một tủ lạnh hoạt động theo chu trình: mỗi chu trình nó lấy nhiệt lượng Q₂ = 600 J từ ngăn lạnh (coi là nguồn nhiệt có nhiệt độ không đổi 270 K) và tỏa nhiệt lượng Q₁ = 750 J ra căn phòng (coi là nguồn nhiệt có nhiệt độ không đổi 300 K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Công mà động cơ điện của tủ lạnh thực hiện lên khí trong mỗi chu trình là 150 J.",
      "Việc tủ lạnh truyền nhiệt từ ngăn lạnh ra căn phòng nóng hơn không vi phạm phát biểu Clausius vì quá trình này cần có công từ bên ngoài.",
      "Entropy của ngăn lạnh tăng thêm khoảng 2,22 J/K trong mỗi chu trình.",
      "Tổng biến thiên entropy của ngăn lạnh và căn phòng trong mỗi chu trình xấp xỉ +0,28 J/K, phù hợp với định luật II."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính công từ Q₁ = Q₂ + A và biến thiên entropy mỗi nguồn bằng ±Q/T (T tính bằng K), rồi cộng lại.",
    "explanation": "Bước 1: Kiến thức nền: chu trình tủ lạnh có Q₁ = Q₂ + A (bảo toàn năng lượng); phát biểu Clausius: nhiệt không tự truyền từ vật lạnh sang vật nóng nếu không có tác động bên ngoài; biến thiên entropy của một nguồn nhiệt là ΔS = Q/T (Q > 0 khi nguồn nhận nhiệt); với hệ cô lập (gồm cả các nguồn) tổng ΔS ≥ 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì A = Q₁ − Q₂ = 750 − 600 = 150 J.\nÝ b) ĐÚNG vì Clausius chỉ cấm truyền nhiệt từ lạnh sang nóng một cách TỰ PHÁT; tủ lạnh dùng thêm công điện nên được phép.\nÝ c) SAI vì ngăn lạnh MẤT nhiệt 600 J ở 270 K nên entropy của nó GIẢM: ΔS₂ = −600/270 ≈ −2,22 J/K.\nÝ d) ĐÚNG vì phòng nhận 750 J ở 300 K: ΔS₁ = +750/300 = +2,50 J/K; tổng ΔS = 2,50 − 2,22 ≈ +0,28 J/K > 0, nghĩa là tổng entropy của hai nguồn tăng, phù hợp định luật II (tủ lạnh tự nó trở về trạng thái đầu sau mỗi chu trình).\nMẹo: khi tính entropy, vật nhận nhiệt thì ΔS > 0, vật tỏa nhiệt thì ΔS < 0; nếu tổng ΔS < 0 thì quá trình không thể xảy ra."
  },
  {
    "id": "P12X_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Định luật II: hiệu suất Carnot và dấu của tổng biến thiên entropy",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một động cơ nhiệt, trong mỗi chu trình, nhận nhiệt lượng 2000 J từ nguồn nóng ở 500 K và tỏa nhiệt lượng 1000 J cho nguồn lạnh ở 300 K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hiệu suất của động cơ này là 50%.",
      "Hiệu suất cực đại của một động cơ nhiệt làm việc giữa hai nguồn trên là 60%.",
      "Tổng biến thiên entropy của hai nguồn nhiệt trong mỗi chu trình xấp xỉ +0,67 J/K nên động cơ hoạt động được.",
      "Để động cơ này có thể hoạt động, nhiệt lượng tỏa cho nguồn lạnh trong mỗi chu trình phải không nhỏ hơn 1200 J."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "So sánh hiệu suất của động cơ với hiệu suất Carnot, hoặc tính tổng biến thiên entropy Q₂/T₂ − Q₁/T₁ của hai nguồn.",
    "explanation": "Bước 1: Kiến thức nền: hiệu suất H = 1 − Q₂/Q₁; hiệu suất cực đại H_max = 1 − T₂/T₁; theo định luật II, tổng biến thiên entropy của các nguồn trong một chu trình ΔS = Q₂/T₂ − Q₁/T₁ phải không âm (động cơ trở lại trạng thái đầu nên entropy của động cơ không đổi).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì H = 1 − 1000/2000 = 0,5 = 50%.\nÝ b) SAI vì H_max = 1 − 300/500 = 0,4 = 40% (60% chính là tỉ số T₂/T₁).\nÝ c) SAI vì ΔS = 1000/300 − 2000/500 = 3,33 − 4,00 ≈ −0,67 J/K < 0 (âm, không phải dương) nên động cơ vi phạm định luật II và không thể hoạt động; động cơ này có H = 50% > H_max = 40%.\nÝ d) ĐÚNG vì điều kiện ΔS ≥ 0 cho Q₂/300 ≥ 2000/500 = 4 ⇒ Q₂ ≥ 1200 J (ứng với hiệu suất tối đa 40%, công tối đa 800 J).\nMẹo: có hai cách kiểm tra tính khả thi của động cơ: so hiệu suất với Carnot, hoặc xét dấu tổng biến thiên entropy của các nguồn; hai cách cho cùng kết luận."
  },
  {
    "id": "P12X_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Biến thiên entropy khi nóng chảy thuận nghịch",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Làm nóng chảy hoàn toàn 0,50 kg chì đang ở nhiệt độ nóng chảy 327 °C (quá trình thuận nghịch); nhiệt nóng chảy riêng của chì là 2,5×10⁴ J/kg. Độ biến thiên entropy của khối chì là bao nhiêu J/K? (Làm tròn đến hàng phần mười.)",
    "answer": "20,8",
    "hint": "Tính nhiệt lượng nóng chảy Q = λm, đổi nhiệt độ sang Kelvin rồi dùng ΔS = Q/T.",
    "explanation": "Bước 1: Trong quá trình nóng chảy thuận nghịch ở nhiệt độ không đổi T: ΔS = Q/T, với Q = λm và T tính bằng Kelvin.\nBước 2: Q = λm = 2,5×10⁴·0,50 = 12 500 J; T = 327 + 273 = 600 K. Do đó ΔS = 12 500/600.\nBước 3: ΔS ≈ 20,83 J/K; làm tròn đến hàng phần mười: 20,8 J/K (dương vì chì nhận nhiệt, trật tự của hệ giảm).\nKiểm tra: 12 500/600 ≈ 20,8; đơn vị J/K phù hợp; entropy tăng khi chuyển từ thể rắn sang thể lỏng.\nLỗi thường gặp: dùng 327 K thay vì 600 K (ra khoảng 38,2 J/K), hoặc quên nhân khối lượng 0,50 kg (ra 41,7 J/K).\nĐáp số: 20,8"
  },
  {
    "id": "P12X_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ tăng entropy của hai nguồn khi động cơ thực chạy",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một động cơ nhiệt thực, mỗi chu trình nhận nhiệt lượng 1500 J từ nguồn nóng ở 600 K và tỏa nhiệt lượng 1000 J cho nguồn lạnh ở 300 K. Động cơ thực hiện 20 chu trình mỗi giây. Tổng entropy của hai nguồn nhiệt tăng thêm bao nhiêu J/K mỗi giây? (Làm tròn đến hàng phần mười.)",
    "answer": "16,7",
    "hint": "Nguồn nóng mất nhiệt nên entropy giảm Q₁/T₁, nguồn lạnh nhận nhiệt nên entropy tăng Q₂/T₂; tính cho một chu trình rồi nhân số chu trình mỗi giây.",
    "explanation": "Bước 1: Mỗi chu trình, động cơ trở về trạng thái đầu nên chỉ cần xét hai nguồn: nguồn nóng mất nhiệt Q₁ nên ΔS₁ = −Q₁/T₁; nguồn lạnh nhận nhiệt Q₂ nên ΔS₂ = +Q₂/T₂.\nBước 2: ΔS₁ = −1500/600 = −2,5 J/K; ΔS₂ = +1000/300 ≈ +3,333 J/K; tổng mỗi chu trình ΔS ≈ 0,833 J/K. Với 20 chu trình mỗi giây: ΔS mỗi giây = 20·0,8333 ≈ 16,67 J/K.\nBước 3: Làm tròn đến hàng phần mười: 16,7 J/K mỗi giây.\nKiểm tra: ΔS > 0 cho thấy động cơ thực (bất thuận nghịch) làm tăng entropy; hiệu suất thực 1/3 nhỏ hơn hiệu suất Carnot 50%, phù hợp với ΔS > 0.\nLỗi thường gặp: quên nhân 20 chu trình (ra 0,8); tính dấu sai cho nguồn nóng (ra 116,7); hoặc dùng nhiệt độ °C thay cho K.\nĐáp số: 16,7"
  },
  {
    "id": "P12X_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mật độ phân tử, áp suất và động năng của khí trong bình kín",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một bình kín có thể tích 5,0 lít chứa 0,10 mol khí helium (coi là khí lí tưởng) ở nhiệt độ 300 K. Cho N_A = 6,02×10²³ mol⁻¹ và k = 1,38×10⁻²³ J/K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mật độ phân tử khí trong bình xấp xỉ 1,2×10²⁵ m⁻³.",
      "Động năng tịnh tiến trung bình của một phân tử khí là 6,21×10⁻²¹ J.",
      "Áp suất khí trong bình xấp xỉ 5,0×10⁴ Pa.",
      "Nếu thể tích bình giảm còn 2,5 lít (nhiệt độ không đổi) thì tốc độ căn quân phương của các phân tử khí tăng gấp đôi."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "hint": "Dùng N = nN_A, p = n_v·kT và công thức động năng trung bình (3/2)kT; xét xem đại lượng nào phụ thuộc vào thể tích.",
    "explanation": "Bước 1: Kiến thức nền: số phân tử N = n·N_A; mật độ phân tử n_v = N/V; động năng tịnh tiến trung bình W_đ = (3/2)kT; áp suất p = n_v·kT; tốc độ căn quân phương chỉ phụ thuộc nhiệt độ và khối lượng phân tử: v_rms = √(3kT/m).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì N = 0,10·6,02×10²³ = 6,02×10²² phân tử; V = 5,0 lít = 5,0×10⁻³ m³ nên n_v = 6,02×10²²/5,0×10⁻³ ≈ 1,2×10²⁵ m⁻³.\nÝ b) ĐÚNG vì W_đ = (3/2)·1,38×10⁻²³·300 = 6,21×10⁻²¹ J.\nÝ c) ĐÚNG vì p = n_v·kT = 1,204×10²⁵·1,38×10⁻²³·300 ≈ 4,98×10⁴ Pa ≈ 5,0×10⁴ Pa (kiểm tra bằng pV = nRT: p = 0,10·8,31·300/5,0×10⁻³ ≈ 4,99×10⁴ Pa).\nÝ d) SAI vì v_rms = √(3kT/m) chỉ phụ thuộc T và m; nén đẳng nhiệt chỉ làm mật độ phân tử và áp suất tăng gấp đôi, còn v_rms (và động năng trung bình) không đổi.\nMẹo: nhiệt độ quyết định động năng và tốc độ của phân tử, còn thể tích (mật độ phân tử) chỉ ảnh hưởng đến số va chạm lên thành bình, tức là áp suất."
  },
  {
    "id": "P12X_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Phân tích bảng số liệu p - T của khí trong bình kín",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một nhóm học sinh đo áp suất của một lượng khí trong bình kín có thể tích không đổi ở các nhiệt độ khác nhau và thu được bảng số liệu: T = 250 K, p = 83 kPa; T = 300 K, p = 100 kPa; T = 350 K, p = 117 kPa; T = 400 K, p = 133 kPa. Cho k = 1,38×10⁻²³ J/K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tỉ số p/T gần như không đổi (khoảng 0,33 kPa/K), phù hợp với áp suất tỉ lệ thuận với nhiệt độ tuyệt đối.",
      "Tại T = 300 K, mật độ phân tử khí xấp xỉ 2,4×10²⁵ m⁻³.",
      "Khi nhiệt độ tăng từ 300 K lên 400 K, tốc độ căn quân phương của phân tử tăng khoảng 33%.",
      "Nếu bình có thể tích 10 lít thì số phân tử khí trong bình xấp xỉ 2,4×10²² phân tử."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Kiểm tra tỉ số p/T, dùng n_v = p/(kT) để tính mật độ phân tử, và nhớ tốc độ căn quân phương tỉ lệ với căn bậc hai của nhiệt độ.",
    "explanation": "Bước 1: Kiến thức nền: với thể tích và số phân tử không đổi, p = n_v·kT nên p/T = n_v·k = hằng số; động năng trung bình (3/2)kT tỉ lệ với T còn v_rms tỉ lệ với √T; số phân tử N = n_v·V.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 83/250 = 0,332; 100/300 ≈ 0,333; 117/350 ≈ 0,334; 133/400 ≈ 0,333 (kPa/K) — các giá trị gần bằng nhau.\nÝ b) ĐÚNG vì n_v = p/(kT) = 100×10³/(1,38×10⁻²³·300) ≈ 2,4×10²⁵ m⁻³.\nÝ c) SAI vì v_rms tỉ lệ với √T: v₂/v₁ = √(400/300) ≈ 1,155, tức chỉ tăng khoảng 15,5%; mức tăng 33% là của động năng trung bình (tỉ lệ với T).\nÝ d) SAI vì V = 10 lít = 10⁻² m³ nên N = n_v·V ≈ 2,4×10²⁵·10⁻² = 2,4×10²³ phân tử (không phải 2,4×10²²).\nMẹo: phân biệt rõ đại lượng nào tỉ lệ với T (động năng trung bình, áp suất khi thể tích không đổi) và đại lượng nào tỉ lệ với √T (tốc độ căn quân phương)."
  },
  {
    "id": "P12X_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Áp suất theo công thức p = (1/3)mn⟨v²⟩",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong 1,0 m³ khí oxygen có 2,5×10²⁵ phân tử; mỗi phân tử có khối lượng 5,32×10⁻²⁶ kg và bình phương tốc độ trung bình của phân tử là ⟨v²⟩ = 2,1×10⁵ m²/s². Áp suất khí tính theo thuyết động học phân tử p = (1/3)·m·n·⟨v²⟩ là bao nhiêu kPa? (Làm tròn đến hàng phần mười.)",
    "answer": "93,1",
    "hint": "Tính khối lượng riêng ρ = m·n trước, sau đó nhân với ⟨v²⟩ và chia cho 3; đổi Pa sang kPa ở bước cuối.",
    "explanation": "Bước 1: Công thức: p = (1/3)·m·n·⟨v²⟩ — trong đó m là khối lượng một phân tử, n là mật độ phân tử (số phân tử trên một đơn vị thể tích).\nBước 2: Mật độ phân tử n = 2,5×10²⁵ m⁻³; khối lượng riêng ρ = m·n = 5,32×10⁻²⁶·2,5×10²⁵ = 1,33 kg/m³. Do đó p = (1/3)·1,33·2,1×10⁵ = 2,793×10⁵/3 = 9,31×10⁴ Pa.\nBước 3: Đổi sang kPa: p = 93,1 kPa.\nKiểm tra: khối lượng riêng 1,33 kg/m³ phù hợp với oxygen ở khoảng 1 atm; áp suất 93,1 kPa gần 1 atm nên hợp lí.\nLỗi thường gặp: quên hệ số 1/3 (ra 279,3 kPa), nhầm đơn vị Pa với kPa, hoặc lấy khối lượng mol 32 g/mol thay cho khối lượng một phân tử.\nĐáp số: 93,1"
  },
  {
    "id": "P12X_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ - áp suất - động năng trung bình của phân tử khí",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một lượng khí trong bình kín thể tích không đổi, ban đầu ở 27 °C. Khi nung nóng, áp suất khí tăng thêm 60% so với ban đầu (số phân tử và thể tích không đổi). Động năng tịnh tiến trung bình của một phân tử khí khi đó là bao nhiêu ×10⁻²¹ J? (Cho k = 1,38×10⁻²³ J/K; làm tròn đến hàng phần trăm.)",
    "answer": "9,94",
    "hint": "Từ p/T không đổi suy ra nhiệt độ cuối, rồi dùng W_đ = (3/2)kT với T tính bằng Kelvin.",
    "explanation": "Bước 1: Thể tích và số phân tử không đổi nên p/T = hằng số (p = n_v·kT). Áp suất tăng thêm 60% nghĩa là p₂ = 1,6·p₁.\nBước 2: T₂ = 1,6·T₁ = 1,6·300 = 480 K. Động năng tịnh tiến trung bình: W_đ = (3/2)kT₂ = 1,5·1,38×10⁻²³·480 = 9,936×10⁻²¹ J.\nBước 3: Làm tròn đến hàng phần trăm: 9,94 (×10⁻²¹ J).\nKiểm tra: ở 300 K động năng là 6,21×10⁻²¹ J; nhân với 1,6 được 9,94×10⁻²¹ J (động năng tỉ lệ thuận với T).\nLỗi thường gặp: dùng nhiệt độ °C thay cho K; hiểu tăng thêm 60% thành T tăng thêm 60 K (T₂ = 360 K); hoặc quên hệ số 3/2 (ra 6,62).\nĐáp số: 9,94"
  },
  {
    "id": "P12X_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ thị phân bố tốc độ Maxwell - Boltzmann của N₂ ở hai nhiệt độ",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Đồ thị phân bố tốc độ Maxwell - Boltzmann của khí nitrogen N₂ (khối lượng mol M = 28 g/mol) được vẽ ở hai nhiệt độ: đường (1) ứng với 300 K và đường (2) ứng với 1200 K; diện tích dưới mỗi đường cong đều bằng 1. Cho R = 8,31 J/(mol·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đường (2) có đỉnh thấp hơn và nằm lệch sang phải so với đường (1), vì diện tích dưới hai đường bằng nhau.",
      "Tốc độ có xác suất lớn nhất của N₂ ở 1200 K gấp 4 lần so với ở 300 K.",
      "Tốc độ có xác suất lớn nhất v_p = √(2RT/M) của N₂ ở 300 K xấp xỉ 422 m/s.",
      "Ở 300 K, tốc độ căn quân phương của N₂ xấp xỉ 517 m/s và lớn hơn tốc độ có xác suất lớn nhất."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Dùng các công thức tốc độ đặc trưng tỉ lệ với √T, và nhớ diện tích dưới đường phân bố không đổi khi nhiệt độ thay đổi.",
    "explanation": "Bước 1: Kiến thức nền: các tốc độ đặc trưng v_p = √(2RT/M), v_tb = √(8RT/(πM)), v_rms = √(3RT/M) đều tỉ lệ với √T và tỉ lệ nghịch với √M; diện tích dưới đường phân bố luôn bằng 1 (tổng xác suất) nên khi T tăng, đỉnh vừa dịch sang phải vừa thấp xuống.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi T tăng, v_p tăng nên đỉnh dịch sang phải; đồng thời đường cong rộng ra, để diện tích vẫn bằng 1 thì đỉnh phải thấp hơn.\nÝ b) SAI vì v_p tỉ lệ với √T: v_p(1200)/v_p(300) = √(1200/300) = √4 = 2 (gấp 2 lần, không phải 4 lần).\nÝ c) ĐÚNG vì v_p = √(2·8,31·300/0,028) = √178 071 ≈ 422 m/s.\nÝ d) ĐÚNG vì v_rms = √(3·8,31·300/0,028) = √267 107 ≈ 517 m/s; tỉ số v_rms/v_p = √(3/2) ≈ 1,22 nên v_rms > v_p.\nMẹo: nhớ thứ tự v_p < v_tb < v_rms với tỉ lệ xấp xỉ 1 : 1,13 : 1,22 và quy tắc tốc độ tỉ lệ với căn bậc hai của nhiệt độ tuyệt đối."
  },
  {
    "id": "P12X_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển Mặt Trăng và tốc độ thoát của các phân tử khí",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Tốc độ thoát khỏi bề mặt Mặt Trăng là 2,4 km/s và nhiệt độ bề mặt ban ngày khoảng 400 K. Xét các khí hydrogen H₂ (M = 2 g/mol), helium He (M = 4 g/mol) và oxygen O₂ (M = 32 g/mol) ở 400 K; cho R = 8,31 J/(mol·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tốc độ căn quân phương của H₂ ở 400 K xấp xỉ 2,23 km/s.",
      "Tốc độ căn quân phương của H₂ lớn hơn của He đúng 2 lần.",
      "Vì tốc độ căn quân phương của H₂ (2,23 km/s) nhỏ hơn tốc độ thoát 2,4 km/s nên không có phân tử H₂ nào có thể thoát khỏi Mặt Trăng.",
      "Ở 400 K, tốc độ căn quân phương của O₂ nhỏ hơn của H₂ bốn lần."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Dùng v_rms = √(3RT/M) và so sánh theo tỉ số khối lượng mol; chú ý phân bố tốc độ còn có các phân tử nhanh hơn v_rms.",
    "explanation": "Bước 1: Kiến thức nền: v_rms = √(3RT/M); ở cùng nhiệt độ, v_rms tỉ lệ nghịch với √M; theo phân bố Maxwell - Boltzmann vẫn luôn có một tỉ lệ nhỏ phân tử có tốc độ lớn hơn nhiều so với v_rms.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì v_rms(H₂) = √(3·8,31·400/0,002) = √(4,986×10⁶) ≈ 2233 m/s ≈ 2,23 km/s.\nÝ b) SAI vì v_rms(H₂)/v_rms(He) = √(M_He/M_H₂) = √(4/2) = √2 ≈ 1,41 lần (không phải 2 lần): v_rms(He) = √(3·8,31·400/0,004) ≈ 1579 m/s và 2233/1579 ≈ 1,41.\nÝ c) SAI vì phân bố Maxwell - Boltzmann có phần đuôi ở tốc độ lớn: dù v_rms nhỏ hơn tốc độ thoát, vẫn có một phần phân tử H₂ có tốc độ vượt 2,4 km/s và có thể thoát (nếu hướng ra ngoài); vì thế Mặt Trăng mất dần hydrogen.\nÝ d) ĐÚNG vì v_rms(O₂)/v_rms(H₂) = √(2/32) = 1/4 (v_rms(O₂) ≈ 558 m/s).\nMẹo: khi so sánh các khí ở cùng nhiệt độ, chỉ cần dùng tỉ số căn bậc hai của khối lượng mol; đừng đồng nhất v_rms với tốc độ lớn nhất của phân tử."
  },
  {
    "id": "P12X_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ căn quân phương của phân tử CO₂",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính tốc độ căn quân phương của phân tử khí carbon dioxide CO₂ (khối lượng mol M = 44 g/mol) ở 27 °C. Cho R = 8,31 J/(mol·K). Kết quả tính bằng m/s, làm tròn đến hàng đơn vị.",
    "answer": "412",
    "hint": "Đổi khối lượng mol sang kg/mol và nhiệt độ sang Kelvin trước khi thay vào công thức v_rms = √(3RT/M).",
    "explanation": "Bước 1: Công thức: v_rms = √(3RT/M), trong đó T tính bằng Kelvin và M tính bằng kg/mol.\nBước 2: T = 27 + 273 = 300 K; M = 44 g/mol = 0,044 kg/mol. Thay số: v_rms = √(3·8,31·300/0,044) = √(7479/0,044) = √169 977.\nBước 3: v_rms ≈ 412,3 m/s; làm tròn đến hàng đơn vị: 412 m/s.\nKiểm tra: CO₂ nặng hơn N₂ (28 g/mol, v_rms ≈ 517 m/s) nên v_rms phải nhỏ hơn; tỉ số √(28/44) ≈ 0,798 và 517·0,798 ≈ 412.\nLỗi thường gặp: để M = 44 (g/mol) thay vì 0,044 kg/mol (ra 13,0 m/s), quên đổi 27 °C ra Kelvin, hoặc quên lấy căn bậc hai.\nĐáp số: 412"
  },
  {
    "id": "P12X_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiệt độ giới hạn để khí quyển giữ lại khí helium",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một hành tinh có tốc độ thoát 11,2 km/s. Người ta thường coi một chất khí được giữ lại lâu dài trong khí quyển nếu tốc độ căn quân phương của phân tử khí nhỏ hơn khoảng 1/6 tốc độ thoát. Với khí helium (M = 4 g/mol), nhiệt độ cao nhất của khí quyển để helium còn được giữ lâu dài theo tiêu chí này là bao nhiêu K? (Cho R = 8,31 J/(mol·K); làm tròn đến hàng đơn vị.)",
    "answer": "559",
    "hint": "Đặt v_rms bằng một phần sáu tốc độ thoát (đổi sang m/s) rồi giải ngược công thức v_rms = √(3RT/M) để tìm T.",
    "explanation": "Bước 1: Điều kiện giới hạn: v_rms = v_thoát/6 = 11 200/6 ≈ 1866,7 m/s. Từ v_rms = √(3RT/M) suy ra T = M·v_rms²/(3R).\nBước 2: Thay số: M = 4 g/mol = 0,004 kg/mol; v_rms² = (1866,7)² ≈ 3,484×10⁶ m²/s²; T = 0,004·3,484×10⁶/(3·8,31) = 13 937,8/24,93 ≈ 559,1 K.\nBước 3: Làm tròn đến hàng đơn vị: T ≈ 559 K.\nKiểm tra: ngược lại, ở 559 K ta có v_rms = √(3·8,31·559/0,004) ≈ 1867 m/s = 11 200/6, đúng điều kiện đã đặt.\nLỗi thường gặp: quên đổi km/s sang m/s, để M tính bằng g/mol, dùng công thức v_p thay cho v_rms, hoặc quên bình phương tốc độ.\nĐáp số: 559"
  },
  {
    "id": "P12X_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đo nhiệt dung riêng kim loại bằng nhiệt lượng kế và phân tích sai số",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một nhóm học sinh xác định nhiệt dung riêng của một kim loại bằng phương pháp hỗn hợp. Khối kim loại khối lượng 0,250 kg được đun trong nước sôi (100 °C) đủ lâu rồi thả nhanh vào nhiệt lượng kế chứa 0,300 kg nước ở 20 °C. Nhiệt dung của nhiệt lượng kế (vỏ và que khuấy) là 60 J/K. Sau khi khuấy đều, nhiệt độ cân bằng đo được là 25 °C. Cho nhiệt dung riêng của nước là 4200 J/(kg·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt lượng mà nước và nhiệt lượng kế thu vào là 6600 J.",
      "Nhiệt dung riêng của kim loại tính được xấp xỉ 352 J/(kg·K).",
      "Nếu bỏ qua nhiệt dung của nhiệt lượng kế thì giá trị nhiệt dung riêng tính được sẽ lớn hơn 352 J/(kg·K).",
      "Nếu nhiệt độ ban đầu thực của khối kim loại chỉ là 98 °C (nhưng vẫn tính theo 100 °C) thì giá trị c tính được nhỏ hơn giá trị thực."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Viết phương trình cân bằng nhiệt có kể nhiệt dung của nhiệt lượng kế, rồi xét ảnh hưởng của từng sai lệch lên tử số và mẫu số của c.",
    "explanation": "Bước 1: Cân bằng nhiệt: nhiệt lượng kim loại tỏa ra bằng nhiệt lượng nước và nhiệt lượng kế thu vào: m·c·(t₂ − t) = (m₁c₁ + C)(t − t₁).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Q_thu = (0,300·4200 + 60)·(25 − 20) = (1260 + 60)·5 = 6600 J.\nÝ b) ĐÚNG vì Q_tỏa = 0,250·c·(100 − 25) = 18,75c = 6600 ⇒ c = 352 J/(kg·K).\nÝ c) SAI vì nếu bỏ qua C thì Q_thu = 1260·5 = 6300 J ⇒ c = 6300/18,75 = 336 J/(kg·K), NHỎ hơn 352 (bỏ sót nhiệt dung của nhiệt lượng kế làm giá trị đo bị thiếu).\nÝ d) ĐÚNG vì nếu thực tế t₂ = 98 °C thì c_thực = 6600/(0,250·73) ≈ 361,6 J/(kg·K), lớn hơn giá trị 352 tính theo 100 °C; vậy giá trị tính được nhỏ hơn giá trị thực (do mẫu số bị tính lớn hơn thực tế).\nMẹo: khi phân tích sai số hệ thống, hãy viết c như một phân số rồi xét xem đại lượng sai làm tử số hay mẫu số tăng hoặc giảm."
  },
  {
    "id": "P12X_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đo nhiệt nóng chảy riêng của nước đá bằng nhiệt lượng kế",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Để đo nhiệt nóng chảy riêng của nước đá, một học sinh đổ 0,250 kg nước ở 40,0 °C vào nhiệt lượng kế có nhiệt dung 100 J/K (ban đầu cũng ở 40,0 °C), rồi thả vào 0,060 kg nước đá ở 0 °C (đã lau khô). Khi nước đá tan hết và hệ cân bằng thì nhiệt độ đo được là 20,0 °C. Cho c_nước = 4200 J/(kg·K); giá trị chuẩn của nhiệt nóng chảy riêng nước đá là 3,34×10⁵ J/kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt lượng do nước ban đầu và nhiệt lượng kế tỏa ra khi nguội từ 40,0 °C xuống 20,0 °C là 23 000 J.",
      "Toàn bộ 23 000 J này được dùng để làm tan nước đá ở 0 °C.",
      "Giá trị nhiệt nóng chảy riêng đo được lớn hơn giá trị chuẩn.",
      "Nếu khối lượng 0,060 kg đã cân bao gồm cả lớp nước bám ngoài viên đá (do không lau khô) thì giá trị λ tính được sẽ nhỏ hơn giá trị thực."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ rằng sau khi tan, nước từ đá còn nóng lên từ 0 °C đến nhiệt độ cân bằng; chỉ phần nhiệt còn lại mới dùng để làm tan đá.",
    "explanation": "Bước 1: Phương trình cân bằng nhiệt: nhiệt tỏa ra của nước nóng và nhiệt lượng kế bằng nhiệt làm tan đá cộng với nhiệt làm nước từ đá nóng lên từ 0 °C đến 20 °C: Q_tỏa = λm_đ + m_đ·c·(20 − 0).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Q_tỏa = (0,250·4200 + 100)·(40 − 20) = (1050 + 100)·20 = 23 000 J.\nÝ b) SAI vì một phần nhiệt lượng dùng để làm nóng lượng nước do đá tan từ 0 °C lên 20 °C: Q = 0,060·4200·20 = 5040 J; nhiệt dùng để làm tan đá chỉ là 23 000 − 5040 = 17 960 J.\nÝ c) SAI vì λ = 17 960/0,060 ≈ 2,99×10⁵ J/kg, NHỎ hơn giá trị chuẩn 3,34×10⁵ J/kg (sai lệch khoảng 10%).\nÝ d) ĐÚNG vì nếu có lớp nước bám thì khối lượng đá thực m_đ < 0,060 kg; nhiệt dùng làm tan đá vẫn là 17 960 J nên λ_thực = 17 960/m_đ lớn hơn 17 960/0,060 ≈ 2,99×10⁵ J/kg; giá trị tính theo 0,060 kg vì vậy nhỏ hơn giá trị thực.\nMẹo: sau khi đá tan, nước từ đá còn phải được nung nóng đến nhiệt độ cân bằng; quên bước này là lỗi phổ biến nhất khi đo λ."
  },
  {
    "id": "P12X_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đo nhiệt dung riêng chất lỏng bằng điện trở nhúng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong một thí nghiệm đo nhiệt dung riêng của một chất lỏng, học sinh dùng điện trở nhúng trong 0,50 kg chất lỏng đặt trong nhiệt lượng kế có nhiệt dung 125 J/K. Nguồn điện có hiệu điện thế 12 V, dòng điện 2,5 A chạy qua điện trở trong 5,0 phút; nhiệt độ của hệ tăng thêm 8,0 K. Bỏ qua mọi hao phí nhiệt ra ngoài. Nhiệt dung riêng của chất lỏng là bao nhiêu J/(kg·K)? (Làm tròn đến hàng đơn vị.)",
    "answer": "2000",
    "hint": "Điện năng U·I·τ bằng nhiệt lượng thu bởi chất lỏng cộng nhiệt lượng kế; trừ nhiệt dung của nhiệt lượng kế trước khi chia cho khối lượng.",
    "explanation": "Bước 1: Điện năng tỏa nhiệt: Q = U·I·τ; toàn bộ Q làm nóng cả chất lỏng và nhiệt lượng kế: Q = (m·c + C)·Δt.\nBước 2: Q = 12·2,5·300 = 9000 J. Suy ra m·c + C = Q/Δt = 9000/8,0 = 1125 J/K ⇒ m·c = 1125 − 125 = 1000 J/K ⇒ c = 1000/0,50 = 2000 J/(kg·K).\nBước 3: c = 2000 J/(kg·K) (gần với nhiệt dung riêng của dầu ăn).\nKiểm tra: (0,50·2000 + 125)·8,0 = 1125·8,0 = 9000 J, khớp với điện năng đã cung cấp.\nLỗi thường gặp: quên đổi phút sang giây (nhiệt lượng chỉ còn 150 J, dẫn tới kết quả vô lí); quên trừ nhiệt dung của nhiệt lượng kế (ra 2250 J/(kg·K)); hoặc chia cho khối lượng sai.\nĐáp số: 2000"
  },
  {
    "id": "P12X_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đo nhiệt nóng chảy riêng của nước đá bằng dây điện trở",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Để đo nhiệt nóng chảy riêng của nước đá, người ta dùng một dây điện trở 250 W đặt trong 0,200 kg nước đá đang ở 0 °C. Sau 5,0 phút thì lượng nước đá vừa tan hết (nhiệt độ vẫn là 0 °C). Biết chỉ 85% điện năng chuyển thành nhiệt truyền cho nước đá. Nhiệt nóng chảy riêng của nước đá đo được là bao nhiêu ×10⁵ J/kg? (Làm tròn đến hàng phần trăm.)",
    "answer": "3,19",
    "hint": "Nhiệt lượng thực sự làm tan đá bằng hiệu suất nhân công suất nhân thời gian (đổi ra giây); chia cho khối lượng đá.",
    "explanation": "Bước 1: Nhiệt lượng làm tan đá: Q = H·P·τ với H = 85%, P = 250 W, τ = 5,0 phút = 300 s; đồng thời Q = λm.\nBước 2: Q = 0,85·250·300 = 63 750 J. Suy ra λ = Q/m = 63 750/0,200 = 318 750 J/kg = 3,1875×10⁵ J/kg.\nBước 3: Làm tròn đến hàng phần trăm: λ ≈ 3,19×10⁵ J/kg.\nKiểm tra: giá trị chuẩn là 3,34×10⁵ J/kg; kết quả đo 3,19×10⁵ J/kg thấp hơn khoảng 4,5%, hợp lí vì còn hao phí nhiệt.\nLỗi thường gặp: quên đổi 5,0 phút ra 300 s (ra 5,3×10³); quên hệ số hiệu suất 85% (ra 3,75×10⁵); hoặc nhầm khối lượng 0,200 kg thành 200 kg.\nĐáp số: 3,19"
  },
  {
    "id": "P12X_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ Carnot cấp nhiệt làm nóng nước",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một động cơ nhiệt lí tưởng (chu trình Carnot) làm việc giữa nguồn nóng 500 K và nguồn lạnh 300 K, mỗi chu trình sinh công 4000 J. Toàn bộ nhiệt lượng tỏa ra cho nguồn lạnh trong mỗi chu trình được dùng để làm nóng 2,0 kg nước (c = 4200 J/(kg·K), ban đầu ở 20 °C, bỏ qua hao phí). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hiệu suất của động cơ này là 40%.",
      "Nhiệt lượng động cơ nhận từ nguồn nóng trong mỗi chu trình là 6000 J.",
      "Sau 10 chu trình, nhiệt độ của nước đạt 34,3 °C.",
      "Trong mỗi chu trình, tổng biến thiên entropy của hai nguồn nhiệt bằng 0."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Từ hiệu suất Carnot và công suy ra Q₁, Q₂; sau đó dùng Q = mcΔt cho nước và ΔS = Q/T cho mỗi nguồn.",
    "explanation": "Bước 1: Công thức: H = 1 − T₂/T₁ = A/Q₁; Q₂ = Q₁ − A; Q = mcΔt; biến thiên entropy của hai nguồn trong một chu trình thuận nghịch ΔS = Q₂/T₂ − Q₁/T₁ = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì H = 1 − 300/500 = 0,4 = 40%.\nÝ b) SAI vì Q₁ = A/H = 4000/0,4 = 10 000 J (6000 J chính là nhiệt lượng Q₂ tỏa cho nguồn lạnh = Q₁ − A).\nÝ c) SAI vì sau 10 chu trình nước nhận 10·6000 = 60 000 J ⇒ Δt = 60 000/(2,0·4200) ≈ 7,14 K ⇒ t ≈ 27,1 °C (không phải 34,3 °C).\nÝ d) ĐÚNG vì động cơ Carnot thuận nghịch: ΔS = 6000/300 − 10 000/500 = 20 − 20 = 0 J/K.\nMẹo: trong bài toán động cơ, luôn xác định rõ ba đại lượng Q₁ (nhận), Q₂ (tỏa), A (công) với A = Q₁ − Q₂ và H = A/Q₁."
  },
  {
    "id": "P12X_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đẳng áp: nội năng, công và nhiệt lượng của khí đơn nguyên tử",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Làm nóng 0,40 mol khí lí tưởng đơn nguyên tử ở áp suất không đổi từ 300 K lên 400 K. Cho ΔU = (3/2)nRΔT và R = 8,31 J/(mol·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Độ biến thiên nội năng của khí xấp xỉ 332 J.",
      "Công mà khí thực hiện trong quá trình này xấp xỉ 332 J.",
      "Nhiệt lượng khí nhận được xấp xỉ 831 J.",
      "Nếu thay bằng quá trình đẳng tích với cùng độ tăng nhiệt độ thì nhiệt lượng cần cung cấp chỉ còn khoảng 499 J."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "hint": "Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ; công khi đẳng áp là nRΔT; nhiệt nhận là tổng của ΔU và công khí sinh ra.",
    "explanation": "Bước 1: Công thức: ΔU = (3/2)nRΔT; quá trình đẳng áp: A' = pΔV = nRΔT; theo định luật I Q = ΔU + A'; quá trình đẳng tích: A = 0 nên Q = ΔU.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì ΔU = (3/2)·0,40·8,31·100 ≈ 498,6 J; 332 J là giá trị của công nRΔT chứ không phải của ΔU.\nÝ b) ĐÚNG vì A' = pΔV = nRΔT = 0,40·8,31·100 ≈ 332,4 J.\nÝ c) ĐÚNG vì Q = ΔU + A' = 498,6 + 332,4 = 831 J (= (5/2)nRΔT).\nÝ d) ĐÚNG vì với cùng ΔT thì ΔU như cũ (nội năng chỉ phụ thuộc nhiệt độ), còn A = 0 nên Q = ΔU ≈ 499 J < 831 J: muốn khí giãn nở (sinh công) cần cung cấp thêm 332 J nhiệt.\nMẹo: khí đơn nguyên tử: đẳng áp Q = (5/2)nRΔT, đẳng tích Q = (3/2)nRΔT; nội năng chỉ phụ thuộc nhiệt độ nên ΔU giống nhau với cùng ΔT."
  },
  {
    "id": "P12X_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Hơi nước ngưng tụ khi gặp nước đá: xác định trạng thái cuối",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Dẫn 0,10 kg hơi nước ở 100 °C vào nhiệt lượng kế (nhiệt dung không đáng kể) chứa 0,20 kg nước đá ở 0 °C. Bỏ qua hao phí. Cho c_nước = 4200 J/(kg·K), λ = 3,34×10⁵ J/kg, L = 2,26×10⁶ J/kg. Khi hệ cân bằng, khối lượng hơi nước còn lại chưa ngưng tụ là bao nhiêu gam? (Làm tròn đến hàng phần mười.)",
    "answer": "33,3",
    "hint": "So sánh nhiệt hơi nước tỏa ra khi ngưng tụ hết với nhiệt cần để làm tan đá và đưa nước lên 100 °C để biết trạng thái cuối.",
    "explanation": "Bước 1: Xác định trạng thái cuối: nhiệt cần để làm tan 0,20 kg đá rồi đưa nước lên 100 °C là Q_cần = λm + mcΔt = 3,34×10⁵·0,2 + 0,2·4200·100 = 66 800 + 84 000 = 150 800 J. Nhiệt tỏa khi 0,10 kg hơi ngưng tụ hết là L·0,1 = 226 000 J > 150 800 J.\nBước 2: Vì nhiệt hơi có thể tỏa ra lớn hơn nhiệt cần, nước đá tan hết và cả hệ lên tới 100 °C, hơi không ngưng tụ hết. Khối lượng hơi đã ngưng tụ: m_ng = 150 800/2,26×10⁶ ≈ 0,06673 kg = 66,7 g.\nBước 3: Khối lượng hơi còn lại = 100 − 66,73 ≈ 33,3 g (hệ gồm khoảng 0,267 kg nước và 33,3 g hơi ở 100 °C).\nKiểm tra: 66,73 g + 33,27 g = 100 g; nếu giả sử hơi ngưng tụ hết thì phương trình cân bằng cho nhiệt độ vượt 100 °C (khoảng 160 °C, vô lí) — xác nhận hệ ở đúng 100 °C.\nLỗi thường gặp: lập ngay phương trình cân bằng với t chưa biết rồi nhận nghiệm t > 100 °C; hoặc quên giai đoạn làm tan đá.\nĐáp số: 33,3"
  },
  {
    "id": "P12X_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ đốt trong: công suất và nhiệt thải theo số chu trình",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Một động cơ đốt trong bốn kì quay đều với tốc độ 3000 vòng/phút; cứ mỗi 2 vòng quay động cơ thực hiện một chu trình. Trong mỗi chu trình động cơ nhận nhiệt lượng 1200 J từ nhiên liệu cháy và có hiệu suất 25%. Nhiệt lượng động cơ thải ra môi trường trong mỗi phút là bao nhiêu kJ? (Làm tròn đến hàng đơn vị.)",
    "answer": "1350",
    "hint": "Tìm số chu trình mỗi phút từ số vòng quay, rồi tính công và nhiệt thải trong một chu trình bằng Q₂ = Q₁ − A.",
    "explanation": "Bước 1: Số chu trình mỗi phút: 3000 vòng/phút chia cho 2 vòng mỗi chu trình = 1500 chu trình/phút. Mỗi chu trình: Q₁ = 1200 J, H = 25% nên công A = H·Q₁ = 0,25·1200 = 300 J.\nBước 2: Nhiệt thải mỗi chu trình: Q₂ = Q₁ − A = 1200 − 300 = 900 J. Mỗi phút: 1500·900 = 1 350 000 J.\nBước 3: Đổi sang kJ: 1 350 000 J = 1350 kJ mỗi phút.\nKiểm tra: công suất cơ học 1500·300/60 = 7500 W = 7,5 kW; nhiệt nhận 1500·1200/60 = 30 kW; nhiệt thải 30 − 7,5 = 22,5 kW, tức 22,5·60 = 1350 kJ mỗi phút.\nLỗi thường gặp: tính 3000 chu trình mỗi phút (quên mỗi chu trình ứng với 2 vòng, ra 2700 kJ); lấy nhiệt thải bằng công 300 J; hoặc quên đổi J sang kJ.\nĐáp số: 1350"
  },
  {
    "id": "P12X_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình Clapeyron - Mendeleev cho khí oxygen trong bình kín",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một bình kín dung tích 24,9 lít chứa 2,0 mol khí oxygen O₂ (M = 32 g/mol, coi là khí lí tưởng) ở 27 °C. Cho R = 8,31 J/(mol·K), N_A = 6,02×10²³ mol⁻¹. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp suất khí trong bình xấp xỉ 2,0×10⁵ Pa.",
      "Số phân tử khí O₂ trong bình xấp xỉ 1,2×10²⁴ phân tử.",
      "Khối lượng khí oxygen trong bình là 32 g.",
      "Nếu thả bớt 1,0 mol khí ra khỏi bình rồi nung nóng bình lên 127 °C thì áp suất khí còn lại xấp xỉ 1,33×10⁵ Pa."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng pV = nRT với V đổi ra m³ và T đổi ra K; số phân tử là N = nN_A, khối lượng là m = nM.",
    "explanation": "Bước 1: Phương trình Clapeyron - Mendeleev pV = nRT (T tính bằng K, V bằng m³, p bằng Pa); số phân tử N = n·N_A; khối lượng m = n·M.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì T = 300 K; V = 24,9×10⁻³ m³ nên p = nRT/V = 2,0·8,31·300/(24,9×10⁻³) ≈ 2,00×10⁵ Pa.\nÝ b) ĐÚNG vì N = n·N_A = 2,0·6,02×10²³ = 1,204×10²⁴ ≈ 1,2×10²⁴ phân tử.\nÝ c) SAI vì m = n·M = 2,0·32 = 64 g (32 g là khối lượng của 1,0 mol).\nÝ d) ĐÚNG vì khi còn n' = 1,0 mol, T' = 127 + 273 = 400 K: p' = n'RT'/V = 1,0·8,31·400/(24,9×10⁻³) ≈ 1,33×10⁵ Pa.\nMẹo: luôn đổi V sang m³ và t sang K trước khi dùng pV = nRT; với R = 8,31 J/(mol·K), áp suất tính ra Pa."
  },
  {
    "id": "P12X_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng và mật độ phân tử của không khí",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Không khí (khối lượng mol trung bình M = 29 g/mol) ở nhiệt độ 27 °C và áp suất 1,0×10⁵ Pa được coi là khí lí tưởng. Cho R = 8,31 J/(mol·K) và k = 1,38×10⁻²³ J/K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mỗi mét khối không khí chứa khoảng 4,01 mol khí.",
      "Khối lượng riêng của không khí ở điều kiện này xấp xỉ 1,16 kg/m³.",
      "Khi nhiệt độ tăng từ 27 °C lên 57 °C (áp suất không đổi), khối lượng riêng của không khí tăng lên khoảng 1,28 kg/m³.",
      "Mỗi cm³ không khí chứa khoảng 2,4×10¹⁹ phân tử."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Dùng n/V = p/(RT) để tìm số mol trong một mét khối, rồi suy ra ρ = pM/(RT); chú ý ρ tỉ lệ nghịch với T khi p không đổi.",
    "explanation": "Bước 1: Từ pV = nRT suy ra số mol trong một đơn vị thể tích n/V = p/(RT); khối lượng riêng ρ = pM/(RT) tỉ lệ nghịch với T khi p không đổi; mật độ phân tử n_v = p/(kT).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì n/V = p/(RT) = 1,0×10⁵/(8,31·300) ≈ 40,1 mol/m³ (không phải 4,01 mol/m³).\nÝ b) ĐÚNG vì ρ = (n/V)·M = 40,1·0,029 ≈ 1,16 kg/m³.\nÝ c) SAI vì khi T tăng ở áp suất không đổi thì ρ GIẢM tỉ lệ nghịch với T: ρ' = 1,16·300/330 ≈ 1,06 kg/m³ (không thể tăng lên 1,28 kg/m³).\nÝ d) ĐÚNG vì n_v = p/(kT) = 1,0×10⁵/(1,38×10⁻²³·300) ≈ 2,4×10²⁵ m⁻³ = 2,4×10¹⁹ cm⁻³ (1 m³ = 10⁶ cm³).\nMẹo: ở áp suất không đổi, khí nóng thì nở ra nên khối lượng riêng giảm — đây là nguyên lí nâng của khinh khí cầu."
  },
  {
    "id": "P12X_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất khí helium trong bình kín",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bình kín dung tích 15 lít chứa 12 g khí helium (M = 4 g/mol, coi là khí lí tưởng) ở 127 °C. Cho R = 8,31 J/(mol·K). Áp suất khí trong bình là bao nhiêu kPa? (Làm tròn đến hàng đơn vị.)",
    "answer": "665",
    "hint": "Tính số mol từ khối lượng và khối lượng mol, đổi V ra m³ và t ra K rồi dùng p = nRT/V; cuối cùng đổi Pa sang kPa.",
    "explanation": "Bước 1: Số mol khí: n = m/M = 12/4 = 3,0 mol. Đổi đơn vị: V = 15 lít = 15×10⁻³ m³; T = 127 + 273 = 400 K.\nBước 2: Từ pV = nRT suy ra p = nRT/V = 3,0·8,31·400/(15×10⁻³) = 9972/0,015 = 664 800 Pa.\nBước 3: Đổi sang kPa: p = 664,8 kPa; làm tròn đến hàng đơn vị: 665 kPa.\nKiểm tra: áp suất khoảng 6,6 atm là hợp lí vì ở 1 atm và 400 K ba mol khí chiếm khoảng 98 lít, gấp khoảng 6,6 lần thể tích 15 lít của bình.\nLỗi thường gặp: quên đổi 12 g thành 3,0 mol; dùng t = 127 K thay vì 400 K; không đổi lít sang m³ (ra 664,8 Pa).\nĐáp số: 665"
  },
  {
    "id": "P12X_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng không khí thoát ra khi phòng nóng lên",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một phòng có thể tích 60 m³; nhiệt độ trong phòng tăng từ 17 °C lên 27 °C trong khi áp suất không khí trong phòng luôn bằng áp suất khí quyển 1,0×10⁵ Pa (phòng thông với bên ngoài qua khe cửa). Coi không khí là khí lí tưởng có khối lượng mol 29 g/mol, R = 8,31 J/(mol·K). Khối lượng không khí đã thoát ra khỏi phòng là bao nhiêu kg? (Làm tròn đến hàng phần mười.)",
    "answer": "2,4",
    "hint": "Khối lượng không khí trong phòng m = pVM/(RT) tỉ lệ nghịch với nhiệt độ tuyệt đối khi p và V không đổi; lấy hiệu hai khối lượng.",
    "explanation": "Bước 1: Thể tích phòng V và áp suất p không đổi nên khối lượng không khí trong phòng m = pVM/(RT) tỉ lệ nghịch với T. Đổi nhiệt độ: T₁ = 17 + 273 = 290 K; T₂ = 27 + 273 = 300 K.\nBước 2: Khối lượng ban đầu: m₁ = 1,0×10⁵·60·0,029/(8,31·290) ≈ 72,2 kg; khối lượng lúc sau: m₂ = 1,0×10⁵·60·0,029/(8,31·300) ≈ 69,8 kg. Khối lượng thoát ra: Δm = (pVM/R)(1/T₁ − 1/T₂) = 20 938,6·(1/290 − 1/300) ≈ 20 938,6·1,1494×10⁻⁴ ≈ 2,41 kg.\nBước 3: Làm tròn đến hàng phần mười: 2,4 kg.\nKiểm tra: Δm/m₁ = (T₂ − T₁)/T₂ = 10/300 ≈ 3,3%; 3,3% của 72,2 kg ≈ 2,4 kg.\nLỗi thường gặp: dùng nhiệt độ °C thay cho K; lấy cả khối lượng 72,2 kg làm đáp số; hoặc đổi sai khối lượng mol (29 g/mol = 0,029 kg/mol).\nĐáp số: 2,4"
  },
  {
    "id": "P12X_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bình khí nén của thợ lặn và định luật Boyle - Mariotte",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một thợ lặn dùng bình khí nén có dung tích 12 lít chứa không khí ở áp suất 200 atm. Coi nhiệt độ không đổi. Ở độ sâu 20 m dưới nước biển (cứ xuống 10 m thì áp suất tăng thêm 1 atm; áp suất khí quyển ở mặt nước là 1 atm), thợ lặn hít 20 lít không khí (đo ở áp suất tại độ sâu đó) mỗi phút. Bình chỉ cấp được khí khi áp suất trong bình còn lớn hơn áp suất xung quanh thợ lặn. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở độ sâu 20 m, áp suất tổng cộng tác dụng lên thợ lặn là 3 atm.",
      "Lượng không khí thợ lặn hít vào mỗi phút, quy về áp suất 1 atm, chỉ là 20 lít.",
      "Thể tích khí chứa trong bình lúc đầu, quy về áp suất 1 atm, là 2400 lít.",
      "Thợ lặn có thể thở bằng bình này tối đa khoảng 39 phút ở độ sâu 20 m."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Quy mọi thể tích khí về áp suất 1 atm bằng pV = hằng số; nhớ trừ phần khí còn lại trong bình khi áp suất bình bằng áp suất ở độ sâu.",
    "explanation": "Bước 1: Định luật Boyle - Mariotte: pV = hằng số khi nhiệt độ không đổi; áp suất ở độ sâu h: p = p₀ + h/10 (atm) vì mỗi 10 m nước tương ứng 1 atm.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì p = 1 + 20/10 = 3 atm.\nÝ b) SAI vì 20 lít ở 3 atm tương đương V₀ = 3·20/1 = 60 lít ở 1 atm, tức mỗi phút tiêu thụ 60 lít (quy về 1 atm) chứ không phải 20 lít.\nÝ c) ĐÚNG vì V₀ = 200·12/1 = 2400 lít ở 1 atm.\nÝ d) ĐÚNG vì khi áp suất trong bình giảm đến 3 atm thì bình ngừng cấp khí; lượng khí còn lại 3·12 = 36 lít (quy về 1 atm) không dùng được. Lượng khí dùng được: 2400 − 36 = 2364 lít (quy về 1 atm); thời gian thở: 2364/60 ≈ 39,4 phút.\nMẹo: bài toán thợ lặn nên quy mọi lượng khí về cùng một áp suất chuẩn (1 atm) để so sánh; đừng quên phần khí còn dư trong bình khi áp suất bình bằng áp suất bên ngoài."
  },
  {
    "id": "P12X_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xilanh có pittông chịu tải: áp suất khí và chiều cao cột khí",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một xilanh thẳng đứng, miệng hướng lên, có pittông khối lượng 10 kg, diện tích tiết diện S = 20 cm², trượt không ma sát và kín khí. Phía dưới pittông nhốt một cột khí cao 30 cm. Áp suất khí quyển p₀ = 1,0×10⁵ Pa, g = 10 m/s²; coi nhiệt độ khí không đổi. Người ta đặt lên pittông một quả cân khối lượng 10 kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp suất khí trong xilanh lúc đầu là 1,5×10⁵ Pa.",
      "Sau khi đặt quả cân, áp suất khí tăng gấp đôi so với ban đầu (3,0×10⁵ Pa).",
      "Sau khi đặt quả cân, cột khí cao 22,5 cm.",
      "Nếu đặt thêm quả cân thứ hai (cũng 10 kg) thì cột khí còn 15 cm."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính áp suất khí mỗi trạng thái bằng p₀ + mg/S, rồi dùng p₁h₁ = p₂h₂ vì quá trình đẳng nhiệt và tiết diện không đổi.",
    "explanation": "Bước 1: Khi pittông cân bằng: p = p₀ + (khối lượng đè lên)·g/S; quá trình đẳng nhiệt nên p₁h₁ = p₂h₂ (thể tích tỉ lệ với chiều cao vì tiết diện không đổi). Đổi S = 20 cm² = 2×10⁻³ m².\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì p₁ = p₀ + m·g/S = 1,0×10⁵ + 10·10/(2×10⁻³) = 1,0×10⁵ + 0,5×10⁵ = 1,5×10⁵ Pa.\nÝ b) SAI vì sau khi thêm quả cân, p₂ = 1,0×10⁵ + 20·10/(2×10⁻³) = 2,0×10⁵ Pa; áp suất tăng gấp 4/3 lần (không phải gấp đôi) vì p₀ không đổi.\nÝ c) ĐÚNG vì p₁h₁ = p₂h₂ ⇒ h₂ = 1,5·30/2,0 = 22,5 cm.\nÝ d) SAI vì với hai quả cân p₃ = 1,0×10⁵ + 30·10/(2×10⁻³) = 2,5×10⁵ Pa ⇒ h₃ = 1,5·30/2,5 = 18 cm (không phải 15 cm).\nMẹo: áp suất khí bên dưới pittông bằng áp suất khí quyển cộng áp suất do trọng lượng các vật đè lên; vì p₀ luôn có mặt nên áp suất không tăng tỉ lệ với số quả cân."
  },
  {
    "id": "P12X_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bọt khí nổi từ đáy hồ lên mặt nước",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bọt khí hình cầu có đường kính 2,0 mm ở đáy hồ sâu 30 m nổi lên mặt hồ. Coi nhiệt độ nước đều nhau, áp suất khí quyển p₀ = 1,0×10⁵ Pa, khối lượng riêng của nước 1000 kg/m³, g = 10 m/s², khí trong bọt là khí lí tưởng. Đường kính của bọt khí khi lên đến mặt hồ là bao nhiêu mm? (Làm tròn đến hàng phần trăm.)",
    "answer": "3,17",
    "hint": "Tính áp suất ở đáy và ở mặt hồ, suy ra tỉ số thể tích bằng tỉ số áp suất; thể tích hình cầu tỉ lệ với lập phương đường kính.",
    "explanation": "Bước 1: Áp suất ở đáy hồ: p₁ = p₀ + ρgh = 1,0×10⁵ + 1000·10·30 = 4,0×10⁵ Pa; ở mặt hồ: p₂ = p₀ = 1,0×10⁵ Pa. Quá trình đẳng nhiệt: p₁V₁ = p₂V₂ ⇒ V₂/V₁ = p₁/p₂ = 4.\nBước 2: Thể tích hình cầu V = (π/6)d³ nên V₂/V₁ = (d₂/d₁)³ = 4 ⇒ d₂ = d₁·∛4 = 2,0·1,5874 ≈ 3,175 mm.\nBước 3: Làm tròn đến hàng phần trăm: d₂ ≈ 3,17 mm.\nKiểm tra: thể tích tăng 4 lần thì đường kính chỉ tăng ∛4 ≈ 1,59 lần (không phải 4 lần), nên 2,0 mm thành khoảng 3,17 mm là hợp lí.\nLỗi thường gặp: quên cộng áp suất khí quyển khi tính p₁ (ra tỉ số 3, đường kính 2,88 mm); cho rằng đường kính tăng 4 lần (ra 8 mm); hoặc quên lấy căn bậc ba.\nĐáp số: 3,17"
  },
  {
    "id": "P12X_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Pittông tự do giữa hai ngăn khí trong xilanh nằm ngang",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một xilanh nằm ngang kín hai đầu, dài 60 cm, được ngăn làm hai phần bằng một pittông mỏng, dẫn nhiệt tốt, có thể trượt không ma sát. Ban đầu pittông được giữ cố định cách đầu trái 20 cm: bên trái chứa khí A ở áp suất 3,0 atm, bên phải chứa khí B (cùng loại, cùng nhiệt độ) ở áp suất 1,0 atm. Thả pittông tự do, nhiệt độ của hệ luôn không đổi. Khi pittông cân bằng thì nó đã dịch chuyển một đoạn bao nhiêu cm so với vị trí ban đầu? (Làm tròn đến hàng đơn vị.)",
    "answer": "16",
    "hint": "Viết định luật Boyle - Mariotte cho từng khí theo chiều dài phần mỗi bên, rồi dùng điều kiện áp suất hai bên pittông bằng nhau khi cân bằng.",
    "explanation": "Bước 1: Gọi S là tiết diện xilanh. Ban đầu khí A dài 20 cm ở 3,0 atm; khí B dài 40 cm ở 1,0 atm. Nhiệt độ không đổi nên với mỗi khí p·ℓ = hằng số (tiết diện chung S).\nBước 2: Gọi x là chiều dài phần khí A lúc cân bằng, khi đó khí B dài 60 − x. Theo định luật Boyle - Mariotte: p_A = 3,0·20/x = 60/x; p_B = 1,0·40/(60 − x) = 40/(60 − x). Cân bằng pittông: p_A = p_B ⇒ 60(60 − x) = 40x ⇒ 3600 = 100x ⇒ x = 36 cm.\nBước 3: Pittông dịch chuyển 36 − 20 = 16 cm về phía khí B (áp suất cuối bằng 60/36 ≈ 1,67 atm).\nKiểm tra: p_B = 40/(60 − 36) = 40/24 ≈ 1,67 atm = p_A, khớp; khí A giãn (3,0 → 1,67 atm), khí B bị nén (1,0 → 1,67 atm).\nLỗi thường gặp: cho rằng pittông dừng ở giữa xilanh (30 cm) hoặc lấy trung bình cộng các áp suất; quên rằng lúc cân bằng áp suất hai bên phải bằng nhau.\nĐáp số: 16"
  },
  {
    "id": "P12X_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khảo sát quá trình đẳng tích qua bảng số liệu p - t",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh khảo sát một lượng khí xác định trong bình kín có thể tích không đổi 5,0 lít bằng áp kế và nhiệt kế, thu được bảng số liệu: t = 0 °C, p = 100,0 kPa; t = 20 °C, p = 107,3 kPa; t = 40 °C, p = 114,7 kPa; t = 60 °C, p = 122,0 kPa. Cho R = 8,31 J/(mol·K). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp suất khí tỉ lệ thuận với nhiệt độ Celsius t nên khi t tăng gấp đôi từ 20 °C lên 40 °C thì áp suất cũng tăng gấp đôi.",
      "Tỉ số p/T (T tính bằng K) gần như không đổi, xấp xỉ 0,366 kPa/K.",
      "Nếu kéo dài đồ thị p theo t (°C) về phía nhiệt độ thấp thì nó cắt trục hoành tại điểm gần −273 °C.",
      "Số mol khí trong bình khoảng 2,2 mol."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Đổi t sang T = t + 273 rồi tính tỉ số p/T cho từng lần đo; số mol tính từ pV = nRT với V đổi ra m³.",
    "explanation": "Bước 1: Quá trình đẳng tích của khí lí tưởng: p/T = hằng số với T = t + 273 (K); đồ thị p theo t là đường thẳng không qua gốc, cắt trục t tại −273 °C; số mol n = pV/(RT).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì p tỉ lệ thuận với T (Kelvin), không tỉ lệ với t (°C): từ 20 °C lên 40 °C thì T tăng từ 293 K lên 313 K (tăng khoảng 6,8%) nên p chỉ tăng từ 107,3 lên 114,7 kPa.\nÝ b) ĐÚNG vì 100,0/273 ≈ 0,3663; 107,3/293 ≈ 0,3662; 114,7/313 ≈ 0,3665; 122,0/333 ≈ 0,3664 kPa/K.\nÝ c) ĐÚNG vì p = 0 khi T = 0 K, tức t = −273 °C; các điểm đo nằm trên đường thẳng p = 0,366(t + 273).\nÝ d) SAI vì n = pV/(RT) = 100×10³·5,0×10⁻³/(8,31·273) ≈ 0,22 mol (không phải 2,2 mol).\nMẹo: khi bài cho nhiệt độ Celsius, hãy đổi sang Kelvin trước khi lập tỉ số; đồ thị p - t là đường thẳng nhưng p không tỉ lệ thuận với t."
  },
  {
    "id": "P12X_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bình kín chịu áp suất giới hạn và định luật Charles",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một bình kín có thể tích không đổi 10 lít chứa khí lí tưởng; ở 27 °C áp suất khí là 5,0 atm. Bình chịu được áp suất tối đa 8,0 atm. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khi nhiệt độ khí tăng, mật độ phân tử trong bình không đổi nhưng áp suất tăng vì các phân tử chuyển động nhanh hơn và va chạm vào thành bình mạnh hơn, nhiều hơn.",
      "Nhiệt độ cao nhất mà bình còn an toàn là 207 °C.",
      "Khi nhiệt độ tăng thêm 1 °C so với 27 °C, áp suất khí tăng thêm khoảng 5/27 atm.",
      "Nếu cho khí thoát ra ở nhiệt độ 27 °C cho đến khi áp suất còn 3,0 atm thì 40% lượng khí ban đầu đã thoát ra."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Quá trình đẳng tích có p/T không đổi với T tuyệt đối; khi nhiệt độ và thể tích cố định thì số mol khí tỉ lệ với áp suất.",
    "explanation": "Bước 1: Quá trình đẳng tích: p/T = hằng số (T tính bằng K). Ở cùng nhiệt độ và thể tích, số mol tỉ lệ với áp suất (n = pV/(RT)).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì mật độ phân tử n_v = N/V không đổi; khi T tăng, động năng và tốc độ phân tử tăng nên mỗi va chạm truyền xung lượng lớn hơn và số va chạm trong một giây nhiều hơn, làm áp suất tăng.\nÝ b) ĐÚNG vì T_max = T₁·p_max/p₁ = 300·8,0/5,0 = 480 K, tương ứng t = 480 − 273 = 207 °C.\nÝ c) SAI vì Δp = p₁·ΔT/T₁ = 5,0·1/300 ≈ 0,0167 atm = 1/60 atm (T₁ = 300 K chứ không phải 27 K); giá trị 5/27 atm ≈ 0,185 atm là kết quả của việc dùng nhiệt độ Celsius.\nÝ d) ĐÚNG vì ở cùng T và V, n tỉ lệ với p: n₂/n₁ = 3,0/5,0 = 0,6 nên đã thoát ra 40% lượng khí.\nMẹo: luôn đổi nhiệt độ sang Kelvin khi lập tỉ số; biến thiên 1 °C bằng 1 K nhưng tỉ lệ ΔT/T phải tính với T tuyệt đối."
  },
  {
    "id": "P12X_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thể tích bình từ hệ số góc của đồ thị p - T",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một lượng khí lí tưởng gồm 0,20 mol được nung nóng trong bình kín có thể tích không đổi. Đồ thị áp suất p theo nhiệt độ tuyệt đối T là đường thẳng đi qua gốc tọa độ với hệ số góc 500 Pa/K. Cho R = 8,31 J/(mol·K). Thể tích của bình là bao nhiêu lít? (Làm tròn đến hàng phần trăm.)",
    "answer": "3,32",
    "hint": "Hệ số góc của đường p theo T bằng nR/V; từ đó suy ra V rồi đổi m³ sang lít.",
    "explanation": "Bước 1: Quá trình đẳng tích: p = (nR/V)·T nên đồ thị p theo T là đường thẳng qua gốc với hệ số góc a = nR/V.\nBước 2: Suy ra V = nR/a = 0,20·8,31/500 = 1,662/500 = 3,324×10⁻³ m³.\nBước 3: Đổi sang lít (1 m³ = 1000 lít): V = 3,324 lít; làm tròn đến hàng phần trăm: 3,32 lít.\nKiểm tra: tại T = 300 K, p = 500·300 = 1,5×10⁵ Pa; khi đó V = nRT/p = 0,20·8,31·300/(1,5×10⁵) = 3,324×10⁻³ m³, khớp.\nLỗi thường gặp: để V tính bằng m³ mà không đổi sang lít (ra 0,00332); nhầm hệ số góc bằng p/V thay vì nR/V; hoặc dùng T bằng °C.\nĐáp số: 3,32"
  },
  {
    "id": "P12X_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Nung nóng, xả khí rồi làm lạnh bình kín",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một bình kín có thể tích không đổi chứa khí lí tưởng ở 27 °C và áp suất 2,0 atm. Nung bình đến 127 °C, sau đó mở van cho một phần khí thoát ra ngoài cho tới khi áp suất trong bình giảm xuống còn 2,0 atm (nhiệt độ giữ ở 127 °C) rồi đóng van lại. Cuối cùng làm lạnh bình xuống −23 °C. Áp suất khí trong bình lúc cuối là bao nhiêu atm? (Làm tròn đến hàng phần trăm.)",
    "answer": "1,25",
    "hint": "Chỉ cần xét lượng khí còn lại sau khi đóng van: nó ở 2,0 atm, 127 °C, rồi biến đổi đẳng tích đến −23 °C (đổi sang Kelvin).",
    "explanation": "Bước 1: Sau khi nung đến 127 °C (400 K) và mở van để áp suất còn 2,0 atm, lượng khí trong bình ở trạng thái p = 2,0 atm, T = 400 K, V không đổi; đóng van thì lượng khí này là cố định.\nBước 2: Làm lạnh đẳng tích từ T₂ = 127 + 273 = 400 K xuống T₃ = −23 + 273 = 250 K: p₂/T₂ = p₃/T₃ ⇒ p₃ = 2,0·250/400 = 1,25 atm.\nBước 3: Áp suất cuối cùng là 1,25 atm.\nKiểm tra: lượng khí ban đầu ứng với p/T = 2,0/300 ≈ 0,00667 atm/K; sau khi xả, p/T = 2,0/400 = 0,005 atm/K (còn 75% lượng khí); ở 250 K áp suất là 0,005·250 = 1,25 atm.\nLỗi thường gặp: tính từ trạng thái ban đầu (2,0 atm, 300 K) nên ra 1,67 atm (quên phần khí đã thoát ra); hoặc dùng nhiệt độ °C thay cho K.\nĐáp số: 1,25"
  },
  {
    "id": "P12X_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Khảo sát quá trình đẳng áp qua bảng số liệu V - t",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh khảo sát quá trình đẳng áp của một lượng khí nhốt trong xilanh có pittông nhẹ chuyển động tự do (áp suất khí không đổi). Họ nhúng xilanh vào nước ở các nhiệt độ khác nhau và đo thể tích khí: t = 27 °C: V = 50 cm³; t = 57 °C: V = 55 cm³; t = 87 °C: V = 60 cm³; t = 117 °C: V = 65 cm³. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong khoảng nhiệt độ khảo sát, thể tích khí tăng thêm 5 cm³ mỗi khi nhiệt độ tăng thêm 30 °C.",
      "Tỉ số V/T (T tính bằng K) gần bằng 1/3 cm³/K.",
      "Đồ thị V theo t (°C) là đường thẳng; kéo dài về phía nhiệt độ thấp nó cắt trục hoành tại điểm gần −273 °C.",
      "Thể tích khí ở 0 °C khoảng 45,5 cm³."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Đổi t sang T = t + 273 và tính tỉ số V/T cho từng lần đo; dùng tỉ số đó để suy ra thể tích ở nhiệt độ khác.",
    "explanation": "Bước 1: Quá trình đẳng áp: V/T = hằng số với T = t + 273 (K); đồ thị V theo t là đường thẳng cắt trục t tại −273 °C.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì V tăng 50 → 55 → 60 → 65 cm³, mỗi lần tăng 5 cm³ ứng với nhiệt độ tăng 30 °C (27 → 57 → 87 → 117).\nÝ b) SAI vì V/T = 50/300 = 55/330 = 60/360 = 65/390 = 1/6 ≈ 0,167 cm³/K (không phải 1/3 cm³/K).\nÝ c) ĐÚNG vì V = (1/6)·(t + 273) triệt tiêu khi t = −273 °C, nên đường thẳng V theo t cắt trục hoành tại −273 °C.\nÝ d) ĐÚNG vì ở 0 °C (273 K): V = 273/6 = 45,5 cm³.\nMẹo: kiểm tra tính đẳng áp bằng cách tính V/T với T tuyệt đối; nếu tỉ số không đổi thì V tỉ lệ thuận với T."
  },
  {
    "id": "P12X_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xilanh pittông chịu trọng lượng: đẳng áp, công và nhiệt lượng",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một xilanh thẳng đứng, miệng hướng lên, có pittông khối lượng 20 kg, diện tích tiết diện S = 100 cm², trượt không ma sát và kín khí. Dưới pittông có một lượng khí đơn nguyên tử (ΔU = (3/2)nRΔT), ở 27 °C cột khí cao 30 cm. Áp suất khí quyển p₀ = 1,0×10⁵ Pa, g = 10 m/s². Nung khí từ từ đến 127 °C. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp suất khí trong suốt quá trình nung là 1,2×10⁵ Pa.",
      "Sau khi nung, cột khí cao 40 cm.",
      "Công mà khí thực hiện trong quá trình nung là 480 J.",
      "Nhiệt lượng khí nhận được trong quá trình nung là 300 J."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính áp suất khí từ điều kiện cân bằng của pittông, dùng V/T không đổi để tìm chiều cao mới, rồi tính công A' = pΔV và nhiệt lượng bằng ΔU + A'.",
    "explanation": "Bước 1: Pittông chuyển động chậm nên áp suất khí không đổi: p = p₀ + mg/S; quá trình đẳng áp: V₁/T₁ = V₂/T₂; công khí sinh ra A' = pΔV; khí đơn nguyên tử: ΔU = (3/2)pΔV (vì pΔV = nRΔT) và Q = ΔU + A' = (5/2)pΔV. Đổi S = 100 cm² = 10⁻² m².\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì p = 1,0×10⁵ + 20·10/10⁻² = 1,0×10⁵ + 0,2×10⁵ = 1,2×10⁵ Pa.\nÝ b) ĐÚNG vì h₂ = h₁·T₂/T₁ = 30·400/300 = 40 cm (T₁ = 300 K; T₂ = 127 + 273 = 400 K).\nÝ c) SAI vì ΔV = S·Δh = 10⁻²·0,10 = 10⁻³ m³ nên A' = pΔV = 1,2×10⁵·10⁻³ = 120 J (480 J là giá trị nhầm do dùng V₂ = 4×10⁻³ m³ thay cho độ tăng thể tích).\nÝ d) ĐÚNG vì ΔU = (3/2)·120 = 180 J nên Q = ΔU + A' = 180 + 120 = 300 J.\nMẹo: ở quá trình đẳng áp của khí đơn nguyên tử, tỉ lệ ΔU : A' : Q = 3 : 2 : 5; chỉ cần tính A' = pΔV là suy ra hai đại lượng còn lại."
  },
  {
    "id": "P12X_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Công của khí trong quá trình đẳng áp",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một lượng khí lí tưởng trong xilanh có pittông nhẹ chuyển động tự do (áp suất không đổi 1,0×10⁵ Pa), ở 27 °C có thể tích 6,0 lít. Đun nóng khí đẳng áp đến 87 °C. Công mà khí thực hiện trong quá trình này là bao nhiêu J? (Làm tròn đến hàng đơn vị.)",
    "answer": "120",
    "hint": "Dùng V/T không đổi (T tuyệt đối) để tìm thể tích cuối, rồi tính công A' = pΔV với ΔV đổi ra m³.",
    "explanation": "Bước 1: Quá trình đẳng áp: V₁/T₁ = V₂/T₂ với T₁ = 27 + 273 = 300 K và T₂ = 87 + 273 = 360 K. Công khí sinh ra A' = p·ΔV.\nBước 2: V₂ = V₁·T₂/T₁ = 6,0·360/300 = 7,2 lít; ΔV = 7,2 − 6,0 = 1,2 lít = 1,2×10⁻³ m³. Công: A' = 1,0×10⁵·1,2×10⁻³ = 120 J.\nBước 3: Vậy khí thực hiện công 120 J.\nKiểm tra: A' = pΔV = nRΔT cũng cho kết quả tương đương: (p·V₁/T₁)·ΔT = (1,0×10⁵·6,0×10⁻³/300)·60 = 120 J.\nLỗi thường gặp: không đổi lít sang m³ (ra 1,2×10⁵); dùng t bằng °C trong tỉ số V/T (ra V₂ ≈ 19,3 lít); hoặc lấy ΔV = V₂ thay vì V₂ − V₁.\nĐáp số: 120"
  },
  {
    "id": "P12X_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Khinh khí cầu: khối lượng riêng khí nóng và lực nâng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một khinh khí cầu có thể tích vỏ 600 m³ (không đổi), phía dưới hở nên áp suất khí bên trong luôn bằng áp suất khí quyển. Không khí ngoài trời ở 27 °C có khối lượng riêng 1,18 kg/m³. Người ta đốt nóng không khí bên trong khí cầu đến 127 °C. Khối lượng tối đa của vỏ, giỏ và hành khách (không kể không khí nóng trong vỏ) mà khinh khí cầu có thể nâng lên khỏi mặt đất là bao nhiêu kg? (Làm tròn đến hàng đơn vị.)",
    "answer": "177",
    "hint": "Khối lượng riêng của khí tỉ lệ nghịch với nhiệt độ tuyệt đối khi áp suất không đổi; khối lượng nâng được bằng hiệu hai khối lượng riêng nhân với thể tích.",
    "explanation": "Bước 1: Áp suất khí trong vỏ bằng áp suất khí quyển (không đổi) nên khối lượng riêng tỉ lệ nghịch với nhiệt độ tuyệt đối: ρ₂ = ρ₁·T₁/T₂ với T₁ = 300 K, T₂ = 400 K.\nBước 2: ρ₂ = 1,18·300/400 = 0,885 kg/m³. Lực đẩy Archimedes: F_A = ρ₁·V·g; trọng lượng khí nóng: P_khí = ρ₂·V·g. Phần lực nâng còn lại cho vỏ, giỏ và hành khách: (ρ₁ − ρ₂)·V·g, tương ứng khối lượng m = (ρ₁ − ρ₂)·V = (1,18 − 0,885)·600 = 0,295·600 = 177 kg.\nBước 3: Khối lượng tối đa của vỏ, giỏ và hành khách là 177 kg.\nKiểm tra: khối lượng không khí lạnh bị chiếm chỗ 1,18·600 = 708 kg; khối lượng khí nóng trong vỏ 0,885·600 = 531 kg; hiệu là 177 kg.\nLỗi thường gặp: dùng nhiệt độ °C để tính khối lượng riêng (ρ₂ = 1,18·27/127 ≈ 0,25 kg/m³); quên trừ trọng lượng khí nóng; hoặc lấy lực đẩy 708 kg làm đáp số.\nĐáp số: 177"
  },
  {
    "id": "P12X_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Chu trình gồm đẳng áp, đẳng tích và đẳng nhiệt của khí lí tưởng",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một lượng khí lí tưởng biến đổi theo chu trình 1 → 2 → 3 → 1 với các trạng thái: trạng thái 1: p₁ = 1,0 atm, V₁ = 3 lít, T₁ = 300 K; quá trình 1 → 2 là giãn đẳng áp đến V₂ = 6 lít; quá trình 2 → 3 là làm lạnh đẳng tích đến p₃ = 0,5 atm; quá trình 3 → 1 là nén đẳng nhiệt để trở về trạng thái 1. Cho 1 atm = 1,013×10⁵ Pa. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt độ của khí ở trạng thái 2 là 600 K.",
      "Nhiệt độ của khí ở trạng thái 3 là 150 K.",
      "Trong quá trình 2 → 3 khí nhận nhiệt từ môi trường vì áp suất giảm.",
      "Công khí thực hiện trong quá trình 1 → 2 xấp xỉ 304 J."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Lập bảng trạng thái (p, V, T) bằng pV/T = hằng số; xét dấu ΔU và công để suy ra khí nhận hay tỏa nhiệt.",
    "explanation": "Bước 1: Với lượng khí xác định: pV/T = hằng số; đẳng áp: V/T = hằng số; đẳng tích: p/T = hằng số; công khí sinh ra khi đẳng áp A' = pΔV. Đổi 1 lít = 10⁻³ m³.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì đẳng áp: T₂ = T₁·V₂/V₁ = 300·6/3 = 600 K.\nÝ b) SAI vì từ pV/T = hằng số: T₃ = T₁·(p₃V₃)/(p₁V₁) = 300·(0,5·6)/(1,0·3) = 300 K (trùng với T₁, phù hợp vì 3 → 1 là quá trình đẳng nhiệt); giá trị 150 K là sai.\nÝ c) SAI vì quá trình 2 → 3 là đẳng tích nên A = 0, nhiệt độ giảm từ 600 K xuống 300 K nên ΔU < 0; theo ΔU = Q + A suy ra Q = ΔU < 0, tức khí TỎA nhiệt.\nÝ d) ĐÚNG vì A' = pΔV = 1,013×10⁵·(6 − 3)×10⁻³ ≈ 304 J.\nMẹo: khi bài cho chu trình gồm nhiều quá trình, hãy lập bảng (p, V, T) cho từng trạng thái bằng pV/T = hằng số rồi mới xét công và nhiệt."
  },
  {
    "id": "P12X_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Lốp xe: số mol khí và phương trình pV/T = hằng số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Lốp xe ôtô có thể tích 40 lít, ở nhiệt độ 27 °C có áp suất tuyệt đối 2,5 atm. Sau khi xe chạy một đoạn đường dài, nhiệt độ khí trong lốp là 57 °C và thể tích lốp tăng 2% so với ban đầu. Cho R = 8,31 J/(mol·K), 1 atm = 1,013×10⁵ Pa. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Lượng khí trong lốp lúc đầu khoảng 4,06 mol.",
      "Sau khi chạy, áp suất khí trong lốp khoảng 2,70 atm.",
      "Nếu thể tích lốp không đổi thì áp suất sau khi chạy vẫn bằng 2,50 atm vì lượng khí không đổi.",
      "Muốn đưa áp suất lốp trở về 2,5 atm (ở 57 °C, thể tích vẫn bằng thể tích sau khi chạy) thì phải xả đi khoảng 10% lượng khí."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng pV = nRT để tính số mol, p₁V₁/T₁ = p₂V₂/T₂ cho lượng khí không đổi; khi xả khí thì so sánh số mol theo pV/T.",
    "explanation": "Bước 1: Công thức: pV = nRT cho số mol; với lượng khí không đổi, p₁V₁/T₁ = p₂V₂/T₂. Đổi: V₁ = 40 lít = 0,040 m³; T₁ = 300 K; T₂ = 330 K; V₂ = 1,02·40 = 40,8 lít.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì n = p₁V₁/(RT₁) = 2,5·1,013×10⁵·0,040/(8,31·300) = 10 130/2493 ≈ 4,06 mol.\nÝ b) ĐÚNG vì p₂ = p₁·(V₁/V₂)·(T₂/T₁) = 2,5·(40/40,8)·(330/300) ≈ 2,70 atm.\nÝ c) SAI vì dù lượng khí không đổi, nhiệt độ tăng làm áp suất tăng: nếu V không đổi thì p₂ = 2,5·330/300 = 2,75 atm (không phải 2,50 atm).\nÝ d) SAI vì giữ p = 2,5 atm, V = 40,8 lít, T = 330 K thì n' tỉ lệ với pV/T nên n'/n = (40,8/40)·(300/330) ≈ 0,927; lượng khí cần xả chỉ khoảng 7,3% (không phải 10%).\nMẹo: pV/T = hằng số áp dụng cho lượng khí xác định; khi có xả khí hoặc bơm thêm khí thì phải dùng số mol (pV = nRT) cho từng trạng thái."
  },
  {
    "id": "P12X_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ hỗn hợp khí - nhiên liệu sau khi nén trong xilanh",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong xilanh của một động cơ, hỗn hợp khí - nhiên liệu có thể tích 0,50 lít, áp suất 1,0 atm và nhiệt độ 47 °C. Pittông nén hỗn hợp xuống còn thể tích 0,050 lít, áp suất tăng lên 15 atm. Nhiệt độ của hỗn hợp khi đó là bao nhiêu độ C? (Làm tròn đến hàng đơn vị.)",
    "answer": "207",
    "hint": "Dùng p₁V₁/T₁ = p₂V₂/T₂ với nhiệt độ tuyệt đối, rồi đổi kết quả từ Kelvin sang độ C.",
    "explanation": "Bước 1: Lượng khí xác định nên p₁V₁/T₁ = p₂V₂/T₂, trong đó T phải tính bằng Kelvin: T₁ = 47 + 273 = 320 K.\nBước 2: T₂ = T₁·(p₂V₂)/(p₁V₁) = 320·(15·0,050)/(1,0·0,50) = 320·0,75/0,50 = 320·1,5 = 480 K.\nBước 3: Đổi sang độ C: t₂ = 480 − 273 = 207 °C.\nKiểm tra: tích pV tăng từ 0,50 lên 0,75 (gấp 1,5 lần) nên T tăng gấp 1,5 lần: 320·1,5 = 480 K, khớp.\nLỗi thường gặp: dùng t bằng °C trong tỉ số (ra 70,5 °C); quên đổi 480 K về °C (ra 480); hoặc nhầm tỉ số thể tích thành V₁/V₂.\nĐáp số: 207"
  },
  {
    "id": "P12X_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bơm khí vào lốp rồi khí nóng lên (đẳng nhiệt kết hợp đẳng tích)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một lốp xe có thể tích không đổi 3,0 lít, ban đầu chứa không khí ở áp suất 1,5 atm và nhiệt độ 27 °C. Dùng một bơm tay, mỗi lần bơm đưa vào lốp 0,30 lít không khí ở áp suất 1,0 atm và nhiệt độ 27 °C. Sau 12 lần bơm, nhiệt độ khí trong lốp tăng lên 37 °C (thể tích lốp vẫn không đổi). Áp suất khí trong lốp lúc này là bao nhiêu atm? (Làm tròn đến hàng phần trăm.)",
    "answer": "2,79",
    "hint": "Cộng lượng khí có sẵn và lượng khí bơm vào ở cùng nhiệt độ 27 °C để tìm áp suất sau khi bơm, rồi xét quá trình đẳng tích khi nhiệt độ tăng.",
    "explanation": "Bước 1: Coi không khí là khí lí tưởng; ở cùng nhiệt độ 27 °C, lượng khí tỉ lệ với tích pV. Lượng khí có sẵn: p₁V₁ = 1,5·3,0 = 4,5 atm·lít; lượng khí bơm thêm: 12·(1,0·0,30) = 3,6 atm·lít (quy về cùng nhiệt độ 27 °C).\nBước 2: Sau khi bơm (vẫn ở 27 °C): p₂·3,0 = 4,5 + 3,6 = 8,1 ⇒ p₂ = 2,7 atm. Nhiệt độ tăng đẳng tích từ T₂ = 300 K lên T₃ = 37 + 273 = 310 K: p₃ = p₂·T₃/T₂ = 2,7·310/300 = 2,79 atm.\nBước 3: Áp suất khí trong lốp là 2,79 atm.\nKiểm tra: riêng việc bơm làm áp suất tăng 1,2 atm (3,6/3,0); việc nóng thêm 10 K làm áp suất tăng thêm 2,7·10/300 = 0,09 atm; tổng 1,5 + 1,2 + 0,09 = 2,79 atm.\nLỗi thường gặp: quên cộng lượng khí có sẵn (ra 1,2 atm); quên bước tăng nhiệt độ (ra 2,70 atm); hoặc dùng °C trong tỉ số p/T (ra 3,70 atm).\nĐáp số: 2,79"
  },
  {
    "id": "P12X_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Chu trình khí đơn nguyên tử gồm đẳng áp, đẳng tích, đẳng nhiệt",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một lượng 0,20 mol khí lí tưởng đơn nguyên tử (ΔU = (3/2)nRΔT, R = 8,31 J/(mol·K)) thực hiện chu trình 1 → 2 → 3 → 1: quá trình 1 → 2 là giãn đẳng áp, nhiệt độ tăng từ 300 K lên 450 K; quá trình 2 → 3 là làm lạnh đẳng tích đến nhiệt độ T₃ = 300 K; quá trình 3 → 1 là nén đẳng nhiệt ở 300 K về trạng thái ban đầu. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong quá trình 1 → 2, khí nhận nhiệt lượng xấp xỉ 623 J.",
      "Trong quá trình 1 → 2, nội năng của khí tăng xấp xỉ 623 J.",
      "Trong quá trình 2 → 3, khí tỏa nhiệt lượng xấp xỉ 623 J.",
      "Áp suất khí ở trạng thái 3 bằng 2/3 áp suất khí ở trạng thái 1."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính ΔU, A' và Q cho từng quá trình bằng ΔU = (3/2)nRΔT và A' = nRΔT khi đẳng áp; dùng p/T không đổi cho quá trình đẳng tích.",
    "explanation": "Bước 1: Công thức: ΔU = (3/2)nRΔT; đẳng áp: A' = pΔV = nRΔT, Q = ΔU + A'; đẳng tích: A = 0, Q = ΔU; đẳng nhiệt: ΔU = 0; đẳng tích có p/T = hằng số.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ở 1 → 2: ΔU = (3/2)·0,20·8,31·150 ≈ 374 J; A' = nRΔT = 0,20·8,31·150 ≈ 249,3 J; Q = ΔU + A' ≈ 374 + 249 = 623 J (= (5/2)nRΔT).\nÝ b) SAI vì nội năng chỉ tăng ΔU ≈ 374 J; con số 623 J là nhiệt lượng nhận vào (gồm cả phần khí dùng để sinh công 249 J).\nÝ c) SAI vì ở 2 → 3 (đẳng tích, A = 0) khí tỏa nhiệt Q = ΔU = (3/2)·0,20·8,31·(300 − 450) ≈ −374 J, tức tỏa 374 J (không phải 623 J).\nÝ d) ĐÚNG vì p₂ = p₁ (đẳng áp) và 2 → 3 là đẳng tích nên p₃ = p₂·T₃/T₂ = p₁·300/450 = (2/3)p₁.\nMẹo: với khí đơn nguyên tử: đẳng tích Q = (3/2)nRΔT, đẳng áp Q = (5/2)nRΔT; chu trình kín thì ΔU tổng bằng 0."
  },
  {
    "id": "P12X_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ấm điện đun nước: hiệu suất, nhiệt lượng và thời gian",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một ấm đun nước siêu tốc có công suất 1000 W, hiệu suất 84%, chứa 1,0 kg nước ở 20 °C. Cho c_nước = 4200 J/(kg·K), nhiệt hóa hơi riêng của nước L = 2,26×10⁶ J/kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt lượng cần để đun nước từ 20 °C đến 100 °C là 4,2×10⁵ J.",
      "Thời gian đun nước đến khi sôi là 400 s.",
      "Nếu ấm tiếp tục đun thêm 3 phút sau khi nước đã sôi thì khối lượng nước hóa hơi khoảng 6,69 g.",
      "Nếu ấm có hiệu suất 100% thì thời gian đun nước đến khi sôi giảm 16% so với trường hợp hiệu suất 84%."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính công suất hữu ích H·P, nhiệt lượng cần cho từng giai đoạn và chia để tìm thời gian hoặc khối lượng hóa hơi.",
    "explanation": "Bước 1: Công thức: Q_thu = mcΔt; Q_hóa hơi = Lm; công suất hữu ích P_ích = H·P; thời gian τ = Q/P_ích.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì Q = mcΔt = 1,0·4200·80 = 336 000 J = 3,36×10⁵ J (không phải 4,2×10⁵ J).\nÝ b) ĐÚNG vì P_ích = 0,84·1000 = 840 W nên τ = 336 000/840 = 400 s.\nÝ c) SAI vì trong 3 phút = 180 s điện năng hữu ích là 840·180 = 151 200 J, làm hóa hơi m = 151 200/2,26×10⁶ ≈ 0,0669 kg = 66,9 g (không phải 6,69 g).\nÝ d) ĐÚNG vì với H = 100% thì τ = 336 000/1000 = 336 s; mức giảm (400 − 336)/400 = 0,16 = 16%.\nMẹo: hiệu suất nhỏ hơn 100% làm tăng thời gian đun theo tỉ lệ 1/H; nhớ đổi đơn vị phút ra giây trước khi tính nhiệt lượng."
  },
  {
    "id": "P12X_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Số phân tử khí trong phòng từ p = nkT",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một căn phòng có thể tích 40 m³ chứa không khí ở 27 °C và áp suất 1,0×10⁵ Pa. Coi không khí là khí lí tưởng; cho k = 1,38×10⁻²³ J/K. Số phân tử khí trong phòng là bao nhiêu ×10²⁶ phân tử? (Làm tròn đến hàng phần trăm.)",
    "answer": "9,66",
    "hint": "Dùng p = (N/V)·kT để suy ra N = pV/(kT); đổi nhiệt độ sang Kelvin và đưa kết quả về bội của 10²⁶.",
    "explanation": "Bước 1: Từ p = n_v·kT với n_v = N/V ta có N = pV/(kT). Đổi nhiệt độ: T = 27 + 273 = 300 K.\nBước 2: Thay số: N = 1,0×10⁵·40/(1,38×10⁻²³·300) = 4,0×10⁶/(4,14×10⁻²¹) ≈ 9,66×10²⁶ phân tử.\nBước 3: Kết quả theo đơn vị ×10²⁶ phân tử là 9,66.\nKiểm tra: số mol n = N/N_A ≈ 9,66×10²⁶/6,02×10²³ ≈ 1605 mol; từ pV = nRT: n = 1,0×10⁵·40/(8,31·300) ≈ 1604 mol, khớp.\nLỗi thường gặp: dùng t = 27 K thay vì 300 K (ra 1,07×10²⁸); đổi sai đơn vị thể tích; hoặc chia nhầm cho N_A thay vì dùng k.\nĐáp số: 9,66"
  },
  {
    "id": "P12X_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Động cơ thực so với Carnot: công và nhiệt tỏa mỗi chu trình",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một động cơ nhiệt có hiệu suất bằng 80% hiệu suất của động cơ Carnot làm việc giữa nguồn nóng 600 K và nguồn lạnh 300 K. Trong mỗi chu trình, động cơ sinh công 960 J. Nhiệt lượng động cơ tỏa cho nguồn lạnh trong mỗi chu trình là bao nhiêu J? (Làm tròn đến hàng đơn vị.)",
    "answer": "1440",
    "hint": "Tính hiệu suất Carnot rồi nhân với 0,8 để được hiệu suất thực; từ đó suy ra Q₁ = A/H và Q₂ = Q₁ − A.",
    "explanation": "Bước 1: Hiệu suất Carnot: H_C = 1 − T₂/T₁ = 1 − 300/600 = 0,5. Hiệu suất của động cơ thực: H = 0,8·0,5 = 0,4 (40%).\nBước 2: Nhiệt nhận từ nguồn nóng: Q₁ = A/H = 960/0,4 = 2400 J. Nhiệt tỏa cho nguồn lạnh: Q₂ = Q₁ − A = 2400 − 960 = 1440 J.\nBước 3: Vậy mỗi chu trình động cơ tỏa 1440 J cho nguồn lạnh.\nKiểm tra: H = A/Q₁ = 960/2400 = 0,4 = 80%·50%; tỉ số Q₂/Q₁ = 0,6 lớn hơn T₂/T₁ = 0,5 của động cơ Carnot, phù hợp vì động cơ thực tỏa nhiều nhiệt hơn.\nLỗi thường gặp: lấy H = 80% (ra Q₁ = 1200 J, Q₂ = 240 J); dùng hiệu suất Carnot 50% (ra Q₂ = 960 J); hoặc nhầm Q₂ với Q₁.\nĐáp số: 1440"
  },
  {
    "id": "P12X_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Độ ẩm tuyệt đối, độ ẩm tương đối và điểm sương trong phòng kín",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Bảng độ ẩm cực đại A của không khí theo nhiệt độ: 10 °C: 9,4 g/m³; 15 °C: 12,8 g/m³; 20 °C: 17,3 g/m³; 25 °C: 23,0 g/m³; 30 °C: 30,3 g/m³. Một phòng kín có thể tích 40 m³, nhiệt độ 30 °C, độ ẩm tương đối 50%. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Độ ẩm tuyệt đối của không khí trong phòng là 15,15 g/m³.",
      "Khối lượng hơi nước trong phòng là 1212 g.",
      "Điểm sương của không khí trong phòng cao hơn 20 °C.",
      "Nếu hạ nhiệt độ phòng xuống 15 °C (giữ nguyên lượng hơi nước) thì có khoảng 94 g hơi nước ngưng tụ thành sương."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Dùng f = a/A để tìm độ ẩm tuyệt đối, nhân với thể tích để tìm khối lượng hơi nước, rồi so sánh a với A ở nhiệt độ mới.",
    "explanation": "Bước 1: Độ ẩm tương đối f = a/A·100%, với a là độ ẩm tuyệt đối (g/m³) và A là độ ẩm cực đại ở cùng nhiệt độ; điểm sương là nhiệt độ mà tại đó A bằng a; khi làm lạnh xuống dưới điểm sương, lượng hơi dư (a − A) trên mỗi m³ sẽ ngưng tụ.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì a = f·A₃₀ = 0,50·30,3 = 15,15 g/m³.\nÝ b) SAI vì khối lượng hơi nước m = a·V = 15,15·40 = 606 g (1212 g = 30,3·40 là khối lượng khi không khí bão hòa, tức độ ẩm 100%).\nÝ c) SAI vì a = 15,15 g/m³ nằm giữa A₁₅ = 12,8 và A₂₀ = 17,3 g/m³, nên điểm sương nằm giữa 15 °C và 20 °C (khoảng 17 đến 18 °C), thấp hơn 20 °C.\nÝ d) ĐÚNG vì ở 15 °C: A = 12,8 g/m³ nhỏ hơn a = 15,15 g/m³, lượng hơi dư là 15,15 − 12,8 = 2,35 g/m³; với 40 m³ có 2,35·40 = 94 g ngưng tụ.\nMẹo: để biết có sương xuất hiện hay không, hãy so sánh độ ẩm tuyệt đối a với độ ẩm cực đại A ở nhiệt độ mới: nếu A < a thì phần dư ngưng tụ."
  },
  {
    "id": "P12X_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất hơi nước bão hòa, độ ẩm và sương",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ở 25 °C, áp suất hơi nước bão hòa là 3,17 kPa và độ ẩm cực đại là 23,0 g/m³; ở 15 °C độ ẩm cực đại là 12,8 g/m³; ở 30 °C độ ẩm cực đại là 30,3 g/m³. Một khối không khí ở 25 °C có độ ẩm tương đối 60%. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp suất riêng phần của hơi nước trong khối không khí này xấp xỉ 3,17 kPa.",
      "Khối lượng hơi nước chứa trong 50 m³ khối không khí này khoảng 690 g.",
      "Nếu độ ẩm tuyệt đối không đổi và nhiệt độ tăng lên 30 °C thì độ ẩm tương đối tăng lên.",
      "Khi làm lạnh khối không khí này xuống 15 °C thì có sương xuất hiện, lượng nước ngưng tụ khoảng 1,0 g trên mỗi mét khối."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Dùng f = a/A = p/p_bão hòa; độ ẩm cực đại A tăng theo nhiệt độ nên hãy xét tỉ số a/A khi làm nóng hoặc làm lạnh khối không khí.",
    "explanation": "Bước 1: Độ ẩm tương đối f = a/A = p_hơi/p_bão hòa (cùng nhiệt độ); độ ẩm tuyệt đối a = f·A; khi A giảm xuống dưới a thì hơi nước ngưng tụ.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì áp suất riêng phần p = f·p_bh = 0,60·3,17 ≈ 1,90 kPa (3,17 kPa là áp suất hơi bão hòa, ứng với độ ẩm 100%).\nÝ b) ĐÚNG vì a = 0,60·23,0 = 13,8 g/m³ nên khối lượng hơi trong 50 m³ là 13,8·50 = 690 g.\nÝ c) SAI vì khi nhiệt độ tăng, độ ẩm cực đại A tăng (ở 30 °C A = 30,3 g/m³) còn a không đổi nên f = 13,8/30,3 ≈ 45,5%, tức GIẢM đi.\nÝ d) ĐÚNG vì ở 15 °C: A = 12,8 g/m³ < a = 13,8 g/m³ nên phần dư 13,8 − 12,8 = 1,0 g/m³ ngưng tụ thành sương.\nMẹo: nhiệt độ tăng làm không khí khô hơn (độ ẩm tương đối giảm), còn nhiệt độ giảm làm không khí ẩm hơn; đến điểm sương thì không khí bão hòa."
  },
  {
    "id": "P12X_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sưởi ấm phòng kín làm thay đổi độ ẩm tương đối",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một căn phòng kín (thể tích không đổi, không có hơi nước vào hay ra) chứa không khí ở 10 °C có độ ẩm tương đối 90%. Người ta sưởi ấm phòng lên 25 °C. Cho độ ẩm cực đại: 9,4 g/m³ ở 10 °C và 23,0 g/m³ ở 25 °C. Độ ẩm tương đối của không khí trong phòng sau khi sưởi là bao nhiêu phần trăm? (Làm tròn đến hàng phần mười.)",
    "answer": "36,8",
    "hint": "Trong phòng kín, độ ẩm tuyệt đối không đổi khi sưởi; tính a từ độ ẩm tương đối ban đầu rồi chia cho độ ẩm cực đại ở nhiệt độ mới.",
    "explanation": "Bước 1: Phòng kín, thể tích không đổi và không trao đổi hơi nước nên độ ẩm tuyệt đối a không đổi khi nhiệt độ thay đổi; độ ẩm tương đối f = a/A.\nBước 2: Ở 10 °C: a = f₁·A₁₀ = 0,90·9,4 = 8,46 g/m³. Ở 25 °C: A₂₅ = 23,0 g/m³ nên f₂ = a/A₂₅ = 8,46/23,0 ≈ 0,3678.\nBước 3: Độ ẩm tương đối trong phòng là f₂ ≈ 36,8%.\nKiểm tra: 36,8% nhỏ hơn 90% vì độ ẩm cực đại ở 25 °C (23,0 g/m³) lớn gấp khoảng 2,45 lần ở 10 °C (9,4 g/m³), nên f giảm khoảng 2,45 lần: 90/2,447 ≈ 36,8%.\nLỗi thường gặp: giữ nguyên f = 90% (cho rằng độ ẩm tương đối không đổi); lấy a = 9,4 g/m³ (quên nhân 0,90); hoặc chia cho A của 10 °C.\nĐáp số: 36,8"
  },
  {
    "id": "P12X_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng sương hình thành khi nhiệt độ hạ xuống ban đêm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Vào ban ngày, không khí trong một thung lũng ở 25 °C có độ ẩm tương đối 60%. Ban đêm nhiệt độ hạ xuống 10 °C. Cho độ ẩm cực đại: 23,0 g/m³ ở 25 °C và 9,4 g/m³ ở 10 °C. Coi thể tích khối không khí không đổi và bằng 2,0×10⁶ m³. Khối lượng nước ngưng tụ thành sương (hoặc sương mù) là bao nhiêu kg? (Làm tròn đến hàng đơn vị.)",
    "answer": "8800",
    "hint": "Tính độ ẩm tuyệt đối ban ngày a = f·A, trừ đi độ ẩm cực đại ở 10 °C, nhân với thể tích rồi đổi gam sang kilôgam.",
    "explanation": "Bước 1: Độ ẩm tuyệt đối ban ngày: a = f·A₂₅ = 0,60·23,0 = 13,8 g/m³. Ban đêm ở 10 °C, độ ẩm cực đại A₁₀ = 9,4 g/m³ < a nên lượng hơi nước dư sẽ ngưng tụ.\nBước 2: Lượng hơi ngưng tụ trên mỗi m³: Δa = 13,8 − 9,4 = 4,4 g/m³. Với thể tích 2,0×10⁶ m³: Δm = 4,4·2,0×10⁶ = 8,8×10⁶ g.\nBước 3: Đổi sang kg (1 kg = 1000 g): Δm = 8,8×10³ kg = 8800 kg.\nKiểm tra: 8,8×10⁶ g = 8800 kg, tức khoảng 8,8 tấn nước, hợp lí cho một khối không khí cỡ hai triệu mét khối.\nLỗi thường gặp: quên đổi g sang kg (ra 8,8×10⁶); lấy lượng nước ngưng bằng cả lượng hơi ban đầu (13,8 g/m³); hoặc dùng A₂₅ thay cho a.\nĐáp số: 8800"
  },
  {
    "id": "P12X_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đo hệ số căng mặt ngoài bằng màng xà phòng trên khung dây",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một khung dây hình chữ nhật có cạnh AB dài 6,0 cm có thể trượt không ma sát trên hai cạnh còn lại. Khung được nhúng vào dung dịch xà phòng rồi nhấc ra, tạo thành một màng xà phòng có hai mặt thoáng căng trong khung. Để giữ AB đứng yên, người ta phải tác dụng lên nó một lực F = 4,8×10⁻³ N hướng ra phía ngoài màng (bỏ qua trọng lượng của AB). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vì màng có hai mặt nên tổng chiều dài đường giới hạn mà lực căng mặt ngoài tác dụng lên AB là 12 cm.",
      "Hệ số căng mặt ngoài của dung dịch xà phòng là σ = 0,08 N/m.",
      "Nếu kéo AB dịch chuyển thêm 2,0 cm làm giãn màng (lực kéo coi như không đổi và bằng 4,8×10⁻³ N) thì công của lực kéo là 9,6×10⁻⁵ J.",
      "Nếu thêm chất tẩy rửa làm σ giảm thì lực cần để giữ AB đứng yên cũng giảm."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Màng xà phòng có hai mặt nên lực căng tác dụng lên AB là 2σℓ; công của lực kéo bằng F nhân quãng đường dịch chuyển.",
    "explanation": "Bước 1: Lực căng mặt ngoài tác dụng lên một đoạn đường giới hạn dài ℓ của mặt thoáng là F = σℓ; màng xà phòng có hai mặt nên F = σ·2ℓ. Công của lực kéo khi làm tăng diện tích mặt thoáng: A = F·s = σ·ΔS_tổng (ΔS_tổng tính cả hai mặt).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì màng có hai mặt, mỗi mặt có đường giới hạn dài 6,0 cm nên tổng là 2ℓ = 12 cm.\nÝ b) SAI vì σ = F/(2ℓ) = 4,8×10⁻³/(2·0,060) = 0,040 N/m (0,08 N/m là kết quả khi quên rằng màng có hai mặt).\nÝ c) ĐÚNG vì A = F·s = 4,8×10⁻³·0,020 = 9,6×10⁻⁵ J; kiểm tra bằng năng lượng mặt ngoài: A = σ·ΔS_tổng = 0,040·(2·0,060·0,020) = 0,040·2,4×10⁻³ = 9,6×10⁻⁵ J.\nÝ d) ĐÚNG vì F = 2σℓ tỉ lệ thuận với σ nên σ giảm thì F giảm; chất tẩy rửa làm giảm hệ số căng mặt ngoài của nước.\nMẹo: gặp màng xà phòng phải nhân đôi chiều dài đường giới hạn (hai mặt thoáng); lực căng luôn vuông góc với đường giới hạn và nằm tiếp tuyến với mặt thoáng."
  },
  {
    "id": "P12X_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hiện tượng mao dẫn: độ cao cột nước phụ thuộc bán kính ống và gia tốc trọng trường",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ba ống mao dẫn bằng thủy tinh sạch A, B, C có bán kính trong lần lượt là 0,50 mm; 1,0 mm; 0,25 mm được nhúng thẳng đứng vào nước (dính ướt hoàn toàn, góc tiếp xúc 0°). Cho hệ số căng mặt ngoài của nước σ = 0,073 N/m, khối lượng riêng ρ = 1000 kg/m³, g = 9,8 m/s². Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Với cùng một chất lỏng, độ cao cột nước dâng trong ống mao dẫn tỉ lệ nghịch với bán kính ống.",
      "Nước dâng trong ống B (bán kính 1,0 mm) cao khoảng 2,98 cm.",
      "Nếu làm thí nghiệm với ống C trên Mặt Trăng (g = 1,6 m/s²) thì nước dâng cao khoảng 36,5 cm.",
      "Mực nước trong ống mao dẫn dâng cao nhất khi góc tiếp xúc θ = 90°."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng h = 2σcosθ/(ρgr); xét h tỉ lệ thế nào với r, g và cosθ để so sánh các trường hợp.",
    "explanation": "Bước 1: Độ cao cột chất lỏng trong ống mao dẫn: h = 2σcosθ/(ρgr), với r là bán kính trong của ống; dính ướt hoàn toàn thì θ = 0° và cosθ = 1.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì h = 2σ/(ρgr) tỉ lệ nghịch với r khi σ, ρ, g không đổi.\nÝ b) SAI vì ống B: h = 2·0,073/(1000·9,8·1,0×10⁻³) = 0,146/9,8 ≈ 0,0149 m ≈ 1,49 cm (2,98 cm là cột nước trong ống A có r = 0,50 mm).\nÝ c) ĐÚNG vì ống C: trên Trái Đất h = 0,146/(1000·9,8·0,25×10⁻³) ≈ 0,0596 m ≈ 5,96 cm; trên Mặt Trăng h tỉ lệ nghịch với g nên h' = 5,96·9,8/1,6 ≈ 36,5 cm.\nÝ d) SAI vì h tỉ lệ với cosθ: dâng cao nhất khi θ = 0° (cosθ = 1); khi θ = 90° thì cosθ = 0 và h = 0 (không dâng, không hạ).\nMẹo: ghi nhớ tích h·r = 2σcosθ/(ρg) là hằng số với một chất lỏng và một loại thành ống; ống càng nhỏ thì cột chất lỏng càng cao."
  },
  {
    "id": "P12X_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định hệ số căng mặt ngoài của rượu từ độ cao mao dẫn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một ống mao dẫn thủy tinh có đường kính trong 0,60 mm được nhúng thẳng đứng vào rượu etylic (rượu dính ướt hoàn toàn thủy tinh). Cột rượu dâng cao 1,9 cm so với mực rượu ngoài ống. Biết khối lượng riêng của rượu là 790 kg/m³ và g = 9,8 m/s². Hệ số căng mặt ngoài của rượu là bao nhiêu mN/m? (Làm tròn đến hàng phần mười.)",
    "answer": "22,1",
    "hint": "Từ h = 2σ/(ρgr) suy ra σ = ρghr/2; nhớ dùng bán kính r = d/2 và đổi tất cả sang mét.",
    "explanation": "Bước 1: Công thức mao dẫn khi dính ướt hoàn toàn (θ = 0°): h = 2σ/(ρgr) ⇒ σ = ρ·g·h·r/2, trong đó bán kính r = d/2 = 0,30 mm = 3,0×10⁻⁴ m.\nBước 2: Đổi h = 1,9 cm = 1,9×10⁻² m. Thay số: σ = 790·9,8·1,9×10⁻²·3,0×10⁻⁴/2 = 790·9,8·1,9×10⁻²·1,5×10⁻⁴ ≈ 2,206×10⁻² N/m.\nBước 3: Đổi sang mN/m (1 N/m = 1000 mN/m): σ ≈ 22,06 mN/m; làm tròn đến hàng phần mười: 22,1 mN/m.\nKiểm tra: giá trị này gần với hệ số căng mặt ngoài của etanol khoảng 22 mN/m ở nhiệt độ phòng, nhỏ hơn của nước (73 mN/m) nên rượu dâng thấp hơn nước trong ống cùng cỡ.\nLỗi thường gặp: dùng đường kính thay cho bán kính (ra 44,1 mN/m); quên chia 2; hoặc quên đổi cm, mm ra mét và N/m ra mN/m.\nĐáp số: 22,1"
  },
  {
    "id": "P12X_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đếm giọt để đo hệ số căng mặt ngoài",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Để đo hệ số căng mặt ngoài của một chất lỏng, người ta cho chất lỏng chảy nhỏ giọt từ một ống nhỏ giọt thẳng đứng có đường kính miệng ống 1,5 mm. Khi 100 giọt chảy ra thì khối lượng chất lỏng thu được là 3,0 g. Biết mỗi giọt bắt đầu rơi khi trọng lượng của nó đúng bằng lực căng mặt ngoài tác dụng lên chu vi miệng ống (F = σ·πd); lấy g = 9,8 m/s², π = 3,14. Hệ số căng mặt ngoài của chất lỏng là bao nhiêu mN/m? (Làm tròn đến hàng phần mười.)",
    "answer": "62,4",
    "hint": "Tìm trọng lượng của một giọt từ khối lượng 100 giọt, rồi cho bằng lực căng σ·πd tác dụng lên chu vi miệng ống.",
    "explanation": "Bước 1: Khối lượng một giọt: m₁ = 3,0 g/100 = 0,030 g = 3,0×10⁻⁵ kg; trọng lượng một giọt: P = m₁g = 3,0×10⁻⁵·9,8 = 2,94×10⁻⁴ N.\nBước 2: Giọt rơi khi P = F = σ·πd ⇒ σ = P/(πd) = 2,94×10⁻⁴/(3,14·1,5×10⁻³) = 2,94×10⁻⁴/(4,71×10⁻³) ≈ 6,24×10⁻² N/m.\nBước 3: Đổi sang mN/m: σ ≈ 62,4 mN/m.\nKiểm tra: lực căng mặt ngoài lớn nhất tác dụng lên chu vi miệng ống là 62,4×10⁻³·4,71×10⁻³ ≈ 2,94×10⁻⁴ N, bằng đúng trọng lượng một giọt.\nLỗi thường gặp: dùng khối lượng cả 100 giọt (ra 6,24 N/m); dùng đường kính d làm chiều dài đường giới hạn (ra 196 mN/m); hoặc không đổi gam sang kilôgam.\nĐáp số: 62,4"
  },
  {
    "id": "P12X_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Góc tiếp xúc, dính ướt và hiệu ứng lá sen",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Bảng dưới đây cho góc tiếp xúc θ của giọt nước (σ = 0,073 N/m) trên bốn bề mặt: bề mặt A (thủy tinh sạch) θ = 10°; bề mặt B (nhựa polyethylene) θ = 95°; bề mặt C (lá sen) θ = 150°; bề mặt D (đồng đã đánh sạch) θ = 35°. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Bề mặt B (θ = 95°) được coi là dính ướt nước vì góc θ gần 90°.",
      "Giọt nước trên bề mặt C co lại gần thành hình cầu và dễ lăn đi, vì bề mặt C kị nước mạnh nhất trong bốn bề mặt.",
      "Nếu nhúng hai ống mao dẫn cùng bán kính, một làm bằng vật liệu A, một làm bằng vật liệu D, vào nước thì độ cao cột nước dâng trong ống D bằng khoảng 83% so với ống A.",
      "Nếu nhúng ống mao dẫn làm bằng vật liệu C vào nước thì nước dâng lên cao hơn so với trong ống làm bằng vật liệu A."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "So sánh góc tiếp xúc với 90° để biết dính ướt hay không, và dùng h = 2σcosθ/(ρgr) để xét dâng hay hạ trong ống mao dẫn.",
    "explanation": "Bước 1: Chất lỏng dính ướt bề mặt khi góc tiếp xúc θ < 90° và không dính ướt khi θ > 90°; độ cao (hay độ hạ) mao dẫn h = 2σcosθ/(ρgr): θ < 90° thì h > 0 (dâng lên), θ > 90° thì h < 0 (hạ xuống).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì θ = 95° > 90° nên nước không dính ướt nhựa B (dù chỉ hơi kị nước); ranh giới giữa dính ướt và không dính ướt là 90°.\nÝ b) ĐÚNG vì θ = 150° rất lớn nên bề mặt C kị nước mạnh nhất; lực hút giữa các phân tử nước lớn hơn nhiều so với lực hút giữa nước và lá sen, giọt nước co lại gần hình cầu và lăn dễ dàng (hiệu ứng lá sen).\nÝ c) ĐÚNG vì h_D/h_A = cos35°/cos10° ≈ 0,819/0,985 ≈ 0,83 (ống cùng bán kính, cùng chất lỏng).\nÝ d) SAI vì với vật liệu C, cos150° ≈ −0,866 < 0 nên h < 0: mực nước trong ống bị hạ xuống thấp hơn mực nước ngoài ống, chứ không dâng cao hơn ống A (cos10° ≈ 0,985 > 0, nước dâng lên).\nMẹo: nhìn dấu của cosθ để biết mực chất lỏng trong ống mao dẫn dâng (θ nhỏ hơn 90°) hay hạ (θ lớn hơn 90°)."
  },
  {
    "id": "P12X_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vải kị nước: áp suất tối thiểu để nước xuyên qua lỗ",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một tấm vải kị nước có các lỗ nhỏ coi là hình trụ bán kính r = 0,50 µm; góc tiếp xúc của nước với vải là θ = 120° (cos120° = −0,5). Nước chỉ xuyên qua được lỗ khi áp suất do cột nước tác dụng lên vải lớn hơn Δp = 2σ|cosθ|/r. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s². Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vải này kị nước vì góc tiếp xúc θ lớn hơn 90°.",
      "Áp suất tối thiểu để nước xuyên qua lỗ là 7,3×10⁴ Pa.",
      "Một lớp nước cao 5,0 m đặt lên tấm vải chưa thể xuyên qua vải.",
      "Một lớp nước cao 10 m đặt lên tấm vải sẽ làm nước xuyên qua vải."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính áp suất tối thiểu Δp = 2σ|cosθ|/r, rồi so với áp suất ρgh của cột nước trong từng trường hợp.",
    "explanation": "Bước 1: Chất lỏng không dính ướt khi θ > 90° (cosθ < 0); khi đó cần một áp suất tối thiểu Δp = 2σ|cosθ|/r để ép chất lỏng vào lỗ; áp suất của cột nước cao h là p = ρgh.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì θ = 120° > 90° nên nước không làm ướt vải (vải kị nước).\nÝ b) SAI vì Δp = 2·0,073·0,5/(0,50×10⁻⁶) = 1,46×10⁵ Pa; giá trị 7,3×10⁴ Pa chỉ bằng một nửa (do thiếu hệ số 2).\nÝ c) ĐÚNG vì cột nước 5,0 m gây áp suất ρgh = 1000·9,8·5,0 = 4,9×10⁴ Pa < 1,46×10⁵ Pa nên nước chưa xuyên qua.\nÝ d) SAI vì cột nước 10 m gây áp suất 1000·9,8·10 = 9,8×10⁴ Pa vẫn nhỏ hơn 1,46×10⁵ Pa nên nước vẫn chưa xuyên qua; phải cao hơn khoảng 14,9 m (1,46×10⁵/9800) thì nước mới xuyên qua.\nMẹo: tính áp suất tối thiểu Δp rồi đổi thành chiều cao cột nước tương đương h = Δp/(ρg) để so sánh trực quan."
  },
  {
    "id": "P12X_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tìm góc tiếp xúc từ độ cao cột nước trong ống mao dẫn bám bẩn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một ống mao dẫn thủy tinh có bán kính trong 0,50 mm bị bám bẩn, được nhúng thẳng đứng vào nước; cột nước dâng cao 1,49 cm so với mực nước ngoài ống. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s². Góc tiếp xúc giữa nước và thành ống là bao nhiêu độ? (Làm tròn đến hàng đơn vị.)",
    "answer": "60",
    "hint": "Từ h = 2σcosθ/(ρgr) suy ra cosθ; nhớ dùng bán kính r (không phải đường kính) và đổi hết sang mét, rồi tìm θ.",
    "explanation": "Bước 1: Công thức mao dẫn: h = 2σcosθ/(ρgr) ⇒ cosθ = ρ·g·h·r/(2σ). Đổi h = 1,49 cm = 1,49×10⁻² m; r = 0,50 mm = 5,0×10⁻⁴ m.\nBước 2: cosθ = 1000·9,8·1,49×10⁻²·5,0×10⁻⁴/(2·0,073) = 0,07301/0,146 ≈ 0,500.\nBước 3: θ = arccos(0,500) ≈ 60°.\nKiểm tra: nếu ống sạch hoàn toàn (θ = 0°) thì h = 2σ/(ρgr) ≈ 2,98 cm; cột nước chỉ dâng 1,49 cm, bằng đúng một nửa nên cosθ = 0,5, tức θ = 60°.\nLỗi thường gặp: quên chia cho 2σ (ra cosθ lớn hơn 1, vô lí); dùng đường kính thay cho bán kính (ra cosθ ≈ 1, tức θ ≈ 0°); hoặc quên đổi cm, mm ra mét.\nĐáp số: 60"
  },
  {
    "id": "P12X_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Màng lọc kị nước: chiều cao cột nước tối đa chịu được",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một màng lọc kị nước có các lỗ coi là hình trụ bán kính 0,20 µm; góc tiếp xúc của nước với màng là 150° (cos150° ≈ −0,866). Nước chỉ xuyên qua lỗ khi áp suất do cột nước tác dụng lên màng lớn hơn Δp = 2σ|cosθ|/r. Cho σ = 0,073 N/m, ρ = 1000 kg/m³, g = 9,8 m/s². Chiều cao cột nước tối đa mà màng còn chịu được mà nước chưa xuyên qua là bao nhiêu mét? (Làm tròn đến hàng phần mười.)",
    "answer": "64,5",
    "hint": "Tính áp suất tối thiểu 2σ|cosθ|/r rồi đổi sang chiều cao cột nước bằng h = Δp/(ρg).",
    "explanation": "Bước 1: Áp suất tối thiểu để nước xuyên qua lỗ: Δp = 2σ|cosθ|/r với r = 0,20 µm = 2,0×10⁻⁷ m. Chiều cao cột nước tối đa tương ứng: h = Δp/(ρg).\nBước 2: Δp = 2·0,073·0,866/(2,0×10⁻⁷) = 0,12644/(2,0×10⁻⁷) ≈ 6,32×10⁵ Pa. Do đó h = 6,32×10⁵/(1000·9,8) ≈ 64,5 m.\nBước 3: Chiều cao cột nước tối đa là 64,5 m (áp suất khoảng 6,2 atm).\nKiểm tra: ρgh = 1000·9,8·64,5 ≈ 6,32×10⁵ Pa = Δp, khớp; lỗ càng nhỏ thì màng càng chịu được cột nước cao.\nLỗi thường gặp: đổi sai micrômét ra mét (1 µm = 10⁻⁶ m); dùng cosθ = −0,866 mà không lấy giá trị tuyệt đối (ra áp suất âm); hoặc quên chia cho ρg để đổi áp suất ra chiều cao.\nĐáp số: 64,5"
  },
  {
    "id": "P12X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường tổng hợp tại một điểm và hướng của kim la bàn",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Tại điểm M trên mặt bàn nằm ngang, thành phần nằm ngang của từ trường Trái Đất có cảm ứng từ B₀ = 3,0×10⁻⁵ T, hướng về phía Bắc. Người ta đặt một thanh nam châm thẳng ở gần M sao cho từ trường riêng của nam châm tại M có cảm ứng từ B₁ = 4,0×10⁻⁵ T, hướng về phía Đông. Một kim la bàn nhỏ đặt tại M chỉ chịu tác dụng của hai từ trường nói trên. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Kim la bàn nằm cân bằng theo hướng của véc-tơ cảm ứng từ tổng hợp tại M, cực Bắc của kim chỉ theo chiều của véc-tơ đó.",
      "Cảm ứng từ tổng hợp tại M có độ lớn 5,0×10⁻⁵ T.",
      "Kim la bàn lệch khỏi hướng Bắc một góc xấp xỉ 37° về phía Đông.",
      "Để kim la bàn lệch đúng 45° so với hướng Bắc thì phải điều chỉnh để từ trường riêng của nam châm tại M có cảm ứng từ 3,0×10⁻⁵ T."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Hai véc-tơ B₀ và B₁ vuông góc nhau nên dùng định lí Pi-ta-go; góc lệch so với hướng Bắc có tang bằng tỉ số giữa thành phần hướng Đông và thành phần hướng Bắc.",
    "explanation": "Bước 1: Kiến thức nền: kim nam châm thử nằm cân bằng theo phương của véc-tơ cảm ứng từ tại điểm đặt, cực Bắc của kim chỉ chiều của véc-tơ B. Hai từ trường thành phần cộng theo quy tắc véc-tơ; ở đây B₀ (hướng Bắc) và B₁ (hướng Đông) vuông góc nhau.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì theo quy ước chiều đường sức từ, cực Bắc của kim thử chỉ chiều của véc-tơ cảm ứng từ tổng hợp tại điểm đặt.\nÝ b) ĐÚNG vì B = √(B₀² + B₁²) = √(3² + 4²)×10⁻⁵ = 5,0×10⁻⁵ T.\nÝ c) SAI vì tan α = B₁/B₀ = 4/3 nên kim lệch khỏi hướng Bắc góc α ≈ 53°; góc 37° là góc giữa véc-tơ tổng hợp và hướng Đông.\nÝ d) ĐÚNG vì kim lệch 45° khi tan 45° = 1 = B₁/B₀, tức B₁ = B₀ = 3,0×10⁻⁵ T.\nMẹo: bộ ba 3 - 4 - 5 cho tam giác vuông; góc lệch so với hướng của thành phần B₀ có tang bằng B₁/B₀ (cạnh đối chia cạnh kề)."
  },
  {
    "id": "P12X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Đo cảm ứng từ bằng cân lực từ tại hai điểm trong khe nam châm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Dùng cân lực từ khảo sát từ trường trong khe giữa hai cực của một nam châm. Một đoạn dây dẫn thẳng có chiều dài ℓ = 4,0 cm, mang dòng điện I = 2,5 A, được đặt vuông góc với các đường sức từ. Kết quả đo lực từ: tại điểm P là F_P = 5,0 mN; tại điểm Q là F_Q = 2,0 mN. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vì cùng đoạn dây, cùng dòng điện và F_P > F_Q nên cảm ứng từ tại P lớn hơn cảm ứng từ tại Q.",
      "Cảm ứng từ tại P có độ lớn 0,050 T.",
      "Từ trường trong khe giữa hai cực là từ trường đều vì tại P và Q véc-tơ cảm ứng từ cùng phương.",
      "Nếu đặt đoạn dây tại Q với dòng điện 6,0 A và hợp với các đường sức một góc 30° thì lực từ tác dụng lên dây là 4,8 mN."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Với dây vuông góc đường sức thì B = F/(Iℓ). Từ trường đều phải có véc-tơ cảm ứng từ giống nhau cả về độ lớn lẫn hướng tại mọi điểm.",
    "explanation": "Bước 1: Kiến thức nền: khi dây dài ℓ vuông góc với đường sức từ thì F = BIℓ nên B = F/(Iℓ); trường hợp tổng quát F = BIℓ sinα. Từ trường đều là từ trường có véc-tơ cảm ứng từ giống nhau (cùng hướng, cùng độ lớn) tại mọi điểm.\nBước 2: Phân tích từng ý, với Iℓ = 2,5 × 0,040 = 0,10 A·m: B_P = 5,0×10⁻³/0,10 = 0,050 T và B_Q = 2,0×10⁻³/0,10 = 0,020 T.\nÝ a) ĐÚNG vì B = F/(Iℓ) với Iℓ như nhau nên F_P > F_Q suy ra B_P > B_Q (0,050 T so với 0,020 T).\nÝ b) ĐÚNG vì B_P = 0,050 T như đã tính.\nÝ c) SAI vì B_P ≠ B_Q: từ trường không đều dù có thể cùng phương; từ trường đều đòi hỏi cả độ lớn lẫn hướng không đổi.\nÝ d) SAI vì F = B_Q·I·ℓ·sin30° = 0,020 × 6,0 × 0,040 × 0,5 = 2,4×10⁻³ N = 2,4 mN (4,8 mN là kết quả khi quên nhân sin30°).\nMẹo: luôn kiểm tra góc α giữa dây và đường sức trước khi dùng F = BIℓ; ‘đều’ nghĩa là giống nhau về cả độ lớn và hướng."
  },
  {
    "id": "P12X_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng hợp cảm ứng từ của nhiều nam châm",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tại điểm M, hai nam châm tạo ra hai từ trường có cảm ứng từ cùng độ lớn B₁ = B₂ = 8,0 mT, hai véc-tơ này hợp với nhau góc 120°. Nam châm thứ ba tạo tại M từ trường có B₃ = 5,0 mT, cùng hướng với véc-tơ tổng của B₁ và B₂. Độ lớn cảm ứng từ tổng hợp tại M là bao nhiêu mili-tesla (mT)?",
    "answer": "13",
    "hint": "Tổng của hai véc-tơ bằng nhau hợp góc 120° có độ lớn bằng chính độ lớn của mỗi véc-tơ; sau đó cộng với B₃ vì hai véc-tơ cùng hướng.",
    "explanation": "Bước 1: Cảm ứng từ là đại lượng véc-tơ nên từ trường tổng hợp B = B₁ + B₂ + B₃ (cộng véc-tơ), không cộng đại số độ lớn nếu các véc-tơ không cùng hướng.\nBước 2: Với B₁ = B₂ = 8,0 mT hợp nhau góc 120°: B₁₂² = B₁² + B₂² + 2B₁B₂cos120° = 64 + 64 − 64 = 64 (mT)², nên B₁₂ = 8,0 mT; véc-tơ tổng nằm trên phân giác của góc giữa hai véc-tơ.\nBước 3: B₃ cùng hướng với B₁₂ nên độ lớn cộng đại số: B = 8,0 + 5,0 = 13 mT.\nKiểm tra: B₁₂ = 2B₁cos(120°/2) = 2 × 8,0 × 0,5 = 8,0 mT, khớp với cách tính ở trên.\nLỗi thường gặp: cộng thẳng B₁ + B₂ = 16 mT (chỉ đúng khi hai véc-tơ cùng hướng) hoặc dùng công thức Pi-ta-go như hai véc-tơ vuông góc nhau.\nĐáp số: 13 (mT)"
  },
  {
    "id": "P12X_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lực từ do thành phần từ trường Trái Đất lên dây dẫn",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Tại một nơi, cảm ứng từ của từ trường Trái Đất có độ lớn B = 5,0×10⁻⁵ T, hợp với mặt phẳng nằm ngang góc 37° (hướng xuống dưới) và nằm trong mặt phẳng thẳng đứng chứa hướng Bắc - Nam. Một đoạn dây dẫn thẳng dài 2,0 m nằm ngang theo hướng Đông - Tây mang dòng điện 5,0 A. Lấy sin 37° = 0,6; cos 37° = 0,8. Chỉ xét lực từ do từ trường Trái Đất. Độ lớn thành phần thẳng đứng của lực từ tác dụng lên dây là bao nhiêu mili-niutơn (mN)?",
    "answer": "0,4",
    "hint": "Phân tích B thành thành phần nằm ngang và thành phần thẳng đứng; lực từ do thành phần nằm ngang gây ra có phương vuông góc với cả dây và thành phần đó.",
    "explanation": "Bước 1: Lực từ F = BIℓ sinα. Dây nằm ngang theo hướng Đông - Tây, còn véc-tơ B nằm trong mặt phẳng thẳng đứng Bắc - Nam nên mọi thành phần của B đều vuông góc với dây. Phân tích: B_H = B·cos37° = 5,0×10⁻⁵ × 0,8 = 4,0×10⁻⁵ T (nằm ngang, hướng Bắc - Nam) và B_V = B·sin37° = 3,0×10⁻⁵ T (thẳng đứng).\nBước 2: Thành phần nằm ngang B_H vuông góc với dây nằm ngang nên gây ra lực từ có phương thẳng đứng; thành phần B_V gây ra lực nằm ngang. Do đó lực thẳng đứng là F_V = B_H·I·ℓ = 4,0×10⁻⁵ × 5,0 × 2,0 = 4,0×10⁻⁴ N.\nBước 3: Đổi đơn vị: 4,0×10⁻⁴ N = 0,4 mN.\nKiểm tra: lực nằm ngang = 3,0×10⁻⁵ × 5,0 × 2,0 = 3,0×10⁻⁴ N; hợp lực = √(4² + 3²)×10⁻⁴ = 5,0×10⁻⁴ N = BIℓ (vì B vuông góc với dây), khớp.\nLỗi thường gặp: dùng cả B = 5,0×10⁻⁵ T để tính ra 0,5 mN, hoặc lấy thành phần thẳng đứng B_V mà quên rằng nó cho lực nằm ngang.\nĐáp số: 0,4 (mN)"
  },
  {
    "id": "P12X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh dẫn treo cân bằng trong từ trường thẳng đứng",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Thanh đồng MN dài ℓ = 20 cm, khối lượng m = 16 g, được treo nằm ngang bằng hai sợi dây mảnh, nhẹ, cùng chiều dài. Hệ đặt trong từ trường đều có cảm ứng từ B = 0,20 T hướng thẳng đứng từ dưới lên. Cho dòng điện không đổi I = 3,0 A chạy qua thanh theo chiều từ M đến N; khi cân bằng, hai dây treo lệch khỏi phương thẳng đứng một góc α. Lấy g = 10 m/s², tan 37° = 0,75 và cos 37° = 0,8. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Lực từ tác dụng lên thanh có phương thẳng đứng, hướng lên trên vì từ trường hướng lên.",
      "Lực từ tác dụng lên thanh có độ lớn 0,12 N.",
      "Góc lệch α của dây treo so với phương thẳng đứng xấp xỉ 37°.",
      "Lực căng của mỗi sợi dây treo khi thanh cân bằng là 0,10 N."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "hint": "Vẽ các lực tác dụng lên thanh: trọng lực, lực từ (vuông góc với B và với thanh) và hai lực căng; chiếu lên phương ngang và phương thẳng đứng.",
    "explanation": "Bước 1: Thanh MN nằm ngang chịu trọng lực P = mg (thẳng đứng xuống), lực từ F = BIℓ (vuông góc với B và với thanh) và lực căng của hai dây. Vì B thẳng đứng, thanh nằm ngang nên lực từ F nằm ngang.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì lực từ vuông góc với B; B thẳng đứng nên lực từ có phương nằm ngang (không thể thẳng đứng).\nÝ b) ĐÚNG vì F = BIℓ = 0,20 × 3,0 × 0,20 = 0,12 N.\nÝ c) ĐÚNG vì P = mg = 0,016 × 10 = 0,16 N; tan α = F/P = 0,12/0,16 = 0,75 nên α ≈ 37°.\nÝ d) ĐÚNG vì hai dây giống nhau: 2T·cosα = P nên T = 0,16/(2 × 0,8) = 0,10 N; kiểm tra theo phương ngang 2T·sinα = 2 × 0,10 × 0,6 = 0,12 N = F.\nMẹo: bài thanh treo trong từ trường: vẽ lực, chiếu lên hai phương, tan α = F/P; tổng lực căng bằng √(P² + F²) = 0,20 N, chia cho hai dây."
  },
  {
    "id": "P12X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Lực từ phụ thuộc góc giữa dây dẫn và đường sức từ",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Đoạn dây thẳng dài ℓ = 0,25 m, mang dòng điện I = 4,0 A, được đặt trong từ trường đều có cảm ứng từ B = 0,30 T. Người ta xoay đoạn dây để thay đổi góc α giữa dây và các đường sức từ, rồi đo lực từ theo công thức F = BIℓ sinα. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khi lực từ khác không, nó luôn vuông góc với mặt phẳng chứa đoạn dây và véc-tơ cảm ứng từ.",
      "Khi α = 30°, lực từ tác dụng lên dây là 0,26 N.",
      "Khi α = 0°, lực từ tác dụng lên dây đạt giá trị cực đại.",
      "Để lực từ có độ lớn 0,18 N thì có thể đặt dây sao cho α = 37° (lấy sin 37° = 0,6)."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Lực từ cực đại khi dây vuông góc với đường sức. Hãy so sánh lực cần tìm với giá trị cực đại để suy ra sinα.",
    "explanation": "Bước 1: Lực từ F = BIℓ sinα, trong đó α là góc giữa đoạn dây (chiều dòng điện) và véc-tơ B; F có phương vuông góc với cả dây lẫn B (quy tắc bàn tay trái). Lực cực đại F_max = BIℓ = 0,30 × 4,0 × 0,25 = 0,30 N khi α = 90°.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì theo quy tắc bàn tay trái, lực từ vuông góc với mặt phẳng chứa dây và B (khi lực khác không).\nÝ b) SAI vì F = 0,30 × sin30° = 0,15 N, không phải 0,26 N (0,26 N ứng với sin60° ≈ 0,87).\nÝ c) SAI vì khi α = 0° (dây song song với đường sức) sin0° = 0 nên F = 0, lực từ nhỏ nhất chứ không lớn nhất.\nÝ d) ĐÚNG vì F = 0,18 N thì sinα = 0,18/0,30 = 0,6, tức α ≈ 37° (hoặc 143°), nên có thể đặt dây ở α = 37°.\nMẹo: nhớ F tỉ lệ với sinα: song song thì bằng 0, vuông góc thì cực đại; so sánh với F_max để suy ra sinα."
  },
  {
    "id": "P12X_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh trượt đều trên ray nằm ngang có ma sát",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Thanh kim loại MN dài 25 cm, khối lượng 40 g, đặt vuông góc với hai ray kim loại nằm ngang. Hệ số ma sát trượt giữa thanh và ray là 0,20. Hệ đặt trong từ trường đều có cảm ứng từ B = 0,40 T, hướng thẳng đứng. Cho dòng điện chạy qua thanh thì thanh trượt đều trên ray. Lấy g = 10 m/s². Cường độ dòng điện qua thanh là bao nhiêu ampe (A)?",
    "answer": "0,8",
    "hint": "Thanh trượt đều nên lực từ (nằm ngang) cân bằng với lực ma sát trượt; chú ý đổi khối lượng sang kg và chiều dài sang mét.",
    "explanation": "Bước 1: Thanh trượt đều nên hợp lực bằng 0: lực từ cân bằng với lực ma sát trượt. Vì B thẳng đứng và thanh nằm ngang nên lực từ nằm ngang, F = BIℓ (sin90° = 1). Phản lực của ray N = mg nên lực ma sát F_ms = μmg.\nBước 2: BIℓ = μmg suy ra I = μmg/(Bℓ) = 0,20 × 0,040 × 10/(0,40 × 0,25) = 0,080/0,10.\nBước 3: I = 0,8 A.\nKiểm tra: lực từ = 0,40 × 0,8 × 0,25 = 0,080 N bằng lực ma sát 0,20 × 0,040 × 10 = 0,080 N.\nLỗi thường gặp: để nguyên khối lượng 40 g thay vì đổi ra 0,040 kg; quên đổi 25 cm thành 0,25 m; hoặc bỏ qua ma sát mà cho lực từ bằng trọng lực.\nĐáp số: 0,8 (A)"
  },
  {
    "id": "P12X_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Lực từ và lực đàn hồi của lò xo",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Thanh kim loại MN dài 20 cm, khối lượng 20 g, được treo nằm ngang bằng hai lò xo nhẹ giống nhau, mỗi lò xo có độ cứng 20 N/m. Thanh đặt trong từ trường đều có cảm ứng từ B = 0,50 T, hướng nằm ngang và vuông góc với thanh. Khi chưa có dòng điện, thanh cân bằng. Cho dòng điện 1,0 A chạy qua thanh sao cho lực từ hướng thẳng đứng xuống dưới. Khi thanh cân bằng trở lại, hai lò xo giãn thêm bao nhiêu milimét (mm) so với lúc đầu?",
    "answer": "2,5",
    "hint": "Trọng lực đã được cân bằng ở trạng thái đầu; độ tăng lực đàn hồi của hệ hai lò xo đúng bằng lực từ. Hai lò xo cùng đỡ thanh nên độ cứng tương đương là tổng hai độ cứng.",
    "explanation": "Bước 1: Chuyển từ trạng thái cân bằng ban đầu sang trạng thái có lực từ F hướng xuống, lực đàn hồi tổng cộng tăng thêm đúng bằng F (trọng lực không đổi nên bị khử khi so sánh hai trạng thái). F = BIℓ = 0,50 × 1,0 × 0,20 = 0,10 N.\nBước 2: Hai lò xo giống nhau cùng đỡ thanh có độ cứng tương đương k = 2 × 20 = 40 N/m. Độ giãn thêm Δℓ = F/k = 0,10/40 = 2,5×10⁻³ m.\nBước 3: Đổi đơn vị: 2,5×10⁻³ m = 2,5 mm.\nKiểm tra: mỗi lò xo chịu thêm 0,05 N nên giãn thêm 0,05/20 = 2,5×10⁻³ m, khớp.\nLỗi thường gặp: dùng k = 20 N/m cho cả hệ (cho 5 mm) hoặc cộng khối lượng thanh vào lực (khối lượng 20 g là dữ kiện thừa vì đã được cân bằng ở trạng thái đầu).\nĐáp số: 2,5 (mm)"
  },
  {
    "id": "P12X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chuyển động của hạt α trong từ trường đều",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hạt α (điện tích q = +3,2×10⁻¹⁹ C, khối lượng m = 6,64×10⁻²⁷ kg) bay với tốc độ v = 2,4×10⁶ m/s vào từ trường đều có cảm ứng từ B = 0,50 T theo phương vuông góc với các đường sức từ. Bỏ qua trọng lực. Cho proton có điện tích +1,6×10⁻¹⁹ C và khối lượng 1,67×10⁻²⁷ kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Lực Lorentz luôn vuông góc với vận tốc nên không sinh công, động năng của hạt α không đổi.",
      "Bán kính quỹ đạo tròn của hạt α xấp xỉ 10 cm.",
      "Nếu tăng tốc độ ban đầu của hạt α lên gấp đôi (vẫn vuông góc với B) thì chu kì quay của hạt cũng tăng gấp đôi.",
      "Nếu thay hạt α bằng một proton có cùng tốc độ bay vào cùng từ trường thì bán kính quỹ đạo của proton xấp xỉ gấp đôi bán kính quỹ đạo của hạt α."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Lực Lorentz đóng vai trò lực hướng tâm: r = mv/(|q|B). Hãy xem chu kì T = 2πm/(|q|B) phụ thuộc những đại lượng nào.",
    "explanation": "Bước 1: Hạt mang điện q bay vuông góc vào từ trường đều chịu lực Lorentz f = |q|vB vuông góc với v, đóng vai trò lực hướng tâm: |q|vB = mv²/r nên r = mv/(|q|B), chu kì T = 2πm/(|q|B).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì lực Lorentz luôn vuông góc với vận tốc nên không sinh công; tốc độ và động năng của hạt không đổi.\nÝ b) ĐÚNG vì r = 6,64×10⁻²⁷ × 2,4×10⁶/(3,2×10⁻¹⁹ × 0,50) = 0,0996 m ≈ 10 cm.\nÝ c) SAI vì T = 2πm/(|q|B) không phụ thuộc tốc độ v: tăng v gấp đôi thì bán kính tăng gấp đôi nhưng chu kì không đổi (T ≈ 2,6×10⁻⁷ s).\nÝ d) SAI vì r_p = 1,67×10⁻²⁷ × 2,4×10⁶/(1,6×10⁻¹⁹ × 0,50) ≈ 0,050 m = 5,0 cm, xấp xỉ bằng một nửa bán kính hạt α (tỉ số r_α/r_p = (m_α/m_p)(q_p/q_α) ≈ 3,98 × 0,5 ≈ 2), chứ không gấp đôi.\nMẹo: r tỉ lệ với m·v/(|q|B) còn T chỉ phụ thuộc m/|q| và B."
  },
  {
    "id": "P12X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Máy phổ khối tách hai đồng vị carbon",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong một máy phổ khối, các ion ¹²C⁺ và ¹⁴C⁺ (mỗi ion mang điện tích +e = +1,6×10⁻¹⁹ C) được tăng tốc từ trạng thái nghỉ qua hiệu điện thế U = 1000 V rồi bay vuông góc vào từ trường đều B = 0,20 T. Sau nửa vòng tròn, các ion đập vào tấm thu. Coi khối lượng ion bằng số khối nhân với u, với u = 1,66×10⁻²⁷ kg. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Động năng của mỗi ion khi bắt đầu bay vào từ trường bằng 1,6×10⁻¹⁶ J.",
      "Hai ion bay vào từ trường với cùng tốc độ vì được tăng tốc bởi cùng hiệu điện thế.",
      "Bán kính quỹ đạo của ion ¹²C⁺ xấp xỉ 7,9 cm.",
      "Khoảng cách giữa hai điểm mà hai loại ion đập vào tấm thu xấp xỉ 0,63 cm."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Công của điện trường bằng độ tăng động năng. Từ đó tính tốc độ rồi bán kính; điểm chạm cách điểm vào một đoạn bằng đường kính quỹ đạo.",
    "explanation": "Bước 1: Ion được tăng tốc: |q|U = ½mv² nên v = √(2|q|U/m); trong từ trường r = mv/(|q|B) = (1/B)·√(2mU/|q|). Khối lượng ion: m₁₂ = 12 × 1,66×10⁻²⁷ = 1,992×10⁻²⁶ kg và m₁₄ = 14 × 1,66×10⁻²⁷ = 2,324×10⁻²⁶ kg.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì động năng W = |q|U = 1,6×10⁻¹⁹ × 1000 = 1,6×10⁻¹⁶ J (như nhau với mọi ion cùng điện tích).\nÝ b) SAI vì cùng động năng nhưng khác khối lượng nên v = √(2W/m) khác nhau: v₁₂ ≈ 1,27×10⁵ m/s, v₁₄ ≈ 1,17×10⁵ m/s.\nÝ c) ĐÚNG vì r₁₂ = √(2 × 1,992×10⁻²⁶ × 1000/1,6×10⁻¹⁹)/0,20 = 0,01578/0,20 ≈ 0,0789 m ≈ 7,9 cm.\nÝ d) SAI vì r₁₄ = r₁₂ × √(14/12) ≈ 8,52 cm; mỗi ion đi nửa vòng nên điểm chạm cách điểm vào đúng bằng đường kính 2r; khoảng cách giữa hai điểm chạm là 2(r₁₄ − r₁₂) ≈ 1,26 cm, không phải 0,63 cm (0,63 cm chỉ là hiệu hai bán kính).\nMẹo: trong máy phổ khối r tỉ lệ với √m; khoảng cách giữa các vết chạm là hiệu hai đường kính."
  },
  {
    "id": "P12X_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Động năng của proton trong máy gia tốc xiclôtron",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong một máy gia tốc xiclôtron, proton chuyển động tròn trong từ trường đều B = 1,0 T và ra khỏi máy ở quỹ đạo có bán kính R = 0,50 m. Cho khối lượng proton 1,67×10⁻²⁷ kg, điện tích 1,6×10⁻¹⁹ C, 1 MeV = 1,6×10⁻¹³ J. Bỏ qua hiệu ứng tương đối tính. Động năng của proton khi ra khỏi máy là bao nhiêu MeV? (làm tròn đến hàng đơn vị)",
    "answer": "12",
    "hint": "Lực Lorentz là lực hướng tâm nên tốc độ liên hệ với bán kính qua v = eBR/m; sau đó tính động năng rồi đổi từ jun sang MeV.",
    "explanation": "Bước 1: Proton chuyển động tròn trong từ trường nên lực Lorentz là lực hướng tâm: eBv = mv²/R suy ra v = eBR/m.\nBước 2: Động năng K = ½mv² = (eBR)²/(2m) = (1,6×10⁻¹⁹ × 1,0 × 0,50)²/(2 × 1,67×10⁻²⁷) = 6,4×10⁻³⁹/3,34×10⁻²⁷ ≈ 1,916×10⁻¹² J.\nBước 3: Đổi sang MeV: 1,916×10⁻¹²/1,6×10⁻¹³ ≈ 11,98 MeV, làm tròn đến hàng đơn vị được 12 MeV.\nKiểm tra: v = eBR/m = 8×10⁻²⁰/1,67×10⁻²⁷ ≈ 4,79×10⁷ m/s (khoảng 0,16c, vẫn dùng được công thức cổ điển) và ½mv² ≈ 1,92×10⁻¹² J, khớp.\nLỗi thường gặp: quên bình phương (eBR), dùng đường kính thay cho bán kính, hoặc quên đổi jun sang MeV.\nĐáp số: 12 (MeV)"
  },
  {
    "id": "P12X_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bước xoắn của quỹ đạo xoắn ốc của electron trong từ trường",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một electron bay vào từ trường đều có cảm ứng từ B = 1,0×10⁻³ T với vận tốc v = 6,0×10⁶ m/s hợp với các đường sức từ một góc 60°. Electron chuyển động theo quỹ đạo xoắn ốc. Khoảng cách giữa hai vòng liên tiếp của quỹ đạo (bước xoắn, đo dọc theo đường sức từ) là bao nhiêu xentimét (cm)? Cho m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C; làm tròn đến hàng phần mười.",
    "answer": "10,7",
    "hint": "Phân tích vận tốc thành thành phần dọc đường sức (không đổi) và thành phần vuông góc (gây chuyển động tròn); bước xoắn bằng thành phần dọc nhân với chu kì quay.",
    "explanation": "Bước 1: Phân tích v thành v∥ = v·cosθ (dọc theo đường sức, không đổi) và v⊥ = v·sinθ (vuông góc, gây ra chuyển động tròn). Bước xoắn h = v∥ × T, với chu kì quay T = 2πm/(eB) (không phụ thuộc v⊥).\nBước 2: T = 2π × 9,1×10⁻³¹/(1,6×10⁻¹⁹ × 1,0×10⁻³) ≈ 3,574×10⁻⁸ s; v∥ = 6,0×10⁶ × cos60° = 3,0×10⁶ m/s.\nBước 3: h = 3,0×10⁶ × 3,574×10⁻⁸ ≈ 0,1072 m ≈ 10,7 cm.\nKiểm tra: bán kính r = mv⊥/(eB) = 9,1×10⁻³¹ × 5,196×10⁶/(1,6×10⁻²²) ≈ 2,96 cm; chu vi quỹ đạo 2πr ≈ 18,6 cm và v⊥T = 5,196×10⁶ × 3,574×10⁻⁸ ≈ 18,6 cm, khớp chu kì.\nLỗi thường gặp: dùng v·sinθ thay cho v·cosθ (cho 18,6 cm) hoặc dùng toàn bộ tốc độ v.\nĐáp số: 10,7 (cm)"
  },
  {
    "id": "P12X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường của dòng điện thẳng dài qua bảng số liệu",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một dây dẫn thẳng, rất dài, mang dòng điện không đổi I, đặt trong không khí. Dùng cảm biến từ đo cảm ứng từ B tại các điểm cách dây một khoảng r, thu được bảng số liệu: r (cm) lần lượt là 2,0; 4,0; 5,0; 10,0 và B (μT) tương ứng là 100; 50; 40; 20. Cho μ₀ = 4π×10⁻⁷ T·m/A (tức là trong hệ SI, B = 2×10⁻⁷·I/r). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tích B·r có giá trị không đổi, bằng 2×10⁻⁶ T·m, nên B tỉ lệ nghịch với r.",
      "Cường độ dòng điện trong dây là 10 A.",
      "Nếu tăng dòng điện lên 15 A thì tại điểm cách dây 4,0 cm cảm ứng từ là 75 μT.",
      "Đồ thị biểu diễn B theo r là một đường thẳng đi qua gốc tọa độ."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "hint": "Hãy nhân B với r ở từng hàng của bảng và so sánh các tích; sau đó dùng B = 2×10⁻⁷·I/r để suy ra I.",
    "explanation": "Bước 1: Cảm ứng từ của dòng điện thẳng dài: B = 2×10⁻⁷·I/r (SI), nghĩa là B·r = 2×10⁻⁷·I không đổi nếu I không đổi.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì B·r: 100×10⁻⁶ × 0,020 = 2×10⁻⁶; 50×10⁻⁶ × 0,040 = 2×10⁻⁶; 40×10⁻⁶ × 0,050 = 2×10⁻⁶; 20×10⁻⁶ × 0,10 = 2×10⁻⁶ (T·m), nên B tỉ lệ nghịch với r.\nÝ b) ĐÚNG vì I = B·r/(2×10⁻⁷) = 2×10⁻⁶/(2×10⁻⁷) = 10 A.\nÝ c) ĐÚNG vì B = 2×10⁻⁷ × 15/0,040 = 7,5×10⁻⁵ T = 75 μT.\nÝ d) SAI vì B tỉ lệ nghịch với r nên đồ thị B theo r là đường hypebol (cong), không phải đường thẳng; đồ thị B theo 1/r mới là đường thẳng đi qua gốc tọa độ.\nMẹo: gặp bảng số liệu, hãy tính tích hoặc thương hai đại lượng để nhận ra quy luật tỉ lệ thuận hay tỉ lệ nghịch."
  },
  {
    "id": "P12X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường trong lòng ống dây dài",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một ống dây thẳng dài ℓ = 40 cm, gồm N = 800 vòng dây, không có lõi, đặt trong không khí. Cho dòng điện không đổi I = 2,5 A chạy qua ống dây. Cho μ₀ = 4π×10⁻⁷ T·m/A. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Chiều của từ trường trong lòng ống dây được xác định bằng quy tắc bàn tay trái.",
      "Cảm ứng từ trong lòng ống dây xấp xỉ 6,3×10⁻³ T.",
      "Nếu kéo giãn ống dây đến chiều dài 80 cm (giữ nguyên số vòng và dòng điện) thì cảm ứng từ trong lòng ống dây tăng gấp đôi.",
      "Nếu giảm dòng điện xuống còn 1,0 A (giữ nguyên các đại lượng khác) thì cảm ứng từ trong lòng ống dây xấp xỉ 2,5×10⁻³ T."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính số vòng trên mỗi mét n = N/ℓ rồi dùng B = μ₀nI; xét xem B thay đổi thế nào khi ℓ hoặc I thay đổi.",
    "explanation": "Bước 1: Trong lòng ống dây dài, B = μ₀·(N/ℓ)·I; chiều của B xác định bằng quy tắc nắm tay phải (bốn ngón theo chiều dòng điện, ngón cái choãi ra chỉ chiều đường sức trong lòng ống). Số vòng trên mét: n = 800/0,40 = 2000 vòng/m.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì quy tắc bàn tay trái dùng để xác định chiều lực từ; chiều từ trường trong ống dây dùng quy tắc nắm tay phải.\nÝ b) ĐÚNG vì B = 4π×10⁻⁷ × 2000 × 2,5 ≈ 6,28×10⁻³ T ≈ 6,3×10⁻³ T.\nÝ c) SAI vì B tỉ lệ nghịch với ℓ khi N và I không đổi: ℓ tăng gấp đôi (80 cm) thì n giảm một nửa nên B giảm còn khoảng 3,1×10⁻³ T.\nÝ d) ĐÚNG vì B tỉ lệ thuận với I: khi I = 1,0 A thì B = 6,28×10⁻³ × (1,0/2,5) ≈ 2,5×10⁻³ T.\nMẹo: B = μ₀nI chỉ phụ thuộc số vòng trên một mét và cường độ dòng điện, không phụ thuộc đường kính ống dây."
  },
  {
    "id": "P12X_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điểm có cảm ứng từ tổng hợp bằng không của hai dòng điện ngược chiều",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Hai dây dẫn thẳng, rất dài, song song, cách nhau 8,0 cm trong không khí, mang hai dòng điện ngược chiều có cường độ I₁ = 9,0 A và I₂ = 6,0 A. Trong mặt phẳng chứa hai dây có một điểm M mà tại đó cảm ứng từ tổng hợp bằng không. Điểm M cách dây mang dòng điện I₂ bao nhiêu xentimét (cm)?",
    "answer": "16",
    "hint": "Xét xem hai véc-tơ cảm ứng từ cùng hướng ở vùng nào của mặt phẳng; điểm triệt tiêu nằm ngoài đoạn nối hai dây, ở phía gần dòng điện nhỏ hơn, và khi đó độ lớn hai cảm ứng từ bằng nhau.",
    "explanation": "Bước 1: Hai dòng điện ngược chiều: ở giữa hai dây, các véc-tơ B₁ và B₂ cùng hướng nên không thể triệt tiêu; B tổng hợp chỉ bằng 0 ở ngoài đoạn nối hai dây, phía gần dòng điện nhỏ hơn (I₂), để hai véc-tơ ngược hướng và bằng nhau về độ lớn.\nBước 2: Gọi x là khoảng cách từ M đến dây I₂ thì M cách dây I₁ là x + 8 (cm). Điều kiện B₁ = B₂ cho 2×10⁻⁷·I₁/(x + 8) = 2×10⁻⁷·I₂/x, tức 9,0/(x + 8) = 6,0/x, suy ra 9x = 6x + 48.\nBước 3: 3x = 48 nên x = 16 cm.\nKiểm tra: M cách dây I₁ là 24 cm: I₁/24 = 9/24 = 0,375 và I₂/16 = 6/16 = 0,375 (A/cm), hai cảm ứng từ bằng nhau và ngược hướng.\nLỗi thường gặp: đặt M ở giữa hai dây (khi đó hai véc-tơ cộng nhau) hoặc đặt M gần dây có dòng điện lớn hơn.\nĐáp số: 16 (cm)"
  },
  {
    "id": "P12X_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Từ trường trong ống dây quấn một lớp dây sát nhau",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một ống dây dài được quấn một lớp dây đồng sát nhau; đường kính dây kể cả lớp cách điện là 0,40 mm. Cho dòng điện 1,5 A chạy qua ống dây (không lõi, đặt trong không khí). Lấy μ₀ = 4π×10⁻⁷ T·m/A. Cảm ứng từ trong lòng ống dây là bao nhiêu mili-tesla (mT)? (làm tròn đến hàng phần mười)",
    "answer": "4,7",
    "hint": "Các vòng quấn sát nhau nên mỗi vòng chiếm bề rộng bằng đường kính dây; từ đó suy ra số vòng trên mỗi mét chiều dài của ống.",
    "explanation": "Bước 1: Dây quấn sát một lớp nên mỗi vòng chiếm bề rộng bằng đường kính dây d = 0,40 mm = 4,0×10⁻⁴ m; số vòng trên mỗi mét là n = 1/d = 2500 vòng/m.\nBước 2: B = μ₀nI = 4π×10⁻⁷ × 2500 × 1,5 ≈ 4,712×10⁻³ T.\nBước 3: Đổi sang mili-tesla: 4,712×10⁻³ T ≈ 4,7 mT.\nKiểm tra: n·I = 3750 A/m; B = 1,2566×10⁻⁶ × 3750 ≈ 4,71×10⁻³ T, khớp.\nLỗi thường gặp: đổi nhầm 0,40 mm thành 0,40×10⁻² m, lấy n = d thay vì n = 1/d, hoặc quên đổi tesla sang mili-tesla.\nĐáp số: 4,7 (mT)"
  },
  {
    "id": "P12X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động cảm ứng trong cuộn dây khi B biến thiên theo từng giai đoạn",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cuộn dây gồm N = 100 vòng, diện tích mỗi vòng S = 20 cm², được đặt sao cho các đường sức từ vuông góc với mặt phẳng các vòng dây. Cảm ứng từ B của từ trường biến thiên theo thời gian như sau: từ 0 đến 0,20 s, B tăng đều từ 0 đến 0,50 T; từ 0,20 s đến 0,50 s, B không đổi và bằng 0,50 T; từ 0,50 s đến 0,60 s, B giảm đều từ 0,50 T về 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong khoảng từ 0 đến 0,20 s, độ lớn suất điện động cảm ứng trong cuộn dây là 0,50 V.",
      "Trong khoảng từ 0,20 s đến 0,50 s, B lớn nhất nên suất điện động cảm ứng trong cuộn dây có độ lớn lớn nhất.",
      "Trong khoảng từ 0,50 s đến 0,60 s, độ lớn suất điện động cảm ứng gấp đôi so với khoảng từ 0 đến 0,20 s.",
      "Dòng điện cảm ứng trong cuộn dây (nếu mạch kín) ở khoảng 0 - 0,20 s và ở khoảng 0,50 s - 0,60 s có cùng chiều."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Độ lớn suất điện động tỉ lệ với tốc độ biến thiên của từ thông (độ dốc của đồ thị), không phụ thuộc giá trị lớn hay nhỏ của B; chiều dòng điện xét theo định luật Lenz.",
    "explanation": "Bước 1: Từ thông qua mỗi vòng Φ = BS (B vuông góc mặt vòng dây), với S = 20 cm² = 2,0×10⁻³ m². Suất điện động cảm ứng trong cuộn dây có độ lớn |e| = N·|ΔΦ|/Δt = N·S·|ΔB|/Δt; chiều dòng điện xác định theo định luật Lenz.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khoảng 0 - 0,20 s: |e| = 100 × 2,0×10⁻³ × 0,50/0,20 = 0,50 V.\nÝ b) SAI vì khoảng 0,20 - 0,50 s: B không đổi nên ΔΦ = 0 và |e| = 0; suất điện động phụ thuộc tốc độ biến thiên của từ thông chứ không phụ thuộc giá trị lớn của B.\nÝ c) ĐÚNG vì khoảng 0,50 - 0,60 s: |e| = 100 × 2,0×10⁻³ × 0,50/0,10 = 1,0 V, gấp đôi 0,50 V do thời gian biến thiên chỉ bằng một nửa.\nÝ d) SAI vì giai đoạn đầu từ thông tăng nên dòng cảm ứng sinh ra từ trường ngược chiều từ trường ngoài; giai đoạn cuối từ thông giảm nên dòng cảm ứng sinh ra từ trường cùng chiều từ trường ngoài, hai dòng điện này ngược chiều nhau.\nMẹo: suất điện động cảm ứng tỉ lệ với độ dốc của đồ thị Φ(t) hoặc B(t); đoạn nằm ngang thì e = 0."
  },
  {
    "id": "P12X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khung dây quay từ vị trí vuông góc với đường sức: từ thông, suất điện động, điện lượng",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Khung dây dẫn phẳng hình chữ nhật kích thước 25 cm × 20 cm, gồm 20 vòng, điện trở tổng cộng R = 2,0 Ω, đặt trong từ trường đều B = 0,40 T. Ban đầu mặt phẳng khung vuông góc với các đường sức từ. Trong khoảng thời gian 0,10 s, khung được quay đều quanh một trục nằm trong mặt phẳng khung đến vị trí mà mặt phẳng khung hợp với các đường sức từ góc 30°. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Lúc đầu, từ thông qua mỗi vòng dây bằng 2,0×10⁻² Wb.",
      "Ở vị trí cuối, từ thông qua mỗi vòng dây bằng 1,7×10⁻² Wb.",
      "Cường độ dòng điện cảm ứng trung bình trong khung trong quá trình quay là 0,50 A.",
      "Điện lượng chuyển qua khung trong quá trình quay là 0,10 C và không phụ thuộc vào thời gian quay."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Chú ý góc giữa pháp tuyến của khung và véc-tơ B (không phải góc giữa mặt phẳng khung và đường sức); điện lượng cảm ứng chỉ phụ thuộc độ biến thiên từ thông và điện trở.",
    "explanation": "Bước 1: Từ thông qua mỗi vòng Φ = BS·cosα với α là góc giữa pháp tuyến khung và B; S = 0,25 × 0,20 = 0,050 m². Suất điện động trung bình |e| = N|ΔΦ|/Δt, cường độ I = |e|/R, điện lượng q = I·Δt = N|ΔΦ|/R.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ban đầu pháp tuyến song song với B (α = 0): Φ₁ = 0,40 × 0,050 = 2,0×10⁻² Wb.\nÝ b) SAI vì ở vị trí cuối, mặt phẳng khung hợp đường sức góc 30° nên pháp tuyến hợp với B góc 60°: Φ₂ = 0,40 × 0,050 × cos60° = 1,0×10⁻² Wb (giá trị 1,7×10⁻² Wb là kết quả khi nhầm dùng cos30°).\nÝ c) SAI vì |e| = 20 × (2,0 − 1,0)×10⁻²/0,10 = 2,0 V nên I = 2,0/2,0 = 1,0 A, không phải 0,50 A.\nÝ d) ĐÚNG vì q = N|ΔΦ|/R = 20 × 1,0×10⁻²/2,0 = 0,10 C; điện lượng chỉ phụ thuộc độ biến thiên từ thông và điện trở, không phụ thuộc thời gian quay.\nMẹo: ‘mặt phẳng hợp đường sức góc β’ thì pháp tuyến hợp với B góc (90° − β); điện lượng cảm ứng q = N|ΔΦ|/R."
  },
  {
    "id": "P12X_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhiệt lượng tỏa ra trong cuộn dây khi cảm ứng từ giảm về không",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cuộn dây gồm 100 vòng, mỗi vòng là hình tròn bán kính 4,0 cm, điện trở tổng cộng 4,0 Ω, mạch kín và được đặt sao cho các đường sức từ vuông góc với mặt phẳng các vòng dây. Cảm ứng từ giảm đều từ 0,80 T về 0 trong 0,050 s. Nhiệt lượng tỏa ra trong cuộn dây trong thời gian đó là bao nhiêu jun (J)? (làm tròn đến hàng phần trăm)",
    "answer": "0,81",
    "hint": "Tính diện tích vòng tròn, suất điện động cảm ứng của cả cuộn dây, cường độ dòng điện rồi dùng công thức nhiệt lượng Q = e²t/R.",
    "explanation": "Bước 1: Diện tích mỗi vòng S = πr² = π × (0,040)² ≈ 5,03×10⁻³ m². Độ biến thiên từ thông của cả cuộn: N·ΔΦ = N·S·ΔB = 100 × 5,03×10⁻³ × 0,80 ≈ 0,402 Wb.\nBước 2: Suất điện động |e| = N·ΔΦ/Δt = 0,402/0,050 ≈ 8,04 V; cường độ I = e/R = 8,04/4,0 ≈ 2,01 A.\nBước 3: Nhiệt lượng Q = e²·t/R = 8,04² × 0,050/4,0 ≈ 0,81 J.\nKiểm tra: P = I²R = 2,01² × 4,0 ≈ 16,2 W; Q = P·t = 16,2 × 0,050 ≈ 0,81 J, khớp.\nLỗi thường gặp: dùng đường kính thay cho bán kính (cho kết quả lớn gấp 16 lần), quên nhân số vòng N, hoặc quên thời gian 0,050 s trong công thức nhiệt lượng.\nĐáp số: 0,81 (J)"
  },
  {
    "id": "P12X_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định số vòng dây từ cường độ dòng điện cảm ứng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cuộn dây gồm N vòng, điện trở tổng của mạch kín là 12 Ω. Từ thông qua mỗi vòng dây tăng đều từ 0 đến 6,0 mWb trong 0,030 s, khi đó cường độ dòng điện cảm ứng trong mạch là 5,0 A. Số vòng dây N là bao nhiêu?",
    "answer": "300",
    "hint": "Dùng định luật Ôm để tìm suất điện động cảm ứng, rồi so sánh với e = N·ΔΦ/Δt; nhớ đổi mWb sang Wb.",
    "explanation": "Bước 1: Cường độ dòng điện cảm ứng I = e/R nên suất điện động cảm ứng e = I·R = 5,0 × 12 = 60 V.\nBước 2: Từ thông qua mỗi vòng tăng đều nên tốc độ biến thiên ΔΦ/Δt = 6,0×10⁻³/0,030 = 0,20 Wb/s. Suất điện động của cuộn dây gồm N vòng là e = N·ΔΦ/Δt.\nBước 3: N = e/(ΔΦ/Δt) = 60/0,20 = 300 vòng.\nKiểm tra: e = 300 × 0,20 = 60 V, I = 60/12 = 5,0 A, khớp với đề bài.\nLỗi thường gặp: coi 6,0 mWb là 6,0 Wb (quên đổi 10⁻³), hoặc quên nhân số vòng N nên coi e = ΔΦ/Δt = 0,20 V.\nĐáp số: 300 (vòng)"
  },
  {
    "id": "P12X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động của khung dây quay đều trong từ trường",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một khung dây dẫn phẳng gồm N = 100 vòng, diện tích mỗi vòng S = 60 cm², quay đều với tốc độ 50 vòng/giây quanh một trục nằm trong mặt phẳng khung và vuông góc với các đường sức của từ trường đều B = 0,20 T. Lấy π = 3,14. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Suất điện động cảm ứng cực đại trong khung xấp xỉ 37,7 V.",
      "Suất điện động hiệu dụng trong khung xấp xỉ 26,7 V.",
      "Suất điện động cảm ứng có độ lớn cực đại tại thời điểm mặt phẳng khung vuông góc với các đường sức từ.",
      "Nếu tăng tốc độ quay lên gấp đôi (các đại lượng khác không đổi) thì suất điện động cực đại tăng gấp 4 lần."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Suất điện động cực đại E₀ = NBSω với ω = 2π nhân tốc độ quay (vòng/giây); giá trị hiệu dụng bằng E₀ chia căn hai.",
    "explanation": "Bước 1: Khung quay đều: Φ = NBS·cos(ωt), e = NBSω·sin(ωt) nên E₀ = NBSω và E = E₀/√2. Tốc độ 50 vòng/s nên ω = 2π × 50 = 100π ≈ 314 rad/s; S = 60 cm² = 6,0×10⁻³ m².\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì E₀ = 100 × 0,20 × 6,0×10⁻³ × 314 ≈ 37,7 V.\nÝ b) ĐÚNG vì E = E₀/√2 ≈ 37,7/1,414 ≈ 26,7 V.\nÝ c) SAI vì e = −dΦ/dt cực đại khi Φ biến thiên nhanh nhất, tức là khi mặt phẳng khung song song với đường sức từ (Φ = 0); khi khung vuông góc với đường sức thì Φ cực đại còn e = 0.\nÝ d) SAI vì E₀ = NBSω tỉ lệ thuận với ω nên tăng tốc độ quay gấp đôi thì E₀ chỉ tăng gấp 2 lần (không phải 4 lần).\nMẹo: nhớ cặp ‘Φ cực đại ⇔ e = 0’ và ‘Φ = 0 ⇔ |e| cực đại’."
  },
  {
    "id": "P12X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh dẫn trượt trên ray: suất điện động, chiều dòng điện cảm ứng và lực cản từ",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Hai ray kim loại song song nằm trong mặt phẳng hình vẽ (một ray ở phía trên, một ray ở phía dưới), cách nhau ℓ = 50 cm, nối với nhau ở đầu bên trái bằng điện trở R = 0,50 Ω. Thanh dẫn MN (M ở ray trên, N ở ray dưới) vuông góc với hai ray, trượt đều sang phải với tốc độ v = 2,0 m/s. Từ trường đều có B = 0,40 T, vuông góc với mặt phẳng hình vẽ và hướng ra phía người quan sát. Bỏ qua điện trở của thanh và ray, bỏ qua ma sát. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Suất điện động cảm ứng trong thanh MN có độ lớn 0,80 V.",
      "Dòng điện cảm ứng trong mạch kín có chiều cùng chiều quay của kim đồng hồ (nhìn từ phía người quan sát).",
      "Lực từ tác dụng lên thanh MN có độ lớn 0,16 N và hướng sang phải, cùng chiều chuyển động của thanh.",
      "Để thanh chuyển động đều, ngoại lực kéo thanh phải có công suất bằng công suất điện 0,32 W."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Dùng e = Bℓv để tìm suất điện động; chiều dòng điện xét theo định luật Lenz (từ thông hướng ra đang tăng); lực từ do dòng cảm ứng luôn cản trở chuyển động.",
    "explanation": "Bước 1: Thanh dẫn chuyển động cắt các đường sức: |e| = Bℓv; I = e/R; lực từ F = BIℓ luôn cản trở chuyển động (định luật Lenz); công suất điện P = e·I = e²/R.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì |e| = Bℓv = 0,40 × 0,50 × 2,0 = 0,40 V (không phải 0,80 V).\nÝ b) ĐÚNG vì B hướng ra và diện tích mạch tăng nên từ thông hướng ra tăng; theo định luật Lenz từ trường cảm ứng trong mạch hướng vào trang nên dòng cảm ứng cùng chiều kim đồng hồ (trong thanh dòng điện chạy từ M xuống N, kiểm tra bằng quy tắc bàn tay phải).\nÝ c) SAI vì I = 0,40/0,50 = 0,80 A, F = BIℓ = 0,40 × 0,80 × 0,50 = 0,16 N có độ lớn đúng nhưng hướng sang trái, ngược chiều chuyển động (lực cản), không cùng chiều.\nÝ d) ĐÚNG vì thanh chuyển động đều nên F_kéo = F_từ = 0,16 N; P_kéo = F·v = 0,16 × 2,0 = 0,32 W, bằng công suất điện e·I = 0,40 × 0,80 = 0,32 W.\nMẹo: lực từ do dòng cảm ứng luôn cản trở chuyển động sinh ra nó; công cơ học của ngoại lực chuyển hoàn toàn thành điện năng."
  },
  {
    "id": "P12X_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công suất tỏa nhiệt trong mạch có thanh dẫn trượt có điện trở trong",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Thanh dẫn MN dài 0,50 m, điện trở r = 0,20 Ω, trượt đều với tốc độ 6,0 m/s trên hai ray kim loại song song nằm ngang (điện trở ray không đáng kể). Hai ray nối với điện trở R = 0,80 Ω. Từ trường đều B = 0,40 T hướng thẳng đứng, vuông góc với mặt phẳng ray. Công suất tỏa nhiệt trên điện trở R là bao nhiêu oát (W)? (làm tròn đến hàng phần trăm)",
    "answer": "1,15",
    "hint": "Thanh đóng vai trò nguồn điện có suất điện động e = Bℓv và điện trở trong r; tính cường độ dòng điện trong mạch rồi công suất trên R.",
    "explanation": "Bước 1: Suất điện động của thanh: e = Bℓv = 0,40 × 0,50 × 6,0 = 1,2 V. Mạch kín gồm thanh (r = 0,20 Ω) và R = 0,80 Ω mắc nối tiếp nên điện trở toàn mạch là 1,0 Ω.\nBước 2: Cường độ dòng điện I = e/(R + r) = 1,2/1,0 = 1,2 A.\nBước 3: Công suất tỏa nhiệt trên R: P_R = I²R = 1,2² × 0,80 = 1,44 × 0,80 = 1,152 W ≈ 1,15 W.\nKiểm tra: công suất toàn mạch I²(R + r) = 1,44 W bằng công suất của lực kéo F·v = (BIℓ)·v = 0,40 × 1,2 × 0,50 × 6,0 = 1,44 W; phần ở R chiếm 80% là 1,152 W.\nLỗi thường gặp: quên điện trở r của thanh (khi đó I = 1,5 A và cho 1,80 W) hoặc lấy công suất toàn mạch 1,44 W thay cho công suất trên R.\nĐáp số: 1,15 (W)"
  },
  {
    "id": "P12X_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động hiệu dụng từ biểu thức từ thông biến thiên điều hòa",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Từ thông qua mỗi vòng của một cuộn dây gồm 200 vòng biến thiên theo quy luật Φ = 5,0×10⁻³ cos(100πt) Wb (t tính bằng giây). Suất điện động cảm ứng hiệu dụng trong cuộn dây là bao nhiêu vôn (V)? (làm tròn đến hàng đơn vị)",
    "answer": "222",
    "hint": "Suất điện động của cuộn dây có biên độ E₀ = N·Φ₀·ω; giá trị hiệu dụng bằng biên độ chia căn hai.",
    "explanation": "Bước 1: Từ thông của cả cuộn dây gồm N vòng: NΦ = 200 × 5,0×10⁻³ cos(100πt) = 1,0·cos(100πt) Wb. Suất điện động e = −d(NΦ)/dt = 1,0 × 100π·sin(100πt) ≈ 314·sin(100πt) V.\nBước 2: Suất điện động cực đại E₀ = N·Φ₀·ω = 200 × 5,0×10⁻³ × 100π ≈ 314,2 V.\nBước 3: Giá trị hiệu dụng E = E₀/√2 ≈ 314,2/1,414 ≈ 222,1 V, làm tròn được 222 V.\nKiểm tra: E = 100π/√2 ≈ 222,1 V (vì NΦ₀ = 1,0 Wb), khớp với cách tính trên.\nLỗi thường gặp: quên nhân N = 200 vòng (cho 1,11 V), nhầm giá trị cực đại 314 V với giá trị hiệu dụng, hoặc quên nhân ω = 100π.\nĐáp số: 222 (V)"
  },
  {
    "id": "P12X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Suất điện động tự cảm và năng lượng từ trường qua đồ thị dòng điện",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Dòng điện chạy qua một cuộn cảm có độ tự cảm L = 0,40 H (điện trở thuần không đáng kể) biến thiên theo thời gian như sau: từ 0 đến 0,10 s, cường độ tăng đều từ 0 đến 3,0 A; từ 0,10 s đến 0,30 s, cường độ giữ không đổi 3,0 A; từ 0,30 s đến 0,35 s, cường độ giảm đều từ 3,0 A về 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong khoảng từ 0 đến 0,10 s, độ lớn suất điện động tự cảm là 12 V.",
      "Trong khoảng từ 0,10 s đến 0,30 s, suất điện động tự cảm bằng 0 dù dòng điện đang có giá trị lớn nhất.",
      "Trong khoảng từ 0,30 s đến 0,35 s, độ lớn suất điện động tự cảm là 12 V, bằng khoảng đầu vì độ biến thiên của dòng điện như nhau.",
      "Năng lượng từ trường tích trữ trong cuộn cảm khi dòng điện đạt 3,0 A là 1,8 J."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Độ lớn suất điện động tự cảm bằng L nhân với tốc độ biến thiên của dòng điện (độ dốc đồ thị i - t); năng lượng từ trường tính theo W = ½Li².",
    "explanation": "Bước 1: Suất điện động tự cảm e = −L·Δi/Δt, độ lớn |e| = L·|Δi|/Δt; năng lượng từ trường W = ½Li². Nếu i không đổi thì |e| = 0 dù i có giá trị lớn.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì trong khoảng 0 - 0,10 s: |e| = 0,40 × 3,0/0,10 = 12 V.\nÝ b) ĐÚNG vì trong khoảng 0,10 - 0,30 s: Δi = 0 nên |e| = 0; suất điện động tự cảm chỉ xuất hiện khi dòng điện biến thiên.\nÝ c) SAI vì trong khoảng 0,30 - 0,35 s dòng giảm trong 0,05 s nên |e| = 0,40 × 3,0/0,05 = 24 V, gấp đôi giai đoạn đầu (độ biến thiên như nhau nhưng thời gian chỉ bằng một nửa).\nÝ d) ĐÚNG vì W = ½ × 0,40 × 3,0² = 1,8 J.\nMẹo: ở đồ thị i(t), |e_tc| = L × độ dốc của đồ thị; đoạn nằm ngang cho e = 0."
  },
  {
    "id": "P12X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch RL khi đóng khóa: tốc độ tăng dòng điện và năng lượng từ trường",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Mạch điện gồm nguồn một chiều có suất điện động 12 V (điện trở trong không đáng kể), điện trở R = 6,0 Ω và cuộn dây có độ tự cảm L = 0,30 H (điện trở thuần không đáng kể) mắc nối tiếp với khóa K. Đóng khóa K tại thời điểm t = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ngay sau khi đóng khóa K, cường độ dòng điện trong mạch đạt ngay giá trị 2,0 A.",
      "Ngay sau khi đóng khóa K, tốc độ tăng của cường độ dòng điện xấp xỉ 40 A/s.",
      "Khi dòng điện đã ổn định, hiệu điện thế giữa hai đầu cuộn dây bằng 0.",
      "Khi dòng điện đã ổn định, năng lượng từ trường tích trữ trong cuộn dây là 1,2 J."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Viết định luật Ôm cho mạch: ξ − L·di/dt = iR. Xét hai thời điểm: ngay lúc đóng khóa (i = 0) và lúc dòng điện ổn định (di/dt = 0).",
    "explanation": "Bước 1: Định luật Ôm cho mạch: ξ − L·(di/dt) = i·R (suất điện động tự cảm cản trở sự tăng của dòng điện). Dòng điện ổn định khi di/dt = 0, lúc đó I = ξ/R = 12/6,0 = 2,0 A.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì cuộn dây chống lại sự tăng của dòng điện nên dòng điện tăng dần từ 0, không thể đạt ngay 2,0 A.\nÝ b) ĐÚNG vì ngay sau khi đóng K, i = 0 nên hiệu điện thế trên R bằng 0, toàn bộ ξ nằm trên cuộn dây: L·di/dt = ξ suy ra di/dt = 12/0,30 = 40 A/s.\nÝ c) ĐÚNG vì khi dòng ổn định thì di/dt = 0, suất điện động tự cảm bằng 0 và điện trở thuần của cuộn dây bằng 0 nên hiệu điện thế hai đầu cuộn dây bằng 0.\nÝ d) SAI vì W = ½LI² = ½ × 0,30 × 2,0² = 0,60 J (1,2 J là kết quả khi quên hệ số ½).\nMẹo: ngay lúc đóng khóa cuộn cảm giống như ‘hở mạch’, khi dòng đã ổn định cuộn cảm thuần giống như một đoạn dây dẫn."
  },
  {
    "id": "P12X_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Năng lượng từ trường trong ống dây có độ tự cảm tính từ cấu tạo",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một ống dây dài 40 cm, tiết diện 25 cm², gồm 800 vòng dây, không có lõi, đặt trong không khí; độ tự cảm của ống dây được tính theo công thức L = 4π×10⁻⁷·N²S/ℓ. Cho dòng điện 3,0 A chạy qua ống dây. Năng lượng từ trường tích trữ trong ống dây là bao nhiêu mili-jun (mJ)? (làm tròn đến hàng phần mười)",
    "answer": "22,6",
    "hint": "Tính độ tự cảm L (đổi tiết diện sang m²), sau đó dùng W = ½Li² và đổi đơn vị từ jun sang mili-jun.",
    "explanation": "Bước 1: Độ tự cảm L = 4π×10⁻⁷·N²S/ℓ với N = 800, S = 25 cm² = 2,5×10⁻³ m², ℓ = 0,40 m: L = 4π×10⁻⁷ × 640000 × 2,5×10⁻³/0,40.\nBước 2: Tính: 640000 × 2,5×10⁻³ = 1600; 1600/0,40 = 4000; L = 4π×10⁻⁷ × 4000 ≈ 5,027×10⁻³ H.\nBước 3: W = ½Li² = ½ × 5,027×10⁻³ × 3,0² ≈ 2,262×10⁻² J ≈ 22,6 mJ.\nKiểm tra: dùng B = μ₀(N/ℓ)I = 4π×10⁻⁷ × 2000 × 3,0 ≈ 7,54×10⁻³ T; W = B²/(2μ₀) × thể tích = (7,54×10⁻³)²/(2 × 4π×10⁻⁷) × (2,5×10⁻³ × 0,40) ≈ 22,6 mJ, khớp.\nLỗi thường gặp: đổi nhầm 25 cm² thành 0,25 m², quên bình phương N, quên hệ số ½ hoặc quên đổi jun sang mili-jun.\nĐáp số: 22,6 (mJ)"
  },
  {
    "id": "P12X_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Thời gian thiết lập dòng điện trong mạch RL",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Mạch gồm nguồn một chiều có suất điện động ξ = 12 V (điện trở trong không đáng kể), điện trở R = 4,0 Ω và cuộn dây thuần cảm có độ tự cảm L = 0,60 H mắc nối tiếp. Đóng khóa K tại thời điểm t = 0. Cường độ dòng điện trong mạch biến thiên theo quy luật i = (ξ/R)·(1 − e^(−Rt/L)), trong đó e là cơ số logarit tự nhiên. Tại thời điểm t = 0,30 s, cường độ dòng điện là bao nhiêu ampe (A)? (làm tròn đến hàng phần mười; cho e⁻² ≈ 0,135)",
    "answer": "2,6",
    "hint": "Tính hằng số thời gian τ = L/R, suy ra tỉ số t/τ rồi thay vào công thức; nhớ trừ số mũ khỏi 1 trước khi nhân với dòng điện ổn định.",
    "explanation": "Bước 1: Dòng điện ổn định I∞ = ξ/R = 12/4,0 = 3,0 A; hằng số thời gian τ = L/R = 0,60/4,0 = 0,15 s.\nBước 2: Tại t = 0,30 s ta có Rt/L = t/τ = 0,30/0,15 = 2, nên e^(−2) ≈ 0,135.\nBước 3: i = 3,0 × (1 − 0,135) = 3,0 × 0,865 ≈ 2,59 A, làm tròn được 2,6 A.\nKiểm tra: sau thời gian 2τ dòng điện đạt khoảng 86,5% giá trị ổn định 3,0 A, tức khoảng 2,6 A; hợp lý vì dòng điện chưa đạt giá trị ổn định.\nLỗi thường gặp: quên trừ từ 1 (lấy i = 3,0 × 0,135 ≈ 0,41 A), tính nhầm τ = R/L, hoặc dùng i = ξ/R = 3,0 A coi như đã ổn định.\nĐáp số: 2,6 (A)"
  },
  {
    "id": "P12X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đo chiết suất chất lỏng từ bảng số liệu góc tới và góc khúc xạ",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong thí nghiệm khúc xạ ánh sáng, một học sinh chiếu tia sáng từ không khí vào một chất lỏng trong suốt X và đo góc tới i và góc khúc xạ r: lần 1 có i = 30° và r = 19,5°; lần 2 có i = 45° và r = 28,1°; lần 3 có i = 60° và r = 35,3°. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tỉ số giữa góc tới và góc khúc xạ (i/r) có giá trị không đổi trong cả ba lần đo.",
      "Chiết suất của chất lỏng X xấp xỉ 1,5.",
      "Khi ánh sáng đi từ chất lỏng X ra không khí, góc giới hạn phản xạ toàn phần xấp xỉ 41,8°.",
      "Tia sáng đi từ chất lỏng X ra không khí với góc tới 45° vẫn khúc xạ ra không khí."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Hãy tính tỉ số sin i/sin r và tỉ số i/r ở từng lần đo rồi so sánh; sau đó dùng sin i_gh = 1/n.",
    "explanation": "Bước 1: Định luật khúc xạ: n₁·sin i = n₂·sin r; với tia đi từ không khí (n₁ = 1) vào chất lỏng X thì n = sin i/sin r. Góc giới hạn khi ánh sáng đi từ môi trường chiết quang hơn ra không khí: sin i_gh = 1/n.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì i/r lần lượt là 30/19,5 ≈ 1,54; 45/28,1 ≈ 1,60; 60/35,3 ≈ 1,70, không phải hằng số; đại lượng không đổi là tỉ số sin i/sin r (≈ 1,50), không phải tỉ số các góc.\nÝ b) ĐÚNG vì sin30°/sin19,5° ≈ 0,5/0,334 ≈ 1,50; sin45°/sin28,1° ≈ 0,707/0,471 ≈ 1,50; sin60°/sin35,3° ≈ 0,866/0,578 ≈ 1,50 nên n ≈ 1,5.\nÝ c) ĐÚNG vì sin i_gh = 1/1,5 ≈ 0,667 suy ra i_gh ≈ 41,8°.\nÝ d) SAI vì góc tới 45° lớn hơn góc giới hạn 41,8° khi đi từ X ra không khí nên xảy ra phản xạ toàn phần, không có tia khúc xạ ra ngoài.\nMẹo: hằng số trong định luật khúc xạ là tỉ số các sin, không phải tỉ số các góc; so sánh góc tới với góc giới hạn để biết có phản xạ toàn phần hay không."
  },
  {
    "id": "P12X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Sợi quang: góc giới hạn và góc tới lớn nhất ở mặt đầu",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một sợi quang có lõi bằng thủy tinh chiết suất n₁ = 1,50 và lớp vỏ có chiết suất n₂ = 1,20. Ánh sáng truyền trong sợi nhờ phản xạ toàn phần ở mặt phân cách giữa lõi và vỏ. Cho mặt đầu sợi quang vuông góc với trục sợi; môi trường bên ngoài là không khí (n = 1). Lấy sin 53° = 0,80 và sin 64° = 0,90. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Để xảy ra phản xạ toàn phần ở mặt phân cách lõi - vỏ, ánh sáng phải đi từ lõi ra vỏ và góc tới phải không nhỏ hơn góc giới hạn.",
      "Góc giới hạn phản xạ toàn phần tại mặt phân cách lõi - vỏ xấp xỉ 37°.",
      "Tia sáng truyền trong lõi tới mặt phân cách lõi - vỏ với góc tới 60° bị phản xạ toàn phần.",
      "Góc tới lớn nhất ở mặt đầu sợi (tia sáng đi từ không khí vào đầu sợi) để ánh sáng còn bị phản xạ toàn phần ở mặt phân cách lõi - vỏ xấp xỉ 64°."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Góc giới hạn xác định bởi sin i_gh = n₂/n₁. Với tia đi vào đầu sợi, góc tới ở mặt phân cách lõi - vỏ bằng 90° trừ góc khúc xạ ở mặt đầu.",
    "explanation": "Bước 1: Phản xạ toàn phần xảy ra khi ánh sáng đi từ môi trường chiết quang hơn sang môi trường kém chiết quang hơn (lõi n₁ = 1,50 sang vỏ n₂ = 1,20) với góc tới i ≥ i_gh, trong đó sin i_gh = n₂/n₁ = 0,80 nên i_gh ≈ 53°.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì đó chính là hai điều kiện của phản xạ toàn phần.\nÝ b) SAI vì sin i_gh = 1,20/1,50 = 0,80 suy ra i_gh ≈ 53°; góc 37° là phần phụ của 53°.\nÝ c) ĐÚNG vì 60° > 53° nên tia tới mặt phân cách lõi - vỏ với góc 60° bị phản xạ toàn phần.\nÝ d) ĐÚNG vì tại mặt đầu: sin α = 1,50·sin r; tại mặt bên góc tới i = 90° − r phải thỏa i ≥ 53° nên cos r ≥ 0,80, tức sin r ≤ 0,60 và sin α ≤ 1,50 × 0,60 = 0,90, suy ra α ≤ 64°. Cũng có công thức sin α_max = √(n₁² − n₂²) = √(2,25 − 1,44) = 0,90.\nMẹo: khi ánh sáng đi vào đầu sợi, góc tới ở mặt phân cách lõi - vỏ bằng 90° trừ góc khúc xạ ở mặt đầu."
  },
  {
    "id": "P12X_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tấm gỗ nổi che nguồn sáng ở đáy bể: góc giới hạn và độ sâu lớn nhất",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một tấm gỗ mỏng hình tròn, bán kính R = 40 cm, nổi trên mặt nước (chiết suất n = 4/3), tâm tấm gỗ nằm ngay phía trên một nguồn sáng điểm S đặt ở đáy bể. Để không có tia sáng nào từ S ló ra khỏi mặt nước vào không khí (chỉ xét các tia khúc xạ), độ sâu lớn nhất của nước trong bể là bao nhiêu xentimét (cm)? (làm tròn đến hàng phần mười)",
    "answer": "35,3",
    "hint": "Chỉ các tia có góc tới nhỏ hơn góc giới hạn mới ló ra, tạo vòng sáng bán kính h·tan i_gh trên mặt nước; vòng sáng này phải nằm gọn dưới tấm gỗ.",
    "explanation": "Bước 1: Các tia từ S tới mặt nước với góc tới i < i_gh mới ló ra không khí; sin i_gh = 1/n = 3/4 nên tan i_gh = 3/√7 ≈ 1,134. Các tia này tạo trên mặt nước một vòng tròn sáng bán kính r = h·tan i_gh (h là độ sâu của nước).\nBước 2: Để không tia nào ló ra, vòng tròn này phải nằm trọn dưới tấm gỗ: h·tan i_gh ≤ R, nên h ≤ R/tan i_gh = 40 × √7/3 cm.\nBước 3: h_max = 40 × 2,6458/3 ≈ 35,28 cm, làm tròn được 35,3 cm.\nKiểm tra: với h = 35,28 cm thì r = 35,28 × 1,134 ≈ 40,0 cm = R, khớp.\nLỗi thường gặp: dùng sin i_gh thay cho tan i_gh (cho 30 cm), hoặc dùng bán kính vòng sáng tính theo góc khúc xạ sai.\nĐáp số: 35,3 (cm)"
  },
  {
    "id": "P12X_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Độ sâu biểu kiến của đáy bể có hai lớp chất lỏng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bể có hai lớp chất lỏng không hòa tan vào nhau: lớp dầu chiết suất 1,5 dày 6,0 cm nằm trên, lớp nước chiết suất 4/3 dày 12,0 cm nằm dưới (sát đáy bể). Một người nhìn gần như vuông góc từ trên không khí xuống đáy bể. Đáy bể trông cách mặt thoáng của lớp dầu bao nhiêu xentimét (cm)?",
    "answer": "13",
    "hint": "Khi nhìn gần vuông góc, mỗi lớp chất lỏng có chiết suất n và bề dày d cho độ sâu biểu kiến d/n; với hai lớp thì cộng các độ sâu biểu kiến lại.",
    "explanation": "Bước 1: Khi nhìn gần vuông góc, một lớp chất lỏng chiết suất n dày d có độ sâu biểu kiến d/n (ảnh nằm cao hơn vật). Với nhiều lớp, ảnh của lớp dưới được coi là vật của lớp trên nên độ sâu biểu kiến tổng cộng bằng tổng các d/n.\nBước 2: Lớp dầu: 6,0/1,5 = 4,0 cm. Lớp nước: 12,0/(4/3) = 9,0 cm.\nBước 3: Độ sâu biểu kiến của đáy bể: 4,0 + 9,0 = 13 cm.\nKiểm tra: độ sâu thực là 6,0 + 12,0 = 18 cm, độ sâu biểu kiến 13 cm nhỏ hơn độ sâu thực, phù hợp vì đáy bể trông nông hơn.\nLỗi thường gặp: nhân với n thay vì chia (cho 6,0 × 1,5 + 12,0 × 4/3 = 25 cm), hoặc dùng chung một chiết suất cho cả hai lớp.\nĐáp số: 13 (cm)"
  },
  {
    "id": "P12X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Electron chuyển động trong từ trường đều của ống dây dài",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một ống dây dài có n = 2000 vòng/m, không có lõi, đặt trong không khí, có dòng điện I = 1,0 A chạy qua. Một electron bay vào trong lòng ống dây với tốc độ v = 2,0×10⁶ m/s theo phương vuông góc với trục ống. Cho μ₀ = 4π×10⁻⁷ T·m/A, m = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C; bỏ qua trọng lực. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Từ trường trong lòng ống dây dài là từ trường đều, các đường sức từ là những đường thẳng song song với trục ống.",
      "Cảm ứng từ trong lòng ống dây xấp xỉ 2,5×10⁻³ T và electron chuyển động tròn với bán kính xấp xỉ 4,5 mm.",
      "Nếu tăng cường độ dòng điện lên 2,0 A thì bán kính quỹ đạo của electron giảm còn một nửa.",
      "Nếu tốc độ của electron tăng gấp đôi thì chu kì quay của electron cũng tăng gấp đôi."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "hint": "Tính B = μ₀nI trước, sau đó dùng r = mv/(eB) và T = 2πm/(eB); xét xem mỗi đại lượng phụ thuộc vào I hoặc v như thế nào.",
    "explanation": "Bước 1: Trong lòng ống dây dài B = μ₀nI và từ trường là đều. Electron bay vuông góc với B nên chuyển động tròn đều với r = mv/(eB) và T = 2πm/(eB).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì trong lòng ống dây dài các đường sức song song với trục và cách đều nhau, từ trường là đều.\nÝ b) ĐÚNG vì B = 4π×10⁻⁷ × 2000 × 1,0 ≈ 2,5×10⁻³ T; r = 9,1×10⁻³¹ × 2,0×10⁶/(1,6×10⁻¹⁹ × 2,513×10⁻³) ≈ 4,5×10⁻³ m = 4,5 mm.\nÝ c) ĐÚNG vì B tỉ lệ thuận với I nên I tăng gấp đôi thì B tăng gấp đôi; r = mv/(eB) tỉ lệ nghịch với B nên giảm còn một nửa (khoảng 2,3 mm).\nÝ d) SAI vì T = 2πm/(eB) không phụ thuộc tốc độ v; tăng v gấp đôi chỉ làm bán kính tăng gấp đôi, chu kì không đổi (T ≈ 1,4×10⁻⁸ s).\nMẹo: trong từ trường đều, quỹ đạo tròn có r tỉ lệ với v, còn chu kì chỉ phụ thuộc m/e và B."
  },
  {
    "id": "P12X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh dẫn chuyển động chậm dần do lực cản điện từ",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Thanh dẫn MN khối lượng m = 0,10 kg, dài ℓ = 0,50 m, trượt không ma sát trên hai ray kim loại song song nằm ngang; hai ray nối với điện trở R = 0,50 Ω (điện trở của thanh và ray không đáng kể). Hệ đặt trong từ trường đều B = 0,50 T hướng thẳng đứng. Tại t = 0, thanh được truyền vận tốc v₀ = 4,0 m/s dọc theo ray rồi để mặc cho thanh chuyển động. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ngay sau khi được truyền vận tốc, suất điện động cảm ứng trong thanh có độ lớn 1,0 V.",
      "Ngay sau đó, lực từ tác dụng lên thanh có độ lớn 0,25 N và hướng cùng chiều chuyển động của thanh.",
      "Gia tốc của thanh có độ lớn giảm dần theo thời gian trong khi thanh chuyển động.",
      "Từ lúc truyền vận tốc đến khi thanh dừng hẳn, thanh đi được quãng đường 3,2 m và nhiệt lượng tỏa ra trên R là 0,80 J."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Lực từ do dòng cảm ứng tỉ lệ với tốc độ của thanh và luôn cản chuyển động; nhiệt lượng tỏa ra bằng động năng ban đầu, còn quãng đường tìm từ định lí động lượng.",
    "explanation": "Bước 1: Thanh chuyển động cắt đường sức: e = Bℓv, I = e/R, F = BIℓ = B²ℓ²v/R (lực cản). Định lí động lượng: m·Δv = −(B²ℓ²/R)·Δx, với Δx là quãng đường đi được.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì e = Bℓv₀ = 0,50 × 0,50 × 4,0 = 1,0 V.\nÝ b) SAI vì I = 1,0/0,50 = 2,0 A; F = BIℓ = 0,50 × 2,0 × 0,50 = 0,25 N đúng về độ lớn nhưng theo định luật Lenz lực từ ngược chiều chuyển động (lực cản), không cùng chiều.\nÝ c) ĐÚNG vì a = F/m = B²ℓ²v/(mR) tỉ lệ với v; v giảm dần nên gia tốc giảm dần (từ 2,5 m/s² lúc đầu), chuyển động không phải là chậm dần đều.\nÝ d) ĐÚNG vì tổng nhiệt lượng bằng động năng ban đầu: ½mv₀² = ½ × 0,10 × 4,0² = 0,80 J; quãng đường s = m·v₀·R/(B²ℓ²) = 0,10 × 4,0 × 0,50/(0,25 × 0,25) = 3,2 m.\nMẹo: lực cản điện từ tỉ lệ với v nên gia tốc giảm dần; toàn bộ động năng ban đầu chuyển thành nhiệt trong R."
  },
  {
    "id": "P12X_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điện lượng cảm ứng khi từ trường đổi chiều",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cuộn dây phẳng gồm 40 vòng, diện tích mỗi vòng 50 cm², điện trở tổng cộng 8,0 Ω, mạch kín, đặt trong từ trường đều có các đường sức vuông góc với mặt phẳng các vòng dây, cảm ứng từ ban đầu là 0,60 T. Sau đó từ trường được đổi chiều hoàn toàn (vẫn vuông góc với mặt phẳng vòng dây và có độ lớn 0,60 T) trong khoảng thời gian 0,020 s. Điện lượng chạy qua cuộn dây trong quá trình đổi chiều là bao nhiêu mili-culông (mC)?",
    "answer": "30",
    "hint": "Điện lượng cảm ứng q = N·|ΔΦ|/R không phụ thuộc thời gian; khi từ trường đổi chiều thì từ thông đổi dấu nên độ biến thiên gấp đôi giá trị ban đầu.",
    "explanation": "Bước 1: Điện lượng cảm ứng q = I·Δt = |e|·Δt/R = N·|ΔΦ|/R, không phụ thuộc thời gian 0,020 s. Mỗi vòng có S = 50 cm² = 5,0×10⁻³ m².\nBước 2: Từ trường đổi chiều hoàn toàn nên từ thông qua mỗi vòng đổi từ +BS sang −BS: |ΔΦ| = 2BS = 2 × 0,60 × 5,0×10⁻³ = 6,0×10⁻³ Wb.\nBước 3: q = 40 × 6,0×10⁻³/8,0 = 3,0×10⁻² C = 30 mC.\nKiểm tra: |e| = N|ΔΦ|/Δt = 40 × 6,0×10⁻³/0,020 = 12 V, I = 12/8,0 = 1,5 A, q = 1,5 × 0,020 = 0,030 C = 30 mC, khớp.\nLỗi thường gặp: lấy |ΔΦ| = BS (quên là từ trường đổi chiều nên độ biến thiên gấp đôi, cho 15 mC) hoặc quên đổi culông sang mili-culông.\nĐáp số: 30 (mC)"
  },
  {
    "id": "P12X_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tốc độ giới hạn của thanh trượt xuống trên ray nghiêng trong từ trường",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Thanh dẫn MN khối lượng 50 g, dài 0,50 m, trượt không ma sát xuống dọc theo hai ray kim loại song song đặt trên mặt phẳng nghiêng góc 30° so với mặt phẳng ngang. Hai ray nối với nhau ở phía dưới; điện trở của mạch kín gồm thanh, ray và dây nối là 0,50 Ω. Từ trường đều B = 0,20 T vuông góc với mặt phẳng nghiêng. Lấy g = 10 m/s². Sau một thời gian, thanh trượt đều. Tốc độ của thanh khi đó là bao nhiêu mét trên giây (m/s)?",
    "answer": "12,5",
    "hint": "Thanh trượt đều nên thành phần trọng lực dọc mặt phẳng nghiêng cân bằng với lực từ do dòng cảm ứng, F = B²ℓ²v/R.",
    "explanation": "Bước 1: Thanh trượt đều nên hợp lực dọc mặt phẳng nghiêng bằng 0: thành phần trọng lực mg·sin30° cân bằng với lực từ F = BIℓ (do dòng cảm ứng), với I = Bℓv/R.\nBước 2: mg·sin30° = B²ℓ²v/R suy ra v = mg·sin30°·R/(B²ℓ²) = 0,050 × 10 × 0,50 × 0,50/(0,20² × 0,50²) = 0,125/0,010.\nBước 3: v = 12,5 m/s.\nKiểm tra: e = Bℓv = 0,20 × 0,50 × 12,5 = 1,25 V; I = 1,25/0,50 = 2,5 A; F = BIℓ = 0,20 × 2,5 × 0,50 = 0,25 N bằng mg·sin30° = 0,050 × 10 × 0,5 = 0,25 N.\nLỗi thường gặp: dùng mg thay vì mg·sin30° (cho 25 m/s), hoặc đổi nhầm 50 g thành 0,50 kg.\nĐáp số: 12,5 (m/s)"
  },
  {
    "id": "P12X_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồng vị, số neutron và bán kính hạt nhân",
    "category": "exam",
    "difficulty": "easy",
    "type": "tf",
    "question": "Cho các hạt nhân sau: ¹²₆C, ¹⁴₆C, ¹⁴₇N, ⁴⁰₁₈Ar và ⁴⁰₂₀Ca. Coi bán kính hạt nhân được tính theo công thức R = R₀·A^(1/3). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "¹²₆C và ¹⁴₆C là hai đồng vị của nguyên tố carbon.",
      "¹⁴₆C và ¹⁴₇N có cùng số khối nên là hai đồng vị của nhau.",
      "Hạt nhân ⁴⁰₁₈Ar có nhiều hơn hạt nhân ⁴⁰₂₀Ca 2 neutron.",
      "Bán kính hạt nhân ¹⁴₆C lớn hơn bán kính hạt nhân ¹²₆C khoảng 17%."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Đồng vị là các hạt nhân cùng số proton Z nhưng khác số khối A; số neutron N = A − Z; bán kính tỉ lệ với căn bậc ba của số khối.",
    "explanation": "Bước 1: Kí hiệu ᴬ_Z X: Z là số proton, A là số nucleon, N = A − Z là số neutron. Đồng vị: cùng Z, khác A. Bán kính hạt nhân R = R₀·A^(1/3).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ¹²₆C và ¹⁴₆C cùng Z = 6 (carbon), khác số khối nên là hai đồng vị.\nÝ b) SAI vì ¹⁴₆C có Z = 6 còn ¹⁴₇N có Z = 7 (khác nguyên tố); chúng chỉ cùng số khối (gọi là các hạt nhân đồng khối), không phải đồng vị.\nÝ c) ĐÚNG vì ⁴⁰₁₈Ar có N = 40 − 18 = 22, ⁴⁰₂₀Ca có N = 40 − 20 = 20, chênh lệch 2 neutron.\nÝ d) SAI vì R₁₄/R₁₂ = (14/12)^(1/3) ≈ 1,053 nên bán kính chỉ lớn hơn khoảng 5,3%; con số 17% là tỉ lệ của số khối (14/12 ≈ 1,17), chưa lấy căn bậc ba.\nMẹo: bán kính hạt nhân tỉ lệ với A^(1/3), nên A tăng 17% thì R chỉ tăng khoảng 5%."
  },
  {
    "id": "P12X_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bán kính và khối lượng riêng của hạt nhân nguyên tử",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Coi hạt nhân là hình cầu có bán kính R = 1,2×10⁻¹⁵·A^(1/3) m và khối lượng bằng A·u với u = 1,66×10⁻²⁷ kg. Xét hạt nhân ²⁷₁₃Al và hạt nhân ²³⁸₉₂U. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hạt nhân ²⁷₁₃Al có 13 proton và 14 neutron.",
      "Bán kính hạt nhân ²⁷₁₃Al là 3,6×10⁻¹⁵ m.",
      "Bán kính hạt nhân ²³⁸₉₂U lớn gấp khoảng 8,8 lần bán kính hạt nhân ²⁷₁₃Al.",
      "Khối lượng riêng của vật chất hạt nhân ²³⁸₉₂U lớn hơn của ²⁷₁₃Al vì U có nhiều nucleon hơn."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng N = A − Z cho số neutron; R tỉ lệ với căn bậc ba của số khối, còn thể tích hạt nhân tỉ lệ với số khối nên khối lượng riêng có đặc điểm gì?",
    "explanation": "Bước 1: Số neutron N = A − Z; bán kính R = 1,2×10⁻¹⁵·A^(1/3) m; khối lượng riêng ρ = A·u/(4πR³/3).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ²⁷₁₃Al có Z = 13 và N = 27 − 13 = 14.\nÝ b) ĐÚNG vì 27^(1/3) = 3 nên R = 1,2×10⁻¹⁵ × 3 = 3,6×10⁻¹⁵ m.\nÝ c) SAI vì R_U/R_Al = (238/27)^(1/3) ≈ (8,81)^(1/3) ≈ 2,07, tức chỉ gấp khoảng 2,1 lần (con số 8,8 là tỉ số các số khối, chưa lấy căn bậc ba).\nÝ d) SAI vì ρ = A·u/[(4π/3)R₀³·A] = u/[(4π/3)R₀³] ≈ 1,66×10⁻²⁷/(4,19 × 1,728×10⁻⁴⁵) ≈ 2,3×10¹⁷ kg/m³, không phụ thuộc A; mọi hạt nhân có khối lượng riêng gần như nhau.\nMẹo: thể tích hạt nhân tỉ lệ với A nên khối lượng riêng của vật chất hạt nhân gần như hằng số (cỡ 10¹⁷ kg/m³)."
  },
  {
    "id": "P12X_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm số neutron trong một lượng nước",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Nước H₂O được tạo từ các nguyên tử ¹₁H và ¹⁶₈O. Lấy khối lượng mol của H₂O là 18 g/mol và N_A = 6,02×10²³ mol⁻¹. Trong 9,0 g nước có bao nhiêu neutron? Đáp số tính theo đơn vị 10²⁴ hạt, làm tròn đến hàng phần mười.",
    "answer": "2,4",
    "hint": "Tính số phân tử nước, rồi đếm số neutron trong một phân tử dựa vào N = A − Z của từng loại hạt nhân; nhớ hạt nhân ¹₁H không có neutron.",
    "explanation": "Bước 1: Số mol nước n = m/M = 9,0/18 = 0,50 mol nên số phân tử nước là 0,50 × 6,02×10²³ = 3,01×10²³.\nBước 2: Hạt nhân ¹₁H không có neutron (N = 1 − 1 = 0); hạt nhân ¹⁶₈O có N = 16 − 8 = 8 neutron. Mỗi phân tử H₂O có 2 × 0 + 8 = 8 neutron.\nBước 3: Số neutron = 8 × 3,01×10²³ = 2,408×10²⁴ hạt, tức khoảng 2,4 (theo đơn vị 10²⁴).\nKiểm tra: số mol neutron = 0,50 × 8 = 4,0 mol; 4,0 × 6,02×10²³ = 2,408×10²⁴, khớp.\nLỗi thường gặp: coi mỗi nguyên tử H có 1 neutron (cho 10 neutron mỗi phân tử), đếm proton thay cho neutron (mỗi phân tử có 10 proton), hoặc quên đổi ra bội số 10²⁴.\nĐáp số: 2,4"
  },
  {
    "id": "P12X_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bán kính hạt nhân theo số khối",
    "category": "application",
    "difficulty": "easy",
    "type": "short",
    "question": "Bán kính hạt nhân tỉ lệ với căn bậc ba của số khối A. Hạt nhân ⁴₂He có bán kính 1,9 fm (1 fm = 10⁻¹⁵ m). Bán kính của hạt nhân bạc ¹⁰⁸₄₇Ag là bao nhiêu femtômét (fm)? (làm tròn đến hàng phần mười)",
    "answer": "5,7",
    "hint": "Lập tỉ số bán kính hai hạt nhân bằng căn bậc ba của tỉ số hai số khối; tỉ số số khối ở đây là lập phương của một số nguyên nhỏ.",
    "explanation": "Bước 1: Thể tích hạt nhân V = (4/3)πR³ tỉ lệ với số nucleon A (mật độ vật chất hạt nhân gần như không đổi) nên R tỉ lệ với A^(1/3); do đó R_Ag/R_He = (A_Ag/A_He)^(1/3) với A_Ag = 108 và A_He = 4.\nBước 2: Tỉ số số khối 108/4 = 27 nên (27)^(1/3) = 3, tức bán kính hạt nhân bạc gấp 3 lần bán kính hạt nhân helium.\nBước 3: R_Ag = 3 × 1,9 = 5,7 fm.\nKiểm tra: dùng R₀ = 1,2 fm: R_Ag = 1,2 × 108^(1/3) ≈ 1,2 × 4,76 ≈ 5,7 fm, khớp.\nLỗi thường gặp: nhân với tỉ số số khối 27 thay vì lấy căn bậc ba (cho 51,3 fm), hoặc lấy tỉ số bán kính bằng tỉ số số khối.\nĐáp số: 5,7 (fm)"
  },
  {
    "id": "P12X_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh năng lượng liên kết và năng lượng liên kết riêng của ⁴⁰Ca và ²³⁸U",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho m_p = 1,0073 u; m_n = 1,0087 u; 1 u = 931,5 MeV/c². Khối lượng hạt nhân ⁴⁰₂₀Ca là 39,9516 u và của hạt nhân ²³⁸₉₂U là 238,0003 u. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hạt nhân ²³⁸₉₂U có 92 proton và 238 neutron.",
      "Năng lượng liên kết riêng của hạt nhân ⁴⁰₂₀Ca xấp xỉ 8,58 MeV/nucleon.",
      "Năng lượng liên kết của ²³⁸₉₂U (khoảng 1,8×10³ MeV) lớn hơn của ⁴⁰₂₀Ca, nhưng năng lượng liên kết riêng của nó nhỏ hơn (khoảng 7,6 MeV/nucleon).",
      "Hạt nhân ²³⁸₉₂U bền vững hơn hạt nhân ⁴⁰₂₀Ca vì có năng lượng liên kết lớn hơn."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Tính độ hụt khối Δm = Z·m_p + N·m_n − m_hạt nhân, rồi E_lk = Δm·931,5 và ε = E_lk/A. Độ bền vững của hạt nhân được đánh giá bằng đại lượng nào?",
    "explanation": "Bước 1: Độ hụt khối Δm = Z·m_p + (A − Z)·m_n − m_hạt nhân; E_lk = Δm × 931,5 MeV; năng lượng liên kết riêng ε = E_lk/A; hạt nhân càng bền vững khi ε càng lớn.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì ²³⁸₉₂U có Z = 92 proton và N = 238 − 92 = 146 neutron (238 là số nucleon, không phải số neutron).\nÝ b) ĐÚNG vì ⁴⁰Ca: Δm = 20 × 1,0073 + 20 × 1,0087 − 39,9516 = 0,3684 u; E_lk = 0,3684 × 931,5 ≈ 343,2 MeV; ε = 343,2/40 ≈ 8,58 MeV/nucleon.\nÝ c) ĐÚNG vì ²³⁸U: Δm = 92 × 1,0073 + 146 × 1,0087 − 238,0003 ≈ 1,9415 u; E_lk ≈ 1808 MeV (lớn hơn 343 MeV của Ca) nhưng ε = 1808/238 ≈ 7,60 MeV/nucleon, nhỏ hơn 8,58 MeV/nucleon.\nÝ d) SAI vì độ bền vững được đánh giá bằng năng lượng liên kết riêng chứ không phải năng lượng liên kết toàn phần: ε(U) < ε(Ca) nên ²³⁸U kém bền vững hơn ⁴⁰Ca.\nMẹo: đừng so sánh E_lk của hai hạt nhân có số nucleon khác nhau; hãy so sánh năng lượng liên kết riêng ε."
  },
  {
    "id": "P12X_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng tách nucleon khỏi hạt nhân carbon-12",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Biết năng lượng liên kết của các hạt nhân: ¹²₆C là 92,2 MeV; ¹¹₆C là 73,4 MeV; ¹¹₅B là 76,2 MeV. Lấy 1 u = 931,5 MeV/c². Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Năng lượng liên kết riêng của hạt nhân ¹²₆C khoảng 15,4 MeV/nucleon.",
      "Năng lượng tối thiểu để tách một neutron ra khỏi hạt nhân ¹²₆C (tạo thành ¹¹₆C) là 18,8 MeV.",
      "Tách một proton ra khỏi hạt nhân ¹²₆C (tạo thành ¹¹₅B) cần năng lượng lớn hơn tách một neutron.",
      "Khi 6 proton và 6 neutron riêng rẽ kết hợp thành hạt nhân ¹²₆C thì tổng khối lượng của hệ giảm khoảng 0,099 u."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Năng lượng cần để tách một nucleon bằng hiệu năng lượng liên kết của hạt nhân trước và sau khi tách; độ hụt khối được tính từ E_lk/931,5.",
    "explanation": "Bước 1: Năng lượng tối thiểu để tách một nucleon ra khỏi hạt nhân bằng hiệu năng lượng liên kết: E = E_lk(hạt nhân mẹ) − E_lk(hạt nhân con). Độ hụt khối Δm = E_lk/931,5 (u).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì ε(¹²C) = 92,2/12 ≈ 7,68 MeV/nucleon (15,4 MeV/nucleon là kết quả khi chia nhầm cho 6).\nÝ b) ĐÚNG vì ¹²C → ¹¹C + n cần E = 92,2 − 73,4 = 18,8 MeV.\nÝ c) SAI vì ¹²C → ¹¹B + p cần E = 92,2 − 76,2 = 16,0 MeV, nhỏ hơn 18,8 MeV nên tách một proton dễ hơn tách một neutron.\nÝ d) ĐÚNG vì Δm = E_lk/931,5 = 92,2/931,5 ≈ 0,099 u: khi các nucleon riêng rẽ kết hợp thành hạt nhân thì khối lượng của hệ giảm một lượng đúng bằng độ hụt khối.\nMẹo: ‘năng lượng tách một nucleon’ bằng hiệu năng lượng liên kết của hạt nhân trước và sau khi tách."
  },
  {
    "id": "P12X_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng liên kết riêng của hạt nhân neon-20",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hạt nhân ²⁰₁₀Ne có khối lượng 19,9869 u. Cho m_p = 1,0073 u; m_n = 1,0087 u; 1 u = 931,5 MeV/c². Năng lượng liên kết riêng của hạt nhân ²⁰₁₀Ne là bao nhiêu MeV/nucleon? (làm tròn đến hàng phần trăm)",
    "answer": "8,06",
    "hint": "Tìm số proton và số neutron, tính độ hụt khối, đổi ra năng lượng liên kết bằng hệ số 931,5 rồi chia cho số nucleon.",
    "explanation": "Bước 1: Hạt nhân ²⁰₁₀Ne có Z = 10 proton và N = 20 − 10 = 10 neutron. Độ hụt khối Δm = Z·m_p + N·m_n − m_Ne.\nBước 2: Δm = 10 × 1,0073 + 10 × 1,0087 − 19,9869 = 10,073 + 10,087 − 19,9869 = 0,1731 u.\nBước 3: E_lk = 0,1731 × 931,5 ≈ 161,24 MeV; năng lượng liên kết riêng ε = E_lk/A = 161,24/20 ≈ 8,06 MeV/nucleon.\nKiểm tra: giá trị 8,06 MeV/nucleon nằm trong khoảng 8 - 8,8 MeV/nucleon, phù hợp với các hạt nhân trung bình - nhẹ bền vững.\nLỗi thường gặp: dùng nhầm khối lượng nguyên tử thay cho khối lượng hạt nhân, quên chia cho số nucleon A (cho 161 MeV), hoặc đếm sai số neutron.\nĐáp số: 8,06 (MeV/nucleon)"
  },
  {
    "id": "P12X_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng cần để tách hạt nhân oxygen-16 thành carbon-12 và helium-4",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết năng lượng liên kết của các hạt nhân: ¹⁶₈O là 127,6 MeV; ¹²₆C là 92,2 MeV; ⁴₂He là 28,3 MeV. Năng lượng tối thiểu cần cung cấp để tách hạt nhân ¹⁶₈O thành một hạt nhân ¹²₆C và một hạt nhân ⁴₂He là bao nhiêu MeV? (làm tròn đến hàng phần mười)",
    "answer": "7,1",
    "hint": "Năng lượng cần cung cấp bằng tổng năng lượng liên kết của hạt nhân mẹ trừ đi tổng năng lượng liên kết của các hạt nhân sản phẩm.",
    "explanation": "Bước 1: Khi tách ¹⁶O thành ¹²C và ⁴He cần cung cấp năng lượng tối thiểu bằng độ chênh lệch tổng năng lượng liên kết: E = E_lk(O) − [E_lk(C) + E_lk(He)]. Năng lượng liên kết càng lớn thì hạt nhân càng khó bị phá vỡ, nên các sản phẩm có tổng E_lk nhỏ hơn hạt nhân mẹ thì phải cung cấp năng lượng.\nBước 2: Tổng E_lk của các sản phẩm = 92,2 + 28,3 = 120,5 MeV.\nBước 3: E = 127,6 − 120,5 = 7,1 MeV.\nKiểm tra: các hạt nhân sau khi tách có tổng năng lượng liên kết nhỏ hơn hạt nhân mẹ (120,5 < 127,6) nên cần cung cấp năng lượng, kết quả dương là hợp lý.\nLỗi thường gặp: lấy tổng sản phẩm trừ đi hạt nhân mẹ (cho −7,1 MeV, sai dấu) hoặc cộng cả ba năng lượng liên kết.\nĐáp số: 7,1 (MeV)"
  },
  {
    "id": "P12X_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phân tích bảng số liệu phóng xạ: chu kì bán rã, hằng số phóng xạ",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một mẫu chất phóng xạ được theo dõi, số hạt nhân chưa phân rã N theo thời gian t như sau: t = 0 ngày thì N = 8,0×10²⁰; t = 4 ngày thì N = 5,66×10²⁰; t = 8 ngày thì N = 4,0×10²⁰; t = 12 ngày thì N = 2,83×10²⁰. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Chu kì bán rã của chất phóng xạ này là 8 ngày.",
      "Hằng số phóng xạ của chất này xấp xỉ 0,125 ngày⁻¹.",
      "Số hạt nhân đã phân rã sau 12 ngày xấp xỉ 5,17×10²⁰.",
      "Độ phóng xạ của mẫu sau 16 ngày bằng một nửa độ phóng xạ ban đầu."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tìm thời gian để N giảm một nửa, rồi dùng λ = ln2/T và quy luật giảm theo 2^(−t/T) cho số hạt và độ phóng xạ.",
    "explanation": "Bước 1: Quy luật phóng xạ N = N₀·2^(−t/T), λ = ln2/T, độ phóng xạ H = λN tỉ lệ với N. Từ bảng: N giảm từ 8,0 xuống 4,0 (một nửa) sau 8 ngày nên T = 8 ngày.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì N giảm một nửa (8,0 → 4,0, đơn vị 10²⁰) sau 8 ngày; kiểm tra: sau 4 ngày còn 8,0/√2 ≈ 5,66 và sau 12 ngày còn 8,0/2^1,5 ≈ 2,83 (đơn vị 10²⁰), khớp bảng.\nÝ b) SAI vì λ = ln2/T = 0,693/8 ≈ 0,0866 ngày⁻¹ (0,125 ngày⁻¹ là 1/T, chưa nhân ln2).\nÝ c) ĐÚNG vì số hạt nhân đã phân rã sau 12 ngày là 8,0×10²⁰ − 2,83×10²⁰ ≈ 5,17×10²⁰.\nÝ d) SAI vì sau 16 ngày (2 chu kì) độ phóng xạ còn H₀/2² = H₀/4, không phải H₀/2 (chỉ sau 1 chu kì mới còn một nửa).\nMẹo: số chu kì n = t/T; cả N và H đều giảm theo hệ số 2^(−n)."
  },
  {
    "id": "P12X_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Chuỗi phóng xạ từ thori-232 đến chì-208",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hạt nhân thori ²³²₉₀Th phóng xạ qua một chuỗi các phân rã α và β⁻ liên tiếp để cuối cùng biến thành hạt nhân chì ²⁰⁸₈₂Pb bền. Chu kì bán rã của ²³²₉₀Th là 1,4×10¹⁰ năm. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong cả chuỗi có 6 hạt α được phóng ra.",
      "Trong cả chuỗi có 4 hạt β⁻ được phóng ra.",
      "Sau 2,8×10¹⁰ năm, số hạt nhân ²³²Th còn lại bằng 50% số hạt nhân ban đầu.",
      "Mỗi lần phóng xạ β⁻ làm số khối của hạt nhân giảm 1 đơn vị."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng bảo toàn số khối để tìm số hạt α (mỗi hạt α làm A giảm 4), sau đó dùng bảo toàn điện tích để tìm số hạt β⁻; thời gian 2,8×10¹⁰ năm gấp mấy lần chu kì?",
    "explanation": "Bước 1: Phóng xạ α làm số khối giảm 4 và điện tích giảm 2; phóng xạ β⁻ giữ nguyên số khối và tăng điện tích thêm 1. Gọi x là số hạt α, y là số hạt β⁻: bảo toàn số khối 232 − 4x = 208; bảo toàn điện tích 90 − 2x + y = 82.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 232 − 4x = 208 suy ra x = 6 hạt α.\nÝ b) ĐÚNG vì từ điện tích: 90 − 12 + y = 82 suy ra y = 4 hạt β⁻.\nÝ c) SAI vì 2,8×10¹⁰ năm bằng 2 chu kì bán rã nên số hạt nhân còn lại là N₀/2² = 25% N₀ (chỉ sau 1 chu kì, tức 1,4×10¹⁰ năm, mới còn 50%).\nÝ d) SAI vì phóng xạ β⁻ biến một neutron thành một proton, số khối A không đổi, chỉ có số proton Z tăng 1.\nMẹo: dùng bảo toàn số khối để tìm số hạt α, rồi dùng bảo toàn điện tích để tìm số hạt β⁻."
  },
  {
    "id": "P12X_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Độ phóng xạ còn lại sau một khoảng thời gian không nguyên chu kì",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một mẫu chất phóng xạ có chu kì bán rã 8,0 ngày và độ phóng xạ ban đầu 4,0×10⁶ Bq. Độ phóng xạ của mẫu sau 20 ngày là bao nhiêu, tính theo đơn vị 10⁵ Bq? (làm tròn đến hàng phần mười)",
    "answer": "7,1",
    "hint": "Tính số chu kì n = t/T (không nguyên), sau đó dùng H = H₀·2^(−n); đừng làm tròn n thành số nguyên.",
    "explanation": "Bước 1: Độ phóng xạ giảm theo quy luật H = H₀·2^(−t/T). Số chu kì đã trải qua n = t/T = 20/8,0 = 2,5.\nBước 2: H = 4,0×10⁶ × 2^(−2,5) = 4,0×10⁶ × 0,1768 ≈ 7,07×10⁵ Bq.\nBước 3: Đổi theo đơn vị 10⁵ Bq: 7,07 làm tròn đến hàng phần mười được 7,1.\nKiểm tra: sau 16 ngày (2 chu kì) H = 1,0×10⁶ Bq và sau 24 ngày (3 chu kì) H = 5,0×10⁵ Bq; giá trị 7,07×10⁵ Bq nằm giữa hai mốc đó, hợp lý.\nLỗi thường gặp: nhầm 2^(−2,5) với 1/2,5 (cho 1,6×10⁶ Bq) hoặc làm tròn n thành số nguyên 2 hoặc 3.\nĐáp số: 7,1 (đơn vị 10⁵ Bq)"
  },
  {
    "id": "P12X_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Định tuổi quặng bằng tỉ lệ hạt nhân chì và uranium",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một mẫu quặng chứa uranium ²³⁸U (chu kì bán rã 4,5×10⁹ năm) và chì ²⁰⁶Pb. Giả sử toàn bộ ²⁰⁶Pb trong mẫu đều là sản phẩm phân rã của ²³⁸U, lúc hình thành mẫu quặng không chứa chì, và số hạt nhân ²⁰⁶Pb trong mẫu hiện nay bằng 1/3 số hạt nhân ²³⁸U còn lại. Tuổi của mẫu quặng là bao nhiêu tỉ năm (10⁹ năm)? (làm tròn đến hàng phần mười; cho log₂(4/3) ≈ 0,415)",
    "answer": "1,9",
    "hint": "Số hạt Pb tạo thành bằng số hạt U đã phân rã; từ tỉ lệ đề cho suy ra tỉ số giữa số hạt U còn lại và số hạt U ban đầu, rồi dùng N = N₀·2^(−t/T).",
    "explanation": "Bước 1: Gọi N₀ là số hạt nhân ²³⁸U lúc đầu, N là số còn lại. Mỗi hạt U phân rã cuối cùng tạo ra một hạt Pb nên N_Pb = N₀ − N. Theo đề N_Pb = N/3.\nBước 2: N₀ = N + N/3 = 4N/3 nên N/N₀ = 3/4 = 2^(−t/T), suy ra t/T = log₂(4/3) ≈ 0,415.\nBước 3: t = 0,415 × 4,5×10⁹ ≈ 1,87×10⁹ năm, làm tròn được 1,9 tỉ năm.\nKiểm tra: với t = 1,87×10⁹ năm thì N/N₀ = 2^(−0,415) ≈ 0,75, tức U còn 75% và Pb chiếm 25% tổng số hạt nhân ban đầu, nên N_Pb/N = 1/3, khớp đề bài.\nLỗi thường gặp: coi N_Pb/N₀ = 1/3 (khi đó N/N₀ = 2/3 và cho tuổi khoảng 2,6 tỉ năm), hoặc lấy N/N₀ = 1/3 (cho khoảng 7,1 tỉ năm).\nĐáp số: 1,9 (tỉ năm)"
  },
  {
    "id": "P12X_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng hạt nhân thu năng lượng và năng lượng ngưỡng",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Năm 1934, Irène và Frédéric Joliot-Curie tạo ra chất phóng xạ nhân tạo bằng phản ứng ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + ¹₀n. Cho khối lượng hạt nhân: m_Al = 26,9744 u; m_He = 4,0015 u; m_P = 29,9701 u; m_n = 1,0087 u; 1 u = 931,5 MeV/c². Hạt nhân ³⁰₁₅P là chất phóng xạ β⁺. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phương trình phản ứng đã bảo toàn số khối và điện tích.",
      "Phản ứng này thu năng lượng, khoảng 2,70 MeV.",
      "Động năng tối thiểu của hạt α để phản ứng xảy ra đúng bằng 2,70 MeV.",
      "Hạt nhân con tạo thành sau phóng xạ β⁺ của ³⁰₁₅P là ³⁰₁₄Si."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "So sánh tổng khối lượng trước và sau phản ứng để biết phản ứng tỏa hay thu năng lượng; xét xem sau phản ứng các hạt sản phẩm còn động năng hay không do bảo toàn động lượng.",
    "explanation": "Bước 1: Bảo toàn số khối và điện tích trong phản ứng hạt nhân; năng lượng phản ứng Q = (M_trước − M_sau) × 931,5 MeV; nếu Q < 0 thì phản ứng thu năng lượng và cần động năng ngưỡng của hạt đạn.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì số khối: 27 + 4 = 31 = 30 + 1; điện tích: 13 + 2 = 15 = 15 + 0.\nÝ b) ĐÚNG vì M_trước = 26,9744 + 4,0015 = 30,9759 u, M_sau = 29,9701 + 1,0087 = 30,9788 u; Q = (30,9759 − 30,9788) × 931,5 ≈ −2,70 MeV, tức phản ứng thu năng lượng 2,70 MeV.\nÝ c) SAI vì sau phản ứng các hạt sản phẩm vẫn chuyển động (bảo toàn động lượng nên chúng còn động năng); động năng ngưỡng của hạt α phải lớn hơn |Q|: K_ngưỡng ≈ |Q|(1 + m_α/m_Al) ≈ 2,70 × 1,148 ≈ 3,10 MeV.\nÝ d) ĐÚNG vì phóng xạ β⁺ làm Z giảm 1 và A không đổi: ³⁰₁₅P → ³⁰₁₄Si + β⁺ + ν.\nMẹo: phản ứng thu năng lượng cần động năng của hạt đạn lớn hơn |Q|, vì một phần động năng phải dành cho chuyển động của khối tâm hệ."
  },
  {
    "id": "P12X_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phân rã α của polonium-210: năng lượng và phân bố động năng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Hạt nhân ²¹⁰₈₄Po đứng yên phân rã α thành hạt nhân chì ²⁰⁶₈₂Pb: ²¹⁰₈₄Po → ⁴₂He + ²⁰⁶₈₂Pb. Cho khối lượng hạt nhân: m_Po = 209,9368 u; m_He = 4,0015 u; m_Pb = 205,9295 u; 1 u = 931,5 MeV/c². Khi xét động lượng, coi khối lượng của mỗi hạt nhân (tính theo u) bằng số khối của nó. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phân rã tỏa ra năng lượng khoảng 5,4 MeV.",
      "Động năng của hạt α khoảng 2,7 MeV vì năng lượng tỏa ra được chia đều cho hai hạt.",
      "Hạt nhân chì và hạt α bay ra cùng chiều với nhau.",
      "Động năng của hạt nhân chì chỉ khoảng 0,10 MeV, nhỏ hơn rất nhiều so với của hạt α vì khối lượng chì lớn hơn."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Hạt nhân mẹ đứng yên nên tổng động lượng bằng 0; khi đó động năng của mỗi hạt tỉ lệ nghịch với khối lượng của nó.",
    "explanation": "Bước 1: Năng lượng tỏa ra Q = (m_trước − m_sau) × 931,5 MeV; hạt nhân mẹ đứng yên nên tổng động lượng bằng 0: hai hạt bay ra ngược hướng với động lượng bằng nhau về độ lớn; động năng K = p²/(2m) tỉ lệ nghịch với khối lượng.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Δm = 209,9368 − (4,0015 + 205,9295) = 0,0058 u; Q = 0,0058 × 931,5 ≈ 5,40 MeV.\nÝ b) SAI vì K_α/K_Pb = m_Pb/m_α = 206/4 nên K_α = Q × 206/210 ≈ 5,30 MeV, không phải 2,7 MeV; năng lượng không chia đều mà chia theo tỉ lệ nghịch với khối lượng.\nÝ c) SAI vì tổng động lượng ban đầu bằng 0 nên hai hạt phải bay ra theo hai hướng ngược nhau, không thể cùng chiều.\nÝ d) ĐÚNG vì K_Pb = Q × 4/210 ≈ 0,10 MeV, rất nhỏ so với K_α ≈ 5,30 MeV do hạt nhân chì có khối lượng lớn hơn nhiều.\nMẹo: trong phân rã của hạt nhân đứng yên, hạt nhẹ mang gần như toàn bộ động năng; K_α = Q·A_con/(A_con + 4)."
  },
  {
    "id": "P12X_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng của phản ứng bắt neutron của boron trong liệu pháp BNCT",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Liệu pháp bắt neutron bằng boron (BNCT) dùng phản ứng ¹⁰₅B + ¹₀n → ⁷₃Li + ⁴₂He. Cho khối lượng hạt nhân: m_B = 10,0102 u; m_n = 1,0087 u; m_Li = 7,0144 u; m_He = 4,0015 u; 1 u = 931,5 MeV/c². Năng lượng tỏa ra trong phản ứng là bao nhiêu MeV? (làm tròn đến hàng phần mười)",
    "answer": "2,8",
    "hint": "Tính tổng khối lượng các hạt trước và sau phản ứng, lấy hiệu rồi nhân với 931,5 MeV/u.",
    "explanation": "Bước 1: Năng lượng tỏa ra Q = (M_trước − M_sau) × 931,5 MeV, trong đó khối lượng các hạt nhân cho sẵn nên không cần quan tâm đến electron.\nBước 2: M_trước = m_B + m_n = 10,0102 + 1,0087 = 11,0189 u; M_sau = m_Li + m_He = 7,0144 + 4,0015 = 11,0159 u. Độ hụt khối của phản ứng Δm = 11,0189 − 11,0159 = 0,0030 u.\nBước 3: Q = 0,0030 × 931,5 ≈ 2,79 MeV, làm tròn được 2,8 MeV.\nKiểm tra: Δm > 0 (khối lượng sau nhỏ hơn khối lượng trước) nên phản ứng tỏa năng lượng, phù hợp với việc hạt α và hạt Li mang động năng lớn để phá hủy tế bào ung thư trong BNCT.\nLỗi thường gặp: lấy hiệu theo chiều ngược lại (cho −2,8 MeV), quên cộng khối lượng neutron, hoặc quên nhân với 931,5.\nĐáp số: 2,8 (MeV)"
  },
  {
    "id": "P12X_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Động năng hạt α trong phản ứng bắt neutron của lithium-6",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Neutron chậm gây ra phản ứng ⁶₃Li + ¹₀n → ³₁H + ⁴₂He, tỏa năng lượng 4,80 MeV. Lúc đầu hạt nhân ⁶₃Li đứng yên. Bỏ qua động năng và động lượng ban đầu của neutron; coi khối lượng mỗi hạt nhân (tính theo u) bằng số khối của nó. Động năng của hạt α sau phản ứng là bao nhiêu MeV? (làm tròn đến hàng phần mười)",
    "answer": "2,1",
    "hint": "Tổng động lượng trước phản ứng bằng 0 nên hai hạt sau phản ứng có động lượng bằng nhau về độ lớn; động năng tỉ lệ nghịch với khối lượng, và tổng động năng bằng năng lượng tỏa ra.",
    "explanation": "Bước 1: Neutron chậm có động năng và động lượng không đáng kể nên tổng động lượng trước phản ứng bằng 0. Sau phản ứng, hạt ³H và hạt α bay ra ngược hướng, động lượng bằng nhau về độ lớn: p_T = p_α.\nBước 2: Vì K = p²/(2m) nên K_α/K_T = m_T/m_α = 3/4. Mặt khác K_α + K_T = Q = 4,80 MeV (động năng ban đầu bằng 0).\nBước 3: K_α = Q × m_T/(m_T + m_α) = 4,80 × 3/7 ≈ 2,057 MeV, làm tròn được 2,1 MeV (còn K_T ≈ 2,74 MeV).\nKiểm tra: 2,057 + 2,743 = 4,80 MeV, khớp tổng động năng; hạt nhẹ hơn (³H) mang động năng lớn hơn hạt nặng hơn (α).\nLỗi thường gặp: chia đều năng lượng (cho 2,4 MeV) hoặc đảo ngược tỉ lệ (K_α = Q × 4/7 ≈ 2,7 MeV).\nĐáp số: 2,1 (MeV)"
  },
  {
    "id": "P12X_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhà máy điện hạt nhân: công suất nhiệt, số phân hạch và khối lượng nhiên liệu",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một nhà máy điện hạt nhân có công suất điện 1000 MW, hiệu suất của toàn bộ nhà máy (từ năng lượng phân hạch đến điện năng) là 33%. Mỗi phân hạch ²³⁵₉₂U tỏa trung bình 200 MeV; cho 1 MeV = 1,6×10⁻¹³ J, N_A = 6,02×10²³ mol⁻¹, khối lượng mol của ²³⁵U là 235 g/mol. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Công suất nhiệt do các phản ứng phân hạch sinh ra là 330 MW.",
      "Số phân hạch xảy ra trong mỗi giây xấp xỉ 9,5×10¹⁹.",
      "Khối lượng ²³⁵U bị phân hạch mỗi ngày xấp xỉ 3,2 kg.",
      "Để giảm công suất của lò đang vận hành ổn định, người vận hành rút các thanh điều khiển ra khỏi vùng nhiên liệu."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Hiệu suất bằng công suất điện chia công suất nhiệt; số phân hạch mỗi giây bằng công suất nhiệt chia năng lượng mỗi phân hạch (đổi ra jun). Thanh điều khiển chứa chất hấp thụ neutron.",
    "explanation": "Bước 1: Hiệu suất H = P_điện/P_nhiệt nên P_nhiệt = P_điện/H = 1000/0,33 ≈ 3030 MW. Năng lượng mỗi phân hạch: 200 × 1,6×10⁻¹³ = 3,2×10⁻¹¹ J.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì phải chia cho hiệu suất chứ không nhân: P_nhiệt = 1000/0,33 ≈ 3030 MW (330 MW là kết quả nhân sai).\nÝ b) ĐÚNG vì số phân hạch mỗi giây = 3,03×10⁹/3,2×10⁻¹¹ ≈ 9,5×10¹⁹.\nÝ c) ĐÚNG vì số phân hạch mỗi ngày = 9,47×10¹⁹ × 86400 ≈ 8,18×10²⁴, tương ứng 8,18×10²⁴/6,02×10²³ ≈ 13,6 mol, khối lượng = 13,6 × 235 ≈ 3,19×10³ g ≈ 3,2 kg.\nÝ d) SAI vì rút thanh điều khiển (chất hấp thụ neutron) ra làm hệ số nhân k tăng, công suất tăng; muốn giảm công suất phải cắm các thanh điều khiển sâu hơn vào vùng nhiên liệu.\nMẹo: P_nhiệt = P_điện/H; khối lượng nhiên liệu = số phân hạch × 235/N_A."
  },
  {
    "id": "P12X_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ số nhân neutron và sự phát triển của phản ứng dây chuyền",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét một khối nhiên liệu phân hạch trong đó, ở thế hệ đầu tiên có 5000 neutron gây phân hạch. Hệ số nhân neutron k là tỉ số giữa số neutron gây phân hạch ở thế hệ sau và ở thế hệ trước. Giả sử k không đổi qua các thế hệ. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nếu k = 0,98 thì phản ứng dây chuyền vẫn duy trì ổn định với số neutron không đổi qua các thế hệ.",
      "Nếu k = 1,02 thì sau 20 thế hệ kể từ thế hệ đầu, số neutron khoảng 7,4×10³.",
      "Nếu k = 0,98 thì sau 20 thế hệ, số neutron giảm còn một nửa (2500 neutron).",
      "Muốn tăng công suất của lò đang chạy ổn định, người ta tạm thời cho k lớn hơn 1 một chút rồi đưa k trở về 1 khi đạt công suất mới."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Số neutron ở thế hệ thứ n kể từ thế hệ đầu là N₀·kⁿ; so sánh k với 1 để biết hệ dưới tới hạn, tới hạn hay trên tới hạn.",
    "explanation": "Bước 1: Với k không đổi, số neutron ở thế hệ thứ n kể từ thế hệ đầu là N_n = N₀·kⁿ. Nếu k < 1: dưới tới hạn (phản ứng tắt dần); k = 1: tới hạn (ổn định); k > 1: trên tới hạn (tăng theo cấp số nhân).\nBước 2: Phân tích từng ý:\nÝ a) SAI vì k = 0,98 < 1 thì số neutron giảm dần theo cấp số nhân, phản ứng dây chuyền tắt dần chứ không duy trì ổn định.\nÝ b) ĐÚNG vì N₂₀ = 5000 × 1,02²⁰ ≈ 5000 × 1,486 ≈ 7,4×10³.\nÝ c) SAI vì N₂₀ = 5000 × 0,98²⁰ ≈ 5000 × 0,668 ≈ 3,3×10³ neutron, tức vẫn còn khoảng 67% chứ chưa giảm còn một nửa.\nÝ d) ĐÚNG vì để tăng công suất, người vận hành rút bớt thanh điều khiển cho k lớn hơn 1 một chút; khi đạt công suất mới thì đưa các thanh về vị trí sao cho k = 1 để công suất ổn định.\nMẹo: số neutron thay đổi theo kⁿ nên chỉ cần k lệch khỏi 1 vài phần trăm là số neutron thay đổi rất nhanh; lò điện luôn được điều khiển để giữ k = 1."
  },
  {
    "id": "P12X_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh năng lượng phân hạch uranium-235 với than đá",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Mỗi phân hạch ²³⁵U tỏa trung bình 200 MeV. Cho 1 MeV = 1,6×10⁻¹³ J, N_A = 6,02×10²³ mol⁻¹, khối lượng mol của ²³⁵U là 235 g/mol. Than đá có năng suất tỏa nhiệt 2,9×10⁷ J/kg. Phân hạch hoàn toàn 1,0 g ²³⁵U tỏa nhiệt lượng tương đương với nhiệt lượng khi đốt cháy hoàn toàn bao nhiêu tấn than đá? (làm tròn đến hàng phần mười)",
    "answer": "2,8",
    "hint": "Tính số hạt nhân trong 1,0 g, nhân với năng lượng mỗi phân hạch (đổi ra jun) rồi chia cho năng suất tỏa nhiệt của than đá; chú ý 1 tấn = 1000 kg.",
    "explanation": "Bước 1: Số hạt nhân trong 1,0 g ²³⁵U: N = (1,0/235) × 6,02×10²³ ≈ 2,562×10²¹. Năng lượng mỗi phân hạch: 200 MeV = 200 × 1,6×10⁻¹³ = 3,2×10⁻¹¹ J.\nBước 2: Năng lượng khi phân hạch hết 1,0 g: E = 2,562×10²¹ × 3,2×10⁻¹¹ ≈ 8,20×10¹⁰ J.\nBước 3: Khối lượng than tương đương = E/(2,9×10⁷ J/kg) ≈ 2,83×10³ kg ≈ 2,8 tấn.\nKiểm tra: 1 g uranium chỉ nhỏ như một hạt gạo nhưng tương đương gần 3 tấn than, phù hợp với việc năng lượng hạt nhân có mật độ lớn hơn năng lượng hóa học hàng triệu lần.\nLỗi thường gặp: dùng 235 g làm khối lượng thay cho 1 g, quên đổi MeV ra J, hoặc đổi kg ra tấn sai (chia 100 thay vì 1000).\nĐáp số: 2,8 (tấn)"
  },
  {
    "id": "P12X_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Độ hụt khối chuyển thành năng lượng trong lò phản ứng hạt nhân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một lò phản ứng hạt nhân có công suất nhiệt 2400 MW hoạt động liên tục. Biết năng lượng tỏa ra có nguồn gốc từ độ hụt khối theo hệ thức E = Δm·c², với c = 3×10⁸ m/s. Khối lượng mà hệ nhiên liệu bị hụt đi (chuyển thành năng lượng) trong một ngày đêm (24 giờ) là bao nhiêu gam? (làm tròn đến hàng phần mười)",
    "answer": "2,3",
    "hint": "Tính năng lượng tỏa ra trong 24 giờ bằng công suất nhân thời gian (đổi ra oát và giây), rồi dùng Δm = E/c² và đổi từ kilôgam sang gam.",
    "explanation": "Bước 1: Năng lượng tỏa ra trong một ngày đêm: E = P·t = 2400×10⁶ W × 86400 s ≈ 2,0736×10¹⁴ J.\nBước 2: Theo hệ thức Einstein E = Δm·c² nên Δm = E/c² = 2,0736×10¹⁴/(3×10⁸)² = 2,0736×10¹⁴/9×10¹⁶ ≈ 2,304×10⁻³ kg.\nBước 3: Đổi sang gam: 2,304×10⁻³ kg ≈ 2,3 g.\nKiểm tra: mỗi gam khối lượng chuyển hóa tương ứng 9×10¹³ J; 2,0736×10¹⁴/9×10¹³ ≈ 2,3 g, khớp. Con số này rất nhỏ so với khối lượng nhiên liệu bị phân hạch (cỡ hàng chục kilôgam).\nLỗi thường gặp: quên đổi giờ ra giây (dùng 24 s), dùng MW thay vì W, hoặc quên đổi kilôgam ra gam.\nĐáp số: 2,3 (g)"
  },
  {
    "id": "P12X_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng nhiệt hạch D - T: động năng sản phẩm và số phản ứng trong lò thử nghiệm",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong một lò phản ứng nhiệt hạch thử nghiệm dùng phản ứng ²₁H + ³₁H → ⁴₂He + ¹₀n, mỗi phản ứng tỏa 17,6 MeV. Coi các hạt nhân ban đầu có động năng không đáng kể và khối lượng mỗi hạt nhân (tính theo u) bằng số khối của nó; 1 u = 1,66×10⁻²⁷ kg, 1 MeV = 1,6×10⁻¹³ J. Lò có công suất nhiệt 500 MW. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hạt α và neutron bay ra theo hai hướng ngược nhau, neutron mang khoảng 14,1 MeV, là phần lớn năng lượng tỏa ra.",
      "Số phản ứng nhiệt hạch xảy ra trong mỗi giây xấp xỉ 1,8×10¹⁸.",
      "Khối lượng tritium bị tiêu thụ trong mỗi giây xấp xỉ 0,88 mg.",
      "Năng lượng 17,6 MeV được chia đều cho hạt α và neutron."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Hạt nhân ban đầu coi như đứng yên nên động năng sản phẩm tỉ lệ nghịch với khối lượng; số phản ứng mỗi giây bằng công suất chia năng lượng mỗi phản ứng (đổi ra jun).",
    "explanation": "Bước 1: Hạt nhân ban đầu coi như đứng yên nên tổng động lượng bằng 0: hạt α và neutron bay ngược hướng với động lượng bằng nhau; K = p²/(2m) nên K_n/K_α = m_α/m_n = 4. Năng lượng mỗi phản ứng 17,6 MeV = 17,6 × 1,6×10⁻¹³ = 2,816×10⁻¹² J.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì K_n = 17,6 × 4/5 ≈ 14,1 MeV và K_α ≈ 3,5 MeV; hai hạt bay ngược hướng.\nÝ b) SAI vì số phản ứng mỗi giây = P/(2,816×10⁻¹²) = 5×10⁸/2,816×10⁻¹² ≈ 1,8×10²⁰ (không phải 10¹⁸).\nÝ c) ĐÚNG vì mỗi phản ứng dùng một hạt nhân T (khối lượng ≈ 3u = 4,98×10⁻²⁷ kg): m = 1,78×10²⁰ × 4,98×10⁻²⁷ ≈ 8,8×10⁻⁷ kg ≈ 0,88 mg mỗi giây.\nÝ d) SAI vì năng lượng được chia theo tỉ lệ nghịch với khối lượng, không chia đều: neutron nhẹ hơn nên mang động năng gấp 4 lần hạt α.\nMẹo: số phản ứng mỗi giây = công suất/năng lượng mỗi phản ứng; nhớ đổi MeV sang J."
  },
  {
    "id": "P12X_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Chuỗi proton - proton và nguồn năng lượng của Mặt Trời",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ở Mặt Trời, năng lượng chủ yếu sinh ra từ chuỗi proton - proton gồm các phản ứng: (1) ¹₁H + ¹₁H → ²₁H + ⁰₊₁e + ν; (2) ²₁H + ¹₁H → ³₂He + γ; (3) ³₂He + ³₂He → ⁴₂He + 2 ¹₁H. Để tạo ra một hạt nhân ⁴₂He, phản ứng (1) và (2) mỗi loại xảy ra 2 lần còn phản ứng (3) xảy ra 1 lần; tổng năng lượng tỏa ra là 26,7 MeV. Công suất bức xạ của Mặt Trời là 3,8×10²⁶ W; lấy 1 u = 931,5 MeV/c² và 1 MeV = 1,6×10⁻¹³ J. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng (1) bảo toàn điện tích và số khối.",
      "Kết quả ròng của cả chuỗi là 4 hạt ¹₁H biến thành một hạt ⁴₂He cùng với 2 positron, 2 neutrino và các photon γ.",
      "Độ hụt khối tương ứng với năng lượng 26,7 MeV là khoảng 0,287 u.",
      "Số hạt nhân ⁴₂He mà Mặt Trời tạo ra trong mỗi giây xấp xỉ 8,9×10³⁷."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Kiểm tra bảo toàn A và Z cho từng phản ứng; cộng các phản ứng với hệ số thích hợp rồi giản ước các hạt trung gian; đổi MeV ra jun để tính số chuỗi mỗi giây.",
    "explanation": "Bước 1: Kiểm tra bảo toàn số khối và điện tích cho từng phản ứng; độ hụt khối Δm = E/931,5 (u); số chuỗi phản ứng mỗi giây = P/E_chuỗi (E đổi ra jun).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ¹₁H + ¹₁H → ²₁H + ⁰₊₁e + ν: số khối 1 + 1 = 2 + 0; điện tích 1 + 1 = 1 + 1 (positron mang điện +1, neutrino không mang điện).\nÝ b) ĐÚNG vì cộng (1)×2, (2)×2 và (3)×1: vế trái có 6 ¹₁H, vế phải còn lại 2 ¹₁H sau khi giản ước các hạt trung gian ²₁H và ³₂He; kết quả ròng là 4 ¹₁H → ⁴₂He + 2 ⁰₊₁e + 2ν + 2γ (kiểm tra điện tích: 4 = 2 + 2).\nÝ c) SAI vì Δm = 26,7/931,5 ≈ 0,0287 u, không phải 0,287 u.\nÝ d) ĐÚNG vì năng lượng của một chuỗi là 26,7 × 1,6×10⁻¹³ = 4,272×10⁻¹² J; số chuỗi mỗi giây = 3,8×10²⁶/4,272×10⁻¹² ≈ 8,9×10³⁷, mỗi chuỗi tạo 1 hạt ⁴₂He.\nMẹo: gộp các phản ứng thành phương trình tổng quát bằng cách giản ước các chất trung gian xuất hiện ở cả hai vế."
  },
  {
    "id": "P12X_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lượng deuterium cần cho 1 kWh điện năng bằng phản ứng nhiệt hạch",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một kilôoát giờ (1 kWh) bằng 3,6×10⁶ J. Giả sử toàn bộ năng lượng này do phản ứng ²₁H + ³₁H → ⁴₂He + ¹₀n cung cấp, mỗi phản ứng tỏa 17,6 MeV. Cho 1 MeV = 1,6×10⁻¹³ J, 1 u = 1,66×10⁻²⁷ kg; khối lượng hạt nhân deuterium coi bằng 2 u. Khối lượng deuterium cần dùng để sản ra 1 kWh là bao nhiêu microgam (1 μg = 10⁻⁹ kg)? (làm tròn đến hàng phần mười)",
    "answer": "4,2",
    "hint": "Tìm số phản ứng cần có bằng cách chia 3,6×10⁶ J cho năng lượng mỗi phản ứng (đổi ra jun); mỗi phản ứng dùng một hạt nhân deuterium.",
    "explanation": "Bước 1: Năng lượng 1 kWh = 3,6×10⁶ J. Mỗi phản ứng tỏa 17,6 MeV = 17,6 × 1,6×10⁻¹³ = 2,816×10⁻¹² J.\nBước 2: Số phản ứng cần có = 3,6×10⁶/2,816×10⁻¹² ≈ 1,278×10¹⁸. Mỗi phản ứng dùng một hạt D có khối lượng 2u = 2 × 1,66×10⁻²⁷ = 3,32×10⁻²⁷ kg.\nBước 3: m = 1,278×10¹⁸ × 3,32×10⁻²⁷ ≈ 4,24×10⁻⁹ kg = 4,24 μg (vì 1 μg = 10⁻⁹ kg), làm tròn được 4,2.\nKiểm tra: 1 kg D cho 1/(3,32×10⁻²⁷) × 2,816×10⁻¹² ≈ 8,5×10¹⁴ J ≈ 2,4×10⁸ kWh, nên 1 kWh cần cỡ 4×10⁻⁹ kg, khớp.\nLỗi thường gặp: tính cả khối lượng của tritium (khi đó cho 10,6 μg), quên đổi MeV ra J, hoặc đổi sai đơn vị microgam.\nĐáp số: 4,2 (μg)"
  },
  {
    "id": "P12X_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng của phản ứng nhiệt hạch D - He-3 tính cho một mol",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Phản ứng nhiệt hạch ²₁H + ³₂He → ⁴₂He + ¹₁H được nghiên cứu như một nguồn năng lượng sạch. Cho khối lượng hạt nhân: m_D = 2,0136 u; m_He3 = 3,0149 u; m_He4 = 4,0015 u; m_p = 1,0073 u; 1 u = 931,5 MeV/c²; N_A = 6,02×10²³ mol⁻¹; 1 MeV = 1,6×10⁻¹³ J. Năng lượng tỏa ra khi 1 mol hạt nhân ³₂He tham gia phản ứng hết (với lượng D dư) là bao nhiêu têra-jun? (1 TJ = 10¹² J; làm tròn đến hàng phần mười)",
    "answer": "1,8",
    "hint": "Tính độ hụt khối của một phản ứng, đổi ra MeV rồi ra jun, sau đó nhân với số hạt nhân trong 1 mol; cuối cùng đổi sang têra-jun.",
    "explanation": "Bước 1: Năng lượng tỏa ra mỗi phản ứng Q = (m_D + m_He3 − m_He4 − m_p) × 931,5 MeV: tổng khối lượng trước 2,0136 + 3,0149 = 5,0285 u, tổng khối lượng sau 4,0015 + 1,0073 = 5,0088 u.\nBước 2: Δm = 5,0285 − 5,0088 = 0,0197 u; Q = 0,0197 × 931,5 ≈ 18,35 MeV, tức 18,35 × 1,6×10⁻¹³ ≈ 2,936×10⁻¹² J.\nBước 3: 1 mol ³He gồm 6,02×10²³ hạt, mỗi hạt tham gia một phản ứng nên E = 6,02×10²³ × 2,936×10⁻¹² ≈ 1,767×10¹² J ≈ 1,8 TJ.\nKiểm tra: so với phản ứng hóa học (cỡ 10⁵ J/mol), năng lượng nhiệt hạch lớn hơn khoảng 10⁷ lần, phù hợp bậc độ lớn.\nLỗi thường gặp: quên đổi MeV ra J, đổi sai đơn vị têra-jun (10¹² J), hoặc lấy N_A = 6,02×10²⁶.\nĐáp số: 1,8 (TJ)"
  },
  {
    "id": "P12X_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chu trình khí lí tưởng trên đồ thị p - V: nhiệt độ, công và nhiệt",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một lượng khí lí tưởng thực hiện chu trình 1→2→3→4→1 biểu diễn trên đồ thị p - V (p tính bằng 10⁵ Pa, V tính bằng lít) với bốn trạng thái: trạng thái 1 có p = 2,0 và V = 1,0; trạng thái 2 có p = 2,0 và V = 3,0; trạng thái 3 có p = 1,0 và V = 3,0; trạng thái 4 có p = 1,0 và V = 1,0. Các quá trình 1→2 và 3→4 là đẳng áp, các quá trình 2→3 và 4→1 là đẳng tích. Nhiệt độ ở trạng thái 1 là T₁ = 300 K. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong quá trình 2→3, khí không thực hiện công và tỏa nhiệt ra môi trường.",
      "Nhiệt độ của khí ở trạng thái 4 là 100 K.",
      "Trong quá trình 1→2, khí thực hiện công 400 J.",
      "Công tổng cộng mà khí thực hiện trong cả chu trình bằng 400 J."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng pV/T = hằng số để so sánh nhiệt độ các trạng thái; công trong quá trình đẳng áp là A = pΔV, còn công của cả chu trình bằng diện tích hình bao đồ thị p - V.",
    "explanation": "Bước 1: Đọc đồ thị: 1→2 đẳng áp giãn nở (p = 2,0×10⁵ Pa, V tăng từ 1,0 lên 3,0 lít), 2→3 đẳng tích giảm áp, 3→4 đẳng áp nén (p = 1,0×10⁵ Pa), 4→1 đẳng tích tăng áp. Dùng pV/T = hằng số với p₁V₁ = 2,0×10⁵ × 1,0×10⁻³ = 200 J ứng với T₁ = 300 K; công của quá trình đẳng áp A = pΔV.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 2→3 đẳng tích nên A = 0; áp suất giảm nên nhiệt độ giảm (từ 900 K xuống 450 K), ΔU < 0; theo ΔU = Q + A suy ra Q = ΔU < 0, khí tỏa nhiệt.\nÝ b) SAI vì p₄V₄ = 1,0×10⁵ × 1,0×10⁻³ = 100 J, bằng một nửa p₁V₁ = 200 J nên T₄ = 150 K (không phải 100 K).\nÝ c) ĐÚNG vì 1→2 đẳng áp giãn nở: công khí sinh ra A = pΔV = 2,0×10⁵ × 2,0×10⁻³ = 400 J.\nÝ d) SAI vì công tổng cộng bằng diện tích hình chữ nhật = (2,0 − 1,0)×10⁵ × (3,0 − 1,0)×10⁻³ = 200 J; con số 400 J chỉ là công sinh ra ở giai đoạn 1→2, chưa trừ công 200 J mà khí nhận vào ở giai đoạn 3→4.\nMẹo: công trong chu trình bằng diện tích hình bao đồ thị p - V; chu trình đi theo chiều kim đồng hồ thì khí sinh công."
  },
  {
    "id": "P12X_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thí nghiệm đo nhiệt dung riêng của kim loại bằng nhiệt lượng kế",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm xác định nhiệt dung riêng của một khối kim loại: khối kim loại khối lượng 0,20 kg được đun nóng tới 100 °C rồi thả nhanh vào nhiệt lượng kế chứa 0,30 kg nước ở 20,0 °C. Nhiệt độ khi cân bằng là 26,0 °C. Cho nhiệt dung riêng của nước là 4200 J/(kg·K); coi nhiệt dung của nhiệt lượng kế bằng 0 và không có thất thoát nhiệt ra môi trường. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nhiệt lượng mà nước thu vào là 7560 J.",
      "Nhiệt dung riêng của kim loại xấp xỉ 511 J/(kg·K).",
      "Nếu thực tế có thất thoát nhiệt ra môi trường thì giá trị nhiệt dung riêng của kim loại tính từ thí nghiệm sẽ lớn hơn giá trị thực.",
      "Nếu tính thêm một nhiệt lượng kế bằng nhôm khối lượng 50 g (nhiệt dung riêng 880 J/(kg·K), ban đầu cũng ở 20,0 °C và cân bằng ở 26,0 °C) thì nhiệt dung riêng của kim loại tính được xấp xỉ 529 J/(kg·K)."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Viết phương trình cân bằng nhiệt: nhiệt tỏa ra của kim loại bằng tổng nhiệt thu vào của nước (và nhiệt lượng kế nếu có); chú ý độ biến thiên nhiệt độ của từng vật.",
    "explanation": "Bước 1: Phương trình cân bằng nhiệt: nhiệt tỏa ra của vật nóng bằng tổng nhiệt thu vào của các vật lạnh. Kim loại tỏa Q = m_k·c_k·(100 − 26,0); nước thu Q = m_n·c_n·(26,0 − 20,0).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Q_thu = 0,30 × 4200 × (26,0 − 20,0) = 7560 J.\nÝ b) ĐÚNG vì c_k = Q/[m_k(100 − 26,0)] = 7560/(0,20 × 74,0) ≈ 511 J/(kg·K).\nÝ c) SAI vì nếu có thất thoát nhiệt thì nhiệt do kim loại tỏa ra lớn hơn nhiệt nước thu vào, trong khi ta chỉ tính từ phần nước thu: giá trị c_k tính được nhỏ hơn giá trị thực chứ không lớn hơn.\nÝ d) ĐÚNG vì khi tính thêm nhiệt lượng kế nhôm cùng tăng 6,0 K: Q_thu = 7560 + 0,050 × 880 × 6,0 = 7824 J nên c_k = 7824/14,8 ≈ 529 J/(kg·K).\nMẹo: nếu bỏ sót vật thu nhiệt (nhiệt lượng kế) hoặc có thất thoát nhiệt thì giá trị đo được của c_k thấp hơn giá trị thực."
  },
  {
    "id": "P12X_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Bơm không khí vào săm xe trong quá trình đẳng nhiệt",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Săm xe có thể tích 2,0 lít (coi không đổi), ban đầu chứa không khí ở áp suất 1,0 atm. Dùng bơm tay, mỗi lần bơm đưa vào săm 0,20 lít không khí ở áp suất 1,0 atm. Coi nhiệt độ không đổi trong suốt quá trình bơm. Cần bơm bao nhiêu lần để áp suất khí trong săm đạt 2,5 atm?",
    "answer": "15",
    "hint": "Trong quá trình đẳng nhiệt, tổng tích p·V của toàn bộ lượng khí được bảo toàn; đừng quên lượng khí đã có sẵn trong săm trước khi bơm.",
    "explanation": "Bước 1: Quá trình bơm là đẳng nhiệt nên tổng tích p·V (tức lượng khí, tính ở cùng nhiệt độ) của toàn bộ khí được bảo toàn: p·V của khí trong săm sau n lần bơm bằng p·V của khí có sẵn trong săm cộng với p·V của khí bơm thêm vào.\nBước 2: Trước khi bơm: p·V = 1,0 × 2,0 = 2,0 atm·lít. Mỗi lần bơm đưa vào 1,0 × 0,20 = 0,20 atm·lít. Sau n lần: 2,5 × 2,0 = 5,0 = 2,0 + 0,20n.\nBước 3: n = (5,0 − 2,0)/0,20 = 15 lần.\nKiểm tra: sau 15 lần, tổng p·V = 2,0 + 15 × 0,20 = 5,0 atm·lít, áp suất p = 5,0/2,0 = 2,5 atm, khớp đề bài.\nLỗi thường gặp: quên rằng săm đã có sẵn 2,0 lít khí ở 1,0 atm (khi đó cho 25 lần), hoặc coi mỗi lần bơm làm tăng áp suất thêm 0,20 atm.\nĐáp số: 15 (lần)"
  },
  {
    "id": "P12X_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Động cơ nhiệt thực có hiệu suất bằng một phần hiệu suất Carnot",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một động cơ nhiệt thực có hiệu suất bằng 60% hiệu suất cực đại có thể có (hiệu suất Carnot) khi làm việc giữa nguồn nóng 527 °C và nguồn lạnh 27 °C. Trong mỗi chu trình, động cơ nhận từ nguồn nóng nhiệt lượng 4,00 kJ. Nhiệt lượng động cơ tỏa ra cho nguồn lạnh trong mỗi chu trình là bao nhiêu jun (J)?",
    "answer": "2500",
    "hint": "Đổi nhiệt độ sang kelvin trước khi tính hiệu suất Carnot; hiệu suất thực bằng 60% giá trị đó, từ đó suy ra công rồi nhiệt tỏa ra cho nguồn lạnh.",
    "explanation": "Bước 1: Hiệu suất cực đại (Carnot) giữa T₁ = 527 + 273 = 800 K và T₂ = 27 + 273 = 300 K: H_max = 1 − T₂/T₁ = 1 − 300/800 = 0,625.\nBước 2: Hiệu suất của động cơ thực: H = 0,60 × 0,625 = 0,375. Công mỗi chu trình A = H·Q₁ = 0,375 × 4000 = 1500 J.\nBước 3: Nhiệt tỏa ra cho nguồn lạnh: Q₂ = Q₁ − A = 4000 − 1500 = 2500 J.\nKiểm tra: Q₂/Q₁ = 2500/4000 = 0,625 = 1 − H, khớp; Q₂ nhỏ hơn Q₁ phù hợp với bảo toàn năng lượng.\nLỗi thường gặp: dùng độ C thay vì kelvin (cho H_max = 1 − 27/527 ≈ 0,95), hoặc lấy nhiệt tỏa ra bằng công (1500 J).\nĐáp số: 2500 (J)"
  },
  {
    "id": "P12X_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tia α, β⁻, γ trong từ trường đều",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nguồn phóng xạ phát đồng thời các tia α, β⁻ và γ. Chùm tia đi vào vùng từ trường đều có cảm ứng từ B = 0,50 T, các véc-tơ vận tốc vuông góc với đường sức từ. Giả sử hạt α có tốc độ 1,5×10⁷ m/s, hạt β⁻ (electron) có tốc độ 3,0×10⁷ m/s. Cho m_α = 6,64×10⁻²⁷ kg, q_α = 3,2×10⁻¹⁹ C; m_e = 9,1×10⁻³¹ kg, e = 1,6×10⁻¹⁹ C; bỏ qua hiệu ứng tương đối tính. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tia γ không bị lệch trong từ trường vì không mang điện.",
      "Tia α và tia β⁻ bị lệch về hai phía ngược nhau.",
      "Bán kính quỹ đạo của hạt α xấp xỉ 6,2 cm.",
      "Bán kính quỹ đạo của hạt β⁻ chỉ khoảng 0,34 mm, nhỏ hơn rất nhiều so với của hạt α."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Lực Lorentz chỉ tác dụng lên hạt mang điện; bán kính quỹ đạo r = mv/(|q|B) nên hãy tính riêng cho từng loại hạt rồi so sánh.",
    "explanation": "Bước 1: Tia γ không mang điện nên không bị lệch trong từ trường; hạt α (điện tích dương) và hạt β⁻ (điện tích âm) bị lực Lorentz làm lệch về hai phía ngược nhau và chuyển động tròn với bán kính r = mv/(|q|B).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì tia γ là sóng điện từ, không có điện tích nên lực Lorentz tác dụng lên nó bằng 0.\nÝ b) ĐÚNG vì hạt α mang điện dương, electron mang điện âm: với cùng chiều vận tốc và cùng từ trường, lực Lorentz tác dụng lên chúng ngược hướng nhau.\nÝ c) SAI vì r_α = 6,64×10⁻²⁷ × 1,5×10⁷/(3,2×10⁻¹⁹ × 0,50) ≈ 0,62 m = 62 cm (giá trị 6,2 cm sai một bậc độ lớn).\nÝ d) ĐÚNG vì r_e = 9,1×10⁻³¹ × 3,0×10⁷/(1,6×10⁻¹⁹ × 0,50) ≈ 3,4×10⁻⁴ m ≈ 0,34 mm, nhỏ hơn r_α khoảng 1800 lần.\nMẹo: bán kính r tỉ lệ với m·v/(|q|B); hạt rất nhẹ như electron cho quỹ đạo rất nhỏ ngay cả khi tốc độ lớn."
  },
  {
    "id": "P12X_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Định tuổi mẫu xương cổ bằng phương pháp carbon-14",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Để xác định tuổi của một mẫu xương cổ, người ta đo độ phóng xạ của ¹⁴₆C trong mẫu. Một gam carbon lấy từ cơ thể sinh vật sống có độ phóng xạ 12,0 phân rã/phút, còn một gam carbon lấy từ mẫu xương cổ có độ phóng xạ 3,0 phân rã/phút. Chu kì bán rã của ¹⁴₆C là 5730 năm; coi độ phóng xạ ban đầu của mẫu xương bằng độ phóng xạ của sinh vật sống. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tuổi của mẫu xương cổ xấp xỉ 11 460 năm.",
      "Nếu một mẫu khác có độ phóng xạ 6,0 phân rã/phút trên mỗi gam carbon thì tuổi của nó là 5730 năm.",
      "Một mẫu có tuổi 17 190 năm có độ phóng xạ 2,0 phân rã/phút trên mỗi gam carbon.",
      "Có thể dùng ¹⁴C để định tuổi một mẫu hóa thạch 10 triệu năm tuổi vì chu kì bán rã 5730 năm là rất dài."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính tỉ số H/H₀ rồi suy ra số chu kì bán rã đã trải qua theo H = H₀·2^(−t/T); so sánh thời gian 10 triệu năm với chu kì bán rã.",
    "explanation": "Bước 1: Độ phóng xạ H = H₀·2^(−t/T). Mẫu sống có H₀ = 12,0 phân rã/phút/g. Mẫu cổ có H = 3,0 nên H/H₀ = 1/4 = 2^(−2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì H/H₀ = 3,0/12,0 = 1/4 = 2^(−2) nên t = 2T = 2 × 5730 = 11 460 năm.\nÝ b) ĐÚNG vì H = 6,0 = H₀/2 nên đã trải qua đúng 1 chu kì, t = T = 5730 năm.\nÝ c) SAI vì 17 190 năm = 3T nên H = 12,0/2³ = 1,5 phân rã/phút/g, không phải 2,0.\nÝ d) SAI vì 10 triệu năm tương đương khoảng 1,7×10³ chu kì bán rã của ¹⁴C; sau thời gian đó lượng ¹⁴C còn lại quá nhỏ để đo được, phương pháp ¹⁴C chỉ dùng cho các mẫu cỡ vài chục nghìn năm (tối đa khoảng 50 000 năm); mẫu cổ hơn phải dùng đồng vị có chu kì bán rã dài hơn nhiều như ²³⁸U hoặc ⁴⁰K.\nMẹo: số chu kì n = log₂(H₀/H); mỗi chu kì độ phóng xạ giảm đi một nửa."
  },
  {
    "id": "P12X_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Bán kính quỹ đạo của hạt α phát ra từ phân rã radon trong từ trường",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Hạt α phát ra từ phân rã ²²²Rn có động năng 5,49 MeV, bay vuông góc vào từ trường đều có cảm ứng từ B = 1,0 T. Cho m_α = 6,64×10⁻²⁷ kg, q_α = 3,2×10⁻¹⁹ C, 1 MeV = 1,6×10⁻¹³ J; bỏ qua hiệu ứng tương đối tính. Bán kính quỹ đạo tròn của hạt α là bao nhiêu mét (m)? (làm tròn đến hàng phần trăm)",
    "answer": "0,34",
    "hint": "Đổi động năng sang jun, suy ra động lượng p = √(2mK), rồi dùng r = p/(|q|B); nhớ hạt α mang điện tích 2e.",
    "explanation": "Bước 1: Động năng K = ½mv² nên động lượng p = mv = √(2mK). Bán kính quỹ đạo trong từ trường r = mv/(|q|B) = √(2mK)/(|q|B). Đổi K = 5,49 MeV = 5,49 × 1,6×10⁻¹³ = 8,784×10⁻¹³ J.\nBước 2: 2mK = 2 × 6,64×10⁻²⁷ × 8,784×10⁻¹³ ≈ 1,1665×10⁻³⁸ nên √(2mK) ≈ 1,080×10⁻¹⁹ kg·m/s.\nBước 3: r = 1,080×10⁻¹⁹/(3,2×10⁻¹⁹ × 1,0) ≈ 0,3375 m ≈ 0,34 m.\nKiểm tra: tốc độ hạt α v = √(2K/m) ≈ 1,63×10⁷ m/s (cỡ 5% tốc độ ánh sáng, vẫn dùng được công thức cổ điển) và r = mv/(qB) = 6,64×10⁻²⁷ × 1,63×10⁷/3,2×10⁻¹⁹ ≈ 0,338 m, khớp.\nLỗi thường gặp: quên đổi MeV sang J, quên nhân 2 trong 2mK, hoặc dùng điện tích e thay cho 2e (cho 0,68 m).\nĐáp số: 0,34 (m)"
  },
  {
    "id": "P12X_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lượng chì tạo thành từ phóng xạ polonium-210",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một mẫu ²¹⁰₈₄Po nguyên chất khối lượng 8,4 g có chu kì bán rã 138 ngày; mỗi hạt nhân Po phân rã α tạo thành một hạt nhân chì ²⁰⁶₈₂Pb bền. Coi khối lượng mol của Po là 210 g/mol và của Pb là 206 g/mol. Sau thời gian bằng 3 chu kì bán rã kể từ lúc đầu, khối lượng chì tạo thành là bao nhiêu gam? (làm tròn đến hàng phần mười)",
    "answer": "7,2",
    "hint": "Tính phần Po đã phân rã sau 3 chu kì, đổi ra số mol; số mol Pb tạo thành bằng số mol Po đã phân rã, rồi nhân với khối lượng mol của Pb.",
    "explanation": "Bước 1: Sau 3 chu kì, lượng Po còn lại chiếm 1/2³ = 1/8 lượng ban đầu nên phần đã phân rã chiếm 1 − 1/8 = 7/8. Khối lượng Po đã phân rã: 8,4 × 7/8 = 7,35 g.\nBước 2: Số mol Po đã phân rã: n = 7,35/210 = 0,035 mol. Mỗi hạt nhân Po phân rã tạo ra một hạt nhân Pb nên số mol Pb tạo thành cũng bằng 0,035 mol.\nBước 3: Khối lượng chì m = n × 206 = 0,035 × 206 = 7,21 g ≈ 7,2 g.\nKiểm tra: tổng khối lượng Po còn lại (1,05 g) và Pb (7,21 g) bằng 8,26 g, nhỏ hơn 8,4 g ban đầu một lượng 0,14 g chính là khối lượng các hạt α bay đi (0,035 mol × 4 g/mol), khớp.\nLỗi thường gặp: lấy khối lượng Pb bằng khối lượng Po đã phân rã (7,35 g) hoặc dùng phần còn lại 1/8 thay cho 7/8.\nĐáp số: 7,2 (g)"
  }
];
