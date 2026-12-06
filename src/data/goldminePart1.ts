import type { TopicEntry } from '../types/topic';

export const goldminePart1: TopicEntry[] = [
  {
    id: 'medici-family',
    tier: 'goldmine',
    order: 1,
    originalTitle: 'the Medici family',
    viTitle: 'Gia tộc Medici (Florence)',
    subtitle: 'Từ quầy đổi tiền đến "Ngân hàng của Chúa", 4 Giáo hoàng, và cách lách lệnh cấm cho vay nặng lãi của Giáo hội',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Gia tộc Medici biến Florence thành trung tâm tài chính châu Âu (1397–1494) không nhờ mỏ vàng, mà nhờ công nghệ tài chính: sổ kế toán kép (double-entry bookkeeping), mạng lưới chi nhánh kiểu công ty mẹ–con (holding company) để cô lập rủi ro phá sản, và hối phiếu ngoại tệ (bills of exchange) giúp thu lãi hợp pháp mà không vi phạm điều cấm "cho vay nặng lãi" (usury) của Giáo hội Công giáo.',
    visualModel: {
      kind: 'flow',
      title: 'Cỗ máy Quyền lực Ngân hàng Medici (de Roover, 1963)',
      caption: 'Kinh doanh tiền tệ tại Tòa thánh Vatican tạo dòng vốn khổng lồ để mua ảnh hưởng chính trị không cần chức vụ chính thức.',
      nodes: [
        { label: '1. Giovanni di Bicci (1397)', sublabel: 'Lập Ngân hàng Medici, làm chủ ngân hàng chính của Giáo hoàng', accent: 'blue' },
        { label: '2. Hối phiếu & Kế toán kép', sublabel: 'Kiếm lãi qua chênh lệch tỷ giá (Florence ↔ Bruges) né tội Usury', accent: 'amber' },
        { label: '3. Cosimo & Lorenzo "Vĩ đại"', sublabel: 'Chuyển hóa tiền tài chính thành quyền lực ngầm + 4 Giáo hoàng + 2 Hoàng hậu Pháp', accent: 'emerald' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Cấu trúc Holding Company chống sụp đổ dây chuyền',
        insight: 'Trước Medici, ngân hàng Peruzzi và Bardi sụp đổ vì một chi nhánh vỡ nợ kéo chết toàn bộ công ty. Cosimo lập từng công ty hợp danh riêng biệt cho London, Bruges, Rome — một chi nhánh lỗ không thể làm sụp chi nhánh mẹ.',
      },
      {
        context: 'Ngôn ngữ ngân hàng ngày nay bắt nguồn từ tiếng Ý',
        insight: 'Từ "Bank" xuất phát từ "banco" (chiếc bàn gỗ của người đổi tiền ở chợ Florence); "Bankrupt" từ "banca rotta" (chiếc bàn bị đập gãy khi vỡ nợ).',
      },
      {
        context: 'Bán ân xá & Cú sập năm 1494',
        insight: 'Khi các đời cháu tiêu xài quá mức, cho vua Edward IV của Anh và công tước Burgundy vay nợ xấu chính trị không thu hồi được, ngân hàng Medici sụp đổ năm 1494 ngay trước cuộc xâm lược của Pháp.',
      },
    ],
    mythVsReality: {
      myth: 'Cosimo và Lorenzo de’ Medici là những vị vua chính thức đội vương miện cai trị Florence bằng quân đội.',
      reality: 'Trên giấy tờ, họ chỉ là công dân bình thường của Cộng hòa Florence; Cosimo điều hành thành bang qua mạng lưới cho vay, xóa nợ cho đồng minh và dàn xếp bầu cử (Palla!).',
      evidenceNote: 'Raymond de Roover (1963), The Rise and Decline of the Medici Bank: 1397–1494; Tim Parks (2005), Medici Money.',
    },
    keyMetrics: [
      { stat: '1397–1494', label: '97 năm đế chế ngân hàng', detail: 'Từ khi Giovanni di Bicci lập ngân hàng đến khi Piero "Kẻ bất hạnh" bị trục xuất khỏi Florence.' },
      { stat: '>50% lợi nhuận', label: 'Từ chi nhánh Rome (Vatican)', detail: 'Thuế thập phân từ khắp châu Âu đổ về Tòa thánh đều đi qua sổ sách chi nhánh Rome của Medici.' },
      { stat: '4 Giáo hoàng', label: 'Quyền lực chính trị hậu ngân hàng', detail: 'Leo X, Clement VII, Pius IV và Leo XI đều xuất thân hoặc thuộc dòng họ Medici.' },
    ],
    sources: [
      {
        title: 'The Rise and Decline of the Medici Bank: 1397–1494',
        author: 'Raymond de Roover',
        year: '1963',
        kind: 'Sách chuyên khảo',
        takeaway: 'Công trình sử học kinh tế kinh điển phân tích sổ cái gốc của các chi nhánh Medici tại Florence.',
        url: 'https://en.wikipedia.org/wiki/Medici_Bank',
      },
      {
        title: 'Medici Money: Banking, Metaphysics, and Art in Fifteenth-Century Florence',
        author: 'Tim Parks',
        year: '2005',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải thích cách nhà Medici dùng hối phiếu ngoại hối lách luật cấm lãi suất và dùng nghệ thuật để chuộc tội.',
        url: 'https://en.wikipedia.org/wiki/Tim_Parks',
      },
    ],
    connections: [
      { targetId: 'renaissance-patronage', reason: 'Cosimo tài trợ nghệ thuật vừa để chuộc tội cho vay nặng lãi vừa để khẳng định uy quyền chính trị.' },
      { targetId: 'how-money-is-created', reason: 'Hối phiếu (Bills of Exchange) của Medici là tiền thân của tiền tín dụng liên ngân hàng.' },
      { targetId: 'business-behind-formula-1', reason: 'Mô hình tài trợ thể thao/văn hóa để mua hào quang chính danh tồn tại từ Florence đến hiện đại.' },
    ],
    quiz: {
      scenario: 'Giáo hội Công giáo thời Phục hưng cấm tuyệt đối việc cho vay thu lãi suất cố định (Usury). Ngân hàng Medici đã làm thế nào để thu lời hợp pháp trên dòng vốn liên quốc gia?',
      options: [
        'Chỉ làm từ thiện không thu phí',
        'Sử dụng Hối phiếu ngoại tệ (Bills of Exchange): cho vay bằng Florin ở Florence và thu hồi bằng đồng Groat ở Bruges với tỷ giá chênh lệch có lợi',
        'Ép người vay trả bằng tranh vẽ thay tiền',
      ],
      correctIndex: 1,
      explanation: 'Vì tỷ giá giữa các đồng tiền biến động rủi ro, Giáo hội coi chênh lệch hối phiếu là phần bù rủi ro thương mại hợp pháp chứ không phải lãi suất cho vay.',
    },
    labPrompt: 'Điều hành Ngân hàng Medici qua 3 quyết định: Chống vỡ nợ chi nhánh, Giao dịch hối phiếu né Usury, và Cho vay chính trị (Edward IV).',
  },
  {
    id: 'economics-of-luxury',
    tier: 'goldmine',
    order: 2,
    originalTitle: 'the economics of luxury',
    viTitle: 'Kinh tế học Hàng Xa xỉ',
    subtitle: 'Nghịch lý Veblen: Vì sao càng tăng giá, cắt giảm khuyến mãi và làm khó người mua thì hàng hiệu càng bán chạy?',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Kinh tế học thông thường dạy rằng giá tăng thì cầu giảm. Nhưng từ năm 1899, Thorstein Veblen chỉ ra hàng xa xỉ vận hành theo quy luật ngược: người mua trả tiền cho *tín hiệu khan hiếm và địa vị* (Veblen Good). Do đó, các tập đoàn như LVMH hay Hermès áp dụng chiến lược ngược đời: không bao giờ giảm giá, tiêu hủy hàng tồn, kiểm soát chặt phân phối, và duy trì danh sách chờ nhân tạo.',
    visualModel: {
      kind: 'contrast',
      title: 'Hàng hóa Thường vs. Hàng hóa Veblen (Veblen, 1899)',
      caption: 'Với hàng Veblen, giá cao chính là tính năng cốt lõi; giảm giá làm sụp đổ giá trị tín hiệu của sản phẩm.',
      nodes: [
        { label: 'Hàng hóa Thường', sublabel: 'Giá ↑ → Cầu ↓ (Ưu tiên hiệu quả chi phí)', accent: 'blue' },
        { label: 'Hàng Veblen (Conspicuous)', sublabel: 'Giá ↑ → Cầu ↑ (Độ đắt là rào cản chứng minh đẳng cấp)', accent: 'amber' },
        { label: 'Ma trận Kapferer (Anti-laws of Marketing)', sublabel: 'Đừng hỏi khách hàng muốn gì; làm cho việc mua trở nên khó khăn hơn!', accent: 'violet' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Danh sách chờ Hermès Birkin & Ferrari',
        insight: 'Bạn không thể cầm tiền mặt bước vào mua ngay chiếc Birkin hay Ferrari phiên bản giới hạn — bạn phải chứng minh lịch sử mua hàng trung thành. Độ khó sở hữu tạo ra hào quang Veblen.',
      },
      {
        context: 'Chiến lược "Phổ thông hóa có kiểm soát" vs. Hủy hoại thương hiệu',
        insight: 'Pierre Cardin từng bán bản quyền tên tuổi cho hàng trăm sản phẩm bình dân (từ nước hoa đến vớ, chảo), thu tiền ngắn hạn rồi sụp đổ hoàn toàn vị thế xa xỉ.',
      },
      {
        context: 'Silent Luxury (Xa xỉ thầm lặng) vs. Logo-mania',
        insight: 'Theo mô hình Han, Nunes & Drèze (2010), người giàu mới nổi (Parvenus) chuộng logo to; nhóm giàu lâu đời (Patricians) chuộng hàng không logo tinh xảo để chỉ "người cùng tầng lớp" mới nhận ra.',
      },
    ],
    mythVsReality: {
      myth: 'Túi xách hoặc đồng hồ xa xỉ đắt gấp 50 lần hàng thường vì chi phí nguyên liệu và nhân công đắt gấp 50 lần.',
      reality: 'Biên lợi nhuận gộp của các tập đoàn xa xỉ hàng đầu thường đạt 65–75%. Phần chênh lệch khổng lồ nằm ở giá trị biểu tượng khan hiếm và di sản được bảo vệ nghiêm ngặt.',
      evidenceNote: 'Thorstein Veblen (1899), The Theory of the Leisure Class; Jean-Noël Kapferer & Vincent Bastien (2009), The Luxury Strategy; Han, Nunes & Drèze (2010), Journal of Marketing.',
    },
    keyMetrics: [
      { stat: '1899', label: 'The Theory of the Leisure Class', detail: 'Veblen đặt ra khái niệm "Tiêu dùng phô trương" (Conspicuous Consumption) và "Cạnh tranh tiền bạc".' },
      { stat: '65–75%', label: 'Biên lợi nhuận gộp ngành xa xỉ', detail: 'Cao hơn nhiều lần ngành sản xuất tiêu dùng thông thường nhờ sức mạnh định giá phi tuyến.' },
      { stat: '4 nhóm P', label: 'Patrician / Parvenu / Poseur / Proletarian', detail: 'Nghiên cứu Han et al. (2010) giải mã lý do tầng lớp siêu giàu chuộng hàng ít logo (Silent Luxury).' },
    ],
    sources: [
      {
        title: 'The Theory of the Leisure Class',
        author: 'Thorstein Veblen',
        year: '1899',
        kind: 'Sách chuyên khảo',
        takeaway: 'Tác phẩm kinh điển phân tích tiêu dùng như công cụ phát tín hiệu địa vị và nhàn rỗi phô trương.',
        url: 'https://en.wikipedia.org/wiki/The_Theory_of_the_Leisure_Class',
      },
      {
        title: 'The Luxury Strategy: Break the Rules of Marketing to Build Luxury Brands',
        author: 'Jean-Noël Kapferer & Vincent Bastien',
        year: '2009',
        kind: 'Sách chuyên khảo',
        takeaway: 'Đúc kết các "phản quy luật marketing" (Anti-laws) để bảo vệ tính khan hiếm và biên lợi nhuận hàng xa xỉ.',
        url: 'https://en.wikipedia.org/wiki/Luxury_goods',
      },
      {
        title: 'Signaling Status with Luxury Goods: The Role of Brand Prominence',
        author: 'Young Jee Han, Joseph C. Nunes, Xavier Drèze (Journal of Marketing)',
        year: '2010',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Chứng minh thực nghiệm sự khác biệt giữa tín hiệu logo lớn (Parvenu) và tín hiệu ẩn (Patrician).',
        url: 'https://journals.sagepub.com/doi/10.1509/jmkg.74.4.015',
      },
    ],
    connections: [
      { targetId: 'psychology-of-status', reason: 'Hàng xa xỉ là công cụ vật chất của cuộc đua địa vị.' },
      { targetId: 'how-taste-develops', reason: 'Chuyển từ khoe logo sang Quiet Luxury là biểu hiện của Vốn văn hóa Bourdieu.' },
      { targetId: 'mimetic-desire', reason: 'Thương hiệu xa xỉ tạo ra vòng xoáy bắt chước nhưng giữ rào cản giá để giữ khoảng cách.' },
    ],
    quiz: {
      scenario: 'Cuối năm, một hãng túi siêu sang còn tồn 1.000 chiếc túi chưa bán hết. Nếu áp dụng đúng "Kinh tế học Hàng Xa xỉ" (Kapferer), họ sẽ tránh tuyệt đối hành động nào sau đây?',
      options: [
        'Tái chế kín đáo hoặc kiểm soát sản lượng năm sau',
        'Tung chương trình Flash Sale giảm 70% trên sàn thương mại điện tử để đẩy hàng nhanh',
        'Giữ nguyên mức giá niêm yết hoặc tăng giá nhẹ sang năm mới',
      ],
      correctIndex: 1,
      explanation: 'Giảm giá đại trà phá hủy niềm tin về tính bất biến giá trị và uy tín của những khách hàng đã mua nguyên giá trước đó.',
    },
    labPrompt: 'Điều chỉnh Giá bán, Độ khó tiếp cận (Danh sách chờ) và Mức độ giảm giá để xem đường cầu Veblen phản ứng khác biệt thế nào với hàng thường.',
  },
  {
    id: 'fermi-paradox',
    tier: 'goldmine',
    order: 3,
    originalTitle: 'the Fermi paradox',
    viTitle: 'Nghịch lý Fermi & Đại Bộ lọc',
    subtitle: 'Vũ trụ có hàng trăm tỷ thiên hà và hàng tỷ năm lịch sử — vậy "Mọi người đâu hết rồi?"',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 5,
    coreThesis:
      'Mùa hè năm 1950 tại Los Alamos, nhà vật lý Enrico Fermi đặt câu hỏi nổi tiếng: "Where is everybody?" Nếu chỉ cần một nền văn minh gửi tàu thăm dò tự nhân bản đi với tốc độ khiêm tốn (1% tốc độ ánh sáng), họ có thể phủ kín toàn bộ Ngân Hà trong vài triệu năm — một cái chớp mắt so với 13.8 tỷ năm tuổi vũ trụ. Robin Hanson (1998) đề xuất khái niệm "Đại Bộ lọc" (Great Filter): có ít nhất một rào cản gần như bất khả thi nằm đâu đó giữa tảng đá vô tri và nền văn minh liên sao.',
    visualModel: {
      kind: 'formula',
      title: 'Phương trình Drake (1961) & Đại Bộ lọc (Hanson, 1998)',
      caption: 'Câu hỏi sống còn của nhân loại: Đại Bộ lọc nằm phía SAU chúng ta (sự sống cực hiếm) hay phía TRƯỚC chúng ta (tự hủy diệt)?',
      formulaText: 'N = R* × f_p × n_e × f_l × f_i × f_c × L',
      nodes: [
        { label: 'Kịch bản Lạc quan: Bộ lọc ở Phía Sau', sublabel: 'Bước từ hóa chất → tế bào nhân thực → trí tuệ cực hiếm → Ta đã qua cửa ải khó nhất!', accent: 'emerald' },
        { label: 'Kịch bản Đáng sợ: Bộ lọc ở Phía Trước', sublabel: 'Sự sống dễ xuất hiện, nhưng mọi nền văn minh công nghệ đều tự hủy (hạt nhân, AI, sinh thái)', accent: 'coral' },
        { label: 'Nghịch lý Phản chứng (Bostrom)', sublabel: 'Tìm thấy dấu vết sự sống đơn bào cổ đại trên sao Hỏa lại là... tin cực xấu cho tương lai!', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Vụ nổ dữ liệu Ngoại hành tinh (Kính Kepler & JWST)',
        insight: 'Khi Frank Drake viết phương trình năm 1961, ta chưa biết hành tinh nào ngoài Hệ Mặt Trời. Nay ta biết gần như mỗi ngôi sao đều có hành tinh (f_p ≈ 1) và hàng tỷ hành tinh nằm trong vùng ở được — khiến sự im lặng càng thêm bí ẩn.',
      },
      {
        context: 'Giả thuyết Rừng tối (Dark Forest) vs. Vườn thú (Zoo Hypothesis)',
        insight: 'Các giả thuyết khác gồm: các nền văn minh giữ im lặng vì sợ bị tiêu diệt, hoặc chúng ta quá sơ khai để nghe hiểu tín hiệu lượng tử/hấp dẫn của họ.',
      },
      {
        context: 'Vì sao phát hiện hóa thạch vi khuẩn trên sao Hỏa có thể là tin xấu (Nick Bostrom 2008)?',
        insight: 'Nếu sự sống xuất hiện độc lập trên hai hành tinh ngay trong một hệ mặt trời, nghĩa là bước khởi đầu sự sống KHÔNG phải Đại Bộ lọc — vậy rào cản chết chóc vẫn đang đợi chúng ta ở phía trước!',
      },
    ],
    mythVsReality: {
      myth: 'Vũ trụ còn quá trẻ nên chưa có nền văn minh nào kịp tiến hóa trước loài người.',
      reality: 'Mặt Trời mới hình thành ~4.6 tỷ năm trước; hàng tỷ ngôi sao giống Mặt Trời già hơn nó hàng tỷ năm. Chỉ cần đi trước chúng ta 10 triệu năm là đủ lấp đầy thiên hà.',
      evidenceNote: 'Enrico Fermi (1950); Frank Drake (1961); Robin Hanson (1998), "The Great Filter"; Nick Bostrom (2008), MIT Technology Review.',
    },
    keyMetrics: [
      { stat: '1950', label: 'Bữa trưa tại Los Alamos', detail: 'Enrico Fermi đặt câu hỏi kinh điển cho Emil Konopinski, Edward Teller và Herbert York.' },
      { stat: '7 biến số', label: 'Phương trình Drake (1961)', detail: 'Từ tốc độ hình thành sao (R*) đến tuổi thọ nền văn minh phát tín hiệu (L).' },
      { stat: '9 bước', label: 'Chuỗi Đại Bộ lọc (Hanson 1998)', detail: 'Từ hành tinh có thể ở → RNA → Nhân thực → Đa bào → Trí tuệ → Thuộc địa hóa vũ trụ.' },
    ],
    sources: [
      {
        title: 'The Great Filter — Are We Almost Past It?',
        author: 'Robin Hanson',
        year: '1998',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Đề xuất khái niệm Great Filter và cảnh báo ý nghĩa bi quan nếu tìm thấy sự sống ngoài Trái Đất.',
        url: 'https://mason.gmu.edu/~rhanson/greatfilter.html',
      },
      {
        title: 'Where Are They? Why I Hope the Search for Extraterrestrial Life Finds Nothing',
        author: 'Nick Bostrom (MIT Technology Review)',
        year: '2008',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Giải thích rõ ràng vì sao không tìm thấy dấu vết sự sống ngoài hành tinh lại là tin tốt nhất cho sự tồn vong nhân loại.',
        url: 'https://www.nickbostrom.com/extraterrestrial.pdf',
      },
      {
        title: 'The Drake Equation (SETI Institute)',
        author: 'Frank Drake / SETI Institute',
        year: '1961',
        kind: 'Báo cáo định chế',
        takeaway: 'Tài liệu gốc về 7 tham số ước lượng nền văn minh có khả năng giao tiếp trong Ngân Hà.',
        url: 'https://www.seti.org/drake-equation-index',
      },
    ],
    connections: [
      { targetId: 'why-civilizations-collapse', reason: 'Đại Bộ lọc ở phía trước có thể chính là phiên bản hành tinh của sự sụp đổ văn minh.' },
      { targetId: 'power-laws', reason: 'Thời gian tồn tại L của các nền văn minh quyết định hoàn toàn N theo thang lũy thừa.' },
      { targetId: 'history-of-timekeeping', reason: 'Thời gian vũ trụ và đo đạc khoảng cách thiên văn dựa vào độ chính xác của đồng hồ nguyên tử.' },
    ],
    quiz: {
      scenario: 'Giả sử ngày mai NASA tìm thấy hóa thạch của sinh vật đa bào phức tạp tiến hóa độc lập dưới băng của vệ tinh Europa. Theo Robin Hanson & Nick Bostrom, tại sao tin chấn động này lại đáng lo ngại cho tương lai nhân loại?',
      options: [
        'Vì sinh vật Europa có thể tấn công Trái Đất',
        'Vì nó chứng minh các bước tiến hóa lên sinh vật phức tạp KHÔNG hiếm — đẩy vị trí của Đại Bộ lọc sang tương lai (giai đoạn tự hủy của văn minh công nghệ)',
        'Vì phương trình Drake sẽ bằng 0',
      ],
      correctIndex: 1,
      explanation: 'Nếu bước tiến hóa lên đa bào xảy ra dễ dàng ở nhiều nơi mà vũ trụ vẫn im ắng, thì nút thắt cổ chai chết chóc nhiều khả năng nằm ở bước phát triển công nghệ sau này.',
    },
    labPrompt: 'Điều chỉnh 7 tham số Phương trình Drake trực tiếp và kiểm tra vị trí của Đại Bộ lọc trên thang tiến hóa 9 bậc.',
  },
  {
    id: 'history-of-espionage',
    tier: 'goldmine',
    order: 4,
    originalTitle: 'the history of espionage',
    viTitle: 'Lịch sử Tình báo & Mật mã',
    subtitle: 'Từ mật thư cạo đầu thời Ba Tư, vòng điệp báo Culper đến cỗ máy Enigma và cuộc chiến dữ liệu SIGINT',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Lịch sử tình báo là cuộc chạy đua bất tận giữa Che giấu (Bảo mật) và Giải mã (Khai thác), chia thành 2 trụ cột: HUMINT (tình báo con người: gián điệp, giọt thư chết/dead drop) và SIGINT (tình báo tín hiệu: mật mã, vô tuyến, vệ tinh). Chính nhu cầu bẻ khóa cỗ máy Enigma của Đức Quốc Xã tại Bletchley Park (Alan Turing & đồng đội) đã thúc đẩy trực tiếp sự ra đời của khoa học máy tính hiện đại.',
    visualModel: {
      kind: 'flow',
      title: 'Tiến hóa của Mật mã & Tình báo',
      caption: 'Từ giấu sự tồn tại của tin nhắn (Ẩn mã/Steganography) đến biến đổi nội dung tin nhắn bằng toán học (Mật mã/Cryptography).',
      nodes: [
        { label: 'Cổ đại: Caesar & Steganography', sublabel: 'Dịch chuyển bảng chữ cái hoặc xăm lên đầu trọc người đưa thư (Herodotus)', accent: 'slate' },
        { label: 'Phục hưng: Mật mã Vigenère & Mary Stuart', sublabel: 'Phá mã bằng phân tích tần suất chữ cái (Al-Kindi thế kỷ IX)', accent: 'amber' },
        { label: 'Thế kỷ XX: Enigma & Bletchley Park', sublabel: '158 tỷ tỷ cấu hình → Bombe của Turing & Máy tính Colossus rút ngắn WWII ~2 năm', accent: 'blue' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Al-Kindi (thế kỷ IX) & Phá mã bằng Tần suất',
        insight: 'Trước khi có máy tính, nhà bác học Ả Rập Al-Kindi phát hiện mỗi ngôn ngữ có tần suất chữ cái đặc trưng (trong tiếng Anh, chữ E xuất hiện ~12.7%), đánh sập mọi mật mã thay thế đơn giản.',
      },
      {
        context: 'Lỗ hổng con người của Enigma (Bletchley Park)',
        insight: 'Cỗ máy Enigma có 158×10¹⁸ tổ hợp, nhưng lính Đức hay lặp lại cụm "Wetterbericht" (dự báo thời tiết) lúc 6h sáng và một chữ không bao giờ mã hóa thành chính nó — manh mối vàng cho Alan Turing & Marian Rejewski.',
      },
      {
        context: 'Thao tác "Mực vô hình" & Mạng Culper Ring (1778)',
        insight: 'George Washington điều hành mạng lưới Culper Ring tại New York bằng mực tàng hình hóa học, mã số từ điển và dây phơi quần áo báo tín hiệu — đặt nền móng cho tình báo Mỹ.',
      },
    ],
    mythVsReality: {
      myth: 'Chiến thắng tình báo chủ yếu đến từ những điệp viên đơn độc kiểu James Bond đấu súng và quyến rũ.',
      reality: 'Tình báo thực thụ là công việc thầm lặng của toán học, phân tích tần suất, khai thác sai sót quy trình con người (OPSEC) và xử lý hàng triệu mẩu dữ liệu chán ngắt.',
      evidenceNote: 'David Kahn (1967), The Codebreakers; Simon Singh (1999), The Code Book; Hồ sơ giải mật Bletchley Park / Ultra.',
    },
    keyMetrics: [
      { stat: '158 × 10¹⁸', label: 'Tổ hợp khóa của máy Enigma', detail: '158 tỷ tỷ khả năng mỗi ngày, nhưng bị bẻ nhờ các lỗi vận hành lặp lại và máy Bombe.' },
      { stat: '~9,000 người', label: 'Nhân sự tại Bletchley Park (1945)', detail: 'Trong đó khoảng 75% là phụ nữ vận hành giải mã và máy Colossus, giữ bí mật tuyệt đối suốt 30 năm sau chiến tranh.' },
      { stat: 'Thế kỷ IX', label: 'Al-Kindi (Baghdad)', detail: 'Viết bản thảo đầu tiên về phân tích tần suất phá mã (A Manuscript on Deciphering Cryptographic Messages).' },
    ],
    sources: [
      {
        title: 'The Codebreakers: The Comprehensive History of Secret Communication',
        author: 'David Kahn',
        year: '1967',
        kind: 'Sách chuyên khảo',
        takeaway: 'Bộ sử toàn diện nhất về mật mã học từ Ai Cập cổ đại đến thời Chiến tranh Lạnh.',
        url: 'https://en.wikipedia.org/wiki/The_Codebreakers',
      },
      {
        title: 'The Code Book: The Science of Secrecy from Ancient Egypt to Quantum Cryptography',
        author: 'Simon Singh',
        year: '1999',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải thích trực quan cơ chế Al-Kindi, Vigenère, Enigma và mã hóa khóa công khai RSA.',
        url: 'https://en.wikipedia.org/wiki/The_Code_Book',
      },
      {
        title: 'Bletchley Park Official History & Enigma Archives',
        author: 'Bletchley Park Trust',
        year: '2023',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Tư liệu bảo tàng quốc gia Anh về Marian Rejewski, Alan Turing, Gordon Welchman và chương trình Ultra.',
        url: 'https://bletchleypark.org.uk/our-story/',
      },
    ],
    connections: [
      { targetId: 'how-cities-shape-behaviour', reason: 'Quán cà phê và tuyến phố là địa điểm lý tưởng cho dead drop và quan sát đối tượng.' },
      { targetId: 'magic-tricks-exploit-attention', reason: 'Ảo thuật và phản gián chia sẻ chung kỹ thuật đánh lạc hướng nhận thức (Magician John Mulholland từng viết cẩm nang cho CIA năm 1953!).' },
      { targetId: 'history-of-propaganda', reason: 'Chiến dịch nghi binh (như Chiến dịch Mincemeat) kết hợp tình báo và tuyên truyền đánh lừa địch.' },
    ],
    quiz: {
      scenario: 'Một điệp viên mã hóa toàn bộ bức thư mật dài 500 chữ bằng mật mã thay thế đơn (mỗi chữ cái đổi thành một ký hiệu cố định). Bạn không có khóa giải mã. Phương pháp toán học nào của Al-Kindi (thế kỷ IX) giúp phá vỡ bức thư nhanh nhất?',
      options: [
        'Thử ngẫu nhiên cả 26! tổ hợp bằng tay',
        'Phân tích tần suất (Frequency Analysis): đếm ký hiệu xuất hiện nhiều nhất để suy ra chữ E, T, A...',
        'Đốt tờ giấy để tìm mực tàng hình',
      ],
      correctIndex: 1,
      explanation: 'Mật mã thay thế đơn bảo toàn hoàn toàn phân bố xác suất tự nhiên của ngôn ngữ, nên đếm tần suất chữ cái và cặp chữ là mở được.',
    },
    labPrompt: 'Mã hóa & Phá mã trực tiếp bằng Mật mã Caesar / Vigenère và xem biểu đồ Phân tích Tần suất chữ cái của Al-Kindi tự động lộ ra!',
  },
  {
    id: 'renaissance-patronage',
    tier: 'goldmine',
    order: 5,
    originalTitle: 'Renaissance patronage',
    viTitle: 'Bảo trợ Nghệ thuật Phục Hưng',
    subtitle: 'Michelangelo và Leonardo không ngồi chờ cảm hứng trên gác mái — kiệt tác Phục Hưng được đặt hàng qua hợp đồng gắt gao!',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 4,
    coreThesis:
      'Hình ảnh "nghệ sĩ lãng mạn tự do sáng tạo" là sản phẩm của thế kỷ XIX. Ở thế kỷ XV–XVI, Leonardo da Vinci, Botticelli hay Michelangelo là những nghệ nhân–doanh nhân làm việc theo *hợp đồng đặt hàng chi tiết* (commissions): nhà bảo trợ (Giáo hoàng, gia tộc Medici, phường hội thương nhân) quy định chính xác kích thước bức tranh, số lượng nhân vật, thậm chí cân nặng vàng lá và bột xanh Ultramarine đắt hơn vàng!',
    visualModel: {
      kind: 'triangle',
      title: 'Hệ sinh thái Bảo trợ Phục Hưng (Baxandall, 1972)',
      caption: 'Kiệt tác ra đời từ sự cạnh tranh uy tín (Magnificence) giữa các thành bang Ý và giới ngân hàng.',
      nodes: [
        { label: 'Nhà Bảo trợ (Medici, Giáo hoàng, Phường hội)', sublabel: 'Cấp vốn + Đặt chủ đề + Mua danh tiếng & sự cứu rỗi linh hồn', accent: 'amber' },
        { label: 'Xưởng vẽ (Bottega)', sublabel: 'Học việc pha màu, vẽ nền; bậc thầy ký tên và vẽ phần chính', accent: 'blue' },
        { label: 'Hợp đồng & Nguyên liệu (Lapis Lazuli)', sublabel: 'Quy định rõ giá từng gam xanh Ultramarine và ngày bàn giao', accent: 'emerald' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Sắc xanh Ultramarine (Đá Lapis Lazuli từ Afghanistan)',
        insight: 'Trong hợp đồng thế kỷ XV, khách hàng trả riêng tiền cho màu xanh Ultramarine (đập từ đá Lapis Lazuli nhập từ mỏ Badakhshan, Afghanistan qua Venice) — nên áo Đức Mẹ Maria luôn được vẽ màu xanh đắt nhất để chứng tỏ lòng thành và túi tiền nhà tài trợ!',
      },
      {
        context: 'Cuộc thi Cổng Thiên Đường (1401) — Khai sinh Phục Hưng',
        insight: 'Phường hội buôn len Arte di Calimala ở Florence tổ chức cuộc thi công khai giữa Ghiberti và Brunelleschi để chọn người làm cửa đồng nhà thờ rửa tội. Cơ chế đấu thầu cạnh tranh tạo động lực bứt phá kỹ thuật.',
      },
      {
        context: 'Bảo trợ kiểu mới: Quỹ VC, Giải thưởng & Patreon',
        insight: 'Từ nhà tài trợ Medici đến phòng thí nghiệm Bell Labs hay các quỹ grant khoa học ngày nay: mọi thời kỳ bùng nổ sáng tạo đều gắn với một mô hình bảo trợ dám nuôi rủi ro dài hạn.',
      },
    ],
    mythVsReality: {
      myth: 'Các danh họa Phục Hưng được tự do vẽ bất cứ gì họ thích mà không bị khách hàng can thiệp.',
      reality: 'Họ phải tuân thủ hợp đồng khắt khe về bố cục, vật liệu và tiến độ; thiên tài nằm ở chỗ họ biến những ràng buộc chặt chẽ đó thành đột phá phối cảnh và giải phẫu.',
      evidenceNote: 'Michael Baxandall (1972), Painting and Experience in Fifteenth Century Italy; Giorgio Vasari (1550), Lives of the Most Excellent Painters, Sculptors, and Architects.',
    },
    keyMetrics: [
      { stat: '1401', label: 'Cuộc thi Cửa Rửa tội Florence', detail: 'Lorenzo Ghiberti thắng Brunelleschi trong cuộc thi do phường hội Arte di Calimala tài trợ.' },
      { stat: '40 florin', label: 'Lương 1 tác phẩm bậc thầy vs thợ', detail: 'Hợp đồng như của Domenico Ghirlandaio (1485) ghi rõ tỷ lệ vàng, xanh ultramarine và thời hạn 3 năm.' },
      { stat: '1550', label: 'Giorgio Vasari xuất bản tiểu sử', detail: 'Lần đầu nâng tầm thợ vẽ thủ công thành những "nghệ sĩ thiên tài" (Artista) trong lịch sử.' },
    ],
    sources: [
      {
        title: 'Painting and Experience in Fifteenth Century Italy',
        author: 'Michael Baxandall',
        year: '1972',
        kind: 'Sách chuyên khảo',
        takeaway: 'Đọc trực tiếp các hợp đồng đặt tranh gốc thế kỷ 15 để giải mã kinh tế và thị giác Phục Hưng.',
        url: 'https://en.wikipedia.org/wiki/Michael_Baxandall',
      },
      {
        title: 'Lives of the Most Excellent Painters, Sculptors, and Architects',
        author: 'Giorgio Vasari',
        year: '1550',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Nguồn sử liệu sơ cấp quan trọng nhất về các xưởng vẽ, cuộc thi và quan hệ giữa nghệ sĩ với Medici/Giáo hoàng.',
        url: 'https://en.wikipedia.org/wiki/Lives_of_the_Most_Excellent_Painters,_Sculptors,_and_Architects',
      },
    ],
    connections: [
      { targetId: 'medici-family', reason: 'Lợi nhuận ngân hàng Medici là nguồn tài trợ chính cho Brunelleschi, Donatello, Botticelli và Michelangelo.' },
      { targetId: 'famous-art-forgeries', reason: 'Nhu cầu sưu tầm tác phẩm Phục Hưng hàng thế kỷ sau nuôi sống thị trường làm giả tinh vi.' },
      { targetId: 'economics-of-luxury', reason: 'Tài trợ kiệt tác độc bản là hình thức phát tín hiệu địa vị tối thượng thời Phục Hưng.' },
    ],
    quiz: {
      scenario: 'Khi xem các bức tranh Phục Hưng Ý thế kỷ XV, tại sao áo choàng Đức Mẹ Maria gần như luôn có màu xanh dương rực rỡ thay vì đỏ hay vàng?',
      options: [
        'Vì họa sĩ ngẫu nhiên thích màu xanh',
        'Vì bột xanh Ultramarine làm từ đá Lapis Lazuli nhập từ Afghanistan đắt hơn cả vàng — hợp đồng bắt buộc dùng để tôn vinh nhân vật và phô diễn sự hào phóng của nhà bảo trợ',
        'Vì màu đỏ chưa được phát minh',
      ],
      correctIndex: 1,
      explanation: 'Màu sắc trong tranh Phục Hưng mang giá trị vật chất cụ thể trong hợp đồng; Ultramarine là thước đo tài chính lẫn lòng sùng kính.',
    },
    labPrompt: 'Soạn thảo một bản Hợp đồng Bảo trợ Florence năm 1485: chọn Ngân sách, Bột màu Lapis Lazuli, Mức độ tự do của Xưởng vẽ và xem tác phẩm hoàn thành.',
  },
  {
    id: 'history-of-coffeehouses',
    tier: 'goldmine',
    order: 6,
    originalTitle: 'the history of coffeehouses',
    viTitle: 'Lịch sử các Quán Cà phê',
    subtitle: 'Trước khi có cà phê, dân châu Âu uống bia loãng cả ngày — "Đại học 1 xu" London sinh ra bảo hiểm, báo chí và chứng khoán!',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Thế kỷ XVI–XVII, cà phê lan từ Yemen và Đế chế Ottoman sang London và Paris, thay thế chất ức chế thần kinh (rượu/bia vốn được uống cả buổi sáng vì nước lã ô nhiễm) bằng chất kích thích tỉnh táo. Như nhà triết học Jürgen Habermas (1962) phân tích, quán cà phê London — được gọi là "Penny Universities" (chỉ 1 xu cho một tách cà phê và quyền đọc báo, tranh luận bình đẳng) — đã sinh ra "Không gian Công cộng" hiện đại, Tập đoàn Bảo hiểm Lloyd’s of London, Sàn Chứng khoán London và tạp chí khoa học.',
    visualModel: {
      kind: 'flow',
      title: 'Từ 1 tách cà phê đến các Định chế Hiện đại (Habermas, 1962)',
      caption: 'Quán cà phê nối liền giới thương nhân, nhà khoa học và nhà báo trong cùng một bàn dài.',
      nodes: [
        { label: 'Chất xúc tác sinh học', sublabel: 'Thay bia rượu buổi sáng bằng Caffeine → bùng nổ năng suất & tranh luận lý tính', accent: 'emerald' },
        { label: 'Penny Universities (1650s–1700s)', sublabel: 'Bỏ 1 penny: vào cửa không phân biệt quý tộc/thương nhân, đọc báo & bàn thời sự', accent: 'amber' },
        { label: 'Đế chế tài chính & tri thức', sublabel: 'Lloyd’s Coffee House (1688) → Bảo hiểm; Jonathan’s (1698) → Chứng khoán; Garraway’s → Đấu giá', accent: 'blue' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Quán cà phê của Edward Lloyd (1688) → Lloyd’s of London',
        insight: 'Các chủ tàu và nhà bảo hiểm tụ tập tại quán cà phê Edward Lloyd ở phố Tower/Lombard để nghe tin tàu biển về và ký tên bên dưới tờ khai rủi ro ("underwriting"). Quán cà phê đó trở thành thị trường bảo hiểm lớn nhất thế giới!',
      },
      {
        context: 'Quán Jonathan’s (1698) → Sở Giao dịch Chứng khoán London (LSE)',
        insight: 'Khi các nhà môi giới cổ phiếu bị đuổi khỏi Royal Exchange vì quá ồn ào, John Castaing bắt đầu niêm yết giá cổ phiếu và hàng hóa tại quán cà phê Jonathan’s ở Exchange Alley.',
      },
      {
        context: 'Hội Hoàng gia Anh & Định luật Newton',
        insight: 'Robert Hooke, Edmund Halley và Christopher Wren thường xuyên mổ xẻ thí nghiệm và tranh luận thiên văn tại quán cà phê sau giờ họp Hội Hoàng gia — biến nơi đây thành mạng xã hội vật lý đầu tiên.',
      },
    ],
    mythVsReality: {
      myth: 'Quán cà phê chỉ đơn giản là nơi bán đồ uống giải khát và thư giãn tán gẫu như ngày nay.',
      reality: 'Ở thế kỷ XVII–XVIII, quán cà phê là trạm trung chuyển thông tin, phòng tin tức, sàn chứng khoán, phòng thí nghiệm và cái nôi của nền dân chủ nghị trường.',
      evidenceNote: 'Jürgen Habermas (1962), The Structural Transformation of the Public Sphere; Markman Ellis (2004), The Coffee House: A Cultural History; Tom Standage (2005).',
    },
    keyMetrics: [
      { stat: '1652', label: 'Quán cà phê đầu tiên ở London', detail: 'Pasqua Rosée mở quán tại St. Michael’s Alley; đến cuối thế kỷ 17 London có hàng trăm quán.' },
      { stat: '1 Penny', label: 'Học phí "Penny University"', detail: 'Với 1 xu, bất kỳ ai cũng có quyền nghe tranh luận chính trị, kinh tế và văn học ngang hàng.' },
      { stat: '1688', label: 'Lloyd’s Coffee House', detail: 'Khởi nguồn của thuật ngữ "Underwriter" (người ký tên dưới hợp đồng bảo hiểm hàng hải).' },
    ],
    sources: [
      {
        title: 'The Structural Transformation of the Public Sphere',
        author: 'Jürgen Habermas',
        year: '1962',
        kind: 'Sách chuyên khảo',
        takeaway: 'Phân tích quán cà phê Anh và salon Pháp như nền tảng của Không gian Công cộng (Public Sphere).',
        url: 'https://en.wikipedia.org/wiki/The_Structural_Transformation_of_the_Public_Sphere',
      },
      {
        title: 'A History of the World in 6 Glasses',
        author: 'Tom Standage',
        year: '2005',
        kind: 'Sách chuyên khảo',
        takeaway: 'Chương về Cà phê tổng hợp vai trò của Lloyd’s, Jonathan’s và cuộc Cách mạng Pháp (Café de Foy).',
        url: 'https://en.wikipedia.org/wiki/A_History_of_the_World_in_6_Glasses',
      },
      {
        title: 'Lloyd’s of London: Our History (1688)',
        author: 'Lloyd’s of London Archive',
        year: '2024',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Hồ sơ lịch sử chính thức từ quán cà phê Edward Lloyd năm 1688 tới tập đoàn bảo hiểm toàn cầu.',
        url: 'https://www.lloyds.com/about-lloyds/history',
      },
    ],
    connections: [
      { targetId: 'how-cities-shape-behaviour', reason: 'Không gian thứ ba (Third Place) kết nối ngẫu nhiên giữa các ngành nghề khác nhau.' },
      { targetId: 'how-auction-houses-work', reason: 'Nhiều cuộc đấu giá hàng hải đầu tiên diễn ra trong quán cà phê bằng "đấu giá theo nến" (inch of candle).' },
      { targetId: 'evolution-of-cooperation', reason: 'Gặp nhau mỗi ngày ở cùng một quán cà phê tạo lòng tin cho giao dịch tài chính miệng.' },
    ],
    quiz: {
      scenario: 'Thuật ngữ "Underwriter" (nhà bảo hiểm) bắt nguồn trực tiếp từ hoạt động nào trong quán cà phê Edward Lloyd ở London cuối thế kỷ XVII?',
      options: [
        'Nhân viên viết thực đơn lên bảng đen dưới quầy pha chế',
        'Các nhà đầu tư nghe tin tàu biển rồi ký tên và số tiền nhận bảo hiểm ngay *bên dưới* bản mô tả con tàu và hàng hóa',
        'Người viết bài báo giấu tên dưới gầm bàn',
      ],
      correctIndex: 1,
      explanation: 'Mỗi thương nhân nhận gánh một phần rủi ro con tàu và ký tên mình bên dưới tờ khai (under-write) ngay tại bàn quán cà phê Lloyd.',
    },
    labPrompt: 'Khám phá bản đồ Exchange Alley (London 1698): ghé từng quán cà phê lịch sử (Lloyd’s, Jonathan’s, Garraway’s, Grecian) để xem chúng đẻ ra định chế nào.',
  },
  {
    id: 'magic-tricks-exploit-attention',
    tier: 'goldmine',
    order: 7,
    originalTitle: 'how magic tricks exploit attention',
    viTitle: 'Ảo thuật khai thác sự chú ý như thế nào',
    subtitle: 'Mắt bạn nhìn thẳng vào màn hình nhưng vẫn bỏ lỡ con khỉ đột: Khoa học "Neuromagic" vạch trần điểm mù của não',
    domain: 'Tâm lý & Nhận thức',
    readMinutes: 4,
    coreThesis:
      'Ảo thuật gia không nhanh tay hơn mắt bạn — họ giỏi hơn bạn về *khoa học thần kinh nhận thức*. Hai nhà thần kinh học Stephen Macknik & Susana Martinez-Conde (2010) hợp tác với các ảo thuật gia như Apollo Robbins và Teller chứng minh ảo thuật khai thác: Điểm mù chú ý (Inattentional Blindness — thí nghiệm Con khỉ đột vô hình của Simons & Chabris 1999), hiện tượng chớp mắt chú ý (Attentional Blink), và lực đẩy giả (Implied Motion) đánh lừa dự đoán của vỏ não thị giác.',
    visualModel: {
      kind: 'contrast',
      title: 'Hai lớp Đánh lạc hướng (Misdirection — Macknik & Martinez-Conde, 2010)',
      caption: 'Mắt nhìn theo "Đèn rọi chú ý" (Spotlight of Attention); mọi thứ ngoài chùm sáng bị não lấp đầy bằng giả định.',
      nodes: [
        { label: 'Đánh lạc hướng Công khai (Overt)', sublabel: 'Ánh nhìn, cử chỉ lớn, tiếng vỗ tay kéo mắt nhìn sang hướng khác', accent: 'amber' },
        { label: 'Đánh lạc hướng Ngầm (Covert)', sublabel: 'Câu hỏi khó, hài hước hoặc câu đố làm kẹt băng thông xử lý của não dù mắt vẫn nhìn thẳng!', accent: 'coral' },
        { label: 'Chuyển động cong vs. Thẳng (Apollo Robbins)', sublabel: 'Động tác vòng cung làm mắt dõi mượt; động tác thẳng giật cục làm mắt nhảy "saccade" mất dữ liệu', accent: 'violet' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Thí nghiệm Con khỉ đột vô hình (Simons & Chabris, 1999)',
        insight: 'Người xem được yêu cầu đếm số lần chuyền bóng của đội áo trắng. Kết quả: ~50% khán giả hoàn toàn KHÔNG thấy một người mặc đồ khỉ đột đi vào giữa sân và đấm ngực!',
      },
      {
        context: 'Cú ném giả (French Drop / Implied Motion)',
        insight: 'Ảo thuật gia giả vờ tung đồng xu lên không trung, mắt anh ta ngước theo đỉnh trần. Tế bào thần kinh gương và hệ dự đoán quỹ đạo của khán giả tự "vẽ" đồng xu bay lên dù nó vẫn nằm gọn trong tay dưới.',
      },
      {
        context: 'Bán hàng & An ninh mạng (Social Engineering)',
        insight: 'Kẻ lừa đảo dùng "chính sách gấp gáp" (Overt) hoặc "lựa chọn giả" (bạn muốn thanh toán bằng thẻ A hay thẻ B? — quên hỏi có muốn mua hay không) để khóa vùng phản biện.',
      },
    ],
    mythVsReality: {
      myth: 'Ảo thuật thành công chủ yếu vì đôi tay di chuyển cực nhanh vượt quá tốc độ nhìn của mắt người ("The hand is quicker than the eye").',
      reality: 'Nhiều màn tráo bài hay móc túi diễn ra rất chậm rãi ngay trước mũi nạn nhân nhờ khóa chặt sự chú ý nhận thức vào một câu chuyện hoặc câu hỏi.',
      evidenceNote: 'Daniel J. Simons & Christopher F. Chabris (1999), Perception; Stephen L. Macknik & Susana Martinez-Conde (2010), Sleights of Mind.',
    },
    keyMetrics: [
      { stat: '~50%', label: 'Mù trước Con khỉ đột (1999)', detail: 'Khoảng một nửa người tham gia thí nghiệm Simons & Chabris không thấy con khỉ đột đi ngang màn hình.' },
      { stat: '2010', label: 'Khai sinh "Neuromagic"', detail: 'Sách Sleights of Mind tổng hợp nghiên cứu phòng thí nghiệm cùng James Randi, Teller, Apollo Robbins.' },
      { stat: '200–500 ms', label: 'Khoảng mù Chớp chú ý', detail: 'Attentional Blink: sau khi phát hiện 1 kích thích nổi bật, não bị "mù" trong vài trăm mili-giây kế tiếp.' },
    ],
    sources: [
      {
        title: 'Gorillas in Our Midst: Sustained Inattentional Blindness for Dynamic Events',
        author: 'Daniel J. Simons & Christopher F. Chabris',
        year: '1999',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Thí nghiệm kinh điển chứng minh sự chú ý tập trung làm ta mù trước vật thể bất ngờ ngay giữa tầm nhìn.',
        url: 'https://journals.sagepub.com/doi/10.1068/p2810598',
      },
      {
        title: 'Sleights of Mind: What the Neuroscience of Magic Reveals About Our Everyday Deceptions',
        author: 'Stephen L. Macknik, Susana Martinez-Conde, Sandra Blakeslee',
        year: '2010',
        kind: 'Sách chuyên khảo',
        takeaway: 'Giải phẫu thần kinh học đằng sau nghệ thuật đánh lạc hướng, ảo giác nhận thức và lừa dối thị giác.',
        url: 'https://en.wikipedia.org/wiki/Sleights_of_Mind',
      },
    ],
    connections: [
      { targetId: 'economics-of-attention', reason: 'Cả ảo thuật gia và app điện thoại đều giành giật chiếc đèn rọi chú ý hữu hạn của bạn.' },
      { targetId: 'history-of-espionage', reason: 'CIA từng thuê ảo thuật gia John Mulholland viết cẩm nang đánh lạc hướng cho điệp viên.' },
      { targetId: 'how-memory-rewrites-itself', reason: 'Ảo thuật gia bóp méo ký ức ngay sau màn diễn bằng câu dẫn dắt ("Bạn tự chọn lá bài đó đúng không?").' },
    ],
    quiz: {
      scenario: 'Một đạo diễn móc túi vừa vỗ nhẹ vai bạn vừa hỏi một câu hóc búa "Anh làm rơi ví hay sao kìa?" và chỉ tay xuống đất, đồng thời rút đồng hồ ở cổ tay kia rất chậm rãi. Kỹ thuật này dựa vào cơ chế nào?',
      options: [
        'Tốc độ tay vượt quá 1/60 giây',
        'Đánh lạc hướng kép: Kéo ánh mắt (Overt) + Bão hòa băng thông nhận thức bằng câu hỏi lo âu (Covert)',
        'Thôi miên bằng ánh sáng',
      ],
      correctIndex: 1,
      explanation: 'Khi não phải xử lý bất ngờ từ cú chạm vai và câu hỏi mất ví, "đèn rọi chú ý" tắt hoàn toàn ở cổ tay kia.',
    },
    labPrompt: 'Thực hành thí nghiệm "Đèn rọi Chú ý & Inattentional Blindness": hoàn thành nhiệm vụ đếm chuyển động trong khi cơ chế đánh lạc hướng diễn ra ngay trên màn hình!',
  },
  {
    id: 'dutch-tulip-bubble',
    tier: 'goldmine',
    order: 8,
    originalTitle: 'the Dutch tulip bubble',
    viTitle: 'Bong bóng Hoa Tulip Hà Lan (1636–1637)',
    subtitle: 'Cú lật sử học của Anne Goldgar (2007): Thảm họa sụp đổ toàn quốc hay lời đồn phóng đại từ truyền đơn châm biếm?',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Suốt gần 2 thế kỷ, sách tài chính trích dẫn Charles Mackay (1841) kể rằng toàn thể nước Hà Lan từ bác sĩ đến người quét ống khói bán cả nhà để mua củ hoa tulip, rồi phá sản hàng loạt vào tháng 2/1637. Nhưng nghiên cứu lưu trữ đồ sộ của sử gia Anne Goldgar (2007) vạch trần sự thật gây ngạc nhiên: phần lớn câu chuyện của Mackay chép từ truyền đơn đạo đức châm biếm; thực tế giao dịch diễn ra bằng hợp đồng tương lai (futures) trong giới thương nhân giàu có và hầu như không gây suy thoái kinh tế!',
    visualModel: {
      kind: 'contrast',
      title: 'Huyền thoại Mackay (1841) vs. Hồ sơ Lưu trữ Goldgar (2007)',
      caption: 'Hoa văn sọc quý hiếm của củ Semper Augustus thực chất do một loại virus khảm (mosaic virus) làm yếu cây gây ra!',
      nodes: [
        { label: 'Huyền thoại (Charles Mackay 1841)', sublabel: 'Mọi tầng lớp phát điên → 1 củ đổi cả biệt thự → Cả nền kinh tế sụp đổ thê thảm', accent: 'coral' },
        { label: 'Thực tế lưu trữ (Anne Goldgar 2007)', sublabel: 'Chỉ vài trăm thương nhân khá giả; hợp đồng thanh toán theo tỷ lệ nhỏ; không ngân hàng nào sập', accent: 'emerald' },
        { label: 'Bài học tài chính thật', sublabel: 'Đòn bẩy hợp đồng tương lai không cần ký quỹ trước (margin) ở quán rượu dễ đẩy giá ảo mùa đông', accent: 'amber' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Sọc màu đột biến = Virus khảm (Tulip Breaking Virus)',
        insight: 'Những củ hoa đắt nhất (như *Semper Augustus*) có vệt lửa trắng đỏ tuyệt đẹp thực chất bị nhiễm virus do rệp truyền — khiến cây sinh sản cực chậm, càng làm nguồn cung khan hiếm.',
      },
      {
        context: 'Hợp đồng tương lai trong quán rượu mùa đông',
        insight: 'Củ hoa nằm dưới đất suốt mùa đông nên người mua chỉ ký giấy hứa mua vào mùa hè (futures) mà không phải trả tiền ngay. Không tốn vốn ban đầu khiến giá giấy tăng vọt cho tới ngày 3/2/1637 ở Haarlem khi không ai chịu mua nữa.',
      },
      {
        context: 'Sự ra đời của "Sự thật truyền miệng tài chính"',
        insight: 'Câu chuyện thủy thủ ăn nhầm củ hoa quý như củ hành rồi bị bỏ tù là giai thoại bịa đặt lan từ các bài thơ châm biếm Hà Lan năm 1637 mà Mackay tin sái cổ.',
      },
    ],
    mythVsReality: {
      myth: 'Cơn sốt hoa Tulip năm 1637 làm sụp đổ hoàn toàn Thời kỳ Hoàng kim của Cộng hòa Hà Lan và khiến hàng nghìn người tự tử.',
      reality: 'Anne Goldgar lùng sục toàn bộ hồ sơ phá sản ở Haarlem, Amsterdam và Leiden nhưng hầu như không tìm thấy vụ phá sản lớn nào chỉ vì hoa tulip; Hà Lan tiếp tục thịnh vượng suốt nhiều thập kỷ sau.',
      evidenceNote: 'Anne Goldgar (2007), Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age; Peter Garber (1989); Charles Mackay (1841).',
    },
    keyMetrics: [
      { stat: '1636–1637', label: 'Đỉnh điểm chỉ kéo dài vài tháng', detail: 'Giá tăng mạnh từ tháng 11/1636 và đột ngột đóng băng vào đầu tháng 2/1637 tại Haarlem.' },
      { stat: '2007', label: 'Công trình giải oan của Goldgar', detail: 'Kiểm chứng hồ sơ công chứng viên gốc cho thấy đa số hợp đồng được hủy bỏ hoặc dàn xếp trả ~3.5–10% giá trị.' },
      { stat: '0', label: 'Ngân hàng sụp đổ', detail: 'Vì giao dịch không đi qua hệ thống tín dụng ngân hàng mà qua sổ nợ cá nhân tại các hiệp hội quán rượu.' },
    ],
    sources: [
      {
        title: 'Tulipmania: Money, Honor, and Knowledge in the Dutch Golden Age',
        author: 'Anne Goldgar',
        year: '2007',
        kind: 'Sách chuyên khảo',
        takeaway: 'Nghiên cứu văn khố gốc bác bỏ huyền thoại sụp đổ toàn quốc do Charles Mackay phổ biến.',
        url: 'https://press.uchicago.edu/ucp/books/book/chicago/T/bo5414957.html',
      },
      {
        title: 'Tulipmania (Journal of Political Economy)',
        author: 'Peter M. Garber',
        year: '1989',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Phân tích kinh tế học chứng minh nhiều loại củ quý vốn có mức giá cơ bản cao chứ không hoàn toàn điên loạn.',
        url: 'https://www.jstor.org/stable/1830454',
      },
      {
        title: 'Memoirs of Extraordinary Popular Delusions and the Madness of Crowds',
        author: 'Charles Mackay',
        year: '1841',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Cuốn sách thế kỷ 19 đã phóng đại câu chuyện tulip thành giai thoại đầu cơ kinh điển.',
        url: 'https://en.wikipedia.org/wiki/Tulip_mania',
      },
    ],
    connections: [
      { targetId: 'anatomy-of-a-financial-bubble', reason: 'So sánh sự kiện Tulip đặc thù với mô hình bong bóng tín dụng hệ thống của Minsky.' },
      { targetId: 'how-myths-survive', reason: 'Câu chuyện Tulip của Mackay là ví dụ hoàn hảo về một "thần thoại tài chính" sống dai hơn sự thật lưu trữ.' },
      { targetId: 'economics-of-luxury', reason: 'Hoa tulip sọc màu ban đầu là thú chơi xa xỉ phẩm hiếm của giới sưu tầm thực vật giàu có.' },
    ],
    quiz: {
      scenario: 'Theo nghiên cứu văn khố của sử gia Anne Goldgar (2007), đâu là điểm sai lệch lớn nhất trong câu chuyện phổ thông của Charles Mackay (1841) về Bong bóng Tulip 1637?',
      options: [
        'Thực ra chưa từng có loài hoa tulip nào ở Hà Lan thế kỷ XVII',
        'Cú sập năm 1637 KHÔNG hề đánh sập nền kinh tế Hà Lan hay gây phá sản đại trà vì chỉ giới hạn trong nhóm nhỏ dùng hợp đồng hứa mua không qua ngân hàng',
        'Hoa tulip đắt vì có thể ăn thay bánh mì',
      ],
      correctIndex: 1,
      explanation: 'Goldgar chứng minh giao dịch chủ yếu bằng giấy hẹn tương lai không thế chấp và được hòa giải dân sự, hầu như không tác động vĩ mô lên nền kinh tế Hà Lan.',
    },
    labPrompt: 'Chuyển đổi giữa góc nhìn "Huyền thoại Mackay 1841" và "Sổ lưu trữ Goldgar 2007" trên biểu đồ giá củ Semper Augustus & tác động vĩ mô.',
  },
  {
    id: 'silk-road',
    tier: 'goldmine',
    order: 9,
    originalTitle: 'the Silk Road',
    viTitle: 'Con đường Tơ lụa (The Silk Road)',
    subtitle: 'Không phải một con đường cao tốc đơn lẻ, mà là mạng lưới mạch máu trao đổi lụa, giấy, thuốc súng, tôn giáo và dịch hạch',
    domain: 'Lịch sử & Văn minh',
    readMinutes: 5,
    coreThesis:
      'Thuật ngữ "Seidenstraße" (Con đường Tơ lụa) do nhà địa lý Đức Ferdinand von Richthofen đặt ra mãi đến năm 1877. Trên thực tế, nó là mạng lưới đường bộ và đường biển nối Trường An (Trung Quốc) qua Trung Á (Samarkand, Bukhara), Ba Tư đến Địa Trung Hải. Như sử gia Peter Frankopan (2015) chỉ ra, Trung Á chính là "ngã tư của thế giới": nơi truyền bá công nghệ làm giấy, la bàn, Phật giáo, Hồi giáo, số học Ả Rập — lẫn bệnh Dịch hạch Cái chết Đen (1347).',
    visualModel: {
      kind: 'flow',
      title: 'Dòng chảy 2 chiều trên Con đường Tơ lụa',
      caption: 'Hiếm có thương nhân nào đi trọn 6.400 km; hàng hóa được sang tay qua các trạm ốc đảo như Samarkand và Kashgar.',
      nodes: [
        { label: 'Đông → Tây', sublabel: 'Lụa, Sứ, Giấy (105 CN), Thuốc súng, La bàn, Trà', accent: 'amber' },
        { label: 'Trạm trung chuyển Trung Á (Sogdian)', sublabel: 'Đôn Hoàng → Kashgar → Samarkand: dịch thuật, ngân hàng lữ đoàn (Caravanserai)', accent: 'violet' },
        { label: 'Tây → Đông', sublabel: 'Thủy tinh La Mã, Ngựa Fergana, Bạc, Nho/Óc chó, Phật giáo, Hồi giáo, Cảnh giáo', accent: 'blue' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Trạm dừng chân Caravanserai — Nền tảng logistics cổ đại',
        insight: 'Cách nhau đúng 1 ngày đi lạc đà (~30–40 km), các Caravanserai là pháo đài–nhà trọ miễn phí bảo vệ hàng hóa và kết nối thương nhân từ Trung Hoa, Ấn Độ, Ba Tư, Byzantine.',
      },
      {
        context: 'Người Sogdia — Những "ông trùm" bị lãng quên',
        insight: 'Thương nhân người Sogdia (vùng Uzbekistan/Tajikistan ngày nay) thống trị giao thương đường bộ suốt thế kỷ IV–VIII, tạo ra ngôn ngữ thương mại chung dọc tuyến đường.',
      },
      {
        context: 'Sự sụp đổ & Mối liên kết với Thời đại Khám phá (1453/1492)',
        insight: 'Khi Đế chế Ottoman đánh thuế cao và kiểm soát tuyến đường bộ phía Tây sau năm 1453, châu Âu buộc phải tìm đường biển vòng qua châu Phi và sang châu Mỹ — vô tình mở ra kỷ nguyên Toàn cầu hóa hàng hải.',
      },
    ],
    mythVsReality: {
      myth: 'Con đường Tơ lụa là một con đường nhựa/đá duy nhất nơi Marco Polo đi thẳng một mạch từ Ý sang Bắc Kinh để mua mỗi tơ lụa.',
      reality: 'Đó là mạng lưới chằng chịt hàng chục nhánh đường bộ + đường biển, trong đó hàng hóa đi theo kiểu "chạy tiếp sức" qua nhiều chặng trung gian, và tri thức/tôn giáo/dịch bệnh còn quan trọng hơn cả lụa.',
      evidenceNote: 'Peter Frankopan (2015), The Silk Roads: A New History of the World; Valerie Hansen (2012), The Silk Road: A New History.',
    },
    keyMetrics: [
      { stat: '~6,400 km', label: 'Chiều dài mạng lưới chính', detail: 'Từ Trường An (Tây An) vượt sa mạc Taklamakan, dãy Pamir qua Trung Á tới Antioch/Constantinople.' },
      { stat: '1877', label: 'Năm đặt tên "Silk Road"', detail: 'Nhà địa lý Đức Ferdinand von Richthofen đặt thuật ngữ Die Seidenstraßen thế kỷ XIX.' },
      { stat: '1347', label: 'Mặt trái toàn cầu hóa cổ', detail: 'Tuyến thương mại Mông Cổ (Pax Mongolica) cũng mang vi khuẩn Yersinia pestis từ thảo nguyên tới cảng Caffa và châu Âu.' },
    ],
    sources: [
      {
        title: 'The Silk Roads: A New History of the World',
        author: 'Peter Frankopan',
        year: '2015',
        kind: 'Sách chuyên khảo',
        takeaway: 'Tái định vị Trung Á làm trung tâm lịch sử thế giới từ cổ đại đến "Vành đai và Con đường" hiện đại.',
        url: 'https://en.wikipedia.org/wiki/The_Silk_Roads',
      },
      {
        title: 'The Silk Road: A New History',
        author: 'Valerie Hansen',
        year: '2012',
        kind: 'Sách chuyên khảo',
        takeaway: 'Khảo cổ học từ các văn bản phát hiện ở Đôn Hoàng và Turfan hé lộ quy mô thực của thương nhân Sogdia.',
        url: 'https://en.wikipedia.org/wiki/Silk_Road',
      },
    ],
    connections: [
      { targetId: 'history-of-cartography', reason: 'Giao thương Á–Âu thúc đẩy bản đồ học từ Ptolemy đến bản đồ thế giới Hồi giáo (Al-Idrisi).' },
      { targetId: 'how-perfume-is-made', reason: 'Hương liệu (nhũ hương, một dược, xạ hương, đàn hương) là mặt hàng nhẹ–giá trị siêu cao dọc Con đường Tơ lụa và Con đường Hương liệu.' },
      { targetId: 'why-civilizations-collapse', reason: 'Đứt gãy mạng lưới thương mại và dịch bệnh lan qua tuyến đường bộ tái định hình bản đồ đế chế.' },
    ],
    quiz: {
      scenario: 'Khảo cổ học tại các thành phố ốc đảo dọc Con đường Tơ lụa (như Turfan, Đôn Hoàng) cho thấy phần lớn thương nhân hoạt động theo mô hình nào?',
      options: [
        'Một công ty vận tải La Mã đi xuyên suốt 6.400 km đến tận kinh đô nhà Đường',
        'Giao thương tiếp sức qua nhiều trạm trung gian (chủ yếu qua mạng lưới người Sogdia ở Trung Á)',
        'Chỉ vận chuyển duy nhất tơ lụa thô, cấm chở các mặt hàng khác',
      ],
      correctIndex: 1,
      explanation: 'Địa hình sa mạc và núi cao cực kỳ khắc nghiệt nên hàng hóa, công nghệ làm giấy và tôn giáo được chuyển tiếp qua nhiều chặng trung gian.',
    },
    labPrompt: 'Nhấp vào từng trạm ốc đảo trên Bản đồ Tơ lụa (Trường An → Đôn Hoàng → Samarkand → Baghdad → Venice) để mở khóa hàng hóa, phát minh và tôn giáo giao thoa.',
  },
  {
    id: 'famous-art-forgeries',
    tier: 'goldmine',
    order: 10,
    originalTitle: 'famous art forgeries',
    viTitle: 'Những Vụ Giả Mạo Nghệ Thuật Khét Tiếng',
    subtitle: 'Vì sao kiệt tác giả lừa được cả giới chuyên gia suốt hàng thập kỷ — cho tới khi bị hóa học "bắt quả tang"',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 5,
    coreThesis:
      'Những tay làm giả vĩ đại nhất không sao chép tranh có sẵn — họ vẽ ra một bức "kiệt tác bị thất lạc" khớp đúng với kỳ vọng mù quáng của các sử gia nghệ thuật! Nhưng như khoa học giám định hiện đại chứng minh, "một bức tranh không thể cổ hơn vật liệu trẻ nhất bên trong nó": Han van Meegeren bị lật tẩy bởi nhựa tổng hợp Bakelite (1945), còn Wolfgang Beltracchi ngã ngựa chỉ vì một vệt sơn Trắng Titan (sản xuất năm 1916) lọt vào bức tranh ghi năm 1914.',
    visualModel: {
      kind: 'flow',
      title: 'Quy trình Vạch mặt Tranh Giả bằng Khoa học Vật liệu',
      caption: 'Con mắt chuyên gia có thể bị đánh lừa bởi tâm lý muốn tin; phổ kế tia X và hóa học thì không.',
      nodes: [
        { label: '1. Ngụy tạo Xuất xứ (Provenance)', sublabel: 'Bịa hồ sơ "bộ sưu tập tư nhân thất lạc" đánh vào lòng tham bảo tàng', accent: 'amber' },
        { label: '2. Kỹ thuật Giả cổ (Bakelite / Lò nướng)', sublabel: 'Van Meegeren trộn nhựa phenol-formaldehyde rồi nung tạo vết rạn (craquelure)', accent: 'violet' },
        { label: '3. Sai lầm Niên đại Hóa học (Anachronism)', sublabel: 'Phát hiện Titanium White (1916) hoặc đồng vị phóng xạ Cs-137 (sau thử hạt nhân 1945)', accent: 'coral' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Han van Meegeren bán "Vermeer" cho Hermann Göring (1945)',
        insight: 'Bị bắt vì tội phản quốc bán báu vật quốc gia cho Đức Quốc Xã, Van Meegeren buộc phải thú nhận mình tự vẽ bức *Christ with the Adulteress* — và chứng minh bằng cách vẽ thêm một bức "Vermeer" ngay trong tù dưới sự giám sát!',
      },
      {
        context: 'Wolfgang Beltracchi & Sai lầm 2 năm của Trắng Titan (2008)',
        insight: 'Beltracchi kiếm hàng chục triệu Euro bằng hàng chục bức "tranh thất lạc" của Max Ernst, Campendonk... Nhưng nhà hóa học Nicholas Eastaugh tìm thấy Titanium Dioxide (chế tạo thương mại từ 1916) trong bức tranh ghi niên đại 1914 — đánh sập toàn bộ đế chế lừa đảo.',
      },
      {
        context: 'Dấu vân tay bom nguyên tử (Lead-210 & Cesium-137)',
        insight: 'Các vụ thử vũ khí hạt nhân từ năm 1945 phát tán đồng vị Cs-137 và Sr-90 khắp khí quyển. Dầu lanh trồng sau năm 1945 đều chứa dấu vết phóng xạ này — khiến mọi bức "cổ điển" vẽ sau 1945 lộ nguyên hình.',
      },
    ],
    mythVsReality: {
      myth: 'Các giám định viên nghệ thuật hàng đầu có thể nhận ra tranh giả ngay lập tức chỉ bằng cách soi nét cọ và cảm nhận thần thái.',
      reality: 'Khi Han van Meegeren vẽ đúng phong cách mà sử gia Abraham Bredius *muốn tìm thấy* (thời kỳ tôn giáo ít biết của Vermeer), chính Bredius đã ca ngợi bức giả là "kiệt tác vĩ đại nhất của Vermeer".',
      evidenceNote: 'Hồ sơ xét xử Han van Meegeren (1947, Paul Coremans); vụ án Wolfgang Beltracchi (2011, giám định bởi Nicholas Eastaugh); phương pháp đồng vị hạt nhân trong giám định nghệ thuật.',
    },
    keyMetrics: [
      { stat: '1916 vs 1914', label: 'Khoảng lệch 2 năm hạ gục Beltracchi', detail: 'Sắc tố Titanium White thương mại (1916) tố cáo bức tranh ghi năm 1914 của Heinrich Campendonk là giả.' },
      { stat: '1945', label: 'Vụ án Han van Meegeren', detail: 'Chuyên gia Paul Coremans chứng minh nhựa Bakelite (phát minh đầu thế kỷ 20) nằm trong "tranh thế kỷ 17".' },
      { stat: '€2.8 triệu', label: 'Giá bán bức tranh làm lộ tẩy', detail: 'Bức "Red Picture with Horses" giả Campendonk bán tại nhà đấu giá Lempertz trước khi bị giám định hóa học.' },
    ],
    sources: [
      {
        title: 'Van Meegeren’s Faked Vermeers and De Hoochs: A Scientific Examination',
        author: 'Paul B. Coremans',
        year: '1949',
        kind: 'Nghiên cứu khoa học',
        takeaway: 'Báo cáo pháp y hóa học kinh điển chứng minh sự hiện diện của nhựa phenol-formaldehyde trong tranh Van Meegeren.',
        url: 'https://en.wikipedia.org/wiki/Han_van_Meegeren',
      },
      {
        title: 'Wolfgang Beltracchi Case & Art Forensics (Pigment Analysis)',
        author: 'Nicholas Eastaugh / Art Forensics Archive',
        year: '2011',
        kind: 'Báo cáo định chế',
        takeaway: 'Phân tích quang phổ phát hiện Titanium White bóc trần đường dây giả mạo nghệ thuật lớn nhất thời hiện đại.',
        url: 'https://en.wikipedia.org/wiki/Wolfgang_Beltracchi',
      },
    ],
    connections: [
      { targetId: 'how-auction-houses-work', reason: 'Nhà đấu giá sống bằng uy tín thẩm định xuất xứ (Provenance); một vết nứt niềm tin có thể gây kiện tụng triệu đô.' },
      { targetId: 'psychology-of-self-deception', reason: 'Thiên kiến xác nhận khiến giới phê bình tự thuyết phục mình rằng bức tranh giả là thật.' },
      { targetId: 'renaissance-patronage', reason: 'Học cấu trúc sơn dầu, bảng gỗ và bột màu cổ là điều kiện tiên quyết để không bị lừa.' },
    ],
    quiz: {
      scenario: 'Trong phòng thí nghiệm giám định nghệ thuật, tia XRF phát hiện một bức tranh sơn dầu ký tên họa sĩ Ấn tượng năm 1885 có chứa sắc tố Titanium White trong lớp sơn lót. Kết luận khoa học chắc chắn nhất là gì?',
      options: [
        'Họa sĩ năm 1885 đã tự tổng hợp được Titanium White bí mật',
        'Bức tranh hoặc lớp sơn lót đó chắc chắn được vẽ hoặc phục chế sai chuẩn sau năm 1916 (khi Titanium White mới thương mại hóa)',
        'Phép đo XRF không đo được màu trắng',
      ],
      correctIndex: 1,
      explanation: 'Nguyên tắc vàng của pháp y nghệ thuật: vật phẩm không thể cổ hơn chất liệu công nghiệp trẻ nhất được tìm thấy trong cấu trúc gốc của nó.',
    },
    labPrompt: 'Sử dụng 3 công cụ Pháp y Nghệ thuật (Đèn UV, Phổ kế XRF, Máy dò Phóng xạ C-14/Cs-137) để kiểm tra xem bức tranh 1914 có phải hàng giả không!',
  },
  {
    id: 'business-behind-formula-1',
    tier: 'goldmine',
    order: 11,
    originalTitle: 'the business behind Formula 1',
    viTitle: 'Cỗ máy Kinh doanh đằng sau Công thức 1 (F1)',
    subtitle: 'Từ mớ hỗn độn xe đua thập niên 70 đến thương vụ 8 tỷ USD của Liberty Media và trần ngân sách 135 triệu USD',
    domain: 'Kinh tế & Tài chính',
    readMinutes: 5,
    coreThesis:
      'Công thức 1 không bán vé xem đua xe — họ bán *bản quyền truyền hình toàn cầu, phí đăng cai của các chính phủ, và bảng quảng cáo di động tốc độ 330 km/h*. Bernie Ecclestone thống nhất bản quyền qua Hiệp ước Concorde (1981); sau đó Liberty Media mua lại năm 2017 với giá 8 tỷ USD, tung series *Drive to Survive* và áp đặt Trần ngân sách (Cost Cap ~$135 triệu) biến các đội đua từ "hố đốt tiền" của tỷ phú thành nhượng quyền thể thao trị giá hàng tỷ đô.',
    visualModel: {
      kind: 'flow',
      title: 'Dòng tiền & Luật chơi Tài chính F1 hiện đại',
      caption: '3 nguồn thu chính của F1 Group (~$3.2–3.8B/năm) chảy về nhóm cổ đông và 10 đội đua theo Hiệp ước Concorde.',
      nodes: [
        { label: '1. Phí Đăng cai Chặng đua (~30%)', sublabel: 'Các thành phố/quốc gia trả 20–55 triệu USD/năm để quảng bá hình ảnh', accent: 'amber' },
        { label: '2. Bản quyền Truyền hình (~32%)', sublabel: 'Ký độc quyền toàn cầu (do Ecclestone đặt nền từ Concorde 1981)', accent: 'blue' },
        { label: '3. Tài trợ & Trần ngân sách ($135M)', sublabel: 'Từ năm 2021, Cost Cap chặn Ferrari/Mercedes đốt $400M → Mọi đội đều có lãi!', accent: 'emerald' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Hiệp ước Concorde 1981: Chia đôi quyền lực',
        insight: 'Trước 1981, các đội đua và liên đoàn FIA đánh nhau giành quyền lợi. Bernie Ecclestone tập hợp các đội (FOCA) ký Hiệp ước Concorde: FIA giữ luật thể thao, còn Ecclestone độc quyền bán bản quyền TV trọn gói toàn mùa giải.',
      },
      {
        context: 'Hiệu ứng "Drive to Survive" & Thị trường Mỹ',
        insight: 'Thay vì chỉ quay thông số động cơ cho fan kỹ thuật, Liberty Media mở hậu trường cho Netflix kể drama giữa các tay đua và lãnh đội — kéo khán giả trẻ và mở thêm 2 chặng ở Miami và Las Vegas.',
      },
      {
        context: 'Vì sao các đội F1 bỗng tăng giá lên >1 tỷ USD?',
        insight: 'Trước Trần ngân sách (2021), đội nhỏ phá sản liên tục vì không đua tiền nổi với Mercedes hay Red Bull ($400M+/năm). Khi chi phí bị khóa ở mốc cơ bản ~$135M trong khi doanh thu chia đều tăng, mọi suất đội đua F1 trở thành tài sản độc quyền sinh lời giống đội bóng NFL/NBA.',
      },
    ],
    mythVsReality: {
      myth: 'Các hãng xe tham gia F1 để bán trực tiếp vé xem đua tại trường đua lấy lãi.',
      reality: 'Tiền bán vé tại trường đua thực chất thuộc về ban tổ chức địa phương (họ lại phải trả phí đăng cai khổng lồ cho F1). Nguồn sống của F1 là bản quyền truyền thông, tài trợ B2B (Oracle, Aramco, Petronas) và định giá thương hiệu.',
      evidenceNote: 'Hồ sơ tài chính Liberty Media (Formula One Group 10-K filings); FIA Formula 1 Financial Regulations (2021 Cost Cap); Concorde Agreement (1981–2021).',
    },
    keyMetrics: [
      { stat: '1981', label: 'Hiệp ước Concorde đầu tiên', detail: 'Bernie Ecclestone thống nhất bản quyền thương mại F1, biến môn thể thao nghiệp dư thành đế chế tỷ đô.' },
      { stat: '$8 tỷ', label: 'Thương vụ Liberty Media (2017)', detail: 'Liberty Media thâu tóm F1, tái cấu trúc truyền thông số và doanh thu vượt $3.2–3.8 tỷ/năm.' },
      { stat: '$135M', label: 'Mốc cơ sở Trần ngân sách (Cost Cap)', detail: 'Áp dụng từ 2021 (giảm từ $145M xuống $135M cơ sở, loại trừ lương tay đua & 3 sếp cao nhất).' },
    ],
    sources: [
      {
        title: 'Formula One Group — Annual Reports & Financial Filings (Liberty Media)',
        author: 'Liberty Media Corporation',
        year: '2024',
        kind: 'Báo cáo định chế',
        takeaway: 'Cơ cấu doanh thu chính thức: Race Promotion, Media Rights, và Sponsorship.',
        url: 'https://www.libertymedia.com/investors/financial-information/sec-filings',
      },
      {
        title: 'Concorde Agreement & Bernie Ecclestone’s Commercial Revolution',
        author: 'Formula 1 Historical Archive / Wikipedia',
        year: '1981 / 2021',
        kind: 'Tài liệu lịch sử',
        takeaway: 'Chi tiết thỏa thuận ba bên FIA – FOM – Các đội đua về chia sẻ doanh thu và quản trị.',
        url: 'https://en.wikipedia.org/wiki/Concorde_Agreement',
      },
    ],
    connections: [
      { targetId: 'economics-of-attention', reason: 'F1 là cỗ máy biến sự kịch tính thành bản quyền truyền hình và hợp đồng tài trợ B2B.' },
      { targetId: 'incentive-design', reason: 'Trần ngân sách $135M thay đổi hoàn toàn chiến lược tối ưu: từ "đốt tiền mua thắng" sang "hiệu quả trên mỗi USD".' },
      { targetId: 'economics-of-luxury', reason: 'Chặng Monaco hay Paddock Club là sàn giao dịch xa xỉ phẩm và B2B đắt đỏ nhất hành tinh.' },
    ],
    quiz: {
      scenario: 'Một tỷ phú muốn mua lại một đội F1 đang đứng cuối bảng với giá gần 1 tỷ USD dù đội đó gần như không bán vé. Vì sao định giá các đội F1 tăng vọt kể từ năm 2021?',
      options: [
        'Vì giá xăng và lốp xe rẻ đi',
        'Vì Trần ngân sách (Cost Cap) khống chế chi phí đốt tiền trong khi hệ thống 10 suất khép kín chia đều dòng tiền bản quyền truyền hình đang bùng nổ',
        'Vì mỗi đội được tự bán bản quyền TV riêng cho nước mình',
      ],
      correctIndex: 1,
      explanation: 'Cost Cap biến F1 thành giải đấu khép kín có trần chi phí cố định và doanh thu tăng trưởng — công thức vàng tạo ra lợi nhuận bền vững kiểu giải NFL/NBA.',
    },
    labPrompt: 'Điều hành một đội đua F1 dưới Trần ngân sách $135M: phân bổ tiền cho Khí động học, Vận hành và Truyền thông để tối đa hóa Điểm số & Lợi nhuận.',
  },
  {
    id: 'origins-of-surnames',
    tier: 'goldmine',
    order: 12,
    originalTitle: 'the origins of surnames',
    viTitle: 'Nguồn gốc của Họ (Origins of Surnames)',
    subtitle: 'Vì sao khắp châu Âu có họ Smith/Müller, vì sao người Việt có 40% họ Nguyễn, và chính quyền cần họ để... thu thuế!',
    domain: 'Khoa học & Ngôn ngữ',
    readMinutes: 4,
    coreThesis:
      'Trong hàng vạn năm, loài người không có "họ" — chỉ có tên riêng vì làng xóm nhỏ chỉ vài trăm người. Họ (surname) bùng nổ khi dân số tăng và nhà nước cần định danh công dân để thu thuế, bắt lính và phân chia thừa kế (James C. Scott, 1998). Gần như mọi họ trên thế giới rơi vào 4 nhóm nguồn gốc: Nghề nghiệp (Smith, Thợ rèn), Theo tên cha/tổ (Johnson, MacDonald, -son), Địa danh (Hill, Woods), và Biệt danh (White, Armstrong).',
    visualModel: {
      kind: 'pyramid',
      title: '4 Nhóm Nguồn gốc Họ Phổ quát (Hanks, 2003)',
      caption: 'Nhà nước hiện đại ép chuẩn hóa họ cố định để biến dân cư lưu động thành "dễ đọc" (Legibility — James C. Scott).',
      nodes: [
        { label: '1. Nghề nghiệp (Occupational)', sublabel: 'Smith / Schmidt (Thợ rèn), Baker (Thợ bánh), Tailor, Clark (Thư ký)', accent: 'amber' },
        { label: '2. Phụ hệ (Patronymic)', sublabel: 'Johnson (Con John), O’Brien (Cháu Brien), Ibn / Ben-, -ov/-vich', accent: 'blue' },
        { label: '3. Địa danh (Topographic)', sublabel: 'Hill, Brook, London, Da Vinci (từ làng Vinci)', accent: 'emerald' },
        { label: '4. Biệt danh / Triều đại (Nickname / Dynastic)', sublabel: 'Short, Brown, hoặc đổi họ theo triều đại/chúa (Nguyễn, Lý, Trần ở Việt Nam)', accent: 'violet' },
      ],
    },
    seeItEverywhere: [
      {
        context: 'Tại sao Việt Nam có ~38–40% dân số mang họ Nguyễn?',
        insight: 'Lịch sử biến động triều đại: Sau khi nhà Trần thay nhà Lý (1226), một số người họ Lý đổi sang họ Nguyễn để tránh truy sát; thời nhà Mạc và sau năm 1802 khi nhà Nguyễn thống nhất, nhiều nhóm dân và dòng dõi đổi sang họ Nguyễn (hoặc được ban quốc tính).',
      },
      {
        context: 'Luật ép đặt họ của James C. Scott (*Seeing Like a State*, 1998)',
        insight: 'Trước khi có nhà nước tập quyền, ở xứ Wales hay Philippines người dân đổi tên theo tên cha mỗi đời (Ap David, Ap Evan). Chính quyền thực dân hoặc quân chủ ép đóng băng thành một họ cố định truyền đời để lập sổ đinh và sổ thuế.',
      },
      {
        context: 'Sự suy giảm tự nhiên của họ hiếm (Quá trình Galton–Watson, 1874)',
        insight: 'Vì theo truyền thống họ chỉ truyền qua con trai, bất kỳ gia đình nào không có con trai nối dõi đều làm họ đó biến mất vĩnh viễn — giải thích vì sao số lượng họ ngày càng thu hẹp vào vài họ cực lớn (Power Law!).',
      },
    ],
    mythVsReality: {
      myth: 'Tất cả những người mang cùng một họ (như 40 triệu người họ Nguyễn hay triệu người họ Smith) đều chung một cụ tổ huyết thống duy nhất.',
      reality: 'Họ nghề nghiệp (hàng nghìn bác thợ rèn khắp nước Anh đều thành họ Smith) và các đợt đổi họ chính trị/nô lệ/nhận nuôi tạo ra cùng một họ từ hàng nghìn gốc gác khác nhau.',
      evidenceNote: 'Patrick Hanks (2003), Dictionary of American Family Names (Oxford University Press); James C. Scott (1998), Seeing Like a State; Francis Galton & H. W. Watson (1874).',
    },
    keyMetrics: [
      { stat: '4 nhóm', label: 'Phân loại chuẩn của Oxford', detail: 'Phụ hệ, Nghề nghiệp, Địa danh và Biệt danh bao phủ đa số họ châu Âu.' },
      { stat: '1874', label: 'Định lý Tuyệt chủng Họ', detail: 'Galton & Watson dùng xác suất toán học giải thích sự biến mất của các dòng họ quý tộc Anh.' },
      { stat: '~38–40%', label: 'Tỷ lệ họ Nguyễn tại Việt Nam', detail: 'Kết quả tích tụ từ các biến động chuyển giao triều đại Lý–Trần–Hồ–Mạc–Nguyễn trong lịch sử.' },
    ],
    sources: [
      {
        title: 'Dictionary of American Family Names',
        author: 'Patrick Hanks (Oxford University Press)',
        year: '2003',
        kind: 'Sách chuyên khảo',
        takeaway: 'Từ điển học thuật lớn nhất phân loại nguồn gốc ngôn ngữ và văn hóa của hàng chục nghìn họ.',
        url: 'https://en.wikipedia.org/wiki/Surname',
      },
      {
        title: 'Seeing Like a State: How Certain Schemes to Improve the Human Condition Have Failed',
        author: 'James C. Scott',
        year: '1998',
        kind: 'Sách chuyên khảo',
        takeaway: 'Chương 2 phân tích việc nhà nước ép cố định họ (permanent patronyms) để thu thuế và kiểm soát dân cư.',
        url: 'https://en.wikipedia.org/wiki/Seeing_Like_a_State',
      },
    ],
    connections: [
      { targetId: 'history-of-your-own-family', reason: 'Họ chỉ là sợi chỉ mảnh của 1 nhánh nam giới trong cây phả hệ 2^n khổng lồ.' },
      { targetId: 'power-laws', reason: 'Quá trình Galton–Watson tạo ra phân phối lũy thừa: vài họ chiếm đa số dân số, hàng nghìn họ biến mất.' },
      { targetId: 'origins-of-swear-words', reason: 'Cả họ và tiếng chửi đều phản ánh cấu trúc nghề nghiệp, cơ thể và định kiến xã hội trung cổ.' },
    ],
    quiz: {
      scenario: 'Dù hai người hoàn toàn xa lạ ở hai đầu nước Anh cùng mang họ "Smith" hoặc "Baker", tại sao khả năng cao họ KHÔNG có chung tổ tiên gần như nhau?',
      options: [
        'Vì người Anh không có xét nghiệm ADN',
        'Vì họ nghề nghiệp (Smith = thợ rèn, Baker = thợ bánh) được gán độc lập tại hàng nghìn ngôi làng khác nhau khi chính quyền lập sổ thuế',
        'Vì mọi họ tiếng Anh đều xuất phát từ một gia đình hoàng gia',
      ],
      correctIndex: 1,
      explanation: 'Mỗi ngôi làng thời Trung cổ đều có ít nhất một thợ rèn và thợ xay bột — khi chuẩn hóa họ để thu thuế, họ đồng loạt nhận tên nghề nghiệp đó.',
    },
    labPrompt: 'Giải mã 4 nhóm Họ xuyên văn hóa & chạy mô phỏng Galton–Watson qua 15 thế hệ để xem họ hiếm biến mất và họ phổ biến chiếm lĩnh thế nào.',
  },
];
