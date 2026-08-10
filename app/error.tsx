"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("ADMIN ROUTE ERROR:", error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
            <div className="text-center">
                <h2 className="text-lg font-semibold">تعذر تحميل الصفحة</h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    حدث خطأ غير متوقع. حاول مرة أخرى.
                </p>

                {error.digest && (
                    <p className="mt-2 text-xs text-muted-foreground">
                        Error: {error.digest}
                    </p>
                )}
            </div>

            <Button onClick={() => reset()}>إعادة المحاولة</Button>
        </div>
    );
}
