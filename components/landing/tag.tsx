import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export default function Tag({
    children,
    className,
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                "border text-sm uppercase font-medium border-lime-400 text-lime-400 px-4 py-1 rounded-full inline-flex gap-2 items-center",
                className,
            )}
        >
            <span className="">&#10035;</span>
            <span className="text-sm">{children}</span>
        </div>
    );
}
