/**
 * Infinite horizontal marquee (client logos).
 * Duplicates its content for a seamless loop; pauses on hover.
 * Pure CSS animation — compositor friendly, no JS rAF loop.
 * (Keyframes `marquee` live in globals.css)
 */
export default function Marquee({
  items,
  speed = 32, // seconds per loop
}: {
  items: { name: string; logo: string; darkBg?: boolean }[];
  speed?: number;
}) {
  const row = (key: string, hidden: boolean) => (
    <div
      key={key}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
      aria-hidden={hidden}
    >
      {items.map((item, i) => (
        <div
          key={`${key}-${i}`}
          title={item.name}
          className={`flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-line/70 px-4 py-2.5 shadow-xs transition-all duration-300 hover:border-brand-red/30 hover:shadow-sm sm:h-20 sm:w-44 ${
            item.darkBg ? "bg-navy" : "bg-white"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.logo}
            alt={hidden ? "" : item.name}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover/item:scale-105"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-label="Clients we work with"
    >
      <div className="marquee-track flex w-max" style={{ animationDuration: `${speed}s` }}>
        {row("a", false)}
        {row("b", true)}
      </div>
    </div>
  );
}
