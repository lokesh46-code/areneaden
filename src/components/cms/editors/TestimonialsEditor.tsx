import { useState, useEffect } from "react";
import { Plus, Trash2, Star } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_TESTIMONIALS, type TestimonialsContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function TestimonialsEditor() {
  const { data, loading } = useCmsSection<TestimonialsContent>("testimonials", DEFAULT_TESTIMONIALS);
  const [form, setForm] = useState<TestimonialsContent>(DEFAULT_TESTIMONIALS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setItem = (i: number, key: keyof TestimonialsContent["items"][number], val: string | number) =>
    setForm((f) => {
      const items = [...f.items];
      items[i] = { ...items[i], [key]: val };
      return { ...f, items };
    });

  const addItem = () =>
    setForm((f) => ({ ...f, items: [...f.items, { name: "Client Name", role: "Role, Company", quote: "Testimonial text here.", stars: 5 }] }));

  const removeItem = (i: number) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("testimonials", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Testimonials</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Testimonials</div>
        <div className="space-y-6">
          {form.items.map((item, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-white/40">Review {i + 1}</span>
                <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-3 mb-3">
                <div>
                  <div style={label}>Name</div>
                  <input style={inp} value={item.name} onChange={(e) => setItem(i, "name", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Role / Company</div>
                  <input style={inp} value={item.role} onChange={(e) => setItem(i, "role", e.target.value)} />
                </div>
              </div>
              <div className="mb-3">
                <div style={label}>Quote</div>
                <textarea style={{ ...inp, resize: "vertical" } as React.CSSProperties} rows={3} value={item.quote} onChange={(e) => setItem(i, "quote", e.target.value)} />
              </div>
              <div>
                <div style={label}>Star Rating</div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} onClick={() => setItem(i, "stars", n)} className="transition-transform hover:scale-110">
                      <Star
                        className="w-5 h-5"
                        style={{ color: "var(--rose)", fill: n <= item.stars ? "var(--rose)" : "transparent" }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={addItem} style={addBtn}><Plus className="w-4 h-4" /> Add Testimonial</button>
      </div>
    </div>
  );
}
