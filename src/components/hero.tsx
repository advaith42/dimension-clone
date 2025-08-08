"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const translate = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 md:pt-36">
      {/* glow blob with slight parallax */}
      <motion.div
        style={{ y: translate }}
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] max-w-[900px] rounded-full bg-gradient-to-tr from-fuchsia-500/20 via-indigo-500/10 to-cyan-500/20 blur-3xl"
      />
      <div className="container pt-20 md:pt-24 pb-16 md:pb-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-semibold tracking-tight"
        >
          Build in a new <span className="text-gradient">dimension</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-6 text-white/80 max-w-2xl mx-auto"
        >
          A high-polish landing page with crisp motion and responsive layout — Next.js, Tailwind, Framer Motion.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex justify-center gap-4"
        >
          <a href="#work" className="px-6 py-3 h-12 flex items-center justify-center rounded-full bg-white text-black font-medium transition-all duration-300 will-change-transform hover:scale-105 hover:shadow-[0_10px_30px_rgba(255,255,255,0.15)] active:scale-95"
>See work</a>
          <a href="#cta"className="px-6 py-3 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/90 font-medium transition-all duration-300 will-change-transform hover:border-white/60 hover:scale-[1.02] active:scale-95"
>Get in touch</a>
        </motion.div>
      </div>
    </section>
  );
}
