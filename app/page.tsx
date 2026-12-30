import FeaturesBento from "@/components/FeaturesBento";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MoreFeatures from "@/components/MoreFeatures";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import PromoVideo from "@/components/PromoVideo";
import SocialProof from "@/components/SocialProof";
import { assets } from "@/lib/assets";
import { companyName } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";
import { siteDescription, siteUrl } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "SynapLift: Gym Workout Tracker with AI Coach for iPhone",
  description: siteDescription,
  path: "/",
});

/** Facts only: no rating or review data until real ones exist. */
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SynapLift",
  description: siteDescription,
  url: `${siteUrl}/`,
  image: `${siteUrl}${assets.branding.appIconSquare}`,
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  publisher: { "@type": "Organization", name: companyName, url: `${siteUrl}/` },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <Navbar />
      <Hero />
      <PromoVideo />
      <SocialProof />
      <FeaturesBento embedded />
      <MoreFeatures />
      <Pricing embedded />
      <section className="border-t border-white/8 py-12 sm:py-16">
        <div className="section-shell flex flex-col items-center gap-6 text-center">
          <p className="max-w-lg text-sm text-gray-400 sm:text-base">
            Ready to see the full flow: templates, logging, and AI coaching?
          </p>
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:max-w-2xl sm:grid-cols-2 lg:max-w-3xl lg:grid-cols-3">
            <Link
              href="/product"
              className="rounded-xl border border-white/10 bg-carbon-50 px-4 py-3 text-center text-sm font-bold text-white transition hover:border-neon-blue/40"
            >
              How the product works
            </Link>
            <Link
              href="/pricing"
              className="rounded-xl border border-white/10 bg-carbon-50 px-4 py-3 text-center text-sm font-bold text-white transition hover:border-neon-blue/40"
            >
              View pricing
            </Link>
            <Link
              href="/faq"
              className="rounded-xl border border-neon-green/30 bg-neon-green/10 px-4 py-3 text-center text-sm font-bold text-neon-green transition hover:bg-neon-green/15 sm:col-span-2 lg:col-span-1"
            >
              Read the FAQ
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
