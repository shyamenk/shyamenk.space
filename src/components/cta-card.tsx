import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist-form";
import type { ResourceCta } from "@/lib/content";

// The ending for a resource, as real controls. Markdown headings get self-links from rehype-autolink-headings,
// so a CTA written in Markdown looks clickable but goes nowhere.
export function CtaCard({ cta }: { cta: ResourceCta }) {
  return (
    <aside aria-labelledby="cta-title" className="reveal mt-16 rounded-[28px] border border-white/10 bg-void p-6 sm:p-10 print:hidden">
      <h2 id="cta-title" className="font-bebas text-4xl uppercase leading-none tracking-wide text-bone">
        {cta.title}
      </h2>
      <p className="mt-4 max-w-[60ch] text-bone/80">{cta.body}</p>
      {cta.waitlist && (
        <div className="mt-8">
          <WaitlistForm source={cta.waitlist} />
        </div>
      )}
      {cta.secondary && (
        <p className="mt-4 text-sm text-bone/60">
          <Link href={cta.secondary.href} className="text-lava underline-offset-4 hover:underline">
            {cta.secondary.label} →
          </Link>
        </p>
      )}
    </aside>
  );
}
