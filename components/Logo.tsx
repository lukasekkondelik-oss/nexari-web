import Image from "next/image";
import { cn } from "@/lib/utils";
import { X_COLOR, X_POINTS, X_VIEWBOX } from "@/lib/brand/x-mark";

interface LogoProps {
  className?: string;
  variant?: "full" | "mark";
  title?: string;
}

/**
 * Nexari wordmark. The crossing diagonal bars standing in for the "X" are the
 * site's recurring visual signature — the same shape reappears as the
 * "signature ray" divider/accent used throughout the page.
 */
export function Logo({ className, variant = "full", title = "Nexari" }: LogoProps) {
  if (variant === "mark") {
    return (
      <svg
        viewBox={X_VIEWBOX}
        className={cn("h-8 w-auto", className)}
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        <g fill={X_COLOR}>
          {X_POINTS.map((points) => (
            <polygon key={points} points={points} />
          ))}
        </g>
      </svg>
    );
  }

  // Original supplied artwork (public/logo/nexari-wordmark.png), cropped to
  // content and keyed to transparent — used as-is, unmodified.
  return (
    <Image
      src="/logo/nexari-wordmark.png"
      alt={title}
      width={657}
      height={172}
      sizes="160px"
      priority
      className={cn("h-9 w-auto", className)}
    />
  );
}
