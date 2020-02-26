"use strict";

exports.__esModule = true;
exports.memoize = memoize;
var emptyFunc = exports.emptyFunc = function emptyFunc() {};

function memoize(func) {
    var memo = {};
    var slice = Array.prototype.slice;

    return function () {
        var args = slice.call(arguments);

        if (args in memo) return memo[args];else return memo[args] = func.apply(this, args);
    };
}