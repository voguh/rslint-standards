export function withStatement(o: object): void {
    with (o) {
        fn();
    }
}
