import React, { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ALL_TOPICS, TOPIC_MAP } from '../data/topics';
import type { TopicDomain, TopicEntry } from '../types/topic';

const DOMAINS: TopicDomain[] = [
  'Tâm lý & Nhận thức',
  'Kinh tế & Tài chính',
  'Quyền lực & Xã hội',
  'Lịch sử & Văn minh',
  'Khoa học & Ngôn ngữ',
];

export const KnowledgeGraphView: React.FC<{
  masteredIds: string[];
  onSelectTopic: (topic: TopicEntry) => void;
}> = ({ masteredIds, onSelectTopic }) => {
  const [focusedId, setFocusedId] = useState<string>('mimetic-desire');

  // Arrange 5 columns with zero overlap — clean SVG coordinates 1150x640
  const { grouped, positions } = useMemo(() => {
    const grp: Record<TopicDomain, TopicEntry[]> = {
      'Tâm lý & Nhận thức': [],
      'Kinh tế & Tài chính': [],
      'Quyền lực & Xã hội': [],
      'Lịch sử & Văn minh': [],
      'Khoa học & Ngôn ngữ': [],
    };
    ALL_TOPICS.forEach((t) => grp[t.domain].push(t));

    const pos: Record<string, { x: number; y: number }> = {};
    const colXs = [115, 345, 575, 805, 1035];
    DOMAINS.forEach((dom, colIdx) => {
      const items = grp[dom];
      items.forEach((t, rowIdx) => {
        pos[t.id] = {
          x: colXs[colIdx],
          y: 78 + rowIdx * 52,
        };
      });
    });

    return { grouped: grp, positions: pos };
  }, []);

  const focusedTopic = TOPIC_MAP[focusedId] || ALL_TOPICS[0];

  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    focusedTopic.connections.forEach((c) => set.add(c.targetId));
    ALL_TOPICS.forEach((t) => {
      if (t.connections.some((c) => c.targetId === focusedTopic.id)) set.add(t.id);
    });
    return set;
  }, [focusedTopic]);

  return (
    <section className="bg-[#f5f5f7] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="text-[14px] font-semibold text-[#0066cc]">One Tab Becomes Twenty</div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.02em] leading-[1.1] text-[#1d1d1f]">
            Bản đồ kết nối 48 chủ đề.
          </h2>
          <p className="text-[17px] text-[#333333] leading-[1.44]">
            Nhấp vào bất kỳ chủ đề nào trong 5 cột lĩnh vực để nhìn rõ những dây chuyền nhân quả nối liền Tâm lý, Kinh tế, Quyền lực, Lịch sử và Khoa học.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Clean 5-Column Architecture SVG Map (Zero overlap!) */}
          <div className="xl:col-span-8 bg-white rounded-[18px] border border-[#e0e0e0] p-4 sm:p-6 overflow-x-auto">
            <svg viewBox="0 0 1150 675" className="w-full min-w-[820px] h-auto select-none">
              {/* Column Headers */}
              {DOMAINS.map((dom, idx) => (
                <text
                  key={dom}
                  x={115 + idx * 230}
                  y={32}
                  textAnchor="middle"
                  fill="#7a7a7a"
                  fontSize="12"
                  fontWeight="600"
                >
                  {dom.toUpperCase()} ({grouped[dom].length})
                </text>
              ))}

              {/* Curved Bezier Links for Focused Node Only (Clean, zero spaghetti!) */}
              {ALL_TOPICS.map((t) =>
                t.connections.map((conn) => {
                  const isActive = t.id === focusedTopic.id || conn.targetId === focusedTopic.id;
                  if (!isActive) return null;
                  const a = positions[t.id];
                  const b = positions[conn.targetId];
                  if (!a || !b) return null;
                  const mx = (a.x + b.x) / 2;
                  const my = Math.min(a.y, b.y) - 35;
                  return (
                    <path
                      key={`${t.id}-${conn.targetId}`}
                      d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`}
                      fill="none"
                      stroke="#0066cc"
                      strokeWidth="2.2"
                      strokeOpacity="0.85"
                    />
                  );
                })
              )}

              {/* Pill Nodes */}
              {ALL_TOPICS.map((t) => {
                const p = positions[t.id];
                const isFocus = t.id === focusedTopic.id;
                const isNeighbor = connectedIds.has(t.id);
                const isMastered = masteredIds.includes(t.id);
                const label = t.originalTitle.replace(/^the /, '');
                const shortLabel = label.length > 22 ? `${label.slice(0, 20)}…` : label;

                return (
                  <g
                    key={t.id}
                    onClick={() => setFocusedId(t.id)}
                    onDoubleClick={() => onSelectTopic(t)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={p.x - 98}
                      y={p.y - 18}
                      width="196"
                      height="36"
                      rx="18"
                      fill={isFocus ? '#0066cc' : isNeighbor ? '#fafafc' : '#ffffff'}
                      stroke={isFocus ? '#0066cc' : isNeighbor ? '#0066cc' : '#e0e0e0'}
                      strokeWidth={isFocus || isNeighbor ? '1.8' : '1'}
                    />
                    <text
                      x={p.x}
                      y={p.y + 4}
                      textAnchor="middle"
                      fill={isFocus ? '#ffffff' : isNeighbor ? '#0066cc' : '#1d1d1f'}
                      fontSize="12"
                      fontWeight={isFocus || isNeighbor ? '600' : '400'}
                    >
                      {isMastered ? `✓ ${shortLabel}` : shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Inspector Card */}
          <div className="xl:col-span-4 bg-white rounded-[18px] border border-[#e0e0e0] p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                  {focusedTopic.tier === 'worldview' ? 'Worldview Patch' : 'Goldmine'} • #{focusedTopic.order}
                </span>
                {masteredIds.includes(focusedTopic.id) && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0066cc]">
                    <Check className="w-3.5 h-3.5" /> Đã nắm vững
                  </span>
                )}
              </div>
              <h3 className="text-[24px] font-semibold tracking-tight text-[#1d1d1f] leading-[1.2]">
                {focusedTopic.viTitle}
              </h3>
              <div className="text-[14px] text-[#7a7a7a] font-mono">{focusedTopic.originalTitle}</div>
              <p className="text-[15px] text-[#333333] leading-[1.45] pt-1">{focusedTopic.coreThesis}</p>
            </div>

            <button
              onClick={() => onSelectTopic(focusedTopic)}
              className="apple-btn-primary w-full flex items-center justify-center gap-2"
            >
              <span>Mở Phòng Học &amp; Thí Nghiệm</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-4 border-t border-[#f0f0f0] space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                Mở tiếp sang chủ đề liên quan
              </div>
              {focusedTopic.connections.map((conn) => {
                const target = TOPIC_MAP[conn.targetId];
                if (!target) return null;
                return (
                  <button
                    key={conn.targetId}
                    onClick={() => setFocusedId(target.id)}
                    className="w-full text-left p-3.5 rounded-[11px] bg-[#f5f5f7] hover:bg-[#e8e8ed] transition cursor-pointer"
                  >
                    <div className="text-[14px] font-semibold text-[#0066cc]">{target.viTitle}</div>
                    <div className="text-[13px] text-[#333333] mt-0.5 leading-snug">{conn.reason}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
