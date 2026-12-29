/**
 * ASCII passport / road-sign Macedonian transliteration helpers and
 * search normalization for digraphs: ch, dzh, sh, zh, kj, gj, lj, nj, dz.
 */

const CYRILLIC_TO_LATIN_MAP: Record<string, string> = {
  А: 'A', а: 'a',
  Б: 'B', б: 'b',
  В: 'V', в: 'v',
  Г: 'G', г: 'g',
  Д: 'D', д: 'd',
  Ѓ: 'Gj', ѓ: 'gj',
  Е: 'E', е: 'e',
  Ж: 'Zh', ж: 'zh',
  З: 'Z', з: 'z',
  Ѕ: 'Dz', ѕ: 'dz',
  И: 'I', и: 'i',
  Ј: 'J', ј: 'j',
  К: 'K', к: 'k',
  Л: 'L', л: 'l',
  Љ: 'Lj', љ: 'lj',
  М: 'M', м: 'm',
  Н: 'N', н: 'n',
  Њ: 'Nj', њ: 'nj',
  О: 'O', о: 'o',
  П: 'P', п: 'p',
  Р: 'R', р: 'r',
  С: 'S', с: 's',
  Т: 'T', т: 't',
  Ќ: 'Kj', ќ: 'kj',
  У: 'U', у: 'u',
  Ф: 'F', ф: 'f',
  Х: 'H', х: 'h',
  Ц: 'C', ц: 'c',
  Ч: 'Ch', ч: 'ch',
  Џ: 'Dzh', џ: 'dzh',
  Ш: 'Sh', ш: 'sh',
  Ѐ: 'E', ѐ: 'e',
  Ѝ: 'I', ѝ: 'i',
};

export interface DigraphGuideItem {
  cyrillic: string;
  latin: string;
  iso?: string;
  indoSound: string;
}

export const PASSPORT_DIGRAPH_GUIDE: DigraphGuideItem[] = [
  { cyrillic: 'Ч ч', latin: 'ch', iso: 'č', indoSound: 'seperti "c" di "cinta"' },
  { cyrillic: 'Џ џ', latin: 'dzh', iso: 'dž', indoSound: 'seperti "j" di "jalan"' },
  { cyrillic: 'Ш ш', latin: 'sh', iso: 'š', indoSound: 'seperti "sy" di "syukur"' },
  { cyrillic: 'Ж ж', latin: 'zh', iso: 'ž', indoSound: 'lembut seperti "s" di "measure"' },
  { cyrillic: 'Ќ ќ', latin: 'kj', iso: 'ḱ', indoSound: 'seperti "ky/ty" lembut di "kiat"' },
  { cyrillic: 'Ѓ ѓ', latin: 'gj', iso: 'ǵ', indoSound: 'seperti "gy/dy" lembut di "giat"' },
  { cyrillic: 'Љ љ', latin: 'lj', iso: 'lj', indoSound: 'seperti "ly" di "mulia"' },
  { cyrillic: 'Њ њ', latin: 'nj', iso: 'nj', indoSound: 'seperti "ny" di "nyaman"' },
  { cyrillic: 'Ѕ ѕ', latin: 'dz', iso: 'dz', indoSound: 'gabungan cepat "dz" seperti di "adzhan"' },
];

/**
 * Converts Macedonian Cyrillic text to ASCII passport/road-sign transliteration.
 * Preserves case of all-caps sequences for digraphs (e.g. "ЧАС" -> "CHAS").
 */
export function transliterateToLatin(mk: string): string {
  if (!mk) return '';
  const chars = Array.from(mk);
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const mapped = CYRILLIC_TO_LATIN_MAP[ch];
    if (!mapped) {
      out += ch;
      continue;
    }
    const isUpper = ch !== ch.toLowerCase();
    if (isUpper && mapped.length > 1) {
      const prev = chars[i - 1];
      const next = chars[i + 1];
      const prevIsUpper = Boolean(prev && prev !== prev.toLowerCase() && prev === prev.toUpperCase());
      const nextIsUpper = Boolean(next && next !== next.toLowerCase() && next === next.toUpperCase());
      out += prevIsUpper || nextIsUpper ? mapped.toUpperCase() : mapped;
    } else {
      out += mapped;
    }
  }
  return out;
}

/**
 * Normalizes a Latin or diacritic search string to canonical ASCII passport digraph form
 * so queries like "č", "cevapi", "dzh", "dž", "sh", "š", "ž", "kj", "gj", "lj", "nj", "dz"
 * match consistently.
 */
export function normalizeLatinQuery(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/dž/g, 'dzh')
    .replace(/đ/g, 'gj')
    .replace(/č/g, 'ch')
    .replace(/ć/g, 'kj')
    .replace(/š/g, 'sh')
    .replace(/ž/g, 'zh')
    .replace(/ḱ/g, 'kj')
    .replace(/ǵ/g, 'gj')
    .replace(/[’'`]/g, '')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Matches a candidate string (Latin or Cyrillic) against a user query using
 * normalized digraph matching (`ch/dzh/sh/zh/kj/gj/lj/nj/dz`).
 */
export function matchesMacedonianQuery(candidate: string, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const candLower = candidate.toLowerCase();
  if (candLower.includes(q)) return true;

  const normQ = normalizeLatinQuery(q);
  const normCand = normalizeLatinQuery(candLower);
  if (normCand.includes(normQ)) return true;

  const qFromCyr = normalizeLatinQuery(transliterateToLatin(q));
  if (qFromCyr && normCand.includes(qFromCyr)) return true;

  return false;
}
