import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/#projects"
        className="text-sm text-neutral-500 hover:underline"
      >
        &larr; Kembali
      </Link>

      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{project.title}</h1>
      <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
        {project.summary}
      </p>
      {project.context && (
        <p className="mt-3 text-sm text-neutral-500">{project.context}</p>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-neutral-100 px-3 py-1 text-xs dark:bg-neutral-800"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4 text-sm">
        {project.demoUrl && (
          <a href={project.demoUrl} className="underline">
            Live Demo
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} className="underline">
            Repository
          </a>
        )}
      </div>

      {project.images && project.images.length > 0 && (
        <div className="mt-10 flex gap-4 overflow-x-auto pb-2">
          {project.images.map((img) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              className="h-[420px] w-auto shrink-0 rounded-xl border border-neutral-200 dark:border-neutral-800"
            />
          ))}
        </div>
      )}

      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-semibold">Masalah</h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          {project.problem}
        </p>
      </section>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-semibold">Solusi</h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          {project.solution}
        </p>
      </section>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-semibold">Keputusan Teknis</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-neutral-600 dark:text-neutral-400">
          {project.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-xl font-semibold">Hasil</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-neutral-600 dark:text-neutral-400">
          {project.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}