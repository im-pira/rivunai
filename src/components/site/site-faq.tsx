"use client";

import { useState, type CSSProperties } from "react";
import styles from "./site-faq.module.css";

const questions = [
    {
        id: "installation",
        tone: "#29e9a5",
        question: "How do I install a component?",
        answer: "Set up React with Tailwind CSS v4, then run the shadcn command on a component’s page or copy its source by hand. The docs walk through both.",
    },
    {
        id: "frameworks",
        tone: "#44bcff",
        question: "Can I use Rivunai with Next.js or Vite?",
        answer: "Yes. Every component was installed with the CLI into fresh Next.js and Vite projects, and the production builds passed.",
    },
    {
        id: "ai-agents",
        tone: "#b77bff",
        question: "Can my coding agent install components for me?",
        answer: "Yes. Copy Prompt on a component page gives you plain text you can paste into other assistants, but only Claude Code has been tested so far. The shadcn MCP server can also list, search, and install components, tested with Claude Code only.",
    },
    {
        id: "license",
        tone: "#ffba47",
        question: "What license does Rivunai use?",
        answer: "Rivunai’s source is MIT-licensed. You can use, modify, and share it, including in commercial projects. Bundled fonts keep their SIL Open Font License.",
    },
    {
        id: "customization",
        tone: "#e17cff",
        question: "Can I change how the components look and behave?",
        answer: "Yes. Once the source is in your project, you can edit the React markup, Tailwind classes, and interaction logic directly.",
    },
    {
        id: "pro",
        tone: "#ff954f",
        question: "Is there a Pro plan or sign-in?",
        answer: "You can sign in with GitHub or Google to save your favourites to your account. It’s optional, and the Privacy page says what’s stored. Pro is still in the making. Every component on this site is free to use under the license.",
    },
];

export function SiteFaq() {
    const [open, setOpen] = useState<string | null>(null);

    return (
        <section className={styles.section} aria-labelledby="faq-heading">
            <header className={styles.intro}>
                <h2 id="faq-heading" className="text-heading-compact">
                    A few things worth knowing.
                </h2>
                <p>
                    What you can do with Rivunai today, and what’s still in the
                    works.
                </p>
            </header>

            <div className={styles.accordion}>
                {questions.map(({ id, question, answer, tone }) => {
                    const expanded = open === id;
                    const buttonId = `faq-${id}-button`;
                    const answerId = `faq-${id}-answer`;

                    return (
                        <div
                            className={styles.item}
                            key={id}
                            data-expanded={expanded}
                            style={{ "--topic": tone } as CSSProperties}
                        >
                            <h3>
                                <button
                                    type="button"
                                    id={buttonId}
                                    aria-expanded={expanded}
                                    aria-controls={answerId}
                                    onClick={() =>
                                        setOpen(expanded ? null : id)
                                    }
                                >
                                    <span>{question}</span>
                                    <span
                                        className={styles.disclosure}
                                        aria-hidden="true"
                                    />
                                </button>
                            </h3>
                            <div
                                className={styles.answer}
                                id={answerId}
                                role="region"
                                aria-labelledby={buttonId}
                                aria-hidden={!expanded}
                                inert={!expanded}
                            >
                                <div>
                                    <p>{answer}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
