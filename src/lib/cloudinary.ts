import { Cloudinary } from "@cloudinary/url-gen";
import { fill, scale, crop } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { auto as autoFormat } from "@cloudinary/url-gen/actions/delivery";
import { auto as autoQuality } from "@cloudinary/url-gen/actions/delivery";

// ─── Cloudinary instance ──────────────────────────────────────────────────────
export const cloudinary = new Cloudinary({
  cloud: {
    cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string,
  },
  url: {
    secure: true, // always use https
  },
});

// ─── Upload helper (unsigned) ─────────────────────────────────────────────────
// Requires an "unsigned" upload preset configured in Cloudinary dashboard:
// Settings → Upload → Upload presets → Add preset → Signing Mode: Unsigned
export async function uploadToCloudinary(
  file: File,
  uploadPreset: string = "ml_default",
  folder?: string
): Promise<CloudinaryUploadResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY as string);
  if (folder) formData.append("folder", folder);

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;
  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message ?? "Cloudinary upload failed");
  }

  return res.json() as Promise<CloudinaryUploadResult>;
}

// ─── URL helpers ──────────────────────────────────────────────────────────────

/** Get an optimised image URL (auto format + quality, resized) */
export function getImageUrl(
  publicId: string,
  width?: number,
  height?: number
): string {
  const img = cloudinary.image(publicId);
  img.delivery(autoFormat()).delivery(autoQuality());
  if (width && height) {
    img.resize(fill().width(width).height(height).gravity(autoGravity()));
  } else if (width) {
    img.resize(scale().width(width));
  }
  return img.toURL();
}

/** Get an optimised video URL */
export function getVideoUrl(publicId: string, width?: number): string {
  const vid = cloudinary.video(publicId);
  if (width) vid.resize(scale().width(width));
  return vid.toURL();
}

/** Get a raw/generic asset URL */
export function getRawUrl(publicId: string): string {
  return cloudinary.image(publicId).toURL();
}

// ─── Types ────────────────────────────────────────────────────────────────────
export interface CloudinaryUploadResult {
  asset_id: string;
  public_id: string;
  version: number;
  version_id: string;
  signature: string;
  width: number;
  height: number;
  format: string;
  resource_type: "image" | "video" | "raw" | "auto";
  created_at: string;
  bytes: number;
  type: string;
  url: string;
  secure_url: string;
  folder: string;
  original_filename: string;
}
