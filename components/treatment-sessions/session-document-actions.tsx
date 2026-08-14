"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"; // TODO: confirm base-ui tooltip wrapper name/path
import { Loader2 } from "lucide-react";
import { toast } from "sonner"; // TODO: confirm the toast lib already used elsewhere in the app
import { generateSessionDocumentAction } from "@/actions/documents/session-documents";
import {
    SESSION_DOCUMENT_DEFINITIONS,
    type DocumentAvailabilityContext,
} from "@/lib/documents/config";
import type { DocumentType } from "@prisma/client";
import { router } from "better-auth/api";
import { useRouter } from "next/navigation";

type Props = {
    sessionId: string;
    session: DocumentAvailabilityContext["session"];
};

export function SessionDocumentActions({ sessionId, session }: Props) {
    const [pendingType, setPendingType] = useState<DocumentType | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    function handleGenerate(type: DocumentType) {
        setPendingType(type);
        startTransition(async () => {
            const result = await generateSessionDocumentAction(sessionId, type);

            if (!result.success) {
                toast.error(result.error);
                return;
            }

            setPendingType(null);

            // TODO: decide the download UX — opening in a new tab works for
            // both "view then print" and "save as" flows. Swap for a direct
            // `<a download>` click if a forced download is preferred instead.
            // window.open(result.url, "_blank", "noopener,noreferrer");

            if (result.type === "file") {
                const link = document.createElement("a");
                link.href = `data:application/pdf;base64,${result.base64}`;
                link.download = result.fileName;
                link.click();

                link.remove();
            }

            router.refresh();
        });
    }

    return (
        <div className="flex flex-wrap gap-3">
            {SESSION_DOCUMENT_DEFINITIONS.map((doc) => {
                const available = doc.isAvailable({ session });
                const Icon = doc.icon;
                const loading = isPending && pendingType === doc.type;

                const button = (
                    <Button
                        key={doc.type}
                        variant="outline"
                        disabled={!available || isPending}
                        onClick={() => handleGenerate(doc.type)}
                        className="gap-2"
                    >
                        {loading ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Icon className="size-4" />
                        )}
                        {doc.label}
                    </Button>
                );

                if (available) return button;

                return (
                    <Tooltip key={doc.type}>
                        <TooltipTrigger render={<span tabIndex={0} />}>
                            {button}
                        </TooltipTrigger>
                        <TooltipContent>{doc.unavailableReason}</TooltipContent>
                    </Tooltip>
                );
            })}
        </div>
    );
}
