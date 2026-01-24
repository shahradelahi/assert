# @se-oss/assert

[![CI](https://github.com/shahradelahi/assert/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/shahradelahi/assert/actions/workflows/ci.yml)
[![NPM Version](https://img.shields.io/npm/v/@se-oss/assert.svg)](https://www.npmjs.com/package/@se-oss/assert)
[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat)](/LICENSE)
![npm bundle size](https://img.shields.io/bundlephobia/minzip/@se-oss/assert)
[![Install Size](https://packagephobia.com/badge?p=@se-oss/assert)](https://packagephobia.com/result?p=@se-oss/assert)

_@se-oss/assert_ is a lightweight, type-safe assertion library for TypeScript and JavaScript, powered by [@se-oss/is](https://github.com/shahradelahi/is).

---

- [Installation](#-installation)
- [Usage](#-usage)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#license)

## 📦 Installation

```bash
npm install @se-oss/assert
```

<details>
<summary>Install using your favorite package manager</summary>

**pnpm**

```bash
pnpm install @se-oss/assert
```

**yarn**

```bash
yarn add @se-oss/assert
```

</details>

## 📖 Usage

_@se-oss/assert_ provides a set of assertion functions that throw a `TypeError` if the condition is not met. It is powered by [@se-oss/is](https://github.com/shahradelahi/is), so all predicates from `is` are available as assertions.

### Basic Example

```typescript
import { assert } from '@se-oss/assert';

// Throws if not a string
assert.string('hello');

// Throws with a custom message
assert.string(123, 'Value must be a string');
// => TypeError: Value must be a string
```

### Common Assertions

```typescript
// Numbers
assert.number(42);
assert.integer(42);
assert.positiveNumber(10);
assert.inRange(15, 'Not in range', [10, 20]);

// Objects & Arrays
assert.plainObject({ foo: 'bar' });
assert.array([1, 2, 3]);
assert.nonEmptyArray([1]);

// Strings
assert.nonEmptyString('hello');
assert.json('{"a":1}');
assert.ipv4('127.0.0.1');

// Logic
assert.truthy(true);
assert.falsy(false);
```

### Integration with TypeScript

The library is fully type-safe and provides type guards for your variables.

```typescript
function process(value: unknown) {
  assert.string(value);

  // 'value' is now narrowed to string
  console.log(value.toUpperCase());
}
```

## 📚 Documentation

For all configuration options, please see [the API docs](https://www.jsdocs.io/package/@se-oss/assert).

## 🤝 Contributing

Want to contribute? Awesome! To show your support is to star the project, or to raise issues on [GitHub](https://github.com/shahradelahi/assert)

Thanks again for your support, it is much appreciated! 🙏

## License

[MIT](/LICENSE) © [Shahrad Elahi](https://github.com/shahradelahi) and [contributors](https://github.com/shahradelahi/assert/graphs/contributors).
