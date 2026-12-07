import logoTransparent from "@/assets/sleeping-doors-logo-transparent.png.asset.json";

type Props = { className?: string; compact?: boolean };

export function Logo({ className = "", compact = false }: Props) {
  return (
    <img
      src={logoTransparent.url}
      alt="Sleeping Doors"
      className={`w-auto ${compact ? "h-10 sm:h-11" : "h-12 sm:h-14"} ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}
