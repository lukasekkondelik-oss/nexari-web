"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { BookingCalendar } from "@/components/sections/BookingCalendar";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "message" as const, label: "Napsat zprávu" },
  { id: "booking" as const, label: "Rezervovat schůzku" },
];

export function ContactSection() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("message");

  return (
    <section id="kontakt" className="relative scroll-mt-24 overflow-hidden border-t border-line-subtle bg-prussian-dark py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden="true" />
      <div className="container relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="text-display-sm font-extrabold text-fg-primary">Máte v hlavě projekt? Pojďme ho probrat.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-fg-secondary md:text-lg">
            Napište pár vět o tom, co potřebujete, nebo si rovnou vyberte termín krátkého hovoru.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 text-base font-medium text-fg-primary transition-colors hover:text-dodger-light"
            >
              <Mail className="h-5 w-5 text-dodger" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={`tel:${site.phoneHref}`}
              className="inline-flex items-center gap-3 text-base font-medium text-fg-primary transition-colors hover:text-dodger-light"
            >
              <Phone className="h-5 w-5 text-dodger" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </div>

        <div>
          <div className="mb-6 inline-flex rounded-md border border-line p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-sm px-4 py-2 text-sm font-semibold transition-colors duration-300 ease-signature",
                  tab === t.id ? "bg-dodger text-prussian-dark" : "text-fg-secondary hover:text-fg-primary"
                )}
                aria-pressed={tab === t.id}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "message" ? <ContactForm /> : <BookingCalendar />}
        </div>
      </div>
    </section>
  );
}
