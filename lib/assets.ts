/**
 * Cache-busting versions. After replacing files in public/assets/screenshots,
 * bump SCREENSHOT_VERSION here and run `npm run og`. Nothing else to change.
 */
const SCREENSHOT_VERSION = "20261230b";
const VIDEO_VERSION = "20261224";

/** Public static asset paths (served from /public/assets). */
export const assets = {
  branding: {
    appIcon: "/assets/branding/synaplift-app-icon.png",
    wordmark: "/assets/branding/synaplift-logo-wordmark.png",
    icon1024: "/assets/branding/icon-1024.png",
    appIconSquare: "/assets/branding/app-icon-square.png",
  },
  /** Share card, made from feature-coach.png by `npm run og`. */
  ogImage: `/og.png?v=${SCREENSHOT_VERSION}`,
  screenshots: {
    heroHome: `/assets/screenshots/hero-home.png?v=${SCREENSHOT_VERSION}`,
    featureCoach: `/assets/screenshots/feature-coach.png?v=${SCREENSHOT_VERSION}`,
    featureScan: `/assets/screenshots/feature-scan.png?v=${SCREENSHOT_VERSION}`,
    featureProgress: `/assets/screenshots/feature-progress.png?v=${SCREENSHOT_VERSION}`,
    flowWorkout: `/assets/screenshots/flow-workout.png?v=${SCREENSHOT_VERSION}`,
    flowHistory: `/assets/screenshots/flow-history.png?v=${SCREENSHOT_VERSION}`,
  },
  video: {
    promo: `/assets/video/synaplift-promo.mp4?v=${VIDEO_VERSION}`,
    promoPoster: `/assets/video/synaplift-promo-poster.jpg?v=${VIDEO_VERSION}`,
    promoPortrait: `/assets/video/synaplift-promo-portrait.mp4?v=${VIDEO_VERSION}`,
    promoPortraitPoster:
      `/assets/video/synaplift-promo-portrait-poster.jpg?v=${VIDEO_VERSION}`,
  },
  badges: {
    appStore: "/assets/badges/app-store.svg",
  },
} as const;
