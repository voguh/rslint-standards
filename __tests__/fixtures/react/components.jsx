import { memo, useEffect, useState } from "react";

import { Child } from "./child";

export const Anonymous = memo(() => <p>anonymous</p>); // expect: react/display-name

export const Named = memo(function Named() {
    return <p>named</p>;
});

export function Props({ label }) {
    return <p>{label}</p>;
}

export function HooksViolation({ enabled }) {
    if (enabled) {
        useEffect(() => {}, []); // expect: react-hooks/rules-of-hooks
    }

    const [count] = useState(0);

    useEffect(() => {
        document.title = String(count);
    }, []);

    return <Child />;
}

export function NoReactImport() {
    return <></>; // expect: react/jsx-no-useless-fragment
}
