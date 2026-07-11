// fixed-add-patient-button.tsx
"use client";

import { Button } from "@/components/ui/button";
import { UserPlus2 } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { CreatePatientTrigger } from "./create-patient-trigger copy";

export function FixedAddPatientButton() {
    return (
        <CreatePatientTrigger>
            {(onClick) => (
                <Tooltip>
                    <TooltipTrigger
                        render={(props) => (
                            <Button
                                {...props}
                                onClick={onClick}
                                size="icon"
                                aria-label="إضافة مريض"
                                className="fixed bottom-10 left-10 z-50 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 hover:bg-primary/90 transition-all duration-300"
                            >
                                <UserPlus2 className="size-6" />
                            </Button>
                        )}
                    />
                    <TooltipContent side="right">إضافة مريض</TooltipContent>
                </Tooltip>
            )}
        </CreatePatientTrigger>
    );
}
