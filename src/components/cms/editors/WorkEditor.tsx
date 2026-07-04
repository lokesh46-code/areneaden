import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_WORK, type WorkContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";
import { ImageUpload } from "../ImageUpload";

const HUE_PRESETS = [
  "from-rose/30 to-amber-900/20",
  "from-amber-900/30 to-rose/20",
  "from-rose/40 to-stone-900/40",
  "from-stone-900/30 to-rose/30",
  "from-rose/25 to-amber-800/30",
  "from-amber-900/20 to-rose/40",
];

export function WorkEditor() {
  const { data, loading } = useCmsSection<WorkContent>("work", DEFAULT_WORK);
  const [form, setForm] = useState<WorkContent>(DEFAULT_WORK);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setProject = (i: number, key: keyof WorkContent["projects"][number], val: string) =>
    setForm((f) => {
      const projects = [...f.projects];
      projects[i] = { ...projects[i], [key]: val };
      return { ...f, projects };
    });

  const addProject = () =>
    setForm((f) => ({ ...f, projects: [...f.projects, { title: "New Project", cat: f.categories[1] ?? "All", tag: "Design", hue: HUE_PRESETS[0], imageUrl: "" }] }));

  const removeProject = (i: number) =>
    setForm((f) => ({ ...f, projects: f.projects.filter((_, idx) => idx !== i) }));

  const setCategory = (i: number, val: string) =>
    setForm((f) => {
      const categories = [...f.categories];
      categories[i] = val;
      return { ...f, categories };
    });

  const addCategory = () =>
    setForm((f) => ({ ...f, categories: [...f.categories, "New Category"] }));

  const removeCategory = (i: number) =>
    setForm((f) => ({ ...f, categories: f.categories.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("work", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Work / Portfolio</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>
      <TextArea label="Subtitle" value={form.sub} onChange={(v) => setForm((f) => ({ ...f, sub: v }))} />

      {/* Filter categories */}
      <div>
        <div style={{ ...label, marginBottom: 12 }}>Filter Categories</div>
        <div className="space-y-2">
          {form.categories.map((cat, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input style={inp} value={cat} onChange={(e) => setCategory(i, e.target.value)} className="flex-1" disabled={i === 0} />
              {i > 0 && (
                <button onClick={() => removeCategory(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button onClick={addCategory} style={addBtn}><Plus className="w-4 h-4" /> Add Category</button>
      </div>

      {/* Projects */}
      <div>
        <div style={{ ...label, marginBottom: 12 }}>Projects</div>
        <div className="space-y-6">
          {form.projects.map((p, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-white/40">Project {i + 1}</span>
                <button onClick={() => removeProject(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div style={label}>Title</div>
                  <input style={inp} value={p.title} onChange={(e) => setProject(i, "title", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Tag</div>
                  <input style={inp} value={p.tag} onChange={(e) => setProject(i, "tag", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Category</div>
                  <select style={inp} value={p.cat} onChange={(e) => setProject(i, "cat", e.target.value)}>
                    {form.categories.map((c) => (
                      <option key={c} value={c} style={{ background: "#1a1a1a" }}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div style={label}>Gradient (fallback)</div>
                  <select style={inp} value={p.hue} onChange={(e) => setProject(i, "hue", e.target.value)}>
                    {HUE_PRESETS.map((h) => (
                      <option key={h} value={h} style={{ background: "#1a1a1a" }}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>
              <ImageUpload label="Project Image (optional)" value={p.imageUrl} onChange={(url) => setProject(i, "imageUrl", url)} folder="aranea/work" />
            </div>
          ))}
        </div>
        <button onClick={addProject} style={addBtn}><Plus className="w-4 h-4" /> Add Project</button>
      </div>
    </div>
  );
}
