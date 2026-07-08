import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-1 focus:ring-ring",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow",
        outline: "border-[#27272a] text-foreground",
        success:
          "border-emerald-900/50 bg-emerald-950/50 text-emerald-400",
        warning:
          "border-amber-900/50 bg-amber-950/50 text-amber-400",
        muted:
          "border-[#27272a] bg-[#09090b] text-muted-foreground",
        live:
          "border-emerald-900/60 bg-emerald-950/40 text-emerald-400 animate-pulse-glow",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
