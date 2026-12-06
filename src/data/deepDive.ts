import type { TopicDeepDive } from '../types/topic';
import { deepDiveWorldview1 } from './deepDiveWorldview1';
import { deepDiveWorldview2 } from './deepDiveWorldview2';
import { deepDiveGoldmine1 } from './deepDiveGoldmine1';
import { deepDiveGoldmine2 } from './deepDiveGoldmine2';

export const DEEP_DIVE_MAP: Record<string, TopicDeepDive> = {
  ...deepDiveWorldview1,
  ...deepDiveWorldview2,
  ...deepDiveGoldmine1,
  ...deepDiveGoldmine2,
};
