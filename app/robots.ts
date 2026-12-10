import type { MetadataRoute } from "next";
import { contact } from "@/content/contact";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (process.env.ROOTBYYASH_LOCAL_PREVIEW === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", contact.website).href,
  };
}
