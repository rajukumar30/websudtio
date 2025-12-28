// Projects data - Replace with real project information
export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    longDescription: string;
    image: string;
    demoUrl?: string;
    techStack: string[];
    problemStatement: string;
    solution: string;
}

export const projects: Project[] = [
    {
        id: "1",
        title: "Modern Portfolio Website",
        category: "Portfolio Website",
        description: "Clean and elegant portfolio showcase for a creative professional",
        longDescription: "A fully responsive portfolio website designed to showcase creative work with style and elegance. Features smooth animations and an intuitive user interface.",
        image: "/portfolio-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
        problemStatement: "The client needed a professional portfolio to showcase their design work and attract potential clients.",
        solution: "We created a modern, minimalist portfolio with smooth animations, project galleries, and an easy-to-navigate interface that highlights their creative work.",
    },
    {
        id: "2",
        title: "Business Landing Page",
        category: "Landing Page",
        description: "High-converting landing page for a local business",
        longDescription: "A conversion-optimized landing page designed to drive leads and conversions for a growing local business.",
        image: "/business-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "React Hook Form"],
        problemStatement: "The business needed an online presence to generate leads and attract new customers.",
        solution: "We built a high-converting landing page with clear CTAs, service showcases, and integrated contact forms to capture leads effectively.",
    },
    {
        id: "3",
        title: "E-commerce Platform",
        category: "Business Website",
        description: "Modern e-commerce platform with smooth UX",
        longDescription: "A full-featured e-commerce website with product management, shopping cart, and secure checkout process.",
        image: "/ecommerce-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "Stripe", "MongoDB"],
        problemStatement: "The client wanted to sell products online with a seamless shopping experience.",
        solution: "We developed a complete e-commerce solution with product catalogs, secure payments, and an admin dashboard for easy management.",
    },
    {
        id: "4",
        title: "Restaurant Website",
        category: "Business Website",
        description: "Appetizing website for a local restaurant with online ordering",
        longDescription: "A visually appealing restaurant website featuring menu displays, online reservations, and ordering capabilities.",
        image: "/portfolio-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "Google Maps API"],
        problemStatement: "The restaurant needed an online presence to showcase their menu and accept reservations.",
        solution: "We created a beautiful, mobile-friendly website with menu galleries, location integration, and online booking functionality.",
    },
    {
        id: "5",
        title: "Fitness Studio Website",
        category: "Business Website",
        description: "Dynamic website for a fitness studio with class schedules",
        longDescription: "An engaging website for a fitness studio featuring class schedules, trainer profiles, and membership information.",
        image: "/business-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "Calendar Integration"],
        problemStatement: "The fitness studio wanted to attract new members and showcase their facilities and classes.",
        solution: "We built an energetic, motivating website with class schedules, trainer bios, and membership sign-up forms.",
    },
    {
        id: "6",
        title: "Educational Platform",
        category: "Portfolio Website",
        description: "Online learning platform for course creators",
        longDescription: "A comprehensive educational platform allowing instructors to create and sell online courses.",
        image: "/ecommerce-mockup.png",
        demoUrl: "#",
        techStack: ["Next.js", "Tailwind CSS", "Video Streaming", "Payment Gateway"],
        problemStatement: "The educator needed a platform to host and sell their courses online.",
        solution: "We developed a full-featured learning management system with video hosting, progress tracking, and secure course access.",
    },
];
