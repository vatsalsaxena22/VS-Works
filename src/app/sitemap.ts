import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const siteUrl = "https://vsworks.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/works", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...projects.map((project) => ({ url: `${siteUrl}/works/${project.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
