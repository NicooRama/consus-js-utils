"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PaginationUtils = void 0;
/**
 * @param elementsCount
 * @param pageSize
 * @param pageNumber: init in 0.
 * @returns {number}
 */

var normalizePageSelected = function normalizePageSelected(elementsCount, pageSize, pageNumber) {
  return pageCount(elementsCount, pageSize) >= pageNumber + 1 ? pageNumber : 0;
};

var pageCount = function pageCount(elementsCount, pageSize) {
  return Math.ceil(elementsCount / pageSize);
};

var areNavigationNecesary = function areNavigationNecesary(pageCount) {
  return pageCount <= 1;
};

var PaginationUtils = {
  normalizePageSelected: normalizePageSelected,
  pageCount: pageCount,
  areNavigationNecesary: areNavigationNecesary,
  pageState: function pageState(pageNumber, pageSize, elements) {
    if (!elements) return {
      elements: elements,
      pageNumber: pageNumber
    };
    pageNumber = normalizePageSelected(elements.length, pageSize, pageNumber);
    var initOfPage = pageNumber * pageSize;
    var elementsOfPage = elements.slice(initOfPage, initOfPage + pageSize);
    return {
      elements: elementsOfPage,
      pageNumber: pageNumber
    };
  }
};
exports.PaginationUtils = PaginationUtils;