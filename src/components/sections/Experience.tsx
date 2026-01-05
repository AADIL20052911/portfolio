"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
    return (
        <Section id="experience" className="py-24">
            <div className="mb-20">
                <h2 className="text-sm md:text-base text-neutral-500 uppercase tracking-[0.2em] mb-4">Professional History</h2>
                <div className="h-px w-full bg-neutral-900"></div>
            </div>

            <div className="flex flex-col gap-12 md:gap-16">
                {portfolioData.experience.map((job, index) => (
                    <motion.div
                        key={job.company}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative pl-8 md:pl-12 border-l-2 border-white/5 hover:border-blue-500/40 hover:bg-gradient-to-r from-white/[0.02] to-transparent hover:translate-x-2 transition-all duration-300 rounded-r-xl py-4"
                    >
                        {/* Hover Accent Line Logic handled by border transition above, plus minimal background bleed */}

                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-4">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-100 transition-colors">
                                    {job.role}
                                </h3>
                                <p className="text-lg text-neutral-400 font-medium group-hover:text-neutral-300 transition-colors">
                                    {job.company}
                                </p>
                            </div>
                            <span className="font-mono text-sm text-neutral-500 bg-white/5 px-3 py-1 rounded border border-white/5 whitespace-nowrap self-start group-hover:border-white/10 group-hover:text-neutral-400 transition-all">
                                {job.period}
                            </span>
                        </div>

                        <ul className="space-y-3 mb-8">
                            {job.description.map((desc, i) => (
                                <li key={i} className="flex gap-4 text-neutral-400 leading-relaxed max-w-3xl">
                                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-neutral-700 flex-shrink-0 group-hover:bg-blue-400 group-hover:shadow-[0_0_8px_rgba(96,165,250,0.6)] transition-all duration-300"></span>
                                    <span className="group-hover:text-neutral-300 transition-colors">{desc}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                            {/* @ts-ignore */}
                            {job.tech && job.tech.map((t) => (
                                <span
                                    key={t}
                                    className="px-2.5 py-1 text-[11px] font-mono text-neutral-500 border border-white/5 rounded-full bg-white/[0.02] group-hover:text-blue-200 group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-all duration-300"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
