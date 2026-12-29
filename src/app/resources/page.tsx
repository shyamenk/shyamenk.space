import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { formatDate, getResources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description: "Free checklists and playbooks from real AWS production work: cost, security and delivery.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const resources = getResources();

  return (
    <main>
      <PageHeader
        eyebrow={`${resources.length} free ${resources.length === 1 ? "resource" : "resources"}`}
        title="Resources"
        intro="Checklists and playbooks from real production work. Free to read, print or save as PDF."
      />
      <section className="mx-auto mt-12 grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
        {resources.map((r, i) => (
          <article
            key={r.slug}
            className="reveal card relative flex flex-col rounded-2xl border border-white/10 bg-void p-6 sm:p-8"
            style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
          >
            <p className="text-[13px] text-bone/55">
              Free · Updated <time dateTime={r.updated}>{formatDate(r.updated)}</time>
            </p>
            <h2 className="mt-2 font-bebas text-h4 leading-tight tracking-wide">
              <Link href={`/resources/${r.slug}`} className="after:absolute after:inset-0 hover:text-lava">
                {r.title}
              </Link>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-bone/60">{r.excerpt}</p>
            <span className="card-arrow mt-6 text-sm text-lava" aria-hidden="true">
              Read it →
            </span>
          </article>
        ))}
      </section>
    </main>
  );
}
