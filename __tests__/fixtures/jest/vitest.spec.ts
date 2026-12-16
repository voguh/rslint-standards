import { expect, test } from "vitest";

test("a", () => {
    if (Math.random() > 1) {
        expect(1).toBe(1);
    }
    expect(1).toBeCalled();
});

test("b", () => {});

test(" c", () => {
    expect(1).toBe(1);
});

test("d", async () => {
    expect(Promise.resolve(1)).resolves.toBe(1);
});

export const exported = 1;
