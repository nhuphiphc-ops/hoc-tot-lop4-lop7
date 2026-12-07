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
    "topic": "Số tầng của mô hình OSI",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mô hình tham chiếu OSI do tổ chức ISO đề xuất gồm bao nhiêu tầng?",
    "options": [
      "6 tầng",
      "5 tầng",
      "7 tầng",
      "4 tầng"
    ],
    "correctIndex": 2,
    "hint": "Nhớ tên các tầng từ Application đến Physical rồi đếm.",
    "explanation": "OSI (Open Systems Interconnection) chia quá trình truyền thông mạng thành 7 tầng, từ trên xuống: Application, Presentation, Session, Transport, Network, Data Link, Physical. Con số 4 là số tầng của mô hình TCP/IP; 5 là mô hình lai thường dùng khi giảng dạy; 6 không phải mô hình chuẩn nào. Mẹo nhớ: All People Seem To Need Data Processing (tầng 7 xuống tầng 1)."
  },
  {
    "id": "CS12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tầng Network trong OSI",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mô hình OSI, tầng nào chịu trách nhiệm định địa chỉ logic (địa chỉ IP) và chọn đường đi cho gói tin?",
    "options": [
      "Tầng Data Link (tầng 2)",
      "Tầng Session (tầng 5)",
      "Tầng Transport (tầng 4)",
      "Tầng Network (tầng 3)"
    ],
    "correctIndex": 3,
    "hint": "Router hoạt động ở tầng này và xử lý địa chỉ IP.",
    "explanation": "Tầng Network (tầng 3) đảm nhiệm địa chỉ logic (IPv4/IPv6) và định tuyến (routing) để đưa gói tin từ mạng nguồn đến mạng đích; thiết bị tiêu biểu là router. Tầng Transport (4) lo truyền dữ liệu giữa hai tiến trình bằng cổng (port) như TCP/UDP. Tầng Data Link (2) dùng địa chỉ vật lý MAC trong cùng một mạng cục bộ. Tầng Session (5) quản lý phiên làm việc."
  },
  {
    "id": "CS12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "PDU của tầng Transport",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đơn vị dữ liệu giao thức (PDU) ở tầng Transport khi dùng giao thức TCP được gọi là gì?",
    "options": [
      "Bit",
      "Frame",
      "Packet",
      "Segment"
    ],
    "correctIndex": 3,
    "hint": "Mỗi tầng có một tên PDU riêng: Data, Segment, Packet, Frame, Bits.",
    "explanation": "Khi đóng gói, dữ liệu ứng dụng (Data) được tầng Transport thêm tiêu đề TCP và thành Segment (với UDP gọi là Datagram). Tầng Network thêm tiêu đề IP thành Packet, tầng Data Link thêm tiêu đề và đuôi thành Frame, cuối cùng tầng Physical truyền dưới dạng Bit. Lỗi thường gặp là gọi nhầm Segment thành Packet."
  },
  {
    "id": "CS12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "PDU và địa chỉ tầng Data Link",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở tầng Data Link, PDU được gọi là gì và dùng loại địa chỉ nào để xác định thiết bị trong cùng mạng LAN?",
    "options": [
      "Segment; số cổng (port)",
      "Packet; địa chỉ IP",
      "Frame; địa chỉ IP",
      "Frame; địa chỉ MAC"
    ],
    "correctIndex": 3,
    "hint": "Switch làm việc với PDU và địa chỉ của tầng này.",
    "explanation": "Tầng Data Link đóng gói gói tin thành Frame và dùng địa chỉ MAC 48-bit để chuyển frame giữa các thiết bị trong cùng một mạng LAN (ví dụ switch tra bảng MAC). Packet và địa chỉ IP thuộc tầng Network; Segment và port thuộc tầng Transport. Phương án 'Frame; địa chỉ IP' sai vì IP là địa chỉ logic của tầng 3, không dùng để switch chuyển frame."
  },
  {
    "id": "CS12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ánh xạ TCP/IP sang OSI",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tầng Internet của mô hình TCP/IP tương ứng với tầng nào của mô hình OSI?",
    "options": [
      "Tầng Application",
      "Tầng Transport",
      "Tầng Data Link",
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
    "topic": "Tầng Application của TCP/IP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tầng Application của mô hình TCP/IP tương ứng với những tầng nào của mô hình OSI?",
    "options": [
      "Tầng Transport và tầng Network gộp lại",
      "Chỉ riêng tầng Application của OSI",
      "Application, Presentation và Session",
      "Tầng Data Link và tầng Physical gộp lại"
    ],
    "correctIndex": 2,
    "hint": "TCP/IP có 4 tầng nên phải gộp bớt 3 tầng trên cùng của OSI.",
    "explanation": "Mô hình TCP/IP gộp ba tầng trên cùng của OSI (Application, Presentation, Session) thành một tầng Application duy nhất, nên các giao thức HTTP, DNS, FTP vừa lo giao tiếp ứng dụng vừa lo định dạng/mã hóa/phiên. Transport và Network tương ứng riêng rẽ với Transport và Internet; Data Link và Physical được gộp thành Network Access."
  },
  {
    "id": "CS12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tầng Presentation",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chức năng mã hóa, nén dữ liệu và chuyển đổi định dạng (ví dụ ASCII sang Unicode) thuộc tầng nào của mô hình OSI?",
    "options": [
      "Tầng Application",
      "Tầng Presentation",
      "Tầng Session",
      "Tầng Transport"
    ],
    "correctIndex": 1,
    "hint": "Tầng này lo 'cách trình bày' dữ liệu để bên nhận hiểu được.",
    "explanation": "Tầng Presentation (tầng 6) chịu trách nhiệm biểu diễn dữ liệu: chuyển mã ký tự, mã hóa/giải mã, nén/giải nén. Tầng Session (5) thiết lập, duy trì và kết thúc phiên làm việc. Tầng Application (7) cung cấp giao diện dịch vụ mạng cho người dùng/ứng dụng. Tầng Transport (4) lo truyền tin cậy và phân đoạn."
  },
  {
    "id": "CS12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Quá trình đóng gói dữ liệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi máy tính gửi dữ liệu đi, thứ tự đóng gói (encapsulation) đúng từ tầng trên xuống tầng dưới là:",
    "options": [
      "Data → Segment → Frame → Packet → Bits",
      "Data → Frame → Packet → Segment → Bits",
      "Data → Packet → Segment → Frame → Bits",
      "Data → Segment → Packet → Frame → Bits"
    ],
    "correctIndex": 3,
    "hint": "Đi từ Transport đến Network đến Data Link đến Physical.",
    "explanation": "Thứ tự đóng gói: dữ liệu ứng dụng (Data) → tầng Transport thêm header TCP/UDP tạo Segment → tầng Network thêm header IP tạo Packet → tầng Data Link thêm header/trailer tạo Frame → tầng Physical chuyển thành chuỗi Bits. Hai phương án đảo Segment/Packet hoặc Frame/Packet sai vì mâu thuẫn thứ tự tầng 4 → 3 → 2 → 1. Bên nhận thực hiện giải đóng gói (decapsulation) theo chiều ngược lại."
  },
  {
    "id": "CS12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định tầng gặp sự cố",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy tính ping được 127.0.0.1 nhưng không ping được máy khác trong LAN, và đèn tín hiệu trên cổng mạng tắt hoàn toàn. Sự cố nhiều khả năng nằm ở tầng nào của OSI?",
    "options": [
      "Tầng Physical (tầng 1)",
      "Tầng Transport (tầng 4)",
      "Tầng Application (tầng 7)",
      "Tầng Presentation (tầng 6)"
    ],
    "correctIndex": 0,
    "hint": "Đèn tín hiệu tắt cho biết ngay không có kết nối điện/quang.",
    "explanation": "Ping 127.0.0.1 thành công chứng tỏ ngăn xếp TCP/IP trên máy vẫn hoạt động. Đèn cổng tắt nghĩa là không có tín hiệu: có thể cáp đứt, lỏng đầu RJ45 hoặc card mạng hỏng, đó là vấn đề tầng Physical. Lỗi tầng Application/Presentation/Transport thường làm một dịch vụ cụ thể không chạy chứ không làm mất tín hiệu ở cổng. Nguyên tắc khắc phục: kiểm tra từ tầng 1 lên."
  },
  {
    "id": "CS12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thay đổi địa chỉ khi qua router",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một gói tin đi từ máy A sang máy B qua 2 router (không dùng NAT). Khi đi qua mỗi router, thông tin nào sau đây thay đổi?",
    "options": [
      "Địa chỉ IP nguồn và IP đích của packet",
      "Địa chỉ MAC nguồn và MAC đích của frame",
      "Không có thông tin nào thay đổi",
      "Số cổng nguồn và cổng đích của segment"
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
    "topic": "Độ dài địa chỉ IPv4",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv4 có độ dài bao nhiêu bit và thường được viết dưới dạng nào?",
    "options": [
      "32 bit, 4 octet thập phân phân cách bằng dấu chấm",
      "128 bit, 4 octet thập phân",
      "48 bit, 6 octet thập lục phân",
      "32 bit, 8 nhóm thập lục phân phân cách bằng dấu hai chấm"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ quen thuộc: 192.168.1.1.",
    "explanation": "IPv4 gồm 32 bit chia thành 4 octet (mỗi octet 8 bit, giá trị 0-255), viết dạng thập phân có dấu chấm, ví dụ 192.168.1.1. Tổng số địa chỉ là 2³² ≈ 4,29 tỉ. 128 bit và nhóm thập lục phân là đặc điểm của IPv6, còn 48 bit là độ dài địa chỉ MAC. Mẹo nhớ: mỗi octet là một byte nên giá trị tối đa là 11111111₂ = 255, vì vậy một địa chỉ như 256.10.1.1 là không hợp lệ."
  },
  {
    "id": "CS12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phân lớp địa chỉ IPv4",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ 192.168.1.10 thuộc lớp địa chỉ nào theo cách phân lớp IPv4?",
    "options": [
      "Lớp B",
      "Lớp A",
      "Lớp C",
      "Lớp D"
    ],
    "correctIndex": 2,
    "hint": "Xét giá trị của octet đầu tiên: 192 nằm trong khoảng nào?",
    "explanation": "Phân lớp theo octet đầu: lớp A: 1-126, lớp B: 128-191, lớp C: 192-223, lớp D: 224-239 (multicast), lớp E: 240-255. Octet đầu 192 nằm trong 192-223 nên là lớp C với mask mặc định 255.255.255.0 (/24). Đây cũng là dải địa chỉ riêng 192.168.0.0/16. Ví dụ so sánh: 10.0.0.1 thuộc lớp A (mask mặc định /8), 172.16.0.1 thuộc lớp B (/16), còn 192.168.1.10 thuộc lớp C (/24) nên mạng này tối đa 254 host."
  },
  {
    "id": "CS12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Dải địa chỉ lớp A",
    "category": "application",
    "difficulty": "easy",
    "question": "Dải giá trị octet đầu tiên của địa chỉ IPv4 lớp A (không tính dải loopback) là:",
    "options": [
      "1 – 126",
      "1 – 127",
      "128 – 191",
      "192 – 223"
    ],
    "correctIndex": 0,
    "hint": "Bit đầu tiên của lớp A là 0; 127 dành riêng cho loopback.",
    "explanation": "Lớp A có bit đầu tiên là 0 nên octet đầu về lý thuyết nằm trong 0-127. Tuy nhiên 0.x.x.x là địa chỉ mặc định (this network) và 127.x.x.x dành riêng cho loopback (127.0.0.1 dùng kiểm tra chính máy mình), nên dải dùng thực tế để đặt cho máy là 1-126 (mask mặc định /8, tối đa 2²⁴ − 2 host mỗi mạng). Dải 1-127 sai vì gồm cả mạng loopback không đặt được cho máy; 128-191 là lớp B (bắt đầu bằng bit 10) và 192-223 là lớp C (bắt đầu bằng 110). Mẹo nhớ: A = 1-126, B = 128-191, C = 192-223, ba mốc 126-127-128 là chỗ dễ nhầm nhất."
  },
  {
    "id": "CS12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Số host hợp lệ trong mạng con",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạng 192.168.10.0/26 có tối đa bao nhiêu địa chỉ host hợp lệ?",
    "options": [
      "64",
      "126",
      "30",
      "62"
    ],
    "correctIndex": 3,
    "hint": "Số bit host = 32 − 26; công thức 2ⁿ − 2.",
    "explanation": "Với /26, số bit host n = 32 − 26 = 6. Tổng địa chỉ = 2⁶ = 64, trừ địa chỉ mạng (đầu) và địa chỉ broadcast (cuối) còn 64 − 2 = 62 host hợp lệ. Đáp án 64 quên trừ 2; 30 là của /27 (2⁵ − 2); 126 là của /25 (2⁷ − 2). Mẹo nhanh: prefix /26 ứng với block size 256 − 192 = 64 nên các mạng liên tiếp là .0, .64, .128, .192; mỗi mạng có host hợp lệ từ .1 đến .62 (với mạng .0) và broadcast .63."
  },
  {
    "id": "CS12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Subnet mask từ độ dài prefix",
    "category": "application",
    "difficulty": "medium",
    "question": "Subnet mask tương ứng với prefix /27 là:",
    "options": [
      "255.255.255.192",
      "255.255.255.248",
      "255.255.255.240",
      "255.255.255.224"
    ],
    "correctIndex": 3,
    "hint": "27 = 24 + 3, tức 3 bit đầu của octet cuối bằng 1: 128 + 64 + 32.",
    "explanation": "/27 có 27 bit 1 liên tiếp: ba octet đầu là 255, octet cuối có 3 bit 1 đầu = 11100000₂ = 128 + 64 + 32 = 224, nên mask là 255.255.255.224. /26 → .192 (2 bit), /28 → .240 (4 bit), /29 → .248 (5 bit); hai phương án nhiễu là những prefix lân cận. Cách kiểm tra nhanh: block size của /27 là 256 − 224 = 32, nên các mạng con liên tiếp cách nhau 32 địa chỉ (.0, .32, .64, .96...)."
  },
  {
    "id": "CS12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tính địa chỉ mạng",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ mạng (network address) của máy có IP 172.16.45.200/20 là:",
    "options": [
      "172.16.45.0",
      "172.16.32.0",
      "172.16.0.0",
      "172.16.40.0"
    ],
    "correctIndex": 1,
    "hint": "/20 = 255.255.240.0; block size ở octet thứ 3 là 256 − 240 = 16.",
    "explanation": "Mask /20 = 255.255.240.0 nên phần mạng chiếm 20 bit, phần host 12 bit; octet thứ 3 bị chia thành các khối (block size) 256 − 240 = 16: 0, 16, 32, 48... Giá trị 45 nằm trong khối 32-47 nên địa chỉ mạng là 172.16.32.0, broadcast là 172.16.47.255 và host hợp lệ từ 172.16.32.1 đến 172.16.47.254. Kết quả 172.16.45.0 là lỗi giữ nguyên octet thứ 3 như thể mask là /24; 172.16.40.0 không phải bội số của 16 nên không thể là địa chỉ mạng của /20; 172.16.0.0 là địa chỉ mạng nếu mask chỉ là /16. Mẹo: lấy octet cần chia, chia cho block size rồi nhân lại (45 ÷ 16 = 2, 2 × 16 = 32)."
  },
  {
    "id": "CS12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tính địa chỉ broadcast",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ broadcast của mạng chứa máy 10.1.2.77/28 là:",
    "options": [
      "10.1.2.78",
      "10.1.2.95",
      "10.1.2.80",
      "10.1.2.79"
    ],
    "correctIndex": 3,
    "hint": "/28 có block size 16 ở octet cuối: tìm bội số của 16 chứa 77.",
    "explanation": "/28 ứng với mask 255.255.255.240, block size = 256 − 240 = 16. Các mạng con ở octet cuối: 0, 16, 32, 48, 64, 80... 77 thuộc mạng 64-79, nên network = 10.1.2.64, broadcast = 10.1.2.79 (địa chỉ cuối), host hợp lệ .65 đến .78. 10.1.2.80 là địa chỉ mạng kế tiếp; 10.1.2.95 là broadcast của mạng 80-95."
  },
  {
    "id": "CS12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia 4 mạng con bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chia mạng 192.168.1.0/24 thành 4 mạng con có kích thước bằng nhau. Subnet mask mới và số host hợp lệ mỗi mạng con là:",
    "options": [
      "255.255.255.128; 126 host",
      "255.255.255.224; 30 host",
      "255.255.255.192; 64 host",
      "255.255.255.192; 62 host"
    ],
    "correctIndex": 3,
    "hint": "4 mạng con cần mượn 2 bit (2² = 4) từ phần host.",
    "explanation": "Để có 4 mạng con bằng nhau cần mượn s bit sao cho 2ˢ ≥ 4, tức s = 2. Prefix mới là /24 + 2 = /26, mask 255.255.255.192 (11000000₂ = 192). Số bit host còn lại là 6 nên mỗi mạng có 2⁶ − 2 = 62 host hợp lệ (trừ địa chỉ mạng và broadcast). Bốn mạng con là .0, .64, .128, .192 với block size 64. Đáp án 64 host sai vì quên trừ 2 địa chỉ đặc biệt; mask .224 (/27) cho 8 mạng con, mỗi mạng 30 host; mask .128 (/25) chỉ cho 2 mạng, mỗi mạng 126 host. Mẹo: số mạng con = 2^(bit mượn), số host = 2^(bit host) − 2."
  },
  {
    "id": "CS12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chọn prefix theo số host",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phòng ban cần đặt địa chỉ cho 100 máy. Prefix nhỏ gọn nhất (tiết kiệm địa chỉ nhất) đáp ứng được là:",
    "options": [
      "/24",
      "/25",
      "/26",
      "/27"
    ],
    "correctIndex": 1,
    "hint": "Tìm n nhỏ nhất sao cho 2ⁿ − 2 ≥ 100.",
    "explanation": "Cần 2ⁿ − 2 ≥ 100. Với n = 6: 62 < 100 (không đủ); n = 7: 126 ≥ 100 (đủ). Vậy cần 7 bit host nên prefix = 32 − 7 = /25, cho 126 host hợp lệ. /24 dư rất nhiều (254 host) nên không tiết kiệm; /26 chỉ có 62 host; /27 chỉ có 30 host nên đều không đủ. Mẹo ghi nhớ bảng host: /24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2; mỗi lần tăng prefix thêm 1 thì số host gần như giảm một nửa."
  },
  {
    "id": "CS12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Host hợp lệ cuối cùng",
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
    "topic": "Độ dài địa chỉ IPv6",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv6 có độ dài bao nhiêu bit?",
    "options": [
      "256 bit",
      "128 bit",
      "32 bit",
      "64 bit"
    ],
    "correctIndex": 1,
    "hint": "IPv6 dài gấp 4 lần IPv4.",
    "explanation": "IPv6 có địa chỉ dài 128 bit, thường viết thành 8 nhóm, mỗi nhóm 16 bit (4 chữ số thập lục phân) ngăn cách bằng dấu hai chấm, ví dụ 2001:db8::1. Tổng số địa chỉ là 2¹²⁸ ≈ 3,4 × 10³⁸, đủ để cấp cho mọi thiết bị mà không phải tiết kiệm bằng NAT. Con số 32 bit là độ dài địa chỉ IPv4; 64 bit chỉ là độ dài phần network prefix (hoặc phần Interface ID) thường dùng trong IPv6 chứ không phải cả địa chỉ; 256 bit không phải chuẩn nào. Mẹo nhớ: 128 = 4 × 32, tức IPv6 dài gấp 4 lần IPv4."
  },
  {
    "id": "CS12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ loopback IPv6",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ loopback của IPv6 là:",
    "options": [
      "fe80::1",
      "ff02::1",
      "::",
      "::1"
    ],
    "correctIndex": 3,
    "hint": "Tương đương 127.0.0.1 trong IPv4.",
    "explanation": "Địa chỉ loopback của IPv6 là ::1, viết đầy đủ là 0000:0000:0000:0000:0000:0000:0000:0001 (127 bit 0 và một bit 1), tương đương 127.0.0.1 của IPv4; gói gửi tới địa chỉ này không ra khỏi máy và dùng để kiểm tra ngăn xếp TCP/IP cục bộ (ping ::1). Địa chỉ '::' (toàn 0) là địa chỉ chưa xác định (unspecified), máy dùng khi chưa có địa chỉ; fe80::/10 là dải link-local; ff02::1 là địa chỉ multicast gửi tới mọi nút trong cùng liên kết. Mẹo nhớ: IPv6 loopback chỉ có đúng một địa chỉ ::1/128, trong khi IPv4 dành cả dải 127.0.0.0/8."
  },
  {
    "id": "CS12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ link-local IPv6",
    "category": "application",
    "difficulty": "easy",
    "question": "Địa chỉ IPv6 link-local được tự động cấu hình trên giao diện mạng thường bắt đầu bằng tiền tố nào?",
    "options": [
      "::1/128",
      "fe80::/10",
      "ff00::/8",
      "2001::/16"
    ],
    "correctIndex": 1,
    "hint": "Chỉ có hiệu lực trong cùng một đường liên kết, không được định tuyến.",
    "explanation": "Mỗi giao diện IPv6 khi bật lên đều tự tạo một địa chỉ link-local trong dải fe80::/10 (thực tế thường là fe80::/64 kèm Interface ID), dùng để giao tiếp trong cùng một liên kết như tìm láng giềng (NDP) hay trao đổi định tuyến; router không chuyển tiếp gói có địa chỉ nguồn/đích link-local sang mạng khác. 2001::/16 thuộc địa chỉ global unicast (định tuyến được trên Internet); ff00::/8 là dải multicast; ::1/128 là địa chỉ loopback chỉ dùng cho chính máy. Mẹo nhớ: fe80 = 'friendly neighbour only', chỉ hàng xóm cùng đường liên kết mới thấy."
  },
  {
    "id": "CS12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn địa chỉ IPv6",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng rút gọn đúng của địa chỉ 2001:0db8:0000:0000:0000:ff00:0042:8329 là:",
    "options": [
      "2001:db8:ff00::42:8329",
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
    "topic": "NAT overload (PAT)",
    "category": "application",
    "difficulty": "medium",
    "question": "Kỹ thuật nào cho phép nhiều máy trong mạng nội bộ cùng truy cập Internet chỉ với MỘT địa chỉ IP công cộng, bằng cách phân biệt qua số cổng?",
    "options": [
      "PAT (NAT overload)",
      "NAT tĩnh (Static NAT)",
      "DHCP",
      "DNS"
    ],
    "correctIndex": 0,
    "hint": "Chữ P trong tên viết tắt là Port.",
    "explanation": "PAT (Port Address Translation, còn gọi NAT overload) ánh xạ nhiều địa chỉ IP riêng sang một IP công cộng và dùng các số cổng nguồn khác nhau để phân biệt từng phiên kết nối. NAT tĩnh ánh xạ 1-1 một IP riêng với một IP công cộng nên không tiết kiệm địa chỉ. DHCP cấp địa chỉ, còn DNS phân giải tên miền; hai giao thức này không dịch địa chỉ."
  },
  {
    "id": "CS12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv4 riêng",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa chỉ nào sau đây thuộc dải địa chỉ IPv4 riêng (private) theo RFC 1918?",
    "options": [
      "192.169.1.1",
      "172.20.5.1",
      "172.32.0.1",
      "11.0.0.1"
    ],
    "correctIndex": 1,
    "hint": "Dải private: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.",
    "explanation": "RFC 1918 quy định ba dải riêng: 10.0.0.0-10.255.255.255, 172.16.0.0-172.31.255.255 và 192.168.0.0-192.168.255.255. 172.20.5.1 nằm trong 172.16-172.31 nên là địa chỉ riêng. 172.32.0.1 vượt ra ngoài dải, 192.169.1.1 khác 192.168.x.x và 11.0.0.1 nằm ngoài 10.x.x.x, đều là địa chỉ công cộng."
  },
  {
    "id": "CS12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu trúc địa chỉ IPv6 /64",
    "category": "theory",
    "difficulty": "medium",
    "question": "Với địa chỉ IPv6 2001:db8:1:2::10/64, phần nào xác định mạng (network prefix) và phần nào là Interface ID?",
    "options": [
      "Toàn bộ 128 bit là prefix mạng",
      "64 bit đầu là prefix mạng; 64 bit sau là Interface ID",
      "32 bit đầu là prefix mạng; 96 bit sau là Interface ID",
      "48 bit đầu là prefix; 80 bit sau là Interface ID"
    ],
    "correctIndex": 1,
    "hint": "Con số sau dấu / cho biết số bit đầu thuộc phần mạng.",
    "explanation": "Ký hiệu /64 nghĩa là 64 bit đầu (4 nhóm đầu: 2001:db8:1:2) là prefix mạng (gồm global routing prefix và subnet ID), 64 bit còn lại (::10) là Interface ID xác định giao diện trong mạng đó. /64 là kích thước mạng con chuẩn của IPv6 (bắt buộc cho SLAAC). 32, 48 là độ dài prefix thường cấp cho nhà mạng hoặc tổ chức, và /128 mới là địa chỉ máy đơn lẻ."
  },
  {
    "id": "CS12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "IPv6 không có broadcast",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt nào sau đây giữa IPv6 và IPv4 là ĐÚNG?",
    "options": [
      "IPv6 không có địa chỉ broadcast, thay bằng multicast",
      "IPv6 chỉ có địa chỉ unicast",
      "IPv6 vẫn dùng địa chỉ broadcast 255.255.255.255",
      "IPv6 bắt buộc dùng NAT để truy cập Internet"
    ],
    "correctIndex": 0,
    "hint": "Một địa chỉ như ff02::1 gửi tới mọi nút trong liên kết.",
    "explanation": "IPv6 loại bỏ broadcast để giảm tải cho các máy không liên quan; chức năng gửi tới nhiều nút được thực hiện bằng multicast (ví dụ ff02::1 là tất cả các nút, ff02::2 là tất cả các router) và có thêm anycast. IPv6 có đủ unicast, multicast, anycast. Nhờ không gian địa chỉ khổng lồ, IPv6 không cần NAT để tiết kiệm địa chỉ; 255.255.255.255 là broadcast của IPv4."
  },
  {
    "id": "CS12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lý do ra đời của IPv6",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu thúc đẩy việc triển khai IPv6 là gì?",
    "options": [
      "Không gian địa chỉ IPv4 (khoảng 4,29 tỉ địa chỉ) đang cạn kiệt",
      "IPv4 không hỗ trợ giao thức TCP",
      "IPv4 không thể mã hóa dữ liệu bằng bất kỳ cách nào",
      "Router không thể định tuyến địa chỉ IPv4 lớp C"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại 2³² bằng bao nhiêu so với số thiết bị kết nối Internet.",
    "explanation": "IPv4 chỉ có 2³² ≈ 4,29 tỉ địa chỉ, không đủ cho hàng chục tỉ thiết bị (điện thoại, IoT...). IPv6 với 2¹²⁸ địa chỉ giải quyết triệt để vấn đề này và giảm sự phụ thuộc vào NAT. Các phương án khác sai: IPv4 vẫn chạy TCP bình thường, có thể bảo mật bằng IPsec/TLS, và router định tuyến tốt địa chỉ lớp C. IPv6 còn đơn giản hóa header và tích hợp IPsec."
  },
  {
    "id": "CS12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IPv6 không hợp lệ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Địa chỉ IPv6 nào sau đây KHÔNG hợp lệ?",
    "options": [
      "2001::db8::1",
      "2001:db8::1",
      "fe80::1",
      "::ffff:192.0.2.1"
    ],
    "correctIndex": 0,
    "hint": "Ký hiệu '::' chỉ được xuất hiện tối đa một lần trong một địa chỉ.",
    "explanation": "Quy tắc rút gọn IPv6: dấu '::' chỉ được dùng đúng một lần để thay cho một hoặc nhiều nhóm 0000 liên tiếp. Nếu dùng hai lần như 2001::db8::1, bên nhận không thể suy ra mỗi '::' đại diện cho bao nhiêu nhóm 0 (có nhiều cách điền để đủ 8 nhóm) nên địa chỉ không hợp lệ. 2001:db8::1 và fe80::1 chỉ có một '::' nên hợp lệ; ::ffff:192.0.2.1 là dạng IPv4-mapped IPv6 hợp lệ, cho phép viết 32 bit cuối bằng thập phân có dấu chấm. Mẹo kiểm tra: thay '::' bằng đủ số nhóm 0 để thành 8 nhóm; nếu có hai chỗ '::' thì không thể làm được duy nhất."
  },
  {
    "id": "CS12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Cổng dịch vụ HTTPS",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giao thức HTTPS mặc định sử dụng cổng nào?",
    "options": [
      "443",
      "21",
      "80",
      "8080"
    ],
    "correctIndex": 0,
    "hint": "HTTP dùng cổng 80; phiên bản bảo mật dùng cổng khác.",
    "explanation": "HTTPS là HTTP chạy bên trên lớp mã hóa TLS nên dùng một cổng TCP riêng là 443, khác với HTTP không mã hóa dùng cổng 80; trình duyệt tự thêm cổng này khi bạn gõ https://. Cổng 8080 là cổng HTTP thay thế (thường cho proxy hoặc máy chủ thử nghiệm), cổng 21 là cổng điều khiển của FTP nên đều không phải mặc định của HTTPS. Mẹo nhớ bộ cổng hay gặp: HTTP 80, HTTPS 443, SSH 22, DNS 53, SMTP 25, FTP 21. Nếu tường lửa chặn cổng 443 thì người dùng không vào được các trang https dù vẫn vào được trang http."
  },
  {
    "id": "CS12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chức năng DNS",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng chính của dịch vụ DNS là gì?",
    "options": [
      "Gửi thư điện tử giữa các máy chủ",
      "Truyền tập tin giữa máy khách và máy chủ",
      "Cấp phát địa chỉ IP tự động cho máy trạm",
      "Phân giải tên miền thành địa chỉ IP"
    ],
    "correctIndex": 3,
    "hint": "Người dùng gõ www.example.com, máy tính cần biết địa chỉ IP tương ứng.",
    "explanation": "DNS (Domain Name System) là hệ thống danh bạ của Internet: máy tính chỉ định tuyến bằng địa chỉ IP nhưng con người nhớ tên miền, nên DNS đổi tên như www.example.com thành địa chỉ IP (và có thể phân giải ngược IP ra tên). Quá trình này thường qua máy chủ DNS resolver của nhà mạng rồi hỏi tiếp các máy chủ gốc, TLD và máy chủ có thẩm quyền. Việc cấp IP tự động là của DHCP; gửi thư điện tử là của SMTP; truyền tập tin là của FTP/SFTP. Mẹo nhớ: DNS = Dịch tên → số IP, cổng 53."
  },
  {
    "id": "CS12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Cổng SSH",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giao thức SSH (đăng nhập từ xa an toàn) mặc định dùng cổng nào?",
    "options": [
      "23",
      "25",
      "110",
      "22"
    ],
    "correctIndex": 3,
    "hint": "Telnet (không mã hóa) dùng cổng 23 nên SSH phải khác.",
    "explanation": "SSH dùng cổng TCP 22 và mã hóa toàn bộ phiên làm việc, thay thế cho Telnet (cổng 23, truyền văn bản thuần không mã hóa). Cổng 25 là SMTP gửi thư, cổng 110 là POP3 nhận thư. Chọn 23 là lỗi nhầm SSH với Telnet. Ví dụ lệnh: ssh admin@192.168.1.5 kết nối tới cổng 22 của máy đích; nếu máy chủ đổi cổng khác thì dùng thêm tham số -p, ví dụ ssh -p 2222 admin@192.168.1.5."
  },
  {
    "id": "CS12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy trình DHCP DORA",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bốn bước của quá trình cấp phát địa chỉ IP bằng DHCP (DORA) theo đúng thứ tự là:",
    "options": [
      "Request → Discover → Offer → Acknowledge",
      "Discover → Offer → Request → Acknowledge",
      "Discover → Request → Offer → Acknowledge",
      "Offer → Discover → Acknowledge → Request"
    ],
    "correctIndex": 1,
    "hint": "D-O-R-A là chữ cái đầu của các bước theo thứ tự.",
    "explanation": "Máy trạm quảng bá DHCP Discover để tìm máy chủ; máy chủ DHCP phản hồi DHCP Offer kèm địa chỉ đề nghị; máy trạm gửi DHCP Request để chấp nhận một Offer; cuối cùng máy chủ gửi DHCP Acknowledge xác nhận cấp phát (kèm thời gian thuê địa chỉ). Các phương án khác đảo thứ tự nên không hợp logic: máy trạm không thể Request khi chưa nhận Offer."
  },
  {
    "id": "CS12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thông tin do DHCP cung cấp",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ngoài địa chỉ IP, máy chủ DHCP thường cấp thêm các thông tin cấu hình nào cho máy trạm?",
    "options": [
      "Subnet mask, default gateway, địa chỉ máy chủ DNS",
      "Địa chỉ MAC, số cổng, giao thức TCP",
      "Khóa mã hóa công khai và chứng chỉ số",
      "Tên đăng nhập và mật khẩu Wi-Fi"
    ],
    "correctIndex": 0,
    "hint": "Để ra được Internet, máy cần biết mask, cổng ra và nơi phân giải tên.",
    "explanation": "Để máy trạm sử dụng được mạng ngay, gói cấu hình DHCP không chỉ có địa chỉ IP mà còn gồm subnet mask (xác định mạng con), default gateway (router để đi ra mạng khác/Internet), địa chỉ máy chủ DNS (để phân giải tên miền) và thời gian thuê địa chỉ (lease time). Địa chỉ MAC gắn cố định với card mạng do nhà sản xuất ghi, DHCP chỉ dùng nó để nhận diện máy chứ không cấp; khóa công khai/chứng chỉ số thuộc hạ tầng PKI, còn mật khẩu Wi-Fi do cấu hình điểm truy cập quyết định. Mẹo nhớ: IP + Mask + Gateway + DNS."
  },
  {
    "id": "CS12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức thư điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giao thức nào mặc định tải thư về máy cục bộ (thường xóa thư khỏi máy chủ sau khi tải), dùng cổng 110?",
    "options": [
      "POP3",
      "SMTP",
      "HTTP",
      "IMAP"
    ],
    "correctIndex": 0,
    "hint": "SMTP gửi thư; hai giao thức còn lại dùng để nhận thư.",
    "explanation": "POP3 (Post Office Protocol, cổng TCP 110) tải thư từ máy chủ về máy khách và theo mặc định xóa bản trên máy chủ, nên thư chỉ còn ở một thiết bị. IMAP (cổng 143) giữ thư trên máy chủ và đồng bộ trạng thái đã đọc/thư mục cho nhiều thiết bị, vì vậy không khớp với mô tả xóa thư sau khi tải. SMTP (cổng 25/587) chỉ dùng để gửi thư giữa máy khách và máy chủ hoặc giữa các máy chủ, không dùng để nhận về hộp thư; HTTP là giao thức web. Mẹo nhớ: SMTP = Send, POP3 = Pull về máy, IMAP = Imitate/đồng bộ nhiều nơi."
  },
  {
    "id": "CS12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bản ghi DNS",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại bản ghi DNS nào ánh xạ một tên miền sang địa chỉ IPv4?",
    "options": [
      "Bản ghi AAAA",
      "Bản ghi MX",
      "Bản ghi CNAME",
      "Bản ghi A"
    ],
    "correctIndex": 3,
    "hint": "Có một bản ghi dùng chữ A đơn và một bản ghi dùng AAAA cho IPv6.",
    "explanation": "Bản ghi A (Address) trỏ tên miền tới địa chỉ IPv4 32 bit. Bản ghi AAAA (gọi 'quad A') trỏ tới địa chỉ IPv6 128 bit (gấp 4 lần 32 bit). MX chỉ ra máy chủ nhận thư của miền, còn CNAME tạo tên bí danh trỏ sang một tên miền khác. Ví dụ: truy vấn nslookup -type=A www.example.com trả về địa chỉ IPv4, còn nslookup -type=MX example.com trả về danh sách máy chủ nhận thư của miền đó."
  },
  {
    "id": "CS12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bản ghi MX",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi một máy chủ thư muốn gửi email tới địa chỉ an@school.edu.vn, nó truy vấn bản ghi DNS nào của miền school.edu.vn để biết máy chủ nhận thư?",
    "options": [
      "Bản ghi TXT",
      "Bản ghi PTR",
      "Bản ghi MX",
      "Bản ghi NS"
    ],
    "correctIndex": 2,
    "hint": "Tên bản ghi bắt nguồn từ Mail eXchanger.",
    "explanation": "Bản ghi MX (Mail Exchanger) liệt kê các máy chủ chịu trách nhiệm nhận thư của miền cùng độ ưu tiên (giá trị nhỏ hơn được ưu tiên). NS cho biết máy chủ tên miền có thẩm quyền; PTR dùng cho phân giải ngược từ IP ra tên; TXT chứa văn bản tự do như SPF, xác thực miền, không dùng để chọn máy chủ nhận thư."
  },
  {
    "id": "CS12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức vận chuyển của DNS",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các truy vấn DNS thông thường (phân giải tên) mặc định sử dụng giao thức tầng vận chuyển và cổng nào?",
    "options": [
      "TCP cổng 25",
      "UDP cổng 67",
      "TCP cổng 80",
      "UDP cổng 53"
    ],
    "correctIndex": 3,
    "hint": "Truy vấn DNS nhỏ, cần nhanh nên ưu tiên giao thức không kết nối.",
    "explanation": "Truy vấn DNS thông thường nhỏ và cần phản hồi nhanh nên dùng UDP cổng 53; TCP cổng 53 chỉ dùng khi phản hồi quá lớn hoặc khi chuyển vùng (zone transfer). TCP 80 là HTTP; UDP 67 là cổng của máy chủ DHCP; TCP 25 là SMTP. Ghi nhớ: DNS = 53. Lý do thiết kế: UDP không cần bắt tay ba bước nên một truy vấn DNS chỉ tốn một gói hỏi và một gói trả lời, giúp trang web mở nhanh hơn so với việc thiết lập kết nối TCP trước."
  },
  {
    "id": "CS12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ APIPA",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy tính chạy Windows hiển thị địa chỉ IP 169.254.37.8 khi kết nối mạng. Điều này cho thấy điều gì?",
    "options": [
      "Máy không nhận được phản hồi từ máy chủ DHCP và tự cấp địa chỉ APIPA",
      "Máy đang dùng địa chỉ loopback dành riêng để tự kiểm tra ngăn xếp mạng",
      "Máy đã nhận được địa chỉ công cộng hợp lệ trực tiếp từ nhà cung cấp Internet (ISP)",
      "Máy đã được quản trị viên cấu hình địa chỉ IP tĩnh đúng cách"
    ],
    "correctIndex": 0,
    "hint": "Dải 169.254.0.0/16 là dải link-local tự động của IPv4.",
    "explanation": "Khi gửi DHCP Discover mà không có DHCP Offer nào trả về, Windows tự gán địa chỉ APIPA trong dải 169.254.0.0/16 để vẫn giao tiếp được trong mạng cục bộ nhưng không ra Internet. Địa chỉ này không phải địa chỉ công cộng, không phải loopback (127.0.0.0/8) và không do người dùng cấu hình. Cách xử lý: kiểm tra cáp, DHCP server, rồi chạy ipconfig /renew."
  },
  {
    "id": "CS12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm TCP",
    "category": "application",
    "difficulty": "easy",
    "question": "Đặc điểm nào sau đây đúng với giao thức TCP?",
    "options": [
      "Không có cơ chế kiểm soát lỗi hay xác nhận gói tin",
      "Chỉ dùng cho quảng bá (broadcast) tới mọi máy trong mạng",
      "Hướng kết nối, đảm bảo truyền tin cậy và đúng thứ tự",
      "Không kết nối, không đảm bảo dữ liệu đến nơi hay đúng thứ tự"
    ],
    "correctIndex": 2,
    "hint": "TCP thiết lập kết nối bằng bắt tay trước khi gửi dữ liệu.",
    "explanation": "TCP là giao thức hướng kết nối: thiết lập kết nối bằng bắt tay 3 bước, đánh số thứ tự segment, xác nhận (ACK), truyền lại khi mất gói và kiểm soát luồng, nên dữ liệu đến đủ và đúng thứ tự. Đặc điểm 'không kết nối, không đảm bảo' là của UDP. TCP không dùng cho broadcast và có đầy đủ cơ chế kiểm soát lỗi."
  },
  {
    "id": "CS12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bắt tay ba bước TCP",
    "category": "application",
    "difficulty": "easy",
    "question": "Quá trình bắt tay ba bước (three-way handshake) của TCP gồm các gói tin theo thứ tự nào?",
    "options": [
      "SYN → SYN-ACK → ACK",
      "ACK → SYN → SYN-ACK",
      "SYN-ACK → SYN → ACK",
      "SYN → ACK → SYN-ACK"
    ],
    "correctIndex": 0,
    "hint": "Client mở đầu bằng SYN, server đáp bằng hai cờ cùng lúc.",
    "explanation": "Client gửi SYN (đề nghị kết nối, kèm số thứ tự ban đầu); server trả lời SYN-ACK (xác nhận và gửi số thứ tự của mình); client gửi ACK xác nhận, sau đó dữ liệu được truyền. Các phương án khác đảo thứ tự: server không thể gửi SYN-ACK trước khi nhận SYN, và client không thể ACK trước khi nhận SYN từ server."
  },
  {
    "id": "CS12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Chọn giao thức cho ứng dụng thời gian thực",
    "category": "application",
    "difficulty": "easy",
    "question": "Ứng dụng nào sau đây phù hợp nhất với giao thức UDP?",
    "options": [
      "Tải tập tin cài đặt phần mềm",
      "Gửi email có tệp đính kèm",
      "Gọi thoại/video trực tuyến (VoIP)",
      "Chuyển khoản ngân hàng qua web"
    ],
    "correctIndex": 2,
    "hint": "Ứng dụng chấp nhận mất vài gói nhưng cần độ trễ thấp.",
    "explanation": "Gọi thoại/video thời gian thực ưu tiên độ trễ thấp; mất một vài gói chỉ làm giảm chất lượng thoáng qua, trong khi chờ truyền lại như TCP sẽ gây giật, lag. UDP không cần bắt tay và không truyền lại nên phù hợp. Chuyển khoản, tải tập tin và email đều cần dữ liệu đầy đủ, chính xác tuyệt đối nên dùng TCP."
  },
  {
    "id": "CS12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số cổng 16 bit",
    "category": "application",
    "difficulty": "medium",
    "question": "Số hiệu cổng (port) trong TCP/UDP được biểu diễn bằng bao nhiêu bit, và giá trị lớn nhất là bao nhiêu?",
    "options": [
      "8 bit; 255",
      "16 bit; 65535",
      "32 bit; 4294967295",
      "16 bit; 65536"
    ],
    "correctIndex": 1,
    "hint": "Giá trị lớn nhất của số nhị phân n bit là 2ⁿ − 1.",
    "explanation": "Trường số hiệu cổng trong header TCP/UDP dài 16 bit nên có 2¹⁶ = 65536 giá trị khác nhau, đánh số từ 0 đến 65535; giá trị lớn nhất của một số n bit luôn là 2ⁿ − 1 = 65535. Kết quả 65536 là lỗi lẫn giữa số lượng giá trị với giá trị lớn nhất (vì đếm từ 0). Kích thước 8 bit (tối đa 255) là của một octet trong địa chỉ IPv4, còn 32 bit (tối đa 4294967295) là độ dài cả địa chỉ IPv4 chứ không phải số cổng. Mẹo nhớ: port 16 bit, cổng cuối cùng là 65535."
  },
  {
    "id": "CS12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Dải cổng thông dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Dải số cổng 0 – 1023 được gọi là gì?",
    "options": [
      "Cổng động/riêng (dynamic/ephemeral ports)",
      "Cổng đăng ký (registered ports)",
      "Cổng thông dụng (well-known ports)",
      "Cổng dành riêng cho UDP"
    ],
    "correctIndex": 2,
    "hint": "Các dịch vụ chuẩn như HTTP, DNS, SSH nằm trong dải này.",
    "explanation": "IANA chia cổng thành ba dải: 0-1023 là well-known ports (HTTP 80, HTTPS 443, DNS 53, SSH 22...), 1024-49151 là registered ports (đăng ký cho ứng dụng cụ thể) và 49152-65535 là dynamic/ephemeral ports (hệ điều hành cấp tạm cho phía client). Dải 0-1023 áp dụng cho cả TCP và UDP, không riêng cho UDP."
  },
  {
    "id": "CS12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kết thúc kết nối TCP",
    "category": "application",
    "difficulty": "medium",
    "question": "Cờ nào trong TCP được dùng để một bên báo muốn đóng kết nối một cách bình thường?",
    "options": [
      "FIN",
      "SYN",
      "RST",
      "PSH"
    ],
    "correctIndex": 0,
    "hint": "Quá trình đóng kết nối thường thông qua trao đổi FIN và ACK.",
    "explanation": "Cờ FIN báo bên gửi không còn dữ liệu để gửi; bên kia trả ACK rồi cũng gửi FIN của mình (thường gọi là bắt tay 4 bước để đóng). SYN dùng để mở kết nối. RST là reset, ngắt kết nối đột ngột khi có lỗi. PSH yêu cầu đẩy dữ liệu lên tầng ứng dụng ngay, không liên quan việc đóng kết nối."
  },
  {
    "id": "CS12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sliding window và kiểm soát luồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ chế cửa sổ trượt (sliding window) của TCP chủ yếu giải quyết vấn đề nào?",
    "options": [
      "Chọn đường đi ngắn nhất cho gói tin qua các router trung gian",
      "Phân giải tên miền thành địa chỉ IP cho tất cả các máy trong mạng",
      "Cấp phát địa chỉ IP động cho các máy trạm khi kết nối mạng",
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
    "topic": "Phân biệt các kết nối bằng socket",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Máy khách mở cùng lúc hai kết nối TCP tới máy chủ web 203.0.113.5 cổng 80. Máy chủ phân biệt hai kết nối này nhờ điều gì?",
    "options": [
      "Số cổng đích của hai kết nối khác nhau (không cùng là 80)",
      "Số cổng nguồn (source port) của hai kết nối khác nhau",
      "Hai kết nối bị gộp thành một kết nối duy nhất tại máy chủ",
      "Địa chỉ MAC đích của hai kết nối khác nhau hoàn toàn"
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
    "topic": "Kích thước header TCP và UDP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Header của UDP có kích thước cố định bao nhiêu byte, và so với header TCP tối thiểu (20 byte) thì thế nào?",
    "options": [
      "8 byte, lớn hơn header TCP",
      "40 byte, lớn hơn header TCP",
      "20 byte, bằng header TCP",
      "8 byte, nhỏ hơn header TCP"
    ],
    "correctIndex": 3,
    "hint": "UDP chỉ có 4 trường: cổng nguồn, cổng đích, độ dài, checksum, mỗi trường 2 byte.",
    "explanation": "Header UDP gồm 4 trường 16 bit (source port, destination port, length, checksum) = 4 × 2 = 8 byte cố định. Header TCP tối thiểu 20 byte vì có thêm số thứ tự, số xác nhận, cờ, kích thước cửa sổ... Header nhỏ và không có bắt tay giúp UDP nhẹ và nhanh hơn, đổi lại không có cơ chế tin cậy."
  },
  {
    "id": "CS12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính toán cửa sổ gửi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cửa sổ nhận (window) là 4000 byte, mỗi segment 1000 byte. Bên gửi đã gửi 4 segment (byte 1-4000) và nhận ACK = 2001 (đã nhận đủ byte 1-2000). Bên gửi có thể gửi thêm tối đa bao nhiêu byte mới ngay lúc này (giả sử cửa sổ vẫn là 4000)?",
    "options": [
      "1000 byte",
      "4000 byte",
      "2000 byte",
      "0 byte"
    ],
    "correctIndex": 2,
    "hint": "Lượng dữ liệu chưa được ACK + dữ liệu gửi mới ≤ kích thước cửa sổ.",
    "explanation": "Dữ liệu đã gửi nhưng chưa được xác nhận là byte 2001-4000, tức 4000 − 2000 = 2000 byte. Cửa sổ cho phép tối đa 4000 byte đang chờ ACK, nên bên gửi còn được gửi thêm 4000 − 2000 = 2000 byte (2 segment, byte 4001-6000). Đáp án 4000 sai vì bỏ qua phần chưa ACK; 0 chỉ đúng khi chưa nhận ACK nào, khi đó cửa sổ đã đầy."
  },
  {
    "id": "CS12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Độ dài địa chỉ MAC",
    "category": "theory",
    "difficulty": "easy",
    "question": "Địa chỉ MAC của card mạng có độ dài bao nhiêu bit?",
    "options": [
      "64 bit",
      "32 bit",
      "128 bit",
      "48 bit"
    ],
    "correctIndex": 3,
    "hint": "Thường viết thành 6 cặp số hex, ví dụ 00:1A:2B:3C:4D:5E.",
    "explanation": "Địa chỉ MAC dài 48 bit (6 byte), biểu diễn bằng 12 chữ số thập lục phân (6 cặp). 3 byte đầu là OUI xác định nhà sản xuất, 3 byte sau do nhà sản xuất gán. 32 bit là IPv4, 128 bit là IPv6, 64 bit là độ dài của EUI-64 hoặc Interface ID IPv6. Ví dụ định dạng: 00-1A-2B-3C-4D-5E trên Windows (ipconfig /all, mục Physical Address) hoặc 00:1A:2B:3C:4D:5E trên Linux; 48 bit cho phép 2⁴⁸ ≈ 281 nghìn tỉ địa chỉ khác nhau."
  },
  {
    "id": "CS12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Switch và Router",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thiết bị nào sau đây chuyển tiếp frame dựa trên địa chỉ MAC và hoạt động chủ yếu ở tầng Data Link?",
    "options": [
      "Repeater",
      "Hub",
      "Router",
      "Switch"
    ],
    "correctIndex": 3,
    "hint": "Switch lưu một bảng ánh xạ MAC với cổng.",
    "explanation": "Switch là thiết bị tầng 2 (Data Link): nó học địa chỉ MAC nguồn của mỗi frame, lưu cặp (MAC, cổng) vào bảng MAC (CAM) rồi chuyển frame chỉ ra đúng cổng chứa máy đích nên hiệu suất cao hơn hub. Router làm việc ở tầng 3, dựa vào địa chỉ IP để định tuyến giữa các mạng khác nhau. Hub và Repeater làm việc ở tầng 1 (Physical), chỉ khuếch đại hoặc phát lại tín hiệu ra mọi cổng mà không đọc MAC. Mẹo nhớ: Hub = tầng 1, Switch = tầng 2, Router = tầng 3."
  },
  {
    "id": "CS12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hoạt động của Hub",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi một máy gửi dữ liệu qua Hub, Hub xử lý gói tin như thế nào?",
    "options": [
      "Chọn đường đi tốt nhất dựa trên địa chỉ IP",
      "Mã hóa dữ liệu trước khi gửi",
      "Phát lại tín hiệu ra tất cả các cổng còn lại",
      "Chỉ gửi ra đúng cổng của máy đích"
    ],
    "correctIndex": 2,
    "hint": "Hub không có bộ nhớ ghi nhớ địa chỉ MAC.",
    "explanation": "Hub là thiết bị tầng 1 (Physical) không có bộ nhớ và không hiểu địa chỉ MAC, nên khi nhận tín hiệu ở một cổng nó chỉ biết khuếch đại và phát lại ra tất cả các cổng còn lại; do đó mọi máy đều nhận được dữ liệu dù không phải đích. Tất cả cổng của hub nằm chung một collision domain, nhiều máy truyền cùng lúc sẽ va chạm làm giảm hiệu suất. Chỉ gửi đúng cổng đích là hành vi của switch, chọn đường theo IP là của router, còn hub không mã hóa gì. Vì thế hub hầu như đã bị switch thay thế."
  },
  {
    "id": "CS12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu trúc địa chỉ MAC",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong địa chỉ MAC 00:1A:2B:3C:4D:5E, ba byte đầu 00:1A:2B có ý nghĩa gì?",
    "options": [
      "Địa chỉ mạng (network ID) của mạng LAN chứa card",
      "Mã VLAN mà card mạng này được gán vào",
      "Số hiệu cổng trên switch mà card mạng đang cắm vào",
      "OUI: mã định danh nhà sản xuất card mạng"
    ],
    "correctIndex": 3,
    "hint": "Hai chữ cái đầu của viết tắt này là Organizationally Unique.",
    "explanation": "Địa chỉ MAC 48 bit chia làm hai nửa: 24 bit đầu là OUI (Organizationally Unique Identifier) do IEEE cấp cho từng nhà sản xuất, 24 bit sau do nhà sản xuất tự gán cho từng card mạng; ghép lại giúp MAC duy nhất toàn cầu và có thể tra OUI để biết hãng (ví dụ 00:1A:2B thuộc một hãng nhất định). MAC không chứa thông tin về mạng như IP (phần network ID), cũng không phải số cổng của switch (do switch tự gán) hay mã VLAN (VLAN ID nằm trong thẻ 802.1Q riêng). Mẹo nhớ: nửa đầu = hãng, nửa sau = số seri."
  },
  {
    "id": "CS12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng MAC của switch",
    "category": "theory",
    "difficulty": "medium",
    "question": "Switch xây dựng bảng địa chỉ MAC (CAM table) bằng cách nào?",
    "options": [
      "Ghi lại địa chỉ MAC nguồn của frame nhận được cùng cổng nhận",
      "Hỏi máy chủ DNS của nhà mạng để biết địa chỉ MAC của từng máy",
      "Đọc địa chỉ IP đích trong gói tin để suy ra cổng ra",
      "Nhận bảng cấu hình sẵn từ máy chủ DHCP của mạng"
    ],
    "correctIndex": 0,
    "hint": "Switch tự học (learning) khi có lưu lượng đi qua.",
    "explanation": "Switch tự học bảng MAC (CAM table) bằng cách quan sát lưu lượng: mỗi khi nhận một frame nó ghi MAC nguồn cùng cổng vừa nhận vào bảng, nhờ đó lần sau frame có MAC đích đã biết sẽ được chuyển thẳng ra đúng cổng. Mục trong bảng có thời gian sống (aging time, thường 300 giây) và bị xóa nếu máy im lặng. Switch lớp 2 không đọc địa chỉ IP đích (đó là việc của router), không nhận bảng từ DHCP hay hỏi DNS vì hai dịch vụ đó hoạt động ở tầng ứng dụng. Mẹo nhớ: học theo MAC nguồn, gửi theo MAC đích."
  },
  {
    "id": "CS12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Collision domain và broadcast domain",
    "category": "theory",
    "difficulty": "medium",
    "question": "Một switch 24 cổng chưa cấu hình VLAN, mỗi cổng nối một máy. Số collision domain và số broadcast domain lần lượt là:",
    "options": [
      "1 và 1",
      "1 và 24",
      "24 và 24",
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
    "topic": "VLAN",
    "category": "theory",
    "difficulty": "medium",
    "question": "Công dụng chính của VLAN trên switch là gì?",
    "options": [
      "Chuyển tên miền thành địa chỉ IP cho các máy trong mạng",
      "Mã hóa toàn bộ dữ liệu truyền giữa các máy trong cùng switch",
      "Chia một switch vật lý thành nhiều mạng logic (broadcast domain) tách biệt",
      "Tăng tốc độ truyền tải dữ liệu của cáp mạng giữa các switch"
    ],
    "correctIndex": 2,
    "hint": "VLAN = Virtual LAN.",
    "explanation": "VLAN (Virtual LAN) cho phép chia một switch vật lý thành nhiều mạng logic độc lập, mỗi VLAN là một broadcast domain riêng; ví dụ cổng 1-8 là VLAN 10 Kế toán, cổng 9-16 là VLAN 20 Kỹ thuật. Lợi ích: giảm lưu lượng broadcast, tăng bảo mật vì máy khác VLAN không nhìn thấy nhau ở lớp 2, và linh hoạt khi di chuyển người dùng mà không cần đi lại dây. VLAN không làm cáp nhanh hơn, không phải dịch vụ phân giải tên (DNS) và không tự mã hóa dữ liệu. Muốn liên lạc giữa các VLAN vẫn phải có thiết bị tầng 3."
  },
  {
    "id": "CS12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức STP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giao thức STP (Spanning Tree Protocol) được dùng trên switch nhằm mục đích gì?",
    "options": [
      "Ngăn chặn vòng lặp lớp 2 và hiện tượng bão broadcast",
      "Tăng số lượng cổng vật lý có thể dùng trên switch",
      "Cấp phát địa chỉ IP động cho các máy trạm trong mạng",
      "Phân giải địa chỉ IP thành địa chỉ MAC trong mạng LAN"
    ],
    "correctIndex": 0,
    "hint": "Khi có hai đường nối vòng giữa các switch, frame broadcast có thể quay vòng mãi.",
    "explanation": "Khi các switch được nối dư đường tạo vòng lặp, frame broadcast bị chuyển đi chuyển lại không kết thúc (broadcast storm) làm sập mạng. STP bầu chọn một switch gốc (root bridge) và chặn (blocking) một số cổng dư để tạo cấu trúc cây không vòng, đồng thời giữ đường dự phòng sẵn sàng khi đường chính hỏng. Cấp IP là DHCP; phân giải IP thành MAC là ARP."
  },
  {
    "id": "CS12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Unknown unicast flooding",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Switch nhận một frame có địa chỉ MAC đích chưa có trong bảng MAC. Switch sẽ xử lý thế nào?",
    "options": [
      "Gửi yêu cầu DNS để tìm địa chỉ MAC của máy đích",
      "Gửi frame trả lại đúng cổng nguồn mà nó vừa đến",
      "Gửi frame ra tất cả các cổng trừ cổng đã nhận (flooding)",
      "Hủy frame ngay lập tức vì không biết địa chỉ đích nằm ở cổng nào"
    ],
    "correctIndex": 2,
    "hint": "Switch chưa biết đích nằm ở cổng nào nên chưa thể gửi chọn lọc.",
    "explanation": "Với unicast không xác định, switch flooding frame ra mọi cổng (trừ cổng nhận) trong cùng VLAN. Khi máy đích trả lời, switch ghi nhận MAC nguồn của nó vào bảng và các frame sau được gửi trực tiếp. Hủy frame sẽ làm mất kết nối lần đầu; gửi trả về cổng nguồn không có ý nghĩa; DNS không tham gia vào chuyển mạch lớp 2."
  },
  {
    "id": "CS12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Định tuyến giữa các VLAN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai máy thuộc VLAN 10 và VLAN 20 trên cùng một switch lớp 2 muốn liên lạc với nhau. Cần bổ sung điều gì?",
    "options": [
      "Thêm một hub vào giữa hai máy để chúng nhìn thấy nhau",
      "Không cần gì thêm, switch lớp 2 tự chuyển frame giữa các VLAN",
      "Đặt cả hai máy cùng một địa chỉ MAC để chuyển frame trực tiếp",
      "Một router (router-on-a-stick) hoặc switch lớp 3 để định tuyến giữa các VLAN"
    ],
    "correctIndex": 3,
    "hint": "Mỗi VLAN là một mạng IP riêng, cần thiết bị lớp 3 để chuyển giữa các mạng.",
    "explanation": "Mỗi VLAN là một broadcast domain và thường ứng với một mạng IP riêng; switch lớp 2 không chuyển frame giữa các VLAN. Cần thiết bị tầng 3: router cấu hình các sub-interface (router-on-a-stick) hoặc switch lớp 3 có SVI để định tuyến. Hub không tách VLAN, MAC trùng gây xung đột, và switch lớp 2 chắc chắn không tự chuyển giữa các VLAN."
  },
  {
    "id": "CS12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Giao thức bảo mật của HTTPS",
    "category": "theory",
    "difficulty": "easy",
    "question": "HTTPS đảm bảo tính bảo mật cho dữ liệu truyền giữa trình duyệt và máy chủ web bằng giao thức nào?",
    "options": [
      "SSL/TLS (lớp bảo mật mã hóa nằm giữa HTTP và TCP)",
      "FTP (giao thức truyền tập tin, mặc định không mã hóa)",
      "ICMP (giao thức thông báo lỗi và kiểm tra bằng ping)",
      "SNMP (giao thức quản trị thiết bị mạng từ xa)"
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
    "topic": "Chức năng của firewall",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng chính của tường lửa (firewall) là gì?",
    "options": [
      "Tăng tốc độ đường truyền Internet cho toàn bộ mạng",
      "Lọc lưu lượng mạng vào/ra theo các quy tắc đã đặt",
      "Sao lưu dữ liệu tự động lên máy chủ lưu trữ ngoài",
      "Phân giải tên miền thành địa chỉ IP cho người dùng"
    ],
    "correctIndex": 1,
    "hint": "Firewall giống 'người gác cổng' quyết định cho đi qua hay chặn.",
    "explanation": "Firewall (tường lửa) đóng vai trò người gác cổng giữa mạng nội bộ và mạng ngoài: nó kiểm tra từng gói tin theo bộ quy tắc gồm địa chỉ IP nguồn/đích, số cổng, giao thức và trạng thái kết nối rồi quyết định cho qua (allow) hay chặn (deny/drop), nhờ đó ngăn truy cập trái phép và hạn chế các dịch vụ không cần thiết. Tường lửa không làm tăng tốc đường truyền (thậm chí tốn thêm xử lý), không phân giải tên miền (đó là DNS) và không có chức năng sao lưu. Mẹo nhớ: firewall = lọc theo quy tắc, quy tắc cuối cùng thường là 'chặn tất cả những gì chưa được cho phép'."
  },
  {
    "id": "CS12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Xác thực hai yếu tố",
    "category": "theory",
    "difficulty": "easy",
    "question": "Xác thực hai yếu tố (2FA) yêu cầu người dùng cung cấp những gì?",
    "options": [
      "Mật khẩu viết hoa và một mật khẩu khác viết thường, cùng loại",
      "Hai mật khẩu khác nhau nhưng cùng một loại, nhập lần lượt hai lần",
      "Hai loại bằng chứng khác nhau, ví dụ mật khẩu và mã OTP gửi về điện thoại",
      "Hai lần nhập lại cùng một mật khẩu để chắc chắn không gõ sai"
    ],
    "correctIndex": 2,
    "hint": "Hai yếu tố thuộc hai nhóm khác nhau: cái bạn biết, cái bạn có, cái bạn là.",
    "explanation": "Xác thực hai yếu tố (2FA) yêu cầu hai bằng chứng thuộc hai nhóm khác nhau trong ba nhóm: điều bạn biết (mật khẩu, PIN), điều bạn có (điện thoại nhận OTP, thẻ, khóa bảo mật) và điều bạn là (vân tay, khuôn mặt). Ví dụ: nhập mật khẩu rồi nhập mã OTP gửi về điện thoại. Nhờ vậy dù kẻ xấu biết mật khẩu vẫn không đăng nhập được nếu thiếu yếu tố thứ hai. Hai mật khẩu, mật khẩu hoa/thường hay nhập lại cùng mật khẩu đều chỉ thuộc nhóm 'điều bạn biết' nên vẫn chỉ là một yếu tố. Mẹo nhớ: 2FA = hai LOẠI khác nhau, không phải hai LẦN."
  },
  {
    "id": "CS12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Mã hóa bất đối xứng RSA",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mã hóa bất đối xứng RSA, để gửi bí mật một thông điệp cho Bình, An cần dùng khóa nào?",
    "options": [
      "Khóa công khai của Bình để mã hóa",
      "Khóa công khai của An để mã hóa",
      "Khóa riêng của An để mã hóa",
      "Khóa riêng của Bình để mã hóa"
    ],
    "correctIndex": 0,
    "hint": "Chỉ Bình mới giải mã được nên phải dùng khóa mà chỉ Bình có thể 'mở'.",
    "explanation": "RSA có cặp khóa: khóa công khai (ai cũng biết) và khóa riêng (giữ bí mật). An mã hóa bằng khóa công khai của Bình, và chỉ khóa riêng của Bình mới giải mã được, nên chỉ Bình đọc được. Mã hóa bằng khóa riêng của người gửi là cơ chế chữ ký số (nhằm xác thực, không phải bảo mật). Dùng khóa công khai của chính An thì Bình không giải mã được."
  },
  {
    "id": "CS12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tấn công DDoS",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tấn công DDoS (Distributed Denial of Service) hoạt động như thế nào?",
    "options": [
      "Giả mạo email để lừa người dùng cung cấp thông tin cá nhân",
      "Nhiều máy bị điều khiển cùng gửi lượng yêu cầu khổng lồ làm máy chủ quá tải",
      "Đánh cắp mật khẩu bằng cách thử lần lượt mọi tổ hợp ký tự có thể",
      "Chèn mã độc vào trang web để lấy cookie của người dùng khác"
    ],
    "correctIndex": 1,
    "hint": "Chữ D đầu tiên là Distributed – phân tán từ nhiều nguồn.",
    "explanation": "DDoS (Distributed Denial of Service) là tấn công từ chối dịch vụ phân tán: kẻ tấn công điều khiển một mạng lưới nhiều máy bị nhiễm mã độc (botnet) cùng gửi lượng yêu cầu khổng lồ tới một mục tiêu, làm cạn băng thông hoặc tài nguyên CPU/bộ nhớ khiến người dùng hợp lệ không truy cập được. Chữ D đầu tiên là Distributed nên nguồn tấn công đến từ rất nhiều địa chỉ, khó chặn bằng cách cấm một IP. Dò mọi tổ hợp mật khẩu là brute force, chèn mã để lấy cookie là XSS, giả mạo email lừa người dùng là phishing, đều không nhằm làm quá tải dịch vụ."
  },
  {
    "id": "CS12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tấn công Man-in-the-Middle",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong tấn công Man-in-the-Middle (MitM), kẻ tấn công làm gì?",
    "options": [
      "Chen vào giữa hai bên giao tiếp để nghe lén hoặc sửa nội dung",
      "Mã hóa toàn bộ dữ liệu của nạn nhân rồi đòi tiền chuộc để giải mã",
      "Làm tê liệt máy chủ bằng lượng lớn lưu lượng giả mạo",
      "Thử lần lượt mọi mật khẩu có thể cho đến khi đăng nhập được"
    ],
    "correctIndex": 0,
    "hint": "Hai bên tưởng đang nói chuyện trực tiếp với nhau.",
    "explanation": "MitM đặt kẻ tấn công vào giữa kênh liên lạc (ví dụ qua Wi-Fi giả mạo, ARP spoofing) để đọc trộm, thay đổi hoặc chèn dữ liệu mà hai bên không hay biết. Dùng HTTPS với chứng chỉ hợp lệ giúp phát hiện và chống lại việc này. Làm tê liệt máy chủ bằng lưu lượng giả là DoS, thử mọi mật khẩu là brute force, mã hóa dữ liệu đòi tiền chuộc là ransomware."
  },
  {
    "id": "CS12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Mạng riêng ảo VPN",
    "category": "theory",
    "difficulty": "medium",
    "question": "VPN (Virtual Private Network) cung cấp lợi ích chính nào khi kết nối qua Internet công cộng?",
    "options": [
      "Tăng băng thông thực tế của gói cước",
      "Thay thế hoàn toàn phần mềm diệt virus trên máy tính người dùng",
      "Tự động cấp địa chỉ IP cho mọi thiết bị trong LAN",
      "Tạo đường hầm được mã hóa để truyền dữ liệu an toàn"
    ],
    "correctIndex": 3,
    "hint": "Dữ liệu được 'bọc' và mã hóa trong một đường hầm giữa hai đầu.",
    "explanation": "VPN (Virtual Private Network) tạo một đường hầm (tunnel) được mã hóa giữa thiết bị của người dùng và mạng đích hoặc máy chủ VPN, dù dữ liệu đi qua Internet công cộng. Nhờ vậy nhân viên làm việc từ xa truy cập an toàn vào mạng công ty, và kẻ nghe lén trên Wi-Fi công cộng chỉ thấy dữ liệu đã mã hóa. VPN không tăng băng thông của gói cước (thậm chí có thể chậm hơn do mã hóa), không thay thế DHCP vì không cấp IP cho toàn bộ LAN, và không thay thế phần mềm diệt virus vì không quét mã độc. Giao thức hay gặp: IPsec, OpenVPN, WireGuard."
  },
  {
    "id": "CS12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tính toán RSA đơn giản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho RSA với p = 3, q = 11, e = 3, d = 7 (n = 33). Mã hóa bản rõ M = 4 theo công thức C = Mᵉ mod n, ta được bản mã C bằng:",
    "options": [
      "12",
      "7",
      "64",
      "31"
    ],
    "correctIndex": 3,
    "hint": "Tính 4³ rồi lấy phần dư khi chia cho 33.",
    "explanation": "Với RSA: n = p × q = 3 × 11 = 33, φ(n) = (3 − 1)(11 − 1) = 20, khóa công khai (e, n) = (3, 33), khóa riêng d = 7 vì e × d = 21 ≡ 1 (mod 20). Mã hóa theo công thức C = Mᵉ mod n: C = 4³ mod 33 = 64 mod 33 = 31 (vì 64 − 33 = 31). Kiểm tra bằng giải mã: M = Cᵈ mod n = 31⁷ mod 33, mà 31 ≡ −2 (mod 33) nên (−2)⁷ = −128 ≡ −128 + 132 = 4, đúng bản rõ ban đầu. Kết quả 64 là do chưa lấy phần dư; 12 = 4 × 3 xuất hiện khi lấy nhầm phép nhân thay cho lũy thừa. Mẹo: luôn rút gọn theo mod ở mỗi bước để số nhỏ."
  },
  {
    "id": "CS12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Kết hợp mã hóa đối xứng và bất đối xứng trong TLS",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao TLS thường dùng mã hóa bất đối xứng để trao đổi khóa, sau đó dùng mã hóa đối xứng (như AES) để mã hóa dữ liệu phiên?",
    "options": [
      "Mã hóa bất đối xứng hoàn toàn không cần dùng đến khóa để mã hóa dữ liệu",
      "Mã hóa đối xứng an toàn hơn mã hóa bất đối xứng trong mọi trường hợp sử dụng",
      "Mã hóa đối xứng không thể dùng được để mã hóa lượng dữ liệu lớn",
      "Mã hóa đối xứng nhanh hơn nhiều, còn bất đối xứng giải quyết việc trao đổi khóa an toàn"
    ],
    "correctIndex": 3,
    "hint": "So sánh tốc độ tính toán và vấn đề chia sẻ khóa của hai loại mã hóa.",
    "explanation": "Mã hóa bất đối xứng (RSA, ECDH) giải quyết bài toán chia sẻ khóa qua kênh không an toàn nhưng tính toán chậm. Mã hóa đối xứng (AES) rất nhanh, phù hợp cho lượng dữ liệu lớn nhưng cần hai bên có chung khóa. TLS kết hợp ưu điểm của cả hai: dùng bất đối xứng để thỏa thuận khóa phiên, rồi dùng khóa phiên đối xứng để mã hóa dữ liệu. Phát biểu 'an toàn hơn trong mọi trường hợp' hoặc 'không cần khóa' đều sai."
  },
  {
    "id": "CS12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Chữ ký số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "An muốn ký số một văn bản để Bình có thể xác minh văn bản do chính An gửi và không bị sửa. An cần dùng khóa nào để tạo chữ ký, và Bình dùng khóa nào để kiểm tra?",
    "options": [
      "An ký bằng khóa công khai của Bình; Bình kiểm tra bằng khóa riêng của Bình",
      "An ký bằng khóa công khai của An; Bình kiểm tra bằng khóa riêng của An",
      "An ký bằng khóa riêng của An; Bình kiểm tra bằng khóa công khai của An",
      "An ký bằng khóa riêng của Bình; Bình kiểm tra bằng khóa công khai của An"
    ],
    "correctIndex": 2,
    "hint": "Chỉ An mới được tạo chữ ký nên phải dùng khóa chỉ An sở hữu; ai cũng kiểm tra được nên dùng khóa công khai.",
    "explanation": "Chữ ký số đảo vai trò khóa so với mã hóa bảo mật: người gửi ký (mã hóa giá trị băm của văn bản) bằng khóa riêng của mình, ai cũng có thể kiểm tra bằng khóa công khai của người gửi. Nếu kiểm tra khớp, văn bản chắc chắn do An ký (xác thực, chống chối bỏ) và chưa bị sửa (toàn vẹn). Các phương án còn lại dùng sai khóa nên Bình không thể kiểm tra, hoặc khóa riêng của người khác bị lộ."
  },
  {
    "id": "CS12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh ping",
    "category": "application",
    "difficulty": "easy",
    "question": "Lệnh ping dùng để làm gì?",
    "options": [
      "Hiển thị toàn bộ cấu hình địa chỉ IP của card mạng",
      "Xem bảng ánh xạ địa chỉ IP sang địa chỉ MAC (ARP)",
      "Liệt kê các cổng đang mở và các kết nối đang lắng nghe trên máy tính",
      "Kiểm tra khả năng kết nối tới một máy bằng gói ICMP Echo"
    ],
    "correctIndex": 3,
    "hint": "Nó gửi yêu cầu và đo thời gian phản hồi.",
    "explanation": "ping gửi gói ICMP Echo Request đến địa chỉ đích và chờ ICMP Echo Reply, hiển thị thời gian khứ hồi (RTT) và tỷ lệ mất gói. Xem cấu hình IP dùng ipconfig, xem bảng ARP dùng arp -a, liệt kê cổng dùng netstat. Ví dụ lệnh: ping 8.8.8.8 -n 4 gửi đúng 4 gói trên Windows (trên Linux dùng -c 4); kết quả 'Reply from' là thành công, 'Request timed out' nghĩa là không nhận được phản hồi."
  },
  {
    "id": "CS12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh tracert",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên Windows, lệnh nào hiển thị lần lượt các router mà gói tin đi qua để tới đích?",
    "options": [
      "tracert",
      "netstat",
      "nslookup",
      "ipconfig"
    ],
    "correctIndex": 0,
    "hint": "Trên Linux/macOS lệnh tương ứng là traceroute.",
    "explanation": "tracert (Windows; traceroute trên Linux/macOS) gửi các gói có TTL tăng dần 1, 2, 3...: router đầu tiên giảm TTL về 0 và trả thông báo ICMP Time Exceeded, rồi đến router thứ hai... nên máy gửi liệt kê được từng chặng (hop) cùng thời gian phản hồi tới đích. Dùng để xác định chặng nào bị chậm hoặc không thông. ipconfig chỉ hiển thị cấu hình IP của chính máy, nslookup truy vấn DNS để phân giải tên và netstat liệt kê kết nối/cổng của máy, không lệnh nào vẽ ra đường đi. Mẹo nhớ: tracert = trace route (lần theo tuyến đường)."
  },
  {
    "id": "CS12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh ipconfig /all",
    "category": "application",
    "difficulty": "easy",
    "question": "Lệnh nào cho phép xem đầy đủ cấu hình mạng gồm địa chỉ MAC, IP, subnet mask, gateway, DNS, DHCP của máy Windows?",
    "options": [
      "ipconfig /all",
      "ping -t",
      "arp -s",
      "nslookup -all"
    ],
    "correctIndex": 0,
    "hint": "Thêm tham số /all vào lệnh xem cấu hình IP.",
    "explanation": "Lệnh ipconfig thông thường chỉ hiển thị địa chỉ IP, subnet mask và default gateway. Thêm tham số /all sẽ hiển thị đầy đủ: tên máy, địa chỉ vật lý (MAC), trạng thái DHCP (có bật hay không), địa chỉ máy chủ DHCP và DNS, thời điểm bắt đầu/hết hạn thuê địa chỉ. Các lệnh còn lại làm việc khác: ping -t ping liên tục đến khi dừng, arp -s thêm một bản ghi ARP tĩnh, và nslookup -all không phải cách xem cấu hình mạng của máy. Mẹo nhớ: ipconfig /all = 'xem tất cả' về thẻ mạng; ipconfig /renew để xin lại IP từ DHCP."
  },
  {
    "id": "CS12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh nslookup",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh nslookup www.example.com thực hiện nhiệm vụ gì?",
    "options": [
      "Gửi gói ICMP Echo đến tên miền để đo thời gian phản hồi",
      "Hiển thị đường đi qua các router tới tên miền đó",
      "Truy vấn máy chủ DNS để lấy địa chỉ IP của tên miền",
      "Mở cổng 53 trên máy tính để nhận truy vấn DNS"
    ],
    "correctIndex": 2,
    "hint": "Tên lệnh là Name Server lookup.",
    "explanation": "nslookup gửi truy vấn đến máy chủ DNS (mặc định là DNS đang cấu hình) và hiển thị kết quả phân giải như bản ghi A/AAAA/MX. Gửi ICMP là việc của ping, hiển thị đường đi là của tracert. nslookup không mở cổng nào trên máy. Ví dụ: nslookup www.google.com hiển thị tên và địa chỉ của máy chủ DNS đang dùng, sau đó là các địa chỉ IP tương ứng; có thể thêm tham số như nslookup www.google.com 8.8.8.8 để hỏi trực tiếp DNS của Google."
  },
  {
    "id": "CS12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh netstat",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh netstat -an dùng để làm gì?",
    "options": [
      "Xem bảng định tuyến của router mà máy đang sử dụng",
      "Liệt kê các kết nối và cổng đang lắng nghe dưới dạng số",
      "Đổi địa chỉ IP của máy sang địa chỉ khác trong mạng",
      "Quét và sửa lỗi hệ thống tệp trên ổ đĩa cứng của máy tính"
    ],
    "correctIndex": 1,
    "hint": "Tham số -a là all, -n là hiển thị địa chỉ và cổng ở dạng số.",
    "explanation": "netstat -an hiển thị mọi kết nối TCP/UDP và các cổng đang LISTENING cùng trạng thái (ESTABLISHED, TIME_WAIT...) với địa chỉ/cổng dạng số, không phân giải tên. Dùng để kiểm tra dịch vụ đang mở cổng nào hoặc phát hiện kết nối lạ. Muốn xem bảng định tuyến dùng route print; đổi IP dùng cấu hình mạng; quét ổ đĩa dùng chkdsk."
  },
  {
    "id": "CS12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Lệnh arp",
    "category": "application",
    "difficulty": "medium",
    "question": "Lệnh arp -a hiển thị thông tin gì?",
    "options": [
      "Danh sách các tên miền mà máy đã truy cập gần đây",
      "Bảng ánh xạ địa chỉ IP sang địa chỉ MAC trên máy",
      "Tốc độ đường truyền hiện tại của card mạng",
      "Danh sách các cổng đang mở trên toàn Internet"
    ],
    "correctIndex": 1,
    "hint": "ARP = Address Resolution Protocol.",
    "explanation": "ARP (Address Resolution Protocol) phân giải địa chỉ IP thành địa chỉ MAC trong cùng mạng LAN, và hệ điều hành lưu kết quả trong bộ nhớ đệm ARP để khỏi hỏi lại. Lệnh arp -a in toàn bộ bảng này gồm địa chỉ IP, địa chỉ MAC và kiểu (dynamic hay static), hữu ích để phát hiện xung đột IP hoặc dấu hiệu ARP spoofing (một IP bất ngờ ứng với MAC lạ). Danh sách tên miền đã truy cập nằm ở bộ nhớ đệm DNS (ipconfig /displaydns), tốc độ đường truyền cần công cụ đo riêng, còn cổng mở xem bằng netstat; không có thông tin nào trong số đó thuộc bảng ARP."
  },
  {
    "id": "CS12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Kiểm tra ngăn xếp TCP/IP cục bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả ping 127.0.0.1 thành công cho biết điều gì?",
    "options": [
      "Máy chủ DNS đang hoạt động và phân giải được tên",
      "Ngăn xếp TCP/IP trên máy đang hoạt động bình thường",
      "Router mặc định (default gateway) đang hoạt động tốt",
      "Máy đã kết nối được ra Internet bình thường"
    ],
    "correctIndex": 1,
    "hint": "Địa chỉ loopback không ra khỏi máy tính.",
    "explanation": "127.0.0.1 là địa chỉ loopback: gói tin không đi ra card mạng mà được xử lý ngay trong ngăn xếp TCP/IP của hệ điều hành. Ping thành công chỉ chứng tỏ phần mềm TCP/IP trên máy hoạt động. Để kiểm tra Internet phải ping tới địa chỉ ngoài (ví dụ 8.8.8.8), kiểm tra router thì ping default gateway, còn DNS thì dùng nslookup."
  },
  {
    "id": "CS12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phân tích sự cố DNS",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy ping 8.8.8.8 thành công nhưng ping www.google.com báo 'could not find host'. Nguyên nhân khả dĩ nhất là gì?",
    "options": [
      "Cáp mạng bị đứt hoặc lỏng đầu nối RJ45 giữa máy và switch",
      "Địa chỉ IP của máy bị trùng với một máy khác trong mạng",
      "Lỗi phân giải tên miền (cấu hình DNS sai hoặc máy chủ DNS không hoạt động)",
      "Card mạng của máy bị hỏng hoàn toàn nên không gửi được gói nào"
    ],
    "correctIndex": 2,
    "hint": "Ping bằng IP được nghĩa là kết nối mạng vẫn thông; phần còn thiếu là việc đổi tên thành IP.",
    "explanation": "Ping IP 8.8.8.8 thành công nghĩa là cáp, card mạng, gateway và đường ra Internet đều tốt. Ping bằng tên thất bại chứng tỏ bước phân giải tên miền thành IP không thành công, tức máy chủ DNS cấu hình sai hoặc không phản hồi. Cách kiểm tra tiếp: chạy nslookup www.google.com, thử đổi DNS sang 8.8.8.8. Cáp đứt hay card hỏng sẽ khiến ping IP cũng thất bại."
  },
  {
    "id": "CS12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đọc kết quả tracert",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chạy tracert, chặng thứ 3 hiển thị 'Request timed out' nhưng chặng 4 và các chặng sau vẫn phản hồi bình thường. Nhận định nào đúng?",
    "options": [
      "Mạng đã bị đứt hoàn toàn tại chặng 3 nên gói không đi qua được",
      "Router ở chặng 3 có thể chặn hoặc không trả lời ICMP, đường truyền vẫn thông",
      "Máy đích không tồn tại nên không thể trả lời gói tin nào",
      "Máy tính của bạn đã mất kết nối Internet từ chặng đầu tiên"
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
    "topic": "Tính số router từ TTL",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Máy chủ gốc đặt TTL khởi tạo là 128. Khi ping, máy bạn nhận phản hồi có TTL = 117. Gói phản hồi đã đi qua khoảng bao nhiêu router?",
    "options": [
      "11",
      "10",
      "12",
      "117"
    ],
    "correctIndex": 0,
    "hint": "Mỗi router giảm TTL đi 1.",
    "explanation": "Mỗi router mà gói tin đi qua giảm TTL đi 1, nên số router = TTL ban đầu − TTL còn lại. Windows thường khởi tạo TTL = 128 và đề cho biết giá trị này, vậy số router đã đi qua là 128 − 117 = 11. Kết quả 10 hoặc 12 là lệch một bước do tính nhầm số chặng; còn 117 chỉ là giá trị TTL còn lại khi gói về tới máy, không phải số router. Lưu ý: nếu TTL nhận về là 117 thì không thể suy ra khởi tạo là 64 (vì 64 < 117); cần đoán mốc khởi tạo gần nhất lớn hơn TTL nhận được (64, 128 hoặc 255). Linux/macOS thường dùng 64."
  },
  {
    "id": "CS12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "PDU của tầng Network",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đơn vị dữ liệu (PDU) ở tầng Network (tầng 3) của mô hình OSI được gọi là gì?",
    "options": [
      "Frame",
      "Bit",
      "Packet",
      "Segment"
    ],
    "correctIndex": 2,
    "hint": "Tầng 4: Segment, tầng 3: ?, tầng 2: Frame.",
    "explanation": "Tầng Network đóng gói segment từ tầng Transport kèm header IP thành Packet (gói tin). Segment thuộc tầng Transport, Frame thuộc tầng Data Link, Bit thuộc tầng Physical. Nhớ chuỗi đóng gói: Data → Segment → Packet → Frame → Bits. Mẹo nhớ theo số tầng: tầng 4 là Segment, tầng 3 là Packet, tầng 2 là Frame, tầng 1 là Bit; router làm việc với Packet nên bảng định tuyến chứa địa chỉ IP."
  },
  {
    "id": "CS12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Địa chỉ IP riêng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Địa chỉ nào sau đây là địa chỉ IPv4 riêng (không định tuyến trên Internet)?",
    "options": [
      "172.32.1.1",
      "8.8.8.8",
      "203.0.113.7",
      "10.255.1.1"
    ],
    "correctIndex": 3,
    "hint": "Ba dải riêng: 10.x.x.x, 172.16-31.x.x, 192.168.x.x.",
    "explanation": "Ba dải địa chỉ IPv4 riêng theo RFC 1918 là 10.0.0.0/8 (10.0.0.0-10.255.255.255), 172.16.0.0/12 (172.16.0.0-172.31.255.255) và 192.168.0.0/16. Địa chỉ 10.255.1.1 nằm trong dải 10.x.x.x nên là địa chỉ riêng, không được định tuyến trên Internet. 8.8.8.8 là máy chủ DNS công cộng của Google; 172.32.1.1 vượt quá giới hạn 172.31 của dải riêng nên là địa chỉ công cộng; 203.0.113.7 thuộc dải TEST-NET-3 dùng cho tài liệu và cũng không phải dải riêng. Mẹo nhớ: 172 chỉ riêng từ 16 đến 31."
  },
  {
    "id": "CS12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Cổng DNS",
    "category": "exam",
    "difficulty": "easy",
    "question": "Dịch vụ DNS mặc định lắng nghe trên cổng nào?",
    "options": [
      "110",
      "53",
      "443",
      "25"
    ],
    "correctIndex": 1,
    "hint": "Cổng nhỏ hơn 100, cùng số với dịch vụ phân giải tên miền.",
    "explanation": "DNS dùng cổng 53 (UDP cho truy vấn thông thường, TCP cho chuyển vùng hoặc phản hồi lớn). 25 là SMTP, 110 là POP3, 443 là HTTPS. Ví dụ lệnh: nslookup www.example.com gửi truy vấn tới cổng 53 của máy chủ DNS; nếu tường lửa chặn cổng 53 thì máy không phân giải được tên miền dù vẫn ping được bằng địa chỉ IP. Cổng 25 là SMTP, 110 là POP3, 443 là HTTPS."
  },
  {
    "id": "CS12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tính subnet /27",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạng 192.168.1.0/27 có subnet mask và số host hợp lệ lần lượt là:",
    "options": [
      "255.255.255.224; 32 host",
      "255.255.255.192; 62 host",
      "255.255.255.224; 30 host",
      "255.255.255.240; 14 host"
    ],
    "correctIndex": 2,
    "hint": "27 = 24 + 3 bit mượn; số bit host còn lại là 5.",
    "explanation": "Prefix /27 nghĩa là 27 bit đầu là phần mạng; octet cuối có 3 bit 1 nên mask = 128 + 64 + 32 = 224, tức 255.255.255.224. Số bit host còn lại 32 − 27 = 5 nên mỗi mạng con có 2⁵ = 32 địa chỉ, trừ địa chỉ mạng và broadcast còn 2⁵ − 2 = 30 host hợp lệ. Kết quả 32 host là quên trừ 2; mask .240 (/28) chỉ cho 14 host; mask .192 (/26) cho 62 host. Block size 256 − 224 = 32 nên các mạng liên tiếp là .0, .32, .64, ... Mẹo: tăng 1 prefix thì số host gần như giảm một nửa (/26 → 62, /27 → 30, /28 → 14)."
  },
  {
    "id": "CS12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh TCP và UDP",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào đúng về sự khác nhau giữa TCP và UDP?",
    "options": [
      "UDP có bắt tay 3 bước (SYN, SYN-ACK, ACK) còn TCP thì không có",
      "Cả hai giao thức đều đảm bảo dữ liệu đến đúng thứ tự gửi",
      "TCP có bắt tay và truyền lại gói mất; UDP không kết nối, không đảm bảo",
      "TCP không có số thứ tự còn UDP có số thứ tự cho từng gói"
    ],
    "correctIndex": 2,
    "hint": "Nhớ SYN, SYN-ACK, ACK là của giao thức nào.",
    "explanation": "TCP là giao thức hướng kết nối: bắt tay ba bước (SYN, SYN-ACK, ACK), đánh số thứ tự byte, xác nhận bằng ACK và truyền lại khi mất gói nên dữ liệu đến đủ và đúng thứ tự. UDP là giao thức không kết nối: không bắt tay, header chỉ 8 byte, không đảm bảo đến nơi hay đúng thứ tự, vì vậy nhanh và phù hợp ứng dụng thời gian thực như gọi thoại, DNS. Các phát biểu đảo vai trò (UDP có bắt tay, TCP không có số thứ tự) hoặc nói cả hai đều bảo đảm thứ tự đều sai. Mẹo nhớ: SYN, SYN-ACK, ACK chỉ có ở TCP; gặp ứng dụng cần độ trễ thấp hơn độ chính xác thì nghĩ đến UDP."
  },
  {
    "id": "CS12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Phân biệt Switch và Router",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào về Switch và Router là đúng?",
    "options": [
      "Switch chuyển frame theo MAC trong một mạng; Router định tuyến gói tin theo IP giữa các mạng",
      "Router dùng địa chỉ MAC để chọn đường giữa các mạng; Switch dùng địa chỉ IP",
      "Cả hai đều hoạt động ở tầng Physical",
      "Switch phân chia broadcast domain mặc định, Router thì không"
    ],
    "correctIndex": 0,
    "hint": "Tầng 2 dùng MAC, tầng 3 dùng IP.",
    "explanation": "Switch (tầng 2) học MAC và chuyển frame trong cùng một mạng LAN; Router (tầng 3) dựa trên địa chỉ IP và bảng định tuyến để chuyển gói giữa các mạng khác nhau. Router tách broadcast domain theo từng cổng, còn switch không VLAN thì giữ nguyên một broadcast domain. Phương án nói cả hai ở tầng Physical sai: đó là Hub/Repeater."
  },
  {
    "id": "CS12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn IPv6 link-local",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng rút gọn đúng của fe80:0000:0000:0000:0202:b3ff:fe1e:8329 là:",
    "options": [
      "fe80::0202:b3ff:fe1e:8329::",
      "fe80::202:b3ff:fe1e:8329",
      "fe80:0:0:0:202::b3ff:fe1e:8329",
      "fe8::202:b3ff:fe1e:8329"
    ],
    "correctIndex": 1,
    "hint": "Thay ba nhóm 0000 liên tiếp bằng '::' và bỏ số 0 đầu của nhóm 0202.",
    "explanation": "Ba nhóm 0000 liên tiếp được thay bằng '::' (chỉ một lần), nhóm 0202 bỏ số 0 đứng đầu thành 202. Kết quả: fe80::202:b3ff:fe1e:8329. Phương án có hai '::' là không hợp lệ; không được bỏ số 0 ở cuối nhóm như fe80 → fe8 vì làm đổi giá trị. Mẹo kiểm tra lại: sau khi rút gọn, đếm số nhóm còn lại rồi cộng thêm số nhóm đã thay bằng '::' phải ra đúng 8 nhóm; ở đây 5 nhóm viết ra cộng 3 nhóm 0 là 8."
  },
  {
    "id": "CS12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tính địa chỉ mạng và broadcast",
    "category": "exam",
    "difficulty": "hard",
    "question": "Địa chỉ mạng và địa chỉ broadcast của máy 10.10.10.200/27 lần lượt là:",
    "options": [
      "10.10.10.192 và 10.10.10.255",
      "10.10.10.192 và 10.10.10.223",
      "10.10.10.200 và 10.10.10.231",
      "10.10.10.160 và 10.10.10.191"
    ],
    "correctIndex": 1,
    "hint": "/27 → block size 32 ở octet cuối; tìm bội số của 32 gần 200 nhất mà không vượt quá.",
    "explanation": "Mask /27 = 255.255.255.224 nên block size ở octet cuối là 256 − 224 = 32, các mạng con là 0, 32, 64, 96, 128, 160, 192, 224. Địa chỉ 200 nằm trong khối 192-223, vậy địa chỉ mạng là 10.10.10.192 và broadcast là 10.10.10.223 (192 + 32 − 1), host hợp lệ từ .193 đến .222. Cặp có broadcast .255 chỉ đúng khi mask là /26 (khối 192-255); cặp .160-.191 là mạng liền trước; cặp bắt đầu từ .200 sai vì .200 là một host chứ không phải địa chỉ mạng. Mẹo: network = bội số lớn nhất của block size không vượt quá giá trị octet, broadcast = network + block size − 1."
  },
  {
    "id": "CS12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Trình tự khi truy cập trang web HTTPS",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi người dùng gõ https://www.example.com vào trình duyệt, trình tự các bước chính ở mức giao thức là:",
    "options": [
      "Bắt tay TCP → gửi yêu cầu HTTP → phân giải DNS → bắt tay TLS",
      "Bắt tay TLS → phân giải DNS → bắt tay TCP → gửi yêu cầu HTTP",
      "Gửi yêu cầu HTTP → phân giải DNS → bắt tay TCP → bắt tay TLS",
      "Phân giải DNS → bắt tay TCP → bắt tay TLS → gửi yêu cầu HTTP"
    ],
    "correctIndex": 3,
    "hint": "Phải biết IP trước, rồi mới kết nối, rồi mới mã hóa, rồi mới trao đổi HTTP.",
    "explanation": "Trước hết trình duyệt cần địa chỉ IP nên phân giải tên bằng DNS; sau đó thiết lập kết nối TCP tới cổng 443 bằng bắt tay 3 bước; tiếp theo thực hiện bắt tay TLS (thỏa thuận thuật toán, xác thực chứng chỉ, trao đổi khóa); cuối cùng gửi yêu cầu HTTP đã được mã hóa. Các trình tự khác sai vì thao tác sau phụ thuộc kết quả của bước trước (không thể TLS khi chưa có kết nối TCP)."
  },
  {
    "id": "CS12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Chia mạng con từ /16",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chia mạng 172.16.0.0/16 thành 8 mạng con có kích thước bằng nhau. Prefix mới và số host hợp lệ mỗi mạng con là:",
    "options": [
      "/18; 16382 host",
      "/19; 8192 host",
      "/19; 8190 host",
      "/20; 4094 host"
    ],
    "correctIndex": 2,
    "hint": "8 = 2³ nên mượn 3 bit; số bit host còn lại là 13.",
    "explanation": "Cần 8 mạng con = 2³ nên mượn 3 bit: 16 + 3 = /19. Còn 32 − 19 = 13 bit host, mỗi mạng có 2¹³ − 2 = 8192 − 2 = 8190 host hợp lệ. '8192 host' quên trừ 2. /18 chỉ tạo 4 mạng con (16382 host), /20 tạo 16 mạng con (4094 host). Kiểm tra bằng cách đếm: 8 mạng con × 8190 host ≈ 65520 địa chỉ host, gần bằng 65534 host của /16 ban đầu (phần chênh là địa chỉ mạng và broadcast của mỗi mạng con)."
  },
  {
    "id": "CS12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Cấu trúc bảng quan hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mô hình dữ liệu quan hệ, mỗi hàng (dòng) của một bảng thường được gọi là gì?",
    "options": [
      "Bản ghi (record/tuple)",
      "Miền giá trị (domain)",
      "Thuộc tính (attribute)",
      "Khóa ngoại"
    ],
    "correctIndex": 0,
    "hint": "Cột là thuộc tính, còn hàng chứa toàn bộ thông tin của một đối tượng.",
    "explanation": "Trong mô hình quan hệ, dữ liệu được tổ chức thành bảng (quan hệ): mỗi hàng là một bản ghi (record, còn gọi là bộ - tuple) lưu toàn bộ thông tin của một đối tượng, ví dụ một học sinh; mỗi cột là một thuộc tính (attribute) mô tả một đặc điểm như HoTen hay NgaySinh. Thuộc tính là cột chứ không phải hàng; khóa ngoại là cột tham chiếu sang bảng khác để tạo liên kết; miền giá trị (domain) là tập các giá trị hợp lệ của một thuộc tính (ví dụ điểm từ 0 đến 10). Mẹo nhớ: hàng = bản ghi = tuple, cột = thuộc tính."
  },
  {
    "id": "CS12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hệ quản trị CSDL",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần mềm nào sau đây là hệ quản trị cơ sở dữ liệu quan hệ (RDBMS)?",
    "options": [
      "Google Chrome",
      "VLC Media Player",
      "Photoshop",
      "MySQL"
    ],
    "correctIndex": 3,
    "hint": "Hệ này lưu dữ liệu trong bảng và dùng ngôn ngữ SQL.",
    "explanation": "MySQL là RDBMS mã nguồn mở phổ biến, cùng nhóm với PostgreSQL, Oracle, SQL Server, SQLite. Photoshop là phần mềm xử lý ảnh, Chrome là trình duyệt web, VLC là trình phát đa phương tiện; ba phần mềm này không quản lý cơ sở dữ liệu quan hệ. Phân biệt: RDBMS lưu dữ liệu thành bảng và truy vấn bằng SQL, ví dụ MySQL, PostgreSQL, SQL Server; trong khi MongoDB là hệ quản trị CSDL NoSQL lưu tài liệu dạng JSON chứ không dùng bảng."
  },
  {
    "id": "CS12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lực lượng và bậc của quan hệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bảng SINHVIEN có 5 cột và 200 hàng. Bậc (degree) và lực lượng (cardinality) của quan hệ này là bao nhiêu?",
    "options": [
      "Bậc 5; lực lượng 200",
      "Bậc 200; lực lượng 200",
      "Bậc 5; lực lượng 5",
      "Bậc 200; lực lượng 5"
    ],
    "correctIndex": 0,
    "hint": "Bậc đếm số thuộc tính (cột), lực lượng đếm số bộ (hàng).",
    "explanation": "Bậc (degree) của một quan hệ là số thuộc tính, tức số cột = 5. Lực lượng (cardinality) là số bộ, tức số hàng = 200. Hai phương án đảo vai trò hai khái niệm là lỗi hay gặp. Ví dụ thực tế: thêm một sinh viên mới làm cardinality tăng 1 (201 hàng) nhưng degree vẫn 5; thêm cột Email làm degree thành 6 còn cardinality giữ nguyên 200."
  },
  {
    "id": "CS12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất ACID - Atomicity",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong bộ tính chất ACID của giao dịch (transaction), chữ A (Atomicity) có nghĩa là gì?",
    "options": [
      "Giao dịch hoặc thực hiện toàn bộ hoặc không thực hiện gì cả",
      "Dữ liệu đã lưu không bị mất khi hệ thống lỗi",
      "Dữ liệu luôn thỏa mãn mọi ràng buộc",
      "Các giao dịch chạy đồng thời không ảnh hưởng nhau"
    ],
    "correctIndex": 0,
    "hint": "Atomic nghĩa là nguyên tử, không thể chia nhỏ.",
    "explanation": "Atomicity (nguyên tử): giao dịch là một khối không thể chia, hoặc mọi thao tác đều thành công, hoặc nếu có lỗi thì hoàn tác toàn bộ (rollback). Ràng buộc luôn được thỏa là Consistency (nhất quán), giao dịch đồng thời không ảnh hưởng nhau là Isolation (cô lập), dữ liệu đã lưu không mất khi lỗi là Durability (bền vững)."
  },
  {
    "id": "CS12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất ACID - Isolation và Durability",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong ACID, tính chất đảm bảo 'các giao dịch thực hiện đồng thời không gây nhiễu lẫn nhau, như thể chạy tuần tự' là:",
    "options": [
      "Durability (bền vững)",
      "Isolation (cô lập)",
      "Atomicity (nguyên tử)",
      "Consistency (nhất quán)"
    ],
    "correctIndex": 1,
    "hint": "Isolated nghĩa là bị cách ly với phần còn lại.",
    "explanation": "Isolation bảo đảm kết quả của các giao dịch đồng thời giống như khi chúng chạy lần lượt, tránh hiện tượng đọc dữ liệu chưa commit hay ghi đè lẫn nhau. Durability đảm bảo dữ liệu đã commit vẫn tồn tại sau sự cố; Atomicity là 'tất cả hoặc không gì'; Consistency đưa CSDL từ trạng thái hợp lệ này sang trạng thái hợp lệ khác."
  },
  {
    "id": "CS12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mô hình thực thể - liên kết",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mô hình thực thể - liên kết (ER), ba thành phần cơ bản là:",
    "options": [
      "Khóa chính, khóa ngoại, chỉ mục",
      "Thực thể, thuộc tính, mối liên kết",
      "Bảng, khung nhìn, thủ tục",
      "Máy chủ, máy khách, giao thức"
    ],
    "correctIndex": 1,
    "hint": "ER viết tắt của Entity - Relationship.",
    "explanation": "Mô hình thực thể - liên kết (ER) có ba thành phần: thực thể (Entity) là đối tượng cần quản lý như SINHVIEN, LOP; thuộc tính (Attribute) là đặc điểm của thực thể như MaSV, HoTen; mối liên kết (Relationship) mô tả cách các thực thể liên quan, ví dụ SINHVIEN học trong LOP. Từ sơ đồ ER ta chuyển sang các bảng: thực thể thành bảng, thuộc tính thành cột, mối liên kết thành khóa ngoại hoặc bảng trung gian. Các nhóm còn lại là khái niệm khác: bảng/khung nhìn/thủ tục là đối tượng của SQL, khóa/chỉ mục là cơ chế ràng buộc và tối ưu, máy chủ/máy khách/giao thức thuộc mạng máy tính."
  },
  {
    "id": "CS12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Nhóm lệnh DCL",
    "category": "theory",
    "difficulty": "medium",
    "question": "Câu lệnh GRANT SELECT ON HOCSINH TO an; thuộc nhóm lệnh nào của SQL?",
    "options": [
      "TCL (Transaction Control Language)",
      "DDL (Data Definition Language)",
      "DML (Data Manipulation Language)",
      "DCL (Data Control Language)"
    ],
    "correctIndex": 3,
    "hint": "Lệnh này cấp quyền cho người dùng.",
    "explanation": "DCL gồm GRANT và REVOKE để cấp và thu hồi quyền truy cập. DDL gồm CREATE, ALTER, DROP định nghĩa cấu trúc; DML gồm INSERT, UPDATE, DELETE, SELECT thao tác dữ liệu; TCL gồm COMMIT, ROLLBACK, SAVEPOINT điều khiển giao dịch. Ví dụ cặp lệnh: GRANT SELECT ON HOCSINH TO an; cho phép an đọc dữ liệu, và REVOKE SELECT ON HOCSINH FROM an; thu hồi quyền đó. Mẹo nhớ: C trong DCL là Control (kiểm soát quyền)."
  },
  {
    "id": "CS12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "SQL là ngôn ngữ khai báo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào về ngôn ngữ SQL là đúng?",
    "options": [
      "SQL không phân biệt thao tác đọc và ghi dữ liệu",
      "SQL là ngôn ngữ khai báo: mô tả dữ liệu cần lấy chứ không mô tả các bước thực hiện",
      "SQL chỉ dùng để thiết kế giao diện web",
      "SQL bắt buộc lập trình viên viết vòng lặp để duyệt từng dòng"
    ],
    "correctIndex": 1,
    "hint": "Bạn nói 'muốn gì', hệ quản trị tự quyết định 'làm thế nào'.",
    "explanation": "SQL là ngôn ngữ khai báo (declarative): người dùng chỉ mô tả kết quả mong muốn (ví dụ SELECT HoTen FROM HOCSINH WHERE Diem >= 8), còn bộ tối ưu truy vấn của DBMS tự chọn kế hoạch thực thi (dùng chỉ mục, thứ tự join...). Do đó không cần viết vòng lặp duyệt từng dòng. SQL không dùng để dựng giao diện và có các nhóm lệnh riêng cho đọc và ghi."
  },
  {
    "id": "CS12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Ưu điểm của CSDL so với tệp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với lưu dữ liệu bằng các tệp rời rạc, ưu điểm nào sau đây là của hệ quản trị CSDL quan hệ?",
    "options": [
      "Giảm dư thừa dữ liệu và đảm bảo toàn vẹn nhờ ràng buộc và khóa",
      "Không cần thiết kế cấu trúc dữ liệu (lược đồ) trước khi lưu",
      "Không cần phân quyền người dùng khi nhiều người truy cập",
      "Dữ liệu luôn nhỏ hơn dung lượng 1 MB nên không tốn bộ nhớ"
    ],
    "correctIndex": 0,
    "hint": "Khóa chính, khóa ngoại và ràng buộc giúp dữ liệu nhất quán.",
    "explanation": "RDBMS cho phép chia dữ liệu thành các bảng liên kết bằng khóa, nhờ vậy giảm trùng lặp, giữ toàn vẹn tham chiếu, hỗ trợ truy vấn bằng SQL, giao dịch ACID, kiểm soát truy cập đồng thời và phân quyền. Thiết kế lược đồ vẫn là bước bắt buộc, dung lượng không bị giới hạn 1 MB và phân quyền là một chức năng quan trọng, chứ không phải 'không cần'."
  },
  {
    "id": "CS12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mối liên kết giữa các thực thể",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong sơ đồ ER, mối liên kết giữa LOP và HOCSINH (một lớp có nhiều học sinh, một học sinh chỉ thuộc một lớp) là loại liên kết nào?",
    "options": [
      "Một - nhiều (1 - N)",
      "Nhiều - nhiều (M - N)",
      "Một - một (1 - 1)",
      "Nhiều - một - nhiều"
    ],
    "correctIndex": 0,
    "hint": "Xét cả hai chiều: một lớp có bao nhiêu học sinh, một học sinh thuộc bao nhiêu lớp.",
    "explanation": "Một LOP có nhiều HOCSINH nhưng mỗi HOCSINH chỉ thuộc một LOP nên đây là liên kết một - nhiều (1 - N), với LOP là phía 1 và HOCSINH là phía N. Khi chuyển sang bảng quan hệ, khóa chính của bảng phía 1 (MaLop) được thêm vào bảng phía N làm khóa ngoại. Liên kết 1 - 1 sẽ đúng nếu mỗi lớp chỉ có một học sinh; M - N sẽ đúng nếu một học sinh học nhiều lớp (như học sinh - môn học) và khi đó cần bảng trung gian; 'nhiều - một - nhiều' không phải kiểu liên kết chuẩn. Mẹo: hỏi hai chiều 'một A có mấy B?' và 'một B có mấy A?'."
  },
  {
    "id": "CS12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất khóa chính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khóa chính (PRIMARY KEY) của một bảng có tính chất nào sau đây?",
    "options": [
      "Có thể trùng nhau và cho phép NULL",
      "Giá trị duy nhất và không được NULL",
      "Chỉ được chứa dữ liệu kiểu văn bản",
      "Phải là cột cuối cùng của bảng"
    ],
    "correctIndex": 1,
    "hint": "Khóa chính nhận diện duy nhất từng bản ghi.",
    "explanation": "PRIMARY KEY định danh duy nhất từng bản ghi nên mọi giá trị phải khác nhau (UNIQUE) và không được NULL (NOT NULL). Kiểu dữ liệu của khóa chính có thể là số, văn bản... và vị trí của cột trong bảng không bị ràng buộc. Ví dụ lệnh: CREATE TABLE HOCSINH (MaHS INT PRIMARY KEY, HoTen VARCHAR(50)); thì INSERT hai dòng cùng MaHS hoặc để MaHS là NULL đều bị DBMS từ chối."
  },
  {
    "id": "CS12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Số khóa chính trong một bảng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bảng trong CSDL quan hệ có thể có tối đa bao nhiêu khóa chính (PRIMARY KEY)?",
    "options": [
      "Không giới hạn",
      "Một (có thể gồm nhiều cột)",
      "Hai",
      "Bằng số cột của bảng"
    ],
    "correctIndex": 1,
    "hint": "Khóa chính kết hợp nhiều cột vẫn chỉ được tính là một khóa.",
    "explanation": "Mỗi bảng chỉ có tối đa một PRIMARY KEY, nhưng khóa đó có thể là khóa kết hợp (composite) gồm nhiều cột. Nếu cần ràng buộc duy nhất cho các cột khác, ta dùng UNIQUE (một bảng có thể có nhiều ràng buộc UNIQUE). Ví dụ: bảng DANGKY(MaHS, MaMon, Ngay) khai báo PRIMARY KEY (MaHS, MaMon) vẫn chỉ có một khóa chính, nhưng khóa này gồm hai cột nên một học sinh được đăng ký nhiều môn nhưng không đăng ký trùng môn."
  },
  {
    "id": "CS12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Ràng buộc NOT NULL",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ràng buộc NOT NULL trên một cột có tác dụng gì?",
    "options": [
      "Đặt giá trị mặc định bằng 0",
      "Không cho phép để trống giá trị của cột đó",
      "Tạo chỉ mục tăng tốc truy vấn",
      "Bắt buộc mọi giá trị trong cột phải khác nhau"
    ],
    "correctIndex": 1,
    "hint": "NULL nghĩa là chưa có giá trị.",
    "explanation": "NOT NULL buộc mỗi bản ghi phải có giá trị tại cột này, nếu INSERT thiếu giá trị sẽ báo lỗi (trừ khi có DEFAULT). Việc yêu cầu giá trị khác nhau là UNIQUE; giá trị mặc định đặt bằng DEFAULT; chỉ mục tạo bằng CREATE INDEX. Ví dụ lệnh: HoTen VARCHAR(50) NOT NULL; khi chạy INSERT INTO HOCSINH (MaHS) VALUES (1); mà không có DEFAULT cho HoTen thì lệnh bị từ chối vì cột bắt buộc bị bỏ trống."
  },
  {
    "id": "CS12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "UNIQUE khác PRIMARY KEY",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điểm khác nhau giữa ràng buộc UNIQUE và PRIMARY KEY là:",
    "options": [
      "Một bảng có thể có nhiều UNIQUE nhưng chỉ có một PRIMARY KEY",
      "UNIQUE cho phép trùng lặp còn PRIMARY KEY thì không",
      "Hai ràng buộc hoàn toàn giống nhau",
      "PRIMARY KEY cho phép nhiều bản ghi bằng nhau"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ: mỗi bảng chỉ có một khóa chính.",
    "explanation": "Cả UNIQUE và PRIMARY KEY đều bảo đảm các giá trị không trùng nhau, nhưng khác nhau ở số lượng và NULL: mỗi bảng chỉ có một PRIMARY KEY (có thể gồm nhiều cột) và cột khóa chính không được NULL; trong khi một bảng có thể có nhiều ràng buộc UNIQUE trên các cột hoặc nhóm cột khác nhau, và UNIQUE thường cho phép NULL (SQL Server chỉ cho một NULL, MySQL/PostgreSQL cho nhiều). Ví dụ HOCSINH có MaHS là PRIMARY KEY còn CCCD và Email đặt UNIQUE. Vì vậy các phát biểu cho rằng UNIQUE cho phép trùng, PRIMARY KEY cho phép bằng nhau hoặc hai ràng buộc giống hệt nhau đều sai."
  },
  {
    "id": "CS12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Ràng buộc CHECK",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu lệnh nào đặt ràng buộc để cột Diem chỉ nhận giá trị từ 0 đến 10?",
    "options": [
      "Diem DECIMAL(4,2) UNIQUE (0, 10)",
      "Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10)",
      "Diem DECIMAL(4,2) DEFAULT BETWEEN 0 AND 10",
      "Diem DECIMAL(4,2) NOT NULL (0 TO 10)"
    ],
    "correctIndex": 1,
    "hint": "Ràng buộc kiểm tra điều kiện logic cho giá trị cột.",
    "explanation": "Ràng buộc CHECK (điều kiện) được hệ quản trị kiểm tra mỗi khi INSERT hoặc UPDATE; bản ghi chỉ được chấp nhận nếu điều kiện đúng. Do đó cột Diem muốn nằm trong đoạn [0, 10] khai báo Diem DECIMAL(4,2) CHECK (Diem BETWEEN 0 AND 10); chèn điểm 11 hoặc -1 sẽ bị từ chối. DECIMAL(4,2) cho phép tối đa 4 chữ số, 2 chữ số thập phân nên chứa được 10.00. Các cách viết còn lại sai cú pháp: UNIQUE chỉ nhận tên cột chứ không nhận khoảng giá trị, DEFAULT chỉ nhận một giá trị mặc định chứ không nhận BETWEEN, và NOT NULL không có tham số (0 TO 10)."
  },
  {
    "id": "CS12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Ràng buộc DEFAULT",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cột TrangThai VARCHAR(10) DEFAULT 'Active'. Câu lệnh INSERT INTO TAIKHOAN (MaTK) VALUES (7); sẽ cho giá trị TrangThai của bản ghi mới là gì?",
    "options": [
      "NULL",
      "Lỗi cú pháp",
      "Chuỗi rỗng ''",
      "'Active'"
    ],
    "correctIndex": 3,
    "hint": "Khi không chỉ định giá trị cho cột có DEFAULT, hệ quản trị dùng giá trị mặc định.",
    "explanation": "DEFAULT quy định giá trị mà hệ quản trị tự điền khi lệnh INSERT không nêu giá trị cho cột đó. Câu INSERT INTO TAIKHOAN (MaTK) VALUES (7); chỉ liệt kê cột MaTK nên TrangThai nhận giá trị mặc định 'Active'. NULL chỉ xuất hiện nếu cột không khai báo DEFAULT; chuỗi rỗng '' chỉ có khi người dùng gán rõ ràng; lệnh hoàn toàn đúng cú pháp vì cột không liệt kê sẽ lấy mặc định. Lưu ý: nếu viết INSERT ... VALUES (7, NULL) tức là gán NULL một cách tường minh thì DEFAULT sẽ không được dùng."
  },
  {
    "id": "CS12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chỉ mục INDEX",
    "category": "theory",
    "difficulty": "medium",
    "question": "Việc tạo INDEX trên một cột thường xuyên được tìm kiếm có tác dụng gì và có đánh đổi gì?",
    "options": [
      "Không ảnh hưởng đến tốc độ truy vấn nhưng giúp giảm dung lượng",
      "Tự động biến cột được đánh chỉ mục thành khóa chính của bảng",
      "Làm chậm SELECT nhưng tăng tốc INSERT, UPDATE, DELETE cho cột đó",
      "Tăng tốc truy vấn SELECT nhưng làm chậm INSERT/UPDATE và tốn thêm dung lượng"
    ],
    "correctIndex": 3,
    "hint": "Chỉ mục giống mục lục sách: tìm nhanh nhưng phải cập nhật khi nội dung thay đổi.",
    "explanation": "INDEX là cấu trúc phụ (thường là cây B-tree) giống mục lục của cuốn sách: khi truy vấn WHERE trên cột đã đánh chỉ mục, hệ quản trị tìm trực tiếp qua chỉ mục thay vì duyệt toàn bảng (full table scan), nên SELECT nhanh hơn nhiều với bảng lớn. Đổi lại, mỗi lần INSERT, UPDATE hoặc DELETE phải cập nhật cả chỉ mục nên chậm hơn, và chỉ mục chiếm thêm dung lượng đĩa. Index không tự biến cột thành khóa chính và không làm giảm dung lượng. Mẹo: chỉ nên đánh chỉ mục cột hay dùng để tìm kiếm, nối bảng; đừng đánh bừa trên mọi cột."
  },
  {
    "id": "CS12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa chính kết hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng CHITIETDONHANG(MaDH, MaSP, SoLuong) ghi mỗi sản phẩm xuất hiện nhiều lần ở nhiều đơn hàng, và trong cùng một đơn, mỗi sản phẩm chỉ có một dòng. Khóa chính phù hợp nhất là:",
    "options": [
      "PRIMARY KEY (MaSP)",
      "PRIMARY KEY (MaDH)",
      "PRIMARY KEY (SoLuong)",
      "PRIMARY KEY (MaDH, MaSP)"
    ],
    "correctIndex": 3,
    "hint": "Cần tập thuộc tính nhỏ nhất xác định duy nhất mỗi dòng.",
    "explanation": "Trong CHITIETDONHANG, MaDH lặp lại khi một đơn có nhiều sản phẩm, MaSP lặp lại khi cùng một sản phẩm xuất hiện ở nhiều đơn; chỉ cặp (MaDH, MaSP) là duy nhất cho mỗi dòng (theo đề, trong một đơn mỗi sản phẩm chỉ một dòng). Vì vậy cần khóa chính kết hợp PRIMARY KEY (MaDH, MaSP). Nếu chọn riêng MaDH hoặc riêng MaSP sẽ bị trùng khóa ngay khi có đơn nhiều mặt hàng hoặc sản phẩm bán nhiều lần; SoLuong là dữ liệu thường, có thể trùng và không định danh bản ghi. Mẹo: bảng chi tiết/liên kết thường dùng khóa chính gồm các khóa ngoại của hai bảng cha."
  },
  {
    "id": "CS12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ứng viên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng HOCSINH(MaHS, CCCD, HoTen, Lop), trong đó MaHS và CCCD đều duy nhất cho từng học sinh. Tập các khóa ứng viên (candidate key) của bảng là:",
    "options": [
      "{MaHS} và {CCCD}",
      "Không có khóa ứng viên nào",
      "{MaHS, HoTen} là khóa ứng viên duy nhất",
      "{HoTen} và {Lop}"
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
    "topic": "Vi phạm khóa chính khi chèn dữ liệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng SINHVIEN có PRIMARY KEY (MaSV) và đã có bản ghi (1, 'An'). Thực thi INSERT INTO SINHVIEN VALUES (1, 'Binh'); sẽ xảy ra điều gì?",
    "options": [
      "Ghi đè bản ghi cũ thành (1, 'Binh') thay cho (1, 'An')",
      "Tự động đổi MaSV của dòng mới thành 2 để khỏi trùng",
      "Thêm thành công, bảng có hai dòng cùng MaSV = 1 khác tên",
      "Báo lỗi vi phạm ràng buộc khóa chính vì MaSV = 1 đã tồn tại"
    ],
    "correctIndex": 3,
    "hint": "Khóa chính không cho phép trùng giá trị.",
    "explanation": "PRIMARY KEY (MaSV) đảm bảo không có hai bản ghi cùng MaSV. Bảng đã có (1, 'An') nên lệnh INSERT INTO SINHVIEN VALUES (1, 'Binh'); làm trùng khóa chính: hệ quản trị từ chối lệnh và báo lỗi duplicate key / vi phạm ràng buộc PRIMARY KEY, bản ghi cũ vẫn giữ nguyên. Ghi đè bản ghi cũ chỉ xảy ra với UPDATE hoặc câu lệnh upsert riêng (như INSERT ... ON DUPLICATE KEY UPDATE trong MySQL); bảng không thể chứa hai dòng MaSV = 1; và DBMS không tự đổi giá trị khóa thành 2 (chỉ cột AUTO_INCREMENT mới tự sinh khi không chỉ định giá trị)."
  },
  {
    "id": "CS12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa ngoại",
    "category": "application",
    "difficulty": "easy",
    "question": "Khóa ngoại (FOREIGN KEY) trong một bảng có đặc điểm nào?",
    "options": [
      "Không bao giờ được trùng giá trị trong cùng một bảng",
      "Luôn là cột đầu tiên nằm ở vị trí đầu của bảng con",
      "Tham chiếu tới khóa chính (hoặc khóa duy nhất) của bảng khác",
      "Là cột chỉ chứa dữ liệu kiểu ngày tháng trong bảng con"
    ],
    "correctIndex": 2,
    "hint": "Khóa ngoại tạo liên kết giữa hai bảng.",
    "explanation": "Khóa ngoại (FOREIGN KEY) là cột hoặc nhóm cột của bảng con tham chiếu tới khóa chính (hoặc khóa duy nhất) của bảng cha, nhờ đó thiết lập mối quan hệ và đảm bảo toàn vẹn tham chiếu: giá trị của khóa ngoại phải tồn tại ở bảng cha hoặc là NULL nếu cột cho phép. Khóa ngoại có thể trùng giá trị (nhiều học sinh cùng một MaLop), có thể nằm ở bất kỳ vị trí cột nào và không bắt buộc là kiểu ngày tháng. Phát biểu 'không bao giờ trùng' mô tả khóa chính/UNIQUE chứ không phải khóa ngoại. Ví dụ: HOCSINH.MaLop tham chiếu LOP.MaLop."
  },
  {
    "id": "CS12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Quan hệ 1-N",
    "category": "application",
    "difficulty": "easy",
    "question": "Quan hệ nào sau đây là quan hệ một - nhiều (1 - N)?",
    "options": [
      "TACGIA - SACH khi mỗi sách có nhiều tác giả",
      "CONGDAN - CCCD (mỗi công dân một thẻ CCCD)",
      "LOP - HOCSINH (một lớp có nhiều học sinh, mỗi học sinh một lớp)",
      "HOCSINH - MONHOC (học sinh học nhiều môn, môn có nhiều học sinh)"
    ],
    "correctIndex": 2,
    "hint": "Xét xem phía nào có thể liên kết với nhiều bản ghi ở phía còn lại.",
    "explanation": "LOP - HOCSINH là 1 - N: một lớp gồm nhiều học sinh nhưng mỗi học sinh chỉ thuộc một lớp. HOCSINH - MONHOC là M - N, CONGDAN - CCCD là 1 - 1, còn TACGIA - SACH với sách có nhiều tác giả (và tác giả viết nhiều sách) là M - N. Mẹo nhận biết nhanh: hỏi hai câu 'một A có nhiều B không?' và 'một B có nhiều A không?'; nếu chỉ một chiều là có thì là 1 - N, nếu cả hai chiều đều có thì là M - N."
  },
  {
    "id": "CS12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Quan hệ nhiều - nhiều",
    "category": "application",
    "difficulty": "easy",
    "question": "Để biểu diễn quan hệ nhiều - nhiều (M - N) giữa HOCSINH và MONHOC trong CSDL quan hệ, cần làm gì?",
    "options": [
      "Tạo bảng trung gian chứa khóa ngoại tới cả hai bảng",
      "Xóa khóa chính của cả hai bảng để cho phép lặp",
      "Gộp hai bảng thành một bảng duy nhất chứa mọi cột",
      "Thêm cột MaMon vào bảng HOCSINH để lưu môn học"
    ],
    "correctIndex": 0,
    "hint": "Một cột khóa ngoại không đủ để lưu nhiều giá trị cho cùng một bản ghi.",
    "explanation": "Quan hệ nhiều - nhiều (M - N) giữa HOCSINH và MONHOC (một học sinh học nhiều môn, một môn có nhiều học sinh) không thể cài đặt trực tiếp bằng một khóa ngoại, nên phải tách thành hai quan hệ 1 - N qua một bảng trung gian, ví dụ DANGKY(MaHS, MaMon, Diem) có khóa chính kết hợp (MaHS, MaMon) và hai khóa ngoại trỏ về HOCSINH và MONHOC. Nếu thêm cột MaMon vào HOCSINH thì mỗi học sinh chỉ lưu được một môn; gộp hai bảng gây lặp lại thông tin học sinh trên nhiều dòng (dư thừa dữ liệu); còn xóa khóa chính làm mất khả năng định danh bản ghi."
  },
  {
    "id": "CS12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "ON DELETE CASCADE",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng HOCSINH có khóa ngoại MaLop tham chiếu LOP(MaLop) với ON DELETE CASCADE. Khi xóa một lớp khỏi bảng LOP, điều gì xảy ra?",
    "options": [
      "Không có gì thay đổi ở bảng HOCSINH",
      "Các học sinh thuộc lớp đó cũng bị xóa tự động",
      "Lệnh xóa bị từ chối",
      "MaLop của học sinh được đặt thành 0"
    ],
    "correctIndex": 1,
    "hint": "CASCADE nghĩa là lan truyền theo.",
    "explanation": "Với ON DELETE CASCADE, thao tác xóa ở bảng cha được lan truyền xuống bảng con: mọi bản ghi con tham chiếu tới bản ghi cha bị xóa cũng bị xóa theo. Khi xóa lớp 12A1 khỏi LOP, toàn bộ học sinh có MaLop = '12A1' trong HOCSINH cũng bị xóa tự động. Việc từ chối lệnh xóa là hành vi của RESTRICT hoặc NO ACTION; đặt cột khóa ngoại thành NULL là của SET NULL; không có hành vi chuẩn nào đặt về 0. Cần cẩn thận khi dùng CASCADE vì có thể xóa dữ liệu hàng loạt ngoài ý muốn."
  },
  {
    "id": "CS12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vi phạm toàn vẹn tham chiếu",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng LOP chỉ có các MaLop: 'L1', 'L2'. Khi thực hiện INSERT INTO HOCSINH(MaHS, MaLop) VALUES (10, 'L9'); (MaLop là khóa ngoại), kết quả là:",
    "options": [
      "Tự động thay 'L9' bằng 'L1'",
      "Chèn thành công vì khóa ngoại cho phép giá trị bất kỳ",
      "Chèn thành công và tự thêm lớp L9",
      "Báo lỗi vi phạm khóa ngoại vì 'L9' không tồn tại ở bảng LOP"
    ],
    "correctIndex": 3,
    "hint": "Giá trị khóa ngoại phải tồn tại ở bảng cha hoặc là NULL.",
    "explanation": "Khóa ngoại đảm bảo toàn vẹn tham chiếu: bản ghi con chỉ được tham chiếu tới bản ghi cha đã tồn tại (hoặc NULL). Bảng LOP chỉ có 'L1' và 'L2' nên lệnh INSERT INTO HOCSINH(MaHS, MaLop) VALUES (10, 'L9'); bị từ chối với lỗi vi phạm ràng buộc khóa ngoại (foreign key constraint fails). Hệ quản trị không tự thêm lớp L9 vào bảng LOP, không cho phép giá trị tùy ý chỉ vì cột là khóa ngoại, và cũng không tự thay 'L9' bằng 'L1'. Muốn chèn được phải thêm L9 vào LOP trước, hoặc dùng giá trị NULL nếu cột cho phép."
  },
  {
    "id": "CS12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí đặt khóa ngoại",
    "category": "application",
    "difficulty": "medium",
    "question": "Với quan hệ 1 - N giữa KHACHHANG (phía 1) và DONHANG (phía N), cột khóa ngoại nên đặt ở đâu?",
    "options": [
      "Trong bảng KHACHHANG, tham chiếu tới MaDH của DONHANG",
      "Không cần đặt khóa ngoại nào",
      "Trong bảng DONHANG, tham chiếu tới MaKH của KHACHHANG",
      "Ở cả hai bảng theo kiểu tham chiếu vòng"
    ],
    "correctIndex": 2,
    "hint": "Phía N là phía chứa 'nhiều' bản ghi, mỗi bản ghi chỉ trỏ về một bản ghi phía 1.",
    "explanation": "Trong quan hệ 1 - N, khóa ngoại luôn đặt ở bảng phía N, vì mỗi đơn hàng chỉ thuộc một khách hàng (lưu một MaKH) còn một khách hàng có nhiều đơn. Nếu đặt ở KHACHHANG thì mỗi khách chỉ lưu được một mã đơn, không biểu diễn được nhiều đơn hàng. Ví dụ lệnh: CREATE TABLE DONHANG (MaDH INT PRIMARY KEY, MaKH INT, FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH)); mỗi đơn hàng chỉ lưu một MaKH nên biểu diễn được đúng quan hệ."
  },
  {
    "id": "CS12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "ON DELETE RESTRICT",
    "category": "application",
    "difficulty": "medium",
    "question": "Khóa ngoại HOCSINH.MaLop tham chiếu LOP với ON DELETE RESTRICT. Lớp L1 còn 5 học sinh. Thực thi DELETE FROM LOP WHERE MaLop = 'L1'; sẽ cho kết quả nào?",
    "options": [
      "Lớp L1 bị xóa cùng 5 học sinh",
      "Lớp L1 bị xóa, MaLop của 5 học sinh thành NULL",
      "Lớp L1 bị xóa và 5 học sinh chuyển sang lớp khác",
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
    "topic": "ON DELETE SET NULL",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho HOCSINH.MaLop là khóa ngoại tham chiếu LOP với ON DELETE SET NULL. Lớp L2 có 3 học sinh. Sau lệnh DELETE FROM LOP WHERE MaLop = 'L2'; thì:",
    "options": [
      "Lệnh bị từ chối vì còn học sinh tham chiếu",
      "3 học sinh tự chuyển sang lớp L1",
      "3 học sinh vẫn còn, cột MaLop của họ là NULL",
      "3 học sinh bị xóa"
    ],
    "correctIndex": 2,
    "hint": "SET NULL giữ lại bản ghi con nhưng gỡ liên kết.",
    "explanation": "ON DELETE SET NULL xử lý bản ghi con khi bản ghi cha bị xóa bằng cách giữ nguyên bản ghi con nhưng đặt cột khóa ngoại thành NULL (vì vậy cột MaLop phải cho phép NULL). Sau DELETE FROM LOP WHERE MaLop = 'L2'; ba học sinh của lớp L2 vẫn còn trong HOCSINH nhưng MaLop = NULL (chưa xếp lớp). Việc xóa luôn các học sinh là hành vi của CASCADE; từ chối lệnh xóa vì còn học sinh tham chiếu là RESTRICT/NO ACTION; còn tự chuyển sang lớp L1 không phải một hành vi chuẩn của khóa ngoại. Mẹo: CASCADE = xóa theo, SET NULL = gỡ liên kết, RESTRICT = cấm xóa."
  },
  {
    "id": "CS12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Cú pháp khai báo khóa ngoại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh nào khai báo khóa ngoại MaLop của bảng HOCSINH tham chiếu bảng LOP đúng cú pháp SQL?",
    "options": [
      "ALTER TABLE HOCSINH ADD REFERENCES (MaLop) FOREIGN LOP(MaLop);",
      "ALTER TABLE HOCSINH ADD FOREIGN KEY (MaLop) REFERENCES LOP(MaLop);",
      "ALTER TABLE LOP ADD FOREIGN KEY (MaLop) REFERENCES HOCSINH(MaLop);",
      "ALTER TABLE HOCSINH ADD PRIMARY KEY (MaLop) REFERENCES LOP;"
    ],
    "correctIndex": 1,
    "hint": "Bảng con (có cột khóa ngoại) được ALTER, mệnh đề REFERENCES trỏ tới bảng cha.",
    "explanation": "Cú pháp: ALTER TABLE <bảng con> ADD FOREIGN KEY (<cột>) REFERENCES <bảng cha>(<cột khóa chính>). Vì HOCSINH là bảng phía N nên nó mới chứa khóa ngoại và là bảng bị ALTER, còn LOP là bảng cha được tham chiếu. Phương án đảo vai trò bảng, hoặc dùng PRIMARY KEY và thứ tự từ khóa sai đều không hợp lệ."
  },
  {
    "id": "CS12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Quan hệ 1-1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để cài đặt quan hệ 1 - 1 giữa NHANVIEN và TAIKHOAN (mỗi nhân viên đúng một tài khoản và ngược lại) trong CSDL quan hệ, cách phù hợp nhất là:",
    "options": [
      "Đặt cả hai bảng cùng không có khóa chính",
      "Đặt khóa ngoại MaNV trong TAIKHOAN nhưng cho phép trùng",
      "Đặt khóa ngoại MaNV trong TAIKHOAN kèm ràng buộc UNIQUE",
      "Dùng bảng trung gian không có khóa"
    ],
    "correctIndex": 2,
    "hint": "Cần đảm bảo mỗi MaNV chỉ xuất hiện tối đa một lần trong bảng chứa khóa ngoại.",
    "explanation": "Quan hệ 1 - 1 thường được cài đặt bằng khóa ngoại ở một bảng kèm ràng buộc UNIQUE (hoặc dùng chính khóa ngoại làm khóa chính), nhờ đó mỗi nhân viên chỉ có tối đa một tài khoản. Nếu cho phép trùng thì thành quan hệ 1 - N. Bảng trung gian không khóa hoặc bảng không có khóa chính vi phạm nguyên tắc thiết kế CSDL quan hệ."
  },
  {
    "id": "CS12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "SELECT lấy toàn bộ cột",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu lệnh SQL nào lấy toàn bộ cột và toàn bộ bản ghi của bảng HOCSINH?",
    "options": [
      "GET * FROM HOCSINH;",
      "SELECT * FROM HOCSINH;",
      "SELECT HOCSINH.* WHERE ALL;",
      "SELECT ALL HOCSINH;"
    ],
    "correctIndex": 1,
    "hint": "Dấu * đại diện cho mọi cột.",
    "explanation": "Cú pháp cơ bản: SELECT <danh sách cột> FROM <bảng>; dùng * để chọn tất cả các cột. SELECT * FROM HOCSINH; trả về mọi cột và mọi hàng. SQL không có lệnh GET, không viết SELECT ALL HOCSINH và mệnh đề WHERE ALL không hợp lệ. Lưu ý thực hành: trong ứng dụng thật nên liệt kê tên cột thay vì dùng * (ví dụ SELECT MaHS, HoTen FROM HOCSINH;) để truy vấn nhanh hơn và không bị ảnh hưởng khi bảng thêm cột."
  },
  {
    "id": "CS12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Lọc bằng WHERE",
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
    "explanation": "WHERE lọc các dòng thỏa điều kiện trước khi chọn cột. Các học sinh có Lop = '12A1' là An (dòng 1) và Dung (dòng 4). Binh và Em thuộc 12A2, Chi thuộc 12A3 nên không có mặt trong kết quả. Mẹo kiểm tra: điều kiện so sánh chuỗi dùng dấu nháy đơn và dấu =, ví dụ Lop = '12A1'; nếu muốn lấy cả hai lớp 12A1 và 12A2 thì dùng WHERE Lop IN ('12A1', '12A2')."
  },
  {
    "id": "CS12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sắp xếp ORDER BY",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu lệnh nào liệt kê học sinh theo điểm Diem giảm dần?",
    "options": [
      "SELECT * FROM HOCSINH SORT Diem DOWN;",
      "SELECT * FROM HOCSINH ORDER BY Diem ASC;",
      "SELECT * FROM HOCSINH GROUP BY Diem DESC;",
      "SELECT * FROM HOCSINH ORDER BY Diem DESC;"
    ],
    "correctIndex": 3,
    "hint": "DESC là descending – giảm dần, ASC là tăng dần.",
    "explanation": "ORDER BY <cột> [ASC|DESC] sắp xếp kết quả; mặc định là ASC (tăng dần), thêm DESC để giảm dần. GROUP BY dùng để gom nhóm chứ không sắp xếp, còn SORT ... DOWN không phải cú pháp SQL. Ví dụ mở rộng: ORDER BY Lop ASC, Diem DESC sắp xếp theo lớp tăng dần, trong cùng một lớp thì điểm cao đứng trước; ở dữ liệu trên Chi (9) sẽ đứng đầu nếu chỉ sắp xếp theo Diem giảm dần."
  },
  {
    "id": "CS12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Toán tử BETWEEN",
    "category": "application",
    "difficulty": "medium",
    "question": "Với dữ liệu HOCSINH: Diem lần lượt là 8, 6, 9, 5, 7 cho 5 học sinh. Câu lệnh SELECT COUNT(*) FROM HOCSINH WHERE Diem BETWEEN 6 AND 8; trả về giá trị nào?",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "BETWEEN bao gồm cả hai đầu mút.",
    "explanation": "Diem BETWEEN 6 AND 8 tương đương Diem >= 6 AND Diem <= 8, bao gồm cả 6 và 8. Các điểm thỏa là 8, 6, 7 nên có 3 dòng. Nếu quên rằng BETWEEN bao gồm đầu mút sẽ chỉ đếm được 1 (chỉ điểm 7) hoặc 2. Điểm 9 và 5 nằm ngoài khoảng. Mẹo ghi nhớ: BETWEEN a AND b luôn có a ≤ b; viết BETWEEN 8 AND 6 sẽ không trả về dòng nào, vì không có giá trị nào vừa ≥ 8 vừa ≤ 6."
  },
  {
    "id": "CS12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Toán tử LIKE",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều kiện WHERE HoTen LIKE 'Nguyen%' sẽ chọn các bản ghi nào?",
    "options": [
      "HoTen chứa đúng 6 ký tự 'Nguyen'",
      "HoTen bằng đúng 'Nguyen%'",
      "HoTen bắt đầu bằng 'Nguyen'",
      "HoTen kết thúc bằng 'Nguyen'"
    ],
    "correctIndex": 2,
    "hint": "Dấu % thay cho chuỗi ký tự bất kỳ (kể cả rỗng).",
    "explanation": "Trong LIKE, % khớp với chuỗi bất kỳ (kể cả rỗng) và _ khớp với đúng một ký tự. 'Nguyen%' nghĩa là bắt đầu bằng 'Nguyen' rồi theo sau là gì cũng được; '%Nguyen' mới là kết thúc bằng; '%Nguyen%' là chứa. Muốn khớp tuyệt đối dùng dấu =. Ví dụ so sánh trên dữ liệu: LIKE 'Nguyen%' khớp 'Nguyen Van An' nhưng không khớp 'Tran Nguyen'; còn LIKE '%Nguyen%' khớp cả hai vì chỉ yêu cầu chứa chuỗi 'Nguyen'."
  },
  {
    "id": "CS12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra giá trị NULL",
    "category": "application",
    "difficulty": "medium",
    "question": "Để tìm các học sinh chưa có điểm (cột Diem là NULL), câu lệnh đúng là:",
    "options": [
      "SELECT * FROM HOCSINH WHERE Diem IS NULL;",
      "SELECT * FROM HOCSINH WHERE Diem == NULL;",
      "SELECT * FROM HOCSINH WHERE Diem = 0;",
      "SELECT * FROM HOCSINH WHERE Diem = NULL;"
    ],
    "correctIndex": 0,
    "hint": "NULL không phải là một giá trị nên không so sánh bằng toán tử = được.",
    "explanation": "NULL nghĩa là 'chưa có giá trị / không biết', không phải số 0 hay chuỗi rỗng. Mọi phép so sánh với NULL bằng =, <>, <, > đều cho kết quả UNKNOWN, và WHERE chỉ giữ dòng có điều kiện TRUE, nên WHERE Diem = NULL không bao giờ chọn được dòng nào (kể cả dòng đang có Diem NULL). Phải dùng toán tử IS NULL (hoặc IS NOT NULL để lấy dòng đã có điểm). Điểm 0 là một giá trị thực nên WHERE Diem = 0 chỉ chọn học sinh bị 0 điểm; còn == không phải toán tử của SQL nên gây lỗi cú pháp. Mẹo nhớ: với NULL luôn dùng IS, không dùng dấu bằng."
  },
  {
    "id": "CS12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "DISTINCT",
    "category": "application",
    "difficulty": "medium",
    "question": "Với cột Lop có các giá trị lần lượt 12A1, 12A2, 12A3, 12A1, 12A2, câu lệnh SELECT DISTINCT Lop FROM HOCSINH; trả về bao nhiêu dòng?",
    "options": [
      "3",
      "1",
      "5",
      "2"
    ],
    "correctIndex": 0,
    "hint": "DISTINCT loại bỏ các giá trị trùng nhau.",
    "explanation": "DISTINCT chỉ giữ lại các giá trị khác nhau. Trong 5 giá trị có 3 giá trị phân biệt là 12A1, 12A2, 12A3 nên kết quả có 3 dòng. Nếu không có DISTINCT sẽ trả về cả 5 dòng. Lưu ý: DISTINCT áp dụng cho toàn bộ tổ hợp cột được chọn; SELECT DISTINCT Lop, Diem sẽ chỉ loại các cặp (Lop, Diem) trùng nhau chứ không chỉ loại Lop trùng."
  },
  {
    "id": "CS12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "ORDER BY kết hợp LIMIT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem của các học sinh An, Binh, Chi, Dung, Em lần lượt là 8, 6, 9, 5, 7, câu lệnh SELECT HoTen FROM HOCSINH ORDER BY Diem DESC LIMIT 2; cho kết quả là:",
    "options": [
      "An, Chi",
      "Chi, Em",
      "Dung, Binh",
      "Chi, An"
    ],
    "correctIndex": 3,
    "hint": "Sắp xếp giảm dần theo điểm rồi lấy hai dòng đầu.",
    "explanation": "Sau ORDER BY Diem DESC thứ tự là Chi (9), An (8), Em (7), Binh (6), Dung (5). LIMIT 2 lấy 2 dòng đầu: Chi và An theo đúng thứ tự đó. 'An, Chi' đảo thứ tự; 'Dung, Binh' là hai điểm thấp nhất (nếu dùng ASC); 'Chi, Em' bỏ sót An có điểm 8. Lưu ý: LIMIT dùng trong MySQL, PostgreSQL, SQLite; SQL Server dùng SELECT TOP 2 ... còn Oracle dùng FETCH FIRST 2 ROWS ONLY, nhưng cách tư duy 'sắp xếp rồi lấy N dòng đầu' giống nhau."
  },
  {
    "id": "CS12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Kết hợp IN, AND và ORDER BY",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu HOCSINH: (An,12A1,8), (Binh,12A2,6), (Chi,12A3,9), (Dung,12A1,5), (Em,12A2,7). Kết quả của SELECT HoTen FROM HOCSINH WHERE Lop IN ('12A1','12A2') AND Diem >= 6 ORDER BY Diem DESC; là:",
    "options": [
      "Chi, An, Em",
      "An, Binh, Em",
      "An, Em, Binh, Dung",
      "An, Em, Binh"
    ],
    "correctIndex": 3,
    "hint": "Lọc theo lớp và theo điểm, sau đó sắp xếp điểm giảm dần.",
    "explanation": "Bước 1: Lop IN ('12A1','12A2') giữ An, Binh, Dung, Em và loại Chi (12A3). Bước 2: Diem >= 6 loại Dung (5), còn An (8), Binh (6), Em (7). Bước 3: ORDER BY Diem DESC xếp theo điểm giảm dần: An (8), Em (7), Binh (6). Thứ tự An, Binh, Em chỉ là thứ tự gốc của bảng chứ không theo điểm giảm dần; kết quả có Chi là do bỏ sót điều kiện lớp; kết quả có thêm Dung là do quên điều kiện Diem >= 6. Mẹo: AND yêu cầu cả hai điều kiện cùng đúng, và ORDER BY luôn được áp dụng sau cùng trên tập dòng đã lọc."
  },
  {
    "id": "CS12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Ký tự đại diện _ trong LIKE",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bảng NV có cột Ten gồm: 'Lan', 'Mai', 'Minh', 'Nam', 'Hai'. Câu lệnh SELECT COUNT(*) FROM NV WHERE Ten LIKE '_a%'; trả về:",
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correctIndex": 1,
    "hint": "_ khớp đúng 1 ký tự, nên điều kiện là ký tự thứ hai phải là 'a'.",
    "explanation": "Mẫu '_a%' yêu cầu ký tự đầu bất kỳ, ký tự thứ hai là 'a', phần sau tùy ý. Lan (L-a), Mai (M-a), Nam (N-a), Hai (H-a) đều thỏa; Minh có ký tự thứ hai là 'i' nên không thỏa. Vậy có 4 dòng. Nếu nhầm mẫu thành 'M%' sẽ đếm được 2 (Mai, Minh). Mẹo ghi nhớ: % thay cho nhiều ký tự (kể cả không có), còn _ thay cho đúng một ký tự; vì vậy '_a%' khác hoàn toàn với '%a%' (chứa chữ a ở vị trí bất kỳ) trong ví dụ này."
  },
  {
    "id": "CS12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "COUNT(*)",
    "category": "application",
    "difficulty": "easy",
    "question": "Bảng HOCSINH gồm 5 dòng: (An,12A1,8), (Binh,12A2,6), (Chi,12A3,9), (Dung,12A1,5), (Em,12A2,NULL). Câu lệnh SELECT COUNT(*) FROM HOCSINH; trả về:",
    "options": [
      "5",
      "4",
      "3",
      "28"
    ],
    "correctIndex": 0,
    "hint": "COUNT(*) đếm số dòng, không quan tâm giá trị NULL của từng cột.",
    "explanation": "COUNT(*) đếm tất cả các dòng của bảng, kể cả dòng có cột NULL, nên kết quả là 5. 4 là kết quả của COUNT(Diem) vì bỏ qua một Diem NULL. 28 là tổng điểm SUM(Diem) = 8 + 6 + 9 + 5. Con số 3 là số lớp khác nhau. Ví dụ chỉ khác nhau: SELECT COUNT(Diem) FROM HOCSINH; trả về 4 vì bỏ qua dòng Em có Diem NULL, trong khi COUNT(*) vẫn trả về 5 do đếm mọi dòng."
  },
  {
    "id": "CS12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "MAX",
    "category": "application",
    "difficulty": "easy",
    "question": "Cũng với bảng HOCSINH ở trên (Diem: 8, 6, 9, 5, NULL), SELECT MAX(Diem) FROM HOCSINH; trả về:",
    "options": [
      "28",
      "8",
      "NULL",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Hàm tổng hợp bỏ qua giá trị NULL.",
    "explanation": "MAX trả về giá trị lớn nhất trong cột, bỏ qua NULL. Trong các điểm 8, 6, 9, 5 thì lớn nhất là 9. Kết quả không phải NULL vì vẫn còn các giá trị khác NULL. 28 là SUM, còn 8 là điểm của An chứ không phải giá trị lớn nhất. Ví dụ liên quan: MIN(Diem) cũng bỏ qua NULL nên trả về 5; nếu chỉ muốn biết học sinh nào có điểm cao nhất thì dùng ORDER BY Diem DESC LIMIT 1 thay vì MAX."
  },
  {
    "id": "CS12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "SUM",
    "category": "application",
    "difficulty": "easy",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT SUM(Diem) FROM HOCSINH; là:",
    "options": [
      "28",
      "30",
      "5",
      "NULL"
    ],
    "correctIndex": 0,
    "hint": "SUM cộng các giá trị khác NULL.",
    "explanation": "SUM bỏ qua NULL: 8 + 6 + 9 + 5 = 28. Kết quả không là NULL vì có giá trị hợp lệ. Số 5 là COUNT(*), còn 30 là kết quả sai do cộng nhầm. Mẹo kiểm tra: SUM trên một cột toàn NULL trả về NULL chứ không phải 0, vì vậy khi cần kết quả 0 hãy dùng COALESCE(SUM(Diem), 0) để thay thế giá trị NULL bằng 0. Còn COUNT(*) trong dữ liệu này là 5."
  },
  {
    "id": "CS12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "COUNT(cột) bỏ qua NULL",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT COUNT(Diem) FROM HOCSINH; là:",
    "options": [
      "28",
      "4",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "hint": "COUNT(cột) chỉ đếm các dòng có giá trị khác NULL ở cột đó.",
    "explanation": "COUNT(Diem) đếm số giá trị khác NULL trong cột Diem: 8, 6, 9, 5 nên được 4. COUNT(*) đếm mọi dòng nên được 5. Đây là điểm khác biệt quan trọng thường gặp trong đề thi: COUNT(*) khác COUNT(cột) khi cột có NULL. Ví dụ ứng dụng: muốn biết bao nhiêu học sinh đã có điểm thì dùng COUNT(Diem) (kết quả 4); muốn biết sĩ số cả lớp thì dùng COUNT(*) (kết quả 5), hiệu hai giá trị cho số học sinh chưa có điểm."
  },
  {
    "id": "CS12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "AVG bỏ qua NULL",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT AVG(Diem) FROM HOCSINH; là:",
    "options": [
      "5,6",
      "9",
      "7",
      "6"
    ],
    "correctIndex": 2,
    "hint": "AVG = SUM / số giá trị khác NULL.",
    "explanation": "AVG chỉ tính trên các giá trị khác NULL: (8 + 6 + 9 + 5) / 4 = 28 / 4 = 7. Nếu chia cho 5 dòng (coi NULL là 0) sẽ ra 5,6 là sai với AVG. Giá trị 6 và 9 chỉ là các điểm riêng lẻ trong dữ liệu. Mẹo ghi nhớ: AVG(cột) = SUM(cột) / COUNT(cột), nên mẫu số là số giá trị khác NULL (4), chứ không phải số dòng (5); để coi NULL là 0 phải viết AVG(COALESCE(Diem, 0)) cho kết quả 5,6."
  },
  {
    "id": "CS12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "COUNT(DISTINCT)",
    "category": "application",
    "difficulty": "medium",
    "question": "Với cột Lop gồm 12A1, 12A2, 12A3, 12A1, 12A2, câu lệnh nào đếm số lớp khác nhau?",
    "options": [
      "SELECT SUM(DISTINCT Lop) FROM HOCSINH;",
      "SELECT COUNT(DISTINCT Lop) FROM HOCSINH;",
      "SELECT COUNT(Lop) FROM HOCSINH;",
      "SELECT DISTINCT COUNT(Lop) FROM HOCSINH;"
    ],
    "correctIndex": 1,
    "hint": "Cần loại trùng trước khi đếm.",
    "explanation": "COUNT(DISTINCT Lop) loại bỏ giá trị trùng rồi đếm: có 3 lớp (12A1, 12A2, 12A3). COUNT(Lop) đếm cả giá trị trùng nên được 5; DISTINCT COUNT(Lop) vẫn là 5 vì DISTINCT áp dụng cho kết quả đã tính; SUM không dùng cho cột chuỗi. Ví dụ mở rộng: SELECT Lop, COUNT(*) FROM HOCSINH GROUP BY Lop; sẽ cho (12A1, 2), (12A2, 2), (12A3, 1), tức có 3 nhóm tương ứng với con số 3 từ COUNT(DISTINCT Lop)."
  },
  {
    "id": "CS12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm tổng hợp kèm WHERE",
    "category": "application",
    "difficulty": "medium",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, câu lệnh SELECT COUNT(*) FROM HOCSINH WHERE Diem >= 6; trả về:",
    "options": [
      "2",
      "4",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện với NULL cho kết quả UNKNOWN nên dòng NULL bị loại.",
    "explanation": "WHERE lọc dòng trước khi COUNT. Điểm thỏa Diem >= 6 là 8, 6, 9, tức 3 dòng; điểm 5 không thỏa, còn dòng NULL cho UNKNOWN nên bị loại. Vậy COUNT(*) = 3. Nếu quên loại NULL hoặc điểm 5 sẽ nhầm thành 4 hoặc 5. Mẹo phân biệt: điều kiện lọc viết trong WHERE tác động trước khi đếm, nên COUNT(*) FROM HOCSINH WHERE Diem >= 6 khác với COUNT(*) không lọc (bằng 5); dòng NULL không bao giờ thỏa so sánh >=."
  },
  {
    "id": "CS12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "AVG có điều kiện lọc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, kết quả SELECT AVG(Diem) FROM HOCSINH WHERE Diem > 5; làm tròn đến hai chữ số thập phân là:",
    "options": [
      "5,75",
      "7,50",
      "7,67",
      "7,00"
    ],
    "correctIndex": 2,
    "hint": "Lọc trước (Diem > 5) rồi mới lấy trung bình.",
    "explanation": "WHERE Diem > 5 giữ 8, 6, 9 (loại 5 và NULL). AVG = (8 + 6 + 9) / 3 = 23 / 3 ≈ 7,67. Giá trị 7,00 là AVG trên toàn bộ dữ liệu (không lọc), 7,50 là trung bình của hai giá trị 6 và 9, còn 5,75 sai vì chia tổng cho số lượng không phù hợp. Lưu ý quan trọng: thứ tự là WHERE lọc trước rồi AVG tính sau, nên cùng một cột nhưng AVG có điều kiện (7,67) khác AVG toàn bảng (7); luôn đọc kỹ điều kiện > hay >= để biết điểm 5 có được tính hay không."
  },
  {
    "id": "CS12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Truy vấn con với AVG",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm An 8, Binh 6, Chi 9, Dung 5, Em NULL, kết quả SELECT HoTen FROM HOCSINH WHERE Diem > (SELECT AVG(Diem) FROM HOCSINH); là:",
    "options": [
      "An, Binh, Chi",
      "An, Chi, Em",
      "An, Chi",
      "Chi"
    ],
    "correctIndex": 2,
    "hint": "Tính AVG trước (bỏ qua NULL), sau đó so sánh từng điểm.",
    "explanation": "Truy vấn con (SELECT AVG(Diem) FROM HOCSINH) được tính trước và trả về một giá trị: AVG bỏ qua NULL nên = (8 + 6 + 9 + 5) / 4 = 7. Truy vấn ngoài giữ các học sinh có Diem > 7: An (8) và Chi (9). Binh (6) và Dung (5) thấp hơn trung bình; Em có Diem NULL nên điều kiện NULL > 7 cho UNKNOWN và bị loại, do đó Em không có mặt dù chưa có điểm. Không thể viết WHERE Diem > AVG(Diem) trực tiếp vì hàm tổng hợp không được dùng trong WHERE; phải dùng truy vấn con hoặc HAVING. Mẹo: AVG ở đây là 7 chứ không phải 5,6."
  },
  {
    "id": "CS12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phân biệt SUM/COUNT(*) và AVG",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với Diem gồm 8, 6, 9, 5, NULL, biểu thức SELECT SUM(Diem) / COUNT(*) FROM HOCSINH; (chia thực) cho kết quả:",
    "options": [
      "28,0",
      "7,0",
      "4,0",
      "5,6"
    ],
    "correctIndex": 3,
    "hint": "Mẫu số là COUNT(*) chứ không phải COUNT(Diem).",
    "explanation": "SUM(Diem) = 28 và COUNT(*) = 5 (đếm cả dòng NULL), nên 28 / 5 = 5,6. Đây khác với AVG(Diem) = 28 / 4 = 7 vì AVG chỉ chia cho số giá trị khác NULL. Đáp án 4 là COUNT(Diem), còn 28 là SUM chưa chia. Mẹo ghi nhớ: ai muốn tính trung bình 'mọi dòng' (kể cả NULL) thì chia cho COUNT(*), ai muốn trung bình 'dòng có dữ liệu' thì dùng AVG; hai cách cho 5,6 và 7 trên cùng dữ liệu."
  },
  {
    "id": "CS12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tác dụng GROUP BY",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mệnh đề GROUP BY trong SQL có tác dụng gì?",
    "options": [
      "Gom các dòng có cùng giá trị cột thành nhóm để áp dụng hàm tổng hợp",
      "Sắp xếp kết quả truy vấn theo thứ tự tăng dần của một cột",
      "Lọc từng dòng riêng lẻ trước khi thực hiện việc nhóm",
      "Loại bỏ các dòng trùng nhau trong kết quả truy vấn"
    ],
    "correctIndex": 0,
    "hint": "Thường đi cùng COUNT, SUM, AVG...",
    "explanation": "GROUP BY gom các dòng có cùng giá trị ở cột chỉ định thành một nhóm, sau đó hàm tổng hợp (COUNT, SUM, AVG, MAX, MIN) được tính riêng cho từng nhóm. Sắp xếp là việc của ORDER BY, loại trùng là DISTINCT và lọc từng dòng là WHERE. Ví dụ: SELECT Lop, COUNT(*) FROM HOCSINH GROUP BY Lop; gom học sinh theo lớp và đếm sĩ số từng lớp; nếu bỏ GROUP BY thì COUNT(*) gộp toàn bảng thành một dòng duy nhất."
  },
  {
    "id": "CS12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "WHERE và HAVING",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Điểm khác biệt chính giữa WHERE và HAVING là gì?",
    "options": [
      "Hai mệnh đề này hoàn toàn giống nhau, dùng thay thế được",
      "WHERE lọc nhóm sau khi nhóm; HAVING lọc từng dòng trước khi nhóm",
      "WHERE lọc dòng trước khi nhóm; HAVING lọc nhóm sau khi nhóm",
      "HAVING chỉ dùng được khi câu lệnh có ORDER BY đi kèm"
    ],
    "correctIndex": 2,
    "hint": "Hàm tổng hợp như SUM chỉ có sau khi đã nhóm.",
    "explanation": "Thứ tự thực thi: FROM → WHERE → GROUP BY → HAVING. WHERE lọc từng dòng riêng lẻ trước khi nhóm nên không thể dùng hàm tổng hợp (lúc đó chưa có tổng của nhóm). HAVING lọc các nhóm sau khi GROUP BY nên dùng được điều kiện như HAVING SUM(SoTien) > 300 hay HAVING COUNT(*) >= 2. Hai mệnh đề không thay thế được cho nhau: điều kiện trên cột thường nên đặt ở WHERE (lọc sớm, nhanh hơn), điều kiện trên kết quả hàm tổng hợp đặt ở HAVING. HAVING không bị ràng buộc với ORDER BY. Mẹo nhớ: WHERE = lọc dòng, HAVING = lọc nhóm."
  },
  {
    "id": "CS12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đếm số đơn mỗi khách",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Cho bảng BANHANG(MaDH, KhachHang, SoTien). Câu lệnh nào đếm số đơn hàng của từng khách hàng?",
    "options": [
      "SELECT COUNT(KhachHang) FROM BANHANG ORDER BY KhachHang;",
      "SELECT KhachHang, COUNT(*) FROM BANHANG GROUP BY KhachHang;",
      "SELECT KhachHang, COUNT(*) FROM BANHANG;",
      "SELECT KhachHang FROM BANHANG GROUP BY COUNT(*);"
    ],
    "correctIndex": 1,
    "hint": "Mỗi khách hàng là một nhóm; mỗi nhóm cần một giá trị COUNT.",
    "explanation": "Để đếm số đơn của từng khách hàng, cần gom các dòng có cùng KhachHang thành một nhóm bằng GROUP BY KhachHang rồi dùng COUNT(*) để đếm số dòng trong từng nhóm; kết quả có một dòng cho mỗi khách. Câu lệnh không có GROUP BY vừa chọn cột KhachHang vừa dùng COUNT(*) sẽ lỗi theo chuẩn SQL vì KhachHang không nằm trong nhóm nào. ORDER BY chỉ sắp xếp chứ không tạo nhóm nên COUNT(KhachHang) vẫn trả về tổng số dòng. GROUP BY COUNT(*) sai cú pháp vì không thể nhóm theo kết quả hàm tổng hợp. Ví dụ với dữ liệu mẫu: A có 3 đơn, B có 2, C có 1."
  },
  {
    "id": "CS12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "HAVING với SUM",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Dữ liệu BANHANG(MaDH, KhachHang, SoTien): (1,A,100), (2,B,200), (3,A,300), (4,C,50), (5,B,150), (6,A,50). Câu lệnh SELECT KhachHang FROM BANHANG GROUP BY KhachHang HAVING SUM(SoTien) > 300; trả về:",
    "options": [
      "Chỉ B",
      "A và B",
      "A, B và C",
      "Chỉ A"
    ],
    "correctIndex": 1,
    "hint": "Tính tổng tiền của từng khách: A, B, C.",
    "explanation": "Tổng theo nhóm: A = 100 + 300 + 50 = 450; B = 200 + 150 = 350; C = 50. Điều kiện HAVING SUM(SoTien) > 300 giữ lại A (450) và B (350), loại C (50). Phương án 'Chỉ A' sai vì 350 > 300 nên B cũng thỏa. Mẹo kiểm tra nhanh: tính tổng từng nhóm trước, sau đó áp điều kiện của HAVING; nếu viết thành WHERE SUM(SoTien) > 300 thì lỗi vì WHERE chạy trước khi có tổng của nhóm."
  },
  {
    "id": "CS12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thứ tự thực thi của truy vấn SQL",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Thứ tự thực thi logic của các mệnh đề trong một câu SELECT là:",
    "options": [
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY",
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY"
    ],
    "correctIndex": 0,
    "hint": "Phải biết lấy dữ liệu từ bảng nào trước, rồi mới lọc, nhóm và chọn cột.",
    "explanation": "Thứ tự thực thi logic của SELECT khác với thứ tự viết: (1) FROM xác định bảng và phép nối, (2) WHERE lọc dòng, (3) GROUP BY gom nhóm, (4) HAVING lọc nhóm, (5) SELECT chọn cột và tính biểu thức, (6) ORDER BY sắp xếp, rồi (7) LIMIT. Dù viết SELECT đầu tiên, nó chỉ được thực hiện gần cuối; vì thế bí danh (alias) khai báo ở SELECT thường không dùng được trong WHERE hay HAVING nhưng dùng được trong ORDER BY. Các trình tự còn lại sai vì WHERE không thể chạy trước FROM, SELECT không thể chạy trước khi có dữ liệu để chọn. Mẹo: nhớ cụm F-W-G-H-S-O."
  },
  {
    "id": "CS12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Lỗi cột không nằm trong GROUP BY",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Câu lệnh SELECT KhachHang, SoTien FROM BANHANG GROUP BY KhachHang; bị lỗi (theo chuẩn SQL) vì lý do nào?",
    "options": [
      "KhachHang không được phép xuất hiện trong SELECT",
      "SoTien không nằm trong GROUP BY và không dùng hàm tổng hợp",
      "GROUP BY phải đứng trước FROM",
      "Thiếu mệnh đề WHERE"
    ],
    "correctIndex": 1,
    "hint": "Với mỗi nhóm chỉ có một dòng kết quả, nhưng mỗi nhóm có nhiều giá trị SoTien.",
    "explanation": "Khi có GROUP BY KhachHang, mỗi nhóm chỉ cho đúng một dòng kết quả. Nhưng trong một nhóm có nhiều giá trị SoTien khác nhau (ví dụ khách A có 100, 300, 50), nên hệ quản trị không biết lấy giá trị nào để hiển thị cùng KhachHang và báo lỗi (theo chuẩn SQL, và MySQL khi bật ONLY_FULL_GROUP_BY). Quy tắc: mọi cột trong SELECT phải nằm trong GROUP BY hoặc được bọc trong hàm tổng hợp, chẳng hạn SUM(SoTien). KhachHang xuất hiện trong SELECT hoàn toàn hợp lệ vì nó chính là cột nhóm; WHERE không bắt buộc; GROUP BY luôn đứng sau FROM chứ không phải trước."
  },
  {
    "id": "CS12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Kết hợp WHERE và GROUP BY",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu BANHANG ở trên, câu lệnh SELECT KhachHang, COUNT(*) FROM BANHANG WHERE SoTien >= 100 GROUP BY KhachHang; trả về bao nhiêu dòng kết quả?",
    "options": [
      "3",
      "4",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "WHERE lọc dòng trước khi nhóm; hãy xem khách nào còn ít nhất một đơn từ 100 trở lên.",
    "explanation": "WHERE chạy trước GROUP BY nên trước hết chỉ giữ các dòng có SoTien >= 100: (1,A,100), (2,B,200), (3,A,300), (5,B,150). Sau đó nhóm theo KhachHang: A có 2 dòng và B có 2 dòng, tức kết quả là (A, 2) và (B, 2), gồm 2 dòng. Khách C chỉ có một đơn 50 nên bị loại hoàn toàn từ bước WHERE và không xuất hiện thành nhóm. Dễ nhầm thành 3 nếu coi WHERE chạy sau khi nhóm (khi đó C vẫn có nhóm). Phân biệt: nếu muốn lọc theo kết quả đếm, dùng HAVING; ở đây điều kiện áp dụng cho từng đơn nên dùng WHERE."
  },
  {
    "id": "CS12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "HAVING COUNT và AVG",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu BANHANG ở trên, câu lệnh SELECT KhachHang, AVG(SoTien) FROM BANHANG GROUP BY KhachHang HAVING COUNT(*) >= 2; cho giá trị AVG của khách B là:",
    "options": [
      "175",
      "150",
      "350",
      "200"
    ],
    "correctIndex": 0,
    "hint": "B có hai đơn; AVG = tổng / số đơn.",
    "explanation": "HAVING COUNT(*) >= 2 giữ khách có ít nhất 2 đơn: A (3 đơn) và B (2 đơn), loại C (1 đơn). Với B: AVG = (200 + 150) / 2 = 175. 350 là tổng tiền SUM, 200 chỉ là một đơn lớn nhất, còn 150 là AVG của khách A (450 / 3). Ví dụ liên quan: nếu đổi điều kiện thành HAVING COUNT(*) >= 3 thì chỉ còn khách A (AVG = 150); điều kiện HAVING có thể dùng hàm tổng hợp khác với hàm ở SELECT."
  },
  {
    "id": "CS12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Khách có tổng tiền lớn nhất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh SELECT KhachHang, SUM(SoTien) AS Tong FROM BANHANG GROUP BY KhachHang ORDER BY Tong DESC LIMIT 1; trên dữ liệu BANHANG (A: 100, 300, 50; B: 200, 150; C: 50) cho kết quả:",
    "options": [
      "C, 50",
      "A, 300",
      "A, 450",
      "B, 350"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng theo từng khách rồi sắp xếp giảm dần và lấy dòng đầu.",
    "explanation": "Tổng theo nhóm: A = 450, B = 350, C = 50. Sắp xếp giảm dần theo Tong thì A (450) đứng đầu, LIMIT 1 lấy dòng này nên kết quả là (A, 450). (B, 350) là hạng nhì, (C, 50) là nhỏ nhất, còn 300 là một đơn lẻ của A chứ không phải tổng. Mẹo: ORDER BY Tong DESC dùng alias do SELECT đặt tên, điều này hợp lệ vì ORDER BY chạy sau SELECT; còn LIMIT 1 giữ đúng một nhóm đứng đầu, nếu hai khách có cùng tổng thì chỉ trả về một dòng."
  },
  {
    "id": "CS12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cú pháp truy vấn nhóm đầy đủ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh nào sau đây đúng cú pháp để liệt kê khách hàng có tổng tiền > 100, sắp xếp tổng giảm dần?",
    "options": [
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG WHERE SUM(SoTien) > 100 GROUP BY KhachHang ORDER BY SUM(SoTien) DESC;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG GROUP BY KhachHang HAVING SUM(SoTien) > 100 ORDER BY SUM(SoTien) DESC;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG GROUP BY KhachHang ORDER BY SUM(SoTien) DESC HAVING SUM(SoTien) > 100;",
      "SELECT KhachHang, SUM(SoTien) FROM BANHANG HAVING SUM(SoTien) > 100 GROUP BY KhachHang;"
    ],
    "correctIndex": 1,
    "hint": "Thứ tự viết: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
    "explanation": "Thứ tự viết đúng của một truy vấn nhóm: SELECT ... FROM ... [WHERE ...] GROUP BY ... HAVING ... ORDER BY .... Câu lệnh đầu tiên (HAVING SUM(SoTien) > 100 đặt sau GROUP BY, rồi mới ORDER BY SUM(SoTien) DESC) thỏa đúng thứ tự và dùng HAVING cho điều kiện của nhóm. Câu dùng WHERE SUM(SoTien) > 100 bị lỗi vì hàm tổng hợp không được đặt trong WHERE (WHERE chạy trước khi nhóm). Câu đặt HAVING trước GROUP BY sai thứ tự mệnh đề. Câu đặt HAVING sau ORDER BY cũng sai thứ tự. Mẹo: ghi nhớ cụm S-F-W-G-H-O để viết đúng trình tự."
  },
  {
    "id": "CS12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "INNER JOIN",
    "category": "advanced",
    "difficulty": "easy",
    "question": "INNER JOIN giữa hai bảng trả về những dòng nào?",
    "options": [
      "Tích Descartes của hai bảng",
      "Chỉ những dòng có giá trị khớp điều kiện ở cả hai bảng",
      "Tất cả dòng của cả hai bảng",
      "Tất cả dòng của bảng bên trái, kể cả không khớp"
    ],
    "correctIndex": 1,
    "hint": "Dòng nào không có đối tác khớp ở bảng kia thì bị loại.",
    "explanation": "INNER JOIN chỉ giữ lại các cặp dòng thỏa điều kiện ghép (ON), loại những dòng không có dòng tương ứng ở bảng còn lại. Giữ toàn bộ dòng bên trái là LEFT JOIN; giữ cả hai bên là FULL OUTER JOIN; tích Descartes (mọi tổ hợp) là CROSS JOIN. Ví dụ so sánh: hai bảng có 3 dòng khớp, 1 dòng chỉ ở bảng trái, 1 dòng chỉ ở bảng phải thì INNER JOIN trả 3 dòng, LEFT JOIN trả 4, FULL OUTER JOIN trả 5 và CROSS JOIN trả tích số dòng hai bảng."
  },
  {
    "id": "CS12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "CROSS JOIN",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Bảng HOCSINH có 4 dòng và bảng LOP có 3 dòng. SELECT * FROM HOCSINH CROSS JOIN LOP; trả về bao nhiêu dòng?",
    "options": [
      "3 dòng",
      "12 dòng",
      "4 dòng",
      "7 dòng"
    ],
    "correctIndex": 1,
    "hint": "CROSS JOIN ghép mọi dòng bảng này với mọi dòng bảng kia.",
    "explanation": "CROSS JOIN tạo tích Descartes: mỗi dòng của HOCSINH được ghép với mọi dòng của LOP, vì vậy số dòng kết quả bằng tích số dòng hai bảng: 4 × 3 = 12. Kết quả 7 là phép cộng 4 + 3, nhầm giữa tích và tổng; 4 và 3 chỉ là số dòng của từng bảng riêng lẻ. Có 12 cặp (học sinh, lớp) kể cả những cặp vô nghĩa nên CROSS JOIN ít dùng, chỉ dùng khi cần mọi tổ hợp, chẳng hạn bảng giá theo kích cỡ và màu sắc. Mẹo nhớ: CROSS JOIN không có điều kiện ON, số dòng = m × n."
  },
  {
    "id": "CS12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cú pháp JOIN ... ON",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào lấy tên học sinh và tên lớp bằng cách nối HOCSINH(MaHS, HoTen, MaLop) với LOP(MaLop, TenLop) đúng cú pháp?",
    "options": [
      "SELECT HoTen, TenLop JOIN HOCSINH, LOP ON MaLop;",
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h INNER JOIN LOP l ON h.MaLop = l.MaLop;",
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h INNER JOIN LOP l WHERE h.MaLop = l.MaLop;",
      "SELECT h.HoTen, l.TenLop FROM HOCSINH h JOIN LOP l BY h.MaLop = l.MaLop;"
    ],
    "correctIndex": 1,
    "hint": "Điều kiện ghép đi sau từ khóa ON.",
    "explanation": "Cú pháp chuẩn: FROM bảng1 INNER JOIN bảng2 ON điều_kiện_ghép. Điều kiện ghép đặt trong ON (JOIN không đi với WHERE hay BY theo cách các phương án nhiễu viết). Dùng bí danh h, l giúp phân biệt cột MaLop trùng tên ở hai bảng. Mẹo ghi nhớ: JOIN luôn đi cùng ON (hoặc USING) để nêu điều kiện nối; còn WHERE dùng để lọc kết quả sau khi nối. Với INNER JOIN, đặt điều kiện nối vào WHERE tuy một số hệ quản trị chấp nhận nhưng không phải cú pháp chuẩn này."
  },
  {
    "id": "CS12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Kết quả INNER JOIN",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Dữ liệu: LOP(MaLop, TenLop): (L1,12A1), (L2,12A2), (L3,12A3). HOCSINH(MaHS, HoTen, MaLop): (1,An,L1), (2,Binh,L1), (3,Chi,L2), (4,Dung,NULL). SELECT COUNT(*) FROM HOCSINH h INNER JOIN LOP l ON h.MaLop = l.MaLop; trả về:",
    "options": [
      "4",
      "5",
      "3",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Dòng của Dung có MaLop NULL; lớp L3 không có học sinh.",
    "explanation": "INNER JOIN chỉ giữ các cặp dòng thỏa h.MaLop = l.MaLop. An-L1, Binh-L1 và Chi-L2 khớp nên có 3 dòng. Dung có MaLop NULL: NULL không bằng bất kỳ giá trị nào (kể cả NULL) nên không ghép được; lớp L3 không có học sinh nào tham chiếu nên cũng không ghép được; cả hai bị loại khỏi INNER JOIN. Kết quả 4 là của LEFT JOIN (giữ cả Dung), 5 là của FULL OUTER JOIN (giữ thêm L3), còn 12 = 4 × 3 là của CROSS JOIN. Mẹo: INNER JOIN = phần giao của hai tập, chỉ dòng có đối tác ở cả hai bên."
  },
  {
    "id": "CS12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Kết quả LEFT JOIN",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, SELECT COUNT(*) FROM HOCSINH h LEFT JOIN LOP l ON h.MaLop = l.MaLop; trả về:",
    "options": [
      "5",
      "3",
      "7",
      "4"
    ],
    "correctIndex": 3,
    "hint": "LEFT JOIN giữ toàn bộ dòng của bảng bên trái (HOCSINH).",
    "explanation": "LEFT JOIN giữ toàn bộ dòng của bảng bên trái (HOCSINH) và ghép với bảng phải khi khớp; dòng nào không khớp vẫn xuất hiện với các cột của bảng phải là NULL. HOCSINH có 4 dòng; An, Binh, Chi mỗi người khớp đúng một lớp, còn Dung không có lớp nên giữ lại với TenLop NULL. Vì mỗi học sinh có tối đa một lớp nên không dòng nào bị nhân đôi, tổng cộng 4 dòng. Kết quả 3 là INNER JOIN, 5 là FULL OUTER JOIN (thêm lớp L3 chưa có học sinh), 7 là phép cộng 4 + 3 không có ý nghĩa. Mẹo: số dòng LEFT JOIN ≥ số dòng bảng trái."
  },
  {
    "id": "CS12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tìm bản ghi không có đối tác",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, kết quả SELECT l.TenLop FROM LOP l LEFT JOIN HOCSINH h ON l.MaLop = h.MaLop WHERE h.MaHS IS NULL; là:",
    "options": [
      "12A3",
      "12A1, 12A2",
      "12A2",
      "12A1"
    ],
    "correctIndex": 0,
    "hint": "Học sinh không tồn tại cho lớp nào thì h.MaHS là NULL sau LEFT JOIN.",
    "explanation": "LEFT JOIN từ LOP giữ cả ba lớp; lớp L1 khớp An, Binh; L2 khớp Chi; còn L3 không khớp học sinh nào nên các cột của h là NULL. Điều kiện h.MaHS IS NULL chỉ giữ lớp 12A3. Đây là mẹo chuẩn để tìm 'lớp chưa có học sinh' (anti-join). Ví dụ mở rộng: đổi bảng trái thành HOCSINH rồi lọc l.MaLop IS NULL sẽ cho ra học sinh chưa có lớp; đây là cùng một mẹo anti-join nhưng áp dụng cho bảng khác."
  },
  {
    "id": "CS12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "FULL OUTER JOIN",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Với dữ liệu trên, kết quả FULL OUTER JOIN giữa HOCSINH và LOP theo MaLop có bao nhiêu dòng?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Cộng các dòng khớp với dòng chỉ có ở bên trái và dòng chỉ có ở bên phải.",
    "explanation": "FULL OUTER JOIN giữ mọi dòng của cả hai bảng: 3 dòng khớp (An-12A1, Binh-12A1, Chi-12A2) + 1 dòng chỉ có ở HOCSINH (Dung, các cột lớp NULL) + 1 dòng chỉ có ở LOP (12A3, các cột học sinh NULL) = 5 dòng. Con số 3 chỉ là kết quả của INNER JOIN, còn 4 là kết quả của LEFT JOIN (hoặc RIGHT JOIN), vì mỗi loại bỏ sót một bên. Công thức nhớ: FULL = INNER + chỉ-trái + chỉ-phải = 3 + 1 + 1 = 5. MySQL không hỗ trợ FULL OUTER JOIN trực tiếp mà phải dùng UNION giữa LEFT JOIN và RIGHT JOIN."
  },
  {
    "id": "CS12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Học sinh chưa có lớp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ liệu trên, câu lệnh SELECT h.HoTen FROM HOCSINH h LEFT JOIN LOP l ON h.MaLop = l.MaLop WHERE l.MaLop IS NULL; trả về:",
    "options": [
      "An, Binh",
      "An, Binh, Chi, Dung",
      "Chi",
      "Dung"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra dòng nào của HOCSINH không ghép được với LOP.",
    "explanation": "Sau LEFT JOIN, những học sinh không khớp lớp có các cột của LOP bằng NULL. Chỉ Dung (MaLop NULL) không khớp nên l.MaLop IS NULL chỉ giữ Dung. An, Binh, Chi đều có lớp tồn tại nên bị loại bởi WHERE. Phương án cuối chính là kết quả khi không có WHERE. Mẹo ghi nhớ: LEFT JOIN rồi lọc cột khóa của bảng phải IS NULL cho ra 'bản ghi bên trái không có đối tác'; nếu thay bằng INNER JOIN thì Dung bị loại ngay từ bước nối nên không bao giờ xuất hiện trong kết quả."
  },
  {
    "id": "CS12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "COUNT(cột) với LEFT JOIN",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu lệnh SELECT l.TenLop, COUNT(h.MaHS) AS SoHS FROM LOP l LEFT JOIN HOCSINH h ON l.MaLop = h.MaLop GROUP BY l.TenLop; trên dữ liệu trên cho SoHS của lớp 12A3 là:",
    "options": [
      "3",
      "1",
      "NULL",
      "0"
    ],
    "correctIndex": 3,
    "hint": "COUNT(cột) bỏ qua NULL còn COUNT(*) thì không.",
    "explanation": "Sau LEFT JOIN từ LOP sang HOCSINH, lớp 12A3 (L3) không có học sinh nên vẫn xuất hiện đúng một dòng với h.MaHS = NULL. COUNT(h.MaHS) chỉ đếm giá trị khác NULL nên trả về 0, đúng với thực tế là lớp chưa có học sinh nào. Nếu dùng COUNT(*) sẽ ra 1 vì đếm cả dòng NULL sinh ra do phép nối, sai về ngữ nghĩa. Hàm COUNT không bao giờ trả về NULL, mà trả 0 khi nhóm không có giá trị nào khác NULL (khác với SUM/AVG trả NULL). Mẹo: khi đếm 'số con' sau LEFT JOIN luôn đếm một cột của bảng con, không đếm *."
  },
  {
    "id": "CS12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "JOIN ba bảng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho HOCSINH(MaHS, HoTen), MONHOC(MaMon, TenMon) và bảng trung gian DANGKY(MaHS, MaMon). Để liệt kê tên học sinh cùng tên môn đã đăng ký cần nối ba bảng theo cách nào?",
    "options": [
      "HOCSINH JOIN DANGKY ON HOCSINH.MaHS = DANGKY.MaHS JOIN MONHOC ON DANGKY.MaMon = MONHOC.MaMon",
      "Nối thẳng HOCSINH JOIN MONHOC ON HOCSINH.MaHS = MONHOC.MaMon, bỏ qua bảng trung gian",
      "HOCSINH CROSS JOIN MONHOC WHERE DANGKY.MaHS = 1, chỉ lọc một học sinh",
      "Nối bảng với chính nó: DANGKY JOIN DANGKY ON DANGKY.MaHS = DANGKY.MaMon"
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
    "topic": "Lệnh INSERT",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào thêm một học sinh mới vào bảng HOCSINH(MaHS, HoTen, Lop, Diem)?",
    "options": [
      "UPDATE HOCSINH VALUES (MaHS, HoTen, Lop, Diem) = (6, 'Gia', '12A1', 7);",
      "INSERT HOCSINH SET (6, 'Gia', '12A1', 7) WHERE MaHS = 6;",
      "ADD INTO HOCSINH (MaHS, HoTen, Lop, Diem) VALUES (6, 'Gia', '12A1', 7);",
      "INSERT INTO HOCSINH (MaHS, HoTen, Lop, Diem) VALUES (6, 'Gia', '12A1', 7);"
    ],
    "correctIndex": 3,
    "hint": "Cú pháp: INSERT INTO bảng (cột...) VALUES (giá trị...).",
    "explanation": "INSERT INTO <bảng> (<cột>) VALUES (<giá trị>) thêm một dòng mới; thứ tự giá trị phải khớp thứ tự cột. SQL không có lệnh ADD INTO; UPDATE dùng để sửa dòng đã có (UPDATE ... SET ... WHERE ...) chứ không thêm dòng mới. Ví dụ thêm nhiều dòng một lệnh: INSERT INTO HOCSINH (MaHS, HoTen, Lop, Diem) VALUES (6, 'Gia', '12A1', 7), (7, 'Hoa', '12A2', 8); các giá trị chuỗi phải đặt trong dấu nháy đơn."
  },
  {
    "id": "CS12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "UPDATE thiếu WHERE",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Điều gì xảy ra khi thực thi UPDATE HOCSINH SET Diem = 10; (không có mệnh đề WHERE)?",
    "options": [
      "Diem của tất cả học sinh bị đặt thành 10",
      "Chỉ những học sinh có Diem NULL được đổi",
      "Chỉ học sinh đầu tiên được đổi điểm",
      "Lệnh báo lỗi cú pháp"
    ],
    "correctIndex": 0,
    "hint": "Không có WHERE thì không có bộ lọc dòng.",
    "explanation": "UPDATE HOCSINH SET Diem = 10; không có mệnh đề WHERE nên không có bộ lọc dòng: lệnh áp dụng cho mọi dòng của bảng, toàn bộ học sinh đều bị đặt Diem = 10. Lệnh này hoàn toàn đúng cú pháp nên hệ quản trị không báo lỗi, đó chính là cái bẫy nguy hiểm. Không có chuyện 'chỉ dòng đầu tiên' hay 'chỉ các dòng NULL' bị đổi, vì không có điều kiện nào. Cách phòng tránh: viết thử SELECT với cùng WHERE để xem các dòng sẽ bị ảnh hưởng, chạy trong transaction để có thể ROLLBACK, và luôn kiểm tra số dòng báo 'rows affected'."
  },
  {
    "id": "CS12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Lệnh DELETE",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Câu lệnh nào xóa các học sinh có điểm dưới 5 khỏi bảng HOCSINH?",
    "options": [
      "DELETE HOCSINH.Diem < 5;",
      "REMOVE HOCSINH WHERE Diem < 5;",
      "DELETE FROM HOCSINH WHERE Diem < 5;",
      "DROP FROM HOCSINH WHERE Diem < 5;"
    ],
    "correctIndex": 2,
    "hint": "DELETE FROM bảng WHERE điều kiện.",
    "explanation": "DELETE FROM <bảng> WHERE <điều kiện> xóa các dòng thỏa điều kiện. DROP dùng để xóa cả bảng hoặc đối tượng CSDL, không có cú pháp DROP FROM; SQL không có lệnh REMOVE; cách viết DELETE HOCSINH.Diem < 5 không đúng cú pháp. Cảnh báo thực hành: DELETE FROM HOCSINH; không có WHERE sẽ xóa mọi dòng của bảng; hãy chạy SELECT * FROM HOCSINH WHERE Diem < 5; trước để xem đúng các dòng sẽ bị xóa."
  },
  {
    "id": "CS12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "DELETE và TRUNCATE",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điểm khác nhau đúng giữa DELETE FROM HOCSINH; và TRUNCATE TABLE HOCSINH; là:",
    "options": [
      "TRUNCATE chỉ xóa được duy nhất một dòng trong mỗi lần chạy",
      "TRUNCATE xóa toàn bộ dòng nhanh, không dùng WHERE; DELETE có thể kèm WHERE",
      "Cả hai lệnh đều xóa luôn cả cấu trúc bảng khỏi cơ sở dữ liệu",
      "TRUNCATE có thể kèm WHERE để lọc dòng còn DELETE thì không dùng được WHERE"
    ],
    "correctIndex": 1,
    "hint": "TRUNCATE giữ cấu trúc bảng nhưng không lọc được dòng.",
    "explanation": "DELETE là lệnh DML có thể kèm WHERE để xóa một phần dữ liệu, ghi nhật ký từng dòng nên có thể hoàn tác trong giao dịch nhưng chậm với bảng lớn. TRUNCATE TABLE xóa toàn bộ dòng một lần, nhanh vì giải phóng trang dữ liệu thay vì ghi từng dòng, không dùng được WHERE và thường đặt lại bộ đếm tự tăng (AUTO_INCREMENT). Cả hai chỉ xóa dữ liệu, cấu trúc bảng vẫn còn; chỉ DROP TABLE mới xóa luôn cấu trúc. Vì vậy các phát biểu 'TRUNCATE có WHERE', 'cả hai xóa cấu trúc' hay 'TRUNCATE chỉ xóa một dòng' đều sai."
  },
  {
    "id": "CS12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "COMMIT và ROLLBACK",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong một giao dịch (transaction), lệnh ROLLBACK có tác dụng gì?",
    "options": [
      "Xóa toàn bộ bảng đang được dùng trong giao dịch khỏi CSDL",
      "Lưu vĩnh viễn mọi thay đổi của giao dịch vào cơ sở dữ liệu",
      "Hủy mọi thay đổi chưa COMMIT và đưa dữ liệu về trạng thái trước giao dịch",
      "Cấp quyền thao tác trên bảng cho người dùng khác trong hệ thống"
    ],
    "correctIndex": 2,
    "hint": "Roll back = quay lui.",
    "explanation": "ROLLBACK hủy các thay đổi đã thực hiện trong giao dịch hiện tại mà chưa COMMIT, đưa CSDL về trạng thái ngay trước khi giao dịch bắt đầu. COMMIT mới là lệnh lưu vĩnh viễn thay đổi; xóa bảng là DROP; cấp quyền là GRANT. Ví dụ trình tự: BEGIN; UPDATE ...; (kiểm tra thấy sai) ROLLBACK; thì dữ liệu về như cũ; nếu kết quả đúng thì chạy COMMIT; để chốt. Mẹo nhớ: COMMIT = chốt, ROLLBACK = quay lui."
  },
  {
    "id": "CS12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tính nguyên tử trong chuyển tiền",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một giao dịch chuyển 100 từ tài khoản A sang B gồm hai lệnh UPDATE (trừ A rồi cộng B). Lệnh đầu thành công nhưng hệ thống lỗi trước khi lệnh thứ hai chạy. Tính nguyên tử (Atomicity) bảo đảm điều gì?",
    "options": [
      "A mất 100 còn B không nhận được tiền",
      "Tiền được giữ ở trạng thái lơ lửng cho đến khi sửa lỗi",
      "Giao dịch bị hoàn tác, A không bị mất 100",
      "B nhận 100 mà A không bị trừ"
    ],
    "correctIndex": 2,
    "hint": "Atomicity: tất cả hoặc không gì cả.",
    "explanation": "Giao dịch chuyển tiền là một đơn vị không thể chia nhỏ: hai lệnh UPDATE (trừ A, cộng B) phải cùng thành công hoặc cùng không có hiệu lực, đó là Atomicity (nguyên tử). Khi lệnh đầu đã chạy nhưng hệ thống lỗi trước lệnh thứ hai, hệ quản trị hoàn tác (rollback) phần đã làm, nên A không bị mất 100 và tổng tiền hai tài khoản vẫn nhất quán. Các trạng thái 'A mất 100 mà B không nhận', 'B nhận mà A không bị trừ' hay 'tiền lơ lửng' đều là dữ liệu không nhất quán mà ACID loại trừ. Mẹo nhớ: Atomicity = tất cả hoặc không gì."
  },
  {
    "id": "CS12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "UPDATE có điều kiện",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bảng HOCSINH có An (12A1, 8), Binh (12A2, 6), Dung (12A1, 5). Sau UPDATE HOCSINH SET Diem = Diem + 1 WHERE Lop = '12A1'; số dòng bị ảnh hưởng và điểm mới của An là:",
    "options": [
      "2 dòng; An = 8",
      "1 dòng; An = 9",
      "2 dòng; An = 9",
      "3 dòng; An = 9"
    ],
    "correctIndex": 2,
    "hint": "Chỉ những dòng có Lop = '12A1' được cập nhật.",
    "explanation": "Điều kiện Lop = '12A1' khớp An và Dung nên 2 dòng bị ảnh hưởng; mỗi dòng được cộng thêm 1: An từ 8 thành 9, Dung từ 5 thành 6. Binh thuộc 12A2 giữ nguyên 6, vì vậy không phải 3 dòng. Nếu không có WHERE thì cả 3 học sinh đều tăng điểm. Lưu ý khi kiểm tra: sau UPDATE, hệ quản trị thường báo 'Rows affected: 2' cho biết số dòng bị ảnh hưởng, giúp phát hiện điều kiện WHERE viết sai (ví dụ báo 3 dòng khi chỉ mong đợi 2 dòng)."
  },
  {
    "id": "CS12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "ROLLBACK trong giao dịch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tài khoản A có 500, B có 200. Thực hiện: BEGIN; UPDATE TK SET SoDu = SoDu - 150 WHERE Ten = 'A'; UPDATE TK SET SoDu = SoDu + 150 WHERE Ten = 'B'; ROLLBACK; Sau đó SELECT SoDu của A cho kết quả:",
    "options": [
      "350",
      "200",
      "650",
      "500"
    ],
    "correctIndex": 3,
    "hint": "ROLLBACK hoàn tác mọi thay đổi chưa COMMIT.",
    "explanation": "Khi chạy BEGIN, hai lệnh UPDATE chỉ thay đổi dữ liệu tạm thời trong giao dịch: A giảm 500 − 150 = 350 và B tăng 200 + 150 = 350. Nhưng lệnh ROLLBACK được gọi khi chưa COMMIT nên hủy cả hai thay đổi, đưa dữ liệu về trạng thái ban đầu: A = 500 và B = 200. Giá trị 350 sẽ đúng nếu giao dịch được COMMIT; 650 là cộng thay vì trừ; 200 là số dư của B chứ không phải của A. Mẹo: ROLLBACK = như chưa từng xảy ra; chỉ COMMIT mới ghi vĩnh viễn."
  },
  {
    "id": "CS12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "DROP, DELETE, TRUNCATE",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lệnh nào xóa cả dữ liệu lẫn cấu trúc (định nghĩa) của bảng HOCSINH khỏi CSDL?",
    "options": [
      "DROP TABLE HOCSINH;",
      "DELETE FROM HOCSINH;",
      "TRUNCATE TABLE HOCSINH;",
      "UPDATE HOCSINH SET Diem = NULL;"
    ],
    "correctIndex": 0,
    "hint": "Hai lệnh còn lại chỉ xóa dòng, bảng rỗng vẫn tồn tại.",
    "explanation": "DROP TABLE xóa hoàn toàn bảng gồm cấu trúc, ràng buộc, chỉ mục và dữ liệu. DELETE FROM không WHERE và TRUNCATE chỉ xóa dữ liệu, bảng rỗng vẫn còn để chèn tiếp. UPDATE ... SET Diem = NULL chỉ thay đổi giá trị chứ không xóa dòng nào. Mẹo ghi nhớ mức độ xóa: DELETE xóa dòng (có thể lọc bằng WHERE và hoàn tác trong giao dịch), TRUNCATE xóa sạch dòng nhưng giữ bảng, DROP xóa luôn bảng; câu lệnh DROP TABLE HOCSINH; không thể dùng SELECT trên HOCSINH sau đó nữa."
  },
  {
    "id": "CS12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "COMMIT rồi ROLLBACK",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tài khoản A có 500. Thực hiện: BEGIN; UPDATE TK SET SoDu = SoDu - 150 WHERE Ten = 'A'; COMMIT; ROLLBACK; Sau đó SoDu của A là:",
    "options": [
      "150",
      "350",
      "500",
      "650"
    ],
    "correctIndex": 1,
    "hint": "Sau COMMIT, giao dịch đã kết thúc và thay đổi được lưu vĩnh viễn.",
    "explanation": "UPDATE đưa A từ 500 xuống 500 − 150 = 350. Lệnh COMMIT sau đó ghi vĩnh viễn thay đổi và kết thúc giao dịch hiện tại. Khi ROLLBACK được gọi tiếp theo thì không còn giao dịch mở nào để hoàn tác (hoặc nó chỉ tác động lên phần mới chưa commit, mà ở đây không có gì), nên số dư của A vẫn là 350. Giá trị 500 là lỗi khi nghĩ ROLLBACK hủy được cả phần đã COMMIT, trong khi nó chỉ hủy phần chưa COMMIT; 650 là cộng thay vì trừ; 150 là số tiền chuyển, không phải số dư. Mẹo nhớ: sau COMMIT là không thể quay lui."
  },
  {
    "id": "CS12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Dạng chuẩn 1NF",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một bảng đạt dạng chuẩn thứ nhất (1NF) khi:",
    "options": [
      "Có ít nhất hai khóa ngoại",
      "Mọi thuộc tính chỉ chứa giá trị nguyên tử (không lặp, không phân rã được)",
      "Mọi thuộc tính không khóa phụ thuộc đầy đủ vào khóa chính",
      "Không còn phụ thuộc bắc cầu"
    ],
    "correctIndex": 1,
    "hint": "1NF yêu cầu mỗi ô chỉ chứa một giá trị.",
    "explanation": "Dạng chuẩn 1NF yêu cầu mỗi thuộc tính chỉ chứa giá trị nguyên tử (không thể chia nhỏ thêm) và không có nhóm thuộc tính lặp lại hay danh sách trong cùng một ô. Ví dụ cột SoDienThoai chứa 'A, B' trong một ô vi phạm 1NF; cách sửa là tách thành nhiều dòng hoặc tách bảng riêng. Phụ thuộc đầy đủ vào khóa chính là điều kiện của 2NF; không có phụ thuộc bắc cầu là điều kiện của 3NF; còn số khóa ngoại không liên quan tới dạng chuẩn. Mẹo nhớ: 1NF = mỗi ô một giá trị, 2NF = phụ thuộc đủ khóa, 3NF = không bắc cầu."
  },
  {
    "id": "CS12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tạo khung nhìn VIEW",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu lệnh nào tạo một khung nhìn (VIEW) tên DS_GIOI gồm các học sinh có điểm từ 8 trở lên?",
    "options": [
      "CREATE TABLE DS_GIOI AS VIEW HOCSINH WHERE Diem >= 8;",
      "INSERT VIEW DS_GIOI SELECT * FROM HOCSINH;",
      "MAKE VIEW DS_GIOI FROM HOCSINH WHERE Diem >= 8;",
      "CREATE VIEW DS_GIOI AS SELECT * FROM HOCSINH WHERE Diem >= 8;"
    ],
    "correctIndex": 3,
    "hint": "CREATE VIEW tên AS câu truy vấn SELECT.",
    "explanation": "VIEW (khung nhìn) là bảng ảo lưu sẵn một câu truy vấn SELECT; dữ liệu không được sao chép riêng mà được truy vấn lại từ bảng gốc mỗi khi dùng view. Cú pháp chuẩn: CREATE VIEW <tên> AS SELECT ...; vì vậy CREATE VIEW DS_GIOI AS SELECT * FROM HOCSINH WHERE Diem >= 8; tạo đúng view học sinh giỏi. View giúp đơn giản hóa truy vấn phức tạp và hạn chế quyền truy cập theo cột hoặc dòng. Các cách viết CREATE TABLE ... AS VIEW, MAKE VIEW hoặc INSERT VIEW không có trong SQL chuẩn. Muốn xóa view dùng DROP VIEW DS_GIOI;."
  },
  {
    "id": "CS12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nhóm lệnh DDL",
    "category": "exam",
    "difficulty": "easy",
    "question": "Các lệnh nào sau đây thuộc nhóm DDL (định nghĩa dữ liệu)?",
    "options": [
      "INSERT, UPDATE, DELETE",
      "COMMIT, ROLLBACK",
      "CREATE, ALTER, DROP",
      "GRANT, REVOKE"
    ],
    "correctIndex": 2,
    "hint": "DDL làm việc với cấu trúc: bảng, cột, chỉ mục.",
    "explanation": "DDL (Data Definition Language) gồm CREATE, ALTER, DROP (và TRUNCATE) dùng định nghĩa hoặc thay đổi cấu trúc CSDL. INSERT, UPDATE, DELETE là DML; GRANT, REVOKE là DCL; COMMIT, ROLLBACK là TCL. Mẹo nhớ bốn nhóm: DDL định nghĩa (CREATE, ALTER, DROP), DML thao tác (INSERT, UPDATE, DELETE, SELECT), DCL phân quyền (GRANT, REVOKE), TCL giao dịch (COMMIT, ROLLBACK, SAVEPOINT)."
  },
  {
    "id": "CS12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Dạng chuẩn 2NF",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng chuẩn thứ hai (2NF) yêu cầu điều gì, ngoài việc đã đạt 1NF?",
    "options": [
      "Bảng không được chứa bất kỳ thuộc tính nào có kiểu dữ liệu số",
      "Bảng chỉ được có đúng hai cột: một cột khóa và một cột dữ liệu",
      "Mọi thuộc tính không khóa phụ thuộc đầy đủ vào toàn bộ khóa chính (không phụ thuộc bộ phận)",
      "Mọi thuộc tính của bảng phải đồng thời là khóa ngoại tham chiếu sang bảng khác"
    ],
    "correctIndex": 2,
    "hint": "Vấn đề chỉ xuất hiện với khóa chính gồm nhiều cột.",
    "explanation": "Dạng chuẩn 2NF (với điều kiện đã đạt 1NF) yêu cầu mọi thuộc tính không khóa phải phụ thuộc đầy đủ vào toàn bộ khóa chính, không được chỉ phụ thuộc vào một phần của khóa kết hợp; phụ thuộc vào một phần khóa gọi là phụ thuộc bộ phận. Vấn đề này chỉ xuất hiện khi khóa chính gồm nhiều cột: nếu khóa chính chỉ có một cột thì bảng đạt 1NF tự động đạt 2NF. Ví dụ CHITIET(MaDH, MaSP, TenSP, SoLuong) có TenSP chỉ phụ thuộc MaSP nên vi phạm 2NF. Các phương án khác (mọi thuộc tính là khóa ngoại, không có kiểu số, chỉ hai cột) không phải yêu cầu của dạng chuẩn."
  },
  {
    "id": "CS12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Dạng chuẩn 3NF",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dạng chuẩn 3NF loại bỏ loại phụ thuộc nào?",
    "options": [
      "Phụ thuộc bộ phận của thuộc tính không khóa vào một phần của khóa chính kết hợp",
      "Phụ thuộc bắc cầu của thuộc tính không khóa vào khóa chính thông qua thuộc tính không khóa khác",
      "Các khóa ngoại tham chiếu vòng giữa nhiều bảng theo một chu trình",
      "Thuộc tính đa trị, tức một ô chứa nhiều giá trị cùng lúc ở một dòng"
    ],
    "correctIndex": 1,
    "hint": "Dạng A → B → C mà A là khóa chính, B và C không khóa.",
    "explanation": "Dạng chuẩn 3NF (đã đạt 2NF) yêu cầu không có phụ thuộc bắc cầu: một thuộc tính không khóa không được phụ thuộc vào khóa chính thông qua một thuộc tính không khóa khác, tức dạng A → B → C với A là khóa, B và C không khóa. Ví dụ MaHS → MaLop → TenLop: TenLop phụ thuộc bắc cầu nên cần tách sang bảng LOP(MaLop, TenLop). Phụ thuộc bộ phận vào một phần khóa chính do 2NF xử lý, thuộc tính đa trị do 1NF xử lý, còn khóa ngoại tham chiếu vòng không phải khái niệm của dạng chuẩn. Mẹo nhớ: 3NF = 'các thuộc tính không khóa phải phụ thuộc vào khóa, toàn bộ khóa và chỉ khóa'."
  },
  {
    "id": "CS12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Lệnh ALTER TABLE",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu lệnh nào thêm cột Email kiểu VARCHAR(100) vào bảng HOCSINH đã tồn tại?",
    "options": [
      "UPDATE TABLE HOCSINH ADD Email VARCHAR(100);",
      "CREATE COLUMN HOCSINH.Email VARCHAR(100);",
      "INSERT COLUMN Email INTO HOCSINH;",
      "ALTER TABLE HOCSINH ADD Email VARCHAR(100);"
    ],
    "correctIndex": 3,
    "hint": "Thay đổi cấu trúc bảng dùng ALTER.",
    "explanation": "ALTER TABLE <bảng> ADD <cột> <kiểu> thêm cột mới vào bảng đã tồn tại (các dòng cũ nhận giá trị NULL hoặc DEFAULT). UPDATE sửa dữ liệu, INSERT thêm dòng, và SQL chuẩn không có câu lệnh CREATE COLUMN. Ví dụ liên quan: ALTER TABLE HOCSINH DROP COLUMN Email; xóa cột vừa thêm, và ALTER TABLE HOCSINH MODIFY Email VARCHAR(150); (MySQL) đổi kiểu của cột; sau khi thêm cột, các dòng cũ có Email là NULL."
  },
  {
    "id": "CS12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Stored procedure",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ưu điểm nào sau đây là của thủ tục lưu trữ (stored procedure)?",
    "options": [
      "Chỉ dùng được vào một việc duy nhất là xóa các bảng không cần",
      "Không cần máy chủ cơ sở dữ liệu vì mã SQL chạy ngay trên máy khách",
      "Tự động thiết kế sơ đồ ER và sinh các bảng từ yêu cầu bài toán",
      "Biên dịch và lưu sẵn trên máy chủ, tái sử dụng, giảm lưu lượng và hỗ trợ phân quyền"
    ],
    "correctIndex": 3,
    "hint": "Một đoạn mã SQL được đặt tên và gọi nhiều lần bằng CALL/EXEC.",
    "explanation": "Stored procedure là khối lệnh SQL (có tham số, điều kiện, vòng lặp) lưu trong CSDL; gọi bằng một lệnh từ ứng dụng nên giảm dữ liệu truyền qua mạng, tái sử dụng logic nghiệp vụ, tăng tốc nhờ kế hoạch thực thi được lưu và cho phép chỉ cấp quyền chạy thủ tục thay vì quyền trực tiếp trên bảng. Nó chạy trên máy chủ CSDL, không thiết kế ER và không giới hạn việc xóa bảng."
  },
  {
    "id": "CS12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vi phạm 2NF",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bảng CHITIET(MaDH, MaSP, TenSP, SoLuong) có khóa chính (MaDH, MaSP); TenSP chỉ phụ thuộc vào MaSP. Bảng này vi phạm dạng chuẩn nào và cách khắc phục là gì?",
    "options": [
      "Vi phạm 2NF; tách bảng SANPHAM(MaSP, TenSP)",
      "Vi phạm 1NF; cần thêm các cột lặp để chứa nhiều giá trị",
      "Vi phạm 3NF; cần xóa cột SoLuong khỏi bảng chi tiết",
      "Không vi phạm dạng chuẩn nào nên không cần chỉnh sửa gì"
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
    "topic": "Vi phạm 3NF",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bảng HOCSINH(MaHS, HoTen, MaLop, TenLop) có khóa chính MaHS, trong đó MaLop → TenLop. Bảng đạt 2NF nhưng vi phạm dạng chuẩn nào và vì sao?",
    "options": [
      "3NF, do TenLop phụ thuộc bắc cầu vào MaHS qua MaLop",
      "1NF, do bảng có nhiều hơn 3 cột trong một bản ghi",
      "BCNF, do bảng không có khóa ngoại tham chiếu đi đâu cả",
      "2NF, do khóa chính của bảng này gồm tới hai cột"
    ],
    "correctIndex": 0,
    "hint": "Xét chuỗi phụ thuộc MaHS → MaLop → TenLop.",
    "explanation": "Xét chuỗi phụ thuộc MaHS → MaLop → TenLop. Khóa chính chỉ có một cột (MaHS) nên không thể có phụ thuộc bộ phận, vì thế bảng đạt 2NF. Tuy nhiên TenLop phụ thuộc vào MaLop là một thuộc tính không khóa, còn MaLop phụ thuộc vào khóa MaHS: đó là phụ thuộc bắc cầu nên vi phạm 3NF; hậu quả là tên lớp bị lặp lại ở mọi học sinh cùng lớp, sửa tên lớp phải sửa nhiều dòng. Khắc phục: tách bảng LOP(MaLop, TenLop) và giữ MaLop làm khóa ngoại trong HOCSINH. Các lập luận 1NF (nhiều cột) hay BCNF (không có khóa ngoại) không đúng bản chất."
  },
  {
    "id": "CS12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Truy vấn tổng hợp JOIN, GROUP BY, HAVING",
    "category": "exam",
    "difficulty": "hard",
    "question": "Với LOP: (L1,12A1), (L2,12A2), (L3,12A3) và HOCSINH: (1,An,L1), (2,Binh,L1), (3,Chi,L2), (4,Dung,NULL), kết quả của SELECT l.TenLop, COUNT(*) AS SoHS FROM LOP l INNER JOIN HOCSINH h ON l.MaLop = h.MaLop GROUP BY l.TenLop HAVING COUNT(*) >= 2; là:",
    "options": [
      "Hai dòng: 12A1 (2) và 12A2 (1)",
      "Không có dòng nào",
      "Ba dòng, mỗi lớp một dòng",
      "Một dòng: 12A1 với SoHS = 2"
    ],
    "correctIndex": 3,
    "hint": "INNER JOIN trước, nhóm theo lớp, rồi lọc nhóm có từ 2 học sinh trở lên.",
    "explanation": "Thực hiện lần lượt theo thứ tự thực thi: (1) INNER JOIN cho 3 dòng (12A1-An, 12A1-Binh, 12A2-Chi); Dung (MaLop NULL) và lớp 12A3 bị loại. (2) GROUP BY TenLop tạo hai nhóm: 12A1 có 2 dòng, 12A2 có 1 dòng. (3) HAVING COUNT(*) >= 2 giữ nhóm 12A1, nên kết quả đúng một dòng (12A1, 2). Kết quả có thêm 12A2 là do quên điều kiện HAVING; kết quả ba dòng mỗi lớp một dòng là do nhầm sang LEFT JOIN từ LOP và bỏ HAVING; còn 'không có dòng nào' sai vì nhóm 12A1 đạt điều kiện. Mẹo: HAVING lọc nhóm sau khi COUNT."
  },
  {
    "id": "CS12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khai báo DOCTYPE HTML5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dòng khai báo nào ở đầu tài liệu cho trình duyệt biết đây là trang HTML5?",
    "options": [
      "<html version=\"5\">",
      "<?html5?>",
      "<doctype=html5>",
      "<!DOCTYPE html>"
    ],
    "correctIndex": 3,
    "hint": "Khai báo ngắn gọn nhất, không phân biệt hoa thường, nằm trước thẻ <html>.",
    "explanation": "HTML5 rút gọn khai báo kiểu tài liệu thành <!DOCTYPE html>, đặt ở dòng đầu tiên, trước thẻ <html>. Dòng này không phải là thẻ HTML mà là chỉ thị cho trình duyệt biết nên hiển thị ở chế độ chuẩn (standards mode) thay vì chế độ quirks (tương thích kiểu cũ có thể làm sai lệch bố cục). Nó không phân biệt hoa thường và không cần số phiên bản hay đường dẫn DTD dài như HTML 4 hay XHTML. Các cú pháp <html version=\"5\">, <?html5?> hay <doctype=html5> không phải khai báo hợp lệ. Mẹo nhớ: HTML5 chỉ cần gõ đúng <!DOCTYPE html>."
  },
  {
    "id": "CS12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Phần head của trang HTML",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thẻ <head> của một trang HTML thường chứa nội dung nào?",
    "options": [
      "Chân trang của website",
      "Các form nhập dữ liệu",
      "Nội dung hiển thị chính như đoạn văn và hình ảnh",
      "Siêu dữ liệu như <title>, <meta>, liên kết tới CSS"
    ],
    "correctIndex": 3,
    "hint": "Phần này không hiển thị trực tiếp trong vùng nội dung của trang.",
    "explanation": "Thẻ <head> chứa siêu dữ liệu (metadata) mô tả trang mà không hiển thị trực tiếp trong vùng nội dung: tiêu đề hiện trên tab trình duyệt (<title>), khai báo bảng mã và viewport (<meta>), liên kết tới tệp CSS (<link>) hoặc nạp mã script. Nội dung nhìn thấy như đoạn văn, hình ảnh, form nhập liệu phải đặt trong <body>; chân trang của website thường dùng thẻ <footer> nằm trong <body>. Mẹo nhớ: head = đầu (thông tin về trang), body = thân (nội dung của trang). Thiếu <title> thì tab thường hiện địa chỉ trang."
  },
  {
    "id": "CS12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thẻ liên kết",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thẻ HTML nào tạo siêu liên kết tới một địa chỉ URL?",
    "options": [
      "<href>Link</href>",
      "<url>https://example.com</url>",
      "<a href=\"https://example.com\">Link</a>",
      "<link src=\"https://example.com\">Link</link>"
    ],
    "correctIndex": 2,
    "hint": "Thẻ anchor, thuộc tính href chỉ đích đến.",
    "explanation": "Thẻ <a> (anchor) kết hợp thuộc tính href tạo siêu liên kết, nội dung bên trong là văn bản hiển thị. Thẻ <link> chỉ dùng trong <head> để nạp tài nguyên như CSS; <url> và <href> không phải thẻ HTML. Ví dụ thực hành: <a href='https://example.com' target='_blank'>Mở trang</a> mở liên kết trong tab mới; còn href='#muc2' dẫn tới phần tử có id='muc2' ngay trong cùng trang."
  },
  {
    "id": "CS12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thẻ ngữ nghĩa HTML5",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thẻ nào dưới đây KHÔNG phải là thẻ ngữ nghĩa (semantic) của HTML5?",
    "options": [
      "<div>",
      "<header>",
      "<nav>",
      "<footer>"
    ],
    "correctIndex": 0,
    "hint": "Thẻ ngữ nghĩa có tên gợi rõ vai trò của vùng nội dung.",
    "explanation": "Thẻ ngữ nghĩa (semantic) là thẻ mà chính tên gọi đã nói lên vai trò của vùng nội dung: <header> (đầu trang), <nav> (thanh điều hướng), <main> (nội dung chính), <article>, <section>, <aside>, <footer> (chân trang). Chúng giúp trình đọc màn hình, công cụ tìm kiếm và lập trình viên hiểu cấu trúc trang, đồng thời hỗ trợ SEO và khả năng truy cập. <div> chỉ là khối chứa trung tính, không mang ý nghĩa gì, dùng khi không có thẻ ngữ nghĩa phù hợp, nên nó là đáp án 'không phải thẻ ngữ nghĩa'. Mẹo: tên thẻ nói được nội dung là gì thì đó là thẻ ngữ nghĩa."
  },
  {
    "id": "CS12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Block và inline",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điểm khác biệt chính giữa <div> và <span> là gì?",
    "options": [
      "<div> là phần tử nội dòng (inline) còn <span> là phần tử khối (block)",
      "Cả hai thẻ đều bắt buộc phải có thuộc tính href mới hiển thị được",
      "<div> là phần tử khối (block) xuống dòng riêng; <span> là phần tử nội dòng (inline)",
      "<span> chỉ được phép dùng bên trong thẻ <head> của trang HTML"
    ],
    "correctIndex": 2,
    "hint": "Một thẻ chiếm cả dòng, thẻ kia chỉ chiếm vừa nội dung.",
    "explanation": "<div> là phần tử khối (block, mặc định display: block): luôn bắt đầu ở dòng mới và chiếm toàn bộ chiều rộng của phần tử cha, dùng để chia khối bố cục lớn. <span> là phần tử nội dòng (inline, mặc định display: inline): chỉ chiếm vừa nội dung, không xuống dòng, dùng để định dạng một đoạn chữ ngay trong dòng (ví dụ tô màu một từ). Hai thẻ đều không có nghĩa riêng, cũng không bắt buộc thuộc tính href (đó là của thẻ <a>), và <span> nằm trong <body> chứ không phải trong <head>. Có thể đổi bản chất bằng CSS display: ví dụ div { display: inline; }."
  },
  {
    "id": "CS12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thuộc tính alt của ảnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thuộc tính alt trong thẻ <img> có tác dụng gì?",
    "options": [
      "Đặt đường dẫn tới tệp ảnh cần hiển thị trên trang",
      "Mô tả văn bản thay thế khi ảnh không tải được và hỗ trợ trình đọc màn hình",
      "Đặt chiều rộng và chiều cao hiển thị của ảnh trên trang",
      "Làm cho ảnh nhấp nháy để thu hút sự chú ý của người xem"
    ],
    "correctIndex": 1,
    "hint": "Alt viết tắt của alternative text.",
    "explanation": "alt cung cấp văn bản thay thế hiển thị khi ảnh lỗi/không tải được, đồng thời giúp người khiếm thị (trình đọc màn hình) và công cụ SEO hiểu nội dung ảnh. Kích thước đặt bằng width/height, đường dẫn đặt bằng src. Ví dụ: <img src='meo.jpg' alt='Con mèo đang ngủ' width='300'>; nếu tệp meo.jpg bị lỗi, trình duyệt hiển thị chữ 'Con mèo đang ngủ' thay cho ảnh, nên alt cần mô tả nội dung chứ không chỉ ghi 'ảnh'."
  },
  {
    "id": "CS12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra dữ liệu form bằng HTML5",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử nào yêu cầu trình duyệt tự kiểm tra định dạng email và bắt buộc nhập trước khi gửi form?",
    "options": [
      "<input type=\"mail\" mandatory>",
      "<input type=\"email\" required>",
      "<input type=\"text\" email>",
      "<email required></email>"
    ],
    "correctIndex": 1,
    "hint": "type quyết định kiểm tra định dạng, required quyết định bắt buộc.",
    "explanation": "Để trình duyệt tự kiểm tra, dùng đúng hai thành phần chuẩn: type=\"email\" yêu cầu giá trị có dạng địa chỉ email (có ký tự @ và tên miền) và thuộc tính logic required bắt buộc người dùng không bỏ trống trước khi gửi form; nếu sai trình duyệt chặn submit và hiện thông báo. Các cách viết còn lại không hợp lệ: type=\"text\" không kiểm tra định dạng và email không phải thuộc tính; 'mail' không phải giá trị của type; 'mandatory' không phải thuộc tính; <email> không phải thẻ HTML. Lưu ý kiểm tra phía trình duyệt không thay thế kiểm tra phía máy chủ."
  },
  {
    "id": "CS12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Liên kết label với input",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để nhấp vào chữ 'Họ tên' sẽ đưa con trỏ vào ô nhập, đoạn mã nào đúng?",
    "options": [
      "<label>Họ tên</label> <input label=\"hoten\">",
      "<label for=\"hoten\">Họ tên</label> <input id=\"hoten\">",
      "<label id=\"hoten\">Họ tên</label> <input for=\"hoten\">",
      "<label name=\"hoten\">Họ tên</label> <input name=\"hoten\">"
    ],
    "correctIndex": 1,
    "hint": "Thuộc tính for của label phải trùng với id của input.",
    "explanation": "Thuộc tính for của <label> phải có giá trị trùng với id của phần tử form cần liên kết. Đoạn <label for=\"hoten\">Họ tên</label> <input id=\"hoten\"> liên kết nhãn với ô nhập, nhờ đó nhấp chuột vào chữ 'Họ tên' sẽ đưa con trỏ vào ô và trình đọc màn hình đọc đúng nhãn cho người khiếm thị; vùng nhấp lớn hơn cũng tiện cho thao tác chạm trên điện thoại. Nếu đảo vai trò (id trên label, for trên input) hoặc dùng name/label thì không tạo được liên kết vì các thuộc tính đó không có chức năng này. Cách khác: bọc <input> bên trong <label> thì cũng liên kết ngầm."
  },
  {
    "id": "CS12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Thẻ meta viewport",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thẻ nào giúp trang web hiển thị đúng tỉ lệ trên thiết bị di động (responsive)?",
    "options": [
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
      "<meta charset=\"UTF-8\"> chỉ khai báo bảng mã ký tự của trang",
      "<link rel=\"mobile\" href=\"auto\"> để tự nhận diện thiết bị di động",
      "<meta name=\"author\" content=\"width=device\"> khai báo tên tác giả"
    ],
    "correctIndex": 0,
    "hint": "Thẻ này đặt trong <head> và điều khiển vùng nhìn (viewport).",
    "explanation": "Thẻ <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> đặt trong <head> báo cho trình duyệt di động đặt chiều rộng vùng hiển thị bằng chiều rộng thật của thiết bị (width=device-width) và mức thu phóng ban đầu 1:1 (initial-scale=1). Thiếu thẻ này, trình duyệt di động mặc định giả lập khoảng 980px rồi thu nhỏ trang, làm chữ rất nhỏ và các media query theo chiều rộng không phát huy tác dụng. meta charset chỉ khai báo bảng mã ký tự (UTF-8); name=\"author\" chỉ ghi tác giả; rel=\"mobile\" không phải giá trị hợp lệ."
  },
  {
    "id": "CS12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Gộp ô trong bảng",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong một bảng HTML, thuộc tính nào gộp một ô <td> trải dài qua 2 cột?",
    "options": [
      "merge=\"2\"",
      "rowspan=\"2\"",
      "colspan=\"2\"",
      "span=\"2\""
    ],
    "correctIndex": 2,
    "hint": "col là cột (column), row là hàng.",
    "explanation": "colspan=\"2\" làm ô trải ngang qua 2 cột liên tiếp, còn rowspan=\"2\" làm ô trải dọc qua 2 hàng. 'span' chỉ dùng cho <col>/<colgroup>, và 'merge' không phải thuộc tính HTML. Khi dùng colspan cần giảm số ô còn lại trong hàng đó để tổng số cột khớp. Ví dụ: <td colspan='2'>Tổng</td> chiếm chỗ hai ô; nếu hàng đầu có 3 cột mà một ô colspan='2' thì hàng đó chỉ còn thêm 1 ô <td> nữa, nếu thừa thiếu sẽ làm bảng vỡ bố cục."
  },
  {
    "id": "CS12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bộ chọn class và id",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong CSS, ký hiệu nào dùng để chọn phần tử theo class và theo id?",
    "options": [
      "* cho class và $ cho id",
      "# cho class và . cho id",
      "@ cho class và & cho id",
      ". cho class và # cho id"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ .menu và #header.",
    "explanation": "Bộ chọn class bắt đầu bằng dấu chấm (.menu) và có thể áp dụng cho nhiều phần tử; bộ chọn id bắt đầu bằng dấu thăng (#header) và id phải duy nhất trong trang. Đảo hai ký hiệu là lỗi hay gặp; @ dùng cho at-rule như @media, * là bộ chọn tất cả. Ví dụ: .nut { color: red; } áp dụng cho mọi phần tử có class='nut', còn #logo { width: 100px; } chỉ áp dụng cho phần tử có id='logo'; một phần tử có thể mang nhiều class nhưng chỉ có một id."
  },
  {
    "id": "CS12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Nhúng tệp CSS ngoài",
    "category": "application",
    "difficulty": "easy",
    "question": "Đoạn mã nào liên kết tệp style.css vào trang HTML?",
    "options": [
      "<script href=\"style.css\"></script>",
      "<link rel=\"stylesheet\" href=\"style.css\">",
      "<style src=\"style.css\"></style>",
      "<css href=\"style.css\">"
    ],
    "correctIndex": 1,
    "hint": "Đặt trong <head>, dùng thẻ liên kết tài nguyên.",
    "explanation": "Thẻ <link rel=\"stylesheet\" href=\"...\"> trong <head> nạp tệp CSS ngoài. Thẻ <style> chứa CSS viết trực tiếp (không có thuộc tính src), <script> dùng cho JavaScript, và <css> không phải thẻ HTML. Ví dụ đặt đúng chỗ: <head><link rel='stylesheet' href='css/style.css'></head>; đường dẫn href tính từ vị trí tệp HTML, nên nếu gõ sai đường dẫn thì trang hiển thị không có định dạng."
  },
  {
    "id": "CS12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các thành phần của Box Model",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ trong ra ngoài, các lớp của CSS Box Model là:",
    "options": [
      "Padding → Content → Margin → Border",
      "Border → Content → Padding → Margin",
      "Content → Margin → Border → Padding",
      "Content → Padding → Border → Margin"
    ],
    "correctIndex": 3,
    "hint": "Nội dung ở trong cùng, khoảng cách với phần tử khác ở ngoài cùng.",
    "explanation": "Hộp CSS gồm: Content (nội dung) bên trong cùng, quanh nó là Padding (đệm trong), rồi Border (viền), ngoài cùng là Margin (lề ngoài tách khỏi phần tử khác). Padding nằm trong viền còn margin nằm ngoài viền, đó là điểm hay nhầm. Mẹo nhớ bằng hình ảnh: nội dung giống bức tranh, padding là lớp lót trong khung, border là khung, margin là khoảng trống giữa khung này và khung bên cạnh; vì thế padding có màu nền của phần tử còn margin luôn trong suốt."
  },
  {
    "id": "CS12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính kích thước hộp content-box",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử có width: 200px; padding: 10px; border: 5px solid; margin: 20px; và box-sizing mặc định (content-box). Tổng chiều rộng nó chiếm trên trang theo chiều ngang (gồm cả margin) là:",
    "options": [
      "230px",
      "200px",
      "250px",
      "270px"
    ],
    "correctIndex": 3,
    "hint": "Cộng content + 2 × padding + 2 × border + 2 × margin.",
    "explanation": "Với box-sizing mặc định (content-box), width: 200px chỉ là chiều rộng phần nội dung. Theo chiều ngang hộp chiếm: content 200 + padding 2 × 10 = 20 + border 2 × 5 = 10 + margin 2 × 20 = 40, tổng 200 + 20 + 10 + 40 = 270px. Nếu bỏ margin thì phần nhìn thấy của hộp (content + padding + border) là 230px. Giá trị 250px là khi chỉ cộng margin một phía (20 thay vì 40); 200px chỉ là phần nội dung. Mẹo: mỗi lớp padding, border, margin đều có hai phía (trái và phải) nên phải nhân đôi."
  },
  {
    "id": "CS12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "box-sizing border-box",
    "category": "application",
    "difficulty": "medium",
    "question": "Với box-sizing: border-box và width: 200px; padding: 10px; border: 5px solid; (không có margin), chiều rộng nhìn thấy của hộp (gồm padding và border) là:",
    "options": [
      "200px",
      "230px",
      "210px",
      "215px"
    ],
    "correctIndex": 0,
    "hint": "border-box tính width bao gồm cả padding và border.",
    "explanation": "Với box-sizing: border-box, thuộc tính width bao gồm luôn padding và border, nên hộp nhìn thấy (content + padding + border) luôn rộng đúng 200px; phần nội dung bị co lại còn 200 − 2 × 10 − 2 × 5 = 170px. Con số 230px là kết quả của content-box (200 + 20 + 10); 215px và 210px là các phép cộng thiếu một phần (chỉ cộng một phía hoặc thiếu border). Vì kích thước dễ dự đoán hơn, nhiều dự án đặt * { box-sizing: border-box; } cho mọi phần tử. Margin không nằm trong width ở cả hai chế độ, nó luôn cộng ngoài hộp."
  },
  {
    "id": "CS12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Căn giữa bằng Flexbox",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn CSS nào căn giữa phần tử con theo cả chiều ngang và chiều dọc trong một container?",
    "options": [
      "position: static; margin: auto; top: 50%; left: 50%;",
      "display: block; text-align: center; vertical-align: middle;",
      "float: center; vertical-align: middle; text-align: center;",
      "display: flex; justify-content: center; align-items: center;"
    ],
    "correctIndex": 3,
    "hint": "justify-content căn theo trục chính, align-items căn theo trục phụ.",
    "explanation": "Trên container flex (mặc định hàng ngang), justify-content: center căn giữa theo trục chính (ngang) và align-items: center căn giữa theo trục phụ (dọc); container cần có chiều cao đủ lớn để thấy hiệu ứng. text-align chỉ căn nội dung inline theo chiều ngang, margin: auto không căn dọc cho khối thường, còn float: center không tồn tại."
  },
  {
    "id": "CS12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "position absolute",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần tử có position: absolute; sẽ được định vị so với đối tượng nào?",
    "options": [
      "Tổ tiên gần nhất có position khác static (nếu không có thì so với viewport/trang)",
      "Phần tử con đầu tiên nằm bên trong chính phần tử đó trong cây DOM",
      "Phần tử anh em đứng ngay trước nó trong cùng một phần tử cha chứa nó",
      "Luôn luôn so với góc trên bên trái của toàn bộ trang web, bất kể tổ tiên"
    ],
    "correctIndex": 0,
    "hint": "Thường đặt cha có position: relative để làm mốc.",
    "explanation": "position: absolute đưa phần tử ra khỏi luồng văn bản bình thường (các phần tử khác coi như nó không tồn tại) và tính các giá trị top/left/right/bottom so với tổ tiên gần nhất đã được định vị (position khác static: relative, absolute, fixed hoặc sticky). Nếu không có tổ tiên nào như vậy thì mốc là khối chứa ban đầu (initial containing block, thường là cả trang). Nó không dựa vào phần tử anh em đứng trước hay phần tử con. Mẹo thực hành: muốn đặt biểu tượng ở góc phần tử cha, cho cha position: relative rồi cho con position: absolute; top: 0; right: 0."
  },
  {
    "id": "CS12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "z-index",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phát biểu nào về thuộc tính z-index là đúng?",
    "options": [
      "Chỉ có tác dụng với phần tử đã được định vị (position khác static) hoặc là flex/grid item",
      "Dùng để đặt độ trong suốt (mờ hoặc đục) của phần tử trên trang",
      "Giá trị lớn hơn luôn nằm bên dưới phần tử có giá trị nhỏ hơn nó",
      "Có tác dụng với mọi phần tử, kể cả khi position là static (giá trị mặc định)"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ điều kiện để z-index có hiệu lực.",
    "explanation": "z-index điều khiển thứ tự xếp chồng theo trục z (trục hướng ra người xem): giá trị lớn hơn nằm trên giá trị nhỏ hơn. Tuy nhiên nó chỉ có hiệu lực với phần tử đã được định vị (position: relative, absolute, fixed, sticky) hoặc là flex/grid item; với phần tử position: static (mặc định) thì z-index bị bỏ qua. Vì vậy phát biểu 'có tác dụng với mọi phần tử' sai; giá trị lớn nằm dưới là sai chiều; còn độ trong suốt do thuộc tính opacity quyết định, không phải z-index. Ngoài ra, z-index chỉ so sánh trong cùng một ngữ cảnh xếp chồng (stacking context)."
  },
  {
    "id": "CS12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Độ ưu tiên selector",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với <p id=\"a\" class=\"b\">Xin chào</p> và các quy tắc: p { color: green; } .b { color: blue; } #a { color: red; }, chữ sẽ có màu nào?",
    "options": [
      "Xanh lá (green)",
      "Xanh dương (blue)",
      "Đỏ (red)",
      "Không xác định"
    ],
    "correctIndex": 2,
    "hint": "Độ ưu tiên: id > class > thẻ (element).",
    "explanation": "Khi nhiều quy tắc cùng áp dụng cho một phần tử, trình duyệt so sánh độ đặc hiệu (specificity) của bộ chọn: id (#a) mạnh hơn class (.b), và class mạnh hơn bộ chọn thẻ (p) (có thể tính theo bộ ba id-class-thẻ: 1-0-0 > 0-1-0 > 0-0-1). Ở đây quy tắc #a { color: red; } thắng nên chữ màu đỏ, bất kể thứ tự viết các quy tắc. Chỉ khi độ đặc hiệu bằng nhau mới xét quy tắc viết sau cùng, và khai báo kèm !important sẽ ghi đè các khai báo thường. Kết quả không hề 'không xác định'."
  },
  {
    "id": "CS12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Media query",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quy tắc @media (max-width: 600px) { .menu { display: none; } } sẽ ẩn .menu khi nào?",
    "options": [
      "Luôn luôn ẩn trên mọi màn hình",
      "Chỉ khi in trang ra giấy",
      "Khi chiều rộng viewport lớn hơn 600px",
      "Khi chiều rộng viewport không vượt quá 600px"
    ],
    "correctIndex": 3,
    "hint": "max-width là giới hạn trên của chiều rộng.",
    "explanation": "Media query @media (max-width: 600px) { ... } áp dụng khối quy tắc bên trong khi chiều rộng viewport không lớn hơn 600px, tức màn hình nhỏ như điện thoại; ở màn hình rộng hơn thì khối này bị bỏ qua nên .menu vẫn hiển thị bình thường. Đây là công cụ chính của thiết kế responsive (kèm thẻ meta viewport). max-width là giới hạn trên, còn min-width là giới hạn dưới (mobile-first thường dùng min-width). Nếu muốn áp dụng khi in trang thì phải dùng @media print, không liên quan tới điều kiện chiều rộng; và quy tắc không 'luôn ẩn' vì có điều kiện."
  },
  {
    "id": "CS12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Khai báo const",
    "category": "application",
    "difficulty": "easy",
    "question": "Khai báo const PI = 3.14; rồi thực hiện PI = 3.1416; trong JavaScript sẽ cho kết quả gì?",
    "options": [
      "PI nhận giá trị mới 3.1416 và chương trình chạy tiếp bình thường",
      "PI vẫn giữ 3.14 và chương trình không báo bất kỳ lỗi nào",
      "Báo lỗi TypeError vì không gán lại được biến const",
      "Lỗi cú pháp (SyntaxError) ngay tại dòng khai báo ban đầu"
    ],
    "correctIndex": 2,
    "hint": "const khai báo hằng số tham chiếu.",
    "explanation": "Biến khai báo bằng const là hằng tham chiếu, không thể gán lại sau khi khởi tạo. Do đó dòng PI = 3.1416; ném lỗi TypeError: Assignment to constant variable và chương trình dừng tại đó (giá trị PI vẫn là 3.14, nhưng có lỗi nên không thể nói 'không báo lỗi'). Dòng khai báo ban đầu const PI = 3.14; đúng cú pháp nên không có lỗi ở đó. Lưu ý const chỉ cấm gán lại biến; nếu giá trị là mảng hoặc đối tượng thì vẫn thay đổi được nội dung bên trong (arr.push(1) hợp lệ). Mẹo: để chặn cả thay đổi nội dung cần Object.freeze."
  },
  {
    "id": "CS12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Toán tử typeof",
    "category": "application",
    "difficulty": "easy",
    "question": "Biểu thức typeof 42 trong JavaScript trả về chuỗi nào?",
    "options": [
      "'number'",
      "'int'",
      "'float'",
      "'integer'"
    ],
    "correctIndex": 0,
    "hint": "JavaScript chỉ có một kiểu số duy nhất cho cả số nguyên và số thực.",
    "explanation": "JavaScript không phân biệt int/float: mọi số đều có kiểu Number nên typeof 42 là 'number' (cũng như typeof 3.14). Các giá trị 'integer', 'float', 'int' không phải kết quả của typeof. Ví dụ thêm: typeof 'abc' là 'string', typeof true là 'boolean', typeof undefined là 'undefined', typeof [1, 2] là 'object' (mảng cũng là đối tượng), typeof function(){} là 'function'. Tất cả đều trả về chuỗi chữ thường."
  },
  {
    "id": "CS12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh === và ==",
    "category": "application",
    "difficulty": "easy",
    "question": "Sự khác nhau giữa toán tử === và == trong JavaScript là gì?",
    "options": [
      "=== chỉ so sánh kiểu dữ liệu; == chỉ so sánh giá trị, không xét kiểu",
      "=== so sánh cả giá trị và kiểu; == chuyển kiểu rồi mới so sánh giá trị",
      "=== dùng để gán giá trị còn == dùng để so sánh hai giá trị",
      "Hai toán tử hoàn toàn giống nhau, chỉ khác cách viết"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: 5 == '5' là true còn 5 === '5' là false.",
    "explanation": "== (so sánh lỏng) ép kiểu hai vế về cùng kiểu rồi so sánh (5 == '5' là true). === (so sánh chặt) không ép kiểu: khác kiểu thì trả false (5 === '5' là false). Nên ưu tiên === để tránh kết quả khó đoán. Dấu = mới là toán tử gán. Ví dụ thêm: 0 == false là true nhưng 0 === false là false; '' == 0 là true nhưng '' === 0 là false. Vì vậy trong điều kiện if nên dùng === để tránh kết quả bất ngờ do ép kiểu ngầm."
  },
  {
    "id": "CS12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nối chuỗi và cộng số",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của biểu thức '5' + 3 + 2 trong JavaScript là:",
    "options": [
      "'10'",
      "'55'",
      "10",
      "'532'"
    ],
    "correctIndex": 3,
    "hint": "Phép + gặp chuỗi sẽ nối chuỗi; tính từ trái sang phải.",
    "explanation": "Toán tử + trong JavaScript vừa là cộng số vừa là nối chuỗi; biểu thức được tính từ trái sang phải. Bước 1: '5' + 3 có một vế là chuỗi nên 3 bị ép thành chuỗi và nối thành '53'. Bước 2: '53' + 2 lại là nối chuỗi nên được '532'. Kết quả là chuỗi '532', không phải số 10 (nếu cộng số) hay '55'. Ngược lại 3 + 2 + '5' cho '55' vì 3 + 2 = 5 được tính trước khi gặp chuỗi. Chỉ phép trừ, nhân, chia như '5' - 3 mới ép chuỗi về số (kết quả 2). Mẹo: gặp chuỗi là + trở thành nối."
  },
  {
    "id": "CS12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Phạm vi biến var",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn mã for (var i = 0; i < 3; i++) {} console.log(i); in ra giá trị nào?",
    "options": [
      "ReferenceError",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "hint": "var có phạm vi hàm, không phải phạm vi khối.",
    "explanation": "Biến var chỉ có phạm vi hàm (function scope) nên vẫn truy cập được sau vòng for. Vòng lặp kết thúc khi i = 3 (điều kiện i < 3 sai) nên console.log(i) in 3. Nếu dùng let i thì i chỉ tồn tại trong khối for và dòng console.log sẽ gây ReferenceError. Ví dụ đối chiếu: với for (let i = 0; i < 3; i++) {} thì console.log(i) bên ngoài vòng lặp gây ReferenceError, nên let hoặc const được ưu tiên dùng hơn var để tránh biến rò rỉ ra ngoài khối."
  },
  {
    "id": "CS12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Arrow function",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const f = (a, b) => a * b; thì f(3, 4) trả về:",
    "options": [
      "34",
      "undefined",
      "12",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Hàm mũi tên một biểu thức tự động trả về giá trị biểu thức.",
    "explanation": "Hàm mũi tên (a, b) => a * b là cách viết gọn của function(a, b) { return a * b; }. Khi thân hàm chỉ là một biểu thức và không bọc trong dấu {}, giá trị của biểu thức được trả về ngầm (implicit return). Do đó f(3, 4) = 3 * 4 = 12. Kết quả 7 sẽ đúng nếu là phép cộng a + b; 34 là kết quả khi nối chuỗi '3' và '4'; undefined chỉ xảy ra khi dùng dấu {} mà quên từ khóa return, ví dụ (a, b) => { a * b }. Mẹo nhớ: có {} thì phải có return, không có {} thì tự trả về."
  },
  {
    "id": "CS12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "typeof null",
    "category": "application",
    "difficulty": "medium",
    "question": "Biểu thức typeof null trong JavaScript trả về:",
    "options": [
      "'null'",
      "'number'",
      "'undefined'",
      "'object'"
    ],
    "correctIndex": 3,
    "hint": "Đây là một lỗi lịch sử nổi tiếng của ngôn ngữ.",
    "explanation": "typeof null trả về 'object' do một lỗi thiết kế từ phiên bản đầu của JavaScript mà không được sửa để giữ tương thích ngược. Muốn kiểm tra null cần dùng x === null. typeof undefined mới trả về 'undefined'. Ví dụ kiểm tra đúng: const x = null; console.log(x === null); in true, còn console.log(typeof x === 'object') cũng true nên dùng typeof không phân biệt được null với đối tượng thực."
  },
  {
    "id": "CS12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sai số số thực",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biểu thức 0.1 + 0.2 === 0.3 trong JavaScript cho kết quả:",
    "options": [
      "NaN",
      "true",
      "false",
      "Lỗi cú pháp"
    ],
    "correctIndex": 2,
    "hint": "Số thực dấu phẩy động nhị phân có sai số khi biểu diễn một số phân số thập phân.",
    "explanation": "JavaScript biểu diễn số theo chuẩn dấu phẩy động nhị phân IEEE 754 (64 bit). Các số thập phân như 0.1 và 0.2 không biểu diễn chính xác trong hệ nhị phân (giống 1/3 không viết hữu hạn trong hệ thập phân), nên tổng 0.1 + 0.2 thực tế là 0.30000000000000004, khác 0.3 và biểu thức === cho false (không phải NaN, cũng không lỗi cú pháp). Cách so sánh an toàn: Math.abs(a - b) < Number.EPSILON, hoặc làm tròn bằng toFixed, hoặc nhân với 10 đến số nguyên rồi tính. Lỗi này không riêng JavaScript mà có ở Python, Java và hầu hết ngôn ngữ."
  },
  {
    "id": "CS12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "null và undefined",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả của hai biểu thức null == undefined và null === undefined lần lượt là:",
    "options": [
      "true và true",
      "false và true",
      "true và false",
      "false và false"
    ],
    "correctIndex": 2,
    "hint": "So sánh lỏng coi null và undefined là bằng nhau, so sánh chặt thì không vì khác kiểu.",
    "explanation": "Theo đặc tả JavaScript, null == undefined cho true: hai giá trị 'rỗng' này chỉ bằng nhau khi so sánh lỏng và không bằng giá trị nào khác (kể cả 0 hay chuỗi rỗng). Với so sánh chặt ===, hai giá trị khác kiểu (typeof null là 'object', typeof undefined là 'undefined') nên null === undefined cho false. Do đó cặp kết quả đúng là true và false. Mẹo thực tế: x == null bắt được cả null lẫn undefined chỉ trong một điều kiện, nhưng thường nên dùng === và kiểm tra riêng từng giá trị để mã rõ ràng hơn."
  },
  {
    "id": "CS12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hoisting biến var",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đoạn mã console.log(x); var x = 5; in ra:",
    "options": [
      "undefined",
      "5",
      "null",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "hint": "Khai báo var được 'nâng' lên đầu phạm vi nhưng phép gán thì không.",
    "explanation": "Do cơ chế hoisting, khai báo var x được 'nâng' lên đầu phạm vi hàm/toàn cục và khởi tạo bằng undefined, còn phép gán x = 5 vẫn nằm ở dòng sau. Vì vậy console.log(x) chạy trước phép gán nên in undefined, không phải 5 và không lỗi. Nếu dùng let hoặc const, biến nằm trong 'vùng chết tạm thời' (temporal dead zone) từ đầu khối đến dòng khai báo, truy cập sớm sẽ gây ReferenceError. Giá trị null không xuất hiện vì không ai gán null. Mẹo: khai báo biến ở đầu phạm vi và ưu tiên let/const để tránh lỗi khó thấy này."
  },
  {
    "id": "CS12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chỉ số phần tử mảng",
    "category": "application",
    "difficulty": "easy",
    "question": "Với const arr = [10, 20, 30]; thì arr[1] có giá trị bao nhiêu?",
    "options": [
      "10",
      "30",
      "20",
      "undefined"
    ],
    "correctIndex": 2,
    "hint": "Chỉ số mảng trong JavaScript bắt đầu từ 0.",
    "explanation": "Trong JavaScript chỉ số mảng đếm từ 0: arr[0] = 10, arr[1] = 20, arr[2] = 30, nên arr[1] = 20. Kết quả 10 xuất hiện khi hiểu sai là chỉ số bắt đầu từ 1; 30 là phần tử ở chỉ số 2; còn undefined chỉ có khi truy cập chỉ số vượt quá độ dài mảng như arr[3] (length = 3). Phần tử cuối luôn là arr[arr.length - 1] = 30; truy cập chỉ số âm như arr[-1] cũng cho undefined chứ không báo lỗi. Mẹo nhớ: chỉ số = số phần tử đứng trước nó."
  },
  {
    "id": "CS12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Truy cập phần tử DOM",
    "category": "application",
    "difficulty": "easy",
    "question": "Phương thức nào lấy phần tử HTML có id là 'btn' trong DOM?",
    "options": [
      "document.getElementById('btn')",
      "document.findId('btn')",
      "document.getElement('#btn')",
      "window.id('btn')"
    ],
    "correctIndex": 0,
    "hint": "Tên phương thức chứa 'ById'.",
    "explanation": "document.getElementById('btn') trả về phần tử có id tương ứng (hoặc null). Có thể dùng document.querySelector('#btn') cho kết quả tương tự (bộ chọn CSS). getElement, findId hay window.id không phải API chuẩn của DOM. Ví dụ đầy đủ: const nut = document.getElementById('btn'); nut.textContent = 'Gửi'; nếu id không tồn tại thì nut là null và dòng gán thứ hai gây lỗi TypeError nên cần kiểm tra trước khi dùng."
  },
  {
    "id": "CS12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phân tích JSON",
    "category": "application",
    "difficulty": "easy",
    "question": "Hàm nào chuyển một chuỗi JSON thành đối tượng JavaScript?",
    "options": [
      "Object.fromString()",
      "JSON.parse()",
      "JSON.toObject()",
      "JSON.stringify()"
    ],
    "correctIndex": 1,
    "hint": "Parse là phân tích cú pháp chuỗi.",
    "explanation": "JSON.parse(text) phân tích chuỗi JSON hợp lệ thành đối tượng/mảng JavaScript; chiều ngược lại, JSON.stringify(obj) chuyển đối tượng thành chuỗi JSON. JSON.toObject và Object.fromString không tồn tại. Ví dụ: JSON.parse('{\"ten\":\"An\",\"diem\":9}') trả về đối tượng có thể truy cập bằng .ten và .diem; chuỗi JSON sai cú pháp (ví dụ dùng nháy đơn cho khóa) sẽ ném lỗi SyntaxError."
  },
  {
    "id": "CS12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương thức filter",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.filter(x => x % 2 === 0) là:",
    "options": [
      "[2, 4]",
      "[4, 8]",
      "[false, true, false, true, false]",
      "[1, 3, 5]"
    ],
    "correctIndex": 0,
    "hint": "filter giữ lại các phần tử mà hàm trả về true.",
    "explanation": "filter duyệt từng phần tử và giữ những phần tử khiến hàm callback trả về true. Điều kiện x % 2 === 0 đúng với 2 và 4 nên kết quả là [2, 4]. [1, 3, 5] là kết quả của điều kiện ngược lại; [false, true, ...] là kết quả sai (đó là mảng khi dùng map). Mẹo ghi nhớ: filter giữ nguyên giá trị phần tử và có thể ngắn hơn mảng gốc, còn map biến đổi giá trị nhưng giữ nguyên độ dài; cả hai đều trả về mảng mới và không làm thay đổi mảng gốc arr."
  },
  {
    "id": "CS12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương thức map",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.map(x => x * x) là:",
    "options": [
      "[1, 2, 3, 4, 5]",
      "55",
      "[2, 4, 6, 8, 10]",
      "[1, 4, 9, 16, 25]"
    ],
    "correctIndex": 3,
    "hint": "map biến đổi từng phần tử và trả về mảng mới cùng độ dài.",
    "explanation": "map áp dụng hàm cho từng phần tử và trả về mảng mới cùng độ dài: 1², 2², 3², 4², 5² = [1, 4, 9, 16, 25]. [2, 4, 6, 8, 10] là x * 2; 55 là tổng bình phương (kết quả của reduce chứ không phải map). Mẹo ghi nhớ: map = 'biến đổi từng phần tử', kết quả luôn có cùng số phần tử với mảng gốc (5 phần tử vào, 5 phần tử ra); muốn bỏ bớt phần tử phải kết hợp thêm filter."
  },
  {
    "id": "CS12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương thức reduce",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.reduce((s, x) => s + x, 0) là:",
    "options": [
      "5",
      "15",
      "120",
      "[1, 3, 6, 10, 15]"
    ],
    "correctIndex": 1,
    "hint": "reduce gộp cả mảng thành một giá trị; 0 là giá trị khởi đầu.",
    "explanation": "reduce tích lũy theo từng bước: s = 0, rồi 0 + 1 = 1, 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10, 10 + 5 = 15; kết quả cuối là một số 15. 120 là tích (nếu dùng phép nhân), còn mảng các tổng dần là kết quả của một thuật toán prefix-sum chứ không phải reduce. Ví dụ chú ý giá trị khởi đầu: nếu viết arr.reduce((s, x) => s * x, 1) thì kết quả là tích 1 × 2 × 3 × 4 × 5 = 120; giá trị khởi đầu 0 phù hợp cho phép cộng, còn 1 phù hợp cho phép nhân."
  },
  {
    "id": "CS12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương thức find",
    "category": "application",
    "difficulty": "medium",
    "question": "Với const arr = [1, 2, 3, 4, 5]; kết quả của arr.find(x => x > 3) là:",
    "options": [
      "true",
      "[4, 5]",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "hint": "find trả về phần tử đầu tiên thỏa điều kiện.",
    "explanation": "find trả về phần tử ĐẦU TIÊN thỏa điều kiện và dừng tìm kiếm; ở đây 4 là phần tử đầu tiên lớn hơn 3. [4, 5] là kết quả của filter; 5 là phần tử cuối cùng; nếu không có phần tử nào phù hợp, find trả về undefined. Mẹo phân biệt: find trả về một phần tử (hoặc undefined), findIndex trả về chỉ số (ở đây là 3, vì arr[3] = 4), còn filter trả về mảng; chọn đúng phương thức tùy cần phần tử, vị trí hay danh sách."
  },
  {
    "id": "CS12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Lắng nghe sự kiện trong DOM",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đoạn mã nào gắn hàm xử lý sự kiện nhấp chuột cho nút có id 'btn' theo cách chuẩn?",
    "options": [
      "document.getElementById('btn').click = handler;",
      "document.getElementById('btn').addEventListener('click', handler);",
      "document.getElementById('btn').onclickListener = handler();",
      "document.addEvent('btn', 'click', handler);"
    ],
    "correctIndex": 1,
    "hint": "Phương thức bắt đầu bằng 'addEvent...' của phần tử.",
    "explanation": "addEventListener('click', handler) đăng ký hàm xử lý và cho phép gắn nhiều trình nghe cho cùng sự kiện; chú ý truyền tham chiếu hàm handler, không gọi handler() ngay. Thuộc tính onclickListener và hàm document.addEvent không tồn tại; gán element.click = handler ghi đè phương thức click() thay vì đăng ký sự kiện."
  },
  {
    "id": "CS12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp mảng số với sort mặc định",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với const s = [3, 1, 10, 2]; kết quả của s.sort() là:",
    "options": [
      "[1, 10, 2, 3]",
      "[3, 1, 10, 2]",
      "[10, 3, 2, 1]",
      "[1, 2, 3, 10]"
    ],
    "correctIndex": 0,
    "hint": "Mặc định sort() so sánh các phần tử như chuỗi.",
    "explanation": "Khi gọi sort() không có hàm so sánh, JavaScript chuyển các phần tử thành chuỗi rồi sắp xếp theo thứ tự từ điển (so sánh mã ký tự từng vị trí): '1' < '10' < '2' < '3' vì ký tự '1' đứng trước '2'. Do đó s.sort() cho [1, 10, 2, 3], không phải thứ tự số. Muốn sắp xếp số đúng phải truyền hàm so sánh: s.sort((a, b) => a - b) cho [1, 2, 3, 10], còn (a, b) => b - a cho giảm dần [10, 3, 2, 1]. Lưu ý sort thay đổi trực tiếp mảng gốc chứ không tạo mảng mới, nên kết quả khác mảng ban đầu [3, 1, 10, 2]."
  },
  {
    "id": "CS12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chuỗi map, filter và reduce",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Kết quả của [1, 2, 3].map(x => x * 2).filter(x => x > 2).reduce((a, b) => a + b) là:",
    "options": [
      "4",
      "12",
      "10",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Thực hiện lần lượt: map → filter → reduce.",
    "explanation": "Bước 1 map nhân đôi: [2, 4, 6]. Bước 2 filter giữ phần tử > 2: [4, 6]. Bước 3 reduce cộng các phần tử: 4 + 6 = 10. Kết quả 12 là tổng nếu quên bước filter (2 + 4 + 6); 6 hoặc 4 chỉ là một phần tử còn lại. Mẹo giải nhanh: viết ra kết quả sau từng bước trên giấy (map → [2, 4, 6], filter → [4, 6], reduce → 10) để tránh nhẩm sai; reduce không có giá trị khởi đầu sẽ lấy phần tử đầu làm giá trị ban đầu."
  },
  {
    "id": "CS12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương thức HTTP GET",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Trong RESTful API, phương thức HTTP nào được dùng để lấy (đọc) dữ liệu tài nguyên?",
    "options": [
      "PUT",
      "POST",
      "GET",
      "DELETE"
    ],
    "correctIndex": 2,
    "hint": "Phương thức này không làm thay đổi dữ liệu trên máy chủ.",
    "explanation": "GET dùng để đọc tài nguyên, không làm thay đổi dữ liệu (an toàn và idempotent). POST tạo tài nguyên mới, PUT cập nhật/thay thế, DELETE xóa tài nguyên. Bốn phương thức này tương ứng với các thao tác CRUD (Create, Read, Update, Delete). Ví dụ: GET /students/5 đọc học sinh có mã 5, GET /students?lop=12A1 lọc theo lớp; vì GET không thay đổi dữ liệu nên có thể được trình duyệt và proxy lưu đệm (cache) an toàn."
  },
  {
    "id": "CS12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mã trạng thái 404",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mã trạng thái HTTP 404 có ý nghĩa gì?",
    "options": [
      "OK – yêu cầu thành công",
      "Forbidden – bị cấm truy cập",
      "Internal Server Error – lỗi nội bộ máy chủ",
      "Not Found – không tìm thấy tài nguyên yêu cầu"
    ],
    "correctIndex": 3,
    "hint": "Nhóm 4xx là lỗi từ phía client; 404 là lỗi quen thuộc khi gõ sai URL.",
    "explanation": "Mã trạng thái HTTP chia theo nhóm: 1xx thông tin, 2xx thành công, 3xx chuyển hướng, 4xx lỗi phía client, 5xx lỗi phía máy chủ. 404 Not Found nghĩa là máy chủ hoạt động bình thường nhưng không tìm thấy tài nguyên tại URL được yêu cầu (gõ sai đường dẫn hoặc tài nguyên đã bị xóa). 200 OK là yêu cầu thành công, 500 Internal Server Error là lỗi bên trong máy chủ, còn 403 Forbidden là máy chủ hiểu yêu cầu nhưng từ chối vì không đủ quyền. Mẹo nhớ: 4xx do bạn (client) sai, 5xx do máy chủ sai."
  },
  {
    "id": "CS12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "JSON",
    "category": "advanced",
    "difficulty": "easy",
    "question": "JSON là viết tắt của cụm từ nào và dùng để làm gì?",
    "options": [
      "JavaScript Online Node – môi trường chạy mã",
      "JavaScript Object Notation – định dạng văn bản trao đổi dữ liệu",
      "Joint Server Operation Notation – ngôn ngữ truy vấn",
      "Java Standard Object Network – giao thức mạng"
    ],
    "correctIndex": 1,
    "hint": "Định dạng này có cú pháp giống đối tượng trong JavaScript.",
    "explanation": "JSON là viết tắt của JavaScript Object Notation: một định dạng văn bản nhẹ, dễ đọc dùng để trao đổi dữ liệu giữa client và server (ví dụ API trả về {\"ten\":\"An\",\"diem\":9}). Cú pháp gồm các cặp khóa-giá trị (khóa phải đặt trong dấu nháy kép), mảng [..], chuỗi, số, boolean và null. Dù gốc từ JavaScript, JSON không phụ thuộc ngôn ngữ nên Python, Java, PHP... đều có thư viện đọc và ghi. JSON không phải giao thức mạng (như HTTP), không phải môi trường chạy mã (như Node.js) và không phải ngôn ngữ truy vấn (như SQL). Mẹo: JSON chỉ chứa dữ liệu, không chứa hàm."
  },
  {
    "id": "CS12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "POST và mã 201",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi gửi yêu cầu POST /students để tạo mới một học sinh thành công, mã trạng thái chuẩn thường trả về là:",
    "options": [
      "204 No Content",
      "301 Moved Permanently",
      "200 OK",
      "201 Created"
    ],
    "correctIndex": 3,
    "hint": "Dùng mã riêng cho việc tạo mới tài nguyên.",
    "explanation": "Theo quy ước REST, tạo mới tài nguyên thành công bằng POST nên trả về mã 201 Created, thường kèm header Location chỉ tới địa chỉ của tài nguyên vừa tạo (ví dụ /students/21). 200 OK dùng cho yêu cầu đọc hoặc cập nhật thành công có trả nội dung; 204 No Content dùng khi thành công nhưng không có nội dung trả về (thường cho DELETE); 301 Moved Permanently là chuyển hướng vĩnh viễn sang URL khác, không liên quan việc tạo mới. Mẹo nhớ: 201 = Created (đã tạo), 204 = không có gì để trả."
  },
  {
    "id": "CS12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "PUT và PATCH",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Sự khác nhau giữa PUT và PATCH trong REST API là gì?",
    "options": [
      "Hai phương thức hoàn toàn giống nhau",
      "PUT thay thế toàn bộ tài nguyên; PATCH cập nhật một phần",
      "PUT cập nhật một phần; PATCH thay thế toàn bộ",
      "PUT dùng để đọc dữ liệu; PATCH dùng để xóa"
    ],
    "correctIndex": 1,
    "hint": "Chữ PATCH gợi ý việc 'vá' một phần.",
    "explanation": "PUT thường gửi toàn bộ biểu diễn mới và thay thế hoàn toàn tài nguyên (các trường không gửi có thể bị mất). PATCH chỉ gửi các trường cần thay đổi nên cập nhật một phần. Đọc dữ liệu là GET và xóa là DELETE nên hai phương án còn lại sai. Ví dụ: tài nguyên {ten:'An', lop:'12A1'}; PATCH /students/5 với {lop:'12A2'} chỉ đổi lớp, còn PUT /students/5 với {lop:'12A2'} có thể làm mất trường ten vì thay thế toàn bộ nội dung."
  },
  {
    "id": "CS12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "401 và 403",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Mã 401 Unauthorized và 403 Forbidden khác nhau thế nào?",
    "options": [
      "401: chưa xác thực hoặc thông tin đăng nhập sai; 403: đã xác thực nhưng không đủ quyền",
      "Cả hai đều có nghĩa là máy chủ bị lỗi bên trong khi xử lý yêu cầu",
      "401: đã xác thực nhưng không đủ quyền; 403: chưa đăng nhập hoặc sai mật khẩu",
      "401 chỉ dùng được với HTTP còn 403 chỉ dùng được với HTTPS"
    ],
    "correctIndex": 0,
    "hint": "Một mã liên quan đến 'bạn là ai', mã kia liên quan đến 'bạn được làm gì'.",
    "explanation": "401 Unauthorized nghĩa là yêu cầu thiếu hoặc sai thông tin xác thực (chưa đăng nhập, mật khẩu sai, token hết hạn) - máy chủ chưa biết bạn là ai. 403 Forbidden nghĩa là máy chủ đã biết bạn là ai nhưng bạn không có quyền truy cập tài nguyên đó (ví dụ học sinh gọi API dành cho quản trị viên). Cả hai thuộc nhóm lỗi client 4xx, không phải lỗi máy chủ 5xx, và dùng được với cả HTTP lẫn HTTPS. Phát biểu đảo ngược vai trò hai mã là sai. Mẹo nhớ: 401 = 'bạn là ai?', 403 = 'bạn không được phép'."
  },
  {
    "id": "CS12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm fetch",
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
    "explanation": "fetch gửi yêu cầu HTTP bất đồng bộ và trả về ngay một Promise sẽ cho ra đối tượng Response khi có phản hồi; nó không chặn luồng chính nên trang vẫn phản hồi trong lúc chờ. Phương thức r.json() đọc phần thân phản hồi và phân tích JSON, cũng trả về Promise (vì đọc dữ liệu cũng bất đồng bộ), nên phải nối then thứ hai để nhận đối tượng d và in ra. Các then chạy tuần tự theo thứ tự nối chuỗi, không có chuyện then thứ hai chạy trước. Có thể viết gọn bằng async/await: const d = await (await fetch('/api/hs')).json();"
  },
  {
    "id": "CS12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nguyên tắc stateless của REST",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên tắc 'stateless' của REST có nghĩa là gì?",
    "options": [
      "Client không bao giờ được gửi dữ liệu, mọi thông tin phải do máy chủ tự nhớ",
      "API chỉ được phép trả về mã trạng thái 200 cho mọi loại yêu cầu và mọi lỗi",
      "Mỗi yêu cầu chứa đủ thông tin để xử lý, máy chủ không lưu trạng thái phiên giữa các yêu cầu",
      "Máy chủ phải lưu toàn bộ lịch sử và trạng thái phiên của từng client giữa các lần gọi"
    ],
    "correctIndex": 2,
    "hint": "Token xác thực thường được gửi kèm trong mỗi yêu cầu.",
    "explanation": "Stateless (không trạng thái) là một nguyên tắc cốt lõi của REST: máy chủ không lưu ngữ cảnh phiên của client giữa các yêu cầu, nên mỗi request phải tự chứa đủ thông tin để xử lý, ví dụ token xác thực trong header Authorization và các tham số cần thiết. Nhờ vậy bất kỳ máy chủ nào trong cụm cũng xử lý được yêu cầu, dễ mở rộng ngang (scale out), dễ cân bằng tải và phục hồi khi một máy hỏng. Các phát biểu 'máy chủ lưu toàn bộ lịch sử yêu cầu', 'client không được gửi dữ liệu' hay 'API chỉ trả về 200' đều trái với nguyên tắc này."
  },
  {
    "id": "CS12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mã trạng thái 429",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một API trả về mã trạng thái 429. Điều này cho biết gì?",
    "options": [
      "Payment Required – người dùng cần thanh toán mới được truy cập",
      "Not Implemented – máy chủ chưa hỗ trợ chức năng được yêu cầu",
      "Too Many Requests – client gửi quá nhiều yêu cầu trong khoảng thời gian cho phép",
      "Gateway Timeout – cổng kết nối hết thời gian chờ phản hồi"
    ],
    "correctIndex": 2,
    "hint": "Thường gặp khi bị giới hạn tốc độ (rate limit).",
    "explanation": "429 Too Many Requests báo client đã gửi quá nhiều yêu cầu trong một khoảng thời gian, vượt giới hạn tốc độ (rate limiting) của API; phản hồi thường kèm header Retry-After cho biết cần chờ bao lâu. Các mã dễ nhầm: 501 Not Implemented (máy chủ chưa hỗ trợ chức năng được yêu cầu), 504 Gateway Timeout (cổng hoặc proxy không nhận được phản hồi kịp từ máy chủ phía sau) và 402 Payment Required (cần thanh toán, ít được dùng). Cách xử lý đúng: giảm tần suất gọi, dùng bộ nhớ đệm, hoặc thử lại với backoff (chờ tăng dần) thay vì gửi liên tục."
  },
  {
    "id": "CS12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tính idempotent của phương thức HTTP",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phương thức HTTP nào sau đây KHÔNG idempotent (gọi lặp lại nhiều lần có thể tạo thêm tác dụng phụ mới)?",
    "options": [
      "PUT",
      "GET",
      "POST",
      "DELETE"
    ],
    "correctIndex": 2,
    "hint": "Gọi lại phương thức này hai lần có thể tạo ra hai bản ghi.",
    "explanation": "Phương thức idempotent là phương thức mà gọi một lần hay nhiều lần liên tiếp đều để lại cùng một trạng thái cuối trên máy chủ. GET chỉ đọc nên không đổi dữ liệu; PUT đặt tài nguyên về đúng một nội dung nên gọi lại cũng cho kết quả như vậy; DELETE xóa tài nguyên, gọi lần hai thì nó vẫn không còn. POST thì mỗi lần gọi thường tạo thêm một tài nguyên mới (hai lần POST có thể sinh hai đơn hàng giống nhau) nên không idempotent. Vì thế cần cẩn thận khi tự động thử lại POST (dễ gây thanh toán hay tạo bản ghi hai lần), còn thử lại GET, PUT, DELETE thì an toàn hơn."
  },
  {
    "id": "CS12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Định nghĩa trí tuệ nhân tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trí tuệ nhân tạo (AI) được hiểu đúng nhất là gì?",
    "options": [
      "Một loại phần cứng máy tính siêu nhanh dùng để xử lý dữ liệu lớn",
      "Phần mềm chỉ dùng để chơi game và giải trí trên máy tính cá nhân",
      "Lĩnh vực làm cho máy tính thực hiện các tác vụ đòi hỏi trí thông minh của con người",
      "Hệ điều hành thông minh duy nhất chạy được trên mọi loại thiết bị"
    ],
    "correctIndex": 2,
    "hint": "AI nhắm tới việc mô phỏng khả năng như học, suy luận, nhận dạng.",
    "explanation": "Trí tuệ nhân tạo (Artificial Intelligence) là lĩnh vực của khoa học máy tính nghiên cứu cách làm cho máy móc thực hiện những công việc vốn đòi hỏi trí thông minh của con người như học tập, suy luận, nhận dạng hình ảnh và giọng nói, hiểu ngôn ngữ, ra quyết định. Phạm vi của AI rộng hơn nhiều so với trò chơi; AI cũng không phải một loại phần cứng (dù cần phần cứng mạnh như GPU để chạy) và không phải một hệ điều hành cụ thể. Ví dụ quen thuộc: trợ lý ảo, nhận diện khuôn mặt, dịch tự động, xe tự lái. Mẹo nhớ: AI = làm máy 'thông minh' như người."
  },
  {
    "id": "CS12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Quan hệ AI, ML và Deep Learning",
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
    "explanation": "Ba khái niệm lồng nhau theo mức độ tổng quát: AI là lĩnh vực rộng nhất (mọi kỹ thuật giúp máy hành xử thông minh); Machine Learning là tập con của AI, trong đó máy học quy luật từ dữ liệu thay vì được lập trình từng luật; Deep Learning là tập con của ML, dùng mạng nơ-ron nhiều tầng. Do đó DL ⊂ ML ⊂ AI. Ba khái niệm không đồng nhất: các hệ chuyên gia (expert system) dựa trên luật là AI nhưng không phải ML; nhiều thuật toán ML như cây quyết định hay hồi quy tuyến tính không phải Deep Learning. Mẹo: hình búp bê Nga, DL nằm trong cùng."
  },
  {
    "id": "CS12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Xử lý ngôn ngữ tự nhiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "NLP (Natural Language Processing) là lĩnh vực nghiên cứu về điều gì?",
    "options": [
      "Giúp máy tính hiểu và sinh ngôn ngữ tự nhiên của con người",
      "Thiết kế mạch điện tử và các vi mạch bán dẫn",
      "Điều khiển robot di chuyển và thao tác trong không gian",
      "Nhận dạng và phát hiện các đối tượng trong ảnh hoặc video"
    ],
    "correctIndex": 0,
    "hint": "Dịch máy, chatbot và phân tích cảm xúc văn bản là các ứng dụng.",
    "explanation": "NLP (Natural Language Processing - xử lý ngôn ngữ tự nhiên) là nhánh của AI giúp máy tính hiểu, phân tích và sinh ngôn ngữ của con người ở dạng văn bản hoặc tiếng nói. Ứng dụng tiêu biểu: dịch máy, chatbot, tóm tắt văn bản, phân tích cảm xúc bình luận, lọc thư rác. Nhận dạng đối tượng trong ảnh thuộc thị giác máy tính (Computer Vision), điều khiển robot di chuyển thuộc robotics (điều khiển), còn thiết kế mạch điện tử thuộc kỹ thuật điện tử, không liên quan đến NLP. Mẹo nhớ: NLP = máy làm việc với CHỮ và LỜI NÓI."
  },
  {
    "id": "CS12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép thử Turing",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phép thử Turing (Turing Test) do Alan Turing đề xuất nhằm đánh giá điều gì?",
    "options": [
      "Tốc độ xử lý của CPU khi thực hiện các phép tính số học có kích thước rất lớn",
      "Độ chính xác của máy tính khi thực hiện phép nhân các ma trận có kích thước lớn",
      "Dung lượng bộ nhớ và khả năng lưu trữ dữ liệu lớn của một máy tính hiện đại",
      "Khả năng máy tính thể hiện hành vi thông minh không thể phân biệt với con người qua đối thoại"
    ],
    "correctIndex": 3,
    "hint": "Một người hỏi đáp qua văn bản với hai đối tượng: một người và một máy.",
    "explanation": "Phép thử Turing (Turing Test) do Alan Turing đề xuất năm 1950 trong bài báo 'Computing Machinery and Intelligence': một người đánh giá trò chuyện bằng văn bản với hai đối tượng ẩn danh, một người và một máy; nếu người đánh giá không phân biệt được đâu là máy thì máy được xem là thể hiện hành vi thông minh tương đương con người. Phép thử đánh giá hành vi hội thoại, không đo tốc độ CPU, dung lượng bộ nhớ hay độ chính xác của phép tính như nhân ma trận. Hạn chế: máy có thể qua bài thử bằng mẹo ngôn ngữ mà không thực sự 'hiểu'."
  },
  {
    "id": "CS12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mô hình ngôn ngữ lớn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mô hình ngôn ngữ lớn (LLM) như GPT được huấn luyện chủ yếu để làm gì?",
    "options": [
      "Dự đoán từ/token tiếp theo dựa trên ngữ cảnh từ lượng văn bản khổng lồ",
      "Lưu trữ và truy vấn dữ liệu trong cơ sở dữ liệu quan hệ",
      "Nén ảnh theo chuẩn JPEG để giảm dung lượng tệp lưu trữ",
      "Điều khiển trực tiếp phần cứng của máy in và các thiết bị ngoại vi"
    ],
    "correctIndex": 0,
    "hint": "Việc sinh văn bản diễn ra lần lượt từng token.",
    "explanation": "LLM (Large Language Model) như GPT là mạng nơ-ron rất lớn, thường dùng kiến trúc Transformer, được huấn luyện trên lượng văn bản khổng lồ với nhiệm vụ cốt lõi là dự đoán token (từ hoặc mảnh từ) tiếp theo dựa trên ngữ cảnh phía trước. Từ nhiệm vụ đơn giản đó mô hình học được ngữ pháp, tri thức và khả năng suy luận ở mức nhất định, nên có thể trả lời câu hỏi, viết văn bản, dịch, lập trình. LLM không dùng để điều khiển trực tiếp máy in, không phải thuật toán nén ảnh JPEG và không thay thế cơ sở dữ liệu quan hệ vì không lưu trữ chính xác từng bản ghi."
  },
  {
    "id": "CS12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thị giác máy tính",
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
    "explanation": "Thị giác máy tính (Computer Vision) là nhánh của AI xử lý và hiểu ảnh hoặc video: nhận diện khuôn mặt, phát hiện vật thể, đọc biển số xe, chẩn đoán ảnh X-quang. Do đó mở khóa điện thoại bằng khuôn mặt thuộc lĩnh vực này vì đầu vào là ảnh. Dịch văn bản Anh-Việt thuộc NLP (đầu vào là văn bản); trợ lý ảo trả lời bằng giọng nói kết hợp nhận dạng tiếng nói và NLP; gợi ý bài hát theo lịch sử nghe thuộc hệ thống khuyến nghị (recommendation system) dựa trên dữ liệu hành vi. Mẹo nhớ: Vision = nhìn (ảnh/video)."
  },
  {
    "id": "CS12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "AI hẹp và AI tổng quát",
    "category": "theory",
    "difficulty": "medium",
    "question": "Các hệ thống AI hiện nay như chatbot, nhận diện ảnh, xe tự lái thuộc loại nào?",
    "options": [
      "AI hẹp (Narrow AI) – chỉ giỏi một hoặc vài nhiệm vụ cụ thể",
      "Siêu trí tuệ nhân tạo (ASI) đã vượt con người",
      "Không thuộc loại AI nào",
      "AI tổng quát (AGI) – thông minh như con người ở mọi lĩnh vực"
    ],
    "correctIndex": 0,
    "hint": "AGI vẫn chỉ là mục tiêu nghiên cứu, chưa đạt được.",
    "explanation": "Mọi hệ thống AI hiện nay, từ chatbot, nhận diện ảnh tới xe tự lái, đều là AI hẹp (Narrow AI hay ANI): được thiết kế và huấn luyện cho một hoặc vài nhiệm vụ cụ thể và không tự khái quát sang mọi lĩnh vực như con người. AI tổng quát (AGI) là hệ thống có trí tuệ ngang con người trong hầu hết lĩnh vực, còn siêu trí tuệ (ASI) vượt con người; cả hai hiện chỉ là mục tiêu nghiên cứu và chủ đề tranh luận chứ chưa tồn tại. Một mô hình chơi cờ vây xuất sắc vẫn không thể tự lái xe, đó là dấu hiệu của AI hẹp."
  },
  {
    "id": "CS12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thiên kiến trong AI",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hệ thống tuyển dụng AI được huấn luyện trên dữ liệu quá khứ, trong đó phần lớn người được nhận là nam, nên có xu hướng đánh giá thấp hồ sơ nữ. Hiện tượng này gọi là gì?",
    "options": [
      "Mất tín hiệu mạng trong suốt quá trình huấn luyện mô hình",
      "Thiên kiến dữ liệu (bias) do dữ liệu huấn luyện không công bằng",
      "Quá khớp (overfitting) do mô hình có quá ít tham số",
      "Hiện tượng hallucination (ảo giác) của mô hình ngôn ngữ lớn"
    ],
    "correctIndex": 1,
    "hint": "Mô hình học lại sự thiên lệch có sẵn trong dữ liệu.",
    "explanation": "Mô hình học các quy luật từ dữ liệu; nếu dữ liệu phản ánh định kiến lịch sử thì mô hình cũng tái tạo và có thể khuếch đại định kiến đó (algorithmic bias). Cách giảm thiểu: kiểm tra và cân bằng dữ liệu, đánh giá công bằng theo từng nhóm, minh bạch quy trình. Đây không phải overfitting, hallucination hay vấn đề mạng."
  },
  {
    "id": "CS12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hiện tượng hallucination",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các mô hình ngôn ngữ lớn, 'hallucination' (ảo giác) là hiện tượng gì?",
    "options": [
      "Mô hình tự động xóa toàn bộ dữ liệu huấn luyện của nó",
      "Mô hình từ chối trả lời mọi câu hỏi mà người dùng đưa ra",
      "Mô hình sinh ra thông tin sai nhưng trình bày rất tự tin và hợp lý",
      "Mô hình bị treo do hết bộ nhớ trong khi đang sinh văn bản"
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
    "topic": "Deep Learning khác ML truyền thống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm nổi bật của Deep Learning so với Machine Learning truyền thống là gì?",
    "options": [
      "Không cần dữ liệu để huấn luyện mà vẫn học được quy luật",
      "Mạng nơ-ron nhiều tầng tự học biểu diễn đặc trưng từ dữ liệu thô",
      "Luôn nhanh hơn và dùng ít tài nguyên tính toán nhất",
      "Chỉ dùng được cho dữ liệu dạng bảng nhỏ vài chục dòng"
    ],
    "correctIndex": 1,
    "hint": "Ở ML truyền thống, con người thường phải thiết kế đặc trưng thủ công.",
    "explanation": "Ở Machine Learning truyền thống, con người thường phải tự thiết kế và trích chọn đặc trưng (feature engineering) từ dữ liệu trước khi đưa vào thuật toán. Deep Learning dùng mạng nơ-ron nhiều tầng ẩn nên tự học biểu diễn đặc trưng từ dữ liệu thô (điểm ảnh, sóng âm, ký tự): các tầng đầu học nét đơn giản, các tầng sau học khái niệm phức tạp. Đổi lại DL cần lượng dữ liệu rất lớn và tài nguyên tính toán mạnh như GPU, nên các phát biểu 'không cần dữ liệu', 'dùng ít tài nguyên nhất' hay 'chỉ dùng cho bảng nhỏ' đều sai. Với dữ liệu bảng nhỏ, ML truyền thống thường hiệu quả hơn."
  },
  {
    "id": "CS12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Học có giám sát",
    "category": "application",
    "difficulty": "easy",
    "question": "Học có giám sát (supervised learning) sử dụng loại dữ liệu huấn luyện nào?",
    "options": [
      "Dữ liệu hoàn toàn không có nhãn, không có đầu ra đúng",
      "Dữ liệu đã được gán nhãn (có đầu ra đúng cho mỗi mẫu)",
      "Dữ liệu ngẫu nhiên không có liên quan gì đến đầu ra",
      "Chỉ có phần thưởng nhận được từ môi trường tương tác"
    ],
    "correctIndex": 1,
    "hint": "Mô hình học ánh xạ từ đầu vào X sang đầu ra Y đã biết.",
    "explanation": "Học có giám sát (supervised learning) dùng dữ liệu huấn luyện đã gán nhãn: mỗi mẫu gồm đầu vào X và đầu ra đúng Y (ví dụ ảnh kèm nhãn 'mèo', email kèm nhãn 'spam'). Mô hình học ánh xạ từ X sang Y rồi dự đoán nhãn cho dữ liệu mới, và sai lệch so với nhãn thật được dùng để hiệu chỉnh tham số. Dữ liệu không có nhãn là đặc trưng của học không giám sát (phân cụm, giảm chiều); học chỉ từ phần thưởng của môi trường là học tăng cường (reinforcement learning); dữ liệu ngẫu nhiên không liên quan thì mô hình không học được gì. Mẹo nhớ: giám sát = có đáp án mẫu như bài tập có lời giải."
  },
  {
    "id": "CS12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hồi quy",
    "category": "application",
    "difficulty": "easy",
    "question": "Bài toán dự đoán giá nhà (một giá trị số liên tục) dựa trên diện tích và vị trí thuộc loại nào?",
    "options": [
      "Phân cụm (Clustering)",
      "Giảm chiều dữ liệu",
      "Phân loại (Classification)",
      "Hồi quy (Regression)"
    ],
    "correctIndex": 3,
    "hint": "Đầu ra là một con số liên tục chứ không phải nhãn rời rạc.",
    "explanation": "Hồi quy dự đoán đại lượng số liên tục như giá nhà, nhiệt độ, doanh thu. Phân loại dự đoán nhãn rời rạc (spam/không spam); phân cụm là học không giám sát để nhóm dữ liệu chưa có nhãn; giảm chiều dữ liệu rút gọn số đặc trưng. Mẹo nhận biết nhanh: nếu câu hỏi bắt đầu bằng 'bao nhiêu' (giá, nhiệt độ, doanh thu) thì thường là hồi quy; nếu hỏi 'thuộc loại nào' (thư rác, loại hoa) thì là phân loại."
  },
  {
    "id": "CS12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phân loại",
    "category": "application",
    "difficulty": "easy",
    "question": "Bài toán nào sau đây là bài toán phân loại (classification)?",
    "options": [
      "Xác định email là thư rác hay không phải thư rác",
      "Ước lượng thu nhập theo số năm kinh nghiệm",
      "Dự đoán điểm thi dưới dạng số thực",
      "Dự đoán nhiệt độ ngày mai"
    ],
    "correctIndex": 0,
    "hint": "Đầu ra thuộc một tập nhãn hữu hạn.",
    "explanation": "Phân loại gán mẫu vào một trong số các lớp xác định trước, ở đây là hai lớp 'spam' và 'không spam'. Dự đoán nhiệt độ, thu nhập hay điểm thi dưới dạng số thực là các bài toán hồi quy vì đầu ra là giá trị liên tục. Ví dụ thực tế: bộ lọc thư rác của Gmail gán nhãn mỗi email là spam hoặc không; còn bài toán dự đoán điểm thi dạng số thực như 7,5 thuộc về hồi quy vì đầu ra có vô số giá trị liên tục."
  },
  {
    "id": "CS12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Thuật toán KNN",
    "category": "application",
    "difficulty": "medium",
    "question": "Thuật toán KNN với K = 3: một điểm mới có 3 láng giềng gần nhất mang nhãn lần lượt A, A, B. Điểm mới được gán nhãn nào?",
    "options": [
      "A",
      "Không xác định được",
      "B",
      "Cả A và B"
    ],
    "correctIndex": 0,
    "hint": "KNN phân loại theo đa số nhãn của K láng giềng.",
    "explanation": "KNN tìm K mẫu huấn luyện gần nhất (theo khoảng cách, thường là Euclid) rồi bỏ phiếu theo đa số. Trong 3 láng giềng có 2 phiếu A và 1 phiếu B nên chọn A. Chọn K lẻ giúp tránh hòa phiếu trong bài toán hai lớp. Ví dụ mở rộng: nếu K = 1 điểm mới chỉ theo nhãn của láng giềng gần nhất (dễ bị nhiễu); K quá lớn làm kết quả gần với lớp đông nhất, nên K thường được chọn bằng kiểm tra chéo."
  },
  {
    "id": "CS12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Độ chính xác (accuracy)",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình dự đoán đúng 85 trên 100 mẫu kiểm tra. Độ chính xác (accuracy) của mô hình là:",
    "options": [
      "0,85%",
      "100%",
      "85%",
      "15%"
    ],
    "correctIndex": 2,
    "hint": "Accuracy = số dự đoán đúng / tổng số mẫu.",
    "explanation": "Accuracy = (TP + TN) / tổng số mẫu = 85 / 100 = 0,85 = 85%. Tỉ lệ 15% là tỉ lệ lỗi (error rate = 1 − accuracy). 0,85% là viết sai đơn vị, còn 100% chỉ khi mọi dự đoán đều đúng. Ví dụ nâng cao: trên tập 100 mẫu, accuracy 85% chỉ cho biết tỉ lệ đúng chung, không cho biết mô hình bỏ sót lớp hiếm nhiều hay ít; khi dữ liệu mất cân bằng cần xem thêm precision và recall."
  },
  {
    "id": "CS12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Quá khớp",
    "category": "application",
    "difficulty": "medium",
    "question": "Mô hình đạt độ chính xác 99% trên tập huấn luyện nhưng chỉ 70% trên tập kiểm tra. Hiện tượng này gọi là gì?",
    "options": [
      "Mất cân bằng dữ liệu bắt buộc",
      "Mô hình đã tối ưu",
      "Quá khớp (overfitting)",
      "Thiếu khớp (underfitting)"
    ],
    "correctIndex": 2,
    "hint": "Mô hình ghi nhớ dữ liệu huấn luyện thay vì học quy luật tổng quát.",
    "explanation": "Khi độ chính xác trên tập huấn luyện rất cao (99%) nhưng trên tập kiểm tra thấp hơn nhiều (70%), mô hình đã quá khớp (overfitting): nó ghi nhớ cả nhiễu và chi tiết riêng của dữ liệu huấn luyện thay vì học quy luật tổng quát nên không dự đoán tốt dữ liệu mới. Thiếu khớp (underfitting) thì ngược lại: mô hình quá đơn giản nên kém ngay cả trên tập huấn luyện. Cách khắc phục overfitting: thêm dữ liệu, giảm độ phức tạp mô hình, dùng regularization hoặc dropout, early stopping, kiểm tra chéo. Khoảng cách lớn giữa hai độ chính xác là dấu hiệu nhận biết quan trọng nhất."
  },
  {
    "id": "CS12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chia tập dữ liệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tập dữ liệu có 1000 mẫu được chia theo tỉ lệ 80% huấn luyện / 20% kiểm tra. Tập kiểm tra có bao nhiêu mẫu?",
    "options": [
      "200",
      "20",
      "100",
      "800"
    ],
    "correctIndex": 0,
    "hint": "Lấy 20% của 1000.",
    "explanation": "Tập kiểm tra = 20% × 1000 = 200 mẫu, tập huấn luyện = 80% × 1000 = 800 mẫu. Tập kiểm tra không được dùng để huấn luyện nhằm đánh giá khách quan khả năng tổng quát hóa của mô hình trên dữ liệu chưa từng thấy. Ví dụ mở rộng: nếu chia 70/30 thì tập kiểm tra có 300 mẫu; trong thực tế còn có tập validation để chọn siêu tham số, riêng tập kiểm tra chỉ dùng một lần cuối để báo cáo kết quả."
  },
  {
    "id": "CS12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cây quyết định",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi xây dựng cây quyết định, tiêu chí nào thường dùng để chọn thuộc tính phân tách tại mỗi nút?",
    "options": [
      "Độ lợi thông tin (Information Gain) dựa trên entropy hoặc chỉ số Gini",
      "Thứ tự xuất hiện của các cột trong bảng dữ liệu huấn luyện",
      "Giá trị lớn nhất mà thuộc tính đó nhận trong tập dữ liệu",
      "Số lượng chữ cái có trong tên của từng thuộc tính dữ liệu đầu vào"
    ],
    "correctIndex": 0,
    "hint": "Thuộc tính tốt là thuộc tính làm giảm tối đa độ 'lẫn lộn' của các nhãn.",
    "explanation": "Cây quyết định tại mỗi nút chọn thuộc tính và ngưỡng tách sao cho độ hỗn tạp (impurity) của nhãn giảm nhiều nhất. Hai thước đo phổ biến: độ lợi thông tin (Information Gain) dựa trên entropy, dùng trong ID3 và C4.5, và chỉ số Gini, dùng trong CART. Thuộc tính tốt là thuộc tính khiến các nhánh con 'thuần' hơn, tức gần như chỉ chứa một lớp. Số chữ cái trong tên thuộc tính, thứ tự cột trong bảng hay giá trị lớn nhất của thuộc tính không phản ánh khả năng phân biệt các lớp nên không được dùng làm tiêu chí. Mẹo nhớ: chọn cách chia làm giảm 'độ lẫn lộn' nhiều nhất."
  },
  {
    "id": "CS12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Dữ liệu mất cân bằng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tập dữ liệu có 990 mẫu âm tính và 10 mẫu dương tính. Mô hình luôn dự đoán 'âm tính'. Accuracy và recall của lớp dương tính lần lượt là:",
    "options": [
      "99% và 99%",
      "1% và 100%",
      "50% và 50%",
      "99% và 0%"
    ],
    "correctIndex": 3,
    "hint": "Recall của lớp dương = số dương dự đoán đúng / tổng số dương thực sự.",
    "explanation": "Mô hình đúng toàn bộ 990 mẫu âm tính nên accuracy = 990 / 1000 = 99%. Với lớp dương, không bắt được mẫu dương nào nên recall = 0 / 10 = 0%. Đây là ví dụ cho thấy accuracy dễ gây hiểu lầm khi dữ liệu mất cân bằng, cần xem precision, recall hoặc F1. Mẹo kiểm tra: tính nhanh 990/1000 = 0,99 cho accuracy và 0/10 = 0 cho recall; một mô hình 'luôn đoán âm' trông rất chính xác nhưng vô dụng trong việc phát hiện bệnh hay gian lận."
  },
  {
    "id": "CS12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hồi quy tuyến tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mô hình hồi quy tuyến tính sau huấn luyện có phương trình ŷ = 2x + 1. Dự đoán của mô hình khi x = 5 là:",
    "options": [
      "10",
      "7",
      "11",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Thay x = 5 vào phương trình.",
    "explanation": "Thay số: ŷ = 2 × 5 + 1 = 10 + 1 = 11. Đáp án 10 quên hệ số tự do (bias) 1; 7 là kết quả khi tính 2 + 5; 12 là kết quả nếu nhầm thành 2 × (5 + 1). Ví dụ ý nghĩa tham số: hệ số 2 là độ dốc (x tăng 1 thì dự đoán tăng 2) và 1 là hệ số chặn; lập bảng thử x = 0, 1, 2 cho ŷ = 1, 3, 5 giúp kiểm tra nhanh phương trình hiểu đúng."
  },
  {
    "id": "CS12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Học không giám sát",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Học không giám sát (unsupervised learning) khác học có giám sát ở điểm nào?",
    "options": [
      "Chỉ dùng được cho dữ liệu hình ảnh, không dùng cho loại khác",
      "Dữ liệu huấn luyện luôn có nhãn đầy đủ cho từng mẫu",
      "Bắt buộc phải có con người chấm điểm từng dự đoán của mô hình",
      "Dữ liệu huấn luyện không có nhãn; mô hình tự tìm cấu trúc trong dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Không có đầu ra 'đúng' để so sánh.",
    "explanation": "Học không giám sát làm việc với dữ liệu không nhãn, tìm cấu trúc ẩn như các cụm (clustering) hay giảm chiều (PCA). Ứng dụng: phân khúc khách hàng, phát hiện bất thường. Nó không giới hạn ở ảnh và không cần nhãn hay người chấm từng dự đoán. Ví dụ thêm: cho dữ liệu thông tin mua sắm của khách hàng, thuật toán phân cụm có thể tự tìm ra nhóm khách thường xuyên mua nhiều hay mua ít mà không ai gán nhãn trước; đó là điểm đặc trưng của học không giám sát."
  },
  {
    "id": "CS12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Thuật toán K-Means",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Thuật toán K-Means dùng để giải quyết bài toán nào?",
    "options": [
      "Dự đoán nhãn spam",
      "Mã hóa dữ liệu",
      "Dự đoán giá trị liên tục",
      "Phân cụm dữ liệu thành K nhóm"
    ],
    "correctIndex": 3,
    "hint": "K là số cụm cần chia.",
    "explanation": "K-Means là thuật toán phân cụm thuộc học không giám sát: chọn K tâm cụm ban đầu, gán mỗi điểm dữ liệu cho tâm gần nhất, cập nhật lại tâm bằng trung bình các điểm trong cụm, rồi lặp lại hai bước cho đến khi các cụm không đổi (hội tụ). Kết quả là K nhóm dữ liệu giống nhau, ví dụ phân khúc khách hàng. Dự đoán nhãn spam là bài toán phân loại có giám sát, dự đoán giá trị liên tục là hồi quy, còn mã hóa dữ liệu là chủ đề bảo mật, không liên quan K-Means. Lưu ý: số cụm K phải chọn trước, thường dùng phương pháp khuỷu tay (elbow)."
  },
  {
    "id": "CS12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạng nơ-ron tích chập",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Mạng nơ-ron tích chập (CNN) đặc biệt hiệu quả với loại dữ liệu nào?",
    "options": [
      "Tệp văn bản ASCII không có cấu trúc",
      "Dữ liệu ảnh",
      "Bảng tính nhỏ vài chục dòng",
      "Dữ liệu chuỗi thời gian thuần túy theo thứ tự"
    ],
    "correctIndex": 1,
    "hint": "CNN dùng các bộ lọc (kernel) quét trên ảnh để tìm cạnh, góc, hoa văn.",
    "explanation": "CNN dùng các lớp tích chập để quét ảnh bằng kernel nhỏ, phát hiện đặc trưng cục bộ (cạnh, góc, kết cấu) rồi kết hợp thành đặc trưng phức tạp hơn, nên rất mạnh trong phân loại ảnh, phát hiện vật thể. Dữ liệu chuỗi thường dùng RNN/LSTM/Transformer. Ví dụ ứng dụng: nhận dạng chữ số viết tay MNIST, nhận diện khuôn mặt, chẩn đoán ảnh X-quang; với bảng số liệu nhỏ vài chục dòng thì các thuật toán đơn giản như cây quyết định thường phù hợp hơn CNN."
  },
  {
    "id": "CS12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạng nơ-ron hồi quy",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Mạng nơ-ron hồi quy (RNN) phù hợp nhất với dạng dữ liệu nào?",
    "options": [
      "Dữ liệu dạng bảng mà các dòng không có thứ tự trước sau",
      "Ảnh tĩnh có độ phân giải cao, không có thứ tự thời gian",
      "Đồ thị hoàn toàn ngẫu nhiên không có cấu trúc nào",
      "Dữ liệu dạng chuỗi như văn bản, tiếng nói, chuỗi thời gian"
    ],
    "correctIndex": 3,
    "hint": "RNN giữ trạng thái ẩn từ bước trước truyền sang bước sau.",
    "explanation": "RNN (Recurrent Neural Network) có vòng lặp truyền trạng thái ẩn từ bước thời gian trước sang bước sau, nên 'nhớ' được thông tin đã xử lý và phù hợp với dữ liệu tuần tự có thứ tự như văn bản, tiếng nói, chuỗi thời gian (giá cổ phiếu, cảm biến). Các biến thể LSTM và GRU khắc phục tình trạng biến mất gradient nên nhớ được phụ thuộc xa hơn. Ảnh tĩnh độ phân giải cao thường dùng CNN; dữ liệu bảng không có thứ tự dùng các mô hình như cây quyết định, mạng nơ-ron thường; đồ thị ngẫu nhiên không có cấu trúc để học. Hiện nay Transformer cũng thay RNN trong nhiều bài toán chuỗi."
  },
  {
    "id": "CS12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Gradient Descent",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong thuật toán Gradient Descent, tham số w được cập nhật theo công thức nào (η là tốc độ học, ∇L là gradient của hàm mất mát)?",
    "options": [
      "w := w − η·∇L",
      "w := w + η·∇L",
      "w := η / ∇L",
      "w := w × ∇L"
    ],
    "correctIndex": 0,
    "hint": "Cần đi ngược hướng gradient để làm giảm hàm mất mát.",
    "explanation": "Gradient ∇L của hàm mất mát chỉ hướng làm hàm mất mát tăng nhanh nhất. Muốn giảm mất mát phải đi ngược hướng gradient, nên quy tắc cập nhật là w := w − η·∇L, trong đó η (learning rate) điều khiển độ dài mỗi bước. Công thức dùng dấu cộng là gradient ascent (làm mất mát tăng); công thức w := η / ∇L và w := w × ∇L không phải quy tắc cập nhật chuẩn vì không bảo đảm giảm mất mát và thay đổi tham số theo cách không liên hệ với hướng dốc. Mẹo nhớ: xuống núi thì đi ngược chiều dốc lên (gradient)."
  },
  {
    "id": "CS12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Học chuyển giao",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Học chuyển giao (Transfer Learning) là gì?",
    "options": [
      "Sao chép mã nguồn của một dự án phần mềm sang một dự án phần mềm khác",
      "Xóa bỏ toàn bộ trọng số của mô hình rồi huấn luyện lại hoàn toàn từ đầu",
      "Chuyển dữ liệu huấn luyện từ máy tính này sang máy tính khác để dùng chung",
      "Tái sử dụng mô hình đã huấn luyện trên bài toán lớn để tinh chỉnh cho bài toán mới có ít dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: dùng mạng đã học từ ImageNet để nhận diện bệnh qua ảnh y tế.",
    "explanation": "Học chuyển giao (Transfer Learning) tái sử dụng tri thức (trọng số) của mô hình đã huấn luyện trên một bài toán lớn, ví dụ mạng CNN học từ ImageNet hàng triệu ảnh, rồi tinh chỉnh (fine-tune) một phần cho bài toán mới có ít dữ liệu, ví dụ phát hiện bệnh trên ảnh y tế. Nhờ các lớp đầu đã học đặc trưng chung như cạnh và kết cấu, ta tiết kiệm dữ liệu, thời gian huấn luyện và chi phí tính toán. Chuyển dữ liệu giữa các máy, xóa trọng số rồi huấn luyện lại từ đầu, hoặc sao chép mã nguồn giữa dự án đều không phải học chuyển giao."
  },
  {
    "id": "CS12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm kích hoạt ReLU",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hàm kích hoạt ReLU được định nghĩa là f(x) = max(0, x). Giá trị f(−3) + f(5) bằng:",
    "options": [
      "0",
      "2",
      "5",
      "8"
    ],
    "correctIndex": 2,
    "hint": "ReLU đưa mọi giá trị âm về 0 và giữ nguyên giá trị dương.",
    "explanation": "f(−3) = max(0, −3) = 0 và f(5) = max(0, 5) = 5, tổng bằng 5. Kết quả 2 là −3 + 5 (khi quên áp dụng ReLU); 8 là |−3| + 5 (nhầm với giá trị tuyệt đối); 0 là khi nhầm cả hai giá trị đều bị loại. Lý do dùng ReLU: phép max(0, x) tính rất nhanh và giúp giảm hiện tượng biến mất gradient so với sigmoid; vì vậy ReLU là hàm kích hoạt mặc định phổ biến ở các lớp ẩn của mạng nơ-ron sâu."
  },
  {
    "id": "CS12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tính cập nhật Gradient Descent",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một trọng số w = 4, tốc độ học η = 0,1, gradient tại w là 5. Sau một bước Gradient Descent, w mới là:",
    "options": [
      "3,5",
      "0,5",
      "4,5",
      "−1"
    ],
    "correctIndex": 0,
    "hint": "w mới = w − η × gradient.",
    "explanation": "w mới = 4 − 0,1 × 5 = 4 − 0,5 = 3,5. 4,5 là kết quả nếu cộng thay vì trừ; −1 là kết quả nếu quên nhân η (4 − 5); 0,5 chỉ là tích η × gradient. Ví dụ thêm: nếu gradient âm, chẳng hạn −5, thì w mới = 4 − 0,1 × (−5) = 4,5, tức w tăng lên vì hàm mất mát giảm khi w tăng; quy tắc trừ η × gradient tự động chọn đúng hướng đi xuống."
  },
  {
    "id": "CS12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tốc độ học quá lớn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi huấn luyện, nếu chọn tốc độ học (learning rate) quá lớn thì điều gì thường xảy ra?",
    "options": [
      "Mô hình tự động giảm số tham số",
      "Mất mát dao động hoặc tăng, mô hình có thể không hội tụ",
      "Dữ liệu huấn luyện bị xóa",
      "Mô hình hội tụ nhanh và luôn đến cực trị toàn cục"
    ],
    "correctIndex": 1,
    "hint": "Bước nhảy quá dài có thể vượt qua điểm cực tiểu.",
    "explanation": "Tốc độ học (learning rate) η quyết định độ dài mỗi bước cập nhật tham số. Nếu η quá lớn, bước nhảy có thể vượt qua điểm cực tiểu, hàm mất mát dao động quanh đó hoặc thậm chí tăng dần (phân kỳ) và mô hình không hội tụ. Nếu η quá nhỏ thì hội tụ rất chậm hoặc dễ kẹt ở cực tiểu cục bộ. Vì vậy cần chọn η phù hợp hoặc dùng lịch giảm dần theo thời gian, hay các thuật toán thích nghi như Adam. Phát biểu 'luôn đến cực trị toàn cục' là sai kể cả khi hội tụ; mô hình không tự giảm số tham số; dữ liệu huấn luyện không bị xóa bởi learning rate."
  },
  {
    "id": "CS12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đầu ra của một nơ-ron",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một nơ-ron có đầu vào x = (1, 2), trọng số w = (0,5; −1), độ lệch b = 1 và hàm kích hoạt ReLU. Đầu ra của nơ-ron là:",
    "options": [
      "0,5",
      "1,5",
      "0",
      "−0,5"
    ],
    "correctIndex": 2,
    "hint": "Tính z = w·x + b trước, sau đó áp dụng ReLU.",
    "explanation": "z = 0,5 × 1 + (−1) × 2 + 1 = 0,5 − 2 + 1 = −0,5. ReLU(−0,5) = max(0, −0,5) = 0. Vì vậy đầu ra bằng 0. Nếu quên hàm kích hoạt sẽ chọn nhầm −0,5; 0,5 và 1,5 là kết quả khi tính sai dấu hoặc bỏ qua trọng số âm. Mẹo giải nhanh: ghi ra ba bước (nhân từng cặp x và w, cộng độ lệch b, rồi đưa qua hàm kích hoạt); kết quả trước ReLU âm nên đầu ra bị 'cắt' về 0, nghĩa là nơ-ron không kích hoạt với dữ liệu này."
  },
  {
    "id": "CS12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng một trang SPA",
    "category": "exam",
    "difficulty": "easy",
    "question": "SPA (Single Page Application) là loại ứng dụng web có đặc điểm nào?",
    "options": [
      "Mỗi thao tác của người dùng đều tải lại hoàn toàn một trang mới từ máy chủ web",
      "Toàn bộ ứng dụng chỉ gồm đúng một dòng mã HTML duy nhất, không có CSS hay JS",
      "Tải một trang HTML, sau đó cập nhật nội dung bằng JavaScript mà không tải lại toàn trang",
      "Chỉ chạy được khi máy không có kết nối mạng và không cần dùng đến trình duyệt web"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: Gmail, các ứng dụng React/Vue.",
    "explanation": "SPA (Single Page Application) chỉ tải một trang HTML duy nhất ban đầu, sau đó JavaScript (React, Vue, Angular) gọi API lấy dữ liệu dạng JSON và cập nhật giao diện động mà không tải lại toàn trang, tạo trải nghiệm mượt giống ứng dụng desktop (ví dụ Gmail). Nhược điểm: lần tải đầu nặng hơn và cần xử lý thêm cho SEO. Việc mỗi thao tác tải lại hoàn toàn một trang mới là đặc trưng của ứng dụng web nhiều trang truyền thống; SPA vẫn cần trình duyệt và máy chủ; cũng không có chuyện 'chỉ một dòng HTML' theo nghĩa đen."
  },
  {
    "id": "CS12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Chính sách CORS",
    "category": "exam",
    "difficulty": "easy",
    "question": "CORS (Cross-Origin Resource Sharing) là gì?",
    "options": [
      "Thuật toán nén ảnh giúp giảm dung lượng tệp hình ảnh khi truyền qua mạng Internet",
      "Cơ chế của trình duyệt kiểm soát việc trang web gọi tài nguyên từ một nguồn (origin) khác",
      "Một loại cơ sở dữ liệu NoSQL dùng để lưu trữ các tài liệu dạng JSON trên máy chủ",
      "Giao thức dùng để gửi và chuyển tiếp thư điện tử giữa các máy chủ thư với nhau"
    ],
    "correctIndex": 1,
    "hint": "Origin gồm giao thức, tên miền và cổng.",
    "explanation": "Do chính sách same-origin (origin gồm giao thức, tên miền và cổng), trình duyệt mặc định chặn mã JavaScript của trang này đọc phản hồi từ một origin khác. CORS (Cross-Origin Resource Sharing) là cơ chế cho phép máy chủ khai báo những origin nào được phép, thông qua header như Access-Control-Allow-Origin; với yêu cầu phức tạp trình duyệt gửi trước một yêu cầu preflight OPTIONS. CORS là cơ chế của trình duyệt và máy chủ, không phải cơ sở dữ liệu NoSQL (như MongoDB), không phải thuật toán nén ảnh và không phải giao thức gửi email (SMTP). Lưu ý: CORS không thay thế xác thực."
  },
  {
    "id": "CS12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Generative AI",
    "category": "exam",
    "difficulty": "easy",
    "question": "AI tạo sinh (Generative AI) khác với AI phân loại ở điểm nào?",
    "options": [
      "Chỉ phân cụm các dữ liệu không nhãn thành nhiều nhóm",
      "Chỉ xóa các dữ liệu bị trùng lặp trong tập dữ liệu",
      "Chỉ gán nhãn cho dữ liệu đã có sẵn, không tạo thêm",
      "Tạo ra nội dung mới như văn bản, hình ảnh, âm thanh"
    ],
    "correctIndex": 3,
    "hint": "ChatGPT, mô hình sinh ảnh là các ví dụ.",
    "explanation": "AI tạo sinh học phân bố của dữ liệu để sinh nội dung mới (văn bản, ảnh, nhạc, mã nguồn) thay vì chỉ gán nhãn như mô hình phân loại. Các mô hình tiêu biểu gồm LLM (Transformer), mô hình khuếch tán (diffusion), GAN. Ví dụ so sánh: mô hình phân loại ảnh trả lời 'đây là con mèo', còn mô hình tạo sinh như Stable Diffusion hoặc ChatGPT tạo ra một ảnh hay đoạn văn hoàn toàn mới theo yêu cầu (prompt) của người dùng."
  },
  {
    "id": "CS12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Độ chính xác từ ma trận nhầm lẫn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ma trận nhầm lẫn của một bộ phân loại nhị phân có TP = 40, FP = 10, FN = 5, TN = 45. Độ chính xác (accuracy) là:",
    "options": [
      "88,9%",
      "85%",
      "80%",
      "90%"
    ],
    "correctIndex": 1,
    "hint": "Accuracy = (TP + TN) / tổng.",
    "explanation": "Tổng số mẫu = 40 + 10 + 5 + 45 = 100. Accuracy = (TP + TN) / 100 = (40 + 45) / 100 = 85%. 80% là precision (40 / 50) và 88,9% là recall (40 / 45); đó là các chỉ số khác với accuracy. Mẹo ghi nhớ: accuracy dùng cả bốn ô (đúng cả dương lẫn âm), precision chỉ nhìn cột 'dự đoán dương', recall chỉ nhìn hàng 'thực sự dương'; đừng nhầm ba chỉ số này khi đọc đề."
  },
  {
    "id": "CS12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Precision",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với TP = 40, FP = 10, FN = 5, TN = 45, độ chính xác dự đoán dương (precision) là:",
    "options": [
      "0,85",
      "0,8",
      "0,89",
      "0,5"
    ],
    "correctIndex": 1,
    "hint": "Precision = TP / (TP + FP).",
    "explanation": "Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0,8: trong số mẫu mô hình báo là dương thì 80% thực sự dương. 0,89 là recall (40 / 45), 0,85 là accuracy, còn 0,5 không ứng với chỉ số nào ở đây. Ví dụ ứng dụng: bộ lọc thư rác cần precision cao để thư quan trọng không bị đánh dấu nhầm là spam; trong khi chẩn đoán bệnh cần recall cao để không bỏ sót ca bệnh thật."
  },
  {
    "id": "CS12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Recall",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với TP = 40, FP = 10, FN = 5, TN = 45, độ bao phủ (recall) làm tròn đến hàng phần trăm là:",
    "options": [
      "85,0%",
      "50,0%",
      "80,0%",
      "88,9%"
    ],
    "correctIndex": 3,
    "hint": "Recall = TP / (TP + FN).",
    "explanation": "Recall = TP / (TP + FN) = 40 / (40 + 5) = 40 / 45 ≈ 0,889 = 88,9%: trong số mẫu thực sự dương, mô hình tìm ra 88,9%. 80% là precision, 85% là accuracy. Recall quan trọng khi bỏ sót mẫu dương gây hậu quả nặng, chẳng hạn chẩn đoán bệnh. Kiểm tra bằng số: có 40 + 5 = 45 mẫu thực sự dương, mô hình bắt đúng 40 nên recall = 40/45; còn 5 mẫu là FN (bỏ sót). Muốn tăng recall thường phải hạ ngưỡng quyết định, đổi lại precision có thể giảm."
  },
  {
    "id": "CS12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Framework web",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phát biểu nào đúng về các framework web phổ biến?",
    "options": [
      "React và Vue là thư viện/framework giao diện JavaScript; Django là framework backend Python",
      "Django là framework giao diện JavaScript; React là framework backend Python",
      "Cả ba đều là hệ quản trị cơ sở dữ liệu",
      "Cả ba đều là hệ điều hành"
    ],
    "correctIndex": 0,
    "hint": "Frontend chạy trên trình duyệt, backend chạy trên máy chủ.",
    "explanation": "React và Vue là thư viện/framework JavaScript để xây dựng giao diện phía client (frontend), chạy trên trình duyệt. Django là framework phía máy chủ (backend) viết bằng Python, cung cấp sẵn ORM truy cập CSDL, định tuyến URL, xác thực người dùng và trang quản trị. Frontend và backend thường giao tiếp với nhau qua REST API trả JSON. Các phát biểu đảo vai trò (Django là giao diện JavaScript, React là backend Python) đều sai; React, Vue và Django cũng không phải hệ quản trị cơ sở dữ liệu (MySQL, PostgreSQL) và không phải hệ điều hành. Mẹo: frontend = nhìn thấy trên trình duyệt, backend = chạy trên máy chủ."
  },
  {
    "id": "CS12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điểm F1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một mô hình có precision = 0,8 và recall = 0,5. Điểm F1 (trung bình điều hòa) gần nhất với giá trị nào?",
    "options": [
      "0,80",
      "0,62",
      "0,40",
      "0,65"
    ],
    "correctIndex": 1,
    "hint": "F1 = 2 × P × R / (P + R).",
    "explanation": "F1 = 2 × 0,8 × 0,5 / (0,8 + 0,5) = 0,8 / 1,3 ≈ 0,615 ≈ 0,62. 0,65 là trung bình cộng (không phải điều hòa), 0,40 là tích P × R, còn 0,80 chỉ là precision. F1 thấp hơn trung bình cộng vì trung bình điều hòa phạt mạnh khi một chỉ số thấp. Mẹo ghi nhớ: trung bình điều hòa luôn nhỏ hơn hoặc bằng trung bình cộng và gần với giá trị nhỏ hơn trong hai số; vì vậy mô hình có recall thấp sẽ có F1 thấp dù precision cao, và F1 dùng khi cần cân bằng cả hai chỉ số."
  },
  {
    "id": "CS12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Lỗi CORS khi gọi API",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trang web chạy ở http://localhost:3000 gọi fetch tới https://api.example.com/data nhưng trình duyệt báo lỗi CORS. Cách khắc phục đúng là gì?",
    "options": [
      "Đổi tên tệp HTML của trang web sang một tên khác rồi tải lại",
      "Tắt kết nối Internet trên máy khách rồi tải lại trang web",
      "Đổi phương thức gọi API từ GET thành DELETE trong mã fetch",
      "Cấu hình máy chủ API trả về header Access-Control-Allow-Origin cho origin được phép"
    ],
    "correctIndex": 3,
    "hint": "Máy chủ là bên quyết định origin nào được phép đọc phản hồi.",
    "explanation": "Trang chạy ở http://localhost:3000 và API ở https://api.example.com khác giao thức, tên miền và cổng nên là hai origin khác nhau; trình duyệt chặn đọc phản hồi nếu máy chủ API không gửi header CORS phù hợp. Cách khắc phục đúng nằm ở phía máy chủ API: trả về header Access-Control-Allow-Origin chứa origin được phép (hoặc * khi dữ liệu công khai) và xử lý yêu cầu preflight OPTIONS với các header Access-Control-Allow-Methods/Headers nếu cần. Tắt Internet làm không gọi được API; đổi GET thành DELETE hay đổi tên tệp HTML không thay đổi chính sách same-origin. Cũng có thể dùng proxy cùng origin khi phát triển."
  },
  {
    "id": "CS12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kết hợp fetch, JSON và filter",
    "category": "exam",
    "difficulty": "hard",
    "question": "API /api/hs trả về JSON [{\"ten\":\"An\",\"diem\":9},{\"ten\":\"Binh\",\"diem\":7},{\"ten\":\"Chi\",\"diem\":8},{\"ten\":\"Dung\",\"diem\":6},{\"ten\":\"Em\",\"diem\":10}]. Đoạn mã fetch('/api/hs').then(r => r.json()).then(d => d.filter(x => x.diem >= 8).length) cho giá trị cuối cùng là:",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Đếm các học sinh có điểm từ 8 trở lên.",
    "explanation": "Sau r.json(), d là mảng 5 đối tượng. filter giữ các phần tử có diem >= 8: An (9), Chi (8), Em (10) tức 3 phần tử, nên length = 3. Binh (7) và Dung (6) bị loại. Chọn 2 nếu nhầm điều kiện > 8, chọn 4 hoặc 5 nếu bỏ qua điều kiện lọc. Mẹo giải nhanh: đọc điều kiện x.diem >= 8, đánh dấu những đối tượng thỏa (9, 8, 10) rồi đếm; chú ý fetch trả về Promise nên giá trị 3 chỉ có trong hàm then cuối, không thể dùng như kết quả trực tiếp của fetch."
  },
  {
    "id": "CS12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Mô hình Waterfall",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mô hình thác nước (Waterfall) phát triển phần mềm có đặc điểm nào?",
    "options": [
      "Các giai đoạn thực hiện tuần tự: yêu cầu → thiết kế → cài đặt → kiểm thử → bảo trì",
      "Khách hàng tham gia và phản hồi trực tiếp với đội phát triển mỗi ngày",
      "Các giai đoạn lặp lại xen kẽ nhau theo từng chu kỳ ngắn vài tuần",
      "Không có giai đoạn kiểm thử, sản phẩm được giao ngay sau khi viết mã"
    ],
    "correctIndex": 0,
    "hint": "Hoàn thành giai đoạn này mới chuyển sang giai đoạn tiếp theo.",
    "explanation": "Waterfall chia dự án thành các giai đoạn nối tiếp: phân tích yêu cầu, thiết kế, cài đặt, kiểm thử, triển khai/bảo trì, mỗi giai đoạn phải xong mới sang giai đoạn sau. Ưu điểm: rõ ràng, dễ quản lý khi yêu cầu ổn định; nhược điểm: khó thay đổi yêu cầu giữa chừng. Việc lặp theo chu kỳ ngắn và cộng tác thường xuyên là đặc trưng của Agile."
  },
  {
    "id": "CS12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò trong Scrum",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba vai trò chính trong Scrum là:",
    "options": [
      "Product Owner, Scrum Master, Development Team",
      "Admin, User, Guest",
      "Client, Server, Proxy",
      "Project Manager, Tester, Designer"
    ],
    "correctIndex": 0,
    "hint": "Một vai trò giữ Product Backlog, một vai trò hỗ trợ đội tuân thủ Scrum.",
    "explanation": "Scrum có đúng ba vai trò: Product Owner chịu trách nhiệm tối đa hóa giá trị sản phẩm và quản lý Product Backlog; Scrum Master là người hỗ trợ đội hiểu và thực hành Scrum, loại bỏ các trở ngại; Development Team là nhóm tự tổ chức để biến các mục backlog thành phần tăng sản phẩm dùng được. Các bộ ba khác tuy là vai trò trong công việc phần mềm hay hệ thống (quản lý dự án, kiểm thử, thiết kế; admin, user, guest; client, server, proxy) nhưng không thuộc khung Scrum. Mẹo nhớ: PO quyết định LÀM GÌ, Dev Team quyết định LÀM THẾ NÀO, SM giữ quy trình."
  },
  {
    "id": "CS12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Độ dài Sprint",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một Sprint trong Scrum thường kéo dài bao lâu?",
    "options": [
      "6 đến 12 tháng",
      "Một vài giờ",
      "Từ 1 đến 4 tuần, thời gian cố định",
      "Không giới hạn, kết thúc khi xong"
    ],
    "correctIndex": 2,
    "hint": "Sprint là khoảng thời gian ngắn, cố định (time-box).",
    "explanation": "Sprint là chu kỳ phát triển có thời lượng cố định (time-box), tối đa một tháng, thường chọn 1 đến 4 tuần (phổ biến 2 tuần). Cuối mỗi Sprint đội phải tạo ra một phần tăng sản phẩm (increment) có thể sử dụng, rồi tổ chức Sprint Review và Retrospective. Thời lượng cố định giúp đội có nhịp làm việc đều và dễ dự báo. Chu kỳ 6-12 tháng là đặc trưng của các mô hình truyền thống như Waterfall; vài giờ là quá ngắn cho một phần tăng giá trị; còn 'không giới hạn, kết thúc khi xong' đi ngược nguyên tắc time-box của Scrum."
  },
  {
    "id": "CS12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "User Story",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mẫu viết User Story chuẩn trong Agile là:",
    "options": [
      "Là một <vai trò>, tôi muốn <chức năng>, để <lợi ích>",
      "Tuần sau hoàn thành giao diện",
      "Tạo bảng CSDL gồm 5 cột",
      "Hệ thống phải dùng ngôn ngữ Java phiên bản 17"
    ],
    "correctIndex": 0,
    "hint": "Ai – muốn gì – để làm gì.",
    "explanation": "User Story mô tả một yêu cầu từ góc nhìn người dùng theo mẫu: 'Là một [vai trò], tôi muốn [chức năng], để [lợi ích]', ví dụ 'Là học sinh, tôi muốn xem điểm của mình để biết kết quả học tập'. Ba thành phần ai - muốn gì - vì sao giúp đội hiểu giá trị thay vì chỉ làm theo chỉ dẫn kỹ thuật. Các câu như 'phải dùng Java 17' (ràng buộc công nghệ), 'tuần sau hoàn thành giao diện' (mốc thời gian) hay 'tạo bảng CSDL gồm 5 cột' (nhiệm vụ kỹ thuật) không nêu người dùng và lợi ích nên không phải User Story. Tiêu chí tốt thường theo INVEST."
  },
  {
    "id": "CS12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng Kanban và WIP",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giới hạn WIP (Work In Progress) trên bảng Kanban có tác dụng gì?",
    "options": [
      "Giới hạn độ dài tên của từng thẻ công việc trên bảng Kanban",
      "Giới hạn số lượng thành viên được phép tham gia trong một đội",
      "Giới hạn số công việc đang làm cùng lúc để giảm nghẽn và tập trung hoàn thành",
      "Tăng số công việc làm dở lên tối đa để đội luôn luôn bận rộn"
    ],
    "correctIndex": 2,
    "hint": "Làm ít việc cùng lúc thì mỗi việc xong nhanh hơn.",
    "explanation": "Kanban hiển thị công việc trên bảng gồm các cột như To Do, In Progress, Done. Giới hạn WIP (Work In Progress) quy định số thẻ tối đa được ở một cột, ví dụ In Progress không quá 3, buộc đội hoàn thành việc đang làm trước khi nhận thêm. Nhờ vậy lộ ra điểm nghẽn, giảm đa nhiệm, rút ngắn thời gian hoàn thành mỗi việc. WIP không giới hạn số thành viên, không giới hạn độ dài tên thẻ và càng không nhằm tăng số việc làm dở; phát biểu 'tăng tối đa việc làm dở' đi ngược mục đích. Mẹo: làm ít việc cùng lúc thì xong nhanh hơn."
  },
  {
    "id": "CS12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "CI/CD",
    "category": "application",
    "difficulty": "medium",
    "question": "CI/CD trong phát triển phần mềm có nghĩa là gì?",
    "options": [
      "Tích hợp liên tục (Continuous Integration) và chuyển giao/triển khai liên tục (Continuous Delivery/Deployment)",
      "Kiểm thử toàn bộ sản phẩm ở giai đoạn cuối cùng rồi mới bắt đầu tích hợp các thành phần lại với nhau",
      "Quản lý cơ sở dữ liệu (Control Database) và quản lý hệ thống mạng (Connect Device)",
      "Thiết kế đồ họa giao diện (Creative Design) và lập trình chức năng (Coding Development)"
    ],
    "correctIndex": 0,
    "hint": "Mã nguồn được tự động build, kiểm thử và triển khai mỗi khi có thay đổi.",
    "explanation": "CI: lập trình viên thường xuyên hợp nhất mã vào nhánh chính và hệ thống tự động build, chạy kiểm thử để phát hiện lỗi sớm. CD: tự động đóng gói và đưa sản phẩm lên môi trường thử nghiệm/sản xuất theo quy trình (delivery cần phê duyệt thủ công, deployment hoàn toàn tự động). Công cụ phổ biến: GitHub Actions, GitLab CI, Jenkins."
  },
  {
    "id": "CS12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Product Backlog",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong Scrum, ai chịu trách nhiệm quản lý và sắp xếp thứ tự ưu tiên Product Backlog?",
    "options": [
      "Tester",
      "Khách hàng cuối trực tiếp",
      "Scrum Master",
      "Product Owner"
    ],
    "correctIndex": 3,
    "hint": "Người đại diện tiếng nói của khách hàng và tối đa hóa giá trị sản phẩm.",
    "explanation": "Product Owner là người sở hữu Product Backlog: thêm, bỏ, mô tả rõ và sắp xếp thứ tự ưu tiên các mục dựa trên giá trị kinh doanh, rồi giải thích cho đội. Scrum Master không quản lý nội dung backlog mà bảo đảm quy trình Scrum được thực hành và gỡ trở ngại cho đội. Tester là một thành viên trong Development Team, chịu trách nhiệm chất lượng chứ không quyết định ưu tiên sản phẩm. Khách hàng cuối đóng góp ý kiến nhưng thông qua Product Owner chứ không trực tiếp sắp xếp backlog; nếu ai cũng sắp xếp thì thứ tự ưu tiên sẽ mâu thuẫn."
  },
  {
    "id": "CS12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Daily Scrum",
    "category": "application",
    "difficulty": "hard",
    "question": "Daily Scrum (họp đứng hằng ngày) có đặc điểm nào đúng?",
    "options": [
      "Chỉ Product Owner được phát biểu, các thành viên khác chỉ nghe",
      "Kéo dài khoảng 4 giờ để đánh giá toàn bộ tiến độ cả dự án",
      "Giới hạn khoảng 15 phút để đội đồng bộ tiến độ và trở ngại",
      "Chỉ họp đúng một lần duy nhất vào cuối mỗi Sprint"
    ],
    "correctIndex": 2,
    "hint": "Cuộc họp ngắn, thường đứng, tập trung vào kế hoạch 24 giờ tới.",
    "explanation": "Daily Scrum là sự kiện time-box 15 phút mỗi ngày làm việc (thường họp đứng) để Development Team đồng bộ tiến độ: hôm qua đã làm gì, hôm nay sẽ làm gì và đang gặp trở ngại gì, từ đó điều chỉnh kế hoạch cho 24 giờ tới. Cuộc họp tập trung vào công việc của Sprint, không phải buổi báo cáo cho quản lý và mọi thành viên đội đều tham gia. Cuộc họp 4 giờ đánh giá cả dự án không phải Daily Scrum (4 giờ thường là mức tối đa của Sprint Review cho Sprint một tháng); họp một lần cuối Sprint là Sprint Review/Retrospective."
  },
  {
    "id": "CS12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tốc độ đội (velocity)",
    "category": "application",
    "difficulty": "hard",
    "question": "Ba Sprint gần nhất của một đội hoàn thành lần lượt 20, 25 và 30 story point. Velocity trung bình dùng để dự báo Sprint tiếp theo là:",
    "options": [
      "75 story point",
      "20 story point",
      "25 story point",
      "30 story point"
    ],
    "correctIndex": 2,
    "hint": "Tính trung bình cộng của ba giá trị.",
    "explanation": "Velocity trung bình = (20 + 25 + 30) / 3 = 75 / 3 = 25 story point mỗi Sprint. 75 là tổng ba Sprint, 30 là giá trị cao nhất (lạc quan), 20 là giá trị thấp nhất (bi quan). Dùng trung bình giúp ước lượng thực tế hơn khi lập kế hoạch. Ví dụ ứng dụng: backlog còn 100 story point thì với velocity 25 đội cần khoảng 100 / 25 = 4 Sprint; velocity chỉ là công cụ dự báo của đội, không dùng để so sánh năng suất giữa các đội khác nhau."
  },
  {
    "id": "CS12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Burndown chart",
    "category": "application",
    "difficulty": "hard",
    "question": "Một Sprint dài 10 ngày có tổng 80 story point. Theo đường lý tưởng (giảm đều), cuối ngày thứ 5 còn lại bao nhiêu story point?",
    "options": [
      "50",
      "40",
      "30",
      "60"
    ],
    "correctIndex": 1,
    "hint": "Mỗi ngày giảm 80 / 10 story point.",
    "explanation": "Tốc độ giảm lý tưởng = 80 / 10 = 8 story point mỗi ngày. Sau 5 ngày đã hoàn thành 5 × 8 = 40, còn lại 80 − 40 = 40 story point. Burndown chart so sánh đường lý tưởng với đường thực tế để phát hiện sớm Sprint bị chậm tiến độ. Mẹo đọc biểu đồ: trục ngang là ngày, trục dọc là story point còn lại; nếu đường thực tế nằm trên đường lý tưởng nghĩa là đội đang chậm tiến độ, nằm dưới nghĩa là đang nhanh hơn kế hoạch."
  },
  {
    "id": "CS12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử đơn vị",
    "category": "application",
    "difficulty": "easy",
    "question": "Kiểm thử đơn vị (unit test) kiểm tra đối tượng nào?",
    "options": [
      "Hiệu năng khi có hàng triệu người truy cập",
      "Toàn bộ hệ thống trên môi trường thật",
      "Từng hàm hoặc lớp nhỏ riêng lẻ trong mã nguồn",
      "Giao diện đồ họa dưới góc nhìn người dùng cuối"
    ],
    "correctIndex": 2,
    "hint": "Đơn vị nhỏ nhất có thể kiểm thử độc lập.",
    "explanation": "Unit test (kiểm thử đơn vị) kiểm tra từng đơn vị mã nhỏ nhất như một hàm hoặc phương thức một cách độc lập, thường do chính lập trình viên viết và chạy tự động bằng các công cụ như JUnit, pytest, Jest; các phần phụ thuộc bên ngoài (CSDL, mạng) được giả lập (mock). Vì nhỏ nên unit test chạy nhanh, dễ xác định vị trí lỗi. Kiểm thử toàn bộ hệ thống trên môi trường thật là system test; kiểm thử giao diện dưới góc nhìn người dùng cuối là UI/acceptance test; kiểm thử với hàng triệu người truy cập là load test (hiệu năng)."
  },
  {
    "id": "CS12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử hộp đen",
    "category": "application",
    "difficulty": "easy",
    "question": "Kiểm thử hộp đen (black-box testing) có đặc điểm nào?",
    "options": [
      "Kiểm thử bằng cách đọc và phân tích từng dòng mã nguồn bên trong",
      "Chỉ do lập trình viên viết mã thực hiện, tester không được làm",
      "Chỉ dùng để kiểm tra cấu trúc của cơ sở dữ liệu bên dưới",
      "Kiểm thử dựa trên đầu vào và đầu ra mong đợi, không cần biết mã nguồn bên trong"
    ],
    "correctIndex": 3,
    "hint": "Người kiểm thử xem phần mềm như một chiếc hộp đóng kín.",
    "explanation": "Kiểm thử hộp đen (black-box) coi phần mềm như một hộp kín: người kiểm thử chỉ cung cấp đầu vào rồi đối chiếu đầu ra với yêu cầu, không cần biết mã nguồn hay cài đặt bên trong; các kỹ thuật điển hình là phân vùng tương đương và phân tích giá trị biên. Kiểm thử dựa trên việc đọc từng dòng mã, phủ nhánh và vòng lặp là hộp trắng (white-box). Hộp đen thường do tester hoặc người dùng thực hiện chứ không riêng lập trình viên, và không chỉ giới hạn ở kiểm tra cấu trúc cơ sở dữ liệu. Ưu điểm: gần với góc nhìn người dùng thật."
  },
  {
    "id": "CS12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vòng đời lỗi",
    "category": "application",
    "difficulty": "easy",
    "question": "Vòng đời cơ bản của một lỗi (bug) theo thứ tự là:",
    "options": [
      "Closed → New → Fixed → Assigned → Retest",
      "Retest → Assigned → New → Closed → Fixed",
      "New → Assigned → Fixed → Retest → Closed",
      "Fixed → New → Closed → Assigned"
    ],
    "correctIndex": 2,
    "hint": "Lỗi được phát hiện, giao người sửa, sửa xong, kiểm tra lại rồi đóng.",
    "explanation": "Vòng đời cơ bản của một lỗi: New (tester ghi nhận lỗi mới) → Assigned (giao cho lập trình viên) → Fixed (đã sửa) → Retest (tester kiểm thử lại) → Closed (đạt thì đóng); nếu chưa đạt, lỗi được mở lại (Reopen) và quay lại bước giao sửa. Các thứ tự khác vô lý vì không thể đóng, sửa hoặc kiểm thử lại một lỗi trước khi nó được phát hiện và ghi nhận. Công cụ quản lý lỗi phổ biến: Jira, Bugzilla, GitHub Issues. Mẹo nhớ: Phát hiện - Giao - Sửa - Kiểm tra lại - Đóng."
  },
  {
    "id": "CS12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử hộp trắng",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử hộp trắng (white-box testing) dựa trên điều gì?",
    "options": [
      "Chỉ dựa vào yêu cầu và mong muốn do khách hàng đưa ra ban đầu",
      "Tốc độ mạng và cấu hình máy của người dùng cuối",
      "Cấu trúc và logic bên trong của mã nguồn, ví dụ phủ các nhánh if/else",
      "Giao diện, màu sắc và bố cục hiển thị của phần mềm"
    ],
    "correctIndex": 2,
    "hint": "Người kiểm thử biết rõ mã nguồn bên trong.",
    "explanation": "Kiểm thử hộp trắng (white-box) thiết kế ca kiểm thử dựa trên cấu trúc và logic bên trong của mã nguồn: phủ câu lệnh, phủ nhánh (if/else), phủ đường đi và vòng lặp, nhằm bảo đảm mọi nhánh logic đều được thực thi ít nhất một lần; người kiểm thử phải biết mã. Ngược lại, hộp đen chỉ dựa vào yêu cầu của khách hàng và quan hệ đầu vào - đầu ra. Màu sắc giao diện thuộc kiểm thử giao diện/khả dụng, còn tốc độ mạng của người dùng liên quan kiểm thử hiệu năng, cả hai không phải cơ sở của hộp trắng. Ví dụ: hàm có if/else cần ít nhất hai ca để phủ cả hai nhánh."
  },
  {
    "id": "CS12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Phát triển hướng kiểm thử",
    "category": "application",
    "difficulty": "medium",
    "question": "Chu trình của phát triển hướng kiểm thử (TDD) là:",
    "options": [
      "Refactor (tối ưu mã) → Red (viết test) → Green (viết mã cho test qua)",
      "Green (viết mã cho test qua) → Red (viết test thất bại) → Refactor (tối ưu mã)",
      "Red (viết test thất bại) → Green (viết mã cho test qua) → Refactor (tối ưu mã)",
      "Viết toàn bộ mã chức năng trước rồi mới viết test sau cùng"
    ],
    "correctIndex": 2,
    "hint": "Test được viết trước khi viết mã chức năng.",
    "explanation": "TDD lặp lại ba bước: Red - viết test cho chức năng chưa có nên test thất bại; Green - viết lượng mã tối thiểu để test đạt; Refactor - dọn dẹp, cải thiện mã mà vẫn giữ test đạt. Cách viết toàn bộ mã trước rồi mới kiểm thử không phải TDD. Ví dụ nhỏ: viết test cho hàm tinhDiemTB trước (test thất bại do chưa có hàm), sau đó viết hàm vừa đủ để test đạt, cuối cùng đổi tên biến hoặc tách hàm cho gọn mà vẫn chạy lại test để chắc chắn không hỏng."
  },
  {
    "id": "CS12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử tích hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử tích hợp (integration test) nhằm mục đích gì?",
    "options": [
      "Kiểm tra bản quyền và giấy phép sử dụng của phần mềm",
      "Kiểm tra từng dòng lệnh đơn lẻ trong một hàm riêng biệt",
      "Kiểm tra sự phối hợp giữa các module hoặc thành phần khi ghép lại",
      "Kiểm tra màu sắc, phông chữ và bố cục của giao diện"
    ],
    "correctIndex": 2,
    "hint": "Các module chạy tốt riêng lẻ chưa chắc chạy đúng khi kết hợp.",
    "explanation": "Integration test kiểm tra giao tiếp và luồng dữ liệu giữa các module (ví dụ giao diện gọi API, API ghi vào CSDL) để phát hiện lỗi giao tiếp mà unit test không thấy được. Nó nằm giữa unit test và system test trong tháp kiểm thử. Ví dụ cụ thể: unit test của hàm tính giá và unit test của hàm lưu đơn hàng đều đạt, nhưng khi ghép lại lưu sai định dạng số tiền; lỗi này chỉ được phát hiện ở kiểm thử tích hợp chứ không phải unit test."
  },
  {
    "id": "CS12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Kiểm thử hồi quy",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểm thử hồi quy (regression testing) được thực hiện khi nào và để làm gì?",
    "options": [
      "Chỉ để kiểm tra tốc độ đường truyền mạng của người dùng",
      "Chỉ khi phần mềm đã ngừng được sử dụng và gỡ khỏi hệ thống",
      "Trước khi có yêu cầu của khách hàng, để dự đoán lỗi trong tương lai",
      "Sau khi sửa lỗi hoặc thêm tính năng, để chắc chắn chức năng cũ không bị hỏng"
    ],
    "correctIndex": 3,
    "hint": "Thay đổi mã có thể vô tình làm hỏng phần đã chạy tốt.",
    "explanation": "Mỗi thay đổi (sửa lỗi, nâng cấp) có nguy cơ gây lỗi ở những phần trước đó vẫn đúng. Kiểm thử hồi quy chạy lại bộ test hiện có để xác nhận không xuất hiện lỗi mới, và thường được tự động hóa trong quy trình CI. Ví dụ: vừa sửa lỗi tính phí vận chuyển, đội chạy lại toàn bộ test thanh toán, giỏ hàng, đăng nhập để chắc chắn bản sửa không vô tình làm hỏng các chức năng đó; bộ test hồi quy càng tự động càng tiết kiệm công sức."
  },
  {
    "id": "CS12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Phân tích giá trị biên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trường nhập tuổi chấp nhận giá trị từ 18 đến 60. Bộ giá trị kiểm thử theo phân tích giá trị biên (boundary value analysis) cơ bản nhất là:",
    "options": [
      "18, 19, 59, 60 chỉ trong miền hợp lệ",
      "17, 18, 60, 61",
      "10, 30, 50, 70",
      "0, 18, 60, 100"
    ],
    "correctIndex": 1,
    "hint": "Kiểm thử ngay tại và sát hai bên mỗi biên.",
    "explanation": "Phân tích giá trị biên (BVA) dựa trên quan sát lỗi thường xảy ra tại biên của miền giá trị (ví dụ viết < thay vì <=). Với miền hợp lệ [18, 60], bộ kiểm thử cơ bản gồm giá trị ngay dưới biên dưới (17), biên dưới (18), biên trên (60) và ngay trên biên trên (61): kiểm tra hai giá trị hợp lệ ở biên và hai giá trị không hợp lệ sát biên. Các giá trị giữa miền hoặc xa biên như 10, 30, 50, 70 hay 0, 100 ít khả năng phát hiện lỗi biên; chỉ kiểm tra trong miền hợp lệ (18, 19, 59, 60) bỏ sót các giá trị không hợp lệ gần biên."
  },
  {
    "id": "CS12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Phân vùng tương đương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ô nhập điểm chỉ chấp nhận số từ 0 đến 10. Theo kỹ thuật phân vùng tương đương, cần tối thiểu bao nhiêu lớp tương đương và mỗi lớp lấy một ca kiểm thử đại diện?",
    "options": [
      "11 lớp, mỗi số nguyên từ 0 đến 10 là một lớp riêng",
      "2 lớp: chỉ gồm số chẵn và số lẻ của các giá trị",
      "3 lớp: nhỏ hơn 0, từ 0 đến 10, lớn hơn 10",
      "1 lớp duy nhất gồm mọi giá trị được nhập vào ô"
    ],
    "correctIndex": 2,
    "hint": "Một lớp hợp lệ và các lớp không hợp lệ ở hai phía.",
    "explanation": "Phân vùng tương đương chia miền đầu vào thành các lớp mà mọi giá trị trong cùng lớp được kỳ vọng hành xử giống nhau, nên chỉ cần một ca đại diện mỗi lớp. Miền hợp lệ [0, 10] cho 1 lớp hợp lệ; các giá trị ngoài miền chia thành hai lớp không hợp lệ: nhỏ hơn 0 và lớn hơn 10; tổng cộng 3 lớp, ví dụ đại diện −5, 5, 15. Một lớp duy nhất bỏ sót kiểm tra giá trị sai; chia theo chẵn lẻ không liên quan yêu cầu; 11 lớp (mỗi số nguyên một lớp) là kiểm thử vét cạn, không đúng tinh thần giảm số ca kiểm thử."
  },
  {
    "id": "CS12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tháp kiểm thử",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Theo mô hình tháp kiểm thử (test pyramid), loại kiểm thử nào nên có số lượng nhiều nhất?",
    "options": [
      "Kiểm thử đầu-cuối (end-to-end/UI)",
      "Kiểm thử chấp nhận của người dùng",
      "Kiểm thử thủ công toàn hệ thống",
      "Unit test"
    ],
    "correctIndex": 3,
    "hint": "Loại này nhanh, rẻ và ổn định nhất.",
    "explanation": "Mô hình tháp kiểm thử khuyến nghị cấu trúc hình tháp: đáy rộng là rất nhiều unit test (chạy nhanh, rẻ, ổn định, chỉ ra đúng vị trí lỗi), giữa là ít hơn integration test, và đỉnh hẹp là rất ít kiểm thử đầu-cuối/UI (chậm, tốn kém, dễ hỏng khi giao diện đổi). Dựa nhiều vào test UI hoặc kiểm thử thủ công toàn hệ thống làm vòng phản hồi chậm và khó tự động hóa; kiểm thử chấp nhận của người dùng cũng nằm ở đỉnh với số lượng ít. Vì vậy loại nên có số lượng nhiều nhất là unit test."
  },
  {
    "id": "CS12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tấn công XSS",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Tấn công XSS (Cross-Site Scripting) là gì?",
    "options": [
      "Chèn mã script độc hại vào trang web để chạy trên trình duyệt của người dùng khác",
      "Chèn câu lệnh SQL vào ô nhập liệu để lấy trộm dữ liệu trong CSDL",
      "Giả mạo địa chỉ MAC của card mạng để vượt qua kiểm soát",
      "Gửi quá nhiều yêu cầu cùng lúc để làm sập máy chủ web"
    ],
    "correctIndex": 0,
    "hint": "Mã độc thường là JavaScript lấy cookie hoặc chuyển hướng người dùng.",
    "explanation": "XSS (Cross-Site Scripting) xảy ra khi ứng dụng web hiển thị dữ liệu do người dùng nhập mà không mã hóa hay lọc, cho phép kẻ tấn công chèn mã script (thường là JavaScript) vào trang để nó chạy trong trình duyệt của người dùng khác: đánh cắp cookie phiên, chuyển hướng sang trang giả, thay đổi giao diện. Chèn câu lệnh SQL vào ô nhập để lấy dữ liệu là SQL Injection; gửi quá nhiều yêu cầu để làm sập máy chủ là DoS/DDoS; giả mạo địa chỉ MAC là MAC spoofing. Mẹo nhớ: XSS tấn công người dùng qua trình duyệt, SQLi tấn công cơ sở dữ liệu."
  },
  {
    "id": "CS12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tấn công SQL Injection",
    "category": "advanced",
    "difficulty": "easy",
    "question": "SQL Injection là tấn công nhằm vào đối tượng nào?",
    "options": [
      "Màn hình hiển thị của máy tính người dùng cuối",
      "Bộ vi xử lý (CPU) của máy chủ chạy ứng dụng web",
      "Ứng dụng ghép chuỗi dữ liệu nhập vào câu lệnh SQL không an toàn",
      "Cáp mạng vật lý nối giữa máy chủ và các thiết bị khác"
    ],
    "correctIndex": 2,
    "hint": "Kẻ tấn công nhập mã SQL vào ô nhập liệu như tên đăng nhập.",
    "explanation": "SQL Injection khai thác ứng dụng dựng câu lệnh SQL bằng cách nối trực tiếp chuỗi do người dùng nhập, khiến dữ liệu nhập bị hiểu như một phần của câu lệnh, từ đó thay đổi logic truy vấn: vượt qua đăng nhập, đọc dữ liệu nhạy cảm, sửa hoặc xóa bản ghi. Mục tiêu cuối cùng là cơ sở dữ liệu nhưng lỗ hổng nằm ở ứng dụng. Cáp mạng vật lý, màn hình và bộ vi xử lý là phần cứng, không bị ảnh hưởng bởi cách ghép chuỗi SQL. Phòng chống: prepared statement, kiểm tra đầu vào, cấp quyền tối thiểu cho tài khoản CSDL."
  },
  {
    "id": "CS12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "HTTPS bảo vệ điều gì",
    "category": "advanced",
    "difficulty": "easy",
    "question": "HTTPS bảo vệ người dùng khỏi nguy cơ nào chủ yếu?",
    "options": [
      "Bị nghe lén hoặc sửa dữ liệu trên đường truyền (MitM)",
      "Virus và mã độc đã có sẵn trên máy tính của người dùng",
      "Mọi lỗi lập trình tồn tại trong mã nguồn của ứng dụng web",
      "Việc máy chủ bị hết dung lượng đĩa lưu trữ dữ liệu"
    ],
    "correctIndex": 0,
    "hint": "HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ.",
    "explanation": "HTTPS dùng TLS để mã hóa và xác thực kênh truyền, ngăn kẻ ở giữa đọc hoặc sửa dữ liệu (Man-in-the-Middle). Nó không vá lỗi trong mã ứng dụng (XSS, SQLi vẫn xảy ra), không diệt virus trên máy người dùng và không liên quan dung lượng ổ đĩa máy chủ. Mẹo nhận biết: ổ khóa trên thanh địa chỉ và địa chỉ bắt đầu bằng https:// cho biết kênh truyền được mã hóa, nhưng không đảm bảo bản thân trang web đáng tin hay không có lỗi bảo mật như XSS hoặc SQLi."
  },
  {
    "id": "CS12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng chống SQL Injection",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Biện pháp hiệu quả nhất để phòng chống SQL Injection là gì?",
    "options": [
      "Dùng câu lệnh tham số hóa (prepared statement) thay vì nối chuỗi",
      "Viết hoa toàn bộ tên bảng và tên cột trong câu lệnh SQL",
      "Giấu thông báo lỗi bằng cách đổi màu chữ trùng với màu nền",
      "Giới hạn độ dài ô nhập liệu chỉ ở mức tối đa 3 ký tự"
    ],
    "correctIndex": 0,
    "hint": "Dữ liệu người dùng được truyền như tham số, không phải một phần câu lệnh SQL.",
    "explanation": "Prepared statement (câu lệnh tham số hóa) tách riêng cấu trúc câu lệnh SQL và dữ liệu, nên dữ liệu người dùng như ' OR '1'='1 chỉ được coi là một giá trị chuỗi, không thể thay đổi logic truy vấn. Nên kết hợp thêm xác thực đầu vào và nguyên tắc phân quyền tối thiểu. Đổi màu chữ, giới hạn độ dài hay viết hoa tên bảng không ngăn được tấn công."
  },
  {
    "id": "CS12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tấn công CSRF",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tấn công CSRF (Cross-Site Request Forgery) hoạt động như thế nào?",
    "options": [
      "Nghe lén các gói tin đi qua mạng Wi-Fi công cộng không mã hóa",
      "Lừa người dùng đang đăng nhập gửi yêu cầu ngoài ý muốn tới một trang tin cậy",
      "Phá mật khẩu bằng cách thử lần lượt mọi tổ hợp ký tự có thể",
      "Làm tràn bộ nhớ đệm của máy chủ để chiếm quyền điều khiển"
    ],
    "correctIndex": 1,
    "hint": "Trình duyệt tự động gửi kèm cookie phiên của nạn nhân.",
    "explanation": "CSRF lợi dụng việc trình duyệt tự gửi cookie phiên kèm yêu cầu tới trang đã đăng nhập: kẻ tấn công dụ nạn nhân nhấp liên kết hoặc mở trang độc hại để thực hiện hành động (chuyển tiền, đổi email) ngoài ý muốn. Biện pháp: token chống CSRF, cookie SameSite, yêu cầu xác nhận. Các phương án còn lại là brute force, MitM/nghe lén và tràn bộ nhớ."
  },
  {
    "id": "CS12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cấu trúc JWT",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một JSON Web Token (JWT) gồm ba phần được ngăn cách bằng dấu chấm theo thứ tự nào?",
    "options": [
      "Payload.Header.Key",
      "Signature.Header.Payload",
      "Key.Secret.Password",
      "Header.Payload.Signature"
    ],
    "correctIndex": 3,
    "hint": "Phần cuối dùng để xác minh tính toàn vẹn.",
    "explanation": "JWT (JSON Web Token) gồm ba phần cách nhau bằng dấu chấm theo thứ tự Header.Payload.Signature: Header chứa thuật toán ký và loại token; Payload chứa các claim như id người dùng, vai trò, thời hạn (exp); Signature là chữ ký tạo từ header, payload và khóa bí mật để máy chủ xác minh token không bị sửa. Hai phần đầu chỉ được mã hóa base64url chứ không bí mật, ai cũng đọc được, nên không đặt mật khẩu hay thông tin nhạy cảm trong payload. Các thứ tự như Payload.Header.Key hay Key.Secret.Password không phải cấu trúc của JWT."
  },
  {
    "id": "CS12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng chống XSS",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Biện pháp nào giúp phòng chống XSS hiệu quả?",
    "options": [
      "Mã hóa (escape) dữ liệu người dùng khi xuất ra HTML và dùng Content Security Policy",
      "Chuyển trang web sang chạy trên một cổng mạng khác với cổng mặc định",
      "Tăng cỡ chữ của toàn bộ nội dung hiển thị trên trang web lên mức lớn hơn",
      "Nén tất cả các ảnh của trang để giảm dung lượng tải về cho người dùng"
    ],
    "correctIndex": 0,
    "hint": "Ngăn trình duyệt hiểu dữ liệu người dùng là mã script.",
    "explanation": "Gốc rễ của XSS là trình duyệt hiểu dữ liệu người dùng như mã script. Biện pháp chính là mã hóa (escape) các ký tự đặc biệt như <, >, &, \" khi xuất dữ liệu ra HTML (ví dụ < thành &lt;) để chúng hiển thị như văn bản, kết hợp kiểm tra đầu vào và dùng Content Security Policy (CSP) giới hạn nguồn script được phép chạy, cùng cờ HttpOnly cho cookie để script không đọc được. Tăng cỡ chữ, đổi cổng mạng hay nén ảnh không thay đổi cách trình duyệt xử lý dữ liệu nên không ngăn được XSS."
  },
  {
    "id": "CS12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "OWASP Top 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong danh sách OWASP Top 10 (phiên bản 2021), rủi ro đứng đầu là gì?",
    "options": [
      "Broken Access Control (kiểm soát truy cập bị hỏng)",
      "Insecure Design (thiết kế thiếu an toàn)",
      "Cryptographic Failures (các lỗi liên quan đến mật mã)",
      "Injection (các lỗi chèn mã như SQLi và XSS)"
    ],
    "correctIndex": 0,
    "hint": "Người dùng truy cập được tài nguyên mà họ không có quyền.",
    "explanation": "OWASP Top 10 là danh sách các rủi ro bảo mật ứng dụng web phổ biến nhất do tổ chức OWASP công bố. Bản 2021 xếp A01 là Broken Access Control (kiểm soát truy cập bị hỏng): người dùng làm được việc vượt quyền, như xem hồ sơ người khác hay vào trang quản trị bằng cách sửa URL. Cryptographic Failures đứng thứ 2, Injection (gồm SQLi và XSS) đứng thứ 3, Insecure Design thứ 4. Bản 2017 xếp Injection đứng đầu nên rất dễ nhầm với bản mới. Mẹo nhớ: 2021 - A01 là truy cập (Access), không phải Injection."
  },
  {
    "id": "CS12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Lưu trữ mật khẩu an toàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách lưu mật khẩu người dùng nào sau đây an toàn nhất?",
    "options": [
      "Mã hóa đối xứng bằng một khóa chung rồi lưu",
      "Băm bằng thuật toán chậm có muối như bcrypt hoặc Argon2",
      "Băm bằng MD5 không muối",
      "Lưu nguyên văn trong cơ sở dữ liệu"
    ],
    "correctIndex": 1,
    "hint": "Không thể đảo ngược và chống tấn công bảng cầu vồng (rainbow table).",
    "explanation": "Mật khẩu phải được băm một chiều (không thể giải ngược) với muối (salt) ngẫu nhiên riêng cho từng người dùng, và dùng hàm băm chậm có tham số độ khó như bcrypt, scrypt hoặc Argon2 để kẻ tấn công dò mật khẩu mất rất nhiều thời gian và không dùng được bảng cầu vồng (rainbow table). Lưu nguyên văn là tuyệt đối tránh vì lộ CSDL là lộ hết; mã hóa đối xứng bằng một khóa chung có thể bị giải mã hàng loạt nếu lộ khóa; MD5 không muối quá nhanh, dễ bị dò và tra bảng. Vì vậy chỉ băm chậm có muối là an toàn nhất."
  },
  {
    "id": "CS12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "SQL Injection vượt đăng nhập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ứng dụng dựng truy vấn: SELECT * FROM users WHERE name='<tên>' AND pass='<mật khẩu>'. Kẻ tấn công nhập tên là admin'-- (với -- là chú thích SQL). Truy vấn thực tế sẽ có hiệu ứng gì?",
    "options": [
      "Mật khẩu của tài khoản admin bị xóa khỏi cơ sở dữ liệu ngay lập tức khi truy vấn chạy",
      "Truy vấn báo lỗi cú pháp vì dấu nháy đơn thừa nên mọi yêu cầu đăng nhập luôn bị từ chối",
      "Toàn bộ bảng users bị xóa khỏi cơ sở dữ liệu sau khi truy vấn được thực thi",
      "Phần kiểm tra mật khẩu bị biến thành chú thích nên đăng nhập được admin mà không cần mật khẩu"
    ],
    "correctIndex": 3,
    "hint": "Dấu nháy đơn đóng chuỗi sớm, -- biến phần còn lại thành chú thích.",
    "explanation": "Câu truy vấn sau khi nối là SELECT * FROM users WHERE name='admin'--' AND pass='...'. Dấu nháy đơn đóng chuỗi tên, còn -- bắt đầu chú thích nên điều kiện AND pass=... bị bỏ qua; truy vấn chỉ kiểm tra name='admin' và trả về tài khoản admin. Đây là lý do cần dùng prepared statement. (Với MySQL, sau -- cần có khoảng trắng.) Lệnh này không tự xóa dữ liệu."
  },
  {
    "id": "CS12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Mô hình dịch vụ SaaS",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dịch vụ email Gmail mà người dùng truy cập qua trình duyệt thuộc mô hình dịch vụ điện toán đám mây nào?",
    "options": [
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "DaaS (Disk as a Service)",
      "SaaS (Software as a Service)"
    ],
    "correctIndex": 3,
    "hint": "Người dùng chỉ sử dụng phần mềm hoàn chỉnh mà không quản lý hạ tầng.",
    "explanation": "SaaS cung cấp phần mềm hoàn chỉnh qua Internet, người dùng chỉ việc dùng (Gmail, Google Docs, Microsoft 365). PaaS cung cấp nền tảng cho lập trình viên triển khai ứng dụng (Heroku, App Engine), IaaS cung cấp máy chủ ảo/mạng/lưu trữ (AWS EC2). 'DaaS' ở đây không phải mô hình chuẩn trong ba tầng dịch vụ này."
  },
  {
    "id": "CS12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Mô hình dịch vụ IaaS",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thuê máy chủ ảo (virtual machine) như Amazon EC2 để tự cài hệ điều hành và ứng dụng là mô hình dịch vụ nào?",
    "options": [
      "FaaS",
      "IaaS",
      "PaaS",
      "SaaS"
    ],
    "correctIndex": 1,
    "hint": "Nhà cung cấp lo phần cứng và ảo hóa, bạn quản lý từ hệ điều hành trở lên.",
    "explanation": "IaaS (Infrastructure as a Service) cung cấp tài nguyên hạ tầng theo yêu cầu như máy ảo, mạng, lưu trữ (ví dụ Amazon EC2); khách hàng tự cài và quản lý hệ điều hành, bản vá, phần mềm và dữ liệu, còn nhà cung cấp lo phần cứng và lớp ảo hóa. Vì thế thuê máy ảo để tự cài hệ điều hành là IaaS. SaaS là phần mềm hoàn chỉnh dùng ngay (Gmail), PaaS cung cấp sẵn môi trường chạy ứng dụng nên không phải quản lý hệ điều hành, FaaS là chạy từng hàm theo sự kiện (serverless). Mẹo nhớ: mức độ tự quản lý giảm dần từ IaaS đến PaaS rồi SaaS."
  },
  {
    "id": "CS12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Public cloud",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đám mây công cộng (public cloud) có đặc điểm nào?",
    "options": [
      "Chỉ một tổ chức duy nhất sử dụng hạ tầng riêng do tổ chức đó quản lý",
      "Không cần kết nối Internet vì tài nguyên được đặt ngay tại máy người dùng",
      "Chỉ được dùng cho các mục đích quân sự và nghiên cứu quốc phòng",
      "Hạ tầng thuộc nhà cung cấp bên thứ ba và chia sẻ cho nhiều khách hàng qua Internet"
    ],
    "correctIndex": 3,
    "hint": "AWS, Azure, Google Cloud là ví dụ điển hình.",
    "explanation": "Public cloud do nhà cung cấp (AWS, Microsoft Azure, Google Cloud) sở hữu và vận hành, nhiều khách hàng dùng chung hạ tầng (được tách biệt logic) và trả phí theo mức sử dụng. Hạ tầng riêng cho một tổ chức là private cloud; truy cập public cloud thường qua Internet và không giới hạn trong lĩnh vực quân sự."
  },
  {
    "id": "CS12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Mô hình PaaS",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhà phát triển chỉ cần tải mã ứng dụng lên và nền tảng tự lo hệ điều hành, máy chủ web, mở rộng. Đây là mô hình nào?",
    "options": [
      "SaaS",
      "Colocation",
      "IaaS",
      "PaaS"
    ],
    "correctIndex": 3,
    "hint": "Nền tảng cung cấp môi trường chạy cho mã ứng dụng của bạn.",
    "explanation": "PaaS (ví dụ Google App Engine, Heroku, Azure App Service) cung cấp môi trường chạy sẵn: hệ điều hành, runtime, máy chủ web, mở rộng tự động; lập trình viên chỉ tập trung vào mã ứng dụng và dữ liệu. IaaS vẫn phải tự quản lý hệ điều hành, SaaS cung cấp phần mềm hoàn chỉnh, còn colocation chỉ là thuê chỗ đặt máy chủ."
  },
  {
    "id": "CS12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hybrid cloud",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đám mây lai (hybrid cloud) là gì?",
    "options": [
      "Kết hợp hạ tầng riêng (private) và đám mây công cộng, cho phép dữ liệu/ứng dụng di chuyển giữa chúng",
      "Đám mây hoàn toàn không cần kết nối mạng để người dùng có thể truy cập vào",
      "Chỉ gồm các máy chủ đặt tại một phòng máy duy nhất của chính tổ chức sử dụng chúng",
      "Dùng đồng thời hai hệ điều hành khác nhau trên cùng một máy tính vật lý duy nhất"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: dữ liệu nhạy cảm để ở private, xử lý đột biến thuê thêm public.",
    "explanation": "Đám mây lai (hybrid cloud) kết hợp hạ tầng riêng (private cloud hoặc máy chủ đặt tại tổ chức) với đám mây công cộng, cho phép dữ liệu và ứng dụng di chuyển giữa hai môi trường. Ví dụ: dữ liệu nhạy cảm lưu ở hạ tầng riêng để tuân thủ quy định, còn khi lượng truy cập tăng đột biến thì thuê thêm tài nguyên của public cloud. Chỉ gồm máy chủ đặt tại một phòng máy là mô hình on-premises; chạy hai hệ điều hành trên một máy là ảo hóa hoặc dual boot; đám mây luôn cần mạng để truy cập nên 'không cần mạng' là sai."
  },
  {
    "id": "CS12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Serverless",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm nổi bật của kiến trúc serverless (ví dụ AWS Lambda) là gì?",
    "options": [
      "Nhà phát triển phải mua trước và tự lắp đặt toàn bộ phần cứng máy chủ cần dùng",
      "Hoàn toàn không có bất kỳ máy chủ nào tồn tại, mã được chạy mà không cần phần cứng",
      "Nhà phát triển không quản lý máy chủ, mã chạy theo sự kiện và tính phí theo lượng thực thi",
      "Chỉ chạy được duy nhất một dòng lệnh cho mỗi lần triển khai ứng dụng lên đám mây"
    ],
    "correctIndex": 2,
    "hint": "Máy chủ vẫn tồn tại nhưng do nhà cung cấp quản lý.",
    "explanation": "Serverless (còn gọi FaaS - Function as a Service, ví dụ AWS Lambda) cho phép nhà phát triển chỉ viết các hàm nhỏ rồi chạy khi có sự kiện (yêu cầu HTTP, tệp tải lên...) mà không phải cấp phát hay quản lý máy chủ; nhà cung cấp tự mở rộng theo tải và tính phí theo số lần gọi và thời gian thực thi, không chạy thì không tốn phí. Tên 'serverless' chỉ có nghĩa người dùng không quản lý máy chủ, máy chủ vẫn tồn tại ở phía nhà cung cấp. Serverless không giới hạn một dòng lệnh và không đòi hỏi mua trước phần cứng."
  },
  {
    "id": "CS12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính co giãn (elasticity)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tính co giãn (elasticity) của điện toán đám mây cho phép điều gì?",
    "options": [
      "Chỉ cho phép dùng một người dùng",
      "Cố định tài nguyên suốt vòng đời hệ thống",
      "Chỉ tăng tài nguyên, không bao giờ giảm",
      "Tự động tăng hoặc giảm tài nguyên theo nhu cầu sử dụng"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: website có lượng truy cập tăng đột biến vào dịp khuyến mãi.",
    "explanation": "Tính co giãn (elasticity) là khả năng đám mây mở rộng hoặc thu hẹp tài nguyên (CPU, bộ nhớ, số máy chủ) nhanh chóng và tự động theo nhu cầu sử dụng. Ví dụ: website bán hàng có lượng truy cập tăng đột biến vào dịp khuyến mãi sẽ được tự thêm máy chủ để giữ hiệu năng, và giảm bớt khi hết cao điểm để tiết kiệm chi phí. Vì vậy tài nguyên cố định suốt vòng đời, chỉ tăng mà không giảm, hay chỉ phục vụ một người dùng đều không phải đặc điểm của tính co giãn; chúng thuộc về cách vận hành truyền thống với máy chủ tự trang bị."
  },
  {
    "id": "CS12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trách nhiệm chia sẻ trong IaaS",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Theo mô hình trách nhiệm chia sẻ (shared responsibility), với dịch vụ IaaS, khách hàng chịu trách nhiệm chính về phần nào?",
    "options": [
      "Bảo vệ vật lý trung tâm dữ liệu như cổng, khóa và camera giám sát",
      "Cung cấp điện và hệ thống làm mát cho toàn bộ trung tâm dữ liệu",
      "Bảo trì và thay thế phần cứng của các máy chủ vật lý trong phòng máy",
      "Hệ điều hành, ứng dụng, dữ liệu và cấu hình bảo mật trên máy ảo"
    ],
    "correctIndex": 3,
    "hint": "Nhà cung cấp lo từ phần cứng lên đến ảo hóa.",
    "explanation": "Mô hình trách nhiệm chia sẻ (shared responsibility) phân chia việc bảo mật giữa nhà cung cấp và khách hàng. Với IaaS, nhà cung cấp chịu trách nhiệm hạ tầng vật lý (bảo vệ trung tâm dữ liệu, điện, làm mát), phần cứng máy chủ, mạng và lớp ảo hóa. Khách hàng chịu trách nhiệm hệ điều hành trên máy ảo, bản vá bảo mật, ứng dụng, dữ liệu, cấu hình tường lửa (nhóm bảo mật) và quản lý quyền truy cập. Khi chuyển sang PaaS và SaaS thì phần nhà cung cấp quản lý tăng dần, nhưng dữ liệu và việc phân quyền người dùng luôn là trách nhiệm của khách hàng."
  },
  {
    "id": "CS12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Chuyển chi phí từ CapEx sang OpEx",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc chuyển hệ thống từ máy chủ tự mua sang đám mây thường làm thay đổi cơ cấu chi phí như thế nào?",
    "options": [
      "Từ chi phí vận hành theo mức dùng (OpEx) sang chi phí đầu tư mua cố định (CapEx)",
      "Chi phí của đám mây luôn luôn cao hơn trong mọi trường hợp sử dụng",
      "Từ chi phí đầu tư ban đầu lớn (CapEx) sang chi phí vận hành trả theo mức dùng (OpEx)",
      "Không còn phát sinh bất kỳ khoản chi phí nào cho hạ tầng công nghệ thông tin"
    ],
    "correctIndex": 2,
    "hint": "Mô hình pay-as-you-go.",
    "explanation": "Máy chủ tự trang bị cần vốn đầu tư ban đầu lớn (CapEx) cho phần cứng, phòng máy. Đám mây tính phí theo mức dùng (pay-as-you-go) nên trở thành chi phí vận hành (OpEx), giảm rào cản ban đầu và dễ điều chỉnh. Tuy nhiên chi phí không tự nhiên bằng 0, và với tải ổn định lâu dài, đôi khi tự trang bị lại rẻ hơn."
  },
  {
    "id": "CS12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tính chi phí đám mây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một máy ảo giá 0,05 USD mỗi giờ chạy liên tục 24 giờ mỗi ngày trong 30 ngày. Chi phí tháng là:",
    "options": [
      "36 USD",
      "1,2 USD",
      "3,6 USD",
      "60 USD"
    ],
    "correctIndex": 0,
    "hint": "Số giờ = 24 × 30; nhân với đơn giá giờ.",
    "explanation": "Số giờ chạy = 24 × 30 = 720 giờ. Chi phí = 720 × 0,05 = 36 USD. 1,2 USD là chi phí một ngày (24 × 0,05); 3,6 USD sai một bậc thập phân; 60 USD không khớp phép tính nào ở đây. Mẹo kiểm tra: tính theo ngày trước (24 × 0,05 = 1,2 USD/ngày) rồi nhân 30 ngày được 36 USD; nếu tắt máy ảo ban đêm thì chỉ trả theo số giờ thực chạy, đó là lợi thế của mô hình trả theo mức dùng."
  },
  {
    "id": "CS12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Bước đầu tiên của DHCP",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thông điệp đầu tiên máy trạm gửi trong quá trình xin cấp địa chỉ IP bằng DHCP là:",
    "options": [
      "DHCP Acknowledge",
      "DHCP Offer",
      "DHCP Discover",
      "DHCP Request"
    ],
    "correctIndex": 2,
    "hint": "Máy trạm chưa có IP nên phải quảng bá tìm máy chủ DHCP.",
    "explanation": "Quy trình DORA: máy trạm gửi DHCP Discover (broadcast) → máy chủ trả DHCP Offer → máy trạm gửi DHCP Request → máy chủ gửi DHCP Acknowledge. Bước đầu tiên luôn là Discover do máy trạm chưa biết có máy chủ DHCP nào. Mẹo ghi nhớ: Discover và Request là máy trạm nói, Offer và Acknowledge là máy chủ trả lời; ở bước Discover máy trạm chưa có IP nên gói tin gửi broadcast tới 255.255.255.255 từ địa chỉ nguồn 0.0.0.0."
  },
  {
    "id": "CS12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Loại bỏ giá trị trùng trong SQL",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu lệnh nào liệt kê danh sách các lớp khác nhau từ bảng HOCSINH(MaHS, HoTen, Lop)?",
    "options": [
      "SELECT Lop FROM HOCSINH GROUP;",
      "SELECT COUNT(Lop) FROM HOCSINH;",
      "SELECT UNIQUE ALL Lop FROM HOCSINH;",
      "SELECT DISTINCT Lop FROM HOCSINH;"
    ],
    "correctIndex": 3,
    "hint": "Có từ khóa loại bỏ các dòng trùng nhau.",
    "explanation": "DISTINCT loại bỏ các giá trị trùng lặp trong kết quả; cũng có thể dùng GROUP BY Lop để có hiệu quả tương tự. 'UNIQUE ALL' không phải cú pháp SELECT, 'GROUP' thiếu BY, còn COUNT(Lop) chỉ trả về một số đếm chứ không liệt kê lớp. Ví dụ kết quả: với Lop gồm 12A1, 12A2, 12A1 thì SELECT DISTINCT Lop trả về hai dòng 12A1 và 12A2; cách tương đương là SELECT Lop FROM HOCSINH GROUP BY Lop;."
  },
  {
    "id": "CS12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giao thức ARP",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giao thức ARP có nhiệm vụ gì trong mạng LAN?",
    "options": [
      "Phân giải địa chỉ IP thành địa chỉ MAC",
      "Cấp phát địa chỉ IP tự động",
      "Phân giải tên miền thành địa chỉ IP",
      "Mã hóa dữ liệu truyền"
    ],
    "correctIndex": 0,
    "hint": "Máy cần MAC của đích để tạo frame trong cùng mạng.",
    "explanation": "ARP (Address Resolution Protocol) gửi broadcast ARP Request hỏi 'ai có địa chỉ IP này?'; máy sở hữu trả lời bằng MAC của mình. Kết quả được lưu trong bảng ARP (xem bằng arp -a). Phân giải tên là DNS, cấp IP là DHCP, mã hóa là việc của TLS/IPsec. Ví dụ thực hành: lệnh arp -a hiển thị các cặp như 192.168.1.1 ↔ aa-bb-cc-dd-ee-ff; ARP chỉ hoạt động trong cùng mạng LAN, nên máy muốn gửi ra Internet sẽ hỏi ARP địa chỉ MAC của default gateway."
  },
  {
    "id": "CS12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số host của mạng /29",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạng 192.168.50.0/29 có bao nhiêu địa chỉ host hợp lệ?",
    "options": [
      "2",
      "8",
      "14",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Số bit host = 32 − 29 = 3.",
    "explanation": "/29 còn 3 bit host nên có 2³ = 8 địa chỉ, trừ địa chỉ mạng và broadcast còn 8 − 2 = 6 host hợp lệ. Giá trị 8 quên trừ 2; 14 là của /28; 2 là của /30. Ví dụ chi tiết: mạng 192.168.50.0/29 có địa chỉ mạng .0, host hợp lệ từ .1 đến .6 và broadcast .7; block size = 8 nên mạng kế tiếp là 192.168.50.8/29. Dạng bài này rất thường gặp khi chia mạng cho kết nối nhỏ."
  },
  {
    "id": "CS12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Tính địa chỉ broadcast",
    "category": "exam",
    "difficulty": "medium",
    "question": "Địa chỉ broadcast của mạng chứa máy 192.168.20.100/26 là:",
    "options": [
      "192.168.20.255",
      "192.168.20.63",
      "192.168.20.127",
      "192.168.20.128"
    ],
    "correctIndex": 2,
    "hint": "/26 có block size 64 ở octet cuối: các mạng .0, .64, .128, .192.",
    "explanation": "Mask /26 = 255.255.255.192 nên block size ở octet cuối là 256 − 192 = 64, các mạng con là .0, .64, .128, .192. Địa chỉ 100 nằm trong khối 64-127 nên địa chỉ mạng là 192.168.20.64 và broadcast là 192.168.20.127 (64 + 64 − 1); host hợp lệ từ .65 đến .126. Giá trị .128 là địa chỉ mạng của khối kế tiếp; .63 là broadcast của khối trước (0-63); .255 là broadcast của khối .192/26. Mẹo: broadcast = địa chỉ mạng kế tiếp trừ 1, và mạng kế tiếp = bội số tiếp theo của block size."
  },
  {
    "id": "CS12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Ý nghĩa truy vấn GROUP BY HAVING",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu lệnh SELECT MaLop, COUNT(*) FROM HOCSINH GROUP BY MaLop HAVING COUNT(*) > 30; trả về thông tin gì?",
    "options": [
      "Các lớp có đúng 30 học sinh",
      "Tổng số học sinh của toàn trường",
      "Tất cả học sinh có mã lớp lớn hơn 30",
      "Các lớp có hơn 30 học sinh kèm sĩ số"
    ],
    "correctIndex": 3,
    "hint": "HAVING lọc sau khi nhóm theo MaLop.",
    "explanation": "Truy vấn nhóm học sinh theo lớp, đếm sĩ số mỗi lớp rồi HAVING chỉ giữ các nhóm có sĩ số lớn hơn 30. Kết quả là danh sách (MaLop, sĩ số) của các lớp đông hơn 30 học sinh. COUNT(*) > 30 là điều kiện trên nhóm, không phải so sánh trên mã lớp. Ví dụ kết quả: nếu lớp 12A1 có 45 học sinh, 12A2 có 28 học sinh thì chỉ dòng (12A1, 45) được trả về; thay bằng WHERE không dùng được COUNT(*) vì lọc nhóm phải đặt ở HAVING."
  },
  {
    "id": "CS12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Telnet và SSH",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quản trị viên muốn chặn giao thức đăng nhập từ xa không mã hóa trên tường lửa. Cổng nào cần chặn và giao thức an toàn thay thế là gì?",
    "options": [
      "Chặn cổng 80; dùng cổng 443 (HTTPS)",
      "Chặn cổng 23 (Telnet); dùng SSH cổng 22",
      "Chặn cổng 53; dùng cổng 25",
      "Chặn cổng 22 (SSH); dùng Telnet cổng 23"
    ],
    "correctIndex": 1,
    "hint": "Telnet truyền cả mật khẩu dưới dạng văn bản thuần.",
    "explanation": "Telnet (TCP cổng 23) là giao thức đăng nhập từ xa truyền mọi dữ liệu, kể cả tên đăng nhập và mật khẩu, dưới dạng văn bản thuần không mã hóa nên kẻ nghe lén trên đường truyền đọc được ngay. SSH (TCP cổng 22) mã hóa toàn bộ phiên làm việc và xác thực máy chủ, nên là giải pháp thay thế an toàn: chặn cổng 23 và cho phép cổng 22. Chặn cổng 22 để dùng Telnet là làm ngược lại; cổng 80/443 là HTTP/HTTPS (web) còn 53/25 là DNS/SMTP, đều không phải đăng nhập từ xa."
  },
  {
    "id": "CS12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Chọn prefix theo số host",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một chi nhánh cần ít nhất 500 địa chỉ host trong cùng một mạng con. Prefix nhỏ gọn nhất đáp ứng được là:",
    "options": [
      "/22",
      "/24",
      "/23",
      "/25"
    ],
    "correctIndex": 2,
    "hint": "Tìm n nhỏ nhất sao cho 2ⁿ − 2 ≥ 500.",
    "explanation": "Cần 2ⁿ − 2 ≥ 500: n = 8 cho 254 (thiếu), n = 9 cho 510 (đủ). Do đó cần 9 bit host, prefix = 32 − 9 = /23. /24 chỉ có 254 host, /25 chỉ 126 host, còn /22 có 1022 host (dư, không tiết kiệm nhất). Mẹo kiểm tra: /23 gộp hai mạng /24 liên tiếp nên có 512 địa chỉ, trừ 2 còn 510 host hợp lệ, đủ cho 500 máy với phần dự phòng nhỏ; mask tương ứng là 255.255.254.0."
  },
  {
    "id": "CS12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "LEFT JOIN với SUM",
    "category": "exam",
    "difficulty": "hard",
    "question": "KHACH(MaK, Ten): (1,An), (2,Binh), (3,Chi); DON(MaD, MaK, Tien): (1,1,100), (2,1,200), (3,2,50). Câu lệnh SELECT k.Ten, SUM(d.Tien) AS Tong FROM KHACH k LEFT JOIN DON d ON k.MaK = d.MaK GROUP BY k.Ten; cho kết quả nào?",
    "options": [
      "An 350; Binh 50; Chi NULL",
      "An 300; Binh 50; Chi NULL",
      "An 100; Binh 50; Chi 0",
      "An 300; Binh 50 (không có Chi)"
    ],
    "correctIndex": 1,
    "hint": "LEFT JOIN giữ cả khách chưa có đơn; SUM của nhóm toàn NULL là NULL.",
    "explanation": "LEFT JOIN giữ cả 3 khách. An có hai đơn (100 + 200 = 300), Binh có một đơn (50), Chi không có đơn nên d.Tien là NULL, SUM của nhóm toàn NULL trả về NULL (không phải 0). Nếu dùng INNER JOIN thì Chi không xuất hiện; An 100 hoặc 350 là phép cộng sai. Mẹo nhận biết lỗi thường gặp: SUM trên nhóm toàn NULL luôn là NULL; muốn hiển thị 0 cho khách chưa mua thì viết COALESCE(SUM(d.Tien), 0), còn nếu đổi LEFT JOIN thành INNER JOIN thì khách Chi sẽ biến mất khỏi kết quả."
  },
  {
    "id": "CS12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "NAT và địa chỉ nguồn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Máy 192.168.1.10 trong mạng nội bộ truy cập máy chủ 8.8.8.8 qua router có NAT overload (PAT) với IP công cộng 203.0.113.5. Địa chỉ IP nguồn của gói tin khi tới 8.8.8.8 là gì?",
    "options": [
      "192.168.1.10 (địa chỉ riêng ban đầu của máy trong mạng nội bộ)",
      "203.0.113.5 (IP công cộng của router, kèm số cổng nguồn do router gán)",
      "127.0.0.1 (địa chỉ loopback chỉ dùng trong chính máy đó)",
      "8.8.8.8 (địa chỉ của máy chủ đích mà gói tin đang gửi tới)"
    ],
    "correctIndex": 1,
    "hint": "Địa chỉ riêng không định tuyến được trên Internet.",
    "explanation": "NAT overload (PAT) trên router thay địa chỉ IP nguồn riêng 192.168.1.10 bằng IP công cộng 203.0.113.5 của router và gán một cổng nguồn riêng cho từng phiên, ghi vào bảng NAT; khi gói phản hồi từ 8.8.8.8 trở về, router tra bảng để dịch ngược về 192.168.1.10. Do đó IP nguồn khi tới 8.8.8.8 là 203.0.113.5. Địa chỉ 192.168.1.10 là địa chỉ riêng không định tuyến được trên Internet nên không xuất hiện ở đó; 8.8.8.8 là địa chỉ đích chứ không phải nguồn; 127.0.0.1 là loopback chỉ dùng trong máy."
  },
  {
    "id": "CS12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thẻ tiêu đề HTML",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thẻ nào tạo tiêu đề cấp cao nhất (lớn nhất) trong HTML?",
    "options": [
      "<title>",
      "<h6>",
      "<head>",
      "<h1>"
    ],
    "correctIndex": 3,
    "hint": "Các thẻ tiêu đề đánh số từ 1 đến 6.",
    "explanation": "<h1> là tiêu đề cấp cao nhất, <h6> là thấp nhất. <head> chứa siêu dữ liệu của trang; <title> đặt tiêu đề hiển thị trên tab trình duyệt chứ không hiển thị trong nội dung trang. Ví dụ: <h1>Điểm thi</h1> nên xuất hiện một lần mỗi trang để mô tả nội dung chính, các mục con dùng <h2>, <h3>; kích thước chữ chỉ là mặc định của trình duyệt và có thể đổi bằng CSS."
  },
  {
    "id": "CS12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Phương thức DELETE",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong REST API, phương thức HTTP nào dùng để xóa một tài nguyên (ví dụ DELETE /students/5)?",
    "options": [
      "GET",
      "POST",
      "DELETE",
      "PATCH"
    ],
    "correctIndex": 2,
    "hint": "Tên phương thức trùng với hành động.",
    "explanation": "DELETE yêu cầu máy chủ xóa tài nguyên được chỉ định trong URL; thành công thường trả 200 hoặc 204. GET để đọc, POST để tạo, PATCH để cập nhật một phần. Ví dụ: DELETE /students/5 xóa học sinh mã 5, thành công trả 204 No Content (không có nội dung) hoặc 200; gọi lại lần hai thường trả 404 vì đã xóa, nhưng trạng thái cuối của máy chủ vẫn giống nhau nên DELETE là idempotent."
  },
  {
    "id": "CS12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán hồi quy",
    "category": "exam",
    "difficulty": "easy",
    "question": "Bài toán nào sau đây là bài toán hồi quy?",
    "options": [
      "Dự đoán nhiệt độ trung bình ngày mai",
      "Phân loại ảnh thành mèo hoặc chó",
      "Phát hiện email thư rác",
      "Gán nhãn cảm xúc tích cực/tiêu cực cho bình luận"
    ],
    "correctIndex": 0,
    "hint": "Đầu ra là một giá trị số liên tục.",
    "explanation": "Hồi quy dự đoán đại lượng số liên tục như nhiệt độ. Ba bài toán còn lại có đầu ra là nhãn rời rạc (mèo/chó, spam/không spam, tích cực/tiêu cực) nên là bài toán phân loại. Mẹo nhận biết nhanh: nếu đầu ra có thể là một số lẻ bất kỳ như 27,5 độ C thì là hồi quy; nếu đầu ra chỉ thuộc một danh sách nhãn như mèo hoặc chó, spam hoặc không spam, tích cực hoặc tiêu cực thì là phân loại."
  },
  {
    "id": "CS12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Toán tử spread và Math.max",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với const a = [5, 3, 8]; biểu thức Math.max(...a) trả về:",
    "options": [
      "3",
      "NaN",
      "8",
      "[5, 3, 8]"
    ],
    "correctIndex": 2,
    "hint": "Toán tử ... trải mảng thành các đối số riêng lẻ.",
    "explanation": "Toán tử spread (...) khai triển mảng thành từng đối số, nên Math.max(...a) tương đương Math.max(5, 3, 8) = 8. Nếu gọi Math.max(a) với cả mảng làm một đối số thì kết quả là NaN. Giá trị nhỏ nhất 3 sẽ có khi dùng Math.min. Ví dụ liên quan: Math.min(...a) cho 3; const [max] = [...a].sort((x, y) => y - x) cũng lấy được 8 nhưng chậm hơn; toán tử spread còn dùng để sao chép mảng nhanh như const b = [...a]."
  },
  {
    "id": "CS12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ẩn phần tử bằng CSS",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự khác biệt giữa display: none và visibility: hidden trong CSS là gì?",
    "options": [
      "Cả hai đều xóa phần tử khỏi DOM",
      "display: none ẩn và loại phần tử khỏi bố cục; visibility: hidden ẩn nhưng vẫn chiếm chỗ",
      "display: none vẫn chiếm chỗ; visibility: hidden không chiếm chỗ",
      "Hai thuộc tính hoàn toàn giống nhau"
    ],
    "correctIndex": 1,
    "hint": "Một thuộc tính giữ lại khoảng trống, thuộc tính kia thì không.",
    "explanation": "display: none khiến phần tử không được vẽ và không chiếm không gian, các phần tử khác dồn vào vị trí đó. visibility: hidden làm phần tử vô hình nhưng vẫn giữ chỗ trong bố cục. Cả hai chỉ ẩn khi hiển thị, không xóa phần tử khỏi DOM. Ví dụ chọn dùng: display: none cho menu thu gọn trên điện thoại (phần còn lại dồn lên), còn visibility: hidden cho một ô nội dung tạm ẩn mà vẫn muốn giữ nguyên bố cục để các phần tử xung quanh không dịch chuyển."
  },
  {
    "id": "CS12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Học không giám sát phân nhóm khách hàng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cửa hàng có dữ liệu mua sắm của khách hàng nhưng chưa gán nhãn và muốn chia khách thành 3 nhóm có hành vi tương tự. Kỹ thuật phù hợp là:",
    "options": [
      "K-Means với K = 3",
      "Hồi quy tuyến tính",
      "KNN có giám sát",
      "Cây quyết định có nhãn"
    ],
    "correctIndex": 0,
    "hint": "Không có nhãn thì không thể dùng học có giám sát.",
    "explanation": "Dữ liệu không nhãn và mục tiêu chia nhóm là bài toán phân cụm, K-Means với K = 3 chia khách hàng thành 3 cụm có đặc điểm gần nhau. Hồi quy tuyến tính, KNN phân loại và cây quyết định đều là học có giám sát cần nhãn huấn luyện. Lưu ý chọn K: K = 3 do cửa hàng yêu cầu 3 nhóm; trong thực tế có thể thử nhiều K rồi dùng phương pháp khuỷu tay (elbow) hoặc hệ số silhouette để chọn K phù hợp, vì thuật toán không tự biết số cụm."
  },
  {
    "id": "CS12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ép kiểu trong JavaScript",
    "category": "exam",
    "difficulty": "medium",
    "question": "Kết quả của hai biểu thức Number('12') + 3 và '12' + 3 lần lượt là:",
    "options": [
      "15 và '123'",
      "'15' và '15'",
      "'123' và 15",
      "15 và 15"
    ],
    "correctIndex": 0,
    "hint": "Number() chuyển chuỗi thành số; phép + với chuỗi sẽ nối chuỗi.",
    "explanation": "Number('12') cho số 12 nên 12 + 3 = 15. Còn '12' + 3 có một vế là chuỗi nên 3 được ép thành chuỗi và nối thành '123'. Điều này thường gây lỗi khi lấy giá trị từ ô nhập (luôn là chuỗi) mà không chuyển sang số. Ví dụ thực hành: const tuoi = document.getElementById('tuoi').value; luôn là chuỗi, nên tuoi + 1 với '17' cho '171'; phải viết Number(tuoi) + 1 hoặc parseInt(tuoi) + 1 để được 18."
  },
  {
    "id": "CS12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Recall từ TP, FP, FN",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một bộ phân loại nhị phân có TP = 30, FP = 20, FN = 10. Độ bao phủ (recall) là:",
    "options": [
      "0,75",
      "0,67",
      "0,50",
      "0,60"
    ],
    "correctIndex": 0,
    "hint": "Recall = TP / (TP + FN).",
    "explanation": "Recall = TP / (TP + FN) = 30 / (30 + 10) = 30 / 40 = 0,75. Giá trị 0,60 là precision = 30 / (30 + 20); 0,50 là tỉ lệ TP / (TP + FP + FN) sai; 0,67 là kết quả của việc chia 30 cho (30 + 15) không đúng công thức. Mẹo kiểm tra: số mẫu thực sự dương là TP + FN = 30 + 10 = 40, mô hình bắt được 30 nên recall = 0,75; FP = 20 không tham gia công thức recall mà chỉ ảnh hưởng đến precision."
  },
  {
    "id": "CS12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Closure trong JavaScript",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đoạn mã function counter() { let c = 0; return () => ++c; } const f = counter(); f(); f(); console.log(f()); in ra:",
    "options": [
      "3",
      "1",
      "undefined",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Biến c được hàm trả về ghi nhớ (closure) và tăng dần sau mỗi lần gọi.",
    "explanation": "Hàm trả về một arrow function giữ tham chiếu đến biến c của counter (closure). Mỗi lần gọi f() thực hiện ++c: lần 1 cho 1, lần 2 cho 2, lần 3 cho 3, nên console.log(f()) in 3. Nếu gọi counter() mỗi lần thì mỗi hàm có biến c riêng bắt đầu từ 0. Ví dụ mở rộng: const g = counter(); thì g có biến c riêng độc lập, nên g() sẽ bắt đầu lại từ 1; closure thường dùng để tạo biến riêng tư mà bên ngoài không thể sửa trực tiếp."
  },
  {
    "id": "CS12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Một bước lặp của K-Means",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho các điểm một chiều 1, 2, 10, 11 và hai tâm cụm khởi tạo 1 và 11. Sau một vòng gán điểm và cập nhật tâm, hai tâm mới là:",
    "options": [
      "1 và 11",
      "5,5 và 5,5",
      "2 và 10",
      "1,5 và 10,5"
    ],
    "correctIndex": 3,
    "hint": "Gán mỗi điểm cho tâm gần nhất rồi tính trung bình từng cụm.",
    "explanation": "K-Means lặp hai bước. Bước gán: mỗi điểm thuộc về tâm gần nhất; điểm 1 và 2 gần tâm 1 hơn (cụm A), điểm 10 và 11 gần tâm 11 hơn (cụm B). Bước cập nhật: tâm mới là trung bình các điểm trong cụm: A = (1 + 2) / 2 = 1,5 và B = (10 + 11) / 2 = 10,5. Hai tâm 1 và 11 chính là tâm cũ trước khi cập nhật; 5,5 là trung bình của cả bốn điểm (không chia cụm); 2 và 10 chỉ là các điểm dữ liệu chứ không phải trung bình của cụm. Vòng sau gán lại không đổi nên thuật toán hội tụ."
  },
  {
    "id": "CS12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Số tầng của mô hình TCP/IP",
    "category": "exam",
    "difficulty": "easy",
    "question": "Mô hình TCP/IP gồm bao nhiêu tầng và tên các tầng theo thứ tự từ trên xuống là gì?",
    "options": [
      "5 tầng: Application, Session, Transport, Network, Physical",
      "7 tầng: Application, Presentation, Session, Transport, Network, Data Link, Physical",
      "4 tầng: Application, Transport, Internet, Network Access",
      "3 tầng: Application, Network, Physical"
    ],
    "correctIndex": 2,
    "hint": "TCP/IP gộp ba tầng trên của OSI và hai tầng dưới của OSI.",
    "explanation": "Mô hình TCP/IP có 4 tầng, từ trên xuống: Application (gộp ba tầng Application, Presentation, Session của OSI), Transport (TCP/UDP), Internet (tương ứng tầng Network, chứa IP, ICMP) và Network Access (gộp Data Link và Physical). Mô hình 7 tầng liệt kê đủ Presentation, Session, Data Link, Physical chính là mô hình OSI; mô hình 3 tầng và 5 tầng nêu trong các lựa chọn còn lại không phải mô hình chuẩn nào (5 tầng chỉ là mô hình lai dùng khi giảng dạy và có tên các tầng khác). Mẹo nhớ: TCP/IP = 4 tầng, OSI = 7 tầng."
  },
  {
    "id": "CS12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thứ tự sắp xếp mặc định của ORDER BY",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nếu viết SELECT HoTen, Diem FROM HOCSINH ORDER BY Diem; (không ghi ASC hoặc DESC) thì kết quả được sắp xếp thế nào?",
    "options": [
      "Ngẫu nhiên",
      "Giảm dần theo Diem",
      "Theo thứ tự của cột HoTen",
      "Tăng dần theo Diem"
    ],
    "correctIndex": 3,
    "hint": "Một trong hai từ khóa là giá trị mặc định.",
    "explanation": "Mặc định ORDER BY sắp xếp tăng dần (ASC): điểm thấp đứng trước, điểm cao đứng sau. Muốn giảm dần phải ghi rõ DESC. Kết quả không ngẫu nhiên và không phụ thuộc cột HoTen vì không được chỉ định trong ORDER BY. Ví dụ kết quả: với điểm 8, 3, 4, 9, 5 lệnh ORDER BY Diem cho thứ tự 3, 4, 5, 8, 9; muốn lấy điểm cao nhất lên đầu phải viết ORDER BY Diem DESC; nhiều cột sắp xếp phân tách bằng dấu phẩy."
  },
  {
    "id": "CS12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tinh thần của Agile",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tuyên ngôn Agile đề cao điều nào sau đây?",
    "options": [
      "Phản hồi với thay đổi hơn là bám theo kế hoạch cố định",
      "Quy trình và công cụ hơn con người và tương tác",
      "Tài liệu đầy đủ hơn phần mềm chạy được",
      "Đàm phán hợp đồng hơn cộng tác với khách hàng"
    ],
    "correctIndex": 0,
    "hint": "Agile đặt giá trị vế đầu cao hơn vế sau trong mỗi cặp so sánh.",
    "explanation": "Tuyên ngôn Agile nêu bốn giá trị, mỗi giá trị so sánh vế được đề cao hơn với vế còn có giá trị nhưng ít được đề cao hơn: cá nhân và tương tác hơn quy trình và công cụ; phần mềm chạy được hơn tài liệu đầy đủ; cộng tác với khách hàng hơn đàm phán hợp đồng; phản hồi với thay đổi hơn bám theo kế hoạch. Do đó chỉ phát biểu 'phản hồi với thay đổi hơn là bám theo kế hoạch cố định' đúng. Ba phát biểu còn lại đều đảo ngược thứ tự ưu tiên, giống tư duy của các mô hình truyền thống như Waterfall."
  },
  {
    "id": "CS12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Rút gọn địa chỉ IPv6 bằng ::",
    "category": "exam",
    "difficulty": "medium",
    "question": "Địa chỉ IPv6 2001:db8::1 có ký hiệu '::' thay thế bao nhiêu nhóm 16 bit bằng 0?",
    "options": [
      "7 nhóm",
      "5 nhóm",
      "6 nhóm",
      "4 nhóm"
    ],
    "correctIndex": 1,
    "hint": "Địa chỉ đầy đủ có 8 nhóm; đã có 3 nhóm được viết tường minh.",
    "explanation": "Địa chỉ đầy đủ gồm 8 nhóm. 2001:db8::1 viết tường minh 3 nhóm (2001, db8 và 1), còn lại 8 − 3 = 5 nhóm toàn 0 được thay bằng '::'. Dạng đầy đủ là 2001:0db8:0000:0000:0000:0000:0000:0001. Mẹo giải: viết đầy đủ 8 nhóm 2001:0db8:0000:0000:0000:0000:0000:0001, đếm các nhóm 0000 liên tiếp (5 nhóm) rồi thay bằng '::'; ký hiệu này chỉ được dùng một lần để tránh nhập nhằng."
  },
  {
    "id": "CS12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "DELETE có điều kiện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bảng HOCSINH có 5 học sinh với điểm lần lượt 8, 3, 4, 9, 5. Sau khi thực thi DELETE FROM HOCSINH WHERE Diem < 5; bảng còn lại bao nhiêu dòng?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Chỉ xóa các dòng có điểm nhỏ hơn 5 (không bao gồm 5).",
    "explanation": "Điều kiện Diem < 5 nghĩa là nhỏ hơn hẳn 5, nên điểm 5 không bị xóa. Các điểm thỏa là 3 và 4, tức 2 dòng bị xóa; số dòng còn lại là 5 − 2 = 3 (các điểm 8, 9 và 5). Con số 2 là số dòng bị xóa chứ không phải số dòng còn lại, đáp số 4 và 5 là khi bỏ sót điều kiện hoặc không xóa gì. Mẹo kiểm tra: liệt kê từng dòng (8 giữ, 3 xóa, 4 xóa, 9 giữ, 5 giữ) rồi đếm; để tránh xóa lầm có thể chạy trước SELECT COUNT(*) FROM HOCSINH WHERE Diem < 5; kết quả 2 cho biết đúng số dòng sắp bị xóa."
  },
  {
    "id": "CS12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Mã trạng thái HTTP 400",
    "category": "exam",
    "difficulty": "medium",
    "question": "Client gửi yêu cầu POST /students với nội dung JSON sai cú pháp (thiếu dấu đóng ngoặc). Máy chủ nên trả về mã trạng thái nào?",
    "options": [
      "200 OK",
      "400 Bad Request",
      "500 Internal Server Error",
      "404 Not Found"
    ],
    "correctIndex": 1,
    "hint": "Lỗi nằm ở yêu cầu của client chứ không phải ở máy chủ.",
    "explanation": "Yêu cầu có dữ liệu sai định dạng là lỗi phía client nên phù hợp với 400 Bad Request (nhóm 4xx). 404 dùng khi không tìm thấy tài nguyên, 500 dùng khi máy chủ gặp lỗi không mong đợi khi xử lý yêu cầu hợp lệ, và 200 chỉ khi xử lý thành công. Mẹo phân biệt: 400 là yêu cầu sai cú pháp hoặc dữ liệu không hợp lệ, 401 chưa xác thực, 403 không đủ quyền, 404 không tìm thấy tài nguyên, 422 dữ liệu đúng cú pháp nhưng sai nghiệp vụ; 5xx chỉ dùng khi lỗi do máy chủ."
  },
  {
    "id": "CS12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quá khớp và cách khắc phục",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mô hình học máy có độ chính xác 99% trên tập huấn luyện nhưng chỉ 70% trên tập kiểm tra. Biện pháp nào sau đây giúp giảm hiện tượng này?",
    "options": [
      "Tăng số lượng tham số của mô hình lên gấp nhiều lần",
      "Chỉ đánh giá mô hình trên tập huấn luyện",
      "Dùng tập kiểm tra để huấn luyện thêm",
      "Thêm dữ liệu huấn luyện hoặc dùng regularization/dropout"
    ],
    "correctIndex": 3,
    "hint": "Cần làm mô hình bớt ghi nhớ nhiễu và khái quát hóa tốt hơn.",
    "explanation": "Chênh lệch lớn giữa tập huấn luyện và tập kiểm tra là dấu hiệu quá khớp. Cách khắc phục: thêm dữ liệu, giảm độ phức tạp mô hình, dùng regularization, dropout, early stopping. Tăng thêm tham số làm quá khớp nặng hơn; chỉ đánh giá trên tập huấn luyện che giấu vấn đề; dùng tập kiểm tra để huấn luyện làm mất tính khách quan khi đánh giá."
  },
  {
    "id": "CS12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Tính địa chỉ broadcast với /21",
    "category": "exam",
    "difficulty": "hard",
    "question": "Địa chỉ broadcast của mạng chứa máy 172.16.10.5/21 là:",
    "options": [
      "172.16.16.255",
      "172.16.10.255",
      "172.16.15.255",
      "172.16.8.255"
    ],
    "correctIndex": 2,
    "hint": "/21 có mask 255.255.248.0, block size ở octet thứ 3 là 256 − 248 = 8.",
    "explanation": "/21 → mask 255.255.248.0, bước nhảy ở octet thứ 3 là 8: các mạng 0, 8, 16... Giá trị 10 nằm trong khoảng 8-15 nên network = 172.16.8.0 và broadcast = 172.16.15.255 (octet 3 lớn nhất của mạng và octet 4 toàn 1). 172.16.10.255 và 172.16.8.255 không phải địa chỉ cuối của mạng; 172.16.16.255 thuộc mạng kế tiếp."
  },
  {
    "id": "CS12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Truy vấn nhóm với HAVING",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bảng DON(Ten, Tien): (A,10), (A,20), (B,5), (C,15), (C,25), (C,30). Kết quả của SELECT Ten, SUM(Tien) FROM DON GROUP BY Ten HAVING COUNT(*) >= 2; là:",
    "options": [
      "A 30; C 70",
      "A 30; C 15",
      "C 70",
      "A 30; B 5; C 70"
    ],
    "correctIndex": 0,
    "hint": "Chỉ giữ nhóm có ít nhất 2 dòng, sau đó tính tổng từng nhóm.",
    "explanation": "Nhóm theo Ten: A có 2 dòng (10 + 20 = 30), B có 1 dòng (5), C có 3 dòng (15 + 25 + 30 = 70). Điều kiện HAVING COUNT(*) >= 2 giữ nhóm có ít nhất hai dòng nên loại B, kết quả gồm (A, 30) và (C, 70). Kết quả có thêm B là do bỏ qua HAVING; kết quả chỉ có C là do hiểu điều kiện thành >= 3; kết quả (C, 15) là tính sai tổng (15 chỉ là một dòng của C). Mẹo: HAVING lọc nhóm sau khi tính COUNT, còn hàm SUM tính cho mọi dòng trong nhóm được giữ lại."
  },
  {
    "id": "CS12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Stored XSS",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một diễn đàn lưu bình luận người dùng vào CSDL và hiển thị lại cho mọi người xem mà không mã hóa HTML. Kẻ tấn công đăng bình luận chứa thẻ script. Đây là loại tấn công nào?",
    "options": [
      "Stored XSS (XSS lưu trữ trên máy chủ)",
      "SQL Injection (chèn câu lệnh SQL)",
      "CSRF (giả mạo yêu cầu liên trang)",
      "DDoS (tấn công từ chối dịch vụ)"
    ],
    "correctIndex": 0,
    "hint": "Mã độc được lưu lại trên máy chủ và chạy trên trình duyệt người xem.",
    "explanation": "Mã script nằm trong bình luận được lưu trên máy chủ, mỗi lần người khác mở trang thì mã chạy trên trình duyệt của họ (có thể đánh cắp cookie): đó là Stored XSS. SQL Injection nhắm vào câu lệnh SQL, CSRF lợi dụng phiên đăng nhập gửi yêu cầu ngoài ý muốn, DDoS làm quá tải dịch vụ. Cách phòng: mã hóa đầu ra (escape), CSP và lọc đầu vào."
  },
  {
    "id": "CS12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng nhớ nhanh số cổng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong bảng nhớ nhanh các cổng thông dụng, giao thức SMTP gửi thư điện tử mặc định dùng cổng nào?",
    "options": [
      "110",
      "143",
      "53",
      "25"
    ],
    "correctIndex": 3,
    "hint": "POP3 là 110, IMAP là 143, DNS là 53.",
    "explanation": "SMTP dùng cổng 25 (cổng 587 cho gửi thư có xác thực). POP3 là 110, IMAP là 143 và DNS là 53. Thuộc lòng bộ cổng thông dụng: FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, HTTPS 443. Mẹo ghi nhớ: nhóm thư điện tử gồm SMTP 25 (gửi), POP3 110 và IMAP 143 (nhận); khi đề thi hỏi 'cổng gửi thư' hãy nhớ 25, còn 'cổng nhận thư tải về' là 110."
  },
  {
    "id": "CS12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Thứ tự thực thi WHERE và GROUP BY",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong câu lệnh SELECT có cả WHERE và GROUP BY, mệnh đề nào được thực thi trước?",
    "options": [
      "Hai mệnh đề chạy cùng lúc",
      "GROUP BY",
      "WHERE",
      "Tùy từng hệ quản trị CSDL"
    ],
    "correctIndex": 2,
    "hint": "Dòng nào phải được lọc trước khi gom nhóm.",
    "explanation": "Thứ tự logic: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. WHERE lọc từng dòng trước khi gom nhóm, vì vậy không được dùng hàm tổng hợp trong WHERE; điều kiện trên nhóm đặt ở HAVING. Thứ tự này theo chuẩn SQL, không tùy hệ quản trị. Ví dụ: SELECT Lop, COUNT(*) FROM HOCSINH WHERE Diem >= 5 GROUP BY Lop; chỉ đếm học sinh có điểm từ 5 trở lên rồi mới gom theo lớp, khác hẳn với việc để HAVING lọc sau khi đã đếm đủ mọi học sinh."
  },
  {
    "id": "CS12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Mẹo nhớ tầng OSI",
    "category": "exam",
    "difficulty": "easy",
    "question": "Với mẹo đếm từ dưới lên Physical (1), Data Link (2), Network (3), tầng số 4 của mô hình OSI là tầng nào?",
    "options": [
      "Application",
      "Transport",
      "Session",
      "Presentation"
    ],
    "correctIndex": 1,
    "hint": "Tầng này lo TCP và UDP.",
    "explanation": "Thứ tự từ dưới lên: 1 Physical, 2 Data Link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application. Tầng 4 Transport chứa TCP/UDP và dùng số cổng. Mẹo nhớ: Please Do Not Throw Sausage Pizza Away. Ví dụ ứng dụng: khi gặp 'lỗi cổng 443 bị chặn' hãy nghĩ đến tầng 4 Transport vì cổng thuộc tầng này; còn 'địa chỉ IP' là tầng 3 và 'địa chỉ MAC' là tầng 2, nhờ đó xác định đúng tầng nhanh trong đề thi."
  },
  {
    "id": "CS12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Số host nhanh với /27",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạng con /27 có block size ở octet cuối và số host hợp lệ lần lượt là:",
    "options": [
      "32 và 30",
      "16 và 14",
      "32 và 32",
      "27 và 25"
    ],
    "correctIndex": 0,
    "hint": "256 − 224 = ?; số host = block size − 2.",
    "explanation": "/27 có mask 255.255.255.224 nên block size = 256 − 224 = 32 (các mạng .0, .32, .64...). Số host hợp lệ = 32 − 2 = 30 (trừ địa chỉ mạng và broadcast). 32 host quên trừ 2; /28 có block size 16 và 14 host. Mẹo giải nhanh: với /27 lấy 256 − 224 = 32 làm block size; ví dụ máy 10.0.0.70/27 nằm trong mạng 10.0.0.64 (vì 64 ≤ 70 < 96) với broadcast 10.0.0.95 và host hợp lệ .65 đến .94."
  },
  {
    "id": "CS12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Cạm bẫy COUNT(*) và COUNT(cột)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bảng T có cột X với 3 dòng, giá trị lần lượt 5, NULL, 7. Kết quả SELECT COUNT(*), COUNT(X) FROM T; là:",
    "options": [
      "3 và 2",
      "2 và 2",
      "3 và 3",
      "2 và 3"
    ],
    "correctIndex": 0,
    "hint": "COUNT(cột) bỏ qua NULL, COUNT(*) đếm mọi dòng.",
    "explanation": "COUNT(*) đếm tất cả các dòng nên bằng 3. COUNT(X) chỉ đếm các giá trị khác NULL (5 và 7) nên bằng 2. Đây là cạm bẫy thường gặp trong đề thi: chú ý cột có NULL hay không. Ví dụ ghi nhớ: dữ liệu 5, NULL, 7 cho COUNT(*) = 3, COUNT(X) = 2, SUM(X) = 12 và AVG(X) = 6 (chia 12 cho 2 chứ không phải cho 3); mỗi hàm tổng hợp trừ COUNT(*) đều bỏ qua giá trị NULL."
  },
  {
    "id": "CS12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Cạm bẫy == và ===",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong JavaScript, kết quả của '1' == 1 và '1' === 1 lần lượt là:",
    "options": [
      "true và true",
      "true và false",
      "false và true",
      "false và false"
    ],
    "correctIndex": 1,
    "hint": "== ép kiểu, === so sánh cả kiểu.",
    "explanation": "'1' == 1 ép chuỗi '1' thành số rồi so sánh nên là true. '1' === 1 so sánh chặt cả kiểu (chuỗi và số khác kiểu) nên là false. Trong bài thi luôn kiểm tra toán tử đang dùng là == hay ===. Ví dụ mở rộng cùng loại: 0 == '' là true nhưng 0 === '' là false; null == undefined là true nhưng null === undefined là false. Quy tắc an toàn là luôn dùng === trừ khi cố ý muốn ép kiểu."
  },
  {
    "id": "CS12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức chỉ số đánh giá",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chọn cặp công thức ĐÚNG của precision và recall (TP, FP, FN lần lượt là dương thật, dương giả, âm giả):",
    "options": [
      "Precision = TP/(TP+FN); Recall = TP/(TP+FP)",
      "Precision = TP/(FP+FN); Recall = TP/(FP+FN)",
      "Precision = (TP+FP)/TP; Recall = (TP+FN)/TP",
      "Precision = TP/(TP+FP); Recall = TP/(TP+FN)"
    ],
    "correctIndex": 3,
    "hint": "Precision chỉ xét các mẫu mô hình dự đoán là dương; recall xét các mẫu thực sự dương.",
    "explanation": "Precision = TP/(TP+FP): trong các mẫu được dự đoán dương thì bao nhiêu thực sự dương. Recall = TP/(TP+FN): trong các mẫu thực sự dương thì mô hình bắt được bao nhiêu. Phương án đảo mẫu số là lỗi hay gặp; hai phương án còn lại sai bản chất tỉ lệ. Ví dụ kiểm tra bằng số: TP = 40, FP = 10, FN = 5 cho precision = 40/50 = 0,8 và recall = 40/45 ≈ 0,89; mẹo nhớ là precision có FP (báo nhầm) ở mẫu số còn recall có FN (bỏ sót) ở mẫu số."
  },
  {
    "id": "CS12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Phân biệt XSS và CSRF",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phát biểu nào đúng khi phân biệt XSS với CSRF?",
    "options": [
      "XSS chèn mã script chạy trên trình duyệt nạn nhân; CSRF lợi dụng phiên đăng nhập để gửi yêu cầu ngoài ý muốn",
      "XSS và CSRF đều là các kiểu tấn công vật lý nhằm trực tiếp vào cáp mạng và thiết bị mạng",
      "XSS chèn câu lệnh SQL vào ô nhập để lấy dữ liệu; CSRF làm quá tải máy chủ bằng lưu lượng giả",
      "CSRF chèn mã script vào trang để chạy trên trình duyệt; XSS giả mạo yêu cầu có kèm cookie phiên"
    ],
    "correctIndex": 0,
    "hint": "Một loại thực thi mã trong trang, loại kia lợi dụng cookie phiên.",
    "explanation": "XSS (Cross-Site Scripting) cho kẻ tấn công chạy JavaScript trong ngữ cảnh trang web của nạn nhân (đánh cắp cookie, giả giao diện). CSRF (Cross-Site Request Forgery) không chạy mã trong trang mà dụ trình duyệt gửi yêu cầu kèm cookie phiên hợp lệ tới trang tin cậy. Chèn SQL là SQL Injection, làm quá tải là DoS/DDoS; hai phương án nhiễu còn lại đảo hoặc gán sai khái niệm."
  },
  {
    "id": "CS12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Địa chỉ MAC đích khi ra ngoài mạng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Máy 192.168.1.10/24 gửi gói tin tới máy chủ 8.8.8.8 ngoài Internet. Ở frame Ethernet đầu tiên rời khỏi máy, địa chỉ MAC đích là của thiết bị nào?",
    "options": [
      "Switch gần nhất nối với máy gửi",
      "Máy chủ DNS mà máy đang sử dụng",
      "Default gateway (router của mạng LAN)",
      "Máy chủ đích 8.8.8.8 ở ngoài Internet"
    ],
    "correctIndex": 2,
    "hint": "Đích không cùng mạng nên máy phải gửi tới cổng ra của mạng.",
    "explanation": "Địa chỉ đích 8.8.8.8 không thuộc mạng 192.168.1.0/24 nên máy gửi gói tin tới default gateway: dùng ARP để biết MAC của gateway và đặt làm MAC đích của frame, còn IP đích vẫn là 8.8.8.8. MAC chỉ có ý nghĩa trong từng chặng. Switch chuyển frame chứ không phải đích của frame, và máy chủ DNS không liên quan."
  },
  {
    "id": "CS12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chia 6 mạng con",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cần chia 192.168.0.0/24 thành ít nhất 6 mạng con bằng nhau. Prefix mới và số host hợp lệ mỗi mạng con là:",
    "options": [
      "/27; 32 host",
      "/28; 14 host",
      "/27; 30 host",
      "/26; 62 host"
    ],
    "correctIndex": 2,
    "hint": "Tìm số bit mượn nhỏ nhất sao cho 2ᵏ ≥ 6.",
    "explanation": "Cần số mạng con 2ᵏ ≥ 6 nên mượn k = 3 bit (2³ = 8 mạng con; k = 2 chỉ cho 4 mạng, không đủ). Prefix mới = 24 + 3 = /27, mask 255.255.255.224, block size 32. Còn 32 − 27 = 5 bit host nên mỗi mạng có 2⁵ − 2 = 30 host hợp lệ. Prefix /26 chỉ tạo 4 mạng con nên không đủ 6; con số 32 host là quên trừ địa chỉ mạng và broadcast; /28 tạo 16 mạng con thì đủ nhưng lãng phí và chỉ còn 14 host mỗi mạng, không phải cách chia tối ưu. Mẹo: 'ít nhất N mạng' thì lấy lũy thừa của 2 nhỏ nhất ≥ N."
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
