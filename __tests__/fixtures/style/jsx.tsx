const cond: boolean = true;
function noop(): void {}

export const quotesOk = <div className="a" />;
export const quotesSingleBad = <div className='a' />;

export const closingBracketBad = (
    <div
        className="a"
        id="b" />
);

export const closingTagBad = (
    <div>
        text
        </div>
);

export const curlyOk = <div className="a" onClick={noop}>{cond}</div>;
export const curlyBad = <div onClick={ noop } />;

export const equalsBad = <div className = "a" />;

export const firstPropBad = (
    <div className="a"
        id="b"
    />
);

export const indentPropsBad = (
    <div
      className="a"
    />
);

export const maxPropsBad = (
    <div
        className="a" id="b"
    />
);

export const tagSpacingBad = <div className="a"/>;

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
export const ternaryJsxSameLineBad = cond ? (
    <div>
        <span />
    </div>
) : null;
