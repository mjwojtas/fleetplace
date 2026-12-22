import type { MetadataRoute } from "next";

// Closed test: no indexing.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
