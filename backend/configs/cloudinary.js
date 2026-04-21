import { v2 as cloudinary } from "cloudinary";

const getCloudinaryConfig = () => ({
  cloudName: process.env.CLOUDINARY_NAME || process.env.CLOUDINARYNAME,
  apiKey: process.env.CLOUDINARY_API_KEY,
  apiSecret:
    process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_SECRET_KEY,
});

const getCloudinaryConfigError = () => {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  if (!cloudName || !apiKey || !apiSecret) {
    return "Cloudinary is not fully configured in backend/.env";
  }

  if (cloudName === "Root") {
    return "CLOUDINARY_NAME is still set to the placeholder value 'Root'";
  }

  return null;
};

const connectCloudinary = async () => {
  const configError = getCloudinaryConfigError();

  if (configError) {
    console.warn(`Cloudinary disabled: ${configError}`);
    return;
  }

  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
};

export { getCloudinaryConfigError };
export default connectCloudinary;
