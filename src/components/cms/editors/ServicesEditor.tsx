import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_SERVICES, type ServicesContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";

const ICON_OPTIONS = [
  "Code2","PenTool","Smartphone","Megaphone","Palette","Video","Search","Cloud",
  "Globe","Layers","Zap","Star","Heart","Shield","Cpu","Database","BarChart","Mail",
];

export function ServicesEditor() {
  const { data, loading } = useCmsSection<ServicesContent>("services", DEFAULT_SERVICES);
  const [form, setForm] = useState<ServicesContent>(DEFAULT_SERVICES);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setItem = (i: number, key: keyof ServicesContent["items"][number], val: string) =>
    setForm((f) => {
      const items = [...f.items];
      items[i] = { ...items[i], [key]: val };
      return { ...f, items };
    });

  const addItem = () =>
    setForm((f) => ({ ...f, items: [...f.items, { icon: "Star", title: "New Service", desc: "Service description." }] }));

  const removeItem = (i: number) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("services", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Services Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight (italic part)" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>
      <TextArea label="Subtitle" value={form.sub} onChange={(v) => setForm((f) => ({ ...f, sub: v }))} />

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Service Cards</div>
        <div className="space-y-4">
          {form.items.map((item, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs text-white/40">Card {i + 1}</span>
                <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <div style={label}>Icon</div>
                  <select
                    style={{ ...inp }}
                    value={item.icon}
                    onChange={(e) => setItem(i, "icon", e.target.value)}
                  >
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
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>
    </div>
  );
}
