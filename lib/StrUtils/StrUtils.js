"use strict";

var numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

var removeAccents = function removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
};

var normalize = function normalize(str) {
    return removeAccents(str.toLowerCase());
};

var normalizedCompare = function normalizedCompare(str1, str2) {
    if (!str1 && !str2) return true;
    if (str1 && !str2 || !str1 && str2) return false;
    return undefined.removeAccents(str1.toLowerCase()) === undefined.removeAccents(str2.toLowerCase());
};

var firstCapitalize = function firstCapitalize(str) {
    if (!str) return "";
    return str[0].toUpperCase() + str.substring(1);
};

var lastCaracter = function lastCaracter(str) {
    return str[str.length - 1];
};

var removeLastChar = function removeLastChar(str) {
    return str.substring(0, str.length - 1);
};

var isEmpty = function isEmpty(str) {
    return !str || str === '';
};

var count = function count(str, caracter) {
    var result = 0,
        i = 0;
    for (i; i < str.length; i++) {
        if (str[i] === caracter) result++;
    }return result;
};

var isCharNumber = function isCharNumber(caracter) {
    return numbers.indexOf(caracter) !== -1;
};

var toNumber = function toNumber(str) {
    return Number(str.replace(",", "."));
};

var isString = function isString(str) {
    return typeof str === 'string';
};

exports.StrUtils = {
    removeAccents: removeAccents,
    normalize: normalize,
    normalizedCompare: normalizedCompare,
    firstCapitalize: firstCapitalize,
    lastCaracter: lastCaracter,
    removeLastChar: removeLastChar,
    isEmpty: isEmpty,
    count: count,
    isCharNumber: isCharNumber,
    toNumber: toNumber,
    isString: isString
};