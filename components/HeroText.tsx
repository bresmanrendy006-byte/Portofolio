"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function HeroText() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.15 } },
  };
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.p
        variants={item}
        className="text-sm text-neutral-600 dark:text-neutral-300"
      >
        Hi, I&apos;m
      </motion.p>
      <motion.h1
        variants={item}
        className="mt-2 text-4xl font-bold lg:text-5xl"
      >
        Rendy Bresman&nbsp;S
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-300"
      >
        A developer focused on building fast, easy-to-use web products.
      </motion.p>
      <motion.div variants={item} className="mt-6 flex gap-3 text-sm">
        <a
          href="#projects"
          className="rounded-lg bg-black px-4 py-2 font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-neutral-400 px-4 py-2 transition hover:bg-neutral-100 dark:border-neutral-500 dark:hover:bg-neutral-800"
        >
          Contact
        </a>
      </motion.div>
    </motion.div>
  );
}