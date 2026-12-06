import type { TopicEntry } from '../types/topic';

export const goldminePart2: TopicEntry[] = [
  {
    id: 'japans-lost-decades',
    tier: 'goldmine',
    order: 13,
    originalTitle: "Japan's lost decades",
    viTitle: 'Những Thập kỷ Mất mát của Nhật Bản',
    subtitle: 'Vì sao hạ lãi suất về 0% suốt 20 năm vẫn bất lực? Bài học "Suy thoái Bảng cân đối kế toán" của Richard Koo',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Ngày 29/12/1989, chỉ số Nikkei 225 lập đỉnh 38,915 điểm (kèm đất Hoàng cung Tokyo được đồn đắt hơn cả bang California) trước khi vỡ tung sau Thỏa ước Plaza (1985) và cú thắt lãi suất của Ngân hàng Trung ương Nhật (BOJ). Nhà kinh tế Richard Koo (2003) phát hiện lý do Nhật Bản đình trệ suốt 30 năm: khi tài sản bốc hơi nhưng nợ vay còn nguyên, hàng triệu doanh nghiệp chuyển mục tiêu từ "Tối đa hóa Lợi nhuận" sang "Tối thiểu hóa Nợ" (Balance Sheet Recession) — họ từ chối vay tiền dù lãi suất bằng 0%!',
    visualModel: {
      kind: 'flow',
      title: 'Cơ chế Suy thoái Bảng cân đối (Richard Koo, Nomura Research)',
      caption: 'Chính sách tiền tệ (hạ lãi suất) vô hiệu khi cả khu vực tư nhân chỉ lo trả nợ; chỉ chi tiêu tài khóa của nhà nước mới giữ được GDP.',
      nodes: [
        { label: '1. Vỡ bong bóng 1989–1991', sublabel: 'Nikkei từ 38,915 rơi >60%; BĐS thương mại giảm tới ~87%, nhưng Nợ giữ nguyên!', accent: 'coral' },
        { label: '2. Âm vốn chủ sở hữu kỹ thuật', sublabel: 'Doanh nghiệp dồn toàn bộ dòng tiền để trả nợ thay vì đầu tư mở rộng', accent: 'amber' },
        { label: '3. Bẫy Tiền tệ 0% (Liquidity Trap)', sublabel: 'Lãi suất = 0% không ai vay → Nếu Chính phủ thắt lưng buộc bụng, GDP lao dốc thành Đại suy thoái!', accent: 'blue' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Thỏa ước Plaza (1985) & Cú sốc Tỷ giá Yên',
        insight: 'Mỹ và G5 ép đồng Yên tăng giá mạnh để giảm thâm hụt thương mại Mỹ. Để cứu nhà xuất khẩu, BOJ bơm tín dụng giá rẻ tràn lan — thổi phồng bong bóng đất và cổ phiếu lớn nhất lịch sử hiện đại.',
      },
      {
        context: 'Lần mất 34 năm để Nikkei phá lại đỉnh 1989',
        insight: 'Chỉ số Nikkei 225 đạt đỉnh 38,915 vào tháng 12/1989 và mãi tới tháng 2/2024 — hơn 34 năm sau — mới vượt lại được cột mốc này!',
      },
      {
        context: 'Áp dụng vào Khủng hoảng 2008 & Bất động sản Trung Quốc hiện đại',
        insight: 'Khung phân tích Balance Sheet Recession của Richard Koo được Fed (Ben Bernanke) và các ngân hàng trung ương dùng ngay năm 2008 để tránh lặp lại sai lầm siết chi tiêu quá sớm như Nhật năm 1997.',
      },
    ],
    mythVsReality: {
      myth: 'Nhật Bản đình trệ 30 năm vì người Nhật lười đổi mới công nghệ hoặc chỉ do ngân hàng trung ương hạ lãi suất quá chậm.',
      reality: 'Khi khu vực tư nhân nợ ngập đầu sau vỡ bong bóng tài sản, họ phải tiết kiệm trả nợ. Chi tiêu chính phủ thâm hụt cao ở Nhật thực chất đã cứu Nhật khỏi cảnh GDP sụt 30% như Đại Khủng hoảng Mỹ 1930.',
      evidenceNote: 'Richard C. Koo (2003/2008), The Holy Grail of Macroeconomics: Lessons from Japan’s Great Recession; IMF Working Papers; dữ liệu Nikkei 225 (1989–2024).',
    },
    keyMetrics: [
      { stat: '38,915', label: 'Đỉnh Nikkei 29/12/1989', detail: 'Mất hơn 34 năm (tới tháng 2/2024) chứng khoán Nhật mới hồi phục lại đỉnh danh nghĩa này.' },
      { stat: '~87%', label: 'Mức sụt giá đất thương mại', detail: 'Giá bất động sản thương mại tại các đô thị lớn Nhật bốc hơi tới ~87% từ đỉnh, xóa sạch vốn chủ sở hữu.' },
      { stat: '0% / Âm', label: 'Lãi suất chính sách kéo dài', detail: 'BOJ giữ lãi suất gần 0% suốt hơn hai thập kỷ nhưng cầu tín dụng tư nhân vẫn đóng băng vì trả nợ.' },
    ],
    sources: [
      {
        title: 'The Holy Grail of Macroeconomics: Lessons from Japan’s Great Recession',
        author: 'Richard C. Koo',
        year: '2008',
        kind: 'Sách chuyên khảo',
        takeaway: 'Định nghĩa kinh điển về Balance Sheet Recession: phân biệt nền kinh tế Tối đa hóa Lợi nhuận và Tối thiểu hóa Nợ.',
        url: 'https://en.wikipedia.org/wiki/Balance_sheet_recession',
      },
      {
        title: 'The Balance Sheet Recession in Japan (IMF Finance & Development)',
        author: 'Richard C. Koo / IMF',
        year: '2011',
        kind: 'Báo cáo định chế',
        takeaway: 'Giải thích vì sao nới lỏng định lượng và lãi suất 0% thất bại nếu thiếu kích thích tài khóa bổ sung.',
        url: 'https://www.imf.org/external/pubs/ft/fandd/2011/12/koo.htm',
      },
    ],
    connections: [
      { targetId: 'how-money-is-created', reason: 'Khi doanh nghiệp chỉ trả nợ mà không vay mới, tiền ngân hàng bị tiêu hủy khiến tổng cầu co cụm.' },
      { targetId: 'anatomy-of-a-financial-bubble', reason: 'Nhật Bản 1985–1991 là hình mẫu cực đoan nhất của bong bóng tín dụng bất động sản–chứng khoán.' },
      { targetId: 'dutch-tulip-bubble', reason: 'Ngược hoàn toàn với Tulip không đòn bẩy, bong bóng Nhật 1989 gắn chặt hệ thống ngân hàng nên hậu quả kéo dài 30 năm.' },
    ],
    quiz: {
      scenario: 'Một nền kinh tế vừa trải qua cú sập 70% giá nhà đất khiến hàng loạt công ty có Tài sản thấp hơn Nợ vay. Ngân hàng Trung ương hạ lãi suất về 0% nhưng không ai chịu vay đầu tư. Theo Richard Koo, giải pháp bắt buộc là gì?',
      options: [
        'Tăng thuế và cắt giảm toàn bộ chi tiêu công để cân bằng ngân sách ngay lập tức',
        'Chính phủ phải đứng ra vay phần tiền tiết kiệm dư thừa đó để chi tiêu tài khóa, giữ dòng tiền lưu thông cho tới khi doanh nghiệp trả xong nợ',
        'Giảm lãi suất xuống -10% ngay lập tức',
      ],
      correctIndex: 1,
      explanation: 'Khi khu vực tư nhân đồng loạt ngừng vay và trả nợ (deleveraging), nếu nhà nước cũng cắt chi tiêu thì tổng cầu sụp đổ. Chính phủ đóng vai trò người đi vay cuối cùng.',
    },
    labPrompt: 'Điều khiển Bảng cân đối kế toán Nhật Bản 1990: chọn chính sách Tiền tệ 0% vs. Kích thích Tài khóa và xem GDP và Nợ tư nhân dịch chuyển qua 15 năm.',
  },
  {
    id: 'history-of-timekeeping',
    tier: 'goldmine',
    order: 14,
    originalTitle: 'the history of timekeeping',
    viTitle: 'Lịch sử Đo lường Thời gian',
    subtitle: 'Từ đồng hồ mặt trời đến chiếc đồng hồ biển H4 cứu sống hàng nghìn thủy thủ và GPS chính xác tới 10⁻⁹ giây',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 5,
    coreThesis:
      'Suốt hàng nghìn năm, con người đo thời gian theo tự nhiên (mặt trời, cát, nước) với sai số hàng chục phút mỗi ngày. Như sử gia David Landes (1983) và tác giả Dava Sobel (1995) ghi lại, cuộc cách mạng thực sự xảy ra khi đồng hồ cơ khí giúp đồng bộ hóa lao động nhà máy, và đỉnh cao là thợ mộc tự học John Harrison chế tạo Đồng hồ Hàng hải H4 (1759) — giải bài toán tìm Kinh độ trên biển vốn gây đắm tàu suốt nhiều thế kỷ. Ngày nay, định vị GPS không thể chạy nếu thiếu đồng hồ nguyên tử Cesium sai số 1 giây trong 100 triệu năm.',
    visualModel: {
      kind: 'flow',
      title: 'Thang Logarit Độ chính xác Thời gian (3,500 năm)',
      caption: 'Mỗi bước nhảy công nghệ thu hẹp sai số hàng trăm lần — mở ra một kỷ nguyên giao thương hoặc vật lý mới.',
      nodes: [
        { label: 'Đồng hồ Mặt trời / Nước (~1500 TCN)', sublabel: 'Sai số: ±15 phút/ngày (Phụ thuộc thời tiết & mùa)', accent: 'slate' },
        { label: 'Con lắc Huygens (1656) & Harrison H4 (1759)', sublabel: 'Sai số: vài giây/tháng → Giải quyết bài toán Kinh độ hàng hải!', accent: 'amber' },
        { label: 'Thạch anh (1927) → Nguyên tử Cesium (1955+)', sublabel: '9,192,631,770 dao động/giây → Sai số 1 giây / chục triệu năm (Nền tảng GPS!)', accent: 'blue' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Tại sao cần Đồng hồ chuẩn để biết Vị trí trên Biển (Kinh độ)?',
        insight: 'Trái Đất quay 360° trong 24 giờ → mỗi giờ lệch **15° kinh độ**. Nếu bạn biết chính xác 12h trưa tại mặt trời nơi tàu đứng và nhìn đồng hồ mang theo từ cảng Greenwich đang chỉ 14h, bạn biết chắc mình đang ở 30° Tây! Sai 1 phút = lệch ~28 km trên xích đạo.',
      },
      {
        context: 'Mạng lưới Đường sắt đẻ ra Múi giờ chuẩn (1883)',
        insight: 'Trước khi có tàu hỏa và điện báo, mỗi thị trấn đặt 12h trưa theo mặt trời riêng — nước Mỹ từng có hơn 140 "giờ địa phương" gây tai nạn đâm tàu liên miên. Đường sắt ép thế giới chuẩn hóa 24 múi giờ quốc tế (1884).',
      },
      {
        context: 'Đồng hồ nguyên tử & Thuyết Tương đối trên vệ tinh GPS',
        insight: 'Sóng ánh sáng đi 30 cm chỉ mất 1 nano-giây (10⁻⁹s). Nếu đồng hồ nguyên tử trên vệ tinh GPS không hiệu chỉnh sai lệch thuyết tương đối hẹp và rộng của Einstein (~38 micro-giây/ngày), bản đồ điện thoại của bạn sẽ sai lệch hơn **10 km mỗi ngày**!',
      },
    ],
    mythVsReality: {
      myth: 'Đồng hồ chỉ là dụng cụ thụ động báo giờ cho tiện sinh hoạt.',
      reality: 'Đồng hồ chính xác là hạ tầng cốt lõi của điều hướng đại dương, đồng bộ hóa đường sắt, năng suất công nghiệp (Landes), và định vị vệ tinh + giao dịch tài chính toàn cầu.',
      evidenceNote: 'David S. Landes (1983), Revolution in Time; Dava Sobel (1995), Longitude; Royal Museums Greenwich & NIST Atomic Clock specifications.',
    },
    keyMetrics: [
      { stat: '5.1 giây', label: 'Sai số H4 trên chuyến vượt biển 81 ngày', detail: 'Năm 1761, John Harrison H4 chỉ lệch 5.1 giây từ Anh tới Jamaica — chính xác gấp nhiều lần yêu cầu giải thưởng £20,000.' },
      { stat: '15° / giờ', label: 'Quy đổi Thời gian ↔ Kinh độ', detail: 'Tốc độ tự quay Trái Đất (360°/24h): đo thời gian chính xác chính là đo vị trí không gian.' },
      { stat: '9,192,631,770 Hz', label: 'Chuẩn định nghĩa 1 Giây (SI)', detail: 'Số chu kỳ bức xạ của nguyên tử Cesium-133 — sai số vài nano-giây cho phép GPS hoạt động.' },
    ],
    sources: [
      {
        title: 'Revolution in Time: Clocks and the Making of the Modern World',
        author: 'David S. Landes',
        year: '1983',
        kind: 'Sách chuyên khảo',
        takeaway: 'Phân tích vai trò của đồng hồ cơ khí trong năng suất kinh tế châu Âu, hàng hải và cách mạng công nghiệp.',
        url: 'https://en.wikipedia.org/wiki/Revolution_in_Time',
      },
      {
        title: 'Longitude: The True Story of a Lone Genius Who Solved the Greatest Scientific Problem of His Time',
        author: 'Dava Sobel',
        year: '1995',
        kind: 'Sách chuyên khảo',
        takeaway: 'Câu chuyện lịch sử về John Harrison và chiếc đồng hồ hàng hải H4 giải quyết Đạo luật Kinh độ 1714.',
        url: 'https://en.wikipedia.org/wiki/John_Harrison',
      },
    ],
    connections: [
      { targetId: 'history-of-cartography', reason: 'Không có đồng hồ hàng hải chính xác của Harrison, bản đồ đại dương luôn sai lệch kinh độ hàng trăm hải lý.' },
      { targetId: 'business-behind-formula-1', reason: 'Đo thời gian chính xác tới 1/1000 giây biến đua xe thành khoa học dữ liệu.' },
      { targetId: 'fermi-paradox', reason: 'Chuẩn thời gian nguyên tử và pulsar là thước đo nhịp vũ trụ của vật lý thiên văn.' },
    ],
    quiz: {
      scenario: 'Một con tàu đi trên đại dương thấy mặt trời lên đỉnh đầu (12:00 trưa giờ địa phương), trong khi đồng hồ hàng hải H4 mang từ kinh tuyến gốc Greenwich chỉ 15:00 chiều. Con tàu đang ở đâu?',
      options: [
        '45° Kinh Đông',
        '45° Kinh Tây (vì trưa đến muộn hơn Greenwich 3 giờ, mỗi giờ 15°)',
        'Không thể xác định vì thiếu vĩ độ',
      ],
      correctIndex: 1,
      explanation: 'Trái Đất quay từ Tây sang Đông 15° mỗi giờ. Mặt trời tới chậm hơn Greenwich 3 giờ nghĩa là tàu nằm cách về phía Tây 3 × 15° = 45° Kinh Tây.',
    },
    labPrompt: 'Trải nghiệm Bộ mô phỏng Kinh độ John Harrison H4 & Khám phá Thang Logarit Sai số từ Đồng hồ Mặt trời đến Đồng hồ Nguyên tử GPS!',
  },
  {
    id: 'how-auction-houses-work',
    tier: 'goldmine',
    order: 15,
    originalTitle: 'how auction houses work',
    viTitle: 'Các Nhà Đấu Giá Vận Hành Như Thế Nào',
    subtitle: 'Từ đấu giá kiểu Hà Lan, định lý Vickrey đoạt giải Nobel đến "Lời nguyền Người thắng cuộc" và mánh tâm lý của Sotheby’s',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Đấu giá là cơ chế khám phá giá khi món đồ là độc bản không có giá thị trường sẵn. Kinh tế gia William Vickrey (1961 — Giải Nobel 1996) chứng minh trong "Đấu giá kín giá thứ hai" (Vickrey Auction), người thắng trả mức giá của người về nhì khiến mọi người buộc phải trả giá thật nhất của mình. Ngược lại, trong đấu giá tài sản giá trị chung (mỏ dầu, tranh hiếm), Richard Thaler (1988) cảnh báo "Lời nguyền Người thắng cuộc" (Winner’s Curse): người chiến thắng thường chính là người định giá lạc quan sai lầm nhất!',
    visualModel: {
      kind: 'contrast',
      title: '4 Cơ chế Đấu giá & Chiến lược Tối ưu (Vickrey 1961 / Thaler 1988)',
      caption: 'Cùng một món đồ, thay đổi luật đấu giá sẽ thay đổi hoàn toàn chiến lược nói thật hay che giấu giá của người mua.',
      nodes: [
        { label: '1. English (Tăng dần)', sublabel: 'Hét giá công khai tăng dần — tạo hiệu ứng đám đông & kích động cảm xúc tại phòng', accent: 'amber' },
        { label: '2. Dutch (Giảm dần)', sublabel: 'Đồng hồ hạ giá từ cao xuống — ai bấm nút đầu tiên ăn ngay (Chợ hoa Hà Lan!)', accent: 'blue' },
        { label: '3. Vickrey (Kín giá thứ 2)', sublabel: 'Người cao nhất thắng nhưng trả giá người thứ 2 → Chiến lược tối ưu là trả ĐÚNG giá trị thật!', accent: 'emerald' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Quảng cáo Google Ads & Đấu giá từ khóa',
        insight: 'Google AdSense và hệ thống đấu giá quảng cáo trực tuyến dùng biến thể tổng quát hóa của Đấu giá giá thứ hai (Generalized Second-Price — GSP / VCG), xử lý hàng tỷ phiên đấu giá mỗi ngày trong vài mili-giây.',
      },
      {
        context: 'Sotheby’s & Christie’s: "Phí người mua" + Chandelier Bidding + Guarantee',
        insight: 'Nhà đấu giá thu hoa hồng hai đầu (~15–25% Buyer’s Premium từ người mua + phí người bán). Họ thường dùng "bảo lãnh giá tối thiểu" (Third-party guarantee) và đôi khi được phép "hô giá từ đèn chùm" (nhận giá giả dưới mức giá sàn Reserve Price để giữ nhiệt phòng!).',
      },
      {
        context: 'Thí nghiệm hũ tiền xu trong lớp học của Richard Thaler (1988)',
        insight: 'Đưa hũ xu trị giá thật $8.00 cho sinh viên MBA đấu giá: ước lượng trung bình của cả lớp thường dưới $8, nhưng người thắng cuộc luôn trả quanh $10–$12 và chịu lỗ — minh họa kinh điển cho Winner’s Curse.',
      },
    ],
    mythVsReality: {
      myth: 'Trong mọi cuộc đấu giá, cách thông minh nhất là giữ bí mật mức giá tối đa của mình và luôn trả thấp hơn giá trị mình định giá.',
      reality: 'Trong Đấu giá Vickrey (Second-Price), trả thấp hơn giá trị thật chỉ làm bạn lỡ cơ hội mua hời mà không giúp tiết kiệm đồng nào khi thắng (vì giá bạn trả do người về nhì quyết định)!',
      evidenceNote: 'William Vickrey (1961), Journal of Finance; Richard H. Thaler (1988), Journal of Economic Perspectives ("Anomalies: The Winner’s Curse").',
    },
    keyMetrics: [
      { stat: '1961 / 1996', label: 'Đấu giá Vickrey & Giải Nobel', detail: 'William Vickrey chứng minh tính tương thích động lực (Incentive Compatibility) của đấu giá giá thứ hai.' },
      { stat: '1988', label: 'Winner’s Curse (Richard Thaler)', detail: 'Chứng minh trong đấu giá giá trị chung, người lạc quan quá mức sẽ thắng cuộc đấu giá nhưng thua tiền.' },
      { stat: '15–26%', label: 'Buyer’s Premium tại nhà đấu giá', detail: 'Khoản phụ phí người mua phải trả thêm trên giá gõ búa (hammer price) tại các nhà đấu giá lớn.' },
    ],
    sources: [
      {
        title: 'Counterspeculation, Auctions, and Competitive Sealed Tenders',
        author: 'William Vickrey (Journal of Finance)',
        year: '1961',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Bài báo đặt nền móng toán học cho thiết kế cơ chế đấu giá và Định lý Doanh thu tương đương.',
        url: 'https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1961.tb02789.x',
      },
      {
        title: 'Anomalies: The Winner’s Curse',
        author: 'Richard H. Thaler (Journal of Economic Perspectives)',
        year: '1988',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Phân tích các thí nghiệm thực chứng và dữ liệu đấu giá mỏ dầu ngoài khơi về lỗi trả hớ của người thắng.',
        url: 'https://www.aeaweb.org/articles?id=10.1257/jep.2.1.191',
      },
    ],
    connections: [
      { targetId: 'game-theory', reason: 'Lý thuyết Đấu giá (Auction Theory) là nhánh ứng dụng kiếm ra nhiều tiền nhất của Lý thuyết trò chơi.' },
      { targetId: 'famous-art-forgeries', reason: 'Các sàn đấu giá là tâm điểm của thẩm định xuất xứ và tranh chấp kiệt tác.' },
      { targetId: 'economics-of-attention', reason: 'Toàn bộ doanh thu Google/Meta dựa trên đấu giá giá thứ hai thời gian thực cho sự chú ý của bạn.' },
    ],
    quiz: {
      scenario: 'Bạn tham gia đấu giá kín kiểu Vickrey (trả mức giá của người cao thứ nhì) cho một món đồ mà giá trị tối đa với riêng bạn là 10 triệu. Chiến lược toán học tối ưu (Dominant Strategy) là ghi con số nào vào phong bì?',
      options: [
        'Ghi 7 triệu để mặc cả ăn lời',
        'Ghi đúng 10 triệu (mức giá trị thật của bạn)',
        'Ghi 15 triệu để chắc chắn thắng',
      ],
      correctIndex: 1,
      explanation: 'Nếu bạn thắng, bạn không trả 10 triệu mà chỉ trả giá của người thứ 2 (ví dụ 8 triệu). Ghi 7 triệu có thể làm bạn thua mất món hời giá 8 triệu; ghi 15 triệu có thể làm bạn lỗ nếu người thứ 2 ghi 12 triệu.',
    },
    labPrompt: 'Tham gia bàn Đấu giá tương tác: chuyển đổi giữa English, Dutch và Vickrey để kiểm chứng chiến lược trả giá và tránh Lời nguyền Người thắng cuộc!',
  },
  {
    id: 'stoicism-beyond-instagram',
    tier: 'goldmine',
    order: 16,
    originalTitle: 'Stoicism beyond Instagram',
    viTitle: 'Chủ nghĩa Khắc kỷ vượt ra ngoài Instagram',
    subtitle: 'Không phải "cảm xúc lạnh như đá" của văn hóa hustle: Khắc kỷ gốc Athens là triết học về Lý tính, Nghĩa vụ Cộng đồng và Phân đôi Kiểm soát',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Mạng xã hội thường bóp méo Chủ nghĩa Khắc kỷ (Stoicism) thành "$broicism$": kìm nén cảm xúc, cày cuốc làm giàu cá nhân, và thờ ơ với xung quanh. Trên thực tế, được Zeno xứ Citium sáng lập tại Cổng Sơn (Stoa Poikile, Athens ~300 TCN) và phát triển qua nô lệ Epictetus, chính khách Seneca và hoàng đế Marcus Aurelius, Khắc kỷ gốc đặt trụ cột vào *4 Đức hạnh* (Trí tuệ, Dũng cảm, Công chính, Điều độ), *Cosmopolitanism* (phụng sự cộng đồng nhân loại), và *Phân đôi Quyền kiểm soát*.',
    visualModel: {
      kind: 'triangle',
      title: '3 Nhánh Triết học & 4 Đức hạnh Khắc kỷ (Pierre Hadot)',
      caption: 'Khắc kỷ không chỉ là mẹo tâm lý — nó là một hệ thống thống nhất gồm Logic, Vật lý (Tự nhiên) và Đạo đức học.',
      nodes: [
        { label: 'Phân đôi Kiểm soát (Epictetus)', sublabel: 'Thuộc về ta: phán xét, ý định, hành động | Ngoài ta: danh tiếng, tài sản, kết quả', accent: 'blue' },
        { label: 'Oikeiosis & Cosmopolis (Marcus)', sublabel: '"Điều gì tốt cho bầy ong thì tốt cho con ong" — Phụng sự công dân toàn cầu', accent: 'emerald' },
        { label: 'Không phải Vô cảm (Apatheia ≠ Apathy)', sublabel: 'Apatheia là thoát khỏi *đam mê phá hoại* (giận dữ mù quáng), vẫn giữ tình thương (Eupatheia)', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Từ một nô lệ tàn tật đến một Hoàng đế La Mã',
        insight: 'Nghịch lý đẹp nhất của Khắc kỷ: Hoàng đế quyền lực nhất thế giới Marcus Aurelius học hỏi sâu sắc từ *Discourses* của Epictetus — một cựu nô lệ bị chủ đánh gãy chân.',
      },
      {
        context: 'Nền tảng trực tiếp của Liệu pháp Nhận thức Hành vi (CBT)',
        insight: 'Hai nhà sáng lập liệu pháp tâm lý hiện đại Aaron Beck và Albert Ellis (REBT) trực tiếp trích dẫn câu nói của Epictetus: "Con người không bị xáo trộn bởi sự việc, mà bởi cách họ nhìn nhận sự việc."',
      },
      {
        context: 'Sổ tay *Meditations* không hề viết để xuất bản!',
        insight: 'Cuốn sách nổi tiếng nhất của Marcus Aurelius có tên gốc là *Ta eis heauton* ("Gửi cho chính mình") — nhật ký tự kiểm điểm ban đêm trong lều quân ngũ bên sông Danube, không hề viết để khoe câu trích dẫn!',
      },
    ],
    mythVsReality: {
      myth: 'Người Khắc kỷ phải dập tắt mọi cảm xúc, không khóc, không gắn bó ai và chỉ lo phát triển bản thân đơn độc.',
      reality: 'Marcus Aurelius nhiều lần viết về lòng trắc ẩn và trách nhiệm chính trị–xã hội; Seneca viết rất nhiều về tình bạn và sự đau buồn tự nhiên. Mục tiêu của Khắc kỷ là *không để cơn giận và nỗi sợ làm chủ lý trí*, đồng thời sống có ích cho cộng đồng.',
      evidenceNote: 'Epictetus, Enchiridion & Discourses (~108 CN); Marcus Aurelius, Meditations (~170–180 CN); Pierre Hadot (1998), The Inner Citadel; Stanford Encyclopedia of Philosophy.',
    },
    keyMetrics: [
      { stat: '~300 TCN', label: 'Zeno lập trường phái tại Athens', detail: 'Giảng dạy tại Stoa Poikile (Hành lang Vẽ tranh) mở cho mọi công dân, thay vì trường tư khép kín.' },
      { stat: '4 Đức hạnh', label: 'Thước đo duy nhất của "Điều Tốt"', detail: 'Trí tuệ (Wisdom), Dũng cảm (Courage), Công chính (Justice), Điều độ (Temperance) — tiền bạc chỉ là "thứ trung tính ưu tiên".' },
      { stat: '1950s–60s', label: 'Khắc kỷ sinh ra CBT/REBT', detail: 'Albert Ellis và Aaron Beck xây dựng tâm lý trị liệu nhận thức hiện đại từ tư tưởng của Epictetus.' },
    ],
    sources: [
      {
        title: 'Stanford Encyclopedia of Philosophy: Stoicism',
        author: 'Dirk Baltzly (Stanford University)',
        year: '2023',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Tài liệu học thuật chuẩn xác về Logic, Vật lý học và Đạo đức học Khắc kỷ cổ đại.',
        url: 'https://plato.stanford.edu/entries/stoicism/',
      },
      {
        title: 'The Inner Citadel: The Meditations of Marcus Aurelius',
        author: 'Pierre Hadot',
        year: '1998',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải mã cấu trúc triết học và bài tập tinh thần thực thụ trong nhật ký của Marcus Aurelius.',
        url: 'https://en.wikipedia.org/wiki/Meditations',
      },
      {
        title: 'Enchiridion (Manual) & Discourses',
        author: 'Epictetus (Arrian ghi chép)',
        year: '~108 CN',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Văn bản gốc mở đầu bằng nguyên tắc Phân đôi Kiểm soát (Dichotomy of Control).',
        url: 'https://classics.mit.edu/Epictetus/epicench.html',
      },
    ],
    connections: [
      { targetId: 'psychology-of-self-deception', reason: 'Nhật ký *Meditations* là công cụ tự giám sát chống lại ảo tưởng quyền lực và tự lừa dối.' },
      { targetId: 'psychology-of-status', reason: 'Khắc kỷ xếp danh tiếng và địa vị vào "thứ bên ngoài không nằm trong tầm kiểm soát" (Preferred Indifferents).' },
      { targetId: 'why-people-obey-authority', reason: 'Epictetus nhấn mạnh dù bị xiềng xích thân xác, quyền phán xét nội tâm là bất khả xâm phạm.' },
    ],
    quiz: {
      scenario: 'Một đồng nghiệp nói xấu sau lưng bạn khiến bạn bị hiểu lầm trước cuộc họp. Nếu áp dụng đúng tinh thần Khắc kỷ gốc của Epictetus & Marcus Aurelius (không phải "broicism"), phản ứng chuẩn nhất là gì?',
      options: [
        'Cố ép mình không có bất kỳ cảm xúc nào và cắt đứt quan hệ với tất cả mọi người',
        'Tách biệt việc Ngoài tầm kiểm soát (lời nói của họ) khỏi việc Trong tầm kiểm soát (giải trình bình tĩnh bằng sự thật và giữ thái độ công chính)',
        'Trả thù ngầm để bảo vệ hình ảnh bản thân',
      ],
      correctIndex: 1,
      explanation: 'Epictetus dạy tập trung toàn bộ năng lượng vào phán xét và hành động công chính của mình, không tiêu tốn tinh thần vào thứ nằm ở miệng người khác.',
    },
    labPrompt: 'Thực hành "Máy phân loại Tình huống Khắc kỷ": tách 6 sự cố đời thực vào đúng Vòng Kiểm soát & đối chiếu Instagram Quote vs. Văn bản gốc!',
  },
  {
    id: 'anatomy-of-a-financial-bubble',
    tier: 'goldmine',
    order: 17,
    originalTitle: 'the anatomy of a financial bubble',
    viTitle: 'Giải phẫu một Bong bóng Tài chính',
    subtitle: 'Mô hình 5 giai đoạn Minsky–Kindleberger: Tại sao "Sự ổn định kéo dài chính là mầm mống của bất ổn"?',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Nhà kinh tế học Hyman Minsky và sử gia tài chính Charles Kindleberger (1978) chỉ ra bong bóng không phải tai nạn ngẫu nhiên từ bên ngoài — nó được sinh ra từ chính tâm lý và hệ thống tín dụng khi kinh tế đang tốt ("Stability is destabilizing"). Mọi bong bóng từ Biển Nam 1720, 1929, Dot-com 2000 đến 2008 đều đi qua 5 nhịp đập giống hệt nhau: Chuyển dịch (Displacement) → Bùng nổ (Boom) → Hưng phấn (Euphoria) → Chốt lời/Hoảng loạn (Profit-taking/Panic) → Lây lan (Revulsion).',
    visualModel: {
      kind: 'flow',
      title: 'Chu kỳ 5 Giai đoạn Minsky–Kindleberger (1978)',
      caption: 'Từ "Tài chính phòng hộ" (trả cả gốc lẫn lãi) trượt sang "Tài chính đầu cơ" và cuối cùng là "Tài chính Ponzi" (chỉ sống nhờ giá tài sản tiếp tục tăng).',
      nodes: [
        { label: '1. Displacement → 2. Boom', sublabel: 'Công nghệ mới / Lãi suất thấp kích hoạt tăng giá + ngân hàng nới tín dụng', accent: 'blue' },
        { label: '3. Euphoria (Hưng phấn cực độ)', sublabel: '"Lần này khác trước!" — Người ngoài cuộc tràn vào, gian lận & đòn bẩy Ponzi bùng phát', accent: 'amber' },
        { label: '4. Khoảnh khắc Minsky → 5. Contagion', sublabel: 'Người trong cuộc rút tiền; bán tháo thanh lý tài sản làm đóng băng tín dụng toàn hệ thống', accent: 'coral' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Bong bóng Biển Nam (South Sea Bubble, 1720) — Ngay cả Isaac Newton cũng mất sạch!',
        insight: 'Nhà vật lý vĩ đại Isaac Newton kiếm lời lớn rồi rút ra sớm, nhưng không chịu nổi khi thấy bạn bè giàu lên nhanh chóng (Mimetic Desire!), ông quay lại đổ hết tiền ở đỉnh và mất ~£20,000, thốt lên: "Tôi tính được chuyển động các vì sao, nhưng không tính nổi sự điên rồ của con người."',
      },
      {
        context: '3 tầng Nợ của Hyman Minsky (Hedge → Speculative → Ponzi)',
        insight: 'Giai đoạn đầu người vay trả được gốc + lãi (Hedge); giai đoạn giữa chỉ trả được lãi phải đảo nợ gốc (Speculative); giai đoạn đỉnh vay nợ mà đến tiền lãi cũng không trả nổi nếu giá tài sản không tăng tiếp (Ponzi).',
      },
      {
        context: 'Dấu hiệu nhận biết Giai đoạn 3 (Euphoria)',
        insight: 'Tài xế taxi và thợ cắt tóc cho lời khuyên mua cổ phiếu/đất đai, tiêu chuẩn thẩm định vay bị bỏ qua, và các câu chuyện "mô hình định giá cũ đã lỗi thời" tràn ngập mặt báo.',
      },
    ],
    mythVsReality: {
      myth: 'Nếu mọi nhà đầu tư đều thông minh và biết lịch sử các bong bóng trước, họ sẽ không bao giờ tham gia vào bong bóng mới.',
      reality: 'Ngay cả người thông minh cũng có động lực tham gia sớm với niềm tin "tôi sẽ nhảy tàu trước kẻ ngốc hơn" — như chính Isaac Newton năm 1720 hay các quỹ lớn năm 2007.',
      evidenceNote: 'Charles P. Kindleberger (1978), Manias, Panics, and Crashes; Hyman P. Minsky (1986), Stabilizing an Unstable Economy.',
    },
    keyMetrics: [
      { stat: '5 giai đoạn', label: 'Mô hình Minsky–Kindleberger', detail: 'Displacement, Boom, Euphoria, Crisis/Panic, và Contagion/Revulsion.' },
      { stat: '1978', label: 'Manias, Panics, and Crashes', detail: 'Kindleberger tổng hợp dữ liệu khủng hoảng tài chính suốt 400 năm lịch sử châu Âu và Mỹ.' },
      { stat: '£20,000', label: 'Thua lỗ của Isaac Newton (1720)', detail: 'Bằng chứng lịch sử nổi tiếng nhất về việc trí tuệ khoa học không miễn nhiễm với tâm lý FOMO đỉnh bong bóng.' },
    ],
    sources: [
      {
        title: 'Manias, Panics, and Crashes: A History of Financial Crises',
        author: 'Charles P. Kindleberger & Robert Z. Aliber',
        year: '1978 / 2015',
        kind: 'Sách chuyên khảo',
        takeaway: 'Hệ thống hóa 5 giai đoạn bong bóng và vai trò "Người cho vay cuối cùng" (Lender of Last Resort).',
        url: 'https://en.wikipedia.org/wiki/Manias,_Panics,_and_Crashes',
      },
      {
        title: 'The Financial Instability Hypothesis',
        author: 'Hyman P. Minsky (Levy Economics Institute)',
        year: '1992',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Giải thích cơ chế nội sinh biến tài chính Hedge thành Speculative và Ponzi qua thời gian ổn định.',
        url: 'https://www.levyinstitute.org/pubs/wp74.pdf',
      },
    ],
    connections: [
      { targetId: 'how-money-is-created', reason: 'Đòn bẩy tín dụng ngân hàng là oxy nuôi giai đoạn Boom và Euphoria.' },
      { targetId: 'japans-lost-decades', reason: 'Hậu quả sau giai đoạn 5 nếu bảng cân đối vỡ nát là suy thoái giảm phát kéo dài.' },
      { targetId: 'mimetic-desire', reason: 'Isaac Newton nhảy lại vào cổ phiếu South Sea năm 1720 thuần túy vì nhìn bạn bè kiếm tiền.' },
    ],
    quiz: {
      scenario: 'Một thị trường bất động sản ghi nhận phần lớn người mua mới đang vay nợ 80% giá trị nhà, tiền cho thuê hàng tháng thậm chí không đủ trả tiền lãi ngân hàng hàng tháng — họ chỉ trông chờ bán lại nhà giá cao hơn sau 6 tháng. Theo phân loại của Hyman Minsky, đây là tầng tài chính nào?',
      options: [
        'Tài chính Phòng hộ (Hedge Finance)',
        'Tài chính Đầu cơ (Speculative Finance)',
        'Tài chính Ponzi (Ponzi Finance) — dấu hiệu đỉnh bong bóng sắp gãy',
      ],
      correctIndex: 2,
      explanation: 'Khi dòng tiền tạo ra không đủ trả cả tiền lãi và người vay hoàn toàn lệ thuộc vào việc giá tài sản phải tăng tiếp (hoặc tái cấp vốn liên tục), hệ thống đã bước vào vùng Ponzi cực kỳ mong manh.',
    },
    labPrompt: 'Điều khiển thanh trượt Tín dụng dễ dãi & Tâm lý FOMO dọc 5 giai đoạn Minsky để xem Tỷ lệ Nợ Ponzi tích tụ và kích hoạt "Khoảnh khắc Minsky".',
  },
  {
    id: 'origins-of-swear-words',
    tier: 'goldmine',
    order: 18,
    originalTitle: 'the origins of swear words',
    viTitle: 'Nguồn gốc của Lời Chửi Thề',
    subtitle: 'Vì sao thời Trung cổ nói "Máu của Chúa!" còn đáng sợ hơn từ tục về tình dục, và chửi thề thật sự... giúp giảm đau!',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 4,
    coreThesis:
      'Như nhà ngữ học Melissa Mohr (2013) chứng minh trong *Holy Sh*t: A Brief History of Swearing*, tiếng chửi thề là tấm gương phản chiếu nỗi sợ thiêng liêng nhất của mỗi thời đại. Thời La Mã và Trung cổ, điều cấm kỵ tối thượng là *Tôn giáo* (nói phạm danh Chúa bị coi là xé nát thân thể Ngài trên thập tự giá!), trong khi các từ chỉ cơ thể lại khá tự nhiên. Chỉ từ thời Phục hưng–Victoria, khi nhà vệ sinh riêng và khái niệm riêng tư ra đời, điều cấm kỵ mới dịch chuyển từ Tôn giáo sang Cơ thể/Bài tiết/Tình dục.',
    visualModel: {
      kind: 'flow',
      title: 'Sự dịch chuyển Điều cấm kỵ Ngôn ngữ qua 2,000 năm (Mohr, 2013)',
      caption: 'Một từ chỉ trở thành "lời chửi thề mạnh" khi nó chạm vào thứ xã hội đó vừa sùng kính vừa kinh sợ nhất.',
      nodes: [
        { label: 'La Mã & Trung cổ: Thánh thiêng (Holy)', sublabel: 'Lời thề tôn giáo ("By God’s wounds!" → Zounds!) gây sốc nhất; từ cơ thể dùng công khai', accent: 'amber' },
        { label: 'Thời Victoria (TK 18–19): Riêng tư Cơ thể (Sh*t)', sublabel: 'Khoa học làm giảm uy lực tôn giáo; chuẩn mực vệ sinh & giai cấp biến từ sinh học thành thô tục', accent: 'coral' },
        { label: 'Hiện đại: Bản sắc & Sắc tộc/Nhóm', sublabel: 'Lời nguyền tôn giáo phai nhạt ("Gosh"), các từ miệt thị nhóm người trở thành cấm kỵ nặng nhất', accent: 'violet' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Lịch sử kỳ lạ của "Bloody" và "Zounds"',
        insight: 'Thời Shakespeare, chửi "Zounds!" (viết tắt của *God’s wounds* — vết thương Chúa) bị cấm diễn trên sân khấu Anh theo Đạo luật 1606, còn ngày nay nghe vô hại như phim cổ trang!',
      },
      {
        context: 'Tại sao tiếng Anh có cặp từ "Thô tục gốc Anglo-Saxon vs. Lịch sự gốc Pháp-Latin"?',
        insight: 'Sau cuộc chinh phục năm 1066 của người Norman nói tiếng Pháp, tầng lớp quý tộc dùng từ gốc Latin (*perspire, defecate, copulate*), còn nông dân dùng từ gốc German (*sweat, shit, fuck*) — dần biến từ gốc bình dân thành "thô lỗ".',
      },
      {
        context: 'Thí nghiệm nhúng tay vào nước đá của Richard Stephens (2009)',
        insight: 'Giải Ig Nobel Tâm lý học (2010): Nhà tâm lý học Richard Stephens tại ĐH Keele đo thực nghiệm cho thấy những người được phép chửi thề chịu đựng bàn tay trong nước đá lạnh **lâu hơn ~40 giây** và ít cảm thấy đau hơn so với khi lặp lại một từ trung tính!',
      },
    ],
    mythVsReality: {
      myth: 'Chửi thề đơn thuần là dấu hiệu của vốn từ vựng nghèo nàn và hoàn toàn vô dụng về mặt sinh học.',
      reality: 'Ngôn ngữ cấm kỵ được xử lý ở hệ viền cảm xúc (limbic system & hạch nền) khác với ngôn ngữ thường — thậm chí nhiều bệnh nhân mất ngôn ngữ (aphasia) không nói được câu thường nhưng vẫn chửi thề trôi chảy và dùng nó để giảm đau thực thể!',
      evidenceNote: 'Melissa Mohr (2013), Holy Sh*t: A Brief History of Swearing; Richard Stephens et al. (2009), NeuroReport ("Swearing as a response to pain").',
    },
    keyMetrics: [
      { stat: '+40 giây', label: 'Ngưỡng chịu đau nước đá (Stephens 2009)', detail: 'Chửi thề kích hoạt phản ứng giao cảm (tăng nhịp tim, giảm nhận thức đau) mạnh hơn lặp từ trung tính.' },
      { stat: '1066', label: 'Phân tầng từ vựng Anh–Norman', detail: 'Tạo nên khoảng cách giai cấp giữa từ Latin lịch sự và từ Anglo-Saxon "thô tục".' },
      { stat: '2013', label: 'Melissa Mohr phân loại 2 cực', detail: 'Tất cả tiếng chửi phương Tây xoay quanh 2 cực: "Holy" (Thiêng/Thề) và "Shit" (Ô uế/Cơ thể).' },
    ],
    sources: [
      {
        title: 'Holy Sh*t: A Brief History of Swearing',
        author: 'Melissa Mohr',
        year: '2013',
        kind: 'Sách chuyên khảo',
        takeaway: 'Truy vết lịch sử ngôn ngữ cấm kỵ từ graffiti Pompeii tới tòa án dị giáo và văn hóa hiện đại.',
        url: 'https://en.wikipedia.org/wiki/Profanity',
      },
      {
        title: 'Swearing as a Response to Pain',
        author: 'Richard Stephens, John Atkins, Andrew Kingston (NeuroReport)',
        year: '2009',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Thí nghiệm nước đá chứng minh chửi thề tạo hiệu ứng giảm đau sinh lý thật (hypoalgesic effect).',
        url: 'https://pubmed.ncbi.nlm.nih.gov/19590391/',
      },
    ],
    connections: [
      { targetId: 'how-taste-develops', reason: 'Phân biệt "lời thô tục" (Gốc bình dân) vs "lời tao nhã" (Gốc Latin quý tộc) là bài học lịch sử về giai cấp ngôn từ.' },
      { targetId: 'origins-of-surnames', reason: 'Cùng chịu ảnh hưởng sâu sắc bởi cuộc chinh phục Norman 1066 tại Anh.' },
      { targetId: 'worlds-disappearing-languages', reason: 'Ngôn ngữ lưu giữ bảng giá trị điều cấm kỵ văn hóa qua hàng thế kỷ.' },
    ],
    quiz: {
      scenario: 'Trong tiếng Anh hiện đại, tại sao động từ chỉ hành động sinh lý có nguồn gốc Anglo-Saxon bị xem là thô tục hơn các từ đồng nghĩa gốc Latin/Pháp (ví dụ "sweat" vs "perspire", hoặc từ 4 chữ cái vs "fornicate")?',
      options: [
        'Vì âm thanh tiếng Latin êm tai hơn về mặt vật lý',
        'Do phân tầng giai cấp lịch sử sau năm 1066: giới quý tộc Norman nói tiếng Pháp-Latin xem ngôn ngữ của nông dân Anglo-Saxon là thô kệch',
        'Vì người La Mã cấm các từ ngắn 4 chữ cái',
      ],
      correctIndex: 1,
      explanation: 'Sự phân chia tầng lớp sau cuộc chinh phục của William Kẻ Chinh Phục (1066) gắn nhãn "lịch sự/học thức" cho từ gốc Pháp-Latin và "thô tục/bình dân" cho từ gốc German.',
    },
    labPrompt: 'Du hành Cỗ máy Thời gian Điều cấm kỵ (100 CN → 1590 → 1880 → 2026) để xem mức độ sốc của các nhóm từ Tôn giáo, Cơ thể và Bản sắc thay đổi ra sao!',
  },
  {
    id: 'how-airports-make-money',
    tier: 'goldmine',
    order: 19,
    originalTitle: 'how airports make money',
    viTitle: 'Sân bay Kiếm tiền Như Thế Nào',
    subtitle: 'Bí mật mô hình "Trung tâm Thương mại có Đường băng": Tại sao bạn phải đi bộ ngoằn ngoèo qua cửa hàng Duty-Free?',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 4,
    coreThesis:
      'Sân bay trông giống hạ tầng giao thông, nhưng về mặt tài chính đó là **bất động sản bán lẻ độc quyền với khách hàng bị nhốt lại (captive audience)**. Theo dữ liệu của Hội đồng Sân bay Quốc tế (ACI), doanh thu phi hàng không (bãi đỗ xe, miễn thuế Duty-Free, cho thuê mặt bằng F&B, bất động sản) chiếm ~36–40% tổng doanh thu nhưng thường đóng góp phần lớn *lợi nhuận ròng*! Bố cục sân bay cố ý kéo dài thời gian "Golden Hour" sau kiểm tra an ninh bằng lối đi uốn lượn (walkthrough duty-free) và bảng thông báo cửa lên máy bay muộn.',
    visualModel: {
      kind: 'formula',
      title: 'Cơ cấu Doanh thu Sân bay Toàn cầu (ACI Airport Economics)',
      caption: 'Phí hạ cánh thu từ hãng bay bị điều tiết gắt và biên lãi mỏng; tiền thật nằm ở bãi đỗ xe và mặt bằng miễn thuế.',
      formulaText: 'Tổng Doanh thu = ~60% Hàng không (Phí hạ cánh, Hành khách) + ~40% Phi hàng không (Biên lãi siêu cao)',
      nodes: [
        { label: 'Bãi đỗ xe & Vận tải mặt đất (~24.1% non-aero)', sublabel: 'Ở Bắc Mỹ chiếm tới 43.2% doanh thu phi hàng không!', accent: 'blue' },
        { label: 'Bán lẻ & Duty-Free (~23.1% non-aero)', sublabel: 'Ở Châu Á–TBD & Trung Đông chiếm tới 38.8% — thiết kế uốn lượn ép đi ngang qua quầy', accent: 'amber' },
        { label: 'Bất động sản, Cho thuê xe & F&B (~22%+)', sublabel: 'Khách sạn sân bay, kho vận, nhượng quyền ăn uống giá cao độc quyền', accent: 'emerald' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Khung giờ Vàng (The Golden Hour) sau cổng An ninh',
        insight: 'Qua cổng soi chiếu an ninh, stress giảm đột ngột ("relief euphoria") và hành khách có 45–90 phút rảnh rỗi không thể đi đâu khác — đó là lúc tâm lý chi tiêu bốc đồng đạt đỉnh cao nhất.',
      },
      {
        context: 'Sân bay giá rẻ (Ryanair / Sân bay phụ) kiếm tiền kiểu gì?',
        insight: 'Các sân bay nhỏ sẵn sàng giảm gần như 0 phí hạ cánh để dụ hãng bay giá rẻ chở khách tới — vì họ biết mỗi hành khách xuống sân bay sẽ chi tiền cho bãi xe, xe bus đưa đón, cà phê và cửa hàng miễn thuế.',
      },
      {
        context: 'Tại sao bảng điện tử chưa hiện số Cửa ra máy bay (Gate) ngay?',
        insight: 'Nhiều sân bay (như Heathrow hay Gatwick) áp dụng chiến lược "Call to Gate": giữ hành khách ở khu mua sắm trung tâm cho tới 30–40 phút trước giờ bay thay vì cho họ ngồi chờ sớm ở ghế trống ngoài cổng xa.',
      },
    ],
    mythVsReality: {
      myth: 'Nguồn lợi nhuận chính của sân bay đến từ tiền vé máy bay và phí cất/hạ cánh thu của các hãng hàng không.',
      reality: 'Hạ tầng đường băng và an ninh cực kỳ tốn kém và bị nhà nước khống chế trần phí. Nhiều sân bay lớn sẽ lỗ nặng nếu không có bãi giữ xe, Duty-Free và bất động sản thương mại.',
      evidenceNote: 'Airports Council International (ACI) World Airport Economics Report; báo cáo thường niên Changi, Heathrow và Schiphol.',
    },
    keyMetrics: [
      { stat: '36–40%', label: 'Tỷ trọng Phi hàng không (ACI)', detail: 'Chiếm dưới một nửa doanh thu nhưng tạo ra phần áp đảo lợi nhuận hoạt động (EBITDA) của sân bay.' },
      { stat: '43.2% vs 38.8%', label: 'Khác biệt Mỹ vs. Châu Á', detail: 'Theo ACI, Bắc Mỹ kiếm bộn từ Bãi đỗ xe (43.2% non-aero), còn Châu Á–Trung Đông từ Duty-Free & Bán lẻ (38.8%).' },
      { stat: '90° cong trái', label: 'Thiết kế lối đi (Walkthrough)', detail: 'Nhiều nhà ga cố ý uốn lối đi qua cửa hàng miễn thuế để tối đa hóa tiếp xúc mặt hàng cho người thuận tay phải.' },
    ],
    sources: [
      {
        title: 'ACI Airport Economics Report & Key Performance Indicators',
        author: 'Airports Council International (ACI World)',
        year: '2024',
        kind: 'Báo cáo định chế',
        takeaway: 'Số liệu chính thức toàn cầu phân tách doanh thu hàng không và phi hàng không (Bãi xe 24.1%, Bán lẻ 23.1%, BĐS 15.8%).',
        url: 'https://aci.aero/publications/airport-economics-report/',
      },
      {
        title: 'Airports as Retail Real Estate (Single-Till vs. Dual-Till Regulation)',
        author: 'International Civil Aviation Organization (ICAO)',
        year: '2023',
        kind: 'Báo cáo định chế',
        takeaway: 'Phân tích cơ chế định giá Single-till (dùng lãi bán lẻ bù phí hàng không) và Dual-till.',
        url: 'https://www.icao.int/sustainability/Pages/economic-regulation.aspx',
      },
    ],
    connections: [
      { targetId: 'how-cities-shape-behaviour', reason: 'Sân bay là một "thành phố thu nhỏ" nơi từng mét vuông lối đi được lập trình để dẫn dắt hành vi tiêu dùng.' },
      { targetId: 'incentive-design', reason: 'Mô hình Single-till vs Dual-till quyết định sân bay ưu tiên giảm phí cho hãng bay hay tối đa hóa mặt bằng bán lẻ.' },
      { targetId: 'economics-of-restaurants', reason: 'Cả hai đều là bài toán tối ưu doanh thu trên mỗi mét vuông và thời gian lưu trú của khách.' },
    ],
    quiz: {
      scenario: 'Một sân bay quốc tế tại châu Á muốn tăng lợi nhuận ròng thêm 20% mà không thể xây thêm đường băng mới. Theo dữ liệu của Airports Council International (ACI), đòn bẩy hiệu quả nhất là gì?',
      options: [
        'Tăng gấp đôi phí cất hạ cánh cho các hãng bay (dễ khiến hãng bay cắt tuyến)',
        'Tối ưu dòng chảy hành khách sau cửa an ninh qua khu Duty-Free, F&B và tối ưu bất động sản/bãi đỗ xe (Doanh thu phi hàng không)',
        'Bỏ toàn bộ ghế chờ ở khu vực mua sắm và khóa cửa hàng lúc tối',
      ],
      correctIndex: 1,
      explanation: 'Doanh thu phi hàng không (đặc biệt là Duty-Free ~38.8% ở Châu Á và Bãi xe) có biên lợi nhuận cao hơn nhiều và không bị trần phí hàng không siết chặt.',
    },
    labPrompt: 'Thiết kế Nhà ga Sân bay (Single-Till vs Dual-Till, Khu vực Duty-Free Walkthrough, Khu vực Bãi xe) cho Thị trường Bắc Mỹ vs. Châu Á để tối ưu P&L!',
  },
  {
    id: 'history-of-duelling',
    tier: 'goldmine',
    order: 20,
    originalTitle: 'the history of duelling',
    viTitle: 'Lịch sử Đấu tay đôi (Duelling)',
    subtitle: 'Vì sao tầng lớp tinh hoa từng sẵn sàng bắn nhau theo đúng 26 điều luật chỉ vì một câu xúc phạm? (Costly Signaling)',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Đấu tay đôi không phải những cuộc ẩu đả hỗn loạn — nó là một định chế giải quyết tranh chấp cực kỳ quy củ của giới quý tộc châu Âu và Mỹ (thế kỷ XVI–XIX). Năm 1777 tại Clonmel (Ireland), các đại biểu quý tộc soạn bộ *Code Duello* gồm 26 điều luật chính xác từ cách xin lỗi đến khoảng cách bắn. Dưới góc nhìn Lý thuyết Trò chơi (Douglas Allen & Clyde Reed, 2006), đấu súng là cơ chế "Phát tín hiệu tốn kém" (Costly Signaling): chứng minh bạn trọng danh dự và hợp đồng hơn cả mạng sống khi tòa án nhà nước chưa bảo vệ được uy tín.',
    visualModel: {
      kind: 'flow',
      title: 'Cơ chế Tín hiệu Tốn kém trong Bộ luật Code Duello (1777)',
      caption: 'Hầu hết các vụ thách đấu được hòa giải qua "Người làm chứng" (Seconds); chỉ một tỷ lệ nhỏ thực sự nổ súng.',
      nodes: [
        { label: '1. Xúc phạm danh dự (Bậc 1–3)', sublabel: 'Mắng (Bậc 1) → Gọi là kẻ nói dối (Bậc 2) → Tát/Đánh (Bậc 3: không thể xin lỗi suông)', accent: 'coral' },
        { label: '2. Vai trò Người làm chứng (Seconds)', sublabel: 'Luật Clonmel 1777 ép Seconds phải cố gắng hòa giải; quy định súng không rãnh xoắn, khoảng cách 10–12 bước', accent: 'blue' },
        { label: '3. Nghịch lý Delope & Chấm dứt', sublabel: 'Bắn chỉ thiên (deloping) bị cấm; sau vụ Hamilton–Burr (1804), công luận quay lưng và luật pháp thay thế danh dự', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Bộ luật Irish Code Duello 1777 (26 Điều luật)',
        insight: 'Điều 5 quy định cực kỳ khắc nghiệt: nếu bị đánh bằng tay hoặc gậy, không lời xin lỗi nào đủ chuộc lỗi trừ phi kẻ đánh tự dâng roi cho người bị đánh quất trả lại hoặc bắn nhau 3 lượt!',
      },
      {
        context: 'Vụ đấu súng Alexander Hamilton vs. Aaron Burr (11/7/1804)',
        insight: 'Phó Tổng thống đương nhiệm Aaron Burr bắn trọng thương cựu Bộ trưởng Tài chính Alexander Hamilton tại Weehawken (New Jersey). Dù tuân thủ nghi thức, sự phẫn nộ của công chúng đã hủy hoại sự nghiệp chính trị của Burr và đánh dấu hồi kết của đấu súng miền Bắc Mỹ.',
      },
      {
        context: 'Súng ngắn nòng trơn (Smoothbore Flintlock) cố tình thiếu chính xác',
        insight: 'Các cặp súng đấu tay đôi thế kỷ XVIII–XIX cố ý dùng nòng trơn không rãnh xoắn để giảm độ chính xác — biến cuộc đấu thành phép thử lòng dũng cảm (can đảm đứng chịu đạn) hơn là cuộc hành quyết chắc chắn chết.',
      },
    ],
    mythVsReality: {
      myth: 'Mọi cuộc đấu tay đôi thời xưa đều kết thúc bằng việc một người bắn chết người kia ngay tại chỗ như trong phim cao bồi.',
      reality: 'Tỷ lệ tử vong trong các vụ đấu súng quý tộc thực tế chỉ quanh ~10–20% (vì súng nòng trơn thiếu chuẩn, đứng xa, và phần lớn dừng lại sau 1 phát bắn trượt để "thỏa mãn danh dự" theo Code Duello).',
      evidenceNote: 'Irish Code Duello (Clonmel, 1777); Douglas W. Allen & Clyde G. Reed (2006), "The Duel of Honor: Screening for Unobservable Social Capital" (American Law and Economics Review).',
    },
    keyMetrics: [
      { stat: '1777', label: 'Irish Code Duello (26 điều)', detail: 'Được giới quý tộc 5 hạt Ireland thông qua tại Clonmel, trở thành chuẩn mực ở Anh và Mỹ.' },
      { stat: '1804', label: 'Vụ Hamilton – Burr', detail: 'Sự kiện chấn động đẩy nhanh quá trình hình sự hóa và sụp đổ văn hóa đấu súng tại Mỹ.' },
      { stat: '2006', label: 'Mô hình Kinh tế học Đấu súng', detail: 'Allen & Reed chứng minh đấu súng giúp tầng lớp quý tộc lọc bỏ kẻ cơ hội không dám mạo hiểm mạng sống vì uy tín.' },
    ],
    sources: [
      {
        title: 'The Duel of Honor: Screening for Unobservable Social Capital',
        author: 'Douglas W. Allen & Clyde G. Reed (American Law and Economics Review)',
        year: '2006',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Giải thích bằng lý thuyết trò chơi tại sao tầng lớp tinh hoa lại duy trì một tập tục phi lý trên bề mặt.',
        url: 'https://academic.oup.com/aler/article-abstract/8/1/81/134473',
      },
      {
        title: 'The Irish Code Duello (1777) — PBS American Experience Archive',
        author: 'Clonmel Summer Assizes (1777)',
        year: '1777',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Toàn văn 26 quy tắc gốc về thứ bậc xúc phạm, trách nhiệm Seconds và quy chuẩn vũ khí.',
        url: 'https://www.pbs.org/wgbh/americanexperience/features/duel-code-duello/',
      },
    ],
    connections: [
      { targetId: 'game-theory', reason: 'Đấu súng là trò chơi cam kết đáng tin cậy (Credible Commitment / Costly Signaling).' },
      { targetId: 'psychology-of-status', reason: 'Bảo vệ uy tín xã hội được đặt cao hơn an toàn sinh học.' },
      { targetId: 'how-cults-gain-followers', reason: 'Nhóm kín ép thành viên chịu rủi ro cao để chứng minh lòng trung thành tuyệt đối.' },
    ],
    quiz: {
      scenario: 'Theo phân tích kinh tế học của Allen & Reed (2006), tại sao giới quý tộc châu Âu và chính trị gia thế kỷ XVIII lại sẵn sàng chấp nhận rủi ro chết người trong đấu súng chỉ vì một câu chê bai?',
      options: [
        'Vì súng thời đó hoàn toàn không gây sát thương',
        'Vì trong xã hội thiếu tòa án uy tín dân sự, việc sẵn sàng đặt cược mạng sống là "tín hiệu tốn kém" (costly signal) chứng minh lời hứa và danh dự của bạn là thật',
        'Vì họ không biết tính xác suất chết',
      ],
      correctIndex: 1,
      explanation: 'Nếu rút lui, quý tộc mất toàn bộ mạng lưới quan hệ, tài trợ và địa vị xã hội — một cái giá còn đắt hơn rủi ro 15% trúng đạn nòng trơn.',
    },
    labPrompt: 'Mô phỏng Trò chơi Danh dự theo 26 điều luật Clonmel 1777: chọn Mức độ Xúc phạm, Nỗ lực Hòa giải của Seconds và xem kết cục Tín hiệu Địa vị.',
  },
  {
    id: 'worlds-disappearing-languages',
    tier: 'goldmine',
    order: 21,
    originalTitle: "the world's disappearing languages",
    viTitle: 'Những Ngôn ngữ Đang Biến Mất trên Thế giới',
    subtitle: 'Khoảng 40–50% trong ~7.000 ngôn ngữ nhân loại đang đứng bên bờ tuyệt chủng — mỗi ngôn ngữ mất đi là một thư viện sinh học và tư duy sụp đổ',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 4,
    coreThesis:
      'Theo Bản đồ Ngôn ngữ Nguy cấp của UNESCO, trong khoảng 6.000–7.000 ngôn ngữ đang tồn tại trên Trái Đất, có tới **~2.500 ngôn ngữ (gần 40–50%) đang bị đe dọa**, và chỉ riêng 10 ngôn ngữ phổ biến nhất đã chiếm hơn một nửa dân số thế giới. Nhà ngôn ngữ học MIT Kenneth Hale ví việc mất một ngôn ngữ giống như "ném bom vào Bảo tàng Louvre": ta mất đi cách phân loại thảo dược y học bản địa, hệ thống định hướng không gian không cần trái/phải, và ký ức lịch sử hàng nghìn năm.',
    visualModel: {
      kind: 'pyramid',
      title: '5 Bậc Nguy cấp Ngôn ngữ của UNESCO',
      caption: 'Ranh giới sinh tử nằm ở truyền thụ liên thế hệ: khi trẻ em ngừng học tiếng mẹ đẻ ở nhà, ngôn ngữ bước vào đếm ngược.',
      nodes: [
        { label: '1. Không an toàn (Vulnerable)', sublabel: 'Trẻ em vẫn nói nhưng bị giới hạn chỉ trong gia đình', accent: 'amber' },
        { label: '2. Chắc chắn nguy cấp (Definitely Endangered)', sublabel: 'Trẻ em KHÔNG còn học như tiếng mẹ đẻ tại nhà nữa', accent: 'amber' },
        { label: '3–4. Nguy cấp nghiêm trọng / Cực kỳ (Severely / Critically)', sublabel: 'Chỉ còn thế hệ ông bà nói được, hoặc chỉ vài cụ cao tuổi nhớ rời rạc', accent: 'coral' },
        { label: '5. Tuyệt chủng (Extinct)', sublabel: 'Không còn người nói sống sót (tính từ thập niên 1950 tới nay)', accent: 'slate' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Tri thức dược liệu Amazon biến mất theo ngôn ngữ',
        insight: 'Nghiên cứu của Rodrigo Cámara-Leret & Jordi Bascompte (PNAS, 2021) chỉ ra hơn **75% công dụng dược liệu** của các loài cây bản địa Amazon, Bắc Mỹ và New Guinea chỉ được lưu giữ duy nhất trong **1 ngôn ngữ bản địa** — nếu ngôn ngữ đó chết, tri thức y học tự nhiên biến mất vĩnh viễn!',
      },
      {
        context: 'Ngôn ngữ không dùng "Trái / Phải": Guugu Yimithirr (Úc)',
        insight: 'Người nói tiếng Guugu Yimithirr không dùng hệ tọa độ lấy mình làm tâm ("bên trái tôi"), mà luôn dùng la bàn tuyệt đối ("con kiến trên chân Tây Nam của bạn") — buộc não duy trì bản đồ định hướng địa lý liên tục.',
      },
      {
        context: 'Hồi sinh kỳ diệu từ cõi chết: Tiếng Hebrew & Tiếng Hawaii',
        insight: 'Tiếng Hebrew từng chỉ còn là ngôn ngữ văn bản cổ suốt gần 2.000 năm trước khi được Eliezer Ben-Yehuda hồi sinh thành tiếng mẹ đẻ của hàng triệu người; tiếng Hawaii cũng hồi phục ngoạn mục nhờ mô hình trường mầm non "tắm ngôn ngữ" (Pūnana Leo).',
      },
    ],
    mythVsReality: {
      myth: 'Nếu cả thế giới chỉ nói vài ngôn ngữ chung (như tiếng Anh, Trung, Tây Ban Nha) thì xã hội chỉ có lợi về giao tiếp mà chẳng mất gì đáng kể.',
      reality: 'Đa dạng ngôn ngữ chứa đựng hệ thống phân loại sinh thái học, dược học chưa được khoa học phương Tây ghi chép và các cấu trúc nhận thức độc nhất của não người.',
      evidenceNote: 'UNESCO Atlas of the World’s Languages in Danger (Christopher Moseley, 3rd ed.); Cámara-Leret & Bascompte (2021), PNAS; David Harrison (2007), When Languages Die.',
    },
    keyMetrics: [
      { stat: '~2,500 / 7,000', label: 'Số ngôn ngữ nguy cấp (UNESCO)', detail: 'Khoảng 40%–50% ngôn ngữ toàn cầu đối mặt nguy cơ biến mất trong thế kỷ này.' },
      { stat: '>75%', label: 'Tri thức dược liệu độc nhất (PNAS 2021)', detail: '3/4 công dụng cây thuốc bản địa được nghiên cứu chỉ tồn tại trong duy nhất một ngôn ngữ nguy cấp.' },
      { stat: '4% dân số', label: 'Giữ 96% ngôn ngữ thế giới', detail: 'Phân phối cực đoan theo Quy luật Lũy thừa: đa số ngôn ngữ chỉ có dưới vài nghìn người nói.' },
    ],
    sources: [
      {
        title: 'Atlas of the World’s Languages in Danger (3rd Edition)',
        author: 'Christopher Moseley / UNESCO',
        year: '2010',
        kind: 'Báo cáo định chế',
        takeaway: 'Thống kê ~2,500 ngôn ngữ nguy cấp và chuẩn hóa thang đánh giá 5 cấp độ sinh tồn.',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000187026',
      },
      {
        title: 'Indigenous Knowledge Fuels Pharmacopoeia & Language Extinction Risks (PNAS)',
        author: 'Rodrigo Cámara-Leret & Jordi Bascompte',
        year: '2021',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Định lượng sự mất mát không thể thay thế của tri thức y học thực vật khi ngôn ngữ bản địa tuyệt chủng.',
        url: 'https://www.pnas.org/doi/10.1073/pnas.2103683118',
      },
    ],
    connections: [
      { targetId: 'power-laws', reason: 'Sự tập trung người nói vào top 10 ngôn ngữ lớn là ví dụ kinh điển của Quy luật Lũy thừa.' },
      { targetId: 'how-myths-survive', reason: 'Ngôn ngữ mất đi làm đứt gãy mạch truyền miệng các thần thoại và ký ức địa lý cổ.' },
      { targetId: 'origins-of-swear-words', reason: 'Mỗi ngôn ngữ mã hóa hệ thống điều cấm kỵ và góc nhìn thế giới riêng.' },
    ],
    quiz: {
      scenario: 'Một ngôn ngữ bản địa còn 300 người nói ở độ tuổi 65–80; con cháu họ hiểu sơ qua nhưng chỉ nói tiếng quốc gia phổ thông ở nhà và trường học. Theo thang UNESCO, ngôn ngữ này đang ở mức nào?',
      options: [
        'An toàn hoàn toàn vì vẫn còn 300 người nói',
        'Nguy cấp nghiêm trọng (Severely Endangered) — đứt gãy truyền thụ liên thế hệ',
        'Chỉ là "Không an toàn" nhẹ',
      ],
      correctIndex: 1,
      explanation: 'Khi thế hệ cha mẹ không truyền cho con và chỉ còn thế hệ ông bà sử dụng chính, ngôn ngữ nằm ở mức Severely Endangered và sẽ biến mất khi lớp người cao tuổi qua đời nếu không có chương trình "tắm ngôn ngữ".',
    },
    labPrompt: 'Khám phá Thang Sinh tồn UNESCO & Trình mô phỏng Truyền thụ Liên thế hệ (xem tốc độ tuyệt chủng khi trẻ em ngừng nói ở nhà + tác động tri thức dược liệu).',
  },
  {
    id: 'how-perfume-is-made',
    tier: 'goldmine',
    order: 22,
    originalTitle: 'how perfume is made',
    viTitle: 'Nước hoa Được Chế tác Như Thế Nào',
    subtitle: 'Vũ điệu hóa học bay hơi: Vì sao nốt hương Cam chanh biến mất sau 15 phút còn Gỗ đàn hương bám da 12 tiếng?',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 4,
    coreThesis:
      'Một chai nước hoa cao cấp là bài toán vật lý–hóa học về **tốc độ bay hơi phân tử** và **sinh học khứu giác**. Các nhà điều hương (Noses) xếp hàng trăm phân tử tự nhiên và tổng hợp thành "Kim tự tháp 3 tầng hương" (Top, Heart, Base) dựa trên khối lượng phân tử và áp suất hơi. Như nhà lý sinh Luca Turin (2006) giải thích, ngay cả một phân tử hương thơm nhỏ xíu cũng có thể thay đổi mùi hoàn toàn chỉ qua một nối đôi hoặc hình học không gian — và ngành nước hoa hiện đại không thể tồn tại nếu thiếu hóa học tổng hợp (như Aldehydes trong Chanel No. 5 hay Iso E Super).',
    visualModel: {
      kind: 'pyramid',
      title: 'Kim tự tháp Tốc độ Bay hơi Phân tử (Olfactory Pyramid)',
      caption: 'Phân tử càng nhẹ bay hơi càng nhanh (tạo ấn tượng đầu); phân tử càng nặng đóng vai trò chất định hương (fixative) giữ mùi nhiều giờ.',
      nodes: [
        { label: 'Tầng Đầu (Top Notes: 5–20 phút)', sublabel: 'Phân tử nhỏ (<150 g/mol): Cam Bergamot, Chanh, Bạc hà — bùng nổ ngay lập tức', accent: 'amber' },
        { label: 'Tầng Giữa (Heart Notes: 2–4 giờ)', sublabel: 'Phân tử trung bình (~150–220 g/mol): Hoa hồng, Nhài, Oải hương — linh hồn chai nước hoa', accent: 'coral' },
        { label: 'Tầng Cuối (Base Notes: 6–24+ giờ)', sublabel: 'Phân tử nặng (>220 g/mol): Gỗ đàn hương, Xạ hương, Hổ phách, Vanilla — neo giữ tầng trên', accent: 'violet' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Bí mật kinh tế: Phải mất ~3.5–4 tấn cánh hoa hồng để chưng cất 1 kg tinh dầu hoa hồng!',
        insight: 'Do hiệu suất cực thấp của chưng cất hơi nước (Steam Distillation) với hoa mỏng manh, người Grasse (Pháp) dùng kỹ thuật *Enfleurage* (ủ hoa vào mỡ lạnh) hoặc *Chiết xuất dung môi* tạo Concrete/Absolute — hoặc dùng *Headspace Technology* phân tích mùi hoa sống mà không cần hái hoa.',
      },
      {
        context: 'Vì sao phân tử tổng hợp cứu lấy thiên nhiên (và tạo kiệt tác)',
        insight: 'Xạ hương tự nhiên từng phải giết hươu xạ đực; long diên hương lấy từ chất thải cá nhà táng; hoa linh lan (Lily of the Valley) hoàn toàn không thể chiết xuất tinh dầu tự nhiên! Mọi mùi "linh lan" hay "xạ hương sạch" trong nước hoa ngày nay đều là kỳ tích tổng hợp hữu cơ.',
      },
      {
        context: 'Khứu giác là giác quan duy nhất đi thẳng vào Trung tâm Ký ức (Proust Effect)',
        insight: 'Khác với thị giác và thính giác phải qua trạm trung chuyển Đồi thị (Thalamus), dây thần kinh khứu giác kết nối thẳng tới Hạch hạnh nhân (Amygdala — cảm xúc) và Hồi hải mã (Hippocampus — ký ức)!',
      },
    ],
    mythVsReality: {
      myth: 'Nước hoa "hoàn toàn tự nhiên 100%" luôn cao cấp, an toàn hơn và giữ mùi lâu hơn nước hoa có thành phần tổng hợp.',
      reality: 'Nhiều tinh dầu tự nhiên chứa chất gây dị ứng quang học (như bergapten trong cam chanh) và bay hơi rất nhanh; chính phân tử tổng hợp (như Iso E Super, Ambroxan, Aldehydes) mới tạo nên độ tỏa, độ bám và sự an toàn chuẩn hóa của nước hoa hiện đại.',
      evidenceNote: 'Luca Turin (2006), The Secret of Scent; Jean-Claude Ellena (2012), The Diary of a Nose; thông số chiết xuất Grasse / IFRA.',
    },
    keyMetrics: [
      { stat: '~3.5–4 tấn', label: 'Hoa hồng cho 1 kg tinh dầu', detail: 'Tương đương hàng triệu bông Rosa damascena hái bằng tay trước bình minh để tránh nắng làm bay hương.' },
      { stat: '4 phương pháp', label: 'Kỹ thuật thu giữ hương', detail: 'Chưng cất hơi nước, Ép lạnh (vỏ cam chanh), Chiết xuất dung môi/CO2, và Headspace.' },
      { stat: '~400 thụ thể', label: 'Cảm biến khứu giác người', detail: 'Linda Buck & Richard Axel (Nobel Y học 2004) giải mã cách ~400 loại thụ thể nhận diện hàng nghìn tỷ tổ hợp mùi.' },
    ],
    sources: [
      {
        title: 'The Secret of Scent: Adventures in Perfume and the Science of Smell',
        author: 'Luca Turin',
        year: '2006',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải thích hóa học cấu trúc phân tử mùi và cuộc tranh luận thuyết Hình dạng vs. Dao động khứu giác.',
        url: 'https://en.wikipedia.org/wiki/Luca_Turin',
      },
      {
        title: 'The Nobel Prize in Physiology or Medicine 2004 (Odorant Receptors)',
        author: 'Richard Axel & Linda B. Buck',
        year: '2004',
        kind: 'Báo cáo định chế',
        takeaway: 'Khám phá hệ thống gen thụ thể khứu giác và đường nối thẳng tới trí nhớ–cảm xúc.',
        url: 'https://www.nobelprize.org/prizes/medicine/2004/press-release/',
      },
    ],
    connections: [
      { targetId: 'economics-of-luxury', reason: 'Nước hoa thường là "cửa ngõ giá phải chăng" giúp các hãng xa xỉ kiếm dòng tiền ổn định.' },
      { targetId: 'how-taste-develops', reason: '80% "vị ngon" của đồ ăn thực chất là hương thơm đi ngược lên mũi (retronasal olfaction).' },
      { targetId: 'silk-road', reason: 'Nhu cầu nhũ hương, trầm hương, xạ hương là động lực của các tuyến thương mại cổ đại.' },
    ],
    quiz: {
      scenario: 'Khi xịt nước hoa lên cổ tay, sau 3 tiếng mùi cam chanh ban đầu biến mất hoàn toàn, chỉ còn lại mùi gỗ trầm ấm. Cơ chế vật lý nào gây ra sự chuyển tầng hương này?',
      options: [
        'Cơ thể bạn tiêu hóa mùi cam nhanh hơn',
        'Phân tử hương cam (Top notes) nhẹ và có áp suất hơi cao nên bay hơi hết trước, nhường chỗ cho phân tử gỗ nặng hơn (Base notes) bay hơi chậm',
        'Ánh sáng làm đổi màu phân tử cam thành gỗ',
      ],
      correctIndex: 1,
      explanation: 'Nước hoa là hỗn hợp có chủ đích các phân tử với trọng lượng và tốc độ bay hơi khác nhau, tạo ra một bản nhạc biến đổi theo thời gian.',
    },
    labPrompt: 'Pha chế công thức trong Phòng Lab Điều hương: trộn tỷ lệ Top / Heart / Base notes + chọn Phương pháp Chiết xuất để xem biểu đồ bay hơi theo giờ (0h → 12h)!',
  },
  {
    id: 'economics-of-restaurants',
    tier: 'goldmine',
    order: 23,
    originalTitle: 'the economics of restaurants',
    viTitle: 'Kinh tế học Nhà hàng',
    subtitle: 'Tại sao quán ăn lúc nào cũng đông khách mà chủ vẫn đóng cửa? Giải phẫu bài toán P&L khắc nghiệt 30/30/30 và biên lãi 5%',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Nhà hàng là một trong những mô hình kinh doanh khắc nghiệt nhất vì chi phí cố định cao, nguyên liệu tươi hỏng nhanh, và công suất ghế ngồi bị khóa chặt theo giờ cao điểm. Trên mỗi 100 đồng doanh thu, một nhà hàng tiêu chuẩn mất ~30 đồng cho Nguyên liệu (COGS), ~30 đồng cho Nhân công (Labor), ~25–30 đồng cho Mặt bằng/Điện nước/Khấu hao/App giao hàng — để lại biên lợi nhuận ròng chỉ **3% đến 9%**! Đó là lý do các ông chủ thông minh kiếm tiền thật từ *Rượu/Đồ uống* (biên 75–80%) và *Vòng quay bàn* (Table Turnover).',
    visualModel: {
      kind: 'formula',
      title: 'Phương trình Sinh tử Nhà hàng (Prime Cost ≤ 60%)',
      caption: 'Thức ăn giữ chân khách hàng; Đồ uống và Tốc độ xoay bàn mới trả tiền thuê nhà và tạo ra lợi nhuận.',
      formulaText: '100% Doanh thu = ~30% Nguyên liệu + ~30% Nhân công (Prime Cost) + ~32% Mặt bằng/Vận hành + ~5–8% Lãi ròng',
      nodes: [
        { label: 'Prime Cost (Nguyên liệu + Nhân công)', sublabel: 'Bắt buộc giữ dưới 60–65% nếu muốn sống sót', accent: 'coral' },
        { label: 'Bù chéo Đồ uống (Menu Engineering)', sublabel: 'Món chính biên mỏng để kéo khách; Cocktail/Trà/Rượu biên 75%+ tạo lãi thật', accent: 'emerald' },
        { label: 'Nghịch lý Sao Michelin', sublabel: 'Nhiều nhà hàng Fine Dining 3 sao Michelin... lỗ vận hành, chỉ dùng làm showroom bán thương hiệu/sách/tiệc!', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Tại sao nhân viên luôn hỏi "Anh chị dùng thêm nước uống gì ạ?" ngay phút đầu?',
        insight: 'Một đĩa bít-tết có chi phí nguyên liệu chiếm 35–42% giá bán và tốn nhiều công bếp; một ly rượu vang hay trà đào chi phí chỉ 15–20% và mất 30 giây rót — đồ uống cứu sống biên lợi nhuận của quán.',
      },
      {
        context: 'Bẫy Hoa hồng App Giao đồ ăn (20–30%)',
        insight: 'Nếu biên lãi ròng tại chỗ của bạn chỉ là 8%, nhưng bạn bán qua app giao hàng bị cắt 25–30% hoa hồng mà không tăng giá hoặc giảm chi phí phục vụ bàn, mỗi đơn bán ra thực chất đang *lỗ tiền mặt*!',
      },
      {
        context: 'Nguồn gốc kỳ lạ của Cẩm nang Michelin (1900)',
        insight: 'Anh em André và Édouard Michelin vốn bán... lốp xe hơi! Năm 1900 nước Pháp chỉ có vài nghìn chiếc ô tô; họ tặng miễn phí sách đỏ hướng dẫn quán ăn ngon dọc đường để kích thích người dân lái xe đi xa cho... mòn lốp xe nhanh hơn!',
      },
    ],
    mythVsReality: {
      myth: 'Thấy một quán ăn tối nào cũng chật kín bàn nghĩa là chủ quán đang hốt bạc cực kỳ dễ dàng.',
      reality: 'Ghế chỉ kín 2–3 tiếng buổi tối trong khi tiền thuê mặt bằng tính cả 24 giờ; chỉ cần tăng 5% lãng phí thực phẩm hoặc tụt 10% vòng quay bàn là biên lãi 5% lập tức biến thành lỗ.',
      evidenceNote: 'National Restaurant Association (NRA) Operations Reports; Danny Meyer (2006), Setting the Table; lịch sử Michelin Guide (1900).',
    },
    keyMetrics: [
      { stat: '3%–9%', label: 'Biên lợi nhuận ròng trung bình', detail: 'Theo thống kê ngành (NRA), nhà hàng dịch vụ đầy đủ điển hình chỉ giữ lại 3–6% lãi ròng sau mọi chi phí.' },
      { stat: '≤ 60%', label: 'Quy tắc vàng Prime Cost', detail: 'Tổng chi phí Nguyên liệu (COGS) + Nhân công (Labor) vượt 65% báo hiệu nguy cơ phá sản cao.' },
      { stat: '1900', label: 'Michelin Guide ra đời để bán lốp xe', detail: 'Ban đầu phát miễn phí tại Pháp nhằm khuyến khích du lịch ô tô tiêu hao lốp Michelin.' },
    ],
    sources: [
      {
        title: 'Restaurant Industry Operations Report & Cost Benchmarks',
        author: 'National Restaurant Association (NRA)',
        year: '2024',
        kind: 'Báo cáo định chế',
        takeaway: 'Dữ liệu chuẩn ngành về Prime Cost (~60%), Occupancy (~6–10%) và biên lợi nhuận trước thuế mỏng manh.',
        url: 'https://restaurant.org/research-and-media/research/research-reports/restaurant-operations-report/',
      },
      {
        title: 'Setting the Table: The Transforming Power of Hospitality in Business',
        author: 'Danny Meyer',
        year: '2006',
        kind: 'Sách chuyên khảo',
        takeaway: 'Kinh nghiệm vận hành thực tế tại New York giải mã kinh tế học lòng hiếu khách và vòng quay bàn.',
        url: 'https://en.wikipedia.org/wiki/Setting_the_Table',
      },
      {
        title: 'History of the Michelin Guide (1900)',
        author: 'Michelin Guide Official',
        year: '2024',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Câu chuyện anh em nhà Michelin biến cẩm nang ẩm thực thành công cụ bán lốp xe.',
        url: 'https://guide.michelin.com/en/about-us',
      },
    ],
    connections: [
      { targetId: 'how-cities-shape-behaviour', reason: 'Mật độ người đi bộ và giá thuê mặt bằng tầng 1 quyết định điểm hòa vốn của quán.' },
      { targetId: 'how-airports-make-money', reason: 'F&B tại sân bay có tiền thuê cao nhưng được bù bằng tệp khách độc quyền.' },
      { targetId: 'how-taste-develops', reason: 'Fine dining biến đồ ăn thành vốn văn hóa để thoát khỏi trần giá món ăn thông thường.' },
    ],
    quiz: {
      scenario: 'Một quán ăn đang có doanh thu 1 tỷ/tháng với biên lãi ròng 6% (lãi 60 triệu), trong đó Nguyên liệu 32%, Nhân công 30%, Chi phí cố định 32%. Họ mở bán thêm trên app giao đồ ăn (chiết khấu app 25%) với cùng giá niêm yết tại quán. Điều gì xảy ra trên mỗi đơn hàng app?',
      options: [
        'Vẫn lãi 6% vì doanh thu tăng',
        'Lỗ trực tiếp trên từng đơn vì phí app 25% cộng với 32% nguyên liệu và công đóng gói vượt quá giá thu về (chỉ cứu được nếu tăng giá menu app hoặc đẩy combo đồ uống)',
        'Miễn phí app tự động tăng lãi gấp đôi',
      ],
      correctIndex: 1,
      explanation: 'Với chi phí biến đổi (nguyên liệu + bao bì + nhân công bếp) đã chiếm ~45–50%, mất thêm 25–30% hoa hồng app gần như xóa sạch đóng góp bù chi phí cố định.',
    },
    labPrompt: 'Vận hành Bảng P&L Nhà hàng: điều chỉnh Tỷ lệ Đồ uống, Vòng quay bàn, Phí App giao hàng và Tiền thuê để giữ Prime Cost ≤ 60% và thoát lỗ!',
  },
  {
    id: 'history-of-cartography',
    tier: 'goldmine',
    order: 24,
    originalTitle: 'the history of cartography',
    viTitle: 'Lịch sử Bản đồ học (Cartography)',
    subtitle: 'Mọi bản đồ phẳng đều nói dối! Từ chiếc gậy đo Trái Đất của Eratosthenes (240 TCN) đến sự phình to của Greenland trên bản đồ Mercator',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 5,
    coreThesis:
      'Từ khoảng năm 240 TCN, Eratosthenes ở Alexandria đã tính được chu vi Trái Đất chính xác đáng kinh ngạc chỉ bằng bóng nắng của một cây cột và phép tam giác. Nhưng khi đưa mặt cầu 3D lên giấy phẳng 2D (Định lý *Theorema Egregium* của Gauss, 1827), bạn **bắt buộc phải bóp méo** ít nhất một trong các yếu tố: Diện tích, Hình dáng, Góc hướng hoặc Khoảng cách. Bản đồ Mercator (1569) giữ chuẩn Góc hướng cho thủy thủ đi biển nên thổi phồng Greenland to ngang châu Phi — dù thực tế châu Phi lớn gấp **14 lần** Greenland!',
    visualModel: {
      kind: 'contrast',
      title: 'Nghịch lý Phép chiếu Bản đồ (Gauss Theorema Egregium)',
      caption: 'Không thể bóc vỏ quả cam ép phẳng mà không làm rách hoặc giãn nó — mỗi phép chiếu là một sự đánh đổi có chủ đích.',
      nodes: [
        { label: 'Mercator (1569) — Bảo toàn Góc', sublabel: 'Đường thẳng = giữ nguyên hướng la bàn (tuyệt vời đi biển) → Phóng đại cực Bắc (Greenland ≈ Châu Phi!)', accent: 'blue' },
        { label: 'Gall–Peters (1855 / 1973) — Bảo toàn Diện tích', sublabel: 'Châu Phi & Nam Mỹ hiện đúng kích thước khổng lồ thật → Làm méo hình dáng kéo dài theo chiều dọc', accent: 'emerald' },
        { label: 'Winkel Tripel / Robinson — Thỏa hiệp Cân bằng', sublabel: 'Giảm tối đa cả méo diện tích lẫn méo hình dáng cho tập bản đồ giáo dục (National Geographic)', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Tại sao Google Maps dùng Web Mercator dù bị chỉ trích làm phình vùng cực?',
        insight: 'Khi bạn phóng to vào một ngã tư ở Hà Nội hay New York, phép chiếu Mercator đảm bảo góc vuông 90° của đường phố vẫn là góc vuông 90° trên màn hình điện thoại (Conformal), chứ không bị nghiêng méo như Gall–Peters!',
      },
      {
        context: 'Cách Eratosthenes đo Trái Đất chỉ bằng một chiếc giếng (240 TCN)',
        insight: 'Ông biết ngày Hạ chí tại Syene mặt trời chiếu thẳng đáy giếng (góc 0°), cùng lúc tại Alexandria cách đó ~5.000 stadia bóng cây cột nghiêng 7.2° (= 1/50 vòng tròn 360°). Nhân 50 × 5.000 = 250.000 stadia — sai số chỉ vài phần trăm so với ~40.075 km hiện đại!',
      },
      {
        context: 'Bản đồ cũng là công cụ quyền lực (Mark Monmonier, 1991)',
        insight: 'Đặt hướng Bắc ở trên đầu chỉ là quy ước châu Âu (bản đồ Ả Rập trung cổ của Al-Idrisi đặt hướng Nam ở trên). Đặt đất nước mình ở trung tâm và phóng đại kích thước ảnh hưởng trực tiếp tới tâm lý địa chính trị.',
      },
    ],
    mythVsReality: {
      myth: 'Bản đồ thế giới hình chữ nhật quen thuộc trên tường lớp học phản ánh đúng kích thước thật của các châu lục.',
      reality: 'Trên bản đồ Mercator, Greenland (2.16 triệu km²) trông to ngang Châu Phi (30.37 triệu km²), và Nga trông to hơn cả Châu Phi dù thực tế Châu Phi rộng gần gấp đôi Nga!',
      evidenceNote: 'Gerardus Mercator (1569); Arno Peters (1973); Mark Monmonier (1991), How to Lie with Maps; dữ liệu diện tích địa lý chính thức.',
    },
    keyMetrics: [
      { stat: '14×', label: 'Châu Phi lớn hơn Greenland', detail: '30.37 triệu km² so với 2.16 triệu km² — nhưng trên Mercator chúng trông ngang ngửa nhau.' },
      { stat: '7.2° (1/50)', label: 'Phép đo Eratosthenes (~240 TCN)', detail: 'Đo góc bóng nắng giữa Alexandria và Syene để tính chu vi Trái Đất trước Công nguyên.' },
      { stat: '1569', label: 'Phép chiếu Mercator ra đời', detail: 'Được thiết kế riêng cho hàng hải đại dương vì giữ thẳng mọi đường đồng góc (rhumb line).' },
    ],
    sources: [
      {
        title: 'How to Lie with Maps',
        author: 'Mark Monmonier',
        year: '1991 / 2018',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải thích mọi bản đồ đều phải chọn lọc, đơn giản hóa và bóp méo thực tại không gian 3D.',
        url: 'https://en.wikipedia.org/wiki/How_to_Lie_with_Maps',
      },
      {
        title: 'Mercator Projection & Gall–Peters Equal-Area Debate',
        author: 'Encyclopædia Britannica / Cartography Archive',
        year: '2024',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'So sánh toán học giữa phép chiếu bảo toàn góc (Conformal) và bảo toàn diện tích (Equal-Area).',
        url: 'https://www.britannica.com/science/Mercator-projection',
      },
    ],
    connections: [
      { targetId: 'history-of-timekeeping', reason: 'Bản đồ chuẩn (kinh độ) và đồng hồ chuẩn (Harrison H4) là hai nửa của cuộc cách mạng hàng hải.' },
      { targetId: 'silk-road', reason: 'Al-Idrisi (1154) vẽ bản đồ Tabula Rogeriana tổng hợp tri thức thương nhân dọc Con đường Tơ lụa.' },
      { targetId: 'history-of-propaganda', reason: 'Bản đồ địa chính trị chọn phép chiếu và tâm bản đồ để định hướng nhận thức công chúng.' },
    ],
    quiz: {
      scenario: 'Tại sao các ứng dụng bản đồ dẫn đường hiện đại (như Google Maps hay Apple Maps) vẫn sử dụng biến thể của phép chiếu Mercator thay vì Gall–Peters dù Mercator làm Greenland phình to sai diện tích?',
      options: [
        'Vì lập trình viên quên sửa lỗi diện tích',
        'Vì Mercator là phép chiếu bảo toàn góc (Conformal): khi phóng to vào đường phố địa phương, mọi ngã tư vuông góc vẫn giữ nguyên 90° không bị méo xiên',
        'Vì Greenland trả tiền quảng cáo',
      ],
      correctIndex: 1,
      explanation: 'Khi điều hướng ở cấp độ đường phố hoặc đại dương, bảo toàn góc và hình dạng cục bộ quan trọng hơn việc so sánh diện tích các châu lục ở vĩ độ cực.',
    },
    labPrompt: 'Kéo Châu Phi, Greenland và Nga lên các vĩ độ khác nhau trên Bộ so sánh Phép chiếu Mercator vs. Equal-Area để chứng kiến phép biến hình diện tích trực tiếp!',
  },
];
