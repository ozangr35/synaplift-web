import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing | SynapLift",
  description:
    "Workout logging, templates and history are free, with 1 lifetime AI Coach message. SynapLift Pro is €8.99/month or €96.99/year. Prices in EUR. The App Store shows the price in your local currency.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-carbon">
      <Navbar />
      <Pricing />
      <Footer />
    </main>
  );
}
