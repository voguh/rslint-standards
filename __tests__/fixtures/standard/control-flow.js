export function switches(value) {
    switch (value) {
        case 1:
            console.log(1);
        case 2: // expect: no-fallthrough
            console.log(2);
            break;
        case 3:
        case 4:
            console.log(4);
        // falls through
        case 5: {
            const declared = 5;
            return declared;
        }
        case 6:
            const bad = 6; // expect: no-case-declarations
            return bad;
        case 6: // expect: no-duplicate-case
            return 7;
        default:
            return 0;
    }
}

export function loops(list, flag) {
    for (const item of list) { // expect: no-unreachable-loop
        return item;
    }
    for (const item of list) {
        if (item) {
            return item;
        }
    }
    outer: for (const item of list) {
        for (const other of list) {
            if (other) {
                continue outer;
            }
        }
        if (item) {
            break outer;
        }
    }
    while (flag) { // expect: no-unmodified-loop-condition
        console.log(1);
    }
    while (flag) {
        flag = false;
    }
    while (true) {
        if (Math.random()) {
            break;
        }
    }
    for (; flag, list;) { // expect: no-sequences, no-unmodified-loop-condition
        list = null;
    }
}

export const labelBlockBad = (b) => { // expect: func-style
    foo: b(); // expect: no-labels
};

export function finalizer() {
    try {
        return 1;
    } finally {
        return 2; // expect: no-unsafe-finally
    }
}

export function rethrow() {
    try { // expect: no-useless-catch
        console.log(1);
    } catch (error) {
        throw error;
    }
    try {
        console.log(2);
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export function empties(flag) {
    switch (flag) {} // expect: no-empty
    try {
        console.log(1);
    } catch {} // expect: no-empty
    try {
        console.log(1);
    } catch {
        /* ignored */
    }
}

{ // expect: no-lone-blocks
    console.log(1);
}

export function assignments(list) {
    let match;
    if ((match = list.pop())) {
        console.log(match);
    }
    const picked = (match = list.pop()) ? 1 : 2; // expect: no-cond-assign
    const arrow = () => (match = 1); // expect: func-style
    const noParens = () => { // expect: func-style
        return match = 1; // expect: no-return-assign
    };
    return [picked, arrow, noParens];
}

export function ternaries(flag, value) {
    const boolean = flag ? true : false; // expect: no-unneeded-ternary
    const defaulted = value ? value : 1; // expect: no-unneeded-ternary
    const valid = value ? 1 : 2;
    return [boolean, defaulted, valid];
}

export function booleans(flag) {
    if (!!flag) { // expect: no-extra-boolean-cast
        return 1;
    }
    if (Boolean(flag)) { // expect: no-extra-boolean-cast
        return 2;
    }
    return !!flag;
}

export function useless(flag) {
    if (flag) {
        console.log(1);
    }
    return; // expect: no-useless-return
}
export function usefulReturn(flag) {
    if (flag) {
        return;
    }
    console.log(1);
}

export const sparse = [1, , 2]; // expect: no-sparse-arrays
export const dense = [1, 2];
export const {} = sparse; // expect: no-empty-pattern
export function emptyParam({}) {} // expect: no-empty-pattern
export function filledParam({ a }) {
    return a;
}

export function curlies(flag) {
    if (flag)
        console.log(1); // expect: curly
    if (flag) console.log(2); // expect: curly
    if (flag) {
        console.log(3);
    }
}

export function multiline(flag) {
    const unexpected = flag
        [0]; // expect: no-unexpected-multiline
    const single = flag[0];
    return [unexpected, single];
}
