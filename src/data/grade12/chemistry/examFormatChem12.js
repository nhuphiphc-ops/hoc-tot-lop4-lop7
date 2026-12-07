// Hóa học 12 - Bài tập theo cấu trúc đề thi tốt nghiệp THPT: Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn.
// Mỗi tuần: 2 câu đúng/sai + 2 câu trả lời ngắn. Tệp này được sinh tự động từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_CHEM12 = [
  {
    "id": "C12X_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Điều chế ethyl acetate và phản ứng este hóa",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm điều chế ethyl acetate: cho vào ống nghiệm khô 1 mL ethanol, 1 mL acetic acid nguyên chất và vài giọt dung dịch H2SO4 đặc, lắc đều rồi đun cách thủy ở 65 – 70 °C trong khoảng 5 phút. Làm lạnh ống nghiệm, rót thêm vào khoảng 2 mL dung dịch NaCl bão hòa, quan sát thấy chất lỏng tách thành hai lớp. Xét tính đúng sai của các phát biểu sau (cho H = 1; C = 12; O = 16):",
    "options": [
      "H2SO4 đặc vừa là chất xúc tác vừa hút nước, giúp cân bằng của phản ứng este hóa chuyển dịch theo chiều tạo ester.",
      "Sau khi thêm dung dịch NaCl bão hòa, ethyl acetate nằm ở lớp trên vì ít tan trong nước muối và nhẹ hơn nước.",
      "Phản ứng este hóa là phản ứng một chiều nên nếu đun đủ lâu thì hiệu suất đạt 100%.",
      "Cho 12 g acetic acid phản ứng với 9,2 g ethanol, hiệu suất 60% thì thu được 10,56 g ethyl acetate."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Nhớ vai trò của H2SO4 đặc, tính thuận nghịch của phản ứng este hóa và cách tính hiệu suất theo chất thiếu.",
    "explanation": "Bước 1: Kiến thức nền: phản ứng este hóa CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O là phản ứng thuận nghịch, cần H2SO4 đặc làm xúc tác; ester tạo thành ít tan trong nước và nhẹ hơn nước (khối lượng riêng khoảng 0,9 g/mL).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì H2SO4 đặc xúc tác cho phản ứng và hút nước sinh ra, làm cân bằng chuyển dịch theo chiều thuận.\nÝ b) ĐÚNG vì NaCl bão hòa làm tăng khối lượng riêng và giảm khả năng hòa tan ester trong pha nước, nên ethyl acetate tách ra thành lớp nhẹ nằm phía trên.\nÝ c) SAI vì este hóa là phản ứng thuận nghịch, hệ đạt cân bằng nên hiệu suất không thể đạt 100% dù đun lâu; muốn tăng hiệu suất phải dùng dư một chất hoặc lấy bớt sản phẩm.\nÝ d) ĐÚNG vì n(CH3COOH) = 12/60 = 0,2 mol; n(C2H5OH) = 9,2/46 = 0,2 mol (đúng tỉ lệ 1 : 1); n(ester) = 0,2 × 60% = 0,12 mol; m = 0,12 × 88 = 10,56 g.\nMẹo: Gặp ý nêu hiệu suất, hãy so sánh số mol hai chất đầu để chọn chất thiếu rồi mới nhân với hiệu suất."
  },
  {
    "id": "C12X_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định ester qua phản ứng xà phòng hóa với NaOH dư",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Đun nóng 8,8 g ester đơn chức, mạch hở X (công thức phân tử C4H8O2) với 150 mL dung dịch NaOH 1M. Sau khi phản ứng xảy ra hoàn toàn, cô cạn dung dịch thu được 10,2 g chất rắn khan Y và một ancol Z (cho H = 1; C = 12; O = 16; Na = 23). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Có 4 đồng phân cấu tạo là ester đơn chức, mạch hở ứng với công thức phân tử C4H8O2.",
      "Sau phản ứng, trong chất rắn Y còn dư 0,05 mol NaOH.",
      "X có tên gọi là methyl propanoate.",
      "Khối lượng ancol Z thu được là 3,2 g."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính số mol X và NaOH để biết chất nào dư, trừ khối lượng NaOH dư khỏi chất rắn để tìm khối lượng và phân tử khối muối.",
    "explanation": "Bước 1: Dùng số mol để xác định chất dư rồi dựa vào khối lượng muối để tìm X. n(X) = 8,8/88 = 0,1 mol; n(NaOH) = 0,15 × 1 = 0,15 mol > 0,1 mol nên NaOH dư.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì các ester đơn chức, mạch hở C4H8O2 gồm: HCOOCH2CH2CH3, HCOOCH(CH3)2, CH3COOC2H5, C2H5COOCH3 (tổng cộng 4 đồng phân).\nÝ b) ĐÚNG vì n(NaOH phản ứng) = n(X) = 0,1 mol nên NaOH dư = 0,15 − 0,1 = 0,05 mol (tức 2 g).\nÝ c) SAI vì m(muối) = 10,2 − 2 = 8,2 g; M(muối) = 8,2/0,1 = 82 ứng với CH3COONa (nếu là C2H5COONa thì M = 96). Do đó X là CH3COOC2H5 (ethyl acetate), không phải methyl propanoate.\nÝ d) SAI vì ancol Z là C2H5OH, m = 0,1 × 46 = 4,6 g; giá trị 3,2 g là khối lượng của 0,1 mol CH3OH.\nMẹo: Khi đề cho NaOH dư, luôn tính phần NaOH dư trước và trừ khỏi khối lượng chất rắn khan rồi mới suy ra khối lượng muối."
  },
  {
    "id": "C12X_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Điều chế isoamyl acetate và tính hiệu suất este hóa",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Điều chế isoamyl acetate (dầu chuối): đun nóng 30 g acetic acid (M = 60) với 66 g isoamyl alcohol (C5H11OH, M = 88) có H2SO4 đặc làm xúc tác. Hiệu suất phản ứng tính theo chất thiếu là 80%. Khối lượng isoamyl acetate (CH3COOC5H11, M = 130) thu được là bao nhiêu gam? (Làm tròn kết quả đến hàng đơn vị.)",
    "answer": "52",
    "hint": "Phản ứng tỉ lệ mol 1 : 1; so sánh số mol hai chất đầu để chọn chất thiếu rồi nhân với hiệu suất và phân tử khối ester.",
    "explanation": "Bước 1: Phương trình CH3COOH + C5H11OH ⇌ CH3COOC5H11 + H2O (tỉ lệ 1 : 1 : 1). Đọc dữ kiện: n(acid) = 30/60 = 0,5 mol; n(ancol) = 66/88 = 0,75 mol.\nBước 2: Ancol dư nên acetic acid là chất thiếu, hiệu suất tính theo acid: n(ester) lí thuyết = 0,5 mol; n(ester) thực tế = 0,5 × 80% = 0,4 mol.\nBước 3: m = 0,4 × 130 = 52 g.\nKiểm tra: ester lí thuyết tối đa 0,5 × 130 = 65 g, thực tế 52 g bằng 80% của 65 g, đúng với hiệu suất.\nLỗi thường gặp: tính theo isoamyl alcohol (chất dư) sẽ ra 0,75 × 0,8 × 130 = 78 g, vượt quá lượng ester lí thuyết tối đa tính theo chất thiếu.\nĐáp số: 52"
  },
  {
    "id": "C12X_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt cháy hỗn hợp ester no, đơn chức, mạch hở",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Đốt cháy hoàn toàn m gam hỗn hợp hai ester no, đơn chức, mạch hở cần dùng 5,04 L khí O2 (đktc), thu được 4,48 L khí CO2 (đktc). Giá trị của m là bao nhiêu gam? (Làm tròn kết quả đến hàng phần mười nếu cần.)",
    "answer": "5,2",
    "hint": "Ester no, đơn chức, mạch hở có công thức CnH2nO2 nên số mol H2O bằng số mol CO2; dùng bảo toàn khối lượng hoặc bảo toàn nguyên tố oxygen.",
    "explanation": "Bước 1: Đặt công thức chung ester no, đơn chức, mạch hở là CnH2nO2: CnH2nO2 + (3n − 2)/2 O2 → nCO2 + nH2O. Đọc dữ kiện: n(O2) = 5,04/22,4 = 0,225 mol; n(CO2) = 4,48/22,4 = 0,2 mol.\nBước 2: Vì ester no đơn chức nên n(H2O) = n(CO2) = 0,2 mol. Bảo toàn nguyên tố O: 2.n(ester) + 2.n(O2) = 2.n(CO2) + n(H2O) → 2x + 0,45 = 0,4 + 0,2 → x = 0,075 mol.\nBước 3: Bảo toàn khối lượng: m = m(CO2) + m(H2O) − m(O2) = 0,2 × 44 + 0,2 × 18 − 0,225 × 32 = 8,8 + 3,6 − 7,2 = 5,2 g.\nKiểm tra: m = 14.n(CO2) + 32.n(ester) = 2,8 + 2,4 = 5,2 g, trùng khớp.\nLỗi thường gặp: quên rằng mỗi phân tử ester có 2 nguyên tử O khi bảo toàn nguyên tố, hoặc cho rằng n(H2O) khác n(CO2) với ester no đơn chức.\nĐáp số: 5,2"
  },
  {
    "id": "C12X_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chỉ số acid của chất béo",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Để xác định chỉ số acid của một mẫu chất béo, người ta hòa tan 5,6 g mẫu vào dung môi thích hợp rồi chuẩn độ acid béo tự do bằng dung dịch KOH 0,1M với chỉ thị phenolphthalein; đến khi dung dịch xuất hiện màu hồng nhạt bền thì đã dùng hết 10 mL dung dịch KOH. Chỉ số acid là số mg KOH cần để trung hòa acid béo tự do có trong 1 g chất béo (cho K = 39; O = 16; H = 1). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Acid béo tự do trong mẫu chất béo sinh ra do một phần triglyceride bị thủy phân trong quá trình bảo quản.",
      "Chỉ số acid của mẫu chất béo trên bằng 10.",
      "Chỉ số acid càng lớn thì chất béo càng ít bị thủy phân, chất lượng càng tốt.",
      "Để trung hòa acid béo tự do trong 28 g mẫu chất béo trên cần 25 mL dung dịch KOH 0,1M."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính khối lượng KOH (mg) đã dùng rồi chia cho khối lượng mẫu (g); suy ra ý nghĩa của chỉ số này đối với mức độ hỏng của chất béo.",
    "explanation": "Bước 1: Chỉ số acid = số mg KOH trung hòa acid béo tự do trong 1 g chất béo. Acid béo tự do phản ứng với KOH theo tỉ lệ mol 1 : 1: RCOOH + KOH → RCOOK + H2O.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi bảo quản lâu hoặc gặp hơi ẩm, enzyme hoặc vi sinh vật thủy phân một phần triglyceride tạo ra acid béo tự do và glycerol.\nÝ b) ĐÚNG vì n(KOH) = 0,010 × 0,1 = 0,001 mol, m(KOH) = 0,001 × 56 = 0,056 g = 56 mg; chỉ số acid = 56 mg / 5,6 g = 10.\nÝ c) SAI vì chỉ số acid càng lớn thì lượng acid béo tự do càng nhiều, tức chất béo đã bị thủy phân (ôi, hỏng) càng nhiều, chất lượng càng kém.\nÝ d) SAI vì 28 g mẫu cần 28 × 10 = 280 mg KOH = 0,005 mol, tương ứng V = 0,005/0,1 = 0,05 L = 50 mL (không phải 25 mL).\nMẹo: Đổi cẩn thận đơn vị mL sang L và g sang mg; chỉ số acid là đại lượng tỉ lệ thuận với khối lượng mẫu khi tính lượng KOH cần dùng."
  },
  {
    "id": "C12X_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Triglyceride chứa gốc palmitic và oleic: hidro hóa, xà phòng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Chất béo X là triglyceride được tạo bởi glycerol với 1 gốc palmitic (C15H31COO–) và 2 gốc oleic (C17H33COO–). Cho H = 1; C = 12; O = 16; Na = 23. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "X là chất béo no nên không làm mất màu nước bromine.",
      "Phân tử khối của X bằng 858.",
      "Hidro hóa hoàn toàn 8,58 g X (xúc tác Ni, nhiệt độ) cần dùng 0,672 L khí H2 (đktc).",
      "Xà phòng hóa hoàn toàn 8,58 g X bằng NaOH vừa đủ thu được 8,86 g muối."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Đếm số liên kết C=C trong phân tử X; tính phân tử khối từ glycerol và các acid béo; dùng bảo toàn khối lượng cho phản ứng xà phòng hóa.",
    "explanation": "Bước 1: X tạo từ glycerol (M = 92), palmitic acid (C15H31COOH, M = 256) và oleic acid (C17H33COOH, M = 282) nên M(X) = 92 + 256 + 2 × 282 − 3 × 18 = 858; n(X) = 8,58/858 = 0,01 mol. Mỗi gốc oleic có 1 liên kết C=C, vậy X có 2 liên kết C=C.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì X có 2 liên kết C=C nên là chất béo không no, cộng được với Br2 và làm mất màu nước bromine.\nÝ b) ĐÚNG vì M(X) = 92 + 256 + 564 − 54 = 858.\nÝ c) SAI vì n(H2) = 2 × 0,01 = 0,02 mol, V = 0,02 × 22,4 = 0,448 L; giá trị 0,672 L ứng với 3 liên kết C=C (như triolein).\nÝ d) ĐÚNG vì n(NaOH) = 3 × 0,01 = 0,03 mol, n(glycerol) = 0,01 mol (0,92 g); bảo toàn khối lượng: m(muối) = 8,58 + 0,03 × 40 − 0,92 = 8,86 g (kiểm tra: 0,01 × 278 + 0,02 × 304 = 8,86 g).\nMẹo: Với triglyceride, n(NaOH) = 3.n(chất béo) và n(glycerol) = n(chất béo); số mol H2 hay Br2 cộng vào bằng tổng số liên kết C=C ở các gốc acid."
  },
  {
    "id": "C12X_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sản xuất xà phòng từ chất béo với hiệu suất",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một nhà máy sản xuất xà phòng cho 8,9 tấn chất béo (coi chỉ chứa tristearin (C17H35COO)3C3H5, M = 890) phản ứng với dung dịch NaOH dư; hiệu suất phản ứng xà phòng hóa là 80%. Muối thu được (sodium stearate C17H35COONa, M = 306) được phối trộn phụ gia để thu xà phòng bánh có hàm lượng sodium stearate là 60% theo khối lượng. Khối lượng xà phòng bánh thu được là bao nhiêu tấn? (Làm tròn kết quả đến hàng phần mười.)",
    "answer": "12,2",
    "acceptedAnswers": [
      "12,24"
    ],
    "hint": "Mỗi mol tristearin cho 3 mol muối; nhân với hiệu suất rồi chia cho hàm lượng muối trong xà phòng bánh.",
    "explanation": "Bước 1: Phương trình (C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3. n(tristearin) = 8,9.10^6 g / 890 = 1.10^4 mol (tức 10 kmol).\nBước 2: n(sodium stearate) lí thuyết = 3 × 1.10^4 = 3.10^4 mol; với H = 80% thì n thực tế = 2,4.10^4 mol; m = 2,4.10^4 × 306 = 7,344.10^6 g = 7,344 tấn.\nBước 3: Xà phòng bánh chứa 60% sodium stearate nên m = 7,344/0,6 = 12,24 tấn; làm tròn đến hàng phần mười được 12,2 tấn.\nKiểm tra: 12,24 × 0,6 = 7,344 tấn, trùng với khối lượng muối đã tính.\nLỗi thường gặp: quên nhân 3 vì mỗi phân tử chất béo cho 3 phân tử muối, quên chia cho 60% hàm lượng muối, hoặc nhầm đơn vị tấn và gam.\nĐáp số: 12,2"
  },
  {
    "id": "C12X_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chỉ số iod của chất béo",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Chỉ số iod của chất béo là số gam iod (I2) có thể cộng vào các liên kết C=C trong 100 g chất béo. Mẫu chất béo X chỉ gồm triolein (C17H33COO)3C3H5 (M = 884) và tristearin; kết quả phân tích cho thấy chỉ số iod của X bằng 43,1. Cho I = 127. Phần trăm khối lượng triolein trong X là bao nhiêu? (Làm tròn kết quả đến hàng đơn vị.)",
    "answer": "50",
    "hint": "Tính chỉ số iod của triolein nguyên chất (mỗi phân tử có 3 liên kết C=C), tristearin là chất béo no nên không cộng iod.",
    "explanation": "Bước 1: Triolein có 3 liên kết C=C nên 1 mol triolein cộng tối đa 3 mol I2: (C17H33COO)3C3H5 + 3I2 → sản phẩm no. Phân tử khối M(I2) = 2 × 127 = 254.\nBước 2: Chỉ số iod của triolein nguyên chất = (3 × 254 / 884) × 100 = 86,2 (g I2/100 g chất béo). Tristearin no nên chỉ số iod bằng 0.\nBước 3: Gọi x là phần trăm khối lượng triolein trong X thì chỉ số iod của X = 86,199 × x: 43,1 = 86,199 × x nên x = 0,5 = 50%.\nKiểm tra: 100 g X chứa 50 g triolein = 50/884 mol, cộng 3 × 50/884 × 254 = 43,1 g I2, đúng với đề bài.\nLỗi thường gặp: quên nhân 3 liên kết C=C, hoặc dùng M(I) = 127 thay cho M(I2) = 254 nên chỉ số iod bị tính sai một nửa.\nĐáp số: 50"
  },
  {
    "id": "C12X_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thí nghiệm tráng bạc của glucose",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm tráng bạc: cho 1 mL dung dịch AgNO3 1% vào ống nghiệm sạch, nhỏ từng giọt dung dịch NH3 5% đến khi kết tủa sinh ra tan hết; thêm tiếp 1 mL dung dịch glucose 10%, đun nóng nhẹ trong cốc nước nóng khoảng 60 – 70 °C thì thấy có lớp bạc sáng bám vào thành ống nghiệm (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thí nghiệm chứng tỏ trong dung dịch glucose có một lượng nhỏ dạng mạch hở chứa nhóm chức aldehyde (–CHO).",
      "Trong phản ứng trên, glucose đóng vai trò chất oxi hóa còn ion Ag+ bị khử thành Ag.",
      "Fructose cũng cho phản ứng tráng bạc vì trong môi trường base nó chuyển hóa thành glucose.",
      "Tráng bạc hoàn toàn 27 g glucose thu được 32,4 g Ag."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Xác định chất khử, chất oxi hóa trong phản ứng; nhớ glucose và fructose chuyển hóa qua lại trong môi trường base; 1 mol glucose cho bao nhiêu mol Ag?",
    "explanation": "Bước 1: Glucose ở dạng mạch hở có nhóm –CHO nên bị [Ag(NH3)2]OH oxi hóa: C5H11O5CHO + 2[Ag(NH3)2]OH → C5H11O5COONH4 + 2Ag + 3NH3 + H2O; 1 mol glucose tạo 2 mol Ag.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì chỉ dạng mạch hở (có –CHO) mới tạo bạc; dạng vòng và dạng mạch hở tồn tại cân bằng trong dung dịch.\nÝ b) SAI vì glucose bị oxi hóa (–CHO thành –COONH4) nên là chất khử; ion Ag+ mới là chất oxi hóa, bị khử thành Ag.\nÝ c) ĐÚNG vì trong môi trường base (NH3), fructose chuyển hóa qua lại với glucose nên cũng cho phản ứng tráng bạc.\nÝ d) ĐÚNG vì n(glucose) = 27/180 = 0,15 mol, n(Ag) = 2 × 0,15 = 0,3 mol, m(Ag) = 0,3 × 108 = 32,4 g.\nMẹo: Muốn phân biệt glucose và fructose phải dùng nước bromine (chỉ glucose làm mất màu), không dùng AgNO3/NH3."
  },
  {
    "id": "C12X_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lên men glucose và hấp thụ CO2 vào dung dịch nước vôi",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một cơ sở sản xuất ethanol sinh học lên men 360 g glucose (C6H12O6) với hiệu suất 80% theo phương trình C6H12O6 → 2C2H5OH + 2CO2 (xúc tác enzyme). Toàn bộ khí CO2 sinh ra được hấp thụ vào 2 L dung dịch Ca(OH)2 1M (cho H = 1; C = 12; O = 16; Ca = 40; thể tích khí đo ở đktc). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng lên men ethanol của glucose cần xúc tác H2SO4 đặc ở 170 °C.",
      "Khối lượng ethanol thu được là 184 g.",
      "Thể tích khí CO2 sinh ra là 71,68 L.",
      "Khối lượng kết tủa thu được sau khi hấp thụ toàn bộ CO2 vào dung dịch Ca(OH)2 là 80 g."
    ],
    "answers": [
      false,
      false,
      true,
      true
    ],
    "hint": "Tính số mol glucose phản ứng thực tế, suy ra CO2 và ethanol; so sánh tỉ lệ n(OH−) : n(CO2) để biết muối tạo thành.",
    "explanation": "Bước 1: n(glucose) = 360/180 = 2 mol; lượng phản ứng thực tế = 2 × 80% = 1,6 mol, cho n(C2H5OH) = n(CO2) = 2 × 1,6 = 3,2 mol.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì lên men ethanol dùng xúc tác enzyme (men rượu) ở khoảng 30 – 35 °C; H2SO4 đặc ở 170 °C là điều kiện tách nước của ethanol tạo ethylene.\nÝ b) SAI vì m(C2H5OH) = 3,2 × 46 = 147,2 g; giá trị 184 g ứng với hiệu suất 100%.\nÝ c) ĐÚNG vì V(CO2) = 3,2 × 22,4 = 71,68 L.\nÝ d) ĐÚNG vì n(Ca(OH)2) = 2 mol nên n(OH−) = 4 mol; tỉ lệ n(OH−)/n(CO2) = 4/3,2 = 1,25 (nằm giữa 1 và 2) nên tạo cả CO3^2− và HCO3−: n(CO3^2−) = n(OH−) − n(CO2) = 4 − 3,2 = 0,8 mol < n(Ca^2+) = 2 mol, nên m(CaCO3) = 0,8 × 100 = 80 g.\nMẹo: Với CO2 và dung dịch kiềm, nếu 1 < n(OH−)/n(CO2) < 2 thì dùng n(CO3^2−) = n(OH−) − n(CO2), sau đó so sánh với số mol ion kim loại để tìm kết tủa."
  },
  {
    "id": "C12X_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Phân biệt glucose và fructose bằng nước bromine",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hỗn hợp X gồm glucose và fructose có tổng khối lượng 54 g. Cho X tác dụng vừa đủ với dung dịch nước bromine thì cần dùng 0,1 mol Br2 (chỉ glucose phản ứng với nước bromine theo tỉ lệ mol 1 : 1; fructose không phản ứng). Cho H = 1; C = 12; O = 16. Phần trăm khối lượng của glucose trong X là bao nhiêu? (Làm tròn kết quả đến hàng phần mười.)",
    "answer": "33,3",
    "hint": "Chỉ nhóm –CHO của glucose bị nước bromine oxi hóa; từ số mol Br2 suy ra số mol glucose rồi đổi sang khối lượng.",
    "explanation": "Bước 1: Chỉ glucose phản ứng với nước bromine: C5H11O5CHO + Br2 + H2O → C5H11O5COOH + 2HBr (tỉ lệ 1 : 1). Vậy n(glucose) = n(Br2) = 0,1 mol.\nBước 2: M(glucose) = M(C6H12O6) = 180 nên m(glucose) = 0,1 × 180 = 18 g.\nBước 3: %m(glucose) = 18/54 × 100% = 33,3% (khối lượng fructose là 36 g).\nKiểm tra: 18 g + 36 g = 54 g; fructose chiếm 66,7%, tổng hai phần trăm là 100%.\nLỗi thường gặp: cho rằng cả fructose cũng làm mất màu nước bromine nên lấy n(X) = n(Br2), hoặc dùng nhầm tỉ lệ mol 1 : 2 giữa glucose và Br2.\nĐáp số: 33,3"
  },
  {
    "id": "C12X_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Năng lượng từ sự oxi hóa glucose trong cơ thể",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong cơ thể, glucose bị oxi hóa hoàn toàn theo phương trình C6H12O6 + 6O2 → 6CO2 + 6H2O, giải phóng 2803 kJ cho mỗi mol glucose. Một bệnh nhân được truyền 500 mL dung dịch glucose 5% (5 g glucose trong 100 mL dung dịch). Nếu toàn bộ lượng glucose này bị oxi hóa hoàn toàn thì năng lượng tối đa được giải phóng là bao nhiêu kJ? (Cho H = 1; C = 12; O = 16; làm tròn kết quả đến hàng đơn vị.)",
    "answer": "389",
    "hint": "Tính khối lượng glucose có trong 500 mL dung dịch 5%, đổi sang số mol rồi nhân với năng lượng của mỗi mol; chỉ làm tròn ở kết quả cuối.",
    "explanation": "Bước 1: Khối lượng glucose trong 500 mL dung dịch 5%: m = 500/100 × 5 = 25 g; n = 25/180 = 0,1389 mol (M = 180).\nBước 2: Mỗi mol glucose oxi hóa hoàn toàn giải phóng 2803 kJ nên Q = n × 2803 = (25/180) × 2803.\nBước 3: Q = 0,13889 × 2803 = 389,3 kJ, làm tròn đến hàng đơn vị được 389 kJ.\nKiểm tra: 1 g glucose cho 2803/180 = 15,57 kJ, 25 g cho khoảng 389 kJ (khoảng 93 kcal), hợp lí với thực tế của dịch truyền glucose 5%.\nLỗi thường gặp: hiểu 5% là 5 g trong 500 mL (chỉ được 5 g thay vì 25 g), hoặc làm tròn số mol quá sớm (0,14 mol) làm kết quả lệch thành 392 kJ.\nĐáp số: 389"
  },
  {
    "id": "C12X_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thí nghiệm thủy phân saccharose và thử tráng bạc",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm: Ống nghiệm (1) chứa 2 mL dung dịch saccharose 5% và 1 mL dung dịch AgNO3 trong NH3, đun nóng nhẹ: không thấy bạc xuất hiện. Ống nghiệm (2) chứa 2 mL dung dịch saccharose 5% và vài giọt H2SO4 loãng, đun sôi nhẹ 5 phút, để nguội, trung hòa acid bằng NaHCO3 đến khi hết bọt khí, thêm 1 mL dung dịch AgNO3 trong NH3 rồi đun nóng nhẹ: thấy lớp bạc bám vào thành ống nghiệm (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ống (1) không có bạc vì saccharose không còn nhóm –OH hemiacetal tự do nên không chuyển được sang dạng mạch hở chứa nhóm –CHO.",
      "Sản phẩm thủy phân saccharose trong ống (2) chỉ gồm glucose.",
      "Cần trung hòa H2SO4 trước khi thử tráng bạc vì phản ứng tráng bạc không thực hiện được trong môi trường acid.",
      "Thủy phân hoàn toàn 34,2 g saccharose rồi cho toàn bộ sản phẩm tráng bạc hoàn toàn thì thu được 21,6 g Ag."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Xét cấu tạo saccharose (hai gốc đường nối qua nguyên tử O glycoside), sản phẩm thủy phân và số mol Ag tạo ra từ mỗi mol monosaccharide.",
    "explanation": "Bước 1: Saccharose C12H22O11 (M = 342) là disaccharide gồm gốc glucose và gốc fructose nối qua liên kết glycoside, không có nhóm –OH hemiacetal tự do. Thủy phân: C12H22O11 + H2O → C6H12O6 (glucose) + C6H12O6 (fructose).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì hai nhóm –OH hemiacetal đã tham gia tạo liên kết glycoside nên saccharose không mở vòng thành dạng –CHO, không tráng bạc khi chưa thủy phân.\nÝ b) SAI vì sản phẩm thủy phân gồm cả glucose và fructose với tỉ lệ mol 1 : 1.\nÝ c) ĐÚNG vì H+ phá hủy phức [Ag(NH3)2]OH; phản ứng tráng bạc cần môi trường base (NH3), nên phải trung hòa acid dư trước.\nÝ d) SAI vì n(saccharose) = 34,2/342 = 0,1 mol cho 0,1 mol glucose và 0,1 mol fructose; mỗi chất tạo 2 mol Ag nên n(Ag) = 0,4 mol, m = 43,2 g (không phải 21,6 g).\nMẹo: Khi tính bạc từ saccharose đã thủy phân, nhớ cả glucose lẫn fructose đều cho 2 Ag nên 1 mol saccharose cho tối đa 4 mol Ag."
  },
  {
    "id": "C12X_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân không hoàn toàn saccharose và tráng bạc hỗn hợp sản phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Thủy phân 68,4 g saccharose trong dung dịch H2SO4 loãng, đun nóng với hiệu suất 75%, thu được dung dịch X chứa glucose, fructose và saccharose dư (cho H = 1; C = 12; O = 16; Ag = 108). Trung hòa acid trong X rồi cho tác dụng với lượng dư dung dịch AgNO3 trong NH3, đun nóng. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phân tử saccharose gồm hai gốc glucose liên kết với nhau qua liên kết glycoside.",
      "Trong dung dịch X có 0,15 mol glucose và 0,15 mol fructose.",
      "Trong dung dịch X có 17,1 g saccharose chưa bị thủy phân.",
      "Khối lượng Ag thu được sau phản ứng tráng bạc là 32,4 g."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Tính số mol saccharose ban đầu, lượng đã thủy phân theo hiệu suất, rồi xác định chất nào tham gia tráng bạc.",
    "explanation": "Bước 1: n(saccharose) = 68,4/342 = 0,2 mol; lượng đã thủy phân = 0,2 × 75% = 0,15 mol; còn dư 0,2 − 0,15 = 0,05 mol. Mỗi mol saccharose phản ứng cho 1 mol glucose và 1 mol fructose.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì saccharose gồm một gốc α-glucose và một gốc β-fructose liên kết qua liên kết glycoside, không phải hai gốc glucose.\nÝ b) ĐÚNG vì lượng saccharose bị thủy phân là 0,15 mol nên X có 0,15 mol glucose và 0,15 mol fructose.\nÝ c) ĐÚNG vì m(saccharose dư) = 0,05 × 342 = 17,1 g.\nÝ d) SAI vì glucose và fructose đều cho 2 Ag: n(Ag) = 2 × (0,15 + 0,15) = 0,6 mol, m = 0,6 × 108 = 64,8 g (saccharose dư không tráng bạc); giá trị 32,4 g chỉ đúng khi bỏ sót fructose.\nMẹo: Với bài thủy phân không hoàn toàn, luôn tách riêng phần saccharose dư (không tráng bạc) và phần sản phẩm thủy phân (cả hai đều tráng bạc)."
  },
  {
    "id": "C12X_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân saccharose với hiệu suất rồi tráng bạc",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Thủy phân m gam saccharose trong môi trường acid với hiệu suất 60%, trung hòa acid trong dung dịch sau phản ứng rồi cho tác dụng với lượng dư dung dịch AgNO3 trong NH3, đun nóng, thu được 43,2 g Ag (saccharose chưa bị thủy phân không tham gia phản ứng tráng bạc; glucose và fructose đều tạo 2 mol Ag trên mỗi mol). Giá trị của m là bao nhiêu gam? (Cho H = 1; C = 12; O = 16; Ag = 108; làm tròn đến hàng đơn vị.)",
    "answer": "57",
    "hint": "Từ số mol Ag suy ngược ra số mol hai monosaccharide, rồi số mol saccharose đã phản ứng, sau đó chia cho hiệu suất.",
    "explanation": "Bước 1: C12H22O11 + H2O → glucose + fructose; mỗi mol saccharose phản ứng cho 2 mol monosaccharide, mỗi mol monosaccharide cho 2 mol Ag nên 1 mol saccharose phản ứng cho 4 mol Ag. n(Ag) = 43,2/108 = 0,4 mol.\nBước 2: n(saccharose phản ứng) = 0,4/4 = 0,1 mol. Vì hiệu suất 60% nên n(saccharose ban đầu) = 0,1/0,6 = 1/6 mol.\nBước 3: M(saccharose) = 342 nên m = (1/6) × 342 = 57 g.\nKiểm tra: 57 g = 1/6 mol; 60% của nó là 0,1 mol, tạo 0,2 mol đường đơn, ứng với 0,4 mol Ag = 43,2 g, đúng đề.\nLỗi thường gặp: quên rằng cả glucose và fructose đều tráng bạc (chỉ tính 0,2 mol Ag), hoặc nhân với hiệu suất thay vì chia cho hiệu suất (ra khoảng 20,5 g thay vì 57 g).\nĐáp số: 57"
  },
  {
    "id": "C12X_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Saccharose hòa tan Cu(OH)2 tạo phức màu xanh lam",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Điều chế Cu(OH)2: cho 100 mL dung dịch CuSO4 0,5M tác dụng vừa đủ với dung dịch NaOH, lọc lấy toàn bộ kết tủa. Cho kết tủa vào dung dịch chứa m gam saccharose, lắc đều thì kết tủa tan hết thành dung dịch xanh lam theo phương trình 2C12H22O11 + Cu(OH)2 → (C12H21O11)2Cu + 2H2O. Giá trị nhỏ nhất của m là bao nhiêu gam? (Cho H = 1; C = 12; O = 16; Cu = 64; làm tròn đến hàng phần mười.)",
    "answer": "34,2",
    "hint": "Tính số mol Cu(OH)2 từ số mol CuSO4 (bảo toàn Cu), rồi dùng tỉ lệ 2 : 1 giữa saccharose và Cu(OH)2.",
    "explanation": "Bước 1: CuSO4 + 2NaOH → Cu(OH)2↓ + Na2SO4. n(CuSO4) = 0,1 × 0,5 = 0,05 mol nên n(Cu(OH)2) = 0,05 mol (CuSO4 phản ứng vừa đủ).\nBước 2: Theo phương trình 2C12H22O11 + Cu(OH)2 → (C12H21O11)2Cu + 2H2O, để hòa tan hết kết tủa cần tối thiểu n(saccharose) = 2 × 0,05 = 0,1 mol.\nBước 3: M(saccharose) = 12 × 12 + 22 + 11 × 16 = 342 nên m = 0,1 × 342 = 34,2 g.\nKiểm tra: 34,2 g saccharose ứng với 0,1 mol, gấp đôi số mol Cu(OH)2 (0,05 mol), đúng tỉ lệ 2 : 1; M(Cu(OH)2) = 98 nên kết tủa nặng 4,9 g.\nLỗi thường gặp: dùng tỉ lệ 1 : 1 giữa saccharose và Cu(OH)2 (ra 17,1 g), hoặc tính n(Cu(OH)2) bằng thể tích × 0,5 mà quên đổi mL sang L.\nĐáp số: 34,2"
  },
  {
    "id": "C12X_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo tinh bột và phản ứng màu với iodine",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm với hồ tinh bột: nhỏ vài giọt dung dịch iodine vào ống nghiệm chứa hồ tinh bột thì thấy xuất hiện màu xanh tím; đun nóng ống nghiệm thì màu xanh tím biến mất, để nguội thì màu xanh tím xuất hiện trở lại (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tinh bột là hỗn hợp của amylose có mạch phân nhánh và amylopectin có mạch không phân nhánh.",
      "Màu xanh tím do phân tử iodine bị hấp phụ trong cấu trúc xoắn của chuỗi amylose.",
      "Hiện tượng mất màu khi đun nóng và xuất hiện lại khi để nguội chứng tỏ liên kết giữa iodine và tinh bột là liên kết yếu, bị phá vỡ khi tăng nhiệt độ.",
      "Thủy phân hoàn toàn 16,2 g tinh bột rồi tráng bạc hoàn toàn toàn bộ glucose thu được thì được 32,4 g Ag."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Nhớ cấu trúc mạch của amylose và amylopectin; phản ứng màu với iodine là hiện tượng hấp phụ, không phải phản ứng hóa học thông thường.",
    "explanation": "Bước 1: Tinh bột (C6H10O5)n gồm amylose (mạch không phân nhánh, xoắn) và amylopectin (mạch phân nhánh). Thủy phân hoàn toàn: (C6H10O5)n + nH2O → nC6H12O6; mỗi mắt xích có khối lượng 162.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì amylose có mạch không phân nhánh còn amylopectin có mạch phân nhánh; ý nêu ngược lại.\nÝ b) ĐÚNG vì chuỗi amylose cuộn xoắn tạo các lỗ rỗng, phân tử iodine chui vào và bị hấp phụ nên tạo màu xanh tím đặc trưng.\nÝ c) ĐÚNG vì khi đun nóng, cấu trúc xoắn bị duỗi ra và iodine thoát khỏi; để nguội cấu trúc được hình thành lại nên màu trở lại, cho thấy đây là tương tác yếu chứ không phải liên kết hóa học bền.\nÝ d) SAI vì n(glucose) = 16,2/162 = 0,1 mol; n(Ag) = 2 × 0,1 = 0,2 mol; m(Ag) = 0,2 × 108 = 21,6 g (không phải 32,4 g).\nMẹo: Tinh bột không có phản ứng tráng bạc, chỉ sản phẩm thủy phân (glucose) mới tráng bạc; 1 mắt xích C6H10O5 cho 1 phân tử glucose."
  },
  {
    "id": "C12X_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sản xuất ethanol từ sắn khô qua hai giai đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Sản xuất ethanol từ sắn khô: 1 tấn sắn khô (chứa 81% tinh bột theo khối lượng) được thủy phân tinh bột thành glucose với hiệu suất 80%, sau đó lên men glucose thành ethanol với hiệu suất 75% (cho H = 1; C = 12; O = 16; ethanol nguyên chất có khối lượng riêng 0,8 g/mL). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Quy trình gồm hai giai đoạn: thủy phân tinh bột thành glucose, rồi lên men glucose thành ethanol và CO2.",
      "Khối lượng glucose thu được sau giai đoạn thủy phân là 810 kg.",
      "Khối lượng ethanol thu được cuối quy trình là 345 kg.",
      "Từ lượng ethanol thu được có thể pha được khoảng 359,4 L dung dịch ethanol 96°."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính khối lượng tinh bột, rồi lần lượt nhân hiệu suất ở từng giai đoạn; chú ý khi thủy phân có thêm nước tham gia nên khối lượng glucose khác khối lượng tinh bột.",
    "explanation": "Bước 1: m(tinh bột) = 1000 × 81% = 810 kg, ứng với 810/162 = 5 kmol mắt xích. Thủy phân (H = 80%): n(glucose) = 5 × 0,8 = 4 kmol. Lên men (H = 75%): n(glucose lên men) = 4 × 0,75 = 3 kmol, cho n(C2H5OH) = 2 × 3 = 6 kmol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ethanol được điều chế từ tinh bột theo sơ đồ (C6H10O5)n → C6H12O6 → 2C2H5OH + 2CO2.\nÝ b) SAI vì m(glucose) = 4 × 180 = 720 kg (không phải 810 kg; 810 kg là khối lượng tinh bột ban đầu, chưa tính nước tham gia thủy phân và hiệu suất).\nÝ c) SAI vì m(ethanol) = 6 × 46 = 276 kg; giá trị 345 chính là thể tích ethanol nguyên chất tính theo lít (276 kg : 0,8 kg/L).\nÝ d) ĐÚNG vì V(ethanol nguyên chất) = 276 000 g : 0,8 g/mL = 345 000 mL = 345 L; thể tích dung dịch 96° là 345/0,96 = 359,4 L.\nMẹo: Với bài nhiều giai đoạn, nhân lần lượt hiệu suất từng giai đoạn; độ ethanol (°) là số mL ethanol nguyên chất trong 100 mL dung dịch."
  },
  {
    "id": "C12X_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Lên men tinh bột và hấp thụ CO2 vào nước vôi trong",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Lên men m gam tinh bột thành ethanol qua hai giai đoạn: thủy phân tinh bột thành glucose (hiệu suất 75%) và lên men glucose thành ethanol (hiệu suất 80%). Toàn bộ CO2 sinh ra được hấp thụ hết vào dung dịch Ca(OH)2 dư, thu được 100 g kết tủa CaCO3. Giá trị của m là bao nhiêu gam? (Cho H = 1; C = 12; O = 16; Ca = 40; làm tròn đến hàng đơn vị.)",
    "answer": "135",
    "hint": "Đi ngược sơ đồ: CaCO3 → CO2 → glucose lên men → glucose tạo ra → mắt xích tinh bột, chia cho hiệu suất ở từng giai đoạn.",
    "explanation": "Bước 1: Sơ đồ (C6H10O5)n → C6H12O6 → 2CO2 → 2CaCO3. n(CaCO3) = 100/100 = 1 mol nên n(CO2) = 1 mol.\nBước 2: n(glucose đã lên men) = 1/2 = 0,5 mol. Do hiệu suất lên men 80% nên n(glucose tạo ra từ thủy phân) = 0,5/0,8 = 0,625 mol. Do hiệu suất thủy phân 75% nên n(mắt xích tinh bột) = 0,625/0,75 = 5/6 mol.\nBước 3: m(tinh bột) = (5/6) × 162 = 135 g.\nKiểm tra: 135 g tinh bột là 5/6 mol; × 75% × 80% = 0,5 mol glucose, cho 1 mol CO2 và 100 g CaCO3, đúng đề.\nLỗi thường gặp: nhân với hiệu suất thay vì chia khi đi ngược, hoặc quên hệ số 2 giữa glucose và CO2 (ra 270 g), hoặc dùng M = 180 thay vì 162 cho mắt xích tinh bột.\nĐáp số: 135"
  },
  {
    "id": "C12X_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Quang hợp tạo tinh bột từ CO2 trong không khí",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Quang hợp tạo tinh bột theo phương trình 6nCO2 + 5nH2O → (C6H10O5)n + 6nO2. Để cây xanh tổng hợp được 1,62 kg tinh bột, với hiệu suất quá trình hấp thụ CO2 là 80% (tính theo CO2), cần lấy bao nhiêu m³ không khí (đktc) chứa 0,04% CO2 theo thể tích? (Cho H = 1; C = 12; O = 16; làm tròn đến hàng đơn vị.)",
    "answer": "4200",
    "hint": "Tính số mol mắt xích C6H10O5, suy ra số mol CO2 lí thuyết rồi chia cho hiệu suất; đổi sang thể tích CO2 (m³) rồi chia cho 0,04%.",
    "explanation": "Bước 1: n(mắt xích) = 1620/162 = 10 mol; theo phương trình, mỗi mắt xích cần 6 phân tử CO2 nên n(CO2) lí thuyết = 6 × 10 = 60 mol.\nBước 2: Hiệu suất 80% nên n(CO2) thực tế cần = 60/0,8 = 75 mol; V(CO2) = 75 × 22,4 = 1680 L = 1,68 m³.\nBước 3: CO2 chiếm 0,04% thể tích không khí nên V(không khí) = 1,68/0,0004 = 4200 m³.\nKiểm tra: 4200 m³ × 0,04% = 1,68 m³ CO2, ứng với 75 mol, × 80% = 60 mol = 6 × 10 mol, đúng.\nLỗi thường gặp: nhân với hiệu suất thay vì chia, quên hệ số 6 của CO2, hoặc nhầm đơn vị L và m³ (1 m³ = 1000 L).\nĐáp số: 4200"
  },
  {
    "id": "C12X_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất và cấu tạo của cellulose",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm: nhúng một ít bông (cellulose gần như nguyên chất) vào dung dịch [Cu(NH3)4](OH)2 (thuốc thử Schweizer) thì bông tan, tạo dung dịch xanh thẫm, nhớt; nhỏ H2SO4 loãng vào dung dịch này thì cellulose kết tủa lại. Mặt khác, đun nóng bông với dung dịch H2SO4 70%, trung hòa acid rồi cho tác dụng với dung dịch AgNO3 trong NH3 thì thấy có bạc xuất hiện (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cellulose không tan trong nước và các dung môi hữu cơ thông thường nhưng tan được trong thuốc thử Schweizer.",
      "Cellulose được cấu tạo từ các gốc α-glucose nối với nhau bằng liên kết α-1,4-glycoside.",
      "Cellulose có tính khử vì sau khi đun với acid thử với AgNO3/NH3 thấy có bạc.",
      "Thủy phân hoàn toàn 16,2 g cellulose rồi tráng bạc hoàn toàn toàn bộ glucose thu được thì được 21,6 g Ag."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ loại gốc glucose và kiểu liên kết trong cellulose; phân biệt tính chất của cellulose với tính chất của sản phẩm thủy phân.",
    "explanation": "Bước 1: Cellulose (C6H10O5)n gồm các gốc β-glucose nối với nhau bằng liên kết β-1,4-glycoside tạo mạch thẳng; mỗi mắt xích có khối lượng 162. Thủy phân hoàn toàn trong acid cho glucose.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cellulose không tan trong nước lạnh, nước nóng và các dung môi hữu cơ thông thường, chỉ tan trong thuốc thử Schweizer.\nÝ b) SAI vì cellulose gồm các gốc β-glucose nối bằng liên kết β-1,4-glycoside; liên kết α-1,4 là của amylose trong tinh bột.\nÝ c) SAI vì bạc xuất hiện là do glucose sinh ra sau thủy phân; bản thân cellulose không có nhóm –CHO tự do nên không tráng bạc và không có tính khử.\nÝ d) ĐÚNG vì n(glucose) = 16,2/162 = 0,1 mol; n(Ag) = 0,2 mol; m(Ag) = 0,2 × 108 = 21,6 g.\nMẹo: Khi thấy có phản ứng tráng bạc sau thủy phân, hãy xác định tác nhân tráng bạc là sản phẩm thủy phân chứ không phải polysaccharide ban đầu."
  },
  {
    "id": "C12X_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nitro hóa cellulose điều chế thuốc súng không khói",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cellulose trinitrate (thuốc súng không khói) được điều chế từ cellulose và HNO3 đặc có xúc tác H2SO4 đặc theo phương trình [C6H7O2(OH)3]n + 3nHNO3 → [C6H7O2(ONO2)3]n + 3nH2O. Một nhà máy dùng 324 kg cellulose để sản xuất cellulose trinitrate với hiệu suất 90% (cho H = 1; C = 12; N = 14; O = 16; mỗi mắt xích cellulose có khối lượng 162, mỗi mắt xích cellulose trinitrate có khối lượng 297). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng nitro hóa cellulose được thực hiện bằng dung dịch HNO3 loãng, đun nóng.",
      "Mỗi mắt xích glucose trong cellulose có 3 nhóm –OH tự do nên có thể tạo tối đa 3 nhóm –ONO2.",
      "Khối lượng cellulose trinitrate nhà máy thu được là 594 kg.",
      "Để điều chế 297 kg cellulose trinitrate với hiệu suất 90% cần dùng 210 kg HNO3."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính số mol mắt xích cellulose, nhân hiệu suất để có khối lượng sản phẩm thực tế; với lượng HNO3 thì chia cho hiệu suất.",
    "explanation": "Bước 1: n(mắt xích cellulose) = 324/162 = 2 kmol. Mỗi mắt xích cho tối đa 1 mắt xích trinitrate (M = 297) và cần 3 phân tử HNO3.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì nitro hóa cần HNO3 đặc và H2SO4 đặc làm xúc tác, đồng thời hút nước; HNO3 loãng không tạo được cellulose trinitrate.\nÝ b) ĐÚNG vì mỗi mắt xích glucose của cellulose [C6H7O2(OH)3] có 3 nhóm –OH tự do nên tối đa thay được 3 nhóm –ONO2.\nÝ c) SAI vì m(trinitrate) = 2 × 297 × 90% = 534,6 kg; giá trị 594 kg ứng với hiệu suất 100%.\nÝ d) ĐÚNG vì 297 kg trinitrate là 1 kmol; n(HNO3) lí thuyết = 3 kmol; với H = 90% thì n(HNO3) cần = 3/0,9 = 10/3 kmol, m = (10/3) × 63 = 210 kg.\nMẹo: Khối lượng sản phẩm thực tế thì nhân hiệu suất, còn khối lượng chất phản ứng cần dùng thì chia cho hiệu suất."
  },
  {
    "id": "C12X_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Điều chế tơ acetate từ cellulose",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tơ acetate được sản xuất từ cellulose triacetate [C6H7O2(OCOCH3)3]n (mỗi mắt xích có khối lượng 288) bằng cách cho cellulose tác dụng với acetic anhydride dư có H2SO4 đặc xúc tác. Từ 324 kg gỗ chứa 50% cellulose theo khối lượng (phần còn lại không phản ứng), với hiệu suất phản ứng acetyl hóa là 80%, thu được bao nhiêu kg cellulose triacetate? (Mỗi mắt xích cellulose C6H10O5 có khối lượng 162; làm tròn đến hàng phần mười.)",
    "answer": "230,4",
    "hint": "Chỉ cellulose (50% khối lượng gỗ) phản ứng; mỗi mắt xích cellulose cho một mắt xích triacetate, rồi nhân với hiệu suất.",
    "explanation": "Bước 1: m(cellulose) = 324 × 50% = 162 kg, ứng với n(mắt xích) = 162/162 = 1 kmol.\nBước 2: Mỗi mắt xích C6H7O2(OH)3 chuyển thành 1 mắt xích C6H7O2(OCOCH3)3 nên theo lí thuyết thu được 1 kmol × 288 = 288 kg cellulose triacetate.\nBước 3: Với hiệu suất 80%: m = 288 × 0,8 = 230,4 kg.\nKiểm tra: tỉ lệ khối lượng mắt xích 288/162 = 1,778, nên 162 kg cellulose cho 288 kg triacetate ở hiệu suất 100%, và 230,4 kg ở hiệu suất 80%.\nLỗi thường gặp: dùng cả 324 kg gỗ làm khối lượng cellulose (ra 460,8 kg), hoặc dùng M(mắt xích triacetate) sai do quên các nhóm acetyl.\nĐáp số: 230,4"
  },
  {
    "id": "C12X_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính thể tích dung dịch HNO3 để điều chế cellulose trinitrate",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Cellulose trinitrate được điều chế từ cellulose và dung dịch HNO3 63% (khối lượng riêng 1,4 g/mL) theo phương trình [C6H7O2(OH)3]n + 3nHNO3 → [C6H7O2(ONO2)3]n + 3nH2O. Để điều chế 29,7 kg cellulose trinitrate (mỗi mắt xích có khối lượng 297) với hiệu suất 90%, cần dùng ít nhất bao nhiêu lít dung dịch HNO3 63%? (Cho H = 1; N = 14; O = 16; làm tròn đến hàng phần mười.)",
    "answer": "23,8",
    "hint": "Tính số mol HNO3 lí thuyết từ số mol mắt xích sản phẩm, chia cho hiệu suất, đổi sang khối lượng dung dịch rồi sang thể tích bằng khối lượng riêng.",
    "explanation": "Bước 1: n(mắt xích trinitrate) = 29,7/297 = 0,1 kmol = 100 mol. Theo phương trình, n(HNO3) lí thuyết = 3 × 100 = 300 mol.\nBước 2: Hiệu suất 90% nên n(HNO3) thực tế cần = 300/0,9 = 333,33 mol; m(HNO3) = 333,33 × 63 = 21 000 g = 21 kg.\nBước 3: m(dung dịch 63%) = 21/0,63 = 33,33 kg = 33 333 g; V = 33 333/1,4 = 23 810 mL ≈ 23,8 L.\nKiểm tra: 23,8 L × 1,4 kg/L × 63% = 21 kg HNO3, ứng với 333 mol, nhân hiệu suất 90% được 300 mol = 3 × 100 mol, đúng.\nLỗi thường gặp: quên chia cho hiệu suất (ra 21,4 L), quên chia cho nồng độ 63% hoặc nhầm đơn vị mL với L khi chia cho khối lượng riêng.\nĐáp số: 23,8"
  },
  {
    "id": "C12X_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tính lưỡng tính và ảnh hưởng lên quỳ tím của amino acid",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho ba amino acid: glycine H2N–CH2–COOH, lysine H2N–[CH2]4–CH(NH2)–COOH và glutamic acid HOOC–[CH2]2–CH(NH2)–COOH. Hòa tan riêng từng chất vào nước tạo dung dịch 0,1M rồi nhúng giấy quỳ tím vào từng dung dịch (cho H = 1; C = 12; N = 14; O = 16; Na = 23). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Dung dịch glycine không làm đổi màu quỳ tím vì phân tử có số nhóm –NH2 bằng số nhóm –COOH.",
      "Dung dịch lysine làm quỳ tím chuyển sang màu đỏ.",
      "Dung dịch glutamic acid làm quỳ tím chuyển sang màu đỏ.",
      "Cho 14,7 g glutamic acid tác dụng vừa đủ với dung dịch NaOH thì thu được 16,9 g muối."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "So sánh số nhóm –NH2 và số nhóm –COOH trong mỗi phân tử; với ý tính toán, chú ý số nhóm –COOH quyết định số mol NaOH phản ứng.",
    "explanation": "Bước 1: Môi trường của dung dịch amino acid phụ thuộc số nhóm –NH2 (tính base) và –COOH (tính acid): bằng nhau thì trung tính, nhiều –NH2 thì base, nhiều –COOH thì acid.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì glycine có 1 nhóm –NH2 và 1 nhóm –COOH nên dung dịch gần trung tính, quỳ tím không đổi màu.\nÝ b) SAI vì lysine có 2 nhóm –NH2 và 1 nhóm –COOH nên dung dịch có tính base, làm quỳ tím chuyển sang màu xanh.\nÝ c) ĐÚNG vì glutamic acid có 1 nhóm –NH2 và 2 nhóm –COOH nên dung dịch có tính acid, làm quỳ tím chuyển sang màu đỏ.\nÝ d) SAI vì M(glutamic acid) = 147 nên n = 14,7/147 = 0,1 mol; phản ứng với 2 mol NaOH trên mỗi mol (2 nhóm –COOH): muối C5H7NO4Na2 (M = 191) có khối lượng 0,1 × 191 = 19,1 g (kiểm tra: 14,7 + 0,2 × 40 − 0,2 × 18 = 19,1 g); giá trị 16,9 g chỉ đúng khi mới có 1 nhóm –COOH phản ứng.\nMẹo: Số mol NaOH phản ứng bằng số nhóm –COOH, số mol HCl phản ứng bằng số nhóm –NH2 của amino acid."
  },
  {
    "id": "C12X_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định amino acid từ khối lượng muối với HCl",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho 0,1 mol amino acid A (mạch hở, chứa 1 nhóm –NH2 và 1 nhóm –COOH) tác dụng vừa đủ với dung dịch HCl, cô cạn dung dịch thu được 11,15 g muối (cho H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "A là glycine.",
      "Trong dung dịch nước, A tồn tại chủ yếu ở dạng phân tử H2N–CH2–COOH, không phải dạng ion lưỡng cực.",
      "Cho 0,1 mol A tác dụng vừa đủ với dung dịch NaOH, cô cạn thu được 9,7 g muối.",
      "Hỗn hợp gồm 0,1 mol A và 0,1 mol alanine tác dụng vừa đủ với dung dịch NaOH thì thu được 20,8 g muối."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính phân tử khối của muối rồi trừ khối lượng HCl để suy ra phân tử khối của A; nhớ dạng tồn tại của amino acid trong nước.",
    "explanation": "Bước 1: A + HCl → ClH3N–R–COOH (tỉ lệ 1 : 1). M(muối) = 11,15/0,1 = 111,5 nên M(A) = 111,5 − 36,5 = 75, ứng với H2N–CH2–COOH (R = CH2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì M(A) = 75 và A có 1 nhóm –NH2, 1 nhóm –COOH nên A là glycine.\nÝ b) SAI vì trong dung dịch nước và ở trạng thái tinh thể, amino acid tồn tại chủ yếu ở dạng ion lưỡng cực H3N+–CH2–COO−.\nÝ c) ĐÚNG vì H2N–CH2–COOH + NaOH → H2N–CH2–COONa + H2O; M(muối) = 97 nên m = 0,1 × 97 = 9,7 g.\nÝ d) ĐÚNG vì alanine cho muối H2N–CH(CH3)–COONa (M = 111): m = 0,1 × 97 + 0,1 × 111 = 9,7 + 11,1 = 20,8 g.\nMẹo: Với amino acid chứa 1 nhóm –NH2, 1 nhóm –COOH: khối lượng muối với HCl tăng 36,5 g/mol, với NaOH tăng 22 g/mol so với amino acid."
  },
  {
    "id": "C12X_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Amino acid có nhiều nhóm chức tác dụng với NaOH rồi với HCl",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Hỗn hợp X gồm 0,1 mol lysine [H2N(CH2)4CH(NH2)COOH] và 0,2 mol glutamic acid [HOOC(CH2)2CH(NH2)COOH]. Cho X tác dụng vừa đủ với dung dịch NaOH thu được dung dịch Y. Cho toàn bộ Y tác dụng vừa đủ với V lít dung dịch HCl 1M. Giá trị của V là bao nhiêu? (Làm tròn đến hàng phần mười nếu cần.)",
    "answer": "0,9",
    "hint": "Đếm tổng số nhóm –COOH để suy ra số mol NaOH; HCl sẽ phản ứng với cả nhóm –NH2 và nhóm –COONa trong Y.",
    "explanation": "Bước 1: Đếm nhóm chức: lysine có 1 nhóm –COOH và 2 nhóm –NH2; glutamic acid có 2 nhóm –COOH và 1 nhóm –NH2. n(–COOH) = 0,1 × 1 + 0,2 × 2 = 0,5 mol; n(–NH2) = 0,1 × 2 + 0,2 × 1 = 0,4 mol.\nBước 2: X tác dụng vừa đủ với NaOH: n(NaOH) = n(–COOH) = 0,5 mol, Y chứa 0,5 mol nhóm –COONa và 0,4 mol nhóm –NH2.\nBước 3: HCl phản ứng với –COONa (tạo –COOH và NaCl) và với –NH2 (tạo –NH3Cl): n(HCl) = 0,5 + 0,4 = 0,9 mol nên V = 0,9/1 = 0,9 lít.\nKiểm tra: có thể coi cả quá trình như HCl trung hòa trực tiếp NaOH (0,5 mol) và các nhóm –NH2 (0,4 mol), tổng 0,9 mol.\nLỗi thường gặp: chỉ tính HCl cho nhóm –NH2 (0,4 lít) hoặc nhầm số nhóm –COOH của glutamic acid là 1.\nĐáp số: 0,9"
  },
  {
    "id": "C12X_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt cháy amino acid no, chứa một nhóm –NH2 và một nhóm –COOH",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 17,8 g amino acid X (no, mạch hở, chứa 1 nhóm –NH2 và 1 nhóm –COOH) cần dùng V lít khí O2 (đktc), thu được 13,44 L khí CO2 (đktc), hơi nước và khí N2. Giá trị của V là bao nhiêu? (Làm tròn kết quả đến hàng phần mười.)",
    "answer": "16,8",
    "hint": "X có công thức CnH2n+1NO2; từ khối lượng X và số mol CO2 tìm số mol X và n, rồi dùng bảo toàn nguyên tố oxygen.",
    "explanation": "Bước 1: Công thức X là CnH2n+1NO2 (M = 14n + 47). n(CO2) = 13,44/22,4 = 0,6 mol = n.x. Khối lượng: (14n + 47).x = 17,8 nên 14 × 0,6 + 47x = 17,8 → x = 0,2 mol và n = 3 (X là alanine C3H7NO2).\nBước 2: Sản phẩm cháy: n(H2O) = (2n + 1)/2 × x = 3,5 × 0,2 = 0,7 mol. Bảo toàn nguyên tố O: 2.n(X) + 2.n(O2) = 2.n(CO2) + n(H2O) → 0,4 + 2.n(O2) = 1,2 + 0,7 → n(O2) = 0,75 mol.\nBước 3: V(O2) = 0,75 × 22,4 = 16,8 lít.\nKiểm tra: bảo toàn khối lượng: m(O2) = 0,6 × 44 + 0,7 × 18 + 0,1 × 28 − 17,8 = 26,4 + 12,6 + 2,8 − 17,8 = 24 g = 0,75 mol O2, trùng khớp.\nLỗi thường gặp: quên N2 khi bảo toàn khối lượng hoặc quên mỗi phân tử X có 2 nguyên tử oxygen.\nĐáp số: 16,8"
  },
  {
    "id": "C12X_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng màu biuret và thủy phân peptide",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm phản ứng màu biuret: lấy 3 ống nghiệm, lần lượt cho vào 2 mL dung dịch glycine (ống 1), 2 mL dung dịch Gly-Ala (ống 2) và 2 mL dung dịch lòng trắng trứng (ống 3); thêm vào mỗi ống 1 mL dung dịch NaOH 30% và vài giọt dung dịch CuSO4 2%, lắc nhẹ. Chỉ có ống 3 xuất hiện màu tím đặc trưng (cho H = 1; C = 12; N = 14; O = 16; Na = 23). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng màu biuret xảy ra với các peptide có từ hai liên kết peptide trở lên và với protein.",
      "Màu tím ở ống 3 xuất hiện do protein khử Cu2+ thành Cu+.",
      "Lòng trắng trứng đông tụ khi đun nóng là do protein bị thủy phân thành các α-amino acid.",
      "Thủy phân hoàn toàn 20,3 g tripeptide Gly-Ala-Gly bằng dung dịch NaOH dư thu được 30,5 g muối."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Màu biuret là phản ứng tạo phức của Cu2+ với liên kết peptide; sự đông tụ khi đun nóng khác với sự thủy phân; với ý tính toán hãy dùng bảo toàn khối lượng.",
    "explanation": "Bước 1: Peptide có từ 2 liên kết peptide trở lên và protein hòa tan Cu(OH)2 trong môi trường kiềm tạo phức màu tím; glycine và dipeptide (chỉ 1 liên kết peptide) không cho phản ứng này.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì điều kiện của phản ứng biuret là có tối thiểu hai liên kết peptide (tripeptide trở lên) hoặc protein.\nÝ b) SAI vì màu tím là của phức giữa ion Cu2+ với các nhóm –CO–NH– của peptide; Cu2+ không bị khử thành Cu+.\nÝ c) SAI vì khi đun nóng, protein bị đông tụ (biến tính) do thay đổi cấu trúc không gian, không bị thủy phân thành α-amino acid; thủy phân cần acid, base hoặc enzyme.\nÝ d) ĐÚNG vì M(Gly-Ala-Gly) = 75 × 2 + 89 − 2 × 18 = 203 nên n = 0,1 mol; Gly-Ala-Gly + 3NaOH → 2GlyNa + AlaNa + H2O; m(muối) = 0,2 × 97 + 0,1 × 111 = 30,5 g (kiểm tra: 20,3 + 0,3 × 40 − 0,1 × 18 = 30,5 g).\nMẹo: Peptide n gốc amino acid phản ứng với n mol NaOH và tạo ra 1 mol H2O trong phản ứng thủy phân kiềm."
  },
  {
    "id": "C12X_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định trình tự tetrapeptide từ sản phẩm thủy phân không hoàn toàn",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Thủy phân không hoàn toàn tetrapeptide X (mạch hở) chỉ thu được các peptide sau: Gly-Ala, Ala-Val, Val-Gly và Ala-Val-Gly (cùng các amino acid tự do). Cho H = 1; C = 12; N = 14; O = 16; Cl = 35,5; phân tử khối Gly = 75, Ala = 89, Val = 117. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phân tử X có 4 liên kết peptide.",
      "Trình tự các amino acid trong X là Gly-Ala-Val-Gly.",
      "Phân tử khối của X bằng 338.",
      "Thủy phân hoàn toàn 30,2 g X bằng dung dịch HCl dư thu được 50,2 g muối."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Ghép các mảnh dipeptide theo thứ tự chồng nối nhau; phân tử khối peptide bằng tổng phân tử khối amino acid trừ 18 cho mỗi liên kết peptide.",
    "explanation": "Bước 1: Ghép mảnh: Gly-Ala, Ala-Val, Val-Gly nối chồng cho trình tự Gly-Ala-Val-Gly; mảnh Ala-Val-Gly phù hợp với trình tự này. Tetrapeptide chứa 4 gốc amino acid và 3 liên kết peptide.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì tetrapeptide có 4 gốc amino acid nên chỉ có 4 − 1 = 3 liên kết peptide.\nÝ b) ĐÚNG vì các dipeptide Gly-Ala, Ala-Val, Val-Gly nối tiếp tạo thành Gly-Ala-Val-Gly, tripeptide Ala-Val-Gly cũng nằm trong chuỗi này.\nÝ c) SAI vì M(X) = 75 × 2 + 89 + 117 − 3 × 18 = 356 − 54 = 302 (338 là giá trị nếu chỉ trừ 1 phân tử nước).\nÝ d) ĐÚNG vì n(X) = 30,2/302 = 0,1 mol; X + 3H2O + 4HCl → muối; m(muối) = 30,2 + 0,3 × 18 + 0,4 × 36,5 = 30,2 + 5,4 + 14,6 = 50,2 g.\nMẹo: Khi thủy phân hoàn toàn peptide n gốc trong HCl dư: n(H2O) = n − 1 và n(HCl) = n (mỗi gốc amino acid có 1 nhóm –NH2), cộng khối lượng chúng vào khối lượng peptide."
  },
  {
    "id": "C12X_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thủy phân hỗn hợp peptide trong dung dịch NaOH",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Hỗn hợp E gồm 0,1 mol Gly-Ala và 0,1 mol Ala-Ala-Gly (mạch hở, đều được tạo từ các α-amino acid no có 1 nhóm –NH2 và 1 nhóm –COOH). Thủy phân hoàn toàn E bằng dung dịch NaOH vừa đủ, thu được m gam muối. Giá trị của m là bao nhiêu? (Cho H = 1; C = 12; N = 14; O = 16; Na = 23; làm tròn đến hàng phần mười.)",
    "answer": "52,7",
    "hint": "Tính phân tử khối từng peptide, số mol NaOH (bằng tổng số gốc amino acid), số mol H2O sinh ra (bằng số mol peptide) rồi bảo toàn khối lượng.",
    "explanation": "Bước 1: M(Gly-Ala) = 75 + 89 − 18 = 146; M(Ala-Ala-Gly) = 2 × 89 + 75 − 2 × 18 = 217. m(E) = 0,1 × 146 + 0,1 × 217 = 36,3 g.\nBước 2: Peptide n gốc phản ứng với n mol NaOH và tạo 1 mol H2O: n(NaOH) = 0,1 × 2 + 0,1 × 3 = 0,5 mol (20 g); n(H2O) = 0,1 + 0,1 = 0,2 mol (3,6 g).\nBước 3: Bảo toàn khối lượng: m = 36,3 + 20 − 3,6 = 52,7 g.\nKiểm tra theo muối: Gly-Ala cho 0,1 × (97 + 111) = 20,8 g; Ala-Ala-Gly cho 0,1 × (2 × 111 + 97) = 31,9 g; tổng 52,7 g.\nLỗi thường gặp: tính n(NaOH) bằng n(peptide) thay vì số gốc amino acid, hoặc trừ nhầm lượng nước (trừ 0,5 mol H2O thay vì 0,2 mol).\nĐáp số: 52,7"
  },
  {
    "id": "C12X_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định hàm lượng protein bằng phương pháp Kjeldahl",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Xác định hàm lượng protein trong sữa bột bằng phương pháp Kjeldahl: lấy 5 g mẫu, phân hủy hoàn toàn để chuyển toàn bộ nitrogen thành NH3, hấp thụ hết NH3 vào 50 mL dung dịch H2SO4 0,2M. Lượng H2SO4 dư được chuẩn độ vừa hết 20 mL dung dịch NaOH 0,2M. Coi protein chứa trung bình 16% nitrogen theo khối lượng và toàn bộ nitrogen trong mẫu đều đến từ protein. Phần trăm khối lượng protein trong mẫu sữa là bao nhiêu? (Cho N = 14; làm tròn đến hàng đơn vị.)",
    "answer": "28",
    "hint": "Tính số mol H+ ban đầu và số mol H+ dư (bằng số mol NaOH), hiệu số là số mol NH3 hay số mol nitrogen; từ đó suy ra khối lượng protein.",
    "explanation": "Bước 1: n(H+ ban đầu) = 2 × 0,05 × 0,2 = 0,02 mol. n(H+ dư) = n(NaOH) = 0,02 × 0,2 = 0,004 mol.\nBước 2: n(H+ phản ứng với NH3) = 0,02 − 0,004 = 0,016 mol nên n(NH3) = n(N) = 0,016 mol; m(N) = 0,016 × 14 = 0,224 g.\nBước 3: m(protein) = 0,224/0,16 = 1,4 g; %m(protein) = 1,4/5 × 100% = 28%.\nKiểm tra: 1,4 g protein chứa 16% N = 0,224 g, ứng với 0,016 mol N, đúng.\nLỗi thường gặp: coi H2SO4 là acid một nấc (tính 0,01 mol H+ thay vì 0,02 mol), hoặc quên chia cho 16% để đổi từ khối lượng nitrogen sang khối lượng protein.\nĐáp số: 28"
  },
  {
    "id": "C12X_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết glucose, saccharose, tinh bột và protein bằng thuốc thử",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Có bốn dung dịch X, Y, Z, T chứa riêng biệt các chất: glucose, saccharose, hồ tinh bột, lòng trắng trứng (không theo thứ tự). Kết quả thí nghiệm: với Cu(OH)2 ở nhiệt độ thường thì X và Y hòa tan Cu(OH)2 tạo dung dịch xanh lam, Z không có hiện tượng, T cho màu tím; với dung dịch AgNO3/NH3 đun nóng thì chỉ X có bạc xuất hiện; với dung dịch iodine thì chỉ Z cho màu xanh tím; với nước bromine thì chỉ X làm mất màu (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Chất Z là hồ tinh bột.",
      "Chất Y là fructose vì hòa tan được Cu(OH)2 nhưng không có phản ứng tráng bạc.",
      "Chất T là dipeptide Gly-Ala vì có phản ứng màu với Cu(OH)2 cho màu tím.",
      "Đun nóng 17,1 g chất Y với dung dịch H2SO4 loãng, hiệu suất 80%, trung hòa rồi cho toàn bộ sản phẩm tráng bạc hoàn toàn thì thu được 17,28 g Ag."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Lần lượt gắn kết quả từng thuốc thử với nhóm chức hoặc cấu trúc đặc trưng; nhớ fructose vẫn tráng bạc trong môi trường base.",
    "explanation": "Bước 1: Suy luận: T cho màu tím với Cu(OH)2 là lòng trắng trứng (protein); Z cho màu xanh tím với iodine là hồ tinh bột; X vừa hòa tan Cu(OH)2, vừa tráng bạc, vừa làm mất màu nước bromine là glucose; Y chỉ hòa tan Cu(OH)2 (nhiều nhóm –OH kề nhau) và không có nhóm –CHO là saccharose.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì chỉ tinh bột cho màu xanh tím với iodine và không hòa tan Cu(OH)2.\nÝ b) SAI vì fructose vẫn có phản ứng tráng bạc (do chuyển hóa thành glucose trong môi trường base); Y không tráng bạc nên là saccharose.\nÝ c) SAI vì dipeptide chỉ có 1 liên kết peptide nên không cho phản ứng màu biuret; chất T cho màu tím phải là protein (lòng trắng trứng).\nÝ d) ĐÚNG vì n(saccharose) = 17,1/342 = 0,05 mol; thủy phân 80% được 0,04 mol, cho 0,04 mol glucose và 0,04 mol fructose; n(Ag) = 2 × 0,08 = 0,16 mol, m = 0,16 × 108 = 17,28 g (saccharose dư không tráng bạc).\nMẹo: Lập bảng: –CHO (tráng bạc, mất màu bromine), nhiều –OH kề nhau (hòa tan Cu(OH)2), liên kết peptide (màu tím), cấu trúc xoắn (màu xanh tím với iodine)."
  },
  {
    "id": "C12X_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Đồng phân C3H7O2N: ester của amino acid và amino acid",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Hai hợp chất hữu cơ mạch hở X, Y có cùng công thức phân tử C3H7O2N. X tác dụng với dung dịch NaOH đun nóng tạo muối của glycine và một ancol đơn chức; Y là α-amino acid (cho H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "X có công thức cấu tạo H2N–CH2–COOC2H5.",
      "Y là alanine, có công thức cấu tạo CH3–CH(NH2)–COOH.",
      "Cho 8,9 g X tác dụng vừa đủ với dung dịch NaOH, thu được 9,7 g muối và 4,6 g ancol.",
      "Cho 8,9 g Y tác dụng với dung dịch HCl dư thì thu được 12,55 g muối."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Dựa vào công thức phân tử C3H7O2N và dữ kiện muối của glycine để xác định ancol; tính số mol từ M = 89.",
    "explanation": "Bước 1: M(C3H7O2N) = 89 nên n(X) = n(Y) = 8,9/89 = 0,1 mol. X tạo muối H2N–CH2–COONa nên X là ester của glycine; số carbon còn lại là 1 nên ancol là CH3OH, X là H2N–CH2–COOCH3. Y là α-amino acid C3H7O2N nên là alanine.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì H2N–CH2–COOC2H5 có công thức C4H9NO2; theo đề X là H2N–CH2–COOCH3 (methyl glycinate).\nÝ b) ĐÚNG vì α-amino acid duy nhất có công thức C3H7O2N là alanine CH3–CH(NH2)–COOH.\nÝ c) SAI vì H2N–CH2–COOCH3 + NaOH → H2N–CH2–COONa + CH3OH; m(muối) = 0,1 × 97 = 9,7 g nhưng m(CH3OH) = 0,1 × 32 = 3,2 g (không phải 4,6 g, là khối lượng 0,1 mol C2H5OH).\nÝ d) ĐÚNG vì alanine + HCl → ClH3N–CH(CH3)–COOH (M = 125,5); m = 0,1 × 125,5 = 12,55 g (kiểm tra: 8,9 + 0,1 × 36,5 = 12,55 g).\nMẹo: Với công thức C3H7O2N, nhớ hai đồng phân thường gặp là alanine (acid) và methyl glycinate (ester); đọc kĩ sản phẩm để xác định ancol."
  },
  {
    "id": "C12X_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Hỗn hợp ester và amino acid tác dụng với NaOH",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hỗn hợp X gồm ethyl acetate (CH3COOC2H5) và glycine (H2N–CH2–COOH) có tổng khối lượng 16,3 g. Cho X tác dụng vừa đủ với 0,2 mol NaOH (đun nóng). Phần trăm khối lượng ethyl acetate trong X là bao nhiêu? (Cho H = 1; C = 12; N = 14; O = 16; làm tròn đến hàng đơn vị.)",
    "answer": "54",
    "hint": "Cả hai chất đều phản ứng với NaOH theo tỉ lệ mol 1 : 1; đặt ẩn số mol mỗi chất và lập hệ phương trình theo khối lượng và số mol NaOH.",
    "explanation": "Bước 1: CH3COOC2H5 + NaOH → CH3COONa + C2H5OH và H2N–CH2–COOH + NaOH → H2N–CH2–COONa + H2O (đều tỉ lệ 1 : 1). Đặt n(ethyl acetate) = a, n(glycine) = b; M lần lượt là 88 và 75.\nBước 2: Hệ phương trình: a + b = 0,2 (theo số mol NaOH) và 88a + 75b = 16,3 (theo khối lượng). Thế b = 0,2 − a: 88a + 15 − 75a = 16,3 nên 13a = 1,3, a = 0,1 mol, b = 0,1 mol.\nBước 3: m(ethyl acetate) = 0,1 × 88 = 8,8 g; %m = 8,8/16,3 × 100% = 54%.\nKiểm tra: 8,8 + 7,5 = 16,3 g và 0,1 + 0,1 = 0,2 mol NaOH, đúng đề bài.\nLỗi thường gặp: dùng phân tử khối sai (ethyl acetate là 88, không phải 74), hoặc tính phần trăm theo số mol thay vì theo khối lượng (ra 50%).\nĐáp số: 54"
  },
  {
    "id": "C12X_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tráng bạc hỗn hợp glucose và saccharose trước và sau thủy phân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hỗn hợp X gồm glucose và saccharose có số mol bằng nhau, tổng khối lượng 52,2 g. Cho X tác dụng với lượng dư dung dịch AgNO3 trong NH3, đun nóng, thu được m1 gam Ag. Mặt khác, thủy phân hoàn toàn X trong môi trường acid, trung hòa acid rồi cho toàn bộ sản phẩm tác dụng với lượng dư dung dịch AgNO3 trong NH3, đun nóng, thu được m2 gam Ag. Giá trị của m2 − m1 là bao nhiêu? (Cho H = 1; C = 12; O = 16; Ag = 108; làm tròn đến hàng phần mười.)",
    "answer": "43,2",
    "hint": "Tìm số mol mỗi chất từ khối lượng hỗn hợp; chỉ glucose tráng bạc trước khi thủy phân, còn sau khi thủy phân thì saccharose cũng góp phần tạo bạc.",
    "explanation": "Bước 1: Đặt n(glucose) = n(saccharose) = x mol; M lần lượt là 180 và 342: 180x + 342x = 52,2 nên 522x = 52,2 và x = 0,1 mol.\nBước 2: Trước khi thủy phân: chỉ glucose tráng bạc, n(Ag) = 2 × 0,1 = 0,2 mol, m1 = 0,2 × 108 = 21,6 g. Sau khi thủy phân: saccharose cho 0,1 mol glucose và 0,1 mol fructose; tổng monosaccharide = 0,1 + 0,1 + 0,1 = 0,3 mol, n(Ag) = 0,6 mol, m2 = 0,6 × 108 = 64,8 g.\nBước 3: m2 − m1 = 64,8 − 21,6 = 43,2 g (chính là lượng bạc do 0,1 mol saccharose sau thủy phân tạo ra: 0,1 × 4 × 108).\nKiểm tra: 1 mol saccharose thủy phân cho 4 mol Ag nên 0,1 mol cho 0,4 mol Ag = 43,2 g.\nLỗi thường gặp: cho rằng saccharose tráng bạc trực tiếp, hoặc quên fructose cũng tạo 2 mol Ag.\nĐáp số: 43,2"
  },
  {
    "id": "C12X_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tính base của methylamine và phản ứng với HCl",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm với methylamine: (1) nhúng giấy quỳ tím ẩm vào dung dịch methylamine 0,1M; (2) đưa đũa thủy tinh nhúng dung dịch HCl đặc lại gần miệng lọ đựng dung dịch methylamine đặc thì thấy xuất hiện khói trắng (cho H = 1; C = 12; N = 14; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở thí nghiệm (1), giấy quỳ tím ẩm chuyển sang màu xanh vì methylamine nhận proton của nước tạo CH3NH3+ và OH−.",
      "Khói trắng ở thí nghiệm (2) là các hạt tinh thể nhỏ của muối CH3NH3Cl.",
      "Tính base của methylamine yếu hơn ammonia vì nhóm –CH3 hút electron làm giảm mật độ electron trên nguyên tử N.",
      "Cho 6,2 g methylamine tác dụng hết với dung dịch HCl dư, cô cạn thu được 16,2 g muối."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Nhóm alkyl có hiệu ứng đẩy hay hút electron? Từ đó so sánh với ammonia; với ý tính toán, tính số mol methylamine rồi nhân với phân tử khối muối.",
    "explanation": "Bước 1: Amine có tính base do nguyên tử N còn cặp electron tự do nhận proton: CH3NH2 + H2O ⇌ CH3NH3+ + OH−; CH3NH2 + HCl → CH3NH3Cl.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì dung dịch methylamine chứa OH− nên làm quỳ tím ẩm hóa xanh.\nÝ b) ĐÚNG vì hơi methylamine và hơi HCl gặp nhau tạo muối rắn CH3NH3Cl dạng hạt rất nhỏ lơ lửng trong không khí, ta thấy khói trắng.\nÝ c) SAI vì nhóm –CH3 có hiệu ứng đẩy electron, làm tăng mật độ electron trên nguyên tử N nên methylamine có tính base mạnh hơn ammonia.\nÝ d) SAI vì n(CH3NH2) = 6,2/31 = 0,2 mol; n(CH3NH3Cl) = 0,2 mol, M = 67,5 nên m = 0,2 × 67,5 = 13,5 g (kiểm tra: 6,2 + 0,2 × 36,5 = 13,5 g; không phải 16,2 g).\nMẹo: Khối lượng muối thu được khi cho amine đơn chức tác dụng với HCl bằng khối lượng amine cộng với 36,5 g cho mỗi mol HCl phản ứng."
  },
  {
    "id": "C12X_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đồng phân, bậc amine, nhiệt độ sôi và đốt cháy C3H9N",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ba amine đồng phân có công thức phân tử C3H9N và nhiệt độ sôi như sau: propylamine CH3CH2CH2NH2 sôi ở 48 °C; ethylmethylamine CH3CH2NHCH3 sôi ở 36 °C; trimethylamine (CH3)3N sôi ở 3 °C (cho H = 1; C = 12; N = 14; thể tích khí đo ở đktc). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Có 4 amine đồng phân cấu tạo ứng với công thức phân tử C3H9N.",
      "Trimethylamine có nhiệt độ sôi thấp nhất vì phân tử không có liên kết N–H nên không tạo được liên kết hydrogen liên phân tử.",
      "Isopropylamine CH3CH(NH2)CH3 là amine bậc hai vì nhóm –NH2 gắn vào nguyên tử carbon bậc hai.",
      "Đốt cháy hoàn toàn 5,9 g C3H9N cần dùng 11,76 L khí O2."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Bậc của amine là số gốc hydrocarbon liên kết với nguyên tử N; liên kết hydrogen liên phân tử cần có liên kết N–H; viết phương trình cháy của CnH2n+3N.",
    "explanation": "Bước 1: C3H9N là amine no, đơn chức, mạch hở. Bậc của amine = số gốc hydrocarbon gắn với nguyên tử N. Phương trình cháy: C3H9N + 21/4 O2 → 3CO2 + 9/2 H2O + 1/2 N2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì có 4 đồng phân: CH3CH2CH2NH2, CH3CH(NH2)CH3 (bậc một), CH3CH2NHCH3 (bậc hai) và (CH3)3N (bậc ba).\nÝ b) ĐÚNG vì amine bậc một và bậc hai có liên kết N–H tạo liên kết hydrogen liên phân tử nên sôi cao hơn; amine bậc ba không có N–H nên nhiệt độ sôi thấp nhất (3 °C).\nÝ c) SAI vì isopropylamine chỉ có 1 gốc hydrocarbon gắn với N nên là amine bậc một (bậc của amine không tính theo bậc của carbon).\nÝ d) ĐÚNG vì n(C3H9N) = 5,9/59 = 0,1 mol; n(O2) = 0,1 × 5,25 = 0,525 mol; V = 0,525 × 22,4 = 11,76 L.\nMẹo: Với amine CnH2n+3N, số mol O2 cần dùng cho 1 mol amine bằng n + (2n + 3)/4."
  },
  {
    "id": "C12X_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định amine từ phần trăm nitrogen và tính khối lượng muối",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Amine đơn chức, mạch hở X chứa 23,73% nitrogen theo khối lượng. Cho 5,9 g X tác dụng hết với dung dịch HCl dư, cô cạn dung dịch thu được m gam muối. Giá trị của m là bao nhiêu? (Cho H = 1; C = 12; N = 14; Cl = 35,5; làm tròn đến hàng phần trăm.)",
    "answer": "9,55",
    "hint": "Amine đơn chức chỉ có 1 nguyên tử N, nên phân tử khối bằng 14 chia cho phần trăm N; sau đó cộng khối lượng HCl đã phản ứng.",
    "explanation": "Bước 1: X đơn chức nên có 1 nguyên tử N: M(X) = 14/0,2373 = 59 (ứng với C3H9N). n(X) = 5,9/59 = 0,1 mol.\nBước 2: X + HCl → muối (tỉ lệ 1 : 1) nên n(HCl) = 0,1 mol; m(HCl) = 0,1 × 36,5 = 3,65 g.\nBước 3: Bảo toàn khối lượng: m(muối) = 5,9 + 3,65 = 9,55 g.\nKiểm tra: muối có công thức C3H9N.HCl (M = 95,5), 0,1 mol × 95,5 = 9,55 g, trùng khớp.\nLỗi thường gặp: tính M từ %N bằng 14/23,73 (quên đổi % thành số thập phân), hoặc quên cộng khối lượng HCl vào khối lượng amine.\nĐáp số: 9,55"
  },
  {
    "id": "C12X_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy hỗn hợp hai amine no, đơn chức, mạch hở kế tiếp",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 7,6 g hỗn hợp X gồm hai amine no, đơn chức, mạch hở, kế tiếp nhau trong dãy đồng đẳng, thu được 0,3 mol CO2, hơi nước và khí N2. Thể tích khí O2 (đktc) cần dùng để đốt cháy hết X là bao nhiêu lít? (Cho H = 1; C = 12; N = 14; làm tròn đến hàng phần mười.)",
    "answer": "13,4",
    "acceptedAnswers": [
      "13,44"
    ],
    "hint": "Hỗn hợp amine no, đơn chức, mạch hở có công thức chung CnH2n+3N; từ khối lượng và số mol CO2 tìm số mol amine, rồi tính số mol H2O và O2.",
    "explanation": "Bước 1: Đặt công thức trung bình CnH2n+3N (M = 14n + 17), x là số mol hỗn hợp: n.x = n(CO2) = 0,3 và (14n + 17).x = 7,6 → 14 × 0,3 + 17x = 7,6 → x = 0,2 mol, n = 1,5 (hai amine là CH3NH2 và C2H5NH2).\nBước 2: n(H2O) = (2n + 3)/2 × x = 3 × 0,2 = 0,6 mol. Bảo toàn nguyên tố O (amine không chứa oxygen): 2.n(O2) = 2 × 0,3 + 0,6 = 1,2 nên n(O2) = 0,6 mol.\nBước 3: V(O2) = 0,6 × 22,4 = 13,44 lít ≈ 13,4 lít.\nKiểm tra: bảo toàn khối lượng: m(O2) = 0,3 × 44 + 0,6 × 18 + 0,1 × 28 − 7,6 = 13,2 + 10,8 + 2,8 − 7,6 = 19,2 g = 0,6 mol, đúng.\nLỗi thường gặp: quên khí N2 trong sản phẩm khi bảo toàn khối lượng, hoặc dùng công thức amine không đúng (CnH2nN thay cho CnH2n+3N).\nĐáp số: 13,4"
  },
  {
    "id": "C12X_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Thí nghiệm aniline với quỳ tím và nước bromine",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thí nghiệm với aniline: (1) nhúng giấy quỳ tím vào dung dịch aniline bão hòa, màu của giấy quỳ không đổi; (2) nhỏ từ từ nước bromine vào ống nghiệm chứa 2 mL dung dịch aniline thì thấy xuất hiện kết tủa trắng 2,4,6-tribromoaniline (C6H2Br3NH2, M = 330). Cho H = 1; C = 12; N = 14; Br = 80. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Aniline không làm đổi màu quỳ tím vì cặp electron tự do của nguyên tử N liên hợp với vòng benzene nên tính base rất yếu.",
      "Phản ứng ở thí nghiệm (2) cần có bột sắt xúc tác và đun nóng như phản ứng của benzene với bromine.",
      "Aniline tác dụng được với dung dịch HCl tạo muối phenylammonium chloride tan trong nước.",
      "Cho 4,65 g aniline tác dụng hoàn toàn với nước bromine dư thì thu được 33 g kết tủa."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhóm –NH2 ảnh hưởng thế nào đến vòng benzene và đến mật độ electron trên N? Tính số mol aniline rồi nhân với phân tử khối kết tủa.",
    "explanation": "Bước 1: Aniline C6H5NH2 (M = 93): cặp electron của N liên hợp với hệ electron π của vòng benzene nên khó nhận proton (base rất yếu) và đồng thời làm vòng benzene hoạt hóa mạnh ở các vị trí ortho, para. Phản ứng: C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì tính base của aniline rất yếu, không đủ làm đổi màu quỳ tím.\nÝ b) SAI vì nhóm –NH2 hoạt hóa vòng benzene nên aniline phản ứng với nước bromine ở nhiệt độ thường, không cần xúc tác và tạo ngay kết tủa trắng với 3 nguyên tử Br.\nÝ c) ĐÚNG vì C6H5NH2 + HCl → C6H5NH3Cl; muối ion này tan tốt trong nước.\nÝ d) SAI vì n(aniline) = 4,65/93 = 0,05 mol; n(kết tủa) = 0,05 mol; m = 0,05 × 330 = 16,5 g (không phải 33 g, là khối lượng của 0,1 mol).\nMẹo: 1 mol aniline tạo 1 mol 2,4,6-tribromoaniline (330 g), phản ứng dùng làm thử nghiệm nhận biết aniline."
  },
  {
    "id": "C12X_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tách aniline ra khỏi hỗn hợp với benzene",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Tách aniline ra khỏi hỗn hợp với benzene: cho hỗn hợp vào phễu chiết, thêm dung dịch HCl dư, lắc kĩ rồi để yên cho tách thành hai lớp, tách lấy lớp nước (X). Thêm dung dịch NaOH dư vào X thì dung dịch bị vẩn đục do aniline được tái tạo. Hỗn hợp ban đầu chứa 9,3 g aniline (cho H = 1; C = 12; N = 14; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Aniline phản ứng với HCl tạo muối C6H5NH3Cl tan trong nước nên đi vào lớp nước X.",
      "Benzene phản ứng với HCl dư nên cũng đi vào lớp nước X.",
      "Khi thêm NaOH dư vào X, aniline tái tạo theo phản ứng C6H5NH3Cl + NaOH → C6H5NH2 + NaCl + H2O.",
      "Để chuyển hết 9,3 g aniline thành muối cần tối thiểu 100 mL dung dịch HCl 1M và thu được 12,95 g muối."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Phân biệt chất phản ứng được với HCl với chất không phản ứng; base mạnh hơn đẩy base yếu ra khỏi muối; tính số mol aniline để suy ra HCl và muối.",
    "explanation": "Bước 1: Aniline là base yếu: C6H5NH2 + HCl → C6H5NH3Cl (muối ion tan trong nước); benzene không có tính base nên không phản ứng với HCl và không tan trong nước. n(aniline) = 9,3/93 = 0,1 mol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì muối phenylammonium chloride phân li thành ion nên tan trong lớp nước X, còn benzene ở lớp hữu cơ riêng.\nÝ b) SAI vì benzene không phản ứng với HCl và không tan trong nước nên không đi vào lớp nước.\nÝ c) ĐÚNG vì NaOH là base mạnh hơn aniline nên đẩy aniline ra khỏi muối: C6H5NH3Cl + NaOH → C6H5NH2 + NaCl + H2O, aniline ít tan nên làm dung dịch vẩn đục.\nÝ d) ĐÚNG vì n(HCl) tối thiểu = n(aniline) = 0,1 mol nên V = 0,1/1 = 0,1 L = 100 mL; m(muối) = 0,1 × 129,5 = 12,95 g (kiểm tra: 9,3 + 0,1 × 36,5 = 12,95 g).\nMẹo: Muối của amine với acid mạnh tan trong nước; dùng base mạnh để giải phóng lại amine và dùng dung môi hữu cơ để tách benzene."
  },
  {
    "id": "C12X_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hiệu suất phản ứng aniline với nước bromine",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho 9,3 g aniline tác dụng với lượng dư nước bromine, thu được 26,4 g kết tủa 2,4,6-tribromoaniline (C6H2Br3NH2, M = 330). Hiệu suất của phản ứng là bao nhiêu phần trăm? (Cho H = 1; C = 12; N = 14; làm tròn đến hàng đơn vị.)",
    "answer": "80",
    "hint": "Tính khối lượng kết tủa theo lí thuyết từ số mol aniline (tỉ lệ 1 : 1), rồi lấy khối lượng thực tế chia cho lí thuyết.",
    "explanation": "Bước 1: Phương trình C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr (tỉ lệ 1 : 1). n(aniline) = 9,3/93 = 0,1 mol.\nBước 2: Khối lượng kết tủa theo lí thuyết: m(lí thuyết) = 0,1 × 330 = 33 g.\nBước 3: Hiệu suất H = 26,4/33 × 100% = 80%.\nKiểm tra: 80% của 0,1 mol là 0,08 mol, 0,08 × 330 = 26,4 g, đúng với khối lượng thực tế.\nLỗi thường gặp: dùng phân tử khối của aniline sai (93, không phải 92 hay 94) hoặc nhầm công thức kết tủa (cho rằng chỉ thế 1 nguyên tử Br nên M = 172).\nĐáp số: 80"
  },
  {
    "id": "C12X_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế aniline từ benzene qua hai giai đoạn",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Aniline được điều chế từ benzene qua hai giai đoạn: C6H6 → C6H5NO2 (hiệu suất 80%) rồi C6H5NO2 → C6H5NH2 (hiệu suất 75%). Từ 78 kg benzene thu được bao nhiêu kg aniline? (Cho H = 1; C = 12; N = 14; O = 16; làm tròn đến hàng phần mười.)",
    "answer": "55,8",
    "hint": "Tính số mol benzene, nhân lần lượt hai hiệu suất rồi nhân với phân tử khối của aniline.",
    "explanation": "Bước 1: Sơ đồ C6H6 → C6H5NO2 → C6H5NH2, mỗi bước tỉ lệ mol 1 : 1. n(C6H6) = 78/78 = 1 kmol.\nBước 2: Hiệu suất chung = 80% × 75% = 60%, nên n(aniline) = 1 × 0,6 = 0,6 kmol.\nBước 3: m(aniline) = 0,6 × 93 = 55,8 kg.\nKiểm tra: sau bước 1 được 0,8 kmol nitrobenzene (98,4 kg); sau bước 2 được 0,8 × 0,75 = 0,6 kmol aniline = 55,8 kg, trùng khớp.\nLỗi thường gặp: chỉ nhân với một hiệu suất, hoặc dùng M(benzene) = 76 hay M(aniline) = 92.\nĐáp số: 55,8"
  },
  {
    "id": "C12X_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại polymer và phương pháp tổng hợp",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho các polymer sau: (1) polyethylene, (2) tơ nylon-6,6, (3) tinh bột, (4) tơ visco, (5) poly(vinyl chloride), (6) tơ nitron (olon), (7) cellulose acetate (cho H = 1; C = 12; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Các polymer (1), (5), (6) đều được điều chế bằng phản ứng trùng hợp.",
      "Tơ (2) được điều chế bằng phản ứng trùng hợp hexamethylenediamine với adipic acid.",
      "Các polymer (4) và (7) thuộc loại polymer bán tổng hợp (nhân tạo).",
      "Một mẫu poly(vinyl chloride) có phân tử khối trung bình 250 000 thì hệ số polymer hóa trung bình n = 2500."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Phân biệt trùng hợp (monomer có liên kết bội) với trùng ngưng (giải phóng phân tử nhỏ); xác định nguồn gốc của tơ visco, cellulose acetate; n = M polymer chia M mắt xích.",
    "explanation": "Bước 1: Trùng hợp: các monomer có liên kết bội hoặc vòng kém bền kết hợp thành polymer, không giải phóng phân tử nhỏ; trùng ngưng: kèm theo giải phóng phân tử nhỏ như H2O. Polymer bán tổng hợp là polymer thiên nhiên được biến đổi hóa học.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì polyethylene từ CH2=CH2, PVC từ CH2=CHCl, tơ nitron từ CH2=CH–CN đều được tạo bằng phản ứng trùng hợp.\nÝ b) SAI vì tơ nylon-6,6 được điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid, có giải phóng nước.\nÝ c) ĐÚNG vì tơ visco và cellulose acetate đều được chế biến từ cellulose (polymer thiên nhiên) nên là polymer bán tổng hợp.\nÝ d) SAI vì mắt xích của PVC là –CH2–CHCl– có M = 62,5 nên n = 250 000/62,5 = 4000 (không phải 2500).\nMẹo: Hệ số polymer hóa n = M(polymer)/M(mắt xích); chú ý mắt xích khác monomer trong trùng ngưng."
  },
  {
    "id": "C12X_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tơ nylon-6,6: trùng ngưng, hệ số polymer hóa và khối lượng nguyên liệu",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Tơ nylon-6,6 được điều chế từ hexamethylenediamine H2N[CH2]6NH2 (M = 116) và adipic acid HOOC[CH2]4COOH (M = 146) bằng phản ứng trùng ngưng; mắt xích của tơ là –NH[CH2]6NH–CO[CH2]4CO– (M = 226). Một mẫu tơ nylon-6,6 có phân tử khối trung bình 22 600. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng điều chế tơ nylon-6,6 giải phóng các phân tử nước nhỏ.",
      "Hệ số polymer hóa trung bình của mẫu tơ trên khoảng 200.",
      "Tơ nylon-6,6 thuộc loại tơ polyamide, rất bền với dung dịch acid và dung dịch kiềm.",
      "Để điều chế 22,6 kg tơ nylon-6,6 với hiệu suất 80% cần dùng 18,25 kg adipic acid."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính n bằng cách chia M polymer cho M mắt xích (226); liên kết amide dễ bị thủy phân trong acid, kiềm; mỗi mắt xích cần 1 phân tử adipic acid.",
    "explanation": "Bước 1: nHOOC[CH2]4COOH + nH2N[CH2]6NH2 → (–CO[CH2]4CO–NH[CH2]6NH–)n + 2nH2O; mắt xích có M = 146 + 116 − 2 × 18 = 226.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì đây là phản ứng trùng ngưng, mỗi liên kết amide hình thành đi kèm một phân tử H2O được giải phóng.\nÝ b) SAI vì n = 22 600/226 = 100 (giá trị 200 là kết quả khi lấy nhầm M = 113 cho mắt xích).\nÝ c) SAI vì liên kết amide trong tơ polyamide bị thủy phân khi đun nóng với dung dịch acid hoặc kiềm nên tơ nylon-6,6 kém bền với acid và kiềm.\nÝ d) ĐÚNG vì 22,6 kg tơ ứng với 22,6/226 = 0,1 kmol mắt xích, mỗi mắt xích cần 1 phân tử adipic acid; với H = 80% thì n(adipic acid) = 0,1/0,8 = 0,125 kmol, m = 0,125 × 146 = 18,25 kg.\nMẹo: Khối lượng nguyên liệu cần dùng thì chia cho hiệu suất; khối lượng sản phẩm thực tế thì nhân với hiệu suất."
  },
  {
    "id": "C12X_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tính số mắt xích trong đoạn mạch tơ nylon-6,6 và tơ capron",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một đoạn mạch tơ nylon-6,6 có phân tử khối 27 346 (mắt xích –NH[CH2]6NH–CO[CH2]4CO– có M = 226) và một đoạn mạch tơ capron (nylon-6) có phân tử khối 17 176 (mắt xích –NH[CH2]5CO– có M = 113). Tổng số mắt xích của hai đoạn mạch trên là bao nhiêu?",
    "answer": "273",
    "hint": "Số mắt xích của mỗi đoạn mạch bằng phân tử khối của đoạn mạch chia cho phân tử khối của một mắt xích, sau đó cộng lại.",
    "explanation": "Bước 1: Số mắt xích n = M(polymer)/M(mắt xích). Với nylon-6,6: n1 = 27 346/226.\nBước 2: Tính n1 = 27 346/226 = 121 mắt xích; với capron: n2 = 17 176/113 = 152 mắt xích.\nBước 3: Tổng số mắt xích = 121 + 152 = 273.\nKiểm tra: 226 × 121 = 27 346 và 113 × 152 = 17 176, cả hai phép chia đều chia hết nên kết quả hợp lí.\nLỗi thường gặp: dùng phân tử khối của monomer (116 hoặc 146, hoặc 113 cho cả nylon-6,6) thay cho phân tử khối mắt xích 226; hoặc nhầm hệ số polymer hóa của hai loại tơ.\nĐáp số: 273"
  },
  {
    "id": "C12X_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế poly(ethylene terephthalate) bằng trùng ngưng",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Poly(ethylene terephthalate) (PET, tơ lapsan) được điều chế bằng phản ứng trùng ngưng terephthalic acid HOOC–C6H4–COOH (M = 166) với ethylene glycol HO–CH2CH2–OH (M = 62); mắt xích –CO–C6H4–CO–O–CH2CH2–O– có M = 192. Để điều chế 38,4 kg PET với hiệu suất 80% cần dùng tối thiểu bao nhiêu kg terephthalic acid? (Làm tròn đến hàng phần mười.)",
    "answer": "41,5",
    "hint": "Mỗi mắt xích PET cần 1 phân tử terephthalic acid; tính số mol mắt xích của PET rồi chia cho hiệu suất.",
    "explanation": "Bước 1: Phản ứng nHOOC–C6H4–COOH + nHOCH2CH2OH → (–CO–C6H4–CO–OCH2CH2O–)n + 2nH2O; mỗi mắt xích PET cần 1 phân tử terephthalic acid và 1 phân tử ethylene glycol. n(mắt xích) = 38,4/192 = 0,2 kmol.\nBước 2: Hiệu suất 80% nên n(terephthalic acid) cần dùng = 0,2/0,8 = 0,25 kmol.\nBước 3: m = 0,25 × 166 = 41,5 kg.\nKiểm tra: 0,25 kmol acid phản ứng với 80% cho 0,2 kmol mắt xích = 38,4 kg PET, đúng; M mắt xích = 166 + 62 − 36 = 192.\nLỗi thường gặp: nhân với hiệu suất thay vì chia (ra 26,6 kg), hoặc quên rằng mắt xích PET đã mất 2 phân tử nước nên không thể cộng thẳng khối lượng hai monomer.\nĐáp số: 41,5"
  },
  {
    "id": "C12X_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sản xuất polyethylene từ ethane qua hai giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhà máy sản xuất polyethylene (PE) theo sơ đồ: C2H6 → C2H4 (phản ứng tách hydrogen, hiệu suất 80%) → (–CH2–CH2–)n (phản ứng trùng hợp, hiệu suất 90%). Nhà máy sử dụng 1,5 tấn ethane (M = 30) làm nguyên liệu (cho H = 1; C = 12). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "PE là chất dẻo mềm, không dẫn điện và không tan trong nước.",
      "Phản ứng tạo PE từ ethylene thuộc loại trùng ngưng vì có sự kết hợp của nhiều phân tử ethylene.",
      "Khối lượng ethylene thu được sau giai đoạn tách hydrogen là 1,4 tấn.",
      "Khối lượng PE thu được cuối quá trình là 1,008 tấn."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Phân biệt trùng hợp với trùng ngưng (có giải phóng phân tử nhỏ hay không); nhân lần lượt hiệu suất từng giai đoạn, nhớ khối lượng ethylene thực tế khác lí thuyết.",
    "explanation": "Bước 1: n(C2H6) = 1,5 tấn/30 = 0,05 triệu mol = 50 kmol. Giai đoạn 1: n(C2H4) = 50 × 0,8 = 40 kmol. Giai đoạn 2: n(mắt xích PE) = 40 × 0,9 = 36 kmol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì PE là polymer của hydrocarbon no nên mềm, dẻo, không dẫn điện, không tan trong nước, dùng làm màng mỏng, túi, bao bì.\nÝ b) SAI vì trùng ngưng phải giải phóng phân tử nhỏ (như H2O); nCH2=CH2 → (–CH2–CH2–)n không giải phóng chất nào nên là trùng hợp.\nÝ c) SAI vì m(C2H4) = 40 × 28 = 1120 kg = 1,12 tấn; giá trị 1,4 tấn (50 × 28) ứng với hiệu suất 100%.\nÝ d) ĐÚNG vì m(PE) = 36 × 28 = 1008 kg = 1,008 tấn.\nMẹo: Khối lượng của polymer thực tế bằng khối lượng monomer đã phản ứng (không mất khối lượng khi trùng hợp), nên có thể nhân ngay các hiệu suất: 1,5 × 28/30 × 0,8 × 0,9 = 1,008 tấn."
  },
  {
    "id": "C12X_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Polypropylene: mắt xích, hiệu suất trùng hợp và đốt cháy",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Polypropylene (PP) được điều chế bằng phản ứng trùng hợp propylene CH2=CH–CH3 (có xúc tác, nhiệt độ, áp suất thích hợp), dùng để sản xuất hộp nhựa, bao bì, sợi dệt. Một mẫu PP có phân tử khối trung bình 126 000 (cho H = 1; C = 12; thể tích khí đo ở đktc). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mắt xích của PP là –CH2–CH(CH3)– và hệ số polymer hóa trung bình của mẫu PP trên là 3000.",
      "Phản ứng tạo PP từ propylene là phản ứng trùng ngưng.",
      "Trùng hợp 21 kg propylene với hiệu suất 80% thu được 16,8 kg PP.",
      "Đốt cháy hoàn toàn 4,2 g PP thu được 4,48 L khí CO2."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Mắt xích của PP có cùng công thức phân tử với propylene (C3H6); tính số mol mắt xích rồi suy ra số mol CO2 khi đốt cháy.",
    "explanation": "Bước 1: PP có công thức (C3H6)n, mắt xích –CH2–CH(CH3)– có M = 42, trùng khối lượng với monomer propylene vì trùng hợp không giải phóng chất nào.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì mắt xích có M = 42 và n = 126 000/42 = 3000.\nÝ b) SAI vì propylene có liên kết đôi C=C tham gia trùng hợp, không giải phóng phân tử nhỏ nên đây là phản ứng trùng hợp.\nÝ c) ĐÚNG vì khối lượng polymer bằng khối lượng monomer đã phản ứng: 21 × 80% = 16,8 kg.\nÝ d) SAI vì n(mắt xích) = 4,2/42 = 0,1 mol, mỗi mắt xích C3H6 cho 3 CO2 nên n(CO2) = 0,3 mol, V = 0,3 × 22,4 = 6,72 L (không phải 4,48 L).\nMẹo: Với polymer trùng hợp, M(mắt xích) = M(monomer); khi đốt polymer (CH2)n kiểu này, số mol CO2 bằng số mol H2O."
  },
  {
    "id": "C12X_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế polyethylene từ ethanol với hiệu suất hai giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Ethylene được điều chế bằng cách đun nóng ethanol với H2SO4 đặc ở 170 °C (hiệu suất 75%), sau đó trùng hợp ethylene thành polyethylene (hiệu suất 80%). Từ 230 kg ethanol thu được bao nhiêu kg polyethylene? (Cho H = 1; C = 12; O = 16; làm tròn đến hàng đơn vị.)",
    "answer": "84",
    "hint": "Viết sơ đồ C2H5OH → C2H4 → (C2H4)n; tính số mol ethanol rồi nhân hai hiệu suất và khối lượng mắt xích.",
    "explanation": "Bước 1: Sơ đồ C2H5OH → C2H4 + H2O rồi nC2H4 → (–CH2–CH2–)n. n(C2H5OH) = 230/46 = 5 kmol.\nBước 2: Hiệu suất chung = 75% × 80% = 60% nên n(mắt xích C2H4) = 5 × 0,6 = 3 kmol.\nBước 3: m(PE) = 3 × 28 = 84 kg.\nKiểm tra: sau giai đoạn 1 thu 5 × 0,75 = 3,75 kmol C2H4 (105 kg); sau giai đoạn 2 thu 3,75 × 0,8 = 3 kmol = 84 kg PE, trùng khớp.\nLỗi thường gặp: dùng khối lượng ethanol (230) thay vì số mol để nhân với 28, hoặc chỉ dùng một hiệu suất.\nĐáp số: 84"
  },
  {
    "id": "C12X_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dehydrogen hóa propane tạo propylene: tính tỉ khối hỗn hợp sau phản ứng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Nung nóng 6,72 L propane (đktc) với xúc tác thích hợp để điều chế propylene theo phản ứng C3H8 → C3H6 + H2 với hiệu suất 60%, thu được hỗn hợp khí X. Tỉ khối của X so với H2 là bao nhiêu? (Cho H = 1; C = 12; làm tròn kết quả đến hàng phần trăm.)",
    "answer": "13,75",
    "hint": "Tính số mol propane phản ứng theo hiệu suất, từ đó suy ra tổng số mol khí sau phản ứng; khối lượng hỗn hợp được bảo toàn.",
    "explanation": "Bước 1: n(C3H8) = 6,72/22,4 = 0,3 mol; m = 0,3 × 44 = 13,2 g. Propane phản ứng: 0,3 × 60% = 0,18 mol, tạo 0,18 mol C3H6 và 0,18 mol H2; còn dư 0,12 mol C3H8.\nBước 2: Tổng số mol khí trong X = 0,12 + 0,18 + 0,18 = 0,48 mol (hoặc 0,3 + 0,18). Khối lượng X bảo toàn bằng 13,2 g.\nBước 3: M(X) = 13,2/0,48 = 27,5; d(X/H2) = 27,5/2 = 13,75.\nKiểm tra: M(X) phải nhỏ hơn M(C3H8) = 44 vì số mol tăng; 27,5 nằm giữa 2 (H2) và 44, hợp lí.\nLỗi thường gặp: quên khí H2 sinh ra khi tính tổng số mol, hoặc tính tỉ khối so với không khí thay vì H2.\nĐáp số: 13,75"
  },
  {
    "id": "C12X_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ đồ sản xuất PVC từ ethylene",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Sơ đồ sản xuất poly(vinyl chloride) (PVC) từ ethylene: CH2=CH2 → (cộng Cl2) ClCH2CH2Cl → (tách HCl) CH2=CHCl → (trùng hợp) PVC. Hiệu suất của ba giai đoạn lần lượt là 90%, 80% và 75%. Dùng 28 kg ethylene làm nguyên liệu (cho H = 1; C = 12; Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Giai đoạn đầu là phản ứng cộng Cl2 vào liên kết đôi của ethylene tạo 1,2-dichloroethane.",
      "Vinyl chloride được tạo thành từ 1,2-dichloroethane qua phản ứng tách HCl.",
      "Khi đốt cháy PVC chỉ tạo ra CO2 và H2O.",
      "Khối lượng PVC thu được là 37,5 kg."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Xác định loại phản ứng ở từng giai đoạn; PVC chứa nguyên tố chlorine nên sản phẩm cháy cũng chứa chlorine; nhân ba hiệu suất với số mol ethylene.",
    "explanation": "Bước 1: n(C2H4) = 28/28 = 1 kmol. Mỗi giai đoạn tỉ lệ mol 1 : 1; hiệu suất chung = 0,9 × 0,8 × 0,75 = 0,54 nên n(mắt xích PVC) = 0,54 kmol; M(mắt xích –CH2–CHCl–) = 62,5.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì C2H4 + Cl2 → ClCH2CH2Cl là phản ứng cộng vào liên kết đôi.\nÝ b) ĐÚNG vì ClCH2CH2Cl → CH2=CHCl + HCl (tách một phân tử HCl tạo liên kết đôi).\nÝ c) SAI vì PVC chứa chlorine nên khi cháy sinh ra cả khí HCl độc (và có thể có các chất độc khác), không chỉ có CO2 và H2O.\nÝ d) SAI vì m(PVC) = 0,54 × 62,5 = 33,75 kg (không phải 37,5 kg).\nMẹo: Muốn kiểm tra nhanh, dùng bảo toàn mắt xích: số mol ethylene × hiệu suất chung = số mol mắt xích PVC; PVC khó phân hủy sinh học và đốt PVC thải khí độc nên cần xử lí cẩn thận."
  },
  {
    "id": "C12X_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Styrene và polystyrene: tính chất, hệ số polymer hóa và hiệu suất",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Styrene (C6H5–CH=CH2, M = 104) được trùng hợp thành polystyrene (PS). Thử nghiệm: nhỏ dung dịch bromine trong CCl4 vào styrene lỏng thì dung dịch bromine mất màu; nhỏ cùng dung dịch này vào dung dịch PS thì không thấy mất màu (cho H = 1; C = 12). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Styrene làm mất màu dung dịch bromine vì phân tử có liên kết đôi C=C ở mạch nhánh.",
      "PS dẫn điện tốt nên được dùng làm lõi dây điện.",
      "Mắt xích của PS là –CH2–CH(C6H5)– và mẫu PS có phân tử khối 312 000 có hệ số polymer hóa n = 3000.",
      "Trùng hợp 20,8 kg styrene với hiệu suất 90% thu được 19,2 kg PS."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Xét liên kết đôi còn lại trong PS; PS là chất cách điện hay dẫn điện; khối lượng PS thu được bằng khối lượng styrene đã phản ứng.",
    "explanation": "Bước 1: Styrene C8H8 trùng hợp: nC6H5–CH=CH2 → (–CH2–CH(C6H5)–)n; M(mắt xích) = 104 bằng M(monomer). Sau trùng hợp, liên kết đôi ở nhánh vinyl đã được dùng để tạo mạch.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì liên kết đôi C=C ở nhánh vinyl của styrene cộng Br2 làm mất màu dung dịch bromine.\nÝ b) SAI vì PS là chất cách điện (không dẫn điện), cứng, trong suốt, dùng làm hộp xốp, vỏ thiết bị, đồ dùng điện gia dụng chứ không dùng làm lõi dây điện.\nÝ c) ĐÚNG vì M(mắt xích) = 8 × 12 + 8 = 104 và n = 312 000/104 = 3000; PS không còn liên kết đôi ở mạch nên không mất màu bromine.\nÝ d) SAI vì m(PS) = 20,8 × 90% = 18,72 kg (không phải 19,2 kg).\nMẹo: Với polymer trùng hợp, khối lượng polymer thu được = khối lượng monomer đã phản ứng = khối lượng monomer ban đầu × hiệu suất."
  },
  {
    "id": "C12X_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Sản xuất PVC từ khí thiên nhiên qua nhiều giai đoạn",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Poly(vinyl chloride) được điều chế từ khí thiên nhiên (chứa 80% CH4 theo thể tích) theo sơ đồ: CH4 → C2H2 (hiệu suất 50%) → CH2=CHCl (hiệu suất 80%) → PVC (hiệu suất 75%). Để sản xuất 75 kg PVC cần bao nhiêu m³ khí thiên nhiên (đktc)? (Cho H = 1; C = 12; Cl = 35,5; làm tròn đến hàng đơn vị.)",
    "answer": "224",
    "hint": "Đi ngược sơ đồ: PVC → vinyl chloride → C2H2 → CH4 (nhớ 2CH4 tạo 1 C2H2), chia cho hiệu suất từng giai đoạn rồi quy về khí thiên nhiên.",
    "explanation": "Bước 1: Sơ đồ 2CH4 → C2H2 → C2H3Cl → (C2H3Cl)n. n(PVC) = 75/62,5 = 1,2 kmol (mắt xích).\nBước 2: Đi ngược: n(C2H3Cl) = 1,2/0,75 = 1,6 kmol; n(C2H2) = 1,6/0,8 = 2 kmol; n(CH4) = 2 × 2/0,5 = 8 kmol. V(CH4) = 8 × 22,4 = 179,2 m³.\nBước 3: Khí thiên nhiên chứa 80% CH4: V = 179,2/0,8 = 224 m³.\nKiểm tra: 224 m³ khí chứa 179,2 m³ CH4 = 8 kmol; 8 × 0,5/2 = 2 kmol C2H2; × 0,8 × 0,75 = 1,2 kmol PVC = 75 kg, đúng.\nLỗi thường gặp: quên hệ số 2 trong 2CH4 → C2H2 (ra 112 m³), nhân thay vì chia cho hiệu suất, hoặc quên chia cho 80% hàm lượng CH4.\nĐáp số: 224"
  },
  {
    "id": "C12X_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định hàm lượng polystyrene trong mẫu lẫn styrene dư",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một mẫu polystyrene (PS) có khối lượng 5,2 g bị lẫn styrene chưa trùng hợp (C6H5–CH=CH2, M = 104). Hòa tan mẫu trong dung môi trơ rồi cho tác dụng vừa đủ với 100 mL dung dịch Br2 0,1M (chỉ styrene phản ứng cộng Br2 theo tỉ lệ mol 1 : 1; PS không phản ứng). Phần trăm khối lượng PS trong mẫu là bao nhiêu? (Làm tròn đến hàng đơn vị.)",
    "answer": "80",
    "hint": "Từ số mol Br2 suy ra số mol styrene dư, đổi sang khối lượng rồi lấy phần còn lại là PS.",
    "explanation": "Bước 1: Chỉ styrene có liên kết đôi C=C nên phản ứng: C6H5–CH=CH2 + Br2 → C6H5–CHBr–CH2Br (tỉ lệ 1 : 1). n(Br2) = 0,1 × 0,1 = 0,01 mol.\nBước 2: n(styrene) = 0,01 mol nên m(styrene) = 0,01 × 104 = 1,04 g.\nBước 3: m(PS) = 5,2 − 1,04 = 4,16 g; %m(PS) = 4,16/5,2 × 100% = 80%.\nKiểm tra: styrene chiếm 1,04/5,2 = 20%, cộng với 80% PS bằng 100%.\nLỗi thường gặp: đổi nhầm 100 mL thành 100 L khi tính số mol Br2, hoặc tính phần trăm styrene (20%) thay cho phần trăm PS.\nĐáp số: 80"
  },
  {
    "id": "C12X_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Phân biệt tơ tằm, tơ visco và thủy phân tơ capron",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Phân biệt tơ tằm và tơ visco bằng cách đốt: đốt sợi tơ tằm thấy có mùi khét như tóc cháy và tro xốp dễ vỡ vụn, đốt sợi tơ visco thấy cháy nhanh và có mùi giấy cháy. Tơ capron (nylon-6) bị thủy phân trong dung dịch HCl đun nóng theo phương trình (–NH[CH2]5CO–)n + nH2O + nHCl → nClH3N[CH2]5COOH (cho H = 1; C = 12; N = 14; O = 16; Cl = 35,5; mắt xích –NH[CH2]5CO– có M = 113). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mùi khét khi đốt tơ tằm là do tơ tằm có bản chất protein, chứa nitrogen và một lượng nhỏ sulfur.",
      "Tơ visco là polymer thiên nhiên có bản chất là protein.",
      "Tơ tằm và tơ capron đều chứa liên kết –CO–NH– trong phân tử.",
      "Thủy phân hoàn toàn 11,3 g tơ capron bằng dung dịch HCl dư thu được 16,75 g muối."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Nhớ nguồn gốc của tơ visco (chế biến từ cellulose); xác định nhóm chức chung của protein và polyamide; tính khối lượng bằng bảo toàn khối lượng.",
    "explanation": "Bước 1: Tơ tằm là protein (polypeptide) nên chứa N, S; tơ capron là polyamide; tơ visco chế biến từ cellulose nên thuộc loại polymer bán tổng hợp. Cả protein và polyamide đều chứa liên kết –CO–NH–.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi cháy các nguyên tố N, S trong protein tạo hợp chất có mùi khét đặc trưng như tóc cháy.\nÝ b) SAI vì tơ visco có thành phần là cellulose (hoặc dẫn xuất của nó), là polymer bán tổng hợp (nhân tạo), không phải protein.\nÝ c) ĐÚNG vì liên kết peptide trong protein và liên kết amide trong tơ capron đều là liên kết –CO–NH–.\nÝ d) ĐÚNG vì n(mắt xích) = 11,3/113 = 0,1 mol; n(H2O) = n(HCl) = 0,1 mol; m(muối) = 11,3 + 0,1 × 18 + 0,1 × 36,5 = 16,75 g (kiểm tra: M(ClH3N[CH2]5COOH) = 167,5 và 0,1 × 167,5 = 16,75 g).\nMẹo: Muốn phân biệt nhanh các loại tơ, đốt thử: tơ có N (protein, polyamide) có mùi khét; tơ cellulose có mùi giấy cháy."
  },
  {
    "id": "C12X_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Hỗn hợp glycine và methylamine: tính chất, muối và đốt cháy",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Hỗn hợp X gồm 0,1 mol glycine (H2N–CH2–COOH) và 0,2 mol methylamine (CH3NH2) (cho H = 1; C = 12; N = 14; O = 16; Na = 23; Cl = 35,5; thể tích khí đo ở đktc). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Dung dịch methylamine làm quỳ tím chuyển sang màu xanh còn dung dịch glycine không làm đổi màu quỳ tím.",
      "Cả glycine và methylamine đều phản ứng với dung dịch NaOH loãng.",
      "X tác dụng vừa đủ với dung dịch HCl thì thu được 24,65 g muối.",
      "Đốt cháy hoàn toàn X cần dùng 13,44 L khí O2."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Xác định tính chất acid, base của từng chất; tính khối lượng muối bằng bảo toàn khối lượng; viết phương trình cháy để tính số mol O2.",
    "explanation": "Bước 1: m(X) = 0,1 × 75 + 0,2 × 31 = 13,7 g. Glycine có 1 nhóm –NH2 và 1 nhóm –COOH (lưỡng tính); methylamine là amine no, đơn chức, có tính base.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì methylamine có tính base nên làm quỳ tím hóa xanh, còn glycine có số nhóm –NH2 bằng số nhóm –COOH nên không đổi màu quỳ tím.\nÝ b) SAI vì methylamine không phản ứng với NaOH (là base, không có tính acid); chỉ glycine phản ứng nhờ nhóm –COOH.\nÝ c) ĐÚNG vì cả hai đều phản ứng với HCl theo tỉ lệ 1 : 1: n(HCl) = 0,1 + 0,2 = 0,3 mol; m(muối) = 13,7 + 0,3 × 36,5 = 24,65 g.\nÝ d) SAI vì C2H5NO2 + 9/4 O2 và CH5N + 9/4 O2 (mỗi mol cần 2,25 mol O2): n(O2) = 0,3 × 2,25 = 0,675 mol, V = 0,675 × 22,4 = 15,12 L (không phải 13,44 L).\nMẹo: Với hỗn hợp, hãy xét từng chất riêng rồi cộng lại; khối lượng muối với HCl bằng khối lượng chất cộng khối lượng HCl phản ứng."
  },
  {
    "id": "C12X_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Amino acid tác dụng với HCl rồi NaOH: bảo toàn khối lượng",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho 7,5 g α-amino acid X (chứa 1 nhóm –NH2 và 1 nhóm –COOH) vào 200 mL dung dịch HCl 1M, thu được dung dịch Y. Y tác dụng vừa đủ với 300 mL dung dịch NaOH 1M. Cô cạn dung dịch sau phản ứng thu được m gam chất rắn khan. Giá trị của m là bao nhiêu? (Cho H = 1; O = 16; Na = 23; Cl = 35,5; làm tròn đến hàng phần mười.)",
    "answer": "21,4",
    "hint": "Coi hỗn hợp ban đầu gồm X, HCl và NaOH cùng phản ứng; mỗi mol NaOH phản ứng sinh ra 1 mol H2O; áp dụng bảo toàn khối lượng.",
    "explanation": "Bước 1: Xét toàn bộ quá trình: X + HCl + NaOH → chất rắn khan + H2O. Trong dung dịch Y có –COOH, –NH3Cl và HCl dư; mỗi mol NaOH trung hòa 1 mol H+ (từ các nhóm này) nên tạo 1 mol H2O.\nBước 2: n(HCl) = 0,2 mol (7,3 g); n(NaOH) = 0,3 mol (12 g); n(H2O) = n(NaOH) = 0,3 mol (5,4 g).\nBước 3: Bảo toàn khối lượng: m = 7,5 + 7,3 + 12 − 5,4 = 21,4 g.\nKiểm tra: X là glycine (0,1 mol); chất rắn gồm 0,2 mol NaCl (11,7 g) và 0,1 mol H2N–CH2–COONa (9,7 g), tổng 21,4 g.\nLỗi thường gặp: quên trừ khối lượng nước sinh ra, hoặc chỉ cộng khối lượng X với NaCl mà không tính muối của amino acid.\nĐáp số: 21,4"
  },
  {
    "id": "C12X_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đốt cháy tơ nitron (polyacrylonitrile)",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tơ nitron (olon) là polymer có công thức (C3H3N)n, được điều chế bằng phản ứng trùng hợp acrylonitrile CH2=CH–CN. Đốt cháy hoàn toàn 5,3 g tơ nitron trong oxygen dư, thu được CO2, hơi nước và khí N2. Tổng thể tích khí CO2 và N2 (đktc) thu được là bao nhiêu lít? (Cho H = 1; C = 12; N = 14; làm tròn kết quả đến hàng phần trăm.)",
    "answer": "7,84",
    "hint": "Mắt xích C3H3N có M = 53; tính số mol mắt xích rồi suy ra số mol CO2 (mỗi mắt xích cho 3 CO2) và N2 (2 mắt xích cho 1 N2).",
    "explanation": "Bước 1: Mắt xích –CH2–CH(CN)– có công thức C3H3N, M = 3 × 12 + 3 + 14 = 53. n(mắt xích) = 5,3/53 = 0,1 mol.\nBước 2: Bảo toàn nguyên tố: n(CO2) = 3 × 0,1 = 0,3 mol; n(N2) = 0,1/2 = 0,05 mol (nguyên tố N chuyển thành N2).\nBước 3: Tổng số mol khí = 0,3 + 0,05 = 0,35 mol; V = 0,35 × 22,4 = 7,84 lít.\nKiểm tra: tách riêng V(CO2) = 6,72 L và V(N2) = 1,12 L, cộng lại được 7,84 L; hơi nước (0,15 mol) không tính vì đề không yêu cầu.\nLỗi thường gặp: tính n(N2) = n(mắt xích) (quên chia 2), hoặc cộng cả thể tích hơi nước vào tổng khí.\nĐáp số: 7,84"
  },
  {
    "id": "C12X_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su thiên nhiên và quá trình lưu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cao su thiên nhiên là polymer của isoprene, có mắt xích –CH2–C(CH3)=CH–CH2– (C5H8, M = 68). Khi lưu hóa, người ta đun nóng cao su với lưu huỳnh để tạo các cầu nối disulfide (–S–S–) giữa các mạch polymer. Giả sử mỗi cầu nối –S–S– thay thế hai nguyên tử H ở hai mắt xích khác nhau (cho H = 1; C = 12; S = 32). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cao su thiên nhiên là polymer của isoprene với các mắt xích đều có cấu hình cis.",
      "Sau khi lưu hóa, các mạch polymer được nối với nhau tạo cấu trúc mạng không gian nên cao su bền hơn, đàn hồi tốt hơn và khó tan hơn.",
      "Cao su lưu hóa dễ tan trong các dung môi hữu cơ hơn cao su thiên nhiên chưa lưu hóa.",
      "Một mẫu cao su lưu hóa chứa 1,714% lưu huỳnh theo khối lượng thì trung bình cứ 54 mắt xích isoprene có một cầu nối –S–S–."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Cấu trúc mạng không gian làm thay đổi độ bền, độ tan của cao su; với ý tính toán, viết công thức của k mắt xích sau khi có một cầu nối –S–S–.",
    "explanation": "Bước 1: Cao su thiên nhiên (C5H8)n có các mắt xích isoprene cấu hình cis; lưu hóa tạo cầu nối –S–S– giữa các mạch, chuyển cấu trúc mạch thẳng thành mạng không gian.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì trong cao su thiên nhiên mọi mắt xích đều có cấu hình cis, đây là nguyên nhân cao su có tính đàn hồi tốt.\nÝ b) ĐÚNG vì các cầu nối –S–S– làm cao su có cấu trúc mạng, tăng độ bền cơ học, tính đàn hồi, khả năng chịu nhiệt và khó tan hơn.\nÝ c) SAI vì mạng không gian làm cao su lưu hóa khó tan, chỉ trương lên trong dung môi hữu cơ, chứ không dễ tan hơn.\nÝ d) ĐÚNG vì k mắt xích có 1 cầu nối tạo phân tử C5kH(8k−2)S2 với M = 68k − 2 + 64 = 68k + 62; %S = 64/(68k + 62) = 0,01714 nên 68k + 62 = 3734 và k = 54.\nMẹo: Khi có cầu nối –S–S–, nhớ trừ 2 nguyên tử H (mỗi cầu nối thay 2 nguyên tử H) khi lập công thức."
  },
  {
    "id": "C12X_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su buna-N: đồng trùng hợp và tính khối lượng nguyên liệu",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cao su buna-N được điều chế bằng phản ứng đồng trùng hợp buta-1,3-diene CH2=CH–CH=CH2 với acrylonitrile CH2=CH–CN. Một mẫu cao su buna-N chứa 8,70% nitrogen theo khối lượng (cho H = 1; C = 12; N = 14). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cao su buna-N được điều chế bằng phản ứng đồng trùng hợp.",
      "Mắt xích buta-1,3-diene (–CH2–CH=CH–CH2–) trong cao su có phân tử khối bằng 52.",
      "Trong mẫu cao su trên, tỉ lệ số mắt xích buta-1,3-diene : acrylonitrile là 2 : 1.",
      "Để điều chế 161 kg cao su buna-N loại này với hiệu suất 80% cần dùng 86,4 kg buta-1,3-diene."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Mỗi mắt xích acrylonitrile chứa một nguyên tử N; tính khối lượng của một nhóm mắt xích chứa 1 N rồi suy ra số mắt xích butadiene; khối lượng nguyên liệu chia cho hiệu suất.",
    "explanation": "Bước 1: Đồng trùng hợp là trùng hợp đồng thời hai loại monomer. M(mắt xích butadiene C4H6) = 54; M(mắt xích acrylonitrile C3H3N) = 53. Với %N = 8,70%, khối lượng ứng với 1 nguyên tử N là 14/0,087 ≈ 161.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cao su buna-N tạo từ hai monomer khác nhau là buta-1,3-diene và acrylonitrile.\nÝ b) SAI vì mắt xích –CH2–CH=CH–CH2– có công thức C4H6 nên M = 4 × 12 + 6 = 54 (không phải 52).\nÝ c) ĐÚNG vì cứ 1 mắt xích acrylonitrile (53) ứng với x mắt xích butadiene: 54x + 53 = 161 nên x = 2; kiểm tra: 14/161 = 8,70%.\nÝ d) SAI vì 161 kg cao su ứng với 1 kmol nhóm (2 butadiene + 1 acrylonitrile) cần 2 × 54 = 108 kg butadiene lí thuyết; với H = 80% cần 108/0,8 = 135 kg (không phải 86,4 kg, là kết quả khi nhân thay vì chia cho hiệu suất).\nMẹo: Với bài đồng trùng hợp, xác định khối lượng nhóm mắt xích đại diện từ phần trăm của nguyên tố đặc trưng (ở đây là N)."
  },
  {
    "id": "C12X_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế cao su buna từ butane qua hai giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Buta-1,3-diene được điều chế từ butane theo phản ứng C4H10 → CH2=CH–CH=CH2 + 2H2 (hiệu suất 75%), sau đó trùng hợp buta-1,3-diene thành cao su buna (hiệu suất 80%). Từ 58 kg butane thu được bao nhiêu kg cao su buna? (Cho H = 1; C = 12; làm tròn đến hàng phần mười.)",
    "answer": "32,4",
    "hint": "Mỗi phân tử butane cho một phân tử buta-1,3-diene và một mắt xích cao su; nhân hai hiệu suất với số mol butane rồi nhân khối lượng mắt xích.",
    "explanation": "Bước 1: Sơ đồ C4H10 → C4H6 → (–CH2–CH=CH–CH2–)n, tỉ lệ 1 : 1 : 1. n(C4H10) = 58/58 = 1 kmol.\nBước 2: Hiệu suất chung = 75% × 80% = 60% nên n(mắt xích) = 1 × 0,6 = 0,6 kmol.\nBước 3: M(mắt xích C4H6) = 54 nên m(cao su) = 0,6 × 54 = 32,4 kg.\nKiểm tra: sau giai đoạn 1 thu 0,75 kmol butadiene (40,5 kg); trùng hợp với H = 80% được 40,5 × 0,8 = 32,4 kg.\nLỗi thường gặp: dùng M(butane) = 58 làm khối lượng mắt xích, hoặc quên nhân hiệu suất của giai đoạn trùng hợp.\nĐáp số: 32,4"
  },
  {
    "id": "C12X_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cao su buna-S: xác định tỉ lệ mắt xích bằng phản ứng với bromine",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cao su buna-S được điều chế bằng phản ứng đồng trùng hợp buta-1,3-diene với styrene. Cho 21 g cao su buna-S tác dụng vừa đủ với 16 g Br2 trong CCl4 (chỉ liên kết đôi C=C của các mắt xích butadiene phản ứng cộng Br2 theo tỉ lệ mol 1 : 1; vòng benzene không phản ứng). Tỉ lệ số mắt xích styrene : số mắt xích butadiene trong cao su là bao nhiêu? (Cho H = 1; C = 12; Br = 80; làm tròn đến hàng phần mười.)",
    "answer": "1,5",
    "hint": "Mỗi mắt xích butadiene (C4H6) có 1 liên kết C=C cộng 1 Br2; từ số mol Br2 suy ra số mol mắt xích butadiene, phần khối lượng còn lại là styrene.",
    "explanation": "Bước 1: Mỗi mắt xích butadiene –CH2–CH=CH–CH2– còn 1 liên kết đôi nên cộng 1 phân tử Br2. n(Br2) = 16/160 = 0,1 mol nên n(mắt xích butadiene) = 0,1 mol, khối lượng = 0,1 × 54 = 5,4 g.\nBước 2: Khối lượng styrene = 21 − 5,4 = 15,6 g; mắt xích –CH2–CH(C6H5)– có M = 104 nên n(styrene) = 15,6/104 = 0,15 mol.\nBước 3: Tỉ lệ n(styrene) : n(butadiene) = 0,15 : 0,1 = 1,5.\nKiểm tra: 0,1 × 54 + 0,15 × 104 = 5,4 + 15,6 = 21 g, đúng với khối lượng cao su.\nLỗi thường gặp: tính M(Br2) = 80 thay vì 160, hoặc cho rằng vòng benzene cũng cộng Br2.\nĐáp số: 1,5"
  },
  {
    "id": "C12X_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nhận biết vật liệu composite và tính khối lượng riêng",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho các vật liệu sau: (1) bê tông cốt thép, (2) thép không gỉ (hợp kim Fe–Cr–Ni), (3) nhựa PVC, (4) nhựa polyester gia cường sợi thủy tinh (dùng làm vỏ thuyền), (5) thủy tinh hữu cơ (PMMA), (6) đồng thau (hợp kim Cu–Zn). Vật liệu (4) có thành phần theo khối lượng là 40% sợi thủy tinh (khối lượng riêng 2,5 g/cm³) và 60% nhựa polyester (khối lượng riêng 1,2 g/cm³); coi thể tích composite bằng tổng thể tích các thành phần. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong dãy vật liệu trên có đúng hai vật liệu composite là (1) và (4).",
      "Thép không gỉ (2) và đồng thau (6) là composite vì chúng gồm nhiều nguyên tố.",
      "Trong vật liệu (4), nhựa polyester đóng vai trò chất nền còn sợi thủy tinh là chất gia cường.",
      "Khối lượng riêng của vật liệu (4) là 1,72 g/cm³."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Composite gồm ít nhất hai thành phần khác bản chất, phân biệt rõ pha nền và pha gia cường; khối lượng riêng bằng tổng khối lượng chia tổng thể tích, không phải trung bình cộng theo khối lượng.",
    "explanation": "Bước 1: Vật liệu composite là vật liệu tổ hợp từ hai hay nhiều vật liệu khác nhau, gồm chất nền (liên kết, truyền lực) và chất gia cường (tăng độ bền, độ cứng); các thành phần vẫn giữ pha riêng biệt, không hòa tan vào nhau.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (1) là bê tông (nền) với cốt thép (gia cường) và (4) là nhựa polyester (nền) với sợi thủy tinh (gia cường); các vật liệu còn lại là chất dẻo hoặc hợp kim.\nÝ b) SAI vì thép không gỉ và đồng thau là hợp kim (dung dịch rắn/hỗn hợp đồng nhất của các kim loại), không phải composite.\nÝ c) ĐÚNG vì nhựa polyester liên kết các thành phần và truyền lực, còn sợi thủy tinh chịu lực, tăng độ bền cho vật liệu.\nÝ d) SAI vì với 100 g composite: V = 40/2,5 + 60/1,2 = 16 + 50 = 66 cm³ nên d = 100/66 = 1,52 g/cm³ (giá trị 1,72 là tính sai bằng cách lấy trung bình theo khối lượng 0,4 × 2,5 + 0,6 × 1,2).\nMẹo: Khối lượng riêng của hỗn hợp theo khối lượng phải tính từ tổng thể tích các thành phần; chỉ dùng trung bình cộng khi các phần trăm tính theo thể tích."
  },
  {
    "id": "C12X_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Composite sợi carbon, bê tông cốt thép và polymer thủy tinh hữu cơ",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ba vật liệu: (A) nhựa epoxy gia cường sợi carbon (dùng làm khung xe đạp, thân máy bay), (B) bê tông cốt thép (dùng làm cột, dầm nhà), (C) thủy tinh hữu cơ PMMA (dùng làm kính che, biển quảng cáo). Vật liệu A có thành phần theo thể tích là 60% sợi carbon (khối lượng riêng 1,8 g/cm³) và 40% nhựa epoxy (khối lượng riêng 1,2 g/cm³); coi thể tích A bằng tổng thể tích các thành phần. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "A và B đều là vật liệu composite.",
      "Trong bê tông cốt thép, bê tông chịu kéo tốt còn thép chịu nén là chính.",
      "Thủy tinh hữu cơ PMMA (C) là vật liệu composite vì được tạo từ hai pha khác nhau.",
      "Phần trăm khối lượng sợi carbon trong A khoảng 69,2%."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ vai trò chịu lực của bê tông và thép; PMMA là một polymer duy nhất; với 100 cm³ composite, tính khối lượng từng thành phần theo thể tích rồi lập tỉ lệ.",
    "explanation": "Bước 1: Composite gồm chất nền và chất gia cường: A có nền là nhựa epoxy, gia cường là sợi carbon; B có nền là bê tông, gia cường là cốt thép. PMMA là polymer của methyl methacrylate, thuộc loại chất dẻo.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cả A và B đều tổ hợp từ hai vật liệu khác nhau (nền và gia cường) nên đều là composite.\nÝ b) SAI vì bê tông chịu nén tốt nhưng chịu kéo kém, còn thép chịu kéo tốt; sự kết hợp cho vật liệu chịu lực tốt.\nÝ c) SAI vì PMMA (C) chỉ là một polymer, không phải tổ hợp của hai vật liệu khác bản chất, nên không phải composite.\nÝ d) ĐÚNG vì với 100 cm³ A: m(sợi carbon) = 60 × 1,8 = 108 g; m(nhựa) = 40 × 1,2 = 48 g; %m(carbon) = 108/156 × 100% = 69,2%.\nMẹo: Khi phần trăm cho theo thể tích, phải nhân với khối lượng riêng của từng thành phần để đổi sang khối lượng trước khi tính phần trăm khối lượng."
  },
  {
    "id": "C12X_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tính phần trăm thể tích sợi thủy tinh trong composite",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Vật liệu composite làm vỏ thuyền gồm 40% khối lượng sợi thủy tinh (khối lượng riêng 2,5 g/cm³) và 60% khối lượng nhựa polyester (khối lượng riêng 1,2 g/cm³). Coi thể tích composite bằng tổng thể tích hai thành phần. Phần trăm theo thể tích của sợi thủy tinh trong composite là bao nhiêu? (Làm tròn đến hàng phần mười.)",
    "answer": "24,2",
    "hint": "Lấy 100 g composite, tính khối lượng mỗi thành phần, đổi sang thể tích bằng khối lượng riêng rồi lập tỉ số thể tích.",
    "explanation": "Bước 1: Lấy 100 g composite: m(sợi thủy tinh) = 40 g; m(nhựa polyester) = 60 g.\nBước 2: Thể tích mỗi thành phần: V(sợi) = 40/2,5 = 16 cm³; V(nhựa) = 60/1,2 = 50 cm³; V(composite) = 16 + 50 = 66 cm³.\nBước 3: %V(sợi thủy tinh) = 16/66 × 100% = 24,2%.\nKiểm tra: %V(nhựa) = 50/66 = 75,8%; tổng hai phần trăm bằng 100%; sợi nặng hơn nhựa nên chiếm ít thể tích hơn tỉ lệ khối lượng của nó (40%), hợp lí.\nLỗi thường gặp: dùng phần trăm khối lượng (40%) làm phần trăm thể tích, hoặc nhân khối lượng riêng thay vì chia khi đổi sang thể tích.\nĐáp số: 24,2"
  },
  {
    "id": "C12X_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tính khối lượng tấm composite sợi thủy tinh và nhựa polyester",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một tấm composite hình hộp chữ nhật kích thước 50 cm × 40 cm × 0,5 cm gồm 30% thể tích là sợi thủy tinh (khối lượng riêng 2,5 g/cm³) và 70% thể tích là nhựa polyester (khối lượng riêng 1,2 g/cm³). Khối lượng của tấm composite là bao nhiêu gam? (Làm tròn đến hàng đơn vị.)",
    "answer": "1590",
    "hint": "Tính thể tích của tấm, chia theo phần trăm thể tích cho hai thành phần rồi nhân với khối lượng riêng tương ứng.",
    "explanation": "Bước 1: V(tấm) = 50 × 40 × 0,5 = 1000 cm³. Phần của sợi thủy tinh: V = 30% × 1000 = 300 cm³; phần của nhựa polyester: V = 70% × 1000 = 700 cm³.\nBước 2: Khối lượng mỗi thành phần: m(sợi) = 300 × 2,5 = 750 g; m(nhựa) = 700 × 1,2 = 840 g.\nBước 3: m(tấm) = 750 + 840 = 1590 g.\nKiểm tra: khối lượng riêng trung bình = 1590/1000 = 1,59 g/cm³, nằm giữa 1,2 và 2,5 và gần 1,2 hơn vì nhựa chiếm nhiều thể tích hơn, hợp lí.\nLỗi thường gặp: quên đổi kích thước thành thể tích cm³, hoặc lấy khối lượng riêng trung bình theo khối lượng thay vì theo thể tích.\nĐáp số: 1590"
  },
  {
    "id": "C12X_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ đồ chuyển hóa từ tinh bột đến ethyl acetate",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Sơ đồ chuyển hóa: (C6H10O5)n →(1) C6H12O6 →(2) C2H5OH →(3) CH3COOH →(4) CH3COOC2H5. Điều kiện: (1) H2O, H+ (hoặc enzyme); (2) enzyme (men rượu), 30 – 35 °C; (3) O2, men giấm; (4) C2H5OH, H2SO4 đặc, đun nóng (cho H = 1; C = 12; O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Giai đoạn (3) là phản ứng oxi hóa ethanol thành acetic acid nhờ men giấm (lên men giấm).",
      "Giai đoạn (2) cần có mặt oxygen của không khí để xảy ra.",
      "Giai đoạn (4) là phản ứng thuận nghịch, H2SO4 đặc đóng vai trò xúc tác và hút nước.",
      "Từ 162 kg tinh bột, với hiệu suất các giai đoạn (1), (2), (3) lần lượt là 90%, 80% và 50%, thu được 86,4 kg acetic acid."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhớ điều kiện của lên men rượu (kị khí) và lên men giấm (cần O2); tính số mol qua từng giai đoạn: 1 glucose cho 2 ethanol, 1 ethanol cho 1 acetic acid.",
    "explanation": "Bước 1: Sơ đồ: 1 mắt xích C6H10O5 → 1 glucose → 2 C2H5OH + 2 CO2 → 2 CH3COOH. n(mắt xích) = 162/162 = 1 kmol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì C2H5OH + O2 → CH3COOH + H2O với xúc tác men giấm là phản ứng oxi hóa không hoàn toàn ethanol.\nÝ b) SAI vì lên men rượu glucose xảy ra trong điều kiện kị khí nhờ enzyme, không cần oxygen.\nÝ c) ĐÚNG vì phản ứng este hóa CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O thuận nghịch; H2SO4 đặc xúc tác và hút nước.\nÝ d) SAI vì n(glucose) = 1 × 0,9 = 0,9 kmol; n(C2H5OH) = 0,9 × 2 × 0,8 = 1,44 kmol; n(CH3COOH) = 1,44 × 0,5 = 0,72 kmol; m = 0,72 × 60 = 43,2 kg (giá trị 86,4 kg là khi quên nhân hiệu suất 50% của giai đoạn (3)).\nMẹo: Với chuỗi nhiều giai đoạn, nhân lần lượt hiệu suất và chú ý hệ số: 1 glucose tạo 2 ethanol."
  },
  {
    "id": "C12X_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định ester C4H6O2 và chuỗi chuyển hóa thành polymer",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Ester X mạch hở có công thức phân tử C4H6O2. Thủy phân X trong dung dịch NaOH đun nóng thu được muối Y và chất hữu cơ Z; Z tham gia phản ứng tráng bạc còn Y thì không tham gia phản ứng tráng bạc (cho H = 1; C = 12; O = 16; Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "X là vinyl acetate CH3COOCH=CH2.",
      "Z là CH3CHO và 1 mol Z tráng bạc hoàn toàn thu được 2 mol Ag.",
      "Polymer tạo ra từ X là sản phẩm của phản ứng trùng ngưng.",
      "Thủy phân hoàn toàn 8,6 g X trong NaOH dư, cho toàn bộ Z tráng bạc hoàn toàn thu được 21,6 g Ag."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Liệt kê các ester C4H6O2 mạch hở rồi loại dần bằng hai dữ kiện: muối Y không tráng bạc (không phải HCOONa) và Z tráng bạc (là aldehyde).",
    "explanation": "Bước 1: Các ester C4H6O2 mạch hở: HCOOCH2CH=CH2, HCOOCH=CHCH3, HCOOC(CH3)=CH2, CH3COOCH=CH2, CH2=CHCOOCH3. Y không tráng bạc nên loại các ester của formic acid (cho HCOONa); CH2=CHCOOCH3 cho CH3OH (không tráng bạc) nên loại. Chỉ còn CH3COOCH=CH2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì CH3COOCH=CH2 + NaOH → CH3COONa (Y) + CH3CHO (Z).\nÝ b) ĐÚNG vì Z là acetaldehyde; CH3CHO + 2[Ag(NH3)2]OH → CH3COONH4 + 2Ag + 3NH3 + H2O nên 1 mol Z cho 2 mol Ag.\nÝ c) SAI vì X có liên kết đôi C=C nên tham gia trùng hợp tạo poly(vinyl acetate) (–CH2–CH(OCOCH3)–)n, không giải phóng phân tử nhỏ.\nÝ d) ĐÚNG vì n(X) = 8,6/86 = 0,1 mol; n(Z) = 0,1 mol; n(Ag) = 0,2 mol; m = 0,2 × 108 = 21,6 g.\nMẹo: Ester của enol (nhóm –OCH=CH2) khi thủy phân cho aldehyde hoặc ketone chứ không cho ancol."
  },
  {
    "id": "C12X_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Điều chế acetic acid từ ethylene qua hai giai đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Acetic acid được điều chế từ ethylene theo sơ đồ: C2H4 + H2O → C2H5OH (xúc tác H3PO4, hiệu suất 60%); C2H5OH + O2 → CH3COOH + H2O (men giấm, hiệu suất 80%). Từ 280 kg ethylene thu được bao nhiêu kg acetic acid? (Cho H = 1; C = 12; O = 16; làm tròn đến hàng đơn vị.)",
    "answer": "288",
    "hint": "Mỗi phân tử ethylene cho một phân tử ethanol rồi một phân tử acetic acid (tỉ lệ 1 : 1 : 1); nhân hai hiệu suất với số mol ethylene.",
    "explanation": "Bước 1: Sơ đồ C2H4 → C2H5OH → CH3COOH (tỉ lệ 1 : 1 : 1). n(C2H4) = 280/28 = 10 kmol.\nBước 2: Hiệu suất chung = 60% × 80% = 48% nên n(CH3COOH) = 10 × 0,48 = 4,8 kmol.\nBước 3: m(CH3COOH) = 4,8 × 60 = 288 kg.\nKiểm tra: sau giai đoạn 1 thu 6 kmol ethanol (276 kg); sau giai đoạn 2 thu 6 × 0,8 = 4,8 kmol acetic acid = 288 kg, trùng khớp.\nLỗi thường gặp: dùng khối lượng ethylene (280) nhân với 60 và 80% mà không đổi sang số mol, hoặc dùng M(acetic acid) = 46.\nĐáp số: 288"
  },
  {
    "id": "C12X_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định ester từ phản ứng đốt cháy và xà phòng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 7,4 g ester X (đơn chức, mạch hở) thu được 6,72 L khí CO2 (đktc) và 5,4 g H2O. Cho 7,4 g X tác dụng vừa đủ với dung dịch NaOH thu được 6,8 g muối và m gam ancol. Giá trị của m là bao nhiêu? (Cho H = 1; C = 12; O = 16; Na = 23; làm tròn đến hàng phần mười.)",
    "answer": "4,6",
    "hint": "Từ số mol CO2 và H2O xác định ester no, đơn chức; tìm số mol X rồi số mol NaOH, sau đó áp dụng bảo toàn khối lượng cho phản ứng xà phòng hóa.",
    "explanation": "Bước 1: n(CO2) = 6,72/22,4 = 0,3 mol; n(H2O) = 5,4/18 = 0,3 mol. Vì n(CO2) = n(H2O) nên X là ester no, đơn chức, mạch hở CnH2nO2. Từ (14n + 32).x = 7,4 và n.x = 0,3 ta có 4,2 + 32x = 7,4 nên x = 0,1 mol, n = 3: X là C3H6O2.\nBước 2: Phản ứng RCOOR' + NaOH → RCOONa + R'OH; n(NaOH) = n(X) = 0,1 mol, m(NaOH) = 4 g.\nBước 3: Bảo toàn khối lượng: m(ancol) = 7,4 + 4 − 6,8 = 4,6 g.\nKiểm tra: muối 6,8 g ứng với 0,1 mol, M = 68 là HCOONa nên X là HCOOC2H5 và ancol là C2H5OH (M = 46), 0,1 × 46 = 4,6 g.\nLỗi thường gặp: quên tính khối lượng NaOH (chỉ lấy 7,4 − 6,8 = 0,6 g), hoặc xác định sai công thức ester do không để ý n(CO2) = n(H2O).\nĐáp số: 4,6"
  },
  {
    "id": "C12X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy điện hóa và phản ứng giữa kim loại với dung dịch muối",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho bảng thế điện cực chuẩn ở 25 °C: E°(Mg²⁺/Mg) = -2,37 V; E°(Zn²⁺/Zn) = -0,76 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe³⁺/Fe²⁺) = +0,77 V; E°(Ag⁺/Ag) = +0,80 V. Một nhóm học sinh dùng bảng này để dự đoán và kiểm tra kết quả các thí nghiệm giữa kim loại với dung dịch muối (Zn = 65, Cu = 64, Fe = 56, Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong các cặp ở bảng, Mg là kim loại có tính khử mạnh nhất và ion Ag⁺ là dạng oxi hóa mạnh nhất.",
      "Kim loại Cu khử được ion Fe²⁺ trong dung dịch FeSO₄ tạo ra kim loại Fe.",
      "Nhúng thanh Zn dư vào 200 mL dung dịch CuSO₄ 0,5M; khi phản ứng kết thúc (Cu bám hết vào thanh), khối lượng thanh Zn giảm 0,1 g.",
      "Cu tan được trong dung dịch FeCl₃; để hòa tan hết 6,4 g Cu cần tối thiểu 0,1 mol Fe³⁺."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Đối chiếu E° để xác định chiều phản ứng; với ý tính toán, viết phương trình ion thu gọn rồi so sánh số mol và độ chênh lệch khối lượng mol.",
    "explanation": "Bước 1: Kiến thức nền: cặp oxi hóa khử có E° càng âm thì dạng khử càng mạnh, E° càng dương thì dạng oxi hóa càng mạnh. Phản ứng xảy ra theo quy tắc: chất oxi hóa mạnh + chất khử mạnh → chất oxi hóa yếu hơn + chất khử yếu hơn.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì E°(Mg²⁺/Mg) = -2,37 V thấp nhất nên Mg khử mạnh nhất; E°(Ag⁺/Ag) = +0,80 V cao nhất (cao hơn cả Fe³⁺/Fe²⁺ = +0,77 V) nên Ag⁺ oxi hóa mạnh nhất.\nÝ b) SAI vì E°(Cu²⁺/Cu) = +0,34 V lớn hơn E°(Fe²⁺/Fe) = -0,44 V, tức Cu²⁺ oxi hóa mạnh hơn Fe²⁺ và Fe khử mạnh hơn Cu. Phản ứng đúng là Fe + Cu²⁺ → Fe²⁺ + Cu, Cu không khử được Fe²⁺.\nÝ c) ĐÚNG vì n(Cu²⁺) = 0,2 × 0,5 = 0,1 mol; Zn + Cu²⁺ → Zn²⁺ + Cu. Mỗi mol phản ứng thanh mất 65 g Zn nhưng nhận 64 g Cu nên giảm 1 g; với 0,1 mol thanh giảm 0,1 g (Zn dư nên Cu²⁺ phản ứng hết).\nÝ d) SAI vì E°(Fe³⁺/Fe²⁺) = +0,77 V > E°(Cu²⁺/Cu) nên xảy ra Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺. n(Cu) = 6,4/64 = 0,1 mol cần 2 × 0,1 = 0,2 mol Fe³⁺, không phải 0,1 mol.\nMẹo: với bài biến thiên khối lượng thanh kim loại, lấy hiệu khối lượng mol của kim loại tan và kim loại bám, nhân với số mol phản ứng; với tỉ lệ mol luôn cân bằng electron trước."
  },
  {
    "id": "C12X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thứ tự phản ứng của Fe với dung dịch chứa Ag⁺ và Cu²⁺",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Dung dịch X chứa đồng thời 0,1 mol AgNO₃ và 0,1 mol Cu(NO₃)₂. Cho từ từ bột Fe vào X, khuấy đều để các phản ứng xảy ra hoàn toàn. Biết E°(Ag⁺/Ag) = +0,80 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe²⁺/Fe) = -0,44 V (Fe = 56, Cu = 64, Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ag⁺ có tính oxi hóa mạnh hơn Cu²⁺ nên bị Fe khử trước.",
      "Để khử hết toàn bộ Ag⁺ trong X cần tối thiểu 5,6 g Fe.",
      "Khi dùng 0,15 mol Fe, thu được 17,2 g chất rắn gồm Ag và Cu, trong dung dịch chỉ còn muối của Fe²⁺.",
      "Khi dùng 0,2 mol Fe, khối lượng chất rắn thu được sau phản ứng là 20,0 g."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Xác định thứ tự khử của các cation theo E°, sau đó theo dõi lần lượt lượng Fe tiêu hao ở từng giai đoạn và chú ý Fe có thể còn dư.",
    "explanation": "Bước 1: Chất oxi hóa mạnh nhất phản ứng trước với chất khử. Thứ tự: (1) Fe + 2Ag⁺ → Fe²⁺ + 2Ag; (2) Fe + Cu²⁺ → Fe²⁺ + Cu.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì E°(Ag⁺/Ag) = +0,80 V lớn hơn E°(Cu²⁺/Cu) = +0,34 V nên Ag⁺ oxi hóa mạnh hơn và bị khử trước.\nÝ b) SAI vì n(Fe) cần = 0,1/2 = 0,05 mol, tức 0,05 × 56 = 2,8 g Fe (không phải 5,6 g; 5,6 g là kết quả khi quên tỉ lệ 1 Fe : 2 Ag⁺).\nÝ c) ĐÚNG vì 0,05 mol Fe khử hết 0,1 mol Ag⁺ cho 10,8 g Ag; 0,1 mol Fe còn lại khử vừa hết 0,1 mol Cu²⁺ cho 6,4 g Cu. Chất rắn nặng 10,8 + 6,4 = 17,2 g; dung dịch chỉ còn Fe(NO₃)₂ (0,15 mol).\nÝ d) ĐÚNG vì với 0,2 mol Fe thì Fe dư 0,2 - 0,15 = 0,05 mol (2,8 g). Fe không phản ứng với Fe²⁺ nên chất rắn gồm Ag, Cu và Fe dư: 17,2 + 2,8 = 20,0 g.\nMẹo: luôn lập bảng theo từng giai đoạn: chất khử dùng bao nhiêu, chất oxi hóa nào hết trước, rồi mới cộng khối lượng chất rắn."
  },
  {
    "id": "C12X_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Biến thiên khối lượng thanh Zn trong dung dịch hai muối",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Nhúng một thanh Zn nặng 20,00 g vào 500 mL dung dịch chứa CuSO₄ 0,1M và FeSO₄ 0,2M. Sau khi các phản ứng xảy ra hoàn toàn (Zn còn dư; Cu và Fe sinh ra bám hết vào thanh Zn), lấy thanh kim loại ra, rửa sạch, làm khô và cân. Khối lượng thanh kim loại lúc này là bao nhiêu gam? (Zn = 65, Fe = 56, Cu = 64; làm tròn đến hàng phần trăm)",
    "answer": "19,05",
    "hint": "Zn khử được cả Cu²⁺ lẫn Fe²⁺; tính độ chênh lệch khối lượng cho mỗi mol phản ứng ở từng cặp rồi cộng lại.",
    "explanation": "Bước 1: Zn có E° = -0,76 V thấp hơn cả Cu²⁺/Cu (+0,34 V) và Fe²⁺/Fe (-0,44 V) nên khử được cả hai ion: Zn + Cu²⁺ → Zn²⁺ + Cu và Zn + Fe²⁺ → Zn²⁺ + Fe. Zn dư nên cả hai ion đều bị khử hết.\nBước 2: n(Cu²⁺) = 0,5 × 0,1 = 0,05 mol; n(Fe²⁺) = 0,5 × 0,2 = 0,1 mol. Độ biến thiên khối lượng thanh: với Cu là 64 - 65 = -1 g/mol; với Fe là 56 - 65 = -9 g/mol.\nBước 3: Δm = 0,05 × (-1) + 0,1 × (-9) = -0,05 - 0,90 = -0,95 g. Khối lượng thanh sau phản ứng = 20,00 - 0,95 = 19,05 g.\nKiểm tra: Zn đã tan là 0,15 mol = 9,75 g < 20 g nên giả thiết Zn dư thỏa mãn; kim loại bám vào: 0,05 × 64 + 0,1 × 56 = 3,2 + 5,6 = 8,8 g; 20 - 9,75 + 8,8 = 19,05 g.\nLỗi thường gặp: chỉ tính phản ứng với Cu²⁺ mà quên Fe²⁺ cũng bị Zn khử, hoặc dùng sai dấu (cho rằng khối lượng thanh tăng).\nĐáp số: 19,05"
  },
  {
    "id": "C12X_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Mg và Zn tác dụng với dung dịch hỗn hợp Cu(NO₃)₂ và AgNO₃",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho 3,6 g Mg và 6,5 g Zn vào 250 mL dung dịch X gồm Cu(NO₃)₂ 0,4M và AgNO₃ 0,2M. Sau khi các phản ứng xảy ra hoàn toàn thu được m gam chất rắn Y. Giá trị của m là bao nhiêu? (Mg = 24, Zn = 65, Cu = 64, Ag = 108; làm tròn đến hàng phần mười)",
    "answer": "18,9",
    "hint": "So sánh tổng số mol electron Mg có thể nhường với tổng số mol electron mà Ag⁺ và Cu²⁺ có thể nhận để biết Zn có tham gia phản ứng hay không.",
    "explanation": "Bước 1: Tính số mol: n(Mg) = 3,6/24 = 0,15 mol; n(Zn) = 6,5/65 = 0,1 mol; n(Cu²⁺) = 0,25 × 0,4 = 0,1 mol; n(Ag⁺) = 0,25 × 0,2 = 0,05 mol. Thứ tự khử: Mg > Zn về tính khử; Ag⁺ > Cu²⁺ về tính oxi hóa.\nBước 2: Số mol electron cần để khử hết các cation: 0,05 × 1 + 0,1 × 2 = 0,25 mol. Mg có thể nhường 0,15 × 2 = 0,30 mol > 0,25 mol nên Mg đủ khử hết cả Ag⁺ lẫn Cu²⁺, Zn không phản ứng.\nBước 3: Mg phản ứng: 0,25/2 = 0,125 mol, còn dư 0,025 mol (0,6 g). Chất rắn Y gồm Ag 0,05 mol (5,4 g), Cu 0,1 mol (6,4 g), Mg dư 0,6 g và Zn nguyên vẹn 6,5 g. m = 5,4 + 6,4 + 0,6 + 6,5 = 18,9 g.\nKiểm tra: Zn không bị hòa tan nên không có Zn²⁺ sinh ra; khối lượng kim loại ban đầu 10,1 g cộng thêm 5,4 + 6,4 trừ đi Mg đã tan 3,0 g cho 18,9 g.\nLỗi thường gặp: cho rằng Zn cũng phản ứng với Cu²⁺ hoặc quên cộng Zn chưa phản ứng và Mg dư vào khối lượng chất rắn.\nĐáp số: 18,9"
  },
  {
    "id": "C12X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Pin Galvani Zn–Cu: quá trình điện cực và biến đổi nồng độ ion",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một pin Galvani gồm điện cực Zn nhúng trong 100 mL dung dịch ZnSO₄ 1,0M và điện cực Cu nhúng trong 100 mL dung dịch CuSO₄ 1,0M; hai dung dịch được nối với nhau bằng cầu muối chứa dung dịch KNO₃ bão hòa. Biết E°(Zn²⁺/Zn) = -0,76 V; E°(Cu²⁺/Cu) = +0,34 V. Cho pin hoạt động đến khi khối lượng thanh Zn giảm 0,65 g (thể tích mỗi dung dịch không đổi; Zn = 65, Cu = 64). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Zn là cực âm (anode), electron chuyển từ điện cực Zn sang điện cực Cu qua dây dẫn và suất điện động chuẩn của pin là 1,10 V.",
      "Trong cầu muối, ion K⁺ di chuyển về phía bán pin Zn để trung hòa điện tích dương của Zn²⁺ mới sinh ra.",
      "Khi thanh Zn giảm 0,65 g thì khối lượng thanh Cu tăng thêm 0,64 g.",
      "Khi đó nồng độ Cu²⁺ trong bán pin Cu giảm xuống còn 0,09M."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhớ rằng anode xảy ra sự oxi hóa; ion dương trong cầu muối chạy về phía cathode, ion âm chạy về phía anode. Tính số mol Zn tan để suy ra các đại lượng còn lại.",
    "explanation": "Bước 1: Pin Galvani: cực âm (anode) xảy ra sự oxi hóa, cực dương (cathode) xảy ra sự khử; E°pin = E°(cực dương) - E°(cực âm). Cầu muối giữ cho dung dịch trung hòa điện: anion di chuyển về phía anode, cation di chuyển về phía cathode.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Zn bị oxi hóa (Zn → Zn²⁺ + 2e) nên là cực âm, electron chạy từ Zn sang Cu; E°pin = 0,34 - (-0,76) = 1,10 V.\nÝ b) SAI vì bán pin Zn tích tụ thêm điện tích dương nên anion NO₃⁻ di chuyển về bán pin Zn; còn K⁺ di chuyển về bán pin Cu, nơi Cu²⁺ bị mất đi.\nÝ c) ĐÚNG vì n(Zn) = 0,65/65 = 0,01 mol, cùng nhường 0,02 mol electron nên có 0,01 mol Cu bám vào cực Cu: 0,01 × 64 = 0,64 g.\nÝ d) SAI vì n(Cu²⁺) ban đầu = 0,1 × 1,0 = 0,1 mol, sau đó còn 0,1 - 0,01 = 0,09 mol trong 0,1 L nên nồng độ là 0,9M (còn [Zn²⁺] tăng lên 1,1M).\nMẹo: trong pin Zn–Cu, mỗi mol Zn tan thì có 1 mol Cu bám; lưu ý đổi số mol sang nồng độ bằng cách chia cho thể tích bán pin."
  },
  {
    "id": "C12X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Pin Zn–Ag: điện lượng, thời gian hoạt động và khối lượng điện cực",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Pin Galvani Zn–Ag ở điều kiện chuẩn gồm điện cực Zn nhúng trong dung dịch Zn²⁺ 1M và điện cực Ag nhúng trong dung dịch Ag⁺ 1M. Biết E°(Zn²⁺/Zn) = -0,76 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Ag⁺/Ag) = +0,80 V; hằng số Faraday F = 96 500 C/mol (Zn = 65, Ag = 108). Pin phát ra dòng điện không đổi 0,10 A và ngừng hoạt động khi khối lượng điện cực Zn đã giảm 1,30 g. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phản ứng xảy ra trong pin là Zn + 2Ag⁺ → Zn²⁺ + 2Ag và suất điện động chuẩn của pin là 1,56 V.",
      "Khối lượng điện cực Ag tăng thêm 2,16 g.",
      "Thời gian pin hoạt động là 3860 giây.",
      "Nếu thay điện cực Ag bằng điện cực Cu (cùng điều kiện chuẩn) thì suất điện động chuẩn của pin giảm 0,46 V."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính số mol electron từ lượng Zn tan (mỗi Zn nhường 2 electron), sau đó dùng Q = n·F để suy ra khối lượng Ag bám và thời gian với Q = I·t.",
    "explanation": "Bước 1: Cực âm là Zn (E° thấp hơn), cực dương là Ag. Phản ứng: Zn + 2Ag⁺ → Zn²⁺ + 2Ag; E°pin = 0,80 - (-0,76) = 1,56 V. Số mol electron trao đổi: n(e) = 2 × n(Zn); điện lượng Q = n(e) × F = I × t.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Zn bị oxi hóa nhường electron cho Ag⁺ và E°pin = 1,56 V.\nÝ b) SAI vì n(Zn) = 1,30/65 = 0,02 mol → n(e) = 0,04 mol → n(Ag) = 0,04 mol → m(Ag) = 0,04 × 108 = 4,32 g (2,16 g là kết quả sai khi quên hệ số 2 trong phương trình).\nÝ c) SAI vì Q = 0,04 × 96 500 = 3860 C; t = Q/I = 3860/0,10 = 38 600 giây (khoảng 10,7 giờ), không phải 3860 giây.\nÝ d) ĐÚNG vì pin Zn–Cu có E°pin = 0,34 - (-0,76) = 1,10 V; độ giảm so với pin Zn–Ag là 1,56 - 1,10 = 0,46 V.\nMẹo: hệ số 2 ở Ag⁺ và đơn vị thời gian (giây) là hai chỗ dễ sai nhất trong bài pin kết hợp định luật Faraday."
  },
  {
    "id": "C12X_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính suất điện động chuẩn từ số liệu thực nghiệm của các pin",
    "category": "application",
    "difficulty": "easy",
    "type": "short",
    "question": "Ghép các điện cực chuẩn thành pin Galvani, đo được suất điện động chuẩn của pin Zn–Cu là 1,10 V và của pin Fe–Cu là 0,78 V (ở cả hai pin, Cu là cực dương). Suất điện động chuẩn của pin Zn–Fe (Zn là cực âm, Fe là cực dương) bằng bao nhiêu vôn? (làm tròn đến hàng phần trăm)",
    "answer": "0,32",
    "hint": "Viết biểu thức E°pin = E°(cực dương) - E°(cực âm) cho từng pin rồi trừ hai phương trình để loại E° của đồng.",
    "explanation": "Bước 1: Công thức: E°pin = E°(cực dương) - E°(cực âm). Với pin Zn–Cu: E°(Cu) - E°(Zn) = 1,10. Với pin Fe–Cu: E°(Cu) - E°(Fe) = 0,78. Pin cần tìm: E°pin(Zn–Fe) = E°(Fe) - E°(Zn).\nBước 2: Lấy phương trình thứ nhất trừ phương trình thứ hai: [E°(Cu) - E°(Zn)] - [E°(Cu) - E°(Fe)] = 1,10 - 0,78, tức E°(Fe) - E°(Zn) = 0,32 V; E°(Cu) bị triệt tiêu nên không cần biết giá trị của nó.\nBước 3: Vậy suất điện động chuẩn của pin Zn–Fe là 0,32 V.\nKiểm tra: với số liệu tra bảng E°(Zn²⁺/Zn) = -0,76 V và E°(Fe²⁺/Fe) = -0,44 V thì E°pin = -0,44 - (-0,76) = 0,32 V, trùng khớp.\nLỗi thường gặp: cộng hai suất điện động (1,10 + 0,78 = 1,88 V) thay vì trừ, hoặc đảo vai trò cực âm và cực dương làm ra kết quả âm.\nĐáp số: 0,32"
  },
  {
    "id": "C12X_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Pin Zn–Cu: điện lượng và độ lệch khối lượng hai điện cực",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một pin Zn–Cu gồm thanh Zn nặng 30,00 g nhúng trong dung dịch ZnSO₄ dư và thanh Cu nặng 20,00 g nhúng trong dung dịch CuSO₄ dư. Pin phát ra dòng điện không đổi 0,965 A trong 5,0 giờ rồi ngừng hoạt động. Tính hiệu số m(Cu) - m(Zn) của khối lượng hai thanh kim loại sau khi pin ngừng hoạt động, theo gam. (F = 96 500 C/mol; Zn = 65, Cu = 64; coi toàn bộ Cu sinh ra bám vào thanh Cu; làm tròn đến hàng phần trăm)",
    "answer": "1,61",
    "hint": "Đổi thời gian ra giây, tính điện lượng và số mol electron; mỗi mol Zn tan nhường 2 mol electron và tương ứng 1 mol Cu bám vào.",
    "explanation": "Bước 1: Điện lượng Q = I × t = 0,965 × (5,0 × 3600) = 0,965 × 18 000 = 17 370 C. Số mol electron: n(e) = Q/F = 17 370/96 500 = 0,18 mol.\nBước 2: Ở cực âm Zn → Zn²⁺ + 2e nên n(Zn tan) = 0,18/2 = 0,09 mol, khối lượng Zn giảm 0,09 × 65 = 5,85 g. Ở cực dương Cu²⁺ + 2e → Cu nên n(Cu bám) = 0,09 mol, khối lượng Cu tăng 0,09 × 64 = 5,76 g.\nBước 3: m(Zn) = 30,00 - 5,85 = 24,15 g; m(Cu) = 20,00 + 5,76 = 25,76 g. Hiệu số m(Cu) - m(Zn) = 25,76 - 24,15 = 1,61 g.\nKiểm tra: dung dịch ZnSO₄, CuSO₄ dư và thanh Zn còn 24,15 g > 0 nên giả thiết pin chưa ngừng vì hết điện cực là hợp lí.\nLỗi thường gặp: quên đổi giờ ra giây (dùng t = 5 thay vì 18 000 s), hoặc tính hiệu m(Zn) - m(Cu) làm ra dấu âm.\nĐáp số: 1,61"
  },
  {
    "id": "C12X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch hỗn hợp CuSO₄ và NaCl có màng ngăn",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Điện phân 500 mL dung dịch X chứa 0,10 mol CuSO₄ và 0,15 mol NaCl bằng dòng điện một chiều không đổi, điện cực trơ, có màng ngăn xốp. Giả sử hiệu suất 100%, khí sinh ra không tan trong dung dịch, nước không bay hơi và thể tích dung dịch không đổi (Cu = 64, Cl = 35,5, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở anode, ion Cl⁻ bị oxi hóa trước nước; khi Cl⁻ hết, nước mới bị oxi hóa giải phóng O₂.",
      "Ngay khi Cl⁻ vừa bị oxi hóa hết, ở catode đã bắt đầu có khí H₂ thoát ra.",
      "Khi Cu²⁺ vừa bị điện phân hết thì khối lượng dung dịch đã giảm 12,125 g.",
      "Ngay khi Cu²⁺ vừa bị điện phân hết, dung dịch có pH = 0,7."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Theo dõi số mol electron: Cl⁻ cho 0,15 mol electron, Cu²⁺ cần 0,2 mol electron để hết; phần electron còn lại ở anode do nước nhường.",
    "explanation": "Bước 1: Catode (khử): Cu²⁺ + 2e → Cu, sau khi Cu²⁺ hết mới đến H₂O. Anode (oxi hóa): 2Cl⁻ → Cl₂ + 2e, khi Cl⁻ hết thì 2H₂O → O₂ + 4H⁺ + 4e. Khi Cu²⁺ vừa hết, n(e) trao đổi = 2 × 0,10 = 0,20 mol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Cl⁻ dễ bị oxi hóa hơn H₂O ở anode nên Cl₂ thoát ra trước, sau đó mới có O₂.\nÝ b) SAI vì khi Cl⁻ hết thì mới trao đổi 0,15 mol electron, lúc đó ở catode Cu²⁺ mới bị khử 0,075 mol và còn dư 0,025 mol nên chưa có khí H₂.\nÝ c) ĐÚNG vì ở catode thu 0,10 mol Cu (6,4 g); ở anode: Cl₂ 0,075 mol (5,325 g) và O₂ với (0,20 - 0,15)/4 = 0,0125 mol (0,4 g). Khối lượng dung dịch giảm 6,4 + 5,325 + 0,4 = 12,125 g.\nÝ d) SAI vì n(H⁺) = 4 × 0,0125 = 0,05 mol, [H⁺] = 0,05/0,5 = 0,1M nên pH = 1 (không phải 0,7; giá trị 0,7 ứng với [H⁺] = 0,2M khi lấy nhầm thể tích 250 mL).\nMẹo: cân bằng điện tích dung dịch cuối (Na⁺ 0,15 mol + H⁺ 0,05 mol = 2 × SO₄²⁻ 0,10 mol) để kiểm tra nhanh số mol H⁺."
  },
  {
    "id": "C12X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch NaCl không màng ngăn (sản xuất nước Javel)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Điện phân 1,0 L dung dịch NaCl 0,5M (điện cực trơ, không có màng ngăn, khuấy trộn đều để sản phẩm ở hai điện cực tác dụng hết với nhau) bằng dòng điện không đổi 9,65 A trong 2000 giây, hiệu suất 100% (F = 96 500 C/mol; Na = 23, Cl = 35,5, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cl₂ sinh ra ở anode tác dụng với NaOH sinh ra ở catode tạo thành NaCl và NaClO.",
      "Sản phẩm cuối cùng thu được trong dung dịch là NaOH và có khí Cl₂ thoát ra ở anode.",
      "Khối lượng NaClO tạo thành sau 2000 giây là 14,9 g.",
      "Sau 2000 giây, trong dung dịch còn lại 0,4 mol NaCl."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Viết phương trình điện phân có màng ngăn rồi cộng với phản ứng Cl₂ + 2NaOH; từ đó tìm phương trình tổng và tính theo số mol electron.",
    "explanation": "Bước 1: Số mol electron: n(e) = I·t/F = 9,65 × 2000/96 500 = 0,2 mol. Điện phân có màng ngăn: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂. Không có màng ngăn thì Cl₂ + 2NaOH → NaCl + NaClO + H₂O; cộng lại được phương trình tổng: NaCl + H₂O → NaClO + H₂ (2 electron).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi không có màng ngăn Cl₂ ở anode gặp NaOH ở catode (được khuấy trộn) tạo nước Javel gồm NaCl và NaClO.\nÝ b) SAI vì NaOH bị Cl₂ trung hòa hết nên sản phẩm cuối là NaClO (và NaCl dư), khí thoát ra chủ yếu là H₂, không có Cl₂ thoát ra.\nÝ c) SAI vì 0,2 mol electron ứng với 0,1 mol NaClO, khối lượng 0,1 × 74,5 = 7,45 g (14,9 g là giá trị gấp đôi do quên hệ số 2 electron).\nÝ d) ĐÚNG vì NaCl bị tiêu hao theo phương trình tổng là 0,1 mol, còn lại 0,5 - 0,1 = 0,4 mol NaCl; đồng thời thoát ra 0,1 mol H₂.\nMẹo: nhớ có màng ngăn thì thu NaOH, Cl₂, H₂; không màng ngăn thì thu nước Javel và H₂; phương trình tổng quy về 2 electron cho 1 NaClO."
  },
  {
    "id": "C12X_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch NaCl có hiệu suất và trung hòa dung dịch sau điện phân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Điện phân 500 mL dung dịch NaCl (điện cực trơ, có màng ngăn, NaCl còn dư) bằng dòng điện không đổi 5,0 A trong 1930 giây với hiệu suất điện phân 80%. Dung dịch thu được sau điện phân được trung hòa vừa đủ bởi V mL dung dịch H₂SO₄ 0,25M. Giá trị của V là bao nhiêu? (F = 96 500 C/mol; làm tròn đến hàng đơn vị)",
    "answer": "160",
    "hint": "Tính điện lượng và số mol electron lí thuyết, nhân với hiệu suất; ở catode mỗi mol electron tạo ra 1 mol OH⁻ rồi dùng tỉ lệ H⁺ : OH⁻.",
    "explanation": "Bước 1: Điện phân có màng ngăn: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂. Ở catode 2H₂O + 2e → H₂ + 2OH⁻ nên n(OH⁻) = n(e) thực tế. Điện lượng lí thuyết Q = I·t = 5,0 × 1930 = 9650 C.\nBước 2: n(e) lí thuyết = 9650/96 500 = 0,10 mol; do hiệu suất 80% nên n(e) thực tế = 0,10 × 0,8 = 0,08 mol. Do đó n(NaOH) = 0,08 mol.\nBước 3: Trung hòa: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O nên n(H₂SO₄) = 0,08/2 = 0,04 mol. Thể tích V = 0,04/0,25 = 0,16 L = 160 mL.\nKiểm tra: 160 mL dung dịch H₂SO₄ 0,25M chứa 0,04 mol H₂SO₄, tức 0,08 mol H⁺ đúng bằng 0,08 mol OH⁻.\nLỗi thường gặp: quên nhân hiệu suất, hoặc quên H₂SO₄ là acid hai nấc (cho 2 H⁺) nên tính ra 320 mL.\nĐáp số: 160"
  },
  {
    "id": "C12X_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân hỗn hợp Cu(NO₃)₂ và NaCl: độ giảm khối lượng dung dịch",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Điện phân 200 mL dung dịch X gồm Cu(NO₃)₂ 0,4M và NaCl 0,3M (điện cực trơ, có màng ngăn) bằng dòng điện không đổi 9,65 A trong 2000 giây, hiệu suất 100%, bỏ qua sự hòa tan khí và sự bay hơi nước. Độ giảm khối lượng của dung dịch sau điện phân so với ban đầu là bao nhiêu gam? (F = 96 500 C/mol; Cu = 64, Cl = 35,5, O = 16, H = 1; làm tròn đến hàng phần trăm)",
    "answer": "8,41",
    "hint": "Xác định số mol electron, rồi chia từng giai đoạn: ở anode Cl⁻ trước, nước sau; ở catode Cu²⁺ trước, nước sau. Cộng khối lượng mọi chất rời khỏi dung dịch.",
    "explanation": "Bước 1: n(e) = I·t/F = 9,65 × 2000/96 500 = 0,20 mol. n(Cu²⁺) = 0,08 mol; n(Cl⁻) = 0,06 mol.\nBước 2: Catode: Cu²⁺ nhận 2 × 0,08 = 0,16 mol electron nên Cu²⁺ hết, thu 0,08 mol Cu; 0,04 mol electron còn lại khử nước tạo 0,02 mol H₂. Anode: Cl⁻ nhường 0,06 mol electron tạo 0,03 mol Cl₂; 0,20 - 0,06 = 0,14 mol electron còn lại oxi hóa nước tạo 0,14/4 = 0,035 mol O₂.\nBước 3: Khối lượng giảm = m(Cu) + m(H₂) + m(Cl₂) + m(O₂) = 0,08 × 64 + 0,02 × 2 + 0,03 × 71 + 0,035 × 32 = 5,12 + 0,04 + 2,13 + 1,12 = 8,41 g.\nKiểm tra: tổng electron ở catode 0,16 + 0,04 = 0,20 mol bằng ở anode 0,06 + 0,14 = 0,20 mol.\nLỗi thường gặp: dừng điện phân ở khi Cu²⁺ hết mà quên rằng electron còn thừa tiếp tục khử nước ở catode (có khí H₂), hoặc bỏ sót khối lượng O₂.\nĐáp số: 8,41"
  },
  {
    "id": "C12X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Sản xuất nhôm bằng điện phân nóng chảy Al₂O₃ trong cryolite",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong công nghiệp, nhôm được sản xuất bằng cách điện phân nóng chảy Al₂O₃ tinh khiết (tách từ quặng boxit) hòa tan trong cryolite (Na₃AlF₆) nóng chảy ở khoảng 950 °C, với các điện cực bằng than chì; phương trình tổng quát là 2Al₂O₃ → 4Al + 3O₂ (Al = 27, O = 16, C = 12). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cryolite làm giảm nhiệt độ nóng chảy của hỗn hợp, tăng độ dẫn điện và tạo lớp chất lỏng ngăn cản nhôm nóng chảy tiếp xúc với không khí.",
      "Có thể thu được nhôm bằng cách điện phân dung dịch AlCl₃ (điện cực trơ) vì ion Al³⁺ bị khử ở catode.",
      "Để sản xuất 1,0 tấn Al với hiệu suất 90%, cần dùng khoảng 1,70 tấn Al₂O₃ tinh khiết.",
      "Khi sản xuất 27 kg Al, nếu toàn bộ khí O₂ sinh ra làm cháy hết carbon của anode thành CO₂ thì khối lượng carbon bị tiêu hao là 9 kg."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ lại vai trò của cryolite và thứ tự khử ở catode trong dung dịch nước; với ý tính toán, đổi sang kmol và để ý hiệu suất làm tăng lượng nguyên liệu cần dùng.",
    "explanation": "Bước 1: Kiến thức nền: Al là kim loại mạnh nên chỉ điều chế bằng điện phân nóng chảy; catode (khử): Al³⁺ + 3e → Al; anode (oxi hóa): 2O²⁻ → O₂ + 4e, O₂ ở nhiệt độ cao đốt cháy dần anode than chì. Tỉ lệ: 2Al₂O₃ → 4Al + 3O₂.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cryolite hạ nhiệt độ nóng chảy của Al₂O₃ (từ khoảng 2050 °C xuống khoảng 950 °C), làm hỗn hợp nóng chảy dẫn điện tốt hơn và tạo lớp ngăn cách bảo vệ nhôm khỏi bị oxi hóa.\nÝ b) SAI vì trong dung dịch nước, H₂O bị khử ở catode (tạo H₂) trước Al³⁺ nên không thu được kim loại nhôm.\nÝ c) SAI vì 1,0 tấn Al ứng với 1/27 Mmol; cần 1/54 Mmol Al₂O₃ tức 102/54 = 1,889 tấn theo lí thuyết; với hiệu suất 90% cần 1,889/0,9 = 2,10 tấn, không phải 1,70 tấn (1,70 là kết quả sai khi nhân với 0,9 thay vì chia).\nÝ d) ĐÚNG vì 27 kg Al là 1 kmol Al, sinh ra 3/4 = 0,75 kmol O₂; C + O₂ → CO₂ nên tiêu hao 0,75 kmol C = 0,75 × 12 = 9 kg.\nMẹo: hiệu suất H < 100% thì khối lượng nguyên liệu = khối lượng lí thuyết chia cho H; khối lượng sản phẩm = khối lượng lí thuyết nhân với H."
  },
  {
    "id": "C12X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân nóng chảy CaCl₂ và so sánh với điện phân dung dịch",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Kim loại kiềm thổ như calcium (Ca) được điều chế bằng cách điện phân nóng chảy muối chloride của chúng. Người ta điện phân nóng chảy hoàn toàn 22,2 g CaCl₂ (điện cực trơ) bằng dòng điện không đổi 19,3 A, hiệu suất 100% (Ca = 40, Cl = 35,5; F = 96 500 C/mol). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở catode xảy ra quá trình khử Ca²⁺ + 2e → Ca; ở anode xảy ra quá trình oxi hóa 2Cl⁻ → Cl₂ + 2e.",
      "Cũng thu được kim loại Ca nếu điện phân dung dịch CaCl₂ (điện cực trơ) vì Ca²⁺ bị khử ở catode.",
      "Điện phân hoàn toàn 22,2 g CaCl₂ thu được 8,0 g Ca và 0,2 mol khí Cl₂.",
      "Thời gian để điện phân hoàn toàn lượng CaCl₂ trên là 1000 giây."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính số mol CaCl₂ rồi số mol electron (mỗi Ca²⁺ nhận 2 electron); thời gian suy ra từ Q = n(e)·F = I·t.",
    "explanation": "Bước 1: Điện phân nóng chảy CaCl₂: CaCl₂ → Ca + Cl₂ (catode: Ca²⁺ + 2e → Ca; anode: 2Cl⁻ → Cl₂ + 2e). M(CaCl₂) = 40 + 71 = 111 g/mol nên n(CaCl₂) = 22,2/111 = 0,2 mol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cation kim loại nhận electron ở catode (sự khử), anion chloride nhường electron ở anode (sự oxi hóa).\nÝ b) SAI vì trong dung dịch nước, nước bị khử ở catode trước Ca²⁺ (Ca có tính khử rất mạnh) nên chỉ thu H₂ và Ca(OH)₂, không thu được Ca.\nÝ c) ĐÚNG vì 0,2 mol CaCl₂ cho 0,2 mol Ca (0,2 × 40 = 8,0 g) và 0,2 mol Cl₂.\nÝ d) SAI vì n(e) = 2 × 0,2 = 0,4 mol; t = n(e)·F/I = 0,4 × 96 500/19,3 = 2000 giây (1000 giây là kết quả sai khi lấy mỗi Ca²⁺ chỉ nhận 1 electron).\nMẹo: điện phân nóng chảy chỉ có ion của chất nóng chảy tham gia; điện phân dung dịch phải xét thêm H₂O ở cả hai điện cực."
  },
  {
    "id": "C12X_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điều chế Mg từ quặng chứa MgCl₂ với hiệu suất",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Để sản xuất 4,8 kg magnesium (Mg) bằng cách điện phân nóng chảy MgCl₂ với hiệu suất 80%, người ta dùng quặng chứa 80% MgCl₂ về khối lượng (các tạp chất không bị điện phân). Khối lượng quặng cần dùng là bao nhiêu kg? (Mg = 24, Cl = 35,5; làm tròn đến hàng phần mười)",
    "answer": "29,7",
    "hint": "Viết phương trình điện phân MgCl₂, tính lượng MgCl₂ lí thuyết, rồi chia cho hiệu suất và cho hàm lượng MgCl₂ trong quặng.",
    "explanation": "Bước 1: Điện phân nóng chảy: MgCl₂ → Mg + Cl₂. n(Mg) = 4,8/24 = 0,2 kmol nên lí thuyết cần 0,2 kmol MgCl₂.\nBước 2: Với hiệu suất 80%: n(MgCl₂) thực tế = 0,2/0,8 = 0,25 kmol. M(MgCl₂) = 24 + 71 = 95 g/mol nên khối lượng MgCl₂ = 0,25 × 95 = 23,75 kg.\nBước 3: Quặng chứa 80% MgCl₂ nên khối lượng quặng = 23,75/0,8 = 29,6875 ≈ 29,7 kg.\nKiểm tra: 29,7 kg quặng chứa 23,76 kg MgCl₂; 80% của lượng này tạo 0,2 kmol Mg tức 4,8 kg.\nLỗi thường gặp: nhân với hiệu suất thay vì chia (vì cần nhiều nguyên liệu hơn), hoặc quên chia thêm cho hàm lượng 80% của quặng.\nĐáp số: 29,7"
  },
  {
    "id": "C12X_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Carbon anode bị tiêu hao khi sản xuất nhôm (hỗn hợp CO và CO₂)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong quá trình sản xuất nhôm, khi điện phân nóng chảy Al₂O₃ thu được 5,4 kg Al. Toàn bộ khí O₂ sinh ra ở anode phản ứng hết với carbon của điện cực, tạo hỗn hợp khí X gồm CO và CO₂ có tỉ khối so với H₂ bằng 18. Khối lượng carbon của anode đã bị tiêu hao là bao nhiêu kg? (Al = 27, C = 12, O = 16, H = 1; làm tròn đến hàng phần mười)",
    "answer": "2,4",
    "hint": "Tính số mol nguyên tử O từ lượng Al, tìm tỉ lệ mol CO : CO₂ từ khối lượng mol trung bình, rồi dùng bảo toàn nguyên tố oxygen và carbon.",
    "explanation": "Bước 1: 2Al₂O₃ → 4Al + 3O₂ nên n(Al) = 5,4/27 = 0,2 kmol; n(O₂) = 0,2 × 3/4 = 0,15 kmol; số kmol nguyên tử O = 0,30 kmol. Khối lượng mol trung bình của X: M = 18 × 2 = 36 g/mol.\nBước 2: Gọi x, y là số kmol CO và CO₂. Từ (28x + 44y)/(x + y) = 36 suy ra 28x + 44y = 36x + 36y, tức 8y = 8x nên x = y. Bảo toàn oxygen: x + 2y = 0,30, thay x = y được 3x = 0,30 nên x = y = 0,10 kmol.\nBước 3: Bảo toàn carbon: n(C) = x + y = 0,20 kmol; khối lượng carbon = 0,20 × 12 = 2,4 kg.\nKiểm tra: 0,1 kmol CO (2,8 kg) và 0,1 kmol CO₂ (4,4 kg) có khối lượng mol trung bình 7,2/0,2 = 36, đúng với d(X/H₂) = 18; tổng O = 0,1 + 0,2 = 0,3 kmol.\nLỗi thường gặp: coi toàn bộ O₂ tạo CO₂ (tính ra 1,8 kg) mà bỏ qua dữ kiện tỉ khối, hoặc nhầm số mol O₂ với số mol nguyên tử O.\nĐáp số: 2,4"
  },
  {
    "id": "C12X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạ đồng bằng điện phân và định luật Faraday",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Để mạ đồng cho một vật bằng thép, người ta dùng bình điện phân chứa dung dịch CuSO₄, anode là thanh đồng, vật cần mạ là catode, dòng điện không đổi 2,0 A. Biết khối lượng riêng của đồng là 8,96 g/cm³; diện tích bề mặt cần mạ là 100 cm²; F = 96 500 C/mol; Cu = 64; hiệu suất 100%. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong quá trình mạ, anode đồng tan dần nên nồng độ Cu²⁺ trong dung dịch gần như không đổi.",
      "Vật cần mạ phải được nối với cực dương (anode) của nguồn điện.",
      "Với dòng điện 2,0 A chạy trong 965 giây thì khối lượng đồng bám vào vật là 0,64 g.",
      "Để phủ lớp đồng dày 0,010 mm lên toàn bộ bề mặt 100 cm² cần điện phân khoảng 676 giây."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Ở anode đồng bị oxi hóa, ở catode Cu²⁺ bị khử. Với ý tính toán, tính thể tích lớp mạ rồi suy ra khối lượng, số mol Cu và điện lượng.",
    "explanation": "Bước 1: Định luật Faraday: m = A·I·t/(n·F). Mạ điện: anode (Cu) bị oxi hóa Cu → Cu²⁺ + 2e; catode (vật cần mạ) Cu²⁺ + 2e → Cu, nên nồng độ Cu²⁺ gần như không đổi.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì lượng Cu²⁺ bị khử ở catode được bù đúng bằng lượng Cu tan ra ở anode.\nÝ b) SAI vì vật cần mạ phải là catode (nối với cực âm của nguồn) để Cu²⁺ nhận electron và bám lên bề mặt vật.\nÝ c) ĐÚNG vì Q = 2,0 × 965 = 1930 C; n(e) = 1930/96 500 = 0,02 mol; n(Cu) = 0,01 mol; m = 0,01 × 64 = 0,64 g.\nÝ d) SAI vì thể tích lớp mạ V = 100 × 0,0010 = 0,10 cm³ (0,010 mm = 0,0010 cm); m = 0,10 × 8,96 = 0,896 g; n(Cu) = 0,014 mol; n(e) = 0,028 mol; Q = 0,028 × 96 500 = 2702 C; t = 2702/2,0 = 1351 giây. Giá trị 676 giây là kết quả sai khi quên hệ số 2 electron của mỗi ion Cu²⁺.\nMẹo: nhớ đổi độ dày từ mm sang cm (1 mm = 0,1 cm) trước khi tính thể tích và nhân hệ số electron (n = 2) cho Cu²⁺."
  },
  {
    "id": "C12X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hiệu suất điện phân từ bảng số liệu thực nghiệm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một nhóm học sinh điện phân dung dịch CuSO₄ (điện cực trơ, dòng điện không đổi) trong ba thí nghiệm và ghi lại kết quả sau:\nThí nghiệm 1: I = 1,93 A; t = 1000 s; khối lượng Cu thu được ở catode là 0,576 g.\nThí nghiệm 2: I = 3,86 A; t = 1000 s; khối lượng Cu thu được ở catode là 1,088 g.\nThí nghiệm 3: I = 3,86 A; t = 500 s; khối lượng Cu thu được ở catode là 0,608 g.\nBiết F = 96 500 C/mol, Cu = 64; hiệu suất điện phân = khối lượng Cu thực tế / khối lượng Cu tính theo định luật Faraday. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hiệu suất điện phân ở thí nghiệm 1 là 100%.",
      "Hiệu suất điện phân ở thí nghiệm 2 là 85%.",
      "Hiệu suất điện phân ở thí nghiệm 3 là 100%.",
      "Nếu duy trì hiệu suất như thí nghiệm 2 và I = 3,86 A thì để thu 6,4 g Cu cần khoảng 5900 giây (làm tròn đến hàng trăm)."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính khối lượng Cu lí thuyết ở mỗi thí nghiệm bằng m = A·I·t/(n·F) rồi lập tỉ số với khối lượng thực tế; với ý cuối cần chia điện lượng cho hiệu suất.",
    "explanation": "Bước 1: Khối lượng Cu lí thuyết m = 64 × I × t/(2 × 96 500); hiệu suất H = m(thực tế)/m(lí thuyết). Điện lượng: TN1 là 1,93 × 1000 = 1930 C; TN2 là 3,86 × 1000 = 3860 C; TN3 là 3,86 × 500 = 1930 C.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì TN1 có Q = 1930 C ứng với 0,01 mol Cu, tức m lí thuyết = 0,64 g; H = 0,576/0,64 = 90%, không phải 100%.\nÝ b) ĐÚNG vì TN2 có Q = 3860 C ứng với 0,02 mol Cu, tức 1,28 g; H = 1,088/1,28 = 0,85 = 85%.\nÝ c) SAI vì TN3 có Q = 1930 C nên m lí thuyết = 0,64 g; H = 0,608/0,64 = 95%, không phải 100%.\nÝ d) ĐÚNG vì 6,4 g Cu là 0,1 mol, cần n(e) = 0,2 mol, điện lượng lí thuyết 19 300 C; với H = 85% cần Q = 19 300/0,85 ≈ 22 706 C; t = 22 706/3,86 ≈ 5882 giây, làm tròn đến hàng trăm là 5900 giây (nếu cho H = 100% thì chỉ cần 5000 giây).\nMẹo: khi so sánh các thí nghiệm, tính điện lượng Q = I·t trước vì hai thí nghiệm có thể cho cùng khối lượng lí thuyết dù I và t khác nhau."
  },
  {
    "id": "C12X_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khối lượng bạc thu được khi điện phân có hiệu suất",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Điện phân dung dịch AgNO₃ dư (điện cực trơ) bằng dòng điện không đổi 0,965 A trong 3,0 giờ với hiệu suất điện phân 80%. Khối lượng Ag thu được ở catode là bao nhiêu gam? (F = 96 500 C/mol; Ag = 108; làm tròn đến hàng phần trăm)",
    "answer": "9,33",
    "hint": "Đổi giờ ra giây trước; tính điện lượng, nhân hiệu suất để được số mol electron thực tế, mỗi electron khử một ion Ag⁺.",
    "explanation": "Bước 1: Công thức Faraday: n(e) = I·t/F; catode: Ag⁺ + 1e → Ag nên n(Ag) = n(e). Đổi t = 3,0 giờ = 3,0 × 3600 = 10 800 giây.\nBước 2: Q = 0,965 × 10 800 = 10 422 C; n(e) lí thuyết = 10 422/96 500 = 0,108 mol. Với hiệu suất 80%: n(e) thực tế = 0,108 × 0,8 = 0,0864 mol, do đó n(Ag) = 0,0864 mol.\nBước 3: m(Ag) = 0,0864 × 108 = 9,3312 g, làm tròn đến hàng phần trăm là 9,33 g.\nKiểm tra: khối lượng Ag lí thuyết (H = 100%) là 0,108 × 108 = 11,664 g; nhân 0,8 được 9,3312 g, khớp với kết quả.\nLỗi thường gặp: dùng thời gian 3,0 (giờ) thay vì 10 800 giây, hoặc nhầm electron của Ag⁺ là 2 (như Cu²⁺).\nĐáp số: 9,33"
  },
  {
    "id": "C12X_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch Na₂SO₄: nồng độ phần trăm sau điện phân",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Điện phân 200 g dung dịch Na₂SO₄ 10% (điện cực trơ) bằng dòng điện không đổi 9,65 A trong 3000 giây, hiệu suất 100%. Sau khi ngừng điện phân, nồng độ phần trăm của dung dịch Na₂SO₄ là bao nhiêu %? (F = 96 500 C/mol; H = 1, O = 16; làm tròn đến hàng phần mười)",
    "answer": "10,1",
    "hint": "Na⁺ và SO₄²⁻ không bị điện phân nên thực chất chỉ có nước bị điện phân; tính lượng nước mất đi từ số mol electron, rồi tính lại nồng độ.",
    "explanation": "Bước 1: Điện phân dung dịch Na₂SO₄ với điện cực trơ thực chất là điện phân nước: 2H₂O → 2H₂ + O₂. Ở catode: 2H₂O + 2e → H₂ + 2OH⁻; ở anode: 2H₂O → O₂ + 4H⁺ + 4e. Khối lượng chất tan Na₂SO₄ không đổi: 200 × 10% = 20 g.\nBước 2: n(e) = 9,65 × 3000/96 500 = 0,3 mol. Tổng quát cứ 4 mol electron làm mất 2 mol H₂O nên n(H₂O bị điện phân) = 0,3/2 = 0,15 mol, khối lượng 0,15 × 18 = 2,7 g.\nBước 3: Khối lượng dung dịch sau điện phân = 200 - 2,7 = 197,3 g; C% = 20/197,3 × 100% ≈ 10,14%, làm tròn đến hàng phần mười là 10,1%.\nKiểm tra: khối lượng khí thoát ra gồm 0,15 mol H₂ (0,3 g) và 0,075 mol O₂ (2,4 g) cộng lại 2,7 g, đúng bằng khối lượng nước mất đi.\nLỗi thường gặp: cho rằng Na₂SO₄ bị điện phân hoặc coi nồng độ không đổi (vẫn 10%), hoặc lấy số mol nước bằng số mol electron.\nĐáp số: 10,1"
  },
  {
    "id": "C12X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Ăn mòn điện hóa khi Fe tiếp xúc với các kim loại khác trong dung dịch acid",
    "category": "theory",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một học sinh thả bốn đinh sắt nguyên chất, giống hệt nhau, vào bốn ống nghiệm đựng cùng thể tích dung dịch HCl loãng cùng nồng độ: ống (1) chỉ có đinh Fe; ống (2) đinh Fe quấn sợi dây Zn; ống (3) đinh Fe quấn sợi dây Cu; ống (4) đinh Fe quấn sợi dây Sn. Biết E°(Zn²⁺/Zn) = -0,76 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Sn²⁺/Sn) = -0,14 V; E°(Cu²⁺/Cu) = +0,34 V (Fe = 56). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở ống (2), Zn là cực âm của pin ăn mòn nên bị ăn mòn trước và Fe được bảo vệ.",
      "Ở ống (3), Fe là cực âm, khí H₂ thoát ra chủ yếu trên bề mặt dây Cu và đinh Fe bị ăn mòn nhanh hơn so với ở ống (1).",
      "Ở ống (1), sắt nguyên chất bị ăn mòn điện hóa vì có sự chênh lệch thế điện cực ngay trong cùng một thanh sắt.",
      "Ở ống (3), khi 1,12 g Fe bị hòa tan hoàn toàn thì có 0,04 mol khí H₂ thoát ra."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Xác định kim loại nào có E° thấp hơn trong mỗi cặp để biết cực âm, và nhớ điều kiện để có ăn mòn điện hóa là phải có hai điện cực khác bản chất tiếp xúc nhau trong dung dịch chất điện li.",
    "explanation": "Bước 1: Điều kiện ăn mòn điện hóa: (i) hai điện cực khác bản chất (kim loại - kim loại hoặc kim loại - phi kim), (ii) tiếp xúc trực tiếp hoặc qua dây dẫn, (iii) cùng tiếp xúc với dung dịch chất điện li. Kim loại có E° thấp hơn là cực âm (anode) bị ăn mòn.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì E°(Zn²⁺/Zn) = -0,76 V thấp hơn Fe (-0,44 V) nên Zn là anode bị oxi hóa, H₂ thoát ra ở cực Fe; Fe được bảo vệ.\nÝ b) ĐÚNG vì ở cặp Fe–Cu thì Fe (E° thấp hơn) là anode Fe → Fe²⁺ + 2e, còn 2H⁺ + 2e → H₂ xảy ra trên Cu; ngoài ăn mòn hóa học còn có ăn mòn điện hóa nên Fe tan nhanh hơn ống (1).\nÝ c) SAI vì sắt nguyên chất (đồng nhất) không có hai điện cực khác bản chất nên ở ống (1) chỉ có ăn mòn hóa học: Fe + 2HCl → FeCl₂ + H₂.\nÝ d) SAI vì n(Fe) = 1,12/56 = 0,02 mol; Fe + 2H⁺ → Fe²⁺ + H₂ nên n(H₂) = 0,02 mol, không phải 0,04 mol.\nMẹo: ghi nhớ kim loại hoạt động mạnh hơn trong cặp luôn là cực âm; nếu thay Cu bằng Sn thì Fe vẫn là cực âm (E°(Sn²⁺/Sn) = -0,14 V cao hơn Fe)."
  },
  {
    "id": "C12X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bảo vệ vỏ tàu thép bằng anode hi sinh kẽm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Vỏ tàu bằng thép ngâm trong nước biển được bảo vệ bằng cách hàn các khối Zn vào thân tàu. Giả sử dòng điện ăn mòn mà các khối Zn phải cung cấp để bảo vệ thép có cường độ trung bình 0,50 A, chảy liên tục trong suốt một năm (365 ngày). Cho F = 96 500 C/mol; Zn = 65; E°(Zn²⁺/Zn) = -0,76 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong hệ này, khối Zn đóng vai trò cathode nên được bảo vệ, còn thép là anode bị ăn mòn.",
      "Ở bề mặt thép (cực dương của pin ăn mòn), khí O₂ hòa tan trong nước biển bị khử theo phương trình O₂ + 2H₂O + 4e → 4OH⁻.",
      "Trong một năm, khối lượng Zn bị tiêu hao khoảng 5,3 kg.",
      "Có thể thay các khối Zn bằng các khối Cu để bảo vệ vỏ tàu vì Cu bền hơn trong nước biển."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Kim loại có E° thấp hơn Fe sẽ đóng vai trò anode hi sinh. Với ý tính toán, đổi một năm ra giây, tính điện lượng rồi số mol Zn (mỗi Zn nhường 2 electron).",
    "explanation": "Bước 1: Nguyên tắc bảo vệ điện hóa: nối thép với kim loại hoạt động hơn (E° thấp hơn) để tạo pin ăn mòn trong đó kim loại hoạt động là anode bị oxi hóa (anode hi sinh), thép là cathode được bảo vệ. Tính toán: Q = I·t; n(e) = Q/F; n(Zn) = n(e)/2.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì Zn có E° = -0,76 V thấp hơn Fe (-0,44 V) nên Zn là anode bị ăn mòn (hi sinh) còn thép là cathode được bảo vệ, nói ngược lại là sai.\nÝ b) ĐÚNG vì trong nước biển trung tính, ở cathode (thép) O₂ hòa tan bị khử thành OH⁻: O₂ + 2H₂O + 4e → 4OH⁻.\nÝ c) ĐÚNG vì t = 365 × 24 × 3600 = 31 536 000 s; Q = 0,50 × 31 536 000 = 15 768 000 C; n(e) = 15 768 000/96 500 ≈ 163,4 mol; n(Zn) ≈ 81,7 mol; m(Zn) ≈ 81,7 × 65 ≈ 5310 g ≈ 5,3 kg.\nÝ d) SAI vì E°(Cu²⁺/Cu) = +0,34 V cao hơn Fe nên Cu làm Fe trở thành anode bị ăn mòn nhanh hơn; không thể dùng Cu để bảo vệ thép.\nMẹo: khi tính khối lượng Zn tiêu hao, nhớ chia số mol electron cho 2 (Zn → Zn²⁺ + 2e); nếu quên sẽ ra giá trị gấp đôi khoảng 10,6 kg."
  },
  {
    "id": "C12X_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Sự hình thành gỉ sắt trong ăn mòn điện hóa",
    "category": "application",
    "difficulty": "easy",
    "type": "short",
    "question": "Một chiếc đinh sắt nặng 5,6 g để ngoài không khí ẩm bị ăn mòn điện hóa; sau đó toàn bộ sắt chuyển hết thành gỉ có thành phần Fe₂O₃·2H₂O (M = 196 g/mol) theo phương trình 4Fe + 3O₂ + 4H₂O → 2Fe₂O₃·2H₂O. Khối lượng của chiếc đinh (lúc này chỉ gồm gỉ) tăng thêm bao nhiêu gam so với ban đầu? (Fe = 56; làm tròn đến hàng phần mười)",
    "answer": "4,2",
    "hint": "Tính số mol Fe, suy ra số mol gỉ tạo thành theo tỉ lệ 4Fe : 2Fe₂O₃·2H₂O, rồi lấy khối lượng gỉ trừ khối lượng sắt ban đầu.",
    "explanation": "Bước 1: n(Fe) = 5,6/56 = 0,1 mol. Theo phương trình 4Fe + 3O₂ + 4H₂O → 2Fe₂O₃·2H₂O, cứ 4 mol Fe tạo 2 mol gỉ nên n(gỉ) = 0,1 × 2/4 = 0,05 mol.\nBước 2: Khối lượng gỉ = 0,05 × 196 = 9,8 g.\nBước 3: Khối lượng tăng thêm so với đinh sắt ban đầu = 9,8 - 5,6 = 4,2 g (chính là khối lượng O₂ và H₂O mà sắt đã kết hợp).\nKiểm tra: khối lượng O₂ phản ứng là 0,075 mol × 32 = 2,4 g; khối lượng H₂O là 0,1 mol × 18 = 1,8 g; tổng 2,4 + 1,8 = 4,2 g, khớp với kết quả.\nLỗi thường gặp: đáp số lại là khối lượng gỉ (9,8 g) mà không trừ đi khối lượng Fe ban đầu, hoặc lấy tỉ lệ 1 Fe : 1 gỉ.\nĐáp số: 4,2"
  },
  {
    "id": "C12X_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thời gian bảo vệ của lớp kẽm mạ trên tôn bị xây xát",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một tấm tôn (sắt tráng kẽm) bị xây xát đến lớp sắt; khối lượng kẽm còn lại trên tấm tôn là 1,95 g. Khi tiếp xúc với không khí ẩm, Zn bị ăn mòn điện hóa với dòng ăn mòn trung bình 5,0 mA (1 mA = 10⁻³ A); Fe được bảo vệ cho đến khi Zn bị ăn mòn hết. Thời gian bảo vệ là bao nhiêu ngày? (Zn = 65; F = 96 500 C/mol; 1 ngày = 86 400 s; làm tròn đến hàng phần mười)",
    "answer": "13,4",
    "hint": "Zn → Zn²⁺ + 2e: tính số mol electron từ khối lượng kẽm, đổi ra điện lượng rồi dùng t = Q/I và đổi giây sang ngày.",
    "explanation": "Bước 1: Zn là anode hi sinh: Zn → Zn²⁺ + 2e. n(Zn) = 1,95/65 = 0,03 mol nên n(e) cung cấp tối đa = 2 × 0,03 = 0,06 mol.\nBước 2: Điện lượng tương ứng Q = n(e) × F = 0,06 × 96 500 = 5790 C. Cường độ I = 5,0 mA = 5,0 × 10⁻³ A = 0,005 A nên t = Q/I = 5790/0,005 = 1 158 000 giây.\nBước 3: Đổi ra ngày: 1 158 000/86 400 ≈ 13,40 ngày, làm tròn đến hàng phần mười là 13,4 ngày.\nKiểm tra: 0,005 A × 86 400 s = 432 C mỗi ngày; 5790/432 ≈ 13,4 ngày.\nLỗi thường gặp: quên đổi mA sang A (làm kết quả lệch 1000 lần), quên hệ số 2 electron của Zn hoặc quên đổi giây ra ngày.\nĐáp số: 13,4"
  },
  {
    "id": "C12X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ăn mòn hóa học của sắt với chlorine và dung dịch HCl",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh nghiên cứu sự ăn mòn hóa học của sắt qua hai thí nghiệm: thí nghiệm 1: đốt nóng sợi dây sắt rồi đưa vào bình đựng khí Cl₂ dư; thí nghiệm 2: cho sắt tinh khiết vào dung dịch HCl loãng dư. Mỗi thí nghiệm dùng 8,4 g Fe và phản ứng xảy ra hoàn toàn (Fe = 56, Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở thí nghiệm 1, dây sắt nóng đỏ cháy trong Cl₂ dư tạo thành muối FeCl₂.",
      "Cả hai thí nghiệm đều là ăn mòn hóa học vì electron chuyển trực tiếp từ Fe sang chất oxi hóa và không tạo ra dòng điện.",
      "Ở thí nghiệm 1, khối lượng muối thu được là 24,375 g.",
      "Ở thí nghiệm 2, khối lượng muối thu được cũng là 24,375 g."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Nhớ số oxi hóa của sắt khi tác dụng với chất oxi hóa mạnh (Cl₂) khác với khi tác dụng với H⁺; tính số mol Fe rồi nhân khối lượng mol của từng muối.",
    "explanation": "Bước 1: Ăn mòn hóa học là sự oxi hóa kim loại do tác dụng trực tiếp với chất trong môi trường, electron chuyển thẳng từ kim loại sang chất oxi hóa, không phát sinh dòng điện. n(Fe) = 8,4/56 = 0,15 mol.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì Cl₂ là chất oxi hóa mạnh nên đưa Fe lên số oxi hóa +3: 2Fe + 3Cl₂ → 2FeCl₃, không tạo FeCl₂.\nÝ b) ĐÚNG vì ở cả hai thí nghiệm sắt tinh khiết không tạo cặp điện cực nên chỉ có ăn mòn hóa học (Fe + Cl₂ ở nhiệt độ cao; Fe + 2H⁺ → Fe²⁺ + H₂).\nÝ c) ĐÚNG vì n(FeCl₃) = 0,15 mol, M = 56 + 106,5 = 162,5 g/mol nên m = 0,15 × 162,5 = 24,375 g.\nÝ d) SAI vì Fe + 2HCl → FeCl₂ + H₂ nên n(FeCl₂) = 0,15 mol, M = 127 g/mol, m = 0,15 × 127 = 19,05 g, khác 24,375 g.\nMẹo: Fe + Cl₂ cho Fe(III) còn Fe + HCl hoặc Fe + H₂SO₄ loãng cho Fe(II); cùng một lượng sắt nhưng khối lượng muối khác nhau."
  },
  {
    "id": "C12X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Nung sắt trong không khí rồi hòa tan sản phẩm trong HNO₃ loãng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Nung nóng 5,6 g bột Fe trong không khí một thời gian, thu được 7,04 g hỗn hợp rắn X gồm Fe và Fe₃O₄ (chỉ có hai chất này). Hòa tan hoàn toàn X trong dung dịch HNO₃ loãng dư, thu được khí NO là sản phẩm khử duy nhất của N⁺⁵ (Fe = 56, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Sự oxi hóa sắt bởi khí O₂ khi nung nóng là ăn mòn điện hóa.",
      "Khối lượng O₂ đã phản ứng với sắt là 1,44 g.",
      "Khối lượng Fe₃O₄ trong hỗn hợp X là 4,64 g.",
      "Số mol khí NO thu được là 0,04 mol."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Khối lượng tăng chính là khối lượng O₂ đã phản ứng; từ đó tìm số mol Fe₃O₄ và bảo toàn electron cho toàn bộ quá trình (Fe → Fe³⁺, O₂ nhận electron, N⁺⁵ → NO).",
    "explanation": "Bước 1: Nung Fe với O₂: 3Fe + 2O₂ → Fe₃O₄ (kim loại phản ứng trực tiếp với O₂, không có dòng điện). Khối lượng rắn tăng thêm = khối lượng O₂ đã phản ứng.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì phản ứng giữa Fe và O₂ khi nung là sự oxi hóa trực tiếp, không hình thành pin điện hóa nên là ăn mòn hóa học.\nÝ b) ĐÚNG vì m(O₂) = 7,04 - 5,6 = 1,44 g, tức 0,045 mol O₂ (0,09 mol nguyên tử O).\nÝ c) SAI vì cứ 1 mol Fe₃O₄ chứa 4 mol O nên n(Fe₃O₄) = 0,09/4 = 0,0225 mol, m = 0,0225 × 232 = 5,22 g (không phải 4,64 g; 4,64 g ứng với 0,02 mol); Fe dư là 7,04 - 5,22 = 1,82 g.\nÝ d) ĐÚNG vì khi tính cho toàn quá trình, Fe cuối cùng thành Fe³⁺ nhường 0,1 × 3 = 0,3 mol electron; O₂ nhận 0,045 × 4 = 0,18 mol electron; phần còn lại 0,30 - 0,18 = 0,12 mol electron do N⁺⁵ nhận tạo NO (3 electron mỗi NO) nên n(NO) = 0,12/3 = 0,04 mol.\nMẹo: với bài chuyển hóa nhiều bước, chỉ cần xét trạng thái đầu (Fe) và trạng thái cuối (Fe³⁺, NO) và electron mà O₂ đã nhận."
  },
  {
    "id": "C12X_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đốt hỗn hợp Mg và Al trong oxygen: tính thành phần phần trăm",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 7,8 g hỗn hợp X gồm Mg và Al trong khí O₂ dư, thu được 14,2 g hỗn hợp oxide gồm MgO và Al₂O₃. Phần trăm khối lượng của Mg trong X là bao nhiêu %? (Mg = 24, Al = 27, O = 16; làm tròn đến hàng phần mười)",
    "answer": "30,8",
    "hint": "Khối lượng oxide trừ khối lượng kim loại cho khối lượng O đã phản ứng; lập hệ hai phương trình theo khối lượng hỗn hợp và theo bảo toàn electron.",
    "explanation": "Bước 1: m(O) = 14,2 - 7,8 = 6,4 g nên n(O) = 6,4/16 = 0,4 mol; mỗi nguyên tử O nhận 2 electron nên tổng electron kim loại nhường là 0,8 mol. Gọi x = n(Mg), y = n(Al). Mg → Mg²⁺ + 2e, Al → Al³⁺ + 3e.\nBước 2: Lập hệ: 24x + 27y = 7,8 (khối lượng hỗn hợp) và 2x + 3y = 0,8 (bảo toàn electron). Từ phương trình hai: x = (0,8 - 3y)/2; thay vào phương trình một: 12(0,8 - 3y) + 27y = 7,8, tức 9,6 - 9y = 7,8 nên y = 0,2 mol; x = (0,8 - 0,6)/2 = 0,1 mol.\nBước 3: m(Mg) = 0,1 × 24 = 2,4 g; %m(Mg) = 2,4/7,8 × 100% ≈ 30,77%, làm tròn đến hàng phần mười là 30,8%.\nKiểm tra: oxide gồm 0,1 mol MgO (4,0 g) và 0,1 mol Al₂O₃ (10,2 g), cộng lại 14,2 g, đúng với đề.\nLỗi thường gặp: tính nhầm thành phần phần trăm của Al (69,2%) hoặc quên rằng khối lượng O₂ phản ứng là hiệu của khối lượng oxide và khối lượng kim loại.\nĐáp số: 30,8"
  },
  {
    "id": "C12X_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đốt hỗn hợp Fe và Cu trong chlorine: tính thành phần phần trăm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 12,0 g hỗn hợp X gồm Fe và Cu trong khí Cl₂ dư, thu được 29,75 g hỗn hợp muối. Phần trăm khối lượng của Fe trong X là bao nhiêu %? (Fe = 56, Cu = 64, Cl = 35,5; làm tròn đến hàng phần mười)",
    "answer": "46,7",
    "hint": "Fe trong Cl₂ dư tạo FeCl₃ (không phải FeCl₂); lập hệ hai phương trình theo khối lượng kim loại và khối lượng muối.",
    "explanation": "Bước 1: Cl₂ dư là chất oxi hóa mạnh: 2Fe + 3Cl₂ → 2FeCl₃ (M = 162,5) và Cu + Cl₂ → CuCl₂ (M = 135). Gọi x = n(Fe), y = n(Cu).\nBước 2: Lập hệ: 56x + 64y = 12,0 (khối lượng kim loại) và 162,5x + 135y = 29,75 (khối lượng muối). Từ phương trình một: x = (12 - 64y)/56 nên 162,5(12 - 64y)/56 + 135y = 29,75; tức 34,82 - 185,71y + 135y = 29,75, suy ra 50,71y = 5,07 nên y = 0,1 mol; x = (12 - 6,4)/56 = 0,1 mol.\nBước 3: m(Fe) = 0,1 × 56 = 5,6 g; %m(Fe) = 5,6/12,0 × 100% ≈ 46,67%, làm tròn đến hàng phần mười là 46,7%.\nKiểm tra: 0,1 mol FeCl₃ nặng 16,25 g cộng 0,1 mol CuCl₂ nặng 13,5 g bằng 29,75 g, khớp với đề.\nLỗi thường gặp: viết sai sản phẩm là FeCl₂ (M = 127) rồi giải ra nghiệm âm hoặc lẻ, hoặc nhầm %m(Cu) với %m(Fe).\nĐáp số: 46,7"
  },
  {
    "id": "C12X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng hợp thế điện cực chuẩn: pin, ăn mòn và biến thiên khối lượng điện cực",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho bảng thế điện cực chuẩn: E°(Mg²⁺/Mg) = -2,37 V; E°(Zn²⁺/Zn) = -0,76 V; E°(Fe²⁺/Fe) = -0,44 V; E°(Sn²⁺/Sn) = -0,14 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Ag⁺/Ag) = +0,80 V (Fe = 56, Cu = 64). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Suất điện động chuẩn của pin Sn–Ag là 0,94 V.",
      "Khi tôn (sắt tráng kẽm) bị xây xát sâu tới lớp sắt trong không khí ẩm thì Fe bị ăn mòn nhanh hơn Zn.",
      "Pin Fe–Cu hoạt động đến khi thanh Fe giảm 2,8 g thì thanh Cu tăng 6,4 g.",
      "Trong các pin ghép từ hai trong sáu cặp trên, pin Mg–Ag có suất điện động chuẩn lớn nhất và bằng 3,17 V."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Dùng E°pin = E°(cực dương) - E°(cực âm); cặp có chênh lệch E° lớn nhất cho pin mạnh nhất; với ý khối lượng, đổi gam sang mol rồi dùng tỉ lệ 1 : 1 giữa kim loại tan và kim loại bám.",
    "explanation": "Bước 1: E°pin = E°(cực dương) - E°(cực âm); trong pin kim loại có E° thấp hơn là cực âm. Ở mỗi pin M–Cu, 1 mol M tan thì có 1 mol Cu bám (vì cùng hóa trị 2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Sn là cực âm, Ag là cực dương nên E°pin = 0,80 - (-0,14) = 0,94 V.\nÝ b) SAI vì Zn có E° = -0,76 V thấp hơn Fe (-0,44 V) nên trong cặp Zn–Fe, Zn là anode bị ăn mòn trước, còn Fe được bảo vệ; do đó Fe bị ăn mòn chậm hơn Zn.\nÝ c) SAI vì n(Fe) = 2,8/56 = 0,05 mol nên n(Cu bám) = 0,05 mol, m(Cu) = 0,05 × 64 = 3,2 g (không phải 6,4 g; 6,4 g ứng với 0,1 mol).\nÝ d) ĐÚNG vì để E°pin lớn nhất cần cực âm có E° thấp nhất (Mg, -2,37 V) và cực dương có E° cao nhất (Ag, +0,80 V): E°pin = 0,80 - (-2,37) = 3,17 V.\nMẹo: pin có suất điện động lớn nhất luôn là cặp ghép kim loại hoạt động mạnh nhất (E° thấp nhất) với kim loại kém hoạt động nhất (E° cao nhất)."
  },
  {
    "id": "C12X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân dung dịch AgNO₃ và Cu(NO₃)₂ theo thời gian",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Điện phân 200 mL dung dịch X gồm AgNO₃ 0,10M và Cu(NO₃)₂ 0,20M (điện cực trơ, có màng ngăn) bằng dòng điện không đổi 1,93 A; hiệu suất 100%, bỏ qua sự hòa tan của khí và coi thể tích dung dịch không đổi (F = 96 500 C/mol; Ag = 108, Cu = 64). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong 1000 giây đầu tiên, ở catode chỉ thu được kim loại Ag với khối lượng 2,16 g.",
      "Sau 3000 giây, khối lượng chất rắn bám trên catode là 3,44 g.",
      "Ngay sau khi điện phân được 5000 giây (cả Ag⁺ và Cu²⁺ vừa bị điện phân hết), dung dịch có pH = 1.",
      "Nếu điện phân tiếp đến 8000 giây thì tổng số mol khí thoát ra ở hai điện cực là 0,07 mol."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính số mol electron theo n(e) = I·t/F ở từng mốc thời gian; Ag⁺ (E° cao nhất) bị khử trước Cu²⁺, sau đó nước mới bị khử ở catode; ở anode luôn là nước bị oxi hóa tạo O₂ và H⁺.",
    "explanation": "Bước 1: n(Ag⁺) = 0,2 × 0,1 = 0,02 mol; n(Cu²⁺) = 0,2 × 0,2 = 0,04 mol. Ở catode Ag⁺ bị khử trước, rồi Cu²⁺, sau đó H₂O. Ở anode: 2H₂O → O₂ + 4H⁺ + 4e. Số mol electron n(e) = 1,93 × t/96 500 = t/50 000.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì t = 1000 s có n(e) = 0,02 mol, đúng bằng số mol electron khử hết 0,02 mol Ag⁺ nên chỉ thu Ag: 0,02 × 108 = 2,16 g.\nÝ b) ĐÚNG vì t = 3000 s có n(e) = 0,06 mol: 0,02 mol electron khử Ag⁺ (2,16 g Ag), 0,04 mol electron còn lại khử 0,02 mol Cu²⁺ (1,28 g Cu); tổng 2,16 + 1,28 = 3,44 g.\nÝ c) SAI vì t = 5000 s có n(e) = 0,10 mol, ở anode tạo n(H⁺) = 0,10 mol; [H⁺] = 0,10/0,2 = 0,5M nên pH = -lg 0,5 ≈ 0,3, không phải 1.\nÝ d) ĐÚNG vì t = 8000 s có n(e) = 0,16 mol: catode khử hết kim loại dùng 0,10 mol electron, còn 0,06 mol electron khử nước tạo 0,03 mol H₂; anode tạo O₂ với 0,16/4 = 0,04 mol; tổng khí = 0,03 + 0,04 = 0,07 mol.\nMẹo: lập mốc thời gian theo số mol electron (0,02 → 0,10 → ...) giúp xác định nhanh chất nào đang điện phân ở mỗi giai đoạn."
  },
  {
    "id": "C12X_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Thanh Fe trong dung dịch chứa Fe³⁺ và Cu²⁺",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Nhúng thanh Fe nặng 20,0 g vào 200 mL dung dịch chứa Fe₂(SO₄)₃ 0,10M và CuSO₄ 0,20M. Sau khi các phản ứng xảy ra hoàn toàn (Fe còn dư, Cu sinh ra bám hết vào thanh), lấy thanh ra, rửa sạch, sấy khô, cân được m gam. Biết E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe³⁺/Fe²⁺) = +0,77 V (Fe = 56, Cu = 64). Giá trị của m là bao nhiêu? (làm tròn đến hàng phần mười)",
    "answer": "19,2",
    "hint": "Fe khử Fe³⁺ về Fe²⁺ (làm thanh nhẹ đi) và khử Cu²⁺ thành Cu (làm thanh nặng thêm); tính độ biến thiên khối lượng của từng phản ứng.",
    "explanation": "Bước 1: n(Fe³⁺) = 2 × 0,2 × 0,10 = 0,04 mol; n(Cu²⁺) = 0,2 × 0,20 = 0,04 mol. Do E°(Fe³⁺/Fe²⁺) = +0,77 V > E°(Cu²⁺/Cu) = +0,34 V nên Fe³⁺ phản ứng trước: Fe + 2Fe³⁺ → 3Fe²⁺, sau đó Fe + Cu²⁺ → Fe²⁺ + Cu.\nBước 2: Phản ứng 1: n(Fe tan) = 0,04/2 = 0,02 mol, thanh giảm 0,02 × 56 = 1,12 g. Phản ứng 2: n(Fe tan) = 0,04 mol (2,24 g) và 0,04 mol Cu bám (2,56 g) nên thanh tăng 2,56 - 2,24 = 0,32 g.\nBước 3: m = 20,0 - 1,12 + 0,32 = 19,2 g.\nKiểm tra: tổng Fe tan là 0,06 mol (3,36 g) < 20 g nên Fe dư đúng như giả thiết; 20,0 - 3,36 + 2,56 = 19,2 g.\nLỗi thường gặp: bỏ qua phản ứng Fe + 2Fe³⁺ (khối lượng thanh sẽ là 20,32 g), hoặc tính Fe³⁺ là 0,02 mol vì quên hệ số 2 trong Fe₂(SO₄)₃.\nĐáp số: 19,2"
  },
  {
    "id": "C12X_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định thời gian điện phân hỗn hợp Cu(NO₃)₂ và NaCl từ độ giảm khối lượng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Điện phân dung dịch X chứa a mol Cu(NO₃)₂ và 0,2 mol NaCl (điện cực trơ, có màng ngăn) bằng dòng điện không đổi 9,65 A. Điện phân đến khi Cu²⁺ vừa bị điện phân hết thì dừng; lúc này khối lượng dung dịch giảm 17,5 g (hiệu suất 100%, bỏ qua sự hòa tan của khí). Thời gian điện phân là bao nhiêu giây? (F = 96 500 C/mol; Cu = 64, Cl = 35,5, O = 16)",
    "answer": "3000",
    "hint": "Khi Cu²⁺ vừa hết, số mol electron là 2a; ở anode Cl⁻ bị oxi hóa hết trước, phần electron còn lại tạo O₂. Lập phương trình khối lượng giảm theo a.",
    "explanation": "Bước 1: Khi Cu²⁺ vừa hết, n(e) = 2a mol. Catode: Cu²⁺ + 2e → Cu, thu a mol Cu. Anode: 0,2 mol Cl⁻ cho 0,1 mol Cl₂ (0,2 mol electron); phần electron còn lại (2a - 0,2) mol oxi hóa nước tạo O₂ với (2a - 0,2)/4 mol.\nBước 2: Khối lượng giảm: 64a + 0,1 × 71 + 32 × (2a - 0,2)/4 = 17,5, tức 64a + 7,1 + 16a - 1,6 = 17,5 nên 80a = 12,0 và a = 0,15 mol. Kiểm tra điều kiện: 2a = 0,3 > 0,2 nên Cl⁻ đã hết trước, giả thiết có O₂ ở anode là đúng.\nBước 3: n(e) = 2 × 0,15 = 0,30 mol; t = n(e)·F/I = 0,30 × 96 500/9,65 = 3000 giây.\nKiểm tra: m giảm = 0,15 × 64 + 0,1 × 71 + 0,025 × 32 = 9,6 + 7,1 + 0,8 = 17,5 g, khớp với đề; n(e) anode = 0,2 + 0,1 = 0,3 mol bằng catode.\nLỗi thường gặp: quên rằng sau khi hết Cl⁻ vẫn có khí O₂ ở anode, hoặc dùng số mol electron là a thay vì 2a.\nĐáp số: 3000"
  },
  {
    "id": "C12X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Công nghiệp chlor–kiềm: điện phân dung dịch NaCl có màng ngăn",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Công nghiệp chlor–kiềm điện phân dung dịch NaCl bão hòa có màng ngăn xốp (điện cực trơ) theo phương trình 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂ để sản xuất NaOH, Cl₂ và H₂. Một nhà máy cần sản xuất 1,0 tấn NaOH nguyên chất (Na = 23, O = 16, H = 1, Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Màng ngăn xốp ngăn Cl₂ ở anode tiếp xúc với NaOH ở catode, nhờ đó không tạo nước Javel và thu được NaOH tinh khiết hơn.",
      "Khí H₂ thoát ra ở anode, còn khí Cl₂ thoát ra ở catode.",
      "Để sản xuất 1,0 tấn NaOH cần tối thiểu 1,17 tấn NaCl (hiệu suất 100%).",
      "Nếu hiệu suất chuyển hóa NaCl thành NaOH là 80% thì cần khoảng 1,83 tấn NaCl để sản xuất 1,0 tấn NaOH."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ ở catode xảy ra sự khử nước, ở anode xảy ra sự oxi hóa Cl⁻; với ý tính toán, tỉ lệ NaCl : NaOH là 1 : 1 và hiệu suất làm tăng lượng nguyên liệu.",
    "explanation": "Bước 1: Catode (khử): 2H₂O + 2e → H₂ + 2OH⁻; anode (oxi hóa): 2Cl⁻ → Cl₂ + 2e. Màng ngăn xốp giữ cho Cl₂ không phản ứng với NaOH. Tỉ lệ mol NaCl : NaOH = 1 : 1.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì nếu không có màng ngăn, Cl₂ + 2NaOH → NaCl + NaClO + H₂O làm hao NaOH và tạo nước Javel; màng ngăn khắc phục điều đó.\nÝ b) SAI vì H₂ thoát ra ở catode (cực âm), còn Cl₂ thoát ra ở anode (cực dương); phát biểu đã đảo vị trí.\nÝ c) SAI vì 1,0 tấn NaOH là 1000/40 = 25 kmol nên cần tối thiểu 25 kmol NaCl = 25 × 58,5 = 1462,5 kg ≈ 1,46 tấn (1,17 tấn ứng với 20 kmol, không đúng).\nÝ d) ĐÚNG vì với hiệu suất 80%, khối lượng NaCl cần dùng = 1,4625/0,8 ≈ 1,83 tấn.\nMẹo: hiệu suất tính theo chất tham gia thì khối lượng cần dùng thực tế = khối lượng lí thuyết chia cho hiệu suất (luôn lớn hơn lí thuyết)."
  },
  {
    "id": "C12X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Pin Zn–Cu thực nghiệm: phân tích số liệu khối lượng điện cực",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một pin Zn–Cu ở điều kiện chuẩn phát ra dòng điện không đổi. Ban đầu thanh Zn nặng 20,00 g và thanh Cu nặng 20,00 g. Sau đúng 2 giờ, đem cân thì thanh Zn nặng 17,66 g và thanh Cu nặng 22,30 g (khối lượng làm tròn đến hàng phần trăm). Cho F = 96 500 C/mol; Zn = 65, Cu = 64, Ag = 108; E°(Zn²⁺/Zn) = -0,76 V; E°(Cu²⁺/Cu) = +0,34 V. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Zn là cực âm của pin nên khối lượng giảm; Cu là cực dương nên khối lượng tăng.",
      "Số mol electron đã chuyển qua mạch ngoài trong 2 giờ là 0,072 mol.",
      "Cường độ dòng điện của pin là 1,93 A.",
      "Nếu thay điện cực Cu bằng điện cực Ag (cùng lượng điện chuyển qua) thì khối lượng điện cực Ag tăng khoảng 7,78 g."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính khối lượng Zn tan, suy ra số mol electron (mỗi Zn nhường 2 electron), sau đó dùng Q = n·F và I = Q/t với t đổi ra giây.",
    "explanation": "Bước 1: Pin Zn–Cu: cực âm Zn → Zn²⁺ + 2e (khối lượng giảm); cực dương Cu²⁺ + 2e → Cu (khối lượng tăng). Số liệu: Zn giảm 20,00 - 17,66 = 2,34 g; Cu tăng 22,30 - 20,00 = 2,30 g.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Zn có E° = -0,76 V thấp hơn Cu (+0,34 V) nên Zn bị oxi hóa (cực âm, giảm khối lượng) và Cu²⁺ bị khử bám lên Cu (cực dương, tăng khối lượng).\nÝ b) ĐÚNG vì n(Zn tan) = 2,34/65 = 0,036 mol nên n(e) = 2 × 0,036 = 0,072 mol (khớp với 0,036 mol Cu ≈ 2,30 g).\nÝ c) SAI vì Q = 0,072 × 96 500 = 6948 C, t = 2 × 3600 = 7200 s nên I = 6948/7200 = 0,965 A, chỉ bằng một nửa 1,93 A.\nÝ d) ĐÚNG vì ở cực Ag⁺ + 1e → Ag, n(Ag) = n(e) = 0,072 mol, m = 0,072 × 108 = 7,776 g ≈ 7,78 g (mỗi mol electron cho 108 g Ag, lớn hơn 32 g Cu).\nMẹo: ở cực kim loại hóa trị 1 (Ag) số mol kim loại bằng số mol electron, ở kim loại hóa trị 2 (Zn, Cu) thì bằng một nửa."
  },
  {
    "id": "C12X_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính lượng dung dịch NaCl cần dùng để sản xuất dung dịch NaOH",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Để sản xuất 1,0 tấn dung dịch NaOH 40% bằng cách điện phân dung dịch NaCl có màng ngăn (2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂), người ta dùng dung dịch NaCl 25% theo khối lượng với hiệu suất chuyển hóa NaCl thành NaOH là 80%. Khối lượng dung dịch NaCl 25% cần dùng là bao nhiêu kg? (Na = 23, Cl = 35,5, O = 16, H = 1)",
    "answer": "2925",
    "hint": "Tính khối lượng NaOH nguyên chất trong dung dịch 40%, suy ra lượng NaCl lí thuyết, rồi chia cho hiệu suất và cho nồng độ phần trăm của dung dịch NaCl.",
    "explanation": "Bước 1: 1,0 tấn = 1000 kg dung dịch NaOH 40% chứa 1000 × 40% = 400 kg NaOH, tức 400/40 = 10 kmol NaOH. Theo phương trình, n(NaCl) lí thuyết = n(NaOH) = 10 kmol.\nBước 2: Hiệu suất 80% nên n(NaCl) thực tế = 10/0,8 = 12,5 kmol; khối lượng NaCl = 12,5 × 58,5 = 731,25 kg.\nBước 3: Dung dịch NaCl 25% nên khối lượng dung dịch = 731,25/0,25 = 2925 kg.\nKiểm tra: 2925 kg dung dịch chứa 731,25 kg NaCl; 80% chuyển hóa tức 585 kg NaCl tạo 400 kg NaOH (585/58,5 = 10 kmol), đúng yêu cầu.\nLỗi thường gặp: lấy 1,0 tấn là khối lượng NaOH nguyên chất (quên 40%), nhân với hiệu suất thay vì chia, hoặc quên chia cho nồng độ 25% của dung dịch NaCl.\nĐáp số: 2925"
  },
  {
    "id": "C12X_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điện phân Cu(NO₃)₂ và NaCl rồi hòa tan Fe trong dung dịch sau điện phân",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Điện phân dung dịch X chứa 0,1 mol Cu(NO₃)₂ và 0,1 mol NaCl (điện cực trơ, có màng ngăn) bằng dòng điện không đổi 9,65 A trong 1500 giây (hiệu suất 100%, bỏ qua sự hòa tan của khí). Cho bột Fe dư vào dung dịch sau điện phân; sau khi các phản ứng xảy ra hoàn toàn, khí NO là sản phẩm khử duy nhất của N⁺⁵ và trong dung dịch không còn Fe³⁺. Khối lượng Fe đã tan là bao nhiêu gam? (F = 96 500 C/mol; Fe = 56; làm tròn đến hàng phần trăm)",
    "answer": "2,45",
    "hint": "Xác định thành phần dung dịch sau điện phân (Cu²⁺ còn dư, H⁺, NO₃⁻), rồi bảo toàn electron: Fe nhường 2 electron (lên Fe²⁺), Cu²⁺ và NO₃⁻/H⁺ nhận electron.",
    "explanation": "Bước 1: n(e) = 9,65 × 1500/96 500 = 0,15 mol. Catode: Cu²⁺ + 2e → Cu, thu 0,075 mol Cu nên còn dư 0,025 mol Cu²⁺. Anode: Cl⁻ cho 0,05 mol Cl₂ (0,10 mol electron); 0,05 mol electron còn lại oxi hóa nước tạo 0,0125 mol O₂ và 4 × 0,0125 = 0,05 mol H⁺. Dung dịch sau điện phân: Cu²⁺ 0,025 mol; H⁺ 0,05 mol; NO₃⁻ 0,2 mol; Na⁺ 0,1 mol.\nBước 2: Fe dư, không còn Fe³⁺ nên Fe → Fe²⁺. Các quá trình nhận electron: Fe + Cu²⁺ → Fe²⁺ + Cu (0,025 mol Cu²⁺ nhận 0,05 mol electron); 3Fe + 8H⁺ + 2NO₃⁻ → 3Fe²⁺ + 2NO + 4H₂O (0,05 mol H⁺ tạo 0,0125 mol NO, nhận 3 × 0,0125 = 0,0375 mol electron).\nBước 3: Số mol electron Fe nhường = 0,05 + 0,0375 = 0,0875 mol nên n(Fe tan) = 0,0875/2 = 0,04375 mol; m = 0,04375 × 56 = 2,45 g.\nKiểm tra: Fe tan 0,04375 mol gồm 0,025 mol khử Cu²⁺ và 0,01875 mol (= 3 × 0,0125/2) khử H⁺/NO₃⁻; tổng 0,04375 mol.\nLỗi thường gặp: cho rằng Fe chỉ phản ứng với Cu²⁺ mà quên H⁺ trong môi trường có NO₃⁻ tạo NO, hoặc viết sản phẩm là Fe³⁺ dù Fe dư.\nĐáp số: 2,45"
  },
  {
    "id": "C12X_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hợp chất sắt(II): tính khử, kết tủa Fe(OH)₂ và chuẩn độ bằng KMnO₄",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một học sinh thực hiện chuỗi thí nghiệm với sắt (Fe = 56, S = 32, O = 16, H = 1): (1) hòa tan 5,6 g Fe trong dung dịch H₂SO₄ loãng dư, không có không khí, thu được dung dịch X; (2) nhỏ dung dịch NaOH vào một phần dung dịch X rồi để kết tủa ngoài không khí; (3) nhỏ dung dịch KMnO₄ 0,1M đã acid hóa vào toàn bộ dung dịch X cho đến khi hết Fe²⁺. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ở thí nghiệm (2), kết tủa Fe(OH)₂ vừa tạo ra có màu nâu đỏ.",
      "Ở thí nghiệm (3), dung dịch KMnO₄ bị mất màu vì Fe²⁺ là chất khử, bị oxi hóa thành Fe³⁺.",
      "Muối FeSO₄ trong dung dịch X (tạo ra từ 5,6 g Fe) có khối lượng 15,2 g.",
      "Để oxi hóa hết toàn bộ Fe²⁺ trong X cần 20 mL dung dịch KMnO₄ 0,1M."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Nhớ màu của Fe(OH)₂ khi mới sinh ra và sự đổi màu khi tiếp xúc không khí; tỉ lệ trong chuẩn độ là 5Fe²⁺ : 1MnO₄⁻.",
    "explanation": "Bước 1: Kiến thức nền: Fe + H₂SO₄ loãng → FeSO₄ + H₂ (Fe lên +2). Fe²⁺ có tính khử: 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O. Fe(OH)₂ mới tạo có màu trắng xanh, bị O₂ và H₂O oxi hóa thành Fe(OH)₃ màu nâu đỏ: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì Fe(OH)₂ vừa sinh ra có màu trắng xanh; màu nâu đỏ là của Fe(OH)₃ hình thành sau khi tiếp xúc với không khí.\nÝ b) ĐÚNG vì MnO₄⁻ màu tím bị khử thành Mn²⁺ gần như không màu, còn Fe²⁺ là chất khử bị oxi hóa thành Fe³⁺.\nÝ c) ĐÚNG vì n(Fe) = 5,6/56 = 0,1 mol nên n(FeSO₄) = 0,1 mol, m = 0,1 × 152 = 15,2 g.\nÝ d) SAI vì 0,1 mol Fe²⁺ cần 0,1/5 = 0,02 mol KMnO₄, thể tích dung dịch 0,1M là 0,02/0,1 = 0,2 L = 200 mL, không phải 20 mL.\nMẹo: trong chuẩn độ Fe²⁺ bằng KMnO₄ luôn chia số mol Fe²⁺ cho 5 để có số mol KMnO₄; chú ý đổi lít sang mL."
  },
  {
    "id": "C12X_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Sản xuất gang trong lò cao từ quặng hematit",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Sản xuất gang trong lò cao: nạp quặng hematit (chủ yếu Fe₂O₃), than cốc và đá vôi từ đỉnh lò, thổi không khí nóng vào phía dưới. CO sinh ra từ than cốc khử các oxide sắt ở vùng nhiệt độ cao: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Xét 2,0 tấn quặng chứa 60% Fe₂O₃ về khối lượng, phần còn lại không chứa sắt (Fe = 56, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Gang là hợp kim của sắt với carbon (khoảng 2–5% C) cùng một lượng nhỏ Si, Mn, S, P.",
      "Đá vôi trong lò cao có vai trò khử Fe₂O₃ thành Fe.",
      "Nếu hiệu suất toàn bộ quá trình là 85% và gang chứa 96% Fe thì từ 2,0 tấn quặng thu được khoảng 840 kg gang.",
      "Để khử hoàn toàn lượng Fe₂O₃ có trong 2,0 tấn quặng cần tối thiểu 22,5 kmol khí CO."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Nhớ vai trò của từng nguyên liệu (than cốc, đá vôi) trong lò cao; với ý tính toán, đổi sang kmol và phân biệt khối lượng Fe lí thuyết với khối lượng gang thực tế.",
    "explanation": "Bước 1: Lò cao: C + O₂ → CO₂; CO₂ + C → 2CO; CO khử các oxide sắt (Fe₂O₃ → Fe₃O₄ → FeO → Fe). Đá vôi CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (xỉ) nổi lên trên gang lỏng.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì gang là hợp kim Fe–C có hàm lượng carbon từ 2% đến 5%, ngoài ra còn có Si, Mn, S, P.\nÝ b) SAI vì đá vôi không khử Fe₂O₃; nó phân hủy thành CaO để hóa hợp với SiO₂ tạo xỉ CaSiO₃, còn chất khử Fe₂O₃ là CO.\nÝ c) SAI vì m(Fe₂O₃) = 2,0 × 60% = 1,2 tấn = 7,5 kmol nên n(Fe) lí thuyết = 15 kmol, tức 840 kg Fe; với H = 85% thì m(Fe) = 714 kg; gang chứa 96% Fe nên m(gang) = 714/0,96 ≈ 744 kg, không phải 840 kg (840 kg chỉ là khối lượng Fe lí thuyết).\nÝ d) ĐÚNG vì cứ 1 mol Fe₂O₃ cần 3 mol CO nên n(CO) = 3 × 7,5 = 22,5 kmol.\nMẹo: phải phân biệt khối lượng quặng, khối lượng Fe₂O₃ nguyên chất, khối lượng Fe và khối lượng gang; mỗi đại lượng cần một bước đổi riêng (nhân hàm lượng, nhân hiệu suất, chia hàm lượng Fe trong gang)."
  },
  {
    "id": "C12X_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Fe tác dụng với dung dịch HNO₃ loãng: Fe dư khử Fe³⁺",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho 11,2 g Fe vào 500 mL dung dịch HNO₃ 1M. Sau khi các phản ứng xảy ra hoàn toàn, thu được khí NO (sản phẩm khử duy nhất của N⁺⁵) và dung dịch X. Khối lượng muối có trong dung dịch X là bao nhiêu gam? (Fe = 56, N = 14, O = 16; làm tròn đến hàng phần trăm)",
    "answer": "33,75",
    "hint": "HNO₃ chỉ đủ để tạo Fe³⁺ cho một phần Fe; phần Fe còn lại tiếp tục khử Fe³⁺ thành Fe²⁺. Xác định muối cuối cùng trong dung dịch.",
    "explanation": "Bước 1: n(Fe) = 11,2/56 = 0,2 mol; n(HNO₃) = 0,5 mol. Phản ứng thứ nhất: Fe + 4HNO₃ → Fe(NO₃)₃ + NO + 2H₂O. HNO₃ hết khi n(Fe phản ứng) = 0,5/4 = 0,125 mol, tạo 0,125 mol Fe(NO₃)₃ và 0,125 mol NO; Fe còn dư 0,2 - 0,125 = 0,075 mol.\nBước 2: Fe dư khử Fe³⁺: Fe + 2Fe³⁺ → 3Fe²⁺. Cần 0,0625 mol Fe để khử hết 0,125 mol Fe³⁺ (Fe dư 0,075 mol đủ), nên toàn bộ Fe³⁺ về Fe²⁺: n(Fe²⁺) = 0,125 + 0,0625 = 0,1875 mol; Fe còn dư 0,0125 mol.\nBước 3: Muối trong X là Fe(NO₃)₂ (M = 56 + 124 = 180): m = 0,1875 × 180 = 33,75 g.\nKiểm tra: bảo toàn electron: Fe nhường 2 × 0,1875 = 0,375 mol, NO nhận 3 × 0,125 = 0,375 mol; bảo toàn N: 0,125 (NO) + 2 × 0,1875 (NO₃⁻) = 0,5 mol bằng số mol HNO₃.\nLỗi thường gặp: dừng ở Fe(NO₃)₃ (tính ra 30,25 g) mà quên Fe dư khử Fe³⁺, hoặc coi muối là Fe(NO₃)₂ ngay từ đầu rồi bỏ sót bước kiểm tra HNO₃.\nĐáp số: 33,75"
  },
  {
    "id": "C12X_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp Fe và các oxide sắt tác dụng với H₂SO₄ đặc nóng (quy đổi)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Hòa tan hết 7,68 g hỗn hợp X gồm Fe, FeO, Fe₃O₄ và Fe₂O₃ trong dung dịch H₂SO₄ đặc, nóng, dư, thu được 0,12 mol khí SO₂ (sản phẩm khử duy nhất của S⁺⁶) và dung dịch Y chỉ chứa muối trong đó sắt ở dạng Fe³⁺. Khối lượng muối trong dung dịch Y là bao nhiêu gam? (Fe = 56, O = 16; M của Fe₂(SO₄)₃ là 400; làm tròn đến hàng đơn vị)",
    "answer": "24",
    "hint": "Quy đổi hỗn hợp thành Fe và O, rồi lập hệ hai phương trình: khối lượng hỗn hợp và bảo toàn electron (Fe lên +3, O nhận 2 electron, S⁺⁶ nhận 2 electron tạo SO₂).",
    "explanation": "Bước 1: Quy đổi X thành x mol Fe và y mol O. Khối lượng: 56x + 16y = 7,68. Bảo toàn electron: Fe → Fe³⁺ nhường 3x mol electron; O nhận 2y mol; S⁺⁶ → SO₂ nhận 2 × 0,12 = 0,24 mol. Do đó 3x = 2y + 0,24.\nBước 2: Từ phương trình hai: y = (3x - 0,24)/2; thay vào phương trình một: 56x + 8(3x - 0,24) = 7,68 nên 80x = 9,60 và x = 0,12 mol; y = (0,36 - 0,24)/2 = 0,06 mol.\nBước 3: Muối là Fe₂(SO₄)₃ với n = x/2 = 0,06 mol nên m = 0,06 × 400 = 24 g.\nKiểm tra: khối lượng hỗn hợp 0,12 × 56 + 0,06 × 16 = 6,72 + 0,96 = 7,68 g, khớp với đề; 24 g muối có 0,06 mol Fe₂(SO₄)₃.\nLỗi thường gặp: quên rằng O trong oxide nhận electron (nếu bỏ qua sẽ tính n(Fe) = 0,08 mol), hoặc nhầm số mol Fe₂(SO₄)₃ bằng số mol Fe thay vì một nửa.\nĐáp số: 24"
  },
  {
    "id": "C12X_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu(OH)₂ và phức chất [Cu(NH₃)₄]²⁺",
    "category": "theory",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một học sinh thực hiện hai thí nghiệm: (1) nhỏ dung dịch NaOH dư vào dung dịch CuSO₄ thu được kết tủa Cu(OH)₂; (2) nhỏ từ từ dung dịch NH₃ đặc, dư vào kết tủa Cu(OH)₂ vừa thu được thì kết tủa tan, tạo dung dịch xanh thẫm chứa phức [Cu(NH₃)₄](OH)₂ (Cu = 64, O = 16, H = 1). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Kết tủa Cu(OH)₂ ở thí nghiệm (1) có màu xanh lam.",
      "Cu(OH)₂ tan trong dung dịch NH₃ dư vì Cu(OH)₂ là hydroxide lưỡng tính.",
      "Trong ion phức [Cu(NH₃)₄]²⁺, số phối trí của ion trung tâm Cu²⁺ là 4.",
      "Để hòa tan hết 0,1 mol Cu(OH)₂ cần tối thiểu 0,2 mol NH₃."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Phân biệt tan do tạo phức với tan do tính lưỡng tính; với ý cuối, mỗi ion Cu²⁺ liên kết với số phân tử NH₃ bằng số phối trí.",
    "explanation": "Bước 1: Kiến thức nền: Cu²⁺ + 2OH⁻ → Cu(OH)₂ (kết tủa xanh lam); Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂ (xanh thẫm). Phức chất gồm ion trung tâm liên kết với các phối tử bằng liên kết cho - nhận, số liên kết ấy gọi là số phối trí.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Cu(OH)₂ là kết tủa màu xanh lam đặc trưng của đồng(II).\nÝ b) SAI vì Cu(OH)₂ không tan trong kiềm dư (không lưỡng tính); nó tan trong NH₃ dư là do tạo phức [Cu(NH₃)₄]²⁺ bền, trong đó NH₃ là phối tử.\nÝ c) ĐÚNG vì ion Cu²⁺ liên kết với 4 phân tử NH₃ (mỗi phân tử cho một cặp electron) nên số phối trí là 4.\nÝ d) SAI vì theo phương trình Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂, 0,1 mol Cu(OH)₂ cần tối thiểu 4 × 0,1 = 0,4 mol NH₃ (0,2 mol là kết quả sai khi dùng tỉ lệ 1 : 2).\nMẹo: số phân tử NH₃ trong phản ứng tạo phức bằng số phối trí (4 đối với Cu²⁺ trong dung dịch NH₃ dư, 2 đối với Ag⁺)."
  },
  {
    "id": "C12X_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cu hòa tan trong dung dịch Fe₂(SO₄)₃ và chuẩn độ Fe²⁺",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho 6,4 g Cu vào dung dịch Fe₂(SO₄)₃ vừa đủ để hòa tan hết Cu, thu được dung dịch Y. Biết E°(Cu²⁺/Cu) = +0,34 V; E°(Fe³⁺/Fe²⁺) = +0,77 V (Cu = 64, Fe = 56, S = 32, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cu tan được trong dung dịch Fe₂(SO₄)₃ theo phương trình Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺.",
      "Để hòa tan vừa hết 6,4 g Cu cần 0,2 mol Fe₂(SO₄)₃.",
      "Dung dịch Y chứa CuSO₄ và FeSO₄ với tổng khối lượng muối là 46,4 g.",
      "Để oxi hóa hết Fe²⁺ trong Y (môi trường H₂SO₄ loãng) cần vừa đủ 80 mL dung dịch KMnO₄ 0,5M."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "So sánh E° để xác định chiều phản ứng; chú ý mỗi mol Fe₂(SO₄)₃ chứa 2 mol Fe³⁺, và tỉ lệ Fe²⁺ : MnO₄⁻ là 5 : 1.",
    "explanation": "Bước 1: E°(Fe³⁺/Fe²⁺) = +0,77 V > E°(Cu²⁺/Cu) = +0,34 V nên Fe³⁺ oxi hóa được Cu: Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺. n(Cu) = 6,4/64 = 0,1 mol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Fe³⁺ là chất oxi hóa mạnh hơn Cu²⁺ nên phản ứng xảy ra theo chiều thuận.\nÝ b) SAI vì 0,1 mol Cu cần 0,2 mol Fe³⁺, tức 0,2/2 = 0,1 mol Fe₂(SO₄)₃ (mỗi mol muối cho 2 mol Fe³⁺), không phải 0,2 mol.\nÝ c) ĐÚNG vì Y có 0,1 mol CuSO₄ (16 g) và 0,2 mol FeSO₄ (30,4 g), tổng 46,4 g; kiểm tra bảo toàn khối lượng: 6,4 + 0,1 × 400 = 46,4 g.\nÝ d) ĐÚNG vì 0,2 mol Fe²⁺ cần 0,2/5 = 0,04 mol KMnO₄, thể tích 0,04/0,5 = 0,08 L = 80 mL.\nMẹo: với muối có chỉ số (Fe₂(SO₄)₃), nhớ nhân chỉ số để có số mol ion; kiểm tra nhanh bằng bảo toàn khối lượng khi dung dịch chỉ gồm các muối."
  },
  {
    "id": "C12X_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Nung Cu trong không khí rồi hòa tan trong H₂SO₄ đặc nóng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Nung 12,8 g Cu trong không khí một thời gian, thu được 14,4 g hỗn hợp rắn X gồm Cu và CuO. Hòa tan hoàn toàn X trong dung dịch H₂SO₄ đặc, nóng, dư, thu được khí SO₂ là sản phẩm khử duy nhất của S⁺⁶. Thể tích khí SO₂ thu được ở điều kiện chuẩn (25 °C, 1 bar; 1 mol khí chiếm 24,79 L) là bao nhiêu lít? (Cu = 64, O = 16; làm tròn đến hàng phần trăm)",
    "answer": "2,48",
    "hint": "Tìm số mol O trong X từ độ tăng khối lượng, suy ra số mol Cu còn dư (chỉ Cu kim loại mới khử H₂SO₄ tạo SO₂), rồi bảo toàn electron.",
    "explanation": "Bước 1: m(O) = 14,4 - 12,8 = 1,6 g nên n(O) = 0,1 mol, tức n(CuO) = 0,1 mol. Tổng n(Cu) = 12,8/64 = 0,2 mol nên n(Cu dư) = 0,2 - 0,1 = 0,1 mol.\nBước 2: Với H₂SO₄ đặc nóng dư: CuO + H₂SO₄ → CuSO₄ + H₂O (không tạo khí); Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O. Chỉ 0,1 mol Cu dư tạo khí: n(SO₂) = n(Cu dư) = 0,1 mol (bảo toàn electron: 0,1 × 2 = 2 × n(SO₂)).\nBước 3: V(SO₂) = 0,1 × 24,79 = 2,479 L, làm tròn đến hàng phần trăm là 2,48 L.\nKiểm tra: bảo toàn electron cho toàn bộ quá trình: Cu nhường 0,2 × 2 = 0,4 mol; O₂ nhận 0,05 × 4 = 0,2 mol; SO₂ nhận 0,2 mol (n = 0,1 mol).\nLỗi thường gặp: tính n(SO₂) theo toàn bộ 0,2 mol Cu (ra 4,96 L) vì quên rằng Cu trong CuO không nhường electron cho H₂SO₄ nữa.\nĐáp số: 2,48"
  },
  {
    "id": "C12X_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tinh luyện đồng bằng điện phân với anode đồng thô chứa kẽm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Tinh luyện đồng bằng điện phân: anode là đồng thô nặng 100 g chứa 95,0% Cu và 2,6% Zn về khối lượng (còn lại là tạp chất không tan, không bị oxi hóa), catode là đồng tinh khiết, chất điện li là dung dịch CuSO₄. Điện phân với dòng điện không đổi 9,65 A trong 3000 giây (hiệu suất 100%). Coi Zn trong anode bị oxi hóa hết trước khi Cu bị oxi hóa và Zn²⁺ không bị khử ở catode. Khối lượng Cu²⁺ trong dung dịch (tính theo Cu) giảm đi bao nhiêu gam? (F = 96 500 C/mol; Zn = 65, Cu = 64; làm tròn đến hàng phần trăm)",
    "answer": "2,56",
    "hint": "Tính tổng số mol electron, trừ phần dùng để oxi hóa Zn ở anode để tìm lượng Cu tan ra; ở catode chỉ Cu²⁺ bị khử. Lượng Cu²⁺ mất đi bằng Cu bám trừ Cu tan.",
    "explanation": "Bước 1: n(e) = 9,65 × 3000/96 500 = 0,30 mol. Ở catode chỉ có Cu²⁺ + 2e → Cu (Zn²⁺ có E° thấp hơn Cu²⁺ nên không bị khử) nên n(Cu bám) = 0,30/2 = 0,15 mol, khối lượng 9,6 g.\nBước 2: Ở anode: Zn bị oxi hóa trước: n(Zn) = 2,6/65 = 0,04 mol, nhường 0,08 mol electron. Phần electron còn lại 0,30 - 0,08 = 0,22 mol oxi hóa Cu: n(Cu tan) = 0,22/2 = 0,11 mol, khối lượng 7,04 g (anode còn nhiều Cu: 95 g nên đủ).\nBước 3: Lượng Cu²⁺ trong dung dịch thay đổi = Cu tan vào - Cu bám ra = 7,04 - 9,6 = -2,56 g, tức khối lượng Cu²⁺ (tính theo Cu) giảm 2,56 g (phần thiếu hụt này bù bởi Zn²⁺ đi vào dung dịch).\nKiểm tra: điện tích dung dịch không đổi: Cu²⁺ giảm 0,04 mol, Zn²⁺ tăng 0,04 mol (0,04 × 2 = 0,08 mol điện tích cân bằng).\nLỗi thường gặp: coi toàn bộ 0,15 mol Cu tan ra từ anode (kết quả bằng 0) và quên mất Zn nhường electron trước, hoặc cho Zn²⁺ cũng bị khử ở catode.\nĐáp số: 2,56"
  },
  {
    "id": "C12X_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cân bằng chromate - dichromate và tính lưỡng tính của Cr(OH)₃",
    "category": "theory",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một học sinh làm các thí nghiệm với hợp chất của chromium: (1) nhỏ vài giọt dung dịch H₂SO₄ loãng vào dung dịch K₂CrO₄ màu vàng thì dung dịch chuyển sang màu da cam; (2) nhỏ dung dịch NaOH vào dung dịch thu được ở (1) thì màu vàng xuất hiện trở lại; (3) cho từ từ dung dịch NaOH dư vào dung dịch chứa 0,1 mol CrCl₃: đầu tiên có kết tủa xanh xám Cr(OH)₃, sau đó kết tủa tan tạo dung dịch xanh lục chứa [Cr(OH)₄]⁻. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thí nghiệm (1) liên quan đến cân bằng 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O, màu da cam là của ion Cr₂O₇²⁻.",
      "Thí nghiệm (3) chứng tỏ Cr(OH)₃ có tính lưỡng tính.",
      "Sự chuyển hóa qua lại giữa CrO₄²⁻ và Cr₂O₇²⁻ ở thí nghiệm (1) và (2) là phản ứng oxi hóa - khử.",
      "Để thu được dung dịch trong suốt ở thí nghiệm (3) cần tối thiểu 0,3 mol NaOH."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "So sánh số oxi hóa của Cr ở hai dạng ion; với ý cuối, cộng số mol NaOH dùng để tạo kết tủa và số mol NaOH dùng để hòa tan kết tủa.",
    "explanation": "Bước 1: Kiến thức nền: trong môi trường acid, 2CrO₄²⁻ (vàng) + 2H⁺ ⇌ Cr₂O₇²⁻ (da cam) + H₂O; thêm kiềm cân bằng chuyển ngược lại. Cr(OH)₃ vừa tan trong acid vừa tan trong kiềm dư: Cr(OH)₃ + OH⁻ → [Cr(OH)₄]⁻.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì thêm H⁺ làm cân bằng chuyển về phía tạo Cr₂O₇²⁻ có màu da cam.\nÝ b) ĐÚNG vì kết tủa Cr(OH)₃ tan trong NaOH dư tạo [Cr(OH)₄]⁻, chứng tỏ có tính chất của acid; đồng thời Cr(OH)₃ tan trong acid nên là hydroxide lưỡng tính.\nÝ c) SAI vì số oxi hóa của Cr trong cả CrO₄²⁻ và Cr₂O₇²⁻ đều là +6, không thay đổi nên đây là phản ứng acid - base (chuyển dịch cân bằng), không phải oxi hóa - khử.\nÝ d) SAI vì CrCl₃ + 3NaOH → Cr(OH)₃ + 3NaCl cần 0,3 mol NaOH, sau đó Cr(OH)₃ + NaOH → Na[Cr(OH)₄] cần thêm 0,1 mol; tổng tối thiểu 0,4 mol NaOH, không phải 0,3 mol.\nMẹo: Cr(III) cần 4 mol OH⁻ cho mỗi mol Cr³⁺ để chuyển thành [Cr(OH)₄]⁻ tan hoàn toàn (3 mol tạo kết tủa, 1 mol hòa tan kết tủa)."
  },
  {
    "id": "C12X_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Chuẩn độ Fe²⁺ bằng KMnO₄ và K₂Cr₂O₇",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Chuẩn độ dung dịch FeSO₄ đã acid hóa bằng dung dịch KMnO₄ 0,02M: lấy 10,0 mL dung dịch FeSO₄ thì cần vừa đủ 12,0 mL dung dịch KMnO₄ theo phương trình 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong môi trường acid, ion MnO₄⁻ màu tím bị khử thành Mn²⁺ gần như không màu.",
      "Điểm tương đương được nhận ra khi dung dịch xuất hiện màu hồng nhạt bền khoảng 30 giây, vì chỉ cần dư một giọt KMnO₄.",
      "Nồng độ của dung dịch FeSO₄ ban đầu là 0,024M.",
      "Nếu chuẩn độ chính 10,0 mL dung dịch FeSO₄ đó bằng dung dịch K₂Cr₂O₇ 0,02M (trong môi trường acid, Cr₂O₇²⁻ bị khử thành Cr³⁺) thì cần vừa đủ 10,0 mL K₂Cr₂O₇."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính số mmol MnO₄⁻ rồi nhân tỉ lệ 5 để có số mmol Fe²⁺; với K₂Cr₂O₇, mỗi ion Cr₂O₇²⁻ nhận 6 electron nên oxi hóa 6 Fe²⁺.",
    "explanation": "Bước 1: Số mmol KMnO₄ = 0,02 × 12,0 = 0,24 mmol. Theo phương trình, n(Fe²⁺) = 5 × 0,24 = 1,20 mmol trong 10,0 mL dung dịch FeSO₄.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì trong môi trường acid MnO₄⁻ (tím) + 5e → Mn²⁺ (gần như không màu) nên màu tím biến mất khi còn Fe²⁺.\nÝ b) ĐÚNG vì khi Fe²⁺ vừa hết, một giọt KMnO₄ dư làm dung dịch có màu hồng nhạt bền, đó là dấu hiệu dừng chuẩn độ (KMnO₄ vừa là thuốc thử vừa là chất chỉ thị).\nÝ c) SAI vì [Fe²⁺] = 1,20 mmol/10,0 mL = 0,12M; giá trị 0,024M là kết quả sai khi quên nhân hệ số 5 (0,24/10).\nÝ d) ĐÚNG vì Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O nên n(Cr₂O₇²⁻) = 1,20/6 = 0,20 mmol; thể tích dung dịch 0,02M là 0,20/0,02 = 10,0 mL.\nMẹo: tính theo số đương lượng electron: MnO₄⁻ nhận 5 electron, Cr₂O₇²⁻ nhận 6 electron, Fe²⁺ nhường 1 electron; n(e) của chất oxi hóa bằng n(Fe²⁺)."
  },
  {
    "id": "C12X_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cr và Fe tác dụng với dung dịch HCl loãng (không có không khí)",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hòa tan hoàn toàn 5,44 g hỗn hợp X gồm Cr và Fe bằng dung dịch HCl loãng dư (không có không khí), thu được 0,1 mol khí H₂ và dung dịch chứa muối của Cr(II) và Fe(II). Phần trăm khối lượng của Cr trong X là bao nhiêu %? (Cr = 52, Fe = 56; làm tròn đến hàng phần mười)",
    "answer": "38,2",
    "hint": "Cả Cr và Fe đều lên số oxi hóa +2 nên mỗi mol kim loại cho 1 mol H₂; lập hệ phương trình theo tổng số mol và theo khối lượng hỗn hợp.",
    "explanation": "Bước 1: Phản ứng: Cr + 2HCl → CrCl₂ + H₂ và Fe + 2HCl → FeCl₂ + H₂ (không có không khí nên Cr²⁺ không bị oxi hóa thành Cr³⁺). Gọi x = n(Cr), y = n(Fe).\nBước 2: Lập hệ: x + y = 0,1 (theo số mol H₂) và 52x + 56y = 5,44 (theo khối lượng hỗn hợp). Thay y = 0,1 - x: 52x + 5,6 - 56x = 5,44 nên 4x = 0,16 và x = 0,04 mol; y = 0,06 mol.\nBước 3: m(Cr) = 0,04 × 52 = 2,08 g; %m(Cr) = 2,08/5,44 × 100% ≈ 38,24%, làm tròn đến hàng phần mười là 38,2%.\nKiểm tra: khối lượng Fe = 0,06 × 56 = 3,36 g; tổng 2,08 + 3,36 = 5,44 g, đúng với đề; số mol H₂ 0,04 + 0,06 = 0,10 mol.\nLỗi thường gặp: cho rằng Cr tạo CrCl₃ (thoát 1,5 mol H₂ mỗi mol Cr) nên lập sai hệ, hoặc nhầm đáp số là phần trăm của Fe (61,8%).\nĐáp số: 38,2"
  },
  {
    "id": "C12X_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Xác định nồng độ Fe₂(SO₄)₃ từ chuẩn độ KMnO₄ và kết tủa nung",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Dung dịch X chứa FeSO₄ và Fe₂(SO₄)₃. Thí nghiệm 1: lấy 20,0 mL X, acid hóa rồi chuẩn độ bằng dung dịch KMnO₄ 0,10M thì cần vừa đủ 12,0 mL. Thí nghiệm 2: lấy 20,0 mL X, cho dung dịch NaOH dư vào, lọc lấy kết tủa rồi nung trong không khí đến khối lượng không đổi, thu được 1,12 g chất rắn Fe₂O₃. Nồng độ mol của Fe₂(SO₄)₃ trong X là bao nhiêu M? (Fe = 56, O = 16; làm tròn đến hàng phần mười)",
    "answer": "0,2",
    "hint": "Thí nghiệm 1 chỉ cho số mol Fe²⁺; thí nghiệm 2 cho tổng số mol Fe (cả Fe²⁺ và Fe³⁺). Hiệu hai giá trị là số mol Fe³⁺, chú ý mỗi mol Fe₂(SO₄)₃ chứa 2 mol Fe³⁺.",
    "explanation": "Bước 1: Thí nghiệm 1: n(MnO₄⁻) = 0,10 × 0,012 = 0,0012 mol; 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O nên n(Fe²⁺) = 5 × 0,0012 = 0,006 mol (Fe³⁺ không phản ứng với KMnO₄).\nBước 2: Thí nghiệm 2: Fe²⁺ và Fe³⁺ đều tạo hydroxide, nung ngoài không khí đều chuyển thành Fe₂O₃. n(Fe₂O₃) = 1,12/160 = 0,007 mol nên tổng n(Fe) = 2 × 0,007 = 0,014 mol. Do đó n(Fe³⁺) = 0,014 - 0,006 = 0,008 mol.\nBước 3: n(Fe₂(SO₄)₃) = 0,008/2 = 0,004 mol trong 20,0 mL = 0,020 L nên nồng độ = 0,004/0,020 = 0,2M.\nKiểm tra: nồng độ FeSO₄ là 0,006/0,020 = 0,3M; tổng Fe = 0,3 + 2 × 0,2 = 0,7M, tức 0,014 mol trong 20 mL, khớp với dữ kiện nung.\nLỗi thường gặp: coi toàn bộ Fe trong Fe₂O₃ là Fe³⁺ ban đầu (bỏ qua Fe²⁺), hoặc quên chia 2 khi chuyển từ số mol Fe³⁺ sang số mol Fe₂(SO₄)₃.\nĐáp số: 0,2"
  },
  {
    "id": "C12X_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phối tử, số phối trí và số oxi hóa trong phức chất",
    "category": "theory",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho các phức chất: [Cu(NH₃)₄]SO₄, ion phức [Fe(CN)₆]³⁻ và [Co(NH₃)₆]Cl₃ (Co = 59, N = 14, H = 1, Cl = 35,5, Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Số phối trí của Cu²⁺ trong [Cu(NH₃)₄]²⁺ là 4 và của Fe³⁺ trong [Fe(CN)₆]³⁻ là 6.",
      "Các phân tử H₂O và CH₄ đều có thể đóng vai trò phối tử vì đều có cặp electron chưa liên kết.",
      "Trong ion phức [Fe(CN)₆]³⁻, số oxi hóa của sắt là +2.",
      "Hòa tan 0,1 mol [Co(NH₃)₆]Cl₃ vào nước rồi thêm dung dịch AgNO₃ dư thì thu được 43,05 g kết tủa AgCl."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Phối tử phải có cặp electron chưa liên kết để cho ion trung tâm; số oxi hóa của ion trung tâm tìm từ điện tích ion phức và điện tích phối tử; chỉ Cl⁻ ngoài cầu nội mới kết tủa với Ag⁺.",
    "explanation": "Bước 1: Phức chất gồm ion trung tâm liên kết với các phối tử (phân tử hoặc ion có cặp electron chưa liên kết) bằng liên kết cho - nhận; số liên kết đó là số phối trí. Điện tích ion phức = số oxi hóa ion trung tâm + tổng điện tích các phối tử.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì [Cu(NH₃)₄]²⁺ có 4 phối tử NH₃ liên kết với Cu²⁺ và [Fe(CN)₆]³⁻ có 6 phối tử CN⁻ liên kết với Fe³⁺.\nÝ b) SAI vì H₂O có cặp electron chưa liên kết ở nguyên tử O nên làm được phối tử, còn CH₄ không có cặp electron chưa liên kết (cả 4 electron hóa trị của C đã tạo liên kết) nên không thể làm phối tử.\nÝ c) SAI vì điện tích ion phức là -3, mỗi CN⁻ mang điện tích -1 nên 6 phối tử cho -6; số oxi hóa của Fe là -3 - (-6) = +3 (không phải +2).\nÝ d) ĐÚNG vì [Co(NH₃)₆]Cl₃ phân li thành [Co(NH₃)₆]³⁺ và 3Cl⁻ ở ngoài cầu nội; 0,1 mol phức cho 0,3 mol Cl⁻ nên n(AgCl) = 0,3 mol, m = 0,3 × 143,5 = 43,05 g.\nMẹo: số oxi hóa ion trung tâm = điện tích ion phức trừ tổng điện tích các phối tử; chỉ phối tử trong cầu nội không phân li ra ion tự do."
  },
  {
    "id": "C12X_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thí nghiệm Werner xác định công thức phức chất của cobalt(III)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Alfred Werner nghiên cứu ba phức chất của cobalt(III) có công thức thực nghiệm CoCl₃·6NH₃, CoCl₃·5NH₃ và CoCl₃·4NH₃. Hòa tan 0,01 mol mỗi chất vào nước rồi thêm dung dịch AgNO₃ dư thì thu được kết tủa AgCl lần lượt là 0,03 mol; 0,02 mol và 0,01 mol (chỉ ion Cl⁻ ở ngoài cầu nội mới tạo kết tủa). Số phối trí của Co³⁺ trong cả ba chất đều bằng 6 (Ag = 108, Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "CoCl₃·6NH₃ có công thức cấu tạo là [Co(NH₃)₆]Cl₃.",
      "CoCl₃·5NH₃ có công thức cấu tạo là [Co(NH₃)₅Cl]Cl₂, trong đó một ion Cl⁻ nằm trong cầu nội và đóng vai trò phối tử.",
      "CoCl₃·4NH₃ có công thức cấu tạo là [Co(NH₃)₄]Cl₃.",
      "Tổng khối lượng AgCl thu được ở cả ba thí nghiệm là 8,61 g."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Số mol AgCl trên mỗi mol phức cho biết số ion Cl⁻ tự do; phần Cl⁻ còn lại phải nằm trong cầu nội để đủ số phối trí 6.",
    "explanation": "Bước 1: Mỗi mol phức cho số mol AgCl bằng số ion Cl⁻ ở ngoài cầu nội. Số Cl⁻ trong cầu nội = 3 - (số Cl⁻ ngoài); số phối trí = số NH₃ + số Cl⁻ trong cầu nội = 6.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 0,01 mol cho 0,03 mol AgCl nên cả 3 Cl⁻ ở ngoài cầu nội, 6 phối tử NH₃ ở trong: [Co(NH₃)₆]Cl₃ (số phối trí 6).\nÝ b) ĐÚNG vì 0,01 mol cho 0,02 mol AgCl nên có 2 Cl⁻ tự do và 1 Cl⁻ trong cầu nội; cầu nội gồm 5 NH₃ và 1 Cl⁻ (đủ số phối trí 6): [Co(NH₃)₅Cl]Cl₂.\nÝ c) SAI vì 0,01 mol cho 0,01 mol AgCl nên chỉ có 1 Cl⁻ tự do, còn 2 Cl⁻ nằm trong cầu nội cùng 4 NH₃ (4 + 2 = 6): công thức đúng là [Co(NH₃)₄Cl₂]Cl; công thức [Co(NH₃)₄]Cl₃ chỉ có số phối trí 4 và không cho đúng 0,01 mol AgCl.\nÝ d) ĐÚNG vì tổng n(AgCl) = 0,03 + 0,02 + 0,01 = 0,06 mol, khối lượng 0,06 × 143,5 = 8,61 g.\nMẹo: luôn kiểm tra điều kiện số phối trí = 6 sau khi xác định số Cl⁻ tự do từ thí nghiệm với AgNO₃."
  },
  {
    "id": "C12X_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kết tủa AgCl từ phức chất [Co(NH₃)₅Cl]Cl₂",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hòa tan hoàn toàn 25,05 g phức chất [Co(NH₃)₅Cl]Cl₂ (M = 250,5 g/mol) vào nước, sau đó thêm dung dịch AgNO₃ dư. Biết chỉ các ion Cl⁻ ở ngoài cầu nội mới tạo kết tủa với Ag⁺. Khối lượng kết tủa AgCl thu được là bao nhiêu gam? (Ag = 108, Cl = 35,5; làm tròn đến hàng phần mười)",
    "answer": "28,7",
    "hint": "Xác định số ion Cl⁻ ở ngoài cầu nội trong một đơn vị công thức, rồi nhân với số mol phức và khối lượng mol AgCl.",
    "explanation": "Bước 1: Trong [Co(NH₃)₅Cl]Cl₂, cầu nội gồm Co³⁺, 5 NH₃ và 1 Cl⁻; còn 2 ion Cl⁻ nằm ngoài cầu nội và phân li ra: [Co(NH₃)₅Cl]Cl₂ → [Co(NH₃)₅Cl]²⁺ + 2Cl⁻.\nBước 2: n(phức) = 25,05/250,5 = 0,1 mol nên n(Cl⁻ tự do) = 2 × 0,1 = 0,2 mol. Phản ứng: Ag⁺ + Cl⁻ → AgCl↓ nên n(AgCl) = 0,2 mol.\nBước 3: m(AgCl) = 0,2 × 143,5 = 28,7 g.\nKiểm tra: nếu cả 3 Cl⁻ đều kết tủa thì được 43,05 g; ở đây Cl⁻ trong cầu nội không kết tủa nên chỉ 2/3 lượng đó (28,7 g).\nLỗi thường gặp: tính cả Cl⁻ trong cầu nội (ra 43,05 g), hoặc quên đổi số mol phức từ khối lượng với M = 250,5.\nĐáp số: 28,7"
  },
  {
    "id": "C12X_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hòa tan hỗn hợp AgCl và Cu(OH)₂ bằng dung dịch NH₃ (tạo phức)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Hỗn hợp X gồm AgCl và Cu(OH)₂ có khối lượng 4,83 g, trong đó số mol hai chất bằng nhau. Hòa tan hoàn toàn X bằng dung dịch NH₃ 2M, thu được dung dịch chứa các phức [Ag(NH₃)₂]Cl và [Cu(NH₃)₄](OH)₂. Thể tích dung dịch NH₃ 2M tối thiểu cần dùng là bao nhiêu mL? (Ag = 108, Cl = 35,5, Cu = 64, O = 16, H = 1; làm tròn đến hàng đơn vị)",
    "answer": "60",
    "hint": "Tìm số mol mỗi chất từ khối lượng hỗn hợp và điều kiện số mol bằng nhau; sau đó cộng số mol NH₃ theo số phối trí của từng phức (2 đối với Ag⁺, 4 đối với Cu²⁺).",
    "explanation": "Bước 1: Phản ứng tạo phức: AgCl + 2NH₃ → [Ag(NH₃)₂]Cl và Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂. Gọi n là số mol mỗi chất: (143,5 + 98) × n = 4,83 nên 241,5n = 4,83 và n = 0,02 mol.\nBước 2: n(NH₃) cần = 2 × 0,02 + 4 × 0,02 = 0,04 + 0,08 = 0,12 mol.\nBước 3: Thể tích dung dịch NH₃ 2M tối thiểu = 0,12/2 = 0,06 L = 60 mL.\nKiểm tra: khối lượng AgCl 0,02 × 143,5 = 2,87 g và Cu(OH)₂ 0,02 × 98 = 1,96 g, tổng 4,83 g, đúng với đề.\nLỗi thường gặp: dùng cùng hệ số 2 cho cả hai phức, hoặc không tính số mol riêng của từng chất dẫn tới chia khối lượng sai khối lượng mol.\nĐáp số: 60"
  },
  {
    "id": "C12X_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Xử lí nước thải chứa ion Cu²⁺ bằng vôi tôi",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một xưởng mạ thải ra 1,0 m³ nước thải chứa ion Cu²⁺ với nồng độ 0,010 mol/L. Để xử lí, người ta thêm vôi tôi Ca(OH)₂ dư để kết tủa Cu²⁺ dưới dạng Cu(OH)₂, rồi lọc bỏ bùn (Ca = 40, O = 16, H = 1, Cu = 64, Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thêm Ca(OH)₂ làm tăng pH của nước thải và Cu²⁺ kết tủa thành Cu(OH)₂ màu xanh lam.",
      "Có thể dùng dung dịch NaCl dư để kết tủa Cu²⁺ trong nước thải vì CuCl₂ ít tan trong nước.",
      "Để kết tủa hết Cu²⁺ trong nước thải cần tối thiểu 1,48 kg Ca(OH)₂.",
      "Khối lượng Cu(OH)₂ thu được tối đa là 0,98 kg."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính số mol Cu²⁺ trong 1,0 m³ (1000 L); tỉ lệ Cu²⁺ : OH⁻ : Ca(OH)₂ lần lượt là 1 : 2 : 1.",
    "explanation": "Bước 1: Phương pháp kết tủa hydroxide: Cu²⁺ + 2OH⁻ → Cu(OH)₂↓; Ca(OH)₂ vừa cung cấp OH⁻ vừa rẻ tiền nên được dùng để xử lí ion kim loại nặng. n(Cu²⁺) = 0,010 × 1000 = 10 mol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Ca(OH)₂ tan một phần cung cấp OH⁻, làm pH tăng và Cu²⁺ kết tủa thành Cu(OH)₂ màu xanh lam.\nÝ b) SAI vì CuCl₂ tan tốt trong nước nên không tạo kết tủa với NaCl; không thể dùng NaCl để loại Cu²⁺.\nÝ c) SAI vì cứ 1 mol Cu²⁺ cần 1 mol Ca(OH)₂ (cung cấp 2 mol OH⁻) nên n(Ca(OH)₂) = 10 mol, m = 10 × 74 = 740 g = 0,74 kg (1,48 kg là kết quả sai khi nhân đôi hệ số).\nÝ d) ĐÚNG vì n(Cu(OH)₂) = n(Cu²⁺) = 10 mol, m = 10 × 98 = 980 g = 0,98 kg.\nMẹo: bùn Cu(OH)₂ vẫn chứa kim loại nặng nên phải thu gom và xử lí riêng, không được đổ trực tiếp ra môi trường."
  },
  {
    "id": "C12X_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Mưa acid: pH, lượng HNO₃ và lượng CaCO₃ trung hòa",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một mẫu nước mưa thu được ở khu công nghiệp có pH = 4,0; coi acid trong nước mưa chủ yếu là HNO₃ phân li hoàn toàn. Trong một trận mưa, lượng nước mưa rơi xuống một hồ chứa là 10 m³ (H = 1, N = 14, O = 16, Ca = 40, C = 12). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mưa acid chủ yếu do khí CO₂ gây ra.",
      "Nước mưa tự nhiên (có hòa tan CO₂) có pH khoảng 5,6; nước mưa có pH nhỏ hơn 5,6 được xem là mưa acid.",
      "Lượng HNO₃ có trong 10 m³ nước mưa đó là 63 g.",
      "Để trung hòa hết lượng acid trên cần tối thiểu 100 g CaCO₃."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Từ pH suy ra nồng độ H⁺, nhân với thể tích (đổi m³ sang lít); CaCO₃ phản ứng với H⁺ theo tỉ lệ 1 : 2.",
    "explanation": "Bước 1: Nguyên nhân mưa acid là SO₂ và NOx từ đốt nhiên liệu hóa thạch, luyện kim, động cơ: SO₂ → H₂SO₄ và NO₂ → HNO₃ trong khí quyển. pH = 4,0 nên [H⁺] = 10⁻⁴ M; HNO₃ → H⁺ + NO₃⁻.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì CO₂ gây hiệu ứng nhà kính, nó chỉ làm nước mưa có pH khoảng 5,6; mưa acid chủ yếu do SO₂ và các oxide của nitrogen (NO₂).\nÝ b) ĐÚNG vì nước mưa tự nhiên có CO₂ hòa tan nên hơi acid (pH ≈ 5,6); mưa có pH < 5,6 coi là mưa acid.\nÝ c) ĐÚNG vì 10 m³ = 10 000 L, n(H⁺) = 10⁻⁴ × 10 000 = 1 mol nên n(HNO₃) = 1 mol, khối lượng 63 g.\nÝ d) SAI vì CaCO₃ + 2H⁺ → Ca²⁺ + CO₂ + H₂O nên n(CaCO₃) = 1/2 = 0,5 mol, khối lượng 0,5 × 100 = 50 g (100 g là kết quả sai khi lấy tỉ lệ 1 : 1).\nMẹo: đổi thể tích về lít trước khi nhân với nồng độ mol/L; mỗi mol CaCO₃ trung hòa 2 mol H⁺."
  },
  {
    "id": "C12X_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Xử lí SO₂ trong khí thải bằng huyền phù Ca(OH)₂",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một nhà máy thải ra 5000 m³ khí thải mỗi giờ, chứa 0,1% SO₂ theo thể tích. Khí thải được xử lí bằng huyền phù Ca(OH)₂ dư theo phản ứng SO₂ + Ca(OH)₂ → CaSO₃ + H₂O. Khối lượng CaSO₃ (M = 120 g/mol) tạo thành sau 1 giờ là bao nhiêu kg? (Coi thể tích khí đo ở điều kiện chuẩn, 1 mol khí chiếm 24,79 L; làm tròn đến hàng phần mười)",
    "answer": "24,2",
    "hint": "Tính thể tích SO₂ từ phần trăm thể tích, đổi m³ sang lít để tính số mol; tỉ lệ SO₂ : CaSO₃ là 1 : 1.",
    "explanation": "Bước 1: Thể tích SO₂ = 5000 m³ × 0,1% = 5 m³ = 5000 L. Số mol SO₂ = 5000/24,79 ≈ 201,7 mol.\nBước 2: Theo phương trình SO₂ + Ca(OH)₂ → CaSO₃ + H₂O, n(CaSO₃) = n(SO₂) ≈ 201,7 mol.\nBước 3: m(CaSO₃) = 201,7 × 120 ≈ 24 203 g ≈ 24,2 kg.\nKiểm tra: 24,2 kg CaSO₃ ứng với 24 200/120 ≈ 201,7 mol, khớp với số mol SO₂; khối lượng SO₂ là 201,7 × 64 ≈ 12,9 kg.\nLỗi thường gặp: dùng 1 m³ = 22,4 L hoặc quên đổi m³ sang lít (kết quả lệch 1000 lần), hoặc tính phần trăm 0,1% thành 0,1 (ra giá trị gấp 100 lần).\nĐáp số: 24,2"
  },
  {
    "id": "C12X_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Xử lí Cr(VI) trong nước thải bằng FeSO₄ rồi kết tủa hydroxide",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Nước thải của một xưởng mạ chứa K₂Cr₂O₇ với nồng độ 0,294 g/L. Để xử lí 1,0 m³ nước thải này, người ta cho FeSO₄ vừa đủ vào môi trường acid để khử Cr₂O₇²⁻ thành Cr³⁺ (Fe²⁺ bị oxi hóa thành Fe³⁺), sau đó nâng pH bằng vôi để kết tủa hoàn toàn Cr³⁺ và Fe³⁺ dưới dạng hydroxide. Tổng khối lượng kết tủa Cr(OH)₃ và Fe(OH)₃ thu được là bao nhiêu kg? (K₂Cr₂O₇ = 294; Cr(OH)₃ = 103; Fe(OH)₃ = 107; làm tròn đến hàng phần trăm)",
    "answer": "0,85",
    "hint": "Viết phương trình Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O, tính số mol K₂Cr₂O₇ trong 1000 L rồi suy ra số mol hai hydroxide.",
    "explanation": "Bước 1: m(K₂Cr₂O₇) trong 1,0 m³ = 0,294 × 1000 = 294 g nên n = 294/294 = 1 mol. Phương trình khử: Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O.\nBước 2: Từ 1 mol K₂Cr₂O₇ thu được 2 mol Cr³⁺ và 6 mol Fe³⁺ (khi FeSO₄ vừa đủ). Nâng pH: Cr³⁺ + 3OH⁻ → Cr(OH)₃↓ và Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ nên thu 2 mol Cr(OH)₃ và 6 mol Fe(OH)₃.\nBước 3: m = 2 × 103 + 6 × 107 = 206 + 642 = 848 g = 0,848 kg, làm tròn đến hàng phần trăm là 0,85 kg.\nKiểm tra: lượng sắt dùng để khử là 6 mol Fe²⁺ (912 g FeSO₄, M = 152), cũng là 6 mol Fe trong kết tủa; khối lượng bùn gồm 0,206 kg Cr(OH)₃ và 0,642 kg Fe(OH)₃.\nLỗi thường gặp: quên rằng 1 mol K₂Cr₂O₇ chứa 2 mol Cr, hoặc bỏ sót kết tủa Fe(OH)₃ (chỉ ra 0,21 kg), hoặc dùng tỉ lệ 1 : 3 thay vì 1 : 6 giữa Cr₂O₇²⁻ và Fe²⁺.\nĐáp số: 0,85"
  },
  {
    "id": "C12X_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp methylamine và ethylamine: tính base, muối và đốt cháy",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hỗn hợp X gồm 0,1 mol methylamine (CH₃NH₂) và 0,1 mol ethylamine (C₂H₅NH₂) (H = 1, C = 12, N = 14, Cl = 35,5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Dung dịch của cả hai amine đều làm quỳ tím chuyển sang màu xanh.",
      "Hỗn hợp X tác dụng vừa đủ với 100 mL dung dịch HCl 1M.",
      "Khối lượng muối thu được khi cho X tác dụng vừa đủ với dung dịch HCl là 14,9 g.",
      "Đốt cháy hoàn toàn X thu được 0,3 mol CO₂ và 0,6 mol H₂O."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Amine no đơn chức có tính base nhờ cặp electron trên nitrogen và phản ứng 1 : 1 với HCl; viết phương trình đốt cháy để tìm số mol CO₂ và H₂O theo công thức của từng amine.",
    "explanation": "Bước 1: Amine no, đơn chức, mạch hở có tính base yếu: RNH₂ + HCl → RNH₃Cl (tỉ lệ 1 : 1); m(X) = 0,1 × 31 + 0,1 × 45 = 7,6 g. Đốt cháy: CH₃NH₂ (CH₅N) và C₂H₅NH₂ (C₂H₇N).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cặp electron chưa liên kết của N nhận H⁺ từ nước tạo OH⁻ nên dung dịch có tính base, làm quỳ tím hóa xanh.\nÝ b) SAI vì n(amine) = 0,1 + 0,1 = 0,2 mol cần 0,2 mol HCl, tức 200 mL dung dịch HCl 1M (không phải 100 mL).\nÝ c) ĐÚNG vì theo bảo toàn khối lượng m(muối) = m(X) + m(HCl) = 7,6 + 0,2 × 36,5 = 7,6 + 7,3 = 14,9 g.\nÝ d) ĐÚNG vì CO₂: 0,1 × 1 + 0,1 × 2 = 0,3 mol; H₂O: CH₅N cho 2,5 mol H₂O/mol nên 0,25 mol và C₂H₇N cho 3,5 mol/mol nên 0,35 mol, tổng 0,6 mol.\nMẹo: số mol H₂O khi đốt amine no đơn chức CnH2n+3N là (2n + 3)/2 mol cho mỗi mol amine."
  },
  {
    "id": "C12X_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp saccharose và maltose: thủy phân và phản ứng tráng bạc",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Hỗn hợp X gồm 0,10 mol saccharose và 0,05 mol maltose (cùng công thức phân tử C₁₂H₂₂O₁₁). Các phản ứng đều xảy ra hoàn toàn (Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khi thủy phân hoàn toàn, saccharose tạo glucose và fructose, còn maltose chỉ tạo glucose.",
      "Cả saccharose và maltose đều tham gia phản ứng tráng bạc khi chưa bị thủy phân.",
      "Cho X (chưa thủy phân) tác dụng với lượng dư AgNO₃/NH₃ đun nóng thì thu được 21,6 g Ag.",
      "Thủy phân hoàn toàn X rồi cho toàn bộ sản phẩm tác dụng với lượng dư AgNO₃/NH₃ đun nóng thì thu được 64,8 g Ag."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Chỉ chất còn nhóm -CHO tự do (hoặc dạng mở vòng) mới tráng bạc; sau thủy phân, cả glucose và fructose đều cho phản ứng tráng bạc theo tỉ lệ 1 : 2.",
    "explanation": "Bước 1: Saccharose (glucose + fructose liên kết qua cả hai nhóm OH hemiacetal) không còn nhóm -CHO nên không tráng bạc; maltose (hai gốc glucose) còn một nhóm hemiacetal tự do nên có tính khử và tráng bạc. Thủy phân: saccharose → glucose + fructose; maltose → 2 glucose. Glucose và fructose đều cho 2Ag/mol (fructose chuyển thành glucose trong môi trường kiềm).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì saccharose + H₂O → glucose + fructose, còn maltose + H₂O → 2 glucose.\nÝ b) SAI vì chỉ maltose tráng bạc; saccharose không có nhóm -CHO tự do nên không tráng bạc.\nÝ c) SAI vì khi chưa thủy phân chỉ 0,05 mol maltose tráng bạc: n(Ag) = 2 × 0,05 = 0,1 mol, m = 10,8 g (không phải 21,6 g).\nÝ d) ĐÚNG vì sau thủy phân có glucose 0,10 + 0,10 = 0,20 mol (từ saccharose và maltose), cộng fructose 0,10 mol, tổng 0,30 mol monosaccharide; n(Ag) = 2 × 0,30 = 0,60 mol, m = 0,60 × 108 = 64,8 g.\nMẹo: nhớ saccharose không tráng bạc nhưng sau thủy phân thì có; số mol monosaccharide tạo thành bằng 2 lần số mol disaccharide ban đầu (0,15 × 2 = 0,30)."
  },
  {
    "id": "C12X_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp hai ester no đơn chức: thành phần phần trăm theo phản ứng đốt cháy",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Hỗn hợp X gồm methyl acetate (CH₃COOCH₃) và ethyl acetate (CH₃COOC₂H₅), đều là ester no, đơn chức, mạch hở. Đốt cháy hoàn toàn 0,3 mol X bằng O₂ dư thu được 1,1 mol CO₂. Phần trăm khối lượng của ethyl acetate trong X là bao nhiêu %? (H = 1, C = 12, O = 16; làm tròn đến hàng phần mười)",
    "answer": "70,4",
    "hint": "Lập hệ hai phương trình theo tổng số mol hỗn hợp và theo số mol CO₂ (methyl acetate có 3 C, ethyl acetate có 4 C).",
    "explanation": "Bước 1: Công thức: CH₃COOCH₃ là C₃H₆O₂ (M = 74) và CH₃COOC₂H₅ là C₄H₈O₂ (M = 88). Gọi x = n(C₃H₆O₂), y = n(C₄H₈O₂); bảo toàn carbon: n(CO₂) = 3x + 4y.\nBước 2: Lập hệ: x + y = 0,3 và 3x + 4y = 1,1. Từ phương trình một: x = 0,3 - y; thế vào phương trình hai: 0,9 - 3y + 4y = 1,1 nên y = 0,2 mol; x = 0,1 mol.\nBước 3: m(C₃H₆O₂) = 0,1 × 74 = 7,4 g; m(C₄H₈O₂) = 0,2 × 88 = 17,6 g; m(X) = 25,0 g. %m(ethyl acetate) = 17,6/25,0 × 100% = 70,4%.\nKiểm tra: số mol CO₂ = 3 × 0,1 + 4 × 0,2 = 1,1 mol, đúng đề; tổng 0,1 + 0,2 = 0,3 mol.\nLỗi thường gặp: tính phần trăm theo số mol (66,7%) thay vì theo khối lượng, hoặc nhầm số nguyên tử C của ethyl acetate là 3.\nĐáp số: 70,4"
  },
  {
    "id": "C12X_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thủy phân hỗn hợp peptide trong dung dịch NaOH dư",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Hỗn hợp E gồm 0,10 mol tripeptide Gly-Gly-Ala và 0,05 mol tetrapeptide Gly-Ala-Ala-Ala (các peptide đều mạch hở). Thủy phân hoàn toàn E trong dung dịch NaOH dư, thu được dung dịch chứa muối của glycine và alanine. Khối lượng muối thu được là bao nhiêu gam? (M của H₂NCH₂COONa là 97 và của H₂NCH(CH₃)COONa là 111; làm tròn đến hàng đơn vị)",
    "answer": "52",
    "hint": "Đếm tổng số mol gốc Gly và gốc Ala trong hỗn hợp E (mỗi gốc cho một mol muối tương ứng), rồi nhân với khối lượng mol muối.",
    "explanation": "Bước 1: Thủy phân peptide trong kiềm dư cho muối natri của các α-amino acid: mỗi gốc Gly cho H₂NCH₂COONa (97), mỗi gốc Ala cho H₂NCH(CH₃)COONa (111). Cần đếm số gốc trong hỗn hợp E.\nBước 2: Từ 0,10 mol Gly-Gly-Ala: Gly = 0,10 × 2 = 0,20 mol, Ala = 0,10 mol. Từ 0,05 mol Gly-Ala-Ala-Ala: Gly = 0,05 mol, Ala = 0,05 × 3 = 0,15 mol. Tổng n(Gly) = 0,25 mol; n(Ala) = 0,25 mol.\nBước 3: m(muối) = 0,25 × 97 + 0,25 × 111 = 24,25 + 27,75 = 52,0 g.\nKiểm tra bằng bảo toàn khối lượng: m(E) = 0,10 × 203 + 0,05 × 288 = 34,7 g; NaOH phản ứng = 0,10 × 3 + 0,05 × 4 = 0,5 mol (20 g); nước tạo thành khi trung hòa 0,5 mol COOH là 9 g, nước tham gia thủy phân 0,10 × 2 + 0,05 × 3 = 0,35 mol (6,3 g); 34,7 + 20 + 6,3 - 9 = 52,0 g.\nLỗi thường gặp: đếm sai số gốc amino acid, hoặc dùng muối của amino acid tự do (75, 89) thay vì muối natri.\nĐáp số: 52"
  },
  {
    "id": "C12X_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất của glucose qua các thí nghiệm với Cu(OH)₂ và AgNO₃/NH₃",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một học sinh tiến hành thí nghiệm với dung dịch glucose 1%: thí nghiệm (1): nhỏ vài giọt dung dịch CuSO₄ vào dung dịch NaOH dư để tạo Cu(OH)₂, thêm dung dịch glucose, lắc nhẹ thì kết tủa tan, thu được dung dịch xanh lam; thí nghiệm (2): đun nóng dung dịch thu được ở (1) thì xuất hiện kết tủa màu đỏ gạch; thí nghiệm (3): cho dung dịch glucose vào dung dịch AgNO₃ trong NH₃ rồi đun nóng nhẹ thì có lớp bạc bám trên thành ống nghiệm (C = 12, H = 1, O = 16, Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thí nghiệm (1) chứng tỏ phân tử glucose có nhiều nhóm -OH liền kề nhau.",
      "Kết tủa màu đỏ gạch ở thí nghiệm (2) là CuO.",
      "Saccharose cũng cho kết tủa màu đỏ gạch khi đun nóng với Cu(OH)₂ trong môi trường kiềm như glucose.",
      "Cho 18 g glucose phản ứng hoàn toàn ở thí nghiệm (3) thì thu được 21,6 g Ag."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Phân biệt phản ứng ở nhiệt độ thường (tạo phức với nhiều nhóm -OH) với phản ứng khi đun nóng (thể hiện nhóm -CHO); glucose cho 2 mol Ag trên mỗi mol.",
    "explanation": "Bước 1: Glucose C₆H₁₂O₆ có 5 nhóm -OH liền kề nhau và 1 nhóm -CHO (dạng mạch hở). Với Cu(OH)₂/NaOH ở nhiệt độ thường: tạo phức xanh lam; khi đun nóng, nhóm -CHO khử Cu²⁺ thành Cu₂O đỏ gạch. Với AgNO₃/NH₃: -CHO khử Ag⁺ thành Ag.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Cu(OH)₂ hòa tan tạo dung dịch xanh lam ở nhiệt độ thường là đặc trưng của hợp chất có nhiều nhóm -OH liền kề (polyalcohol).\nÝ b) SAI vì kết tủa đỏ gạch là Cu₂O (copper(I) oxide), không phải CuO (màu đen).\nÝ c) SAI vì saccharose chỉ tạo phức xanh lam ở nhiệt độ thường (do có nhiều nhóm -OH) nhưng không có nhóm -CHO nên đun nóng không tạo kết tủa đỏ gạch.\nÝ d) ĐÚNG vì n(glucose) = 18/180 = 0,1 mol; C₆H₁₂O₆ → 2Ag nên n(Ag) = 0,2 mol, m = 0,2 × 108 = 21,6 g.\nMẹo: nhớ cặp \"tạo phức xanh lam ⇒ nhiều -OH kề nhau; Cu₂O hoặc Ag ⇒ có nhóm -CHO\" để phân biệt glucose, fructose, saccharose, tinh bột."
  },
  {
    "id": "C12X_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Fe và Cu tác dụng với dung dịch AgNO₃: thứ tự phản ứng và thành phần dung dịch",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho 2,8 g Fe và 3,2 g Cu vào 220 mL dung dịch AgNO₃ 1M, khuấy đều để các phản ứng xảy ra hoàn toàn. Biết E°(Fe²⁺/Fe) = -0,44 V; E°(Cu²⁺/Cu) = +0,34 V; E°(Fe³⁺/Fe²⁺) = +0,77 V; E°(Ag⁺/Ag) = +0,80 V (Fe = 56, Cu = 64, Ag = 108). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong các chất khử có mặt (Fe, Cu, Fe²⁺), Fe là chất bị Ag⁺ oxi hóa đầu tiên.",
      "Sau khi Fe và Cu tan hết, Ag⁺ còn dư 0,02 mol và tiếp tục oxi hóa Fe²⁺ thành Fe³⁺.",
      "Khối lượng Ag thu được là 21,6 g.",
      "Dung dịch cuối cùng chứa 0,03 mol Fe²⁺, 0,02 mol Fe³⁺ và 0,05 mol Cu²⁺."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Xếp các chất khử theo thứ tự giảm dần tính khử dựa vào E°: Fe, Cu, Fe²⁺; tính số mol Ag⁺ tiêu hao ở từng bước và lượng Ag⁺ còn dư.",
    "explanation": "Bước 1: n(Fe) = 2,8/56 = 0,05 mol; n(Cu) = 3,2/64 = 0,05 mol; n(Ag⁺) = 0,22 mol. Thứ tự tính khử giảm dần: Fe > Cu > Fe²⁺ (vì E° tăng từ -0,44; +0,34; +0,77 V, đều thấp hơn +0,80 V của Ag⁺). Các phản ứng: Fe + 2Ag⁺ → Fe²⁺ + 2Ag; Cu + 2Ag⁺ → Cu²⁺ + 2Ag; Fe²⁺ + Ag⁺ → Fe³⁺ + Ag.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Fe có E° thấp nhất nên tính khử mạnh nhất, bị Ag⁺ oxi hóa đầu tiên.\nÝ b) ĐÚNG vì Fe và Cu tiêu hao 2 × 0,05 + 2 × 0,05 = 0,20 mol Ag⁺; Ag⁺ còn dư 0,22 - 0,20 = 0,02 mol, tiếp tục oxi hóa Fe²⁺ (0,05 mol) theo tỉ lệ 1 : 1.\nÝ c) SAI vì toàn bộ 0,22 mol Ag⁺ đã bị khử hết thành 0,22 mol Ag, khối lượng 0,22 × 108 = 23,76 g (21,6 g ứng với 0,20 mol, bỏ sót phản ứng của Fe²⁺).\nÝ d) ĐÚNG vì Fe²⁺ còn lại 0,05 - 0,02 = 0,03 mol, Fe³⁺ tạo thành 0,02 mol, Cu²⁺ 0,05 mol (và không còn Ag⁺).\nMẹo: kiểm tra bảo toàn electron: Fe nhường 0,10 + Cu nhường 0,10 + Fe²⁺ nhường 0,02 = 0,22 mol bằng số mol Ag⁺ nhận."
  },
  {
    "id": "C12X_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Phản ứng este hóa có hiệu suất tính theo chất thiếu",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Đun nóng 12,0 g acetic acid với 13,8 g ethanol có mặt H₂SO₄ đặc làm xúc tác, thu được ethyl acetate. Hiệu suất phản ứng este hóa tính theo chất thiếu là 60%. Khối lượng ethyl acetate thu được là bao nhiêu gam? (H = 1, C = 12, O = 16; làm tròn đến hàng phần trăm)",
    "answer": "10,56",
    "hint": "Tính số mol hai chất đầu để xác định chất thiếu; tỉ lệ acid : alcohol : ester là 1 : 1 : 1; nhân hiệu suất với lượng lí thuyết theo chất thiếu.",
    "explanation": "Bước 1: Phản ứng: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (xúc tác H₂SO₄ đặc, đun nóng). n(CH₃COOH) = 12,0/60 = 0,2 mol; n(C₂H₅OH) = 13,8/46 = 0,3 mol. Tỉ lệ phản ứng 1 : 1 nên acid là chất thiếu (0,2 < 0,3).\nBước 2: Lượng ester lí thuyết theo chất thiếu: n = 0,2 mol, tức 0,2 × 88 = 17,6 g (M ethyl acetate = 88). Với hiệu suất 60%: m = 17,6 × 0,60.\nBước 3: m(ethyl acetate) = 10,56 g.\nKiểm tra: n(ester) thực tế = 0,2 × 0,6 = 0,12 mol, 0,12 × 88 = 10,56 g; ethanol còn dư nhiều hơn 0,3 - 0,12 = 0,18 mol.\nLỗi thường gặp: tính theo ethanol (ra 15,84 g) vì không xác định chất thiếu, hoặc quên nhân hiệu suất, hoặc dùng M(ester) sai.\nĐáp số: 10,56"
  },
  {
    "id": "C12X_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chỉ số acid, chỉ số xà phòng hóa và lượng glycerol thu được",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Chỉ số acid của chất béo là số mg KOH cần để trung hòa acid béo tự do có trong 1 g chất béo; chỉ số xà phòng hóa là số mg KOH cần để xà phòng hóa hoàn toàn triglyceride và trung hòa acid béo tự do có trong 1 g chất béo. Một mẫu chất béo có chỉ số acid là 5,6 và chỉ số xà phòng hóa là 190,4. Khi xà phòng hóa hoàn toàn 100 g mẫu chất béo này bằng dung dịch KOH, thu được bao nhiêu gam glycerol? (K = 39, O = 16, H = 1; M(glycerol) = 92; làm tròn đến hàng phần trăm)",
    "answer": "10,12",
    "hint": "Tính khối lượng KOH tổng và khối lượng KOH để trung hòa acid béo tự do trong 100 g mẫu; hiệu số là KOH dùng để xà phòng hóa triglyceride (3 KOH ứng với 1 glycerol).",
    "explanation": "Bước 1: Trong 100 g mẫu: KOH tổng = 190,4 × 100 = 19 040 mg = 19,04 g, tức 19,04/56 = 0,34 mol. KOH trung hòa acid béo tự do = 5,6 × 100 = 560 mg = 0,56 g, tức 0,56/56 = 0,01 mol.\nBước 2: KOH dùng để xà phòng hóa triglyceride = 0,34 - 0,01 = 0,33 mol. Phản ứng (RCOO)₃C₃H₅ + 3KOH → 3RCOOK + C₃H₅(OH)₃ nên n(glycerol) = 0,33/3 = 0,11 mol. Acid béo tự do chỉ tạo muối và nước, không tạo glycerol.\nBước 3: m(glycerol) = 0,11 × 92 = 10,12 g.\nKiểm tra: 0,11 mol triglyceride dùng 0,33 mol KOH; cộng 0,01 mol KOH cho acid béo tự do thì tổng 0,34 mol KOH (19,04 g), khớp chỉ số xà phòng hóa.\nLỗi thường gặp: không trừ lượng KOH dùng cho acid béo tự do (ra 10,38 g), hoặc lấy tỉ lệ 1 KOH : 1 glycerol thay vì 3 : 1.\nĐáp số: 10,12"
  },
  {
    "id": "C12X_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tơ nylon-6,6: trùng ngưng, hiệu suất và khối lượng nước sinh ra",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Tơ nylon-6,6 được điều chế bằng phản ứng trùng ngưng giữa hexamethylenediamine H₂N[CH₂]₆NH₂ (M = 116) và adipic acid HOOC[CH₂]₄COOH (M = 146): nH₂N[CH₂]₆NH₂ + nHOOC[CH₂]₄COOH → [-NH[CH₂]₆NHCO[CH₂]₄CO-]ₙ + 2nH₂O. Mắt xích của nylon-6,6 có M = 226 (H = 1, C = 12, N = 14, O = 16). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Nylon-6,6 thuộc loại tơ polyamide vì trong phân tử có nhiều liên kết amide -CO-NH-.",
      "Phản ứng điều chế nylon-6,6 là phản ứng trùng hợp.",
      "Để điều chế 22,6 kg nylon-6,6 với hiệu suất 80% cần 11,6 kg hexamethylenediamine.",
      "Khi điều chế 22,6 kg nylon-6,6 (hiệu suất 100%) thì khối lượng nước sinh ra là 3,6 kg."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Phân biệt trùng hợp (không tạo phân tử nhỏ) với trùng ngưng (tạo H₂O); với ý tính toán, quy đổi khối lượng polymer ra số mol mắt xích rồi chú ý hiệu suất và hệ số 2n của nước.",
    "explanation": "Bước 1: Trùng ngưng là quá trình kết hợp nhiều phân tử nhỏ thành polymer đồng thời giải phóng phân tử nhỏ (H₂O). Mỗi mắt xích nylon-6,6 hình thành từ 1 phân tử diamine và 1 phân tử diacid, giải phóng 2 phân tử H₂O. n(mắt xích) = 22,6/226 = 0,1 kmol.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì nylon-6,6 chứa nhiều nhóm amide -CO-NH- nên là polyamide.\nÝ b) SAI vì phản ứng tạo nylon-6,6 giải phóng H₂O nên là trùng ngưng, không phải trùng hợp.\nÝ c) SAI vì lí thuyết cần 0,1 kmol diamine = 11,6 kg; với hiệu suất 80% cần 11,6/0,8 = 14,5 kg (11,6 kg chỉ đúng khi hiệu suất 100%).\nÝ d) ĐÚNG vì n(H₂O) = 2 × 0,1 = 0,2 kmol, khối lượng 0,2 × 18 = 3,6 kg (kiểm tra: 11,6 + 14,6 - 3,6 = 22,6 kg bảo toàn khối lượng với 0,1 kmol adipic acid nặng 14,6 kg).\nMẹo: hiệu suất thấp hơn 100% thì lượng monomer cần dùng tăng lên; khi bảo toàn khối lượng nhớ cộng cả hai monomer."
  },
  {
    "id": "C12X_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Sản xuất ethanol sinh học từ tinh bột: hiệu suất nhiều giai đoạn",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Sản xuất ethanol sinh học từ tinh bột: tinh bột (C₆H₁₀O₅)ₙ thủy phân thành glucose, glucose lên men rượu thành ethanol theo phương trình C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (enzyme). Một nhà máy dùng 162 kg tinh bột (không có tạp chất), hiệu suất giai đoạn thủy phân là 80% và hiệu suất giai đoạn lên men là 75% (H = 1, C = 12, O = 16, Ca = 40). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Trong quá trình trên, tinh bột bị thủy phân thành fructose rồi fructose lên men tạo ethanol.",
      "Hiệu suất chung của cả quá trình là 60%.",
      "Khối lượng ethanol thu được là 55,2 kg.",
      "Nếu hấp thụ hết lượng CO₂ sinh ra vào dung dịch Ca(OH)₂ dư thì thu được 105 kg CaCO₃."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Hiệu suất chung bằng tích các hiệu suất từng giai đoạn; quy đổi 162 kg tinh bột ra kmol mắt xích C₆H₁₀O₅ (M = 162) để tính tiếp.",
    "explanation": "Bước 1: Sơ đồ: (C₆H₁₀O₅)ₙ → nC₆H₁₂O₆ → 2nC₂H₅OH + 2nCO₂. n(mắt xích) = 162/162 = 1 kmol. Hiệu suất chung H = 80% × 75% = 60%.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì tinh bột thủy phân tạo glucose (không phải fructose), và chính glucose lên men rượu tạo ethanol và CO₂.\nÝ b) ĐÚNG vì hiệu suất chung của quá trình nhiều giai đoạn là tích các hiệu suất: 0,80 × 0,75 = 0,60 = 60%.\nÝ c) ĐÚNG vì glucose tạo ra 1 × 0,8 = 0,8 kmol; glucose lên men 0,8 × 0,75 = 0,6 kmol nên n(C₂H₅OH) = 2 × 0,6 = 1,2 kmol, khối lượng 1,2 × 46 = 55,2 kg.\nÝ d) SAI vì n(CO₂) = 1,2 kmol; CO₂ + Ca(OH)₂ dư → CaCO₃ + H₂O nên n(CaCO₃) = 1,2 kmol, khối lượng 1,2 × 100 = 120 kg (không phải 105 kg).\nMẹo: bài nhiều giai đoạn nên tính từng bước theo kmol rồi nhân hiệu suất, hoặc nhân hiệu suất chung một lần (162 kg tinh bột × 60% ứng với 0,6 kmol glucose lên men)."
  },
  {
    "id": "C12X_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Lưu hóa cao su isoprene: số mắt xích trên mỗi cầu nối disulfide",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cao su isoprene được lưu hóa bằng lưu huỳnh: các mạch polymer được nối với nhau qua cầu nối disulfide -S-S-, mỗi cầu nối thay thế hai nguyên tử hydrogen của hai mắt xích isoprene (mất hai nguyên tử H, thêm hai nguyên tử S). Một mẫu cao su lưu hóa chứa 2,0% lưu huỳnh về khối lượng. Giả sử trung bình cứ k mắt xích isoprene (C₅H₈, M = 68) thì có một cầu nối -S-S-. Giá trị của k là bao nhiêu? (S = 32, H = 1; làm tròn đến số nguyên)",
    "answer": "46",
    "hint": "Lập khối lượng một đơn vị gồm k mắt xích và một cầu nối: 68k trừ khối lượng 2 nguyên tử H mất đi rồi cộng khối lượng 2 nguyên tử S; sau đó cho tỉ lệ khối lượng S bằng 2,0%.",
    "explanation": "Bước 1: Một đơn vị cấu trúc gồm k mắt xích C₅H₈ và một cầu nối -S-S-. Khối lượng: 68k (k mắt xích) - 2 (hai nguyên tử H bị thay thế) + 64 (hai nguyên tử S) = 68k + 62 (g/mol).\nBước 2: Phần trăm khối lượng lưu huỳnh: %S = 64/(68k + 62) = 0,020. Suy ra 68k + 62 = 64/0,020 = 3200 nên 68k = 3138.\nBước 3: k = 3138/68 ≈ 46,15, làm tròn đến số nguyên là 46 mắt xích isoprene trên mỗi cầu nối -S-S-.\nKiểm tra: với k = 46 thì khối lượng đơn vị là 68 × 46 + 62 = 3190 và %S = 64/3190 ≈ 2,006%, rất gần 2,0%.\nLỗi thường gặp: bỏ qua việc mất 2 nguyên tử H (ra k ≈ 46,1 vẫn làm tròn như trên nhưng sai về nguyên tắc), hoặc tính %S theo một nguyên tử S (32) thay vì hai nguyên tử S của một cầu nối.\nĐáp số: 46"
  },
  {
    "id": "C12X_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hỗn hợp Mg, Al tác dụng với HNO₃ loãng tạo NO và NH₄NO₃",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Hòa tan hoàn toàn 7,8 g hỗn hợp X gồm Mg và Al (tỉ lệ mol Mg : Al = 1 : 2) trong dung dịch HNO₃ loãng dư, thu được 0,1 mol khí NO và dung dịch Y. Biết không còn sản phẩm khử nào khác ngoài NO và NH₄⁺. Khối lượng muối trong dung dịch Y là bao nhiêu gam? (Mg = 24, Al = 27; M của Mg(NO₃)₂ là 148, của Al(NO₃)₃ là 213, của NH₄NO₃ là 80; làm tròn đến hàng phần mười)",
    "answer": "62,4",
    "hint": "Tìm số mol Mg, Al từ khối lượng và tỉ lệ; dùng bảo toàn electron để tìm số mol NH₄⁺ (mỗi N⁺⁵ → N⁻³ nhận 8 electron), rồi cộng khối lượng ba muối.",
    "explanation": "Bước 1: Gọi n(Mg) = x thì n(Al) = 2x: 24x + 27 × 2x = 7,8 nên 78x = 7,8 và x = 0,1 mol; n(Al) = 0,2 mol. Electron kim loại nhường: 2 × 0,1 + 3 × 0,2 = 0,8 mol.\nBước 2: N⁺⁵ → NO nhận 3 electron mỗi NO: 3 × 0,1 = 0,3 mol electron. Phần còn lại 0,8 - 0,3 = 0,5 mol electron tạo NH₄⁺ (N⁺⁵ + 8e → N⁻³) nên n(NH₄NO₃) = 0,5/8 = 0,0625 mol.\nBước 3: m(muối) = m(Mg(NO₃)₂) + m(Al(NO₃)₃) + m(NH₄NO₃) = 0,1 × 148 + 0,2 × 213 + 0,0625 × 80 = 14,8 + 42,6 + 5,0 = 62,4 g.\nKiểm tra bằng khối lượng gốc nitrate: muối kim loại = 7,8 + 62 × 0,8 = 57,4 g (14,8 + 42,6 = 57,4), cộng 5,0 g NH₄NO₃ bằng 62,4 g.\nLỗi thường gặp: bỏ sót muối NH₄NO₃ (chỉ ra 57,4 g) khi electron nhường lớn hơn lượng NO có thể nhận, hoặc dùng sai số electron của quá trình tạo NH₄⁺ (8 electron).\nĐáp số: 62,4"
  }
];
