import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_PROCESS, type ProcessContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, SaveBtn, EditorSkeleton } from "./HeroEditor";

const ICON_OPTIONS = [
  "Search","FlaskConical","Compass","Palette","Code","TestTube","Rocket","LineChart",
  "Lightbulb","Target","Zap","Shield","CheckCircle2","Star","BarChart","Globe",
];

export function ProcessEditor() {
  const { data, loading } = useCmsSection<ProcessContent>("process", DEFAULT_PROCESS);
  const [form, setForm] = useState<ProcessContent>(DEFAULT_PROCESS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setStep = (i: number, key: keyof ProcessContent["steps"][number], val: string) =>
    setForm((f) => {
      const steps = [...f.steps];
      steps[i] = { ...steps[i], [key]: val };
      return { ...f, steps };
    });

  const addStep = () =>
    setForm((f) => ({ ...f, steps: [...f.steps, { icon: "Star", t: "New Step", d: "Step description." }] }));

  const removeStep = (i: number) =>
    setForm((f) => ({ ...f, steps: f.steps.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("process", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Process Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => setForm((f) => ({ ...f, eyebrow: v }))} />
        <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        <Field label="Title Highlight" value={form.titleHighlight} onChange={(v) => setForm((f) => ({ ...f, titleHighlight: v }))} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Process Steps</div>
        <div className="space-y-4">
          {form.steps.map((step, i) => (
            <div key={i} style={cardStyle}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs" style={{ color: "var(--rose)" }}>STEP {String(i + 1).padStart(2, "0")}</span>
                <button onClick={() => removeStep(i)} className="text-red-400 hover:text-red-300 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <div style={label}>Icon</div>
                  <select style={inp} value={step.icon} onChange={(e) => setStep(i, "icon", e.target.value)}>
                    {ICON_OPTIONS.map((ico) => (
                      <option key={ico} value={ico} style={{ background: "#1a1a1a" }}>{ico}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div style={label}>Step Name</div>
                  <input style={inp} value={step.t} onChange={(e) => setStep(i, "t", e.target.value)} />
                </div>
                <div>
                  <div style={label}>Description</div>
                  <input style={inp} value={step.d} onChange={(e) => setStep(i, "d", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={addStep} style={addBtn}><Plus className="w-4 h-4" /> Add Step</button>
      </div>
    </div>
  );
}
