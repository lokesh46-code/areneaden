import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Star, ChevronDown, Check } from "lucide-react";
import { SectionHead } from "./Services";
import { useCmsSection } from "../../hooks/useCmsSection";
import {
  DEFAULT_ABOUT, DEFAULT_WORK, DEFAULT_PROCESS, DEFAULT_TESTIMONIALS,
  DEFAULT_PRICING, DEFAULT_FAQ, DEFAULT_CONTACT, DEFAULT_FOOTER, DEFAULT_GLOBAL,
  type AboutContent, type WorkContent, type ProcessContent, type TestimonialsContent,
  type PricingContent, type FAQContent, type ContactContent, type FooterContent, type GlobalContent
} from "../../lib/cms";

/* ---------------- ABOUT ---------------- */
export function About() {
  const { data } = useCmsSection<AboutContent>("about", DEFAULT_ABOUT);
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="text-xs tracking-[0.3em] uppercase text-rose mb-4">— {data.eyebrow} —</div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            {data.h2} <span className="text-gradient-rose italic">{data.h2Highlight}</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            {data.body}
          </p>
          <div className="mt-8 flex gap-4">
            <a href={data.ctaHref} className="btn-primary">{data.ctaText}</a>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {data.whyItems.map((f, i) => {
            const Icon = (Icons as any)[f.icon] || Icons.Star;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 hover:glass-strong transition-all hover:-translate-y-1"
              >
                <Icon className="w-6 h-6 text-rose mb-3" />
                <div className="font-display text-lg">{f.title}</div>
                <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WORK ---------------- */
export function Work() {
  const { data } = useCmsSection<WorkContent>("work", DEFAULT_WORK);
  const [active, setActive] = useState(data.categories[0] || "All");
  const visible = active === data.categories[0] ? data.projects : data.projects.filter((p) => p.cat === active);
  
  return (
    <section id="work" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          eyebrow={data.eyebrow}
          title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>}
          sub={data.sub}
        />
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {data.categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                active === c
                  ? "bg-rose text-black"
                  : "glass text-muted-foreground hover:text-rose"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative glass rounded-3xl overflow-hidden aspect-[4/5] hover:glow-rose transition-all duration-500"
            >
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${p.hue}`} />
              )}
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 opacity-40">
                <svg viewBox="0 0 400 500" className="w-full h-full">
                  {Array.from({ length: 20 }).map((_, k) => (
                    <line
                      key={k}
                      x1={0}
                      y1={k * 25}
                      x2={400}
                      y2={k * 25 + 40}
                      stroke="#E5B7A5"
                      strokeOpacity="0.15"
                      strokeWidth="0.5"
                    />
                  ))}
                </svg>
              </div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="text-xs uppercase tracking-wider text-rose/90">{p.tag}</div>
                <h3 className="font-display text-2xl mt-1 group-hover:translate-x-1 transition-transform">
                  {p.title}
                </h3>
                <div className="text-sm text-muted-foreground mt-1">{p.cat}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
export function Process() {
  const { data } = useCmsSection<ProcessContent>("process", DEFAULT_PROCESS);
  
  return (
    <section id="process" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          eyebrow={data.eyebrow}
          title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>}
        />
        <div className="mt-20 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-rose/40 to-transparent hidden md:block" />
          <div className="space-y-8">
            {data.steps.map((s, i) => {
              const Icon = (Icons as any)[s.icon] || Icons.Star;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`md:grid md:grid-cols-2 gap-8 items-center ${left ? "" : "md:[direction:rtl]"}`}
                >
                  <div className={`glass rounded-2xl p-6 md:p-8 [direction:ltr] ${left ? "md:text-right" : ""}`}>
                    <div className="text-xs tracking-widest text-rose">STEP {String(i + 1).padStart(2, "0")}</div>
                    <div className="font-display text-2xl mt-1">{s.t}</div>
                    <p className="text-muted-foreground text-sm mt-2">{s.d}</p>
                  </div>
                  <div className="hidden md:flex justify-center [direction:ltr]">
                    <div className="w-14 h-14 rounded-full glass-strong flex items-center justify-center glow-rose">
                      <Icon className="w-6 h-6 text-rose" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
export function Testimonials() {
  const { data } = useCmsSection<TestimonialsContent>("testimonials", DEFAULT_TESTIMONIALS);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          eyebrow={data.eyebrow}
          title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>}
        />
      </div>
      <div className="mt-16 relative">
        <div className="flex gap-6 animate-[shimmer_40s_linear_infinite]" style={{ animation: "marquee 40s linear infinite" }}>
          <Marquee items={data.items} />
          <Marquee items={data.items} />
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
function Marquee({ items }: { items: TestimonialsContent["items"] }) {
  return (
    <div className="flex gap-6 shrink-0">
      {items.map((t, i) => (
        <div key={i} className="glass rounded-2xl p-8 w-[380px] shrink-0 hover:glass-strong transition-all">
          <div className="flex gap-1 text-rose">
            {Array.from({ length: t.stars }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <p className="mt-4 text-lg leading-relaxed">"{t.quote}"</p>
          <div className="mt-6 border-t border-white/5 pt-4">
            <div className="font-display">{t.name}</div>
            <div className="text-xs text-muted-foreground">{t.role}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- PRICING ---------------- */
export function Pricing() {
  const { data } = useCmsSection<PricingContent>("pricing", DEFAULT_PRICING);

  return (
    <section id="pricing" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHead
          eyebrow={data.eyebrow}
          title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>}
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {data.tiers.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 transition-all hover:-translate-y-2 ${
                t.featured
                  ? "glass-strong glow-rose border-rose/40"
                  : "glass hover:glass-strong"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-rose to-rose-glow text-xs text-black font-medium">
                  Most Popular
                </div>
              )}
              <div className="font-display text-2xl">{t.name}</div>
              <p className="text-sm text-muted-foreground mt-1">{t.tagline}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl text-gradient-rose">{t.price}</span>
                {t.price !== "Custom" && <span className="text-sm text-muted-foreground">/ project</span>}
              </div>
              <ul className="mt-8 space-y-3">
                {t.features.map((f, fi) => (
                  <li key={fi} className="flex gap-2 text-sm">
                    <Check className="w-4 h-4 text-rose shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 inline-flex w-full justify-center ${t.featured ? "btn-primary" : "btn-ghost"}`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FAQ() {
  const { data } = useCmsSection<FAQContent>("faq", DEFAULT_FAQ);
  const [open, setOpen] = useState<number | null>(0);
  
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHead eyebrow={data.eyebrow} title={<>{data.title} <span className="text-gradient-rose italic">{data.titleHighlight}</span></>} />
        <div className="mt-12 space-y-3">
          {data.items.map((f, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-display text-lg">{f.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-rose transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const { data } = useCmsSection<ContactContent>("contact", DEFAULT_CONTACT);

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <div className="text-xs tracking-[0.3em] uppercase text-rose mb-4">— {data.eyebrow} —</div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
            {data.h2Line1} <br />
            <span className="text-gradient-rose italic">{data.h2Line2}</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            {data.subtitle}
          </p>
          <div className="mt-10 space-y-4">
            <ContactItem icon={Icons.Mail} label={data.email} />
            <ContactItem icon={Icons.Phone} label={data.phone} />
            <ContactItem icon={Icons.MapPin} label={data.location} />
          </div>
          <div className="mt-10 glass rounded-2xl overflow-hidden h-64 relative">
            <iframe
              title="Location"
              src={data.mapUrl}
              className="w-full h-full opacity-70 grayscale contrast-125"
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>
        <form className="glass-strong rounded-3xl p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" placeholder="Jane Doe" />
            <Field label="Email" placeholder="jane@company.com" type="email" />
            <Field label="Phone" placeholder="+1 (415) 000-0000" />
            <Field label="Company" placeholder="Acme Inc." />
            <Select label="Budget" options={["<$5K", "$5K–$15K", "$15K–$50K", "$50K+"]} />
            <Select label="Service" options={["Website", "Branding", "Marketing", "Mobile App", "Other"]} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              rows={5}
              placeholder="Tell us about your project…"
              className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-rose/60 focus:outline-none focus:ring-2 focus:ring-rose/20 transition"
            />
          </div>
          <button type="button" className="btn-primary w-full justify-center">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
function ContactItem({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl glass flex items-center justify-center">
        <Icon className="w-5 h-5 text-rose" />
      </div>
      <span className="text-sm">{label}</span>
    </div>
  );
}
function Field({ label, ...props }: any) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        {...props}
        className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-rose/60 focus:outline-none focus:ring-2 focus:ring-rose/20 transition"
      />
    </div>
  );
}
function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <select className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-rose/60 focus:outline-none focus:ring-2 focus:ring-rose/20 transition">
        {options.map((o) => (
          <option key={o} className="bg-background">{o}</option>
        ))}
      </select>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  const { data } = useCmsSection<FooterContent>("footer", DEFAULT_FOOTER);

  return (
    <footer className="relative pt-32 pb-10 px-6 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <svg viewBox="-500 -500 1000 1000" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line key={i} x1={0} y1={0} x2={Math.cos(a) * 500} y2={Math.sin(a) * 500} stroke="#E5B7A5" strokeOpacity="0.15" strokeWidth="0.5" />
            );
          })}
          {[100, 200, 300, 400].map((r) => (
            <circle key={r} cx="0" cy="0" r={r} fill="none" stroke="#E5B7A5" strokeOpacity="0.1" strokeWidth="0.5" />
          ))}
        </svg>
      </div>
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose to-rose/40" />
            <span className="font-display text-lg tracking-wide">ARANEA <span className="text-gradient-rose">DEN</span></span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            {data.tagline}
          </p>
          <div className="mt-6 flex gap-3">
            {data.socialLinks.map((link, i) => {
              const Icon = (Icons as any)[link.icon] || Icons.Star;
              return (
                <a key={i} href={link.href} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glow-rose hover:text-rose transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
        <FooterCol title="Quick Links" items={data.quickLinks} />
        <FooterCol title="Services" items={data.serviceLinks} />
        <div className="md:col-span-4 mt-6">
          <div className="glass rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4 justify-between">
            <div>
              <div className="font-display text-lg">{data.newsletterTitle}</div>
              <p className="text-sm text-muted-foreground">{data.newsletterSub}</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input placeholder="your@email.com" className="bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-rose/60 flex-1 md:w-72" />
              <button className="btn-primary text-sm">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-16 pt-6 border-t border-white/5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {data.copyright}
      </div>
    </footer>
  );
}
function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-rose mb-4">{title}</div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {items.map((i, idx) => (
          <li key={idx}><a href={i.href} className="hover:text-rose transition-colors">{i.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Floating widgets ---------------- */
export function FloatingWidgets() {
  const { data } = useCmsSection<GlobalContent>("global", DEFAULT_GLOBAL);
  const [show, setShow] = useState(false);
  
  if (typeof window !== "undefined") {
    window.addEventListener?.("scroll", () => setShow(window.scrollY > 600), { once: true });
  }
  
  return (
    <>
      <a
        href={`https://wa.me/${data.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full glass-strong flex items-center justify-center glow-rose hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-rose"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.9-.4-1.7-.9-2.3-1.7-.2-.3.2-.3.5-1 .1-.1 0-.3 0-.4 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.5H9c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.8 4.2 1.7.7 2.4.8 3.2.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.2L2 22l5-1.3c1.5.8 3.2 1.3 5 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z" /></svg>
      </a>
      <a
        href="#top"
        className={`fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full glass flex items-center justify-center hover:glow-rose transition-all ${show ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        aria-label="Back to top"
      >
        <ChevronDown className="w-5 h-5 text-rose rotate-180" />
      </a>
    </>
  );
}
