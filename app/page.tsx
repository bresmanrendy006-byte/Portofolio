import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import HeroCharacter from "@/components/HeroCharacter";
import HeroText from "@/components/HeroText";
import CertificatesSection from "@/components/CertificatesSection";
import ContactForm from "@/components/ContactForm";
import HeroScene from "@/components/HeroScene";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <div className="relative isolate p-6 sm:p-10">
        <HeroScene />
        <section className="grid items-center gap-10 sm:grid-cols-2">
          <HeroText />
          <HeroCharacter />
        </section>
      </div>

      <section id="projects" className="mt-20 scroll-mt-20">
        <h2 className="text-2xl font-semibold">Featured Projects</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <CertificatesSection />

      <section id="contact" className="mt-20 scroll-mt-20">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400">
          Interested in collaborating? Send a message using the form below, or
          reach me by email or GitHub.
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <a href="mailto:bresmanrendy006@gmail.com" className="underline">
            bresmanrendy006@gmail.com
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