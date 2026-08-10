"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Container } from "../container";
import { Section } from "../section";
import Tag from "../tag";
import { steps } from "@/services/landing/data/steps";
import { Step } from "../step";

export function HowItWorks() {
    const sectionRef = useRef<HTMLElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const timelineHeight = useTransform(
        smoothProgress,
        [0.2, 0.75],
        ["0%", "100%"],
    );

    return (
        <Section id="how-it-works" ref={sectionRef} className="relative py-32">
            <Container>
                {/* Header */}
                <div className="mx-auto mb-32 max-w-3xl text-center">
                    <Tag>كيف يعمل Nuvi؟</Tag>

                    <h3 className="mt-6 text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-6xl">
                        ابدأ في <span className="text-lime-400">إدارة</span>{" "}
                        عيادتك
                        <br />
                        بخطوات بسيطة
                    </h3>

                    <p className="mt-6 text-lg text-white/60">
                        صمّم طريقة عمل تناسب عيادتك، واترك{" "}
                        <span className="font-bold text-lime-400/70">Nuvi</span>{" "}
                        يتولى تنظيم التفاصيل اليومية.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Center line */}
                    <div className="absolute right-4 md:right-auto md:left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />

                    {/* Animated progress */}
                    <motion.div
                        style={{ height: timelineHeight }}
                        className="absolute right-4 md:right-auto md:left-1/2 top-0 w-0.5 -translate-x-1/2 bg-lime-400 md:block"
                    />

                    <div className="space-y-32 md:space-y-48">
                        {steps.map((step, index) => (
                            <Step
                                key={step.number}
                                step={step}
                                index={index}
                                progress={smoothProgress}
                                stepsCount={steps.length}
                            />
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
