export function Component(props) {
    return <div>{props.children}</div>;
}
export const Arrow = () => <span />; // expect: func-style, react/function-component-definition

const unused = 1; // expect: no-unused-vars
let counter = 1; // expect: prefer-const
export const doubled = counter * 2;
export const undef = missingGlobal; // expect: no-undef
