"use client";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="cta" className="container py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-10% 0px" }}
      >
        <h3 className="text-3xl md:text-5xl font-semibold tracking-tight">Ready to ship</h3>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">
          Clean code, smooth motion, instant deploy.
        </p>
        <a
          href="#"
          className="inline-block mt-8 px-6 py-3 h-12 rounded-full bg-white text-black font-medium transition-all duration-300 will-change-transform hover:scale-105 hover:shadow-[0_10px_30px_rgba(255,255,255,0.2)] active:scale-95"
        >
          Start project
        </a>
      </motion.div>
    </section>
  );
}


export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container py-8 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between">
        <span>© {new Date().getFullYear()} Dimension Clone</span>
        <a className="hover:text-white/90" href="https://vercel.com">Deployed on Vercel</a>
      </div>
    </footer>
  );
}
