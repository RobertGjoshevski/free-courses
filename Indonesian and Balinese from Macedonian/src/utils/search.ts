import { VocabEntry } from '../types/course';

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function matchesText(text: string | undefined, rawQuery: string): boolean {
  if (!text) return false;
  const q = normalize(rawQuery);
  if (!q) return true;
  return normalize(text).includes(q);
}

export function matchesVocabEntry(entry: VocabEntry, rawQuery: string): boolean {
  const q = normalize(rawQuery);
  if (!q) return true;
  if (matchesText(entry.mk, q)) return true;
  if (matchesText(entry.idText, q)) return true;
  if (matchesText(entry.idPhonetic, q)) return true;
  if (matchesText(entry.baliDenpasar, q)) return true;
  if (matchesText(entry.baliBuleleng, q)) return true;
  if (matchesText(entry.baliAlus, q)) return true;
  if (matchesText(entry.baliPhonetic, q)) return true;
  if (matchesText(entry.exampleMk, q)) return true;
  if (matchesText(entry.exampleId, q)) return true;
  if (matchesText(entry.exampleBali, q)) return true;
  if (matchesText(entry.noteMk, q)) return true;
  if (entry.tags?.some((t) => matchesText(t, q))) return true;
  return false;
}
