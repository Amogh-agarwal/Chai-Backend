
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (filePath) => {
  try {
    if (!filePath) return null;

    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto"
    });

    console.log("Cloudinary upload successful:", {
      resource_type: response.resource_type,
      secure_url: response.secure_url,
      bytes: response.bytes
    });

    return response;
  } catch (error) {
    console.error("CLOUDINARY UPLOAD ERROR:", error.message);
    return null;
  } finally {
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

const deleteFromCloudinary = async (publicId, resourceType = "image") => {
  try {
    if (!publicId) return null;

    return await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType
    });
  } catch (error) {
    console.error("Cloudinary deletion failed:", error.message);
    return null;
  }
};

export { uploadOnCloudinary, deleteFromCloudinary };
