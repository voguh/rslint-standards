module.exports = [
    {
        rule: "unicorn/prefer-string-slice",
        case: "style/__code__/fix-prefer-string-slice-undefined.ts",
        kind: "fix",
        level: "error",
        reason: "a correção reescreve `s.substring(0, a)` para `s.slice(0, Math.max(0, a))`, o que muda o resultado "
            + "quando `a` é `undefined`"
    }
];
