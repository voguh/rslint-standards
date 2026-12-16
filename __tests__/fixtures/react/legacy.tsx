import { Component } from "react";
import ReactDOM, { findDOMNode } from "react-dom";

export class Legacy extends Component {
    public state = { count: 0 };

    public UNSAFE_componentWillMount(): void {}

    public componentDidMount(): unknown[] {
        this.state.count = 1;
        this.setState({ count: 1 });
        const node = findDOMNode(this);
        const mounted = this.isMounted();
        const root = ReactDOM.render(<p />, document.body);
        ReactDOM.render(<p />, document.body);

        return [node, mounted, root];
    }

    public render(): JSX.Element {
        return <p ref="legacy" />;
    }
}

export class NoReturn extends Component {
    public render(): void {}
}

export class Deprecated extends Component {
    public render(): JSX.Element {
        return <p />;
    }
}
