import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_NAV, type NavContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function NavEditor() {
  const { data, loading } = useCmsSection<NavContent>("nav", DEFAULT_NAV);
  const [form, setForm] = useState<NavContent>(DEFAULT_NAV);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setLink = (i: number, key: "href" | "label", val: string) =>
    setForm((f) => {
      const links = [...f.links];
      links[i] = { ...links[i], [key]: val };
      return { ...f, links };
    });

  const addLink = () =>
    setForm((f) => ({ ...f, links: [...f.links, { href: "#section", label: "New Link" }] }));

  const removeLink = (i: number) =>
    setForm((f) => ({ ...f, links: f.links.filter((_, idx) => idx !== i) }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("nav", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Navigation</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Logo Name" value={form.logoName} onChange={(v) => setForm((f) => ({ ...f, logoName: v }))} />
        <Field label="Logo Highlight" value={form.logoHighlight} onChange={(v) => setForm((f) => ({ ...f, logoHighlight: v }))} />
        <Field label="CTA Button Text" value={form.ctaText} onChange={(v) => setForm((f) => ({ ...f, ctaText: v }))} />
        <Field label="CTA Button Link" value={form.ctaHref} onChange={(v) => setForm((f) => ({ ...f, ctaHref: v }))} />
      </div>

      <div>
        <div style={{ ...label, marginBottom: 12 }}>Navigation Links</div>
        <div className="space-y-3">
          {form.links.map((lnk, i) => (
            <div key={i} style={cardStyle} className="flex gap-3 items-center">
              <input style={inp} placeholder="Label" value={lnk.label} onChange={(e) => setLink(i, "label", e.target.value)} className="flex-1" />
              <input style={inp} placeholder="href (e.g. #services)" value={lnk.href} onChange={(e) => setLink(i, "href", e.target.value)} className="flex-1" />
              <button onClick={() => removeLink(i)} className="text-red-400 hover:text-red-300 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={addLink} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Link
        </button>
      </div>
    </div>
  );
}
