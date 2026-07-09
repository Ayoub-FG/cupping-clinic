"use client";

import { Button } from "@/components/ui/button";
import { UserPlus2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

export function FixedAddPatientButton({ onClick }: { onClick?: () => void }) {
    return (
        <Tooltip>
            <TooltipTrigger
                render={(props) => (
                    <Button
                        {...props}
                        onClick={onClick}
                        size="icon"
                        aria-label="إضافة مريض"
                        className="flex justify-center items-center fixed bottom-10 left-10 z-50 p-6 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 cursor-pointer transition-all duration-300 hover:scale-110"
                    >
                        <UserPlus2 className="size-6" />
                    </Button>
                )}
            ></TooltipTrigger>
            <TooltipContent side="right">إضافة مريض</TooltipContent>
        </Tooltip>
    );
}
