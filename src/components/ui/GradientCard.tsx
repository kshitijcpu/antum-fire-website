/**
 * GradientCard — the site's standard hover-lift card.
 * On hover: lifts, gains a soft shadow and reveals a thin
 * red→orange gradient border around the card edge.
 */
export default function GradientCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <div className={`group relative h-full ${className}`}>
      {/* Gradient border reveal (sits behind the card face) */}
      <span
        className="pointer-events-none absolute -inset-px rounded-[17px] bg-gradient-to-br from-brand-red to-brand-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <Tag className="relative h-full rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-transparent group-hover:shadow-soft">
        {children}
      </Tag>
    </div>
  );
}
