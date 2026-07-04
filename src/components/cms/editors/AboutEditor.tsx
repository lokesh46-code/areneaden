import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_ABOUT, type AboutContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";

const ICON_OPTIONS = [
  "Lightbulb","Target","Sparkles","Zap","ShieldCheck","TrendingUp","Star","Heart",
  "Award","Globe","Layers","Cpu","BarChart","CheckCircle2","Rocket","Code2",
];

export function AboutEditor() {
  const { data, loading } = useCmsSection<AboutContent>("about", DEFAULT_ABOUT);
  const [form, setForm] = useState<AboutContent>(DEFAULT_ABOUT);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setItem = (i: number, key: keyof AboutContent["whyItems"][number], val: string) =>
    setForm((f) => {
      const whyItems = [...f.whyItems];
      whyItems[i] = { ...whyItems[i], [key]: val };
      return { ...f, whyItems };
    });

  const addItem = () =>
    setForm((f) => ({ ...f, whyItems: [...f.whyItems, { icon: "Star", title: "New Feature", desc: "Feature description." }] }));

  const removeItem = (i: number) =>
    setForm((f) => ({ ...f, whyItems: f.whyItems.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("about", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>About Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Heading" value={form.h2} onChange={(v) => setForm((f) => ({ ...f, h2: v }))} />
        <Field label="Heading Highlight (italic)" value={form.h2Highlight} onChange={(v) => setForm((f) => ({ ...f, h2Highlight: v }))} />
        <Field label="CTA Text" value={form.ctaText} onChange={(v) => setForm((f) => ({ ...f, ctaText: v }))} />
        <Field label="CTA Link" value={form.ctaHref} onChange={(v) => setForm((f) => ({ ...f, ctaHref: v }))} />
      </div>
      <TextArea label="Body Text" value={form.body} onChange={(v) => setForm((f) => ({ ...f, body: v }))} rows={4} />

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Why Choose Items</div>
        <div className="space-y-4">
          {form.whyItems.map((item, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs text-white/40">Item {i + 1}</span>
                <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <div style={label}>Icon</div>
                  <select style={inp} value={item.icon} onChange={(e) => setItem(i, "icon", e.target.value)}>
                    {ICON_OPTIONS.map((ico) => (
                      <option key={ico} value={ico} style={{ background: "#1a1a1a" }}>{ico}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div style={label}>Title</div>
                  <input style={inp} value={item.title} onChange={(e) => setItem(i, "title", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Description</div>
                  <input style={inp} value={item.desc} onChange={(e) => setItem(i, "desc", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={addItem} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>
    </div>
  );
}
