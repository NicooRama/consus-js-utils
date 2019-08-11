export const removeByProperty = (array,value,property) => {
    const index = array.findIndex(element => element[property] === value);
    if(index!==-1) array.splice(index, 1);
};

export const replaceOrPushById = (array, newElement, idProperty="_id") => {
    const index = array.findIndex(element => element[idProperty] === newElement[idProperty]);
    index===-1 ? array.push(newElement) : array[index] = newElement;
};

export const removeById = (array,value) => {
    removeByProperty(array,value,"_id");
};

export const removeByIndex = (array, index) => array.splice(index, 1);
