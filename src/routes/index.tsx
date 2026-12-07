import { openCookieSettings } from "@/components/CookieBanner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { TravelerBuddies } from "@/components/TravelerBuddies";
import {
  ArrowRight,
  BedDouble,
  Timer,
  CalendarDays,
  Check,
  PlaneTakeoff,
  UserCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import heroDoorClean from "@/assets/hero-photo-clean.jpg";
import viaggiatriceAsset from "@/assets/viaggiatrice-netta.jpg";
import viaggiCameraAsset from "@/assets/viaggi-camera-netta.jpg";
import viaggiatoriAsset from "@/assets/viaggiatori-netta.jpg";
import mappaCartoline from "@/assets/viaggio-mappa-tavolo.jpg";
import iconaVerificato from "@/assets/servizi-icona-1.svg.asset.json";
import iconaCompatibili from "@/assets/servizi-icona-2.svg.asset.json";
import iconaQuota from "@/assets/servizi-icona-3.svg.asset.json";
import iconaSupporto from "@/assets/servizi-icona-4.svg.asset.json";
import iconaLiberta from "@/assets/servizi-icona-5.svg.asset.json";
import { FinalInvitation } from "@/components/FinalInvitation";

const FINAL_CTA = {
  titleLines: ["Vediamo se sei Pronto", "per questa nuova", "esperienza?"],
  textLines: [
    "Rispondi a poche domande (60 secondi)",
    "e scopri chi potrebbe condividere",
    "con te la prossima avventura.",
  ],
  button: "Inizia il questionario",
  note: "Ci vorranno solo 60 secondi!",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sleeping Doors — Il viaggio è personale, la camera condivisa" },
      {
        name: "description",
        content:
          "Sleeping Doors mette in contatto viaggiatori indipendenti che vogliono condividere una camera d'hotel e dividere il costo dell'alloggio. Stessa camera, meno spese, più libertà.",
      },
      { property: "og:title", content: "Sleeping Doors — Il viaggio è personale, la camera condivisa" },
      {
        property: "og:description",
        content:
          "Viaggia da solo e spendi meno: condividi la camera con altri viaggiatori indipendenti e dividi il costo, fino al 66% in meno.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps: Array<{
  n: string;
  t: string;
  icon: LucideIcon;
  chip: string;
  glyph: string;
  dot: string;
}> = [
  {
    n: "01",
    t: "Scegli dove andare e in quali date.",
    icon: CalendarDays,
    chip: "bg-sun-soft ring-sun/40 group-hover:ring-sun group-hover:shadow-[0_12px_26px_-14px_var(--sun)]",
    glyph: "text-sun-deep",
    dot: "bg-sun",
  },
  {
    n: "02",
    t: "Scegli tra le varie proposte di alloggi.",
    icon: BedDouble,
    chip: "bg-coral-soft ring-coral/40 group-hover:ring-coral group-hover:shadow-[0_12px_26px_-14px_var(--coral)]",
    glyph: "text-coral-deep",
    dot: "bg-coral",
  },
  {
    n: "03",
    t: "Scopri chi cerca la tua stessa combinazione, e chi è interessato allo stesso albergo.",
    icon: Users,
    chip: "bg-mint-soft ring-mint/40 group-hover:ring-mint group-hover:shadow-[0_12px_26px_-14px_var(--mint)]",
    glyph: "text-mint-deep",
    dot: "bg-mint",
  },
  {
    n: "04",
    t: "Conosci e verifica il tuo compagno di stanza.",
    icon: UserCheck,
    chip: "bg-aqua-soft ring-aqua/40 group-hover:ring-aqua group-hover:shadow-[0_12px_26px_-14px_var(--aqua)]",
    glyph: "text-aqua-deep",
    dot: "bg-aqua",
  },
  {
    n: "05",
    t: "Ognuno paga la propria quota.",
    icon: Wallet,
    chip: "bg-tang-soft ring-tang/40 group-hover:ring-tang group-hover:shadow-[0_12px_26px_-14px_var(--tang)]",
    glyph: "text-tang-deep",
    dot: "bg-tang",
  },
  {
    n: "06",
    t: "Parti e vivi il viaggio alla tua maniera.",
    icon: PlaneTakeoff,
    chip: "bg-sea-soft ring-sea/40 group-hover:ring-sea group-hover:shadow-[0_12px_26px_-14px_var(--sea)]",
    glyph: "text-sea-deep",
    dot: "bg-sea",
  },
];

const notIs = [
  {
    t: "Non è un sito di incontri.",
    d: "Non cerchi una relazione. Cerchi una soluzione per viaggiare meglio.",
  },
  {
    t: "Non è un viaggio organizzato.",
    d: "Non devi partecipare a nessun gruppo organizzato.",
  },
  {
    t: "Non devi condividere tutto.",
    d: "Condividi la camera. Il resto del viaggio è tuo.",
  },
];

const matchCriteria = [
  "Stessa destinazione",
  "Stesse date (o compatibili)",
  "Stesso budget",
  "Stesso spirito di viaggio",
];
const scribbles = ["Sono ordinata", "no fumatore", "amo gli animali", "so adattarmi alle varie situazioni", "sarò spesso fuori stanza"];

const serviziGaranzie = [
  {
    src: iconaVerificato.url,
    title: "Sicuro e verificato",
    desc: "Profili controllati e identità verificata.",
  },
  {
    src: iconaCompatibili.url,
    title: "Persone compatibili",
    desc: "Abbiniamo viaggiatori affini a te.",
  },
  {
    src: iconaQuota.url,
    title: "Paga la tua parte",
    desc: "Ognuno paga la propria quota, in modo semplice e sicuro.",
  },
  {
    src: iconaSupporto.url,
    title: "Supporto dedicato",
    desc: "Siamo qui prima, durante e dopo il viaggio.",
  },
  {
    src: iconaLiberta.url,
    title: "Libertà al primo posto",
    desc: "Nessun vincolo, solo nuove possibilità.",
  },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <header className="sticky top-0 z-30 border-b border-header-line bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Logo compact />
          <nav className="hidden items-center gap-7 text-sm font-medium text-foreground md:flex">
            <a href="#tre-viaggi" className="transition-colors hover:text-primary">
              Il progetto
            </a>
            <a href="#come-funziona" className="transition-colors hover:text-primary">
              Come funziona
            </a>
            <a href="#prezzi" className="transition-colors hover:text-primary">
              Quanto risparmi
            </a>
            <a href="#non-e" className="transition-colors hover:text-primary">
              Non è…
            </a>
          </nav>
          <Link
            to="/quiz"
            className="inline-flex items-center justify-center gap-1 rounded-full bg-star px-4 py-2 text-[10px] font-semibold tracking-wide whitespace-nowrap text-ink uppercase shadow-sm transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-[11px]"
          >
            Fai il questionario →
          </Link>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="relative bg-card">
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 sm:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Viaggiatori indipendenti</p>
              <h1 className="mt-5 font-sans text-[2.5rem] leading-[1.02] font-bold tracking-normal text-ink sm:text-5xl">
                Il viaggio è personale.
                <br />
                <span className="text-primary text-[0.8em]">
                  La camera può essere{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10 font-hand">condivisa.</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[0.1em] z-0 h-[0.28em] rounded-full bg-star/70"
                    />
                  </span>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground">
                <strong>Sleeping Doors</strong> mette in contatto viaggiatori indipendenti che vogliono condividere una
                camera e dividere il costo dell'alloggio.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#come-funziona"
                  className="rounded-full bg-star px-7 py-4 text-[13px] font-semibold tracking-[0.12em] text-ink uppercase shadow-lg shadow-star/40 transition-transform hover:-translate-y-0.5"
                >
                  Scopri come funziona
                </a>
                <span className="text-sm text-foreground">
                  Fino al <strong className="font-semibold text-ink">66%</strong> in meno sull'alloggio
                </span>
              </div>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="absolute -top-6 -right-4 hidden h-40 w-40 rounded-full bg-star/35 blur-3xl sm:block" />
              <div className="@container relative">
                <img
                  src={heroDoorClean}
                  alt="Camera d'hotel luminosa con una porta aperta sul panorama della costa e del mare"
                  width={1376}
                  height={768}
                  className="relative w-full rounded-[2rem] object-cover shadow-xl"
                />
                <div className="pointer-events-none absolute top-[11%] right-[4%] rotate-[-3deg] text-right font-hand text-[4cqw] leading-[1.12] font-bold text-ink">
                  <span className="relative inline-block">
                    <span aria-hidden="true" className="absolute -top-[0.8em] right-[0.1em] flex items-end gap-[0.4em]">
                      <span className="h-[0.5em] w-[0.1em] rotate-[16deg] rounded-full bg-star" />
                      <span className="h-[0.72em] w-[0.1em] rotate-[-12deg] rounded-full bg-star" />
                    </span>
                    Stessa
                    <br />
                    camera.
                    <br />
                    Nuove
                    <br />
                    <span className="relative inline-block">
                      avventure.
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-[0.06em] -bottom-[0.16em] h-[0.12em] rounded-full bg-star/85"
                      />
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-[0.3em] ml-auto h-[1.5em] w-[1.5em] text-star"
                  >
                    <path d="M12 20s-7.2-4.5-7.2-9.4A3.9 3.9 0 0 1 12 8.1a3.9 3.9 0 0 1 7.2 2.5C19.2 15.5 12 20 12 20z" />
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-7 left-4 max-w-[16rem] rounded-2xl bg-card p-4 shadow-xl sm:left-8">
                <p className="text-sm leading-snug">
                  <span className="font-semibold text-ink">Una camera da €150.</span> In tre diventano €50 a testa.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. UNA CAMERA. TRE VIAGGI. */}
      <section id="tre-viaggi" className="scroll-mt-20 bg-sand py-16">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-2xl"><span id="prezzi" className="block scroll-mt-20" />
            <h2 className="text-2xl leading-tight sm:text-[2rem]">Meno spese. Più libertà.</h2>
          <p className="mt-4 text-lg text-ink">
            Trovi l'hotel perfetto, immagini già la tua vacanza…
            <br />
            poi guardi il prezzo della camera e ci ripensi.{"\u00a0"}
          </p>
          <p className="mt-4 text-lg text-ink">
            Con{" "}
            <strong>Sleeping Doors</strong> puoi condividerne il costo con altri viaggiatori, senza rinunciare al tuo
            modo di viaggiare!{"\u00a0"}
          </p>
            <p className="mt-4 text-lg text-primary">Una doppia o una tripla. La camera costa uguale.</p>
            <p className="mt-1 text-lg font-bold text-primary">Cambia solo in quanti la pagate!</p>
          </Reveal>

          <Reveal delay={100} className="mt-8 sm:mt-10">
            <div className="grid gap-6 sm:grid-cols-2 sm:gap-5 md:grid-cols-3">
              {[
                { src: viaggiatriceAsset, alt: "Viaggiatrice con zaino seduta su una roccia che guarda il mare e la costa", w: 800, h: 1024, price: "€150", label: "1 persona · a notte", hl: false },
                { src: viaggiatoriAsset, alt: "Due viaggiatori con zaino davanti alle montagne e a un lago alpino", w: 920, h: 1024, price: "€75", label: "a persona · in 2", hl: false },
                { src: viaggiCameraAsset, alt: "Camera d'hotel colorata e luminosa con tre letti singoli e balcone sulla montagna", w: 1200, h: 1200, price: "€50", label: "a persona · in 3", hl: true },
              ].map((f) => (
                <figure
                  key={f.price}
                  className={`relative m-0 overflow-hidden rounded-[1.5rem] bg-card shadow-lg ${
                    f.hl ? "ring-4 ring-star" : "ring-1 ring-border"
                  }`}
                >
                  <img
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    width={f.w}
                    height={f.h}
                    className="h-56 w-full object-cover sm:h-64"
                  />
                  <figcaption
                    className={`flex items-center justify-between gap-3 border-t-[3px] px-4 py-3 ${
                      f.hl ? "border-star" : "border-primary/55"
                    }`}
                  >
                    <span className="min-w-0">
                      <span
                        className={`block font-bold leading-none ${
                          f.hl ? "text-4xl text-star" : "text-[1.75rem] text-primary"
                        }`}
                      >
                        {f.price}
                      </span>
                      <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink">
                        {f.label}
                      </span>
                      <span className="block text-[11px] text-ink/70">Totale camera €150 a notte</span>
                    </span>
                    <TravelerBuddies
                      count={(f.price === "€150" ? 1 : f.price === "€75" ? 2 : 3) as 1 | 2 | 3}
                    />
                  </figcaption>
                  {f.hl && (
                    <span className="absolute top-3 right-3 rounded-full bg-card px-3 py-1 font-hand text-sm text-primary shadow">
                      risparmi il 66%
                    </span>
                  )}
                </figure>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-sm font-semibold text-ink">Letti separati, costo diviso</span>
              <span className="rounded-full bg-star/25 px-3 py-1 text-xs font-semibold tracking-wide text-star-ink uppercase">
                Max 3 persone
              </span>
            </div>
          </Reveal>
        </div>
      </section>



      {/* 4. TU SCEGLI IL VIAGGIO */}
      <section className="bg-white pt-16 pb-10">
        <div className="mx-auto max-w-6xl px-5">
                      <Reveal>
              <h2 className="text-2xl leading-tight sm:text-[2rem]">Tu scegli il viaggio.</h2>
              <p className="mt-4 text-lg leading-snug font-bold text-primary">
                Noi troviamo chi ha i tuoi stessi piani!
              </p>
              <p className="mt-3 font-display text-lg leading-snug text-primary">
                {"\n"}
              </p>
              <ul className="mt-6 space-y-2.5">
                {matchCriteria.map((c) => (
                  <li key={c} className="flex items-center gap-3 font-display text-lg leading-snug text-foreground">
                    <span
                      className="flex h-6 w-6 shrink-0 rotate-[-4deg] items-center justify-center rounded-full bg-star"
                      aria-hidden="true"
                    >
                      <Check size={15} strokeWidth={3} className="text-ink" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-md text-lg whitespace-pre-line text-foreground">
                Ma ognuno vive la propria esperienza:{"\n"}nessun programma in comune,
                nessuna aspettativa.
              </p>
            </Reveal>
        </div>
      </section>
      <section className="bg-sand py-12">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <div className="rounded-[1.5rem] border border-header-line bg-card p-4 shadow-[0_14px_34px_-28px_rgba(18,63,124,0.55)] sm:p-5">
                <p className="font-hand text-lg leading-tight font-bold text-primary sm:text-xl">
                  Che tipo di viaggiatore sei?
                </p>
                <span
                  className="mt-2 block h-[0.16em] w-24 rounded-full bg-star/70"
                  aria-hidden="true"
                />
                <ul className="mt-3 flex flex-wrap gap-2">
                  {scribbles.map((s, i) => (
                    <li
                      key={s}
                      className={
                        "flex items-center gap-2 rounded-full border border-header-line bg-card px-3 py-1.5 font-hand text-sm leading-none text-foreground transition-transform hover:-translate-y-0.5 " +
                        (i % 2 ? "rotate-[1deg]" : "rotate-[-1deg]")
                      }
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-star" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120} className="relative">
              <img
                src={mappaCartoline}
                alt="Mondo disegnato con rotte aeree e spillette colorate, sopra il quale sono fissate cartoline di mare, montagna, borgo e deserto, con un diario di viaggio chiuso e due penne accanto a valigia, macchina fotografica e cappello di paglia"
                loading="lazy"
                width={1280}
                height={832}
                className="w-full rounded-[2rem] object-cover shadow-lg"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rotate-[-2deg] rounded-lg bg-background/92 px-4 py-2 shadow-md backdrop-blur-sm">
                <p className="font-hand text-lg font-bold tracking-normal text-primary">
                  DOVE VUOI ANDARE?
                </p>
              </div>

            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. COME FUNZIONA */}
      <section id="come-funziona" className="scroll-mt-20 bg-card py-14">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="text-2xl leading-tight sm:text-[2rem]">Come funziona</h2>
          </Reveal>
          <div className="mt-8 grid gap-x-8 gap-y-1 md:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="group flex items-start gap-4 border-t border-border py-5">
                  <span
                    className={`relative flex h-14 w-14 shrink-0 rotate-[-4deg] items-center justify-center rounded-[1.2rem] ring-2 transition-all duration-300 group-hover:rotate-0 group-hover:-translate-y-1 ${s.chip}`}
                  >
                    <s.icon
                      size={24}
                      strokeWidth={1.9}
                      className={`transition-transform duration-300 group-hover:scale-110 ${s.glyph}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute -top-1 -right-1 h-3 w-3 rounded-full ring-2 ring-card ${s.dot}`}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <span className="font-display text-[12px] font-bold tracking-[0.2em] text-star-ink">{s.n}</span>
                    <p className="mt-1 text-lg leading-snug text-foreground">{s.t}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 GARANZIE — servizi previsti a progetto avviato, mostrati in dissolvenza */}
      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-5 pt-2 pb-14">
          <div className="rounded-[1.75rem] border border-border/70 bg-card px-6 py-8 shadow-sm">
            <p className="text-center text-[11px] italic text-note sm:text-xs">
              Questi servizi saranno garantiti solamente a progetto avviato
            </p>
            <div className="mt-6 opacity-90 grayscale-[0.15]">
              <div className="grid grid-cols-1 gap-y-7 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-y-0">
                {serviziGaranzie.map((s, i) => (
                  <div
                    key={s.title}
                    className={
                      "flex flex-col items-center text-center " +
                      (i > 0 ? "lg:border-l lg:border-rule lg:pl-4" : "")
                    }
                  >
                    <img src={s.src} alt={s.title} className="h-14 w-auto sm:h-16" />
                    <h3 className="mt-3 text-[13px] font-bold leading-snug text-ink sm:text-sm">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 max-w-[13rem] text-xs leading-snug text-ink/75 sm:text-[13px]">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NON È */}
      <section id="non-e" className="scroll-mt-20 bg-sand py-14 text-ink">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="max-w-2xl text-2xl leading-tight sm:text-[2rem]">
              Sleeping Doors non è quello che pensi.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {notIs.map((n, i) => (
              <Reveal key={n.t} delay={i * 110}>
                <div className="h-full rounded-[1.5rem] bg-card p-5 shadow-sm">
                  <span className="inline-block h-1 w-9 rounded-full bg-star" />
                  <h3 className="mt-4 text-lg tracking-wide text-primary uppercase">{n.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">{n.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalInvitation copy={FINAL_CTA} />

      <footer className="border-t border-border py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center">
          <Logo compact />
          <p className="max-w-md text-sm text-foreground">
            Il viaggio è personale. La camera può essere condivisa. Progetto in fase di validazione.
          </p>
          <div className="flex flex-wrap justify-center gap-4"><Link to="/cookie-policy" className="text-sm text-primary underline underline-offset-4">Cookie e privacy</Link><button type="button" onClick={openCookieSettings} className="text-sm text-primary underline underline-offset-4">Preferenze cookie</button></div>
        </div>
      </footer>
    </div>
  );
}
