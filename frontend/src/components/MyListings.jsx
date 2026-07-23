import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:3000";

const MyListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`${BASE_URL}/vendor/my-listings`, {
        withCredentials: true,
      });
      // Backend returns { data: [...] }
      setListings(response.data.data || []);
    } catch (err) {
      console.error("Failed to fetch listings:", err);
      setError(
        err.response?.data?.error || err.message || "Failed to load listings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getStatusBadge = (status, qtyAvailable) => {
    if (qtyAvailable === 0 || status === "sold_out") {
      return (
        <span
          className="sp-status-badge"
          style={{ background: "rgba(239, 68, 68, 0.15)", color: "#fca5a5" }}
        >
          Sold Out
        </span>
      );
    }
    if (status === "expired") {
      return (
        <span
          className="sp-status-badge"
          style={{ background: "rgba(163, 163, 163, 0.15)", color: "#a3a3a3" }}
        >
          Expired
        </span>
      );
    }
    return (
      <span
        className="sp-status-badge sp-status-confirmed"
      >
        Active
      </span>
    );
  };

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="sp-dashboard-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1>My Listings</h1>
            <p>Manage all your surplus food listings in one place.</p>
          </div>
          <Link
            to="/vendor/dashboard/add-listing"
            className="sp-btn-primary"
            style={{ width: "auto", padding: "0.6rem 1.25rem" }}
          >
            ➕ Add Listing
          </Link>
        </div>
      </div>

      {error && (
        <div className="sp-message sp-message-error" style={{ marginBottom: "1.5rem" }}>
          <span>⚠️</span> {error}
        </div>
      )}

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
          <svg
            style={{ animation: "spin 1s linear infinite", width: "2rem", height: "2rem", color: "var(--sp-amber)" }}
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
        </div>
      ) : listings.length === 0 ? (
        <div className="sp-section-card">
          <div className="sp-empty-state">
            <div className="sp-empty-state-icon">📋</div>
            <div className="sp-empty-state-title">No listings yet</div>
            <div className="sp-empty-state-desc">
              Your active and past surplus food listings will appear here. Start
              by adding your first listing!
            </div>
            <Link
              to="/vendor/dashboard/add-listing"
              className="sp-btn-primary"
              style={{
                width: "auto",
                display: "inline-block",
                marginTop: "1.5rem",
                padding: "0.7rem 1.5rem",
              }}
            >
              ➕ Add Your First Listing
            </Link>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {listings.map((item) => (
            <div
              key={item._id}
              className="sp-section-card"
              style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                padding: "0.75rem",
                position: "relative",
              }}
            >
              {/* Image Preview */}
              <div
                style={{
                  height: "160px",
                  borderRadius: "0.75rem",
                  background: "var(--sp-bg-elevated)",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {item.images && item.images.length > 0 ? (
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "2.5rem",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    🍲
                  </div>
                )}
                <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem" }}>
                  {getStatusBadge(item.status, item.quantityAvailable)}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "0.75rem 0.25rem 0.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--sp-text-primary)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {item.title}
                </h3>
                {item.description && (
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--sp-text-secondary)",
                      lineHeight: "1.4",
                      marginBottom: "1rem",
                      display: "-webkit-box",
                      WebkitLineClamp: "2",
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {item.description}
                  </p>
                )}

                {/* Details Footer */}
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid var(--sp-border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem" }}>
                    <span style={{ color: "var(--sp-text-muted)" }}>Price:</span>
                    <span style={{ fontWeight: 700, color: "var(--sp-amber-light)" }}>₹{item.baseCost}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem" }}>
                    <span style={{ color: "var(--sp-text-muted)" }}>Quantity:</span>
                    <span style={{ fontWeight: 600 }}>
                      {item.quantityAvailable} / {item.quantityTotal} available
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", fontSize: "0.72rem", marginTop: "0.25rem" }}>
                    <span style={{ color: "var(--sp-text-muted)", marginBottom: "0.15rem" }}>Pickup until:</span>
                    <span style={{ color: "var(--sp-text-secondary)", fontWeight: 500 }}>
                      ⏰ {formatDateTime(item.closingTime)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
