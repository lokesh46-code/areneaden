import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useCmsSection } from "../../../hooks/useCmsSection";
import { setCmsSection, DEFAULT_FOOTER, type FooterContent } from "../../../lib/cms";
import { inp, label, sectionTitle, addBtn, saveRow, cardStyle } from "./editorStyles";
import { Field, TextArea, SaveBtn, EditorSkeleton } from "./HeroEditor";

const SOCIAL_ICONS = ["Instagram", "Twitter", "Linkedin", "Github", "Youtube", "Facebook", "Tiktok"];

export function FooterEditor() {
  const { data, loading } = useCmsSection<FooterContent>("footer", DEFAULT_FOOTER);
  const [form, setForm] = useState<FooterContent>(DEFAULT_FOOTER);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!loading) setForm(data); }, [data, loading]);

  const setSocial = (i: number, key: "icon" | "href", val: string) =>
    setForm((f) => {
      const socialLinks = [...f.socialLinks];
      socialLinks[i] = { ...socialLinks[i], [key]: val };
      return { ...f, socialLinks };
    });

  const setQuickLink = (i: number, key: "label" | "href", val: string) =>
    setForm((f) => {
      const quickLinks = [...f.quickLinks];
      quickLinks[i] = { ...quickLinks[i], [key]: val };
      return { ...f, quickLinks };
    });

  const setServiceLink = (i: number, key: "label" | "href", val: string) =>
    setForm((f) => {
      const serviceLinks = [...f.serviceLinks];
      serviceLinks[i] = { ...serviceLinks[i], [key]: val };
      return { ...f, serviceLinks };
    });

  const handleSave = async () => {
    setSaving(true);
    await setCmsSection("footer", form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) return <EditorSkeleton />;

  return (
    <div className="space-y-8">
      <div style={saveRow}>
        <h2 style={sectionTitle}>Footer</h2>
        <SaveBtn saving={saving} saved={saved} onClick={handleSave} />
      </div>

      <TextArea label="Brand Tagline" value={form.tagline} onChange={(v) => setForm((f) => ({ ...f, tagline: v }))} rows={2} />

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Newsletter Title" value={form.newsletterTitle} onChange={(v) => setForm((f) => ({ ...f, newsletterTitle: v }))} />
        <Field label="Newsletter Subtitle" value={form.newsletterSub} onChange={(v) => setForm((f) => ({ ...f, newsletterSub: v }))} />
        <Field label="Copyright Text" value={form.copyright} onChange={(v) => setForm((f) => ({ ...f, copyright: v }))} />
      </div>

      {/* Social Links */}
      <div>
        <div style={{ ...label, marginBottom: 12 }}>Social Links</div>
        <div className="space-y-3">
          {form.socialLinks.map((link, i) => (
            <div key={i} style={cardStyle} className="flex gap-3 items-center">
              <select style={{ ...inp, maxWidth: 140 }} value={link.icon} onChange={(e) => setSocial(i, "icon", e.target.value)}>
                {SOCIAL_ICONS.map((ico) => (
                  <option key={ico} value={ico} style={{ background: "#1a1a1a" }}>{ico}</option>
                ))}
              </select>
              <input style={{ ...inp, flex: 1 }} placeholder="URL" value={link.href} onChange={(e) => setSocial(i, "href", e.target.value)} />
              <button onClick={() => setForm((f) => ({ ...f, socialLinks: f.socialLinks.filter((_, idx) => idx !== i) }))} className="text-red-400 hover:text-red-300 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={() => setForm((f) => ({ ...f, socialLinks: [...f.socialLinks, { icon: "Instagram", href: "#" }] }))} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Social
        </button>
      </div>

      {/* Quick Links */}
      <div>
        <div style={{ ...label, marginBottom: 12 }}>Quick Links</div>
        <div className="space-y-2">
          {form.quickLinks.map((link, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input style={{ ...inp, flex: 1 }} placeholder="Label" value={link.label} onChange={(e) => setQuickLink(i, "label", e.target.value)} />
              <input style={{ ...inp, flex: 1 }} placeholder="href" value={link.href} onChange={(e) => setQuickLink(i, "href", e.target.value)} />
              <button onClick={() => setForm((f) => ({ ...f, quickLinks: f.quickLinks.filter((_, idx) => idx !== i) }))} className="text-red-400 hover:text-red-300 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={() => setForm((f) => ({ ...f, quickLinks: [...f.quickLinks, { label: "New Link", href: "#" }] }))} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Quick Link
        </button>
      </div>

      {/* Service Links */}
      <div>
        <div style={{ ...label, marginBottom: 12 }}>Service Links</div>
        <div className="space-y-2">
          {form.serviceLinks.map((link, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input style={{ ...inp, flex: 1 }} placeholder="Label" value={link.label} onChange={(e) => setServiceLink(i, "label", e.target.value)} />
              <input style={{ ...inp, flex: 1 }} placeholder="href" value={link.href} onChange={(e) => setServiceLink(i, "href", e.target.value)} />
              <button onClick={() => setForm((f) => ({ ...f, serviceLinks: f.serviceLinks.filter((_, idx) => idx !== i) }))} className="text-red-400 hover:text-red-300 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <button onClick={() => setForm((f) => ({ ...f, serviceLinks: [...f.serviceLinks, { label: "New Service", href: "#" }] }))} style={addBtn}>
          <Plus className="w-4 h-4" /> Add Service Link
        </button>
      </div>
    </div>
  );
}
