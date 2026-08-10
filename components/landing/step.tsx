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
    opacity: MotionValue<number>;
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
                        <button className="block w-full cursor-zoom-in text-left" />
                    }
                >
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 p-2 shadow-2xl">
                        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/5 bg-neutral-950">
                            <Image
                                src={step.image}
                                alt={step.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </DialogTrigger>

                <DialogContent className="w-full border-none bg-transparent p-0 shadow-none">
                    <div className="relative h-[90vh] w-full">
                        <Image
                            src={step.image}
                            alt=""
                            fill
                            className="object-contain scale-300"
                        />
                    </div>
                </DialogContent>
            </Dialog>

            {/* Floating showcase */}
            {step.secondImage && (
                <Dialog>
                    <DialogTrigger
                        render={
                            <button className="absolute left-1/2 -bottom-10 z-10 w-[42%] -translate-x-1/2 cursor-zoom-in overflow-hidden rounded-xl border border-white/8 bg-neutral-900/80 p-1 shadow-xl backdrop-blur-sm" />
                        }
                    >
                        <Image
                            src={step.secondImage}
                            alt=""
                            className="h-auto w-full rounded-lg"
                        />
                    </DialogTrigger>

                    <DialogContent className="max-w-[95vw] border-none bg-transparent p-0 shadow-none">
                        <div className="relative h-[90vh] w-full">
                            <Image
                                src={step.secondImage}
                                alt=""
                                fill
                                className="object-contain h-auto w-full scale-200"
                            />
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </motion.div>
    );
}
