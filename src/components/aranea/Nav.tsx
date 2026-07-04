import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCmsSection } from "../../hooks/useCmsSection";
import { DEFAULT_NAV, type NavContent } from "../../lib/cms";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { data } = useCmsSection<NavContent>("nav", DEFAULT_NAV);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? "glass-strong py-3 px-6" : ""
        }`}
      >
        <a href="#" className="flex items-center gap-2.5 group">
          <svg viewBox="-25 -25 50 50" width="28" height="28" className="text-rose">
            <circle cx="0" cy="0" r="6" fill="#E5B7A5" />
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * 6}
                  y1={Math.sin(a) * 6}
                  x2={Math.cos(a) * 22}
                  y2={Math.sin(a) * 22}
                  stroke="#E5B7A5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          <span className="font-display text-lg tracking-wide">
            {data.logoName} <span className="text-gradient-rose">{data.logoHighlight}</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {data.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-rose transition-colors relative story-link"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href={data.ctaHref} className="btn-primary text-sm hidden sm:inline-flex">
          {data.ctaText}
        </a>
      </div>
    </motion.header>
  );
}
