import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Spider } from "./SpiderWeb";
import { useCmsSection } from "../../hooks/useCmsSection";
import { DEFAULT_SERVICES, type ServicesContent } from "../../lib/cms";

export function Services() {
  const { data } = useCmsSection<ServicesContent>("services", DEFAULT_SERVICES);

  return (
    <section id="services" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          eyebrow={data.eyebrow}
          title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>}
          sub={data.sub}
        />

        {/* Spider hub — desktop */}
        <div className="relative mt-24 hidden lg:block">
          <div className="relative mx-auto" style={{ height: 720, maxWidth: 1100 }}>
            {/* Connecting web */}
            <svg viewBox="-550 -360 1100 720" className="absolute inset-0 w-full h-full">
              {data.items.map((_, i) => {
                const a = (i / data.items.length) * Math.PI * 2 - Math.PI / 2;
                const r = 320;
                const x = Math.cos(a) * r;
                const y = Math.sin(a) * r * 0.75;
                return (
                  <motion.line
                    key={i}
                    x1={0}
                    y1={0}
                    x2={x}
                    y2={y}
                    stroke="#E5B7A5"
                    strokeOpacity="0.25"
                    strokeWidth="0.8"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.08 }}
                  />
                );
              })}
            </svg>
            {/* Central spider */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-32 h-32 rounded-full glass-strong flex items-center justify-center glow-rose">
                <Spider size={90} />
              </div>
            </div>
            {/* Service cards positioned around */}
            {data.items.map((s, i) => {
              const a = (i / data.items.length) * Math.PI * 2 - Math.PI / 2;
              const r = 320;
              const x = Math.cos(a) * r;
              const y = Math.sin(a) * r * 0.75;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="absolute w-52"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <ServiceCard s={s} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile grid */}
        <div className="grid sm:grid-cols-2 gap-4 mt-16 lg:hidden">
          {data.items.map((s, i) => (
            <ServiceCard key={i} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s }: { s: typeof DEFAULT_SERVICES["items"][number] }) {
  const Icon = (Icons as any)[s.icon] || Icons.Code2;
  return (
    <div className="group glass rounded-2xl p-5 hover:glass-strong transition-all duration-500 hover:-translate-y-1 hover:glow-rose cursor-pointer">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose/30 to-rose/5 border border-rose/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        <Icon className="w-5 h-5 text-rose" />
      </div>
      <h3 className="font-display text-lg text-white">{s.title}</h3>
      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{s.desc}</p>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block text-xs tracking-[0.3em] uppercase text-rose mb-4"
      >
        — {eyebrow} —
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-4xl md:text-6xl leading-[1.05]"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
