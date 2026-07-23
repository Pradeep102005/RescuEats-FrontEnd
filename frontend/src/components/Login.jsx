import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { addUser } from "../utils/userSlice";

const BASE_URL = "http://localhost:3000";

// Floating food emojis configuration
const FOOD_EMOJIS = [
  { emoji: "🍕", top: "8%", left: "10%", delay: "0s", anim: "animate-float-up" },
  { emoji: "🥗", top: "20%", left: "75%", delay: "1s", anim: "animate-float-diagonal" },
  { emoji: "🍜", top: "55%", left: "15%", delay: "2s", anim: "animate-float-diagonal" },
  { emoji: "🍰", top: "70%", left: "80%", delay: "0.5s", anim: "animate-float-up" },
  { emoji: "🥘", top: "35%", left: "85%", delay: "1.5s", anim: "animate-float-up" },
  { emoji: "🍔", top: "85%", left: "25%", delay: "3s", anim: "animate-float-diagonal" },
  { emoji: "🌮", top: "12%", left: "55%", delay: "2.5s", anim: "animate-float-up" },
  { emoji: "🧁", top: "45%", left: "5%", delay: "1.8s", anim: "animate-float-diagonal" },
  { emoji: "🥐", top: "65%", left: "45%", delay: "0.8s", anim: "animate-float-up" },
  { emoji: "🍱", top: "90%", left: "65%", delay: "3.5s", anim: "animate-float-diagonal" },
];

// Password strength calculator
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

const Login = () => {
  const [activeTab, setActiveTab] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  const passwordStrength = getPasswordStrength(password);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setPhone("");
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (activeTab === "login") {
        const res = await axios.post(
          `${BASE_URL}/login`,
          { email, password },
          { withCredentials: true }
        );
        dispatch(addUser(res.data.data));
        // Vendors go to their dashboard, customers go to the feed
        const user = res.data.data;
        if (user.role === "vendor") {
          navigate("/vendor/dashboard");
        } else {
          navigate("/");
        }
      } else {
        await axios.post(
          `${BASE_URL}/register/customer`,
          { name, email, password, phone },
          { withCredentials: true }
        );
        resetForm();
        setActiveTab("login");
        setSuccessMsg("Account created! Please log in.");
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ background: "var(--sp-bg-deep)" }}>
      
      {/* ═══════════ LEFT HERO PANEL ═══════════ */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative hero-gradient items-center justify-center overflow-hidden">
        
        {/* Floating food emojis */}
        {FOOD_EMOJIS.map((item, i) => (
          <span
            key={i}
            className={`food-emoji ${item.anim}`}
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
        <div
          className={`relative z-10 max-w-lg px-12 ${mounted ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-5xl xl:text-6xl font-black gradient-text-food leading-tight tracking-tight">
              Surplass
            </h1>
            <div className="h-1 w-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mt-4"></div>
          </div>

          {/* Tagline */}
          <p className="text-2xl xl:text-3xl font-bold leading-snug mb-4" style={{ color: "var(--sp-text-primary)" }}>
            Rescue delicious food,
            <br />
            <span className="gradient-text-green">save the planet.</span>
          </p>

          <p className="text-base leading-relaxed mb-10" style={{ color: "var(--sp-text-secondary)" }}>
            Grab surplus meals from your favorite restaurants and bakeries at up to 
            <span className="font-bold" style={{ color: "var(--sp-amber-light)" }}> 70% off</span>. 
            Great food. Tiny prices. Zero waste.
          </p>

          {/* Stats */}
          <div className="flex gap-10">
            <div>
              <div className="text-3xl font-black gradient-text-food">5K+</div>
              <div className="text-xs font-medium mt-1" style={{ color: "var(--sp-text-muted)" }}>Meals Saved</div>
            </div>
            <div>
              <div className="text-3xl font-black gradient-text-food">200+</div>
              <div className="text-xs font-medium mt-1" style={{ color: "var(--sp-text-muted)" }}>Partner Vendors</div>
            </div>
            <div>
              <div className="text-3xl font-black gradient-text-food">4.8★</div>
              <div className="text-xs font-medium mt-1" style={{ color: "var(--sp-text-muted)" }}>User Rating</div>
            </div>
          </div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="absolute top-1/4 -left-20 w-60 h-60 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)" }}
        />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.25) 0%, transparent 70%)" }}
        />
      </div>

      {/* ═══════════ RIGHT FORM PANEL ═══════════ */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        
        {/* Mobile: show a compact header with logo */}
        <div className="lg:hidden absolute top-6 left-6">
          <h1 className="text-2xl font-black gradient-text-food">Surplass 🍕</h1>
        </div>

        <div
          className={`w-full max-w-md ${mounted ? "animate-slide-in-right" : "opacity-0"}`}
          style={{ animationDelay: "0.15s" }}
        >
          {/* Form Card */}
          <div className="glass-card glass-card-glow animate-pulse-glow p-8 lg:p-10">
            
            {/* Card Header */}
            <div className="text-center mb-8">
              <h2
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: "var(--sp-text-primary)" }}
              >
                {activeTab === "login" ? "Welcome back 👋" : "Join the feast 🍽️"}
              </h2>
              <p className="text-sm mt-2" style={{ color: "var(--sp-text-muted)" }}>
                {activeTab === "login"
                  ? "Sign in to grab surplus food deals"
                  : "Create your account and start saving food"}
              </p>
            </div>

            {/* Tabs */}
            <div className="sp-tabs mb-7">
              <button
                type="button"
                id="tab-signup"
                className={`sp-tab ${activeTab === "signup" ? "sp-tab-active" : ""}`}
                onClick={() => {
                  setActiveTab("signup");
                  setError("");
                  setSuccessMsg("");
                }}
              >
                Sign Up
              </button>
              <button
                type="button"
                id="tab-login"
                className={`sp-tab ${activeTab === "login" ? "sp-tab-active" : ""}`}
                onClick={() => {
                  setActiveTab("login");
                  setError("");
                  setSuccessMsg("");
                }}
              >
                Login
              </button>
            </div>

            {/* Messages */}
            {error && (
              <div className="sp-message sp-message-error mb-4">
                <span>⚠️</span> {error}
              </div>
            )}
            {successMsg && (
              <div className="sp-message sp-message-success mb-4">
                <span>✅</span> {successMsg}
              </div>
            )}

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              
              {/* Sign-up only fields */}
              {activeTab === "signup" && (
                <>
                  <div>
                    <label htmlFor="input-name" className="sp-label">Full Name</label>
                    <input
                      id="input-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      placeholder="e.g. Pradeep Kumar"
                      className="sp-input"
                      required
                      minLength={3}
                    />
                  </div>

                  <div>
                    <label htmlFor="input-phone" className="sp-label">Phone Number</label>
                    <input
                      id="input-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      type="tel"
                      placeholder="9876543210"
                      className="sp-input"
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="input-email" className="sp-label">Email Address</label>
                <input
                  id="input-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@email.com"
                  className="sp-input"
                  required
                />
              </div>

              <div>
                <label htmlFor="input-password" className="sp-label">Password</label>
                <div className="relative">
                  <input
                    id="input-password"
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

                {/* Password Strength Bar (only for signup) */}
                {activeTab === "signup" && password && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className="strength-bar flex-1"
                          style={{
                            background:
                              level <= passwordStrength.score
                                ? passwordStrength.color
                                : "var(--sp-bg-elevated)",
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

              {/* Submit */}
              <button
                type="submit"
                id="btn-submit"
                disabled={loading}
                className="sp-btn-primary mt-2"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : activeTab === "login" ? (
                  "Sign In"
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px" style={{ background: "var(--sp-border)" }}></div>
              <span className="text-xs font-medium" style={{ color: "var(--sp-text-muted)" }}>or</span>
              <div className="flex-1 h-px" style={{ background: "var(--sp-border)" }}></div>
            </div>

            {/* Footer toggle */}
            <p className="text-center text-sm" style={{ color: "var(--sp-text-muted)" }}>
              {activeTab === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setActiveTab(activeTab === "login" ? "signup" : "login");
                  setError("");
                  setSuccessMsg("");
                }}
                className="font-bold cursor-pointer hover:underline"
                style={{ color: "var(--sp-amber-light)" }}
              >
                {activeTab === "login" ? "Sign Up" : "Sign In"}
              </button>
            </p>

            <p className="text-center text-xs mt-4" style={{ color: "var(--sp-text-muted)" }}>
              Are you a merchant?{" "}
              <Link to="/registration/vendor" className="font-bold hover:underline" style={{ color: "var(--sp-green)" }}>
                Register as a Vendor Partner 🏪
              </Link>
            </p>
          </div>

          {/* Subtle footer text */}
          <p
            className="text-center text-xs mt-6"
            style={{ color: "var(--sp-text-muted)" }}
          >
            By signing up, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
