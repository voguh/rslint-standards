const cond: boolean = true;
function noop(): void {}

export const quotesOk = <div className="a" />;
export const quotesSingleBad = <div className='a' />; // expect: @stylistic/jsx-quotes

export const closingBracketBad = (
    <div
        className="a"
        id="b" /> // expect: @stylistic/jsx-closing-bracket-location
);

export const closingTagBad = (
    <div>
        text
        </div> // expect: @stylistic/jsx-closing-tag-location, @stylistic/indent
);

export const curlyOk = <div className="a" onClick={noop}>{cond}</div>;
export const curlyBad = <div onClick={ noop } />; // expect: @stylistic/jsx-curly-spacing

export const equalsBad = <div className = "a" />; // expect: @stylistic/jsx-equals-spacing

export const firstPropBad = (
    <div className="a" // expect: @stylistic/jsx-first-prop-new-line
        id="b"
    />
);

export const indentPropsBad = (
    <div
      className="a" // expect: @stylistic/jsx-indent-props, @stylistic/indent
    />
);

export const maxPropsBad = (
    <div
        className="a" id="b" // expect: @stylistic/jsx-max-props-per-line
    />
);

export const tagSpacingBad = <div className="a"/>; // expect: @stylistic/jsx-tag-spacing

export function Generic<T>({ value }: { value: T }): unknown {
    return (
        <div>
            {cond
                ? (
                    <span>
                        {String(value)}
                    </span>
                )
                : null}
        </div>
    );
}
export const genericCallOk = <Generic<string> value="a" />;
export const wrapOk = (
    <div>
        <span />
    </div>
);
export const ternaryJsxOk = cond
    ? (
        <div>
            <span />
        </div>
    )
    : null;
export const ternaryJsxSameLineBad = cond ? ( // expect: @stylistic/multiline-ternary
    <div>
        <span />
    </div>
) : null;
