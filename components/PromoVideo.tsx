"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { assets } from "@/lib/assets";
import { motionInView } from "@/lib/motion";

/**
 * A 34-second, silent tour of the app. It plays on a loop while on screen.
 * With "reduce motion" on, it waits for the play button instead.
 */
export default function PromoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    if (query.matches) return;

    // Play only while visible, to save battery and data off screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-12 sm:py-16" aria-labelledby="promo-video-title">
      <div className="section-shell">
        <motion.div {...motionInView.header} className="mb-8 text-center sm:mb-10">
          <h2
            id="promo-video-title"
            className="text-3xl font-black tracking-tight text-white sm:text-4xl"
          >
            See it <span className="text-gradient-neon">in action</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-400">
            Logging a set, the 1RM chart, templates, AI Coach and Scan AI, in 30
            seconds.
          </p>
        </motion.div>
        <motion.div
          {...motionInView.panel}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-carbon-50 shadow-glass sm:rounded-3xl"
        >
          <video
            ref={ref}
            className="block aspect-video w-full"
            src={assets.video.promo}
            poster={assets.video.promoPoster}
            muted
            loop
            playsInline
            preload="metadata"
            controls={reduceMotion}
            aria-label="SynapLift app tour: logging a set, the 1RM chart, templates, AI Coach, Scan AI and the five themes"
          />
        </motion.div>
      </div>
    </section>
  );
}
