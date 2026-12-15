const other = 1;
const unique = 2;

export const dupe = 1; // expect: import/export
export { other as dupe }; // expect: import/export
export { unique };
