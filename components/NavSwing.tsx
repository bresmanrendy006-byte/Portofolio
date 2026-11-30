"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function NavSwing() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-6 top-full hidden w-9 sm:block"
    >
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        animate={reduce ? undefined : { rotate: [-7, 7, -7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/character/swing.webp"
          alt=""
          width={502}
          height={900}
          sizes="36px"
          loading="lazy"
          className="h-auto w-full drop-shadow-md"
        />
      </motion.div>
    </div>
  );
}