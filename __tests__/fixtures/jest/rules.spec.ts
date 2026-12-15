import { mocked } from "./__mocks__/mocked"; // expect: jest/no-mocks-import

export const exported = 1; // expect: jest/no-export

// it("commented out", () => {}); // expect: jest/no-commented-out-tests

expect(1).toBe(1); // expect: jest/no-standalone-expect

describe("rules", async () => { // expect: jest/valid-describe-callback
    it("", () => { // expect: jest/valid-title
        expect(mocked).toBe(1);
    });

    it("no assertion", () => { // expect: jest/expect-expect
        mocked.toString();
    });

    it("done callback", (done) => { // expect: jest/no-done-callback
        expect(mocked).toBe(1);
        done();
    });

    it("conditional", () => {
        if (mocked) {
            expect(mocked).toBe(1); // expect: jest/no-conditional-expect
        }
    });

    it("incomplete expect", () => {
        expect(mocked); // expect: jest/valid-expect
    });

    it("promise", () => {
        Promise.resolve(1).then((value) => { // expect: jest/valid-expect-in-promise
            expect(value).toBe(1);
        });
    });

    it("snapshot", () => {
        expect(mocked).toMatchInlineSnapshot(`${mocked}`); // expect: jest/no-interpolation-in-snapshots
    });

    it("jasmine", () => {
        expect(jasmine.any(Number)).toBeTruthy(); // expect: jest/no-jasmine-globals
    });

    it("deprecated", () => {
        jest.resetModuleRegistry(); // expect: jest/no-deprecated-functions
        expect(mocked).toBe(1);
    });
});
