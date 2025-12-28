"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { slideUp } from "@/lib/animations";

export function FinalCTA() {
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;

    return (
        <SectionWrapper className="bg-gradient-to-br from-charcoal-900 via-charcoal-950 to-charcoal-900">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={slideUp}
                className="text-center max-w-4xl mx-auto"
            >
                {/* Decorative elements */}
                <div className="relative">
                    <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
                            Let's build your{" "}
                            <span className="gradient-text">online presence</span> today
                        </h2>

                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                            Join hundreds of satisfied clients who trusted us to bring their vision to life
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button variant="primary" size="lg" href="/contact">
                                Book a Call <ArrowRight className="ml-2" size={20} />
                            </Button>
                            <Button variant="secondary" size="lg" href={whatsappUrl}>
                                WhatsApp Now
                            </Button>
                        </div>

                        <p className="mt-8 text-gray-400 text-sm">
                            No hidden fees • Quick response • Professional service
                        </p>
                    </div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
