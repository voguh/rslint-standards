describe("jest", () => {
    it("valid", () => {
        expect(1).toBe(1);
    });

    it.only("focused", () => {
        expect(1).toBe(1);
    });

    it("same title", () => {
        expect(1).toBe(1);
    });

    it("same title", () => {
        expect(1).toBe(1);
    });

    it("alias", () => {
        const fn = jest.fn();
        expect(fn).toBeCalled();
    });

    xit("prefixed", () => {
        expect(1).toBe(1);
    });
});
