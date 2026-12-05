"use client";

import { useState, type CSSProperties } from "react";
import styles from "./site-faq.module.css";

const questions = [
    {
        id: "installation",
        tone: "#29e9a5",
        question: "How do I install a component?",
        answer: "The public registry has no installable items yet. For now, you can copy a component’s source into your project and add any dependencies it imports. The installation walkthrough shows how that works with the Delete Button.",
    },
    {
        id: "frameworks",
        tone: "#44bcff",
        question: "Can I use Rivunai with Next.js or Vite?",
        answer: "We verified the registry install workflow and production builds in both Next.js and Vite React with a temporary test component. Check the imports and setup of each component you copy, since those tests didn’t cover the full collection.",
    },
    {
        id: "ai-agents",
        tone: "#b77bff",
        question: "Can my coding agent install components for me?",
        answer: "You can ask a coding agent to work with source you provide. Rivunai’s dedicated AI assistant and MCP integrations are planned. The walkthroughs on this site are simulations.",
    },
    {
        id: "license",
        tone: "#ffba47",
        question: "What license does Rivunai use?",
        answer: "Rivunai’s source is MIT-licensed. You can use, modify, and share it, including in commercial projects, under the terms of the license.",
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
        question: "Is Pro access available?",
        answer: "Pro access isn’t available yet. The Get Pro button is currently a preview of the interface.",
    },
];

export function SiteFaq() {
    const [open, setOpen] = useState<string | null>(questions[0].id);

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
                                        className={styles.indicator}
                                        aria-hidden="true"
                                    />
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
