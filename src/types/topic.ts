export type TierType = 'worldview' | 'goldmine';

export type TopicDomain =
  | 'Tâm lý & Nhận thức'
  | 'Kinh tế & Tài chính'
  | 'Quyền lực & Xã hội'
  | 'Lịch sử & Văn minh'
  | 'Khoa học & Ngôn ngữ';

export interface VisualModelNode {
  label: string;
  sublabel?: string;
  accent?: 'coral' | 'amber' | 'blue' | 'emerald' | 'violet' | 'slate';
}

export interface VisualModelSpec {
  kind: 'triangle' | 'flow' | 'contrast' | 'formula' | 'pyramid' | 'cycle';
  title: string;
  caption: string;
  formulaText?: string;
  nodes: VisualModelNode[];
}

export interface RealLifeLens {
  context: string;
  insight: string;
}

export interface MythRealityPair {
  myth: string;
  reality: string;
  evidenceNote: string;
}

export interface EmpiricalFact {
  stat: string;
  label: string;
  detail: string;
}

export interface PrimarySource {
  title: string;
  author: string;
  year: string;
  kind: 'Sách chuyên khảo' | 'Nghiên cứu khoa học' | 'Báo cáo định chế' | 'Tài liệu lịch sử';
  takeaway: string;
  url: string;
}

export interface TopicConnection {
  targetId: string;
  reason: string;
}

export interface TopicQuiz {
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DeepPillar {
  title: string;
  mechanism: string;
  concreteExample: string;
}

export interface TimelineMilestone {
  year: string;
  figure: string;
  event: string;
}

export interface TopicDeepDive {
  originContext: string;
  pillars: DeepPillar[];
  timeline: TimelineMilestone[];
  limitsAndDebates: string[];
  practicalMastery: string;
}

export interface TopicEntry {
  id: string;
  tier: TierType;
  order: number;
  originalTitle: string;
  viTitle: string;
  subtitle: string;
  domain: TopicDomain;
  readMinutes: number;
  coreThesis: string;
  visualModel: VisualModelSpec;
  seeItEverywhere: [RealLifeLens, RealLifeLens, RealLifeLens];
  mythVsReality: MythRealityPair;
  keyMetrics: [EmpiricalFact, EmpiricalFact, EmpiricalFact];
  sources: PrimarySource[];
  connections: TopicConnection[];
  quiz: TopicQuiz;
  labPrompt: string;
}
