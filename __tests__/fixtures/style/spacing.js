export const arrayOk = [1, 2];
export const arrayBad = [ 1, 2 ]; // expect: @stylistic/array-bracket-spacing, @stylistic/exp-list-style

export const arrowOk = () => 1; // expect: func-style
export const arrowBad = ()=> 1; // expect: @stylistic/arrow-spacing, func-style

export function blockOk() {
    return 1;
}
export function blockBad() {return 1;} // expect: @stylistic/block-spacing, @stylistic/brace-style, @stylistic/max-statements-per-line, @stylistic/max-len

export const computedOk = arrayOk[0];
export const computedBad = arrayOk[ 0 ]; // expect: @stylistic/computed-property-spacing
export class ComputedClassOk {
    [computedOk]() {
        return 1;
    }
}
export class ComputedClassBad {
    [ computedOk ]() { // expect: @stylistic/computed-property-spacing
        return 1;
    }
}

export const callOk = Math.max(1, 2);
export const callBad = Math.max (1, 2); // expect: @stylistic/function-call-spacing

export function* generatorOk() {
    yield 1;
}
export function *generatorBad() { // expect: @stylistic/generator-star-spacing
    yield 1;
}
export function * generatorBothBad() { // expect: @stylistic/generator-star-spacing
    yield 1;
}
export const generatorMethodOk = {
    *method() {
        yield 1;
    }
};
export const generatorMethodBad = {
    * method() { // expect: @stylistic/generator-star-spacing
        yield 1;
    }
};

export const keyOk = { a: 1 };
export const keyBeforeBad = { a : 1 }; // expect: @stylistic/key-spacing
export const keyAfterBad = { a:1 }; // expect: @stylistic/key-spacing

export function keywordOk(cond) {
    if (cond) {
        return 1;
    }
    return 2;
}
export function keywordBad(cond) {
    if(cond) { // expect: @stylistic/keyword-spacing
        return 1;
    }else { // expect: @stylistic/keyword-spacing
        return 2;
    }
}

export const multiOk = 1 + 2;
export const multiBad = 1  + 2; // expect: @stylistic/no-multi-spaces

export const propertyOk = Math.max;
export const propertyBad = Math .max; // expect: @stylistic/no-whitespace-before-property

export const curlyOk = { a: 1 };
export const curlyBad = {a: 1}; // expect: @stylistic/object-curly-spacing, @stylistic/exp-list-style

export const spreadOk = [...arrayOk];
export const spreadBad = [... arrayOk]; // expect: @stylistic/rest-spread-spacing
export const objectSpreadBad = { ... keyOk }; // expect: @stylistic/rest-spread-spacing

export function beforeBlocksOk(cond) {
    if (cond) {
        return 1;
    }
    return 2;
}
export function beforeBlocksBad(cond) {
    if (cond){ // expect: @stylistic/space-before-blocks
        return 1;
    }
    return 2;
}

export function namedOk() {
    return 1;
}
export function namedBad () { // expect: @stylistic/space-before-function-paren
    return 1;
}
export const anonymousOk = function () { // expect: func-style
    return 1;
};
export const anonymousBad = function() { // expect: @stylistic/space-before-function-paren, func-style
    return 1;
};
export const asyncArrowOk = async () => 1; // expect: func-style
export const asyncArrowBad = async() => 1; // expect: @stylistic/space-before-function-paren, func-style
export const methodOk = {
    method() {
        return 1;
    }
};
export const methodBad = {
    method () { // expect: @stylistic/space-before-function-paren
        return 1;
    }
};
export async function asyncNamedOk() {
    return 1;
}
export async function asyncNamedBad () { // expect: @stylistic/space-before-function-paren
    return 1;
}
export function* generatorNamedOk() {
    yield 1;
}
export function* generatorNamedBad () { // expect: @stylistic/space-before-function-paren
    yield 1;
}

export const parensOk = Math.max(1, 2);
export const parensBad = Math.max( 1, 2 ); // expect: @stylistic/space-in-parens

export const infixOk = 1 + 2;
export const infixBad = 1+2; // expect: @stylistic/space-infix-ops

export const unaryOk = !arrayOk;
export const unaryBad = ! arrayOk; // expect: @stylistic/space-unary-ops
export const unaryWordOk = typeof arrayOk;
export const unaryWordBad = typeof(arrayOk); // expect: @stylistic/space-unary-ops

// ok
//bad // expect: @stylistic/spaced-comment
/* ok */
/*bad */ // expect: @stylistic/spaced-comment
/// triple slash marker
//! bang marker
/** doc */
/*
 * multiline
 */

export const templateOk = `a${arrayOk}b`;
export const templateBad = `a${ arrayOk }b`; // expect: @stylistic/template-curly-spacing
export const tagOk = String.raw`a`;
export const tagBad = String.raw `a`; // expect: @stylistic/template-tag-spacing

export function* yieldOk() {
    yield* generatorOk();
}
export function* yieldBeforeBad() {
    yield *generatorOk(); // expect: @stylistic/yield-star-spacing
}
export function* yieldBothBad() {
    yield * generatorOk(); // expect: @stylistic/yield-star-spacing
}
export function* yieldNoneBad() {
    yield*generatorOk(); // expect: @stylistic/yield-star-spacing
}
