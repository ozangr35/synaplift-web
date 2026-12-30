import type { Metadata } from "next";
import { assets } from "@/lib/assets";
import { siteUrl } from "@/lib/site";

const ogImage = {
  url: assets.ogImage,
  width: 1200,
  height: 630,
  alt: "SynapLift: a coach that knows your lifts.",
};

/** Title, description, canonical and share-card tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
  canonicalPath = path,
}: {
  title: string;
  description: string;
  /** Served path, e.g. "/pricing". */
  path: string;
  /** Set only when another page is the main copy of this content. */
  canonicalPath?: string;
}): Metadata {
  const canonical = new URL(canonicalPath, siteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: "en_US",
      siteName: "SynapLift",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
