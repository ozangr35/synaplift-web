/** Public static asset paths (served from /public/assets). */
export const assets = {
  branding: {
    appIcon: "/assets/branding/synaplift-app-icon.png",
    wordmark: "/assets/branding/synaplift-logo-wordmark.png",
    icon1024: "/assets/branding/icon-1024.png",
    appIconSquare: "/assets/branding/app-icon-square.png",
  },
  screenshots: {
    heroHome: "/assets/screenshots/hero-home.png?v=20261221",
    featureCoach: "/assets/screenshots/feature-coach.png?v=20261221",
    featureScan: "/assets/screenshots/feature-scan.png?v=20261221",
    featureProgress: "/assets/screenshots/feature-progress.png?v=20261221",
    flowWorkout: "/assets/screenshots/flow-workout.png?v=20261221",
    flowCalendar: "/assets/screenshots/flow-calendar.png?v=20261221",
  },
  video: {
    promo: "/assets/video/synaplift-promo.mp4?v=20261224",
    promoPoster: "/assets/video/synaplift-promo-poster.jpg?v=20261224",
    promoPortrait: "/assets/video/synaplift-promo-portrait.mp4?v=20261224",
    promoPortraitPoster:
      "/assets/video/synaplift-promo-portrait-poster.jpg?v=20261224",
  },
  badges: {
    appStore: "/assets/badges/app-store.svg",
  },
} as const;
