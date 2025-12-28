"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { fadeIn } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export function SectionWrapper({ children, className, id }: SectionWrapperProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.section
            id={id}
            ref={ref}
            className={cn("section-padding", className)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeIn}
        >
            <div className="container-custom">{children}</div>
        </motion.section>
    );
}
