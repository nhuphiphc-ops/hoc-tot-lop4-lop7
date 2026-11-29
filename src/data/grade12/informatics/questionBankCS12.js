// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TIN HỌC 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_CS12 = [
  {
    "id": 1,
    "title": "Chặng 1: Mạng Máy Tính & Giao Thức Internet",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Mô hình OSI, TCP/IP, địa chỉ IPv4/IPv6 và an toàn bảo mật mạng",
    "icon": "BookOpen",
    "color": "from-cyan-600 to-blue-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Hệ Cơ Sở Dữ Liệu Quan Hệ & Truy Vấn SQL",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Thiết kế bảng, khóa chính, khóa ngoại và câu lệnh SQL",
    "icon": "Compass",
    "color": "from-indigo-600 to-purple-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Lập Trình Ứng Dụng Web & Trí Tuệ Nhân Tạo (AI)",
    "range": "Tuần 19 - Tuần 27",
    "desc": "HTML/CSS/JS, API và ứng dụng Machine Learning thực tiễn",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Dự Án Phần Mềm & Luyện Đề Tốt Nghiệp THPT 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Xây dựng giải pháp số hóa và luyện đề thi Tin học Quốc gia",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_CS12 = [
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

export const WEEKS_METADATA_CS12 = {
  "1": {
    "title": "Mô hình OSI và TCP/IP",
    "stageId": 1,
    "category": "theory",
    "desc": "7 tầng OSI, 4 tầng TCP/IP, PDU và vai trò từng tầng"
  },
  "2": {
    "title": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "stageId": 1,
    "category": "application",
    "desc": "Cấu trúc 32-bit, lớp A/B/C/D, subnet mask, host hợp lệ"
  },
  "3": {
    "title": "Địa chỉ IPv6 và NAT/PAT",
    "stageId": 1,
    "category": "application",
    "desc": "128-bit IPv6, loopback, link-local, NAT overload"
  },
  "4": {
    "title": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "stageId": 1,
    "category": "theory",
    "desc": "Cổng dịch vụ, DHCP DORA, DNS resolver, SMTP/POP3"
  },
  "5": {
    "title": "Giao thức tầng vận chuyển (TCP và UDP)",
    "stageId": 1,
    "category": "application",
    "desc": "Handshake 3 bước, sliding window, so sánh TCP vs UDP"
  },
  "6": {
    "title": "Mạng LAN và thiết bị mạng",
    "stageId": 1,
    "category": "theory",
    "desc": "Hub, Switch, Router, địa chỉ MAC 48-bit, VLAN, STP"
  },
  "7": {
    "title": "An toàn mạng và mã hóa",
    "stageId": 1,
    "category": "advanced",
    "desc": "SSL/TLS, Firewall, VPN, RSA, DDoS, MitM, 2FA"
  },
  "8": {
    "title": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "stageId": 1,
    "category": "application",
    "desc": "ping, tracert, ipconfig /all, nslookup, netstat, arp"
  },
  "9": {
    "title": "Ôn tập Chặng 1 - Mạng máy tính",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp OSI, IPv4/IPv6, giao thức, bảo mật mạng"
  },
  "10": {
    "title": "Mô hình dữ liệu quan hệ",
    "stageId": 2,
    "category": "theory",
    "desc": "Bảng, bản ghi, thuộc tính, mô hình ER, ACID, DBMS"
  },
  "11": {
    "title": "Khóa chính (Primary Key) và ràng buộc",
    "stageId": 2,
    "category": "theory",
    "desc": "PRIMARY KEY, UNIQUE, NOT NULL, CHECK, DEFAULT, INDEX"
  },
  "12": {
    "title": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "stageId": 2,
    "category": "application",
    "desc": "FOREIGN KEY, ON DELETE CASCADE, quan hệ 1-N và M-N"
  },
  "13": {
    "title": "SQL - SELECT, WHERE và ORDER BY",
    "stageId": 2,
    "category": "application",
    "desc": "SELECT *, BETWEEN, LIKE, IN, IS NULL, DISTINCT, LIMIT"
  },
  "14": {
    "title": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "stageId": 2,
    "category": "application",
    "desc": "Hàm aggregate, COUNT(*) vs COUNT(col), áp dụng lọc"
  },
  "15": {
    "title": "SQL - GROUP BY và HAVING",
    "stageId": 2,
    "category": "advanced",
    "desc": "Nhóm dữ liệu, lọc nhóm, thứ tự thực thi SQL"
  },
  "16": {
    "title": "SQL - JOIN nhiều bảng",
    "stageId": 2,
    "category": "advanced",
    "desc": "INNER JOIN, LEFT/RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN"
  },
  "17": {
    "title": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "stageId": 2,
    "category": "advanced",
    "desc": "DML, TRUNCATE, COMMIT, ROLLBACK, Atomicity"
  },
  "18": {
    "title": "Ôn tập Chặng 2 - CSDL quan hệ",
    "stageId": 2,
    "category": "exam",
    "desc": "Chuẩn hóa 1NF/2NF/3NF, DDL, DML, VIEW, Stored Procedure"
  },
  "19": {
    "title": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "stageId": 3,
    "category": "theory",
    "desc": "DOCTYPE, <head>/<body>, thẻ ngữ nghĩa, form, div vs span"
  },
  "20": {
    "title": "CSS3 - Selector, thuộc tính, Box Model",
    "stageId": 3,
    "category": "application",
    "desc": "Class/ID selector, Flexbox, Box Model, position, z-index"
  },
  "21": {
    "title": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "stageId": 3,
    "category": "application",
    "desc": "var/let/const, kiểu dữ liệu, arrow function, === vs =="
  },
  "22": {
    "title": "JavaScript - Mảng, đối tượng và DOM",
    "stageId": 3,
    "category": "application",
    "desc": "filter/map/find, DOM manipulation, event listener, JSON"
  },
  "23": {
    "title": "API RESTful, JSON và AJAX",
    "stageId": 3,
    "category": "advanced",
    "desc": "HTTP methods, status codes, fetch(), REST principles"
  },
  "24": {
    "title": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "stageId": 3,
    "category": "theory",
    "desc": "AI, ML, Deep Learning, NLP, LLM, Turing Test"
  },
  "25": {
    "title": "Machine Learning - Học có giám sát",
    "stageId": 3,
    "category": "application",
    "desc": "Classification, Regression, KNN, Decision Tree, Accuracy"
  },
  "26": {
    "title": "Machine Learning - Học không giám sát & DL",
    "stageId": 3,
    "category": "advanced",
    "desc": "K-Means, ANN, CNN, RNN, Gradient Descent, Transfer Learning"
  },
  "27": {
    "title": "Ôn tập Chặng 3 - Web và AI",
    "stageId": 3,
    "category": "exam",
    "desc": "SPA, CORS, Confusion matrix, Generative AI, framework web"
  },
  "28": {
    "title": "Quy trình phát triển phần mềm - Agile/Scrum",
    "stageId": 4,
    "category": "theory",
    "desc": "Waterfall, Agile, Scrum, Sprint, Kanban, User Story, CI/CD"
  },
  "29": {
    "title": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "stageId": 4,
    "category": "application",
    "desc": "Unit/Integration test, Black/White box, TDD, Bug lifecycle"
  },
  "30": {
    "title": "Bảo mật ứng dụng web",
    "stageId": 4,
    "category": "advanced",
    "desc": "XSS, SQL Injection, CSRF, HTTPS, JWT, OWASP Top 10"
  },
  "31": {
    "title": "Điện toán đám mây (Cloud Computing)",
    "stageId": 4,
    "category": "theory",
    "desc": "IaaS, PaaS, SaaS, Public/Private/Hybrid Cloud, Serverless"
  },
  "32": {
    "title": "Luyện đề số 1 - Mạng & CSDL",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi mẫu tổng hợp: giao thức mạng, SQL, bảo mật"
  },
  "33": {
    "title": "Luyện đề số 2 - Web & AI",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi mẫu tổng hợp: HTML/CSS/JS, ML, REST API"
  },
  "34": {
    "title": "Luyện đề tổng hợp số 3",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi tổng hợp 4 chặng: mạng, CSDL, web, AI, phần mềm"
  },
  "35": {
    "title": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "stageId": 4,
    "category": "exam",
    "desc": "Ôn tổng thể, mẹo làm bài, dạng câu hỏi thường gặp THPT 2026"
  }
};

export const QUESTION_BANK_CS12 = [
  {
    "id": "CS12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mô hình tham chiếu OSI do tổ chức ISO đề xuất gồm bao nhiêu tầng?",
    "options": [
      "4 tầng",
      "7 tầng",
      "6 tầng",
      "5 tầng"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tên các tầng từ Application đến Physical rồi đếm.",
    "explanation": "OSI (Open Systems Interconnection) chia quá trình truyền thông mạng thành 7 tầng, từ trên xuống: Application, Presentation, Session, Transport, Network, Data Link, Physical. Con số 4 là số tầng của mô hình TCP/IP; 5 là mô hình lai thường dùng khi giảng dạy; 6 không phải mô hình chuẩn nào. Mẹo nhớ: All People Seem To Need Data Processing (tầng 7 xuống tầng 1)."
  },
  {
    "id": "CS12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mô hình OSI, tầng nào chịu trách nhiệm định địa chỉ logic (địa chỉ IP) và chọn đường đi cho gói tin?",
    "options": [
      "Tầng Transport (tầng 4)",
      "Tầng Network (tầng 3)",
      "Tầng Data Link (tầng 2)",
      "Tầng Session (tầng 5)"
    ],
    "correctIndex": 1,
    "hint": "Router hoạt động ở tầng này và xử lý địa chỉ IP.",
    "explanation": "Tầng Network (tầng 3) đảm nhiệm địa chỉ logic (IPv4/IPv6) và định tuyến (routing) để đưa gói tin từ mạng nguồn đến mạng đích; thiết bị tiêu biểu là router. Tầng Transport (4) lo truyền dữ liệu giữa hai tiến trình bằng cổng (port) như TCP/UDP. Tầng Data Link (2) dùng địa chỉ vật lý MAC trong cùng một mạng cục bộ. Tầng Session (5) quản lý phiên làm việc."
  },
  {
    "id": "CS12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đơn vị dữ liệu giao thức (PDU) ở tầng Transport khi dùng giao thức TCP được gọi là gì?",
    "options": [
      "Bit",
      "Segment",
      "Packet",
      "Frame"
    ],
    "correctIndex": 1,
    "hint": "Mỗi tầng có một tên PDU riêng: Data, Segment, Packet, Frame, Bits.",
    "explanation": "Khi đóng gói, dữ liệu ứng dụng (Data) được tầng Transport thêm tiêu đề TCP và thành Segment (với UDP gọi là Datagram). Tầng Network thêm tiêu đề IP thành Packet, tầng Data Link thêm tiêu đề và đuôi thành Frame, cuối cùng tầng Physical truyền dưới dạng Bit. Lỗi thường gặp là gọi nhầm Segment thành Packet."
  },
  {
    "id": "CS12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở tầng Data Link, PDU được gọi là gì và dùng loại địa chỉ nào để xác định thiết bị trong cùng mạng LAN?",
    "options": [
      "Packet; địa chỉ IP",
      "Frame; địa chỉ MAC",
      "Segment; số cổng (port)",
      "Frame; địa chỉ IP"
    ],
    "correctIndex": 1,
    "hint": "Switch làm việc với PDU và địa chỉ của tầng này.",
    "explanation": "Tầng Data Link đóng gói gói tin thành Frame và dùng địa chỉ MAC 48-bit để chuyển frame giữa các thiết bị trong cùng một mạng LAN (ví dụ switch tra bảng MAC). Packet và địa chỉ IP thuộc tầng Network; Segment và port thuộc tầng Transport. Phương án 'Frame; địa chỉ IP' sai vì IP là địa chỉ logic của tầng 3, không dùng để switch chuyển frame."
  },
  {
    "id": "CS12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tầng Internet của mô hình TCP/IP tương ứng với tầng nào của mô hình OSI?",
    "options": [
      "Tầng Data Link",
      "Tầng Application",
      "Tầng Transport",
      "Tầng Network"
    ],
    "correctIndex": 3,
    "hint": "Giao thức IP nằm ở tầng Internet của TCP/IP.",
    "explanation": "Mô hình TCP/IP có 4 tầng: Application, Transport, Internet, Network Access. Tầng Internet chứa giao thức IP, ICMP, ARP... và tương ứng tầng Network (3) của OSI. Tầng Transport của TCP/IP ứng với Transport của OSI; Network Access gộp Data Link và Physical; Application gộp Application, Presentation và Session."
  },
  {
    "id": "CS12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tầng Application của mô hình TCP/IP tương ứng với những tầng nào của mô hình OSI?",
    "options": [
      "Application, Presentation và Session",
      "Data Link và Physical",
      "Transport và Network",
      "Chỉ Application"
    ],
    "correctIndex": 0,
    "hint": "TCP/IP có 4 tầng nên phải gộp bớt 3 tầng trên cùng của OSI.",
    "explanation": "Mô hình TCP/IP gộp ba tầng trên cùng của OSI (Application, Presentation, Session) thành một tầng Application duy nhất, nên các giao thức HTTP, DNS, FTP vừa lo giao tiếp ứng dụng vừa lo định dạng/mã hóa/phiên. Transport và Network tương ứng riêng rẽ với Transport và Internet; Data Link và Physical được gộp thành Network Access."
  },
  {
    "id": "CS12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chức năng mã hóa, nén dữ liệu và chuyển đổi định dạng (ví dụ ASCII sang Unicode) thuộc tầng nào của mô hình OSI?",
    "options": [
      "Tầng Session",
      "Tầng Transport",
      "Tầng Presentation",
      "Tầng Application"
    ],
    "correctIndex": 2,
    "hint": "Tầng này lo 'cách trình bày' dữ liệu để bên nhận hiểu được.",
    "explanation": "Tầng Presentation (tầng 6) chịu trách nhiệm biểu diễn dữ liệu: chuyển mã ký tự, mã hóa/giải mã, nén/giải nén. Tầng Session (5) thiết lập, duy trì và kết thúc phiên làm việc. Tầng Application (7) cung cấp giao diện dịch vụ mạng cho người dùng/ứng dụng. Tầng Transport (4) lo truyền tin cậy và phân đoạn."
  },
  {
    "id": "CS12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi máy tính gửi dữ liệu đi, thứ tự đóng gói (encapsulation) đúng từ tầng trên xuống tầng dưới là:",
    "options": [
      "Data → Segment → Packet → Frame → Bits",
      "Data → Frame → Packet → Segment → Bits",
      "Data → Packet → Segment → Frame → Bits",
      "Data → Segment → Frame → Packet → Bits"
    ],
    "correctIndex": 0,
    "hint": "Đi từ Transport đến Network đến Data Link đến Physical.",
    "explanation": "Thứ tự đóng gói: dữ liệu ứng dụng (Data) → tầng Transport thêm header TCP/UDP tạo Segment → tầng Network thêm header IP tạo Packet → tầng Data Link thêm header/trailer tạo Frame → tầng Physical chuyển thành chuỗi Bits. Hai phương án đảo Segment/Packet hoặc Frame/Packet sai vì mâu thuẫn thứ tự tầng 4 → 3 → 2 → 1. Bên nhận thực hiện giải đóng gói (decapsulation) theo chiều ngược lại."
  },
  {
    "id": "CS12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy tính ping được 127.0.0.1 nhưng không ping được máy khác trong LAN, và đèn tín hiệu trên cổng mạng tắt hoàn toàn. Sự cố nhiều khả năng nằm ở tầng nào của OSI?",
    "options": [
      "Tầng Application (tầng 7)",
      "Tầng Transport (tầng 4)",
      "Tầng Presentation (tầng 6)",
      "Tầng Physical (tầng 1)"
    ],
    "correctIndex": 3,
    "hint": "Đèn tín hiệu tắt cho biết ngay không có kết nối điện/quang.",
    "explanation": "Ping 127.0.0.1 thành công chứng tỏ ngăn xếp TCP/IP trên máy vẫn hoạt động. Đèn cổng tắt nghĩa là không có tín hiệu: có thể cáp đứt, lỏng đầu RJ45 hoặc card mạng hỏng, đó là vấn đề tầng Physical. Lỗi tầng Application/Presentation/Transport thường làm một dịch vụ cụ thể không chạy chứ không làm mất tín hiệu ở cổng. Nguyên tắc khắc phục: kiểm tra từ tầng 1 lên."
  },
  {
    "id": "CS12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mô hình OSI và TCP/IP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gói tin đi từ máy A sang máy B qua 2 router (không dùng NAT). Khi đi qua mỗi router, thông tin nào sau đây thay đổi?",
    "options": [
      "Số cổng nguồn và cổng đích của segment",
      "Địa chỉ MAC nguồn và MAC đích của frame",
      "Địa chỉ IP nguồn và IP đích của packet",
      "Không có thông tin nào thay đổi"
    ],
    "correctIndex": 1,
    "hint": "Frame chỉ có hiệu lực trên một chặng (hop); IP là địa chỉ đầu-cuối.",
    "explanation": "Địa chỉ IP nguồn/đích giữ nguyên suốt hành trình (nếu không có NAT) vì là địa chỉ đầu-cuối ở tầng 3, và số cổng ở tầng 4 cũng không đổi. Ở mỗi router, frame cũ bị gỡ ra và router tạo frame mới với MAC nguồn là MAC cổng ra của router, MAC đích là MAC của chặng kế tiếp. Vì vậy MAC thay đổi theo từng hop còn IP thì không."
  },
  {
    "id": "CS12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv4 có độ dài bao nhiêu bit và thường được viết dưới dạng nào?",
    "options": [
      "32 bit, 8 nhóm thập lục phân phân cách bằng dấu hai chấm",
      "128 bit, 4 octet thập phân",
      "32 bit, 4 octet thập phân phân cách bằng dấu chấm",
      "48 bit, 6 octet thập lục phân"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ quen thuộc: 192.168.1.1.",
    "explanation": "IPv4 gồm 32 bit chia thành 4 octet (mỗi octet 8 bit, giá trị 0-255), viết dạng thập phân có dấu chấm, ví dụ 192.168.1.1. Tổng số địa chỉ là 2³² ≈ 4,29 tỉ. 128 bit và nhóm thập lục phân là đặc điểm của IPv6, còn 48 bit là độ dài địa chỉ MAC."
  },
  {
    "id": "CS12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ 192.168.1.10 thuộc lớp địa chỉ nào theo cách phân lớp IPv4?",
    "options": [
      "Lớp B",
      "Lớp D",
      "Lớp A",
      "Lớp C"
    ],
    "correctIndex": 3,
    "hint": "Xét giá trị của octet đầu tiên: 192 nằm trong khoảng nào?",
    "explanation": "Phân lớp theo octet đầu: lớp A: 1-126, lớp B: 128-191, lớp C: 192-223, lớp D: 224-239 (multicast), lớp E: 240-255. Octet đầu 192 nằm trong 192-223 nên là lớp C với mask mặc định 255.255.255.0 (/24). Đây cũng là dải địa chỉ riêng 192.168.0.0/16."
  },
  {
    "id": "CS12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "easy",
    "question": "Dải giá trị octet đầu tiên của địa chỉ IPv4 lớp A (không tính dải loopback) là:",
    "options": [
      "192 – 223",
      "1 – 126",
      "128 – 191",
      "1 – 127"
    ],
    "correctIndex": 1,
    "hint": "Bit đầu tiên của lớp A là 0; 127 dành riêng cho loopback.",
    "explanation": "Lớp A bắt đầu bằng bit 0 nên octet đầu từ 0 đến 127, nhưng 0 là địa chỉ mặc định và 127 dành cho loopback (127.0.0.1), vì vậy dải sử dụng thực tế là 1-126. 128-191 là lớp B và 192-223 là lớp C. Phương án 1-127 sai vì 127.x.x.x không dùng để đặt cho máy trên mạng."
  },
  {
    "id": "CS12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạng 192.168.10.0/26 có tối đa bao nhiêu địa chỉ host hợp lệ?",
    "options": [
      "30",
      "64",
      "126",
      "62"
    ],
    "correctIndex": 3,
    "hint": "Số bit host = 32 − 26; công thức 2ⁿ − 2.",
    "explanation": "Với /26, số bit host n = 32 − 26 = 6. Tổng địa chỉ = 2⁶ = 64, trừ địa chỉ mạng (đầu) và địa chỉ broadcast (cuối) còn 64 − 2 = 62 host hợp lệ. Đáp án 64 quên trừ 2; 30 là của /27 (2⁵ − 2); 126 là của /25 (2⁷ − 2)."
  },
  {
    "id": "CS12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Subnet mask tương ứng với prefix /27 là:",
    "options": [
      "255.255.255.248",
      "255.255.255.192",
      "255.255.255.240",
      "255.255.255.224"
    ],
    "correctIndex": 3,
    "hint": "27 = 24 + 3, tức 3 bit đầu của octet cuối bằng 1: 128 + 64 + 32.",
    "explanation": "/27 có 27 bit 1 liên tiếp: ba octet đầu là 255, octet cuối có 3 bit 1 đầu = 11100000₂ = 128 + 64 + 32 = 224, nên mask là 255.255.255.224. /26 → .192 (2 bit), /28 → .240 (4 bit), /29 → .248 (5 bit); hai phương án nhiễu là những prefix lân cận."
  },
  {
    "id": "CS12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ mạng (network address) của máy có IP 172.16.45.200/20 là:",
    "options": [
      "172.16.32.0",
      "172.16.40.0",
      "172.16.0.0",
      "172.16.45.0"
    ],
    "correctIndex": 0,
    "hint": "/20 = 255.255.240.0; block size ở octet thứ 3 là 256 − 240 = 16.",
    "explanation": "/20 có mask 255.255.240.0, bước nhảy (block size) ở octet thứ 3 là 256 − 240 = 16. Các mạng con ở octet 3: 0, 16, 32, 48... Giá trị 45 nằm giữa 32 và 47 nên network là 172.16.32.0 (broadcast là 172.16.47.255). Phương án 172.16.45.0 là nhầm với /24; 172.16.40.0 không phải bội số của 16; 172.16.0.0 là /16."
  },
  {
    "id": "CS12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ broadcast của mạng chứa máy 10.1.2.77/28 là:",
    "options": [
      "10.1.2.95",
      "10.1.2.80",
      "10.1.2.79",
      "10.1.2.78"
    ],
    "correctIndex": 2,
    "hint": "/28 có block size 16 ở octet cuối: tìm bội số của 16 chứa 77.",
    "explanation": "/28 ứng với mask 255.255.255.240, block size = 256 − 240 = 16. Các mạng con ở octet cuối: 0, 16, 32, 48, 64, 80... 77 thuộc mạng 64-79, nên network = 10.1.2.64, broadcast = 10.1.2.79 (địa chỉ cuối), host hợp lệ .65 đến .78. 10.1.2.80 là địa chỉ mạng kế tiếp; 10.1.2.95 là broadcast của mạng 80-95."
  },
  {
    "id": "CS12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chia mạng 192.168.1.0/24 thành 4 mạng con có kích thước bằng nhau. Subnet mask mới và số host hợp lệ mỗi mạng con là:",
    "options": [
      "255.255.255.224; 30 host",
      "255.255.255.128; 126 host",
      "255.255.255.192; 62 host",
      "255.255.255.192; 64 host"
    ],
    "correctIndex": 2,
    "hint": "4 mạng con cần mượn 2 bit (2² = 4) từ phần host.",
    "explanation": "Cần 4 mạng con nên mượn 2 bit host: /24 → /26, mask 255.255.255.192. Còn lại 6 bit host nên mỗi mạng có 2⁶ − 2 = 62 host hợp lệ. Các mạng: .0, .64, .128, .192. Phương án /27 tạo 8 mạng con; /25 chỉ tạo 2 mạng; '64 host' sai vì quên trừ địa chỉ mạng và broadcast."
  },
  {
    "id": "CS12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phòng ban cần đặt địa chỉ cho 100 máy. Prefix nhỏ gọn nhất (tiết kiệm địa chỉ nhất) đáp ứng được là:",
    "options": [
      "/24",
      "/25",
      "/27",
      "/26"
    ],
    "correctIndex": 1,
    "hint": "Tìm n nhỏ nhất sao cho 2ⁿ − 2 ≥ 100.",
    "explanation": "Cần 2ⁿ − 2 ≥ 100. Với n = 6: 62 < 100 (không đủ); n = 7: 126 ≥ 100 (đủ). Vậy cần 7 bit host nên prefix = 32 − 7 = /25, cho 126 host hợp lệ. /24 dư rất nhiều (254 host) nên không tiết kiệm; /26 chỉ có 62 host; /27 chỉ có 30 host nên đều không đủ."
  },
  {
    "id": "CS12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 - Phân lớp và tính toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Địa chỉ host hợp lệ cuối cùng trong mạng chứa máy 192.168.5.130/25 là:",
    "options": [
      "192.168.5.254",
      "192.168.5.255",
      "192.168.5.129",
      "192.168.5.253"
    ],
    "correctIndex": 0,
    "hint": "/25 chia octet cuối làm hai nửa: 0-127 và 128-255.",
    "explanation": "/25 có mask 255.255.255.128, block size 128: các mạng .0 và .128. 130 thuộc mạng 192.168.5.128, địa chỉ broadcast là 192.168.5.255. Host hợp lệ cuối cùng là địa chỉ ngay trước broadcast: 192.168.5.254 (host đầu là .129). .255 là broadcast nên không gán cho máy; .129 là host đầu tiên chứ không phải cuối."
  },
  {
    "id": "CS12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv6 có độ dài bao nhiêu bit?",
    "options": [
      "256 bit",
      "64 bit",
      "128 bit",
      "32 bit"
    ],
    "correctIndex": 2,
    "hint": "IPv6 dài gấp 4 lần IPv4.",
    "explanation": "IPv6 dài 128 bit, thường viết thành 8 nhóm, mỗi nhóm 16 bit biểu diễn bằng 4 chữ số thập lục phân, cách nhau bởi dấu hai chấm. Tổng số địa chỉ 2¹²⁸ ≈ 3,4 × 10³⁸. 32 bit là của IPv4; 64 bit là độ dài phần network prefix thông thường của IPv6, không phải toàn bộ địa chỉ."
  },
  {
    "id": "CS12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ loopback của IPv6 là:",
    "options": [
      "ff02::1",
      "::1",
      "fe80::1",
      "::"
    ],
    "correctIndex": 1,
    "hint": "Tương đương 127.0.0.1 trong IPv4.",
    "explanation": "Loopback IPv6 là ::1 (dạng đầy đủ 0000:0000:0000:0000:0000:0000:0000:0001), dùng để kiểm tra ngăn xếp giao thức trên chính máy. '::' là địa chỉ chưa xác định (unspecified); fe80::/10 là link-local; ff02::1 là multicast tới tất cả các nút trong liên kết."
  },
  {
    "id": "CS12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv6 link-local được tự động cấu hình trên giao diện mạng thường bắt đầu bằng tiền tố nào?",
    "options": [
      "ff00::/8",
      "2001::/16",
      "fe80::/10",
      "::1/128"
    ],
    "correctIndex": 2,
    "hint": "Chỉ có hiệu lực trong cùng một đường liên kết, không được định tuyến.",
    "explanation": "Địa chỉ link-local thuộc dải fe80::/10, mỗi giao diện IPv6 tự tạo một địa chỉ như vậy và chỉ dùng được trong cùng liên kết (không đi qua router). 2001::/16 chứa địa chỉ global unicast (ví dụ 2001:db8::/32 dùng làm tài liệu), ff00::/8 là multicast, ::1/128 là loopback."
  },
  {
    "id": "CS12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng rút gọn đúng của địa chỉ 2001:0db8:0000:0000:0000:ff00:0042:8329 là:",
    "options": [
      "2001:db8::ff00:0042:8329",
      "2001:db8::ff:42:8329",
      "2001:db8:0:0:0:ff00:42:8329 ::",
      "2001:db8::ff00:42:8329"
    ],
    "correctIndex": 3,
    "hint": "Bỏ số 0 đứng đầu mỗi nhóm; thay một dãy nhóm toàn 0 liên tiếp bằng '::'.",
    "explanation": "Quy tắc 1: bỏ các số 0 đứng đầu trong mỗi nhóm (0db8 → db8, 0042 → 42). Quy tắc 2: một dãy nhóm 0000 liên tiếp được thay bằng '::' (chỉ một lần). Dãy 3 nhóm 0 ở giữa thành '::', cho kết quả 2001:db8::ff00:42:8329. Không được bỏ số 0 cuối nhóm (ff00 không thể thành ff), và dạng có '::' đặt sai chỗ cuối chuỗi là không hợp lệ."
  },
  {
    "id": "CS12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "medium",
    "question": "Kỹ thuật nào cho phép nhiều máy trong mạng nội bộ cùng truy cập Internet chỉ với MỘT địa chỉ IP công cộng, bằng cách phân biệt qua số cổng?",
    "options": [
      "DHCP",
      "PAT (NAT overload)",
      "DNS",
      "NAT tĩnh (Static NAT)"
    ],
    "correctIndex": 1,
    "hint": "Chữ P trong tên viết tắt là Port.",
    "explanation": "PAT (Port Address Translation, còn gọi NAT overload) ánh xạ nhiều địa chỉ IP riêng sang một IP công cộng và dùng các số cổng nguồn khác nhau để phân biệt từng phiên kết nối. NAT tĩnh ánh xạ 1-1 một IP riêng với một IP công cộng nên không tiết kiệm địa chỉ. DHCP cấp địa chỉ, còn DNS phân giải tên miền; hai giao thức này không dịch địa chỉ."
  },
  {
    "id": "CS12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ nào sau đây thuộc dải địa chỉ IPv4 riêng (private) theo RFC 1918?",
    "options": [
      "172.32.0.1",
      "11.0.0.1",
      "172.20.5.1",
      "192.169.1.1"
    ],
    "correctIndex": 2,
    "hint": "Dải private: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.",
    "explanation": "RFC 1918 quy định ba dải riêng: 10.0.0.0-10.255.255.255, 172.16.0.0-172.31.255.255 và 192.168.0.0-192.168.255.255. 172.20.5.1 nằm trong 172.16-172.31 nên là địa chỉ riêng. 172.32.0.1 vượt ra ngoài dải, 192.169.1.1 khác 192.168.x.x và 11.0.0.1 nằm ngoài 10.x.x.x, đều là địa chỉ công cộng."
  },
  {
    "id": "CS12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "theory",
    "difficulty": "medium",
    "question": "Với địa chỉ IPv6 2001:db8:1:2::10/64, phần nào xác định mạng (network prefix) và phần nào là Interface ID?",
    "options": [
      "32 bit đầu là prefix mạng; 96 bit sau là Interface ID",
      "48 bit đầu là prefix; 80 bit sau là Interface ID",
      "64 bit đầu là prefix mạng; 64 bit sau là Interface ID",
      "Toàn bộ 128 bit là prefix mạng"
    ],
    "correctIndex": 2,
    "hint": "Con số sau dấu / cho biết số bit đầu thuộc phần mạng.",
    "explanation": "Ký hiệu /64 nghĩa là 64 bit đầu (4 nhóm đầu: 2001:db8:1:2) là prefix mạng (gồm global routing prefix và subnet ID), 64 bit còn lại (::10) là Interface ID xác định giao diện trong mạng đó. /64 là kích thước mạng con chuẩn của IPv6 (bắt buộc cho SLAAC). 32, 48 là độ dài prefix thường cấp cho nhà mạng hoặc tổ chức, và /128 mới là địa chỉ máy đơn lẻ."
  },
  {
    "id": "CS12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt nào sau đây giữa IPv6 và IPv4 là ĐÚNG?",
    "options": [
      "IPv6 vẫn dùng địa chỉ broadcast 255.255.255.255",
      "IPv6 không có địa chỉ broadcast, thay bằng multicast",
      "IPv6 chỉ có địa chỉ unicast",
      "IPv6 bắt buộc dùng NAT để truy cập Internet"
    ],
    "correctIndex": 1,
    "hint": "Một địa chỉ như ff02::1 gửi tới mọi nút trong liên kết.",
    "explanation": "IPv6 loại bỏ broadcast để giảm tải cho các máy không liên quan; chức năng gửi tới nhiều nút được thực hiện bằng multicast (ví dụ ff02::1 là tất cả các nút, ff02::2 là tất cả các router) và có thêm anycast. IPv6 có đủ unicast, multicast, anycast. Nhờ không gian địa chỉ khổng lồ, IPv6 không cần NAT để tiết kiệm địa chỉ; 255.255.255.255 là broadcast của IPv4."
  },
  {
    "id": "CS12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu thúc đẩy việc triển khai IPv6 là gì?",
    "options": [
      "IPv4 không thể mã hóa dữ liệu bằng bất kỳ cách nào",
      "Không gian địa chỉ IPv4 (khoảng 4,29 tỉ địa chỉ) đang cạn kiệt",
      "Router không thể định tuyến địa chỉ IPv4 lớp C",
      "IPv4 không hỗ trợ giao thức TCP"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại 2³² bằng bao nhiêu so với số thiết bị kết nối Internet.",
    "explanation": "IPv4 chỉ có 2³² ≈ 4,29 tỉ địa chỉ, không đủ cho hàng chục tỉ thiết bị (điện thoại, IoT...). IPv6 với 2¹²⁸ địa chỉ giải quyết triệt để vấn đề này và giảm sự phụ thuộc vào NAT. Các phương án khác sai: IPv4 vẫn chạy TCP bình thường, có thể bảo mật bằng IPsec/TLS, và router định tuyến tốt địa chỉ lớp C. IPv6 còn đơn giản hóa header và tích hợp IPsec."
  },
  {
    "id": "CS12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 và NAT/PAT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Địa chỉ IPv6 nào sau đây KHÔNG hợp lệ?",
    "options": [
      "::ffff:192.0.2.1",
      "2001:db8::1",
      "fe80::1",
      "2001::db8::1"
    ],
    "correctIndex": 3,
    "hint": "Ký hiệu '::' chỉ được xuất hiện tối đa một lần trong một địa chỉ.",
    "explanation": "Nếu '::' xuất hiện hai lần, bên nhận không thể biết mỗi chỗ đại diện cho bao nhiêu nhóm 0, nên 2001::db8::1 không hợp lệ. 2001:db8::1 và fe80::1 đều dùng đúng một '::'. ::ffff:192.0.2.1 là dạng IPv4-mapped IPv6 hợp lệ, cho phép viết 32 bit cuối theo dạng thập phân của IPv4."
  },
  {
    "id": "CS12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giao thức HTTPS mặc định sử dụng cổng nào?",
    "options": [
      "21",
      "443",
      "8080",
      "80"
    ],
    "correctIndex": 1,
    "hint": "HTTP dùng cổng 80; phiên bản bảo mật dùng cổng khác.",
    "explanation": "HTTPS (HTTP over TLS) mặc định dùng cổng TCP 443, còn HTTP thường dùng cổng 80. Cổng 8080 là cổng HTTP thay thế thường dùng cho proxy hoặc máy chủ thử nghiệm; cổng 21 là cổng điều khiển của FTP. Mẹo nhớ nhanh: HTTP 80, HTTPS 443, SSH 22, DNS 53, SMTP 25."
  },
  {
    "id": "CS12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng chính của dịch vụ DNS là gì?",
    "options": [
      "Cấp phát địa chỉ IP tự động cho máy trạm",
      "Truyền tập tin giữa máy khách và máy chủ",
      "Gửi thư điện tử giữa các máy chủ",
      "Phân giải tên miền thành địa chỉ IP"
    ],
    "correctIndex": 3,
    "hint": "Người dùng gõ www.example.com, máy tính cần biết địa chỉ IP tương ứng.",
    "explanation": "DNS (Domain Name System) hoạt động như danh bạ của Internet: chuyển tên miền dễ nhớ (ví dụ www.example.com) thành địa chỉ IP mà máy tính dùng để kết nối, và có thể phân giải ngược. Cấp IP tự động là việc của DHCP, gửi thư là SMTP, truyền tập tin là FTP/SFTP."
  },
  {
    "id": "CS12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giao thức SSH (đăng nhập từ xa an toàn) mặc định dùng cổng nào?",
    "options": [
      "22",
      "25",
      "110",
      "23"
    ],
    "correctIndex": 0,
    "hint": "Telnet (không mã hóa) dùng cổng 23 nên SSH phải khác.",
    "explanation": "SSH dùng cổng TCP 22 và mã hóa toàn bộ phiên làm việc, thay thế cho Telnet (cổng 23, truyền văn bản thuần không mã hóa). Cổng 25 là SMTP gửi thư, cổng 110 là POP3 nhận thư. Chọn 23 là lỗi nhầm SSH với Telnet."
  },
  {
    "id": "CS12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bốn bước của quá trình cấp phát địa chỉ IP bằng DHCP (DORA) theo đúng thứ tự là:",
    "options": [
      "Discover → Request → Offer → Acknowledge",
      "Request → Discover → Offer → Acknowledge",
      "Offer → Discover → Acknowledge → Request",
      "Discover → Offer → Request → Acknowledge"
    ],
    "correctIndex": 3,
    "hint": "D-O-R-A là chữ cái đầu của các bước theo thứ tự.",
    "explanation": "Máy trạm quảng bá DHCP Discover để tìm máy chủ; máy chủ DHCP phản hồi DHCP Offer kèm địa chỉ đề nghị; máy trạm gửi DHCP Request để chấp nhận một Offer; cuối cùng máy chủ gửi DHCP Acknowledge xác nhận cấp phát (kèm thời gian thuê địa chỉ). Các phương án khác đảo thứ tự nên không hợp logic: máy trạm không thể Request khi chưa nhận Offer."
  },
  {
    "id": "CS12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngoài địa chỉ IP, máy chủ DHCP thường cấp thêm các thông tin cấu hình nào cho máy trạm?",
    "options": [
      "Khóa mã hóa công khai và chứng chỉ số",
      "Địa chỉ MAC, số cổng, giao thức TCP",
      "Tên đăng nhập và mật khẩu Wi-Fi",
      "Subnet mask, default gateway, địa chỉ máy chủ DNS"
    ],
    "correctIndex": 3,
    "hint": "Để ra được Internet, máy cần biết mask, cổng ra và nơi phân giải tên.",
    "explanation": "Một gói cấu hình DHCP thường gồm: địa chỉ IP, subnet mask, default gateway (router để ra mạng ngoài), địa chỉ máy chủ DNS và thời gian thuê (lease time). Địa chỉ MAC là cố định của card mạng do nhà sản xuất cấp; khóa và chứng chỉ thuộc hạ tầng PKI; mật khẩu Wi-Fi không do DHCP cấp."
  },
  {
    "id": "CS12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giao thức nào mặc định tải thư về máy cục bộ (thường xóa thư khỏi máy chủ sau khi tải), dùng cổng 110?",
    "options": [
      "SMTP",
      "HTTP",
      "POP3",
      "IMAP"
    ],
    "correctIndex": 2,
    "hint": "SMTP gửi thư; hai giao thức còn lại dùng để nhận thư.",
    "explanation": "POP3 (cổng TCP 110) tải thư từ hộp thư về máy khách và theo mặc định xóa bản trên máy chủ. IMAP (cổng 143) giữ thư trên máy chủ và đồng bộ nhiều thiết bị. SMTP (cổng 25/587) dùng để gửi thư giữa máy khách và máy chủ hoặc giữa các máy chủ, không phải để nhận về hộp thư."
  },
  {
    "id": "CS12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại bản ghi DNS nào ánh xạ một tên miền sang địa chỉ IPv4?",
    "options": [
      "Bản ghi AAAA",
      "Bản ghi CNAME",
      "Bản ghi MX",
      "Bản ghi A"
    ],
    "correctIndex": 3,
    "hint": "Có một bản ghi dùng chữ A đơn và một bản ghi dùng AAAA cho IPv6.",
    "explanation": "Bản ghi A (Address) trỏ tên miền tới địa chỉ IPv4 32 bit. Bản ghi AAAA (gọi 'quad A') trỏ tới địa chỉ IPv6 128 bit (gấp 4 lần 32 bit). MX chỉ ra máy chủ nhận thư của miền, còn CNAME tạo tên bí danh trỏ sang một tên miền khác."
  },
  {
    "id": "CS12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi một máy chủ thư muốn gửi email tới địa chỉ an@school.edu.vn, nó truy vấn bản ghi DNS nào của miền school.edu.vn để biết máy chủ nhận thư?",
    "options": [
      "Bản ghi PTR",
      "Bản ghi MX",
      "Bản ghi TXT",
      "Bản ghi NS"
    ],
    "correctIndex": 1,
    "hint": "Tên bản ghi bắt nguồn từ Mail eXchanger.",
    "explanation": "Bản ghi MX (Mail Exchanger) liệt kê các máy chủ chịu trách nhiệm nhận thư của miền cùng độ ưu tiên (giá trị nhỏ hơn được ưu tiên). NS cho biết máy chủ tên miền có thẩm quyền; PTR dùng cho phân giải ngược từ IP ra tên; TXT chứa văn bản tự do như SPF, xác thực miền, không dùng để chọn máy chủ nhận thư."
  },
  {
    "id": "CS12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các truy vấn DNS thông thường (phân giải tên) mặc định sử dụng giao thức tầng vận chuyển và cổng nào?",
    "options": [
      "UDP cổng 67",
      "UDP cổng 53",
      "TCP cổng 25",
      "TCP cổng 80"
    ],
    "correctIndex": 1,
    "hint": "Truy vấn DNS nhỏ, cần nhanh nên ưu tiên giao thức không kết nối.",
    "explanation": "Truy vấn DNS thông thường nhỏ và cần phản hồi nhanh nên dùng UDP cổng 53; TCP cổng 53 chỉ dùng khi phản hồi quá lớn hoặc khi chuyển vùng (zone transfer). TCP 80 là HTTP; UDP 67 là cổng của máy chủ DHCP; TCP 25 là SMTP. Ghi nhớ: DNS = 53."
  },
  {
    "id": "CS12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng ứng dụng (HTTP/S, DNS, DHCP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy tính chạy Windows hiển thị địa chỉ IP 169.254.37.8 khi kết nối mạng. Điều này cho thấy điều gì?",
    "options": [
      "Máy đã nhận địa chỉ công cộng hợp lệ từ ISP",
      "Máy đã được cấu hình IP tĩnh đúng cách",
      "Máy đang dùng địa chỉ loopback",
      "Máy không nhận được phản hồi từ máy chủ DHCP và tự cấp địa chỉ APIPA"
    ],
    "correctIndex": 3,
    "hint": "Dải 169.254.0.0/16 là dải link-local tự động của IPv4.",
    "explanation": "Khi gửi DHCP Discover mà không có DHCP Offer nào trả về, Windows tự gán địa chỉ APIPA trong dải 169.254.0.0/16 để vẫn giao tiếp được trong mạng cục bộ nhưng không ra Internet. Địa chỉ này không phải địa chỉ công cộng, không phải loopback (127.0.0.0/8) và không do người dùng cấu hình. Cách xử lý: kiểm tra cáp, DHCP server, rồi chạy ipconfig /renew."
  },
  {
    "id": "CS12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "easy",
    "question": "Đặc điểm nào sau đây đúng với giao thức TCP?",
    "options": [
      "Không có cơ chế kiểm soát lỗi",
      "Hướng kết nối, đảm bảo truyền tin cậy và đúng thứ tự",
      "Không kết nối, không đảm bảo đến nơi",
      "Chỉ dùng cho quảng bá (broadcast)"
    ],
    "correctIndex": 1,
    "hint": "TCP thiết lập kết nối bằng bắt tay trước khi gửi dữ liệu.",
    "explanation": "TCP là giao thức hướng kết nối: thiết lập kết nối bằng bắt tay 3 bước, đánh số thứ tự segment, xác nhận (ACK), truyền lại khi mất gói và kiểm soát luồng, nên dữ liệu đến đủ và đúng thứ tự. Đặc điểm 'không kết nối, không đảm bảo' là của UDP. TCP không dùng cho broadcast và có đầy đủ cơ chế kiểm soát lỗi."
  },
  {
    "id": "CS12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "easy",
    "question": "Quá trình bắt tay ba bước (three-way handshake) của TCP gồm các gói tin theo thứ tự nào?",
    "options": [
      "SYN → ACK → SYN-ACK",
      "SYN-ACK → SYN → ACK",
      "ACK → SYN → SYN-ACK",
      "SYN → SYN-ACK → ACK"
    ],
    "correctIndex": 3,
    "hint": "Client mở đầu bằng SYN, server đáp bằng hai cờ cùng lúc.",
    "explanation": "Client gửi SYN (đề nghị kết nối, kèm số thứ tự ban đầu); server trả lời SYN-ACK (xác nhận và gửi số thứ tự của mình); client gửi ACK xác nhận, sau đó dữ liệu được truyền. Các phương án khác đảo thứ tự: server không thể gửi SYN-ACK trước khi nhận SYN, và client không thể ACK trước khi nhận SYN từ server."
  },
  {
    "id": "CS12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "easy",
    "question": "Ứng dụng nào sau đây phù hợp nhất với giao thức UDP?",
    "options": [
      "Gọi thoại/video trực tuyến (VoIP)",
      "Gửi email có tệp đính kèm",
      "Tải tập tin cài đặt phần mềm",
      "Chuyển khoản ngân hàng qua web"
    ],
    "correctIndex": 0,
    "hint": "Ứng dụng chấp nhận mất vài gói nhưng cần độ trễ thấp.",
    "explanation": "Gọi thoại/video thời gian thực ưu tiên độ trễ thấp; mất một vài gói chỉ làm giảm chất lượng thoáng qua, trong khi chờ truyền lại như TCP sẽ gây giật, lag. UDP không cần bắt tay và không truyền lại nên phù hợp. Chuyển khoản, tải tập tin và email đều cần dữ liệu đầy đủ, chính xác tuyệt đối nên dùng TCP."
  },
  {
    "id": "CS12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số hiệu cổng (port) trong TCP/UDP được biểu diễn bằng bao nhiêu bit, và giá trị lớn nhất là bao nhiêu?",
    "options": [
      "8 bit; 255",
      "32 bit; 4294967295",
      "16 bit; 65536",
      "16 bit; 65535"
    ],
    "correctIndex": 3,
    "hint": "Giá trị lớn nhất của số nhị phân n bit là 2ⁿ − 1.",
    "explanation": "Trường port trong header TCP/UDP dài 16 bit nên có 2¹⁶ = 65536 giá trị từ 0 đến 65535 (giá trị lớn nhất là 2¹⁶ − 1 = 65535). Phương án 65536 sai vì đó là tổng số giá trị chứ không phải giá trị lớn nhất. 8 bit (255) là kích thước một octet IPv4; 32 bit là độ dài địa chỉ IPv4."
  },
  {
    "id": "CS12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "medium",
    "question": "Dải số cổng 0 – 1023 được gọi là gì?",
    "options": [
      "Cổng thông dụng (well-known ports)",
      "Cổng đăng ký (registered ports)",
      "Cổng động/riêng (dynamic/ephemeral ports)",
      "Cổng dành riêng cho UDP"
    ],
    "correctIndex": 0,
    "hint": "Các dịch vụ chuẩn như HTTP, DNS, SSH nằm trong dải này.",
    "explanation": "IANA chia cổng thành ba dải: 0-1023 là well-known ports (HTTP 80, HTTPS 443, DNS 53, SSH 22...), 1024-49151 là registered ports (đăng ký cho ứng dụng cụ thể) và 49152-65535 là dynamic/ephemeral ports (hệ điều hành cấp tạm cho phía client). Dải 0-1023 áp dụng cho cả TCP và UDP, không riêng cho UDP."
  },
  {
    "id": "CS12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cờ nào trong TCP được dùng để một bên báo muốn đóng kết nối một cách bình thường?",
    "options": [
      "RST",
      "PSH",
      "SYN",
      "FIN"
    ],
    "correctIndex": 3,
    "hint": "Quá trình đóng kết nối thường thông qua trao đổi FIN và ACK.",
    "explanation": "Cờ FIN báo bên gửi không còn dữ liệu để gửi; bên kia trả ACK rồi cũng gửi FIN của mình (thường gọi là bắt tay 4 bước để đóng). SYN dùng để mở kết nối. RST là reset, ngắt kết nối đột ngột khi có lỗi. PSH yêu cầu đẩy dữ liệu lên tầng ứng dụng ngay, không liên quan việc đóng kết nối."
  },
  {
    "id": "CS12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ chế cửa sổ trượt (sliding window) của TCP chủ yếu giải quyết vấn đề nào?",
    "options": [
      "Cấp địa chỉ IP động",
      "Phân giải tên miền thành IP",
      "Chọn đường đi ngắn nhất qua mạng",
      "Kiểm soát luồng: bên gửi không gửi quá khả năng nhận của bên nhận"
    ],
    "correctIndex": 3,
    "hint": "Bên nhận thông báo kích thước cửa sổ (window size) trong mỗi ACK.",
    "explanation": "Trong mỗi segment ACK, bên nhận cho biết kích thước cửa sổ nhận; bên gửi chỉ được gửi tối đa lượng byte đó mà chưa cần chờ ACK. Khi nhận được ACK, cửa sổ 'trượt' về phía trước, cho phép gửi tiếp. Nhờ vậy bên nhận chậm không bị tràn bộ đệm. Phân giải tên là DNS, cấp IP là DHCP, chọn đường đi là việc của router và giao thức định tuyến."
  },
  {
    "id": "CS12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Máy khách mở cùng lúc hai kết nối TCP tới máy chủ web 203.0.113.5 cổng 80. Máy chủ phân biệt hai kết nối này nhờ điều gì?",
    "options": [
      "Số cổng đích khác nhau",
      "Số cổng nguồn (source port) của hai kết nối khác nhau",
      "Hai kết nối bị gộp thành một",
      "Địa chỉ MAC đích khác nhau"
    ],
    "correctIndex": 1,
    "hint": "Một kết nối TCP được xác định bởi bộ 4 thông số: IP nguồn, port nguồn, IP đích, port đích.",
    "explanation": "Mỗi kết nối TCP được xác định duy nhất bởi bộ (IP nguồn, port nguồn, IP đích, port đích). Hai kết nối này có IP nguồn, IP đích và port đích (80) giống nhau nên hệ điều hành client cấp hai port nguồn tạm khác nhau (ví dụ 50712 và 50713) để phân biệt. MAC đích không thay đổi vì cùng đi qua gateway, và cổng đích đều là 80."
  },
  {
    "id": "CS12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Header của UDP có kích thước cố định bao nhiêu byte, và so với header TCP tối thiểu (20 byte) thì thế nào?",
    "options": [
      "40 byte, lớn hơn header TCP",
      "8 byte, lớn hơn header TCP",
      "8 byte, nhỏ hơn header TCP",
      "20 byte, bằng header TCP"
    ],
    "correctIndex": 2,
    "hint": "UDP chỉ có 4 trường: cổng nguồn, cổng đích, độ dài, checksum, mỗi trường 2 byte.",
    "explanation": "Header UDP gồm 4 trường 16 bit (source port, destination port, length, checksum) = 4 × 2 = 8 byte cố định. Header TCP tối thiểu 20 byte vì có thêm số thứ tự, số xác nhận, cờ, kích thước cửa sổ... Header nhỏ và không có bắt tay giúp UDP nhẹ và nhanh hơn, đổi lại không có cơ chế tin cậy."
  },
  {
    "id": "CS12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức tầng vận chuyển (TCP và UDP)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cửa sổ nhận (window) là 4000 byte, mỗi segment 1000 byte. Bên gửi đã gửi 4 segment (byte 1-4000) và nhận ACK = 2001 (đã nhận đủ byte 1-2000). Bên gửi có thể gửi thêm tối đa bao nhiêu byte mới ngay lúc này (giả sử cửa sổ vẫn là 4000)?",
    "options": [
      "2000 byte",
      "1000 byte",
      "0 byte",
      "4000 byte"
    ],
    "correctIndex": 0,
    "hint": "Lượng dữ liệu chưa được ACK + dữ liệu gửi mới ≤ kích thước cửa sổ.",
    "explanation": "Dữ liệu đã gửi nhưng chưa được xác nhận là byte 2001-4000, tức 4000 − 2000 = 2000 byte. Cửa sổ cho phép tối đa 4000 byte đang chờ ACK, nên bên gửi còn được gửi thêm 4000 − 2000 = 2000 byte (2 segment, byte 4001-6000). Đáp án 4000 sai vì bỏ qua phần chưa ACK; 0 chỉ đúng khi chưa nhận ACK nào, khi đó cửa sổ đã đầy."
  },
  {
    "id": "CS12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Địa chỉ MAC của card mạng có độ dài bao nhiêu bit?",
    "options": [
      "128 bit",
      "48 bit",
      "32 bit",
      "64 bit"
    ],
    "correctIndex": 1,
    "hint": "Thường viết thành 6 cặp số hex, ví dụ 00:1A:2B:3C:4D:5E.",
    "explanation": "Địa chỉ MAC dài 48 bit (6 byte), biểu diễn bằng 12 chữ số thập lục phân (6 cặp). 3 byte đầu là OUI xác định nhà sản xuất, 3 byte sau do nhà sản xuất gán. 32 bit là IPv4, 128 bit là IPv6, 64 bit là độ dài của EUI-64 hoặc Interface ID IPv6."
  },
  {
    "id": "CS12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thiết bị nào sau đây chuyển tiếp frame dựa trên địa chỉ MAC và hoạt động chủ yếu ở tầng Data Link?",
    "options": [
      "Switch",
      "Repeater",
      "Router",
      "Hub"
    ],
    "correctIndex": 0,
    "hint": "Switch lưu một bảng ánh xạ MAC với cổng.",
    "explanation": "Switch (lớp 2) học địa chỉ MAC nguồn, lưu vào bảng MAC (CAM) và chuyển frame chỉ ra đúng cổng đích. Router hoạt động ở tầng Network, dùng địa chỉ IP để định tuyến giữa các mạng. Hub và Repeater hoạt động ở tầng Physical, chỉ khuếch đại hoặc phát lại tín hiệu tới mọi cổng, không phân tích MAC."
  },
  {
    "id": "CS12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi một máy gửi dữ liệu qua Hub, Hub xử lý gói tin như thế nào?",
    "options": [
      "Mã hóa dữ liệu trước khi gửi",
      "Chỉ gửi ra đúng cổng của máy đích",
      "Chọn đường đi tốt nhất dựa trên địa chỉ IP",
      "Phát lại tín hiệu ra tất cả các cổng còn lại"
    ],
    "correctIndex": 3,
    "hint": "Hub không có bộ nhớ ghi nhớ địa chỉ MAC.",
    "explanation": "Hub là thiết bị tầng 1, nhận tín hiệu điện rồi phát lại ra mọi cổng (trừ cổng nhận) vì không biết máy đích nằm ở cổng nào. Điều này tạo ra một collision domain chung, hiệu suất thấp khi nhiều máy cùng truyền. Chuyển đúng cổng là của switch; chọn đường theo IP là của router; Hub không mã hóa."
  },
  {
    "id": "CS12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong địa chỉ MAC 00:1A:2B:3C:4D:5E, ba byte đầu 00:1A:2B có ý nghĩa gì?",
    "options": [
      "Địa chỉ mạng (network ID)",
      "Số hiệu cổng switch",
      "OUI: mã định danh nhà sản xuất card mạng",
      "Mã VLAN"
    ],
    "correctIndex": 2,
    "hint": "Hai chữ cái đầu của viết tắt này là Organizationally Unique.",
    "explanation": "OUI (Organizationally Unique Identifier) gồm 24 bit đầu do IEEE cấp cho từng nhà sản xuất; 24 bit sau là số seri do nhà sản xuất gán, nhờ đó mỗi card mạng có MAC duy nhất toàn cầu. MAC không chứa thông tin mạng (khác với IP), không phải số cổng switch và cũng không mã hóa VLAN."
  },
  {
    "id": "CS12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Switch xây dựng bảng địa chỉ MAC (CAM table) bằng cách nào?",
    "options": [
      "Ghi lại địa chỉ MAC nguồn của frame nhận được cùng cổng nhận",
      "Hỏi máy chủ DNS",
      "Đọc địa chỉ IP đích của gói tin",
      "Nhận cấu hình từ máy chủ DHCP"
    ],
    "correctIndex": 0,
    "hint": "Switch tự học (learning) khi có lưu lượng đi qua.",
    "explanation": "Mỗi khi nhận frame, switch ghi cặp (MAC nguồn, cổng vào) vào bảng MAC; sau này frame có MAC đích đã biết sẽ được chuyển thẳng tới cổng đó. Switch lớp 2 không xem địa chỉ IP, không phụ thuộc DHCP hay DNS. Các mục trong bảng có thời gian sống (aging) và sẽ bị xóa nếu không còn lưu lượng."
  },
  {
    "id": "CS12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một switch 24 cổng chưa cấu hình VLAN, mỗi cổng nối một máy. Số collision domain và số broadcast domain lần lượt là:",
    "options": [
      "24 và 24",
      "1 và 24",
      "1 và 1",
      "24 và 1"
    ],
    "correctIndex": 3,
    "hint": "Switch tách collision domain theo cổng nhưng không tách broadcast domain nếu không có VLAN.",
    "explanation": "Mỗi cổng switch là một collision domain riêng nên có 24 collision domain (hoạt động full-duplex nên thực tế không còn va chạm). Switch chuyển tiếp broadcast ra mọi cổng nên toàn bộ 24 máy cùng một broadcast domain, tức 1. Chỉ router hoặc VLAN mới chia nhỏ broadcast domain. Hub mới có 1 collision domain duy nhất."
  },
  {
    "id": "CS12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Công dụng chính của VLAN trên switch là gì?",
    "options": [
      "Mã hóa dữ liệu giữa các máy",
      "Tăng tốc độ của cáp mạng",
      "Chia một switch vật lý thành nhiều mạng logic (broadcast domain) tách biệt",
      "Chuyển tên miền thành địa chỉ IP"
    ],
    "correctIndex": 2,
    "hint": "VLAN = Virtual LAN.",
    "explanation": "VLAN cho phép gom các cổng/máy theo chức năng (ví dụ phòng Kế toán, phòng Kỹ thuật) vào các mạng logic riêng, mỗi VLAN là một broadcast domain, giảm lưu lượng broadcast và tăng bảo mật. VLAN không làm tăng tốc độ cáp, không phân giải tên và không tự mã hóa dữ liệu."
  },
  {
    "id": "CS12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giao thức STP (Spanning Tree Protocol) được dùng trên switch nhằm mục đích gì?",
    "options": [
      "Cấp địa chỉ IP động",
      "Phân giải IP thành MAC",
      "Tăng số cổng của switch",
      "Ngăn chặn vòng lặp lớp 2 và hiện tượng bão broadcast"
    ],
    "correctIndex": 3,
    "hint": "Khi có hai đường nối vòng giữa các switch, frame broadcast có thể quay vòng mãi.",
    "explanation": "Khi các switch được nối dư đường tạo vòng lặp, frame broadcast bị chuyển đi chuyển lại không kết thúc (broadcast storm) làm sập mạng. STP bầu chọn một switch gốc (root bridge) và chặn (blocking) một số cổng dư để tạo cấu trúc cây không vòng, đồng thời giữ đường dự phòng sẵn sàng khi đường chính hỏng. Cấp IP là DHCP; phân giải IP thành MAC là ARP."
  },
  {
    "id": "CS12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Switch nhận một frame có địa chỉ MAC đích chưa có trong bảng MAC. Switch sẽ xử lý thế nào?",
    "options": [
      "Gửi yêu cầu DNS để tìm địa chỉ đích",
      "Hủy frame ngay lập tức",
      "Gửi frame trả lại cổng nguồn",
      "Gửi frame ra tất cả các cổng trừ cổng đã nhận (flooding)"
    ],
    "correctIndex": 3,
    "hint": "Switch chưa biết đích nằm ở cổng nào nên chưa thể gửi chọn lọc.",
    "explanation": "Với unicast không xác định, switch flooding frame ra mọi cổng (trừ cổng nhận) trong cùng VLAN. Khi máy đích trả lời, switch ghi nhận MAC nguồn của nó vào bảng và các frame sau được gửi trực tiếp. Hủy frame sẽ làm mất kết nối lần đầu; gửi trả về cổng nguồn không có ý nghĩa; DNS không tham gia vào chuyển mạch lớp 2."
  },
  {
    "id": "CS12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng LAN và thiết bị mạng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai máy thuộc VLAN 10 và VLAN 20 trên cùng một switch lớp 2 muốn liên lạc với nhau. Cần bổ sung điều gì?",
    "options": [
      "Không cần gì, switch tự chuyển frame giữa các VLAN",
      "Đặt cả hai máy cùng địa chỉ MAC",
      "Một router (router-on-a-stick) hoặc switch lớp 3 để định tuyến giữa các VLAN",
      "Thêm một hub vào giữa"
    ],
    "correctIndex": 2,
    "hint": "Mỗi VLAN là một mạng IP riêng, cần thiết bị lớp 3 để chuyển giữa các mạng.",
    "explanation": "Mỗi VLAN là một broadcast domain và thường ứng với một mạng IP riêng; switch lớp 2 không chuyển frame giữa các VLAN. Cần thiết bị tầng 3: router cấu hình các sub-interface (router-on-a-stick) hoặc switch lớp 3 có SVI để định tuyến. Hub không tách VLAN, MAC trùng gây xung đột, và switch lớp 2 chắc chắn không tự chuyển giữa các VLAN."
  },
  {
    "id": "CS12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "HTTPS đảm bảo tính bảo mật cho dữ liệu truyền giữa trình duyệt và máy chủ web bằng giao thức nào?",
    "options": [
      "SSL/TLS",
      "FTP",
      "ICMP",
      "SNMP"
    ],
    "correctIndex": 0,
    "hint": "HTTPS = HTTP + lớp mã hóa nằm giữa HTTP và TCP.",
    "explanation": "HTTPS là HTTP chạy trên lớp bảo mật SSL/TLS: TLS thương lượng thuật toán, xác thực máy chủ bằng chứng chỉ số và mã hóa dữ liệu, ngăn kẻ nghe lén đọc được nội dung. FTP truyền tập tin (không mã hóa mặc định), SNMP quản trị thiết bị mạng và ICMP dùng cho thông báo lỗi/ping. Hiện nay SSL đã lỗi thời, TLS 1.2 và 1.3 là phiên bản được dùng."
  },
  {
    "id": "CS12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng chính của tường lửa (firewall) là gì?",
    "options": [
      "Phân giải tên miền",
      "Sao lưu dữ liệu tự động",
      "Tăng tốc độ đường truyền Internet",
      "Lọc lưu lượng mạng vào/ra theo các quy tắc đã đặt"
    ],
    "correctIndex": 3,
    "hint": "Firewall giống 'người gác cổng' quyết định cho đi qua hay chặn.",
    "explanation": "Firewall kiểm tra gói tin theo các quy tắc (địa chỉ IP, cổng, giao thức, trạng thái kết nối) để cho phép hoặc chặn, bảo vệ mạng nội bộ khỏi truy cập trái phép. Nó không làm tăng tốc độ đường truyền, không phân giải tên miền (DNS) và không có chức năng sao lưu."
  },
  {
    "id": "CS12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Xác thực hai yếu tố (2FA) yêu cầu người dùng cung cấp những gì?",
    "options": [
      "Hai lần nhập lại cùng một mật khẩu",
      "Hai loại bằng chứng khác nhau, ví dụ mật khẩu và mã OTP gửi về điện thoại",
      "Hai mật khẩu khác nhau cùng loại",
      "Mật khẩu viết hoa và mật khẩu viết thường"
    ],
    "correctIndex": 1,
    "hint": "Hai yếu tố thuộc hai nhóm khác nhau: cái bạn biết, cái bạn có, cái bạn là.",
    "explanation": "2FA kết hợp hai yếu tố thuộc hai nhóm khác nhau: điều bạn biết (mật khẩu, PIN), điều bạn có (điện thoại, thẻ, token) hoặc điều bạn là (vân tay, khuôn mặt). Nếu kẻ xấu lộ mật khẩu vẫn không có mã OTP. Hai mật khẩu cùng loại hay nhập lại mật khẩu vẫn chỉ là một yếu tố."
  },
  {
    "id": "CS12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mã hóa bất đối xứng RSA, để gửi bí mật một thông điệp cho Bình, An cần dùng khóa nào?",
    "options": [
      "Khóa riêng của Bình để mã hóa",
      "Khóa công khai của An để mã hóa",
      "Khóa riêng của An để mã hóa",
      "Khóa công khai của Bình để mã hóa"
    ],
    "correctIndex": 3,
    "hint": "Chỉ Bình mới giải mã được nên phải dùng khóa mà chỉ Bình có thể 'mở'.",
    "explanation": "RSA có cặp khóa: khóa công khai (ai cũng biết) và khóa riêng (giữ bí mật). An mã hóa bằng khóa công khai của Bình, và chỉ khóa riêng của Bình mới giải mã được, nên chỉ Bình đọc được. Mã hóa bằng khóa riêng của người gửi là cơ chế chữ ký số (nhằm xác thực, không phải bảo mật). Dùng khóa công khai của chính An thì Bình không giải mã được."
  },
  {
    "id": "CS12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tấn công DDoS (Distributed Denial of Service) hoạt động như thế nào?",
    "options": [
      "Đánh cắp mật khẩu bằng cách thử mọi tổ hợp ký tự",
      "Chèn mã độc vào trang web để lấy cookie người dùng",
      "Nhiều máy bị điều khiển cùng gửi lượng yêu cầu khổng lồ làm máy chủ quá tải",
      "Giả mạo email để lừa người dùng cung cấp thông tin"
    ],
    "correctIndex": 2,
    "hint": "Chữ D đầu tiên là Distributed – phân tán từ nhiều nguồn.",
    "explanation": "DDoS huy động mạng lưới nhiều máy (botnet) cùng gửi lượng truy cập khổng lồ khiến băng thông hoặc tài nguyên máy chủ cạn kiệt, người dùng thật không truy cập được dịch vụ. Dò mật khẩu là brute force; chèn mã vào trang web là XSS; giả mạo email lừa đảo là phishing."
  },
  {
    "id": "CS12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong tấn công Man-in-the-Middle (MitM), kẻ tấn công làm gì?",
    "options": [
      "Thử lần lượt mọi mật khẩu có thể",
      "Mã hóa dữ liệu nạn nhân rồi đòi tiền chuộc",
      "Chen vào giữa hai bên giao tiếp để nghe lén hoặc sửa nội dung",
      "Làm tê liệt máy chủ bằng lưu lượng giả"
    ],
    "correctIndex": 2,
    "hint": "Hai bên tưởng đang nói chuyện trực tiếp với nhau.",
    "explanation": "MitM đặt kẻ tấn công vào giữa kênh liên lạc (ví dụ qua Wi-Fi giả mạo, ARP spoofing) để đọc trộm, thay đổi hoặc chèn dữ liệu mà hai bên không hay biết. Dùng HTTPS với chứng chỉ hợp lệ giúp phát hiện và chống lại việc này. Phương án 2 là DoS, phương án 3 là brute force, phương án 4 là ransomware."
  },
  {
    "id": "CS12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "theory",
    "difficulty": "medium",
    "question": "VPN (Virtual Private Network) cung cấp lợi ích chính nào khi kết nối qua Internet công cộng?",
    "options": [
      "Tăng băng thông thực tế của gói cước",
      "Tự động cấp địa chỉ IP cho mọi thiết bị trong LAN",
      "Thay thế hoàn toàn phần mềm diệt virus",
      "Tạo đường hầm được mã hóa để truyền dữ liệu an toàn"
    ],
    "correctIndex": 3,
    "hint": "Dữ liệu được 'bọc' và mã hóa trong một đường hầm giữa hai đầu.",
    "explanation": "VPN thiết lập đường hầm (tunnel) mã hóa giữa thiết bị và mạng đích, giúp nhân viên truy cập an toàn vào mạng công ty từ xa hoặc che giấu lưu lượng khỏi người nghe lén trên mạng công cộng. VPN không tăng băng thông, không thay DHCP và không thay thế phần mềm diệt virus."
  },
  {
    "id": "CS12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho RSA với p = 3, q = 11, e = 3, d = 7 (n = 33). Mã hóa bản rõ M = 4 theo công thức C = Mᵉ mod n, ta được bản mã C bằng:",
    "options": [
      "31",
      "7",
      "12",
      "64"
    ],
    "correctIndex": 0,
    "hint": "Tính 4³ rồi lấy phần dư khi chia cho 33.",
    "explanation": "n = p × q = 33, φ(n) = (3 − 1)(11 − 1) = 20, e = 3 và d = 7 thỏa e × d = 21 ≡ 1 (mod 20). Mã hóa: C = 4³ mod 33 = 64 mod 33 = 64 − 33 = 31. Kiểm tra giải mã: 31⁷ mod 33 = (−2)⁷ mod 33 = −128 mod 33 = 4 (vì −128 + 132 = 4), đúng bản rõ. 64 là chưa lấy phần dư; 12 = 4 × 3 là nhầm phép nhân với lũy thừa."
  },
  {
    "id": "CS12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao TLS thường dùng mã hóa bất đối xứng để trao đổi khóa, sau đó dùng mã hóa đối xứng (như AES) để mã hóa dữ liệu phiên?",
    "options": [
      "Mã hóa đối xứng nhanh hơn nhiều, còn bất đối xứng giải quyết việc trao đổi khóa an toàn",
      "Mã hóa đối xứng không thể dùng cho dữ liệu lớn",
      "Mã hóa đối xứng an toàn hơn trong mọi trường hợp",
      "Mã hóa bất đối xứng không cần dùng khóa"
    ],
    "correctIndex": 0,
    "hint": "So sánh tốc độ tính toán và vấn đề chia sẻ khóa của hai loại mã hóa.",
    "explanation": "Mã hóa bất đối xứng (RSA, ECDH) giải quyết bài toán chia sẻ khóa qua kênh không an toàn nhưng tính toán chậm. Mã hóa đối xứng (AES) rất nhanh, phù hợp cho lượng dữ liệu lớn nhưng cần hai bên có chung khóa. TLS kết hợp ưu điểm của cả hai: dùng bất đối xứng để thỏa thuận khóa phiên, rồi dùng khóa phiên đối xứng để mã hóa dữ liệu. Phát biểu 'an toàn hơn trong mọi trường hợp' hoặc 'không cần khóa' đều sai."
  },
  {
    "id": "CS12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "An toàn mạng và mã hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "An muốn ký số một văn bản để Bình có thể xác minh văn bản do chính An gửi và không bị sửa. An cần dùng khóa nào để tạo chữ ký, và Bình dùng khóa nào để kiểm tra?",
    "options": [
      "An ký bằng khóa công khai của Bình; Bình kiểm tra bằng khóa riêng của Bình",
      "An ký bằng khóa riêng của Bình; Bình kiểm tra bằng khóa công khai của An",
      "An ký bằng khóa công khai của An; Bình kiểm tra bằng khóa riêng của An",
      "An ký bằng khóa riêng của An; Bình kiểm tra bằng khóa công khai của An"
    ],
    "correctIndex": 3,
    "hint": "Chỉ An mới được tạo chữ ký nên phải dùng khóa chỉ An sở hữu; ai cũng kiểm tra được nên dùng khóa công khai.",
    "explanation": "Chữ ký số đảo vai trò khóa so với mã hóa bảo mật: người gửi ký (mã hóa giá trị băm của văn bản) bằng khóa riêng của mình, ai cũng có thể kiểm tra bằng khóa công khai của người gửi. Nếu kiểm tra khớp, văn bản chắc chắn do An ký (xác thực, chống chối bỏ) và chưa bị sửa (toàn vẹn). Các phương án còn lại dùng sai khóa nên Bình không thể kiểm tra, hoặc khóa riêng của người khác bị lộ."
  },
  {
    "id": "CS12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "easy",
    "question": "Lệnh ping dùng để làm gì?",
    "options": [
      "Kiểm tra khả năng kết nối tới một máy bằng gói ICMP Echo",
      "Xem bảng ARP",
      "Hiển thị cấu hình IP của máy",
      "Liệt kê các cổng đang mở"
    ],
    "correctIndex": 0,
    "hint": "Nó gửi yêu cầu và đo thời gian phản hồi.",
    "explanation": "ping gửi gói ICMP Echo Request đến địa chỉ đích và chờ ICMP Echo Reply, hiển thị thời gian khứ hồi (RTT) và tỷ lệ mất gói. Xem cấu hình IP dùng ipconfig, xem bảng ARP dùng arp -a, liệt kê cổng dùng netstat."
  },
  {
    "id": "CS12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên Windows, lệnh nào hiển thị lần lượt các router mà gói tin đi qua để tới đích?",
    "options": [
      "ipconfig",
      "nslookup",
      "netstat",
      "tracert"
    ],
    "correctIndex": 3,
    "hint": "Trên Linux/macOS lệnh tương ứng là traceroute.",
    "explanation": "tracert (traceroute trên Linux/macOS) gửi các gói có TTL tăng dần 1, 2, 3...; mỗi router khi giảm TTL về 0 sẽ trả thông báo ICMP Time Exceeded, nhờ đó liệt kê được từng chặng và thời gian. ipconfig xem cấu hình IP, nslookup truy vấn DNS, netstat xem kết nối và cổng."
  },
  {
    "id": "CS12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "easy",
    "question": "Lệnh nào cho phép xem đầy đủ cấu hình mạng gồm địa chỉ MAC, IP, subnet mask, gateway, DNS, DHCP của máy Windows?",
    "options": [
      "arp -s",
      "nslookup -all",
      "ipconfig /all",
      "ping -t"
    ],
    "correctIndex": 2,
    "hint": "Thêm tham số /all vào lệnh xem cấu hình IP.",
    "explanation": "ipconfig chỉ hiển thị IP, mask, gateway; thêm /all sẽ hiện chi tiết hơn: địa chỉ vật lý (MAC), DHCP có bật không, địa chỉ máy chủ DHCP/DNS, thời gian thuê. ping -t ping liên tục, arp -s thêm bản ghi ARP tĩnh, còn nslookup -all không phải cách xem cấu hình máy."
  },
  {
    "id": "CS12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh nslookup www.example.com thực hiện nhiệm vụ gì?",
    "options": [
      "Mở cổng 53 trên máy tính",
      "Truy vấn máy chủ DNS để lấy địa chỉ IP của tên miền",
      "Hiển thị đường đi tới tên miền",
      "Gửi gói ICMP đến tên miền"
    ],
    "correctIndex": 1,
    "hint": "Tên lệnh là Name Server lookup.",
    "explanation": "nslookup gửi truy vấn đến máy chủ DNS (mặc định là DNS đang cấu hình) và hiển thị kết quả phân giải như bản ghi A/AAAA/MX. Gửi ICMP là việc của ping, hiển thị đường đi là của tracert. nslookup không mở cổng nào trên máy."
  },
  {
    "id": "CS12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh netstat -an dùng để làm gì?",
    "options": [
      "Liệt kê các kết nối và cổng đang lắng nghe dưới dạng số",
      "Quét lỗi ổ đĩa",
      "Xem bảng định tuyến của router",
      "Đổi địa chỉ IP của máy"
    ],
    "correctIndex": 0,
    "hint": "Tham số -a là all, -n là hiển thị địa chỉ và cổng ở dạng số.",
    "explanation": "netstat -an hiển thị mọi kết nối TCP/UDP và các cổng đang LISTENING cùng trạng thái (ESTABLISHED, TIME_WAIT...) với địa chỉ/cổng dạng số, không phân giải tên. Dùng để kiểm tra dịch vụ đang mở cổng nào hoặc phát hiện kết nối lạ. Muốn xem bảng định tuyến dùng route print; đổi IP dùng cấu hình mạng; quét ổ đĩa dùng chkdsk."
  },
  {
    "id": "CS12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh arp -a hiển thị thông tin gì?",
    "options": [
      "Bảng ánh xạ địa chỉ IP sang địa chỉ MAC trên máy",
      "Danh sách tên miền đã truy cập",
      "Tốc độ đường truyền",
      "Danh sách cổng mở trên Internet"
    ],
    "correctIndex": 0,
    "hint": "ARP = Address Resolution Protocol.",
    "explanation": "ARP phân giải địa chỉ IP thành địa chỉ MAC trong cùng mạng LAN, và máy lưu kết quả trong bộ nhớ đệm ARP. Lệnh arp -a in ra bảng này (IP, MAC, kiểu động/tĩnh), hữu ích để phát hiện xung đột IP hoặc ARP spoofing. Lịch sử tên miền, tốc độ đường truyền và cổng mở không nằm trong bảng ARP."
  },
  {
    "id": "CS12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả ping 127.0.0.1 thành công cho biết điều gì?",
    "options": [
      "Ngăn xếp TCP/IP trên máy đang hoạt động bình thường",
      "Router mặc định đang hoạt động",
      "Máy đã kết nối được Internet",
      "Máy chủ DNS đang hoạt động"
    ],
    "correctIndex": 0,
    "hint": "Địa chỉ loopback không ra khỏi máy tính.",
    "explanation": "127.0.0.1 là địa chỉ loopback: gói tin không đi ra card mạng mà được xử lý ngay trong ngăn xếp TCP/IP của hệ điều hành. Ping thành công chỉ chứng tỏ phần mềm TCP/IP trên máy hoạt động. Để kiểm tra Internet phải ping tới địa chỉ ngoài (ví dụ 8.8.8.8), kiểm tra router thì ping default gateway, còn DNS thì dùng nslookup."
  },
  {
    "id": "CS12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy ping 8.8.8.8 thành công nhưng ping www.google.com báo 'could not find host'. Nguyên nhân khả dĩ nhất là gì?",
    "options": [
      "Địa chỉ IP bị trùng",
      "Card mạng hỏng hoàn toàn",
      "Cáp mạng bị đứt",
      "Lỗi phân giải tên miền (cấu hình DNS sai hoặc máy chủ DNS không hoạt động)"
    ],
    "correctIndex": 3,
    "hint": "Ping bằng IP được nghĩa là kết nối mạng vẫn thông; phần còn thiếu là việc đổi tên thành IP.",
    "explanation": "Ping IP 8.8.8.8 thành công nghĩa là cáp, card mạng, gateway và đường ra Internet đều tốt. Ping bằng tên thất bại chứng tỏ bước phân giải tên miền thành IP không thành công, tức máy chủ DNS cấu hình sai hoặc không phản hồi. Cách kiểm tra tiếp: chạy nslookup www.google.com, thử đổi DNS sang 8.8.8.8. Cáp đứt hay card hỏng sẽ khiến ping IP cũng thất bại."
  },
  {
    "id": "CS12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chạy tracert, chặng thứ 3 hiển thị 'Request timed out' nhưng chặng 4 và các chặng sau vẫn phản hồi bình thường. Nhận định nào đúng?",
    "options": [
      "Đích đến không tồn tại",
      "Router ở chặng 3 có thể chặn hoặc không trả lời ICMP, đường truyền vẫn thông",
      "Mạng đã bị đứt tại chặng 3",
      "Máy tính của bạn bị mất kết nối Internet"
    ],
    "correctIndex": 1,
    "hint": "Nếu các chặng sau chặng 3 vẫn trả về được thì gói tin đã đi qua chặng 3.",
    "explanation": "Một số router được cấu hình bỏ qua hoặc giới hạn trả lời ICMP Time Exceeded (hoặc tường lửa chặn) nên chặng đó hiện timeout. Nhưng việc chặng 4 trở đi phản hồi cho thấy gói tin vẫn đi qua chặng 3 bình thường, nên đường truyền không đứt. Nếu mạng đứt thật, mọi chặng sau đều timeout và không đến được đích."
  },
  {
    "id": "CS12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành lệnh mạng (ping, tracert, nslookup)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Máy chủ gốc đặt TTL khởi tạo là 128. Khi ping, máy bạn nhận phản hồi có TTL = 117. Gói phản hồi đã đi qua khoảng bao nhiêu router?",
    "options": [
      "10",
      "12",
      "11",
      "117"
    ],
    "correctIndex": 2,
    "hint": "Mỗi router giảm TTL đi 1.",
    "explanation": "TTL giảm 1 đơn vị sau mỗi router mà gói đi qua. Số router = TTL khởi tạo − TTL nhận được = 128 − 117 = 11. Phương án 10 hoặc 12 sai vì lệch một bước tính; 117 là giá trị TTL còn lại, không phải số router. Lưu ý: Windows thường khởi tạo TTL 128, Linux/macOS thường 64."
  },
  {
    "id": "CS12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đơn vị dữ liệu (PDU) ở tầng Network (tầng 3) của mô hình OSI được gọi là gì?",
    "options": [
      "Frame",
      "Packet",
      "Bit",
      "Segment"
    ],
    "correctIndex": 1,
    "hint": "Tầng 4: Segment, tầng 3: ?, tầng 2: Frame.",
    "explanation": "Tầng Network đóng gói segment từ tầng Transport kèm header IP thành Packet (gói tin). Segment thuộc tầng Transport, Frame thuộc tầng Data Link, Bit thuộc tầng Physical. Nhớ chuỗi đóng gói: Data → Segment → Packet → Frame → Bits."
  },
  {
    "id": "CS12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "easy",
    "question": "Địa chỉ nào sau đây là địa chỉ IPv4 riêng (không định tuyến trên Internet)?",
    "options": [
      "10.255.1.1",
      "203.0.113.7",
      "8.8.8.8",
      "172.32.1.1"
    ],
    "correctIndex": 0,
    "hint": "Ba dải riêng: 10.x.x.x, 172.16-31.x.x, 192.168.x.x.",
    "explanation": "10.255.1.1 thuộc dải 10.0.0.0/8 (riêng). 8.8.8.8 là DNS công cộng của Google, 203.0.113.7 thuộc dải tài liệu TEST-NET-3 và 172.32.1.1 nằm ngoài dải 172.16.0.0-172.31.255.255 nên đều là địa chỉ công cộng. Ba dải riêng chuẩn: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16."
  },
  {
    "id": "CS12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "easy",
    "question": "Dịch vụ DNS mặc định lắng nghe trên cổng nào?",
    "options": [
      "110",
      "25",
      "53",
      "443"
    ],
    "correctIndex": 2,
    "hint": "Cổng nhỏ hơn 100, cùng số với dịch vụ phân giải tên miền.",
    "explanation": "DNS dùng cổng 53 (UDP cho truy vấn thông thường, TCP cho chuyển vùng hoặc phản hồi lớn). 25 là SMTP, 110 là POP3, 443 là HTTPS."
  },
  {
    "id": "CS12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạng 192.168.1.0/27 có subnet mask và số host hợp lệ lần lượt là:",
    "options": [
      "255.255.255.224; 30 host",
      "255.255.255.240; 14 host",
      "255.255.255.192; 62 host",
      "255.255.255.224; 32 host"
    ],
    "correctIndex": 0,
    "hint": "27 = 24 + 3 bit mượn; số bit host còn lại là 5.",
    "explanation": "/27 → 27 bit 1, octet cuối có 3 bit 1 = 128 + 64 + 32 = 224, mask 255.255.255.224. Còn 5 bit host nên có 2⁵ = 32 địa chỉ, trừ địa chỉ mạng và broadcast còn 30 host hợp lệ. 32 host quên trừ 2; /28 (mask .240) chỉ có 14 host; /26 (mask .192) có 62 host."
  },
  {
    "id": "CS12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào đúng về sự khác nhau giữa TCP và UDP?",
    "options": [
      "UDP có bắt tay 3 bước còn TCP thì không",
      "TCP không có số thứ tự, UDP có số thứ tự",
      "Cả hai đều đảm bảo dữ liệu đến đúng thứ tự",
      "TCP có bắt tay và truyền lại gói mất; UDP không kết nối, không đảm bảo"
    ],
    "correctIndex": 3,
    "hint": "Nhớ SYN, SYN-ACK, ACK là của giao thức nào.",
    "explanation": "TCP là giao thức hướng kết nối: bắt tay 3 bước, đánh số thứ tự, xác nhận ACK và truyền lại khi mất gói. UDP là giao thức không kết nối, header nhỏ, không đảm bảo đến nơi hay đúng thứ tự nên nhanh và phù hợp ứng dụng thời gian thực. Ba phương án nhiễu đều đảo ngược hoặc gán sai đặc tính."
  },
  {
    "id": "CS12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào về Switch và Router là đúng?",
    "options": [
      "Router dùng địa chỉ MAC để chọn đường giữa các mạng; Switch dùng địa chỉ IP",
      "Switch phân chia broadcast domain mặc định, Router thì không",
      "Cả hai đều hoạt động ở tầng Physical",
      "Switch chuyển frame theo MAC trong một mạng; Router định tuyến gói tin theo IP giữa các mạng"
    ],
    "correctIndex": 3,
    "hint": "Tầng 2 dùng MAC, tầng 3 dùng IP.",
    "explanation": "Switch (tầng 2) học MAC và chuyển frame trong cùng một mạng LAN; Router (tầng 3) dựa trên địa chỉ IP và bảng định tuyến để chuyển gói giữa các mạng khác nhau. Router tách broadcast domain theo từng cổng, còn switch không VLAN thì giữ nguyên một broadcast domain. Phương án nói cả hai ở tầng Physical sai: đó là Hub/Repeater."
  },
  {
    "id": "CS12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng rút gọn đúng của fe80:0000:0000:0000:0202:b3ff:fe1e:8329 là:",
    "options": [
      "fe80::0202:b3ff:fe1e:8329::",
      "fe80:0:0:0:202::b3ff:fe1e:8329",
      "fe80::202:b3ff:fe1e:8329",
      "fe8::202:b3ff:fe1e:8329"
    ],
    "correctIndex": 2,
    "hint": "Thay ba nhóm 0000 liên tiếp bằng '::' và bỏ số 0 đầu của nhóm 0202.",
    "explanation": "Ba nhóm 0000 liên tiếp được thay bằng '::' (chỉ một lần), nhóm 0202 bỏ số 0 đứng đầu thành 202. Kết quả: fe80::202:b3ff:fe1e:8329. Phương án có hai '::' là không hợp lệ; không được bỏ số 0 ở cuối nhóm như fe80 → fe8 vì làm đổi giá trị."
  },
  {
    "id": "CS12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "hard",
    "question": "Địa chỉ mạng và địa chỉ broadcast của máy 10.10.10.200/27 lần lượt là:",
    "options": [
      "10.10.10.192 và 10.10.10.255",
      "10.10.10.200 và 10.10.10.231",
      "10.10.10.160 và 10.10.10.191",
      "10.10.10.192 và 10.10.10.223"
    ],
    "correctIndex": 3,
    "hint": "/27 → block size 32 ở octet cuối; tìm bội số của 32 gần 200 nhất mà không vượt quá.",
    "explanation": "/27 có mask 255.255.255.224, block size = 256 − 224 = 32. Các mạng con: 0, 32, 64, 96, 128, 160, 192, 224. 200 nằm trong khoảng 192-223 nên network = 10.10.10.192 và broadcast = 10.10.10.223 (192 + 32 − 1). Phương án có broadcast .255 nhầm sang /26 hoặc /24; .160/.191 là mạng liền trước."
  },
  {
    "id": "CS12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi người dùng gõ https://www.example.com vào trình duyệt, trình tự các bước chính ở mức giao thức là:",
    "options": [
      "Bắt tay TLS → phân giải DNS → bắt tay TCP → gửi yêu cầu HTTP",
      "Gửi yêu cầu HTTP → phân giải DNS → bắt tay TCP → bắt tay TLS",
      "Phân giải DNS → bắt tay TCP → bắt tay TLS → gửi yêu cầu HTTP",
      "Bắt tay TCP → gửi yêu cầu HTTP → phân giải DNS → bắt tay TLS"
    ],
    "correctIndex": 2,
    "hint": "Phải biết IP trước, rồi mới kết nối, rồi mới mã hóa, rồi mới trao đổi HTTP.",
    "explanation": "Trước hết trình duyệt cần địa chỉ IP nên phân giải tên bằng DNS; sau đó thiết lập kết nối TCP tới cổng 443 bằng bắt tay 3 bước; tiếp theo thực hiện bắt tay TLS (thỏa thuận thuật toán, xác thực chứng chỉ, trao đổi khóa); cuối cùng gửi yêu cầu HTTP đã được mã hóa. Các trình tự khác sai vì thao tác sau phụ thuộc kết quả của bước trước (không thể TLS khi chưa có kết nối TCP)."
  },
  {
    "id": "CS12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1 - Mạng máy tính",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chia mạng 172.16.0.0/16 thành 8 mạng con có kích thước bằng nhau. Prefix mới và số host hợp lệ mỗi mạng con là:",
    "options": [
      "/19; 8192 host",
      "/18; 16382 host",
      "/20; 4094 host",
      "/19; 8190 host"
    ],
    "correctIndex": 3,
    "hint": "8 = 2³ nên mượn 3 bit; số bit host còn lại là 13.",
    "explanation": "Cần 8 mạng con = 2³ nên mượn 3 bit: 16 + 3 = /19. Còn 32 − 19 = 13 bit host, mỗi mạng có 2¹³ − 2 = 8192 − 2 = 8190 host hợp lệ. '8192 host' quên trừ 2. /18 chỉ tạo 4 mạng con (16382 host), /20 tạo 16 mạng con (4094 host)."
  },
  {
    "id": "CS12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mô hình dữ liệu quan hệ, mỗi hàng (dòng) của một bảng thường được gọi là gì?",
    "options": [
      "Miền giá trị (domain)",
      "Bản ghi (record/tuple)",
      "Thuộc tính (attribute)",
      "Khóa ngoại"
    ],
    "correctIndex": 1,
    "hint": "Cột là thuộc tính, còn hàng chứa toàn bộ thông tin của một đối tượng.",
    "explanation": "Trong CSDL quan hệ, dữ liệu được tổ chức thành bảng: mỗi hàng là một bản ghi (bộ - tuple) mô tả một đối tượng, mỗi cột là một thuộc tính (attribute) mô tả một đặc điểm. Khóa ngoại là cột tham chiếu sang bảng khác, còn miền giá trị là tập giá trị hợp lệ của một thuộc tính."
  },
  {
    "id": "CS12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần mềm nào sau đây là hệ quản trị cơ sở dữ liệu quan hệ (RDBMS)?",
    "options": [
      "VLC Media Player",
      "Photoshop",
      "MySQL",
      "Google Chrome"
    ],
    "correctIndex": 2,
    "hint": "Hệ này lưu dữ liệu trong bảng và dùng ngôn ngữ SQL.",
    "explanation": "MySQL là RDBMS mã nguồn mở phổ biến, cùng nhóm với PostgreSQL, Oracle, SQL Server, SQLite. Photoshop là phần mềm xử lý ảnh, Chrome là trình duyệt web, VLC là trình phát đa phương tiện; ba phần mềm này không quản lý cơ sở dữ liệu quan hệ."
  },
  {
    "id": "CS12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bảng SINHVIEN có 5 cột và 200 hàng. Bậc (degree) và lực lượng (cardinality) của quan hệ này là bao nhiêu?",
    "options": [
      "Bậc 200; lực lượng 5",
      "Bậc 200; lực lượng 200",
      "Bậc 5; lực lượng 5",
      "Bậc 5; lực lượng 200"
    ],
    "correctIndex": 3,
    "hint": "Bậc đếm số thuộc tính (cột), lực lượng đếm số bộ (hàng).",
    "explanation": "Bậc (degree) của một quan hệ là số thuộc tính, tức số cột = 5. Lực lượng (cardinality) là số bộ, tức số hàng = 200. Hai phương án đảo vai trò hai khái niệm là lỗi hay gặp."
  },
  {
    "id": "CS12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong bộ tính chất ACID của giao dịch (transaction), chữ A (Atomicity) có nghĩa là gì?",
    "options": [
      "Các giao dịch chạy đồng thời không ảnh hưởng nhau",
      "Giao dịch hoặc thực hiện toàn bộ hoặc không thực hiện gì cả",
      "Dữ liệu luôn thỏa mãn mọi ràng buộc",
      "Dữ liệu đã lưu không bị mất khi hệ thống lỗi"
    ],
    "correctIndex": 1,
    "hint": "Atomic nghĩa là nguyên tử, không thể chia nhỏ.",
    "explanation": "Atomicity (nguyên tử): giao dịch là một khối không thể chia, hoặc mọi thao tác đều thành công, hoặc nếu có lỗi thì hoàn tác toàn bộ (rollback). Phương án 2 là Consistency (nhất quán), phương án 3 là Isolation (cô lập), phương án 4 là Durability (bền vững)."
  },
  {
    "id": "CS12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong ACID, tính chất đảm bảo 'các giao dịch thực hiện đồng thời không gây nhiễu lẫn nhau, như thể chạy tuần tự' là:",
    "options": [
      "Isolation (cô lập)",
      "Durability (bền vững)",
      "Consistency (nhất quán)",
      "Atomicity (nguyên tử)"
    ],
    "correctIndex": 0,
    "hint": "Isolated nghĩa là bị cách ly với phần còn lại.",
    "explanation": "Isolation bảo đảm kết quả của các giao dịch đồng thời giống như khi chúng chạy lần lượt, tránh hiện tượng đọc dữ liệu chưa commit hay ghi đè lẫn nhau. Durability đảm bảo dữ liệu đã commit vẫn tồn tại sau sự cố; Atomicity là 'tất cả hoặc không gì'; Consistency đưa CSDL từ trạng thái hợp lệ này sang trạng thái hợp lệ khác."
  },
  {
    "id": "CS12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mô hình thực thể - liên kết (ER), ba thành phần cơ bản là:",
    "options": [
      "Thực thể, thuộc tính, mối liên kết",
      "Bảng, khung nhìn, thủ tục",
      "Khóa chính, khóa ngoại, chỉ mục",
      "Máy chủ, máy khách, giao thức"
    ],
    "correctIndex": 0,
    "hint": "ER viết tắt của Entity - Relationship.",
    "explanation": "Mô hình ER mô tả dữ liệu bằng thực thể (Entity - ví dụ SINHVIEN, LOP), thuộc tính (Attribute - MaSV, HoTen) và mối liên kết (Relationship - SINHVIEN học trong LOP). Từ sơ đồ ER ta chuyển thành các bảng quan hệ. Các nhóm khác là đối tượng SQL, cơ chế ràng buộc hoặc mô hình mạng."
  },
  {
    "id": "CS12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Câu lệnh GRANT SELECT ON HOCSINH TO an; thuộc nhóm lệnh nào của SQL?",
    "options": [
      "TCL (Transaction Control Language)",
      "DDL (Data Definition Language)",
      "DCL (Data Control Language)",
      "DML (Data Manipulation Language)"
    ],
    "correctIndex": 2,
    "hint": "Lệnh này cấp quyền cho người dùng.",
    "explanation": "DCL gồm GRANT và REVOKE để cấp và thu hồi quyền truy cập. DDL gồm CREATE, ALTER, DROP định nghĩa cấu trúc; DML gồm INSERT, UPDATE, DELETE, SELECT thao tác dữ liệu; TCL gồm COMMIT, ROLLBACK, SAVEPOINT điều khiển giao dịch."
  },
  {
    "id": "CS12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào về ngôn ngữ SQL là đúng?",
    "options": [
      "SQL bắt buộc lập trình viên viết vòng lặp để duyệt từng dòng",
      "SQL không phân biệt thao tác đọc và ghi dữ liệu",
      "SQL chỉ dùng để thiết kế giao diện web",
      "SQL là ngôn ngữ khai báo: mô tả dữ liệu cần lấy chứ không mô tả các bước thực hiện"
    ],
    "correctIndex": 3,
    "hint": "Bạn nói 'muốn gì', hệ quản trị tự quyết định 'làm thế nào'.",
    "explanation": "SQL là ngôn ngữ khai báo (declarative): người dùng chỉ mô tả kết quả mong muốn (ví dụ SELECT HoTen FROM HOCSINH WHERE Diem >= 8), còn bộ tối ưu truy vấn của DBMS tự chọn kế hoạch thực thi (dùng chỉ mục, thứ tự join...). Do đó không cần viết vòng lặp duyệt từng dòng. SQL không dùng để dựng giao diện và có các nhóm lệnh riêng cho đọc và ghi."
  },
  {
    "id": "CS12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với lưu dữ liệu bằng các tệp rời rạc, ưu điểm nào sau đây là của hệ quản trị CSDL quan hệ?",
    "options": [
      "Dữ liệu luôn nhỏ hơn dung lượng 1 MB",
      "Không cần phân quyền người dùng",
      "Giảm dư thừa dữ liệu và đảm bảo toàn vẹn nhờ ràng buộc và khóa",
      "Không cần thiết kế cấu trúc dữ liệu"
    ],
    "correctIndex": 2,
    "hint": "Khóa chính, khóa ngoại và ràng buộc giúp dữ liệu nhất quán.",
    "explanation": "RDBMS cho phép chia dữ liệu thành các bảng liên kết bằng khóa, nhờ vậy giảm trùng lặp, giữ toàn vẹn tham chiếu, hỗ trợ truy vấn bằng SQL, giao dịch ACID, kiểm soát truy cập đồng thời và phân quyền. Thiết kế lược đồ vẫn là bước bắt buộc, dung lượng không bị giới hạn 1 MB và phân quyền là một chức năng quan trọng, chứ không phải 'không cần'."
  },
  {
    "id": "CS12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình dữ liệu quan hệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong sơ đồ ER, mối liên kết giữa LOP và HOCSINH (một lớp có nhiều học sinh, một học sinh chỉ thuộc một lớp) là loại liên kết nào?",
    "options": [
      "Một - nhiều (1 - N)",
      "Một - một (1 - 1)",
      "Nhiều - nhiều (M - N)",
      "Nhiều - một - nhiều"
    ],
    "correctIndex": 0,
    "hint": "Xét cả hai chiều: một lớp có bao nhiêu học sinh, một học sinh thuộc bao nhiêu lớp.",
    "explanation": "Một LOP có thể có nhiều HOCSINH nhưng mỗi HOCSINH chỉ thuộc một LOP, nên là liên kết 1 - N (LOP là phía 1, HOCSINH là phía N). Khi chuyển sang bảng quan hệ, khóa chính của bảng phía 1 (MaLop) được thêm vào bảng phía N làm khóa ngoại. Quan hệ M - N (như học sinh - môn học) cần bảng trung gian."
  },
  {
    "id": "CS12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khóa chính (PRIMARY KEY) của một bảng có tính chất nào sau đây?",
    "options": [
      "Phải là cột cuối cùng của bảng",
      "Giá trị duy nhất và không được NULL",
      "Có thể trùng nhau và cho phép NULL",
      "Chỉ được chứa dữ liệu kiểu văn bản"
    ],
    "correctIndex": 1,
    "hint": "Khóa chính nhận diện duy nhất từng bản ghi.",
    "explanation": "PRIMARY KEY định danh duy nhất từng bản ghi nên mọi giá trị phải khác nhau (UNIQUE) và không được NULL (NOT NULL). Kiểu dữ liệu của khóa chính có thể là số, văn bản... và vị trí của cột trong bảng không bị ràng buộc."
  },
  {
    "id": "CS12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bảng trong CSDL quan hệ có thể có tối đa bao nhiêu khóa chính (PRIMARY KEY)?",
    "options": [
      "Một (có thể gồm nhiều cột)",
      "Bằng số cột của bảng",
      "Không giới hạn",
      "Hai"
    ],
    "correctIndex": 0,
    "hint": "Khóa chính kết hợp nhiều cột vẫn chỉ được tính là một khóa.",
    "explanation": "Mỗi bảng chỉ có tối đa một PRIMARY KEY, nhưng khóa đó có thể là khóa kết hợp (composite) gồm nhiều cột. Nếu cần ràng buộc duy nhất cho các cột khác, ta dùng UNIQUE (một bảng có thể có nhiều ràng buộc UNIQUE)."
  },
  {
    "id": "CS12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ràng buộc NOT NULL trên một cột có tác dụng gì?",
    "options": [
      "Bắt buộc mọi giá trị trong cột phải khác nhau",
      "Đặt giá trị mặc định bằng 0",
      "Không cho phép để trống giá trị của cột đó",
      "Tạo chỉ mục tăng tốc truy vấn"
    ],
    "correctIndex": 2,
    "hint": "NULL nghĩa là chưa có giá trị.",
    "explanation": "NOT NULL buộc mỗi bản ghi phải có giá trị tại cột này, nếu INSERT thiếu giá trị sẽ báo lỗi (trừ khi có DEFAULT). Việc yêu cầu giá trị khác nhau là UNIQUE; giá trị mặc định đặt bằng DEFAULT; chỉ mục tạo bằng CREATE INDEX."
  },
  {
    "id": "CS12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điểm khác nhau giữa ràng buộc UNIQUE và PRIMARY KEY là:",
    "options": [
      "UNIQUE cho phép trùng lặp còn PRIMARY KEY thì không",
      "Hai ràng buộc hoàn toàn giống nhau",
      "PRIMARY KEY cho phép nhiều bản ghi bằng nhau",
      "Một bảng có thể có nhiều UNIQUE nhưng chỉ có một PRIMARY KEY"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ: mỗi bảng chỉ có một khóa chính.",
    "explanation": "Cả hai đều đảm bảo giá trị duy nhất, nhưng PRIMARY KEY chỉ có một trên mỗi bảng và không cho NULL, còn UNIQUE có thể đặt trên nhiều cột/nhóm cột khác nhau và (ở hầu hết hệ quản trị) cho phép NULL. Ví dụ trong HOCSINH, MaHS là PRIMARY KEY còn CCCD có thể đặt UNIQUE."
  },
  {
    "id": "CS12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu lệnh nào đặt ràng buộc để cột Diem chỉ nhận giá trị từ 0 đến 10?",
    "options": [
      "Diem DECIMAL(4,2) DEFAULT BETWEEN 0 AND 10",
      "Diem DECIMAL(4,2) NOT NULL (0 TO 10)",
      "Diem DECIMAL(4,2) UNIQUE (0, 10)",
      "Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10)"
    ],
    "correctIndex": 3,
    "hint": "Ràng buộc kiểm tra điều kiện logic cho giá trị cột.",
    "explanation": "CHECK (điều kiện) kiểm tra từng giá trị khi INSERT/UPDATE; CHECK (Diem BETWEEN 0 AND 10) chấp nhận điểm trong khoảng [0, 10] và từ chối giá trị ngoài khoảng. UNIQUE, DEFAULT và NOT NULL có chức năng khác và không thể dùng với cú pháp (0, 10) hay BETWEEN như các phương án nhiễu."
  },
  {
    "id": "CS12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cột TrangThai VARCHAR(10) DEFAULT 'Active'. Câu lệnh INSERT INTO TAIKHOAN (MaTK) VALUES (7); sẽ cho giá trị TrangThai của bản ghi mới là gì?",
    "options": [
      "NULL",
      "'Active'",
      "Lỗi cú pháp",
      "Chuỗi rỗng ''"
    ],
    "correctIndex": 1,
    "hint": "Khi không chỉ định giá trị cho cột có DEFAULT, hệ quản trị dùng giá trị mặc định.",
    "explanation": "Khi INSERT không liệt kê cột TrangThai, hệ quản trị tự điền giá trị khai báo trong DEFAULT, tức 'Active'. Giá trị NULL chỉ xuất hiện khi cột không có DEFAULT; chuỗi rỗng phải được gán rõ ràng; câu lệnh đúng cú pháp vì cột TrangThai không bắt buộc nhập (có mặc định)."
  },
  {
    "id": "CS12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việc tạo INDEX trên một cột thường xuyên được tìm kiếm có tác dụng gì và có đánh đổi gì?",
    "options": [
      "Không ảnh hưởng đến tốc độ nhưng giảm dung lượng",
      "Tự động làm cột trở thành khóa chính",
      "Làm chậm SELECT nhưng tăng tốc INSERT",
      "Tăng tốc truy vấn SELECT nhưng làm chậm INSERT/UPDATE và tốn thêm dung lượng"
    ],
    "correctIndex": 3,
    "hint": "Chỉ mục giống mục lục sách: tìm nhanh nhưng phải cập nhật khi nội dung thay đổi.",
    "explanation": "INDEX là cấu trúc phụ (thường là B-tree) giúp tìm bản ghi nhanh hơn thay vì duyệt toàn bảng. Đổi lại mỗi lần INSERT/UPDATE/DELETE hệ quản trị phải cập nhật cả chỉ mục nên chậm hơn, và chỉ mục tốn thêm bộ nhớ. Index không tự tạo khóa chính và không làm giảm dung lượng."
  },
  {
    "id": "CS12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng CHITIETDONHANG(MaDH, MaSP, SoLuong) ghi mỗi sản phẩm xuất hiện nhiều lần ở nhiều đơn hàng, và trong cùng một đơn, mỗi sản phẩm chỉ có một dòng. Khóa chính phù hợp nhất là:",
    "options": [
      "PRIMARY KEY (MaDH, MaSP)",
      "PRIMARY KEY (SoLuong)",
      "PRIMARY KEY (MaDH)",
      "PRIMARY KEY (MaSP)"
    ],
    "correctIndex": 0,
    "hint": "Cần tập thuộc tính nhỏ nhất xác định duy nhất mỗi dòng.",
    "explanation": "MaDH lặp lại cho nhiều sản phẩm trong cùng đơn và MaSP lặp lại ở nhiều đơn, nhưng cặp (MaDH, MaSP) là duy nhất trong từng dòng, nên cần khóa chính kết hợp. Chọn riêng MaDH hay MaSP sẽ gây trùng khóa; SoLuong là dữ liệu thông thường có thể trùng nhau và không định danh bản ghi."
  },
  {
    "id": "CS12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng HOCSINH(MaHS, CCCD, HoTen, Lop), trong đó MaHS và CCCD đều duy nhất cho từng học sinh. Tập các khóa ứng viên (candidate key) của bảng là:",
    "options": [
      "{MaHS} và {CCCD}",
      "{HoTen} và {Lop}",
      "{MaHS, HoTen} là khóa ứng viên duy nhất",
      "Không có khóa ứng viên nào"
    ],
    "correctIndex": 0,
    "hint": "Khóa ứng viên là tập thuộc tính tối thiểu xác định duy nhất mỗi bản ghi.",
    "explanation": "Khóa ứng viên là tập thuộc tính tối thiểu (không thể bỏ bớt thuộc tính nào) mà vẫn định danh duy nhất mỗi bản ghi. MaHS và CCCD đều thỏa mãn, nên đều là khóa ứng viên; một trong hai được chọn làm khóa chính, cái còn lại đặt UNIQUE. {MaHS, HoTen} là siêu khóa nhưng không tối thiểu; HoTen và Lop có thể trùng nên không là khóa."
  },
  {
    "id": "CS12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính (Primary Key) và ràng buộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng SINHVIEN có PRIMARY KEY (MaSV) và đã có bản ghi (1, 'An'). Thực thi INSERT INTO SINHVIEN VALUES (1, 'Binh'); sẽ xảy ra điều gì?",
    "options": [
      "Thêm thành công, bảng có hai dòng MaSV = 1",
      "Ghi đè bản ghi cũ bằng (1, 'Binh')",
      "Báo lỗi vi phạm ràng buộc khóa chính vì MaSV = 1 đã tồn tại",
      "Tự động đổi MaSV thành 2"
    ],
    "correctIndex": 2,
    "hint": "Khóa chính không cho phép trùng giá trị.",
    "explanation": "Giá trị MaSV = 1 đã có nên bản ghi mới sẽ làm khóa chính trùng, DBMS từ chối lệnh INSERT và báo lỗi duplicate key; bản ghi cũ giữ nguyên. Ghi đè chỉ xảy ra khi dùng UPDATE hoặc câu lệnh upsert riêng (INSERT ... ON DUPLICATE KEY UPDATE); hệ quản trị cũng không tự động đổi giá trị khóa."
  },
  {
    "id": "CS12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "easy",
    "question": "Khóa ngoại (FOREIGN KEY) trong một bảng có đặc điểm nào?",
    "options": [
      "Luôn là cột đầu tiên của bảng",
      "Không bao giờ được trùng giá trị",
      "Là cột chứa dữ liệu ngày tháng",
      "Tham chiếu tới khóa chính (hoặc khóa duy nhất) của bảng khác"
    ],
    "correctIndex": 3,
    "hint": "Khóa ngoại tạo liên kết giữa hai bảng.",
    "explanation": "Khóa ngoại là cột (hoặc nhóm cột) của bảng con có giá trị phải trùng với khóa chính của bảng cha (hoặc là NULL nếu cho phép), qua đó thiết lập mối quan hệ và đảm bảo toàn vẹn tham chiếu. Khóa ngoại có thể trùng giá trị (nhiều học sinh cùng một lớp) và có thể nằm ở bất kỳ vị trí nào."
  },
  {
    "id": "CS12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "easy",
    "question": "Quan hệ nào sau đây là quan hệ một - nhiều (1 - N)?",
    "options": [
      "LOP - HOCSINH (một lớp có nhiều học sinh, mỗi học sinh một lớp)",
      "CONGDAN - CCCD (mỗi công dân một thẻ CCCD)",
      "HOCSINH - MONHOC (học sinh học nhiều môn, môn có nhiều học sinh)",
      "TACGIA - SACH khi mỗi sách có nhiều tác giả"
    ],
    "correctIndex": 0,
    "hint": "Xét xem phía nào có thể liên kết với nhiều bản ghi ở phía còn lại.",
    "explanation": "LOP - HOCSINH là 1 - N: một lớp gồm nhiều học sinh nhưng mỗi học sinh chỉ thuộc một lớp. HOCSINH - MONHOC là M - N, CONGDAN - CCCD là 1 - 1, còn TACGIA - SACH với sách có nhiều tác giả (và tác giả viết nhiều sách) là M - N."
  },
  {
    "id": "CS12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "easy",
    "question": "Để biểu diễn quan hệ nhiều - nhiều (M - N) giữa HOCSINH và MONHOC trong CSDL quan hệ, cần làm gì?",
    "options": [
      "Xóa khóa chính của cả hai bảng",
      "Gộp hai bảng thành một bảng duy nhất",
      "Tạo bảng trung gian chứa khóa ngoại tới cả hai bảng",
      "Thêm cột MaMon vào bảng HOCSINH"
    ],
    "correctIndex": 2,
    "hint": "Một cột khóa ngoại không đủ để lưu nhiều giá trị cho cùng một bản ghi.",
    "explanation": "Quan hệ M - N được tách thành hai quan hệ 1 - N thông qua một bảng trung gian, ví dụ DANGKY(MaHS, MaMon), có khóa chính kết hợp (MaHS, MaMon) và hai khóa ngoại trỏ về HOCSINH và MONHOC. Thêm cột MaMon vào HOCSINH chỉ lưu được một môn; gộp bảng gây dư thừa dữ liệu."
  },
  {
    "id": "CS12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng HOCSINH có khóa ngoại MaLop tham chiếu LOP(MaLop) với ON DELETE CASCADE. Khi xóa một lớp khỏi bảng LOP, điều gì xảy ra?",
    "options": [
      "MaLop của học sinh được đặt thành 0",
      "Không có gì thay đổi ở bảng HOCSINH",
      "Các học sinh thuộc lớp đó cũng bị xóa tự động",
      "Lệnh xóa bị từ chối"
    ],
    "correctIndex": 2,
    "hint": "CASCADE nghĩa là lan truyền theo.",
    "explanation": "ON DELETE CASCADE khiến việc xóa bản ghi ở bảng cha kéo theo xóa tất cả bản ghi con tham chiếu tới nó. Nếu lớp 12A1 bị xóa thì mọi học sinh của lớp 12A1 cũng bị xóa. Từ chối lệnh xóa là hành vi của RESTRICT/NO ACTION; đặt NULL là của SET NULL; giá trị 0 không phải hành vi chuẩn."
  },
  {
    "id": "CS12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng LOP chỉ có các MaLop: 'L1', 'L2'. Khi thực hiện INSERT INTO HOCSINH(MaHS, MaLop) VALUES (10, 'L9'); (MaLop là khóa ngoại), kết quả là:",
    "options": [
      "Chèn thành công vì khóa ngoại cho phép giá trị bất kỳ",
      "Chèn thành công và tự thêm lớp L9",
      "Tự động thay 'L9' bằng 'L1'",
      "Báo lỗi vi phạm khóa ngoại vì 'L9' không tồn tại ở bảng LOP"
    ],
    "correctIndex": 3,
    "hint": "Giá trị khóa ngoại phải tồn tại ở bảng cha hoặc là NULL.",
    "explanation": "Khóa ngoại đảm bảo toàn vẹn tham chiếu: bản ghi con chỉ được tham chiếu tới bản ghi cha đã tồn tại. 'L9' không có trong LOP nên INSERT bị từ chối với lỗi foreign key constraint. Hệ quản trị không tự thêm lớp mới, không cho phép giá trị tùy ý và không tự thay giá trị."
  },
  {
    "id": "CS12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Với quan hệ 1 - N giữa KHACHHANG (phía 1) và DONHANG (phía N), cột khóa ngoại nên đặt ở đâu?",
    "options": [
      "Ở cả hai bảng theo kiểu tham chiếu vòng",
      "Trong bảng KHACHHANG, tham chiếu tới MaDH của DONHANG",
      "Không cần đặt khóa ngoại nào",
      "Trong bảng DONHANG, tham chiếu tới MaKH của KHACHHANG"
    ],
    "correctIndex": 3,
    "hint": "Phía N là phía chứa 'nhiều' bản ghi, mỗi bản ghi chỉ trỏ về một bản ghi phía 1.",
    "explanation": "Trong quan hệ 1 - N, khóa ngoại luôn đặt ở bảng phía N, vì mỗi đơn hàng chỉ thuộc một khách hàng (lưu một MaKH) còn một khách hàng có nhiều đơn. Nếu đặt ở KHACHHANG thì mỗi khách chỉ lưu được một mã đơn, không biểu diễn được nhiều đơn hàng."
  },
  {
    "id": "CS12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khóa ngoại HOCSINH.MaLop tham chiếu LOP với ON DELETE RESTRICT. Lớp L1 còn 5 học sinh. Thực thi DELETE FROM LOP WHERE MaLop = 'L1'; sẽ cho kết quả nào?",
    "options": [
      "Lớp L1 bị xóa và 5 học sinh chuyển sang lớp khác",
      "Lớp L1 bị xóa, MaLop của 5 học sinh thành NULL",
      "Lớp L1 bị xóa cùng 5 học sinh",
      "Lệnh bị từ chối vì còn học sinh tham chiếu tới lớp L1"
    ],
    "correctIndex": 3,
    "hint": "RESTRICT nghĩa là hạn chế, không cho xóa khi còn dữ liệu phụ thuộc.",
    "explanation": "Với ON DELETE RESTRICT (hoặc NO ACTION mặc định ở nhiều hệ quản trị), việc xóa bản ghi cha bị từ chối khi vẫn còn bản ghi con tham chiếu tới nó, giữ nguyên toàn vẹn tham chiếu. Muốn xóa lớp phải xóa hoặc chuyển 5 học sinh trước. Xóa kèm học sinh là CASCADE, đặt NULL là SET NULL; không có cơ chế tự chuyển lớp."
  },
  {
    "id": "CS12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho HOCSINH.MaLop là khóa ngoại tham chiếu LOP với ON DELETE SET NULL. Lớp L2 có 3 học sinh. Sau lệnh DELETE FROM LOP WHERE MaLop = 'L2'; thì:",
    "options": [
      "3 học sinh bị xóa",
      "3 học sinh tự chuyển sang lớp L1",
      "Lệnh bị từ chối vì còn học sinh tham chiếu",
      "3 học sinh vẫn còn, cột MaLop của họ là NULL"
    ],
    "correctIndex": 3,
    "hint": "SET NULL giữ lại bản ghi con nhưng gỡ liên kết.",
    "explanation": "ON DELETE SET NULL: khi bản ghi cha bị xóa, các bản ghi con vẫn được giữ nguyên nhưng cột khóa ngoại được đặt NULL (do đó cột phải cho phép NULL). 3 học sinh còn lại với MaLop = NULL. Xóa các học sinh là hành vi CASCADE; từ chối lệnh là RESTRICT/NO ACTION; không có cơ chế tự chuyển lớp."
  },
  {
    "id": "CS12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh nào khai báo khóa ngoại MaLop của bảng HOCSINH tham chiếu bảng LOP đúng cú pháp SQL?",
    "options": [
      "ALTER TABLE HOCSINH ADD FOREIGN KEY (MaLop) REFERENCES LOP(MaLop);",
      "ALTER TABLE HOCSINH ADD PRIMARY KEY (MaLop) REFERENCES LOP;",
      "ALTER TABLE HOCSINH ADD REFERENCES (MaLop) FOREIGN LOP(MaLop);",
      "ALTER TABLE LOP ADD FOREIGN KEY (MaLop) REFERENCES HOCSINH(MaLop);"
    ],
    "correctIndex": 0,
    "hint": "Bảng con (có cột khóa ngoại) được ALTER, mệnh đề REFERENCES trỏ tới bảng cha.",
    "explanation": "Cú pháp: ALTER TABLE <bảng con> ADD FOREIGN KEY (<cột>) REFERENCES <bảng cha>(<cột khóa chính>). Vì HOCSINH là bảng phía N nên nó mới chứa khóa ngoại và là bảng bị ALTER, còn LOP là bảng cha được tham chiếu. Phương án đảo vai trò bảng, hoặc dùng PRIMARY KEY và thứ tự từ khóa sai đều không hợp lệ."
  },
  {
    "id": "CS12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại (Foreign Key) và quan hệ bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để cài đặt quan hệ 1 - 1 giữa NHANVIEN và TAIKHOAN (mỗi nhân viên đúng một tài khoản và ngược lại) trong CSDL quan hệ, cách phù hợp nhất là:",
    "options": [
      "Đặt khóa ngoại MaNV trong TAIKHOAN kèm ràng buộc UNIQUE",
      "Dùng bảng trung gian không có khóa",
      "Đặt cả hai bảng cùng không có khóa chính",
      "Đặt khóa ngoại MaNV trong TAIKHOAN nhưng cho phép trùng"
    ],
    "correctIndex": 0,
    "hint": "Cần đảm bảo mỗi MaNV chỉ xuất hiện tối đa một lần trong bảng chứa khóa ngoại.",
    "explanation": "Quan hệ 1 - 1 thường được cài đặt bằng khóa ngoại ở một bảng kèm ràng buộc UNIQUE (hoặc dùng chính khóa ngoại làm khóa chính), nhờ đó mỗi nhân viên chỉ có tối đa một tài khoản. Nếu cho phép trùng thì thành quan hệ 1 - N. Bảng trung gian không khóa hoặc bảng không có khóa chính vi phạm nguyên tắc thiết kế CSDL quan hệ."
  },
  {
    "id": "CS12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu lệnh SQL nào lấy toàn bộ cột và toàn bộ bản ghi của bảng HOCSINH?",
    "options": [
      "SELECT * FROM HOCSINH;",
      "GET * FROM HOCSINH;",
      "SELECT ALL HOCSINH;",
      "SELECT HOCSINH.* WHERE ALL;"
    ],
    "correctIndex": 0,
    "hint": "Dấu * đại diện cho mọi cột.",
    "explanation": "Cú pháp cơ bản: SELECT <danh sách cột> FROM <bảng>; dùng * để chọn tất cả các cột. SELECT * FROM HOCSINH; trả về mọi cột và mọi hàng. SQL không có lệnh GET, không viết SELECT ALL HOCSINH và mệnh đề WHERE ALL không hợp lệ."
  },
  {
    "id": "CS12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho bảng HOCSINH(MaHS, HoTen, Lop, Diem): (1,An,12A1,8), (2,Binh,12A2,6), (3,Chi,12A3,9), (4,Dung,12A1,5), (5,Em,12A2,7). Câu lệnh SELECT HoTen FROM HOCSINH WHERE Lop = '12A1'; trả về những giá trị nào?",
    "options": [
      "Binh, Em",
      "Chi",
      "An, Dung",
      "An, Binh"
    ],
    "correctIndex": 2,
    "hint": "Chỉ giữ lại những dòng có Lop bằng đúng '12A1'.",
    "explanation": "WHERE lọc các dòng thỏa điều kiện trước khi chọn cột. Các học sinh có Lop = '12A1' là An (dòng 1) và Dung (dòng 4). Binh và Em thuộc 12A2, Chi thuộc 12A3 nên không có mặt trong kết quả."
  },
  {
    "id": "CS12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu lệnh nào liệt kê học sinh theo điểm Diem giảm dần?",
    "options": [
      "SELECT * FROM HOCSINH ORDER BY Diem DESC;",
      "SELECT * FROM HOCSINH ORDER BY Diem ASC;",
      "SELECT * FROM HOCSINH GROUP BY Diem DESC;",
      "SELECT * FROM HOCSINH SORT Diem DOWN;"
    ],
    "correctIndex": 0,
    "hint": "DESC là descending – giảm dần, ASC là tăng dần.",
    "explanation": "ORDER BY <cột> [ASC|DESC] sắp xếp kết quả; mặc định là ASC (tăng dần), thêm DESC để giảm dần. GROUP BY dùng để gom nhóm chứ không sắp xếp, còn SORT ... DOWN không phải cú pháp SQL."
  },
  {
    "id": "CS12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "medium",
    "question": "Với dữ liệu HOCSINH: Diem lần lượt là 8, 6, 9, 5, 7 cho 5 học sinh. Câu lệnh SELECT COUNT(*) FROM HOCSINH WHERE Diem BETWEEN 6 AND 8; trả về giá trị nào?",
    "options": [
      "3",
      "4",
      "5",
      "2"
    ],
    "correctIndex": 0,
    "hint": "BETWEEN bao gồm cả hai đầu mút.",
    "explanation": "Diem BETWEEN 6 AND 8 tương đương Diem >= 6 AND Diem <= 8, bao gồm cả 6 và 8. Các điểm thỏa là 8, 6, 7 nên có 3 dòng. Nếu quên rằng BETWEEN bao gồm đầu mút sẽ chỉ đếm được 1 (chỉ điểm 7) hoặc 2. Điểm 9 và 5 nằm ngoài khoảng."
  },
  {
    "id": "CS12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều kiện WHERE HoTen LIKE 'Nguyen%' sẽ chọn các bản ghi nào?",
    "options": [
      "HoTen bằng đúng 'Nguyen%'",
      "HoTen kết thúc bằng 'Nguyen'",
      "HoTen chứa đúng 6 ký tự 'Nguyen'",
      "HoTen bắt đầu bằng 'Nguyen'"
    ],
    "correctIndex": 3,
    "hint": "Dấu % thay cho chuỗi ký tự bất kỳ (kể cả rỗng).",
    "explanation": "Trong LIKE, % khớp với chuỗi bất kỳ (kể cả rỗng) và _ khớp với đúng một ký tự. 'Nguyen%' nghĩa là bắt đầu bằng 'Nguyen' rồi theo sau là gì cũng được; '%Nguyen' mới là kết thúc bằng; '%Nguyen%' là chứa. Muốn khớp tuyệt đối dùng dấu =."
  },
  {
    "id": "CS12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "medium",
    "question": "Để tìm các học sinh chưa có điểm (cột Diem là NULL), câu lệnh đúng là:",
    "options": [
      "SELECT * FROM HOCSINH WHERE Diem = NULL;",
      "SELECT * FROM HOCSINH WHERE Diem IS NULL;",
      "SELECT * FROM HOCSINH WHERE Diem = 0;",
      "SELECT * FROM HOCSINH WHERE Diem == NULL;"
    ],
    "correctIndex": 1,
    "hint": "NULL không phải là một giá trị nên không so sánh bằng toán tử = được.",
    "explanation": "NULL nghĩa là 'không biết/không có giá trị', so sánh bất kỳ giá trị nào với NULL bằng =, <>, < đều cho kết quả UNKNOWN nên không bao giờ chọn được dòng nào. Phải dùng IS NULL (hoặc IS NOT NULL). Điểm 0 là một giá trị thực chứ không phải NULL, và == không phải toán tử SQL."
  },
  {
    "id": "CS12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "application",
    "difficulty": "medium",
    "question": "Với cột Lop có các giá trị lần lượt 12A1, 12A2, 12A3, 12A1, 12A2, câu lệnh SELECT DISTINCT Lop FROM HOCSINH; trả về bao nhiêu dòng?",
    "options": [
      "5",
      "3",
      "1",
      "2"
    ],
    "correctIndex": 1,
    "hint": "DISTINCT loại bỏ các giá trị trùng nhau.",
    "explanation": "DISTINCT chỉ giữ lại các giá trị khác nhau. Trong 5 giá trị có 3 giá trị phân biệt là 12A1, 12A2, 12A3 nên kết quả có 3 dòng. Nếu không có DISTINCT sẽ trả về cả 5 dòng."
  },
  {
    "id": "CS12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem của các học sinh An, Binh, Chi, Dung, Em lần lượt là 8, 6, 9, 5, 7, câu lệnh SELECT HoTen FROM HOCSINH ORDER BY Diem DESC LIMIT 2; cho kết quả là:",
    "options": [
      "Dung, Binh",
      "Chi, Em",
      "An, Chi",
      "Chi, An"
    ],
    "correctIndex": 3,
    "hint": "Sắp xếp giảm dần theo điểm rồi lấy hai dòng đầu.",
    "explanation": "Sau ORDER BY Diem DESC thứ tự là Chi (9), An (8), Em (7), Binh (6), Dung (5). LIMIT 2 lấy 2 dòng đầu: Chi và An theo đúng thứ tự đó. 'An, Chi' đảo thứ tự; 'Dung, Binh' là hai điểm thấp nhất (nếu dùng ASC); 'Chi, Em' bỏ sót An có điểm 8."
  },
  {
    "id": "CS12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu HOCSINH: (An,12A1,8), (Binh,12A2,6), (Chi,12A3,9), (Dung,12A1,5), (Em,12A2,7). Kết quả của SELECT HoTen FROM HOCSINH WHERE Lop IN ('12A1','12A2') AND Diem >= 6 ORDER BY Diem DESC; là:",
    "options": [
      "An, Binh, Em",
      "An, Em, Binh, Dung",
      "An, Em, Binh",
      "Chi, An, Em"
    ],
    "correctIndex": 2,
    "hint": "Lọc theo lớp và theo điểm, sau đó sắp xếp điểm giảm dần.",
    "explanation": "Bước 1: Lop IN ('12A1','12A2') giữ An, Binh, Dung, Em (loại Chi ở 12A3). Bước 2: Diem >= 6 loại Dung (5), còn An (8), Binh (6), Em (7). Bước 3: ORDER BY Diem DESC cho An (8), Em (7), Binh (6). Phương án 'An, Binh, Em' là thứ tự tăng theo tên/mã chứ không theo điểm giảm; 'Chi, An, Em' chọn nhầm Chi; phương án cuối quên điều kiện Diem >= 6."
  },
  {
    "id": "CS12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - SELECT, WHERE và ORDER BY",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng NV có cột Ten gồm: 'Lan', 'Mai', 'Minh', 'Nam', 'Hai'. Câu lệnh SELECT COUNT(*) FROM NV WHERE Ten LIKE '_a%'; trả về:",
    "options": [
      "5",
      "3",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "_ khớp đúng 1 ký tự, nên điều kiện là ký tự thứ hai phải là 'a'.",
    "explanation": "Mẫu '_a%' yêu cầu ký tự đầu bất kỳ, ký tự thứ hai là 'a', phần sau tùy ý. Lan (L-a), Mai (M-a), Nam (N-a), Hai (H-a) đều thỏa; Minh có ký tự thứ hai là 'i' nên không thỏa. Vậy có 4 dòng. Nếu nhầm mẫu thành 'M%' sẽ đếm được 2 (Mai, Minh)."
  },
  {
    "id": "CS12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "easy",
    "question": "Bảng HOCSINH gồm 5 dòng: (An,12A1,8), (Binh,12A2,6), (Chi,12A3,9), (Dung,12A1,5), (Em,12A2,NULL). Câu lệnh SELECT COUNT(*) FROM HOCSINH; trả về:",
    "options": [
      "5",
      "3",
      "28",
      "4"
    ],
    "correctIndex": 0,
    "hint": "COUNT(*) đếm số dòng, không quan tâm giá trị NULL của từng cột.",
    "explanation": "COUNT(*) đếm tất cả các dòng của bảng, kể cả dòng có cột NULL, nên kết quả là 5. 4 là kết quả của COUNT(Diem) vì bỏ qua một Diem NULL. 28 là tổng điểm SUM(Diem) = 8 + 6 + 9 + 5. Con số 3 là số lớp khác nhau."
  },
  {
    "id": "CS12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "easy",
    "question": "Cũng với bảng HOCSINH ở trên (Diem: 8, 6, 9, 5, NULL), SELECT MAX(Diem) FROM HOCSINH; trả về:",
    "options": [
      "9",
      "8",
      "NULL",
      "28"
    ],
    "correctIndex": 0,
    "hint": "Hàm tổng hợp bỏ qua giá trị NULL.",
    "explanation": "MAX trả về giá trị lớn nhất trong cột, bỏ qua NULL. Trong các điểm 8, 6, 9, 5 thì lớn nhất là 9. Kết quả không phải NULL vì vẫn còn các giá trị khác NULL. 28 là SUM, còn 8 là điểm của An chứ không phải giá trị lớn nhất."
  },
  {
    "id": "CS12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "easy",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT SUM(Diem) FROM HOCSINH; là:",
    "options": [
      "NULL",
      "5",
      "30",
      "28"
    ],
    "correctIndex": 3,
    "hint": "SUM cộng các giá trị khác NULL.",
    "explanation": "SUM bỏ qua NULL: 8 + 6 + 9 + 5 = 28. Kết quả không là NULL vì có giá trị hợp lệ. Số 5 là COUNT(*), còn 30 là kết quả sai do cộng nhầm."
  },
  {
    "id": "CS12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT COUNT(Diem) FROM HOCSINH; là:",
    "options": [
      "5",
      "0",
      "28",
      "4"
    ],
    "correctIndex": 3,
    "hint": "COUNT(cột) chỉ đếm các dòng có giá trị khác NULL ở cột đó.",
    "explanation": "COUNT(Diem) đếm số giá trị khác NULL trong cột Diem: 8, 6, 9, 5 nên được 4. COUNT(*) đếm mọi dòng nên được 5. Đây là điểm khác biệt quan trọng thường gặp trong đề thi: COUNT(*) khác COUNT(cột) khi cột có NULL."
  },
  {
    "id": "CS12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT AVG(Diem) FROM HOCSINH; là:",
    "options": [
      "5,6",
      "6",
      "7",
      "9"
    ],
    "correctIndex": 2,
    "hint": "AVG = SUM / số giá trị khác NULL.",
    "explanation": "AVG chỉ tính trên các giá trị khác NULL: (8 + 6 + 9 + 5) / 4 = 28 / 4 = 7. Nếu chia cho 5 dòng (coi NULL là 0) sẽ ra 5,6 là sai với AVG. Giá trị 6 và 9 chỉ là các điểm riêng lẻ trong dữ liệu."
  },
  {
    "id": "CS12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "medium",
    "question": "Với cột Lop gồm 12A1, 12A2, 12A3, 12A1, 12A2, câu lệnh nào đếm số lớp khác nhau?",
    "options": [
      "SELECT SUM(DISTINCT Lop) FROM HOCSINH;",
      "SELECT DISTINCT COUNT(Lop) FROM HOCSINH;",
      "SELECT COUNT(Lop) FROM HOCSINH;",
      "SELECT COUNT(DISTINCT Lop) FROM HOCSINH;"
    ],
    "correctIndex": 3,
    "hint": "Cần loại trùng trước khi đếm.",
    "explanation": "COUNT(DISTINCT Lop) loại bỏ giá trị trùng rồi đếm: có 3 lớp (12A1, 12A2, 12A3). COUNT(Lop) đếm cả giá trị trùng nên được 5; DISTINCT COUNT(Lop) vẫn là 5 vì DISTINCT áp dụng cho kết quả đã tính; SUM không dùng cho cột chuỗi."
  },
  {
    "id": "CS12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, câu lệnh SELECT COUNT(*) FROM HOCSINH WHERE Diem >= 6; trả về:",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện với NULL cho kết quả UNKNOWN nên dòng NULL bị loại.",
    "explanation": "WHERE lọc dòng trước khi COUNT. Điểm thỏa Diem >= 6 là 8, 6, 9, tức 3 dòng; điểm 5 không thỏa, còn dòng NULL cho UNKNOWN nên bị loại. Vậy COUNT(*) = 3. Nếu quên loại NULL hoặc điểm 5 sẽ nhầm thành 4 hoặc 5."
  },
  {
    "id": "CS12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT AVG(Diem) FROM HOCSINH WHERE Diem > 5; làm tròn đến hai chữ số thập phân là:",
    "options": [
      "7,67",
      "7,00",
      "7,50",
      "5,75"
    ],
    "correctIndex": 0,
    "hint": "Lọc trước (Diem > 5) rồi mới lấy trung bình.",
    "explanation": "WHERE Diem > 5 giữ 8, 6, 9 (loại 5 và NULL). AVG = (8 + 6 + 9) / 3 = 23 / 3 ≈ 7,67. Giá trị 7,00 là AVG trên toàn bộ dữ liệu (không lọc), 7,50 là trung bình của hai giá trị 6 và 9, còn 5,75 sai vì chia tổng cho số lượng không phù hợp."
  },
  {
    "id": "CS12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm An 8, Binh 6, Chi 9, Dung 5, Em NULL, kết quả SELECT HoTen FROM HOCSINH WHERE Diem > (SELECT AVG(Diem) FROM HOCSINH); là:",
    "options": [
      "An, Binh, Chi",
      "An, Chi, Em",
      "Chi",
      "An, Chi"
    ],
    "correctIndex": 3,
    "hint": "Tính AVG trước (bỏ qua NULL), sau đó so sánh từng điểm.",
    "explanation": "Truy vấn con trả về AVG(Diem) = (8 + 6 + 9 + 5) / 4 = 7. Các học sinh có Diem > 7 là An (8) và Chi (9). Binh (6) và Dung (5) thấp hơn; Em có Diem NULL nên điều kiện cho UNKNOWN và bị loại. Không thể viết WHERE Diem > AVG(Diem) trực tiếp vì hàm tổng hợp không được dùng trong WHERE."
  },
  {
    "id": "CS12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - Hàm tổng hợp COUNT, SUM, AVG, MAX, MIN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, biểu thức SELECT SUM(Diem) / COUNT(*) FROM HOCSINH; (chia thực) cho kết quả:",
    "options": [
      "28",
      "5,6",
      "4",
      "7"
    ],
    "correctIndex": 1,
    "hint": "Mẫu số là COUNT(*) chứ không phải COUNT(Diem).",
    "explanation": "SUM(Diem) = 28 và COUNT(*) = 5 (đếm cả dòng NULL), nên 28 / 5 = 5,6. Đây khác với AVG(Diem) = 28 / 4 = 7 vì AVG chỉ chia cho số giá trị khác NULL. Đáp án 4 là COUNT(Diem), còn 28 là SUM chưa chia."
  },
  {
    "id": "CS12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mệnh đề GROUP BY trong SQL có tác dụng gì?",
    "options": [
      "Lọc từng dòng trước khi nhóm",
      "Loại bỏ các dòng trùng nhau",
      "Sắp xếp kết quả tăng dần",
      "Gom các dòng có cùng giá trị cột thành nhóm để áp dụng hàm tổng hợp"
    ],
    "correctIndex": 3,
    "hint": "Thường đi cùng COUNT, SUM, AVG...",
    "explanation": "GROUP BY gom các dòng có cùng giá trị ở cột chỉ định thành một nhóm, sau đó hàm tổng hợp (COUNT, SUM, AVG, MAX, MIN) được tính riêng cho từng nhóm. Sắp xếp là việc của ORDER BY, loại trùng là DISTINCT và lọc từng dòng là WHERE."
  },
  {
    "id": "CS12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Điểm khác biệt chính giữa WHERE và HAVING là gì?",
    "options": [
      "WHERE lọc dòng trước khi nhóm; HAVING lọc nhóm sau khi nhóm",
      "HAVING chỉ dùng với ORDER BY",
      "Hai mệnh đề hoàn toàn giống nhau",
      "WHERE lọc nhóm; HAVING lọc từng dòng"
    ],
    "correctIndex": 0,
    "hint": "Hàm tổng hợp như SUM chỉ có sau khi đã nhóm.",
    "explanation": "WHERE tác động lên từng dòng trước khi GROUP BY nên không dùng được hàm tổng hợp. HAVING lọc các nhóm sau khi GROUP BY, nên có thể dùng điều kiện như HAVING SUM(SoTien) > 300. Hai mệnh đề không thay thế được cho nhau, và HAVING không phụ thuộc ORDER BY."
  },
  {
    "id": "CS12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Cho bảng BANHANG(MaDH, KhachHang, SoTien). Câu lệnh nào đếm số đơn hàng của từng khách hàng?",
    "options": [
      "SELECT KhachHang FROM BANHANG GROUP BY COUNT(*);",
      "SELECT COUNT(KhachHang) FROM BANHANG ORDER BY KhachHang;",
      "SELECT KhachHang, COUNT(*) FROM BANHANG GROUP BY KhachHang;",
      "SELECT KhachHang, COUNT(*) FROM BANHANG;"
    ],
    "correctIndex": 2,
    "hint": "Mỗi khách hàng là một nhóm; mỗi nhóm cần một giá trị COUNT.",
    "explanation": "Gom theo khách hàng bằng GROUP BY KhachHang, sau đó COUNT(*) đếm số dòng của từng nhóm. Câu lệnh thiếu GROUP BY sẽ lỗi (hoặc trả về sai) vì cột KhachHang không nằm trong nhóm; ORDER BY không tạo nhóm; GROUP BY COUNT(*) sai cú pháp vì không thể nhóm theo hàm tổng hợp."
  },
  {
    "id": "CS12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Dữ liệu BANHANG(MaDH, KhachHang, SoTien): (1,A,100), (2,B,200), (3,A,300), (4,C,50), (5,B,150), (6,A,50). Câu lệnh SELECT KhachHang FROM BANHANG GROUP BY KhachHang HAVING SUM(SoTien) > 300; trả về:",
    "options": [
      "A và B",
      "Chỉ A",
      "Chỉ B",
      "A, B và C"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng tiền của từng khách: A, B, C.",
    "explanation": "Tổng theo nhóm: A = 100 + 300 + 50 = 450; B = 200 + 150 = 350; C = 50. Điều kiện HAVING SUM(SoTien) > 300 giữ lại A (450) và B (350), loại C (50). Phương án 'Chỉ A' sai vì 350 > 300 nên B cũng thỏa."
  },
  {
    "id": "CS12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thứ tự thực thi logic của các mệnh đề trong một câu SELECT là:",
    "options": [
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY",
      "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY",
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY"
    ],
    "correctIndex": 0,
    "hint": "Phải biết lấy dữ liệu từ bảng nào trước, rồi mới lọc, nhóm và chọn cột.",
    "explanation": "Trình tự logic: FROM (xác định bảng/ghép bảng) → WHERE (lọc dòng) → GROUP BY (gom nhóm) → HAVING (lọc nhóm) → SELECT (chọn cột/biểu thức) → ORDER BY (sắp xếp) → LIMIT. Dù viết SELECT đầu tiên, nó được thực thi gần cuối, vì vậy alias khai báo trong SELECT thường không dùng được trong WHERE."
  },
  {
    "id": "CS12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Câu lệnh SELECT KhachHang, SoTien FROM BANHANG GROUP BY KhachHang; bị lỗi (theo chuẩn SQL) vì lý do nào?",
    "options": [
      "SoTien không nằm trong GROUP BY và không dùng hàm tổng hợp",
      "KhachHang không được phép xuất hiện trong SELECT",
      "Thiếu mệnh đề WHERE",
      "GROUP BY phải đứng trước FROM"
    ],
    "correctIndex": 0,
    "hint": "Với mỗi nhóm chỉ có một dòng kết quả, nhưng mỗi nhóm có nhiều giá trị SoTien.",
    "explanation": "Sau khi nhóm theo KhachHang mỗi nhóm cho đúng một dòng kết quả, trong khi nhóm có nhiều giá trị SoTien nên không xác định được lấy giá trị nào. Cột trong SELECT phải thuộc GROUP BY hoặc nằm trong hàm tổng hợp như SUM(SoTien). Không bắt buộc WHERE, và GROUP BY đứng sau FROM chứ không đứng trước."
  },
  {
    "id": "CS12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu BANHANG ở trên, câu lệnh SELECT KhachHang, COUNT(*) FROM BANHANG WHERE SoTien >= 100 GROUP BY KhachHang; trả về bao nhiêu dòng kết quả?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "hint": "WHERE lọc dòng trước khi nhóm; hãy xem khách nào còn ít nhất một đơn từ 100 trở lên.",
    "explanation": "Các dòng có SoTien >= 100 là (1,A,100), (2,B,200), (3,A,300), (5,B,150). Nhóm theo khách: A có 2 dòng, B có 2 dòng; C chỉ có đơn 50 nên bị loại hoàn toàn trước khi nhóm. Vậy kết quả có 2 dòng (A,2) và (B,2). Nhầm là 3 khi quên rằng WHERE chạy trước GROUP BY."
  },
  {
    "id": "CS12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu BANHANG ở trên, câu lệnh SELECT KhachHang, AVG(SoTien) FROM BANHANG GROUP BY KhachHang HAVING COUNT(*) >= 2; cho giá trị AVG của khách B là:",
    "options": [
      "175",
      "200",
      "150",
      "350"
    ],
    "correctIndex": 0,
    "hint": "B có hai đơn; AVG = tổng / số đơn.",
    "explanation": "HAVING COUNT(*) >= 2 giữ khách có ít nhất 2 đơn: A (3 đơn) và B (2 đơn), loại C (1 đơn). Với B: AVG = (200 + 150) / 2 = 175. 350 là tổng tiền SUM, 200 chỉ là một đơn lớn nhất, còn 150 là AVG của khách A (450 / 3)."
  },
  {
    "id": "CS12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh SELECT KhachHang, SUM(SoTien) AS Tong FROM BANHANG GROUP BY KhachHang ORDER BY Tong DESC LIMIT 1; trên dữ liệu BANHANG (A: 100, 300, 50; B: 200, 150; C: 50) cho kết quả:",
    "options": [
      "A, 300",
      "C, 50",
      "B, 350",
      "A, 450"
    ],
    "correctIndex": 3,
    "hint": "Tính tổng theo từng khách rồi sắp xếp giảm dần và lấy dòng đầu.",
    "explanation": "Tổng theo nhóm: A = 450, B = 350, C = 50. Sắp xếp giảm dần theo Tong thì A (450) đứng đầu, LIMIT 1 lấy dòng này nên kết quả là (A, 450). (B, 350) là hạng nhì, (C, 50) là nhỏ nhất, còn 300 là một đơn lẻ của A chứ không phải tổng."
  },
  {
    "id": "CS12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - GROUP BY và HAVING",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh nào sau đây đúng cú pháp để liệt kê khách hàng có tổng tiền > 100, sắp xếp tổng giảm dần?",
    "options": [
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG GROUP BY KhachHang ORDER BY SUM(SoTien) DESC HAVING SUM(SoTien) > 100;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG GROUP BY KhachHang HAVING SUM(SoTien) > 100 ORDER BY SUM(SoTien) DESC;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG WHERE SUM(SoTien) > 100 GROUP BY KhachHang ORDER BY SUM(SoTien) DESC;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG HAVING SUM(SoTien) > 100 GROUP BY KhachHang;"
    ],
    "correctIndex": 1,
    "hint": "Thứ tự viết: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
    "explanation": "Thứ tự đúng khi viết: SELECT ... FROM ... [WHERE] ... GROUP BY ... HAVING ... ORDER BY .... Phương án thứ hai dùng hàm tổng hợp trong WHERE nên lỗi; phương án thứ ba đặt HAVING trước GROUP BY; phương án cuối đặt HAVING sau ORDER BY. Chỉ phương án đầu tiên thỏa thứ tự và dùng HAVING cho điều kiện nhóm."
  },
  {
    "id": "CS12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "easy",
    "question": "INNER JOIN giữa hai bảng trả về những dòng nào?",
    "options": [
      "Chỉ những dòng có giá trị khớp điều kiện ở cả hai bảng",
      "Tích Descartes của hai bảng",
      "Tất cả dòng của cả hai bảng",
      "Tất cả dòng của bảng bên trái, kể cả không khớp"
    ],
    "correctIndex": 0,
    "hint": "Dòng nào không có đối tác khớp ở bảng kia thì bị loại.",
    "explanation": "INNER JOIN chỉ giữ lại các cặp dòng thỏa điều kiện ghép (ON), loại những dòng không có dòng tương ứng ở bảng còn lại. Giữ toàn bộ dòng bên trái là LEFT JOIN; giữ cả hai bên là FULL OUTER JOIN; tích Descartes (mọi tổ hợp) là CROSS JOIN."
  },
  {
    "id": "CS12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Bảng HOCSINH có 4 dòng và bảng LOP có 3 dòng. SELECT * FROM HOCSINH CROSS JOIN LOP; trả về bao nhiêu dòng?",
    "options": [
      "12",
      "7",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "hint": "CROSS JOIN ghép mọi dòng bảng này với mọi dòng bảng kia.",
    "explanation": "CROSS JOIN tạo tích Descartes nên số dòng bằng tích hai số dòng: 4 × 3 = 12. Số 7 là tổng (sai phép toán); 4 và 3 là số dòng của từng bảng riêng lẻ."
  },
  {
    "id": "CS12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào lấy tên học sinh và tên lớp bằng cách nối HOCSINH(MaHS, HoTen, MaLop) với LOP(MaLop, TenLop) đúng cú pháp?",
    "options": [
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h JOIN LOP l BY h.MaLop = l.MaLop;",
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h INNER JOIN LOP l ON h.MaLop = l.MaLop;",
      "SELECT HoTen, TenLop JOIN HOCSINH, LOP ON MaLop;",
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h INNER JOIN LOP l WHERE h.MaLop = l.MaLop;"
    ],
    "correctIndex": 1,
    "hint": "Điều kiện ghép đi sau từ khóa ON.",
    "explanation": "Cú pháp chuẩn: FROM bảng1 INNER JOIN bảng2 ON điều_kiện_ghép. Điều kiện ghép đặt trong ON (JOIN không đi với WHERE hay BY theo cách các phương án nhiễu viết). Dùng bí danh h, l giúp phân biệt cột MaLop trùng tên ở hai bảng."
  },
  {
    "id": "CS12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Dữ liệu: LOP(MaLop, TenLop): (L1,12A1), (L2,12A2), (L3,12A3). HOCSINH(MaHS, HoTen, MaLop): (1,An,L1), (2,Binh,L1), (3,Chi,L2), (4,Dung,NULL). SELECT COUNT(*) FROM HOCSINH h INNER JOIN LOP l ON h.MaLop = l.MaLop; trả về:",
    "options": [
      "12",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Dòng của Dung có MaLop NULL; lớp L3 không có học sinh.",
    "explanation": "Các cặp thỏa h.MaLop = l.MaLop: An-L1, Binh-L1, Chi-L2 nên có 3 dòng. Dung có MaLop NULL (NULL không bằng giá trị nào) và lớp L3 không có học sinh, cả hai đều bị loại ở INNER JOIN. Số 4 là kết quả của LEFT JOIN, 5 là FULL OUTER JOIN, 12 là CROSS JOIN."
  },
  {
    "id": "CS12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, SELECT COUNT(*) FROM HOCSINH h LEFT JOIN LOP l ON h.MaLop = l.MaLop; trả về:",
    "options": [
      "5",
      "7",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "LEFT JOIN giữ toàn bộ dòng của bảng bên trái (HOCSINH).",
    "explanation": "LEFT JOIN giữ tất cả 4 dòng của HOCSINH; dòng Dung không có lớp khớp nên các cột của LOP là NULL. Mỗi học sinh có đúng một lớp hoặc không có, nên không có dòng nào bị nhân bản: tổng 4 dòng. 3 là INNER JOIN, 5 là FULL OUTER JOIN (thêm lớp L3 chưa có học sinh)."
  },
  {
    "id": "CS12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, kết quả SELECT l.TenLop FROM LOP l LEFT JOIN HOCSINH h ON l.MaLop = h.MaLop WHERE h.MaHS IS NULL; là:",
    "options": [
      "12A1",
      "12A3",
      "12A1, 12A2",
      "12A2"
    ],
    "correctIndex": 1,
    "hint": "Học sinh không tồn tại cho lớp nào thì h.MaHS là NULL sau LEFT JOIN.",
    "explanation": "LEFT JOIN từ LOP giữ cả ba lớp; lớp L1 khớp An, Binh; L2 khớp Chi; còn L3 không khớp học sinh nào nên các cột của h là NULL. Điều kiện h.MaHS IS NULL chỉ giữ lớp 12A3. Đây là mẹo chuẩn để tìm 'lớp chưa có học sinh' (anti-join)."
  },
  {
    "id": "CS12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, kết quả FULL OUTER JOIN giữa HOCSINH và LOP theo MaLop có bao nhiêu dòng?",
    "options": [
      "4",
      "3",
      "5",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Cộng các dòng khớp với dòng chỉ có ở bên trái và dòng chỉ có ở bên phải.",
    "explanation": "FULL OUTER JOIN giữ tất cả dòng của cả hai bên: 3 dòng khớp (An, Binh, Chi) + 1 dòng chỉ có ở HOCSINH (Dung, lớp NULL) + 1 dòng chỉ có ở LOP (12A3, học sinh NULL) = 5 dòng. Phương án 3 là INNER JOIN, 4 là LEFT hoặc RIGHT JOIN."
  },
  {
    "id": "CS12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu trên, câu lệnh SELECT h.HoTen FROM HOCSINH h LEFT JOIN LOP l ON h.MaLop = l.MaLop WHERE l.MaLop IS NULL; trả về:",
    "options": [
      "Chi",
      "An, Binh, Chi, Dung",
      "Dung",
      "An, Binh"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra dòng nào của HOCSINH không ghép được với LOP.",
    "explanation": "Sau LEFT JOIN, những học sinh không khớp lớp có các cột của LOP bằng NULL. Chỉ Dung (MaLop NULL) không khớp nên l.MaLop IS NULL chỉ giữ Dung. An, Binh, Chi đều có lớp tồn tại nên bị loại bởi WHERE. Phương án cuối chính là kết quả khi không có WHERE."
  },
  {
    "id": "CS12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh SELECT l.TenLop, COUNT(h.MaHS) AS SoHS FROM LOP l LEFT JOIN HOCSINH h ON l.MaLop = h.MaLop GROUP BY l.TenLop; trên dữ liệu trên cho SoHS của lớp 12A3 là:",
    "options": [
      "3",
      "1",
      "0",
      "NULL"
    ],
    "correctIndex": 2,
    "hint": "COUNT(cột) bỏ qua NULL còn COUNT(*) thì không.",
    "explanation": "Lớp 12A3 (L3) không có học sinh nên sau LEFT JOIN còn đúng một dòng với h.MaHS = NULL. COUNT(h.MaHS) bỏ qua NULL nên trả về 0, đúng với thực tế. Nếu dùng COUNT(*) sẽ ra 1 (đếm cả dòng NULL do ghép) là sai về ngữ nghĩa. COUNT không bao giờ trả NULL mà trả 0 cho nhóm không có giá trị."
  },
  {
    "id": "CS12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - JOIN nhiều bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho HOCSINH(MaHS, HoTen), MONHOC(MaMon, TenMon) và bảng trung gian DANGKY(MaHS, MaMon). Để liệt kê tên học sinh cùng tên môn đã đăng ký cần nối ba bảng theo cách nào?",
    "options": [
      "HOCSINH JOIN DANGKY ON HOCSINH.MaHS = DANGKY.MaHS JOIN MONHOC ON DANGKY.MaMon = MONHOC.MaMon",
      "HOCSINH JOIN MONHOC ON HOCSINH.MaHS = MONHOC.MaMon",
      "DANGKY JOIN DANGKY ON DANGKY.MaHS = DANGKY.MaMon",
      "HOCSINH CROSS JOIN MONHOC WHERE DANGKY.MaHS = 1"
    ],
    "correctIndex": 0,
    "hint": "Bảng trung gian cầm khóa ngoại của cả hai bảng còn lại.",
    "explanation": "Với quan hệ M - N, bảng trung gian DANGKY nối HOCSINH và MONHOC: cần hai điều kiện ON, một giữa HOCSINH và DANGKY qua MaHS, một giữa DANGKY và MONHOC qua MaMon. Nối trực tiếp HOCSINH với MONHOC bằng MaHS = MaMon là so sánh hai khóa không liên quan nên vô nghĩa; self-join DANGKY hay CROSS JOIN kèm điều kiện cố định không cho kết quả đúng."
  },
  {
    "id": "CS12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào thêm một học sinh mới vào bảng HOCSINH(MaHS, HoTen, Lop, Diem)?",
    "options": [
      "ADD INTO HOCSINH VALUES (6, 'Gia', '12A1', 7);",
      "INSERT HOCSINH SET (6, 'Gia', '12A1', 7);",
      "UPDATE HOCSINH VALUES (6, 'Gia', '12A1', 7);",
      "INSERT INTO HOCSINH (MaHS, HoTen, Lop, Diem) VALUES (6, 'Gia', '12A1', 7);"
    ],
    "correctIndex": 3,
    "hint": "Cú pháp: INSERT INTO bảng (cột...) VALUES (giá trị...).",
    "explanation": "INSERT INTO <bảng> (<cột>) VALUES (<giá trị>) thêm một dòng mới; thứ tự giá trị phải khớp thứ tự cột. SQL không có lệnh ADD INTO; UPDATE dùng để sửa dòng đã có (UPDATE ... SET ... WHERE ...) chứ không thêm dòng mới."
  },
  {
    "id": "CS12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Điều gì xảy ra khi thực thi UPDATE HOCSINH SET Diem = 10; (không có mệnh đề WHERE)?",
    "options": [
      "Diem của tất cả học sinh bị đặt thành 10",
      "Chỉ những học sinh có Diem NULL được đổi",
      "Lệnh báo lỗi cú pháp",
      "Chỉ học sinh đầu tiên được đổi điểm"
    ],
    "correctIndex": 0,
    "hint": "Không có WHERE thì không có bộ lọc dòng.",
    "explanation": "UPDATE không có WHERE tác động lên mọi dòng của bảng, nên toàn bộ học sinh đều có Diem = 10. Đây là lỗi nguy hiểm thường gặp; nên viết SELECT với cùng điều kiện WHERE để kiểm tra trước, hoặc chạy trong transaction để có thể ROLLBACK. Lệnh đúng cú pháp nên không báo lỗi."
  },
  {
    "id": "CS12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào xóa các học sinh có điểm dưới 5 khỏi bảng HOCSINH?",
    "options": [
      "DROP FROM HOCSINH WHERE Diem < 5;",
      "DELETE HOCSINH.Diem < 5;",
      "DELETE FROM HOCSINH WHERE Diem < 5;",
      "REMOVE HOCSINH WHERE Diem < 5;"
    ],
    "correctIndex": 2,
    "hint": "DELETE FROM bảng WHERE điều kiện.",
    "explanation": "DELETE FROM <bảng> WHERE <điều kiện> xóa các dòng thỏa điều kiện. DROP dùng để xóa cả bảng hoặc đối tượng CSDL, không có cú pháp DROP FROM; SQL không có lệnh REMOVE; cách viết DELETE HOCSINH.Diem < 5 không đúng cú pháp."
  },
  {
    "id": "CS12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điểm khác nhau đúng giữa DELETE FROM HOCSINH; và TRUNCATE TABLE HOCSINH; là:",
    "options": [
      "TRUNCATE xóa toàn bộ dòng nhanh, không dùng WHERE; DELETE có thể kèm WHERE",
      "TRUNCATE có thể kèm WHERE còn DELETE thì không",
      "Cả hai đều xóa luôn cấu trúc bảng",
      "TRUNCATE chỉ xóa được một dòng một lần"
    ],
    "correctIndex": 0,
    "hint": "TRUNCATE giữ cấu trúc bảng nhưng không lọc được dòng.",
    "explanation": "DELETE là lệnh DML có thể kèm WHERE để xóa từng phần, ghi nhật ký từng dòng nên chậm hơn khi bảng lớn. TRUNCATE xóa toàn bộ dữ liệu của bảng một lần, nhanh, không có WHERE, thường đặt lại bộ đếm tự tăng. Cả hai đều giữ lại cấu trúc bảng; chỉ DROP TABLE mới xóa cả cấu trúc."
  },
  {
    "id": "CS12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong một giao dịch (transaction), lệnh ROLLBACK có tác dụng gì?",
    "options": [
      "Xóa toàn bộ bảng",
      "Hủy mọi thay đổi chưa COMMIT và đưa dữ liệu về trạng thái trước giao dịch",
      "Lưu vĩnh viễn mọi thay đổi vào CSDL",
      "Cấp quyền cho người dùng khác"
    ],
    "correctIndex": 1,
    "hint": "Roll back = quay lui.",
    "explanation": "ROLLBACK hủy các thay đổi đã thực hiện trong giao dịch hiện tại mà chưa COMMIT, đưa CSDL về trạng thái ngay trước khi giao dịch bắt đầu. COMMIT mới là lệnh lưu vĩnh viễn thay đổi; xóa bảng là DROP; cấp quyền là GRANT."
  },
  {
    "id": "CS12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một giao dịch chuyển 100 từ tài khoản A sang B gồm hai lệnh UPDATE (trừ A rồi cộng B). Lệnh đầu thành công nhưng hệ thống lỗi trước khi lệnh thứ hai chạy. Tính nguyên tử (Atomicity) bảo đảm điều gì?",
    "options": [
      "Tiền được giữ ở trạng thái lơ lửng cho đến khi sửa lỗi",
      "A mất 100 còn B không nhận được tiền",
      "Giao dịch bị hoàn tác, A không bị mất 100",
      "B nhận 100 mà A không bị trừ"
    ],
    "correctIndex": 2,
    "hint": "Atomicity: tất cả hoặc không gì cả.",
    "explanation": "Giao dịch chuyển tiền là một đơn vị không thể chia nhỏ: hoặc cả hai lệnh UPDATE đều thực hiện, hoặc không lệnh nào có hiệu lực. Khi lỗi xảy ra giữa chừng, DBMS hoàn tác phần đã làm nên A không bị trừ 100 và số dư vẫn nhất quán. Các phương án nhiễu mô tả trạng thái dữ liệu không nhất quán mà ACID loại trừ."
  },
  {
    "id": "CS12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bảng HOCSINH có An (12A1, 8), Binh (12A2, 6), Dung (12A1, 5). Sau UPDATE HOCSINH SET Diem = Diem + 1 WHERE Lop = '12A1'; số dòng bị ảnh hưởng và điểm mới của An là:",
    "options": [
      "2 dòng; An = 9",
      "2 dòng; An = 8",
      "3 dòng; An = 9",
      "1 dòng; An = 9"
    ],
    "correctIndex": 0,
    "hint": "Chỉ những dòng có Lop = '12A1' được cập nhật.",
    "explanation": "Điều kiện Lop = '12A1' khớp An và Dung nên 2 dòng bị ảnh hưởng; mỗi dòng được cộng thêm 1: An từ 8 thành 9, Dung từ 5 thành 6. Binh thuộc 12A2 giữ nguyên 6, vì vậy không phải 3 dòng. Nếu không có WHERE thì cả 3 học sinh đều tăng điểm."
  },
  {
    "id": "CS12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tài khoản A có 500, B có 200. Thực hiện: BEGIN; UPDATE TK SET SoDu = SoDu - 150 WHERE Ten = 'A'; UPDATE TK SET SoDu = SoDu + 150 WHERE Ten = 'B'; ROLLBACK; Sau đó SELECT SoDu của A cho kết quả:",
    "options": [
      "350",
      "650",
      "200",
      "500"
    ],
    "correctIndex": 3,
    "hint": "ROLLBACK hoàn tác mọi thay đổi chưa COMMIT.",
    "explanation": "Hai UPDATE chỉ thay đổi tạm thời trong giao dịch (A còn 350, B có 350). Vì ROLLBACK được gọi trước khi COMMIT nên cả hai thay đổi bị hủy và dữ liệu quay về ban đầu: A = 500, B = 200. 350 sẽ đúng nếu có COMMIT; 650 và 200 là kết quả sai do tính nhầm hoặc nhầm tài khoản."
  },
  {
    "id": "CS12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lệnh nào xóa cả dữ liệu lẫn cấu trúc (định nghĩa) của bảng HOCSINH khỏi CSDL?",
    "options": [
      "TRUNCATE TABLE HOCSINH;",
      "DROP TABLE HOCSINH;",
      "UPDATE HOCSINH SET Diem = NULL;",
      "DELETE FROM HOCSINH;"
    ],
    "correctIndex": 1,
    "hint": "Hai lệnh còn lại chỉ xóa dòng, bảng rỗng vẫn tồn tại.",
    "explanation": "DROP TABLE xóa hoàn toàn bảng gồm cấu trúc, ràng buộc, chỉ mục và dữ liệu. DELETE FROM không WHERE và TRUNCATE chỉ xóa dữ liệu, bảng rỗng vẫn còn để chèn tiếp. UPDATE ... SET Diem = NULL chỉ thay đổi giá trị chứ không xóa dòng nào."
  },
  {
    "id": "CS12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "SQL - INSERT, UPDATE, DELETE và Transaction",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tài khoản A có 500. Thực hiện: BEGIN; UPDATE TK SET SoDu = SoDu - 150 WHERE Ten = 'A'; COMMIT; ROLLBACK; Sau đó SoDu của A là:",
    "options": [
      "650",
      "350",
      "150",
      "500"
    ],
    "correctIndex": 1,
    "hint": "Sau COMMIT, giao dịch đã kết thúc và thay đổi được lưu vĩnh viễn.",
    "explanation": "UPDATE đưa A từ 500 xuống 350, rồi COMMIT lưu vĩnh viễn thay đổi và kết thúc giao dịch. ROLLBACK ngay sau đó không còn giao dịch mở để hoàn tác nên không có tác dụng. Vì vậy A = 350. Nhầm là 500 khi nghĩ ROLLBACK luôn hủy được các thay đổi, trong khi nó chỉ hủy phần chưa COMMIT."
  },
  {
    "id": "CS12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một bảng đạt dạng chuẩn thứ nhất (1NF) khi:",
    "options": [
      "Mọi thuộc tính chỉ chứa giá trị nguyên tử (không lặp, không phân rã được)",
      "Có ít nhất hai khóa ngoại",
      "Không còn phụ thuộc bắc cầu",
      "Mọi thuộc tính không khóa phụ thuộc đầy đủ vào khóa chính"
    ],
    "correctIndex": 0,
    "hint": "1NF yêu cầu mỗi ô chỉ chứa một giá trị.",
    "explanation": "1NF yêu cầu mỗi thuộc tính chứa giá trị nguyên tử, không có nhóm lặp hay danh sách trong một ô (ví dụ cột SoDienThoai chứa 'A, B' vi phạm 1NF). Phụ thuộc đầy đủ vào khóa chính là điều kiện của 2NF; loại phụ thuộc bắc cầu là của 3NF; số khóa ngoại không liên quan đến dạng chuẩn."
  },
  {
    "id": "CS12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu lệnh nào tạo một khung nhìn (VIEW) tên DS_GIOI gồm các học sinh có điểm từ 8 trở lên?",
    "options": [
      "MAKE VIEW DS_GIOI FROM HOCSINH WHERE Diem >= 8;",
      "INSERT VIEW DS_GIOI SELECT * FROM HOCSINH;",
      "CREATE TABLE DS_GIOI AS VIEW HOCSINH WHERE Diem >= 8;",
      "CREATE VIEW DS_GIOI AS SELECT * FROM HOCSINH WHERE Diem >= 8;"
    ],
    "correctIndex": 3,
    "hint": "CREATE VIEW tên AS câu truy vấn SELECT.",
    "explanation": "VIEW là bảng ảo lưu câu truy vấn SELECT, dữ liệu không được sao chép mà tính lại khi truy cập. Cú pháp: CREATE VIEW <tên> AS SELECT .... View giúp đơn giản hóa truy vấn phức tạp và giới hạn quyền truy cập cột/dòng. Các cú pháp CREATE TABLE ... AS VIEW, MAKE VIEW hay INSERT VIEW đều không có trong SQL chuẩn."
  },
  {
    "id": "CS12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Các lệnh nào sau đây thuộc nhóm DDL (định nghĩa dữ liệu)?",
    "options": [
      "INSERT, UPDATE, DELETE",
      "CREATE, ALTER, DROP",
      "COMMIT, ROLLBACK",
      "GRANT, REVOKE"
    ],
    "correctIndex": 1,
    "hint": "DDL làm việc với cấu trúc: bảng, cột, chỉ mục.",
    "explanation": "DDL (Data Definition Language) gồm CREATE, ALTER, DROP (và TRUNCATE) dùng định nghĩa hoặc thay đổi cấu trúc CSDL. INSERT, UPDATE, DELETE là DML; GRANT, REVOKE là DCL; COMMIT, ROLLBACK là TCL."
  },
  {
    "id": "CS12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng chuẩn thứ hai (2NF) yêu cầu điều gì, ngoài việc đã đạt 1NF?",
    "options": [
      "Không có thuộc tính nào kiểu số",
      "Mọi thuộc tính không khóa phụ thuộc đầy đủ vào toàn bộ khóa chính (không phụ thuộc bộ phận)",
      "Mọi thuộc tính phải là khóa ngoại",
      "Bảng chỉ có đúng hai cột"
    ],
    "correctIndex": 1,
    "hint": "Vấn đề chỉ xuất hiện với khóa chính gồm nhiều cột.",
    "explanation": "2NF loại bỏ phụ thuộc hàm bộ phận: mỗi thuộc tính không khóa phải phụ thuộc vào toàn bộ khóa chính chứ không chỉ một phần khóa kết hợp. Nếu khóa chính chỉ gồm một cột thì bảng đạt 1NF tự động đạt 2NF. Các phương án khác không phải yêu cầu của dạng chuẩn."
  },
  {
    "id": "CS12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng chuẩn 3NF loại bỏ loại phụ thuộc nào?",
    "options": [
      "Thuộc tính đa trị",
      "Phụ thuộc bộ phận vào một phần khóa chính",
      "Khóa ngoại tham chiếu vòng",
      "Phụ thuộc bắc cầu của thuộc tính không khóa vào khóa chính thông qua thuộc tính không khóa khác"
    ],
    "correctIndex": 3,
    "hint": "Dạng A → B → C mà A là khóa chính, B và C không khóa.",
    "explanation": "3NF (đã đạt 2NF) yêu cầu không có phụ thuộc bắc cầu: thuộc tính không khóa không được phụ thuộc vào thuộc tính không khóa khác. Ví dụ MaHS → MaLop → TenLop: TenLop nên tách sang bảng LOP. Phụ thuộc bộ phận do 2NF xử lý, thuộc tính đa trị do 1NF xử lý."
  },
  {
    "id": "CS12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu lệnh nào thêm cột Email kiểu VARCHAR(100) vào bảng HOCSINH đã tồn tại?",
    "options": [
      "UPDATE TABLE HOCSINH ADD Email VARCHAR(100);",
      "ALTER TABLE HOCSINH ADD Email VARCHAR(100);",
      "CREATE COLUMN HOCSINH.Email VARCHAR(100);",
      "INSERT COLUMN Email INTO HOCSINH;"
    ],
    "correctIndex": 1,
    "hint": "Thay đổi cấu trúc bảng dùng ALTER.",
    "explanation": "ALTER TABLE <bảng> ADD <cột> <kiểu> thêm cột mới vào bảng đã tồn tại (các dòng cũ nhận giá trị NULL hoặc DEFAULT). UPDATE sửa dữ liệu, INSERT thêm dòng, và SQL chuẩn không có câu lệnh CREATE COLUMN."
  },
  {
    "id": "CS12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ưu điểm nào sau đây là của thủ tục lưu trữ (stored procedure)?",
    "options": [
      "Biên dịch và lưu sẵn trên máy chủ, tái sử dụng, giảm lưu lượng và hỗ trợ phân quyền",
      "Tự động thiết kế sơ đồ ER",
      "Không cần máy chủ cơ sở dữ liệu",
      "Chỉ dùng được để xóa bảng"
    ],
    "correctIndex": 0,
    "hint": "Một đoạn mã SQL được đặt tên và gọi nhiều lần bằng CALL/EXEC.",
    "explanation": "Stored procedure là khối lệnh SQL (có tham số, điều kiện, vòng lặp) lưu trong CSDL; gọi bằng một lệnh từ ứng dụng nên giảm dữ liệu truyền qua mạng, tái sử dụng logic nghiệp vụ, tăng tốc nhờ kế hoạch thực thi được lưu và cho phép chỉ cấp quyền chạy thủ tục thay vì quyền trực tiếp trên bảng. Nó chạy trên máy chủ CSDL, không thiết kế ER và không giới hạn việc xóa bảng."
  },
  {
    "id": "CS12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bảng CHITIET(MaDH, MaSP, TenSP, SoLuong) có khóa chính (MaDH, MaSP); TenSP chỉ phụ thuộc vào MaSP. Bảng này vi phạm dạng chuẩn nào và cách khắc phục là gì?",
    "options": [
      "Vi phạm 2NF; tách bảng SANPHAM(MaSP, TenSP)",
      "Không vi phạm dạng chuẩn nào",
      "Vi phạm 3NF; xóa cột SoLuong",
      "Vi phạm 1NF; thêm cột lặp"
    ],
    "correctIndex": 0,
    "hint": "TenSP chỉ phụ thuộc vào một phần của khóa chính kết hợp.",
    "explanation": "TenSP được xác định chỉ bởi MaSP (một phần của khóa chính (MaDH, MaSP)), đó là phụ thuộc bộ phận nên vi phạm 2NF; hậu quả là tên sản phẩm bị lặp lại ở mọi đơn hàng. Cách khắc phục là tách bảng SANPHAM(MaSP, TenSP) và chỉ giữ MaSP trong CHITIET. Bảng vẫn có giá trị nguyên tử nên đạt 1NF; SoLuong phụ thuộc đầy đủ vào khóa nên cần giữ lại."
  },
  {
    "id": "CS12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bảng HOCSINH(MaHS, HoTen, MaLop, TenLop) có khóa chính MaHS, trong đó MaLop → TenLop. Bảng đạt 2NF nhưng vi phạm dạng chuẩn nào và vì sao?",
    "options": [
      "2NF, do khóa chính có hai cột",
      "3NF, do TenLop phụ thuộc bắc cầu vào MaHS qua MaLop",
      "1NF, do có nhiều hơn 3 cột",
      "BCNF, do không có khóa ngoại"
    ],
    "correctIndex": 1,
    "hint": "Xét chuỗi phụ thuộc MaHS → MaLop → TenLop.",
    "explanation": "Khóa chính chỉ có một cột nên không thể có phụ thuộc bộ phận, bảng đạt 2NF. Tuy nhiên TenLop phụ thuộc vào MaLop (thuộc tính không khóa), còn MaLop phụ thuộc vào MaHS, tạo phụ thuộc bắc cầu MaHS → MaLop → TenLop nên vi phạm 3NF. Khắc phục: tách bảng LOP(MaLop, TenLop) và giữ MaLop làm khóa ngoại trong HOCSINH."
  },
  {
    "id": "CS12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Chặng 2 - CSDL quan hệ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Với LOP: (L1,12A1), (L2,12A2), (L3,12A3) và HOCSINH: (1,An,L1), (2,Binh,L1), (3,Chi,L2), (4,Dung,NULL), kết quả của SELECT l.TenLop, COUNT(*) AS SoHS FROM LOP l INNER JOIN HOCSINH h ON l.MaLop = h.MaLop GROUP BY l.TenLop HAVING COUNT(*) >= 2; là:",
    "options": [
      "Không có dòng nào",
      "Một dòng: 12A1 với SoHS = 2",
      "Ba dòng, mỗi lớp một dòng",
      "Hai dòng: 12A1 (2) và 12A2 (1)"
    ],
    "correctIndex": 1,
    "hint": "INNER JOIN trước, nhóm theo lớp, rồi lọc nhóm có từ 2 học sinh trở lên.",
    "explanation": "INNER JOIN cho 3 dòng: (12A1, An), (12A1, Binh), (12A2, Chi). Nhóm theo TenLop: 12A1 có 2 dòng, 12A2 có 1 dòng (12A3 và Dung không xuất hiện sau INNER JOIN). HAVING COUNT(*) >= 2 giữ nhóm 12A1 nên kết quả có đúng một dòng (12A1, 2). Phương án hai quên điều kiện HAVING; phương án ba nhầm sang LEFT JOIN không HAVING."
  },
  {
    "id": "CS12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dòng khai báo nào ở đầu tài liệu cho trình duyệt biết đây là trang HTML5?",
    "options": [
      "<html version=\"5\">",
      "<doctype=html5>",
      "<?html5?>",
      "<!DOCTYPE html>"
    ],
    "correctIndex": 3,
    "hint": "Khai báo ngắn gọn nhất, không phân biệt hoa thường, nằm trước thẻ <html>.",
    "explanation": "HTML5 rút gọn khai báo kiểu tài liệu thành <!DOCTYPE html>, đặt ở dòng đầu tiên trước thẻ <html> để trình duyệt hiển thị ở chế độ chuẩn (standards mode) thay vì chế độ quirks. Các cú pháp còn lại như <html version=\"5\"> hay <?html5?> không phải khai báo hợp lệ của HTML5."
  },
  {
    "id": "CS12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thẻ <head> của một trang HTML thường chứa nội dung nào?",
    "options": [
      "Siêu dữ liệu như <title>, <meta>, liên kết tới CSS",
      "Các form nhập dữ liệu",
      "Chân trang của website",
      "Nội dung hiển thị chính như đoạn văn và hình ảnh"
    ],
    "correctIndex": 0,
    "hint": "Phần này không hiển thị trực tiếp trong vùng nội dung của trang.",
    "explanation": "<head> chứa thông tin mô tả trang: tiêu đề tab trong <title>, bộ ký tự và viewport trong <meta>, liên kết tới tệp CSS (<link>) hoặc mã script. Nội dung hiển thị (đoạn văn, hình ảnh, form) nằm trong <body>; chân trang thường dùng <footer> trong <body>."
  },
  {
    "id": "CS12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thẻ HTML nào tạo siêu liên kết tới một địa chỉ URL?",
    "options": [
      "<a href=\"https://example.com\">Link</a>",
      "<href>Link</href>",
      "<url>https://example.com</url>",
      "<link src=\"https://example.com\">Link</link>"
    ],
    "correctIndex": 0,
    "hint": "Thẻ anchor, thuộc tính href chỉ đích đến.",
    "explanation": "Thẻ <a> (anchor) kết hợp thuộc tính href tạo siêu liên kết, nội dung bên trong là văn bản hiển thị. Thẻ <link> chỉ dùng trong <head> để nạp tài nguyên như CSS; <url> và <href> không phải thẻ HTML."
  },
  {
    "id": "CS12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thẻ nào dưới đây KHÔNG phải là thẻ ngữ nghĩa (semantic) của HTML5?",
    "options": [
      "<footer>",
      "<nav>",
      "<header>",
      "<div>"
    ],
    "correctIndex": 3,
    "hint": "Thẻ ngữ nghĩa có tên gợi rõ vai trò của vùng nội dung.",
    "explanation": "<header>, <nav>, <footer>, <article>, <section>, <main> là các thẻ ngữ nghĩa, tên thẻ cho biết vai trò của vùng nội dung (đầu trang, thanh điều hướng, chân trang...), giúp trình đọc màn hình và công cụ tìm kiếm hiểu cấu trúc trang. <div> chỉ là khối chứa trung tính, không mang ý nghĩa."
  },
  {
    "id": "CS12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điểm khác biệt chính giữa <div> và <span> là gì?",
    "options": [
      "<span> chỉ dùng trong thẻ <head>",
      "<div> là phần tử khối (block) xuống dòng riêng; <span> là phần tử nội dòng (inline)",
      "<div> là inline còn <span> là block",
      "Cả hai đều bắt buộc có thuộc tính href"
    ],
    "correctIndex": 1,
    "hint": "Một thẻ chiếm cả dòng, thẻ kia chỉ chiếm vừa nội dung.",
    "explanation": "<div> mặc định display: block nên chiếm toàn bộ chiều rộng và bắt đầu ở dòng mới, thích hợp để chia khối bố cục. <span> mặc định display: inline chỉ chiếm chiều rộng nội dung, dùng để định dạng một đoạn chữ trong dòng. Không thẻ nào bắt buộc href và <span> nằm trong <body>."
  },
  {
    "id": "CS12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thuộc tính alt trong thẻ <img> có tác dụng gì?",
    "options": [
      "Mô tả văn bản thay thế khi ảnh không tải được và hỗ trợ trình đọc màn hình",
      "Đặt đường dẫn tới ảnh",
      "Đặt kích thước ảnh",
      "Làm ảnh nhấp nháy"
    ],
    "correctIndex": 0,
    "hint": "Alt viết tắt của alternative text.",
    "explanation": "alt cung cấp văn bản thay thế hiển thị khi ảnh lỗi/không tải được, đồng thời giúp người khiếm thị (trình đọc màn hình) và công cụ SEO hiểu nội dung ảnh. Kích thước đặt bằng width/height, đường dẫn đặt bằng src."
  },
  {
    "id": "CS12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử nào yêu cầu trình duyệt tự kiểm tra định dạng email và bắt buộc nhập trước khi gửi form?",
    "options": [
      "<input type=\"email\" required>",
      "<email required></email>",
      "<input type=\"text\" email>",
      "<input type=\"mail\" mandatory>"
    ],
    "correctIndex": 0,
    "hint": "type quyết định kiểm tra định dạng, required quyết định bắt buộc.",
    "explanation": "type=\"email\" khiến trình duyệt kiểm tra giá trị có dạng địa chỉ email (có @ và tên miền), còn thuộc tính required bắt buộc người dùng không được bỏ trống khi submit. 'mail', 'mandatory' không phải giá trị/thuộc tính hợp lệ và <email> không phải thẻ HTML."
  },
  {
    "id": "CS12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để nhấp vào chữ 'Họ tên' sẽ đưa con trỏ vào ô nhập, đoạn mã nào đúng?",
    "options": [
      "<label name=\"hoten\">Họ tên</label> <input name=\"hoten\">",
      "<label for=\"hoten\">Họ tên</label> <input id=\"hoten\">",
      "<label>Họ tên</label> <input label=\"hoten\">",
      "<label id=\"hoten\">Họ tên</label> <input for=\"hoten\">"
    ],
    "correctIndex": 1,
    "hint": "Thuộc tính for của label phải trùng với id của input.",
    "explanation": "Thuộc tính for của <label> chứa giá trị id của phần tử form cần liên kết, nên for=\"hoten\" ứng với <input id=\"hoten\">; khi đó nhấp vào nhãn sẽ focus ô nhập (cải thiện khả năng truy cập). Đảo vai trò for/id hoặc dùng name, label không tạo liên kết. Có thể bọc <input> trong <label> để cũng đạt kết quả tương tự."
  },
  {
    "id": "CS12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thẻ nào giúp trang web hiển thị đúng tỉ lệ trên thiết bị di động (responsive)?",
    "options": [
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
      "<link rel=\"mobile\" href=\"auto\">",
      "<meta name=\"author\" content=\"width=device\">",
      "<meta charset=\"UTF-8\">"
    ],
    "correctIndex": 0,
    "hint": "Thẻ này đặt trong <head> và điều khiển vùng nhìn (viewport).",
    "explanation": "Thẻ meta viewport với width=device-width đặt chiều rộng trang bằng chiều rộng màn hình thiết bị và initial-scale=1 đặt mức thu phóng ban đầu; thiếu thẻ này trình duyệt di động sẽ vẽ trang như màn hình máy tính rồi thu nhỏ lại. meta charset khai báo bảng mã ký tự, còn hai phương án còn lại không có tác dụng responsive."
  },
  {
    "id": "CS12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "HTML5 - Cấu trúc, thẻ, thuộc tính",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong một bảng HTML, thuộc tính nào gộp một ô <td> trải dài qua 2 cột?",
    "options": [
      "merge=\"2\"",
      "span=\"2\"",
      "rowspan=\"2\"",
      "colspan=\"2\""
    ],
    "correctIndex": 3,
    "hint": "col là cột (column), row là hàng.",
    "explanation": "colspan=\"2\" làm ô trải ngang qua 2 cột liên tiếp, còn rowspan=\"2\" làm ô trải dọc qua 2 hàng. 'span' chỉ dùng cho <col>/<colgroup>, và 'merge' không phải thuộc tính HTML. Khi dùng colspan cần giảm số ô còn lại trong hàng đó để tổng số cột khớp."
  },
  {
    "id": "CS12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong CSS, ký hiệu nào dùng để chọn phần tử theo class và theo id?",
    "options": [
      "# cho class và . cho id",
      ". cho class và # cho id",
      "@ cho class và & cho id",
      "* cho class và $ cho id"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ .menu và #header.",
    "explanation": "Bộ chọn class bắt đầu bằng dấu chấm (.menu) và có thể áp dụng cho nhiều phần tử; bộ chọn id bắt đầu bằng dấu thăng (#header) và id phải duy nhất trong trang. Đảo hai ký hiệu là lỗi hay gặp; @ dùng cho at-rule như @media, * là bộ chọn tất cả."
  },
  {
    "id": "CS12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "easy",
    "question": "Đoạn mã nào liên kết tệp style.css vào trang HTML?",
    "options": [
      "<style src=\"style.css\"></style>",
      "<link rel=\"stylesheet\" href=\"style.css\">",
      "<script href=\"style.css\"></script>",
      "<css href=\"style.css\">"
    ],
    "correctIndex": 1,
    "hint": "Đặt trong <head>, dùng thẻ liên kết tài nguyên.",
    "explanation": "Thẻ <link rel=\"stylesheet\" href=\"...\"> trong <head> nạp tệp CSS ngoài. Thẻ <style> chứa CSS viết trực tiếp (không có thuộc tính src), <script> dùng cho JavaScript, và <css> không phải thẻ HTML."
  },
  {
    "id": "CS12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ trong ra ngoài, các lớp của CSS Box Model là:",
    "options": [
      "Content → Margin → Border → Padding",
      "Content → Padding → Border → Margin",
      "Padding → Content → Margin → Border",
      "Border → Content → Padding → Margin"
    ],
    "correctIndex": 1,
    "hint": "Nội dung ở trong cùng, khoảng cách với phần tử khác ở ngoài cùng.",
    "explanation": "Hộp CSS gồm: Content (nội dung) bên trong cùng, quanh nó là Padding (đệm trong), rồi Border (viền), ngoài cùng là Margin (lề ngoài tách khỏi phần tử khác). Padding nằm trong viền còn margin nằm ngoài viền, đó là điểm hay nhầm."
  },
  {
    "id": "CS12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử có width: 200px; padding: 10px; border: 5px solid; margin: 20px; và box-sizing mặc định (content-box). Tổng chiều rộng nó chiếm trên trang theo chiều ngang (gồm cả margin) là:",
    "options": [
      "200px",
      "270px",
      "230px",
      "250px"
    ],
    "correctIndex": 1,
    "hint": "Cộng content + 2 × padding + 2 × border + 2 × margin.",
    "explanation": "Với content-box, width chỉ là chiều rộng nội dung. Tổng = 200 + 2 × 10 (padding) + 2 × 5 (border) + 2 × 20 (margin) = 200 + 20 + 10 + 40 = 270px. Nếu bỏ margin thì hộp rộng 230px; 250px là khi quên tính border; 200px chỉ là phần nội dung."
  },
  {
    "id": "CS12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "medium",
    "question": "Với box-sizing: border-box và width: 200px; padding: 10px; border: 5px solid; (không có margin), chiều rộng nhìn thấy của hộp (gồm padding và border) là:",
    "options": [
      "200px",
      "230px",
      "215px",
      "210px"
    ],
    "correctIndex": 0,
    "hint": "border-box tính width bao gồm cả padding và border.",
    "explanation": "Với border-box, thuộc tính width đã bao gồm padding và border, nên hộp luôn rộng đúng 200px; phần nội dung bị co lại còn 200 − 2 × 10 − 2 × 5 = 170px. Con số 230px là kết quả của content-box. Vì tính trực quan, nhiều dự án đặt * { box-sizing: border-box; }."
  },
  {
    "id": "CS12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn CSS nào căn giữa phần tử con theo cả chiều ngang và chiều dọc trong một container?",
    "options": [
      "display: flex; justify-content: center; align-items: center;",
      "float: center; vertical-align: middle;",
      "display: block; text-align: center;",
      "position: static; margin: auto;"
    ],
    "correctIndex": 0,
    "hint": "justify-content căn theo trục chính, align-items căn theo trục phụ.",
    "explanation": "Trên container flex (mặc định hàng ngang), justify-content: center căn giữa theo trục chính (ngang) và align-items: center căn giữa theo trục phụ (dọc); container cần có chiều cao đủ lớn để thấy hiệu ứng. text-align chỉ căn nội dung inline theo chiều ngang, margin: auto không căn dọc cho khối thường, còn float: center không tồn tại."
  },
  {
    "id": "CS12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử có position: absolute; sẽ được định vị so với đối tượng nào?",
    "options": [
      "Phần tử con đầu tiên của nó",
      "Luôn so với góc trên trái của trang",
      "Phần tử anh em đứng ngay trước nó",
      "Tổ tiên gần nhất có position khác static (nếu không có thì so với viewport/trang)"
    ],
    "correctIndex": 3,
    "hint": "Thường đặt cha có position: relative để làm mốc.",
    "explanation": "absolute đưa phần tử ra khỏi luồng bình thường và tính top/left/right/bottom so với tổ tiên gần nhất đã được định vị (relative, absolute, fixed, sticky); nếu không có tổ tiên như vậy thì so với khối chứa ban đầu (trang). Vì vậy thường đặt cha là position: relative để làm mốc."
  },
  {
    "id": "CS12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phát biểu nào về thuộc tính z-index là đúng?",
    "options": [
      "Dùng để đặt độ trong suốt của phần tử",
      "Có tác dụng với mọi phần tử, kể cả khi position là static",
      "Giá trị lớn hơn luôn nằm dưới phần tử có giá trị nhỏ hơn",
      "Chỉ có tác dụng với phần tử đã được định vị (position khác static) hoặc là flex/grid item"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ điều kiện để z-index có hiệu lực.",
    "explanation": "z-index điều khiển thứ tự xếp chồng theo trục z; giá trị lớn hơn nằm trên. Tuy nhiên nó chỉ hiệu lực với phần tử đã được định vị (relative/absolute/fixed/sticky) hoặc là flex/grid item. Với phần tử position: static (mặc định) z-index bị bỏ qua. Độ trong suốt dùng opacity."
  },
  {
    "id": "CS12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với <p id=\"a\" class=\"b\">Xin chào</p> và các quy tắc: p { color: green; } .b { color: blue; } #a { color: red; }, chữ sẽ có màu nào?",
    "options": [
      "Đỏ (red)",
      "Xanh dương (blue)",
      "Không xác định",
      "Xanh lá (green)"
    ],
    "correctIndex": 0,
    "hint": "Độ ưu tiên: id > class > thẻ (element).",
    "explanation": "Độ đặc hiệu (specificity) của bộ chọn id (#a) lớn hơn class (.b), và class lớn hơn bộ chọn thẻ (p). Cả ba cùng áp dụng cho phần tử nên quy tắc #a thắng, chữ màu đỏ, bất kể thứ tự viết. Chỉ khi độ đặc hiệu bằng nhau mới xét quy tắc viết sau cùng, và !important sẽ ghi đè mọi thứ."
  },
  {
    "id": "CS12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "CSS3 - Selector, thuộc tính, Box Model",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quy tắc @media (max-width: 600px) { .menu { display: none; } } sẽ ẩn .menu khi nào?",
    "options": [
      "Chỉ khi in trang ra giấy",
      "Khi chiều rộng viewport không vượt quá 600px",
      "Luôn luôn ẩn trên mọi màn hình",
      "Khi chiều rộng viewport lớn hơn 600px"
    ],
    "correctIndex": 1,
    "hint": "max-width là giới hạn trên của chiều rộng.",
    "explanation": "@media (max-width: 600px) áp dụng khi viewport có chiều rộng tối đa 600px, tức màn hình nhỏ như điện thoại; ở màn hình rộng hơn quy tắc bị bỏ qua nên .menu vẫn hiển thị. Đây là công cụ chính của thiết kế responsive. Phương án 'khi in' sẽ dùng @media print."
  },
  {
    "id": "CS12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "easy",
    "question": "Khai báo const PI = 3.14; rồi thực hiện PI = 3.1416; trong JavaScript sẽ cho kết quả gì?",
    "options": [
      "Báo lỗi TypeError vì không gán lại được biến const",
      "PI nhận giá trị 3.1416",
      "Lỗi cú pháp ngay lúc khai báo",
      "PI vẫn là 3.14 và không báo lỗi"
    ],
    "correctIndex": 0,
    "hint": "const khai báo hằng số tham chiếu.",
    "explanation": "Biến khai báo bằng const không thể gán lại, thao tác PI = 3.1416 sẽ ném TypeError: Assignment to constant variable. Chú ý const chỉ chặn việc gán lại; nếu giá trị là đối tượng hoặc mảng thì vẫn có thể thay đổi nội dung bên trong. Khai báo ban đầu đúng cú pháp nên không có lỗi ở dòng đầu."
  },
  {
    "id": "CS12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "easy",
    "question": "Biểu thức typeof 42 trong JavaScript trả về chuỗi nào?",
    "options": [
      "'float'",
      "'number'",
      "'int'",
      "'integer'"
    ],
    "correctIndex": 1,
    "hint": "JavaScript chỉ có một kiểu số duy nhất cho cả số nguyên và số thực.",
    "explanation": "JavaScript không phân biệt int/float: mọi số đều có kiểu Number nên typeof 42 là 'number' (cũng như typeof 3.14). Các giá trị 'integer', 'float', 'int' không phải kết quả của typeof."
  },
  {
    "id": "CS12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "easy",
    "question": "Sự khác nhau giữa toán tử === và == trong JavaScript là gì?",
    "options": [
      "=== chỉ so sánh kiểu; == chỉ so sánh giá trị",
      "Hai toán tử hoàn toàn giống nhau",
      "=== dùng để gán giá trị",
      "=== so sánh cả giá trị và kiểu; == chuyển kiểu rồi mới so sánh giá trị"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: 5 == '5' là true còn 5 === '5' là false.",
    "explanation": "== (so sánh lỏng) ép kiểu hai vế về cùng kiểu rồi so sánh (5 == '5' là true). === (so sánh chặt) không ép kiểu: khác kiểu thì trả false (5 === '5' là false). Nên ưu tiên === để tránh kết quả khó đoán. Dấu = mới là toán tử gán."
  },
  {
    "id": "CS12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của biểu thức '5' + 3 + 2 trong JavaScript là:",
    "options": [
      "'532'",
      "'55'",
      "'10'",
      "10"
    ],
    "correctIndex": 0,
    "hint": "Phép + gặp chuỗi sẽ nối chuỗi; tính từ trái sang phải.",
    "explanation": "Biểu thức được tính từ trái sang phải: '5' + 3 → vì có chuỗi nên 3 được ép thành chuỗi và nối thành '53'; tiếp theo '53' + 2 → '532'. Kết quả là chuỗi '532'. Nếu viết 3 + 2 + '5' thì 3 + 2 = 5 trước rồi nối được '55'. Phép trừ như '5' - 3 mới ép chuỗi sang số."
  },
  {
    "id": "CS12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn mã for (var i = 0; i < 3; i++) {} console.log(i); in ra giá trị nào?",
    "options": [
      "undefined",
      "3",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 1,
    "hint": "var có phạm vi hàm, không phải phạm vi khối.",
    "explanation": "Biến var chỉ có phạm vi hàm (function scope) nên vẫn truy cập được sau vòng for. Vòng lặp kết thúc khi i = 3 (điều kiện i < 3 sai) nên console.log(i) in 3. Nếu dùng let i thì i chỉ tồn tại trong khối for và dòng console.log sẽ gây ReferenceError."
  },
  {
    "id": "CS12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const f = (a, b) => a * b; thì f(3, 4) trả về:",
    "options": [
      "undefined",
      "7",
      "34",
      "12"
    ],
    "correctIndex": 3,
    "hint": "Hàm mũi tên một biểu thức tự động trả về giá trị biểu thức.",
    "explanation": "Arrow function (a, b) => a * b rút gọn cho function(a, b) { return a * b; }. Khi thân hàm chỉ là một biểu thức (không có dấu {}), giá trị biểu thức được trả về ngầm: 3 * 4 = 12. Kết quả 7 là phép cộng, 34 là nối chuỗi và undefined chỉ xảy ra khi dùng {} mà quên return."
  },
  {
    "id": "CS12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Biểu thức typeof null trong JavaScript trả về:",
    "options": [
      "'null'",
      "'number'",
      "'object'",
      "'undefined'"
    ],
    "correctIndex": 2,
    "hint": "Đây là một lỗi lịch sử nổi tiếng của ngôn ngữ.",
    "explanation": "typeof null trả về 'object' do một lỗi thiết kế từ phiên bản đầu của JavaScript mà không được sửa để giữ tương thích ngược. Muốn kiểm tra null cần dùng x === null. typeof undefined mới trả về 'undefined'."
  },
  {
    "id": "CS12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biểu thức 0.1 + 0.2 === 0.3 trong JavaScript cho kết quả:",
    "options": [
      "NaN",
      "Lỗi cú pháp",
      "false",
      "true"
    ],
    "correctIndex": 2,
    "hint": "Số thực dấu phẩy động nhị phân có sai số khi biểu diễn một số phân số thập phân.",
    "explanation": "JavaScript dùng chuẩn dấu phẩy động IEEE 754 nên 0.1 và 0.2 không biểu diễn chính xác trong hệ nhị phân; tổng thực tế là 0.30000000000000004, khác 0.3, do đó biểu thức là false. Cách so sánh an toàn là Math.abs(a - b) < Number.EPSILON hoặc làm tròn bằng toFixed."
  },
  {
    "id": "CS12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả của hai biểu thức null == undefined và null === undefined lần lượt là:",
    "options": [
      "true và true",
      "true và false",
      "false và true",
      "false và false"
    ],
    "correctIndex": 1,
    "hint": "So sánh lỏng coi null và undefined là bằng nhau, so sánh chặt thì không vì khác kiểu.",
    "explanation": "Theo đặc tả JavaScript, null == undefined là true (hai giá trị này chỉ bằng nhau khi so sánh lỏng và không bằng giá trị nào khác). Với ===, kiểu của null (object) khác kiểu của undefined nên kết quả false. Vì vậy cần cẩn thận khi kiểm tra giá trị rỗng: x == null bắt cả null và undefined."
  },
  {
    "id": "CS12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Biến, kiểu dữ liệu, hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đoạn mã console.log(x); var x = 5; in ra:",
    "options": [
      "ReferenceError",
      "5",
      "null",
      "undefined"
    ],
    "correctIndex": 3,
    "hint": "Khai báo var được 'nâng' lên đầu phạm vi nhưng phép gán thì không.",
    "explanation": "Do hoisting, khai báo var x được nâng lên đầu phạm vi và khởi tạo bằng undefined, còn phép gán x = 5 vẫn nằm ở dòng sau. Vì vậy console.log(x) chạy trước đó in undefined. Nếu dùng let hoặc const, biến nằm trong 'vùng chết tạm thời' và truy cập sớm gây ReferenceError."
  },
  {
    "id": "CS12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "easy",
    "question": "Với const arr = [10, 20, 30]; thì arr[1] có giá trị bao nhiêu?",
    "options": [
      "10",
      "20",
      "undefined",
      "30"
    ],
    "correctIndex": 1,
    "hint": "Chỉ số mảng trong JavaScript bắt đầu từ 0.",
    "explanation": "Chỉ số mảng đếm từ 0: arr[0] = 10, arr[1] = 20, arr[2] = 30. Vì vậy arr[1] = 20. Chọn 10 là nhầm chỉ số bắt đầu từ 1; arr[3] mới là undefined do vượt quá độ dài mảng (length = 3)."
  },
  {
    "id": "CS12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "easy",
    "question": "Phương thức nào lấy phần tử HTML có id là 'btn' trong DOM?",
    "options": [
      "window.id('btn')",
      "document.getElementById('btn')",
      "document.findId('btn')",
      "document.getElement('#btn')"
    ],
    "correctIndex": 1,
    "hint": "Tên phương thức chứa 'ById'.",
    "explanation": "document.getElementById('btn') trả về phần tử có id tương ứng (hoặc null). Có thể dùng document.querySelector('#btn') cho kết quả tương tự (bộ chọn CSS). getElement, findId hay window.id không phải API chuẩn của DOM."
  },
  {
    "id": "CS12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "easy",
    "question": "Hàm nào chuyển một chuỗi JSON thành đối tượng JavaScript?",
    "options": [
      "JSON.stringify()",
      "JSON.toObject()",
      "Object.fromString()",
      "JSON.parse()"
    ],
    "correctIndex": 3,
    "hint": "Parse là phân tích cú pháp chuỗi.",
    "explanation": "JSON.parse(text) phân tích chuỗi JSON hợp lệ thành đối tượng/mảng JavaScript; chiều ngược lại, JSON.stringify(obj) chuyển đối tượng thành chuỗi JSON. JSON.toObject và Object.fromString không tồn tại."
  },
  {
    "id": "CS12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.filter(x => x % 2 === 0) là:",
    "options": [
      "[1, 3, 5]",
      "[2, 4]",
      "[false, true, false, true, false]",
      "[4, 8]"
    ],
    "correctIndex": 1,
    "hint": "filter giữ lại các phần tử mà hàm trả về true.",
    "explanation": "filter duyệt từng phần tử và giữ những phần tử khiến hàm callback trả về true. Điều kiện x % 2 === 0 đúng với 2 và 4 nên kết quả là [2, 4]. [1, 3, 5] là kết quả của điều kiện ngược lại; [false, true, ...] là kết quả sai (đó là mảng khi dùng map)."
  },
  {
    "id": "CS12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.map(x => x * x) là:",
    "options": [
      "[2, 4, 6, 8, 10]",
      "[1, 4, 9, 16, 25]",
      "55",
      "[1, 2, 3, 4, 5]"
    ],
    "correctIndex": 1,
    "hint": "map biến đổi từng phần tử và trả về mảng mới cùng độ dài.",
    "explanation": "map áp dụng hàm cho từng phần tử và trả về mảng mới cùng độ dài: 1², 2², 3², 4², 5² = [1, 4, 9, 16, 25]. [2, 4, 6, 8, 10] là x * 2; 55 là tổng bình phương (kết quả của reduce chứ không phải map)."
  },
  {
    "id": "CS12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.reduce((s, x) => s + x, 0) là:",
    "options": [
      "120",
      "5",
      "15",
      "[1, 3, 6, 10, 15]"
    ],
    "correctIndex": 2,
    "hint": "reduce gộp cả mảng thành một giá trị; 0 là giá trị khởi đầu.",
    "explanation": "reduce tích lũy theo từng bước: s = 0, rồi 0 + 1 = 1, 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10, 10 + 5 = 15; kết quả cuối là một số 15. 120 là tích (nếu dùng phép nhân), còn mảng các tổng dần là kết quả của một thuật toán prefix-sum chứ không phải reduce."
  },
  {
    "id": "CS12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.find(x => x > 3) là:",
    "options": [
      "4",
      "true",
      "[4, 5]",
      "5"
    ],
    "correctIndex": 0,
    "hint": "find trả về phần tử đầu tiên thỏa điều kiện.",
    "explanation": "find trả về phần tử ĐẦU TIÊN thỏa điều kiện và dừng tìm kiếm; ở đây 4 là phần tử đầu tiên lớn hơn 3. [4, 5] là kết quả của filter; 5 là phần tử cuối cùng; nếu không có phần tử nào phù hợp, find trả về undefined."
  },
  {
    "id": "CS12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đoạn mã nào gắn hàm xử lý sự kiện nhấp chuột cho nút có id 'btn' theo cách chuẩn?",
    "options": [
      "document.addEvent('btn', 'click', handler);",
      "document.getElementById('btn').click = handler;",
      "document.getElementById('btn').onclickListener = handler();",
      "document.getElementById('btn').addEventListener('click', handler);"
    ],
    "correctIndex": 3,
    "hint": "Phương thức bắt đầu bằng 'addEvent...' của phần tử.",
    "explanation": "addEventListener('click', handler) đăng ký hàm xử lý và cho phép gắn nhiều trình nghe cho cùng sự kiện; chú ý truyền tham chiếu hàm handler, không gọi handler() ngay. Thuộc tính onclickListener và hàm document.addEvent không tồn tại; gán element.click = handler ghi đè phương thức click() thay vì đăng ký sự kiện."
  },
  {
    "id": "CS12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với const s = [3, 1, 10, 2]; kết quả của s.sort() là:",
    "options": [
      "[10, 3, 2, 1]",
      "[1, 2, 3, 10]",
      "[3, 1, 10, 2]",
      "[1, 10, 2, 3]"
    ],
    "correctIndex": 3,
    "hint": "Mặc định sort() so sánh các phần tử như chuỗi.",
    "explanation": "Khi không có hàm so sánh, sort() chuyển phần tử thành chuỗi và sắp xếp theo thứ tự từ điển: '1' < '10' < '2' < '3', nên được [1, 10, 2, 3]. Để sắp xếp số đúng phải dùng s.sort((a, b) => a - b) cho [1, 2, 3, 10]. Lưu ý sort thay đổi trực tiếp mảng gốc."
  },
  {
    "id": "CS12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "JavaScript - Mảng, đối tượng và DOM",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả của [1, 2, 3].map(x => x * 2).filter(x => x > 2).reduce((a, b) => a + b) là:",
    "options": [
      "6",
      "10",
      "4",
      "12"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện lần lượt: map → filter → reduce.",
    "explanation": "Bước 1 map nhân đôi: [2, 4, 6]. Bước 2 filter giữ phần tử > 2: [4, 6]. Bước 3 reduce cộng các phần tử: 4 + 6 = 10. Kết quả 12 là tổng nếu quên bước filter (2 + 4 + 6); 6 hoặc 4 chỉ là một phần tử còn lại."
  },
  {
    "id": "CS12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Trong RESTful API, phương thức HTTP nào được dùng để lấy (đọc) dữ liệu tài nguyên?",
    "options": [
      "GET",
      "POST",
      "DELETE",
      "PUT"
    ],
    "correctIndex": 0,
    "hint": "Phương thức này không làm thay đổi dữ liệu trên máy chủ.",
    "explanation": "GET dùng để đọc tài nguyên, không làm thay đổi dữ liệu (an toàn và idempotent). POST tạo tài nguyên mới, PUT cập nhật/thay thế, DELETE xóa tài nguyên. Bốn phương thức này tương ứng với các thao tác CRUD (Create, Read, Update, Delete)."
  },
  {
    "id": "CS12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mã trạng thái HTTP 404 có ý nghĩa gì?",
    "options": [
      "Forbidden – bị cấm truy cập",
      "Internal Server Error – lỗi nội bộ máy chủ",
      "Not Found – không tìm thấy tài nguyên yêu cầu",
      "OK – yêu cầu thành công"
    ],
    "correctIndex": 2,
    "hint": "Nhóm 4xx là lỗi từ phía client; 404 là lỗi quen thuộc khi gõ sai URL.",
    "explanation": "404 Not Found cho biết máy chủ không tìm thấy tài nguyên tại URL được yêu cầu. 200 là OK, 500 là lỗi nội bộ máy chủ, còn 403 là Forbidden (đã xác thực nhưng không đủ quyền). Quy ước: 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía máy chủ."
  },
  {
    "id": "CS12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "easy",
    "question": "JSON là viết tắt của cụm từ nào và dùng để làm gì?",
    "options": [
      "JavaScript Online Node – môi trường chạy mã",
      "Joint Server Operation Notation – ngôn ngữ truy vấn",
      "Java Standard Object Network – giao thức mạng",
      "JavaScript Object Notation – định dạng văn bản trao đổi dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Định dạng này có cú pháp giống đối tượng trong JavaScript.",
    "explanation": "JSON (JavaScript Object Notation) là định dạng văn bản nhẹ để trao đổi dữ liệu giữa client và server, cú pháp gồm cặp khóa-giá trị, mảng, chuỗi, số, boolean, null. Không phụ thuộc ngôn ngữ nên hầu hết ngôn ngữ đều có thư viện đọc/ghi JSON. Nó không phải giao thức mạng hay ngôn ngữ truy vấn."
  },
  {
    "id": "CS12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi gửi yêu cầu POST /students để tạo mới một học sinh thành công, mã trạng thái chuẩn thường trả về là:",
    "options": [
      "201 Created",
      "301 Moved Permanently",
      "204 No Content",
      "200 OK"
    ],
    "correctIndex": 0,
    "hint": "Dùng mã riêng cho việc tạo mới tài nguyên.",
    "explanation": "Với REST, việc tạo mới tài nguyên thành công nên trả 201 Created, thường kèm header Location chỉ đến tài nguyên vừa tạo. 200 OK phù hợp cho đọc/cập nhật thành công và trả dữ liệu, 204 No Content khi thành công nhưng không có nội dung trả về (ví dụ DELETE), 301 là chuyển hướng vĩnh viễn."
  },
  {
    "id": "CS12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Sự khác nhau giữa PUT và PATCH trong REST API là gì?",
    "options": [
      "PUT thay thế toàn bộ tài nguyên; PATCH cập nhật một phần",
      "PUT dùng để đọc dữ liệu; PATCH dùng để xóa",
      "Hai phương thức hoàn toàn giống nhau",
      "PUT cập nhật một phần; PATCH thay thế toàn bộ"
    ],
    "correctIndex": 0,
    "hint": "Chữ PATCH gợi ý việc 'vá' một phần.",
    "explanation": "PUT thường gửi toàn bộ biểu diễn mới và thay thế hoàn toàn tài nguyên (các trường không gửi có thể bị mất). PATCH chỉ gửi các trường cần thay đổi nên cập nhật một phần. Đọc dữ liệu là GET và xóa là DELETE nên hai phương án còn lại sai."
  },
  {
    "id": "CS12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Mã 401 Unauthorized và 403 Forbidden khác nhau thế nào?",
    "options": [
      "401 chỉ dùng cho HTTP, 403 chỉ dùng cho HTTPS",
      "401: chưa xác thực hoặc thông tin đăng nhập sai; 403: đã xác thực nhưng không đủ quyền",
      "401: không đủ quyền; 403: chưa đăng nhập",
      "Cả hai đều có nghĩa là máy chủ bị lỗi"
    ],
    "correctIndex": 1,
    "hint": "Một mã liên quan đến 'bạn là ai', mã kia liên quan đến 'bạn được làm gì'.",
    "explanation": "401 nghĩa là yêu cầu thiếu hoặc sai thông tin xác thực (chưa đăng nhập, token hết hạn); 403 nghĩa là máy chủ biết bạn là ai nhưng bạn không được phép truy cập tài nguyên. Cả hai thuộc nhóm lỗi client (4xx), không phải lỗi máy chủ (5xx), và đều dùng được với cả HTTP lẫn HTTPS."
  },
  {
    "id": "CS12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Đoạn mã fetch('/api/hs').then(r => r.json()).then(d => console.log(d)); hoạt động như thế nào?",
    "options": [
      "then thứ hai chạy trước then thứ nhất",
      "fetch trả về Promise; r.json() cũng trả về Promise nên cần then thứ hai để nhận dữ liệu",
      "r.json() trả về chuỗi văn bản thô, không phải Promise",
      "fetch chặn chương trình đến khi có kết quả rồi trả về đối tượng ngay"
    ],
    "correctIndex": 1,
    "hint": "Cả hai bước (nhận phản hồi, đọc nội dung) đều bất đồng bộ.",
    "explanation": "fetch gửi yêu cầu bất đồng bộ và trả về một Promise của đối tượng Response. Phương thức r.json() đọc nội dung phản hồi và phân tích JSON, cũng trả về Promise, nên cần then thứ hai để nhận d. Các then chạy tuần tự theo chuỗi, và fetch không chặn luồng chính. Có thể viết gọn hơn bằng async/await."
  },
  {
    "id": "CS12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên tắc 'stateless' của REST có nghĩa là gì?",
    "options": [
      "Client không bao giờ được gửi dữ liệu",
      "API chỉ có thể trả về mã 200",
      "Máy chủ phải lưu toàn bộ lịch sử yêu cầu của từng client",
      "Mỗi yêu cầu chứa đủ thông tin để xử lý, máy chủ không lưu trạng thái phiên giữa các yêu cầu"
    ],
    "correctIndex": 3,
    "hint": "Token xác thực thường được gửi kèm trong mỗi yêu cầu.",
    "explanation": "REST yêu cầu stateless: máy chủ không giữ ngữ cảnh phiên của client giữa các yêu cầu, mỗi request tự chứa đầy đủ thông tin (ví dụ token trong header Authorization). Điều này giúp dễ mở rộng ngang (bất kỳ server nào cũng xử lý được yêu cầu) và đơn giản hóa phục hồi lỗi."
  },
  {
    "id": "CS12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một API trả về mã trạng thái 429. Điều này cho biết gì?",
    "options": [
      "Not Implemented – máy chủ chưa hỗ trợ",
      "Payment Required – cần thanh toán",
      "Too Many Requests – client gửi quá nhiều yêu cầu trong khoảng thời gian cho phép",
      "Gateway Timeout – cổng kết nối hết thời gian chờ"
    ],
    "correctIndex": 2,
    "hint": "Thường gặp khi bị giới hạn tốc độ (rate limit).",
    "explanation": "429 Too Many Requests báo client vượt quá giới hạn tốc độ (rate limiting) và thường kèm header Retry-After cho biết phải chờ bao lâu. 501 là Not Implemented, 504 là Gateway Timeout, 402 là Payment Required. Cách xử lý: giảm tần suất gọi API hoặc áp dụng cơ chế retry với backoff."
  },
  {
    "id": "CS12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "API RESTful, JSON và AJAX",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phương thức HTTP nào sau đây KHÔNG idempotent (gọi lặp lại nhiều lần có thể tạo thêm tác dụng phụ mới)?",
    "options": [
      "DELETE",
      "POST",
      "PUT",
      "GET"
    ],
    "correctIndex": 1,
    "hint": "Gọi lại phương thức này hai lần có thể tạo ra hai bản ghi.",
    "explanation": "Một phương thức idempotent cho cùng trạng thái cuối khi gọi lặp lại: GET (chỉ đọc), PUT (đặt tài nguyên về cùng một nội dung) và DELETE (xóa rồi gọi lại vẫn là không còn) đều idempotent. POST mỗi lần gọi thường tạo tài nguyên mới (ví dụ hai đơn hàng giống nhau) nên không idempotent."
  },
  {
    "id": "CS12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trí tuệ nhân tạo (AI) được hiểu đúng nhất là gì?",
    "options": [
      "Một loại phần cứng máy tính siêu nhanh",
      "Phần mềm chỉ dùng để chơi game",
      "Hệ điều hành thông minh duy nhất",
      "Lĩnh vực làm cho máy tính thực hiện các tác vụ đòi hỏi trí thông minh của con người"
    ],
    "correctIndex": 3,
    "hint": "AI nhắm tới việc mô phỏng khả năng như học, suy luận, nhận dạng.",
    "explanation": "AI là lĩnh vực của khoa học máy tính nghiên cứu cách làm cho máy móc thực hiện các công việc cần trí tuệ như học tập, suy luận, nhận dạng ảnh/giọng nói, hiểu ngôn ngữ, ra quyết định. AI không giới hạn ở trò chơi, không phải một loại phần cứng và cũng không phải một hệ điều hành cụ thể."
  },
  {
    "id": "CS12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mối quan hệ bao hàm đúng giữa AI, Machine Learning (ML) và Deep Learning (DL) là:",
    "options": [
      "ML ⊂ DL ⊂ AI",
      "AI = ML = DL",
      "DL ⊂ ML ⊂ AI",
      "AI ⊂ ML ⊂ DL"
    ],
    "correctIndex": 2,
    "hint": "Deep Learning là một nhánh con của Machine Learning.",
    "explanation": "AI là lĩnh vực rộng nhất; Machine Learning là tập con của AI, tập trung vào việc máy học từ dữ liệu; Deep Learning là tập con của ML, dùng mạng nơ-ron nhiều tầng. Vì vậy DL ⊂ ML ⊂ AI. Các hệ AI cổ điển dựa trên luật (không học từ dữ liệu) cho thấy AI không đồng nhất với ML."
  },
  {
    "id": "CS12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "NLP (Natural Language Processing) là lĩnh vực nghiên cứu về điều gì?",
    "options": [
      "Nhận dạng đối tượng trong ảnh",
      "Điều khiển robot di chuyển",
      "Giúp máy tính hiểu và sinh ngôn ngữ tự nhiên của con người",
      "Thiết kế mạch điện tử"
    ],
    "correctIndex": 2,
    "hint": "Dịch máy, chatbot và phân tích cảm xúc văn bản là các ứng dụng.",
    "explanation": "NLP là nhánh của AI xử lý ngôn ngữ của con người dạng văn bản hoặc tiếng nói: dịch máy, chatbot, tóm tắt văn bản, phân tích cảm xúc. Nhận dạng đối tượng trong ảnh thuộc thị giác máy tính (Computer Vision); điều khiển robot thuộc robotics; thiết kế mạch thuộc điện tử."
  },
  {
    "id": "CS12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phép thử Turing (Turing Test) do Alan Turing đề xuất nhằm đánh giá điều gì?",
    "options": [
      "Độ chính xác của phép nhân ma trận",
      "Tốc độ xử lý của CPU",
      "Dung lượng bộ nhớ của máy tính",
      "Khả năng máy tính thể hiện hành vi thông minh không thể phân biệt với con người qua đối thoại"
    ],
    "correctIndex": 3,
    "hint": "Một người hỏi đáp qua văn bản với hai đối tượng: một người và một máy.",
    "explanation": "Năm 1950, Alan Turing đề xuất: nếu người đánh giá trò chuyện qua văn bản với một máy và một người mà không phân biệt được ai là máy thì có thể coi máy đó 'thông minh'. Đây là tiêu chí về hành vi, không đo tốc độ CPU, dung lượng bộ nhớ hay độ chính xác tính toán."
  },
  {
    "id": "CS12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mô hình ngôn ngữ lớn (LLM) như GPT được huấn luyện chủ yếu để làm gì?",
    "options": [
      "Điều khiển trực tiếp phần cứng máy in",
      "Lưu trữ cơ sở dữ liệu quan hệ",
      "Nén ảnh JPEG",
      "Dự đoán từ/token tiếp theo dựa trên ngữ cảnh từ lượng văn bản khổng lồ"
    ],
    "correctIndex": 3,
    "hint": "Việc sinh văn bản diễn ra lần lượt từng token.",
    "explanation": "LLM là mạng nơ-ron rất lớn (kiến trúc Transformer) được huấn luyện trên lượng văn bản khổng lồ để dự đoán token tiếp theo; từ đó có khả năng trả lời câu hỏi, viết văn bản, dịch, lập trình. Chúng không dùng để điều khiển máy in, nén ảnh hay thay thế cơ sở dữ liệu."
  },
  {
    "id": "CS12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ứng dụng nào sau đây thuộc lĩnh vực thị giác máy tính (Computer Vision)?",
    "options": [
      "Trợ lý ảo trả lời bằng giọng nói",
      "Dịch văn bản từ tiếng Anh sang tiếng Việt",
      "Nhận diện khuôn mặt để mở khóa điện thoại",
      "Gợi ý bài hát dựa trên lịch sử nghe"
    ],
    "correctIndex": 2,
    "hint": "Dữ liệu đầu vào của lĩnh vực này là ảnh hoặc video.",
    "explanation": "Thị giác máy tính xử lý ảnh/video: nhận diện khuôn mặt, phát hiện vật thể, đọc biển số xe, chẩn đoán ảnh y tế. Dịch văn bản là NLP, trợ lý giọng nói kết hợp nhận dạng tiếng nói và NLP, còn gợi ý bài hát thuộc hệ thống khuyến nghị (recommendation system)."
  },
  {
    "id": "CS12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các hệ thống AI hiện nay như chatbot, nhận diện ảnh, xe tự lái thuộc loại nào?",
    "options": [
      "AI hẹp (Narrow AI) – chỉ giỏi một hoặc vài nhiệm vụ cụ thể",
      "Không thuộc loại AI nào",
      "AI tổng quát (AGI) – thông minh như con người ở mọi lĩnh vực",
      "Siêu trí tuệ nhân tạo (ASI) đã vượt con người"
    ],
    "correctIndex": 0,
    "hint": "AGI vẫn chỉ là mục tiêu nghiên cứu, chưa đạt được.",
    "explanation": "Mọi hệ AI hiện nay đều là AI hẹp (ANI): được thiết kế/huấn luyện cho một số nhiệm vụ nhất định và không tự khái quát sang mọi lĩnh vực như con người. AGI (trí tuệ nhân tạo tổng quát) và ASI (siêu trí tuệ) hiện vẫn mang tính lý thuyết và là đối tượng tranh luận."
  },
  {
    "id": "CS12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hệ thống tuyển dụng AI được huấn luyện trên dữ liệu quá khứ, trong đó phần lớn người được nhận là nam, nên có xu hướng đánh giá thấp hồ sơ nữ. Hiện tượng này gọi là gì?",
    "options": [
      "Thiên kiến dữ liệu (bias) do dữ liệu huấn luyện không công bằng",
      "Hiện tượng hallucination của LLM",
      "Mất tín hiệu mạng khi huấn luyện",
      "Quá khớp (overfitting) do mô hình quá nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Mô hình học lại sự thiên lệch có sẵn trong dữ liệu.",
    "explanation": "Mô hình học các quy luật từ dữ liệu; nếu dữ liệu phản ánh định kiến lịch sử thì mô hình cũng tái tạo và có thể khuếch đại định kiến đó (algorithmic bias). Cách giảm thiểu: kiểm tra và cân bằng dữ liệu, đánh giá công bằng theo từng nhóm, minh bạch quy trình. Đây không phải overfitting, hallucination hay vấn đề mạng."
  },
  {
    "id": "CS12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các mô hình ngôn ngữ lớn, 'hallucination' (ảo giác) là hiện tượng gì?",
    "options": [
      "Mô hình tự xóa dữ liệu huấn luyện",
      "Mô hình bị treo do thiếu bộ nhớ",
      "Mô hình sinh ra thông tin sai nhưng trình bày rất tự tin và hợp lý",
      "Mô hình từ chối trả lời mọi câu hỏi"
    ],
    "correctIndex": 2,
    "hint": "Mô hình có thể bịa ra trích dẫn hoặc số liệu không có thật.",
    "explanation": "LLM tạo văn bản dựa trên xác suất nên có thể bịa ra dữ kiện, trích dẫn hoặc nguồn không tồn tại nhưng văn phong rất thuyết phục. Do đó cần kiểm chứng thông tin quan trọng với nguồn đáng tin cậy, và các kỹ thuật như truy xuất tài liệu (RAG) giúp giảm hiện tượng này. Việc từ chối trả lời hay treo máy không phải hallucination."
  },
  {
    "id": "CS12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Trí tuệ nhân tạo - Khái niệm và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm nổi bật của Deep Learning so với Machine Learning truyền thống là gì?",
    "options": [
      "Chỉ dùng cho dữ liệu dạng bảng nhỏ",
      "Luôn nhanh hơn và dùng ít tài nguyên nhất",
      "Mạng nơ-ron nhiều tầng tự học biểu diễn đặc trưng từ dữ liệu thô",
      "Không cần dữ liệu để huấn luyện"
    ],
    "correctIndex": 2,
    "hint": "Ở ML truyền thống, con người thường phải thiết kế đặc trưng thủ công.",
    "explanation": "Deep Learning dùng mạng nơ-ron nhiều tầng ẩn, tự trích xuất đặc trưng từ dữ liệu thô như điểm ảnh hay âm thanh nên rất hiệu quả với ảnh, tiếng nói, văn bản. Đổi lại nó cần lượng dữ liệu và tài nguyên tính toán (GPU) lớn. Phát biểu 'không cần dữ liệu' hoặc 'ít tài nguyên nhất' là sai."
  },
  {
    "id": "CS12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "easy",
    "question": "Học có giám sát (supervised learning) sử dụng loại dữ liệu huấn luyện nào?",
    "options": [
      "Dữ liệu ngẫu nhiên không liên quan",
      "Dữ liệu đã được gán nhãn (có đầu ra đúng cho mỗi mẫu)",
      "Chỉ có phần thưởng từ môi trường",
      "Dữ liệu hoàn toàn không có nhãn"
    ],
    "correctIndex": 1,
    "hint": "Mô hình học ánh xạ từ đầu vào X sang đầu ra Y đã biết.",
    "explanation": "Trong học có giám sát, mỗi mẫu huấn luyện gồm đầu vào và nhãn đúng (ví dụ ảnh + 'mèo'); mô hình học quy luật để dự đoán nhãn cho dữ liệu mới. Dữ liệu không nhãn là của học không giám sát; học bằng phần thưởng là học tăng cường (reinforcement learning)."
  },
  {
    "id": "CS12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "easy",
    "question": "Bài toán dự đoán giá nhà (một giá trị số liên tục) dựa trên diện tích và vị trí thuộc loại nào?",
    "options": [
      "Phân cụm (Clustering)",
      "Hồi quy (Regression)",
      "Giảm chiều dữ liệu",
      "Phân loại (Classification)"
    ],
    "correctIndex": 1,
    "hint": "Đầu ra là một con số liên tục chứ không phải nhãn rời rạc.",
    "explanation": "Hồi quy dự đoán đại lượng số liên tục như giá nhà, nhiệt độ, doanh thu. Phân loại dự đoán nhãn rời rạc (spam/không spam); phân cụm là học không giám sát để nhóm dữ liệu chưa có nhãn; giảm chiều dữ liệu rút gọn số đặc trưng."
  },
  {
    "id": "CS12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "easy",
    "question": "Bài toán nào sau đây là bài toán phân loại (classification)?",
    "options": [
      "Dự đoán nhiệt độ ngày mai",
      "Xác định email là thư rác hay không phải thư rác",
      "Ước lượng thu nhập theo số năm kinh nghiệm",
      "Dự đoán điểm thi dưới dạng số thực"
    ],
    "correctIndex": 1,
    "hint": "Đầu ra thuộc một tập nhãn hữu hạn.",
    "explanation": "Phân loại gán mẫu vào một trong số các lớp xác định trước, ở đây là hai lớp 'spam' và 'không spam'. Dự đoán nhiệt độ, thu nhập hay điểm thi dưới dạng số thực là các bài toán hồi quy vì đầu ra là giá trị liên tục."
  },
  {
    "id": "CS12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "medium",
    "question": "Thuật toán KNN với K = 3: một điểm mới có 3 láng giềng gần nhất mang nhãn lần lượt A, A, B. Điểm mới được gán nhãn nào?",
    "options": [
      "Cả A và B",
      "B",
      "Không xác định được",
      "A"
    ],
    "correctIndex": 3,
    "hint": "KNN phân loại theo đa số nhãn của K láng giềng.",
    "explanation": "KNN tìm K mẫu huấn luyện gần nhất (theo khoảng cách, thường là Euclid) rồi bỏ phiếu theo đa số. Trong 3 láng giềng có 2 phiếu A và 1 phiếu B nên chọn A. Chọn K lẻ giúp tránh hòa phiếu trong bài toán hai lớp."
  },
  {
    "id": "CS12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình dự đoán đúng 85 trên 100 mẫu kiểm tra. Độ chính xác (accuracy) của mô hình là:",
    "options": [
      "0,85%",
      "15%",
      "85%",
      "100%"
    ],
    "correctIndex": 2,
    "hint": "Accuracy = số dự đoán đúng / tổng số mẫu.",
    "explanation": "Accuracy = (TP + TN) / tổng số mẫu = 85 / 100 = 0,85 = 85%. Tỉ lệ 15% là tỉ lệ lỗi (error rate = 1 − accuracy). 0,85% là viết sai đơn vị, còn 100% chỉ khi mọi dự đoán đều đúng."
  },
  {
    "id": "CS12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình đạt độ chính xác 99% trên tập huấn luyện nhưng chỉ 70% trên tập kiểm tra. Hiện tượng này gọi là gì?",
    "options": [
      "Quá khớp (overfitting)",
      "Mất cân bằng dữ liệu bắt buộc",
      "Mô hình đã tối ưu",
      "Thiếu khớp (underfitting)"
    ],
    "correctIndex": 0,
    "hint": "Mô hình ghi nhớ dữ liệu huấn luyện thay vì học quy luật tổng quát.",
    "explanation": "Khi sai số trên tập huấn luyện rất thấp nhưng trên tập kiểm tra cao hơn nhiều, mô hình đã quá khớp (ghi nhớ cả nhiễu). Cách khắc phục: thêm dữ liệu, giảm độ phức tạp mô hình, dùng regularization/dropout, early stopping. Thiếu khớp là khi mô hình kém cả trên tập huấn luyện."
  },
  {
    "id": "CS12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tập dữ liệu có 1000 mẫu được chia theo tỉ lệ 80% huấn luyện / 20% kiểm tra. Tập kiểm tra có bao nhiêu mẫu?",
    "options": [
      "200",
      "800",
      "100",
      "20"
    ],
    "correctIndex": 0,
    "hint": "Lấy 20% của 1000.",
    "explanation": "Tập kiểm tra = 20% × 1000 = 200 mẫu, tập huấn luyện = 80% × 1000 = 800 mẫu. Tập kiểm tra không được dùng để huấn luyện nhằm đánh giá khách quan khả năng tổng quát hóa của mô hình trên dữ liệu chưa từng thấy."
  },
  {
    "id": "CS12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi xây dựng cây quyết định, tiêu chí nào thường dùng để chọn thuộc tính phân tách tại mỗi nút?",
    "options": [
      "Độ lợi thông tin (Information Gain) dựa trên entropy hoặc chỉ số Gini",
      "Thứ tự cột trong bảng dữ liệu",
      "Giá trị lớn nhất của thuộc tính",
      "Số chữ cái trong tên thuộc tính"
    ],
    "correctIndex": 0,
    "hint": "Thuộc tính tốt là thuộc tính làm giảm tối đa độ 'lẫn lộn' của các nhãn.",
    "explanation": "Cây quyết định chọn thuộc tính làm giảm độ hỗn tạp (impurity) của nhãn nhiều nhất sau khi tách: độ lợi thông tin dựa trên entropy (ID3, C4.5) hoặc giảm chỉ số Gini (CART). Thứ tự cột, độ dài tên hay giá trị lớn nhất không phản ánh khả năng phân biệt các lớp."
  },
  {
    "id": "CS12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tập dữ liệu có 990 mẫu âm tính và 10 mẫu dương tính. Mô hình luôn dự đoán 'âm tính'. Accuracy và recall của lớp dương tính lần lượt là:",
    "options": [
      "1% và 100%",
      "50% và 50%",
      "99% và 0%",
      "99% và 99%"
    ],
    "correctIndex": 2,
    "hint": "Recall của lớp dương = số dương dự đoán đúng / tổng số dương thực sự.",
    "explanation": "Mô hình đúng toàn bộ 990 mẫu âm tính nên accuracy = 990 / 1000 = 99%. Với lớp dương, không bắt được mẫu dương nào nên recall = 0 / 10 = 0%. Đây là ví dụ cho thấy accuracy dễ gây hiểu lầm khi dữ liệu mất cân bằng, cần xem precision, recall hoặc F1."
  },
  {
    "id": "CS12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học có giám sát",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mô hình hồi quy tuyến tính sau huấn luyện có phương trình ŷ = 2x + 1. Dự đoán của mô hình khi x = 5 là:",
    "options": [
      "7",
      "11",
      "12",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Thay x = 5 vào phương trình.",
    "explanation": "Thay số: ŷ = 2 × 5 + 1 = 10 + 1 = 11. Đáp án 10 quên hệ số tự do (bias) 1; 7 là kết quả khi tính 2 + 5; 12 là kết quả nếu nhầm thành 2 × (5 + 1)."
  },
  {
    "id": "CS12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Học không giám sát (unsupervised learning) khác học có giám sát ở điểm nào?",
    "options": [
      "Dữ liệu huấn luyện không có nhãn; mô hình tự tìm cấu trúc trong dữ liệu",
      "Bắt buộc phải có người chấm điểm từng dự đoán",
      "Dữ liệu huấn luyện luôn có nhãn đầy đủ",
      "Chỉ dùng cho dữ liệu hình ảnh"
    ],
    "correctIndex": 0,
    "hint": "Không có đầu ra 'đúng' để so sánh.",
    "explanation": "Học không giám sát làm việc với dữ liệu không nhãn, tìm cấu trúc ẩn như các cụm (clustering) hay giảm chiều (PCA). Ứng dụng: phân khúc khách hàng, phát hiện bất thường. Nó không giới hạn ở ảnh và không cần nhãn hay người chấm từng dự đoán."
  },
  {
    "id": "CS12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Thuật toán K-Means dùng để giải quyết bài toán nào?",
    "options": [
      "Mã hóa dữ liệu",
      "Dự đoán nhãn spam",
      "Dự đoán giá trị liên tục",
      "Phân cụm dữ liệu thành K nhóm"
    ],
    "correctIndex": 3,
    "hint": "K là số cụm cần chia.",
    "explanation": "K-Means là thuật toán phân cụm không giám sát: chọn K tâm cụm, gán mỗi điểm cho tâm gần nhất, cập nhật tâm bằng trung bình các điểm trong cụm và lặp lại đến khi hội tụ. Dự đoán nhãn là phân loại, dự đoán giá trị liên tục là hồi quy, còn mã hóa là bài toán bảo mật."
  },
  {
    "id": "CS12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mạng nơ-ron tích chập (CNN) đặc biệt hiệu quả với loại dữ liệu nào?",
    "options": [
      "Dữ liệu ảnh",
      "Bảng tính nhỏ vài chục dòng",
      "Dữ liệu chuỗi thời gian thuần túy theo thứ tự",
      "Tệp văn bản ASCII không có cấu trúc"
    ],
    "correctIndex": 0,
    "hint": "CNN dùng các bộ lọc (kernel) quét trên ảnh để tìm cạnh, góc, hoa văn.",
    "explanation": "CNN dùng các lớp tích chập để quét ảnh bằng kernel nhỏ, phát hiện đặc trưng cục bộ (cạnh, góc, kết cấu) rồi kết hợp thành đặc trưng phức tạp hơn, nên rất mạnh trong phân loại ảnh, phát hiện vật thể. Dữ liệu chuỗi thường dùng RNN/LSTM/Transformer."
  },
  {
    "id": "CS12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Mạng nơ-ron hồi quy (RNN) phù hợp nhất với dạng dữ liệu nào?",
    "options": [
      "Đồ thị hoàn toàn ngẫu nhiên",
      "Dữ liệu dạng chuỗi như văn bản, tiếng nói, chuỗi thời gian",
      "Dữ liệu bảng không có thứ tự",
      "Ảnh tĩnh độ phân giải cao"
    ],
    "correctIndex": 1,
    "hint": "RNN giữ trạng thái ẩn từ bước trước truyền sang bước sau.",
    "explanation": "RNN có vòng lặp truyền trạng thái ẩn từ bước thời gian trước sang bước sau nên 'nhớ' được thông tin trước đó, thích hợp với dữ liệu tuần tự như văn bản, âm thanh, giá cổ phiếu. Biến thể LSTM và GRU xử lý tốt hơn các phụ thuộc xa. Ảnh tĩnh thường dùng CNN."
  },
  {
    "id": "CS12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong thuật toán Gradient Descent, tham số w được cập nhật theo công thức nào (η là tốc độ học, ∇L là gradient của hàm mất mát)?",
    "options": [
      "w := w − η·∇L",
      "w := η / ∇L",
      "w := w + η·∇L",
      "w := w × ∇L"
    ],
    "correctIndex": 0,
    "hint": "Cần đi ngược hướng gradient để làm giảm hàm mất mát.",
    "explanation": "Gradient chỉ hướng tăng nhanh nhất của hàm mất mát, nên để giảm mất mát ta đi theo hướng ngược lại: w := w − η·∇L, với η kiểm soát độ dài mỗi bước. Công thức dấu cộng sẽ làm mất mát tăng (gradient ascent); phép chia hay nhân không phải quy tắc cập nhật chuẩn."
  },
  {
    "id": "CS12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Học chuyển giao (Transfer Learning) là gì?",
    "options": [
      "Sao chép mã nguồn giữa các dự án",
      "Chuyển dữ liệu từ máy này sang máy khác",
      "Xóa bỏ toàn bộ trọng số rồi huấn luyện lại",
      "Tái sử dụng mô hình đã huấn luyện trên bài toán lớn để tinh chỉnh cho bài toán mới có ít dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: dùng mạng đã học từ ImageNet để nhận diện bệnh qua ảnh y tế.",
    "explanation": "Transfer Learning tận dụng tri thức (trọng số) của mô hình đã huấn luyện sẵn trên tập dữ liệu lớn rồi tinh chỉnh (fine-tune) cho nhiệm vụ mới, giúp tiết kiệm dữ liệu, thời gian và tài nguyên tính toán. Việc chuyển dữ liệu hay sao chép mã không phải học chuyển giao."
  },
  {
    "id": "CS12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hàm kích hoạt ReLU được định nghĩa là f(x) = max(0, x). Giá trị f(−3) + f(5) bằng:",
    "options": [
      "0",
      "8",
      "2",
      "5"
    ],
    "correctIndex": 3,
    "hint": "ReLU đưa mọi giá trị âm về 0 và giữ nguyên giá trị dương.",
    "explanation": "f(−3) = max(0, −3) = 0 và f(5) = max(0, 5) = 5, tổng bằng 5. Kết quả 2 là −3 + 5 (khi quên áp dụng ReLU); 8 là |−3| + 5 (nhầm với giá trị tuyệt đối); 0 là khi nhầm cả hai giá trị đều bị loại."
  },
  {
    "id": "CS12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một trọng số w = 4, tốc độ học η = 0,1, gradient tại w là 5. Sau một bước Gradient Descent, w mới là:",
    "options": [
      "3,5",
      "−1",
      "0,5",
      "4,5"
    ],
    "correctIndex": 0,
    "hint": "w mới = w − η × gradient.",
    "explanation": "w mới = 4 − 0,1 × 5 = 4 − 0,5 = 3,5. 4,5 là kết quả nếu cộng thay vì trừ; −1 là kết quả nếu quên nhân η (4 − 5); 0,5 chỉ là tích η × gradient."
  },
  {
    "id": "CS12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi huấn luyện, nếu chọn tốc độ học (learning rate) quá lớn thì điều gì thường xảy ra?",
    "options": [
      "Mô hình tự động giảm số tham số",
      "Mô hình hội tụ nhanh và luôn đến cực trị toàn cục",
      "Dữ liệu huấn luyện bị xóa",
      "Mất mát dao động hoặc tăng, mô hình có thể không hội tụ"
    ],
    "correctIndex": 3,
    "hint": "Bước nhảy quá dài có thể vượt qua điểm cực tiểu.",
    "explanation": "Với learning rate quá lớn, các bước cập nhật vượt qua điểm cực tiểu, hàm mất mát dao động hoặc thậm chí phân kỳ. Với learning rate quá nhỏ thì hội tụ rất chậm hoặc kẹt ở cực tiểu cục bộ. Cần chọn giá trị phù hợp hoặc dùng lịch giảm dần learning rate."
  },
  {
    "id": "CS12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Machine Learning - Học không giám sát & DL",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một nơ-ron có đầu vào x = (1, 2), trọng số w = (0,5; −1), độ lệch b = 1 và hàm kích hoạt ReLU. Đầu ra của nơ-ron là:",
    "options": [
      "−0,5",
      "0,5",
      "0",
      "1,5"
    ],
    "correctIndex": 2,
    "hint": "Tính z = w·x + b trước, sau đó áp dụng ReLU.",
    "explanation": "z = 0,5 × 1 + (−1) × 2 + 1 = 0,5 − 2 + 1 = −0,5. ReLU(−0,5) = max(0, −0,5) = 0. Vì vậy đầu ra bằng 0. Nếu quên hàm kích hoạt sẽ chọn nhầm −0,5; 0,5 và 1,5 là kết quả khi tính sai dấu hoặc bỏ qua trọng số âm."
  },
  {
    "id": "CS12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "SPA (Single Page Application) là loại ứng dụng web có đặc điểm nào?",
    "options": [
      "Chỉ chạy offline, không cần trình duyệt",
      "Mỗi thao tác đều tải lại hoàn toàn trang mới từ máy chủ",
      "Chỉ gồm một dòng HTML duy nhất",
      "Tải một trang HTML, sau đó cập nhật nội dung bằng JavaScript mà không tải lại toàn trang"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: Gmail, các ứng dụng React/Vue.",
    "explanation": "SPA chỉ tải HTML một lần, sau đó JavaScript (React, Vue, Angular) gọi API và cập nhật giao diện động, tạo trải nghiệm mượt như ứng dụng desktop. Nhược điểm: tải ban đầu nặng và cần chú ý SEO. Việc tải lại toàn trang cho mỗi thao tác là đặc trưng của ứng dụng web nhiều trang truyền thống."
  },
  {
    "id": "CS12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "CORS (Cross-Origin Resource Sharing) là gì?",
    "options": [
      "Giao thức gửi email",
      "Thuật toán nén ảnh",
      "Cơ chế của trình duyệt kiểm soát việc trang web gọi tài nguyên từ một nguồn (origin) khác",
      "Một loại cơ sở dữ liệu NoSQL"
    ],
    "correctIndex": 2,
    "hint": "Origin gồm giao thức, tên miền và cổng.",
    "explanation": "Do chính sách same-origin, trình duyệt mặc định chặn mã JavaScript đọc phản hồi từ origin khác. CORS cho phép máy chủ khai báo các origin được phép bằng header như Access-Control-Allow-Origin. Đây không phải cơ sở dữ liệu, thuật toán nén hay giao thức email."
  },
  {
    "id": "CS12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "AI tạo sinh (Generative AI) khác với AI phân loại ở điểm nào?",
    "options": [
      "Chỉ phân cụm dữ liệu",
      "Tạo ra nội dung mới như văn bản, hình ảnh, âm thanh",
      "Chỉ gán nhãn cho dữ liệu có sẵn",
      "Chỉ xóa dữ liệu trùng lặp"
    ],
    "correctIndex": 1,
    "hint": "ChatGPT, mô hình sinh ảnh là các ví dụ.",
    "explanation": "AI tạo sinh học phân bố của dữ liệu để sinh nội dung mới (văn bản, ảnh, nhạc, mã nguồn) thay vì chỉ gán nhãn như mô hình phân loại. Các mô hình tiêu biểu gồm LLM (Transformer), mô hình khuếch tán (diffusion), GAN."
  },
  {
    "id": "CS12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ma trận nhầm lẫn của một bộ phân loại nhị phân có TP = 40, FP = 10, FN = 5, TN = 45. Độ chính xác (accuracy) là:",
    "options": [
      "80%",
      "90%",
      "88,9%",
      "85%"
    ],
    "correctIndex": 3,
    "hint": "Accuracy = (TP + TN) / tổng.",
    "explanation": "Tổng số mẫu = 40 + 10 + 5 + 45 = 100. Accuracy = (TP + TN) / 100 = (40 + 45) / 100 = 85%. 80% là precision (40 / 50) và 88,9% là recall (40 / 45); đó là các chỉ số khác với accuracy."
  },
  {
    "id": "CS12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với TP = 40, FP = 10, FN = 5, TN = 45, độ chính xác dự đoán dương (precision) là:",
    "options": [
      "0,8",
      "0,5",
      "0,85",
      "0,89"
    ],
    "correctIndex": 0,
    "hint": "Precision = TP / (TP + FP).",
    "explanation": "Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0,8: trong số mẫu mô hình báo là dương thì 80% thực sự dương. 0,89 là recall (40 / 45), 0,85 là accuracy, còn 0,5 không ứng với chỉ số nào ở đây."
  },
  {
    "id": "CS12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với TP = 40, FP = 10, FN = 5, TN = 45, độ bao phủ (recall) làm tròn đến hàng phần trăm là:",
    "options": [
      "85%",
      "88,9%",
      "50%",
      "80%"
    ],
    "correctIndex": 1,
    "hint": "Recall = TP / (TP + FN).",
    "explanation": "Recall = TP / (TP + FN) = 40 / (40 + 5) = 40 / 45 ≈ 0,889 = 88,9%: trong số mẫu thực sự dương, mô hình tìm ra 88,9%. 80% là precision, 85% là accuracy. Recall quan trọng khi bỏ sót mẫu dương gây hậu quả nặng, chẳng hạn chẩn đoán bệnh."
  },
  {
    "id": "CS12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào đúng về các framework web phổ biến?",
    "options": [
      "React và Vue là thư viện/framework giao diện JavaScript; Django là framework backend Python",
      "Cả ba đều là hệ điều hành",
      "Cả ba đều là hệ quản trị cơ sở dữ liệu",
      "Django là framework giao diện JavaScript; React là framework backend Python"
    ],
    "correctIndex": 0,
    "hint": "Frontend chạy trên trình duyệt, backend chạy trên máy chủ.",
    "explanation": "React và Vue giúp xây dựng giao diện phía client bằng JavaScript, còn Django (Python) là framework phía máy chủ, cung cấp ORM, định tuyến, xác thực. Phương án đảo vai trò hoặc cho rằng đó là DBMS/hệ điều hành đều sai. Các framework này thường kết hợp với nhau qua REST API."
  },
  {
    "id": "CS12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một mô hình có precision = 0,8 và recall = 0,5. Điểm F1 (trung bình điều hòa) gần nhất với giá trị nào?",
    "options": [
      "0,65",
      "0,80",
      "0,40",
      "0,62"
    ],
    "correctIndex": 3,
    "hint": "F1 = 2 × P × R / (P + R).",
    "explanation": "F1 = 2 × 0,8 × 0,5 / (0,8 + 0,5) = 0,8 / 1,3 ≈ 0,615 ≈ 0,62. 0,65 là trung bình cộng (không phải điều hòa), 0,40 là tích P × R, còn 0,80 chỉ là precision. F1 thấp hơn trung bình cộng vì trung bình điều hòa phạt mạnh khi một chỉ số thấp."
  },
  {
    "id": "CS12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trang web chạy ở http://localhost:3000 gọi fetch tới https://api.example.com/data nhưng trình duyệt báo lỗi CORS. Cách khắc phục đúng là gì?",
    "options": [
      "Tắt kết nối Internet trên máy khách",
      "Cấu hình máy chủ API trả về header Access-Control-Allow-Origin cho origin được phép",
      "Đổi tên tệp HTML",
      "Đổi phương thức GET thành DELETE"
    ],
    "correctIndex": 1,
    "hint": "Máy chủ là bên quyết định origin nào được phép đọc phản hồi.",
    "explanation": "Hai origin khác nhau (khác giao thức, tên miền, cổng) nên trình duyệt chặn nếu phản hồi không có header CORS phù hợp. Máy chủ API cần gửi Access-Control-Allow-Origin chứa origin của trang (hoặc * khi phù hợp), và xử lý yêu cầu preflight OPTIONS nếu cần. Các phương án còn lại không thay đổi chính sách same-origin."
  },
  {
    "id": "CS12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3 - Web và AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "API /api/hs trả về JSON [{\"ten\":\"An\",\"diem\":9},{\"ten\":\"Binh\",\"diem\":7},{\"ten\":\"Chi\",\"diem\":8},{\"ten\":\"Dung\",\"diem\":6},{\"ten\":\"Em\",\"diem\":10}]. Đoạn mã fetch('/api/hs').then(r => r.json()).then(d => d.filter(x => x.diem >= 8).length) cho giá trị cuối cùng là:",
    "options": [
      "2",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Đếm các học sinh có điểm từ 8 trở lên.",
    "explanation": "Sau r.json(), d là mảng 5 đối tượng. filter giữ các phần tử có diem >= 8: An (9), Chi (8), Em (10) tức 3 phần tử, nên length = 3. Binh (7) và Dung (6) bị loại. Chọn 2 nếu nhầm điều kiện > 8, chọn 4 hoặc 5 nếu bỏ qua điều kiện lọc."
  },
  {
    "id": "CS12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mô hình thác nước (Waterfall) phát triển phần mềm có đặc điểm nào?",
    "options": [
      "Các giai đoạn lặp lại xen kẽ theo từng tuần",
      "Không có giai đoạn kiểm thử",
      "Các giai đoạn thực hiện tuần tự: yêu cầu → thiết kế → cài đặt → kiểm thử → bảo trì",
      "Khách hàng tham gia hằng ngày"
    ],
    "correctIndex": 2,
    "hint": "Hoàn thành giai đoạn này mới chuyển sang giai đoạn tiếp theo.",
    "explanation": "Waterfall chia dự án thành các giai đoạn nối tiếp: phân tích yêu cầu, thiết kế, cài đặt, kiểm thử, triển khai/bảo trì, mỗi giai đoạn phải xong mới sang giai đoạn sau. Ưu điểm: rõ ràng, dễ quản lý khi yêu cầu ổn định; nhược điểm: khó thay đổi yêu cầu giữa chừng. Việc lặp theo chu kỳ ngắn và cộng tác thường xuyên là đặc trưng của Agile."
  },
  {
    "id": "CS12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba vai trò chính trong Scrum là:",
    "options": [
      "Product Owner, Scrum Master, Development Team",
      "Client, Server, Proxy",
      "Project Manager, Tester, Designer",
      "Admin, User, Guest"
    ],
    "correctIndex": 0,
    "hint": "Một vai trò giữ Product Backlog, một vai trò hỗ trợ đội tuân thủ Scrum.",
    "explanation": "Scrum có ba vai trò: Product Owner (chịu trách nhiệm giá trị sản phẩm và Product Backlog), Scrum Master (hỗ trợ đội, loại bỏ trở ngại, bảo đảm quy trình Scrum) và Development Team (tự tổ chức để làm ra sản phẩm). Các bộ ba khác không thuộc khung Scrum."
  },
  {
    "id": "CS12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một Sprint trong Scrum thường kéo dài bao lâu?",
    "options": [
      "Không giới hạn, kết thúc khi xong",
      "Từ 1 đến 4 tuần, thời gian cố định",
      "6 đến 12 tháng",
      "Một vài giờ"
    ],
    "correctIndex": 1,
    "hint": "Sprint là khoảng thời gian ngắn, cố định (time-box).",
    "explanation": "Sprint là chu kỳ phát triển có thời lượng cố định (time-box), tối đa một tháng; phổ biến là 1-2 tuần. Kết thúc Sprint đội phải tạo ra một phần tăng sản phẩm có thể sử dụng (increment). Thời lượng 6-12 tháng là chu kỳ của các mô hình truyền thống, và Sprint không thể kéo dài vô hạn."
  },
  {
    "id": "CS12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mẫu viết User Story chuẩn trong Agile là:",
    "options": [
      "Tạo bảng CSDL gồm 5 cột",
      "Tuần sau hoàn thành giao diện",
      "Là một <vai trò>, tôi muốn <chức năng>, để <lợi ích>",
      "Hệ thống phải dùng ngôn ngữ Java phiên bản 17"
    ],
    "correctIndex": 2,
    "hint": "Ai – muốn gì – để làm gì.",
    "explanation": "User Story mô tả yêu cầu theo góc nhìn người dùng: 'Là một [vai trò], tôi muốn [chức năng] để [lợi ích]', ví dụ 'Là học sinh, tôi muốn xem điểm của mình để biết kết quả học tập'. Các phương án còn lại là ràng buộc công nghệ, lịch biểu hoặc nhiệm vụ kỹ thuật chứ không phải User Story."
  },
  {
    "id": "CS12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giới hạn WIP (Work In Progress) trên bảng Kanban có tác dụng gì?",
    "options": [
      "Giới hạn độ dài tên thẻ công việc",
      "Tăng số công việc làm dở lên tối đa",
      "Giới hạn số công việc đang làm cùng lúc để giảm nghẽn và tập trung hoàn thành",
      "Giới hạn số lượng thành viên trong đội"
    ],
    "correctIndex": 2,
    "hint": "Làm ít việc cùng lúc thì mỗi việc xong nhanh hơn.",
    "explanation": "Kanban hiển thị công việc theo các cột như To Do, In Progress, Done. Giới hạn WIP (ví dụ tối đa 3 thẻ ở In Progress) buộc đội hoàn thành việc đang làm trước khi nhận thêm, từ đó phát hiện điểm nghẽn, rút ngắn thời gian hoàn thành và tránh đa nhiệm quá mức."
  },
  {
    "id": "CS12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "application",
    "difficulty": "medium",
    "question": "CI/CD trong phát triển phần mềm có nghĩa là gì?",
    "options": [
      "Kiểm thử cuối cùng rồi mới tích hợp",
      "Thiết kế đồ họa và lập trình",
      "Tích hợp liên tục (Continuous Integration) và chuyển giao/triển khai liên tục (Continuous Delivery/Deployment)",
      "Quản lý cơ sở dữ liệu và mạng"
    ],
    "correctIndex": 2,
    "hint": "Mã nguồn được tự động build, kiểm thử và triển khai mỗi khi có thay đổi.",
    "explanation": "CI: lập trình viên thường xuyên hợp nhất mã vào nhánh chính và hệ thống tự động build, chạy kiểm thử để phát hiện lỗi sớm. CD: tự động đóng gói và đưa sản phẩm lên môi trường thử nghiệm/sản xuất theo quy trình (delivery cần phê duyệt thủ công, deployment hoàn toàn tự động). Công cụ phổ biến: GitHub Actions, GitLab CI, Jenkins."
  },
  {
    "id": "CS12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong Scrum, ai chịu trách nhiệm quản lý và sắp xếp thứ tự ưu tiên Product Backlog?",
    "options": [
      "Tester",
      "Product Owner",
      "Scrum Master",
      "Khách hàng cuối trực tiếp"
    ],
    "correctIndex": 1,
    "hint": "Người đại diện tiếng nói của khách hàng và tối đa hóa giá trị sản phẩm.",
    "explanation": "Product Owner sở hữu Product Backlog: thêm, bỏ, mô tả, sắp xếp thứ tự ưu tiên các mục dựa trên giá trị kinh doanh. Scrum Master không quản lý nội dung backlog mà bảo đảm quy trình và gỡ trở ngại cho đội; khách hàng đóng góp ý kiến thông qua Product Owner."
  },
  {
    "id": "CS12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "application",
    "difficulty": "hard",
    "question": "Daily Scrum (họp đứng hằng ngày) có đặc điểm nào đúng?",
    "options": [
      "Kéo dài 4 giờ để đánh giá toàn bộ dự án",
      "Chỉ Product Owner phát biểu",
      "Giới hạn khoảng 15 phút để đội đồng bộ tiến độ và trở ngại",
      "Chỉ họp một lần ở cuối Sprint"
    ],
    "correctIndex": 2,
    "hint": "Cuộc họp ngắn, thường đứng, tập trung vào kế hoạch 24 giờ tới.",
    "explanation": "Daily Scrum là sự kiện time-box 15 phút mỗi ngày làm việc để Development Team đồng bộ: hôm qua đã làm gì, hôm nay làm gì, đang gặp trở ngại gì. Họp một lần cuối Sprint là Sprint Review/Retrospective, cuộc họp dài 4 giờ cho cả dự án không phải Daily Scrum, và nó không chỉ dành riêng cho Product Owner."
  },
  {
    "id": "CS12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "application",
    "difficulty": "hard",
    "question": "Ba Sprint gần nhất của một đội hoàn thành lần lượt 20, 25 và 30 story point. Velocity trung bình dùng để dự báo Sprint tiếp theo là:",
    "options": [
      "25 story point",
      "75 story point",
      "20 story point",
      "30 story point"
    ],
    "correctIndex": 0,
    "hint": "Tính trung bình cộng của ba giá trị.",
    "explanation": "Velocity trung bình = (20 + 25 + 30) / 3 = 75 / 3 = 25 story point mỗi Sprint. 75 là tổng ba Sprint, 30 là giá trị cao nhất (lạc quan), 20 là giá trị thấp nhất (bi quan). Dùng trung bình giúp ước lượng thực tế hơn khi lập kế hoạch."
  },
  {
    "id": "CS12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy trình phát triển phần mềm - Agile/Scrum",
    "category": "application",
    "difficulty": "hard",
    "question": "Một Sprint dài 10 ngày có tổng 80 story point. Theo đường lý tưởng (giảm đều), cuối ngày thứ 5 còn lại bao nhiêu story point?",
    "options": [
      "50",
      "60",
      "30",
      "40"
    ],
    "correctIndex": 3,
    "hint": "Mỗi ngày giảm 80 / 10 story point.",
    "explanation": "Tốc độ giảm lý tưởng = 80 / 10 = 8 story point mỗi ngày. Sau 5 ngày đã hoàn thành 5 × 8 = 40, còn lại 80 − 40 = 40 story point. Burndown chart so sánh đường lý tưởng với đường thực tế để phát hiện sớm Sprint bị chậm tiến độ."
  },
  {
    "id": "CS12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "easy",
    "question": "Kiểm thử đơn vị (unit test) kiểm tra đối tượng nào?",
    "options": [
      "Từng hàm hoặc lớp nhỏ riêng lẻ trong mã nguồn",
      "Giao diện đồ họa dưới góc nhìn người dùng cuối",
      "Toàn bộ hệ thống trên môi trường thật",
      "Hiệu năng khi có hàng triệu người truy cập"
    ],
    "correctIndex": 0,
    "hint": "Đơn vị nhỏ nhất có thể kiểm thử độc lập.",
    "explanation": "Unit test kiểm tra từng đơn vị mã nhỏ nhất như hàm hoặc phương thức một cách độc lập, thường do lập trình viên viết và chạy tự động (ví dụ JUnit, pytest, Jest). Kiểm thử toàn hệ thống là system test, kiểm thử trên giao diện từ góc nhìn người dùng là UI/acceptance test, còn tải lớn là kiểm thử hiệu năng (load test)."
  },
  {
    "id": "CS12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "easy",
    "question": "Kiểm thử hộp đen (black-box testing) có đặc điểm nào?",
    "options": [
      "Chỉ kiểm tra cấu trúc cơ sở dữ liệu",
      "Kiểm thử bằng cách đọc từng dòng mã nguồn",
      "Kiểm thử dựa trên đầu vào và đầu ra mong đợi, không cần biết mã nguồn bên trong",
      "Chỉ do lập trình viên viết mã thực hiện"
    ],
    "correctIndex": 2,
    "hint": "Người kiểm thử xem phần mềm như một chiếc hộp đóng kín.",
    "explanation": "Hộp đen tập trung vào chức năng: cung cấp đầu vào và đối chiếu đầu ra với yêu cầu mà không cần biết cài đặt bên trong. Nếu kiểm tra dựa trên cấu trúc mã (nhánh, vòng lặp) thì là hộp trắng (white-box). Black-box thường do tester hoặc người dùng thực hiện chứ không đòi hỏi biết mã."
  },
  {
    "id": "CS12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "easy",
    "question": "Vòng đời cơ bản của một lỗi (bug) theo thứ tự là:",
    "options": [
      "New → Assigned → Fixed → Retest → Closed",
      "Closed → New → Fixed → Assigned → Retest",
      "Retest → Assigned → New → Closed → Fixed",
      "Fixed → New → Closed → Assigned"
    ],
    "correctIndex": 0,
    "hint": "Lỗi được phát hiện, giao người sửa, sửa xong, kiểm tra lại rồi đóng.",
    "explanation": "Một lỗi được tạo mới (New), giao cho lập trình viên (Assigned), sau khi sửa chuyển Fixed, tester kiểm thử lại (Retest) và nếu đạt thì đóng (Closed); nếu chưa đạt thì mở lại (Reopen). Các thứ tự khác vô lý vì không thể đóng hoặc kiểm tra lại trước khi lỗi được phát hiện và sửa."
  },
  {
    "id": "CS12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử hộp trắng (white-box testing) dựa trên điều gì?",
    "options": [
      "Cấu trúc và logic bên trong của mã nguồn, ví dụ phủ các nhánh if/else",
      "Chỉ yêu cầu của khách hàng",
      "Tốc độ mạng của người dùng",
      "Giao diện màu sắc của phần mềm"
    ],
    "correctIndex": 0,
    "hint": "Người kiểm thử biết rõ mã nguồn bên trong.",
    "explanation": "Hộp trắng thiết kế ca kiểm thử dựa trên mã nguồn: phủ câu lệnh, phủ nhánh, phủ đường đi, nhằm đảm bảo mọi nhánh logic đều được thực thi. Ngược lại, hộp đen chỉ dựa trên yêu cầu và đầu vào/đầu ra. Giao diện màu sắc và tốc độ mạng không phải cơ sở của hộp trắng."
  },
  {
    "id": "CS12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "medium",
    "question": "Chu trình của phát triển hướng kiểm thử (TDD) là:",
    "options": [
      "Viết toàn bộ mã trước rồi mới viết test sau cùng",
      "Red (viết test thất bại) → Green (viết mã cho test qua) → Refactor (tối ưu mã)",
      "Green → Red → Refactor",
      "Refactor → Red → Green"
    ],
    "correctIndex": 1,
    "hint": "Test được viết trước khi viết mã chức năng.",
    "explanation": "TDD lặp lại ba bước: Red - viết test cho chức năng chưa có nên test thất bại; Green - viết lượng mã tối thiểu để test đạt; Refactor - dọn dẹp, cải thiện mã mà vẫn giữ test đạt. Cách viết toàn bộ mã trước rồi mới kiểm thử không phải TDD."
  },
  {
    "id": "CS12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử tích hợp (integration test) nhằm mục đích gì?",
    "options": [
      "Kiểm tra sự phối hợp giữa các module hoặc thành phần khi ghép lại",
      "Kiểm tra màu sắc giao diện",
      "Kiểm tra bản quyền phần mềm",
      "Kiểm tra từng dòng lệnh đơn lẻ"
    ],
    "correctIndex": 0,
    "hint": "Các module chạy tốt riêng lẻ chưa chắc chạy đúng khi kết hợp.",
    "explanation": "Integration test kiểm tra giao tiếp và luồng dữ liệu giữa các module (ví dụ giao diện gọi API, API ghi vào CSDL) để phát hiện lỗi giao tiếp mà unit test không thấy được. Nó nằm giữa unit test và system test trong tháp kiểm thử."
  },
  {
    "id": "CS12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử hồi quy (regression testing) được thực hiện khi nào và để làm gì?",
    "options": [
      "Trước khi có yêu cầu để dự đoán lỗi tương lai",
      "Chỉ khi phần mềm ngừng được sử dụng",
      "Chỉ để kiểm tra tốc độ mạng",
      "Sau khi sửa lỗi hoặc thêm tính năng, để chắc chắn chức năng cũ không bị hỏng"
    ],
    "correctIndex": 3,
    "hint": "Thay đổi mã có thể vô tình làm hỏng phần đã chạy tốt.",
    "explanation": "Mỗi thay đổi (sửa lỗi, nâng cấp) có nguy cơ gây lỗi ở những phần trước đó vẫn đúng. Kiểm thử hồi quy chạy lại bộ test hiện có để xác nhận không xuất hiện lỗi mới, và thường được tự động hóa trong quy trình CI."
  },
  {
    "id": "CS12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trường nhập tuổi chấp nhận giá trị từ 18 đến 60. Bộ giá trị kiểm thử theo phân tích giá trị biên (boundary value analysis) cơ bản nhất là:",
    "options": [
      "10, 30, 50, 70",
      "0, 18, 60, 100",
      "18, 19, 59, 60 chỉ trong miền hợp lệ",
      "17, 18, 60, 61"
    ],
    "correctIndex": 3,
    "hint": "Kiểm thử ngay tại và sát hai bên mỗi biên.",
    "explanation": "BVA kiểm thử các giá trị tại biên và sát ngay ngoài biên vì lỗi thường xảy ra ở đó (sai dấu < thay vì <=). Với miền [18, 60]: 17 (ngay dưới), 18 (biên dưới), 60 (biên trên), 61 (ngay trên). Các giá trị giữa miền hoặc xa biên (10, 30, 100) ít có khả năng phát hiện lỗi biên."
  },
  {
    "id": "CS12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ô nhập điểm chỉ chấp nhận số từ 0 đến 10. Theo kỹ thuật phân vùng tương đương, cần tối thiểu bao nhiêu lớp tương đương và mỗi lớp lấy một ca kiểm thử đại diện?",
    "options": [
      "3 lớp: nhỏ hơn 0, từ 0 đến 10, lớn hơn 10",
      "1 lớp duy nhất",
      "2 lớp: chỉ số chẵn và số lẻ",
      "11 lớp, mỗi số nguyên một lớp"
    ],
    "correctIndex": 0,
    "hint": "Một lớp hợp lệ và các lớp không hợp lệ ở hai phía.",
    "explanation": "Miền hợp lệ [0, 10] tạo 1 lớp hợp lệ; các giá trị ngoài miền chia thành hai lớp không hợp lệ: nhỏ hơn 0 và lớn hơn 10, vậy có 3 lớp. Chọn một giá trị đại diện cho mỗi lớp (ví dụ −5, 5, 15) vì mọi giá trị trong cùng lớp được kỳ vọng hành xử giống nhau, nhờ đó giảm số ca kiểm thử."
  },
  {
    "id": "CS12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử và đảm bảo chất lượng phần mềm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Theo mô hình tháp kiểm thử (test pyramid), loại kiểm thử nào nên có số lượng nhiều nhất?",
    "options": [
      "Unit test",
      "Kiểm thử thủ công toàn hệ thống",
      "Kiểm thử chấp nhận của người dùng",
      "Kiểm thử đầu-cuối (end-to-end/UI)"
    ],
    "correctIndex": 0,
    "hint": "Loại này nhanh, rẻ và ổn định nhất.",
    "explanation": "Tháp kiểm thử khuyến nghị nhiều unit test ở đáy (chạy nhanh, rẻ, dễ xác định lỗi), ít hơn integration test ở giữa và rất ít kiểm thử đầu-cuối/UI ở đỉnh (chậm, mong manh, tốn kém). Dựa nhiều vào test UI thủ công làm vòng phản hồi chậm và khó tự động hóa."
  },
  {
    "id": "CS12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Tấn công XSS (Cross-Site Scripting) là gì?",
    "options": [
      "Chèn mã script độc hại vào trang web để chạy trên trình duyệt của người dùng khác",
      "Gửi quá nhiều yêu cầu để làm sập máy chủ",
      "Giả mạo địa chỉ MAC",
      "Chèn câu lệnh SQL vào ô nhập để lấy dữ liệu"
    ],
    "correctIndex": 0,
    "hint": "Mã độc thường là JavaScript lấy cookie hoặc chuyển hướng người dùng.",
    "explanation": "XSS xảy ra khi ứng dụng hiển thị dữ liệu người dùng nhập mà không mã hóa/lọc, cho phép kẻ tấn công chèn JavaScript chạy trong trình duyệt nạn nhân (đánh cắp cookie phiên, giả mạo giao diện). Chèn SQL là SQL Injection, làm sập máy chủ là DoS/DDoS và giả mạo MAC là MAC spoofing."
  },
  {
    "id": "CS12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "easy",
    "question": "SQL Injection là tấn công nhằm vào đối tượng nào?",
    "options": [
      "Bộ vi xử lý",
      "Cáp mạng vật lý",
      "Màn hình hiển thị của máy tính",
      "Ứng dụng ghép chuỗi dữ liệu nhập vào câu lệnh SQL không an toàn"
    ],
    "correctIndex": 3,
    "hint": "Kẻ tấn công nhập mã SQL vào ô nhập liệu như tên đăng nhập.",
    "explanation": "SQL Injection khai thác ứng dụng xây dựng câu lệnh SQL bằng cách nối trực tiếp chuỗi do người dùng nhập, cho phép thay đổi ý nghĩa truy vấn (vượt qua đăng nhập, đọc hoặc xóa dữ liệu). Mục tiêu là cơ sở dữ liệu thông qua ứng dụng, không phải phần cứng như cáp, màn hình hay CPU."
  },
  {
    "id": "CS12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "easy",
    "question": "HTTPS bảo vệ người dùng khỏi nguy cơ nào chủ yếu?",
    "options": [
      "Việc máy chủ hết dung lượng đĩa",
      "Bị nghe lén hoặc sửa dữ liệu trên đường truyền (MitM)",
      "Mọi lỗi lập trình trong ứng dụng web",
      "Virus trên máy tính người dùng"
    ],
    "correctIndex": 1,
    "hint": "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ.",
    "explanation": "HTTPS dùng TLS để mã hóa và xác thực kênh truyền, ngăn kẻ ở giữa đọc hoặc sửa dữ liệu (Man-in-the-Middle). Nó không vá lỗi trong mã ứng dụng (XSS, SQLi vẫn xảy ra), không diệt virus trên máy người dùng và không liên quan dung lượng ổ đĩa máy chủ."
  },
  {
    "id": "CS12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Biện pháp hiệu quả nhất để phòng chống SQL Injection là gì?",
    "options": [
      "Giấu thông báo lỗi bằng cách đổi màu chữ",
      "Giới hạn độ dài ô nhập ở 3 ký tự",
      "Dùng câu lệnh tham số hóa (prepared statement) thay vì nối chuỗi",
      "Dùng tên bảng viết hoa toàn bộ"
    ],
    "correctIndex": 2,
    "hint": "Dữ liệu người dùng được truyền như tham số, không phải một phần câu lệnh SQL.",
    "explanation": "Prepared statement (câu lệnh tham số hóa) tách riêng cấu trúc câu lệnh SQL và dữ liệu, nên dữ liệu người dùng như ' OR '1'='1 chỉ được coi là một giá trị chuỗi, không thể thay đổi logic truy vấn. Nên kết hợp thêm xác thực đầu vào và nguyên tắc phân quyền tối thiểu. Đổi màu chữ, giới hạn độ dài hay viết hoa tên bảng không ngăn được tấn công."
  },
  {
    "id": "CS12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tấn công CSRF (Cross-Site Request Forgery) hoạt động như thế nào?",
    "options": [
      "Nghe lén gói tin trên Wi-Fi công cộng",
      "Phá mật khẩu bằng cách thử mọi tổ hợp",
      "Làm tràn bộ nhớ đệm của máy chủ",
      "Lừa người dùng đang đăng nhập gửi yêu cầu ngoài ý muốn tới một trang tin cậy"
    ],
    "correctIndex": 3,
    "hint": "Trình duyệt tự động gửi kèm cookie phiên của nạn nhân.",
    "explanation": "CSRF lợi dụng việc trình duyệt tự gửi cookie phiên kèm yêu cầu tới trang đã đăng nhập: kẻ tấn công dụ nạn nhân nhấp liên kết hoặc mở trang độc hại để thực hiện hành động (chuyển tiền, đổi email) ngoài ý muốn. Biện pháp: token chống CSRF, cookie SameSite, yêu cầu xác nhận. Các phương án còn lại là brute force, MitM/nghe lén và tràn bộ nhớ."
  },
  {
    "id": "CS12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một JSON Web Token (JWT) gồm ba phần được ngăn cách bằng dấu chấm theo thứ tự nào?",
    "options": [
      "Signature.Header.Payload",
      "Key.Secret.Password",
      "Header.Payload.Signature",
      "Payload.Header.Key"
    ],
    "correctIndex": 2,
    "hint": "Phần cuối dùng để xác minh tính toàn vẹn.",
    "explanation": "JWT gồm Header (thuật toán, loại token), Payload (các claim như id người dùng, thời hạn) và Signature (chữ ký tạo từ header, payload và khóa bí mật), cách nhau bằng dấu chấm. Hai phần đầu chỉ mã hóa base64url chứ không bí mật, nên không được đặt thông tin nhạy cảm trong payload."
  },
  {
    "id": "CS12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Biện pháp nào giúp phòng chống XSS hiệu quả?",
    "options": [
      "Dùng cổng mạng khác cho trang web",
      "Nén tất cả ảnh của trang",
      "Tăng cỡ chữ của trang web",
      "Mã hóa (escape) dữ liệu người dùng khi xuất ra HTML và dùng Content Security Policy"
    ],
    "correctIndex": 3,
    "hint": "Ngăn trình duyệt hiểu dữ liệu người dùng là mã script.",
    "explanation": "Cần mã hóa các ký tự đặc biệt (<, >, &, \") khi xuất dữ liệu người dùng ra HTML để trình duyệt hiển thị như văn bản chứ không thực thi như mã; Content Security Policy (CSP) bổ sung thêm lớp bảo vệ bằng cách giới hạn nguồn script được chạy. Đổi cỡ chữ, cổng hay nén ảnh không ảnh hưởng đến lỗ hổng."
  },
  {
    "id": "CS12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong danh sách OWASP Top 10 (phiên bản 2021), rủi ro đứng đầu là gì?",
    "options": [
      "Injection",
      "Cryptographic Failures",
      "Insecure Design",
      "Broken Access Control (kiểm soát truy cập bị hỏng)"
    ],
    "correctIndex": 3,
    "hint": "Người dùng truy cập được tài nguyên mà họ không có quyền.",
    "explanation": "OWASP Top 10 năm 2021 xếp hạng nhất là A01: Broken Access Control, tức người dùng làm được việc ngoài quyền hạn (xem hồ sơ người khác, vào trang quản trị). Injection (gồm SQLi, XSS) xếp thứ 3, Cryptographic Failures thứ 2 và Insecure Design thứ 4. Bản 2017 từng xếp Injection đứng đầu nên dễ nhầm."
  },
  {
    "id": "CS12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách lưu mật khẩu người dùng nào sau đây an toàn nhất?",
    "options": [
      "Mã hóa đối xứng bằng một khóa chung rồi lưu",
      "Băm bằng thuật toán chậm có muối như bcrypt hoặc Argon2",
      "Lưu nguyên văn trong cơ sở dữ liệu",
      "Băm bằng MD5 không muối"
    ],
    "correctIndex": 1,
    "hint": "Không thể đảo ngược và chống tấn công bảng cầu vồng (rainbow table).",
    "explanation": "Mật khẩu nên được băm một chiều với muối (salt) ngẫu nhiên riêng cho từng người dùng và dùng hàm băm chậm như bcrypt, scrypt hoặc Argon2 để chống dò mật khẩu. Lưu nguyên văn là tuyệt đối tránh; mã hóa đối xứng có thể bị giải mã nếu lộ khóa; MD5 không muối quá nhanh và dễ bị tra bảng cầu vồng."
  },
  {
    "id": "CS12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo mật ứng dụng web",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ứng dụng dựng truy vấn: SELECT * FROM users WHERE name='<tên>' AND pass='<mật khẩu>'. Kẻ tấn công nhập tên là admin'-- (với -- là chú thích SQL). Truy vấn thực tế sẽ có hiệu ứng gì?",
    "options": [
      "Mật khẩu của admin bị xóa khỏi CSDL",
      "Phần kiểm tra mật khẩu bị biến thành chú thích nên đăng nhập được admin mà không cần mật khẩu",
      "Toàn bộ bảng users bị xóa",
      "Truy vấn báo lỗi và luôn bị từ chối"
    ],
    "correctIndex": 1,
    "hint": "Dấu nháy đơn đóng chuỗi sớm, -- biến phần còn lại thành chú thích.",
    "explanation": "Câu truy vấn sau khi nối là SELECT * FROM users WHERE name='admin'--' AND pass='...'. Dấu nháy đơn đóng chuỗi tên, còn -- bắt đầu chú thích nên điều kiện AND pass=... bị bỏ qua; truy vấn chỉ kiểm tra name='admin' và trả về tài khoản admin. Đây là lý do cần dùng prepared statement. (Với MySQL, sau -- cần có khoảng trắng.) Lệnh này không tự xóa dữ liệu."
  },
  {
    "id": "CS12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mô hình dịch vụ điện toán đám mây nào cung cấp sẵn các ứng dụng hoàn chỉnh qua trình duyệt cho người dùng cuối (như Google Docs, Gmail, Microsoft 365)?",
    "options": [
      "PaaS (Platform as a Service)",
      "SaaS (Software as a Service)",
      "IaaS (Infrastructure as a Service)",
      "DaaS (Desktop only)"
    ],
    "correctIndex": 1,
    "hint": "Người dùng chỉ việc sử dụng phần mềm mà không cần quản lý hạ tầng hay mã nguồn.",
    "explanation": "SaaS (Phần mềm như một dịch vụ) cho phép người dùng truy cập trực tiếp ứng dụng chạy trên hạ tầng đám mây qua Internet."
  },
  {
    "id": "CS12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dịch vụ cho thuê hạ tầng phần cứng ảo hóa gồm máy chủ ảo (VM), lưu trữ và mạng như AWS EC2, Google Compute Engine thuộc mô hình nào?",
    "options": [
      "SaaS (Software as a Service)",
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "FaaS (Function only)"
    ],
    "correctIndex": 2,
    "hint": "Infrastructure = Hạ tầng.",
    "explanation": "IaaS cung cấp tài nguyên tính toán cơ bản (máy ảo, ổ đĩa, mạng), người dùng tự cài hệ điều hành và ứng dụng."
  },
  {
    "id": "CS12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình PaaS (Platform as a Service) như Heroku hay Google App Engine mang lại lợi ích chính gì cho lập trình viên?",
    "options": [
      "Không hỗ trợ kết nối cơ sở dữ liệu",
      "Bắt buộc lập trình viên phải tự mua máy chủ vật lý đặt tại nhà",
      "Chỉ dùng để soạn thảo văn bản hành chính",
      "Cung cấp sẵn môi trường chạy, hệ điều hành và công cụ triển khai để lập trình viên chỉ tập trung viết mã ứng dụng"
    ],
    "correctIndex": 3,
    "hint": "Platform = Nền tảng phát triển và triển khai ứng dụng.",
    "explanation": "PaaS quản lý phần hạ tầng và runtime, giúp đội ngũ phát triển triển khai phần mềm nhanh chóng."
  },
  {
    "id": "CS12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình triển khai đám mây nào kết hợp giữa đám mây riêng (Private Cloud) cho dữ liệu nhạy cảm và đám mây công cộng (Public Cloud) để mở rộng tài nguyên linh hoạt?",
    "options": [
      "Community Cloud",
      "Hybrid Cloud (Đám mây lai)",
      "Peer-to-Peer Cloud",
      "On-premise only"
    ],
    "correctIndex": 1,
    "hint": "Hybrid = Lai ghép giữa hai mô hình.",
    "explanation": "Hybrid Cloud cho phép doanh nghiệp giữ dữ liệu mật ở hạ tầng riêng nhưng vẫn tận dụng khả năng mở rộng của Public Cloud."
  },
  {
    "id": "CS12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khả năng 'tự động co giãn tài nguyên theo lưu lượng truy cập thực tế' trong điện toán đám mây được gọi là gì?",
    "options": [
      "Static allocation",
      "Deadlock",
      "Elasticity / Auto-scaling",
      "Hardcoding"
    ],
    "correctIndex": 2,
    "hint": "Tăng máy chủ khi cao điểm và giảm khi thấp điểm để tối ưu chi phí.",
    "explanation": "Elasticity (tính co giãn) giúp hệ thống đáp ứng tải đột biến mà không lãng phí tài nguyên lúc nhàn rỗi."
  },
  {
    "id": "CS12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiến trúc Serverless (như AWS Lambda, Cloud Functions) hoạt động theo cơ chế nào?",
    "options": [
      "Người dùng phải tự cấu hình từng thanh RAM vật lý",
      "Máy chủ luôn chạy 100% công suất kể cả khi không có yêu cầu",
      "Ứng dụng chạy hoàn toàn không cần máy chủ vật lý nào trên thế giới",
      "Nhà cung cấp tự quản lý máy chủ, mã nguồn chỉ chạy theo sự kiện kích hoạt và tính phí theo thời gian thực thi thực tế"
    ],
    "correctIndex": 3,
    "hint": "Function-as-a-Service (FaaS) thực thi theo sự kiện (event-driven).",
    "explanation": "Serverless vẫn chạy trên máy chủ của nhà cung cấp nhưng lập trình viên không phải quản trị server."
  },
  {
    "id": "CS12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong mô hình 'Trách nhiệm chung' (Shared Responsibility Model) trên đám mây công cộng, khách hàng luôn phải tự chịu trách nhiệm về:",
    "options": [
      "Bảo vệ an ninh vật lý của tòa nhà trung tâm dữ liệu nhà cung cấp",
      "Bảo mật dữ liệu của mình, quản lý quyền truy cập tài khoản (IAM) và cấu hình ứng dụng",
      "Sửa chữa hệ thống điều hòa làm mát trung tâm dữ liệu",
      "Thay thế cáp quang dưới đáy biển"
    ],
    "correctIndex": 1,
    "hint": "Nhà cung cấp bảo mật 'CỦA đám mây' (of the cloud), khách hàng bảo mật 'TRÊN đám mây' (in the cloud).",
    "explanation": "Dù dùng đám mây, khách hàng vẫn phải quản lý mật khẩu, phân quyền và mã hóa dữ liệu của mình."
  },
  {
    "id": "CS12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Rủi ro 'Vendor Lock-in' khi sử dụng dịch vụ điện toán đám mây là gì?",
    "options": [
      "Sự phụ thuộc chặt chẽ vào một nhà cung cấp đám mây cụ thể khiến việc chuyển đổi sang nhà cung cấp khác rất tốn kém và khó khăn",
      "Lỗi không kết nối được Wi-Fi",
      "Việc mất mật khẩu khóa màn hình máy tính cá nhân",
      "Ổ cứng bị đầy bộ nhớ đệm"
    ],
    "correctIndex": 0,
    "hint": "Sử dụng các dịch vụ độc quyền khó tương thích chéo.",
    "explanation": "Dùng công nghệ chuẩn mở như Docker/Kubernetes giúp giảm thiểu rủi ro Vendor Lock-in."
  },
  {
    "id": "CS12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lợi thế tài chính nổi bật nhất của điện toán đám mây so với đầu tư phòng máy chủ truyền thống (On-premise) là:",
    "options": [
      "Chuyển từ chi phí đầu tư ban đầu lớn (CapEx) sang chi phí vận hành trả theo mức sử dụng (OpEx / Pay-as-you-go)",
      "Bắt buộc mua đứt phần cứng 10 năm",
      "Hoàn toàn miễn phí cho mọi doanh nghiệp lớn",
      "Không cần trả tiền điện và Internet"
    ],
    "correctIndex": 0,
    "hint": "Pay-as-you-go: dùng bao nhiêu trả bấy nhiêu.",
    "explanation": "Mô hình trả phí theo lưu lượng giúp các công ty khởi nghiệp tiếp cận hạ tầng mạnh với chi phí ban đầu thấp."
  },
  {
    "id": "CS12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Điện toán đám mây (Cloud Computing)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sắp xếp các mô hình dịch vụ đám mây theo thứ tự mức độ người dùng phải tự quản lý GIẢM DẦN (từ quản lý nhiều nhất đến ít nhất):",
    "options": [
      "PaaS → IaaS → SaaS → On-premise",
      "SaaS → PaaS → IaaS → On-premise",
      "On-premise → IaaS → PaaS → SaaS",
      "IaaS → On-premise → SaaS → PaaS"
    ],
    "correctIndex": 2,
    "hint": "On-premise tự lo toàn bộ từ phần cứng đến phần mềm; SaaS chỉ việc dùng phần mềm.",
    "explanation": "Thứ tự giảm dần trách nhiệm quản trị kỹ thuật của người dùng là: On-premise > IaaS > PaaS > SaaS."
  },
  {
    "id": "CS12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thiết bị mạng nào hoạt động ở tầng Mạng (Network Layer - tầng 3 OSI) để định tuyến gói tin giữa các mạng khác nhau dựa trên địa chỉ IP?",
    "options": [
      "Router (Bộ định tuyến)",
      "Hub",
      "Switch tầng 2",
      "Repeater"
    ],
    "correctIndex": 0,
    "hint": "Định tuyến = Routing.",
    "explanation": "Router sử dụng bảng định tuyến và địa chỉ IP để chuyển tiếp gói tin liên mạng."
  },
  {
    "id": "CS12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giao thức nào chịu trách nhiệm phân giải tên miền dễ nhớ (như vnexpress.net) thành địa chỉ IP tương ứng?",
    "options": [
      "FTP",
      "DHCP",
      "SMTP",
      "DNS (Domain Name System)"
    ],
    "correctIndex": 3,
    "hint": "Hệ thống phân giải tên miền.",
    "explanation": "DNS đóng vai trò như danh bạ của Internet, ánh xạ tên miền sang địa chỉ IP."
  },
  {
    "id": "CS12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong CSDL quan hệ, câu lệnh SQL nào dùng để lọc các nhóm dữ liệu sau khi đã gom nhóm bằng GROUP BY?",
    "options": [
      "ORDER BY",
      "HAVING",
      "WHERE",
      "DISTINCT"
    ],
    "correctIndex": 1,
    "hint": "WHERE lọc từng dòng trước khi gom nhóm; điều kiện trên hàm tổng hợp (COUNT, SUM) dùng HAVING.",
    "explanation": "Mệnh đề HAVING lọc kết quả trên các nhóm được tạo bởi GROUP BY."
  },
  {
    "id": "CS12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính chất 'Atomicity' (Tính nguyên tử) trong ACID của giao dịch CSDL có nghĩa là:",
    "options": [
      "Các giao dịch chạy tuần tự từng giờ",
      "Mỗi bảng chỉ được có 1 cột",
      "Toàn bộ các thao tác trong giao dịch phải thành công hết, hoặc nếu có lỗi thì hủy bỏ toàn bộ (rollback) về trạng thái ban đầu",
      "Dữ liệu phải được lưu trên đĩa SSD"
    ],
    "correctIndex": 2,
    "hint": "'All or nothing' – tất cả hoặc không có gì.",
    "explanation": "Ví dụ chuyển khoản ngân hàng: trừ tiền tài khoản A và cộng tiền tài khoản B phải cùng thành công hoặc cùng hủy."
  },
  {
    "id": "CS12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giao thức DHCP (Dynamic Host Configuration Protocol) dùng để làm gì trong mạng LAN?",
    "options": [
      "Chặn toàn bộ lưu lượng truy cập web",
      "Mã hóa mật khẩu người dùng",
      "Truyền tải tệp tin đa phương tiện",
      "Tự động cấp phát địa chỉ IP, Subnet Mask, Default Gateway và DNS cho các thiết bị mới kết nối"
    ],
    "correctIndex": 3,
    "hint": "Dynamic = Động (cấp phát IP động tự động).",
    "explanation": "DHCP giúp quản trị viên không phải cấu hình IP thủ công cho từng máy tính, điện thoại."
  },
  {
    "id": "CS12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong SQL, phép kết hợp bảng nào trả về tất cả các bản ghi của bảng bên trái và các bản ghi khớp từ bảng bên phải (nếu không khớp thì trả về NULL)?",
    "options": [
      "CROSS JOIN",
      "LEFT JOIN",
      "RIGHT JOIN",
      "INNER JOIN"
    ],
    "correctIndex": 1,
    "hint": "Giữ toàn bộ dữ liệu bảng bên trái (Left).",
    "explanation": "LEFT JOIN bảo toàn mọi dòng của bảng trái dù bảng phải không có dữ liệu tương ứng."
  },
  {
    "id": "CS12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để phòng chống tấn công SQL Injection hiệu quả nhất ở tầng ứng dụng kết nối CSDL, lập trình viên cần:",
    "options": [
      "Lưu mật khẩu dạng văn bản thuần (plaintext)",
      "Sử dụng Prepared Statements / Parameterized Queries (truy vấn tham số hóa) thay vì nối chuỗi trực tiếp",
      "Chỉ dùng giao thức HTTP thay cho HTTPS",
      "Ẩn tên bảng bằng chữ viết hoa"
    ],
    "correctIndex": 1,
    "hint": "Tách biệt phần câu lệnh SQL và phần dữ liệu đầu vào của người dùng.",
    "explanation": "Parameterized Queries đảm bảo dữ liệu nhập vào không bao giờ bị biên dịch thành mã lệnh SQL."
  },
  {
    "id": "CS12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khóa ngoại (FOREIGN KEY) trong mô hình CSDL quan hệ dùng để đảm bảo tính chất nào?",
    "options": [
      "Tính toàn vẹn tham chiếu (Referential Integrity) giữa các bảng liên kết với nhau",
      "Cho phép chèn giá trị trùng lặp vào khóa chính",
      "Tự động xóa toàn bộ bảng khi khởi động lại",
      "Tăng tốc độ giải mã HTTPS"
    ],
    "correctIndex": 0,
    "hint": "Giá trị khóa ngoại phải tồn tại ở khóa chính bảng tham chiếu (hoặc NULL).",
    "explanation": "Khóa ngoại ngăn chặn dữ liệu 'mồ côi' (ví dụ đơn hàng trỏ đến mã khách hàng không tồn tại)."
  },
  {
    "id": "CS12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sự khác biệt chính giữa giao thức TCP và UDP ở tầng Giao vận (Transport Layer) là:",
    "options": [
      "UDP chậm hơn TCP rất nhiều",
      "Cả hai hoạt động ở tầng Vật lý",
      "TCP hướng kết nối, đảm bảo truyền tin cậy đúng thứ tự; còn UDP không kết nối, truyền nhanh hơn nhưng không đảm bảo độ tin cậy",
      "TCP dùng cho phát trực tiếp video không cần kiểm tra lỗi, UDP dùng cho truyền tệp tin ngân hàng"
    ],
    "correctIndex": 2,
    "hint": "TCP bắt tay 3 bước (3-way handshake); UDP phù hợp streaming, game online, DNS.",
    "explanation": "TCP ưu tiên độ chính xác toàn vẹn dữ liệu; UDP ưu tiên tốc độ và độ trễ thấp."
  },
  {
    "id": "CS12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 1 - Mạng & CSDL",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một mạng con sử dụng mặt nạ mạng (Subnet Mask) là 255.255.255.0 (/24) có tối đa bao nhiêu địa chỉ IP khả dụng để gán cho thiết bị (host)?",
    "options": [
      "256 địa chỉ",
      "255 địa chỉ",
      "254 địa chỉ",
      "128 địa chỉ"
    ],
    "correctIndex": 2,
    "hint": "2^8 - 2 = 256 - 2 (trừ địa chỉ mạng .0 và địa chỉ quảng bá .255).",
    "explanation": "Với 8 bit phần host, có 2⁸ - 2 = 254 địa chỉ IP hợp lệ cho máy trạm."
  },
  {
    "id": "CS12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong HTML5, thẻ nào có ngữ nghĩa (semantic tag) dùng để bao bọc phần nội dung điều hướng (menu liên kết) chính của trang web?",
    "options": [
      "<div>",
      "<span>",
      "<footer>",
      "<nav>"
    ],
    "correctIndex": 3,
    "hint": "Viết tắt của 'navigation'.",
    "explanation": "Thẻ `<nav>` xác định khu vực chứa các liên kết điều hướng giúp trình đọc màn hình và SEO hiểu rõ cấu trúc trang."
  },
  {
    "id": "CS12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thuộc tính CSS nào dùng để biến một phần tử cha thành Flexbox container giúp căn chỉnh các phần tử con linh hoạt?",
    "options": [
      "position: absolute;",
      "overflow: hidden;",
      "display: flex;",
      "float: left;"
    ],
    "correctIndex": 2,
    "hint": "Flexbox layout.",
    "explanation": "`display: flex;` kích hoạt mô hình bố cục Flexbox cho phần tử."
  },
  {
    "id": "CS12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong mô hình học máy (Machine Learning), bài toán dự đoán giá nhà (một giá trị số liên tục) dựa trên diện tích và vị trí thuộc loại nào?",
    "options": [
      "Hồi quy (Regression) – Học có giám sát",
      "Phân lớp nhị phân (Binary Classification)",
      "Phân cụm (Clustering) – Học không giám sát",
      "Học tăng cường (Reinforcement Learning)"
    ],
    "correctIndex": 0,
    "hint": "Đầu ra là số thực liên tục, có dữ liệu gán nhãn sẵn.",
    "explanation": "Dự đoán giá trị liên tục từ dữ liệu có nhãn là bài toán Hồi quy (Regression)."
  },
  {
    "id": "CS12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong RESTful API, phương thức HTTP nào thường được dùng để TẠO MỚI một tài nguyên trên máy chủ?",
    "options": [
      "DELETE",
      "HEAD",
      "POST",
      "GET"
    ],
    "correctIndex": 2,
    "hint": "GET = đọc, POST = tạo mới, PUT/PATCH = cập nhật, DELETE = xóa.",
    "explanation": "Phương thức POST gửi dữ liệu mới lên server để tạo bản ghi mới."
  },
  {
    "id": "CS12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mã trạng thái HTTP '404 Not Found' có ý nghĩa gì?",
    "options": [
      "Người dùng chưa đăng nhập (401)",
      "Máy chủ bị quá tải hoặc lỗi nội bộ 500",
      "Yêu cầu thành công và trả về dữ liệu",
      "Máy chủ không tìm thấy tài nguyên hoặc đường dẫn URL được yêu cầu"
    ],
    "correctIndex": 3,
    "hint": "Nhóm mã 4xx là lỗi từ phía yêu cầu của Client.",
    "explanation": "404 báo hiệu đường dẫn tài nguyên yêu cầu không tồn tại trên máy chủ."
  },
  {
    "id": "CS12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hiện tượng 'Overfitting' (Quá khớp) trong huấn luyện mô hình AI xảy ra khi nào?",
    "options": [
      "Mô hình học quá ít nên đoán sai cả trên tập train",
      "Tập dữ liệu bị xóa sạch trước khi chạy",
      "Mô hình đạt độ chính xác rất cao trên tập huấn luyện (train) nhưng dự đoán kém trên dữ liệu mới (test)",
      "Mô hình đạt độ chính xác cao trên cả tập train và tập test"
    ],
    "correctIndex": 2,
    "hint": "Mô hình 'học vẹt' cả nhiễu trong dữ liệu huấn luyện nên mất khả năng tổng quát hóa.",
    "explanation": "Overfitting làm giảm khả năng dự đoán thực tế; khắc phục bằng tăng dữ liệu, regularization hoặc dropout."
  },
  {
    "id": "CS12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong JavaScript, câu lệnh `document.querySelector('.btn-submit')` thực hiện công việc gì?",
    "options": [
      "Xóa phần tử có class 'btn-submit' khỏi DOM",
      "Tạo mới một nút bấm trên màn hình",
      "Trả về tất cả các phần tử có id là 'btn-submit'",
      "Trả về phần tử HTML ĐẦU TIÊN trong tài liệu có class là 'btn-submit'"
    ],
    "correctIndex": 3,
    "hint": "Dấu chấm `.` là CSS selector cho class; `querySelector` chỉ lấy phần tử đầu tiên khớp.",
    "explanation": "Muốn lấy tất cả các phần tử khớp cần dùng `querySelectorAll`."
  },
  {
    "id": "CS12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Lỗ hổng bảo mật web XSS (Cross-Site Scripting) xảy ra khi kẻ tấn công thực hiện hành vi nào?",
    "options": [
      "Chèn mã JavaScript độc hại vào trang web để mã này chạy trên trình duyệt của người dùng khác",
      "Đoán mật khẩu Wi-Fi bằng từ điển",
      "Gửi hàng triệu gói tin làm nghẽn băng thông (DDoS)",
      "Rút dây cáp mạng của máy chủ"
    ],
    "correctIndex": 0,
    "hint": "Kẻ tấn công lợi dụng việc trang web không lọc/mã hóa ký tự HTML đầu vào.",
    "explanation": "XSS có thể đánh cắp cookie phiên đăng nhập; phòng chống bằng escape output và Content Security Policy (CSP)."
  },
  {
    "id": "CS12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong học sâu (Deep Learning), mạng nơ-ron tích chập (CNN - Convolutional Neural Network) được thiết kế tối ưu nhất cho bài toán nào?",
    "options": [
      "Định tuyến gói tin trong Router",
      "Quản lý giao dịch bảng tính kế toán",
      "Xử lý và nhận dạng hình ảnh, thị giác máy tính (Computer Vision)",
      "Nén tệp tin văn bản thuần"
    ],
    "correctIndex": 2,
    "hint": "CNN dùng các bộ lọc tích chập trích xuất đặc trưng không gian của ảnh.",
    "explanation": "CNN là kiến trúc nền tảng cho phân loại ảnh, phát hiện vật thể và nhận diện khuôn mặt."
  },
  {
    "id": "CS12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề số 2 - Web & AI",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi chia tập dữ liệu thành 3 phần Train / Validation / Test, vai trò của tập Validation là gì?",
    "options": [
      "Dùng làm trọng số ban đầu của mạng nơ-ron",
      "Dùng để tinh chỉnh siêu tham số (hyperparameters) và lựa chọn mô hình tốt nhất trong quá trình huấn luyện",
      "Không dùng vào việc gì",
      "Dùng để báo cáo kết quả đánh giá cuối cùng sau khi chốt mô hình"
    ],
    "correctIndex": 1,
    "hint": "Tránh làm lộ thông tin của tập Test trong quá trình tối ưu mô hình.",
    "explanation": "Validation giúp điều chỉnh tham số và phát hiện sớm Overfitting trước khi kiểm tra độc lập trên tập Test."
  },
  {
    "id": "CS12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong quy trình phát triển phần mềm Agile/Scrum, một chu kỳ làm việc ngắn (thường 1–4 tuần) để tạo ra phần sản phẩm hoàn chỉnh có thể chuyển giao được gọi là gì?",
    "options": [
      "Firewall",
      "Bug",
      "Waterfall",
      "Sprint"
    ],
    "correctIndex": 3,
    "hint": "Thuật ngữ đặc trưng của khung làm việc Scrum.",
    "explanation": "Mỗi Sprint kết thúc bằng một phiên bản tăng trưởng sản phẩm có thể kiểm thử và đánh giá."
  },
  {
    "id": "CS12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Lệnh Git nào dùng để đẩy các commit từ nhánh cục bộ (local) lên kho lưu trữ từ xa (remote repository như GitHub)?",
    "options": [
      "git clone",
      "git init",
      "git push",
      "git pull"
    ],
    "correctIndex": 2,
    "hint": "Push = đẩy lên; Pull = kéo về.",
    "explanation": "`git push` đồng bộ các commit mới từ máy cá nhân lên remote repository."
  },
  {
    "id": "CS12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong kiểm thử phần mềm, loại kiểm thử nào tập trung vào kiểm tra từng hàm, phương thức hoặc mô-đun nhỏ nhất một cách độc lập?",
    "options": [
      "Unit Test (Kiểm thử đơn vị)",
      "Acceptance Test",
      "System Test",
      "Stress Test"
    ],
    "correctIndex": 0,
    "hint": "Unit = Đơn vị nhỏ nhất của mã nguồn.",
    "explanation": "Unit Test thường do chính lập trình viên viết để đảm bảo từng hàm chạy đúng logic."
  },
  {
    "id": "CS12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Độ phức tạp thời gian của thuật toán tìm kiếm nhị phân (Binary Search) trên một mảng đã sắp xếp gồm n phần tử là:",
    "options": [
      "O(n²)",
      "O(1)",
      "O(n)",
      "O(log n)"
    ],
    "correctIndex": 3,
    "hint": "Mỗi bước chia đôi không gian tìm kiếm.",
    "explanation": "Tìm kiếm nhị phân có độ phức tạp O(log₂ n), nhanh hơn rất nhiều so với tìm kiếm tuần tự O(n)."
  },
  {
    "id": "CS12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giao thức HTTPS sử dụng lớp mã hóa TLS/SSL nhằm đảm bảo hai yếu tố bảo mật nào trên đường truyền?",
    "options": [
      "Tính bí mật (mã hóa dữ liệu chống nghe lén) và tính toàn vẹn/xác thực danh tính máy chủ",
      "Miễn phí hoàn toàn dung lượng 4G",
      "Tăng tốc độ CPU của máy khách",
      "Tự động sửa lỗi cú pháp HTML"
    ],
    "correctIndex": 0,
    "hint": "Chữ 'S' trong HTTPS là Secure.",
    "explanation": "HTTPS dùng chứng chỉ số để xác thực website thật và mã hóa toàn bộ lưu lượng giữa trình duyệt với máy chủ."
  },
  {
    "id": "CS12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong CSS Box Model, thứ tự các lớp từ TRONG ra NGOÀI của một phần tử HTML là:",
    "options": [
      "Margin → Border → Padding → Content",
      "Border → Content → Padding → Margin",
      "Content → Margin → Border → Padding",
      "Content → Padding → Border → Margin"
    ],
    "correctIndex": 3,
    "hint": "Nội dung ở trong cùng, đến đệm trong (Padding), viền (Border), ngoài cùng là lề (Margin).",
    "explanation": "Nắm chắc thứ tự Box Model giúp căn chỉnh khoảng cách giao diện web chính xác."
  },
  {
    "id": "CS12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chuẩn hóa cơ sở dữ liệu lên dạng chuẩn 3NF (Third Normal Form) nhằm mục đích chính là:",
    "options": [
      "Xóa bỏ toàn bộ khóa ngoại",
      "Chuyển sang lưu trữ bằng tệp văn bản .txt",
      "Giảm dư thừa dữ liệu và loại bỏ các bất thường khi thêm, sửa, xóa (loại bỏ phụ thuộc bắc cầu vào khóa chính)",
      "Gộp tất cả bảng lại thành một bảng khổng lồ duy nhất"
    ],
    "correctIndex": 2,
    "hint": "1NF: giá trị nguyên tử; 2NF: bỏ phụ thuộc bộ phận; 3NF: bỏ phụ thuộc bắc cầu.",
    "explanation": "Dạng chuẩn 3NF đảm bảo dữ liệu nhất quán, tránh sai lệch khi cập nhật."
  },
  {
    "id": "CS12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong trí tuệ nhân tạo tạo sinh (Generative AI - như mô hình ngôn ngữ lớn LLM), hiện tượng 'Hallucination' (Ảo giác) là gì?",
    "options": [
      "Mô hình tự tin tạo ra thông tin sai sự thật hoặc bịa đặt trích dẫn không có thật",
      "Tốc độ phản hồi bị chậm do mất mạng",
      "Màn hình máy tính bị nhấp nháy do hỏng card đồ họa",
      "Mô hình từ chối trả lời mọi câu hỏi"
    ],
    "correctIndex": 0,
    "hint": "Lý do con người luôn phải kiểm chứng thông tin do AI sinh ra.",
    "explanation": "LLM dự đoán từ tiếp theo dựa trên xác suất nên có thể sinh ra thông tin nghe rất hợp lý nhưng sai thực tế."
  },
  {
    "id": "CS12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Quy trình CI/CD (Continuous Integration / Continuous Delivery) trong kỹ nghệ phần mềm hiện đại mang lại lợi ích gì?",
    "options": [
      "Chỉ dùng cho các phần mềm không có giao diện",
      "Loại bỏ hoàn toàn nhu cầu viết mã nguồn",
      "Tự động hóa việc tích hợp mã nguồn, chạy kiểm thử và triển khai phần mềm nhanh chóng, giảm lỗi thủ công",
      "Thay thế hoàn toàn người kiểm thử và lập trình viên"
    ],
    "correctIndex": 2,
    "hint": "Tích hợp liên tục và chuyển giao liên tục.",
    "explanation": "CI/CD giúp phát hiện lỗi sớm ngay khi đẩy code và phát hành bản cập nhật an toàn, nhanh chóng."
  },
  {
    "id": "CS12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cơ sở dữ liệu NoSQL (như MongoDB) thường được ưu tiên chọn thay cho CSDL quan hệ (SQL) trong trường hợp nào?",
    "options": [
      "Dữ liệu phi cấu trúc hoặc bán cấu trúc thay đổi linh hoạt, cần mở rộng ngang (horizontal scaling) với lưu lượng cực lớn",
      "Khi chỉ lưu 10 dòng dữ liệu tĩnh",
      "Khi không có máy chủ lưu trữ",
      "Hệ thống kế toán ngân hàng đòi hỏi giao dịch ACID chặt chẽ tuyệt đối trên bảng cố định"
    ],
    "correctIndex": 0,
    "hint": "NoSQL lưu dạng tài liệu (JSON/BSON), cặp khóa-giá trị hoặc đồ thị linh hoạt.",
    "explanation": "NoSQL phù hợp với dữ liệu lớn, cấu trúc linh hoạt và tốc độ đọc/ghi phân tán cao."
  },
  {
    "id": "CS12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong kỳ thi Tốt nghiệp THPT theo chương trình GDPT mới, môn Tin học được phân tách làm hai định hướng tự chọn trong đề thi là:",
    "options": [
      "Không có phần chung nào",
      "Tin học văn phòng và Sửa chữa phần cứng",
      "Lập trình C++ và Thiết kế đồ họa 3D",
      "Khoa học máy tính (CS) và Tin học ứng dụng (ICT) (bên cạnh phần kiến thức chung bắt buộc)"
    ],
    "correctIndex": 3,
    "hint": "Thí sinh chỉ chọn 1 trong 2 phần riêng phù hợp với định hướng mình đã học.",
    "explanation": "Cần đọc kỹ đề để làm đúng phần định hướng (CS hoặc ICT) đã học, tránh làm nhầm hoặc làm cả hai gây mất thời gian."
  },
  {
    "id": "CS12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "easy",
    "question": "Địa chỉ IPv4 được biểu diễn dưới dạng 4 số thập phân ngăn cách bởi dấu chấm (ví dụ 192.168.1.1). Giá trị mỗi số (octet) nằm trong khoảng nào?",
    "options": [
      "Từ 0 đến 255",
      "Từ 0 đến 999",
      "Từ 1 đến 256",
      "Từ -128 đến 127"
    ],
    "correctIndex": 0,
    "hint": "Mỗi octet gồm 8 bit (2⁸ = 256 giá trị bắt đầu từ 0).",
    "explanation": "Mỗi phần của địa chỉ IPv4 có giá trị tối thiểu 0 và tối đa 255."
  },
  {
    "id": "CS12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đọc câu hỏi trắc nghiệm về câu lệnh SQL (SELECT ... FROM ... WHERE ...), mẹo kiểm tra nhanh để không bị sai bẫy là:",
    "options": [
      "Kiểm tra đúng tên bảng, tên cột, điều kiện lọc ở WHERE (AND/OR), hàm tổng hợp và thứ tự sắp xếp ASC/DESC",
      "Chỉ nhìn từ khóa đầu tiên là SELECT",
      "Bỏ qua điều kiện WHERE",
      "Mặc định sắp xếp giảm dần khi không ghi gì"
    ],
    "correctIndex": 0,
    "hint": "Mặc định của ORDER BY là tăng dần (ASC); muốn giảm dần phải ghi rõ DESC.",
    "explanation": "Chú ý sự khác biệt giữa AND (cả hai cùng đúng) và OR (chỉ cần một điều kiện đúng) trong mệnh đề WHERE."
  },
  {
    "id": "CS12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với dạng câu hỏi HTML/CSS trong đề thi, lỗi phổ biến nhất cần chú ý khi đọc đoạn mã mẫu là:",
    "options": [
      "CSS không có thuộc tính màu chữ",
      "Thẻ `<p>` là thẻ tạo liên kết",
      "Thẻ HTML có phân biệt chữ hoa chữ thường nghiêm ngặt như Python",
      "Nhầm lẫn giữa bộ chọn ID (`#ten`) và Class (`.ten`), hoặc độ ưu tiên CSS (Inline > ID > Class > Tag)"
    ],
    "correctIndex": 3,
    "hint": "ID dùng dấu `#`, Class dùng dấu `.`; Inline style có độ ưu tiên cao nhất.",
    "explanation": "Nắm chắc quy tắc chọn phần tử và độ ưu tiên CSS giúp giải nhanh các câu hỏi định dạng web."
  },
  {
    "id": "CS12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nguyên tắc đạo đức và pháp luật số quan trọng nhất khi sử dụng AI và dữ liệu số là:",
    "options": [
      "Tôn trọng bản quyền, bảo vệ quyền riêng tư dữ liệu cá nhân, kiểm chứng thông tin và chịu trách nhiệm về nội dung do mình tạo ra",
      "Thu thập và bán dữ liệu cá nhân người dùng khi chưa được đồng ý",
      "Sao chép tự do mã nguồn thương mại không cần xin phép",
      "Dùng AI tạo tin giả để câu tương tác"
    ],
    "correctIndex": 0,
    "hint": "Công dân số có trách nhiệm và tuân thủ Luật An ninh mạng, Luật Sở hữu trí tuệ.",
    "explanation": "Phần 'Đạo đức, pháp luật và văn hóa trong môi trường số' là nội dung chắc chắn có trong đề thi mới."
  },
  {
    "id": "CS12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi làm phần câu hỏi Đúng/Sai trong đề thi Tin học THPT mới (mỗi câu có 4 ý a, b, c, d), chiến thuật đạt điểm tối đa là:",
    "options": [
      "Đoán theo quy luật 2 Đúng – 2 Sai cho mọi câu",
      "Đọc và kiểm tra độc lập từng mệnh đề a, b, c, d; cảnh giác với các từ khóa tuyệt đối ('luôn luôn', 'tất cả', 'không bao giờ') hoặc tráo đổi khái niệm",
      "Bỏ qua phần câu hỏi Đúng/Sai",
      "Chỉ đọc ý a rồi suy ra các ý sau"
    ],
    "correctIndex": 1,
    "hint": "Điểm số tăng rất nhanh nếu đúng cả 4 ý (1,0 điểm/câu), nên cần đọc cực kỳ cẩn thận.",
    "explanation": "Kiểm tra kỹ từng từ trong mệnh đề để tránh bẫy tráo đổi vai trò (ví dụ tráo HTTP với HTTPS, hoặc TCP với UDP)."
  },
  {
    "id": "CS12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để tính nhanh giá trị của một biến sau khi chạy đoạn mã giả hoặc Python có vòng lặp `for` / `while`, cách làm ít sai sót nhất trong phòng thi là:",
    "options": [
      "Chỉ nhìn dòng lệnh cuối cùng",
      "Lập bảng theo dõi (trace table) giá trị các biến qua từng bước lặp ra giấy nháp",
      "Cộng tất cả các con số xuất hiện trong đề",
      "Đoán nhẩm trong đầu đối với vòng lặp lồng nhau"
    ],
    "correctIndex": 1,
    "hint": "Viết bảng cột i, biến tổng, điều kiện dừng giúp không bị nhầm ở bước lặp cuối (off-by-one).",
    "explanation": "Trace table chỉ mất 30 giây nhưng đảm bảo độ chính xác 100% cho các bài toán thuật toán."
  },
  {
    "id": "CS12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cổng mặc định của các giao thức phổ biến: HTTP (80), HTTPS (443), SSH (22), FTP (21). Cặp ghép nào sau đây SAI?",
    "options": [
      "SSH – cổng 22",
      "HTTPS – cổng 443",
      "SMTP – cổng 80",
      "HTTP – cổng 80"
    ],
    "correctIndex": 2,
    "hint": "SMTP (gửi email) dùng cổng 25 (hoặc 587/465), không phải cổng 80.",
    "explanation": "Cổng 80 thuộc về HTTP; ghi nhớ các cổng chuẩn giúp trả lời nhanh câu hỏi mạng máy tính."
  },
  {
    "id": "CS12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong thiết kế bảng CSDL, khi hai thực thể có quan hệ Nhiều – Nhiều (N–N, ví dụ: Học sinh và Môn học), ta phải xử lý như thế nào?",
    "options": [
      "Tạo thêm một bảng trung gian (bảng liên kết) chứa khóa ngoại trỏ tới khóa chính của cả hai bảng trên",
      "Gộp hai bảng thành một bảng duy nhất lặp lại tên học sinh",
      "Không thể biểu diễn trong CSDL quan hệ",
      "Xóa bỏ một trong hai bảng"
    ],
    "correctIndex": 0,
    "hint": "Phân tách quan hệ N–N thành hai quan hệ 1–N qua bảng trung gian (ví dụ bảng ĐăngKý).",
    "explanation": "Tạo bảng trung gian là nguyên tắc vàng trong thiết kế CSDL quan hệ."
  },
  {
    "id": "CS12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn & Chiến thuật làm bài thi Tin học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phân bổ thời gian hợp lí cho bài thi Tin học 50 phút (24 câu trắc nghiệm 4 lựa chọn + 4 câu Đúng/Sai) là:",
    "options": [
      "Dành 45 phút cho 5 câu đầu tiên",
      "15–20 phút cho 24 câu trắc nghiệm một lựa chọn → 20–25 phút cho 4 câu Đúng/Sai (chỉ làm đúng 1 phần tự chọn CS hoặc ICT) → 5 phút kiểm tra phiếu tô",
      "Nộp bài sau 10 phút",
      "Làm cả hai phần tự chọn CS và ICT cho chắc ăn"
    ],
    "correctIndex": 1,
    "hint": "Tuyệt đối không làm thừa phần tự chọn không phải định hướng của mình.",
    "explanation": "Phân bổ thời gian khoa học và kiểm tra kỹ mã đề, phần tự chọn giúp đạt điểm tối đa môn Tin học."
  }
];

export const getQuestionsByWeekCS12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_CS12.filter(q => q.week === num);
};

export const getFilteredQuestionsCS12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_CS12];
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
