import type { Metadata } from "next";
import { DocsPage } from "../docs/docs-page";

export const metadata: Metadata = {
    title: "Privacy",
    description: "What Rivunai stores about you, and why.",
    alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
    return (
        <DocsPage
            path="/privacy"
            title="Privacy"
            intro="What Rivunai stores about you, and why. Last updated 8 December 2026."
            sections={[
                {
                    id: "without-an-account",
                    title: "Without an account",
                    content: (
                        <p>
                            Signing in is optional. You can browse, copy and
                            install every component without it. Favourites you
                            add while signed out stay in your browser’s local
                            storage and are not sent to us.
                        </p>
                    ),
                },
                {
                    id: "what-we-store",
                    title: "When you sign in",
                    content: (
                        <>
                            <p>
                                You sign in with GitHub or Google. We ask only
                                for your basic profile and email address, and we
                                store:
                            </p>
                            <ul>
                                <li>
                                    Your name, email address and whether it is
                                    verified, and the address of your profile
                                    picture
                                </li>
                                <li>
                                    Which of GitHub or Google you used, your ID
                                    there, and the permissions you gave
                                </li>
                                <li>
                                    A session for each place you are signed in:
                                    a random token and its dates
                                </li>
                                <li>The components you mark as favourites</li>
                            </ul>
                            <p>
                                We do not receive your password, and we do not
                                keep the access tokens GitHub or Google issue.
                                We do not store your IP address or browser
                                details in your account.
                            </p>
                        </>
                    ),
                },
                {
                    id: "why",
                    title: "Why we store it",
                    content: (
                        <p>
                            To sign you in, show who is signed in, and keep your
                            favourites on every device you use. If GitHub and
                            Google give us the same verified email address, both
                            lead to one account. We do not sell your data, send
                            marketing email, or use advertising or analytics
                            trackers.
                        </p>
                    ),
                },
                {
                    id: "cookies",
                    title: "Cookies",
                    content: (
                        <p>
                            Signing in sets cookies that are used only for that:
                            one for a few minutes while you are at GitHub or
                            Google, and one that keeps you signed in for seven
                            days, renewed while you keep visiting. Your profile
                            picture is loaded directly from GitHub or Google.
                        </p>
                    ),
                },
                {
                    id: "providers",
                    title: "Who handles it",
                    content: (
                        <p>
                            Vercel hosts the site and keeps standard request
                            logs, which include IP addresses. Neon hosts the
                            database. GitHub or Google handle your sign in under
                            their own privacy policies.
                        </p>
                    ),
                },
                {
                    id: "your-choices",
                    title: "Deleting your data",
                    content: (
                        <p>
                            Open the menu under your picture and choose Delete
                            account. This removes your account, sessions and
                            favourites from the database straight away; the
                            database host’s backups can hold them a little
                            longer. You can also remove Rivunai’s access in your
                            GitHub or Google account settings.
                        </p>
                    ),
                },
                {
                    id: "contact",
                    title: "Contact",
                    content: (
                        <p>
                            Questions about your data? Email{" "}
                            <a href="mailto:heyluna1811@gmail.com">
                                heyluna1811@gmail.com
                            </a>
                            .
                        </p>
                    ),
                },
            ]}
        />
    );
}
