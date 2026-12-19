import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import cn from "../utils/cn";

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  to?: string;
}

const buttonVariants = cva("btn focus:scale-[0.98]", {
  variants: {
    variant: {
      primary:
        " border bg-blue-600 text-white hover:bg-blue-700 border-blue-600 hover:border-blue-700 hover:-translate-y-1",
      primary_invert:
        " border bg-blue-100 text-blue-600 hover:text-white hover:bg-blue-700 border-blue-100 hover:border-blue-700 hover:-translate-y-1",
      secondary:
        "bg-[#eba08c] text-black border-secondary border-3 hover:bg-black  hover:text-white",
      secondary_outline:
        "text-white border hover:-translate-y-1 hover:border-blue-700 hover:bg-blue-700",
    },
    size: {
      xs: "text-xs px-2.5 py-1",
      sm: "text-sm px-3 py-1 md:px-4 md:py-1.5",
      md: "text-sm px-4 md:px-5 py-2",
      //py-1
      lg: "text-sm md:text-lg lg:text-xl px-4 md:px-6 lg:px-8 py-2 md:py-3 lg:py-4",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "sm",
  },
});

const Button = ({
  children,
  className,
  variant,
  size,
  to,
  ...props
}: ButtonProps) => {
  if (to)
    return (
      <a
        target="_blank"
        referrerPolicy="no-referrer"
        href={to}
        className={cn(buttonVariants({ variant, size, className }))}
      >
        {children}
      </a>
    );

  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
