import { useState, useEffect } from "react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_GLOBAL, type GlobalContent } from "../../../lib/cms";
import { sectionTitle, saveRow } from "./editorStyles";
import { Field, SaveBtn, EditorSkeleton } from "./HeroEditor";

export function GlobalEditor() {
  const { data, loading } = useCmsSection<GlobalContent>("global", DEFAULT_GLOBAL);
  const [form, setForm] = useState<GlobalContent>(DEFAULT_GLOBAL);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("global", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Global Settings</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <div className="p-6 rounded-2xl border border-white/10" style={{ background: "rgba(229,183,165,0.05)" }}>
        <Field
          label="WhatsApp Number (digits only, with country code)"
          value={form.whatsappNumber}
          onChange={(v) => setForm((f) => ({ ...f, whatsappNumber: v }))}
          placeholder="14155550199"
        />
        <p className="mt-2 text-xs text-white/30">This number powers the WhatsApp floating chat button. Include country code without + sign (e.g. 919876543210 for India).</p>
      </div>
    </div>
  );
}
