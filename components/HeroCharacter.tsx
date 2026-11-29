"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function HeroCharacter() {
  const reduce = useReducedMotion();
  const [excited, setExcited] = useState(false);

  return (
    <motion.div
      className="relative mx-auto w-44 cursor-pointer select-none sm:w-56"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onHoverStart={() => setExcited(true)}
      onHoverEnd={() => setExcited(false)}
      onTapStart={() => setExcited(true)}
      onTap={() => setExcited(false)}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={excited ? "/character/cheer.webp" : "/character/wave.webp"}
          alt="Karakter Rendy"
          width={502}
          height={900}
          priority
          className="h-auto w-full drop-shadow-xl"
        />
      </motion.div>
    </motion.div>
  );
}