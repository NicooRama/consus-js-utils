"use strict";

exports.__esModule = true;
var lastIdGenerated = -1;

var generateDomId = exports.generateDomId = function generateDomId() {
    lastIdGenerated++;
    return "id" + lastIdGenerated;
};