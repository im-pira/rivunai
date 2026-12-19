import { ButtonPreview } from "./button-preview";
import { isFinalizedButton } from "../button-stage";
import { LoveTogglePreview } from "./love-toggle-preview";
import { GlowButtonPreview } from "./glow-button-preview";
import { DustDeleteButtonPreview } from "./dust-delete-button-preview";
import { GitHubStarButtonPreview } from "./github-star-button-preview";
import { readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assistantPrompt } from "@/lib/site";
import config from "../../../../../components.json";
import registry from "../../../../../registry.json";
import { Workspace } from "../workspace";
import styles from "../../workspace.module.css";
import { ComponentExample } from "../component-example";
import { isMigratedExperiment } from "../migrated-experiments";
import { ExperimentPreview } from "./experiment-preview";
import { RegistryAsset } from "./registry-asset";
import { CameraControlPanelPreview } from "./camera-control-panel-preview";
import { ProfileCardPreview } from "./profile-card-preview";
import { NFTCardPreview } from "./nft-card-preview";
import { PixelButtonPreview } from "./pixel-button-preview";
import { RetroSkeuomoPreview } from "./retro-skeuomo-preview";
import { CodeBlock } from "./code-block";
import { CopyComponentPreview } from "./copy-component-preview";
import { componentNotes } from "./component-notes";
import { DeleteButtonPreview } from "./delete-button-preview";
import { DetailActions } from "./detail-actions";
import { DetailTabs } from "./detail-tabs";
import { GithubHeatmapPreview } from "./github-heatmap-preview";
import { InstallationPanel } from "./installation-panel";
import { KeyboardPreview } from "./keyboard-preview";
import { KnobPreview } from "./knob-preview";
import { LocationTrackingPreview } from "./location-tracking-preview";
import { SwitchButtonPreview } from "./switch-button-preview";
import { WalletHolderPreview } from "./wallet-holder-preview";
import detail from "./detail.module.css";

type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return registry.items.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { name } = await params;
    const item = registry.items.find((entry) => entry.name === name);
    if (!item) notFound();

    return {
        title: item.title,
        description: item.description,
        alternates: { canonical: `/components/${item.name}` },
    };
}

export default async function ComponentPage({ params }: Props) {
    const { name } = await params;
    const item = registry.items.find((entry) => entry.name === name);
    if (!item) notFound();

    const notes = componentNotes[name];
    const sections = [
        { id: "example", title: "Example" },
        { id: "installation", title: "Installation" },
        { id: "usage", title: "Usage" },
        ...(notes
            ? [
                  { id: "use-cases", title: "Use cases" },
                  { id: "props", title: "Props" },
              ]
            : []),
        { id: "dependencies", title: "Dependencies" },
    ];

    const files = await Promise.all(
        item.files.map(async (file) => ({
            target: file.target,
            filename: relative(`src/registry/${name}`, file.path),
            source: await readFile(
                resolve(
                    process.cwd(),
                    "src/registry",
                    file.path.slice("src/registry/".length),
                ),
                "utf8",
            ),
        })),
    );
    const example = await readFile(
        resolve(process.cwd(), "src/examples", `${name}.tsx`),
        "utf8",
    );
    const entry = item.files.find(({ type }) => type === item.type);
    const usage =
        entry &&
        example.replace(
            `@/${entry.path.slice("src/".length).replace(/\.tsx$/, "")}`,
            entry.target
                .replace(/^@components\//, `${config.aliases.components}/`)
                .replace(/\.tsx$/, ""),
        );

    // Encoded artwork can be several megabytes. Keep its source in the registry payload.
    const displayFiles = files.map((file) => ({
        ...file,
        source:
            isMigratedExperiment(name) && file.source.length > 64_000
                ? undefined
                : file.source,
    }));
    const sourceBlocks = displayFiles.map(({ filename, source }) =>
        source === undefined ? (
            <RegistryAsset key={filename} name={name} label={filename} />
        ) : (
            <CodeBlock key={filename} label={filename} source={source} />
        ),
    );

    return (
        <Workspace
            items={registry.items}
            current={item.name}
            sections={sections}
            trackSections
        >
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/components">All Components</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{item.title}</span>
            </nav>
            <div className={detail.heading}>
                <div className={styles.heading}>
                    <h1>{item.title}</h1>
                    <p>{item.description}</p>
                </div>
                <DetailActions prompt={assistantPrompt(item)} />
            </div>
            <section id="example" className={styles.section}>
                <h2 className="sr-only">Example</h2>
                {isMigratedExperiment(name) ? (
                    <ExperimentPreview name={name} code={sourceBlocks} />
                ) : isFinalizedButton(name) ? (
                    <ButtonPreview name={name} code={sourceBlocks} />
                ) : name === "glow-button" ? (
                    <GlowButtonPreview name={name} code={sourceBlocks} />
                ) : name === "dust-delete-button" ? (
                    <DustDeleteButtonPreview name={name} code={sourceBlocks} />
                ) : name === "github-star-button" ? (
                    <GitHubStarButtonPreview name={name} code={sourceBlocks} />
                ) : name === "love-toggle" ? (
                    <LoveTogglePreview name={name} code={sourceBlocks} />
                ) : name === "delete-button" ? (
                    <DeleteButtonPreview name={name} code={sourceBlocks} />
                ) : name === "switch-button" ? (
                    <SwitchButtonPreview name={name} code={sourceBlocks} />
                ) : name === "copy-component" ? (
                    <CopyComponentPreview name={name} code={sourceBlocks} />
                ) : name === "keyboard" ? (
                    <KeyboardPreview name={name} code={sourceBlocks} />
                ) : name === "knob" ? (
                    <KnobPreview name={name} code={sourceBlocks} />
                ) : name === "github-heatmap" ? (
                    <GithubHeatmapPreview name={name} code={sourceBlocks} />
                ) : name === "location-tracking" ? (
                    <LocationTrackingPreview name={name} code={sourceBlocks} />
                ) : name === "wallet-holder" ? (
                    <WalletHolderPreview name={name} code={sourceBlocks} />
                ) : name === "camera-control-panel" ? (
                    <CameraControlPanelPreview
                        name={name}
                        code={sourceBlocks}
                    />
                ) : name === "profile-card" ? (
                    <ProfileCardPreview name={name} code={sourceBlocks} />
                ) : name === "nft-card" ? (
                    <NFTCardPreview name={name} code={sourceBlocks} />
                ) : name === "pixel-button" ? (
                    <PixelButtonPreview name={name} code={sourceBlocks} />
                ) : name === "retro-skeuomo" ? (
                    <RetroSkeuomoPreview name={name} code={sourceBlocks} />
                ) : (
                    <DetailTabs
                        label="Component example"
                        tabs={[
                            {
                                title: "Preview",
                                content: (
                                    <div className={detail.canvas}>
                                        <ComponentExample name={name} />
                                    </div>
                                ),
                            },
                            {
                                title: "Code",
                                content: (
                                    <div className={detail.panelBody}>
                                        {sourceBlocks}
                                    </div>
                                ),
                            },
                        ]}
                    />
                )}
            </section>
            <section id="installation" className={styles.section}>
                <h2>Installation</h2>
                <p className={detail.prerequisites}>
                    {item.docs} <Link href="/docs">Set up your project</Link>.
                </p>
                <InstallationPanel
                    name={item.name}
                    dependencies={item.dependencies}
                    files={displayFiles}
                />
            </section>
            <section id="usage" className={styles.section}>
                <h2>Usage</h2>
                {usage && <CodeBlock label="Usage example" source={usage} />}
            </section>
            {notes && (
                <>
                    <section id="use-cases" className={styles.section}>
                        <h2>Use cases</h2>
                        <ul className={detail.useCases}>
                            {notes.useCases.map((text) => (
                                <li key={text}>{text}</li>
                            ))}
                        </ul>
                    </section>
                    <section id="props" className={styles.section}>
                        <h2>Props</h2>
                        <div className={detail.table}>
                            <table>
                                <thead>
                                    <tr>
                                        <th scope="col">Prop</th>
                                        <th scope="col">Type</th>
                                        <th scope="col">Default</th>
                                        <th scope="col">Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(notes.props).map(
                                        ([
                                            prop,
                                            { type, defaultValue, description },
                                        ]) => (
                                            <tr key={prop}>
                                                <th scope="row">
                                                    <code
                                                        className={
                                                            detail.propName
                                                        }
                                                    >
                                                        {prop}
                                                    </code>
                                                </th>
                                                <td>
                                                    <code
                                                        className={
                                                            detail.propType
                                                        }
                                                    >
                                                        {type}
                                                    </code>
                                                </td>
                                                <td>
                                                    <code
                                                        data-kind={
                                                            typeof defaultValue
                                                        }
                                                        className={
                                                            detail.propDefault
                                                        }
                                                    >
                                                        {String(
                                                            defaultValue ?? "—",
                                                        )}
                                                    </code>
                                                </td>
                                                <td>{description}</td>
                                            </tr>
                                        ),
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}
            <section id="dependencies" className={styles.section}>
                <h2>Dependencies</h2>
                {item.dependencies.length ? (
                    <ul className={styles.dependencies}>
                        {item.dependencies.map((dependency) => (
                            <li key={dependency}>
                                <code>{dependency}</code>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No additional dependencies.</p>
                )}
            </section>
        </Workspace>
    );
}
