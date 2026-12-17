import { cva, type VariantProps } from "class-variance-authority";
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors",
  { variants: { variant: {
      default: "border-primary bg-primary text-white shadow-[0_0_32px_color-mix(in_oklab,var(--primary)_50%,transparent)] hover:opacity-90",
      outline: "border-border bg-card/60 text-foreground hover:border-primary/60",
      ghost: "border-border text-muted-foreground hover:text-foreground hover:border-primary/40",
  } }, defaultVariants: { variant: "default" } });
export type ButtonVariants = VariantProps<typeof buttonVariants>;
