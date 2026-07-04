import { useState, useEffect } from "react";
import { Plus, Trash2, Check } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_PRICING, type PricingContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function PricingEditor() {
  const { data, loading } = useCmsSection<PricingContent>("pricing", DEFAULT_PRICING);
  const [form, setForm] = useState<PricingContent>(DEFAULT_PRICING);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setTier = (i: number, key: keyof PricingContent["tiers"][number], val: unknown) =>
    setForm((f) => {
      const tiers = [...f.tiers];
      tiers[i] = { ...tiers[i], [key]: val };
      return { ...f, tiers };
    });

  const setFeature = (ti: number, fi: number, val: string) =>
    setForm((f) => {
      const tiers = [...f.tiers];
      const features = [...tiers[ti].features];
      features[fi] = val;
      tiers[ti] = { ...tiers[ti], features };
      return { ...f, tiers };
    });

  const addFeature = (ti: number) =>
    setForm((f) => {
      const tiers = [...f.tiers];
      tiers[ti] = { ...tiers[ti], features: [...tiers[ti].features, "New feature"] };
      return { ...f, tiers };
    });

  const removeFeature = (ti: number, fi: number) =>
    setForm((f) => {
      const tiers = [...f.tiers];
      tiers[ti] = { ...tiers[ti], features: tiers[ti].features.filter((_, idx) => idx !== fi) };
      return { ...f, tiers };
    });

  const addTier = () =>
    setForm((f) => ({ ...f, tiers: [...f.tiers, { name: "New Tier", price: "Custom", tagline: "For growing teams.", features: ["Feature 1"] }] }));

  const removeTier = (i: number) =>
    setForm((f) => ({ ...f, tiers: f.tiers.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("pricing", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Pricing Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Pricing Tiers</div>
        <div className="space-y-6">
          {form.tiers.map((tier, ti) => (
            <div key={ti} style={{ ...cardStyle, borderColor: tier.featured ? "rgba(229,183,165,0.3)" : undefined }}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-white/40">Tier {ti + 1}</span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs cursor-pointer" style={{ color: "var(--rose)" }}>
                    <input
                      type="checkbox"
                      checked={!!tier.featured}
                      onChange={(e) => setTier(ti, "featured", e.target.checked)}
                      className="accent-rose-400"
                    />
                    Featured (Most Popular)
                  </label>
                  <button onClick={() => removeTier(ti)} className="text-red-400 hover:text-red-300 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-3 mb-4">
                <div>
                  <div style={label}>Tier Name</div>
                  <input style={inp} value={tier.name} onChange={(e) => setTier(ti, "name", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Price</div>
                  <input style={inp} value={tier.price} onChange={(e) => setTier(ti, "price", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Tagline</div>
                  <input style={inp} value={tier.tagline} onChange={(e) => setTier(ti, "tagline", e.target.value)} />
                </div>
              </div>
              <div>
                <div style={{ ...label, marginBottom: 8 }}>Features</div>
                <div className="space-y-2">
                  {tier.features.map((feat, fi) => (
                    <div key={fi} className="flex gap-2 items-center">
                      <Check className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--rose)" }} />
                      <input style={{ ...inp, flex: 1 }} value={feat} onChange={(e) => setFeature(ti, fi, e.target.value)} />
                      <button onClick={() => removeFeature(ti, fi)} className="text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <button onClick={() => addFeature(ti)} style={{ ...addBtn, marginTop: 8, fontSize: 11 }}>
                  <Plus className="w-3 h-3" /> Add Feature
                </button>
              </div>
            </div>
          ))}
        </div>
        <button onClick={addTier} style={addBtn}><Plus className="w-4 h-4" /> Add Tier</button>
      </div>
    </div>
  );
}
