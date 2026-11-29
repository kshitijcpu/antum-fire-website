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
  items: { name: string }[];
  speed?: number;
}) {
  const row = (key: string, hidden: boolean) => (
    <div
      key={key}
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
      aria-hidden={hidden}
    >
      {items.map((item, i) => (
        <span
          key={`${key}-${i}`}
          className="font-heading text-lg font-bold tracking-wide whitespace-nowrap text-navy/60 grayscale transition-all duration-300 hover:grayscale-0 hover:text-navy sm:text-2xl"
        >
          {item.name}
        </span>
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
