/**
 * @param elementsCount
 * @param pageSize
 * @param pageNumber: init in 0.
 * @returns {number}
 */
const normalizePageSelected = (elementsCount, pageSize, pageNumber) => pageCount(elementsCount, pageSize) >= pageNumber + 1 ? pageNumber : 0;
const pageCount = (elementsCount, pageSize) => Math.ceil(elementsCount / pageSize);
const areNavigationNecesary = (pageCount) => pageCount <= 1;

const PaginationUtils = {
    normalizePageSelected,
    pageCount,
    areNavigationNecesary,
    pageState : (pageNumber, pageSize, elements) => {
        if (!elements) return {elements, pageNumber};
        pageNumber = normalizePageSelected(elements.length, pageSize, pageNumber);
        let initOfPage = (pageNumber) * pageSize;
        const elementsOfPage = elements.slice(initOfPage, initOfPage + pageSize);
        return {elements: elementsOfPage, pageNumber};
    }
};

export default PaginationUtils;