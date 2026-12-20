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
  /** Case study — heading above the layers list. Defaults to "Řešení ve čtyřech vrstvách". */
  layersTitle?: string;
  /** Case study — how the solution is built, split into layers. */
  layers?: { title: string; text: string }[];
  /** Case study — automation flows shown as step chains. */
  automations?: {
    title: string;
    intro?: string;
    flows: { name: string; trigger: string; steps: string[] }[];
  };
  /** Case study — key decisions and why they were made. */
  decisions?: { title: string; text: string }[];
  /** Case study — honest list of what comes next. */
  next?: string[];
  /** SEO title (without the site suffix). Falls back to `title`. */
  metaTitle?: string;
  /** SEO description. Falls back to `description`. */
  metaDescription?: string;
  /** Social preview image (path under /public). */
  ogImage?: string;
  /** Replaces the default closing call to action on the case study page. */
  cta?: { title: string; text: string; label: string; href: string };
}

/**
 * Portfolio data, kept separate from presentation so new case studies are a
 * matter of appending an object here. Real screenshots, the live URL and a
 * measured result will replace the placeholders below once supplied.
 */
export const projects: Project[] = [
  {
    slug: "pronajmy-zapad",
    title: "Regionální portál pronájmů s napojením na realitní software",
    client: "ALFA ESTATE V&S Partners",
    category: "Reality",
    type: "Web s automatizací a napojením na software",
    year: 2026,
    services: ["Webové stránky", "UX / UI design", "Integrace s realitním softwarem", "Automatizace", "SEO"],
    description:
      "Portál Pronájmy Západ pro realitní kancelář z Karlových Varů. Nabídky si sám bere z realitního softwaru, majitelé posílají podklady včetně fotek z telefonu a každá poptávka spustí automatický tok k makléři.",
    facts: [
      { label: "Klient", value: "ALFA ESTATE V&S Partners, realitní kancelář, Karlovy Vary" },
      { label: "Realizace", value: "22. 10. až 4. 12. 2026, necelých sedm týdnů kalendářně, většinu času zabralo čekání na podklady a na dodavatele softwaru" },
      { label: "Rozsah", value: "Web, formulář s fotkami, administrace podkladů, automatizace, napojení na realitní software, SEO, GDPR, dokumentace pro předání" },
      { label: "Technologie", value: "Statický web v Pythonu, Vercel, Supabase (EU), Make, Cloudflare Turnstile" },
    ],
    challenge:
      "Kancelář měla hlavní web a realitní software, ale chyběl jí web zaměřený přímo na majitele, kteří chtějí pronajímat, a na nájemce, kteří hledají byt v regionu. Zveřejnit nabídku znamenalo práci na dvou místech, software a web, a poptávky se zachytávaly ručně, bez jednotného procesu.",
    solution:
      "Postavil jsem portál, který si nabídky bere sám ze softwaru kanceláře, takže makléři nic nepřepisují. Majitel pošle podklady formulářem i s fotkami z telefonu a každá poptávka spustí automatický tok: e-mail makléři, potvrzení odesílateli, záznam do tabulky a u majitelů neveřejná administrace pro makléřku. Celé to běží na statickém webu s malou serverovou částí, bez WordPressu a bez měsíčních poplatků za pluginy.",
    layersTitle: "Řešení ve čtyřech částech",
    layers: [
      {
        title: "Web, který vede majitele i nájemce",
        text: "Úvod s krátkým příslibem, vysvětlení, co za majitele kancelář udělá, čtyři kroky spolupráce, představení lidí a fotodlaždice šesti lokalit s vlastními stránkami. Nabídky jdou filtrovat podle města a dispozice, detail má galerii, štítky Rezervováno a Pronajato, tlačítko Zavolat a formulář „Mám zájem“.",
      },
      {
        title: "Formulář majitele s fotkami z telefonu",
        text: "Dvoukrokový, v prvním kroku jen minimum povinných údajů, e-mail je záměrně nepovinný. Fotky se před odesláním zmenší přímo v prohlížeči a jdou do neveřejného úložiště. Makléřka dostane e-mail s odkazem do administrace, kde podklady třídí podle stavu, píše poznámky, stahuje všechny fotky jedním souborem a maže. Po lhůtách (1, 30 a 90 dní podle stavu) se mažou samy, aby web nehromadil osobní údaje.",
      },
      {
        title: "Napojení na realitní software",
        text: "Software sám volá web, když se nabídka změní. Web ověří, že volání je pravé, stáhne detail nabídky, namapuje pole, zpracuje fotky včetně kontroly kontrolního součtu a spustí nové sestavení. Smazaná nabídka z webu zmizí, nabídky, které se na web nemají dostat, končí tichou chybou, aby makléř neviděl zbytečnou hlášku. Celý import se musí vejít do 25 sekund, proto se fotky dokončují ve frontě.",
      },
      {
        title: "Dohledatelnost, soukromí a předání",
        text: "Kanonické adresy, sitemap, strukturovaná data, texty pro AI vyhledávání a ověření ve vyhledávačích včetně Seznamu. Mobilní Lighthouse 99, 100, 100, 100 (lokální měření před nasazením). Zásady ochrany osobních údajů napsané podle skutečného fungování, měření bez cookies a kompletní dokumentace pro předání, včetně návodu pro makléřku.",
      },
    ],
    automations: {
      title: "Automatizace v Make",
      intro:
        "Dva scénáře, které klientka vidí a umí upravit sama. Texty e-mailů, podpis i podmínky pro prázdná pole se mění v Make, bez programátora. Formuláře do nich neposílají data přímo, ale přes vlastní serverovou funkci.",
      flows: [
        {
          name: "Mám zájem o prohlídku",
          trigger: "Zájemce odešle formulář u nabídky",
          steps: ["E-mail makléři", "Potvrzení odesílateli", "Řádek do Google tabulky"],
        },
        {
          name: "Podklady od majitele",
          trigger: "Majitel odešle formulář s fotkami",
          steps: ["E-mail makléřce s odkazem do administrace", "Záznam do Google tabulky", "Potvrzení odesílateli, pokud zadal e-mail"],
        },
      ],
    },
    decisions: [
      {
        title: "Statický web místo WordPressu",
        text: "Pluginy pro realitní import jsou drahé a křehké, formulář s fotkami z telefonu by chtěl další pluginy a někdo by musel hlídat aktualizace. Návštěvník dostává hotový HTML soubor, žádná databáze není veřejně vystavená a jediná údržba je Vercel, Supabase a Make.",
      },
      {
        title: "Přegenerování webu místo živé databáze",
        text: "Při změně nabídky se web sestaví znovu. Za cenu zhruba minutového zpoždění je rychlý a má minimální útočnou plochu. U pronájmů je to víc než dost.",
      },
      {
        title: "Formulář nejde přímo do Make",
        text: "Odeslání jde přes vlastní serverovou funkci, takže adresa automatizace není veřejná a dá se chránit před spamem. Cloudflare Turnstile se ukáže jen když je potřeba, k tomu honeypot, časová past a limit odeslání. Texty e-mailů si klientka upraví v Make sama, bez programátora.",
      },
      {
        title: "Skutečná data před dokumentací",
        text: "První skutečný export ukázal věci, které by dokumentace neprozradila: plocha v názvu neodpovídala užitné ploše, datum dostupnosti byl občas v minulosti nebo překlep, a lokalita přicházela jako název okresu. Podle toho se změnilo mapování a nabídky se řadí pod správné okresní město.",
      },
    ],
    result:
      "Portál je nasazený na ostré doméně a zkouška se skutečnou nabídkou prošla: pronájem se objevil na webu, prodej skončil kontrolovanou tichou chybou. Makléři nabídky nepřepisují a každá poptávka od majitele i zájemce má jasnou cestu. Návštěvnost, počet poptávek ani pozice ve vyhledávání zatím neměřím, doplním je až budou data.",
    image: "/projects/pronajmy-zapad/hero.webp",
    gallery: [
      { src: "/projects/pronajmy-zapad/pro-majitele.webp", alt: "Sekce Pro majitele, co za majitele kancelář udělá", device: "desktop" },
      { src: "/projects/pronajmy-zapad/jak-to-probiha.webp", alt: "Čtyři kroky spolupráce s majitelem", device: "desktop" },
      { src: "/projects/pronajmy-zapad/formular-krok-1.webp", alt: "Formulář majitele, krok 1: jen minimum povinných údajů", device: "desktop" },
      { src: "/projects/pronajmy-zapad/formular-krok-2.webp", alt: "Formulář majitele, krok 2: nepovinné údaje a nahrání fotek z telefonu", device: "desktop" },
      { src: "/projects/pronajmy-zapad/administrace.webp", alt: "Neveřejná administrace podkladů od majitelů se stavy a lhůtou automatického smazání", device: "desktop" },
      { src: "/projects/pronajmy-zapad/nabidky.webp", alt: "Aktuální nabídky pronájmu načtené z realitního softwaru", device: "desktop" },
      { src: "/projects/pronajmy-zapad/lokality.webp", alt: "Fotodlaždice šesti lokalit Karlovarského kraje", device: "desktop" },
      { src: "/projects/pronajmy-zapad/lokalita-karlovy-vary.webp", alt: "Stránka lokality Karlovy Vary s hlavičkou z fotky města", device: "desktop" },
      { src: "/projects/pronajmy-zapad/faq.webp", alt: "Časté dotazy majitelů", device: "desktop" },
    ],
    url: "https://pronajmyzapad.cz/",
    featured: true,
  },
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
    type: "Web s automatizací",
    services: ["Webové stránky", "UX / UI design", "Integrace s realitním systémem", "Automatizace"],
    description:
      "Osobní web realitní makléřky Romany Trefné. Nabídka nemovitostí se sama synchronizuje z realitního systému Urbium, odhad ceny jde po pěti krocích a ke kontaktu vede víc cest.",
    facts: [
      { label: "Klient", value: "Romana Trefná, Romana Reality, realitní makléřka s 21 lety praxe" },
      { label: "Rozsah", value: "Web, automatizace nabídky a integrace s realitním systémem" },
      { label: "Synchronizace", value: "Nabídka z Urbia (eurobydleni.cz) 3× denně" },
    ],
    challenge:
      "Romana Trefná je samostatná makléřka, která vede celý prodej osobně, od ocenění přes právní servis až po předání klíčů. Potřebovala web, který tuhle zkušenost ukáže hned na první pohled a přivádí poptávky bez toho, aby se musela starat o techniku. Hlavní podmínka: aktuální nabídka nemovitostí na webu, aniž by ji po každé změně na realitním portálu přepisovala ručně.",
    solution:
      "Postavil jsem web, který návštěvníka vede od problému k řešení, a napojil jsem ho na realitní systém Urbium, který makléřka už používá. Cokoli v Urbiu přidá, upraví nebo označí jako prodané, se samo promítne na web.",
    layersTitle: "Řešení ve čtyřech částech",
    layers: [
      {
        title: "Stránka, která vede od problému k řešení",
        text: "Úvod nabízí karty „Chci prodat, znát hodnotu, pronajmout, koupit, poradit“, takže se návštěvník zařadí během pár vteřin. Následuje sekce „Proč Romana“ se čtyřmi pilíři důvěry, představení makléřky, přehledný popis průběhu prodeje, sekci s referencemi a odpovědi na časté otázky.",
      },
      {
        title: "Odhad nemovitosti na pět kroků",
        text: "Interaktivní formulář vede od typu nemovitosti (byt, dům, pozemek, komerční prostor) přes parametry a lokalitu ke kontaktu a ukazuje postup. Místo jednoho dlouhého formuláře dávkuje otázky do kroků, které se snáz dokončí.",
      },
      {
        title: "Nabídka nemovitostí z Urbia",
        text: "Synchronizace běží na pozadí třikrát denně. Sama vytváří stránku pro každou nemovitost s popisem, cenou, mapou a galerií, aktualizuje fotky i popisky a stará se o mapu webu pro vyhledávače. Jakmile je nemovitost prodaná nebo pronajatá, přesune se do veřejné sekce realizovaných obchodů a nezmizí beze stopy.",
      },
      {
        title: "Kontakt a právní výbava",
        text: "Telefon, e-mail a plovoucí tlačítko WhatsApp na každé stránce včetně detailů nemovitostí, aby šlo napsat rovnou z mobilu. Web má zásady ochrany osobních údajů i samostatnou stránku oznamovacího systému podle zákona o ochraně oznamovatelů, na kterou podnikatelé s IČO často zapomínají.",
      },
    ],
    decisions: [
      {
        title: "Nabídku nikdo nepřepisuje",
        text: "Zdrojem pravdy zůstává Urbium, které makléřka už používá. Web ho jen zrcadlí, takže data nejsou na dvou místech a nemůžou se rozejít.",
      },
      {
        title: "Prodané nemovitosti zůstávají vidět",
        text: "Místo aby po prodeji nabídka tiše zmizela, přesouvá se do sekce realizovaných obchodů. Pro další klienty je to důkaz, že makléřka skutečně prodává.",
      },
      {
        title: "Víc cest ke kontaktu",
        text: "Odhad na pět kroků, telefon, e-mail i WhatsApp. Návštěvník si vybere tu cestu, která mu vyhovuje, a nemusí vyplňovat formulář.",
      },
      {
        title: "Právní stránky jsou součástí webu",
        text: "Zásady ochrany osobních údajů a oznamovací systém mají samostatné stránky, aby web odpovídal tomu, co se od podnikatele s IČO očekává.",
      },
    ],
    result:
      "Nové nemovitosti, změny cen i fotek se na webu objevují samy, bez exportů a ručního kopírování. Každá nemovitost má stejně kvalitní stránku s galerií, mapou a popisem, bez ohledu na to, kolik jich makléřka zrovna nabízí.",
    image: "/projects/realitni-makelka/hero.webp",
    gallery: [
      { src: "/projects/realitni-makelka/odhad.webp", alt: "Odhad nemovitosti na pět kroků, krok 1: typ nemovitosti", device: "desktop" },
      { src: "/projects/realitni-makelka/sluzby.webp", alt: "Přehled služeb — co klient právě řeší", device: "desktop" },
      { src: "/projects/realitni-makelka/proc-romana.webp", alt: "Sekce Proč Romana se čtyřmi pilíři důvěry", device: "desktop" },
      { src: "/projects/realitni-makelka/o-mne.webp", alt: "Sekce O mně s fotografií makléřky", device: "desktop" },
      { src: "/projects/realitni-makelka/proces.webp", alt: "Osm kroků průběhu prodeje nemovitosti", device: "desktop" },
      { src: "/projects/realitni-makelka/nemovitosti.webp", alt: "Aktuální nabídka nemovitostí", device: "desktop" },
      { src: "/projects/realitni-makelka/realizovano.webp", alt: "Sekce realizovaných obchodů, prodané nemovitosti zůstávají na webu", device: "desktop" },
      { src: "/projects/realitni-makelka/reference.webp", alt: "Reference klientů", device: "desktop" },
      { src: "/projects/realitni-makelka/kontakt-faq.webp", alt: "Kontakt s několika cestami a časté dotazy klientů", device: "desktop" },
    ],
    url: "https://www.romanareality.cz/",
    featured: true,
  },
  {
    slug: "nexdeals-crm",
    title: "CRM pro agentury",
    client: "nexdeals (vlastní produkt)",
    category: "Software",
    type: "Webová aplikace",
    year: 2026,
    services: ["Webové aplikace", "UX / UI design", "Integrace s Googlem, Claudem a n8n"],
    description:
      "CRM postavené za dva týdny s AI agentem, které ve skutečnosti používá agentura, pro kterou vzniklo. Vede obchod od prvního hovoru po dodání a předplatné. Dnes je v uzavřeném early accessu, časem z něj bude produkt pro agentury.",
    facts: [
      { label: "Vznik", value: "19. 11. až 2. 12. 2026, 14 dní a 31 commitů (stav k 2. 12. 2026)" },
      { label: "Stav", value: "Uzavřený early access, přístup na pozvánku" },
      { label: "Technologie", value: "Next.js, TypeScript, Supabase (PostgreSQL), Vercel" },
    ],
    next: [
      "První zkušenosti z early accessu a měření, jak se v CRM mění práce s leady",
      "Odesílání e-mailů přímo z CRM (zatím se zachytává jen pošta odeslaná z Gmailu)",
      "Správa pozvánek a povolených e-mailů pro nové účty přímo v aplikaci (zatím se přidávají v databázi)",
      "Dvoufázové ověření přihlášení",
      "Plné právní znění podmínek a zásad ochrany osobních údajů a smlouva o zpracování údajů",
      "Ověření aplikace Googlem, které je nutné před veřejným spuštěním propojení s Gmailem",
    ],
    image: "/projects/nexdeals/01-dashboard-dark.webp",
    url: "https://nexdeals.online",
    metaTitle: "nexdeals zevnitř: případová studie CRM pro agentury",
    metaDescription:
      "CRM pro agentury, které vede obchod od prvního hovoru po dodání a předplatné. Postaveno za 14 dní s AI agentem. Ukázka aplikace zevnitř.",
    ogImage: "/projects/nexdeals/01-dashboard-dark.webp",
    cta: {
      title: "Chcete vidět nexdeals naživo?",
      text: "Přístup je zatím na pozvánku. Napište a domluvíme ukázku.",
      label: "Požádat o přístup",
      href: "mailto:lukaskondelik@nexari.cz?subject=P%C5%99%C3%ADstup%20do%20nexdeals",
    },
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
