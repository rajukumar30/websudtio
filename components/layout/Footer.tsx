import Link from "next/link";
import { Mail, Phone, Linkedin, Twitter, Instagram } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-charcoal-950 border-t border-charcoal-800">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-xl font-bold gradient-text mb-4">
                            {SITE_CONFIG.name}
                        </h3>
                        <p className="text-gray-400 mb-4">{SITE_CONFIG.tagline}</p>
                        <p className="text-gray-400 text-sm">{SITE_CONFIG.description}</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-400 hover:text-gold-500 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="text-gray-400 hover:text-gold-500 transition-colors">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-gold-500 transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center space-x-2 text-gray-400">
                                <Mail size={18} className="text-gold-500" />
                                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-gold-500 transition-colors">
                                    {SITE_CONFIG.email}
                                </a>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <Phone size={18} className="text-gold-500" />
                                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-gold-500 transition-colors">
                                    {SITE_CONFIG.phone}
                                </a>
                            </li>
                        </ul>

                        {/* Social Links */}
                        <div className="flex space-x-4 mt-4">
                            <a
                                href={SITE_CONFIG.social.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                <Twitter size={20} />
                            </a>
                            <a
                                href={SITE_CONFIG.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                <Linkedin size={20} />
                            </a>
                            <a
                                href={SITE_CONFIG.social.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-gold-500 transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-charcoal-800 text-center text-gray-400 text-sm">
                    <p>&copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
