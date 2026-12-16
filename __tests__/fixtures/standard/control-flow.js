export function switches(value) {
    switch (value) {
        case 1:
            console.log(1);
        case 2:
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
            const bad = 6;
            return bad;
        case 6:
            return 7;
        default:
            return 0;
    }
}

export function loops(list, flag) {
    for (const item of list) {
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
    while (flag) {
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
    for (; flag, list;) {
        list = null;
    }
}

export const labelBlockBad = (b) => {
    foo: b();
};

export function finalizer() {
    try {
        return 1;
    } finally {
        return 2;
    }
}

export function rethrow() {
    try {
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
    switch (flag) {}
    try {
        console.log(1);
    } catch {}
    try {
        console.log(1);
    } catch {
        /* ignored */
    }
}

{
    console.log(1);
}

export function assignments(list) {
    let match;
    if ((match = list.pop())) {
        console.log(match);
    }
    const picked = (match = list.pop()) ? 1 : 2;
    const arrow = () => (match = 1);
    const noParens = () => {
        return match = 1;
    };
    return [picked, arrow, noParens];
}

export function ternaries(flag, value) {
    const boolean = flag ? true : false;
    const defaulted = value ? value : 1;
    const valid = value ? 1 : 2;
    return [boolean, defaulted, valid];
}

export function booleans(flag) {
    if (!!flag) {
        return 1;
    }
    if (Boolean(flag)) {
        return 2;
    }
    return !!flag;
}

export function useless(flag) {
    if (flag) {
        console.log(1);
    }
    return;
}
export function usefulReturn(flag) {
    if (flag) {
        return;
    }
    console.log(1);
}

export const sparse = [1, , 2];
export const dense = [1, 2];
export const {} = sparse;
export function emptyParam({}) {}
export function filledParam({ a }) {
    return a;
}

export function curlies(flag) {
    if (flag)
        console.log(1);
    if (flag) console.log(2);
    if (flag) {
        console.log(3);
    }
}

export function multiline(flag) {
    const unexpected = flag
        [0];
    const single = flag[0];
    return [unexpected, single];
}
