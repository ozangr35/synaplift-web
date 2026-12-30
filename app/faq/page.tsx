import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ | SynapLift",
  description:
    "Frequently asked questions about SynapLift: free tier, Pro, AI Coach, privacy, and subscriptions.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-carbon">
      <Navbar />
      <Faq />
      <Footer />
    </main>
  );
}
