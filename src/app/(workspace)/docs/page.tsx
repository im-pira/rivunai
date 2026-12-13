import {
    ArrowRight,
    Files,
    MessageSquareCode,
    Plug,
    Terminal,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { registryItemUrl, shadcnPackage } from "@/lib/site";
import { CodeBlock } from "../components/[name]/code-block";
import { DocsPage } from "./docs-page";
import styles from "./docs.module.css";
import { PackageCommands } from "./package-commands";
import { docsPages } from "./pages";

export const metadata: Metadata = {
    title: "Getting Started",
    description: "Set up Next.js or Vite and add your first Rivunai component.",
    alternates: { canonical: "/docs" },
};

const viteConfig = `import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
        },
    },
});`;

const tsconfig = `{
    "compilerOptions": {
        "paths": { "@/*": ["./src/*"] }
    },
    "files": [],
    "references": [
        { "path": "./tsconfig.app.json" },
        { "path": "./tsconfig.node.json" }
    ]
}`;

const addCommand = `{run} ${shadcnPackage} add ${registryItemUrl("delete-button")}`;
const finishCommands = `{run} ${shadcnPackage} init -d\n${addCommand}\n{dev}`;

const installMethodIcons = new Map([
    ["/docs/cli", Terminal],
    ["/docs/manual", Files],
    ["/docs/ai-assistant", MessageSquareCode],
    ["/docs/mcp", Plug],
]);

const usage = `import DeleteButton from "@/components/rivunai/delete-button/delete-button";

export default function Page() {
    return <DeleteButton />;
}`;

export default function GettingStartedPage() {
    return (
        <DocsPage
            path="/docs"
            title="Getting Started"
            intro="Rivunai components are source files you copy into your own React project. Set up the project once, then add what you need."
            sections={[
                {
                    id: "requirements",
                    title: "Requirements",
                    content: (
                        <>
                            <ul>
                                <li>Node.js 20.19 or later</li>
                                <li>React 19</li>
                                <li>Tailwind CSS v4</li>
                                <li>
                                    The <code>@/</code> import alias
                                </li>
                            </ul>
                            <p>
                                Verified with Next.js and Vite. Already have all
                                four? Skip to <a href="#shadcn">shadcn setup</a>
                                .
                            </p>
                        </>
                    ),
                },
                {
                    id: "nextjs",
                    title: "Next.js",
                    content: (
                        <>
                            <p>
                                These options configure Tailwind CSS and the
                                alias for you.
                            </p>
                            <CodeBlock
                                label="Terminal"
                                source={`pnpm create next-app@latest my-app --ts --tailwind --app --src-dir --import-alias "@/*"`}
                            />
                            <h3>Set up, add a component, and run</h3>
                            <p>
                                Enter the project folder, run shadcn init, add a
                                component, and start the dev server.
                            </p>
                            <PackageCommands
                                command={`cd my-app\n${finishCommands}`}
                            />
                            <p>
                                Then{" "}
                                <a href="#first-component">
                                    render the component
                                </a>{" "}
                                and open <code>http://localhost:3000</code>.
                            </p>
                        </>
                    ),
                },
                {
                    id: "vite",
                    title: "Vite",
                    content: (
                        <>
                            <p>
                                Create a React and TypeScript project and enter
                                its folder.
                            </p>
                            <CodeBlock
                                label="Terminal"
                                source={`pnpm create vite@latest my-app --template react-ts --no-interactive\ncd my-app`}
                            />
                            <h3>Add Tailwind CSS</h3>
                            <PackageCommands command="{add} tailwindcss @tailwindcss/vite" />
                            <p>
                                Replace the contents of{" "}
                                <code>src/index.css</code>.
                            </p>
                            <CodeBlock
                                label="src/index.css"
                                source={`@import "tailwindcss";`}
                            />
                            <h3>Add the @ alias</h3>
                            <CodeBlock
                                label="vite.config.ts"
                                source={viteConfig}
                            />
                            <CodeBlock
                                label="tsconfig.json"
                                source={tsconfig}
                            />
                            <p>
                                Vite&apos;s build runs <code>tsc -b</code>,
                                which reads <code>tsconfig.app.json</code>, so
                                add the same <code>paths</code> entry inside its{" "}
                                <code>compilerOptions</code> too. Without it the
                                build fails with TS2307 for{" "}
                                <code>@/components/…</code> imports.
                            </p>
                            <CodeBlock
                                label="tsconfig.app.json"
                                source={`{
    "compilerOptions": {
        "paths": { "@/*": ["./src/*"] }
    }
}`}
                            />
                            <p>
                                Keep the other options already in that file;
                                only add <code>paths</code>.
                            </p>
                            <h3>Set up, add a component, and run</h3>
                            <p>
                                From the <code>my-app</code> folder, run shadcn
                                init, add a component, and start the dev server.
                            </p>
                            <PackageCommands command={finishCommands} />
                            <p>
                                Then{" "}
                                <a href="#first-component">
                                    render the component
                                </a>{" "}
                                and open <code>http://localhost:5173</code>.
                            </p>
                        </>
                    ),
                },
                {
                    id: "shadcn",
                    title: "shadcn setup",
                    content: (
                        <>
                            <p>
                                Run this inside your project folder. The CLI
                                reads <code>components.json</code> to decide
                                where files go. Skip this if your project has
                                one.
                            </p>
                            <PackageCommands
                                command={`{run} ${shadcnPackage} init -d`}
                            />
                            <p>
                                This writes <code>components.json</code>, adds
                                shadcn’s Button and utility files, installs
                                their packages, and updates your global CSS.
                                Commit your work first if you want to review the
                                changes. Yarn commands need Yarn 2 or later.
                            </p>
                        </>
                    ),
                },
                {
                    id: "first-component",
                    title: "Your first component",
                    content: (
                        <>
                            <PackageCommands command={addCommand} />
                            <p>
                                Render it from <code>src/app/page.tsx</code> in
                                Next.js, or <code>src/App.tsx</code> in Vite.
                            </p>
                            <CodeBlock label="Usage" source={usage} />
                            <p>Start the dev server if it isn’t running.</p>
                            <PackageCommands command="{dev}" />
                            <p>
                                In the Next.js App Router, put{" "}
                                <code>&quot;use client&quot;</code> at the top
                                of any file that passes a callback such as{" "}
                                <code>onConfirm</code>.
                            </p>
                        </>
                    ),
                },
                {
                    id: "methods",
                    title: "Ways to install",
                    content: (
                        <ul className={styles.installMethods} role="list">
                            {docsPages.slice(1).map((page) => {
                                const Icon = installMethodIcons.get(page.href);

                                return (
                                    <li key={page.href}>
                                        <Link
                                            className={styles.installMethod}
                                            href={page.href}
                                        >
                                            {Icon && (
                                                <Icon
                                                    size={15}
                                                    strokeWidth={1.65}
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <span
                                                className={
                                                    styles.installMethodCopy
                                                }
                                            >
                                                <span
                                                    className={
                                                        styles.installMethodTitle
                                                    }
                                                >
                                                    {page.title}
                                                </span>
                                                <span>{page.description}</span>
                                            </span>
                                            <ArrowRight
                                                className={
                                                    styles.installMethodArrow
                                                }
                                                size={14}
                                                strokeWidth={1.65}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    ),
                },
            ]}
        />
    );
}
