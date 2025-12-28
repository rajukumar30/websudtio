"use client";

import { motion } from "framer-motion";
import { CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, slideUp } from "@/lib/animations";

export function PricingPreview() {
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;

    return (
        <SectionWrapper id="pricing" className="bg-charcoal-900">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.div variants={slideUp} className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Simple <span className="gradient-text">Pricing</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Premium quality at accessible prices
                    </p>
                </motion.div>

                <motion.div variants={slideUp} className="max-w-2xl mx-auto">
                    <div className="bg-gradient-to-br from-gold-500/20 to-charcoal-900 p-1 rounded-2xl">
                        <div className="bg-charcoal-950 rounded-2xl p-8 md:p-10">
                            {/* Price Header */}
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold text-white mb-2">Starter Package</h3>
                                <div className="flex items-baseline justify-center gap-2">
                                    <span className="text-5xl md:text-6xl font-bold gradient-text">
                                        {SITE_CONFIG.starterPackage.price}
                                    </span>
                                    <span className="text-gray-400">onwards</span>
                                </div>
                            </div>

                            {/* What's Included */}
                            <div className="space-y-4 mb-8">
                                <h4 className="font-semibold text-gold-500 text-lg">What's Included:</h4>
                                <ul className="space-y-3">
                                    {SITE_CONFIG.starterPackage.includes.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-300">
                                            <CheckCircle size={20} className="text-gold-500 flex-shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Note */}
                            <div className="bg-charcoal-900 rounded-lg p-4 mb-8">
                                <div className="flex items-start gap-2 text-gray-400">
                                    <Info size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-sm">{SITE_CONFIG.starterPackage.note}</p>
                                </div>
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button variant="primary" size="lg" href="/contact" className="w-full sm:w-auto">
                                    Get Started
                                </Button>
                                <Button variant="secondary" size="lg" href={whatsappUrl} className="w-full sm:w-auto">
                                    Chat on WhatsApp
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </SectionWrapper>
    );
}
