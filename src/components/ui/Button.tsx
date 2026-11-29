import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * ─────────────────────────────────────────────────────────────
 *  Shared button styles
 *  • primary  → brand gradient (red → orange) + glow on hover
 *  • outline  → navy outline, fills navy on hover
 *  • light    → white outline for dark sections
 *  Renders a <button>, or a <Link>/<a> when `href` is provided.
 * ─────────────────────────────────────────────────────────────
 */

type Variant = "primary" | "outline" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

const variants: Record<Variant, string> = {
  primary: "btn-gradient px-7 py-3.5 shadow-sm",
  outline:
    "border-2 border-navy px-7 py-3 text-navy hover:bg-navy hover:text-white active:translate-y-px",
  light:
    "border-2 border-white/70 px-7 py-3 text-white hover:border-white hover:bg-white hover:text-navy active:translate-y-px",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: never };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };

export default function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
