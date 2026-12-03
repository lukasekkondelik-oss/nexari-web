import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/project/ProjectCard";
import { getFeaturedProjects } from "@/lib/data/projects";

export function SelectedWork() {
  const featured = getFeaturedProjects();

  return (
    <section id="projekty" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-display-sm font-bold text-fg-primary">Na čem jsem pracoval</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary md:text-lg">
              Od prezentačních webů po aplikaci s vlastní logikou. Každý projekt řeším od struktury až po poslední detail.
            </p>
          </div>
          <Button href="/projekty" variant="secondary" size="md">
            Všechny projekty
          </Button>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} priority={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
