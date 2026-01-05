"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Code2 } from "lucide-react";

export default function Contact() {
    return (
        <Section id="contact" className="py-24 md:py-32">
            <div className="mb-20">
                <h2 className="text-sm md:text-base text-neutral-500 uppercase tracking-[0.2em] mb-4">Get In Touch</h2>
                <div className="h-px w-full bg-neutral-900"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
            >
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
                    Ready to build the future?
                </h3>

                <div className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed mb-12">
                    <p className="mb-8">
                        I am engaged in designing systems that are as intuitive as they are robust. Whether you have an ambitious idea to launch or an existing architecture that needs refinement, I am always open to discussing how we can drive meaningful impact together.
                    </p>

                    <div className="flex flex-col md:flex-row gap-2 md:gap-8 text-base md:text-lg font-medium">
                        <span className="text-neutral-500">Drop me a line:</span>
                        <div className="flex gap-6">
                            <a
                                href={`mailto:${portfolioData.social.email}`}
                                className="text-neutral-200 hover:text-white transition-colors border-b border-neutral-700 hover:border-white pb-0.5"
                            >
                                {portfolioData.social.email}
                            </a>
                            <span className="text-neutral-700 hidden md:inline">/</span>
                            <a
                                href={`https://wa.me/${portfolioData.social.whatsapp.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-200 hover:text-white transition-colors border-b border-neutral-700 hover:border-white pb-0.5"
                            >
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>

                <div className="flex gap-8">
                    <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors">
                        <Github className="w-6 h-6" />
                    </a>
                    <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-blue-400 transition-colors">
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a href={portfolioData.social.leetcode} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-amber-500 transition-colors">
                        <Code2 className="w-6 h-6" />
                    </a>
                </div>
            </motion.div>
        </Section>
    );
}
