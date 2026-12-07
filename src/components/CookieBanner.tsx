import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    needsAnswer(["analytics"]).then((n) => n && setOpen(true));
    const openSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, openSettings);
    const off = onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, openSettings);
      off();
    };
  }, []);

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open, settings]);

  if (!open) return null;
  const close = () => { setOpen(false); setSettings(false); };
  const all = (choice: "granted" | "denied") => { saveChoices({ analytics: choice }); close(); };
  const btn = "flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors";

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="region"
      aria-label="Preferenze cookie"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-2xl border border-primary-foreground/25 bg-ink p-5 text-primary-foreground shadow-lg outline-none sm:left-auto sm:right-5 sm:bottom-5 sm:mx-0"
    >
      <p className="text-base font-bold text-primary-foreground">Cookie e privacy</p>
      {!settings ? (
        <>
          <p className="mt-2 text-sm leading-relaxed">
            Contiamo le visite senza identificarti. Se accetti, misuriamo anche i clic e le altre azioni sul sito.{" "}
            <Link to="/cookie-policy" className="text-primary-foreground underline underline-offset-4">Leggi l’informativa</Link>.
          </p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => all("denied")} className={`${btn} border border-primary-foreground/45 text-primary-foreground hover:bg-primary-foreground/10`}>Rifiuta tutto</button>
            <button onClick={() => all("granted")} className={`${btn} border border-primary-foreground bg-primary-foreground text-ink hover:bg-primary-foreground/90`}>Accetta tutto</button>
          </div>
          <button onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); }} className="mt-3 w-full text-center text-sm text-primary-foreground underline underline-offset-4">
            Preferenze cookie
          </button>
        </>
      ) : (
        <>
          {gpc && <p className="mt-2 text-xs italic text-primary-foreground/85">Il tuo browser invia un segnale di privacy (Global Privacy Control): la misurazione resta disattivata.</p>}
          <div className="mt-3 flex items-start justify-between gap-3 border-b border-primary-foreground/25 pb-3">
            <div><p className="text-sm font-semibold">Necessari</p><p className="text-xs text-primary-foreground/85">Servono al funzionamento del sito.</p></div>
            <span className="text-xs font-semibold text-primary-foreground">Sempre attivi</span>
          </div>
          <label className="mt-3 flex items-start justify-between gap-3">
            <span><span className="block text-sm font-semibold">Statistiche, fornite da Lovable</span><span className="block text-xs text-primary-foreground/85">Misurano clic e altre azioni per migliorare il sito.</span></span>
            <input type="checkbox" role="switch" className="mt-1 h-5 w-5 accent-primary" checked={!gpc && analytics} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} />
          </label>
          <button onClick={() => all(analytics && !gpc ? "granted" : "denied")} className={`${btn} mt-4 w-full bg-primary-foreground text-ink hover:bg-primary-foreground/90`}>Salva preferenze</button>
        </>
      )}
    </div>
  );
}
