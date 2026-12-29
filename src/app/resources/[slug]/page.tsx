import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaCard } from "@/components/cta-card";
import { HeaderActions, PageHeader } from "@/components/page-header";
import { PrintButton } from "@/components/print-button";
import { formatDate, getResource, getResources } from "@/lib/content";

// Unknown slugs must render fully before responding; otherwise the fallback shell ships a 200 before notFound() runs.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getResources().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResources().find((r) => r.slug === slug);
  if (!resource) return {};
  return {
    title: resource.title,
    description: resource.excerpt,
    // Subscriber-only: reachable by link, kept out of search and the sitemap.
    robots: { index: false, follow: true },
    alternates: { canonical: `/resources/${slug}` },
  };
}

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource) notFound();

  const { meta, html } = resource;

  return (
    <main>
      <PageHeader eyebrow={`Free resource · Updated ${formatDate(meta.updated)}`} title={meta.title} intro={meta.excerpt} long />
      <HeaderActions label="Actions">
        <PrintButton />
        <Link href="/contact" className="chip rounded-full border border-white/15 px-4 py-1.5 text-sm text-bone/75 print:hidden">
          Want me to run it for you?
        </Link>
      </HeaderActions>

      <article className="printable mx-auto max-w-3xl px-4 sm:px-6">
        {/* Trusted, build-time HTML rendered from this repo's own Markdown files. */}
        <div className="prose prose-lg prose-lava mt-12 max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
        {meta.cta && <CtaCard cta={meta.cta} />}
      </article>
    </main>
  );
}
