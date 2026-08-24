import { motion } from "framer-motion";
import { products } from "../data/products";
import PerfumeBottle from "./PerfumeBottle";
import Stars from "./Stars";
import AtmospherePanel from "./AtmospherePanel";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function BestSellers() {
  const featured = products.slice(0, 4);

  return (
    <section id="bestsellers" className="px-6 py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal className="mb-6 flex items-end justify-between">
            <>
              <h2 className="font-display text-3xl text-ink">Best Sellers</h2>
              <a
                href="#collection"
                data-cursor-hover
                className="rounded-full border border-ink/15 px-4 py-2 text-xs text-ink transition-colors hover:border-rose-deep hover:text-rose-deep"
              >
                View All
              </a>
            </>
          </Reveal>
          <ul className="divide-y divide-black/5">
            {featured.map((p, i) => (
              <motion.li
                key={p.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 py-4"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blush/60 to-cream-deep/60">
                  <PerfumeBottle glass={p.glass} glassDeep={p.glassDeep} liquid={p.liquid} cap={p.cap} className="h-12" />
                </div>
                <div className="flex-1">
                  <p className="font-display text-base text-ink">{p.name}</p>
                  <p className="text-sm text-rose-deep">${p.price.toFixed(2)}</p>
                </div>
                <Stars rating={p.rating} />
              </motion.li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15} className="hidden lg:block">
          <AtmospherePanel
            tone="blush"
            label="Hand holding cherry blossoms beside a perfume bottle"
            className="h-full rounded-3xl shadow-[0_25px_50px_-30px_rgba(44,14,22,0.3)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
