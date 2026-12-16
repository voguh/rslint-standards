let counter = 1;
export const doubled = counter * 2;

let reassigned = 1;
reassigned = 2;
export { reassigned };

export const globalRef = missingGlobal;

export var legacy = 1;
export const arrayCtor = new Array(1, 2);
