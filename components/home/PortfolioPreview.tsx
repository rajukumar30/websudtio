"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { staggerContainer, slideUp } from "@/lib/animations";

// Define project type
interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    demoUrl?: string;
}

// Sample projects - replace with real data later
const featuredProjects: Project[] = [
    {
        id: "1",
        title: "Modern Portfolio",
        category: "Portfolio Website",
        description: "Clean and elegant portfolio showcase for a creative professional",
        image: "/portfolio-mockup.png",
        demoUrl: "#",
    },
    {
        id: "2",
        title: "Business Landing",
        category: "Landing Page",
        description: "High-converting landing page for a local business",
        image: "/business-mockup.png",
        demoUrl: "#",
    },
    {
        id: "3",
        title: "E-commerce Store",
        category: "Business Website",
        description: "Modern e-commerce platform with smooth UX",
        image: "/ecommerce-mockup.png",
        demoUrl: "#",
    },
];

export function PortfolioPreview() {
    return (
        <SectionWrapper className="bg-charcoal-950">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.div variants={slideUp} className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Recent <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        See what we've built for our clients
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {featuredProjects.map((project, index) => (
                        <motion.div key={project.id} variants={slideUp}>
                            <Card className="overflow-hidden p-0 h-full flex flex-col group">
                                {/* Project Image Placeholder */}
                                <div className="relative w-full h-48 bg-charcoal-800 flex items-center justify-center overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                    {project.demoUrl && (
                                        <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <ExternalLink className="text-gold-500" size={32} />
                                        </div>
                                    )}
                                </div>

                                {/* Project Info */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <span className="text-sm text-gold-500 mb-2">{project.category}</span>
                                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-gray-400 mb-4 flex-1">{project.description}</p>

                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            className="text-gold-500 hover:text-gold-400 transition-colors inline-flex items-center gap-2"
                                        >
                                            View Project <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div variants={slideUp} className="text-center">
                    <Button variant="secondary" size="lg" href="/projects">
                        View All Projects
                    </Button>
                </motion.div>
            </motion.div>
        </SectionWrapper>
    );
}
