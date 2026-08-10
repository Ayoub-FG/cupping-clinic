"use client";
import {
    AnimationPlaybackControlsWithThen,
    motion,
    useAnimate,
} from "motion/react";
import { useEffect, useRef } from "react";

export function CallToAction() {
    const [scope, animate] = useAnimate();
    const animation = useRef<AnimationPlaybackControlsWithThen>(null);

    useEffect(() => {
        animation.current = animate(
            scope.current,
            { x: "50%" },
            {
                duration: 20,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
            },
        );
    }, [animate, scope]);
    return (
        <section className="py-24 overflow-hidden">
            <div className="overflow-x-clip p-4 flex">
                <motion.div
                    ref={scope}
                    className="flex flex-none gap-16 pr-16 items-center font-medium"
                    onMouseEnter={() =>
                        animation.current && (animation.current.speed = 0.5)
                    }
                    onMouseLeave={() =>
                        animation.current && (animation.current.speed = 1)
                    }
                >
                    {Array.from({ length: 10 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex gap-10 items-center font-medium cursor-pointer group"
                        >
                            <span className="text-lime-400 text-4xl">
                                &#10038;
                            </span>
                            <p className="text-white text-7xl transition-all duration-300 group-hover:text-lime-400">
                                اطلب فترة تجريبية مجانا
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
