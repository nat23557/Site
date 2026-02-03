import ramaLogo from "@/assets/rama-logo.jpg";
import { cn } from "@/app/components/ui/utils";

type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "h-12 w-12",
  md: "h-16 w-16",
  lg: "h-24 w-24",
};

const paddingClasses: Record<LogoSize, string> = {
  sm: "p-1",
  md: "p-1.5",
  lg: "p-2",
};

interface LogoMarkProps {
  size?: LogoSize;
  className?: string;
}

export function LogoMark({ size = "md", className }: LogoMarkProps) {
  return (
    <div className={cn("relative shrink-0", sizeClasses[size], className)}>
      <div className="absolute -inset-1 rounded-[28%] bg-[conic-gradient(from_210deg,var(--rama-teal),var(--rama-gold),var(--rama-teal))] opacity-80 blur-[1px]" />
      <div className="absolute inset-0 rounded-[28%] bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.9),transparent_55%)]" />
      <div
        className={cn(
          "relative h-full w-full rounded-[24%] bg-white/95 shadow-[0_10px_30px_rgba(4,22,35,0.25)] ring-1 ring-white/60",
          paddingClasses[size],
        )}
      >
        <div className="pointer-events-none absolute inset-1 rounded-[20%] ring-1 ring-[var(--rama-teal)]/30" />
        <img
          src={ramaLogo}
          alt="Rama Technologies logo"
          className="relative h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)]"
          decoding="async"
        />
      </div>
    </div>
  );
}
