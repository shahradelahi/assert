import is from '@se-oss/is';

type IsType = typeof is;

export type Assert = {
  [K in keyof IsType]: IsType[K] extends (value: any, ...args: infer A) => value is infer T
    ? (value: unknown, message?: string, ...args: A) => asserts value is T
    : IsType[K] extends (value: any, ...args: infer A) => boolean
      ? (value: unknown, message?: string, ...args: A) => void
      : never;
};

export const assert = new Proxy({} as any, {
  get(_target, property: string) {
    return (value: unknown, message?: string, ...args: any[]) => {
      // Direct access to the predicate (e.g., is.string, is.number)
      // We assume the property on 'assert' matches the property on 'is'
      const predicate = (is as any)[property];

      if (typeof predicate !== 'function') {
        throw new Error(`Unknown assertion: ${property}`);
      }

      if (!predicate(value, ...args)) {
        // Generate a default message if none provided
        const defaultMessage = `Expected value to be ${property}, got ${typeof value}`;
        throw new TypeError(message || defaultMessage);
      }
    };
  },
}) as Assert;
