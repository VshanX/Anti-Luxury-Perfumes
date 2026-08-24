const words = ["Pure Ingredients", "Artisan Crafted", "Cruelty Free", "Luxury Packaging", "Long Lasting"];

export default function Marquee() {
  const loop = [...words, ...words];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-noir py-4">
      <div className="marquee-track">
        {loop.map((word, i) => (
          <span
            key={i}
            className="mx-6 flex shrink-0 items-center gap-6 font-display text-lg italic text-white/70 sm:text-xl"
          >
            {word}
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
