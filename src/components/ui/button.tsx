import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-quantum-cyan text-[#04121B] border border-quantum-cyan hover:brightness-110 shadow-glow",
  secondary:
    "bg-navy-750 text-ink border border-line hover:border-line-strong hover:bg-navy-700",
  outline:
    "bg-transparent text-ink border border-line-strong hover:border-quantum-cyan hover:text-quantum-cyan",
  ghost: "bg-transparent text-ink-secondary border border-transparent hover:bg-navy-800 hover:text-ink",
  danger:
    "bg-quantum-rose/15 text-quantum-rose border border-quantum-rose/40 hover:bg-quantum-rose/25",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-sm rounded-xl",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition focus:outline-none focus:ring-2 focus:ring-quantum-cyan/40 disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";

export function buttonClasses(variant: ButtonVariant = "secondary", size: ButtonSize = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition focus:outline-none focus:ring-2 focus:ring-quantum-cyan/40",
    variantClasses[variant],
    sizeClasses[size],
    extra
  );
}
