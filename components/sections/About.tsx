import Image from "next/image";

export function About() {
  return (
    <section id="o-mne" className="scroll-mt-24 border-t border-line-subtle py-20 lg:py-28">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm">
          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-lg border border-aqua/40"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line">
            <Image
              src="/people/lukas.webp"
              alt="Lukáš Kondelík, zakladatel Nexari"
              width={800}
              height={800}
              sizes="(min-width: 1024px) 380px, 90vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="max-w-xl text-display-sm font-bold text-fg-primary">
            Cenu i termín domluvíme předem. Termín dodržím a odpovím, kdykoliv napíšete.
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-fg-secondary md:text-lg">
            <p>
              Jsem Lukáš a pod značkou Nexari navrhuji a stavím weby a webové aplikace. Nechci stavět weby jen proto,
              aby existovaly. Chci vytvářet digitální produkty, které dávají firmě smysl a které může s hrdostí
              ukázat svým zákazníkům.
            </p>
            <p>
              Ke každému projektu přistupuji osobně, od prvního rozhovoru až po nasazení a další rozvoj. Žádný
              anonymní tým, žádné šablony. V oboru je běžné platit hodně, čekat týdny až měsíce a po podpisu smlouvy
              se komunikace vytrácí. Já to dělám obráceně.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
