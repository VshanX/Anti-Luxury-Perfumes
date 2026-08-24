import { motion } from "framer-motion";
import PerfumeBottle from "./PerfumeBottle";
import AtmospherePanel from "./AtmospherePanel";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  return (
    <section id="about" className="px-6 py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="mb-2 font-accent text-lg italic text-rose-deep">Our philosophy</p>
          <h2 className="font-display text-4xl text-ink sm:text-5xl">About Anti</h2>
          <p className="mt-6 max-w-md text-ink-soft">
            At Anti, we blend rare ingredients from around the world to create perfumes that speak to the soul.
            Each bottle is a symbol of luxury, sophistication, and individuality.
          </p>
          <Magnetic className="mt-8">
            <a
              href="#collection"
              data-cursor-hover
              className="group inline-flex items-center gap-3 rounded-full bg-rose-deep px-7 py-3.5 text-sm font-medium text-white shadow-[0_15px_35px_-15px_rgba(150,50,79,0.7)] transition-colors hover:bg-wine"
            >
              Discover Our Story
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 transition-transform group-hover:translate-x-0.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.12 }}
          className="grid grid-cols-2 gap-4"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
            className="col-span-1 flex items-center justify-center rounded-3xl bg-gradient-to-br from-blush/70 to-cream-deep/70 p-6 shadow-[0_20px_40px_-25px_rgba(44,14,22,0.3)]"
          >
            <PerfumeBottle
              glass="#e4c39a"
              glassDeep="#b8863f"
              liquid="#d9ab5f"
              cap="gold"
              label="OUD NOIR"
              sublabel="EAU DE PARFUM"
              className="h-56"
            />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
            <AtmospherePanel tone="wine" label="Woman applying fragrance to her neck" className="col-span-1 rounded-3xl shadow-[0_20px_40px_-25px_rgba(44,14,22,0.4)]">
              <div className="flex h-56 items-end p-5">
                <p className="font-accent text-lg italic text-white/90">"A ritual of elegance."</p>
              </div>
            </AtmospherePanel>
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
            className="col-span-2"
          >
            <AtmospherePanel tone="blush" label="Cherry blossom petals" className="rounded-3xl shadow-[0_20px_40px_-25px_rgba(44,14,22,0.25)]">
              <div className="flex h-32 items-center justify-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-rose-deep shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </div>
            </AtmospherePanel>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
