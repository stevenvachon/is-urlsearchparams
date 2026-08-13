import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import customizeSymbol from 'incomplete-symbol';
import customizeURL from 'incomplete-url';
import isURLSearchParams from './isURLSearchParams.ts';
import isURLSearchParamsLenient from './isURLSearchParamsLenient.ts';
import { LENIENT_PROPERTIES, STRICT_PROPERTIES } from './isURLSearchParamsBase.ts';
import { parse as parseURL } from 'node:url';
import { URLSearchParams as ShimmedURLSearchParams } from 'whatwg-url';

const ALL_PROPERTIES = [...LENIENT_PROPERTIES, ...STRICT_PROPERTIES] as const;
const PARAMS_STRING = 'param=value';

/**
 * Create a mocked `URLSearchParams` instance.
 */
const createMock = ({
  omitKey,
  toStringTag,
}: {
  /**
   * Optionally omit a key/value pair (for a property or method) from the mock.
   * @example 'has'
   */
  omitKey?: string;
  /**
   * When `true`, the mock will have a correct `@@toStringTag`.
   */
  toStringTag?: boolean;
} = {}) => {
  const mock = ALL_PROPERTIES.reduce<Record<PropertyKey, unknown>>((result, prop) => {
    result[prop] = () => {};
    return result;
  }, {});

  if (omitKey) {
    delete mock[omitKey];
  }

  if (toStringTag) {
    mock[Symbol.toStringTag] = 'URLSearchParams';
  }

  return mock;
};

it('accepts a native full implementation', () => {
  const searchParams = new URLSearchParams(PARAMS_STRING);
  expect(isURLSearchParams(searchParams)).toBe(true);
  expect(isURLSearchParamsLenient(searchParams)).toBe(true);
});

it('accepts a shimmed full implementation', () => {
  const searchParams = new ShimmedURLSearchParams(PARAMS_STRING);
  expect(isURLSearchParams(searchParams)).toBe(true);
  expect(isURLSearchParamsLenient(searchParams)).toBe(true);
});

it('leniently accepts a partial implementation', () => {
  const { IncompleteURLSearchParams } = customizeURL({ paramsExclusions: ['sort'] });
  const searchParams = new IncompleteURLSearchParams(PARAMS_STRING);
  expect(isURLSearchParams(searchParams)).toBe(false);
  expect(isURLSearchParamsLenient(searchParams)).toBe(true);
});

it('rejects non-URLSearchParams types', () =>
  [
    PARAMS_STRING,
    createMock(),
    parseURL(`?${PARAMS_STRING}`).query,
    Symbol(PARAMS_STRING),
    {},
    [],
    /regex/,
    true,
    1,
    1n,
    null,
    undefined,
  ].forEach(fixture => {
    expect(isURLSearchParams(fixture)).toBe(false);
    expect(isURLSearchParamsLenient(fixture)).toBe(false);
  }));

ALL_PROPERTIES.forEach(key =>
  it(`strictly rejects a mocked implementation lacking the "${key}" property`, () => {
    const mock = createMock({ omitKey: key, toStringTag: true });

    expect(isURLSearchParams(mock)).toBe(false);

    if ((LENIENT_PROPERTIES as readonly string[]).includes(key)) {
      expect(isURLSearchParamsLenient(mock)).toBe(true);
    } else {
      expect(isURLSearchParamsLenient(mock)).toBe(false);
    }
  })
);

describe('Environments lacking @@toStringTag', () => {
  beforeEach(() => vi.stubGlobal('Symbol', customizeSymbol(['toStringTag'])));
  afterEach(() => vi.unstubAllGlobals());

  it('accepts a mocked full implementation with incorrect constructor name', () => {
    const mock = createMock();
    expect(isURLSearchParams(mock)).toBe(true);
    expect(isURLSearchParamsLenient(mock)).toBe(true);
  });
});

describe('Weaknesses', () => {
  it('strictly accepts a mocked full implementation that uses @@toStringTag', () => {
    const mock = createMock({ toStringTag: true });
    expect(isURLSearchParams(mock)).toBe(true);
  });

  it('leniently accepts a mocked partial implementation that uses @@toStringTag', () => {
    const mock = createMock({ toStringTag: true });
    expect(isURLSearchParamsLenient(mock)).toBe(true);
  });
});
