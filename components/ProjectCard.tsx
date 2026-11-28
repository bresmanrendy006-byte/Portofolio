import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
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
  );
}