type Props = { count: 1 | 2 | 3; className?: string };

/* Stesso stile delle icone dei servizi: solo tratto, 3.7, angoli arrotondati, un colore. */
const TONES = ["#7b4fbf", "#ec8a2c", "#2a9d97"];

function Buddy({ tone }: { tone: string }) {
  return (
    <svg
      width="26"
      height="36"
      viewBox="0 0 26 36"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      className="h-[30px] w-[22px] shrink-0 sm:h-9 sm:w-[22px]"
    >
      <circle cx="13" cy="8" r="6" stroke={tone} strokeWidth="3.7" />
      <path d="M4 33.5v-4a9 9 0 0 1 18 0v4" stroke={tone} strokeWidth="3.7" />
    </svg>
  );
}

export function TravelerBuddies({ count, className = "" }: Props) {
  return (
    <div className={`flex items-end justify-end gap-1.5 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Buddy key={i} tone={TONES[i]!} />
      ))}
    </div>
  );
}
