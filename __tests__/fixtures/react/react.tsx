import { useState } from "react";

function Item({ label }: { label: string }): JSX.Element {
    return <li>{label}</li>;
}

export function List({ items }: { items: string[] }): JSX.Element {
    const [count] = useState(0);

    const missingKey = items.map((item) => <li>{item}</li>); // expect: react/jsx-key
    const validKey = items.map((item) => <li key={item}>{item}</li>);
    const fragmentBad = items.map((item) => <>{item}</>); // expect: react/jsx-key, react/jsx-no-useless-fragment
    const duplicateBad = [<li key="a" />, <li key="a" />]; // expect: react/jsx-key

    return (
        <ul>
            {missingKey}
            {validKey}
            {fragmentBad}
            {duplicateBad}
            <Item label={String(count)} />
        </ul>
    );
}

export function Conditional({ enabled }: { enabled: boolean }): JSX.Element | null {
    if (enabled) {
        useState(0); // expect: react-hooks/rules-of-hooks
    }

    return null;
}
