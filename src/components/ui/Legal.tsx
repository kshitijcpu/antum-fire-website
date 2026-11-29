/** Shared legal-page layout primitive (Privacy + Terms). */
export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-9 first:mt-0">
      <h2 className="font-heading text-lg font-bold text-navy sm:text-xl">{heading}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
        {children}
      </div>
    </section>
  );
}
