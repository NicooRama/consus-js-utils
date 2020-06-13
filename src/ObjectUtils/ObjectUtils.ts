const isObjectEmpty = (obj: object): boolean => Object.entries(obj).length === 0 && obj.constructor === Object;

/** A traves de un string que contiene la accessor (Ej: foo.sarasa.ne) obtiene el valor(foo: {sarasa:{nee}})
 */

export const normalizeAccessor = (baseObject, accessor, limit = 0): any => {
    const parts = accessor.split(".");
    let finalValue = baseObject[parts[0]];
    for(let i=1; i<parts.length - limit; i++){
        if(finalValue){
            finalValue = finalValue[parts[i]];
        }else{
            break;
        }
    }
    return finalValue;
};

export const normalizeContainerAccessor = (baseObject, accessor): any => normalizeAccessor(baseObject, accessor, 1);

export const lastAccessor = (accessor: string): string => accessor.split(".").pop();

export const ObjectUtils = {
    isEmpty: (object) => object === undefined || object === null || object === "" || isObjectEmpty(object),
    isObjectEmpty,
    normalizeAccessor,
    normalizeContainerAccessor,
    lastAccessor
};