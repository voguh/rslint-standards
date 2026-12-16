import { Component } from "react";
import ReactDOM, { findDOMNode } from "react-dom";

export class Legacy extends Component {
    state = { count: 0 };

    UNSAFE_componentWillMount() {}

    componentDidMount() {
        this.state.count = 1;
        this.setState({ count: 1 });
        const node = findDOMNode(this);
        const mounted = this.isMounted();
        const root = ReactDOM.render(<p />, document.body);
        ReactDOM.render(<p />, document.body);

        return [node, mounted, root];
    }

    render() {
        return <p ref="legacy" />;
    }
}

export class NoReturn extends Component {
    render() {}
}

export class Deprecated extends Component {
    render() {
        return <p />;
    }
}
