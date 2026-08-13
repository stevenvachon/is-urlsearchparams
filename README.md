# is-urlsearchparams [![NPM Version][npm-image]][npm-url] ![File Size][filesize-image] ![Build Status][ghactions-image] [![Coverage Status][codecov-image]][codecov-url]

> Determine whether a value is a [`URLSearchParams`](https://mdn.io/URLSearchParams) instance.

Works cross-realm/iframe and despite `Symbol.toStringTag`.

> [!NOTE]
>
> If you need to support older versions of Node.js (going back to `8.x`), use `1.x` of this package.

## Install

```shell
npm install is-urlsearchparams
```

## Usage

### Strict

The standard.

```js
import isURLSearchParams from 'is-urlsearchparams';

isURLSearchParams('param=value'); //-> false
isURLSearchParams(new URLSearchParams('param=value')); //-> true
```

### Lenient

Acceptance can be extended to incomplete `URLSearchParams` implementations that lack `entries`, `sort` and `values` methods (which is common with web browsers from 2021):

```js
import isURLSearchParams from 'is-urlsearchparams/lenient';

console.log(params.sort); //-> undefined

isURLSearchParams(params); //-> true
```

[npm-image]: https://img.shields.io/npm/v/is-urlsearchparams
[npm-url]: https://npmjs.com/package/is-urlsearchparams
[filesize-image]: https://img.shields.io/badge/bundle-731B%20gzipped-blue.svg
[ghactions-image]: https://img.shields.io/github/actions/workflow/status/stevenvachon/is-urlsearchparams/test.yml
[codecov-image]: https://img.shields.io/codecov/c/github/stevenvachon/is-urlsearchparams
[codecov-url]: https://app.codecov.io/github/stevenvachon/is-urlsearchparams
