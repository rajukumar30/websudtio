"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cardHover } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    icon?: ReactNode;
}

export function Card({ children, className, hover = true, icon }: CardProps) {
    return (
        <motion.div
            className={cn(
                "bg-charcoal-900 rounded-xl p-6 border border-charcoal-700",
                hover && "cursor-pointer",
                className
            )}
            variants={hover ? cardHover : undefined}
            initial="rest"
            whileHover={hover ? "hover" : undefined}
        >
            {icon && (
                <div className="mb-4 text-gold-500 flex items-center justify-center w-12 h-12 bg-gold-500/10 rounded-lg">
                    {icon}
                </div>
            )}
            {children}
        </motion.div>
    );
}

interface IconCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    className?: string;
}

export function IconCard({ icon, title, description, className }: IconCardProps) {
    return (
        <Card className={className} icon={icon}>
            <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </Card>
    );
}
