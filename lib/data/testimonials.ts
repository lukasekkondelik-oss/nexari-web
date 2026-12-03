export interface Testimonial {
  slug: string;
  quote: string;
  name: string;
  role: string;
  projectSlug?: string;
  photo?: string;
}

/**
 * Real, attributable testimonials only — nothing here is invented. The
 * component that renders these hides the whole section when the array is
 * empty, so this list grows in step with real feedback from clients.
 */
export const testimonials: Testimonial[] = [
  {
    slug: "petr-kusebauch",
    quote:
      "Paní Trefná bezproblémově zajistila veškeré služby (včetně právních konzultací a přípravy všech potřebných dokladů) při trochu problémovém prodeji částí lesa, takže celá transakce proběhla hladce a pro mne naprosto bez starostí. Moc děkuji.",
    name: "Ing. Petr Kusebauch",
    role: "prodej pozemku",
    projectSlug: "realitni-makelka",
  },
];
