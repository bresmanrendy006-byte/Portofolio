"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block rounded-xl border border-neutral-200 p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800"
      >
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          {project.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-neutral-100 px-3 py-1 text-xs dark:bg-neutral-800"
            >
              {tech}
            </li>
          ))}
        </ul>
      </Link>
    </motion.div>
  );
}