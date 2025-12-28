"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { projects } from "@/data/projects";
import { staggerContainer, slideUp } from "@/lib/animations";

export default function ProjectsPage() {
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
                            Our <span className="gradient-text">Projects</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Explore our portfolio of successful web development projects
                        </p>
                    </motion.div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div key={project.id} variants={slideUp}>
                                <Card className="overflow-hidden p-0 h-full flex flex-col group">
                                    {/* Project Image Placeholder */}
                                    <div className="relative w-full h-56 bg-charcoal-800 flex items-center justify-center overflow-hidden">
                                        <div className="text-gray-600 text-sm">Project Screenshot</div>
                                        {project.demoUrl && (
                                            <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <ExternalLink className="text-gold-500" size={40} />
                                            </div>
                                        )}
                                    </div>

                                    {/* Project Info */}
                                    <div className="p-6 flex-1 flex flex-col">
                                        <span className="text-sm text-gold-500 mb-2">{project.category}</span>
                                        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>

                                        {/* Problem & Solution */}
                                        <div className="mb-4 flex-1">
                                            <div className="mb-3">
                                                <h4 className="text-sm font-semibold text-gray-400 mb-1">Problem:</h4>
                                                <p className="text-gray-300 text-sm">{project.problemStatement}</p>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-400 mb-1">Solution:</h4>
                                                <p className="text-gray-300 text-sm">{project.solution}</p>
                                            </div>
                                        </div>

                                        {/* Tech Stack */}
                                        <div className="mb-4">
                                            <h4 className="text-sm font-semibold text-gray-400 mb-2">Tech Stack:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.techStack.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 bg-gold-500/10 text-gold-500 text-xs rounded-full"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* View Project Link */}
                                        {project.demoUrl && (
                                            <a
                                                href={project.demoUrl}
                                                className="text-gold-500 hover:text-gold-400 transition-colors inline-flex items-center gap-2 font-semibold"
                                            >
                                                Live Preview <ExternalLink size={16} />
                                            </a>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
