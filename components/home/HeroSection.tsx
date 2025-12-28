"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { slideUp, staggerContainer } from "@/lib/animations";

export function HeroSection() {
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-charcoal-950 via-charcoal-900 to-charcoal-950 pt-20">
            {/* Static background elements - no animation for better performance */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl opacity-40" />
                <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl opacity-40" />
            </div>

            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Text Content */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="text-center lg:text-left"
                    >
                        {/* Main Headline */}
                        <motion.h1
                            variants={slideUp}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white"
                        >
                            Premium Websites.{" "}
                            <span className="gradient-text">Starting at {SITE_CONFIG.startingPrice}</span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p
                            variants={slideUp}
                            className="text-xl md:text-2xl text-gray-300 mb-8"
                        >
                            {SITE_CONFIG.description}
                        </motion.p>

                        {/* Trust indicators */}
                        <motion.div
                            variants={slideUp}
                            className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-10 text-sm text-gray-400"
                        >
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-gold-500" />
                                <span>Fast Delivery</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-gold-500" />
                                <span>Modern Design</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-gold-500" />
                                <span>Friendly Support</span>
                            </div>
                        </motion.div>

                        {/* CTAs */}
                        <motion.div
                            variants={slideUp}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                        >
                            <Button variant="primary" size="lg" href="#pricing">
                                Get Your Website <ArrowRight className="ml-2" size={20} />
                            </Button>
                            <Button variant="secondary" size="lg" href={whatsappUrl}>
                                WhatsApp Us
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right side - Hero Image */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            {/* Decorative glow effect */}
                            <div className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full" />

                            {/* Main illustration/mockup */}
                            <img
                                src="/portfolio-mockup.png"
                                alt="Premium Website Design"
                                className="relative z-10 w-full h-auto drop-shadow-2xl rounded-lg"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator - Static for better performance */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="w-6 h-10 border-2 border-gold-500 rounded-full p-1">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mx-auto mt-1" />
                </div>
            </div>
        </section>
    );
}
