import { cn } from "@/lib/utils";

interface FeatureCardProps {
    children?: React.ReactNode;
    title: string;
    description: string;
    className?: string;
}

export default function FeatureCard({
    children,
    title,
    description,
    className,
}: FeatureCardProps) {
    return (
        <div
            className={cn(
                "flex h-full flex-col rounded-3xl border border-white/20 bg-neutral-900 p-4 md:p-6 transition-all duration-500 hover:border-white/40",
                className,
            )}
        >
            <div className="p-2 md:p-4 flex items-center aspect-video">{children}</div>

            <div className="mt-auto space-y-2">
                <h4 className="text-white text-xl md:text-3xl font-medium">{title}</h4>
                <p className="text-white/50">{description} </p>
            </div>
        </div>
    );
}
