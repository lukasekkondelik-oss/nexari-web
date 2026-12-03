import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section id="sluzby" className="scroll-mt-24 border-t border-line-subtle py-20 lg:py-28">
      <div className="container">
        <h2 className="max-w-2xl text-display-sm font-bold text-fg-primary">Co pro vás postavím</h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-0">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={i === 0 ? "lg:border-r lg:border-line-subtle lg:pr-14" : "lg:pl-14"}
            >
              <h3 className="text-2xl font-bold text-fg-primary">{service.title}</h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-fg-secondary">{service.summary}</p>
              <ul className="mt-8 divide-y divide-line-subtle border-y border-line-subtle">
                {service.items.map((item) => (
                  <li key={item} className="py-3.5 text-base text-fg-primary">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
