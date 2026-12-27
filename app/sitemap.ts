import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";
import { portfolio } from "@/lib/portfolio";
import { products } from "@/lib/products";
import { servicePages } from "@/lib/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/about", "/team", "/services", "/contact", "/offers", "/prices", "/reviews", "/products", ...products.map(product => `/products/${product.slug}`), ...portfolio.map(project => `/work/${project.slug}`), ...servicePages.map(service => `/services/${service.slug}`)]
    .map(path => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : path === "/services/ai-consulting" ? 1 : path.startsWith("/products") ? .9 : path.startsWith("/services/") ? .8 : .7 }));
}
