"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export default function HeroScene() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  // Parallax scroll: lapisan depan bergerak paling jauh
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const frontY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // Parallax kursor (hanya mouse)
  const px = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20, mass: 0.6 });
  const bgX = useTransform(sx, (v) => v * 4);
  const midX = useTransform(sx, (v) => v * 10);
  const frontX = useTransform(sx, (v) => v * 18);

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth - 0.5) * 2);
    };
    const reset = () => px.set(0);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reduce, px]);

  // scale-110 memberi ruang agar tepi tidak terlihat saat lapisan bergeser
  const layer = "absolute inset-0 scale-110";
  const img = "object-cover object-right-bottom";
  const sizes = "(min-width: 896px) 896px, 100vw";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl dark:brightness-[0.4]"
    >
      <motion.div
        className={layer}
        style={reduce ? undefined : { x: bgX, y: bgY }}
      >
        <Image
          src="/scene/scene-bg.webp"
          alt=""
          fill
          priority
          sizes={sizes}
          className={img}
        />
      </motion.div>

      <motion.div
        className={`${layer} mix-blend-multiply`}
        style={reduce ? undefined : { x: midX, y: midY }}
      >
        <Image
          src="/scene/scene-mid.webp"
          alt=""
          fill
          sizes={sizes}
          className={img}
        />
      </motion.div>

      <motion.div
        className={`${layer} mix-blend-multiply`}
        style={reduce ? undefined : { x: frontX, y: frontY }}
      >
        <Image
          src="/scene/scene-front.webp"
          alt=""
          fill
          sizes={sizes}
          className={img}
        />
      </motion.div>

      <div className="absolute inset-0 hidden bg-gradient-to-r from-black/50 via-black/20 to-transparent dark:block" />
    </div>
  );
}