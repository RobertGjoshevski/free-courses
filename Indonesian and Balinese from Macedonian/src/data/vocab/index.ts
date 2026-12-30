import { VocabCategoryId, VocabEntry } from '../../types/course';
import { CORE_AND_SOCIAL_VOCAB } from './coreAndSocial';
import { DAILY_LIVING_VOCAB } from './dailyLiving';
import { WORLD_AND_WORK_VOCAB } from './worldAndWork';
import { HEALTH_AND_SLANG_VOCAB } from './healthAndSlang';

export {
  CORE_AND_SOCIAL_VOCAB,
  DAILY_LIVING_VOCAB,
  WORLD_AND_WORK_VOCAB,
  HEALTH_AND_SLANG_VOCAB,
};

/**
 * Комбинирана банка на сите зборови и фрази во курсот (MK ↔ ID ↔ Denpasar Bali ↔ Buleleng Bali).
 */
export const ALL_VOCAB: VocabEntry[] = [
  ...CORE_AND_SOCIAL_VOCAB,
  ...DAILY_LIVING_VOCAB,
  ...WORLD_AND_WORK_VOCAB,
  ...HEALTH_AND_SLANG_VOCAB,
];

/**
 * Сите безбедни (не-18+) записи — за стандарден приказ, квизови и јавен испит.
 */
export const SAFE_VOCAB: VocabEntry[] = ALL_VOCAB.filter((entry) => !entry.isAdult);

const VOCAB_BY_ID_MAP: Map<string, VocabEntry> = new Map(
  ALL_VOCAB.map((entry) => [entry.id, entry])
);

export function getSafeVocab(): VocabEntry[] {
  return SAFE_VOCAB;
}

export function getVocabById(id: string): VocabEntry | undefined {
  return VOCAB_BY_ID_MAP.get(id);
}

export function getVocabByCategory(
  category: VocabCategoryId,
  includeAdult = false
): VocabEntry[] {
  return ALL_VOCAB.filter(
    (entry) => entry.category === category && (includeAdult || !entry.isAdult)
  );
}

export function getVocabByModule(
  moduleId: string,
  includeAdult = false
): VocabEntry[] {
  return ALL_VOCAB.filter(
    (entry) => entry.moduleId === moduleId && (includeAdult || !entry.isAdult)
  );
}

export function getDialectDiffVocab(includeAdult = false): VocabEntry[] {
  return ALL_VOCAB.filter(
    (entry) => entry.dialectDiff && (includeAdult || !entry.isAdult)
  );
}
