// Shared inline styles for CMS editor inputs — keeps editors visually consistent
// without coupling them to Tailwind class strings.

export const inp: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "10px 14px",
  fontSize: 13,
  color: "var(--color-foreground)",
  outline: "none",
  transition: "border-color 0.2s",
};

export const ta: React.CSSProperties = {
  ...inp,
  resize: "vertical" as const,
};

export const label: React.CSSProperties = {
  fontSize: 11,
  textTransform: "uppercase" as const,
  letterSpacing: "0.15em",
  color: "var(--rose)",
  marginBottom: 6,
  display: "block",
};

export const sectionTitle: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: 22,
  fontWeight: 500,
  color: "var(--color-foreground)",
};

export const addBtn: React.CSSProperties = {
  marginTop: 12,
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "7px 16px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 500,
  background: "rgba(229,183,165,0.12)",
  border: "1px solid rgba(229,183,165,0.25)",
  color: "var(--rose)",
  cursor: "pointer",
  transition: "all 0.2s",
};

export const saveRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap" as const,
  gap: 12,
};

export const cardStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 14,
  padding: 16,
};
