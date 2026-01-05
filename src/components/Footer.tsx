import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Mail, Phone, Code2 } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-8 text-center bg-slate-950 pb-16 md:pb-8">
            <div className="flex justify-center gap-6 mb-4 md:hidden">
                {/* Mobile icons since side ones might be hidden */}
                <a href={portfolioData.social.github} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <Github className="w-5 h-5" />
                </a>
                <a href={portfolioData.social.linkedin} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <Linkedin className="w-5 h-5" />
                </a>
                <a href={portfolioData.social.leetcode} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <Code2 className="w-5 h-5" />
                </a>
                <a href={`mailto:${portfolioData.social.email}`} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <Mail className="w-5 h-5" />
                </a>
                <a href={`https://wa.me/${portfolioData.social.whatsapp.replace(/\D/g, "")}`} className="text-slate-400 hover:text-cyan-400 transition-colors">
                    <Phone className="w-5 h-5" />
                </a>
            </div>
            <p className="text-slate-500 font-mono text-xs hover:text-cyan-400 transition-colors cursor-default">
                Designed & Built by {portfolioData.about.name}
            </p>
        </footer>
    );
}
