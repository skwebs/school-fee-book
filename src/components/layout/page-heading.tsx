import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
export function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div className="min-w-0"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow ?? "Overview"}</p><h1 className="text-2xl font-semibold tracking-tight sm:text-[30px]">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p></div>{action}</div>;
}
export function SectionTitle({ title, detail }: { title: string; detail?: string }) { return <div className="mb-4 flex items-center justify-between"><div><h2 className="text-sm font-semibold">{title}</h2>{detail && <p className="mt-1 text-xs text-muted-foreground">{detail}</p>}</div></div>; }
