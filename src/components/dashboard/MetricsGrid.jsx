"use client";

import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Phone, Users, TrendingUp, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const METRICS = [
  {
    label: "Active Calls",
    value: 3,
    display: "3",
    change: "+2 today",
    icon: Phone,
    sparkline: [1, 2, 2, 3, 2, 4, 3],
    format: "integer",
  },
  {
    label: "Qualified Leads",
    value: 47,
    display: "47",
    change: "+12 this week",
    icon: Users,
    sparkline: [28, 32, 35, 38, 41, 44, 47],
    format: "integer",
  },
  {
    label: "Conversion Rate",
    value: 34.2,
    display: "34.2%",
    change: "+4.1% vs last week",
    icon: TrendingUp,
    sparkline: [26, 28, 29, 31, 32, 33, 34.2],
    format: "percent",
  },
  {
    label: "Avg. Handle Time",
    value: 272,
    display: "4:32",
    change: "-18s improvement",
    icon: Clock,
    sparkline: [310, 298, 290, 285, 280, 276, 272],
    format: "time",
  },
];

const CARD_SPRING = { type: "spring", stiffness: 140, damping: 22 };
const VALUE_SPRING = { stiffness: 90, damping: 24 };

function Sparkline({ data, className }) {
  const width = 140;
  const height = 40;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 6) - 3;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    >
      <polyline
        points={points}
        fill="none"
        stroke="rgb(100 116 139)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />
    </svg>
  );
}

function AnimatedValue({ metric, index }) {
  const spring = useSpring(0, VALUE_SPRING);

  useEffect(() => {
    const timeout = setTimeout(() => spring.set(metric.value), 120 + index * 90);
    return () => clearTimeout(timeout);
  }, [metric.value, index, spring]);

  const integerDisplay = useTransform(spring, (v) => String(Math.round(v)));
  const percentDisplay = useTransform(spring, (v) => `${v.toFixed(1)}%`);

  const content =
    metric.format === "integer" ? (
      <motion.span>{integerDisplay}</motion.span>
    ) : metric.format === "percent" ? (
      <motion.span>{percentDisplay}</motion.span>
    ) : (
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...CARD_SPRING, delay: 0.12 + index * 0.09 }}
      >
        {metric.display}
      </motion.span>
    );

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ ...CARD_SPRING, delay: 0.08 + index * 0.09 }}
      className="text-2xl font-semibold tracking-tight text-white"
    >
      {content}
    </motion.div>
  );
}

function MetricCard({ metric, index }) {
  const Icon = metric.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...CARD_SPRING, delay: index * 0.08 }}
      whileHover={{ y: -2 }}
      className={cn(
        "group relative overflow-hidden rounded-lg",
        "border border-zinc-800/50 bg-zinc-900/40 backdrop-blur-md",
        "shadow-[0_1px_2px_rgba(0,0,0,0.24)]",
        "transition-[border-color,box-shadow] duration-200",
        "hover:border-zinc-600/50 hover:shadow-[0_4px_12px_rgba(0,0,0,0.18)]"
      )}
    >
      <Sparkline data={metric.sparkline} className="opacity-60" />

      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between pb-3">
          <p className="text-xs font-medium tracking-wide text-zinc-500">
            {metric.label}
          </p>
          <Icon
            className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-zinc-400"
            strokeWidth={1.75}
          />
        </div>

        <AnimatedValue metric={metric} index={index} />
        <p className="mt-1.5 text-[11px] text-zinc-500">{metric.change}</p>
      </div>
    </motion.article>
  );
}

export function MetricsGrid() {
  return (
    <section aria-label="Key performance indicators">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>
    </section>
  );
}
