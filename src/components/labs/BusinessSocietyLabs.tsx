import React, { useState } from 'react';

// 23. Business Behind Formula 1 ($135M Cost Cap)
export const Formula1Lab: React.FC = () => {
  const [aero, setAero] = useState(55);
  const [ops, setOps] = useState(45);
  const [reliability, setReliability] = useState(35);
  const total = aero + ops + reliability;
  const overCap = total > 135;

  const expectedPoints = overCap
    ? Math.max(20, Math.round((aero * 2.2 + ops * 1.4 + reliability * 1.6) * 0.65))
    : Math.round(aero * 2.3 + ops * 1.5 + reliability * 1.7);
  const profit = overCap ? -25 : Math.round(165 - total + expectedPoints * 0.25);

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono flex justify-between">
        <span>Trần ngân sách FIA (Cost Cap): <strong>$135M</strong></span>
        <span className={overCap ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
          Đã phân bổ: ${total}M {overCap ? '(VƯỢT TRẦN — BỊ PHẠT ĐIỂM!)' : '(Hợp lệ)'}
        </span>
      </div>
      <div className="space-y-2">
        {[
          { label: 'Khí động học & R&D xe ($M)', val: aero, set: setAero },
          { label: 'Vận hành chặng đua & Pit-stop ($M)', val: ops, set: setOps },
          { label: 'Độ bền & Khung gầm ($M)', val: reliability, set: setReliability },
        ].map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-[11px] font-mono">
              <span>{s.label}</span>
              <span>${s.val}M</span>
            </div>
            <input type="range" min={15} max={80} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className="w-full" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Điểm Đội đua dự kiến</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{expectedPoints} pts</div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-xs text-slate-500">Lợi nhuận chia từ FOM + Tài trợ</div>
          <div className={`text-2xl font-mono font-bold ${profit < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {profit >= 0 ? `+$${profit}M` : `-$${Math.abs(profit)}M`}
          </div>
        </div>
      </div>
    </div>
  );
};

// 24. How Airports Make Money (ACI Data)
export const AirportsLab: React.FC = () => {
  const [region, setRegion] = useState<'apac' | 'nam' | 'eur'>('apac');
  const [walkthrough, setWalkthrough] = useState(true);

  const base = {
    apac: { label: 'Châu Á–TBD & Trung Đông', retail: 38.8, parking: 12, property: 14 },
    nam: { label: 'Bắc Mỹ (NAM)', retail: 6.9, parking: 43.2, property: 16 },
    eur: { label: 'Châu Âu (EUR)', retail: 26.7, parking: 22, property: 18 },
  }[region];

  const retailBoost = walkthrough ? Math.round(base.retail * 1.25 * 10) / 10 : base.retail;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['apac', 'nam', 'eur'] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              region === r ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {r === 'apac' ? 'Châu Á–TBD' : r === 'nam' ? 'Bắc Mỹ' : 'Châu Âu'}
          </button>
        ))}
        <button
          onClick={() => setWalkthrough(!walkthrough)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ml-auto ${
            walkthrough ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
          }`}
        >
          {walkthrough ? 'Lối đi uốn qua Duty-Free: BẬT' : 'Lối đi thẳng: TẮT'}
        </button>
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2.5">
        <div className="text-xs font-semibold">Cơ cấu Doanh thu Phi hàng không thực tế (ACI): {base.label}</div>
        {[
          { name: 'Bán lẻ & Miễn thuế Duty-Free', val: retailBoost, color: 'bg-amber-500' },
          { name: 'Bãi đỗ xe & Vận tải mặt đất', val: base.parking, color: 'bg-blue-500' },
          { name: 'Bất động sản & Cho thuê kho/khách sạn', val: base.property, color: 'bg-emerald-500' },
        ].map((item) => (
          <div key={item.name}>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span>{item.name}</span>
              <span>{item.val}% non-aero</span>
            </div>
            <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${item.color} transition-all`} style={{ width: `${Math.min(100, item.val * 1.8)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 25. Economics of Restaurants (30/30/30 P&L)
export const RestaurantLab: React.FC = () => {
  const [foodCost, setFoodCost] = useState(32);
  const [laborCost, setLaborCost] = useState(30);
  const [beverageShare, setBeverageShare] = useState(15);
  const [appOrdersPct, setAppOrdersPct] = useState(20);

  const effectiveFood = Math.max(20, foodCost - beverageShare * 0.25);
  const primeCost = Math.round(effectiveFood + laborCost);
  const fixedAndApp = 30 + appOrdersPct * 0.25;
  const netMargin = Math.round((100 - primeCost - fixedAndApp) * 10) / 10;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Giá vốn đồ ăn (%)', v: foodCost, set: setFoodCost, min: 22, max: 42 },
          { label: 'Chi phí Nhân công (%)', v: laborCost, set: setLaborCost, min: 20, max: 40 },
          { label: 'Tỷ trọng Đồ uống lãi cao (%)', v: beverageShare, set: setBeverageShare, min: 0, max: 40 },
          { label: 'Đơn qua App giao hàng (phí 25%)', v: appOrdersPct, set: setAppOrdersPct, min: 0, max: 60 },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-[11px] font-mono">
              <span>{item.label}</span>
              <span>{item.v}%</span>
            </div>
            <input
              type="range"
              min={item.min}
              max={item.max}
              value={item.v}
              onChange={(e) => item.set(Number(e.target.value))}
              className="w-full"
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-xs text-slate-500">Prime Cost (Chuẩn vàng ≤ 60%)</div>
          <div className={`text-2xl font-mono font-bold ${primeCost > 62 ? 'text-rose-600' : 'text-emerald-600'}`}>{primeCost}%</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-xs text-slate-500">Biên Lợi nhuận ròng thực tế</div>
          <div className={`text-2xl font-mono font-bold ${netMargin <= 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {netMargin}%
          </div>
        </div>
      </div>
    </div>
  );
};

// 26. How Cities Shape Behaviour (Jane Jacobs / Jan Gehl)
export const CitiesLab: React.FC = () => {
  const [mixedUse, setMixedUse] = useState(true);
  const [shortBlocks, setShortBlocks] = useState(true);
  const [pedestrianized, setPedestrianized] = useState(true);

  const eyesScore = 20 + (mixedUse ? 30 : 0) + (shortBlocks ? 25 : 0) + (pedestrianized ? 25 : 0);
  const socialInteractions = Math.round(eyesScore * 1.4);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { label: 'Khu phố Đa chức năng (Ở + Quán tầng trệt)', on: mixedUse, toggle: () => setMixedUse(!mixedUse) },
          { label: 'Block phố ngắn nhiều ngã rẽ', on: shortBlocks, toggle: () => setShortBlocks(!shortBlocks) },
          { label: 'Ưu tiên Vỉa hè 5 km/h (Jan Gehl)', on: pedestrianized, toggle: () => setPedestrianized(!pedestrianized) },
        ].map((b) => (
          <button
            key={b.label}
            onClick={b.toggle}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
              b.on ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
            }`}
          >
            {b.on ? '✓ ' : '✗ '} {b.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 grid grid-cols-2 gap-3 text-center">
        <div>
          <div className="text-xs text-slate-500">Chỉ số "Eyes on the Street" (An toàn tự nhiên)</div>
          <div className="text-3xl font-mono font-bold text-emerald-600">{eyesScore}/100</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Tần suất Gặp gỡ Tự phát/ngày</div>
          <div className="text-3xl font-mono font-bold text-blue-600">{socialInteractions} lượt</div>
        </div>
      </div>
    </div>
  );
};

// 27. History of Propaganda (7 IPA Devices Decoder)
export const PropagandaLab: React.FC = () => {
  const cases = [
    {
      quote: '“Lucky Strike là Ngọn đuốc Tự do — hãy thắp sáng bình đẳng giới ngay trên đại lộ!” (Bernays, 1929)',
      device: 'Transfer (Chuyển giao biểu tượng)',
      explain: 'Mượn hào quang thiêng liêng của phong trào nữ quyền để gắn cho một sản phẩm gây nghiện.',
    },
    {
      quote: '“Những kẻ phản đối chính sách này là lũ phản bội thiếu yêu nước!”',
      device: 'Name Calling (Chụp mũ cảm xúc)',
      explain: 'Dán nhãn đạo đức xấu xa để dập tắt tranh luận về bằng chứng thực tế.',
    },
    {
      quote: '“9 trên 10 người thành công trong khu phố bạn đã đăng ký — đừng là người cuối cùng!”',
      device: 'Bandwagon + Testimonial (Hiệu ứng đám đông)',
      explain: 'Ép tâm lý sợ bị bỏ lại phía sau mà không đưa ra dữ liệu kiểm chứng độc lập.',
    },
    {
      quote: '“Chỉ công bố 4 nghiên cứu ủng hộ và giấu nhẹm 12 nghiên cứu phản chứng trong ngăn kéo.”',
      device: 'Card Stacking (Xếp bài lệch)',
      explain: 'Dùng 100% sự thật chọn lọc có lợi để tạo kết luận sai lệch toàn bộ.',
    },
  ];
  const [idx, setIdx] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {cases.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              idx === i ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            Mẫu #{i + 1}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        <div className="italic text-sm font-medium">{cases[idx].quote}</div>
        <div className="inline-block px-2.5 py-1 rounded bg-amber-100 text-amber-800 text-xs font-bold">
          Giải mã IPA (1937): {cases[idx].device}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{cases[idx].explain}</p>
      </div>
    </div>
  );
};

// 28. How Advertising Creates Desire (4-Layer Transformer)
export const AdvertisingLab: React.FC = () => {
  const layers = [
    { name: 'Tầng 1: Công năng thuần túy (1890s)', copy: '“Nước súc miệng sát trùng vết thương và sàn nhà.”', margin: '$0.25' },
    { name: 'Tầng 2: Kiến tạo Nỗi bất an (1920s — Listerine)', copy: '“Phù dâu mãi không lấy được chồng vì chứng Halitosis (hôi miệng)!”', margin: '$2.50' },
    { name: 'Tầng 3: Tín hiệu Địa vị (1960s — Ogilvy)', copy: '“Lịch lãm như quý ông thành đạt tại phòng chờ hạng nhất.”', margin: '$12.00' },
    { name: 'Tầng 4: Bản sắc & Triết lý sống (Hiện đại)', copy: '“Không chỉ là hơi thở — đó là sự tự tin chinh phục thế giới của riêng bạn.”', margin: '$28.00' },
  ];
  const [layer, setLayer] = useState(1);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {layers.map((l, i) => (
          <button
            key={l.name}
            onClick={() => setLayer(i)}
            className={`px-2 py-2 rounded-lg text-[11px] font-semibold cursor-pointer ${
              layer === i ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {l.name.split(':')[0]}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="text-xs font-bold text-amber-600 mb-1">{layers[layer].name}</div>
        <div className="text-sm font-semibold mb-2">{layers[layer].copy}</div>
        <div className="text-xs font-mono text-emerald-600">Giá trị định giá sẵn sàng trả (WTP): {layers[layer].margin}</div>
      </div>
    </div>
  );
};

// 29. How Taste Develops (Bourdieu Capital Matrix)
export const TasteLab: React.FC = () => {
  const [econ, setEcon] = useState(70);
  const [cult, setCult] = useState(80);

  let quadrant = 'Thẩm mỹ Thiết yếu (Taste of Necessity)';
  let example = 'Ưu tiên khẩu phần đầy đặn, giải trí trực diện, đồ bền thực dụng.';
  if (cult >= 60 && econ >= 60) {
    quadrant = 'Thượng lưu Cổ điển / Quiet Luxury';
    example = 'Tránh logo to; ưa thích nghệ thuật tối giản, rượu vang cổ điển, đồng hồ tinh xảo ít người biết.';
  } else if (cult >= 60 && econ < 60) {
    quadrant = 'Trí thức / Avant-garde';
    example = 'Vốn văn hóa cao nhưng thu nhập vừa: chuộng phim độc lập, nhạc jazz thử nghiệm, sách triết học.';
  } else if (cult < 60 && econ >= 60) {
    quadrant = 'Giàu mới nổi (Parvenu — Bourdieu)';
    example = 'Vốn kinh tế cao: chuộng thương hiệu logo dễ nhận biết ngay lập tức (xe sang, đồng hồ vàng nạm kim cương).';
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Vốn Kinh tế (Tiền bạc)</span>
            <span>{econ}%</span>
          </div>
          <input type="range" min={10} max={100} value={econ} onChange={(e) => setEcon(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Vốn Văn hóa (Giáo dục, Habitus)</span>
            <span>{cult}%</span>
          </div>
          <input type="range" min={10} max={100} value={cult} onChange={(e) => setCult(Number(e.target.value))} className="w-full" />
        </div>
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="text-xs text-slate-500">Vị trí trên Không gian Xã hội Bourdieu (1979)</div>
        <div className="text-base font-bold text-violet-600 dark:text-violet-400 mt-0.5">{quadrant}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{example}</p>
      </div>
    </div>
  );
};

// 30. Law of Unintended Consequences (Hanoi 1902 Rat Bounty / Cobra Effect)
export const CobraEffectLab: React.FC = () => {
  const [week, setWeek] = useState(1);
  const wildRats = week <= 3 ? 100 - week * 15 : Math.min(240, 55 + (week - 3) * 28);
  const tailsPaid = week <= 3 ? week * 20 : week * 45;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Thời gian từ khi áp dụng "Thưởng tiền theo Đuôi chuột" (Hà Nội 1902)</span>
          <span>Tuần {week}</span>
        </div>
        <input type="range" min={1} max={10} value={week} onChange={(e) => setWeek(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
          <div className="text-xs text-slate-500">Quần thể Chuột sống thực tế</div>
          <div className="text-2xl font-mono font-bold text-rose-600">{wildRats}%</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-slate-500">Số đuôi chuột nộp lĩnh thưởng</div>
          <div className="text-2xl font-mono font-bold text-amber-600">{tailsPaid}k</div>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {week <= 3
          ? 'Giai đoạn 1 (Tuần 1–3): Chính sách tưởng như thành công rực rỡ khi người dân săn chuột thật.'
          : 'Giai đoạn 2 (Tuần 4+): Dân phát hiện cắt đuôi rồi thả chuột sống ra cống hoặc lập trại nuôi chuột lấy đuôi — ngân sách cạn còn chuột tăng gấp đôi!'}
      </p>
    </div>
  );
};

// 31. Why Civilizations Collapse (Tainter Complexity Curve)
export const CollapseLab: React.FC = () => {
  const [complexity, setComplexity] = useState(65);
  const energyReturn = Math.round(complexity * 1.4 - 0.011 * complexity * complexity);
  const cost = Math.round(complexity * 0.85);
  const netMargin = energyReturn - cost;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Độ phức tạp Bộ máy &amp; Thuế khóa (Joseph Tainter 1988)</span>
          <span>{complexity}%</span>
        </div>
        <input type="range" min={15} max={100} value={complexity} onChange={(e) => setComplexity(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-[11px] text-slate-500">Lợi ích thu về</div>
          <div className="font-mono font-bold text-blue-600">{energyReturn}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-[11px] text-slate-500">Chi phí nuôi bộ máy</div>
          <div className="font-mono font-bold text-amber-600">{cost}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-[11px] text-slate-500">Thặng dư ròng</div>
          <div className={`font-mono font-bold ${netMargin <= 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {netMargin > 0 ? `+${netMargin}` : `${netMargin} (SỤP ĐỔ!)`}
          </div>
        </div>
      </div>
    </div>
  );
};

// 32. The Medici Family (15th-Century Bank Simulator)
export const MediciLab: React.FC = () => {
  const [holdingIsolation, setHoldingIsolation] = useState(true);
  const [billOfExchange, setBillOfExchange] = useState(true);
  const [royalLoans, setRoyalLoans] = useState(20);

  const survival = (holdingIsolation ? 45 : 10) + (billOfExchange ? 35 : 0) - Math.max(0, royalLoans - 30);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setHoldingIsolation(!holdingIsolation)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            holdingIsolation ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
          }`}
        >
          {holdingIsolation ? '✓ Chi nhánh Độc lập (Holding)' : '✗ Gộp chung 1 sổ (Rủi ro dây chuyền)'}
        </button>
        <button
          onClick={() => setBillOfExchange(!billOfExchange)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            billOfExchange ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700'
          }`}
        >
          {billOfExchange ? '✓ Hối phiếu Ngoại tệ (Né Usury)' : '✗ Thu lãi thẳng (Bị Giáo hội phạt!)'}
        </button>
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Tỷ trọng cho Vua &amp; Quý tộc vay chính trị (như Edward IV)</span>
          <span>{royalLoans}%</span>
        </div>
        <input type="range" min={10} max={80} value={royalLoans} onChange={(e) => setRoyalLoans(Number(e.target.value))} className="w-full" />
      </div>
      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
        Sức khỏe Ngân hàng Medici: <strong className={survival < 40 ? 'text-rose-600' : 'text-emerald-600'}>{survival}/80 điểm</strong>.{' '}
        {royalLoans > 50 ? 'Cảnh báo 1494: Cho vua vay quá nhiều mà không đòi được nợ đã đánh sập chi nhánh London & Bruges!' : 'Cân bằng tốt giữa tài khoản Vatican và giao thương hối phiếu.'}
      </div>
    </div>
  );
};

// 33. Renaissance Patronage (1485 Contract Builder)
export const PatronageLab: React.FC = () => {
  const [lapisGrams, setLapisGrams] = useState(60);
  const [masterShare, setMasterShare] = useState(70);

  const costFlorins = Math.round(25 + lapisGrams * 0.8 + masterShare * 0.6);
  const prestige = Math.min(100, Math.round(lapisGrams * 0.55 + masterShare * 0.55));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Lượng bột xanh Ultramarine (Lapis Lazuli)</span>
            <span>{lapisGrams}g</span>
          </div>
          <input type="range" min={10} max={100} value={lapisGrams} onChange={(e) => setLapisGrams(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>% Bậc thầy tự vẽ (thay vì thợ học việc)</span>
            <span>{masterShare}%</span>
          </div>
          <input type="range" min={20} max={100} value={masterShare} onChange={(e) => setMasterShare(Number(e.target.value))} className="w-full" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-slate-500">Chi phí Hợp đồng (Florin Vàng)</div>
          <div className="text-2xl font-mono font-bold text-amber-600">{costFlorins} Florins</div>
        </div>
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Uy tín Gia tộc &amp; Đỉnh cao Nghệ thuật</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{prestige}/100</div>
        </div>
      </div>
    </div>
  );
};

// 34. History of Coffeehouses (Exchange Alley 1698)
export const CoffeehouseLab: React.FC = () => {
  const spots = [
    {
      name: 'Lloyd’s Coffee House (1688)',
      origin: 'Phố Tower / Lombard',
      born: 'Thị trường Bảo hiểm Lloyd’s of London',
      fact: 'Chủ tàu và nhà đầu tư ký tên *bên dưới* bản khai rủi ro tàu biển ("underwriting") ngay tại quán.',
    },
    {
      name: 'Jonathan’s Coffee-House (1698)',
      origin: 'Exchange Alley',
      born: 'Sở Giao dịch Chứng khoán London (LSE)',
      fact: 'John Castaing niêm yết bảng giá cổ phiếu và hàng hóa đầu tiên cho giới môi giới bị đuổi khỏi Royal Exchange.',
    },
    {
      name: 'Garraway’s Coffee House',
      origin: 'Exchange Alley',
      born: 'Đấu giá hàng hải & Trà đầu tiên tại Anh',
      fact: 'Tiên phong bán trà tại Anh và tổ chức đấu giá "by the inch of candle" (ai trả giá cuối trước khi nến tắt).',
    },
    {
      name: 'Grecian Coffee House',
      origin: 'Phố Strand',
      born: 'Diễn đàn Hội Hoàng gia (Newton, Halley, Hooke)',
      fact: 'Robert Hooke và các nhà khoa học tiếp tục mổ xẻ thí nghiệm vật lý sau giờ họp chính thức.',
    },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {spots.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setActive(i)}
            className={`p-2.5 rounded-lg text-left text-xs font-semibold cursor-pointer border ${
              active === i
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-1.5">
        <div className="text-[11px] font-mono text-slate-500">Vị trí: {spots[active].origin} — Vé vào cửa: 1 Penny</div>
        <div className="text-sm font-bold text-amber-700 dark:text-amber-400">Khai sinh: {spots[active].born}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{spots[active].fact}</p>
      </div>
    </div>
  );
};
