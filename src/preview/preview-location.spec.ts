import { fromHash, toHash } from './preview-location';

describe('preview addresses', () => {
  it.each([
    '/',
    '/work',
    '/work/caravan-trips',
    '/work/caravan-trips#hard-part',
    '/#experience',
    '/work?tool=Angular',
  ])('%s survives the round trip', (url) => {
    const hash = toHash(url);
    expect(hash).toMatch(/^[\w-]*$/);
    expect(fromHash(`#${hash}`)).toBe(url);
  });
});
