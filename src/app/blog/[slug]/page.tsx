import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

import { blogPosts } from "@/config/data";
import ShareButtons from "@/components/blog/ShareButtons";
import { Reveal } from "@/components/ui/Reveal";
import CtaBanner from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      {/* ── Article header ───────────────────────────────── */}
      <header className="relative overflow-hidden bg-navy">
        <span className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-red/25 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-brand-orange/20 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-3xl px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-14">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-brand-orange sm:text-sm"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All articles
          </Link>

          <span className="rounded-full bg-gradient-to-br from-brand-red to-brand-orange px-3 py-1 text-[0.65rem] font-bold text-white uppercase">
            {post.category}
          </span>
          <h1 className="mt-4 font-heading text-3xl leading-[1.15] font-bold text-white sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4" aria-hidden="true" />
              {fmtDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              {post.readMinutes} min read
            </span>
          </div>
        </div>
        <span className="gradient-line absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />
      </header>

      {/* ── Cover + body ─────────────────────────────────── */}
      <article className="pb-6">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="relative -mt-1 aspect-[16/9] overflow-hidden rounded-3xl border border-line shadow-soft">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 92vw, 768px"
              className="object-cover"
            />
          </Reveal>

          <div className="mt-10 space-y-6">
            {post.body.map((paragraph, i) => (
              <Reveal key={i} delay={Math.min(i * 0.04, 0.16)}>
                <p
                  className={
                    i === 0
                      ? "text-lg leading-relaxed text-navy first-letter:mr-1 first-letter:float-left first-letter:font-heading first-letter:text-5xl first-letter:leading-[0.9] first-letter:font-bold first-letter:text-gradient-brand"
                      : "text-base leading-relaxed text-muted"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Share + byline */}
          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <ShareButtons title={post.title} />
            <Link
              href="/contact"
              className="text-sm font-semibold text-navy transition-colors hover:text-brand-red"
            >
              Question about this? Talk to us →
            </Link>
          </div>
        </div>
      </article>

      {/* ── Related posts ────────────────────────────────── */}
      <section className="bg-offwhite py-14" aria-label="Related articles">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-lg font-bold text-navy">Keep reading</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group rounded-xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-soft"
              >
                <span className="text-[0.65rem] font-bold text-brand-red uppercase">{p.category}</span>
                <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-navy transition-colors group-hover:text-brand-red">
                  {p.title}
                </p>
                <p className="mt-1.5 text-xs text-muted">{p.readMinutes} min read</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-14">
        <CtaBanner />
      </div>
    </>
  );
}
