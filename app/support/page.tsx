import ContactPage from "../contact/page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Support | SynapLift",
  description: "Contact SynapLift for support, feedback, and partnerships.",
  path: "/support",
});

/** App Store Connect support URL is /contact. Keep /support as an alias. */
export default ContactPage;
