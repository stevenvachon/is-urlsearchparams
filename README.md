# is-urlsearchparams [![NPM Version][npm-image]][npm-url] ![Build Status][ghactions-image] [![Coverage Status][codecov-image]][codecov-url]


> Determines whether a value is a [`URLSearchParams`](https://mdn.io/URLSearchParams) instance.


Works cross-realm/iframe and despite `Symbol.toStringTag`.


## Installation

[Node.js](https://nodejs.org) `>= 8` is required. To install, type this at the command line:
```shell
npm install is-urlsearchparams
```


## Usage

```js
const isURLSearchParams = require('is-urlsearchparams');

isURLSearchParams('param=value'); //-> false
isURLSearchParams(new URLSearchParams('param=value')); //-> true
```

Optionally, acceptance can be extended to incomplete `URLSearchParams` implementations that lack `entries`, `sort` and `values` methods (which are common in many modern web browsers):
```js
const params = new URLSearchParams('param=value');

console.log(params.sort); //-> undefined

isURLSearchParams.lenient(params); //-> true
```


[npm-image]: https://img.shields.io/npm/v/is-urlsearchparams
[npm-url]: https://npmjs.com/is-urlsearchparams
[ghactions-image]: https://img.shields.io/github/actions/workflow/status/stevenvachon/is-urlsearchparams/test.yml?branch=1.x.x
[codecov-image]: https://img.shields.io/codecov/c/github/stevenvachon/is-urlsearchparams/1.x.x
[codecov-url]: https://app.codecov.io/github/stevenvachon/is-urlsearchparams/tree/1.x.x

