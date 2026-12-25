"use client";

import { motion } from "framer-motion";
import {
  BellRing,
  Download,
  HeartPulse,
  Layers,
  ListChecks,
  Palette,
  PencilLine,
  Ruler,
} from "lucide-react";
import { motionInView } from "@/lib/motion";

const items = [
  {
    icon: Layers,
    title: "Supersets, RPE and notes",
    body: "Pair exercises into supersets and log RPE and a note on any set.",
  },
  {
    icon: ListChecks,
    title: "Starter programs",
    body: "Start from a ready-made plan, or build templates with your own exercises.",
  },
  {
    icon: BellRing,
    title: "Rest timer alerts",
    body: "The rest timer still alerts you when your phone is locked.",
  },
  {
    icon: PencilLine,
    title: "Edit past workouts",
    body: "Logged a set wrong? Fix any workout later. Unfinished ones are kept.",
  },
  {
    icon: HeartPulse,
    title: "Apple Health",
    body: "Finished workouts are saved to Apple Health as strength training.",
  },
  {
    icon: Ruler,
    title: "Body weight and measurements",
    body: "Track weigh-ins and tape measurements, in kg or lb.",
  },
  {
    icon: Download,
    title: "CSV export",
    body: "Export your full workout history as a CSV file whenever you like.",
  },
  {
    icon: Palette,
    title: "Five themes",
    body: "Carbon, Neon Pump, Blood & Sweat, Golden Era and Chalk & Iron.",
  },
] as const;

/** The smaller features, as a compact grid in the same card style. */
export default function MoreFeatures() {
  return (
    <section className="relative border-t border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div {...motionInView.header} className="mb-12 text-center sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon-green">
            And more
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Built for <span className="text-gradient-neon">how you train</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body }, index) => (
            <motion.div
              key={title}
              {...motionInView.card((index % 4) * 0.06)}
              className="rounded-2xl border border-white/8 bg-carbon-50 p-5 transition hover:border-neon-blue/30"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neon-blue/15 ring-1 ring-neon-blue/30">
                <Icon className="h-5 w-5 text-neon-blue" />
              </div>
              <h3 className="mt-4 text-base font-black tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
