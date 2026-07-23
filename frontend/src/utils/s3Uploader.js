import axios from "axios";

const BASE_URL = "http://localhost:3000";

/**
 * Request a pre-signed S3 URL from our backend and upload the file directly to AWS S3.
 * 
 * @param {File} file - The image file selected by the user.
 * @param {Function} onProgress - Optional callback function to track upload progress (0 to 100).
 * @returns {Promise<string>} - Resolves with the public S3 URL of the uploaded image.
 */
export const uploadImageToS3 = async (file, onProgress) => {
    try {
        // 1. Ask the backend for a cryptographic pre-signed upload URL
        const response = await axios.get(`${BASE_URL}/vendor/pre-signed-url`, {
            params: {
                fileName: file.name,
                fileType: file.type
            },
            withCredentials: true // Attach local cookies (jwt token)
        });

        const { uploadUrl, imageUrl } = response.data;

        if (!uploadUrl || !imageUrl) {
            throw new Error("Invalid pre-signed URL data received from backend.");
        }

        // 2. Put the image file directly into the S3 bucket using Axios
        await axios.put(uploadUrl, file, {
            headers: {
                "Content-Type": file.type
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onProgress(percentCompleted);
                }
            }
        });

        return imageUrl;
    } catch (error) {
        console.error("S3 Upload error:", error);
        throw new Error(
            error.response?.data?.error || 
            error.message || 
            "Image upload to S3 failed."
        );
    }
};
