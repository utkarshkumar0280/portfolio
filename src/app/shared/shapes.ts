/**
 * The site's four shapes, after the scalloped shapes in Material 3. Each is a
 * circle whose radius waves in and out, drawn as one closed SVG path.
 */
export type ShapeName = 'flower' | 'sun' | 'clover' | 'pebble';

const WAVES: Record<ShapeName, { petals: number; depth: number; turn: number }> = {
  flower: { petals: 7, depth: 0.1, turn: 0 },
  sun: { petals: 14, depth: 0.07, turn: 0 },
  clover: { petals: 4, depth: 0.2, turn: Math.PI / 4 },
  pebble: { petals: 3, depth: 0.13, turn: -Math.PI / 2 },
};

export function shapePath(name: ShapeName, cx = 0, cy = 0, radius = 1): string {
  const { petals, depth, turn } = WAVES[name];
  const steps = petals * 16;
  let path = '';
  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = (radius * (1 + depth * Math.cos(petals * (angle - turn)))) / (1 + depth);
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    path += `${i ? 'L' : 'M'}${x} ${y}`;
  }
  return `${path}Z`;
}
