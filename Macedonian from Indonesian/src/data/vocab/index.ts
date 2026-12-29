import { VocabEntry } from '../../types/course';
import { CORE_AND_SOCIAL_VOCAB } from './coreAndSocial';
import { DAILY_LIVING_VOCAB } from './dailyLiving';
import { WORLD_AND_WORK_VOCAB } from './worldAndWork';
import { DESCRIPTORS_VOCAB } from './descriptors';

export const ALL_VOCAB: VocabEntry[] = [
  ...CORE_AND_SOCIAL_VOCAB,
  ...DAILY_LIVING_VOCAB,
  ...WORLD_AND_WORK_VOCAB,
  ...DESCRIPTORS_VOCAB,
];

export { CORE_AND_SOCIAL_VOCAB, DAILY_LIVING_VOCAB, WORLD_AND_WORK_VOCAB, DESCRIPTORS_VOCAB };
