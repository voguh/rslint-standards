import { mocked } from "./__mocks__/mocked";

export const exported = 1;

// it("commented out", () => {});

expect(1).toBe(1);

describe("rules", async () => {
    it("", () => {
        expect(mocked).toBe(1);
    });

    it("no assertion", () => {
        mocked.toString();
    });

    it("done callback", (done) => {
        expect(mocked).toBe(1);
        done();
    });

    it("conditional", () => {
        if (mocked) {
            expect(mocked).toBe(1);
        }
    });

    it("incomplete expect", () => {
        expect(mocked);
    });

    it("promise", () => {
        Promise.resolve(1).then((value) => {
            expect(value).toBe(1);
        });
    });

    it("snapshot", () => {
        expect(mocked).toMatchInlineSnapshot(`${mocked}`);
    });

    it("jasmine", () => {
        expect(jasmine.any(Number)).toBeTruthy();
    });

    it("deprecated", () => {
        jest.resetModuleRegistry();
        expect(mocked).toBe(1);
    });
});
