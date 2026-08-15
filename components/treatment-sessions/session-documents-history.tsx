"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner"; // TODO: confirm the toast lib already used elsewhere in the app
import { reprintDocumentAction } from "@/actions/documents/session-documents";
import { DOCUMENT_TYPE_LABELS } from "@/lib/documents/config";
import type { Document } from "@prisma/client";

const STATUS_LABELS: Record<
    Document["status"],
    { label: string; variant: "default" | "secondary" | "destructive" }
> = {
    FINAL: { label: "نهائي", variant: "default" },
    DRAFT: { label: "مسودة", variant: "secondary" },
    VOID: { label: "ملغى", variant: "destructive" },
};

export function SessionDocumentsHistory({
    documents,
}: {
    documents: Document[];
}) {
    const [pendingId, setPendingId] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    function handleReprint(documentId: string, type: Document["type"]) {
        setPendingId(documentId);
        startTransition(async () => {
            const result = await reprintDocumentAction(documentId, type);
            setPendingId(null);

            if (!result.success) {
                toast.error(result.error);
                return;
            }
            // if (result.type === "url")
            //     window.open(result.url, "_blank", "noopener,noreferrer");

            if (result.type === "file") {
                const link = document.createElement("a");
                link.href = `data:application/pdf;base64,${result.base64}`;
                link.download = result.fileName;
                link.click();

                link.remove();
            }
        });
    }

    return (
        <div>
            <Separator className="mb-4" />
            <p className="text-sm font-medium mb-3 text-muted-foreground">
                المستندات الصادرة سابقًا
            </p>

            <div className="space-y-2">
                {documents.map((document) => {
                    const loading = isPending && pendingId === document.id;

                    return (
                        <div
                            key={document.id}
                            className="flex items-center justify-between rounded-lg border px-4 py-2.5"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="text-sm font-medium truncate">
                                    {DOCUMENT_TYPE_LABELS[document.type]} ·{" "}
                                    {document.documentNumber}
                                </span>
                                <Badge
                                    variant={
                                        STATUS_LABELS[document.status].variant
                                    }
                                    className="shrink-0"
                                >
                                    {STATUS_LABELS[document.status].label}
                                </Badge>
                            </div>

                            <Button
                                size="sm"
                                variant="ghost"
                                disabled={
                                    isPending || document.status === "VOID"
                                }
                                onClick={() =>
                                    handleReprint(document.id, document.type)
                                }
                                className="gap-2 shrink-0"
                            >
                                {loading ? (
                                    <Loader2 className="size-4 animate-spin" />
                                ) : (
                                    <Download className="size-4" />
                                )}
                                تحميل
                            </Button>
                        </div>
                    );
                })}
            </div>

            {/* TODO: add pagination or a "show more" if a session can realistically
            accumulate many documents (unlikely, but keep this from growing unbounded). */}
        </div>
    );
}
