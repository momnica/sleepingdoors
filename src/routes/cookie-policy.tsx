import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: "Cookie e privacy — Sleeping Doors" },
      { name: "description", content: "Informazioni sui cookie, sulle statistiche delle visite e sul questionario di Sleeping Doors." },
      { property: "og:title", content: "Cookie e privacy — Sleeping Doors" },
      { property: "og:description", content: "Come Sleeping Doors gestisce le visite al sito e le risposte al questionario." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiePolicy,
});

function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-header-line">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link to="/" aria-label="Sleeping Doors — home"><Logo compact /></Link>
          <Button asChild variant="link"><Link to="/">Torna alla home</Link></Button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12 text-foreground">
        <h1 className="text-3xl text-ink sm:text-4xl">Cookie e privacy</h1>
        <p className="mt-3 text-sm text-note">Ultimo aggiornamento: 16 novembre 2026</p>
        <div className="mt-8 space-y-8 leading-relaxed">
          <section>
            <h2 className="text-xl text-ink">Il sito e il questionario</h2>
            <p className="mt-3">Sleeping Doors è un progetto in fase di validazione, pensato per viaggiatori indipendenti che condividono solo la camera e il costo. Il questionario presenta domande sull’interesse per questa idea e sulle preferenze di viaggio. Partecipare è facoltativo e non comporta prenotazioni, pagamenti, iscrizioni o impegni.</p>
            <p className="mt-3">Quando completi il questionario, le risposte vengono salvate in forma anonima, insieme alla data di invio, e usate solo per valutare l’interesse verso il progetto. Se interrompi prima della fine non viene salvato nulla. Non chiediamo nome, email o recapiti e non possiamo ricontattarti. La casella iniziale conferma soltanto che hai letto queste finalità: non autorizza marketing né tracciamento.</p>
          </section>
          <section>
            <h2 className="text-xl text-ink">Cookie e memoria del browser</h2>
            <p className="mt-3">I cookie sono piccoli file che un sito può salvare nel browser. La landing e il questionario attuali non impostano cookie propri, né salvano le risposte o la conferma iniziale nella memoria persistente del browser. Non sono presenti account, pagamenti, pubblicità, strumenti di remarketing o contenuti incorporati di altri siti.</p>
          </section>
          <section>
            <h2 className="text-xl text-ink">Statistiche delle visite</h2>
            <p className="mt-3">Il sito pubblicato utilizza le statistiche di Lovable, senza cookie: non salvano nulla sul dispositivo, non conservano gli indirizzi IP e non identificano i visitatori. Ogni visita è conteggiata separatamente, senza riconoscere chi ritorna.</p>
            <p className="mt-3">Sono registrati le pagine visitate, la provenienza delle visite, il paese, il browser, il sistema operativo e il tipo di dispositivo, il tempo di permanenza, la velocità di caricamento e gli errori. È attiva anche la misurazione dei clic su pulsanti e collegamenti. Il sito non invia eventi personalizzati del questionario né le risposte selezionate.</p>
            <p className="mt-3">Al momento non è presente un banner che trasmette scelte di consenso: i clic sono misurati per tutti i visitatori, salvo quando il browser invia il segnale Global Privacy Control, che li blocca. Le visite, il tempo sulle pagine, la velocità e gli errori sono conteggiati per ogni visitatore, senza cookie e senza identificare nessuno. La casella del questionario non modifica questa misurazione.</p>
            <p className="mt-3">I dati dettagliati sono conservati per 90 giorni e i riepiloghi giornalieri per un anno. Lovable raccoglie questi dati per noi. La <a className="text-primary underline underline-offset-4" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">privacy policy di Lovable</a> spiega come li gestisce.</p>
          </section>
          <section>
            <h2 className="text-xl text-ink">Caratteri e segnalazioni di errore</h2>
            <p className="mt-3">I caratteri Google Sans Flex e Kalam vengono caricati da Google Fonts. Per fornire i file, il browser contatta Google, che riceve l’indirizzo IP e informazioni tecniche della richiesta, come il browser e il sito di provenienza. Google Fonts non imposta cookie per questa funzione. Ulteriori informazioni sono disponibili nella <a className="text-primary underline underline-offset-4" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy di Google</a>.</p>
            <p className="mt-3">Gli errori tecnici della pagina possono essere segnalati a Lovable per individuare problemi di funzionamento. Il sito non include intenzionalmente risposte del questionario o recapiti in queste segnalazioni.</p>
          </section>
          <section>
            <h2 className="text-xl text-ink">Le tue scelte</h2>
            <p className="mt-3">Puoi non iniziare il questionario o interromperlo in qualsiasi momento. Per eliminare le risposte temporanee basta ricaricare o lasciare la pagina. Puoi gestire i cookie dalle impostazioni del browser e, se disponibile, attivare Global Privacy Control per bloccare la misurazione dei clic.</p>
          </section>
        </div>
        <div className="mt-10 border-t border-header-line pt-6">
          <Button asChild variant="outline"><Link to="/quiz">Vai al questionario</Link></Button>
        </div>
      </main>
    </div>
  );
}