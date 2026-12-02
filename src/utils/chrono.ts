export const MIN_DECADE = -10000;
export const MAX_DECADE = 2300;
export const PRESENT_YEAR = 2026;
export const PRESENT_DECADE = 2020;

/**
 * Formats a decade start integer into human-readable range.
 * Negative decades represent BCE (e.g. -260 -> "269–260 BCE" or "-10000" -> "c. 10,000–9,990 BCE").
 */
export function formatDecadeRange(decadeStart: number): string {
  const snapped = snapToDecade(decadeStart);
  if (snapped < 0) {
    const absStart = Math.abs(snapped);
    const absEnd = Math.max(1, absStart - 9);
    const prefix = snapped <= -1000 ? 'c. ' : '';
    return `${prefix}${absStart.toLocaleString()}–${absEnd.toLocaleString()} BCE`;
  }
  if (snapped === 2300) {
    return '2300 CE';
  }
  if (snapped === 2020) {
    return '2020–2029 CE';
  }
  return `${snapped}–${snapped + 9} CE`;
}

export function formatSingleYear(year: number): string {
  if (year < 0) {
    return `${Math.abs(year).toLocaleString()} BCE`;
  }
  return `${year} CE`;
}

export function snapToDecade(year: number): number {
  const clamped = Math.max(MIN_DECADE, Math.min(MAX_DECADE, Math.round(year)));
  if (clamped === 2300) return 2300;
  return Math.floor(clamped / 10) * 10;
}

/**
 * Parses freeform user input such as "1947", "250 BCE", "-260", "320 CE", "7000 bc"
 */
export function parseYearQuery(raw: string): number | null {
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) return null;

  const isBCE = cleaned.includes('BCE') || cleaned.includes('BC') || cleaned.startsWith('-');
  const digitsMatch = cleaned.replace(/,/g, '').match(/\d+/);
  if (!digitsMatch) return null;

  const num = parseInt(digitsMatch[0], 10);
  if (Number.isNaN(num)) return null;

  const signed = isBCE ? -Math.abs(num) : num;
  if (signed < MIN_DECADE || signed > MAX_DECADE) {
    return Math.max(MIN_DECADE, Math.min(MAX_DECADE, signed));
  }
  return signed;
}

/**
 * Multi-band non-linear slider mapping (0..1000 <-> -10000..2300)
 * Gives comfortable control across prehistoric millennia, classical centuries,
 * and modern/future decades without squishing 1800-2300 into a tiny sliver.
 *
 * Slider bands:
 *  0 .. 200   -> -10000 .. -3000  (7,000 yrs = 700 decades)
 *  200 .. 450 -> -3000  .. 0      (3,000 yrs = 300 decades)
 *  450 .. 700 -> 0      .. 1750   (1,750 yrs = 175 decades)
 *  700 .. 900 -> 1750   .. 2030   (280 yrs = 28 decades)
 *  900 .. 1000-> 2030   .. 2300   (270 yrs = 27 decades)
 */
export function sliderToDecade(pos: number): number {
  const p = Math.max(0, Math.min(1000, pos));
  let year: number;
  if (p <= 200) {
    year = -10000 + (p / 200) * 7000;
  } else if (p <= 450) {
    year = -3000 + ((p - 200) / 250) * 3000;
  } else if (p <= 700) {
    year = 0 + ((p - 450) / 250) * 1750;
  } else if (p <= 900) {
    year = 1750 + ((p - 700) / 200) * 280;
  } else {
    year = 2030 + ((p - 900) / 100) * 270;
  }
  return snapToDecade(year);
}

export function decadeToSlider(decadeStart: number): number {
  const y = Math.max(MIN_DECADE, Math.min(MAX_DECADE, decadeStart));
  if (y <= -3000) {
    return ((y - -10000) / 7000) * 200;
  }
  if (y <= 0) {
    return 200 + ((y - -3000) / 3000) * 250;
  }
  if (y <= 1750) {
    return 450 + (y / 1750) * 250;
  }
  if (y <= 2030) {
    return 700 + ((y - 1750) / 280) * 200;
  }
  return 900 + ((y - 2030) / 270) * 100;
}

export function getEraThemeByYear(year: number): {
  name: string;
  accent: string;
  badgeBg: string;
} {
  if (year < -3000) {
    return { name: 'Prehistoric Dawn', accent: '#38bdf8', badgeBg: 'bg-sky-500/15 text-sky-300 border-sky-400/30' };
  }
  if (year < -600) {
    return { name: 'Indus & Vedic Age', accent: '#d97706', badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-400/30' };
  }
  if (year < 600) {
    return { name: 'Classical Bharat & Antiquity', accent: '#d4af37', badgeBg: 'bg-yellow-500/15 text-yellow-300 border-yellow-400/30' };
  }
  if (year < 1750) {
    return { name: 'Medieval & Early Modern Kingdoms', accent: '#10b981', badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' };
  }
  if (year < 1947) {
    return { name: 'Colonial Era & Freedom Struggle', accent: '#f59e0b', badgeBg: 'bg-orange-500/15 text-orange-300 border-orange-400/30' };
  }
  if (year <= 2029) {
    return { name: 'Modern Republic & Contemporary World', accent: '#60a5fa', badgeBg: 'bg-blue-500/15 text-blue-300 border-blue-400/30' };
  }
  return { name: 'Future Projection Horizon', accent: '#22d3ee', badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30' };
}
