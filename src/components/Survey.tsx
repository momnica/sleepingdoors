import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { surveyAcknowledgementSchema } from "@/lib/survey-acknowledgement";
import {
  MAX_OTHER_CHARS,
  OTHER_OPTION,
  buildSurveyPayload,
  clampOtherText,
  isOtherAnswer,
} from "@/lib/survey-other";
import { supabase } from "@/integrations/supabase/client";

type Question = {
  id: string;
  text: string;
  hint?: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "viaggi_solo",
    text: "Quanto spesso viaggi da solo o sola?",
    options: ["Quasi sempre", "Qualche volta all'anno", "Raramente", "Mai finora"],
  },
  {
    id: "supplemento",
    text: "Ti è mai capitato di rinunciare ad una camera d'hotel perché troppo costosa per una sola persona?",
    options: ["Sì, spesso", "Qualche volta", "No, mai"],
  },
  {
    id: "disponibilita",
    text: "Condivideresti una camera doppia o tripla con altri viaggiatori per risparmiare sul soggiorno?",
    options: ["Sì, volentieri", "Sì, ma solo a determinate condizioni", "Ci penserei", "No"],
  },
  {
    id: "condizioni",
    text: "Quale condizione sarebbe più importante per convincerti a condividere la camera?",
    hint: "Scegli una sola risposta.",
    options: ["Letti separati", "Conoscere in anticipo le persone con cui condividerei la camera", "Avere profili verificati", "Sapere che è previsto un sistema di assistenza in caso di problemi", "Altro"],
  },
  {
    id: "compagnia",
    text: "Con chi condivideresti più facilmente una camera?",
    options: [
      "Persone dello stesso genere",
      "Persone di qualsiasi genere",
      "Persone con una fascia d'età simile alla mia",
      "Preferisco decidere caso per caso",
      "Non ho preferenze",
    ],
  },
  {
    id: "risparmio",
    text: "Quale risparmio sul costo della camera ti convincerebbe a provarlo?",
    options: ["Almeno il 30%", "Almeno il 40%", "Almeno il 50%", "Oltre il 60%"],
  },
  {
    id: "durata",
    text: "Per quali soggiorni utilizzeresti Sleeping Doors?",
    options: ["1-2 notti", "3-5 notti", "Una settimana o più", "Qualsiasi durata"],
  },
  {
    id: "motivo",
    text: "Per che tipo di viaggio lo utilizzeresti?",
    options: ["Vacanza", "Lavoro o trasferta", "Eventi e concerti", "Studio o sport", "Qualsiasi occasione"],
  },
  {
    id: "prova",
    text: "Se Sleeping Doors fosse disponibile oggi, quanto saresti propenso/a a provarlo?",
    options: ["Lo proverei sicuramente", "Lo proverei, dopo aver capito bene come funziona", "Probabilmente non lo proverei", "Non lo utilizzerei"],
  },
  {
    id: "dubbio",
    text: "Qual è il tuo principale dubbio riguardo alla condivisione della camera con altri viaggiatori?",
    options: ["La sicurezza personale", "La privacy e la gestione degli spazi", "L'affidabilità delle persone", "L'organizzazione del soggiorno (arrivi, partenze, imprevisti)", "Non ho dubbi particolari", "Altro"],
  },
];

export function Survey() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [otherTexts, setOtherTexts] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [started, setStarted] = useState(false);
  const [acknowledgementError, setAcknowledgementError] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function save(final: Record<string, string>) {
    setSaveState("saving");
    const { error } = await supabase.from("survey_responses").insert({ answers: final });
    setSaveState(error ? "error" : "saved");
  }

  const total = questions.length;
  const q = questions[step];
  if (!q) return null;

  const otherSelected = isOtherAnswer(answers[q.id]);
  const otherText = otherTexts[q.id] ?? "";
  const isLast = step + 1 >= total;

  function choose(option: string) {
    if (!started || !surveyAcknowledgementSchema.safeParse(acknowledged).success || !q?.options.includes(option)) return;
    const next = { ...answers, [q.id]: option };
    setAnswers(next);
    if (option === OTHER_OPTION) {
      const otherId = q.id;
      setOtherTexts((prev) => (otherId in prev ? prev : { ...prev, [otherId]: "" }));
      return;
    }
    const nextOtherTexts = { ...otherTexts };
    delete nextOtherTexts[q.id];
    setOtherTexts(nextOtherTexts);
    if (isLast) {
      setDone(true);
      void save(buildSurveyPayload(next, nextOtherTexts));
    } else {
      setStep(step + 1);
    }
  }

  function continueFromOther() {
    if (!q) return;
    const nextOtherTexts = { ...otherTexts };
    const trimmed = clampOtherText(otherText).trim();
    if (trimmed) nextOtherTexts[q.id] = trimmed;
    else delete nextOtherTexts[q.id];
    setOtherTexts(nextOtherTexts);
    if (isLast) {
      setDone(true);
      void save(buildSurveyPayload(answers, nextOtherTexts));
    } else {
      setStep(step + 1);
    }
  }

  if (!started) {
    return (
      <form
        className="rounded-lg border border-header-line bg-card p-6 sm:p-10"
        onSubmit={(event) => {
          event.preventDefault();
          const result = surveyAcknowledgementSchema.safeParse(acknowledged);
          if (!result.success) {
            setAcknowledgementError(result.error.issues[0]?.message ?? "Conferma di aver letto lo scopo del questionario.");
            return;
          }
          setAcknowledgementError("");
          setStarted(true);
        }}
      >
        <h2 className="text-2xl text-ink">Prima di iniziare</h2>
        <p className="mt-4 leading-relaxed">Il sondaggio nasce per capire l’interesse verso la condivisione della camera e del costo tra viaggiatori indipendenti, mantenendo ciascuno il proprio viaggio. Partecipare è facoltativo: non è una prenotazione né un’iscrizione e non comporta alcun impegno.</p>
        <p className="mt-3 text-sm leading-relaxed">Le risposte vengono salvate in forma anonima, solo quando completi tutte le domande, e servono esclusivamente a valutare se il progetto è realizzabile. Non chiediamo nome né email e non inviamo comunicazioni promozionali.</p>
        <div className="mt-6 flex items-start gap-3">
          <Checkbox
            id="survey-purpose"
            className="mt-1"
            checked={acknowledged}
            aria-invalid={!!acknowledgementError}
            aria-describedby={acknowledgementError ? "survey-purpose-error" : undefined}
            onCheckedChange={(value) => {
              setAcknowledged(value === true);
              setAcknowledgementError("");
            }}
          />
          <label htmlFor="survey-purpose" className="cursor-pointer text-sm leading-relaxed">Ho letto e compreso le finalità del questionario e desidero partecipare.</label>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-note">Questa conferma non è un consenso al marketing o al tracciamento. Leggi l’<Link to="/cookie-policy" className="text-primary underline underline-offset-4">informativa cookie e privacy</Link>.</p>
        {acknowledgementError && <p id="survey-purpose-error" role="alert" className="mt-3 text-sm text-destructive">{acknowledgementError}</p>}
        <Button type="submit" className="mt-6 bg-star text-ink hover:bg-star/90">Inizia il questionario</Button>
      </form>
    );
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-card p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <svg width="26" height="26" viewBox="0 0 24 24" className="text-primary" aria-hidden="true">
            <path
              d="M4 12.5l5 5L20 6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h3 className="mt-6 text-3xl">Grazie davvero.</h3>
        <p className="mx-auto mt-3 max-w-md text-foreground">
          {saveState === "error"
            ? "Non siamo riusciti a salvare le tue risposte. Riprova tra poco."
            : saveState === "saved"
              ? "Le tue risposte anonime sono state salvate. Ci aiuteranno a capire se Sleeping Doors può partire."
              : "Stiamo salvando le tue risposte…"}
        </p>
        {saveState === "error" && (
          <Button type="button" className="mt-4 bg-star text-ink hover:bg-star/90" onClick={() => void save(buildSurveyPayload(answers, otherTexts))}>Riprova a inviare</Button>
        )}
        <button
          onClick={() => {
            setAnswers({});
            setOtherTexts({});
            setStep(0);
            setDone(false);
            setStarted(false);
            setAcknowledged(false);
            setSaveState("idle");
          }}
          className="mt-8 font-hand text-base font-bold text-primary underline underline-offset-4"
        >
          Rispondi di nuovo
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-card p-6 shadow-sm sm:p-10">
      <div className="flex items-center justify-between text-xs font-medium tracking-wide text-foreground uppercase">
        <span>
          Domanda {step + 1} di {total}
        </span>
        <span>circa 1 minuto</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-sand-deep">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>

      <h3 className="mt-7 text-2xl leading-snug">{q.text}</h3>
      {q.hint && <p className="mt-2 text-sm text-primary">{q.hint}</p>}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {q.options.map((option) => (
          <button
            key={option}
            onClick={() => choose(option)}
            className="rounded-2xl border border-border bg-background px-5 py-4 text-left text-[15px] font-medium text-foreground transition-colors hover:border-primary hover:bg-secondary"
          >
            {option}
          </button>
        ))}
      </div>

      {otherSelected && (
        <div className="mt-5 rounded-2xl border border-border bg-secondary/40 p-4 sm:p-5">
          <label htmlFor="survey-other-text" className="block text-sm font-semibold text-ink">
            Raccontaci di più
          </label>
          <p className="mt-1 text-xs text-note">Facoltativo, fino a {MAX_OTHER_CHARS} caratteri.</p>
          <Textarea
            id="survey-other-text"
            className="mt-3 min-h-[96px] resize-none border-border bg-background text-[15px]"
            value={otherText}
            maxLength={MAX_OTHER_CHARS}
            placeholder="Scrivi qui la tua risposta…"
            onChange={(event) =>
              setOtherTexts((prev) => ({ ...prev, [q.id]: clampOtherText(event.target.value) }))
            }
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="text-xs text-note">{otherText.length}/{MAX_OTHER_CHARS}</span>
            <Button type="button" className="bg-star text-ink hover:bg-star/90" onClick={continueFromOther}>
              {isLast ? "Invia le risposte" : "Continua"}
            </Button>
          </div>
        </div>
      )}

      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="mt-6 font-hand text-base font-bold text-primary underline underline-offset-4"
        >
          Torna indietro
        </button>
      )}
      <p className="mt-6 text-xs text-foreground">
        Nessun account, nessuna email. Le risposte anonime vengono salvate solo alla fine.
      </p>
      {Object.keys(answers).length > 0 && (
        <span className="sr-only">{Object.keys(answers).length} risposte registrate</span>
      )}
    </div>
  );
}
