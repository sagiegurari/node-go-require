'use strict';

/*jslint stupid: true, nomen: true*/

const path = require('path');
const chai = require('chai');
const assert = chai.assert;
const rimraf = require('rimraf');
const goLoader = require('../../lib/go-loader');

require('../helpers/helper').modifyTestLoader();

describe('Go Loader', function () {
    const tempPath = path.join(__dirname, '../../.temp');

    rimraf.sync(tempPath);

    describe('runGoScript2JS', function () {
        it('simple', function () {
            this.timeout(90000);

            delete process.env.NODE_GO_REQUIRE_MINIFY;

            const goFile = path.resolve(__dirname, '../helpers/main/main.go');
            const js = goLoader.runGoScript2JS(goFile);

            assert.isString(js);
            assert.isTrue(js.length > 0);
        });

        it('minified', function () {
            this.timeout(180000);

            const goFile = path.resolve(__dirname, '../helpers/main/main.go');

            process.env.NODE_GO_REQUIRE_MINIFY = 'FALSE';
            const unminified = goLoader.runGoScript2JS(goFile);
            assert.isString(unminified);
            assert.isTrue(unminified.length > 0);

            process.env.NODE_GO_REQUIRE_MINIFY = 'TRUE';
            const minified = goLoader.runGoScript2JS(goFile);
            assert.isString(minified);
            assert.isTrue(minified.length > 0);

            assert.isTrue(minified.length < unminified.length);
        });

        it('options', function () {
            this.timeout(180000);

            const goFile = path.resolve(__dirname, '../helpers/main/main.go');

            process.env.NODE_GO_REQUIRE_MINIFY = 'FALSE';
            const minified = goLoader.runGoScript2JS(goFile, {
                minify: true //opposite of env
            });
            assert.isString(minified);
            assert.isTrue(minified.length > 0);

            process.env.NODE_GO_REQUIRE_MINIFY = 'TRUE';
            const unminified = goLoader.runGoScript2JS(goFile, {
                minify: false //opposite of env
            });
            assert.isString(unminified);
            assert.isTrue(unminified.length > 0);

            assert.isTrue(minified.length < unminified.length);
        });

        it('error', function () {
            this.timeout(90000);

            const goFile = path.resolve(__dirname, '../helpers/main/error.go');
            assert.throws(() => goLoader.runGoScript2JS(goFile), /Failed to convert Go file to JS/);
        });

        it('includes process launch errors and restores the working directory', function () {
            const goFile = path.resolve(__dirname, '../helpers/main/main.go');
            const originalRunGopherJS = goLoader.runGopherJS;
            const cwd = process.cwd();

            goLoader.runGopherJS = function () {
                return {
                    status: null,
                    error: new Error('spawn gopherjs ENOENT'),
                    stdout: null,
                    stderr: null
                };
            };

            try {
                assert.throws(() => goLoader.runGoScript2JS(goFile), /spawn gopherjs ENOENT/);
                assert.equal(process.cwd(), cwd);
            } finally {
                goLoader.runGopherJS = originalRunGopherJS;
            }
        });
    });

    describe('createGopherJSCommandArgs', function () {
        it('no minify', function () {
            const args = goLoader.createGopherJSCommandArgs('./test.go');

            assert.deepEqual(args, [
                'build',
                './test.go'
            ]);
        });

        it('minify false', function () {
            const args = goLoader.createGopherJSCommandArgs('./test.go', false);

            assert.deepEqual(args, [
                'build',
                './test.go'
            ]);
        });

        it('minify true', function () {
            const args = goLoader.createGopherJSCommandArgs('./test.go', true);

            assert.deepEqual(args, [
                'build',
                '-m',
                './test.go'
            ]);
        });
    });

    describe('loadGoScript', function () {
        it('copies inherited globals and supplies module-specific values', function () {
            const originalRunGoScript2JS = goLoader.runGoScript2JS;
            const prototype = Object.getPrototypeOf(global);
            const goFile = path.resolve(__dirname, '../helpers/main/main.go');
            const goModule = {
                exports: {},
                require
            };

            Object.defineProperty(prototype, 'nodeGoRequireTestInherited', {
                value: 'inherited',
                configurable: true,
                enumerable: true
            });
            goLoader.runGoScript2JS = function () {
                return 'module.exports = [nodeGoRequireTestInherited, global === global.global, __filename, __dirname];';
            };

            try {
                goLoader.loadGoScript(goFile, goModule);
                assert.deepEqual(Array.from(goModule.exports), [
                    'inherited',
                    true,
                    goFile + '.js',
                    path.dirname(goFile)
                ]);
            } finally {
                goLoader.runGoScript2JS = originalRunGoScript2JS;
                delete prototype.nodeGoRequireTestInherited;
            }
        });
    });
});
