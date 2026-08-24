import AtmospherePanel from "./AtmospherePanel";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function CTABanner() {
  return (
    <section className="px-6 pb-24 lg:px-10">
      <Reveal y={40}>
        <AtmospherePanel
          tone="wine"
          label="Woman with earring holding a perfume bottle near her collarbone"
          className="mx-auto flex max-w-7xl flex-col items-start justify-center gap-4 rounded-[2rem] px-8 py-16 shadow-[0_40px_80px_-40px_rgba(21,11,14,0.6)] sm:px-14"
        >
          <h2 className="font-display text-4xl text-white sm:text-5xl">Scent of Elegance</h2>
          <p className="max-w-sm text-white/80">A fragrance that stays with you long after you've gone.</p>
          <Magnetic className="mt-4">
            <a
              href="#collection"
              data-cursor-hover
              className="group inline-flex items-center gap-3 rounded-full bg-rose-deep px-7 py-3.5 text-sm font-medium text-white shadow-[0_15px_35px_-15px_rgba(0,0,0,0.6)] transition-colors hover:bg-gold hover:text-noir"
            >
              Shop Now
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 transition-transform group-hover:translate-x-0.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </Magnetic>
        </AtmospherePanel>
      </Reveal>
    </section>
  );
}
