import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';

// 1. Mimetic Desire Lab
export const MimeticDesireLab: React.FC = () => {
  const [mediation, setMediation] = useState<'external' | 'internal'>('external');
  const [proximity, setProximity] = useState(30);

  const rivalry = mediation === 'external' ? Math.round(proximity * 0.25) : Math.min(100, Math.round(35 + proximity * 0.65));
  const admiration = Math.max(5, 100 - rivalry);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMediation('external')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition ${
            mediation === 'external'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Ngoại trung gian (Thần tượng ở xa)
        </button>
        <button
          onClick={() => setMediation('internal')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition ${
            mediation === 'internal'
              ? 'bg-rose-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Nội trung gian (Đồng nghiệp ngang hàng)
        </button>
      </div>

      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Khoảng cách xã hội thu hẹp (Gần nhau hơn)</span>
          <span>{proximity}%</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={proximity}
          onChange={(e) => setProximity(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <svg viewBox="0 0 360 202" className="w-full max-w-md mx-auto">
          <defs>
            <marker id="arrow-m" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#f43f5e" />
            </marker>
          </defs>
          {/* Triangle edges */}
          <line x1="70" y1="146" x2="175" y2="38" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrow-m)" />
          <line x1="185" y1="38" x2="290" y2="146" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow-m)" />
          <line
            x1="80"
            y1="150"
            x2="280"
            y2="150"
            stroke={mediation === 'internal' ? '#e11d48' : '#94a3b8'}
            strokeDasharray={mediation === 'internal' ? '0' : '5 4'}
            strokeWidth="2"
          />
          {/* Nodes */}
          <circle cx="70" cy="150" r="24" fill="#1d4ed8" />
          <text x="70" y="154" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">BẠN</text>

          <circle cx="180" cy="34" r="26" fill={mediation === 'internal' ? '#e11d48' : '#0f766e'} />
          <text x="180" y="32" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">NGƯỜI</text>
          <text x="180" y="44" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">LÀM MẪU</text>

          <circle cx="290" cy="150" r="24" fill="#d97706" />
          <text x="290" y="154" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">VẬT THỂ</text>

          <text x="180" y="192" textAnchor="middle" fill="currentColor" fontSize="10.5" opacity="0.75">
            {mediation === 'internal' ? 'Cạnh tranh trực tiếp cho cùng 1 phần thưởng' : 'Bắt chước từ xa — không tranh giành trực tiếp'}
          </text>
        </svg>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40">
            <div className="text-xs text-emerald-700 dark:text-emerald-300">Ngưỡng mộ lành mạnh</div>
            <div className="text-xl font-mono font-bold text-emerald-600 dark:text-emerald-400">{admiration}%</div>
          </div>
          <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40">
            <div className="text-xs text-rose-700 dark:text-rose-300">Ganh đua & Ghen tị (Rivalry)</div>
            <div className="text-xl font-mono font-bold text-rose-600 dark:text-rose-400">{rivalry}%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Psychology of Status Lab
export const StatusLab: React.FC = () => {
  const [game, setGame] = useState<'dominance' | 'prestige' | 'virtue'>('prestige');
  const profiles = {
    dominance: {
      title: 'Trò chơi Thống trị (Dominance)',
      fear: 85,
      voluntaryRespect: 18,
      fragility: 80,
      desc: 'Giữ thông tin mật, đe dọa cấp dưới, trò chơi tổng bằng không. Sẽ bị phản bội ngay khi mất quyền lực.',
    },
    prestige: {
      title: 'Trò chơi Uy tín (Prestige — Cheng & Tracy 2013)',
      fear: 10,
      voluntaryRespect: 92,
      fragility: 15,
      desc: 'Chia sẻ kỹ năng, giúp đồng đội giỏi lên. Càng trao giá trị, người khác càng tự nguyện tôn vinh bạn.',
    },
    virtue: {
      title: 'Trò chơi Đức hạnh (Virtue Signaling)',
      fear: 45,
      voluntaryRespect: 52,
      fragility: 70,
      desc: 'Phô trương sự trong sạch đạo đức để kết tội kẻ khác. Dễ phản tác dụng nếu bị soi lại tiêu chuẩn kép.',
    },
  }[game];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {(['dominance', 'prestige', 'virtue'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setGame(k)}
            className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition ${
              game === k ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {k === 'dominance' ? 'Thống trị' : k === 'prestige' ? 'Uy tín' : 'Đức hạnh'}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 bg-white/70 dark:bg-slate-900/60">
        <div className="font-semibold text-sm">{profiles.title}</div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{profiles.desc}</p>
        {[
          { label: 'Kính trọng tự nguyện (Prestige)', val: profiles.voluntaryRespect, color: 'bg-emerald-500' },
          { label: 'Nỗi sợ phục tùng (Fear)', val: profiles.fear, color: 'bg-rose-500' },
          { label: 'Nguy cơ bị lật đổ (Fragility)', val: profiles.fragility, color: 'bg-amber-500' },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span>{bar.label}</span>
              <span>{bar.val}%</span>
            </div>
            <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${bar.color} transition-all duration-300`} style={{ width: `${bar.val}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. Memory Rewrites Itself (Loftus & Palmer 1974)
export const MemoryLab: React.FC = () => {
  const verbs = [
    { key: 'contacted', label: 'Chạm nhẹ (Contacted)', mph: 31.8, glass: 12 },
    { key: 'hit', label: 'Va vào (Hit)', mph: 34.0, glass: 14 },
    { key: 'bumped', label: 'Đụng (Bumped)', mph: 38.1, glass: 18 },
    { key: 'collided', label: 'Va chạm mạnh (Collided)', mph: 39.3, glass: 24 },
    { key: 'smashed', label: 'Tông nát (Smashed)', mph: 40.5, glass: 32 },
  ];
  const [selected, setSelected] = useState(verbs[1]);
  const [weekLater, setWeekLater] = useState(false);

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-300">
        Thí nghiệm thực tế của <strong>Loftus &amp; Palmer (1974)</strong>: Cùng một đoạn video tai nạn xe hơi (thực tế <strong>không có mảnh kính vỡ</strong>). Hãy chọn động từ dùng khi hỏi nhân chứng:
      </p>
      <div className="flex flex-wrap gap-2">
        {verbs.map((v) => (
          <button
            key={v.key}
            onClick={() => setSelected(v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${
              selected.key === v.key ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-3">
        <div className="text-sm font-medium">
          Câu hỏi: <em>“Hai xe chạy tốc độ bao nhiêu khi chúng <span className="text-rose-600 font-bold underline">{selected.label}</span> nhau?”</em>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
            <div className="text-xs text-slate-500">Tốc độ nhân chứng ước lượng (dữ liệu 1974)</div>
            <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400">{selected.mph} mph</div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-2">
              <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${(selected.mph / 45) * 100}%` }} />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">1 tuần sau: “Có thấy kính vỡ?”</span>
              <button
                onClick={() => setWeekLater(!weekLater)}
                className="text-xs px-2 py-0.5 rounded bg-amber-500 text-white cursor-pointer"
              >
                {weekLater ? 'Đang xem tuần +1' : 'Tua tới 1 tuần sau'}
              </button>
            </div>
            <div className="text-2xl font-mono font-bold text-rose-600 dark:text-rose-400 mt-1">
              {weekLater ? `${selected.glass}% trả lời CÓ` : 'Đang ghi nhận ký ức...'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Sự thật trong phim: 0 mảnh kính vỡ!</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Self-Deception Lab (Trivers 2011)
export const SelfDeceptionLab: React.FC = () => {
  const [outcome, setOutcome] = useState<'win' | 'fail'>('fail');
  const [egoThreat, setEgoThreat] = useState(70);

  const rationalCause = outcome === 'win' ? '50% May mắn & Thời điểm + 50% Năng lực' : '50% Sai sót chuẩn bị + 50% Bối cảnh';
  const lawyerStory =
    outcome === 'win'
      ? `"Hoàn toàn do tầm nhìn thiên tài của tôi!" (Thổi phồng công trạng thêm +${Math.round(egoThreat * 0.45)}%)`
      : `"Do đối tác tệ, thị trường xui, sếp không hiểu!" (Đổ lỗi ngoại cảnh +${Math.round(egoThreat * 0.6)}%)`;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setOutcome('win')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            outcome === 'win' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Tình huống: Dự án Thành công
        </button>
        <button
          onClick={() => setOutcome('fail')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            outcome === 'fail' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Tình huống: Dự án Thất bại
        </button>
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Áp lực bảo vệ Cái tôi / Rủi ro mất mặt</span>
          <span>{egoThreat}%</span>
        </div>
        <input type="range" min={10} max={100} value={egoThreat} onChange={(e) => setEgoThreat(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60">
          <div className="text-xs font-semibold text-blue-600 mb-1">Nhà khoa học khách quan (Đo thực tế)</div>
          <div className="text-xs">{rationalCause}</div>
        </div>
        <div className="p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30">
          <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">Luật sư nội tâm (Trivers Self-Deception)</div>
          <div className="text-xs font-medium">{lawyerStory}</div>
          <div className="text-[11px] text-slate-500 mt-2">
            Giảm "lộ tẩy lo âu" khi thuyết phục người khác: -{Math.round(egoThreat * 0.7)}% nhịp tim ngập ngừng.
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Art of Persuasion (Aristotle + Cialdini)
export const PersuasionLab: React.FC = () => {
  const [levers, setLevers] = useState<string[]>(['reciprocity', 'social']);
  const items = [
    { id: 'reciprocity', name: 'Có đi có lại (Tặng giá trị trước)', boost: 22, pillar: 'Pathos' },
    { id: 'social', name: 'Bằng chứng xã hội (Đồng cảnh ngộ)', boost: 20, pillar: 'Logos' },
    { id: 'authority', name: 'Uy quyền chuyên môn (Ethos)', boost: 18, pillar: 'Ethos' },
    { id: 'scarcity', name: 'Khan hiếm có thật (Giới hạn)', boost: 16, pillar: 'Pathos' },
    { id: 'unity', name: 'Bản sắc chung (Unity)', boost: 19, pillar: 'Ethos' },
  ];
  const toggle = (id: string) =>
    setLevers((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const score = Math.min(98, 15 + items.filter((i) => levers.includes(i.id)).reduce((s, i) => s + i.boost, 0));

  return (
    <div className="space-y-4">
      <div className="text-xs text-slate-600 dark:text-slate-300">
        Bật/tắt các đòn bẩy Cialdini cho bài đề xuất (Lưu ý: lạm dụng quá nhiều đòn giả tạo làm giảm độ tin cậy):
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((i) => {
          const active = levers.includes(i.id);
          return (
            <button
              key={i.id}
              onClick={() => toggle(i.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border transition ${
                active
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}
            >
              {i.name} ({i.pillar})
            </button>
          );
        })}
      </div>
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-500">Tỷ lệ đồng thuận ước tính</div>
          <div className="text-2xl font-mono font-bold text-emerald-600 dark:text-emerald-400">{score}%</div>
        </div>
        <div className="text-xs max-w-xs text-right text-slate-600 dark:text-slate-300">
          {levers.length >= 4
            ? 'Kết hợp đủ Ethos + Pathos + Logos nhưng cần giữ chân thật để tránh phản ứng phòng thủ.'
            : 'Hãy kết hợp ít nhất 1 đòn Uy tín (Ethos) và 1 đòn Bối cảnh xã hội.'}
        </div>
      </div>
    </div>
  );
};

// 6. Cults Gain Followers (BITE + Festinger)
export const CultsLab: React.FC = () => {
  const [bite, setBite] = useState({ b: 60, i: 70, t: 55, e: 65 });
  const [prophecyFailed, setProphecyFailed] = useState(false);

  const avgControl = Math.round((bite.b + bite.i + bite.t + bite.e) / 4);
  const sunkCostLock = prophecyFailed ? Math.min(96, Math.round(avgControl * 1.18)) : avgControl;
  const leaveRate = Math.max(4, 100 - sunkCostLock);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ['b', 'B — Hành vi (Cô lập, thiếu ngủ)'],
            ['i', 'I — Thông tin (Cấm báo ngoài)'],
            ['t', 'T — Tư duy (Nhị nguyên Đúng/Sai)'],
            ['e', 'E — Cảm xúc (Tội lỗi, sợ hãi)'],
          ] as const
        ).map(([k, label]) => (
          <div key={k}>
            <div className="flex justify-between text-[11px] font-mono mb-0.5">
              <span>{label}</span>
              <span>{bite[k]}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={bite[k]}
              onChange={(e) => setBite({ ...bite, [k]: Number(e.target.value) })}
              className="w-full"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30">
        <div className="text-xs">
          <strong>Thí nghiệm Festinger (1956):</strong> Kích hoạt sự kiện “Ngày tận thế không xảy ra”
        </div>
        <button
          onClick={() => setProphecyFailed(!prophecyFailed)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
            prophecyFailed ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white dark:bg-slate-700'
          }`}
        >
          {prophecyFailed ? 'Lời tiên tri ĐÃ THẤT BẠI!' : 'Kích hoạt Thất bại'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
          <div className="text-xs text-rose-700 dark:text-rose-300">Tín đồ tự hợp lý hóa & đi truyền đạo mạnh hơn</div>
          <div className="text-2xl font-mono font-bold text-rose-600">{sunkCostLock}%</div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Tỷ lệ tỉnh ngộ rời nhóm</div>
          <div className="text-2xl font-mono font-bold text-emerald-600">{leaveRate}%</div>
        </div>
      </div>
    </div>
  );
};

// 7. Milgram Obedience Lab (1963)
export const MilgramLab: React.FC = () => {
  const conditions = [
    { id: 'remote', label: 'Phòng bên cạnh (Cơ sở 1963)', pct: 65, note: 'Nghe tiếng la qua tường nhưng không nhìn thấy mặt nạn nhân.' },
    { id: 'same', label: 'Cùng phòng (Nhìn thấy nạn nhân)', pct: 40, note: 'Nhìn thấy trực tiếp sự đau đớn khiến phục tùng giảm xuống 40%.' },
    { id: 'touch', label: 'Tiếp xúc trực tiếp (Ép tay nạn nhân)', pct: 30, note: 'Phải giữ tay nạn nhân lên bản cực điện — chỉ 30% đi tới 450V.' },
    { id: 'phone', label: 'Chỉ huy qua điện thoại', pct: 20.5, note: 'Không có giám sát viên đứng cạnh, nhiều người gian lận giảm mức giật.' },
    { id: 'rebel', label: 'Có 2 đồng nghiệp từ chối phản kháng', pct: 10, note: 'Thấy đồng nghiệp đứng lên bỏ đi phá vỡ hoàn toàn uy quyền tuyệt đối!' },
  ];
  const [cond, setCond] = useState(conditions[0]);
  const [voltage, setVoltage] = useState(150);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {conditions.map((c) => (
          <button
            key={c.id}
            onClick={() => setCond(c)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${
              cond.id === c.id ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-xs text-slate-500">Tỷ lệ đi hết thang 450V (Dữ liệu thật Stanley Milgram)</div>
            <div className="text-3xl font-mono font-bold text-rose-600">{cond.pct}%</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Mức điện áp giả định</div>
            <div className="text-2xl font-mono font-bold text-amber-600">{voltage}V {voltage >= 375 ? '⚠️ XXX' : ''}</div>
          </div>
        </div>
        <input type="range" min={15} max={450} step={15} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full" />
        <p className="text-xs text-slate-600 dark:text-slate-300">{cond.note}</p>
      </div>
    </div>
  );
};

// 8. Crowds: Granovetter Threshold Cascade + Asch
export const CrowdsLab: React.FC = () => {
  const [thresholds, setThresholds] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const [allyPresent, setAllyPresent] = useState(false);

  // Compute cascade count
  let active = 0;
  for (let step = 0; step < 10; step++) {
    const next = thresholds.filter((t) => t <= active).length;
    if (next === active) break;
    active = next;
  }

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold">Mô hình Ngưỡng Granovetter (1978) — 10 người trong đám đông</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setThresholds([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])}
              className="px-2 py-1 text-[11px] rounded bg-rose-100 text-rose-700 font-semibold cursor-pointer"
            >
              Chuỗi Domino (0..9)
            </button>
            <button
              onClick={() => setThresholds([0, 2, 2, 3, 4, 5, 6, 7, 8, 9])}
              className="px-2 py-1 text-[11px] rounded bg-emerald-100 text-emerald-700 font-semibold cursor-pointer"
            >
              Đứt mắt xích (Không có ngưỡng 1!)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {thresholds.map((t, idx) => {
            const joined = t <= active - 1 || (t === 0 && active >= 1);
            return (
              <button
                key={idx}
                onClick={() => {
                  const copy = [...thresholds];
                  copy[idx] = (copy[idx] + 1) % 10;
                  setThresholds(copy);
                }}
                title="Nhấp để đổi ngưỡng người này"
                className={`p-2 rounded-lg text-center cursor-pointer border transition ${
                  joined
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="text-[10px] opacity-80">#{idx + 1}</div>
                <div className="font-mono font-bold text-sm">T={t}</div>
              </button>
            );
          })}
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300">
          Kết quả hiệu ứng domino: <strong>{active}/10 người</strong> tham gia đám đông. (Nhấp từng ô để đổi ngưỡng T).
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between">
        <div className="text-xs">
          <strong>Thí nghiệm Asch (1951):</strong> Áp lực nói sai theo đám đông giảm từ <strong>36.8%</strong> xuống{' '}
          <strong className="text-emerald-600">{allyPresent ? '5.5%' : '36.8%'}</strong>
        </div>
        <button
          onClick={() => setAllyPresent(!allyPresent)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            allyPresent ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white dark:bg-slate-700'
          }`}
        >
          {allyPresent ? 'Đang có 1 Đồng minh nói đúng' : 'Thêm 1 Đồng minh nói đúng'}
        </button>
      </div>
    </div>
  );
};

// 9. Science of Expertise Lab
export const ExpertiseLab: React.FC = () => {
  const [hours, setHours] = useState(5000);
  const [mode, setMode] = useState<'naive' | 'deliberate'>('deliberate');

  const skill =
    mode === 'naive'
      ? Math.round(45 * (1 - Math.exp(-hours / 1200)) + 5)
      : Math.round(98 * (1 - Math.exp(-hours / 3800)));

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode('naive')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            mode === 'naive' ? 'bg-slate-800 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Lặp lại thói quen (OK Plateau)
        </button>
        <button
          onClick={() => setMode('deliberate')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            mode === 'deliberate' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Luyện tập có chủ đích (Ericsson 1993)
        </button>
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Số giờ tích lũy</span>
          <span>{hours.toLocaleString()} giờ</span>
        </div>
        <input type="range" min={500} max={12000} step={500} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full" />
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs text-slate-500">Trình độ thực tế đạt được</span>
          <span className="text-2xl font-mono font-bold text-emerald-600">{skill}/100</span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${mode === 'deliberate' ? 'bg-emerald-500' : 'bg-slate-500'}`}
            style={{ width: `${skill}%` }}
          />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
          {mode === 'naive'
            ? 'Sau ~1,500 giờ làm việc tự động không sửa lỗi, kỹ năng đi ngang mãi ở mức "đủ dùng" (OK Plateau).'
            : 'Nghiên cứu Berlin (1993): Ở 10,000 giờ có huấn luyện phản hồi liên tục, trình độ chạm đỉnh nghệ sĩ độc tấu.'}
        </p>
      </div>
    </div>
  );
};

// 10. Magic Tricks Exploit Attention (Inattentional Blindness)
export const MagicAttentionLab: React.FC = () => {
  const [taskRunning, setTaskRunning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [userCount, setUserCount] = useState('');
  const [step, setStep] = useState(0);

  const startDemo = () => {
    setRevealed(false);
    setTaskRunning(true);
    setStep(1);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-white space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> THÍ NGHIỆM ĐÈN RỌI CHÚ Ý (Simons &amp; Chabris 1999)
          </span>
          <button
            onClick={startDemo}
            className="px-2.5 py-1 rounded bg-amber-500 text-slate-950 text-xs font-bold cursor-pointer flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Chạy lại thử thách
          </button>
        </div>

        <p className="text-xs text-slate-300">
          Nhiệm vụ: Bấm đếm chính xác có bao nhiêu chấm <strong>VÀNG</strong> trong lưới bên dưới (những chấm xanh là nhiễu). Sau khi đếm xong hãy mở "Kiểm tra Điểm mù"!
        </p>

        <div className="relative p-4 rounded-lg bg-slate-900 border border-slate-800 grid grid-cols-6 gap-2 text-center select-none">
          {['🟡', '🔵', '🟡', '🔵', '🔵', '🟡', '🔵', '🟡', '🦍', '🟡', '🔵', '🟡'].map((item, idx) => {
            const isGorilla = item === '🦍';
            return (
              <div
                key={idx}
                className={`py-2 rounded text-lg transition ${
                  isGorilla && !revealed ? 'opacity-20 grayscale scale-75' : 'opacity-100 scale-110'
                }`}
              >
                {item}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            placeholder="Số chấm vàng?"
            value={userCount}
            onChange={(e) => setUserCount(e.target.value)}
            className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 text-xs w-36"
          />
          <button
            onClick={() => setRevealed(!revealed)}
            className="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-500 text-xs font-semibold cursor-pointer flex items-center gap-1.5"
          >
            {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {revealed ? 'Ẩn Con Khỉ Đột' : 'Kiểm tra Điểm mù (Có 6 chấm vàng!)'}
          </button>
          {taskRunning && step > 0 && (
            <span className="text-[11px] text-slate-400">
              {revealed ? 'Bạn có thấy biểu tượng 🦍 ở hàng giữa ngay từ đầu khi đang mải đếm 🟡 không?' : ''}
            </span>
          )}
        </div>
      </div>
      <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-xs text-slate-700 dark:text-slate-300 flex gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <span>
          <strong>Bài học Neuromagic (Macknik &amp; Martinez-Conde, 2010):</strong> Khi não bị ép đếm hoặc giải câu hỏi (Covert Misdirection), vật thể mờ ngay trước mắt cũng bị lọc bỏ hoàn toàn khỏi ý thức!
        </span>
      </div>
    </div>
  );
};
