export function HighlightedSource({
    source,
    className,
}: {
    source: string;
    className?: string;
}) {
    const tokens = source.split(
        /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|export|default|function|const|return|null)\b|\b\d+\b|\b[A-Za-z_$][\w$]*(?=\s*[(<]))/g,
    );
    return (
        <pre className={className} tabIndex={0} aria-label="Source code">
            <code>
                {tokens.map((token, index) => {
                    const kind = /^["']/.test(token)
                        ? "string"
                        : /^(import|from|export|default|function|const|return|null)$/.test(
                                token,
                            )
                          ? "keyword"
                          : /^\d+$/.test(token)
                            ? "number"
                            : /^[A-Za-z_$][\w$]*$/.test(token)
                              ? "symbol"
                              : undefined;
                    return (
                        <span key={index} data-token={kind}>
                            {token}
                        </span>
                    );
                })}
            </code>
        </pre>
    );
}
