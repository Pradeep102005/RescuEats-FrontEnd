import React, { useState } from "react";
import { uploadImageToS3 } from "../utils/s3Uploader";

/**
 * ImageUploader Component
 * Provides a UI for selecting a file, showing a local preview, uploading it directly to AWS S3,
 * and passing the uploaded image URL back to the parent form.
 * 
 * @param {Function} onUploadSuccess - Callback triggered when S3 upload completes successfully. Receives string (imageUrl).
 * @param {Function} onUploadError - Callback triggered if the upload fails. Receives error message.
 */
const ImageUploader = ({ onUploadSuccess, onUploadError }) => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState("idle"); // idle | uploading | success | error
    const [errorMsg, setErrorMsg] = useState("");

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        // Client-side validation: must be an image
        if (!selectedFile.type.startsWith("image/")) {
            const err = "Selected file must be an image (PNG, JPG, WEBP, etc.)";
            setStatus("error");
            setErrorMsg(err);
            if (onUploadError) onUploadError(err);
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
        setStatus("uploading");
        setProgress(0);
        setErrorMsg("");

        try {
            const imageUrl = await uploadImageToS3(selectedFile, (percent) => {
                setProgress(percent);
            });
            
            setStatus("success");
            if (onUploadSuccess) {
                onUploadSuccess(imageUrl);
            }
        } catch (err) {
            setStatus("error");
            setErrorMsg(err.message || "Failed to upload image.");
            if (onUploadError) {
                onUploadError(err.message || "Failed to upload image.");
            }
        }
    };

    const handleClear = () => {
        setFile(null);
        setPreview("");
        setProgress(0);
        setStatus("idle");
        setErrorMsg("");
        if (onUploadSuccess) {
            onUploadSuccess(""); // clear image URL in parent state
        }
    };

    return (
        <div className="card w-full bg-base-100 border border-base-content/10 shadow-sm p-4 rounded-xl">
            <div className="form-control w-full">
                <label className="label py-1">
                    <span className="label-text font-bold text-sm text-base-content/85">Food Listing Photo</span>
                </label>

                {/* File Drop/Selection Area */}
                {!preview ? (
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-base-content/20 hover:border-primary/50 transition-all rounded-xl p-8 bg-base-200/50 hover:bg-base-200 cursor-pointer relative group">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center space-y-2 text-center">
                            <span className="text-4xl group-hover:scale-110 transition-transform duration-200">📸</span>
                            <p className="font-semibold text-sm text-base-content/80">Click to upload listing photo</p>
                            <p className="text-xs text-base-content/50">PNG, JPG, or WEBP (Max 5MB)</p>
                        </div>
                    </div>
                ) : (
                    <div className="relative group rounded-xl overflow-hidden bg-base-200/40 border border-base-content/10 p-2 flex flex-col items-center">
                        <img
                            src={preview}
                            alt="Preview"
                            className="max-h-56 w-full object-cover rounded-lg shadow-sm"
                        />
                        
                        {/* File Action Tray */}
                        <div className="mt-3 w-full flex items-center justify-between gap-2 px-1">
                            <div className="text-xs truncate max-w-[60%] font-semibold text-base-content/60">
                                {file ? file.name : "Uploaded Image"}
                            </div>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={handleClear}
                                    className="btn btn-ghost btn-xs text-error hover:bg-error/10 px-2 rounded-lg"
                                    disabled={status === "uploading"}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>

                        {/* Uploading Status Bar */}
                        {status === "uploading" && (
                            <div className="w-full mt-3 px-1">
                                <div className="flex justify-between text-xs font-semibold mb-1">
                                    <span className="text-primary animate-pulse">Uploading photo...</span>
                                    <span className="text-base-content/60">{progress}%</span>
                                </div>
                                <progress
                                    className="progress progress-primary w-full h-1.5 rounded-full"
                                    value={progress}
                                    max="100"
                                ></progress>
                            </div>
                        )}

                        {/* Success Banner */}
                        {status === "success" && (
                            <div className="w-full mt-3 text-center py-1.5 bg-success/15 border border-success/20 rounded-lg text-success text-xs font-semibold flex items-center justify-center gap-1.5">
                                <span>✅</span> Photo uploaded successfully!
                            </div>
                        )}
                    </div>
                )}

                {/* Error Banner */}
                {status === "error" && (
                    <div className="mt-2 text-xs text-error font-semibold flex items-start gap-1">
                        <span>⚠️</span> {errorMsg}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
