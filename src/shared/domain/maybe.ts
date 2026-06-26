export type Maybe<T> =
  | { readonly kind: 'some'; readonly value: T }
  | { readonly kind: 'none' };

export const Maybe = {
  some<T>(value: T): Maybe<T> {
    return { kind: 'some', value };
  },

  none<T>(): Maybe<T> {
    return { kind: 'none' };
  },

  fromNullable<T>(value: T | null | undefined): Maybe<T> {
    return value === null || value === undefined ? Maybe.none() : Maybe.some(value);
  },

  isSome<T>(maybe: Maybe<T>): maybe is { kind: 'some'; value: T } {
    return maybe.kind === 'some';
  },

  isNone<T>(maybe: Maybe<T>): maybe is { kind: 'none' } {
    return maybe.kind === 'none';
  },

  map<T, U>(maybe: Maybe<T>, fn: (value: T) => U): Maybe<U> {
    return Maybe.isSome(maybe) ? Maybe.some(fn(maybe.value)) : Maybe.none();
  },

  unwrapOr<T>(maybe: Maybe<T>, fallback: T): T {
    return Maybe.isSome(maybe) ? maybe.value : fallback;
  },
};
