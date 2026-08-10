import { ReactNode } from "react";

interface SectionProps {
    title?: string;
    children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
    return (
        <section className="min-w-0">
            {title && <h2 className="mb-4 text-lg font-semibold">{title}</h2>}

            <div className="min-w-0">{children}</div>
        </section>
    );
}
