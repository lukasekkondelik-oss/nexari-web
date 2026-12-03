import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AppFrame, DEMO_DATA_CAPTION } from "@/components/project/AppFrame";
import { type Project } from "@/lib/data/projects";

const IMG = "/projects/nexdeals";
const FRAME_SIZES = "(min-width: 1280px) 1200px, 100vw";
const SPLIT_SIZES = "(min-width: 1024px) 700px, 100vw";

const numbers = [
  { value: "14 dní", label: "od prvního commitu po produkci" },
  { value: "31", label: "commitů" },
  { value: "32", label: "endpointů REST API" },
  { value: "18", label: "nástrojů pro Clauda (MCP)" },
];

const challenges = [
  {
    title: "Leady bez dalšího kroku",
    text: "Kontakty z cold callu, LinkedInu a e-mailu zůstávaly viset, protože nikdo nevěděl, co je dál.",
  },
  {
    title: "Obchod a dodání jinde",
    text: "Po výhře běžná CRM končí. Retainery a dodávky se vedly v jiných nástrojích a nebylo jasné, komu končí předplatné.",
  },
  {
    title: "Chybějící čísla",
    text: "Kolik hovorů vede ke schůzce a kolik schůzek k nabídce? Nikdo to neměl na dosah.",
  },
];

const process = [
  {
    title: "14 dní, 31 commitů",
    text: "Od schématu databáze a přihlášení přes pipeline a dodání až po Google integraci a úvodní stránku.",
  },
  {
    title: "Testy na všechno důležité",
    text: "39 unit testů, 152 API kontrol, 51 kontrol OAuth, 45 kontrol Google integrace a 9 souborů se SQL testy databáze. Před každým nasazením běží typová kontrola, lint, testy a produkční build.",
  },
  {
    title: "Rozhodnutí zůstala člověku",
    text: "Zakladatel zadával česky, běžnou řečí. AI agent (Claude Code) navrhoval možnosti, implementoval, testoval a ověřoval vzhled v prohlížeči. Vybíral zakladatel a produkční změny šly přes jasné schválení.",
  },
];

const security = [
  {
    title: "Izolace v databázi",
    text: "Účty jsou oddělené pravidly přímo v databázi (Row Level Security a složené cizí klíče). Audit v API testech: každý dotaz na tabulky s daty nese identifikátor účtu.",
  },
  {
    title: "Šifrované přístupy",
    text: "Google tokeny jsou šifrované a nečitelné z prohlížeče. API klíče i OAuth tokeny se ukládají jen jako SHA-256 otisky.",
  },
  {
    title: "Minimum dat z e-mailů",
    text: "Do CRM se ukládají jen zprávy s kontakty z CRM, ostatní pošta se nečte do databáze.",
  },
  {
    title: "Uzavřená registrace",
    text: "Nový účet vznikne jen z pozvánky nebo z povoleného e-mailu. Omezení je v databázi, ne jen schované tlačítko na webu.",
  },
];

const phones = [
  { file: "mobil-dashboard.webp", label: "dashboard" },
  { file: "mobil-aktivity.webp", label: "aktivity" },
  { file: "mobil-pipeline.webp", label: "pipeline" },
  { file: "mobil-realizace.webp", label: "realizace" },
];

function Row({
  title,
  text,
  points,
  reverse = false,
  children,
}: {
  title: string;
  text: string;
  points?: string[];
  reverse?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-14">
      <Reveal className={reverse ? "lg:order-2" : undefined}>
        <h3 className="text-2xl font-bold text-fg-primary">{title}</h3>
        <p className="mt-4 text-base leading-relaxed text-fg-secondary md:text-lg">{text}</p>
        {points && (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base text-fg-secondary marker:text-dodger">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </Reveal>
      <Reveal delay={0.08}>{children}</Reveal>
    </div>
  );
}

/**
 * Body of the nexdeals case study: screenshots in window frames and the
 * facts from the case study brief. Only verified facts, no results from
 * customers (the product is in closed early access).
 */
export function NexdealsStudy({ project }: { project: Project }) {
  const cta = project.cta;

  return (
    <>
      <div className="mt-10">
        {cta && (
          <Button href={cta.href} size="lg">
            {cta.label}
          </Button>
        )}
      </div>

      <Reveal delay={0.1} className="mt-14">
        <AppFrame
          first
          src={`${IMG}/01-dashboard-dark.webp`}
          width={1600}
          height={996}
          sizes={FRAME_SIZES}
          alt="Dashboard nexdeals: hodnota pipeline, funnel podle fází, konverze mezi fázemi a statistiky hovorů a schůzek."
        />
      </Reveal>

      <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {numbers.map((n) => (
          <div key={n.label} className="rounded-lg border border-line bg-bg-surface p-5">
            <dt className="sr-only">{n.label}</dt>
            <dd className="text-3xl font-bold text-fg-primary">{n.value}</dd>
            <dd className="mt-1 text-sm text-fg-muted">{n.label}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-fg-muted">Stav k 2. 12. 2026.</p>

      {/* Výzva */}
      <section className="mt-20 border-t border-line-subtle pt-16">
        <h2 className="max-w-3xl text-display-sm font-bold text-fg-primary">Agentury žijí z dodávek, ne jen z prodeje</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-secondary">
          nexdeals vznikl pro menší AI agenturu, která získává B2B klienty cold callem, LinkedInem a e-mailem, vede
          obchodní schůzky a následně dodává služby. Hotová CRM byla buď příliš složitá, nebo neodpovídala způsobu práce
          agentury, zejména u retainerů.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {challenges.map((c) => (
            <div key={c.title} className="rounded-lg border border-line bg-bg-surface p-6">
              <h3 className="text-lg font-bold text-fg-primary">{c.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Řešení */}
      <section className="mt-20 border-t border-line-subtle pt-16">
        <h2 className="max-w-3xl text-display-sm font-bold text-fg-primary">Každý deal má další krok. Vždy.</h2>

        <div className="mt-12 space-y-20">
          <Row
            title="Pipeline na první pohled"
            text="Kanban s fázemi, hodnotou a počtem dealů ve fázi. Karta dealu ukazuje další krok: zelená je naplánováno, červená po termínu, žlutá bez kroku."
            points={["filtry podle vlastníka, štítku a dealů bez dalšího kroku", "přepínač na tabulku s hromadnými akcemi"]}
          >
            <AppFrame
              src={`${IMG}/02-pipeline-dark.webp`}
              width={1600}
              height={578}
              sizes={SPLIT_SIZES}
              alt="Kanban pipeline s dealy rozdělenými do pěti fází."
            />
          </Row>

          <Row
            reverse
            title="Výsledek hovoru, dokud je čerstvý"
            text="Po odškrtnutí hovoru se otevře okno „Jak dopadl hovor?“. Zapíšete výsledek, vyberete rychlou volbu a rovnou naplánujete další krok."
            points={["rychlé volby výsledku", "navazující aktivita z jednoho okna", "výsledek je vidět u dealu, osoby i firmy"]}
          >
            <AppFrame
              className="mx-auto max-w-[420px]"
              src={`${IMG}/03-hovor-dark.webp`}
              width={1080}
              height={1380}
              sizes="(min-width: 1024px) 420px, 100vw"
              alt="Okno Jak dopadl hovor? se zápisem výsledku a naplánováním dalšího kroku."
            />
          </Row>

          <Row
            title="Po výhře práce nekončí"
            text="Vyhraný deal zůstává aktivní ve stavu dodání: „Pracuje se na tom“, „Běží (předplatné)“ s datem konce a „Dodáno“. Stránka Realizace ukazuje vše na jednom místě."
            points={["úkoly na celý rok u předplatného", "upozornění „Do 30 dní“ a „Skončilo“", "odkaz na stránku klienta v Notionu"]}
          >
            <AppFrame
              src={`${IMG}/04-realizace-dark.webp`}
              width={1600}
              height={498}
              sizes={SPLIT_SIZES}
              alt="Stránka Realizace s projekty v dodání a běžícím předplatným."
            />
          </Row>

          <Row
            reverse
            title="E-maily a kalendář v CRM"
            text="Po propojení Google účtu se u osoby, firmy i dealu objeví zprávy z Gmailu. Ukládají se jen ty, kde je kontakt z CRM. U schůzky jde jedním přepínačem vytvořit událost s Google Meetem a pozvánkou pro klienta."
          >
            <AppFrame
              src={`${IMG}/06-osoba-dark.webp`}
              width={1600}
              height={1111}
              sizes={SPLIT_SIZES}
              alt="Detail osoby se štítky, odkazem na Notion, e-maily z Gmailu a plánovanými aktivitami."
            />
          </Row>

          <Reveal className="rounded-lg border border-line bg-bg-surface p-8 lg:p-10">
            <h3 className="text-2xl font-bold text-fg-primary">Měření, které dává smysl</h3>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-secondary md:text-lg">
              Dashboard (úvodní obrazovka výše) ukazuje otevřenou a váženou hodnotu pipeline, funnel podle fází a konverze
              mezi fázemi. K tomu počty dokončených hovorů a schůzek a poměr hovor → schůzka. Stejná čísla umí vrátit i
              Claude přes konektor, takže se na stav obchodu dá zeptat běžnou řečí.
            </p>
          </Reveal>
        </div>

        <h3 className="mt-20 text-2xl font-bold text-fg-primary">Další obrazovky</h3>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <AppFrame
              src={`${IMG}/05-deal-dodani-dark.webp`}
              width={1600}
              height={889}
              sizes="(min-width: 1024px) 580px, 100vw"
              alt="Detail vyhraného dealu se stavem dodání a odkazem na stránku klienta v Notionu."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <AppFrame
              src={`${IMG}/07-firma-dark.webp`}
              width={1600}
              height={933}
              sizes="(min-width: 1024px) 580px, 100vw"
              alt="Detail firmy s lidmi, dealy a aktivitami včetně jmen osob."
            />
          </Reveal>
          <Reveal className="lg:col-span-2">
            <AppFrame
              src={`${IMG}/08-aktivity-dark.webp`}
              width={1600}
              height={676}
              sizes={FRAME_SIZES}
              alt="Seznam aktivit a termínů na tento týden."
            />
          </Reveal>
        </div>
      </section>

      {/* Jak vznikl */}
      <section className="mt-20 border-t border-line-subtle pt-16">
        <h2 className="max-w-3xl text-display-sm font-bold text-fg-primary">
          Zakladatel zadával česky, AI agent stavěl, testoval a ověřoval
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {process.map((c) => (
            <div key={c.title} className="rounded-lg border border-line bg-bg-surface p-6">
              <h3 className="text-lg font-bold text-fg-primary">{c.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{c.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-fg-muted">Stav k 2. 12. 2026.</p>
      </section>

      {/* Bezpečnost */}
      <section className="mt-16 border-t border-line-subtle pt-16">
        <h2 className="text-display-sm font-bold text-fg-primary">Data klientů zůstávají oddělená</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {security.map((c) => (
            <div key={c.title} className="rounded-lg border border-line bg-bg-surface p-6">
              <h3 className="text-lg font-bold text-fg-primary">{c.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-fg-secondary">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mobil */}
      <section className="mt-16 border-t border-line-subtle pt-16">
        <h2 className="text-display-sm font-bold text-fg-primary">Funguje i v kapse</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg-secondary">
          Aplikace má mobilní rozložení a ikonu pro plochu telefonu.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {phones.map((p) => (
            <Image
              key={p.file}
              src={`${IMG}/${p.file}`}
              alt={`Mobilní zobrazení nexdeals: ${p.label}.`}
              width={780}
              height={1688}
              sizes="(min-width: 1280px) 290px, (min-width: 768px) 25vw, 50vw"
              loading="lazy"
              className="block h-auto w-full rounded-[22px] border border-white/10 shadow-[0_30px_80px_-30px_rgba(91,95,239,0.4)]"
            />
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-fg-muted">{DEMO_DATA_CAPTION}</p>
      </section>
    </>
  );
}
