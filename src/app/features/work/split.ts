/** Integer money maths, the same rule Caravan Trips uses on both sides. */

/** Reads "33,400.50" into paise without ever touching a float. */
export function toPaise(text: string): number | null {
  const match = /^(\d{1,9})(?:\.(\d{1,2}))?$/.exec(text.replace(/[,\s₹]/g, ''));
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
}

export function rupees(paise: number): string {
  const whole = Math.floor(paise / 100).toLocaleString('en-IN');
  return `₹${whole}.${String(paise % 100).padStart(2, '0')}`;
}

/**
 * Largest remainder: round every share down, then hand the leftover paise one
 * each to whoever lost most. Ties go to the id that sorts first.
 */
export function allocate(total: number, people: { id: string; weight: number }[]) {
  const sum = people.reduce((acc, p) => acc + p.weight, 0);
  if (sum <= 0) return people.map((p) => ({ id: p.id, paise: 0, extra: false }));

  const shares = people.map((p) => ({
    id: p.id,
    paise: Math.floor((total * p.weight) / sum),
    lost: (total * p.weight) % sum,
  }));
  const leftover = total - shares.reduce((acc, s) => acc + s.paise, 0);
  const lucky = new Set(
    [...shares]
      .sort((a, b) => b.lost - a.lost || (a.id < b.id ? -1 : 1))
      .slice(0, leftover)
      .map((s) => s.id),
  );
  return shares.map((s) => ({
    id: s.id,
    paise: s.paise + (lucky.has(s.id) ? 1 : 0),
    extra: lucky.has(s.id),
  }));
}
