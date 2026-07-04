import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Loader2, Lock, Eye, EyeOff } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (localStorage.getItem("aranea_admin_auth") === "true") {
      navigate({ to: "/admin/dashboard" });
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    // Simulate slight delay for effect
    await new Promise(r => setTimeout(r, 600));

    if (password.trim().toLowerCase() === "admin 123" || password.trim().toLowerCase() === "admin123") {
      localStorage.setItem("aranea_admin_auth", "true");
      navigate({ to: "/admin/dashboard" });
    } else {
      setError("Invalid access code.");
      setLoading(false);
    }
  };

  return (
    <div style={bg} className="flex items-center justify-center min-h-screen px-4">
      {/* Spider web subtle background */}
      <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <line key={i}
              x1="50%" y1="50%"
              x2={`${50 + Math.cos(a) * 60}%`} y2={`${50 + Math.sin(a) * 60}%`}
              stroke="#E5B7A5" strokeWidth="0.5"
            />
          );
        })}
        {[10, 20, 30, 40].map((r) => (
          <circle key={r} cx="50%" cy="50%" r={`${r}%`} fill="none" stroke="#E5B7A5" strokeWidth="0.3" />
        ))}
      </svg>

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div style={card}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: "rgba(229,183,165,0.12)", border: "1px solid rgba(229,183,165,0.2)" }}>
              <svg viewBox="-25 -25 50 50" width="36" height="36">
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
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--color-foreground)" }}>
              ARANEA <span style={{ background: "linear-gradient(135deg,#F2D2C9,#E5B7A5,#B8846E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>DEN</span>
            </h1>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Content Management System</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label style={lbl}>Access Code</label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin code"
                  required
                  style={{ ...field, paddingLeft: 42, paddingRight: 42 }}
                />
                <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#f87171" }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                marginTop: 8,
                padding: "12px",
                borderRadius: 999,
                background: "linear-gradient(135deg, #F2D2C9, #E5B7A5)",
                color: "#0a0a0a",
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: "0.02em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                transition: "all 0.3s",
              }}
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {loading ? "Verifying…" : "Enter CMS"}
            </button>
          </form>

          <p style={{ marginTop: 24, textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
            Admin access only — unauthorised access is prohibited.
          </p>
        </div>
      </div>
    </div>
  );
}

const bg: React.CSSProperties = {
  minHeight: "100vh",
  background: "radial-gradient(ellipse at top, rgba(229,183,165,0.08), transparent 60%), #050505",
  position: "relative",
  overflow: "hidden",
};

const card: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(229,183,165,0.07), rgba(255,255,255,0.02))",
  border: "1px solid rgba(229,183,165,0.16)",
  borderRadius: 24,
  padding: 40,
  backdropFilter: "blur(24px)",
};

const lbl: React.CSSProperties = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: "0.15em",
  color: "var(--rose)",
};

const field: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "11px 14px",
  fontSize: 14,
  color: "var(--color-foreground)",
  outline: "none",
  transition: "border-color 0.2s",
};
