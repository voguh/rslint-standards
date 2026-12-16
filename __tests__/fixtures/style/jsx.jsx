const cond = true;
function noop() {}

export const quotesOk = <div className="a" />;
export const quotesSingleBad = <div className='a' />;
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
        />
);
export const closingBracketSameLineBad = (
    <div
        className="a"
        id="b" />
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
        </div>
);

export const curlyOk = <div className="a" onClick={noop}>{cond}</div>;
export const curlyAttributeBad = <div onClick={ noop } />;
export const curlyChildrenBad = <div>{ cond }</div>;

export const equalsOk = <div className="a" />;
export const equalsBad = <div className = "a" />;

export const firstPropOk = (
    <div
        className="a"
        id="b"
    />
);
export const firstPropSingleOk = <div className="a" />;
export const firstPropBad = (
    <div className="a"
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
      className="a"
      id="b"
    />
);

export const maxPropsOk = <div className="a" id="b" />;
export const maxPropsBad = (
    <div
        className="a" id="b"
    />
);

export const tagSpacingOk = <div className="a" />;
export const tagSelfClosingBad = <div className="a"/>;
export const tagClosingSlashBad = <div>text</ div>;
export const tagAfterOpeningBad = < div className="a" />;
export const tagCloseBad = <i id="1" ></i>;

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
export const wrapArrowOk = () => (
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
export const ternaryJsxNestedOk = cond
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
export const ternaryJsxSameLineBad = cond ? (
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
        )
            : null}
    </div>
);
