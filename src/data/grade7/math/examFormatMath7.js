// Toán 7 học kỳ 2 (tuần 19-35) - Bài tập dạng Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn. Mỗi tuần: 1 câu đúng/sai + 1 câu trả lời ngắn.
// Tệp được sinh từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_MATH7 = [
  {
    "id": "M7X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ lệ thức 12/18 = 10/15",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tỉ lệ thức 12/18 = 10/15. Xét các khẳng định sau:",
    "options": [
      "Tích hai ngoại tỉ 12 · 15 bằng tích hai trung tỉ 18 · 10",
      "Có thể suy ra tỉ lệ thức 12/10 = 18/15",
      "Có thể suy ra tỉ lệ thức 12/15 = 10/18",
      "Thay 10 bởi 9 thì 12/18 = 9/15 vẫn là tỉ lệ thức"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Với mỗi ý, thử lại bằng tích chéo hoặc rút gọn các tỉ số.",
    "explanation": "Bước 1: Kiến thức nền: a/b = c/d là tỉ lệ thức khi a·d = b·c; từ đó có thể đổi chỗ hai trung tỉ hoặc hai ngoại tỉ để được tỉ lệ thức mới.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì 12 · 15 = 180 và 18 · 10 = 180, hai tích bằng nhau.\nÝ b) ĐÚNG vì đổi chỗ hai trung tỉ 18 và 10 được 12/10 = 18/15; kiểm tra: 12 · 15 = 180 = 10 · 18, hoặc 12/10 = 1,2 và 18/15 = 1,2.\nÝ c) SAI vì 12/15 = 0,8 còn 10/18 = 5/9 khoảng 0,56. Tích chéo của 12/15 = 10/18 phải bằng nhau nhưng 12 · 18 = 216 và 15 · 10 = 150 không bằng nhau.\nÝ d) SAI vì 12/18 = 2/3 còn 9/15 = 3/5; tích chéo 12 · 15 = 180 khác 18 · 9 = 162.\nMẹo: ý nào cũng thử tích chéo, tránh đoán bằng mắt."
  },
  {
    "id": "M7X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm số hạng của tỉ lệ thức số thập phân",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Tìm x, biết 0,75 : 2,5 = x : 8. (Viết kết quả dưới dạng số thập phân.)",
    "answer": "2,4",
    "hint": "Viết a : b = c : d thành tích ngoại bằng tích trung: 0,75 · 8 = 2,5 · x.",
    "explanation": "Bước 1: Tỉ lệ thức 0,75 : 2,5 = x : 8 có hai ngoại tỉ là 0,75 và 8, hai trung tỉ là 2,5 và x. Tích ngoại bằng tích trung: 0,75 · 8 = 2,5 · x.\nBước 2: Tính 0,75 · 8 = 6, nên 2,5 · x = 6, suy ra x = 6 : 2,5 = 2,4.\nBước 3: Kết quả x = 2,4.\nKiểm tra: 0,75 : 2,5 = 0,3 và 2,4 : 8 = 0,3, hai tỉ số bằng nhau.\nLỗi thường gặp: nhân 0,75 với 2,5 thay vì với 8 (bị lẫn vị trí ngoại tỉ và trung tỉ), hoặc chia sai khi đổi 6 : 2,5.\nMẹo: nhân cả hai vế với 4 thì 0,75 : 2,5 thành 3 : 10, nên x : 8 = 3 : 10 và x = 8 · 3/10 = 2,4.\nĐáp số: 2,4"
  },
  {
    "id": "M7X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chia kẹo theo tỉ lệ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Chia 90 chiếc kẹo cho ba bạn An, Bình, Chi với số kẹo tỉ lệ với 2; 3; 4. Xét các khẳng định sau:",
    "options": [
      "An nhận được 20 chiếc kẹo",
      "Bình nhận nhiều hơn An 10 chiếc kẹo",
      "Chi nhận gấp 3 lần số kẹo của An",
      "Nếu có 135 chiếc kẹo chia theo tỉ lệ này thì Bình nhận 40 chiếc"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tìm giá trị chung của dãy tỉ số bằng (tổng kẹo) : (2 + 3 + 4).",
    "explanation": "Bước 1: Gọi số kẹo của An, Bình, Chi là a, b, c với a/2 = b/3 = c/4 và a + b + c = 90. Khi đó a/2 = b/3 = c/4 = 90/(2 + 3 + 4) = 90/9 = 10, nên a = 20, b = 30, c = 40.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì a = 10 · 2 = 20 chiếc.\nÝ b) ĐÚNG vì Bình có 30 chiếc, An có 20 chiếc, hơn 30 - 20 = 10 chiếc.\nÝ c) SAI vì Chi có 40 chiếc, chỉ gấp 40 : 20 = 2 lần An (không phải 3 lần).\nÝ d) SAI vì với 135 chiếc, giá trị chung là 135 : 9 = 15 nên Bình nhận 3 · 15 = 45 chiếc, không phải 40 chiếc.\nMẹo: giá trị chung k nhân với từng phần tỉ lệ cho số lượng của mỗi bạn."
  },
  {
    "id": "M7X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Chia dầu theo tỉ lệ khi biết hiệu",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Hai thùng dầu có thể tích tỉ lệ với 5 và 7. Thùng thứ hai nhiều hơn thùng thứ nhất 18 lít. Tính tổng số lít dầu của hai thùng.",
    "answer": "108",
    "hint": "Dùng hiệu: (thể tích thùng 2 - thể tích thùng 1)/(7 - 5) cho giá trị mỗi phần.",
    "explanation": "Bước 1: Gọi thể tích hai thùng là a và b (lít), a/5 = b/7 và b - a = 18. Áp dụng tính chất với hiệu: a/5 = b/7 = (b - a)/(7 - 5) = 18/2 = 9.\nBước 2: a = 9 · 5 = 45 lít, b = 9 · 7 = 63 lít. Tổng a + b = 45 + 63 = 108 lít.\nBước 3: Hai thùng chứa tất cả 108 lít dầu.\nKiểm tra: 63 - 45 = 18 đúng đề; 45/63 = 5/7.\nLỗi thường gặp: chia hiệu 18 cho 7 - 5 = 2 rồi dừng lại ở 9 hoặc chỉ tính thể tích một thùng; hoặc dùng tổng mẫu 5 + 7 = 12 để chia 18 (sai vì đề cho hiệu).\nMẹo: tổng cần tìm là (5 + 7) · 9 = 108.\nĐáp số: 108"
  },
  {
    "id": "M7X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Quãng đường và thời gian khi vận tốc không đổi",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một xe máy đi với vận tốc không đổi 40 km/h. Gọi s (km) là quãng đường và t (giờ) là thời gian đi. Xét các khẳng định sau:",
    "options": [
      "s tỉ lệ thuận với t",
      "Hệ số tỉ lệ của s đối với t là 40",
      "Sau 2,5 giờ xe đi được 80 km",
      "Khi thời gian t tăng gấp đôi thì quãng đường s giảm đi một nửa"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Viết công thức s = v · t rồi kiểm tra từng ý bằng cách thay số hoặc so sánh tỉ số.",
    "explanation": "Bước 1: Với vận tốc không đổi v = 40 km/h, quãng đường s = 40 · t, có dạng y = kx nên s tỉ lệ thuận với t, hệ số tỉ lệ k = 40.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì s = 40t, thương s : t luôn bằng 40 (không đổi).\nÝ b) ĐÚNG vì hệ số tỉ lệ của s đối với t chính là vận tốc 40 km/h.\nÝ c) SAI vì sau 2,5 giờ xe đi được 40 · 2,5 = 100 km, không phải 80 km.\nÝ d) SAI vì tỉ lệ thuận thì t tăng gấp đôi sẽ làm s tăng gấp đôi (2 giờ đi 80 km, 4 giờ đi 160 km), không giảm một nửa.\nMẹo: tỉ lệ thuận thì cùng tăng cùng giảm theo cùng một tỉ lệ."
  },
  {
    "id": "M7X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Quãng đường theo lượng xăng tiêu thụ",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Một xe ô tô chạy 8 lít xăng thì đi được 112 km (mức tiêu hao xăng không đổi). Hỏi với 15 lít xăng xe đi được bao nhiêu ki-lô-mét?",
    "answer": "210",
    "hint": "Quãng đường tỉ lệ thuận với lượng xăng; tìm quãng đường đi được với 1 lít xăng.",
    "explanation": "Bước 1: Cùng mức tiêu hao nhiên liệu thì quãng đường đi được tỉ lệ thuận với lượng xăng. Với 8 lít đi được 112 km nên 1 lít đi được 112 : 8 = 14 (km).\nBước 2: Với 15 lít xăng, quãng đường là 14 · 15 = 210 (km).\nBước 3: Xe đi được 210 km.\nKiểm tra: tỉ số 112/8 = 14 và 210/15 = 14, bằng nhau.\nLỗi thường gặp: tính nghịch (112 · 8 : 15 ≈ 59,7); hoặc cộng thêm số lít (112 + 15 - 8 = 119); hoặc nhân 112 với 15 mà quên chia cho 8.\nMẹo: tìm \"mức đi được trên mỗi đơn vị\" (14 km/lít) rồi nhân với lượng xăng mới.\nĐáp số: 210"
  },
  {
    "id": "M7X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Số công nhân và thời gian hoàn thành công việc",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một công việc nếu giao cho 12 công nhân (cùng năng suất) thì xong trong 20 ngày. Xét các khẳng định sau:",
    "options": [
      "Số công nhân và số ngày hoàn thành là hai đại lượng tỉ lệ nghịch",
      "Nếu có 15 công nhân thì xong việc trong 16 ngày",
      "Nếu có 8 công nhân thì xong việc trong 25 ngày",
      "Muốn xong việc trong 10 ngày thì cần 20 công nhân"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính tổng số công của cả công việc: 12 · 20, rồi chia cho số công nhân (hoặc số ngày) mới.",
    "explanation": "Bước 1: Cùng khối lượng việc thì số công nhân và số ngày tỉ lệ nghịch; tổng số công là 12 · 20 = 240 (công).\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì tích (số công nhân) · (số ngày) = 240 không đổi.\nÝ b) ĐÚNG vì với 15 công nhân thời gian là 240 : 15 = 16 ngày.\nÝ c) SAI vì với 8 công nhân thời gian là 240 : 8 = 30 ngày, không phải 25 ngày.\nÝ d) SAI vì muốn xong trong 10 ngày cần 240 : 10 = 24 công nhân, không phải 20 người.\nMẹo: tìm tổng số công trước, rồi chia cho số công nhân hoặc số ngày mới."
  },
  {
    "id": "M7X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thêm người thì rút ngắn thời gian",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Một đội 8 người sửa xong một đoạn đường trong 18 ngày. Nếu đội được bổ sung thêm 4 người (năng suất mỗi người như nhau) thì sửa xong đoạn đường đó trong bao nhiêu ngày?",
    "answer": "12",
    "hint": "Số người mới là 8 + 4; tổng số công của đoạn đường không đổi.",
    "explanation": "Bước 1: Cùng đoạn đường thì số người và số ngày tỉ lệ nghịch. Tổng số công là 8 · 18 = 144 (công).\nBước 2: Sau khi bổ sung có 8 + 4 = 12 người, thời gian là 144 : 12 = 12 (ngày).\nBước 3: Đội sửa xong đoạn đường trong 12 ngày.\nKiểm tra: 12 người · 12 ngày = 144 công, bằng tổng số công ban đầu.\nLỗi thường gặp: lấy 4 người thay vì 12 người để chia (144 : 4 = 36); hoặc làm như tỉ lệ thuận (18 · 12 : 8 = 27 ngày), vô lý vì thêm người mà lâu hơn.\nMẹo: nhớ cộng thêm người vào số người ban đầu trước khi chia.\nĐáp số: 12"
  },
  {
    "id": "M7X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giá trị của biểu thức 2x^2 - x + 3",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho biểu thức A = 2x^2 - x + 3. Xét các khẳng định sau:",
    "options": [
      "Giá trị của A tại x = 0 bằng 3",
      "Giá trị của A tại x = 1 bằng 5",
      "Giá trị của A tại x = -1 bằng 6",
      "Giá trị của A tại x = 2 bằng 9"
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Thay từng giá trị của x vào A, đặt số âm trong ngoặc khi bình phương.",
    "explanation": "Bước 1: Muốn tính giá trị của biểu thức đại số tại một giá trị của biến, ta thay biến bằng số đó rồi tính theo thứ tự phép tính.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì với x = 0: A = 2 · 0 - 0 + 3 = 3.\nÝ b) SAI vì với x = 1: A = 2 · 1 - 1 + 3 = 4, không phải 5.\nÝ c) ĐÚNG vì với x = -1: A = 2 · (-1)^2 - (-1) + 3 = 2 + 1 + 3 = 6.\nÝ d) ĐÚNG vì với x = 2: A = 2 · 4 - 2 + 3 = 8 - 2 + 3 = 9.\nMẹo: luôn đặt số âm trong ngoặc và nhớ trừ một số âm là cộng số dương."
  },
  {
    "id": "M7X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị biểu thức hai biến",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức P = 3x^2 - 2xy + y^2 tại x = -2 và y = 3.",
    "answer": "33",
    "hint": "Thay x = -2, y = 3; đặt số âm trong ngoặc, chú ý dấu của -2xy.",
    "explanation": "Bước 1: Thay x = -2 và y = 3 vào P = 3x^2 - 2xy + y^2: P = 3 · (-2)^2 - 2 · (-2) · 3 + 3^2.\nBước 2: Tính từng hạng tử: 3 · (-2)^2 = 3 · 4 = 12; -2 · (-2) · 3 = +12 (tích của hai số âm là số dương); 3^2 = 9. Cộng lại: P = 12 + 12 + 9 = 33.\nBước 3: Giá trị của biểu thức là 33.\nKiểm tra: ba hạng tử đều dương (12, 12, 9) nên tổng là 33.\nLỗi thường gặp: coi hạng tử thứ hai bằng -12 (ra 9); coi (-2)^2 = -4 (ra -12 + 12 + 9 = 9, vẫn sai); hoặc quên bình phương y.\nMẹo: kiểm tra dấu từng hạng tử bằng quy tắc dấu trước khi cộng.\nĐáp số: 33"
  },
  {
    "id": "M7X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các yếu tố của đa thức 4x^3 - 2x^2 + x - 7",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức P(x) = 4x^3 - 2x^2 + x - 7. Xét các khẳng định sau:",
    "options": [
      "Đa thức P(x) có bậc bằng 3",
      "Hệ số của x^2 trong P(x) bằng 2",
      "Hệ số tự do của P(x) bằng -7",
      "Giá trị của P(x) tại x = -1 bằng -8"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Đọc hệ số kèm dấu của từng hạng tử và thay x = -1 từng bước.",
    "explanation": "Bước 1: Với đa thức đã thu gọn, bậc là số mũ lớn nhất, hệ số tự do là số hạng không chứa biến, hệ số của một hạng tử là số đứng trước biến (kèm dấu).\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì số mũ lớn nhất của biến là 3 (hạng tử 4x^3).\nÝ b) SAI vì hạng tử bậc hai là -2x^2 nên hệ số của x^2 bằng -2, không phải 2.\nÝ c) ĐÚNG vì số hạng không chứa biến là -7.\nÝ d) SAI vì P(-1) = 4 · (-1)^3 - 2 · (-1)^2 + (-1) - 7 = -4 - 2 - 1 - 7 = -14, không phải -8.\nMẹo: hệ số luôn đi kèm dấu đứng ngay trước hạng tử."
  },
  {
    "id": "M7X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tổng hai giá trị của đa thức",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho đa thức Q(x) = 3x^5 - 2x^3 + 4x - 1. Tính Q(1) + Q(-1).",
    "answer": "-2",
    "hint": "Tính riêng Q(1) và Q(-1), nhớ luỹ thừa bậc lẻ của -1 bằng -1.",
    "explanation": "Bước 1: Thay lần lượt x = 1 và x = -1 vào Q(x) = 3x^5 - 2x^3 + 4x - 1.\nBước 2: Q(1) = 3 - 2 + 4 - 1 = 4. Q(-1) = 3 · (-1)^5 - 2 · (-1)^3 + 4 · (-1) - 1 = -3 + 2 - 4 - 1 = -6. Cộng lại: Q(1) + Q(-1) = 4 + (-6) = -2.\nBước 3: Kết quả là -2.\nKiểm tra nhanh: các hạng tử bậc lẻ có hệ số 3, -2, 4 triệt tiêu nhau khi cộng Q(1) với Q(-1); chỉ còn hai lần hệ số tự do: 2 · (-1) = -2.\nLỗi thường gặp: coi (-1)^5 hoặc (-1)^3 bằng +1 (ra kết quả khác); quên hệ số tự do -1 trong một trong hai lần tính.\nMẹo: luỹ thừa bậc lẻ của số đối là số đối, nên các hạng tử bậc lẻ triệt tiêu khi cộng Q(1) với Q(-1).\nĐáp số: -2"
  },
  {
    "id": "M7X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng và hiệu hai đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hai đa thức A(x) = 3x^2 - 2x + 1 và B(x) = x^2 + 4x - 5. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "A(x) + B(x) = 4x^2 + 2x - 4",
      "A(x) - B(x) = 2x^2 + 6x - 4",
      "Giá trị của A(x) + B(x) tại x = -1 bằng -2",
      "Hiệu A(x) - B(x) là một đa thức bậc nhất"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính trước A(x) + B(x) và A(x) - B(x) bằng cách cộng hoặc trừ từng cặp hệ số.",
    "explanation": "Bước 1: Cộng hai đa thức thì cộng hệ số các hạng tử đồng dạng; trừ hai đa thức thì đổi dấu đa thức trừ rồi cộng. A(x) + B(x) = 4x^2 + 2x - 4 và A(x) - B(x) = 2x^2 - 6x + 6.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì (3x^2 + x^2) + (-2x + 4x) + (1 - 5) = 4x^2 + 2x - 4.\nÝ b) SAI vì A(x) - B(x) = 3x^2 - 2x + 1 - x^2 - 4x + 5 = 2x^2 - 6x + 6, hệ số của x là -6 chứ không phải +6 và hệ số tự do là 6 chứ không phải -4.\nÝ c) ĐÚNG vì tại x = -1: 4·1 + 2·(-1) - 4 = 4 - 2 - 4 = -2 (kiểm tra: A(-1) = 6, B(-1) = -8, tổng bằng -2).\nÝ d) SAI vì hiệu A(x) - B(x) = 2x^2 - 6x + 6 có hạng tử bậc cao nhất là 2x^2 nên là đa thức bậc hai, không phải bậc nhất.\nMẹo: hạng tử bậc cao nhất của hiệu chỉ triệt tiêu khi hai hệ số bậc cao nhất bằng nhau (ở đây 3 khác 1)."
  },
  {
    "id": "M7X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Giá trị của tổng hai đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho M(x) = 2x^3 - x^2 + 3x - 4 và N(x) = x^3 + 2x^2 - 5x + 7. Tính giá trị của đa thức M(x) + N(x) tại x = -2 (kết quả là một số nguyên).",
    "answer": "-13",
    "hint": "Cộng hai đa thức trước để được đa thức gọn hơn rồi mới thay x = -2, chú ý lũy thừa của số âm.",
    "explanation": "Bước 1: Cộng hai đa thức: M(x) + N(x) = (2x^3 + x^3) + (-x^2 + 2x^2) + (3x - 5x) + (-4 + 7) = 3x^3 + x^2 - 2x + 3.\nBước 2: Thay x = -2: 3·(-2)^3 + (-2)^2 - 2·(-2) + 3 = 3·(-8) + 4 + 4 + 3 = -24 + 4 + 4 + 3.\nBước 3: -24 + 4 + 4 + 3 = -13.\nKiểm tra: M(-2) = 2·(-8) - 4 - 6 - 4 = -30; N(-2) = -8 + 8 + 10 + 7 = 17; tổng -30 + 17 = -13, khớp.\nLỗi thường gặp: tính (-2)^3 = 8 (quên dấu âm của lũy thừa lẻ) hoặc -2·(-2) = -4 (quên dấu cộng) làm sai kết quả.\nĐáp số: -13"
  },
  {
    "id": "M7X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia đơn thức, đa thức",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hai đa thức A(x) = 6x^3 - 9x^2 + 3x và B(x) = 3x. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Thương A(x) : B(x) bằng 2x^2 - 3x + 1",
      "Tích B(x) · (x - 2) bằng 3x^2 - 6x",
      "Tích A(x) · B(x) là một đa thức bậc 6",
      "Khi x = 2, giá trị của thương A(x) : B(x) bằng 5"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính thương A : B bằng cách chia từng hạng tử cho 3x, tính tích A · B bằng cách nhân từng hạng tử.",
    "explanation": "Bước 1: Kiến thức: chia đa thức cho đơn thức thì chia từng hạng tử; bậc của tích hai đa thức bằng tổng bậc của hai đa thức đó.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì 6x^3 : 3x = 2x^2; -9x^2 : 3x = -3x; 3x : 3x = 1 nên thương là 2x^2 - 3x + 1.\nÝ b) ĐÚNG vì 3x · x = 3x^2 và 3x · (-2) = -6x nên B(x)(x - 2) = 3x^2 - 6x.\nÝ c) SAI vì A(x) · B(x) = 18x^4 - 27x^3 + 9x^2 có bậc 4 (bằng 3 + 1), không phải bậc 6.\nÝ d) SAI vì thương là 2x^2 - 3x + 1, tại x = 2 bằng 8 - 6 + 1 = 3 (kiểm tra: A(2) = 18, B(2) = 6, 18 : 6 = 3), không phải 5.\nMẹo: khi nhân đơn thức, nhớ cộng số mũ; khi chia, nhớ trừ số mũ."
  },
  {
    "id": "M7X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chia đa thức rồi tính giá trị thương",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Thực hiện phép chia (x^3 + 3x^2 - 4x - 12) : (x + 3) được đa thức thương Q(x) và dư bằng 0. Tính Q(3) (kết quả là một số nguyên).",
    "answer": "5",
    "hint": "Đặt phép chia theo cột để tìm Q(x), sau đó thay x = 3 vào thương.",
    "explanation": "Bước 1: Lấy x^3 : x = x^2; nhân x^2(x + 3) = x^3 + 3x^2; trừ được -4x - 12.\nBước 2: Lấy -4x : x = -4; nhân -4(x + 3) = -4x - 12; trừ được dư 0. Vậy thương Q(x) = x^2 - 4.\nBước 3: Q(3) = 3^2 - 4 = 9 - 4 = 5.\nKiểm tra: số bị chia tại x = 3 bằng 27 + 27 - 12 - 12 = 30, số chia tại x = 3 bằng 6, và 30 : 6 = 5, khớp với Q(3).\nLỗi thường gặp: chia -4x cho x thành +4 nên ra thương x^2 + 4 và Q(3) = 13; tính giá trị số bị chia (30) hoặc số chia (6) rồi dừng lại, quên bước chia 30 : 6.\nĐáp số: 5"
  },
  {
    "id": "M7X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nghiệm của đa thức bậc hai",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức P(x) = x^2 - 4x + 3. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Số 1 là một nghiệm của đa thức P(x)",
      "Số -3 là một nghiệm của đa thức P(x)",
      "Giá trị của P(x) tại x = 2 bằng -1",
      "Đa thức P(x) có đúng một nghiệm là x = 1"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Thay lần lượt từng giá trị của x vào P(x); nếu P(a) = 0 thì a là nghiệm.",
    "explanation": "Bước 1: Số a là nghiệm của P(x) khi P(a) = 0. Ta tính P tại các giá trị cần xét: P(1) = 1 - 4 + 3 = 0; P(3) = 9 - 12 + 3 = 0; P(-3) = 9 + 12 + 3 = 24; P(2) = 4 - 8 + 3 = -1.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì P(1) = 0.\nÝ b) SAI vì P(-3) = 9 + 12 + 3 = 24 khác 0 (nghiệm là 1 và 3, không phải -3).\nÝ c) ĐÚNG vì P(2) = 2^2 - 4·2 + 3 = 4 - 8 + 3 = -1.\nÝ d) SAI vì ngoài x = 1, ta còn có P(3) = 0 nên x = 3 cũng là nghiệm; đa thức có hai nghiệm là 1 và 3.\nMẹo: đa thức bậc hai có thể có tới hai nghiệm, nên chưa tìm đủ thì không được kết luận \"chỉ có một nghiệm\"."
  },
  {
    "id": "M7X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: dãy tỉ số bằng nhau (bài toán chia theo tỉ lệ)",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "short",
    "question": "Số học sinh của ba lớp 7A, 7B, 7C tỉ lệ với 8, 9, 10. Biết lớp 7C có nhiều hơn lớp 7A là 6 học sinh. Tính tổng số học sinh của ba lớp (số nguyên).",
    "answer": "81",
    "hint": "Gọi số học sinh mỗi lớp theo một hệ số chung k rồi dùng hiệu 7C - 7A = 6 để tìm k.",
    "explanation": "Bước 1: Gọi số học sinh của 7A, 7B, 7C lần lượt là 8k, 9k, 10k (k > 0), vì số học sinh tỉ lệ với 8, 9, 10.\nBước 2: Lớp 7C hơn lớp 7A là 6 học sinh nên 10k - 8k = 6, suy ra 2k = 6 và k = 3.\nBước 3: Số học sinh ba lớp là 24, 27, 30; tổng là 24 + 27 + 30 = 81 (hoặc 27k = 27·3 = 81).\nKiểm tra: 30 - 24 = 6 đúng như đề; 24 : 27 : 30 = 8 : 9 : 10, đúng tỉ lệ.\nLỗi thường gặp: lấy 6 chia cho tổng 8 + 9 + 10 = 27 (sai vì 6 là hiệu chứ không phải tổng); lấy k = 6 hay coi 6 là số phần của 7C.\nĐáp số: 81"
  },
  {
    "id": "M7X_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ góc và cạnh trong một tam giác cụ thể",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có ∠A = 40° và ∠B = 65°. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Số đo góc C bằng 75°",
      "Cạnh AB là cạnh dài nhất của tam giác",
      "Cạnh AC là cạnh ngắn nhất của tam giác",
      "Độ dài cạnh AB nhỏ hơn độ dài cạnh AC"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính ∠C trước rồi xếp các góc theo thứ tự, ghép mỗi góc với cạnh đối diện.",
    "explanation": "Bước 1: Tính ∠C = 180° - 40° - 65° = 75°. Thứ tự các góc: ∠A = 40° < ∠B = 65° < ∠C = 75°. Cạnh đối diện ∠A là BC, đối diện ∠B là AC, đối diện ∠C là AB nên BC < AC < AB.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì ∠C = 180° - (40° + 65°) = 75°.\nÝ b) ĐÚNG vì ∠C = 75° là góc lớn nhất nên cạnh đối diện AB là cạnh dài nhất.\nÝ c) SAI vì cạnh ngắn nhất là cạnh đối diện góc nhỏ nhất ∠A = 40°, đó là BC chứ không phải AC.\nÝ d) SAI vì AB đối diện ∠C = 75° lớn hơn ∠B = 65° (đối diện AC) nên AB > AC, mệnh đề đúng là AC < AB.\nMẹo: viết thứ tự góc rồi thay từng góc bằng cạnh đối diện để suy ra thứ tự cạnh."
  },
  {
    "id": "M7X_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tính góc từ tỉ lệ và thứ tự cạnh",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "short",
    "question": "Tam giác ABC có AB < BC < AC. Số đo ba góc của tam giác tỉ lệ với 2; 3; 4. Tính số đo góc A (đơn vị: độ).",
    "answer": "60",
    "hint": "Dùng dãy tỉ số để tính ba số đo góc, rồi ghép góc nhỏ - vừa - lớn với cạnh đối diện theo thứ tự cạnh.",
    "explanation": "Bước 1: Ba góc tỉ lệ với 2, 3, 4 và có tổng 180° nên mỗi phần là 180° : (2 + 3 + 4) = 20°, vậy ba góc là 40°, 60°, 80°.\nBước 2: Từ AB < BC < AC suy ra góc đối diện tương ứng theo thứ tự tăng dần: AB đối diện ∠C, BC đối diện ∠A, AC đối diện ∠B nên ∠C < ∠A < ∠B.\nBước 3: Ghép: ∠C = 40°, ∠A = 60°, ∠B = 80°. Vậy số đo góc A là 60°.\nKiểm tra: 40° + 60° + 80° = 180°; cạnh trung bình BC đối diện góc có số đo trung bình ∠A = 60°, khớp.\nLỗi thường gặp: gán nhầm ∠A là góc nhỏ nhất theo thứ tự chữ cái (40°) hoặc góc lớn nhất (80°) vì quên rằng ∠A đối diện cạnh BC nằm giữa hai cạnh còn lại về độ dài.\nĐáp số: 60"
  },
  {
    "id": "M7X_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điều kiện tồn tại tam giác",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét điều kiện tồn tại tam giác của các bộ độ dài sau và xét tính đúng sai của các khẳng định:",
    "options": [
      "Ba đoạn 5 cm, 7 cm, 11 cm là ba cạnh của một tam giác",
      "Ba đoạn 4 cm, 6 cm, 10 cm là ba cạnh của một tam giác",
      "Ba đoạn 8 cm, 8 cm, 3 cm là ba cạnh của một tam giác cân",
      "Tam giác có hai cạnh 2 cm và 9 cm thì cạnh thứ ba có thể dài 6 cm"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Với mỗi bộ ba, so sánh tổng hai đoạn ngắn nhất với đoạn dài nhất.",
    "explanation": "Bước 1: Ba đoạn là ba cạnh của một tam giác khi tổng hai đoạn ngắn nhất lớn hơn đoạn dài nhất; nếu hai cạnh là a, b thì cạnh thứ ba c thỏa |a - b| < c < a + b.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì 5 + 7 = 12 > 11 nên các bất đẳng thức tam giác đều thỏa.\nÝ b) SAI vì 4 + 6 = 10, bằng đoạn dài nhất 10 cm chứ không lớn hơn nên ba đoạn đó không lập thành tam giác (chúng xếp thành ba điểm thẳng hàng).\nÝ c) ĐÚNG vì 3 + 8 = 11 > 8 nên tam giác tồn tại, và có hai cạnh 8 cm bằng nhau nên là tam giác cân.\nÝ d) SAI vì cạnh thứ ba phải thỏa 9 - 2 < c < 9 + 2, tức 7 < c < 11; số 6 không nằm trong khoảng này.\nMẹo: dấu bằng trong bất đẳng thức tam giác luôn bị loại vì khi đó ba điểm thẳng hàng."
  },
  {
    "id": "M7X_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Chu vi lớn nhất của tam giác khi biết hai cạnh",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "short",
    "question": "Tam giác ABC có AB = 7 cm, AC = 12 cm và độ dài cạnh BC là một số nguyên (cm). Tính chu vi lớn nhất có thể của tam giác ABC (đơn vị cm).",
    "answer": "37",
    "hint": "Dùng 12 - 7 < BC < 12 + 7 để tìm số nguyên lớn nhất của BC (không lấy đầu mút), rồi cộng ba cạnh.",
    "explanation": "Bước 1: Theo bất đẳng thức tam giác: AC - AB < BC < AC + AB, tức 12 - 7 < BC < 12 + 7, hay 5 < BC < 19.\nBước 2: BC là số nguyên nên giá trị lớn nhất của BC là 18 cm.\nBước 3: Chu vi lớn nhất là 7 + 12 + 18 = 37 (cm).\nKiểm tra: BC = 18 thỏa 7 + 12 = 19 > 18, 7 + 18 > 12 và 12 + 18 > 7. Giá trị BC = 19 bị loại vì 7 + 12 = 19 (ba điểm thẳng hàng).\nLỗi thường gặp: lấy BC = 19 (đầu mút) nên ra chu vi 38 cm; chọn đúng BC = 18 nhưng cộng thiếu một cạnh (12 + 18) nên ra 30 cm; chọn BC nhỏ nhất 6 cm nên ra chu vi 25 cm.\nĐáp số: 37"
  },
  {
    "id": "M7X_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất ba đường trung tuyến",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có ba đường trung tuyến AM, BN, CP cắt nhau tại G. Biết AM = 12 cm và BN = 9 cm. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Độ dài đoạn AG bằng 8 cm",
      "Độ dài đoạn GN bằng 3 cm",
      "Độ dài đoạn GB bằng 4,5 cm",
      "Độ dài đoạn GM bằng 6 cm"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Dùng AG = 2/3 AM, GM = 1/3 AM và GB = 2/3 BN, GN = 1/3 BN.",
    "explanation": "Bước 1: G là trọng tâm nên AG = 2/3 AM, GM = 1/3 AM, GB = 2/3 BN và GN = 1/3 BN.\nBước 2: Phân tích từng ý.\nÝ a) ĐÚNG vì AG = 2/3 · 12 = 8 cm.\nÝ b) ĐÚNG vì GN = 1/3 · 9 = 3 cm.\nÝ c) SAI vì GB = 2/3 · 9 = 6 cm; số 4,5 cm là một nửa BN chứ không phải GB.\nÝ d) SAI vì GM = 1/3 · 12 = 4 cm, không phải 6 cm (6 cm là một nửa AM).\nMẹo: trên mỗi trung tuyến, đoạn từ đỉnh đến G gấp đôi đoạn từ G đến trung điểm cạnh đối diện."
  },
  {
    "id": "M7X_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính tổng hai trung tuyến từ khoảng cách đến trọng tâm",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "short",
    "question": "Tam giác ABC có hai trung tuyến BN, CP cắt nhau tại G. Biết GB + GC = 28 cm. Tính tổng độ dài hai trung tuyến BN + CP (đơn vị cm).",
    "answer": "42",
    "hint": "GB = 2/3 BN và GC = 2/3 CP, nên GB + GC = 2/3 (BN + CP); từ đó tìm BN + CP.",
    "explanation": "Bước 1: G là trọng tâm nên GB = 2/3 BN và GC = 2/3 CP. Cộng hai đẳng thức: GB + GC = 2/3 (BN + CP).\nBước 2: Thay GB + GC = 28: 2/3 (BN + CP) = 28, suy ra BN + CP = 28 : 2/3 = 28 · 3/2.\nBước 3: BN + CP = 42 (cm).\nKiểm tra: 2/3 · 42 = 28 cm đúng bằng GB + GC; chẳng hạn BN = 18 cm và CP = 24 cm cho GB = 12, GC = 16, tổng 28 cm.\nLỗi thường gặp: nhân với 2/3 thay vì chia (28 · 2/3 không phải số nguyên); lấy 1/3 làm tỉ số (28 · 3 = 84 hoặc 28 : 3); nhân đôi 28 thành 56.\nĐáp số: 42"
  },
  {
    "id": "M7X_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tam giác cân và các đường đặc biệt",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC cân tại A. Gọi AD là đường phân giác của ∠BAC (D thuộc BC). Xét các khẳng định sau:",
    "options": [
      "AD là đường cao của tam giác ABC",
      "AD là đường trung trực của cạnh AB",
      "Giao điểm ba đường trung trực của tam giác ABC nằm trên đường thẳng AD",
      "Với mọi tam giác cân tại A, giao điểm I của ba đường phân giác luôn thoả IA = IB = IC"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhớ: trong tam giác cân, đường phân giác từ đỉnh còn là đường cao, trung tuyến và trung trực của cạnh đáy.",
    "explanation": "Bước 1: Kiến thức nền: trong tam giác cân tại A, đường phân giác xuất phát từ A đồng thời là đường cao, đường trung tuyến và đường trung trực của cạnh đáy BC; đường trung trực của một cạnh phải đi qua trung điểm và vuông góc với cạnh đó.\nBước 2: Ý a) ĐÚNG vì AD là phân giác của góc ở đỉnh tam giác cân nên AD ⊥ BC, tức là đường cao.\nÝ b) SAI vì AD đi qua đỉnh A chứ không đi qua trung điểm của AB, nên không là trung trực của AB; AD chỉ là trung trực của cạnh BC.\nÝ c) ĐÚNG vì AD là trung trực của BC, mà giao điểm ba trung trực nằm trên mỗi đường trung trực, nên nằm trên AD.\nÝ d) SAI vì giao điểm ba phân giác cách đều ba CẠNH; IA = IB = IC chỉ đúng khi tam giác là tam giác đều.\nMẹo: Tam giác cân tại A thì các đường đặc biệt xuất phát từ A trùng nhau."
  },
  {
    "id": "M7X_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Khoảng cách từ giao điểm ba đường phân giác đến các cạnh",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho tam giác ABC vuông tại A có AB = 5 cm, AC = 12 cm, BC = 13 cm. Gọi I là giao điểm của ba đường phân giác. Khoảng cách từ I đến mỗi cạnh của tam giác bằng bao nhiêu cm? (Gợi ý: nối I với ba đỉnh để chia tam giác ABC thành ba tam giác nhỏ.)",
    "answer": "2",
    "hint": "Ba tam giác IAB, IBC, ICA có chung chiều cao bằng khoảng cách cần tìm; so sánh tổng diện tích của chúng với diện tích tam giác ABC.",
    "explanation": "Bước 1: Gọi khoảng cách từ I đến mỗi cạnh là r (I cách đều ba cạnh vì I là giao điểm ba đường phân giác). Tam giác ABC vuông tại A nên diện tích S = 1/2 · AB · AC = 1/2 · 5 · 12 = 30 cm².\nBước 2: Nối I với A, B, C ta chia tam giác ABC thành ba tam giác IAB, IBC, ICA có chiều cao cùng bằng r. Khi đó S = 1/2·r·AB + 1/2·r·BC + 1/2·r·CA = 1/2·r·(5 + 13 + 12) = 15r.\nBước 3: Từ 15r = 30 suy ra r = 2 cm.\nKiểm tra: thay r = 2 vào: 15 · 2 = 30 = diện tích tam giác ABC (đúng).\nLỗi thường gặp: quên nhân 1/2 khi tính diện tích hoặc khi chia, dẫn đến r = 1; hoặc lấy r bằng nửa cạnh ngắn nhất.\nĐáp số: 2"
  },
  {
    "id": "M7X_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích và diện tích hình hộp chữ nhật",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một chiếc hộp hình hộp chữ nhật có chiều dài 6 dm, chiều rộng 4 dm, chiều cao 3 dm. Xét các khẳng định sau:",
    "options": [
      "Thể tích của hộp là 72 dm³",
      "Diện tích xung quanh của hộp là 72 dm²",
      "Diện tích toàn phần của hộp là 108 dm²",
      "Thể tích của hộp lớn hơn thể tích của hình lập phương cạnh 5 dm"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính lần lượt V, S_xq, S_tp của hộp rồi so sánh với thể tích 5³ của hình lập phương.",
    "explanation": "Bước 1: Kiến thức nền: V = dài × rộng × cao; S_xq = 2(dài + rộng) × cao; S_tp = S_xq + 2 × diện tích đáy. Ở đây dài 6 dm, rộng 4 dm, cao 3 dm.\nBước 2: Ý a) ĐÚNG vì V = 6 · 4 · 3 = 72 dm³.\nÝ b) SAI vì S_xq = 2(6 + 4)·3 = 60 dm², không phải 72 dm² (72 là số đo thể tích, khác đơn vị).\nÝ c) ĐÚNG vì S_tp = 60 + 2 · (6 · 4) = 60 + 48 = 108 dm².\nÝ d) SAI vì hình lập phương cạnh 5 dm có thể tích 5³ = 125 dm³, lớn hơn 72 dm³; vậy thể tích hộp nhỏ hơn chứ không lớn hơn.\nMẹo: Luôn kiểm tra đơn vị: dm² cho diện tích, dm³ cho thể tích."
  },
  {
    "id": "M7X_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích tôn làm thùng không nắp",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "type": "short",
    "question": "Người ta làm một chiếc thùng tôn không nắp có dạng hình hộp chữ nhật với đáy kích thước 0,6 m × 0,5 m và chiều cao 0,4 m (bỏ qua phần mép gấp). Diện tích tôn tối thiểu cần dùng là bao nhiêu m²?",
    "answer": "1,18",
    "hint": "Thùng không nắp gồm một mặt đáy và bốn mặt bên; cộng diện tích đáy với diện tích xung quanh.",
    "explanation": "Bước 1: Thùng không nắp gồm 1 đáy và 4 mặt bên, nên diện tích tôn = S_đáy + S_xq. Kích thước đáy 0,6 m × 0,5 m, cao 0,4 m.\nBước 2: S_đáy = 0,6 · 0,5 = 0,3 m². S_xq = 2(0,6 + 0,5) · 0,4 = 2 · 1,1 · 0,4 = 0,88 m².\nBước 3: Diện tích tôn = 0,3 + 0,88 = 1,18 m².\nKiểm tra: hai mặt bên 0,6 × 0,4: 2 · 0,24 = 0,48; hai mặt bên 0,5 × 0,4: 2 · 0,2 = 0,4; cộng đáy: 0,48 + 0,4 + 0,3 = 1,18 (khớp).\nLỗi thường gặp: tính diện tích toàn phần (có nắp) 0,88 + 0,6 = 1,48 m²; hoặc chỉ tính diện tích xung quanh 0,88 m².\nĐáp số: 1,18"
  },
  {
    "id": "M7X_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Tính các đại lượng của lăng trụ đứng đáy tam giác vuông",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một hình lăng trụ đứng có đáy là tam giác vuông với các cạnh 9 cm, 12 cm, 15 cm (hai cạnh góc vuông là 9 cm và 12 cm). Chiều cao của lăng trụ là 5 cm. Xét các khẳng định sau:",
    "options": [
      "Diện tích đáy của lăng trụ là 54 cm²",
      "Thể tích của lăng trụ là 270 cm³",
      "Diện tích xung quanh của lăng trụ là 270 cm²",
      "Diện tích toàn phần của lăng trụ là 234 cm²"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính theo thứ tự: diện tích đáy, thể tích, diện tích xung quanh rồi diện tích toàn phần.",
    "explanation": "Bước 1: Kiến thức nền: S_đáy của tam giác vuông bằng nửa tích hai cạnh góc vuông; V = S_đáy · h; S_xq = chu vi đáy · h; S_tp = S_xq + 2·S_đáy. Đáy có ba cạnh 9 cm, 12 cm, 15 cm; h = 5 cm.\nBước 2: Ý a) ĐÚNG vì S_đáy = 1/2 · 9 · 12 = 54 cm².\nÝ b) ĐÚNG vì V = 54 · 5 = 270 cm³.\nÝ c) SAI vì S_xq = (9 + 12 + 15)·5 = 36 · 5 = 180 cm²; con số 270 là thể tích, không phải diện tích xung quanh.\nÝ d) SAI vì S_tp = 180 + 2·54 = 288 cm²; con số 234 = 180 + 54 chỉ cộng thêm một đáy.\nMẹo: Tính theo thứ tự S_đáy, V, S_xq, S_tp để tránh nhầm lẫn."
  },
  {
    "id": "M7X_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích đất đào rãnh có mặt cắt hình thang",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "type": "short",
    "question": "Một rãnh thoát nước dài 12 m có mặt cắt ngang là hình thang với đáy lớn 1,2 m, đáy nhỏ 0,8 m và chiều sâu 0,5 m (rãnh là hình lăng trụ đứng nằm ngang). Thể tích đất cần đào để làm rãnh là bao nhiêu m³?",
    "answer": "6",
    "hint": "Mặt cắt ngang hình thang là đáy của lăng trụ, còn chiều dài rãnh là chiều cao lăng trụ.",
    "explanation": "Bước 1: Rãnh là một lăng trụ đứng nằm ngang: đáy (mặt cắt ngang) là hình thang, chiều cao lăng trụ chính là chiều dài rãnh 12 m. Công thức V = S_đáy · h.\nBước 2: S_đáy = (1,2 + 0,8)·0,5 : 2 = 2 · 0,5 : 2 = 0,5 m². V = 0,5 · 12 = 6 m³.\nBước 3: Thể tích đất cần đào là 6 m³.\nKiểm tra: trung bình cộng hai đáy là 1 m; 1 · 0,5 · 12 = 6 m³ (khớp).\nLỗi thường gặp: quên chia 2 trong diện tích hình thang nên được 12 m³; chỉ lấy đáy lớn 1,2 · 0,5 · 12 = 7,2 m³.\nĐáp số: 6"
  },
  {
    "id": "M7X_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất lấy bi trong hộp có ba màu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một hộp có 10 viên bi cùng kích thước gồm 3 bi đỏ, 2 bi xanh và 5 bi vàng. Lấy ngẫu nhiên một viên bi. Xét các khẳng định sau:",
    "options": [
      "Xác suất lấy được bi đỏ là 3/10",
      "Xác suất lấy được bi xanh là 2/5",
      "Xác suất lấy được viên bi không phải màu vàng là 1/2",
      "Nếu bỏ thêm 5 bi đỏ vào hộp thì xác suất lấy được bi đỏ bằng 1/2"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Xác suất bằng số bi thuận lợi chia tổng số bi; sau khi thêm bi nhớ cập nhật cả tử và mẫu.",
    "explanation": "Bước 1: Kiến thức nền: các viên bi cùng kích thước nên có 10 kết quả đồng khả năng; xác suất của một biến cố bằng số kết quả thuận lợi chia cho 10.\nBước 2: Ý a) ĐÚNG vì có 3 bi đỏ nên P = 3/10.\nÝ b) SAI vì có 2 bi xanh nên P = 2/10 = 1/5, không phải 2/5 (nhầm mẫu số là 5).\nÝ c) ĐÚNG vì số bi không phải màu vàng là 3 + 2 = 5 nên P = 5/10 = 1/2.\nÝ d) SAI vì thêm 5 bi đỏ thì có 8 bi đỏ trên tổng 15 bi, P = 8/15, khác 1/2.\nMẹo: Khi thêm bi phải cập nhật cả tử số lẫn mẫu số."
  },
  {
    "id": "M7X_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất rút thẻ ghi số nguyên tố",
    "category": "statistics_probability",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong một hộp có 25 tấm thẻ được đánh số từ 1 đến 25. Rút ngẫu nhiên một tấm thẻ. Xác suất của biến cố 'Thẻ rút được ghi số nguyên tố' bằng bao nhiêu? (Viết kết quả dưới dạng số thập phân.)",
    "answer": "0,36",
    "hint": "Liệt kê tất cả số nguyên tố từ 1 đến 25 (lưu ý số 1) rồi chia cho 25.",
    "explanation": "Bước 1: Có 25 thẻ đánh số từ 1 đến 25, mỗi thẻ có cùng khả năng được rút nên có 25 kết quả đồng khả năng.\nBước 2: Các số nguyên tố từ 1 đến 25 là 2, 3, 5, 7, 11, 13, 17, 19, 23: có 9 số (số 1 không là số nguyên tố).\nBước 3: P = 9/25 = 36/100 = 0,36.\nKiểm tra: 0,36 · 25 = 9 (khớp với số thẻ thuận lợi).\nLỗi thường gặp: coi 1 là số nguyên tố nên đếm 10 số (10/25 = 0,4); bỏ sót một số như 2 hoặc 23 nên đếm 8 số (0,32).\nĐáp số: 0,36"
  },
  {
    "id": "M7X_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ góc và cạnh, giao điểm các đường phân giác",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có ∠A = 50° và ∠B = 60°. Gọi I là giao điểm ba đường phân giác của tam giác. Xét các khẳng định sau:",
    "options": [
      "Số đo ∠C bằng 70°",
      "Cạnh BC là cạnh ngắn nhất của tam giác",
      "Cạnh AC dài hơn cạnh AB",
      "Số đo ∠BIC bằng 130°"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính ∠C trước; cạnh đối diện với góc lớn hơn thì lớn hơn; ∠IBC + ∠ICB bằng nửa tổng ∠B + ∠C.",
    "explanation": "Bước 1: Kiến thức nền: tổng ba góc trong tam giác bằng 180°; trong một tam giác, cạnh đối diện với góc lớn hơn thì lớn hơn; I là giao điểm ba đường phân giác nên BI, CI chia đôi ∠B và ∠C, do đó ∠BIC = 180° − (∠B + ∠C) : 2.\nBước 2: Ý a) ĐÚNG vì ∠C = 180° − 50° − 60° = 70°.\nÝ b) ĐÚNG vì ∠A = 50° là góc nhỏ nhất (so với 60° và 70°) nên cạnh đối diện BC là cạnh ngắn nhất.\nÝ c) SAI vì AC đối diện ∠B = 60°, AB đối diện ∠C = 70° mà 60° < 70° nên AC < AB (AC ngắn hơn AB).\nÝ d) SAI vì ∠BIC = 180° − (60° + 70°) : 2 = 180° − 65° = 115°, không phải 130° (130° chỉ là ∠B + ∠C, chưa chia đôi).\nMẹo: Cạnh nào đối diện với góc nào thì xét theo cạnh đối diện chứ không theo cạnh kề."
  },
  {
    "id": "M7X_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Dãy tỉ số bằng nhau",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho các số a, b, c thoả mãn a/2 = b/3 = c/5 và a + b + c = 60. Giá trị của c bằng bao nhiêu?",
    "answer": "30",
    "hint": "Đặt giá trị chung của ba tỉ số là k, biểu diễn a, b, c theo k rồi dùng điều kiện tổng bằng 60.",
    "explanation": "Bước 1: Đặt a/2 = b/3 = c/5 = k thì a = 2k, b = 3k, c = 5k.\nBước 2: a + b + c = 2k + 3k + 5k = 10k = 60 nên k = 6.\nBước 3: c = 5k = 5 · 6 = 30.\nKiểm tra: a = 12, b = 18, c = 30; a + b + c = 60 (đúng đề) và 12/2 = 18/3 = 30/5 = 6 (khớp).\nLỗi thường gặp: lấy 60 : 5 = 12 hoặc 60 : 3 = 20 vì chia thẳng tổng cho một tỉ số; quên nhân với k nên chọn c = 5.\nĐáp số: 30"
  }
];
