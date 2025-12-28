"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Loader2, Calendar, Clock } from "lucide-react";

interface BookingData {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    projectType: string;
    notes: string;
}

interface BookingStatus {
    type: "idle" | "loading" | "success" | "error";
    message?: string;
}

export function BookingSection() {
    const [bookingData, setBookingData] = useState<BookingData>({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        projectType: "",
        notes: "",
    });

    const [status, setStatus] = useState<BookingStatus>({ type: "idle" });

    const projectTypes = [
        "Static Website",
        "Business Website",
        "Portfolio Website",
        "Landing Page",
        "Redesign & Optimization",
        "Other",
    ];

    const timeSlots = [
        "10:00 AM", "11:00 AM", "12:00 PM",
        "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setBookingData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus({ type: "loading" });

        try {
            const response = await fetch("/api/booking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bookingData),
            });

            if (response.ok) {
                setStatus({
                    type: "success",
                    message: "Booking confirmed! We'll send you a confirmation email shortly.",
                });
                setBookingData({
                    name: "",
                    email: "",
                    phone: "",
                    date: "",
                    time: "",
                    projectType: "",
                    notes: "",
                });
            } else {
                throw new Error("Failed to book call");
            }
        } catch (error) {
            setStatus({
                type: "error",
                message: "Something went wrong. Please try again or contact us on WhatsApp.",
            });
        }
    };

    return (
        <div className="bg-charcoal-900 rounded-xl p-8 border border-charcoal-700">
            <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-gold-500" size={28} />
                <h3 className="text-2xl font-bold text-white">Book a Call</h3>
            </div>

            {status.type === "success" ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                >
                    <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
                    <h4 className="text-2xl font-bold text-white mb-2">Call Booked!</h4>
                    <p className="text-gray-400 mb-2">{status.message}</p>
                    <p className="text-sm text-gray-500">
                        {bookingData.date} at {bookingData.time}
                    </p>
                    <button
                        onClick={() => setStatus({ type: "idle" })}
                        className="mt-6 text-gold-500 hover:text-gold-400 transition-colors"
                    >
                        Book another call
                    </button>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="booking-name" className="block text-sm font-medium text-gray-300 mb-2">
                                Name *
                            </label>
                            <input
                                type="text"
                                id="booking-name"
                                name="name"
                                value={bookingData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label htmlFor="booking-email" className="block text-sm font-medium text-gray-300 mb-2">
                                Email *
                            </label>
                            <input
                                type="email"
                                id="booking-email"
                                name="email"
                                value={bookingData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                                placeholder="your.email@example.com"
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label htmlFor="booking-phone" className="block text-sm font-medium text-gray-300 mb-2">
                            Phone *
                        </label>
                        <input
                            type="tel"
                            id="booking-phone"
                            name="phone"
                            value={bookingData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                            placeholder="+91 98765 43210"
                        />
                    </div>

                    {/* Date & Time Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="booking-date" className="block text-sm font-medium text-gray-300 mb-2">
                                Preferred Date *
                            </label>
                            <input
                                type="date"
                                id="booking-date"
                                name="date"
                                value={bookingData.date}
                                onChange={handleChange}
                                required
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label htmlFor="booking-time" className="block text-sm font-medium text-gray-300 mb-2">
                                Preferred Time *
                            </label>
                            <select
                                id="booking-time"
                                name="time"
                                value={bookingData.time}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                            >
                                <option value="">Select time</option>
                                {timeSlots.map((slot) => (
                                    <option key={slot} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Project Type */}
                    <div>
                        <label htmlFor="booking-project-type" className="block text-sm font-medium text-gray-300 mb-2">
                            Project Type *
                        </label>
                        <select
                            id="booking-project-type"
                            name="projectType"
                            value={bookingData.projectType}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all"
                        >
                            <option value="">Select project type</option>
                            {projectTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Notes */}
                    <div>
                        <label htmlFor="booking-notes" className="block text-sm font-medium text-gray-300 mb-2">
                            Additional Notes
                        </label>
                        <textarea
                            id="booking-notes"
                            name="notes"
                            value={bookingData.notes}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-4 py-3 bg-charcoal-800 border border-charcoal-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none"
                            placeholder="Tell us briefly about your project..."
                        />
                    </div>

                    {/* Error Message */}
                    {status.type === "error" && (
                        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
                            {status.message}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={status.type === "loading"}
                        className="w-full bg-gold-500 text-charcoal-950 font-semibold py-3 px-6 rounded-lg hover:bg-gold-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {status.type === "loading" ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Booking...
                            </>
                        ) : (
                            <>
                                <Calendar size={20} />
                                Confirm Booking
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
    );
}
