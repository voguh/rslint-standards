import { useState } from "react";

function Item({ label }) {
    return <li>{label}</li>;
}

export function List({ items }) {
    const [count] = useState(0);

    const missingKey = items.map((item) => <li>{item}</li>);
    const validKey = items.map((item) => <li key={item}>{item}</li>);
    const fragmentBad = items.map((item) => <>{item}</>);
    const duplicateBad = [<li key="a" />, <li key="a" />];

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

export function Conditional({ enabled }) {
    if (enabled) {
        useState(0);
    }

    return null;
}
