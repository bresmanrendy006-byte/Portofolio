import Image from "next/image";
import { certificates } from "@/lib/certificates";
import CertificateCard from "./CertificateCard";
import Reveal from "./Reveal";

export default function CertificatesSection() {
  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="mt-20 scroll-mt-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Sertifikat</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Bukti proses belajar dan pencapaian saya.
          </p>
        </div>
        <Image
          src="/character/read.webp"
          alt=""
          aria-hidden="true"
          width={502}
          height={900}
          className="hidden h-32 w-auto drop-shadow-lg sm:block"
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal key={c.id} delay={(i % 2) * 0.1}>
            <CertificateCard cert={c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}