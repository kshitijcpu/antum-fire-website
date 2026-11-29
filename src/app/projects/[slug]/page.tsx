import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";

import { projects } from "@/config/data";
import Counter from "@/components/ui/Counter";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import QuoteButton, { CallButton } from "@/components/ui/QuoteButton";
import ProjectGallery from "@/components/projects/ProjectGallery";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: `${project.client} · ${project.location}. ${project.challenge} ${project.solution} ${project.result}`.slice(0, 300),
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.result },
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const facts = [
    { k: "Client", v: project.client },
    { k: "Location", v: project.location },
    { k: "Industry", v: project.industry },
    { k: "System installed", v: project.service },
    { k: "Area covered", v: project.area },
    { k: "Year", v: project.year },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy">
        <span className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-red/30 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-brand-orange/25 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-14 sm:px-6 sm:pt-32 lg:px-8">
          <Link
            href="/projects"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-brand-orange sm:text-sm"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
            {project.industry} · {project.year}
          </p>
          <h1 className="max-w-3xl font-heading text-3xl leading-[1.12] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            {project.title}
          </h1>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-white/70">
            <MapPin className="size-4 text-brand-orange" aria-hidden="true" />
            {project.location}
          </p>
        </div>
        <span className="gradient-line absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />
      </section>

      {/* ── Cover image + parallax feel ──────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative -mt-2 aspect-[16/8] overflow-hidden rounded-3xl border border-line shadow-soft">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.location}`}
            fill
            priority
            sizes="(max-width: 1280px) 92vw, 1200px"
            className="object-cover"
          />
        </Reveal>
      </div>

      {/* ── Challenge → Solution → Result ────────────────── */}
      <section className="py-14 sm:py-18" aria-label="Case study">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_320px] lg:gap-14 lg:px-8">
          <div className="space-y-10">
            {[
              { step: "Challenge", text: project.challenge, tint: "from-brand-red/10" },
              { step: "Solution", text: project.solution, tint: "from-brand-orange/10" },
              { step: "Result", text: project.result, tint: "from-brand-orange/15" },
            ].map((block, i) => (
              <Reveal key={block.step} delay={i * 0.08}>
                <article className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
                  <span className={`pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${block.tint} from-brand-red to-brand-orange to-transparent`} aria-hidden="true" />
                  <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
                    0{i + 1} — {block.step}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted">{block.text}</p>
                </article>
              </Reveal>
            ))}

            {/* Gallery */}
            <Reveal>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Project gallery</h2>
              <ProjectGallery images={project.gallery} title={project.title} />
            </Reveal>

            {/* Case-study stat highlights */}
            <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3" stagger={0.1}>
              {project.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-navy p-5 text-center">
                  <p className="font-heading text-3xl font-bold text-white">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1.5 text-xs text-white/60">{s.label}</p>
                </div>
              ))}
            </RevealGroup>
          </div>

          {/* ── Facts sidebar ─────────────────────────────── */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <p className="gradient-line px-5 py-3 text-xs font-bold tracking-wide text-white uppercase">
                Project facts
              </p>
              <dl className="divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.k} className="flex items-start justify-between gap-3 px-5 py-3.5">
                    <dt className="text-xs font-medium text-muted">{f.k}</dt>
                    <dd className="text-right text-xs font-semibold text-navy">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="space-y-3 border-t border-line p-5">
                <QuoteButton label="Request a Quote" className="w-full justify-center" />
                <CallButton className="w-full justify-center" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
