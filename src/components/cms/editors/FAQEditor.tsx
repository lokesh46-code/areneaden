import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_FAQ, type FAQContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function FAQEditor() {
  const { data, loading } = useCmsSection<FAQContent>("faq", DEFAULT_FAQ);
  const [form, setForm] = useState<FAQContent>(DEFAULT_FAQ);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setItem = (i: number, key: "q" | "a", val: string) =>
    setForm((f) => {
      const items = [...f.items];
      items[i] = { ...items[i], [key]: val };
      return { ...f, items };
    });

  const addItem = () =>
    setForm((f) => ({ ...f, items: [...f.items, { q: "New question?", a: "Answer goes here." }] }));

  const removeItem = (i: number) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("faq", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>FAQ Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Questions & Answers</div>
        <div className="space-y-4">
          {form.items.map((item, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs text-white/40">Q{i + 1}</span>
                <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <div style={label}>Question</div>
                  <input style={inp} value={item.q} onChange={(e) => setItem(i, "q", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Answer</div>
                  <textarea style={{ ...inp, resize: "vertical" } as React.CSSProperties} rows={3} value={item.a} onChange={(e) => setItem(i, "a", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={addItem} style={addBtn}><Plus className="w-4 h-4" /> Add Question</button>
      </div>
    </div>
  );
}
