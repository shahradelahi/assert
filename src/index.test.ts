import { expect, test } from 'vitest';

import { assert } from './index';

test('assert', () => {
  expect(() => assert.string('hello')).not.toThrow();
  expect(() => assert.string(123)).toThrow(TypeError);
  expect(() => assert.string(123, 'Must be string')).toThrow('Must be string');

  expect(() => assert.json('{"a":1}')).not.toThrow();
  expect(() => assert.json('{invalid')).toThrow(TypeError);

  expect(() => assert.ipv4('127.0.0.1')).not.toThrow();
  expect(() => assert.ipv4('invalid')).toThrow(TypeError);
});
