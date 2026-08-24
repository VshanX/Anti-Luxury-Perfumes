import Reveal from "./Reveal";

const entries = [
  { number: "01", title: "The art of first impression", type: "Notes on fragrance", text: "Why the opening notes matter, and how to find the feeling you want to leave behind." },
  { number: "02", title: "A ritual, not a routine", type: "The Anti edit", text: "Small, considered ways to make scent part of the moments that belong only to you." },
  { number: "03", title: "Inside the atelier", type: "Craftsmanship", text: "A closer look at the materials, patience, and quiet obsession behind every bottle." },
];

export default function Journal() {
  return (
    <section id="journal" className="bg-wine px-6 py-24 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-2 font-accent text-lg italic text-gold-light">From the journal</p>
          <h2 className="font-display text-4xl sm:text-5xl">Notes worth keeping</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {entries.map((entry, index) => (
            <Reveal key={entry.number} delay={index * 0.08}>
              <article className="group h-full border-t border-white/20 pt-5 transition-colors hover:border-gold-light">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-gold-light">
                  <span>{entry.type}</span>
                  <span>{entry.number}</span>
                </div>
                <h3 className="mt-8 max-w-xs font-display text-2xl text-white transition-colors group-hover:text-gold-light">{entry.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">{entry.text}</p>
                <a href="#contact" className="mt-8 inline-block text-xs uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-gold-light">Read the note &rarr;</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
