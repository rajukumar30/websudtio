"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode, forwardRef } from "react";
import { buttonHover } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    href?: string;
    className?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ children, variant = "primary", size = "md", href, className, ...props }, ref) => {
        const baseStyles = "font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2";

        const variantStyles = {
            primary: "bg-gold-500 text-charcoal-950 hover:bg-gold-400 shadow-gold-glow",
            secondary: "bg-charcoal-800 text-white border-2 border-gold-500 hover:bg-charcoal-700",
            ghost: "bg-transparent text-gold-500 hover:bg-charcoal-800",
        };

        const sizeStyles = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg",
        };

        const Component = motion.button;

        if (href) {
            return (
                <motion.a
                    href={href}
                    className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
                    variants={buttonHover}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    {...(props as any)}
                >
                    {children}
                </motion.a>
            );
        }

        return (
            <Component
                ref={ref}
                className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
                variants={buttonHover}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                {...props}
            >
                {children}
            </Component>
        );
    }
);

Button.displayName = "Button";
