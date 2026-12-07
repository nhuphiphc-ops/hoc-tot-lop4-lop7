// Khoa học tự nhiên 8 (Lí - Hóa) - Bài tập dạng Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn. Mỗi tuần: 1 câu đúng/sai + 1 câu trả lời ngắn.
// Tệp được sinh từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_SCI8 = [
  {
    "id": "Sci8X_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Sự cháy của cây nến",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Quan sát một cây nến đang cháy: phần nến gần bấc chảy lỏng, nến lỏng thấm lên bấc rồi cháy với ngọn lửa sáng, tạo ra hơi nước và khí cacbon đioxit; phần nến lỏng chảy ra ngoài gặp lạnh lại đông đặc. Xét các phát biểu sau:",
    "options": [
      "Nến rắn chảy lỏng khi ở gần ngọn lửa là biến đổi vật lí",
      "Nến lỏng cháy tạo ra hơi nước và khí cacbon đioxit là biến đổi hóa học",
      "Khi nến lỏng chảy ra ngoài và đông đặc lại, đã có chất mới được tạo thành",
      "Trong quá trình nến cháy chỉ xảy ra biến đổi hóa học, không có biến đổi vật lí"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Với mỗi giai đoạn của cây nến, hãy hỏi chất có bị đổi thành chất khác hay chỉ đổi trạng thái.",
    "explanation": "Bước 1: Kiến thức nền. Biến đổi vật lí chỉ đổi trạng thái, hình dạng, kích thước; biến đổi hóa học tạo chất mới.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: nến rắn chảy lỏng chỉ là sự nóng chảy, nến vẫn là nến nên đây là biến đổi vật lí.\nÝ b) ĐÚNG: nến cháy tạo ra hơi nước và khí cacbon đioxit là các chất mới nên là biến đổi hóa học.\nÝ c) SAI: nến lỏng đông đặc lại chỉ đổi từ thể lỏng sang thể rắn, vẫn là nến, không có chất mới.\nÝ d) SAI: khi nến cháy vừa có biến đổi vật lí (nến nóng chảy, đông đặc) vừa có biến đổi hóa học (nến cháy).\nMẹo: một hiện tượng thực tế thường có cả biến đổi vật lí lẫn hóa học, cần xét từng giai đoạn."
  },
  {
    "id": "Sci8X_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đếm hiện tượng hóa học",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho 8 hiện tượng: (1) hòa tan muối ăn vào nước; (2) đốt cháy khí gas; (3) sữa để lâu bị chua; (4) cắt giấy thành mảnh nhỏ; (5) sắt bị gỉ; (6) nước lỏng bay hơi; (7) quả chuối chín; (8) nghiền nhỏ đá vôi. Có bao nhiêu hiện tượng là biến đổi hóa học? (Đáp số là một số nguyên)",
    "answer": "4",
    "hint": "Với từng hiện tượng, hỏi chất có bị biến thành chất khác hay không rồi đếm các hiện tượng có chất mới.",
    "explanation": "Bước 1: Nhắc lại tiêu chí. Biến đổi hóa học là biến đổi có tạo ra chất mới; biến đổi vật lí chỉ đổi trạng thái, hình dạng, kích thước hoặc sự hòa tan.\nBước 2: Phân loại. (1) hòa tan muối ăn: vật lí. (2) đốt cháy khí gas tạo khí cacbon đioxit và hơi nước: hóa học. (3) sữa để lâu bị chua do tạo ra axit mới: hóa học. (4) cắt giấy: vật lí. (5) sắt bị gỉ: hóa học. (6) nước bay hơi: vật lí. (7) quả chuối chín: có các chất mới tạo ra (đường, chất thơm): hóa học. (8) nghiền nhỏ đá vôi: vật lí.\nBước 3: Đếm các hiện tượng hóa học: (2), (3), (5), (7) nên có 4 hiện tượng.\nKiểm tra: 4 hiện tượng hóa học và 4 hiện tượng vật lí, tổng bằng 8 hiện tượng.\nLỗi thường gặp: nhầm quả chuối chín là vật lí vì thấy chỉ đổi màu; hoặc nhầm hòa tan muối là hóa học.\nĐáp số: 4"
  },
  {
    "id": "Sci8X_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phản ứng trung hòa tỏa nhiệt",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho 40 mL dung dịch natri hiđroxit tác dụng vừa đủ với dung dịch axit clohiđric, nhiệt độ của dung dịch tăng từ 25 °C lên 31 °C. Sơ đồ chữ: natri hiđroxit + axit clohiđric → natri clorua + nước. Xét các phát biểu sau:",
    "options": [
      "Natri hiđroxit và axit clohiđric là các chất phản ứng",
      "Natri clorua và nước là các chất sản phẩm",
      "Phản ứng này thu nhiệt từ môi trường nên nhiệt độ dung dịch tăng",
      "Sau phản ứng natri hiđroxit và axit clohiđric vẫn giữ nguyên tính chất"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Xác định vế trái, vế phải của sơ đồ rồi dựa vào sự tăng nhiệt độ để xét kiểu phản ứng.",
    "explanation": "Bước 1: Kiến thức nền. Chất ở vế trái sơ đồ là chất phản ứng, chất ở vế phải là sản phẩm. Phản ứng làm nhiệt độ dung dịch tăng là phản ứng tỏa nhiệt.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: natri hiđroxit và axit clohiđric nằm ở vế trái nên là chất phản ứng.\nÝ b) ĐÚNG: natri clorua và nước nằm ở vế phải nên là sản phẩm.\nÝ c) SAI: nhiệt độ tăng từ 25 °C lên 31 °C nghĩa là phản ứng tỏa nhiệt ra môi trường, không phải thu nhiệt.\nÝ d) SAI: trong phản ứng hóa học chất phản ứng bị biến đổi thành chất mới, nên sau phản ứng (vừa đủ) không còn natri hiđroxit và axit clohiđric với tính chất cũ.\nMẹo: nhiệt độ hỗn hợp tăng là tỏa nhiệt, giảm là thu nhiệt."
  },
  {
    "id": "Sci8X_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đếm số chất trong các phản ứng",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho ba sơ đồ phản ứng: (1) Zn + H2SO4 → ZnSO4 + H2; (2) Zn + CuSO4 → ZnSO4 + Cu; (3) H2 + CuO → Cu + H2O. Có tất cả bao nhiêu chất khác nhau tham gia và tạo thành trong ba phản ứng (mỗi chất chỉ đếm một lần)? (Đáp số là một số nguyên)",
    "answer": "8",
    "hint": "Liệt kê lần lượt các chất ở từng phản ứng, nhớ gạch bỏ chất đã xuất hiện trước đó rồi mới đếm.",
    "explanation": "Bước 1: Đọc đề: cần đếm các chất khác nhau (chất trùng giữa các phản ứng chỉ tính một lần), gồm cả chất phản ứng lẫn sản phẩm.\nBước 2: Liệt kê. Phản ứng (1) có 4 chất: Zn, H2SO4, ZnSO4, H2. Phản ứng (2) thêm các chất mới: CuSO4 và Cu (Zn và ZnSO4 đã đếm). Phản ứng (3) thêm các chất mới: CuO và H2O (H2 và Cu đã đếm).\nBước 3: Cộng lại: 4 + 2 + 2 = 8 chất.\nKiểm tra: danh sách đầy đủ gồm Zn, H2SO4, ZnSO4, H2, CuSO4, Cu, CuO, H2O, tức 8 chất, không có chất nào lặp lại.\nLỗi thường gặp: cộng 4 + 4 + 4 = 12 vì đếm lặp các chất xuất hiện nhiều lần; hoặc bỏ sót nước ở phản ứng (3).\nĐáp số: 8"
  },
  {
    "id": "Sci8X_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt magie trong oxi",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Đốt cháy hoàn toàn 4,8 g magie trong khí oxi, thu được 8,0 g magie oxit theo phương trình 2Mg + O2 → 2MgO. Xét các phát biểu sau:",
    "options": [
      "Khối lượng oxi đã tham gia phản ứng là 3,2 g",
      "Phương trình đã cân bằng vì mỗi vế có 2 nguyên tử Mg và 2 nguyên tử O",
      "Khối lượng magie oxit nhỏ hơn khối lượng magie ban đầu vì magie bị tiêu hao",
      "Đốt 9,6 g magie thì cần 6,4 g oxi và thu được 14,4 g magie oxit"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng bảo toàn khối lượng cho từng trường hợp rồi đếm số nguyên tử mỗi nguyên tố ở hai vế.",
    "explanation": "Bước 1: Kiến thức nền. Định luật bảo toàn khối lượng: m(Mg) + m(O2) = m(MgO). Phương trình cân bằng khi số nguyên tử mỗi nguyên tố hai vế bằng nhau.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: m(O2) = 8,0 - 4,8 = 3,2 g.\nÝ b) ĐÚNG: vế trái có 2 Mg và 2 O (trong O2), vế phải 2MgO có 2 Mg và 2 O.\nÝ c) SAI: magie hóa hợp với oxi nên khối lượng magie oxit (8,0 g) lớn hơn khối lượng magie (4,8 g), phần tăng thêm là khối lượng oxi.\nÝ d) SAI: khối lượng magie tăng gấp đôi từ 4,8 g lên 9,6 g thì oxi cần 6,4 g, nhưng magie oxit thu được là 9,6 + 6,4 = 16,0 g, không phải 14,4 g.\nMẹo: nhân đôi lượng chất phản ứng thì lượng các chất khác cũng nhân đôi."
  },
  {
    "id": "Sci8X_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Khối lượng khí oxi khi nhiệt phân thuốc tím",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Nung 15,8 g kali pemanganat KMnO4 xảy ra phản ứng: 2KMnO4 → K2MnO4 + MnO2 + O2 (khí). Sau phản ứng, chất rắn còn lại có khối lượng 14,2 g. Khối lượng khí O2 thoát ra là bao nhiêu gam? (Đáp số là một số thập phân, viết dấu phẩy)",
    "answer": "1,6",
    "hint": "Chất rắn giảm khối lượng vì có khí thoát ra; hãy lấy khối lượng ban đầu trừ khối lượng chất rắn còn lại.",
    "explanation": "Bước 1: Đọc đề. Chất phản ứng: 15,8 g KMnO4. Sản phẩm rắn còn lại: 14,2 g (K2MnO4 và MnO2). Sản phẩm khí O2 bay đi. Cần tìm khối lượng O2, dùng định luật bảo toàn khối lượng.\nBước 2: m(KMnO4) = m(chất rắn còn lại) + m(O2). Suy ra m(O2) = 15,8 - 14,2 = 1,6 g.\nBước 3: Khối lượng O2 là 1,6 g.\nKiểm tra: n(KMnO4) = 15,8 : 158 = 0,1 mol (với M = 158 g/mol), theo phương trình thu được 0,05 mol O2, khối lượng 0,05 × 32 = 1,6 g, khớp kết quả.\nLỗi thường gặp: lấy 15,8 + 14,2 = 30 g do cộng thay vì trừ; hoặc lấy 14,2 g như khối lượng khí vì nhầm chất rắn với chất khí.\nĐáp số: 1,6"
  },
  {
    "id": "Sci8X_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh khí nặng nhẹ",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho các khí H2 (M = 2 g/mol), CH4 (M = 16 g/mol), CO2 (M = 44 g/mol) và Cl2 (M = 71 g/mol). Lấy khối lượng mol trung bình của không khí là 29 g/mol. Xét các phát biểu sau:",
    "options": [
      "Khí CO2 nặng hơn không khí khoảng 1,52 lần",
      "Khí CH4 nhẹ hơn không khí",
      "Khí Cl2 nhẹ hơn khí CO2",
      "Tỉ khối của khí CO2 so với khí H2 bằng 44"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng công thức tỉ khối: so sánh khối lượng mol của hai khí rồi chia cho nhau.",
    "explanation": "Bước 1: Kiến thức nền. Tỉ khối của khí A so với khí B là d(A/B) = M(A) : M(B). Khí nào có khối lượng mol lớn hơn thì nặng hơn.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: d(CO2/không khí) = 44 : 29 ≈ 1,52, nên CO2 nặng hơn không khí khoảng 1,52 lần.\nÝ b) ĐÚNG: M(CH4) = 16 nhỏ hơn 29 nên CH4 nhẹ hơn không khí (nên khí metan trong hầm bay lên cao).\nÝ c) SAI: M(Cl2) = 71 lớn hơn M(CO2) = 44 nên Cl2 nặng hơn CO2 khoảng 1,61 lần.\nÝ d) SAI: d(CO2/H2) = 44 : 2 = 22, không phải 44; 44 là khối lượng mol của CO2.\nMẹo: tỉ khối là một số không có đơn vị, còn khối lượng mol có đơn vị g/mol."
  },
  {
    "id": "Sci8X_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Số mol nguyên tử trong khí SO2",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Có 8,0 g khí lưu huỳnh đioxit SO2 (S = 32, O = 16). Số mol nguyên tử oxi có trong lượng khí này là bao nhiêu mol? (Đáp số là một số thập phân, viết dấu phẩy)",
    "answer": "0,25",
    "hint": "Tính số mol phân tử SO2, rồi nhớ mỗi phân tử SO2 chứa 2 nguyên tử oxi.",
    "explanation": "Bước 1: Đọc đề. Cho m(SO2) = 8,0 g, cần tìm số mol nguyên tử O. Dùng n = m : M, sau đó nhân với số nguyên tử O trong một phân tử.\nBước 2: M(SO2) = 32 + 2 × 16 = 64 g/mol. n(SO2) = 8,0 : 64 = 0,125 mol. Mỗi phân tử SO2 có 2 nguyên tử O nên 1 mol SO2 chứa 2 mol nguyên tử O. Vậy n(O) = 0,125 × 2 = 0,25 mol.\nBước 3: Kết quả 0,25 mol.\nKiểm tra: khối lượng oxi = 0,25 × 16 = 4,0 g, đúng bằng nửa khối lượng SO2 (vì trong SO2 có 32 g S và 32 g O trong 64 g).\nLỗi thường gặp: lấy 0,125 mol (quên nhân 2); hoặc lấy 8,0 : 16 = 0,5 mol (chia cho khối lượng nguyên tử O mà quên rằng oxi chỉ chiếm một nửa khối lượng).\nĐáp số: 0,25"
  },
  {
    "id": "Sci8X_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thành phần của canxi cacbonat",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Canxi cacbonat CaCO3 là thành phần chính của đá vôi (Ca = 40, C = 12, O = 16). Xét các phát biểu sau:",
    "options": [
      "Phân tử khối của CaCO3 là 100",
      "Phần trăm khối lượng của canxi trong CaCO3 là 40%",
      "Phần trăm khối lượng của cacbon trong CaCO3 là 24%",
      "Trong 50 g CaCO3 có chứa 30 g oxi"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính phân tử khối của CaCO3 rồi tính phần trăm của từng nguyên tố để kiểm tra các ý.",
    "explanation": "Bước 1: Kiến thức nền. Phân tử khối M(CaCO3) = 40 + 12 + 3 × 16 = 100. Phần trăm nguyên tố = (khối lượng nguyên tố trong 1 phân tử) : M × 100%.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: M = 40 + 12 + 48 = 100.\nÝ b) ĐÚNG: %Ca = 40 : 100 × 100% = 40%.\nÝ c) SAI: %C = 12 : 100 × 100% = 12%, không phải 24%; 24% là sai do nhân đôi.\nÝ d) SAI: %O = 48 : 100 = 48%, nên 50 g CaCO3 chứa 50 × 48% = 24 g oxi, không phải 30 g.\nMẹo: tổng các phần trăm nguyên tố phải bằng 100%: 40% + 12% + 48% = 100%."
  },
  {
    "id": "Sci8X_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phần trăm nitơ trong phân đạm amoni sunfat",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Tính phần trăm khối lượng của nitơ trong phân đạm amoni sunfat (NH4)2SO4 (N = 14, H = 1, S = 32, O = 16). Làm tròn đến 1 chữ số thập phân, đơn vị phần trăm. (Đáp số chỉ ghi số, viết dấu phẩy)",
    "answer": "21,2",
    "hint": "Trong (NH4)2SO4 có hai nhóm NH4, nên số nguyên tử N là 2 và số nguyên tử H là 8.",
    "explanation": "Bước 1: Đọc đề. Hợp chất (NH4)2SO4 có 2 nguyên tử N, 8 nguyên tử H, 1 nguyên tử S, 4 nguyên tử O. Cần tìm %N, dùng %N = (2 × 14) : M × 100%.\nBước 2: M = 2 × 14 + 8 × 1 + 32 + 4 × 16 = 28 + 8 + 32 + 64 = 132. Khối lượng N: 2 × 14 = 28. %N = 28 : 132 × 100% ≈ 21,21%, làm tròn 21,2%.\nBước 3: Kết quả 21,2%.\nKiểm tra: %H = 8 : 132 ≈ 6,06%, %S = 32 : 132 ≈ 24,24%, %O = 64 : 132 ≈ 48,48%; tổng 21,21 + 6,06 + 24,24 + 48,48 = 99,99%, xấp xỉ 100%.\nLỗi thường gặp: M = 114 do chỉ tính 4 nguyên tử H; chỉ lấy một nguyên tử N nên ra 10,6%.\nĐáp số: 21,2"
  },
  {
    "id": "Sci8X_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đốt cháy khí metan",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Đốt cháy hoàn toàn 1,6 g khí metan CH4 trong oxi theo phương trình CH4 + 2O2 → CO2 + 2H2O (C = 12, H = 1, O = 16; điều kiện chuẩn 25 °C, 1 bar). Xét các phát biểu sau:",
    "options": [
      "Cứ 1 mol CH4 phản ứng cần dùng 2 mol O2",
      "Đốt 1,6 g CH4 thu được 3,6 g nước",
      "Đốt 1,6 g CH4 cần dùng 3,2 g khí oxi",
      "Đốt 0,1 mol CH4 sinh ra 4,958 L khí CO2"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính số mol CH4 = 0,1 rồi dùng tỉ lệ hệ số 1 : 2 : 1 : 2 để tìm các chất còn lại.",
    "explanation": "Bước 1: Kiến thức nền. n(CH4) = 1,6 : 16 = 0,1 mol. Tỉ lệ mol trong phương trình CH4 : O2 : CO2 : H2O = 1 : 2 : 1 : 2.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: hệ số O2 là 2 và hệ số CH4 là 1 nên 1 mol CH4 cần 2 mol O2.\nÝ b) ĐÚNG: n(H2O) = 2 × 0,1 = 0,2 mol, khối lượng 0,2 × 18 = 3,6 g.\nÝ c) SAI: n(O2) = 2 × 0,1 = 0,2 mol, khối lượng 0,2 × 32 = 6,4 g, không phải 3,2 g (3,2 g chỉ là 0,1 mol O2).\nÝ d) SAI: n(CO2) = 0,1 mol, thể tích 0,1 × 24,79 = 2,479 L, không phải 4,958 L (4,958 L ứng với 0,2 mol).\nMẹo: luôn lập bảng tỉ lệ mol trước khi đổi sang gam hoặc lít."
  },
  {
    "id": "Sci8X_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Khối lượng KClO3 điều chế khí oxi",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Điều chế khí oxi bằng cách nhiệt phân KClO3: 2KClO3 → 2KCl + 3O2. Để thu được 7,437 L khí O2 ở 25 °C, 1 bar thì cần nhiệt phân bao nhiêu gam KClO3 (K = 39, Cl = 35,5, O = 16), coi phản ứng xảy ra hoàn toàn? (Đáp số là một số thập phân, viết dấu phẩy)",
    "answer": "24,5",
    "hint": "Đổi thể tích O2 sang số mol bằng 24,79 L/mol, rồi dùng tỉ lệ 2 : 3 giữa KClO3 và O2.",
    "explanation": "Bước 1: Đọc đề. V(O2) = 7,437 L ở 25 °C, 1 bar nên n(O2) = 7,437 : 24,79 = 0,3 mol. Cần tìm m(KClO3).\nBước 2: Theo phương trình, 2 mol KClO3 tạo 3 mol O2 nên n(KClO3) = 0,3 × 2 : 3 = 0,2 mol. M(KClO3) = 39 + 35,5 + 3 × 16 = 122,5 g/mol. m(KClO3) = 0,2 × 122,5 = 24,5 g.\nBước 3: Khối lượng KClO3 cần dùng là 24,5 g.\nKiểm tra: 0,2 mol KClO3 tạo 0,2 mol KCl khối lượng 0,2 × 74,5 = 14,9 g và 0,3 mol O2 khối lượng 9,6 g; tổng 14,9 + 9,6 = 24,5 g, đúng bảo toàn khối lượng.\nLỗi thường gặp: lấy tỉ lệ 3 : 2 ngược nên ra 0,45 mol; hoặc dùng 22,4 L/mol làm kết quả sai.\nĐáp số: 24,5"
  },
  {
    "id": "Sci8X_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nồng độ mol dung dịch muối ăn",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hòa tan 11,7 g NaCl (Na = 23, Cl = 35,5) vào nước thu được 200 mL dung dịch. Xét các phát biểu sau:",
    "options": [
      "Số mol NaCl đã hòa tan là 0,2 mol",
      "Nồng độ mol của dung dịch ban đầu là 1 M",
      "Thêm nước để thể tích đạt 400 mL thì nồng độ mol là 0,25 M",
      "Cô cạn bớt nước còn 100 mL (không mất muối) thì nồng độ giảm còn 0,5 M"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính số mol NaCl, rồi tính lại nồng độ khi thể tích dung dịch thay đổi (số mol không đổi).",
    "explanation": "Bước 1: Kiến thức nền. n = m : M và CM = n : V (V tính bằng lít). Khi pha loãng hoặc cô cạn bớt nước, số mol chất tan không đổi, chỉ thể tích đổi.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: M(NaCl) = 58,5 g/mol nên n = 11,7 : 58,5 = 0,2 mol.\nÝ b) ĐÚNG: CM = 0,2 : 0,2 = 1 mol/L.\nÝ c) SAI: V = 400 mL = 0,4 L thì CM = 0,2 : 0,4 = 0,5 M, không phải 0,25 M.\nÝ d) SAI: cô cạn bớt nước còn 100 mL = 0,1 L thì CM = 0,2 : 0,1 = 2 M; nồng độ tăng chứ không giảm.\nMẹo: thêm nước thì nồng độ giảm, bớt nước thì nồng độ tăng."
  },
  {
    "id": "Sci8X_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Nồng độ mol của dung dịch NaOH",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Hòa tan 8 g NaOH vào nước thu được 400 mL dung dịch. Tính nồng độ mol của dung dịch (Na = 23, O = 16, H = 1). Đơn vị mol/L. (Đáp số là một số thập phân, viết dấu phẩy)",
    "answer": "0,5",
    "hint": "Tính số mol NaOH bằng khối lượng chia khối lượng mol, đổi 400 mL ra lít rồi chia.",
    "explanation": "Bước 1: Đọc đề. m(NaOH) = 8 g, V = 400 mL. Cần tìm CM. Dùng n = m : M và CM = n : V.\nBước 2: M(NaOH) = 23 + 16 + 1 = 40 g/mol. n = 8 : 40 = 0,2 mol. V = 400 mL = 0,4 L. CM = 0,2 : 0,4 = 0,5 mol/L.\nBước 3: Nồng độ mol của dung dịch là 0,5 M.\nKiểm tra: 0,5 mol/L nhân 0,4 L cho 0,2 mol, bằng số mol NaOH tính từ khối lượng.\nLỗi thường gặp: lấy 0,2 : 400 = 0,0005 vì quên đổi mL sang lít; hoặc lấy 8 : 0,4 = 20 vì chia khối lượng thay vì số mol.\nĐáp số: 0,5"
  },
  {
    "id": "Sci8X_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng yếu tố tốc độ phản ứng",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét các tình huống trong đời sống liên quan đến tốc độ phản ứng. Các phát biểu sau đúng hay sai?",
    "options": [
      "Nấu thức ăn bằng nồi áp suất nhanh chín hơn vì nhiệt độ bên trong nồi cao hơn",
      "Chẻ nhỏ củi để cháy nhanh hơn là cách tăng diện tích tiếp xúc",
      "Pha loãng dung dịch HCl thì kẽm tan nhanh hơn",
      "Enzyme trong nước bọt làm giảm tốc độ phân hủy tinh bột trong miệng"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Với mỗi tình huống, xác định yếu tố nào thay đổi (nhiệt độ, nồng độ, diện tích, xúc tác) và tăng hay giảm.",
    "explanation": "Bước 1: Kiến thức nền. Tăng nhiệt độ, tăng nồng độ, tăng diện tích tiếp xúc và dùng chất xúc tác đều làm tăng tốc độ phản ứng.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: nồi áp suất làm nước sôi ở nhiệt độ cao hơn 100 °C nên các phản ứng làm chín thức ăn nhanh hơn.\nÝ b) ĐÚNG: chẻ nhỏ củi làm tăng tổng bề mặt tiếp xúc với oxi nên củi cháy nhanh hơn.\nÝ c) SAI: pha loãng HCl làm giảm nồng độ axit nên kẽm tan chậm hơn, không phải nhanh hơn.\nÝ d) SAI: enzyme trong nước bọt là chất xúc tác sinh học, làm tăng tốc độ phân hủy tinh bột thành đường, không làm giảm.\nMẹo: nhiệt độ, nồng độ, diện tích tiếp xúc càng lớn thì phản ứng càng nhanh."
  },
  {
    "id": "Sci8X_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ảnh hưởng của nhiệt độ đến thời gian phản ứng",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "short",
    "question": "Một phản ứng ở 30 °C hết 64 phút. Cứ tăng 10 °C thì tốc độ phản ứng tăng gấp 2 lần (các điều kiện khác giữ nguyên). Ở 60 °C phản ứng đó hết bao nhiêu phút? (Đáp số là một số nguyên)",
    "answer": "8",
    "hint": "Từ 30 °C lên 60 °C tăng 30 °C, tức tăng ba lần mỗi lần 10 °C; thời gian tỉ lệ nghịch với tốc độ.",
    "explanation": "Bước 1: Đọc đề. Ở 30 °C phản ứng hết 64 phút. Nhiệt độ tăng thêm 60 - 30 = 30 °C, tức 3 lần tăng 10 °C. Mỗi lần tăng, tốc độ gấp 2 lần nên thời gian giảm còn một nửa.\nBước 2: Tốc độ tăng gấp 2 × 2 × 2 = 8 lần, nên thời gian giảm 8 lần: 64 : 8 = 8 phút. Có thể tính từng bước: 40 °C hết 32 phút; 50 °C hết 16 phút; 60 °C hết 8 phút.\nBước 3: Ở 60 °C phản ứng hết 8 phút.\nKiểm tra: tốc độ ở 60 °C gấp 8 lần ở 30 °C, và 8 phút nhân 8 bằng 64 phút, khớp đề.\nLỗi thường gặp: lấy 64 : 2 = 32 phút vì chỉ nhân tốc độ một lần; hoặc lấy 64 : 6 vì lấy 2 × 3 thay vì lũy thừa 2^3.\nĐáp số: 8"
  },
  {
    "id": "Sci8X_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: trung hòa NaOH bằng HCl",
    "category": "review",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho 100 g dung dịch NaOH 4% tác dụng vừa đủ với dung dịch HCl 7,3% theo phương trình NaOH + HCl → NaCl + H2O (Na = 23, O = 16, H = 1, Cl = 35,5). Xét các phát biểu sau:",
    "options": [
      "Số mol NaOH trong 100 g dung dịch là 0,1 mol",
      "Cần dùng 3,65 g HCl để phản ứng vừa đủ",
      "Khối lượng dung dịch HCl 7,3% cần dùng là 100 g",
      "Khối lượng NaCl tạo thành là 11,7 g"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính khối lượng NaOH nguyên chất, đổi ra mol, rồi dùng tỉ lệ 1 : 1 : 1 của phương trình.",
    "explanation": "Bước 1: Kiến thức nền. m(NaOH) = 100 × 4% = 4 g; M(NaOH) = 40; M(HCl) = 36,5; M(NaCl) = 58,5. Phương trình có tỉ lệ mol NaOH : HCl : NaCl = 1 : 1 : 1.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG: n(NaOH) = 4 : 40 = 0,1 mol.\nÝ b) ĐÚNG: n(HCl) = n(NaOH) = 0,1 mol, m(HCl) = 0,1 × 36,5 = 3,65 g.\nÝ c) SAI: khối lượng dung dịch HCl 7,3% = 3,65 : 7,3% = 50 g, không phải 100 g.\nÝ d) SAI: n(NaCl) = 0,1 mol, m(NaCl) = 0,1 × 58,5 = 5,85 g, không phải 11,7 g (11,7 g ứng với 0,2 mol).\nMẹo: bài trung hòa tỉ lệ 1 : 1 thì số mol các chất bằng nhau."
  },
  {
    "id": "Sci8X_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập: khối lượng muối khi trung hòa",
    "category": "review",
    "difficulty": "hard",
    "type": "short",
    "question": "Trung hòa vừa đủ 100 mL dung dịch NaOH 0,5 M bằng dung dịch HCl theo phương trình NaOH + HCl → NaCl + H2O. Tính khối lượng NaCl tạo thành (Na = 23, Cl = 35,5). Làm tròn đến 2 chữ số thập phân, đơn vị gam. (Đáp số chỉ ghi số, viết dấu phẩy)",
    "answer": "2,93",
    "hint": "Tính số mol NaOH từ nồng độ và thể tích (lít), suy ra số mol NaCl theo tỉ lệ 1 : 1 rồi nhân khối lượng mol.",
    "explanation": "Bước 1: Đọc đề. V(NaOH) = 100 mL = 0,1 L, CM = 0,5 mol/L. Phản ứng vừa đủ, cần tìm m(NaCl).\nBước 2: n(NaOH) = 0,5 × 0,1 = 0,05 mol. Theo phương trình, n(NaCl) = n(NaOH) = 0,05 mol. M(NaCl) = 23 + 35,5 = 58,5 g/mol. m(NaCl) = 0,05 × 58,5 = 2,925 g, làm tròn 2,93 g.\nBước 3: Khối lượng NaCl tạo thành là 2,93 g.\nKiểm tra: 2,925 g NaCl ứng với 0,05 mol; nếu đảo ngược 2,925 : 58,5 = 0,05 mol, khớp với số mol NaOH.\nLỗi thường gặp: quên đổi 100 mL sang lít nên ra 50 mol; hoặc lấy 58,5 × 0,5 = 29,25 g vì bỏ qua thể tích.\nĐáp số: 2,93"
  },
  {
    "id": "Sci8X_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thí nghiệm acid HCl với các chất",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh tiến hành thí nghiệm với dung dịch HCl loãng. Xét các phát biểu sau:",
    "options": [
      "Cho mẩu magnesium vào ống nghiệm chứa HCl thì có bọt khí thoát ra",
      "Cho dây đồng vào HCl loãng cũng sủi bọt khí giống như magnesium",
      "Cho Cu(OH)2 màu xanh vào HCl thì kết tủa tan và dung dịch có màu xanh lam",
      "Cho CuO màu đen vào HCl rồi đun nhẹ, sản phẩm tạo thành là CuCl2 và khí H2"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Phân biệt phản ứng của acid với kim loại, base và oxide base.",
    "explanation": "Bước 1: Acid tác dụng với kim loại đứng trước H (giải phóng H2), với base (tạo muối và nước) và với oxide base (tạo muối và nước).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì Mg đứng trước H: Mg + 2HCl → MgCl2 + H2↑, có bọt khí.\nÝ b) SAI vì Cu đứng sau H nên không phản ứng với HCl loãng, không có bọt khí.\nÝ c) ĐÚNG vì Cu(OH)2 + 2HCl → CuCl2 + 2H2O, kết tủa tan tạo dung dịch muối đồng màu xanh lam.\nÝ d) SAI vì CuO + 2HCl → CuCl2 + H2O; oxide base cho muối và nước, không sinh khí H2.\nMẹo: kim loại + acid mới sinh H2; base và oxide base + acid chỉ cho muối và nước."
  },
  {
    "id": "Sci8X_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tính thể tích H2 từ Al và H2SO4",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Hoà tan hoàn toàn 5,4 g Al bằng dung dịch H2SO4 loãng dư theo phương trình 2Al + 3H2SO4 → Al2(SO4)3 + 3H2. Tính thể tích khí H2 thu được ở 25 °C, 1 bar (Al = 27; thể tích mol khí 24,79 L/mol), làm tròn đến hàng phần nghìn, đơn vị lít.",
    "answer": "7,437",
    "hint": "Chú ý tỉ lệ mol Al : H2 = 2 : 3, không phải 1 : 1.",
    "explanation": "Bước 1: Từ phương trình 2Al + 3H2SO4 → Al2(SO4)3 + 3H2 ta có tỉ lệ n(Al) : n(H2) = 2 : 3. Khí ở 25 °C, 1 bar nên 1 mol khí chiếm 24,79 L.\nBước 2: n(Al) = 5,4 : 27 = 0,2 mol. Suy ra n(H2) = 0,2 × 3/2 = 0,3 mol.\nBước 3: V(H2) = 0,3 × 24,79 = 7,437 L.\nKiểm tra: 7,437 : 24,79 = 0,3 mol; 0,3 mol H2 tương ứng 0,2 mol Al theo tỉ lệ 3 : 2.\nLỗi thường gặp: coi tỉ lệ 1 : 1 nên chỉ được 0,2 mol H2 (4,958 L); dùng 22,4 L/mol sẽ ra 6,72 L, không đúng với điều kiện 25 °C, 1 bar.\nĐáp số: 7,437"
  },
  {
    "id": "Sci8X_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất của một số base",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Quan sát các base khác nhau trong phòng thí nghiệm, các bạn học sinh đưa ra nhận xét sau:",
    "options": [
      "Cu(OH)2 là base không tan, khi nung nóng bị phân huỷ thành CuO và H2O",
      "Fe(OH)3 tan tốt trong nước nên làm quỳ tím chuyển sang màu xanh",
      "Dung dịch KOH tác dụng với khí CO2 tạo thành muối và nước",
      "Nhỏ dung dịch NaOH vào dung dịch CuSO4 thu được kết tủa màu nâu đỏ"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhớ tính tan của base, phản ứng nhiệt phân base không tan và màu kết tủa Cu(OH)2.",
    "explanation": "Bước 1: Base không tan bị nhiệt phân tạo oxide base và nước; dung dịch kiềm tác dụng với oxide acid tạo muối và nước; kiềm tác dụng với muối tạo base mới và muối mới nếu có kết tủa.\nBước 2: Phân tích:\nÝ a) ĐÚNG vì Cu(OH)2 → CuO + H2O khi nung.\nÝ b) SAI vì Fe(OH)3 là base không tan, kết tủa nâu đỏ, nên không làm đổi màu quỳ tím.\nÝ c) ĐÚNG vì 2KOH + CO2 → K2CO3 + H2O.\nÝ d) SAI vì 2NaOH + CuSO4 → Cu(OH)2↓ + Na2SO4 và Cu(OH)2 có màu xanh lam, không phải nâu đỏ (nâu đỏ là Fe(OH)3).\nMẹo: nhớ màu kết tủa: Cu(OH)2 xanh lam, Fe(OH)3 nâu đỏ, Fe(OH)2 trắng xanh."
  },
  {
    "id": "Sci8X_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tính thể tích dung dịch kiềm cần dùng",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Để trung hoà hoàn toàn 100 mL dung dịch H2SO4 0,2 M cần V mL dung dịch NaOH 0,5 M theo phương trình H2SO4 + 2NaOH → Na2SO4 + 2H2O. Tính V (đơn vị mL).",
    "answer": "80",
    "hint": "Chú ý tỉ lệ mol H2SO4 : NaOH = 1 : 2 và đổi đơn vị mL sang L.",
    "explanation": "Bước 1: H2SO4 + 2NaOH → Na2SO4 + 2H2O nên n(NaOH) = 2 × n(H2SO4).\nBước 2: n(H2SO4) = 0,1 L × 0,2 mol/L = 0,02 mol, suy ra n(NaOH) = 0,04 mol.\nBước 3: V(NaOH) = n : CM = 0,04 : 0,5 = 0,08 L = 80 mL.\nKiểm tra: 0,08 L × 0,5 mol/L = 0,04 mol đúng bằng số mol NaOH cần dùng.\nLỗi thường gặp: quên hệ số 2 sẽ ra 40 mL; quên đổi đơn vị lít sang mL sẽ ghi 0,08 thay vì 80.\nĐáp số: 80"
  },
  {
    "id": "Sci8X_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại và tính chất oxide",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Học sinh tìm hiểu tính chất của một số oxide thường gặp và nêu các nhận xét sau:",
    "options": [
      "CuO tác dụng với dung dịch HCl tạo muối CuCl2 và nước",
      "CO2 là oxide acid, tác dụng với nước tạo thành acid yếu H2CO3",
      "CO là oxide acid vì cũng là oxide của carbon như CO2",
      "Al2O3 chỉ tác dụng với dung dịch acid nên là oxide base"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Nhớ phân loại oxide acid, oxide base, oxide lưỡng tính và oxide trung tính.",
    "explanation": "Bước 1: Oxide base tác dụng với acid; oxide acid tác dụng với base và nước (nếu tan); oxide lưỡng tính tác dụng cả acid và base; oxide trung tính (CO, NO) không phản ứng với acid, base, nước.\nBước 2: Phân tích:\nÝ a) ĐÚNG vì CuO + 2HCl → CuCl2 + H2O.\nÝ b) ĐÚNG vì CO2 + H2O ⇌ H2CO3, acid carbonic là acid yếu.\nÝ c) SAI vì CO là oxide trung tính, không tác dụng với dung dịch kiềm ở điều kiện thường; không phải oxide nào của phi kim cũng là oxide acid.\nÝ d) SAI vì Al2O3 còn tác dụng với dung dịch NaOH nên là oxide lưỡng tính.\nMẹo: nhớ CO và NO là hai oxide trung tính thường gặp."
  },
  {
    "id": "Sci8X_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tính khối lượng P2O5 từ đốt cháy phosphorus",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Đốt cháy hoàn toàn 6,2 g phosphorus (P = 31) trong oxygen dư theo phương trình 4P + 5O2 → 2P2O5. Tính khối lượng P2O5 thu được (đơn vị gam; O = 16).",
    "answer": "14,2",
    "hint": "Tính số mol P rồi dùng tỉ lệ mol P : P2O5 = 4 : 2.",
    "explanation": "Bước 1: 4P + 5O2 → 2P2O5 nên n(P2O5) = n(P) × 2/4 = n(P) : 2. M(P2O5) = 2×31 + 5×16 = 142 g/mol.\nBước 2: n(P) = 6,2 : 31 = 0,2 mol. Suy ra n(P2O5) = 0,2 : 2 = 0,1 mol.\nBước 3: m(P2O5) = 0,1 × 142 = 14,2 g.\nKiểm tra bảo toàn khối lượng: 6,2 g P cộng 8 g O2 (0,25 mol) bằng 14,2 g.\nLỗi thường gặp: dùng tỉ lệ 1 : 1 sẽ ra 28,4 g; quên nhân khối lượng mol 142 và chỉ lấy 0,1 mol; tính khối lượng mol P2O5 chỉ là 31 + 80 = 111 do viết sai công thức.\nĐáp số: 14,2"
  },
  {
    "id": "Sci8X_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất hoá học của muối",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nhóm học sinh khảo sát phản ứng của một số muối và đưa ra các nhận định sau:",
    "options": [
      "Nhúng dây đồng vào dung dịch FeSO4 thì có sắt bám lên dây đồng",
      "Nhỏ dung dịch NaOH vào dung dịch CuSO4 tạo kết tủa xanh lam Cu(OH)2",
      "Trộn dung dịch NaCl với dung dịch KNO3 tạo kết tủa NaNO3 nên phản ứng xảy ra",
      "Cho CaCO3 vào dung dịch HCl thì có khí CO2 thoát ra"
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Phản ứng của muối xảy ra khi sản phẩm có kết tủa, chất khí hoặc kim loại mạnh đẩy kim loại yếu.",
    "explanation": "Bước 1: Muối tác dụng với kim loại (kim loại mạnh đẩy kim loại yếu), với acid, với base, với muối khác (cần có kết tủa hoặc khí tạo thành).\nBước 2: Phân tích:\nÝ a) SAI vì Cu hoạt động yếu hơn Fe nên không đẩy được Fe ra khỏi FeSO4.\nÝ b) ĐÚNG vì 2NaOH + CuSO4 → Cu(OH)2↓ + Na2SO4, kết tủa xanh lam.\nÝ c) SAI vì NaNO3 tan trong nước, không tạo kết tủa hay khí nên NaCl và KNO3 không phản ứng.\nÝ d) ĐÚNG vì CaCO3 + 2HCl → CaCl2 + H2O + CO2↑.\nMẹo: trước khi kết luận có phản ứng, hãy kiểm tra xem có kết tủa, khí hay kim loại mới không."
  },
  {
    "id": "Sci8X_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tính khối lượng AgCl từ AgNO3",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Trộn 100 mL dung dịch AgNO3 0,2 M với lượng dư dung dịch NaCl, thu được kết tủa AgCl. Tính khối lượng kết tủa AgCl (đơn vị gam; Ag = 108, Cl = 35,5), làm tròn đến hàng phần trăm.",
    "answer": "2,87",
    "hint": "Tính số mol AgNO3 bằng thể tích (L) nhân nồng độ; AgCl và AgNO3 có tỉ lệ mol 1 : 1.",
    "explanation": "Bước 1: AgNO3 + NaCl → AgCl↓ + NaNO3. NaCl dư nên AgNO3 phản ứng hết; tỉ lệ mol AgNO3 : AgCl = 1 : 1. M(AgCl) = 108 + 35,5 = 143,5 g/mol.\nBước 2: n(AgNO3) = 0,1 L × 0,2 mol/L = 0,02 mol, suy ra n(AgCl) = 0,02 mol.\nBước 3: m(AgCl) = 0,02 × 143,5 = 2,87 g.\nKiểm tra: 2,87 : 143,5 = 0,02 mol.\nLỗi thường gặp: quên đổi 100 mL sang 0,1 L sẽ ra 2870 g; dùng nhầm khối lượng mol của Ag (108) cho 2,16 g.\nĐáp số: 2,87"
  },
  {
    "id": "Sci8X_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phân bón NPK",
    "category": "chemistry",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một bao phân NPK có khối lượng 50 kg, ghi nhãn 16-16-8 (tương ứng 16% N, 16% P2O5, 8% K2O). Xét các nhận định sau:",
    "options": [
      "Phân NPK chứa đồng thời cả ba nguyên tố dinh dưỡng chính N, P, K",
      "Urea CO(NH2)2 là một loại phân kali vì hay tan trong nước",
      "Trong bao phân có 8 kg K2O tương đương",
      "Trong bao phân có 8 kg nguyên tố N theo độ dinh dưỡng ghi trên bao"
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Độ dinh dưỡng là phần trăm khối lượng N, P2O5, K2O trong phân.",
    "explanation": "Bước 1: Phân NPK là phân hỗn hợp chứa N, P, K; các số trên bao cho biết phần trăm N, P2O5, K2O.\nBước 2: Phân tích:\nÝ a) ĐÚNG vì NPK là viết tắt của ba nguyên tố nitrogen, phosphorus, potassium.\nÝ b) SAI vì urea chứa nitrogen nên là phân đạm, không phải phân kali.\nÝ c) SAI vì lượng K2O = 50 × 8% = 4 kg, không phải 8 kg.\nÝ d) ĐÚNG vì lượng N = 50 × 16% = 8 kg.\nMẹo: nhớ thứ tự N - P - K trên bao bì và nhân khối lượng bao với phần trăm tương ứng."
  },
  {
    "id": "Sci8X_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính khối lượng nitrogen trong urea",
    "category": "chemistry",
    "difficulty": "medium",
    "type": "short",
    "question": "Một nông dân có 120 kg urea CO(NH2)2 nguyên chất. Tính khối lượng nitrogen có trong lượng urea này (đơn vị kg; C = 12, O = 16, N = 14, H = 1).",
    "answer": "56",
    "hint": "Tính %N trong urea hoặc dùng tỉ lệ 28/60 rồi nhân với khối lượng urea.",
    "explanation": "Bước 1: M(CO(NH2)2) = 12 + 16 + 2×(14 + 2) = 60 g/mol; trong 60 g urea có 2 × 14 = 28 g N.\nBước 2: Khối lượng N = 120 × 28 : 60 = 56 kg (cũng bằng 120 × 46,67% = 56 kg).\nBước 3: Lượng urea này cung cấp 56 kg nitrogen.\nKiểm tra: 56 : 120 = 0,4667 = 46,67%, đúng bằng hàm lượng N trong urea.\nLỗi thường gặp: chỉ tính 1 nguyên tử N (28 kg); lấy 28 : 60 mà quên nhân 120 nên ra 0,47 thay vì 56.\nĐáp số: 56"
  },
  {
    "id": "Sci8X_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Khối đồng hình lập phương",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một khối đồng hình lập phương cạnh 10 cm có khối lượng 8,9 kg, đặt trên mặt bàn nằm ngang (g = 10 N/kg). Xét các phát biểu:",
    "options": [
      "Thể tích khối đồng là 100 cm³",
      "Khối lượng riêng của đồng là 8 900 kg/m³",
      "Áp suất khối đồng tác dụng lên mặt bàn là 8 900 Pa",
      "Cắt khối đồng làm đôi thì khối lượng riêng của mỗi nửa giảm một nửa"
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Tính thể tích bằng lập phương cạnh, đổi sang m³, rồi tính D và p.",
    "explanation": "Bước 1: Thể tích V = a³; D = m/V; áp suất p = F/S với F = 10m và S là diện tích mặt đáy.\nBước 2: Phân tích:\nÝ a) SAI vì V = 10 × 10 × 10 = 1 000 cm³ (không phải 100 cm³).\nÝ b) ĐÚNG vì V = 1 000 cm³ = 0,001 m³ nên D = 8,9 : 0,001 = 8 900 kg/m³.\nÝ c) ĐÚNG vì F = 89 N, S = 10 × 10 = 100 cm² = 0,01 m² nên p = 89 : 0,01 = 8 900 Pa.\nÝ d) SAI vì khối lượng riêng là đặc trưng của chất, không đổi khi cắt khối vật; cả khối lượng và thể tích đều giảm một nửa nên tỉ số không đổi.\nMẹo: khối lượng riêng chỉ phụ thuộc loại chất, không phụ thuộc kích thước vật."
  },
  {
    "id": "Sci8X_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất của xe tải lên mặt đường",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một xe tải có khối lượng 6 tấn (g = 10 N/kg), có 6 bánh xe, diện tích tiếp xúc của mỗi bánh với mặt đường là 0,02 m². Tính áp suất xe tác dụng lên mặt đường theo đơn vị kPa (1 kPa = 1 000 Pa).",
    "answer": "500",
    "hint": "Đổi tấn sang kg, tính trọng lượng rồi chia cho tổng diện tích của 6 bánh.",
    "explanation": "Bước 1: Khối lượng m = 6 tấn = 6 000 kg nên áp lực F = 10 × 6 000 = 60 000 N. Tổng diện tích tiếp xúc S = 6 × 0,02 = 0,12 m².\nBước 2: p = F/S = 60 000 : 0,12 = 500 000 Pa.\nBước 3: Đổi sang kPa: 500 000 : 1 000 = 500 kPa.\nKiểm tra: 500 000 Pa × 0,12 m² = 60 000 N, đúng bằng trọng lượng xe.\nLỗi thường gặp: chỉ tính một bánh xe (60 000 : 0,02 = 3 000 kPa); quên đổi tấn sang kg; quên đổi Pa sang kPa nên ghi 500 000.\nĐáp số: 500"
  },
  {
    "id": "Sci8X_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Thí nghiệm Torricelli",
    "category": "physics",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong thí nghiệm Torricelli, người ta đổ đầy thuỷ ngân vào ống thuỷ tinh dài, úp ngược ống vào chậu thuỷ ngân thì thuỷ ngân tụt xuống còn một cột cao khoảng 760 mm ở mặt biển. Xét các phát biểu:",
    "options": [
      "Lên cao thì áp suất khí quyển tăng nên cột thuỷ ngân dâng cao hơn 760 mm",
      "Khi nghiêng ống đi, chiều cao thẳng đứng của cột thuỷ ngân giảm xuống",
      "Nếu thay thuỷ ngân bằng nước thì cột nước cao hơn 10 m do nước nhẹ hơn thuỷ ngân",
      "Áp suất khí quyển ở mặt biển khoảng 760 mmHg tương đương khoảng 101 325 Pa"
    ],
    "answers": [
      false,
      false,
      true,
      true
    ],
    "hint": "Cột chất lỏng cân bằng với áp suất khí quyển; lên cao áp suất giảm; cột nước cần cao hơn cột thuỷ ngân.",
    "explanation": "Bước 1: Cột chất lỏng trong ống cân bằng với áp suất khí quyển: p(khí quyển) = d × h. Ở mặt biển, p khoảng 101 325 Pa, ứng với h = 760 mm thuỷ ngân.\nBước 2: Phân tích:\nÝ a) SAI vì lên cao lớp không khí mỏng đi, áp suất khí quyển giảm nên cột thuỷ ngân hạ xuống.\nÝ b) SAI vì khi nghiêng ống, chiều dài cột thuỷ ngân tăng nhưng chiều cao thẳng đứng vẫn giữ 760 mm vì áp suất khí quyển không đổi.\nÝ c) ĐÚNG vì nước có trọng lượng riêng 10 000 N/m³, h = 101 325 : 10 000 ≈ 10,1 m, lớn hơn 10 m.\nÝ d) ĐÚNG vì 760 mmHg tương đương khoảng 101 325 Pa.\nMẹo: chiều cao cột chất lỏng tỉ lệ nghịch với trọng lượng riêng khi áp suất khí quyển cố định."
  },
  {
    "id": "Sci8X_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Áp suất tại điểm cách đáy bể",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bể chứa nước sâu 1,5 m (trọng lượng riêng của nước 10 000 N/m³). Tính áp suất do nước gây ra tại một điểm cách đáy bể 0,5 m, bỏ qua áp suất khí quyển, đơn vị Pa.",
    "answer": "10000",
    "hint": "Độ sâu của điểm được tính từ mặt thoáng, không phải từ đáy.",
    "explanation": "Bước 1: Độ sâu của điểm tính từ mặt nước: h = 1,5 - 0,5 = 1 m (điểm cách đáy 0,5 m nên cách mặt thoáng 1 m).\nBước 2: Áp suất p = d × h = 10 000 × 1 = 10 000 Pa.\nBước 3: Áp suất do nước gây ra tại điểm đó là 10 000 Pa.\nKiểm tra: p : d = 10 000 : 10 000 = 1 m, đúng với độ sâu đã tính.\nLỗi thường gặp: lấy luôn chiều cao 0,5 m tính từ đáy thành độ sâu (5 000 Pa); lấy độ sâu của cả bể 1,5 m (15 000 Pa).\nĐáp số: 10000"
  },
  {
    "id": "Sci8X_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Khí CO2 và nước vôi trong",
    "category": "review",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một bình chứa 0,2 mol khí CO2 ở 25 °C, 1 bar. Cho C = 12, O = 16, Ca = 40, khối lượng mol trung bình của không khí là 29 g/mol, thể tích mol khí là 24,79 L/mol. Xét các phát biểu:",
    "options": [
      "Khí CO2 nhẹ hơn không khí",
      "Thể tích của lượng khí CO2 trong bình là 4,958 L",
      "CO2 là oxide base nên làm quỳ tím ẩm chuyển sang màu xanh",
      "Dẫn hết lượng CO2 này vào nước vôi trong dư thì thu được 20 g kết tủa CaCO3"
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Dùng tỉ khối, thể tích mol và tính chất của oxide acid.",
    "explanation": "Bước 1: Tỉ khối của CO2 so với không khí là d = 44 : 29; thể tích khí V = n × 24,79; CO2 là oxide acid, CO2 + Ca(OH)2 → CaCO3↓ + H2O.\nBước 2: Phân tích:\nÝ a) SAI vì d = 44 : 29 ≈ 1,52 > 1 nên CO2 nặng hơn không khí.\nÝ b) ĐÚNG vì V = 0,2 × 24,79 = 4,958 L.\nÝ c) SAI vì CO2 là oxide acid; tan trong nước tạo acid carbonic nên làm quỳ tím ẩm chuyển hồng/đỏ, không hoá xanh.\nÝ d) ĐÚNG vì n(CaCO3) = n(CO2) = 0,2 mol, m = 0,2 × 100 = 20 g.\nMẹo: tỉ khối lớn hơn 1 thì nặng hơn không khí."
  },
  {
    "id": "Sci8X_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lượng riêng của dầu ăn",
    "category": "review",
    "difficulty": "medium",
    "type": "short",
    "question": "Một chai chứa 1,5 L dầu ăn có khối lượng dầu là 1,2 kg. Tính khối lượng riêng của dầu ăn theo đơn vị kg/m³ (1 L = 0,001 m³).",
    "answer": "800",
    "hint": "Đổi 1,5 L sang m³ rồi dùng D = m/V.",
    "explanation": "Bước 1: Khối lượng riêng D = m/V. Dữ kiện: m = 1,2 kg; V = 1,5 L = 1,5 × 0,001 = 0,0015 m³.\nBước 2: D = 1,2 : 0,0015 = 800 kg/m³.\nBước 3: Khối lượng riêng của dầu ăn là 800 kg/m³ (nhẹ hơn nước 1 000 kg/m³ nên dầu nổi trên nước).\nKiểm tra: m = D × V = 800 × 0,0015 = 1,2 kg, đúng đề bài.\nLỗi thường gặp: quên đổi lít sang m³ nên ra 0,8 hoặc dùng 1,5 trực tiếp; nhầm khối lượng với trọng lượng dẫn đến sai số 10 lần.\nĐáp số: 800"
  },
  {
    "id": "Sci8X_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phân bón urea",
    "category": "review",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một nông dân dùng một bao phân đạm urea CO(NH2)2 nặng 50 kg (coi như urea nguyên chất). Cho C = 12, O = 16, N = 14, H = 1. Xét các nhận định sau:",
    "options": [
      "Khối lượng mol của urea là 60 g/mol",
      "Trong bao phân có khoảng 23,3 kg nguyên tố nitrogen",
      "Phần trăm khối lượng nitrogen trong urea khoảng 23,3%",
      "Urea là phân đạm vì cung cấp nguyên tố nitrogen cho cây"
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính khối lượng mol urea, phần trăm N rồi nhân với khối lượng bao phân.",
    "explanation": "Bước 1: Urea CO(NH2)2 có M = 12 + 16 + 2 × (14 + 2) = 60 g/mol, trong đó khối lượng N là 28 g, nên %N = 28 : 60 ≈ 46,7%.\nBước 2: Phân tích:\nÝ a) ĐÚNG vì M = 12 + 16 + 28 + 4 = 60 g/mol.\nÝ b) ĐÚNG vì khối lượng N = 50 × 28 : 60 ≈ 23,3 kg.\nÝ c) SAI vì phần trăm N là khoảng 46,7%; con số 23,3 là khối lượng N tính theo kg của 50 kg phân, hoặc là giá trị khi chỉ tính một nguyên tử N.\nÝ d) ĐÚNG vì phân đạm là phân cung cấp nguyên tố nitrogen cho cây trồng.\nMẹo: phân biệt phần trăm khối lượng với khối lượng nguyên tố trong một bao phân."
  },
  {
    "id": "Sci8X_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển nồng độ phần trăm sang nồng độ mol",
    "category": "review",
    "difficulty": "hard",
    "type": "short",
    "question": "Dung dịch NaOH 20% có khối lượng riêng 1,2 g/mL. Tính nồng độ mol của dung dịch này (đơn vị mol/L; Na = 23, O = 16, H = 1).",
    "answer": "6",
    "hint": "Xét 1 lít dung dịch: tính khối lượng dung dịch, khối lượng NaOH rồi số mol.",
    "explanation": "Bước 1: Xét 1 L = 1 000 mL dung dịch. Khối lượng dung dịch = 1 000 × 1,2 = 1 200 g.\nBước 2: Khối lượng NaOH = 1 200 × 20% = 240 g. M(NaOH) = 40 g/mol nên n(NaOH) = 240 : 40 = 6 mol.\nBước 3: Nồng độ mol CM = 6 mol : 1 L = 6 mol/L.\nKiểm tra: dùng công thức CM = 10 × D × C% : M = 10 × 1,2 × 20 : 40 = 6 mol/L, cùng kết quả.\nLỗi thường gặp: quên nhân khối lượng riêng nên lấy 1 000 × 20% = 200 g (5 mol/L); quên đổi mL sang lít.\nĐáp số: 6"
  },
  {
    "id": "Sci8X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vật nổi hay chìm khi thả vào nước",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một vật có khối lượng 0,3 kg và thể tích 400 cm³ được thả nhẹ vào bể nước (d = 10 000 N/m³, g = 10 N/kg). Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Nếu vật chìm hoàn toàn thì lực đẩy Ác-si-mét tác dụng lên vật là 4 N.",
      "Vật sẽ chìm xuống đáy bể.",
      "Khi vật nằm yên, lực đẩy Ác-si-mét tác dụng lên vật bằng 4 N.",
      "Khi vật nằm yên, thể tích phần vật nhô lên khỏi mặt nước là 100 cm³."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính trọng lượng vật và lực đẩy lớn nhất khi chìm hoàn toàn, rồi so sánh chúng.",
    "explanation": "Bước 1: Trọng lượng vật P = 10 × 0,3 = 3 N. Nếu chìm hoàn toàn, lực đẩy lớn nhất F_max = d · V = 10 000 × 4 × 10^-4 = 4 N. So sánh P với F_max để biết vật nổi hay chìm.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì F_max = 10 000 × 4 × 10^-4 = 4 N khi vật chìm hoàn toàn.\nÝ b) SAI vì F_max = 4 N lớn hơn P = 3 N nên vật không chìm xuống đáy mà nổi lên một phần.\nÝ c) SAI vì khi nằm yên (nổi cân bằng) F_A = P = 3 N chứ không phải 4 N.\nÝ d) ĐÚNG vì V_chìm = 3 / 10 000 = 3 × 10^-4 m³ = 300 cm³, nên phần nhô lên là 400 - 300 = 100 cm³.\nMẹo: nổi thì F_A = P; muốn tìm phần chìm, lấy P chia cho d."
  },
  {
    "id": "Sci8X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lực đẩy của nước biển",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một vật có thể tích 200 cm³ được nhúng chìm hoàn toàn trong nước biển có trọng lượng riêng 10 300 N/m³. Tính độ lớn lực đẩy Ác-si-mét tác dụng lên vật, đơn vị N (viết đúng giá trị, dùng dấu phẩy thập phân).",
    "answer": "2,06",
    "hint": "Đổi 200 cm³ ra m³ rồi nhân với trọng lượng riêng của nước biển.",
    "explanation": "Bước 1: Cho V = 200 cm³, d = 10 300 N/m³; cần tìm F_A. Dùng công thức F_A = d · V với V tính bằng m³.\nBước 2: Đổi 200 cm³ = 200 × 10^-6 m³ = 2 × 10^-4 m³. Thay số: F_A = 10 300 × 2 × 10^-4 = 2,06 N.\nBước 3: Lực đẩy Ác-si-mét tác dụng lên vật là 2,06 N, lớn hơn một chút so với lực đẩy trong nước ngọt (2 N) vì nước biển có trọng lượng riêng lớn hơn.\nKiểm tra: ước lượng 200 cm³ = 0,2 lít, trọng lượng khoảng 0,2 × 10,3 = 2,06 N, khớp.\nLỗi thường gặp: không đổi cm³ sang m³ (ra 2 060 000); hoặc dùng d của nước ngọt 10 000 nên ra 2 N.\nMẹo: nước biển nặng hơn nước ngọt nên đẩy vật mạnh hơn.\nĐáp số: 2,06"
  },
  {
    "id": "Sci8X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Giác hút cao su và áp suất khí quyển",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một chiếc móc treo có giác hút bằng cao su được ấn chặt vào tấm gạch men phẳng, nhẵn; không khí giữa giác hút và gạch đã bị ép ra ngoài. Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Giác hút bám vào gạch nhờ áp suất khí quyển ép từ bên ngoài lên giác hút.",
      "Nếu đặt cả hệ thống vào buồng chân không thì móc vẫn bám chắc như cũ.",
      "Giác hút có diện tích lớn hơn thì lực ép của khí quyển lên nó lớn hơn.",
      "Khi để một chút không khí lọt vào dưới giác hút thì móc bám chắc hơn."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Lực giữ giác hút là áp lực của không khí bên ngoài, hãy xem điều gì xảy ra khi áp suất hai bên bằng nhau.",
    "explanation": "Bước 1: Áp suất khí quyển ép lên mọi bề mặt. Khi không khí dưới giác hút bị ép ra ngoài, áp suất bên trong rất nhỏ so với bên ngoài, nên áp lực F = p · S của khí quyển ép giác hút vào gạch.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì chính áp suất khí quyển ở bên ngoài (lớn hơn áp suất trong giác) ép giác hút dính vào gạch.\nÝ b) SAI vì trong buồng chân không không còn không khí bên ngoài ép vào nên móc không còn bám, sẽ rơi xuống.\nÝ c) ĐÚNG vì F = p · S: cùng áp suất khí quyển p, diện tích S lớn hơn thì lực ép lớn hơn (ví dụ giác hút 20 cm² chịu khoảng 200 N).\nÝ d) SAI vì khi không khí lọt vào, áp suất trong giác tăng lên gần bằng bên ngoài nên lực ép giữ móc giảm, móc dễ rơi.\nMẹo: giác hút không \"hút\" mà thực ra là không khí bên ngoài \"ép\" vào."
  },
  {
    "id": "Sci8X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Áp suất tổng cộng của thợ lặn",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một thợ lặn ở độ sâu 8 m dưới mặt nước (d = 10 000 N/m³). Biết áp suất khí quyển tại mặt nước là 100 000 Pa. Áp suất tổng cộng tác dụng lên thợ lặn bằng tổng áp suất khí quyển và áp suất do nước gây ra. Tính áp suất tổng cộng đó theo đơn vị kPa (1 kPa = 1 000 Pa).",
    "answer": "180",
    "hint": "Cộng áp suất khí quyển với áp suất p = d · h của cột nước, rồi đổi Pa sang kPa.",
    "explanation": "Bước 1: Cho h = 8 m, d = 10 000 N/m³, p_khí quyển = 100 000 Pa. Áp suất tổng cộng p = p_khí quyển + d · h; sau đó đổi sang kPa (chia cho 1 000).\nBước 2: Áp suất do nước: d · h = 10 000 × 8 = 80 000 Pa. Áp suất tổng cộng: p = 100 000 + 80 000 = 180 000 Pa = 180 kPa.\nBước 3: Áp suất tổng cộng tác dụng lên thợ lặn là 180 kPa, gần gấp 1,8 lần áp suất ở mặt nước.\nKiểm tra: mỗi 10 m nước tăng thêm khoảng 100 kPa, nên 8 m tăng khoảng 80 kPa; cộng 100 kPa được 180 kPa, khớp.\nLỗi thường gặp: quên cộng áp suất khí quyển (ra 80 kPa); quên đổi Pa sang kPa nên ghi 180 000.\nMẹo: ở dưới nước, thợ lặn chịu cả áp suất của không khí phía trên mặt nước lẫn áp suất của cột nước.\nĐáp số: 180"
  },
  {
    "id": "Sci8X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng tấm ván nghiêng đưa hàng lên xe",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một công nhân dùng tấm ván dài 3 m kê lên sàn xe cao 1 m để kéo thùng hàng nặng 900 N lên xe (bỏ qua ma sát). Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Lực kéo thùng hàng lên theo tấm ván là 300 N.",
      "Nếu thay bằng tấm ván dài 6 m (cùng độ cao sàn xe), lực kéo giảm còn 150 N.",
      "Dùng tấm ván dài hơn thì quãng đường kéo thùng hàng ngắn đi.",
      "Dùng tấm ván nghiêng giúp được lợi về công so với nâng thẳng thùng lên sàn xe."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Khi bỏ qua ma sát, F · l = P · h; hãy xem lực thay đổi thế nào khi ván dài hơn.",
    "explanation": "Bước 1: Khi bỏ qua ma sát, công kéo theo ván bằng công nâng thẳng: F · l = P · h, suy ra F = P · h / l. Mặt phẳng nghiêng cho lợi về lực, thiệt về đường đi, không lợi về công.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì F = 900 × 1 / 3 = 300 N.\nÝ b) ĐÚNG vì với l = 6 m: F = 900 × 1 / 6 = 150 N, lực giảm một nửa khi ván dài gấp đôi.\nÝ c) SAI vì ván dài hơn thì thùng phải đi quãng đường dài hơn (6 m thay vì 3 m); ván càng dài càng ít tốn lực nhưng đường kéo càng dài.\nÝ d) SAI vì máy cơ đơn giản không cho lợi về công: công kéo theo ván 300 × 3 = 900 J bằng công nâng thẳng 900 × 1 = 900 J.\nMẹo: lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi, công không đổi."
  },
  {
    "id": "Sci8X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm cánh tay đòn của lực tác dụng",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Dùng một đòn bẩy để nâng tảng đá nặng 800 N. Cánh tay đòn của lực do tảng đá tác dụng lên đòn bẩy là 0,3 m. Người ta tác dụng lực 120 N để đòn bẩy cân bằng. Tính cánh tay đòn của lực 120 N này, đơn vị mét (m).",
    "answer": "2",
    "hint": "Viết điều kiện cân bằng F1·d1 = F2·d2 rồi giải tìm cánh tay đòn chưa biết.",
    "explanation": "Bước 1: Cho F2 = 800 N, d2 = 0,3 m, F1 = 120 N; cần tìm d1. Điều kiện cân bằng của đòn bẩy: F1 · d1 = F2 · d2.\nBước 2: Thay số: 120 · d1 = 800 × 0,3 = 240, suy ra d1 = 240 / 120 = 2 m.\nBước 3: Cánh tay đòn của lực 120 N là 2 m, dài gấp hơn 6 lần cánh tay đòn của lực cản 0,3 m, nên lực nhỏ nâng được vật nặng.\nKiểm tra: 120 × 2 = 240 và 800 × 0,3 = 240, hai tích bằng nhau.\nLỗi thường gặp: đảo thành d1 = 120 × 0,3 / 800 ≈ 0,045 m (nhân nhầm tỉ lệ); không thay đúng cánh tay đòn tương ứng với từng lực.\nMẹo: lực nhỏ hơn thì cánh tay đòn phải dài hơn, và tỉ số d1 / d2 bằng F2 / F1.\nĐáp số: 2"
  },
  {
    "id": "Sci8X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Vận động viên cử tạ",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một vận động viên cử tạ nâng quả tạ 20 kg từ sàn lên cao 1,5 m trong 3 s rồi giữ yên quả tạ ở độ cao đó trong 5 s (g = 10 N/kg). Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Công của lực nâng trong 3 s đầu là 300 J.",
      "Công suất trung bình trong 3 s đầu là 150 W.",
      "Trong 5 s giữ yên quả tạ ở trên cao, lực nâng vẫn thực hiện công cơ học.",
      "Nếu nâng quả tạ lên cùng độ cao đó trong 2 s thì công suất trung bình là 150 W."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Công chỉ có khi vật dịch chuyển; công suất bằng công chia thời gian.",
    "explanation": "Bước 1: Lực nâng tối thiểu bằng trọng lượng F = 10 × 20 = 200 N, quả tạ lên cao s = 1,5 m. Công A = F · s; công suất P = A / t.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì A = 200 × 1,5 = 300 J.\nÝ b) SAI vì P = 300 / 3 = 100 W chứ không phải 150 W.\nÝ c) SAI vì khi giữ yên, quả tạ không dịch chuyển (s = 0) nên lực nâng không thực hiện công.\nÝ d) ĐÚNG vì nâng cùng độ cao thì công vẫn 300 J, nhưng thời gian là 2 s nên P = 300 / 2 = 150 W.\nMẹo: nâng nhanh hơn không làm công lớn hơn mà chỉ làm công suất lớn hơn."
  },
  {
    "id": "Sci8X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Công suất khi leo cầu thang",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một học sinh có khối lượng 45 kg leo lên 40 bậc cầu thang, mỗi bậc cao 16 cm, mất 24 s (g = 10 N/kg). Tính công suất trung bình của học sinh khi leo cầu thang, đơn vị oát (W).",
    "answer": "120",
    "hint": "Tính độ cao tổng cộng, công chống lại trọng lực rồi chia cho thời gian.",
    "explanation": "Bước 1: Độ cao tổng cộng h = 40 × 16 cm = 640 cm = 6,4 m. Trọng lượng học sinh P = 10 × 45 = 450 N. Công: A = P · h; công suất: P_ss = A / t.\nBước 2: A = 450 × 6,4 = 2 880 J. Công suất trung bình: 2 880 / 24 = 120 W.\nBước 3: Công suất trung bình của học sinh là 120 W.\nKiểm tra: trong 24 s với công suất 120 W thì công là 120 × 24 = 2 880 J, khớp với A đã tính.\nLỗi thường gặp: quên đổi cm sang m (ra công quá lớn); dùng khối lượng thay trọng lượng (ra 12 W); quên tính tổng chiều cao 40 bậc.\nMẹo: leo thang cũng là nâng cơ thể lên cao nên A = 10 · m · h.\nĐáp số: 120"
  },
  {
    "id": "Sci8X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Viên bi trượt trên máng cong nhẵn",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một viên bi có khối lượng 0,1 kg được thả không vận tốc ban đầu từ điểm A cao 0,8 m trên máng cong nhẵn (bỏ qua ma sát), trượt xuống điểm B ở mặt đất. Chọn mốc thế năng tại mặt đất, g = 10 N/kg. Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Cơ năng của viên bi tại A bằng 0,8 J.",
      "Tại B, thế năng bằng 0 và động năng bằng 0,8 J.",
      "Vận tốc của viên bi tại B bằng 8 m/s.",
      "Tại điểm C trên máng cao 0,4 m, cơ năng của viên bi vẫn bằng 0,8 J."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Không có ma sát nên cơ năng bảo toàn; thế năng tại A đổi thành động năng tại B.",
    "explanation": "Bước 1: Tại A viên bi đứng yên nên cơ năng chỉ có thế năng: W = 10 · m · h = 10 × 0,1 × 0,8 = 0,8 J. Bỏ qua ma sát nên cơ năng bảo toàn trong suốt quá trình trượt.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì W_A = 10 × 0,1 × 0,8 = 0,8 J.\nÝ b) ĐÚNG vì tại B độ cao bằng 0 nên thế năng bằng 0, cơ năng bảo toàn nên động năng bằng 0,8 J.\nÝ c) SAI vì 1/2 × 0,1 × v² = 0,8 nên v² = 16, suy ra v = 4 m/s chứ không phải 8 m/s.\nÝ d) ĐÚNG vì cơ năng bảo toàn, tại C (thế năng 0,4 J, động năng 0,4 J) tổng vẫn là 0,8 J.\nMẹo: không có ma sát thì cơ năng ở mọi vị trí đều bằng nhau."
  },
  {
    "id": "Sci8X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Vận tốc chạm đất khi rơi từ độ cao lớn",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một vật rơi tự do từ độ cao 45 m (bỏ qua sức cản của không khí, g = 10 m/s², chọn mốc thế năng tại mặt đất). Dùng bảo toàn cơ năng, tính vận tốc của vật khi chạm đất, đơn vị m/s.",
    "answer": "30",
    "hint": "Thế năng ban đầu 10·m·h bằng động năng 1/2·m·v² khi chạm đất; khối lượng m sẽ rút gọn.",
    "explanation": "Bước 1: Cơ năng bảo toàn: thế năng ban đầu bằng động năng khi chạm đất: m · g · h = 1/2 · m · v². Khối lượng m ở hai vế giản ước nên v² = 2 · g · h.\nBước 2: Thay số: v² = 2 × 10 × 45 = 900, suy ra v = 30 m/s.\nBước 3: Vận tốc của vật khi chạm đất là 30 m/s (108 km/h).\nKiểm tra: động năng khi chạm đất mỗi kg là 1/2 × 30² = 450 J, thế năng ban đầu mỗi kg là 10 × 45 = 450 J, bằng nhau.\nLỗi thường gặp: quên lấy căn bậc hai nên ghi 900; bỏ hệ số 2 trong v² = 2gh nên ra v = căn 450 khoảng 21 m/s; nhầm khối lượng cần cho kết quả.\nMẹo: vận tốc chạm đất không phụ thuộc khối lượng khi bỏ qua sức cản.\nĐáp số: 30"
  },
  {
    "id": "Sci8X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lắp mạch đo bóng đèn pin",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Bạn Lan lắp một mạch gồm pin, công tắc và một bóng đèn pin, rồi dùng ampe kế và vôn kế để đo các đại lượng của bóng đèn. Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Ampe kế phải mắc nối tiếp với bóng đèn để đo cường độ dòng điện qua đèn.",
      "Vôn kế cần mắc nối tiếp vào mạch để đo hiệu điện thế giữa hai đầu bóng đèn.",
      "Ampe kế chỉ 300 mA tức là cường độ dòng điện qua đèn bằng 0,3 A.",
      "Chiều quy ước của dòng điện là chiều chuyển động của các electron trong dây dẫn kim loại."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhớ cách mắc ampe kế, vôn kế và quy ước về chiều dòng điện trong mạch.",
    "explanation": "Bước 1: Ampe kế đo cường độ dòng điện và mắc nối tiếp; vôn kế đo hiệu điện thế và mắc song song; 1 A = 1 000 mA; chiều dòng điện quy ước từ cực dương qua thiết bị đến cực âm của nguồn.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì muốn đo dòng điện chạy qua đèn thì toàn bộ dòng điện phải đi qua ampe kế, tức mắc nối tiếp.\nÝ b) SAI vì vôn kế phải mắc song song với bóng đèn; mắc nối tiếp thì không đo được hiệu điện thế trên đèn và làm dòng điện gần bằng 0.\nÝ c) ĐÚNG vì 300 mA = 300 / 1 000 A = 0,3 A.\nÝ d) SAI vì chiều quy ước là chiều từ cực dương sang cực âm của nguồn, còn electron trong kim loại chuyển động theo chiều ngược lại.\nMẹo: \"A nối tiếp, V song song\" và đổi mA sang A bằng cách chia cho 1 000."
  },
  {
    "id": "Sci8X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hiệu điện thế của bộ nguồn gồm hai loại pin",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bộ nguồn gồm 3 pin loại 1,5 V và 2 pin loại 4,5 V, tất cả mắc nối tiếp cùng chiều với nhau. Tính hiệu điện thế giữa hai cực của bộ nguồn đó, đơn vị vôn (V).",
    "answer": "13,5",
    "hint": "Mắc nối tiếp cùng chiều thì cộng hiệu điện thế của từng nhóm pin.",
    "explanation": "Bước 1: Khi các pin mắc nối tiếp cùng chiều, hiệu điện thế của bộ nguồn bằng tổng hiệu điện thế các pin: U = U_1 + U_2 + ... Ở đây có 3 pin 1,5 V và 2 pin 4,5 V.\nBước 2: Nhóm 3 pin 1,5 V: 3 × 1,5 = 4,5 V. Nhóm 2 pin 4,5 V: 2 × 4,5 = 9 V. Tổng: U = 4,5 + 9 = 13,5 V.\nBước 3: Hiệu điện thế giữa hai cực của bộ nguồn là 13,5 V.\nKiểm tra: cộng từng pin: 1,5 + 1,5 + 1,5 + 4,5 + 4,5 = 13,5 V, khớp.\nLỗi thường gặp: chỉ cộng giá trị của hai loại pin (1,5 + 4,5 = 6 V) mà quên số lượng pin; hoặc đếm sai số pin mỗi loại.\nMẹo: gom các pin cùng loại lại rồi nhân với số lượng trước khi cộng.\nĐáp số: 13,5"
  },
  {
    "id": "Sci8X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Thí nghiệm với một dây dẫn",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một dây dẫn được đặt vào hiệu điện thế 6 V thì cường độ dòng điện chạy qua nó là 0,2 A. Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Điện trở của dây dẫn là 30 Ω.",
      "Nếu tăng hiệu điện thế lên 9 V thì cường độ dòng điện là 0,3 A.",
      "Khi ngắt hiệu điện thế (U = 0) thì điện trở của dây dẫn bằng 0.",
      "Để cường độ dòng điện qua dây là 0,5 A cần đặt hiệu điện thế 15 V."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính R = U / I, rồi dùng R không đổi để suy ra U hoặc I trong các trường hợp khác.",
    "explanation": "Bước 1: Dùng định luật Ohm: R = U / I = 6 / 0,2 = 30 Ω. Điện trở là đặc trưng của dây (phụ thuộc chất liệu, chiều dài, tiết diện) nên không đổi khi U thay đổi.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì R = 6 / 0,2 = 30 Ω.\nÝ b) ĐÚNG vì I = U / R = 9 / 30 = 0,3 A.\nÝ c) SAI vì điện trở là tính chất của dây dẫn, không phụ thuộc vào hiệu điện thế; khi U = 0 thì I = 0 nhưng R vẫn bằng 30 Ω.\nÝ d) ĐÚNG vì U = I · R = 0,5 × 30 = 15 V.\nMẹo: R không đổi nên I tỉ lệ thuận với U; U tăng 1,5 lần thì I cũng tăng 1,5 lần."
  },
  {
    "id": "Sci8X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hiệu điện thế cần đặt vào dây dẫn",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Khi đặt hiệu điện thế 4,5 V vào hai đầu một dây dẫn thì cường độ dòng điện qua dây là 150 mA. Muốn cường độ dòng điện qua dây là 0,2 A thì phải đặt hiệu điện thế bao nhiêu vôn (V)?",
    "answer": "6",
    "hint": "Tính điện trở của dây trước (đổi mA sang A), sau đó dùng U = I · R với I mới.",
    "explanation": "Bước 1: Đổi 150 mA = 0,15 A. Điện trở của dây (không đổi): R = U / I = 4,5 / 0,15 = 30 Ω.\nBước 2: Muốn I' = 0,2 A thì hiệu điện thế cần đặt: U' = I' · R = 0,2 × 30 = 6 V.\nBước 3: Phải đặt hiệu điện thế 6 V vào hai đầu dây.\nKiểm tra: I' = U' / R = 6 / 30 = 0,2 A, đúng yêu cầu; tỉ lệ: 0,2 / 0,15 = 4/3 và 6 / 4,5 = 4/3, hai tỉ lệ bằng nhau.\nLỗi thường gặp: không đổi mA sang A (4,5 / 150 = 0,03 Ω); quên rằng R giữ nguyên khi U thay đổi; lấy U' = 4,5 + 0,2 = 4,7 V (cộng nhầm đơn vị).\nMẹo: R không đổi thì U và I tỉ lệ thuận: U' = 4,5 × 0,2 / 0,15 = 6 V.\nĐáp số: 6"
  },
  {
    "id": "Sci8X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hai điện trở mắc vào nguồn 18 V",
    "category": "physics",
    "difficulty": "medium",
    "type": "tf",
    "question": "Hai điện trở R1 = 12 Ω và R2 = 24 Ω được mắc vào nguồn có hiệu điện thế 18 V, xét hai cách mắc là nối tiếp và song song. Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Khi mắc nối tiếp, điện trở tương đương của đoạn mạch là 36 Ω.",
      "Khi mắc nối tiếp, hiệu điện thế giữa hai đầu R1 là 12 V.",
      "Khi mắc song song, cường độ dòng điện trong mạch chính là 1,5 A.",
      "Khi mắc song song, điện trở tương đương của đoạn mạch là 8 Ω."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính R_tđ cho từng kiểu mắc rồi tính các dòng điện và hiệu điện thế thành phần.",
    "explanation": "Bước 1: Nối tiếp: R_tđ = R_1 + R_2, I chung, U = U_1 + U_2. Song song: U_1 = U_2 = U, I = I_1 + I_2, R_tđ = R_1 · R_2 / (R_1 + R_2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì R_tđ = 12 + 24 = 36 Ω.\nÝ b) SAI vì khi nối tiếp I = 18 / 36 = 0,5 A nên U_1 = 0,5 × 12 = 6 V (còn U_2 = 12 V), không phải 12 V.\nÝ c) SAI vì khi song song I_1 = 18 / 12 = 1,5 A và I_2 = 18 / 24 = 0,75 A nên I = 2,25 A, không phải 1,5 A (1,5 A chỉ là dòng qua R1).\nÝ d) ĐÚNG vì R_tđ = 12 × 24 / 36 = 8 Ω; kiểm tra I = 18 / 8 = 2,25 A, khớp.\nMẹo: mắc song song làm điện trở tương đương nhỏ hơn mọi điện trở thành phần nên dòng chính lớn."
  },
  {
    "id": "Sci8X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở tương đương của hai điện trở song song",
    "category": "physics",
    "difficulty": "medium",
    "type": "short",
    "question": "Hai điện trở R1 = 6 Ω và R2 = 12 Ω được mắc song song vào nguồn 12 V. Tính điện trở tương đương của đoạn mạch, đơn vị ôm (Ω).",
    "answer": "4",
    "hint": "Dùng R = R1·R2 / (R1 + R2) hoặc cộng nghịch đảo các điện trở.",
    "explanation": "Bước 1: Với hai điện trở mắc song song: 1/R_tđ = 1/R_1 + 1/R_2, hay R_tđ = R_1 · R_2 / (R_1 + R_2). Hiệu điện thế nguồn không ảnh hưởng đến giá trị R_tđ.\nBước 2: Thay số: R_tđ = 6 × 12 / (6 + 12) = 72 / 18 = 4 Ω.\nBước 3: Điện trở tương đương của đoạn mạch là 4 Ω, nhỏ hơn điện trở nhỏ nhất (6 Ω).\nKiểm tra: I_1 = 12 / 6 = 2 A, I_2 = 12 / 12 = 1 A nên I = 3 A; R_tđ = 12 / 3 = 4 Ω, khớp.\nLỗi thường gặp: cộng hai điện trở như nối tiếp (18 Ω); lấy trung bình cộng (9 Ω); quên chia cho tổng điện trở.\nMẹo: nếu một điện trở gấp đôi điện trở kia thì R_tđ bằng 2/3 điện trở nhỏ: 2/3 × 6 = 4 Ω.\nĐáp số: 4"
  },
  {
    "id": "Sci8X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Khối nhôm treo vào lực kế",
    "category": "review",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một khối nhôm có thể tích 100 cm³ được treo vào lực kế, ngoài không khí lực kế chỉ 2,7 N. Nhúng chìm hoàn toàn khối nhôm vào nước (d = 10 000 N/m³). Hãy xét tính đúng sai của từng ý.",
    "options": [
      "Lực đẩy Ác-si-mét tác dụng lên khối nhôm là 1 N.",
      "Khi đó lực kế chỉ 1,7 N.",
      "Nếu nhúng chìm hoàn toàn khối nhôm vào dầu có d = 8 000 N/m³ thì lực kế chỉ 1,5 N.",
      "Trọng lượng riêng của nhôm tính từ các số liệu trên là 27 000 N/m³."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính lực đẩy F_A = d · V trước, số chỉ lực kế mới là P - F_A.",
    "explanation": "Bước 1: Đổi V = 100 cm³ = 10^-4 m³. Lực đẩy khi chìm trong chất lỏng: F_A = d · V; số chỉ lực kế khi nhúng: P - F_A, với P = 2,7 N.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì F_A = 10 000 × 10^-4 = 1 N.\nÝ b) ĐÚNG vì số chỉ lực kế = 2,7 - 1 = 1,7 N.\nÝ c) SAI vì trong dầu F_A = 8 000 × 10^-4 = 0,8 N nên lực kế chỉ 2,7 - 0,8 = 1,9 N, không phải 1,5 N.\nÝ d) ĐÚNG vì trọng lượng riêng của nhôm d = P / V = 2,7 / 10^-4 = 27 000 N/m³ (khối lượng riêng 2 700 kg/m³).\nMẹo: nhúng trong chất lỏng có d nhỏ hơn thì lực đẩy nhỏ hơn nên số chỉ lực kế lớn hơn."
  },
  {
    "id": "Sci8X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện mạch chính của hai điện trở song song",
    "category": "review",
    "difficulty": "medium",
    "type": "short",
    "question": "Hai điện trở R1 = 24 Ω và R2 = 36 Ω được mắc song song vào hiệu điện thế 7,2 V. Tính cường độ dòng điện trong mạch chính, đơn vị ampe (A).",
    "answer": "0,5",
    "hint": "Tính dòng điện qua từng điện trở bằng I = U / R rồi cộng lại.",
    "explanation": "Bước 1: Mạch song song: hiệu điện thế mỗi nhánh bằng 7,2 V và cường độ mạch chính I = I_1 + I_2, trong đó I_1 = U / R_1 và I_2 = U / R_2.\nBước 2: I_1 = 7,2 / 24 = 0,3 A; I_2 = 7,2 / 36 = 0,2 A. Cường độ dòng điện trong mạch chính: I = 0,3 + 0,2 = 0,5 A.\nBước 3: Cường độ dòng điện trong mạch chính là 0,5 A.\nKiểm tra: R_tđ = 24 × 36 / 60 = 14,4 Ω và I = 7,2 / 14,4 = 0,5 A, khớp.\nLỗi thường gặp: dùng R_tđ = 24 + 36 = 60 Ω của mạch nối tiếp (I = 0,12 A); chỉ lấy dòng qua một nhánh (0,3 A hoặc 0,2 A).\nMẹo: dòng điện mạch chính luôn lớn hơn dòng qua mỗi nhánh.\nĐáp số: 0,5"
  }
];
