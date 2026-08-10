"use client";

import { cn } from "@/lib/utils";
import { StepType } from "@/services/landing/data/steps";
import { MotionValue, useTransform, motion } from "motion/react";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import Image from "next/image";

export function Step({
    step,
    index,
    progress,
    stepsCount,
}: {
    step: StepType;
    index: number;
    progress: MotionValue<number>;
    stepsCount: number;
}) {
    const start = index / stepsCount;
    const end = (index + 1) / stepsCount;

    const opacity = useTransform(
        progress,
        [start - 0.1, start, end, end + 0.1],
        [0.45, 1, 1, 0.45],
    );

    const scale = useTransform(
        progress,
        [start - 0.1, start, end, end + 0.1],
        [0.95, 1, 1, 0.95],
    );

    return (
        <div className="relative grid min-h-100 grid-cols-1 items-center md:grid-cols-2 md:gap-24">
            {/* Timeline dot */}
            <motion.div
                style={{ scale }}
                className="absolute flex right-4 md:right-auto md:left-1/2 top-1/2 z-20 size-5 translate-x-1/2 md:-translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-neutral-950 bg-lime-400"
            />

            {/* Left */}
            <div
                className={cn(
                    "mr-10 md:mr-0",
                    step.side === "left" ? "md:pr-20" : "md:pl-20",
                )}
            >
                {step.side === "left" ? (
                    <StepContent step={step} opacity={opacity} align="left" />
                ) : (
                    <StepVisual step={step} opacity={opacity} />
                )}
            </div>

            {/* Right */}
            <div
                className={cn(
                    "mr-10 md:mr-0",
                    step.side === "right" ? "md:pl-20" : "md:order-2 md:pr-20",
                )}
            >
                {step.side === "right" ? (
                    <StepContent step={step} opacity={opacity} align="right" />
                ) : (
                    <StepVisual step={step} opacity={opacity} />
                )}
            </div>
        </div>
    );
}

function StepContent({
    step,
    opacity,
    align,
}: {
    step: StepType;
    opacity: MotionValue<number>;
    align: "left" | "right";
}) {
    return (
        <motion.div
            style={{ opacity }}
            className={cn(
                "max-w-lg text-right",
                align === "right" ? "md:text-right md:ml-auto" : "md:text-left",
            )}
        >
            <span className="text-4xl font-medium tracking-widest text-lime-400">
                {step.number}
            </span>

            <h4 className="mt-4 text-3xl font-medium text-white lg:text-4xl">
                {step.title}
            </h4>

            <p className="mt-4 text-lg leading-relaxed text-white/50">
                {step.description}
            </p>
        </motion.div>
    );
}

function StepVisual({
    step,
    opacity,
}: {
    step: StepType;
    opacity: MotionValue;
}) {
    return (
        <motion.div
            style={{
                opacity,
                scale: useTransform(opacity, [0.45, 1], [0.96, 1]),
            }}
            className="relative"
        >
            {/* Main showcase */}
            <Dialog>
                <DialogTrigger
                    render={
                        <button className="block w-full cursor-zoom-in overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 p-2 shadow-2xl">
                            <Image
                                src={step.image}
                                alt={step.title}
                                width={1600}
                                height={1000}
                                className="h-auto w-full rounded-2xl"
                            />
                        </button>
                    }
                />

                <DialogContent className=" flex h-dvh w-dvw max-w-none items-center justify-center border-none bg-black/90 p-4 shadow-none">
                    <Image
                        src={step.image}
                        alt={step.title}
                        width={2400}
                        height={1600}
                        className=" max-h-[90dvh] max-w-[95vw] h-auto w-auto object-contain"
                    />
                </DialogContent>
            </Dialog>

            {/* Floating showcase */}
            {step.secondImage && (
                <Dialog>
                    <DialogTrigger
                        render={
                            <button className="absolute -bottom-10 left-1/2 z-10 w-[42%] -translate-x-1/2 cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-neutral-900/90 p-1 shadow-xl backdrop-blur-sm">
                                <Image
                                    src={step.secondImage}
                                    alt={`${step.title}-2`}
                                    width={800}
                                    height={600}
                                    className="h-auto w-full rounded-lg"
                                />
                            </button>
                        }
                    />

                    <DialogContent className="flex h-dvh w-dvw max-w-none items-center justify-center border-none bg-black/90 p-4 shadow-none">
                        <Image
                            src={step.image}
                            alt={`${step.title}-2`}
                            width={2400}
                            height={1600}
                            className="max-h-[90dvh] max-w-[95vw] h-auto w-auto object-contain"
                        />
                    </DialogContent>
                </Dialog>
            )}
        </motion.div>
    );
}
