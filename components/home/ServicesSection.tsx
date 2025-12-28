"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, slideUp } from "@/lib/animations";

export function ServicesSection() {
    return (
        <SectionWrapper className="bg-charcoal-950">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                <motion.div variants={slideUp} className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Our <span className="gradient-text">Services</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Professional web development services tailored to your needs
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-6 mb-10">
                    {SITE_CONFIG.services.map((service, index) => (
                        <motion.div key={index} variants={slideUp} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-md">
                            <Card className="h-full flex flex-col">
                                <div className="mb-4">
                                    <div className="flex items-baseline justify-between mb-2">
                                        <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                                        <span className="text-gold-500 font-semibold">{service.price}</span>
                                    </div>
                                    <p className="text-gray-400">{service.description}</p>
                                </div>

                                <ul className="space-y-2 mt-auto">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-gray-300">
                                            <CheckCircle size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div variants={slideUp} className="text-center">
                    <Button variant="primary" size="lg" href="/contact">
                        Discuss Your Project
                    </Button>
                </motion.div>
            </motion.div>
        </SectionWrapper>
    );
}
