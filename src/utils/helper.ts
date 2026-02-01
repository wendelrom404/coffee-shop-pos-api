// Sanitize product name for use as Cloudinary public_id
export function sanitizeForPublicId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_") // Replace non-alphanumeric with underscores
    .replace(/^_+|_+$/g, ""); // Trim leading/trailing underscores
}
