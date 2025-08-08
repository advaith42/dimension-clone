"use client";
import Reveal from "./reveal";

const logos = ["Acme", "Helix", "Pulse", "Nimbus", "Quanta", "Volt"];

export default function Showcase() {
  return (
    <section className="py-24 md:py-28 border-top border-white/10">
      <div className="container">
        <Reveal><h3 className="text-2xl md:text-4xl font-semibold">Trusted by ambitious teams</h3></Reveal>

        {/* Marquee logos */}
        <div className="relative overflow-hidden mt-8">
          <div className="flex gap-12 whitespace-nowrap animate-marquee will-change-transform">
            {[...logos, ...logos].map((name, i) => (
              <div key={i} className="text-white/60 text-lg">{name}</div>
            ))}
          </div>
        </div>

        {/* Mock preview card */}
        <div className="mt-14">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
              <div className="aspect-[16/9] w-full grid place-items-center text-white/50">
                <span className="animate-float">Project preview</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
