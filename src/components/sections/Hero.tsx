"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import React from "react";

// Abstract Neural Network Visualization
const AbstractNeuralNetwork = () => {
    // 7 Nodes with wider horizontal spread
    // 9 Nodes with balanced spread
    // 9 Nodes with balanced spread
    const nodes = [
        { x: 30, y: 120, label: "AI" },
        { x: 150, y: 60, label: "Machine Learning" },
        { x: 30, y: 300, label: "Full-Stack" },
        { x: 250, y: 200, label: "Backend Systems" },
        { x: 160, y: 340, label: "Databases" },
        { x: 360, y: 80, label: "Architecture" },
        { x: 430, y: 140, label: "APIs" },
        { x: 360, y: 320, label: "Security" },
        { x: 450, y: 280, label: "Cloud & Deployment" },
    ];

    // Interconnected mesh
    const connections = [
        [0, 1], [0, 2], [0, 3],
        [1, 3], [1, 5],
        [2, 3], [2, 4],
        [3, 4], [3, 5], [3, 6], [3, 7],
        [4, 7],
        [5, 6],
        [6, 8],
        [7, 8]
    ];

    return (
        <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden cursor-default select-none">
            {/* Increased viewBox width for wider horizontal spread */}
            <svg className="w-full h-full text-neutral-800" viewBox="0 0 800 400">
                {/* Connections */}
                {connections.map(([start, end], i) => (
                    <motion.line
                        key={i}
                        x1={nodes[start].x}
                        y1={nodes[start].y}
                        x2={nodes[end].x}
                        y2={nodes[end].y}
                        stroke="currentColor"
                        strokeWidth="1"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.2 }}
                        transition={{ duration: 2, delay: i * 0.1, ease: "easeInOut" }}
                    />
                ))}

                {/* Nodes */}
                {nodes.map((node, i) => (
                    <g key={i}>
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="4"
                            fill="currentColor"
                            className="text-neutral-500"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                        />
                        {/* Subtle Glow / Pulse */}
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="4"
                            stroke="currentColor"
                            strokeWidth="1"
                            fill="transparent"
                            className="text-neutral-600"
                            initial={{ scale: 1, opacity: 0.2 }}
                            animate={{ scale: 3, opacity: 0 }}
                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
                        />
                        {/* Labels - positioned to avoid overlap */}
                        {node.label && (
                            <motion.text
                                x={node.x + 12}
                                y={node.y + 4}
                                fill="currentColor"
                                className="text-[10px] font-mono uppercase tracking-widest text-neutral-400"
                                initial={{ opacity: 0, x: node.x + 5 }}
                                animate={{ opacity: 1, x: node.x + 12 }}
                                transition={{ duration: 0.8, delay: 1.2 + i * 0.1 }}
                            >
                                {node.label}
                            </motion.text>
                        )}
                    </g>
                ))}
            </svg>
        </div>
    );
};

export default function Hero() {
    return (
        <Section id="about" className="min-h-screen flex items-center py-20">
            {/* strictly align with Navbar: px-6 md:px-8 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">

                {/* Left Column: Editorial Content */}
                <div className="md:pr-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Badge to match reference layout */}
                        <div className="inline-block px-3 py-1 mb-6 border border-neutral-800 rounded-full bg-neutral-900/50">
                            <span className="text-xs font-mono text-neutral-400 tracking-widest uppercase">
                                AI & Software Engineer
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tighter text-white mb-8">
                            Engineering <br />
                            <span className="text-neutral-500">Intelligence.</span>
                        </h1>

                        <p className="text-lg text-neutral-400 font-light leading-relaxed mb-10 max-w-lg">
                            I am Aadil, an engineer obsessed with clarity. I architect digital ecosystems where logic meets intuition, building scalable backend systems that solve complex problems.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full hover:bg-neutral-200 transition-colors duration-300 text-sm font-medium tracking-wide"
                            >
                                View Work
                                <span>→</span>
                            </a>
                            <a
                                href="/resume/714023243081_MOHAMED_AADIL_A.pdf"
                                download="Aadil_Resume.pdf"
                                target="_blank"
                                className="inline-flex items-center gap-2 px-8 py-4 border border-neutral-800 rounded-full text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors duration-300 text-sm font-medium tracking-wide"
                            >
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Abstract Visual - Expanded */}
                <div className="relative flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.2 }}
                        className="w-full"
                    >
                        <AbstractNeuralNetwork />
                    </motion.div>
                </div>
            </div>
        </Section>
    );
}
