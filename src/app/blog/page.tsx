import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";

import { blogPosts } from "@/config/data";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Blog & Fire Safety Tips — Guides on Compliance, Systems & Maintenance",
  description:
    "Practical fire safety guides for facility managers: sprinkler maintenance checklists, clean-agent vs water suppression, and how to get your fire NOC without delays.",
  alternates: { canonical: "/blog" },
};

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogPage() {
  if (!blogPosts.length) return null;
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageBanner
        eyebrow="Blog"
        title="Fire safety tips, minus the jargon"
        description="Checklists, code explainers and field notes from engineers who install this stuff daily."
        breadcrumb="Blog"
      />

      <section className="py-16 sm:py-20" aria-label="Articles">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-gradient-to-br from-brand-red to-brand-orange px-3 py-1 text-[0.65rem] font-bold text-white uppercase shadow-md">
                  Featured
                </span>
              </div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="rounded-full border border-line px-2.5 py-0.5 font-bold text-brand-red uppercase">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" aria-hidden="true" />
                    {fmtDate(featured.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {featured.readMinutes} min read
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-xl leading-snug font-bold text-navy transition-colors group-hover:text-brand-red sm:text-2xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition group-hover:text-brand-red">
                  Read article
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Grid of remaining posts */}
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2" stagger={0.1}>
            {rest.map((post) => (
              <article key={post.slug} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 46vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[0.65rem] font-bold text-brand-red uppercase backdrop-blur">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <span>{fmtDate(post.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readMinutes} min read</span>
                    </div>
                    <h2 className="mt-2.5 font-heading text-base leading-snug font-bold text-navy transition-colors group-hover:text-brand-red sm:text-lg">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted">
                      <User className="size-3.5" aria-hidden="true" />
                      {post.author}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </RevealGroup>

          {/* Coming soon note */}
          <Reveal className="mt-10 text-center text-sm text-muted">
            More field notes on the way —{" "}
            <Link href="/contact" className="font-semibold text-brand-red hover:underline">
              ask a question and it may become the next post →
            </Link>
          </Reveal>
        </div>
      </section>

      <div className="bg-offwhite pt-4">
        <SectionHeading
          eyebrow="Stay compliant"
          title="Need this applied at your site?"
          description="Reading about maintenance is cheaper than failing an inspection. Reach out to request a quote or site assessment."
        />
        <div className="pt-10">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
