// TOÁN LỚP 7 - CHẶNG 3: TUẦN 19 -> TUẦN 27 (mỗi tuần 10 câu trắc nghiệm; câu Đúng/Sai và Trả lời ngắn nằm ở examFormatMath7.js)
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 - lời giải chi tiết từng bước

export const STAGE_3_MATH7_QUESTIONS = [
  {
    "id": "M7_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết tỉ lệ thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Đẳng thức nào dưới đây là một tỉ lệ thức?",
    "options": [
      "2/5 = 6/10",
      "5/7 = 10/15",
      "3/4 = 6/9",
      "6/9 = 4/6"
    ],
    "correctIndex": 3,
    "hint": "Rút gọn từng tỉ số hoặc so sánh tích chéo của hai vế.",
    "explanation": "Bước 1: Tỉ lệ thức là đẳng thức của hai tỉ số a/b = c/d (b, d khác 0). Hai tỉ số bằng nhau khi tích chéo bằng nhau: a·d = b·c.\nBước 2: Xét từng đẳng thức. Với 6/9 = 4/6: cả hai tỉ số đều rút gọn về 2/3, tích chéo 6·6 = 36 và 9·4 = 36 bằng nhau nên đây là tỉ lệ thức.\nBước 3: Loại trừ các đẳng thức còn lại theo tích chéo: 3/4 = 6/9 sai vì 3·9 = 27 khác 4·6 = 24; 2/5 = 6/10 sai vì 2·10 = 20 khác 5·6 = 30; 5/7 = 10/15 sai vì 5·15 = 75 khác 7·10 = 70.\nKiểm tra: rút gọn hai vế của đẳng thức đúng đều cho kết quả 2/3.\nLỗi thường gặp: thấy tử nhân lên mà quên rằng mẫu cũng phải nhân lên cùng một hệ số.\nMẹo: luôn thử tích chéo, vừa nhanh vừa chắc chắn."
  },
  {
    "id": "M7_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lập tỉ lệ thức từ đẳng thức tích",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Từ đẳng thức 3 · 8 = 4 · 6 ta lập được tỉ lệ thức nào dưới đây?",
    "options": [
      "3/4 = 6/8",
      "3/4 = 8/6",
      "3/6 = 8/4",
      "3/8 = 4/6"
    ],
    "correctIndex": 0,
    "hint": "Hai số ở một vế của tích là hai ngoại tỉ (hoặc hai trung tỉ) của tỉ lệ thức.",
    "explanation": "Bước 1: Tính chất: nếu a·d = b·c (a, b, c, d khác 0) thì ta lập được a/b = c/d. Hai thừa số của một tích là hai ngoại tỉ, hai thừa số của tích còn lại là hai trung tỉ.\nBước 2: Ở đề, lấy 3 và 8 làm hai ngoại tỉ, 4 và 6 làm hai trung tỉ. Khi đó tỉ lệ thức là 3/4 = 6/8 (tử 3 và 6, mẫu 4 và 8 phải cùng \"tỉ số\").\nBước 3: Kiểm tra từng nhiễu bằng tích chéo: 3/6 = 8/4 cho 3·4 = 12 khác 6·8 = 48; 3/8 = 4/6 cho 3·6 = 18 khác 8·4 = 32; 3/4 = 8/6 cho 3·6 = 18 khác 4·8 = 32.\nKiểm tra: 3/4 = 0,75 và 6/8 = 0,75.\nLỗi thường gặp: xếp các số vào tỉ lệ thức nhưng đưa một ngoại tỉ và một trung tỉ vào cùng một hàng chéo sai vị trí.\nMẹo: tích chéo của tỉ lệ thức phải chính là đẳng thức đã cho."
  },
  {
    "id": "M7_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Ngoại tỉ và trung tỉ",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Trong tỉ lệ thức a/b = c/d, hai số hạng a và d được gọi là gì?",
    "options": [
      "Hai trung tỉ",
      "Hai tử số",
      "Hai mẫu số",
      "Hai ngoại tỉ"
    ],
    "correctIndex": 3,
    "hint": "Ngoại là hai số ở \"ngoài\" khi viết a : b = c : d, trung là hai số ở \"giữa\".",
    "explanation": "Bước 1: Viết tỉ lệ thức dạng a : b = c : d. Các số hạng a và d đứng ở hai đầu (ngoài cùng) nên gọi là ngoại tỉ; các số hạng b và c đứng ở giữa nên gọi là trung tỉ.\nBước 2: Áp dụng: a và d là hai số ở hai đầu của a : b = c : d nên chúng là hai ngoại tỉ. Tính chất cơ bản: tích hai ngoại tỉ bằng tích hai trung tỉ, tức a·d = b·c.\nBước 3: Loại trừ: hai trung tỉ là b và c, không phải a và d; hai tử số của a/b = c/d là a và c; hai mẫu số là b và d. Đề hỏi cặp a, d nên chỉ có \"ngoại tỉ\" đúng.\nMẹo ghi nhớ: \"Ngoại\" là ngoài cùng, \"trung\" là ở giữa, tích ngoại bằng tích trung."
  },
  {
    "id": "M7_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm số hạng chưa biết của tỉ lệ thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Tìm x, biết x/6 = 10/15.",
    "options": [
      "90",
      "4",
      "9",
      "25"
    ],
    "correctIndex": 1,
    "hint": "Dùng tính chất tích chéo: x · 15 = 6 · 10.",
    "explanation": "Bước 1: Đề cho tỉ lệ thức x/6 = 10/15, cần tìm số hạng x. Quy tắc: x = (tích hai số còn lại nằm trên đường chéo kia)/(số cùng đường chéo với x).\nBước 2: Tích chéo: x · 15 = 6 · 10 = 60, suy ra x = 60 : 15 = 4.\nBước 3: Kết quả x = 4, trùng với giá trị 4 trong các lựa chọn.\nKiểm tra: thay lại, 4/6 = 2/3 và 10/15 = 2/3, hai vế bằng nhau.\nLỗi thường gặp: giá trị 9 xuất hiện khi lấy 6 · 15 : 10 (đảo vị trí của số cần chia); giá trị 25 khi lấy 10 · 15 : 6; giá trị 90 khi chỉ nhân 6 với 15 mà quên chia.\nMẹo: rút gọn 10/15 = 2/3 trước, rồi x/6 = 2/3 cho x = 4 ngay."
  },
  {
    "id": "M7_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm x trong tỉ lệ thức có biểu thức ở mẫu",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Tìm x, biết 3/(x + 2) = 6/10.",
    "options": [
      "3",
      "5",
      "1",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Dùng tích chéo để tìm x + 2 trước, sau đó mới tìm x.",
    "explanation": "Bước 1: Đề cho tỉ lệ thức 3/(x + 2) = 6/10. Áp dụng tính chất tích hai ngoại tỉ bằng tích hai trung tỉ: 3 · 10 = 6 · (x + 2).\nBước 2: Tính 30 = 6 · (x + 2), suy ra x + 2 = 30 : 6 = 5. Từ đó x = 5 - 2 = 3.\nBước 3: Vậy x = 3, ứng với giá trị 3.\nKiểm tra: thay x = 3, được 3/(3 + 2) = 3/5 và 6/10 = 3/5, bằng nhau.\nLỗi thường gặp: dừng ở x + 2 = 5 và kết luận x = 5; hoặc cộng thêm 2 thay vì trừ để được 7; hoặc nhầm x + 2 = 3 rồi suy ra x = 1.\nMẹo: nên đặt cả cụm x + 2 làm một \"ẩn phụ\" rồi mới tách x."
  },
  {
    "id": "M7_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất hoán vị của tỉ lệ thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho a/b = c/d (các số khác 0). Đẳng thức nào sau đây luôn đúng?",
    "options": [
      "a/d = c/b",
      "a/d = b/c",
      "a/b = d/c",
      "a/c = b/d"
    ],
    "correctIndex": 3,
    "hint": "Từ a·d = b·c, chia hai vế cho cùng một tích để đổi chỗ các số hạng.",
    "explanation": "Bước 1: Từ a/b = c/d ta có a·d = b·c (tích chéo). Từ đẳng thức tích này ta có thể lập các tỉ lệ thức mới bằng cách chia hai vế cho một tích thích hợp.\nBước 2: Chia hai vế của a·d = b·c cho c·d (c, d khác 0): a/c = b/d. Đây chính là tính chất đổi chỗ hai trung tỉ.\nBước 3: Kiểm tra nhiễu bằng ví dụ 2/3 = 4/6 (a = 2, b = 3, c = 4, d = 6): a/d = 2/6 = 1/3 còn b/c = 3/4 nên a/d = b/c sai; a/b = 2/3 còn d/c = 6/4 = 3/2 nên a/b = d/c sai; a/d = 1/3 còn c/b = 4/3 nên a/d = c/b sai. Riêng a/c = 2/4 = 1/2 và b/d = 3/6 = 1/2 đúng.\nLỗi thường gặp: đổi chỗ các chữ cái tuỳ ý mà không kiểm tra lại tích chéo.\nMẹo: thử bằng một tỉ lệ thức số cụ thể như 2/3 = 4/6."
  },
  {
    "id": "M7_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ bản đồ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Trên bản đồ có tỉ lệ 1 : 500 000, hai thành phố cách nhau 6 cm. Khoảng cách thực tế giữa hai thành phố đó là bao nhiêu?",
    "options": [
      "30 km",
      "300 km",
      "60 km",
      "3 km"
    ],
    "correctIndex": 0,
    "hint": "Khoảng cách thực = khoảng cách trên bản đồ nhân với mẫu của tỉ lệ; sau đó đổi cm sang km.",
    "explanation": "Bước 1: Tỉ lệ bản đồ 1 : 500 000 nghĩa là 1 cm trên bản đồ ứng với 500 000 cm trên thực tế. Ta có tỉ lệ thức 1/500 000 = 6/x, trong đó x là khoảng cách thực (cm).\nBước 2: x = 6 · 500 000 = 3 000 000 cm. Đổi đơn vị: 100 000 cm = 1 km nên 3 000 000 cm = 30 km.\nBước 3: Khoảng cách thực tế là 30 km.\nKiểm tra: mỗi 1 cm bản đồ là 5 km thực tế (500 000 cm = 5 km), nên 6 cm là 6 · 5 = 30 km.\nLỗi thường gặp: đổi sai đơn vị, chia cho 1 000 hay 10 000 thay vì 100 000 và ra 3 000 km hay 300 km; hoặc lấy kết quả thiếu một chữ số 0 thành 3 km.\nMẹo: 1 : 500 000 thì 1 cm ứng với 5 km, rất dễ nhẩm."
  },
  {
    "id": "M7_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán pha chế theo tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Để pha siro, cô Hoa dùng nước cốt và nước lọc theo tỉ lệ 2 : 7. Nếu cô dùng 350 ml nước lọc thì cần bao nhiêu ml nước cốt?",
    "options": [
      "50 ml",
      "100 ml",
      "1 225 ml",
      "78 ml"
    ],
    "correctIndex": 1,
    "hint": "Lập tỉ lệ thức: nước cốt / nước lọc = 2/7. Chú ý 350 ml là lượng nước lọc, không phải tổng.",
    "explanation": "Bước 1: Gọi x (ml) là lượng nước cốt. Tỉ lệ nước cốt : nước lọc = 2 : 7 nên x/350 = 2/7.\nBước 2: x = 350 · 2 : 7 = 700 : 7 = 100 (ml).\nBước 3: Cần 100 ml nước cốt.\nKiểm tra: 100/350 = 2/7 (cùng chia cho 50), đúng tỉ lệ đề cho.\nLỗi thường gặp: giá trị 1 225 ml là kết quả khi viết ngược tỉ lệ (350 · 7 : 2); giá trị 50 ml khi chỉ chia 350 cho 7 mà quên nhân với 2; giá trị 78 ml khi hiểu nhầm 350 ml là tổng lượng siro (350 · 2 : 9 ≈ 78).\nMẹo: 350 ml nước lọc chứa 50 phần mỗi phần 7 đơn vị nên mỗi \"phần\" là 50 ml, nước cốt có 2 phần."
  },
  {
    "id": "M7_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chứng minh tính chất từ tỉ lệ thức",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Cho a/b = c/d (b, d khác 0 và các mẫu dưới đây khác 0). Đẳng thức nào sau đây luôn đúng?",
    "options": [
      "(a + b)/b = (c + d)/c",
      "(a - b)/b = (c + d)/d",
      "(a + b)/b = (c + d)/d",
      "(a + b)/a = (c - d)/c"
    ],
    "correctIndex": 2,
    "hint": "Cộng 1 vào cả hai vế của tỉ lệ thức rồi quy đồng.",
    "explanation": "Bước 1: Từ a/b = c/d, cộng 1 vào cả hai vế: a/b + 1 = c/d + 1.\nBước 2: Quy đồng mỗi vế: (a + b)/b = (c + d)/d. Đây là tính chất \"cộng tử với mẫu rồi giữ nguyên mẫu\" của tỉ lệ thức.\nBước 3: Thử nhiễu bằng a/b = c/d = 2/3 = 4/6 (a = 2, b = 3, c = 4, d = 6): vế (a + b)/b = 5/3 và (c + d)/d = 10/6 = 5/3 nên đẳng thức đúng. Còn (c + d)/c = 10/4 = 5/2 khác 5/3; (a + b)/a = 5/2 còn (c - d)/c = -2/4 = -1/2 khác; (a - b)/b = -1/3 khác 5/3.\nKiểm tra: ví dụ số cụ thể ở trên cho cả hai vế đều bằng 5/3.\nLỗi thường gặp: đổi dấu hoặc đổi mẫu số của một vế mà không giữ nguyên mẫu b và d.\nMẹo: \"cộng 1\" hoặc \"trừ 1\" vào hai vế là cách chứng minh nhanh các tính chất."
  },
  {
    "id": "M7_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm x từ tỉ lệ thức có x ở hai ngoại tỉ",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Tìm số dương x, biết x/9 = 4/x.",
    "options": [
      "6",
      "36",
      "13",
      "18"
    ],
    "correctIndex": 0,
    "hint": "Tích chéo cho x · x = 9 · 4, tức x^2 = 36; nhớ điều kiện x > 0.",
    "explanation": "Bước 1: Tỉ lệ thức x/9 = 4/x có x ở cả vị trí ngoại tỉ lẫn trung tỉ. Áp dụng tích chéo: x · x = 9 · 4, tức x^2 = 36.\nBước 2: Số dương có bình phương bằng 36 là x = 6 (vì 6^2 = 36). Theo đề x là số dương nên không nhận giá trị -6.\nBước 3: Vậy x = 6.\nKiểm tra: thay x = 6, được 6/9 = 2/3 và 4/6 = 2/3, hai vế bằng nhau.\nLỗi thường gặp: dừng ở x^2 = 36 và kết luận x = 36; hoặc cộng 9 + 4 = 13; hoặc lấy 36 : 2 = 18 vì tưởng x · x = 2x.\nMẹo: gặp x ở hai chỗ thì thường dẫn tới x^2, đừng bỏ qua điều kiện của đề (ở đây x > 0)."
  },
  {
    "id": "M7_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của dãy tỉ số bằng nhau",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho a/b = c/d (b + d khác 0). Theo tính chất của dãy tỉ số bằng nhau, tỉ số đó còn bằng tỉ số nào?",
    "options": [
      "(a · c)/(b · d)",
      "(a + c)/(b + d)",
      "(a + c)/(b - d)",
      "(a + d)/(b + c)"
    ],
    "correctIndex": 1,
    "hint": "Cộng các tử với nhau và cộng các mẫu với nhau.",
    "explanation": "Bước 1: Tính chất: nếu a/b = c/d thì a/b = c/d = (a + c)/(b + d) = (a - c)/(b - d), với các mẫu khác 0. Tức là cộng (hoặc trừ) các tử với nhau và cộng (hoặc trừ) các mẫu với nhau tương ứng.\nBước 2: Áp dụng: tử là a và c nên tử mới là a + c; mẫu tương ứng là b và d nên mẫu mới là b + d. Vậy tỉ số bằng (a + c)/(b + d).\nBước 3: Loại trừ bằng ví dụ 2/3 = 4/6 (tỉ số 2/3): (a + c)/(b - d) = 6/(-3) = -2; (a · c)/(b · d) = 8/18 = 4/9; (a + d)/(b + c) = 8/7. Cả ba đều khác 2/3, còn (a + c)/(b + d) = 6/9 = 2/3.\nMẹo: tử cộng tử, mẫu cộng mẫu (cùng dấu), không trộn lẫn tử với mẫu."
  },
  {
    "id": "M7_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy tỉ số với phép trừ",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Biết x/5 = y/7. Khi áp dụng tính chất dãy tỉ số bằng nhau với hiệu, ta có x/5 = y/7 bằng tỉ số nào?",
    "options": [
      "(x - y)/(5 - 7)",
      "(x - y)/(5 + 7)",
      "(x - y)/(7 - 5)",
      "(x + y)/(5 - 7)"
    ],
    "correctIndex": 0,
    "hint": "Với hiệu thì lấy hiệu hai tử và hiệu hai mẫu theo cùng thứ tự x, y.",
    "explanation": "Bước 1: Tính chất: a/b = c/d = (a - c)/(b - d). Với dãy x/5 = y/7 ta có x/5 = y/7 = (x - y)/(5 - 7).\nBước 2: Hiệu mẫu là 5 - 7 = -2 nên tỉ số bằng (x - y)/(-2). Thứ tự phải giữ nguyên: tử x trừ y thì mẫu 5 trừ 7.\nBước 3: Loại trừ: (x - y)/(5 + 7) trộn hiệu tử với tổng mẫu nên sai; (x + y)/(5 - 7) trộn tổng tử với hiệu mẫu nên sai; (x - y)/(7 - 5) đảo thứ tự ở mẫu, cho giá trị đối của tỉ số, nên sai.\nKiểm tra bằng số: x = 5, y = 7 thì tỉ số là 1; (5 - 7)/(5 - 7) = 1, còn (5 - 7)/(7 - 5) = -1.\nMẹo: trừ thì trừ cả tử lẫn mẫu theo cùng thứ tự."
  },
  {
    "id": "M7_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chia một số theo tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Chia số 60 thành hai phần tỉ lệ với 2 và 3. Hai phần đó là:",
    "options": [
      "24 và 36",
      "30 và 30",
      "12 và 48",
      "20 và 40"
    ],
    "correctIndex": 0,
    "hint": "Tổng số phần bằng nhau là 2 + 3; mỗi phần ứng với 60 chia cho tổng đó.",
    "explanation": "Bước 1: Gọi hai phần là a và b, a/2 = b/3 và a + b = 60. Áp dụng tính chất: a/2 = b/3 = (a + b)/(2 + 3) = 60/5 = 12.\nBước 2: a = 12 · 2 = 24 và b = 12 · 3 = 36.\nBước 3: Hai phần là 24 và 36, tổng 24 + 36 = 60 thoả điều kiện.\nKiểm tra: 24/36 = 2/3, đúng tỉ lệ 2 : 3.\nLỗi thường gặp: cặp 30 và 30 là chia đều, không tỉ lệ 2 : 3; cặp 20 và 40 ứng với tỉ lệ 1 : 2; cặp 12 và 48 ứng với tỉ lệ 1 : 4.\nMẹo: tổng các phần (2 + 3 = 5) rồi lấy 60 : 5 ra giá trị của một phần."
  },
  {
    "id": "M7_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm số khi biết tổng và tỉ số",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết x/3 = y/5 và x + y = 32. Giá trị của y là:",
    "options": [
      "16",
      "20",
      "12",
      "24"
    ],
    "correctIndex": 1,
    "hint": "Dùng x/3 = y/5 = (x + y)/(3 + 5) để tìm giá trị chung của các tỉ số.",
    "explanation": "Bước 1: Từ x/3 = y/5, áp dụng tính chất dãy tỉ số bằng nhau: x/3 = y/5 = (x + y)/(3 + 5) = 32/8 = 4.\nBước 2: Suy ra y = 4 · 5 = 20, và x = 4 · 3 = 12.\nBước 3: Vậy y = 20, ứng với giá trị 20.\nKiểm tra: x + y = 12 + 20 = 32 đúng đề, và 12/3 = 4 = 20/5.\nLỗi thường gặp: giá trị 12 là x chứ không phải y; giá trị 16 là kết quả chia đôi 32 (coi hai số bằng nhau); giá trị 24 do lấy 32 · 3 : 4 không có căn cứ.\nMẹo: sau khi có giá trị chung k = 4, nhân lần lượt với các số 3 và 5."
  },
  {
    "id": "M7_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm số khi biết hiệu và tỉ số",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết x/2 = y/3 và y - x = 7. Giá trị của x + y là:",
    "options": [
      "49",
      "21",
      "14",
      "35"
    ],
    "correctIndex": 3,
    "hint": "Dùng hiệu: x/2 = y/3 = (y - x)/(3 - 2); từ đó tìm x và y rồi cộng lại.",
    "explanation": "Bước 1: Từ x/2 = y/3, áp dụng tính chất với hiệu (giữ thứ tự y trước x): y/3 = x/2 = (y - x)/(3 - 2) = 7/1 = 7.\nBước 2: x = 7 · 2 = 14, y = 7 · 3 = 21. Do đó x + y = 14 + 21 = 35.\nBước 3: Giá trị cần tìm là 35.\nKiểm tra: y - x = 21 - 14 = 7 đúng đề; x/2 = 7 = y/3.\nLỗi thường gặp: chỉ tìm được y nên chọn 21; chỉ tìm x nên chọn 14; hoặc nhân 7 · 7 = 49 vì nhầm giá trị chung với tổng.\nMẹo: tổng cần tìm là (2 + 3) · 7 = 35, không cần tìm riêng từng số."
  },
  {
    "id": "M7_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy ba tỉ số bằng nhau",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết a/2 = b/3 = c/4 và a + b + c = 36. Giá trị của c là:",
    "options": [
      "18",
      "16",
      "8",
      "12"
    ],
    "correctIndex": 1,
    "hint": "Cộng ba tử và ba mẫu: tổng mẫu là 2 + 3 + 4.",
    "explanation": "Bước 1: Tính chất mở rộng cho ba tỉ số: a/2 = b/3 = c/4 = (a + b + c)/(2 + 3 + 4) = 36/9 = 4.\nBước 2: Suy ra a = 4 · 2 = 8, b = 4 · 3 = 12, c = 4 · 4 = 16.\nBước 3: Vậy c = 16.\nKiểm tra: 8 + 12 + 16 = 36 đúng đề.\nLỗi thường gặp: giá trị 12 là b còn 8 là a; giá trị 18 là kết quả của việc chia 36 cho 2 (chia đôi tổng một cách tuỳ tiện).\nMẹo: số phần tổng cộng là 2 + 3 + 4 = 9, mỗi phần là 4, c gồm 4 phần nên c = 16."
  },
  {
    "id": "M7_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế chia theo tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Ba lớp 7A, 7B, 7C tham gia trồng cây với số cây tỉ lệ với 3; 4; 5. Biết cả ba lớp trồng được 96 cây. Số cây lớp 7C trồng là:",
    "options": [
      "24",
      "32",
      "40",
      "48"
    ],
    "correctIndex": 2,
    "hint": "Gọi số cây của ba lớp là a, b, c với a/3 = b/4 = c/5 và a + b + c = 96.",
    "explanation": "Bước 1: Gọi số cây của 7A, 7B, 7C lần lượt là a, b, c. Theo đề, a/3 = b/4 = c/5 và a + b + c = 96.\nBước 2: Áp dụng tính chất dãy tỉ số bằng nhau: a/3 = b/4 = c/5 = (a + b + c)/(3 + 4 + 5) = 96/12 = 8. Vậy a = 24, b = 32, c = 40.\nBước 3: Lớp 7C trồng 40 cây.\nKiểm tra: 24 + 32 + 40 = 96 và các số cây đúng tỉ lệ 3 : 4 : 5.\nLỗi thường gặp: giá trị 24 là số cây lớp 7A; giá trị 32 là số cây lớp 7B; giá trị 48 là một nửa tổng, không dựa vào tỉ lệ.\nMẹo: đề hỏi lớp có tỉ lệ lớn nhất (5) nên đáp số phải là số lớn nhất trong ba số."
  },
  {
    "id": "M7_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chu vi và tỉ số hai cạnh hình chữ nhật",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một hình chữ nhật có chu vi 56 cm, tỉ số hai cạnh là 3/4. Diện tích hình chữ nhật đó là:",
    "options": [
      "768 cm²",
      "84 cm²",
      "192 cm²",
      "96 cm²"
    ],
    "correctIndex": 2,
    "hint": "Nửa chu vi là tổng hai cạnh (28 cm); chia 28 theo tỉ lệ 3 : 4.",
    "explanation": "Bước 1: Gọi hai cạnh là a và b (cm), a/3 = b/4. Chu vi 56 cm nên nửa chu vi a + b = 56 : 2 = 28.\nBước 2: a/3 = b/4 = (a + b)/(3 + 4) = 28/7 = 4. Suy ra a = 12 cm, b = 16 cm. Diện tích S = 12 · 16 = 192 (cm²).\nBước 3: Diện tích là 192 cm².\nKiểm tra: chu vi 2 · (12 + 16) = 56 cm đúng đề.\nLỗi thường gặp: coi 56 là tổng hai cạnh (cạnh 24 và 32) nên ra diện tích 768 cm²; chia đôi kết quả như tính diện tích tam giác thành 96 cm²; hoặc nhân nhầm 12 · 7 = 84 cm².\nMẹo: nhớ đổi chu vi thành nửa chu vi trước khi chia theo tỉ lệ."
  },
  {
    "id": "M7_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy tỉ số với tổ hợp tuyến tính",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Biết x/3 = y/4 = z/6 và x + 2y - z = 10. Giá trị của x + y + z là:",
    "options": [
      "26",
      "13",
      "18",
      "65"
    ],
    "correctIndex": 0,
    "hint": "Viết lại y/4 = 2y/8 rồi dùng tính chất với tổ hợp x + 2y - z.",
    "explanation": "Bước 1: Đưa về dạng dùng được tính chất: x/3 = 2y/8 = z/6 (nhân cả tử và mẫu của y/4 với 2). Khi đó x/3 = 2y/8 = z/6 = (x + 2y - z)/(3 + 8 - 6) = 10/5 = 2.\nBước 2: x = 2 · 3 = 6, y = 2 · 4 = 8, z = 2 · 6 = 12. Do đó x + y + z = 6 + 8 + 12 = 26.\nBước 3: Giá trị cần tìm là 26.\nKiểm tra: x + 2y - z = 6 + 16 - 12 = 10 đúng đề.\nLỗi thường gặp: quên nhân đôi mẫu của y/4 nên không áp dụng được; giá trị 13 là (3 + 4 + 6) tức tổng ba mẫu khi hệ số chung k = 1; giá trị 65 là 13 · 5 do nhầm giá trị chung với 5.\nMẹo: muốn dùng tổ hợp x + 2y - z, phải nhân tử và mẫu để hệ số của tử khớp với tổ hợp."
  },
  {
    "id": "M7_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Ghép hai tỉ số thành dãy ba tỉ số",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Cho x/y = 2/3, y/z = 4/5 và x + y + z = 70. Giá trị của z là:",
    "options": [
      "35",
      "24",
      "30",
      "16"
    ],
    "correctIndex": 2,
    "hint": "Làm cho số hạng chung y ở hai tỉ lệ thức bằng nhau (bội chung của 3 và 4) để ghép thành x : y : z.",
    "explanation": "Bước 1: Ghép hai tỉ số có y chung. x/y = 2/3 = 8/12 và y/z = 4/5 = 12/15 (đưa y về cùng giá trị 12). Do đó x : y : z = 8 : 12 : 15.\nBước 2: x/8 = y/12 = z/15 = (x + y + z)/(8 + 12 + 15) = 70/35 = 2. Vậy z = 2 · 15 = 30 (và x = 16, y = 24).\nBước 3: Giá trị của z là 30.\nKiểm tra: 16 + 24 + 30 = 70, x/y = 16/24 = 2/3, y/z = 24/30 = 4/5.\nLỗi thường gặp: ghép sai thành 2 : 3 : 5 và tính ra z = 35; hoặc tìm đúng tỉ lệ nhưng lấy nhầm giá trị của y (24) hoặc của x (16).\nMẹo: số hạng chung của hai tỉ số phải đưa về cùng một giá trị trước khi ghép."
  },
  {
    "id": "M7_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết hai đại lượng tỉ lệ thuận",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Hai đại lượng nào sau đây tỉ lệ thuận với nhau?",
    "options": [
      "Vận tốc và thời gian đi, khi quãng đường không đổi",
      "Số công nhân và thời gian làm xong, khi khối lượng việc không đổi",
      "Chiều dài và chiều rộng hình chữ nhật, khi diện tích không đổi",
      "Quãng đường đi được và thời gian đi, khi vận tốc không đổi"
    ],
    "correctIndex": 3,
    "hint": "Tỉ lệ thuận: đại lượng này tăng bao nhiêu lần thì đại lượng kia tăng bấy nhiêu lần.",
    "explanation": "Bước 1: Hai đại lượng x và y tỉ lệ thuận khi y = k · x (k là hằng số khác 0): x tăng bao nhiêu lần thì y tăng bấy nhiêu lần, và tỉ số y/x không đổi.\nBước 2: Áp dụng: quãng đường s = v · t. Khi vận tốc v không đổi, s = v · t có dạng y = kx với k = v, nên quãng đường và thời gian tỉ lệ thuận (đi gấp đôi thời gian thì được gấp đôi quãng đường).\nBước 3: Loại trừ: khi quãng đường không đổi thì v · t = hằng số nên vận tốc và thời gian tỉ lệ nghịch; số công nhân và thời gian làm xong cùng một công việc tỉ lệ nghịch; với diện tích không đổi, dài · rộng = hằng số nên chiều dài và chiều rộng tỉ lệ nghịch.\nMẹo: một tăng thì một giảm (tích không đổi) là tỉ lệ nghịch; cùng tăng cùng giảm (thương không đổi) là tỉ lệ thuận."
  },
  {
    "id": "M7_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị y khi biết hệ số tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho y tỉ lệ thuận với x theo hệ số tỉ lệ k = 3. Khi x = 4 thì y bằng:",
    "options": [
      "0,75",
      "7",
      "64",
      "12"
    ],
    "correctIndex": 3,
    "hint": "Công thức tỉ lệ thuận: y = k · x.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận liên hệ với nhau theo công thức y = k · x, trong đó k là hệ số tỉ lệ.\nBước 2: Thay k = 3 và x = 4 vào công thức: y = 3 · 4 = 12.\nBước 3: Vậy y = 12.\nKiểm tra: y/x = 12/4 = 3 đúng bằng hệ số tỉ lệ k.\nLỗi thường gặp: cộng thay vì nhân (3 + 4 = 7); lấy x : k hay chia nhầm (ra 4/3 hoặc 0,75 với k : x); hoặc lấy luỹ thừa 4^3 = 64.\nMẹo: tỉ lệ thuận thì dùng phép nhân với hệ số k, thương y : x luôn bằng k."
  },
  {
    "id": "M7_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số tỉ lệ từ công thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho công thức y = -2x. Hệ số tỉ lệ của y đối với x là:",
    "options": [
      "-2",
      "-1/2",
      "1/2",
      "2"
    ],
    "correctIndex": 0,
    "hint": "So sánh với dạng y = kx, k là số đứng trước x (kèm dấu).",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận có công thức y = k · x; hệ số tỉ lệ k là số nhân với x, gồm cả dấu.\nBước 2: So sánh y = -2x với y = kx ta được k = -2. Có thể kiểm tra bằng tỉ số y/x = (-2x)/x = -2 (với x khác 0).\nBước 3: Vậy hệ số tỉ lệ là -2.\nLoại trừ: 2 bỏ mất dấu âm; -1/2 là hệ số tỉ lệ của x đối với y (x = -y/2), không phải của y đối với x; 1/2 vừa đảo ngược vừa mất dấu.\nMẹo: hệ số tỉ lệ của y đối với x là y : x; đừng đảo ngược, và đừng làm mất dấu."
  },
  {
    "id": "M7_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm y khi biết cặp giá trị tương ứng",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Hai đại lượng x và y tỉ lệ thuận. Khi x = 5 thì y = 15. Khi x = 8 thì y bằng:",
    "options": [
      "18",
      "40",
      "8/3",
      "24"
    ],
    "correctIndex": 3,
    "hint": "Tìm hệ số tỉ lệ k = y : x trước, rồi tính y = k · 8.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận nên y = k · x. Từ x = 5, y = 15 suy ra k = 15 : 5 = 3.\nBước 2: Khi x = 8 thì y = 3 · 8 = 24.\nBước 3: Kết quả y = 24.\nKiểm tra: tỉ số y/x = 24/8 = 3 và 15/5 = 3, bằng nhau.\nLỗi thường gặp: cộng thêm cùng một số (x tăng 3 thì y tăng 3 nên y = 18) - sai vì tỉ lệ thuận là nhân chứ không phải cộng; hoặc nhân 5 · 8 = 40; hoặc tính 8 : 3 = 8/3 (lấy x chia k).\nMẹo: tỉ lệ thuận thì x gấp lên bao nhiêu lần y gấp lên bấy nhiêu lần: 8 = 5 · 1,6 nên y = 15 · 1,6 = 24."
  },
  {
    "id": "M7_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc bảng giá trị tương ứng",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho bảng giá trị tương ứng của hai đại lượng tỉ lệ thuận x và y:\nx: 2 | 5 | 9\ny: 6 | 15 | a\nGiá trị của a là:",
    "options": [
      "27",
      "24",
      "21",
      "30"
    ],
    "correctIndex": 0,
    "hint": "Tìm k = y : x từ cặp đã biết, rồi tính a = k · 9.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận nên tỉ số y/x không đổi. Từ cặp (2; 6) ta có k = 6 : 2 = 3; cặp (5; 15) cũng cho 15 : 5 = 3 nên bảng nhất quán.\nBước 2: Với x = 9 thì a = k · 9 = 3 · 9 = 27.\nBước 3: Vậy a = 27.\nKiểm tra: a/9 = 27/9 = 3 đúng bằng hệ số tỉ lệ.\nLỗi thường gặp: nhìn thấy y tăng 9 (từ 6 lên 15) rồi cộng thêm 9 để được 24 - sai vì x tăng 3 rồi tăng 4 (không đều) nên không thể dùng quy luật cộng; giá trị 21 hay 30 thu được khi cộng hoặc nhân một số tuỳ ý.\nMẹo: với bảng tỉ lệ thuận, luôn tính thương y : x trước."
  },
  {
    "id": "M7_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết y tỉ lệ thuận với x và khi x = -4 thì y = 12. Hệ số tỉ lệ k của y đối với x là:",
    "options": [
      "-1/3",
      "8",
      "-3",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Dùng k = y : x và chú ý dấu của số âm.",
    "explanation": "Bước 1: Công thức tỉ lệ thuận y = k · x, suy ra k = y : x (x khác 0).\nBước 2: Thay x = -4 và y = 12: k = 12 : (-4) = -3.\nBước 3: Hệ số tỉ lệ là -3.\nKiểm tra: y = -3 · (-4) = 12 đúng đề.\nLỗi thường gặp: bỏ dấu âm nên chọn 3; đảo ngược thành x : y = -4/12 = -1/3; hoặc cộng 12 + (-4) = 8.\nMẹo: dấu của k trùng với dấu của y : x; nếu x âm còn y dương thì k phải âm (hai số khác dấu cho thương âm).\nKiểm tra thêm: với k = -3, khi x = -2 thì y = 6 và khi x = 2 thì y = -6; điều này phù hợp với việc hai đại lượng cùng tỉ lệ thuận dù hệ số âm."
  },
  {
    "id": "M7_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế tỉ lệ thuận về giá tiền",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Mua 5 kg gạo hết 90 000 đồng. Với cùng giá, mua 12 kg gạo hết bao nhiêu tiền?",
    "options": [
      "216 000 đồng",
      "180 000 đồng",
      "37 500 đồng",
      "1 080 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Số tiền tỉ lệ thuận với số ký-lô-gam; tìm giá 1 kg trước.",
    "explanation": "Bước 1: Cùng đơn giá thì số tiền tỉ lệ thuận với khối lượng gạo. Giá 1 kg gạo là 90 000 : 5 = 18 000 (đồng).\nBước 2: Mua 12 kg thì phải trả 18 000 · 12 = 216 000 (đồng).\nBước 3: Số tiền cần trả là 216 000 đồng.\nKiểm tra: 12 kg gấp 12/5 = 2,4 lần 5 kg nên tiền cũng gấp 2,4 lần: 90 000 · 2,4 = 216 000.\nLỗi thường gặp: tính như đại lượng tỉ lệ nghịch (90 000 · 5 : 12 = 37 500); nhân luôn 90 000 với 12 mà quên chia 5 (1 080 000); hoặc làm tròn 12/5 thành 2 để được 180 000.\nMẹo: tìm \"đơn giá\" (giá một đơn vị) rồi nhân với số lượng."
  },
  {
    "id": "M7_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chia lãi theo tỉ lệ thuận với vốn",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Ba bạn góp vốn kinh doanh lần lượt 2 triệu, 3 triệu và 5 triệu đồng. Cuối kỳ lãi 40 triệu đồng được chia tỉ lệ thuận với số vốn góp. Bạn góp 3 triệu đồng được chia bao nhiêu tiền lãi?",
    "options": [
      "10 triệu đồng",
      "20 triệu đồng",
      "12 triệu đồng",
      "8 triệu đồng"
    ],
    "correctIndex": 2,
    "hint": "Lãi mỗi bạn = (tổng lãi : tổng vốn) · vốn của bạn đó.",
    "explanation": "Bước 1: Gọi tiền lãi của ba bạn là a, b, c (triệu đồng): a/2 = b/3 = c/5 và a + b + c = 40. Tổng vốn là 2 + 3 + 5 = 10 triệu đồng.\nBước 2: a/2 = b/3 = c/5 = 40/10 = 4. Bạn góp 3 triệu nhận b = 4 · 3 = 12 (triệu đồng); ngoài ra a = 8 và c = 20.\nBước 3: Bạn góp 3 triệu đồng được chia 12 triệu đồng tiền lãi.\nKiểm tra: 8 + 12 + 20 = 40 triệu đồng đúng đề.\nLỗi thường gặp: giá trị 8 triệu là tiền lãi của bạn góp 2 triệu; 20 triệu là của bạn góp 5 triệu; 10 triệu chỉ là tổng số phần vốn (2 + 3 + 5), không phải tiền lãi của một bạn.\nMẹo: lãi trên mỗi triệu vốn là 4 triệu, nhân với số vốn."
  },
  {
    "id": "M7_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm giá trị khi biết hiệu hai giá trị của y",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Hai đại lượng x và y tỉ lệ thuận. Gọi x1, x2 là hai giá trị của x và y1, y2 là hai giá trị tương ứng của y. Biết x1 = 4, x2 = 7 và y2 - y1 = 18. Giá trị của y1 là:",
    "options": [
      "24",
      "18",
      "42",
      "72"
    ],
    "correctIndex": 0,
    "hint": "y1/x1 = y2/x2 = (y2 - y1)/(x2 - x1).",
    "explanation": "Bước 1: Vì x và y tỉ lệ thuận nên y1/x1 = y2/x2 = k. Áp dụng tính chất dãy tỉ số bằng nhau với hiệu: k = (y2 - y1)/(x2 - x1) = 18/(7 - 4) = 18/3 = 6.\nBước 2: y1 = k · x1 = 6 · 4 = 24, và y2 = 6 · 7 = 42.\nBước 3: Vậy y1 = 24.\nKiểm tra: y2 - y1 = 42 - 24 = 18 đúng đề.\nLỗi thường gặp: giá trị 42 là y2 chứ không phải y1; giá trị 18 là hiệu đã cho; giá trị 72 xuất hiện khi lấy 4 · 18 (quên chia cho x2 - x1 để tìm k).\nMẹo: hệ số tỉ lệ là k = hiệu y chia hiệu x."
  },
  {
    "id": "M7_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ thuận bắc cầu",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Biết y tỉ lệ thuận với x theo hệ số tỉ lệ 3 và x tỉ lệ thuận với z theo hệ số tỉ lệ 4. Khi đó y tỉ lệ thuận với z theo hệ số tỉ lệ bằng:",
    "options": [
      "7",
      "4/3",
      "12",
      "3/4"
    ],
    "correctIndex": 2,
    "hint": "Viết y = 3x và x = 4z rồi thay x vào công thức của y.",
    "explanation": "Bước 1: Theo đề, y = 3x và x = 4z (mỗi hệ thức có dạng tỉ lệ thuận y = kx).\nBước 2: Thay x = 4z vào y = 3x: y = 3 · (4z) = 12z. Đây là công thức tỉ lệ thuận y = k' · z với k' = 12.\nBước 3: Hệ số tỉ lệ của y đối với z là 12.\nKiểm tra bằng số: lấy z = 1 thì x = 4 và y = 12; lấy z = 2 thì x = 8 và y = 24, tỉ số y/z luôn bằng 12.\nLỗi thường gặp: cộng hai hệ số (3 + 4 = 7); hoặc chia hai hệ số (3/4 hay 4/3).\nMẹo: hệ số tỉ lệ bắc cầu được tính bằng cách nhân hai hệ số với nhau."
  },
  {
    "id": "M7_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết hai đại lượng tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Hai đại lượng nào sau đây tỉ lệ nghịch với nhau?",
    "options": [
      "Số ki-lô-gam gạo mua và số tiền phải trả, khi đơn giá không đổi",
      "Cạnh và chu vi của một hình vuông, khi cạnh thay đổi",
      "Số công nhân và thời gian hoàn thành, khi khối lượng công việc không đổi",
      "Quãng đường đi được và thời gian đi, khi vận tốc không đổi"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ nghịch: tích của hai đại lượng không đổi; đại lượng này tăng thì đại lượng kia giảm.",
    "explanation": "Bước 1: Hai đại lượng x và y tỉ lệ nghịch khi x · y = a (a là hằng số khác 0), tức y = a/x. Khi x tăng bao nhiêu lần thì y giảm đi bấy nhiêu lần.\nBước 2: Áp dụng: cùng một khối lượng công việc, nếu số công nhân tăng gấp đôi (cùng năng suất) thì thời gian hoàn thành giảm một nửa; tích (số công nhân) · (số ngày) là tổng số công không đổi nên hai đại lượng tỉ lệ nghịch.\nBước 3: Loại trừ: quãng đường và thời gian khi vận tốc không đổi tỉ lệ thuận (s = v · t); số ki-lô-gam gạo và số tiền khi đơn giá không đổi tỉ lệ thuận; cạnh hình vuông và chu vi (P = 4a) cũng tỉ lệ thuận.\nMẹo: thử gấp đôi một đại lượng, nếu đại lượng kia giảm một nửa thì đó là tỉ lệ nghịch."
  },
  {
    "id": "M7_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị y khi biết hệ số tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho y tỉ lệ nghịch với x theo hệ số tỉ lệ a = 12. Khi x = 4 thì y bằng:",
    "options": [
      "48",
      "16",
      "8",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Công thức tỉ lệ nghịch: y = a : x.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ nghịch liên hệ theo công thức y = a/x, hay x · y = a, với a là hệ số tỉ lệ.\nBước 2: Thay a = 12 và x = 4: y = 12 : 4 = 3.\nBước 3: Vậy y = 3.\nKiểm tra: tích x · y = 4 · 3 = 12 đúng bằng hệ số tỉ lệ a.\nLỗi thường gặp: nhân thay vì chia (12 · 4 = 48, cách làm của tỉ lệ thuận); trừ (12 - 4 = 8); cộng (12 + 4 = 16).\nMẹo: tỉ lệ nghịch thì tích x · y không đổi, nên muốn tìm y ta lấy hệ số a chia cho x."
  },
  {
    "id": "M7_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho y = 6/x (x khác 0). Khi x tăng lên 3 lần thì y:",
    "options": [
      "giảm đi 3 lần",
      "không thay đổi",
      "giảm đi 6 lần",
      "tăng lên 3 lần"
    ],
    "correctIndex": 0,
    "hint": "Với y = a/x, nếu x nhân với một số thì y bị chia cho số đó.",
    "explanation": "Bước 1: Công thức y = 6/x cho thấy y tỉ lệ nghịch với x theo hệ số 6; tích x · y luôn bằng 6.\nBước 2: Nếu x tăng lên 3 lần, tức x' = 3x, thì y' = 6/(3x) = (1/3) · (6/x) = y/3. Vậy y giảm đi 3 lần.\nBước 3: Loại trừ: \"tăng lên 3 lần\" là tính chất của tỉ lệ thuận; \"giảm đi 6 lần\" nhầm hệ số tỉ lệ 6 với số lần thay đổi; \"không thay đổi\" chỉ đúng với tích x · y.\nKiểm tra: x = 2 thì y = 3; x = 6 (gấp 3 lần) thì y = 1, bằng 3 : 3.\nMẹo: một đại lượng gấp lên bao nhiêu lần thì đại lượng kia giảm đi bấy nhiêu lần."
  },
  {
    "id": "M7_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm y khi biết cặp giá trị của hai đại lượng tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Hai đại lượng x và y tỉ lệ nghịch. Khi x = 6 thì y = 10. Khi x = 15 thì y bằng:",
    "options": [
      "1",
      "90",
      "25",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Tìm hệ số tỉ lệ a = x · y từ cặp giá trị đã cho.",
    "explanation": "Bước 1: Vì x, y tỉ lệ nghịch nên x · y = a không đổi. Từ x = 6, y = 10 suy ra a = 6 · 10 = 60.\nBước 2: Khi x = 15 thì y = 60 : 15 = 4.\nBước 3: Kết quả y = 4.\nKiểm tra: 15 · 4 = 60 = 6 · 10.\nLỗi thường gặp: tính theo tỉ lệ thuận (y = 10 · 15 : 6 = 25); dùng quy luật cộng trừ (10 - (15 - 6) = 1); hoặc nhân 6 · 15 = 90.\nMẹo: x tăng từ 6 lên 15 (gấp 2,5 lần) thì y giảm 2,5 lần: 10 : 2,5 = 4. Cách này không cần tính hệ số tỉ lệ và rất tiện khi kiểm tra lại đáp số."
  },
  {
    "id": "M7_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc bảng giá trị tương ứng tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho bảng giá trị tương ứng của hai đại lượng tỉ lệ nghịch x và y:\nx: 2 | 5 | 8\ny: 40 | 16 | a\nGiá trị của a là:",
    "options": [
      "160",
      "10",
      "8",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tính tích x · y của cặp đã biết rồi chia cho 8.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ nghịch nên tích x · y không đổi. Từ cặp (2; 40) ta có tích 2 · 40 = 80; cặp (5; 16) cũng cho 5 · 16 = 80 nên bảng nhất quán.\nBước 2: Với x = 8 thì 8 · a = 80, suy ra a = 80 : 8 = 10.\nBước 3: Vậy a = 10.\nKiểm tra: 8 · 10 = 80 bằng các tích còn lại.\nLỗi thường gặp: làm như tỉ lệ thuận (40 : 2 · 8 = 160); lấy luôn giá trị x = 8 hoặc chia 80 cho 16 để được 5, cả hai đều không thoả tích 80.\nMẹo: với bảng tỉ lệ nghịch, hãy nhân từng cặp để kiểm tra tích không đổi trước khi tính."
  },
  {
    "id": "M7_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết y tỉ lệ nghịch với x và khi x = 5 thì y = 12. Hệ số tỉ lệ a bằng:",
    "options": [
      "2,4",
      "17",
      "7",
      "60"
    ],
    "correctIndex": 3,
    "hint": "Với tỉ lệ nghịch, hệ số tỉ lệ là tích a = x · y.",
    "explanation": "Bước 1: Công thức tỉ lệ nghịch là y = a/x, suy ra a = x · y.\nBước 2: Thay x = 5 và y = 12: a = 5 · 12 = 60.\nBước 3: Hệ số tỉ lệ là 60.\nKiểm tra: y = 60/5 = 12 đúng đề.\nLỗi thường gặp: cộng hai số (5 + 12 = 17); tính theo tỉ lệ thuận y : x = 12/5 = 2,4; hoặc trừ (12 - 5 = 7).\nMẹo: tỉ lệ thuận thì lấy thương y : x, tỉ lệ nghịch thì lấy tích x · y.\nGhi nhớ thêm: nếu tính xong a = 60 thì các cặp (x; y) khác của đại lượng này đều có tích bằng 60, chẳng hạn (10; 6) hoặc (12; 5), dùng để tự kiểm tra kết quả."
  },
  {
    "id": "M7_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: số người và số ngày",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Nếu 6 công nhân (cùng năng suất) làm xong một đoạn đường trong 15 ngày thì 10 công nhân làm xong đoạn đường đó trong bao nhiêu ngày?",
    "options": [
      "25 ngày",
      "90 ngày",
      "9 ngày",
      "11 ngày"
    ],
    "correctIndex": 2,
    "hint": "Tổng số công (số công nhân nhân số ngày) không đổi.",
    "explanation": "Bước 1: Cùng khối lượng công việc thì số công nhân và số ngày tỉ lệ nghịch. Tổng số công của cả đoạn đường là 6 · 15 = 90 (công).\nBước 2: Với 10 công nhân, thời gian là 90 : 10 = 9 (ngày).\nBước 3: 10 công nhân làm xong trong 9 ngày.\nKiểm tra: 10 · 9 = 90 = 6 · 15.\nLỗi thường gặp: làm như tỉ lệ thuận (15 · 10 : 6 = 25 ngày) - vô lý vì thêm người mà lâu hơn; trừ 4 người ra 11 ngày; hoặc dừng ở bước tính tổng số công và kết luận 90 ngày.\nMẹo: nhiều người hơn thì thời gian phải ít đi, hãy kiểm tra tính hợp lý của kết quả."
  },
  {
    "id": "M7_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: vận tốc và thời gian",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một ô tô đi từ A đến B với vận tốc 60 km/h thì mất 3 giờ. Nếu ô tô đi với vận tốc 45 km/h thì mất bao nhiêu giờ?",
    "options": [
      "4 giờ",
      "2,25 giờ",
      "3 giờ",
      "180 giờ"
    ],
    "correctIndex": 0,
    "hint": "Quãng đường AB không đổi nên vận tốc nhân thời gian không đổi.",
    "explanation": "Bước 1: Quãng đường AB không đổi nên vận tốc và thời gian tỉ lệ nghịch. Quãng đường AB = 60 · 3 = 180 (km).\nBước 2: Với vận tốc 45 km/h, thời gian đi là 180 : 45 = 4 (giờ).\nBước 3: Ô tô mất 4 giờ.\nKiểm tra: 45 · 4 = 180 km bằng quãng đường AB đã tính.\nLỗi thường gặp: làm như tỉ lệ thuận (3 · 45 : 60 = 2,25 giờ) - vô lý vì đi chậm hơn mà thời gian lại ngắn hơn; nhầm quãng đường 180 km với thời gian; hoặc cho rằng thời gian không đổi (3 giờ).\nMẹo: đi chậm hơn thì phải mất nhiều thời gian hơn 3 giờ, nên đáp số phải lớn hơn 3."
  },
  {
    "id": "M7_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chia số thành các phần tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Chia số 124 thành ba phần tỉ lệ nghịch với 2; 3; 5. Phần lớn nhất là:",
    "options": [
      "60",
      "40",
      "62",
      "24"
    ],
    "correctIndex": 0,
    "hint": "Tỉ lệ nghịch với 2; 3; 5 nghĩa là tỉ lệ thuận với 1/2; 1/3; 1/5; quy đồng các phân số này.",
    "explanation": "Bước 1: Gọi ba phần là a, b, c. Tỉ lệ nghịch với 2; 3; 5 nghĩa là a/(1/2) = b/(1/3) = c/(1/5), tức a, b, c tỉ lệ thuận với 1/2; 1/3; 1/5. Quy đồng mẫu 30: 1/2 = 15/30, 1/3 = 10/30, 1/5 = 6/30, nên a : b : c = 15 : 10 : 6.\nBước 2: a/15 = b/10 = c/6 = (a + b + c)/(15 + 10 + 6) = 124/31 = 4. Do đó a = 60, b = 40, c = 24.\nBước 3: Phần lớn nhất là 60 (ứng với số chia nhỏ nhất là 2).\nKiểm tra: 60 + 40 + 24 = 124; 2 · 60 = 3 · 40 = 5 · 24 = 120.\nLỗi thường gặp: giá trị 40 và 24 là hai phần còn lại; giá trị 62 là một nửa của 124, bỏ qua tỉ lệ.\nMẹo: nghịch với 2; 3; 5 thì phần nào ứng với số nhỏ nhất sẽ lớn nhất."
  },
  {
    "id": "M7_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phần trăm thay đổi khi tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Hai đại lượng x và y tỉ lệ nghịch. Nếu x tăng 25% thì y thay đổi như thế nào?",
    "options": [
      "giảm 80%",
      "giảm 20%",
      "tăng 20%",
      "giảm 25%"
    ],
    "correctIndex": 1,
    "hint": "Gọi x mới bằng 1,25x và dùng x · y không đổi.",
    "explanation": "Bước 1: Vì x, y tỉ lệ nghịch nên x · y = a không đổi. Khi x tăng 25% thì x' = 1,25x (tức x gấp 5/4 lần).\nBước 2: Khi đó y' = a : x' = a : (1,25x) = y : 1,25 = 0,8y. Tức y' bằng 80% giá trị cũ nên y giảm 100% - 80% = 20%.\nBước 3: Vậy y giảm 20%.\nKiểm tra bằng số: x = 4, y = 10 (a = 40). Khi x tăng 25% thành 5 thì y' = 40 : 5 = 8, giảm 2 so với 10, tức giảm 2/10 = 20%.\nLỗi thường gặp: tưởng x tăng 25% thì y giảm 25%; hoặc lẫn \"còn 80%\" với \"giảm 80%\"; hoặc cho rằng y tăng.\nMẹo: x gấp 5/4 thì y gấp 4/5 (tức còn 80%)."
  },
  {
    "id": "M7_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Lập biểu thức đại số biểu thị chu vi",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Một hình chữ nhật có chiều dài a và chiều rộng b (cùng đơn vị đo). Biểu thức đại số biểu thị chu vi hình chữ nhật là:",
    "options": [
      "2 · a + b",
      "2 · (a + b)",
      "a + b",
      "a · b"
    ],
    "correctIndex": 1,
    "hint": "Chu vi bằng hai lần tổng chiều dài và chiều rộng.",
    "explanation": "Bước 1: Chu vi hình chữ nhật là tổng độ dài bốn cạnh: hai cạnh dài a và hai cạnh rộng b, tức a + b + a + b.\nBước 2: Gộp lại: chu vi = 2a + 2b = 2 · (a + b). Đây là biểu thức đại số chứa các biến a, b, các số và các phép toán.\nBước 3: Loại trừ: a + b chỉ là nửa chu vi; 2 · a + b thiếu một cạnh rộng; a · b là diện tích, không phải chu vi.\nKiểm tra bằng số: a = 5, b = 3 thì chu vi 5 + 3 + 5 + 3 = 16 và 2 · (5 + 3) = 16.\nMẹo: nhớ \"chu vi là đi một vòng quanh hình\"; diện tích mới là dài nhân rộng."
  },
  {
    "id": "M7_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức đại số đơn giản",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức 3x - 5 tại x = 4 là:",
    "options": [
      "7",
      "12",
      "17",
      "-3"
    ],
    "correctIndex": 0,
    "hint": "Thay x = 4 vào biểu thức rồi thực hiện phép nhân trước, phép trừ sau.",
    "explanation": "Bước 1: Muốn tính giá trị của biểu thức đại số tại giá trị cho trước của biến, ta thay biến bằng số đó rồi tính theo thứ tự phép tính (nhân chia trước, cộng trừ sau).\nBước 2: Thay x = 4: 3 · 4 - 5 = 12 - 5 = 7.\nBước 3: Giá trị của biểu thức là 7.\nKiểm tra: 3x - 5 = 7 thì 3x = 12 và x = 4 đúng.\nLỗi thường gặp: đổi dấu nhầm 12 + 5 = 17; tính 3 · (4 - 5) = -3 (nhầm phạm vi của phép nhân); hoặc quên phép trừ để được 12.\nMẹo: thay số xong hãy viết lại phép tính từng bước, tránh làm nhẩm."
  },
  {
    "id": "M7_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Viết biểu thức đại số từ lời văn",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Biểu thức đại số nào biểu thị \"bình phương của hiệu hai số x và y\"?",
    "options": [
      "x - y^2",
      "(x - y)^2",
      "x^2 - y^2",
      "(x + y)^2"
    ],
    "correctIndex": 1,
    "hint": "Làm hiệu x - y trước, sau đó mới bình phương cả hiệu.",
    "explanation": "Bước 1: Cụm từ \"bình phương của hiệu hai số x và y\" có nghĩa là lấy hiệu x - y trước, sau đó bình phương kết quả đó.\nBước 2: Biểu thức tương ứng là (x - y)^2, trong đó dấu ngoặc cho thấy cả hiệu bị bình phương.\nBước 3: Loại trừ: x^2 - y^2 là hiệu của hai bình phương; x - y^2 chỉ bình phương y; (x + y)^2 là bình phương của tổng.\nKiểm tra bằng số: x = 5, y = 3 thì (5 - 3)^2 = 4 còn 5^2 - 3^2 = 16, hai biểu thức khác nhau.\nMẹo: \"của\" thường đi cùng dấu ngoặc: bình phương của một hiệu thì hiệu nằm trong ngoặc."
  },
  {
    "id": "M7_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức chứa luỹ thừa với số âm",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức A = 2x^2 - 3x + 1 tại x = -2 là:",
    "options": [
      "15",
      "-13",
      "3",
      "-1"
    ],
    "correctIndex": 0,
    "hint": "Chú ý (-2)^2 = 4 và -3 · (-2) = +6.",
    "explanation": "Bước 1: Thay x = -2 vào A = 2x^2 - 3x + 1, đặt số âm trong dấu ngoặc: A = 2 · (-2)^2 - 3 · (-2) + 1.\nBước 2: Tính từng hạng tử: (-2)^2 = 4 nên 2 · 4 = 8; -3 · (-2) = +6. Do đó A = 8 + 6 + 1 = 15.\nBước 3: Giá trị của biểu thức là 15.\nKiểm tra: 8 + 6 = 14, cộng 1 được 15.\nLỗi thường gặp: giá trị 3 do làm sai dấu của số hạng thứ hai (8 - 6 + 1); giá trị -1 do coi (-2)^2 = -4 (-8 + 6 + 1); giá trị -13 do sai cả hai dấu (-8 - 6 + 1).\nMẹo: thay số âm luôn đặt trong ngoặc; bình phương của số âm là số dương."
  },
  {
    "id": "M7_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức phân thức đại số",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức B = (2a - b)/(a + b) tại a = 3 và b = -1 là:",
    "options": [
      "7/4",
      "7/2",
      "5/4",
      "5/2"
    ],
    "correctIndex": 1,
    "hint": "Tính riêng tử số và mẫu số; chú ý b = -1 là số âm.",
    "explanation": "Bước 1: Thay a = 3, b = -1 vào B = (2a - b)/(a + b).\nBước 2: Tử số: 2 · 3 - (-1) = 6 + 1 = 7. Mẫu số: 3 + (-1) = 2. Vậy B = 7/2.\nBước 3: Giá trị của biểu thức là 7/2 (bằng 3,5).\nKiểm tra: 3,5 · 2 = 7 đúng bằng tử số.\nLỗi thường gặp: coi b = +1 ở tử số (6 - 1 = 5) nên ra 5/2 hoặc 5/4; coi b = +1 ở mẫu (3 + 1 = 4) nên ra 7/4 hoặc 5/4.\nMẹo: bỏ dấu trừ trước số âm bằng quy tắc: trừ một số âm là cộng số dương, cộng một số âm là trừ số dương."
  },
  {
    "id": "M7_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm lỗi sai khi tính luỹ thừa với dấu trừ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức -x^2 + 2x tại x = -3 là:",
    "options": [
      "3",
      "15",
      "-15",
      "-3"
    ],
    "correctIndex": 2,
    "hint": "Trong -x^2, chỉ x bị bình phương rồi mới đổi dấu: -x^2 = -(x^2).",
    "explanation": "Bước 1: Thay x = -3 vào -x^2 + 2x. Chú ý -x^2 = -(x^2) nên phải bình phương trước rồi mới đổi dấu.\nBước 2: x^2 = (-3)^2 = 9 nên -x^2 = -9; 2x = 2 · (-3) = -6. Tổng là -9 + (-6) = -15.\nBước 3: Giá trị biểu thức là -15.\nKiểm tra: -9 - 6 = -15.\nLỗi thường gặp: giá trị -3 do tính 2x thành +6 (-9 + 6); giá trị 3 do coi -x^2 = (-x)^2 = 9 và 2x = -6 (9 - 6); giá trị 15 do coi cả hai hạng tử là số dương.\nMẹo: -x^2 luôn là số không dương, nên hạng tử đầu phải bằng -9, không thể là +9."
  },
  {
    "id": "M7_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: cước taxi",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một hãng taxi tính 12 000 đồng cho 1 km đầu tiên và 11 000 đồng cho mỗi km tiếp theo. Số tiền phải trả khi đi x km (x lớn hơn hoặc bằng 1) là 12 000 + 11 000 · (x - 1) đồng. Đi 8 km phải trả bao nhiêu tiền?",
    "options": [
      "96 000 đồng",
      "100 000 đồng",
      "89 000 đồng",
      "88 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Thay x = 8 vào biểu thức; x - 1 là số km tính theo giá thứ hai.",
    "explanation": "Bước 1: Thay x = 8 vào biểu thức 12 000 + 11 000 · (x - 1): 12 000 + 11 000 · (8 - 1).\nBước 2: Tính trong ngoặc: 8 - 1 = 7; nhân: 11 000 · 7 = 77 000; cộng: 12 000 + 77 000 = 89 000.\nBước 3: Phải trả 89 000 đồng.\nKiểm tra: 1 km đầu 12 000 đồng, 7 km sau mỗi km 11 000 đồng là 77 000 đồng, tổng 89 000 đồng.\nLỗi thường gặp: quên trừ 1 km đầu (12 000 + 11 000 · 8 = 100 000); chỉ tính 11 000 · 8 = 88 000; hoặc tính cả 8 km theo giá đầu (12 000 · 8 = 96 000).\nMẹo: km đầu tiên tính giá riêng nên phần còn lại là (x - 1)."
  },
  {
    "id": "M7_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính diện tích hình thang bằng công thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình thang có đáy lớn a = 12 m, đáy nhỏ b = 8 m, chiều cao h = 5 m. Diện tích tính bởi biểu thức S = (a + b) · h / 2. Diện tích mảnh vườn là:",
    "options": [
      "100 m²",
      "50 m²",
      "60 m²",
      "40 m²"
    ],
    "correctIndex": 1,
    "hint": "Thay số vào công thức, tính tổng hai đáy trước.",
    "explanation": "Bước 1: Công thức diện tích hình thang S = (a + b) · h / 2, thay a = 12, b = 8, h = 5.\nBước 2: Tổng hai đáy: 12 + 8 = 20; nhân với chiều cao: 20 · 5 = 100; chia cho 2: 100 : 2 = 50 (m²).\nBước 3: Diện tích mảnh vườn là 50 m².\nKiểm tra: trung bình cộng hai đáy là (12 + 8)/2 = 10 m, nhân chiều cao 5 m được 50 m².\nLỗi thường gặp: quên chia cho 2 nên ra 100 m²; chỉ lấy đáy lớn nhân chiều cao (12 · 5 = 60 m²); hoặc chỉ lấy đáy nhỏ nhân chiều cao (8 · 5 = 40 m²).\nMẹo: kiểm tra bằng hình chữ nhật có cạnh là trung bình cộng hai đáy."
  },
  {
    "id": "M7_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức khi biết điều kiện",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Biết x - 2y = 3. Giá trị của biểu thức 2x - 4y + 5 là:",
    "options": [
      "11",
      "6",
      "1",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Nhóm 2x - 4y thành 2 · (x - 2y) rồi thay giá trị đã biết.",
    "explanation": "Bước 1: Đề không cho riêng x và y mà cho giá trị của x - 2y = 3, nên ta biến đổi biểu thức để xuất hiện cụm x - 2y.\nBước 2: 2x - 4y + 5 = 2 · (x - 2y) + 5. Thay x - 2y = 3: 2 · 3 + 5 = 6 + 5 = 11.\nBước 3: Giá trị của biểu thức là 11.\nKiểm tra bằng số cụ thể: chọn x = 5, y = 1 (5 - 2 = 3), khi đó 2 · 5 - 4 · 1 + 5 = 10 - 4 + 5 = 11.\nLỗi thường gặp: quên nhân với 2 nên ra 3 + 5 = 8; quên cộng 5 nên ra 6; trừ thay vì cộng 5 nên ra 6 - 5 = 1.\nMẹo: thay vì tìm x, y riêng, hãy biến đổi để xuất hiện biểu thức đã biết giá trị."
  },
  {
    "id": "M7_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức nhiều biến có dấu âm",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Giá trị của biểu thức 3x^2y - 2xy^2 + y^3 tại x = 2 và y = -3 là:",
    "options": [
      "-99",
      "-27",
      "-45",
      "99"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng từng hạng tử với x = 2, y = -3, đặt số âm trong ngoặc; chú ý (-3)^3 là số âm.",
    "explanation": "Bước 1: Thay x = 2 và y = -3: 3 · 2^2 · (-3) - 2 · 2 · (-3)^2 + (-3)^3.\nBước 2: Hạng tử thứ nhất: 3 · 4 · (-3) = -36. Hạng tử thứ hai: -2 · 2 · 9 = -36. Hạng tử thứ ba: (-3)^3 = -27. Tổng: -36 - 36 - 27 = -99.\nBước 3: Giá trị của biểu thức là -99.\nKiểm tra: ba hạng tử đều âm nên tổng phải âm; -36 - 36 = -72 và -72 - 27 = -99.\nLỗi thường gặp: coi (-3)^3 = +27 nên ra -36 - 36 + 27 = -45; đổi dấu hạng tử thứ hai (-36 + 36 - 27 = -27); bỏ hết dấu âm nên ra 99.\nMẹo: luỹ thừa bậc lẻ của số âm là số âm, bậc chẵn là số dương."
  },
  {
    "id": "M7_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Biểu thức nào sau đây là đa thức một biến?",
    "options": [
      "3x + 2y - 1",
      "x^2 + 3/x",
      "5x^3 - 2x + 7",
      "xy + 5"
    ],
    "correctIndex": 2,
    "hint": "Đa thức một biến chỉ chứa một chữ cái, các luỹ thừa của nó là số mũ nguyên dương.",
    "explanation": "Bước 1: Đa thức một biến là tổng của những đơn thức của cùng một biến, mỗi đơn thức có dạng a · x^n với n là số tự nhiên (không có biến ở mẫu).\nBước 2: 5x^3 - 2x + 7 chỉ chứa biến x, các hạng tử 5x^3, -2x và 7 đều là đơn thức một biến nên đây là đa thức một biến.\nBước 3: Loại trừ: 3x + 2y - 1 chứa hai biến x và y; x^2 + 3/x có hạng tử 3/x với biến ở mẫu nên không phải đa thức; xy + 5 chứa hai biến x và y.\nMẹo: kiểm tra hai điều: chỉ một chữ cái và không có chữ cái ở mẫu số."
  },
  {
    "id": "M7_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bậc của đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Bậc của đa thức 7x^4 - 3x^2 + 1 là:",
    "options": [
      "1",
      "4",
      "2",
      "7"
    ],
    "correctIndex": 1,
    "hint": "Bậc của đa thức khác 0 là số mũ lớn nhất của biến.",
    "explanation": "Bước 1: Bậc của đa thức một biến (đã thu gọn, khác đa thức 0) là số mũ lớn nhất của biến trong đa thức.\nBước 2: Các hạng tử của 7x^4 - 3x^2 + 1 có số mũ lần lượt là 4, 2 và 0 (hạng tử 1 = 1 · x^0). Số mũ lớn nhất là 4 nên bậc của đa thức là 4.\nBước 3: Bậc của đa thức là 4.\nLoại trừ: 7 là hệ số cao nhất, không phải bậc; 2 là bậc của hạng tử -3x^2; 1 là hệ số tự do.\nMẹo: bậc nhìn vào số mũ, hệ số nhìn vào số đứng trước biến."
  },
  {
    "id": "M7_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số cao nhất của đa thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Hệ số cao nhất của đa thức 2x - 5x^3 + 4 là:",
    "options": [
      "2",
      "-5",
      "3",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Hệ số cao nhất là hệ số của hạng tử có số mũ lớn nhất, kể cả dấu.",
    "explanation": "Bước 1: Hệ số cao nhất là hệ số của hạng tử có bậc cao nhất (số mũ lớn nhất) trong đa thức.\nBước 2: Các hạng tử 2x, -5x^3, 4 có số mũ lần lượt là 1, 3, 0. Số mũ lớn nhất là 3, ứng với hạng tử -5x^3 nên hệ số cao nhất là -5.\nBước 3: Hệ số cao nhất là -5 (bậc của đa thức là 3).\nLoại trừ: 5 bỏ mất dấu âm; 2 là hệ số của x (không phải hạng tử bậc cao nhất, dù đứng đầu); 3 là bậc của đa thức.\nMẹo: hạng tử đứng đầu chưa chắc là hạng tử bậc cao nhất, hãy xét số mũ."
  },
  {
    "id": "M7_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp đa thức theo luỹ thừa giảm dần",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Sắp xếp đa thức P(x) = 3x - x^3 + 5 + 2x^2 theo luỹ thừa giảm dần của biến, ta được:",
    "options": [
      "-x^3 + 2x^2 + 3x + 5",
      "5 + 3x + 2x^2 - x^3",
      "-x^3 + 3x + 2x^2 + 5",
      "x^3 + 2x^2 + 3x + 5"
    ],
    "correctIndex": 0,
    "hint": "Viết các hạng tử theo thứ tự số mũ 3, 2, 1, 0 và giữ nguyên dấu của từng hạng tử.",
    "explanation": "Bước 1: Sắp xếp theo luỹ thừa giảm dần nghĩa là viết các hạng tử theo thứ tự số mũ giảm dần, mỗi hạng tử giữ nguyên dấu của nó.\nBước 2: Các hạng tử của P(x): 3x (số mũ 1), -x^3 (số mũ 3), 5 (số mũ 0), 2x^2 (số mũ 2). Xếp theo số mũ 3, 2, 1, 0: -x^3 + 2x^2 + 3x + 5.\nBước 3: Kết quả -x^3 + 2x^2 + 3x + 5.\nLoại trừ: x^3 + 2x^2 + 3x + 5 đổi dấu hạng tử -x^3; 5 + 3x + 2x^2 - x^3 là thứ tự luỹ thừa tăng dần; -x^3 + 3x + 2x^2 + 5 chưa đúng thứ tự (3x đứng trước 2x^2).\nKiểm tra: tại x = 1 cả hai cách viết đúng đều cho -1 + 2 + 3 + 5 = 9 và 3 - 1 + 5 + 2 = 9.\nMẹo: gạch dưới từng hạng tử cùng dấu của nó rồi mới xếp."
  },
  {
    "id": "M7_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thu gọn đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Thu gọn đa thức P(x) = 2x^2 + 3x - x^2 + 5 - 3x + 1, ta được:",
    "options": [
      "x^2 + 6",
      "3x^2 + 6",
      "x^2 + 6x + 6",
      "x^2 + 4"
    ],
    "correctIndex": 0,
    "hint": "Nhóm các hạng tử đồng dạng (cùng số mũ) rồi cộng hệ số.",
    "explanation": "Bước 1: Thu gọn là cộng các hạng tử đồng dạng (cùng số mũ của biến) bằng cách cộng hệ số.\nBước 2: Nhóm: (2x^2 - x^2) + (3x - 3x) + (5 + 1). Hạng tử bậc hai: 2 - 1 = 1 nên x^2. Hạng tử bậc nhất: 3 - 3 = 0 nên triệt tiêu. Hạng tử tự do: 5 + 1 = 6. Vậy P(x) = x^2 + 6.\nBước 3: Kết quả x^2 + 6.\nKiểm tra: tại x = 1 đa thức ban đầu bằng 2 + 3 - 1 + 5 - 3 + 1 = 7 và x^2 + 6 = 7.\nLỗi thường gặp: quên 3x và -3x triệt tiêu (ra x^2 + 6x + 6); cộng nhầm 2x^2 + x^2 (ra 3x^2); lấy 5 - 1 = 4 nên ra x^2 + 4.\nMẹo: kiểm tra bằng cách thay x = 1 vào đa thức trước và sau khi thu gọn."
  },
  {
    "id": "M7_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị của đa thức tại số âm",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Giá trị của đa thức P(x) = x^3 - 2x + 1 tại x = -2 là:",
    "options": [
      "13",
      "-3",
      "5",
      "-11"
    ],
    "correctIndex": 1,
    "hint": "Thay x = -2: (-2)^3 = -8 và -2 · (-2) = +4.",
    "explanation": "Bước 1: Thay x = -2 vào P(x) = x^3 - 2x + 1 và đặt số âm trong ngoặc: P(-2) = (-2)^3 - 2 · (-2) + 1.\nBước 2: (-2)^3 = -8; -2 · (-2) = +4. Do đó P(-2) = -8 + 4 + 1 = -3.\nBước 3: Giá trị cần tìm là -3.\nKiểm tra: -8 + 4 = -4, rồi -4 + 1 = -3.\nLỗi thường gặp: coi (-2)^3 = +8 nên ra 8 + 4 + 1 = 13; sai dấu hạng tử thứ hai (-8 - 4 + 1 = -11); hoặc sai dấu cả (-2)^3 và -2x thành 8 - 4 + 1 = 5.\nMẹo: luỹ thừa bậc lẻ của số âm là số âm."
  },
  {
    "id": "M7_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập đa thức biểu thị diện tích",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một mảnh đất hình chữ nhật có chiều rộng x (m) và chiều dài hơn chiều rộng 4 m. Diện tích mảnh đất biểu thị bởi đa thức nào (viết theo luỹ thừa giảm dần)?",
    "options": [
      "4x^2",
      "x^2 + 4",
      "2x + 8",
      "x^2 + 4x"
    ],
    "correctIndex": 3,
    "hint": "Chiều dài là x + 4; diện tích bằng chiều dài nhân chiều rộng, rồi nhân x với từng hạng tử.",
    "explanation": "Bước 1: Chiều rộng là x (m) nên chiều dài là x + 4 (m). Diện tích S = chiều dài · chiều rộng = (x + 4) · x.\nBước 2: Nhân x với từng hạng tử: x · x + 4 · x = x^2 + 4x. Đa thức này đã sắp xếp theo luỹ thừa giảm dần và có bậc 2.\nBước 3: Đa thức biểu thị diện tích là x^2 + 4x.\nKiểm tra: lấy x = 6 thì dài 10 m, rộng 6 m, diện tích 60 m^2 và x^2 + 4x = 36 + 24 = 60.\nLỗi thường gặp: chỉ nhân x với x mà quên nhân với 4 (ra x^2 + 4); lấy nửa chu vi x + (x + 4) = 2x + 4 hoặc 2x + 8 do nhầm công thức; hoặc nhân sai ra 4x^2.\nMẹo: diện tích luôn là tích hai kích thước, nhân từng hạng tử rồi cộng lại."
  },
  {
    "id": "M7_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết bậc và hệ số tự do",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Đa thức nào sau đây có bậc 5 và hệ số tự do bằng 3?",
    "options": [
      "5x^3 - 2x + 3",
      "x^5 - 2x + 3",
      "5x - 2x^2 + 3",
      "3x^5 - 2x + 5"
    ],
    "correctIndex": 1,
    "hint": "Bậc là số mũ lớn nhất; hệ số tự do là số hạng không chứa biến.",
    "explanation": "Bước 1: Bậc của đa thức là số mũ lớn nhất của biến; hệ số tự do là hạng tử không chứa biến (số hạng ứng với x^0).\nBước 2: Đa thức x^5 - 2x + 3 có số mũ lớn nhất là 5 nên bậc là 5, và số hạng không chứa biến là 3 nên hệ số tự do là 3. Cả hai điều kiện đều thoả.\nBước 3: Loại trừ: 3x^5 - 2x + 5 có bậc 5 nhưng hệ số tự do là 5; 5x^3 - 2x + 3 có hệ số tự do 3 nhưng bậc là 3; 5x - 2x^2 + 3 có hệ số tự do 3 nhưng bậc là 2.\nKiểm tra: đọc lại từng đa thức hai lần, một lần tìm số mũ lớn nhất, một lần tìm số hạng không có x.\nMẹo: đừng nhầm chữ số 5 là hệ số hay số mũ."
  },
  {
    "id": "M7_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm tham số để đa thức có bậc cho trước",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Tìm số a để đa thức P(x) = (a + 2)x^3 + 5x^2 - 1 có bậc bằng 2.",
    "options": [
      "-2",
      "5",
      "2",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Muốn bậc giảm từ 3 xuống 2, hệ số của x^3 phải bằng 0.",
    "explanation": "Bước 1: Đa thức P(x) có bậc 2 khi hạng tử x^3 biến mất (hệ số bằng 0) và hạng tử bậc 2 còn lại là 5x^2 (hệ số 5 khác 0).\nBước 2: Cho hệ số của x^3 bằng 0: a + 2 = 0, suy ra a = -2. Khi đó P(x) = 0 · x^3 + 5x^2 - 1 = 5x^2 - 1, có bậc 2.\nBước 3: Vậy a = -2.\nKiểm tra: thay a = -2 được P(x) = 5x^2 - 1, bậc 2 đúng yêu cầu.\nLỗi thường gặp: nhầm a = 2 vì quên chuyển vế (đổi dấu); chọn a = 0 vì tưởng bỏ hạng tử có a; hoặc lấy 5 là hệ số của x^2.\nMẹo: bậc thấp xuống nghĩa là hệ số bậc cao phải bằng 0."
  },
  {
    "id": "M7_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số chưa biết khi cho giá trị của đa thức",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Cho đa thức P(x) = x^3 + ax - 2 (a là hằng số). Biết P(2) = 12. Giá trị của a là:",
    "options": [
      "3",
      "1",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "hint": "Thay x = 2 vào P(x), sau đó giải 2a + một số = 12.",
    "explanation": "Bước 1: Thay x = 2 vào P(x) = x^3 + ax - 2: P(2) = 2^3 + a · 2 - 2 = 8 + 2a - 2 = 6 + 2a.\nBước 2: Theo đề P(2) = 12 nên 6 + 2a = 12, suy ra 2a = 12 - 6 = 6, do đó a = 6 : 2 = 3.\nBước 3: Vậy a = 3.\nKiểm tra: với a = 3, P(2) = 8 + 6 - 2 = 12 đúng đề.\nLỗi thường gặp: dừng ở 2a = 6 nên chọn 6 mà quên chia 2; chuyển vế sai dấu (2a = 12 + 6 = 18) nên ra 9; hoặc coi -2 thành +2 nên 2a = 2 và a = 1.\nMẹo: biến đổi từng bước và thay a ngược lại để kiểm tra."
  },
  {
    "id": "M7_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng hai đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho P(x) = 3x^2 + 2x - 1 và Q(x) = x^2 - 5x + 4. Tổng P(x) + Q(x) bằng:",
    "options": [
      "2x^2 - 3x + 3",
      "4x^2 - 3x + 3",
      "4x^2 + 7x + 3",
      "4x^2 - 3x - 5"
    ],
    "correctIndex": 1,
    "hint": "Cộng các hệ số của những hạng tử có cùng lũy thừa của x, chú ý dấu của từng hệ số.",
    "explanation": "Bước 1: Muốn cộng hai đa thức một biến, ta cộng các hạng tử đồng dạng (cùng lũy thừa của x), tức là cộng các hệ số của cùng một lũy thừa.\nBước 2: P(x) + Q(x) = (3x^2 + 2x - 1) + (x^2 - 5x + 4) = (3x^2 + x^2) + (2x - 5x) + (-1 + 4).\nBước 3: Hệ số của x^2 là 3 + 1 = 4; hệ số của x là 2 - 5 = -3; hệ số tự do là -1 + 4 = 3. Vậy tổng là 4x^2 - 3x + 3.\nKiểm tra: thay x = 1 thì P(1) = 4, Q(1) = 0, tổng bằng 4; còn 4·1 - 3·1 + 3 = 4, khớp.\nLỗi thường gặp: coi 2 - 5 thành 2 + 5 = 7 (bỏ qua dấu âm) sẽ ra 4x^2 + 7x + 3; trừ hai hệ số bậc hai thay vì cộng sẽ ra 2x^2 - 3x + 3; tính -1 - 4 = -5 cho hệ số tự do sẽ ra 4x^2 - 3x - 5.\nMẹo: xếp các hạng tử đồng dạng thẳng cột rồi cộng từng cột, như cộng các số có nhiều chữ số."
  },
  {
    "id": "M7_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Trừ hai đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho P(x) = 5x^3 - 2x + 7 và Q(x) = 2x^3 + x - 3. Hiệu P(x) - Q(x) bằng:",
    "options": [
      "3x^3 - 3x + 4",
      "7x^3 - 3x + 10",
      "3x^3 - 3x + 10",
      "3x^3 - x + 4"
    ],
    "correctIndex": 2,
    "hint": "Khi bỏ ngoặc có dấu trừ đứng trước, phải đổi dấu tất cả các hạng tử trong ngoặc.",
    "explanation": "Bước 1: Muốn trừ hai đa thức, ta bỏ dấu ngoặc có dấu trừ phía trước bằng cách đổi dấu MỌI hạng tử trong ngoặc, rồi cộng các hạng tử đồng dạng.\nBước 2: P(x) - Q(x) = (5x^3 - 2x + 7) - (2x^3 + x - 3) = 5x^3 - 2x + 7 - 2x^3 - x + 3.\nBước 3: Nhóm các hạng tử đồng dạng: (5x^3 - 2x^3) + (-2x - x) + (7 + 3) = 3x^3 - 3x + 10.\nKiểm tra: thay x = 1 thì P(1) = 10, Q(1) = 0, hiệu bằng 10; còn 3 - 3 + 10 = 10, khớp.\nLỗi thường gặp: chỉ đổi dấu hạng tử đầu của đa thức bị trừ nên ra 3x^3 - x + 4, hoặc quên đổi dấu hệ số tự do nên ra 3x^3 - 3x + 4; cộng 5 + 2 = 7 ở hệ số x^3 sẽ ra 7x^3 - 3x + 10.\nMẹo: coi dấu trừ trước ngoặc như nhân với -1 rồi phân phối cho từng hạng tử."
  },
  {
    "id": "M7_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Quy tắc bỏ dấu ngoặc khi trừ đa thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Khi bỏ dấu ngoặc ở biểu thức (3x^2 + 2x) - (x^2 - 4x + 5), ta được biểu thức nào dưới đây?",
    "options": [
      "3x^2 + 2x - x^2 + 4x + 5",
      "3x^2 + 2x - x^2 - 4x + 5",
      "3x^2 + 2x - x^2 - 4x - 5",
      "3x^2 + 2x - x^2 + 4x - 5"
    ],
    "correctIndex": 3,
    "hint": "Dấu trừ đứng trước ngoặc thứ hai làm đổi dấu cả ba hạng tử bên trong ngoặc đó.",
    "explanation": "Bước 1: Quy tắc dấu ngoặc: nếu trước ngoặc có dấu trừ thì khi bỏ ngoặc phải đổi dấu tất cả các hạng tử trong ngoặc (dấu cộng thành trừ, dấu trừ thành cộng); nếu trước ngoặc có dấu cộng thì giữ nguyên.\nBước 2: Ngoặc thứ nhất giữ nguyên nên được 3x^2 + 2x. Ngoặc thứ hai có dấu trừ đứng trước nên x^2 thành -x^2, -4x thành +4x, +5 thành -5.\nBước 3: Kết quả là 3x^2 + 2x - x^2 + 4x - 5 (sau đó thu gọn được 2x^2 + 6x - 5).\nLoại trừ: biểu thức còn giữ -4x và +5 mới chỉ đổi dấu x^2; biểu thức có -4x và -5 quên đổi dấu hạng tử -4x; biểu thức có +4x và +5 quên đổi dấu hạng tử cuối là 5.\nMẹo: thử bằng số, chẳng hạn x = 1: (3 + 2) - (1 - 4 + 5) = 5 - 2 = 3, còn 3 + 2 - 1 + 4 - 5 = 3, khớp."
  },
  {
    "id": "M7_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng đa thức sau khi sắp xếp",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho A(x) = 4x^2 - 3 + x^3 + 2x và B(x) = 5 - x^3 + x - 2x^2. Tổng A(x) + B(x) sau khi thu gọn là:",
    "options": [
      "2x^2 + 3x + 8",
      "2x^3 + 2x^2 + 3x + 2",
      "2x^2 + 3x + 2",
      "6x^2 + 3x + 2"
    ],
    "correctIndex": 2,
    "hint": "Sắp xếp cả hai đa thức theo lũy thừa giảm dần rồi cộng từng cặp hạng tử đồng dạng.",
    "explanation": "Bước 1: Sắp xếp theo lũy thừa giảm dần: A(x) = x^3 + 4x^2 + 2x - 3 và B(x) = -x^3 - 2x^2 + x + 5.\nBước 2: Cộng từng cặp hạng tử đồng dạng: x^3 + (-x^3) = 0; 4x^2 + (-2x^2) = 2x^2; 2x + x = 3x; -3 + 5 = 2.\nBước 3: A(x) + B(x) = 2x^2 + 3x + 2. Hạng tử bậc ba triệt tiêu nên tổng chỉ còn bậc hai.\nKiểm tra: thay x = 1 thì A(1) = 4, B(1) = 3, tổng bằng 7; còn 2 + 3 + 2 = 7, khớp.\nLỗi thường gặp: đọc sai dấu của -x^3 trong B(x) nên ra 2x^3 ở tổng; cộng 4 + 2 = 6 ở hệ số x^2 vì quên dấu âm của -2x^2; cộng 3 + 5 = 8 vì bỏ qua dấu âm của -3.\nMẹo: viết thêm hạng tử còn thiếu với hệ số 0 để các cột thẳng hàng."
  },
  {
    "id": "M7_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm đa thức khi biết tổng",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho P(x) = x^2 - 3x + 2. Biết P(x) + Q(x) = 2x^2 + x - 1. Đa thức Q(x) là:",
    "options": [
      "x^2 + 4x - 3",
      "x^2 - 2x - 3",
      "3x^2 - 2x + 1",
      "x^2 + 4x + 1"
    ],
    "correctIndex": 0,
    "hint": "Từ P + Q = S suy ra Q = S - P; nhớ đổi dấu mọi hạng tử của P khi trừ.",
    "explanation": "Bước 1: Nếu P(x) + Q(x) = S(x) thì Q(x) = S(x) - P(x).\nBước 2: Q(x) = (2x^2 + x - 1) - (x^2 - 3x + 2) = 2x^2 + x - 1 - x^2 + 3x - 2.\nBước 3: Nhóm hạng tử đồng dạng: (2x^2 - x^2) + (x + 3x) + (-1 - 2) = x^2 + 4x - 3.\nKiểm tra: P(x) + Q(x) = (x^2 - 3x + 2) + (x^2 + 4x - 3) = 2x^2 + x - 1, đúng với đề bài.\nLỗi thường gặp: cộng thay vì trừ nên ra 3x^2 - 2x + 1; tính -1 + 2 = 1 thay vì -1 - 2 = -3 nên ra x^2 + 4x + 1; quên đổi dấu hạng tử -3x nên hệ số của x thành 1 - 3 = -2.\nMẹo: luôn thử lại bằng cách cộng P(x) với kết quả tìm được."
  },
  {
    "id": "M7_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số chưa biết khi cộng đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho P(x) = 2x^2 + mx - 3 và Q(x) = x^2 - 4x + n. Biết P(x) + Q(x) = 3x^2 + x + 4. Giá trị của m + n bằng:",
    "options": [
      "12",
      "4",
      "6",
      "-2"
    ],
    "correctIndex": 0,
    "hint": "Cộng hai đa thức rồi so sánh hệ số của x và hệ số tự do với đa thức đã cho.",
    "explanation": "Bước 1: Cộng hai đa thức: P(x) + Q(x) = (2x^2 + x^2) + (m - 4)x + (-3 + n) = 3x^2 + (m - 4)x + (n - 3).\nBước 2: Hai đa thức bằng nhau thì các hệ số tương ứng bằng nhau. Hệ số của x: m - 4 = 1 nên m = 5. Hệ số tự do: n - 3 = 4 nên n = 7.\nBước 3: m + n = 5 + 7 = 12.\nKiểm tra: với m = 5, n = 7 thì P(x) = 2x^2 + 5x - 3, Q(x) = x^2 - 4x + 7, tổng là 3x^2 + x + 4, đúng.\nLỗi thường gặp: giải m - 4 = 1 thành m = 1 - 4 = -3 nên m + n = 4; giải n - 3 = 4 thành n = 4 - 3 = 1 nên m + n = 6; nhầm tìm m - n nên ra giá trị -2.\nMẹo: chuyển vế phải đổi dấu: m - 4 = 1 thì m = 1 + 4."
  },
  {
    "id": "M7_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: lợi nhuận bằng đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một cửa hàng bán x hộp bánh. Doanh thu là D(x) = 50x (nghìn đồng), chi phí là C(x) = 20x + 300 (nghìn đồng). Lợi nhuận bằng doanh thu trừ chi phí. Đa thức L(x) biểu thị lợi nhuận và lợi nhuận khi bán 25 hộp lần lượt là:",
    "options": [
      "L(x) = 70x - 300; 1 450 nghìn đồng",
      "L(x) = 30x + 300; 1 050 nghìn đồng",
      "L(x) = 70x + 300; 2 050 nghìn đồng",
      "L(x) = 30x - 300; 450 nghìn đồng"
    ],
    "correctIndex": 3,
    "hint": "Lập L(x) = D(x) - C(x), chú ý đổi dấu cả hai hạng tử của C(x), rồi thay x = 25.",
    "explanation": "Bước 1: Lợi nhuận = doanh thu - chi phí nên L(x) = D(x) - C(x).\nBước 2: L(x) = 50x - (20x + 300) = 50x - 20x - 300 = 30x - 300 (nghìn đồng).\nBước 3: Khi x = 25 thì L(25) = 30·25 - 300 = 750 - 300 = 450 (nghìn đồng).\nKiểm tra: D(25) = 1 250 nghìn, C(25) = 20·25 + 300 = 800 nghìn, hiệu bằng 450 nghìn, khớp.\nLỗi thường gặp: quên đổi dấu số 300 khi bỏ ngoặc nên ra 30x + 300 (1 050 nghìn); cộng hai đa thức thay vì trừ nên ra 70x + 300 (2 050 nghìn) hoặc 70x - 300 (1 450 nghìn).\nMẹo: có thể thay số trước (tính D và C rồi trừ) để kiểm tra kết quả."
  },
  {
    "id": "M7_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm cạnh tam giác từ chu vi (đa thức)",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Tam giác ABC có AB = 2x^2 + 3x - 1, BC = x^2 - x + 4 (cùng đơn vị độ dài) và chu vi bằng 5x^2 + 4x + 6. Độ dài cạnh AC là:",
    "options": [
      "2x^2 + 2x + 9",
      "8x^2 + 6x + 9",
      "2x^2 + 6x + 3",
      "2x^2 + 2x + 3"
    ],
    "correctIndex": 3,
    "hint": "Chu vi bằng tổng ba cạnh nên AC bằng chu vi trừ đi tổng của AB và BC.",
    "explanation": "Bước 1: Chu vi = AB + BC + AC nên AC = (chu vi) - (AB + BC).\nBước 2: AB + BC = (2x^2 + 3x - 1) + (x^2 - x + 4) = 3x^2 + 2x + 3.\nBước 3: AC = (5x^2 + 4x + 6) - (3x^2 + 2x + 3) = 5x^2 + 4x + 6 - 3x^2 - 2x - 3 = 2x^2 + 2x + 3.\nKiểm tra: AB + BC + AC = (3x^2 + 2x + 3) + (2x^2 + 2x + 3) = 5x^2 + 4x + 6, đúng bằng chu vi.\nLỗi thường gặp: cộng cả ba biểu thức thay vì trừ nên ra 8x^2 + 6x + 9; quên đổi dấu số 3 nên ra hệ số tự do 9; tính 4x + 2x thay vì 4x - 2x nên ra 2x^2 + 6x + 3.\nMẹo: hiệu của hai đa thức luôn thử lại bằng phép cộng."
  },
  {
    "id": "M7_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm lỗi sai khi trừ đa thức",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Bạn Nam làm như sau: (x^3 - 2x^2 + 5) - (x^3 + x^2 - 3x + 1) = x^3 - 2x^2 + 5 - x^3 + x^2 - 3x + 1 = -x^2 - 3x + 6. Lỗi sai của bạn Nam nằm ở đâu?",
    "options": [
      "Khi bỏ ngoặc sau dấu trừ, chỉ đổi dấu hạng tử đầu mà không đổi dấu các hạng tử còn lại",
      "Hai đa thức chưa sắp xếp theo lũy thừa giảm dần nên không được bỏ ngoặc",
      "Khi nhóm hạng tử đồng dạng, bạn cộng sai hệ số của hai hạng tử chứa x^2",
      "Hai hạng tử x^3 phải được cộng với nhau chứ không được trừ cho nhau"
    ],
    "correctIndex": 0,
    "hint": "So sánh dấu của từng hạng tử trong ngoặc thứ hai trước và sau khi bỏ ngoặc.",
    "explanation": "Bước 1: Nhắc lại quy tắc: trước ngoặc là dấu trừ thì phải đổi dấu TẤT CẢ các hạng tử trong ngoặc: -(x^3 + x^2 - 3x + 1) = -x^3 - x^2 + 3x - 1.\nBước 2: Bạn Nam chỉ đổi dấu hạng tử đầu (x^3 thành -x^3) còn giữ nguyên +x^2, -3x, +1. Đó là chỗ sai.\nBước 3: Làm đúng: x^3 - 2x^2 + 5 - x^3 - x^2 + 3x - 1 = (x^3 - x^3) + (-2x^2 - x^2) + 3x + (5 - 1) = -3x^2 + 3x + 4.\nLoại trừ: việc nhóm hạng tử x^2 của bạn Nam (-2x^2 + x^2 = -x^2) là đúng với dòng đã viết nên lỗi không ở đó; đa thức không cần sắp xếp trước khi bỏ ngoặc; phép trừ hai hạng tử x^3 là đúng vì đề bài yêu cầu trừ hai đa thức.\nMẹo: sau khi bỏ ngoặc hãy đối chiếu số hạng tử và dấu của từng hạng tử với đa thức gốc."
  },
  {
    "id": "M7_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số để hiệu hai đa thức có bậc cho trước",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Cho P(x) = ax^3 + 2x^2 - x + 1 và Q(x) = 3x^3 - bx^2 + 4x - 5. Biết P(x) - Q(x) là một đa thức bậc nhất. Giá trị của a và b là:",
    "options": [
      "a = -3; b = 2",
      "a = -3; b = -2",
      "a = 3; b = -2",
      "a = 3; b = 2"
    ],
    "correctIndex": 2,
    "hint": "Tính hiệu rồi cho hệ số của x^3 và của x^2 bằng 0 để chỉ còn bậc nhất.",
    "explanation": "Bước 1: Tính hiệu: P(x) - Q(x) = (a - 3)x^3 + (2 - (-b))x^2 + (-1 - 4)x + (1 + 5) = (a - 3)x^3 + (2 + b)x^2 - 5x + 6.\nBước 2: Đa thức này có bậc nhất khi hệ số của x^3 và của x^2 bằng 0 (hệ số của x là -5 khác 0): a - 3 = 0 nên a = 3; 2 + b = 0 nên b = -2.\nBước 3: Khi đó P(x) - Q(x) = -5x + 6, đúng là đa thức bậc nhất.\nKiểm tra: với a = 3, b = -2 thì P(x) = 3x^3 + 2x^2 - x + 1, Q(x) = 3x^3 + 2x^2 + 4x - 5, hiệu là -5x + 6.\nLỗi thường gặp: giải a - 3 = 0 thành a = -3; giải 2 + b = 0 thành b = 2 vì quên dấu của -b trong Q(x).\nMẹo: viết rõ hệ số của từng lũy thừa, chú ý dấu trừ đứng trước bx^2 khi trừ."
  },
  {
    "id": "M7_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân hai đơn thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 3x^2 · (-2x^3) là:",
    "options": [
      "-5x^5",
      "6x^5",
      "-6x^5",
      "-6x^6"
    ],
    "correctIndex": 2,
    "hint": "Nhân các hệ số với nhau và nhân các lũy thừa của x (cộng số mũ).",
    "explanation": "Bước 1: Nhân hai đơn thức: nhân các hệ số với nhau, nhân các phần biến với nhau theo quy tắc x^m · x^n = x^(m + n).\nBước 2: Hệ số: 3 · (-2) = -6. Phần biến: x^2 · x^3 = x^(2 + 3) = x^5.\nBước 3: Vậy 3x^2 · (-2x^3) = -6x^5.\nKiểm tra: thay x = 2 thì 3·4·(-2)·8 = -192; còn -6·2^5 = -6·32 = -192, khớp.\nLỗi thường gặp: nhân số mũ 2 · 3 = 6 nên ra -6x^6; cộng hai hệ số (hoặc lấy -2 - 3) nên ra -5x^5; quên dấu âm của -2 nên ra 6x^5.\nMẹo: làm hai việc riêng biệt, hệ số nhân với nhau, số mũ cộng với nhau."
  },
  {
    "id": "M7_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân đơn thức với đa thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 2x(x^2 - 3x + 4) là:",
    "options": [
      "2x^3 - 3x^2 + 4x",
      "2x^2 - 6x + 8",
      "2x^3 - 6x^2 + 8x",
      "2x^3 - 6x^2 + 4"
    ],
    "correctIndex": 2,
    "hint": "Nhân đơn thức 2x với từng hạng tử của đa thức trong ngoặc rồi cộng các tích.",
    "explanation": "Bước 1: Quy tắc: muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích với nhau.\nBước 2: 2x · x^2 = 2x^3; 2x · (-3x) = -6x^2; 2x · 4 = 8x.\nBước 3: Vậy 2x(x^2 - 3x + 4) = 2x^3 - 6x^2 + 8x.\nKiểm tra: thay x = 1 thì 2·1·(1 - 3 + 4) = 4; còn 2 - 6 + 8 = 4, khớp.\nLỗi thường gặp: chỉ nhân với x mà quên nhân hệ số 2 nên ra 2x^3 - 3x^2 + 4x; quên nhân hằng số 4 với 2x nên ra 2x^3 - 6x^2 + 4; tính x · x^2 = x^2 thay vì x^3 nên ra 2x^2 - 6x + 8.\nMẹo: đếm số hạng tử của đa thức, kết quả phải có đủ từng ấy tích."
  },
  {
    "id": "M7_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chia đa thức cho đơn thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Kết quả của phép chia (12x^4 - 8x^3 + 4x^2) : (4x^2) là:",
    "options": [
      "3x^2 - 2x - 1",
      "3x^2 - 2x + 4",
      "3x^6 - 2x^5 + x^4",
      "3x^2 - 2x + 1"
    ],
    "correctIndex": 3,
    "hint": "Chia từng hạng tử của đa thức cho đơn thức: chia hệ số và trừ số mũ của x.",
    "explanation": "Bước 1: Quy tắc: muốn chia đa thức A cho đơn thức B (mỗi hạng tử của A đều chia hết cho B), ta chia từng hạng tử của A cho B rồi cộng các kết quả; x^m : x^n = x^(m - n).\nBước 2: 12x^4 : 4x^2 = 3x^2; -8x^3 : 4x^2 = -2x; 4x^2 : 4x^2 = 1.\nBước 3: Vậy thương là 3x^2 - 2x + 1.\nKiểm tra: nhân ngược (3x^2 - 2x + 1) · 4x^2 = 12x^4 - 8x^3 + 4x^2, đúng với số bị chia.\nLỗi thường gặp: giữ nguyên hệ số 4 của hạng tử cuối (không chia 4 cho 4) nên ra 3x^2 - 2x + 4; cộng số mũ thay vì trừ nên ra 3x^6 - 2x^5 + x^4; sai dấu ở hạng tử cuối nên ra 3x^2 - 2x - 1.\nMẹo: kết quả của phép chia có thể kiểm tra bằng phép nhân."
  },
  {
    "id": "M7_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân hai đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Kết quả của phép nhân (x + 3)(x^2 - 2x + 1) sau khi thu gọn là:",
    "options": [
      "x^3 + x^2 - 7x + 3",
      "x^3 + x^2 - 5x + 3",
      "x^3 + 5x^2 - 5x + 3",
      "x^3 + x^2 - 5x - 3"
    ],
    "correctIndex": 1,
    "hint": "Nhân từng hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai rồi thu gọn.",
    "explanation": "Bước 1: Quy tắc: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích.\nBước 2: x · (x^2 - 2x + 1) = x^3 - 2x^2 + x; 3 · (x^2 - 2x + 1) = 3x^2 - 6x + 3.\nBước 3: Cộng lại và thu gọn: x^3 + (-2x^2 + 3x^2) + (x - 6x) + 3 = x^3 + x^2 - 5x + 3.\nKiểm tra: thay x = 2 thì (2 + 3)(4 - 4 + 1) = 5; còn 8 + 4 - 10 + 3 = 5, khớp.\nLỗi thường gặp: tính -2x^2 + 3x^2 thành 5x^2 (lấy 2 + 3) nên ra x^3 + 5x^2 - 5x + 3; tính x - 6x thành -7x nên ra hệ số -7; nhân 3 · 1 thành -3 nên ra hệ số tự do âm.\nMẹo: có thể đặt phép nhân theo cột như nhân số tự nhiên."
  },
  {
    "id": "M7_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chia đa thức cho đa thức đã sắp xếp",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Thương của phép chia (x^3 + 2x^2 - x - 2) cho (x + 2) là:",
    "options": [
      "x^2 - 1",
      "x^2 + 1",
      "x^2 + x - 1",
      "x^2 - 2"
    ],
    "correctIndex": 0,
    "hint": "Chia hạng tử bậc cao nhất cho x, nhân ngược lại với x + 2 rồi trừ, lặp lại đến khi dư bằng 0.",
    "explanation": "Bước 1: Hai đa thức đã được sắp xếp theo lũy thừa giảm dần. Lấy x^3 : x = x^2; nhân x^2(x + 2) = x^3 + 2x^2.\nBước 2: Trừ: (x^3 + 2x^2 - x - 2) - (x^3 + 2x^2) = -x - 2. Lấy -x : x = -1; nhân -1(x + 2) = -x - 2; trừ được dư 0.\nBước 3: Thương là x^2 - 1, dư 0.\nKiểm tra: (x + 2)(x^2 - 1) = x^3 - x + 2x^2 - 2 = x^3 + 2x^2 - x - 2, đúng.\nLỗi thường gặp: chia -x cho x được +1 (sai dấu) nên ra x^2 + 1; nhân ngược lại thấy (x + 2)(x^2 + 1) = x^3 + 2x^2 + x + 2 chưa đúng; kết quả x^2 + x - 1 hay x^2 - 2 cũng không thỏa phép nhân ngược.\nMẹo: thử các kết quả bằng cách thay x = 1: số bị chia bằng 0, mà x + 2 = 3 nên thương tại x = 1 phải bằng 0."
  },
  {
    "id": "M7_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Rút gọn biểu thức có nhân đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức A(x) = (x - 1)(x + 2) - x(x + 3), ta được:",
    "options": [
      "-2x - 2",
      "2x^2 + 4x - 2",
      "4x - 2",
      "-2x + 2"
    ],
    "correctIndex": 0,
    "hint": "Khai triển từng tích riêng, sau đó trừ hai đa thức và nhớ đổi dấu mọi hạng tử.",
    "explanation": "Bước 1: Khai triển tích thứ nhất: (x - 1)(x + 2) = x^2 + 2x - x - 2 = x^2 + x - 2.\nBước 2: Khai triển tích thứ hai: x(x + 3) = x^2 + 3x.\nBước 3: Trừ hai đa thức: (x^2 + x - 2) - (x^2 + 3x) = x^2 + x - 2 - x^2 - 3x = -2x - 2.\nKiểm tra: thay x = 2 thì (1)(4) - 2·5 = -6; còn -2·2 - 2 = -6, khớp.\nLỗi thường gặp: quên đổi dấu hạng tử 3x nên ra 4x - 2; khai triển sai hạng tử hằng (+2 thay vì -2) nên ra -2x + 2; cộng thay vì trừ hai tích nên ra 2x^2 + 4x - 2.\nMẹo: thử bằng một giá trị của x để phát hiện sai sót nhanh."
  },
  {
    "id": "M7_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: diện tích hình chữ nhật",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài (2x + 3) mét và chiều rộng (x + 1) mét. Đa thức S(x) biểu thị diện tích và diện tích khi x = 4 lần lượt là:",
    "options": [
      "S(x) = 3x + 4; 16 m^2",
      "S(x) = 2x^2 + 5x + 3; 55 m^2",
      "S(x) = 2x^2 + 3; 35 m^2",
      "S(x) = 2x^2 + x + 3; 39 m^2"
    ],
    "correctIndex": 1,
    "hint": "Diện tích bằng tích hai kích thước; nhân hai đa thức rồi thay x = 4.",
    "explanation": "Bước 1: Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng nên S(x) = (2x + 3)(x + 1).\nBước 2: Khai triển: 2x · x + 2x · 1 + 3 · x + 3 · 1 = 2x^2 + 2x + 3x + 3 = 2x^2 + 5x + 3.\nBước 3: Khi x = 4: S(4) = 2·16 + 5·4 + 3 = 32 + 20 + 3 = 55 (m^2).\nKiểm tra: khi x = 4 thì chiều dài là 11 m, chiều rộng là 5 m, diện tích 11 · 5 = 55 m^2, khớp.\nLỗi thường gặp: chỉ nhân hai hạng tử đầu và hai hạng tử cuối nên ra 2x^2 + 3 (35 m^2); cộng hai kích thước thay vì nhân nên ra 3x + 4 (16); thiếu hạng tử nhân chéo nên hệ số của x sai (39 m^2).\nMẹo: kiểm tra bằng cách thay số vào kích thước rồi nhân trực tiếp."
  },
  {
    "id": "M7_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán thực tế: tìm cạnh hình chữ nhật bằng phép chia",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một hình chữ nhật có diện tích (6x^2 + 9x) m^2 và một cạnh dài 3x m. Khi x = 5, chu vi của hình chữ nhật là bao nhiêu mét?",
    "options": [
      "160 m",
      "26 m",
      "56 m",
      "28 m"
    ],
    "correctIndex": 2,
    "hint": "Chia diện tích cho một cạnh để tìm cạnh còn lại, sau đó tính chu vi bằng 2 lần tổng hai cạnh.",
    "explanation": "Bước 1: Cạnh còn lại bằng diện tích chia cho cạnh đã biết: (6x^2 + 9x) : (3x) = 2x + 3 (m).\nBước 2: Khi x = 5: cạnh đã biết là 3x = 15 m, cạnh còn lại là 2·5 + 3 = 13 m.\nBước 3: Chu vi = 2 · (15 + 13) = 2 · 28 = 56 (m).\nKiểm tra: diện tích khi x = 5 là 6·25 + 9·5 = 195 m^2 và 15 · 13 = 195, khớp.\nLỗi thường gặp: quên nhân 2 nên chỉ ra nửa chu vi 28 m; chỉ nhân đôi cạnh 13 m nên ra 26 m; chia hệ số cho 3 mà quên chia phần biến cho x nên được cạnh còn lại 2x^2 + 3x = 65 m, dẫn đến chu vi 160 m.\nMẹo: luôn thử lại bằng cách nhân hai cạnh xem có ra diện tích đã cho không."
  },
  {
    "id": "M7_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chia có dư",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Thực hiện phép chia 2x^3 - 3x^2 + 4x - 5 cho x - 1. Thương và số dư lần lượt là:",
    "options": [
      "Thương 2x^2 - x + 3; dư 2",
      "Thương 2x^2 - 5x + 9; dư -14",
      "Thương 2x^2 - x + 3; dư -5",
      "Thương 2x^2 - x + 3; dư -2"
    ],
    "correctIndex": 3,
    "hint": "Đặt phép chia theo cột: 2x^3 : x, rồi -x^2 : x, rồi 3x : x; số dư là số hạng cuối cùng còn lại.",
    "explanation": "Bước 1: Lấy 2x^3 : x = 2x^2; nhân 2x^2(x - 1) = 2x^3 - 2x^2; trừ: (2x^3 - 3x^2) - (2x^3 - 2x^2) = -x^2.\nBước 2: Hạ 4x được -x^2 + 4x; lấy -x^2 : x = -x; nhân -x(x - 1) = -x^2 + x; trừ được 3x. Hạ -5 được 3x - 5; lấy 3x : x = 3; nhân 3(x - 1) = 3x - 3; trừ được -5 - (-3) = -2.\nBước 3: Thương là 2x^2 - x + 3, số dư là -2.\nKiểm tra: (x - 1)(2x^2 - x + 3) + (-2) = 2x^3 - 3x^2 + 4x - 3 - 2 = 2x^3 - 3x^2 + 4x - 5, đúng.\nLỗi thường gặp: sai dấu ở bước trừ cuối nên dư là 2; quên phép trừ với hằng số nên dư -5; chia cho x + 1 thay vì x - 1 sẽ được thương 2x^2 - 5x + 9 và dư -14.\nMẹo: số bị chia = số chia · thương + số dư, dùng để kiểm tra."
  },
  {
    "id": "M7_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm tham số để phép chia hết",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Tìm số a để đa thức 2x^2 + 7x + a chia hết cho đa thức 2x + 1.",
    "options": [
      "a = 6",
      "a = 1",
      "a = -3",
      "a = 3"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép chia theo cột và cho số dư bằng 0; hoặc phân tích thành tích (2x + 1)(x + k).",
    "explanation": "Bước 1: Đa thức chia hết cho 2x + 1 khi phép chia có số dư bằng 0. Lấy 2x^2 : 2x = x; nhân x(2x + 1) = 2x^2 + x; trừ được 6x + a.\nBước 2: Lấy 6x : 2x = 3; nhân 3(2x + 1) = 6x + 3; trừ được số dư a - 3.\nBước 3: Chia hết nên a - 3 = 0, suy ra a = 3.\nKiểm tra: (2x + 1)(x + 3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3, đúng khi a = 3.\nLỗi thường gặp: lấy dư là 3 - a nên chọn -3; nhân đôi 3 thành 6 vì nhân với hệ số 2 của số chia; hoặc lấy hằng số 1 của số chia làm giá trị của a.\nMẹo: số dư bằng 0 chính là điều kiện chia hết."
  },
  {
    "id": "M7_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nghiệm của đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Số 3 là nghiệm của đa thức nào dưới đây?",
    "options": [
      "2x - 6",
      "x - 6",
      "2x + 6",
      "x + 3"
    ],
    "correctIndex": 0,
    "hint": "Số a là nghiệm của P(x) khi P(a) = 0; thay x = 3 vào từng đa thức.",
    "explanation": "Bước 1: Định nghĩa: số a là nghiệm của đa thức P(x) nếu P(a) = 0.\nBước 2: Thay x = 3: với 2x - 6 được 2·3 - 6 = 0; với 2x + 6 được 12; với x - 6 được -3; với x + 3 được 6.\nBước 3: Chỉ đa thức 2x - 6 cho giá trị 0 tại x = 3 nên 3 là nghiệm của đa thức này.\nKiểm tra: giải 2x - 6 = 0 được 2x = 6, x = 3, khớp.\nLỗi thường gặp: chỉ nhìn dấu của hệ số mà không thay số; thấy số 3 xuất hiện trong x + 3 nên chọn nhầm, trong khi nghiệm của x + 3 là -3.\nMẹo: nghiệm của đa thức ax + b (a khác 0) là -b/a."
  },
  {
    "id": "M7_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết tỉ lệ thức",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Trong các đẳng thức sau, đẳng thức nào là một tỉ lệ thức?",
    "options": [
      "5/6 = 10/11",
      "2/3 = 8/12",
      "4/7 = 8/15",
      "3/5 = 6/9"
    ],
    "correctIndex": 1,
    "hint": "Hai tỉ số bằng nhau khi tích chéo bằng nhau; hãy tính tích chéo của từng đẳng thức.",
    "explanation": "Bước 1: Tỉ lệ thức là đẳng thức của hai tỉ số a/b = c/d, và khi đó a·d = b·c (tích chéo bằng nhau).\nBước 2: Kiểm tra từng đẳng thức: 2·12 = 24 và 3·8 = 24 nên 2/3 = 8/12 đúng.\nBước 3: Các đẳng thức còn lại: 3·9 = 27 khác 5·6 = 30; 4·15 = 60 khác 7·8 = 56; 5·11 = 55 khác 6·10 = 60, nên chúng không phải tỉ lệ thức.\nKiểm tra: rút gọn 8/12 = 2/3, hai vế bằng nhau.\nLỗi thường gặp: chỉ thấy tử số tăng gấp 2 mà mẫu số không tăng cùng tỉ lệ (ví dụ 3/5 và 6/9: tử gấp 2 nhưng mẫu không gấp 2).\nMẹo: nhân tử với mẫu theo đường chéo là cách kiểm tra nhanh nhất."
  },
  {
    "id": "M7_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết hai đại lượng tỉ lệ nghịch",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Trong các cặp đại lượng sau, cặp nào tỉ lệ nghịch với nhau?",
    "options": [
      "Số mét vải mua được và số tiền trả khi giá mỗi mét không đổi",
      "Quãng đường và thời gian của một xe chạy với vận tốc không đổi",
      "Chu vi hình vuông và độ dài cạnh của hình vuông đó",
      "Vận tốc và thời gian của một xe đi hết quãng đường cố định"
    ],
    "correctIndex": 3,
    "hint": "Hai đại lượng tỉ lệ nghịch khi đại lượng này tăng lên bao nhiêu lần thì đại lượng kia giảm đi bấy nhiêu lần.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận có dạng y = kx (cùng tăng, cùng giảm); hai đại lượng tỉ lệ nghịch có dạng x·y = a (một tăng thì một giảm).\nBước 2: Với quãng đường cố định s thì v · t = s không đổi, nên vận tốc và thời gian tỉ lệ nghịch.\nBước 3: Loại trừ: quãng đường = vận tốc · thời gian nên với vận tốc không đổi, quãng đường và thời gian tỉ lệ thuận; số tiền = giá · số mét nên tỉ lệ thuận; chu vi = 4 · cạnh nên tỉ lệ thuận.\nKiểm tra: xe đi nhanh gấp đôi thì thời gian đi hết quãng đường giảm một nửa.\nMẹo: hỏi xem tích hai đại lượng hay thương hai đại lượng là không đổi: tích không đổi là tỉ lệ nghịch, thương không đổi là tỉ lệ thuận."
  },
  {
    "id": "M7_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Dãy tỉ số bằng nhau",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho x/3 = y/5 và x + y = 32. Giá trị của x và y là:",
    "options": [
      "x = 12; y = 20",
      "x = 8; y = 24",
      "x = 15; y = 17",
      "x = 20; y = 12"
    ],
    "correctIndex": 0,
    "hint": "Dùng tính chất dãy tỉ số bằng nhau: x/3 = y/5 = (x + y)/(3 + 5).",
    "explanation": "Bước 1: Áp dụng tính chất dãy tỉ số bằng nhau: x/3 = y/5 = (x + y)/(3 + 5).\nBước 2: Thay x + y = 32 ta được x/3 = y/5 = 32/8 = 4.\nBước 3: Suy ra x = 3 · 4 = 12 và y = 5 · 4 = 20.\nKiểm tra: 12 + 20 = 32 và 12/3 = 4 = 20/5, thỏa mãn cả hai điều kiện.\nLỗi thường gặp: đổi chỗ hai số (x = 20; y = 12) làm sai tỉ lệ x/3 = y/5; chia 32 thành hai phần hơn kém nhau 3 và 5 chứ không theo tỉ lệ nên ra x = 15; y = 17; hoặc chọn bộ số có tổng 32 nhưng tỉ lệ khác (8 và 24 có tỉ lệ 1 : 3).\nMẹo: tổng các phần là 3 + 5 = 8, mỗi phần bằng 32 : 8 = 4."
  },
  {
    "id": "M7_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đại lượng tỉ lệ nghịch: công việc",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Biết rằng 6 công nhân làm xong một công việc trong 15 ngày. Với cùng năng suất, 9 công nhân làm xong công việc đó trong bao nhiêu ngày?",
    "options": [
      "10 ngày",
      "9 ngày",
      "24 ngày",
      "22,5 ngày"
    ],
    "correctIndex": 0,
    "hint": "Số công nhân và số ngày làm xong việc là hai đại lượng tỉ lệ nghịch, tích của chúng không đổi.",
    "explanation": "Bước 1: Số công nhân và số ngày hoàn thành là hai đại lượng tỉ lệ nghịch nên số công nhân · số ngày không đổi (bằng tổng khối lượng công việc).\nBước 2: Gọi x là số ngày cần tìm: 6 · 15 = 9 · x nên x = 90 : 9 = 10.\nBước 3: Vậy 9 công nhân làm xong trong 10 ngày.\nKiểm tra: số công nhân tăng gấp 9/6 = 1,5 lần thì thời gian giảm 1,5 lần: 15 : 1,5 = 10, khớp.\nLỗi thường gặp: coi hai đại lượng tỉ lệ thuận nên tính 15 · 9 : 6 = 22,5 ngày; lấy hiệu 15 - 6 = 9 hoặc tổng 15 + 9 = 24 mà không dựa trên quan hệ tỉ lệ.\nMẹo: nhiều người làm hơn thì thời gian phải ít đi, vậy kết quả phải nhỏ hơn 15."
  },
  {
    "id": "M7_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Giá trị của biểu thức đại số",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức A = 2x^2 - 3x + 1 tại x = -2 bằng:",
    "options": [
      "-1",
      "3",
      "23",
      "15"
    ],
    "correctIndex": 3,
    "hint": "Thay x = -2, nhớ rằng (-2)^2 = 4 và -3·(-2) = +6.",
    "explanation": "Bước 1: Thay x = -2 vào biểu thức: A = 2·(-2)^2 - 3·(-2) + 1.\nBước 2: Tính từng hạng tử: (-2)^2 = 4 nên 2·4 = 8; -3·(-2) = +6; hằng số là 1.\nBước 3: A = 8 + 6 + 1 = 15.\nKiểm tra: dùng cách khác, x = -2 nên 2x^2 - 3x + 1 = 2·4 + 6 + 1 = 15.\nLỗi thường gặp: tính (2·(-2))^2 = 16 nên ra 23; tính -2^2 = -4 nên 2·(-4) = -8 và ra -1; quên dấu của -3·(-2) nên được 8 - 6 + 1 = 3.\nMẹo: đặt giá trị âm trong ngoặc khi thay vào biểu thức."
  },
  {
    "id": "M7_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm nghiệm của đa thức sau khi thu gọn",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Nghiệm của đa thức P(x) = 3(x - 2) - (x - 8) là:",
    "options": [
      "x = 7",
      "x = 1",
      "x = -3",
      "x = -1"
    ],
    "correctIndex": 3,
    "hint": "Khai triển và thu gọn P(x) thành đa thức bậc nhất rồi cho P(x) = 0.",
    "explanation": "Bước 1: Thu gọn: P(x) = 3(x - 2) - (x - 8) = 3x - 6 - x + 8 = 2x + 2.\nBước 2: Nghiệm của P(x) là giá trị x để P(x) = 0: 2x + 2 = 0, suy ra 2x = -2 và x = -1.\nBước 3: Vậy x = -1 là nghiệm.\nKiểm tra: P(-1) = 3(-3) - (-9) = -9 + 9 = 0, đúng.\nLỗi thường gặp: quên đổi dấu số -8 khi bỏ ngoặc nên P(x) = 2x - 14 và ra nghiệm 7; chuyển vế không đổi dấu nên ra x = 1; nhân 3 chỉ với x nên P(x) = 2x + 6 và ra nghiệm -3.\nMẹo: thay nghiệm tìm được vào đề bài gốc để kiểm tra."
  },
  {
    "id": "M7_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân hai đa thức (ôn tập)",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Tích của hai đa thức (2x^2 - 3x + 1) và (x - 2) bằng:",
    "options": [
      "2x^3 - 7x^2 - 5x - 2",
      "2x^3 - 7x^2 + 7x - 2",
      "2x^3 - 7x^2 + 6x - 2",
      "2x^3 - 7x^2 + 7x + 2"
    ],
    "correctIndex": 1,
    "hint": "Nhân từng hạng tử của đa thức thứ nhất với x và với -2, rồi cộng các hạng tử đồng dạng.",
    "explanation": "Bước 1: Nhân từng hạng tử của đa thức thứ nhất với x: 2x^3 - 3x^2 + x.\nBước 2: Nhân từng hạng tử với -2: -4x^2 + 6x - 2.\nBước 3: Cộng lại: 2x^3 + (-3x^2 - 4x^2) + (x + 6x) - 2 = 2x^3 - 7x^2 + 7x - 2.\nKiểm tra: thay x = 1 thì (2 - 3 + 1)(1 - 2) = 0; còn 2 - 7 + 7 - 2 = 0. Thay x = 3 thì (18 - 9 + 1)(1) = 10; còn 54 - 63 + 21 - 2 = 10, khớp.\nLỗi thường gặp: tính (-3x)·(-2) = -6x nên hệ số của x thành -5; bỏ sót tích 1·x nên hệ số của x là 6; tính 1·(-2) = +2 nên hệ số tự do sai dấu.\nMẹo: nhân hai âm cho dương: (-3x)·(-2) = +6x."
  },
  {
    "id": "M7_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm hệ số khi biết nghiệm của đa thức",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Biết x = -1 là một nghiệm của đa thức P(x) = 2x^2 + mx - 3. Giá trị của m là:",
    "options": [
      "m = -1",
      "m = -5",
      "m = 5",
      "m = 1"
    ],
    "correctIndex": 0,
    "hint": "Vì -1 là nghiệm nên P(-1) = 0; thay x = -1 và giải phương trình tìm m.",
    "explanation": "Bước 1: x = -1 là nghiệm của P(x) nên P(-1) = 0.\nBước 2: P(-1) = 2·(-1)^2 + m·(-1) - 3 = 2 - m - 3 = -m - 1.\nBước 3: Cho -m - 1 = 0 thì m = -1.\nKiểm tra: với m = -1 thì P(x) = 2x^2 - x - 3; P(-1) = 2 + 1 - 3 = 0, đúng.\nLỗi thường gặp: thay x = 1 thay cho x = -1 nên ra m = 1; coi (-1)^2 = -1 nên ra m = -5; thay sai dấu ở cả hạng tử mx và hạng tử bậc hai nên ra m = 5.\nMẹo: viết giá trị âm trong ngoặc khi thay, đặc biệt với lũy thừa bậc chẵn."
  },
  {
    "id": "M7_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định đa thức bậc nhất khi biết nghiệm và giá trị",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Cho đa thức bậc nhất P(x) = ax + b. Biết x = 2 là nghiệm của P(x) và P(1) = -3. Đa thức P(x) là:",
    "options": [
      "P(x) = 3x + 6",
      "P(x) = 2x - 4",
      "P(x) = -3x + 6",
      "P(x) = 3x - 6"
    ],
    "correctIndex": 3,
    "hint": "Từ P(2) = 0 suy ra mối quan hệ giữa a và b, rồi dùng P(1) = -3 để tìm từng hệ số.",
    "explanation": "Bước 1: x = 2 là nghiệm nên P(2) = 2a + b = 0, suy ra b = -2a.\nBước 2: P(1) = a + b = -3. Thay b = -2a được a - 2a = -3, tức -a = -3 nên a = 3 và b = -6.\nBước 3: Vậy P(x) = 3x - 6.\nKiểm tra: P(2) = 6 - 6 = 0; P(1) = 3 - 6 = -3, thỏa cả hai điều kiện.\nLoại trừ: -3x + 6 có nghiệm x = 2 nhưng P(1) = 3 khác -3; 2x - 4 có nghiệm x = 2 nhưng P(1) = -2 khác -3; 3x + 6 có P(1) = 9 và nghiệm là -2.\nMẹo: với đa thức ax + b có nghiệm x0 thì có thể viết P(x) = a(x - x0)."
  }
];
