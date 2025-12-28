"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, User, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function LeadCapturePopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    // Show popup after 2 seconds on every page load
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", phone: "", message: "" });
                setTimeout(() => {
                    handleClose();
                    setStatus("idle");
                }, 2000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="bg-charcoal-900 border border-charcoal-700 rounded-2xl shadow-2xl max-w-md w-full relative overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decorative gradient */}
                            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

                            {/* Close button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                aria-label="Close popup"
                            >
                                <X size={24} />
                            </button>

                            {/* Content */}
                            <div className="p-8">
                                {status === "success" ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-8"
                                    >
                                        <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <svg
                                                className="w-8 h-8 text-gold-500"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                                        <p className="text-gray-400">We'll get in touch with you shortly.</p>
                                    </motion.div>
                                ) : (
                                    <>
                                        {/* Header */}
                                        <div className="text-center mb-6">
                                            <h2 className="text-3xl font-bold text-white mb-2">
                                                Get Your <span className="gradient-text">Free Quote</span>
                                            </h2>
                                            <p className="text-gray-400">
                                                Start your website journey today. We'll respond within 24 hours!
                                            </p>
                                        </div>

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            {/* Name */}
                                            <div>
                                                <label htmlFor="popup-name" className="block text-sm font-medium text-gray-300 mb-2">
                                                    Your Name
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                                    <input
                                                        type="text"
                                                        id="popup-name"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                        className="w-full pl-10 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                                                        placeholder="John Doe"
                                                    />
                                                </div>
                                            </div>

                                            {/* Email */}
                                            <div>
                                                <label htmlFor="popup-email" className="block text-sm font-medium text-gray-300 mb-2">
                                                    Email Address
                                                </label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                                    <input
                                                        type="email"
                                                        id="popup-email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        required
                                                        className="w-full pl-10 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                                                        placeholder="john@example.com"
                                                    />
                                                </div>
                                            </div>

                                            {/* Phone */}
                                            <div>
                                                <label htmlFor="popup-phone" className="block text-sm font-medium text-gray-300 mb-2">
                                                    Phone Number
                                                </label>
                                                <div className="relative">
                                                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                                                    <input
                                                        type="tel"
                                                        id="popup-phone"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        required
                                                        className="w-full pl-10 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                                                        placeholder="+91 98765 43210"
                                                    />
                                                </div>
                                            </div>

                                            {/* Message */}
                                            <div>
                                                <label htmlFor="popup-message" className="block text-sm font-medium text-gray-300 mb-2">
                                                    Project Details (Optional)
                                                </label>
                                                <div className="relative">
                                                    <MessageSquare className="absolute left-3 top-3 text-gray-500" size={18} />
                                                    <textarea
                                                        id="popup-message"
                                                        name="message"
                                                        value={formData.message}
                                                        onChange={handleChange}
                                                        rows={3}
                                                        className="w-full pl-10 pr-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none"
                                                        placeholder="Tell us about your project..."
                                                    />
                                                </div>
                                            </div>

                                            {/* Error message */}
                                            {status === "error" && (
                                                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                                                    Failed to send message. Please try again.
                                                </div>
                                            )}

                                            {/* Submit button */}
                                            <Button
                                                type="submit"
                                                variant="primary"
                                                size="lg"
                                                className="w-full"
                                                disabled={status === "loading"}
                                            >
                                                {status === "loading" ? "Sending..." : "Get Free Quote"}
                                            </Button>

                                            <p className="text-center text-xs text-gray-500 mt-4">
                                                By submitting, you agree to receive updates via email and phone.
                                            </p>
                                        </form>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
