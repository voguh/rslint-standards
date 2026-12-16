const renamed = {
    "unicorn/no-for-each": "unicorn/no-array-for-each"
};

module.exports = function rename(rules) {
    return Object.fromEntries(Object.entries(rules).map(([rule, value]) => [renamed[rule] ?? rule, value]));
};
