import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

const variants = {
  primary: "bg-accent text-accent-ink hover:bg-accent-strong",
  light: "bg-heading text-ink hover:opacity-85",
  ghost: "border border-line-strong text-heading hover:border-fg/40 hover:bg-fg/5",
} as const;

type Props = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  icon?: IconName;
};

/** Pill-shaped link styled as a button. External links open in a new tab. */
export function ButtonLink({ variant = "primary", icon, className, children, href = "#", ...rest }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium transition-colors duration-200",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </a>
  );
}
