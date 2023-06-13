const numbers=["0","1","2","3","4","5","6","7","8","9"];

const removeAccents = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, "");

const normalize = (str) => removeAccents(str.toLowerCase());

const normalizedCompare = (str1, str2) => {
    if(!str1 && !str2) return true;
    if((str1 && !str2) || (!str1 && str2)) return false;
    return removeAccents(str1.toLowerCase()) === removeAccents(str2.toLowerCase());
};

const firstCapitalize = (str) => {
    if(!str) return "";
    return  str[0].toUpperCase() + str.substring(1)
};

const lastCaracter = (str) => str[str.length-1];

const removeLastChar = (str) => str.substring(0,str.length-1);

const isEmpty = (str) => !str || str==='';

const count = (str,caracter) => {
    let result = 0, i = 0;
    for(i;i<str.length;i++)if(str[i]===caracter)result++;
    return result;
};

const isCharNumber = (caracter)=> numbers.indexOf(caracter)!==-1;

const toNumber = (str) => Number(str.replace(",","."));

const isString = (str) => typeof str === 'string';

const stringArrayToText = (phrases: string[], connector = 'y') => {
    phrases = [...phrases];
    let lastPhrase;
    if(phrases.length > 1) {
        lastPhrase = phrases.pop()
    }
    let text = phrases.join(', ')
    if(lastPhrase) {
        text += ` ${connector} ${lastPhrase}`
    }
    return text;
}

const emojisRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]|\u200D|\uFE0F|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|[\u2600-\u27FF]/g;
const removeEmojis = (text: string) => {
    // Remove emojis from the text using the regular expression
    return text.replace(emojisRegex, '');
}

export const StrUtils = {
    removeAccents,
    normalize,
    normalizedCompare,
    firstCapitalize,
    lastCaracter,
    removeLastChar,
    isEmpty,
    count,
    isCharNumber,
    toNumber,
    isString,
    stringArrayToText,
    removeEmojis
};
