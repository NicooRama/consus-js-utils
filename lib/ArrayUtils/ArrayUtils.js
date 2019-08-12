"use strict";

exports.__esModule = true;
/**
 * Elimina el primer elemento que matchea con el valor de la propiedad elegida
 * @param array
 * @param value
 * @param property
 */
var removeByProperty = exports.removeByProperty = function removeByProperty(array, value, property) {
    var index = array.findIndex(function (element) {
        return element[property] === value;
    });
    if (index !== -1) array.splice(index, 1);
};

/**
 * Recibe un elemento y una propiedad sobre la cual comparar, si el elemento
 * existe en el array lo actualiza, sino lo inserta al final del mismo.
 * @param array
 * @param newElement
 * @param idProperty: "_id" por defecto
 */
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

var removeByMongoId = exports.removeByMongoId = function removeByMongoId(array, value) {
    removeByProperty(array, value, "_id");
};

var removeByNormalId = exports.removeByNormalId = function removeByNormalId(array, value) {
    removeByProperty(array, value, "id");
};

/**
 * Elimina el elemento en el indice especificado y lo retorna
 * @param array
 * @param index
 * @returns {T[]}
 */
var removeByIndex = exports.removeByIndex = function removeByIndex(array, index) {
    return array.splice(index, 1);
};