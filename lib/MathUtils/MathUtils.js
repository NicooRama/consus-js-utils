"use strict";

exports.__esModule = true;
var roundToTwoDecimals = exports.roundToTwoDecimals = function roundToTwoDecimals(num) {
  return Math.round(num * 100) / 100;
};