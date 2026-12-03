export interface GalleryImage {
  src: string;
  alt: string;
  device: "desktop" | "mobile";
}

export interface Project {
  slug: string;
  title: string;
  client?: string;
  category: string;
  type: string;
  year?: number;
  services: string[];
  /** Short card description used in listing grids. */
  description: string;
  /** Case study — what the client needed. */
  challenge?: string;
  /** Case study — how it was approached. */
  solution?: string;
  /** Case study — what it resulted in. Only set once a real outcome is known. */
  result?: string;
  /** Path to a real screenshot/mockup image. Leave empty to use the abstract placeholder visual. */
  image: string;
  gallery?: GalleryImage[];
  url?: string;
  testimonialSlug?: string;
  featured?: boolean;
  /** Case study — key facts shown under the title (client, period, scope). */
  facts?: { label: string; value: string }[];
  /** Case study — how the solution is built, split into layers. */
  layers?: { title: string; text: string }[];
  /** Case study — key decisions and why they were made. */
  decisions?: { title: string; text: string }[];
  /** Case study — honest list of what comes next. */
  next?: string[];
}

/**
 * Portfolio data, kept separate from presentation so new case studies are a
 * matter of appending an object here. Real screenshots, the live URL and a
 * measured result will replace the placeholders below once supplied.
 */
export const projects: Project[] = [
  {
    slug: "alfa-estate-odhad-nemovitosti",
    title: "Web pro odhad ceny nemovitosti",
    client: "ALFA ESTATE V&S Partners",
    category: "Reality",
    type: "Web pro sběr poptávek",
    year: 2026,
    services: ["Webové stránky", "UX / UI design", "SEO", "Formulář a doručení poptávek"],
    description:
      "Samostatný web realitní kanceláře ALFA ESTATE, který sbírá poptávky na odhad ceny nemovitosti. Dvoukrokový formulář je pošle makléřům e-mailem k provolání.",
    facts: [
      { label: "Klient", value: "ALFA ESTATE V&S Partners s.r.o., realitní kancelář z Karlových Varů" },
      { label: "Období", value: "říjen až prosinec 2026" },
      { label: "Rozsah", value: "14 indexovatelných stránek, služby, lokality, právní stránky" },
    ],
    challenge:
      "ALFA ESTATE vedou makléři Soňa Petříková a Vít Čirik s 16 lety praxe. Potřebovali samostatný web na odhad ceny nemovitosti, který sbírá poptávky a mění je v prodejní zakázky. Tržní odhad je zdarma, dědický odhad a znalecký posudek jsou placené služby. Web měl převzít značku jejich hlavního webu, mít všechny právní stránky a dát se provozovat bez placených nástrojů navíc.",
    solution:
      "Postavil jsem rychlý statický web, kde se texty, tým, FAQ i formulář upravují v jednom konfiguračním souboru a který běží zdarma na Vercelu. První kolo vzniklo podle značky hlavního webu klienta, v prosinci jsem web podle nového zadání sladil s druhým webem kanceláře, Pronájmy Západ.",
    layers: [
      {
        title: "Web a značka",
        text: "Barvy, logo a patička vycházejí z hlavního webu klienta. Ve druhém kole přišly serifové nadpisy, paleta navy, zlatá a krémová, časová osa místo číslovaných kruhů, karty služeb s výraznou nabídkou zdarma a dlaždice lokalit. Písmo je hostované přímo na webu, bez Google Fonts, kvůli GDPR a rychlosti.",
      },
      {
        title: "Formulář",
        text: "Dvoukrokový. První krok je povinný (služba, typ nemovitosti, adresa, jméno, telefon, souhlas) a jde odeslat samostatně. Druhý krok je nepovinný a doplňuje e-mail, dispozici, plochu, stav a poznámku. Pole se přizpůsobují: dispozice se ptá jen u bytu, spisová značka jen u dědictví. Odkaz s typem služby formulář sám předvybere.",
      },
      {
        title: "SEO a lokální přítomnost",
        text: "Každá stránka má vlastní titulek a popis, strukturovaná data (firma, služby, často kladené otázky), drobečkovou navigaci a sitemapu. Tři stránky lokalit, jednotné jméno, adresa a telefon všude a vzájemné odkazy mezi službami a lokalitami. Vyhledávací AI asistenti mohou web číst, roboty sbírající data pro trénování modelů jsem zakázal.",
      },
      {
        title: "Doručení poptávek",
        text: "Poptávku ověří serverová funkce (ochrana proti spamu bez captchy, kontrola souhlasu a polí) a pošle makléřům e-mail. Automatické testy hlídají odesílání formuláře i kvalitu webu: rozbité odkazy, délky titulků, duplicity, nadpisy i rozměry obrázků.",
      },
    ],
    decisions: [
      {
        title: "Zdarma a placené oddělené jasně",
        text: "Tržní odhad zůstal zdarma. Dědický odhad a znalecký posudek jsou placené a cena se sděluje předem. Rozdíl je vidět na kartách služeb, ve FAQ i v podmínkách používání.",
      },
      {
        title: "E-mail ve formuláři je nepovinný",
        text: "Makléři se klientům ozývají telefonem, takže e-mail zbytečně odrazuje. Každé povinné pole navíc snižuje počet lidí, kteří formulář dokončí.",
      },
      {
        title: "Žádné placené nástroje navíc",
        text: "Celé řešení jde provozovat zdarma. Poptávky chodí e-mailem přes Resend a automatizaci přes Make jsem nechal připravenou jako pozdější krok.",
      },
      {
        title: "Chyby až při pokračování",
        text: "Při testování se ukázalo, že chyba zobrazená po opuštění pole posune rozložení a spolkne klik na souhlas. Chyby se proto ukazují až při pokračování a po opravě zmizí hned.",
      },
    ],
    next: [
      "Měření návštěvnosti a toho, kolik lidí formulář dokončí",
      "Automatické doručení poptávek přes Make z firemní schránky",
      "Vlastní fotografie lokalit a reference klientů",
    ],
    image: "/projects/alfa-estate/hero.webp",
    gallery: [
      { src: "/projects/alfa-estate/cisla-a-proces.webp", alt: "Čísla kanceláře a průběh odhadu ve třech krocích", device: "desktop" },
      { src: "/projects/alfa-estate/sluzby.webp", alt: "Tržní odhad zdarma a placené služby: odhad pro dědické řízení a znalecký posudek", device: "desktop" },
      { src: "/projects/alfa-estate/z-ceho-cena-vychazi.webp", alt: "Z čeho se cena nemovitosti skládá a lokality, kde se odhad dělá", device: "desktop" },
      { src: "/projects/alfa-estate/lokality.webp", alt: "Lokality: Karlovarský kraj, Chomutov, Praha a Středočeský kraj", device: "desktop" },
      { src: "/projects/alfa-estate/o-kancelari.webp", alt: "Sekce o kanceláři s fotografií makléřů a 16 lety praxe", device: "desktop" },
      { src: "/projects/alfa-estate/caste-dotazy.webp", alt: "Rozbalovací seznam častých dotazů k odhadu ceny nemovitosti", device: "desktop" },
      { src: "/projects/alfa-estate/zaverecna-vyzva.webp", alt: "Závěrečná výzva ke zjištění ceny nemovitosti", device: "desktop" },
    ],
    url: "https://www.odhadnemovitostialfa.cz/",
    featured: true,
  },
  {
    slug: "realitni-makelka",
    title: "Web pro realitní makléřku",
    client: "Romana Reality",
    category: "Reality",
    type: "Prezentační web",
    services: ["Webové stránky", "UX / UI design"],
    description:
      "Vlastní web pro realitní makléřku — prezentace, aktuální nabídka nemovitostí a přehledná cesta ke kontaktu.",
    challenge:
      "Klientka potřebovala vlastní profesionální web místo spoléhání se na realitní portály — místo, které bude reprezentovat její osobní značku a bude prvním kontaktním bodem pro nové klienty.",
    solution:
      "Navrhl a vytvořil jsem web postavený kolem důvěry a přehlednosti: jasná prezentace makléřky s reálnými referencemi, srozumitelný přehled aktuálně nabízených nemovitostí, přehledný osmikrokový popis průběhu prodeje a jednoduchá cesta ke kontaktu — od telefonu a e-mailu až po online odhad ceny nemovitosti. Nabídku nemovitostí jsem napojil na realitní systém Urbium — klientka novou nemovitost přidá jen tam a na webu se nabídka sama aktualizuje, bez ručního přepisování na dvou místech.",
    image: "/projects/realitni-makelka/hero.webp",
    gallery: [
      { src: "/projects/realitni-makelka/sluzby.webp", alt: "Přehled služeb — co klient právě řeší", device: "desktop" },
      { src: "/projects/realitni-makelka/proc-romana.webp", alt: "Sekce Proč Romana se čtyřmi pilíři důvěry", device: "desktop" },
      { src: "/projects/realitni-makelka/o-mne.webp", alt: "Sekce O mně s fotografií makléřky", device: "desktop" },
      { src: "/projects/realitni-makelka/proces.webp", alt: "Osm kroků průběhu prodeje nemovitosti", device: "desktop" },
      { src: "/projects/realitni-makelka/nemovitosti.webp", alt: "Aktuální nabídka nemovitostí", device: "desktop" },
      { src: "/projects/realitni-makelka/reference.webp", alt: "Reference klientů", device: "desktop" },
    ],
    url: "https://www.romanareality.cz/",
    featured: true,
  },
  {
    slug: "nexdeals-crm",
    title: "CRM pro agentury",
    client: "Nexdeals (vlastní produkt)",
    category: "Software",
    type: "Webová aplikace",
    services: ["Webové aplikace", "UX / UI design"],
    description:
      "CRM pro marketingové a webové agentury i SMMA: pipeline dealů, kontakty, firmy, aktivity a poznámky na jednom místě. Zatím v early access, časem z něj bude produkt pro agentury.",
    challenge:
      "Chtěl jsem CRM šité na práci agentury: přehled všech obchodů a jasný další krok u každého z nich.",
    solution:
      "Postavil jsem CRM na míru vlastní agentuře: přehledná pipeline s dealy, evidence osob a firem, plánování aktivit a poznámek. Každý otevřený deal má naplánovaný další krok, takže se obchod neztratí. Dnes ho používám sám a v early access ho zpřístupňuji vybraným lidem. Cílem je produkt pro agentury.",
    image: "",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  const featured = projects.filter((project) => project.featured);
  return featured.length > 0 ? featured : projects.slice(0, 3);
}
