import Reveal from "./Reveal";

const columns = [
  { title: "Shop", links: [{ label: "All Collection", href: "#collection" }, { label: "Best Sellers", href: "#bestsellers" }, { label: "New Arrivals", href: "#collection" }] },
  { title: "About", links: [{ label: "Our Story", href: "#about" }, { label: "Ingredients", href: "#about" }, { label: "Craftsmanship", href: "#journal" }] },
  { title: "Help", links: [{ label: "FAQ", href: "#contact" }, { label: "Shipping", href: "#contact" }, { label: "Returns", href: "#contact" }] },
  { title: "Follow Us", links: [{ label: "Instagram", href: "https://instagram.com" }, { label: "Facebook", href: "https://facebook.com" }, { label: "Pinterest", href: "https://pinterest.com" }] },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-black/5 bg-cream-deep/30 px-6 py-14 lg:px-10">
      <Reveal className="mx-auto max-w-7xl">
        <>
          <div className="grid gap-10 sm:grid-cols-[1.4fr_repeat(4,1fr)]">
            <div>
              <p className="font-display text-2xl text-ink">Anti</p>
              <p className="mt-3 max-w-xs text-sm text-ink-soft">
                Redefining luxury through fragrance and elegance.
              </p>
            </div>
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-medium text-ink">{col.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  {col.links.map((link) => (
                        <li key={link.label}>
                          <a href={link.href} data-cursor-hover className="transition-colors hover:text-rose-deep">
                            {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-6 text-xs text-ink-soft sm:flex-row">
            <p>© 2026 Anti. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#journal" className="hover:text-rose-deep">Privacy Policy</a>
              <a href="#journal" className="hover:text-rose-deep">Terms &amp; Conditions</a>
            </div>
          </div>
        </>
      </Reveal>
    </footer>
  );
}
