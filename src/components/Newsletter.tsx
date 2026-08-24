import { useState } from "react";
import { motion } from "framer-motion";
import PerfumeBottle from "./PerfumeBottle";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section className="px-6 py-16 lg:px-10">
      <Reveal y={40}>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-wine via-wine-deep to-noir px-8 py-12 shadow-[0_40px_80px_-40px_rgba(21,11,14,0.7)] sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-rose-deep/20 blur-3xl" />
          <div className="relative grid items-center gap-8 sm:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="font-display text-3xl text-white sm:text-4xl">Stay in the Loop</h2>
              <p className="mt-3 max-w-sm text-sm text-white/75">
                Subscribe for exclusive offers, new arrivals, and more.
              </p>

              {submitted ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-sm text-gold-light"
                >
                  You're on the list. Watch your inbox for something lovely.
                </motion.p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex max-w-sm items-center gap-2 rounded-full bg-white/10 p-1.5 pl-5 backdrop-blur">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    className="w-full bg-transparent text-sm text-white placeholder-white/50 outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    data-cursor-hover
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-deep text-white transition-colors hover:bg-gold hover:text-noir"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </form>
              )}
              {error && <p role="alert" className="mt-2 text-xs text-gold-light">{error}</p>}
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden justify-center sm:flex"
            >
              <PerfumeBottle glass="#f3d9d6" glassDeep="#c9748a" liquid="#e39aab" cap="crystal" className="h-40" />
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
