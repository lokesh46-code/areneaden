import { useRef, useState } from "react";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";

interface Props {
  value?: string;
  onChange: (url: string) => void;
  uploadPreset?: string;
  folder?: string;
  label?: string;
}

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;

export function ImageUpload({ value, onChange, uploadPreset = "aranea_cms", folder, label = "Image" }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("upload_preset", uploadPreset);
      if (folder) fd.append("folder", folder);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, {
        method: "POST",
        body: fd,
      });
      if (!res.ok) throw new Error("Upload failed");
      const json = await res.json();
      onChange(json.secure_url as string);
    } catch {
      setError("Upload failed. Check your Cloudinary unsigned preset.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-wider" style={{ color: "var(--rose)" }}>
        {label}
      </label>

      {/* Preview */}
      {value && (
        <div className="relative rounded-xl overflow-hidden h-40 border border-white/10">
          <img src={value} alt="preview" className="w-full h-full object-cover" />
          <button
            onClick={() => onChange("")}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 flex items-center justify-center hover:bg-red-500/80 transition-colors"
          >
            <X className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-rose/50 transition-colors"
        style={{ background: "rgba(229,183,165,0.03)" }}
      >
        {uploading ? (
          <Loader2 className="w-6 h-6 animate-spin" style={{ color: "var(--rose)" }} />
        ) : value ? (
          <Upload className="w-5 h-5" style={{ color: "var(--rose)" }} />
        ) : (
          <ImageIcon className="w-6 h-6 text-white/30" />
        )}
        <span className="text-xs text-white/40">{uploading ? "Uploading…" : "Drop image or click to browse"}</span>
        {error && <span className="text-xs text-red-400">{error}</span>}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {/* Or paste URL */}
      <input
        type="url"
        placeholder="…or paste an image URL"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs focus:border-rose/60 focus:outline-none transition"
        style={{ color: "var(--color-foreground)" }}
      />
    </div>
  );
}
