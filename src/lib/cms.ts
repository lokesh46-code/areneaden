import { ref, get, set, onValue } from "firebase/database";
import { rtdb } from "./firebase";

const COLL = "cms";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface NavContent {
  logoName: string;
  logoHighlight: string;
  links: { href: string; label: string }[];
  ctaText: string;
  ctaHref: string;
}

export interface HeroContent {
  badgeText: string;
  headline: string;
  headlineHighlight: string;
  subtitle: string;
  cta1Text: string;
  cta1Href: string;
  cta2Text: string;
  cta2Href: string;
  stats: { n: string; l: string }[];
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  sub: string;
  items: { icon: string; title: string; desc: string }[];
}

export interface AboutContent {
  eyebrow: string;
  h2: string;
  h2Highlight: string;
  body: string;
  ctaText: string;
  ctaHref: string;
  whyItems: { icon: string; title: string; desc: string }[];
}

export interface WorkContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  sub: string;
  categories: string[];
  projects: { title: string; cat: string; tag: string; hue: string; imageUrl?: string }[];
}

export interface ProcessContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  steps: { icon: string; t: string; d: string }[];
}

export interface TestimonialsContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  items: { name: string; role: string; quote: string; stars: number }[];
}

export interface PricingContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  tiers: { name: string; price: string; tagline: string; features: string[]; featured?: boolean }[];
}

export interface FAQContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  items: { q: string; a: string }[];
}

export interface ContactContent {
  eyebrow: string;
  h2Line1: string;
  h2Line2: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  mapUrl: string;
}

export interface FooterContent {
  tagline: string;
  socialLinks: { icon: string; href: string }[];
  quickLinks: { label: string; href: string }[];
  serviceLinks: { label: string; href: string }[];
  newsletterTitle: string;
  newsletterSub: string;
  copyright: string;
}

export interface GlobalContent {
  whatsappNumber: string;
}

// ─── Default content ──────────────────────────────────────────────────────────

export const DEFAULT_NAV: NavContent = {
  logoName: "ARANEA",
  logoHighlight: "DEN",
  links: [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#process", label: "Process" },
    { href: "#pricing", label: "Pricing" },
    { href: "#contact", label: "Contact" },
  ],
  ctaText: "Let's Talk",
  ctaHref: "#contact",
};

export const DEFAULT_HERO: HeroContent = {
  badgeText: "Premium Digital Agency",
  headline: "We Weave",
  headlineHighlight: "Digital Success",
  subtitle:
    "Building powerful websites, brands, marketing strategies and digital experiences that drive real, measurable growth.",
  cta1Text: "Start Your Project",
  cta1Href: "#contact",
  cta2Text: "View Our Work",
  cta2Href: "#work",
  stats: [
    { n: "250+", l: "Projects Delivered" },
    { n: "120+", l: "Happy Clients" },
    { n: "8+", l: "Services" },
    { n: "98%", l: "Client Satisfaction" },
  ],
};

export const DEFAULT_SERVICES: ServicesContent = {
  eyebrow: "What We Do",
  title: "Services woven with",
  titleHighlight: "precision",
  sub: "Eight disciplines. One integrated digital ecosystem — spun into every project.",
  items: [
    { icon: "Code2", title: "Website Development", desc: "Blazing fast, scalable web platforms." },
    { icon: "PenTool", title: "UI/UX Design", desc: "Interfaces that feel inevitable." },
    { icon: "Smartphone", title: "Mobile App Development", desc: "iOS & Android, pixel-perfect." },
    { icon: "Megaphone", title: "Digital Marketing", desc: "Data-driven growth engines." },
    { icon: "Palette", title: "Graphic Design", desc: "Visual systems with soul." },
    { icon: "Video", title: "Video Production", desc: "Cinematic storytelling." },
    { icon: "Search", title: "SEO Optimization", desc: "Rank higher. Convert better." },
    { icon: "Cloud", title: "Cloud Solutions", desc: "Elastic, secure infrastructure." },
  ],
};

export const DEFAULT_ABOUT: AboutContent = {
  eyebrow: "About Us",
  h2: "Why Choose",
  h2Highlight: "Aranea Den",
  body: "We don't just create websites. We weave complete digital ecosystems that help businesses grow through strategy, creativity and technology — every thread engineered, every touchpoint intentional.",
  ctaText: "Start a Conversation",
  ctaHref: "#contact",
  whyItems: [
    { icon: "Lightbulb", title: "Creative Thinking", desc: "Ideas that break patterns." },
    { icon: "Target", title: "Strategic Planning", desc: "Every move measured." },
    { icon: "Sparkles", title: "Premium Design", desc: "Detail as a discipline." },
    { icon: "Zap", title: "Fast Delivery", desc: "Momentum without shortcuts." },
    { icon: "ShieldCheck", title: "Quality Assurance", desc: "Tested. Retested. Trusted." },
    { icon: "TrendingUp", title: "Result Driven", desc: "Outcomes over output." },
  ],
};

export const DEFAULT_WORK: WorkContent = {
  eyebrow: "Featured Work",
  title: "Craft in every",
  titleHighlight: "thread",
  sub: "A selection of recent projects — from bold brands to enterprise platforms.",
  categories: ["All", "Corporate Websites", "Ecommerce", "Brand Identity", "Mobile Apps", "Marketing Campaigns"],
  projects: [
    { title: "Lumen Studios", cat: "Corporate Websites", tag: "Web Design", hue: "from-rose/30 to-amber-900/20" },
    { title: "Silk & Ember", cat: "Ecommerce", tag: "Shopify Plus", hue: "from-amber-900/30 to-rose/20" },
    { title: "Noctura", cat: "Brand Identity", tag: "Identity System", hue: "from-rose/40 to-stone-900/40" },
    { title: "Meridian App", cat: "Mobile Apps", tag: "iOS · Android", hue: "from-stone-900/30 to-rose/30" },
    { title: "Halo Campaign", cat: "Marketing Campaigns", tag: "Paid + Organic", hue: "from-rose/25 to-amber-800/30" },
    { title: "Atelier Rouge", cat: "Corporate Websites", tag: "Editorial Web", hue: "from-amber-900/20 to-rose/40" },
  ],
};

export const DEFAULT_PROCESS: ProcessContent = {
  eyebrow: "Our Process",
  title: "A method as",
  titleHighlight: "deliberate",
  steps: [
    { icon: "Search", t: "Discovery", d: "Understand the mission." },
    { icon: "FlaskConical", t: "Research", d: "Signals over noise." },
    { icon: "Compass", t: "Strategy", d: "Map the growth path." },
    { icon: "Palette", t: "Design", d: "Sculpt the experience." },
    { icon: "Code", t: "Development", d: "Build with rigor." },
    { icon: "TestTube", t: "Testing", d: "Break it before users do." },
    { icon: "Rocket", t: "Launch", d: "Ship with confidence." },
    { icon: "LineChart", t: "Growth", d: "Iterate and scale." },
  ],
};

export const DEFAULT_TESTIMONIALS: TestimonialsContent = {
  eyebrow: "Client Love",
  title: "Words from those we've",
  titleHighlight: "woven with",
  items: [
    { name: "Amelia Chen", role: "CEO, Lumen Studios", quote: "Aranea Den delivered an experience that feels like a brand poem — every interaction is intentional.", stars: 5 },
    { name: "Marcus Vale", role: "Founder, Silk & Ember", quote: "Revenue doubled in 90 days after launch. The team treats craft and conversion as one.", stars: 5 },
    { name: "Priya Raman", role: "CMO, Noctura", quote: "Zero corners cut. Endless taste. Rare combination.", stars: 5 },
    { name: "James Okafor", role: "Product Lead, Meridian", quote: "The most polished app launch we've ever run. Reviews speak for themselves.", stars: 5 },
  ],
};

export const DEFAULT_PRICING: PricingContent = {
  eyebrow: "Investment",
  title: "Pricing that",
  titleHighlight: "scales",
  tiers: [
    {
      name: "Starter",
      price: "$2.5K",
      tagline: "For emerging brands finding their voice.",
      features: ["Landing page design", "Brand mini-system", "Basic SEO setup", "2 rounds of revisions"],
    },
    {
      name: "Business",
      price: "$8K",
      tagline: "For companies ready to scale with intent.",
      features: ["Full website (up to 10 pages)", "Complete brand identity", "SEO + analytics", "Marketing strategy", "3 months support"],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      tagline: "For ambitious operators building ecosystems.",
      features: ["Custom platform build", "Multi-channel campaigns", "Dedicated team", "Priority support 24/7", "Growth partnership"],
    },
  ],
};

export const DEFAULT_FAQ: FAQContent = {
  eyebrow: "FAQ",
  title: "Answers,",
  titleHighlight: "unwoven",
  items: [
    { q: "How long does a typical project take?", a: "Landing pages: 2–3 weeks. Full websites: 6–10 weeks. Enterprise platforms and brand systems: 3–6 months." },
    { q: "Do you work with startups or only large brands?", a: "Both. We shape the engagement to your stage — the taste and rigor stay constant." },
    { q: "What does 'digital ecosystem' actually include?", a: "Brand, web, apps, content, campaigns and analytics — designed as one connected surface." },
    { q: "Do you offer ongoing support after launch?", a: "Yes. All plans include a support window; Enterprise clients get a dedicated growth partnership." },
    { q: "How do we get started?", a: "Send us a note through the contact form. We reply within one business day with next steps." },
  ],
};

export const DEFAULT_CONTACT: ContactContent = {
  eyebrow: "Get In Touch",
  h2Line1: "Let's weave",
  h2Line2: "something rare",
  subtitle: "Tell us about your ambition. We'll respond within one business day.",
  email: "hello@araneaden.com",
  phone: "+1 (415) 555-0199",
  location: "San Francisco · London · Dubai",
  mapUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-122.45%2C37.75%2C-122.38%2C37.80&layer=mapnik",
};

export const DEFAULT_FOOTER: FooterContent = {
  tagline: "A premium digital agency weaving strategy, design and technology into experiences that convert and endure.",
  socialLinks: [
    { icon: "Instagram", href: "#" },
    { icon: "Twitter", href: "#" },
    { icon: "Linkedin", href: "#" },
    { icon: "Github", href: "#" },
  ],
  quickLinks: [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  serviceLinks: [
    { label: "Web Design", href: "#" },
    { label: "Branding", href: "#" },
    { label: "Marketing", href: "#" },
    { label: "SEO", href: "#" },
    { label: "Mobile Apps", href: "#" },
    { label: "Cloud", href: "#" },
  ],
  newsletterTitle: "Join the weave",
  newsletterSub: "Occasional notes on craft, strategy and shipped work.",
  copyright: "Aranea Den. All rights reserved. Woven with intent.",
};

export const DEFAULT_GLOBAL: GlobalContent = {
  whatsappNumber: "14155550199",
};

// ─── RTDB helpers ─────────────────────────────────────────────────────────────

export async function getCmsSection<T>(section: string): Promise<T | null> {
  try {
    const dbRef = ref(rtdb, `${COLL}/${section}`);
    const snap = await get(dbRef);
    return snap.exists() ? (snap.val() as T) : null;
  } catch (error) {
    console.error("RTDB get error:", error);
    return null;
  }
}

export async function setCmsSection<T extends object>(section: string, data: T): Promise<void> {
  const dbRef = ref(rtdb, `${COLL}/${section}`);
  await set(dbRef, data);
}

export function subscribeToCmsSection<T>(
  section: string,
  callback: (data: T | null) => void
): () => void {
  const dbRef = ref(rtdb, `${COLL}/${section}`);
  const unsubscribe = onValue(
    dbRef,
    (snap) => {
      callback(snap.exists() ? (snap.val() as T) : null);
    },
    (error) => {
      console.error("RTDB subscription error:", error);
      callback(null);
    }
  );
  return () => unsubscribe();
}
