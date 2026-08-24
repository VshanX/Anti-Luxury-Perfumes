import AtmospherePanel from "./AtmospherePanel";
import Stars from "./Stars";
import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 sm:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="h-full rounded-3xl bg-gradient-to-br from-blush/50 to-cream-deep/40 p-8 shadow-[0_20px_40px_-30px_rgba(44,14,22,0.25)] sm:p-10">
            <h2 className="font-display text-2xl text-ink">What Our Customers Say</h2>
            <p className="mt-6 font-display text-4xl italic leading-none text-rose-deep/50">"</p>
            <p className="-mt-2 max-w-md text-ink-soft">
              Anti perfumes are truly exceptional. The scent lasts all day and I always get compliments!
            </p>
            <p className="mt-6 text-sm font-medium text-ink">Sophia M.</p>
            <Stars rating={5} showValue={false} />
          </div>
        </Reveal>
        <Reveal delay={0.15} className="hidden sm:block">
          <AtmospherePanel
            tone="cream"
            label="Customer applying perfume to her wrist"
            className="h-full rounded-3xl shadow-[0_20px_40px_-30px_rgba(44,14,22,0.25)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
