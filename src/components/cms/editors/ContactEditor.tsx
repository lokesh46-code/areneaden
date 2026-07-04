import { useState, useEffect } from "react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_CONTACT, type ContactContent } from "../../../lib/cms";
import { sectionTitle, saveRow } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function ContactEditor() {
  const { data, loading } = useCmsSection<ContactContent>("contact", DEFAULT_CONTACT);
  const [form, setForm] = useState<ContactContent>(DEFAULT_CONTACT);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const set = (key: keyof ContactContent, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("contact", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Contact Section</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Eyebrow" value={form.eyebrow} onChange={(v) => set("eyebrow", v)} />
        <Field label="Heading Line 1" value={form.h2Line1} onChange={(v) => set("h2Line1", v)} />
        <Field label="Heading Line 2 (highlight)" value={form.h2Line2} onChange={(v) => set("h2Line2", v)} />
      </div>
      <TextArea label="Subtitle" value={form.subtitle} onChange={(v) => set("subtitle", v)} />

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Email Address" value={form.email} onChange={(v) => set("email", v)} />
        <Field label="Phone Number" value={form.phone} onChange={(v) => set("phone", v)} />
        <Field label="Location" value={form.location} onChange={(v) => set("location", v)} />
      </div>
      <TextArea label="Map Embed URL (OpenStreetMap / Google Maps embed src)" value={form.mapUrl} onChange={(v) => set("mapUrl", v)} rows={2} />
    </div>
  );
}
