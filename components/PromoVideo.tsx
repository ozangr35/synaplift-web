"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { assets } from "@/lib/assets";
import { motionInView } from "@/lib/motion";

const label =
  "SynapLift app tour: logging a set, the 3D form guide, the 1RM chart, AI Coach, Scan AI, templates and the five themes";

/**
 * Plays muted on a loop while on screen and pauses off screen. Nothing loads
 * until it scrolls into view, so the copy hidden by CSS (wide or tall) costs
 * no data. With "reduce motion" on, it waits for the play button instead.
 */
function TourVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    if (query.matches) return;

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
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={reduceMotion}
      aria-label={label}
    />
  );
}

export default function PromoVideo() {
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
          className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-white/10 bg-carbon-50 shadow-glass sm:max-w-5xl sm:rounded-3xl"
        >
          {/* Phones get the 4:5 cut, where the words stay readable. */}
          <TourVideo
            src={assets.video.promoPortrait}
            poster={assets.video.promoPortraitPoster}
            className="block aspect-[4/5] w-full sm:hidden"
          />
          <TourVideo
            src={assets.video.promo}
            poster={assets.video.promoPoster}
            className="hidden aspect-video w-full sm:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
