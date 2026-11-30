"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const MAX_X = 14; // px
const MAX_Y = 8; // px
const MAX_ROTATE = 4; // derajat

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

export default function HeroCharacter() {
  const reduce = useReducedMotion();
  const [excited, setExcited] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Target mentah, lalu dihaluskan dengan spring
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const targetRotate = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.5 };
  const x = useSpring(targetX, spring);
  const y = useSpring(targetY, spring);
  const rotate = useSpring(targetRotate, spring);

  useEffect(() => {
    if (reduce) return;
    // Hanya perangkat dengan mouse/trackpad
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const reset = () => {
      targetX.set(0);
      targetY.set(0);
      targetRotate.set(0);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const nx = clamp((e.clientX - cx) / (window.innerWidth / 2));
      const ny = clamp((e.clientY - cy) / (window.innerHeight / 2));
      targetX.set(nx * MAX_X);
      targetY.set(ny * MAX_Y);
      targetRotate.set(nx * MAX_ROTATE);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [reduce, targetX, targetY, targetRotate]);

  return (
    <motion.div
      ref={rootRef}
      className="relative isolate mx-auto w-44 cursor-pointer select-none sm:w-56"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onHoverStart={() => setExcited(true)}
      onHoverEnd={() => setExcited(false)}
      onTapStart={() => setExcited(true)}
      onTap={() => setExcited(false)}
    >
      {/* Glow gradien di belakang karakter */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[85%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.28),rgba(236,72,153,0.14)_55%,transparent_100%)] dark:bg-[radial-gradient(closest-side,rgba(99,102,241,0.42),rgba(236,72,153,0.22)_55%,transparent_100%)]"
        animate={
          reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Lapisan ikut kursor */}
      <motion.div style={reduce ? undefined : { x, y, rotate }}>
        {/* Lapisan mengambang */}
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={excited ? "/character/cheer.webp" : "/character/wave.webp"}
            alt="Rendy's character"
            width={502}
            height={900}
            sizes="(min-width: 640px) 224px, 176px"
            priority
            className="h-auto w-full drop-shadow-xl"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}