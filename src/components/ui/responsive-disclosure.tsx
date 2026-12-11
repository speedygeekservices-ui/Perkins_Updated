import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function ResponsiveDisclosure({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <details className="responsive-disclosure">
      <summary><span>{title}</span><ChevronDown className="h-5 w-5 shrink-0 transition-transform" /></summary>
      <div className="responsive-disclosure-content">{children}</div>
    </details>
    <div className="responsive-disclosure-desktop">{children}</div>
  </>;
}
