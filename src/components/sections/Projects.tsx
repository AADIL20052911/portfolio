"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { portfolioData } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
    return (
        <Section id="projects" className="py-32">
            <div className="mb-20">
                <h2 className="text-sm md:text-base text-neutral-500 uppercase tracking-[0.2em] mb-4">Selected Works</h2>
                <div className="h-px w-full bg-neutral-900"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-12 md:gap-y-24">
                {portfolioData.projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className={`group relative flex flex-col p-8 border-l border-white/10 hover:border-white/30 transition-colors duration-500 ${index % 2 === 1 ? "md:mt-24" : ""}`}
                    >
                        {/* Hover Accent Background - subtle */}
                        <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                        <div className="mb-6">
                            <div className="flex justify-between items-start mb-4">
                                {/* @ts-ignore */}
                                {project.tags && project.tags[0] && (
                                    <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-mono text-blue-300/80 bg-blue-500/10 rounded">
                                        {/* @ts-ignore */}
                                        {project.tags[0]}
                                    </span>
                                )}
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1 -m-1 rounded-full hover:bg-white/10 transition-colors"
                                    aria-label={`View ${project.title} on GitHub`}
                                >
                                    <ArrowUpRight className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                                </a>
                            </div>

                            <h3 className="text-3xl font-bold text-neutral-100 mb-2 group-hover:text-white transition-colors">
                                {project.title}
                            </h3>

                            {/* @ts-ignore */}
                            <p className="text-blue-200/60 font-medium italic text-sm mb-6">
                                {/* @ts-ignore */}
                                "{project.impact}"
                            </p>

                            <p className="text-neutral-400 font-light leading-relaxed text-sm md:text-base">
                                {project.description}
                            </p>
                        </div>

                        <div className="mt-auto">
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t, i) => (
                                    <span
                                        key={t}
                                        className="px-2 py-1 text-[11px] font-mono text-neutral-500 border border-white/5 rounded hover:border-white/20 hover:text-neutral-300 transition-colors duration-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
