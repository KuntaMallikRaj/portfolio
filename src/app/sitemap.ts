import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Every public page. /achievements/ is left out because it redirects to /about/.
const routes = [
  "",
  "experience",
  "products",
  "projects",
  "tools",
  "open-source",
  "writing",
  "stories",
  "publications",
  "about",
  "contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${siteUrl}/${r ? `${r}/` : ""}`,
    lastModified,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
