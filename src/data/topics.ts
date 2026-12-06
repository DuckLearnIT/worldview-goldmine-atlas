import type { TopicEntry } from '../types/topic';
import { worldviewPart1 } from './worldviewPart1';
import { worldviewPart2 } from './worldviewPart2';
import { goldminePart1 } from './goldminePart1';
import { goldminePart2 } from './goldminePart2';

export const WORLDVIEW_TOPICS: TopicEntry[] = [...worldviewPart1, ...worldviewPart2];
export const GOLDMINE_TOPICS: TopicEntry[] = [...goldminePart1, ...goldminePart2];
export const ALL_TOPICS: TopicEntry[] = [...WORLDVIEW_TOPICS, ...GOLDMINE_TOPICS];

export const TOPIC_MAP: Record<string, TopicEntry> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);
