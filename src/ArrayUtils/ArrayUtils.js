/**
 * Elimina el primer elemento que matchea con el valor de la propiedad elegida
 * TODO: modificar para que pueda borrarse segun propiedades anidadas, ejmplo: foo.bar.id
 * @param array
 * @param value
 * @param property
 */
export const removeByProperty = (array,value,property) => {
    const index = array.findIndex(element => element[property] === value);
    if(index!==-1) array.splice(index, 1);
};

/**
 * Recibe un elemento y una propiedad sobre la cual comparar, si el elemento
 * existe en el array lo actualiza, sino lo inserta al final del mismo.
 * @param array
 * @param newElement
 * @param idProperty: "_id" por defecto
 */
export const replaceOrPushById = (array, newElement, idProperty="_id") => {
    const index = array.findIndex(element => element[idProperty] === newElement[idProperty]);
    index===-1 ? array.push(newElement) : array[index] = newElement;
};

export const removeById = (array,value) => {
    removeByProperty(array,value,"_id");
};

export const removeByMongoId = (array,value) => {
    removeByProperty(array,value,"_id");
};

export const removeByNormalId = (array,value) => {
    removeByProperty(array,value,"id");
};

/**
 * Elimina el elemento en el indice especificado y lo retorna
 * @param array
 * @param index
 * @returns {T[]}
 */
export const removeByIndex = (array, index) => array.splice(index, 1);
