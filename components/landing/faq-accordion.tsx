"use client";

import { useState } from "react";
import { FaqType } from "@/services/landing/data/faqs";
import { FaqCard } from "./faq-card";

export default function FaqAccordion({ faqs }: { faqs: FaqType[] }) {
    const [activeFaq, setActiveFaq] = useState<string | null>(null);

    return (
        <div className="flex max-w-xl flex-col gap-4">
            {faqs.map((faq) => (
                <FaqCard
                    key={faq.question}
                    faq={faq}
                    isOpen={activeFaq === faq.question}
                    onToggle={() =>
                        setActiveFaq(
                            activeFaq === faq.question ? null : faq.question,
                        )
                    }
                />
            ))}
        </div>
    );
}
