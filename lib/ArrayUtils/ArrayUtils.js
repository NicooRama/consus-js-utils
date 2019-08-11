"use strict";

exports.__esModule = true;
var removeByProperty = exports.removeByProperty = function removeByProperty(array, value, property) {
    var index = array.findIndex(function (element) {
        return element[property] === value;
    });
    if (index !== -1) array.splice(index, 1);
};

var replaceOrPushById = exports.replaceOrPushById = function replaceOrPushById(array, newElement) {
    var idProperty = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "_id";

    var index = array.findIndex(function (element) {
        return element[idProperty] === newElement[idProperty];
    });
    index === -1 ? array.push(newElement) : array[index] = newElement;
};

var removeById = exports.removeById = function removeById(array, value) {
    removeByProperty(array, value, "_id");
};

var removeByIndex = exports.removeByIndex = function removeByIndex(array, index) {
    return array.splice(index, 1);
};