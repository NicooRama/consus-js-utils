export class StrUtils{
    static numbers=["0","1","2","3","4","5","6","7","8","9"];

    static removeAccents(str){
        return str.normalize('NFD').replace(/[\u0300-\u036f]/g, "")
    }

    static normalize(str){
        return this.removeAccents(str.toLowerCase());
    }

    static normalizedCompare(str1, str2){
        return this.removeAccents(str1.toLowerCase()) === this.removeAccents(str2.toLowerCase());
    }

    static firstCapitalize(str){
        if(!str) return "";
        return  str[0].toUpperCase() + str.substring(1)
    }

    static lastCaracter(str){
        return str[str.length-1]
    }

    static removeLastChar(str){
        return str.substring(0,str.length-1)
    }

    static isEmpty(str){
        return !str || str==='';
    }

    static count=function(str,caracter) {
        let result = 0, i = 0;
        for(i;i<str.length;i++)if(str[i]===caracter)result++;
        return result;
    };

    static isCharNumber = (caracter)=> {return StrUtils.numbers.indexOf(caracter)!==-1};

    static toNumber = (str) => Number(str.replace(",","."));

    static isString = (str) => typeof str === 'string'
}
