import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
}

export default function Section({ children, id, className }: SectionProps) {
    return (
        <section id={id} className={cn("py-20 md:py-32", className)}>
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                {children}
            </div>
        </section>
    );
}
