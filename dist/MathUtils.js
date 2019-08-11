"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.roundToTwoDecimals = void 0;

var roundToTwoDecimals = function roundToTwoDecimals(num) {
  return Math.round(num * 100) / 100;
};

exports.roundToTwoDecimals = roundToTwoDecimals;