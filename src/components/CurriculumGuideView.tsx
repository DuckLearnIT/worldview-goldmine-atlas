import React, { useState } from 'react';
import { BookOpen, Check, ChevronRight } from 'lucide-react';
import { DEEP_DIVE_MAP } from '../data/deepDive';
import { ALL_TOPICS } from '../data/topics';
import type { TopicDomain, TopicEntry } from '../types/topic';

const DOMAINS: TopicDomain[] = [
  'Tâm lý & Nhận thức',
  'Kinh tế & Tài chính',
  'Quyền lực & Xã hội',
  'Lịch sử & Văn minh',
  'Khoa học & Ngôn ngữ',
];

const DOMAIN_SUMMARY: Record<TopicDomain, string> = {
  'Tâm lý & Nhận thức': 'Cách não bộ tạo ham muốn, viết lại ký ức, đánh giá rủi ro, tự lừa dối và bị đánh lạc hướng.',
  'Kinh tế & Tài chính': 'Cách tiền được tạo ra, thiết kế động lực, bong bóng tài sản, đấu giá và cấu trúc chi phí doanh nghiệp.',
  'Quyền lực & Xã hội': 'Cách đám đông, giáo phái, tuyên truyền, uy quyền, quy hoạch đô thị và gu thẩm mỹ định hình xã hội.',
  'Lịch sử & Văn minh': 'Những đế chế tài chính, con đường giao thương, triết học sống, sự sụp đổ và nguồn gốc phong tục.',
  'Khoa học & Ngôn ngữ': 'Từ phương trình Drake, đồng hồ nguyên tử, bản đồ học tới quy luật lũy thừa và ngôn ngữ nguy cấp.',
};

export const CurriculumGuideView: React.FC<{
  masteredIds: string[];
  onSelectTopic: (topic: TopicEntry) => void;
}> = ({ masteredIds, onSelectTopic }) => {
  const [selectedDomain, setSelectedDomain] = useState<'all' | TopicDomain>('all');

  const visibleDomains = selectedDomain === 'all' ? DOMAINS : [selectedDomain];

  return (
    <section className="bg-[#f5f5f7] py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="text-[14px] font-semibold text-[#0066cc]">Giáo trình Tự học Chuyên sâu</div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.02em] leading-[1.1] text-[#1d1d1f]">
            Lộ trình học hết mọi thứ theo 5 Lĩnh vực.
          </h2>
          <p className="text-[17px] text-[#333333] leading-[1.47]">
            Không có bài kiểm tra hay điểm số. Hãy chọn một lĩnh vực bạn tò mò để đọc trọn vẹn bối cảnh lịch sử, toàn bộ các trụ cột lý thuyết, thí nghiệm trực quan và phản biện học thuật của từng chủ đề.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`rounded-full px-4 py-1.5 text-[14px] cursor-pointer transition border ${
              selectedDomain === 'all'
                ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                : 'bg-white border-[#e0e0e0] text-[#333333]'
            }`}
          >
            Tất cả 5 Lĩnh vực (48)
          </button>
          {DOMAINS.map((d) => {
            const count = ALL_TOPICS.filter((t) => t.domain === d).length;
            return (
              <button
                key={d}
                onClick={() => setSelectedDomain(d)}
                className={`rounded-full px-4 py-1.5 text-[14px] cursor-pointer transition border ${
                  selectedDomain === d
                    ? 'bg-white border-2 border-[#0071e3] text-[#1d1d1f] font-semibold'
                    : 'bg-white border-[#e0e0e0] text-[#333333]'
                }`}
              >
                {d} ({count})
              </button>
            );
          })}
        </div>

        <div className="space-y-8">
          {visibleDomains.map((dom) => {
            const topics = ALL_TOPICS.filter((t) => t.domain === dom);
            const doneCount = topics.filter((t) => masteredIds.includes(t.id)).length;
            return (
              <div key={dom} className="bg-white rounded-[18px] border border-[#e0e0e0] p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#f0f0f0]">
                  <div>
                    <h3 className="text-[24px] font-semibold text-[#1d1d1f] tracking-tight">{dom}</h3>
                    <p className="text-[15px] text-[#333333] mt-1">{DOMAIN_SUMMARY[dom]}</p>
                  </div>
                  <span className="text-[13px] font-mono text-[#0066cc] font-semibold tabular-nums-apple">
                    {doneCount} / {topics.length} đã hiểu sâu
                  </span>
                </div>

                <div className="divide-y divide-[#f0f0f0]">
                  {topics.map((topic) => {
                    const deep = DEEP_DIVE_MAP[topic.id];
                    const isDone = masteredIds.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        onClick={() => onSelectTopic(topic)}
                        className="w-full py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left group cursor-pointer hover:bg-[#fafafc] px-2 -mx-2 rounded-[11px] transition"
                      >
                        <div className="space-y-1.5 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-[#f5f5f7] text-[#333333]">
                              {topic.tier === 'worldview' ? 'Worldview' : 'Goldmine'} #{topic.order}
                            </span>
                            <span className="text-[17px] font-semibold text-[#1d1d1f] group-hover:text-[#0066cc] transition">
                              {topic.viTitle}
                            </span>
                            <span className="text-[13px] font-mono text-[#7a7a7a]">({topic.originalTitle})</span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0066cc]">
                                <Check className="w-3.5 h-3.5" /> Đã hiểu sâu
                              </span>
                            )}
                          </div>
                          {deep && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {deep.pillars.map((p) => (
                                <span
                                  key={p.title}
                                  className="text-[12px] text-[#333333] bg-[#f5f5f7] px-2.5 py-0.5 rounded-full"
                                >
                                  {p.title.replace(/^\d+\.\s*/, '').split('(')[0].trim()}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-3 shrink-0 text-[14px] text-[#0066cc]">
                          <span className="inline-flex items-center gap-1 text-[12px] text-[#7a7a7a]">
                            <BookOpen className="w-3.5 h-3.5" /> {topic.sources.length} tài liệu
                          </span>
                          <span className="group-hover:underline flex items-center gap-0.5 font-normal">
                            Học trọn bài <ChevronRight className="w-4 h-4" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
