import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, LogOut, ExternalLink,
  Navigation, Sparkles, Layers, Info, Briefcase, GitBranch,
  MessageSquare, DollarSign, HelpCircle, Phone, PanelBottom as FooterIcon, Settings,
} from "lucide-react";

// ─── Editors ─────────────────────────────────────────────────────────────────
import { HeroEditor } from "../../components/cms/editors/HeroEditor";
import { NavEditor } from "../../components/cms/editors/NavEditor";
import { ServicesEditor } from "../../components/cms/editors/ServicesEditor";
import { AboutEditor } from "../../components/cms/editors/AboutEditor";
import { WorkEditor } from "../../components/cms/editors/WorkEditor";
import { ProcessEditor } from "../../components/cms/editors/ProcessEditor";
import { TestimonialsEditor } from "../../components/cms/editors/TestimonialsEditor";
import { PricingEditor } from "../../components/cms/editors/PricingEditor";
import { FAQEditor } from "../../components/cms/editors/FAQEditor";
import { ContactEditor } from "../../components/cms/editors/ContactEditor";
import { FooterEditor } from "../../components/cms/editors/FooterEditor";
import { GlobalEditor } from "../../components/cms/editors/GlobalEditor";

export const Route = createFileRoute("/admin/dashboard")({
  component: AdminDashboard,
});

// ─── Section registry ─────────────────────────────────────────────────────────
const SECTIONS = [
  { id: "nav", label: "Navigation", icon: Navigation, editor: NavEditor },
  { id: "hero", label: "Hero", icon: Sparkles, editor: HeroEditor },
  { id: "services", label: "Services", icon: Layers, editor: ServicesEditor },
  { id: "about", label: "About", icon: Info, editor: AboutEditor },
  { id: "work", label: "Work / Portfolio", icon: Briefcase, editor: WorkEditor },
  { id: "process", label: "Process", icon: GitBranch, editor: ProcessEditor },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare, editor: TestimonialsEditor },
  { id: "pricing", label: "Pricing", icon: DollarSign, editor: PricingEditor },
  { id: "faq", label: "FAQ", icon: HelpCircle, editor: FAQEditor },
  { id: "contact", label: "Contact", icon: Phone, editor: ContactEditor },
  { id: "footer", label: "Footer", icon: FooterIcon, editor: FooterEditor },
  { id: "global", label: "Global Settings", icon: Settings, editor: GlobalEditor },
] as const;

type SectionId = typeof SECTIONS[number]["id"];

function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState<SectionId>("hero");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("aranea_admin_auth");
    if (authStatus === "true") {
      setIsAuth(true);
    } else {
      navigate({ to: "/admin/" });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("aranea_admin_auth");
    navigate({ to: "/admin/" });
  };

  if (!isAuth) return null;

  const ActiveSection = SECTIONS.find((s) => s.id === active)!;
  const EditorComponent = ActiveSection.editor;

  return (
    <div style={{ ...pageBg, display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside style={sidebar}>
        {/* Brand */}
        <div style={{ padding: "28px 20px 20px", borderBottom: "1px solid rgba(229,183,165,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg viewBox="-25 -25 50 50" width="28" height="28">
              <circle cx="0" cy="0" r="6" fill="#E5B7A5" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i / 8) * Math.PI * 2;
                return (
                  <line key={i}
                    x1={Math.cos(a) * 6} y1={Math.sin(a) * 6}
                    x2={Math.cos(a) * 22} y2={Math.sin(a) * 22}
                    stroke="#E5B7A5" strokeWidth="1.5" strokeLinecap="round"
                  />
                );
              })}
            </svg>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 14, letterSpacing: "0.05em" }}>
                ARANEA <span style={{ background: "linear-gradient(135deg,#F2D2C9,#E5B7A5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>DEN</span>
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase" }}>CMS</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)", padding: "8px 10px 6px" }}>
            Page Sections
          </div>
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = active === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActive(sec.id as SectionId)}
                style={{
                  ...navItem,
                  background: isActive ? "rgba(229,183,165,0.12)" : "transparent",
                  color: isActive ? "var(--rose)" : "rgba(255,255,255,0.55)",
                  borderLeft: isActive ? "2px solid var(--rose)" : "2px solid transparent",
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span style={{ fontSize: 13 }}>{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(229,183,165,0.1)", display: "flex", flexDirection: "column", gap: 6 }}>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            style={{ ...navItem, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span style={{ fontSize: 13 }}>View Live Site</span>
          </a>
          <button onClick={handleLogout} style={{ ...navItem, color: "rgba(239,68,68,0.7)" }}>
            <LogOut className="w-4 h-4 shrink-0" />
            <span style={{ fontSize: 13 }}>Sign Out</span>
          </button>
          <div style={{ paddingTop: 8, paddingLeft: 12, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            Admin User
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={main}>
        {/* Top bar */}
        <div style={topBar}>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)" }}>
              Editing
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500, marginTop: 2 }}>
              {ActiveSection.label}
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", padding: "4px 12px", borderRadius: 999, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              Changes save to Firestore → live instantly on site
            </div>
          </div>
        </div>

        {/* Editor area */}
        <div style={{ padding: "32px 40px", maxWidth: 900 }}>
          <EditorComponent />
        </div>
      </main>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const pageBg: React.CSSProperties = {
  background: "#070707",
  fontFamily: "var(--font-sans)",
  color: "var(--color-foreground)",
};

const sidebar: React.CSSProperties = {
  width: 240,
  minHeight: "100vh",
  background: "rgba(229,183,165,0.03)",
  borderRight: "1px solid rgba(229,183,165,0.1)",
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
  position: "sticky",
  top: 0,
  height: "100vh",
};

const navItem: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  width: "100%",
  padding: "9px 12px",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  transition: "all 0.15s",
  textAlign: "left",
  background: "transparent",
};

const main: React.CSSProperties = {
  flex: 1,
  minHeight: "100vh",
  overflow: "auto",
};

const topBar: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "20px 40px",
  background: "rgba(7,7,7,0.85)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(229,183,165,0.08)",
};
