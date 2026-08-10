import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FaqType } from "@/services/landing/data/faqs";
import { Button } from "../ui/button";

export function FaqCard({
    faq: { answer, question },
    isOpen,
    onToggle,
}: {
    faq: FaqType;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="rounded-3xl border border-white/20 p-6 flex flex-col bg-neutral-900">
            <div
                className="flex justify-between cursor-pointer group"
                onClick={onToggle}
            >
                <p className="text-white/80 text-lg font-semibold">
                    {question}
                </p>

                <Button
                    className="cursor-pointer group-hover:scale-110 transition-all duration-300"
                    size="icon"
                >
                    <Plus
                        className={cn(
                            "size-6 text-lime-400 transition-all duration-300",
                            isOpen && "rotate-135",
                        )}
                    />
                </Button>
            </div>

            <div
                className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
            >
                <div className="overflow-hidden">
                    <p className="pt-4 text-white/50">{answer}</p>
                </div>
            </div>
        </div>
    );
}
