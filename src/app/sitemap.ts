import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { useCases } from "@/content/useCases";
import { siteURL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/product/",
    "/agentic-reconciliation/",
    "/solutions/",
    "/developers/",
    "/benchmarks/",
    "/reconciliation-lab/",
    "/investors/",
    "/insights/",
    "/company/",
    "/contact/",
    "/security/",
    "/licensing/",
    "/privacy/",
    "/terms/",
    ...useCases.map(({ slug }) => "/solutions/" + slug + "/"),
    ...articles.map(({ slug }) => "/insights/" + slug + "/"),
  ];
  return paths.map((path) => ({ url: new URL(path, siteURL).href }));
}
