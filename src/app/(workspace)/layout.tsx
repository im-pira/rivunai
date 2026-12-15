import type { ReactNode } from "react";
import registry from "../../../registry.json";
import { WorkspaceShell } from "./workspace-shell";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
    return <WorkspaceShell items={registry.items}>{children}</WorkspaceShell>;
}
