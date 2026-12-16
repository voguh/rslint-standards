it("a", () => {
    const p = Promise.resolve(1);
    const q = Promise.resolve(2);

    return Promise.any([p.then((v) => expect(v).toBe(1)), q.then((v) => expect(v).toBe(2))]);
});
