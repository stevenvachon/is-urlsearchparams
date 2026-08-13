import hasToStringTag from 'has-tostringtag';
import isObject from 'is-object';

export const LENIENT_PROPERTIES = ['entries', 'sort', 'values'] as const;

export const STRICT_PROPERTIES = [
  'append',
  'delete',
  'get',
  'getAll',
  'has',
  'keys',
  'set',
  // 'toString' excluded because `Object::toString` exists
] as const;

export default (
  searchParams: unknown,
  supportIncomplete?: boolean
): searchParams is URLSearchParams => {
  if (!isObject(searchParams)) {
    return false;
  }

  if (
    hasToStringTag() &&
    Object.prototype.toString.call(searchParams) !== '[object URLSearchParams]'
  ) {
    // Shimmed implementation with incorrect constructor name
    return false;
  }

  if (!STRICT_PROPERTIES.every(prop => prop in searchParams)) {
    return false;
  }

  if (supportIncomplete) {
    return true;
  }

  return LENIENT_PROPERTIES.every(prop => prop in searchParams);
};
