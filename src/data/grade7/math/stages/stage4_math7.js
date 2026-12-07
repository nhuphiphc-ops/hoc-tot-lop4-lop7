// TOÁN LỚP 7 - CHẶNG 4: TUẦN 28 -> TUẦN 35 (mỗi tuần 10 câu trắc nghiệm; câu Đúng/Sai và Trả lời ngắn nằm ở examFormatMath7.js)
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 - lời giải chi tiết từng bước

export const STAGE_4_MATH7_QUESTIONS = [
  {
    "id": "M7_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cạnh đối diện với góc lớn nhất",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Tam giác ABC có ∠A = 50° và ∠B = 60°. Cạnh nào của tam giác dài nhất?",
    "options": [
      "Ba cạnh dài bằng nhau",
      "Cạnh BC",
      "Cạnh AC",
      "Cạnh AB"
    ],
    "correctIndex": 3,
    "hint": "Tìm số đo góc còn lại; trong một tam giác, cạnh đối diện với góc lớn nhất thì dài nhất.",
    "explanation": "Bước 1: Tổng ba góc của một tam giác bằng 180° nên ∠C = 180° - 50° - 60° = 70°.\nBước 2: Trong một tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn, và ngược lại cạnh đối diện với góc lớn hơn thì lớn hơn. Ba góc là ∠A = 50°, ∠B = 60°, ∠C = 70° nên ∠C là góc lớn nhất.\nBước 3: Cạnh đối diện với ∠C là cạnh AB, nên AB là cạnh dài nhất.\nKiểm tra: sắp xếp góc 50° < 60° < 70° ứng với các cạnh BC < AC < AB, cạnh cuối cùng là AB.\nLỗi thường gặp: chọn cạnh kề với góc lớn nhất thay vì cạnh đối diện (chọn BC hoặc AC); cho rằng ba cạnh bằng nhau vì quên rằng các góc khác nhau thì các cạnh đối diện khác nhau.\nMẹo: góc nào đứng đối diện cạnh nào thì chữ cái của góc không nằm trong tên cạnh (∠C đối diện AB)."
  },
  {
    "id": "M7_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh hai góc khi biết hai cạnh",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Tam giác ABC có AB < AC. Khẳng định nào dưới đây đúng khi so sánh ∠B và ∠C?",
    "options": [
      "∠B < ∠C",
      "∠B = ∠C",
      "Chưa đủ dữ kiện để so sánh",
      "∠B > ∠C"
    ],
    "correctIndex": 3,
    "hint": "Góc đối diện với cạnh lớn hơn thì lớn hơn; hãy xác định cạnh đối diện của ∠B và của ∠C.",
    "explanation": "Bước 1: Định lí: trong một tam giác, đối diện với cạnh lớn hơn là góc lớn hơn.\nBước 2: Cạnh đối diện với ∠B là AC, cạnh đối diện với ∠C là AB. Vì AB < AC nên AC lớn hơn AB.\nBước 3: Do đó góc đối diện với AC là ∠B lớn hơn góc đối diện với AB là ∠C, tức là ∠B > ∠C.\nLoại trừ: ∠B < ∠C trái với định lí vì hoán đổi hai góc; ∠B = ∠C chỉ xảy ra khi AB = AC (tam giác cân), trái với giả thiết AB < AC; dữ kiện hai cạnh đã đủ để so sánh hai góc đối diện.\nMẹo ghi nhớ: cạnh dài đối diện góc lớn, cạnh ngắn đối diện góc nhỏ."
  },
  {
    "id": "M7_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đường vuông góc ngắn hơn đường xiên",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Cho điểm A không thuộc đường thẳng d. Kẻ AH vuông góc với d tại H và lấy điểm B bất kì trên d (B khác H). Khẳng định nào sau đây đúng?",
    "options": [
      "AH = AB",
      "AH > AB",
      "AH < AB",
      "Không so sánh được AH và AB"
    ],
    "correctIndex": 2,
    "hint": "Trong các đoạn nối một điểm ngoài đường thẳng với các điểm của đường thẳng, đoạn nào ngắn nhất?",
    "explanation": "Bước 1: Kiến thức: trong các đường xiên và đường vuông góc kẻ từ một điểm ngoài một đường thẳng đến đường thẳng đó, đường vuông góc là đường ngắn nhất.\nBước 2: AH là đường vuông góc từ A đến d, còn AB là một đường xiên (vì B khác H). Do đó AH < AB.\nBước 3: Giải thích bằng góc: trong tam giác AHB vuông tại H, góc vuông ∠H là góc lớn nhất nên cạnh đối diện AB là cạnh lớn nhất, suy ra AB > AH.\nLoại trừ: AH > AB và AH = AB đều trái với định lí; có thể so sánh được vì định lí cho kết quả với mọi điểm B khác H.\nMẹo: đường thẳng ngắn nhất đến một đường là đường thẳng vuông góc với nó, ví dụ chiều rộng của con sông đo thẳng góc với bờ."
  },
  {
    "id": "M7_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp cạnh theo số đo góc",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có ∠A = 80° và ∠B = 45°. Sắp xếp độ dài ba cạnh theo thứ tự tăng dần ta được:",
    "options": [
      "AC < BC < AB",
      "AC < AB < BC",
      "AB < AC < BC",
      "BC < AB < AC"
    ],
    "correctIndex": 1,
    "hint": "Tính ∠C rồi ghép mỗi góc với cạnh đối diện; góc càng nhỏ thì cạnh đối diện càng ngắn.",
    "explanation": "Bước 1: ∠C = 180° - 80° - 45° = 55°. Ba góc là ∠B = 45° < ∠C = 55° < ∠A = 80°.\nBước 2: Cạnh đối diện ∠B là AC, đối diện ∠C là AB, đối diện ∠A là BC.\nBước 3: Góc nhỏ hơn thì cạnh đối diện ngắn hơn nên AC < AB < BC.\nKiểm tra: góc lớn nhất 80° là ∠A, cạnh đối diện BC dài nhất; góc nhỏ nhất 45° là ∠B, cạnh đối diện AC ngắn nhất, khớp với dãy AC < AB < BC.\nLỗi thường gặp: sắp xếp ngược chiều (BC < AB < AC); ghép góc với cạnh kề thay vì cạnh đối diện (ra AB < AC < BC); đổi chỗ hai cạnh giữa AB và BC.\nMẹo: viết bảng ghép cặp: góc B - cạnh AC, góc C - cạnh AB, góc A - cạnh BC."
  },
  {
    "id": "M7_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp góc theo độ dài cạnh",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có AB = 5 cm, BC = 7 cm, AC = 9 cm. Sắp xếp số đo ba góc theo thứ tự tăng dần ta được:",
    "options": [
      "∠A < ∠B < ∠C",
      "∠B < ∠A < ∠C",
      "∠C < ∠A < ∠B",
      "∠A < ∠C < ∠B"
    ],
    "correctIndex": 2,
    "hint": "Cạnh nào ngắn nhất thì góc đối diện với nó nhỏ nhất; xác định góc đối diện với từng cạnh.",
    "explanation": "Bước 1: Ba cạnh 5 cm, 7 cm, 9 cm thỏa 5 + 7 > 9 nên tam giác tồn tại. Thứ tự cạnh: AB < BC < AC.\nBước 2: Cạnh AB đối diện ∠C, cạnh BC đối diện ∠A, cạnh AC đối diện ∠B.\nBước 3: Cạnh ngắn hơn thì góc đối diện nhỏ hơn nên ∠C < ∠A < ∠B.\nKiểm tra: cạnh dài nhất AC = 9 cm đối diện ∠B nên ∠B là góc lớn nhất; cạnh ngắn nhất AB = 5 cm đối diện ∠C nên ∠C là góc nhỏ nhất.\nLỗi thường gặp: ghép cạnh với góc ở đầu mút (AB với ∠A hoặc ∠B) thay vì góc đối diện; sắp xếp ngược từ lớn đến nhỏ (ra ∠B < ∠A < ∠C).\nMẹo: góc đối diện với cạnh AB là góc ở đỉnh còn lại, tức ∠C."
  },
  {
    "id": "M7_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tìm cạnh nhỏ nhất từ tỉ lệ ba góc",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có số đo ba góc ∠A : ∠B : ∠C = 3 : 4 : 5. Cạnh nào của tam giác ngắn nhất?",
    "options": [
      "Cạnh BC",
      "Cạnh AC",
      "Cạnh AB",
      "Ba cạnh dài bằng nhau"
    ],
    "correctIndex": 0,
    "hint": "Dùng dãy tỉ số bằng nhau để tính số đo từng góc, rồi tìm cạnh đối diện với góc nhỏ nhất.",
    "explanation": "Bước 1: Gọi ∠A = 3k, ∠B = 4k, ∠C = 5k. Tổng ba góc bằng 180° nên 3k + 4k + 5k = 180°, suy ra 12k = 180° và k = 15°.\nBước 2: ∠A = 45°, ∠B = 60°, ∠C = 75°. Góc nhỏ nhất là ∠A = 45°.\nBước 3: Cạnh đối diện ∠A là BC nên BC là cạnh ngắn nhất.\nKiểm tra: 45° + 60° + 75° = 180°; góc lớn nhất ∠C đối diện cạnh AB nên AB dài nhất, còn BC ngắn nhất.\nLỗi thường gặp: chọn cạnh kề với góc nhỏ nhất (AB hoặc AC) thay vì cạnh đối diện; nghĩ rằng ba cạnh bằng nhau vì quên ba góc khác nhau.\nMẹo: thứ tự các cạnh ngược với thứ tự các góc đối diện chứ không phải thứ tự chữ cái."
  },
  {
    "id": "M7_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán thực tế: dây giữ cột",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Một cột thẳng đứng AH (H nằm trên mặt đất bằng phẳng) được giữ bằng bốn dây AB, AC, AD, AE buộc xuống đất tại B, C, D, E. Biết HB = 2 m, HC = 3,5 m, HD = 1,5 m, HE = 3 m. Thứ tự độ dài các dây từ ngắn đến dài là:",
    "options": [
      "AD < AB < AC < AE",
      "AB < AD < AE < AC",
      "AC < AE < AB < AD",
      "AD < AB < AE < AC"
    ],
    "correctIndex": 3,
    "hint": "Với các đường xiên cùng kẻ từ A, đường xiên nào có hình chiếu lớn hơn thì dài hơn.",
    "explanation": "Bước 1: AH vuông góc với mặt đất nên AB, AC, AD, AE là các đường xiên có hình chiếu lần lượt là HB, HC, HD, HE.\nBước 2: Định lí: trong các đường xiên kẻ từ một điểm đến một đường thẳng, đường xiên nào có hình chiếu lớn hơn thì dài hơn.\nBước 3: Sắp xếp các hình chiếu: HD = 1,5 < HB = 2 < HE = 3 < HC = 3,5. Do đó AD < AB < AE < AC.\nKiểm tra: dây xa chân cột nhất là AC (hình chiếu 3,5 m) và dây gần chân cột nhất là AD (hình chiếu 1,5 m), khớp với trật tự đã chọn.\nLỗi thường gặp: sắp xếp ngược (dây ở xa lại ngắn hơn); đổi chỗ AB và AD do so sánh nhầm 2 và 1,5; đổi chỗ AC và AE khi so sánh 3,5 và 3.\nMẹo: lập bảng ghép mỗi dây với hình chiếu của nó rồi sắp xếp theo số lớn dần."
  },
  {
    "id": "M7_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ giữa góc, cạnh và hình chiếu",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có ∠B = 70° và ∠C = 50°. Kẻ AH vuông góc với BC tại H (H thuộc cạnh BC). Khẳng định nào dưới đây đúng?",
    "options": [
      "AB > AC và HB > HC",
      "AB < AC và HB < HC",
      "AB < AC và HB > HC",
      "AB > AC và HB < HC"
    ],
    "correctIndex": 1,
    "hint": "So sánh AB và AC nhờ quan hệ góc - cạnh, rồi so sánh các hình chiếu HB và HC nhờ quan hệ đường xiên - hình chiếu.",
    "explanation": "Bước 1: Vì ∠C = 50° nhỏ hơn ∠B = 70° nên cạnh đối diện ∠C là AB ngắn hơn cạnh đối diện ∠B là AC, tức AB < AC.\nBước 2: AB và AC là hai đường xiên kẻ từ A đến BC, có hình chiếu lần lượt là HB và HC. Đường xiên nào ngắn hơn thì hình chiếu nhỏ hơn nên từ AB < AC suy ra HB < HC.\nBước 3: Vậy cả hai bất đẳng thức đồng thời là AB < AC và HB < HC.\nKiểm tra: ∠BAH = 90° - 70° = 20° nhỏ hơn ∠CAH = 90° - 50° = 40°, nên H nằm gần B hơn C, phù hợp với HB < HC.\nLỗi thường gặp: nhầm cạnh đối diện của ∠B và ∠C (ra AB > AC); cho rằng đường xiên ngắn hơn thì hình chiếu lớn hơn (ra HB > HC).\nMẹo: đường xiên và hình chiếu của nó luôn \"cùng tăng, cùng giảm\"."
  },
  {
    "id": "M7_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Sắp xếp đoạn thẳng trong tam giác vuông",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Cho tam giác ABC vuông tại A, điểm D nằm giữa A và C (D khác A, C). Khẳng định nào dưới đây đúng?",
    "options": [
      "BD < AB < BC",
      "AB < BC < BD",
      "AB < BD < BC",
      "BD < BC < AB"
    ],
    "correctIndex": 2,
    "hint": "AB vuông góc với AC nên AB là đường vuông góc, còn BD và BC là hai đường xiên có hình chiếu AD và AC.",
    "explanation": "Bước 1: Tam giác ABC vuông tại A nên BA vuông góc với đường thẳng AC. Từ B kẻ đến đường thẳng AC có đường vuông góc là BA, các đường xiên là BD và BC.\nBước 2: Đường vuông góc ngắn hơn mọi đường xiên nên AB < BD và AB < BC.\nBước 3: Hình chiếu của BD là AD, hình chiếu của BC là AC, mà D nằm giữa A và C nên AD < AC. Đường xiên có hình chiếu nhỏ hơn thì ngắn hơn nên BD < BC.\nBước 4: Kết hợp: AB < BD < BC.\nLỗi thường gặp: cho rằng BD là cạnh ngắn nhất vì D ở giữa; hoặc cho rằng AB lớn nhất vì nhìn hình mà không áp dụng quan hệ đường vuông góc - đường xiên.\nMẹo: trong tam giác vuông, cạnh huyền BC lớn hơn mọi đoạn nối B với điểm trên cạnh góc vuông AC."
  },
  {
    "id": "M7_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ước lượng số đo góc từ quan hệ cạnh",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Tam giác ABC có ∠A = 70° và AB > AC. Khẳng định nào dưới đây đúng về số đo ∠B?",
    "options": [
      "∠B > 55°",
      "∠B < 55°",
      "∠B = 55°",
      "∠B > 70°"
    ],
    "correctIndex": 1,
    "hint": "AB > AC cho biết ∠C > ∠B; kết hợp ∠B + ∠C = 110° để tìm khoảng giá trị của ∠B.",
    "explanation": "Bước 1: ∠B + ∠C = 180° - 70° = 110°.\nBước 2: AB > AC, mà AB đối diện ∠C và AC đối diện ∠B nên ∠C > ∠B.\nBước 3: Nếu ∠B ≥ 55° thì ∠C > ∠B ≥ 55° nên ∠B + ∠C > 110°, mâu thuẫn. Vậy ∠B < 55°.\nKiểm tra: chọn ∠B = 50° thì ∠C = 60° thỏa ∠C > ∠B và tổng 110°; điều đó cho thấy ∠B < 55° là hợp lí.\nLoại trừ: ∠B = 55° kéo theo ∠C = 55° (hai góc bằng nhau, khi đó AB = AC, trái giả thiết); ∠B > 55° và ∠B > 70° đều làm tổng hai góc vượt quá 110°.\nMẹo: hai góc có tổng cố định thì góc nhỏ hơn luôn nhỏ hơn nửa tổng."
  },
  {
    "id": "M7_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết ba đoạn thẳng lập thành tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Bộ ba độ dài nào dưới đây là độ dài ba cạnh của một tam giác?",
    "options": [
      "2 cm, 3 cm, 6 cm",
      "1 cm, 2 cm, 3 cm",
      "3 cm, 4 cm, 5 cm",
      "4 cm, 4 cm, 9 cm"
    ],
    "correctIndex": 2,
    "hint": "Ba đoạn lập thành tam giác khi tổng hai đoạn bất kì luôn lớn hơn đoạn còn lại; kiểm tra với đoạn dài nhất.",
    "explanation": "Bước 1: Ba đoạn thẳng là ba cạnh của một tam giác khi tổng hai đoạn bất kì lớn hơn đoạn còn lại; chỉ cần kiểm tra tổng hai đoạn ngắn so với đoạn dài nhất.\nBước 2: Với 3, 4, 5: 3 + 4 = 7 > 5 nên thỏa. Với 2, 3, 6: 2 + 3 = 5 < 6 nên không thỏa. Với 1, 2, 3: 1 + 2 = 3, bằng chứ không lớn hơn nên không thỏa. Với 4, 4, 9: 4 + 4 = 8 < 9 nên không thỏa.\nBước 3: Chỉ bộ ba 3 cm, 4 cm, 5 cm lập thành tam giác.\nKiểm tra: 3 + 5 = 8 > 4 và 4 + 5 = 9 > 3 cũng thỏa.\nLỗi thường gặp: cho phép tổng hai cạnh nhỏ bằng cạnh lớn (1, 2, 3 chỉ cho ba điểm thẳng hàng, không phải tam giác); chỉ so sánh tổng của hai cạnh lớn với cạnh nhỏ.\nMẹo: luôn lấy hai đoạn ngắn nhất cộng lại rồi so với đoạn dài nhất."
  },
  {
    "id": "M7_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Bất đẳng thức tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Với mọi tam giác ABC, khẳng định nào dưới đây luôn đúng?",
    "options": [
      "AB + BC = AC",
      "AB + BC < AC",
      "AB + AC > BC",
      "AC - AB > BC"
    ],
    "correctIndex": 2,
    "hint": "Tổng độ dài hai cạnh bất kì của tam giác luôn lớn hơn độ dài cạnh còn lại.",
    "explanation": "Bước 1: Bất đẳng thức tam giác: trong một tam giác, tổng độ dài hai cạnh bất kì lớn hơn độ dài cạnh còn lại; hiệu hai cạnh bất kì nhỏ hơn cạnh còn lại.\nBước 2: Áp dụng cho tam giác ABC: AB + AC > BC là đúng với mọi tam giác.\nBước 3: Loại trừ: AB + BC < AC trái với bất đẳng thức tam giác (tổng hai cạnh phải lớn hơn cạnh còn lại); AB + BC = AC chỉ xảy ra khi ba điểm A, B, C thẳng hàng; AC - AB > BC nghĩa là AC > AB + BC, cũng trái với bất đẳng thức tam giác.\nKiểm tra: lấy tam giác 3, 4, 5: 3 + 4 > 5 đúng, còn 3 + 5 < 4 hay 5 - 3 > 4 đều sai.\nMẹo: đường thẳng từ A đến B ngắn hơn đường gấp khúc từ A đến C rồi đến B."
  },
  {
    "id": "M7_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Độ dài cạnh thứ ba của tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Một tam giác có hai cạnh dài 3 cm và 8 cm. Độ dài cạnh thứ ba có thể là:",
    "options": [
      "7 cm",
      "4 cm",
      "12 cm",
      "11 cm"
    ],
    "correctIndex": 0,
    "hint": "Cạnh thứ ba phải lớn hơn hiệu và nhỏ hơn tổng của hai cạnh đã cho.",
    "explanation": "Bước 1: Gọi cạnh thứ ba là c. Theo bất đẳng thức tam giác: 8 - 3 < c < 8 + 3.\nBước 2: Suy ra 5 < c < 11. Ta thử từng giá trị: 7 nằm trong khoảng (5; 11).\nBước 3: Vậy cạnh thứ ba có thể dài 7 cm.\nKiểm tra: ba cạnh 3, 7, 8 thỏa 3 + 7 = 10 > 8, 3 + 8 = 11 > 7, 7 + 8 = 15 > 3.\nLoại trừ: 4 cm nhỏ hơn hiệu 5 cm; 11 cm bằng tổng 3 + 8 (khi đó ba điểm thẳng hàng); 12 cm lớn hơn tổng.\nMẹo: độ dài cạnh thứ ba nằm trong khoảng giữa hiệu và tổng của hai cạnh đã biết."
  },
  {
    "id": "M7_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm số giá trị nguyên của cạnh thứ ba",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Một tam giác có hai cạnh dài 5 cm và 9 cm, cạnh thứ ba có độ dài là một số nguyên (cm). Có bao nhiêu giá trị nguyên của cạnh thứ ba?",
    "options": [
      "8 giá trị",
      "11 giá trị",
      "9 giá trị",
      "10 giá trị"
    ],
    "correctIndex": 2,
    "hint": "Tìm khoảng giá trị của cạnh thứ ba (hiệu < c < tổng) rồi đếm các số nguyên nằm trong khoảng, không tính hai đầu mút.",
    "explanation": "Bước 1: Gọi cạnh thứ ba là c cm. Theo bất đẳng thức tam giác: 9 - 5 < c < 9 + 5, tức là 4 < c < 14.\nBước 2: Các số nguyên thỏa mãn là c = 5, 6, 7, 8, 9, 10, 11, 12, 13.\nBước 3: Đếm được 13 - 5 + 1 = 9 giá trị.\nKiểm tra: c = 4 cho ba cạnh 4, 5, 9 có 4 + 5 = 9 (không lập thành tam giác) nên loại; c = 14 cho 5 + 9 = 14 cũng bị loại.\nLỗi thường gặp: tính cả hai đầu mút c = 4 và c = 14 (ra 11 giá trị); tính một đầu mút (ra 10 giá trị); bỏ sót một giá trị khi đếm (ra 8 giá trị).\nMẹo: số số nguyên từ a đến b là b - a + 1."
  },
  {
    "id": "M7_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Chu vi tam giác cân",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Một tam giác cân có hai cạnh dài 4 cm và 9 cm. Chu vi của tam giác đó là:",
    "options": [
      "22 cm",
      "26 cm",
      "17 cm",
      "13 cm"
    ],
    "correctIndex": 0,
    "hint": "Tam giác cân có hai cạnh bằng nhau; thử cả hai trường hợp rồi kiểm tra bất đẳng thức tam giác.",
    "explanation": "Bước 1: Tam giác cân có hai cạnh bằng nhau nên ba cạnh là (4; 4; 9) hoặc (4; 9; 9).\nBước 2: Trường hợp (4; 4; 9): 4 + 4 = 8 < 9, vi phạm bất đẳng thức tam giác nên loại. Trường hợp (4; 9; 9): 4 + 9 = 13 > 9 nên thỏa.\nBước 3: Chu vi là 4 + 9 + 9 = 22 (cm).\nKiểm tra: ba cạnh 4, 9, 9 thỏa mọi bất đẳng thức: 4 + 9 > 9, 9 + 9 > 4.\nLỗi thường gặp: chọn cạnh bên là 4 cm nên ra chu vi 17 cm (tam giác không tồn tại); cộng cả bốn số 4 + 4 + 9 + 9 = 26 cm; cộng hai cạnh khác nhau 4 + 9 = 13 cm mà quên cạnh thứ ba.\nMẹo: khi một cạnh quá ngắn so với cạnh kia, cạnh bên của tam giác cân thường là cạnh dài."
  },
  {
    "id": "M7_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cạnh thứ ba là số nguyên tố",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Một tam giác có hai cạnh dài 4 cm và 7 cm, độ dài cạnh thứ ba là một số nguyên tố (cm). Tập hợp các giá trị có thể của cạnh thứ ba là:",
    "options": [
      "x ∈ {2; 3; 5; 7}",
      "x ∈ {3; 5; 7}",
      "x ∈ {5; 7}",
      "x ∈ {5; 7; 11}"
    ],
    "correctIndex": 2,
    "hint": "Tìm khoảng giá trị của cạnh thứ ba bằng bất đẳng thức tam giác rồi chọn các số nguyên tố trong khoảng đó.",
    "explanation": "Bước 1: Gọi cạnh thứ ba là x cm. Theo bất đẳng thức tam giác: 7 - 4 < x < 7 + 4, tức là 3 < x < 11.\nBước 2: Các số nguyên tố trong khoảng (3; 11) là 5 và 7 (số 3 và số 11 nằm ở đầu mút nên không được chọn).\nBước 3: Vậy x ∈ {5; 7}.\nKiểm tra: với x = 5 thì 4 + 5 > 7; với x = 7 thì 4 + 7 > 7 đều thỏa; với x = 3 thì 3 + 4 = 7 (không lập thành tam giác).\nLỗi thường gặp: lấy cả đầu mút 3 (ra {3; 5; 7}) hoặc 11 (ra {5; 7; 11}); lấy cả các số nguyên tố nhỏ hơn 3 như 2 (ra {2; 3; 5; 7}).\nMẹo: khoảng giá trị là khoảng mở nên hai đầu mút không bao giờ được chọn."
  },
  {
    "id": "M7_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán thực tế: khoảng cách giữa ba địa điểm",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Bạn Lan đi từ nhà đến bưu điện dài 800 m, rồi từ bưu điện đến trường dài 600 m. Ba địa điểm nhà, bưu điện, trường không thẳng hàng. Khoảng cách thẳng từ nhà đến trường có thể là:",
    "options": [
      "1 400 m",
      "200 m",
      "1 500 m",
      "1 100 m"
    ],
    "correctIndex": 3,
    "hint": "Ba điểm không thẳng hàng tạo thành một tam giác; khoảng cách cần tìm nằm giữa hiệu và tổng của hai đoạn đã biết.",
    "explanation": "Bước 1: Ba địa điểm không thẳng hàng tạo thành một tam giác có hai cạnh 800 m và 600 m. Gọi d là khoảng cách nhà - trường.\nBước 2: Theo bất đẳng thức tam giác: 800 - 600 < d < 800 + 600, tức là 200 < d < 1 400.\nBước 3: Trong các giá trị đã cho chỉ có 1 100 m nằm trong khoảng (200; 1 400).\nKiểm tra: ba cạnh 600, 800, 1 100 thỏa 600 + 800 = 1 400 > 1 100 và 600 + 1 100 > 800.\nLoại trừ: 1 400 m bằng tổng hai đoạn nên ba điểm sẽ thẳng hàng; 1 500 m lớn hơn tổng nên không thể có; 200 m bằng hiệu nên ba điểm cũng thẳng hàng.\nMẹo: đường thẳng nối hai điểm luôn ngắn hơn đường đi qua điểm thứ ba (nếu không thẳng hàng)."
  },
  {
    "id": "M7_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tìm lỗi sai khi kiểm tra điều kiện tam giác",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Bạn Hùng lập luận: Ba đoạn 3 cm, 4 cm, 8 cm có 3 + 8 > 4 và 4 + 8 > 3 nên chúng là ba cạnh của một tam giác. Nhận xét nào dưới đây đúng?",
    "options": [
      "Lập luận đúng vì chỉ cần hai bất đẳng thức là đủ để lập thành tam giác",
      "Lập luận đúng và tam giác tạo thành là một tam giác tù không cân",
      "Lập luận thiếu bước kiểm tra tổng hai đoạn ngắn: 3 + 4 = 7 < 8 nên không có tam giác",
      "Lập luận sai vì tổng ba đoạn 3 + 4 + 8 = 15 không chia hết cho 3"
    ],
    "correctIndex": 2,
    "hint": "Cần kiểm tra cả ba bất đẳng thức; bất đẳng thức khó thỏa nhất là tổng hai đoạn ngắn so với đoạn dài nhất.",
    "explanation": "Bước 1: Ba đoạn là ba cạnh của một tam giác khi tổng hai đoạn bất kì đều lớn hơn đoạn còn lại, tức là phải kiểm tra đủ cả ba bất đẳng thức.\nBước 2: Bạn Hùng mới kiểm tra hai bất đẳng thức đều chứa đoạn 8 cm ở vế trái. Bất đẳng thức còn lại là 3 + 4 > 8, mà 3 + 4 = 7 < 8, nên không thỏa.\nBước 3: Do đó ba đoạn 3 cm, 4 cm, 8 cm không lập thành tam giác; lập luận của bạn Hùng thiếu một bước và kết luận sai.\nLoại trừ: không thể chỉ kiểm tra hai bất đẳng thức; vì tam giác không tồn tại nên không bàn đến dạng tù hay nhọn; việc tổng ba cạnh chia hết cho 3 hay không không liên quan đến điều kiện tồn tại tam giác.\nMẹo: kiểm tra duy nhất bất đẳng thức \"hai đoạn ngắn nhất cộng lại phải lớn hơn đoạn dài nhất\" là đủ."
  },
  {
    "id": "M7_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Bất đẳng thức tam giác với điểm trong tam giác",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Cho điểm M nằm trong tam giác ABC (không nằm trên các cạnh). Khẳng định nào dưới đây luôn đúng?",
    "options": [
      "MB + MC > AB + AC",
      "MA + MB = AB",
      "MA + MB < AB",
      "MB + MC < AB + AC"
    ],
    "correctIndex": 3,
    "hint": "Kéo dài BM cắt AC tại E rồi áp dụng bất đẳng thức tam giác cho các tam giác ABE và MEC.",
    "explanation": "Bước 1: Kéo dài BM cắt AC tại E. Trong tam giác ABE: BE < AB + AE, tức MB + ME < AB + AE. (1)\nBước 2: Trong tam giác MEC: MC < ME + EC. (2)\nBước 3: Cộng (1) và (2): MB + ME + MC < AB + AE + ME + EC, suy ra MB + MC < AB + AE + EC = AB + AC.\nKiểm tra: lấy tam giác đều cạnh 1 và M là tâm: MB = MC ≈ 0,58, tổng ≈ 1,15 < AB + AC = 2, đúng.\nLoại trừ: MB + MC > AB + AC trái với kết quả vừa chứng minh; MA + MB < AB vi phạm bất đẳng thức tam giác MAB (thực tế MA + MB > AB); MA + MB = AB chỉ xảy ra khi M nằm trên cạnh AB, trái với giả thiết M nằm trong tam giác.\nMẹo: điểm nằm trong tam giác thì đường gấp khúc qua nó luôn ngắn hơn đường gấp khúc ngoài."
  },
  {
    "id": "M7_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm tam giác có chu vi cho trước",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Có bao nhiêu tam giác (không kể thứ tự các cạnh) mà độ dài ba cạnh là các số nguyên dương (cm) và chu vi bằng 7 cm?",
    "options": [
      "1 tam giác",
      "3 tam giác",
      "2 tam giác",
      "4 tam giác"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê các bộ ba (a, b, c) có a ≤ b ≤ c và tổng bằng 7, rồi loại các bộ ba không thỏa bất đẳng thức tam giác.",
    "explanation": "Bước 1: Gọi ba cạnh là a ≤ b ≤ c với a + b + c = 7. Liệt kê các bộ ba: (1; 1; 5), (1; 2; 4), (1; 3; 3), (2; 2; 3).\nBước 2: Kiểm tra a + b > c: (1; 1; 5) có 2 < 5 nên loại; (1; 2; 4) có 3 < 4 nên loại; (1; 3; 3) có 4 > 3 thỏa; (2; 2; 3) có 4 > 3 thỏa.\nBước 3: Chỉ có hai bộ ba hợp lệ nên có 2 tam giác (cả hai đều là tam giác cân).\nKiểm tra: không còn bộ ba nào khác vì nếu a = 3 thì b, c ≥ 3 nên tổng ≥ 9 > 7.\nLỗi thường gặp: đếm cả bốn bộ ba mà quên kiểm tra bất đẳng thức tam giác (ra 4); bỏ sót hoặc đếm sai một bộ ba (ra 3 hoặc 1).\nMẹo: với chu vi cố định, cạnh lớn nhất phải nhỏ hơn nửa chu vi (ở đây nhỏ hơn 3,5 cm)."
  },
  {
    "id": "M7_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm trọng tâm của tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Trọng tâm của một tam giác là:",
    "options": [
      "Điểm nằm trên cạnh dài nhất của tam giác",
      "Điểm chung của ba đường trung tuyến",
      "Chân đường vuông góc hạ từ một đỉnh",
      "Trung điểm của một cạnh của tam giác"
    ],
    "correctIndex": 1,
    "hint": "Trọng tâm là giao điểm chung của cả ba đường trung tuyến.",
    "explanation": "Bước 1: Đường trung tuyến của tam giác là đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện. Mỗi tam giác có ba đường trung tuyến.\nBước 2: Ba đường trung tuyến của một tam giác cùng đi qua một điểm; điểm đó gọi là trọng tâm của tam giác.\nBước 3: Vậy trọng tâm là điểm chung của ba đường trung tuyến.\nLoại trừ: trung điểm của một cạnh chỉ là chân của một đường trung tuyến; điểm nằm trên cạnh dài nhất không phải là trọng tâm vì trọng tâm luôn nằm bên trong tam giác; chân đường vuông góc hạ từ một đỉnh liên quan đến đường cao chứ không phải trung tuyến.\nMẹo ghi nhớ: trọng tâm là điểm cân bằng của một tấm bìa hình tam giác đồng chất."
  },
  {
    "id": "M7_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất của trọng tâm",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có AM là đường trung tuyến, G là trọng tâm. Khẳng định nào sau đây đúng?",
    "options": [
      "AG = 1/2 AM",
      "AG = 2/3 AM",
      "AG = 1/3 AM",
      "AG = 3/2 AM"
    ],
    "correctIndex": 1,
    "hint": "Trọng tâm cách đỉnh một khoảng bằng hai phần ba độ dài đường trung tuyến đi qua đỉnh ấy.",
    "explanation": "Bước 1: Tính chất: trọng tâm của tam giác cách mỗi đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến đi qua đỉnh đó.\nBước 2: Với trung tuyến AM và trọng tâm G thì AG = 2/3 AM, đồng thời GM = 1/3 AM và AG = 2GM.\nBước 3: Vậy AG = 2/3 AM.\nLoại trừ: AG = 1/3 AM là độ dài của GM chứ không phải AG; AG = 1/2 AM sẽ đặt G là trung điểm của AM, không đúng; AG = 3/2 AM làm AG dài hơn cả AM, vô lí vì G nằm giữa A và M.\nKiểm tra: AG + GM = 2/3 AM + 1/3 AM = AM.\nMẹo: phần gần đỉnh chiếm 2 phần, phần gần trung điểm chiếm 1 phần trong tổng 3 phần."
  },
  {
    "id": "M7_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính độ dài AG khi biết trung tuyến",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có trung tuyến AM = 9 cm và G là trọng tâm. Độ dài đoạn AG là:",
    "options": [
      "6 cm",
      "3 cm",
      "13,5 cm",
      "4,5 cm"
    ],
    "correctIndex": 0,
    "hint": "Dùng AG = 2/3 AM với AM = 9 cm.",
    "explanation": "Bước 1: G là trọng tâm nên AG = 2/3 AM.\nBước 2: Thay AM = 9 cm: AG = 2/3 · 9 = 6 (cm).\nBước 3: Vậy AG = 6 cm (và GM = 9 - 6 = 3 cm, bằng một nửa AG).\nKiểm tra: AG + GM = 6 + 3 = 9 = AM, và AG = 2GM, khớp với tính chất trọng tâm.\nLỗi thường gặp: lấy một nửa của AM (4,5 cm) vì tưởng G là trung điểm của AM; lấy 1/3 của AM (3 cm, đó là GM chứ không phải AG); lấy 3/2 của AM (13,5 cm) vì đảo ngược tỉ số 2/3.\nMẹo: chia trung tuyến thành 3 phần bằng nhau, mỗi phần dài 3 cm, AG chiếm 2 phần."
  },
  {
    "id": "M7_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính trung tuyến khi biết GM",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có AM là trung tuyến, G là trọng tâm và GM = 5 cm. Độ dài trung tuyến AM là:",
    "options": [
      "10 cm",
      "25 cm",
      "7,5 cm",
      "15 cm"
    ],
    "correctIndex": 3,
    "hint": "GM bằng 1/3 AM; suy ra AM bằng ba lần GM.",
    "explanation": "Bước 1: G là trọng tâm nên GM = 1/3 AM, tức AM = 3 · GM.\nBước 2: Thay GM = 5 cm: AM = 3 · 5 = 15 (cm).\nBước 3: Vậy trung tuyến AM dài 15 cm (khi đó AG = 2GM = 10 cm).\nKiểm tra: AG = 2GM = 10 cm, AG + GM = 10 + 5 = 15 cm = AM; ngoài ra AG = 2/3 · 15 = 10 cm, khớp.\nLỗi thường gặp: chỉ tìm AG = 2GM = 10 cm mà quên cộng thêm GM; lấy 1,5 lần GM (7,5 cm); nhân GM với 5 (25 cm).\nMẹo: AM gồm 3 phần bằng nhau, GM là 1 phần nên AM = 3GM."
  },
  {
    "id": "M7_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Kết hợp trọng tâm và trung điểm",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có BC = 18 cm, AM là trung tuyến (M thuộc BC), G là trọng tâm và GM = 4 cm. Tổng AG + BM bằng:",
    "options": [
      "21 cm",
      "12 cm",
      "13 cm",
      "17 cm"
    ],
    "correctIndex": 3,
    "hint": "M là trung điểm của BC nên BM bằng một nửa BC; AG gấp đôi GM.",
    "explanation": "Bước 1: M là trung điểm của BC nên BM = BC : 2 = 18 : 2 = 9 (cm).\nBước 2: G là trọng tâm nên AG = 2GM = 2 · 4 = 8 (cm).\nBước 3: AG + BM = 8 + 9 = 17 (cm).\nKiểm tra: AM = AG + GM = 8 + 4 = 12 cm và AG = 2/3 AM = 8 cm, khớp.\nLỗi thường gặp: cộng GM + BM = 4 + 9 = 13 cm; cộng AG + GM = 12 cm (đó là AM); cộng AM + BM = 12 + 9 = 21 cm.\nMẹo: viết ra từng đoạn cần tìm (AG, BM) rồi mới cộng để tránh nhầm đoạn."
  },
  {
    "id": "M7_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Hai trung tuyến cắt nhau tại trọng tâm",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có hai trung tuyến BN và CP cắt nhau tại G. Biết BN = 15 cm và CP = 18 cm. Tổng GB + GC bằng:",
    "options": [
      "22 cm",
      "33 cm",
      "16 cm",
      "11 cm"
    ],
    "correctIndex": 0,
    "hint": "GB = 2/3 BN và GC = 2/3 CP, vì G là trọng tâm của tam giác.",
    "explanation": "Bước 1: G là giao điểm của hai trung tuyến nên là trọng tâm. Do đó GB = 2/3 BN và GC = 2/3 CP.\nBước 2: GB = 2/3 · 15 = 10 (cm); GC = 2/3 · 18 = 12 (cm).\nBước 3: GB + GC = 10 + 12 = 22 (cm).\nKiểm tra: GN = 15 - 10 = 5 cm và GP = 18 - 12 = 6 cm; GB = 2GN và GC = 2GP, đúng tính chất trọng tâm.\nLỗi thường gặp: cộng nguyên cả hai trung tuyến 15 + 18 = 33 cm; tính nhầm phần ngắn của mỗi trung tuyến (1/3) nên ra 5 + 6 = 11 cm; lấy 2/3 của BN nhưng 1/3 của CP nên ra 10 + 6 = 16 cm.\nMẹo: tổng GB + GC bằng 2/3 của tổng BN + CP = 2/3 · 33 = 22."
  },
  {
    "id": "M7_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán thực tế: điểm cân bằng của tấm bìa",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Một tấm bìa đồng chất hình tam giác ABC được giữ thăng bằng bằng đầu ngón tay đặt tại trọng tâm G. Đo được khoảng cách từ G đến đỉnh A là 8 cm. Độ dài đường trung tuyến kẻ từ A là:",
    "options": [
      "24 cm",
      "16 cm",
      "12 cm",
      "4 cm"
    ],
    "correctIndex": 2,
    "hint": "Điểm cân bằng của tấm bìa là trọng tâm; khoảng cách từ trọng tâm đến đỉnh bằng 2/3 trung tuyến.",
    "explanation": "Bước 1: Điểm cân bằng của tấm bìa tam giác đồng chất chính là trọng tâm G. Gọi AM là trung tuyến kẻ từ A thì AG = 2/3 AM.\nBước 2: Với AG = 8 cm: AM = AG : 2/3 = 8 · 3/2 = 12 (cm).\nBước 3: Vậy trung tuyến kẻ từ A dài 12 cm (khi đó GM = 4 cm).\nKiểm tra: AG = 2/3 · 12 = 8 cm và GM = 1/3 · 12 = 4 cm, khớp với dữ kiện.\nLỗi thường gặp: nhân đôi 8 cm thành 16 cm (coi AM = 2AG); chỉ tính GM = 4 cm mà quên cộng với AG; nhân 8 với 3 thành 24 cm.\nMẹo: AG chiếm 2 phần nên mỗi phần dài 4 cm và AM gồm 3 phần."
  },
  {
    "id": "M7_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tính trung tuyến từ biểu thức đại số",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Cho tam giác ABC, trung tuyến AM, trọng tâm G. Biết AG = (3x + 1) cm và GM = (x + 3) cm. Độ dài trung tuyến AM bằng:",
    "options": [
      "24 cm",
      "8 cm",
      "16 cm",
      "32 cm"
    ],
    "correctIndex": 0,
    "hint": "Vì G là trọng tâm nên AG = 2GM; lập phương trình tìm x rồi tính AM = AG + GM.",
    "explanation": "Bước 1: G là trọng tâm nên AG = 2GM, tức 3x + 1 = 2(x + 3) = 2x + 6.\nBước 2: Giải: 3x - 2x = 6 - 1 nên x = 5. Khi đó AG = 3·5 + 1 = 16 cm và GM = 5 + 3 = 8 cm.\nBước 3: AM = AG + GM = 16 + 8 = 24 (cm).\nKiểm tra: AG = 2/3 AM = 2/3 · 24 = 16 cm, đúng.\nLỗi thường gặp: chỉ lấy AG = 16 cm hoặc GM = 8 cm làm AM; nhân đôi AG thành 32 cm; đặt sai phương trình 3x + 1 = x + 3 (coi AG = GM) nên không ra x = 5.\nMẹo: phương trình tìm x luôn xuất phát từ AG = 2GM."
  },
  {
    "id": "M7_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng khoảng cách từ trọng tâm đến ba đỉnh",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có ba đường trung tuyến AM, BN, CP cắt nhau tại G. Biết tổng độ dài ba trung tuyến AM + BN + CP = 45 cm. Tổng GA + GB + GC bằng:",
    "options": [
      "22,5 cm",
      "60 cm",
      "15 cm",
      "30 cm"
    ],
    "correctIndex": 3,
    "hint": "Mỗi khoảng cách từ trọng tâm đến đỉnh bằng 2/3 trung tuyến tương ứng.",
    "explanation": "Bước 1: G là trọng tâm nên GA = 2/3 AM, GB = 2/3 BN, GC = 2/3 CP.\nBước 2: Cộng ba đẳng thức: GA + GB + GC = 2/3 (AM + BN + CP).\nBước 3: Thay AM + BN + CP = 45 cm: GA + GB + GC = 2/3 · 45 = 30 (cm).\nKiểm tra: phần còn lại GM + GN + GP = 1/3 · 45 = 15 cm, mà 30 + 15 = 45 cm = tổng ba trung tuyến, khớp.\nLỗi thường gặp: lấy 1/3 của tổng (15 cm, đó là GM + GN + GP); lấy một nửa (22,5 cm); nhân 4/3 (60 cm).\nMẹo: với tổng ba trung tuyến bằng S thì tổng khoảng cách từ G đến ba đỉnh bằng 2S/3."
  },
  {
    "id": "M7_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Trung điểm của đoạn nối trọng tâm với đỉnh",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Tam giác ABC có hai trung tuyến BN, CP cắt nhau tại G, BN = 18 cm và CP = 24 cm. Gọi H là trung điểm của GB, K là trung điểm của GC. Tổng GH + GK bằng:",
    "options": [
      "14 cm",
      "21 cm",
      "28 cm",
      "7 cm"
    ],
    "correctIndex": 0,
    "hint": "Tính GB và GC trước (2/3 trung tuyến), rồi lấy một nửa mỗi đoạn để được GH, GK.",
    "explanation": "Bước 1: G là trọng tâm nên GB = 2/3 BN = 2/3 · 18 = 12 (cm) và GC = 2/3 CP = 2/3 · 24 = 16 (cm).\nBước 2: H là trung điểm của GB nên GH = GB : 2 = 6 cm; K là trung điểm của GC nên GK = GC : 2 = 8 cm.\nBước 3: GH + GK = 6 + 8 = 14 (cm).\nKiểm tra: GH + GK = 1/2 (GB + GC) = 1/2 · 28 = 14 cm, khớp.\nLỗi thường gặp: lấy một nửa của hai trung tuyến (9 + 12 = 21 cm) mà quên nhân 2/3; cộng GB + GC = 28 cm mà quên lấy một nửa; chia thêm một lần nữa nên ra 7 cm.\nMẹo: làm đúng thứ tự: lấy 2/3 trung tuyến, sau đó mới lấy một nửa."
  },
  {
    "id": "M7_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất ba đường phân giác của tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Gọi I là giao điểm của ba đường phân giác trong của tam giác ABC. Khẳng định nào sau đây đúng?",
    "options": [
      "I nằm trong tam giác và cách đều ba cạnh AB, BC, CA",
      "I nằm trong tam giác và cách đều ba đỉnh A, B, C",
      "I là trung điểm của một trong ba cạnh của tam giác",
      "I luôn trùng với đỉnh của một góc trong tam giác"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại: điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc đó.",
    "explanation": "Bước 1: Nhắc lại tính chất: điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc đó; ba đường phân giác của tam giác cùng đi qua một điểm.\nBước 2: Điểm I thuộc phân giác góc A nên khoảng cách từ I đến AB bằng khoảng cách từ I đến AC; I thuộc phân giác góc B nên khoảng cách từ I đến AB bằng khoảng cách từ I đến BC. Suy ra I cách đều ba cạnh AB, BC, CA. Vì các phân giác trong đều đi vào bên trong tam giác nên I nằm trong tam giác.\nBước 3: Loại trừ: cách đều ba đỉnh là tính chất của giao điểm ba đường trung trực, không phải của I; I không phải trung điểm của cạnh nào và không trùng với đỉnh nào.\nMẹo ghi nhớ: Phân giác thì cách đều CẠNH; trung trực thì cách đều ĐỈNH."
  },
  {
    "id": "M7_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất ba đường trung trực của tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Ba đường trung trực của tam giác ABC cắt nhau tại điểm O. Khẳng định nào sau đây luôn đúng?",
    "options": [
      "O cách đều ba đỉnh A, B, C: OA = OB = OC",
      "O luôn là trung điểm của một cạnh của tam giác",
      "O luôn nằm bên trong tam giác ABC (mọi trường hợp)",
      "O cách đều ba cạnh AB, BC, CA của tam giác"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại: điểm nằm trên đường trung trực của đoạn thẳng thì cách đều hai đầu đoạn thẳng đó.",
    "explanation": "Bước 1: Nhắc lại: điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai đầu mút của đoạn thẳng; ba đường trung trực của tam giác cùng đi qua một điểm O.\nBước 2: O nằm trên trung trực của AB nên OA = OB; O nằm trên trung trực của BC nên OB = OC. Suy ra OA = OB = OC, tức là O cách đều ba đỉnh của tam giác.\nBước 3: Loại trừ: cách đều ba cạnh là tính chất của giao điểm ba đường phân giác; O chỉ nằm trong tam giác khi tam giác nhọn (tam giác vuông thì O ở trung điểm cạnh huyền, tam giác tù thì O ở ngoài tam giác); O không phải lúc nào cũng là trung điểm của một cạnh.\nMẹo ghi nhớ: Trung trực thì cách đều ĐỈNH (đầu mút); phân giác thì cách đều CẠNH."
  },
  {
    "id": "M7_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm trực tâm của tam giác",
    "category": "geometry_triangles",
    "difficulty": "easy",
    "question": "Ba đường cao của một tam giác cùng đi qua một điểm. Điểm đó được gọi là gì?",
    "options": [
      "Trọng tâm của tam giác",
      "Trung điểm của một cạnh tam giác",
      "Trực tâm của tam giác",
      "Điểm cách đều ba đỉnh của tam giác"
    ],
    "correctIndex": 2,
    "hint": "Đường cao đi qua đỉnh và vuông góc với cạnh đối diện; hãy nhớ tên gọi riêng của điểm đồng quy của chúng.",
    "explanation": "Bước 1: Nhắc lại: đường cao của tam giác là đoạn thẳng kẻ từ một đỉnh và vuông góc với đường thẳng chứa cạnh đối diện.\nBước 2: Định lí: ba đường cao của một tam giác cùng đi qua một điểm; điểm đồng quy đó gọi là trực tâm của tam giác.\nBước 3: Loại trừ: giao điểm ba đường trung tuyến mới gọi là trọng tâm; trung điểm một cạnh chỉ là chân của đường trung tuyến; điểm cách đều ba đỉnh là giao điểm của ba đường trung trực.\nMẹo ghi nhớ: Đường cao đi với vuông góc và trực tâm; đường trung tuyến đi với trung điểm và trọng tâm."
  },
  {
    "id": "M7_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trực tâm của tam giác vuông",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC vuông tại A. Trực tâm H của tam giác ABC là điểm nào sau đây?",
    "options": [
      "Đỉnh A (H trùng với A)",
      "Trung điểm của cạnh huyền BC",
      "Chân đường cao hạ từ A xuống BC",
      "Một điểm nằm ngoài tam giác ABC"
    ],
    "correctIndex": 0,
    "hint": "Xét hai cạnh góc vuông AB và AC: chúng đóng vai trò là đường cao nào của tam giác?",
    "explanation": "Bước 1: Trực tâm là giao điểm của ba đường cao. Tam giác ABC vuông tại A nên AB ⊥ AC.\nBước 2: Vì AB ⊥ AC nên AB là đường cao hạ từ B xuống AC, còn AC là đường cao hạ từ C xuống AB. Hai đường cao này cắt nhau tại đúng đỉnh A. Đường cao thứ ba kẻ từ A xuống BC cũng đi qua A, nên cả ba đường cao đồng quy tại A. Vậy H trùng với đỉnh A.\nBước 3: Loại trừ: trung điểm cạnh huyền là tâm đường tròn đi qua ba đỉnh (giao các trung trực), không phải giao các đường cao; chân đường cao từ A chỉ là một điểm trên BC; trực tâm chỉ nằm ngoài tam giác khi tam giác là tam giác tù.\nMẹo ghi nhớ: Tam giác vuông thì trực tâm ở đỉnh góc vuông."
  },
  {
    "id": "M7_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính góc với tia phân giác của tam giác",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Tam giác ABC có ∠B = 50° và ∠C = 70°. Gọi AI là tia phân giác của ∠BAC (I là giao điểm ba đường phân giác). Số đo ∠BAI bằng",
    "options": [
      "30°",
      "35°",
      "25°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "Tìm ∠BAC nhờ tổng ba góc trong tam giác, sau đó chia đôi vì AI là tia phân giác.",
    "explanation": "Bước 1: Đọc đề: ∠B = 50°, ∠C = 70°; AI là tia phân giác của ∠BAC nên ∠BAI = ∠BAC : 2.\nBước 2: Tổng ba góc trong tam giác bằng 180° nên ∠BAC = 180° − 50° − 70° = 60°.\nBước 3: ∠BAI = 60° : 2 = 30°, ứng với đáp án đúng là 30°.\nKiểm tra: ∠BAI + ∠IAC = 30° + 30° = 60° = ∠BAC (đúng).\nLỗi thường gặp: quên chia đôi nên chọn 60°; hoặc nhầm lấy nửa góc B (25°) hay nửa góc C (35°) thay vì nửa góc A.\nMẹo: Tia phân giác của góc nào thì chia đôi chính góc đó."
  },
  {
    "id": "M7_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Độ dài với giao điểm ba đường trung trực",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Cho tam giác ABC, O là giao điểm của ba đường trung trực. Biết OA = 5 cm và BC = 6 cm. Chu vi tam giác OBC bằng",
    "options": [
      "15 cm",
      "16 cm",
      "11 cm",
      "18 cm"
    ],
    "correctIndex": 1,
    "hint": "O cách đều ba đỉnh, nên OB và OC bằng độ dài nào đã cho? Sau đó cộng ba cạnh của tam giác OBC.",
    "explanation": "Bước 1: O là giao điểm ba đường trung trực nên O cách đều ba đỉnh: OA = OB = OC. Với OA = 5 cm suy ra OB = OC = 5 cm.\nBước 2: Chu vi tam giác OBC bằng OB + OC + BC = 5 + 5 + 6.\nBước 3: Kết quả 16 cm, ứng với đáp án đúng là 16 cm (tam giác OBC tồn tại vì 5 + 5 > 6).\nKiểm tra: ba cạnh 5, 5, 6 thoả bất đẳng thức tam giác và có tổng bằng 16.\nLỗi thường gặp: chỉ cộng OA + BC = 11 cm (quên mất OC); cho rằng cả ba cạnh đều bằng 5 nên được 15 cm; hoặc lấy 3 · 6 = 18 cm.\nMẹo: Gặp giao điểm ba trung trực, nghĩ ngay đến ba khoảng cách tới ba đỉnh bằng nhau."
  },
  {
    "id": "M7_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ứng dụng đường trung trực trong thực tế",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Ba thôn A, B, C không thẳng hàng. Người ta muốn đặt một trạm y tế sao cho trạm cách đều cả ba thôn. Trạm y tế nên đặt tại",
    "options": [
      "giao điểm ba đường trung tuyến của tam giác ABC",
      "giao điểm ba đường phân giác của tam giác ABC",
      "giao điểm ba đường trung trực của tam giác ABC",
      "giao điểm ba đường cao của tam giác ABC"
    ],
    "correctIndex": 2,
    "hint": "Cách đều ba thôn nghĩa là cách đều ba đỉnh hay cách đều ba cạnh của tam giác ABC?",
    "explanation": "Bước 1: Đọc đề: cần một điểm cách đều ba thôn A, B, C, tức là cách đều ba đỉnh của tam giác ABC.\nBước 2: Điểm cách đều hai đầu mút đoạn AB nằm trên đường trung trực của AB; tương tự với BC và CA. Ba đường trung trực của tam giác cùng đi qua một điểm nên điểm đó cách đều A, B, C.\nBước 3: Vậy trạm y tế đặt tại giao điểm ba đường trung trực. Loại trừ: giao điểm ba đường phân giác cách đều ba cạnh (ba con đường), không cách đều ba thôn; trực tâm và trọng tâm nói chung đều không cách đều ba đỉnh.\nMẹo: Đề nói cách đều ba điểm thì dùng trung trực; cách đều ba đường thẳng thì dùng phân giác."
  },
  {
    "id": "M7_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tìm phát biểu sai về các đường đồng quy",
    "category": "geometry_triangles",
    "difficulty": "medium",
    "question": "Phát biểu nào sau đây là SAI?",
    "options": [
      "Trong tam giác vuông, trực tâm là đỉnh của góc vuông",
      "Trong tam giác cân tại A, phân giác góc A cũng là đường cao",
      "Trong tam giác tù, trực tâm nằm bên trong tam giác",
      "Trong tam giác đều, trực tâm trùng với giao điểm ba đường trung trực"
    ],
    "correctIndex": 2,
    "hint": "Nhớ ba vị trí của trực tâm: tam giác nhọn, tam giác vuông và tam giác tù khác nhau ra sao?",
    "explanation": "Bước 1: Nhắc lại vị trí trực tâm: tam giác nhọn thì trực tâm nằm trong tam giác; tam giác vuông thì trực tâm trùng đỉnh góc vuông; tam giác tù thì trực tâm nằm ngoài tam giác.\nBước 2: Xét từng phát biểu. Trong tam giác tù, hai đường cao hạ từ hai đỉnh nhọn nằm ngoài tam giác và cắt nhau ở ngoài, nên phát biểu trực tâm nằm bên trong tam giác tù là SAI.\nBước 3: Các phát biểu còn lại đúng: tam giác đều có đường cao, trung tuyến, trung trực và phân giác trùng nhau nên trực tâm trùng giao điểm ba trung trực; trong tam giác cân tại A, phân giác góc A vừa là đường cao vừa là trung trực của BC; tam giác vuông có trực tâm là đỉnh góc vuông.\nMẹo: Nhớ ba vị trí: nhọn thì trong, vuông thì ở đỉnh, tù thì ở ngoài."
  },
  {
    "id": "M7_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Góc BIC với giao điểm ba đường phân giác",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Tam giác ABC cân tại A có ∠A = 40°. Hai tia phân giác của ∠B và ∠C cắt nhau tại I. Số đo ∠BIC bằng",
    "options": [
      "110°",
      "70°",
      "140°",
      "90°"
    ],
    "correctIndex": 0,
    "hint": "Tính ∠B và ∠C từ tam giác cân, chia đôi chúng, rồi xét tam giác IBC.",
    "explanation": "Bước 1: ∠A = 40° và tam giác cân tại A nên ∠B = ∠C = (180° − 40°) : 2 = 70°.\nBước 2: BI và CI là các tia phân giác nên ∠IBC = 70° : 2 = 35° và ∠ICB = 35°.\nBước 3: Trong tam giác IBC: ∠BIC = 180° − 35° − 35° = 110°, ứng với đáp án đúng là 110°.\nKiểm tra: 90° + ∠A : 2 = 90° + 20° = 110° (trùng khớp).\nLỗi thường gặp: lấy 180° − 40° = 140°; dừng ở ∠B = 70°; hoặc cho rằng ∠BIC = 90°.\nMẹo: Với I là giao điểm các phân giác, ∠BIC = 90° + ∠A : 2."
  },
  {
    "id": "M7_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Góc BHC với trực tâm tam giác nhọn",
    "category": "geometry_triangles",
    "difficulty": "hard",
    "question": "Cho tam giác nhọn ABC có ∠A = 55°, ∠B = 65°, ∠C = 60°. Kẻ BE ⊥ AC (E thuộc AC) và CF ⊥ AB (F thuộc AB). Gọi H là giao điểm của BE và CF. Số đo ∠BHC bằng",
    "options": [
      "55°",
      "125°",
      "145°",
      "115°"
    ],
    "correctIndex": 1,
    "hint": "Dùng hai tam giác vuông ABE, ACF để tìm ∠ABE và ∠ACF, sau đó xét tam giác HBC.",
    "explanation": "Bước 1: Đọc đề: tam giác ABC nhọn, BE ⊥ AC, CF ⊥ AB, H là trực tâm và nằm trong tam giác.\nBước 2: Tam giác ABE vuông tại E nên ∠ABE = 90° − 55° = 35°. Tam giác ACF vuông tại F nên ∠ACF = 90° − 55° = 35°. Do đó ∠HBC = ∠B − ∠ABE = 65° − 35° = 30° và ∠HCB = ∠C − ∠ACF = 60° − 35° = 25°.\nBước 3: Trong tam giác HBC: ∠BHC = 180° − 30° − 25° = 125°, ứng với đáp án đúng là 125°.\nKiểm tra: 180° − ∠A = 180° − 55° = 125° (trùng khớp).\nLỗi thường gặp: nhầm ∠BHC = ∠A = 55°; lấy 180° − ∠B = 115°; hoặc cộng 90° + 55° = 145°.\nMẹo: Với tam giác nhọn, ∠BHC = 180° − ∠A."
  },
  {
    "id": "M7_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Các yếu tố của hình hộp chữ nhật",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Hình hộp chữ nhật có tất cả bao nhiêu mặt, bao nhiêu đỉnh và bao nhiêu cạnh?",
    "options": [
      "6 mặt, 8 đỉnh, 12 cạnh",
      "8 mặt, 6 đỉnh, 12 cạnh",
      "6 mặt, 8 đỉnh, 10 cạnh",
      "6 mặt, 12 đỉnh, 8 cạnh"
    ],
    "correctIndex": 0,
    "hint": "Đếm theo đáy dưới, đáy trên và các cạnh bên nối hai đáy.",
    "explanation": "Bước 1: Nhắc lại cấu tạo hình hộp chữ nhật: các mặt đều là hình chữ nhật, mỗi mặt có 4 đỉnh và 4 cạnh.\nBước 2: Đếm: có 6 mặt (mặt trên, mặt dưới, trước, sau, trái, phải); 8 đỉnh (4 đỉnh ở đáy dưới và 4 đỉnh ở đáy trên); 12 cạnh (4 cạnh đáy dưới, 4 cạnh đáy trên và 4 cạnh bên).\nBước 3: Vậy hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh.\nKiểm tra: 12 cạnh gồm 4 cạnh chiều dài, 4 cạnh chiều rộng và 4 cạnh chiều cao.\nLoại trừ: 10 cạnh sai vì 4 + 4 + 4 = 12; các bộ số đổi chỗ số mặt, số đỉnh, số cạnh đều sai vì hình hộp không có 12 đỉnh hay 8 mặt.\nMẹo: Nhớ dãy 6 – 8 – 12 theo thứ tự mặt – đỉnh – cạnh."
  },
  {
    "id": "M7_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích hình lập phương",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Một khối rubik hình lập phương có cạnh dài 4 cm. Thể tích của khối rubik đó bằng",
    "options": [
      "96 cm³",
      "12 cm³",
      "64 cm³",
      "16 cm³"
    ],
    "correctIndex": 2,
    "hint": "Hình lập phương có ba kích thước bằng nhau, nên thể tích bằng tích của ba kích thước đó.",
    "explanation": "Bước 1: Hình lập phương có ba kích thước bằng nhau và bằng cạnh a, nên thể tích V = a · a · a = a^3.\nBước 2: Thay a = 4 cm: V = 4 · 4 · 4 = 16 · 4.\nBước 3: V = 64 cm³, ứng với đáp án đúng là 64 cm³.\nKiểm tra: xếp 4 lớp, mỗi lớp 4 × 4 = 16 khối nhỏ cạnh 1 cm; 4 · 16 = 64 khối nhỏ (đúng).\nLỗi thường gặp: lấy 4² = 16 (đó là diện tích một mặt); lấy 4 · 3 = 12; hoặc tính diện tích toàn phần 6 · 16 = 96 rồi nhầm là thể tích.\nMẹo: Thể tích có đơn vị lập phương (cm³), diện tích có đơn vị vuông (cm²)."
  },
  {
    "id": "M7_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức diện tích xung quanh hình hộp chữ nhật",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Hình hộp chữ nhật có đáy là hình chữ nhật kích thước a và b, chiều cao h. Diện tích xung quanh của hình hộp được tính bằng công thức",
    "options": [
      "2(ab + bh + ah)",
      "a·b·h",
      "2(a + b)·h",
      "(a + b)·h"
    ],
    "correctIndex": 2,
    "hint": "Diện tích xung quanh chỉ gồm bốn mặt bên, không tính hai mặt đáy.",
    "explanation": "Bước 1: Diện tích xung quanh là tổng diện tích bốn mặt bên; không tính hai mặt đáy.\nBước 2: Bốn mặt bên gồm hai hình chữ nhật a × h và hai hình chữ nhật b × h, nên S_xq = 2·a·h + 2·b·h = 2(a + b)·h. Nói cách khác, S_xq bằng chu vi đáy nhân chiều cao, vì chu vi đáy là 2(a + b).\nBước 3: Vậy công thức đúng là 2(a + b)·h.\nLoại trừ: a·b·h là công thức thể tích; 2(ab + bh + ah) là diện tích toàn phần (có cả hai đáy); (a + b)·h chỉ bằng một nửa diện tích xung quanh vì thiếu hệ số 2.\nMẹo: Xung quanh bằng chu vi đáy nhân chiều cao; toàn phần bằng xung quanh cộng hai lần diện tích đáy."
  },
  {
    "id": "M7_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích toàn phần hình hộp chữ nhật",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình hộp chữ nhật có chiều dài 5 cm, chiều rộng 4 cm và chiều cao 3 cm. Diện tích toàn phần của hình hộp đó bằng",
    "options": [
      "54 cm²",
      "60 cm²",
      "47 cm²",
      "94 cm²"
    ],
    "correctIndex": 3,
    "hint": "Diện tích toàn phần bằng diện tích xung quanh cộng diện tích hai đáy.",
    "explanation": "Bước 1: Hình hộp chữ nhật có ba kích thước a = 5 cm, b = 4 cm, h = 3 cm. Diện tích toàn phần S_tp = S_xq + 2·S_đáy.\nBước 2: S_xq = 2(5 + 4)·3 = 54 cm²; diện tích một đáy là 5·4 = 20 cm² nên hai đáy là 40 cm².\nBước 3: S_tp = 54 + 40 = 94 cm², ứng với đáp án đúng là 94 cm².\nKiểm tra: tính theo cách khác 2(5·4 + 5·3 + 4·3) = 2(20 + 15 + 12) = 94 cm² (khớp).\nLỗi thường gặp: lấy 60 (đó là thể tích 5·4·3 nhưng viết sai đơn vị); lấy 54 (mới là diện tích xung quanh, quên hai đáy); lấy 47 (quên nhân 2).\nMẹo: Hình hộp có 6 mặt, chia thành ba cặp mặt bằng nhau."
  },
  {
    "id": "M7_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Từ diện tích toàn phần tìm thể tích hình lập phương",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình lập phương có diện tích toàn phần bằng 150 cm². Thể tích của hình lập phương đó bằng",
    "options": [
      "216 cm³",
      "25 cm³",
      "125 cm³",
      "75 cm³"
    ],
    "correctIndex": 2,
    "hint": "Hình lập phương có 6 mặt là các hình vuông bằng nhau; tìm cạnh trước rồi mới tính thể tích.",
    "explanation": "Bước 1: Hình lập phương cạnh a có 6 mặt bằng nhau nên S_tp = 6a². Biết S_tp = 150 cm².\nBước 2: 6a² = 150 nên a² = 150 : 6 = 25, suy ra a = 5 cm (vì 5² = 25 và a > 0).\nBước 3: Thể tích V = a³ = 5³ = 125 cm³, ứng với đáp án đúng là 125 cm³.\nKiểm tra: với a = 5 cm, S_tp = 6 · 25 = 150 cm² (đúng đề).\nLỗi thường gặp: dừng ở a² = 25 và chọn 25 cm³; lấy 150 : 2 = 75; hoặc tính 6³ = 216 vì nhầm số 6 là độ dài cạnh.\nMẹo: Đề cho diện tích thì tìm cạnh trước, rồi mới tính thể tích."
  },
  {
    "id": "M7_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích bể cá và đổi đơn vị",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một bể cá hình hộp chữ nhật, bên trong dài 80 cm, rộng 40 cm, cao 50 cm. Khi đổ đầy nước, bể chứa được bao nhiêu lít nước? (1 lít = 1 dm³)",
    "options": [
      "170 lít",
      "1 600 lít",
      "16 lít",
      "160 lít"
    ],
    "correctIndex": 3,
    "hint": "Đổi các kích thước sang dm trước khi nhân, hoặc đổi cm³ sang dm³ ở cuối (1 dm³ = 1000 cm³).",
    "explanation": "Bước 1: Thể tích bể V = dài × rộng × cao. Vì 1 lít = 1 dm³ nên đổi cm sang dm: 80 cm = 8 dm; 40 cm = 4 dm; 50 cm = 5 dm.\nBước 2: V = 8 · 4 · 5 = 160 dm³.\nBước 3: 160 dm³ = 160 lít, ứng với đáp án đúng là 160 lít.\nKiểm tra theo cm³: 80 · 40 · 50 = 160 000 cm³, mà 1 dm³ = 1000 cm³ nên 160 000 : 1000 = 160 dm³ (khớp).\nLỗi thường gặp: nhầm 1 dm³ = 100 cm³ nên được 1 600 lít; chia thừa một lần nữa nên được 16 lít; cộng ba kích thước 80 + 40 + 50 = 170.\nMẹo: 1 lít = 1 dm³ = 1000 cm³."
  },
  {
    "id": "M7_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích nước trong bể hình hộp chữ nhật",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một bể nước hình hộp chữ nhật có đáy dài 2 m, rộng 1,5 m, cao 1,2 m. Hiện nước trong bể cao 0,9 m (bằng 3/4 chiều cao của bể). Thể tích nước đang có trong bể là",
    "options": [
      "3,6 m³",
      "2,25 m³",
      "2,7 m³",
      "4,4 m³"
    ],
    "correctIndex": 2,
    "hint": "Lượng nước tạo thành khối hình hộp chữ nhật có cùng đáy với bể nhưng chiều cao bằng mực nước.",
    "explanation": "Bước 1: Nước trong bể tạo thành một khối hình hộp chữ nhật có đáy giống đáy bể (2 m × 1,5 m) và chiều cao bằng mực nước (0,9 m).\nBước 2: V_nước = 2 · 1,5 · 0,9 = 3 · 0,9 = 2,7 m³.\nBước 3: Vậy thể tích nước là 2,7 m³ (tương đương 2 700 lít), ứng với đáp án đúng là 2,7 m³.\nKiểm tra: thể tích cả bể là 2 · 1,5 · 1,2 = 3,6 m³; lượng nước bằng 3/4 của 3,6 là 2,7 m³ (khớp).\nLỗi thường gặp: lấy cả chiều cao bể 1,2 m nên được 3,6 m³; cộng các số 2 + 1,5 + 0,9 = 4,4; hoặc nhân 3/4 với 1 m thay vì 1,2 m nên được 2,25 m³.\nMẹo: Thể tích chất lỏng dùng chiều cao mực chất lỏng, không dùng chiều cao của bình."
  },
  {
    "id": "M7_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích sơn tường căn phòng",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một căn phòng hình hộp chữ nhật dài 6 m, rộng 4 m, cao 3 m. Người ta sơn bốn bức tường bên trong (không sơn trần và nền nhà), trong đó các cửa có tổng diện tích 6 m² không được sơn. Diện tích cần sơn là",
    "options": [
      "60 m²",
      "54 m²",
      "66 m²",
      "78 m²"
    ],
    "correctIndex": 1,
    "hint": "Bốn bức tường chính là diện tích xung quanh của hình hộp; nhớ trừ phần cửa không sơn.",
    "explanation": "Bước 1: Diện tích bốn bức tường chính là diện tích xung quanh của hình hộp: S_xq = chu vi đáy × chiều cao = 2(6 + 4)·3.\nBước 2: S_xq = 2 · 10 · 3 = 60 m². Phần cửa không sơn nên trừ đi 6 m².\nBước 3: Diện tích cần sơn = 60 − 6 = 54 m², ứng với đáp án đúng là 54 m².\nKiểm tra: hai tường dài: 2 · (6 · 3) = 36 m²; hai tường ngắn: 2 · (4 · 3) = 24 m²; tổng 60 m²; trừ cửa còn 54 m² (khớp).\nLỗi thường gặp: quên trừ diện tích cửa (60 m²); cộng thêm thay vì trừ (66 m²); tính thêm cả trần 6 · 4 = 24 m² (60 + 24 − 6 = 78 m²).\nMẹo: Sơn tường tức là diện tích xung quanh; có cửa thì trừ cửa."
  },
  {
    "id": "M7_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích khi cạnh hình lập phương tăng lên",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "question": "Khi độ dài cạnh của một hình lập phương tăng gấp 3 lần thì thể tích của nó tăng lên bao nhiêu lần?",
    "options": [
      "3 lần",
      "9 lần",
      "27 lần",
      "18 lần"
    ],
    "correctIndex": 2,
    "hint": "Gọi cạnh cũ là a, cạnh mới là 3a rồi so sánh (3a)³ với a³.",
    "explanation": "Bước 1: Gọi cạnh ban đầu là a thì thể tích ban đầu V = a³. Cạnh mới là 3a.\nBước 2: Thể tích mới V' = (3a)³ = 27a³ = 27 · V.\nBước 3: Vậy thể tích tăng lên 27 lần, ứng với đáp án đúng là 27 lần.\nKiểm tra bằng số: a = 1 cm thì V = 1 cm³; a = 3 cm thì V' = 27 cm³, tỉ số 27 : 1 (khớp).\nLỗi thường gặp: chọn 3 lần vì nghĩ thể tích tăng cùng tỉ lệ với cạnh; chọn 9 lần (đó là mức tăng của diện tích một mặt: 3² = 9); chọn 18 lần do nhân 3 với 6.\nMẹo: Cạnh gấp k lần thì diện tích gấp k² lần và thể tích gấp k³ lần."
  },
  {
    "id": "M7_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đếm khối lập phương nhỏ sơn hai mặt",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "question": "Một khối lập phương lớn cạnh 3 cm được ghép từ 27 khối lập phương nhỏ cạnh 1 cm, sau đó sơn toàn bộ mặt ngoài của khối lớn. Có bao nhiêu khối nhỏ được sơn đúng hai mặt?",
    "options": [
      "8 khối",
      "24 khối",
      "6 khối",
      "12 khối"
    ],
    "correctIndex": 3,
    "hint": "Phân loại khối nhỏ theo vị trí: ở đỉnh, ở giữa cạnh, ở tâm mặt và ở trong cùng; hình lập phương có 12 cạnh.",
    "explanation": "Bước 1: Khối lớn 3 × 3 × 3 gồm 27 khối nhỏ. Phân loại theo vị trí: khối ở đỉnh (3 mặt sơn), khối ở giữa cạnh (2 mặt sơn), khối ở tâm mặt (1 mặt sơn), khối ở chính giữa (không mặt nào sơn).\nBước 2: Hình lập phương có 12 cạnh; trên mỗi cạnh có 3 khối nhỏ, bỏ hai khối ở hai đầu cạnh (khối đỉnh) thì còn 3 − 2 = 1 khối ở giữa. Vậy số khối đúng hai mặt sơn là 12 · 1 = 12.\nBước 3: Đối chiếu: có 12 khối nhỏ được sơn đúng hai mặt.\nKiểm tra: 8 khối đỉnh + 12 khối giữa cạnh + 6 khối tâm mặt + 1 khối trong cùng = 27 (khớp).\nLỗi thường gặp: chọn 8 (đó là số khối ba mặt sơn); chọn 6 (số khối một mặt sơn); chọn 24 do cho rằng mỗi cạnh có 2 khối.\nMẹo: Với hình lập phương n × n × n, số khối đúng hai mặt sơn là 12(n − 2)."
  },
  {
    "id": "M7_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các yếu tố của hình lăng trụ đứng tam giác",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Hình lăng trụ đứng tam giác có bao nhiêu mặt, bao nhiêu đỉnh và bao nhiêu cạnh?",
    "options": [
      "5 mặt, 9 đỉnh, 6 cạnh",
      "4 mặt, 6 đỉnh, 9 cạnh",
      "5 mặt, 6 đỉnh, 9 cạnh",
      "6 mặt, 6 đỉnh, 9 cạnh"
    ],
    "correctIndex": 2,
    "hint": "Hai mặt đáy là tam giác, còn các mặt bên là hình chữ nhật; đếm theo đáy dưới, đáy trên và cạnh bên.",
    "explanation": "Bước 1: Hình lăng trụ đứng tam giác có hai đáy là hai tam giác bằng nhau và ba mặt bên là ba hình chữ nhật.\nBước 2: Đếm: mặt = 2 đáy + 3 mặt bên = 5; đỉnh = 3 đỉnh đáy dưới + 3 đỉnh đáy trên = 6; cạnh = 3 cạnh đáy dưới + 3 cạnh đáy trên + 3 cạnh bên = 9.\nBước 3: Vậy hình có 5 mặt, 6 đỉnh, 9 cạnh.\nLoại trừ: bộ số có 6 mặt hoặc 4 mặt không khớp với 2 đáy cộng 3 mặt bên; bộ số 9 đỉnh và 6 cạnh bị đổi chỗ số đỉnh với số cạnh.\nKiểm tra nhanh: mỗi đỉnh là đầu của đúng 3 cạnh nên số cạnh = 6 · 3 : 2 = 9 (khớp).\nMẹo: Lăng trụ đứng n-giác có n + 2 mặt, 2n đỉnh và 3n cạnh."
  },
  {
    "id": "M7_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức thể tích hình lăng trụ đứng",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Thể tích của hình lăng trụ đứng có diện tích đáy S và chiều cao h được tính bằng công thức nào?",
    "options": [
      "V = 1/2·S·h",
      "V = S·h",
      "V = C·h (C là chu vi đáy)",
      "V = 1/3·S·h"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ đến việc xếp chồng các lớp mỏng giống hệt đáy lên nhau, rồi so sánh với công thức thể tích hình hộp chữ nhật.",
    "explanation": "Bước 1: Lăng trụ đứng có thể xem như xếp chồng các lớp mỏng giống hệt đáy lên nhau, tổng chiều cao là h; mỗi lớp có diện tích S.\nBước 2: Vì vậy thể tích bằng diện tích đáy nhân chiều cao: V = S·h.\nBước 3: Loại trừ: V = 1/3·S·h là công thức của hình chóp (không dùng cho lăng trụ); V = 1/2·S·h sai vì S đã là diện tích cả đáy; V = C·h (C là chu vi đáy) là công thức của diện tích xung quanh, không phải thể tích.\nKiểm tra bằng đơn vị: S đo bằng cm², h đo bằng cm nên S·h đo bằng cm³ (đơn vị thể tích).\nMẹo: Thể tích lăng trụ và hình hộp chữ nhật cùng một công thức: diện tích đáy nhân chiều cao."
  },
  {
    "id": "M7_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức diện tích xung quanh hình lăng trụ đứng",
    "category": "spatial_geometry",
    "difficulty": "easy",
    "question": "Diện tích xung quanh của một hình lăng trụ đứng bằng",
    "options": [
      "chu vi đáy nhân với chiều cao",
      "nửa tích chu vi đáy và chiều cao",
      "diện tích đáy nhân với chiều cao",
      "tổng diện tích của hai đáy"
    ],
    "correctIndex": 0,
    "hint": "Các mặt bên của lăng trụ đứng là những hình chữ nhật có cùng chiều cao h; cộng diện tích của chúng lại.",
    "explanation": "Bước 1: Diện tích xung quanh là tổng diện tích các mặt bên của lăng trụ (không tính hai đáy).\nBước 2: Các mặt bên là những hình chữ nhật có cùng chiều cao h và có chiều rộng lần lượt bằng các cạnh đáy a, b, c,... Tổng diện tích: a·h + b·h + c·h = (a + b + c)·h, tức là chu vi đáy nhân chiều cao.\nBước 3: Vậy S_xq bằng chu vi đáy nhân với chiều cao.\nLoại trừ: diện tích đáy nhân chiều cao là thể tích; tổng diện tích hai đáy chỉ là một phần của diện tích toàn phần; nửa tích chu vi đáy và chiều cao thiếu mất một nửa các mặt bên.\nMẹo: Xung quanh gắn với chu vi đáy; thể tích gắn với diện tích đáy."
  },
  {
    "id": "M7_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích lăng trụ đứng đáy tam giác vuông",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông dài 3 cm và 4 cm (cạnh huyền 5 cm), chiều cao của lăng trụ là 10 cm. Thể tích của lăng trụ bằng",
    "options": [
      "60 cm³",
      "6 cm³",
      "120 cm³",
      "30 cm³"
    ],
    "correctIndex": 0,
    "hint": "Tính diện tích tam giác vuông ở đáy (nửa tích hai cạnh góc vuông) rồi nhân với chiều cao.",
    "explanation": "Bước 1: Đáy là tam giác vuông có hai cạnh góc vuông 3 cm và 4 cm (cạnh huyền 5 cm), chiều cao lăng trụ h = 10 cm. Công thức: V = S_đáy · h.\nBước 2: S_đáy = 1/2 · 3 · 4 = 6 cm². V = 6 · 10 = 60 cm³.\nBước 3: Vậy V = 60 cm³, ứng với đáp án đúng là 60 cm³.\nKiểm tra: ghép hai lăng trụ như vậy được hộp chữ nhật 3 × 4 × 10 có thể tích 120 cm³; một nửa là 60 cm³ (khớp).\nLỗi thường gặp: quên nhân 1/2 khi tính diện tích tam giác nên được 120 cm³; chỉ lấy diện tích đáy là 6; hoặc lấy 3 · 10 = 30 do bỏ sót một cạnh.\nMẹo: Đáy là tam giác vuông thì diện tích bằng nửa tích hai cạnh góc vuông."
  },
  {
    "id": "M7_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích xung quanh lăng trụ đứng đáy tam giác cân",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình lăng trụ đứng có đáy là tam giác cân với các cạnh 5 cm, 5 cm, 6 cm và chiều cao của lăng trụ là 8 cm. Diện tích xung quanh của lăng trụ bằng",
    "options": [
      "88 cm²",
      "48 cm²",
      "64 cm²",
      "128 cm²"
    ],
    "correctIndex": 3,
    "hint": "Tính chu vi đáy bằng cách cộng ba cạnh, sau đó nhân với chiều cao lăng trụ.",
    "explanation": "Bước 1: Đáy là tam giác cân với ba cạnh 5 cm, 5 cm, 6 cm nên chu vi đáy = 5 + 5 + 6 = 16 cm. Chiều cao lăng trụ h = 8 cm.\nBước 2: S_xq = chu vi đáy × h = 16 · 8 = 128 cm².\nBước 3: Vậy diện tích xung quanh là 128 cm², ứng với đáp án đúng là 128 cm².\nKiểm tra từng mặt bên: 5·8 + 5·8 + 6·8 = 40 + 40 + 48 = 128 cm² (khớp).\nLỗi thường gặp: dùng nửa chu vi 8 cm nên được 64 cm²; bỏ sót một cạnh 5 cm: (5 + 6)·8 = 88 cm²; chỉ tính một mặt bên 6 · 8 = 48 cm².\nMẹo: Số mặt bên bằng số cạnh đáy, nhớ đếm cho đủ."
  },
  {
    "id": "M7_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích lăng trụ đứng tứ giác đáy hình thang",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình lăng trụ đứng tứ giác có đáy là hình thang với hai đáy dài 6 cm và 10 cm, chiều cao của hình thang là 4 cm. Chiều cao của lăng trụ là 8 cm. Thể tích của lăng trụ bằng",
    "options": [
      "256 cm³",
      "320 cm³",
      "512 cm³",
      "128 cm³"
    ],
    "correctIndex": 0,
    "hint": "Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia 2; đừng nhầm hai loại chiều cao.",
    "explanation": "Bước 1: Hình thang ở đáy có hai đáy 6 cm và 10 cm, chiều cao 4 cm; chiều cao lăng trụ h = 8 cm.\nBước 2: S_đáy = (6 + 10)·4 : 2 = 32 cm². V = S_đáy · h = 32 · 8 = 256 cm³.\nBước 3: Vậy V = 256 cm³, ứng với đáp án đúng là 256 cm³.\nKiểm tra: trung bình cộng hai đáy là 8 cm; 8 · 4 · 8 = 256 cm³ (khớp).\nLỗi thường gặp: quên chia 2 trong diện tích hình thang nên được 512 cm³; chỉ lấy đáy lớn: 10 · 4 · 8 = 320 cm³; chia 2 thêm một lần nữa được 128 cm³.\nMẹo: Phân biệt chiều cao hình thang (4 cm) và chiều cao lăng trụ (8 cm)."
  },
  {
    "id": "M7_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích lều trại dạng lăng trụ đứng tam giác",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một chiếc lều trại có dạng lăng trụ đứng tam giác, đáy là tam giác cân có cạnh đáy 2 m và chiều cao ứng với cạnh đáy 1,5 m; chiều dài của lều là 3 m. Thể tích không khí bên trong lều là",
    "options": [
      "9 m³",
      "4,5 m³",
      "3,5 m³",
      "1,5 m³"
    ],
    "correctIndex": 1,
    "hint": "Chiều dài của lều chính là chiều cao của lăng trụ; tính diện tích tam giác đáy trước.",
    "explanation": "Bước 1: Lều là lăng trụ đứng tam giác. Đáy là tam giác cân có cạnh đáy 2 m và chiều cao tương ứng 1,5 m; chiều cao lăng trụ (chiều dài lều) là 3 m.\nBước 2: S_đáy = 1/2 · 2 · 1,5 = 1,5 m². V = 1,5 · 3 = 4,5 m³.\nBước 3: Thể tích không khí trong lều là 4,5 m³, ứng với đáp án đúng là 4,5 m³.\nKiểm tra: hình hộp 2 × 1,5 × 3 có thể tích 9 m³, gấp đôi thể tích lều; một nửa của 9 là 4,5 m³ (khớp).\nLỗi thường gặp: quên nhân 1/2 nên được 9 m³; chỉ lấy diện tích đáy 1,5; hoặc cộng 2 + 1,5 = 3,5 rồi lấy làm kết quả.\nMẹo: Không khí trong lều là thể tích; vải che lều mới là diện tích."
  },
  {
    "id": "M7_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích toàn phần lăng trụ đứng tam giác",
    "category": "spatial_geometry",
    "difficulty": "medium",
    "question": "Một hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 5 cm, 12 cm và cạnh huyền 13 cm. Chiều cao của lăng trụ là 8 cm. Diện tích toàn phần của lăng trụ bằng",
    "options": [
      "480 cm²",
      "270 cm²",
      "240 cm²",
      "300 cm²"
    ],
    "correctIndex": 3,
    "hint": "Diện tích toàn phần bằng diện tích xung quanh cộng diện tích hai đáy.",
    "explanation": "Bước 1: Đáy là tam giác vuông với hai cạnh góc vuông 5 cm, 12 cm và cạnh huyền 13 cm; h = 8 cm. Công thức: S_tp = S_xq + 2·S_đáy.\nBước 2: S_xq = (5 + 12 + 13)·8 = 30 · 8 = 240 cm². S_đáy = 1/2 · 5 · 12 = 30 cm² nên 2·S_đáy = 60 cm².\nBước 3: S_tp = 240 + 60 = 300 cm², ứng với đáp án đúng là 300 cm².\nKiểm tra: tổng diện tích 5 mặt: 5·8 + 12·8 + 13·8 + 30 + 30 = 40 + 96 + 104 + 60 = 300 (khớp).\nLỗi thường gặp: chỉ tính xung quanh nên được 240 cm²; chỉ cộng một đáy: 240 + 30 = 270 cm²; nhân đôi nhầm: 2 · 240 = 480 cm².\nMẹo: Toàn phần có hai đáy, nhớ cộng 2·S_đáy."
  },
  {
    "id": "M7_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Tìm chiều cao lăng trụ khi biết thể tích",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "question": "Một khối lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 5 cm và 6 cm. Biết thể tích khối lăng trụ là 90 cm³. Chiều cao của khối lăng trụ là",
    "options": [
      "15 cm",
      "18 cm",
      "3 cm",
      "6 cm"
    ],
    "correctIndex": 3,
    "hint": "Từ V = S_đáy · h suy ra h = V chia cho S_đáy; tính diện tích tam giác vuông ở đáy trước.",
    "explanation": "Bước 1: Đáy là tam giác vuông có hai cạnh góc vuông 5 cm và 6 cm nên S_đáy = 1/2 · 5 · 6 = 15 cm².\nBước 2: Từ công thức V = S_đáy · h suy ra h = V : S_đáy = 90 : 15.\nBước 3: h = 6 cm, ứng với đáp án đúng là 6 cm.\nKiểm tra: 15 · 6 = 90 cm³ (đúng với đề bài).\nLỗi thường gặp: quên 1/2 nên lấy S_đáy = 30 và được h = 3 cm; chia cho 5 được 18 cm; lấy luôn diện tích đáy 15 làm chiều cao.\nMẹo: Biết thể tích và diện tích đáy thì chiều cao bằng thể tích chia cho diện tích đáy."
  },
  {
    "id": "M7_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích toàn phần khối gỗ sau khi cưa",
    "category": "spatial_geometry",
    "difficulty": "hard",
    "question": "Một khối gỗ hình hộp chữ nhật có đáy là hình chữ nhật 6 dm × 8 dm, chiều cao 5 dm. Người ta cưa khối gỗ theo mặt phẳng thẳng đứng đi qua đường chéo của đáy (đường chéo dài 10 dm) để được hai khối lăng trụ đứng tam giác bằng nhau. Diện tích toàn phần của mỗi khối lăng trụ là",
    "options": [
      "120 dm²",
      "118 dm²",
      "236 dm²",
      "168 dm²"
    ],
    "correctIndex": 3,
    "hint": "Mỗi khối có hai đáy tam giác vuông và ba mặt bên, trong đó có cả mặt cưa mới có kích thước 10 dm × 5 dm.",
    "explanation": "Bước 1: Mỗi khối sau khi cưa là lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 6 dm, 8 dm, cạnh huyền 10 dm (chính là đường chéo đáy), chiều cao h = 5 dm.\nBước 2: Diện tích hai đáy: 2 · (1/2 · 6 · 8) = 48 dm². Diện tích xung quanh: (6 + 8 + 10)·5 = 120 dm², trong đó mặt cưa là mặt bên 10 × 5 = 50 dm².\nBước 3: S_tp = 48 + 120 = 168 dm², ứng với đáp án đúng là 168 dm².\nKiểm tra: các mặt: 6·5 + 8·5 + 10·5 + 24 + 24 = 30 + 40 + 50 + 48 = 168 (khớp).\nLỗi thường gặp: lấy một nửa diện tích toàn phần của hộp 2(48 + 30 + 40) = 236 nên được 118 dm² (quên mặt cưa mới); chỉ tính xung quanh 120 dm²; hoặc lấy luôn 236 dm².\nMẹo: Khi cắt một khối, luôn cộng thêm diện tích mặt cắt mới."
  },
  {
    "id": "M7_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất của biến cố khi gieo xúc xắc",
    "category": "statistics_probability",
    "difficulty": "easy",
    "question": "Gieo một con xúc xắc cân đối, đồng chất có 6 mặt. Xác suất của biến cố 'Mặt xuất hiện có 6 chấm' là",
    "options": [
      "1/6",
      "1/3",
      "5/6",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Đếm số kết quả có thể xảy ra và số kết quả thuận lợi cho biến cố, rồi lập tỉ số.",
    "explanation": "Bước 1: Gieo xúc xắc cân đối 6 mặt có 6 kết quả có thể, đồng khả năng: 1, 2, 3, 4, 5, 6 chấm.\nBước 2: Biến cố 'mặt 6 chấm' có đúng 1 kết quả thuận lợi.\nBước 3: Xác suất = số kết quả thuận lợi : tổng số kết quả = 1/6, ứng với đáp án đúng là 1/6.\nKiểm tra: 6 mặt, mỗi mặt có xác suất 1/6; tổng 6 · 1/6 = 1 (khớp).\nLỗi thường gặp: chọn 1/3 hoặc 1/2 (đó là xác suất của biến cố 'chia hết cho 3' hoặc 'số chấm chẵn'); chọn 5/6 là xác suất của biến cố ngược lại 'không ra mặt 6 chấm'.\nMẹo: Xác suất bằng số kết quả thuận lợi chia cho số kết quả có thể, khi các kết quả đồng khả năng."
  },
  {
    "id": "M7_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố không thể và xác suất bằng 0",
    "category": "statistics_probability",
    "difficulty": "easy",
    "question": "Một hộp chỉ chứa 5 quả bóng màu xanh. Lấy ngẫu nhiên một quả bóng từ hộp. Biến cố 'Quả bóng lấy ra có màu đỏ' có xác suất bằng",
    "options": [
      "1",
      "0",
      "1/5",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Trong hộp có quả bóng đỏ nào không? Hãy xem biến cố này là chắc chắn hay không thể xảy ra.",
    "explanation": "Bước 1: Hộp chỉ chứa bóng xanh nên mọi quả bóng lấy ra đều có màu xanh.\nBước 2: Biến cố 'quả bóng màu đỏ' không có kết quả thuận lợi nào: số kết quả thuận lợi là 0 trên tổng 5 kết quả. Xác suất = 0 : 5 = 0.\nBước 3: Đây là biến cố không thể xảy ra nên xác suất bằng 0, ứng với đáp án đúng là 0.\nLoại trừ: xác suất bằng 1 là của biến cố chắc chắn (ví dụ 'lấy được bóng xanh'); 1/5 và 1/2 ứng với biến cố có thể xảy ra, không phù hợp vì trong hộp không có quả bóng đỏ nào.\nMẹo: Biến cố không thể có xác suất 0; biến cố chắc chắn có xác suất 1."
  },
  {
    "id": "M7_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất của xác suất",
    "category": "statistics_probability",
    "difficulty": "easy",
    "question": "Khẳng định nào sau đây về xác suất của một biến cố là đúng?",
    "options": [
      "Biến cố không thể xảy ra có xác suất bằng 1",
      "Biến cố chắc chắn có xác suất bằng 0",
      "Xác suất của một biến cố có thể là số lớn hơn 1",
      "Xác suất của mọi biến cố luôn là số từ 0 đến 1"
    ],
    "correctIndex": 3,
    "hint": "Số kết quả thuận lợi so với tổng số kết quả có thể lớn nhất là bao nhiêu và nhỏ nhất là bao nhiêu?",
    "explanation": "Bước 1: Nhắc lại: xác suất của một biến cố là số P thoả 0 ≤ P ≤ 1. Biến cố không thể có P = 0, biến cố chắc chắn có P = 1.\nBước 2: Vì số kết quả thuận lợi luôn không vượt quá tổng số kết quả nên tỉ số luôn không lớn hơn 1 và không nhỏ hơn 0. Vậy khẳng định xác suất của mọi biến cố luôn là số từ 0 đến 1 là đúng.\nBước 3: Loại trừ: xác suất không thể lớn hơn 1; biến cố chắc chắn có xác suất 1 chứ không phải 0; biến cố không thể xảy ra có xác suất 0 chứ không phải 1.\nMẹo: Xác suất giống như một thanh phần trăm chạy từ 0% đến 100%."
  },
  {
    "id": "M7_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất lấy bi theo màu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Một hộp có 4 bi đỏ, 5 bi xanh và 3 bi vàng (các bi cùng kích thước). Lấy ngẫu nhiên một bi từ hộp. Xác suất lấy được bi xanh là",
    "options": [
      "7/12",
      "5/12",
      "1/3",
      "5/7"
    ],
    "correctIndex": 1,
    "hint": "Mẫu số là tổng số bi trong hộp, tử số là số bi xanh.",
    "explanation": "Bước 1: Tổng số bi là 4 + 5 + 3 = 12 và các bi cùng kích thước nên có 12 kết quả đồng khả năng.\nBước 2: Số kết quả thuận lợi cho biến cố 'lấy được bi xanh' là 5.\nBước 3: P = 5/12, ứng với đáp án đúng là 5/12.\nKiểm tra: P(đỏ) + P(xanh) + P(vàng) = 4/12 + 5/12 + 3/12 = 1 (khớp).\nLỗi thường gặp: lấy 4/12 = 1/3 (đó là xác suất bi đỏ); lấy 5/7 do chia cho số bi còn lại 4 + 3 = 7; lấy 7/12 là xác suất của biến cố 'không phải bi xanh'.\nMẹo: Mẫu số luôn là TỔNG số bi trong hộp."
  },
  {
    "id": "M7_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất gieo xúc xắc: số nguyên tố",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Gieo một con xúc xắc cân đối 6 mặt một lần. Xác suất của biến cố 'Số chấm xuất hiện là số nguyên tố' là",
    "options": [
      "1/2",
      "1/3",
      "2/3",
      "1/6"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê các mặt có số chấm là số nguyên tố; nhớ số 1 có phải số nguyên tố hay không.",
    "explanation": "Bước 1: Gieo một xúc xắc có 6 kết quả đồng khả năng: 1, 2, 3, 4, 5, 6. Số nguyên tố là số lớn hơn 1 chỉ có hai ước là 1 và chính nó.\nBước 2: Các kết quả thuận lợi: 2, 3, 5 (số 1 không là số nguyên tố; 4 và 6 là hợp số). Có 3 kết quả thuận lợi.\nBước 3: P = 3/6 = 1/2, ứng với đáp án đúng là 1/2.\nKiểm tra: có 3 số nguyên tố và 3 số không nguyên tố (1, 4, 6): 3/6 + 3/6 = 1 (khớp).\nLỗi thường gặp: bỏ sót số 5 nên chỉ đếm 2 số (1/3); coi 1 là số nguyên tố nên đếm 4 số (2/3); hoặc chọn 1/6 vì chỉ đếm một số.\nMẹo: Liệt kê hết các kết quả thuận lợi trước khi lập tỉ số."
  },
  {
    "id": "M7_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất thực nghiệm khi tung đồng xu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Bạn Hoa tung một đồng xu 50 lần và thấy mặt ngửa xuất hiện 28 lần. Xác suất thực nghiệm của biến cố 'Mặt ngửa xuất hiện' là",
    "options": [
      "0,5",
      "0,28",
      "0,56",
      "0,44"
    ],
    "correctIndex": 2,
    "hint": "Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho tổng số lần thực hiện.",
    "explanation": "Bước 1: Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho tổng số lần thực hiện thí nghiệm.\nBước 2: Biến cố 'mặt ngửa' xảy ra 28 lần trong 50 lần tung, nên xác suất thực nghiệm là 28/50.\nBước 3: 28/50 = 56/100 = 0,56, ứng với đáp án đúng là 0,56.\nKiểm tra: số lần mặt sấp là 50 − 28 = 22 lần, xác suất thực nghiệm mặt sấp là 0,44; 0,56 + 0,44 = 1 (khớp).\nLỗi thường gặp: chọn 0,5 (xác suất lí thuyết, không phải kết quả đã đo được); chọn 0,44 (xác suất mặt sấp); chọn 0,28 do chia 28 cho 100.\nMẹo: Nói đến thực nghiệm thì dùng số liệu của thí nghiệm."
  },
  {
    "id": "M7_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc bảng kết quả gieo xúc xắc",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Bạn Lan gieo một con xúc xắc 40 lần và ghi lại kết quả: mặt 1 chấm xuất hiện 5 lần, mặt 2 chấm 8 lần, mặt 3 chấm 6 lần, mặt 4 chấm 7 lần, mặt 5 chấm 9 lần, mặt 6 chấm 5 lần. Xác suất thực nghiệm của biến cố 'Số chấm xuất hiện lớn hơn 4' là",
    "options": [
      "7/20",
      "21/40",
      "9/40",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Biến cố 'lớn hơn 4' gồm những mặt nào? Cộng số lần xuất hiện của các mặt đó rồi chia cho 40.",
    "explanation": "Bước 1: Tổng số lần gieo là 40 (5 + 8 + 6 + 7 + 9 + 5 = 40). Xác suất thực nghiệm bằng số lần biến cố xảy ra chia cho tổng số lần gieo.\nBước 2: Biến cố 'số chấm lớn hơn 4' gồm hai mặt 5 chấm và 6 chấm: 9 + 5 = 14 lần.\nBước 3: P = 14/40 = 7/20 (= 0,35), ứng với đáp án đúng là 7/20.\nKiểm tra: 7/20 = 0,35 và 14 · 100 : 40 = 35% (khớp).\nLỗi thường gặp: dùng xác suất lí thuyết 2/6 = 1/3 thay vì số liệu thực nghiệm; chỉ đếm mặt 5 chấm được 9/40; hoặc đếm cả mặt 4 chấm (21/40) trong khi 'lớn hơn 4' không bao gồm 4.\nMẹo: Đọc kĩ đề là 'lớn hơn' hay 'lớn hơn hoặc bằng'."
  },
  {
    "id": "M7_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất của biến cố đối khi lấy bi",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Một túi có 20 viên bi cùng kích thước gồm 6 bi đỏ, 9 bi xanh và 5 bi vàng. Lấy ngẫu nhiên một viên bi. Xác suất để viên bi lấy ra KHÔNG phải màu đỏ là",
    "options": [
      "7/10",
      "3/10",
      "9/20",
      "11/20"
    ],
    "correctIndex": 0,
    "hint": "Đếm số bi không phải màu đỏ, hoặc lấy 1 trừ đi xác suất lấy được bi đỏ.",
    "explanation": "Bước 1: Tổng số bi là 20 (6 + 9 + 5 = 20), các viên cùng kích thước nên có 20 kết quả đồng khả năng.\nBước 2: Biến cố 'không phải bi đỏ' có số kết quả thuận lợi là 9 + 5 = 14 (hoặc 20 − 6 = 14).\nBước 3: P = 14/20 = 7/10, ứng với đáp án đúng là 7/10.\nKiểm tra: xác suất lấy bi đỏ là 6/20 = 3/10; 3/10 + 7/10 = 1 (khớp).\nLỗi thường gặp: chọn 3/10 (đó là xác suất bi đỏ, ngược với đề); chọn 9/20 (chỉ tính bi xanh); chọn 11/20 (loại bi xanh thay vì loại bi đỏ).\nMẹo: Gặp chữ 'không phải' thì lấy 1 trừ xác suất của biến cố ngược lại."
  },
  {
    "id": "M7_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tìm số bi khi biết xác suất",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Một hộp có 5 bi đỏ và một số bi xanh (các bi cùng kích thước). Lấy ngẫu nhiên một bi, xác suất lấy được bi đỏ là 1/4. Hộp có bao nhiêu bi xanh?",
    "options": [
      "20 bi",
      "10 bi",
      "4 bi",
      "15 bi"
    ],
    "correctIndex": 3,
    "hint": "Tìm tổng số bi từ phân số 5 trên tổng bằng 1/4, rồi trừ đi số bi đỏ.",
    "explanation": "Bước 1: Gọi số bi xanh là x thì tổng số bi là 5 + x và xác suất lấy bi đỏ là 5/(5 + x).\nBước 2: Theo đề: 5/(5 + x) = 1/4, nên 5 + x = 5 · 4 = 20 (tử số 5 ứng với 1 phần, mẫu số ứng với 4 phần). Suy ra x = 20 − 5 = 15.\nBước 3: Hộp có 15 bi xanh, ứng với đáp án đúng là 15 bi.\nKiểm tra: tổng cộng 20 bi, trong đó 5 bi đỏ, P = 5/20 = 1/4 (đúng đề).\nLỗi thường gặp: dừng ở tổng số 20 bi và chọn 20; chọn 4 vì lấy mẫu số của phân số; hoặc chọn 10 do đoán.\nMẹo: Tìm TỔNG số bi trước, rồi trừ đi số bi đã biết."
  },
  {
    "id": "M7_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất chọn số có hai chữ số chia hết cho 9",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất để số được chọn chia hết cho 9 là",
    "options": [
      "1/9",
      "10/99",
      "1/10",
      "11/90"
    ],
    "correctIndex": 0,
    "hint": "Đếm cẩn thận có bao nhiêu số có hai chữ số và bao nhiêu số trong đó chia hết cho 9 (số 9 có hai chữ số không?).",
    "explanation": "Bước 1: Các số tự nhiên có hai chữ số là 10, 11, ..., 99: có 99 − 10 + 1 = 90 số, đồng khả năng.\nBước 2: Số chia hết cho 9 và có hai chữ số: từ 9 · 2 = 18 đến 9 · 11 = 99, tức là 18, 27, 36, 45, 54, 63, 72, 81, 90, 99: có 10 số (số 9 chỉ có một chữ số nên không tính).\nBước 3: P = 10/90 = 1/9, ứng với đáp án đúng là 1/9.\nKiểm tra: các bội của 9 cách nhau 9 đơn vị, trong 90 số liên tiếp có 90 : 9 = 10 số (khớp).\nLỗi thường gặp: tính cả số 9 nên có 11 số (11/90); chia cho 99 số thay vì 90 số (10/99); đếm thiếu một số nên được 9/90 = 1/10.\nMẹo: Đếm số kết quả thuận lợi và tổng số kết quả cẩn thận ở hai đầu mút."
  },
  {
    "id": "M7_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Bậc và hệ số cao nhất của đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Cho đa thức A(x) = 3x^4 − 2x^2 + x − 5. Bậc và hệ số cao nhất của A(x) lần lượt là",
    "options": [
      "bậc 4; hệ số cao nhất −5",
      "bậc 4; hệ số cao nhất 4",
      "bậc 4; hệ số cao nhất 3",
      "bậc 2; hệ số cao nhất −2"
    ],
    "correctIndex": 2,
    "hint": "Bậc là số mũ lớn nhất của biến; hệ số cao nhất là hệ số của hạng tử có số mũ lớn nhất.",
    "explanation": "Bước 1: Bậc của đa thức một biến là số mũ lớn nhất của biến sau khi đã thu gọn; hệ số cao nhất là hệ số của hạng tử có số mũ lớn nhất.\nBước 2: A(x) = 3x^4 − 2x^2 + x − 5 đã thu gọn, số mũ lớn nhất là 4 (hạng tử 3x^4) nên bậc là 4 và hệ số cao nhất là 3.\nBước 3: Đối chiếu: bậc 4; hệ số cao nhất 3.\nLoại trừ: −5 là hệ số tự do (không phải hệ số cao nhất); hệ số cao nhất 4 xuất hiện khi lẫn số mũ với hệ số; bậc 2 là lấy nhầm hạng tử −2x^2 có số mũ nhỏ hơn.\nMẹo: Bậc nhìn vào SỐ MŨ, hệ số cao nhất nhìn vào SỐ ĐỨNG TRƯỚC hạng tử có số mũ lớn nhất."
  },
  {
    "id": "M7_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đại lượng tỉ lệ thuận",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Hai đại lượng x và y tỉ lệ thuận với nhau. Khi x = 4 thì y = 12. Khi x = 7 thì y bằng",
    "options": [
      "84",
      "15",
      "28",
      "21"
    ],
    "correctIndex": 3,
    "hint": "Tìm hệ số tỉ lệ k = y : x từ cặp giá trị đã cho, rồi dùng cho x = 7.",
    "explanation": "Bước 1: Hai đại lượng tỉ lệ thuận thì y = k·x (k là hệ số tỉ lệ), tức là thương y/x không đổi.\nBước 2: Từ x = 4, y = 12 suy ra k = 12 : 4 = 3.\nBước 3: Khi x = 7 thì y = 3 · 7 = 21, ứng với đáp án đúng là 21.\nKiểm tra: y/x = 21/7 = 3 = 12/4 (hệ số không đổi, khớp).\nLỗi thường gặp: cộng thêm hiệu của x: 12 + (7 − 4) = 15 (sai vì đây không phải quan hệ cộng); lấy 4 · 7 = 28; hoặc nhân 12 · 7 = 84 mà không chia cho 4.\nMẹo: Tỉ lệ thuận thì thương y/x luôn bằng nhau."
  },
  {
    "id": "M7_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Bất đẳng thức tam giác",
    "category": "algebraic_expressions",
    "difficulty": "easy",
    "question": "Bộ ba độ dài nào sau đây có thể là ba cạnh của một tam giác?",
    "options": [
      "4 cm, 5 cm, 8 cm",
      "5 cm, 5 cm, 10 cm",
      "2 cm, 3 cm, 6 cm",
      "3 cm, 4 cm, 7 cm"
    ],
    "correctIndex": 0,
    "hint": "Với mỗi bộ ba, cộng hai số nhỏ nhất rồi so sánh với số lớn nhất.",
    "explanation": "Bước 1: Bất đẳng thức tam giác: ba độ dài là ba cạnh của một tam giác khi tổng hai số nhỏ hơn luôn lớn hơn số lớn nhất.\nBước 2: Kiểm tra từng bộ: 4 + 5 = 9 > 8 nên bộ 4 cm, 5 cm, 8 cm thoả. Bộ 3, 4, 7: 3 + 4 = 7 không lớn hơn 7 (ba điểm thẳng hàng); bộ 2, 3, 6: 2 + 3 = 5 < 6; bộ 5, 5, 10: 5 + 5 = 10 không lớn hơn 10.\nBước 3: Chỉ bộ 4 cm, 5 cm, 8 cm tạo được tam giác.\nMẹo: Chỉ cần so sánh tổng hai cạnh NHỎ với cạnh LỚN nhất; bằng nhau cũng không đủ, phải lớn hơn hẳn."
  },
  {
    "id": "M7_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Quan hệ giữa góc và cạnh đối diện",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Tam giác ABC có ∠A = 80° và ∠B = 60°. Cạnh nào là cạnh lớn nhất của tam giác?",
    "options": [
      "Cạnh BC",
      "Cạnh AB",
      "Không xác định được cạnh nào",
      "Cạnh AC"
    ],
    "correctIndex": 0,
    "hint": "Tính ∠C bằng tổng ba góc, tìm góc lớn nhất rồi xác định cạnh đối diện với góc đó.",
    "explanation": "Bước 1: Tổng ba góc của tam giác bằng 180° nên ∠C = 180° − 80° − 60° = 40°.\nBước 2: Trong tam giác, cạnh đối diện với góc lớn hơn thì lớn hơn. Ba góc là ∠A = 80°, ∠B = 60°, ∠C = 40°, nên góc lớn nhất là ∠A.\nBước 3: Cạnh đối diện với ∠A là cạnh BC, nên BC là cạnh lớn nhất.\nKiểm tra: AC đối diện ∠B = 60° và AB đối diện ∠C = 40°, nên BC > AC > AB (thứ tự khớp với thứ tự góc).\nLỗi thường gặp: chọn cạnh AB hoặc AC do ghép nhầm cạnh với góc kề thay vì góc đối diện; hoặc cho rằng thiếu dữ kiện vì đề không cho ∠C (thực ra tính được từ tổng ba góc).\nMẹo: Góc nào lớn nhất thì nhìn sang cạnh đối diện, tức là cạnh không chứa đỉnh của góc đó."
  },
  {
    "id": "M7_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chất trọng tâm tam giác",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có trọng tâm G và đường trung tuyến AM = 9 cm. Độ dài đoạn AG bằng",
    "options": [
      "6 cm",
      "4,5 cm",
      "13,5 cm",
      "3 cm"
    ],
    "correctIndex": 0,
    "hint": "Trọng tâm chia mỗi trung tuyến thành hai đoạn theo tỉ lệ 2 : 1 tính từ đỉnh.",
    "explanation": "Bước 1: Tính chất trọng tâm: G cách mỗi đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến đi qua đỉnh đó, tức là AG = 2/3 · AM.\nBước 2: AM = 9 cm nên AG = 2/3 · 9 = 6 cm.\nBước 3: Vậy AG = 6 cm, ứng với đáp án đúng là 6 cm.\nKiểm tra: GM = AM − AG = 9 − 6 = 3 cm và AG = 2 · GM = 6 cm (khớp tỉ lệ 2 : 1).\nLỗi thường gặp: chọn 3 cm (đó là GM = 1/3 AM); chọn 4,5 cm do lấy một nửa; chọn 13,5 cm do nhân 3/2 thay vì 2/3.\nMẹo: Từ đỉnh đến G là phần dài (2 phần), từ G đến trung điểm là phần ngắn (1 phần)."
  },
  {
    "id": "M7_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích lăng trụ đứng tam giác",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Một hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông dài 6 cm và 5 cm, chiều cao của lăng trụ là 8 cm. Thể tích của lăng trụ bằng",
    "options": [
      "240 cm³",
      "30 cm³",
      "120 cm³",
      "60 cm³"
    ],
    "correctIndex": 2,
    "hint": "Diện tích tam giác vuông ở đáy bằng nửa tích hai cạnh góc vuông; sau đó nhân với chiều cao lăng trụ.",
    "explanation": "Bước 1: Thể tích lăng trụ đứng: V = S_đáy · h. Đáy là tam giác vuông có hai cạnh góc vuông 6 cm và 5 cm.\nBước 2: S_đáy = 1/2 · 6 · 5 = 15 cm². V = 15 · 8 = 120 cm³.\nBước 3: Vậy V = 120 cm³, ứng với đáp án đúng là 120 cm³.\nKiểm tra: hai khối như vậy ghép lại có thể tích bằng khối có đáy 6 × 5 = 30 cm² và cao 8 cm, tức là 240 cm³; một nửa là 120 cm³ (khớp).\nLỗi thường gặp: quên nhân 1/2 nên được 240 cm³; chia đôi hai lần được 60 cm³; chỉ tính tích hai cạnh đáy 6 · 5 = 30.\nMẹo: Đáy là tam giác vuông thì nhớ nhân 1/2."
  },
  {
    "id": "M7_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất chọn học sinh trong lớp",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Lớp 7A có 40 học sinh, trong đó có 18 bạn nam. Cô giáo chọn ngẫu nhiên một bạn để trực nhật. Xác suất để bạn được chọn là nữ bằng",
    "options": [
      "1/2",
      "11/40",
      "9/20",
      "11/20"
    ],
    "correctIndex": 3,
    "hint": "Tìm số bạn nữ trước, rồi lập tỉ số với tổng số học sinh cả lớp.",
    "explanation": "Bước 1: Lớp có 40 học sinh, chọn ngẫu nhiên một bạn nên có 40 kết quả đồng khả năng.\nBước 2: Số bạn nữ là 40 − 18 = 22, đó là số kết quả thuận lợi cho biến cố 'bạn được chọn là nữ'.\nBước 3: P = 22/40 = 11/20, ứng với đáp án đúng là 11/20.\nKiểm tra: xác suất chọn bạn nam là 18/40 = 9/20; 9/20 + 11/20 = 1 (khớp).\nLỗi thường gặp: chọn 9/20 (xác suất chọn bạn nam, trái với đề); chọn 1/2 vì nghĩ số nam và số nữ ngang nhau; hoặc chọn 11/40 do rút gọn nhầm 22/40.\nMẹo: Đọc kĩ biến cố hỏi là nam hay nữ."
  },
  {
    "id": "M7_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng hai đa thức một biến",
    "category": "algebraic_expressions",
    "difficulty": "medium",
    "question": "Cho P(x) = 2x^2 + 3x − 1 và Q(x) = x^2 − 3x + 4. Đa thức P(x) + Q(x) bằng",
    "options": [
      "3x^2 + 3x + 3",
      "x^2 + 6x − 5",
      "3x^2 + 3",
      "3x^2 + 6x + 3"
    ],
    "correctIndex": 2,
    "hint": "Nhóm các hạng tử cùng bậc rồi cộng các hệ số tương ứng; chú ý dấu của hệ số.",
    "explanation": "Bước 1: Muốn cộng hai đa thức, ta nhóm các hạng tử cùng bậc (đồng dạng) rồi cộng các hệ số.\nBước 2: P(x) + Q(x) = (2x^2 + x^2) + (3x − 3x) + (−1 + 4) = 3x^2 + 0x + 3 = 3x^2 + 3.\nBước 3: Vậy P(x) + Q(x) = 3x^2 + 3, ứng với đáp án đúng là 3x^2 + 3.\nKiểm tra: thay x = 1: P(1) = 4, Q(1) = 2, tổng 6; và 3 · 1 + 3 = 6 (khớp).\nLỗi thường gặp: 3x^2 + 6x + 3 là do cộng 3x + 3x thay vì 3x + (−3x); x^2 + 6x − 5 là kết quả của P(x) − Q(x) (nhầm phép trừ); 3x^2 + 3x + 3 là do bỏ sót dấu của hạng tử −3x.\nMẹo: Thay một giá trị x bất kì (ví dụ x = 1) để kiểm tra nhanh."
  },
  {
    "id": "M7_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Hai trung tuyến và trọng tâm",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Hai đường trung tuyến AM và BN của tam giác ABC cắt nhau tại G. Biết AG + BG = 14 cm. Tổng độ dài hai đường trung tuyến AM + BN bằng",
    "options": [
      "7 cm",
      "21 cm",
      "14 cm",
      "28 cm"
    ],
    "correctIndex": 1,
    "hint": "Dùng AG = 2/3 AM và BG = 2/3 BN để biểu diễn AG + BG qua AM + BN.",
    "explanation": "Bước 1: G là trọng tâm nên AG = 2/3 · AM và BG = 2/3 · BN.\nBước 2: AG + BG = 2/3 · (AM + BN) = 14. Suy ra AM + BN = 14 : 2/3 = 14 · 3/2 = 21 cm.\nBước 3: Tổng hai trung tuyến là 21 cm, ứng với đáp án đúng là 21 cm.\nKiểm tra: 2/3 · 21 = 14 cm (đúng với đề).\nLỗi thường gặp: nhân 14 với 2 thay vì với 3/2 nên được 28 cm; giữ nguyên 14 cm vì cho rằng AG + BG chính là hai trung tuyến; hoặc chia đôi được 7 cm.\nMẹo: AG chỉ bằng 2/3 trung tuyến, nên tổng hai trung tuyến luôn LỚN hơn tổng hai đoạn từ đỉnh đến G."
  },
  {
    "id": "M7_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Góc BIC với giao điểm ba đường phân giác",
    "category": "algebraic_expressions",
    "difficulty": "hard",
    "question": "Tam giác ABC có ∠A = 50°. Hai tia phân giác của ∠B và ∠C cắt nhau tại I. Số đo ∠BIC bằng",
    "options": [
      "130°",
      "115°",
      "65°",
      "100°"
    ],
    "correctIndex": 1,
    "hint": "Tính ∠B + ∠C, chia đôi để được ∠IBC + ∠ICB, rồi dùng tổng ba góc trong tam giác IBC.",
    "explanation": "Bước 1: Tổng ba góc của tam giác ABC bằng 180° nên ∠B + ∠C = 180° − 50° = 130°.\nBước 2: BI và CI là hai tia phân giác nên ∠IBC + ∠ICB = (∠B + ∠C) : 2 = 130° : 2 = 65°.\nBước 3: Trong tam giác IBC: ∠BIC = 180° − 65° = 115°, ứng với đáp án đúng là 115°.\nKiểm tra: 90° + ∠A : 2 = 90° + 25° = 115° (khớp).\nLỗi thường gặp: lấy ∠B + ∠C = 130° mà quên phân giác chia đôi; dừng ở bước 2 và chọn 65°; hoặc nhân đôi ∠A được 100°.\nMẹo: Ba đường phân giác đồng quy tại I và I cách đều ba cạnh của tam giác."
  }
];
