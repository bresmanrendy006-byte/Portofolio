import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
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
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <p className="mt-4 text-neutral-600 dark:text-neutral-400">
        {project.summary}
      </p>
      <div className="mt-8 flex gap-4">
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
    </main>
  );
}