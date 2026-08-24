import { motion } from "framer-motion";
import { products } from "../data/products";
import PerfumeBottle from "./PerfumeBottle";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Collection() {
  return (
    <section id="collection" className="px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between">
          <Reveal>
            <p className="mb-2 font-accent text-lg italic text-rose-deep">Curated for you</p>
            <h2 className="font-display text-4xl text-ink sm:text-5xl">Our Collection</h2>
          </Reveal>
          <a
            href="#collection"
            data-cursor-hover
            className="hidden rounded-full border border-ink/15 px-5 py-2.5 text-sm text-ink transition-colors hover:border-rose-deep hover:text-rose-deep sm:block"
          >
            View All
          </a>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 5) * 0.08, ease }}
            >
              <TiltCard className="group rounded-2xl bg-white/70 p-4 shadow-[0_2px_20px_-10px_rgba(44,14,22,0.15)] transition-shadow duration-300 hover:shadow-[0_25px_45px_-20px_rgba(44,14,22,0.35)]">
                <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blush/60 to-cream-deep/60">
                  <button
                    type="button"
                    data-cursor-hover
                    aria-label={`Add ${p.name} to wishlist`}
                    className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-soft shadow-sm transition-colors hover:text-rose-deep"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <PerfumeBottle
                    glass={p.glass}
                    glassDeep={p.glassDeep}
                    liquid={p.liquid}
                    cap={p.cap}
                    className="h-32 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-noir/80 py-2 text-center text-[11px] font-medium tracking-wide text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Quick View
                  </div>
                </div>
                <h3 className="mt-4 font-display text-base text-ink">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-rose-deep">${p.price.toFixed(2)}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <a
          href="#collection"
          className="mt-8 block rounded-full border border-ink/15 px-5 py-2.5 text-center text-sm text-ink sm:hidden"
        >
          View All
        </a>
      </div>
    </section>
  );
}
