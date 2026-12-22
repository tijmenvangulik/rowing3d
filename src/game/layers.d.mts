type Floor={floor:number,ceiling:number}
export function layerHeights(columns:Floor[][]):number[]
export function layerAt<T extends Floor>(levels:T[],z:number):T|undefined
