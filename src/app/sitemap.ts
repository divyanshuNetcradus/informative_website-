import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/leadership",
    "/careers",
    "/contact",
    "/products",
    "/services",
    "/solutions",
    "/industries",
    "/resources",
    "/resources/case-studies",
    "/resources/whitepapers",
    "/resources/webinars",
    "/blog",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
