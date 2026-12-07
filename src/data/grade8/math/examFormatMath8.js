// Toán 8 - Bài tập dạng Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn. Mỗi tuần: 1 câu đúng/sai + 1 câu trả lời ngắn.
// Tệp được sinh từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_MATH8 = [
  {
    "id": "M8X_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thu gọn đa thức và tính giá trị",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức P = 5x^2y - 3xy^2 - 2x^2y + 3xy^2 + xy - 4. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "Sau khi thu gọn, P = 3x^2y + xy - 4.",
      "Đa thức P sau khi thu gọn có bậc 4.",
      "Hạng tử tự do của P sau khi thu gọn là -4.",
      "Giá trị của P tại x = 1 và y = -1 bằng -6."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Gom nhóm các hạng tử đồng dạng trước, chú ý hai hạng tử chứa xy^2 có thể triệt tiêu nhau.",
    "explanation": "Bước 1: Kiến thức nền: thu gọn đa thức là cộng các hạng tử đồng dạng; bậc của đa thức là bậc cao nhất của các hạng tử sau khi thu gọn.\nBước 2: Thu gọn: 5x^2y - 2x^2y = 3x^2y; -3xy^2 + 3xy^2 = 0; còn lại xy và -4. Vậy P = 3x^2y + xy - 4.\nÝ a) ĐÚNG vì kết quả thu gọn đúng là 3x^2y + xy - 4.\nÝ b) SAI vì hạng tử 3x^2y có bậc 2 + 1 = 3, các hạng tử khác có bậc thấp hơn nên P có bậc 3, không phải 4.\nÝ c) ĐÚNG vì hạng tử không chứa biến trong dạng thu gọn là -4.\nÝ d) SAI vì thay x = 1, y = -1: 3·1·(-1) + 1·(-1) - 4 = -3 - 1 - 4 = -8, không phải -6.\nMẹo: kiểm tra bằng cách thay x = 1, y = 1 vào cả dạng chưa thu gọn lẫn dạng thu gọn, hai kết quả phải bằng nhau."
  },
  {
    "id": "M8X_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thu gọn rồi tính giá trị đa thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho B = 2x^2y + 3xy^2 - x^2y - xy^2 + 2xy. Thu gọn B rồi tính giá trị của B tại x = 2 và y = -1 (kết quả là một số nguyên).",
    "answer": "-4",
    "hint": "Thu gọn B thành x^2y + 2xy^2 + 2xy trước, sau đó mới thay x = 2, y = -1.",
    "explanation": "Bước 1: Thu gọn: 2x^2y - x^2y = x^2y; 3xy^2 - xy^2 = 2xy^2; hạng tử 2xy giữ nguyên. Vậy B = x^2y + 2xy^2 + 2xy.\nBước 2: Thay x = 2, y = -1: x^2y = 4·(-1) = -4; 2xy^2 = 2·2·(-1)^2 = 4; 2xy = 2·2·(-1) = -4.\nBước 3: Cộng: -4 + 4 + (-4) = -4.\nKiểm tra: thay trực tiếp vào đa thức ban đầu: 2·4·(-1) + 3·2·1 - 4·(-1) - 2·1 + 2·2·(-1) = -8 + 6 + 4 - 2 - 4 = -4, khớp.\nLỗi thường gặp: coi (-1)^2 = -1 nên hạng tử 2xy^2 thành -4 (tổng -8); làm sai dấu của 2xy.\nĐáp số: -4"
  },
  {
    "id": "M8X_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cộng, trừ hai đa thức nhiều biến",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho A = x^2 - 3xy + 2y^2 và B = 2x^2 + xy - y^2. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "A + B = 3x^2 - 2xy + y^2.",
      "A - B = x^2 - 4xy + 3y^2.",
      "Đa thức A + B có bậc 3.",
      "Tổng các hệ số của A - B bằng -2."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính riêng A + B và A - B, chú ý đổi dấu mọi hạng tử của B khi trừ.",
    "explanation": "Bước 1: Kiến thức nền: cộng hai đa thức thì bỏ ngoặc giữ nguyên dấu; trừ hai đa thức thì đổi dấu mọi hạng tử của đa thức bị trừ rồi cộng các hạng tử đồng dạng.\nBước 2: Tính A + B: x^2: 1 + 2 = 3; xy: -3 + 1 = -2; y^2: 2 + (-1) = 1 nên A + B = 3x^2 - 2xy + y^2. Tính A - B: x^2: 1 - 2 = -1; xy: -3 - 1 = -4; y^2: 2 + 1 = 3 nên A - B = -x^2 - 4xy + 3y^2.\nÝ a) ĐÚNG vì kết quả A + B tính được khớp với biểu thức đã cho.\nÝ b) SAI vì hệ số của x^2 là 1 - 2 = -1 chứ không phải 1; đúng phải là -x^2 - 4xy + 3y^2.\nÝ c) SAI vì các hạng tử của A + B đều có bậc 2 nên A + B có bậc 2, không phải 3.\nÝ d) ĐÚNG vì tổng hệ số của A - B là -1 + (-4) + 3 = -2.\nMẹo: tổng các hệ số của một đa thức chính là giá trị của nó khi thay mọi biến bằng 1."
  },
  {
    "id": "M8X_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chu vi tam giác có các cạnh là đa thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Một tam giác có ba cạnh lần lượt là (2x + y) cm, (3x - y + 2) cm và (x + 2y - 1) cm. Tính chu vi tam giác (cm) khi x = 4 và y = 3.",
    "answer": "31",
    "hint": "Chu vi bằng tổng ba cạnh: cộng ba đa thức trước, thu gọn rồi thay x = 4, y = 3.",
    "explanation": "Bước 1: Chu vi tam giác bằng tổng ba cạnh: (2x + y) + (3x - y + 2) + (x + 2y - 1).\nBước 2: Cộng các hạng tử đồng dạng: x: 2 + 3 + 1 = 6; y: 1 - 1 + 2 = 2; hằng số: 2 - 1 = 1. Vậy chu vi = 6x + 2y + 1.\nBước 3: Thay x = 4, y = 3: 6·4 + 2·3 + 1 = 24 + 6 + 1 = 31 (cm).\nKiểm tra: ba cạnh khi x = 4, y = 3 là 11 cm, 12 - 3 + 2 = 11 cm và 4 + 6 - 1 = 9 cm; tổng 11 + 11 + 9 = 31, khớp.\nLỗi thường gặp: bỏ sót hằng số 2 và -1; cộng sai hệ số của y thành 1 - 1 - 2 = -2 hoặc 1 + 1 + 2 = 4.\nĐáp số: 31"
  },
  {
    "id": "M8X_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa phép nhân đa thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho B = 2x(x^2 - 3x + 1) - (x - 1)(2x^2 - x). Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "2x(x^2 - 3x + 1) = 2x^3 - 6x^2 + 2x.",
      "(x - 1)(2x^2 - x) = 2x^3 - x^2 + x.",
      "Sau khi rút gọn, B = -3x^2 + x.",
      "Đa thức B sau khi rút gọn có bậc 3."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Khai triển hai tích riêng rẽ, sau đó trừ hai kết quả và để ý hạng tử bậc ba có triệt tiêu không.",
    "explanation": "Bước 1: Kiến thức nền: nhân đơn thức với đa thức bằng tính chất phân phối; nhân hai đa thức bằng cách nhân từng hạng tử với từng hạng tử rồi thu gọn.\nBước 2: Khai triển: 2x(x^2 - 3x + 1) = 2x^3 - 6x^2 + 2x; (x - 1)(2x^2 - x) = 2x^3 - x^2 - 2x^2 + x = 2x^3 - 3x^2 + x. Do đó B = (2x^3 - 6x^2 + 2x) - (2x^3 - 3x^2 + x) = -3x^2 + x.\nÝ a) ĐÚNG vì nhân 2x lần lượt với x^2, -3x, 1 cho đúng ba hạng tử trên.\nÝ b) SAI vì hai hạng tử -x^2 và -2x^2 phải cộng lại thành -3x^2; đúng là 2x^3 - 3x^2 + x.\nÝ c) ĐÚNG vì hai hạng tử bậc ba triệt tiêu, còn -6x^2 + 3x^2 = -3x^2 và 2x - x = x.\nÝ d) SAI vì sau khi thu gọn, bậc cao nhất là 2 (hạng tử -3x^2), nên B có bậc 2.\nMẹo: kiểm tra bằng cách thay x = 2 vào đề và vào kết quả rút gọn; cả hai cùng cho -10."
  },
  {
    "id": "M8X_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn rồi tính giá trị biểu thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức C = (2x - 1)(x + 3) - 2x(x + 2) tại x = 7 (kết quả là một số nguyên).",
    "answer": "4",
    "hint": "Rút gọn C trước (hạng tử x^2 sẽ triệt tiêu) rồi mới thay x = 7 để tính cho gọn.",
    "explanation": "Bước 1: Khai triển: (2x - 1)(x + 3) = 2x^2 + 6x - x - 3 = 2x^2 + 5x - 3; 2x(x + 2) = 2x^2 + 4x.\nBước 2: Trừ: C = (2x^2 + 5x - 3) - (2x^2 + 4x) = 5x - 4x - 3 = x - 3.\nBước 3: Thay x = 7: C = 7 - 3 = 4.\nKiểm tra: thay trực tiếp x = 7 vào đề: (14 - 1)(10) - 14·9 = 130 - 126 = 4, khớp.\nLỗi thường gặp: quên đổi dấu khi trừ cả đa thức; cộng -x - 3 sai thành x + 3 (cho 10); quên hạng tử -3 nên chỉ được 7.\nĐáp số: 4"
  },
  {
    "id": "M8X_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chia đa thức cho đơn thức và tính chia hết",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức A = 8x^3y^2 - 12x^2y^3 + 4x^2y^2 và đơn thức B = 4x^2y. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "Đa thức A chia hết cho đơn thức B.",
      "Thương của phép chia A cho B là 2xy - 3y^2 + 1.",
      "Đơn thức 5xy^2 chia hết cho đơn thức B.",
      "Giá trị của A : B tại x = 1 và y = 2 bằng -6."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Chia từng hạng tử của A cho 4x^2y; một hạng tử cuối chỉ còn y chứ không phải 1.",
    "explanation": "Bước 1: Kiến thức nền: đa thức A chia hết cho đơn thức B khi mọi hạng tử của A chia hết cho B; khi đó A : B bằng tổng các thương của từng hạng tử.\nBước 2: Chia từng hạng tử: 8x^3y^2 : 4x^2y = 2xy; -12x^2y^3 : 4x^2y = -3y^2; 4x^2y^2 : 4x^2y = y. Vậy A : B = 2xy - 3y^2 + y.\nÝ a) ĐÚNG vì cả ba hạng tử của A đều chia hết cho 4x^2y (số mũ của x đều ≥ 2, số mũ của y đều ≥ 1).\nÝ b) SAI vì hạng tử cuối 4x^2y^2 : 4x^2y bằng y chứ không bằng 1; đúng là 2xy - 3y^2 + y.\nÝ c) SAI vì 5xy^2 có x với số mũ 1, nhỏ hơn số mũ 2 của x trong B, nên không chia hết.\nÝ d) ĐÚNG vì thay x = 1, y = 2 vào 2xy - 3y^2 + y: 2·2 - 3·4 + 2 = 4 - 12 + 2 = -6.\nMẹo: kiểm tra điều kiện chia hết cho từng biến, rồi mới chia."
  },
  {
    "id": "M8X_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chiều dài hình chữ nhật khi biết diện tích và chiều rộng",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Một hình chữ nhật có diện tích (24x^3y - 18x^2y^2) cm^2 và chiều rộng 6xy cm. Tính chiều dài của hình chữ nhật (cm) khi x = 3 và y = 2.",
    "answer": "18",
    "hint": "Chiều dài = diện tích : chiều rộng; rút gọn bằng phép chia đa thức cho đơn thức rồi thay x = 3, y = 2.",
    "explanation": "Bước 1: Chiều dài = diện tích : chiều rộng = (24x^3y - 18x^2y^2) : 6xy.\nBước 2: Chia từng hạng tử: 24x^3y : 6xy = 4x^2; 18x^2y^2 : 6xy = 3xy. Vậy chiều dài = 4x^2 - 3xy (cm).\nBước 3: Thay x = 3, y = 2: 4·3^2 - 3·3·2 = 36 - 18 = 18 (cm).\nKiểm tra: diện tích = 24·27·2 - 18·9·4 = 1296 - 648 = 648 cm^2; chiều rộng = 6·3·2 = 36 cm; 648 : 36 = 18 cm, khớp.\nLỗi thường gặp: chia x^3 : x thành x^3 hoặc x (quên trừ mũ); nhầm dấu của hạng tử thứ hai; quên bình phương x = 3 thành 9.\nĐáp số: 18"
  },
  {
    "id": "M8X_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khai triển bình phương của tổng và hiệu",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho biểu thức M = (2x + 3)^2 - (2x - 3)^2. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "(2x + 3)^2 = 4x^2 + 12x + 9.",
      "(2x - 3)^2 = 4x^2 - 6x + 9.",
      "Sau khi rút gọn, M = 24x.",
      "Tại x = 2, giá trị của M bằng 24."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Khai triển từng bình phương bằng hằng đẳng thức, chú ý số hạng giữa là 2AB với A = 2x, B = 3.",
    "explanation": "Bước 1: Kiến thức nền: (A + B)^2 = A^2 + 2AB + B^2 và (A - B)^2 = A^2 - 2AB + B^2. Với A = 2x và B = 3 ta có 2AB = 2·2x·3 = 12x.\nBước 2: Khai triển (2x + 3)^2 = 4x^2 + 12x + 9 và (2x - 3)^2 = 4x^2 - 12x + 9. Do đó M = (4x^2 + 12x + 9) - (4x^2 - 12x + 9) = 24x.\nÝ a) ĐÚNG vì A^2 = 4x^2, 2AB = 12x, B^2 = 9.\nÝ b) SAI vì số hạng giữa phải là -12x chứ không phải -6x (cần nhân đôi tích 2x·3 = 6x).\nÝ c) ĐÚNG vì hiệu hai khai triển có 4x^2 - 4x^2 = 0; 12x + 12x = 24x; 9 - 9 = 0.\nÝ d) SAI vì thay x = 2: M = 24·2 = 48; kiểm tra bằng đề: 7^2 - 1^2 = 49 - 1 = 48, không phải 24.\nMẹo: kiểm tra bằng một giá trị cụ thể của x để phát hiện sai số hạng giữa."
  },
  {
    "id": "M8X_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính giá trị biểu thức bằng hằng đẳng thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức x^2 - 14x + 49 tại x = 57 (kết quả là một số nguyên).",
    "answer": "2500",
    "hint": "Nhận ra x^2 - 14x + 49 = (x - 7)^2 rồi thay x = 57 để tính cho nhanh.",
    "explanation": "Bước 1: Nhận dạng: x^2 - 14x + 49 có x^2, 49 = 7^2 và số hạng giữa -14x = -2·x·7 nên đây là bình phương của một hiệu: x^2 - 14x + 49 = (x - 7)^2.\nBước 2: Thay x = 57: (57 - 7)^2 = 50^2.\nBước 3: 50^2 = 2500.\nKiểm tra: tính trực tiếp 57^2 - 14·57 + 49 = 3249 - 798 + 49 = 2500, khớp.\nLỗi thường gặp: nhận dạng thành (x + 7)^2 nên tính 64^2 = 4096; chỉ lấy 57 - 7 = 50 mà quên bình phương; hoặc khai triển rồi tính nhầm số lớn.\nĐáp số: 2500"
  },
  {
    "id": "M8X_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Lập phương của một tổng và một hiệu",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho biểu thức N = (x + 2)^3 - (x - 2)^3. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "(x + 2)^3 = x^3 + 6x^2 + 12x + 8.",
      "(x - 2)^3 = x^3 - 6x^2 + 12x + 8.",
      "Sau khi rút gọn, N = 12x^2 + 16.",
      "Tại x = 0, giá trị của N bằng 0."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Khai triển hai lập phương bằng hằng đẳng thức rồi trừ; để ý dấu của số hạng cuối trong (x - 2)^3.",
    "explanation": "Bước 1: Kiến thức nền: (A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3 và (A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3. Với A = x, B = 2: 3A^2B = 6x^2, 3AB^2 = 12x, B^3 = 8.\nBước 2: (x + 2)^3 = x^3 + 6x^2 + 12x + 8 và (x - 2)^3 = x^3 - 6x^2 + 12x - 8. Hiệu: N = 12x^2 + 16.\nÝ a) ĐÚNG vì các hệ số 6, 12, 8 tính đúng theo công thức.\nÝ b) SAI vì số hạng cuối của lập phương một hiệu là -B^3 = -8 chứ không phải +8.\nÝ c) ĐÚNG vì x^3 - x^3 = 0; 6x^2 + 6x^2 = 12x^2; 12x - 12x = 0; 8 + 8 = 16.\nÝ d) SAI vì tại x = 0: N = 12·0 + 16 = 16; kiểm tra: 2^3 - (-2)^3 = 8 + 8 = 16, không phải 0.\nMẹo: lập phương của một hiệu có dấu luân phiên +, -, +, -."
  },
  {
    "id": "M8X_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính nhanh hiệu hai bình phương",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức 2026^2 - 2025^2 (kết quả là một số nguyên).",
    "answer": "4051",
    "hint": "Dùng hiệu hai bình phương A^2 - B^2 = (A - B)(A + B) với A = 2026 và B = 2025.",
    "explanation": "Bước 1: Dùng hằng đẳng thức hiệu hai bình phương: A^2 - B^2 = (A - B)(A + B), ở đây A = 2026, B = 2025.\nBước 2: A - B = 2026 - 2025 = 1; A + B = 2026 + 2025 = 4051.\nBước 3: Kết quả là 1 · 4051 = 4051.\nKiểm tra: hai số nguyên liên tiếp n + 1 và n có hiệu bình phương bằng (n + 1) + n = 2n + 1 = 2·2025 + 1 = 4051, khớp.\nLỗi thường gặp: bình phương từng số rồi trừ nên rất dễ tính nhầm; nhân thay vì cộng hai số trong thừa số thứ hai.\nĐáp số: 4051"
  },
  {
    "id": "M8X_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng và hiệu hai lập phương",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho biểu thức P = (x - 3)(x^2 + 3x + 9) - (x + 1)(x^2 - x + 1). Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "(x - 3)(x^2 + 3x + 9) = x^3 - 27.",
      "(x + 1)(x^2 - x + 1) = x^3 - 1.",
      "Sau khi rút gọn, P = -28.",
      "Giá trị của P phụ thuộc vào giá trị của x."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Nhận ra mỗi tích là một hằng đẳng thức (hiệu hoặc tổng hai lập phương), chú ý dấu của kết quả.",
    "explanation": "Bước 1: Kiến thức nền: (A - B)(A^2 + AB + B^2) = A^3 - B^3 và (A + B)(A^2 - AB + B^2) = A^3 + B^3.\nBước 2: Tích thứ nhất có A = x, B = 3 nên bằng x^3 - 27. Tích thứ hai có A = x, B = 1 nên bằng x^3 + 1. Do đó P = (x^3 - 27) - (x^3 + 1) = -27 - 1 = -28.\nÝ a) ĐÚNG vì A^3 - B^3 = x^3 - 3^3 = x^3 - 27.\nÝ b) SAI vì (x + 1)(x^2 - x + 1) là tổng hai lập phương, bằng x^3 + 1 chứ không phải x^3 - 1.\nÝ c) ĐÚNG vì x^3 triệt tiêu và -27 - 1 = -28.\nÝ d) SAI vì P luôn bằng -28 với mọi x, không phụ thuộc vào x.\nMẹo: nhận biết dấu của thừa số đầu để chọn đúng hằng đẳng thức tổng hay hiệu."
  },
  {
    "id": "M8X_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tính giá trị biểu thức dùng hằng đẳng thức tổng hai lập phương",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức (x + 4)(x^2 - 4x + 16) - x^3 + 6 tại x = 2026 (kết quả là một số nguyên).",
    "answer": "70",
    "hint": "Rút gọn (x + 4)(x^2 - 4x + 16) bằng hằng đẳng thức trước; kết quả không phụ thuộc vào x.",
    "explanation": "Bước 1: Nhận dạng: (x + 4)(x^2 - 4x + 16) có dạng (A + B)(A^2 - AB + B^2) với A = x, B = 4 nên bằng x^3 + 4^3 = x^3 + 64.\nBước 2: Thay vào biểu thức: (x^3 + 64) - x^3 + 6 = 64 + 6 = 70 (hạng tử x^3 triệt tiêu).\nBước 3: Vì kết quả không chứa x nên tại x = 2026 giá trị vẫn là 70.\nKiểm tra: thử x = 0: (4)(16) - 0 + 6 = 64 + 6 = 70, khớp.\nLỗi thường gặp: cố tính trực tiếp với số 2026 rất lớn nên dễ nhầm; nhầm B^3 = 4^3 thành 16 hoặc 12; quên cộng thêm 6.\nĐáp số: 70"
  },
  {
    "id": "M8X_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phân tích đa thức x^3 - 4x",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức P = x^3 - 4x. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "Đặt nhân tử chung x ta được P = x(x^2 - 4).",
      "Phân tích triệt để ta được P = x(x - 2)^2.",
      "P = 0 chỉ khi x = 2 hoặc x = -2.",
      "Giá trị của P tại x = 3 bằng 15."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Đặt nhân tử chung x rồi dùng hiệu hai bình phương; tích bằng 0 khi có ít nhất một thừa số bằng 0.",
    "explanation": "Bước 1: Kiến thức nền: đặt nhân tử chung rồi dùng A^2 - B^2 = (A - B)(A + B). Tích bằng 0 khi ít nhất một thừa số bằng 0.\nBước 2: P = x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2).\nÝ a) ĐÚNG vì x^3 : x = x^2 và 4x : x = 4, nên P = x(x^2 - 4).\nÝ b) SAI vì x^2 - 4 là hiệu hai bình phương, bằng (x - 2)(x + 2); (x - 2)^2 = x^2 - 4x + 4 khác x^2 - 4.\nÝ c) SAI vì P = x(x - 2)(x + 2) = 0 khi x = 0, x = 2 hoặc x = -2, còn thiếu nghiệm x = 0.\nÝ d) ĐÚNG vì P(3) = 3·(3 - 2)(3 + 2) = 3·1·5 = 15; thay trực tiếp 27 - 12 = 15.\nMẹo: sau khi phân tích thành nhân tử, nghiệm của đa thức là nghiệm của từng thừa số."
  },
  {
    "id": "M8X_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tính giá trị biểu thức sau khi đặt nhân tử chung",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức A = 5x^2y - 5xy^2 tại x = 6 và y = 4 (kết quả là một số nguyên).",
    "answer": "240",
    "hint": "Đặt nhân tử chung 5xy để được A = 5xy(x - y), rồi thay x = 6, y = 4.",
    "explanation": "Bước 1: Đặt nhân tử chung 5xy: 5x^2y - 5xy^2 = 5xy(x - y).\nBước 2: Thay x = 6, y = 4: 5xy = 5·6·4 = 120; x - y = 6 - 4 = 2.\nBước 3: A = 120·2 = 240.\nKiểm tra: tính trực tiếp 5·36·4 - 5·6·16 = 720 - 480 = 240, khớp.\nLỗi thường gặp: nhầm x - y thành x + y = 10 nên được 120·10 = 1200; tính 5xy sai do quên hệ số 5 nên được 24·2 = 48; quên nhân với (x - y) nên dừng ở 120.\nMẹo: đặt nhân tử chung trước giúp các con số nhỏ lại, dễ tính nhẩm và ít sai hơn so với tính từng hạng tử rồi trừ.\nĐáp số: 240"
  },
  {
    "id": "M8X_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Phối hợp nhóm hạng tử và hằng đẳng thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đa thức P = x^2 - 2xy + y^2 - 25. Xét tính đúng sai của các khẳng định sau.",
    "options": [
      "Ba hạng tử đầu của P bằng (x - y)^2.",
      "P = (x - y - 5)(x - y + 5).",
      "P = (x + y - 5)(x + y + 5).",
      "Khi x = 8 và y = 2 thì P = 9."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Nhóm ba hạng tử đầu thành một bình phương rồi viết 25 = 5^2 và dùng hiệu hai bình phương.",
    "explanation": "Bước 1: Kiến thức nền: A^2 - 2AB + B^2 = (A - B)^2 và A^2 - B^2 = (A - B)(A + B).\nBước 2: Nhóm: P = (x^2 - 2xy + y^2) - 25 = (x - y)^2 - 5^2 = (x - y - 5)(x - y + 5).\nÝ a) ĐÚNG vì x^2 - 2xy + y^2 là bình phương của hiệu x - y.\nÝ b) ĐÚNG vì áp dụng hiệu hai bình phương với A = x - y và B = 5.\nÝ c) SAI vì (x + y)^2 = x^2 + 2xy + y^2 có số hạng giữa +2xy, khác với -2xy trong P; đúng phải dùng x - y.\nÝ d) SAI vì thay x = 8, y = 2: P = (8 - 2)^2 - 25 = 36 - 25 = 11, không phải 9.\nMẹo: kiểm tra bằng cách thay số, ví dụ x = 8, y = 2, vào đề và vào dạng đã phân tích."
  },
  {
    "id": "M8X_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tính giá trị đa thức bậc ba sau khi nhóm hạng tử",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của đa thức x^3 - 2x^2 - 9x + 18 tại x = 7 (kết quả là một số nguyên).",
    "answer": "200",
    "hint": "Nhóm hạng tử để phân tích đa thức thành (x - 2)(x^2 - 9) rồi thay x = 7.",
    "explanation": "Bước 1: Nhóm hạng tử: (x^3 - 2x^2) - (9x - 18) = x^2(x - 2) - 9(x - 2) = (x - 2)(x^2 - 9).\nBước 2: Phân tích tiếp x^2 - 9 = (x - 3)(x + 3). Vậy đa thức bằng (x - 2)(x - 3)(x + 3).\nBước 3: Thay x = 7: (7 - 2)(7 - 3)(7 + 3) = 5·4·10 = 200.\nKiểm tra: tính trực tiếp 343 - 98 - 63 + 18 = 200, khớp.\nLỗi thường gặp: nhóm sai nên mất thừa số (x - 2); quên đổi dấu khi đặt dấu trừ trước nhóm (9x - 18); tính sai 5·4·10.\nĐáp số: 200"
  },
  {
    "id": "M8X_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về phân thức (x^2 - 1)/(x^2 - x)",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho phân thức P = (x^2 - 1)/(x^2 - x). Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Điều kiện xác định của P là x ≠ 0 và x ≠ 1.",
      "Với mọi x thỏa điều kiện xác định, P = (x + 1)/x.",
      "Tại x = 1, giá trị của P bằng 2.",
      "Tại x = 2, giá trị của P bằng 2."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Phân tích tử và mẫu thành nhân tử, tìm điều kiện xác định rồi rút gọn trước khi kiểm tra từng ý.",
    "explanation": "Bước 1: Phân tích: tử x^2 - 1 = (x - 1)(x + 1); mẫu x^2 - x = x(x - 1). Phân thức xác định khi mẫu khác 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x(x - 1) ≠ 0 khi x ≠ 0 và x ≠ 1.\nÝ b) ĐÚNG vì chia tử và mẫu cho x - 1 (khác 0) được (x + 1)/x.\nÝ c) SAI vì x = 1 không thỏa điều kiện xác định, phân thức không có giá trị tại x = 1 (không phải bằng 2).\nÝ d) SAI vì tại x = 2, P = (2 + 1)/2 = 3/2 (kiểm tra: (4 - 1)/(4 - 2) = 3/2), không bằng 2.\nMẹo: luôn tìm điều kiện xác định trước; giá trị nào làm mẫu bằng 0 thì phân thức không có giá trị."
  },
  {
    "id": "M8X_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Rút gọn và tính giá trị phân thức",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho A = (x^2 - 6x + 9)/(x^2 - 9). Tính giá trị của A khi x = 9 (viết kết quả dưới dạng số thập phân).",
    "answer": "0,5",
    "hint": "Tử là bình phương của một hiệu, mẫu là hiệu hai bình phương; rút gọn rồi mới thay x = 9.",
    "explanation": "Bước 1: Điều kiện xác định: x^2 - 9 ≠ 0, tức x ≠ 3 và x ≠ -3. Giá trị x = 9 thỏa điều kiện. Phân tích tử: x^2 - 6x + 9 = (x - 3)^2; phân tích mẫu: x^2 - 9 = (x - 3)(x + 3).\nBước 2: Rút gọn cho x - 3 (khác 0): A = (x - 3)/(x + 3).\nBước 3: Thay x = 9: A = (9 - 3)/(9 + 3) = 6/12 = 0,5.\nKiểm tra: thay trực tiếp vào phân thức ban đầu: tử 81 - 54 + 9 = 36, mẫu 81 - 9 = 72, 36/72 = 0,5.\nLỗi thường gặp: viết tử là (x - 3)(x + 3) hoặc quên rút gọn nên tính nhầm; hoặc cho x - 3 = 6 và lấy kết quả là 6.\nĐáp số: 0,5"
  },
  {
    "id": "M8X_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về quy đồng hai phân thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hai phân thức A = 1/(x^2 - 4) và B = 3/(x^2 + 2x). Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Mẫu thức chung đơn giản nhất của A và B là x(x - 2)(x + 2).",
      "Nhân tử phụ của phân thức A là x.",
      "Nhân tử phụ của phân thức B là x + 2.",
      "Có thể chọn x^2 - 4 làm mẫu thức chung của A và B."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Phân tích x^2 - 4 = (x - 2)(x + 2) và x^2 + 2x = x(x + 2), rồi so sánh với mẫu chung.",
    "explanation": "Bước 1: Phân tích các mẫu: x^2 - 4 = (x - 2)(x + 2); x^2 + 2x = x(x + 2). Mẫu thức chung là tích các nhân tử khác nhau: x(x - 2)(x + 2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì các nhân tử là x, x - 2 và x + 2, mỗi nhân tử xuất hiện với số mũ lớn nhất là 1.\nÝ b) ĐÚNG vì mẫu chung chia cho (x - 2)(x + 2) bằng x.\nÝ c) SAI vì mẫu chung chia cho x(x + 2) bằng x - 2, không phải x + 2.\nÝ d) SAI vì x^2 - 4 không chia hết cho x(x + 2) (thiếu nhân tử x), nên không phải mẫu chung của B.\nMẹo: nhân tử phụ là các nhân tử mà mẫu chung có nhưng mẫu đó còn thiếu."
  },
  {
    "id": "M8X_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng các tử thức sau khi quy đồng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Quy đồng hai phân thức 3/(x^2 - 2x) và 2/(x^2 - 4) với mẫu thức chung đơn giản nhất. Gọi T1 và T2 lần lượt là tử thức mới của hai phân thức. Tính T1 + T2 khi x = 3.",
    "answer": "21",
    "hint": "Phân tích hai mẫu, tìm mẫu chung và nhân tử phụ của từng phân thức rồi viết tử thức mới.",
    "explanation": "Bước 1: Phân tích mẫu: x^2 - 2x = x(x - 2); x^2 - 4 = (x - 2)(x + 2). Mẫu chung đơn giản nhất là x(x - 2)(x + 2).\nBước 2: Nhân tử phụ của phân thức thứ nhất là x + 2, nên T1 = 3(x + 2). Nhân tử phụ của phân thức thứ hai là x, nên T2 = 2x.\nBước 3: Thay x = 3: T1 = 3·5 = 15 và T2 = 2·3 = 6, suy ra T1 + T2 = 21.\nKiểm tra: T1 + T2 = 3x + 6 + 2x = 5x + 6, thay x = 3 được 21.\nLỗi thường gặp: dùng nhầm nhân tử phụ (nhân phân thức thứ nhất với x thay vì x + 2) sẽ ra tổng khác; hoặc quên nhân tử với hệ số 3 và 2.\nĐáp số: 21"
  },
  {
    "id": "M8X_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về tổng hai phân thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho P = 3/(x + 1) + 6/(x^2 - 1). Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Mẫu thức chung đơn giản nhất của hai phân thức là x^2 - 1.",
      "Điều kiện xác định của P là x ≠ 1.",
      "Sau khi rút gọn, P = 3/(x - 1).",
      "Tại x = 4 thì P = 1."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Quy đồng với mẫu chung x^2 - 1, cộng tử rồi rút gọn; chú ý mẫu x^2 - 1 bằng 0 khi nào.",
    "explanation": "Bước 1: x^2 - 1 = (x - 1)(x + 1). Quy đồng: 3/(x + 1) = 3(x - 1)/(x^2 - 1). Tổng hai tử: 3(x - 1) + 6 = 3x + 3 = 3(x + 1). Nên P = 3(x + 1)/((x - 1)(x + 1)) = 3/(x - 1).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x^2 - 1 chia hết cho x + 1 và chia hết cho chính nó.\nÝ b) SAI vì phân thức xác định khi x + 1 ≠ 0 và x^2 - 1 ≠ 0, tức x ≠ 1 và x ≠ -1 (không chỉ x ≠ 1).\nÝ c) ĐÚNG vì rút gọn ở trên cho P = 3/(x - 1).\nÝ d) ĐÚNG vì x = 4 thì P = 3/(4 - 1) = 1 (kiểm tra: 3/5 + 6/15 = 3/5 + 2/5 = 1).\nMẹo: điều kiện xác định phải xét theo mọi mẫu của đề bài."
  },
  {
    "id": "M8X_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trừ phân thức rồi tính giá trị",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho A = 2/(x - 3) - 12/(x^2 - 9). Rút gọn A rồi tính giá trị của A khi x = 7 (viết kết quả dưới dạng số thập phân).",
    "answer": "0,2",
    "hint": "Mẫu chung là x^2 - 9; sau khi trừ hai phân thức hãy rút gọn nhân tử x - 3 rồi mới thay x = 7.",
    "explanation": "Bước 1: x^2 - 9 = (x - 3)(x + 3) nên mẫu chung là x^2 - 9 (x ≠ ±3). Quy đồng: 2/(x - 3) = 2(x + 3)/(x^2 - 9).\nBước 2: Trừ hai tử: 2(x + 3) - 12 = 2x + 6 - 12 = 2x - 6 = 2(x - 3). Suy ra A = 2(x - 3)/((x - 3)(x + 3)) = 2/(x + 3).\nBước 3: Thay x = 7: A = 2/10 = 0,2.\nKiểm tra: thay trực tiếp vào đề: 2/4 - 12/40 = 0,5 - 0,3 = 0,2.\nLỗi thường gặp: quên nhân tử với 2 khi quy đồng được 2 + 3 - 12; hoặc rút gọn sai thành 2/(x - 3) cho kết quả 0,5.\nĐáp số: 0,2"
  },
  {
    "id": "M8X_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về tích hai phân thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho A = (x^2 - 1)/x · x^2/(x + 1). Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Điều kiện xác định của A là x ≠ 0 và x ≠ -1.",
      "Với mọi x thỏa điều kiện xác định, A = x(x - 1).",
      "Tại x = -1, giá trị của A bằng 2.",
      "Với mọi x thỏa điều kiện, A : (x - 1) = x - 1."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Rút gọn A bằng cách phân tích x^2 - 1 thành nhân tử và chú ý điều kiện xác định từ các mẫu.",
    "explanation": "Bước 1: Phân tích x^2 - 1 = (x - 1)(x + 1). Ta có A = (x - 1)(x + 1)/x · x^2/(x + 1) = x(x - 1) sau khi rút gọn x và x + 1. Các mẫu x và x + 1 phải khác 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì mẫu x ≠ 0 và x + 1 ≠ 0 (tử x^2 - 1 không ảnh hưởng).\nÝ b) ĐÚNG vì A = x(x - 1) = x^2 - x.\nÝ c) SAI vì x = -1 không thỏa điều kiện xác định nên A không có giá trị, mặc dù biểu thức rút gọn x(x - 1) cho 2.\nÝ d) SAI vì A : (x - 1) = x(x - 1)/(x - 1) = x chứ không phải x - 1 (với x ≠ 1).\nMẹo: giá trị làm mẫu bằng 0 ở dạng ban đầu thì luôn bị loại, kể cả khi rút gọn đi."
  },
  {
    "id": "M8X_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Chia phân thức rồi tính giá trị",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho A = (x^2 - 16)/(x + 1) : (x - 4)/(x^2 + x). Rút gọn A rồi tính giá trị của A khi x = 6.",
    "answer": "60",
    "hint": "Đổi phép chia thành nhân với nghịch đảo, phân tích x^2 - 16 và x^2 + x rồi rút gọn nhân tử chung.",
    "explanation": "Bước 1: Điều kiện: x ≠ -1, x ≠ 0 và x ≠ 4. Đổi chia thành nhân với nghịch đảo: A = (x^2 - 16)/(x + 1) · (x^2 + x)/(x - 4).\nBước 2: Phân tích x^2 - 16 = (x - 4)(x + 4) và x^2 + x = x(x + 1). Rút gọn x - 4 và x + 1 còn A = x(x + 4).\nBước 3: Thay x = 6: A = 6·10 = 60.\nKiểm tra: thay trực tiếp vào đề: (36 - 16)/7 = 20/7 và (6 - 4)/(36 + 6) = 2/42 = 1/21, rồi 20/7 : 1/21 = 20/7 · 21 = 60.\nLỗi thường gặp: quên đảo phân thức chia và nhân thẳng; hoặc rút gọn sai thành x + 4 cho kết quả 10.\nĐáp số: 60"
  },
  {
    "id": "M8X_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về định lí Thalès với số liệu cụ thể",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC, D thuộc AB, E thuộc AC, DE ∥ BC, AD = 3 cm, DB = 5 cm, AE = 4,5 cm. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "AD/AB = AE/AC.",
      "EC = 6 cm.",
      "AC = 12 cm.",
      "AD/DB = EC/AE."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng AD/DB = AE/EC để tìm EC rồi tính AC, sau đó đối chiếu các tỉ số ở từng ý.",
    "explanation": "Bước 1: Vì DE ∥ BC nên AD/DB = AE/EC, thay số: 3/5 = 4,5/EC, nên EC = 4,5·5/3 = 7,5 cm. Khi đó AC = AE + EC = 12 cm, AB = 3 + 5 = 8 cm.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì theo định lí Thalès AD/AB = AE/AC (cùng bằng 3/8 = 4,5/12).\nÝ b) SAI vì EC = 7,5 cm chứ không phải 6 cm.\nÝ c) ĐÚNG vì AC = 4,5 + 7,5 = 12 cm.\nÝ d) SAI vì AD/DB = 3/5 còn EC/AE = 7,5/4,5 = 5/3; hệ thức đúng là AD/DB = AE/EC.\nMẹo: các đoạn ở hai vế phải tương ứng cùng thứ tự."
  },
  {
    "id": "M8X_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính độ dài cạnh AC bằng định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho tam giác ABC, M thuộc AB, N thuộc AC, MN ∥ BC với AM = 5 cm, MB = 7 cm, AN = 6 cm. Tính độ dài cạnh AC (đơn vị cm).",
    "answer": "14,4",
    "hint": "Tìm NC từ AM/MB = AN/NC rồi cộng AN với NC để được AC.",
    "explanation": "Bước 1: Vì MN ∥ BC nên theo định lí Thalès AM/MB = AN/NC, thay số 5/7 = 6/NC.\nBước 2: Nhân chéo: 5·NC = 7·6 = 42, suy ra NC = 42/5 = 8,4 cm.\nBước 3: AC = AN + NC = 6 + 8,4 = 14,4 cm.\nKiểm tra: AB = 12 cm; AM/AB = 5/12 và AN/AC = 6/14,4 = 5/12, hai tỉ số bằng nhau.\nLỗi thường gặp: dừng lại ở NC = 8,4 cm mà quên cộng AN; hoặc đảo tỉ số thành MB/AM cho kết quả sai.\nĐáp số: 14,4"
  },
  {
    "id": "M8X_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về định lí Thalès đảo và hệ quả",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có AB = 12 cm, AC = 18 cm. Lấy M thuộc AB, N thuộc AC sao cho AM = 4 cm, AN = 6 cm. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "AM/AB = AN/AC = 1/3.",
      "MN song song với BC.",
      "Nếu BC = 15 cm thì MN = 5 cm.",
      "Nếu MN = 4 cm thì BC = 8 cm."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "hint": "Tính hai tỉ số AM/AB và AN/AC, dùng định lí đảo để kết luận song song rồi dùng hệ quả cho các ý còn lại.",
    "explanation": "Bước 1: Tính tỉ số: AM/AB = 4/12 = 1/3 và AN/AC = 6/18 = 1/3. Hai tỉ số bằng nhau nên theo định lí Thalès đảo MN ∥ BC, từ đó theo hệ quả MN/BC = 1/3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 4/12 = 6/18 = 1/3.\nÝ b) ĐÚNG vì theo định lí Thalès đảo, hai tỉ số bằng nhau nên MN ∥ BC.\nÝ c) ĐÚNG vì MN/BC = 1/3, nên BC = 15 thì MN = 15/3 = 5 cm.\nÝ d) SAI vì MN/BC = 1/3, nên MN = 4 thì BC = 12 cm (không phải 8 cm).\nMẹo: tỉ số đồng dạng 1/3 nên cạnh đáy lớn gấp 3 lần cạnh nhỏ."
  },
  {
    "id": "M8X_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chu vi tam giác nhỏ nhờ hệ quả Thalès",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho tam giác ABC, D thuộc AB, E thuộc AC, DE ∥ BC, AD = 4 cm, DB = 6 cm. Chu vi tam giác ABC bằng 35 cm. Tính chu vi tam giác ADE (đơn vị cm).",
    "answer": "14",
    "hint": "Tìm tỉ số AD/AB, vì ba cạnh của tam giác ADE tỉ lệ với ba cạnh của tam giác ABC nên chu vi cũng theo tỉ số đó.",
    "explanation": "Bước 1: AB = AD + DB = 4 + 6 = 10 cm, nên AD/AB = 4/10 = 2/5.\nBước 2: Vì DE ∥ BC nên theo hệ quả Thalès AD/AB = AE/AC = DE/BC = 2/5. Cộng các cạnh: (AD + AE + DE)/(AB + AC + BC) = 2/5.\nBước 3: Chu vi tam giác ADE = 35 · 2/5 = 14 cm.\nKiểm tra: 14/35 = 2/5 đúng bằng tỉ số cạnh.\nLỗi thường gặp: tính 35·4/10 nhưng làm tròn sai, hoặc dùng tỉ số 3/5 (DB/AB) cho kết quả 21 cm; hoặc cộng 4 với 35.\nĐáp số: 14"
  },
  {
    "id": "M8X_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về đường phân giác với số liệu cụ thể",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có AB = 12 cm, AC = 18 cm, BC = 20 cm. AD là đường phân giác của góc A (D thuộc BC). Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Tỉ số DB/DC bằng 3/2.",
      "Độ dài DB bằng 8 cm.",
      "Độ dài DC bằng 12 cm.",
      "Nếu AB = AC thì D là trung điểm của BC."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "hint": "Tính DB/DC = AB/AC, chia BC = 20 cm theo tỉ lệ đó rồi kiểm tra từng ý.",
    "explanation": "Bước 1: Vì AD là phân giác nên DB/DC = AB/AC = 12/18 = 2/3. BC = 20 cm được chia thành 2 + 3 = 5 phần, mỗi phần 4 cm, nên DB = 8 cm và DC = 12 cm.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì DB/DC = 2/3 chứ không phải 3/2 (3/2 là tỉ số DC/DB).\nÝ b) ĐÚNG vì DB = 2·4 = 8 cm.\nÝ c) ĐÚNG vì DC = 3·4 = 12 cm, và DB + DC = 20 cm.\nÝ d) ĐÚNG vì nếu AB = AC thì DB/DC = 1, tức DB = DC nên D là trung điểm của BC.\nMẹo: gặp tỉ số a : b thì chia cạnh thành a + b phần bằng nhau."
  },
  {
    "id": "M8X_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tính độ dài đoạn BD từ ba cạnh tam giác",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho tam giác ABC có AB = 10 cm, AC = 14 cm, BC = 18 cm. AD là đường phân giác của góc A (D thuộc BC). Tính độ dài BD (đơn vị cm).",
    "answer": "7,5",
    "hint": "Chia BC theo tỉ lệ AB : AC = 10 : 14 = 5 : 7 rồi lấy phần ứng với BD.",
    "explanation": "Bước 1: Vì AD là phân giác nên BD/DC = AB/AC = 10/14 = 5/7. Do đó BC được chia thành 5 + 7 = 12 phần bằng nhau, BD chiếm 5 phần.\nBước 2: Mỗi phần dài 18/12 = 1,5 cm.\nBước 3: BD = 5 · 1,5 = 7,5 cm, và DC = 7 · 1,5 = 10,5 cm.\nKiểm tra: BD + DC = 7,5 + 10,5 = 18 cm và BD/DC = 7,5/10,5 = 5/7 = AB/AC.\nLỗi thường gặp: tính 18·10/14 cho 12,86 cm vì không chia theo tổng phần; hoặc lấy BD = 10,5 cm vì nhầm với DC.\nĐáp số: 7,5"
  },
  {
    "id": "M8X_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về hình chóp tam giác đều",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một hình chóp tam giác đều có đáy là tam giác đều cạnh 6 cm với chiều cao ứng với một cạnh là 5,2 cm, trung đoạn 8 cm. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Diện tích đáy bằng 15,6 cm².",
      "Diện tích xung quanh bằng 72 cm².",
      "Diện tích toàn phần bằng 72 cm².",
      "Nếu giữ nguyên cạnh đáy và tăng trung đoạn gấp đôi thì diện tích xung quanh cũng gấp đôi."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính diện tích đáy bằng (1/2)·cạnh·chiều cao, diện tích xung quanh bằng p·d, rồi cộng hai diện tích cho toàn phần.",
    "explanation": "Bước 1: Diện tích đáy = (1/2) · 6 · 5,2 = 15,6 cm². Nửa chu vi đáy p = 9 cm, nên Sxq = p·d = 9·8 = 72 cm². Diện tích toàn phần = 72 + 15,6 = 87,6 cm².\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (1/2)·6·5,2 = 15,6 cm².\nÝ b) ĐÚNG vì Sxq = 9·8 = 72 cm².\nÝ c) SAI vì 72 cm² mới chỉ là diện tích xung quanh; diện tích toàn phần còn cộng thêm diện tích đáy, bằng 87,6 cm².\nÝ d) ĐÚNG vì Sxq = p·d, giữ nguyên p mà d tăng gấp đôi thì Sxq tăng gấp đôi.\nMẹo: toàn phần = xung quanh + đáy; đại lượng tỉ lệ thuận thì gấp đôi thừa số, kết quả gấp đôi."
  },
  {
    "id": "M8X_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tính thể tích hình chóp tam giác đều",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính thể tích hình chóp tam giác đều có đáy là tam giác đều cạnh 8 cm, chiều cao ứng với một cạnh đáy là 6,9 cm, chiều cao hình chóp là 10 cm (đơn vị cm³).",
    "answer": "92",
    "hint": "Tính diện tích đáy bằng (1/2)·cạnh·chiều cao tam giác đáy, rồi dùng V = (1/3)·S·h.",
    "explanation": "Bước 1: Diện tích đáy S = (1/2) · 8 · 6,9 = 27,6 cm².\nBước 2: Thể tích V = (1/3) · S · h = (1/3) · 27,6 · 10 = 276/3.\nBước 3: V = 92 cm³.\nKiểm tra: lăng trụ cùng đáy và cùng chiều cao có thể tích 27,6 · 10 = 276 cm³; chia 3 được 92 cm³, đúng.\nLỗi thường gặp: quên hệ số 1/2 khi tính diện tích đáy (được 55,2 cm²) làm V = 184 cm³; hoặc lấy chiều cao tam giác đáy 6,9 làm chiều cao hình chóp; hoặc quên hệ số 1/3 được 276 cm³.\nĐáp số: 92"
  },
  {
    "id": "M8X_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đúng sai về hình chóp tứ giác đều",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hình chóp tứ giác đều S.ABCD có cạnh đáy 10 cm, chiều cao 12 cm và trung đoạn 13 cm. Xét tính đúng sai của các khẳng định sau:",
    "options": [
      "Diện tích đáy của hình chóp bằng 40 cm².",
      "Diện tích xung quanh của hình chóp bằng 260 cm².",
      "Thể tích của hình chóp bằng 400 cm³.",
      "Diện tích toàn phần của hình chóp bằng 460 cm²."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Đáy là hình vuông cạnh 10 cm; tính Sxq = 2·10·13, V = (1/3)·S·h rồi Stp = Sxq + S đáy.",
    "explanation": "Bước 1: Diện tích đáy S = 10^2 = 100 cm². Nửa chu vi đáy p = 20 cm, nên Sxq = p·d = 20·13 = 260 cm². Thể tích V = (1/3)·100·12 = 400 cm³. Diện tích toàn phần Stp = 260 + 100 = 360 cm².\nBước 2: Phân tích từng ý:\nÝ a) SAI vì diện tích đáy là 10·10 = 100 cm²; 40 cm² là chu vi đáy.\nÝ b) ĐÚNG vì Sxq = 20·13 = 260 cm².\nÝ c) ĐÚNG vì V = (1/3)·100·12 = 400 cm³.\nÝ d) SAI vì Stp = 260 + 100 = 360 cm², còn 460 cm² là cộng nhầm.\nMẹo: phân biệt rõ chu vi (độ dài) với diện tích."
  },
  {
    "id": "M8X_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích toàn phần hộp quà hình chóp tứ giác đều",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một hộp quà có dạng hình chóp tứ giác đều, cạnh đáy 12 cm và chiều cao 8 cm. Tính diện tích toàn phần của hộp (đơn vị cm²).",
    "answer": "384",
    "hint": "Dùng định lí Pythagore với nửa cạnh đáy và chiều cao để tìm trung đoạn, rồi tính Sxq và cộng diện tích đáy.",
    "explanation": "Bước 1: Nửa cạnh đáy là 12/2 = 6 cm. Trung đoạn d thỏa d^2 = 6^2 + 8^2 = 36 + 64 = 100, nên d = 10 cm.\nBước 2: Nửa chu vi đáy p = 2·12 = 24 cm, nên Sxq = p·d = 24·10 = 240 cm². Diện tích đáy S = 12^2 = 144 cm².\nBước 3: Diện tích toàn phần Stp = 240 + 144 = 384 cm².\nKiểm tra: mỗi mặt bên có diện tích (1/2)·12·10 = 60 cm², bốn mặt là 240 cm²; cộng đáy 144 cm² được 384 cm².\nLỗi thường gặp: lấy chiều cao 8 làm trung đoạn được Sxq = 192 cm²; quên cộng diện tích đáy được 240 cm².\nĐáp số: 384"
  },
  {
    "id": "M8X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mô tả chuyển động đều",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một xe máy đi với vận tốc không đổi 40 km/h. Quãng đường s (km) xe đi được sau t giờ tính theo công thức s = 40t. Xét các phát biểu sau.",
    "options": [
      "s là hàm số của t vì mỗi giá trị của t xác định đúng một giá trị của s",
      "Khi t = 2,5 giờ thì quãng đường xe đi được là 100 km",
      "Điểm có toạ độ (3; 100) thuộc đồ thị của hàm số s = 40t",
      "Xe đi được quãng đường 160 km thì thời gian đi là 3 giờ"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Thay giá trị của t hoặc s vào công thức s = 40t và kiểm tra từng ý.",
    "explanation": "Bước 1: Hàm số s = 40t cho biết với mỗi thời gian t ta tính được đúng một quãng đường s.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì mỗi giá trị của t chỉ cho đúng một giá trị s = 40t nên s là hàm số của t.\nÝ b) ĐÚNG vì s = 40 · 2,5 = 100 km.\nÝ c) SAI vì với t = 3 thì s = 40 · 3 = 120 chứ không phải 100, nên điểm (3; 120) mới thuộc đồ thị.\nÝ d) SAI vì từ 160 = 40t suy ra t = 160 : 40 = 4 giờ, không phải 3 giờ.\nMẹo: tìm t khi biết s thì chia s cho vận tốc; tìm s khi biết t thì nhân với vận tốc."
  },
  {
    "id": "M8X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tổng giá trị của hai hàm số",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho hai hàm số f(x) = x^2 − 3x + 1 và g(x) = 2x − 5. Tính giá trị của biểu thức f(−2) + g(3).",
    "answer": "12",
    "hint": "Tính riêng f(−2) và g(3) rồi cộng hai kết quả lại với nhau.",
    "explanation": "Bước 1: Cần tính hai giá trị f(−2) và g(3) rồi lấy tổng.\nBước 2: f(−2) = (−2)^2 − 3 · (−2) + 1 = 4 + 6 + 1 = 11. Còn g(3) = 2 · 3 − 5 = 6 − 5 = 1.\nBước 3: f(−2) + g(3) = 11 + 1 = 12.\nKiểm tra: thay lại từng giá trị, f(−2) có hai số hạng dương 4 và 6 cộng với 1 nên bằng 11; g(3) = 1 là số nhỏ, tổng 12 hợp lí.\nLỗi thường gặp: tính (−2)^2 thành −4 nên f(−2) = 3 và tổng sai; hoặc quên đổi dấu khi nhân −3 với −2.\nĐáp số: 12"
  },
  {
    "id": "M8X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của hàm số bậc nhất y = −2x + 6",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = f(x) = −2x + 6. Xét các phát biểu sau.",
    "options": [
      "Hàm số nghịch biến trên R",
      "f(3) = 0",
      "f(−1) < f(1)",
      "Khi x tăng thêm 3 đơn vị thì y giảm đi 6 đơn vị"
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Xét dấu của a và tính các giá trị f(3), f(−1), f(1) để so sánh.",
    "explanation": "Bước 1: Hàm số có a = −2 < 0 và b = 6; hãy dùng tính chất đồng biến, nghịch biến và thay số trực tiếp.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì a = −2 < 0 nên hàm số nghịch biến trên R.\nÝ b) ĐÚNG vì f(3) = −2 · 3 + 6 = 0.\nÝ c) SAI vì f(−1) = 2 + 6 = 8 và f(1) = −2 + 6 = 4 nên f(−1) > f(1); mệnh đề đúng là f(−1) > f(1) do hàm số nghịch biến.\nÝ d) ĐÚNG vì x tăng 3 thì y thay đổi a · 3 = −6, tức giảm 6 đơn vị.\nMẹo: hàm số nghịch biến thì giá trị lớn hơn của x cho giá trị nhỏ hơn của y."
  },
  {
    "id": "M8X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số bậc nhất mô tả lượng nước trong bể",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bể có sẵn 50 lít nước. Người ta mở vòi chảy thêm 15 lít mỗi phút, nên lượng nước y (lít) sau x phút là y = 50 + 15x. Sau bao nhiêu phút thì bể có 215 lít nước? (đơn vị: phút)",
    "answer": "11",
    "hint": "Cho y = 215 rồi giải phương trình bậc nhất đối với x.",
    "explanation": "Bước 1: Cần tìm x sao cho y = 215 với y = 50 + 15x.\nBước 2: Đặt 50 + 15x = 215 suy ra 15x = 215 − 50 = 165 nên x = 165 : 15.\nBước 3: x = 11 phút.\nKiểm tra: thay x = 11 vào công thức: y = 50 + 15 · 11 = 50 + 165 = 215 lít, đúng với đề bài.\nLỗi thường gặp: quên trừ lượng nước có sẵn 50 lít nên chia 215 cho 15 được 14,3; hoặc cộng 50 vào 215 thay vì trừ.\nĐáp số: 11"
  },
  {
    "id": "M8X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đồ thị của đường thẳng y = 2x − 6",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho đường thẳng (d): y = 2x − 6. Xét các phát biểu sau.",
    "options": [
      "(d) cắt trục tung tại điểm (0; −6)",
      "(d) cắt trục hoành tại điểm (−3; 0)",
      "(d) đi qua điểm B(4; 2)",
      "Diện tích tam giác tạo bởi (d) và hai trục toạ độ bằng 18 (đơn vị diện tích)"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Cho x = 0 và y = 0 để tìm các giao điểm, rồi thay toạ độ điểm B vào phương trình.",
    "explanation": "Bước 1: Tìm các giao điểm: cho x = 0 được y = −6, giao với Oy là (0; −6); cho y = 0 được 2x − 6 = 0 nên x = 3, giao với Ox là (3; 0).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi x = 0 thì y = −6.\nÝ b) SAI vì giao điểm với trục hoành là (3; 0) chứ không phải (−3; 0); với x = −3 thì y = −12.\nÝ c) ĐÚNG vì với x = 4 thì y = 2 · 4 − 6 = 2.\nÝ d) SAI vì tam giác vuông có hai cạnh góc vuông 3 và 6 nên S = (1/2) · 3 · 6 = 9, không phải 18.\nMẹo: giao với Ox cho y = 0, giao với Oy cho x = 0."
  },
  {
    "id": "M8X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Xác định hệ số của đường thẳng đi qua hai điểm",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Đường thẳng y = ax + b đi qua hai điểm A(1; 1) và B(3; 5). Tính tích a · b.",
    "answer": "-2",
    "hint": "Lập hệ hai phương trình từ toạ độ hai điểm rồi trừ vế theo vế để tìm a.",
    "explanation": "Bước 1: Thay toạ độ hai điểm vào y = ax + b: A cho a + b = 1; B cho 3a + b = 5.\nBước 2: Trừ vế theo vế: (3a + b) − (a + b) = 5 − 1 suy ra 2a = 4 nên a = 2. Từ a + b = 1 suy ra b = 1 − 2 = −1.\nBước 3: Tích a · b = 2 · (−1) = −2.\nKiểm tra: đường thẳng y = 2x − 1 tại x = 3 cho y = 5, đúng với điểm B.\nLỗi thường gặp: quên dấu của b khi tính nên ra 2; hoặc cộng thay vì trừ hai phương trình dẫn đến a sai.\nĐáp số: -2"
  },
  {
    "id": "M8X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối của ba đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho ba đường thẳng (d1): y = 2x + 3; (d2): y = 2x − 1; (d3): y = −x + 3. Xét các phát biểu sau.",
    "options": [
      "(d1) và (d2) song song với nhau",
      "(d1) và (d3) cắt nhau tại điểm (0; 3)",
      "(d2) và (d3) song song với nhau",
      "Hệ số góc của (d3) bằng 3"
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "So sánh hệ số góc và tung độ gốc của từng cặp đường thẳng.",
    "explanation": "Bước 1: Hệ số góc của (d1), (d2), (d3) lần lượt là 2, 2 và −1; tung độ gốc lần lượt là 3, −1 và 3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (d1) và (d2) cùng hệ số góc 2 và tung độ gốc 3 ≠ −1.\nÝ b) ĐÚNG vì hệ số góc 2 ≠ −1 nên cắt nhau; chúng cùng có tung độ gốc 3 nên giao điểm là (0; 3).\nÝ c) SAI vì hệ số góc của (d2) là 2 còn của (d3) là −1, hai số này khác nhau nên chúng cắt nhau chứ không song song.\nÝ d) SAI vì hệ số góc của (d3) là −1, không phải 3 (số 3 là tung độ gốc).\nMẹo: nhớ a là hệ số góc, b là tung độ gốc."
  },
  {
    "id": "M8X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tính giá trị trên đường thẳng song song",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Đường thẳng d song song với đường thẳng y = 3x + 1 và đi qua điểm A(1; 2). Tính tung độ của điểm thuộc d có hoành độ bằng 5.",
    "answer": "14",
    "hint": "Tìm phương trình của d trước, sau đó thay x = 5.",
    "explanation": "Bước 1: d song song với y = 3x + 1 nên d có dạng y = 3x + b với b ≠ 1.\nBước 2: d đi qua A(1; 2) nên 2 = 3 · 1 + b suy ra b = −1. Phương trình của d là y = 3x − 1 (b = −1 khác 1 nên hai đường song song phân biệt).\nBước 3: Với x = 5 thì y = 3 · 5 − 1 = 15 − 1 = 14.\nKiểm tra: điểm (5; 14) có tung độ lớn hơn tung độ điểm A là 12, bằng 3 · (5 − 1) = 12, đúng với hệ số góc 3.\nLỗi thường gặp: giữ nguyên b = 1 nên ra y = 16; hoặc lấy b = 2 nên ra y = 17.\nĐáp số: 14"
  },
  {
    "id": "M8X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải và nhận xét phương trình 3x − 7 = x + 5",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho phương trình 3x − 7 = x + 5. Xét các phát biểu sau.",
    "options": [
      "x = 6 là nghiệm của phương trình",
      "Chuyển vế ta được 3x − x = 5 − 7",
      "Phương trình có đúng một nghiệm",
      "Phương trình 3x − 7 = 3x + 5 có vô số nghiệm"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Giải phương trình, chú ý đổi dấu khi chuyển vế, rồi xét dạng của phương trình ở ý d.",
    "explanation": "Bước 1: Giải 3x − 7 = x + 5 suy ra 3x − x = 5 + 7 nên 2x = 12 và x = 6.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì với x = 6: vế trái 3 · 6 − 7 = 11, vế phải 6 + 5 = 11.\nÝ b) SAI vì chuyển −7 sang vế phải phải đổi dấu thành +7; mệnh đề đúng là 3x − x = 5 + 7.\nÝ c) ĐÚNG vì sau khi thu gọn được 2x = 12 là phương trình bậc nhất, có đúng một nghiệm.\nÝ d) SAI vì 3x − 7 = 3x + 5 suy ra −7 = 5 vô lí, nên phương trình vô nghiệm.\nMẹo: nếu hai vế sau khi thu gọn còn hệ số x khác nhau thì có đúng một nghiệm."
  },
  {
    "id": "M8X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải phương trình nhiều dấu ngoặc đưa về bậc nhất",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Giải phương trình 2(3x − 1) − 5(x + 2) = −4 và cho biết giá trị của x.",
    "answer": "8",
    "hint": "Bỏ ngoặc, thu gọn các hạng tử đồng dạng rồi chuyển vế.",
    "explanation": "Bước 1: Bỏ ngoặc: 2(3x − 1) = 6x − 2 và −5(x + 2) = −5x − 10.\nBước 2: Phương trình trở thành 6x − 2 − 5x − 10 = −4 suy ra x − 12 = −4. Chuyển vế: x = −4 + 12 = 8.\nBước 3: Nghiệm là x = 8.\nKiểm tra: với x = 8 vế trái 2 · (24 − 1) − 5 · (8 + 2) = 46 − 50 = −4, bằng vế phải.\nLỗi thường gặp: quên đổi dấu số hạng thứ hai trong ngoặc nên được −5x + 10; hoặc chuyển vế −12 mà không đổi dấu nên ra x = −16.\nĐáp số: 8"
  },
  {
    "id": "M8X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán mảnh vườn hình chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài gấp 3 lần chiều rộng và chu vi bằng 96 m. Gọi x (m) là chiều rộng mảnh vườn. Xét các phát biểu sau.",
    "options": [
      "Phương trình biểu diễn chu vi là 2(x + 3x) = 96",
      "Chiều rộng mảnh vườn là 12 m",
      "Chiều dài mảnh vườn là 32 m",
      "Diện tích mảnh vườn là 432 m^2"
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Chiều dài là 3x; chu vi bằng 2 lần tổng hai kích thước.",
    "explanation": "Bước 1: Chiều rộng x (m), chiều dài 3x (m). Chu vi bằng 2(x + 3x) = 8x = 96 nên x = 12.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì chu vi hình chữ nhật bằng 2 lần (chiều dài + chiều rộng) = 2(3x + x) = 96.\nÝ b) ĐÚNG vì 8x = 96 suy ra x = 12 m.\nÝ c) SAI vì chiều dài là 3x = 3 · 12 = 36 m chứ không phải 32 m.\nÝ d) ĐÚNG vì diện tích là 12 · 36 = 432 m^2.\nMẹo: tìm ẩn rồi nhớ suy ra các đại lượng khác theo yêu cầu từng ý."
  },
  {
    "id": "M8X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán tiết kiệm tiền theo tuần",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Lan có 120 000 đồng và mỗi tuần để dành thêm 15 000 đồng. Mai có 40 000 đồng và mỗi tuần để dành thêm 25 000 đồng. Sau bao nhiêu tuần thì số tiền của hai bạn bằng nhau? (đơn vị: tuần)",
    "answer": "8",
    "hint": "Viết số tiền của mỗi bạn sau x tuần rồi cho hai biểu thức bằng nhau.",
    "explanation": "Bước 1: Gọi x (tuần, x > 0) là số tuần cần tìm. Sau x tuần Lan có 120 000 + 15 000x (đồng), Mai có 40 000 + 25 000x (đồng).\nBước 2: Hai số tiền bằng nhau: 120 000 + 15 000x = 40 000 + 25 000x. Chuyển vế: 120 000 − 40 000 = 25 000x − 15 000x suy ra 80 000 = 10 000x nên x = 8.\nBước 3: Sau 8 tuần thì hai bạn có số tiền bằng nhau.\nKiểm tra: Lan có 120 000 + 15 000 · 8 = 240 000 đồng; Mai có 40 000 + 25 000 · 8 = 240 000 đồng, bằng nhau.\nLỗi thường gặp: cộng hai số tiền ban đầu thay vì trừ nên ra 16 tuần; hoặc chuyển vế sai dấu làm kết quả âm.\nĐáp số: 8"
  },
  {
    "id": "M8X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai tam giác đồng dạng với tỉ số 2/3",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho △ABC ∽ △DEF theo tỉ số đồng dạng k = AB/DE = 2/3, biết AB = 4 cm, BC = 6 cm, CA = 8 cm. Xét các phát biểu sau.",
    "options": [
      "Góc A bằng góc D (∠A = ∠D)",
      "EF = 12 cm",
      "Chu vi tam giác DEF bằng 27 cm",
      "△DEF đồng dạng với △ABC theo tỉ số 2/3"
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng AB/DE = BC/EF = CA/FD = 2/3 để tính các cạnh của △DEF.",
    "explanation": "Bước 1: Từ k = 2/3 ta có DE = 4 · 3 : 2 = 6 cm, EF = 6 · 3 : 2 = 9 cm, FD = 8 · 3 : 2 = 12 cm.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì A ứng với D nên hai góc tương ứng ∠A và ∠D bằng nhau.\nÝ b) SAI vì BC/EF = 2/3 suy ra EF = 9 cm, không phải 12 cm (12 cm là độ dài FD).\nÝ c) ĐÚNG vì chu vi △DEF = 6 + 9 + 12 = 27 cm (cũng bằng 18 · 3/2 = 27).\nÝ d) SAI vì △DEF ∽ △ABC theo tỉ số đảo là 3/2; chỉ △ABC ∽ △DEF mới có tỉ số 2/3.\nMẹo: đổi thứ tự hai tam giác thì tỉ số đồng dạng đổi thành nghịch đảo."
  },
  {
    "id": "M8X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm chu vi từ hiệu chu vi của hai tam giác đồng dạng",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho △ABC ∽ △MNP với tỉ số AB/MN = 3/4. Chu vi △MNP lớn hơn chu vi △ABC là 8 cm. Tính chu vi △ABC (đơn vị: cm).",
    "answer": "24",
    "hint": "Biểu diễn chu vi △ABC bằng 3/4 chu vi △MNP rồi lập phương trình theo hiệu hai chu vi.",
    "explanation": "Bước 1: Hai tam giác đồng dạng nên tỉ số chu vi bằng tỉ số đồng dạng. Gọi P là chu vi △MNP (cm) thì chu vi △ABC bằng (3/4)P.\nBước 2: Hiệu hai chu vi là 8 cm nên P − (3/4)P = 8 suy ra P/4 = 8 nên P = 32. Do đó chu vi △ABC = (3/4) · 32 = 24 (cm).\nBước 3: Chu vi △ABC bằng 24 cm.\nKiểm tra: 32 − 24 = 8 cm đúng với đề; 24/32 = 3/4 đúng với tỉ số đồng dạng.\nLỗi thường gặp: lấy P = 32 làm kết quả vì nhầm tam giác cần tìm; hoặc nhân 8 với 3/4 nên ra 6.\nĐáp số: 24"
  },
  {
    "id": "M8X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hai tam giác với cạnh 6-8-10 và 9-12-15",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho tam giác ABC có AB = 6 cm, BC = 8 cm, CA = 10 cm và tam giác DEF có DE = 9 cm, EF = 12 cm, FD = 15 cm. Xét các phát biểu sau.",
    "options": [
      "AB/DE = BC/EF = CA/FD = 2/3",
      "△ABC ∽ △DEF theo trường hợp cạnh - cạnh - cạnh",
      "Góc B bằng góc F (∠B = ∠F)",
      "Tam giác DEF vuông tại E"
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính ba tỉ số cạnh tương ứng, rồi dùng định lí Py-ta-go đảo cho tam giác DEF.",
    "explanation": "Bước 1: Ba tỉ số: AB/DE = 6/9 = 2/3; BC/EF = 8/12 = 2/3; CA/FD = 10/15 = 2/3. Vậy △ABC ∽ △DEF với tỉ số 2/3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cả ba tỉ số đều bằng 2/3.\nÝ b) ĐÚNG vì ba cạnh tương ứng tỉ lệ nên theo c.c.c hai tam giác đồng dạng.\nÝ c) SAI vì B ứng với E nên ∠B = ∠E; góc bằng ∠F là ∠C.\nÝ d) ĐÚNG vì DE^2 + EF^2 = 81 + 144 = 225 = FD^2, nên theo định lí Py-ta-go đảo tam giác DEF vuông tại E.\nMẹo: nhớ đỉnh nào ứng với đỉnh nào khi nói về góc."
  },
  {
    "id": "M8X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm cạnh nhờ chu vi và tỉ số đồng dạng c.c.c",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho △ABC có AB = 5 cm, BC = 8 cm, CA = 10 cm và △DEF ∽ △ABC (D ứng A, E ứng B, F ứng C) theo trường hợp c.c.c. Biết chu vi △DEF bằng 69 cm. Tính độ dài cạnh DE (đơn vị: cm).",
    "answer": "15",
    "hint": "Tính chu vi △ABC, suy ra tỉ số đồng dạng rồi nhân với AB.",
    "explanation": "Bước 1: Chu vi △ABC bằng 5 + 8 + 10 = 23 cm. Hai tam giác đồng dạng nên tỉ số đồng dạng bằng tỉ số chu vi: k = DE/AB = 69/23 = 3.\nBước 2: DE ứng với AB nên DE = k · AB = 3 · 5 = 15 (cm).\nBước 3: Độ dài DE bằng 15 cm.\nKiểm tra: các cạnh của △DEF là 15, 24, 30 cm, tổng 15 + 24 + 30 = 69 cm đúng với đề.\nLỗi thường gặp: lấy 69 − 23 = 46 làm tỉ số; hoặc chia 69 cho 5 nên ra 13,8.\nĐáp số: 15"
  },
  {
    "id": "M8X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hai tam giác với cạnh 3-4 và 9-12 cùng góc 80 độ",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho △ABC có AB = 3 cm, AC = 4 cm, ∠A = 80° và △MNP có MN = 9 cm, MP = 12 cm, ∠M = 80°. Xét các phát biểu sau.",
    "options": [
      "AB/MN = AC/MP = 1/3",
      "△ABC ∽ △MNP theo trường hợp cạnh - góc - cạnh",
      "Góc B bằng góc P (∠B = ∠P)",
      "Chu vi △MNP gấp 3 lần chu vi △ABC"
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính hai tỉ số cạnh kề, rồi nhớ B ứng với N và C ứng với P.",
    "explanation": "Bước 1: Ta có AB/MN = 3/9 = 1/3 và AC/MP = 4/12 = 1/3; góc xen giữa ∠A = ∠M = 80°.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cả hai tỉ số đều bằng 1/3.\nÝ b) ĐÚNG vì hai cạnh tỉ lệ và góc xen giữa bằng nhau nên đồng dạng theo c.g.c với tỉ số 1/3.\nÝ c) SAI vì B ứng với N nên ∠B = ∠N; góc bằng ∠P là ∠C.\nÝ d) ĐÚNG vì tỉ số chu vi bằng tỉ số đồng dạng nên chu vi △MNP gấp 3 lần chu vi △ABC.\nMẹo: nhớ ghép đỉnh theo thứ tự trong ký hiệu đồng dạng."
  },
  {
    "id": "M8X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính cạnh huyền của tam giác vuông đồng dạng",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Tam giác DEF có ∠D = 90°, DE = 4,5 cm, DF = 6 cm. Biết △ABC ∽ △DEF (A ứng D, B ứng E, C ứng F). Tính độ dài EF (đơn vị: cm).",
    "answer": "7,5",
    "acceptedAnswers": [
      "7.5"
    ],
    "hint": "Tính cạnh huyền BC bằng định lí Py-ta-go, tìm tỉ số đồng dạng rồi suy ra EF.",
    "explanation": "Bước 1: Trong △ABC vuông tại A: BC^2 = 6^2 + 8^2 = 100 nên BC = 10 cm. Ta có AB/DE = 6/4,5 = 4/3 và AC/DF = 8/6 = 4/3, lại có ∠A = ∠D = 90° nên △ABC ∽ △DEF theo c.g.c với tỉ số 4/3.\nBước 2: Hai cạnh BC và EF tương ứng nên BC/EF = 4/3 suy ra EF = 10 · 3 : 4 = 7,5 (cm).\nBước 3: Độ dài EF bằng 7,5 cm.\nKiểm tra bằng Py-ta-go cho △DEF: EF^2 = 4,5^2 + 6^2 = 20,25 + 36 = 56,25 nên EF = 7,5 cm.\nLỗi thường gặp: nhân 10 với 4/3 nên ra 13,3 cm (dùng tỉ số ngược); hoặc cộng 4,5 + 6 mà quên cạnh huyền.\nĐáp số: 7,5"
  },
  {
    "id": "M8X_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Trường hợp đồng dạng góc - góc",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho △ABC có ∠A = 50°, ∠B = 60° và △DEF có ∠D = 70°, ∠E = 50°. Xét các nhận định sau:",
    "options": [
      "Góc C của △ABC bằng 70°.",
      "△ABC ∽ △DEF với các đỉnh tương ứng theo đúng thứ tự đã viết.",
      "△ABC ∽ △EFD.",
      "Nếu AB = 4 cm và EF = 6 cm thì tỉ số đồng dạng của △ABC so với △EFD là 3/2."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính đủ ba góc của hai tam giác rồi ghép các góc bằng nhau.",
    "explanation": "Bước 1: ∠C = 180° - 50° - 60° = 70°; ∠F = 180° - 70° - 50° = 60°. Ba góc của △ABC: 50°, 60°, 70°. Ba góc của △DEF: ∠D = 70°, ∠E = 50°, ∠F = 60°.\nBước 2: Ý a) ĐÚNG vì ∠C = 180° - 50° - 60° = 70°.\nÝ b) SAI vì A (50°) phải ứng với E (50°), không ứng với D (70°); viết △ABC ∽ △DEF là sai thứ tự đỉnh.\nÝ c) ĐÚNG vì A ứng với E (50°), B ứng với F (60°), C ứng với D (70°), nên △ABC ∽ △EFD (g.g).\nÝ d) SAI vì AB ứng với EF nên tỉ số đồng dạng của △ABC so với △EFD là AB/EF = 4/6 = 2/3, không phải 3/2.\nMẹo: tỉ số đồng dạng viết theo thứ tự tam giác đứng trước chia tam giác đứng sau."
  },
  {
    "id": "M8X_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Trường hợp đồng dạng góc - góc",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho △ABC có AB = 10 cm, AC = 8 cm. Trên cạnh AB lấy điểm D, trên cạnh AC lấy điểm E sao cho ∠ADE = ∠ACB. Biết AD = 4 cm. Tính độ dài AE (đơn vị cm).",
    "answer": "5",
    "hint": "Chứng minh △ADE ∽ △ACB (chú ý D ứng với C, E ứng với B).",
    "explanation": "Bước 1: Xét △ADE và △ACB: ∠A chung, ∠ADE = ∠ACB (giả thiết). Theo g.g, △ADE ∽ △ACB với A ứng với A, D ứng với C, E ứng với B.\nBước 2: Suy ra AD/AC = AE/AB. Thay số: 4/8 = AE/10, nên AE = 10·4/8 = 5 (cm).\nBước 3: Kết quả AE = 5 cm (nhỏ hơn AC = 8 cm nên E nằm trên cạnh AC, hợp lí).\nKiểm tra: AE/AB = 5/10 = 1/2 = AD/AC = 4/8.\nLỗi thường gặp: ghép nhầm D với B nên lập AD/AB = AE/AC và tính ra AE = 3,2 cm.\nMẹo: góc bằng nhau cho biết cặp đỉnh tương ứng; cạnh kề góc chung đi theo cặp đó.\nĐáp số: 5"
  },
  {
    "id": "M8X_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các trường hợp đồng dạng của tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho △ABC vuông tại A có AB = 15 cm, AC = 20 cm, đường cao AH (H thuộc BC). Xét các nhận định sau:",
    "options": [
      "BC = 25 cm.",
      "△HBA ∽ △ABC.",
      "BH = 12 cm.",
      "Diện tích △HBA bằng 3/5 diện tích △ABC."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tính BC bằng Pythagore; △HBA và △ABC có chung góc B; tỉ số diện tích là bình phương tỉ số đồng dạng.",
    "explanation": "Bước 1: BC = √(15² + 20²) = √625 = 25 cm. Xét △HBA và △ABC: cùng là tam giác vuông và có ∠B chung nên △HBA ∽ △ABC, tỉ số đồng dạng k = AB/BC = 15/25 = 3/5.\nBước 2: Ý a) ĐÚNG vì BC = √(225 + 400) = 25 cm.\nÝ b) ĐÚNG vì hai tam giác vuông có chung góc nhọn B (H ứng với A, B ứng với B, A ứng với C).\nÝ c) SAI vì BH = AB²/BC = 225/25 = 9 cm; con số 12 cm là độ dài đường cao AH = AB·AC/BC = 12 cm.\nÝ d) SAI vì tỉ số đồng dạng là 3/5 nên tỉ số diện tích là (3/5)² = 9/25, không phải 3/5. Kiểm tra: S(HBA) = (1/2)·9·12 = 54 và S(ABC) = 150, 54/150 = 9/25.\nMẹo: tỉ số diện tích luôn là bình phương tỉ số đồng dạng."
  },
  {
    "id": "M8X_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các trường hợp đồng dạng của tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho △ABC vuông tại A có AB = 12 cm, AC = 16 cm, đường cao AH (H thuộc BC). Tính độ dài HC (đơn vị cm).",
    "answer": "12,8",
    "hint": "Tính BC, rồi dùng △HCA ∽ △ACB (chung góc C) để suy ra HC.",
    "explanation": "Bước 1: BC = √(12² + 16²) = √400 = 20 cm. Xét △HCA (vuông tại H) và △ACB (vuông tại A) có ∠C chung nên △HCA ∽ △ACB, suy ra HC/AC = AC/BC.\nBước 2: HC = AC²/BC = 16²/20 = 256/20 = 12,8 (cm).\nBước 3: HC = 12,8 cm.\nKiểm tra: BH = AB²/BC = 144/20 = 7,2 cm; BH + HC = 7,2 + 12,8 = 20 = BC.\nLỗi thường gặp: nhầm HC = AB²/BC = 7,2 (đó là BH); hoặc lấy HC = AC·AB/BC = 9,6 (đó là AH).\nMẹo: cạnh góc vuông bình phương = hình chiếu × cạnh huyền.\nĐáp số: 12,8"
  },
  {
    "id": "M8X_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại dữ liệu; bảng tần số và biểu đồ cột kép",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Điều tra phương tiện đến trường của 40 học sinh lớp 8A, thu được bảng tần số: Đi bộ (8 em), Xe đạp (14 em), Xe buýt (10 em), Được đưa đón (8 em). Xét các nhận định sau:",
    "options": [
      "Dữ liệu về phương tiện đến trường là dữ liệu không phải là số.",
      "Tần số tương đối của \"Xe buýt\" là 20%.",
      "Tần số tương đối của \"Xe đạp\" là 35%.",
      "Số học sinh đi bộ hoặc được đưa đón là 12 em."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tần số tương đối = tần số / 40; cộng tần số cho ý cuối.",
    "explanation": "Bước 1: Tổng số học sinh: 8 + 14 + 10 + 8 = 40 em. Tần số tương đối = tần số chia cho 40.\nBước 2: Ý a) ĐÚNG vì phương tiện (đi bộ, xe đạp, xe buýt, được đưa đón) là các tên gọi, không phải số.\nÝ b) SAI vì tần số tương đối của xe buýt là 10/40 = 25%, không phải 20%.\nÝ c) ĐÚNG vì tần số tương đối của xe đạp là 14/40 = 35%.\nÝ d) SAI vì số học sinh đi bộ hoặc được đưa đón là 8 + 8 = 16 em, không phải 12 em.\nMẹo: kiểm tra tổng các tần số tương đối: 20% + 35% + 25% + 20% = 100%."
  },
  {
    "id": "M8X_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại dữ liệu; bảng tần số và biểu đồ cột kép",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Điều tra 60 học sinh về môn học yêu thích: Toán 21 em, Văn 18 em, Tiếng Anh 12 em, còn lại thích môn Sử. Tính tần số tương đối của môn Sử (đơn vị %, không ghi kí hiệu %).",
    "answer": "15",
    "hint": "Tìm số em thích Sử bằng cách lấy 60 trừ tổng ba môn kia, rồi chia cho 60.",
    "explanation": "Bước 1: Tổng số học sinh là 60. Số em thích ba môn đã biết: 21 + 18 + 12 = 51 em.\nBước 2: Số em thích Sử là 60 - 51 = 9 em. Tần số tương đối của Sử là 9/60 = 0,15 = 15%.\nBước 3: Kết quả là 15 (%).\nKiểm tra: các tần số tương đối: Toán 35%, Văn 30%, Tiếng Anh 20%, Sử 15%; tổng bằng 100%.\nLỗi thường gặp: lấy 9 em làm 9%; hoặc chia 9 cho 51 (chỉ tính trong số em chọn ba môn kia) được khoảng 17,6%.\nMẹo: tần số tương đối luôn chia cho tổng toàn bộ số liệu thu thập.\nĐáp số: 15"
  },
  {
    "id": "M8X_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Biểu đồ hình quạt tròn và biểu đồ đoạn thẳng",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Biểu đồ đoạn thẳng biểu diễn số học sinh nghỉ học vì ốm trong 5 tuần liên tiếp: tuần 1: 12; tuần 2: 18; tuần 3: 15; tuần 4: 9; tuần 5: 6. Xét các nhận định sau:",
    "options": [
      "Tuần 2 có số học sinh nghỉ nhiều nhất.",
      "Số học sinh nghỉ tăng liên tục từ tuần 1 đến tuần 5.",
      "Tổng số lượt nghỉ trong 5 tuần là 60.",
      "Từ tuần 2 sang tuần 3, số học sinh nghỉ giảm 25%."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Đọc từng điểm trên biểu đồ; với ý cuối tính phần trăm giảm dựa trên giá trị tuần 2.",
    "explanation": "Bước 1: Dãy số liệu theo tuần: 12; 18; 15; 9; 6. Điểm cao nhất của biểu đồ là tuần 2.\nBước 2: Ý a) ĐÚNG vì 18 là giá trị lớn nhất trong dãy.\nÝ b) SAI vì số liệu tăng từ 12 lên 18 (tuần 1 sang 2) rồi giảm xuống 15, 9, 6; không tăng liên tục.\nÝ c) ĐÚNG vì 12 + 18 + 15 + 9 + 6 = 60.\nÝ d) SAI vì từ tuần 2 sang tuần 3 giảm 18 - 15 = 3 học sinh, tức 3/18 ≈ 16,7%, không phải 25%.\nMẹo: phần trăm tăng giảm luôn chia cho giá trị ban đầu (tuần trước)."
  },
  {
    "id": "M8X_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Biểu đồ hình quạt tròn và biểu đồ đoạn thẳng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một biểu đồ hình quạt tròn biểu diễn kết quả khảo sát 1 500 người về môn thể thao yêu thích. Hình quạt \"Bóng đá\" có góc ở tâm 96°. Hỏi có bao nhiêu người thích bóng đá?",
    "answer": "400",
    "hint": "Số người tỉ lệ với góc ở tâm: lấy 96/360 nhân với tổng số người.",
    "explanation": "Bước 1: Cả hình tròn 360° ứng với 1 500 người nên số người ở mỗi hình quạt = (góc ở tâm/360°) × 1 500.\nBước 2: Hình quạt Bóng đá: 96/360 = 4/15. Số người = 4/15 × 1 500 = 400 người.\nBước 3: Có 400 người thích bóng đá, chiếm 4/15 ≈ 26,7%.\nKiểm tra: 400/1 500 = 4/15 = 96/360, đúng.\nLỗi thường gặp: lấy 96 làm số người; hoặc lấy 96% của 1 500 (tức nhầm độ với phần trăm).\nMẹo: rút gọn phân số 96/360 = 4/15 trước khi nhân sẽ ít sai.\nĐáp số: 400"
  },
  {
    "id": "M8X_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Mô tả xác suất bằng tỉ số",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một hộp có 20 tấm thẻ đánh số từ 1 đến 20, các tấm thẻ giống hệt nhau. Rút ngẫu nhiên một tấm thẻ. Xét các nhận định sau:",
    "options": [
      "Có 20 kết quả đồng khả năng khi rút một tấm thẻ.",
      "Xác suất rút được thẻ ghi số chia hết cho 5 là 1/5.",
      "Xác suất rút được thẻ ghi số lẻ lớn hơn 10 là 1/5.",
      "Biến cố \"rút được thẻ ghi số lớn hơn 20\" là biến cố chắc chắn."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Đếm các kết quả thuận lợi cho từng biến cố rồi chia cho 20.",
    "explanation": "Bước 1: Xác suất = số kết quả thuận lợi/số kết quả có thể (đồng khả năng).\nBước 2: Ý a) ĐÚNG vì mỗi tấm thẻ có cùng khả năng được rút nên có 20 kết quả đồng khả năng.\nÝ b) ĐÚNG vì các số chia hết cho 5 là 5, 10, 15, 20 (4 số) nên xác suất 4/20 = 1/5.\nÝ c) SAI vì các số lẻ lớn hơn 10 là 11, 13, 15, 17, 19 (5 số) nên xác suất là 5/20 = 1/4, không phải 1/5.\nÝ d) SAI vì không có thẻ nào ghi số lớn hơn 20 nên đây là biến cố không thể (xác suất 0), không phải biến cố chắc chắn.\nMẹo: biến cố không thể có xác suất 0; biến cố chắc chắn có xác suất 1."
  },
  {
    "id": "M8X_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Mô tả xác suất bằng tỉ số",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một hộp có 40 viên bi gồm ba màu đỏ, xanh, vàng. Xác suất lấy được bi đỏ là 0,35 và xác suất lấy được bi xanh là 0,45. Hỏi hộp có bao nhiêu viên bi vàng?",
    "answer": "8",
    "hint": "Tìm xác suất lấy bi vàng bằng 1 trừ hai xác suất đã cho, rồi nhân với 40.",
    "explanation": "Bước 1: Ba màu bao quát mọi kết quả nên P(vàng) = 1 - P(đỏ) - P(xanh) = 1 - 0,35 - 0,45 = 0,2.\nBước 2: Số bi vàng = P(vàng) × tổng số bi = 0,2 × 40 = 8 (viên).\nBước 3: Hộp có 8 viên bi vàng.\nKiểm tra: bi đỏ = 0,35 × 40 = 14, bi xanh = 0,45 × 40 = 18, bi vàng = 8; tổng 14 + 18 + 8 = 40, đúng.\nLỗi thường gặp: lấy 0,2 làm số bi (sai vì 0,2 là xác suất); hoặc lấy 40 - 0,35 - 0,45 mà quên đổi xác suất ra số bi.\nMẹo: số phần tử = xác suất × tổng số phần tử.\nĐáp số: 8"
  },
  {
    "id": "M8X_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất thực nghiệm trong trò chơi đơn giản",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một hộp chứa bi đỏ và bi xanh có cùng kích thước. Nam lấy ngẫu nhiên một viên bi, ghi màu rồi trả lại, lặp lại 80 lần được 30 lần bi đỏ và 50 lần bi xanh. Xét các nhận định sau:",
    "options": [
      "Xác suất thực nghiệm của biến cố \"Lấy được bi đỏ\" là 3/8.",
      "Xác suất thực nghiệm của biến cố \"Lấy được bi xanh\" là 3/5.",
      "Tổng hai xác suất thực nghiệm nói trên bằng 1.",
      "Chắc chắn trong hộp số bi đỏ ít hơn số bi xanh."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Lấy số lần của từng màu chia cho 80; kết quả thực nghiệm không cho biết chính xác nội dung hộp.",
    "explanation": "Bước 1: Xác suất thực nghiệm = số lần biến cố xảy ra/tổng số lần thực hiện = số lần/80.\nBước 2: Ý a) ĐÚNG vì 30/80 = 3/8.\nÝ b) SAI vì xác suất thực nghiệm của bi xanh là 50/80 = 5/8, không phải 3/5.\nÝ c) ĐÚNG vì 3/8 + 5/8 = 1 (mỗi lần lấy chỉ được một trong hai màu).\nÝ d) SAI vì kết quả thực nghiệm chỉ giúp ước lượng; số lần lấy được không cho biết chắc chắn số bi trong hộp.\nMẹo: tổng xác suất của các biến cố loại trừ nhau và bao quát mọi kết quả luôn bằng 1."
  },
  {
    "id": "M8X_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất thực nghiệm trong trò chơi đơn giản",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Tung một con xúc xắc 250 lần, mặt 6 chấm xuất hiện 45 lần. Tính xác suất thực nghiệm của biến cố \"Xuất hiện mặt 6 chấm\" theo đơn vị % (không ghi kí hiệu %).",
    "answer": "18",
    "hint": "Lấy số lần xuất hiện mặt 6 chấm chia cho 250 rồi nhân 100%.",
    "explanation": "Bước 1: Xác suất thực nghiệm = số lần xảy ra/tổng số lần thực hiện = 45/250.\nBước 2: 45/250 = 0,18 = 18%.\nBước 3: Xác suất thực nghiệm của mặt 6 chấm là 18%.\nKiểm tra: 18% của 250 = 0,18 × 250 = 45, đúng với số liệu.\nLỗi thường gặp: lấy 45 làm phần trăm; hoặc nhầm với xác suất lí thuyết 1/6 ≈ 16,7%.\nMẹo: đổi phân số ra phần trăm bằng cách nhân tử số với 100 rồi chia cho mẫu số: 45 × 100 : 250 = 18.\nĐáp số: 18"
  },
  {
    "id": "M8X_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối học kì II: phân thức, phương trình, hàm số, đồng dạng, xác suất, hình khối",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = -2x + 4. Xét các nhận định sau:",
    "options": [
      "Hệ số góc của đồ thị hàm số là -2.",
      "Đồ thị cắt trục tung tại điểm có tung độ bằng 4.",
      "Đồ thị đi qua điểm A(3; -1).",
      "Hàm số đồng biến trên tập số thực."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "So sánh với dạng y = ax + b và thay tọa độ điểm vào công thức.",
    "explanation": "Bước 1: Hàm số bậc nhất y = ax + b có hệ số góc a và đồ thị cắt trục tung tại điểm (0; b); hàm số đồng biến khi a > 0, nghịch biến khi a < 0.\nBước 2: Ý a) ĐÚNG vì hệ số của x là a = -2.\nÝ b) ĐÚNG vì khi x = 0 thì y = 4, nên đồ thị cắt trục tung tại (0; 4).\nÝ c) SAI vì thay x = 3 được y = -2·3 + 4 = -2, khác -1 nên A(3; -1) không thuộc đồ thị.\nÝ d) SAI vì a = -2 < 0 nên hàm số nghịch biến trên tập số thực, không phải đồng biến.\nMẹo: a dương thì đồ thị đi lên, a âm thì đồ thị đi xuống."
  },
  {
    "id": "M8X_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Giải bài toán bằng cách lập phương trình: hình chữ nhật",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng 6 m và chu vi 52 m. Tính diện tích mảnh vườn (đơn vị m²).",
    "answer": "160",
    "hint": "Gọi chiều rộng là x, chiều dài là x + 6; chu vi bằng hai lần tổng hai kích thước.",
    "explanation": "Bước 1: Gọi chiều rộng là x (m, x > 0), chiều dài là x + 6 (m). Chu vi là 2(x + x + 6) = 52.\nBước 2: Giải: x + x + 6 = 26 nên 2x = 20 và x = 10. Chiều rộng 10 m, chiều dài 16 m. Diện tích = 10·16 = 160 (m²).\nBước 3: Diện tích mảnh vườn là 160 m².\nKiểm tra: chu vi 2(10 + 16) = 52 m, chiều dài hơn chiều rộng 6 m, đúng đề bài.\nLỗi thường gặp: quên nhân đôi khi viết chu vi (x + x + 6 = 52) dẫn đến x = 23; hoặc tính diện tích thành chu vi.\nMẹo: nửa chu vi là tổng chiều dài và chiều rộng (26 m).\nĐáp số: 160"
  },
  {
    "id": "M8X_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Toán 8: đa thức, hằng đẳng thức, tứ giác, hình khối",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hình chữ nhật ABCD có AB = 12 cm, BC = 5 cm. Gọi O là giao điểm của hai đường chéo, BH là đường cao của tam giác ABC kẻ từ B (H thuộc AC). Xét các nhận định sau:",
    "options": [
      "AC = 13 cm.",
      "Hai đường chéo AC và BD vuông góc với nhau.",
      "OA = OB = 6,5 cm.",
      "BH = 6 cm."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng Pythagore cho tam giác vuông ABC, tính chất đường chéo hình chữ nhật và diện tích tam giác ABC.",
    "explanation": "Bước 1: Tam giác ABC vuông tại B có AB = 12 cm, BC = 5 cm. Áp dụng Pythagore: AC = √(12² + 5²) = 13 cm.\nBước 2: Ý a) ĐÚNG vì AC² = 144 + 25 = 169 nên AC = 13 cm.\nÝ b) SAI vì trong hình chữ nhật hai đường chéo bằng nhau và cắt nhau tại trung điểm, chỉ vuông góc khi hình chữ nhật là hình vuông, mà AB ≠ BC.\nÝ c) ĐÚNG vì O là trung điểm của hai đường chéo bằng nhau, nên OA = OB = AC/2 = 6,5 cm.\nÝ d) SAI vì BH = AB·BC/AC = 12·5/13 = 60/13 ≈ 4,6 cm, không phải 6 cm.\nMẹo: trong tam giác vuông, đường cao ứng với cạnh huyền bằng tích hai cạnh góc vuông chia cho cạnh huyền."
  },
  {
    "id": "M8X_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết chương trình Toán 8: đa thức, hằng đẳng thức, tứ giác, hình khối",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của biểu thức (x + 2)² - (x - 2)² tại x = 3,5.",
    "answer": "28",
    "hint": "Khai triển hai bình phương hoặc dùng hằng đẳng thức hiệu hai bình phương trước khi thay số.",
    "explanation": "Bước 1: Khai triển: (x + 2)² = x² + 4x + 4 và (x - 2)² = x² - 4x + 4. Hiệu của chúng là (x² + 4x + 4) - (x² - 4x + 4) = 8x.\nBước 2: Thay x = 3,5: 8·3,5 = 28.\nBước 3: Giá trị của biểu thức là 28.\nKiểm tra: tính trực tiếp (3,5 + 2)² - (3,5 - 2)² = 5,5² - 1,5² = 30,25 - 2,25 = 28.\nLỗi thường gặp: quên hạng tử giữa nên viết (x + 2)² = x² + 4 và nhận kết quả 0; hoặc nhầm dấu khi bỏ ngoặc phía sau dấu trừ.\nMẹo: dùng a² - b² = (a - b)(a + b) với a = x + 2, b = x - 2: (4)(2x) = 8x.\nĐáp số: 28"
  }
];
