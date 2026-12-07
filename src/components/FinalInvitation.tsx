import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Send, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import travelObjects from "@/assets/footer-travel-objects.png";
import cappadocia from "@/assets/footer-cappadocia.jpg";
import montagna from "@/assets/footer-montagna.jpg";
import mare from "@/assets/footer-mare.jpg";

const instantPhotos = [
  { src: cappadocia, alt: "Mongolfiere sopra la Cappadocia all'alba", placement: "instant-photo-first" },
  { src: montagna, alt: "Sentiero fra prati verdi e montagne delle Dolomiti", placement: "instant-photo-second" },
  { src: mare, alt: "Una caletta con mare turchese in Sardegna", placement: "instant-photo-third" },
];

type InvitationCopy = {
  titleLines: string[];
  textLines: string[];
  button: string;
  note: string;
};

export function FinalInvitation({ copy }: { copy: InvitationCopy }) {
  return (
    <section className="final-invitation border-t-2 border-card bg-sand-warm py-12 sm:py-16" aria-labelledby="cta-finale-title">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="cta-finale-title" className="text-center font-hand text-[1.3rem] leading-snug font-normal text-ink sm:text-2xl">
          {copy.titleLines.join(" ")}
        </h2>
        <span className="mx-auto mt-2 block h-1 w-40 rounded-full bg-star" aria-hidden="true" />
        <div className="invitation-layout mt-10">
          <div className="invitation-objects relative">
            <div className="invitation-flight text-ink/60" aria-hidden="true">
              <svg viewBox="0 0 96 160" className="invitation-flight-path" fill="none">
                <path d="M 12 148 C 62 140, 74 108, 38 100 C 4 92, 8 126, 35 116 C 64 104, 40 63, 72 23" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" strokeLinecap="round" />
              </svg>
              <Send className="invitation-plane" strokeWidth={1.2} />
            </div>
            <img src={travelObjects} alt="Valigia verde menta con cappello di paglia e macchina fotografica" width={1024} height={1024} loading="lazy" className="block h-full w-full object-contain" />
          </div>
          <div className="invitation-copy flex flex-col items-center text-center">
            <p className="text-[13px] leading-relaxed text-foreground sm:text-sm">
              {copy.textLines.map((line) => <span key={line} className="block">{line}</span>)}
            </p>
            <Button asChild className="mt-6 h-12 w-full max-w-72 gap-6 rounded-full bg-star text-base font-semibold text-ink uppercase shadow-lg shadow-star/30 hover:bg-star/90">
              <Link to="/quiz">{copy.button}<ArrowRight aria-hidden="true" /></Link>
            </Button>
            <p className="mt-4 flex items-center gap-1.5 text-[13px] text-foreground">
              <Timer size={16} className="text-star-ink" aria-hidden="true" />{copy.note}
            </p>
          </div>
          <div className="instant-photos" aria-label="Tre foto istantanee di viaggio">
            {instantPhotos.map((photo) => (
              <figure key={photo.src} className={`instant-photo ${photo.placement}`}>
                <span className="instant-tape" aria-hidden="true" />
                <img src={photo.src} alt={photo.alt} width={768} height={1024} loading="lazy" />
              </figure>
            ))}
            <Heart className="instant-heart text-coral" aria-hidden="true" strokeWidth={1.3} />
          </div>
        </div>
      </div>
    </section>
  );
}