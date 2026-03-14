import { v2 as cloudinary } from "cloudinary";

// Cloudinary config should be set at app startup (already done in utils)

export async function cloudinaryUpload(imagePath: string, options?: object) {
  return cloudinary.uploader.upload(imagePath, options);
}

export async function cloudinaryGetResource(
  publicId: string,
  options?: object,
) {
  return cloudinary.api.resource(publicId, options);
}

export async function cloudinaryDelete(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}
