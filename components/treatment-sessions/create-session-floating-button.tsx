"use client";

import { Plus } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
// import { CreateSessionFormDialog } from "./table/form/create-session-form-dialog";

export function CreateSessionFloatingButton() {
    return (
        <div
            className="
                fixed bottom-10 left-10 z-50
                [&_button]:size-14
                [&_button]:rounded-full
                [&_button]:p-0
                [&_button]:shadow-lg
                [&_button]:transition-transform
                [&_button]:duration-300
                [&_button:hover]:scale-110
            "
        >
            <Tooltip>
                <TooltipTrigger
                    render={(props) => (
                        <span {...props}>
                            {/* <CreateSessionFormDialog> */}
                            <Plus className="size-6" />
                            {/* </CreateSessionFormDialog> */}
                        </span>
                    )}
                />

                <TooltipContent side="right">بدء جلسة جديدة</TooltipContent>
            </Tooltip>
        </div>
    );
}
