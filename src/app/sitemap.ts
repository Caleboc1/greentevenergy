import type { MetadataRoute } from "next";

const baseUrl = "https://greentevenergy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/sectors", "/systems", "/projects", "/contact"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}