export const arrayOk = [1, 2];
export const arrayBad = [ 1, 2 ];

export const arrowOk = () => 1;
export const arrowBad = ()=> 1;

export function blockOk() {
    return 1;
}
export function blockBad() {return 1;}

export const computedOk = arrayOk[0];
export const computedBad = arrayOk[ 0 ];
export class ComputedClassOk {
    [computedOk]() {
        return 1;
    }
}
export class ComputedClassBad {
    [ computedOk ]() {
        return 1;
    }
}

export const callOk = Math.max(1, 2);
export const callBad = Math.max (1, 2);

export function* generatorOk() {
    yield 1;
}
export function *generatorBad() {
    yield 1;
}
export function * generatorBothBad() {
    yield 1;
}
export const generatorMethodOk = {
    *method() {
        yield 1;
    }
};
export const generatorMethodBad = {
    * method() {
        yield 1;
    }
};

export const keyOk = { a: 1 };
export const keyBeforeBad = { a : 1 };
export const keyAfterBad = { a:1 };

export function keywordOk(cond) {
    if (cond) {
        return 1;
    }
    return 2;
}
export function keywordBad(cond) {
    if(cond) {
        return 1;
    }else {
        return 2;
    }
}

export const multiOk = 1 + 2;
export const multiBad = 1  + 2;

export const propertyOk = Math.max;
export const propertyBad = Math .max;

export const curlyOk = { a: 1 };
export const curlyBad = {a: 1};

export const spreadOk = [...arrayOk];
export const spreadBad = [... arrayOk];
export const objectSpreadBad = { ... keyOk };

export function beforeBlocksOk(cond) {
    if (cond) {
        return 1;
    }
    return 2;
}
export function beforeBlocksBad(cond) {
    if (cond){
        return 1;
    }
    return 2;
}

export function namedOk() {
    return 1;
}
export function namedBad () {
    return 1;
}
export const anonymousOk = function () {
    return 1;
};
export const anonymousBad = function() {
    return 1;
};
export const asyncArrowOk = async () => 1;
export const asyncArrowBad = async() => 1;
export const methodOk = {
    method() {
        return 1;
    }
};
export const methodBad = {
    method () {
        return 1;
    }
};
export async function asyncNamedOk() {
    return 1;
}
export async function asyncNamedBad () {
    return 1;
}
export function* generatorNamedOk() {
    yield 1;
}
export function* generatorNamedBad () {
    yield 1;
}

export const parensOk = Math.max(1, 2);
export const parensBad = Math.max( 1, 2 );

export const infixOk = 1 + 2;
export const infixBad = 1+2;

export const unaryOk = !arrayOk;
export const unaryBad = ! arrayOk;
export const unaryWordOk = typeof arrayOk;
export const unaryWordBad = typeof(arrayOk);

// ok
//bad
/* ok */
/*bad */
/// triple slash marker
//! bang marker
/** doc */
/*
 * multiline
 */

export const templateOk = `a${arrayOk}b`;
export const templateBad = `a${ arrayOk }b`;
export const tagOk = String.raw`a`;
export const tagBad = String.raw `a`;

export function* yieldOk() {
    yield* generatorOk();
}
export function* yieldBeforeBad() {
    yield *generatorOk();
}
export function* yieldBothBad() {
    yield * generatorOk();
}
export function* yieldNoneBad() {
    yield*generatorOk();
}
