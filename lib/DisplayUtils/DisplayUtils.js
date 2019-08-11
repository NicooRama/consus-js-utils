"use strict";

exports.__esModule = true;
exports.displayObject = exports.displayString = undefined;

var _ObjectUtils = require("../ObjectUtils/ObjectUtils");

var displayString = exports.displayString = function displayString(item) {
  return item;
};
var displayObject = exports.displayObject = function displayObject(item, property) {
  return (0, _ObjectUtils.normalizeAccessor)(item, property);
};