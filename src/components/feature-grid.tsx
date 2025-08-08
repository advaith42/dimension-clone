"use client";
import Reveal from "./reveal";

const items = [
  { title: "Lightning performance", desc: "Next.js App Router + edge-ready assets." },
  { title: "Fluid motion", desc: "Framer Motion scroll & hover micro-interactions." },
  { title: "Responsive by default", desc: "Mobile-first Tailwind layout." },
  { title: "Accessible", desc: "Semantic HTML, focus states, contrast." },
];

export default function FeatureGrid() {
  return (
    <section id="work" className="container py-24 md:py-28">
      <Reveal><h2 className="text-3xl md:text-5xl font-semibold">What you’ll experience</h2></Reveal>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
       {items.map((it, i) => (
  <Reveal key={it.title} delay={0.05 * i}>
  <div
    className="group p-6 rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 will-change-transform hover:-translate-y-1 hover:bg-white/[0.08] hover:shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
  >
    <div className="text-lg font-medium">{it.title}</div>
    <div className="mt-2 text-sm text-white/80">{it.desc}</div>
  </div>
</Reveal>


))}

      </div>
    </section>
  );
}
