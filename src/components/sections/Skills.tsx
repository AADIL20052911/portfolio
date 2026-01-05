"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
    return (
        <Section id="skills" className="py-24">
            <div className="mb-20">
                <h2 className="text-sm md:text-base text-gray-500 uppercase tracking-[0.2em] mb-4">Functional Expertise</h2>
                <div className="h-px w-full bg-neutral-900"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {portfolioData.skills.map((skillGroup, index) => (
                    <motion.div
                        key={skillGroup.category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                        className="group relative bg-white/[0.03] backdrop-blur-sm border border-white/5 p-8 md:p-10 rounded-3xl flex flex-col justify-between hover:border-white/10 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-black/50 transition-all duration-500 hover:-translate-y-2"
                    >
                        {/* Soft Inner Glow */}
                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.02] transition-colors duration-500 rounded-3xl pointer-events-none" />

                        <div className="relative z-10 mb-10">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold text-white tracking-tight">{skillGroup.category}</h3>
                                {/* @ts-ignore */}
                                {skillGroup.label && (
                                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-mono uppercase tracking-wider text-neutral-500 group-hover:text-neutral-400 group-hover:border-white/10 transition-colors">
                                        {/* @ts-ignore */}
                                        {skillGroup.label}
                                    </span>
                                )}
                            </div>

                            <p className="text-sm text-neutral-400 leading-relaxed font-light max-w-sm mb-6">
                                {/* @ts-ignore */}
                                {skillGroup.description}
                            </p>

                            <div className="h-px w- full bg-gradient-to-r from-neutral-800 to-transparent"></div>
                        </div>

                        <div className="relative z-10">
                            <ul className="flex flex-wrap gap-2">
                                {skillGroup.items.map((item, i) => (
                                    <motion.li
                                        key={item}
                                        initial={{ opacity: 0.8 }}
                                        whileHover={{ scale: 1.05 }}
                                        className="px-3 py-1.5 bg-neutral-900/50 border border-white/5 rounded-lg text-xs font-medium text-neutral-400 group-hover:text-neutral-200 group-hover:border-white/10 group-hover:bg-white/5 transition-all duration-300 cursor-default"
                                    >
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
