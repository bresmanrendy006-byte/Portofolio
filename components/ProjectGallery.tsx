"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Img = { src: string; alt: string; width: number; height: number };

export default function ProjectGallery({ images }: { images: Img[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, prev, next]);

  return (
    <>
      <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2">
          {images.map((img, i) => {
          const landscape = img.width > img.height;
          return (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Enlarge: ${img.alt}`}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
              whileHover={reduce ? undefined : { y: -6 }}
              className={`shrink-0 cursor-zoom-in snap-start ${
                landscape ? "w-[85vw] sm:w-auto" : ""
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes={landscape ? "(max-width: 640px) 85vw, 930px" : "190px"}
                className={`block rounded-xl border border-neutral-200 shadow-sm dark:border-neutral-800 ${
                landscape
                    ? "h-auto w-full sm:h-[420px] sm:w-auto"
                    : "h-[420px] w-auto"
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      {index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[index].alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={close}
        >
          <Image
            src={images[index].src}
            alt={images[index].alt}
            width={images[index].width}
            height={images[index].height}
            className="h-auto max-h-[88vh] w-auto max-w-full rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-black"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-2 text-black"
              >
                &rarr;
              </button>
            </>
          )}

          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-black"
          >
            Close
          </button>
          <p className="absolute bottom-4 text-sm text-white/80">
            {index + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}