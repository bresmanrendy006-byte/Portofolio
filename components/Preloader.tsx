"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Huruf R pixel 5 x 7 (1 = blok menyala)
const R = [
  "11110",
  "10001",
  "10001",
  "11110",
  "10100",
  "10010",
  "10001",
];
const COLS = 5;
const MIN_MS = 1600; // durasi minimum layar loading
const MAX_MS = 4000; // batas tunggu jika halaman lambat
const ZOOM_MS = 800;
const FAILSAFE_S = 8; // pengaman CSS bila JS gagal termuat

type Phase = "intro" | "zoom" | "done";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("intro");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      setPhase("done");
    };

    const skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skip) {
      timers.push(setTimeout(finish, 0));
      return () => timers.forEach(clearTimeout);
    }

    const start = performance.now();
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      timers.push(
        setTimeout(() => {
          setPhase("zoom");
          timers.push(setTimeout(finish, ZOOM_MS + 100));
        }, wait)
      );
    };

    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    timers.push(setTimeout(go, MAX_MS));

    return () => {
      window.removeEventListener("load", go);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "done") return null;
  const zoom = phase === "zoom";

  return (
    <>
      {/* Pengaman: jika JS gagal, overlay tetap hilang lewat CSS murni */}
      <style>{`@keyframes preloader-failsafe{from{opacity:1;visibility:visible}to{opacity:0;visibility:hidden}}`}</style>
      <motion.div
        role="status"
        aria-label="Loading"
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black ${
          zoom ? "pointer-events-none" : ""
        }`}
        style={{
          animation: `preloader-failsafe 0.4s ease ${FAILSAFE_S}s forwards`,
        }}
        animate={{ opacity: zoom ? 0 : 1 }}
        transition={{ duration: zoom ? 0.5 : 0, delay: zoom ? 0.3 : 0 }}
      >
        {/* Zoom berpusat di lubang huruf R (kolom 2.5 dari 5, baris 2 dari 7) */}
        <motion.div
          className="grid grid-cols-5 gap-[3px] will-change-transform"
          style={{ transformOrigin: "50% 28.6%" }}
          animate={{ scale: zoom ? 50 : 1 }}
          transition={{
            duration: ZOOM_MS / 1000,
            ease: [0.7, 0, 0.84, 0],
          }}
        >
          {R.flatMap((row, r) =>
            row.split("").map((cell, c) => (
              <motion.div
                key={`${r}-${c}`}
                className={`h-3 w-3 sm:h-4 sm:w-4 ${
                  cell === "1" ? "bg-white" : "bg-transparent"
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: cell === "1" ? 1 : 0 }}
                transition={{ duration: 0.2, delay: (r * COLS + c) * 0.025 }}
              />
            ))
          )}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col items-center gap-3"
          animate={{ opacity: zoom ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="h-[3px] w-40 bg-white/20">
            <motion.div
              className="h-full bg-white"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: MIN_MS / 1000, ease: "linear" }}
            />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-white/70">
            Loading
          </p>
        </motion.div>
      </motion.div>
    </>
  );
}