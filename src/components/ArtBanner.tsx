import AtmospherePanel from "./AtmospherePanel";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function ArtBanner() {
  return (
    <section className="px-6 py-6 lg:px-10">
      <Reveal y={40}>
        <AtmospherePanel
          tone="wine"
          label="Hands presenting a perfume bottle with a cherry blossom sprig"
          className="mx-auto flex max-w-7xl flex-col items-start gap-4 rounded-[2rem] px-8 py-14 shadow-[0_40px_80px_-40px_rgba(21,11,14,0.6)] sm:px-12"
        >
          <h2 className="font-display text-3xl text-white sm:text-4xl">The Art of Fine Perfumery</h2>
          <p className="max-w-xs text-sm text-white/75">
            Each fragrance is a masterpiece, blending tradition with modern luxury.
          </p>
          <Magnetic className="mt-2">
            <a
              href="#about"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-2.5 text-sm text-white transition-colors hover:border-gold hover:bg-white/10 hover:text-gold-light"
            >
              Learn More
            </a>
          </Magnetic>
        </AtmospherePanel>
      </Reveal>
    </section>
  );
}
