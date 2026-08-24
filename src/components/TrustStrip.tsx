import Reveal from "./Reveal";

const items = [
  {
    title: "Free Shipping",
    subtitle: "On orders over $99",
    icon: <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 20a2 2 0 100-4 2 2 0 000 4zM17 20a2 2 0 100-4 2 2 0 000 4z" />,
  },
  {
    title: "Secure Payment",
    subtitle: "100% Protected",
    icon: <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z" />,
  },
  {
    title: "Easy Returns",
    subtitle: "30-Day Guarantee",
    icon: <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />,
  },
];

export default function TrustStrip() {
  return (
    <section className="px-6 lg:px-10">
      <Reveal className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 border-y border-black/5 py-8">
        <>
          {items.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush/60 text-rose-deep">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {item.icon}
                </svg>
              </span>
              <div className="text-sm leading-tight">
                <p className="font-medium text-ink">{item.title}</p>
                <p className="text-ink-soft">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </>
      </Reveal>
    </section>
  );
}
