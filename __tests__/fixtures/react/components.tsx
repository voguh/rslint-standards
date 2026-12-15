import { memo, useEffect, useState } from "react";

import { Child } from "./child";

export const Anonymous = memo(() => <p>anonymous</p>); // expect: react/display-name

export const Named = memo(function Named(): JSX.Element {
    return <p>named</p>;
});

export function Props({ label }: { label: string }): JSX.Element {
    return <p>{label}</p>;
}

export function HooksViolation({ enabled }: { enabled: boolean }): JSX.Element {
    if (enabled) {
        useEffect(() => {}, []); // expect: react-hooks/rules-of-hooks
    }

    const [count] = useState(0);

    useEffect(() => {
        document.title = String(count);
    }, []);

    return <Child />;
}

export function NoReactImport(): JSX.Element {
    return <></>; // expect: react/jsx-no-useless-fragment
}
