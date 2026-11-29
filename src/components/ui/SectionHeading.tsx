/**
 * ─────────────────────────────────────────────────────────────
 *  SectionHeading — the site-wide section rhythm:
 *  small orange eyebrow → bold navy heading → short paragraph
 * ─────────────────────────────────────────────────────────────
 */

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  /** Optional highlight word wrapped in the brand gradient */
  accentWord?: string;
  id?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  accentWord,
  id,
}: Props) {
  const isDark = theme === "dark";
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  /* Split the title so one word can carry the brand gradient */
  const titleNode = accentWord && title.includes(accentWord) ? (
    <>
      {title.split(accentWord).map((part, i, arr) => (
        <span key={i}>
          {part}
          {i < arr.length - 1 && <span className="text-gradient-brand">{accentWord}</span>}
        </span>
      ))}
    </>
  ) : (
    title
  );

  return (
    <div className={`flex flex-col ${alignment}`}>
      {/*
        Eyebrow: small label with a gradient tick.
        On light surfaces we use brand RED for the text (WCAG AA —
        orange #EF7C00 only passes contrast on the navy background).
      */}
      <span
        className={`mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
          isDark ? "text-brand-orange" : "text-brand-red"
        }`}
      >
        <span className="gradient-line h-[3px] w-6 rounded-full" aria-hidden="true" />
        {eyebrow}
      </span>

      {/* Bold navy (or white) heading */}
      <h2
        id={id}
        className={`max-w-3xl font-heading text-[1.75rem] font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {titleNode}
      </h2>

      {/* Short supporting paragraph */}
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
