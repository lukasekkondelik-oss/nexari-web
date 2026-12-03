import Image from "next/image";
import Link from "next/link";
import { type Project } from "@/lib/data/projects";
import { BrowserMockup } from "@/components/project/BrowserMockup";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/projekty/${project.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dodger"
    >
      <div className="overflow-hidden rounded-lg border border-line transition-colors duration-300 ease-signature group-hover:border-dodger/60">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Náhled projektu ${project.title}`}
            width={1200}
            height={750}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <BrowserMockup className="aspect-[16/10] rounded-none border-0" />
        )}
      </div>

      <div className="mt-5">
        <p className="text-sm text-fg-muted">
          {project.category}, {project.type.toLowerCase()}
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-fg-primary transition-colors group-hover:text-dodger-light">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{project.description}</p>
      </div>
    </Link>
  );
}
