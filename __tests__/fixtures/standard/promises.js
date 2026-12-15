export const asyncExecutor = new Promise(async (resolve) => resolve(1)); // expect: no-async-promise-executor
export const syncExecutor = new Promise((resolve) => {
    resolve(1);
});
export const emptyReject = Promise.reject(); // expect: prefer-promise-reject-errors
export const errorReject = Promise.reject(new Error("failure"));
export const badReject = new Promise((resolve, reject) => reject("failure")); // expect: prefer-promise-reject-errors
export const badRejectName = new Promise((resolve, fail) => fail(new Error("failure"))); // expect: promise/param-names
export const goodNames = new Promise((resolve, reject) => reject(new Error("failure")));
