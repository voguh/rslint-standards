export const missingKey = [1].map((n) => <li>{n}</li>);
export const validKey = [1].map((n) => <li key={n}>{n}</li>);

export const commentText = <p>// comment</p>;
export const commentValid = <p>{/* comment */}</p>;

export const duplicateProp = <p id="a" id="b" />;
export const uniqueProps = <p id="a" className="b" />;

export const blankTarget = <a target="_blank" href="https://example.com" />;
export const safeTarget = <a target="_blank" rel="noreferrer" href="https://example.com" />;

export const undef = <Undefined />;
export const defined = <validKey />;

export const childrenProp = <p children="a" />;
export const childrenNested = <p>a</p>;

export const dangerKids = <p dangerouslySetInnerHTML={{ __html: "a" }}>a</p>;
export const dangerAlone = <p dangerouslySetInnerHTML={{ __html: "a" }} />;

export const unescaped = <p>it's</p>;
export const escaped = <p>it&apos;s</p>;

export const unknownProp = <p class="a" />;
export const knownProp = <p className="a" />;
