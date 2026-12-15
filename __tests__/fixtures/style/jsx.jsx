const cond = true;
function noop() {}

export const quotesOk = <div className="a" />;
export const quotesSingleBad = <div className='a' />; // expect: @stylistic/jsx-quotes
export const quotesAvoidEscapeOk = <div title='say "a"' />;

export const closingBracketOk = (
    <div
        className="a"
        id="b"
    />
);
export const closingBracketBad = (
    <div
        className="a"
        id="b"
        /> // expect: @stylistic/jsx-closing-bracket-location, @stylistic/indent
);
export const closingBracketSameLineBad = (
    <div
        className="a"
        id="b" /> // expect: @stylistic/jsx-closing-bracket-location
);

export const closingBracketMidLineOk = (
    <div>
        Hi <b
            className="a"
        >
            foo
        </b>
    </div>
);

export const closingTagOk = (
    <div>
        text
    </div>
);
export const closingTagBad = (
    <div>
        text
        </div> // expect: @stylistic/jsx-closing-tag-location, @stylistic/indent
);

export const curlyOk = <div className="a" onClick={noop}>{cond}</div>;
export const curlyAttributeBad = <div onClick={ noop } />; // expect: @stylistic/jsx-curly-spacing
export const curlyChildrenBad = <div>{ cond }</div>; // expect: @stylistic/jsx-curly-spacing

export const equalsOk = <div className="a" />;
export const equalsBad = <div className = "a" />; // expect: @stylistic/jsx-equals-spacing

export const firstPropOk = (
    <div
        className="a"
        id="b"
    />
);
export const firstPropSingleOk = <div className="a" />;
export const firstPropBad = (
    <div className="a" // expect: @stylistic/jsx-first-prop-new-line
        id="b"
    />
);

export const indentPropsOk = (
    <div
        className="a"
        id="b"
    />
);
export const indentPropsBad = (
    <div
      className="a" // expect: @stylistic/jsx-indent-props, @stylistic/indent
      id="b" // expect: @stylistic/jsx-indent-props, @stylistic/indent
    />
);

export const maxPropsOk = <div className="a" id="b" />;
export const maxPropsBad = (
    <div
        className="a" id="b" // expect: @stylistic/jsx-max-props-per-line
    />
);

export const tagSpacingOk = <div className="a" />;
export const tagSelfClosingBad = <div className="a"/>; // expect: @stylistic/jsx-tag-spacing
export const tagClosingSlashBad = <div>text</ div>; // expect: @stylistic/jsx-tag-spacing
export const tagAfterOpeningBad = < div className="a" />; // expect: @stylistic/jsx-tag-spacing
export const tagCloseBad = <i id="1" ></i>; // expect: @stylistic/jsx-tag-spacing, react/self-closing-comp

export const wrapDeclarationOk = (
    <div>
        <span />
    </div>
);
export function wrapReturnOk() {
    return (
        <div>
            <span />
        </div>
    );
}
export const wrapArrowOk = () => ( // expect: func-style
    <div>
        <span />
    </div>
);
export const wrapLogicalOk = cond && (
    <div>
        <span />
    </div>
);
export const wrapSingleLineOk = <div><span /></div>;

export const ternaryJsxOk = cond
    ? (
        <div>
            <span />
        </div>
    )
    : null;
export const ternaryJsxNestedOk = cond // expect: no-nested-ternary
    ? (
        <div>
            <span />
        </div>
    )
    : cond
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
export const ternaryInJsxOk = (
    <div>
        {cond
            ? (
                <span>
                    text
                </span>
            )
            : null}
    </div>
);
export const ternaryInJsxSingleLineOk = <div>{cond ? <span /> : null}</div>;
export const ternaryInJsxBad = (
    <div>
        {cond
            ? (
                <span />
        ) // expect: @stylistic/indent
            : null}
    </div>
);
