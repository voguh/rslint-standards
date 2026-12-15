export const missingKey = [1].map((n) => <li>{n}</li>); // expect: react/jsx-key
export const validKey = [1].map((n) => <li key={n}>{n}</li>);

export const commentText = <p>// comment</p>; // expect: react/jsx-no-comment-textnodes
export const commentValid = <p>{/* comment */}</p>;

export const duplicateProp = <p id="a" id="b" />; // expect: react/jsx-no-duplicate-props
export const uniqueProps = <p id="a" className="b" />;

export const blankTarget = <a target="_blank" href="https://example.com" />; // expect: react/jsx-no-target-blank
export const safeTarget = <a target="_blank" rel="noreferrer" href="https://example.com" />;

export const undef = <Undefined />; // expect: react/jsx-no-undef, no-undef
export const defined = <validKey />;

export const childrenProp = <p children="a" />; // expect: react/no-children-prop
export const childrenNested = <p>a</p>;

export const dangerKids = <p dangerouslySetInnerHTML={{ __html: "a" }}>a</p>; // expect: react/no-danger-with-children
export const dangerAlone = <p dangerouslySetInnerHTML={{ __html: "a" }} />;

export const unescaped = <p>it's</p>; // expect: react/no-unescaped-entities
export const escaped = <p>it&apos;s</p>;

export const unknownProp = <p class="a" />; // expect: react/no-unknown-property
export const knownProp = <p className="a" />;
