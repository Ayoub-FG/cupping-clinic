"use client";

import { cn } from "@/lib/utils";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Section } from "../section";
import { Container } from "../container";
import Tag from "../tag";

const textFirstPart = "عيادتك تستحق إدارة أبسط.";
const text =
    "بدل التنقل بين الدفاتر والجداول والتطبيقات المختلفة، اجمع كل تفاصيل عيادتك في مكان واحد.";
const textLastPart = "وأدر عيادتك بطريقة أكثر احترافية.";

const words = text.split(" ");

export default function Introduction() {
    const scrollTargetRef = useRef<HTMLDivElement>(null);
    const [currentWord, setCurrentWord] = useState(0);

    const { scrollYProgress } = useScroll({
        target: scrollTargetRef,
        offset: ["start end", "end end"],
    });

    const wordIndex = useTransform(scrollYProgress, [0, 1], [0, words.length]);

    useMotionValueEvent(wordIndex, "change", (latest) => {
        setCurrentWord(Math.floor(latest));
    });

    return (
        <Section className="min-h-[150dvh]">
            <Container className="relative">
                <div className="sticky top-0 min-h-dvh flex flex-col items-center justify-center gap-12">
                    <Tag className="text-2xl">مقدمة</Tag>
                    <p className="max-w-6xl text-center text-3xl font-medium leading-[1.8] tracking-normal text-pretty sm:text-4xl md:text-5xl md:leading-[1.7] lg:text-6xl lg:leading-[1.6]">
                        <span className="text-white">{textFirstPart} </span>

                        {words.map((word, i) => (
                            <span
                                key={`${word}-${i}`}
                                className={cn(
                                    "inline transition-all duration-300",
                                    "text-zinc-700",
                                    i < currentWord && "text-white",
                                    i === currentWord &&
                                        "text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]",
                                )}
                            >
                                {word}{" "}
                            </span>
                        ))}

                        <span className="mt-2 block text-lime-400">
                            {textLastPart}
                        </span>
                    </p>
                </div>

                <div ref={scrollTargetRef} className="h-[150vh]" />
            </Container>
        </Section>
    );
}
