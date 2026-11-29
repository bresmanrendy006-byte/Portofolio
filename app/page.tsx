import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <section>
        <p className="text-sm text-neutral-500">Halo, saya</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Rendy Bresman S</h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
          Developer yang fokus membangun produk web yang cepat dan mudah
          digunakan.
        </p>
      </section>

      <section id="projects" className="mt-20 scroll-mt-20">
        <h2 className="text-2xl font-semibold">Proyek Pilihan</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section id="contact" className="mt-20 scroll-mt-20">
        <h2 className="text-2xl font-semibold">Kontak</h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400">
          Tertarik berkolaborasi? Hubungi saya lewat email atau GitHub.
        </p>
        <div className="mt-4 flex gap-4">
          <a href="mailto:bresmanrendy006@gmail.com" className="underline">
            Email
          </a>
          <a
            href="https://github.com/bresmanrendy006-byte"
            className="underline"
          >
            GitHub
          </a>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}