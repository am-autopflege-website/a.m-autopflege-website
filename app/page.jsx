import {
  Car,
  Sparkles,
  ShieldCheck,
  Phone,
  CheckCircle2,
  Star,
  Droplets,
  BadgeEuro,
  Wrench,
  Building2,
  ChevronRight,
  Quote,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AMAutopflegeWebsite() {
  const services = [
    {
      title: "Innen & Außen Reinigung",
      text: "Gründliche Fahrzeugreinigung innen und außen für einen frischen, sauberen und gepflegten Gesamteindruck.",
      price: "ab 50 €",
      icon: Droplets,
    },
    {
      title: "Lackkorrektur",
      text: "Politur zur Reduzierung von Kratzern, Swirls und matten Stellen für mehr Tiefe und Glanz.",
      price: "ab 150 €",
      icon: Sparkles,
    },
    {
      title: "3-Stufen Lackkorrektur",
      text: "Mehrstufige intensive Aufbereitung für anspruchsvolle Fahrzeuge und maximale optische Verbesserung.",
      price: "nach Besichtigung",
      icon: Car,
    },
    {
      title: "Keramikversiegelung",
      text: "Hochwertiger Lackschutz mit starker Wasserabweisung, Glanz und leichterer Fahrzeugpflege.",
      price: "ab 500 €",
      icon: ShieldCheck,
    },
  ];

  const smallServices = [
    "Felgenreinigung",
    "Motorraum Reinigung",
    "Lederreinigung und Pflege",
    "Innenreinigung / Polsterreinigung",
    "Kunststoffpflege Innen",
    "Kunststoffpflege Außen",
    "Scheibenversiegelung",
    "Ozonbehandlung",
    "Entfernung von Tierhaaren",
  ];

  const benefits = [
    "Flexible Termine nach Vereinbarung",
    "Faire Preise ohne unnötige Pakete",
    "Für Privatkunden, Händler und Werkstätten",
    "Schnelle Kommunikation und direkte Terminabsprache",
  ];

  const dealerBenefits = [
    "Schnellere Verkaufsbereitschaft der Fahrzeuge",
    "Besserer optischer Eindruck für Inserate",
    "Flexible Termine für Händler und Werkstätten",
    "Saubere, transparente Preisstruktur",
  ];

  const reviews = [
    {
      name: "Privatkunde",
      text: "Sehr saubere Arbeit und direkter Kontakt. Das Auto sah deutlich frischer aus und der Innenraum war top gemacht.",
    },
    {
      name: "Fahrzeughandel",
      text: "Perfekt für Fahrzeuge vor dem Verkauf. Terminabsprache war unkompliziert und das Ergebnis hat den Eindruck stark verbessert.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-neutral-100 text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-black tracking-[0.2em]">A.M AUTOPFLEGE</div>
            <div className="mt-1 text-sm text-neutral-600">Professionelle Fahrzeugaufbereitung</div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-700 md:flex">
            <a href="#leistungen" className="transition hover:text-neutral-950">Leistungen</a>
            <a href="#extras" className="transition hover:text-neutral-950">Weitere Leistungen</a>
            <a href="#vorteile" className="transition hover:text-neutral-950">Warum wir</a>
            <a href="#haendler" className="transition hover:text-neutral-950">Händler</a>
            <a href="#kontakt" className="transition hover:text-neutral-950">Kontakt</a>
          </nav>
          <a
            href="tel:01721575149"
            className="rounded-2xl border border-neutral-900 px-4 py-2 text-sm font-semibold transition hover:bg-neutral-900 hover:text-white"
          >
            0172 1575149
          </a>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2400&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-neutral-100 to-transparent" />

          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] backdrop-blur-sm">
                <Star className="h-3.5 w-3.5" />
                Bad Nenndorf & Umgebung
              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
                Mehr Glanz.
                <span className="block">Mehr Eindruck.</span>
                <span className="block text-neutral-300">Mehr Wert fürs Fahrzeug.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-200 md:text-lg">
                Professionelle Aufbereitung für Privatkunden, Autohändler und Werkstätten.
                Von der Innen- und Außenreinigung bis zur Lackkorrektur und Keramikversiegelung.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:01721575149"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-bold text-neutral-950 transition hover:scale-[1.02]"
                >
                  Jetzt Termin vereinbaren
                </a>
                <a
                  href="#leistungen"
                  className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  Leistungen ansehen
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm uppercase tracking-[0.2em] text-neutral-300">Schnell & flexibel</div>
                    <div className="mt-1 text-2xl font-black">Sauberer Auftritt für jedes Fahrzeug</div>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                    <Sparkles className="h-6 w-6" />
                  </div>
                </div>

                <div className="grid gap-3">
                  {benefits.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/15 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                      <div className="text-sm leading-6 text-neutral-100">{item}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto mt-12 max-w-7xl px-6 pb-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Innen & Außen Reinigung", value: "ab 50 €", icon: Droplets },
              { label: "Lackkorrektur", value: "ab 150 €", icon: Sparkles },
              { label: "Keramikversiegelung", value: "ab 500 €", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-neutral-900 p-3 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm text-neutral-500">{item.label}</div>
                      <div className="text-xl font-black">{item.value}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="leistungen" className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-500">Leistungen</div>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">Fahrzeugpflege mit sichtbarem Ergebnis</h2>
            <p className="mt-4 text-neutral-600 leading-7">
              Klare Leistungen für saubere Fahrzeuge, mehr Glanz und einen professionellen Eindruck –
              für Alltag, Leasingrückgabe oder Fahrzeugverkauf.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="group rounded-[1.75rem] border border-black/10 bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-neutral-100 p-3 transition group-hover:bg-neutral-900 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-semibold text-neutral-500">{service.price}</div>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{service.text}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="extras" className="bg-neutral-200 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-600">Weitere Leistungen</div>
              <h2 className="text-3xl font-black md:text-5xl">Zusatzleistungen rund ums Fahrzeug</h2>
              <p className="mt-4 text-neutral-700 leading-7">
                Individuelle Zusatzarbeiten je nach Fahrzeugzustand, Wunsch und Budget.
                <br />
                Preis je nach Fahrzeugzustand und Aufwand. Gerne telefonisch anfragen.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {smallServices.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white p-4 shadow"
                >
                  <CheckCircle2 className="h-5 w-5 text-neutral-700" />
                  <div className="text-sm">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vorteile" className="bg-gradient-to-b from-neutral-200 to-neutral-100 py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-500">Warum A.M AUTOPFLEGE</div>
              <h2 className="text-3xl font-black tracking-tight md:text-5xl">Sauber, direkt und ohne unnötigen Schnickschnack</h2>
              <p className="mt-5 max-w-xl text-neutral-700 leading-7">
                Der Fokus liegt auf einem starken Ergebnis, fairen Preisen und einer unkomplizierten Abwicklung.
                Genau das, was Kunden und Händler wirklich brauchen.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "Fair kalkuliert",
                  text: "Klare Preise und Leistungen ohne überladene Pakete.",
                  icon: BadgeEuro,
                },
                {
                  title: "Saubere Ergebnisse",
                  text: "Mehr Glanz, sauberer Innenraum und ein besserer Gesamteindruck.",
                  icon: Sparkles,
                },
                {
                  title: "Flexibel planbar",
                  text: "Termine nach Absprache für Privatkunden, Händler und Werkstätten.",
                  icon: Wrench,
                },
                {
                  title: "Auch für Verkauf",
                  text: "Ideal zur optischen Aufwertung von Fahrzeugen vor Inserat oder Übergabe.",
                  icon: Building2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-lg">
                    <div className="mb-4 inline-flex rounded-2xl bg-neutral-900 p-3 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-black">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-600">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-xl">
              <div className="grid md:grid-cols-2">
                <div
                  className="min-h-[280px] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=1600&auto=format&fit=crop')",
                  }}
                />
                <div className="p-8 md:p-10">
                  <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-500">Vorher / Nachher</div>
                  <h2 className="text-3xl font-black tracking-tight">Der Unterschied soll sichtbar sein</h2>
                  <p className="mt-4 text-neutral-700 leading-7">
                    Gepflegte Fahrzeuge wirken hochwertiger, verkaufen sich besser und machen einfach einen stärkeren Eindruck.
                    Genau darauf ist die Aufbereitung ausgerichtet.
                  </p>
                  <div className="mt-6 space-y-3">
                    {[
                      "Mehr Glanz und Tiefe im Lack",
                      "Sauberer Innenraum mit frischem Eindruck",
                      "Optische Aufwertung vor Verkauf oder Rückgabe",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
                        <div className="text-sm leading-6 text-neutral-700">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-neutral-900 p-8 text-white shadow-2xl">
              <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">Kundenstimmen</div>
              <h2 className="text-3xl font-black">Was Kunden wahrnehmen</h2>
              <div className="mt-8 grid gap-5">
                {reviews.map((review) => (
                  <div key={review.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                    <Quote className="h-6 w-6 text-neutral-400" />
                    <p className="mt-4 text-sm leading-7 text-neutral-200">{review.text}</p>
                    <div className="mt-5 font-black text-white">{review.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="haendler" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="rounded-[2rem] bg-neutral-900 p-8 text-white shadow-2xl">
              <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">Für Autohändler & Werkstätten</div>
              <h2 className="text-3xl font-black tracking-tight">Mehr Eindruck pro Fahrzeug</h2>
              <p className="mt-4 text-neutral-300 leading-7">
                Ideal für Fahrzeuge vor Verkauf, Übergabe oder Präsentation im Inserat.
                Saubere Aufbereitung kann den Eindruck deutlich verbessern.
              </p>
              <div className="mt-8 grid gap-3">
                {dealerBenefits.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <div className="text-sm leading-6 text-neutral-100">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-neutral-100 p-8 shadow-lg">
              <h3 className="text-2xl font-black">Für wen geeignet?</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  "Privatkunden",
                  "Autohändler",
                  "Werkstätten",
                  "Fahrzeugaufbereitung vor Verkauf",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-black/10 bg-white p-4 text-sm font-medium text-neutral-800 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" className="mx-auto max-w-7xl px-6 py-20">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-800 p-10 text-white shadow-2xl md:p-14">
            <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-white/5 blur-3xl" />

            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <div className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-400">Kontakt</div>
                <h2 className="text-3xl font-black tracking-tight md:text-5xl">Termin schnell und direkt anfragen</h2>
                <p className="mt-5 max-w-2xl text-neutral-300 leading-7">
                  Für Terminvereinbarung oder Fragen einfach anrufen. Direkter Kontakt, schnelle Rückmeldung und flexible Planung.
                </p>
                <div className="mt-8 flex items-center gap-3 text-xl font-semibold">
                  <Phone className="h-5 w-5" />
                  <span>0172 1575149</span>
                </div>
              </div>

              <a
                href="tel:01721575149"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-4 text-sm font-black text-neutral-950 transition hover:scale-[1.02]"
              >
                Jetzt anrufen
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <div>© 2026 A.M AUTOPFLEGE</div>
          <div className="flex gap-4">
            <a href="#impressum" className="hover:underline">Impressum</a>
            <a href="#datenschutz" className="hover:underline">Datenschutz</a>
          </div>
        </div>
      </footer>

      <section id="impressum" className="mx-auto max-w-5xl px-6 py-16 text-sm text-neutral-700">
        <h2 className="mb-6 text-2xl font-black">Impressum</h2>
        <p className="leading-7">Angaben gemäß § 5 TMG</p>

        <p className="mt-4 leading-7">
          <strong>A.M AUTOPFLEGE</strong><br />
          Artur Michalkiewicz<br />
          Krezustr. 10<br />
          31542 Bad Nenndorf<br />
          Deutschland
        </p>

        <p className="mt-4 leading-7">Telefon: 0172 1575149</p>

        <p className="mt-4 leading-7">
          Kleinunternehmer gemäß §19 UStG – es wird keine Umsatzsteuer berechnet.
        </p>

        <p className="mt-4 leading-7">
          Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
          <br />
          Artur Michalkiewicz
        </p>
      </section>

      <section id="datenschutz" className="mx-auto max-w-5xl px-6 pb-24 text-sm text-neutral-700">
        <h2 className="mb-6 text-2xl font-black">Datenschutzerklärung</h2>

        <p className="leading-7">
          Der Schutz Ihrer persönlichen Daten ist uns wichtig. Personenbezogene Daten werden auf dieser Website
          nur im technisch notwendigen Umfang erhoben.
        </p>

        <p className="mt-4 leading-7">
          Beim Besuch dieser Website können automatisch Informationen wie Browsertyp,
          Betriebssystem, Uhrzeit des Zugriffs und IP-Adresse durch den Hostinganbieter
          gespeichert werden. Diese Daten dienen ausschließlich der technischen
          Bereitstellung und Sicherheit der Website.
        </p>

        <p className="mt-4 leading-7">
          Eine Zusammenführung dieser Daten mit anderen Datenquellen erfolgt nicht.
        </p>

        <p className="mt-4 leading-7">
          Wenn Sie uns telefonisch kontaktieren, werden die übermittelten Daten
          ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.
        </p>

        <p className="mt-4 leading-7">
          Sie haben jederzeit das Recht auf Auskunft über Ihre gespeicherten
          personenbezogenen Daten sowie auf Berichtigung oder Löschung.
        </p>

        <p className="mt-4 leading-7">
          Verantwortliche Stelle:
          <br />
          Artur Michalkiewicz – A.M AUTOPFLEGE
        </p>
      </section>
    </div>
  );
}
