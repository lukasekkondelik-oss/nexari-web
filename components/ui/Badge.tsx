import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm font-medium text-fg-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}
