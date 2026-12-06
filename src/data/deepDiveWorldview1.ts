import type { TopicDeepDive } from '../types/topic';

export const deepDiveWorldview1: Record<string, TopicDeepDive> = {
  'mimetic-desire': {
    originContext:
      'Suốt từ triết học Khai sáng đến kinh tế học tân cổ điển, con người được giả định là cá thể độc lập tự biết mình muốn gì ("Sở thích ngoại sinh"). Khi giảng dạy văn học Pháp và Nga tại Mỹ cuối thập niên 1950, René Girard phát hiện các tiểu thuyết gia vĩ đại (Cervantes, Stendhal, Flaubert, Proust, Dostoevsky) đều mô tả cùng một cấu trúc ẩn: nhân vật không tự khao khát món đồ — họ khao khát món đồ vì nhìn thấy một Người làm mẫu (Mediator) đang hướng về nó. Năm 1961 ông hệ thống hóa điều này thành Lý thuyết Bắt chước (Mimetic Theory), sau đó mở rộng sang nhân học và nguồn gốc tôn giáo năm 1978.',
    pillars: [
      {
        title: '1. Phân biệt Nhu cầu Sinh học (Need) và Ham muốn Bắt chước (Desire)',
        mechanism:
          'Nhu cầu sinh học (cơm ăn khi đói, nước uống khi khát, chỗ trú khi rét) có tính tự thân và có điểm bão hòa. Nhưng một khi vượt qua ngưỡng sinh tồn, Ham muốn (Desire) trở nên vô định hướng: não người nhìn sang người xung quanh để học xem cái gì đáng giá. Đây là lý do con người không bao giờ thỏa mãn vì đích nhắm dịch chuyển liên tục theo nhóm tham chiếu.',
        concreteExample:
          'Bạn không sinh ra với ham muốn mặc áo khoác hiệu X hay làm ở công ty Y; ham muốn đó chỉ xuất hiện sau khi bạn quan sát thấy những người bạn ngưỡng mộ coi đó là biểu tượng thành công.',
      },
      {
        title: '2. Ngoại trung gian vs. Nội trung gian (External vs. Internal Mediation)',
        mechanism:
          'Khi Người làm mẫu ở rất xa về địa vị, thời đại hoặc không gian (Ngoại trung gian — như Don Quixote bắt chước hiệp sĩ trong sách), hai người không tranh giành cùng một tài nguyên, nên chỉ có sự ngưỡng mộ thuần túy. Ngược lại, khi Người làm mẫu ở ngay cạnh bạn, cùng tuổi, cùng ngành, cùng đẳng cấp (Nội trung gian), sự bắt chước biến người mẫu thành ĐỐI THỦ trực tiếp.',
        concreteExample:
          'Hai đồng sáng lập startup ban đầu ngưỡng mộ nhau, nhưng khi cùng tranh giành sự công nhận của hội đồng đầu tư hoặc chức CEO, họ rơi vào Nội trung gian: vừa âm thầm sao chép phong cách của nhau vừa căm ghét nhau.',
      },
      {
        title: '3. Dục vọng Siêu hình (Metaphysical Desire) & Bắt chước Đôi (Double Mediation)',
        mechanism:
          'Khi ganh đua nội trung gian leo thang, vật thể ban đầu trở nên tầm thường. Cả hai bên không còn muốn món đồ nữa — họ muốn *bản thể/vị thế* của đối thủ. Tệ hơn, khi bạn thấy đối thủ cũng bắt chước ngược lại sự khao khát của bạn, giá trị ảo của mục tiêu tăng vọt theo vòng lặp phản hồi dương.',
        concreteExample:
          'Trong đấu giá hoặc chiến tranh thâu tóm doanh nghiệp, hai tỷ phú đẩy giá mua một tờ báo hoặc đội bóng lên gấp 3 lần giá trị thật không phải để kinh doanh, mà chỉ để không thua người kia.',
      },
      {
        title: '4. Khủng hoảng Bắt chước & Cơ chế Con dê tế thần (Scapegoat Mechanism)',
        mechanism:
          'Trong xã hội cổ đại chưa có pháp luật, khi mọi người bắt chước thù hận lẫn nhau (tất cả chống lại tất cả), cộng đồng đứng trước nguy cơ tự hủy diệt. Hòa bình được lập lại một cách kỳ lạ khi đám đông đồng lòng đổ mọi tội lỗi lên một nạn nhân đơn lẻ dễ tổn thương (Con dê tế thần). Sau khi loại bỏ nạn nhân đó, bình yên trở lại — khiến bộ lạc vừa coi kẻ đó là quỷ dữ gây họa, vừa tôn thờ thành vị thần mang lại hòa bình, khai sinh nghi lễ hiến tế.',
        concreteExample:
          'Mỗi khi một ngành công nghiệp sụp đổ hoặc công ty thua lỗ nặng, công luận và nội bộ thường tìm một cá nhân duy nhất để trút toàn bộ giận dữ thay vì nhìn vào lỗi hệ thống.',
      },
    ],
    timeline: [
      { year: '1961', figure: 'René Girard', event: 'Xuất bản Mensonge romantique et vérité romanesque (Deceit, Desire, and the Novel), định nghĩa Tam giác Ham muốn.' },
      { year: '1972', figure: 'René Girard', event: 'Xuất bản Violence and the Sacred, chứng minh nghi lễ hiến tế cổ đại là công cụ kiểm soát bạo lực bắt chước.' },
      { year: '1978', figure: 'Girard, Oughourlian & Lefort', event: 'Xuất bản Things Hidden Since the Foundation of the World, tổng hợp tâm lý liên cá nhân và nhân học tôn giáo.' },
      { year: '2005', figure: 'René Girard', event: 'Được bầu vào Viện Hàn lâm Pháp (Académie française); lý thuyết được Peter Thiel và giới công nghệ ứng dụng rộng rãi.' },
    ],
    limitsAndDebates: [
      'Giới nhân học thực nghiệm chỉ trích Girard đôi khi khái quát hóa quá mức cho mọi nền văn hóa chỉ từ nguồn văn học châu Âu và Kinh thánh.',
      'Trong kinh tế học, nhu cầu thực dụng và giá trị sử dụng vẫn tồn tại song song với động lực bắt chước — không phải 100% hành vi tiêu dùng đều là cạnh tranh địa vị.',
      'Cơ chế con dê tế thần giải thích tốt tâm lý bầy đàn trong khủng hoảng, nhưng không thay thế được phân tích thể chế chính trị và kinh tế vĩ mô.',
    ],
    practicalMastery:
      'Trước khi dồn nhiều năm cuộc đời vào một mục tiêu lớn (nghề nghiệp, mua nhà, khởi nghiệp), hãy tự hỏi: "Nếu không có ai được biết tôi làm việc này, và không có đối thủ nào đang nhìn vào, tôi có còn thực sự muốn nó không?"',
  },
  'game-theory': {
    originContext:
      'Kinh tế học truyền thống từng phân tích quyết định giống như Robinson Crusoe một mình trên đảo hoang: bạn chỉ cần tối ưu hóa trước thiên nhiên vô tri. Năm 1944, nhà toán học John von Neumann và kinh tế gia Oskar Morgenstern xuất bản Theory of Games and Economic Behavior để giải quyết một lớp bài toán hoàn toàn khác: kết quả của bạn phụ thuộc vào quyết định của những người chơi khác cũng đang tính toán ngược lại bạn. Năm 1950, John Nash tổng quát hóa khái niệm cân bằng cho mọi trò chơi bất hợp tác.',
    pillars: [
      {
        title: '1. Trò chơi Tổng bằng không (Zero-Sum) vs. Khác không (Non-Zero-Sum)',
        mechanism:
          'Trong trò chơi tổng bằng không (cờ vua, poker, chia chiếc bánh cố định), phần thắng của người này bằng đúng phần thua của người kia. Nhưng hầu hết tương tác kinh tế và xã hội là trò chơi khác không: hai bên có thể cùng thắng lớn (thương mại, phân công lao động) hoặc cùng thua thảm hại (chiến tranh, ô nhiễm chung).',
        concreteExample:
          'Thương lượng lương hoặc đàm phán hợp đồng thường bị nhầm là zero-sum, trong khi tìm cách mở rộng giá trị chung (trao đổi quyền lợi khác chi phí) biến nó thành positive-sum.',
      },
      {
        title: '2. Chiến lược Thống trị (Dominant Strategy) & Cân bằng Nash',
        mechanism:
          'Chiến lược thống trị là nước đi cho kết quả tốt hơn *bất kể* đối thủ chọn gì. Cân bằng Nash là tổ hợp chiến lược mà tại đó không người chơi nào có động lực đơn phương thay đổi lựa chọn khi biết trước lựa chọn của các bên còn lại. Tuy nhiên, Cân bằng Nash không đồng nghĩa với kết quả tối ưu nhất (Pareto optimal).',
        concreteExample:
          'Trong Thế tiến thoái lưỡng nan của tù nhân, Phản bội là chiến lược thống trị cho từng cá nhân — tạo thành Cân bằng Nash (Phản bội, Phản bội) tệ hơn hẳn (Hợp tác, Hợp tác).',
      },
      {
        title: '3. Ba Nguyên mẫu Trò chơi Xã hội: Prisoner’s Dilemma, Chicken & Stag Hunt',
        mechanism:
          'Không phải mọi bế tắc đều giống Prisoner’s Dilemma. Trong Trò chơi Con Gà (Chicken — hai xe lao thẳng vào nhau), kết cục tệ nhất là cả hai cùng cứng đầu (va chạm); chiến lược thắng là cam kết đáng tin cậy rằng bạn không thể bẻ lái (vứt vô lăng qua cửa sổ). Trong Trò chơi Săn Hươu (Stag Hunt của Rousseau), hợp tác cho phần thưởng cao nhất nhưng đòi hỏi niềm tin tuyệt đối rằng đồng đội không bỏ đi săn thỏ lẻ.',
        concreteExample:
          'Khủng hoảng tên lửa Cuba 1962 là Trò chơi Con Gà; liên minh tiêu chuẩn công nghệ hoặc cắt giảm khí thải toàn cầu là Trò chơi Săn Hươu.',
      },
      {
        title: '4. Cam kết Đáng tin cậy (Credible Commitment) & Thiết kế Cơ chế (Mechanism Design)',
        mechanism:
          'Lời đe dọa suông không làm thay đổi cân bằng trò chơi nếu đối thủ biết khi tới lượt bạn sẽ không nỡ thực hiện. Để thay đổi kết cục, bạn phải "đốt thuyền" (tự cắt đường lui) hoặc dùng Thiết kế Cơ chế ("lý thuyết trò chơi ngược"): viết lại luật chơi và phần thưởng để người chơi tự giác khai thật (như Đấu giá Vickrey).',
        concreteExample:
          'Hạng mục "phạt hủy hợp đồng" hoặc đặt cọc ký quỹ là công cụ biến lời hứa thành cam kết đáng tin cậy trong kinh doanh.',
      },
    ],
    timeline: [
      { year: '1944', figure: 'John von Neumann & Oskar Morgenstern', event: 'Xuất bản Theory of Games and Economic Behavior, định hình lý thuyết trò chơi hai người tổng bằng không.' },
      { year: '1950', figure: 'John F. Nash Jr.', event: 'Chứng minh mọi trò chơi hữu hạn đều có ít nhất một điểm cân bằng (Cân bằng Nash).' },
      { year: '1950', figure: 'Merrill Flood & Melvin Dresher (RAND)', event: 'Thiết kế thí nghiệm gốc của Thế tiến thoái lưỡng nan (Albert Tucker đặt tên Prisoner’s Dilemma).' },
      { year: '1994 & 2005', figure: 'Hội đồng Nobel', event: 'Trao giải Nobel Kinh tế cho Nash, Harsanyi, Selten (1994) và Thomas Schelling, Robert Aumann (2005).' },
    ],
    limitsAndDebates: [
      'Lý thuyết trò chơi cổ điển giả định con người hoàn toàn duy lý và biết rõ hàm lợi ích của đối phương ("Common Knowledge of Rationality") — thực tế con người bị cảm xúc và giới hạn tính toán chi phối (Behavioral Game Theory của Colin Camerer).',
      'Nhiều trò chơi phức tạp có vô số Cân bằng Nash nhưng toán học thuần túy không chỉ ra được xã hội sẽ hội tụ vào điểm nào nếu thiếu yếu tố văn hóa ("Focal Point" của Thomas Schelling).',
    ],
    practicalMastery:
      'Khi thấy một tập thể đang làm điều ngớ ngẩn mà ai cũng than phiền (kẹt xe, làm thêm giờ hình thức, giảm giá tự sát), đừng trách đạo đức cá nhân — hãy vẽ ma trận phần thưởng ra để tìm xem Cân bằng Nash đang giam cầm họ ở đâu.',
  },
  'psychology-of-status': {
    originContext:
      'Trong hàng triệu năm tiến hóa theo bầy đàn, vị thế xã hội quyết định trực tiếp cơ hội sống sót qua mùa đói, tiếp cận bạn đời và tỷ lệ nuôi con thành công. Do đó, não người phát triển hệ thống giám sát địa vị tinh vi không kém hệ thống báo đói. Nghiên cứu dịch tễ học Whitehall tại Anh (từ 1967) và tâm lý học tiến hóa của Henrich, Gil-White, Cheng & Tracy (1999–2013) chứng minh địa vị không chỉ là "hư danh" mà in hằn lên hormone căng thẳng, tim mạch và hành vi tổ chức.',
    pillars: [
      {
        title: '1. Sinh học của Địa vị: Nghiên cứu Whitehall I & II (Michael Marmot)',
        mechanism:
          'Michael Marmot theo dõi hơn 10.000 công chức Anh (đều có việc làm ổn định, thu nhập đủ sống và bảo hiểm y tế miễn phí NHS giống nhau). Kết quả gây sốc: công chức cấp thấp có tỷ lệ tử vong do bệnh tim cao gấp 3–4 lần cấp quản lý cao nhất. Nguyên nhân là thiếu quyền tự chủ và cảm giác bị kiểm soát liên tục kích hoạt trục stress HPA (cortisol cao mãn tính).',
        concreteExample:
          'Một nhân viên có thu nhập đủ sống nhưng luôn bị giám sát từng phút và không có tiếng nói thường chịu tổn hại sức khỏe mãn tính cao hơn người tự chủ công việc.',
      },
      {
        title: '2. Hai Con đường Giành Địa vị: Thống trị (Dominance) vs. Uy tín (Prestige)',
        mechanism:
          'Khác với tinh tinh chỉ có thứ bậc dựa trên cơ bắp và đe dọa (Dominance), loài người tiến hóa thêm con đường thứ hai (Henrich & Gil-White 2001; Cheng & Tracy 2013): Uy tín (Prestige). Người có Prestige được người khác *tự nguyện* kính trọng, nhường quyền nói và học theo vì năng lực chuyên môn hoặc sự hào phóng có ích cho nhóm.',
        concreteExample:
          'Thủ lĩnh dùng Dominance gắt gỏng, giấu nghề, ép nhân viên sợ hãi; thủ lĩnh dùng Prestige chia sẻ bí quyết, giải quyết ca khó và được nhóm tự nguyện bảo vệ.',
      },
      {
        title: '3. Ba Trò chơi Địa vị Hiện đại (Will Storr, 2021)',
        mechanism:
          'Con người tham gia đồng thời hoặc luân phiên 3 trò chơi địa vị: (a) Dominance Game — dùng quyền lực cưỡng chế; (b) Success Game — dùng tiền bạc, bằng cấp, thành tựu đo đếm được; (c) Virtue Game — phát tín hiệu đạo đức vượt trội ("tôi trong sạch/cấp tiến/đạo đức hơn bạn"). Khi một người thua ở trò chơi Thành tựu, họ thường chuyển sang trò chơi Đức hạnh hoặc Thống trị.',
        concreteExample:
          'Những cuộc "ném đá" đạo đức tập thể trên mạng xã hội thường là sàn đấu Virtue Game để người tham gia nâng vị thế đạo đức bản thân với chi phí bằng không.',
      },
      {
        title: '4. Độ nhạy Tương đối & Đau đớn khi Tụt hạng (Status Loss Aversion)',
        mechanism:
          'Não bộ không đo địa vị tuyệt đối mà đo *tương đối trong nhóm ngang hàng* (câu chuyện "đồng lương tăng 10% nhưng đồng nghiệp tăng 20% lại thấy bực"). Hơn nữa, mất địa vị kích hoạt cùng vùng vỏ não đau đớn thể xác (anterior insula), dễ dẫn tới phản ứng phòng thủ cực đoan hoặc thù hận chính trị.',
        concreteExample:
          'Trong thí nghiệm Solnick & Hemenway (1998), đa số sinh viên chọn kiếm $50,000/năm khi người khác kiếm $25,000, hơn là kiếm $100,000/năm khi người khác kiếm $200,000.',
      },
    ],
    timeline: [
      { year: '1967', figure: 'Donald Reid & Michael Marmot', event: 'Khởi động Nghiên cứu Whitehall I tại London, phát hiện độ dốc sức khỏe theo cấp bậc xã hội.' },
      { year: '1998', figure: 'Sara Solnick & David Hemenway', event: 'Chứng minh con người ưu tiên thu nhập tương đối (vị thế) hơn thu nhập tuyệt đối ở nhiều lĩnh vực.' },
      { year: '2001', figure: 'Joseph Henrich & Francisco Gil-White', event: 'Công bố lý thuyết tiến hóa phân biệt Dominance (cưỡng ép) và Prestige (uy tín tự nguyện).' },
      { year: '2013', figure: 'Joey Cheng & Jessica Tracy', event: 'Thực nghiệm khẳng định cả Dominance và Prestige đều tạo ảnh hưởng nhóm nhưng qua cảm xúc hoàn toàn trái ngược.' },
    ],
    limitsAndDebates: [
      'Một số nhà kinh tế hành vi lưu ý mức độ ám ảnh địa vị tương đối giảm dần ở những người có nền tảng an toàn tâm lý cao và giá trị nội tại rõ ràng.',
      'Trong thực tế tổ chức, ranh giới giữa Prestige và Dominance có thể pha trộn (ví dụ một chuyên gia cực giỏi nhưng dùng chính sự giỏi đó để bắt nạt người mới).',
    ],
    practicalMastery:
      'Chủ động chọn chơi các trò chơi Prestige (càng chia sẻ giá trị, tổng chiếc bánh càng lớn) và cảnh giác khi thấy mình nổi giận hoặc ganh tị — đó thường là còi báo động của trò chơi địa vị.',
  },
  'how-money-is-created': {
    originContext:
      'Trong nhiều thập kỷ, sách giáo khoa kinh tế phổ thông dạy mô hình "Số nhân tiền" (Money Multiplier): Ngân hàng Trung ương (NHTW) in tiền dự trữ, người dân gửi vào ngân hàng, ngân hàng giữ lại 10% và cho vay 90% lặp đi lặp lại. Nhưng năm 2014, chính Ngân hàng Trung ương Anh (Bank of England) công bố bài nghiên cứu lịch sử xác nhận mô hình đó sai chiều nhân quả trong thế giới thực.',
    pillars: [
      {
        title: '1. Ba Tầng Tiền tệ trong Kinh tế Hiện đại',
        mechanism:
          'Không phải mọi "tiền" đều giống nhau. Hệ thống hiện đại gồm 3 loại: (1) Tiền mặt (Banknotes & Coins) do NHTW phát hành cho dân dùng (~3% ở Anh); (2) Tiền dự trữ (Central Bank Reserves) là tài khoản điện tử chỉ các ngân hàng thương mại nắm giữ tại NHTW để thanh toán liên ngân hàng; (3) Tiền gửi ngân hàng (Commercial Bank Deposits) chiếm ~97% tổng cung tiền rộng (Broad Money / M2) mà bạn thấy trên app ngân hàng.',
        concreteExample:
          'Khi bạn quẹt thẻ trả 500k tiền cà phê, không có tờ tiền mặt nào di chuyển; chỉ có số dư tiền gửi trong sổ cái ngân hàng thương mại đổi chủ.',
      },
      {
        title: '2. Bút toán kép: Khoản vay Tạo ra Tiền gửi (Loans Create Deposits)',
        mechanism:
          'Khi ngân hàng thương mại duyệt cho bạn vay 1 tỷ mua nhà, họ KHÔNG rút 1 tỷ từ tiền tiết kiệm của bác hàng xóm. Họ đồng thời tạo hai dòng kế toán mới tinh: bên Tài sản ghi "+1 tỷ Khoản cho vay phải thu", và bên Nợ phải trả ghi "+1 tỷ Tiền gửi mới vào tài khoản người bán". Tiền mới đã được tạo ra ngay tại giây phút đó!',
        concreteExample:
          'Toàn bộ làn sóng tăng cung tiền M2 giai đoạn bùng nổ bất động sản đến từ tốc độ ký hợp đồng vay mới của các ngân hàng thương mại.',
      },
      {
        title: '3. Trả nợ gốc = Tiêu hủy Tiền tệ (Loan Repayment Destroys Money)',
        mechanism:
          'Vì tiền gửi được sinh ra từ hợp đồng vay, điều ngược lại cũng đúng tuyệt đối: mỗi khi bạn trả 10 triệu tiền nợ GỐC cho ngân hàng, ngân hàng xóa 10 triệu khỏi tiền gửi của bạn và xóa 10 triệu khỏi khoản vay phải thu — 10 triệu đó biến mất hoàn toàn khỏi nền kinh tế (chỉ phần tiền LÃI mới chuyển thành thu nhập của ngân hàng).',
        concreteExample:
          'Trong suy thoái sâu, khi dân và doanh nghiệp đồng loạt trả nợ nhanh hơn tốc độ vay mới, cung tiền co rút gây giảm phát trầm trọng.',
      },
      {
        title: '4. Điều gì Chặn Ngân hàng Tạo tiền Vô hạn & Vai trò thật của NHTW?',
        mechanism:
          'Ngân hàng thương mại không thể cho vay vô tận vì 3 rào cản: (a) Rủi ro tín dụng và lợi nhuận (ngân hàng lỗ vốn nếu người vay vỡ nợ); (b) Quy định an toàn vốn Basel (CAR) buộc vốn chủ sở hữu phải tăng tương ứng tài sản rủi ro; (c) Hành vi người tiêu dùng (rút tiền mặt, trả nợ). NHTW điều tiết tổng cung tiền gián tiếp bằng cách tăng/giảm **Lãi suất chính sách** (ảnh hưởng giá vốn vay) hoặc mua tài sản qua **Quantitative Easing (QE)** khi lãi suất chạm đáy 0%.',
        concreteExample:
          'Khi NHTW tăng lãi suất từ 4% lên 7%, nhu cầu vay mua nhà và mở rộng nhà máy sụt giảm, kéo tốc độ tạo tiền mới chậm lại để hạ nhiệt lạm phát.',
      },
    ],
    timeline: [
      { year: '1694', figure: 'Bank of England', event: 'Thành lập Ngân hàng Anh, chuẩn hóa phát hành tiền giấy gắn với nợ chính phủ và dự trữ vàng.' },
      { year: '1971', figure: 'Richard Nixon (Nixon Shock)', event: 'Mỹ chấm dứt đổi USD ra vàng, chính thức đưa toàn thế giới vào kỷ nguyên tiền pháp định (Fiat) hoàn toàn.' },
      { year: '2008', figure: 'Ben Bernanke / Fed & BoE', event: 'Triển khai Nới lỏng Định lượng (QE) quy mô lớn, bơm trực tiếp dự trữ NHTW để mua trái phiếu và cứu thanh khoản.' },
      { year: '2014', figure: 'McLeay, Radia & Thomas (BoE)', event: 'Công bố "Money creation in the modern economy", chính thức bác bỏ mô hình số nhân dự trữ sách giáo khoa.' },
    ],
    limitsAndDebates: [
      'Dù ngân hàng tạo tiền khi cho vay, một ngân hàng riêng lẻ vẫn bị giới hạn thanh khoản liên ngân hàng: nếu tiền vay chuyển ngay sang ngân hàng khác, họ phải vay bù dự trữ trên thị trường liên ngân hàng.',
      'Tranh luận giữa phe Lý thuyết Tiền tệ Hiện đại (MMT) và kinh tế học chính thống về giới hạn thâm hụt tài khóa của chính phủ tự chủ tiền tệ.',
    ],
    practicalMastery:
      'Đừng chỉ nhìn vào việc "NHTW có in tiền giấy hay không" để đoán lạm phát hay giá tài sản — hãy theo dõi **tăng trưởng tín dụng (Credit Growth)** và **tỷ lệ nợ tư nhân trả bớt hay vay thêm**.',
  },
  'incentive-design': {
    originContext:
      'Charlie Munger từng nói: "Đừng bao giờ nghĩ đến thứ gì khác khi có thể nghĩ đến động lực (incentives)." Tuy nhiên, thiết kế động lực là một trong những bộ môn dễ gây thảm họa nhất vì con người không chỉ phản ứng như chuột trong lồng Skinner với phô mai và điện giật — chúng ta diễn giải ý nghĩa xã hội của phần thưởng và tìm mọi lỗ hổng để tối ưu hóa thước đo thay vì mục tiêu thật.',
    pillars: [
      {
        title: '1. Động lực Ngoại sinh vs. Nội sinh & Hiệu ứng Chèn ép (Crowding Out)',
        mechanism:
          'Richard Titmuss (1970) và Gneezy & Rustichini (2000) chứng minh hai hệ quy chiếu hành vi tách biệt: Chuẩn mực Xã hội (làm vì nghĩa vụ, tự hào, vị tha) và Chuẩn mực Thị trường (làm vì tiền). Khi bạn đưa tiền thưởng nhỏ hoặc tiền phạt nhỏ vào một hoạt động vốn dựa trên chuẩn mực xã hội (hiến máu, đón con đúng giờ), động lực thị trường *lấn át và tiêu diệt* động lực đạo đức — và không thể đảo ngược!',
        concreteExample:
          'Nhờ người bạn giúp dọn nhà miễn phí cuối tuần, họ vui vẻ giúp vì tình bạn; nhưng nếu bạn trả họ 50.000đ, họ sẽ thấy bị xúc phạm vì công sức bị định giá rẻ mạt.',
      },
      {
        title: '2. Định luật Goodhart & Định luật Campbell',
        mechanism:
          'Nhà kinh tế Anh Charles Goodhart (1975) phát biểu: "Mọi quy luật thống kê quan sát được đều có xu hướng sụp đổ ngay khi nó bị dùng để gây áp lực kiểm soát." Nhà tâm lý học Donald Campbell (1979) bổ sung: càng dùng một chỉ số định lượng để quyết định thưởng/phạt xã hội, con người càng tìm cách làm giả hoặc bóp méo quy trình để đạt chỉ số đó.',
        concreteExample:
          'Bệnh viện bị đánh giá KPI theo "tỷ lệ tử vong sau phẫu thuật" sẽ từ chối nhận các ca bệnh nặng nguy kịch để làm đẹp bảng điểm thống kê.',
      },
      {
        title: '3. Vấn đề Người ủy quyền – Người đại diện (Principal–Agent Problem)',
        mechanism:
          'Xảy ra khi người ra quyết định (Đại diện: CEO, môi giới BĐS, bác sĩ, chính trị gia) không chịu toàn bộ hậu quả hoặc không chia sẻ cùng mục tiêu dài hạn với chủ sở hữu (Ủy quyền: cổ đông, người mua nhà, bệnh nhân, cử tri).',
        concreteExample:
          'Theo phân tích của Levitt & Dubner (Freakonomics), môi giới bất động sản thường khuyên khách bán nhà nhanh hơn với giá thấp hơn một chút thay vì chờ thêm vài tuần để tăng 100 triệu, vì hoa hồng chênh lệch cho riêng môi giới quá nhỏ so với công sức chờ.',
      },
      {
        title: '4. Nguyên tắc Thiết kế Động lực Bền vững (Skin in the Game & Đa chỉ số)',
        mechanism:
          'Để chống lại Goodhart và Principal–Agent: (1) Buộc người ra quyết định cùng chịu rủi ro thực tế ("Skin in the Game" — Nassim Taleb, ví dụ kiến trúc sư phải đứng dưới cây cầu mình xây khi thử tải); (2) Dùng cặp chỉ số đối trọng (ví dụ đo cả tốc độ giao hàng LẪN tỷ lệ lỗi trả về); (3) Tách biệt đánh giá định tính độc lập với KPI tự động.',
        concreteExample:
          'Các quỹ đầu tư uy tín buộc người quản lý quỹ phải bỏ phần lớn tài sản cá nhân vào chính quỹ mà họ đầu tư cho khách hàng.',
      },
    ],
    timeline: [
      { year: '1970', figure: 'Richard Titmuss', event: 'Xuất bản The Gift Relationship, cảnh báo trả tiền mua máu có thể làm giảm chất lượng và lượng người hiến máu tự nguyện.' },
      { year: '1975–1979', figure: 'Charles Goodhart & Donald Campbell', event: 'Độc lập phát biểu hai định luật cảnh báo sự tha hóa của hệ thống khi chỉ số trở thành mục tiêu KPI.' },
      { year: '2000', figure: 'Uri Gneezy & Aldo Rustichini', event: 'Công bố thí nghiệm nhà trẻ Haifa ("A Fine is a Price"), chứng minh tiền phạt làm số ca đón trễ tăng gấp đôi.' },
      { year: '2007', figure: 'Leonid Hurwicz, Eric Maskin, Roger Myerson', event: 'Nhận giải Nobel Kinh tế về Lý thuyết Thiết kế Cơ chế (Mechanism Design).' },
    ],
    limitsAndDebates: [
      'Không phải mọi khoản phạt đều phản tác dụng: nếu tiền phạt *cực kỳ nặng* vượt xa giá trị lợi ích thu được, nó vẫn có tác dụng răn đe (vấn đề ở nhà trẻ Haifa là mức phạt ~3 USD quá nhẹ nên biến thành "giá dịch vụ hợp lý").',
      'Tiền thưởng ngoại sinh vẫn hiệu quả cao với các công việc cơ học đơn giản, lặp lại và dễ đo lường chất lượng tuyệt đối.',
    ],
    practicalMastery:
      'Trước khi ban hành bất kỳ quy định thưởng/phạt hoặc KPI nào cho đội nhóm, hãy tự đóng vai một nhân viên ích kỷ thông minh trong 2 phút: "Nếu tôi muốn tối đa hóa phần thưởng của luật này với ít công sức nhất mà không cần làm tốt việc thật, tôi sẽ lách như thế nào?"',
  },
  'how-cults-gain-followers': {
    originContext:
      'Khi nhìn những vụ tự sát tập thể hay lừa đảo tài chính kiểu giáo phái, phản ứng tự nhiên của người ngoài là nghĩ "sao họ ngu thế" hoặc "chắc họ bị tẩy não bằng thuốc mê". Thực tế khoa học tâm lý xã hội từ thập niên 1950 (Leon Festinger, Robert Jay Lifton, Edgar Schein, Steven Hassan) chỉ ra: giáo phái không tuyển người mất trí — họ tuyển những người bình thường, lý tưởng cao vào đúng lúc cô đơn hoặc chuyển giao cuộc sống, rồi siết từng vòng khóa tâm lý tinh vi.',
    pillars: [
      {
        title: '1. Cửa ngõ Tuyển mộ: Thời điểm Chuyển giao & "Love Bombing"',
        mechanism:
          'Hiếm ai gia nhập giáo phái khi cuộc sống ổn định. Nhóm cực đoan chủ động nhắm vào người vừa chuyển thành phố, tân sinh viên, người vừa ly hôn hoặc thất nghiệp — lúc mạng lưới xã hội cũ đứt gãy. Giai đoạn đầu không hề có giáo điều kỳ quặc; thay vào đó là "Love Bombing" (bơm tình yêu thương, sự lắng nghe và tôn vinh cá nhân dồn dập) tạo cảm giác cuối cùng đã tìm thấy "gia đình thật sự".',
        concreteExample:
          'Một nhóm sinh viên mời tân sinh viên xa nhà ăn tối miễn phí mỗi tối, khen ngợi mọi ý kiến của bạn, khiến bạn tự nguyện dành toàn bộ cuối tuần cho nhóm trước khi nhắc tới học thuyết.',
      },
      {
        title: '2. Mô hình BITE của Steven Hassan (4 Trục Kiểm soát Cưỡng ép)',
        mechanism:
          'Nhà tâm lý học Steven Hassan (từng bị cuốn vào giáo phái Moonies thập niên 1970) phân loại 4 trục khóa chặt tín đồ: (B) Behavior — kiểm soát giấc ngủ, ăn uống, lịch trình dày đặc không còn thời gian suy nghĩ; (I) Information — cấm đọc báo ngoài, cô lập thông tin, tạo tin giả về thế giới bên ngoài; (T) Thought — ép dùng ngôn ngữ nội bộ, câu khẩu hiệu dập tắt phản biện ("Thought-terminating cliché"); (E) Emotion — xoay vòng giữa hưng phấn được yêu thương và nỗi sợ/mặc cảm tội lỗi nếu nghi ngờ.',
        concreteExample:
          'Khi thành viên mệt mỏi vì thức khuya họp nhóm (Behavior) và được dạy rằng mọi câu hỏi nghi ngờ đều là "tiếng nói của bản ngã thấp kém" (Thought), khả năng tư duy phản biện bị tê liệt tự nhiên.',
      },
      {
        title: '3. Thí nghiệm "When Prophecy Fails" (Festinger, 1956) & Chi phí Chìm',
        mechanism:
          'Khi Leon Festinger thâm nhập giáo phái UFO của bà Dorothy Martin (tuyên bố lũ lụt hủy diệt thế giới ngày 21/12/1954), các tín đồ đã bỏ việc, bán nhà, cắt quan hệ gia đình. Khi sáng 22/12 không có đĩa bay nào tới, thay vì bỏ đi, nhóm có cam kết cao nhất lại rơi vào Bất hòa nhận thức (Cognitive Dissonance) cực độ: thừa nhận bị lừa đồng nghĩa thừa nhận cuộc đời mình là trò cười. Để tự cứu cái tôi, họ tin rằng "chính đức tin của nhóm đã cứu thế giới" và lao ra đường truyền đạo điên cuồng hơn.',
        concreteExample:
          'Các dự án đa cấp tài chính hoặc coin lừa đảo khi sập giá đợt 1 thường làm người lỡ bỏ tiền nhiều nhất trở thành người bảo vệ dự án hung hãn nhất.',
      },
      {
        title: '4. Thang Leo thang Cam kết & Cắt đứt Đường lùi',
        mechanism:
          'Giáo phái không bao giờ đòi bạn nộp hết tài sản hay tuyệt giao gia đình vào ngày thứ nhất. Họ dùng kỹ thuật "chân trong khung cửa" (Foot-in-the-door): từ bỏ 100k → viết nhật ký thú tội bí mật → cãi nhau với bố mẹ → dọn vào sống chung. Một khi tất cả cầu nối với thế giới cũ đã bị đốt, rời khỏi giáo phái đồng nghĩa rơi vào khoảng trống cô độc hoàn toàn.',
        concreteExample:
          'Bắt thành viên ghi lại lỗi lầm hoặc bí mật đời tư trong buổi "chia sẻ nhóm" tạo ra tài liệu nhạy cảm ngầm ngăn họ dám quay lưng sau này.',
      },
    ],
    timeline: [
      { year: '1956', figure: 'Leon Festinger, Riecken & Schachter', event: 'Xuất bản When Prophecy Fails, đặt nền móng lý thuyết Bất hòa nhận thức qua quan sát giáo phái tận thế.' },
      { year: '1961', figure: 'Robert Jay Lifton', event: 'Xuất bản Thought Reform and the Psychology of Totalism, định nghĩa 8 tiêu chí kiểm soát tư tưởng.' },
      { year: '1988', figure: 'Steven Hassan', event: 'Xuất bản Combating Cult Mind Control, giới thiệu mô hình BITE (Behavior, Information, Thought, Emotion).' },
    ],
    limitsAndDebates: [
      'Giới học giả xã hội học tôn giáo (như Eileen Barker) phản bác thuyết "tẩy não thụ động như robot": phần lớn người tiếp xúc giáo phái vẫn tự rời đi trong vài tuần; chỉ những người có mức độ gắn bó và chi phí chìm cao mới bị giữ lại lâu dài.',
      'Mô hình BITE hữu ích để nhận diện *cơ chế kiểm soát*, nhưng cần cẩn trọng không dán nhãn "giáo phái" bừa bãi cho các nhóm tôn giáo hoặc kỷ luật tự nguyện minh bạch.',
    ],
    practicalMastery:
      'Áp dụng "Bài kiểm tra lối ra": bất kỳ cộng đồng, khóa học hay tổ chức nào coi trọng sự trưởng thành thật sự của bạn sẽ KHÔNG BAO GIỜ cô lập bạn khỏi người thân, KHÔNG BAO GIỜ cấm bạn kiểm tra nguồn tin độc lập, và luôn cho phép bạn rời đi trong tôn trọng.',
  },
  'evolution-of-cooperation': {
    originContext:
      'Nếu chọn lọc tự nhiên của Darwin thưởng cho cá thể ích kỷ biết tranh giành tài nguyên tốt hơn, làm sao lòng vị tha và sự hợp tác lại tiến hóa phổ biến từ tế bào cộng sinh, bầy dơi ma cà rồng chia máu cho nhau đến các hiệp định thương mại quốc tế? Năm 1980–1984, nhà khoa học chính trị Robert Axelrod (cùng nhà sinh học tiến hóa W.D. Hamilton) tìm ra câu trả lời định lượng bằng giải đấu máy tính nổi tiếng nhất lịch sử khoa học xã hội.',
    pillars: [
      {
        title: '1. Chuyển từ Trò chơi 1 Lượt sang Trò chơi Lặp lại (Shadow of the Future)',
        mechanism:
          'Nếu hai người chỉ gặp nhau đúng 1 lần duy nhất rồi không bao giờ gặp lại, phản bội luôn thắng. Nhưng khi xác suất gặp lại nhau đủ cao ("Bóng hình của Tương lai" đủ dài), hành động hôm nay tạo ra lịch sử ảnh hưởng tới phần thưởng ngày mai — mở đường cho sự hợp tác tự phát mà không cần cảnh sát hay tòa án.',
        concreteExample:
          'Tại Chiến hào Thế chiến I, lính Anh và lính Đức đối mặt nhau hàng tháng trời ở cùng một đoạn chiến hào (tương lai lặp lại cao), dẫn tới hệ thống ngừng bắn tự phát "Sống và để người khác sống" bất chấp lệnh cấp trên.',
      },
      {
        title: '2. Bí quyết 4 Phẩm chất của Tit-for-Tat (Anatol Rapoport)',
        mechanism:
          'Đánh bại 62 thuật toán phức tạp từ nhiều giáo sư, Tit-for-Tat thắng giải nhờ 4 đặc điểm hoàn hảo: (1) Tử tế (Nice) — không bao giờ phản bội trước, nhờ đó thu tối đa điểm hợp tác khi gặp nhau; (2) Có tính răn đe (Retaliatory) — trả đũa ngay lập tức nếu bị lừa để kẻ xấu không thể khai thác; (3) Bao dung (Forgiving) — chỉ trừng phạt đúng 1 lần rồi quay lại hợp tác ngay khi đối phương sửa sai; (4) Dễ đoán (Clear) — đối phương hiểu rõ quy tắc chỉ sau 2 lượt.',
        concreteExample:
          'Trong giải đấu Axelrod, những chiến lược "khôn lỏi" cố phản bội sớm tuy thắng tay đôi với vài đối thủ ngây thơ, nhưng lại tự giết chết lẫn nhau và mất cơ hội kiếm điểm dài hạn từ nhóm hợp tác.',
      },
      {
        title: '3. Nghịch lý "Không bao giờ thắng đối đầu trực tiếp nhưng vẫn Vô địch giải"',
        mechanism:
          'Một sự thật toán học gây kinh ngạc của Tit-for-Tat: nó KHÔNG BAO GIỜ đạt điểm cao hơn đối thủ trong bất kỳ cặp đấu tay đôi nào (vì nó không bao giờ đâm sau lưng trước, giỏi nhất là hòa điểm hoặc thua đúng 1 cú đầu tiên!). Vậy tại sao nó vô địch toàn giải? Vì các chiến lược ác độc ăn hiếp được kẻ yếu nhưng lại tự hủy diệt khi đấu với nhau, còn Tit-for-Tat kiếm điểm +3/+3 đều đặn với mọi chiến lược tử tế khác.',
        concreteExample:
          'Trong sự nghiệp, người chơi chính trực hiếm khi "ăn dày hơn" người đối tác ở từng giao dịch lẻ, nhưng tổng mạng lưới hợp tác bền vững suốt 20 năm giúp họ bỏ xa kẻ chuyên lật lọng.',
      },
      {
        title: '4. Độ nhiễu (Noise) & Tit-for-Tat Rộng lượng (Generous TFT)',
        mechanism:
          'Điểm yếu chí mạng của Tit-for-Tat nguyên bản là khi thế giới thực có *sai sót ngẫu nhiên* (hiểu lầm lời nói, giao hàng trễ ngoài ý muốn): hai bên Tit-for-Tat sẽ rơi vào vòng xoáy trả thù C-D / D-C kéo dài mãi mãi. Nghiên cứu của Martin Nowak & Karl Sigmund (1992) chứng minh biến thể **Generous Tit-for-Tat** (thỉnh thoảng tha thứ ~10% lần phản bội) và **Pavlov (Win-Stay, Lose-Shift)** giải quyết triệt để lỗi nhiễu này.',
        concreteExample:
          'Nếu một đối tác lâu năm bỗng giao sai 1 đơn hàng, lập tức cắt hợp đồng là quá cứng nhắc; nhắc nhở rõ ràng kèm một cơ hội sửa sai giúp bảo toàn giá trị hợp tác nhiều năm.',
      },
    ],
    timeline: [
      { year: '1971', figure: 'Robert Trivers', event: 'Công bố lý thuyết "Vị tha Tương hỗ" (Reciprocal Altruism) giải thích hợp tác sinh học giữa các cá thể không cùng huyết thống.' },
      { year: '1981', figure: 'Robert Axelrod & W. D. Hamilton', event: 'Công bố "The Evolution of Cooperation" trên tạp chí Science, chứng minh Tit-for-Tat ổn định tiến hóa (ESS).' },
      { year: '1984', figure: 'Robert Axelrod', event: 'Xuất bản cuốn sách cùng tên, phân tích cả giải đấu 62 thuật toán lẫn hiện tượng ngừng bắn tự phát WWI.' },
      { year: '1992', figure: 'Martin Nowak & Karl Sigmund', event: 'Chứng minh trong môi trường có nhiễu, Generous Tit-for-Tat vượt trội bản gốc.' },
    ],
    limitsAndDebates: [
      'Khi biết chắc đâu là "lượt cuối cùng" (Endgame effect — như sắp nghỉ việc, sắp dọn nhà đi nơi khác), động lực hợp tác suy giảm ngay lập tức trừ khi có yếu tố danh tiếng bên ngoài.',
      'Trong nhóm quá lớn (trên vài trăm người), việc theo dõi lịch sử từng người trở nên quá tốn kém — lúc này xã hội phải chuyển từ tương hỗ trực tiếp sang cơ chế Danh tiếng/Xếp hạng công khai hoặc Pháp luật.',
    ],
    practicalMastery:
      'Muốn xây dựng hợp tác lâu dài trong công việc: (1) Chủ động tử tế ở bước đầu tiên; (2) Thiết lập ranh giới rõ ràng và phản hồi ngay nếu bị lạm dụng; (3) Biết tha thứ khi đối phương thiện chí sửa sai; (4) Luôn kéo dài "Bóng hình của Tương lai" (hẹn gặp lại, làm ăn dài hạn).',
  },
  'economics-of-attention': {
    originContext:
      'Trong suốt lịch sử nhân loại cho tới thế kỷ XX, vấn đề lớn nhất của loài người là *sự khan hiếm thông tin*: sách đắt đỏ, tin tức đi bằng ngựa, thư viện ít ỏi. Năm 1971, nhà kinh tế học đoạt giải Nobel và nhà tiên phong AI Herbert A. Simon nhận ra cuộc cách mạng thông tin sắp đảo lộn hoàn toàn phương trình kinh tế: khi thông tin trở nên thừa mứa gần như miễn phí, nút thắt cổ chai chuyển thẳng vào bộ não hữu hạn của con người.',
    pillars: [
      {
        title: '1. Định luật Khan hiếm Đảo ngược của Herbert Simon (1971)',
        mechanism:
          'Câu nói kinh điển của Simon: *"Sự dồi dào thông tin tạo ra sự nghèo đói về sự chú ý."* Chi phí sản xuất và sao chép 1 triệu bài viết hay video tiến về 0, nhưng mỗi người chỉ có ~16 giờ thức mỗi ngày và băng thông trí nhớ làm việc (Working Memory) khoảng 4–7 mẩu thông tin cùng lúc. Vì vậy, sự chú ý trở thành hàng hóa kinh tế tối thượng.',
        concreteExample:
          'Năm 1900 người ta trả tiền để mua báo lấy thông tin; ngày nay báo chí và mạng xã hội phát nội dung miễn phí để thu gom đôi mắt của bạn bán lại cho nhà quảng cáo.',
      },
      {
        title: '2. Thị trường Hai mặt (Two-Sided Market) & Thời gian Dừng hình',
        mechanism:
          'Các nền tảng số miễn phí hoạt động như "thợ săn chú ý" (Tim Wu, 2016). Sản phẩm thật mà họ bán trên sàn đấu giá mili-giây không phải phần mềm — đó là từng giây **dwell time** (thời gian bạn nán lại màn hình) và dữ liệu hành vi dự đoán khả năng bạn nhấp mua hàng.',
        concreteExample:
          'Chỉ cần thuật toán giữ bạn ở lại app thêm 5 phút/ngày nhân với 2 tỷ người dùng sẽ tạo ra hàng tỷ USD doanh thu quảng cáo tăng thêm mỗi năm.',
      },
      {
        title: '3. Cơ chế Thao túng Sinh học: Phần thưởng Biến thiên & Phẫn nộ Đạo đức',
        mechanism:
          'Để thắng trong cuộc chiến giành sự chú ý, giao diện số khai thác hai điểm yếu tiến hóa: (a) **Lịch trình Phần thưởng Biến thiên** (B.F. Skinner — kéo màn hình làm mới giống gạt cần máy đánh bạc, tiết dopamine nhiều nhất ở sự *không chắc chắn*); (b) **Thiên kiến Tiêu cực & Phẫn nộ** — nội dung gây sợ hãi, giận dữ hoặc chia phe giữ chân người dùng lâu gấp nhiều lần tin tức trung tính (Vosoughi et al., Science 2018).',
        concreteExample:
          'Màu đỏ trên chấm thông báo, tự động phát video kế tiếp (autoplay) và dòng cuộn vô tận (infinite scroll) được thiết kế để triệt tiêu "điểm dừng tự nhiên" (stopping cues) vốn có ở sách giấy.',
      },
      {
        title: '4. Nguyên lý Hệ thống Bảo tồn Sự chú ý (Attention-Conserving Design)',
        mechanism:
          'Trong chính bài báo năm 1971, Simon đề xuất thước đo giá trị cho mọi tổ chức và phần mềm: một bộ phận chỉ đáng tồn tại nếu nó **tiêu hóa/lọc nhiều thông tin hơn lượng thông tin nó tạo ra**. Hệ thống tồi xả thêm email, thông báo và dashboard; hệ thống vĩ đại chắt lọc thành quyết định tinh gọn.',
        concreteExample:
          'Một bản tổng hợp 3 dòng chuẩn xác đáng giá gấp 100 lần một hộp thư đến 200 email chưa đọc.',
      },
    ],
    timeline: [
      { year: '1833', figure: 'Benjamin Day (The New York Sun)', event: 'Ra đời báo "Penny Press" bán giá rẻ dưới chi phí in, lần đầu tiên dùng quảng cáo bù chi phí để mua sự chú ý đại chúng.' },
      { year: '1971', figure: 'Herbert A. Simon', event: 'Công bố "Designing Organizations for an Information-Rich World", khai sinh khái niệm Kinh tế học Sự chú ý.' },
      { year: '2006', figure: 'Aza Raskin', event: 'Phát minh tính năng Cuộn vô tận (Infinite Scroll), loại bỏ điểm dừng nhận thức khi duyệt web.' },
      { year: '2016–2018', figure: 'Tim Wu & MIT (Vosoughi et al.)', event: 'Xuất bản The Attention Merchants (2016) và nghiên cứu trên Science (2018) chứng minh tin giả/kích động lan nhanh hơn tin thật trên mạng xã hội.' },
    ],
    limitsAndDebates: [
      'Không phải mọi mô hình kinh tế số đều thu hoạch chú ý bằng mọi giá: các sản phẩm thu phí thuê bao trực tiếp (subscription như Substack, phần mềm năng suất) có động lực bảo vệ sự tập trung và chất lượng thay vì tối đa hóa thời gian lướt vô thức.',
      'Người dùng không hoàn toàn bất lực: tắt thông báo không khẩn cấp, cài giới hạn thời gian và trả tiền trực tiếp cho thông tin chất lượng giúp thoát khỏi vị thế "sản phẩm bị bán".',
    ],
    practicalMastery:
      'Hãy bảo vệ sự chú ý của bạn như tài khoản ngân hàng: mỗi lần mở điện thoại không chủ đích, tự hỏi: "Ai đang mua giây phút này của tôi, và tôi đổi lại được giá trị gì?"',
  },
  'power-laws': {
    originContext:
      'Khi đo chiều cao, cân nặng hay điểm thi của 10.000 người, đồ thị tạo thành Hình Chuông (Phân phối chuẩn Gaussian): phần lớn tụ quanh mức trung bình và hầu như không có ai cao 10 mét. Nhưng năm 1896, nhà kinh tế Ý Vilfredo Pareto bất ngờ thấy khi đo thu nhập và đất đai, quy luật hình chuông sụp đổ hoàn toàn — 20% dân số nắm 80% đất đai. Các nhà vật lý và khoa học mạng lưới sau đó phát hiện cả động đất, thành phố, lượt xem Internet và tần suất từ ngữ đều tuân theo Quy luật Lũy thừa (Power Law).',
    pillars: [
      {
        title: '1. Phân biệt Hai Thế giới: Mediocristan (Hình chuông) vs. Extremistan (Lũy thừa)',
        mechanism:
          'Theo Nassim Taleb, trong thế giới cộng dồn độc lập (chiều cao, calo tiêu thụ), một ngoại lệ cực lớn không làm thay đổi tổng cộng nhiều. Trong thế giới Quy luật Lũy thừa $P(x) \\propto x^{-\\alpha}$, giá trị **Trung bình (Mean)** trở nên vô nghĩa vì chỉ 1 cá thể ở "chiếc đuôi dài" (như Jeff Bezos trong phòng 100 người, hay trận động đất 9.0 độ) có thể lớn hơn tổng cộng toàn bộ phần còn lại!',
        concreteExample:
          'Nếu 1 người có tài sản gấp 100.000 lần người thường, "tài sản trung bình" của nhóm không cho bạn biết bất kỳ thông tin hữu ích nào về người bình thường (trung vị).',
      },
      {
        title: '2. Cơ chế Sinh ra Lũy thừa: Gắn kết Ưu tiên (Barabási–Albert, 1999)',
        mechanism:
          'Tại sao thế giới lại lệch lạc như vậy? Hai nhà vật lý Albert-László Barabási và Réka Albert chứng minh chỉ cần 2 quy tắc đơn giản trong mạng lưới: (1) Tăng trưởng liên tục (nút mới tham gia); (2) Gắn kết ưu tiên (Preferential Attachment — nút nào vốn đã có nhiều kết nối thì xác suất nhận kết nối mới càng cao). Kết quả tự động sinh ra mạng lưới Phi tỷ lệ (Scale-Free) với vài "siêu nút" (hubs) khổng lồ.',
        concreteExample:
          'Một bài báo được trích dẫn nhiều hiện lên đầu Google Scholar → người viết sau lại đọc và trích dẫn tiếp nó → khoảng cách với bài hạng dưới tăng theo hàm mũ.',
      },
      {
        title: '3. Định luật Zipf trong Ngôn ngữ & Đô thị (1 / r)',
        mechanism:
          'Nhà ngôn ngữ học Harvard George Kingsley Zipf (1935/1949) phát hiện trong mọi ngôn ngữ tự nhiên, nếu xếp hạng từ theo độ phổ biến $r$, tần suất xuất hiện tỷ lệ nghịch với $r$: từ hạng 1 xuất hiện gấp ~2 lần từ hạng 2, gấp ~3 lần từ hạng 3. Điều kỳ lạ là dân số các thành phố lớn trong một quốc gia cũng tuân theo tỷ lệ gần tương tự!',
        concreteExample:
          'Trong bộ tiểu thuyết tiếng Anh đồ sộ, từ "the" chiếm ~7% tổng số từ, "of" chiếm ~3.5%, "and" chiếm ~2.3% — đường thẳng hoàn hảo trên biểu đồ log-log.',
      },
      {
        title: '4. Hàm ý Chiến lược: Đừng Đa dạng hóa Mù quáng trong Thế giới Lũy thừa',
        mechanism:
          'Trong đầu tư mạo hiểm (VC), sáng tác văn hóa, hoặc nghiên cứu đột phá, lợi nhuận không đến từ việc "đạt 10 dự án trung bình khá", mà đến từ **1 cú đánh thắng lớn vượt trội** bù đắp cho 9 lần thất bại. Ngược lại, trong quản trị rủi ro (bảo hiểm, đòn bẩy tài chính), một biến cố đuôi béo âm (Black Swan) có thể xóa sạch 20 năm lãi nhỏ đều đặn.',
        concreteExample:
          'Chỉ riêng 1 bộ phim bom tấn hoặc 1 sản phẩm chủ lực (như iPhone của Apple, Google Search) thường tạo ra phần lớn lợi nhuận của cả tập đoàn.',
      },
    ],
    timeline: [
      { year: '1896', figure: 'Vilfredo Pareto', event: 'Phát hiện phân phối thu nhập tuân theo quy luật lũy thừa (nguyên lý 80/20) trong Cours d’économie politique.' },
      { year: '1935–1949', figure: 'George Kingsley Zipf', event: 'Công bố Định luật Zipf về tần suất từ vựng và quy mô thành phố.' },
      { year: '1999', figure: 'Albert-László Barabási & Réka Albert', event: 'Bài báo trên Science chứng minh cơ chế "Giàu càng giàu thêm" (Preferential Attachment) tạo mạng lưới phi tỷ lệ.' },
      { year: '2005', figure: 'M. E. J. Newman', event: 'Tổng hợp chuẩn toán học nhận diện phân phối Power Law trên biểu đồ log-log qua 12 lĩnh vực tự nhiên & xã hội.' },
    ],
    limitsAndDebates: [
      'Nhiều hiện tượng bị gán nhãn "Power Law" thực chất là phân phối **Log-normal** (nhân của nhiều yếu tố ngẫu nhiên độc lập) — nhìn gần giống nhau nhưng khác về mức độ cực đoan ở đuôi xa (Aaron Clauset et al., 2009).',
      'Khi có rào cản vật lý (sức chứa tối đa của một sân bay, chi phí bảo trì quá lớn), quy luật lũy thừa bị "cắt đuôi" (exponential cutoff).',
    ],
    practicalMastery:
      'Luôn hỏi: "Lĩnh vực tôi đang làm tuân theo Hình chuông (cố gắng tránh sai sót, tối ưu từng bước đều đặn) hay Quy luật Lũy thừa (chấp nhận thử nhiều lần nhỏ để tìm 1 đột phá khổng lồ hoặc né 1 thảm họa diệt vong)?"',
  },
  'why-civilizations-collapse': {
    originContext:
      'Hình ảnh kinh điển về sụp đổ văn minh (Đế chế La Mã, Maya cổ điển, Đảo Phục Sinh, văn minh Mycenae thời Đồ Đồng) thường bị kể như một câu chuyện đạo đức ("vì ăn chơi trụy lạc") hoặc tai họa bất ngờ ("một trận hạn hán"). Hai công trình lớn nhất thời hiện đại — nhà nhân học Joseph Tainter (1988) và nhà địa lý sinh vật Jared Diamond (2005) — giải mã sụp đổ như một hiện tượng kinh tế–sinh thái học có quy luật.',
    pillars: [
      {
        title: '1. Lý thuyết Tainter (1988): Lợi suất Biên Giảm dần của Sự Phức tạp',
        mechanism:
          'Theo Joseph Tainter, mọi nền văn minh là một tổ chức giải quyết vấn đề. Khi dân số tăng hoặc thiếu tài nguyên, nhà nước giải quyết bằng cách tăng **độ phức tạp** (thêm tầng quan liêu, quân đội thường trực, hệ thống tưới tiêu, thuế má). Ban đầu độ phức tạp mang lại lợi ích khổng lồ; nhưng dần dần chi phí năng lượng để nuôi bộ máy cồng kềnh tăng nhanh hơn lợi ích thu về — đến khi lợi suất biên chạm 0 hoặc âm.',
        concreteExample:
          'Đế chế La Mã ban đầu sinh lời cực lớn nhờ chinh phục các vương quốc giàu có Địa Trung Hải; nhưng khi biên giới rộng tới Đức và Scotland nghèo nàn, chi phí nuôi quân đội bảo vệ biên giới vượt xa thuế thu được.',
      },
      {
        title: '2. Sụp đổ là Sự Đơn giản hóa Hợp lý, Không hẳn là Tận thế',
        mechanism:
          'Đóng góp độc đáo của Tainter: khi trung ương đánh thuế quá nặng mà không còn đủ khả năng bảo vệ địa phương trước giặc giã hay nạn đói, các vùng địa phương nhận ra **tự tách ra sống theo quy mô làng xã đơn giản thì rẻ hơn và an toàn hơn**. Sụp đổ chính là quá trình hệ thống xả bỏ nhanh chóng các tầng phức tạp đắt đỏ.',
        concreteExample:
          'Sau khi Tây La Mã sụp đổ thế kỷ V, dân số nhiều vùng không chết sạch ngay mà phân tán về các trang viên phong kiến nhỏ tự cung tự cấp.',
      },
      {
        title: '3. Khung 5 Yếu tố của Jared Diamond (2005)',
        mechanism:
          'Trong *Collapse*, Diamond đối chiếu các xã hội thất bại (Norse Greenland, Đảo Phục Sinh, Maya) với các xã hội vượt qua khủng hoảng (Nhật thời Tokugawa) qua 5 biến số: (1) Hủy hoại môi trường ngoài ý muốn (phá rừng, xói mòn đất); (2) Biến đổi khí hậu; (3) Hàng xóm thù địch; (4) Mất đối tác thương mại thân thiện; (5) Phản ứng chính trị/văn hóa của tầng lớp tinh hoa.',
        concreteExample:
          'Người Viking ở Greenland chết đói một phần vì coi cá là món ăn hạ đẳng và giữ nguyên lối sống chăn bò/xây nhà thờ châu Âu ngay giữa Tiểu Băng Hà trong khi người Inuit bản địa sống khỏe bằng săn hải cẩu.',
      },
      {
        title: '4. Sụp đổ Thời Đồ Đồng (1177 TCN) & Tính Mong manh Kết nối Mạng',
        mechanism:
          'Như Eric Cline nghiên cứu về sự sụp đổ đồng loạt của văn minh Hittite, Mycenae, Ugarit quanh năm 1177 TCN: các nền văn minh kết nối sâu về thương mại (thiếc + đồng để đúc đồng thau) dễ gặp **sụp đổ hệ thống dây chuyền** khi hạn hán, nổi dậy nội bộ và hải tặc (Sea Peoples) đánh sập các mắt xích cùng lúc.',
        concreteExample:
          'Chuỗi cung ứng toàn cầu hóa hiện đại giúp hiệu suất tăng vọt nhưng cũng dễ tổn thương dây chuyền nếu đứt một điểm nghẽn năng lượng hoặc chip bán dẫn.',
      },
    ],
    timeline: [
      { year: '~1177 TCN', figure: 'Sụp đổ cuối Thời Đồ Đồng', event: 'Hàng loạt đế chế lớn Địa Trung Hải (Hittite, Mycenae) sụp đổ đồng loạt chỉ trong vài thập kỷ.' },
      { year: '476 CN', figure: 'Tây La Mã', event: 'Sự giải thể quyền lực trung ương Tây Âu sau nhiều thế kỷ khủng hoảng tiền tệ (phá giá đồng Denarius) và áp lực biên giới.' },
      { year: '1988', figure: 'Joseph A. Tainter', event: 'Xuất bản The Collapse of Complex Societies, đưa lý thuyết Kinh tế học Độ phức tạp thành trụ cột ngành khảo cổ–nhân học.' },
      { year: '2005', figure: 'Jared Diamond', event: 'Xuất bản Collapse: How Societies Choose to Fail or Succeed với khung chẩn đoán 5 yếu tố sinh thái–chính trị.' },
    ],
    limitsAndDebates: [
      'Nhiều nhà khảo cổ hiện đại (như Patricia McAnany & Norman Yoffee trong *Questioning Collapse*, 2009) chỉ trích Diamond thổi phồng yếu tố "tự hủy sinh thái" (ecocide) ở Đảo Phục Sinh (Rapa Nui), cho rằng bệnh dịch và buôn nô lệ từ châu Âu mới là đòn chí mạng.',
      'Thế giới hiện đại khác cổ đại ở khả năng chuyển đổi nguồn năng lượng mới (tái tạo, hạt nhân) và tri thức khoa học tích lũy giúp trì hoãn hoặc vượt qua giới hạn lợi suất giảm dần.',
    ],
    practicalMastery:
      'Dùng lăng kính Tainter để soi cả một quốc gia lẫn một công ty phần mềm: khi thấy 80% nguồn lực chỉ dùng để duy trì quy trình nội bộ, họp hành và sửa nợ cũ thay vì giải quyết vấn đề mới, hệ thống đang tiến gần điểm gãy phức tạp.',
  },
  'how-memory-rewrites-itself': {
    originContext:
      'Tới tận giữa thế kỷ XX, công chúng và tòa án vẫn tin trí nhớ giống như một thư viện băng ghi hình: sự kiện được ghi lại, cất vào kho, và khi cần thì phát lại nguyên vẹn (chỉ bị mờ dần theo thời gian). Từ công trình tiên phong của Frederic Bartlett (1932) đến các thí nghiệm tâm lý nhận thức của Elizabeth Loftus (1974) và sinh học thần kinh về "tái củng cố" (reconsolidation — Karim Nader, 2000), khoa học chứng minh mỗi lần nhớ lại là một lần *tái viết lại ký ức*.',
    pillars: [
      {
        title: '1. Ký ức là Quá trình Tái kiến tạo (Reconstructive), Không phải Phát lại',
        mechanism:
          'Bộ não không lưu trữ một bức ảnh đầy đủ từng pixel; nó chỉ lưu vài mảnh khung xương (gist) và chi tiết nổi bật. Mỗi khi bạn hồi tưởng, vỏ não ghép những mảnh đó lại và dùng **tri thức hiện tại + kỳ vọng văn hóa + câu hỏi gợi ý** để tự động điền vào chỗ trống một cách mượt mà đến mức bạn không hề nhận ra mình đang vá lỗi.',
        concreteExample:
          'Frederic Bartlett (1932) cho sinh viên Anh đọc truyện dân gian Bắc Mỹ "Cuộc chiến của những hồn ma": qua nhiều lần kể lại, các chi tiết siêu nhiên lạ lẫm tự động biến đổi thành ngôn ngữ và logic quen thuộc của người Anh.',
      },
      {
        title: '2. Hiệu ứng Thông tin Sai lệch (Misinformation Effect — Loftus & Palmer, 1974)',
        mechanism:
          'Thông tin mới xuất hiện *sau* sự kiện có thể xâm nhập và chỉnh sửa tệp ký ức gốc. Khi Loftus thay động từ "va chạm nhẹ" bằng "tông nát" (smashed), người tham gia không chỉ ước lượng tốc độ cao hơn (40.5 mph vs 31.8 mph) mà một tuần sau 32% còn thề rằng họ thấy mảnh kính vỡ không hề có trong đoạn phim gốc.',
        concreteExample:
          'Nếu hai nhân chứng ngồi thảo luận với nhau trước khi lấy lời khai cảnh sát, ký ức của người này sẽ lây nhiễm sang ký ức của người kia (Memory Conformity).',
      },
      {
        title: '3. Cơ chế Sinh học Thần kinh: Tái củng cố (Memory Reconsolidation)',
        mechanism:
          'Năm 2000, nhà thần kinh học Karim Nader phát hiện một cơ chế gây sốc ở mức độ synapse: một ký ức dài hạn vốn ổn định khi được *kích hoạt nhớ lại* sẽ chuyển sang trạng thái **mềm dẻo bất ổn (labile)** trong vài giờ — cần tổng hợp protein mới để lưu lại lần nữa. Chính cửa sổ này cho phép cảm xúc hiện tại hoặc thông tin mới ghi đè lên ký ức gốc.',
        concreteExample:
          'Đây là cơ sở cho các liệu pháp tâm lý hiện đại điều trị sang chấn (PTSD): kích hoạt ký ức đau thương trong môi trường an toàn để "ghi đè" cảm giác an toàn vào trước khi nó khóa lại.',
      },
      {
        title: '4. Độ tự tin KHÔNG tương quan với Độ chính xác (Flashbulb Memories)',
        mechanism:
          'Nghiên cứu về sự kiện 11/9 (Talarico & Rubin, 2003) phỏng vấn sinh viên ngày 12/9/2001 và hỏi lại sau 1 năm và 3 năm: chi tiết thực tế sai lệch tới ~40%, nhưng mức độ *tự tin* của người kể lại gần như giữ nguyên 100%. Ký ức càng giàu cảm xúc càng tạo ảo giác chân thật tuyệt đối.',
        concreteExample:
          'Hơn 70% các vụ án oan ở Mỹ được giải oan nhờ ADN (Innocence Project) có nguyên nhân đầu bảng từ nhận diện sai của nhân chứng hoàn toàn trung thực và cực kỳ tự tin.',
      },
    ],
    timeline: [
      { year: '1932', figure: 'Frederic Bartlett', event: 'Xuất bản Remembering, đưa ra khái niệm Schema (lược đồ) trong tái kiến tạo ký ức.' },
      { year: '1974', figure: 'Elizabeth Loftus & John Palmer', event: 'Thí nghiệm tai nạn xe hơi chứng minh ngôn ngữ câu hỏi làm thay đổi ký ức thực.' },
      { year: '1995', figure: 'Loftus & Pickrell', event: 'Thí nghiệm "Lạc trong trung tâm thương mại" cấy ghép thành công ký ức giả hoàn toàn thời thơ ấu cho ~25% người tham gia.' },
      { year: '2000', figure: 'Karim Nader, Glenn Schafe & Joseph LeDoux', event: 'Chứng minh cơ chế sinh học phân tử Memory Reconsolidation trên tạp chí Nature.' },
    ],
    limitsAndDebates: [
      'Trong các vụ kiện tranh cãi thập niên 1990 ("Memory Wars"), giới tâm lý học thực nghiệm và nhà trị liệu lâm sàng tranh cãi gay gắt về ranh giới giữa ký ức bị kìm nén thật sự và ký ức giả do nhà trị liệu vô tình gợi ý.',
      'Ký ức cốt lõi về mặt ngữ nghĩa (ví dụ: hôm đó có tai nạn xảy ra hay không) vẫn khá bền vững; phần dễ bị viết đè nhất là các chi tiết ngoại vi (màu áo, tốc độ, thứ tự thời gian, câu chữ chính xác).',
    ],
    practicalMastery:
      'Ghi chép ngay lập tức các sự kiện, thỏa thuận hoặc quyết định quan trọng bằng văn bản thời gian thực — đừng bao giờ tin tuyệt đối vào "trí nhớ rõ mồn một" của chính bạn sau 6 tháng.',
  },
  'psychology-of-crowds': {
    originContext:
      'Tại sao một bác sĩ, kỹ sư hay giáo viên điềm đạm khi ở một mình lại có thể hò hét, đập phá hoặc hùa theo một nhận định sai lè khi đứng trong đám đông? Cuối thế kỷ XIX, Gustave Le Bon (1895) mở đầu bằng khái niệm "lây lan cảm xúc". Nửa thế kỷ sau, Solomon Asch (1951) đo lường sức ép đồng thuận trong phòng thí nghiệm, và Mark Granovetter (1978) giải mã bằng toán học cách một đám đông bình thường bùng phát thành hiệu ứng domino.',
    pillars: [
      {
        title: '1. Chuẩn mực Nhóm vs. Thông tin: Thí nghiệm Solomon Asch (1951)',
        mechanism:
          'Khi nhóm diễn viên đồng thanh chọn sai độ dài đoạn thẳng rõ rành rành trước mắt, **36.8% số lượt trả lời** của thí sinh thật đã khuất phục theo cái sai của đám đông (và 75% khuất phục ít nhất 1 lần). Khi phỏng vấn sau đó, phần lớn thí sinh thừa nhận họ *biết rõ đám đông sai* nhưng sợ bị cô lập và cười nhạo (Normative Social Influence). Nhưng chỉ cần có **1 đồng minh duy nhất** nói đúng, tỷ lệ hùa sai sụt xuống ~5.5%.',
        concreteExample:
          'Trong cuộc họp công ty, nếu 5 người đầu tiên đều khen một ý tưởng tồi của sếp, người thứ 6 gần như bị khóa miệng — trừ phi có ít nhất một người dám phản biện lịch sự mở đường.',
      },
      {
        title: '2. Mô hình Ngưỡng Bầy đàn (Threshold Models — Mark Granovetter, 1978)',
        mechanism:
          'Granovetter bác bỏ giả định rằng muốn có bạo loạn thì đám đông phải toàn kẻ hung hãn. Mỗi cá nhân có một **ngưỡng tham gia** riêng (cần bao nhiêu người làm trước thì mình mới dám làm theo). Một nhóm có phân bố ngưỡng [0, 1, 2, 3, 4...] sẽ kích hoạt chuỗi domino lên 100% người tham gia; nhưng chỉ cần đổi người có ngưỡng "1" thành ngưỡng "2" ([0, 2, 2, 3...]), chuỗi domino tắt ngấm ngay ở bước đầu tiên!',
        concreteExample:
          'Hai đám đông biểu tình hoặc hai thị trường chứng khoán có tâm lý trung bình giống hệt nhau nhưng cho kết cục trái ngược hoàn toàn chỉ vì thiếu hoặc thừa vài người tiên phong ở ngưỡng thấp.',
      },
      {
        title: '3. Phi cá nhân hóa (Deindividuation) & Khuếch tán Trách nhiệm',
        mechanism:
          'Khi hòa vào đám đông lớn (hoặc ẩn danh trên Internet), cảm giác tự kiểm soát cá nhân (self-awareness) giảm mạnh và trách nhiệm đạo đức bị chia nhỏ cho hàng nghìn người. Kết quả là ngưỡng hành vi cực đoan giảm xuống thấp hơn hẳn bình thường (Zimbardo, 1969; Diener, 1980).',
        concreteExample:
          'Cùng một người ngoài đời rất lịch sự với nhân viên phục vụ, nhưng khi đứng sau tài khoản ẩn danh trong một đám đông mạng đang tấn công ai đó, họ có thể viết những lời tàn nhẫn không ngờ.',
      },
      {
        title: '4. Trí tuệ Đám đông (Surowiecki, 2004) vs. Điên rồ Đám đông: Điều kiện Phân ranh',
        mechanism:
          'Khi nào đám đông cực kỳ thông minh (dự đoán cân nặng con bò, thị trường dự báo) và khi nào đám đông ngu xuẩn (bong bóng, bạo loạn)? James Surowiecki chỉ ra 4 điều kiện bắt buộc để có "Trí tuệ đám đông": (1) Đa dạng ý kiến; (2) **Độc lập suy nghĩ** (không nhìn bài nhau trước khi phán đoán); (3) Phi tập trung; (4) Có cơ chế tổng hợp (bình quân/thị trường). Ngay khi mọi người bắt đầu *nhìn nhau* (mất tính độc lập), trí tuệ đám đông lập tức biến thành tâm lý bầy đàn!',
        concreteExample:
          'Muốn lấy ý kiến nhóm hiệu quả trong công ty, luôn bắt buộc mọi người **viết riêng ý kiến ra giấy trước** rồi mới công bố cùng lúc, thay vì để người to mồm nói trước dẫn dắt cả phòng.',
      },
    ],
    timeline: [
      { year: '1895', figure: 'Gustave Le Bon', event: 'Xuất bản The Crowd: A Study of the Popular Mind, mô tả sự lây lan cảm xúc và mất lý trí cá nhân trong đám đông.' },
      { year: '1951', figure: 'Solomon Asch', event: 'Thí nghiệm so đoạn thẳng tại Swarthmore chứng minh sức ép đồng thuận nhóm và sức mạnh giải phóng của 1 đồng minh.' },
      { year: '1978', figure: 'Mark Granovetter', event: 'Công bố "Threshold Models of Collective Behavior" trên American Journal of Sociology.' },
      { year: '2004', figure: 'James Surowiecki', event: 'Hệ thống hóa 4 điều kiện biến đám đông từ điên rồ thành Trí tuệ Đám đông (Wisdom of Crowds).' },
    ],
    limitsAndDebates: [
      'Trường phái hiện đại (như Stephen Reicher — Social Identity Model of Crowd Behavior) phản bác quan điểm coi đám đông luôn "vô thức và man rợ" của Le Bon: thực chất đám đông hành động có mục tiêu và ranh giới đạo đức dựa trên **bản sắc xã hội chung** (ví dụ đám đông cứu nạn hoặc biểu tình ôn hòa).',
    ],
    practicalMastery:
      'Trong mọi cuộc họp hoặc trước một trào lưu đầu tư nóng: (1) Tự ghi nhận định độc lập của mình *trước* khi đọc bình luận của người khác; (2) Nếu thấy tập thể đang đồng thuận 100% một cách nguy hiểm, hãy làm "người đồng minh thứ nhất" đặt một câu hỏi phản biện điềm tĩnh.',
  },
};
