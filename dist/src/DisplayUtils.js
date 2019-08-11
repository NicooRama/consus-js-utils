"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.displayObject = exports.displayString = void 0;

var _ObjectUtils = require("./ObjectUtils");

var displayString = function displayString(item) {
  return item;
};

exports.displayString = displayString;

var displayObject = function displayObject(item, property) {
  return (0, _ObjectUtils.normalizeAccessor)(item, property);
};

exports.displayObject = displayObject;