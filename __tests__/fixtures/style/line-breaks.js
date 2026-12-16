const items = [1, 2];

export const dotOk = items
    .map((item) => item)
    .filter(Boolean);
export const dotBad = items.
    map((item) => item);

export const curlyOk = {
    a: 1,
    b: 2
};
export const curlySingleOk = { a: 1, b: 2 };
export const curlyOpenBad = { a: 1,
    b: 2
};
export const curlyCloseBad = {
    a: 1,
    b: 2 };

export const propertySameLineOk = { a: 1, b: 2 };
export const propertyBad = {
    a: 1, b: 2,
    c: 3
};

export const operatorBeforeOk = 1
    + 2;
export const operatorAfterBad = 1 +
    2;
export const assignmentAfterOk =
    1;
export const assignmentBeforeBad
    = 1;
export const ternaryOk = items.length
    ? 1
    : 2;
export const ternaryQuestionBad = items.length ?
    1
    : 2;
export const ternaryColonBad = items.length
    ? 1 :
    2;
export const logicalBeforeOk = items.length
    && items[0];
export const logicalAfterBad = items.length &&
    items[0];

function foo(...args) {
    return args;
}
function effect(fn, deps) {
    return [fn, deps];
}
const a = 1;
const b = 2;
const c = 3;
const x = 4;

export const callArgsOneLineOk = foo(a, b, c);
export const callArgsEachLineOk = foo(
    a,
    b,
    c
);
export const mixBad = foo(a, b,
    c);
export const callObjectLastOk = foo(a, {
    b: 1
});
export const callEffectOk = effect(() => {
    foo(x);
}, [x]);
export const callSingleMultilineOk = foo(
    effect(a, b)
);
export const callSingleArrayOk = foo([
    a,
    b
]);
export const parenOpenBad = foo(a,
    {
        b: 1
    }
);
export const parenCloseBad = foo(a, b, {
    c: 1
}
);

export const arrayOneLineOk = [a, b, c];
export const arrayEachLineOk = [
    a,
    b,
    c
];
export const arrayBracketBad = [a,
    b,
    c
];
export const arrayElementBad = [
    a, b,
    c
];
export const callArrayOk = foo([
    a,
    b
]);
