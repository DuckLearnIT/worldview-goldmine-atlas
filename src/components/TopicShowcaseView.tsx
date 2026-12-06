import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ExternalLink } from 'lucide-react';
import { DEEP_DIVE_MAP } from '../data/deepDive';
import { ALL_TOPICS, TOPIC_MAP } from '../data/topics';
import type { TopicEntry } from '../types/topic';
import { TopicGlyph } from './TopicGlyph';
import { VisualModelDiagram } from './VisualModelDiagram';
import { TopicLab } from './labs/TopicLab';

/**
 * Full-bleed Apple Deep-Dive Learning Showcase (no quizzes):
 * 1. Sticky Frosted Sub-Nav + Chapter Anchor Jump Pills
 * 2. Pure White Hero (#ffffff): Origin Context + Core Thesis + Visual Mechanism Diagram
 * 3. Parchment Tile (#f5f5f7): Complete Deep-Dive Pillars (all sub-concepts + concrete examples) & Historical Timeline
 * 4. Near-Black Interactive Lab Pedestal (#272729): Hands-on Simulator
 * 5. Pure White Specs (#ffffff): Empirical Numbers + 3 Real-World Lenses + Myth vs Reality
 * 6. Near-Black 2 Academic Depth (#2a2a2c): Limits & Scholarly Debates + Practical Mastery + Verified Primary Sources + Related Topics
 */
export const TopicShowcaseView: React.FC<{
  topic: TopicEntry;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
  onSelectTopic: (topic: TopicEntry) => void;
  onBack: () => void;
}> = ({ topic, isMastered, onToggleMastered, onSelectTopic, onBack }) => {
  const deep = DEEP_DIVE_MAP[topic.id];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  const currentIdx = ALL_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? ALL_TOPICS[currentIdx - 1] : null;
  const nextTopic = currentIdx < ALL_TOPICS.length - 1 ? ALL_TOPICS[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      {/* Sticky Frosted Sub-Nav (52px) */}
      <div className="sticky top-[44px] z-30 h-[52px] apple-frosted-bar border-b border-[#e0e0e0]">
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBack}
              className="text-[14px] text-[#0066cc] hover:underline font-normal flex items-center gap-1 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Tất cả 48 chủ đề</span>
            </button>
            <span className="text-[#d2d2d7] hidden sm:inline">|</span>
            <span className="text-[17px] sm:text-[19px] font-semibold tracking-tight truncate hidden sm:inline">
              {topic.viTitle}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[12px] font-mono text-[#7a7a7a] hidden md:inline">
              Bài {currentIdx + 1} / {ALL_TOPICS.length}
            </span>
            <button
              onClick={() => onToggleMastered(topic.id)}
              className={`rounded-full px-4 py-1.5 text-[14px] font-normal flex items-center gap-1.5 cursor-pointer transition active:scale-95 ${
                isMastered
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-[#0066cc] text-white hover:bg-[#0071e3]'
              }`}
            >
              {isMastered && <Check className="w-3.5 h-3.5" />}
              <span>{isMastered ? 'Đã hiểu sâu' : 'Đánh dấu đã hiểu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* BAND 1: Pure White Hero + Origin Context + Visual Diagram (#ffffff) */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[14px] font-semibold text-[#0066cc]">
                {topic.tier === 'worldview' ? 'WORLDVIEW PATCH' : 'GOLDMINE'} • #{topic.order} • {topic.domain}
              </div>
              <h1
                id="topic-studio-title"
                className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.02em] leading-[1.08] text-[#1d1d1f]"
              >
                {topic.viTitle}
              </h1>
              <p className="text-[19px] sm:text-[21px] font-normal text-[#333333] leading-[1.38]">
                {topic.subtitle}
              </p>
              <div className="text-[13px] font-mono text-[#7a7a7a]">
                Tên gốc trong Tier List: “{topic.originalTitle}”
              </div>
            </div>

            <div className="w-28 h-28 rounded-[18px] bg-[#f5f5f7] border border-[#e0e0e0] flex items-center justify-center shrink-0">
              <TopicGlyph topicId={topic.id} />
            </div>
          </div>

          {/* Chapter Quick Jump Bar */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#f0f0f0]">
            {[
              ['#sec-origin', '1. Bối cảnh & Sơ đồ'],
              ['#sec-pillars', '2. Toàn bộ Hệ thống Lý thuyết'],
              ['#sec-timeline', '3. Dòng thời gian'],
              ['#sec-lab', '4. Phòng Thí Nghiệm'],
              ['#sec-evidence', '5. Thực chứng & Đời thực'],
              ['#sec-limits', '6. Giới hạn & Tài liệu Gốc'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3.5 py-1.5 text-[13px] bg-[#f5f5f7] text-[#1d1d1f] hover:text-[#0066cc] border border-[#e0e0e0] no-underline transition"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Origin & Core Thesis */}
          <div id="sec-origin" className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="rounded-[18px] border border-[#e0e0e0] bg-[#fafafc] p-6 space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#0066cc]">
                Bối cảnh &amp; Câu hỏi Khởi nguồn
              </div>
              <p className="text-[16px] leading-[1.55] text-[#1d1d1f]">
                {deep ? deep.originContext : topic.coreThesis}
              </p>
            </div>
            <div className="rounded-[18px] border border-[#e0e0e0] bg-[#fafafc] p-6 space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                Luận điểm Trung tâm
              </div>
              <p className="text-[16px] leading-[1.55] text-[#1d1d1f]">{topic.coreThesis}</p>
            </div>
          </div>

          <VisualModelDiagram model={topic.visualModel} />
        </div>
      </section>

      {/* BAND 2: Parchment Full Deep-Dive Pillars + Timeline (#f5f5f7) */}
      {deep && (
        <section id="sec-pillars" className="bg-[#f5f5f7] text-[#1d1d1f] py-16 sm:py-20">
          <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="space-y-2">
              <div className="text-[14px] font-semibold text-[#0066cc]">Giải phẫu Trọn vẹn Chủ đề</div>
              <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-[-0.02em] leading-[1.1]">
                Mọi khái niệm &amp; cơ chế cốt lõi cần biết.
              </h2>
              <p className="text-[17px] text-[#333333]">
                Không dừng ở một ý nổi bật — dưới đây là toàn bộ khung kiến thức đầy đủ của chủ đề này.
              </p>
            </div>

            <div className="space-y-5">
              {deep.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="bg-white rounded-[18px] border border-[#e0e0e0] p-6 sm:p-8 space-y-4"
                >
                  <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[#1d1d1f]">
                    {pillar.title}
                  </h3>
                  <p className="text-[17px] text-[#1d1d1f] leading-[1.55]">{pillar.mechanism}</p>
                  <div className="p-4 rounded-[12px] bg-[#f5f5f7] border-l-4 border-[#0066cc]">
                    <div className="text-[12px] font-semibold uppercase tracking-wide text-[#0066cc] mb-1">
                      Ví dụ &amp; Bằng chứng Cụ thể
                    </div>
                    <p className="text-[15px] text-[#333333] leading-[1.5]">{pillar.concreteExample}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Historical / Experimental Timeline */}
            <div id="sec-timeline" className="space-y-5 pt-4">
              <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#1d1d1f]">
                Dòng thời gian Hình thành &amp; Phát triển
              </h3>
              <div className="bg-white rounded-[18px] border border-[#e0e0e0] divide-y divide-[#f0f0f0]">
                {deep.timeline.map((m) => (
                  <div
                    key={`${m.year}-${m.figure}`}
                    className="p-5 sm:px-7 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                  >
                    <div className="w-32 shrink-0 font-mono text-[14px] font-semibold text-[#0066cc] tabular-nums-apple">
                      {m.year}
                    </div>
                    <div className="sm:w-56 shrink-0 text-[15px] font-semibold text-[#1d1d1f]">{m.figure}</div>
                    <div className="text-[15px] text-[#333333] leading-[1.5]">{m.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BAND 3: Near-Black Interactive Lab Pedestal (#272729) */}
      <section id="sec-lab" className="bg-[#272729] text-white py-16 sm:py-20">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="text-[14px] font-semibold text-[#2997ff]">Phòng Thí Nghiệm Trực Quan</div>
            <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.015em] leading-[1.1] text-white">
              Tự tay điều khiển để cảm nhận cơ chế.
            </h2>
            <p className="text-[17px] text-[#cccccc] leading-[1.44]">{topic.labPrompt}</p>
          </div>

          <div className="bg-white text-[#1d1d1f] rounded-[18px] p-5 sm:p-8 apple-specimen-shadow">
            <TopicLab topicId={topic.id} />
          </div>
        </div>
      </section>

      {/* BAND 4: Pure White Empirical Specs, Lenses & Myth vs Reality (#ffffff) */}
      <section id="sec-evidence" className="bg-white text-[#1d1d1f] py-16 sm:py-20">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-4">
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.015em]">
              Số liệu Thực chứng &amp; Ứng dụng Đời thực.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {topic.keyMetrics.map((m) => (
                <div key={m.label} className="bg-[#f5f5f7] rounded-[18px] border border-[#e0e0e0] p-6">
                  <div className="text-[28px] font-semibold tracking-tight text-[#1d1d1f] tabular-nums-apple">
                    {m.stat}
                  </div>
                  <div className="text-[14px] font-semibold text-[#0066cc] mt-1">{m.label}</div>
                  <p className="text-[14px] text-[#333333] mt-2 leading-[1.43]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topic.seeItEverywhere.map((lens) => (
              <div key={lens.context} className="bg-[#f5f5f7] rounded-[18px] border border-[#e0e0e0] p-6">
                <div className="text-[17px] font-semibold text-[#1d1d1f] leading-snug">{lens.context}</div>
                <p className="text-[14px] text-[#333333] mt-2 leading-[1.47]">{lens.insight}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#fafafc] rounded-[18px] border border-[#e0e0e0] p-6">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#7a7a7a] mb-2">
                Lầm tưởng Phổ biến
              </div>
              <p className="text-[17px] text-[#333333] leading-[1.47]">{topic.mythVsReality.myth}</p>
            </div>
            <div className="bg-white rounded-[18px] border-2 border-[#0066cc] p-6">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#0066cc] mb-2">
                Sự thật từ Bằng chứng Gốc
              </div>
              <p className="text-[17px] text-[#1d1d1f] leading-[1.47]">{topic.mythVsReality.reality}</p>
              <p className="text-[12px] text-[#7a7a7a] mt-3 font-mono">{topic.mythVsReality.evidenceNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: Dark Tile 2 — Limits & Debates, Practical Mastery, Primary Sources & Connected Topics (#2a2a2c) */}
      <section id="sec-limits" className="bg-[#2a2a2c] text-white py-16 sm:py-20">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-12">
          {deep && (
            <>
              {/* Limits & Scholarly Debates */}
              <div className="bg-[#252527] rounded-[18px] p-6 sm:p-8 border border-white/10 space-y-4">
                <div className="text-[12px] font-semibold uppercase tracking-wide text-[#2997ff]">
                  Giới hạn, Ngoại lệ &amp; Phản biện Học thuật
                </div>
                <p className="text-[14px] text-[#cccccc]">
                  Để hiểu sâu thật sự (không áp dụng máy móc), bạn cần biết lý thuyết này dừng lại ở đâu và bị giới chuyên môn phản biện điều gì:
                </p>
                <div className="space-y-3">
                  {deep.limitsAndDebates.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-[11px] bg-[#2a2a2c] text-[15px] text-[#ffffff] leading-[1.5]">
                      <span className="font-mono text-[#2997ff] mr-2">0{idx + 1}.</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Synthesis */}
              <div className="rounded-[18px] border border-[#2997ff]/40 bg-[#1d1d1f] p-6 sm:p-8 space-y-2">
                <div className="text-[12px] font-semibold uppercase tracking-wide text-[#2997ff]">
                  Chìa khóa Vận dụng Toàn bài
                </div>
                <p className="text-[18px] font-normal text-white leading-[1.5]">{deep.practicalMastery}</p>
              </div>
            </>
          )}

          {/* Primary Sources */}
          <div className="space-y-4">
            <div className="text-[14px] font-semibold text-[#2997ff]">100% Dựa trên Tài liệu Có thật</div>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.015em] text-white">
              Thư mục Nghiên cứu &amp; Sử liệu Gốc.
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {topic.sources.map((src) => (
                <a
                  key={src.title}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="py-5 flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-1">
                    <div className="text-[12px] font-mono text-[#cccccc]">
                      {src.kind} • {src.author} ({src.year})
                    </div>
                    <div className="text-[17px] font-semibold text-[#2997ff] group-hover:underline">
                      {src.title}
                    </div>
                    <p className="text-[14px] text-[#cccccc] leading-[1.43]">{src.takeaway}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#2997ff] shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </div>

          {/* Connected Rabbit Holes */}
          <div className="space-y-4">
            <h3 className="text-[21px] font-semibold text-white">
              One Tab Becomes Twenty — Học tiếp sang chủ đề liên quan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {topic.connections.map((conn) => {
                const target = TOPIC_MAP[conn.targetId];
                if (!target) return null;
                return (
                  <button
                    key={conn.targetId}
                    onClick={() => onSelectTopic(target)}
                    className="p-5 rounded-[18px] bg-[#252527] border border-white/10 hover:border-[#2997ff] text-left cursor-pointer transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[12px] font-mono text-[#7a7a7a] uppercase">
                        {target.tier === 'worldview' ? 'Worldview' : 'Goldmine'}
                      </div>
                      <div className="text-[17px] font-semibold text-[#2997ff] mt-1">{target.viTitle}</div>
                      <p className="text-[14px] text-[#cccccc] mt-1.5 leading-[1.43]">{conn.reason}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              data-testid="prev-topic-btn"
              disabled={!prevTopic}
              onClick={() => prevTopic && onSelectTopic(prevTopic)}
              className="text-[15px] text-[#2997ff] disabled:opacity-35 flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="truncate max-w-[160px] sm:max-w-[280px]">
                {prevTopic ? prevTopic.viTitle : 'Đầu danh sách'}
              </span>
            </button>

            <button
              data-testid="next-topic-btn"
              disabled={!nextTopic}
              onClick={() => nextTopic && onSelectTopic(nextTopic)}
              className="text-[15px] text-[#2997ff] disabled:opacity-35 flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed hover:underline"
            >
              <span className="truncate max-w-[160px] sm:max-w-[280px]">
                {nextTopic ? nextTopic.viTitle : 'Cuối danh sách'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
