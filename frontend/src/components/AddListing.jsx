import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ImageUploader from "./ImageUploader";

const BASE_URL = "http://localhost:3000";

const AddListing = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [baseCost, setBaseCost] = useState("");
    const [quantityTotal, setQuantityTotal] = useState("");
    const [closingTime, setClosingTime] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate();

    // Compute the discount preview price (~30% off original)
    const discountPreview = baseCost
        ? `₹${Math.round(parseFloat(baseCost) * 0.7)}`
        : null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!title || !baseCost || !quantityTotal || !closingTime) {
            setError("Please fill in all required fields.");
            return;
        }

        if (parseFloat(baseCost) <= 0) {
            setError("Base cost must be greater than 0.");
            return;
        }

        if (parseInt(quantityTotal) <= 0) {
            setError("Quantity must be greater than 0.");
            return;
        }

        if (new Date(closingTime) <= new Date()) {
            setError("Closing time must be in the future.");
            return;
        }

        setLoading(true);

        try {
            const payload = {
                title,
                description,
                images: imageUrl ? [imageUrl] : [],
                baseCost: parseFloat(baseCost),
                quantityTotal: parseInt(quantityTotal),
                closingTime: new Date(closingTime).toISOString(),
            };

            await axios.post(
                `${BASE_URL}/vendor/add-item`,
                payload,
                { withCredentials: true }
            );

            setSuccess("Listing created successfully! 🎉");

            // Clear form
            setTitle("");
            setDescription("");
            setBaseCost("");
            setQuantityTotal("");
            setClosingTime("");
            setImageUrl("");

            // Redirect after a short delay
            setTimeout(() => {
                navigate("/vendor/dashboard");
            }, 2000);
        } catch (err) {
            console.error("Failed to add listing:", err);
            setError(
                err.response?.data?.error ||
                err.message ||
                "Failed to create listing."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in-up">
            {/* Header */}
            <div className="sp-dashboard-header">
                <h1>
                    Add Surplus Food Listing{" "}
                    <span style={{ fontSize: "1.5rem" }}>🍲</span>
                </h1>
                <p>
                    Share your surplus food with the community and reduce waste.
                    Fields marked with * are required.
                </p>
            </div>

            {/* Form Card */}
            <div className="sp-section-card" style={{ maxWidth: "900px" }}>
                {/* Messages */}
                {error && (
                    <div className="sp-message sp-message-error" style={{ marginBottom: "1.25rem" }}>
                        <span>⚠️</span> {error}
                    </div>
                )}

                {success && (
                    <div className="sp-message sp-message-success" style={{ marginBottom: "1.25rem" }}>
                        <span>✅</span> {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                        {/* ──────── Left Column: Form Fields ──────── */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {/* Title */}
                            <div>
                                <label className="sp-label" htmlFor="listing-title">
                                    Item Title *
                                </label>
                                <input
                                    id="listing-title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    type="text"
                                    placeholder="e.g. Chocolate Croissants Box"
                                    className="sp-input"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="sp-label" htmlFor="listing-description">
                                    Description
                                </label>
                                <textarea
                                    id="listing-description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe the item (e.g., box of 4, fresh today, contains nuts)"
                                    className="sp-input"
                                    style={{ minHeight: "85px", resize: "vertical" }}
                                />
                            </div>

                            {/* Price + Quantity row */}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                <div>
                                    <label className="sp-label" htmlFor="listing-basecost">
                                        Original Price (₹) *
                                    </label>
                                    <input
                                        id="listing-basecost"
                                        value={baseCost}
                                        onChange={(e) => setBaseCost(e.target.value)}
                                        type="number"
                                        min="1"
                                        placeholder="99"
                                        className="sp-input"
                                        required
                                    />
                                    {discountPreview && (
                                        <p style={{
                                            fontSize: "0.72rem",
                                            marginTop: "0.35rem",
                                            color: "var(--sp-green)",
                                            fontWeight: 600,
                                        }}>
                                            Customer pays ~{discountPreview} (30% off)
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="sp-label" htmlFor="listing-quantity">
                                        Quantity *
                                    </label>
                                    <input
                                        id="listing-quantity"
                                        value={quantityTotal}
                                        onChange={(e) => setQuantityTotal(e.target.value)}
                                        type="number"
                                        min="1"
                                        placeholder="5"
                                        className="sp-input"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Closing Time */}
                            <div>
                                <label className="sp-label" htmlFor="listing-closing">
                                    Closing / Pickup Until *
                                </label>
                                <input
                                    id="listing-closing"
                                    value={closingTime}
                                    onChange={(e) => setClosingTime(e.target.value)}
                                    type="datetime-local"
                                    className="sp-input"
                                    required
                                />
                                <p style={{
                                    fontSize: "0.7rem",
                                    marginTop: "0.3rem",
                                    color: "var(--sp-text-muted)",
                                }}>
                                    Listing expires at this time. Must be in the future.
                                </p>
                            </div>
                        </div>

                        {/* ──────── Right Column: Image Uploader ──────── */}
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <label className="sp-label">
                                Item Photo
                            </label>
                            <div style={{
                                flex: 1,
                                background: "var(--sp-bg-elevated)",
                                borderRadius: "0.75rem",
                                border: "1px solid var(--sp-border)",
                                padding: "1rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.75rem",
                            }}>
                                <ImageUploader
                                    onUploadSuccess={(url) => setImageUrl(url)}
                                    onUploadError={(err) => setError(err)}
                                />
                                {imageUrl && (
                                    <div style={{
                                        padding: "0.6rem 0.75rem",
                                        background: "rgba(34, 197, 94, 0.06)",
                                        border: "1px solid rgba(34, 197, 94, 0.15)",
                                        borderRadius: "0.5rem",
                                        fontSize: "0.72rem",
                                    }}>
                                        <span style={{
                                            display: "block",
                                            fontWeight: 700,
                                            color: "var(--sp-green)",
                                            marginBottom: "0.25rem",
                                        }}>
                                            ✅ Image uploaded
                                        </span>
                                        <a
                                            href={imageUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                color: "var(--sp-amber-light)",
                                                wordBreak: "break-all",
                                            }}
                                        >
                                            {imageUrl}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{
                        display: "flex",
                        gap: "1rem",
                        marginTop: "1.75rem",
                        maxWidth: "500px",
                    }}>
                        <button
                            type="button"
                            onClick={() => navigate("/vendor/dashboard")}
                            disabled={loading}
                            style={{
                                flex: 1,
                                padding: "0.75rem",
                                borderRadius: "0.75rem",
                                border: "1px solid var(--sp-border)",
                                background: "transparent",
                                color: "var(--sp-text-secondary)",
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                cursor: "pointer",
                                transition: "all 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.borderColor = "var(--sp-text-muted)";
                                e.target.style.color = "var(--sp-text-primary)";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.borderColor = "var(--sp-border)";
                                e.target.style.color = "var(--sp-text-secondary)";
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="sp-btn-primary"
                            style={{ flex: 1.5 }}
                        >
                            {loading ? (
                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                                    <svg
                                        style={{ animation: "spin 1s linear infinite", width: "1.1rem", height: "1.1rem" }}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <circle
                                            style={{ opacity: 0.25 }}
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />
                                        <path
                                            style={{ opacity: 0.75 }}
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                        />
                                    </svg>
                                    Creating Listing...
                                </span>
                            ) : (
                                "Post Listing 🚀"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddListing;
