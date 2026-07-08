import { ReactNode } from "react";

interface SectionProps {
    title?: string;
    children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
    return (
        <section className="space-y-4">
            {title && (
                <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            )}

            <div>{children}</div>
        </section>
    );
}
