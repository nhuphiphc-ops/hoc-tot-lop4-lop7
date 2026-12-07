// NGÂN HÀNG CÂU HỎI ĐỊA LÍ 12 LỚP 12 - CHUẨN TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN HỌC - 350 CÂU HỎI ĐẶC SẮC CÓ ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT

export const STAGES_GEO12 = [
  {
    "id": 1,
    "title": "Chặng 1: Địa Lí Tự Nhiên & Dân Cư Việt Nam",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Vị trí, địa hình, khí hậu, sông ngòi, dân số và đô thị hóa",
    "icon": "BookOpen",
    "color": "from-teal-600 to-cyan-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Địa Lí Các Ngành Kinh Tế Trọng Điểm",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Nông nghiệp, lâm nghiệp, thủy sản, công nghiệp và dịch vụ",
    "icon": "Compass",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Địa Lí Các Vùng Kinh Tế Trọng Điểm Việt Nam",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Trung du Bắc Bộ, ĐBSH, Bắc Trung Bộ, Tây Nguyên, Đông Nam Bộ, ĐBSCL",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Kinh Tế Biển Đảo & Luyện Đề Tốt Nghiệp THPT 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Chủ quyền biển đảo, phát triển kinh tế biển và luyện đề Quốc gia",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_GEO12 = [
  {
    "id": "theory",
    "name": "Nhận Biết & Lý Thuyết",
    "color": "bg-blue-100 text-blue-800"
  },
  {
    "id": "application",
    "name": "Thông Hiểu & Vận Dụng",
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

export const WEEKS_METADATA_GEO12 = {
  "1": {
    "title": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "stageId": 1,
    "category": "theory",
    "desc": "Xác định vị trí, tọa độ và phạm vi vùng đất, vùng biển, vùng trời của nước ta, cùng ý nghĩa tự nhiên, kinh tế và quốc phòng."
  },
  "2": {
    "title": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "stageId": 1,
    "category": "theory",
    "desc": "Phân tích đặc điểm chung của địa hình nhiều đồi núi, thấp dần theo hướng tây bắc đông nam, và sự khác biệt giữa bốn vùng núi cùng đồng bằng."
  },
  "3": {
    "title": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "stageId": 1,
    "category": "theory",
    "desc": "Tìm hiểu ảnh hưởng của Biển Đông tới khí hậu, địa hình ven biển, hệ sinh thái, tài nguyên biển và các thiên tai như bão, sạt lở bờ biển."
  },
  "4": {
    "title": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "stageId": 1,
    "category": "theory",
    "desc": "Nhận biết biểu hiện nhiệt đới ẩm gió mùa trong khí hậu, chế độ nước sông ngòi và quá trình feralit hình thành đất, kèm nguyên nhân và hệ quả."
  },
  "5": {
    "title": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "stageId": 1,
    "category": "theory",
    "desc": "Phân tích sự phân hóa thiên nhiên theo Bắc Nam, Đông Tây và độ cao, so sánh các miền địa lí tự nhiên cùng tác động của gió mùa."
  },
  "6": {
    "title": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "stageId": 1,
    "category": "theory",
    "desc": "Đánh giá hiện trạng, nguyên nhân suy giảm và biện pháp sử dụng hợp lí, bảo vệ tài nguyên rừng, đất, nước, khoáng sản, đa dạng sinh học."
  },
  "7": {
    "title": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "stageId": 1,
    "category": "theory",
    "desc": "Nhận diện các vấn đề môi trường và thiên tai chính như bão, ngập lụt, hạn hán, sạt lở, cùng giải pháp ứng phó biến đổi khí hậu."
  },
  "8": {
    "title": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "stageId": 1,
    "category": "theory",
    "desc": "Phân tích quy mô, cơ cấu, phân bố dân số, quá trình già hóa và dân số vàng, ảnh hưởng đến kinh tế xã hội và chính sách dân số."
  },
  "9": {
    "title": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "stageId": 1,
    "category": "theory",
    "desc": "Tìm hiểu đặc điểm nguồn lao động, cơ cấu lao động theo ngành và khu vực, vấn đề việc làm, thất nghiệp và chất lượng cuộc sống người dân."
  },
  "10": {
    "title": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "stageId": 2,
    "category": "theory",
    "desc": "Nhận biết đặc điểm đô thị hóa, mạng lưới đô thị và các thành phố trực thuộc Trung ương, đánh giá tác động tích cực và hệ quả."
  },
  "11": {
    "title": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "stageId": 2,
    "category": "theory",
    "desc": "Phân tích sự chuyển dịch cơ cấu kinh tế theo ngành, thành phần và lãnh thổ qua số liệu, cùng nguyên nhân và ý nghĩa của công cuộc đổi mới."
  },
  "12": {
    "title": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "stageId": 2,
    "category": "theory",
    "desc": "Nhận biết nền nông nghiệp nhiệt đới, thuận lợi và khó khăn từ tự nhiên, xã hội, cùng xu hướng nông nghiệp hàng hóa, công nghệ cao và hữu cơ."
  },
  "13": {
    "title": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "stageId": 2,
    "category": "theory",
    "desc": "Tìm hiểu hiện trạng, phân bố và thế mạnh của sản xuất lúa gạo, cây công nghiệp, cây ăn quả, rau, cùng vùng chuyên canh và hướng bền vững."
  },
  "14": {
    "title": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "stageId": 2,
    "category": "theory",
    "desc": "Phân tích tình hình và phân bố chăn nuôi, lâm nghiệp, khai thác và nuôi trồng thủy sản, cùng điều kiện phát triển, hạn chế và định hướng bền vững."
  },
  "15": {
    "title": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "stageId": 2,
    "category": "theory",
    "desc": "Hệ thống hóa kiến thức học kì I về vị trí, thiên nhiên, dân cư, kinh tế chung và nông nghiệp, rèn làm đề tổng hợp có Atlat."
  },
  "16": {
    "title": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "stageId": 2,
    "category": "theory",
    "desc": "Tìm hiểu cơ cấu công nghiệp theo ngành và lãnh thổ, các ngành trọng điểm, nhân tố ảnh hưởng, cùng các trung tâm công nghiệp lớn và hướng phát triển."
  },
  "17": {
    "title": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "stageId": 2,
    "category": "theory",
    "desc": "Phân tích tình hình khai thác than, dầu khí, sản xuất điện từ thủy điện, nhiệt điện, năng lượng tái tạo, các nhà máy lớn và chiến lược năng lượng."
  },
  "18": {
    "title": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "stageId": 2,
    "category": "theory",
    "desc": "Tìm hiểu đặc điểm và phân bố công nghiệp chế biến lương thực, thực phẩm gắn với vùng nguyên liệu, thị trường, vai trò xuất khẩu."
  },
  "19": {
    "title": "Vấn đề phát triển ngành giao thông vận tải và bưu chính viễn thông",
    "stageId": 3,
    "category": "theory",
    "desc": "Phân tích các loại hình giao thông vận tải, tuyến huyết mạch, đầu mối lớn, cùng sự phát triển bưu chính viễn thông và vai trò của hạ tầng."
  },
  "20": {
    "title": "Vấn đề phát triển ngành thương mại (Nội thương, ngoại thương) và du lịch",
    "stageId": 3,
    "category": "theory",
    "desc": "Nhận biết đặc điểm nội thương, ngoại thương, cơ cấu xuất nhập khẩu, thị trường và tiềm năng, tài nguyên, sản phẩm và các trung tâm du lịch nước ta."
  },
  "21": {
    "title": "Vấn đề khai thác thế mạnh ở Trung du và miền núi Bắc Bộ",
    "stageId": 3,
    "category": "theory",
    "desc": "Đánh giá vị trí, thế mạnh khoáng sản, thủy điện, cây công nghiệp, chăn nuôi, du lịch, hạn chế và định hướng của Trung du và miền núi Bắc Bộ."
  },
  "22": {
    "title": "Vấn đề chuyển dịch cơ cấu kinh tế theo ngành ở Đồng bằng sông Hồng",
    "stageId": 3,
    "category": "theory",
    "desc": "Phân tích thế mạnh dân cư, đất phù sa, vị trí, hạn chế, chuyển dịch cơ cấu kinh tế và hướng phát triển của Đồng bằng sông Hồng."
  },
  "23": {
    "title": "Vấn đề phát triển kinh tế - xã hội ở Bắc Trung Bộ: Rừng, nông - lâm - ngư",
    "stageId": 3,
    "category": "theory",
    "desc": "Tìm hiểu đặc điểm tự nhiên khắc nghiệt, cơ cấu nông lâm ngư, tài nguyên rừng biển, du lịch và hướng phát triển kinh tế của vùng Bắc Trung Bộ."
  },
  "24": {
    "title": "Vấn đề phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ: Du lịch và kinh tế biển",
    "stageId": 3,
    "category": "theory",
    "desc": "Đánh giá thế mạnh kinh tế biển, cảng nước sâu, du lịch, di sản, hai quần đảo và các khó khăn tự nhiên của vùng Duyên hải Nam Trung Bộ."
  },
  "25": {
    "title": "Vấn đề khai thác thế mạnh ở Tây Nguyên: Cây công nghiệp lâu năm và thủy năng",
    "stageId": 3,
    "category": "theory",
    "desc": "Phân tích vị trí, đất đỏ bazan, khí hậu cao nguyên, cây công nghiệp lâu năm, thủy điện, rừng, hạn chế mùa khô và hướng phát triển của Tây Nguyên."
  },
  "26": {
    "title": "Vấn đề khai thác lãnh thổ theo chiều sâu ở Đông Nam Bộ: Công nghiệp, dầu khí",
    "stageId": 3,
    "category": "theory",
    "desc": "Tìm hiểu vai trò kinh tế năng động của Đông Nam Bộ, khai thác lãnh thổ theo chiều sâu, cây công nghiệp, dầu khí, đô thị và thủy lợi lớn."
  },
  "27": {
    "title": "Vấn đề sử dụng hợp lí và cải tạo tự nhiên ở Đồng bằng sông Cửu Long",
    "stageId": 3,
    "category": "theory",
    "desc": "Nhận biết đất phù sa, phèn, mặn, hạn chế tự nhiên, biện pháp thích ứng biến đổi khí hậu và thế mạnh lúa gạo, thủy sản, trái cây của vùng."
  },
  "28": {
    "title": "Vấn đề phát triển kinh tế biển và bảo vệ chủ quyền biển đảo (Hoàng Sa, Trường Sa)",
    "stageId": 4,
    "category": "theory",
    "desc": "Phân tích các ngành kinh tế biển trọng điểm, hệ thống đảo, vùng biển theo Công ước Luật Biển 1982 và việc bảo vệ chủ quyền biển đảo."
  },
  "29": {
    "title": "Các vùng kinh tế trọng điểm (Phía Bắc, Miền Trung, Phía Nam, ĐBSCL)",
    "stageId": 4,
    "category": "theory",
    "desc": "Tìm hiểu đặc trưng, ranh giới, vai trò hạt nhân và tỉ trọng đóng góp của bốn vùng kinh tế trọng điểm đối với tăng trưởng của cả nước."
  },
  "30": {
    "title": "Kỹ năng khai thác Atlat Địa lí Việt Nam: Đọc bản đồ và liên hệ số liệu",
    "stageId": 4,
    "category": "theory",
    "desc": "Rèn kĩ năng khai thác Atlat Địa lí Việt Nam gồm đọc kí hiệu, thang màu địa hình, quy mô trung tâm công nghiệp, hướng chảy sông ngòi."
  },
  "31": {
    "title": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "stageId": 4,
    "category": "theory",
    "desc": "Luyện cách nhận xét bảng số liệu và chọn biểu đồ phù hợp như tròn, miền, cột, đường hay kết hợp theo yêu cầu cơ cấu, chuyển dịch, tăng trưởng."
  },
  "32": {
    "title": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "stageId": 4,
    "category": "theory",
    "desc": "Làm đề thi thử số 1 tổng hợp nội dung chính về tự nhiên, dân cư, kinh tế ngành và vùng, kèm đọc Atlat để quen cấu trúc đề."
  },
  "33": {
    "title": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "stageId": 4,
    "category": "theory",
    "desc": "Làm đề thi thử số 2 mở rộng phần tự nhiên, vùng kinh tế, cảng biển, cây công nghiệp, nâng độ khó với câu vận dụng, phân tích số liệu."
  },
  "34": {
    "title": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "stageId": 4,
    "category": "theory",
    "desc": "Làm đề thi thử số 3 phối hợp kiến thức liên vùng như nông nghiệp, rừng ngập mặn, đô thị, sân bay, hạ tầng để rà soát lần cuối."
  },
  "35": {
    "title": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "stageId": 4,
    "category": "theory",
    "desc": "Tổng hợp chiến thuật làm bài thi Địa Lí, mẹo đọc nhanh Atlat, nhận diện bẫy câu phủ định, xử lí câu tính toán và câu vận dụng cao."
  }
};

export const QUESTION_BANK_GEO12 = [
  {
    "id": "G12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việt Nam nằm ở khu vực nào của châu Á?",
    "options": [
      "Phía tây của bán đảo Đông Dương, giáp vịnh Bengan và biển An-đa-man",
      "Rìa phía đông của bán đảo Đông Dương, gần trung tâm Đông Nam Á",
      "Phía nam của bán đảo Ấn Độ, giáp Ấn Độ Dương và biển Ả-rập",
      "Trung tâm lục địa châu Á, cách xa các đại dương lớn"
    ],
    "correctIndex": 1,
    "hint": "Xác định vị trí nước ta trên bán đảo Đông Dương và khu vực Đông Nam Á.",
    "explanation": "Kiến thức nền: Việt Nam nằm ở rìa phía đông của bán đảo Đông Dương, trong khu vực Đông Nam Á, phía đông và phía nam giáp Biển Đông. Vì vậy nước ta vừa gắn với lục địa Á – Âu, vừa có vùng biển rộng, là cầu nối giữa Đông Nam Á lục địa và Đông Nam Á hải đảo. Các phương án nhiễu sai: phía tây bán đảo Đông Dương là Mi-an-ma và Thái Lan; bán đảo Ấn Độ thuộc Nam Á; trung tâm lục địa châu Á (Trung Á, Mông Cổ) nằm sâu trong đất liền, cách rất xa biển. Mẹo nhớ: Việt Nam là ‘rìa đông’ của Đông Dương, mặt hướng ra Biển Đông."
  },
  {
    "id": "G12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần đất liền nước ta kéo dài từ vĩ độ Bắc khoảng:",
    "options": [
      "12°34'B đến 23°23'B",
      "8°34'B đến 23°23'B",
      "6°34'B đến 21°23'B",
      "10°34'B đến 25°23'B"
    ],
    "correctIndex": 1,
    "hint": "Điểm cực Bắc ở Lũng Cú (Hà Giang) và điểm cực Nam ở Đất Mũi (Cà Mau).",
    "explanation": "Kiến thức nền: trên đất liền, điểm cực Bắc ở xã Lũng Cú (Hà Giang) có vĩ độ 23°23'B, điểm cực Nam ở xã Đất Mũi (Cà Mau) có vĩ độ 8°34'B, trải dài gần 15 vĩ tuyến. Toàn bộ lãnh thổ nằm trong đới nóng (nội chí tuyến) của bán cầu Bắc nên nhận lượng bức xạ mặt trời lớn, nền nhiệt cao. Các phương án nhiễu sai: 10°34'B hay 12°34'B đều là vĩ độ của miền Trung – Nam Trung Bộ chứ không phải cực Nam; 25°23'B vượt quá biên giới phía Bắc; 21°23'B là vĩ độ của vùng Đông Bắc, chưa tới Hà Giang. Mẹo nhớ: 8°34' – 23°23', chênh nhau gần 15°."
  },
  {
    "id": "G12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước ta nằm hoàn toàn trong múi giờ thứ mấy theo giờ GMT?",
    "options": [
      "Múi giờ số 8",
      "Múi giờ số 6",
      "Múi giờ số 9",
      "Múi giờ số 7"
    ],
    "correctIndex": 3,
    "hint": "Lấy kinh độ trung bình của nước ta (khoảng 105°Đ) chia cho 15° là độ rộng của mỗi múi giờ.",
    "explanation": "Kiến thức nền: mỗi múi giờ rộng 15° kinh độ, múi giờ số 0 đi qua Grin-uýt. Lãnh thổ nước ta nằm trong khoảng kinh độ 102°09'Đ – 109°24'Đ, kinh tuyến giữa khoảng 105°Đ, nên 105 ÷ 15 = 7: nước ta thuộc múi giờ số 7 (UTC+7) và dùng chung một giờ chính thức trên toàn quốc. Các phương án nhiễu sai: múi giờ số 6 ứng với kinh tuyến 90°Đ (Băng-la-đét), múi giờ số 8 ứng với 120°Đ (Trung Quốc, Phi-líp-pin), múi giờ số 9 ứng với 135°Đ (Nhật Bản, Hàn Quốc), đều lệch xa kinh độ nước ta. Mẹo nhớ: số múi giờ = kinh độ ÷ 15."
  },
  {
    "id": "G12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên đất liền, Việt Nam có chung đường biên giới với ba quốc gia nào?",
    "options": [
      "Lào, Campuchia, Thái Lan",
      "Trung Quốc, Lào, Campuchia",
      "Trung Quốc, Campuchia, Mi-an-ma",
      "Trung Quốc, Lào, Thái Lan"
    ],
    "correctIndex": 1,
    "hint": "Phía Bắc giáp Trung Quốc, phía Tây giáp Lào và Tây Nam giáp Campuchia.",
    "explanation": "Kiến thức nền: biên giới đất liền của nước ta tiếp giáp Trung Quốc ở phía Bắc, Lào ở phía Tây và Campuchia ở phía Tây Nam. Ba nước này cùng với vùng biển phía đông và nam tạo nên vị thế cửa ngõ của nước ta. Các phương án nhiễu sai vì có Thái Lan hoặc Mi-an-ma: Thái Lan không có đường biên giới đất liền với Việt Nam (hai nước chỉ có ranh giới trên vùng biển vịnh Thái Lan); Mi-an-ma nằm cách Việt Nam bởi lãnh thổ Lào. Mẹo nhớ: Bắc – Tây – Tây Nam lần lượt là Trung Quốc – Lào – Campuchia."
  },
  {
    "id": "G12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng biển Việt Nam gồm 5 bộ phận tính từ bờ ra ngoài lần lượt là:",
    "options": [
      "Nội thủy, vùng tiếp giáp, lãnh hải, thềm lục địa, vùng đặc quyền kinh tế",
      "Thềm lục địa, nội thủy, lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế",
      "Nội thủy, lãnh hải, vùng tiếp giáp lãnh hải, vùng đặc quyền kinh tế, thềm lục địa",
      "Lãnh hải, nội thủy, thềm lục địa, vùng đặc quyền kinh tế, vùng tiếp giáp"
    ],
    "correctIndex": 2,
    "hint": "Bộ phận nằm phía trong đường cơ sở là nội thủy, tiếp theo là lãnh hải rộng 12 hải lí.",
    "explanation": "Kiến thức nền: theo Luật Biển Việt Nam 2012 (phù hợp Công ước của Liên hợp quốc về Luật Biển 1982), tính từ đường cơ sở ra ngoài là nội thủy, lãnh hải (rộng 12 hải lí), vùng tiếp giáp lãnh hải (12 hải lí tiếp theo), vùng đặc quyền kinh tế (rộng 200 hải lí tính từ đường cơ sở) và cuối cùng là thềm lục địa (phần đáy biển và lòng đất dưới đáy biển). Các cách sắp xếp còn lại sai vì đưa lãnh hải hoặc thềm lục địa lên sai vị trí; nội thủy luôn nằm trong cùng, sát đất liền. Mẹo nhớ: Nội – Lãnh – Tiếp – Đặc – Thềm."
  },
  {
    "id": "G12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ phận nào của vùng biển nước ta được xem như bộ phận lãnh thổ trên đất liền?",
    "options": [
      "Vùng tiếp giáp lãnh hải",
      "Nội thủy",
      "Lãnh hải",
      "Vùng đặc quyền kinh tế"
    ],
    "correctIndex": 1,
    "hint": "Là vùng nước tiếp giáp với đất liền, ở phía trong đường cơ sở.",
    "explanation": "Kiến thức nền: nội thủy là vùng nước nằm phía trong đường cơ sở và tiếp giáp với đất liền; Nhà nước thực hiện chủ quyền hoàn toàn và tuyệt đối như trên đất liền, tàu thuyền nước ngoài muốn vào phải xin phép. Lãnh hải (rộng 12 hải lí) thuộc chủ quyền quốc gia nhưng tàu thuyền nước ngoài được quyền đi qua không gây hại; vùng tiếp giáp lãnh hải để nước ta kiểm soát về hải quan, thuế, y tế, nhập cư; vùng đặc quyền kinh tế chỉ có quyền chủ quyền về tài nguyên và kinh tế, các nước khác vẫn được tự do hàng hải, hàng không. Mẹo nhớ: nội thủy = vùng nước ‘trong nhà’."
  },
  {
    "id": "G12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa tự nhiên nổi bật nhất của vị trí địa lí nước ta là:",
    "options": [
      "Giúp nước ta hầu như không bao giờ chịu ảnh hưởng của bão và áp thấp nhiệt đới",
      "Làm cho địa hình nước ta chủ yếu là đồng bằng băng hà do ảnh hưởng của các kỉ băng hà",
      "Quy định đặc điểm cơ bản của thiên nhiên mang tính chất nhiệt đới ẩm gió mùa",
      "Làm cho khí hậu nước ta khô hạn quanh năm giống các nước Tây Nam Á cùng vĩ độ"
    ],
    "correctIndex": 2,
    "hint": "Nằm trong vùng nội chí tuyến và khu vực gió mùa châu Á, giáp Biển Đông.",
    "explanation": "Kiến thức nền: nước ta nằm trong vùng nội chí tuyến bán cầu Bắc (nhận nhiều bức xạ, nhiệt độ cao), trong khu vực gió mùa châu Á và tiếp giáp Biển Đông (nguồn ẩm lớn). Ba yếu tố đó quy định tính chất nhiệt đới ẩm gió mùa – đặc điểm cơ bản nhất, chi phối khí hậu, sông ngòi, đất đai và sinh vật. Các phương án nhiễu sai: đồng bằng băng hà chỉ có ở vùng gần cực; khí hậu không khô hạn quanh năm như các nước cùng vĩ độ ở Tây Nam Á, Bắc Phi vì có gió mùa và biển mang ẩm; nước ta lại chịu nhiều bão hình thành trên Biển Đông. Mẹo nhớ: chí tuyến + gió mùa + biển = Nhiệt – Ẩm – Gió mùa."
  },
  {
    "id": "G12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vị trí địa lí của nước ta tạo điều kiện thuận lợi nào về mặt kinh tế?",
    "options": [
      "Nằm trên ngã tư đường hàng hải và hàng không quốc tế, thuận lợi giao lưu và hội nhập",
      "Không có điều kiện phát triển kinh tế biển vì đường bờ biển ngắn và ít vịnh nước sâu",
      "Chỉ giao lưu được bằng đường bộ với châu Âu qua lãnh thổ Trung Quốc và Lào",
      "Tách biệt hoàn toàn với các tuyến thương mại thế giới do nằm sâu trong nội địa châu Á"
    ],
    "correctIndex": 0,
    "hint": "Cửa ngõ ra biển thuận lợi cho Lào, Đông Bắc Thái Lan, Campuchia và Tây Nam Trung Quốc.",
    "explanation": "Kiến thức nền: Việt Nam nằm ở trung tâm Đông Nam Á, là cầu nối giữa Đông Nam Á lục địa và hải đảo, trên các tuyến hàng hải, hàng không quốc tế nối Thái Bình Dương với Ấn Độ Dương, châu Á với châu Âu, châu Phi và châu Đại Dương. Bờ biển dài với nhiều vịnh nước sâu cùng vị trí cửa ngõ ra biển của Lào, Đông Bắc Thái Lan, Tây Nam Trung Quốc tạo thuận lợi cho giao thương và hội nhập. Các phương án nhiễu sai: nước ta có hơn 3.000 km bờ biển nên rất có điều kiện phát triển kinh tế biển; không hề tách biệt khỏi thương mại thế giới; giao lưu chủ yếu bằng đường biển và hàng không chứ không phải chỉ bằng đường bộ. Mẹo nhớ: ngã tư + cầu nối + cửa ngõ."
  },
  {
    "id": "G12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nước ta có đường bờ biển dài khoảng 3.260 km chạy từ:",
    "options": [
      "Thanh Hóa (Bắc Trung Bộ) đến Hà Tiên (Kiên Giang)",
      "Móng Cái (Quảng Ninh) đến Vũng Tàu (Bà Rịa)",
      "Hải Phòng (ven vịnh Bắc Bộ) đến Mũi Cà Mau (Cà Mau)",
      "Móng Cái (Quảng Ninh) đến Hà Tiên (Kiên Giang)"
    ],
    "correctIndex": 3,
    "hint": "Đường bờ biển uốn cong hình chữ S, từ cực Đông Bắc ven biển đến vịnh Thái Lan.",
    "explanation": "Kiến thức nền: đường bờ biển nước ta dài khoảng 3.260 km, cong hình chữ S, bắt đầu ở Móng Cái (Quảng Ninh) ở phía Bắc và kết thúc ở Hà Tiên (Kiên Giang) trên vịnh Thái Lan; dọc bờ biển có nhiều tỉnh, thành phố ven biển. Các phương án nhiễu sai: Móng Cái đến Vũng Tàu chưa tính đoạn bờ biển Nam Bộ phía tây (Cà Mau, Kiên Giang); Hải Phòng đến Cà Mau và Thanh Hóa đến Hà Tiên bỏ sót đoạn bờ biển Quảng Ninh – Hải Phòng hoặc không đúng điểm đầu – điểm cuối. Mẹo nhớ: bờ biển ‘Móng Cái – Hà Tiên’, từ cực Đông Bắc đến cực Tây Nam."
  },
  {
    "id": "G12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí địa lí, phạm vi lãnh thổ và ý nghĩa chiến lược của Việt Nam",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khó khăn lớn nhất về tự nhiên do vị trí địa lí nằm trong vùng nhiệt đới gió mùa ven Biển Đông gây ra là:",
    "options": [
      "Thường xuyên chịu ảnh hưởng của nhiều thiên tai như bão, lũ lụt, hạn hán",
      "Khí hậu quá lạnh giá quanh năm làm cây trồng nhiệt đới không phát triển được",
      "Không có mùa mưa trong năm nên thiếu nước ngọt nghiêm trọng",
      "Thiếu hoàn toàn nguồn bức xạ mặt trời nên sản xuất nông nghiệp bị đình trệ"
    ],
    "correctIndex": 0,
    "hint": "Biển Đông là nơi hình thành và đón nhiều cơn bão nhiệt đới.",
    "explanation": "Kiến thức nền: vị trí nhiệt đới gió mùa ven Biển Đông mang lại nhiệt ẩm dồi dào nhưng kèm theo thời tiết diễn biến thất thường; hằng năm nước ta chịu ảnh hưởng của nhiều cơn bão, mưa lớn gây lũ lụt, ngập úng, sạt lở ở một số vùng, trong khi mùa khô kéo dài lại gây hạn hán, xâm nhập mặn, cháy rừng, ảnh hưởng lớn đến sản xuất và đời sống. Các phương án nhiễu sai: nước ta nằm trong đới nóng nên không có khí hậu lạnh giá quanh năm; bức xạ mặt trời rất dồi dào chứ không thiếu; lượng mưa trung bình năm 1.500 – 2.000 mm nên chắc chắn có mùa mưa. Mẹo nhớ: nhiệt – ẩm cao thì thuận lợi nhưng đi kèm thiên tai."
  },
  {
    "id": "G12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồi núi chiếm khoảng bao nhiêu phần trăm diện tích lãnh thổ phần đất liền nước ta?",
    "options": [
      "Khoảng 1/2 diện tích (50%)",
      "Khoảng 90% diện tích",
      "Khoảng 1/4 diện tích (25%)",
      "Khoảng 3/4 diện tích (75%)"
    ],
    "correctIndex": 3,
    "hint": "Đồng bằng chỉ chiếm khoảng 1/4 diện tích.",
    "explanation": "Kiến thức nền: đồi núi chiếm khoảng 3/4 diện tích phần đất liền, đồng bằng chỉ khoảng 1/4. Điểm cần nhớ thêm: đồi núi thấp dưới 1.000 m chiếm khoảng 85% diện tích, núi cao trên 2.000 m chỉ khoảng 1%, nên địa hình tuy nhiều đồi núi nhưng chủ yếu là đồi núi thấp. Các phương án nhiễu sai: 90% quá cao so với số liệu thực tế; 1/2 và 1/4 diện tích đều quá thấp, trái với đặc điểm ‘đất nước nhiều đồi núi’ và phần đồng bằng chỉ khoảng 1/4. Mẹo nhớ: ba phần đồi núi, một phần đồng bằng."
  },
  {
    "id": "G12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Địa hình nước ta thấp dần theo hướng nào?",
    "options": [
      "Đông Bắc – Tây Nam",
      "Nam – Bắc",
      "Đông – Tây",
      "Tây Bắc – Đông Nam"
    ],
    "correctIndex": 3,
    "hint": "Quan sát hướng chảy của các con sông lớn như sông Hồng, sông Đà, sông Mã.",
    "explanation": "Kiến thức nền: nhìn chung địa hình nước ta thấp dần từ Tây Bắc xuống Đông Nam: vùng núi cao nhất (Hoàng Liên Sơn) ở phía Tây Bắc, các đồng bằng và biển ở phía Đông Nam. Cấu trúc địa hình có hai hướng chính: hướng Tây Bắc – Đông Nam (dãy Hoàng Liên Sơn, Trường Sơn Bắc, các sông lớn như sông Hồng, sông Đà, sông Mã) và hướng vòng cung (vùng núi Đông Bắc, Trường Sơn Nam). Các phương án nhiễu sai: hướng Nam – Bắc hay Đông – Tây không phải xu hướng chung; hướng Đông Bắc – Tây Nam trái với hướng của các dãy núi và sông lớn. Mẹo nhớ: sông lớn chảy theo hướng Tây Bắc – Đông Nam ra biển."
  },
  {
    "id": "G12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vùng núi nào ở nước ta có địa hình cao nhất với đỉnh Phan-xi-păng (hơn 3.100 m)?",
    "options": [
      "Vùng núi Đông Bắc",
      "Vùng núi Trường Sơn Bắc",
      "Vùng núi Tây Bắc",
      "Vùng núi Trường Sơn Nam"
    ],
    "correctIndex": 2,
    "hint": "Dãy Hoàng Liên Sơn nằm ở vùng núi nào?",
    "explanation": "Kiến thức nền: vùng núi Tây Bắc nằm giữa sông Hồng và sông Cả, là vùng núi cao nhất cả nước, gồm ba dải: phía đông là dãy Hoàng Liên Sơn có đỉnh Phan-xi-păng (hơn 3.100 m, cao nhất Việt Nam), phía tây là các dãy núi cao trung bình dọc biên giới Việt – Lào, ở giữa là các dãy núi thấp xen cao nguyên đá vôi và thung lũng sông. Các phương án nhiễu sai: Đông Bắc chủ yếu là đồi núi thấp hình cánh cung; Trường Sơn Bắc là núi thấp và trung bình; Trường Sơn Nam gồm các khối núi và cao nguyên badan, không vùng nào có đỉnh vượt Phan-xi-păng. Mẹo nhớ: Hoàng Liên Sơn – Tây Bắc – ‘nóc nhà’ của cả nước."
  },
  {
    "id": "G12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "application",
    "difficulty": "medium",
    "question": "Bốn cánh cung núi lớn (Sông Gâm, Ngân Sơn, Bắc Sơn, Đông Triều) là đặc điểm nổi bật của vùng núi nào?",
    "options": [
      "Tây Bắc",
      "Đông Bắc",
      "Trường Sơn Nam",
      "Trường Sơn Bắc"
    ],
    "correctIndex": 1,
    "hint": "Vùng núi nằm ở tả ngạn sông Hồng.",
    "explanation": "Kiến thức nền: vùng núi Đông Bắc nằm ở tả ngạn sông Hồng, chủ yếu là đồi núi thấp, nổi bật với bốn cánh cung lớn là Sông Gâm, Ngân Sơn, Bắc Sơn và Đông Triều, chụm đầu ở khối núi Tam Đảo và mở rộng ra phía Bắc và phía Đông; địa hình mở rộng nên đón gió mùa Đông Bắc, mùa đông lạnh hơn. Các phương án nhiễu sai: Tây Bắc nổi bật hướng tây bắc – đông nam với dãy Hoàng Liên Sơn; Trường Sơn Bắc gồm các dãy núi song song, so le theo hướng tây bắc – đông nam; Trường Sơn Nam gồm khối núi và cao nguyên. Mẹo nhớ: ‘cánh cung’ gắn với Đông Bắc."
  },
  {
    "id": "G12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm nổi bật của vùng núi Trường Sơn Nam là:",
    "options": [
      "Chủ yếu là đồi núi thấp dưới 500 m",
      "Có các khối núi và các cao nguyên badan xếp tầng rộng lớn, bề mặt bằng phẳng",
      "Là vùng núi cao nhất cả nước với nhiều đỉnh trên 3.000 m",
      "Gồm các dãy núi song song kéo dài theo hướng vòng cung"
    ],
    "correctIndex": 1,
    "hint": "Nhớ đến các cao nguyên ở Tây Nguyên (Kon Tum, Plây Ku, Đắk Lắk, Lâm Viên...).",
    "explanation": "Kiến thức nền: Trường Sơn Nam gồm các khối núi (Kon Tum, cực Nam Trung Bộ) và các cao nguyên badan xếp tầng (Plây Ku, Đắk Lắk, Mơ Nông, Di Linh...), bề mặt tương đối bằng phẳng, sườn đông dốc, sườn tây thoải; đây là cơ sở để Tây Nguyên phát triển cây công nghiệp lâu năm. Các phương án nhiễu sai: vùng núi cao nhất cả nước với đỉnh trên 3.000 m là Tây Bắc; các dãy núi song song kéo dài là đặc điểm của Trường Sơn Bắc, còn Đông Bắc mới có cánh cung; núi thấp dưới 500 m không phản ánh đặc trưng nổi bật của vùng. Mẹo nhớ: Trường Sơn Nam = khối núi + cao nguyên badan."
  },
  {
    "id": "G12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồng bằng sông Cửu Long khác với Đồng bằng sông Hồng ở điểm nào sau đây?",
    "options": [
      "Có hệ thống đê điều kiên cố chia cắt đồng bằng thành nhiều ô trũng như ở châu thổ sông Hồng",
      "Có diện tích nhỏ hơn và địa hình cao hơn ở phía Tây, ít kênh rạch hơn so với đồng bằng sông Hồng",
      "Được bồi tụ hoàn toàn bởi phù sa sông Hồng và sông Thái Bình, địa hình cao ở trung tâm",
      "Không có hệ thống đê ngăn lũ liên tục như ở đồng bằng sông Hồng, nhiều vùng trũng ngập nước vào mùa lũ"
    ],
    "correctIndex": 3,
    "hint": "Đồng bằng sông Cửu Long rộng khoảng 40.000 km², thấp phẳng và có mạng lưới kênh rạch chằng chịt.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long rộng khoảng 40.000 km², lớn nhất cả nước, địa hình thấp và phẳng, do phù sa sông Tiền, sông Hậu (hệ thống sông Mê Công) bồi đắp, không có đê sông ngăn lũ liên tục như ở đồng bằng sông Hồng; mùa lũ nước tràn đồng, bồi phù sa nhưng ngập sâu ở các vùng trũng như Đồng Tháp Mười, Tứ giác Long Xuyên. Các phương án nhiễu sai: hệ thống đê điều chia thành nhiều ô trũng và phù sa sông Hồng – sông Thái Bình là đặc điểm của đồng bằng sông Hồng; đồng bằng sông Cửu Long có diện tích lớn hơn chứ không nhỏ hơn. Mẹo nhớ: sông Hồng = đê, sông Cửu Long = kênh rạch."
  },
  {
    "id": "G12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "application",
    "difficulty": "medium",
    "question": "Dải đồng bằng ven biển miền Trung có đặc điểm chung là:",
    "options": [
      "Hoàn toàn không có cồn cát và đầm phá",
      "Rộng lớn và bằng phẳng nhất cả nước",
      "Hẹp ngang, bị chia cắt bởi các nhánh núi đâm ngang ra biển",
      "Được bồi tụ chủ yếu bởi phù sa của sông Mê Công"
    ],
    "correctIndex": 2,
    "hint": "Các dãy núi như Hoành Sơn, Bạch Mã đâm ngang ra biển.",
    "explanation": "Kiến thức nền: dãy Trường Sơn nằm sát biển nên đồng bằng ven biển miền Trung hẹp ngang; các nhánh núi như Hoành Sơn, Bạch Mã đâm ngang ra biển chia cắt thành nhiều đồng bằng nhỏ; đất nhiều cát, ít phù sa, ven biển có cồn cát và đầm phá (như Tam Giang – Cầu Hai). Các phương án nhiễu sai: đồng bằng rộng và bằng phẳng nhất cả nước là đồng bằng sông Cửu Long; phù sa sông Mê Công bồi tụ đồng bằng sông Cửu Long chứ không phải đồng bằng ven biển miền Trung; nói không có cồn cát, đầm phá là sai thực tế. Mẹo nhớ: miền Trung = hẹp – cát – chia cắt."
  },
  {
    "id": "G12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thế mạnh nổi bật của khu vực đồi núi nước ta đối với phát triển kinh tế là:",
    "options": [
      "Phát triển giao thông đường sắt cao tốc chi phí thấp nhờ địa hình bằng phẳng, ít chia cắt",
      "Phát triển chuyên canh cây lúa nước quy mô lớn nhất cả nước nhờ đất phù sa màu mỡ",
      "Xây dựng các cảng biển nước sâu và phát triển đánh bắt hải sản xa bờ quy mô lớn",
      "Phát triển lâm nghiệp, cây công nghiệp lâu năm, chăn nuôi đại gia súc, thủy điện và khoáng sản"
    ],
    "correctIndex": 3,
    "hint": "Đất feralit, cao nguyên, sông ngòi dốc và tài nguyên khoáng sản tập trung ở miền núi.",
    "explanation": "Kiến thức nền: miền núi giàu khoáng sản (than, sắt, thiếc, bô-xít...), có tiềm năng thủy điện lớn do sông ngòi dốc (sông Đà, Xê Xan...), diện tích rừng lớn, đất feralit và cao nguyên trồng chè, cà phê, cao su, có đồng cỏ cho chăn nuôi đại gia súc, khí hậu mát mẻ phù hợp du lịch sinh thái – nghỉ dưỡng. Các phương án nhiễu sai: chuyên canh lúa nước quy mô lớn là thế mạnh của đồng bằng; địa hình chia cắt khiến làm đường sắt cao tốc chi phí không hề thấp; cảng biển nước sâu gắn với vùng ven biển chứ không phải khu vực đồi núi. Mẹo nhớ: miền núi = rừng – khoáng sản – thủy điện – cây công nghiệp – du lịch."
  },
  {
    "id": "G12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao địa hình nước ta có tính phân bậc rõ rệt?",
    "options": [
      "Do nước biển dâng và hạ liên tục trong hàng triệu năm tạo các thềm biển",
      "Do hoạt động khai thác khoáng sản và san lấp mặt bằng của con người qua nhiều thế kỉ",
      "Do tác động của vận động Tân kiến tạo làm nâng cao địa hình theo từng giai đoạn",
      "Do ảnh hưởng của băng hà kỉ Đệ Tứ làm bào mòn địa hình thành nhiều bậc"
    ],
    "correctIndex": 2,
    "hint": "Địa hình cổ được trẻ lại trong giai đoạn Tân kiến tạo.",
    "explanation": "Kiến thức nền: địa hình nước ta vốn là vùng núi già được vận động Tân kiến tạo làm trẻ lại; vận động nâng lên không đều, diễn ra theo nhiều chu kì nên tạo thành các bậc địa hình (núi, đồi, cao nguyên, đồng bằng, thềm lục địa) với độ cao thấp dần ra phía biển. Các phương án nhiễu sai: băng hà kỷ Đệ Tứ không phủ lên Việt Nam vì nước ta thuộc đới nóng; khai thác khoáng sản của con người chỉ làm biến đổi địa hình cục bộ; nước biển dâng hay rút chỉ ảnh hưởng dải ven bờ, không tạo tính phân bậc cho toàn lãnh thổ. Mẹo nhớ: Tân kiến tạo = nâng lên không đều + trẻ lại địa hình cổ."
  },
  {
    "id": "G12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đất nước nhiều đồi núi: Đặc điểm địa hình và sự phân hóa đồi núi",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hạn chế lớn nhất của địa hình đồi núi đối với phát triển kinh tế - xã hội nước ta là:",
    "options": [
      "Không có điều kiện phát triển du lịch sinh thái do cảnh quan đơn điệu, ít hấp dẫn",
      "Dân cư tập trung quá đông gây thiếu đất ở và quá tải đô thị ở miền núi",
      "Địa hình bị chia cắt mạnh, gây khó khăn cho giao thông và dễ xảy ra xói mòn, sạt lở đất",
      "Thiếu tài nguyên khoáng sản và lâm sản nên khó phát triển công nghiệp khai khoáng"
    ],
    "correctIndex": 2,
    "hint": "Độ dốc lớn kết hợp mưa nhiều theo mùa.",
    "explanation": "Kiến thức nền: địa hình đồi núi bị chia cắt mạnh, độ dốc lớn, kết hợp lượng mưa tập trung theo mùa nên dễ xảy ra xói mòn, rửa trôi đất, lũ quét, sạt lở đất; việc xây dựng đường giao thông, thủy lợi, khu dân cư gặp nhiều khó khăn và chi phí đầu tư rất cao. Các phương án nhiễu sai: miền núi lại giàu khoáng sản và lâm sản; có nhiều cảnh quan đẹp thuận lợi cho du lịch sinh thái (như Sa Pa, Hà Giang); dân cư tập trung đông chủ yếu ở đồng bằng, còn miền núi mật độ dân số thấp. Mẹo nhớ: dốc + mưa mùa = xói mòn, lũ quét, sạt lở."
  },
  {
    "id": "G12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật của Biển Đông là:",
    "options": [
      "Vùng biển rộng, tương đối kín, nằm trong vùng nhiệt đới ẩm gió mùa",
      "Vùng biển lạnh, có băng trôi vào mùa đông, nằm trong đới khí hậu ôn hòa",
      "Vùng biển nhỏ, hở hoàn toàn ra Bắc Băng Dương, ít chịu ảnh hưởng của gió mùa",
      "Vùng biển có độ mặn thấp nhất thế giới do nhận nhiều nước từ các sông lớn"
    ],
    "correctIndex": 0,
    "hint": "Được bao bọc bởi lục địa và các vòng cung đảo ở phía Đông và Đông Nam.",
    "explanation": "Kiến thức nền: Biển Đông là biển lớn (diện tích khoảng 3,5 triệu km²), tương đối kín vì được lục địa châu Á và các vòng cung đảo bao quanh, nằm trong vùng nhiệt đới ẩm gió mùa nên nước ấm, độ mặn trung bình khoảng 30 – 33‰, giàu hải sản và tài nguyên khoáng sản. Các phương án nhiễu sai: biển lạnh có băng trôi chỉ có ở vùng vĩ độ cao; Biển Đông thông với Thái Bình Dương và Ấn Độ Dương, không hề hở ra Bắc Băng Dương; độ mặn của Biển Đông ở mức trung bình chứ không thấp nhất thế giới. Mẹo nhớ: Biển Đông = rộng + tương đối kín + nhiệt đới."
  },
  {
    "id": "G12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhờ có Biển Đông, khí hậu nước ta mang tính chất gì?",
    "options": [
      "Tính lục địa khô hạn khắc nghiệt như các nước cùng vĩ độ",
      "Tính hải dương điều hòa, độ ẩm không khí cao (trên 80%) và lượng mưa lớn",
      "Mùa đông hoàn toàn không có mưa",
      "Tính ôn đới lạnh quanh năm"
    ],
    "correctIndex": 1,
    "hint": "So sánh Việt Nam với Tây Nam Á và Bắc Phi cùng vĩ độ.",
    "explanation": "Kiến thức nền: Biển Đông cung cấp lượng ẩm lớn cho các khối khí đi qua biển (gió mùa Đông Bắc, gió mùa Tây Nam), làm độ ẩm tương đối của không khí thường trên 80%, lượng mưa nhiều (khoảng 1.500 – 2.000 mm/năm), đồng thời làm giảm tính khắc nghiệt của thời tiết (mùa đông bớt lạnh khô, mùa hạ bớt nóng bức), tạo nên khí hậu mang tính hải dương điều hòa. Nhờ vậy thiên nhiên nước ta xanh tốt, khác các vùng hoang mạc cùng vĩ độ ở Tây Nam Á, Bắc Phi. Các phương án nhiễu sai: nước ta không có tính lục địa khô hạn hay ôn đới lạnh; mùa đông vẫn có mưa (mưa phùn ở miền Bắc, mưa lớn ở ven biển miền Trung). Mẹo nhớ: Biển = ẩm + điều hòa."
  },
  {
    "id": "G12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ sinh thái ven biển nào của nước ta phát triển mạnh nhất ở vùng cửa sông, bãi triều, đặc biệt là ở Nam Bộ?",
    "options": [
      "Rừng ngập mặn",
      "Rừng nhiệt đới thường xanh trên núi thấp",
      "Rừng thưa rụng lá (rừng khộp) ở Tây Nguyên",
      "Rừng thông cận nhiệt đới trên núi cao"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến Cần Giờ, Cà Mau: loại rừng mọc trên đất phù sa lầy mặn, chịu ngập nước triều.",
    "explanation": "Kiến thức nền: rừng ngập mặn là hệ sinh thái điển hình của vùng ven biển nhiệt đới, gồm các loài cây chịu mặn như đước, sú, vẹt, mắm, phát triển trên bãi triều bùn lầy và cửa sông; phát triển mạnh nhất ở Nam Bộ (Cà Mau, Cần Giờ, Bến Tre...) nhờ phù sa dày và biên độ triều lớn. Các phương án nhiễu sai: rừng thông cận nhiệt đới mọc trên vùng núi cao, khí hậu mát; rừng thưa rụng lá (rừng khộp) gắn với mùa khô rõ rệt ở Tây Nguyên; rừng nhiệt đới thường xanh phân bố trên đất liền, núi thấp, không chịu ngập mặn. Mẹo nhớ: cửa sông, bãi triều bùn lầy → đước, sú, vẹt → rừng ngập mặn."
  },
  {
    "id": "G12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng địa hình ven biển thuận lợi cho việc xây dựng các cảng nước sâu ở Duyên hải Nam Trung Bộ là:",
    "options": [
      "Các vịnh nước sâu kín gió",
      "Các bãi triều lầy rộng lớn",
      "Các đảo san hô ngoài khơi xa",
      "Các vùng cửa sông nông nhiều phù sa"
    ],
    "correctIndex": 0,
    "hint": "Nhớ đến Cam Ranh, Vân Phong, Dung Quất, những nơi có cảng nước sâu lớn của miền Trung.",
    "explanation": "Kiến thức nền: đường bờ biển Duyên hải Nam Trung Bộ khúc khuỷu, các nhánh núi đâm ra sát biển tạo nhiều vịnh, vũng nước sâu và kín gió như Cam Ranh, Vân Phong, Dung Quất, Quy Nhơn; tàu trọng tải lớn ra vào thuận lợi, rất thích hợp xây cảng nước sâu, cảng trung chuyển. Các phương án nhiễu sai: đảo san hô ngoài khơi xa cách đất liền, không thuận lợi cho cảng phục vụ hậu phương; bãi triều lầy và cửa sông nông nhiều phù sa dễ bồi lắng, độ sâu hạn chế, thích hợp hơn cho nuôi trồng thủy sản hoặc rừng ngập mặn. Mẹo nhớ: cảng nước sâu = vịnh sâu, kín gió."
  },
  {
    "id": "G12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoáng sản có trữ lượng lớn và giá trị kinh tế cao nhất ở vùng thềm lục địa nước ta hiện nay là:",
    "options": [
      "Bô-xít và a-pa-tít",
      "Vàng và thiếc",
      "Dầu mỏ và khí tự nhiên",
      "Than đá và sắt"
    ],
    "correctIndex": 2,
    "hint": "Tập trung nhiều ở các bể trầm tích Cửu Long, Nam Côn Sơn...",
    "explanation": "Kiến thức nền: thềm lục địa nước ta mở rộng, có nhiều bể trầm tích như Cửu Long, Nam Côn Sơn, Thổ Chu – Mã Lai, sông Hồng chứa dầu mỏ và khí tự nhiên (mỏ Bạch Hổ, Rạng Đông ở bể Cửu Long; mỏ khí Lan Tây – Lan Đỏ ở bể Nam Côn Sơn), là khoáng sản có giá trị nhất vùng biển, phục vụ công nghiệp năng lượng, hóa dầu và xuất khẩu. Các phương án nhiễu sai: bô-xít, a-pa-tít, vàng, thiếc, than đá, sắt đều được khai thác chủ yếu trên đất liền (Tây Nguyên, Lào Cai, Quảng Ninh, Thái Nguyên...). Mẹo nhớ: nói đến thềm lục địa là nghĩ ngay dầu khí."
  },
  {
    "id": "G12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng ven biển nào ở nước ta có điều kiện thuận lợi nhất để phát triển nghề làm muối?",
    "options": [
      "Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận)",
      "Ven biển Thanh Hóa – Nghệ An (Hậu Lộc, Diễn Châu)",
      "Ven biển Đồng bằng sông Cửu Long (Bạc Liêu, Cà Mau)",
      "Ven biển Quảng Ninh (Vân Đồn, Móng Cái)"
    ],
    "correctIndex": 0,
    "hint": "Nơi có số giờ nắng cao, ít sông lớn đổ ra biển và độ mặn nước biển cao.",
    "explanation": "Kiến thức nền: làm muối biển cần nền nhiệt cao, nhiều nắng, ít mưa, ít sông lớn đổ ra biển để nước biển có độ mặn cao. Duyên hải Nam Trung Bộ, nhất là Ninh Thuận (Cà Ná), Bình Thuận, Khánh Hòa, có lượng mưa thuộc loại thấp nhất cả nước, nhiều nắng, ít sông lớn nên là vùng muối lớn nhất. Các phương án nhiễu sai: Quảng Ninh và Thanh Hóa – Nghệ An mưa nhiều hơn, mùa đông có nhiều ngày âm u; ven biển Đồng bằng sông Cửu Long có nhiều cửa sông lớn nên độ mặn nước biển bị pha loãng, mùa mưa dài. Mẹo nhớ: muối = nắng nhiều + mưa ít → Nam Trung Bộ."
  },
  {
    "id": "G12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thiên tai ven biển nào thường xảy ra mạnh nhất ở vùng ven biển miền Trung nước ta?",
    "options": [
      "Bão, cát bay, cát chảy và sạt lở bờ biển",
      "Băng trôi và sương muối",
      "Động đất và sóng thần quy mô lớn hàng năm",
      "Triều cường do sông băng tan"
    ],
    "correctIndex": 0,
    "hint": "Dải cồn cát ven biển miền Trung dễ di chuyển khi có gió mạnh.",
    "explanation": "Kiến thức nền: dải ven biển miền Trung hẹp, đất nhiều cát, nằm đón các cơn bão từ Biển Đông nên thường chịu bão, nước dâng, sạt lở bờ biển; ở nhiều nơi, cồn cát bị gió thổi di chuyển (cát bay) hoặc chảy tràn khi có mưa lớn (cát chảy), lấn vào ruộng vườn, làng mạc. Các phương án nhiễu sai: nước ta không nằm trên đới động đất, sóng thần mạnh nên không xảy ra hằng năm; nước ta không có sông băng; băng trôi và sương muối là hiện tượng ở vùng vĩ độ cao hoặc núi cao phía Bắc, không phải thiên tai ven biển miền Trung. Mẹo nhớ: miền Trung = bão + cát bay + cát chảy + sạt lở."
  },
  {
    "id": "G12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Rừng ngập mặn ven biển có vai trò sinh thái quan trọng nhất là:",
    "options": [
      "Cung cấp gỗ quý xuất khẩu với khối lượng lớn cho công nghiệp chế biến",
      "Chắn sóng, bảo vệ bờ biển, chống xói lở và là nơi cư trú của nhiều loài thủy sản",
      "Ngăn chặn hoàn toàn gió mùa Đông Bắc thổi vào các vùng ven biển",
      "Làm tăng độ mặn của đất nông nghiệp ở các vùng đồng bằng ven biển"
    ],
    "correctIndex": 1,
    "hint": "Vai trò lá chắn xanh bảo vệ đê điều và đa dạng sinh học ven bờ.",
    "explanation": "Kiến thức nền: hệ rễ chằng chịt của đước, sú, vẹt giúp rừng ngập mặn giảm sức sóng và gió bão, giữ phù sa, chống xói lở bờ biển, bảo vệ đê điều; đồng thời là bãi đẻ, nơi cư trú và nuôi dưỡng nhiều loài tôm, cua, cá nên giữ vai trò then chốt trong đa dạng sinh học và nguồn lợi thủy sản. Các phương án nhiễu sai: rừng ngập mặn làm giảm chứ không làm tăng nhiễm mặn vào đất nội địa; giá trị chính không phải gỗ quý xuất khẩu; rừng không thể ngăn chặn hoàn toàn gió mùa Đông Bắc, chỉ làm giảm tác hại thiên tai ven biển. Mẹo nhớ: rừng ngập mặn = lá chắn xanh + ‘nhà’ của thủy sản."
  },
  {
    "id": "G12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngoài dầu khí, trên các bãi cát ven biển nước ta còn có loại khoáng sản nào có giá trị xuất khẩu?",
    "options": [
      "Cát thủy tinh và ti-tan (titan)",
      "Đá vôi làm nguyên liệu xi măng",
      "Bô-xít và quặng sắt nâu",
      "Than bùn và than nâu"
    ],
    "correctIndex": 0,
    "hint": "Tập trung nhiều ở ven biển Quảng Ninh, Khánh Hòa, Bình Thuận, Hà Tĩnh.",
    "explanation": "Kiến thức nền: ven biển nước ta có nhiều bãi cát chứa quặng ti-tan (như ở Hà Tĩnh, Bình Thuận...) và cát trắng giàu silic dùng làm thủy tinh, pha lê (như ở Vân Hải – Quảng Ninh, Cam Ranh – Khánh Hòa); đây là nguồn nguyên liệu cho công nghiệp và xuất khẩu. Các phương án nhiễu sai: đá vôi xi măng nằm ở các dãy núi đá vôi; bô-xít chủ yếu ở Tây Nguyên và vùng núi phía Bắc; than bùn tập trung ở các vùng trũng như U Minh, không phải trên bãi cát ven biển. Mẹo nhớ: bãi cát biển = cát trắng (thủy tinh) + ti-tan."
  },
  {
    "id": "G12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên chịu ảnh hưởng sâu sắc của biển Đông",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giải pháp quan trọng nhất để phòng chống hiện tượng cát bay, cát chảy ở vùng ven biển miền Trung là:",
    "options": [
      "Trồng rừng phi lao phòng hộ ven biển",
      "Xây tường bê tông cao dọc toàn bộ bờ biển",
      "Khai thác hết cát ven biển để xuất khẩu",
      "Chuyển toàn bộ dân cư lên vùng núi cao"
    ],
    "correctIndex": 0,
    "hint": "Biện pháp sinh học bền vững giữ cát hiệu quả.",
    "explanation": "Kiến thức nền: cát bay, cát chảy xảy ra khi gió mạnh hoặc mưa lớn làm cồn cát di chuyển, lấn vào đồng ruộng, làng mạc. Giải pháp bền vững nhất là biện pháp sinh học: trồng rừng phi lao và các cây chắn gió, giữ cát tạo thành đai phòng hộ ven biển, vừa cố định cát, vừa cải tạo đất, bảo vệ khu dân cư và sản xuất. Các phương án nhiễu sai: khai thác hết cát làm mất lá chắn tự nhiên, gây xói lở mạnh hơn; xây tường bê tông cao toàn tuyến rất tốn kém, khó thực hiện và làm biến đổi cảnh quan; di dời toàn bộ dân cư lên núi cao là không khả thi và không giải quyết tận gốc. Mẹo nhớ: cát di chuyển → trồng phi lao."
  },
  {
    "id": "G12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính chất nhiệt đới của khí hậu nước ta được quy định bởi yếu tố nào?",
    "options": [
      "Ảnh hưởng thường xuyên của các dòng biển lạnh chảy dọc ven bờ",
      "Hệ thống sông ngòi dày đặc làm tăng độ ẩm và nhiệt độ",
      "Địa hình phần lớn là đồng bằng thấp và bằng phẳng nên nền nhiệt cao",
      "Vị trí nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc"
    ],
    "correctIndex": 3,
    "hint": "Mỗi năm Mặt Trời lên thiên đỉnh hai lần, góc nhập xạ lớn.",
    "explanation": "Kiến thức nền: nước ta nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc nên quanh năm góc nhập xạ lớn, mỗi năm Mặt Trời lên thiên đỉnh hai lần; vì vậy tổng bức xạ lớn, cán cân bức xạ dương quanh năm, nhiệt độ trung bình năm trên 20°C (trừ vùng núi cao) và số giờ nắng cao, khoảng 1.400 – 3.000 giờ/năm. Các phương án nhiễu sai: dòng biển lạnh không phải nhân tố quy định tính nhiệt đới; địa hình đồng bằng và mạng lưới sông ngòi dày đặc ảnh hưởng đến địa hình, nguồn nước chứ không quyết định nền nhiệt. Mẹo nhớ: nhiệt đới = vị trí nội chí tuyến."
  },
  {
    "id": "G12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại đất chiếm diện tích lớn nhất ở vùng đồi núi nước ta là:",
    "options": [
      "Đất mặn, đất phèn",
      "Đất đen thảo nguyên",
      "Đất phù sa",
      "Đất feralit"
    ],
    "correctIndex": 3,
    "hint": "Quá trình hình thành đất đặc trưng trong điều kiện nhiệt ẩm cao, mưa nhiều.",
    "explanation": "Kiến thức nền: ở vùng đồi núi nhiệt ẩm, mưa nhiều nên quá trình feralit hóa diễn ra mạnh: đá mẹ bị phong hóa sâu, các chất bazơ dễ tan bị rửa trôi, oxit sắt và oxit nhôm tích tụ tạo đất feralit màu đỏ vàng, chua, nghèo mùn; đất feralit chiếm khoảng 65% diện tích lãnh thổ, thích hợp trồng cây công nghiệp, cây ăn quả và rừng. Các phương án nhiễu sai: đất phù sa tập trung ở đồng bằng; đất mặn, đất phèn gặp ở vùng ven biển, vùng trũng như đồng bằng sông Cửu Long; đất đen thảo nguyên là loại đất của vùng thảo nguyên ôn đới, không phải đặc trưng nước ta. Mẹo nhớ: đồi núi → feralit; đồng bằng → phù sa."
  },
  {
    "id": "G12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "application",
    "difficulty": "medium",
    "question": "Gió mùa Đông Bắc thổi vào nước ta vào mùa đông gây ra kiểu thời tiết nào ở miền Bắc?",
    "options": [
      "Nóng ẩm, có mưa rào và dông nhiệt lớn quanh năm trên khắp miền Bắc",
      "Lạnh giá kèm tuyết rơi dày bao phủ cả vùng đồng bằng suốt mùa đông",
      "Khô nóng như gió Lào, nhiệt độ cao liên tục trong suốt cả mùa đông",
      "Nửa đầu mùa đông lạnh khô, nửa sau mùa đông lạnh ẩm có mưa phùn"
    ],
    "correctIndex": 3,
    "hint": "Đầu mùa thổi qua lục địa Trung Hoa, cuối mùa thổi lệch qua biển.",
    "explanation": "Kiến thức nền: gió mùa Đông Bắc (khoảng tháng 11 đến tháng 4) có nguồn gốc từ cao áp Xi-bia. Nửa đầu mùa đông (tháng 11 – 1) khối khí lạnh đi qua lục địa nên lạnh khô; nửa sau mùa đông (tháng 2 – 4) khối khí lệch đông, đi qua biển nên ẩm, gây mưa phùn ở đồng bằng Bắc Bộ và Bắc Trung Bộ. Các phương án nhiễu sai: nóng ẩm mưa rào quanh năm là đặc điểm miền Nam; ở đồng bằng không có tuyết rơi dày (chỉ có băng giá, đôi khi có tuyết ở núi cao như Sa Pa, Mẫu Sơn); khô nóng là hiện tượng gió Lào ở đầu mùa hạ. Mẹo nhớ: đầu mùa lạnh khô, cuối mùa lạnh ẩm."
  },
  {
    "id": "G12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "application",
    "difficulty": "medium",
    "question": "Hiện tượng gió Tây khô nóng (gió Lào) ở đồng bằng ven biển Trung Bộ vào đầu mùa hạ là do:",
    "options": [
      "Gió mùa Tây Nam từ vịnh Bengan vượt qua dãy Trường Sơn bị biến tính trở nên khô nóng",
      "Gió mùa Đông Bắc thổi từ phương Bắc xuống, mang không khí khô từ lục địa",
      "Tín phong bán cầu Bắc thổi trực tiếp từ Biển Đông vào sườn đông Trường Sơn",
      "Hoạt động của bão nhiệt đới ngoài khơi làm không khí bị nén lại và nóng lên rồi thổi vào đất liền"
    ],
    "correctIndex": 0,
    "hint": "Hiệu ứng phơn khi gió ẩm vượt núi cao trút mưa ở sườn Tây rồi tràn xuống sườn Đông.",
    "explanation": "Kiến thức nền: đầu mùa hạ, gió mùa Tây Nam từ vịnh Bengan rất ẩm thổi vào gây mưa ở sườn Tây Trường Sơn và Tây Nguyên; khi vượt núi xuống sườn Đông, không khí hạ thấp, bị nén nóng lên và mất hết hơi ẩm (hiệu ứng phơn), trở thành gió Tây khô nóng ở ven biển Trung Bộ và một phần Tây Bắc. Các phương án nhiễu sai: bão nhiệt đới gây mưa lớn, gió mạnh chứ không gây khô nóng; gió thổi từ Biển Đông vào là gió ẩm; gió mùa Đông Bắc hoạt động vào mùa đông và gây lạnh. Mẹo nhớ: lên núi thì ẩm trút mưa, xuống núi thì khô nóng (phơn)."
  },
  {
    "id": "G12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "application",
    "difficulty": "medium",
    "question": "Chế độ nước của sông ngòi nước ta mang tính chất gì?",
    "options": [
      "Thất thường, phân hóa thành mùa lũ và mùa cạn rõ rệt theo nhịp điệu mưa",
      "Cạn kiệt hoàn toàn vào mùa hạ do nhiệt độ cao và bốc hơi mạnh",
      "Chỉ có một mùa lũ kéo dài suốt 12 tháng, không có mùa cạn rõ rệt",
      "Điều hòa quanh năm nhờ nguồn nước do tuyết tan trên các núi cao ở phía Bắc cung cấp"
    ],
    "correctIndex": 0,
    "hint": "Sông ngòi nước ta chủ yếu do nước mưa cung cấp.",
    "explanation": "Kiến thức nền: sông ngòi nước ta chủ yếu được cung cấp bằng nước mưa nên chế độ nước theo mùa và thất thường, bám sát nhịp điệu mưa; mùa lũ chiếm khoảng 70 – 80% lượng nước cả năm, mùa cạn nước ít, mực nước thấp. Các phương án nhiễu sai: sông không cạn kiệt hoàn toàn vào mùa hạ vì đó thường là mùa mưa của nhiều vùng; nước ta không có nguồn nước tuyết tan nên chế độ nước không điều hòa quanh năm; nói một mùa lũ kéo dài 12 tháng trái với khái niệm mùa và thực tế có mùa cạn. Mẹo nhớ: mưa quyết định nước sông, mưa theo mùa thì lũ – cạn cũng theo mùa."
  },
  {
    "id": "G12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao vùng đồng bằng ven biển miền Trung lại có mùa mưa lệch sang thu – đông?",
    "options": [
      "Do không chịu ảnh hưởng của biển nên lượng mưa lệch về cuối năm",
      "Do có nhiều núi đá vôi giữ nước nên mưa tập trung vào thu – đông",
      "Do gió mùa Tây Nam thổi mạnh nhất vào tháng 11 và mang theo nhiều hơi ẩm gây mưa cho Trung Bộ",
      "Gió Đông Bắc gặp bức chắn Trường Sơn, cùng bão và dải hội tụ nhiệt đới"
    ],
    "correctIndex": 3,
    "hint": "Mùa hạ miền Trung chịu hiệu ứng phơn khô nóng; từ tháng 9 – 12 đón gió từ biển vào.",
    "explanation": "Kiến thức nền: vào thu – đông (khoảng tháng 9 đến tháng 12), gió Đông Bắc thổi qua Biển Đông mang theo nhiều hơi ẩm gặp dãy Trường Sơn đón gió, cộng với bão, áp thấp nhiệt đới và dải hội tụ nhiệt đới hoạt động mạnh nên ven biển Trung Bộ mưa lớn, dễ có lũ lụt; còn mùa hạ thì khô nóng do hiệu ứng phơn của gió Tây Nam. Các phương án nhiễu sai: đồng bằng ven biển sát Biển Đông nên chịu ảnh hưởng của biển rất rõ; núi đá vôi không quyết định mùa mưa; gió mùa Tây Nam thổi mạnh vào mùa hạ chứ không phải tháng 11. Mẹo nhớ: Trung Bộ mưa thu – đông, mùa hạ khô nóng."
  },
  {
    "id": "G12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quá trình feralit ở nước ta diễn ra mạnh mẽ dẫn đến tích tụ các oxit nào làm đất có màu đỏ vàng?",
    "options": [
      "Chất mùn hữu cơ màu đen do phân giải xác thực vật",
      "Muối natri clorua do nước biển xâm nhập vào đất",
      "Oxit sắt (Fe₂O₃) và oxit nhôm (Al₂O₃)",
      "Oxit canxi và oxit magie do đá vôi phân giải"
    ],
    "correctIndex": 2,
    "hint": "Mưa nhiều rửa trôi các chất bazơ dễ tan (Ca²⁺, Mg²⁺, K⁺).",
    "explanation": "Kiến thức nền: trong điều kiện nhiệt ẩm cao, đá mẹ phong hóa mạnh, mưa nhiều rửa trôi các chất bazơ dễ tan (Ca²⁺, Mg²⁺, K⁺); còn lại tích tụ các oxit sắt (Fe₂O₃) và oxit nhôm (Al₂O₃) có màu đỏ vàng, làm đất chua và nghèo mùn. Các phương án nhiễu sai: chất mùn hữu cơ có màu đen, thường nhiều ở đất đen, đất rừng, không phải sản phẩm của feralit hóa (đất feralit nghèo mùn); natri clorua gắn với đất mặn ven biển; oxit canxi và magie thuộc nhóm bazơ chính là những chất bị rửa trôi. Mẹo nhớ: Fe + Al tích tụ → đỏ vàng; mất Ca, Mg → đất chua."
  },
  {
    "id": "G12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biểu hiện của tính chất nhiệt đới ẩm gió mùa qua địa hình nước ta là:",
    "options": [
      "Băng hà bào mòn tạo ra các vịnh hẹp và sâu ở ven bờ biển nước ta",
      "Xâm thực mạnh ở miền núi (địa hình cax-tơ, khe rãnh) và bồi tụ nhanh ở đồng bằng",
      "Sa mạc hóa diễn ra mạnh trên toàn lãnh thổ làm địa hình bị cát phủ kín và mất lớp thực vật",
      "Địa hình ổn định, hầu như không biến đổi qua các giai đoạn lịch sử"
    ],
    "correctIndex": 1,
    "hint": "Mưa lớn tập trung theo mùa trên địa hình dốc và đá vôi.",
    "explanation": "Kiến thức nền: nhiệt ẩm cao, mưa lớn tập trung theo mùa trên địa hình dốc làm quá trình xâm thực mạnh ở miền núi (khe rãnh, đất trượt, địa hình cax-tơ ở vùng đá vôi) và quá trình bồi tụ nhanh ở hạ lưu các sông, mở rộng đồng bằng châu thổ; xâm thực – bồi tụ là quá trình chủ yếu hình thành địa hình hiện nay. Các phương án nhiễu sai: sa mạc hóa không xảy ra trên toàn lãnh thổ vì khí hậu ẩm; băng hà bào mòn tạo vịnh hẹp là đặc điểm của vùng vĩ độ cao; địa hình luôn biến đổi do xâm thực – bồi tụ chứ không đứng yên. Mẹo nhớ: núi bị bào mòn, đồng bằng được bồi đắp."
  },
  {
    "id": "G12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hệ sinh thái rừng nguyên sinh đặc trưng cho khí hậu nhiệt đới ẩm gió mùa ở nước ta là:",
    "options": [
      "Rừng lá kim tai-ga thuộc đới khí hậu ôn đới lạnh",
      "Rừng cây bụi gai thuộc cảnh quan hoang mạc khô",
      "Đài nguyên rêu và địa y ở vùng giáp cực",
      "Rừng rậm nhiệt đới ẩm lá rộng thường xanh"
    ],
    "correctIndex": 3,
    "hint": "Rừng nhiều tầng tán, thành phần loài phong phú, xanh quanh năm.",
    "explanation": "Kiến thức nền: nhiệt ẩm dồi dào là điều kiện hình thành rừng rậm nhiệt đới ẩm lá rộng thường xanh, nhiều tầng tán, thành phần loài rất phong phú, cây thân gỗ cao, xanh quanh năm; đây là cảnh quan tiêu biểu của thiên nhiên nhiệt đới ẩm gió mùa (còn lại nhiều ở các vườn quốc gia, khu bảo tồn). Các phương án nhiễu sai: rừng lá kim tai-ga gắn với đới khí hậu lạnh ôn đới – hàn đới; đài nguyên rêu và địa y ở vùng cực, rừng cây bụi gai ở vùng hoang mạc khô hạn, đều không phù hợp với khí hậu nóng ẩm. Mẹo nhớ: nóng ẩm → rừng thường xanh, rậm rạp, nhiều tầng."
  },
  {
    "id": "G12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên nhiệt đới ẩm gió mùa: Khí hậu, sông ngòi và thổ nhưỡng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong nông nghiệp, khí hậu nhiệt đới ẩm gió mùa cho phép nước ta phát triển nền nông nghiệp nào?",
    "options": [
      "Không thể phát triển cây công nghiệp lâu năm vì mùa mưa kéo dài, đất bị rửa trôi mạnh và thiếu ánh sáng",
      "Chỉ canh tác được duy nhất một vụ lúa mỗi năm do mùa mưa và mùa khô phân hóa rõ",
      "Nền nông nghiệp lúa nước, tăng vụ, đa dạng hóa cây trồng vật nuôi (kể cả cây cận nhiệt, ôn đới)",
      "Chỉ trồng được cây trồng ôn đới trên toàn lãnh thổ nhờ có mùa đông lạnh ở miền Bắc"
    ],
    "correctIndex": 2,
    "hint": "Nguồn nhiệt ẩm dồi dào kết hợp phân hóa mùa đông lạnh ở phía Bắc.",
    "explanation": "Kiến thức nền: nguồn nhiệt – ẩm – ánh sáng dồi dào giúp nước ta phát triển nền nông nghiệp lúa nước, tăng vụ, xen canh, thâm canh và sản xuất quanh năm; phân hóa theo mùa và độ cao (mùa đông lạnh ở miền Bắc, vùng núi mát mẻ) cho phép trồng thêm cây cận nhiệt, ôn đới, tạo nên cơ cấu cây trồng, vật nuôi đa dạng. Các phương án nhiễu sai: cây công nghiệp (cà phê, cao su, chè...) lại là thế mạnh của nước ta; cây nhiệt đới mới là cây trồng chủ yếu chứ không phải chỉ cây ôn đới; nhiều nơi trồng 2 – 3 vụ lúa mỗi năm chứ không chỉ một vụ. Mẹo nhớ: nhiệt ẩm cao → tăng vụ, đa dạng hóa."
  },
  {
    "id": "G12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ranh giới tự nhiên phân chia miền khí hậu phía Bắc và miền khí hậu phía Nam nước ta là:",
    "options": [
      "Dãy núi Hoàng Liên Sơn ở miền Tây Bắc",
      "Dãy núi Bạch Mã (khoảng vĩ tuyến 16°B)",
      "Sông Hồng, dòng sông lớn nhất ở Bắc Bộ",
      "Dãy núi Hoành Sơn (khoảng vĩ tuyến 18°B)"
    ],
    "correctIndex": 1,
    "hint": "Nằm giữa Thừa Thiên Huế và Đà Nẵng.",
    "explanation": "Kiến thức nền: dãy Bạch Mã (khoảng vĩ tuyến 16°B) chạy ngang ra sát biển, ngăn cản ảnh hưởng của gió mùa Đông Bắc xuống phía nam, là ranh giới phân hóa khí hậu Bắc – Nam: phía bắc có mùa đông lạnh, phía nam nóng quanh năm. Các phương án nhiễu sai: dãy Hoành Sơn (khoảng 18°B) là ranh giới Hà Tĩnh – Quảng Bình, chỉ có ý nghĩa phụ chứ không phải ranh giới chính của hai miền khí hậu; sông Hồng không chắn gió; Hoàng Liên Sơn là dãy núi cao phía Tây Bắc, chắn gió mùa Đông Bắc làm Tây Bắc ấm hơn Đông Bắc. Mẹo nhớ: Bạch Mã – khoảng 16°B."
  },
  {
    "id": "G12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần lãnh thổ phía Bắc (từ dãy Bạch Mã trở ra) có đặc trưng khí hậu nào?",
    "options": [
      "Khí hậu hoang mạc khô nóng với lượng mưa rất thấp và biên độ nhiệt ngày lớn",
      "Ôn đới hải dương mát mẻ quanh năm, không có mùa hạ nóng bức rõ rệt",
      "Nhiệt đới ẩm gió mùa có mùa đông lạnh (2–3 tháng nhiệt độ dưới 18°C)",
      "Cận xích đạo gió mùa, nóng quanh năm, không có mùa đông lạnh rõ rệt"
    ],
    "correctIndex": 2,
    "hint": "Chịu tác động trực tiếp của gió mùa Đông Bắc.",
    "explanation": "Kiến thức nền: từ dãy Bạch Mã trở ra, khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh kéo dài khoảng 2 – 3 tháng với nhiệt độ trung bình tháng dưới 18°C do tác động của gió mùa Đông Bắc, mùa hạ nóng ẩm mưa nhiều, biên độ nhiệt năm lớn. Các phương án nhiễu sai: khí hậu hoang mạc khô nóng không phù hợp với lượng mưa lớn; ôn đới hải dương mát quanh năm không tồn tại ở đồng bằng thấp của nước ta; cận xích đạo gió mùa nóng quanh năm là đặc điểm của phần lãnh thổ phía Nam. Mẹo nhớ: Bắc = nhiệt đới có mùa đông lạnh; Nam = nóng quanh năm."
  },
  {
    "id": "G12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "application",
    "difficulty": "medium",
    "question": "Phần lãnh thổ phía Nam (từ dãy Bạch Mã trở vào) có khí hậu mang tính chất gì?",
    "options": [
      "Ôn đới lục địa có tuyết rơi, mùa đông kéo dài trên 4 tháng",
      "Mưa phùn kéo dài suốt mùa đông và chịu tác động trực tiếp của gió mùa Đông Bắc",
      "Cận xích đạo gió mùa, nóng quanh năm với hai mùa mưa – khô rõ rệt",
      "Nhiệt đới có mùa đông rất lạnh, nhiệt độ có khi xuống dưới 0°C ở đồng bằng"
    ],
    "correctIndex": 2,
    "hint": "Biên độ nhiệt năm nhỏ, nhiệt độ trung bình năm trên 25°C.",
    "explanation": "Kiến thức nền: từ Bạch Mã trở vào, dãy núi chắn bớt gió mùa Đông Bắc nên hầu như không có mùa đông lạnh; nhiệt độ trung bình năm trên 25°C, biên độ nhiệt năm nhỏ, khí hậu mang tính cận xích đạo gió mùa với hai mùa mưa – khô phân hóa rõ. Các phương án nhiễu sai: ôn đới lục địa có tuyết rơi là khí hậu của vĩ độ cao, xa lạ với nước ta; nhiệt đới có mùa đông rất lạnh là đặc điểm của phần lãnh thổ phía Bắc; mưa phùn kéo dài suốt mùa đông chỉ có ở Bắc Bộ và Bắc Trung Bộ. Mẹo nhớ: Nam = nóng quanh năm, hai mùa mưa – khô."
  },
  {
    "id": "G12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "application",
    "difficulty": "medium",
    "question": "Thiên nhiên nước ta phân hóa theo chiều Đông – Tây gồm 3 dải rõ rệt là:",
    "options": [
      "Vùng biển và thềm lục địa, vùng đồng bằng ven biển, vùng đồi núi",
      "Đông Bắc, Tây Bắc, Đồng bằng sông Hồng và Tây Nguyên",
      "Miền Bắc và Đông Bắc Bắc Bộ, Tây Bắc và Bắc Trung Bộ, Nam Bộ",
      "Đai nhiệt đới, đai cận nhiệt và đai ôn đới gió mùa trên núi theo độ cao địa hình"
    ],
    "correctIndex": 0,
    "hint": "Đi từ Biển Đông vào sâu trong nội địa.",
    "explanation": "Kiến thức nền: theo chiều Đông – Tây, đi từ Biển Đông vào nội địa có ba dải: vùng biển và thềm lục địa (nhiều đảo, vịnh, đặc trưng biển nhiệt đới), vùng đồng bằng ven biển (đồng bằng châu thổ, cồn cát, đầm phá) và vùng đồi núi (địa hình đa dạng, nhiều cảnh quan rừng). Các phương án nhiễu sai: ba đai nhiệt đới – cận nhiệt – ôn đới là phân hóa theo độ cao; miền Bắc – Trung – Nam là phân hóa theo chiều Bắc – Nam; Đông Bắc, Tây Bắc, Tây Nguyên chỉ là các vùng lãnh thổ chứ không phải các dải phân hóa Đông – Tây. Mẹo nhớ: biển → đồng bằng → đồi núi."
  },
  {
    "id": "G12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu tạo nên sự đối lập về mùa mưa và mùa khô giữa Tây Nguyên và sườn Đông Trường Sơn là:",
    "options": [
      "Sự chênh lệch vĩ độ lớn giữa hai khu vực dẫn tới chênh lệch bức xạ mặt trời",
      "Sự khác biệt về loại đất giữa hai bên, đất badan giữ nước còn đất cát thì không",
      "Ảnh hưởng của dòng biển lạnh ngoài khơi làm giảm lượng mưa ở ven biển",
      "Tác động của dãy Trường Sơn kết hợp với hướng gió mùa Tây Nam và gió Đông Bắc"
    ],
    "correctIndex": 3,
    "hint": "Khi Tây Nguyên mưa nhiều (mùa hạ) thì ven biển Nam Trung Bộ khô nóng, và ngược lại vào thu đông.",
    "explanation": "Kiến thức nền: dãy Trường Sơn đóng vai trò bức chắn địa hình. Mùa hạ, gió mùa Tây Nam gây mưa cho sườn Tây (Tây Nguyên có mùa mưa vào khoảng tháng 5 – 10) rồi khô nóng khi xuống sườn Đông; thu – đông, gió Đông Bắc thổi từ biển vào gây mưa lớn cho ven biển Nam Trung Bộ trong khi Tây Nguyên bước vào mùa khô. Nhờ đó hai sườn có mùa mưa – mùa khô trái ngược nhau. Các phương án nhiễu sai: chênh lệch vĩ độ giữa hai khu vực không đáng kể; dòng biển lạnh không đóng vai trò chính; loại đất chỉ là hệ quả của khí hậu chứ không phải nguyên nhân. Mẹo nhớ: Tây Nguyên mưa mùa hạ, ven biển mưa thu – đông."
  },
  {
    "id": "G12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo độ cao địa hình, thiên nhiên nước ta chia thành 3 đai cao nào?",
    "options": [
      "Đai nhiệt đới gió mùa, đai cận nhiệt đới gió mùa trên núi, đai ôn đới gió mùa trên núi",
      "Đai ven biển, đai nội địa và đai hải đảo phân bố theo vị trí gần xa biển",
      "Đai đồng bằng thấp, đai trung du và đai cao nguyên xếp tầng theo độ cao",
      "Đai xích đạo gió mùa, đai nhiệt đới gió mùa trên núi, đai cận cực trên núi cao quanh năm có tuyết"
    ],
    "correctIndex": 0,
    "hint": "Nhiệt độ giảm khoảng 0,6°C khi lên cao 100 m.",
    "explanation": "Kiến thức nền: theo độ cao, thiên nhiên nước ta có ba đai: đai nhiệt đới gió mùa (miền Bắc dưới 600 – 700 m, miền Nam dưới 900 – 1.000 m), đai cận nhiệt đới gió mùa trên núi (đến khoảng 2.600 m) và đai ôn đới gió mùa trên núi (trên 2.600 m, chỉ có ở Hoàng Liên Sơn). Nhiệt độ giảm khoảng 0,6°C khi lên cao 100 m nên mỗi đai có khí hậu, đất, sinh vật khác nhau. Các phương án nhiễu sai: đai xích đạo và đai cực không có ở nước ta (nằm trong đới nóng); đồng bằng – trung du – cao nguyên là các dạng địa hình; đai ven biển – nội địa – hải đảo là cách phân theo vị trí. Mẹo nhớ: nhiệt đới → cận nhiệt → ôn đới."
  },
  {
    "id": "G12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đai ôn đới gió mùa trên núi (độ cao trên 2.600 m) ở nước ta chỉ xuất hiện ở đâu?",
    "options": [
      "Dãy Hoàng Liên Sơn (miền Tây Bắc)",
      "Dãy Bạch Mã ở khu vực miền Trung",
      "Cao nguyên Lâm Viên ở Nam Tây Nguyên",
      "Vùng núi Đông Bắc với các cánh cung lớn"
    ],
    "correctIndex": 0,
    "hint": "Đai này cần núi rất cao, chỉ có ở nơi có đỉnh núi cao nhất cả nước.",
    "explanation": "Kiến thức nền: đai ôn đới gió mùa trên núi bắt đầu từ độ cao trên 2.600 m, nhiệt độ quanh năm dưới 15°C, mùa đông xuống dưới 5°C; ở nước ta chỉ có dãy Hoàng Liên Sơn có nhiều đỉnh vượt ngưỡng này (Phan-xi-păng hơn 3.100 m), với thực vật điển hình như đỗ quyên, lãnh sam, thiết sam. Các phương án nhiễu sai: vùng núi Đông Bắc chủ yếu là đồi núi thấp, không có đỉnh nào vượt 2.600 m; cao nguyên Lâm Viên cao khoảng 1.500 m; dãy Bạch Mã chỉ cao khoảng 1.400 m, đều thấp hơn nhiều so với ngưỡng 2.600 m. Mẹo nhớ: ôn đới trên núi = Hoàng Liên Sơn."
  },
  {
    "id": "G12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao độ cao giới hạn trên của đai nhiệt đới gió mùa ở miền Bắc (600–700 m) lại thấp hơn miền Nam (900–1.000 m)?",
    "options": [
      "Vì miền Bắc không giáp biển nên nhiệt độ giảm nhanh theo độ cao",
      "Vì miền Bắc có địa hình núi thấp hơn miền Nam nên đai nhiệt đới bị thu hẹp",
      "Vì miền Nam gần xích đạo nên hầu như không có rừng và núi cao",
      "Vì nền nhiệt trung bình ở miền Bắc thấp hơn miền Nam (do có mùa đông lạnh)"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt độ chân núi thấp hơn thì lên độ cao nhỏ hơn đã đạt ngưỡng cận nhiệt.",
    "explanation": "Kiến thức nền: nhiệt độ giảm theo độ cao (khoảng 0,6°C/100 m). Miền Bắc có mùa đông lạnh nên nền nhiệt thấp hơn; vì vậy chỉ cần lên 600 – 700 m đã đạt ngưỡng nhiệt của đai cận nhiệt, còn miền Nam nóng quanh năm hơn nên phải lên 900 – 1.000 m mới có điều kiện tương tự. Nhiệt độ ở chân núi càng thấp thì ranh giới các đai càng hạ thấp. Các phương án nhiễu sai: miền Nam vẫn có rừng rậm và nhiều núi, cao nguyên (Trường Sơn Nam, Tây Nguyên); miền Bắc vẫn giáp biển (Quảng Ninh, Hải Phòng...); số lượng núi cao không quyết định độ cao giới hạn của đai nhiệt. Mẹo nhớ: nền nhiệt chân núi thấp → ranh giới đai hạ thấp."
  },
  {
    "id": "G12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở miền Bắc và Đông Bắc Bắc Bộ, thiên nhiên có đặc điểm nổi bật là:",
    "options": [
      "Chịu ảnh hưởng mạnh nhất của gió mùa Đông Bắc nên mùa đông đến sớm và lạnh nhất cả nước",
      "Địa hình cao nhất cả nước với hướng núi chủ yếu Tây Bắc – Đông Nam",
      "Khí hậu cận xích đạo nóng quanh năm với hai mùa mưa – khô rõ rệt",
      "Không có các cánh cung núi, địa hình thấp phẳng nên gió mùa Đông Bắc ít ảnh hưởng đến vùng này"
    ],
    "correctIndex": 0,
    "hint": "Các cánh cung mở ra phía Bắc đón gió mùa Đông Bắc.",
    "explanation": "Kiến thức nền: ở miền Bắc, nhất là Đông Bắc Bắc Bộ, các cánh cung núi mở rộng về phía bắc, đón trực tiếp gió mùa Đông Bắc nên mùa đông đến sớm, kết thúc muộn và lạnh nhất cả nước, có sương muối, băng giá ở vùng núi; thiên nhiên mang nét nhiệt đới ẩm gió mùa có mùa đông lạnh, nhiều loài cây cận nhiệt. Các phương án nhiễu sai: vùng này nổi bật với bốn cánh cung (Sông Gâm, Ngân Sơn, Bắc Sơn, Đông Triều); khí hậu cận xích đạo nóng quanh năm là của phần lãnh thổ phía Nam; địa hình cao nhất hướng Tây Bắc – Đông Nam là vùng núi Tây Bắc. Mẹo nhớ: cánh cung mở rộng → đón gió Đông Bắc → lạnh nhất."
  },
  {
    "id": "G12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thiên nhiên phân hóa đa dạng: Phân hóa Bắc - Nam và Đông - Tây",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sự phân hóa thiên nhiên đa dạng mang lại ý nghĩa kinh tế nào cho Việt Nam?",
    "options": [
      "Tạo cơ sở phát triển cơ cấu kinh tế đa dạng với nhiều loại nông sản và nhiều loại hình du lịch",
      "Khiến mọi vùng đều có điều kiện tự nhiên giống hệt nhau, không cần chuyên môn hóa",
      "Làm mất đi sự giao lưu kinh tế giữa các vùng vì mỗi vùng có điều kiện tự nhiên khác nhau quá nhiều",
      "Bắt buộc cả nước chỉ trồng duy nhất một loại cây lương thực để dễ quản lí sản xuất"
    ],
    "correctIndex": 0,
    "hint": "Mỗi vùng, mỗi đai cao có thế mạnh sản phẩm đặc thù khác nhau.",
    "explanation": "Kiến thức nền: thiên nhiên phân hóa theo Bắc – Nam, Đông – Tây và độ cao tạo nên nhiều vùng sinh thái, cảnh quan khác nhau, mỗi vùng có thế mạnh riêng: miền Bắc trồng được cả cây cận nhiệt, ôn đới vụ đông, miền Nam trồng cây nhiệt đới quanh năm, vùng núi cao thích hợp chè, dược liệu và du lịch nghỉ dưỡng; nhờ đó nước ta xây dựng được cơ cấu kinh tế đa dạng và nhiều loại hình du lịch. Các phương án nhiễu sai: phân hóa tự nhiên thúc đẩy chứ không làm mất giao lưu giữa các vùng; không hề buộc cả nước chỉ trồng một loại cây; các vùng khác biệt chứ không giống hệt nhau về điều kiện tự nhiên. Mẹo nhớ: phân hóa → đa dạng sản phẩm, đa dạng du lịch."
  },
  {
    "id": "G12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại rừng nào ở nước ta có mục đích chủ yếu là bảo vệ nguồn nước, bảo vệ đất, chống xói mòn và chắn cát ven biển?",
    "options": [
      "Rừng phòng hộ",
      "Rừng sản xuất",
      "Rừng trồng công nghiệp",
      "Rừng đặc dụng"
    ],
    "correctIndex": 0,
    "hint": "Hãy phân biệt chức năng: bảo vệ môi trường, bảo tồn thiên nhiên hay khai thác kinh tế.",
    "explanation": "Kiến thức nền: rừng nước ta chia thành ba loại. Rừng phòng hộ (rừng đầu nguồn, rừng chắn gió, chắn cát bay, chắn sóng ven biển) có chức năng bảo vệ nguồn nước, đất, chống xói mòn, hạn chế thiên tai và điều hòa khí hậu; rừng đặc dụng nhằm bảo tồn thiên nhiên và nguồn gen; rừng sản xuất cung cấp gỗ và lâm sản. Các phương án nhiễu sai: rừng sản xuất và rừng trồng công nghiệp phục vụ khai thác kinh tế; rừng đặc dụng thiên về bảo tồn đa dạng sinh học và nghiên cứu khoa học. Mẹo nhớ: phòng hộ = phòng thiên tai; đặc dụng = bảo tồn đặc biệt; sản xuất = khai thác."
  },
  {
    "id": "G12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các vườn quốc gia và khu dự trữ thiên nhiên thuộc loại rừng nào?",
    "options": [
      "Rừng ngập mặn sản xuất",
      "Rừng phòng hộ",
      "Rừng đặc dụng",
      "Rừng sản xuất"
    ],
    "correctIndex": 2,
    "hint": "Mục đích bảo tồn thiên nhiên, nguồn gen sinh vật và nghiên cứu khoa học.",
    "explanation": "Kiến thức nền: rừng đặc dụng gồm các vườn quốc gia (Cúc Phương, Cát Tiên, Phong Nha – Kẻ Bàng...), khu dự trữ thiên nhiên, khu bảo tồn loài – sinh cảnh và khu bảo vệ cảnh quan; mục đích chính là bảo tồn hệ sinh thái, nguồn gen, nghiên cứu khoa học và du lịch sinh thái. Các phương án nhiễu sai: rừng sản xuất để khai thác gỗ, lâm sản; rừng phòng hộ nhằm bảo vệ nguồn nước, đất và môi trường; ‘rừng ngập mặn sản xuất’ không phải là loại rừng gắn với các vườn quốc gia, khu bảo tồn. Mẹo nhớ: vườn quốc gia, khu bảo tồn thiên nhiên = rừng đặc dụng."
  },
  {
    "id": "G12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp hiệu quả nhất để chống xói mòn đất trên đất dốc ở vùng đồi núi nước ta là:",
    "options": [
      "Canh tác độc canh cây ngắn ngày theo hướng dốc của sườn núi",
      "Đốt nương làm rẫy, luân canh ngắn ngày trên sườn dốc",
      "Phá bỏ rừng phòng hộ để mở rộng đất canh tác",
      "Làm ruộng bậc thang, trồng cây theo băng và áp dụng mô hình nông – lâm kết hợp"
    ],
    "correctIndex": 3,
    "hint": "Giữ độ che phủ thực vật và giảm tốc độ dòng chảy trên sườn dốc.",
    "explanation": "Kiến thức nền: ở vùng đồi núi, mưa lớn tập trung theo mùa và độ dốc cao làm đất dễ bị xói mòn, rửa trôi. Biện pháp hiệu quả là giữ lớp phủ thực vật và giảm tốc độ dòng chảy: làm ruộng bậc thang, đào hố vảy cá, trồng cây theo băng hoặc theo đường đồng mức, áp dụng nông – lâm kết hợp, trồng rừng phòng hộ. Các phương án nhiễu sai: đốt nương làm rẫy làm mất rừng, đất nhanh bạc màu; canh tác độc canh theo hướng dốc khiến nước chảy mạnh, tăng xói mòn; phá rừng phòng hộ làm mất lá chắn bảo vệ đất. Mẹo nhớ: sườn dốc → giữ nước, giữ đất → bậc thang, theo đường đồng mức."
  },
  {
    "id": "G12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao tài nguyên sinh vật nước ta bị suy giảm nghiêm trọng trong quá khứ?",
    "options": [
      "Do khí hậu nước ta quá lạnh",
      "Do khai thác quá mức, thu hẹp diện tích rừng tự nhiên và ô nhiễm môi trường",
      "Do các loài sinh vật bản địa đều không thích nghi được với khí hậu nhiệt đới ẩm",
      "Do nước ta không có vườn quốc gia nào"
    ],
    "correctIndex": 1,
    "hint": "Nguyên nhân chủ yếu xuất phát từ tác động thiếu bền vững của con người.",
    "explanation": "Kiến thức nền: tài nguyên sinh vật nước ta suy giảm chủ yếu do con người: khai thác gỗ và lâm sản quá mức, săn bắt, đánh bắt hủy diệt, chuyển đất rừng sang đất nông nghiệp, cháy rừng, thu hẹp rừng tự nhiên và ô nhiễm môi trường; nhiều loài quý hiếm có nguy cơ tuyệt chủng. Các phương án nhiễu sai: khí hậu nhiệt đới nóng ẩm thuận lợi cho sinh vật phát triển chứ không quá lạnh; nước ta có hệ thống vườn quốc gia và khu bảo tồn; sinh vật bản địa vốn thích nghi tốt với khí hậu nhiệt đới ẩm. Mẹo nhớ: suy giảm tài nguyên sinh vật = tác động của con người."
  },
  {
    "id": "G12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vấn đề lớn nhất trong sử dụng tài nguyên nước ở nước ta hiện nay là:",
    "options": [
      "Nước ta hoàn toàn không có sông ngòi nên phải dựa vào nước ngầm",
      "Nước sông luôn đóng băng vào mùa đông nên không thể khai thác phục vụ sản xuất",
      "Không có mưa vào mùa hạ nên các hồ chứa luôn trong tình trạng cạn nước",
      "Ngập lụt vào mùa mưa, thiếu nước vào mùa khô và tình trạng ô nhiễm nguồn nước"
    ],
    "correctIndex": 3,
    "hint": "Nguồn nước phân bố không đều theo mùa và chịu áp lực chất thải.",
    "explanation": "Kiến thức nền: nguồn nước mặt của nước ta khá phong phú nhưng phân bố không đều theo mùa và theo vùng: mùa mưa dễ gây lũ lụt, ngập úng; mùa khô thiếu nước, hạn hán, xâm nhập mặn (nhất là ở Đồng bằng sông Cửu Long); đồng thời nhiều sông, kênh rạch bị ô nhiễm do nước thải sinh hoạt, công nghiệp và nông nghiệp. Các phương án nhiễu sai: sông không đóng băng vì khí hậu nhiệt đới; nước ta có mạng lưới sông ngòi dày đặc; mùa hạ lại là mùa mưa chủ yếu của nhiều vùng. Mẹo nhớ: ba vấn đề của nước – lũ, hạn, ô nhiễm."
  },
  {
    "id": "G12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "application",
    "difficulty": "medium",
    "question": "Sách Đỏ Việt Nam được ban hành nhằm mục đích chính là:",
    "options": [
      "Thống kê sản lượng lúa gạo, thủy sản và lâm sản hàng năm của cả nước",
      "Cảnh báo và bảo vệ các loài động, thực vật quý hiếm có nguy cơ tuyệt chủng",
      "Hướng dẫn kĩ thuật đánh bắt cá bằng chất nổ để tăng sản lượng khai thác thủy sản",
      "Liệt kê các mỏ khoáng sản được phép khai thác tự do không cần giấy phép"
    ],
    "correctIndex": 1,
    "hint": "Danh lục các loài sinh vật nguy cấp cần ưu tiên bảo vệ.",
    "explanation": "Kiến thức nền: Sách Đỏ Việt Nam là danh lục ghi lại các loài động vật, thực vật quý hiếm, nguy cấp có nguy cơ tuyệt chủng, làm cơ sở để Nhà nước xây dựng biện pháp bảo vệ, hạn chế hoặc cấm khai thác, săn bắt, buôn bán các loài này. Các phương án nhiễu sai: thống kê sản lượng lúa gạo là nhiệm vụ của ngành thống kê, nông nghiệp; đánh bắt cá bằng chất nổ là hành vi hủy diệt nguồn lợi, bị cấm; không có quy định nào cho khai thác khoáng sản tự do, khoáng sản được quản lí chặt chẽ. Mẹo nhớ: Sách Đỏ = danh sách các loài cần được cứu và bảo vệ."
  },
  {
    "id": "G12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong những năm gần đây, tổng diện tích rừng nước ta tăng lên chủ yếu nhờ:",
    "options": [
      "Rừng nguyên sinh tự mở rộng rất nhanh mà không cần bảo vệ",
      "Ngừng hoàn toàn mọi hoạt động xây dựng trên cả nước",
      "Đẩy mạnh trồng rừng mới và khoanh nuôi tái sinh rừng",
      "Nhập khẩu cây rừng từ nước ngoài"
    ],
    "correctIndex": 2,
    "hint": "Tuy tổng diện tích tăng nhưng chất lượng rừng tự nhiên vẫn cần tiếp tục phục hồi.",
    "explanation": "Kiến thức nền: nhờ chính sách giao đất giao rừng, các chương trình trồng rừng, bảo vệ rừng và khoanh nuôi tái sinh, tổng diện tích rừng và độ che phủ rừng (trên 40%) của nước ta tăng trong những năm gần đây; tuy nhiên chất lượng rừng tự nhiên vẫn thấp, phần lớn diện tích tăng thêm là rừng trồng và rừng tái sinh. Các phương án nhiễu sai: không thể ngừng hoàn toàn xây dựng mà vẫn phát triển; nước ta chủ yếu trồng rừng bằng giống trong nước chứ không dựa vào nhập khẩu cây rừng; rừng nguyên sinh cần nhiều thập kỉ mới phục hồi và luôn phải được bảo vệ. Mẹo nhớ: diện tích rừng tăng = trồng rừng + khoanh nuôi tái sinh; chất lượng rừng vẫn là bài toán."
  },
  {
    "id": "G12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên tắc quan trọng nhất trong khai thác và sử dụng tài nguyên khoáng sản ở nước ta là:",
    "options": [
      "Chỉ giao cho các cơ sở thủ công khai thác tự phát",
      "Khai thác hợp lí, tiết kiệm, gắn với chế biến sâu và bảo vệ môi trường",
      "Cấm khai thác mọi loại khoáng sản kể cả đá xây dựng",
      "Khai thác càng nhanh càng tốt để xuất khẩu thô toàn bộ"
    ],
    "correctIndex": 1,
    "hint": "Khoáng sản là tài nguyên không thể phục hồi.",
    "explanation": "Kiến thức nền: khoáng sản là tài nguyên không thể phục hồi nên cần quản lí chặt chẽ, khai thác hợp lí, tiết kiệm, chống lãng phí, kết hợp chế biến sâu để nâng giá trị và bảo vệ môi trường, hoàn nguyên sau khai thác. Các phương án nhiễu sai: khai thác thủ công tự phát gây lãng phí, ô nhiễm và mất an toàn; cấm khai thác mọi khoáng sản kể cả đá xây dựng sẽ làm đình trệ xây dựng, sản xuất; khai thác nhanh để xuất khẩu thô làm cạn kiệt tài nguyên và thất thoát giá trị. Mẹo nhớ: khoáng sản hữu hạn → hợp lí, tiết kiệm, chế biến sâu, bảo vệ môi trường."
  },
  {
    "id": "G12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đất ở vùng đồng bằng nước ta đang đối mặt với nguy cơ suy thoái chủ yếu nào?",
    "options": [
      "Xói mòn, rửa trôi mạnh do độ dốc lớn và mưa tập trung",
      "Đá ong hóa và hoang mạc hóa trên diện rộng",
      "Nhiễm mặn, nhiễm phèn và ô nhiễm do dư lượng phân bón, thuốc trừ sâu",
      "Mất hoàn toàn chất hữu cơ do rừng ngập mặn và rừng tràm phát triển quá mạnh ở ven biển"
    ],
    "correctIndex": 2,
    "hint": "Đặc biệt rõ ở Đồng bằng sông Cửu Long vào mùa khô.",
    "explanation": "Kiến thức nền: đất đồng bằng nước ta (nhất là Đồng bằng sông Cửu Long) bị suy thoái do xâm nhập mặn vào mùa khô, phèn hóa ở vùng trũng, đồng thời lạm dụng phân bón hóa học, thuốc trừ sâu và thâm canh quá mức làm đất chai cứng, ô nhiễm, giảm độ phì. Các phương án nhiễu sai: xói mòn, rửa trôi mạnh do độ dốc lớn là vấn đề của vùng đồi núi; đá ong hóa là hiện tượng ở vùng trung du, còn hoang mạc hóa chỉ xảy ra cục bộ ở dải cát ven biển; rừng ngập mặn thực tế bồi tụ, bổ sung chất hữu cơ và chống xói lở chứ không làm mất chất hữu cơ. Mẹo nhớ: đồng bằng = mặn, phèn, hóa chất; đồi núi = xói mòn."
  },
  {
    "id": "G12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề sử dụng và bảo vệ tài nguyên thiên nhiên (Rừng, đất, nước, khoáng sản)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mục tiêu của Chiến lược quốc gia về đa dạng sinh học ở nước ta là:",
    "options": [
      "Chỉ bảo vệ các loài động vật được nuôi nhốt trong vườn thú và trại giống",
      "Xóa bỏ toàn bộ rừng sản xuất để chuyển hết sang rừng đặc dụng và phòng hộ",
      "Ưu tiên khai thác gỗ tự nhiên phục vụ xuất khẩu để tăng nguồn thu ngoại tệ và tạo thêm việc làm",
      "Bảo vệ các hệ sinh thái tự nhiên, nguồn gen quý và sử dụng bền vững tài nguyên sinh vật"
    ],
    "correctIndex": 3,
    "hint": "Gắn bảo tồn với phát triển bền vững.",
    "explanation": "Kiến thức nền: Chiến lược quốc gia về đa dạng sinh học hướng tới bảo tồn các hệ sinh thái tự nhiên (rừng, đất ngập nước, biển), bảo vệ loài và nguồn gen quý hiếm, đồng thời sử dụng hợp lí, bền vững tài nguyên sinh vật, kết hợp bảo tồn với phát triển kinh tế – xã hội và nâng cao nhận thức cộng đồng. Các phương án nhiễu sai: chỉ bảo vệ động vật trong vườn thú là quá hẹp, bỏ qua bảo tồn tại chỗ ngoài thiên nhiên; xóa bỏ toàn bộ rừng sản xuất làm mất nguồn gỗ hợp pháp và không phải mục tiêu của chiến lược; ưu tiên khai thác gỗ tự nhiên xuất khẩu đi ngược lại mục tiêu bảo tồn. Mẹo nhớ: bảo tồn + sử dụng bền vững."
  },
  {
    "id": "G12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mùa bão ở nước ta diễn ra từ khoảng tháng mấy đến tháng mấy hàng năm?",
    "options": [
      "Từ tháng 6 đến tháng 11 hằng năm, đỉnh điểm vào khoảng tháng 9",
      "Từ tháng 1 đến tháng 4 hằng năm khi nhiệt độ nước biển thấp nhất",
      "Quanh năm không theo mùa, tháng nào cũng có số cơn bão như nhau",
      "Chỉ trong tháng 12 và tháng 1 hằng năm khi gió mùa Đông Bắc mạnh"
    ],
    "correctIndex": 0,
    "hint": "Mùa bão trùng với nửa cuối năm, đến sớm ở phía Bắc và muộn dần về phía Nam.",
    "explanation": "Kiến thức nền: bão ảnh hưởng đến nước ta hình thành chủ yếu trên Biển Đông và Tây Thái Bình Dương; mùa bão kéo dài từ tháng 6 đến tháng 11, tập trung nhiều nhất vào khoảng tháng 9, bắt đầu sớm ở phía Bắc rồi chậm dần về phía Nam (bão muộn vẫn có thể xuất hiện vào tháng 12 ở Nam Trung Bộ, Nam Bộ). Các phương án nhiễu sai: tháng 12 – tháng 1 là thời kì gió mùa Đông Bắc hoạt động mạnh, bão rất ít; bão có mùa rõ rệt do phụ thuộc nhiệt độ nước biển và hoàn lưu khí quyển nên không xảy ra đều đặn quanh năm; tháng 1 – 4 là thời gian bão cực hiếm. Mẹo nhớ: mùa bão = tháng 6 đến tháng 11, đỉnh tháng 9."
  },
  {
    "id": "G12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vùng nào ở nước ta chịu hậu quả nặng nề nhất của bão và ngập lụt hàng năm?",
    "options": [
      "Vùng Tây Nguyên với các cao nguyên badan xếp tầng rộng lớn ở phía Tây",
      "Vùng Đông Nam Bộ với địa hình thoải và ít sông lớn",
      "Vùng núi cao Tây Bắc nằm sâu trong nội địa",
      "Vùng đồng bằng ven biển Trung Bộ và đồng bằng Bắc Bộ"
    ],
    "correctIndex": 3,
    "hint": "Các tỉnh ven biển miền Trung thường xuyên đón bão đổ bộ trực tiếp.",
    "explanation": "Kiến thức nền: bão hình thành trên Biển Đông đổ bộ nhiều nhất vào dải ven biển từ Bắc Bộ đến Trung Bộ; kèm mưa lớn làm nước sông dâng, ngập úng. Ven biển Trung Bộ nằm sát biển, đồng bằng hẹp, sông ngắn dốc nên lũ lên nhanh; đồng bằng Bắc Bộ chịu bão, mưa lớn và lũ sông Hồng – sông Thái Bình. Các phương án nhiễu sai: Tây Nguyên nằm sâu trong nội địa, bão suy yếu khi vào đất liền, thiên tai chủ yếu là hạn hán mùa khô; Tây Bắc núi cao chịu lũ quét, sạt lở nhiều hơn là bão trực tiếp; Đông Nam Bộ ở vĩ độ thấp nên rất ít bão đổ bộ. Mẹo nhớ: bão và ngập lụt nặng nhất ở dải ven biển Bắc – Trung."
  },
  {
    "id": "G12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "application",
    "difficulty": "medium",
    "question": "Lũ quét và sạt lở đất thường xảy ra ở khu vực nào?",
    "options": [
      "Vùng đồng bằng thấp phẳng như bán đảo Cà Mau và Đồng Tháp Mười",
      "Các vùng đồi núi dốc, nơi mất lớp phủ thực vật khi có mưa lớn tập trung",
      "Khu vực nội thành các đô thị lớn có hệ thống thoát nước hiện đại và nhiều công trình ngầm",
      "Các đảo san hô ngoài khơi có địa hình thấp bằng phẳng"
    ],
    "correctIndex": 1,
    "hint": "Lưu vực sông suối miền núi độ dốc lớn, rừng đầu nguồn bị suy giảm.",
    "explanation": "Kiến thức nền: lũ quét xảy ra đột ngột ở các lưu vực sông, suối miền núi có độ dốc lớn khi mưa lớn tập trung trong thời gian ngắn, nhất là khi rừng đầu nguồn bị phá, lớp phủ thực vật mỏng nên đất không giữ được nước; nước chảy xiết kéo theo đất đá gây sạt lở. Các phương án nhiễu sai: đảo san hô thấp, không có dòng chảy sườn dốc; đồng bằng thấp phẳng như Cà Mau, Đồng Tháp Mười thường bị ngập úng chậm chứ không có lũ quét; nội thành đô thị chủ yếu bị ngập úng do mưa lớn và triều cường. Mẹo nhớ: núi dốc + mưa lớn + mất rừng = lũ quét, sạt lở."
  },
  {
    "id": "G12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp phòng chống bão hiệu quả nhất hiện nay là:",
    "options": [
      "Khuyến khích tàu thuyền ra khơi đánh bắt tối đa khi có cảnh báo bão trên biển",
      "Phá bỏ đê biển để nước biển tràn vào đồng ruộng và thoát nhanh hơn khi có bão",
      "Chỉ khắc phục hậu quả sau khi bão tan, không cần chuẩn bị trước vì bão khó dự báo chính xác",
      "Dự báo chính xác, thông báo kịp thời, sơ tán dân, đưa tàu thuyền vào nơi trú ẩn, gia cố nhà cửa và đê điều"
    ],
    "correctIndex": 3,
    "hint": "Chủ động phòng ngừa trước khi bão đổ bộ.",
    "explanation": "Kiến thức nền: phòng chống bão hiệu quả dựa trên chủ động và phòng ngừa: tăng cường quan trắc, dự báo chính xác và cảnh báo sớm; sơ tán dân khỏi vùng nguy hiểm; kêu gọi tàu thuyền vào nơi trú ẩn an toàn; gia cố nhà cửa, củng cố đê điều, hồ đập; trồng rừng phòng hộ ven biển. Các phương án nhiễu sai: chỉ khắc phục hậu quả sau bão là thụ động, gây thiệt hại lớn; phá đê biển làm mất lá chắn bảo vệ đồng ruộng, dân cư; khuyến khích tàu thuyền ra khơi khi có cảnh báo bão là đặt ngư dân vào nguy hiểm. Mẹo nhớ: Bão = dự báo sớm + sơ tán + neo đậu + gia cố."
  },
  {
    "id": "G12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "application",
    "difficulty": "medium",
    "question": "Để phòng chống hạn hán và xâm nhập mặn hiệu quả, giải pháp lâu dài là:",
    "options": [
      "Dẫn nước biển vào ruộng để giảm độ phèn và tăng độ màu mỡ cho đất canh tác",
      "Xây dựng hồ chứa, công trình thủy lợi, cống ngăn mặn và chuyển đổi cơ cấu cây trồng chịu hạn, chịu mặn",
      "Phá rừng đầu nguồn để lấy thêm đất canh tác và mở rộng diện tích tưới",
      "Khai thác nước ngầm tối đa để tưới tiêu quanh năm mà không cần xây thêm hồ chứa nước"
    ],
    "correctIndex": 1,
    "hint": "Tích trữ nước ngọt mùa mưa và sử dụng tiết kiệm mùa khô.",
    "explanation": "Kiến thức nền: hạn hán và xâm nhập mặn xảy ra vào mùa khô khi nguồn nước ngọt cạn kiệt, nước biển lấn sâu vào sông ở vùng cửa sông, nhất là Đồng bằng sông Cửu Long. Giải pháp lâu dài là tích trữ nước mùa mưa bằng hồ chứa, hoàn thiện thủy lợi, xây cống ngăn mặn giữ ngọt, chuyển đổi cơ cấu cây trồng chịu hạn, chịu mặn và tưới tiết kiệm nước. Các phương án nhiễu sai: khai thác nước ngầm quá mức gây hạ mực nước, sụt lún đất, càng làm mặn lấn sâu; dẫn nước biển vào ruộng gây nhiễm mặn đất; phá rừng đầu nguồn làm giảm khả năng giữ nước, tăng lũ và hạn. Mẹo nhớ: Hạn – mặn: trữ nước, ngăn mặn, đổi giống."
  },
  {
    "id": "G12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai vấn đề môi trường bức xúc hàng đầu ở các đô thị lớn và khu công nghiệp nước ta là:",
    "options": [
      "Ô nhiễm không khí và ô nhiễm nguồn nước, rác thải sinh hoạt – công nghiệp",
      "Xâm nhập mặn và hạn hán kéo dài tại hầu hết các đô thị lớn của cả nước",
      "Sa mạc hóa và đóng băng đất ở các khu công nghiệp ven biển",
      "Sạt lở đất, lũ quét thường xuyên ở nội thành do địa hình đồi núi dốc và mưa lớn kéo dài"
    ],
    "correctIndex": 0,
    "hint": "Giao thông đông đúc, khí thải nhà máy và nước thải chưa qua xử lý.",
    "explanation": "Kiến thức nền: các đô thị lớn và khu công nghiệp tập trung đông dân cư, phương tiện giao thông và nhà máy nên phát thải nhiều bụi, khí độc, nước thải và rác thải chưa xử lý triệt để; vì thế ô nhiễm không khí, ô nhiễm nước và rác thải là vấn đề bức xúc nhất. Các phương án nhiễu sai: sạt lở, lũ quét là thiên tai của vùng núi chứ không phải vấn đề môi trường chính của đô thị; xâm nhập mặn, hạn hán chỉ nghiêm trọng ở một số vùng như ven biển Đồng bằng sông Cửu Long; sa mạc hóa, đóng băng đất không xảy ra ở khí hậu nhiệt đới ẩm. Mẹo nhớ: đô thị – công nghiệp = khí thải, nước thải, rác thải."
  },
  {
    "id": "G12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao Đồng bằng sông Hồng có hệ thống đê kiên cố nhưng vẫn có nguy cơ ngập úng vào mùa mưa?",
    "options": [
      "Địa hình trong đê thấp, nhiều ô trũng; mưa lớn kéo dài cùng nước sông dâng cao làm khó tiêu thoát nước",
      "Do lượng mưa ở Đồng bằng sông Hồng lớn nhất cả nước nên mọi hệ thống tiêu thoát đều bị quá tải vào mùa mưa",
      "Do hệ thống đê điều làm cho địa hình trong đê cao hơn mực nước sông nên nước mưa tụ lại",
      "Do đê làm nước sông chảy ngược vào đồng bằng và đất ở đây không có khả năng thấm nước"
    ],
    "correctIndex": 0,
    "hint": "Đê ngăn lũ sông tràn vào nhưng cũng cản trở tiêu nước nội đồng khi mưa lớn.",
    "explanation": "Kiến thức nền: đồng bằng sông Hồng có đê dài ngăn lũ, chia đồng bằng thành nhiều ô trũng; vùng trong đê thấp hơn mực nước sông vào mùa lũ nên nước mưa nội đồng phải tiêu bằng cống, trạm bơm; khi mưa lớn kéo dài trùng với lúc nước sông ngoài đê dâng cao thì việc tiêu thoát bị đình trệ, gây ngập úng cục bộ ở các ô trũng (như Hà Nam, Nam Định). Các phương án nhiễu sai: lượng mưa ở đồng bằng sông Hồng không phải cao nhất cả nước; đê không làm nước chảy ngược mà ngăn nước sông tràn vào; địa hình trong đê thấp hơn chứ không cao hơn mực nước sông mùa lũ. Mẹo nhớ: đê chống lũ ngoài sông nhưng gây khó tiêu úng bên trong."
  },
  {
    "id": "G12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biến đổi khí hậu toàn cầu đang tác động rõ rệt nhất đến khu vực nào của Việt Nam thông qua nước biển dâng và xâm nhập mặn?",
    "options": [
      "Vùng núi Tây Bắc với địa hình cao hiểm trở",
      "Đồng bằng sông Cửu Long",
      "Tây Nguyên, nơi có các cao nguyên badan xếp tầng",
      "Trung du Bắc Bộ với đồi bát úp và đồng bằng nhỏ"
    ],
    "correctIndex": 1,
    "hint": "Đồng bằng thấp phẳng nhất và giáp biển ở ba phía.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long có địa hình thấp phẳng, phần lớn chỉ cao 1 – 2 m so với mực nước biển, ba phía giáp biển, hệ thống sông ngòi, kênh rạch chằng chịt nên nước biển dâng và xâm nhập mặn lấn sâu vào nội đồng, ảnh hưởng đến lúa, cây ăn quả, thủy sản và nước sinh hoạt; đây là một trong những đồng bằng châu thổ dễ bị tổn thương nhất thế giới. Các phương án nhiễu sai: Tây Nguyên và Tây Bắc nằm ở độ cao lớn, không chịu tác động của nước biển dâng; Trung du Bắc Bộ cũng không giáp biển trực tiếp. Mẹo nhớ: thấp + giáp biển = dễ bị nước biển dâng, xâm nhập mặn."
  },
  {
    "id": "G12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các thiên tai khác như động đất, lốc xoáy, mưa đá, sương muối ở nước ta có đặc điểm là:",
    "options": [
      "Có lợi cho toàn bộ cây trồng nhiệt đới và giúp tăng năng suất nông nghiệp",
      "Chỉ xảy ra ở vùng biển ngoài khơi và không ảnh hưởng gì đến đất liền",
      "Không bao giờ xảy ra ở Việt Nam vì nước ta nằm trong vùng nhiệt đới",
      "Xảy ra cục bộ ở một số địa phương nhưng vẫn gây thiệt hại đáng kể cho sản xuất và đời sống"
    ],
    "correctIndex": 3,
    "hint": "Sương muối, rét hại thường xuất hiện ở vùng núi phía Bắc vào mùa đông.",
    "explanation": "Kiến thức nền: ngoài bão, lũ, hạn, nước ta còn chịu các thiên tai cục bộ: động đất cường độ nhỏ ở một số vùng núi phía Bắc, lốc xoáy, mưa đá, sương muối, rét đậm rét hại ở vùng núi phía Bắc. Dù chỉ xảy ra ở từng địa phương, chúng vẫn làm hư hại mùa màng, nhà cửa, gia súc, gây thiệt hại lớn cho sản xuất và đời sống. Các phương án nhiễu sai: các hiện tượng này xảy ra ở đất liền chứ không chỉ ở ngoài khơi; sai khi cho rằng nước ta không bao giờ có chúng; chúng gây hại chứ không có lợi cho cây trồng. Mẹo nhớ: thiên tai cục bộ nhưng thiệt hại không nhỏ."
  },
  {
    "id": "G12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vấn đề bảo vệ môi trường và phòng chống thiên tai (Bão, lũ lụt, hạn hán)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phương châm '4 tại chỗ' trong phòng chống thiên tai ở nước ta gồm:",
    "options": [
      "Chỉ huy tại chỗ, lực lượng tại chỗ, phương tiện vật tư tại chỗ, hậu cần tại chỗ",
      "Dự báo tại chỗ, cảnh báo tại chỗ, sơ tán tại chỗ, cứu trợ tại chỗ",
      "Chỉ huy tại chỗ, thông tin liên lạc tại chỗ, thiết bị quan trắc tại chỗ, dự báo tại chỗ",
      "Xây dựng tại chỗ, canh tác tại chỗ, khai thác tại chỗ, tiêu thụ tại chỗ"
    ],
    "correctIndex": 0,
    "hint": "Giúp ứng phó nhanh chóng ngay từ giờ đầu khi thiên tai xảy ra.",
    "explanation": "Kiến thức nền: phương châm 4 tại chỗ trong phòng chống thiên tai là: chỉ huy tại chỗ, lực lượng tại chỗ, phương tiện và vật tư tại chỗ, hậu cần tại chỗ. Nhờ đó chính quyền và người dân cơ sở chủ động ứng phó ngay từ giờ đầu, giảm thiệt hại về người và của. Các phương án nhiễu sai: dự báo, cảnh báo, sơ tán, cứu trợ là các khâu của công tác phòng chống thiên tai nhưng không phải nội dung của phương châm ‘4 tại chỗ’; thông tin, thiết bị quan trắc, dự báo tại chỗ là cách ghép sai nội dung; xây dựng, canh tác, khai thác, tiêu thụ tại chỗ nói về sản xuất chứ không phải ứng phó thiên tai. Mẹo nhớ: Chỉ huy – Lực lượng – Phương tiện – Hậu cần."
  },
  {
    "id": "G12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việt Nam là quốc gia đông dân, hiện nay quy mô dân số đứng thứ mấy trong khu vực Đông Nam Á?",
    "options": [
      "Thứ 2 (chỉ sau Indonesia)",
      "Thứ 3 (sau Indonesia và Phi-líp-pin)",
      "Thứ 5 (sau Indonesia, Phi-líp-pin, Thái Lan và Mi-an-ma)",
      "Thứ 4 (sau Indonesia, Phi-líp-pin và Thái Lan)"
    ],
    "correctIndex": 1,
    "hint": "Dân số nước ta đã vượt mốc 100 triệu người.",
    "explanation": "Kiến thức nền: dân số Việt Nam đã vượt 100 triệu người, thuộc nhóm các nước đông dân trên thế giới; trong khu vực Đông Nam Á, nước ta đứng thứ 3, sau Indonesia (khoảng hơn 270 triệu người) và Phi-líp-pin (hơn 110 triệu người). Các phương án nhiễu sai: thứ 2 chỉ đúng nếu Việt Nam đông dân hơn Phi-líp-pin, trong khi dân số Phi-líp-pin vẫn cao hơn; thứ 4 và thứ 5 xếp Thái Lan, Mi-an-ma cao hơn Việt Nam, nhưng dân số các nước này thấp hơn (Thái Lan khoảng 70 triệu, Mi-an-ma khoảng 55 triệu). Mẹo nhớ: Indonesia – Phi-líp-pin – Việt Nam là ba nước đông dân nhất Đông Nam Á."
  },
  {
    "id": "G12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước ta có bao nhiêu dân tộc anh em cùng sinh sống?",
    "options": [
      "54 dân tộc (dân tộc Kinh và 53 dân tộc thiểu số)",
      "45 dân tộc (dân tộc Kinh và 44 dân tộc thiểu số)",
      "34 dân tộc (dân tộc Kinh và 33 dân tộc thiểu số)",
      "64 dân tộc (dân tộc Kinh và 63 dân tộc thiểu số)"
    ],
    "correctIndex": 0,
    "hint": "Dân tộc Kinh chiếm đại đa số (khoảng 85% dân số), các dân tộc còn lại là dân tộc thiểu số.",
    "explanation": "Kiến thức nền: cộng đồng các dân tộc Việt Nam gồm 54 dân tộc anh em, trong đó dân tộc Kinh (Việt) chiếm khoảng 85% dân số, 53 dân tộc thiểu số còn lại phân bố chủ yếu ở trung du, miền núi; mỗi dân tộc có bản sắc văn hóa riêng tạo nên nền văn hóa đa dạng, thống nhất. Các phương án nhiễu sai: 64 dân tộc không đúng với danh mục dân tộc chính thức (con số này dễ bị nhầm với số đơn vị hành chính cấp tỉnh trước đây); 45 và 34 dân tộc cũng là những số không đúng, chỉ làm giảm số lượng các dân tộc thiểu số. Mẹo nhớ: 54 dân tộc = 1 Kinh + 53 thiểu số."
  },
  {
    "id": "G12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ cấu dân số vàng mang lại thuận lợi lớn nhất nào cho phát triển kinh tế nước ta?",
    "options": [
      "Tỉ lệ người cao tuổi chiếm trên 30% dân số nên có nhiều kinh nghiệm sản xuất",
      "Dân số tăng rất nhanh nên không cần đầu tư đào tạo nghề cho người lao động",
      "Tỉ lệ trẻ em dưới 15 tuổi chiếm tới một nửa dân số nên không cần đầu tư giáo dục",
      "Nguồn lao động dồi dào, lực lượng lao động trẻ chiếm tỉ trọng cao"
    ],
    "correctIndex": 3,
    "hint": "Số người trong độ tuổi lao động (15–64) lớn gấp đôi số người phụ thuộc.",
    "explanation": "Kiến thức nền: cơ cấu dân số vàng là khi số người trong độ tuổi lao động (15 – 64 tuổi) gấp hơn hai lần số người phụ thuộc (dưới 15 tuổi và từ 65 tuổi trở lên). Khi đó nước ta có nguồn lao động dồi dào, lực lượng lao động trẻ, năng động, chi phí nhân công cạnh tranh, thị trường tiêu thụ lớn, tạo cơ hội tăng trưởng nhanh. Các phương án nhiễu sai: người cao tuổi chỉ chiếm tỉ lệ thấp hơn nhiều và đang tăng dần (già hóa); tỉ lệ trẻ em dưới 15 tuổi đã giảm, không chiếm một nửa dân số; dù có dân số vàng vẫn phải đầu tư mạnh cho giáo dục, đào tạo nghề để nâng chất lượng lao động. Mẹo nhớ: dân số vàng = ‘cơ hội’ chỉ có một lần, phải biết tận dụng."
  },
  {
    "id": "G12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm phân bố dân cư nước ta hiện nay là:",
    "options": [
      "Phân bố chưa hợp lí: tập trung rất đông ở đồng bằng, ven biển và thưa thớt ở trung du, miền núi",
      "Dân cư thành thị chiếm trên 70% tổng số dân và tập trung ở các thành phố lớn",
      "Dân cư tập trung đông nhất ở vùng núi cao Tây Bắc và Tây Nguyên do đất đai rộng",
      "Dân cư phân bố khá đều giữa đồng bằng và miền núi, mật độ các vùng xấp xỉ nhau"
    ],
    "correctIndex": 0,
    "hint": "Mật độ dân số ở Đồng bằng sông Hồng cao gấp nhiều lần Tây Nguyên, Tây Bắc.",
    "explanation": "Kiến thức nền: dân cư nước ta phân bố chưa hợp lí: phần lớn dân số tập trung ở đồng bằng, ven biển và các đô thị (đồng bằng sông Hồng, đồng bằng sông Cửu Long, Đông Nam Bộ), trong khi trung du, miền núi giàu tài nguyên lại thưa dân; ngoài ra còn chênh lệch giữa thành thị và nông thôn (dân cư nông thôn vẫn chiếm tỉ lệ lớn). Các phương án nhiễu sai: mật độ dân số các vùng chênh lệch rất lớn nên không thể nói là xấp xỉ nhau; vùng núi cao Tây Bắc, Tây Nguyên có mật độ thấp, không phải đông nhất; dân thành thị mới chiếm khoảng hơn 1/3 dân số chứ không phải trên 70%. Mẹo nhớ: đồng bằng đông – miền núi thưa."
  },
  {
    "id": "G12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng có mật độ dân số cao nhất cả nước là:",
    "options": [
      "Đông Nam Bộ, nơi có thành phố Hồ Chí Minh",
      "Đồng bằng sông Hồng",
      "Đồng bằng sông Cửu Long, vựa lúa lớn nhất cả nước",
      "Tây Nguyên, nơi có nhiều cao nguyên badan"
    ],
    "correctIndex": 1,
    "hint": "Mật độ trung bình hơn 1.000 người/km².",
    "explanation": "Kiến thức nền: Đồng bằng sông Hồng có lịch sử khai thác lâu đời, đất phù sa màu mỡ, nghề trồng lúa nước thâm canh cần nhiều lao động, lại có thủ đô Hà Nội và nhiều đô thị nên mật độ dân số cao nhất cả nước (hơn 1.000 người/km²). Các phương án nhiễu sai: Tây Nguyên có mật độ thấp nhất cả nước do núi, cao nguyên rộng và khai thác muộn; Đông Nam Bộ có TP. Hồ Chí Minh rất đông dân nhưng mật độ chung của cả vùng vẫn thấp hơn Đồng bằng sông Hồng; Đồng bằng sông Cửu Long đông dân nhưng diện tích rất lớn nên mật độ thấp hơn. Mẹo nhớ: sông Hồng – đất chật người đông."
  },
  {
    "id": "G12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "application",
    "difficulty": "medium",
    "question": "Xu hướng biến đổi cơ cấu tuổi của dân số nước ta hiện nay là:",
    "options": [
      "Tỉ trọng nhóm tuổi dưới 15 tăng nhanh, tỉ trọng người từ 60 tuổi trở lên giảm mạnh qua các năm",
      "Tuổi thọ trung bình giảm mạnh nên tỉ trọng người cao tuổi giảm liên tục",
      "Tỉ trọng nhóm tuổi dưới 15 giảm, tỉ trọng nhóm tuổi từ 60 trở lên tăng nhanh (già hóa dân số)",
      "Cơ cấu tuổi hầu như không thay đổi qua các thập kỉ nhờ mức sinh ổn định"
    ],
    "correctIndex": 2,
    "hint": "Việt Nam nằm trong nhóm các nước có tốc độ già hóa dân số nhanh.",
    "explanation": "Kiến thức nền: nhờ giảm tỉ lệ sinh và tuổi thọ trung bình tăng (nhờ y tế, đời sống cải thiện), cơ cấu tuổi nước ta biến đổi theo hướng tỉ trọng nhóm dưới 15 tuổi giảm, nhóm từ 60 tuổi trở lên tăng nhanh; Việt Nam đang bước vào giai đoạn già hóa dân số với tốc độ nhanh. Các phương án nhiễu sai: tỉ trọng trẻ em tăng nhanh và người cao tuổi giảm là xu hướng ngược lại; cơ cấu tuổi vẫn thay đổi theo thời gian do mức sinh giảm; tuổi thọ trung bình tăng chứ không giảm. Mẹo nhớ: sinh ít đi + sống lâu hơn = già hóa dân số."
  },
  {
    "id": "G12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tác động tiêu cực của tình trạng dân số đông và phân bố chưa hợp lí là:",
    "options": [
      "Giúp môi trường đô thị luôn trong lành nhờ mật độ dân cư cao và hệ thống phương tiện công cộng phát triển",
      "Gây sức ép lên việc làm, nhà ở, y tế, giáo dục ở đồng bằng, đô thị; thiếu lao động có tay nghề ở miền núi",
      "Làm giảm nguồn lao động dự trữ của đất nước và khiến thị trường tiêu thụ hàng hóa bị thu hẹp",
      "Làm cho nguồn lao động ngày càng khan hiếm, đẩy giá nhân công lên rất cao trên phạm vi cả nước"
    ],
    "correctIndex": 1,
    "hint": "Vừa gây quá tải hạ tầng nơi đông dân, vừa gây lãng phí tài nguyên nơi thưa dân.",
    "explanation": "Kiến thức nền: dân số đông, phân bố không đều làm đồng bằng và đô thị chịu sức ép về việc làm, nhà ở, y tế, giáo dục, giao thông và môi trường, trong khi trung du, miền núi giàu tài nguyên lại thiếu lao động, nhất là lao động có tay nghề, nên việc khai thác thế mạnh gặp khó khăn. Các phương án nhiễu sai: dân số đông làm tăng nguồn lao động dự trữ và mở rộng thị trường tiêu thụ chứ không làm thu hẹp; mật độ dân cư cao ở đô thị thường làm môi trường ô nhiễm hơn chứ không trong lành. Mẹo nhớ: nơi thừa người thì quá tải, nơi thiếu người thì lãng phí tài nguyên."
  },
  {
    "id": "G12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chính sách dân số nước ta hiện nay chú trọng vấn đề nào?",
    "options": [
      "Khuyến khích tăng nhanh tỉ lệ gia tăng dân số tự nhiên lên mức 4%/năm để mở rộng thị trường",
      "Duy trì vững chắc mức sinh thay thế, giảm mất cân bằng giới tính khi sinh và thích ứng với già hóa dân số",
      "Chỉ tập trung phát triển dân số ở các đảo xa và các vùng biên giới để giữ chủ quyền lãnh thổ",
      "Cấm di dân tự do hoàn toàn giữa các địa phương để giữ nguyên cơ cấu dân cư hiện nay"
    ],
    "correctIndex": 1,
    "hint": "Chuyển trọng tâm từ kế hoạch hóa gia đình sang Dân số và Phát triển.",
    "explanation": "Kiến thức nền: chính sách dân số hiện nay chuyển từ trọng tâm kế hoạch hóa gia đình sang dân số và phát triển, nhằm duy trì vững chắc mức sinh thay thế, giảm mất cân bằng giới tính khi sinh, nâng cao chất lượng dân số, thích ứng với già hóa dân số và phân bố dân cư hợp lí. Các phương án nhiễu sai: chỉ tập trung ở đảo xa là phiến diện, phát triển dân số không chỉ ở một vài khu vực; cấm di dân hoàn toàn trái với quyền tự do cư trú và nhu cầu phân bố lại lao động; tăng tỉ lệ gia tăng 4%/năm là mức quá cao, gây sức ép lớn lên kinh tế – xã hội. Mẹo nhớ: Dân số và Phát triển: mức sinh thay thế – giới tính khi sinh – già hóa."
  },
  {
    "id": "G12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tỉ lệ gia tăng dân số tự nhiên của nước ta có xu hướng giảm nhưng mỗi năm dân số vẫn tăng thêm khoảng 1 triệu người là do:",
    "options": [
      "Quy mô dân số nước ta rất lớn",
      "Tuổi thọ trung bình của người dân giảm nên tỉ lệ tử vong thấp",
      "Mức sinh tăng vọt trở lại, vượt xa mức sinh thay thế của dân số",
      "Số người nhập cư từ nước ngoài vào nước ta tăng đột biến mỗi năm"
    ],
    "correctIndex": 0,
    "hint": "Số tăng thêm = Quy mô dân số × Tỉ lệ tăng tự nhiên.",
    "explanation": "Kiến thức nền: số dân tăng thêm mỗi năm = quy mô dân số × tỉ lệ gia tăng tự nhiên. Quy mô dân số nước ta đã vượt 100 triệu người nên dù tỉ lệ gia tăng tự nhiên đã giảm xuống dưới 1%, mỗi năm vẫn tăng thêm khoảng 1 triệu người; đó là ‘đà tăng dân số’ do quy mô nền lớn. Các phương án nhiễu sai: số người nhập cư vào nước ta không đáng kể so với quy mô dân số; tuổi thọ trung bình tăng chứ không giảm; mức sinh của nước ta đã giảm xuống quanh mức sinh thay thế chứ không tăng vọt. Mẹo nhớ: tỉ lệ nhỏ × quy mô lớn = số tuyệt đối vẫn lớn."
  },
  {
    "id": "G12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đặc điểm dân số, phân bố dân cư và cơ cấu dân số vàng ở nước ta",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giải pháp căn bản để phân bố lại dân cư và lao động hợp lí giữa các vùng là:",
    "options": [
      "Thu hẹp diện tích đất ở tại các đồng bằng để buộc người dân chuyển đến nơi khác sinh sống và làm việc",
      "Phát triển kinh tế – xã hội, mở rộng khu công nghiệp và cơ sở hạ tầng ở các vùng trung du, miền núi",
      "Ngừng đầu tư phát triển giao thông ở miền núi để người dân không có điều kiện di chuyển",
      "Buộc người dân thành thị rời bỏ nhà cửa để chuyển lên miền núi sinh sống và sản xuất"
    ],
    "correctIndex": 1,
    "hint": "Tạo việc làm và điều kiện sống tốt để thu hút lao động một cách bền vững.",
    "explanation": "Kiến thức nền: muốn phân bố lại dân cư và lao động hợp lí cần tạo động lực kinh tế tại chỗ: đầu tư phát triển kinh tế – xã hội, xây dựng khu công nghiệp, cơ sở hạ tầng (giao thông, điện, trường học, y tế) ở trung du, miền núi để tạo việc làm, nâng cao thu nhập, thu hút lao động bền vững. Các phương án nhiễu sai: ngừng đầu tư giao thông làm miền núi càng kém phát triển; thu hẹp đất ở đồng bằng hoặc buộc người dân rời nhà là biện pháp cưỡng bức, không bền vững và trái quyền cư trú. Mẹo nhớ: muốn giữ chân và thu hút dân thì phải có việc làm và hạ tầng."
  },
  {
    "id": "G12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm mạnh nổi bật của nguồn lao động nước ta là:",
    "options": [
      "Phần lớn lao động đã qua đào tạo, có bằng đại học trở lên và làm việc chủ yếu trong các ngành công nghệ cao",
      "Phân bố rất đồng đều giữa thành thị và nông thôn, giữa đồng bằng và miền núi",
      "Nguồn lao động dồi dào, cần cù, sáng tạo, có kinh nghiệm sản xuất và tiếp thu nhanh khoa học kĩ thuật",
      "Trình độ chuyên môn kĩ thuật thuộc nhóm cao nhất thế giới nên thu hút đầu tư tự động hóa"
    ],
    "correctIndex": 2,
    "hint": "Đánh giá mặt mạnh và hạn chế của lao động Việt Nam.",
    "explanation": "Kiến thức nền: thế mạnh của nguồn lao động nước ta là dồi dào (quy mô lớn), cần cù, khéo tay, sáng tạo, có kinh nghiệm trong sản xuất nông – lâm – ngư nghiệp, thủ công và có khả năng tiếp thu nhanh khoa học kĩ thuật; nhờ đó thu hút đầu tư nước ngoài và phát triển nhiều ngành. Các phương án nhiễu sai: tỉ lệ lao động qua đào tạo có bằng cấp, chứng chỉ chưa cao, nên không thể nói phần lớn có trình độ đại học; trình độ chuyên môn kĩ thuật của lao động nước ta chưa thuộc nhóm cao nhất thế giới; lao động phân bố chưa đều, tập trung nhiều ở đồng bằng. Mẹo nhớ: lao động Việt Nam mạnh ở số lượng và sự cần cù, yếu ở chất lượng."
  },
  {
    "id": "G12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hạn chế lớn nhất của nguồn lao động nước ta hiện nay là:",
    "options": [
      "Tỉ lệ lao động qua đào tạo chưa cao, thiếu lao động trình độ cao và tác phong công nghiệp",
      "Người lao động thiếu kinh nghiệm sản xuất nông nghiệp nên năng suất cây trồng và vật nuôi thấp",
      "Số lượng lao động quá ít, thiếu hụt trầm trọng nhân lực phổ thông trong cả nước",
      "Cơ cấu tuổi quá già, độ tuổi lao động trung bình trên 50 nên thiếu năng động"
    ],
    "correctIndex": 0,
    "hint": "Chú ý tỉ lệ lao động qua đào tạo và kỉ luật lao động công nghiệp.",
    "explanation": "Kiến thức nền: mặt hạn chế chủ yếu của lao động nước ta là chất lượng: tỉ lệ lao động đã qua đào tạo (có bằng cấp, chứng chỉ) còn chưa cao, thiếu lao động có trình độ chuyên môn kĩ thuật cao, thiếu tác phong công nghiệp và kỉ luật lao động, năng suất lao động còn thấp so với nhiều nước trong khu vực. Các phương án nhiễu sai: người lao động có nhiều kinh nghiệm sản xuất nông nghiệp (thế mạnh); nước ta có lao động dồi dào chứ không thiếu số lượng; cơ cấu tuổi lao động còn trẻ, đang trong thời kì dân số vàng. Mẹo nhớ: lao động Việt Nam đông nhưng chưa tinh."
  },
  {
    "id": "G12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Hiện nay, cơ cấu lao động theo ngành kinh tế ở nước ta đang chuyển dịch theo hướng nào?",
    "options": [
      "Giữ nguyên cơ cấu như thời kì bao cấp, các ngành hầu như không thay đổi tỉ trọng",
      "Giảm tỉ trọng lao động khu vực dịch vụ; tăng tỉ trọng lao động khu vực nông – lâm – thủy sản",
      "Tăng mạnh tỉ trọng lao động khu vực nông nghiệp, giảm tỉ trọng công nghiệp – xây dựng",
      "Giảm tỉ trọng lao động khu vực nông – lâm – thủy sản; tăng tỉ trọng lao động khu vực công nghiệp – xây dựng và dịch vụ"
    ],
    "correctIndex": 3,
    "hint": "Phù hợp với quá trình công nghiệp hóa, hiện đại hóa đất nước.",
    "explanation": "Kiến thức nền: cùng với quá trình công nghiệp hóa, hiện đại hóa, cơ cấu lao động theo ngành chuyển dịch theo hướng giảm tỉ trọng lao động nông – lâm – thủy sản, tăng tỉ trọng lao động công nghiệp – xây dựng và dịch vụ; tuy nhiên tốc độ còn chậm, nông nghiệp vẫn thu hút một tỉ lệ lao động đáng kể. Các phương án nhiễu sai: giảm tỉ trọng dịch vụ và tăng tỉ trọng nông nghiệp là chiều ngược lại; cơ cấu không giữ nguyên như thời bao cấp mà thay đổi theo thời gian; tăng tỉ trọng lao động nông nghiệp trái với xu hướng của nền kinh tế đang hiện đại hóa. Mẹo nhớ: lao động dịch chuyển từ nông nghiệp sang công nghiệp và dịch vụ."
  },
  {
    "id": "G12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tình trạng thiếu việc làm ở nông thôn nước ta biểu hiện rõ nhất qua:",
    "options": [
      "Tỉ lệ thất nghiệp ở khu vực thành thị đã giảm xuống 0% nên lao động trở về nông thôn",
      "Nông dân không muốn làm ruộng nên bỏ ruộng hoang trên diện rộng ở mọi vùng",
      "Diện tích đất nông nghiệp bị thu hẹp hoàn toàn vào mùa mưa nên không thể tiến hành bất kì hoạt động sản xuất nào",
      "Tính mùa vụ trong sản xuất nông nghiệp và sự phát triển chưa mạnh của các ngành nghề phi nông nghiệp"
    ],
    "correctIndex": 3,
    "hint": "Thời gian nông nhàn ở nông thôn kéo dài.",
    "explanation": "Kiến thức nền: sản xuất nông nghiệp mang tính mùa vụ nên có những thời gian nông nhàn kéo dài; trong khi các ngành nghề phi nông nghiệp (làng nghề, công nghiệp chế biến, dịch vụ) ở nông thôn còn chưa phát triển mạnh nên lao động nông thôn thường thiếu việc làm, tỉ lệ thời gian lao động được sử dụng thấp. Các phương án nhiễu sai: đất nông nghiệp không bị thu hẹp hoàn toàn vào mùa mưa, mùa mưa lại là mùa sản xuất; thất nghiệp thành thị không bao giờ xuống 0%; hiện tượng bỏ ruộng hoang chỉ xảy ra ở một số nơi, không phải nguyên nhân chính. Mẹo nhớ: nông thôn thiếu việc làm do mùa vụ; thành thị thất nghiệp do cạnh tranh."
  },
  {
    "id": "G12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Thất nghiệp ở nước ta thường tập trung cao hơn ở khu vực nào?",
    "options": [
      "Khu vực thành thị, nhất là ở các đô thị lớn",
      "Vùng núi cao, nơi dân cư thưa thớt và ít đô thị",
      "Khu vực nông thôn, nhất là vùng đồng bằng thuần nông",
      "Các huyện đảo, nơi có nghề đánh bắt hải sản phát triển"
    ],
    "correctIndex": 0,
    "hint": "Cần phân biệt thiếu việc làm do mùa vụ với thất nghiệp do cạnh tranh việc làm và yêu cầu tay nghề.",
    "explanation": "Kiến thức nền: thất nghiệp là tình trạng người trong độ tuổi lao động có nhu cầu nhưng không tìm được việc; ở nước ta tỉ lệ thất nghiệp ở thành thị thường cao hơn nông thôn do dân cư tập trung đông, cạnh tranh việc làm gay gắt, yêu cầu tay nghề cao và nhiều lao động nhập cư. Các phương án nhiễu sai: nông thôn chủ yếu gặp tình trạng thiếu việc làm do mùa vụ chứ không phải thất nghiệp hoàn toàn; vùng núi cao và hải đảo dân cư thưa, lao động chủ yếu tự làm nông – ngư nghiệp nên tỉ lệ thất nghiệp thấp. Mẹo nhớ: thành thị – thất nghiệp; nông thôn – thiếu việc làm."
  },
  {
    "id": "G12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Biểu hiện rõ nhất cho thấy chất lượng cuộc sống của nhân dân nước ta ngày càng được nâng cao là:",
    "options": [
      "Tỉ lệ người mù chữ tăng nhanh do ngày càng ít học sinh đến trường",
      "Hệ thống trường học và bệnh viện bị thu hẹp quy mô trên phạm vi cả nước",
      "Số người thiếu ăn ngày càng nhiều do dân số tăng nhanh hơn sản lượng lương thực trong nước",
      "Thu nhập bình quân đầu người tăng, tuổi thọ trung bình tăng, tỉ lệ hộ nghèo giảm mạnh"
    ],
    "correctIndex": 3,
    "hint": "Các chỉ số về thu nhập, y tế, giáo dục và chỉ số phát triển con người (HDI).",
    "explanation": "Kiến thức nền: chất lượng cuộc sống thể hiện qua thu nhập, y tế, giáo dục và chỉ số phát triển con người (HDI). Những năm gần đây thu nhập bình quân đầu người tăng, tuổi thọ trung bình tăng, tỉ lệ hộ nghèo giảm mạnh, tỉ lệ biết chữ cao và mạng lưới trường học, bệnh viện được mở rộng; chỉ số HDI của Việt Nam được cải thiện. Các phương án nhiễu sai: nước ta bảo đảm an ninh lương thực và là nước xuất khẩu gạo hàng đầu nên không có tình trạng thiếu ăn phổ biến; tỉ lệ mù chữ giảm chứ không tăng; hệ thống trường học, bệnh viện được mở rộng chứ không thu hẹp. Mẹo nhớ: thu nhập – tuổi thọ – học vấn đều tăng = chất lượng cuộc sống tăng."
  },
  {
    "id": "G12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải pháp quan trọng hàng đầu để giải quyết vấn đề thiếu việc làm ở nông thôn nước ta là:",
    "options": [
      "Giảm diện tích trồng trọt xuống mức tối thiểu để chuyển đất sang mục đích khác",
      "Đa dạng hóa hoạt động sản xuất nông thôn, phát triển làng nghề, công nghiệp chế biến và dịch vụ",
      "Cấm sử dụng máy móc trong sản xuất nông nghiệp để giữ nhiều lao động ở lại làm việc thủ công trên đồng ruộng",
      "Đưa toàn bộ lao động nông thôn lên các thành phố lớn để tìm việc làm trong công nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Tạo thêm việc làm phi nông nghiệp tại chỗ trong thời gian nông nhàn.",
    "explanation": "Kiến thức nền: nguyên nhân thiếu việc làm ở nông thôn là tính mùa vụ và ngành nghề phi nông nghiệp kém phát triển; vì vậy giải pháp căn bản là đa dạng hóa hoạt động kinh tế nông thôn: phát triển làng nghề, tiểu thủ công nghiệp, công nghiệp chế biến nông sản, dịch vụ, du lịch nông thôn, chuyển dịch cơ cấu kinh tế nông thôn để sử dụng hiệu quả thời gian nhàn rỗi. Các phương án nhiễu sai: cấm máy móc làm giảm năng suất, kìm hãm hiện đại hóa; đưa toàn bộ lao động lên thành phố gây quá tải đô thị, không khả thi; thu hẹp diện tích trồng trọt ảnh hưởng đến an ninh lương thực. Mẹo nhớ: tạo việc làm tại chỗ bằng ngành nghề phi nông nghiệp."
  },
  {
    "id": "G12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để nâng cao năng suất lao động và sức cạnh tranh trong bối cảnh Cách mạng công nghiệp 4.0, nước ta cần ưu tiên:",
    "options": [
      "Giữ nguyên mô hình sản xuất truyền thống, hạn chế ứng dụng công nghệ để tránh mất việc làm",
      "Tăng thời gian làm việc thủ công và duy trì lao động phổ thông giá rẻ để thu hút đầu tư",
      "Giảm đầu tư cho giáo dục, đào tạo để tập trung vốn mở rộng diện tích đất canh tác",
      "Đẩy mạnh giáo dục, đào tạo nghề gắn với nhu cầu doanh nghiệp và kỹ năng số"
    ],
    "correctIndex": 3,
    "hint": "Nâng cao chất lượng nguồn nhân lực có kỹ năng.",
    "explanation": "Kiến thức nền: Cách mạng công nghiệp 4.0 dựa trên tự động hóa, dữ liệu lớn, trí tuệ nhân tạo, đòi hỏi nhân lực chất lượng cao; vì vậy cần ưu tiên đổi mới giáo dục, đào tạo nghề gắn với nhu cầu doanh nghiệp, rèn luyện kĩ năng số, ngoại ngữ và tác phong công nghiệp để nâng năng suất lao động và sức cạnh tranh. Các phương án nhiễu sai: tăng giờ làm thủ công và dựa vào lao động giá rẻ chỉ tạo lợi thế ngắn hạn, năng suất thấp; giữ nguyên mô hình truyền thống làm tụt hậu so với các nước; cắt giảm đầu tư giáo dục đi ngược yêu cầu phát triển nhân lực. Mẹo nhớ: nhân lực chất lượng cao là chìa khóa của năng suất."
  },
  {
    "id": "G12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chất lượng cuộc sống của người dân nước ta vẫn còn chênh lệch chủ yếu giữa:",
    "options": [
      "Các quận nội thành với nhau trong cùng một thành phố lớn như Hà Nội",
      "Thành thị với nông thôn và giữa vùng đồng bằng với vùng trung du, miền núi",
      "Các tỉnh giáp biển với nhau do khác nhau về diện tích đất nông nghiệp",
      "Các tỉnh giáp biển với nhau do khác nhau về diện tích đất nông nghiệp và chiều dài bờ biển"
    ],
    "correctIndex": 1,
    "hint": "Vùng sâu, vùng xa còn khó khăn về hạ tầng y tế, giáo dục và thu nhập.",
    "explanation": "Kiến thức nền: dù chất lượng cuộc sống nâng cao, vẫn còn chênh lệch lớn về thu nhập, mức sống, khả năng tiếp cận y tế, giáo dục, điện, nước sạch giữa thành thị và nông thôn, giữa đồng bằng với trung du, miền núi (nhất là vùng sâu, vùng xa, vùng dân tộc thiểu số). Các phương án nhiễu sai: chênh lệch giữa các quận nội thành hoặc giữa các tỉnh giáp biển không phải khoảng cách chủ yếu; khẳng định không còn chênh lệch là sai thực tế, do vẫn còn nhiều xã nghèo, vùng khó khăn. Mẹo nhớ: khoảng cách lớn nhất là thành thị – nông thôn và đồng bằng – miền núi."
  },
  {
    "id": "G12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Lao động, việc làm và chất lượng cuộc sống của nhân dân",
    "category": "exam",
    "difficulty": "hard",
    "question": "Xuất khẩu lao động có vai trò nào sau đây đối với kinh tế – xã hội nước ta?",
    "options": [
      "Chỉ mang lại lợi ích cho các nước tiếp nhận lao động, còn nước ta không thu được bất kì lợi ích kinh tế – xã hội nào",
      "Làm tăng tỉ lệ thất nghiệp trong nước vì lao động có tay nghề đều ở lại nước ngoài",
      "Giải quyết việc làm, tăng thu nhập ngoại tệ và giúp người lao động tiếp thu tác phong công nghiệp",
      "Làm giảm số người trong độ tuổi lao động đến mức thiếu hụt hoàn toàn nguồn nhân lực"
    ],
    "correctIndex": 2,
    "hint": "Gửi lao động đi làm việc có thời hạn ở nước ngoài.",
    "explanation": "Kiến thức nền: xuất khẩu lao động là đưa người lao động đi làm việc có thời hạn ở nước ngoài; vai trò chủ yếu là giải quyết việc làm, tăng thu nhập cho người lao động và gia đình, nguồn ngoại tệ (kiều hối) gửi về, đồng thời giúp lao động học hỏi kĩ thuật, tác phong công nghiệp và kỉ luật lao động. Các phương án nhiễu sai: xuất khẩu lao động làm giảm áp lực việc làm trong nước chứ không làm tăng thất nghiệp; nước ta có nguồn lao động dồi dào nên không thiếu hụt hoàn toàn; kiều hối là nguồn thu đáng kể nên nước ta cũng có lợi ích. Mẹo nhớ: xuất khẩu lao động = việc làm + ngoại tệ + tay nghề."
  },
  {
    "id": "G12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật của quá trình đô thị hóa ở nước ta hiện nay là:",
    "options": [
      "Đô thị hóa diễn ra chậm, trình độ còn thấp nhưng tỉ lệ dân thành thị đang tăng nhanh",
      "Đô thị hóa phát triển đồng đều ở tất cả các vùng, không có sự chênh lệch giữa các vùng",
      "Số lượng đô thị ngày càng giảm mạnh do quy mô các đô thị nhỏ bị thu hẹp dần",
      "Tỉ lệ dân thành thị đã đạt trên 90% và cao hơn nhiều so với mức trung bình của thế giới"
    ],
    "correctIndex": 0,
    "hint": "Tỉ lệ dân thành thị nước ta hiện nay vào khoảng gần 40%, thấp hơn mức trung bình thế giới.",
    "explanation": "Kiến thức nền: đô thị hóa ở nước ta xuất phát điểm thấp, trong quá khứ diễn ra chậm, trình độ đô thị hóa còn thấp (tỉ lệ dân thành thị mới khoảng gần 40%), nhưng những năm gần đây tăng nhanh cùng quá trình công nghiệp hóa, hiện đại hóa; đồng thời phân bố không đều giữa các vùng. Các phương án nhiễu sai: tỉ lệ dân thành thị trên 90% là mức của các nước phát triển, nước ta còn thấp hơn mức trung bình thế giới; đô thị hóa không đồng đều, tập trung ở Đông Nam Bộ, Đồng bằng sông Hồng; số lượng đô thị tăng chứ không giảm. Mẹo nhớ: xuất phát thấp, tốc độ tăng nhanh, phân bố không đều."
  },
  {
    "id": "G12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai đô thị đặc biệt của Việt Nam hiện nay là:",
    "options": [
      "Hà Nội và Đà Nẵng (trung tâm kinh tế lớn ở hai miền Bắc, Trung)",
      "Hà Nội và Thành phố Hồ Chí Minh",
      "TP. Hồ Chí Minh và Cần Thơ (trung tâm vùng đồng bằng sông Cửu Long)",
      "Hải Phòng và Đà Nẵng (đô thị loại I trực thuộc Trung ương)"
    ],
    "correctIndex": 1,
    "hint": "Hai trung tâm kinh tế, chính trị, văn hóa lớn nhất cả nước.",
    "explanation": "Kiến thức nền: theo phân loại đô thị của Việt Nam, đô thị loại đặc biệt là những đô thị có vai trò là thủ đô hoặc trung tâm tổng hợp cấp quốc gia, quy mô dân số và mức độ đô thị hóa rất cao; hiện có hai đô thị loại đặc biệt là Hà Nội và Thành phố Hồ Chí Minh. Các phương án nhiễu sai: Hải Phòng, Đà Nẵng, Cần Thơ là các thành phố trực thuộc Trung ương, đô thị loại I, quy mô và vai trò thấp hơn hai đô thị đặc biệt (dù là trung tâm vùng hoặc cửa ngõ quan trọng). Mẹo nhớ: hai đô thị lớn nhất cả nước, ở hai đầu đất nước: Hà Nội – TP. Hồ Chí Minh."
  },
  {
    "id": "G12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng có tỉ lệ dân thành thị cao nhất cả nước hiện nay là:",
    "options": [
      "Trung du và miền núi Bắc Bộ, nơi có nhiều thị xã, thị trấn nhỏ",
      "Đồng bằng sông Hồng, vùng có mật độ dân số cao nhất cả nước",
      "Tây Nguyên, nơi có các đô thị lớn như Buôn Ma Thuột, Pleiku",
      "Đông Nam Bộ"
    ],
    "correctIndex": 3,
    "hint": "Nơi có TP. Hồ Chí Minh, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu phát triển công nghiệp mạnh.",
    "explanation": "Kiến thức nền: Đông Nam Bộ có TP. Hồ Chí Minh cùng hàng loạt đô thị công nghiệp (Biên Hòa, Thủ Dầu Một, Vũng Tàu...), công nghiệp và dịch vụ phát triển mạnh nên mức độ đô thị hóa và tỉ lệ dân thành thị cao nhất cả nước. Các phương án nhiễu sai: Đồng bằng sông Hồng đông dân, mật độ cao nhưng tỉ lệ dân thành thị thấp hơn Đông Nam Bộ; Tây Nguyên và Trung du, miền núi Bắc Bộ có đô thị quy mô nhỏ, dân cư nông thôn chiếm đa số nên tỉ lệ dân thành thị thấp. Mẹo nhớ: công nghiệp – dịch vụ mạnh nhất = đô thị hóa cao nhất = Đông Nam Bộ."
  },
  {
    "id": "G12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Tác động tích cực chủ yếu của đô thị hóa đối với phát triển kinh tế nước ta là:",
    "options": [
      "Làm giảm nhu cầu tiêu thụ hàng hóa và thu hẹp quy mô thị trường trong nước",
      "Xóa bỏ hoàn toàn các khu công nghiệp và thay bằng các khu dân cư thuần túy",
      "Làm tăng tỉ lệ lao động thuần nông và mở rộng diện tích đất canh tác ở khu vực nông thôn nước ta",
      "Tạo động lực tăng trưởng kinh tế, chuyển dịch cơ cấu lao động và thu hút vốn đầu tư"
    ],
    "correctIndex": 3,
    "hint": "Các đô thị đóng góp phần lớn GDP cả nước.",
    "explanation": "Kiến thức nền: đô thị là nơi tập trung công nghiệp, dịch vụ, vốn, công nghệ và lao động chất lượng cao nên đô thị hóa thúc đẩy tăng trưởng kinh tế, chuyển dịch cơ cấu kinh tế và cơ cấu lao động từ nông nghiệp sang công nghiệp, dịch vụ, mở rộng thị trường tiêu thụ và tạo nhiều việc làm; các đô thị đóng góp phần lớn GDP cả nước. Các phương án nhiễu sai: đô thị hóa làm giảm tỉ lệ lao động thuần nông chứ không tăng; đô thị đông dân làm tăng nhu cầu tiêu thụ; khu công nghiệp gắn với đô thị phát triển chứ không bị xóa bỏ. Mẹo nhớ: đô thị = đầu tàu tăng trưởng."
  },
  {
    "id": "G12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạng lưới đô thị nước ta được phân thành mấy loại?",
    "options": [
      "4 loại (loại I, II, III và IV)",
      "6 loại (đặc biệt và loại I, II, III, IV, V)",
      "3 loại (đô thị lớn, đô thị trung bình và đô thị nhỏ)",
      "5 loại (loại I, II, III, IV và V)"
    ],
    "correctIndex": 1,
    "hint": "Từ loại V lên loại I và thêm một loại cao nhất nữa.",
    "explanation": "Kiến thức nền: mạng lưới đô thị Việt Nam được phân thành 6 loại theo quy mô dân số, mật độ dân số, tỉ lệ lao động phi nông nghiệp, trình độ phát triển cơ sở hạ tầng và vai trò: đô thị loại đặc biệt, loại I, loại II, loại III, loại IV và loại V. Các phương án nhiễu sai: 5 loại (I – V) bỏ sót loại đặc biệt; 4 loại và 3 loại thiếu nhiều cấp phân loại so với quy định; cách chia ‘lớn – trung bình – nhỏ’ chỉ là cách gọi thông thường, không phải phân loại chính thức. Mẹo nhớ: ĐB – I – II – III – IV – V = 6 loại."
  },
  {
    "id": "G12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạn chế và hậu quả thường gặp của quá trình đô thị hóa tự phát, thiếu quy hoạch là:",
    "options": [
      "Không khí đô thị ngày càng sạch hơn nhờ mật độ xây dựng và dân cư tăng",
      "Giá đất đô thị giảm mạnh và nhiều khu đô thị bị bỏ hoang không có người ở",
      "Ùn tắc giao thông, quá tải hạ tầng, ô nhiễm môi trường và thiếu nhà ở",
      "Thiếu người tiêu dùng và dịch vụ nên các ngành thương mại bị đình trệ"
    ],
    "correctIndex": 2,
    "hint": "Sức ép dân số tăng nhanh hơn tốc độ phát triển hạ tầng.",
    "explanation": "Kiến thức nền: khi đô thị hóa nhanh, tự phát, thiếu quy hoạch, dân số tăng nhanh hơn khả năng đáp ứng của hạ tầng, dẫn tới ùn tắc giao thông, ngập úng, quá tải điện nước, ô nhiễm không khí, nước, rác thải, thiếu nhà ở, hình thành khu nhà ổ chuột và nhiều vấn đề xã hội. Các phương án nhiễu sai: giá đất đô thị thường tăng cao chứ không giảm; không khí đô thị ô nhiễm nhiều hơn do giao thông, công nghiệp; đô thị tập trung đông người nên nhu cầu tiêu dùng, dịch vụ lớn chứ không thiếu. Mẹo nhớ: đô thị hóa tự phát = tắc đường, ngập úng, ô nhiễm, thiếu nhà."
  },
  {
    "id": "G12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự phân bố đô thị ở nước ta hiện nay có đặc điểm là:",
    "options": [
      "Tập trung dày đặc ở đồng bằng và ven biển, thưa thớt và quy mô nhỏ ở miền núi",
      "Phân bố khá đều giữa đồng bằng và miền núi, quy mô các đô thị xấp xỉ nhau",
      "Phần lớn là đô thị loại đặc biệt và loại I, phân bố chủ yếu dọc các vùng biên giới",
      "Tập trung chủ yếu ở vùng núi cao Tây Bắc và Tây Nguyên, thưa thớt ở đồng bằng"
    ],
    "correctIndex": 0,
    "hint": "Đô thị gắn liền với các đầu mối giao thông và vùng kinh tế phát triển.",
    "explanation": "Kiến thức nền: đô thị gắn với nơi có kinh tế phát triển, dân cư đông và đầu mối giao thông nên tập trung dày ở đồng bằng, ven biển và dọc các trục giao thông huyết mạch (Đồng bằng sông Hồng, Đông Nam Bộ, duyên hải); miền núi địa hình hiểm trở, kinh tế chậm phát triển nên đô thị thưa thớt, quy mô nhỏ. Các phương án nhiễu sai: phân bố không đều giữa đồng bằng và miền núi; Tây Bắc, Tây Nguyên chỉ có các đô thị nhỏ và vừa, không phải nơi tập trung chủ yếu; đô thị loại đặc biệt chỉ có hai đô thị (Hà Nội, TP. Hồ Chí Minh) và không nằm ở biên giới. Mẹo nhớ: đô thị ở nơi dân đông, kinh tế mạnh, giao thông thuận lợi."
  },
  {
    "id": "G12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xu hướng phát triển đô thị hiện đại ở Việt Nam hiện nay hướng tới mục tiêu nào?",
    "options": [
      "Xây dựng đô thị xanh, đô thị thông minh và phát triển bền vững, thích ứng biến đổi khí hậu",
      "Chỉ phát triển các siêu đô thị có trên 20 triệu dân và dừng phát triển các đô thị nhỏ và vừa trên cả nước",
      "Hạn chế ứng dụng công nghệ số trong quản lí đô thị để giảm chi phí đầu tư",
      "Thu hẹp toàn bộ không gian cây xanh để xây thêm chung cư và khu thương mại"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp công nghệ thông minh và bảo vệ môi trường.",
    "explanation": "Kiến thức nền: định hướng quy hoạch và phát triển đô thị hiện nay là hình thành mạng lưới đô thị xanh, thông minh, phát triển bền vững: tăng không gian xanh, tiết kiệm năng lượng, quản lí đô thị bằng công nghệ số, giao thông công cộng, thích ứng biến đổi khí hậu và phát triển hài hòa giữa đô thị lớn với đô thị vừa và nhỏ. Các phương án nhiễu sai: chỉ phát triển siêu đô thị trên 20 triệu dân không phù hợp quy mô dân số và dễ gây quá tải; thu hẹp cây xanh làm môi trường xấu đi; hạn chế công nghệ số đi ngược xu hướng quản lí đô thị thông minh. Mẹo nhớ: xanh – thông minh – bền vững."
  },
  {
    "id": "G12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu làm cho tỉ lệ dân thành thị nước ta tăng nhanh trong thời gian qua là:",
    "options": [
      "Công nghiệp hóa, hiện đại hóa; mở rộng địa giới hành chính; thu hút lao động về đô thị",
      "Tỉ lệ sinh ở thành thị cao hơn gấp 5 lần so với nông thôn nên dân số thành thị tăng nhanh",
      "Khí hậu ở thành thị mát mẻ hơn nông thôn nên dân cư di chuyển vào đô thị ngày càng nhiều",
      "Dân số nông thôn không còn làm nông nghiệp nữa nên toàn bộ chuyển ra sống ở thành thị"
    ],
    "correctIndex": 0,
    "hint": "Công nghiệp và dịch vụ tạo nhiều việc làm thu hút dân cư.",
    "explanation": "Kiến thức nền: tỉ lệ dân thành thị tăng chủ yếu do quá trình công nghiệp hóa, hiện đại hóa: các khu công nghiệp, khu chế xuất và dịch vụ tạo nhiều việc làm thu hút lao động nông thôn ra đô thị; ngoài ra còn do mở rộng địa giới hành chính (nâng cấp thị trấn thành thị xã, thành phố, mở rộng nội thành) và nâng cấp các đô thị. Các phương án nhiễu sai: khí hậu thành thị không phải nguyên nhân thu hút; nông thôn vẫn còn nhiều người làm nông nghiệp; tỉ lệ sinh ở thành thị thấp hơn nông thôn chứ không cao gấp 5 lần. Mẹo nhớ: công nghiệp hóa kéo theo đô thị hóa."
  },
  {
    "id": "G12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Đô thị hóa: Đặc điểm đô thị hóa và mạng lưới đô thị ở Việt Nam",
    "category": "exam",
    "difficulty": "hard",
    "question": "Các thành phố trực thuộc Trung ương của Việt Nam (từ năm 2025) gồm:",
    "options": [
      "Hà Nội, TP. Hồ Chí Minh, Hải Phòng, Đà Nẵng, Cần Thơ và Huế",
      "Hà Nội, TP. Hồ Chí Minh, Nha Trang, Vũng Tàu, Đà Lạt và Hải Phòng",
      "TP. Hồ Chí Minh, Biên Hòa, Thủ Dầu Một, Cần Thơ, Nha Trang và Huế",
      "Hà Nội, Hải Phòng, Vinh, Đà Lạt, Buôn Ma Thuột và Cần Thơ"
    ],
    "correctIndex": 0,
    "hint": "Năm thành phố trực thuộc Trung ương truyền thống cộng thêm một thành phố ở miền Trung được nâng cấp từ năm 2025.",
    "explanation": "Kiến thức nền: các thành phố trực thuộc Trung ương gồm Hà Nội, TP. Hồ Chí Minh, Hải Phòng, Đà Nẵng, Cần Thơ (năm thành phố truyền thống) và thành phố Huế (được nâng cấp thành thành phố trực thuộc Trung ương từ năm 2025), tức tổng cộng 6 thành phố. Các phương án nhiễu sai: Biên Hòa, Thủ Dầu Một, Nha Trang, Vũng Tàu, Đà Lạt, Vinh, Buôn Ma Thuột là các thành phố trực thuộc tỉnh (dù nhiều nơi là đô thị loại I hoặc II), không phải thành phố trực thuộc Trung ương. Mẹo nhớ: Bắc – Hà Nội, Hải Phòng; Trung – Huế, Đà Nẵng; Nam – TP. Hồ Chí Minh, Cần Thơ."
  },
  {
    "id": "G12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Xu hướng chuyển dịch cơ cấu ngành kinh tế của nước ta hiện nay là:",
    "options": [
      "Giảm tỉ trọng khu vực dịch vụ, tăng tỉ trọng khu vực khai khoáng thô và nông nghiệp",
      "Giảm tỉ trọng khu vực nông – lâm – thủy sản; tăng tỉ trọng khu vực công nghiệp – xây dựng và dịch vụ",
      "Tăng tỉ trọng khu vực nông nghiệp, giảm tỉ trọng khu vực công nghiệp và dịch vụ",
      "Giữ nguyên tỉ trọng giữa ba khu vực kinh tế trong suốt nhiều thập kỉ qua"
    ],
    "correctIndex": 1,
    "hint": "Quy luật chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa.",
    "explanation": "Kiến thức nền: theo hướng công nghiệp hóa, hiện đại hóa, trong cơ cấu GDP tỉ trọng khu vực nông – lâm – thủy sản giảm dần, tỉ trọng công nghiệp – xây dựng và dịch vụ tăng; trong đó dịch vụ chiếm tỉ trọng lớn nhất. Các phương án nhiễu sai: giảm dịch vụ và tăng khai khoáng thô, hay tăng nông nghiệp và giảm công nghiệp là chiều ngược lại của xu hướng; không có chuyện giữ nguyên tỉ trọng vì cơ cấu kinh tế liên tục thay đổi qua các giai đoạn. Mẹo nhớ: nông nghiệp giảm, công nghiệp – dịch vụ tăng."
  },
  {
    "id": "G12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong cơ cấu thành phần kinh tế ở nước ta hiện nay, thành phần nào giữ vai trò chủ đạo?",
    "options": [
      "Kinh tế tập thể, với nòng cốt là các hợp tác xã",
      "Kinh tế Nhà nước, nắm giữ các ngành then chốt",
      "Kinh tế có vốn đầu tư nước ngoài, đóng góp lớn cho xuất khẩu",
      "Kinh tế tư nhân, một động lực quan trọng của nền kinh tế"
    ],
    "correctIndex": 1,
    "hint": "Thành phần nắm giữ các ngành, lĩnh vực then chốt của nền kinh tế.",
    "explanation": "Kiến thức nền: nền kinh tế nước ta là kinh tế thị trường định hướng xã hội chủ nghĩa nhiều thành phần; kinh tế Nhà nước giữ vai trò chủ đạo, nắm giữ các ngành, lĩnh vực then chốt, là công cụ định hướng và điều tiết nền kinh tế; kinh tế tập thể cùng kinh tế Nhà nước là nền tảng. Các phương án nhiễu sai: kinh tế tư nhân là một động lực quan trọng nhưng không giữ vai trò chủ đạo; kinh tế tập thể là nền tảng cùng với kinh tế Nhà nước chứ không phải chủ đạo; khu vực có vốn đầu tư nước ngoài đóng góp lớn vào xuất khẩu và công nghiệp nhưng không giữ vai trò chủ đạo. Mẹo nhớ: Nhà nước chủ đạo – tư nhân động lực – tập thể nền tảng."
  },
  {
    "id": "G12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nội bộ ngành nông – lâm – thủy sản, sự chuyển dịch tích cực thể hiện ở việc:",
    "options": [
      "Tăng tỉ trọng trồng lúa gạo, giảm tỉ trọng thủy sản và chăn nuôi",
      "Loại bỏ hoàn toàn cây công nghiệp để mở rộng diện tích trồng lúa gạo",
      "Chỉ tập trung vào khai thác gỗ tự nhiên, bỏ qua trồng trọt, chăn nuôi và nuôi trồng thủy sản",
      "Giảm tỉ trọng ngành trồng trọt, tăng tỉ trọng ngành chăn nuôi và thủy sản"
    ],
    "correctIndex": 3,
    "hint": "Thủy sản và chăn nuôi có giá trị hàng hóa và xuất khẩu cao.",
    "explanation": "Kiến thức nền: trong nội bộ ngành nông – lâm – thủy sản, cơ cấu chuyển dịch theo hướng giảm tỉ trọng ngành trồng trọt, tăng tỉ trọng chăn nuôi và thủy sản, vì hai ngành này có giá trị hàng hóa, giá trị xuất khẩu cao, phù hợp định hướng sản xuất hàng hóa, nâng cao hiệu quả. Các phương án nhiễu sai: không loại bỏ cây công nghiệp vì đây là thế mạnh xuất khẩu; tăng trồng lúa, giảm thủy sản là xu hướng ngược; chỉ khai thác gỗ tự nhiên trái với bảo vệ rừng và đa dạng hóa sản xuất. Mẹo nhớ: trồng trọt giảm tương đối, chăn nuôi và thủy sản tăng."
  },
  {
    "id": "G12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "application",
    "difficulty": "medium",
    "question": "Thành phần kinh tế nào có tốc độ tăng trưởng nhanh và đóng góp ngày càng lớn vào kim ngạch xuất khẩu của nước ta?",
    "options": [
      "Kinh tế có vốn đầu tư nước ngoài (FDI)",
      "Kinh tế tập thể, tập trung chủ yếu ở khu vực nông thôn",
      "Kinh tế hợp tác xã truyền thống, chủ yếu sản xuất nhỏ lẻ",
      "Kinh tế hộ gia đình tự cung tự cấp ở vùng sâu, vùng xa"
    ],
    "correctIndex": 0,
    "hint": "Nhờ chính sách mở cửa hội nhập thu hút các tập đoàn đa quốc gia.",
    "explanation": "Kiến thức nền: nhờ chính sách mở cửa, hội nhập, nước ta thu hút nhiều dự án FDI trong công nghiệp chế biến, chế tạo, điện tử (Samsung, LG, Intel...); khu vực có vốn đầu tư nước ngoài có tốc độ tăng trưởng nhanh, đóng góp tỉ trọng rất lớn vào giá trị sản xuất công nghiệp và kim ngạch xuất khẩu. Các phương án nhiễu sai: kinh tế hợp tác xã, kinh tế tập thể và kinh tế hộ gia đình tự cung tự cấp có quy mô nhỏ, tỉ trọng đóng góp vào xuất khẩu thấp, chủ yếu phục vụ nhu cầu tại chỗ. Mẹo nhớ: xuất khẩu lớn = FDI."
  },
  {
    "id": "G12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "application",
    "difficulty": "medium",
    "question": "Chuyển dịch cơ cấu lãnh thổ kinh tế ở nước ta biểu hiện rõ qua việc hình thành:",
    "options": [
      "Việc chia cắt thị trường giữa các tỉnh nhằm bảo vệ sản xuất của từng địa phương",
      "Các vùng động lực phát triển kinh tế, vùng chuyên canh nông nghiệp, khu công nghiệp và khu chế xuất",
      "Xóa bỏ ranh giới các vùng kinh tế để cả nước chỉ có một thị trường duy nhất",
      "Chỉ tập trung phát triển kinh tế ở một tỉnh duy nhất, các tỉnh khác chỉ làm vùng cung cấp"
    ],
    "correctIndex": 1,
    "hint": "Phát huy thế mạnh riêng của từng vùng lãnh thổ.",
    "explanation": "Kiến thức nền: cơ cấu lãnh thổ chuyển dịch theo hướng phát huy thế mạnh từng vùng, gắn với hình thành các vùng kinh tế trọng điểm, vùng động lực phát triển, các vùng chuyên canh nông nghiệp, khu công nghiệp, khu chế xuất, khu kinh tế ven biển, khu công nghệ cao; tăng cường liên kết vùng. Các phương án nhiễu sai: không xóa bỏ ranh giới các vùng mà phát huy thế mạnh từng vùng; không thể chỉ tập trung ở một tỉnh vì mục tiêu là phát triển cân đối; chia cắt thị trường các tỉnh đi ngược xu hướng liên kết vùng, thống nhất thị trường. Mẹo nhớ: lãnh thổ chuyển dịch = vùng động lực + vùng chuyên canh + khu công nghiệp."
  },
  {
    "id": "G12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nội bộ ngành công nghiệp, cơ cấu đang chuyển dịch theo hướng:",
    "options": [
      "Giảm tỉ trọng sản xuất điện tử, phần mềm để tập trung vào công nghiệp khai thác",
      "Chỉ phát triển thủ công nghiệp, không phát triển công nghiệp hiện đại quy mô lớn",
      "Tăng mạnh tỉ trọng khai thác tài nguyên thô để xuất khẩu, giảm tỉ trọng công nghiệp chế biến và chế tạo",
      "Tăng tỉ trọng công nghiệp chế biến, chế tạo công nghệ cao; giảm tỉ trọng công nghiệp khai khoáng"
    ],
    "correctIndex": 3,
    "hint": "Chuyển từ gia công thô sang chế biến sâu và công nghệ cao.",
    "explanation": "Kiến thức nền: trong nội bộ công nghiệp, cơ cấu chuyển dịch theo hướng tăng tỉ trọng công nghiệp chế biến, chế tạo (đặc biệt điện tử, máy móc, ô tô, dệt may chất lượng cao), giảm tỉ trọng công nghiệp khai khoáng, tăng hàm lượng công nghệ và giá trị gia tăng. Các phương án nhiễu sai: tăng khai thác tài nguyên thô để xuất khẩu làm cạn kiệt tài nguyên, giá trị thấp; chỉ phát triển thủ công nghiệp đi ngược yêu cầu công nghiệp hóa, hiện đại hóa; giảm điện tử, phần mềm trái với xu hướng phát triển công nghiệp công nghệ cao. Mẹo nhớ: khai khoáng giảm, chế biến – chế tạo tăng."
  },
  {
    "id": "G12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân cơ bản thúc đẩy chuyển dịch cơ cấu kinh tế theo hướng tích cực ở nước ta từ năm 1986 đến nay là:",
    "options": [
      "Đường lối Đổi mới, thực hiện công nghiệp hóa – hiện đại hóa và hội nhập kinh tế quốc tế",
      "Sự thay đổi của khí hậu nhiệt đới gió mùa làm tăng năng suất cây trồng và vật nuôi trên cả nước",
      "Phát hiện nhiều mỏ khoáng sản lớn (vàng, kim cương) nên khai thác xuất khẩu mạnh",
      "Dân số nước ta giảm mạnh làm giảm áp lực việc làm và nhu cầu tiêu dùng"
    ],
    "correctIndex": 0,
    "hint": "Bắt đầu từ Đại hội Đảng lần thứ VI (1986).",
    "explanation": "Kiến thức nền: từ năm 1986, công cuộc Đổi mới chuyển sang nền kinh tế thị trường định hướng xã hội chủ nghĩa, phát triển nhiều thành phần, đẩy mạnh công nghiệp hóa, hiện đại hóa, mở cửa và hội nhập kinh tế quốc tế (ASEAN, WTO, các hiệp định thương mại tự do) đã tạo bước ngoặt cho chuyển dịch cơ cấu kinh tế. Các phương án nhiễu sai: khí hậu nhiệt đới gió mùa không thay đổi trong thời gian ngắn; dân số nước ta vẫn tăng chứ không giảm mạnh; các mỏ khoáng sản không phải nguyên nhân cơ bản, nước ta không có mỏ kim cương lớn. Mẹo nhớ: Đổi mới 1986 = chuyển dịch cơ cấu."
  },
  {
    "id": "G12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao khu vực dịch vụ hiện nay chiếm tỉ trọng lớn nhất trong cơ cấu GDP của nước ta?",
    "options": [
      "Do sản xuất công nghiệp ngừng phát triển và chuyển hết hoạt động sản xuất ra nước ngoài từ nhiều năm nay",
      "Do sự phát triển mạnh của thương mại, du lịch, tài chính, ngân hàng, viễn thông và logistics",
      "Do số lao động nông nghiệp đã giảm hết nên không còn ai sản xuất nông sản trong nước",
      "Do giá nông sản xuất khẩu giảm mạnh nên Nhà nước hạn chế sản xuất nông nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Các ngành dịch vụ hiện đại phát triển bùng nổ đáp ứng nhu cầu sản xuất và đời sống.",
    "explanation": "Kiến thức nền: cùng với tăng thu nhập và đô thị hóa, nhu cầu về thương mại, du lịch, tài chính – ngân hàng, vận tải – logistics, viễn thông, công nghệ thông tin tăng nhanh, các ngành này phát triển mạnh, đóng góp trên 40% GDP, chiếm tỉ trọng lớn nhất trong ba khu vực. Các phương án nhiễu sai: công nghiệp vẫn phát triển mạnh và chiếm tỉ trọng lớn thứ hai chứ không ngừng hoạt động; lao động nông nghiệp giảm nhưng vẫn còn chiếm tỉ lệ đáng kể; nông nghiệp vẫn được Nhà nước khuyến khích, giá nông sản biến động không phải lí do làm dịch vụ lớn nhất. Mẹo nhớ: kinh tế phát triển thì dịch vụ lớn dần."
  },
  {
    "id": "G12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa của việc phát triển nền kinh tế nhiều thành phần ở nước ta là:",
    "options": [
      "Thu hẹp quy mô thị trường trong nước do các thành phần kinh tế cạnh tranh gay gắt",
      "Huy động mọi nguồn lực trong và ngoài nước vào phát triển kinh tế, tạo việc làm và tăng sức cạnh tranh",
      "Loại bỏ hoàn toàn vai trò quản lí của Nhà nước đối với hoạt động kinh tế",
      "Chỉ cho phép doanh nghiệp nước ngoài hoạt động để tận dụng vốn và công nghệ tiên tiến"
    ],
    "correctIndex": 1,
    "hint": "Phát huy tiềm năng của cả khu vực nhà nước, tư nhân, tập thể và FDI.",
    "explanation": "Kiến thức nền: kinh tế nhiều thành phần (Nhà nước, tập thể, tư nhân, cá thể, có vốn đầu tư nước ngoài) cho phép huy động mọi nguồn vốn, lao động, công nghệ, kinh nghiệm quản lí trong và ngoài nước, tạo nhiều việc làm, tăng cạnh tranh và hiệu quả kinh tế. Các phương án nhiễu sai: không chỉ cho phép doanh nghiệp nước ngoài mà khuyến khích mọi thành phần; cạnh tranh lành mạnh mở rộng chứ không thu hẹp thị trường; Nhà nước vẫn quản lí, điều tiết và giữ vai trò chủ đạo chứ không bị loại bỏ. Mẹo nhớ: nhiều thành phần = nhiều nguồn lực = nhiều việc làm."
  },
  {
    "id": "G12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chuyển dịch cơ cấu kinh tế: Cơ cấu ngành, cơ cấu thành phần và cơ cấu lãnh thổ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mặc dù tỉ trọng khu vực nông – lâm – thủy sản trong GDP giảm, nhưng giá trị tuyệt đối của khu vực này vẫn tăng là nhờ:",
    "options": [
      "Thời tiết ổn định, không còn thiên tai ảnh hưởng đến cây trồng và vật nuôi",
      "Giá phân bón giảm mạnh nên nông dân mở rộng diện tích gieo trồng một cách tự phát",
      "Áp dụng khoa học kĩ thuật, thâm canh, chuyển đổi cơ cấu cây trồng vật nuôi nâng cao năng suất và chất lượng",
      "Mở rộng diện tích rừng tự nhiên để tăng khai thác gỗ phục vụ xuất khẩu"
    ],
    "correctIndex": 2,
    "hint": "Tỉ trọng giảm là giảm tương đối so với tốc độ tăng nhanh hơn của công nghiệp và dịch vụ.",
    "explanation": "Kiến thức nền: tỉ trọng của một khu vực trong GDP giảm là giảm tương đối vì công nghiệp và dịch vụ tăng nhanh hơn; còn giá trị tuyệt đối của nông – lâm – thủy sản vẫn tăng nhờ áp dụng tiến bộ khoa học kĩ thuật, thâm canh, tăng vụ, chuyển đổi cơ cấu cây trồng, vật nuôi, phát triển nông nghiệp công nghệ cao nên năng suất, sản lượng và giá trị xuất khẩu đều tăng. Các phương án nhiễu sai: giá phân bón không giảm mạnh và mở rộng diện tích tự phát không bền vững; không khai thác thêm rừng tự nhiên để lấy gỗ; thiên tai vẫn xảy ra thường xuyên. Mẹo nhớ: tỉ trọng giảm ≠ giá trị giảm."
  },
  {
    "id": "G12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế mạnh tự nhiên hàng đầu của nền nông nghiệp nhiệt đới nước ta là:",
    "options": [
      "Địa hình hoàn toàn bằng phẳng, không có đồi núi nên rất dễ cơ giới hóa toàn bộ quá trình sản xuất nông nghiệp",
      "Không bao giờ chịu ảnh hưởng của sâu bệnh và thiên tai nên sản lượng luôn ổn định",
      "Mùa đông có băng tuyết kéo dài giúp diệt sâu bệnh và tích nước cho mùa gieo trồng sau",
      "Đất đa dạng (phù sa, feralit), khí hậu nhiệt đới ẩm gió mùa phân hóa đa dạng, nguồn nước phong phú"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt ẩm dồi dào, đất đai màu mỡ và khí hậu phân hóa.",
    "explanation": "Kiến thức nền: lợi thế tự nhiên hàng đầu là tài nguyên đất đa dạng (đất phù sa ở đồng bằng, đất feralit và đất badan ở đồi núi, cao nguyên), khí hậu nhiệt đới ẩm gió mùa nhiệt ẩm dồi dào và phân hóa theo mùa, theo độ cao, nguồn nước phong phú nên đa dạng hóa cây trồng, vật nuôi, tăng vụ quanh năm. Các phương án nhiễu sai: địa hình nước ta có tới 3/4 là đồi núi nên không thể bằng phẳng hoàn toàn; nước ta không có băng tuyết ở đồng bằng; sâu bệnh và thiên tai xảy ra thường xuyên là khó khăn lớn. Mẹo nhớ: đất – khí hậu – nước = ba lợi thế tự nhiên."
  },
  {
    "id": "G12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khó khăn lớn nhất của tính chất nhiệt đới ẩm gió mùa đối với sản xuất nông nghiệp là:",
    "options": [
      "Đất đai quá cứng, nhiễm mặn trên diện rộng nên không thể canh tác được",
      "Tính bấp bênh do thiên tai (bão, lũ, hạn, rét hại) và sâu bệnh dễ phát triển",
      "Không thể trồng được các loại cây ăn quả nhiệt đới vì nhiệt độ ở nước ta quá thấp quanh năm",
      "Thiếu ánh sáng mặt trời để cây quang hợp nên năng suất cây trồng thấp"
    ],
    "correctIndex": 1,
    "hint": "Nhiệt ẩm cao vừa giúp cây mọc nhanh vừa thuận lợi cho sâu bệnh, dịch bệnh.",
    "explanation": "Kiến thức nền: khí hậu nhiệt đới ẩm gió mùa thuận lợi cho cây trồng phát triển quanh năm nhưng thời tiết thất thường, nhiều thiên tai (bão, lũ lụt, hạn hán, rét đậm rét hại, sương muối) và nhiệt ẩm cao làm sâu bệnh, dịch bệnh dễ phát sinh, gây rủi ro lớn cho sản xuất nông nghiệp. Các phương án nhiễu sai: ánh sáng và bức xạ ở nước ta rất dồi dào, không thiếu; đất đai nước ta nhiều loại màu mỡ, chỉ nhiễm mặn cục bộ ở ven biển; cây ăn quả nhiệt đới phát triển rất thuận lợi do nhiệt độ cao. Mẹo nhớ: nhiệt ẩm cao = thuận lợi nhưng kèm thiên tai và sâu bệnh."
  },
  {
    "id": "G12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác biệt cơ bản giữa nền nông nghiệp hàng hóa và nền nông nghiệp cổ truyền là:",
    "options": [
      "Nông nghiệp hàng hóa sản xuất quy mô lớn, chuyên môn hóa, gắn công nghiệp chế biến và thị trường",
      "Nông nghiệp hàng hóa không sử dụng máy móc, phân bón mà chủ yếu dựa vào sức người và kinh nghiệm",
      "Nông nghiệp cổ truyền có năng suất và hiệu quả kinh tế cao hơn hẳn nông nghiệp hàng hóa",
      "Nông nghiệp hàng hóa chỉ sản xuất để gia đình tự tiêu dùng, ít bán ra thị trường"
    ],
    "correctIndex": 0,
    "hint": "Mục đích của nông nghiệp hàng hóa là thị trường và lợi nhuận.",
    "explanation": "Kiến thức nền: nông nghiệp cổ truyền sản xuất nhỏ, phân tán, tự cấp tự túc, dựa vào kinh nghiệm và sức người; nông nghiệp hàng hóa sản xuất quy mô lớn, chuyên môn hóa, ứng dụng khoa học kĩ thuật (giống, máy móc, phân bón), gắn với công nghiệp chế biến, thị trường để thu lợi nhuận cao. Các phương án nhiễu sai: nông nghiệp hàng hóa sử dụng nhiều máy móc, phân bón, giống mới; năng suất và hiệu quả của nông nghiệp cổ truyền thấp hơn; sản xuất để tự tiêu dùng là đặc điểm của nông nghiệp cổ truyền. Mẹo nhớ: hàng hóa = để bán, chuyên môn hóa, gắn chế biến và thị trường."
  },
  {
    "id": "G12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc khai thác hiệu quả nền nông nghiệp nhiệt đới ở nước ta thể hiện rõ qua:",
    "options": [
      "Hình thành vùng chuyên canh quy mô lớn, đẩy mạnh tăng vụ, xen canh, gối vụ, đa dạng hóa sản phẩm",
      "Nhập khẩu toàn bộ lương thực từ nước ngoài để dành đất trồng cây công nghiệp",
      "Bỏ hoang đất đồi núi vì không phù hợp với sản xuất nông – lâm nghiệp",
      "Chỉ trồng một vụ lúa duy nhất trong năm để dành thời gian nghỉ ngơi cho đất"
    ],
    "correctIndex": 0,
    "hint": "Tận dụng quỹ thời gian sinh trưởng quanh năm và sự phân hóa vùng.",
    "explanation": "Kiến thức nền: khai thác hiệu quả nền nông nghiệp nhiệt đới thể hiện ở việc hình thành các vùng chuyên canh lớn (lúa ở Đồng bằng sông Cửu Long, Đồng bằng sông Hồng; cà phê ở Tây Nguyên; cao su ở Đông Nam Bộ), đẩy mạnh tăng vụ, xen canh, gối vụ, đa dạng hóa sản phẩm và thâm canh để tận dụng quỹ nhiệt ẩm quanh năm. Các phương án nhiễu sai: chỉ trồng một vụ lúa là lãng phí điều kiện nhiệt ẩm; nước ta tự bảo đảm lương thực và còn xuất khẩu gạo; đất đồi núi rất thích hợp trồng cây công nghiệp lâu năm, cây ăn quả và rừng nên không bỏ hoang. Mẹo nhớ: chuyên canh + tăng vụ + đa dạng hóa."
  },
  {
    "id": "G12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Xu hướng phát triển nông nghiệp hiện đại ở Việt Nam hiện nay là:",
    "options": [
      "Quay lại sản xuất manh mún, tự cung tự cấp theo quy mô hộ gia đình nhỏ",
      "Nông nghiệp công nghệ cao, hữu cơ, xanh gắn với chuỗi giá trị và truy xuất nguồn gốc",
      "Chỉ xuất khẩu nông sản thô chưa qua sơ chế để giảm chi phí chế biến",
      "Tăng sử dụng thuốc trừ sâu hóa học độc hại để nâng sản lượng ngắn hạn"
    ],
    "correctIndex": 1,
    "hint": "Đáp ứng tiêu chuẩn khắt khe của thị trường quốc tế (EU, Mỹ, Nhật...).",
    "explanation": "Kiến thức nền: xu hướng hiện nay là phát triển nông nghiệp công nghệ cao, nông nghiệp hữu cơ, nông nghiệp xanh, áp dụng các tiêu chuẩn VietGAP, GlobalGAP, gắn với chuỗi giá trị, chế biến sâu và truy xuất nguồn gốc để nâng cao giá trị gia tăng, đáp ứng tiêu chuẩn của thị trường EU, Mỹ, Nhật Bản. Các phương án nhiễu sai: chỉ xuất khẩu nông sản thô làm giá trị thấp, dễ bị ép giá; lạm dụng thuốc trừ sâu độc hại gây ô nhiễm, không đạt tiêu chuẩn; sản xuất manh mún, tự cung tự cấp đi ngược yêu cầu nông nghiệp hàng hóa. Mẹo nhớ: công nghệ cao – hữu cơ – xanh – truy xuất nguồn gốc."
  },
  {
    "id": "G12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhân tố nào giữ vai trò quyết định để nâng cao giá trị và sức cạnh tranh của nông sản hàng hóa Việt Nam?",
    "options": [
      "Giảm chất lượng bao bì đóng gói để hạ giá thành sản phẩm xuất khẩu",
      "Công nghiệp chế biến, bảo quản sau thu hoạch và mở rộng thị trường tiêu thụ",
      "Chỉ bán hàng tại chợ truyền thống trong xã, không cần chế biến và bảo quản sau thu hoạch",
      "Tăng số lượng lao động thủ công trên một đơn vị diện tích canh tác"
    ],
    "correctIndex": 1,
    "hint": "Khắc phục tình trạng 'được mùa mất giá' và bán nông sản thô.",
    "explanation": "Kiến thức nền: nông sản tươi dễ hư hỏng và giá thấp nếu bán thô; công nghiệp chế biến, bảo quản sau thu hoạch, xây dựng thương hiệu, đóng gói đạt chuẩn và mở rộng thị trường tiêu thụ trong và ngoài nước giúp nông sản bảo quản lâu hơn, nâng giá trị gia tăng, ổn định đầu ra, hạn chế tình trạng ‘được mùa mất giá’. Các phương án nhiễu sai: chỉ bán chợ truyền thống làm hạn chế thị trường; giảm chất lượng bao bì làm giảm uy tín và khả năng cạnh tranh; tăng lao động thủ công không nâng giá trị mà còn giảm năng suất lao động. Mẹo nhớ: chế biến sâu + bảo quản + thị trường = nông sản giá trị cao."
  },
  {
    "id": "G12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Miền Bắc nước ta có thể trồng được các loại rau quả cận nhiệt và ôn đới (su hào, bắp cải, súp lơ, đào, lê...) vào mùa nào?",
    "options": [
      "Quanh năm như nhau vì nhiệt độ ở miền Bắc luôn ổn định",
      "Vụ đông, nhờ gió mùa Đông Bắc tạo mùa đông lạnh",
      "Vụ hè thu, nhờ nhiệt độ cao và mưa nhiều của mùa hạ",
      "Vụ xuân, nhờ trời nồm ẩm và nhiệt độ tăng dần trong năm"
    ],
    "correctIndex": 1,
    "hint": "Cây cận nhiệt và ôn đới cần nền nhiệt thấp trong một thời gian của năm.",
    "explanation": "Kiến thức nền: gió mùa Đông Bắc tạo mùa đông lạnh 2 – 3 tháng ở miền Bắc nên có thể trồng các loại rau, quả cận nhiệt và ôn đới (su hào, bắp cải, súp lơ, cà rốt, khoai tây, đào, lê...) trong vụ đông; vụ đông đã trở thành vụ sản xuất hàng hóa chính ở Đồng bằng sông Hồng. Các phương án nhiễu sai: mùa hạ nhiệt độ cao, mưa nhiều nên không hợp với cây ôn đới; vụ xuân nhiệt độ tăng dần, độ ẩm cao không đủ lạnh; nhiệt độ miền Bắc không ổn định quanh năm mà thay đổi rõ giữa mùa đông và mùa hạ. Mẹo nhớ: mùa đông lạnh = vụ đông."
  },
  {
    "id": "G12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình thức tổ chức sản xuất nào giúp liên kết hiệu quả giữa nông dân với doanh nghiệp trong nông nghiệp hàng hóa?",
    "options": [
      "Bán lẻ qua nhiều tầng lớp thương lái tự do, không có hợp đồng ràng buộc",
      "Mô hình cánh đồng lớn, hợp tác xã kiểu mới và chuỗi liên kết '4 nhà'",
      "Sản xuất hộ gia đình khép kín nhỏ lẻ, tự lo đầu vào và đầu ra",
      "Chặt bỏ cây công nghiệp để trồng tự phát theo giá thị trường từng năm"
    ],
    "correctIndex": 1,
    "hint": "Liên kết Nhà nước – Nhà nông – Nhà khoa học – Doanh nghiệp.",
    "explanation": "Kiến thức nền: để phát triển nông nghiệp hàng hóa quy mô lớn cần liên kết chuỗi: mô hình cánh đồng lớn, hợp tác xã kiểu mới, chuỗi liên kết ‘4 nhà’ (Nhà nước – Nhà nông – Nhà khoa học – Nhà doanh nghiệp) giúp bảo đảm đầu vào đồng bộ (giống, vật tư, kĩ thuật) và đầu ra ổn định (hợp đồng tiêu thụ), nâng chất lượng và giá trị nông sản. Các phương án nhiễu sai: bán qua nhiều tầng thương lái tự do dễ bị ép giá; sản xuất hộ gia đình khép kín nhỏ lẻ khó đạt tiêu chuẩn, thiếu vốn; trồng tự phát theo giá thị trường gây rủi ro ‘được mùa mất giá’. Mẹo nhớ: Nhà nước – Nhà nông – Nhà khoa học – Doanh nghiệp."
  },
  {
    "id": "G12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nước ta chuyển dần từ phát triển nông nghiệp theo chiều rộng (tăng diện tích) sang chiều sâu có nghĩa là:",
    "options": [
      "Tăng năng suất, chất lượng, hiệu quả kinh tế trên một đơn vị diện tích nhờ khoa học công nghệ",
      "Giảm đầu tư giống mới và kĩ thuật để giảm chi phí sản xuất",
      "Phá thêm rừng để mở rộng đất canh tác và tăng sản lượng nông sản",
      "Chỉ trồng các giống cây truyền thống năng suất thấp để giữ nét văn hóa"
    ],
    "correctIndex": 0,
    "hint": "Quỹ đất nông nghiệp có hạn nên phải thâm canh nâng cao giá trị.",
    "explanation": "Kiến thức nền: quỹ đất nông nghiệp có hạn và ngày càng thu hẹp do đô thị hóa, công nghiệp hóa nên phát triển theo chiều sâu là thâm canh: áp dụng giống mới, công nghệ sinh học, cơ giới hóa, tự động hóa, tưới tiết kiệm… để tăng năng suất, chất lượng, giá trị trên mỗi hecta đất. Các phương án nhiễu sai: phá rừng mở rộng đất là phát triển theo chiều rộng, không bền vững; chỉ trồng giống truyền thống năng suất thấp đi ngược yêu cầu nâng cao hiệu quả; giảm đầu tư giống mới, kĩ thuật làm giảm năng suất và sức cạnh tranh. Mẹo nhớ: chiều rộng = thêm diện tích; chiều sâu = thêm năng suất và giá trị."
  },
  {
    "id": "G12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đặc điểm nền nông nghiệp nhiệt đới và phát triển nông nghiệp hàng hóa",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để chủ động thích ứng với biến đổi khí hậu trong sản xuất nông nghiệp, biện pháp quan trọng nhất là:",
    "options": [
      "Tăng cường khai thác nước ngầm tràn lan để chủ động tưới tiêu trong mùa khô",
      "Chuyển đổi cơ cấu mùa vụ, lai tạo giống chịu hạn – chịu mặn và phát triển thủy lợi thông minh",
      "Giữ nguyên lịch gieo trồng cũ bất chấp những thay đổi bất thường của thời tiết",
      "Ngừng sản xuất nông nghiệp ở các vùng ven biển để tránh ảnh hưởng của xâm nhập mặn và nước biển dâng"
    ],
    "correctIndex": 1,
    "hint": "Thích ứng linh hoạt với hạn hán, xâm nhập mặn và thời tiết cực đoan.",
    "explanation": "Kiến thức nền: biến đổi khí hậu làm hạn hán, xâm nhập mặn, mưa bão thất thường; thích ứng chủ động gồm chuyển đổi cơ cấu mùa vụ, lai tạo và sử dụng giống chịu hạn, chịu mặn, kháng sâu bệnh, phát triển thủy lợi thông minh, tưới tiết kiệm nước và áp dụng nông nghiệp thông minh với khí hậu. Các phương án nhiễu sai: giữ nguyên lịch gieo trồng cũ làm cây trồng dễ bị hại; khai thác nước ngầm tràn lan gây sụt lún, cạn nguồn nước và nhiễm mặn; ngừng sản xuất ở ven biển làm mất sinh kế và an ninh lương thực, không phải giải pháp thích ứng. Mẹo nhớ: đổi mùa vụ – đổi giống – thủy lợi thông minh."
  },
  {
    "id": "G12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai vùng trọng điểm sản xuất lúa gạo lớn nhất của nước ta lần lượt là:",
    "options": [
      "Duyên hải Nam Trung Bộ và Tây Nguyên, nơi có nhiều đồng bằng nhỏ và cao nguyên",
      "Đông Nam Bộ và Tây Nguyên, nơi có đất đỏ badan và đất xám phù sa cổ",
      "Trung du miền núi Bắc Bộ và Bắc Trung Bộ, nơi có nhiều ruộng bậc thang",
      "Đồng bằng sông Cửu Long và Đồng bằng sông Hồng"
    ],
    "correctIndex": 3,
    "hint": "Hai đồng bằng châu thổ rộng lớn, đất phù sa màu mỡ, nguồn nước dồi dào.",
    "explanation": "Kiến thức nền: lúa là cây lương thực chính, cần đất phù sa, nhiều nước, nhiệt ẩm cao nên tập trung ở các đồng bằng châu thổ: Đồng bằng sông Cửu Long là vựa lúa lớn nhất cả nước (đóng góp phần lớn sản lượng lúa và gần như toàn bộ lượng gạo xuất khẩu), tiếp theo là Đồng bằng sông Hồng. Các phương án nhiễu sai: Duyên hải Nam Trung Bộ có đồng bằng nhỏ, hẹp; Trung du và miền núi Bắc Bộ, Bắc Trung Bộ trồng lúa nhưng quy mô nhỏ hơn nhiều; Đông Nam Bộ và Tây Nguyên thế mạnh là cây công nghiệp lâu năm trên đất badan, đất xám. Mẹo nhớ: lúa gạo – hai đồng bằng châu thổ: sông Cửu Long, sông Hồng."
  },
  {
    "id": "G12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai vùng chuyên canh cây công nghiệp lâu năm lớn nhất nước ta là:",
    "options": [
      "Tây Nguyên và Đông Nam Bộ",
      "Bắc Trung Bộ và Duyên hải Nam Trung Bộ, nơi trồng nhiều cây hồ tiêu",
      "Tây Bắc và Đông Bắc, nơi trồng chè và hồi, quế trên sườn núi",
      "Đồng bằng sông Hồng và Đồng bằng sông Cửu Long, nơi trồng nhiều cây công nghiệp hàng năm"
    ],
    "correctIndex": 0,
    "hint": "Tây Nguyên nổi tiếng về cà phê, hồ tiêu; Đông Nam Bộ nổi tiếng về cao su, điều.",
    "explanation": "Kiến thức nền: cây công nghiệp lâu năm (cà phê, cao su, hồ tiêu, điều, chè) cần đất tơi xốp, tầng đất dày, nhiệt ẩm cao. Tây Nguyên có đất đỏ badan màu mỡ, khí hậu cận xích đạo, mùa khô rõ nên chuyên canh cà phê, hồ tiêu; Đông Nam Bộ có đất badan và đất xám phù sa cổ nên trồng cao su, điều, hồ tiêu; hai vùng có diện tích cây công nghiệp lâu năm lớn nhất cả nước. Các phương án nhiễu sai: Bắc Trung Bộ, Nam Trung Bộ có quy mô nhỏ hơn; đồng bằng sông Hồng và sông Cửu Long chủ yếu trồng lúa, cây công nghiệp hàng năm; Tây Bắc – Đông Bắc trồng chè, quế nhưng diện tích nhỏ hơn. Mẹo nhớ: cà phê – Tây Nguyên, cao su – Đông Nam Bộ."
  },
  {
    "id": "G12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây công nghiệp lâu năm nào có diện tích và sản lượng đứng đầu ở Tây Nguyên, đưa Việt Nam thành nước xuất khẩu hàng đầu thế giới?",
    "options": [
      "Hồ tiêu, trồng nhiều ở Gia Lai, Đắk Nông, Đắk Lắk",
      "Cao su, thế mạnh chính của vùng Đông Nam Bộ",
      "Cà phê",
      "Chè, tập trung nhiều ở Lâm Đồng và Gia Lai"
    ],
    "correctIndex": 2,
    "hint": "Đắk Lắk, Lâm Đồng, Gia Lai là các tỉnh trồng nhiều nhất.",
    "explanation": "Kiến thức nền: đất đỏ badan màu mỡ, khí hậu mát mẻ trên cao nguyên, có mùa khô rõ rệt thuận lợi cho cây cà phê (nhất là cà phê vối Robusta); Tây Nguyên chiếm phần lớn diện tích, sản lượng cà phê cả nước và đưa Việt Nam thành một trong những nước xuất khẩu cà phê hàng đầu thế giới. Các phương án nhiễu sai: cao su có thế mạnh chính ở Đông Nam Bộ; chè lớn nhất ở Trung du và miền núi Bắc Bộ, ở Tây Nguyên chủ yếu ở Lâm Đồng với quy mô nhỏ hơn; hồ tiêu cũng trồng nhiều ở Tây Nguyên nhưng diện tích và sản lượng thua xa cà phê. Mẹo nhớ: Tây Nguyên – cà phê."
  },
  {
    "id": "G12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng trồng chè lớn nhất của nước ta là:",
    "options": [
      "Trung du và miền núi Bắc Bộ (Thái Nguyên, Phú Thọ, Tuyên Quang, Sơn La...)",
      "Đông Nam Bộ (Bình Phước, Đồng Nai, Tây Ninh, Bình Dương...)",
      "Duyên hải Nam Trung Bộ (Bình Định, Phú Yên, Khánh Hòa, Ninh Thuận...)",
      "Đồng bằng sông Cửu Long (Tiền Giang, Bến Tre, Vĩnh Long, Đồng Tháp, Cần Thơ...)"
    ],
    "correctIndex": 0,
    "hint": "Cây chè ưa khí hậu mát mẻ cận nhiệt và đất feralit chua.",
    "explanation": "Kiến thức nền: chè ưa khí hậu mát, ẩm, sương mù nhiều và đất feralit chua thoát nước tốt nên thích hợp với vùng đồi núi cận nhiệt; Trung du và miền núi Bắc Bộ dẫn đầu cả nước về diện tích và sản lượng chè (Thái Nguyên, Phú Thọ, Tuyên Quang...), sau đó là Lâm Đồng ở Tây Nguyên. Các phương án nhiễu sai: Duyên hải Nam Trung Bộ nóng hơn, khô hơn, ít đất feralit trên đồi; ĐBSCL là vùng đồng bằng thấp, nóng ẩm, thế mạnh là lúa, cây ăn quả; Đông Nam Bộ nắng nóng, chủ yếu trồng cao su, điều, hồ tiêu. Mẹo nhớ: chè = mát, đồi núi phía Bắc."
  },
  {
    "id": "G12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cơ cấu giá trị sản xuất ngành trồng trọt nước ta hiện nay, xu hướng chuyển dịch là:",
    "options": [
      "Giảm tỉ trọng cây lương thực, tăng tỉ trọng cây công nghiệp và cây ăn quả có giá trị kinh tế cao",
      "Tăng tỉ trọng cây lương thực, giảm tỉ trọng cây ăn quả do thị trường xuất khẩu rau quả ngày càng thu hẹp",
      "Chỉ trồng lúa, bỏ hết cây ăn quả và cây công nghiệp để bảo đảm an ninh lương thực quốc gia",
      "Giảm diện tích cây công nghiệp lâu năm và cây ăn quả, tăng diện tích trồng lúa ở mọi vùng"
    ],
    "correctIndex": 0,
    "hint": "Nông dân chuyển một phần đất lúa kém hiệu quả sang trồng cây ăn quả, rau màu.",
    "explanation": "Kiến thức nền: cùng với phát triển nông nghiệp hàng hóa, trong cơ cấu giá trị sản xuất trồng trọt tỉ trọng cây lương thực giảm, tỉ trọng cây công nghiệp, cây ăn quả (sầu riêng, thanh long, xoài, bưởi...) và rau đậu tăng do có giá trị kinh tế và giá trị xuất khẩu cao. Các phương án nhiễu sai: tăng tỉ trọng lương thực, giảm cây ăn quả là chiều ngược lại; thị trường xuất khẩu rau quả đang mở rộng chứ không thu hẹp; nước ta vẫn bảo đảm an ninh lương thực nhưng không ‘chỉ trồng lúa’; diện tích cây công nghiệp và cây ăn quả tăng lên chứ không giảm. Mẹo nhớ: lương thực giảm tỉ trọng, cây công nghiệp và cây ăn quả tăng."
  },
  {
    "id": "G12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng trồng cây ăn quả lớn nhất nước ta hiện nay là:",
    "options": [
      "Duyên hải Nam Trung Bộ (Khánh Hòa, Ninh Thuận, Bình Thuận...)",
      "Tây Bắc (Sơn La, Điện Biên, Lai Châu...)",
      "Đồng bằng sông Cửu Long",
      "Bắc Trung Bộ (Nghệ An, Hà Tĩnh, Quảng Bình, Quảng Trị...)"
    ],
    "correctIndex": 2,
    "hint": "Tiền Giang, Bến Tre, Vĩnh Long, Đồng Tháp nổi tiếng với vựa trái cây nhiệt đới.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long có đất phù sa màu mỡ, khí hậu cận xích đạo nóng ẩm quanh năm, nguồn nước ngọt dồi dào nên là vùng cây ăn quả lớn nhất cả nước với sầu riêng, xoài, bưởi, nhãn, chôm chôm, thanh long (Tiền Giang, Bến Tre, Vĩnh Long, Đồng Tháp). Các phương án nhiễu sai: Bắc Trung Bộ, Tây Bắc, Duyên hải Nam Trung Bộ có trồng cây ăn quả nhưng quy mô nhỏ hơn và còn bị hạn chế bởi thời tiết khắc nghiệt (gió Tây khô nóng, rét hại, hạn hán). Mẹo nhớ: vựa trái cây = sông Cửu Long."
  },
  {
    "id": "G12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong những năm gần đây, diện tích gieo trồng lúa cả nước có xu hướng hơi giảm nhưng sản lượng lúa vẫn đạt mức cao (khoảng 43 triệu tấn) là nhờ:",
    "options": [
      "Năng suất lúa tăng mạnh nhờ thâm canh và sử dụng các giống lúa mới chất lượng cao",
      "Khí hậu trở nên ôn đới nên lúa sinh trưởng tốt hơn và cho nhiều hạt hơn",
      "Khí hậu trở nên ôn đới nên lúa sinh trưởng tốt hơn quanh năm và cho nhiều hạt hơn",
      "Mở rộng đất trồng lúa lên các sườn núi cao ở Tây Bắc và Tây Nguyên"
    ],
    "correctIndex": 0,
    "hint": "Sản lượng = Diện tích × Năng suất.",
    "explanation": "Kiến thức nền: sản lượng lúa = diện tích gieo trồng × năng suất. Diện tích lúa giảm nhẹ do chuyển đất sang đô thị, công nghiệp hoặc cây trồng khác, nhưng nhờ thâm canh, sử dụng giống lúa mới chất lượng cao (ST24, ST25, OM...), cơ giới hóa nên năng suất tăng mạnh, bù lại phần diện tích giảm. Các phương án nhiễu sai: khí hậu nước ta vẫn là nhiệt đới gió mùa chứ không thành ôn đới; sâu bệnh hại lúa vẫn xảy ra thường xuyên; đất trồng lúa chủ yếu ở đồng bằng, nên mở rộng lên sườn núi cao không phải nguyên nhân. Mẹo nhớ: diện tích giảm mà sản lượng vẫn tăng = năng suất tăng."
  },
  {
    "id": "G12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cây công nghiệp hàng năm (mía, lạc, đậu tương, bông...) phân bố tập trung nhiều ở:",
    "options": [
      "Các vùng đồng bằng, trung du và duyên hải miền Trung (đất phù sa, đất cát pha)",
      "Vùng đồi núi cao dưới tán rừng ở Trường Sơn Bắc, nơi có đất feralit dốc",
      "Các sườn núi cao ở Hoàng Liên Sơn, nơi có khí hậu cận nhiệt và đất mùn núi cao",
      "Vùng đất mặn, đất phèn ven biển Đồng bằng sông Cửu Long ngập nước quanh năm"
    ],
    "correctIndex": 0,
    "hint": "Mía tập trung ở ĐBSCL, Bắc Trung Bộ, Duyên hải Nam Trung Bộ; lạc ở Bắc Trung Bộ, Đông Nam Bộ.",
    "explanation": "Kiến thức nền: cây công nghiệp hàng năm thích hợp với đất phù sa, đất cát pha, đất xám ở đồng bằng, trung du, duyên hải: mía ở Đồng bằng sông Cửu Long, Bắc Trung Bộ, Duyên hải Nam Trung Bộ; lạc ở Bắc Trung Bộ, Đông Nam Bộ; đậu tương ở trung du Bắc Bộ, Tây Nguyên; bông ở Nam Trung Bộ, Tây Nguyên. Các phương án nhiễu sai: sườn núi cao Hoàng Liên Sơn khí hậu lạnh, đất dốc không hợp cây công nghiệp hàng năm; vùng đất mặn, phèn ngập nước quanh năm khó canh tác; sườn dốc dưới tán rừng không thuận lợi canh tác tập trung. Mẹo nhớ: cây hàng năm – đất phù sa, đất cát pha ở đồng bằng."
  },
  {
    "id": "G12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để xuất khẩu chính ngạch rau quả và trái cây sang các thị trường khó tính (Trung Quốc, Mỹ, EU, Nhật), yếu tố bắt buộc hiện nay là:",
    "options": [
      "Thu hoạch khi quả còn xanh non, không cần đóng gói để giảm chi phí vận chuyển",
      "Chỉ bán lẻ tại các chợ đầu mối trong nước để tránh các quy định kiểm dịch nghiêm ngặt của nước nhập khẩu",
      "Không cần truy xuất nguồn gốc, chỉ cần tăng sản lượng để giảm giá bán xuất khẩu",
      "Cấp mã số vùng trồng, cơ sở đóng gói đạt chuẩn và kiểm soát nghiêm dư lượng thuốc bảo vệ thực vật"
    ],
    "correctIndex": 3,
    "hint": "Truy xuất nguồn gốc và tiêu chuẩn kiểm dịch thực vật.",
    "explanation": "Kiến thức nền: các thị trường như Trung Quốc, Mỹ, EU, Nhật Bản yêu cầu nghiêm ngặt về kiểm dịch thực vật, an toàn thực phẩm và truy xuất nguồn gốc; vì vậy hàng nông sản muốn xuất khẩu chính ngạch cần có mã số vùng trồng, mã số cơ sở đóng gói, tuân thủ VietGAP, GlobalGAP và kiểm soát dư lượng thuốc bảo vệ thực vật. Các phương án nhiễu sai: chỉ bán trong nước là từ bỏ thị trường xuất khẩu; không truy xuất nguồn gốc và chạy theo sản lượng sẽ bị trả hàng; thu hoạch non, không đóng gói làm giảm chất lượng, không đạt chuẩn. Mẹo nhớ: xuất khẩu chính ngạch = mã số vùng trồng + đóng gói đạt chuẩn + dư lượng thấp."
  },
  {
    "id": "G12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành trồng trọt: Lúa gạo, cây công nghiệp và rau quả",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao việc phát triển cây công nghiệp lâu năm ở Tây Nguyên và Đông Nam Bộ cần gắn liền với quy hoạch thủy lợi?",
    "options": [
      "Vì ở đây không có mưa quanh năm nên cây công nghiệp chỉ sống nhờ nước tưới",
      "Vì đất badan không thấm nước nên mùa mưa luôn bị ngập úng kéo dài",
      "Vì cây công nghiệp chỉ sống được dưới nước ngập sâu nên cần hệ thống kênh ngập nước quanh năm",
      "Vì hai vùng này có một mùa khô kéo dài sâu sắc dễ gây thiếu nước tưới cho cây trồng"
    ],
    "correctIndex": 3,
    "hint": "Mùa khô từ tháng 11 đến tháng 4 năm sau ở Tây Nguyên và Đông Nam Bộ rất gay gắt.",
    "explanation": "Kiến thức nền: Tây Nguyên và Đông Nam Bộ có khí hậu cận xích đạo gió mùa, mưa tập trung vào mùa mưa (khoảng tháng 5 – 10), mùa khô kéo dài (khoảng tháng 11 – 4) rất gay gắt, thiếu nước tưới cho cà phê, hồ tiêu, cây ăn quả; vì vậy cần xây hồ chứa, hệ thống thủy lợi, tưới tiết kiệm nước để ổn định năng suất và sản lượng. Các phương án nhiễu sai: vùng này vẫn có mùa mưa nhiều chứ không phải không có mưa quanh năm; đất badan tơi xốp, thấm nước tốt, không gây ngập úng; cây công nghiệp lâu năm cần đất thoát nước tốt chứ không sống được dưới nước ngập sâu. Mẹo nhớ: mùa khô gay gắt = phải có thủy lợi."
  },
  {
    "id": "G12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai vật nuôi chiếm tỉ trọng lớn nhất và cung cấp nguồn thịt chủ yếu trong ngành chăn nuôi nước ta là:",
    "options": [
      "Trâu và bò, nuôi nhiều ở vùng trung du, miền núi",
      "Ngựa và thỏ, nuôi nhiều ở vùng núi cao phía Bắc",
      "Dê và cừu, nuôi nhiều ở vùng khô hạn Nam Trung Bộ",
      "Lợn và gia cầm (gà, vịt)"
    ],
    "correctIndex": 3,
    "hint": "Thịt của hai loại này chiếm phần lớn tổng sản lượng thịt hơi các loại.",
    "explanation": "Kiến thức nền: chăn nuôi lợn và gia cầm phát triển mạnh nhất, cung cấp phần lớn sản lượng thịt, vì nguồn thức ăn dồi dào (lương thực, phụ phẩm), thị trường tiêu thụ lớn ở đồng bằng đông dân, chu kì nuôi ngắn, dễ nhân đàn, chuồng trại cơ giới hóa. Các phương án nhiễu sai: trâu, bò có tỉ trọng thấp hơn, nuôi để lấy sức kéo, thịt, sữa ở vùng núi và trung du; ngựa, thỏ, dê, cừu chỉ chiếm tỉ trọng nhỏ ở một số địa phương. Mẹo nhớ: thịt lợn và gia cầm là hai nguồn thịt chính."
  },
  {
    "id": "G12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngành thủy sản nước ta bao gồm hai hoạt động chính là:",
    "options": [
      "Đánh bắt cá voi và săn bắt hải cẩu ở vùng biển xa bờ",
      "Khai thác thủy sản và nuôi trồng thủy sản",
      "Vận tải biển và đóng tàu đánh cá xa bờ",
      "Làm muối biển và khai thác cát ven biển"
    ],
    "correctIndex": 1,
    "hint": "Trong đó nuôi trồng thủy sản có tốc độ tăng trưởng nhanh hơn và tỉ trọng ngày càng lớn.",
    "explanation": "Kiến thức nền: ngành thủy sản gồm khai thác (đánh bắt thủy sản tự nhiên ở biển, sông, hồ) và nuôi trồng (nuôi ở nước ngọt, nước lợ, nước mặn như tôm, cá tra, cá basa); những năm gần đây nuôi trồng tăng nhanh, chiếm tỉ trọng ngày càng lớn trong tổng sản lượng thủy sản. Các phương án nhiễu sai: làm muối biển và khai thác cát thuộc công nghiệp khai khoáng, nghề muối; vận tải biển và đóng tàu thuộc giao thông vận tải và công nghiệp đóng tàu; đánh bắt cá voi, săn hải cẩu không phải hoạt động của ngành thủy sản nước ta (cá voi là loài được bảo vệ). Mẹo nhớ: thủy sản = khai thác + nuôi trồng."
  },
  {
    "id": "G12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng có sản lượng thủy sản nuôi trồng lớn nhất cả nước (đặc biệt là tôm và cá tra) là:",
    "options": [
      "Tây Nguyên, nơi có nhiều hồ thủy điện và hồ tự nhiên",
      "Đồng bằng sông Hồng, nơi có nhiều ao hồ và sông ngòi",
      "Đồng bằng sông Cửu Long",
      "Trung du và miền núi Bắc Bộ, nơi có nhiều hồ thủy điện lớn"
    ],
    "correctIndex": 2,
    "hint": "Cà Mau, Bạc Liêu, Sóc Trăng, An Giang, Đồng Tháp...",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long có mạng lưới sông ngòi, kênh rạch chằng chịt, vùng nước lợ ven biển và rừng ngập mặn rộng lớn, khí hậu nóng ẩm quanh năm, nguồn thức ăn dồi dào nên chiếm phần lớn sản lượng thủy sản nuôi trồng của cả nước, với hai mặt hàng chủ lực là tôm (Cà Mau, Bạc Liêu, Sóc Trăng) và cá tra (An Giang, Đồng Tháp, Cần Thơ). Các phương án nhiễu sai: Tây Nguyên, Trung du và miền núi Bắc Bộ có hồ thủy điện nhưng quy mô nuôi trồng nhỏ; Đồng bằng sông Hồng nuôi cá ao hồ nhưng sản lượng thấp hơn hẳn. Mẹo nhớ: tôm và cá tra – đồng bằng sông Cửu Long."
  },
  {
    "id": "G12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "application",
    "difficulty": "medium",
    "question": "Chăn nuôi bò sữa phát triển mạnh ở vùng nào nước ta?",
    "options": [
      "Các vùng ven biển ĐBSCL có khí hậu nóng ẩm quanh năm và nhiều đất phèn",
      "Ven các thành phố lớn (TP.HCM, Hà Nội) và các cao nguyên mát mẻ (Mộc Châu, Lâm Đồng)",
      "Đồng bằng ven biển Duyên hải Nam Trung Bộ khô hạn, nhiều nắng",
      "Vùng núi đá vôi Đồng Văn (Hà Giang) và Cao Bằng với địa hình hiểm trở"
    ],
    "correctIndex": 1,
    "hint": "Gần thị trường tiêu thụ lớn và nơi có đồng cỏ, khí hậu mát mẻ.",
    "explanation": "Kiến thức nền: bò sữa cần thức ăn tươi, khí hậu mát mẻ và thị trường tiêu thụ sữa gần; vì thế phát triển mạnh ở ven các thành phố lớn (TP. Hồ Chí Minh, Hà Nội) – nơi có nhu cầu tiêu thụ lớn – và các cao nguyên mát mẻ có đồng cỏ rộng như Mộc Châu (Sơn La), Lâm Đồng, Nghệ An, nhiều trang trại công nghệ cao. Các phương án nhiễu sai: núi đá vôi hiểm trở thiếu đồng cỏ lớn và khó vận chuyển; ven biển ĐBSCL nóng ẩm, đất phèn, mặn không thuận lợi cho bò sữa; Nam Trung Bộ khô hạn, thiếu nguồn thức ăn xanh. Mẹo nhớ: bò sữa cần mát, gần thị trường."
  },
  {
    "id": "G12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "application",
    "difficulty": "medium",
    "question": "Chăn nuôi trâu tập trung nhiều nhất ở vùng nào của nước ta?",
    "options": [
      "Tây Nguyên, nơi có nhiều cao nguyên badan rộng lớn và đồng cỏ",
      "Đông Nam Bộ, nơi có nhiều đồng cỏ rộng và khí hậu nóng quanh năm",
      "Trung du và miền núi Bắc Bộ, Bắc Trung Bộ",
      "Đồng bằng sông Cửu Long, nơi trâu được nuôi để lấy sức kéo cày ruộng"
    ],
    "correctIndex": 2,
    "hint": "Con trâu ưa ẩm, chịu rét tốt và phù hợp địa hình đồi núi phía Bắc.",
    "explanation": "Kiến thức nền: trâu ưa ẩm, ưa đầm lầy, chịu rét tốt, sức kéo khỏe nên phù hợp với địa hình đồi núi, nhiều đồng cỏ, khí hậu có mùa đông lạnh ở Trung du và miền núi Bắc Bộ và Bắc Trung Bộ; đây là vùng có đàn trâu lớn nhất cả nước. Các phương án nhiễu sai: Đồng bằng sông Cửu Long chủ yếu nuôi lợn, gia cầm, thủy sản; Đông Nam Bộ và Tây Nguyên nóng, khô hơn, thế mạnh là chăn nuôi bò, lợn, gia cầm và cây công nghiệp. Mẹo nhớ: trâu – chịu rét – miền núi phía Bắc, Bắc Trung Bộ; bò – Nam Trung Bộ, Tây Nguyên."
  },
  {
    "id": "G12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "application",
    "difficulty": "medium",
    "question": "Hoạt động lâm nghiệp ở nước ta hiện nay chú trọng nhất vào nhiệm vụ nào?",
    "options": [
      "Bảo vệ rừng tự nhiên, đẩy mạnh trồng rừng sản xuất nguyên liệu giấy – gỗ và phát triển lâm sản ngoài gỗ",
      "Chặt phá toàn bộ rừng phòng hộ để lấy gỗ phục vụ xuất khẩu và xây dựng",
      "Xóa bỏ việc giao đất giao rừng cho người dân để nhà nước trực tiếp khai thác",
      "Chỉ khai thác các loại gỗ quý hiếm ở rừng đặc dụng để làm than củi"
    ],
    "correctIndex": 0,
    "hint": "Lâm nghiệp gồm lâm sinh (trồng, bảo vệ rừng) và khai thác, chế biến lâm sản.",
    "explanation": "Kiến thức nền: nhiệm vụ trọng tâm của lâm nghiệp hiện nay là bảo vệ và phục hồi rừng tự nhiên (đóng cửa khai thác gỗ rừng tự nhiên), đẩy mạnh trồng rừng sản xuất nguyên liệu giấy, gỗ (có chứng chỉ FSC), phát triển lâm sản ngoài gỗ, chế biến đồ gỗ xuất khẩu và giao đất giao rừng cho người dân. Các phương án nhiễu sai: chặt phá rừng phòng hộ làm mất lá chắn bảo vệ môi trường; khai thác gỗ quý ở rừng đặc dụng vi phạm quy định bảo tồn; xóa bỏ giao đất giao rừng sẽ làm người dân mất động lực bảo vệ rừng. Mẹo nhớ: bảo vệ rừng tự nhiên + trồng rừng sản xuất + chế biến gỗ."
  },
  {
    "id": "G12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xu hướng chuyển dịch nổi bật trong ngành chăn nuôi nước ta hiện nay là:",
    "options": [
      "Giảm tỉ trọng các sản phẩm không qua giết mổ như trứng và sữa trong cơ cấu chăn nuôi",
      "Chuyển từ chăn nuôi nhỏ lẻ hộ gia đình sang chăn nuôi trang trại công nghiệp, an toàn sinh học và chế biến sâu",
      "Quay về hình thức thả rông hoàn toàn trên đồng cỏ tự nhiên để giảm chi phí thức ăn",
      "Ngừng sản xuất thức ăn chăn nuôi công nghiệp để dùng hoàn toàn thức ăn tự nhiên"
    ],
    "correctIndex": 1,
    "hint": "Đảm bảo phòng chống dịch bệnh (dịch tả lợn, cúm gia cầm) và nâng cao năng suất.",
    "explanation": "Kiến thức nền: để phòng chống dịch bệnh (dịch tả lợn châu Phi, cúm gia cầm), nâng năng suất, chất lượng và đáp ứng thị trường, chăn nuôi chuyển từ nhỏ lẻ hộ gia đình sang trang trại, công nghiệp, an toàn sinh học, liên kết chuỗi từ thức ăn – chăn nuôi – giết mổ – chế biến, ứng dụng công nghệ cao. Các phương án nhiễu sai: thả rông khó kiểm soát dịch bệnh, năng suất thấp; sản phẩm trứng, sữa tăng tỉ trọng chứ không giảm; thức ăn công nghiệp là nền tảng của chăn nuôi hiện đại nên không thể ngừng sản xuất. Mẹo nhớ: nhỏ lẻ → trang trại, công nghiệp, an toàn sinh học."
  },
  {
    "id": "G12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong khai thác thủy sản, tại sao nước ta đẩy mạnh đánh bắt xa bờ và hạn chế đánh bắt gần bờ?",
    "options": [
      "Vì cá ven bờ không ăn được do bị ô nhiễm toàn bộ nên phải ra xa để đánh bắt",
      "Vì vùng ven bờ đã giao hết cho nuôi trồng nên cấm hoàn toàn mọi hoạt động đánh bắt",
      "Vì nguồn lợi thủy sản ven bờ đang suy giảm, còn vùng biển xa bờ giàu trữ lượng và góp phần bảo vệ chủ quyền biển đảo",
      "Vì đánh bắt xa bờ không đòi hỏi tàu thuyền lớn, chi phí thấp hơn đánh bắt ven bờ"
    ],
    "correctIndex": 2,
    "hint": "Khai thác hợp lí gắn với bảo vệ nguồn lợi và an ninh quốc phòng trên biển.",
    "explanation": "Kiến thức nền: nguồn lợi hải sản ven bờ giảm do khai thác quá mức và ô nhiễm; đẩy mạnh đánh bắt xa bờ giúp giảm áp lực lên hệ sinh thái ven bờ, khai thác trữ lượng lớn ở ngư trường xa, đồng thời góp phần khẳng định chủ quyền, hiện diện của ngư dân trên các vùng biển, đảo. Các phương án nhiễu sai: ô nhiễm chỉ ở một số nơi, không phải toàn bộ cá ven bờ không ăn được; đánh bắt xa bờ cần tàu thuyền lớn, công suất cao, chi phí cao hơn; không có chuyện cấm hoàn toàn đánh bắt ven bờ mà chỉ hạn chế để bảo vệ nguồn lợi. Mẹo nhớ: ven bờ cạn kiệt – xa bờ giàu và giữ chủ quyền."
  },
  {
    "id": "G12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để gỡ 'thẻ vàng' IUU của Ủy ban châu Âu (EC) đối với hải sản khai thác, Việt Nam cần thực hiện nghiêm ngặt biện pháp nào?",
    "options": [
      "Tăng cường dùng mìn, xung điện đánh bắt cá gần bờ để tăng sản lượng khai thác",
      "Ngừng xuất khẩu toàn bộ thủy sản nuôi trồng để tập trung cho thị trường nội địa",
      "Không ghi nhật ký khai thác thủy sản để giảm thủ tục hành chính cho ngư dân",
      "Chống khai thác hải sản bất hợp pháp, không báo cáo và không theo quy định; lắp thiết bị giám sát hành trình tàu cá"
    ],
    "correctIndex": 3,
    "hint": "IUU = Illegal, Unreported and Unregulated fishing.",
    "explanation": "Kiến thức nền: IUU là viết tắt của khai thác bất hợp pháp, không báo cáo và không theo quy định; EC cảnh báo ‘thẻ vàng’ để yêu cầu các nước nâng cao quản lí nghề cá. Việt Nam phải chống IUU: quản lí đội tàu, lắp thiết bị giám sát hành trình, ghi nhật ký khai thác, truy xuất nguồn gốc hải sản, không cho tàu cá vi phạm vùng biển nước ngoài. Các phương án nhiễu sai: dùng mìn, xung điện là hủy diệt nguồn lợi và bị cấm; ngừng xuất khẩu thủy sản nuôi trồng gây thiệt hại kinh tế và không liên quan đến IUU; không ghi nhật ký là vi phạm quy định và đi ngược yêu cầu minh bạch. Mẹo nhớ: IUU = bất hợp pháp, không báo cáo, không quản lí."
  },
  {
    "id": "G12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành chăn nuôi, lâm nghiệp và thủy sản",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bốn ngư trường trọng điểm của nước ta gồm:",
    "options": [
      "Quần đảo Hoàng Sa; quần đảo Trường Sa; đảo Phú Quốc; Côn Đảo và các đảo ven bờ",
      "Hải Phòng – Quảng Ninh; Hoàng Sa – Trường Sa; Ninh Thuận – Bình Thuận – Bà Rịa – Vũng Tàu; Cà Mau – Kiên Giang",
      "Hải Phòng – Quảng Ninh; Thanh Hóa – Nghệ An – Hà Tĩnh; Đà Nẵng – Quảng Ngãi – Bình Định; Cà Mau – Kiên Giang (vịnh Thái Lan)",
      "Vịnh Bắc Bộ; vùng biển Bắc Trung Bộ; vùng biển Nam Trung Bộ; vịnh Thái Lan và biển Tây Nam"
    ],
    "correctIndex": 1,
    "hint": "Xác định 4 vùng biển giàu hải sản trải dài từ Bắc vào Nam.",
    "explanation": "Kiến thức nền: nước ta có 4 ngư trường trọng điểm: Hải Phòng – Quảng Ninh (vịnh Bắc Bộ), Ninh Thuận – Bình Thuận – Bà Rịa – Vũng Tàu (Nam Trung Bộ – Đông Nam Bộ), Cà Mau – Kiên Giang (vịnh Thái Lan) và quần đảo Hoàng Sa – Trường Sa; đây là các vùng biển có nhiều bãi cá, tôm lớn, sản lượng khai thác cao. Các phương án nhiễu sai: phương án có Thanh Hóa – Nghệ An – Hà Tĩnh và Đà Nẵng – Quảng Ngãi – Bình Định thay cho ngư trường Hoàng Sa – Trường Sa và Ninh Thuận – Bình Thuận – Bà Rịa – Vũng Tàu là sai; hai phương án còn lại chỉ nêu tên vùng biển hoặc đảo chung chung, không phải 4 ngư trường chính thức. Mẹo nhớ: Bắc – Quảng Ninh – Hải Phòng; Trung – Nam – Ninh Thuận đến Vũng Tàu; Tây Nam – Cà Mau, Kiên Giang; ngoài khơi – Hoàng Sa, Trường Sa."
  },
  {
    "id": "G12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điểm cực Bắc trên đất liền của nước ta nằm ở địa phương nào?",
    "options": [
      "Huyện Mường Tè (Lai Châu), nơi sông Đà vào nước ta",
      "Xã Lũng Cú, huyện Đồng Văn (Hà Giang)",
      "Sa Pa (Lào Cai), nằm trên dãy Hoàng Liên Sơn",
      "Cửa khẩu Tà Lùng (Cao Bằng), nơi có biên giới với Trung Quốc"
    ],
    "correctIndex": 1,
    "hint": "Cực Bắc có vĩ độ 23°23'B, nằm trên cao nguyên đá giáp biên giới Trung Quốc.",
    "explanation": "Kiến thức nền: điểm cực Bắc trên đất liền của nước ta ở vĩ độ 23°23'B, tại xã Lũng Cú, huyện Đồng Văn, Hà Giang (nay thuộc tỉnh Tuyên Quang sau sắp xếp đơn vị hành chính năm 2025); điểm cực Nam ở Đất Mũi, Cà Mau (8°34'B). Các phương án nhiễu sai: Sa Pa (Lào Cai) là điểm du lịch trên dãy Hoàng Liên Sơn; Mường Tè (Lai Châu) gắn với sông Đà, nơi gần điểm cực Tây; cửa khẩu Tà Lùng (Cao Bằng) là cửa khẩu biên giới, không phải điểm cực Bắc. Mẹo nhớ: Bắc – Lũng Cú, Nam – Đất Mũi, Tây – Sín Thầu, Đông – Vạn Thạnh."
  },
  {
    "id": "G12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Loại gió nào là nguyên nhân chính tạo nên mùa khô ở Nam Bộ và Tây Nguyên?",
    "options": [
      "Gió phơn Tây Nam (gió Lào) khô nóng ở đầu mùa hạ",
      "Gió Đông Nam từ Thái Bình Dương thổi vào ven biển Nam Bộ",
      "Tín phong bán cầu Bắc (hướng đông bắc), khô và ít mưa",
      "Gió mùa Tây Nam từ vịnh Bengan, gió ẩm gây mưa lớn"
    ],
    "correctIndex": 2,
    "hint": "Thổi vào mùa đông, khi gió mùa Đông Bắc bị dãy Bạch Mã chặn lại ở phía Bắc.",
    "explanation": "Kiến thức nền: vào mùa đông, gió mùa Đông Bắc bị dãy Bạch Mã chặn nên từ Bạch Mã trở vào, Nam Bộ và Tây Nguyên chịu tác động chủ yếu của tín phong bán cầu Bắc (hướng đông bắc), khô, ít mưa, tạo mùa khô kéo dài khoảng tháng 11 đến tháng 4. Các phương án nhiễu sai: gió phơn Tây Nam khô nóng ở Trung Bộ và phần phía bắc đồng bằng Bắc Bộ vào đầu mùa hạ; gió mùa Tây Nam hoạt động mùa hạ, gây mưa chứ không gây khô; gió Đông Nam không phải gió gây mùa khô ở vùng này. Mẹo nhớ: mùa khô Nam Bộ, Tây Nguyên = tín phong bán cầu Bắc."
  },
  {
    "id": "G12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặc trưng cơ bản của địa hình vùng núi Trường Sơn Bắc là:",
    "options": [
      "Chủ yếu là các cao nguyên badan bằng phẳng xếp tầng, sườn đông dốc và sườn tây thoải",
      "Gồm 4 cánh cung lớn hướng Đông Bắc, mở rộng ra phía Bắc và Đông, chụm lại ở Tam Đảo",
      "Là vùng núi cao nhất cả nước với các đỉnh vượt 3.000 m và nhiều cao nguyên đá vôi",
      "Gồm các dãy núi song song và so le nhau theo hướng Tây Bắc – Đông Nam, thấp ở giữa, cao ở hai đầu"
    ],
    "correctIndex": 3,
    "hint": "Giới hạn từ phía nam sông Cả tới dãy Bạch Mã.",
    "explanation": "Kiến thức nền: Trường Sơn Bắc từ phía nam sông Cả đến dãy Bạch Mã, gồm các dãy núi song song và so le nhau theo hướng Tây Bắc – Đông Nam, cao ở hai đầu (phía bắc ở Nghệ An – Hà Tĩnh, phía nam ở Thừa Thiên Huế), thấp ở giữa (Quảng Bình, có địa hình cax-tơ); sườn đông hẹp và dốc, đồng bằng ven biển hẹp. Các phương án nhiễu sai: bốn cánh cung hướng Đông Bắc là vùng núi Đông Bắc; vùng núi cao nhất với đỉnh trên 3.000 m là Tây Bắc; khối núi và cao nguyên badan xếp tầng là Trường Sơn Nam. Mẹo nhớ: Trường Sơn Bắc – song song, so le, hai đầu cao, giữa thấp."
  },
  {
    "id": "G12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Biện pháp bảo vệ đa dạng sinh học ở nước ta bao gồm:",
    "options": [
      "Mở rộng săn bắt động vật hoang dã để phát triển ngành chế biến và buôn bán",
      "Chuyển đổi toàn bộ rừng đặc dụng thành đất trồng cây công nghiệp để tăng thu nhập cho người dân",
      "Du nhập ồ ạt các loài sinh vật ngoại lai để tăng số lượng loài trong hệ sinh thái",
      "Xây dựng hệ thống vườn quốc gia, khu bảo tồn thiên nhiên và thực thi Luật Bảo vệ môi trường"
    ],
    "correctIndex": 3,
    "hint": "Bảo tồn tại chỗ (in-situ) là biện pháp quan trọng nhất.",
    "explanation": "Kiến thức nền: bảo vệ đa dạng sinh học cần bảo tồn tại chỗ (xây dựng và quản lí tốt hệ thống vườn quốc gia, khu bảo tồn thiên nhiên, khu dự trữ sinh quyển), bảo tồn chuyển chỗ (vườn thực vật, trung tâm cứu hộ, ngân hàng gen), ban hành Sách Đỏ, Luật Bảo vệ môi trường, Luật Đa dạng sinh học và xử lí nghiêm vi phạm. Các phương án nhiễu sai: chuyển đổi rừng đặc dụng thành đất trồng làm mất sinh cảnh và nguồn gen; du nhập ồ ạt sinh vật ngoại lai có thể gây hại hệ sinh thái bản địa; săn bắt động vật hoang dã đẩy loài đến nguy cơ tuyệt chủng. Mẹo nhớ: bảo tồn tại chỗ + luật pháp + xử lí vi phạm."
  },
  {
    "id": "G12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự phân hóa thiên nhiên theo độ cao ở nước ta tạo ra sự thay đổi rõ rệt của:",
    "options": [
      "Khí hậu, đất đai và sinh vật",
      "Chiều dài đường bờ biển và số lượng đảo ven bờ",
      "Múi giờ và độ dài của ngày, đêm trong năm",
      "Chế độ thủy triều và độ mặn nước biển ven bờ"
    ],
    "correctIndex": 0,
    "hint": "Càng lên cao nhiệt độ càng giảm, độ ẩm thay đổi kéo theo thay đổi đất và thảm thực vật.",
    "explanation": "Kiến thức nền: nhiệt độ giảm theo độ cao (khoảng 0,6°C/100 m) và độ ẩm thay đổi, tạo ra các đai cao (nhiệt đới gió mùa, cận nhiệt đới gió mùa trên núi, ôn đới gió mùa trên núi) với khí hậu, loại đất (đất feralit ở chân núi, đất mùn ở độ cao lớn) và thảm thực vật khác nhau. Các phương án nhiễu sai: múi giờ và độ dài ngày đêm phụ thuộc kinh độ, vĩ độ chứ không phụ thuộc độ cao; chiều dài bờ biển, số đảo ven bờ phụ thuộc vị trí và hình dạng lãnh thổ; thủy triều, độ mặn nước biển thuộc đặc điểm vùng biển. Mẹo nhớ: lên cao = lạnh hơn = khí hậu, đất, sinh vật đổi theo."
  },
  {
    "id": "G12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhận định nào đúng về cơ cấu lao động theo khu vực thành thị và nông thôn ở nước ta?",
    "options": [
      "Lao động thành thị chiếm tỉ trọng lớn hơn và ngày càng tăng nhanh so với nông thôn",
      "Tỉ trọng lao động thành thị ngày càng giảm, lao động nông thôn ngày càng tăng",
      "Lao động nông thôn và thành thị chiếm tỉ trọng xấp xỉ nhau và hầu như không thay đổi",
      "Lao động nông thôn vẫn chiếm tỉ trọng lớn hơn, nhưng tỉ trọng lao động thành thị đang tăng nhanh"
    ],
    "correctIndex": 3,
    "hint": "Gắn với quá trình đô thị hóa còn đang ở mức dưới 40% dân số.",
    "explanation": "Kiến thức nền: do tỉ lệ dân thành thị còn dưới 40% nên lao động nông thôn vẫn chiếm tỉ trọng lớn hơn (khoảng 3/5 lực lượng lao động), nhưng cùng với công nghiệp hóa, đô thị hóa, tỉ trọng lao động thành thị ngày càng tăng. Các phương án nhiễu sai: lao động thành thị chiếm tỉ trọng lớn hơn là sai vì dân số thành thị mới dưới 40%; tỉ trọng lao động thành thị giảm là xu hướng ngược; hai khu vực không xấp xỉ nhau và có sự dịch chuyển rõ qua từng năm. Mẹo nhớ: nông thôn vẫn đông hơn, thành thị tăng dần."
  },
  {
    "id": "G12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ý nghĩa của việc chuyển dịch cơ cấu cây trồng ở Đồng bằng sông Cửu Long theo hướng thích ứng biến đổi khí hậu là:",
    "options": [
      "Bắt buộc trồng lúa 3 vụ ở cả vùng bị nhiễm mặn nặng để đảm bảo an ninh lương thực",
      "Bỏ hoàn toàn nghề nuôi tôm để dành toàn bộ diện tích đất cho trồng lúa nước",
      "Giảm diện tích lúa ở vùng nhiễm mặn, kết hợp mô hình tôm – lúa, cây ăn quả chịu mặn và nâng cao thu nhập",
      "Xây tường bao quanh toàn bộ đồng bằng để ngăn nước mặn và nước biển dâng tràn vào"
    ],
    "correctIndex": 2,
    "hint": "Sống chung với lũ và thích ứng với nước mặn theo mùa.",
    "explanation": "Kiến thức nền: biến đổi khí hậu làm nước biển dâng, xâm nhập mặn lấn sâu vào nội đồng; Đồng bằng sông Cửu Long cần chuyển đổi cơ cấu cây trồng, vật nuôi theo hướng thích ứng: giảm diện tích lúa ở vùng nhiễm mặn, phát triển mô hình luân canh tôm – lúa, cây ăn quả chịu mặn, nuôi thủy sản nước lợ, nâng cao giá trị và thu nhập cho nông dân. Các phương án nhiễu sai: bỏ hoàn toàn nuôi tôm làm mất thế mạnh xuất khẩu; ép trồng lúa 3 vụ ở vùng nhiễm mặn nặng gây mất mùa; xây tường bao toàn bộ đồng bằng là không khả thi, rất tốn kém và làm mất cân bằng sinh thái. Mẹo nhớ: thuận thiên – tôm lúa, cây chịu mặn, chuyển đổi cơ cấu."
  },
  {
    "id": "G12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tỉ lệ gia tăng dân số tự nhiên giảm nhưng lực lượng lao động mỗi năm vẫn tăng thêm khoảng 1 triệu người đòi hỏi:",
    "options": [
      "Đóng cửa hoặc hạn chế doanh nghiệp tư nhân để giảm cạnh tranh về lao động",
      "Giảm số lượng trường đại học và trường nghề để giảm chi phí đào tạo cho Nhà nước",
      "Phải đẩy mạnh phát triển kinh tế để tạo thêm nhiều việc làm mới và nâng cao chất lượng đào tạo nghề",
      "Hạn chế mở các khu công nghiệp để giữ lao động ở lại khu vực nông thôn"
    ],
    "correctIndex": 2,
    "hint": "Giải quyết bài toán việc làm cho thanh niên bước vào độ tuổi lao động.",
    "explanation": "Kiến thức nền: dân số đông, đà tăng dân số lớn nên mỗi năm có khoảng 1 triệu người bước vào độ tuổi lao động; do đó phải đẩy mạnh phát triển kinh tế, mở rộng sản xuất, dịch vụ, khu công nghiệp để tạo nhiều việc làm mới đồng thời nâng cao chất lượng đào tạo nghề, kĩ năng cho người lao động. Các phương án nhiễu sai: đóng cửa doanh nghiệp tư nhân làm mất việc làm; giảm trường nghề, đại học làm giảm chất lượng nguồn nhân lực; hạn chế khu công nghiệp làm thiếu việc làm phi nông nghiệp. Mẹo nhớ: lao động tăng thì phải tăng việc làm và chất lượng lao động."
  },
  {
    "id": "G12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm giống nhau giữa Đồng bằng sông Hồng và Đồng bằng sông Cửu Long là:",
    "options": [
      "Đều không giáp biển nên không phát triển kinh tế biển và nuôi trồng thủy sản",
      "Đều có diện tích bằng nhau (khoảng 40.000 km²) và địa hình thấp, phẳng như nhau",
      "Đều có hệ thống đê điều ngăn lũ dày đặc và nhiều ô trũng bị chia cắt",
      "Đều là đồng bằng châu thổ được bồi tụ bởi phù sa sông, đất màu mỡ và là vùng trọng điểm lúa của cả nước"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt điểm giống và điểm khác giữa hai đồng bằng châu thổ lớn nhất nước.",
    "explanation": "Kiến thức nền: cả hai đều là đồng bằng châu thổ do phù sa sông bồi đắp (sông Hồng – sông Thái Bình; sông Tiền – sông Hậu), đất phù sa màu mỡ, địa hình tương đối bằng phẳng, dân cư đông và là hai vùng trọng điểm sản xuất lúa của cả nước. Các phương án nhiễu sai: diện tích hai đồng bằng khác nhau nhiều (Đồng bằng sông Cửu Long khoảng 40.000 km², lớn hơn Đồng bằng sông Hồng rất nhiều); cả hai đều giáp biển; hệ thống đê điều dày đặc chỉ đặc trưng của Đồng bằng sông Hồng. Mẹo nhớ: giống – châu thổ phù sa, vựa lúa; khác – diện tích, đê điều."
  },
  {
    "id": "G12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Kiểm tra Học kỳ I môn Địa Lí 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vai trò của ngành thủy sản đối với nền kinh tế nước ta là:",
    "options": [
      "Chỉ phục vụ nhu cầu tự cung tự cấp của ngư dân, không tạo ra hàng hóa bán ra thị trường",
      "Không liên quan đến công nghiệp chế biến vì sản phẩm thủy sản chỉ tiêu thụ ở dạng tươi sống",
      "Đóng góp ít hơn ngành khai thác than và không có vai trò trong xuất khẩu",
      "Là một trong những ngành xuất khẩu mũi nhọn, cung cấp thực phẩm giàu đạm và tạo việc làm cho hàng triệu lao động ven biển"
    ],
    "correctIndex": 3,
    "hint": "Việt Nam thuộc nhóm các nước xuất khẩu thủy sản hàng đầu thế giới.",
    "explanation": "Kiến thức nền: thủy sản cung cấp thực phẩm giàu đạm, nguyên liệu cho công nghiệp chế biến, mang lại kim ngạch xuất khẩu hàng tỉ USD mỗi năm (tôm, cá tra...), tạo việc làm cho hàng triệu lao động ở ven biển, đồng bằng và góp phần khẳng định chủ quyền biển đảo. Các phương án nhiễu sai: thủy sản gắn chặt với công nghiệp chế biến (đông lạnh, đóng hộp); xuất khẩu thủy sản có giá trị cao, là mặt hàng chủ lực; không chỉ tự cung tự cấp mà là ngành sản xuất hàng hóa quy mô lớn. Mẹo nhớ: thủy sản = xuất khẩu + thực phẩm + việc làm."
  },
  {
    "id": "G12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo phân loại hiện hành, cơ cấu công nghiệp nước ta gồm 4 nhóm ngành lớn nào?",
    "options": [
      "Công nghiệp nặng, công nghiệp nhẹ, công nghiệp quốc phòng và công nghiệp năng lượng nguyên tử",
      "Khai khoáng; chế biến thực phẩm; xây dựng; vận tải, kho bãi và thông tin truyền thông",
      "Khai khoáng; chế biến, chế tạo; sản xuất và phân phối điện, khí đốt; cung cấp nước và xử lí rác thải, nước thải",
      "Khai thác than, dệt may, đóng tàu, sản xuất ô tô và sản xuất điện tử gia dụng"
    ],
    "correctIndex": 2,
    "hint": "Trong đó công nghiệp chế biến, chế tạo chiếm tỉ trọng lớn nhất.",
    "explanation": "Kiến thức nền: theo hệ thống ngành kinh tế Việt Nam, công nghiệp gồm 4 nhóm ngành cấp 1: công nghiệp khai khoáng; công nghiệp chế biến, chế tạo (chiếm tỉ trọng lớn nhất, là trụ cột); sản xuất và phân phối điện, khí đốt, nước nóng, hơi nước và điều hòa không khí; cung cấp nước, hoạt động quản lí và xử lí rác thải, nước thải. Các phương án nhiễu sai: xây dựng, vận tải – kho bãi, thông tin truyền thông là các ngành khác ngoài công nghiệp; công nghiệp nặng – nhẹ là cách phân loại theo tính chất sản phẩm cũ, không phải phân loại ngành hiện hành; dệt may, đóng tàu, ô tô chỉ là các phân ngành nhỏ của công nghiệp chế biến, chế tạo. Mẹo nhớ: khai khoáng – chế biến chế tạo – điện khí nước nóng – cấp nước xử lí rác."
  },
  {
    "id": "G12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai khu vực tập trung công nghiệp lớn nhất cả nước hiện nay là:",
    "options": [
      "Đông Nam Bộ và Đồng bằng sông Hồng (cùng vùng phụ cận)",
      "Bắc Trung Bộ và Đồng bằng sông Cửu Long, nơi có nhiều cảng biển và nhà máy chế biến",
      "Tây Nguyên và Tây Bắc, nơi giàu tài nguyên khoáng sản và tiềm năng thủy điện",
      "Duyên hải Nam Trung Bộ và Tây Bắc, nơi có nhiều khu kinh tế ven biển và thủy điện"
    ],
    "correctIndex": 0,
    "hint": "Gắn với hai cực tăng trưởng TP. Hồ Chí Minh và Hà Nội.",
    "explanation": "Kiến thức nền: Đông Nam Bộ (TP. Hồ Chí Minh, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu) và Đồng bằng sông Hồng (Hà Nội, Hải Phòng, Bắc Ninh, Hải Dương...) có vị trí thuận lợi, hạ tầng tốt, lao động dồi dào, thị trường lớn, thu hút nhiều vốn FDI nên tập trung phần lớn giá trị sản xuất công nghiệp cả nước. Các phương án nhiễu sai: Duyên hải Nam Trung Bộ, Bắc Trung Bộ có khu kinh tế ven biển nhưng quy mô nhỏ hơn; Đồng bằng sông Cửu Long mạnh về chế biến nông – thủy sản; Tây Nguyên và Tây Bắc có tài nguyên nhưng giao thông, hạ tầng còn hạn chế. Mẹo nhớ: hai cực Nam – Bắc là TP. Hồ Chí Minh và Hà Nội."
  },
  {
    "id": "G12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngành công nghiệp nào hiện nay trở thành ngành xuất khẩu chủ lực hàng đầu của Việt Nam?",
    "options": [
      "Công nghiệp khai thác than đá để xuất khẩu nhiên liệu cho các nước trong khu vực",
      "Công nghiệp sản xuất muối và thực phẩm chế biến thô",
      "Công nghiệp đóng tàu biển trọng tải lớn xuất khẩu",
      "Công nghiệp sản xuất sản phẩm điện tử, máy vi tính và thiết bị viễn thông"
    ],
    "correctIndex": 3,
    "hint": "Sự có mặt của các tập đoàn lớn như Samsung, Intel, LG, Foxconn...",
    "explanation": "Kiến thức nền: nhờ thu hút FDI từ các tập đoàn lớn (Samsung, LG, Intel, Foxconn...), công nghiệp sản xuất sản phẩm điện tử, máy vi tính, điện thoại và linh kiện vươn lên dẫn đầu về giá trị xuất khẩu của nước ta, tạo nhiều việc làm và thúc đẩy chuyển dịch cơ cấu công nghiệp. Các phương án nhiễu sai: than đá chủ yếu phục vụ sản xuất điện, xi măng và đã hạn chế xuất khẩu; muối và thực phẩm chế biến thô có giá trị rất thấp; đóng tàu có quy mô nhỏ hơn nhiều, chưa phải nhóm hàng xuất khẩu dẫn đầu. Mẹo nhớ: xuất khẩu số 1 hiện nay = điện tử, máy tính, điện thoại và linh kiện."
  },
  {
    "id": "G12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao vùng Trung du và miền núi Bắc Bộ có mức độ tập trung công nghiệp chưa cao bằng Đồng bằng sông Hồng?",
    "options": [
      "Do địa hình hiểm trở, cơ sở hạ tầng giao thông và nguồn lao động kĩ thuật còn hạn chế hơn",
      "Do vùng không có đường biên giới và cửa khẩu nên không thu hút được vốn đầu tư nước ngoài",
      "Do vùng này gần như không có tài nguyên khoáng sản nên thiếu nguyên liệu cho công nghiệp",
      "Do vùng này không có tiềm năng thủy điện và thiếu nguồn nước nên không đủ năng lượng cho sản xuất"
    ],
    "correctIndex": 0,
    "hint": "Dù giàu khoáng sản và thủy điện nhưng bất lợi về vị trí, giao thông và hạ tầng.",
    "explanation": "Kiến thức nền: Trung du và miền núi Bắc Bộ giàu khoáng sản (than, sắt, thiếc, apatit...) và thủy điện nhưng địa hình chia cắt, hiểm trở, giao thông khó khăn, cơ sở hạ tầng và lao động có trình độ kĩ thuật còn thiếu nên hạn chế thu hút công nghiệp quy mô lớn; Đồng bằng sông Hồng có vị trí thuận lợi, giao thông và hạ tầng đồng bộ, lao động đông, trình độ cao. Các phương án nhiễu sai: vùng có tiềm năng thủy điện rất lớn (sông Đà, sông Chảy...); vùng giàu khoáng sản; vùng có đường biên giới dài với Trung Quốc và nhiều cửa khẩu. Mẹo nhớ: giàu tài nguyên nhưng thiếu giao thông, hạ tầng, lao động kĩ thuật."
  },
  {
    "id": "G12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "application",
    "difficulty": "medium",
    "question": "Các trung tâm công nghiệp có quy mô rất lớn (cực lớn) ở nước ta là:",
    "options": [
      "Hải Phòng và Nha Trang (trung tâm công nghiệp ven biển lớn ở hai miền)",
      "Đà Nẵng và Cần Thơ (trung tâm vùng Nam Trung Bộ và đồng bằng sông Cửu Long)",
      "Thành phố Hồ Chí Minh và Hà Nội",
      "Vinh và Quy Nhơn (trung tâm công nghiệp vùng Bắc Trung Bộ và Nam Trung Bộ)"
    ],
    "correctIndex": 2,
    "hint": "Hai đầu tàu kinh tế của hai miền Nam – Bắc.",
    "explanation": "Kiến thức nền: TP. Hồ Chí Minh và Hà Nội là hai trung tâm công nghiệp có quy mô lớn nhất cả nước, giá trị sản xuất công nghiệp cao, cơ cấu ngành đa dạng (điện tử, cơ khí, dệt may, thực phẩm...), có sức lan tỏa đến các vùng phụ cận. Các phương án nhiễu sai: Đà Nẵng, Cần Thơ, Hải Phòng là trung tâm công nghiệp quy mô lớn của vùng nhưng nhỏ hơn hẳn hai trung tâm cực lớn; Vinh, Quy Nhơn, Nha Trang là trung tâm quy mô trung bình. Mẹo nhớ: hai thành phố lớn nhất cả nước cũng là hai trung tâm công nghiệp lớn nhất."
  },
  {
    "id": "G12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự phát triển mạnh của các khu công nghiệp, khu chế xuất ở nước ta nhằm mục đích chính là:",
    "options": [
      "Giảm số lượng lao động công nghiệp để giảm áp lực lên hệ thống an sinh xã hội",
      "Thu hút vốn đầu tư trong và ngoài nước, tạo việc làm, chuyển giao công nghệ và thúc đẩy xuất khẩu",
      "Phân tán nhà máy vào sâu trong các khu bảo tồn thiên nhiên để tận dụng nguồn nước",
      "Tăng diện tích đất trồng lúa và mở rộng không gian sản xuất nông nghiệp truyền thống"
    ],
    "correctIndex": 1,
    "hint": "Hình thức tổ chức lãnh thổ công nghiệp phổ biến và hiệu quả nhất hiện nay.",
    "explanation": "Kiến thức nền: khu công nghiệp, khu chế xuất có cơ sở hạ tầng đồng bộ, thủ tục thuận lợi, tập trung doanh nghiệp, nên thu hút vốn đầu tư trong và ngoài nước (FDI), tạo nhiều việc làm, chuyển giao công nghệ, thúc đẩy xuất khẩu và dễ kiểm soát ô nhiễm môi trường tập trung. Các phương án nhiễu sai: mục tiêu là tạo thêm việc làm chứ không giảm lao động; khu công nghiệp chiếm dụng đất chứ không làm tăng diện tích đất lúa; đặt nhà máy trong khu bảo tồn thiên nhiên là vi phạm quy định bảo vệ môi trường. Mẹo nhớ: khu công nghiệp = vốn + việc làm + công nghệ + xuất khẩu."
  },
  {
    "id": "G12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Động lực chính tạo nên sự phân hóa lãnh thổ công nghiệp giữa các vùng ở nước ta là:",
    "options": [
      "Chính sách chia đều số lượng nhà máy cho tất cả các tỉnh, thành phố trong cả nước",
      "Sự chênh lệch về số giờ nắng và lượng mưa giữa các vùng, vì đây là yếu tố quyết định nhất",
      "Sự khác nhau về dân tộc, ngôn ngữ và phong tục tập quán giữa các địa phương",
      "Sự khác biệt về vị trí địa lí, tài nguyên thiên nhiên, nguồn lao động, cơ sở hạ tầng và thu hút vốn đầu tư"
    ],
    "correctIndex": 3,
    "hint": "Công nghiệp phân bố gắn với các điều kiện kinh tế – xã hội và tài nguyên.",
    "explanation": "Kiến thức nền: công nghiệp phân bố phụ thuộc vào vị trí địa lí, tài nguyên (khoáng sản, năng lượng, nguyên liệu nông sản), lao động, cơ sở hạ tầng, thị trường và chính sách thu hút đầu tư; nơi có vị trí thuận lợi, hạ tầng tốt, lao động dồi dào và thu hút nhiều FDI sẽ hình thành trung tâm công nghiệp lớn. Các phương án nhiễu sai: số giờ nắng, lượng mưa chỉ ảnh hưởng gián tiếp và không phải yếu tố quyết định; sự khác nhau về dân tộc, ngôn ngữ, phong tục không quyết định phân bố công nghiệp; nhà nước không chia đều nhà máy cho các tỉnh mà dựa vào lợi thế từng nơi. Mẹo nhớ: vị trí – tài nguyên – lao động – hạ tầng – vốn."
  },
  {
    "id": "G12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xu hướng chuyển dịch công nghiệp hiện nay ở nước ta chú trọng phát triển:",
    "options": [
      "Ưu tiên tối đa các nhà máy nhiệt điện than cũ kĩ để bảo đảm nguồn điện giá rẻ lâu dài",
      "Công nghiệp xanh, công nghiệp công nghệ cao, công nghiệp hỗ trợ và giảm dần các ngành gây ô nhiễm môi trường",
      "Chỉ phát triển các ngành gia công may mặc giá rẻ để tận dụng nguồn lao động dồi dào",
      "Ngừng thu hút đầu tư công nghệ bán dẫn để tập trung vào công nghiệp khai khoáng"
    ],
    "correctIndex": 1,
    "hint": "Hướng tới công nghiệp bền vững, giá trị gia tăng cao.",
    "explanation": "Kiến thức nền: công nghiệp nước ta đang chuyển dịch theo hướng hiện đại, bền vững: phát triển công nghiệp xanh, công nghệ cao (điện tử, bán dẫn, tự động hóa), công nghiệp hỗ trợ, năng lượng tái tạo, giảm dần các ngành tiêu tốn năng lượng, gây ô nhiễm; nâng cao giá trị gia tăng, tham gia sâu chuỗi giá trị toàn cầu. Các phương án nhiễu sai: ưu tiên nhiệt điện than cũ kĩ phát thải lớn đi ngược cam kết giảm phát thải; chỉ gia công may mặc giá rẻ tạo giá trị thấp; ngừng thu hút công nghệ bán dẫn đi ngược xu hướng đang được đẩy mạnh. Mẹo nhớ: xanh – số – công nghệ cao – giá trị gia tăng."
  },
  {
    "id": "G12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao vùng Duyên hải miền Trung có nhiều khu kinh tế ven biển (Nghi Sơn, Vũng Áng, Chu Lai, Dung Quất...)?",
    "options": [
      "Nhờ không bao giờ chịu ảnh hưởng của bão và lũ lụt nên thuận lợi xây dựng nhà máy",
      "Nhờ có diện tích đồng bằng rộng lớn nhất nước và nguồn nước ngọt dồi dào quanh năm",
      "Nhờ đường bờ biển dài, nhiều vịnh nước sâu thuận lợi xây cảng biển gắn với lọc hóa dầu, luyện kim, đóng tàu",
      "Nhờ có trữ lượng than đá lớn nhất cả nước nên phát triển nhiệt điện và luyện kim"
    ],
    "correctIndex": 2,
    "hint": "Lợi thế cảng nước sâu thu hút các ngành công nghiệp nặng gắn với vận tải biển.",
    "explanation": "Kiến thức nền: Duyên hải miền Trung có đường bờ biển dài, nhiều vịnh, vũng nước sâu kín gió, gần tuyến hàng hải quốc tế, thuận lợi xây cảng nước sâu để nhập nguyên liệu, xuất sản phẩm; vì vậy hình thành các khu kinh tế ven biển (Nghi Sơn, Vũng Áng, Chu Lai, Dung Quất...) với các ngành lọc hóa dầu, luyện kim, đóng tàu, điện. Các phương án nhiễu sai: đồng bằng ven biển miền Trung hẹp, không rộng nhất nước; than đá lớn nhất ở Quảng Ninh; miền Trung chịu nhiều bão, lũ lụt nên đó là khó khăn, không phải lợi thế. Mẹo nhớ: khu kinh tế ven biển = cảng nước sâu + công nghiệp nặng."
  },
  {
    "id": "G12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cơ cấu ngành công nghiệp và sự phân hóa lãnh thổ công nghiệp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ý nghĩa của việc phát triển công nghiệp hỗ trợ ở nước ta là:",
    "options": [
      "Làm tăng chi phí nhập khẩu linh kiện và khiến giá thành sản phẩm lắp ráp trong nước cao hơn",
      "Nâng cao tỉ lệ nội địa hóa, giảm phụ thuộc vào linh kiện nhập khẩu và tham gia sâu hơn vào chuỗi giá trị toàn cầu",
      "Chỉ phục vụ cho sản xuất nông nghiệp, không liên quan đến các ngành công nghiệp chế tạo",
      "Thu hẹp quy mô sản xuất của doanh nghiệp trong nước để tập trung vào các doanh nghiệp lớn nước ngoài"
    ],
    "correctIndex": 1,
    "hint": "Sản xuất linh kiện, phụ tùng cung cấp cho các ngành lắp ráp hoàn chỉnh.",
    "explanation": "Kiến thức nền: công nghiệp hỗ trợ là các ngành sản xuất linh kiện, phụ tùng, vật liệu cung cấp cho các ngành lắp ráp (ô tô, điện tử, dệt may, cơ khí...); phát triển ngành này giúp nâng tỉ lệ nội địa hóa, giảm phụ thuộc vào nhập khẩu, giữ lại giá trị gia tăng trong nước và giúp doanh nghiệp Việt Nam tham gia sâu hơn vào chuỗi giá trị toàn cầu. Các phương án nhiễu sai: công nghiệp hỗ trợ mở rộng chứ không thu hẹp quy mô sản xuất trong nước; làm giảm chi phí nhập khẩu linh kiện chứ không làm tăng; phục vụ chủ yếu các ngành công nghiệp chế tạo chứ không chỉ nông nghiệp. Mẹo nhớ: hỗ trợ = linh kiện, phụ tùng trong nước = nội địa hóa."
  },
  {
    "id": "G12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bể than có trữ lượng lớn nhất và chất lượng tốt nhất (than an-tra-xít) của nước ta nằm ở:",
    "options": [
      "Quảng Ninh",
      "Thái Nguyên, nơi có mỏ than Núi Hồng và Khánh Hòa",
      "Tây Nguyên, nơi có nhiều bô-xít và than bùn",
      "Đồng bằng sông Hồng, nơi có than nâu ở độ sâu lớn"
    ],
    "correctIndex": 0,
    "hint": "Chiếm phần lớn trữ lượng và sản lượng than đá của cả nước.",
    "explanation": "Kiến thức nền: bể than Quảng Ninh (bể than Đông Bắc) có trữ lượng lớn nhất và chất lượng tốt nhất cả nước, chủ yếu là than an-tra-xít (nhiệt lượng cao, ít tạp chất), khai thác ở Cẩm Phả, Hòn Gai, Uông Bí; than dùng cho nhiệt điện, luyện kim, xi măng và xuất khẩu. Các phương án nhiễu sai: Thái Nguyên có than mỡ trữ lượng nhỏ; Đồng bằng sông Hồng có than nâu ở độ sâu lớn, chưa khai thác quy mô lớn; Tây Nguyên chủ yếu có bô-xít và than bùn, không có than an-tra-xít. Mẹo nhớ: than an-tra-xít = Quảng Ninh."
  },
  {
    "id": "G12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhà máy thủy điện có công suất lớn nhất Việt Nam hiện nay là:",
    "options": [
      "Thủy điện Sơn La (sông Đà, 2.400 MW)",
      "Thủy điện Yaly (sông Xê Xan, 720 MW)",
      "Thủy điện Hòa Bình (sông Đà, 1.920 MW)",
      "Thủy điện Lai Châu (sông Đà, 1.200 MW)"
    ],
    "correctIndex": 0,
    "hint": "Công trình trên sông Đà thuộc vùng núi Tây Bắc, có công suất lắp máy lớn nhất hiện nay.",
    "explanation": "Kiến thức nền: thủy điện Sơn La trên sông Đà (tỉnh Sơn La) có công suất lắp máy 2.400 MW, là nhà máy thủy điện lớn nhất nước ta; tiếp theo là Hòa Bình (1.920 MW, sông Đà), Lai Châu (1.200 MW, sông Đà), Yaly (720 MW, sông Xê Xan ở Tây Nguyên). Các phương án nhiễu sai: Hòa Bình từng là nhà máy lớn nhất trước khi có Sơn La nhưng công suất thấp hơn; Lai Châu có công suất khoảng một nửa Sơn La; Yaly nhỏ hơn nhiều và nằm trên hệ thống sông ở Tây Nguyên. Mẹo nhớ: sông Đà có ba bậc thang Hòa Bình – Sơn La – Lai Châu; Sơn La lớn nhất."
  },
  {
    "id": "G12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai vùng có tiềm năng thủy điện lớn nhất nước ta là:",
    "options": [
      "Đồng bằng sông Hồng và Đồng bằng sông Cửu Long, nơi có sông lớn nhưng địa hình thấp phẳng, sông chảy chậm",
      "Trung du và miền núi Bắc Bộ (sông Hồng – sông Đà) và Tây Nguyên (sông Xê Xan, Xrê Pôk, Đồng Nai)",
      "Hải đảo và ven biển, nơi có thủy triều lớn và nhiều sông nhỏ chảy ra biển",
      "Duyên hải Bắc Bộ và Đông Nam Bộ, nơi có nhiều sông ngắn và đồng bằng thấp"
    ],
    "correctIndex": 1,
    "hint": "Nơi có địa hình dốc, thác ghềnh và lưu lượng nước sông lớn.",
    "explanation": "Kiến thức nền: tiềm năng thủy điện lớn ở nơi sông có độ dốc lớn, lưu lượng nước dồi dào: Trung du và miền núi Bắc Bộ (hệ thống sông Hồng – sông Đà với Hòa Bình, Sơn La, Lai Châu) và Tây Nguyên cùng Nam Trung Bộ (sông Xê Xan, Xrê Pôk, Đồng Nai với Yaly, Buôn Kuốp, Trị An...). Các phương án nhiễu sai: đồng bằng sông Hồng và sông Cửu Long địa hình thấp, sông chảy chậm, không thuận lợi xây thủy điện lớn; Duyên hải Bắc Bộ và Đông Nam Bộ có sông ngắn, độ dốc nhỏ; hải đảo, ven biển có thể dùng điện gió, thủy triều hơn là thủy điện. Mẹo nhớ: thủy điện = núi cao, sông dốc: Tây Bắc và Tây Nguyên."
  },
  {
    "id": "G12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng phát triển mạnh nhất điện gió và điện mặt trời ở nước ta hiện nay là:",
    "options": [
      "Trung du Bắc Bộ, nơi có nhiều nhà máy nhiệt điện than lớn",
      "Đồng bằng sông Hồng, nơi có số giờ nắng thấp và nhiều ngày âm u vào mùa đông kéo dài",
      "Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận), Tây Nguyên và ven biển ĐBSCL",
      "Vùng núi cao Tây Bắc, nơi có địa hình hiểm trở và nhiều mây mù quanh năm"
    ],
    "correctIndex": 2,
    "hint": "Nơi có số giờ nắng cao nhất cả nước và tốc độ gió mạnh, ổn định.",
    "explanation": "Kiến thức nền: điện mặt trời cần nhiều giờ nắng, điện gió cần gió mạnh và ổn định; Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận) nắng nhiều, ít mưa, gió mạnh nên dẫn đầu, tiếp đến là Tây Nguyên (gió trên cao nguyên) và ven biển Đồng bằng sông Cửu Long (Bạc Liêu, Sóc Trăng...). Các phương án nhiễu sai: Đồng bằng sông Hồng có mùa đông âm u, số giờ nắng thấp; vùng núi cao Tây Bắc mây mù, địa hình hiểm trở khó xây dựng, truyền tải; Trung du Bắc Bộ mạnh về nhiệt điện than, không phải điện tái tạo. Mẹo nhớ: nắng nhiều + gió mạnh = Ninh Thuận, Bình Thuận."
  },
  {
    "id": "G12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "application",
    "difficulty": "medium",
    "question": "Các nhà máy nhiệt điện chạy bằng khí tự nhiên lớn ở miền Nam (Phú Mỹ, Cà Mau, Nhơn Trạch) sử dụng nguồn nhiên liệu chủ yếu từ:",
    "options": [
      "Các mỏ khí tự nhiên ở thềm lục địa phía Nam",
      "Than đá khai thác ở Quảng Ninh được vận chuyển vào bằng đường biển",
      "Than bùn khai thác ở U Minh và Đồng Tháp Mười để làm nhiên liệu",
      "Khí đốt khai thác từ các mỏ trên đất liền ở Đồng bằng sông Hồng"
    ],
    "correctIndex": 0,
    "hint": "Bể trầm tích Nam Côn Sơn và Mã Lai – Thổ Chu.",
    "explanation": "Kiến thức nền: các nhà máy nhiệt điện khí ở miền Nam nằm gần nguồn khí từ các bể trầm tích trên thềm lục địa phía Nam (Cửu Long, Nam Côn Sơn, Mã Lai – Thổ Chu), khí được đưa vào bờ bằng đường ống cho các cụm khí – điện – đạm ở Phú Mỹ (Bà Rịa – Vũng Tàu), Nhơn Trạch và Cà Mau. Các phương án nhiễu sai: than đá Quảng Ninh chủ yếu cung cấp cho nhiệt điện than ở miền Bắc; mỏ khí trên đất liền ở Đồng bằng sông Hồng có quy mô nhỏ và không cung cấp cho miền Nam; than bùn trữ lượng nhỏ và không dùng làm nhiên liệu chính cho nhiệt điện. Mẹo nhớ: điện khí miền Nam = khí thềm lục địa phía Nam."
  },
  {
    "id": "G12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ thống truyền tải điện siêu cao áp Bắc – Nam mạch 500 kV (mạch 1, 2, 3) có vai trò quan trọng nhất là:",
    "options": [
      "Xuất khẩu toàn bộ điện năng sang các nước láng giềng như Trung Quốc và Campuchia",
      "Chỉ phục vụ truyền điện cho các khu công nghiệp lớn ở Đông Nam Bộ và Đồng bằng sông Hồng",
      "Truyền tải và điều tiết điện năng giữa các vùng, đảm bảo an ninh năng lượng quốc gia",
      "Thay thế hoàn toàn các nhà máy điện và lưới điện địa phương trong từng khu vực"
    ],
    "correctIndex": 2,
    "hint": "Liên kết lưới điện cả nước từ Bắc vào Nam.",
    "explanation": "Kiến thức nền: đường dây 500 kV Bắc – Nam nối lưới điện các miền thành hệ thống điện quốc gia thống nhất, giúp truyền tải điện từ nơi thừa (thủy điện miền Bắc mùa lũ, điện khí, điện tái tạo) đến nơi thiếu, cân bằng cung cầu điện giữa các vùng khi phụ tải tăng cao hoặc mùa khô, bảo đảm an ninh năng lượng quốc gia. Các phương án nhiễu sai: đường dây phục vụ cả nước chứ không chỉ một số khu công nghiệp; không thể thay thế hoàn toàn các nhà máy và lưới điện địa phương; nhiệm vụ chính là cung cấp điện trong nước, xuất khẩu điện chỉ chiếm phần nhỏ. Mẹo nhớ: 500 kV Bắc – Nam = xương sống lưới điện quốc gia."
  },
  {
    "id": "G12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Theo Quy hoạch điện VIII, cơ cấu nguồn điện của Việt Nam đang chuyển dịch theo hướng nào để thực hiện cam kết Net Zero vào năm 2050?",
    "options": [
      "Giảm dần tỉ trọng nhiệt điện than, tăng mạnh năng lượng tái tạo (điện gió, điện mặt trời) và điện khí LNG",
      "Phá bỏ toàn bộ các hồ thủy điện lớn để trả lại dòng chảy tự nhiên cho các con sông",
      "Xây dựng thêm hàng loạt nhà máy nhiệt điện than mới để bảo đảm nguồn điện giá rẻ",
      "Chỉ dùng máy phát điện chạy dầu diesel ở các khu công nghiệp và khu dân cư"
    ],
    "correctIndex": 0,
    "hint": "Chuyển đổi năng lượng xanh giảm phát thải khí nhà kính.",
    "explanation": "Kiến thức nền: Việt Nam cam kết đạt phát thải ròng bằng 0 (Net Zero) vào năm 2050; Quy hoạch điện VIII định hướng giảm dần tỉ trọng nhiệt điện than, chuyển dịch sang năng lượng tái tạo (điện gió trên bờ và ngoài khơi, điện mặt trời), điện khí LNG và các nguồn điện sạch, phát triển lưới điện thông minh, hệ thống lưu trữ. Các phương án nhiễu sai: các hồ thủy điện lớn vẫn là nguồn điện sạch quan trọng nên không bị phá bỏ; xây thêm nhiều nhiệt điện than mới đi ngược cam kết giảm phát thải; điện diesel đắt và phát thải cao, chỉ là nguồn dự phòng. Mẹo nhớ: giảm than – tăng tái tạo và LNG – hướng Net Zero 2050."
  },
  {
    "id": "G12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khó khăn lớn nhất khi phát triển ồ ạt điện mặt trời và điện gió là:",
    "options": [
      "Tính phụ thuộc vào thời tiết (không ổn định theo giờ/mùa) và áp lực quá tải lên lưới điện truyền tải",
      "Chi phí nhiên liệu gió và nắng quá đắt đỏ nên giá điện tăng cao liên tục",
      "Phát thải lượng khí CO₂ lớn nhất trong quá trình vận hành so với các nguồn điện khác",
      "Làm cạn kiệt nguồn nước các sông suối vì phải dùng nước để làm mát các tấm pin và tuabin"
    ],
    "correctIndex": 0,
    "hint": "Cần hệ thống pin lưu trữ (BESS) và nâng cấp lưới điện truyền tải đồng bộ.",
    "explanation": "Kiến thức nền: điện mặt trời chỉ phát vào ban ngày và giảm khi trời nhiều mây, điện gió phụ thuộc tốc độ gió theo giờ, theo mùa nên công suất không ổn định; nếu phát triển quá nhanh mà lưới điện truyền tải, hệ thống lưu trữ (pin BESS) và điều độ chưa theo kịp thì dễ quá tải, phải cắt giảm công suất. Các phương án nhiễu sai: điện gió, điện mặt trời không dùng nhiều nước và gần như không phát thải CO₂ khi vận hành; nhiên liệu gió và nắng là miễn phí, chi phí chủ yếu là đầu tư ban đầu. Mẹo nhớ: tái tạo = sạch nhưng không ổn định, cần lưới điện và lưu trữ."
  },
  {
    "id": "G12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhà máy lọc dầu đầu tiên của Việt Nam đi vào hoạt động là:",
    "options": [
      "Nhà máy lọc dầu Dung Quất (Quảng Ngãi)",
      "Tổ hợp hóa dầu Long Sơn (Bà Rịa – Vũng Tàu), hoàn thành gần đây",
      "Nhà máy lọc dầu Vũng Rô (Phú Yên), do tư nhân đầu tư",
      "Tổ hợp lọc hóa dầu Nghi Sơn (Thanh Hóa), đi vào hoạt động sau Dung Quất"
    ],
    "correctIndex": 0,
    "hint": "Nhà máy đặt trong khu kinh tế ven biển miền Trung, gắn với vịnh nước sâu, vận hành từ cuối thập niên 2000.",
    "explanation": "Kiến thức nền: nhà máy lọc dầu Dung Quất (Quảng Ngãi), nằm trong khu kinh tế Dung Quất ở ven biển miền Trung, là nhà máy lọc dầu đầu tiên của Việt Nam (vận hành năm 2009), sử dụng dầu thô khai thác trong nước, cung cấp xăng dầu cho thị trường. Các phương án nhiễu sai: tổ hợp lọc hóa dầu Nghi Sơn (Thanh Hóa) đi vào hoạt động sau Dung Quất; tổ hợp hóa dầu Long Sơn là dự án hóa dầu mới, không phải nhà máy lọc dầu đầu tiên; Vũng Rô (Phú Yên) chưa có nhà máy lọc dầu vận hành. Mẹo nhớ: Dung Quất – nhà máy lọc dầu số 1, Nghi Sơn – số 2."
  },
  {
    "id": "G12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp năng lượng (Điện than, thủy điện, điện gió, mặt trời)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao thủy điện nước ta có công suất phát điện không ổn định giữa hai mùa?",
    "options": [
      "Do nhiệt độ nước sông quá cao vào mùa hạ làm giảm hiệu suất của tuabin phát điện",
      "Do các hồ chứa luôn không có nước vào mùa mưa vì bị các nhà máy xả hết nước",
      "Do người dân không sử dụng điện vào mùa mưa nên nhà máy phải ngừng phát điện",
      "Do chế độ nước sông ngòi phân hóa sâu sắc theo mùa mưa và mùa khô"
    ],
    "correctIndex": 3,
    "hint": "Mùa cạn mực nước hồ thủy điện xuống thấp làm giảm công suất phát.",
    "explanation": "Kiến thức nền: thủy điện phụ thuộc trực tiếp vào lưu lượng nước sông; chế độ nước sông nước ta theo mùa (mùa lũ chiếm phần lớn lượng nước cả năm, mùa cạn nước ít), nên mùa mưa hồ đầy, công suất phát cao, mùa khô mực nước hồ xuống thấp, công suất giảm, cần hồ chứa điều tiết và các nguồn điện khác bổ sung. Các phương án nhiễu sai: nhiệt độ nước sông không ảnh hưởng đáng kể đến hiệu suất tuabin; hồ chứa đầy nước chứ không cạn vào mùa mưa; nhu cầu điện vào mùa mưa vẫn lớn, không phải nguyên nhân khiến nhà máy ngừng phát. Mẹo nhớ: sông theo mùa = thủy điện theo mùa."
  },
  {
    "id": "G12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ sở nguyên liệu chủ yếu để phát triển ngành công nghiệp chế biến lương thực, thực phẩm ở nước ta là:",
    "options": [
      "Than đá, dầu mỏ và khí tự nhiên khai thác ở trong nước",
      "Khoáng sản kim loại và phi kim như sắt, đồng, a-pa-tít",
      "Sản phẩm của ngành trồng trọt, chăn nuôi và thủy sản trong nước",
      "Nguyên liệu nhập khẩu hoàn toàn từ các nước châu Âu, châu Mỹ và châu Úc"
    ],
    "correctIndex": 2,
    "hint": "Gắn bó chặt chẽ với nền nông – lâm – ngư nghiệp nhiệt đới.",
    "explanation": "Kiến thức nền: ngành chế biến lương thực, thực phẩm dựa chủ yếu vào nguồn nguyên liệu tại chỗ từ trồng trọt (lúa, mía, chè, cà phê, rau quả), chăn nuôi (thịt, sữa, trứng) và thủy sản (tôm, cá) với quy mô lớn, đa dạng nhờ nền nông nghiệp nhiệt đới; ngành có đóng góp lớn vào giá trị sản xuất công nghiệp. Các phương án nhiễu sai: than, dầu, khí là nguyên liệu của công nghiệp năng lượng, hóa chất; khoáng sản kim loại, phi kim là nguyên liệu của luyện kim, hóa chất, vật liệu xây dựng; nguyên liệu nhập khẩu chỉ bổ sung một phần nhỏ (như lúa mì, sữa bột). Mẹo nhớ: nông – lâm – thủy sản là nguyên liệu của chế biến thực phẩm."
  },
  {
    "id": "G12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngành công nghiệp chế biến lương thực, thực phẩm phân bố rộng khắp cả nước, nhưng tập trung mạnh nhất ở:",
    "options": [
      "Chủ yếu ở miền núi phía Bắc, nơi có nhiều rừng và ít dân cư, không có ở các vùng đồng bằng và ven biển",
      "Chủ yếu ở miền núi phía Bắc, nơi có nhiều rừng và ít dân cư, không có ở đồng bằng",
      "Chủ yếu ở các đảo ngoài khơi xa, nơi có nguồn hải sản phong phú và chi phí thấp",
      "Các vùng nguyên liệu nông – thủy sản lớn và các đô thị đông dân (Đông Nam Bộ, ĐBSCL, ĐBSH)"
    ],
    "correctIndex": 3,
    "hint": "Vừa gần nguồn nguyên liệu dễ hư hỏng, vừa gần thị trường tiêu thụ lớn.",
    "explanation": "Kiến thức nền: nguyên liệu nông sản, thủy sản dễ hư hỏng và thị trường tiêu thụ lớn là hai nhân tố chi phối phân bố: vì vậy ngành tập trung ở các vùng nguyên liệu lớn (Đồng bằng sông Cửu Long, Đông Nam Bộ, Tây Nguyên) và các đô thị đông dân (TP. Hồ Chí Minh, Hà Nội) với nhiều cơ sở quy mô lớn. Các phương án nhiễu sai: miền núi phía Bắc, vùng núi cao Tây Bắc dân cư thưa, thị trường nhỏ nên không phải nơi tập trung mạnh nhất; các đảo xa bờ thiếu hạ tầng và lao động, chỉ có đánh bắt, sơ chế nhỏ. Mẹo nhớ: chế biến thực phẩm gần nguyên liệu và gần thị trường."
  },
  {
    "id": "G12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngành chế biến thủy hải sản phát triển mạnh nhất ở vùng nào?",
    "options": [
      "Thủ đô Hà Nội, nơi có thị trường tiêu thụ lớn nhất miền Bắc",
      "Tây Nguyên, nơi có nhiều hồ thủy điện và cao nguyên rộng lớn",
      "Đồng bằng sông Cửu Long và Duyên hải Nam Trung Bộ",
      "Vùng núi phía Bắc, nơi có nhiều suối cá nước lạnh và hồ thủy điện"
    ],
    "correctIndex": 2,
    "hint": "Gắn với nguồn nguyên liệu tôm, cá tra và hải sản đánh bắt.",
    "explanation": "Kiến thức nền: chế biến thủy hải sản cần nguyên liệu tươi, nên phát triển mạnh ở vùng có nguồn thủy sản nuôi trồng, đánh bắt lớn: Đồng bằng sông Cửu Long (Cà Mau, Cần Thơ, An Giang, Sóc Trăng...) với tôm, cá tra và Duyên hải Nam Trung Bộ (Khánh Hòa, Bình Định...) với hải sản đánh bắt; đây là các trung tâm chế biến xuất khẩu lớn. Các phương án nhiễu sai: Tây Nguyên không giáp biển, nuôi cá hồ thủy điện quy mô nhỏ; Hà Nội có thị trường lớn nhưng thiếu nguyên liệu tại chỗ; vùng núi phía Bắc có nuôi cá nước lạnh nhưng sản lượng nhỏ. Mẹo nhớ: chế biến thủy sản = ĐBSCL + Nam Trung Bộ."
  },
  {
    "id": "G12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa quan trọng nhất của ngành công nghiệp chế biến lương thực, thực phẩm đối với nông nghiệp là:",
    "options": [
      "Nâng cao giá trị nông sản, kéo dài thời gian bảo quản, ổn định đầu ra và thúc đẩy nông nghiệp hàng hóa",
      "Làm giảm diện tích đất nông nghiệp để mở rộng khu công nghiệp chế biến",
      "Thay thế hoàn toàn vai trò của người nông dân trong sản xuất nông sản",
      "Làm giảm chất lượng sản phẩm do phải qua nhiều công đoạn chế biến công nghiệp"
    ],
    "correctIndex": 0,
    "hint": "Giải quyết bài toán bảo quản sau thu hoạch và tăng giá trị xuất khẩu.",
    "explanation": "Kiến thức nền: công nghiệp chế biến giúp nâng giá trị nông sản (từ thô thành sản phẩm chế biến), kéo dài thời gian bảo quản, giảm tổn thất sau thu hoạch, đa dạng sản phẩm, ổn định đầu ra cho nông dân, thúc đẩy chuyên môn hóa vùng nguyên liệu và phát triển nông nghiệp hàng hóa, mở rộng thị trường xuất khẩu. Các phương án nhiễu sai: chế biến cần nguyên liệu từ nông dân nên không thể thay thế họ; ngành không nhằm làm giảm diện tích đất nông nghiệp; chế biến đúng quy trình làm tăng chứ không giảm chất lượng, an toàn của sản phẩm. Mẹo nhớ: chế biến = tăng giá trị + bảo quản + đầu ra ổn định."
  },
  {
    "id": "G12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Công nghiệp chế biến chè, cà phê, cao su phát triển gắn liền với vùng nguyên liệu nào?",
    "options": [
      "Hải Phòng và Quảng Ninh, nơi có nhiều cảng biển và nhà máy lọc dầu lớn",
      "Đồng bằng sông Hồng và Cà Mau, nơi có nhiều đất phù sa, rừng ngập mặn và các nhà máy thủy sản",
      "Thanh Hóa và Nghệ An, nơi có nhiều đất cát ven biển và đồng bằng nhỏ",
      "Trung du miền núi Bắc Bộ (chè) và Tây Nguyên, Đông Nam Bộ (cà phê, điều, cao su)"
    ],
    "correctIndex": 3,
    "hint": "Phân bố ngay tại vùng nguyên liệu cây công nghiệp.",
    "explanation": "Kiến thức nền: chế biến chè, cà phê, cao su gắn liền vùng nguyên liệu để giảm hao hụt, chi phí vận chuyển và bảo đảm chất lượng: chế biến chè ở Thái Nguyên, Phú Thọ, Sơn La, Lâm Đồng; chế biến cà phê ở Đắk Lắk, Lâm Đồng, Đồng Nai; chế biến cao su, điều ở Đông Nam Bộ, Tây Nguyên. Các phương án nhiễu sai: Đồng bằng sông Hồng và Cà Mau không phải vùng chuyên canh chè, cà phê, cao su; Hải Phòng, Quảng Ninh là trung tâm cảng biển, than; Thanh Hóa, Nghệ An có cây công nghiệp nhưng quy mô nhỏ hơn. Mẹo nhớ: cây công nghiệp ở đâu thì chế biến ở đó."
  },
  {
    "id": "G12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Sản phẩm nào sau đây thuộc phân ngành chế biến sản phẩm trồng trọt?",
    "options": [
      "Trứng gà đóng hộp, thịt bò sấy, sữa bột và phô mai",
      "Nước mắm, tôm đông lạnh, cá tra phi-lê và mực khô",
      "Thịt hộp, sữa tươi, giò chả, xúc xích và thịt nguội",
      "Xay xát lúa gạo, đường mía, chè, cà phê, dầu thực vật, rau quả đóng hộp"
    ],
    "correctIndex": 3,
    "hint": "Ngành chế biến LTTP chia thành: chế biến sản phẩm trồng trọt, chăn nuôi và thủy hải sản.",
    "explanation": "Kiến thức nền: ngành công nghiệp chế biến lương thực, thực phẩm gồm ba nhóm theo nguồn nguyên liệu: chế biến sản phẩm trồng trọt (xay xát lúa gạo, đường mía, chè, cà phê, dầu thực vật, rau quả), chế biến sản phẩm chăn nuôi (thịt, sữa, trứng) và chế biến thủy hải sản (đông lạnh, nước mắm, đóng hộp). Các phương án nhiễu sai: thịt hộp, sữa tươi, giò chả, thịt nguội, sữa bột, phô mai, trứng đều từ chăn nuôi; nước mắm, tôm đông lạnh, cá phi-lê, mực khô đều từ thủy hải sản. Mẹo nhớ: nguồn nguyên liệu từ cây trồng → chế biến trồng trọt."
  },
  {
    "id": "G12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hạn chế cần khắc phục nhất của ngành công nghiệp chế biến thực phẩm nước ta hiện nay là:",
    "options": [
      "Giá nguyên liệu nông sản đắt nhất thế giới nên sản phẩm không cạnh tranh được về giá thành trên thị trường quốc tế",
      "Thiếu hoàn toàn nguồn lao động phổ thông nên các nhà máy không đủ nhân công để vận hành",
      "Tỉ lệ sản phẩm chế biến sâu chưa cao, thiết bị ở nhiều cơ sở nhỏ còn lạc hậu, vấn đề an toàn thực phẩm",
      "Không có nhu cầu tiêu thụ thực phẩm chế biến trong nước và ở các thị trường xuất khẩu"
    ],
    "correctIndex": 2,
    "hint": "Để tăng giá trị gia tăng, cần đầu tư dây chuyền hiện đại và tiêu chuẩn vệ sinh an toàn thực phẩm.",
    "explanation": "Kiến thức nền: ngành chế biến thực phẩm nước ta còn nhiều hạn chế: tỉ lệ sản phẩm chế biến sâu chưa cao (vẫn xuất khẩu nhiều hàng sơ chế như gạo, cà phê nhân, hạt điều thô), thiết bị ở nhiều cơ sở nhỏ lạc hậu, tổn thất sau thu hoạch lớn, vấn đề an toàn thực phẩm và thương hiệu chưa mạnh; cần đầu tư công nghệ hiện đại và liên kết vùng nguyên liệu. Các phương án nhiễu sai: nước ta có nguồn lao động phổ thông dồi dào; giá nguyên liệu trong nước khá cạnh tranh, không đắt nhất thế giới; nhu cầu tiêu thụ trong nước và xuất khẩu rất lớn. Mẹo nhớ: hạn chế = chế biến sâu thấp, công nghệ cũ, an toàn thực phẩm."
  },
  {
    "id": "G12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngành sản xuất đồ uống (bia, nước giải khát, sữa) thường tập trung chủ yếu ở đâu?",
    "options": [
      "Các xã miền núi biên giới, gần nguồn nguyên liệu và có chi phí thuê đất rất thấp",
      "Các đô thị lớn có thị trường tiêu thụ rộng, lao động và hạ tầng tốt (TP.HCM, Hà Nội, Đà Nẵng)",
      "Các huyện đảo, nơi có nguồn nước biển dồi dào và thị trường du lịch ổn định quanh năm",
      "Các vùng nông thôn sâu, nơi có nhiều nguồn nước khoáng thiên nhiên, dân cư thưa thớt và chi phí lao động thấp"
    ],
    "correctIndex": 1,
    "hint": "Định hướng theo thị trường tiêu thụ.",
    "explanation": "Kiến thức nền: đồ uống là mặt hàng tiêu dùng hàng ngày, khối lượng lớn, vận chuyển tốn kém nên nhà máy đặt gần thị trường tiêu thụ: các đô thị lớn đông dân, có sức mua cao, lao động, điện nước và giao thông thuận lợi (TP. Hồ Chí Minh, Hà Nội, Đà Nẵng...). Các phương án nhiễu sai: vùng nông thôn thưa dân, xã miền núi biên giới, huyện đảo có thị trường nhỏ, hạ tầng hạn chế nên không tập trung nhà máy lớn dù có thể có nguồn nước hay chi phí đất thấp. Mẹo nhớ: đồ uống nặng, dễ vỡ, tiêu thụ nhiều ở đô thị nên đặt nhà máy gần đô thị."
  },
  {
    "id": "G12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc gắn kết vùng nguyên liệu đạt chuẩn với nhà máy chế biến giúp giải quyết vấn đề gì cho nông dân?",
    "options": [
      "Giảm tình trạng 'được mùa rớt giá', đảm bảo nguồn nguyên liệu ổn định về chất lượng và số lượng",
      "Làm tăng chi phí vận chuyển vô ích vì nhà máy và vùng nguyên liệu ở xa nhau",
      "Làm giảm năng suất cây trồng vì phải theo quy trình sản xuất nghiêm ngặt của nhà máy",
      "Khiến nông dân không bán được hàng vì nhà máy chỉ mua nguyên liệu nhập khẩu"
    ],
    "correctIndex": 0,
    "hint": "Xây dựng chuỗi liên kết bền vững từ trang trại đến bàn ăn.",
    "explanation": "Kiến thức nền: liên kết giữa vùng nguyên liệu và nhà máy (hợp đồng bao tiêu, cánh đồng lớn) giúp nông dân có đầu ra ổn định, giá thu mua hợp lí, hạn chế tình trạng được mùa rớt giá, đồng thời nhà máy có nguồn nguyên liệu ổn định về số lượng, chất lượng, truy xuất được nguồn gốc. Các phương án nhiễu sai: liên kết gần vùng nguyên liệu giúp giảm chi phí vận chuyển; nhà máy mua nguyên liệu trong nước nên nông dân có đầu ra; quy trình sản xuất đạt chuẩn giúp tăng năng suất, chất lượng chứ không làm giảm. Mẹo nhớ: liên kết chuỗi = đầu ra ổn định, chất lượng đồng đều."
  },
  {
    "id": "G12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Vấn đề phát triển ngành công nghiệp chế biến lương thực, thực phẩm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Yếu tố thị trường tác động như thế nào đến sự phát triển ngành chế biến lương thực, thực phẩm nước ta?",
    "options": [
      "Các hiệp định thương mại tự do cấm xuất khẩu thực phẩm chế biến sang các thị trường lớn",
      "Thị trường trong nước hơn 100 triệu dân cùng các hiệp định thương mại tự do (EVFTA, CPTPP) mở rộng cơ hội xuất khẩu rất lớn",
      "Thị trường thế giới không tiêu thụ gạo, thủy sản và các sản phẩm chế biến của nước ta",
      "Thị trường trong nước quá nhỏ, không đủ tiêu thụ nên ngành chỉ phát triển được nhờ nhập khẩu"
    ],
    "correctIndex": 1,
    "hint": "Sức mua nội địa lớn và thuế quan ưu đãi từ các hiệp định thương mại tự do.",
    "explanation": "Kiến thức nền: thị trường nội địa trên 100 triệu dân, thu nhập tăng, nhu cầu thực phẩm chế biến lớn; cùng các hiệp định thương mại tự do (EVFTA, CPTPP, RCEP...) giảm thuế, mở rộng cơ hội xuất khẩu gạo, thủy sản, cà phê, rau quả chế biến sang EU, Nhật Bản, Mỹ..., tạo động lực thúc đẩy ngành phát triển, nâng chất lượng và thương hiệu. Các phương án nhiễu sai: gạo, thủy sản, cà phê là hàng xuất khẩu chủ lực nên thị trường thế giới vẫn tiêu thụ nhiều; thị trường trong nước lớn chứ không nhỏ; các hiệp định thương mại tự do ưu đãi thuế quan chứ không cấm xuất khẩu. Mẹo nhớ: thị trường nội địa lớn + FTA = cơ hội phát triển ngành chế biến."
  },
  {
    "id": "G12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của vận tải đường bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại hình vận tải nào có khối lượng vận chuyển hàng hóa và hành khách lớn nhất nước ta hiện nay?",
    "options": [
      "Đường bộ (đường ô tô)",
      "Đường hàng không (mạng bay nội địa)",
      "Đường sông (hệ thống kênh rạch nội địa)",
      "Đường sắt (tuyến Thống Nhất Bắc – Nam)"
    ],
    "correctIndex": 0,
    "hint": "Tính cơ động cao, kết nối đến tận các địa phương, vận chuyển từ cửa đến cửa.",
    "explanation": "Kiến thức nền: nước ta có các loại hình vận tải đường bộ, đường sắt, đường sông, đường biển, đường hàng không và đường ống.\nĐường bộ đứng đầu về khối lượng vận chuyển (khoảng 3/4 khối lượng hàng hóa và khoảng 90% lượng hành khách) vì mạng lưới phủ khắp các địa phương, vận chuyển linh hoạt từ cửa đến cửa, phù hợp cự li ngắn - trung bình, vốn đầu tư thấp hơn đường sắt.\nVì sao các loại còn lại sai: đường sắt chỉ có một tuyến chính Bắc - Nam, mạng lưới hẹp nên tỉ trọng nhỏ; đường sông chỉ phát triển ở các đồng bằng, tốc độ chậm; hàng không nhanh nhưng cước đắt, chủ yếu chở khách và hàng giá trị cao.\nMẹo nhớ: khối lượng vận chuyển thì đường bộ dẫn đầu, còn khối lượng luân chuyển (tấn.km) hàng hóa thì đường biển cao nhất vì cự li dài."
  },
  {
    "id": "G12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Quốc lộ 1 trong mạng lưới đường bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tuyến đường bộ huyết mạch xuyên Việt dài nhất, đóng vai trò xương sống của hệ thống giao thông đường bộ nước ta là:",
    "options": [
      "Quốc lộ 1",
      "Quốc lộ 22 (TP. Hồ Chí Minh – Mộc Bài)",
      "Quốc lộ 51 (Biên Hòa – Vũng Tàu)",
      "Quốc lộ 5 (Hà Nội – Hải Phòng)"
    ],
    "correctIndex": 0,
    "hint": "Chạy từ cửa khẩu Hữu Nghị (Lạng Sơn) đến Năm Căn (Cà Mau).",
    "explanation": "Kiến thức nền: Quốc lộ 1 dài hơn 2.300 km, chạy từ cửa khẩu Hữu Nghị (Lạng Sơn) đến Năm Căn (Cà Mau), đi qua hầu hết các vùng kinh tế và nhiều đô thị lớn nên được xem là trục xương sống của giao thông đường bộ.\nVì sao đáp án đúng: tuyến này nối cả ba miền, gắn kết các cảng, sân bay, khu công nghiệp và vùng nông nghiệp trọng điểm; đường Hồ Chí Minh chạy phía tây chỉ bổ sung cho Quốc lộ 1.\nVì sao các tuyến còn lại sai: Quốc lộ 5 chỉ nối Hà Nội - Hải Phòng; Quốc lộ 51 nối Biên Hòa - Vũng Tàu; Quốc lộ 22 nối TP. Hồ Chí Minh - cửa khẩu Mộc Bài (Tây Ninh). Đây đều là các tuyến ngắn, hướng tâm hoặc nối cảng.\nMẹo nhớ: Hữu Nghị - Năm Căn = Quốc lộ 1, từ đầu Bắc đến mũi Nam."
  },
  {
    "id": "G12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vận tải biển và ngoại thương",
    "category": "application",
    "difficulty": "medium",
    "question": "Loại hình vận tải nào giữ vai trò quan trọng nhất trong hoạt động xuất nhập khẩu hàng hóa quốc tế của nước ta?",
    "options": [
      "Đường sắt liên vận sang Trung Quốc",
      "Đường biển",
      "Đường bộ qua các cửa khẩu biên giới",
      "Đường hàng không chuyên chở hàng hóa"
    ],
    "correctIndex": 1,
    "hint": "Nước ta có bờ biển dài trên 3.260 km và nằm sát tuyến hàng hải quốc tế qua Biển Đông.",
    "explanation": "Kiến thức nền: vận tải biển gồm vận tải ven bờ và vận tải quốc tế. Đây là loại hình đảm nhận phần lớn khối lượng hàng hóa xuất nhập khẩu của nước ta (phần lớn, khoảng 80 - 90% về khối lượng).\nVì sao đáp án đúng: tàu biển chở được khối lượng rất lớn, cự li xa, giá cước rẻ; nước ta có bờ biển dài, nhiều vũng vịnh nước sâu, nằm gần tuyến hàng hải quốc tế. Các cụm cảng lớn: Hải Phòng (Lạch Huyện), Đà Nẵng, Sài Gòn, Cái Mép - Thị Vải.\nVì sao các loại còn lại sai: đường bộ qua cửa khẩu và đường sắt liên vận chỉ phục vụ buôn bán với một số nước láng giềng, khối lượng nhỏ; hàng không chở được rất ít do cước đắt, chỉ dành cho hàng nhẹ, giá trị cao.\nMẹo nhớ: xuất nhập khẩu = ra biển lớn, tàu container."
  },
  {
    "id": "G12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Đầu mối giao thông vận tải lớn nhất",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai đầu mối giao thông vận tải lớn nhất nước ta hiện nay là:",
    "options": [
      "Huế và Vinh (hai đô thị Bắc Trung Bộ)",
      "Hà Nội và Thành phố Hồ Chí Minh",
      "Hải Phòng và Đà Nẵng (hai cảng biển lớn)",
      "Cần Thơ và Nha Trang (hai trung tâm vùng)"
    ],
    "correctIndex": 1,
    "hint": "Nơi hội tụ đầy đủ các loại hình đường bộ, đường sắt, đường thủy và cảng hàng không quốc tế lớn nhất.",
    "explanation": "Kiến thức nền: đầu mối giao thông là nơi tập trung nhiều tuyến và nhiều loại hình vận tải, thường gắn với đô thị lớn, trung tâm kinh tế, dân cư đông.\nVì sao đáp án đúng: Hà Nội là nút giao của nhiều quốc lộ, các tuyến đường sắt tỏa đi các hướng và sân bay quốc tế Nội Bài; TP. Hồ Chí Minh có sân bay Tân Sơn Nhất, cảng Sài Gòn, ga Sài Gòn, nhiều quốc lộ hướng tâm. Hai thành phố cũng là hai trung tâm kinh tế lớn nhất, dân số đông nhất cả nước.\nVì sao các cặp còn lại sai: Hải Phòng, Đà Nẵng mạnh về cảng biển và sân bay nhưng chỉ là đầu mối cấp vùng; Cần Thơ, Nha Trang là trung tâm vùng; Huế, Vinh quy mô nhỏ, ít loại hình vận tải hơn.\nMẹo nhớ: hai đầu đất nước - hai đầu mối lớn nhất."
  },
  {
    "id": "G12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Đặc điểm vận tải hàng không",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường hàng không nước ta có ưu điểm nổi bật nào?",
    "options": [
      "Hoàn toàn không bị ảnh hưởng bởi sương mù, bão, giông",
      "Tốc độ nhanh, rút ngắn thời gian đi lại giữa các vùng xa",
      "Chuyên chở tốt hàng siêu trường, siêu trọng như than, quặng",
      "Giá cước rẻ nhất, thích hợp chở hàng nặng khối lượng lớn"
    ],
    "correctIndex": 1,
    "hint": "Phù hợp vận chuyển hành khách, du lịch và hàng hóa giá trị cao, cần nhanh.",
    "explanation": "Kiến thức nền: vận tải hàng không phát triển rất nhanh từ sau Đổi mới, có mạng đường bay nội địa và quốc tế, với các cụm cảng hàng không lớn như Nội Bài, Tân Sơn Nhất, Đà Nẵng, Cam Ranh, Phú Quốc.\nVì sao đáp án đúng: máy bay bay nhanh nhất, rút ngắn thời gian đi lại giữa các vùng xa nhau (Hà Nội - TP. Hồ Chí Minh chỉ khoảng 2 giờ), kết nối thị trường và phục vụ du lịch, công tác, hàng giá trị cao.\nVì sao các ý còn lại sai: cước hàng không thuộc loại đắt nhất nên không hợp chở hàng nặng, rẻ; hàng không vẫn chịu ảnh hưởng của sương mù, bão, giông; hàng siêu trường, siêu trọng, giá trị thấp (than, quặng) phải đi đường biển, đường sắt hoặc đường sông.\nMẹo nhớ: hàng không = nhanh nhưng đắt; hàng nặng, rẻ = đường thủy."
  },
  {
    "id": "G12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vận tải đường sông",
    "category": "application",
    "difficulty": "medium",
    "question": "Vận tải đường sông phát triển mạnh nhất ở hai khu vực nào của nước ta?",
    "options": [
      "Tây Bắc và Bắc Trung Bộ",
      "Tây Nguyên và Duyên hải Nam Trung Bộ",
      "Đông Bắc và Đông Nam Bộ",
      "Đồng bằng sông Cửu Long và Đồng bằng sông Hồng"
    ],
    "correctIndex": 3,
    "hint": "Nơi có mạng lưới sông ngòi, kênh rạch dày đặc, lòng sông rộng và địa hình bằng phẳng.",
    "explanation": "Kiến thức nền: vận tải đường sông cần sông lớn, lòng sông rộng, độ dốc nhỏ, nước nhiều quanh năm để tàu thuyền đi lại.\nVì sao đáp án đúng: Đồng bằng sông Cửu Long có sông Tiền, sông Hậu cùng hệ thống kênh rạch chằng chịt; Đồng bằng sông Hồng có sông Hồng, sông Thái Bình và nhiều tuyến nối Hà Nội với Hải Phòng, Quảng Ninh. Hai đồng bằng đông dân, hàng hóa nhiều nên vận tải thủy nội địa phát triển.\nVì sao các khu vực còn lại sai: sông ở Tây Nguyên, Duyên hải Nam Trung Bộ, Tây Bắc, Bắc Trung Bộ thường ngắn, dốc, nhiều thác ghềnh, mùa lũ - mùa cạn chênh lệch lớn; Đông Bắc và Đông Nam Bộ có sông nhưng mạng lưới thưa hơn, vận tải nhỏ.\nMẹo nhớ: đồng bằng lớn = sông lớn = vận tải thủy mạnh."
  },
  {
    "id": "G12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Xu hướng phát triển ngành viễn thông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngành viễn thông nước ta hiện nay đang phát triển mạnh theo hướng:",
    "options": [
      "Dựa hoàn toàn vào vệ tinh nước ngoài, không dùng cáp quang biển",
      "Chỉ phát triển ở đô thị lớn, bỏ qua vùng nông thôn, miền núi",
      "Giảm đầu tư mạng di động, ưu tiên điện thoại cố định và điện báo",
      "Phổ cập 4G/5G, cáp quang, hạ tầng số và điện toán đám mây"
    ],
    "correctIndex": 3,
    "hint": "Hạ tầng viễn thông là nền tảng cho chuyển đổi số quốc gia.",
    "explanation": "Kiến thức nền: viễn thông là ngành có tốc độ phát triển nhanh và hiện đại hóa mạnh, là hạ tầng của chuyển đổi số và kinh tế số.\nVì sao đáp án đúng: nước ta đã phủ sóng di động 4G rộng khắp, triển khai 5G, phát triển cáp quang đến hộ gia đình, các trung tâm dữ liệu và điện toán đám mây; đồng thời có vệ tinh viễn thông riêng (VINASAT) và tham gia nhiều tuyến cáp quang biển quốc tế như AAG, APG, AAE-1.\nVì sao các ý còn lại sai: điện thoại cố định, điện báo là dịch vụ truyền thống đang suy giảm, không phải xu hướng; Nhà nước đẩy mạnh phổ cập Internet về nông thôn, miền núi; nước ta dùng cả cáp quang biển lẫn vệ tinh nội địa, không phụ thuộc hoàn toàn vệ tinh nước ngoài.\nMẹo nhớ: xu hướng viễn thông = nhanh hơn, rộng hơn, số hóa."
  },
  {
    "id": "G12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa của cao tốc Bắc - Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc đẩy mạnh xây dựng tuyến đường bộ cao tốc Bắc – Nam phía Đông mang lại ý nghĩa kinh tế nào?",
    "options": [
      "Rút ngắn thời gian, giảm chi phí logistics, tăng liên kết vùng",
      "Thay thế hoàn toàn vận tải đường biển và đường sắt Bắc – Nam",
      "Tăng chi phí vận tải do phí qua trạm nên giảm sức cạnh tranh hàng hóa",
      "Chủ yếu phục vụ xe thô sơ, xe máy của các làng nghề ven đường"
    ],
    "correctIndex": 0,
    "hint": "Hạ tầng giao thông đồng bộ là động lực tăng trưởng, liên kết các vùng kinh tế.",
    "explanation": "Kiến thức nền: cao tốc là đường dành cho ô tô chạy tốc độ cao, không giao cắt đồng mức, an toàn và thông suốt; tuyến cao tốc Bắc - Nam phía Đông chạy dọc theo hướng Quốc lộ 1 nối các vùng kinh tế.\nVì sao đáp án đúng: vận tốc cao giúp rút ngắn thời gian, giảm chi phí nhiên liệu, hao mòn, tai nạn; chi phí logistics giảm làm hàng hóa cạnh tranh hơn; thúc đẩy liên kết vùng, thu hút khu công nghiệp, du lịch dọc tuyến, tạo động lực cho các địa phương.\nVì sao các ý còn lại sai: mỗi loại hình vận tải có ưu thế riêng, đường biển và đường sắt vẫn cần thiết với hàng khối lượng lớn nên không bị thay thế hoàn toàn; cao tốc cấm xe thô sơ, xe máy; tổng chi phí vận chuyển giảm nhờ tiết kiệm thời gian dù có phí.\nMẹo nhớ: hạ tầng tốt = nhanh - rẻ - kết nối."
  },
  {
    "id": "G12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Bưu chính và thương mại điện tử",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngành bưu chính nước ta hiện nay phát triển mạnh phân khúc nào gắn với thương mại điện tử?",
    "options": [
      "Chuyển phát nhanh và giao hàng chặng cuối cho đơn hàng trực tuyến",
      "Dịch vụ điện tín, điện báo trong nước và quốc tế",
      "Gửi thư tay định kì giữa các cơ quan hành chính",
      "Phát hành báo giấy và tem thư sưu tầm truyền thống"
    ],
    "correctIndex": 0,
    "hint": "Mua sắm trực tuyến bùng nổ kéo theo nhu cầu giao nhận hàng hóa đến tận tay khách.",
    "explanation": "Kiến thức nền: bưu chính truyền thống (thư, báo, điện tín) đang giảm dần, trong khi các dịch vụ gắn với kinh tế số tăng nhanh.\nVì sao đáp án đúng: thương mại điện tử và mua sắm trực tuyến làm số lượng bưu kiện tăng mạnh, tạo nhu cầu chuyển phát nhanh, kho bãi, giao hàng chặng cuối (từ kho đến tay người nhận), thanh toán khi nhận hàng. Bưu chính đã chuyển đổi sang logistics, ứng dụng công nghệ theo dõi đơn hàng.\nVì sao các phương án còn lại sai: điện tín, điện báo là dịch vụ lỗi thời; báo giấy và thư tay suy giảm do báo điện tử, email, mạng xã hội, không phải động lực tăng trưởng của ngành.\nMẹo nhớ: mua online - giao tận nhà = chuyển phát nhanh và logistics."
  },
  {
    "id": "G12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Vận tải đường ống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vận tải đường ống ở nước ta phát triển gắn liền với ngành công nghiệp nào?",
    "options": [
      "Khai thác than ở Quảng Ninh và Thái Nguyên",
      "Sản xuất lúa gạo ở Đồng bằng sông Cửu Long",
      "Chế biến gỗ, cà phê ở Tây Nguyên",
      "Khai thác, chế biến dầu mỏ và khí tự nhiên"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ đến loại vận tải chuyên dụng, chở chất lỏng hoặc khí đi xa trên mặt đất hay dưới biển.",
    "explanation": "Kiến thức nền: vận tải đường ống chuyên chở chất lỏng và khí (dầu thô, khí, xăng dầu) nên chỉ phát triển mạnh gắn với công nghiệp dầu khí và phân phối xăng dầu.\nVì sao đáp án đúng: các mỏ dầu khí nằm ngoài thềm lục địa phía Nam (Bạch Hổ, Nam Côn Sơn, vùng PM3 - Cà Mau). Khí được dẫn bằng đường ống ngầm vào bờ như Bạch Hổ - Dinh Cố, Nam Côn Sơn - Phú Mỹ, PM3 - Cà Mau để cấp cho các nhà máy điện, đạm, chế biến khí.\nVì sao các phương án còn lại sai: than là chất rắn, được chở bằng tàu hỏa, ô tô, tàu thủy; lúa gạo chở bằng thuyền, ô tô; gỗ, cà phê chở bằng xe tải. Đường ống không phù hợp với hàng rắn rời, hàng đóng bao.\nMẹo nhớ: chất lỏng, khí = đường ống; hàng rắn = ô tô, tàu hỏa, tàu thủy."
  },
  {
    "id": "G12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Nội thương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoạt động nội thương ở nước ta phát triển mạnh nhất ở vùng nào?",
    "options": [
      "Đông Nam Bộ và Đồng bằng sông Hồng",
      "Tây Bắc và Bắc Trung Bộ",
      "Đông Bắc và Tây Nguyên",
      "Tây Nguyên và Duyên hải Nam Trung Bộ"
    ],
    "correctIndex": 0,
    "hint": "Nơi có dân số đông, thu nhập cao, sản xuất phát triển và hệ thống siêu thị, trung tâm thương mại dày đặc.",
    "explanation": "Kiến thức nền: nội thương phát triển mạnh ở nơi có sức mua lớn (dân đông, đô thị hóa cao, thu nhập cao) và sản xuất hàng hóa phát triển.\nVì sao đáp án đúng: Đông Nam Bộ (trung tâm là TP. Hồ Chí Minh) và Đồng bằng sông Hồng (trung tâm là Hà Nội) tập trung dân cư đông, đô thị lớn, công nghiệp - dịch vụ phát triển nên tổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng cao nhất, có nhiều siêu thị, trung tâm thương mại, chợ đầu mối.\nVì sao các vùng còn lại sai: Tây Bắc, Bắc Trung Bộ, Tây Nguyên, Đông Bắc dân cư thưa hoặc thu nhập thấp hơn, đô thị nhỏ; Duyên hải Nam Trung Bộ có Đà Nẵng nhưng tổng quy mô còn nhỏ hơn hai vùng đầu.\nMẹo nhớ: nơi nào đông dân, giàu - nơi đó mua bán sôi động."
  },
  {
    "id": "G12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cán cân xuất nhập khẩu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những năm gần đây, ngoại thương của Việt Nam có đặc điểm nổi bật là:",
    "options": [
      "Nhập siêu rất lớn, hầu như không có xu hướng cải thiện",
      "Xuất khẩu chỉ dựa vào vài nông sản như gạo, cà phê",
      "Kim ngạch xuất khẩu giảm liên tục, nhập siêu ngày càng lớn",
      "Kim ngạch tăng nhanh, nhiều năm gần đây chủ yếu xuất siêu"
    ],
    "correctIndex": 3,
    "hint": "Xuất khẩu lớn hơn nhập khẩu tạo thặng dư thương mại (xuất siêu).",
    "explanation": "Kiến thức nền: cán cân thương mại = giá trị xuất khẩu - giá trị nhập khẩu; dương là xuất siêu, âm là nhập siêu.\nVì sao đáp án đúng: sau Đổi mới và hội nhập (gia nhập WTO năm 2007, ký nhiều FTA như CPTPP, EVFTA), tổng kim ngạch xuất nhập khẩu tăng nhanh. Trong nhiều năm gần đây nước ta chủ yếu xuất siêu nhờ xuất khẩu hàng công nghiệp chế biến (điện tử, máy móc, dệt may, giày dép) và nông thủy sản tăng mạnh.\nVì sao các ý còn lại sai: xuất khẩu tăng chứ không giảm liên tục; cơ cấu xuất khẩu rất đa dạng (hàng trăm mặt hàng), không chỉ gạo, cà phê; trước đây nhập siêu nhưng cán cân đã cải thiện rõ rệt.\nMẹo nhớ: xuất siêu = xuất lớn hơn nhập."
  },
  {
    "id": "G12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu hàng xuất khẩu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm mặt hàng chiếm tỉ trọng lớn nhất trong cơ cấu giá trị xuất khẩu của nước ta hiện nay là:",
    "options": [
      "Hàng công nghiệp chế biến, chế tạo (điện tử, máy móc, dệt may)",
      "Hàng lâm sản (gỗ tròn, gỗ xẻ, song mây)",
      "Khoáng sản và nhiên liệu (than đá, dầu thô)",
      "Hàng nông sản, thủy sản (gạo, cà phê, tôm, cá tra) ở nhiều địa phương trong cả nước"
    ],
    "correctIndex": 0,
    "hint": "Chiếm tỉ trọng áp đảo, trên 80% tổng kim ngạch xuất khẩu.",
    "explanation": "Kiến thức nền: cơ cấu hàng xuất khẩu chuyển dịch theo hướng tăng tỉ trọng hàng công nghiệp chế biến, giảm tỉ trọng nhóm khoáng sản và nông - lâm - thủy sản thô.\nVì sao đáp án đúng: hiện nay hàng công nghiệp chế biến, chế tạo chiếm trên 80% giá trị xuất khẩu, với các mặt hàng chủ lực là điện thoại và linh kiện, máy vi tính - sản phẩm điện tử, máy móc thiết bị, dệt may, giày dép. Nguyên nhân: thu hút nhiều vốn đầu tư nước ngoài vào gia công, lắp ráp, chế tạo; hội nhập sâu.\nVì sao các nhóm còn lại sai: nông sản, thủy sản có vị trí quan trọng nhưng chỉ chiếm tỉ trọng nhỏ hơn nhiều; khoáng sản, nhiên liệu và lâm sản thô chiếm tỉ trọng rất thấp và bị hạn chế xuất khẩu thô để bảo vệ tài nguyên.\nMẹo nhớ: xuất khẩu Việt Nam = công nghiệp chế biến là chính, nông sản là phụ."
  },
  {
    "id": "G12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu hàng nhập khẩu",
    "category": "application",
    "difficulty": "medium",
    "question": "Các mặt hàng nhập khẩu chủ yếu của nước ta hiện nay là:",
    "options": [
      "Tư liệu sản xuất (máy móc, thiết bị, nguyên nhiên vật liệu)",
      "Nông sản, thủy sản (gạo, cà phê, thủy sản tươi sống)",
      "Hàng tiêu dùng (quần áo, giày dép, mĩ phẩm cao cấp)",
      "Lương thực, thực phẩm (lúa mì, sữa, thịt) là chủ yếu"
    ],
    "correctIndex": 0,
    "hint": "Phục vụ cho quá trình công nghiệp hóa và gia công, lắp ráp hàng xuất khẩu.",
    "explanation": "Kiến thức nền: cơ cấu nhập khẩu phản ánh nhu cầu của nền kinh tế đang công nghiệp hóa, gia công và lắp ráp.\nVì sao đáp án đúng: nhóm tư liệu sản xuất chiếm tỉ trọng áp đảo (trên 85% giá trị nhập khẩu), gồm máy móc, thiết bị, linh kiện điện tử, nguyên - nhiên - vật liệu (xăng dầu, sắt thép, hóa chất, bông, vải). Các nguyên liệu và linh kiện này dùng để sản xuất, lắp ráp hàng xuất khẩu nên nhập khẩu tăng song hành với xuất khẩu.\nVì sao các nhóm còn lại sai: hàng tiêu dùng nhập khẩu chỉ chiếm tỉ trọng nhỏ; gạo, cà phê, thủy sản là mặt hàng xuất khẩu chủ lực chứ không phải nhập khẩu chính; lương thực, thực phẩm nhập khẩu có nhưng chiếm phần nhỏ so với tư liệu sản xuất.\nMẹo nhớ: nhập để sản xuất (tư liệu sản xuất), xuất để bán (hàng thành phẩm)."
  },
  {
    "id": "G12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tài nguyên du lịch tự nhiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm nào sau đây thuộc tài nguyên du lịch tự nhiên của Việt Nam?",
    "options": [
      "Làng nghề gốm Bát Tràng, lụa Vạn Phúc, tranh Đông Hồ",
      "Vịnh Hạ Long, hang Phong Nha, bãi biển, vườn quốc gia",
      "Phố cổ Hội An, thánh địa Mỹ Sơn, Hoàng thành Thăng Long",
      "Lễ hội Gióng, hội Lim, nhã nhạc cung đình Huế"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt tài nguyên du lịch tự nhiên (do thiên nhiên tạo ra) và tài nguyên du lịch nhân văn.",
    "explanation": "Kiến thức nền: tài nguyên du lịch gồm hai nhóm. Tự nhiên: địa hình, khí hậu, nguồn nước, sinh vật (vịnh, hang động, bãi biển, núi, thác, vườn quốc gia). Nhân văn: di tích lịch sử - văn hóa, lễ hội, làng nghề, văn hóa dân gian, công trình kiến trúc, ẩm thực.\nVì sao đáp án đúng: vịnh Hạ Long, hang động ở Phong Nha - Kẻ Bàng, bãi biển, vườn quốc gia đều do thiên nhiên hình thành hoặc là hệ sinh thái tự nhiên.\nVì sao các nhóm còn lại sai: làng nghề (Bát Tràng, Vạn Phúc, Đông Hồ), di tích - công trình kiến trúc (Hội An, Mỹ Sơn, Hoàng thành Thăng Long) và lễ hội, nhã nhạc đều do con người tạo ra, thuộc tài nguyên du lịch nhân văn.\nMẹo nhớ: thiên nhiên làm ra = tự nhiên; con người làm ra = nhân văn."
  },
  {
    "id": "G12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Di sản thiên nhiên thế giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Di sản thiên nhiên thế giới nào của nước ta nổi tiếng với hệ thống hang động đá vôi kỳ vĩ, trong đó có hang Sơn Đoòng?",
    "options": [
      "Vườn quốc gia Phong Nha – Kẻ Bàng",
      "Khu dự trữ sinh quyển Cần Giờ (TP. Hồ Chí Minh)",
      "Quần thể danh thắng Tràng An (Ninh Bình)",
      "Vịnh Hạ Long (Quảng Ninh)"
    ],
    "correctIndex": 0,
    "hint": "Hang Sơn Đoòng nằm trong dãy Trường Sơn, thuộc vùng Bắc Trung Bộ.",
    "explanation": "Kiến thức nền: nước ta có nhiều di sản thế giới; trong đó Vịnh Hạ Long và Phong Nha - Kẻ Bàng là di sản thiên nhiên.\nVì sao đáp án đúng: Phong Nha - Kẻ Bàng ở tỉnh Quảng Bình, có khối núi đá vôi lớn với địa hình cac-xtơ phát triển điển hình, hàng trăm hang động trong đó có Sơn Đoòng, được xem là một trong những hang động tự nhiên lớn nhất thế giới. Nơi đây đồng thời có hệ sinh thái rừng nhiệt đới đa dạng.\nVì sao các phương án còn lại sai: Vịnh Hạ Long nổi tiếng với hàng nghìn đảo đá vôi trên mặt biển (Quảng Ninh); Tràng An (Ninh Bình) là quần thể thắng cảnh - văn hóa ở đồng bằng sông Hồng; Cần Giờ là khu dự trữ sinh quyển rừng ngập mặn - cả ba đều không có hang Sơn Đoòng.\nMẹo nhớ: Sơn Đoòng - Phong Nha - Quảng Bình."
  },
  {
    "id": "G12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thương mại điện tử",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự phát triển nhanh của thương mại điện tử ở Việt Nam hiện nay gắn liền với điều kiện nào?",
    "options": [
      "Người dân bỏ hẳn tiền mặt, siêu thị và chợ truyền thống",
      "Internet, điện thoại thông minh phổ biến, thanh toán số và logistics phát triển",
      "Nhà nước cấm các cửa hàng bán lẻ truyền thống hoạt động",
      "Thu nhập bình quân vượt xa các nước phát triển nên chi tiêu rất mạnh"
    ],
    "correctIndex": 1,
    "hint": "Hạ tầng số, thanh toán không dùng tiền mặt và logistics.",
    "explanation": "Kiến thức nền: thương mại điện tử là mua bán hàng hóa, dịch vụ qua Internet; cần đủ ba điều kiện: người dùng có thiết bị và Internet, phương thức thanh toán thuận tiện, hệ thống giao nhận.\nVì sao đáp án đúng: nước ta có dân số đông, nhiều người trẻ dùng điện thoại thông minh và mạng xã hội; thanh toán qua ví điện tử, mã QR, thẻ ngân hàng phổ biến; mạng lưới chuyển phát nhanh và logistics phủ rộng nên thương mại điện tử tăng trưởng nhanh.\nVì sao các ý còn lại sai: tiền mặt, siêu thị, chợ truyền thống vẫn tồn tại song song; không có quy định cấm bán lẻ truyền thống; thu nhập bình quân của nước ta còn thấp hơn các nước phát triển, động lực chính là hạ tầng số chứ không phải thu nhập vượt trội.\nMẹo nhớ: thương mại điện tử = Internet + thanh toán số + giao hàng."
  },
  {
    "id": "G12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thị trường xuất nhập khẩu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thị trường xuất khẩu lớn nhất và thị trường nhập khẩu lớn nhất của Việt Nam hiện nay lần lượt là:",
    "options": [
      "Nhật Bản và Hoa Kỳ",
      "Trung Quốc và Hàn Quốc",
      "Liên minh châu Âu và Nhật Bản",
      "Hoa Kỳ và Trung Quốc"
    ],
    "correctIndex": 3,
    "hint": "Xuất khẩu nhiều nhất sang nền kinh tế tiêu dùng lớn nhất thế giới; nhập khẩu nhiều nhất từ nước láng giềng phía Bắc.",
    "explanation": "Kiến thức nền: nước ta mở rộng và đa dạng hóa thị trường nhờ hội nhập kinh tế quốc tế và nhiều hiệp định thương mại tự do. Các thị trường chính gồm Hoa Kỳ, Trung Quốc, EU, ASEAN, Nhật Bản, Hàn Quốc.\nVì sao đáp án đúng: Hoa Kỳ là thị trường xuất khẩu lớn nhất (hàng dệt may, điện tử, giày dép, đồ gỗ, thủy sản), còn Trung Quốc là thị trường nhập khẩu lớn nhất do nước ta nhập nhiều máy móc, linh kiện, nguyên liệu từ đây (cũng là thị trường xuất khẩu lớn thứ hai).\nVì sao các cặp còn lại sai: Hàn Quốc và Nhật Bản là các đối tác lớn nhưng đứng sau Hoa Kỳ và Trung Quốc về quy mô; EU là thị trường xuất khẩu quan trọng nhưng không phải lớn nhất và không phải nguồn nhập khẩu lớn nhất.\nMẹo nhớ: bán nhiều nhất cho Mỹ, mua nhiều nhất từ Trung Quốc."
  },
  {
    "id": "G12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phát triển du lịch bền vững",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Du lịch Việt Nam đang chú trọng phát triển loại hình nào để vừa tăng doanh thu vừa bảo vệ tài nguyên?",
    "options": [
      "Du lịch đại trà giá rẻ, ưu tiên tăng nhanh lượng khách mỗi năm",
      "Du lịch mạo hiểm quy mô lớn, mở đường xuyên các vườn quốc gia",
      "Du lịch bền vững, sinh thái, cộng đồng và văn hóa chất lượng cao",
      "Du lịch nghỉ dưỡng bê tông hóa ven biển để tăng nhanh doanh thu"
    ],
    "correctIndex": 2,
    "hint": "Phát triển du lịch xanh gắn với bảo tồn thiên nhiên và bản sắc văn hóa.",
    "explanation": "Kiến thức nền: du lịch bền vững là hình thức đáp ứng nhu cầu hiện tại của du khách và địa phương mà không làm suy giảm tài nguyên cho thế hệ sau; phải hài hòa ba mặt kinh tế - xã hội - môi trường.\nVì sao đáp án đúng: du lịch sinh thái ở các vườn quốc gia, khu dự trữ sinh quyển; du lịch cộng đồng ở bản làng dân tộc; du lịch văn hóa chất lượng cao vừa tạo thu nhập, việc làm cho người dân, vừa bảo tồn thiên nhiên và bản sắc văn hóa.\nVì sao các ý còn lại sai: du lịch đại trà giá rẻ gây quá tải, hạ uy tín điểm đến; mở đường xuyên vườn quốc gia chia cắt, phá hệ sinh thái; bê tông hóa ven biển làm suy thoái cảnh quan, tài nguyên - đều đi ngược mục tiêu bền vững.\nMẹo nhớ: du lịch bền vững = kinh tế + xã hội + môi trường."
  },
  {
    "id": "G12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Trung tâm du lịch lớn nhất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hai trung tâm du lịch lớn nhất cả nước, có ý nghĩa quốc gia và là đầu mối phân phối khách đi các vùng, là:",
    "options": [
      "Đà Nẵng và Nha Trang (hai trung tâm biển)",
      "Hà Nội và Hải Phòng (cảng biển phía Bắc)",
      "Huế và Cần Thơ (cố đô và miền sông nước)",
      "Hà Nội và Thành phố Hồ Chí Minh"
    ],
    "correctIndex": 3,
    "hint": "Hai thành phố lớn nhất có sân bay quốc tế đón khách nhiều nhất cả nước.",
    "explanation": "Kiến thức nền: trung tâm du lịch là nơi tập trung tài nguyên, cơ sở lưu trú, dịch vụ, giao thông thuận lợi; được chia thành cấp quốc gia và cấp vùng (khi đọc Atlat trang Du lịch cần phân biệt kí hiệu hai cấp này).\nVì sao đáp án đúng: Hà Nội (đầu mối của miền Bắc) và Thành phố Hồ Chí Minh (đầu mối của miền Nam) có sân bay quốc tế lớn, dân cư đông, cơ sở lưu trú và dịch vụ phát triển, thu hút nhiều khách quốc tế nhất và từ đây phân phối khách đi các vùng lân cận.\nVì sao các cặp còn lại sai: Hải Phòng, Nha Trang, Cần Thơ thường được xếp là trung tâm du lịch cấp vùng; Đà Nẵng và Huế quan trọng ở miền Trung nhưng không phải hai trung tâm lớn nhất cả nước.\nMẹo nhớ: hai thành phố lớn nhất = hai trung tâm du lịch lớn nhất."
  },
  {
    "id": "G12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí địa lí vùng Trung du và miền núi Bắc Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trung du và miền núi Bắc Bộ có vị trí địa lí đặc biệt quan trọng vì:",
    "options": [
      "Giáp cả Trung Quốc, Lào, Campuchia và có bờ biển dài nhất cả nước",
      "Giáp Lào và Campuchia, nhiều cửa khẩu, liền kề Đông Nam Bộ",
      "Giáp Trung Quốc và Lào, nhiều cửa khẩu, liền kề Đồng bằng sông Hồng",
      "Nằm giữa hai đồng bằng lớn, không tiếp giáp quốc gia nào"
    ],
    "correctIndex": 2,
    "hint": "Phía Bắc giáp Trung Quốc, phía Tây giáp Lào, phía Nam giáp đồng bằng đông dân nhất phía Bắc.",
    "explanation": "Kiến thức nền: Trung du và miền núi Bắc Bộ là vùng có diện tích lớn nhất cả nước, gồm Đông Bắc và Tây Bắc, nằm ở phía bắc lãnh thổ.\nVì sao đáp án đúng: vùng có đường biên giới dài với Trung Quốc và Lào, có các cửa khẩu quốc tế và quốc gia như Lào Cai, Hữu Nghị (Lạng Sơn), Tà Lùng (Cao Bằng), Tây Trang (Điện Biên). Vùng liền kề Đồng bằng sông Hồng và Thủ đô Hà Nội - thị trường lớn và cửa ngõ ra biển - nên thuận lợi trao đổi hàng hóa, lao động, kĩ thuật.\nVì sao các ý còn lại sai: vùng không giáp Campuchia (vùng giáp Campuchia là Tây Nguyên, Đông Nam Bộ, Đồng bằng sông Cửu Long) và không liền kề Đông Nam Bộ; không có bờ biển dài nhất cả nước; và có đường biên giới với hai nước láng giềng.\nMẹo nhớ: vùng núi phía Bắc = giáp Trung Quốc, Lào = nhiều cửa khẩu."
  },
  {
    "id": "G12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Thế mạnh tài nguyên của vùng Trung du và miền núi Bắc Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế mạnh nổi bật hàng đầu về tài nguyên thiên nhiên của Trung du và miền núi Bắc Bộ là:",
    "options": [
      "Khoáng sản phong phú và trữ năng thủy điện lớn nhất cả nước",
      "Đất phù sa màu mỡ và nguồn nước tưới dồi dào bậc nhất cả nước",
      "Khí hậu cận xích đạo nóng ẩm quanh năm, hợp cây nhiệt đới",
      "Ngư trường rộng lớn với trữ lượng hải sản dồi dào nhất"
    ],
    "correctIndex": 0,
    "hint": "Than, sắt, đồng, a-pa-tít, đá vôi và hệ thống sông Hồng - sông Đà.",
    "explanation": "Kiến thức nền: địa hình đồi núi, cấu trúc địa chất phức tạp và sông có độ dốc lớn tạo cho vùng hai thế mạnh nổi bật là khoáng sản và thủy điện.\nVì sao đáp án đúng: vùng giàu khoáng sản bậc nhất cả nước (a-pa-tít, sắt, đồng, thiếc, chì - kẽm, đá vôi...), đồng thời có hệ thống sông Hồng (gồm sông Đà, sông Lô, sông Chảy) chiếm khoảng hơn 1/3 trữ năng thủy điện cả nước, đứng đầu các vùng.\nVì sao các ý còn lại sai: đất phù sa màu mỡ, nước tưới dồi dào là thế mạnh của đồng bằng (sông Hồng, sông Cửu Long); vùng là miền núi nên không có ngư trường; khí hậu là nhiệt đới ẩm gió mùa có mùa đông lạnh, không phải cận xích đạo.\nMẹo nhớ: núi + sông dốc = khoáng sản + thủy điện."
  },
  {
    "id": "G12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Cây công nghiệp chủ lực của vùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Loại cây công nghiệp lâu năm nào là thế mạnh đặc trưng nhất của Trung du và miền núi Bắc Bộ?",
    "options": [
      "Hồ tiêu (ưa khí hậu nóng ẩm, ít rét)",
      "Cà phê vối (trồng trên đất ba-dan nóng ẩm)",
      "Chè (cùng dược liệu, cây ăn quả cận nhiệt)",
      "Cao su (trồng trên đất xám, đất đỏ ba-dan)"
    ],
    "correctIndex": 2,
    "hint": "Nổi tiếng với chè Thái Nguyên, chè Shan tuyết Hà Giang, Mộc Châu.",
    "explanation": "Kiến thức nền: mỗi vùng có cây công nghiệp đặc trưng hợp với khí hậu: cây cận nhiệt (chè) ở miền núi phía Bắc; cà phê, cao su, hồ tiêu ở Tây Nguyên và Đông Nam Bộ.\nVì sao đáp án đúng: Trung du và miền núi Bắc Bộ có khí hậu nhiệt đới có mùa đông lạnh, nhiều vùng cao mát mẻ, đất feralit trên đá phiến, đá vôi nên rất thích hợp cho chè. Vùng đứng đầu cả nước về diện tích và sản lượng chè (Thái Nguyên, Phú Thọ, Hà Giang, Yên Bái, Sơn La). Kết hợp thêm cây dược liệu, cây ăn quả cận nhiệt.\nVì sao các cây còn lại sai: cao su, cà phê vối, hồ tiêu ưa nóng ẩm, không chịu được rét, nên trồng nhiều ở Đông Nam Bộ và Tây Nguyên.\nMẹo nhớ: lạnh, núi = chè; nóng ẩm, đất đỏ ba-dan = cà phê, cao su."
  },
  {
    "id": "G12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chăn nuôi ở Trung du và miền núi Bắc Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong chăn nuôi, Trung du và miền núi Bắc Bộ có thế mạnh nổi bật nhất về:",
    "options": [
      "Gia súc lớn (trâu, bò thịt, bò sữa) trên đồng cỏ cao nguyên",
      "Cá tra, cá ba sa nuôi bè, nuôi ao công nghiệp",
      "Vịt chạy đồng quy mô lớn trên ruộng sau thu hoạch tại nhiều khu vực khác nhau",
      "Tôm hùm, cá song nuôi lồng bè ở vịnh kín gió"
    ],
    "correctIndex": 0,
    "hint": "Nhiều đồng cỏ ở Mộc Châu (Sơn La), Cao Bằng, Lạng Sơn.",
    "explanation": "Kiến thức nền: chăn nuôi phụ thuộc nguồn thức ăn; vùng núi, cao nguyên có đồng cỏ tự nhiên rộng thì thuận lợi cho gia súc ăn cỏ.\nVì sao đáp án đúng: vùng có nhiều đồng cỏ trên các cao nguyên như Mộc Châu (Sơn La), đồng cỏ ở Cao Bằng, Lạng Sơn; khí hậu mát thích hợp bò sữa, trâu, bò thịt. Vùng có đàn trâu lớn nhất cả nước (khoảng một nửa đàn trâu), bò sữa phát triển ở Mộc Châu.\nVì sao các ý còn lại sai: vịt chạy đồng gắn với đồng bằng có ruộng lúa (Đồng bằng sông Cửu Long, Đồng bằng sông Hồng); cá tra, cá ba sa nuôi ở Đồng bằng sông Cửu Long; tôm hùm, cá song nuôi lồng ven biển (Duyên hải Nam Trung Bộ). Vùng núi phía Bắc không có điều kiện nuôi các loại này.\nMẹo nhớ: đồng cỏ cao nguyên = trâu, bò, bò sữa."
  },
  {
    "id": "G12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Khoáng sản của vùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Các mỏ khoáng sản tiêu biểu ở Trung du và miền núi Bắc Bộ gồm:",
    "options": [
      "Dầu mỏ (Bạch Hổ), khí tự nhiên (Nam Côn Sơn), than bùn (U Minh)",
      "Muối biển (Cà Ná), cát trắng (Vân Hải), đá ốp lát (Thanh Hóa)",
      "A-pa-tít (Lào Cai), sắt (Yên Bái), đồng (Lào Cai), thiếc (Cao Bằng)",
      "Bô-xít (Đắk Nông), ti-tan (Bình Thuận), đá quý (Quỳ Hợp)"
    ],
    "correctIndex": 2,
    "hint": "Tìm nhóm gồm nhiều khoáng sản kim loại và phi kim loại ở vùng núi phía Bắc.",
    "explanation": "Kiến thức nền: vùng núi phía Bắc là nơi có cấu trúc địa chất phức tạp, có nhiều mỏ khoáng sản kim loại (sắt, đồng, thiếc, chì - kẽm) và phi kim loại (a-pa-tít, đá vôi).\nVì sao đáp án đúng: a-pa-tít ở Lào Cai (nguyên liệu làm phân lân, hóa chất); sắt ở Yên Bái, Thái Nguyên; đồng ở Lào Cai (Sin Quyền); thiếc ở Cao Bằng (Tĩnh Túc); chì - kẽm ở Bắc Kạn. Đây là nguồn nguyên liệu cho luyện kim, hóa chất, phân bón.\nVì sao các nhóm còn lại sai: dầu mỏ, khí tự nhiên nằm ở thềm lục địa phía Nam, than bùn ở U Minh; bô-xít lớn nhất ở Tây Nguyên, ti-tan ở ven biển Bình Thuận; muối biển, cát trắng, đá ốp lát là khoáng sản ven biển hoặc trung du miền Trung - đều nằm ngoài vùng này.\nMẹo nhớ: Lào Cai = a-pa-tít, đồng; Thái Nguyên = sắt; Cao Bằng = thiếc."
  },
  {
    "id": "G12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Thủy điện trên sông Đà",
    "category": "application",
    "difficulty": "medium",
    "question": "Bậc thang thủy điện lớn nhất trên sông Đà thuộc vùng này gồm các nhà máy:",
    "options": [
      "Lai Châu – Sơn La – Hòa Bình",
      "Trị An – Thác Mơ – Cần Đơn (Đông Nam Bộ)",
      "Đa Nhim – Hàm Thuận – Đại Ninh (Lâm Đồng)",
      "Yaly – Sê San 3 – Plei Krông (Tây Nguyên)"
    ],
    "correctIndex": 0,
    "hint": "Ba công trình thủy điện lớn nằm nối tiếp trên sông Đà, thuộc Tây Bắc.",
    "explanation": "Kiến thức nền: sông Đà là phụ lưu lớn của sông Hồng, chảy qua Tây Bắc, có độ dốc lớn, lưu lượng dồi dào nên rất giàu thủy năng.\nVì sao đáp án đúng: trên sông Đà có các nhà máy thủy điện Lai Châu (1.200 MW), Sơn La (2.400 MW), Hòa Bình (1.920 MW) hợp thành bậc thang thủy điện lớn nhất cả nước. Sơn La là nhà máy có công suất lớn nhất Đông Nam Á ở thời điểm xây dựng.\nVì sao các nhóm còn lại sai: Yaly, Sê San 3, Plei Krông ở Tây Nguyên (sông Sê San, Srê Pốk); Trị An, Thác Mơ, Cần Đơn ở Đông Nam Bộ (sông Đồng Nai, sông Bé); Đa Nhim, Hàm Thuận, Đại Ninh ở Lâm Đồng - Bình Thuận (hệ thống sông Đồng Nai, sông La Ngà).\nMẹo nhớ: sông Đà có ba nhà máy: Lai Châu, Sơn La, Hòa Bình (trên - giữa - dưới)."
  },
  {
    "id": "G12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Khó khăn tự nhiên của vùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khó khăn lớn nhất về tự nhiên hạn chế việc phát triển nông nghiệp và giao thông ở Trung du và miền núi Bắc Bộ là:",
    "options": [
      "Cát bay, cát chảy lấn đồng ruộng, hạn hán kéo dài quanh năm",
      "Bão mạnh đổ bộ quanh năm, ngập úng ven biển kéo dài",
      "Đất phèn, đất mặn chiếm diện tích lớn, thiếu nước ngọt mùa khô",
      "Địa hình chia cắt mạnh, rét đậm, rét hại, sương muối, lũ quét"
    ],
    "correctIndex": 3,
    "hint": "Mùa đông ở vùng núi cao thường xuyên có băng giá, sương muối.",
    "explanation": "Kiến thức nền: thế mạnh và hạn chế của tự nhiên thường gắn với địa hình và khí hậu.\nVì sao đáp án đúng: địa hình chia cắt mạnh, độ dốc lớn làm khó xây dựng đường giao thông, giá thành cao, dân cư phân tán; thời tiết rét đậm, rét hại, sương muối ảnh hưởng đến cây trồng, vật nuôi; mùa mưa dễ xảy ra lũ quét, sạt lở đất.\nVì sao các ý còn lại sai: đất phèn, đất mặn và thiếu nước ngọt mùa khô là khó khăn của Đồng bằng sông Cửu Long; bão mạnh và ngập úng ven biển là khó khăn của vùng ven biển miền Trung; cát bay, cát chảy là vấn đề ven biển Bắc Trung Bộ, Nam Trung Bộ.\nMẹo nhớ: núi cao + rét = khó giao thông, khó trồng trọt, chăn nuôi."
  },
  {
    "id": "G12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ý nghĩa của phát triển thủy điện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lớn nhất của việc phát triển thủy điện ở Trung du và miền núi Bắc Bộ là:",
    "options": [
      "Làm giảm nước sông mùa lũ nên Đồng bằng sông Hồng thiếu nước tưới",
      "Cung cấp điện cho cả nước, điều tiết lũ cho đồng bằng, cấp nước mùa cạn",
      "Chỉ phục vụ điện sinh hoạt cho địa phương, không tác động đến hạ du",
      "Thay thế hoàn toàn nhiệt điện nên sản lượng than khai thác giảm mạnh"
    ],
    "correctIndex": 1,
    "hint": "Hồ Hòa Bình và Sơn La còn cắt lũ rất hiệu quả cho Đồng bằng sông Hồng.",
    "explanation": "Kiến thức nền: thủy điện là nguồn năng lượng tái tạo, giá thành thấp, có tác dụng tổng hợp (điện, chống lũ, nước tưới, giao thông thủy, du lịch, nuôi cá).\nVì sao đáp án đúng: các nhà máy thủy điện lớn trên sông Đà cung cấp sản lượng điện lớn cho lưới điện quốc gia (đặc biệt là miền Bắc), thúc đẩy công nghiệp; hồ chứa điều tiết lũ mùa mưa cho Đồng bằng sông Hồng, tăng nước mùa khô để tưới và đẩy mặn; phát triển nuôi trồng thủy sản và du lịch.\nVì sao các ý còn lại sai: thủy điện cấp điện cho cả nước chứ không chỉ địa phương; hồ chứa giữ nước mùa lũ và xả bổ sung mùa cạn nên hạ du ít thiếu nước hơn; thủy điện không thể thay thế hoàn toàn nhiệt điện vì phụ thuộc mùa nước.\nMẹo nhớ: thủy điện = điện + cắt lũ + cấp nước."
  },
  {
    "id": "G12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Cây ăn quả cận nhiệt và ôn đới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các tỉnh vùng cao ở đây còn trồng được cây ăn quả cận nhiệt, ôn đới (mận, đào, lê) và cây dược liệu nhờ:",
    "options": [
      "Khí hậu nhiệt đới có mùa đông lạnh và phân hóa theo độ cao",
      "Đất phù sa màu mỡ ven biển, nhiệt độ ôn hòa quanh năm",
      "Gió Tây khô nóng làm nhiệt độ mùa đông luôn ở mức ấm",
      "Nằm gần xích đạo, nền nhiệt cao quanh năm và mưa ít"
    ],
    "correctIndex": 0,
    "hint": "Sa Pa, Bắc Hà, Mộc Châu, Lạng Sơn có nền nhiệt thấp vào mùa đông.",
    "explanation": "Kiến thức nền: nhiệt độ giảm theo độ cao (khoảng 0,6°C trên 100 m); miền núi phía Bắc lại chịu ảnh hưởng của gió mùa Đông Bắc nên có mùa đông lạnh.\nVì sao đáp án đúng: ở các vùng núi cao như Sa Pa, Bắc Hà, Mộc Châu, nền nhiệt thấp, mùa đông lạnh tạo điều kiện trồng cây cận nhiệt và ôn đới (mận, đào, lê, su su) và cây dược liệu (tam thất, đương quy, thảo quả...). Đây là lợi thế để đa dạng hóa nông nghiệp hàng hóa.\nVì sao các ý còn lại sai: vùng này xa xích đạo hơn các vùng phía Nam và có mùa đông lạnh, mưa khá lớn; đất phù sa ven biển là đặc điểm của đồng bằng; gió Tây khô nóng (gió Lào) chủ yếu ảnh hưởng vào mùa hạ ở Bắc Trung Bộ, không làm ấm mùa đông ở vùng núi phía Bắc.\nMẹo nhớ: núi cao + mùa đông lạnh = cây ôn đới, dược liệu."
  },
  {
    "id": "G12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Giải pháp phát triển bền vững",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để phát triển bền vững kinh tế – xã hội ở Trung du và miền núi Bắc Bộ, giải pháp hàng đầu hiện nay là:",
    "options": [
      "Chuyển hết đất rừng sang trồng lúa để bảo đảm lương thực",
      "Nâng cấp giao thông, bảo vệ rừng đầu nguồn, nâng chất lượng lao động",
      "Mở rộng khai thác khoáng sản, bán thô để tăng nhanh nguồn thu",
      "Di dân toàn bộ xuống đồng bằng để giảm áp lực cho vùng núi"
    ],
    "correctIndex": 1,
    "hint": "Khơi thông điểm nghẽn hạ tầng giao thông và giữ vững môi trường sinh thái.",
    "explanation": "Kiến thức nền: phát triển bền vững cần kết hợp tăng trưởng kinh tế, tiến bộ xã hội và bảo vệ môi trường; với vùng núi, điểm nghẽn là giao thông kém, trình độ lao động thấp, rừng đầu nguồn suy giảm.\nVì sao đáp án đúng: nâng cấp giao thông (cao tốc Nội Bài - Lào Cai, Bắc Giang - Lạng Sơn) rút ngắn khoảng cách với đồng bằng, thúc đẩy thương mại, du lịch, thu hút đầu tư; bảo vệ rừng đầu nguồn giữ nước, hạn chế lũ quét, bảo vệ thủy điện; nâng cao dân trí, đào tạo nghề để có lao động chất lượng.\nVì sao các ý còn lại sai: khai thác khoáng sản bán thô làm lãng phí tài nguyên, ô nhiễm môi trường, không bền vững; di dân toàn bộ là phi thực tế, bỏ trống vùng biên giới; phá rừng trồng lúa gây xói mòn, lũ quét, mất rừng đầu nguồn.\nMẹo nhớ: bền vững = hạ tầng + rừng + con người."
  },
  {
    "id": "G12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thế mạnh dân cư - lao động của Đồng bằng sông Hồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế mạnh nổi bật hàng đầu về dân cư – lao động của Đồng bằng sông Hồng là:",
    "options": [
      "Lao động chủ yếu là dân tộc ít người, tập trung ở vùng núi cao",
      "Lao động nhập cư chiếm đa số, mật độ dân số thấp hơn Đông Nam Bộ và ít đô thị lớn",
      "Lao động thưa thớt, mật độ dân số thấp nhất cả nước, ít cơ sở đào tạo",
      "Lao động dồi dào, mật độ dân số cao nhất cả nước, nhiều trường đại học"
    ],
    "correctIndex": 3,
    "hint": "Tập trung nhiều trường đại học, viện nghiên cứu hàng đầu tại Hà Nội và Hải Phòng.",
    "explanation": "Kiến thức nền: Đồng bằng sông Hồng là vùng có mật độ dân số cao nhất cả nước (trên 1.000 người/km²), nơi có Thủ đô Hà Nội và nhiều đô thị lớn.\nVì sao đáp án đúng: dân cư đông tạo nguồn lao động dồi dào và thị trường tiêu thụ tại chỗ lớn; người dân có truyền thống thâm canh lúa nước và nhiều nghề thủ công; Hà Nội, Hải Phòng tập trung nhiều trường đại học, viện nghiên cứu, bệnh viện hàng đầu nên chất lượng nhân lực cao.\nVì sao các ý còn lại sai: vùng đông dân nhất chứ không thưa thớt, thấp nhất là các vùng núi như Tây Bắc, Tây Nguyên; dân tộc Kinh chiếm đa số ở đồng bằng, dân tộc ít người tập trung ở miền núi; mật độ dân số của Đồng bằng sông Hồng cao hơn cả Đông Nam Bộ.\nMẹo nhớ: Đồng bằng sông Hồng = đông dân nhất + chất xám tập trung."
  },
  {
    "id": "G12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Hạn chế của Đồng bằng sông Hồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hạn chế lớn nhất trong phát triển kinh tế – xã hội của Đồng bằng sông Hồng là:",
    "options": [
      "Giao thông kém phát triển, không có cảng biển và sân bay quốc tế",
      "Khí hậu khô hạn kéo dài, thiếu nước ngọt quanh năm",
      "Thiếu lao động, giá nhân công cao nhất cả nước, ít thị trường tiêu thụ",
      "Dân số đông, đất canh tác bình quân thấp, khoáng sản tại chỗ ít"
    ],
    "correctIndex": 3,
    "hint": "Hai chữ khóa là đất chật và người đông; ngoài ra thiếu nguyên liệu cho công nghiệp nặng.",
    "explanation": "Kiến thức nền: thế mạnh về dân cư cũng kéo theo thách thức khi quỹ đất không tăng thêm được.\nVì sao đáp án đúng: dân số đông nhưng diện tích đồng bằng có hạn nên đất nông nghiệp bình quân đầu người thuộc loại thấp nhất cả nước, gây sức ép lớn về việc làm, nhà ở, giao thông, môi trường đô thị. Vùng ít khoáng sản (chủ yếu là sét, đá vôi, than nâu, khí đốt nhỏ), phải nhập nguyên liệu cho công nghiệp nặng.\nVì sao các ý còn lại sai: vùng thừa lao động chứ không thiếu, thị trường tiêu thụ rộng; mạng lưới giao thông dày đặc nhất cả nước, có cảng Hải Phòng, sân bay Nội Bài; vùng có mưa nhiều, nguồn nước sông dồi dào, không khô hạn.\nMẹo nhớ: đồng bằng đông dân = thiếu việc làm, thiếu đất, thiếu tài nguyên."
  },
  {
    "id": "G12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chuyển dịch cơ cấu kinh tế theo ngành ở Đồng bằng sông Hồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ cấu kinh tế theo ngành ở Đồng bằng sông Hồng đang chuyển dịch theo hướng:",
    "options": [
      "Giữ nguyên cơ cấu, nông nghiệp vẫn chiếm trên 50% GRDP",
      "Giảm tỉ trọng nông – lâm – thủy sản; tăng công nghiệp – xây dựng và dịch vụ",
      "Giữ nguyên cơ cấu, nông nghiệp vẫn chiếm trên 50% GRDP và chưa có khu công nghiệp lớn",
      "Giảm tỉ trọng công nghiệp – xây dựng; tăng mạnh nông – lâm – thủy sản"
    ],
    "correctIndex": 1,
    "hint": "Công nghiệp công nghệ cao và dịch vụ chất lượng cao dẫn dắt tăng trưởng.",
    "explanation": "Kiến thức nền: chuyển dịch cơ cấu kinh tế theo ngành là giảm tỉ trọng khu vực I, tăng tỉ trọng khu vực II và III, đúng xu hướng công nghiệp hóa, hiện đại hóa.\nVì sao đáp án đúng: Đồng bằng sông Hồng có vị trí thuận lợi, nhiều đô thị lớn, thu hút mạnh đầu tư nên công nghiệp - xây dựng và dịch vụ đã chiếm tỉ trọng rất lớn (hơn 90% GRDP), nông - lâm - thủy sản chỉ còn khoảng vài phần trăm. Trong công nghiệp tăng ngành điện tử, cơ khí, chế biến, chế tạo; trong dịch vụ tăng tài chính, logistics, du lịch.\nVì sao các ý còn lại sai: công nghiệp, dịch vụ tăng chứ không giảm; vùng đã thay đổi cơ cấu rõ rệt, nông nghiệp chỉ chiếm tỉ trọng rất nhỏ trong GRDP chứ không thể trên 50%; an ninh lương thực vẫn được bảo đảm nhờ tăng năng suất, không cần tăng tỉ trọng nông nghiệp.\nMẹo nhớ: kinh tế càng phát triển, khu vực I giảm, khu vực II và III tăng."
  },
  {
    "id": "G12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Vụ đông ở Đồng bằng sông Hồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nông nghiệp ở Đồng bằng sông Hồng, vụ đông trở thành vụ sản xuất quan trọng nhờ:",
    "options": [
      "Đất chỉ canh tác được vào mùa đông do ngập lụt các mùa còn lại, nên chỉ trồng một vụ",
      "Mùa đông lạnh, thích hợp rau màu ưa lạnh (khoai tây, su hào, ngô đông)",
      "Mùa đông ấm, nhiệt độ cao quanh năm, trồng được cây nhiệt đới",
      "Mùa đông mưa nhiều nhất năm, nước tưới dồi dào cho lúa nước"
    ],
    "correctIndex": 1,
    "hint": "Tận dụng lợi thế mùa đông lạnh do gió mùa Đông Bắc mang lại.",
    "explanation": "Kiến thức nền: Đồng bằng sông Hồng nằm ở phía Bắc, chịu ảnh hưởng mạnh của gió mùa Đông Bắc nên có mùa đông lạnh 2 - 3 tháng, nền nhiệt thấp tạo lợi thế cho cây ưa lạnh.\nVì sao đáp án đúng: vụ đông trồng ngô đông, khoai tây, su hào, bắp cải, cà rốt, đậu tương... cho giá trị cao, tận dụng đất sau vụ lúa mùa, tăng hệ số sử dụng đất và giải quyết việc làm nông nhàn; đồng thời tạo sản phẩm xuất khẩu và cung cấp rau cho các đô thị lớn.\nVì sao các ý còn lại sai: mùa đông là mùa ít mưa (chỉ có mưa phùn), không phải mùa mưa nhiều nhất; mùa đông ở miền Bắc lạnh chứ không ấm quanh năm; đất canh tác được cả các mùa khác nhờ hệ thống đê điều, thủy lợi.\nMẹo nhớ: lạnh = rau màu ôn đới; vụ đông là ‘vụ thứ ba’ của đồng bằng phía Bắc."
  },
  {
    "id": "G12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Công nghiệp thu hút FDI ở Đồng bằng sông Hồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Các ngành công nghiệp trọng điểm đang thu hút vốn FDI rất lớn ở Đồng bằng sông Hồng (Bắc Ninh, Hải Phòng, Hà Nội, Hải Dương...) là:",
    "options": [
      "Điện tử, máy vi tính, lắp ráp ô tô – xe máy, cơ khí chế tạo",
      "Sản xuất alumin, khai thác bô-xít và luyện nhôm",
      "Khai thác dầu khí, lọc hóa dầu và nhiệt điện khí ngoài khơi",
      "Chế biến cao su, cà phê, hồ tiêu và gỗ xuất khẩu"
    ],
    "correctIndex": 0,
    "hint": "Sự hiện diện của Samsung (Bắc Ninh), LG (Hải Phòng), Honda, Toyota...",
    "explanation": "Kiến thức nền: các ngành công nghiệp thu hút FDI cần lao động có tay nghề, hạ tầng tốt, gần cảng và thị trường; đó là lợi thế của Đồng bằng sông Hồng.\nVì sao đáp án đúng: vùng có nguồn lao động dồi dào, trình độ khá, hạ tầng giao thông và cảng Hải Phòng thuận lợi, gần thủ đô và thị trường lớn nên thu hút các tập đoàn như Samsung, LG, Canon, Honda, Toyota. Sản phẩm điện tử, máy vi tính, ô tô, xe máy, cơ khí là mũi nhọn công nghiệp của vùng.\nVì sao các ngành còn lại sai: khai thác dầu khí, lọc hóa dầu gắn với thềm lục địa phía Nam và Duyên hải miền Trung; chế biến cao su, cà phê, hồ tiêu gắn với Đông Nam Bộ, Tây Nguyên; alumin gắn với bô-xít ở Tây Nguyên.\nMẹo nhớ: Bắc Ninh = Samsung, Hải Phòng = LG, Vĩnh Phúc = Honda, Toyota."
  },
  {
    "id": "G12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tam giác tăng trưởng kinh tế phía Bắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Tam giác tăng trưởng kinh tế ở phía Bắc gồm ba cực là:",
    "options": [
      "Hà Nội – Bắc Ninh – Thái Nguyên",
      "Hà Nội – Hải Phòng – Nam Định",
      "Hà Nội – Hải Phòng – Quảng Ninh",
      "Hải Phòng – Quảng Ninh – Lạng Sơn"
    ],
    "correctIndex": 2,
    "hint": "Kết nối Thủ đô với một cảng biển cửa ngõ và một tỉnh ven vịnh có nhiều than, du lịch.",
    "explanation": "Kiến thức nền: tam giác tăng trưởng là ba cực kinh tế có quan hệ chặt chẽ, tạo động lực phát triển chung cho cả Vùng kinh tế trọng điểm Bắc Bộ.\nVì sao đáp án đúng: Hà Nội là trung tâm chính trị - kinh tế - khoa học lớn nhất phía Bắc; Hải Phòng có cảng biển cửa ngõ ra biển, công nghiệp, logistics; Quảng Ninh có cảng nước sâu, du lịch vịnh Hạ Long, công nghiệp khai thác than. Các tuyến cao tốc, quốc lộ 5, đường sắt, cảng nối chặt ba cực này.\nVì sao các bộ ba còn lại sai: Nam Định, Lạng Sơn, Bắc Ninh, Thái Nguyên là các tỉnh quan trọng của vùng và lân cận nhưng không phải ba cực chủ chốt; thiếu hẳn cực cảng biển - du lịch Quảng Ninh hoặc cực Thủ đô.\nMẹo nhớ: Thủ đô - cảng - vịnh = Hà Nội - Hải Phòng - Quảng Ninh."
  },
  {
    "id": "G12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Năng suất lúa Đồng bằng sông Hồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Năng suất lúa của Đồng bằng sông Hồng thuộc loại cao so với cả nước chủ yếu nhờ:",
    "options": [
      "Thâm canh cao, thủy lợi hoàn chỉnh, đất phù sa màu mỡ, giống tốt",
      "Khí hậu nóng ẩm quanh năm, không có mùa đông, ít bão và lũ nên cây lúa sinh trưởng tốt",
      "Diện tích đất trồng lúa lớn nhất cả nước nên năng suất cao nhất",
      "Đất đai rộng lớn cho phép canh tác quảng canh, ít tốn lao động"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt ‘năng suất’ (tạ/ha) với ‘sản lượng’ (tấn).",
    "explanation": "Kiến thức nền: năng suất = sản lượng / diện tích (tạ/ha), phụ thuộc kĩ thuật, giống, thủy lợi, đất; còn sản lượng phụ thuộc cả diện tích.\nVì sao đáp án đúng: đồng bằng có truyền thống thâm canh lâu đời, mật độ lao động cao, hệ thống đê điều - thủy lợi hoàn chỉnh, đất phù sa sông Hồng, sông Thái Bình màu mỡ, áp dụng giống mới. Vì vậy năng suất lúa vào loại cao mặc dù diện tích nhỏ hơn Đồng bằng sông Cửu Long.\nVì sao các ý còn lại sai: diện tích và sản lượng lúa lớn nhất cả nước thuộc Đồng bằng sông Cửu Long; vùng có mùa đông lạnh và chịu nhiều bão; đất chật người đông nên phải thâm canh chứ không quảng canh.\nMẹo nhớ: ĐBSH = năng suất (thâm canh); ĐBSCL = sản lượng (diện tích lớn)."
  },
  {
    "id": "G12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Định hướng phát triển công nghiệp và dịch vụ ở Đồng bằng sông Hồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong nội bộ ngành công nghiệp và dịch vụ ở Đồng bằng sông Hồng, định hướng phát triển hiện nay là:",
    "options": [
      "Thu hẹp thương mại, tài chính, du lịch; quay về thủ công nghiệp nhỏ lẻ, hộ gia đình",
      "Chuyển toàn bộ lao động về trồng lúa để bảo đảm lương thực",
      "Tập trung khai thác cát, đá và than nâu để xuất khẩu thô",
      "Công nghệ cao (Hòa Lạc), logistics cảng Lạch Huyện, du lịch văn hóa – di sản"
    ],
    "correctIndex": 3,
    "hint": "Phát huy thế mạnh chất xám và cửa ngõ cảng biển phía Bắc.",
    "explanation": "Kiến thức nền: chuyển dịch cơ cấu trong nội bộ ngành theo hướng hiện đại hóa, nâng cao giá trị gia tăng và phát huy lợi thế so sánh.\nVì sao đáp án đúng: vùng có lao động chất lượng cao nên ưu tiên công nghiệp công nghệ cao (Khu công nghệ cao Hòa Lạc), chế biến, chế tạo; có cảng nước sâu Lạch Huyện (Hải Phòng) nên phát triển logistics, vận tải biển; có nhiều di sản và làng nghề (Hà Nội, Ninh Bình, Hạ Long) nên phát triển du lịch văn hóa - di sản; đồng thời phát triển tài chính - ngân hàng ở Hà Nội.\nVì sao các ý còn lại sai: thương mại, tài chính cần tăng chứ không thu hẹp, thủ công nghiệp nhỏ lẻ không đáp ứng mục tiêu hiện đại; khai thác cát, đá, than nâu để bán thô gây sạt lở, ô nhiễm, giá trị thấp; chuyển lao động về trồng lúa đi ngược xu hướng chuyển dịch cơ cấu.\nMẹo nhớ: Hòa Lạc = công nghệ cao; Lạch Huyện = cảng nước sâu."
  },
  {
    "id": "G12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Vấn đề môi trường ở Đồng bằng sông Hồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vấn đề môi trường nổi cộm cần giải quyết khi chuyển dịch cơ cấu kinh tế ở Đồng bằng sông Hồng là:",
    "options": [
      "Cháy rừng tự nhiên và mất rừng đầu nguồn trên diện rộng, gây lũ quét thường xuyên",
      "Ô nhiễm không khí đô thị, ô nhiễm nước sông Nhuệ – Đáy, sông Cầu, rác làng nghề",
      "Hoang mạc hóa diện rộng và thiếu nước ngọt kéo dài nhiều tháng",
      "Xâm nhập mặn làm mất toàn bộ đất lúa và đất ở của vùng"
    ],
    "correctIndex": 1,
    "hint": "Mật độ dân cư, làng nghề và khu công nghiệp dày đặc.",
    "explanation": "Kiến thức nền: công nghiệp hóa, đô thị hóa nhanh cùng mật độ dân cư cao gây áp lực lớn lên môi trường.\nVì sao đáp án đúng: giao thông, xây dựng và công nghiệp làm không khí ở Hà Nội và các đô thị bị ô nhiễm bụi mịn; nước thải sinh hoạt, công nghiệp, làng nghề xả vào các sông Nhuệ - Đáy, sông Cầu, sông Đuống gây ô nhiễm nặng; rác thải làng nghề, khu công nghiệp khó xử lý.\nVì sao các ý còn lại sai: hoang mạc hóa và thiếu nước kéo dài là vấn đề của vùng khô hạn như Ninh Thuận, Bình Thuận; xâm nhập mặn chủ yếu là vấn đề của Đồng bằng sông Cửu Long, ở Đồng bằng sông Hồng chỉ ảnh hưởng vùng ven biển, không làm mất toàn bộ đất; vùng ít rừng tự nhiên nên cháy rừng, mất rừng đầu nguồn không phải vấn đề chính.\nMẹo nhớ: đông dân + nhiều khu công nghiệp = ô nhiễm khí, nước, rác."
  },
  {
    "id": "G12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tính tất yếu của chuyển dịch cơ cấu kinh tế",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao việc chuyển dịch cơ cấu kinh tế theo hướng tăng tỉ trọng công nghiệp và dịch vụ ở Đồng bằng sông Hồng là tất yếu?",
    "options": [
      "Vùng không trồng được lúa vì đất nhiễm mặn nên buộc phải chuyển sang công nghiệp, dịch vụ",
      "Người dân không còn nhu cầu lương thực nên bỏ nông nghiệp",
      "Giải quyết việc làm, nâng thu nhập trên quỹ đất hạn chế, tận dụng hạ tầng",
      "Vùng thiếu lao động nghiêm trọng nên cần máy móc thay thế"
    ],
    "correctIndex": 2,
    "hint": "Quỹ đất nông nghiệp chật hẹp không thể tạo đủ việc làm và thu nhập cao nếu chỉ dựa vào nông nghiệp.",
    "explanation": "Kiến thức nền: khi dân số đông, đất nông nghiệp bình quân thấp thì nông nghiệp không thể hấp thụ hết lao động; công nghiệp và dịch vụ có giá trị gia tăng cao hơn nên cần được ưu tiên.\nVì sao đáp án đúng: chuyển dịch giúp hấp thụ lao động dư thừa từ nông nghiệp, tăng thu nhập, giảm sức ép lên đất; tận dụng vị trí, hạ tầng, đô thị, lao động chất lượng cao, khoa học - công nghệ của vùng; đồng thời tăng sức cạnh tranh và đóng góp lớn cho kinh tế cả nước.\nVì sao các ý còn lại sai: vùng vẫn là vựa lúa lớn thứ hai cả nước nên không phải do không trồng được lúa; vùng thừa lao động chứ không thiếu; lương thực vẫn là nhu cầu thiết yếu, nông nghiệp vẫn được duy trì nhưng với quy mô, hiệu quả cao hơn.\nMẹo nhớ: đất ít - người đông, nên phải tìm việc làm ngoài ruộng đồng: công nghiệp, dịch vụ."
  },
  {
    "id": "G12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Đặc điểm lãnh thổ Bắc Trung Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bắc Trung Bộ là dải đất kéo dài từ Thanh Hóa đến Huế, có đặc điểm lãnh thổ là:",
    "options": [
      "Rộng ngang nhất cả nước, chủ yếu là đồng bằng châu thổ",
      "Không giáp Lào, phía Tây giáp Campuchia qua dãy Trường Sơn",
      "Hẹp ngang nhất cả nước, các tỉnh đều có núi, đồi, đồng bằng và biển",
      "Không giáp biển, nằm sâu trong nội địa giữa hai dãy núi cao, địa hình hiểm trở"
    ],
    "correctIndex": 2,
    "hint": "Phía Tây giáp Lào, phía Đông giáp Biển Đông.",
    "explanation": "Kiến thức nền: Bắc Trung Bộ là vùng hẹp ngang nhất cả nước (hẹp nhất ở Quảng Bình, chỉ khoảng 50 km), phía Tây có dãy Trường Sơn Bắc, phía Đông là Biển Đông.\nVì sao đáp án đúng: địa hình thấp dần từ Tây sang Đông, các tỉnh đều có khu vực miền núi - gò đồi phía Tây, đồng bằng ven biển và biển phía Đông. Cấu trúc này tạo điều kiện phát triển cơ cấu nông - lâm - ngư nghiệp liên hoàn.\nVì sao các ý còn lại sai: vùng hẹp chứ không rộng, đồng bằng nhỏ hẹp; phía Tây giáp Lào (các cửa khẩu Nậm Cắn, Cầu Treo, Cha Lo, Lao Bảo) chứ không giáp Campuchia; vùng có bờ biển dài ở phía Đông nên không phải nội địa.\nMẹo nhớ: Bắc Trung Bộ = ‘eo đất’ hẹp ngang, từ rừng đến biển."
  },
  {
    "id": "G12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu nông - lâm - ngư nghiệp Bắc Trung Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ý nghĩa của việc hình thành cơ cấu nông – lâm – ngư nghiệp ở Bắc Trung Bộ là:",
    "options": [
      "Chỉ tập trung trồng lúa nước ở đồng bằng, giảm vai trò rừng và biển",
      "Giảm diện tích rừng phòng hộ để mở rộng đất canh tác cây hàng năm",
      "Tách biệt vùng núi với vùng biển để mỗi nơi phát triển độc lập",
      "Liên kết các dải địa hình Tây – Đông, khai thác hợp lí thế mạnh, bảo vệ môi trường"
    ],
    "correctIndex": 3,
    "hint": "Từ Tây sang Đông: rừng núi, gò đồi, đồng bằng, biển.",
    "explanation": "Kiến thức nền: mỗi dải địa hình có thế mạnh riêng. Vùng núi phía Tây phát triển lâm nghiệp; gò đồi trước núi phát triển chăn nuôi gia súc lớn, cây công nghiệp lâu năm; đồng bằng ven biển trồng lúa, cây công nghiệp hàng năm; ven biển và biển phát triển thủy sản, du lịch.\nVì sao đáp án đúng: cơ cấu nông - lâm - ngư nghiệp gắn kết các dải địa hình giúp khai thác hợp lí tài nguyên mỗi nơi, tạo mối liên hệ thị trường - nguyên liệu giữa miền núi và đồng bằng, giảm áp lực lên một vùng và bảo vệ môi trường (rừng đầu nguồn, rừng ven biển).\nVì sao các ý còn lại sai: cơ cấu này nối kết chứ không tách rời; vùng không chỉ trồng lúa mà còn lâm nghiệp, thủy sản là thế mạnh; yêu cầu là tăng chứ không giảm rừng phòng hộ vì rừng chống lũ, chống cát.\nMẹo nhớ: ‘rừng - đồi - ruộng - biển’ là chuỗi liên hoàn."
  },
  {
    "id": "G12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của rừng ở Bắc Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc bảo vệ và phát triển vốn rừng ở Bắc Trung Bộ có ý nghĩa đặc biệt quan trọng vì:",
    "options": [
      "Rừng giúp tăng lượng mưa mùa hạ, khắc phục hoàn toàn hạn hán",
      "Rừng ngăn gió mùa Đông Bắc, làm khí hậu vùng ấm quanh năm",
      "Rừng đầu nguồn hạn chế lũ, sạt lở; rừng ven biển chắn gió bão, ngăn cát",
      "Rừng chỉ cung cấp gỗ, củi vì vùng này không có thiên tai, lũ lụt hay cát bay"
    ],
    "correctIndex": 2,
    "hint": "Lãnh thổ hẹp ngang, sông ngắn dốc và dải cát ven biển dài.",
    "explanation": "Kiến thức nền: ở vùng hẹp ngang, núi sát biển, sông ngắn và dốc nên lũ lên nhanh; ven biển có các dải cát rộng dễ bị cát bay, cát chảy.\nVì sao đáp án đúng: rừng đầu nguồn trên dãy Trường Sơn giữ nước, giảm tốc độ dòng chảy, hạn chế lũ quét, sạt lở, điều hòa nguồn nước cho đồng bằng; rừng phòng hộ ven biển (phi lao...) chắn gió, chắn bão, ngăn cát lấn vào ruộng, làng mạc. Vì vậy rừng là lá chắn sinh thái quan trọng.\nVì sao các ý còn lại sai: rừng không thể chặn được gió mùa Đông Bắc; rừng giúp điều hòa nhưng không thể khắc phục hoàn toàn hạn hán do gió Lào; vùng chịu nhiều thiên tai (bão, lũ, hạn, cát bay) nên rừng có giá trị phòng hộ lớn hơn giá trị gỗ, củi.\nMẹo nhớ: rừng Tây chống lũ, rừng Đông chống cát."
  },
  {
    "id": "G12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Vùng gò đồi trước núi ở Bắc Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng gò đồi trước núi ở Bắc Trung Bộ thuận lợi nhất để phát triển:",
    "options": [
      "Trồng lúa nước 3 vụ trên đất phù sa và nuôi vịt chạy đồng quy mô lớn",
      "Nuôi trồng thủy sản nước mặn và làm muối công nghiệp",
      "Khai thác dầu khí, khoáng sản kim loại quy mô lớn",
      "Chăn nuôi trâu, bò và trồng cây công nghiệp lâu năm, cây ăn quả"
    ],
    "correctIndex": 3,
    "hint": "Có đất feralit và đất đỏ ba-dan (Phủ Quỳ - Nghệ An, Tây Quảng Trị...).",
    "explanation": "Kiến thức nền: vùng gò đồi, đồi trước núi có đất feralit, một số nơi có đất đỏ ba-dan, địa hình thoải, nhiều đồng cỏ, thích hợp cho chăn nuôi và cây công nghiệp lâu năm.\nVì sao đáp án đúng: ở Phủ Quỳ (Nghệ An), Tây Quảng Trị, vùng đồi có thể trồng cà phê, cao su, hồ tiêu, chè, cây ăn quả (cam, bưởi) và chăn nuôi trâu, bò đàn lớn nhờ nhiều đồng cỏ; qua đó tạo hàng hóa và việc làm cho miền núi.\nVì sao các ý còn lại sai: trồng lúa nước 3 vụ, nuôi vịt chạy đồng cần đất phù sa, nước tưới, thuộc đồng bằng; nuôi thủy sản nước mặn, làm muối là thế mạnh ven biển; dầu khí khai thác ở thềm lục địa, khoáng sản kim loại không phải thế mạnh điển hình của dải gò đồi này.\nMẹo nhớ: đồi gò = đất feralit, ba-dan = cây công nghiệp lâu năm + đàn trâu, bò."
  },
  {
    "id": "G12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cây công nghiệp hàng năm ven biển Bắc Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây công nghiệp hàng năm nào rất phát triển trên đất cát pha ven biển Bắc Trung Bộ?",
    "options": [
      "Lạc, mía, thuốc lá",
      "Cà phê, ca cao, dừa (cây lâu năm ưa nóng ẩm)",
      "Cao su, điều, hồ tiêu (cây lâu năm ưa đất ba-dan)",
      "Chè, quế, hồi (cây lâu năm ở vùng núi cao)"
    ],
    "correctIndex": 0,
    "hint": "Cây ưa đất nhẹ, tơi xốp, thoát nước tốt và có chu kì sinh trưởng trong một năm.",
    "explanation": "Kiến thức nền: đất cát pha ở đồng bằng ven biển nghèo dinh dưỡng nhưng tơi xốp, thoát nước tốt, thích hợp cây có củ, quả dưới đất và cây công nghiệp hàng năm.\nVì sao đáp án đúng: lạc (Nghệ An, Hà Tĩnh), mía (Thanh Hóa, Nghệ An), thuốc lá đều là cây công nghiệp hàng năm, hợp đất cát pha, được trồng nhiều ở các đồng bằng ven biển Bắc Trung Bộ.\nVì sao các nhóm còn lại sai: cao su, điều, hồ tiêu, chè, quế, hồi, cà phê, ca cao, dừa đều là cây công nghiệp lâu năm (vòng đời nhiều năm), cần đất feralit hay đất đỏ ba-dan ở vùng đồi núi hoặc khí hậu nóng ẩm, mát lạnh đặc thù, không phải cây hàng năm trên đất cát pha.\nMẹo nhớ: hàng năm = lạc, mía, thuốc lá; lâu năm = chè, cà phê, cao su, điều."
  },
  {
    "id": "G12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Cảng biển và khu kinh tế ven biển Bắc Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ thống cảng biển nước sâu và khu kinh tế ven biển nổi bật đang phát triển mạnh ở Bắc Trung Bộ gồm:",
    "options": [
      "Nghi Sơn (Thanh Hóa), Vũng Áng (Hà Tĩnh), Chân Mây (Huế)",
      "Cái Mép – Thị Vải (Bà Rịa – Vũng Tàu), Sài Gòn, Hiệp Phước (TP. Hồ Chí Minh)",
      "Hải Phòng (Lạch Huyện), Cái Lân, Hòn Gai (Quảng Ninh)",
      "Dung Quất (Quảng Ngãi), Quy Nhơn (Bình Định), Vân Phong"
    ],
    "correctIndex": 0,
    "hint": "Gắn liền với công nghiệp lọc hóa dầu, luyện kim, nhiệt điện và trung chuyển hàng cho Lào.",
    "explanation": "Kiến thức nền: vùng có bờ biển dài, một số vũng vịnh nước sâu, hình thành các khu kinh tế ven biển để phát triển công nghiệp nặng và dịch vụ cảng.\nVì sao đáp án đúng: Nghi Sơn (Thanh Hóa) có lọc hóa dầu, nhiệt điện, xi măng; Vũng Áng (Hà Tĩnh) có luyện kim (Formosa), nhiệt điện, cảng nước sâu; Chân Mây (Huế) là cảng nước sâu, du lịch. Các cảng này còn phục vụ hàng hóa quá cảnh của Lào, Đông Bắc Thái Lan qua các cửa khẩu.\nVì sao các nhóm còn lại sai: Hải Phòng, Cái Lân, Hòn Gai ở phía Bắc (Đồng bằng sông Hồng, Quảng Ninh); Dung Quất, Quy Nhơn, Vân Phong thuộc Duyên hải Nam Trung Bộ; Cái Mép - Thị Vải, Sài Gòn, Hiệp Phước thuộc Đông Nam Bộ.\nMẹo nhớ: Bắc Trung Bộ: Nghi Sơn - Vũng Áng - Chân Mây từ Bắc vào Nam."
  },
  {
    "id": "G12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hành lang kinh tế Đông - Tây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tuyến hành lang kinh tế Đông – Tây qua các cửa khẩu quốc tế (Cầu Treo, Cha Lo, Lao Bảo) nối Bắc Trung Bộ với các nước nào?",
    "options": [
      "In-đô-nê-xi-a, Phi-líp-pin và Bru-nây",
      "Lào, Đông Bắc Thái Lan và Mi-an-ma",
      "Trung Quốc, Mông Cổ và Hàn Quốc",
      "Campuchia, Nam Thái Lan và Ma-lai-xi-a"
    ],
    "correctIndex": 1,
    "hint": "Cửa ngõ ra Biển Đông gần nhất cho các nước tiểu vùng Mê Công không giáp biển như Lào.",
    "explanation": "Kiến thức nền: hành lang kinh tế Đông - Tây nối Mi-an-ma - Thái Lan - Lào - Việt Nam theo hướng Đông - Tây, ra Biển Đông qua các cảng miền Trung.\nVì sao đáp án đúng: các cửa khẩu Cầu Treo (Hà Tĩnh), Cha Lo (Quảng Bình), Lao Bảo (Quảng Trị) theo các quốc lộ 8, 12A, 9 nối với Lào rồi sang Đông Bắc Thái Lan và Mi-an-ma. Nhờ đó Bắc Trung Bộ trở thành cửa ngõ ra biển của Lào và Đông Bắc Thái Lan, thúc đẩy thương mại, vận tải biển, dịch vụ cảng.\nVì sao các nhóm còn lại sai: Campuchia, Nam Thái Lan, Ma-lai-xi-a nằm trên hướng khác (hành lang phía Nam); Trung Quốc, Mông Cổ, Hàn Quốc không đi qua các cửa khẩu giáp Lào; In-đô-nê-xi-a, Phi-líp-pin, Bru-nây là các nước hải đảo, không có đường bộ qua các cửa khẩu này.\nMẹo nhớ: Cầu Treo, Cha Lo, Lao Bảo = cửa khẩu sang Lào."
  },
  {
    "id": "G12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Thiên tai ở Bắc Trung Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khó khăn tự nhiên khắc nghiệt nhất ảnh hưởng đến sản xuất nông nghiệp ở Bắc Trung Bộ là:",
    "options": [
      "Gió Tây khô nóng (gió Lào) mùa hạ; bão, lũ lụt lớn vào thu – đông",
      "Đất phèn, đất mặn rộng lớn và xâm nhập mặn quanh năm",
      "Lượng mưa thấp nhất cả nước, khô hạn kéo dài hầu như quanh năm",
      "Rét đậm, rét hại, tuyết rơi kéo dài ở vùng núi phía Tây"
    ],
    "correctIndex": 0,
    "hint": "Vùng chịu tác động kép của gió Lào khô nóng và bão lũ miền Trung.",
    "explanation": "Kiến thức nền: Bắc Trung Bộ có địa hình hẹp ngang, dãy Trường Sơn Bắc chắn gió, nên khí hậu nhiều biến động và khắc nghiệt.\nVì sao đáp án đúng: mùa hạ chịu hiệu ứng phơn (gió Tây Nam khô nóng, gọi là gió Lào) gây hạn hán, cháy rừng, khô héo cây trồng; thu - đông thường có bão, mưa lớn, lũ lụt, ngập úng. Sông ngắn dốc nên lũ lên nhanh, rút nhanh, gây thiệt hại nặng.\nVì sao các ý còn lại sai: tuyết rơi không xảy ra ở vùng núi này (chỉ rét đậm, rét hại ở vài đợt); đất phèn, đất mặn, xâm nhập mặn là vấn đề của Đồng bằng sông Cửu Long; vùng khô hạn nhất cả nước là Ninh Thuận, Bình Thuận, không phải Bắc Trung Bộ - nơi mưa nhiều vào thu đông.\nMẹo nhớ: hè gió Lào (nóng, hạn), thu - đông bão lũ."
  },
  {
    "id": "G12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Công nghiệp xi măng ở Bắc Trung Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhà máy xi măng lớn (Bỉm Sơn, Nghi Sơn, Hoàng Mai...) phát triển mạnh ở Bắc Trung Bộ dựa trên nguồn nguyên liệu nào?",
    "options": [
      "Quặng bô-xít và quặng sắt vận chuyển từ Tây Nguyên",
      "Đá vôi và đất sét phong phú tại chỗ",
      "Dầu mỏ, khí tự nhiên khai thác ngoài thềm lục địa",
      "Gỗ, tre nứa của rừng tự nhiên phía Tây"
    ],
    "correctIndex": 1,
    "hint": "Thanh Hóa, Nghệ An, Quảng Bình có trữ lượng đá vôi rất lớn.",
    "explanation": "Kiến thức nền: công nghiệp xi măng là ngành gắn với nguồn nguyên liệu (đá vôi, đất sét, phụ gia) nên thường đặt gần mỏ để giảm chi phí vận chuyển.\nVì sao đáp án đúng: Bắc Trung Bộ có các núi đá vôi lớn ở Thanh Hóa, Nghệ An, Quảng Bình và đất sét tại chỗ; các nhà máy Bỉm Sơn, Nghi Sơn (Thanh Hóa), Hoàng Mai (Nghệ An) được xây dựng gần mỏ, đồng thời gần cảng để xuất khẩu, phục vụ xây dựng trong vùng và cả nước.\nVì sao các ý còn lại sai: bô-xít dùng để sản xuất alumin, nhôm, còn quặng sắt dùng luyện kim, không phải nguyên liệu chính của xi măng; dầu mỏ, khí tự nhiên chỉ dùng làm nhiên liệu hoặc nguyên liệu hóa chất; gỗ, tre nứa là nguyên liệu chế biến gỗ, giấy.\nMẹo nhớ: xi măng = đá vôi + đất sét, đặt cạnh mỏ."
  },
  {
    "id": "G12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nuôi trồng thủy sản ở đầm phá Bắc Trung Bộ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Việc phát triển nuôi trồng thủy sản nước lợ, nước mặn trên các vùng đầm phá, bãi triều ở Bắc Trung Bộ (như phá Tam Giang – Cầu Hai) góp phần:",
    "options": [
      "Chuyển dịch cơ cấu kinh tế nông thôn ven biển, tăng thu nhập, tạo việc làm",
      "Giảm thu nhập của ngư dân do chi phí tăng mà không có đầu ra",
      "Làm mất toàn bộ diện tích trồng lúa và hoa màu ven biển",
      "Cản trở giao thông đường bộ, ngăn dòng chảy tự nhiên của sông ngòi ra biển"
    ],
    "correctIndex": 0,
    "hint": "Phá Tam Giang – Cầu Hai là một trong những hệ đầm phá lớn nhất Đông Nam Á.",
    "explanation": "Kiến thức nền: vùng ven biển Bắc Trung Bộ có nhiều đầm phá, cửa sông, bãi triều thích hợp nuôi tôm, cua, cá, nhuyễn thể nước lợ, nước mặn; nuôi trồng thủy sản là hướng quan trọng song song với đánh bắt.\nVì sao đáp án đúng: nuôi trồng thủy sản tận dụng mặt nước chưa khai thác, tạo sản phẩm hàng hóa (tôm, cua, cá, ngao), tăng thu nhập, tạo việc làm tại chỗ và chuyển dịch cơ cấu kinh tế nông thôn ven biển từ thuần nông sang nông - ngư kết hợp; góp phần giảm áp lực khai thác ven bờ.\nVì sao các ý còn lại sai: nuôi trồng chỉ dùng mặt nước đầm phá, bãi triều nên không làm mất toàn bộ diện tích lúa, hoa màu; hoạt động này không cản trở giao thông đường bộ; sản phẩm có thị trường tiêu thụ và xuất khẩu nên thu nhập của ngư dân tăng chứ không giảm.\nMẹo nhớ: đầm phá = ‘ruộng nước mặn’, đem lại thu nhập cho ngư dân."
  },
  {
    "id": "G12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thế mạnh kinh tế biển của Duyên hải Nam Trung Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế mạnh nổi bật hàng đầu trong phát triển kinh tế tổng hợp của Duyên hải Nam Trung Bộ là:",
    "options": [
      "Kinh tế biển (hải sản, cảng biển, du lịch biển đảo, nghề muối)",
      "Khai thác than đá, quặng sắt quy mô lớn phục vụ luyện kim",
      "Trồng chè, cây dược liệu ôn đới trên các cao nguyên có độ cao trên 1.500 m",
      "Trồng lúa nước quy mô lớn trên các đồng bằng châu thổ rộng"
    ],
    "correctIndex": 0,
    "hint": "Tất cả các tỉnh trong vùng đều giáp biển và có hai quần đảo Hoàng Sa, Trường Sa.",
    "explanation": "Kiến thức nền: Duyên hải Nam Trung Bộ là dải đồng bằng hẹp, nhiều đồi núi sát biển, bờ biển dài với nhiều vũng vịnh, bãi tắm đẹp, đảo ven bờ; các tỉnh đều giáp biển.\nVì sao đáp án đúng: vùng có ngư trường rộng (Ninh Thuận - Bình Thuận - Bà Rịa - Vũng Tàu và vùng biển quần đảo), nhiều vịnh nước sâu để xây cảng, bãi biển và đảo đẹp cho du lịch (Nha Trang, Mỹ Khê, Mũi Né), điều kiện nắng nhiều để làm muối. Kinh tế biển là thế mạnh tổng hợp nhất.\nVì sao các ý còn lại sai: than đá, quặng sắt không phải thế mạnh của vùng (than tập trung ở Quảng Ninh); chè, dược liệu ôn đới ưa vùng núi cao phía Bắc, Lâm Đồng; lúa nước quy mô lớn nhất cả nước thuộc Đồng bằng sông Cửu Long, đồng bằng ở đây nhỏ hẹp.\nMẹo nhớ: Duyên hải = ven biển = kinh tế biển."
  },
  {
    "id": "G12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Quần đảo Hoàng Sa, Trường Sa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai quần đảo ngoài khơi Biển Đông thuộc chủ quyền Việt Nam, gắn với Duyên hải Nam Trung Bộ về mặt hành chính, là:",
    "options": [
      "Côn Đảo và Phú Quốc (vịnh Thái Lan)",
      "Lý Sơn (Quảng Ngãi) và Phú Quý (Bình Thuận)",
      "Cát Bà và Bạch Long Vĩ (Hải Phòng)",
      "Hoàng Sa (Đà Nẵng) và Trường Sa (Khánh Hòa)"
    ],
    "correctIndex": 3,
    "hint": "Gắn liền với hai địa phương Đà Nẵng và Khánh Hòa.",
    "explanation": "Kiến thức nền: Hoàng Sa và Trường Sa là hai quần đảo lớn ở Biển Đông, thuộc chủ quyền của Việt Nam; về hành chính, huyện đảo Hoàng Sa thuộc thành phố Đà Nẵng, huyện đảo Trường Sa thuộc tỉnh Khánh Hòa.\nVì sao đáp án đúng: đây là hai quần đảo xa bờ, có vị trí chiến lược về quốc phòng, an ninh và kinh tế biển (ngư trường, dầu khí, đường hàng hải), nên được gắn với vùng Duyên hải Nam Trung Bộ.\nVì sao các cặp còn lại sai: Lý Sơn, Phú Quý là các đảo ven bờ, không phải quần đảo xa bờ; Cát Bà, Bạch Long Vĩ thuộc vịnh Bắc Bộ (Hải Phòng); Côn Đảo, Phú Quốc ở phía Nam, thuộc Đông Nam Bộ và Đồng bằng sông Cửu Long.\nMẹo nhớ: Hoàng Sa - Đà Nẵng; Trường Sa - Khánh Hòa."
  },
  {
    "id": "G12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Cảng biển nước sâu ở Duyên hải Nam Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Duyên hải Nam Trung Bộ có điều kiện thuận lợi để xây dựng các cảng biển nước sâu?",
    "options": [
      "Bờ biển thẳng, thềm lục địa rộng, nhiều cửa sông lớn bồi phù sa",
      "Bờ biển khúc khuỷu, nhiều vịnh sâu kín gió, ít phù sa bồi lắng",
      "Gần cửa sông Mê Công, phù sa dồi dào làm sâu luồng lạch",
      "Nước biển nông, có nhiều bãi triều rộng và rừng ngập mặn"
    ],
    "correctIndex": 1,
    "hint": "Các vịnh sâu nổi tiếng: Đà Nẵng, Dung Quất, Quy Nhơn, Vân Phong, Nha Trang, Cam Ranh.",
    "explanation": "Kiến thức nền: cảng nước sâu cần vũng vịnh kín gió, độ sâu lớn, ít bồi lắng và gần đường hàng hải.\nVì sao đáp án đúng: ở Duyên hải Nam Trung Bộ, các dãy núi đâm ngang ra biển tạo bờ biển khúc khuỷu với nhiều vũng, vịnh sâu kín gió (Đà Nẵng, Dung Quất, Quy Nhơn, Vân Phong, Nha Trang, Cam Ranh); đồng bằng hẹp, sông ngắn nên lượng phù sa ít, ít bồi lắng; thềm lục địa hẹp nên nước sâu sát bờ.\nVì sao các ý còn lại sai: bờ biển ở đây khúc khuỷu chứ không thẳng, thềm lục địa hẹp; bãi triều rộng, rừng ngập mặn, nước nông là đặc điểm của Đồng bằng sông Cửu Long, bất lợi cho cảng nước sâu; cửa sông Mê Công thuộc Đồng bằng sông Cửu Long và nhiều phù sa làm cạn luồng chứ không làm sâu.\nMẹo nhớ: núi lấn ra biển = vịnh sâu = cảng nước sâu."
  },
  {
    "id": "G12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Du lịch biển - di sản ở Duyên hải Nam Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Các trung tâm du lịch biển – di sản nổi tiếng bậc nhất của Duyên hải Nam Trung Bộ gồm:",
    "options": [
      "Châu Đốc – Hà Tiên – Phú Quốc – Cần Thơ – Cà Mau",
      "Sa Pa – Hạ Long – Tam Đảo – Mộc Châu – Cát Bà",
      "Đà Nẵng – Hội An – Mỹ Sơn, Nha Trang, Mũi Né, Quy Nhơn",
      "Đà Lạt – Buôn Ma Thuột – Pleiku – Kon Tum – Gia Nghĩa"
    ],
    "correctIndex": 2,
    "hint": "Sự kết hợp hoàn hảo giữa bãi biển đẹp, đảo và di sản văn hóa (Hội An, Mỹ Sơn).",
    "explanation": "Kiến thức nền: du lịch biển - đảo kết hợp di sản văn hóa là thế mạnh nổi bật; Hội An (phố cổ) và Mỹ Sơn (thánh địa Chăm) là Di sản văn hóa thế giới.\nVì sao đáp án đúng: vùng có nhiều bãi biển đẹp (Mỹ Khê, Non Nước, Nha Trang, Mũi Né, Quy Nhơn), đảo (Cù Lao Chàm, Lý Sơn), nhiều di sản; có sân bay quốc tế (Đà Nẵng, Cam Ranh) và hệ thống khách sạn - resort phát triển, vì vậy du lịch là ngành kinh tế mũi nhọn.\nVì sao các nhóm còn lại sai: Châu Đốc, Hà Tiên, Phú Quốc, Cần Thơ, Cà Mau thuộc Đồng bằng sông Cửu Long; Sa Pa, Hạ Long, Tam Đảo, Mộc Châu, Cát Bà thuộc miền núi và Đồng bằng sông Hồng; Đà Lạt, Buôn Ma Thuột, Pleiku, Kon Tum, Gia Nghĩa thuộc Tây Nguyên.\nMẹo nhớ: Hội An - Mỹ Sơn (di sản) + Nha Trang, Mũi Né (biển)."
  },
  {
    "id": "G12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghề làm muối ở Duyên hải Nam Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghề làm muối ở Duyên hải Nam Trung Bộ (Sa Huỳnh, Cà Ná) nổi tiếng cả nước nhờ điều kiện nào?",
    "options": [
      "Gió mùa Đông Bắc mạnh quanh năm, nhiệt độ thấp, độ ẩm cao",
      "Mưa nhiều quanh năm, nhiều đầm lầy nước ngọt ven bờ",
      "Nhiều sông lớn đổ ra biển nên nước biển có độ mặn rất cao, bãi triều rộng",
      "Nắng nhiều, nhiệt độ cao, ít sông lớn đổ ra biển, nước biển mặn"
    ],
    "correctIndex": 3,
    "hint": "Nắng nhiều, khô ráo và nước biển có độ muối cao.",
    "explanation": "Kiến thức nền: làm muối biển bằng phương pháp phơi nắng cần nhiều nắng, bốc hơi mạnh, ít mưa, ít nước ngọt pha loãng, bãi triều rộng và nước biển có độ muối cao.\nVì sao đáp án đúng: ven biển cực Nam Trung Bộ (Ninh Thuận, Bình Thuận) và Sa Huỳnh (Quảng Ngãi) có khí hậu khô, nắng nhiều, nhiệt độ cao, lượng mưa thấp, ít sông lớn đổ ra biển nên nước biển mặn; từ đó hình thành các cánh đồng muối nổi tiếng như Sa Huỳnh, Cà Ná.\nVì sao các ý còn lại sai: gió mùa Đông Bắc gây mưa, nhiệt độ thấp, độ ẩm cao, bất lợi cho phơi muối; mưa nhiều và đầm lầy nước ngọt làm loãng độ mặn; nhiều sông lớn đổ ra biển mang nước ngọt làm giảm chứ không tăng độ mặn.\nMẹo nhớ: nắng nhiều, mưa ít, biển mặn = ruộng muối."
  },
  {
    "id": "G12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Năng lượng tái tạo ở cực Nam Trung Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Những năm gần đây, vùng cực Nam Trung Bộ (Ninh Thuận, Bình Thuận) phát triển bứt phá ngành công nghiệp nào?",
    "options": [
      "Luyện gang thép từ quặng sắt nội địa",
      "Năng lượng tái tạo (điện mặt trời, điện gió)",
      "Lọc hóa dầu từ các mỏ dầu trên đất liền",
      "Khai thác than đá và nhiệt điện than quy mô lớn"
    ],
    "correctIndex": 1,
    "hint": "Biến bất lợi nắng gió khô hạn thành lợi thế năng lượng sạch.",
    "explanation": "Kiến thức nền: năng lượng tái tạo (mặt trời, gió) phụ thuộc điều kiện khí hậu; các nơi nhiều nắng, gió mạnh, ít mưa, đất trống nhiều là nơi lí tưởng.\nVì sao đáp án đúng: Ninh Thuận, Bình Thuận có số giờ nắng cao nhất cả nước, gió mạnh, khô hạn, đất đai nhiều nơi kém phì nhiêu, ít cạnh tranh với nông nghiệp; vì vậy hình thành nhiều trang trại điện mặt trời, điện gió, trở thành trung tâm năng lượng tái tạo quan trọng của cả nước, đồng thời góp phần giảm phụ thuộc vào nhiệt điện than.\nVì sao các ngành còn lại sai: vùng không có mỏ than lớn tại chỗ; luyện gang thép cần quặng sắt, than cốc và không phải thế mạnh của cực Nam Trung Bộ; nước ta không có mỏ dầu trên đất liền, dầu khí nằm ở thềm lục địa.\nMẹo nhớ: nắng + gió = điện mặt trời + điện gió."
  },
  {
    "id": "G12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hạn chế về tài nguyên năng lượng của vùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hạn chế lớn về tài nguyên đối với phát triển công nghiệp nặng của Duyên hải Nam Trung Bộ là:",
    "options": [
      "Thiếu lao động do dân số già hóa nghiêm trọng",
      "Thiếu than, dầu khí tại chỗ nên phụ thuộc nhiên liệu từ nơi khác",
      "Nằm quá xa các tuyến hàng hải quốc tế qua Biển Đông",
      "Không có cảng biển nước sâu và vũng vịnh kín gió"
    ],
    "correctIndex": 1,
    "hint": "Vùng không có các bể than hay mỏ dầu lớn trên đất liền.",
    "explanation": "Kiến thức nền: công nghiệp nặng (luyện kim, lọc hóa dầu, nhiệt điện) cần nguồn nhiên liệu, khoáng sản, năng lượng dồi dào.\nVì sao đáp án đúng: Duyên hải Nam Trung Bộ không có than đá, dầu khí lớn trên đất liền, trữ lượng khoáng sản kim loại nhỏ; vì vậy công nghiệp nặng phải nhập nguyên, nhiên liệu (ví dụ nhà máy lọc dầu Dung Quất dùng dầu thô từ các mỏ ngoài khơi và nhập khẩu) và dựa vào lưới điện quốc gia 500 kV; ngày nay vùng tận dụng nắng, gió để phát triển điện mặt trời, điện gió.\nVì sao các ý còn lại sai: vùng nằm sát tuyến hàng hải quốc tế qua Biển Đông; dân số còn trẻ, lao động khá dồi dào; vùng có nhiều cảng nước sâu (Đà Nẵng, Dung Quất, Quy Nhơn, Nha Trang, Cam Ranh).\nMẹo nhớ: công nghiệp nặng cần than - dầu - quặng, vùng này thiếu."
  },
  {
    "id": "G12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thủy sản đặc trưng của Duyên hải Nam Trung Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các sản phẩm thủy sản đặc trưng mang lại giá trị kinh tế cao ở Duyên hải Nam Trung Bộ là:",
    "options": [
      "Cua đồng, ốc bươu, cá rô đồng khai thác ở ruộng đồng",
      "Cá tra, cá ba sa, tôm sú nuôi ao, nuôi bè quy mô công nghiệp để xuất khẩu",
      "Cá hồi, cá tuyết, cua hoàng đế đánh bắt ở biển lạnh",
      "Cá ngừ đại dương, tôm hùm lồng, mực, nước mắm truyền thống"
    ],
    "correctIndex": 3,
    "hint": "Ngư trường sâu và nước biển trong sạch thuận lợi nuôi tôm hùm và đánh bắt cá ngừ.",
    "explanation": "Kiến thức nền: ngành thủy sản vùng này gắn với biển sâu và vịnh kín gió: đánh bắt xa bờ và nuôi hải sản lồng bè trên vịnh.\nVì sao đáp án đúng: Phú Yên, Bình Định, Khánh Hòa nổi tiếng với cá ngừ đại dương (câu tay, xuất khẩu), tôm hùm nuôi lồng ở vịnh Vân Phong, Sông Cầu, mực; nước mắm truyền thống ở Phan Thiết, Nha Trang (nước mắm Phan Thiết nổi tiếng); các sản phẩm này có giá trị cao và mang thương hiệu vùng.\nVì sao các ý còn lại sai: cá tra, cá ba sa, tôm sú nuôi ao chủ yếu ở Đồng bằng sông Cửu Long; cá hồi, cá tuyết, cua hoàng đế là loài của vùng biển lạnh ôn đới; cua đồng, ốc bươu, cá rô đồng là thủy sản nước ngọt ruộng đồng.\nMẹo nhớ: biển miền Trung = cá ngừ, tôm hùm, mực, nước mắm."
  },
  {
    "id": "G12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hạ tầng giao thông Duyên hải Nam Trung Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc phát triển cơ sở hạ tầng giao thông (Quốc lộ 1, cao tốc, đường sắt, các sân bay Đà Nẵng, Chu Lai, Phù Cát, Cam Ranh) giúp vùng:",
    "options": [
      "Mở rộng giao lưu Bắc – Nam, tạo cửa ngõ ra biển cho Tây Nguyên",
      "Làm tách biệt vùng với Tây Nguyên, giảm giao lưu Đông – Tây",
      "Chỉ phục vụ vận chuyển nội vùng, không kết nối với vùng khác",
      "Thu hẹp thị trường tiêu thụ, giảm sức hút du lịch và đầu tư"
    ],
    "correctIndex": 0,
    "hint": "Các tuyến quốc lộ 19, 24, 25, 26, 27 nối Duyên hải Nam Trung Bộ với Tây Nguyên.",
    "explanation": "Kiến thức nền: vùng nằm trên trục Bắc - Nam (Quốc lộ 1, đường sắt Thống Nhất, cao tốc Bắc - Nam), có các quốc lộ chạy ngang nối với Tây Nguyên (QL 19, 24, 25, 26, 27) và các sân bay quốc tế, nội địa.\nVì sao đáp án đúng: hạ tầng đồng bộ giúp tăng cường giao lưu Bắc - Nam, đưa hàng hóa Tây Nguyên (cà phê, hồ tiêu, nông sản, khoáng sản) ra cảng biển Quy Nhơn, Nha Trang, Đà Nẵng, mở rộng thị trường, tăng sức hút du lịch, thu hút đầu tư vào công nghiệp, dịch vụ.\nVì sao các ý còn lại sai: hạ tầng tăng cường liên kết chứ không tách biệt với Tây Nguyên; giao thông thuận tiện làm tăng khách du lịch, đầu tư và mở rộng thị trường; các tuyến quốc lộ, đường sắt, sân bay đều kết nối vùng với các vùng khác chứ không chỉ nội vùng.\nMẹo nhớ: các quốc lộ ngang (19, 24, 25, 26, 27) nối biển với Tây Nguyên."
  },
  {
    "id": "G12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Thiên tai ở Duyên hải Nam Trung Bộ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thiên tai cần đặc biệt chú ý phòng chống ở Duyên hải Nam Trung Bộ là:",
    "options": [
      "Hạn hán, hoang mạc hóa cục bộ; bão, lũ lụt, sạt lở bờ biển",
      "Lũ quét, sạt lở đất nghiêm trọng quanh năm ở vùng đồng bằng",
      "Triều cường, xâm nhập mặn sâu hàng chục km vào nội đồng",
      "Rét hại, sương muối, băng giá vào mùa đông ở vùng đồi núi"
    ],
    "correctIndex": 0,
    "hint": "Ninh Thuận, Bình Thuận là nơi có lượng mưa ít nhất cả nước nhưng lại có bão lũ vào mùa mưa.",
    "explanation": "Kiến thức nền: Duyên hải Nam Trung Bộ có khí hậu phân hóa: phía Bắc (từ Đà Nẵng đến Quảng Ngãi) mưa lớn vào thu - đông, phía Nam (Ninh Thuận, Bình Thuận) khô hạn nhất cả nước.\nVì sao đáp án đúng: vùng thường xuyên chịu bão, mưa lớn, lũ lụt, sạt lở đất, sạt lở bờ biển vào mùa mưa (từ khoảng tháng 9 đến tháng 12), nhưng ở cực Nam Trung Bộ lại có hạn hán gay gắt, nguy cơ hoang mạc hóa cục bộ do lượng mưa thấp (khoảng 700 mm/năm ở khu vực khô nhất), nắng nhiều. Do đó cần cả công trình thủy lợi, hồ chứa và phòng chống thiên tai.\nVì sao các ý còn lại sai: rét hại, sương muối, băng giá chỉ gặp ở vùng núi phía Bắc; lũ quét xảy ra quanh năm là sai, lũ quét tập trung vào mùa mưa và ở vùng núi dốc chứ không phải đồng bằng; xâm nhập mặn sâu hàng chục km là đặc trưng của Đồng bằng sông Cửu Long.\nMẹo nhớ: Duyên hải Nam Trung Bộ = vừa bão lũ vừa hạn hán."
  },
  {
    "id": "G12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí địa lí Tây Nguyên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Về vị trí địa lí, Tây Nguyên (theo phân vùng kinh tế – xã hội trong sách giáo khoa) có đặc điểm nào sau đây?",
    "options": [
      "Nằm hoàn toàn trong nội địa, không giáp quốc gia nào",
      "Giáp Trung Quốc ở phía Bắc và giáp Lào ở phía Tây",
      "Không giáp biển, tiếp giáp Lào và Campuchia",
      "Giáp Biển Đông ở phía Đông và giáp Lào ở phía Tây"
    ],
    "correctIndex": 2,
    "hint": "Nằm ở ngã ba biên giới Việt Nam – Lào – Campuchia, phía Đông là Duyên hải Nam Trung Bộ.",
    "explanation": "Kiến thức nền: Tây Nguyên gồm các tỉnh Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông, Lâm Đồng, nằm ở phía tây nam lãnh thổ, là vùng không có đường bờ biển (theo phân vùng kinh tế - xã hội dùng trong sách giáo khoa).\nVì sao đáp án đúng: phía Tây Tây Nguyên giáp Lào (Kon Tum, Gia Lai) và Campuchia (Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông), phía Đông giáp Duyên hải Nam Trung Bộ, phía Nam giáp Đông Nam Bộ. Vị trí này thuận lợi để giao lưu với các nước tiểu vùng Mê Công, có ý nghĩa quan trọng về quốc phòng - an ninh, nhưng không thuận lợi trực tiếp ra biển nên phải dựa vào cảng ở Duyên hải Nam Trung Bộ, Đông Nam Bộ.\nVì sao các phương án khác sai: Tây Nguyên không có bờ biển nên không giáp Biển Đông; không giáp Trung Quốc (chỉ vùng phía Bắc giáp); và có đường biên giới với Lào, Campuchia nên không phải nằm trong nội địa tách biệt.\nMẹo nhớ: Tây Nguyên = vùng núi cao nguyên, ‘ngã ba biên giới’, không có biển."
  },
  {
    "id": "G12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Đất ba-dan ở Tây Nguyên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại đất quý giá tạo nên thế mạnh hàng đầu về cây công nghiệp lâu năm ở Tây Nguyên là:",
    "options": [
      "Đất phèn, đất mặn ven biển, nhiễm chua mặn nặng và chiếm diện tích rộng",
      "Đất phù sa ngọt ven sông, màu mỡ nhưng phân bố hẹp ở các thung lũng",
      "Đất đỏ ba-dan, tầng phong hóa sâu, giàu dinh dưỡng, mặt bằng rộng",
      "Đất cát pha ven biển, tơi xốp, thoát nước tốt nhưng nghèo dinh dưỡng"
    ],
    "correctIndex": 2,
    "hint": "Hình thành do phun trào núi lửa cổ trên các cao nguyên xếp tầng.",
    "explanation": "Kiến thức nền: cây công nghiệp lâu năm (cà phê, cao su, hồ tiêu, chè, điều) cần đất tơi xốp, thoát nước tốt, giàu dinh dưỡng, tầng đất dày và mặt bằng rộng để canh tác tập trung.\nVì sao đáp án đúng: Tây Nguyên có diện tích đất đỏ ba-dan lớn nhất cả nước, phân bố trên các cao nguyên xếp tầng (Đắk Lắk, Plây Ku, Kon Tum, Đắk Nông, Di Linh), tầng phong hóa dày, giàu dinh dưỡng, địa hình tương đối bằng phẳng, thuận lợi hình thành các vùng chuyên canh cây công nghiệp quy mô lớn.\nVì sao các loại đất còn lại sai: đất phèn, đất mặn nhiễm chua, mặn nên phải cải tạo, đặc trưng của Đồng bằng sông Cửu Long; đất phù sa ngọt phân bố hẹp ở thung lũng, hợp lúa và hoa màu; đất cát pha nghèo dinh dưỡng, hợp lạc, rau màu chứ không hợp cây công nghiệp lâu năm quy mô lớn.\nMẹo nhớ: ba-dan = đất đỏ + cao nguyên = cà phê, cao su, hồ tiêu."
  },
  {
    "id": "G12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cây cà phê ở Tây Nguyên",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây công nghiệp lâu năm số 1 của Tây Nguyên, chiếm phần lớn diện tích và sản lượng của cả nước, là:",
    "options": [
      "Cao su",
      "Chè",
      "Cà phê",
      "Điều"
    ],
    "correctIndex": 2,
    "hint": "Đắk Lắk được mệnh danh là thủ phủ của loại cây này.",
    "explanation": "Kiến thức nền: cà phê ưa khí hậu có mùa khô rõ rệt (để ra hoa, thu hoạch), đất ba-dan, độ cao thích hợp; đây chính là điều kiện nổi trội của Tây Nguyên.\nVì sao đáp án đúng: Tây Nguyên chiếm khoảng 85 - 90% diện tích và sản lượng cà phê cả nước, chủ yếu là cà phê vối (Robusta) ở Đắk Lắk, Đắk Nông, Gia Lai và cà phê chè (Arabica) ở Lâm Đồng. Việt Nam nằm trong nhóm nước xuất khẩu cà phê hàng đầu thế giới, đặc biệt là cà phê vối.\nVì sao các cây còn lại sai: cao su và điều là cây công nghiệp quan trọng nhưng diện tích lớn nhất ở Đông Nam Bộ, Tây Nguyên chỉ chiếm một phần diện tích cả nước; chè trồng nhiều ở miền núi phía Bắc, Lâm Đồng chỉ chiếm tỉ trọng nhỏ trong diện tích chè cả nước.\nMẹo nhớ: Tây Nguyên - Buôn Ma Thuột - thủ phủ cà phê."
  },
  {
    "id": "G12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Lâm Đồng và nông nghiệp ôn đới",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhờ địa hình cao nguyên mát mẻ (như Đà Lạt trên cao nguyên Lâm Viên), Lâm Đồng phát triển mạnh:",
    "options": [
      "Dừa, đay, cói trên đất phù sa và đất mặn ven biển",
      "Lúa nước 3 vụ và nuôi vịt chạy đồng quy mô lớn",
      "Cao su và hồ tiêu trên vùng đất thấp nóng ẩm quanh năm",
      "Chè, rau quả ôn đới và hoa cao cấp xuất khẩu"
    ],
    "correctIndex": 3,
    "hint": "Thành phố ngàn hoa Đà Lạt.",
    "explanation": "Kiến thức nền: nhiệt độ giảm theo độ cao (khoảng 0,6°C mỗi 100 m); cao nguyên Lâm Viên cao khoảng 1.500 m nên mát quanh năm, nền nhiệt trung bình thấp hơn nhiều so với đồng bằng.\nVì sao đáp án đúng: khí hậu mát, ôn hòa quanh năm giúp Lâm Đồng trồng chè (Bảo Lộc), rau quả ôn đới (su su, bắp cải, atisô, dâu tây), hoa (hoa hồng, cúc, lan) với năng suất, chất lượng cao, nhiều sản phẩm xuất khẩu; kết hợp công nghệ cao (nhà kính) tạo vùng chuyên canh nổi tiếng cả nước.\nVì sao các phương án còn lại sai: cao su, hồ tiêu ưa nóng ẩm, trồng ở vùng thấp chứ không phải cao nguyên mát; lúa nước 3 vụ và vịt chạy đồng gắn với đồng bằng; dừa, đay, cói là cây của vùng đất phù sa, đất mặn ven biển.\nMẹo nhớ: Đà Lạt = cao + mát = hoa, rau ôn đới, chè."
  },
  {
    "id": "G12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Trữ năng thủy điện Tây Nguyên",
    "category": "application",
    "difficulty": "medium",
    "question": "Tây Nguyên đứng thứ mấy cả nước về trữ năng thủy điện?",
    "options": [
      "Thứ 1 (đứng đầu cả nước, trên sông Sê San)",
      "Thứ 2 (chỉ sau Trung du và miền núi Bắc Bộ)",
      "Thứ 5 (sau cả ba vùng đồng bằng lớn)",
      "Thứ 7 (thấp nhất trong các vùng cả nước)"
    ],
    "correctIndex": 1,
    "hint": "Trên các hệ thống sông Sê San, Srê Pốk và Đồng Nai.",
    "explanation": "Kiến thức nền: trữ năng thủy điện phụ thuộc độ dốc và lưu lượng nước. Tây Nguyên có địa hình cao nguyên, các sông bắt nguồn từ đây chảy xuống đồng bằng với nhiều thác ghềnh, mùa mưa lượng nước lớn.\nVì sao đáp án đúng: Tây Nguyên có trữ năng thủy điện lớn thứ hai cả nước (sau Trung du và miền núi Bắc Bộ) tập trung ở các sông Sê San, Srê Pốk, Đồng Nai. Các nhà máy lớn: Yaly, Sê San 3, Sê San 4 (sông Sê San), Buôn Kuốp, Buôn Tua Srah (sông Srê Pốk), Đồng Nai 3, 4. Nhờ đó vùng cung cấp điện cho cả nước và tạo động lực phát triển công nghiệp.\nVì sao các thứ hạng còn lại sai: thứ nhất thuộc Trung du và miền núi Bắc Bộ (hệ thống sông Hồng, sông Đà); các vùng đồng bằng có trữ năng thấp do địa hình bằng phẳng nên Tây Nguyên không thể đứng thứ 5 hay thứ 7.\nMẹo nhớ: thủy điện: Bắc Bộ số 1, Tây Nguyên số 2."
  },
  {
    "id": "G12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bô-xít ở Tây Nguyên",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoáng sản có trữ lượng lớn nhất cả nước ở Tây Nguyên (Đắk Nông, Lâm Đồng) đang được khai thác để chế biến alumin là:",
    "options": [
      "Than đá",
      "A-pa-tít",
      "Bô-xít",
      "Dầu mỏ"
    ],
    "correctIndex": 2,
    "hint": "Tổ hợp Tân Rai (Lâm Đồng) và Nhân Cơ (Đắk Nông) nằm trên lớp vỏ phong hóa ba-dan.",
    "explanation": "Kiến thức nền: bô-xít là quặng nhôm hình thành trong vỏ phong hóa feralit trên đá ba-dan; từ bô-xít chế biến thành alumin rồi luyện thành nhôm.\nVì sao đáp án đúng: Tây Nguyên có trữ lượng bô-xít lớn nhất nước ta (tập trung ở Đắk Nông, Lâm Đồng, Kon Tum), đã xây dựng các tổ hợp bô-xít - alumin Tân Rai (Lâm Đồng), Nhân Cơ (Đắk Nông). Phát triển khoáng sản này cần bảo vệ môi trường (bùn đỏ, rừng, nguồn nước).\nVì sao các khoáng sản còn lại sai: dầu mỏ ở thềm lục địa phía Nam; a-pa-tít tập trung ở Lào Cai; than đá tập trung ở Quảng Ninh, các mỏ ở Đông Bắc.\nMẹo nhớ: bô-xít = Tây Nguyên; than = Quảng Ninh; a-pa-tít = Lào Cai; dầu khí = thềm lục địa Nam."
  },
  {
    "id": "G12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khó khăn tự nhiên của Tây Nguyên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khó khăn tự nhiên lớn nhất đối với sản xuất nông nghiệp và thủy điện ở Tây Nguyên là:",
    "options": [
      "Mưa phùn, rét đậm kéo dài suốt mùa đông làm chết cây công nghiệp",
      "Ngập lụt do nước biển dâng làm mặn hóa các cao nguyên ven biển",
      "Mùa khô kéo dài 4–5 tháng gây thiếu nước tưới, giảm công suất thủy điện",
      "Bão đổ bộ trực tiếp gây lũ ống, lũ quét thường xuyên vào mùa hạ"
    ],
    "correctIndex": 2,
    "hint": "Khí hậu cận xích đạo có hai mùa mưa – khô rõ rệt.",
    "explanation": "Kiến thức nền: Tây Nguyên có khí hậu cận xích đạo gió mùa, chia hai mùa rõ rệt: mùa mưa (khoảng tháng 5 - 10) và mùa khô (khoảng tháng 11 - 4), mùa khô kéo dài 4 - 5 tháng, nhiều tháng không mưa.\nVì sao đáp án đúng: mùa khô kéo dài gây thiếu nước tưới cho cà phê, hồ tiêu, hạ thấp mực nước ngầm, nguy cơ cháy rừng, thiếu nước sinh hoạt; nước sông xuống thấp làm giảm sản lượng của các nhà máy thủy điện. Do đó phải xây hồ chứa, hệ thống thủy lợi và áp dụng tưới tiết kiệm.\nVì sao các ý còn lại sai: Tây Nguyên là cao nguyên nội địa không có bờ biển nên không có ngập lụt do nước biển dâng; mưa phùn, rét đậm kéo dài là đặc trưng miền Bắc mùa đông; bão ít đổ bộ trực tiếp vào Tây Nguyên vì bị dãy Trường Sơn che chắn, vùng này chủ yếu chịu hạn mùa khô.\nMẹo nhớ: Tây Nguyên = mùa khô dài = hạn hán, thiếu nước."
  },
  {
    "id": "G12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bảo vệ tài nguyên rừng Tây Nguyên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vấn đề cấp bách trong khai thác và bảo vệ tài nguyên rừng ở Tây Nguyên hiện nay là:",
    "options": [
      "Chặt bỏ rừng tự nhiên ven suối để lấy gỗ tròn xuất khẩu chưa chế biến",
      "Giao toàn bộ rừng đầu nguồn cho tư nhân khai thác gỗ không hạn chế",
      "Mở rộng đốt rừng làm nương rẫy để tăng nhanh diện tích cây công nghiệp",
      "Ngăn nạn phá rừng, lấn chiếm đất rừng; giữ độ che phủ và đa dạng sinh học"
    ],
    "correctIndex": 3,
    "hint": "Tây Nguyên có diện tích rừng lớn nhưng suy giảm do khai hoang trồng cây công nghiệp.",
    "explanation": "Kiến thức nền: rừng Tây Nguyên là rừng đầu nguồn của nhiều hệ thống sông lớn (Sê San, Srê Pốk, Đồng Nai), điều tiết nước cho thủy điện và hạ du, có nhiều vườn quốc gia, khu bảo tồn (Yok Đôn, Chư Yang Sin, Kon Ka Kinh, Bidoup - Núi Bà).\nVì sao đáp án đúng: do khai hoang mở rộng cây công nghiệp, khai thác gỗ trái phép, lấn chiếm đất rừng, độ che phủ rừng suy giảm, ảnh hưởng đến nguồn nước, đất, khí hậu và đa dạng sinh học; vì vậy cần bảo vệ rừng tự nhiên, trồng rừng, giao đất giao rừng cho cộng đồng, quản lí chặt chẽ khai thác.\nVì sao các ý còn lại sai: đốt rừng làm nương rẫy gây cháy rừng, xói mòn, mất độ che phủ; chặt rừng tự nhiên lấy gỗ tròn xuất khẩu làm mất nguồn nước và lãng phí tài nguyên; giao rừng đầu nguồn cho tư nhân khai thác không hạn chế làm suy kiệt rừng, ảnh hưởng thủy điện và hạ du.\nMẹo nhớ: rừng đầu nguồn mất, nước mất, thủy điện và cà phê đều lao đao."
  },
  {
    "id": "G12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Công nghiệp chế biến nông sản Tây Nguyên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa của việc phát triển công nghiệp chế biến cà phê, hồ tiêu, cao su ngay tại Tây Nguyên là:",
    "options": [
      "Khiến giá bán giảm do cung vượt cầu, nông dân mất thu nhập",
      "Nâng giá trị xuất khẩu, giảm chi phí vận chuyển nguyên liệu, tạo việc làm",
      "Chỉ phục vụ tiêu dùng trong gia đình nên không tạo thêm việc làm",
      "Làm giảm chất lượng hạt vì hạt chế biến nhanh bị mất hương vị"
    ],
    "correctIndex": 1,
    "hint": "Chế biến sâu thay cho bán nguyên liệu thô.",
    "explanation": "Kiến thức nền: công nghiệp chế biến nông sản gắn với vùng nguyên liệu; chế biến sâu (cà phê rang xay, hòa tan, mủ cao su ly tâm, tiêu sạch) tạo giá trị gia tăng cao hơn so với bán thô.\nVì sao đáp án đúng: chế biến tại chỗ giúp nâng cao chất lượng, giá trị và khả năng cạnh tranh trên thị trường quốc tế; giảm chi phí và hao hụt khi vận chuyển nguyên liệu đi xa; tạo việc làm ổn định, nâng thu nhập cho dân cư, góp phần chuyển dịch cơ cấu kinh tế và hạn chế phụ thuộc vào biến động giá nông sản thô.\nVì sao các ý còn lại sai: chế biến đúng quy trình giúp bảo quản, cải thiện chất lượng chứ không làm mất hương vị; sản phẩm chế biến chủ yếu để xuất khẩu và thị trường lớn chứ không chỉ gia đình, lại tạo thêm việc làm; chế biến sâu làm tăng giá trị, giá bán chứ không làm giảm.\nMẹo nhớ: thô thì rẻ, chế biến thì đắt: ‘chế biến sâu = giá trị cao’."
  },
  {
    "id": "G12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khâu đột phá phát triển Tây Nguyên",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để phát huy thế mạnh kinh tế Tây Nguyên trong thời gian tới, khâu đột phá quan trọng cần tập trung là:",
    "options": [
      "Hoàn thiện giao thông kết nối, bảo vệ rừng, phát triển nông nghiệp công nghệ cao",
      "Chuyển toàn bộ đất ba-dan sang trồng lúa nước để bảo đảm lương thực tại chỗ cho cả vùng",
      "Xây dựng cảng biển nước sâu ngay tại Buôn Ma Thuột để xuất khẩu",
      "Ngừng thu hút lao động kĩ thuật, ưu tiên khai thác tài nguyên thô"
    ],
    "correctIndex": 0,
    "hint": "Tây Nguyên không giáp biển nên kết nối giao thông ra cảng biển và về TP. Hồ Chí Minh rất quan trọng.",
    "explanation": "Kiến thức nền: điểm nghẽn của Tây Nguyên là hạ tầng giao thông yếu, không giáp biển, phụ thuộc cảng ở Duyên hải Nam Trung Bộ và Đông Nam Bộ; đồng thời cần giữ rừng để bảo vệ nguồn nước.\nVì sao đáp án đúng: đầu tư các tuyến cao tốc như Khánh Hòa - Buôn Ma Thuột, Gia Nghĩa - Chơn Thành và các quốc lộ ngang nối Tây Nguyên với biển giúp giảm chi phí logistics, mở rộng thị trường, thu hút đầu tư; bảo vệ rừng giữ nguồn nước; ứng dụng nông nghiệp công nghệ cao nâng giá trị cà phê, hồ tiêu, rau hoa quả.\nVì sao các ý còn lại sai: đất ba-dan hợp cây công nghiệp lâu năm hơn lúa nước, chuyển hết sang lúa gây thiệt hại; Buôn Ma Thuột nằm trong nội địa nên không thể xây cảng biển; vùng cần thêm lao động kĩ thuật và chế biến sâu chứ không phải ngừng thu hút hay bán tài nguyên thô.\nMẹo nhớ: Tây Nguyên cần ‘đường ra biển’ + ‘rừng giữ nước’ + ‘công nghệ cao’."
  },
  {
    "id": "G12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò của Đông Nam Bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vùng nào là vùng kinh tế phát triển năng động nhất, đóng góp lớn nhất vào GRDP và ngân sách nhà nước, đồng thời thu hút nhiều vốn FDI nhất cả nước?",
    "options": [
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Bắc Trung Bộ",
      "Đồng bằng sông Hồng"
    ],
    "correctIndex": 0,
    "hint": "Với hạt nhân là Thành phố Hồ Chí Minh cùng các tỉnh công nghiệp lân cận.",
    "explanation": "Kiến thức nền: Đông Nam Bộ có vị trí thuận lợi (gần Tây Nguyên, Duyên hải Nam Trung Bộ, Đồng bằng sông Cửu Long, giáp biển), nguồn lao động có trình độ, cơ sở hạ tầng tốt, thị trường lớn, thu hút mạnh đầu tư.\nVì sao đáp án đúng: Đông Nam Bộ có TP. Hồ Chí Minh là trung tâm kinh tế - tài chính lớn nhất cả nước, cùng các trung tâm công nghiệp Bình Dương, Đồng Nai, Bà Rịa - Vũng Tàu (theo phân vùng trong sách giáo khoa). Vùng đứng đầu về quy mô GRDP, đóng góp nhiều nhất vào ngân sách và thu hút FDI, là vùng kinh tế năng động nhất.\nVì sao các vùng còn lại sai: Đồng bằng sông Hồng đứng sau về GRDP và ngân sách, Đồng bằng sông Cửu Long mạnh về nông nghiệp, Bắc Trung Bộ có quy mô kinh tế nhỏ hơn nhiều.\nMẹo nhớ: Đông Nam Bộ = đầu tàu kinh tế, hạt nhân TP. Hồ Chí Minh."
  },
  {
    "id": "G12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khai thác lãnh thổ theo chiều sâu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế nào là ‘khai thác lãnh thổ theo chiều sâu’ ở Đông Nam Bộ?",
    "options": [
      "Chỉ mở rộng diện tích đất nông nghiệp ra các vùng đất mới còn trống ở ven biển",
      "Nâng hiệu quả sử dụng tài nguyên, vốn, công nghệ cao và bảo vệ môi trường",
      "Khai thác thật nhiều tài nguyên thô bằng lao động thủ công, quy mô nhỏ",
      "Đào sâu khai thác khoáng sản trong lòng đất để tăng nhanh sản lượng"
    ],
    "correctIndex": 1,
    "hint": "Chú trọng chất lượng tăng trưởng, công nghệ, năng lượng, thủy lợi và môi trường.",
    "explanation": "Kiến thức nền: khai thác theo chiều rộng là tăng sản lượng bằng cách tăng diện tích, tăng khai thác tài nguyên, lao động; khai thác theo chiều sâu là tăng hiệu quả sử dụng tài nguyên, vốn, công nghệ để nâng giá trị gia tăng, tăng trưởng bền vững.\nVì sao đáp án đúng: Đông Nam Bộ ít còn đất trống để mở rộng, tài nguyên có hạn, nên phải chuyển sang công nghiệp, dịch vụ chất lượng cao, công nghệ cao, tăng cường thủy lợi (hồ Dầu Tiếng), giải quyết năng lượng, giao thông và bảo vệ môi trường.\nVì sao các ý còn lại sai: ‘đào sâu khai thác khoáng sản’ là hiểu sai nghĩa từ ‘chiều sâu’ (vùng cũng không giàu khoáng sản); khai thác tài nguyên thô bằng lao động thủ công là kiểu khai thác chiều rộng, năng suất thấp; chỉ mở rộng diện tích đất nông nghiệp là mở rộng theo chiều rộng và đất ở đây không còn nhiều.\nMẹo nhớ: chiều rộng = thêm diện tích; chiều sâu = thêm chất lượng, công nghệ."
  },
  {
    "id": "G12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cây công nghiệp lâu năm ở Đông Nam Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nông nghiệp, hai cây công nghiệp lâu năm chủ lực có diện tích lớn nhất ở Đông Nam Bộ là:",
    "options": [
      "Cao su và điều",
      "Dừa và cói",
      "Chè và hồi",
      "Cà phê chè và mía"
    ],
    "correctIndex": 0,
    "hint": "Phát triển trên đất xám và đất đỏ ba-dan (Bình Phước, Đồng Nai, Tây Ninh, Bình Dương).",
    "explanation": "Kiến thức nền: Đông Nam Bộ có khí hậu cận xích đạo, nóng quanh năm, đất đỏ ba-dan và đất xám trên phù sa cổ, thích hợp cây công nghiệp lâu năm nhiệt đới như cao su, điều, hồ tiêu, cà phê.\nVì sao đáp án đúng: Đông Nam Bộ là vùng có diện tích và sản lượng cao su lớn nhất cả nước (Bình Phước, Bình Dương, Đồng Nai, Tây Ninh), điều cũng tập trung nhiều ở Bình Phước, Đồng Nai; sản phẩm phục vụ công nghiệp chế biến và xuất khẩu.\nVì sao các cặp còn lại sai: cà phê chè ưa mát lạnh hợp cao nguyên (Lâm Đồng); mía là cây hàng năm; chè và hồi là cây của miền núi phía Bắc (hồi ở Lạng Sơn); dừa, cói là cây của vùng ven biển và đất trũng như Đồng bằng sông Cửu Long, Bắc Trung Bộ.\nMẹo nhớ: Đông Nam Bộ = cao su, điều; Tây Nguyên = cà phê."
  },
  {
    "id": "G12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hồ Dầu Tiếng",
    "category": "application",
    "difficulty": "medium",
    "question": "Công trình thủy lợi lớn nhất cả nước, nằm ở Đông Nam Bộ, giúp giải quyết nước tưới mùa khô và góp phần đẩy mặn cho vùng là:",
    "options": [
      "Hồ Dầu Tiếng (Tây Ninh)",
      "Hồ Ba Bể (hồ tự nhiên, Bắc Kạn)",
      "Hồ Kẻ Gỗ (hồ thủy lợi, Hà Tĩnh)",
      "Hồ Hòa Bình (sông Đà, Hòa Bình)"
    ],
    "correctIndex": 0,
    "hint": "Nằm trên thượng nguồn sông Sài Gòn, thuộc tỉnh biên giới giáp Campuchia.",
    "explanation": "Kiến thức nền: Đông Nam Bộ có mùa khô rõ rệt, nhiều diện tích đất xám, đất đỏ ba-dan thiếu nước tưới mùa khô nên thủy lợi là vấn đề then chốt trong khai thác theo chiều sâu.\nVì sao đáp án đúng: hồ Dầu Tiếng (Tây Ninh) là công trình thủy lợi lớn nhất nước ta, trữ nước trên sông Sài Gòn, cấp nước tưới cho hàng trăm nghìn hecta ở Tây Ninh, TP. Hồ Chí Minh, Long An, cấp nước sinh hoạt, công nghiệp và điều tiết nước mùa khô, góp phần đẩy mặn. Bên cạnh đó có hồ Trị An (sông Đồng Nai) vừa thủy điện vừa cấp nước.\nVì sao các hồ còn lại sai: hồ Ba Bể là hồ tự nhiên ở Bắc Kạn, du lịch; hồ Hòa Bình là hồ thủy điện trên sông Đà; hồ Kẻ Gỗ là hồ thủy lợi ở Hà Tĩnh (Bắc Trung Bộ).\nMẹo nhớ: Dầu Tiếng - sông Sài Gòn - Tây Ninh; Trị An - sông Đồng Nai."
  },
  {
    "id": "G12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khai thác dầu khí ở thềm lục địa phía Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngành công nghiệp khai thác dầu khí ở thềm lục địa phía Nam gắn liền với trung tâm nào của Đông Nam Bộ?",
    "options": [
      "Vũng Tàu",
      "Biên Hòa",
      "Tây Ninh",
      "Thủ Dầu Một"
    ],
    "correctIndex": 0,
    "hint": "Thành phố biển làm căn cứ hậu cần cho các mỏ Bạch Hổ, Rồng, Đại Hùng nằm ngoài khơi.",
    "explanation": "Kiến thức nền: dầu khí nước ta tập trung ở các bể trầm tích thềm lục địa phía Nam (Cửu Long, Nam Côn Sơn); mỏ Bạch Hổ ở bể Cửu Long là mỏ lớn nhất, còn có Rồng, Đại Hùng, Lan Tây, Lan Đỏ.\nVì sao đáp án đúng: Vũng Tàu gần các mỏ, có cảng nước sâu, có sân bay, là căn cứ dịch vụ - hậu cần của ngành dầu khí; liên doanh Vietsovpetro đặt tại đây; đường ống dẫn khí từ Bạch Hổ - Dinh Cố - Phú Mỹ, Nam Côn Sơn - Phú Mỹ cấp cho các nhà máy điện, đạm (Phú Mỹ), từ đó hình thành tổ hợp dầu khí - điện - đạm. Vũng Tàu cũng gần cụm cảng Cái Mép - Thị Vải.\nVì sao các địa điểm còn lại sai: Biên Hòa (Đồng Nai), Thủ Dầu Một (Bình Dương) là trung tâm công nghiệp trong đất liền; Tây Ninh có ngành chế biến nông sản, dệt may, không có dầu khí.\nMẹo nhớ: dầu khí = thềm lục địa = Vũng Tàu."
  },
  {
    "id": "G12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Giải quyết vấn đề năng lượng ở Đông Nam Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao vấn đề năng lượng ở Đông Nam Bộ được giải quyết ngày càng tốt để phục vụ công nghiệp?",
    "options": [
      "Kết hợp thủy điện (Trị An, Thác Mơ), nhiệt điện khí (Phú Mỹ) và lưới 500 kV",
      "Có nhiều mỏ than đá tại chỗ cung cấp cho các nhà máy nhiệt điện than",
      "Công nghiệp trong vùng tiêu thụ rất ít điện nên không thiếu nguồn",
      "Nhập khẩu toàn bộ điện từ Thái Lan và Campuchia qua đường dây liên kết"
    ],
    "correctIndex": 0,
    "hint": "Nguồn điện tại chỗ từ thủy điện và tua-bin khí kết hợp với lưới điện quốc gia.",
    "explanation": "Kiến thức nền: Đông Nam Bộ là vùng công nghiệp lớn nhất cả nước, nhu cầu điện rất cao, trong khi tài nguyên năng lượng tại chỗ có hạn (không có than).\nVì sao đáp án đúng: vùng khai thác nguồn khí từ thềm lục địa (Bạch Hổ, Nam Côn Sơn) cho nhiệt điện khí ở Phú Mỹ, Bà Rịa, Nhơn Trạch; có thủy điện Trị An (sông Đồng Nai), Thác Mơ (sông Bé), Cần Đơn; đồng thời nhận điện từ lưới quốc gia qua đường dây 500 kV Bắc - Nam. Nhờ vậy vùng có nhiều nguồn điện, đáp ứng nhu cầu công nghiệp.\nVì sao các ý còn lại sai: vùng không có mỏ than lớn tại chỗ; điện được sản xuất trong nước, không nhập khẩu 100% từ Thái Lan; công nghiệp của vùng tiêu thụ rất nhiều điện.\nMẹo nhớ: điện Đông Nam Bộ = khí + thủy điện + lưới 500 kV."
  },
  {
    "id": "G12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Định hướng công nghiệp theo chiều sâu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong định hướng công nghiệp theo chiều sâu ở Đông Nam Bộ hiện nay, vùng ưu tiên thu hút các ngành nào?",
    "options": [
      "Công nghệ cao, điện tử, bán dẫn, phần mềm, cơ khí chính xác, công nghiệp sạch",
      "Khai thác cát và gỗ tự nhiên để xuất khẩu nguyên liệu thô, giá rẻ",
      "Chỉ phát triển may gia công thô, thâm dụng lao động giản đơn",
      "Các ngành khai thác và chế biến khoáng sản gây ô nhiễm môi trường nặng"
    ],
    "correctIndex": 0,
    "hint": "Chuyển từ gia công thâm dụng lao động sang công nghệ cao, giá trị gia tăng lớn.",
    "explanation": "Kiến thức nền: khai thác theo chiều sâu đòi hỏi chuyển từ công nghiệp gia công thâm dụng lao động sang công nghiệp có hàm lượng khoa học - công nghệ cao, thân thiện môi trường.\nVì sao đáp án đúng: Đông Nam Bộ có nguồn lao động trình độ cao, hạ tầng tốt, thị trường lớn, trung tâm tài chính - khoa học (TP. Hồ Chí Minh) nên ưu tiên các ngành công nghệ cao, điện tử, bán dẫn, phần mềm, cơ khí chính xác, hóa dầu, năng lượng sạch. Các khu công nghệ cao, khu công nghiệp thế hệ mới, khu công nghiệp sinh thái là động lực chuyển đổi xanh - số.\nVì sao các ý còn lại sai: ngành gây ô nhiễm nặng đi ngược mục tiêu bảo vệ môi trường; khai thác cát, gỗ tự nhiên là khai thác tài nguyên thô, giá trị thấp; may gia công thô thâm dụng lao động, giá trị gia tăng thấp.\nMẹo nhớ: chiều sâu = công nghệ cao + xanh + giá trị gia tăng lớn."
  },
  {
    "id": "G12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bảo vệ môi trường ở Đông Nam Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao trong khai thác lãnh thổ theo chiều sâu ở Đông Nam Bộ phải đặc biệt chú trọng bảo vệ môi trường?",
    "options": [
      "Vì dân cư ở đây quá thưa thớt, công nghiệp ít nên chỉ cần bảo vệ rừng phòng hộ ven biển",
      "Công nghiệp, đô thị dày đặc (nguy cơ ô nhiễm sông Đồng Nai – Sài Gòn), dầu khí dễ tràn dầu",
      "Vì vùng này chưa có khu công nghiệp nào nên môi trường đã hoàn toàn trong sạch, không cần lo",
      "Vì vùng này không có sông ngòi nên nước sinh hoạt phải lấy từ nước biển đã được xử lý"
    ],
    "correctIndex": 1,
    "hint": "Bảo vệ lưu vực sông Đồng Nai – Sài Gòn và hệ sinh thái rừng ngập mặn Cần Giờ.",
    "explanation": "Kiến thức nền: công nghiệp hóa, đô thị hóa nhanh luôn gắn với áp lực lên môi trường nước, không khí, đất và hệ sinh thái.\nVì sao đáp án đúng: Đông Nam Bộ tập trung nhiều khu công nghiệp, khu chế xuất, đô thị lớn, nước thải và khí thải lớn nên nguy cơ ô nhiễm lưu vực sông Đồng Nai - Sài Gòn là rất cao; hoạt động khai thác, vận chuyển dầu khí trên biển, cảng biển dễ gây sự cố tràn dầu; cần bảo vệ rừng ngập mặn Cần Giờ (khu dự trữ sinh quyển thế giới), rừng đầu nguồn và hồ chứa.\nVì sao các ý còn lại sai: vùng có mật độ dân cư và công nghiệp thuộc hàng cao nhất, không phải thưa thớt; vùng có mạng lưới sông ngòi quan trọng (Đồng Nai, Sài Gòn, Vàm Cỏ, sông Bé); vùng có rất nhiều khu công nghiệp.\nMẹo nhớ: càng nhiều nhà máy, đô thị thì càng phải giữ sạch sông, biển."
  },
  {
    "id": "G12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Dịch vụ ở Đông Nam Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong ngành dịch vụ, Đông Nam Bộ giữ vai trò hàng đầu cả nước về:",
    "options": [
      "Chỉ phát triển dịch vụ vận tải đường sông nhỏ lẻ, thiếu các dịch vụ hiện đại",
      "Không có cảng hàng không quốc tế nên thương mại, du lịch kém phát triển",
      "Tài chính – ngân hàng, thương mại, logistics cảng – hàng không, viễn thông, du lịch",
      "Dịch vụ chiếm tỉ trọng nhỏ nhất trong cơ cấu vùng, chủ yếu là buôn bán nhỏ lẻ ở nông thôn"
    ],
    "correctIndex": 2,
    "hint": "TP. Hồ Chí Minh là trung tâm tài chính – thương mại lớn nhất cả nước, có sân bay Tân Sơn Nhất.",
    "explanation": "Kiến thức nền: dịch vụ phát triển mạnh nhất ở nơi có đô thị lớn, dân cư đông, thu nhập cao, sản xuất phát triển và giao thông thuận lợi.\nVì sao đáp án đúng: TP. Hồ Chí Minh là trung tâm tài chính - ngân hàng, thương mại, du lịch lớn nhất cả nước; vùng có cảng hàng không quốc tế Tân Sơn Nhất, cụm cảng Sài Gòn - Cái Mép - Thị Vải, mạng lưới viễn thông hiện đại, nhiều khu thương mại; vì vậy vùng giữ vai trò đầu tàu về dịch vụ hiện đại và logistics.\nVì sao các ý còn lại sai: dịch vụ chiếm tỉ trọng lớn trong GRDP vùng chứ không nhỏ nhất; vùng không chỉ có vận tải sông nhỏ lẻ mà có đủ các loại hình hiện đại; vùng có cảng hàng không quốc tế lớn nhất cả nước (Tân Sơn Nhất).\nMẹo nhớ: Đông Nam Bộ = tiền (tài chính), hàng (thương mại), cảng và sân bay."
  },
  {
    "id": "G12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Điểm nghẽn hạ tầng của Đông Nam Bộ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm nghẽn lớn nhất hiện nay đang được Đông Nam Bộ tập trung tháo gỡ để bứt phá tăng trưởng là:",
    "options": [
      "Không có lực lượng lao động nhập cư nên thiếu nhân lực cho các khu công nghiệp, khu chế xuất lớn",
      "Hạ tầng giao thông kết nối vùng (vành đai, cao tốc, sân bay Long Thành, metro) chưa theo kịp",
      "Thiếu ánh nắng mặt trời nên không phát triển được điện mặt trời và nông nghiệp",
      "Thiếu người tiêu dùng do dân số quá thưa thớt, thị trường nội vùng rất nhỏ"
    ],
    "correctIndex": 1,
    "hint": "Ùn tắc giao thông và thiếu kết nối đồng bộ giữa TP. Hồ Chí Minh với các tỉnh công nghiệp vệ tinh và cảng Cái Mép.",
    "explanation": "Kiến thức nền: khi quy mô kinh tế và dân số tăng nhanh, hạ tầng nếu không theo kịp sẽ trở thành điểm nghẽn, làm tăng chi phí logistics và giảm sức cạnh tranh.\nVì sao đáp án đúng: Đông Nam Bộ có mật độ phương tiện lớn, ùn tắc ở cửa ngõ TP. Hồ Chí Minh; hạ tầng liên vùng (đường vành đai 3, vành đai 4, cao tốc nối Tây Nguyên - Đồng bằng sông Cửu Long, đường bộ ra cảng Cái Mép - Thị Vải, sân bay Long Thành, metro) chưa đồng bộ nên cần đầu tư mạnh để tăng kết nối vùng, giảm chi phí logistics.\nVì sao các ý còn lại sai: vùng có lực lượng lao động nhập cư rất lớn, đó là lợi thế; vùng có nhiều ánh nắng (khí hậu cận xích đạo); vùng có thị trường tiêu thụ lớn nhất cả nước.\nMẹo nhớ: Đông Nam Bộ cần ‘đường’: vành đai, cao tốc, sân bay, metro."
  },
  {
    "id": "G12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hình thành Đồng bằng sông Cửu Long",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồng bằng sông Cửu Long được hình thành chủ yếu từ phù sa của hệ thống sông nào?",
    "options": [
      "Sông Mê Công (sông Tiền và sông Hậu)",
      "Sông Hồng (cùng sông Thái Bình)",
      "Sông Đồng Nai (cùng sông Sài Gòn, sông Bé)",
      "Sông Mã (đồng bằng Thanh Hóa)"
    ],
    "correctIndex": 0,
    "hint": "Châu thổ rộng khoảng 40.000 km², lớn nhất nước ta.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long là châu thổ rộng nhất nước ta (khoảng 40.000 km²), địa hình thấp, bằng phẳng, nhiều kênh rạch, hàng năm có mùa nước nổi.\nVì sao đáp án đúng: sông Mê Công dài và có lưu lượng lớn, mang nhiều phù sa; khi vào lãnh thổ nước ta chia thành sông Tiền và sông Hậu, đổ ra biển Đông bằng nhiều cửa, bồi đắp nên đồng bằng. Vì vậy vùng có đất phù sa màu mỡ và hệ thống kênh rạch chằng chịt.\nVì sao các sông còn lại sai: sông Hồng bồi đắp Đồng bằng sông Hồng; sông Mã bồi đắp đồng bằng Thanh Hóa (Bắc Trung Bộ); sông Đồng Nai bồi đắp phần đồng bằng ở Đông Nam Bộ, quy mô nhỏ hơn nhiều.\nMẹo nhớ: Cửu Long = Mê Công = sông Tiền + sông Hậu."
  },
  {
    "id": "G12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Các nhóm đất ở Đồng bằng sông Cửu Long",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba nhóm đất chính ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Đất phù sa ngọt, đất phèn và đất mặn",
      "Đất xám bạc màu, đất cát và đất đá vôi",
      "Đất đen thảo nguyên và đất pốt-dôn ôn đới",
      "Đất đỏ ba-dan, đất feralit và đất mùn"
    ],
    "correctIndex": 0,
    "hint": "Trong đó đất phèn và đất mặn chiếm hơn một nửa diện tích đồng bằng.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long hình thành bởi phù sa nên đất chủ yếu là đất phù sa, nhưng do địa hình thấp, ảnh hưởng của thủy triều và biển mà hình thành thêm nhóm đất phèn, đất mặn.\nVì sao đáp án đúng: đất phù sa ngọt (khoảng 30%) nằm dọc sông Tiền, sông Hậu, rất màu mỡ; đất phèn (khoảng 40%) tập trung ở vùng trũng như Đồng Tháp Mười, Tứ giác Long Xuyên, bán đảo Cà Mau; đất mặn (khoảng 20%) ở ven biển. Phèn và mặn chiếm tỉ trọng lớn, cần cải tạo để sản xuất.\nVì sao các nhóm còn lại sai: đất ba-dan, feralit, mùn là đặc trưng của vùng đồi núi; đất xám bạc màu thường ở Đông Nam Bộ, đất cát ở ven biển miền Trung; đất đen thảo nguyên là nhóm đất của vùng ôn đới, không có ở nước ta.\nMẹo nhớ: ĐBSCL = ngọt - phèn - mặn."
  },
  {
    "id": "G12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Hạn chế mùa khô ở Đồng bằng sông Cửu Long",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạn chế tự nhiên lớn nhất ảnh hưởng đến sản xuất nông nghiệp và sinh hoạt vào mùa khô ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Thiếu nước ngọt nghiêm trọng, xâm nhập mặn sâu vào nội đồng",
      "Rét đậm, rét hại kéo dài làm chết lúa, hoa màu vụ đông xuân",
      "Lũ quét, sạt lở đất từ núi cao đổ xuống đồng bằng bằng phẳng",
      "Cát bay, cát chảy lấn đồng ruộng ven biển như ở miền Trung"
    ],
    "correctIndex": 0,
    "hint": "Mùa khô nước sông Mê Công xuống thấp, triều cường đẩy nước mặn vào sâu.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long có địa hình thấp, bằng phẳng, bờ biển dài, hệ thống kênh rạch thông ra biển; mùa khô kéo dài 4 - 5 tháng, lượng nước sông Mê Công giảm mạnh.\nVì sao đáp án đúng: khi nước sông xuống thấp, thủy triều và gió chướng đẩy nước mặn vào sâu nội đồng (có năm 60 - 90 km), làm thiếu nước ngọt cho tưới tiêu và sinh hoạt, gây thiệt hại lúa, cây ăn quả; tình trạng này tăng lên do biến đổi khí hậu, nước biển dâng, sụt lún và khai thác nước ngầm.\nVì sao các ý còn lại sai: cát bay là vấn đề ven biển miền Trung; lũ quét xảy ra ở vùng núi dốc phía Bắc và miền Trung chứ không ở đồng bằng bằng phẳng; rét đậm rét hại không xảy ra ở vùng cận xích đạo phía Nam.\nMẹo nhớ: mùa khô ở ĐBSCL = thiếu nước ngọt + mặn xâm nhập."
  },
  {
    "id": "G12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cải tạo đất phèn, đất mặn",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp hàng đầu để cải tạo đất phèn, đất mặn ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Bỏ hoang toàn bộ vùng đất phèn, đất mặn và di dân ra khỏi vùng",
      "Đốt bỏ toàn bộ rừng tràm và rừng ngập mặn để lấy đất canh tác lúa quy mô lớn",
      "Bơm thêm nước biển vào ruộng để hòa loãng độ phèn trong đất",
      "Thủy lợi thau chua, rửa mặn bằng nước ngọt; chọn giống chịu mặn; đổi cơ cấu cây con"
    ],
    "correctIndex": 3,
    "hint": "‘Nước ngọt’ là chìa khóa cải tạo đất phèn và đất mặn.",
    "explanation": "Kiến thức nền: đất phèn chứa nhiều axit sunfuric và muối nhôm, sắt; đất mặn chứa nhiều muối. Muốn sản xuất được phải hạ độ phèn, độ mặn bằng nước ngọt và chọn cây trồng thích hợp.\nVì sao đáp án đúng: hệ thống kênh mương dẫn nước ngọt thau chua, rửa mặn; xây cống, đê bao ngăn mặn mùa khô; chọn giống lúa chịu phèn, chịu mặn; chuyển đổi sang mô hình tôm - lúa, trồng cây ăn quả trên líp, nuôi trồng thủy sản. Nhờ vậy nhiều vùng đất khó như Đồng Tháp Mười, Tứ giác Long Xuyên đã được khai thác hiệu quả.\nVì sao các ý còn lại sai: đốt rừng tràm và rừng ngập mặn làm mất lá chắn sinh thái, tăng phèn và xói lở; bơm thêm nước biển làm tăng độ mặn chứ không hòa loãng phèn; bỏ hoang, di dân là lãng phí tài nguyên đất trong khi vùng đông dân, sản xuất nông - thủy sản chủ lực.\nMẹo nhớ: phèn, mặn = ‘rửa’ bằng nước ngọt."
  },
  {
    "id": "G12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò kinh tế của Đồng bằng sông Cửu Long",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò hàng đầu của Đồng bằng sông Cửu Long trong nền kinh tế Việt Nam là:",
    "options": [
      "Vùng sản xuất lương thực, trái cây và thủy sản xuất khẩu lớn nhất cả nước",
      "Vùng công nghiệp nặng luyện kim, cơ khí chế tạo lớn nhất cả nước",
      "Vùng khai thác than đá và khoáng sản kim loại lớn nhất cả nước",
      "Vùng trồng chè, rau ôn đới và dược liệu cận nhiệt lớn nhất cả nước"
    ],
    "correctIndex": 0,
    "hint": "Đóng góp hơn một nửa sản lượng lúa, phần lớn gạo xuất khẩu và thủy sản nuôi trồng của cả nước.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long có đất phù sa rộng lớn, khí hậu cận xích đạo nóng ẩm, nguồn nước dồi dào, người dân giàu kinh nghiệm sản xuất.\nVì sao đáp án đúng: vùng là ‘vựa lúa’ lớn nhất cả nước (hơn một nửa sản lượng lúa, phần lớn lượng gạo xuất khẩu), là vựa trái cây nhiệt đới (xoài, sầu riêng, bưởi, nhãn...), đồng thời là trung tâm nuôi trồng và chế biến thủy sản lớn nhất (cá tra, tôm). Vùng bảo đảm an ninh lương thực quốc gia.\nVì sao các ý còn lại sai: than đá ở Quảng Ninh; luyện kim cần quặng, than ở miền Bắc, vùng này chủ yếu chế biến nông, thủy sản; chè và cây ôn đới ở miền núi phía Bắc, Lâm Đồng.\nMẹo nhớ: ĐBSCL = lúa - trái cây - thủy sản."
  },
  {
    "id": "G12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Sống chung với lũ",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương châm thích ứng với mùa nước nổi ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Chờ nước rút hoàn toàn rồi mới sản xuất, bỏ trống toàn bộ đất canh tác suốt mùa lũ",
      "‘Sống chung với lũ’ – tận dụng phù sa, nguồn lợi thủy sản, chủ động thoát lũ",
      "Xây đê cao bao bọc kín 100% diện tích đồng bằng như ở Đồng bằng sông Hồng để chống lũ",
      "Phá bỏ toàn bộ kênh rạch để nước lũ tràn tự nhiên ra biển"
    ],
    "correctIndex": 1,
    "hint": "Mùa lũ mang lại phù sa, rửa phèn và nguồn tôm cá tự nhiên dồi dào.",
    "explanation": "Kiến thức nền: mùa lũ ở Đồng bằng sông Cửu Long (khoảng tháng 7 - 11) là mùa nước nổi, lũ lên chậm, rút chậm, ít gây thiệt hại đột ngột như lũ ở miền Trung, đồng thời mang lại nhiều lợi ích.\nVì sao đáp án đúng: nước lũ bồi đắp phù sa, rửa phèn, rửa mặn, vệ sinh đồng ruộng, mang theo nguồn tôm cá tự nhiên dồi dào; do đó phương châm là chủ động sống chung với lũ: xây dựng cụm, tuyến dân cư vượt lũ, bờ bao, chuyển dịch cơ cấu mùa vụ, khai thác nguồn lợi thủy sản, du lịch mùa nước nổi, đồng thời tăng thoát lũ ra biển Tây (vịnh Thái Lan).\nVì sao các ý còn lại sai: đê bao kín 100% làm mất phù sa, ảnh hưởng thoát lũ; chờ lũ rút mới sản xuất là bị động, bỏ phí cả mùa nước nổi; phá kênh rạch làm mất mạng lưới giao thông, tưới tiêu và thoát lũ.\nMẹo nhớ: chủ động ‘sống chung’ vì lũ mang lại phù sa và tôm cá."
  },
  {
    "id": "G12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nguyên nhân sạt lở và sụt lún",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên nhân khiến tình trạng sạt lở bờ sông, bờ biển và sụt lún đất ở Đồng bằng sông Cửu Long ngày càng gia tăng là:",
    "options": [
      "Trồng quá nhiều rừng ngập mặn làm bờ biển bị đẩy lùi vào đất liền nhiều km",
      "Lượng mưa ở miền Bắc tăng mạnh làm mực nước sông Mê Công dâng cao quanh năm, xói bờ liên tục",
      "Xây dựng quá nhiều đường cao tốc làm đất nền bị lún trên diện rộng toàn vùng",
      "Thiếu phù sa thượng nguồn (do đập thủy điện), khai thác cát, nước ngầm quá mức, nước biển dâng"
    ],
    "correctIndex": 3,
    "hint": "Thiếu hụt phù sa bồi đắp kết hợp khai thác nước ngầm làm hạ thấp nền đất.",
    "explanation": "Kiến thức nền: đồng bằng châu thổ tồn tại nhờ cân bằng giữa phù sa bồi đắp và xói lở; nếu phù sa giảm hoặc đất bị lún thì bờ sông, bờ biển lùi vào đất liền.\nVì sao đáp án đúng: các đập thủy điện ở thượng nguồn Mê Công giữ lại phù sa làm lượng phù sa về đồng bằng giảm mạnh; khai thác cát lòng sông quá mức làm lòng sông sâu, bờ mất ổn định; khai thác nước ngầm quá mức làm sụt lún đất; nước biển dâng và triều cường làm trầm trọng thêm xói lở bờ biển.\nVì sao các ý còn lại sai: mưa ở miền Bắc tăng không làm xói bờ quanh năm ở đồng bằng cửa sông; rừng ngập mặn có tác dụng chắn sóng, giữ đất, hạn chế sạt lở chứ không đẩy lùi bờ biển; xây dựng cao tốc không phải nguyên nhân chính của sạt lở, sụt lún trên diện rộng.\nMẹo nhớ: thiếu phù sa + hút cát + bơm nước ngầm + biển dâng = sạt lở, sụt lún."
  },
  {
    "id": "G12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đất phèn ở Đồng bằng sông Cửu Long",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai khu vực đất phèn rộng lớn nhất ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Ven biển Đông (Bến Tre, Trà Vinh, Sóc Trăng)",
      "Dải ven sông Tiền, sông Hậu (An Giang, Đồng Tháp, Vĩnh Long)",
      "Ven biển Bạc Liêu – Cà Mau",
      "Đồng Tháp Mười và Tứ giác Long Xuyên"
    ],
    "correctIndex": 3,
    "hint": "Phân bố ở vùng trũng, ngập lũ phía Bắc và Tây Bắc của đồng bằng.",
    "explanation": "Kiến thức nền: đất phèn hình thành ở vùng trũng, đọng nước lâu, chứa nhiều vật chất hữu cơ và sunfua; khi khô sẽ oxi hóa tạo axit gây chua.\nVì sao đáp án đúng: Đồng Tháp Mười và Tứ giác Long Xuyên là hai vùng trũng rộng lớn, ngập lũ sâu và lâu, tập trung diện tích đất phèn lớn nhất đồng bằng; cần thau chua, rửa phèn bằng hệ thống kênh mương để đưa vào sản xuất lúa, cây ăn quả và nuôi trồng.\nVì sao các khu vực còn lại sai: dải ven sông Tiền, sông Hậu là đất phù sa ngọt màu mỡ nhất; ven biển Đông (Bến Tre, Trà Vinh, Sóc Trăng) và ven biển Bạc Liêu - Cà Mau chủ yếu chịu ảnh hưởng của thủy triều, là vùng đất mặn.\nMẹo nhớ: phèn = vùng trũng phía Bắc, Tây Bắc; mặn = ven biển; ngọt = ven sông."
  },
  {
    "id": "G12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò rừng tràm và rừng ngập mặn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vai trò của rừng tràm (U Minh, Tràm Chim...) và rừng ngập mặn ven biển ở Đồng bằng sông Cửu Long là:",
    "options": [
      "Cân bằng sinh thái, bảo vệ đa dạng sinh học, chống xói lở, hạn chế xâm nhập mặn",
      "Làm tăng độ phèn của đất và giảm diện tích canh tác lúa của vùng",
      "Chỉ để lấy gỗ làm than củi, không có giá trị sinh thái hay phòng hộ đáng kể",
      "Ngăn cản tàu thuyền đánh cá, cản trở giao thông đường thủy và làm giảm nguồn lợi thủy sản"
    ],
    "correctIndex": 0,
    "hint": "Lá phổi xanh và lá chắn sinh thái cho vùng đất ngập nước.",
    "explanation": "Kiến thức nền: rừng tràm mọc trên đất phèn, đất ngập nước; rừng ngập mặn (đước, mắm, sú, vẹt) mọc ở bãi triều ven biển, cửa sông.\nVì sao đáp án đúng: rừng tràm giữ nước, lọc nước, điều hòa khí hậu, hạn chế cháy nổ than bùn, làm nơi sống của nhiều loài chim, cá (vườn quốc gia U Minh Thượng, Tràm Chim); rừng ngập mặn chắn sóng, giữ đất, chống xói lở bờ biển, giảm tác động của bão, hạn chế xâm nhập mặn, là nơi sinh sản của tôm, cua, cá.\nVì sao các ý còn lại sai: rừng không cản trở đánh cá mà còn là nơi sinh sản của tôm, cá, bảo vệ nguồn lợi thủy sản; rừng có giá trị sinh thái, phòng hộ lớn hơn nhiều so với lấy củi; rừng tràm giúp cải tạo đất phèn chứ không làm tăng độ phèn.\nMẹo nhớ: rừng tràm = giữ nước; rừng ngập mặn = chắn sóng, giữ đất."
  },
  {
    "id": "G12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị quyết 120 về phát triển bền vững Đồng bằng sông Cửu Long",
    "category": "exam",
    "difficulty": "hard",
    "question": "Theo Nghị quyết 120/NQ-CP của Chính phủ về phát triển bền vững Đồng bằng sông Cửu Long thích ứng với biến đổi khí hậu, định hướng trọng tâm trong nông nghiệp là:",
    "options": [
      "Chỉ độc canh cây lúa bằng mọi giá để tối đa sản lượng, bất chấp xâm nhập mặn và biến đổi khí hậu",
      "Chuyển từ tư duy sản xuất nông nghiệp sang kinh tế nông nghiệp; nước mặn, lợ, ngọt đều là tài nguyên",
      "Di dời toàn bộ dân cư khỏi Đồng bằng sông Cửu Long để tránh nước biển dâng và xâm nhập mặn",
      "Ngừng hoàn toàn nghề nuôi trồng thủy sản nước lợ để tập trung bảo vệ toàn bộ nguồn nước ngọt cho lúa"
    ],
    "correctIndex": 1,
    "hint": "Thuận thiên và đa dạng hóa sinh kế theo ba vùng sinh thái (ngọt, lợ, mặn).",
    "explanation": "Kiến thức nền: Nghị quyết 120/NQ-CP (năm 2017) đề ra quan điểm phát triển bền vững Đồng bằng sông Cửu Long theo hướng ‘thuận thiên’: tôn trọng quy luật tự nhiên, lấy phát triển bền vững làm trung tâm, thích ứng biến đổi khí hậu, nước biển dâng.\nVì sao đáp án đúng: nghị quyết yêu cầu chuyển từ tư duy sản xuất nông nghiệp thuần túy (chạy theo sản lượng lúa) sang tư duy kinh tế nông nghiệp (theo chuỗi giá trị, theo nhu cầu thị trường); xem nước mặn, nước lợ, nước ngọt đều là tài nguyên, phát triển theo ba vùng sinh thái (ngọt, lợ, mặn) với các mô hình lúa - tôm, cây ăn quả, thủy sản phù hợp từng vùng.\nVì sao các ý còn lại sai: thủy sản là thế mạnh nên phải phát triển chứ không ngừng; độc canh lúa kém hiệu quả, dễ rủi ro khi xâm nhập mặn, trái với đa dạng hóa; không di dời toàn bộ dân cư mà bố trí lại dân cư, thích ứng với lũ và biến đổi khí hậu.\nMẹo nhớ: thuận thiên = nước nào cũng là tài nguyên; ngọt trồng lúa, lợ nuôi tôm, mặn nuôi biển."
  },
  {
    "id": "G12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bốn ngành kinh tế biển trọng điểm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước ta có 4 ngành kinh tế biển trọng điểm gồm:",
    "options": [
      "Thủy sản; du lịch biển đảo; khoáng sản biển (dầu khí); giao thông vận tải biển",
      "Công nghiệp luyện kim; điện tử; dệt may; chế biến lương thực ven biển",
      "Trồng cà phê; làm gốm; khai thác bô-xít; sản xuất dệt may ở ven biển",
      "Trồng lúa nước; chăn nuôi trâu, bò; khai thác than; sản xuất xi măng ở các vùng ven biển"
    ],
    "correctIndex": 0,
    "hint": "Bốn trụ cột phát triển tổng hợp kinh tế biển: sinh vật biển, du lịch, khoáng sản biển và giao thông.",
    "explanation": "Kiến thức nền: biển Đông giàu tài nguyên sinh vật, khoáng sản (dầu khí, ti-tan, muối), nhiều bãi biển đẹp và nằm trên tuyến hàng hải quốc tế. Trên cơ sở đó, nước ta xác định bốn ngành kinh tế biển trọng điểm: khai thác, nuôi trồng, chế biến hải sản; du lịch biển - đảo; khai thác, chế biến khoáng sản biển (chủ yếu dầu khí); giao thông vận tải biển.\nVì sao đáp án đúng: bốn ngành này gắn trực tiếp với tài nguyên và vị trí của biển, đóng góp lớn cho GDP và xuất khẩu.\nVì sao các nhóm còn lại sai: trồng lúa, chăn nuôi, khai thác than, xi măng chủ yếu gắn với đất liền; luyện kim, điện tử, dệt may, chế biến lương thực là công nghiệp đất liền, không dựa vào tài nguyên biển; cà phê, gốm, bô-xít là ngành vùng núi, cao nguyên.\nMẹo nhớ: Hải sản - Du lịch - Dầu khí - Vận tải biển (4 chữ H - D - D - V)."
  },
  {
    "id": "G12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ thống đảo và quần đảo của Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ thống đảo của nước ta có đặc điểm nào sau đây?",
    "options": [
      "Chỉ có vài chục đảo, tập trung ở vùng biển Đông Nam Bộ, không có quần đảo xa bờ nào trên Biển Đông",
      "Hơn 10.000 đảo phân bố đều sát đất liền dọc bờ biển, không có đảo xa bờ",
      "Phần lớn là đảo san hô có dân cư đông đúc, tập trung chủ yếu ở vịnh Thái Lan",
      "Hàng nghìn đảo lớn nhỏ, nhiều ở vịnh Bắc Bộ, Nam Trung Bộ, Kiên Giang; có hai quần đảo xa bờ"
    ],
    "correctIndex": 3,
    "hint": "Các đảo tập trung nhiều ở vùng biển Quảng Ninh – Hải Phòng và Nam Trung Bộ – Kiên Giang.",
    "explanation": "Kiến thức nền: vùng biển nước ta có hàng nghìn đảo lớn nhỏ, gồm đảo ven bờ (tập trung nhiều ở vịnh Bắc Bộ như Vân Đồn, Cô Tô, Cát Bà, Bạch Long Vĩ; ở Nam Trung Bộ như Lý Sơn, Phú Quý; ở vịnh Thái Lan như Phú Quốc, Thổ Chu) và hai quần đảo xa bờ là Hoàng Sa, Trường Sa.\nVì sao đáp án đúng: đúng với thực tế phân bố và cấu trúc của hệ thống đảo, trong đó hai quần đảo xa bờ có ý nghĩa chiến lược đặc biệt về quốc phòng, kinh tế biển.\nVì sao các ý còn lại sai: số đảo là hàng nghìn chứ không chỉ vài chục, và không tập trung ở Đông Nam Bộ; đảo san hô có dân cư đông là sai, phần lớn đảo nhỏ, ít hoặc không có dân; con số trên 10.000 đảo và việc không có đảo xa bờ đều không đúng với Việt Nam.\nMẹo nhớ: đảo ven bờ nhiều ở Bắc Bộ - Nam Bộ; đảo xa bờ là Hoàng Sa, Trường Sa."
  },
  {
    "id": "G12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vùng đặc quyền kinh tế theo UNCLOS 1982",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo Công ước Liên Hợp Quốc về Luật Biển năm 1982 (UNCLOS 1982), vùng đặc quyền kinh tế của nước ta rộng:",
    "options": [
      "200 hải lí tính từ đường cơ sở",
      "350 hải lí tính từ đường cơ sở (giới hạn tối đa của thềm lục địa)",
      "24 hải lí tính từ đường cơ sở (gồm lãnh hải và vùng tiếp giáp)",
      "12 hải lí tính từ đường cơ sở (chính là lãnh hải)"
    ],
    "correctIndex": 0,
    "hint": "Lãnh hải rộng 12 hải lí; vùng tiếp giáp lãnh hải rộng 12 hải lí tiếp theo; vùng đặc quyền kinh tế rộng hơn nhiều.",
    "explanation": "Kiến thức nền: các vùng biển theo UNCLOS 1982 tính từ đường cơ sở: nội thủy (bên trong đường cơ sở); lãnh hải rộng 12 hải lí; vùng tiếp giáp lãnh hải rộng 12 hải lí tiếp liền (đến 24 hải lí); vùng đặc quyền kinh tế rộng 200 hải lí; thềm lục địa có thể mở rộng hơn tùy điều kiện địa chất.\nVì sao đáp án đúng: vùng đặc quyền kinh tế nằm ngoài lãnh hải và tiếp giáp lãnh hải, hợp với lãnh hải thành vùng biển rộng 200 hải lí tính từ đường cơ sở; ở đây quốc gia ven biển có chủ quyền về kinh tế (thăm dò, khai thác, bảo vệ tài nguyên), còn các nước khác được tự do hàng hải, hàng không.\nVì sao các số khác sai: 12 hải lí là chiều rộng lãnh hải; 24 hải lí là giới hạn ngoài của vùng tiếp giáp; 350 hải lí là giới hạn tối đa của thềm lục địa mở rộng, không phải của vùng đặc quyền kinh tế.\nMẹo nhớ: 12 - 12 - 200: lãnh hải 12, tiếp giáp thêm 12, đặc quyền kinh tế 200."
  },
  {
    "id": "G12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đảo lớn nhất Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Đảo lớn nhất của Việt Nam, có sân bay quốc tế và nằm trong vịnh Thái Lan, là:",
    "options": [
      "Đảo Phú Quốc",
      "Đảo Côn Sơn (Côn Đảo, ngoài khơi Đông Nam Bộ)",
      "Đảo Lý Sơn (ngoài khơi Quảng Ngãi)",
      "Đảo Cát Bà (vịnh Bắc Bộ, Hải Phòng)"
    ],
    "correctIndex": 0,
    "hint": "Được mệnh danh là ‘Đảo Ngọc’, nổi tiếng với nước mắm và hồ tiêu.",
    "explanation": "Kiến thức nền: nước ta có nhiều đảo ven bờ; về diện tích, đảo lớn nhất là Phú Quốc (khoảng 570 - 590 km²), nằm trong vịnh Thái Lan, phía tây nam đất nước.\nVì sao đáp án đúng: Phú Quốc có diện tích lớn nhất, có sân bay quốc tế, là trung tâm du lịch biển đảo, nuôi ngọc trai, sản xuất nước mắm, hồ tiêu; đồng thời có vị trí quan trọng về quốc phòng ở phía tây nam.\nVì sao các đảo còn lại sai: Cát Bà là đảo lớn nhất vịnh Bắc Bộ nhưng nhỏ hơn rất nhiều; Côn Sơn (Côn Đảo) chỉ khoảng 50 km² và nằm ở Biển Đông phía Nam; Lý Sơn là đảo nhỏ (khoảng 10 km²) ngoài khơi Quảng Ngãi.\nMẹo nhớ: ‘lớn nhất - phía tây nam - Đảo Ngọc’ = Phú Quốc."
  },
  {
    "id": "G12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Phát triển tổng hợp kinh tế biển",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao phải phát triển tổng hợp kinh tế biển thay vì chỉ phát triển đơn lẻ một ngành?",
    "options": [
      "Để các ngành cạnh tranh loại bỏ nhau, chỉ giữ lại ngành có lợi nhuận cao nhất",
      "Vì biển nước ta chỉ có tài nguyên khoáng sản, không có tài nguyên sinh vật",
      "Vì riêng ngành du lịch đã đem lại đủ lợi nhuận, các ngành khác không cần thiết",
      "Các ngành có quan hệ chặt chẽ, hỗ trợ nhau và cùng bảo vệ môi trường biển bền vững"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: phát triển dầu khí và vận tải biển cần đi đôi với bảo vệ môi trường cho du lịch và thủy sản.",
    "explanation": "Kiến thức nền: tài nguyên biển, đảo phong phú nhưng các hoạt động khai thác tác động qua lại lẫn nhau và dùng chung một môi trường biển.\nVì sao đáp án đúng: các ngành thủy sản, du lịch, dầu khí, giao thông biển có mối liên hệ chặt chẽ (cảng phục vụ cả xuất khẩu thủy sản lẫn dầu khí; du lịch cần biển sạch), nên phát triển đồng bộ giúp tối ưu hiệu quả kinh tế, hạn chế xung đột lợi ích, bảo vệ môi trường biển và đảm bảo phát triển bền vững; đồng thời gắn với quốc phòng - an ninh.\nVì sao các ý còn lại sai: các ngành bổ trợ chứ không loại bỏ nhau; biển nước ta có cả tài nguyên sinh vật (cá, tôm, san hô) lẫn khoáng sản; phát triển một ngành duy nhất là rủi ro cao và làm suy kiệt tài nguyên.\nMẹo nhớ: kinh tế biển = ‘tổng hợp’ vì cùng dùng một biển."
  },
  {
    "id": "G12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ý nghĩa chiến lược của đảo và quần đảo",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa chiến lược về an ninh – quốc phòng của hệ thống đảo và hai quần đảo Hoàng Sa, Trường Sa là:",
    "options": [
      "Ngăn cản tàu thuyền trong nước ra khơi để bảo vệ nguồn lợi thủy sản ven bờ khỏi khai thác quá mức",
      "Chủ yếu làm nơi nghỉ dưỡng, không có giá trị về quốc phòng – an ninh",
      "Hệ thống tiền tiêu bảo vệ sườn phía Đông, cơ sở khẳng định chủ quyền vùng biển rộng",
      "Chỉ có ý nghĩa kinh tế vì quốc phòng do đất liền và hải quân đảm nhiệm"
    ],
    "correctIndex": 2,
    "hint": "Các đảo và quần đảo là phên dậu bảo vệ đất liền từ xa.",
    "explanation": "Kiến thức nền: các đảo và quần đảo là điểm tựa để xác lập đường cơ sở, vùng biển và thềm lục địa theo luật quốc tế.\nVì sao đáp án đúng: hệ thống đảo, quần đảo (nhất là Hoàng Sa, Trường Sa) tạo thành tuyến tiền tiêu bảo vệ sườn phía Đông đất nước, là cơ sở để khẳng định chủ quyền đối với vùng biển rộng lớn, kiểm soát các tuyến hàng hải, bảo vệ thềm lục địa và nguồn tài nguyên.\nVì sao các ý còn lại sai: các đảo là hậu cần cho ngư dân vươn khơi chứ không ngăn tàu thuyền ra khơi; ngoài du lịch, đảo có vai trò quốc phòng rất lớn; không thể nói chỉ có ý nghĩa kinh tế vì đảo xa bờ là tiền đồn của Tổ quốc.\nMẹo nhớ: đảo = tiền tiêu; chủ quyền biển bắt đầu từ đảo."
  },
  {
    "id": "G12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đảo tiêu biểu ở vịnh Bắc Bộ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các đảo tiêu biểu ở vịnh Bắc Bộ gồm:",
    "options": [
      "Cô Tô, Vân Đồn (Quảng Ninh), Cát Bà, Bạch Long Vĩ (Hải Phòng)",
      "Hoàng Sa, Trường Sa, Song Tử Tây, Sinh Tồn (Biển Đông)",
      "Lý Sơn, Cù Lao Chàm, Phú Quý, Cù Lao Xanh (Nam Trung Bộ)",
      "Côn Đảo, Phú Quốc, Thổ Chu, Nam Du (vịnh Thái Lan, Nam Bộ)"
    ],
    "correctIndex": 0,
    "hint": "Nằm ở phía Đông Bắc, thuộc Quảng Ninh và Hải Phòng.",
    "explanation": "Kiến thức nền: vịnh Bắc Bộ ở phía Bắc Biển Đông, có nhiều đảo ven bờ thuộc Quảng Ninh và Hải Phòng. Quần đảo Cô Tô, Vân Đồn (Quảng Ninh), đảo Cát Bà và đảo Bạch Long Vĩ (Hải Phòng) là các đảo tiêu biểu, có vai trò kinh tế - quốc phòng quan trọng.\nVì sao đáp án đúng: đây là các đảo nằm trong vịnh Bắc Bộ, phát triển du lịch, nuôi trồng, đánh bắt hải sản và là tiền tiêu ở phía Đông Bắc.\nVì sao các nhóm còn lại sai: Côn Đảo, Phú Quốc, Thổ Chu, Nam Du thuộc vùng biển phía Nam (Đông Nam Bộ, vịnh Thái Lan); Lý Sơn, Cù Lao Chàm, Phú Quý, Cù Lao Xanh thuộc vùng biển Trung Bộ; Hoàng Sa, Trường Sa là hai quần đảo xa bờ ở giữa Biển Đông.\nMẹo nhớ: vịnh Bắc Bộ = Quảng Ninh, Hải Phòng."
  },
  {
    "id": "G12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ môi trường biển đảo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biện pháp quan trọng nhất để bảo vệ môi trường biển đảo nước ta hiện nay là:",
    "options": [
      "Cấm toàn bộ hoạt động du lịch và đánh bắt hải sản trên mọi vùng biển, đảo ven bờ của cả nước",
      "Khai thác san hô và sinh vật biển quý hiếm làm hàng lưu niệm để tăng thu nhập",
      "Xả toàn bộ rác thải đô thị ra biển khơi để giảm áp lực chôn lấp trên đất liền",
      "Kiểm soát chất thải từ đất liền, tàu biển; phòng tràn dầu; phục hồi san hô, rừng ngập mặn"
    ],
    "correctIndex": 3,
    "hint": "Phần lớn ô nhiễm biển có nguồn gốc từ đất liền, cùng chất thải nhựa và sự cố tràn dầu.",
    "explanation": "Kiến thức nền: môi trường biển đang bị đe dọa bởi chất thải từ đất liền (nước thải, rác nhựa), hoạt động tàu thuyền, sự cố tràn dầu, khai thác quá mức; các hệ sinh thái san hô, cỏ biển, rừng ngập mặn suy giảm.\nVì sao đáp án đúng: kiểm soát nguồn thải từ đất liền và tàu biển, phòng ngừa, ứng phó sự cố tràn dầu, phục hồi san hô - rừng ngập mặn, giảm rác thải nhựa là các giải pháp trực tiếp, bền vững, vừa bảo vệ tài nguyên vừa phục vụ du lịch, thủy sản.\nVì sao các ý còn lại sai: cấm toàn bộ du lịch và đánh bắt là cực đoan, không khả thi, ảnh hưởng sinh kế của hàng triệu người; xả rác ra biển làm ô nhiễm nặng thêm; khai thác san hô làm lưu niệm hủy hoại hệ sinh thái.\nMẹo nhớ: giữ biển sạch bắt đầu từ ‘cắt nguồn thải từ đất liền’."
  },
  {
    "id": "G12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đưa dân ra đảo, kết hợp kinh tế và quốc phòng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc đưa dân ra sinh sống ổn định, xây dựng điện – đường – trường – trạm trên các đảo (như Trường Sa, Phú Quý, Lý Sơn, Cồn Cỏ) có ý nghĩa:",
    "options": [
      "Kết hợp phát triển kinh tế – xã hội biển đảo với củng cố quốc phòng – an ninh trên biển",
      "Làm cạn kiệt nguồn nước ngọt trên đất liền và gây áp lực lên tài nguyên ven bờ của cả nước và các vùng lân cận",
      "Làm giảm sản lượng đánh bắt xa bờ vì ngư dân chuyển sang làm dịch vụ trên đảo",
      "Chỉ mang ý nghĩa du lịch ngắn hạn, không tác động đến quốc phòng – an ninh"
    ],
    "correctIndex": 0,
    "hint": "Hậu cần nghề cá và điểm tựa cho ngư dân vươn khơi bám biển.",
    "explanation": "Kiến thức nền: dân cư và hạ tầng trên đảo giúp các đảo trở thành căn cứ hậu cần, nơi trú tránh bão và cung ứng nhiên liệu, nước ngọt, y tế cho ngư dân.\nVì sao đáp án đúng: người dân định cư lâu dài, có điện - đường - trường - trạm giúp phát triển kinh tế biển (đánh bắt xa bờ, du lịch, dịch vụ hậu cần nghề cá), đồng thời khẳng định chủ quyền liên tục, hòa bình và củng cố thế trận quốc phòng - an ninh trên biển.\nVì sao các ý còn lại sai: nước ngọt trên đảo có hệ thống riêng, không làm cạn nguồn nước đất liền; hậu cần trên đảo giúp tăng chứ không giảm sản lượng đánh bắt xa bờ; ý nghĩa của chính sách này là lâu dài về kinh tế, xã hội, quốc phòng chứ không chỉ du lịch ngắn hạn.\nMẹo nhớ: dân bám đảo - đảo giữ biển - biển giữ nước."
  },
  {
    "id": "G12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quan điểm giải quyết tranh chấp Biển Đông",
    "category": "exam",
    "difficulty": "hard",
    "question": "Quan điểm nhất quán của Việt Nam trong giải quyết các tranh chấp trên Biển Đông là:",
    "options": [
      "Sử dụng vũ lực trước để giải quyết nhanh mọi bất đồng trên biển",
      "Đóng cửa Biển Đông, không cho tàu thuyền quốc tế đi qua vùng biển Việt Nam",
      "Từ bỏ chủ quyền đối với các quần đảo xa bờ để tránh căng thẳng với các nước",
      "Giải quyết hòa bình trên cơ sở luật pháp quốc tế, nhất là UNCLOS 1982"
    ],
    "correctIndex": 3,
    "hint": "Tuân thủ Hiến chương Liên Hợp Quốc và Công ước Luật Biển 1982.",
    "explanation": "Kiến thức nền: Biển Đông là vùng biển có vị trí chiến lược, nhiều quốc gia có tranh chấp; Việt Nam có đầy đủ cơ sở pháp lí và bằng chứng lịch sử về chủ quyền đối với Hoàng Sa, Trường Sa và quyền chủ quyền, quyền tài phán ở vùng biển theo UNCLOS 1982.\nVì sao đáp án đúng: Việt Nam kiên trì giải quyết bất đồng bằng biện pháp hòa bình, dựa trên luật pháp quốc tế (Hiến chương Liên Hợp Quốc, UNCLOS 1982), thúc đẩy đàm phán, xây dựng Bộ quy tắc ứng xử ở Biển Đông (COC), bảo đảm hòa bình, ổn định, an ninh, an toàn hàng hải, hàng không.\nVì sao các ý còn lại sai: từ bỏ chủ quyền là trái lợi ích dân tộc và luật pháp; đóng cửa Biển Đông đi ngược quyền tự do hàng hải theo UNCLOS và lợi ích thương mại của chính Việt Nam; dùng vũ lực trước trái với đường lối hòa bình, hợp tác.\nMẹo nhớ: lập trường ‘hòa bình - luật pháp - đối thoại’."
  },
  {
    "id": "G12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Số vùng kinh tế trọng điểm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện nay nước ta có mấy vùng kinh tế trọng điểm?",
    "options": [
      "4 vùng (Bắc Bộ, miền Trung, phía Nam, Đồng bằng sông Cửu Long)",
      "3 vùng (Bắc Bộ, miền Trung, phía Nam) như giai đoạn đầu quy hoạch",
      "5 vùng (thêm Tây Nguyên làm vùng kinh tế trọng điểm thứ năm)",
      "6 vùng (trùng với sáu vùng kinh tế – xã hội của cả nước)"
    ],
    "correctIndex": 0,
    "hint": "Trải đều từ Bắc vào Nam theo trục kinh tế cả nước.",
    "explanation": "Kiến thức nền: vùng kinh tế trọng điểm là vùng được ưu tiên đầu tư, có tiềm năng phát triển nhanh, hạt nhân là các đô thị lớn, có sức lan tỏa. Ban đầu có 3 vùng (Bắc Bộ, miền Trung, phía Nam), sau đó bổ sung vùng Đồng bằng sông Cửu Long.\nVì sao đáp án đúng: hiện nay có 4 vùng kinh tế trọng điểm: Bắc Bộ, miền Trung, phía Nam và Đồng bằng sông Cửu Long; mỗi vùng có hạt nhân phát triển là các thành phố lớn (Hà Nội, Đà Nẵng, TP. Hồ Chí Minh, Cần Thơ).\nVì sao các phương án còn lại sai: 3 vùng là số lượng của giai đoạn đầu, trước khi bổ sung vùng Đồng bằng sông Cửu Long; Tây Nguyên không được xếp là vùng kinh tế trọng điểm; 6 là số vùng kinh tế - xã hội của cả nước chứ không phải số vùng kinh tế trọng điểm.\nMẹo nhớ: Bắc - Trung - Nam - Cửu Long = 4 vùng."
  },
  {
    "id": "G12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vùng kinh tế trọng điểm phía Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vùng kinh tế trọng điểm nào đóng góp tỉ trọng GDP và thu ngân sách lớn nhất cả nước?",
    "options": [
      "Vùng kinh tế trọng điểm Bắc Bộ (Hà Nội – Hải Phòng – Quảng Ninh)",
      "Vùng kinh tế trọng điểm Đồng bằng sông Cửu Long (Cần Thơ làm hạt nhân)",
      "Vùng kinh tế trọng điểm miền Trung (Đà Nẵng làm hạt nhân)",
      "Vùng kinh tế trọng điểm phía Nam"
    ],
    "correctIndex": 3,
    "hint": "Hạt nhân là Thành phố Hồ Chí Minh cùng các tỉnh công nghiệp lân cận.",
    "explanation": "Kiến thức nền: vùng kinh tế trọng điểm phía Nam gồm TP. Hồ Chí Minh, Bình Dương, Đồng Nai, Bà Rịa - Vũng Tàu, Tây Ninh, Bình Phước, Long An, Tiền Giang (theo quy hoạch dùng trong sách giáo khoa), là vùng có kinh tế năng động nhất.\nVì sao đáp án đúng: vùng tập trung nhiều khu công nghiệp, cảng biển nước sâu (Cái Mép - Thị Vải), trung tâm tài chính - thương mại (TP. Hồ Chí Minh), thu hút nhiều FDI nên đóng góp tỉ trọng GDP và thu ngân sách lớn nhất cả nước.\nVì sao các vùng còn lại sai: vùng Bắc Bộ có quy mô lớn thứ hai; vùng Đồng bằng sông Cửu Long mạnh về nông - thủy sản nhưng quy mô công nghiệp, dịch vụ nhỏ hơn; vùng miền Trung có quy mô kinh tế nhỏ hơn hẳn.\nMẹo nhớ: phía Nam = đầu tàu kinh tế cả nước."
  },
  {
    "id": "G12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Đặc trưng của vùng kinh tế trọng điểm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc trưng cơ bản của một vùng kinh tế trọng điểm là:",
    "options": [
      "Hội tụ đủ thế mạnh, tăng trưởng cao, thu hút đầu tư mạnh, có sức lan tỏa",
      "Có mật độ dân số thấp nhất cả nước, chủ yếu là kinh tế hộ gia đình",
      "Không có đô thị lớn, dân cư thưa thớt, kinh tế chủ yếu dựa vào khai thác thô",
      "Chỉ phát triển nông nghiệp tự cung tự cấp, ít liên hệ với các vùng khác"
    ],
    "correctIndex": 0,
    "hint": "Là vùng động lực dẫn dắt tăng trưởng kinh tế quốc gia.",
    "explanation": "Kiến thức nền: vùng kinh tế trọng điểm là vùng lãnh thổ được Nhà nước ưu tiên đầu tư, có vị trí thuận lợi, tài nguyên và lao động chất lượng, có hạt nhân là các đô thị lớn và tạo sức lan tỏa cho các vùng lân cận.\nVì sao đáp án đúng: vùng kinh tế trọng điểm có hạ tầng đồng bộ, cơ cấu ngành hiện đại, tăng trưởng nhanh hơn mức bình quân, thu hút mạnh vốn đầu tư và có tác động thúc đẩy các vùng khác phát triển (tạo thị trường, việc làm, chuyển giao công nghệ).\nVì sao các ý còn lại sai: kinh tế tự cung tự cấp, ít liên hệ không phải đặc trưng của vùng động lực; vùng kinh tế trọng điểm gắn với các đô thị lớn chứ không phải thưa dân; mật độ dân số cao chứ không thấp nhất, kinh tế chủ yếu là công nghiệp, dịch vụ chứ không phải hộ gia đình.\nMẹo nhớ: trọng điểm = vùng ‘đầu tàu’ có sức lan tỏa."
  },
  {
    "id": "G12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hạt nhân của vùng kinh tế trọng điểm Bắc Bộ",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạt nhân của Vùng kinh tế trọng điểm Bắc Bộ là:",
    "options": [
      "Thái Nguyên – Bắc Kạn – Cao Bằng",
      "Sơn La – Điện Biên – Lai Châu",
      "Thanh Hóa – Nghệ An – Hà Tĩnh",
      "Hà Nội – Hải Phòng – Quảng Ninh"
    ],
    "correctIndex": 3,
    "hint": "Ba cực: Thủ đô, một cảng biển cửa ngõ phía Bắc và một tỉnh ven vịnh có nhiều than, du lịch.",
    "explanation": "Kiến thức nền: hạt nhân của vùng là các đô thị lớn, có sức hút và lan tỏa mạnh. Vùng kinh tế trọng điểm Bắc Bộ gồm Hà Nội, Hải Phòng, Quảng Ninh, Hải Dương, Hưng Yên, Vĩnh Phúc, Bắc Ninh (theo cách xác định trong sách giáo khoa).\nVì sao đáp án đúng: Hà Nội là trung tâm chính trị - kinh tế - khoa học; Hải Phòng có cảng cửa ngõ, công nghiệp; Quảng Ninh có cảng nước sâu, du lịch Hạ Long, than. Ba cực này tạo thành tam giác tăng trưởng của vùng.\nVì sao các bộ ba còn lại sai: Thanh Hóa - Nghệ An - Hà Tĩnh thuộc Bắc Trung Bộ; Sơn La - Điện Biên - Lai Châu thuộc Tây Bắc; Thái Nguyên - Bắc Kạn - Cao Bằng thuộc Đông Bắc - các tỉnh miền núi, không thuộc hạt nhân vùng.\nMẹo nhớ: Thủ đô - cảng - vịnh = Hà Nội - Hải Phòng - Quảng Ninh."
  },
  {
    "id": "G12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vùng kinh tế trọng điểm miền Trung",
    "category": "application",
    "difficulty": "medium",
    "question": "Thế mạnh nổi bật riêng có của Vùng kinh tế trọng điểm miền Trung (Huế, Đà Nẵng, Quảng Nam, Quảng Ngãi, Bình Định) là:",
    "options": [
      "Cầu nối Bắc – Nam, cửa ngõ ra biển của Tây Nguyên, nhiều cảng nước sâu và di sản",
      "Đất phù sa lớn nhất nước và sản lượng lúa cao nhất nước, xuất khẩu gạo",
      "Đông dân nhất cả nước, nhiều khu công nghiệp công nghệ cao quy mô lớn",
      "Trữ lượng dầu khí và than đá lớn nhất cả nước, công nghiệp khai khoáng mạnh"
    ],
    "correctIndex": 0,
    "hint": "Cụm cảng Chân Mây, Tiên Sa, Dung Quất, Quy Nhơn và chuỗi di sản Huế – Hội An – Mỹ Sơn.",
    "explanation": "Kiến thức nền: vùng kinh tế trọng điểm miền Trung nằm ở giữa đất nước, trên trục Bắc - Nam, phía Tây là Tây Nguyên và Lào, phía Đông là Biển Đông.\nVì sao đáp án đúng: vùng là cầu nối giữa Bắc và Nam, là cửa ngõ ra biển của Tây Nguyên và hành lang Đông - Tây (qua Lào), có nhiều cảng nước sâu (Chân Mây, Tiên Sa, Dung Quất, Quy Nhơn), khu kinh tế Dung Quất (lọc hóa dầu) và nhiều di sản (Huế, Hội An, Mỹ Sơn) nên mạnh về kinh tế biển, du lịch.\nVì sao các ý còn lại sai: đất phù sa rộng và sản lượng lúa lớn nhất là của Đồng bằng sông Cửu Long; dầu khí nằm ở thềm lục địa phía Nam, than đá ở Quảng Ninh; đông dân nhất và nhiều khu công nghiệp công nghệ cao nhất là của Đông Nam Bộ, Đồng bằng sông Hồng.\nMẹo nhớ: miền Trung = cầu nối, cửa ngõ ra biển, di sản."
  },
  {
    "id": "G12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vùng kinh tế trọng điểm Đồng bằng sông Cửu Long",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng kinh tế trọng điểm Đồng bằng sông Cửu Long (Cần Thơ, An Giang, Kiên Giang, Cà Mau) có định hướng chuyên môn hóa hàng đầu là:",
    "options": [
      "Lắp ráp ô tô tải trọng lớn, luyện thép và cơ khí chế tạo nặng phục vụ cả nước và xuất khẩu",
      "Trồng cà phê, cao su và khai thác bô-xít quy mô lớn trên các cao nguyên",
      "Khai thác than đá, luyện kim đen, hóa chất cơ bản phục vụ cả nước",
      "Chế biến lương thực, thủy sản, nông nghiệp công nghệ cao, kinh tế biển (Phú Quốc)"
    ],
    "correctIndex": 3,
    "hint": "Lấy thành phố Cần Thơ làm trung tâm động lực của vùng.",
    "explanation": "Kiến thức nền: Đồng bằng sông Cửu Long là vựa lúa, trái cây, thủy sản lớn nhất nước, có bờ biển dài, nhiều đảo (Phú Quốc), thuận lợi cho kinh tế biển, du lịch sinh thái.\nVì sao đáp án đúng: vùng tập trung phát triển nông - thủy sản hàng hóa quy mô lớn gắn với công nghiệp chế biến, nông nghiệp công nghệ cao, logistics, du lịch sinh thái và kinh tế biển đảo; Cần Thơ là trung tâm động lực, có cảng, sân bay, trường đại học.\nVì sao các ý còn lại sai: lắp ráp ô tô, luyện thép, cơ khí nặng thuộc thế mạnh của Đông Nam Bộ, Đồng bằng sông Hồng; cà phê, cao su, bô-xít gắn với Tây Nguyên, Đông Nam Bộ; than đá, luyện kim đen gắn với vùng Đông Bắc, không phải chuyên môn hóa của vùng này.\nMẹo nhớ: Cửu Long = lúa - trái cây - thủy sản + kinh tế biển."
  },
  {
    "id": "G12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điểm chung của các vùng kinh tế trọng điểm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm giống nhau của cả 4 vùng kinh tế trọng điểm ở nước ta là:",
    "options": [
      "Đều không có sân bay quốc tế, phụ thuộc hoàn toàn vào vận tải đường bộ",
      "Đều có quy mô GRDP và dân số bằng nhau, cơ cấu ngành giống hệt nhau",
      "Đều dựa chủ yếu vào khai thác dầu khí ngoài thềm lục địa phía Nam để phát triển kinh tế",
      "Đều có tỉnh, thành phố giáp biển, nằm trên trục giao thông huyết mạch, đông lao động"
    ],
    "correctIndex": 3,
    "hint": "Cả 4 vùng đều có cửa ngõ hướng ra biển.",
    "explanation": "Kiến thức nền: vùng kinh tế trọng điểm thường hội tụ vị trí thuận lợi, hạ tầng, nguồn lao động và thị trường.\nVì sao đáp án đúng: cả bốn vùng đều có các tỉnh, thành phố ven biển hoặc có cảng biển, nằm trên các trục giao thông quốc gia (Quốc lộ 1, đường sắt Thống Nhất, cao tốc Bắc - Nam), có đô thị lớn làm hạt nhân và nguồn lao động dồi dào, nhờ đó thu hút mạnh đầu tư.\nVì sao các ý còn lại sai: dầu khí chỉ là ngành mạnh ở phía Nam, không phải của cả bốn vùng; bốn vùng đều có sân bay quốc tế (Nội Bài, Đà Nẵng, Tân Sơn Nhất, Cần Thơ) và đủ các loại hình vận tải; quy mô GRDP, dân số, cơ cấu ngành khác nhau rõ rệt giữa các vùng.\nMẹo nhớ: 4 vùng = đô thị lớn + cảng + trục giao thông."
  },
  {
    "id": "G12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vấn đề cần khắc phục ở vùng kinh tế trọng điểm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vấn đề lớn nhất cần khắc phục trong phát triển các vùng kinh tế trọng điểm hiện nay là:",
    "options": [
      "Đóng cửa các khu công nghiệp ven đô để giảm ô nhiễm, chuyển sang nông nghiệp",
      "Giảm tỉ trọng ngành dịch vụ để tập trung vào các ngành khai thác tài nguyên",
      "Tăng liên kết nội vùng, liên vùng; hoàn thiện giao thông; xử lý ô nhiễm",
      "Ngừng thu hút vốn FDI để bảo vệ doanh nghiệp trong nước khỏi cạnh tranh"
    ],
    "correctIndex": 2,
    "hint": "Khắc phục tình trạng phát triển manh mún theo địa giới hành chính từng tỉnh.",
    "explanation": "Kiến thức nền: các vùng kinh tế trọng điểm tăng trưởng nhanh nhưng còn hạn chế: liên kết lỏng lẻo giữa các địa phương, hạ tầng chưa đồng bộ, ô nhiễm môi trường đô thị - công nghiệp, cạnh tranh nội vùng.\nVì sao đáp án đúng: tăng cường liên kết nội vùng và liên vùng (quy hoạch chung, chia sẻ hạ tầng cảng, sân bay, khu công nghiệp), hoàn thiện giao thông kết nối, xử lí ô nhiễm giúp tối ưu hóa chuỗi cung ứng, giảm chi phí logistics và phát triển bền vững.\nVì sao các ý còn lại sai: dịch vụ là ngành có giá trị gia tăng cao cần tăng tỉ trọng, không giảm; FDI là nguồn vốn, công nghệ quan trọng nên cần thu hút có chọn lọc chứ không ngừng; đóng cửa khu công nghiệp là cực đoan, làm mất việc làm, thay vào đó cần xử lí ô nhiễm.\nMẹo nhớ: vùng động lực = liên kết + hạ tầng + môi trường."
  },
  {
    "id": "G12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh vùng Bắc Bộ với vùng phía Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với Vùng kinh tế trọng điểm phía Nam, Vùng kinh tế trọng điểm Bắc Bộ có lợi thế hơn về:",
    "options": [
      "Vị thế Thủ đô, lịch sử khai thác lâu đời, nhân lực khoa học – kĩ thuật trình độ cao",
      "Diện tích đất xám, đất đỏ ba-dan rộng hơn nên nông nghiệp phát triển hơn",
      "Thềm lục địa có trữ lượng dầu khí lớn nằm ngay gần ngoài khơi, khai thác thuận lợi hơn",
      "Khí hậu cận xích đạo nóng quanh năm, thuận lợi cho cây công nghiệp nhiệt đới"
    ],
    "correctIndex": 0,
    "hint": "Đồng bằng sông Hồng là nơi tập trung nhiều đại học và viện nghiên cứu nhất nước.",
    "explanation": "Kiến thức nền: vùng Bắc Bộ gắn với Thủ đô Hà Nội, đồng bằng sông Hồng - cái nôi lâu đời của nền văn minh lúa nước; vùng phía Nam nổi trội về kinh tế thị trường năng động, dầu khí, cảng.\nVì sao đáp án đúng: Hà Nội là trung tâm chính trị, văn hóa, khoa học - giáo dục lớn nhất cả nước; vùng có lịch sử khai thác lâu đời, mật độ trường đại học, viện nghiên cứu cao nhất nên đội ngũ nhân lực khoa học - kĩ thuật trình độ cao tập trung đông.\nVì sao các ý còn lại sai: khí hậu cận xích đạo nóng quanh năm là của phía Nam, còn Bắc Bộ có mùa đông lạnh; dầu khí ngoài khơi gần vùng phía Nam (thềm lục địa Vũng Tàu); đất xám, đất đỏ ba-dan là thế mạnh của Đông Nam Bộ, Tây Nguyên, đồng bằng sông Hồng chủ yếu là phù sa.\nMẹo nhớ: Bắc Bộ = Thủ đô + chất xám; phía Nam = năng động + dầu khí + cảng."
  },
  {
    "id": "G12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Bốn vùng kinh tế trọng điểm - vùng động lực",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hiện nay, bốn vùng kinh tế trọng điểm đóng vai trò vùng động lực phát triển của cả nước gồm:",
    "options": [
      "Bắc Bộ, miền Trung, phía Nam, Đồng bằng sông Cửu Long",
      "Đông Bắc, Đồng bằng sông Hồng, Duyên hải Nam Trung Bộ, Đông Nam Bộ",
      "Tây Bắc, Đông Bắc, Tây Nguyên, Bắc Trung Bộ",
      "Đồng bằng sông Hồng, Bắc Trung Bộ, Tây Nguyên, Đông Nam Bộ"
    ],
    "correctIndex": 0,
    "hint": "Phát triển có trọng tâm, tạo cực tăng trưởng lan tỏa cho cả nước từ Bắc đến Nam.",
    "explanation": "Kiến thức nền: chiến lược phát triển vùng ưu tiên tạo các cực tăng trưởng, phát huy lợi thế để lan tỏa; bốn vùng kinh tế trọng điểm là: Bắc Bộ, miền Trung, phía Nam và Đồng bằng sông Cửu Long.\nVì sao đáp án đúng: bốn vùng này chạy dọc theo chiều dài đất nước, mỗi vùng có hạt nhân là đô thị lớn (Hà Nội, Đà Nẵng, TP. Hồ Chí Minh, Cần Thơ), tạo thành các cực tăng trưởng kết nối với các tuyến giao thông trục Bắc - Nam.\nVì sao các nhóm còn lại sai: Tây Bắc, Đông Bắc, Tây Nguyên, Bắc Trung Bộ là các vùng miền núi, cao nguyên kém phát triển hơn; hai nhóm còn lại ghép các vùng kinh tế - xã hội rời rạc, không phải là cách xác định các vùng kinh tế trọng điểm.\nMẹo nhớ: Bắc - Trung - Nam - Cửu Long = bốn cực tăng trưởng."
  },
  {
    "id": "G12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bước đầu tiên khi đọc Atlat",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi sử dụng Atlat Địa lí Việt Nam để tìm hiểu một đối tượng địa lí, bước đầu tiên quan trọng nhất cần làm là:",
    "options": [
      "Chỉ nhìn ranh giới các tỉnh để định vị, không cần đọc kí hiệu",
      "Đọc kĩ tên bản đồ và bảng chú giải (kí hiệu, thang màu, đơn vị)",
      "Quan sát cả trang rồi trả lời theo trí nhớ, chỉ xem chú giải khi bí",
      "Tìm ngay con số trên bản đồ rồi chọn đáp án, bỏ qua tên bản đồ"
    ],
    "correctIndex": 1,
    "hint": "Bảng chú giải là ‘chìa khóa’ giải mã mọi kí hiệu trên bản đồ.",
    "explanation": "Kiến thức nền: Atlat là tập bản đồ chuyên đề; mỗi trang có tên bản đồ, tỉ lệ, bảng chú giải riêng. Quy trình chuẩn: (1) xác định đúng trang theo yêu cầu đề bài (dùng mục lục); (2) đọc tên bản đồ và bảng chú giải (kí hiệu, màu, đơn vị, quy mô); (3) đọc dữ liệu trên bản đồ; (4) liên hệ kiến thức để trả lời.\nVì sao đáp án đúng: tên bản đồ cho biết chủ đề; chú giải cho biết ý nghĩa từng kí hiệu, thang màu, đơn vị đo nên là bước nền tảng để đọc đúng.\nVì sao các cách còn lại sai: dựa vào trí nhớ dễ nhầm số liệu và vị trí; bỏ qua tên bản đồ dễ đọc nhầm trang, nhầm năm hoặc đơn vị; chỉ nhìn ranh giới tỉnh mà không đọc kí hiệu thì không biết đối tượng là gì.\nChiến lược làm bài: mỗi câu Atlat nên dành 20 - 30 giây tìm đúng trang, đọc chú giải rồi mới chọn đáp án."
  },
  {
    "id": "G12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thang màu bản đồ địa hình",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên bản đồ Địa hình của Atlat Địa lí Việt Nam, thang màu xanh lá cây thể hiện:",
    "options": [
      "Vùng thềm lục địa và biển nông ngoài khơi",
      "Vùng núi trung bình, độ cao từ 1.000 đến 2.000 m, địa hình dốc",
      "Vùng đồng bằng, địa hình thấp (độ cao dưới 200 m)",
      "Vùng cao nguyên, độ cao từ 500 đến 1.000 m"
    ],
    "correctIndex": 2,
    "hint": "Màu xanh lá là đồng bằng, màu vàng - cam - nâu đậm là đồi núi cao dần.",
    "explanation": "Kiến thức nền: bản đồ Địa hình dùng phương pháp thang màu phân tầng độ cao: xanh lá cây (thấp, đồng bằng) rồi đến vàng, cam, nâu (đồi núi cao dần); phần biển dùng thang màu xanh lam đậm dần theo độ sâu.\nVì sao đáp án đúng: màu xanh lá cây thể hiện vùng địa hình thấp (độ cao dưới 200 m), tức đồng bằng như đồng bằng sông Hồng, sông Cửu Long, đồng bằng ven biển miền Trung.\nVì sao các ý còn lại sai: núi trung bình và cao nguyên được thể hiện bằng các màu vàng, cam, nâu ở tầng độ cao lớn hơn; thềm lục địa, biển nông được thể hiện bằng thang màu xanh lam, không phải xanh lá cây.\nChiến lược làm bài: với câu hỏi về độ cao, luôn đối chiếu màu trong bảng chú giải độ cao trước khi kết luận; đồng bằng ứng với màu thấp nhất của thang."
  },
  {
    "id": "G12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Quy mô trung tâm công nghiệp trên Atlat",
    "category": "application",
    "difficulty": "medium",
    "question": "Để xác định quy mô của một trung tâm công nghiệp trên bản đồ Công nghiệp chung trong Atlat, ta dựa vào yếu tố nào?",
    "options": [
      "Màu sắc của chữ ghi tên thành phố nằm cạnh trung tâm công nghiệp trên bản đồ",
      "Số lượng đường quốc lộ và đường sắt tỏa ra từ trung tâm đó",
      "Kích thước (độ lớn) của vòng tròn biểu hiện trung tâm công nghiệp đó",
      "Độ dài của các con sông chảy qua địa phận trung tâm công nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Vòng tròn càng lớn thì quy mô giá trị sản xuất càng lớn.",
    "explanation": "Kiến thức nền: bản đồ Công nghiệp chung dùng phương pháp kí hiệu: vòng tròn biểu hiện trung tâm công nghiệp, kích thước vòng tròn thể hiện quy mô giá trị sản xuất công nghiệp (lớn nhất là TP. Hồ Chí Minh, Hà Nội); các kí hiệu bên trong hoặc bên cạnh thể hiện cơ cấu ngành.\nVì sao đáp án đúng: độ lớn của vòng tròn tỉ lệ thuận với quy mô giá trị sản xuất; muốn so sánh quy mô các trung tâm chỉ cần đối chiếu kích thước vòng tròn với bảng chú giải.\nVì sao các yếu tố còn lại sai: màu chữ tên thành phố không có ý nghĩa về quy mô; số tuyến giao thông chỉ phản ánh mức độ kết nối, không phải quy mô công nghiệp; độ dài sông không liên quan đến công nghiệp.\nChiến lược làm bài: khi đề yêu cầu ‘xác định trung tâm công nghiệp có quy mô lớn’, hãy đọc cấp quy mô trong chú giải và tìm vòng tròn lớn nhất; sau đó đọc tiếp kí hiệu ngành bên trong để trả lời cơ cấu."
  },
  {
    "id": "G12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Chọn đúng bản đồ trong Atlat",
    "category": "application",
    "difficulty": "medium",
    "question": "Để xác định hướng chảy và các phụ lưu chính của hệ thống sông Hồng, em nên tra cứu trang bản đồ nào trong Atlat?",
    "options": [
      "Bản đồ Địa chất – khoáng sản (các mỏ lớn)",
      "Bản đồ Dân số (mật độ dân số theo tỉnh)",
      "Bản đồ Thực vật và động vật (vườn quốc gia)",
      "Bản đồ Các hệ thống sông (thủy văn)"
    ],
    "correctIndex": 3,
    "hint": "Trang thể hiện mạng lưới sông ngòi, các lưu vực sông lớn của cả nước.",
    "explanation": "Kiến thức nền: mỗi trang Atlat thể hiện một nhóm nội dung: tự nhiên (địa hình, khí hậu, sông ngòi, đất, sinh vật), dân cư, kinh tế ngành, kinh tế vùng. Tra cứu đúng trang là bước quyết định để có dữ liệu.\nVì sao đáp án đúng: trang Các hệ thống sông thể hiện mạng lưới sông, hướng chảy, lưu vực và các phụ lưu chính (sông Hồng - sông Đà, sông Lô, sông Thái Bình), nên là nơi cần tra cứu.\nVì sao các trang còn lại sai: bản đồ Địa chất - khoáng sản cho biết phân bố mỏ; bản đồ Dân số cho mật độ dân số, đô thị; bản đồ Thực vật - động vật cho phân bố rừng, vườn quốc gia; các trang này không thể hiện hệ thống sông.\nChiến lược làm bài: đọc kĩ đề để xác định chủ đề (sông, khí hậu, công nghiệp...), tra mục lục Atlat tìm trang phù hợp; nếu đề cần hai chủ đề thì kết hợp hai trang."
  },
  {
    "id": "G12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc biểu đồ khí hậu trong Atlat",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc biểu đồ nhiệt độ và lượng mưa của một trạm khí tượng trên bản đồ Khí hậu, đường màu đỏ và các cột màu xanh lần lượt biểu diễn:",
    "options": [
      "Lượng mưa các tháng (đường đỏ), nhiệt độ trung bình các tháng (cột xanh)",
      "Nhiệt độ trung bình các tháng (đường đỏ), lượng mưa các tháng (cột xanh)",
      "Tốc độ gió trung bình (đường đỏ), độ ẩm tương đối các tháng (cột xanh)",
      "Áp suất khí quyển (đường đỏ), số giờ nắng các tháng (cột xanh)"
    ],
    "correctIndex": 1,
    "hint": "Chuẩn chung của biểu đồ khí hậu: nhiệt độ vẽ đường, lượng mưa vẽ cột.",
    "explanation": "Kiến thức nền: biểu đồ khí hậu kết hợp hai chỉ số: nhiệt độ trung bình tháng (°C) vẽ bằng đường màu đỏ (trục tung bên trái) và lượng mưa trung bình tháng (mm) vẽ bằng cột màu xanh (trục tung bên phải), trục hoành là 12 tháng.\nVì sao đáp án đúng: đường đỏ thể hiện diễn biến nhiệt độ qua các tháng (cao nhất vào mùa hạ, thấp nhất vào mùa đông), cột xanh thể hiện lượng mưa (nhiều vào mùa mưa, ít vào mùa khô).\nVì sao các ý còn lại sai: đảo ngược hai đại lượng sẽ đọc sai mùa mưa - mùa khô; áp suất, số giờ nắng, tốc độ gió, độ ẩm không được thể hiện trong biểu đồ khí hậu của Atlat.\nChiến lược làm bài: khi nhận xét khí hậu, đọc theo thứ tự: nhiệt độ trung bình năm, biên độ nhiệt, tháng mưa nhiều/ít, tổng lượng mưa; từ đó suy ra vùng khí hậu (miền Bắc có mùa đông lạnh, miền Nam nóng quanh năm)."
  },
  {
    "id": "G12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bản đồ Hành chính trong Atlat",
    "category": "application",
    "difficulty": "medium",
    "question": "Để biết tỉnh nào giáp biển, tỉnh nào có đường biên giới với Lào hoặc Campuchia, ta tra cứu trang bản đồ nào trong Atlat?",
    "options": [
      "Bản đồ Hành chính Việt Nam",
      "Bản đồ Thực vật và động vật (các vườn quốc gia)",
      "Bản đồ Dân số (mật độ dân số theo tỉnh)",
      "Bản đồ Địa chất – khoáng sản (các mỏ lớn)"
    ],
    "correctIndex": 0,
    "hint": "Thể hiện ranh giới các tỉnh, thành phố và đường biên giới với các nước láng giềng.",
    "explanation": "Kiến thức nền: bản đồ Hành chính thể hiện ranh giới tỉnh, thành phố, thủ đô, các thành phố trực thuộc trung ương, đường biên giới quốc gia, đường bờ biển, các đảo và quần đảo; đây là trang gốc để định vị lãnh thổ.\nVì sao đáp án đúng: đối chiếu ranh giới từng tỉnh với đường biên giới và đường bờ biển trên bản đồ Hành chính sẽ biết tỉnh nào giáp biển, tỉnh nào giáp Trung Quốc, Lào, Campuchia.\nVì sao các trang còn lại sai: bản đồ Địa chất - khoáng sản thể hiện mỏ; bản đồ Dân số thể hiện mật độ dân số, đô thị; bản đồ Thực vật - động vật thể hiện rừng, vườn quốc gia; các trang này chỉ vẽ ranh giới chung chung, không chuyên thể hiện biên giới, bờ biển của từng tỉnh.\nChiến lược làm bài: với câu hỏi về vị trí địa lí hoặc giáp ranh, nên dùng trang Hành chính đầu tiên, sau đó mới sang trang chuyên đề; ghi nhớ nhóm tỉnh có cửa khẩu, đảo để trả lời nhanh."
  },
  {
    "id": "G12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đọc kí hiệu khoáng sản trong Atlat",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc bản đồ Địa chất – khoáng sản trong Atlat, để biết một mỏ là loại khoáng sản gì ta cần:",
    "options": [
      "Dựa vào tên thành phố gần nhất được ghi cạnh kí hiệu mỏ",
      "Dựa vào độ cao địa hình nơi có mỏ để đoán loại khoáng sản",
      "Dựa vào màu nền của tỉnh nơi có mỏ trên bản đồ hành chính",
      "Đối chiếu kí hiệu của mỏ với bảng chú giải trên cùng trang"
    ],
    "correctIndex": 3,
    "hint": "Mỗi loại khoáng sản có kí hiệu riêng, giải thích trong bảng chú giải của trang.",
    "explanation": "Kiến thức nền: bản đồ khoáng sản dùng phương pháp kí hiệu điểm: mỗi loại khoáng sản (than, sắt, đồng, bô-xít, a-pa-tít, dầu khí...) có kí hiệu riêng về hình dạng và màu sắc; ý nghĩa nằm trong bảng chú giải của chính trang đó.\nVì sao đáp án đúng: chỉ khi đối chiếu kí hiệu với chú giải mới xác định đúng loại khoáng sản; không nên học thuộc lòng kí hiệu vì có thể khác nhau giữa các phiên bản Atlat.\nVì sao các cách còn lại sai: màu nền tỉnh trên bản đồ hành chính không liên quan khoáng sản; tên thành phố gần nhất chỉ giúp định vị, không cho biết loại khoáng sản; độ cao địa hình không quyết định chắc chắn loại khoáng sản.\nChiến lược làm bài: nhớ phân bố chính (than - Quảng Ninh, a-pa-tít - Lào Cai, bô-xít - Tây Nguyên, dầu khí - thềm lục địa phía Nam), nhưng luôn kiểm tra bằng chú giải để tránh nhầm kí hiệu."
  },
  {
    "id": "G12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Biểu đồ phụ trên bản đồ kinh tế ngành",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các biểu đồ nhỏ (cột, tròn...) lồng trên bản đồ kinh tế ngành trong Atlat thường cho biết:",
    "options": [
      "Quy mô, cơ cấu hoặc diễn biến của đối tượng theo thời gian, theo ngành",
      "Số lượng trường học, bệnh viện và dân số của từng huyện",
      "Chỉ vị trí địa lí và ranh giới hành chính của các tỉnh trên bản đồ chính",
      "Chiều cao trung bình của địa hình và độ dốc của từng tỉnh"
    ],
    "correctIndex": 0,
    "hint": "Các biểu đồ phụ đặt trên nền bản đồ kinh tế ngành để bổ sung số liệu.",
    "explanation": "Kiến thức nền: các bản đồ kinh tế ngành trong Atlat thường kết hợp bản đồ chính (phân bố) với các biểu đồ phụ (cột, tròn, miền) để thể hiện quy mô, cơ cấu và sự thay đổi của đối tượng theo thời gian hoặc theo ngành.\nVì sao đáp án đúng: nhờ biểu đồ phụ ta đọc được số liệu (giá trị sản xuất, diện tích, sản lượng, cơ cấu) mà bản đồ chính không thể hiện đủ; đây là nguồn số liệu để nhận xét, so sánh.\nVì sao các ý còn lại sai: vị trí, ranh giới do bản đồ chính hoặc bản đồ hành chính thể hiện; độ cao, độ dốc thuộc bản đồ Địa hình; số trường học, bệnh viện, dân số từng huyện không phải nội dung của các bản đồ kinh tế ngành.\nChiến lược làm bài: khi có biểu đồ phụ, đọc kĩ tên, đơn vị, năm; so sánh số liệu (tăng/giảm, gấp bao nhiêu lần) và liên hệ phân bố trên bản đồ chính để nhận xét đầy đủ."
  },
  {
    "id": "G12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Kết hợp nhiều trang Atlat",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đề bài yêu cầu ‘dựa vào Atlat, tìm các vườn quốc gia thuộc vùng Tây Nguyên’, ta cần kết hợp:",
    "options": [
      "Chỉ đếm số con sông trên bản đồ Thủy văn của vùng rồi suy ra số vườn quốc gia",
      "Xác định ranh giới vùng Tây Nguyên rồi đối chiếu kí hiệu vườn quốc gia trên bản đồ",
      "Chỉ tìm trong bản đồ Khí hậu vì vườn quốc gia chỉ gắn với lượng mưa của vùng",
      "Chỉ xem bản đồ Công nghiệp chung vì vườn quốc gia là một ngành kinh tế lớn"
    ],
    "correctIndex": 1,
    "hint": "Kĩ năng chồng ghép thông tin giữa hai trang bản đồ.",
    "explanation": "Kiến thức nền: nhiều câu hỏi Atlat cần kết hợp hai trang: một trang xác định phạm vi (bản đồ Hành chính hoặc bản đồ vùng Tây Nguyên: Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông, Lâm Đồng theo phân vùng sách giáo khoa) và một trang cho đối tượng cần tìm (bản đồ Thực vật - động vật hoặc Du lịch có kí hiệu vườn quốc gia).\nVì sao đáp án đúng: xác định đúng ranh giới vùng rồi đọc kí hiệu vườn quốc gia nằm trong ranh giới đó, ví dụ Chư Mom Ray, Kon Ka Kinh, Yok Đôn, Chư Yang Sin, Bidoup - Núi Bà.\nVì sao các cách còn lại sai: bản đồ Công nghiệp chung không thể hiện vườn quốc gia; bản đồ Khí hậu chỉ cho nhiệt độ, lượng mưa, hướng gió; đếm số sông ở bản đồ Thủy văn không suy ra được số vườn quốc gia.\nChiến lược làm bài: viết nhanh ra giấy nháp danh sách tìm được, rồi đối chiếu với các đáp án; câu hỏi nhiều bước nên làm tuần tự: trang 1 (phạm vi) - trang 2 (đối tượng) - lọc kết quả."
  },
  {
    "id": "G12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Số hiệu quốc lộ trên bản đồ Giao thông",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trên bản đồ Giao thông trong Atlat, các số hiệu ghi dọc theo tuyến đường (như 1, 5, 14, 19...) thường cho biết:",
    "options": [
      "Số hiệu các tuyến đường dây tải điện siêu cao áp 500 kV",
      "Số hiệu các tuyến quốc lộ",
      "Số hiệu các tuyến đường sắt Bắc – Nam và các tuyến nhánh",
      "Số hiệu các tuyến đường biển quốc tế nối các cảng lớn"
    ],
    "correctIndex": 1,
    "hint": "Các số hiệu này tương ứng với tuyến đường bộ chính trong cả nước như QL1, QL5, QL14, QL19.",
    "explanation": "Kiến thức nền: bản đồ Giao thông thể hiện các loại hình vận tải bằng các kí hiệu khác nhau: đường bộ (quốc lộ kèm số hiệu), đường sắt (kí hiệu riêng theo chú giải), đường sông, đường biển, đường hàng không, cảng, sân bay, cửa khẩu.\nVì sao đáp án đúng: các số hiệu 1, 5, 14, 19... đi kèm tuyến đường bộ là số hiệu quốc lộ (QL1 xuyên Việt, QL5 Hà Nội - Hải Phòng, QL14 trên đường Hồ Chí Minh phía Tây, QL19 Quy Nhơn - Pleiku...).\nVì sao các ý còn lại sai: đường sắt được thể hiện bằng kí hiệu riêng, ghi tên ga chứ không đánh số hiệu như quốc lộ; đường dây 500 kV nằm trên bản đồ Năng lượng; đường biển quốc tế thể hiện bằng tuyến nối cảng, không ghi số hiệu như vậy.\nChiến lược làm bài: khi hỏi tuyến đường nối hai địa điểm, tìm số hiệu quốc lộ rồi đối chiếu chú giải; nhớ các quốc lộ chủ chốt (1, 5, 14, 19, 51, 22...) để trả lời nhanh, kể cả không có Atlat."
  },
  {
    "id": "G12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để thể hiện **cơ cấu** (tỉ trọng %) của các thành phần trong một tổng thể ở 1 đến 3 mốc thời gian, dạng biểu đồ thích hợp nhất là:",
    "options": [
      "Biểu đồ cột đơn so sánh giá trị tuyệt đối",
      "Biểu đồ kết hợp cột và đường hai trục tung",
      "Biểu đồ đường thể hiện xu hướng biến động",
      "Biểu đồ tròn thể hiện tỉ trọng các thành phần"
    ],
    "correctIndex": 3,
    "hint": "Tổng các phần bằng 100% và chỉ có ít mốc thời gian.",
    "explanation": "Kiến thức nền: mỗi dạng biểu đồ trả lời một loại câu hỏi riêng; cơ cấu là phần trăm các thành phần trong một tổng 100%.\nVì sao đáp án đúng: biểu đồ tròn chia hình tròn thành các hình quạt theo tỉ trọng nên nhìn là thấy thành phần nào lớn, nhỏ; mỗi hình tròn ứng với một năm nên chỉ hợp khi có 1 đến 3 mốc.\nVì sao các phương án còn lại sai: biểu đồ đường nói về xu hướng và tốc độ tăng trưởng; cột đơn so sánh quy mô tuyệt đối; kết hợp dùng cho hai đại lượng khác đơn vị.\nChiến lược làm bài: đọc kĩ cụm từ khóa trong đề (cơ cấu, tốc độ tăng trưởng, quy mô, chuyển dịch) và đếm số mốc năm trước khi chọn dạng biểu đồ."
  },
  {
    "id": "G12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để thể hiện **sự chuyển dịch cơ cấu** (%) qua nhiều mốc thời gian (từ 4 năm trở lên), dạng biểu đồ thích hợp nhất là:",
    "options": [
      "Biểu đồ tròn chỉ dùng cho một hoặc hai mốc năm",
      "Biểu đồ miền thể hiện chuyển dịch cơ cấu",
      "Biểu đồ cột ghép so sánh các đối tượng cạnh nhau",
      "Biểu đồ đường thể hiện tốc độ tăng trưởng"
    ],
    "correctIndex": 1,
    "hint": "Dạng biểu đồ này có các lớp màu chồng lên nhau trải dài theo trục thời gian.",
    "explanation": "Kiến thức nền: khi số liệu là cơ cấu (%) và có từ 4 mốc năm trở lên thì vẽ nhiều hình tròn sẽ rối và khó thấy xu hướng thay đổi.\nVì sao đáp án đúng: biểu đồ miền gồm các miền xếp chồng, tổng luôn là 100%, nhìn độ rộng của từng miền mở ra hay thu hẹp theo thời gian là thấy ngay sự chuyển dịch cơ cấu.\nVì sao các phương án còn lại sai: cột ghép dùng để so sánh quy mô giữa các đối tượng; đường dùng cho tốc độ tăng trưởng; tròn chỉ hợp với ít mốc năm.\nMẹo nhớ: từ khóa chuyển dịch cơ cấu đi cùng nhiều năm thì chọn miền; chỉ 1 đến 3 năm thì chọn tròn."
  },
  {
    "id": "G12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Để thể hiện **tốc độ tăng trưởng** (%) của nhiều đối tượng có đơn vị đo khác nhau qua các năm (lấy năm gốc bằng 100%), dạng biểu đồ thích hợp nhất là:",
    "options": [
      "Biểu đồ miền thể hiện chuyển dịch cơ cấu nhiều năm",
      "Biểu đồ cột chồng thể hiện cơ cấu và quy mô",
      "Biểu đồ đường thể hiện tốc độ tăng trưởng",
      "Biểu đồ tròn thể hiện cơ cấu tại một mốc năm"
    ],
    "correctIndex": 2,
    "hint": "Mọi đường đều xuất phát từ cùng một điểm ở năm đầu tiên.",
    "explanation": "Kiến thức nền: muốn so sánh tốc độ tăng trưởng của các đối tượng khác đơn vị phải quy về số liệu tương đối, lấy năm đầu bằng 100%, các năm sau bằng giá trị năm đó chia giá trị năm gốc nhân 100.\nVì sao đáp án đúng: biểu đồ đường vẽ mỗi đối tượng thành một đường xuất phát từ 100%, đường nào dốc lên nhanh hơn là tăng nhanh hơn, đường nào xuống là giảm.\nVì sao các phương án còn lại sai: tròn, cột chồng và miền đều dành cho cơ cấu hoặc quy mô, không nêu được nhịp độ tăng nhanh hay chậm.\nChiến lược làm bài: gặp tốc độ tăng trưởng, phát triển, lấy năm đầu làm 100% thì nghĩ ngay đến biểu đồ đường."
  },
  {
    "id": "G12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bảng số liệu có hai đại lượng khác đơn vị đo (ví dụ: diện tích tính bằng nghìn ha và sản lượng tính bằng nghìn tấn) qua nhiều năm, dạng biểu đồ thích hợp nhất là:",
    "options": [
      "Biểu đồ tròn với các hình quạt theo phần trăm",
      "Biểu đồ miền với một trục tung chia theo phần trăm",
      "Biểu đồ cột đơn với một trục tung duy nhất",
      "Biểu đồ kết hợp (cột và đường) với hai trục tung"
    ],
    "correctIndex": 3,
    "hint": "Cần hai trục tung ở hai bên để biểu diễn hai đơn vị.",
    "explanation": "Kiến thức nền: hai đại lượng khác đơn vị (hoặc có giá trị chênh lệch quá lớn) không thể vẽ chung một trục tung, vì đường hay cột của đại lượng nhỏ sẽ bị dẹt.\nVì sao đáp án đúng: biểu đồ kết hợp thường dùng cột cho đại lượng quy mô (diện tích, sản lượng) và đường cho đại lượng khác hoặc chỉ tiêu tính toán, mỗi loại có trục tung riêng ở hai bên.\nVì sao các phương án còn lại sai: miền và tròn thể hiện cơ cấu phần trăm; cột đơn chỉ có một trục nên chỉ hợp khi cùng đơn vị.\nMẹo nhớ: khác đơn vị thì kết hợp; cùng đơn vị mới dùng cột hoặc đường đơn."
  },
  {
    "id": "G12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Để so sánh **quy mô** (giá trị tuyệt đối) của một hoặc nhiều đối tượng qua các năm hoặc giữa các vùng, dạng biểu đồ thích hợp nhất là:",
    "options": [
      "Biểu đồ cột (cột đơn, cột ghép hoặc cột chồng)",
      "Biểu đồ miền thể hiện tỉ trọng theo thời gian",
      "Biểu đồ đường thể hiện tốc độ so với năm gốc",
      "Biểu đồ tròn thể hiện tỉ lệ các thành phần"
    ],
    "correctIndex": 0,
    "hint": "Độ cao của mỗi cột phản ánh trực tiếp độ lớn của số liệu.",
    "explanation": "Kiến thức nền: quy mô là giá trị tuyệt đối (nghìn tấn, tỉ đồng, triệu người) nên cần dạng biểu đồ cho phép so sánh độ lớn trực tiếp.\nVì sao đáp án đúng: biểu đồ cột có chiều cao tỉ lệ với số liệu; cột đơn cho một đối tượng, cột ghép so sánh nhiều đối tượng hoặc nhiều năm, cột chồng thể hiện đồng thời tổng và các thành phần.\nVì sao các phương án còn lại sai: miền và tròn dùng cho phần trăm cơ cấu; đường dùng cho tốc độ tăng trưởng hoặc diễn biến nhiều mốc.\nChiến lược làm bài: gặp từ khóa quy mô, sản lượng, giá trị thì ưu tiên biểu đồ cột; nhớ ghi tên biểu đồ, chú giải và đơn vị."
  },
  {
    "id": "G12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Công thức tính **mật độ dân số** (người/km²) từ bảng số liệu dân số và diện tích là:",
    "options": [
      "Hiệu số giữa dân số và diện tích, nhân 100",
      "Dân số (người) chia cho diện tích (km²)",
      "Diện tích (km²) chia cho dân số (người)",
      "Dân số (người) nhân với diện tích (km²)"
    ],
    "correctIndex": 1,
    "hint": "Đơn vị người/km² cho biết cần thực hiện phép chia.",
    "explanation": "Kiến thức nền: mật độ dân số cho biết trung bình có bao nhiêu người sống trên mỗi km² lãnh thổ.\nVì sao đáp án đúng: đơn vị người/km² cho thấy tử số là số người, mẫu số là diện tích, nên mật độ bằng dân số chia diện tích; phải đổi số dân từ nghìn người hoặc triệu người ra cùng hệ đơn vị với diện tích.\nVì sao các phương án còn lại sai: lấy diện tích chia dân số cho kết quả là km² trên một người, tức diện tích bình quân; nhân hoặc trừ hai đại lượng khác bản chất không cho ra mật độ.\nMẹo nhớ: đọc đơn vị từ phải sang trái, người trên km² thì người ở trên, km² ở dưới."
  },
  {
    "id": "G12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho sản lượng lúa tính bằng tấn và diện tích gieo trồng tính bằng ha. Công thức tính **năng suất lúa** theo đơn vị tạ/ha là:",
    "options": [
      "Sản lượng × Diện tích",
      "Diện tích / Sản lượng",
      "(Sản lượng × 10) / Diện tích",
      "Sản lượng / Diện tích, chia trực tiếp không đổi đơn vị"
    ],
    "correctIndex": 2,
    "hint": "Hãy đổi đơn vị tấn sang tạ trước khi chia cho diện tích.",
    "explanation": "Kiến thức nền: năng suất là sản lượng thu được trên một đơn vị diện tích, thường tính bằng tạ/ha; 1 tấn bằng 10 tạ.\nVì sao đáp án đúng: sản lượng (tấn) nhân 10 để ra tạ, rồi chia cho diện tích (ha) thì được tạ/ha; nếu sản lượng ghi nghìn tấn và diện tích nghìn ha thì tỉ lệ vẫn giữ nguyên nên chỉ cần nhân 10.\nVì sao các phương án còn lại sai: chia trực tiếp cho ra tấn/ha, sai đơn vị yêu cầu; diện tích chia sản lượng bị ngược; nhân hai đại lượng không có ý nghĩa.\nChiến lược làm bài: luôn gạch chân đơn vị đề bài yêu cầu rồi mới bấm máy; sai đơn vị là lỗi mất điểm phổ biến nhất ở câu tính toán."
  },
  {
    "id": "G12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Công thức tính **cán cân xuất nhập khẩu** của một quốc gia là:",
    "options": [
      "Giá trị xuất khẩu trừ giá trị nhập khẩu",
      "Giá trị xuất khẩu cộng giá trị nhập khẩu",
      "Giá trị xuất khẩu chia cho giá trị nhập khẩu",
      "Giá trị nhập khẩu trừ giá trị xuất khẩu"
    ],
    "correctIndex": 0,
    "hint": "Kết quả dương gọi là xuất siêu, kết quả âm gọi là nhập siêu.",
    "explanation": "Kiến thức nền: cán cân xuất nhập khẩu (cán cân thương mại) cho biết nước đó bán ra nhiều hơn hay mua vào nhiều hơn.\nVì sao đáp án đúng: cán cân bằng xuất khẩu trừ nhập khẩu; kết quả lớn hơn 0 là xuất siêu, nhỏ hơn 0 là nhập siêu.\nVì sao các phương án còn lại sai: nhập trừ xuất đảo dấu nên dễ kết luận ngược; xuất cộng nhập là tổng kim ngạch xuất nhập khẩu; xuất chia nhập là tỉ lệ so sánh, không phải cán cân.\nMẹo nhớ: xuất trước, nhập sau; dương là xuất siêu. Khi nhận xét hãy nêu cả năm nào xuất siêu, năm nào nhập siêu và mức chênh lệch."
  },
  {
    "id": "G12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi nhận xét bảng số liệu về sự thay đổi của một chỉ số từ năm 2015 đến năm 2023, cách nhận xét đầy đủ và chính xác nhất là:",
    "options": [
      "Chỉ nêu chung chung rằng số liệu có thay đổi qua các năm, không dẫn chứng bằng con số cụ thể",
      "Chỉ giải thích nguyên nhân vì sao chỉ số thay đổi mà không nhắc đến số liệu nào trong bảng",
      "Nêu xu hướng chung, tính mức tăng tuyệt đối (năm cuối trừ năm đầu) và tốc độ tăng tương đối (gấp mấy lần hoặc tăng bao nhiêu %)",
      "Chép lại lần lượt toàn bộ các số liệu trong bảng theo từng năm mà không cần tính toán hay rút ra bất kì xu hướng nào"
    ],
    "correctIndex": 2,
    "hint": "Nhận xét tốt cần có xu hướng kèm số liệu dẫn chứng đã tính toán.",
    "explanation": "Kiến thức nền: nhận xét bảng số liệu gồm ba tầng là xu hướng chung, số liệu chứng minh và (nếu đề yêu cầu) giải thích nguyên nhân.\nVì sao đáp án đúng: nêu xu hướng (tăng, giảm, liên tục hay biến động), rồi dẫn chứng bằng mức tăng tuyệt đối và tốc độ tăng tương đối cho thấy bạn đã đọc, so sánh và tính toán, đây là cách trình bày được điểm tối đa.\nVì sao các phương án còn lại sai: chép lại số liệu chỉ là sao chép; nói chung chung thiếu dẫn chứng; chỉ giải thích mà không có số liệu thì lạc khỏi yêu cầu nhận xét.\nChiến lược làm bài: viết theo công thức xu hướng, số liệu, so sánh đối tượng cao nhất và thấp nhất."
  },
  {
    "id": "G12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng nhận xét bảng số liệu và lựa chọn dạng biểu đồ thích hợp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Dân số của một địa phương tăng từ 90 triệu người lên 99 triệu người. Dân số đã tăng thêm bao nhiêu phần trăm so với mốc đầu?",
    "options": [
      "90%",
      "10%",
      "9%",
      "11%"
    ],
    "correctIndex": 1,
    "hint": "Lấy phần tăng thêm chia cho số liệu mốc đầu rồi nhân 100%.",
    "explanation": "Kiến thức nền: tỉ lệ tăng bằng phần tăng thêm chia cho giá trị mốc đầu, nhân 100%; khác với tốc độ phát triển bằng giá trị mốc sau chia mốc đầu nhân 100%.\nVì sao đáp án đúng: phần tăng thêm là 99 trừ 90 bằng 9 triệu người; 9 chia 90 nhân 100% bằng 10%; có thể kiểm tra lại bằng 99 chia 90 bằng 1,10, tức tốc độ phát triển 110%.\nVì sao các phương án còn lại sai: 11% là kết quả khi chia nhầm cho mốc sau (9 chia 99); 9% là con số lấy nhầm số triệu người tăng thêm; 90% là lấy nhầm dân số mốc đầu.\nChiến lược làm bài: luôn xác định mốc gốc là năm đầu trước khi tính, và đối chiếu kết quả bằng phép thử ngược."
  },
  {
    "id": "G12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nước ta có đường biên giới trên đất liền dài nhất với quốc gia nào?",
    "options": [
      "Lào",
      "Thái Lan",
      "Campuchia",
      "Trung Quốc"
    ],
    "correctIndex": 0,
    "hint": "Đường biên giới này chạy từ Điện Biên đến Kon Tum dọc theo dãy Trường Sơn.",
    "explanation": "Kiến thức nền: Việt Nam có đường biên giới đất liền với ba nước là Trung Quốc ở phía Bắc, Lào ở phía Tây và Campuchia ở phía Tây Nam.\nVì sao đáp án đúng: biên giới Việt – Lào dài nhất, trên 2.000 km, kéo dài dọc sườn Tây dãy Trường Sơn từ vùng núi Tây Bắc đến Tây Nguyên; tiếp theo là biên giới Việt – Trung rồi Việt – Campuchia.\nVì sao các phương án còn lại sai: Trung Quốc và Campuchia đều có đường biên giới ngắn hơn Lào; Thái Lan không có đường biên giới đất liền với Việt Nam, hai nước chỉ gặp nhau trên vùng biển vịnh Thái Lan.\nMẹo nhớ: Lào dài nhất vì Trường Sơn kéo dài gần suốt chiều dài đất nước. Khi làm Atlat, đối chiếu trang Hành chính để kiểm tra tên các tỉnh biên giới."
  },
  {
    "id": "G12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Vùng núi nào ở nước ta có nhiều sơn nguyên và cao nguyên đá vôi như Tà Phìn, Sìn Hồ, Mộc Châu?",
    "options": [
      "Vùng Đông Nam Bộ",
      "Vùng núi Trường Sơn Nam",
      "Vùng núi Tây Bắc",
      "Đồng bằng sông Hồng"
    ],
    "correctIndex": 2,
    "hint": "Vùng núi nằm giữa sông Hồng và sông Cả, có địa hình cao và đồ sộ nhất nước.",
    "explanation": "Kiến thức nền: nước ta chia thành bốn vùng núi là Đông Bắc, Tây Bắc, Trường Sơn Bắc và Trường Sơn Nam, mỗi vùng có đặc điểm địa hình riêng.\nVì sao đáp án đúng: vùng núi Tây Bắc nằm giữa sông Hồng và sông Cả, có các dãy núi cao hướng tây bắc – đông nam xen các sơn nguyên, cao nguyên đá vôi như Tà Phìn, Sìn Hồ, Mộc Châu; đá vôi gắn với địa hình cacxtơ.\nVì sao các phương án còn lại sai: Trường Sơn Nam nổi bật với các cao nguyên badan xếp tầng; đồng bằng sông Hồng và Đông Nam Bộ là vùng đồng bằng, bán bình nguyên, không có sơn nguyên đá vôi.\nMẹo nhớ: Tây Bắc cao đồ sộ, đá vôi; Trường Sơn Nam cao nguyên badan."
  },
  {
    "id": "G12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu làm cho sông ngòi nước ta có tổng lượng nước lớn và giàu phù sa là:",
    "options": [
      "Địa hình đồng bằng rộng và bằng phẳng chiếm phần lớn diện tích nên nước chảy chậm, tích tụ nhiều phù sa",
      "Các hồ chứa thủy điện trên sông giữ lại toàn bộ phù sa nên nước sông luôn đầy và sinh nhiều phù sa",
      "Băng tuyết trên các đỉnh núi cao tan quanh năm cung cấp nguồn nước ổn định và dồi dào cho các sông lớn",
      "Mưa lớn theo mùa trên địa hình đồi núi dốc dễ bị xâm thực, cùng nguồn nước từ ngoài lãnh thổ chảy vào"
    ],
    "correctIndex": 3,
    "hint": "Sông Hồng và sông Mê Công đều có phần lưu vực nằm ngoài lãnh thổ nước ta.",
    "explanation": "Kiến thức nền: tổng lượng nước và lượng phù sa của sông phụ thuộc vào lượng mưa, độ dốc địa hình, lớp phủ thực vật và diện tích lưu vực.\nVì sao đáp án đúng: nước ta có lượng mưa lớn tập trung theo mùa, đồi núi chiếm phần lớn diện tích với độ dốc cao nên xâm thực mạnh, phù sa nhiều; các sông lớn như sông Hồng, sông Mê Công còn nhận thêm nước từ phần lưu vực ở ngoài lãnh thổ.\nVì sao các phương án còn lại sai: đồng bằng bằng phẳng chỉ là nơi bồi tụ, không tạo ra phù sa; nước ta không có băng tuyết quanh năm trên núi; hồ chứa thủy điện làm giảm phù sa xuống hạ lưu.\nMẹo nhớ: mưa nhiều cộng núi dốc cộng lưu vực rộng thì nước nhiều, phù sa nhiều."
  },
  {
    "id": "G12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đảo Phú Quốc, đảo lớn nhất của nước ta, thuộc vùng kinh tế nào?",
    "options": [
      "Duyên hải Nam Trung Bộ",
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Bắc Trung Bộ"
    ],
    "correctIndex": 2,
    "hint": "Đảo nằm trong vịnh Thái Lan, gần bờ biển phía Tây Nam của đất liền.",
    "explanation": "Kiến thức nền: nước ta có hệ thống đảo phong phú; đảo lớn nhất là Phú Quốc nằm ở vịnh Thái Lan, phía Tây Nam của Tổ quốc.\nVì sao đáp án đúng: Phú Quốc thuộc vùng Đồng bằng sông Cửu Long, nơi có thế mạnh lúa gạo, thủy sản và du lịch biển đảo; Phú Quốc nổi tiếng với bãi biển, nước mắm, hồ tiêu và là trung tâm du lịch quốc tế.\nVì sao các phương án còn lại sai: Đông Nam Bộ có đảo Côn Đảo nhưng Phú Quốc nằm ở vịnh Thái Lan; Duyên hải Nam Trung Bộ có các đảo như Lý Sơn, Phú Quý; Bắc Trung Bộ có đảo Cồn Cỏ, Hòn Mê, đều ở xa phía Bắc.\nMẹo nhớ: Phú Quốc ở Tây Nam, vịnh Thái Lan, gắn với đồng bằng sông Cửu Long. Làm Atlat, tìm trang Du lịch hoặc vùng ĐBSCL để xác nhận."
  },
  {
    "id": "G12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong cơ cấu giá trị sản xuất công nghiệp nước ta, nhóm ngành nào chiếm tỉ trọng cao nhất?",
    "options": [
      "Sản xuất và phân phối điện, khí đốt",
      "Khai khoáng (than, dầu thô, quặng)",
      "Công nghiệp chế biến, chế tạo",
      "Cung cấp nước, quản lý và xử lý rác thải"
    ],
    "correctIndex": 2,
    "hint": "Nhóm ngành này chiếm tỉ trọng áp đảo trong toàn ngành công nghiệp.",
    "explanation": "Kiến thức nền: công nghiệp nước ta chia thành bốn nhóm là khai khoáng, chế biến chế tạo, sản xuất phân phối điện khí đốt, cung cấp nước và xử lý chất thải.\nVì sao đáp án đúng: công nghiệp chế biến, chế tạo gồm điện tử, dệt may, thực phẩm, cơ khí, lắp ráp ô tô, xe máy; nhóm này chiếm tỉ trọng áp đảo và là động lực chính của tăng trưởng công nghiệp, thu hút nhiều vốn FDI.\nVì sao các phương án còn lại sai: khai khoáng chịu hạn chế về tài nguyên và có xu hướng giảm tỉ trọng; điện khí đốt và cung cấp nước là các nhóm có quy mô nhỏ hơn nhiều.\nMẹo nhớ: nền kinh tế công nghiệp hóa thì chế biến chế tạo càng lớn, khai khoáng càng giảm."
  },
  {
    "id": "G12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thế mạnh nổi bật của Trung du và miền núi Bắc Bộ để phát triển cây công nghiệp có nguồn gốc cận nhiệt và ôn đới là:",
    "options": [
      "Khí hậu có mùa đông lạnh và địa hình đồi núi cao",
      "Khí hậu nóng quanh năm với lượng mưa phân bố đều",
      "Địa hình đồng bằng thấp bằng phẳng dễ cơ giới hóa",
      "Đất phù sa ngọt màu mỡ do sông bồi đắp hằng năm"
    ],
    "correctIndex": 0,
    "hint": "Chè, hồi, quế, mận, đào đều ưa khí hậu mát lạnh hoặc có mùa lạnh.",
    "explanation": "Kiến thức nền: cây cận nhiệt và ôn đới cần nhiệt độ thấp theo mùa hoặc theo độ cao để sinh trưởng và cho chất lượng tốt.\nVì sao đáp án đúng: Trung du và miền núi Bắc Bộ có mùa đông lạnh nhất cả nước do gió mùa Đông Bắc, lại có địa hình núi cao nên khí hậu phân hóa theo đai cao, thuận lợi cho chè, hồi, quế và cây ăn quả ôn đới như mận, đào, lê.\nVì sao các phương án còn lại sai: đất phù sa là đặc trưng của đồng bằng; khí hậu nóng quanh năm hợp cây nhiệt đới như cao su ở Đông Nam Bộ; địa hình thấp bằng phẳng không phải đặc điểm của vùng núi.\nMẹo nhớ: lạnh cộng cao thì chè, hồi, quế, mận, đào."
  },
  {
    "id": "G12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao Đồng bằng sông Cửu Long phải đẩy mạnh chuyển đổi cơ cấu cây trồng và vật nuôi trong những năm gần đây?",
    "options": [
      "Thích ứng biến đổi khí hậu (hạn hán, xâm nhập mặn) và nâng cao giá trị trên mỗi đơn vị diện tích",
      "Do thị trường tiêu thụ gạo trong nước và thế giới đã biến mất hoàn toàn trong nhiều năm liền",
      "Do vùng không còn nguồn nước ngọt từ sông Mê Công để phục vụ bất cứ loại cây trồng nào",
      "Do diện tích đất nông nghiệp của vùng bị chuyển hết sang đất ở đô thị và đất công nghiệp"
    ],
    "correctIndex": 0,
    "hint": "Hạn hán, xâm nhập mặn và nhu cầu tăng thu nhập cho nông dân là những áp lực chính.",
    "explanation": "Kiến thức nền: ĐBSCL là vùng lúa, thủy sản và cây ăn quả lớn nhất cả nước nhưng chịu tác động mạnh của biến đổi khí hậu, nước biển dâng, xâm nhập mặn, hạn hán và sụt lún.\nVì sao đáp án đúng: chuyển đổi theo các tiểu vùng sinh thái ngọt, lợ, mặn như lúa chất lượng cao, tôm lúa, nuôi tôm, cây ăn quả giúp thích ứng thiên tai và tăng thu nhập trên một đơn vị diện tích.\nVì sao các phương án còn lại sai: gạo vẫn là mặt hàng xuất khẩu chủ lực; đất nông nghiệp tuy bị thu hẹp ở một số nơi nhưng không chuyển hết; nguồn nước sông Mê Công suy giảm theo mùa chứ không biến mất.\nChiến lược làm bài: với câu vì sao, chọn đáp án nêu đúng áp lực thực tế và hướng giải quyết, loại các đáp án dùng từ tuyệt đối như hoàn toàn, biến mất, bất cứ."
  },
  {
    "id": "G12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Việc phát triển mạnh các khu kinh tế cửa khẩu ở Trung du và miền núi Bắc Bộ và Bắc Trung Bộ có ý nghĩa chủ yếu là:",
    "options": [
      "Thúc đẩy giao thương biên giới, chuyển dịch cơ cấu kinh tế và góp phần giữ vững an ninh biên giới",
      "Chủ yếu phục vụ nhu cầu đi lại của khách du lịch nội địa, không liên quan đến hoạt động thương mại",
      "Làm giảm kim ngạch xuất nhập khẩu vì thủ tục thông quan qua biên giới ngày càng phức tạp",
      "Thay thế hoàn toàn vai trò của cảng biển và đường hàng không trong vận tải quốc tế của cả nước"
    ],
    "correctIndex": 0,
    "hint": "Các cửa khẩu như Móng Cái, Hữu Nghị, Lào Cai, Cầu Treo, Lao Bảo nằm dọc biên giới.",
    "explanation": "Kiến thức nền: các tỉnh biên giới phía Bắc và Bắc Trung Bộ giáp Trung Quốc và Lào, có nhiều cửa khẩu như Móng Cái, Hữu Nghị, Lào Cai, Cầu Treo, Lao Bảo.\nVì sao đáp án đúng: khu kinh tế cửa khẩu mở rộng trao đổi hàng hóa với nước láng giềng, hình thành dịch vụ logistics, thương mại, du lịch, tạo việc làm, chuyển dịch cơ cấu kinh tế địa phương và củng cố quốc phòng an ninh biên giới.\nVì sao các phương án còn lại sai: cửa khẩu bổ sung chứ không thay thế cảng biển và hàng không; cửa khẩu chủ yếu phục vụ thương mại biên giới; phát triển cửa khẩu làm tăng, không làm giảm, kim ngạch xuất nhập khẩu.\nMẹo nhớ: cửa khẩu gồm ba việc là buôn bán, chuyển dịch kinh tế và giữ biên giới."
  },
  {
    "id": "G12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nguyên nhân chủ yếu làm cho tỉ trọng ngành dịch vụ trong cơ cấu GDP nước ta tăng dần là:",
    "options": [
      "Nông nghiệp ngừng sản xuất hoàn toàn nên toàn bộ lao động nông thôn chuyển sang các ngành dịch vụ",
      "Sản xuất công nghiệp bị thu hẹp liên tục qua các năm nên dịch vụ phải thay thế hoàn toàn vai trò đó",
      "Kinh tế tăng trưởng, thu nhập nâng cao, hội nhập sâu rộng và nhu cầu thương mại, du lịch, tài chính, CNTT tăng nhanh",
      "Dân số thành thị giảm mạnh nên toàn bộ lao động chuyển từ các ngành dịch vụ sang hoạt động nông nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Thu nhập tăng và mở cửa kéo theo nhu cầu tiêu dùng, tài chính, logistics và du lịch.",
    "explanation": "Kiến thức nền: quá trình công nghiệp hóa, hiện đại hóa làm cơ cấu GDP chuyển dịch theo hướng tăng tỉ trọng công nghiệp, xây dựng và dịch vụ, giảm tỉ trọng nông, lâm, thủy sản.\nVì sao đáp án đúng: thu nhập tăng làm nhu cầu du lịch, giáo dục, y tế, tài chính tăng; hội nhập quốc tế thúc đẩy thương mại, vận tải, logistics; công nghệ thông tin và thương mại điện tử phát triển mạnh.\nVì sao các phương án còn lại sai: dân số thành thị tăng chứ không giảm; nông nghiệp vẫn sản xuất, chỉ giảm tỉ trọng; công nghiệp vẫn tăng trưởng, không bị thu hẹp.\nChiến lược làm bài: loại ngay các phương án có từ tuyệt đối như hoàn toàn, toàn bộ, ngừng; nguyên nhân đúng thường là sự phát triển chung của kinh tế và xã hội."
  },
  {
    "id": "G12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Biện pháp chủ yếu để giải quyết tình trạng thiếu nước tưới vào mùa khô cho cây công nghiệp lâu năm ở Tây Nguyên là:",
    "options": [
      "Xây hồ chứa, bảo vệ rừng đầu nguồn và áp dụng tưới tiết kiệm nước như tưới nhỏ giọt, tưới phun",
      "Chỉ tưới vào mùa mưa và để cây tự chịu hạn trong suốt các tháng của mùa khô",
      "Chặt bớt rừng đầu nguồn để mở rộng diện tích đất trồng cà phê, hồ tiêu và các cây khác",
      "Mở rộng khai thác nước ngầm ở mọi nơi, không giới hạn độ sâu và lưu lượng khai thác của từng giếng"
    ],
    "correctIndex": 0,
    "hint": "Giữ nước bằng rừng và hồ chứa, đồng thời dùng nước tiết kiệm.",
    "explanation": "Kiến thức nền: Tây Nguyên có mùa khô sâu sắc kéo dài khoảng 4 đến 5 tháng, trong khi cà phê, hồ tiêu, cao su cần nước tưới nhiều; nước ngầm và nước mặt dễ cạn kiệt nếu rừng bị suy giảm.\nVì sao đáp án đúng: hồ chứa trữ nước mùa mưa cho mùa khô, rừng đầu nguồn giữ nước và điều tiết dòng chảy, tưới nhỏ giọt, tưới phun giảm lãng phí nước; ba nhóm biện pháp này vừa hiệu quả vừa bền vững.\nVì sao các phương án còn lại sai: khai thác nước ngầm bừa bãi làm hạ mực nước ngầm; không tưới trong mùa khô làm giảm năng suất; chặt rừng đầu nguồn càng làm mất nguồn nước.\nMẹo nhớ: giữ nước (hồ, rừng) cộng dùng nước thông minh (tưới tiết kiệm)."
  },
  {
    "id": "G12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khó khăn lớn nhất của dải đồng bằng ven biển miền Trung đối với phát triển nông nghiệp là:",
    "options": [
      "Khí hậu lạnh giá, thường xuyên xuất hiện băng giá vào mùa đông kéo dài nhiều tháng",
      "Địa hình quá bằng phẳng nên không có sông ngòi để lấy nước tưới và tiêu nước",
      "Đồng bằng rộng, địa hình trũng thấp quanh năm bị ngập do thủy triều dâng cao",
      "Đồng bằng nhỏ hẹp, đất nhiều cát, ít phù sa, thường chịu bão, lũ và hạn hán"
    ],
    "correctIndex": 3,
    "hint": "Đồng bằng bị chia cắt bởi các nhánh núi ăn ra sát biển và chịu nhiều thiên tai.",
    "explanation": "Kiến thức nền: đồng bằng ven biển miền Trung là các đồng bằng nhỏ do sông ngắn, dốc bồi đắp, bị các nhánh núi Trường Sơn đâm ngang ra biển chia cắt.\nVì sao đáp án đúng: đồng bằng hẹp ngang, đất nhiều cát, nghèo dinh dưỡng, phù sa ít; khí hậu khắc nghiệt với bão, lũ ở mùa mưa và hạn hán, gió phơn khô nóng ở mùa khô nên khó phát triển nông nghiệp quy mô lớn.\nVì sao các phương án còn lại sai: đồng bằng không rộng, trũng ngập như ĐBSCL; nước ta không có băng giá ở miền Trung; vùng có nhiều sông ngắn dốc chứ không thiếu sông.\nMẹo nhớ: miền Trung là nhỏ hẹp, cát pha, thiên tai; đối lập với đồng bằng châu thổ rộng, phù sa màu mỡ."
  },
  {
    "id": "G12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cảng biển nước sâu lớn nhất khu vực phía Nam hiện nay, có khả năng tiếp nhận tàu container trọng tải rất lớn đi thẳng sang châu Âu, châu Mỹ, là:",
    "options": [
      "Cụm cảng Cái Mép – Thị Vải",
      "Cảng Cần Thơ trên sông Hậu",
      "Cảng Năm Căn ở Cà Mau",
      "Cảng Mỹ Tho trên sông Tiền"
    ],
    "correctIndex": 0,
    "hint": "Cụm cảng nằm trên sông ven biển gần Vũng Tàu, ở vùng Đông Nam Bộ.",
    "explanation": "Kiến thức nền: cảng nước sâu cần luồng vào đủ sâu và gần biển để tàu container lớn ra vào mà không bị hạn chế bởi thủy triều và bồi lắng.\nVì sao đáp án đúng: cụm cảng Cái Mép – Thị Vải ở khu vực Vũng Tàu có luồng sâu, tiếp nhận tàu container siêu trọng tải chạy tuyến trực tiếp tới châu Âu và Bắc Mỹ, là cửa ngõ quốc tế của vùng kinh tế trọng điểm phía Nam.\nVì sao các phương án còn lại sai: cảng Mỹ Tho, Cần Thơ nằm sâu trong đồng bằng trên các sông Tiền, sông Hậu, luồng nông và bồi lắng nên tàu nhỏ; cảng Năm Căn ở Cà Mau có quy mô nhỏ.\nMẹo nhớ: nước sâu thì phải ở cửa biển (Cái Mép – Thị Vải, Hải Phòng – Lạch Huyện), không ở sâu trong đồng bằng."
  },
  {
    "id": "G12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự phân hóa thiên nhiên theo chiều Đông – Tây ở vùng đồi núi nước ta thể hiện rõ nhất ở:",
    "options": [
      "Sự thay đổi các đai thực vật từ chân núi lên đỉnh núi theo độ cao của địa hình",
      "Sự khác biệt giữa mùa hạ nóng ẩm và mùa đông lạnh khô trong cùng một địa điểm",
      "Sự đối lập mùa mưa, mùa khô giữa sườn Đông và sườn Tây Trường Sơn, khác biệt giữa Đông Bắc và Tây Bắc",
      "Sự thay đổi nhiệt độ trung bình năm từ Bắc vào Nam theo các vĩ độ khác nhau trên phạm vi cả nước"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ đến hướng gió mùa gặp hướng núi, nhất là dãy Trường Sơn.",
    "explanation": "Kiến thức nền: thiên nhiên nước ta phân hóa theo ba hướng là Bắc – Nam (vĩ độ), Đông – Tây (hướng gió và địa hình) và theo độ cao.\nVì sao đáp án đúng: ở Trường Sơn, sườn Đông đón gió mùa Đông Bắc và bão nên mưa nhiều vào thu đông, sườn Tây (Tây Nguyên) mưa vào mùa hạ nhờ gió Tây Nam; giữa Đông Bắc và Tây Bắc cũng khác nhau do dãy núi chắn gió.\nVì sao các phương án còn lại sai: nhiệt độ thay đổi từ Bắc vào Nam là phân hóa Bắc – Nam; đai thực vật là phân hóa theo độ cao; sự khác nhau giữa mùa hạ và mùa đông là biến động theo mùa.\nMẹo nhớ: Bắc – Nam do vĩ độ, Đông – Tây do gió và núi, trên – dưới do độ cao."
  },
  {
    "id": "G12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các cây công nghiệp lâu năm dưới đây, cây nào có diện tích lớn nhất ở Đông Nam Bộ?",
    "options": [
      "Cà phê",
      "Chè",
      "Hồ tiêu",
      "Cao su"
    ],
    "correctIndex": 3,
    "hint": "Cây lấy mủ, ưa đất đỏ badan và đất xám của miền Đông Nam Bộ.",
    "explanation": "Kiến thức nền: Đông Nam Bộ có đất đỏ badan, đất xám phù sa cổ, khí hậu cận xích đạo nóng quanh năm, thuận lợi cho cây công nghiệp nhiệt đới lâu năm.\nVì sao đáp án đúng: cao su là cây công nghiệp chủ lực, chiếm diện tích lớn nhất của vùng và Đông Nam Bộ cũng là vùng trồng cao su lớn nhất cả nước; ngoài ra vùng còn có điều và hồ tiêu với quy mô nhỏ hơn.\nVì sao các phương án còn lại sai: cà phê chủ yếu ở Tây Nguyên; chè chủ yếu ở Trung du và miền núi Bắc Bộ và Lâm Đồng, là cây cận nhiệt; hồ tiêu có diện tích nhỏ hơn cao su nhiều.\nMẹo nhớ: Đông Nam Bộ là cao su, Tây Nguyên là cà phê, miền núi phía Bắc là chè."
  },
  {
    "id": "G12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vùng nào dẫn đầu cả nước về sản lượng thủy sản (khai thác và nuôi trồng)?",
    "options": [
      "Đồng bằng sông Cửu Long",
      "Đồng bằng sông Hồng",
      "Bắc Trung Bộ",
      "Trung du và miền núi Bắc Bộ"
    ],
    "correctIndex": 0,
    "hint": "Vùng có nhiều ao, vuông nuôi tôm, cá tra và ngư trường ven bờ Tây Nam.",
    "explanation": "Kiến thức nền: thủy sản gồm khai thác (đánh bắt) và nuôi trồng; sản lượng phụ thuộc vào diện tích mặt nước, đường bờ biển, ngư trường và truyền thống nghề.\nVì sao đáp án đúng: ĐBSCL có hệ thống sông, kênh rạch dày, vùng ven biển dài, ngư trường rộng lớn, nuôi tôm, cá tra, cá ba sa phát triển mạnh; vùng dẫn đầu cả nước về sản lượng thủy sản và chiếm tỉ trọng rất lớn.\nVì sao các phương án còn lại sai: ĐBSH và Bắc Trung Bộ có sản lượng nhỏ hơn nhiều; Trung du và miền núi Bắc Bộ không giáp biển nên chủ yếu nuôi cá nước ngọt quy mô nhỏ.\nChiến lược làm bài: với câu hỏi vùng dẫn đầu thì ưu tiên vùng có lợi thế nổi trội nhất; đối chiếu Atlat trang Nông nghiệp để xem số liệu thủy sản theo tỉnh."
  },
  {
    "id": "G12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cơ cấu nguồn điện chính của ngành công nghiệp sản xuất điện nước ta hiện nay gồm:",
    "options": [
      "Nhiệt điện (than, khí), thủy điện và năng lượng tái tạo (điện mặt trời, điện gió)",
      "Hoàn toàn là thủy điện trên các sông lớn, không có nhiệt điện và năng lượng tái tạo",
      "Chỉ có nhiệt điện chạy bằng dầu mỏ nhập khẩu, không có thủy điện hay năng lượng tái tạo",
      "Điện hạt nhân và điện địa nhiệt chiếm tỉ trọng chủ yếu trong tổng sản lượng điện cả nước"
    ],
    "correctIndex": 0,
    "hint": "Cơ cấu nguồn điện ngày càng đa dạng, năng lượng tái tạo tăng nhanh.",
    "explanation": "Kiến thức nền: nước ta có thủy năng lớn trên các sông miền núi, có than ở Quảng Ninh, khí ở thềm lục địa phía Nam, nắng và gió thuận lợi ở Nam Trung Bộ, Tây Nguyên.\nVì sao đáp án đúng: nhiệt điện than, khí và thủy điện là hai nguồn chủ lực, đồng thời điện mặt trời và điện gió tăng rất nhanh những năm gần đây, làm cơ cấu nguồn điện đa dạng hơn.\nVì sao các phương án còn lại sai: nước ta chưa có điện hạt nhân đang vận hành, điện địa nhiệt không đáng kể; nhiệt điện dầu chiếm tỉ trọng nhỏ; thủy điện không phải là nguồn duy nhất.\nMẹo nhớ: điện Việt Nam là than, khí, nước, rồi nắng và gió; khi gặp từ chỉ có, hoàn toàn, thì rất dễ là phương án sai."
  },
  {
    "id": "G12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao ở vùng Duyên hải Nam Trung Bộ, nhất là Ninh Thuận và Bình Thuận, có mùa khô kéo dài và lượng mưa thấp?",
    "options": [
      "Nằm khuất gió sau các khối núi phía Tây, ít chịu tác động của bão và gió mùa Đông Bắc do hướng bờ biển",
      "Do nằm ở vĩ độ cao nhất cả nước nên chịu ảnh hưởng của các khối khí lạnh khô kéo dài",
      "Do có nhiều sông lớn chảy qua làm nước thoát nhanh nên không khí luôn khô hạn quanh năm ở đây",
      "Do không giáp biển nên không nhận được hơi ẩm từ đại dương mang vào sâu trong đất liền"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến vị trí khuất gió, nơi gió mang mưa phải vượt qua núi cao.",
    "explanation": "Kiến thức nền: lượng mưa của một nơi phụ thuộc vào hướng gió, địa hình chắn gió và ảnh hưởng của bão, dải hội tụ nhiệt đới.\nVì sao đáp án đúng: Ninh Thuận, Bình Thuận nằm khuất gió trước các khối núi và cao nguyên phía Tây chắn gió mùa Tây Nam, đường bờ biển ít đón gió mùa Đông Bắc ẩm và ít chịu tác động của bão nên mưa rất thấp, là nơi khô hạn nhất cả nước.\nVì sao các phương án còn lại sai: vùng này ở vĩ độ thấp hơn miền Bắc; vùng có giáp biển với đường bờ dài; sông ở đây nhỏ và ngắn chứ không phải nhiều sông lớn.\nChiến lược làm bài: câu giải thích khí hậu địa phương luôn có ba chìa khóa là hướng gió, địa hình chắn gió và bão; khô hạn cực đoan thường gắn với vị trí khuất gió."
  },
  {
    "id": "G12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Việc mở rộng các tuyến đường cao tốc từ TP. Hồ Chí Minh đi các tỉnh Đông Nam Bộ, Tây Nguyên và ĐBSCL có tác dụng chủ yếu là:",
    "options": [
      "Khiến các vùng nông thôn xa trung tâm bị cô lập hơn về giao thông và thị trường tiêu thụ",
      "Chỉ có tác dụng rút ngắn quãng đường đi lại của khách du lịch, không liên quan đến công nghiệp",
      "Làm giảm vai trò của các cảng biển và sân bay trong vận chuyển hàng hóa xuất khẩu của toàn khu vực phía Nam",
      "Tăng cường liên kết vùng, giảm ùn tắc, thu hút đầu tư và mở rộng không gian phát triển công nghiệp, dịch vụ"
    ],
    "correctIndex": 3,
    "hint": "Cao tốc giải quyết điểm nghẽn hạ tầng giao thông của vùng kinh tế trọng điểm phía Nam.",
    "explanation": "Kiến thức nền: giao thông vận tải là kết cấu hạ tầng quan trọng; cao tốc rút ngắn thời gian, giảm chi phí vận chuyển, nối các trung tâm công nghiệp với cảng biển và vùng nguyên liệu.\nVì sao đáp án đúng: các tuyến như TP. Hồ Chí Minh – Long Thành – Dầu Giây, Trung Lương – Mỹ Thuận – Cần Thơ kết nối đô thị lớn với các tỉnh lân cận, giảm tải quốc lộ, thu hút đầu tư và mở rộng không gian phát triển công nghiệp, dịch vụ.\nVì sao các phương án còn lại sai: cao tốc kết nối với cảng, sân bay nên bổ trợ chứ không làm giảm vai trò của chúng; tác dụng không chỉ giới hạn ở du lịch; cao tốc làm các vùng xa gần thị trường hơn.\nMẹo nhớ: hạ tầng giao thông tốt thì liên kết vùng mạnh, đầu tư nhiều, xuất nhập khẩu thuận lợi."
  },
  {
    "id": "G12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ý nghĩa của việc phát triển nông nghiệp công nghệ cao ở Đồng bằng sông Hồng và Đông Nam Bộ là:",
    "options": [
      "Mở rộng diện tích đất trồng bằng cách san lấp sông, kênh rạch và mặt nước ven đô thị lớn",
      "Tăng tối đa số lao động thủ công trên mỗi hecta để giải quyết việc làm cho nông thôn",
      "Tạo nông sản sạch, năng suất và giá trị cao cho đô thị lớn và xuất khẩu trong điều kiện quỹ đất hạn chế",
      "Giảm chi phí bằng cách hạ thấp tiêu chuẩn an toàn thực phẩm cho nông sản bán trong nước"
    ],
    "correctIndex": 2,
    "hint": "Các đô thị lớn đòi hỏi thực phẩm an toàn, chất lượng cao, trong khi đất ven đô ngày càng hẹp.",
    "explanation": "Kiến thức nền: ĐBSH và Đông Nam Bộ có các đô thị lớn như Hà Nội, TP. Hồ Chí Minh, thị trường tiêu thụ rộng nhưng đất nông nghiệp bị thu hẹp do đô thị hóa, công nghiệp hóa.\nVì sao đáp án đúng: nông nghiệp công nghệ cao (nhà màng, thủy canh, tưới tự động, giống mới) cho năng suất, chất lượng và giá trị trên mỗi đơn vị diện tích cao hơn, tạo nông sản sạch đáp ứng nhu cầu đô thị và xuất khẩu.\nVì sao các phương án còn lại sai: san lấp sông gây hại môi trường và không bền vững; tăng lao động thủ công đi ngược hướng nâng cao năng suất; hạ tiêu chuẩn an toàn làm mất thị trường.\nChiến lược làm bài: câu ý nghĩa thường chọn đáp án hướng tới hiệu quả kinh tế, chất lượng và bền vững; loại các phương án gây hại môi trường hoặc đi ngược xu thế."
  },
  {
    "id": "G12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhân tố tự nhiên nào ảnh hưởng trực tiếp nhất đến sự phân bố các cơ sở nuôi trồng thủy sản nước lợ ở nước ta?",
    "options": [
      "Các mỏ đá vôi và hang động cacxtơ ở vùng núi nội địa cách xa bờ biển",
      "Các bãi triều, đầm phá, cửa sông ven biển nơi nước ngọt và nước mặn pha trộn",
      "Các đỉnh núi cao trên 2.000 m có khí hậu mát mẻ quanh năm",
      "Các cao nguyên badan rộng lớn có đất đỏ màu mỡ ở Tây Nguyên"
    ],
    "correctIndex": 1,
    "hint": "Tôm sú, tôm thẻ chân trắng phát triển mạnh nơi sông gặp biển.",
    "explanation": "Kiến thức nền: nuôi trồng thủy sản nước lợ cần môi trường có độ mặn trung gian, thủy triều lên xuống, bùn đáy và nguồn nước ngọt từ sông bổ sung.\nVì sao đáp án đúng: bãi triều, đầm phá, cửa sông, rừng ngập mặn ven biển có nước ngọt và nước mặn hòa trộn, giàu dinh dưỡng, là nơi tôm sú, tôm thẻ chân trắng, cua, nghêu phát triển; vì vậy các ao đầm nuôi nước lợ tập trung ở ĐBSCL, ven biển ĐBSH và miền Trung.\nVì sao các phương án còn lại sai: mỏ đá vôi, đỉnh núi cao và cao nguyên badan đều ở nội địa, không có nước lợ.\nMẹo nhớ: nước lợ là nơi sông gặp biển, tức cửa sông, đầm phá, bãi triều."
  },
  {
    "id": "G12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Vùng nào ở nước ta có tỉ trọng giá trị sản xuất nông – lâm – thủy sản trong cơ cấu GRDP thấp nhất (do công nghiệp và dịch vụ chiếm tỉ trọng áp đảo)?",
    "options": [
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Tây Nguyên",
      "Trung du và miền núi Bắc Bộ"
    ],
    "correctIndex": 0,
    "hint": "Vùng công nghiệp hóa và đô thị hóa cao nhất cả nước.",
    "explanation": "Kiến thức nền: cơ cấu GRDP phản ánh trình độ phát triển; vùng càng công nghiệp hóa, đô thị hóa thì tỉ trọng nông, lâm, thủy sản càng thấp.\nVì sao đáp án đúng: Đông Nam Bộ có TP. Hồ Chí Minh và nhiều khu công nghiệp lớn, công nghiệp – xây dựng và dịch vụ chiếm tuyệt đại bộ phận GRDP, còn nông, lâm, thủy sản chỉ chiếm vài phần trăm.\nVì sao các phương án còn lại sai: Trung du và miền núi Bắc Bộ, ĐBSCL và Tây Nguyên là các vùng có thế mạnh nông, lâm, thủy sản nên tỉ trọng nông nghiệp còn cao hơn nhiều.\nChiến lược làm bài: khi đề hỏi tỉ trọng nông nghiệp thấp nhất thì nghĩ đến vùng đô thị hóa cao nhất; ngược lại, tỉ trọng nông nghiệp cao thường là Tây Nguyên, ĐBSCL, miền núi."
  },
  {
    "id": "G12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thành phố trực thuộc Trung ương nào nằm ở trung tâm vùng Đồng bằng sông Cửu Long?",
    "options": [
      "Mỹ Tho",
      "Long Xuyên",
      "Cà Mau",
      "Cần Thơ"
    ],
    "correctIndex": 3,
    "hint": "Đô thị loại đặc biệt cấp thành phố trực thuộc Trung ương, nằm bên bờ sông Hậu.",
    "explanation": "Kiến thức nền: ĐBSCL có nhiều đô thị lớn như Mỹ Tho, Long Xuyên, Cà Mau, Cần Thơ; trong đó chỉ có một thành phố trực thuộc Trung ương.\nVì sao đáp án đúng: Cần Thơ nằm bên sông Hậu, ở trung tâm đồng bằng, là đầu mối giao thông thủy, bộ, hàng không của vùng, có cảng, sân bay quốc tế và trường đại học lớn nên là trung tâm kinh tế, giáo dục, y tế của cả vùng.\nVì sao các phương án còn lại sai: Mỹ Tho, Cà Mau, Long Xuyên là các thành phố thuộc tỉnh, quy mô và vai trò nhỏ hơn, không phải thành phố trực thuộc Trung ương.\nMẹo nhớ: ĐBSCL có một thành phố trung ương duy nhất là Cần Thơ, gắn với sông Hậu."
  },
  {
    "id": "G12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Diện tích rừng ngập mặn nước ta từng bị suy giảm mạnh chủ yếu do:",
    "options": [
      "Khí hậu ven biển trở nên lạnh giá kéo dài, gây chết hàng loạt cây ngập mặn",
      "Chuyển đổi sang đầm nuôi tôm tự phát, chiến tranh hủy diệt và ô nhiễm môi trường",
      "Độ mặn nước biển giảm mạnh làm các loài cây ngập mặn không còn sống được",
      "Lượng phù sa sông ngòi tăng quá mức làm cây ngập mặn bị chết ngạt trên diện rộng"
    ],
    "correctIndex": 1,
    "hint": "Hoạt động của con người ở vùng cửa sông ven biển, nhất là nuôi trồng thủy sản.",
    "explanation": "Kiến thức nền: rừng ngập mặn mọc ở vùng triều cửa sông, có vai trò chắn sóng, chống xói lở, nơi sinh sản của nhiều loài thủy sản; ĐBSCL và ven biển Bắc Bộ có diện tích lớn.\nVì sao đáp án đúng: nhiều diện tích rừng bị phá để làm đầm nuôi tôm tự phát, chiến tranh (chất độc hóa học) tàn phá, thêm khai thác củi, than và ô nhiễm môi trường, khiến rừng thu hẹp mạnh.\nVì sao các phương án còn lại sai: độ mặn, phù sa và nhiệt độ ven biển không thay đổi đột ngột theo hướng bất lợi như các phương án nêu; cây ngập mặn thích nghi tốt với môi trường triều.\nChiến lược làm bài: với câu hỏi nguyên nhân suy giảm tài nguyên sinh vật, ưu tiên nguyên nhân do con người (khai thác quá mức, chuyển đổi mục đích sử dụng, chiến tranh) hơn là biến động tự nhiên bất thường."
  },
  {
    "id": "G12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cảng hàng không quốc tế quy mô lớn được xây dựng ở vùng Đông Nam Bộ nhằm giảm tải cho sân bay Tân Sơn Nhất là:",
    "options": [
      "Sân bay quốc tế Long Thành",
      "Sân bay quốc tế Cần Thơ",
      "Sân bay quốc tế Phú Bài",
      "Sân bay quốc tế Cát Bi"
    ],
    "correctIndex": 0,
    "hint": "Sân bay này nằm ở phía Đông TP. Hồ Chí Minh, thuộc Đông Nam Bộ.",
    "explanation": "Kiến thức nền: sân bay Tân Sơn Nhất nằm trong nội đô TP. Hồ Chí Minh, quy mô khai thác đã gần tới hạn, nên cần một cảng hàng không mới đủ lớn để chia sẻ lưu lượng.\nVì sao đáp án đúng: Cảng hàng không quốc tế Long Thành ở phía Đông TP. Hồ Chí Minh được xây dựng với quy mô lớn, nhằm trở thành trung tâm trung chuyển hàng không của khu vực, giảm tải cho Tân Sơn Nhất và gắn với cao tốc, cụm cảng Cái Mép – Thị Vải.\nVì sao các phương án còn lại sai: sân bay Cần Thơ ở ĐBSCL, Phú Bài ở Thừa Thiên Huế (Bắc Trung Bộ) và Cát Bi ở Hải Phòng (ĐBSH) đều không thuộc Đông Nam Bộ.\nMẹo nhớ: nhận ra vị trí địa lí của câu hỏi (vùng Đông Nam Bộ) giúp loại ngay các sân bay ở vùng khác."
  },
  {
    "id": "G12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặc điểm nổi bật của ngành du lịch Việt Nam trong giai đoạn hội nhập hiện nay là:",
    "options": [
      "Chưa có di sản thế giới nào của nước ta được UNESCO công nhận, nên sức hút đối với khách quốc tế còn rất hạn chế",
      "Doanh thu du lịch giảm liên tục qua các năm do không có thêm sản phẩm và điểm đến mới để thu hút du khách",
      "Lượng khách quốc tế và nội địa tăng trưởng mạnh, doanh thu tăng nhờ sản phẩm đa dạng và chính sách thị thực thông thoáng",
      "Chỉ đón khách du lịch nội địa, không tiếp nhận và phục vụ khách du lịch quốc tế đến tham quan Việt Nam hằng năm"
    ],
    "correctIndex": 2,
    "hint": "Chính sách thị thực điện tử và quảng bá điểm đến quốc tế góp phần tăng khách.",
    "explanation": "Kiến thức nền: nước ta có tài nguyên du lịch tự nhiên và nhân văn phong phú, nhiều di sản được UNESCO công nhận như Vịnh Hạ Long, Phong Nha – Kẻ Bàng, Phố cổ Hội An, quần thể di tích Cố đô Huế.\nVì sao đáp án đúng: sau giai đoạn khó khăn, du lịch phục hồi và tăng trưởng, lượng khách quốc tế và nội địa tăng, doanh thu tăng nhờ đa dạng sản phẩm (biển đảo, văn hóa, sinh thái, MICE) và chính sách thị thực thuận lợi.\nVì sao các phương án còn lại sai: nước ta có nhiều di sản thế giới; du lịch đón cả khách quốc tế và nội địa; doanh thu không giảm liên tục mà tăng lên cùng hội nhập.\nChiến lược làm bài: gặp các phương án phủ định tuyệt đối như chưa có, chỉ đón, giảm liên tục thì thường sai; đáp án đúng thường phản ánh xu hướng phát triển chung."
  },
  {
    "id": "G12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Các cây công nghiệp lâu năm là mặt hàng xuất khẩu chủ lực của nước ta gồm:",
    "options": [
      "Lạc, đậu tương, mía, thuốc lá và các cây hằng năm khác",
      "Cà phê, cao su, hồ tiêu, điều và chè",
      "Lúa mì, củ cải đường, ô liu, cọ dầu và các cây ôn đới",
      "Bông, đay, cói, dâu tằm và các cây lấy sợi truyền thống"
    ],
    "correctIndex": 1,
    "hint": "Việt Nam thuộc nhóm đứng đầu thế giới về xuất khẩu hạt điều, hồ tiêu, cà phê.",
    "explanation": "Kiến thức nền: cây công nghiệp lâu năm được trồng một lần, thu hoạch nhiều năm, gồm cà phê, cao su, hồ tiêu, điều, chè, dừa; cây hằng năm gồm lạc, đậu tương, mía, bông, đay, cói.\nVì sao đáp án đúng: cà phê (Tây Nguyên), cao su (Đông Nam Bộ), hồ tiêu, điều và chè là các mặt hàng nông sản xuất khẩu chủ lực, đưa nước ta vào nhóm các nước xuất khẩu hàng đầu thế giới về cà phê, hạt điều, hồ tiêu.\nVì sao các phương án còn lại sai: lạc, đậu tương, mía, thuốc lá, bông, đay là cây hằng năm; lúa mì, củ cải đường, ô liu là cây ôn đới hoặc cận nhiệt, nước ta không trồng quy mô lớn.\nMẹo nhớ: lâu năm là cà phê, cao su, hồ tiêu, điều, chè; hằng năm là lạc, đậu tương, mía, bông, đay."
  },
  {
    "id": "G12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao trong những năm gần đây, ngành công nghiệp dệt may và da giày của nước ta chịu áp lực cạnh tranh gay gắt hơn?",
    "options": [
      "Do nước ta không còn lao động có kĩ năng và kinh nghiệm để làm việc trong các nhà máy dệt may, da giày hiện nay",
      "Do máy móc hiện đại không thể thực hiện các công đoạn may nên hoạt động sản xuất của các nhà máy bị đình trệ kéo dài",
      "Do người tiêu dùng trên thế giới ngừng mua quần áo, giày dép nên đơn hàng giảm về gần bằng không trong nhiều năm liền",
      "Yêu cầu chuyển đổi xanh, truy xuất nguồn gốc, tự chủ nguyên phụ liệu ngày càng cao và chi phí nhân công tăng"
    ],
    "correctIndex": 3,
    "hint": "Các thị trường EU, Hoa Kỳ ngày càng đòi hỏi tiêu chuẩn xanh và quy tắc xuất xứ.",
    "explanation": "Kiến thức nền: dệt may, da giày là ngành truyền thống, sử dụng nhiều lao động, xuất khẩu lớn sang Hoa Kỳ, EU, Nhật Bản, Hàn Quốc nhưng phụ thuộc nhiều vào nguyên phụ liệu nhập khẩu.\nVì sao đáp án đúng: thị trường nhập khẩu đòi hỏi sản xuất xanh, minh bạch nguồn gốc, quy tắc xuất xứ từ sợi, vải trở đi; trong khi đó chi phí nhân công tăng và nhiều nước khác cạnh tranh đơn hàng, buộc doanh nghiệp phải đầu tư công nghệ, nguyên liệu và thiết kế.\nVì sao các phương án còn lại sai: ngành vẫn dùng máy móc kết hợp lao động; nhu cầu mặc không biến mất; lao động nước ta vẫn có kĩ năng, vấn đề là nâng cao năng suất và giá trị gia tăng.\nChiến lược làm bài: câu hỏi vận dụng cao thường chọn đáp án phản ánh áp lực thực tế (tiêu chuẩn, chi phí, cạnh tranh), loại các phương án cực đoan, phi thực tế."
  },
  {
    "id": "G12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bắc Trung Bộ và Duyên hải Nam Trung Bộ có điểm chung nào về mặt tự nhiên?",
    "options": [
      "Có đồng bằng châu thổ rộng lớn với đất phù sa màu mỡ, lớn nhất trong các vùng kinh tế của cả nước hiện nay",
      "Lãnh thổ hẹp ngang, phía Đông giáp biển, phía Tây có dãy Trường Sơn và chịu nhiều thiên tai bão lũ",
      "Có mùa đông lạnh kéo dài khoảng ba tháng, nhiệt độ trung bình các tháng đều dưới 15 độ C",
      "Có đường bờ biển ngắn, hầu như không có vũng vịnh nên không xây dựng được cảng biển lớn"
    ],
    "correctIndex": 1,
    "hint": "Cấu trúc điển hình là Trường Sơn ở phía Tây, đồng bằng nhỏ ở giữa, Biển Đông ở phía Đông.",
    "explanation": "Kiến thức nền: hai vùng nằm liền kề trên dải đất miền Trung, tựa lưng vào dãy Trường Sơn và hướng ra Biển Đông.\nVì sao đáp án đúng: lãnh thổ hẹp ngang theo chiều Đông – Tây, đồng bằng ven biển nhỏ hẹp bị núi ăn ngang ra biển chia cắt, phía Tây là núi và cao nguyên, phía Đông là biển; vùng này còn chịu bão, lũ, hạn hán thường xuyên.\nVì sao các phương án còn lại sai: đồng bằng châu thổ lớn nhất cả nước là ĐBSCL và ĐBSH; mùa đông lạnh dài ba tháng chỉ có ở miền núi phía Bắc; hai vùng có đường bờ biển dài và nhiều vũng vịnh, cảng nước sâu như Vũng Áng, Chân Mây, Dung Quất, Quy Nhơn, Cam Ranh.\nMẹo nhớ: miền Trung gồm Trường Sơn ở Tây, đồng bằng nhỏ ở giữa, biển ở Đông, thiên tai nhiều."
  },
  {
    "id": "G12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Biện pháp hiệu quả nhất để nâng cao giá trị kinh tế cho sản phẩm lúa gạo xuất khẩu của Việt Nam hiện nay là:",
    "options": [
      "Không cần kiểm soát dư lượng thuốc bảo vệ thực vật để giảm chi phí sản xuất và tăng thu nhập cho nông dân",
      "Tập trung xuất khẩu gạo phẩm cấp thấp với giá rẻ để tăng nhanh sản lượng bán ra thị trường thế giới",
      "Phát triển giống lúa thơm chất lượng cao, sản xuất lúa giảm phát thải, chế biến sâu và xây dựng thương hiệu gạo Việt",
      "Tăng diện tích lúa lên gấp ba lần bằng cách chặt phá rừng và lấn chiếm đất lâm nghiệp ở các vùng núi phía Bắc của đất nước"
    ],
    "correctIndex": 2,
    "hint": "Hướng đi bền vững là chuyển từ chạy theo sản lượng sang chất lượng và thương hiệu.",
    "explanation": "Kiến thức nền: Việt Nam là nước xuất khẩu gạo hàng đầu thế giới nhưng giá trị còn chưa cao; thị trường ngày càng yêu cầu chất lượng, an toàn và giảm phát thải.\nVì sao đáp án đúng: giống lúa thơm chất lượng cao (như ST25), canh tác giảm phát thải theo đề án phát triển bền vững 1 triệu ha lúa chất lượng cao ở ĐBSCL, chế biến sâu và xây dựng thương hiệu giúp gạo bán được giá cao, tăng thu nhập cho nông dân.\nVì sao các phương án còn lại sai: phá rừng mở rộng diện tích gây hại môi trường; bỏ kiểm soát dư lượng làm mất thị trường; bán gạo thấp cấp giá rẻ khiến giá trị thấp và dễ bị cạnh tranh.\nChiến lược làm bài: câu hỏi biện pháp thường đúng khi nêu giải pháp bền vững, nâng chất lượng, gắn với thị trường; loại các giải pháp phá rừng, bỏ tiêu chuẩn."
  },
  {
    "id": "G12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Địa Lí 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Yếu tố chủ yếu thúc đẩy sự chuyển dịch cơ cấu kinh tế theo hướng hiện đại ở Đồng bằng sông Hồng hiện nay là:",
    "options": [
      "Nguồn thủy năng dồi dào trên các sông lớn chảy qua địa bàn đồng bằng châu thổ, phục vụ phát triển thủy điện",
      "Thu hút mạnh vốn đầu tư (FDI và tư nhân), hạ tầng đồng bộ, nguồn nhân lực chất lượng cao và chính sách phát triển vùng",
      "Nguồn khoáng sản phong phú và diện tích đất feralit rộng lớn tập trung chủ yếu ở khu vực trung du phía Tây của vùng",
      "Diện tích rừng tự nhiên lớn nhất cả nước, cung cấp nguồn nguyên liệu dồi dào cho công nghiệp chế biến lâm sản"
    ],
    "correctIndex": 1,
    "hint": "Vốn đầu tư, công nghệ, hạ tầng kết nối và nhân lực là các động lực quan trọng.",
    "explanation": "Kiến thức nền: ĐBSH có Thủ đô Hà Nội, cảng Hải Phòng, sân bay Nội Bài, nhiều khu công nghiệp, dân cư đông, lao động có trình độ cao, nằm trong vùng kinh tế trọng điểm Bắc Bộ.\nVì sao đáp án đúng: dòng vốn FDI và vốn tư nhân vào công nghiệp công nghệ cao, điện tử; hạ tầng cảng biển, cao tốc, sân bay đồng bộ; nguồn nhân lực chất lượng và chính sách liên kết vùng thúc đẩy chuyển dịch theo hướng công nghiệp, dịch vụ hiện đại.\nVì sao các phương án còn lại sai: khoáng sản và đất feralit ở vùng trung du miền núi; rừng tự nhiên lớn và thủy năng dồi dào đặc trưng của các vùng núi, không phải ĐBSH.\nMẹo nhớ: vùng đồng bằng đông dân mạnh về nhân lực, vốn và hạ tầng; vùng núi mạnh về khoáng sản, rừng, thủy điện."
  },
  {
    "id": "G12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi làm bài thi Địa Lí có câu hỏi sử dụng Atlat, cách làm nhanh và chính xác nhất là:",
    "options": [
      "Chỉ đọc câu hỏi rồi chọn phương án có nhiều chữ nhất mà không cần xem bản đồ trong Atlat để đối chiếu",
      "Lật lần lượt từng trang Atlat từ trang đầu đến trang cuối cho đến khi tình cờ thấy nội dung cần tìm kiếm",
      "Dựa hoàn toàn vào trí nhớ mà không cần mở Atlat để kiểm chứng lại thông tin, vị trí trong câu hỏi đã cho",
      "Xác định từ khóa đối tượng, mở đúng trang Atlat, đối chiếu bảng chú giải rồi đọc kĩ ranh giới và kí hiệu"
    ],
    "correctIndex": 3,
    "hint": "Nắm chắc mục lục các trang Atlat giúp tiết kiệm rất nhiều thời gian.",
    "explanation": "Kiến thức nền: Atlat Địa lí Việt Nam được sắp xếp theo nhóm nội dung (hành chính, tự nhiên, dân cư, kinh tế ngành, kinh tế vùng); mỗi trang có bảng chú giải riêng.\nVì sao đáp án đúng: từ khóa cho biết cần tìm ngành, vùng hay hiện tượng nào, từ đó mở đúng trang; đọc chú giải để hiểu kí hiệu, màu sắc, rồi mới đọc ranh giới và vị trí nên vừa nhanh vừa không nhầm.\nVì sao các phương án còn lại sai: chỉ dựa trí nhớ dễ nhầm; chọn đáp án theo số chữ là đoán mò; lật từng trang tốn rất nhiều thời gian.\nChiến lược làm bài: thuộc mục lục Atlat từ khi ôn tập, tập tìm trang trong 15 đến 20 giây, luôn xem chú giải trước khi đọc số liệu hoặc kí hiệu."
  },
  {
    "id": "G12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bẫy thường gặp trong các câu hỏi trắc nghiệm Địa Lí dạng phủ định (KHÔNG đúng, NGOẠI TRỪ) là:",
    "options": [
      "Đọc lướt, bỏ sót chữ KHÔNG nên chọn nhầm ngay phương án đúng đầu tiên gặp được",
      "Bản đồ Atlat không có màu sắc nên khó phân biệt các đối tượng cần tìm trong câu hỏi",
      "Số liệu trong bảng đề bài cho thường quá tròn nên không thể dùng để tính toán",
      "Các phương án trả lời thường quá ngắn nên khó phân biệt được phương án đúng và sai"
    ],
    "correctIndex": 0,
    "hint": "Hãy gạch chân các từ KHÔNG, KHÁC, NGOẠI TRỪ khi đọc đề.",
    "explanation": "Kiến thức nền: câu hỏi phủ định yêu cầu tìm phương án sai hoặc phương án khác biệt, ngược với thói quen tìm phương án đúng.\nVì sao đáp án đúng: nếu đọc lướt và bỏ sót từ phủ định, thí sinh sẽ chọn ngay phương án đúng đầu tiên mà mình nhận ra, trong khi đề yêu cầu chọn phương án sai; đây là lỗi mất điểm rất oan ở câu dễ.\nVì sao các phương án còn lại sai: Atlat có màu sắc và chú giải rõ; độ dài phương án và độ tròn của số liệu không phải là bẫy đặc trưng của câu phủ định.\nChiến lược làm bài: gạch chân từ phủ định, kiểm tra từng phương án và đánh dấu đúng hoặc sai, chọn phương án sai duy nhất; đọc lại câu hỏi một lần trước khi tô đáp án."
  },
  {
    "id": "G12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các câu hỏi tính toán số liệu Địa Lí (mật độ dân số, năng suất, tốc độ tăng trưởng, cán cân xuất nhập khẩu), lỗi phổ biến nhất cần tránh là:",
    "options": [
      "Đọc kĩ đơn vị ghi ở tên bảng và đơn vị mà câu hỏi yêu cầu trước khi bắt đầu tính toán",
      "Làm tròn kết quả theo đúng yêu cầu của đề bài và đúng quy tắc làm tròn số thông thường",
      "Quên đổi đơn vị đo (nghìn ha và ha, triệu người và người, tấn và tạ) trước khi bấm máy tính",
      "Bấm máy tính quá nhanh nên làm xong bài sớm hơn nhiều so với thời gian quy định"
    ],
    "correctIndex": 2,
    "hint": "Hãy khoanh tròn đơn vị ở đầu bảng và đơn vị đề bài yêu cầu.",
    "explanation": "Kiến thức nền: số liệu trong bảng thường ghi bằng nghìn ha, triệu người, nghìn tấn, tỉ USD; đề có thể yêu cầu kết quả ở đơn vị khác như tạ/ha, người/km².\nVì sao đáp án đúng: nếu quên đổi đơn vị trước khi tính, kết quả có thể lệch hàng chục, hàng nghìn lần; đây là lỗi mất điểm phổ biến nhất ở dạng câu hỏi tính toán.\nVì sao các phương án còn lại sai: đọc kĩ đơn vị và làm tròn đúng quy tắc là việc nên làm, không phải lỗi; bấm máy nhanh không phải là lỗi nếu số liệu đã được nhập chính xác.\nChiến lược làm bài: khoanh đơn vị đầu bảng và đơn vị đề hỏi, viết công thức ra nháp, tính xong kiểm tra độ lớn kết quả có hợp lí hay không (ví dụ năng suất lúa cỡ vài chục tạ/ha)."
  },
  {
    "id": "G12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi gặp câu hỏi vận dụng cao hỏi về nguyên nhân chủ yếu hoặc giải pháp quan trọng nhất, bí quyết chọn đáp án đúng là:",
    "options": [
      "Chọn ngẫu nhiên theo cảm tính mà không phân tích từ khóa vùng, ngành và mục tiêu của đề",
      "Chọn phương án bao quát, sát bản chất địa lí của vùng hoặc ngành và giải quyết trực tiếp vấn đề đề bài nêu",
      "Chọn phương án chỉ nêu một chi tiết rất nhỏ, không liên quan trực tiếp đến từ khóa chính của câu hỏi, miễn nghe có vẻ hợp lí",
      "Chọn phương án có chứa các từ cực đoan như hoàn toàn, duy nhất vì nghe có vẻ chắc chắn nhất"
    ],
    "correctIndex": 1,
    "hint": "Phương án đúng thường gắn sát từ khóa của câu hỏi và nêu đủ các khía cạnh quan trọng.",
    "explanation": "Kiến thức nền: câu hỏi vận dụng cao thường có phương án đúng là phương án nêu đúng quan hệ nhân quả hoặc giải pháp có tính hệ thống, còn phương án sai thường lệch trọng tâm hoặc quá cực đoan.\nVì sao đáp án đúng: phân tích từ khóa (ngành nào, vùng nào, mục tiêu gì) rồi chọn phương án bao quát, sát bản chất và giải quyết trực tiếp vấn đề, thường kết hợp các yếu tố tự nhiên, kinh tế – xã hội.\nVì sao các phương án còn lại sai: chi tiết nhỏ không đủ để giải thích; từ cực đoan như hoàn toàn, duy nhất hiếm khi đúng trong địa lí; chọn ngẫu nhiên bỏ phí kiến thức.\nChiến lược làm bài: gạch từ khóa, loại phương án lạc đề và cực đoan, so sánh hai phương án còn lại xem phương án nào đáp ứng trực tiếp yêu cầu câu hỏi hơn."
  },
  {
    "id": "G12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đọc bản đồ Công nghiệp năng lượng trong Atlat, cách làm đúng để phân biệt nhà máy nhiệt điện và nhà máy thủy điện là:",
    "options": [
      "Dựa vào cỡ chữ của tên nhà máy, tên viết bằng chữ in lớn là thủy điện còn tên viết bằng chữ nhỏ là nhiệt điện",
      "Dựa vào màu nền của vùng lãnh thổ trên bản đồ, vùng nào có màu xanh thì mọi nhà máy điện ở đó đều là thủy điện",
      "Đối chiếu kí hiệu trong bảng chú giải của chính trang bản đồ, kết hợp nhớ thủy điện gắn với sông ở miền núi còn nhiệt điện gắn với mỏ than, khí hoặc nơi tiêu thụ",
      "Nhớ rằng mọi trang Atlat đều dùng chung một kí hiệu cố định cho nhà máy điện nên không bao giờ cần xem bảng chú giải khi làm bài"
    ],
    "correctIndex": 2,
    "hint": "Kí hiệu và màu sắc có thể khác nhau giữa các trang bản đồ nên phải kiểm tra chú giải.",
    "explanation": "Kiến thức nền: bảng chú giải của mỗi trang Atlat giải thích kí hiệu nhà máy điện theo loại và quy mô; thủy điện xây trên sông có thác ghềnh ở miền núi, nhiệt điện đặt gần mỏ than, khí hoặc trung tâm tiêu thụ điện.\nVì sao đáp án đúng: kết hợp đọc chú giải với suy luận vị trí địa lí giúp nhận ra nhanh loại nhà máy và kiểm tra chéo kết quả, ví dụ thủy điện Hòa Bình, Sơn La trên sông Đà, nhiệt điện Phả Lại, Quảng Ninh gần mỏ than, Phú Mỹ, Cà Mau gần khí.\nVì sao các phương án còn lại sai: kí hiệu có thể khác nhau giữa các trang; màu nền không phản ánh loại nhà máy; cỡ chữ chỉ liên quan đến quy mô hoặc trình bày.\nChiến lược làm bài: luôn xem chú giải trước, không nhớ máy móc một kí hiệu, và đối chiếu với kiến thức về vị trí để tránh nhầm."
  },
  {
    "id": "G12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi so sánh hai vùng kinh tế (ví dụ ĐBSH và ĐBSCL, hoặc Đông Nam Bộ và Tây Nguyên), cần tập trung vào:",
    "options": [
      "Bỏ qua các yếu tố tự nhiên và chỉ liệt kê những điểm giống nhau giữa hai vùng được so sánh",
      "Học thuộc dân số lẻ đến từng người của từng xã trong mỗi vùng để có số liệu chính xác nhất",
      "Chỉ ghi nhớ tên các tỉnh, thành phố của một vùng mà không cần quan tâm đến vùng còn lại",
      "Thế mạnh đặc trưng, hạn chế chủ yếu và hướng chuyên môn hóa khác nhau của từng vùng"
    ],
    "correctIndex": 3,
    "hint": "So sánh phải bám vào điểm khác biệt đặc trưng, không liệt kê chung chung.",
    "explanation": "Kiến thức nền: mỗi vùng kinh tế có điều kiện tự nhiên, dân cư và thế mạnh riêng; câu hỏi so sánh đòi hỏi nêu được điểm giống, điểm khác và nguyên nhân.\nVì sao đáp án đúng: nắm từ khóa đặc trưng như ĐBSH (dân cư đông, thâm canh, vụ đông, công nghiệp, dịch vụ), ĐBSCL (lúa, thủy sản, đất phèn mặn), Tây Nguyên (đất badan, cà phê, mùa khô), Đông Nam Bộ (đô thị, FDI, dầu khí) giúp phân biệt rạch ròi các vùng.\nVì sao các phương án còn lại sai: bỏ qua tự nhiên làm mất nền tảng giải thích; học số liệu lẻ vô ích; chỉ nhớ tên tỉnh không đủ để so sánh.\nChiến lược làm bài: lập bảng đối chiếu theo từng tiêu chí (vị trí, tự nhiên, dân cư, thế mạnh, hạn chế) khi ôn tập; trong bài làm, nêu điểm khác nổi bật rồi giải thích bằng nhân tố tự nhiên hoặc xã hội."
  },
  {
    "id": "G12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "hard",
    "question": "Với dạng câu hỏi Đúng/Sai (gồm 4 ý a, b, c, d trong cấu trúc đề thi tốt nghiệp THPT mới), chiến thuật làm bài hiệu quả là:",
    "options": [
      "Chỉ đọc kĩ ý a rồi suy ra ba ý còn lại sẽ có cùng kết quả đúng hoặc sai với ý a",
      "Bỏ qua bảng số liệu và biểu đồ đề cho, chỉ dựa vào cảm tính để quyết định từng ý đúng hay sai",
      "Nếu ý a đúng thì mặc định các ý b, c, d cũng đúng để tiết kiệm thời gian làm bài",
      "Đọc kĩ và kiểm chứng độc lập từng ý a, b, c, d dựa vào kiến thức chuẩn hoặc bảng số liệu, biểu đồ đề cho"
    ],
    "correctIndex": 3,
    "hint": "Mỗi ý a, b, c, d là một mệnh đề độc lập cần kiểm tra riêng.",
    "explanation": "Kiến thức nền: trong cấu trúc đề mới, mỗi câu đúng/sai có bốn ý a, b, c, d; điểm của câu tăng dần theo số ý đúng, trả lời đúng cả bốn ý mới được điểm tối đa của câu.\nVì sao đáp án đúng: mỗi ý là một mệnh đề độc lập, có thể đúng hoặc sai không phụ thuộc ý khác; kiểm chứng từng ý bằng kiến thức hoặc số liệu đề cho (tính toán, so sánh) là cách làm chắc chắn.\nVì sao các phương án còn lại sai: bỏ qua bảng, biểu đồ làm mất căn cứ; suy ra ý này từ ý khác hoặc cho rằng các ý cùng đúng đều là sai logic.\nChiến lược làm bài: gạch chân từ khóa trong từng ý (tăng, giảm, lớn nhất, gấp), tính toán nhanh nếu có bảng số liệu, đánh dấu ý chưa chắc để quay lại."
  },
  {
    "id": "G12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi nhận xét biểu đồ TRÒN thể hiện cơ cấu (%), ta có thể rút ra kết luận nào sau đây?",
    "options": [
      "Tính được mật độ dân số của vùng mà không cần biết thêm diện tích của vùng đó, chỉ dựa vào các hình quạt",
      "So sánh tỉ trọng (%) giữa các thành phần hoặc sự thay đổi tỉ trọng qua hai năm (tăng hay giảm bao nhiêu điểm phần trăm)",
      "Biết chắc số lượng tỉnh, thành phố của cả nước nhờ đếm số hình quạt có trên biểu đồ tròn cơ cấu",
      "Kết luận chắc chắn giá trị tuyệt đối tăng hay giảm dù biểu đồ không ghi tổng số của các thành phần"
    ],
    "correctIndex": 1,
    "hint": "Biểu đồ tròn chỉ cho biết phần trăm, chưa cho biết tổng quy mô.",
    "explanation": "Kiến thức nền: biểu đồ tròn chỉ thể hiện phần trăm mỗi thành phần trong tổng 100%, không cho biết giá trị tuyệt đối nếu đề không ghi tổng số.\nVì sao đáp án đúng: từ biểu đồ tròn ta so sánh tỉ trọng giữa các thành phần (lớn nhất, nhỏ nhất) và, nếu có hai biểu đồ ở hai năm, nhận xét tỉ trọng tăng hay giảm bao nhiêu điểm phần trăm.\nVì sao các phương án còn lại sai: mật độ dân số cần cả dân số và diện tích; số hình quạt không cho biết số tỉnh; tỉ trọng giảm chưa chắc giá trị tuyệt đối giảm nếu tổng quy mô tăng mạnh.\nChiến lược làm bài: dùng đúng cụm từ tỉ trọng khi nhận xét biểu đồ cơ cấu, chỉ nói giá trị tăng hay giảm khi có số liệu tuyệt đối hoặc tổng số."
  },
  {
    "id": "G12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thứ tự ưu tiên phân bổ thời gian hợp lí trong phòng thi môn Địa Lí (thời gian làm bài 50 phút) là:",
    "options": [
      "Nộp bài sớm sau khoảng mười phút làm bài khi chưa kiểm tra lại các câu đã trả lời, dù các câu dễ vẫn còn chưa được làm",
      "Làm nhanh các câu nhận biết và Atlat trước, rồi câu thông hiểu và bảng số liệu, sau đó câu vận dụng cao, cuối cùng rà soát lại bài",
      "Làm bài từ câu cuối cùng lên câu đầu tiên, không theo thứ tự mức độ khó dễ của các câu hỏi trong đề",
      "Dành bốn mươi phút cho hai câu khó nhất rồi làm qua loa tất cả các câu còn lại của đề thi Địa Lí"
    ],
    "correctIndex": 1,
    "hint": "Ăn chắc các câu dễ trước để có tâm lí tự tin cho các câu phân hóa.",
    "explanation": "Kiến thức nền: đề thi Địa Lí có các câu từ nhận biết, thông hiểu đến vận dụng, thời gian làm bài là 50 phút nên cần quản lí thời gian chặt chẽ.\nVì sao đáp án đúng: làm trước câu dễ và câu Atlat để lấy chắc điểm, sau đó đến bảng số liệu và câu thông hiểu, dành thời gian còn lại cho câu vận dụng cao, cuối cùng rà soát; cách này tối đa hóa điểm và giảm áp lực.\nVì sao các phương án còn lại sai: nộp sớm khi chưa kiểm tra dễ sai sót; làm ngược thứ tự không có chiến lược; dành quá nhiều thời gian cho câu khó khiến bỏ lỡ câu dễ.\nChiến lược làm bài: câu nào quá 1 phút mà chưa ra thì đánh dấu và bỏ qua; luyện đề có bấm giờ để quen nhịp; dành 5 phút cuối kiểm tra phiếu trả lời, đặc biệt các câu phủ định và tính toán."
  },
  {
    "id": "G12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật đạt điểm 10 môn Địa Lí với phương pháp đọc nhanh Atlat",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nguyên tắc cốt lõi để đạt điểm cao phần Địa Lí tự nhiên và kinh tế Việt Nam là:",
    "options": [
      "Bỏ qua phần Địa Lí các vùng kinh tế vì cho rằng phần này ít xuất hiện trong đề thi",
      "Không cần luyện đề thi thử vì chỉ cần đọc lại sách giáo khoa một lượt là đủ để làm bài",
      "Hiểu rõ mối quan hệ nhân quả giữa tự nhiên, dân cư và kinh tế thay vì học vẹt máy móc",
      "Chỉ học thuộc tên các con sông mà không cần biết vị trí và hướng chảy của từng con sông"
    ],
    "correctIndex": 2,
    "hint": "Địa lí là môn khoa học logic: vị trí và tự nhiên quy định thế mạnh kinh tế.",
    "explanation": "Kiến thức nền: địa lí nghiên cứu mối liên hệ giữa các thành phần tự nhiên, dân cư và kinh tế trên lãnh thổ; nhiều câu vận dụng chỉ hỏi vì sao hoặc giải pháp.\nVì sao đáp án đúng: hiểu chuỗi nhân quả như địa hình, khí hậu, đất đai quy định cây trồng, ngành kinh tế rồi đến thế mạnh, hạn chế và giải pháp giúp trả lời được cả câu quen lẫn câu mới.\nVì sao các phương án còn lại sai: tên sông không có vị trí thì không dùng được với Atlat; phần Địa Lí vùng kinh tế chiếm tỉ trọng lớn trong đề; chỉ đọc sách một lượt mà không luyện đề thì thiếu kĩ năng.\nChiến lược làm bài: khi ôn, vẽ sơ đồ nhân quả cho từng vùng, kết hợp Atlat và luyện đề bấm giờ; sau mỗi đề ghi lại lỗi sai để tránh lặp lại."
  }
];

export const getQuestionsByWeekGeo12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_GEO12.filter(q => q.week === num);
};

export const getFilteredQuestionsGeo12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_GEO12];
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
