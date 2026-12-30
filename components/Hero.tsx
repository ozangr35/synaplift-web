"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import PhoneMockup from "@/components/PhoneMockup";
import { StoreBadgeRow } from "@/components/StoreBadge";
import { assets } from "@/lib/assets";
import { heroFadeUp } from "@/lib/motion";
import { launchMailto } from "@/lib/site";

const fadeUp = heroFadeUp;

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 lg:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[min(520px,80vw)] w-[min(720px,120vw)] -translate-x-1/2 rounded-full bg-neon-blue/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-16 h-64 w-64 rounded-full bg-neon-green/8 blur-[90px] sm:right-0 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-fade bg-grid opacity-40"
      />

      <div className="section-shell relative">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div className="flex min-w-0 flex-col items-center text-center md:items-start md:text-left">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-blue/25 bg-neon-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-neon-blue sm:mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              A coach that knows your lifts
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="w-full text-[clamp(1.875rem,5.5vw,3.25rem)] font-black leading-[1.08] tracking-tight text-white"
            >
              Strength Without the Spreadsheet.{" "}
              <span className="text-gradient-neon">Insight Without Guesswork.</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:mt-6 sm:text-lg"
            >
              SynapLift logs your sets, tracks PRs and volume, and coaches you from
              your real training history.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              id="download"
              className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 md:items-start"
            >
              <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  href="/product"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-blue to-neon-green px-6 text-sm font-bold text-carbon shadow-neon transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue"
                >
                  See how it works
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue"
                >
                  View pricing
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-2 text-sm text-gray-400 md:justify-start">
                <StoreBadgeRow className="font-semibold text-gray-300" />
                <span aria-hidden className="text-gray-600">·</span>
                <Link
                  href="/faq#launch"
                  className="font-semibold text-neon-blue hover:underline"
                >
                  When will it launch?
                </Link>
              </div>
              <p className="text-sm text-gray-400">
                Want to know when it&apos;s live?{" "}
                <a
                  href={launchMailto}
                  className="font-semibold text-neon-blue hover:underline"
                >
                  Email us
                </a>
              </p>
            </motion.div>

            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-5 text-xs text-gray-500 sm:mt-6"
            >
              Free to start · Pro: AI Coach and Scan AI, fair-use limits apply
            </motion.p>
          </div>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto flex w-full min-w-0 justify-center"
          >
            <div className="relative w-full max-w-[240px] sm:max-w-[260px] md:max-w-[250px] lg:max-w-[290px]">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-b from-neon-blue/20 via-transparent to-neon-green/15 blur-2xl"
              />
              <PhoneMockup
                src={assets.screenshots.heroHome}
                alt="SynapLift home screen showing weekly summary and AI Coach"
                size="lg"
                priority
                className="relative z-10 w-full max-w-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
