import { openCookieSettings } from "@/components/CookieBanner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Survey } from "@/components/Survey";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Questionario Sleeping Doors — 60 secondi per aiutarci" },
      {
        name: "description",
        content:
          "Rispondi a poche domande rapide e aiutaci a costruire Sleeping Doors: condividere una camera d'hotel per viaggiare da soli spendendo meno.",
      },
      { property: "og:title", content: "Questionario Sleeping Doors — 60 secondi per aiutarci" },
      {
        property: "og:description",
        content: "Poche domande rapide sulla condivisione della camera quando viaggi da solo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Quiz,
});

function Quiz() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link to="/">
            <Logo compact />
          </Link>
          <Link to="/" className="font-hand text-base font-bold text-primary underline underline-offset-4">
            Torna alla home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Aiutaci a capire
          </p>
          <h1 className="mt-4 text-3xl sm:text-[2.6rem]">Lo useresti davvero?</h1>
          <p className="mx-auto mt-4 max-w-xl text-foreground">
            Sleeping Doors non è ancora attivo. Poche domande a risposta rapida: ci vorranno solo 60
            secondi.
          </p>
        </div>
        <div className="mt-10">
          <Survey />
        </div>
      </main>
      <footer className="border-t border-header-line px-5 py-6 text-center">
        <div className="flex flex-wrap justify-center gap-4"><Link to="/cookie-policy" className="text-sm text-primary underline underline-offset-4">Cookie e privacy</Link><button type="button" onClick={openCookieSettings} className="text-sm text-primary underline underline-offset-4">Preferenze cookie</button></div>
      </footer>
    </div>
  );
}
