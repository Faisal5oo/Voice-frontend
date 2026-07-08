"use client";

import { useEffect, useId } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Phone, Users, TrendingUp, Clock } from "lucide-react";
import { PremiumPanel } from "@/components/ui/PremiumPanel";

const METRICS = [
  {
    label: "Active Calls",
    value: 3,
    display: "3",
    change: "+2 today",
    icon: Phone,
    sparkline: [1, 2, 2, 3, 2, 4, 3],
    format: "integer",
    glow: "indigo",
  },
  {
    label: "Qualified Leads",
    value: 47,
    display: "47",
    change: "+12 this week",
    icon: Users,
    sparkline: [28, 32, 35, 38, 41, 44, 47],
    format: "integer",
    glow: "cyan",
  },
  {
    label: "Conversion Rate",
    value: 34.2,
    display: "34.2%",
    change: "+4.1% vs last week",
    icon: TrendingUp,
    sparkline: [26, 28, 29, 31, 32, 33, 34.2],
    format: "percent",
    glow: "violet",
  },
  {
    label: "Avg. Handle Time",
    value: 272,
    display: "4:32",
    change: "-18s improvement",
    icon: Clock,
    sparkline: [310, 298, 290, 285, 280, 276, 272],
    format: "time",
    glow: "mixed",
  },
];

const CARD_SPRING = { type: "spring", stiffness: 140, damping: 22 };
const VALUE_SPRING = { stiffness: 90, damping: 24 };

function buildSmoothPath(data, width, height) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * width,
    y: height - ((value - min) / range) * (height - 10) - 5,
  }));

  let path = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    path += ` C ${cpx},${prev.y} ${cpx},${curr.y} ${curr.x},${curr.y}`;
  }
  return path;
}

function Sparkline({ data, gradientId }) {
  const width = 160;
  const height = 48;
  const path = buildSmoothPath(data, width, height);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full opacity-90"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id={`${gradientId}-fill`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L ${width},${height} L 0,${height} Z`}
        fill={`url(#${gradientId}-fill)`}
      />
      <path
        d={path}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="drop-shadow(0 0 4px rgba(34, 211, 238, 0.35))"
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
      className="text-[1.75rem] font-semibold tracking-tight text-white [text-shadow:0_0_24px_rgba(255,255,255,0.08)]"
    >
      {content}
    </motion.div>
  );
}

function MetricCard({ metric, index }) {
  const Icon = metric.icon;
  const gradientId = useId().replace(/:/g, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...CARD_SPRING, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group rounded-xl"
    >
      <PremiumPanel
        glow={metric.glow}
        className="transition-[border-color,box-shadow] duration-200 group-hover:border-indigo-500/40 group-hover:shadow-[0_4px_30px_rgba(79,70,229,0.1)]"
        innerClassName="relative overflow-hidden p-4"
      >
        <Sparkline data={metric.sparkline} gradientId={gradientId} />

        <div className="relative z-10">
          <div className="flex items-center justify-between pb-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              {metric.label}
            </p>
            <Icon
              className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-indigo-400/70"
              strokeWidth={1.75}
            />
          </div>

          <AnimatedValue metric={metric} index={index} />
          <p className="mt-1.5 text-[11px] text-zinc-500">{metric.change}</p>
        </div>
      </PremiumPanel>
    </motion.div>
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
