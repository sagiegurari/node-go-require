| Date        | Version | Description |
| ----------- | ------- | ----------- |
| 2026-12-31  | v4.0.0  | Require Node.js >=22, CI on Node LTS and latest, upgrade development dependencies |
| 2026-12-30  | v3.0.0  | Require Node.js ^20.19.0, ^22.13.0 or >=24; update runtime/dev dependencies to latest compatible versions (node.extend 2.0.4 retained for its inherited-property/undefined-skipping semantics; chai 6.3.0, eslint 10.17.0, @eslint/js 10.0.1, globals 17.15.1, js-beautify 2.0.3, jsdoc-to-markdown 9.1.3, mocha 12.0.3, nyc 18.0.0, rimraf 6.1.7); hold stylelint 17.16.0/stylelint-config-standard 40.0.0 because 18.3.0/41.1.0 require Node ^22.22.2 \|\| ^24.15.0 \|\| >=26, and hold transitive flat-cache 6.1.10 (6.1.25 pulls hookified 3 requiring Node >=22.18), nopt 9.0.0 (10.0.1 requires Node ^22.22.2 \|\| ^24.15.0 \|\| >=26) and strip-json-comments 5.0.3 (5.1.0 requires Node >=22) for Node 20 support; update Go/GopherJS setup and GitHub Actions; improve compiler errors |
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
