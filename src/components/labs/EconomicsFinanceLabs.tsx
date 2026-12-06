import React, { useState } from 'react';

// 11. Game Theory Lab (Prisoner's Dilemma + Nash Equilibrium)
export const GameTheoryLab: React.FC = () => {
  const [myMove, setMyMove] = useState<'C' | 'D'>('C');
  const [oppMove, setOppMove] = useState<'C' | 'D'>('D');

  const payoffs: Record<string, [number, number]> = {
    CC: [3, 3],
    CD: [0, 5],
    DC: [5, 0],
    DD: [1, 1],
  };
  const [p1, p2] = payoffs[`${myMove}${oppMove}`];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-xs font-semibold mb-1.5">Nước đi của Bạn</div>
          <div className="flex gap-2">
            <button
              onClick={() => setMyMove('C')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                myMove === 'C' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              Hợp tác (Im lặng)
            </button>
            <button
              onClick={() => setMyMove('D')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                myMove === 'D' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              Phản bội (Tố cáo)
            </button>
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold mb-1.5">Nước đi của Đối thủ</div>
          <div className="flex gap-2">
            <button
              onClick={() => setOppMove('C')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                oppMove === 'C' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              Hợp tác (Im lặng)
            </button>
            <button
              onClick={() => setOppMove('D')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                oppMove === 'D' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              Phản bội (Tố cáo)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        {(['CC', 'CD', 'DC', 'DD'] as const).map((cell) => {
          const active = `${myMove}${oppMove}` === cell;
          const [a, b] = payoffs[cell];
          const isNash = cell === 'DD';
          return (
            <div
              key={cell}
              className={`p-3 rounded-xl border transition ${
                active
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 ring-2 ring-amber-400'
                  : 'border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 opacity-70'
              }`}
            >
              <div className="font-mono font-bold">
                ({cell[0]}, {cell[1]}) → Bạn: +{a} | Đối thủ: +{b}
              </div>
              {isNash && <div className="text-[11px] text-rose-600 font-semibold mt-1">★ Cân bằng Nash (Bế tắc)</div>}
              {cell === 'CC' && <div className="text-[11px] text-emerald-600 font-semibold mt-1">Tối ưu tập thể (Tổng = 6)</div>}
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
        Kết quả hiện tại: Bạn nhận <strong>+{p1}</strong>, Đối thủ nhận <strong>+{p2}</strong>.{' '}
        {myMove === 'C' && oppMove === 'C'
          ? 'Tuyệt vời nhưng mong manh: chỉ cần 1 bên phản bội sẽ ăn ngay +5!'
          : myMove === 'D' && oppMove === 'D'
          ? 'Đây là Cân bằng Nash: không bên nào tự đổi nước đi được vì sẽ tụt từ +1 xuống 0!'
          : 'Kẻ phản bội thắng áp đảo trong trò chơi 1 lượt duy nhất.'}
      </div>
    </div>
  );
};

// 12. Evolution of Cooperation (Axelrod Iterated Tournament)
export const CooperationLab: React.FC = () => {
  const [oppType, setOppType] = useState<'tft' | 'alwaysD' | 'grim' | 'alwaysC'>('tft');
  const [noise, setNoise] = useState(0);

  const rounds = 12;
  let scoreTFT = 0;
  let scoreOpp = 0;
  let prevTFT: 'C' | 'D' = 'C';
  let prevOpp: 'C' | 'D' = 'C';
  let grimTriggered = false;
  const history: Array<{ r: number; a: 'C' | 'D'; b: 'C' | 'D' }> = [];

  for (let r = 1; r <= rounds; r++) {
    let moveA: 'C' | 'D' = r === 1 ? 'C' : prevOpp;
    if (noise > 0 && r === 5) moveA = 'D'; // deterministic simulated misunderstanding at round 5 when noise > 0

    let moveB: 'C' | 'D' = 'C';
    if (oppType === 'alwaysD') moveB = 'D';
    else if (oppType === 'alwaysC') moveB = 'C';
    else if (oppType === 'tft') moveB = r === 1 ? 'C' : prevTFT;
    else if (oppType === 'grim') {
      if (prevTFT === 'D') grimTriggered = true;
      moveB = grimTriggered ? 'D' : 'C';
    }

    if (moveA === 'C' && moveB === 'C') {
      scoreTFT += 3;
      scoreOpp += 3;
    } else if (moveA === 'D' && moveB === 'C') {
      scoreTFT += 5;
    } else if (moveA === 'C' && moveB === 'D') {
      scoreOpp += 5;
    } else {
      scoreTFT += 1;
      scoreOpp += 1;
    }
    history.push({ r, a: moveA, b: moveB });
    prevTFT = moveA;
    prevOpp = moveB;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['tft', 'Tit-for-Tat (Ăn miếng trả miếng)'],
            ['alwaysD', 'Luôn Phản bội'],
            ['grim', 'Grim Trigger (Thù dai mãi mãi)'],
            ['alwaysC', 'Luôn Hợp tác (Ngây thơ)'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setOppType(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              oppType === k ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            Đối thủ: {label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
        <span>Chèn 1 sự cố hiểu lầm ở Lượt 5 (Nhiễu thực tế)</span>
        <button
          onClick={() => setNoise(noise === 0 ? 1 : 0)}
          className={`px-3 py-1 rounded font-semibold cursor-pointer ${
            noise > 0 ? 'bg-amber-600 text-white' : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          {noise > 0 ? 'Đang bật Nhiễu Lượt 5' : 'Tắt Nhiễu'}
        </button>
      </div>

      <div className="grid grid-cols-12 gap-1">
        {history.map((h) => (
          <div key={h.r} className="text-center p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-[10px] text-slate-400">#{h.r}</div>
            <div className={`text-xs font-mono font-bold ${h.a === 'C' ? 'text-emerald-600' : 'text-rose-600'}`}>{h.a}</div>
            <div className={`text-xs font-mono font-bold ${h.b === 'C' ? 'text-emerald-600' : 'text-rose-600'}`}>{h.b}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-xs text-slate-500">Tổng điểm Tit-for-Tat (12 lượt)</div>
          <div className="text-2xl font-mono font-bold text-emerald-600">{scoreTFT}</div>
        </div>
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Tổng điểm Đối thủ</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{scoreOpp}</div>
        </div>
      </div>
    </div>
  );
};

// 13. How Money Is Created (BoE 2014 Ledger Simulator)
export const MoneyCreationLab: React.FC = () => {
  const [cash, setCash] = useState(30); // Billion VND/GBP unit
  const [deposits, setDeposits] = useState(100);
  const [loans, setLoans] = useState(100);

  const broadMoney = cash + deposits;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setLoans((l) => l + 50);
            setDeposits((d) => d + 50);
          }}
          className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
        >
          + Ngân hàng duyệt khoản vay mới (+50)
        </button>
        <button
          onClick={() => {
            if (loans >= 30 && deposits >= 30) {
              setLoans((l) => l - 30);
              setDeposits((d) => d - 30);
            }
          }}
          className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
        >
          − Khách hàng trả bớt nợ gốc (−30)
        </button>
        <button
          onClick={() => setCash((c) => c + 10)}
          className="px-3 py-2 rounded-lg bg-slate-700 text-white text-xs font-semibold cursor-pointer"
        >
          + NHTW in tiền mặt (+10)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
          <div className="text-xs font-bold text-slate-500 mb-2">TÀI SẢN NGÂN HÀNG (Assets)</div>
          <div className="flex justify-between text-sm font-mono">
            <span>Khoản vay khách hàng (Loans):</span>
            <strong className="text-blue-600">{loans}</strong>
          </div>
          <div className="flex justify-between text-sm font-mono mt-1">
            <span>Tiền mặt dự trữ:</span>
            <strong>{cash}</strong>
          </div>
        </div>
        <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
          <div className="text-xs font-bold text-slate-500 mb-2">NỢ PHẢI TRẢ (Liabilities = Tiền gửi dân)</div>
          <div className="flex justify-between text-sm font-mono">
            <span>Tiền gửi ngân hàng (Deposits):</span>
            <strong className="text-emerald-600">{deposits}</strong>
          </div>
          <div className="flex justify-between text-sm font-mono mt-1">
            <span>Tổng cung tiền rộng (M2):</span>
            <strong className="text-amber-600">{broadMoney} ({Math.round((deposits / broadMoney) * 100)}% bút toán)</strong>
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Quan sát theo BoE (2014): Mỗi lần bấm duyệt vay +50, cả cột Tài sản (Khoản vay) và cột Tiền gửi mới cùng tăng +50 ngay lập tức. Khi trả nợ gốc, tiền đó biến mất khỏi lưu thông!
      </p>
    </div>
  );
};

// 14. Incentive Design (Gneezy & Rustichini Daycare Fine 2000)
export const IncentiveLab: React.FC = () => {
  const [phase, setPhase] = useState<'baseline' | 'fine' | 'removed'>('baseline');
  const data = {
    baseline: {
      title: 'Tuần 1–4: Chưa phạt tiền (Chỉ có Áy náy đạo đức)',
      lateCount: 8,
      norm: 'Chuẩn mực Xã hội (Social Norm)',
      note: 'Phụ huynh thấy có lỗi với cô giáo nên cố gắng đón đúng giờ (~8 ca trễ/tuần).',
    },
    fine: {
      title: 'Tuần 5–16: Phạt 10 Shekel (~$3) khi trễ >10 phút',
      lateCount: 19,
      norm: 'Giao dịch Thị trường (Market Norm)',
      note: 'Số ca đi trễ tăng hơn GẤP ĐÔI! Tiền phạt biến sự áy náy thành "phí giữ trẻ ngoài giờ giá rẻ".',
    },
    removed: {
      title: 'Tuần 17–20: Gỡ bỏ hoàn toàn tiền phạt',
      lateCount: 18,
      norm: 'Chuẩn mực đã vỡ vĩnh viễn!',
      note: 'Bỏ tiền phạt không làm số ca trễ giảm xuống 8 như cũ — vì cảm giác tội lỗi ban đầu đã bị phá hủy.',
    },
  }[phase];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ['baseline', '1. Chưa phạt'],
            ['fine', '2. Phạt $3'],
            ['removed', '3. Bỏ phạt'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setPhase(k)}
            className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
              phase === k ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold">{data.title}</span>
          <span className="text-xs px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-semibold">{data.norm}</span>
        </div>
        <div className="text-3xl font-mono font-bold text-rose-600">{data.lateCount} ca trễ / tuần</div>
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${(data.lateCount / 24) * 100}%` }} />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{data.note}</p>
      </div>
    </div>
  );
};

// 15. Attention Economics (Herbert Simon 1971)
export const AttentionLab: React.FC = () => {
  const [infoVolume, setInfoVolume] = useState(80);
  const [varReward, setVarReward] = useState(75);

  const deepFocus = Math.max(5, Math.round(100 - infoVolume * 0.55 - varReward * 0.4));
  const adRevenue = Math.round((infoVolume * 0.4 + varReward * 0.6) * 1.2);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Lượng thông báo &amp; Nội dung mới/phút</span>
            <span>{infoVolume}%</span>
          </div>
          <input type="range" min={10} max={100} value={infoVolume} onChange={(e) => setInfoVolume(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Cường độ Phần thưởng Biến thiên (Kéo mới / Video ngắn)</span>
            <span>{varReward}%</span>
          </div>
          <input type="range" min={10} max={100} value={varReward} onChange={(e) => setVarReward(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Chú ý Sâu còn lại của Bạn</div>
          <div className="text-2xl font-mono font-bold text-emerald-600">{deepFocus}%</div>
        </div>
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-amber-700 dark:text-amber-300">Doanh thu Quảng cáo Nền tảng</div>
          <div className="text-2xl font-mono font-bold text-amber-600">${adRevenue} CPM</div>
        </div>
      </div>
    </div>
  );
};

// 16. Power Laws (Gaussian vs Power Law / Zipf)
export const PowerLawsLab: React.FC = () => {
  const [dist, setDist] = useState<'bell' | 'power'>('power');
  const bellBars = [12, 28, 56, 85, 100, 85, 56, 28, 12];
  const powerBars = [100, 50, 33, 25, 20, 16, 14, 12, 11];
  const bars = dist === 'bell' ? bellBars : powerBars;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setDist('bell')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            dist === 'bell' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Hình Chuông (Chiều cao, Điểm thi)
        </button>
        <button
          onClick={() => setDist('power')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            dist === 'power' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Quy luật Lũy thừa / Zipf (Tài sản, Lượt xem)
        </button>
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="h-36 flex items-end gap-2 pt-4">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full rounded-t transition-all duration-300 ${dist === 'power' ? 'bg-rose-500' : 'bg-blue-500'}`}
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] font-mono text-slate-500">#{i + 1}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-3">
          {dist === 'power'
            ? 'Định luật Zipf / Pareto: Hạng #1 (100%) gấp đôi hạng #2 (50%), gấp 3 lần hạng #3 (33%). Top đầu chiếm phần lớn giá trị toàn hệ thống!'
            : 'Phân phối chuẩn: Phần lớn tập trung quanh giá trị trung bình; không có ngoại lệ gấp trăm lần.'}
        </p>
      </div>
    </div>
  );
};

// 17. Psychology of Risk (Prospect Theory Value Function)
export const ProspectTheoryLab: React.FC = () => {
  const [amount, setAmount] = useState(100);
  const [lambda, setLambda] = useState(2.25);

  const gainVal = Math.pow(amount, 0.88);
  const lossVal = -lambda * Math.pow(amount, 0.88);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Số tiền biến động (±x)</span>
            <span>${amount}</span>
          </div>
          <input type="range" min={10} max={500} step={10} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Hệ số né tránh thua lỗ (λ)</span>
            <span>{lambda.toFixed(2)}×</span>
          </div>
          <input type="range" min={1} max={3.5} step={0.25} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-xs text-emerald-700 dark:text-emerald-300">Niềm vui khi LÃI +${amount}</div>
          <div className="text-2xl font-mono font-bold text-emerald-600">+{gainVal.toFixed(1)} đv</div>
        </div>
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40">
          <div className="text-xs text-rose-700 dark:text-rose-300">Nỗi đau khi LỖ −${amount}</div>
          <div className="text-2xl font-mono font-bold text-rose-600">{lossVal.toFixed(1)} đv</div>
        </div>
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-300">
        Để bù đắp nỗi đau mất <strong>${amount}</strong> (tại λ = {lambda.toFixed(2)}), bạn cần thắng khoảng{' '}
        <strong className="text-emerald-600">${Math.round(amount * Math.pow(lambda, 1 / 0.88))}</strong> để cảm xúc cân bằng về 0!
      </div>
    </div>
  );
};

// 18. Economics of Luxury (Veblen Curve)
export const LuxuryLab: React.FC = () => {
  const [price, setPrice] = useState(5000);
  const [discountPct, setDiscountPct] = useState(0);

  const exclusivity = Math.max(5, Math.min(100, Math.round((price / 100) * (1 - discountPct / 70))));
  const veblenDemand = discountPct > 15 ? Math.max(10, 95 - discountPct * 1.6) : Math.min(98, 25 + (price / 10000) * 70);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Giá niêm yết túi xách</span>
            <span>${price.toLocaleString()}</span>
          </div>
          <input type="range" min={500} max={15000} step={500} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>Tỷ lệ Flash Sale / Giảm giá</span>
            <span>{discountPct}%</span>
          </div>
          <input type="range" min={0} max={60} step={5} value={discountPct} onChange={(e) => setDiscountPct(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-slate-500">Hào quang Khan hiếm (Veblen Signal)</div>
          <div className="text-2xl font-mono font-bold text-amber-600">{exclusivity}/100</div>
        </div>
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Sức hút với Giới siêu giàu</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{Math.round(veblenDemand)}/100</div>
        </div>
      </div>
      {discountPct > 15 && (
        <div className="text-xs text-rose-600 font-medium">
          ⚠️ Cảnh báo Kapferer: Giảm giá &gt;15% phá hủy giá trị biểu tượng, khiến khách hàng cốt lõi bỏ đi!
        </div>
      )}
    </div>
  );
};

// 19. Dutch Tulip Bubble (Mackay Myth vs Goldgar Archive)
export const TulipLab: React.FC = () => {
  const [lens, setLens] = useState<'mackay' | 'goldgar'>('goldgar');
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setLens('mackay')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            lens === 'mackay' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Góc nhìn Charles Mackay (1841)
        </button>
        <button
          onClick={() => setLens('goldgar')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            lens === 'goldgar' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Hồ sơ Lưu trữ Anne Goldgar (2007)
        </button>
      </div>

      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 space-y-2">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
            <div className="text-[11px] text-slate-500">Người tham gia</div>
            <div className="font-bold text-xs mt-1">{lens === 'mackay' ? 'Toàn dân từ quý tộc tới quét ống khói' : 'Chủ yếu nhóm nhỏ thương nhân giàu'}</div>
          </div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
            <div className="text-[11px] text-slate-500">Phá sản do Tulip</div>
            <div className="font-bold text-xs mt-1">{lens === 'mackay' ? 'Hàng nghìn người khuynh gia bại sản' : 'Gần như bằng 0 trong văn khố'}</div>
          </div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">
            <div className="text-[11px] text-slate-500">Kinh tế Hà Lan 1637</div>
            <div className="font-bold text-xs mt-1">{lens === 'mackay' ? 'Sụp đổ vào suy thoái nặng' : 'Thời Hoàng kim vẫn tiếp tục phát triển'}</div>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
          {lens === 'mackay'
            ? 'Mackay chép lại các bài thơ và truyền đơn châm biếm năm 1637 như thể đó là sự thật báo chí.'
            : 'Anne Goldgar kiểm tra sổ công chứng tại Haarlem & Amsterdam: đa số hợp đồng tương lai được hủy với mức bồi thường nhẹ ~3.5–10%.'}
        </p>
      </div>
    </div>
  );
};

// 20. Japan's Lost Decades (Richard Koo Balance Sheet Recession)
export const JapanLab: React.FC = () => {
  const [policy, setPolicy] = useState<'monetaryOnly' | 'fiscalSupport'>('fiscalSupport');
  const [years, setYears] = useState(10);

  const privateDebtPct = Math.max(20, 100 - years * 6);
  const gdpIndex = policy === 'monetaryOnly' ? Math.max(65, 100 - years * 2.8) : Math.round(100 + years * 0.6);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setPolicy('monetaryOnly')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            policy === 'monetaryOnly' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Chỉ hạ Lãi suất 0% + Thắt lưng buộc bụng
        </button>
        <button
          onClick={() => setPolicy('fiscalSupport')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            policy === 'fiscalSupport' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Kích thích Tài khóa Chính phủ (Richard Koo)
        </button>
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Số năm sau cú sập Nikkei 1989 (38,915 điểm)</span>
          <span>Năm +{years}</span>
        </div>
        <input type="range" min={1} max={15} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40">
          <div className="text-xs text-slate-500">Nợ xấu Bảng cân đối Tư nhân</div>
          <div className="text-2xl font-mono font-bold text-amber-600">{privateDebtPct}%</div>
        </div>
        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40">
          <div className="text-xs text-slate-500">Chỉ số GDP duy trì (Gốc 100)</div>
          <div className="text-2xl font-mono font-bold text-blue-600">{gdpIndex}</div>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {policy === 'monetaryOnly'
          ? 'Khi doanh nghiệp âm vốn chỉ lo trả nợ, lãi suất 0% không dụ được ai vay — cắt chi tiêu công sẽ đẩy GDP sụt sâu thành Đại suy thoái!'
          : 'Nhà nước vay khoản tiền doanh nghiệp đang tích góp trả nợ để chi tiêu công, giữ GDP ổn định suốt quá trình sửa bảng cân đối.'}
      </p>
    </div>
  );
};

// 21. Anatomy of a Financial Bubble (Minsky-Kindleberger 5 Stages)
export const BubbleLab: React.FC = () => {
  const stages = [
    { name: '1. Displacement', price: 115, debt: 'Hedge (An toàn)', desc: 'Phát minh mới hoặc lãi suất thấp tạo cơ hội tăng trưởng thực.' },
    { name: '2. Boom (Bùng nổ)', price: 185, debt: 'Speculative (Đảo nợ)', desc: 'Giá tăng kéo tín dụng ngân hàng nới lỏng theo.' },
    { name: '3. Euphoria (Hưng phấn)', price: 340, debt: 'Ponzi (Sống nhờ giá tăng)', desc: '"Lần này khác trước!" — Người không chuyên tràn vào dùng đòn bẩy tối đa.' },
    { name: '4. Khoảnh khắc Minsky (Hoảng loạn)', price: 170, debt: 'Vỡ thanh khoản', desc: 'Người trong cuộc chốt lời; bán tháo dây chuyền xảy ra đồng loạt.' },
    { name: '5. Contagion (Lây lan)', price: 95, debt: 'Đóng băng tín dụng', desc: 'Ngân hàng siết nợ, cần Ngân hàng Trung ương làm Người cho vay cuối cùng.' },
  ];
  const [idx, setIdx] = useState(2);
  const current = stages[idx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, i) => (
          <button
            key={s.name}
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              idx === i ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60">
        <div className="flex items-end gap-2 h-28 mb-3">
          {stages.map((s, i) => (
            <div key={s.name} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full rounded-t transition-all ${
                  i === idx ? 'bg-rose-600' : i < idx ? 'bg-amber-400/70' : 'bg-slate-300 dark:bg-slate-700'
                }`}
                style={{ height: `${(s.price / 360) * 100}%` }}
              />
              <span className="text-[10px] font-mono">GĐ {i + 1}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Chỉ số giá: <strong>{current.price}</strong></span>
          <span>Cấu trúc nợ: <strong className="text-rose-600">{current.debt}</strong></span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{current.desc}</p>
      </div>
    </div>
  );
};

// 22. How Auction Houses Work (Vickrey & Winner's Curse)
export const AuctionLab: React.FC = () => {
  const [format, setFormat] = useState<'vickrey' | 'first'>('vickrey');
  const [myBid, setMyBid] = useState(100);
  const myTrueVal = 100;
  const secondHighest = 82;

  const won = myBid > secondHighest;
  const paid = format === 'vickrey' ? secondHighest : myBid;
  const profit = won ? myTrueVal - paid : 0;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setFormat('vickrey')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            format === 'vickrey' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Đấu giá Vickrey (Giá thứ hai — 1961)
        </button>
        <button
          onClick={() => setFormat('first')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            format === 'first' ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          Đấu giá Kín Giá thứ nhất
        </button>
      </div>
      <div>
        <div className="flex justify-between text-xs font-mono mb-1">
          <span>Giá trị thật với riêng bạn: ${myTrueVal} | Giá bạn đặt trong phong bì:</span>
          <strong>${myBid}</strong>
        </div>
        <input type="range" min={60} max={130} step={2} value={myBid} onChange={(e) => setMyBid(Number(e.target.value))} className="w-full" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-[11px] text-slate-500">Đối thủ cao nhất</div>
          <div className="font-mono font-bold">${secondHighest}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
          <div className="text-[11px] text-slate-500">Số tiền bạn phải trả</div>
          <div className="font-mono font-bold text-blue-600">{won ? `$${paid}` : 'Không mua'}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
          <div className="text-[11px] text-slate-500">Thặng dư (Lãi tâm lý)</div>
          <div className={`font-mono font-bold ${profit < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {won ? (profit >= 0 ? `+$${profit}` : `-$${Math.abs(profit)} (Hớ!)`) : '$0'}
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        {format === 'vickrey'
          ? 'Trong Vickrey, đặt đúng $100 giúp bạn thắng khi đối thủ trả $82 và chỉ phải trả $82 (+$18 thặng dư). Đặt cao hơn $100 có thể làm bạn lỗ nặng!'
          : 'Trong Giá thứ nhất, đặt đúng $100 khiến thặng dư = 0; bạn buộc phải "tính toán ẩn giá" (bid shading) thấp hơn $100.'}
      </p>
    </div>
  );
};
