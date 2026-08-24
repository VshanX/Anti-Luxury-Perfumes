import { motion } from "framer-motion";
import PerfumeBottle from "./PerfumeBottle";
import AtmospherePanel from "./AtmospherePanel";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const badges = [
  { title: "Premium Quality", subtitle: "Ingredients" },
  { title: "Cruelty Free", subtitle: "& Vegan" },
  { title: "Made for", subtitle: "Perfection" },
];

export default function LuxuryBanner() {
  return (
    <section className="px-6 pt-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal y={40}>
          <AtmospherePanel
            tone="wine"
            label="Rose Divine bottle on a rock texture"
            className="relative overflow-hidden rounded-[2rem] px-8 py-12 shadow-[0_40px_80px_-40px_rgba(21,11,14,0.6)] sm:px-12"
          >
            <div className="grid items-center gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl">
                  Luxury in
                  <br />
                  Every Drop
                </h2>
                <p className="mt-4 max-w-xs text-sm text-white/75">
                  Crafted with rare ingredients and timeless passion.
                </p>
                <Magnetic className="mt-6">
                  <a
                    href="#collection"
                    data-cursor-hover
                    className="inline-flex items-center gap-2 rounded-full bg-rose-deep px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gold hover:text-noir"
                  >
                    Shop Collection
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </Magnetic>
              </div>
              <div className="flex justify-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-48 w-40 items-center justify-center rounded-2xl bg-white/10 backdrop-blur"
                >
                  <PerfumeBottle
                    glass="#d9a8ae"
                    glassDeep="#8f3d4b"
                    liquid="#b85a6a"
                    cap="dome"
                    label="ROSE DIVINE"
                    sublabel="EAU DE PARFUM"
                    className="h-40"
                  />
                </motion.div>
              </div>
            </div>
          </AtmospherePanel>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 flex flex-wrap justify-between gap-6 rounded-2xl bg-blush/50 px-6 py-5">
          <>
            {badges.map((b) => (
              <div key={b.title} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-rose-deep">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
                  </svg>
                </span>
                <div className="text-sm leading-tight">
                  <p className="font-medium text-ink">{b.title}</p>
                  <p className="text-ink-soft">{b.subtitle}</p>
                </div>
              </div>
            ))}
          </>
        </Reveal>
      </div>
    </section>
  );
}
