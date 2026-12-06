import React, { useState } from 'react';

// 35. How Myths Survive (Cultural Transmission Filter)
export const MythsLab: React.FC = () => {
  const [storyType, setStoryType] = useState<'dry' | 'mci' | 'complex'>('mci');
  const [gens, setGens] = useState(12);

  const survivalRate =
    storyType === 'dry'
      ? Math.max(2, Math.round(100 * Math.exp(-gens * 0.25)))
      : storyType === 'mci'
      ? Math.max(35, Math.round(100 * Math.exp(-gens * 0.05)))
      : Math.max(5, Math.round(100 * Math.exp(-gens * 0.18)));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['dry', 'Số liệu khô khan (Đo đạc thuần)'],
            ['mci', 'Thần thoại MCI (Phản trực giác tối thiểu — Boyer)'],
            ['complex', 'Sử thi rối rắm 200 chi tiết'],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setStoryType(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              storyType === k ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Số thế hệ truyền miệng (×25 năm/thế hệ = {gens * 25} năm)</span>
          <span>{gens} thế hệ</span>
        </div>
        <input type="range" min={1} max={30} value={gens} onChange={(e) => setGens(Number(e.target.value))} className="w-full" />
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="flex justify-between text-xs mb-1">
          <span>Độ toàn vẹn thông điệp cốt lõi còn sót lại</span>
          <strong className="font-mono text-emerald-600">{survivalRate}%</strong>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${survivalRate}%` }} />
        </div>
      </div>
    </div>
  );
};

// 36. History of Your Own Family (2^n Paradox & Pedigree Collapse)
export const FamilyHistoryLab: React.FC = () => {
  const [gen, setGen] = useState(12);
  const theoreticalSlots = Math.pow(2, gen);
  const yearsAgo = gen * 30;
  const approxWorldPop = Math.max(5_000_000, Math.round(8_000_000_000 * Math.exp(-yearsAgo / 450)));
  const collapse = theoreticalSlots > approxWorldPop;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Lùi về quá khứ: Thế hệ thứ {gen} (~{yearsAgo.toLocaleString()} năm trước)</span>
          <span>2^{gen}</span>
        </div>
        <input type="range" min={1} max={35} value={gen} onChange={(e) => setGen(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Số vị trí tổ tiên lý thuyết (2^n)</div>
          <div className="text-xl font-mono font-bold text-blue-600">{theoreticalSlots.toLocaleString()}</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-slate-500">Dân số Trái Đất ước tính lúc đó</div>
          <div className="text-xl font-mono font-bold text-amber-600">~{approxWorldPop.toLocaleString()}</div>
        </div>
      </div>
      <div className={`p-3 rounded-xl text-xs ${collapse ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300' : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'}`}>
        {collapse
          ? '⚠️ SỤP ĐỔ PHẢ HỆ (Pedigree Collapse): Số vị trí lý thuyết vượt quá toàn bộ nhân loại sống thời đó! Hàng triệu nhánh tổ tiên bắt buộc phải trùng lặp lên cùng những con người chung (MRCA — Chang 1999).'
          : 'Phả hệ đang mở rộng theo cấp số nhân. Kéo vượt quá ~28 thế hệ để thấy nghịch lý trùng lặp toàn cầu!'}
      </div>
    </div>
  );
};

// 37. Fermi Paradox (Live Drake Equation + Great Filter)
export const FermiLab: React.FC = () => {
  const [rStar, setRStar] = useState(2);
  const [fp, setFp] = useState(0.9);
  const [ne, setNe] = useState(0.4);
  const [fl, setFl] = useState(0.5);
  const [fi, setFi] = useState(0.1);
  const [fc, setFc] = useState(0.2);
  const [L, setL] = useState(10000);

  const N = rStar * fp * ne * fl * fi * fc * L;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[11px] font-mono">
        <div>
          <label className="flex justify-between"><span>R* (Sao mới/năm)</span><span>{rStar}</span></label>
          <input type="range" min={1} max={10} step={0.5} value={rStar} onChange={(e) => setRStar(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>f_p (Có hành tinh)</span><span>{fp}</span></label>
          <input type="range" min={0.1} max={1} step={0.1} value={fp} onChange={(e) => setFp(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>n_e (Vùng ở được)</span><span>{ne}</span></label>
          <input type="range" min={0.1} max={2} step={0.1} value={ne} onChange={(e) => setNe(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>f_l (Nảy sinh sự sống)</span><span>{fl}</span></label>
          <input type="range" min={0.01} max={1} step={0.05} value={fl} onChange={(e) => setFl(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>f_i (Tiến hóa trí tuệ)</span><span>{fi}</span></label>
          <input type="range" min={0.01} max={1} step={0.05} value={fi} onChange={(e) => setFi(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>f_c (Phát sóng radio)</span><span>{fc}</span></label>
          <input type="range" min={0.05} max={1} step={0.05} value={fc} onChange={(e) => setFc(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>L (Tuổi thọ phát sóng)</span><span>{L}y</span></label>
          <input type="range" min={100} max={100000} step={500} value={L} onChange={(e) => setL(Number(e.target.value))} className="w-full" />
        </div>
      </div>
      <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 text-white">
        <div>
          <div className="text-xs text-slate-400">Số nền văn minh đang phát tín hiệu trong Ngân Hà (N)</div>
          <div className="text-3xl font-mono font-bold text-amber-400">{N < 1 ? N.toFixed(3) : Math.round(N).toLocaleString()}</div>
        </div>
        <div className="text-xs text-right max-w-xs text-slate-300">
          {N < 1
            ? 'Đại Bộ lọc ở phía sau (sự sống/trí tuệ cực hiếm) → Chúng ta có thể cô đơn trong Ngân Hà.'
            : 'Vũ trụ lẽ ra rất ồn ào! Nếu không thấy ai, có thể Đại Bộ lọc (tự hủy) nằm ngay phía trước (L nhỏ).'}
        </div>
      </div>
    </div>
  );
};

// 38. History of Espionage (Caesar Cipher + Al-Kindi Frequency Lab)
export const EspionageLab: React.FC = () => {
  const [text, setText] = useState('BLETCHLEY PARK ENIGMA');
  const [shift, setShift] = useState(3);

  const encrypted = text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + shift) % 26) + 65);
      }
      return ch;
    })
    .join('');

  // Count top letters
  const counts: Record<string, number> = {};
  for (const ch of encrypted) {
    if (ch >= 'A' && ch <= 'Z') counts[ch] = (counts[ch] || 0) + 1;
  }
  const topLetters = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
          placeholder="Nhập mật thư..."
        />
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono">
          <span>Dịch +{shift}:</span>
          <input type="range" min={1} max={25} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="w-full" />
        </div>
      </div>
      <div className="p-3 rounded-xl bg-slate-950 text-emerald-400 font-mono text-sm tracking-wider break-all">
        {encrypted || '...'}
      </div>
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="text-xs font-semibold mb-2">Phân tích Tần suất Al-Kindi (Thế kỷ IX): Ký tự xuất hiện nhiều nhất dễ là chữ E/A/T</div>
        <div className="flex gap-2 flex-wrap">
          {topLetters.map(([l, c]) => (
            <span key={l} className="px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 font-mono text-xs font-bold">
              {l}: {c} lần
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// 39. The Silk Road (Interactive Oasis Nodes)
export const SilkRoadLab: React.FC = () => {
  const nodes = [
    { city: 'Trường An (Tây An)', region: 'Trung Hoa', out: 'Lụa, Sứ, Giấy, Trà, Thuốc súng', in: 'Ngựa Fergana, Nho, Phật giáo, Nhạc cụ' },
    { city: 'Đôn Hoàng (Mạc Cao)', region: 'Hành lang Hà Tây', out: 'Dịch kinh Phật sang Hán văn', in: 'Trạm thuế & Caravanserai trước sa mạc Taklamakan' },
    { city: 'Samarkand', region: 'Trung Á (Sogdia)', out: 'Thủ công mỹ nghệ, Giấy Samarkand', in: 'Ngôn ngữ thương mại chung của người Sogdia' },
    { city: 'Baghdad', region: 'Trung Đông (Abbasid)', out: 'Ngôi nhà Trí tuệ (Số học, Thiên văn)', in: 'Công nghệ làm giấy từ Trung Hoa (sau trận Talas 751)' },
    { city: 'Venice', region: 'Địa Trung Hải', out: 'Thủy tinh Murano, Bạc', in: 'Gia vị, Lụa, Cà phê và... Dịch hạch 1347' },
  ];
  const [idx, setIdx] = useState(2);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {nodes.map((n, i) => (
          <button
            key={n.city}
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              idx === i ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {i + 1}. {n.city}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        <div className="text-xs font-mono text-slate-500">Khu vực: {nodes[idx].region}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40">
            <strong>Xuất đi:</strong> {nodes[idx].out}
          </div>
          <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40">
            <strong>Tiếp nhận:</strong> {nodes[idx].in}
          </div>
        </div>
      </div>
    </div>
  );
};

// 40. Famous Art Forgeries (Forensics Scanner)
export const ArtForgeryLab: React.FC = () => {
  const [tool, setTool] = useState<'eye' | 'xrf' | 'isotope'>('xrf');
  const results = {
    eye: {
      title: 'Kiểm tra bằng Mắt thường & Thẩm mỹ học',
      verdict: 'KHÔNG PHÁT HIỆN LỖI (Giống hệt phong cách 1914)',
      color: 'text-emerald-600',
      detail: 'Nét cọ, chữ ký và khung gỗ đều dùng khung cũ thế kỷ 20. Giới đấu giá từng bán bức này giá €2.8 triệu!',
    },
    xrf: {
      title: 'Phổ kế Huỳnh quang Tia X (XRF — Vụ án Beltracchi)',
      verdict: 'PHÁT HIỆN ANACHRONISM: TITANIUM WHITE (1916)!',
      color: 'text-rose-600',
      detail: 'Bức tranh đề năm 1914 nhưng lớp sơn trắng chứa Titanium Dioxide — chất chỉ được sản xuất thương mại từ năm 1916. Kết luận: GIẢ MẠO!',
    },
    isotope: {
      title: 'Phân tích Đồng vị Phóng xạ (Lead-210 / Cs-137)',
      verdict: 'DẤU VÂN TAY HẠT NHÂN SAU NĂM 1945',
      color: 'text-rose-600',
      detail: 'Dầu lanh chứa đồng vị Cesium-137 phát tán từ các vụ thử hạt nhân sau 1945 — không thể có mặt trong tranh vẽ trước Thế chiến II.',
    },
  }[tool];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['eye', '1. Mắt chuyên gia'],
            ['xrf', '2. Quét tia XRF (Bột màu)'],
            ['isotope', '3. Đo Đồng vị Hạt nhân'],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTool(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tool === k ? 'bg-slate-900 text-white dark:bg-amber-600' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-1.5">
        <div className="text-xs text-slate-500">{results.title}</div>
        <div className={`text-sm font-mono font-bold ${results.color}`}>{results.verdict}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{results.detail}</p>
      </div>
    </div>
  );
};

// 41. Origins of Surnames
export const SurnamesLab: React.FC = () => {
  const examples = [
    { name: 'Smith / Schmidt / Herrera', cat: 'Nghề nghiệp (Occupational)', origin: 'Thợ rèn kim loại — nghề thiết yếu có ở mọi ngôi làng Trung cổ.' },
    { name: 'Johnson / MacDonald / O’Brien', cat: 'Phụ hệ (Patronymic)', origin: 'Con trai của John (-son), con của Donald (Mac-), cháu của Brien (O’-).' },
    { name: 'Hill / Woods / Da Vinci', cat: 'Địa danh (Topographic)', origin: 'Chỉ nơi sinh sống ("Leonardo từ thị trấn Vinci").' },
    { name: 'Armstrong / White / Nguyễn (đổi họ)', cat: 'Biệt danh & Triều đại', origin: 'Đặc điểm cơ thể hoặc đổi theo họ triều đại/quốc tính (James C. Scott 1998).' },
  ];
  const [idx, setIdx] = useState(0);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {examples.map((ex, i) => (
          <button
            key={ex.name}
            onClick={() => setIdx(i)}
            className={`p-2.5 rounded-lg text-left text-xs font-semibold cursor-pointer border ${
              idx === i ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
            }`}
          >
            {ex.name}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="text-xs font-bold text-blue-600">{examples[idx].cat}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{examples[idx].origin}</p>
      </div>
    </div>
  );
};

// 42. History of Timekeeping (Harrison H4 Longitude Calculator)
export const TimekeepingLab: React.FC = () => {
  const [shipClockHour, setShipClockHour] = useState(15); // Greenwich time when local noon is 12:00
  const diffHours = shipClockHour - 12;
  const longitude = Math.abs(diffHours) * 15;
  const hemi = diffHours > 0 ? 'Kinh Tây (W)' : diffHours < 0 ? 'Kinh Đông (E)' : 'Kinh tuyến gốc Greenwich (0°)';

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-300">
        <strong>Máy tính Kinh độ John Harrison H4 (1759):</strong> Mặt trời trên tàu đang đúng <strong>12:00 trưa</strong>. Hãy chỉnh giờ mà chiếc đồng hồ H4 mang từ London (Greenwich) đang chỉ:
      </p>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Giờ Greenwich trên đồng hồ H4</span>
          <strong>{shipClockHour}:00</strong>
        </div>
        <input type="range" min={6} max={18} step={1} value={shipClockHour} onChange={(e) => setShipClockHour(Number(e.target.value))} className="w-full" />
      </div>
      <div className="p-4 rounded-xl bg-slate-950 text-white flex justify-between items-center">
        <div>
          <div className="text-xs text-slate-400">Vị trí Kinh độ của Con tàu</div>
          <div className="text-2xl font-mono font-bold text-amber-400">
            {longitude}° {hemi}
          </div>
        </div>
        <div className="text-xs text-slate-300 text-right">
          1 giờ lệch = 15° kinh độ<br />
          Sai số H4 (1761): chỉ 5.1s sau 81 ngày!
        </div>
      </div>
    </div>
  );
};

// 43. Stoicism Beyond Instagram
export const StoicismLab: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const items = [
    {
      event: 'Bị kẹt xe 45 phút trước giờ họp quan trọng',
      inControl: 'Thái độ bình tĩnh, nhắn tin báo trước cho đối tác, tận dụng thời gian nghe tài liệu.',
      outControl: 'Lưu lượng xe phía trước, đèn đỏ, sự phán xét của người khác.',
      instaMyth: '"Người Khắc kỷ không bao giờ thấy khó chịu, cứ nghiến răng làm việc tiếp!"',
      realStoic: 'Epictetus (Enchiridion 1): Nhận diện cơn bực tức ban đầu (propatheia) là tự nhiên, rồi chọn không đồng thuận với nó.',
    },
    {
      event: 'Dự án tâm huyết bị thị trường từ chối',
      inControl: 'Chất lượng chuẩn bị, đạo đức nghề nghiệp, rút kinh nghiệm cho lần sau.',
      outControl: 'Quyết định mua của khách hàng, thuật toán, suy thoái kinh tế.',
      instaMyth: '"Đừng quan tâm bất kỳ ai, lạnh lùng cô độc làm lại!"',
      realStoic: 'Marcus Aurelius (Meditations): "Điều gì tốt cho bầy ong thì tốt cho con ong" — tiếp tục cống hiến cho cộng đồng.',
    },
  ];
  const cur = items[selected];

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              selected === i ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            Tình huống #{i + 1}
          </button>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">{cur.event}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <strong className="text-emerald-700 dark:text-emerald-300">TRONG tầm kiểm soát (Epictetus):</strong>
          <p className="mt-1">{cur.inControl}</p>
        </div>
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
          <strong className="text-rose-700 dark:text-rose-300">NGOÀI tầm kiểm soát:</strong>
          <p className="mt-1">{cur.outControl}</p>
        </div>
        <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700">
          <strong className="text-slate-500">Instagram “Broicism”:</strong>
          <p className="mt-1 italic">{cur.instaMyth}</p>
        </div>
        <div className="p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30">
          <strong className="text-amber-700 dark:text-amber-400">Văn bản Khắc kỷ Gốc:</strong>
          <p className="mt-1">{cur.realStoic}</p>
        </div>
      </div>
    </div>
  );
};

// 44. Origins of Swear Words (Taboo Time Machine)
export const SwearWordsLab: React.FC = () => {
  const eras = [
    { era: '1350 (Trung cổ)', holy: 95, body: 25, slur: 20, note: 'Thề phạm danh Chúa ("Zounds! / God’s blood!") bị coi là báng bổ tử tội; từ chỉ cơ thể lại xuất hiện ngay cả trong sách y học & tên đường phố!' },
    { era: '1880 (Thời Victoria)', holy: 45, body: 90, slur: 35, note: 'Đạo đức riêng tư & giai cấp trỗi dậy: đến "chân bàn" hay "đùi gà" còn phải gọi tránh đi; từ Anglo-Saxon về cơ thể bị cấm tuyệt đối.' },
    { era: '2026 (Hiện đại)', holy: 10, body: 45, slur: 98, note: 'Lời nguyền tôn giáo ("Gosh/Darn") gần như vô hại; các từ miệt thị bản sắc/sắc tộc trở thành điều cấm kỵ mạnh nhất.' },
  ];
  const [i, setI] = useState(0);
  const e = eras[i];

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {eras.map((item, idx) => (
          <button
            key={item.era}
            onClick={() => setI(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              i === idx ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {item.era}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2.5">
        {[
          { label: 'Cấm kỵ Tôn giáo (Holy)', v: e.holy, c: 'bg-amber-500' },
          { label: 'Cấm kỵ Cơ thể / Sinh lý (Body)', v: e.body, c: 'bg-rose-500' },
          { label: 'Cấm kỵ Miệt thị Nhóm (Identity)', v: e.slur, c: 'bg-violet-600' },
        ].map((b) => (
          <div key={b.label}>
            <div className="flex justify-between text-xs font-mono mb-0.5">
              <span>{b.label}</span>
              <span>{b.v}% mức gây sốc</span>
            </div>
            <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${b.c} transition-all`} style={{ width: `${b.v}%` }} />
            </div>
          </div>
        ))}
        <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">{e.note}</p>
      </div>
    </div>
  );
};

// 45. World's Disappearing Languages (UNESCO Vitality)
export const LanguagesLab: React.FC = () => {
  const levels = [
    { name: '1. An toàn', speakers: 'Học ở nhà + trường + truyền thông', risk: 5 },
    { name: '2. Không an toàn (Vulnerable)', speakers: 'Trẻ em vẫn nói nhưng chỉ ở nhà', risk: 30 },
    { name: '3. Chắc chắn nguy cấp', speakers: 'Trẻ em KHÔNG còn học như tiếng mẹ đẻ', risk: 60 },
    { name: '4. Nguy cấp nghiêm trọng', speakers: 'Chỉ còn thế hệ ông bà nói chính', risk: 85 },
    { name: '5. Cực kỳ nguy cấp', speakers: 'Chỉ vài cụ cao tuổi nhớ rời rạc', risk: 98 },
  ];
  const [lvl, setLvl] = useState(2);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {levels.map((l, idx) => (
          <button
            key={l.name}
            onClick={() => setLvl(idx)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              lvl === idx ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        <div className="text-xs font-semibold">{levels[lvl].speakers}</div>
        <div className="flex justify-between text-xs font-mono">
          <span>Nguy cơ biến mất trong 2 thế hệ</span>
          <strong className="text-rose-600">{levels[lvl].risk}%</strong>
        </div>
        <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-rose-600 transition-all" style={{ width: `${levels[lvl].risk}%` }} />
        </div>
        <p className="text-xs text-slate-500">
          Theo Cámara-Leret &amp; Bascompte (PNAS 2021), hơn 75% tri thức dược liệu bản địa được nghiên cứu chỉ tồn tại trong duy nhất 1 ngôn ngữ nguy cấp.
        </p>
      </div>
    </div>
  );
};

// 46. How Perfume Is Made (Volatility Curve 0h -> 12h)
export const PerfumeLab: React.FC = () => {
  const [top, setTop] = useState(25);
  const [heart, setHeart] = useState(40);
  const [base, setBase] = useState(35);
  const [hour, setHour] = useState(2);

  const topLeft = Math.max(0, Math.round(top * Math.exp(-hour * 1.1)));
  const heartLeft = Math.max(0, Math.round(heart * Math.exp(-Math.max(0, hour - 0.5) * 0.35)));
  const baseLeft = Math.max(0, Math.round(base * Math.exp(-Math.max(0, hour - 1) * 0.1)));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
        <div>
          <label className="flex justify-between"><span>Top (Cam chanh)</span><span>{top}%</span></label>
          <input type="range" min={10} max={60} value={top} onChange={(e) => setTop(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>Heart (Hoa hồng)</span><span>{heart}%</span></label>
          <input type="range" min={10} max={60} value={heart} onChange={(e) => setHeart(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="flex justify-between"><span>Base (Gỗ/Xạ)</span><span>{base}%</span></label>
          <input type="range" min={10} max={60} value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Thời gian sau khi xịt lên da</span>
          <strong>{hour} giờ</strong>
        </div>
        <input type="range" min={0} max={12} step={0.5} value={hour} onChange={(e) => setHour(Number(e.target.value))} className="w-full" />
      </div>

      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        {[
          { label: 'Hương Đầu (Phân tử nhẹ)', v: topLeft, c: 'bg-amber-400' },
          { label: 'Hương Giữa (Phân tử vừa)', v: heartLeft, c: 'bg-rose-500' },
          { label: 'Hương Cuối (Phân tử nặng định hương)', v: baseLeft, c: 'bg-violet-600' },
        ].map((n) => (
          <div key={n.label}>
            <div className="flex justify-between text-xs font-mono mb-0.5">
              <span>{n.label}</span>
              <span>{n.v} đơn vị mùi</span>
            </div>
            <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${n.c} transition-all`} style={{ width: `${Math.min(100, n.v * 1.6)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 47. History of Cartography (Mercator Distortion Lab)
export const CartographyLab: React.FC = () => {
  const [proj, setProj] = useState<'mercator' | 'gallpeters'>('mercator');
  const africaTrue = 30.37; // million km2
  const greenlandTrue = 2.16;

  // Visual apparent area ratio on Mercator at ~72N vs Equator (sec^2(lat))
  const greenlandApparent = proj === 'mercator' ? 27.5 : 2.16;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setProj('mercator')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            proj === 'mercator' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Mercator (1569 — Chuẩn Góc đi biển)
        </button>
        <button
          onClick={() => setProj('gallpeters')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            proj === 'gallpeters' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Gall–Peters (1973 — Chuẩn Diện tích thật)
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 items-center text-center">
        <div>
          <div className="text-xs font-semibold mb-2">Châu Phi (Thật: {africaTrue}M km²)</div>
          <div className="mx-auto rounded-xl bg-amber-500/80 transition-all duration-300 flex items-center justify-center text-white font-mono text-xs font-bold" style={{ width: 112, height: 112 }}>
            30.37M km²
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold mb-2">Greenland (Thật: {greenlandTrue}M km²)</div>
          <div
            className="mx-auto rounded-xl bg-blue-500/80 transition-all duration-300 flex items-center justify-center text-white font-mono text-xs font-bold"
            style={{
              width: proj === 'mercator' ? 106 : 36,
              height: proj === 'mercator' ? 106 : 44,
            }}
          >
            {proj === 'mercator' ? `Ảo ~${greenlandApparent}M` : `${greenlandApparent}M`}
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {proj === 'mercator'
          ? 'Trên Mercator, hệ số phóng đại diện tích tỷ lệ với sec²(vĩ độ): ở vĩ độ 72° Bắc, Greenland trông to xấp xỉ Châu Phi dù thực tế nhỏ hơn 14 lần!'
          : 'Gall–Peters khôi phục đúng tỷ lệ diện tích 14:1 giữa Châu Phi và Greenland nhưng kéo dãn méo hình dạng gần xích đạo.'}
      </p>
    </div>
  );
};

// 48. History of Duelling (1777 Code Duello Simulator)
export const DuellingLab: React.FC = () => {
  const [insult, setInsult] = useState<'word' | 'lie' | 'blow'>('lie');
  const [acceptDuel, setAcceptDuel] = useState(true);

  const ruleText = {
    word: 'Điều 1–2 (Lời nói thường): Có thể giải hòa bằng lời xin lỗi lịch sự trước khi bắn, hoặc bắn 1 lượt xả danh dự.',
    lie: 'Điều 4 (Gọi là Kẻ nói dối — Lie Direct): Nghiêm trọng! Cần xin lỗi công khai hoặc đấu 2–3 lượt súng nòng trơn.',
    blow: 'Điều 5 (Tát/Đánh — Physical Blow): Không thể xin lỗi bằng lời; hoặc đưa roi cho đối phương đánh lại, hoặc đấu đến khi bị thương!',
  }[insult];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['word', 'Xúc phạm Bậc 1 (Lời nói)'],
            ['lie', 'Bậc 2 ("Kẻ nói dối!")'],
            ['blow', 'Bậc 3 (Đánh/Tát)'],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setInsult(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              insult === k ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">{ruleText}</div>

      <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="text-xs">
          <strong>Lựa chọn Tín hiệu (Allen &amp; Reed 2006):</strong>{' '}
          {acceptDuel
            ? 'Nhận lời đấu súng nòng trơn (~85% sống sót, giữ 100% uy tín quý tộc)'
            : 'Từ chối đấu (100% sống sót, nhưng mất sạch danh dự & hợp đồng xã hội)'}
        </div>
        <button
          onClick={() => setAcceptDuel(!acceptDuel)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer shrink-0 ml-2 ${
            acceptDuel ? 'bg-amber-600 text-white' : 'bg-slate-700 text-white'
          }`}
        >
          {acceptDuel ? 'Đang chọn: ĐẤU' : 'Đang chọn: TỪ CHỐI'}
        </button>
      </div>
    </div>
  );
};
