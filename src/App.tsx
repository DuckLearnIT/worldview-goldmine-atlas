import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Compass, Search, Shuffle } from 'lucide-react';
import { CurriculumGuideView } from './components/CurriculumGuideView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { TopicGlyph } from './components/TopicGlyph';
import { TopicShowcaseView } from './components/TopicShowcaseView';
import { TopicLab } from './components/labs/TopicLab';
import { DEEP_DIVE_MAP } from './data/deepDive';
import { ALL_TOPICS, GOLDMINE_TOPICS, TOPIC_MAP, WORLDVIEW_TOPICS } from './data/topics';
import type { TopicDomain, TopicEntry } from './types/topic';

type MainView = 'gallery' | 'curriculum' | 'graph';

const DOMAINS: Array<'Tất cả' | TopicDomain> = [
  'Tất cả',
  'Tâm lý & Nhận thức',
  'Kinh tế & Tài chính',
  'Quyền lực & Xã hội',
  'Lịch sử & Văn minh',
  'Khoa học & Ngôn ngữ',
];

const FEATURED_LABS = [
  { id: 'psychology-of-risk', label: 'Kahneman: Sợ lỗ 2.25×' },
  { id: 'why-people-obey-authority', label: 'Milgram: 65% Phục tùng' },
  { id: 'history-of-timekeeping', label: 'Harrison H4: Đo Kinh độ' },
];

const STORAGE_MASTERY_KEY = 'wvg_atlas_mastered_v1';

export function App() {
  const [view, setView] = useState<MainView>('gallery');
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState<'Tất cả' | TopicDomain>('Tất cả');
  const [activeTopic, setActiveTopic] = useState<TopicEntry | null>(null);
  const [featuredLabId, setFeaturedLabId] = useState<string>('psychology-of-risk');

  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTERY_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore storage errors
    }
  }, [masteredIds]);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filterTopic = (t: TopicEntry) => {
    if (domainFilter !== 'Tất cả' && t.domain !== domainFilter) return false;
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      t.originalTitle.toLowerCase().includes(q) ||
      t.viTitle.toLowerCase().includes(q) ||
      t.subtitle.toLowerCase().includes(q) ||
      t.sources.some((s) => s.author.toLowerCase().includes(q) || s.title.toLowerCase().includes(q))
    );
  };

  const filteredWorldview = useMemo(() => WORLDVIEW_TOPICS.filter(filterTopic), [search, domainFilter]);
  const filteredGoldmine = useMemo(() => GOLDMINE_TOPICS.filter(filterTopic), [search, domainFilter]);

  const openRandomTopic = () => {
    const unmastered = ALL_TOPICS.filter((t) => !masteredIds.includes(t.id));
    const pool = unmastered.length > 0 ? unmastered : ALL_TOPICS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setActiveTopic(chosen);
  };

  const featuredTopic = TOPIC_MAP[featuredLabId] || ALL_TOPICS[0];

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      {/* GLOBAL NAV: 44px pure black (#000000) Apple global-nav */}
      <header className="sticky top-0 z-40 h-[44px] bg-[#000000] text-white">
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4 text-[12px] tracking-[-0.12px]">
          <button
            onClick={() => {
              setActiveTopic(null);
              setView('gallery');
            }}
            className="flex items-center gap-2 text-white font-semibold cursor-pointer shrink-0"
          >
            <Compass className="w-4 h-4 text-[#2997ff]" />
            <span>Worldview &amp; Goldmine</span>
          </button>

          <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto">
            {(
              [
                ['gallery', 'Bộ Sưu Tập (48)'],
                ['curriculum', 'Lộ Trình Học Sâu'],
                ['graph', 'Bản Đồ Kết Nối'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTopic(null);
                  setView(id);
                }}
                className={`cursor-pointer whitespace-nowrap transition ${
                  !activeTopic && view === id ? 'text-white font-semibold' : 'text-[#cccccc] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-[#cccccc] font-mono tabular-nums-apple hidden sm:inline">
              {masteredIds.length}/{ALL_TOPICS.length} đã hiểu
            </span>
            <button
              onClick={openRandomTopic}
              className="text-[#2997ff] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ngẫu nhiên</span>
            </button>
          </div>
        </div>
      </header>

      {activeTopic ? (
        <TopicShowcaseView
          topic={activeTopic}
          isMastered={masteredIds.includes(activeTopic.id)}
          onToggleMastered={toggleMastered}
          onSelectTopic={setActiveTopic}
          onBack={() => setActiveTopic(null)}
        />
      ) : (
        <>
          {/* SUB-NAV FROSTED (52px) on Gallery view */}
          {view === 'gallery' && (
            <div className="sticky top-[44px] z-30 apple-frosted-bar border-b border-[#e0e0e0]">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto py-0.5">
                  {DOMAINS.map((d) => {
                    const selected = domainFilter === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setDomainFilter(d)}
                        className={`rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap cursor-pointer transition ${
                          selected
                            ? 'bg-white text-[#1d1d1f] font-semibold border-2 border-[#0071e3]'
                            : 'bg-white/80 text-[#333333] border border-[#e0e0e0] hover:border-[#7a7a7a]'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>

                {/* Pill Search Input */}
                <div className="relative w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 text-[#7a7a7a] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Tìm chủ đề, tác giả..."
                    className="w-full h-[38px] pl-10 pr-4 rounded-full bg-white border border-black/10 text-[14px] text-[#1d1d1f] placeholder:text-[#7a7a7a] focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                  />
                </div>
              </div>
            </div>
          )}

          {view === 'gallery' && (
            <main>
              {/* TILE 1: Pure White Hero (#ffffff) */}
              <section className="bg-white py-16 sm:py-24">
                <div className="max-w-[980px] mx-auto px-5 sm:px-8 text-center space-y-6">
                  <div className="text-[14px] font-semibold text-[#0066cc]">
                    24 Worldview Patch + 24 Goldmine • Giáo trình Chuyên sâu &amp; Tài liệu Gốc
                  </div>
                  <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.07] text-[#1d1d1f]">
                    Học sâu tận gốc mọi quy luật ẩn sau thế giới.
                  </h1>
                  <p className="text-[19px] sm:text-[24px] font-light leading-[1.45] text-[#333333] max-w-2xl mx-auto">
                    Không kiểm tra trắc nghiệm, không chỉ đọc lướt ý nổi bật. Mỗi chủ đề gồm trọn bộ bối cảnh lịch sử, giải phẫu toàn bộ cơ chế lý thuyết, phòng thí nghiệm tương tác, giới hạn phản biện và tài liệu gốc.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <a href="#worldview-section" className="apple-btn-primary inline-block no-underline">
                      Khám phá 48 Chủ đề
                    </a>
                    <button onClick={() => setView('curriculum')} className="apple-btn-secondary-pill">
                      Xem Lộ trình Học Sâu
                    </button>
                  </div>
                </div>
              </section>

              {/* TILE 2: Near-Black Live Interactive Specimen Preview (#272729) */}
              <section className="bg-[#272729] text-white py-16 sm:py-20">
                <div className="max-w-[980px] mx-auto px-5 sm:px-8 space-y-8">
                  <div className="text-center space-y-3">
                    <div className="text-[14px] font-semibold text-[#2997ff]">Trải nghiệm cơ chế trực tiếp</div>
                    <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.015em] leading-[1.1]">
                      Chạm vào mô hình để hiểu bản chất.
                    </h2>
                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                      {FEATURED_LABS.map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setFeaturedLabId(f.id)}
                          className={`rounded-full px-4 py-1.5 text-[14px] cursor-pointer transition ${
                            featuredLabId === f.id
                              ? 'bg-[#0066cc] text-white'
                              : 'bg-[#2a2a2c] text-[#cccccc] border border-white/15 hover:text-white'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white text-[#1d1d1f] rounded-[18px] p-6 sm:p-8 apple-specimen-shadow space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f0f0f0]">
                      <div>
                        <div className="text-[12px] font-mono text-[#7a7a7a] uppercase">
                          {featuredTopic.tier === 'worldview' ? 'Worldview Patch' : 'Goldmine'} • {featuredTopic.originalTitle}
                        </div>
                        <div className="text-[21px] font-semibold text-[#1d1d1f]">{featuredTopic.viTitle}</div>
                      </div>
                      <button
                        onClick={() => setActiveTopic(featuredTopic)}
                        className="text-[15px] text-[#0066cc] hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>Học trọn vẹn bài này</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <TopicLab topicId={featuredTopic.id} />
                  </div>
                </div>
              </section>

              {/* TILE 3: WORLDVIEW PATCH GALLERY (#f5f5f7 Parchment) */}
              <GallerySection
                id="worldview-section"
                eyebrow="Bậc 1 • Worldview Patch"
                title="You start seeing it everywhere."
                description="24 lăng kính nền tảng giải thích tâm lý hành vi, lý thuyết trò chơi, tiền tệ, quyền lực và thiết kế hệ thống."
                topics={filteredWorldview}
                surface="parchment"
                masteredIds={masteredIds}
                onSelectTopic={setActiveTopic}
              />

              {/* TILE 4: GOLDMINE GALLERY (#ffffff White) */}
              <GallerySection
                id="goldmine-section"
                eyebrow="Bậc 2 • Goldmine"
                title="One tab becomes twenty."
                description="24 chủ đề liên ngành sâu sắc từ tài chính Medici, nghịch lý Fermi, ảo thuật nhận thức đến kinh tế học sân bay và nhà hàng."
                topics={filteredGoldmine}
                surface="white"
                masteredIds={masteredIds}
                onSelectTopic={setActiveTopic}
              />
            </main>
          )}

          {view === 'curriculum' && (
            <CurriculumGuideView masteredIds={masteredIds} onSelectTopic={setActiveTopic} />
          )}

          {view === 'graph' && (
            <KnowledgeGraphView masteredIds={masteredIds} onSelectTopic={setActiveTopic} />
          )}

          {/* Apple-style Parchment Footer */}
          <footer className="bg-[#f5f5f7] text-[#333333] border-t border-[#e0e0e0] py-14 sm:py-16">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-[14px]">
                <div>
                  <div className="font-semibold text-[#1d1d1f] mb-2">Worldview Patch</div>
                  <div className="leading-[2.1] text-[#333333]">
                    <div>24 Giáo trình Nền tảng</div>
                    <div>Tâm lý học &amp; Hành vi</div>
                    <div>Tiền tệ &amp; Động lực</div>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-[#1d1d1f] mb-2">Goldmine</div>
                  <div className="leading-[2.1] text-[#333333]">
                    <div>24 Giáo trình Chuyên sâu</div>
                    <div>Lịch sử &amp; Kinh tế học</div>
                    <div>Khoa học &amp; Ngôn ngữ</div>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-[#1d1d1f] mb-2">Cấu trúc Mỗi bài</div>
                  <div className="leading-[2.1] text-[#333333]">
                    <div>Bối cảnh &amp; Dòng thời gian</div>
                    <div>Toàn bộ 4 Trụ cột Lý thuyết</div>
                    <div>Phòng Thí Nghiệm &amp; Phản biện</div>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-[#1d1d1f] mb-2">Tiến độ Đọc sâu</div>
                  <div className="leading-[2.1] text-[#333333] tabular-nums-apple">
                    <div>Đã hiểu sâu: {masteredIds.length} / 48</div>
                    <div>Worldview: {WORLDVIEW_TOPICS.filter((t) => masteredIds.includes(t.id)).length} / 24</div>
                    <div>Goldmine: {GOLDMINE_TOPICS.filter((t) => masteredIds.includes(t.id)).length} / 24</div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#e0e0e0] flex flex-wrap justify-between gap-2 text-[12px] text-[#7a7a7a]">
                <span>
                  Toàn bộ số liệu và trích dẫn được đối chiếu từ tài liệu học thuật, báo cáo định chế (Bank of England, ACI, UNESCO, IMF) và sử liệu gốc.
                </span>
                <span className="font-mono">Lưu tiến độ tự học cục bộ trên trình duyệt</span>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

const GallerySection: React.FC<{
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  topics: TopicEntry[];
  surface: 'white' | 'parchment';
  masteredIds: string[];
  onSelectTopic: (topic: TopicEntry) => void;
}> = ({ id, eyebrow, title, description, topics, surface, masteredIds, onSelectTopic }) => {
  const bg = surface === 'parchment' ? 'bg-[#f5f5f7]' : 'bg-white';
  const cardBg = surface === 'parchment' ? 'bg-white' : 'bg-[#f5f5f7]';

  return (
    <section id={id} className={`${bg} py-16 sm:py-20`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <div className="text-[14px] font-semibold text-[#0066cc]">{eyebrow}</div>
          <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.02em] leading-[1.1] text-[#1d1d1f]">
            {title}
          </h2>
          <p className="text-[19px] sm:text-[21px] font-normal text-[#333333] leading-[1.35]">{description}</p>
        </div>

        {topics.length === 0 ? (
          <div className="p-12 rounded-[18px] bg-white border border-[#e0e0e0] text-center text-[17px] text-[#7a7a7a]">
            Không có chủ đề nào khớp từ khóa tìm kiếm hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {topics.map((topic) => {
              const mastered = masteredIds.includes(topic.id);
              const deep = DEEP_DIVE_MAP[topic.id];
              const pillarCount = deep ? deep.pillars.length : 4;
              return (
                <button
                  key={topic.id}
                  onClick={() => onSelectTopic(topic)}
                  className={`group text-left ${cardBg} rounded-[18px] border border-[#e0e0e0] p-6 transition hover:border-[#0066cc] cursor-pointer flex flex-col justify-between min-h-[275px]`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-20 h-20 rounded-[12px] flex items-center justify-center ${
                          surface === 'parchment' ? 'bg-[#f5f5f7]' : 'bg-white'
                        }`}
                      >
                        <TopicGlyph topicId={topic.id} />
                      </div>
                      <div className="text-right">
                        <span className="text-[12px] font-mono text-[#7a7a7a]">
                          #{topic.order.toString().padStart(2, '0')}
                        </span>
                        {mastered && (
                          <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0066cc]">
                            <Check className="w-3 h-3" /> Đã hiểu
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-[17px] font-semibold tracking-[-0.01em] leading-[1.24] text-[#1d1d1f]">
                        {topic.viTitle}
                      </h3>
                      <div className="text-[13px] text-[#7a7a7a] font-normal">{topic.originalTitle}</div>
                    </div>

                    <p className="text-[14px] text-[#333333] leading-[1.43] line-clamp-2">{topic.subtitle}</p>
                  </div>

                  <div className="pt-4 mt-4 flex items-center justify-between text-[14px] text-[#0066cc]">
                    <span className="group-hover:underline flex items-center gap-0.5">
                      Học trọn bài <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[12px] text-[#7a7a7a]">{pillarCount} chương • {topic.sources.length} nguồn</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default App;
