import { useState, useEffect } from "react";
import { Plus, Trash2, Save, CheckCircle2, Loader2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_HERO, type HeroContent } from "../../../lib/cms";
import { inp, ta, label, sectionTitle, addBtn, saveRow } from "./editorStyles";

export function HeroEditor() {
  const { data, loading } = useCmsSection<HeroContent>("hero", DEFAULT_HERO);
  const [form, setForm] = useState<HeroContent>(DEFAULT_HERO);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const set = (key: keyof HeroContent, val: unknown) =>
    setForm((f) => ({ ...f, [key]: val }));

  const setStat = (i: number, key: "n" | "l", val: string) =>
    setForm((f) => {
      const stats = [...f.stats];
      stats[i] = { ...stats[i], [key]: val };
      return { ...f, stats };
    });

  const addStat = () =>
    setForm((f) => ({ ...f, stats: [...f.stats, { n: "0+", l: "New Stat" }] }));

  const removeStat = (i: number) =>
    setForm((f) => ({ ...f, stats: f.stats.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("hero", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      {/* Save row */}
      <div style={saveRow}>
        <h2 style={sectionTitle}>Hero Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Badge Text" value={form.badgeText} onChange={(v) => set("badgeText", v)} />
        <Field label="Headline (line 1)" value={form.headline} onChange={(v) => set("headline", v)} />
        <Field label="Headline Highlight" value={form.headlineHighlight} onChange={(v) => set("headlineHighlight", v)} />
      </div>

      <TextArea label="Subtitle" value={form.subtitle} onChange={(v) => set("subtitle", v)} />

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="CTA 1 Text" value={form.cta1Text} onChange={(v) => set("cta1Text", v)} />
        <Field label="CTA 1 Link" value={form.cta1Href} onChange={(v) => set("cta1Href", v)} />
        <Field label="CTA 2 Text" value={form.cta2Text} onChange={(v) => set("cta2Text", v)} />
        <Field label="CTA 2 Link" value={form.cta2Href} onChange={(v) => set("cta2Href", v)} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Stats</div>
        <div className="space-y-3">
          {form.stats.map((s, i) => (
            <div key={i} className="flex gap-3 items-center p-4 rounded-xl border border-white/10 bg-white/3">
              <input style={inp} placeholder="Number (e.g. 250+)" value={s.n} onChange={(e) => setStat(i, "n", e.target.value)} className="flex-1" />
              <input style={inp} placeholder="Label" value={s.l} onChange={(e) => setStat(i, "l", e.target.value)} className="flex-1" />
              <button onClick={() => removeStat(i)} className="text-red-400 hover:text-red-300 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={addStat} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Stat
        </button>
      </div>
    </div>
  );
}

// ─── Shared mini-components ───────────────────────────────────────────────────

export function Field({ label: lbl, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <div style={label}>{lbl}</div>
      <input style={inp} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? lbl} />
    </div>
  );
}

export function TextArea({ label: lbl, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div>
      <div style={label}>{lbl}</div>
      <textarea style={{ ...inp, resize: "vertical" }} value={value} onChange={(e) => onChange(e.target.value)} rows={rows} />
    </div>
  );
}

export function SaveBtn({ saving, saved, onClick }: { saving: boolean; saved: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all disabled:opacity-60"
      style={{ background: "linear-gradient(135deg, #F2D2C9, #E5B7A5)", color: "#0a0a0a" }}
    >
      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
      {saving ? "Saving…" : saved ? "Saved!" : "Save Changes"}
    </button>
  );
}

export function EditorSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-12 rounded-xl bg-white/5" />
      ))}
    </div>
  );
}
