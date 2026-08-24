import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { products } from "../data/products";
import PerfumeBottle from "./PerfumeBottle";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import { useStore } from "./StoreContext";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Collection() {
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [wishlisted, setWishlisted] = useState<string[]>([]);
  const { addToCart } = useStore();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function toggleWishlist(name: string) {
    setWishlisted((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  }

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
                    aria-label={`${wishlisted.includes(p.name) ? "Remove" : "Add"} ${p.name} ${wishlisted.includes(p.name) ? "from" : "to"} wishlist`}
                    aria-pressed={wishlisted.includes(p.name)}
                    onClick={() => toggleWishlist(p.name)}
                    className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink-soft shadow-sm transition-colors hover:text-rose-deep"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d={wishlisted.includes(p.name) ? "M6 12l4 4 8-9" : "M12 5v14M5 12h14"} />
                    </svg>
                  </button>
                  <PerfumeBottle
                    glass={p.glass}
                    glassDeep={p.glassDeep}
                    liquid={p.liquid}
                    cap={p.cap}
                    className="h-32 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105"
                  />
                  <button type="button" onClick={() => setSelected(p)} className="absolute inset-x-0 bottom-0 translate-y-full bg-noir/80 py-2 text-center text-[11px] font-medium tracking-wide text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Quick View
                  </button>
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

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-noir/55 px-6 backdrop-blur-sm">
            <motion.div initial={{ y: 20, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: 0.98 }} onClick={(event) => event.stopPropagation()} className="relative grid w-full max-w-lg gap-6 rounded-3xl bg-cream p-7 shadow-2xl sm:grid-cols-[.8fr_1.2fr] sm:p-9">
              <button type="button" onClick={() => setSelected(null)} aria-label="Close product details" className="absolute right-5 top-4 text-2xl text-ink-soft hover:text-rose-deep">&times;</button>
              <div className="flex min-h-48 items-center justify-center rounded-2xl bg-gradient-to-br from-blush/60 to-cream-deep/60"><PerfumeBottle glass={selected.glass} glassDeep={selected.glassDeep} liquid={selected.liquid} cap={selected.cap} className="h-40" /></div>
              <div className="flex flex-col justify-center"><p className="font-accent text-lg italic text-rose-deep">A signature scent</p><h3 className="mt-1 font-display text-3xl">{selected.name}</h3><p className="mt-3 text-sm leading-6 text-ink-soft">A luminous composition designed to linger close to the skin, balancing depth, warmth, and a quietly memorable finish.</p><div className="mt-5 flex items-center justify-between gap-3"><span className="text-lg font-medium text-rose-deep">${selected.price.toFixed(2)}</span><div className="flex gap-2"><button type="button" onClick={() => toggleWishlist(selected.name)} className="rounded-full border border-ink/15 px-3 py-2 text-sm text-ink hover:border-rose-deep">{wishlisted.includes(selected.name) ? "Saved" : "Save"}</button><button type="button" onClick={() => addToCart(selected)} className="rounded-full bg-rose-deep px-4 py-2 text-sm text-white hover:bg-wine">Add to bag</button></div></div></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
