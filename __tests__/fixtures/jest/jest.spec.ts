describe("jest", () => {
    it("valid", () => {
        expect(1).toBe(1);
    });

    it.only("focused", () => { // expect: jest/no-focused-tests
        expect(1).toBe(1);
    });

    it("same title", () => {
        expect(1).toBe(1);
    });

    it("same title", () => { // expect: jest/no-identical-title
        expect(1).toBe(1);
    });

    it("alias", () => {
        const fn = jest.fn();
        expect(fn).toBeCalled(); // expect: jest/no-alias-methods
    });

    xit("prefixed", () => { // expect: jest/no-test-prefixes, jest/no-disabled-tests
        expect(1).toBe(1);
    });
});
