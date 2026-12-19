import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[transform,background-color,border-color,color,opacity] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10] cursor-pointer',
  {
    variants: {
      variant: {
        'solid-white': 'bg-white text-[#0B0D10] hover:bg-[#EAECEF] shadow-[0_10px_28px_-10px_rgba(255,255,255,0.4)]',
        glass: 'surface-glass-chip text-[#F4F5F7] hover:bg-white/12 hover:border-white/25',
        craft: 'bg-[#FF5A26] text-white hover:bg-[#FF6E40] shadow-[0_12px_28px_-10px_rgba(255,90,38,0.6)]',
        systems: 'bg-[#1E90FF] text-white hover:bg-[#3AA0FF] shadow-[0_12px_28px_-10px_rgba(30,144,255,0.6)]',
        ghost: 'text-[#A7B0BE] hover:text-[#F4F5F7] hover:bg-white/6',
      },
      size: {
        sm: 'h-9 px-4 text-xs tracking-wide',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm font-semibold',
        icon: 'h-10 w-10 p-0',
        'icon-lg': 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'glass',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
  },
);
Button.displayName = 'Button';
