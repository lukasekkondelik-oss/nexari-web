import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ title, description, align = "left", className }: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <h2 className="text-display-sm font-bold text-fg-primary">{title}</h2>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary md:text-lg">{description}</p>
      )}
    </div>
  );
}
