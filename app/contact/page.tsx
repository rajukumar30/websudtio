"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { BookingSection } from "@/components/contact/BookingSection";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, slideUp } from "@/lib/animations";

export default function ContactPage() {
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;

    return (
        <main className="pt-24 min-h-screen bg-charcoal-950">
            <div className="container-custom py-16">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Page Header */}
                    <motion.div variants={slideUp} className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
                            Get in <span className="gradient-text">Touch</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Ready to bring your vision to life? Let's discuss your project
                        </p>
                    </motion.div>

                    {/* Contact Info Cards */}
                    <motion.div
                        variants={slideUp}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
                    >
                        <div className="bg-charcoal-900 rounded-xl p-6 border border-charcoal-700 text-center">
                            <Mail className="mx-auto mb-4 text-gold-500" size={32} />
                            <h3 className="text-lg font-semibold text-white mb-2">Email Us</h3>
                            <a
                                href={`mailto:${SITE_CONFIG.email}`}
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                {SITE_CONFIG.email}
                            </a>
                        </div>

                        <div className="bg-charcoal-900 rounded-xl p-6 border border-charcoal-700 text-center">
                            <Phone className="mx-auto mb-4 text-gold-500" size={32} />
                            <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
                            <a
                                href={`tel:${SITE_CONFIG.phone}`}
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                {SITE_CONFIG.phone}
                            </a>
                        </div>

                        <div className="bg-charcoal-900 rounded-xl p-6 border border-charcoal-700 text-center">
                            <MessageCircle className="mx-auto mb-4 text-gold-500" size={32} />
                            <h3 className="text-lg font-semibold text-white mb-2">WhatsApp</h3>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                Chat with us
                            </a>
                        </div>
                    </motion.div>

                    {/* Forms Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Contact Form */}
                        <motion.div variants={slideUp}>
                            <ContactForm />
                        </motion.div>

                        {/* Booking Form */}
                        <motion.div variants={slideUp}>
                            <BookingSection />
                        </motion.div>
                    </div>

                    {/* WhatsApp CTA */}
                    <motion.div
                        variants={slideUp}
                        className="mt-16 text-center bg-gradient-to-br from-green-500/10 to-charcoal-900 rounded-2xl p-8 border border-green-500/20"
                    >
                        <MessageCircle className="mx-auto mb-4 text-green-500" size={48} />
                        <h3 className="text-2xl font-bold text-white mb-2">
                            Prefer to chat instantly?
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Get immediate responses on WhatsApp
                        </p>
                        <Button
                            variant="primary"
                            size="lg"
                            href={whatsappUrl}
                            className="bg-green-500 hover:bg-green-600 shadow-none"
                        >
                            <MessageCircle className="mr-2" size={20} />
                            Open WhatsApp
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </main>
    );
}
