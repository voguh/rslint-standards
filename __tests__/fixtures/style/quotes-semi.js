export const quotesOk = "a";
export const quotesSingleBad = 'a';
export const quotesAvoidEscapeOk = 'say "a"';
export const quotesTemplateOk = `a`;
export const quotesLongBreakOk =
    "a long string that was moved to the next line after the equals sign to stay inside the limit of columns";

export const propsOk = { a: 1, "b-c": 2 };
export const propsQuotedOk = { "a": 1 };

export const semiOk = 1;
export const semiMissingBad = 1

export function semiSpacingOk() {
    return 1;
}
export function semiSpacingBeforeBad() {
    return 1 ;
}
export function semiSpacingAfterBad() {
    const a = 1;return a;
}
