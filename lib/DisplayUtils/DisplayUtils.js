"use strict";

exports.__esModule = true;
exports.normalizeDisplay = exports.displayObject = exports.displayString = undefined;

var _ObjectUtils = require("../ObjectUtils/ObjectUtils");

var _StrUtils = require("../StrUtils");

var displayString = exports.displayString = function displayString(item) {
  return item;
};
var displayObject = exports.displayObject = function displayObject(item, property) {
  return (0, _ObjectUtils.normalizeAccessor)(item, property);
};

/**
 * * Genera el display apropiado segun el tipo de elemento y que display recibio
 * @param displayForm: puede ser una funcion, una property o nada.
 * @returns {Function|(function(*): *)}
 */
var normalizeDisplay = exports.normalizeDisplay = function normalizeDisplay(displayForm) {
  if (!displayForm) return displayString;
  /**Si es una string, es el string de la property del objeto**/
  if (_StrUtils.StrUtils.isString(displayForm)) return function (item) {
    return displayObject(item, displayForm);
  };
  if (typeof displayForm === "function") return displayForm;
};