import { cn } from "@/lib/utils";

const GLOW_VARIANTS = {
  indigo: "shadow-[0_4px_30px_rgba(79,70,229,0.06),0_0_20px_rgba(79,70,229,0.04)]",
  cyan: "shadow-[0_4px_24px_rgba(6,182,212,0.05),0_0_20px_rgba(6,182,212,0.04)]",
  violet: "shadow-[0_0_28px_rgba(139,92,246,0.07),0_4px_20px_rgba(0,0,0,0.22)]",
  mixed: "shadow-[0_0_30px_rgba(79,70,229,0.06),0_4px_24px_rgba(6,182,212,0.05)]",
};

export function PremiumPanel({
  children,
  className,
  glow = "indigo",
  innerClassName,
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl",
        "border border-zinc-800/40 bg-zinc-950/50 backdrop-blur-md",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
        "before:bg-gradient-to-r before:from-transparent before:via-zinc-600/30 before:to-transparent",
        GLOW_VARIANTS[glow] ?? GLOW_VARIANTS.indigo,
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-950/40 via-zinc-950/80 to-zinc-950"
      />
      <div className={cn("relative z-10", innerClassName)}>{children}</div>
    </div>
  );
}
