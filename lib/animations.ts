import { Variants } from "framer-motion";

// Check if user prefers reduced motion
export const shouldReduceMotion = () => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

// Fade in animation - Optimized
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.3,
            ease: "easeOut",
        },
    },
};

// Slide up animation - Optimized
export const slideUp: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: "easeOut",
        },
    },
};

// Stagger children animation - Optimized
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.05,
        },
    },
};

// Scale on hover
export const scaleOnHover = {
    rest: { scale: 1 },
    hover: {
        scale: 1.05,
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
        },
    },
};

// Button hover with glow
export const buttonHover: any = {
    rest: {
        scale: 1,
        boxShadow: "0 0 20px rgba(212, 171, 102, 0.3)",
    },
    hover: {
        scale: 1.02,
        boxShadow: "0 0 40px rgba(212, 171, 102, 0.6)",
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
        },
    },
    tap: {
        scale: 0.98,
    },
};

// Card hover animation
export const cardHover: Variants = {
    rest: {
        y: 0,
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.15)",
    },
    hover: {
        y: -8,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
        },
    },
};

// Page transition
export const pageTransition: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
        },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.3,
        },
    },
};
