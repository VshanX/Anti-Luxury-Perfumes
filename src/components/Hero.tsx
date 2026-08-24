import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PerfumeBottle from "./PerfumeBottle";
import Petal from "./Petal";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  { title: "Premium Ingredients", subtitle: "Sourced Globally" },
  { title: "Long Lasting", subtitle: "Fragrance" },
  { title: "Artisan Crafted", subtitle: "for Perfection" },
  { title: "Luxury Packaging", subtitle: "Made with Love" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const petalYSlow = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const petalYFast = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bottleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden px-6 pt-14 pb-20 lg:px-10">
      <motion.div style={{ y: petalYSlow }}>
        <Petal
          className="pointer-events-none absolute -left-10 top-20 h-24 w-24 opacity-40 blur-[1px] lg:h-32 lg:w-32"
          fill="#e7b0bb"
        />
      </motion.div>
      <motion.div style={{ y: petalYFast }}>
        <Petal className="pointer-events-none absolute -right-6 bottom-10 h-20 w-20 opacity-30 blur-[1px]" fill="#dba0ad" />
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div style={{ y: textY }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="font-display text-6xl leading-[1.05] text-ink sm:text-7xl"
          >
            Elegance
            <br />
            in <span className="text-gradient-gold">Bloom</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease }}
            style={{ transformOrigin: "left" }}
            className="mt-6 h-[3px] w-16 bg-rose-deep"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 max-w-md text-ink-soft"
          >
            Experience timeless luxury perfumes crafted with passion and elegance, designed to leave a lasting
            impression.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <Magnetic>
              <a
                href="#collection"
                className="group inline-flex items-center gap-3 rounded-full bg-rose-deep px-7 py-3.5 text-sm font-medium text-white shadow-[0_15px_35px_-15px_rgba(150,50,79,0.7)] transition-colors hover:bg-wine"
              >
                Explore Collection
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 transition-transform group-hover:translate-x-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            </Magnetic>
            <button type="button" data-cursor-hover className="flex items-center gap-3 text-sm font-medium text-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-transform hover:scale-105">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Watch Story
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          style={{ y: bottleY, scale: bottleScale }}
          className="relative flex justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-72 w-72 rounded-full bg-blush/70 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-[420px] w-full max-w-sm items-end justify-center rounded-[2.5rem] bg-gradient-to-b from-cream-deep to-blush p-8 shadow-[0_30px_60px_-25px_rgba(44,14,22,0.45)]"
          >
            <span className="absolute left-6 top-6 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-ink shadow-sm backdrop-blur">
              Floral Musk
            </span>
            <PerfumeBottle
              glass="#f3d9d6"
              glassDeep="#c9748a"
              liquid="#e39aab"
              cap="crystal"
              label="FLORAL MUSK"
              sublabel="EAU DE PARFUM · 100 ML"
              className="h-full max-h-[360px] drop-shadow-xl"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease }}
        className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-3xl bg-blush/60 px-8 py-6 sm:gap-10"
      >
        {features.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
            className="flex items-center gap-3"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-rose-deep shadow-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
              </svg>
            </span>
            <div className="text-sm leading-tight">
              <p className="font-medium text-ink">{item.title}</p>
              <p className="text-ink-soft">{item.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
