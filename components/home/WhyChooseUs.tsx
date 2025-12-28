"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { IconCard } from "@/components/ui/Card";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, slideUp } from "@/lib/animations";

export function WhyChooseUs() {
    return (
        <SectionWrapper className="bg-charcoal-900">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.div variants={slideUp} className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Why Choose <span className="gradient-text">Us</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        We combine modern design, fast delivery, and affordable pricing to help your business thrive online
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SITE_CONFIG.benefits.map((benefit, index) => {
                        const IconComponent = Icons[benefit.icon as keyof typeof Icons] as any;

                        return (
                            <motion.div key={index} variants={slideUp}>
                                <IconCard
                                    icon={<IconComponent size={24} />}
                                    title={benefit.title}
                                    description={benefit.description}
                                />
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
