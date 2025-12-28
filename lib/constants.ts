export const SITE_CONFIG = {
    name: "Aureon Web Studio",
    tagline: "Premium websites for growing brands",
    description: "We design fast, modern websites that help you grow online.",

    // Contact information - UPDATE THESE
    whatsapp: "+919876543210", // Update with actual WhatsApp number
    email: "hello@aureonweb.studio", // Update with actual email
    phone: "+91 98765 43210",

    // Social media - UPDATE THESE
    social: {
        twitter: "https://twitter.com/aureonweb",
        linkedin: "https://linkedin.com/company/aureonweb",
        instagram: "https://instagram.com/aureonweb",
    },

    // WhatsApp pre-filled message
    whatsappMessage: "Hi, I want a website starting at ₹1999.",

    // Pricing
    startingPrice: "₹1999",

    // Services
    services: [
        {
            title: "Static Website",
            price: "₹1999+",
            description: "Perfect for personal brands and simple business needs",
            features: ["1-5 pages", "Responsive design", "Contact form", "Basic SEO"],
        },
        {
            title: "Business Website",
            price: "Custom",
            description: "Professional websites for established businesses",
            features: ["Multiple pages", "CMS integration", "Advanced features", "Full SEO"],
        },
        {
            title: "Portfolio Website",
            price: "₹2999+",
            description: "Showcase your work with style",
            features: ["Project gallery", "About section", "Contact integration", "Modern UI"],
        },
        {
            title: "Landing Pages",
            price: "₹1999+",
            description: "High-converting single-page websites",
            features: ["Optimized for conversion", "Fast loading", "Mobile-first", "A/B testing ready"],
        },
        {
            title: "Redesign & Optimization",
            price: "Custom",
            description: "Modernize your existing website",
            features: ["UI/UX improvements", "Performance optimization", "Mobile optimization", "SEO enhancement"],
        },
    ],

    // What's included in ₹1999 package
    starterPackage: {
        price: "₹1999",
        includes: [
            "1-page static website",
            "Responsive layout (mobile + desktop)",
            "Contact form integration",
            "WhatsApp integration",
            "Basic SEO setup",
            "Clean premium UI design",
            "Fast delivery (3-7 days)",
        ],
        note: "Custom pricing available for larger projects",
    },

    // Why choose us
    benefits: [
        {
            title: "Modern UI/UX",
            description: "Beautiful, user-friendly designs that engage visitors",
            icon: "Sparkles",
        },
        {
            title: "Fast Delivery",
            description: "Quick turnaround times without compromising quality",
            icon: "Zap",
        },
        {
            title: "Mobile-First Design",
            description: "Optimized for all devices and screen sizes",
            icon: "Smartphone",
        },
        {
            title: "SEO Ready",
            description: "Built with search engine optimization in mind",
            icon: "TrendingUp",
        },
        {
            title: "Affordable Pricing",
            description: "Premium quality at accessible prices",
            icon: "DollarSign",
        },
        {
            title: "Friendly Support",
            description: "We're here to help whenever you need us",
            icon: "MessageCircle",
        },
    ],
} as const;
