"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ObjectUtils = exports.lastAccessor = exports.normalizeContainerAccessor = exports.normalizeAccessor = void 0;

var isObjectEmpty = function isObjectEmpty(obj) {
  return Object.entries(obj).length === 0 && obj.constructor === Object;
};
/** A traves de un string que contiene la accessor (Ej: foo.sarasa.ne) obtiene el valor(foo: {sarasa:{nee}})
 */


var normalizeAccessor = function normalizeAccessor(baseObject, accessor) {
  var limit = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var parts = accessor.split(".");
  var finalValue = baseObject[parts[0]];

  for (var i = 1; i < parts.length - limit; i++) {
    if (finalValue) {
      finalValue = finalValue[parts[i]];
    } else {
      break;
    }
  }

  return finalValue;
};

exports.normalizeAccessor = normalizeAccessor;

var normalizeContainerAccessor = function normalizeContainerAccessor(baseObject, accessor) {
  return normalizeAccessor(baseObject, accessor, 1);
};

exports.normalizeContainerAccessor = normalizeContainerAccessor;

var lastAccessor = function lastAccessor(accessor) {
  return accessor.split(".").pop();
};

exports.lastAccessor = lastAccessor;
var ObjectUtils = {
  isEmpty: function isEmpty(object) {
    return object === undefined || object === null || object === "" || isObjectEmpty(object);
  },
  isObjectEmpty: isObjectEmpty,
  normalizeAccessor: normalizeAccessor,
  normalizeContainerAccessor: normalizeContainerAccessor,
  lastAccessor: lastAccessor
};
exports.ObjectUtils = ObjectUtils;