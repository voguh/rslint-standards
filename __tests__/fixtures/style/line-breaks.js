const items = [1, 2];

export const dotOk = items
    .map((item) => item)
    .filter(Boolean);
export const dotBad = items. // expect: @stylistic/dot-location
    map((item) => item);

export const curlyOk = {
    a: 1,
    b: 2
};
export const curlySingleOk = { a: 1, b: 2 };
export const curlyOpenBad = { a: 1, // expect: @stylistic/object-curly-newline, @stylistic/exp-list-style
    b: 2 // expect: @stylistic/exp-list-style
};
export const curlyCloseBad = {
    a: 1,
    b: 2 }; // expect: @stylistic/object-curly-newline, @stylistic/exp-list-style

export const propertySameLineOk = { a: 1, b: 2 };
export const propertyBad = {
    a: 1, b: 2, // expect: @stylistic/object-property-newline, @stylistic/exp-list-style
    c: 3
};

export const operatorBeforeOk = 1
    + 2;
export const operatorAfterBad = 1 + // expect: @stylistic/operator-linebreak
    2;
export const assignmentAfterOk =
    1;
export const assignmentBeforeBad
    = 1; // expect: @stylistic/operator-linebreak
export const ternaryOk = items.length
    ? 1
    : 2;
export const ternaryQuestionBad = items.length ? // expect: @stylistic/operator-linebreak
    1
    : 2;
export const ternaryColonBad = items.length
    ? 1 : // expect: @stylistic/operator-linebreak
    2;
export const logicalBeforeOk = items.length
    && items[0];
export const logicalAfterBad = items.length && // expect: @stylistic/operator-linebreak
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
export const mixBad = foo(a, b, // expect: @stylistic/function-call-argument-newline, @stylistic/function-paren-newline
    c); // expect: @stylistic/function-paren-newline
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
export const parenOpenBad = foo(a, // expect: @stylistic/function-paren-newline
    {
        b: 1
    }
);
export const parenCloseBad = foo(a, b, {
    c: 1
}
); // expect: @stylistic/function-paren-newline

export const arrayOneLineOk = [a, b, c];
export const arrayEachLineOk = [
    a,
    b,
    c
];
export const arrayBracketBad = [a, // expect: @stylistic/exp-list-style
    b, // expect: @stylistic/exp-list-style
    c // expect: @stylistic/exp-list-style
]; // expect: @stylistic/array-bracket-newline
export const arrayElementBad = [
    a, b, // expect: @stylistic/exp-list-style
    c
];
export const callArrayOk = foo([
    a,
    b
]);
