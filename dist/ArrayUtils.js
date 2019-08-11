"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.removeByIndex = exports.removeById = exports.replaceOrPushById = exports.removeByProperty = void 0;

var removeByProperty = function removeByProperty(array, value, property) {
  var index = array.findIndex(function (element) {
    return element[property] === value;
  });
  if (index !== -1) array.splice(index, 1);
};

exports.removeByProperty = removeByProperty;

var replaceOrPushById = function replaceOrPushById(array, newElement) {
  var idProperty = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "_id";
  var index = array.findIndex(function (element) {
    return element[idProperty] === newElement[idProperty];
  });
  index === -1 ? array.push(newElement) : array[index] = newElement;
};

exports.replaceOrPushById = replaceOrPushById;

var removeById = function removeById(array, value) {
  removeByProperty(array, value, "_id");
};

exports.removeById = removeById;

var removeByIndex = function removeByIndex(array, index) {
  return array.splice(index, 1);
};

exports.removeByIndex = removeByIndex;