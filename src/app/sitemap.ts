import type { MetadataRoute } from "next";
import { getPosts, getProjects, getResources, getTags } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts[0]?.date;
  return [
    { url: absoluteUrl("/"), lastModified: latest, priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: latest, priority: 0.9 },
    { url: absoluteUrl("/projects"), priority: 0.7 },
    { url: absoluteUrl("/resources"), priority: 0.7 },
    { url: absoluteUrl("/about"), priority: 0.6 },
    { url: absoluteUrl("/contact"), priority: 0.5 },
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date, priority: 0.8 })),
    ...getProjects().map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: p.date, priority: 0.6 })),
    ...getResources().map((r) => ({ url: absoluteUrl(`/resources/${r.slug}`), lastModified: r.updated, priority: 0.8 })),
    ...getTags().map((t) => ({ url: absoluteUrl(`/blog/tags/${t.slug}`), priority: 0.3 })),
  ];
}
