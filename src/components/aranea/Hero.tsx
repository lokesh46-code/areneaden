import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Spider, SpiderWebBackground } from "./SpiderWeb";
import { useCmsSection } from "../../hooks/useCmsSection";
import { DEFAULT_HERO, type HeroContent } from "../../lib/cms";

export function Hero() {
  const { data } = useCmsSection<HeroContent>("hero", DEFAULT_HERO);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(229,183,165,0.15),transparent_70%)] blur-3xl" />
      </div>
      <div className="absolute inset-0 opacity-70">
        <SpiderWebBackground />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-wider uppercase text-rose mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose pulse-glow" />
          {data.badgeText}
        </motion.div>

        <div className="flex justify-center mb-8 float-slow">
          <Spider size={90} />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-medium"
        >
          {data.headline} <br />
          <span className="text-gradient-rose italic">{data.headlineHighlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          {data.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href={data.cta1Href} className="btn-primary group">
            {data.cta1Text}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href={data.cta2Href} className="btn-ghost">
            <Play className="w-4 h-4" />
            {data.cta2Text}
          </a>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="relative z-10 mt-24 w-full max-w-5xl mx-auto px-6"
      >
        <div className="glass rounded-3xl grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/5">
          {data.stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="p-6 md:p-8 text-center"
            >
              <div className="font-display text-3xl md:text-5xl text-gradient-rose">{s.n}</div>
              <div className="mt-2 text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                {s.l}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
