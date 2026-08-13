import isURLSearchParamsBase from './isURLSearchParamsBase.ts';

/**
 * Determine whether a value is a [`URLSearchParams`](https://mdn.io/URLSearchParams) instance.
 * Works cross-realm/iframe and despite `Symbol.toStringTag`.
 */
export default (searchParams: unknown) => isURLSearchParamsBase(searchParams);
