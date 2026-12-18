import "server-only";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

/** Uploads an image File from a form to Cloudinary and returns its secure URL, or "" if no file was sent. */
export async function uploadLogo(file: FormDataEntryValue | null): Promise<string> {
  if (!file || typeof file === "string" || file.size === 0) return "";
  if (!ALLOWED.includes(file.type)) throw new Error("Logo must be a PNG, JPG, WebP or SVG image.");
  if (file.size > MAX_BYTES) throw new Error("Logo must be smaller than 2 MB.");

  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "workline/logos",
          resource_type: "image",
          transformation: [{ width: 256, height: 256, crop: "limit" }],
        },
        (err, res) => (err || !res ? reject(err ?? new Error("Upload failed")) : resolve(res)),
      )
      .end(buffer);
  });
  return result.secure_url;
}
