"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl supports-[backdrop-filter]:bg-black/30"
    >
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">dimension.</Link>
        <div className="hidden md:flex gap-6 text-sm text-white/80">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
        <a href="#cta" className="rounded-full px-4 py-2 text-sm bg-white text-black transition hover:scale-105">
          Get Started
        </a>
      </div>
    </motion.nav>
  );
}
