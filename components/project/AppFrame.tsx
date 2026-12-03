import Image from "next/image";
import { cn } from "@/lib/utils";

interface AppFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  /** Load eagerly and preload (first image on the page). Everything else is lazy. */
  first?: boolean;
  caption?: string;
  className?: string;
}

export const DEMO_DATA_CAPTION = "Ukázková data fiktivní agentury";

/**
 * Window frame (three dots, hairline border, 12 px radius, shadow) around an
 * application screenshot. The indigo tint in the shadow is the only nod to the
 * CRM's own brand; the rest follows the Nexari palette.
 */
export function AppFrame({
  src,
  alt,
  width,
  height,
  sizes,
  first = false,
  caption = DEMO_DATA_CAPTION,
  className,
}: AppFrameProps) {
  return (
    <figure className={cn("m-0", className)}>
      <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[#0B0C14] shadow-[0_30px_80px_-30px_rgba(91,95,239,0.4)]">
        <div className="flex gap-1.5 border-b border-white/10 px-3.5 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          {...(first ? { preload: true, loading: "eager" as const } : { loading: "lazy" as const })}
          className="block h-auto w-full"
        />
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}
