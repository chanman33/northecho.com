import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

export type Variant = "primary" | "secondary" | "ghost";

export const buttonBase =
  "inline-flex items-center justify-center rounded px-5 py-3 text-base font-bold no-underline transition-colors duration-150";

export const buttonVariants: Record<Variant, string> = {
  primary: "bg-harbor text-paper hover:bg-harbor-deep hover:text-paper",
  secondary: "border border-harbor bg-transparent text-harbor hover:bg-stone hover:text-harbor",
  ghost: "text-ink hover:text-harbor",
};

const base = buttonBase;
const variants = buttonVariants;

type ButtonProps = { variant?: Variant } & (
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
);

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (typeof props.href === "string") {
    return <a className={cls} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }

  return <button className={cls} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
