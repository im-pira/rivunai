export function RegistryAsset({
    name,
    label,
}: {
    name: string;
    label: string;
}) {
    return (
        <p>
            <code>{label}</code> is included by the CLI. For manual
            installation, copy the file’s content from the{" "}
            <a href={`/r/${name}.json`}>registry payload</a>.
        </p>
    );
}
