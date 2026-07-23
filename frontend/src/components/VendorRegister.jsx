import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:3000";

const STEPS = [
  { id: 1, title: "Personal", icon: "👤" },
  { id: 2, title: "Business", icon: "🏪" },
  { id: 3, title: "Location", icon: "📍" },
];

const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score: 1, label: "Weak", color: "#ef4444" };
  if (score <= 2) return { score: 2, label: "Fair", color: "#f97316" };
  if (score <= 3) return { score: 3, label: "Good", color: "#eab308" };
  if (score <= 4) return { score: 4, label: "Strong", color: "#22c55e" };
  return { score: 5, label: "Very Strong", color: "#10b981" };
};

const VendorRegister = () => {
  const [step, setStep] = useState(1);
  const [mounted, setMounted] = useState(false);

  // Personal fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Business fields
  const [businessName, setBusinessName] = useState("");
  const [fssaiOrLicenseNumber, setFssaiOrLicenseNumber] = useState("");

  // Location fields
  const [pickupAddress, setPickupAddress] = useState("");
  const [longitude, setLongitude] = useState("");
  const [latitude, setLatitude] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  const passwordStrength = getPasswordStrength(password);

  const validateStep = () => {
    setError("");

    if (step === 1) {
      if (!name || name.trim().length < 3) {
        setError("Name must be at least 3 characters long.");
        return false;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid email address.");
        return false;
      }
      if (!password || password.length < 8) {
        setError("Password must be at least 8 characters long.");
        return false;
      }
    }

    if (step === 2) {
      if (!businessName || businessName.trim().length < 2) {
        setError("Business name must be at least 2 characters.");
        return false;
      }
    }

    if (step === 3) {
      if (!pickupAddress || pickupAddress.trim().length < 5) {
        setError("Pickup address must be at least 5 characters.");
        return false;
      }
      if (!longitude || !latitude) {
        setError("Please provide both longitude and latitude.");
        return false;
      }
      if (isNaN(parseFloat(longitude)) || isNaN(parseFloat(latitude))) {
        setError("Coordinates must be valid numbers.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((s) => Math.min(s + 1, 3));
    }
  };

  const handleBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setError("");
    setLoading(true);

    try {
      const coordinates = [parseFloat(longitude), parseFloat(latitude)];
      await axios.post(
        `${BASE_URL}/register/vendor`,
        {
          name,
          email,
          password,
          phone,
          businessName,
          fssaiOrLicenseNumber,
          pickupAddress,
          coordinates,
        },
        { withCredentials: true }
      );
      navigate("/login?vendor=registered");
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const progressWidth = `${((step - 1) / (STEPS.length - 1)) * 100}%`;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: "var(--sp-bg-deep)" }}>
      
      {/* ═══════════ LEFT HERO PANEL ═══════════ */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative hero-gradient items-center justify-center overflow-hidden">
        
        {/* Floating food emojis — vendor themed */}
        {[
          { emoji: "🏪", top: "10%", left: "12%", delay: "0s" },
          { emoji: "🍳", top: "25%", left: "78%", delay: "1s" },
          { emoji: "🥘", top: "50%", left: "8%", delay: "2s" },
          { emoji: "📦", top: "65%", left: "82%", delay: "0.5s" },
          { emoji: "🍽️", top: "38%", left: "88%", delay: "1.5s" },
          { emoji: "👨‍🍳", top: "80%", left: "20%", delay: "3s" },
          { emoji: "🥗", top: "15%", left: "60%", delay: "2.5s" },
          { emoji: "🍱", top: "75%", left: "55%", delay: "1.8s" },
        ].map((item, i) => (
          <span
            key={i}
            className={`food-emoji ${i % 2 === 0 ? "animate-float-up" : "animate-float-diagonal"}`}
            style={{
              top: item.top,
              left: item.left,
              animationDelay: item.delay,
              fontSize: `${1.8 + Math.random() * 1.2}rem`,
            }}
          >
            {item.emoji}
          </span>
        ))}

        {/* Hero Content */}
        <div className={`relative z-10 max-w-lg px-12 ${mounted ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="mb-8">
            <h1 className="text-5xl xl:text-6xl font-black gradient-text-food leading-tight tracking-tight">
              Surplass
            </h1>
            <p className="text-lg font-semibold mt-2" style={{ color: "var(--sp-amber-light)" }}>
              Vendor Partner Portal
            </p>
            <div className="h-1 w-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mt-4"></div>
          </div>

          <p className="text-2xl xl:text-3xl font-bold leading-snug mb-4" style={{ color: "var(--sp-text-primary)" }}>
            Turn surplus into
            <br />
            <span className="gradient-text-green">extra revenue.</span>
          </p>

          <p className="text-base leading-relaxed mb-10" style={{ color: "var(--sp-text-secondary)" }}>
            Join hundreds of restaurants and bakeries already reducing waste while earning from leftover inventory.
            <span className="font-bold" style={{ color: "var(--sp-amber-light)" }}> Zero listing fees.</span>
          </p>

          {/* Vendor benefits */}
          <div className="flex flex-col gap-3">
            {[
              { icon: "💰", text: "Earn from food you'd throw away" },
              { icon: "📱", text: "Easy dashboard to manage listings" },
              { icon: "🚀", text: "Go live in under 24 hours" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium" style={{ color: "var(--sp-text-secondary)" }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative orbs */}
        <div className="absolute top-1/4 -left-20 w-60 h-60 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)" }}
        />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.25) 0%, transparent 70%)" }}
        />
      </div>

      {/* ═══════════ RIGHT FORM PANEL ═══════════ */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        
        {/* Mobile header */}
        <div className="lg:hidden absolute top-6 left-6">
          <h1 className="text-2xl font-black gradient-text-food">Surplass 👨‍🍳</h1>
          <p className="text-xs font-semibold" style={{ color: "var(--sp-amber-light)" }}>Vendor Portal</p>
        </div>

        <div className={`w-full max-w-md ${mounted ? "animate-slide-in-right" : "opacity-0"}`} style={{ animationDelay: "0.15s" }}>
          
          {/* Form Card */}
          <div className="glass-card glass-card-glow p-8 lg:p-10">
            
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-extrabold tracking-tight" style={{ color: "var(--sp-text-primary)" }}>
                Partner Registration 👨‍🍳
              </h2>
              <p className="text-sm mt-2" style={{ color: "var(--sp-text-muted)" }}>
                Step {step} of {STEPS.length} — {STEPS[step - 1].title} Details
              </p>
            </div>

            {/* Step Indicator */}
            <div className="flex items-center justify-between mb-2 px-2">
              {STEPS.map((s, i) => (
                <div key={s.id} className="flex items-center">
                  <div className={`sp-step ${step > s.id ? "sp-step-done" : step === s.id ? "sp-step-active" : ""}`}>
                    {step > s.id ? "✓" : s.icon}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="w-12 lg:w-16 h-0.5 mx-1" style={{ background: step > s.id ? "var(--sp-green)" : "var(--sp-border)" }}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="sp-progress-bar mb-7 mt-3">
              <div className="sp-progress-fill" style={{ width: progressWidth }}></div>
            </div>

            {/* Error message */}
            {error && (
              <div className="sp-message sp-message-error mb-4">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
              
              {/* Step 1: Personal */}
              {step === 1 && (
                <div className="flex flex-col gap-5 animate-fade-in-up">
                  <div>
                    <label htmlFor="vendor-name" className="sp-label">Full Name</label>
                    <input
                      id="vendor-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      placeholder="Your full name"
                      className="sp-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="vendor-email" className="sp-label">Email Address</label>
                    <input
                      id="vendor-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="you@business.com"
                      className="sp-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="vendor-password" className="sp-label">Password</label>
                    <div className="relative">
                      <input
                        id="vendor-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="sp-input"
                        style={{ paddingRight: "3rem" }}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm cursor-pointer"
                        style={{ color: "var(--sp-text-muted)" }}
                        tabIndex={-1}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                    {password && (
                      <div className="mt-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <div
                              key={level}
                              className="strength-bar flex-1"
                              style={{
                                background: level <= passwordStrength.score ? passwordStrength.color : "var(--sp-bg-elevated)",
                              }}
                            />
                          ))}
                        </div>
                        <p className="text-xs mt-1 font-medium" style={{ color: passwordStrength.color }}>
                          {passwordStrength.label}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vendor-phone" className="sp-label">Phone Number</label>
                    <input
                      id="vendor-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      type="tel"
                      placeholder="9876543210"
                      className="sp-input"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Business */}
              {step === 2 && (
                <div className="flex flex-col gap-5 animate-fade-in-up">
                  <div>
                    <label htmlFor="vendor-biz-name" className="sp-label">Business Name</label>
                    <input
                      id="vendor-biz-name"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      type="text"
                      placeholder="e.g. The Daily Bread Bakery"
                      className="sp-input"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="vendor-fssai" className="sp-label">FSSAI / License Number</label>
                    <input
                      id="vendor-fssai"
                      value={fssaiOrLicenseNumber}
                      onChange={(e) => setFssaiOrLicenseNumber(e.target.value)}
                      type="text"
                      placeholder="14 digit FSSAI number"
                      className="sp-input"
                    />
                    <p className="text-xs mt-1.5" style={{ color: "var(--sp-text-muted)" }}>
                      Optional — can be provided later during verification.
                    </p>
                  </div>

                  {/* Info card */}
                  <div className="rounded-xl p-4 mt-2" style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.12)" }}>
                    <div className="flex gap-3">
                      <span className="text-xl">📋</span>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "var(--sp-amber-light)" }}>Verification Process</p>
                        <p className="text-xs mt-1" style={{ color: "var(--sp-text-muted)" }}>
                          After registration, our team will verify your business details. You'll be able to list surplus food once verified (usually within 24 hours).
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="flex flex-col gap-5 animate-fade-in-up">
                  <div>
                    <label htmlFor="vendor-address" className="sp-label">Pickup Address</label>
                    <input
                      id="vendor-address"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                      type="text"
                      placeholder="123 Green Avenue, Sector 5, City"
                      className="sp-input"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="vendor-lng" className="sp-label">Longitude</label>
                      <input
                        id="vendor-lng"
                        value={longitude}
                        onChange={(e) => setLongitude(e.target.value)}
                        type="number"
                        step="any"
                        placeholder="77.1025"
                        className="sp-input"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="vendor-lat" className="sp-label">Latitude</label>
                      <input
                        id="vendor-lat"
                        value={latitude}
                        onChange={(e) => setLatitude(e.target.value)}
                        type="number"
                        step="any"
                        placeholder="28.7041"
                        className="sp-input"
                        required
                      />
                    </div>
                  </div>

                  <p className="text-xs" style={{ color: "var(--sp-text-muted)" }}>
                    💡 Tip: Find your coordinates on Google Maps by right-clicking your location.
                  </p>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 mt-8">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex-1 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all duration-200 hover:opacity-80"
                    style={{
                      background: "var(--sp-bg-elevated)",
                      color: "var(--sp-text-secondary)",
                      border: "1px solid var(--sp-border)",
                    }}
                  >
                    ← Back
                  </button>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`sp-btn-primary ${step === 1 ? "w-full" : "flex-1"}`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Registering...
                    </span>
                  ) : step === 3 ? (
                    "Register as Vendor 🚀"
                  ) : (
                    "Continue →"
                  )}
                </button>
              </div>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px" style={{ background: "var(--sp-border)" }}></div>
              <span className="text-xs font-medium" style={{ color: "var(--sp-text-muted)" }}>or</span>
              <div className="flex-1 h-px" style={{ background: "var(--sp-border)" }}></div>
            </div>

            {/* Back to login */}
            <p className="text-center text-sm" style={{ color: "var(--sp-text-muted)" }}>
              Already have an account?{" "}
              <Link to="/login" className="font-bold hover:underline" style={{ color: "var(--sp-amber-light)" }}>
                Sign In
              </Link>
            </p>
          </div>

          <p className="text-center text-xs mt-6" style={{ color: "var(--sp-text-muted)" }}>
            By registering, you agree to our Vendor Terms & Partnership Agreement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VendorRegister;
