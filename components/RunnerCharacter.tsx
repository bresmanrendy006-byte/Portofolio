"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const FRAMES = [
  "/character/run1.webp",
  "/character/run2.webp",
  "/character/run3.webp",
  "/character/run4.webp",
];
const STEP_PX = 40; // jarak scroll per pergantian pose
const WIDTH = 48; // px, harus sama dengan w-12

export default function RunnerCharacter() {
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const [flip, setFlip] = useState(false);
  const acc = useRef(0);
  const prevY = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const left = useTransform(
    smooth,
    (v) => `calc(${v * 100}% - ${v * WIDTH}px)`
  );

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - prevY.current;
    if (delta !== 0) setFlip(delta < 0);
    acc.current += Math.abs(delta);
    prevY.current = y;
    if (acc.current >= STEP_PX) {
      const steps = Math.floor(acc.current / STEP_PX);
      acc.current -= steps * STEP_PX;
      setFrame((f) => (f + steps) % FRAMES.length);
    }
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 z-40 hidden w-12 sm:block"
      style={{ left }}
    >
      <div
        className="relative"
        style={{ transform: flip ? "scaleX(-1)" : "none" }}
      >
        {FRAMES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={385}
            height={640}
            sizes="48px"
            loading="lazy"
            className={`h-auto w-full drop-shadow-md ${
              i === 0 ? "relative" : "absolute inset-0"
            } ${i === frame ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </motion.div>
  );
}