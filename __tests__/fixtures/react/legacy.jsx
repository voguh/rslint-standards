import { Component } from "react";
import ReactDOM, { findDOMNode } from "react-dom";

export class Legacy extends Component {
    state = { count: 0 };

    UNSAFE_componentWillMount() {}

    componentDidMount() {
        this.state.count = 1; // expect: react/no-direct-mutation-state
        this.setState({ count: 1 });
        const node = findDOMNode(this); // expect: react/no-find-dom-node
        const mounted = this.isMounted(); // expect: react/no-is-mounted
        const root = ReactDOM.render(<p />, document.body); // expect: react/no-render-return-value, react/no-deprecated
        ReactDOM.render(<p />, document.body); // expect: react/no-deprecated

        return [node, mounted, root];
    }

    render() {
        return <p ref="legacy" />; // expect: react/no-string-refs
    }
}

export class NoReturn extends Component {
    render() {} // expect: react/require-render-return
}

export class Deprecated extends Component {
    render() {
        return <p />;
    }
}
