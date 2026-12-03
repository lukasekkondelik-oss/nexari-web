import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section id="proces" className="scroll-mt-24 border-t border-line-subtle py-20 lg:py-28">
      <div className="container">
        <h2 className="max-w-2xl text-display-sm font-bold text-fg-primary">Jak spolupráce probíhá</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary md:text-lg">
          Pět kroků od prvního hovoru po web, který běží a dál se vyvíjí.
        </p>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((step) => (
            <li key={step.number} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-dodger/60 bg-bg-surface text-sm font-bold text-dodger-light">
                  {step.number}
                </span>
                <span aria-hidden="true" className="hidden h-px flex-1 bg-line-strong lg:block" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-fg-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
