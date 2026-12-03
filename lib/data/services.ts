export interface Service {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const services: Service[] = [
  {
    id: "weby",
    title: "Webové stránky",
    summary:
      "Web není brožura navíc — je to první dojem, který o firmě udělá. Stavím weby, které vypadají důvěryhodně, jasně vysvětlují nabídku a vedou návštěvníka ke kontaktu.",
    items: [
      "Firemní a prezentační weby",
      "Osobní weby a osobní značky",
      "Landing pages pro konkrétní nabídku",
      "Redesign zastaralého webu",
      "Formuláře a automatizace sběru poptávek přes Make",
    ],
  },
  {
    id: "aplikace",
    title: "Webové aplikace",
    summary:
      "Někdy prezentace nestačí a firma potřebuje nástroj postavený přesně na míru svému procesu — klientský portál, interní systém nebo MVP, který lze dál rozvíjet.",
    items: [
      "Klientské portály a přístupy pro zákazníky",
      "Interní firemní systémy",
      "MVP pro nový produkt nebo nápad",
      "Rezervační systémy a dashboardy",
      "CRM a nástroje pro obchod a agentury",
      "Napojení na Make a automatizace firemních procesů",
    ],
  },
];
