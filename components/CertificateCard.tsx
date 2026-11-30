"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Certificate } from "@/lib/certificates";

export default function CertificateCard({ cert }: { cert: Certificate }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="rounded-xl border border-neutral-200 p-4 transition hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge certificate ${cert.title}`}
          className="group block w-full text-left"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-900">
            <Image
              src={cert.image}
              alt={`Certificate ${cert.title}`}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-contain transition duration-300 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-3 font-semibold">{cert.title}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {cert.issuer} &middot; {cert.year}
          </p>
          <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
            Click to enlarge
          </p>
        </button>

        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm underline"
          >
            Verify credential
          </a>
        )}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(false)}
        >
          <Image
            src={cert.image}
            alt={`Certificate ${cert.title}`}
            width={1600}
            height={1131}
            className="h-auto max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-black"
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}