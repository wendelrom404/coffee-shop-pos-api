import { v2 as cloudinary } from "cloudinary";
import { cloudinaryUpload, cloudinaryGetResource, cloudinaryDelete } from "../api/cloudinary.api";

// Configure Cloudinary once at module load (keep for safety)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Uploads an image to Cloudinary.
 * @param imagePath Local file path to the image
 * @returns The secure URL of the uploaded image, or throws on error
 */
export async function uploadImage(imagePath: string, publicId?: string): Promise<string> {
  const options: any = {
    use_filename: true,
    unique_filename: false, // Use product name as is
    overwrite: false,
    folder: "products",
  };
  if (publicId) {
    options.public_id = publicId;
  }
  try {
    const uploadResult = await cloudinaryUpload(imagePath, options);
    // Return an optimized + cropped delivery URL for better UI/UX
    const transformedUrl = cloudinary.url(options.public_id, {
      fetch_format: "auto",
      quality: "auto",
      crop: "auto",
      gravity: "auto", 
      width: 600,
      height: 600,
    });
    return transformedUrl || uploadResult.secure_url;
  } catch (error) {
    console.error("Error uploading image to Cloudinary:", error);
    throw error;
  }
}

/**
 * Gets details of an uploaded image from Cloudinary.
 * @param publicId The public ID of the image
 * @returns Asset info object, or throws on error
 */
export const getAssetInfo = async (publicId: string) => {
  const options = { colors: true };
  try {
    const result = await cloudinaryGetResource(publicId, options);
    return result;
  } catch (error) {
    console.error("Error fetching asset info from Cloudinary:", error);
    throw error;
  }
};

/**
 * Deletes an image from Cloudinary by public ID.
 * @param publicId The public ID of the image
 * @returns Result of the deletion
 */
export const deleteImage = async (publicId: string | undefined) => {
  try {
    const result = await cloudinaryDelete(publicId || "");
    return result;
  } catch (error) {
    console.error("Error deleting image from Cloudinary:", error);
    throw error;
  }
};
