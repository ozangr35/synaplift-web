import FeaturesBento from "@/components/FeaturesBento";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Features | SynapLift",
  description:
    "AI Coach, Scan AI, and pro-grade workout tracking. Everything SynapLift offers serious lifters.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-carbon">
      <Navbar />
      <FeaturesBento />
      <Footer />
    </main>
  );
}
