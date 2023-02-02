export const roundToTwoDecimals = (num: number): number => Math.round(num * 100) / 100;

export const roundToNext5 = (x: number) => Math.ceil(x/5)*5
export const roundToPrev5 = (x: number) => Math.floor(x/5)*5

export const multiplesOf5 = (min: number, max: number) => {
    const multiples = [];
    for(let i = min; i <= max; i = i+5){
        multiples.push(i);
    };
    return multiples;
}
