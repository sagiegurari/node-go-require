# node-go-require

[![NPM Version](https://img.shields.io/npm/v/node-go-require.svg?style=flat)](https://www.npmjs.com/package/node-go-require) [![CI](https://github.com/sagiegurari/node-go-require/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/sagiegurari/node-go-require/actions/workflows/ci.yml) [![Coverage Status](https://coveralls.io/repos/sagiegurari/node-go-require/badge.svg)](https://coveralls.io/r/sagiegurari/node-go-require) [![Known Vulnerabilities](https://snyk.io/test/github/sagiegurari/node-go-require/badge.svg)](https://snyk.io/test/github/sagiegurari/node-go-require) [![License](https://img.shields.io/npm/l/node-go-require.svg?style=flat)](https://github.com/sagiegurari/node-go-require/blob/master/LICENSE) [![Total Downloads](https://img.shields.io/npm/dt/node-go-require.svg?style=flat)](https://www.npmjs.com/package/node-go-require)

> Load google go script as any javascript modules under nodeJS runtime.

* [Overview](#overview)
* [Usage](#usage)
* [Installation](#installation)
* [Limitations](#limitations)
* [API Documentation](docs/api.md)
* [Contributing](.github/CONTRIBUTING.md)
* [Release History](#history)
* [License](#license)

<a name="overview"></a>
## Overview
Go is an open source programming language that makes it easy to build simple, reliable, and efficient software.

See [golang.org](https://golang.org/) for more information.

<a name="usage"></a>
## Usage
In order to use google go scripts under node, you need to first require this library as follows

```js
require('node-go-require');
```

Now you can require your google go files like any other javascript files, for example:

```js
var petGo = require('./pet.go');

var pet = petGo.pet.New('my pet');
console.log(pet.Name());
pet.SetName('new name...');
console.log(pet.Name());
```

In your go file, instead of doing module.exports as in any JS file, use the gopherjs solution for exporting objects/functions.

Do not export to the global namespace, instead export to the module namespace.

For example:

```go
js.Module.Get("exports").Set("pet", map[string]interface{}{
    "New": New,
})
```

Full example (GO):

```go
package main

import "github.com/gopherjs/gopherjs/js"

type Pet struct {
  name string
}

func New(name string) *js.Object {
  return js.MakeWrapper(&Pet{name})
}

func (p *Pet) Name() string {
  return p.name
}

func (p *Pet) SetName(name string) {
  p.name = name
}

func main() {
  js.Module.Get("exports").Set("pet", map[string]interface{}{
    "New": New,
  })
}
```

Full example (JavaScript):

```js
require('node-go-require');

var petGo = require('./pet.go');

var pet = petGo.pet.New('my pet');
console.log(pet.Name());
pet.SetName('new name...');
console.log(pet.Name());
```

In order to generate minified javascript code, first set the following environment variable:

```sh
NODE_GO_REQUIRE_MINIFY=TRUE
```

<a name="installation"></a>
## Installation
Supported Node.js versions are ^20.19.0, ^22.13.0, and >=24.

In order to use this library, just run the following npm install command:

```sh
npm install --save node-go-require
```

Apart of installing the NPM modules, you will need to setup the following:

* Install Go - [installation guide](https://go.dev/doc/install). GopherJS requires a matching Go standard library; CI uses Go 1.21.13. See [GopherJS compatibility](https://github.com/gopherjs/gopherjs/blob/master/doc/compatibility.md#go-version-compatibility) for details.
* Install GopherJS - [gopherjs](https://github.com/gopherjs/gopherjs) by running

```sh
go install github.com/gopherjs/gopherjs@v1.21.1+go1.21.13
```

Make sure `$(go env GOPATH)/bin` is in your `PATH`. If `GOPATH` is set, the loader looks specifically in `$GOPATH/bin`. If your installed Go version is newer than 1.21, set `GOPHERJS_GOROOT` to a Go 1.21 installation as described in the GopherJS installation guide. On affected macOS systems, GopherJS recommends building the executable with Go 1.24 or newer while retaining Go 1.21 as `GOPHERJS_GOROOT`.

The tested GOPATH configuration makes the GopherJS `js` package available to Go and disables module mode:

```sh
export GOPATH="$(go env GOPATH)"
mkdir -p "$GOPATH/src/github.com/gopherjs"
ln -s "$(go env GOMODCACHE)/github.com/gopherjs/gopherjs@v1.21.1" "$GOPATH/src/github.com/gopherjs/gopherjs"
export GO111MODULE=off
```

<a name="limitations"></a>
## Limitations
This is a Node.js-only library and does not support browsers. GopherJS supports Go modules, but the loader runs it from its own temporary directory, so module discovery is relative to that directory rather than the Go source file. CI exercises GOPATH mode only; module-mode projects may require additional setup.

See the exact limitations in the [GopherJS project](https://github.com/gopherjs/gopherjs).

## API Documentation
See full docs at: [API Docs](docs/api.md)

## Contributing
See [contributing guide](.github/CONTRIBUTING.md)

<a name="history"></a>
## Release History

| Date        | Version | Description |
| ----------- | ------- | ----------- |
| 2026-12-30  | v3.0.0  | Require Node.js ^20.19.0, ^22.13.0 or >=24; update development tools and Go/GopherJS setup; improve compiler errors |
| 2020-05-13  | v2.0.0  | Migrate to github actions and upgrade minimal node version |
| 2019-02-08  | v1.1.5  | Maintenance |
| 2018-01-22  | v1.1.0  | Removed shelljs dependency and raised minimum node.js version to 0.12 |
| 2017-02-07  | v1.0.25 | Ability to generate minified js code |
| 2016-07-26  | v0.1.2  | Add integration test via docker |
| 2015-02-14  | v0.0.16 | Modified tests and examples due to changes in gopherjs API |
| 2015-02-09  | v0.0.15 | Grunt cleanups. |
| 2015-02-06  | v0.0.14 | Doc changes |
| 2015-02-05  | v0.0.13 | Fix continues integrations |
| 2015-02-05  | v0.0.12 | Minor internal quality changes |
| 2014-12-30  | v0.0.11 | Doc changes |
| 2014-12-07  | v0.0.10 | Minor internal changes |
| 2014-12-03  | v0.0.9  | No need to modify generated code |
| 2014-12-03  | v0.0.8  | Simplified code generation modification |
| 2014-12-02  | v0.0.7  | Mock gopherjs calls for continues integration tests. |
| 2014-12-02  | v0.0.3  | Initial release. |

<a name="license"></a>
## License
Developed by Sagie Gur-Ari and licensed under the Apache 2 open source license.
