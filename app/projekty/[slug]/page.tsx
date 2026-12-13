import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BrowserMockup } from "@/components/project/BrowserMockup";
import { NexdealsStudy } from "@/components/project/NexdealsStudy";
import { getProjectBySlug, projects } from "@/lib/data/projects";
import { testimonials } from "@/lib/data/testimonials";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = project.metaTitle ?? project.title;
  const description = project.metaDescription ?? project.description;

  return {
    title,
    description,
    alternates: { canonical: `/projekty/${project.slug}` },
    openGraph: {
      title,
      description,
      ...(project.ogImage ? { images: [{ url: project.ogImage, width: 1600, height: 996 }] } : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  // Case studies with a bespoke layout (framed app screenshots) render their own body.
  const Study = project.slug === "nexdeals-crm" ? NexdealsStudy : undefined;

  const testimonial = testimonials.find((t) => t.slug === project.testimonialSlug);

  return (
    <article className="pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="container">
        <Reveal>
          <Link
            href="/projekty"
            className="underline-signature inline-flex items-center gap-2 text-sm font-medium text-fg-secondary hover:text-fg-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Všechny projekty
          </Link>
        </Reveal>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal delay={0.05} className="flex flex-wrap items-center gap-3">
              <Badge>{project.category}</Badge>
              <Badge>{project.type}</Badge>
              {project.year && <Badge>{project.year}</Badge>}
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-5 text-display-md font-extrabold text-fg-primary">{project.title}</h1>
              {project.client && <p className="mt-2 text-sm font-medium text-fg-muted">pro {project.client}</p>}
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-secondary">{project.description}</p>
            </Reveal>
          </div>

          {project.url && (
            <Reveal delay={0.2}>
              <Button href={project.url} variant="secondary" size="md">
                Navštívit web
              </Button>
            </Reveal>
          )}
        </div>

        {project.facts && project.facts.length > 0 && (
          <dl className="mt-10 grid gap-6 border-y border-line-subtle py-6 sm:grid-cols-3">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold text-fg-muted">{fact.label}</dt>
                <dd className="mt-1 text-base text-fg-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {Study ? (
          <Study project={project} />
        ) : (
          <>
            <Reveal delay={0.2} className="mt-14">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`Ukázka webu — ${project.title}`}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  priority
                  className="w-full rounded-lg border border-line object-cover"
                />
              ) : (
                <BrowserMockup className="mx-auto max-w-3xl" />
              )}
            </Reveal>

            <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-16">
              {project.challenge && (
                <Reveal>
                  <h2 className="text-xl font-bold text-fg-primary">Zadání</h2>
                  <p className="mt-4 text-lg leading-relaxed text-fg-secondary">{project.challenge}</p>
                </Reveal>
              )}
              {project.solution && (
                <Reveal delay={0.1}>
                  <h2 className="text-xl font-bold text-fg-primary">Řešení</h2>
                  <p className="mt-4 text-lg leading-relaxed text-fg-secondary">{project.solution}</p>
                </Reveal>
              )}
            </div>

            {project.result && (
              <Reveal className="mt-16 border-t border-line-subtle pt-16">
                <h2 className="text-xl font-bold text-fg-primary">Výsledek</h2>
                <p className="mt-4 max-w-2xl text-xl font-medium leading-relaxed text-fg-primary">{project.result}</p>
              </Reveal>
            )}

            {project.layers && project.layers.length > 0 && (
              <section className="mt-16 border-t border-line-subtle pt-16">
                <h2 className="text-display-sm font-bold text-fg-primary">{project.layersTitle ?? "Řešení ve čtyřech vrstvách"}</h2>
                <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
                  {project.layers.map((layer, i) => (
                    <li key={layer.title}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dodger/60 text-sm font-bold text-dodger-light">
                          {i + 1}
                        </span>
                        <h3 className="text-lg font-bold text-fg-primary">{layer.title}</h3>
                      </div>
                      <p className="mt-3 text-base leading-relaxed text-fg-secondary">{layer.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.automations && (
              <section className="mt-16 border-t border-line-subtle pt-16">
                <h2 className="text-display-sm font-bold text-fg-primary">{project.automations.title}</h2>
                {project.automations.intro && (
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-secondary">{project.automations.intro}</p>
                )}
                <div className="mt-10 space-y-10">
                  {project.automations.flows.map((flow) => (
                    <div key={flow.name}>
                      <h3 className="text-lg font-bold text-fg-primary">{flow.name}</h3>
                      <ol className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
                        {[flow.trigger, ...flow.steps].map((step, i) => (
                          <li key={step} className="flex flex-col lg:flex-1 lg:flex-row lg:items-stretch">
                            <div
                              className={`flex-1 rounded-xl border px-5 py-4 text-sm leading-relaxed ${
                                i === 0
                                  ? "border-dodger/50 bg-dodger/10 text-fg-primary"
                                  : "border-line-subtle bg-bg-elevated text-fg-secondary"
                              }`}
                            >
                              {step}
                            </div>
                            {i < flow.steps.length && (
                              <span aria-hidden className="mx-auto h-4 w-px bg-line-strong lg:mx-0 lg:h-px lg:w-6 lg:self-center" />
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.decisions && project.decisions.length > 0 && (
              <section className="mt-16 border-t border-line-subtle pt-16">
                <h2 className="text-display-sm font-bold text-fg-primary">Klíčová rozhodnutí</h2>
                <dl className="mt-10 divide-y divide-line-subtle border-y border-line-subtle">
                  {project.decisions.map((decision) => (
                    <div key={decision.title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                      <dt className="text-lg font-bold text-fg-primary">{decision.title}</dt>
                      <dd className="text-base leading-relaxed text-fg-secondary">{decision.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-16 border-t border-line-subtle pt-16">
                <Reveal>
                  <h2 className="text-display-sm font-bold text-fg-primary">Galerie</h2>
                </Reveal>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {project.gallery.map((image, i) => (
                    <Reveal key={image.src} delay={i * 0.06} className={image.device === "desktop" ? "sm:col-span-2" : undefined}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.device === "desktop" ? 1600 : 600}
                        height={image.device === "desktop" ? 1000 : 1200}
                        sizes={
                          image.device === "desktop"
                            ? "(min-width: 1280px) 1200px, 100vw"
                            : "(min-width: 640px) 50vw, 100vw"
                        }
                        className="w-full rounded-lg border border-line object-cover"
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

          </>
        )}

        {project.next && project.next.length > 0 && (
          <section className="mt-16 border-t border-line-subtle pt-16">
            <h2 className="text-display-sm font-bold text-fg-primary">Co bude dál</h2>
            <ul className="mt-8 max-w-2xl divide-y divide-line-subtle border-y border-line-subtle">
              {project.next.map((item) => (
                <li key={item} className="py-3.5 text-base text-fg-primary">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {testimonial && (
          <Reveal className="mt-16 border-t border-line-subtle pt-16">
            <blockquote className="max-w-2xl text-2xl font-medium leading-relaxed text-fg-primary">
              “{testimonial.quote}”
            </blockquote>
            <p className="mt-5 text-sm text-fg-muted">
              <span className="font-semibold text-fg-secondary">{testimonial.name}</span> — {testimonial.role}
            </p>
          </Reveal>
        )}

        <Reveal className="mt-20 flex flex-col items-start gap-6 rounded-lg border border-line bg-bg-surface p-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-fg-primary">{project.cta?.title ?? "Máte podobný projekt?"}</h2>
            <p className="mt-2 text-fg-secondary">{project.cta?.text ?? "Pojďme ho probrat."}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={project.cta?.href ?? "/#kontakt"} size="lg">
              {project.cta?.label ?? "Probrat projekt"}
            </Button>
            {project.cta && project.url && (
              <Button href={project.url} variant="secondary" size="lg">
                Navštívit web
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
