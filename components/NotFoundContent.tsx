"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function NotFoundContent() {
  const reduce = useReducedMotion();
  const [fallen, setFallen] = useState(false);

  return (
    <main className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-4xl flex-col items-center justify-center px-6 py-10 text-center">
      <motion.div
        className="w-32 cursor-pointer select-none sm:w-40"
        initial={reduce ? false : { opacity: 0, y: -80, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        onHoverStart={() => setFallen(true)}
        onHoverEnd={() => setFallen(false)}
        onTapStart={() => setFallen(true)}
        onTap={() => setFallen(false)}
      >
        <motion.div
          animate={reduce ? undefined : { rotate: [-2, 2, -2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={fallen ? "/character/fall.webp" : "/character/scared.webp"}
            alt="Rendy's character looking scared because the page was not found"
            width={502}
            height={900}
            priority
            className="h-auto w-full drop-shadow-xl"
          />
        </motion.div>
      </motion.div>

      <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
        Oops, this page doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-neutral-600 dark:text-neutral-400">
        The page you are looking for was not found or has been moved. Let&apos;s
        head back home.
      </p>

      <div className="mt-6 flex gap-3 text-sm">
        <Link
          href="/"
          className="rounded-lg bg-black px-4 py-2 font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
        >
          Back to Home
        </Link>
        <Link
          href="/#projects"
          className="rounded-lg border border-neutral-300 px-4 py-2 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}