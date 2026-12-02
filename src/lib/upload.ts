import { createClient } from "@/lib/supabase/client";

const BUCKET = "images";
const MAX_SIDE = 1600;
const MAX_INPUT = 25 * 1024 * 1024; // refuse absurd files before decoding them

export type UploadError = "tooBig" | "failed";

// Shrinks the picture in the browser so uploads stay small and fast.
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode"))), "image/jpeg", 0.85));
}

// Uploads a door picture and returns its public URL.
export async function uploadImage(file: File, calendarId: string, day: number): Promise<{ url: string } | { error: UploadError }> {
  if (file.size > MAX_INPUT) return { error: "tooBig" };
  try {
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return { error: "failed" };
    const blob = await shrink(file);
    const path = `${auth.user.id}/${calendarId}/${day}-${Date.now()}.jpg`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
    if (error) return { error: "failed" };
    return { url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl };
  } catch {
    return { error: "failed" };
  }
}

// Removes a picture we uploaded earlier; other links are left alone.
export async function removeImage(url: string | undefined): Promise<void> {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const i = url?.indexOf(marker) ?? -1;
  if (!url || i < 0) return;
  await createClient().storage.from(BUCKET).remove([decodeURIComponent(url.slice(i + marker.length))]);
}
