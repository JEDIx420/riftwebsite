import type { Metadata } from "next";

export const siteURL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://rift.lt/");
export const email = "jay@eagleeyesystems.in";

export function pageMeta(path: string, title: string, description: string): Metadata {
  const photo = new URL("/images/rift-valley-clear.webp", siteURL).href;
  const fullTitle = path === "/" ? title : title + " | Rift";
  return {
    title: fullTitle,
    description,
    alternates: { canonical: new URL(path, siteURL) },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      siteName: "Rift",
      url: new URL(path, siteURL),
      images: [{ url: photo, alt: "A figure looks across a sunlit mountain valley" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [photo] },
  };
}
