import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { StaggerText } from "@/components/ui/StaggerText";
import { getFeaturedProjects } from "@/lib/data/projects";

export function Hero() {
  // Do hero patří dva nejsilnější projekty: web s dvoukrokovým formulářem a aplikace.
  const withImage = getFeaturedProjects().filter((p) => p.image);
  const pick = (slug: string) => withImage.find((p) => p.slug === slug);
  const primary = pick("alfa-estate-odhad-nemovitosti") ?? withImage[0];
  const secondary = pick("nexdeals-crm") ?? withImage.find((p) => p !== primary);

  return (
    <section className="relative overflow-hidden pb-20 pt-36 lg:pb-28 lg:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden="true" />

      <div className="container relative grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
        <div>
          <h1 className="text-display-lg font-extrabold text-fg-primary">
            <StaggerText lines={["Weby a aplikace,", "které mají důvod", "existovat."]} />
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-fg-secondary">
            Navrhuji a vyvíjím webové stránky a webové aplikace pro podnikatele a firmy, kteří chtějí kvalitní
            digitální produkt, ne další šablonu.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/#kontakt" size="lg">
              Probrat projekt
            </Button>
            <Button href="/#projekty" variant="secondary" size="lg">
              Moje práce
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <Image
              src="/people/lukas.webp"
              alt=""
              width={96}
              height={96}
              className="h-12 w-12 shrink-0 rounded-full border border-line object-cover object-top"
            />
            <p className="max-w-xs text-sm leading-snug text-fg-secondary">
              <span className="font-semibold text-fg-primary">Lukáš Kondelík, Praha.</span> Každý projekt dělám
              osobně, od prvního rozhovoru po nasazení.
            </p>
          </div>
        </div>

        {primary && (
          <div className="relative mx-auto w-full max-w-xl pb-16 lg:max-w-none lg:pb-20">
            <Link
              href={`/projekty/${primary.slug}`}
              className="group block overflow-hidden rounded-lg border border-line shadow-elevated transition-colors duration-300 ease-signature hover:border-dodger/60 lg:ml-auto lg:w-[88%]"
            >
              <Image
                src={primary.image}
                alt={`Náhled projektu ${primary.title}`}
                width={1200}
                height={750}
                priority
                sizes="(min-width: 1024px) 520px, 90vw"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </Link>
            {secondary && (
              <Link
                href={`/projekty/${secondary.slug}`}
                className="group absolute bottom-0 left-0 block w-[62%] overflow-hidden rounded-lg border border-line-strong shadow-elevated transition-colors duration-300 ease-signature hover:border-dodger/60"
              >
                <Image
                  src={secondary.image}
                  alt={`Náhled projektu ${secondary.title}`}
                  width={1200}
                  height={750}
                  sizes="(min-width: 1024px) 340px, 55vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
