import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[var(--ink)] text-[var(--bg)] shadow-sm hover:opacity-90",
        ghost:
          "text-[var(--muted-nav)] hover:bg-[var(--fill-tag)] hover:text-[var(--ink)]",
      },
      size: {
        default: "h-9 px-4 py-2",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export { buttonVariants };
export type ButtonVariantsProps = VariantProps<typeof buttonVariants>;
