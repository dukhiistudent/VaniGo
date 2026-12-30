import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wide",
  {
    variants: {
      variant: {
        default: "border-2 border-b-4 border-[#dfd4c2] bg-[#fffdf8] text-[#536456] hover:bg-[#f6efe3] active:border-b-2",
        locked: "border-b-4 border-[#c6beb1] bg-[#d8d3c8] text-[#f8f5ee] hover:bg-[#d8d3c8] active:border-b-0",
        primary: "border-b-4 border-[#a96c28] bg-[#c98c39] text-white hover:bg-[#d69a49] active:border-b-0",
        primaryOutline: "border border-[#e4d2b3] bg-[#fffaf0] text-[#a8732f] hover:bg-[#f7ecd9]",
        secondary: "border-b-4 border-[#173b2c] bg-[#24533e] text-[#fffaf0] hover:bg-[#2d634a] active:border-b-0",
        secondaryOutline: "border border-[#b7c8b9] bg-[#f5f8f0] text-[#31573f] hover:bg-[#eaf1e6]",
        danger: "border-b-4 border-[#a74438] bg-[#c65749] text-white hover:bg-[#d36555] active:border-b-0",
        dangerOutline: "border border-[#e7c5bd] bg-[#fff8f5] text-[#bd5145] hover:bg-[#f9ebe7]",
        super: "border-b-4 border-[#98702d] bg-[#c7a052] text-[#fffaf0] hover:bg-[#d4ad62] active:border-b-0",
        superOutline: "border border-[#e6d2a5] bg-[#fff9e9] text-[#99722e] hover:bg-[#f8efd9]",
        ghost: "border-0 bg-transparent text-[#788174] hover:bg-[#f1ebdf]",
        sidebar: "border-2 border-transparent bg-transparent text-[#6d796e] transition-none hover:bg-[#f4efe4]",
        sidebarOutline: "border-2 border-[#e8d7b7] bg-[#f1e7d3] text-[#214b37] transition-none hover:bg-[#f1e7d3]",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-12 px-8",
        icon: "h-10 w-10",
        rounded: "rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean; }
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { Button, buttonVariants };
