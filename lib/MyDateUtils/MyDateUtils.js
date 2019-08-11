"use strict";

exports.__esModule = true;
exports.MyDateUtils = undefined;

var _moment = require("moment");

var _moment2 = _interopRequireDefault(_moment);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var dateFormat = require("dateformat"); /**TODO: cambiar para pasar todo a moment (agregar locale)**/

dateFormat.i18n = {
    dayNames: ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'],
    monthNames: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    timeNames: ['a', 'p', 'am', 'pm', 'A', 'P', 'AM', 'PM']
};

var startOfDayMoment = function startOfDayMoment(date) {
    return (0, _moment2.default)(date).startOf('day');
};

var padStart = function padStart(number) {
    var cantPad = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
    return number.toString().padStart(cantPad, "0");
};

var toISOFormat = function toISOFormat(year, month, day) {
    var hour = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "00";
    var minutes = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "00";
    var seconds = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : "00";
    var milliseconds = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : "000";
    return year + "-" + month + "-" + day + "T" + hour + ":" + minutes + ":" + seconds + "." + milliseconds + "Z";
};

var toSend = function toSend(date) {
    var year = date.getFullYear();
    var month = padStart(date.getMonth() + 1);
    var day = padStart(date.getDate());
    var hour = padStart(date.getHours());
    var minutes = padStart(date.getMinutes());
    var seconds = padStart(date.getSeconds());
    var milliseconds = padStart(date.getMilliseconds(), 3);
    var stringDate = toISOFormat(year, month, day, hour, minutes, seconds, milliseconds);
    return stringDate;
};

var onlyDateToSend = function onlyDateToSend(date) {
    var year = date.getFullYear();
    var month = padStart(date.getMonth() + 1);
    var day = padStart(date.getDate());
    var stringDate = toISOFormat(year, month, day);
    return stringDate;
};

var toDate = function toDate(isoString) {
    var partes = isoString.split("T");
    var dateParts = partes[0].split("-");
    var hourParts = partes[1].split(":");
    var date = new Date(Number(dateParts[0]), Number(dateParts[1] - 1), Number(dateParts[2]), Number(hourParts[0]), Number(hourParts[1]), Number(hourParts[2].substring(0, 2)));
    return date;
};

//normaliza el campo "fecha" o el especificado, de un objeto
var normalizeDate = function normalizeDate(entity) {
    var property = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "fecha";
    return entity[property] = toDate(entity[property]);
};

var startOfDay = function startOfDay(date) {
    return startOfDayMoment(date).toDate();
};
var MyDateUtils = exports.MyDateUtils = {
    normalizeDate: normalizeDate,
    toDate: toDate,
    toSend: toSend,
    onlyDateToSend: onlyDateToSend,
    toArgFormat: function toArgFormat(date) {
        return dateFormat((0, _moment2.default)(date).toDate(), "dd/mm/yyyy HH:MM");
    },
    toReadableFormat: function toReadableFormat(date) {
        return dateFormat(date, "dddd, dd 'de' mmmm 'de' yyyy");
    },
    toHourFormat: function toHourFormat(date) {
        return dateFormat(date, "HH:MM");
    },
    toOnlyDatePart: function toOnlyDatePart(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    },
    substractDays: function substractDays(date, days) {
        return (0, _moment2.default)(date).subtract(days, 'days').toDate();
    },
    addDays: function addDays(date, days) {
        return (0, _moment2.default)(date).add(days, 'days').toDate();
    },
    startOfDay: startOfDay,
    endOfDay: function endOfDay(date) {
        return (0, _moment2.default)(date).endOf('day').toDate();
    },
    isSameDate: function isSameDate(date1, date2) {
        return (0, _moment2.default)(startOfDayMoment(date1)).isSame(startOfDayMoment(date2));
    },
    isSameHour: function isSameHour(date1, date2) {
        return (0, _moment2.default)(date1).isSame(date2, 'hour') && (0, _moment2.default)(date1).isSame(date2, 'minute');
    }
};