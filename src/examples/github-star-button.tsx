import GitHubStarButton, {
    type GitHubStarButtonProps,
} from "@/registry/github-star-button/github-star-button";
export default function GitHubStarButtonExample(
    props: Partial<GitHubStarButtonProps>,
) {
    return (
        <div className="relative grid min-h-full w-full font-[system-ui] place-items-center overflow-hidden bg-[#131314] px-6">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#ffffff15_1px,transparent_1.5px)] bg-size-[20px_20px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />
            <div className="relative">
                <GitHubStarButton
                    repositoryUrl="https://github.com/im-pira/rivunai"
                    {...props}
                />
            </div>
        </div>
    );
}
