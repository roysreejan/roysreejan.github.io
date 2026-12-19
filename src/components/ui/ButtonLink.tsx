import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { newTabProps } from "@/lib/link";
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

/** Pill-shaped link styled as a button. External links and PDFs open in a new tab (unless it is a download). */
export function ButtonLink({ variant = "primary", icon, className, children, href = "#", ...rest }: Props) {
  return (
    <a
      href={href}
      {...(rest.download ? {} : newTabProps(href))}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-3.5 text-sm font-medium sm:gap-2.5 sm:px-6 sm:text-[15px] transition-colors duration-200",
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
