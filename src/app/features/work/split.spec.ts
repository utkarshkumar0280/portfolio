import { allocate, rupees, toPaise } from './split';

const shares = (total: number, weights: Record<string, number>) =>
  Object.fromEntries(
    allocate(
      total,
      Object.entries(weights).map(([id, weight]) => ({ id, weight })),
    ).map((s) => [s.id, s.paise]),
  );

describe('split', () => {
  // The first two cases come from test-vectors/allocation.json in Caravan Trips.
  it('gives the extra paisa to the id that sorts first', () => {
    expect(shares(10000, { a: 1, b: 1, c: 1 })).toEqual({ a: 3334, b: 3333, c: 3333 });
    expect(shares(3340000, { utkarsh: 1, ankit: 1, aiiyan: 1 })).toEqual({
      aiiyan: 1113334,
      ankit: 1113333,
      utkarsh: 1113333,
    });
  });

  it('always adds up to the total', () => {
    for (let total = 0; total < 500; total++)
      for (const weights of [
        { a: 1, b: 2, c: 4 },
        { a: 5, b: 0, c: 3 },
        { a: 1, b: 1, c: 1 },
      ])
        expect(Object.values(shares(total, weights)).reduce((x, y) => x + y)).toBe(total);
  });

  it('gives nothing to anyone with no share', () => {
    expect(shares(100, { a: 0, b: 3, c: 0 })).toEqual({ a: 0, b: 100, c: 0 });
    expect(shares(100, { a: 0, b: 0 })).toEqual({ a: 0, b: 0 });
  });

  it('reads and writes rupees without floats', () => {
    expect(toPaise('33,400.5')).toBe(3340050);
    expect(toPaise('0.29')).toBe(29);
    expect(toPaise('12.345')).toBeNull();
    expect(toPaise('-5')).toBeNull();
    expect(rupees(3340005)).toBe('₹33,400.05');
  });
});
