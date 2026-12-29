import Link from "next/link";
import type { ResourceCta } from "@/lib/content";

// Real buttons for the end of a resource. Markdown headings get self-links from rehype-autolink-headings, so a CTA
// written in Markdown looks clickable but goes nowhere.
function CtaLink({ href, className, children }: { href: string; className: string; children: string }) {
  // mailto: and external links are plain anchors; internal paths use client-side navigation.
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function CtaCard({ cta }: { cta: ResourceCta }) {
  return (
    <aside aria-labelledby="cta-title" className="reveal mt-16 rounded-[28px] border border-white/10 bg-void p-6 sm:p-10 print:hidden">
      <h2 id="cta-title" className="font-bebas text-4xl uppercase leading-none tracking-wide text-bone">
        {cta.title}
      </h2>
      <p className="mt-4 max-w-[60ch] text-bone/80">{cta.body}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CtaLink href={cta.primary.href} className="ember-btn inline-block rounded-full bg-void px-7 py-3 text-sm">
          {cta.primary.label}
        </CtaLink>
        {cta.secondary && (
          <CtaLink
            href={cta.secondary.href}
            className="chip inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm text-bone/75 hover:text-lava"
          >
            {cta.secondary.label}
          </CtaLink>
        )}
      </div>
    </aside>
  );
}
