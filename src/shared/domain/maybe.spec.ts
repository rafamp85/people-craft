import { Maybe } from '@shared/domain/maybe';

describe('Maybe', () => {
  it('creates some and none variants', () => {
    expect(Maybe.isSome(Maybe.some(42))).toBe(true);
    expect(Maybe.isNone(Maybe.none())).toBe(true);
  });

  it('maps values when some', () => {
    const result = Maybe.map(Maybe.some(2), (value) => value * 2);
    expect(Maybe.unwrapOr(result, 0)).toBe(4);
  });

  it('returns fallback when none', () => {
    expect(Maybe.unwrapOr(Maybe.none<number>(), 10)).toBe(10);
  });

  it('converts nullable values', () => {
    expect(Maybe.isSome(Maybe.fromNullable('ok'))).toBe(true);
    expect(Maybe.isNone(Maybe.fromNullable(null))).toBe(true);
  });
});
